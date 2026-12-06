/* Cantilever engine: data, the palette (night, lapis, gold, chalk), the planes (photo, slab, plate), text that fills its box, the
   print checks. Built on the shared machinery (templates/_shared: agentcard.js, the renderer's passes and its check scripts); the
   text fitter and the checks are carried over from the Louver engine, the planes and every layout are this set's own.

   Planes: a photo is one plain rectangle (.ph) with nothing drawn on it. A slab (.sl) is a flat plane laid over the edge of what is
   under it, with a shadow; a plate is a small gold slab with one line on it. Nothing crosses a photo.

   Text: a spot is a box with a list of whole sentences (data-s). CT.fit() picks the sentences, in order, that set in exactly the
   box's lines with the last line 90% full or more, at one size per group (same job, same type), then justifies; it never cuts a
   sentence. A spot nothing fills is reported (fill-miss). */
(function(){
  const CT = window.CT = {};
  const esc = CT.esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const PX = 96/72, pt = px => px*72/96;
  CT.data = () => JSON.parse(document.getElementById('brochure-data').textContent || '{}');
  CT.issues = []; CT.avoid = new Set();

  // ---------- the palette: night, lapis, gold, chalk (the gold is the brand kit's accent when it reads on both night and lapis) ----------
  const rgb = h => { h = String(h || '').replace('#', ''); if(h.length === 3) h = h.split('').map(c => c + c).join(''); const n = parseInt(h, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
  const lum = h => { const c = rgb(h).map(v => { v /= 255; return v <= .03928 ? v/12.92 : Math.pow((v + .055)/1.055, 2.4); }); return .2126*c[0] + .7152*c[1] + .0722*c[2]; };
  const contrast = CT.contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05)/(Math.min(x, y) + .05); };
  const rgba = (h, a) => { const c = rgb(h); return `rgba(${c[0]},${c[1]},${c[2]},${a})`; };
  CT.brand = D => { const b = D.brand || {}, c = b.colors || {}, night = '#080c24', lapis = '#1a2f9e', chalk = '#eef1fb', on = '#f5f7ff', soft = '#c9d0ee';
    let gold = c.accent || '#e6bf7e'; if(contrast(gold, lapis) < 4.5 || contrast(gold, night) < 7) gold = '#e6bf7e';
    const r = document.documentElement.style, set = (n, v) => r.setProperty(n, v);
    set('--ct-night', night); set('--ct-lapis', lapis); set('--ct-gold', gold); set('--ct-chalk', chalk); set('--ct-on', on); set('--ct-soft', soft); set('--ct-ink', night);
    set('--ct-line', rgba(on, .4)); set('--ct-line-ink', rgba(night, .34));
    set('--cc-paper', night); set('--cc-ink', on); set('--cc-muted', soft); set('--cc-accent', gold); set('--cc-line', rgba(on, .4));
    set('--ink', night); set('--muted', soft); set('--accent', gold); set('--paper', night);
    CT.k = {night, lapis, gold, chalk, on, soft}; return CT.k; };
  CT.logoSrc = (D, onLight) => { const b = D.brand || {}; return onLight ? (b.logo || b.logoOnDark || '') : (b.logoOnDark || b.logoKnockout || b.logo || ''); };
  CT.setup = async function(D){
    CT.brand(D); CT.issues = []; CT.avoid = new Set((D.cantilever || {}).avoid || []);   // stand-in lines this sample leaves out (see NOTES.md: the shared bank's verbless lines)
    await Promise.all(['400 10pt "Onest"', '500 10pt "Onest"', '600 10pt "Onest"', '700 10pt "Onest"', '400 10pt "Geologica"', '500 10pt "Geologica"', '600 10pt "Geologica"', '700 10pt "Geologica"'].map(f => document.fonts.load(f)));
  };

  // ---------- the planes ----------
  // a photo: one plain rectangle, nothing drawn on it. o.keep = [l, t, r, b]: the part of the box left clear of the slabs over it
  // (fractions of the box); an exterior's whole house is placed inside that part.
  CT.photo = (D, id, x, y, w, h, slot, o) => { o = o || {}; const p = (D.photos || {})[id] || {}, keep = (o.keep || [0, 0, 1, 1]).map(v => (+v).toFixed(4)).join(',');
    return `<div class="ph" data-photo="${esc(id || '')}" data-slot-photo="${esc(slot || '')}" data-keep="${keep}" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt;${o.style || ''}">${id && p.src ? `<img src="${esc(p.src)}" alt="">` : ''}</div>`; };
  // a slab (cls: lapis | gold | chalk | night): a flat plane over what is under it, with its shadow. o.fascia = 't' | 'b' | 'l' | 'r':
  // the thin gold edge on the side that overhangs.
  CT.slab = (x, y, w, h, cls, o) => { o = o || {}; const f = o.fascia, fw = o.fw || 3;
    const fa = f ? `<div class="fa" style="${f === 't' ? `left:0;top:0;width:100%;height:${fw}pt` : f === 'b' ? `left:0;bottom:0;width:100%;height:${fw}pt` : f === 'l' ? `left:0;top:0;height:100%;width:${fw}pt` : `right:0;top:0;height:100%;width:${fw}pt`}"></div>` : '';
    return `<div class="sl ${cls || 'lapis'} ${o.flat ? 'flat' : ''}" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt;${o.style || ''}">${fa}${o.inner || ''}</div>`; };
  // a gold plate: one line in night ink, centered in the part of the plate that prints (x0..x1 inside the trim)
  CT.plate = (slot, x, y, w, h, text, o) => { o = o || {}; const W = o.W || 612, L = Math.max(0, x), R = Math.min(W, x + w), s = o.size || 10;
    return CT.slab(x, y, w, h, 'gold', {style: 'z-index:6;' + (o.style || '')}) + `<div class="pl" data-slot="${slot}" data-fixed="1" data-lines="1" data-one="${s},${o.min || Math.min(s, 8.6)}" style="left:${L + (o.pad == null ? 10 : o.pad)}pt;top:${y}pt;width:${R - L - 2*(o.pad == null ? 10 : o.pad)}pt;height:${h}pt;line-height:${h}pt;font-size:${s}pt;letter-spacing:${o.track == null ? 2.2 : o.track}pt;${o.weight ? `font-weight:${o.weight};` : ''}z-index:7">${o.html || esc(text)}</div>`; };

  // ---------- photos ----------
  CT.src = (D, id) => (D.photos && D.photos[id] && D.photos[id].src) || '';
  // After layout: each photo's crop from where its subject sits. A photo with a house box (fractions of the photo) is cropped so the
  // whole house stays inside the part no slab covers (data-keep: the shown window as fractions of the box); reported when it cannot.
  CT.focus = D => { const issues = [];
    document.querySelectorAll('.ph[data-photo]').forEach(el => { const p = (D.photos || {})[el.dataset.photo], img = el.querySelector('img'); if(!p || !img) return;
      const W = p.w || img.naturalWidth, H = p.h || img.naturalHeight; if(!W || !H) return;
      const tw = el.clientWidth, th = el.clientHeight, ia = W/H, ta = tw/th;
      let fx = (p.focusX != null ? p.focusX : 50)/100, fy = (p.focusY != null ? p.focusY : 50)/100;
      const vis = ia > ta ? {w: ta/ia, h: 1} : {w: 1, h: ia/ta};
      const keep = (el.dataset.keep || '0,0,1,1').split(',').map(Number);   // the part of the box no slab covers
      // what the check holds the house to: that part, less any bleed past the trim (owner 12/6: the bleed was counted as shown)
      const kc = keep.slice(), sh = el.closest('.sheet');
      if(sh){ const a = el.getBoundingClientRect(), b = sh.getBoundingClientRect();
        if(a.width && a.height){ kc[0] = Math.max(kc[0], (b.left - a.left)/a.width); kc[1] = Math.max(kc[1], (b.top - a.top)/a.height); kc[2] = Math.min(kc[2], (b.right - a.left)/a.width); kc[3] = Math.min(kc[3], (b.bottom - a.top)/a.height); } }
      if(p.box){ const [x0, y0, x1, y1] = p.box;
        const place = (lo, hi, v, k0, k1) => { if(v >= 1) return .5; const want = (lo + hi)/2 - v*(k0 + k1)/2; return Math.min(1 - v, Math.max(0, want))/(1 - v); };
        if(vis.w < 1) fx = place(x0, x1, vis.w, keep[0], keep[2]);
        if(vis.h < 1) fy = place(y0, y1, vis.h, keep[1], keep[3]);
        const shown = (fx, fy) => { const offx = (1 - vis.w)*fx, offy = (1 - vis.h)*fy; return [offx + vis.w*kc[0], offy + vis.h*kc[1], offx + vis.w*kc[2], offy + vis.h*kc[3]]; };
        const fits = s => !(x0 < s[0] - .004 || x1 > s[2] + .004 || y0 < s[1] - .004 || y1 > s[3] + .004);
        let s = shown(fx, fy);
        // 12/6 versions: when the house does not fit centered in the box with its bleed, center it in the part inside the trim instead
        // (a tall house on a short strip); a crop that already fits, or that cannot fit either way, is left exactly as it was
        if(!fits(s)){ const fx2 = vis.w < 1 ? place(x0, x1, vis.w, kc[0], kc[2]) : fx, fy2 = vis.h < 1 ? place(y0, y1, vis.h, kc[1], kc[3]) : fy, s2 = shown(fx2, fy2);
          if(fits(s2)){ fx = fx2; fy = fy2; s = s2; } }
        const [wx0, wy0, wx1, wy1] = s;
        if(!fits(s))
          issues.push({slot: el.dataset.slotPhoto || el.dataset.photo, kind: 'house-cropped', detail: `the whole house does not fit the part of this photo left clear of the slabs (house ${[x0, y0, x1, y1].join(' ')}, shown ${[wx0, wy0, wx1, wy1].map(v => v.toFixed(3)).join(' ')})`}); }
      img.style.objectPosition = `${(fx*100).toFixed(1)}% ${(fy*100).toFixed(1)}%`; });
    return issues; };
  CT.placements = () => [...document.querySelectorAll('.ph img')].map(img => ({src: img.getAttribute('src'), w: img.parentElement.clientWidth/96, h: img.parentElement.clientHeight/96}));
  // one physical space per photo (data.sw.spaces); a piece shows each space once
  CT.space = (D, id) => (((D.sw || {}).spaces || {})[id]) || String(id);
  CT.spaceRepeats = (D, ids) => { const seen = {}, al = (D.sw || {}).allow || []; ids.forEach(p => { (seen[CT.space(D, p)] = seen[CT.space(D, p)] || []).push(p); });
    return Object.entries(seen).map(([k, ps]) => [k, ps.filter(p => !al.some(([a, b]) => b === p && ps.includes(a)))]).filter(([, ps]) => ps.length > 1); };

  // ---------- text that fills its box ----------
  CT.lines = el => { const r = document.createRange(); r.selectNodeContents(el);
    const rects = [...r.getClientRects()].filter(q => q.width > .5 && q.height > .5), lh = parseFloat(getComputedStyle(el).lineHeight) || 12, lines = [];
    for(const q of rects){ const m = (q.top + q.bottom)/2, l = lines.find(x => Math.abs(x.m - m) < lh*.5); if(l){ l.l = Math.min(l.l, q.left); l.r = Math.max(l.r, q.right); } else lines.push({m, l: q.left, r: q.right}); }
    lines.sort((a, b) => a.m - b.m);
    const cs = getComputedStyle(el), box = el.getBoundingClientRect().width - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0), last = lines[lines.length - 1];
    return {n: lines.length, fill: last ? (last.r - last.l)/box : 0, min: lines.length > 1 ? Math.min(...lines.slice(0, -1).map(l => (l.r - l.l)/box)) : 1}; };
  const leadHtml = el => (el.dataset.lead ? `<b>${esc(el.dataset.lead)}</b> ` : '') + (el.dataset.sz ? `<span class="sz">${esc(el.dataset.sz)}</span> ` : '');
  const setText = (el, pick) => { el.innerHTML = leadHtml(el) + esc(pick.join(' ')); };
  // a text spot: c = a string, a list of sentences, or {lead, s}. o: size [max, min], lh (ratio), group (same job, same type), cls,
  // lead / sz (the room's name and its size as the listing gives it), all (use every sentence: real copy, never dropped), align.
  CT.tx = (slot, x, y, w, h, c, o) => { o = o || {}; const s = [].concat(c && c.s ? c.s : c || []).flat().filter(t => t && !CT.avoid.has(t)), lead = o.lead != null ? o.lead : (c && c.lead) || '';
    const [mx, mn] = o.size || [10.6, 9.2];
    return `<div class="tx ${o.cls || ''}" data-slot="${slot}" data-fixed="1" data-fit="${mx},${mn}" data-lh="${o.lh || 1.4}" ${o.group ? `data-group="${o.group}"` : ''} ${o.all ? 'data-all="1"' : ''} ${o.ragged ? 'data-ragged="1"' : ''} ${o.last ? `data-last="${o.last}"` : ''} ${o.tight ? 'data-tight="1" data-last="0.95"' : ''} data-box="${x},${y},${w},${h}" data-lead="${esc(lead)}" data-sz="${esc(o.sz || '')}" data-s='${esc(JSON.stringify(s)).replace(/'/g, '&#39;')}' style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt;font-size:${mx}pt;line-height:${(mx*(o.lh || 1.4)).toFixed(2)}pt;${o.style || ''}"></div>`; };
  // set left, would this box justify cleanly? Every line but the last must close up with word gaps under 3.1 normal spaces (the shared
  // Unspread pass sets a box ragged past 3.5, and a ragged line under a photo wider than its caption reads short)
  const gapOK = el => { const cs = getComputedStyle(el), fs = parseFloat(cs.fontSize) || 12, ctx = CT._ctx || (CT._ctx = document.createElement('canvas').getContext('2d'));
    ctx.font = `${cs.fontWeight} ${fs}px ${cs.fontFamily}`; const normal = ctx.measureText(' ').width || fs*.25, box = el.getBoundingClientRect().width;
    const by = new Map(), key = t => { for(const k of by.keys()) if(Math.abs(k - t) < fs*.6) return k; by.set(t, {l: Infinity, r: -Infinity, g: 0}); return t; };
    const rg = document.createRange(); rg.selectNodeContents(el);
    for(const q of rg.getClientRects()){ if(q.width < .5 || q.height < .5) continue; const o = by.get(key((q.top + q.bottom)/2)); o.l = Math.min(o.l, q.left); o.r = Math.max(o.r, q.right); }
    const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for(let n = tw.nextNode(); n; n = tw.nextNode()){ const t = n.textContent; for(let i = 0; i < t.length; i++){ if(t[i] !== ' ') continue; rg.setStart(n, i); rg.setEnd(n, i + 1); const q = rg.getBoundingClientRect(); if(q.width > .2) by.get(key((q.top + q.bottom)/2)).g++; } }
    const rows = [...by.entries()].sort((a, b) => a[0] - b[0]).map(e => e[1]).slice(0, -1);
    return rows.every(o => { const slack = box - (o.r - o.l); return slack < 1 || (o.g > 0 && normal + slack/o.g <= Math.min(3.1*normal, .7*fs)); }); };
  // the subset of sentences (order kept) that sets in exactly L lines, last line 90%+, every line 80%+; null when none does
  const pickFor = (el, L, strict) => { const S = JSON.parse(el.dataset.s || '[]'); if(!S.length) return null;
    const test = pick => { setText(el, pick); const m = CT.lines(el); return m.n === L && m.fill >= (+el.dataset.last || .9) && m.min >= .8 && (el.dataset.ragged || !(strict || el.dataset.tight) || gapOK(el)) ? m : null; };
    if(el.dataset.all){ return test(S) ? S : null; }
    setText(el, S); const all = CT.lines(el), lead = (el.dataset.lead + ' ' + el.dataset.sz).trim().length, total = S.join(' ').length + lead + 1;
    if(all.n < L) return null;
    const cpl = total/Math.max(.5, all.n - 1 + all.fill), want = cpl*(L - .05), N = 12, cands = [];
    // a long list keeps its opening sentences and chooses among the twelve after them
    let base = 0, baseLen = lead; while(S.length - base > N && baseLen + S[base].length + 1 < want - cpl*4.2){ baseLen += S[base].length + 1; base++; }
    const n = Math.min(S.length - base, N), head = S.slice(0, base), tail = S.slice(base, base + n);
    for(let m = base ? 0 : 1; m < (1 << n); m++){ let len = baseLen; for(let q = 0; q < n; q++) if(m & (1 << q)) len += tail[q].length + 1;
      const d = Math.abs(len - want); if(d < cpl*.5) cands.push([d + (m & 1 ? 0 : cpl*.04), m]); }
    cands.sort((a, b) => a[0] - b[0]);
    for(const [, m] of cands.slice(0, 90)){ const pick = head.concat(tail.filter((_, q) => m & (1 << q))); if(pick.length && test(pick)) return pick; }
    return null; };
  CT.fit = () => { const els = [...document.querySelectorAll('.tx[data-fit]')], groups = new Map();
    els.forEach(el => { const k = el.dataset.group ? (el.closest('.panel, .sheet') ? [...document.querySelectorAll('.panel, .sheet')].indexOf(el.closest('.panel, .sheet')) : 0) + '|' + el.dataset.group : '#' + groups.size; (groups.get(k) || groups.set(k, []).get(k)).push(el); });
    groups.forEach(list => { const [mx, mn] = list[0].dataset.fit.split(',').map(Number), ratio = +list[0].dataset.lh, single = list.length === 1 && !list[0].dataset.group;
      const boxOf = el => el.dataset.box.split(',').map(Number);
      const tryAt = (size, strict) => { const out = [];
        for(const el of list){ const [x, y, w, h] = boxOf(el); let L, lh;
          if(single){ L = Math.max(1, Math.round(h/(size*ratio))); lh = h/L; if(lh/size < ratio - .1 || lh/size > ratio + .14) return null; }
          else { lh = size*ratio; L = Math.max(1, Math.floor(h/lh + .03)); }
          el.style.height = 'auto'; el.style.fontSize = size + 'pt'; el.style.lineHeight = lh.toFixed(3) + 'pt'; el.style.textAlign = 'left'; el.style.textAlignLast = 'auto';
          const pick = pickFor(el, L, strict); if(!pick) return null; out.push({el, pick, L, lh, y, h}); }
        return out; };
      // first a fit whose every line justifies with close word gaps; failing that, one the shared Unspread pass may set ragged
      let done = null; for(const strict of [true, false]) for(let s = mx; s >= mn - .001 && !done; s -= .1) done = tryAt(+s.toFixed(2), strict);
      if(!done){ list.forEach(el => { const [x, y, w, h] = boxOf(el), S = JSON.parse(el.dataset.s || '[]'), lh = mn*ratio, L = Math.max(1, Math.floor(h/lh + .03)); el.style.fontSize = mn + 'pt'; el.style.lineHeight = lh + 'pt'; el.style.height = 'auto';
          let pick = S.slice(); setText(el, pick); while(pick.length > 1 && CT.lines(el).n > L){ pick.pop(); setText(el, pick); }
          el.style.height = h + 'pt'; CT.issues.push({slot: el.dataset.slot, kind: 'fill-miss', detail: `no set of whole sentences fills ${L} lines here (${S.length} to pick from)`}); }); return; }
      done.forEach(({el, pick, L, lh, y, h}) => { setText(el, pick); const th = L*lh; el.style.height = th.toFixed(2) + 'pt'; el.style.top = (y + (h - th)/2).toFixed(2) + 'pt'; el.dataset.lines = L;
        if(!el.dataset.ragged){ el.style.textAlign = 'justify'; el.style.textAlignLast = L > 1 || el.dataset.all ? 'justify' : 'auto'; } }); }); };
  // one line set to the biggest size that fits its width (headings, the address): data-one="max,min"
  CT.one = (slot, x, y, w, text, o) => { o = o || {}; const [mx, mn] = o.size || [30, 16];
    return `<div class="${o.cls || 'head'}" data-slot="${slot}" data-fixed="1" data-lines="1" data-one="${mx},${mn}" style="left:${x}pt;top:${y}pt;width:${w}pt;font-size:${mx}pt;line-height:${o.lh || 1.12};white-space:nowrap;${o.style || ''}">${o.html || esc(text)}</div>`; };
  CT.fitOnes = () => document.querySelectorAll('[data-one]').forEach(el => { const [mx, mn] = el.dataset.one.split(',').map(Number); let s = mx; el.style.fontSize = s + 'pt';
    while(s > mn && el.scrollWidth > el.clientWidth + .5){ s -= .25; el.style.fontSize = s + 'pt'; } });
  // a heading that wraps: the biggest size at which it sets in exactly its lines (data-wrap="max,min,lines")
  CT.wrap = (slot, x, y, w, h, text, o) => { o = o || {}; const [mx, mn] = o.size || [26, 15];
    return `<div class="${o.cls || 'head'}" data-slot="${slot}" data-fixed="1" data-lines="${o.lines || 2}" data-wrap="${mx},${mn},${o.lines || 2}" ${o.anchor ? `data-anchor="${o.anchor}"` : ''} ${o.align ? `data-align="${o.align}"` : ''} data-box="${x},${y},${w},${h}" style="left:${x}pt;top:${y}pt;width:${w}pt;font-size:${mx}pt;line-height:${o.lh || 1.14};${o.style || ''}">${o.html || esc(text)}</div>`; };
  CT.fitWraps = () => document.querySelectorAll('[data-wrap]').forEach(el => { const [mx, mn, L] = el.dataset.wrap.split(',').map(Number), [x, y, w, h] = el.dataset.box.split(',').map(Number); el.style.height = 'auto';
    // At each size, widest box first: one line is taken as it is; two lines or more narrow the box (3 pt at a time, never past the line
    // limit) until the last line is 78% of it or more, so a heading's lines come out even and it hugs its longest line.
    let ww = w; const at = s => { el.style.fontSize = s + 'pt'; let fb = 0;
      for(let cw = w; cw >= w*.42; cw -= 3){ el.style.width = cw + 'pt'; const m = CT.lines(el);
        if(m.n > L || pt(el.getBoundingClientRect().height) > h + .5) break;
        if(el.scrollWidth > el.clientWidth + .5) continue;
        if(m.n < 2){ ww = cw; return 2; }
        fb = cw; if(m.fill >= .78){ ww = cw; return 2; } }
      if(fb){ ww = fb; el.style.width = fb + 'pt'; return 1; } return 0; };
    let best = 0, bw = w; for(let s = mx; s >= mn - .001; s -= .25){ const r = at(s); if(r === 2){ best = s; bw = ww; break; } if(r === 1 && !best){ best = s; bw = ww; } }
    el.style.fontSize = (best || mn) + 'pt'; el.style.width = bw + 'pt'; ww = bw;
    const th = pt(el.getBoundingClientRect().height), a = el.dataset.anchor, al = el.dataset.align;
    el.style.top = (a === 'top' ? y : a === 'bottom' ? y + h - th : y + (h - th)/2).toFixed(2) + 'pt'; el.dataset.h = th.toFixed(2);
    if(al === 'center') el.style.left = (x + (w - ww)/2) + 'pt'; if(al === 'right') el.style.left = (x + w - ww) + 'pt'; });
  // the set width of a line, pt per pt of type size (fonts are loaded before any piece is built)
  CT.em = (text, face, weight) => { const ctx = CT._ctx || (CT._ctx = document.createElement('canvas').getContext('2d')); ctx.font = `${weight || 400} 100px "${face || 'Geologica'}"`; return ctx.measureText(String(text || '')).width/100; };
  // the address face sets W, V, Y, T, P and F wide of a lowercase letter: close the pair up
  CT.kern = t => esc(t).replace(/([WVYTPF])(?=[a-z])/g, '<span style="letter-spacing:-.075em">$1</span>');

  // ---------- listing facts ----------
  const num = v => Number(v).toLocaleString('en-US');
  CT.facts = L => { const f = [];
    if(L.beds) f.push({n: num(L.beds), l: L.beds == 1 ? 'Bedroom' : 'Bedrooms'});
    if(L.baths) f.push({n: num(L.baths) + (L.halfBaths ? '½' : ''), l: L.halfBaths ? 'Baths' : (L.baths == 1 ? 'Full Bath' : 'Full Baths')});
    if(L.sqft) f.push({n: num(L.sqft), l: 'Square Feet'});
    if(L.yearBuilt) f.push({n: String(L.yearBuilt), l: 'Year Built'});
    return f; };
  CT.fact = (f, x, y, w, h, slot, o) => { o = o || {}; return `<div class="fact ${o.cls || ''}" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt;${o.style || ''}"><div class="n" data-slot="${slot}.n" data-fixed="1" data-lines="1" style="font-size:${o.size || 30}pt">${esc(f.n)}</div><div class="l" data-slot="${slot}.l" data-fixed="1" data-lines="1" ${o.lsize ? `style="font-size:${o.lsize}pt"` : ''}>${esc(f.l)}</div></div>`; };
  CT.place = L => [L.city, [L.state, L.zip].filter(Boolean).join(' ')].filter(Boolean).join(', ');
  const ST = {texas: 'TX'};
  CT.cityZip = L => `${L.city || ''}, ${ST[String(L.state || '').toLowerCase()] || L.state || ''} ${L.zip || ''}`.trim();
  // the room sizes as the listing's plan gives them: every room, tight ruled rows
  CT.rooms = D => (D.listing.rooms || []).filter(r => r && r.name && r.size);
  CT.roomTable = (rows, x, y, w, h, slot, o) => { o = o || {}; const rh = h/rows.length, fs = Math.min(o.size || 9.4, rh*.62);
    return `<div class="rt ${o.cls || ''}" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt">` + rows.map((r, i) => `<div class="r"><span class="a" data-slot="${slot}.r${i}.name" data-lines="1" style="font-size:${fs}pt;line-height:${(fs*1.2).toFixed(2)}pt">${esc(r.name)}</span><span class="b" data-slot="${slot}.r${i}.size" data-lines="1" style="font-size:${(fs*1.12).toFixed(2)}pt;line-height:${(fs*1.2).toFixed(2)}pt">${esc(r.size)}</span></div>`).join('') + '</div>'; };
  CT.kick = (slot, x, y, w, text, o) => { o = o || {}; return `<div class="kick ${o.cls || ''}" data-slot="${slot}" data-fixed="1" data-lines="1" style="left:${x}pt;top:${y}pt;width:${w}pt;${o.style || ''}">${esc(text)}</div>`; };
  // the brokerage logo, floating (never boxed)
  CT.logo = (D, x, y, w, h, onLight, slot) => { const src = CT.logoSrc(D, onLight), b = D.brand || {};
    return `<div class="logo" data-slot="${slot || 'broker.logo'}" data-optional="1" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt">${src ? `<img src="${esc(src)}" alt="${esc(b.brokerage || '')}">` : `<span class="word">${esc(b.brokerage || '')}</span>`}</div>`; };
  // the listing's own plan, exactly as given, on a chalk slab (PlanInk blends it into the chalk)
  // A home on several floors (12/6): every floor side by side, all at one height (each floor's own picture, as given), the floor named
  // under it; the row is as tall as the box allows and centered in it
  CT.plan = (D, x, y, w, h) => { const lvs = ((D.plan || {}).levels || []).filter(l => l && l.src); if(!lvs.length) return '';
    if(lvs.length === 1) return `<div class="planbox" data-slot="plan" data-optional="1" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt"><img data-plan="1" data-plan-img="1" src="${esc(lvs[0].src)}" alt=""></div>`;
    const gap = 12, lab = 15, asp = lvs.map(l => (l.w || 1)/(l.h || 1)), A = asp.reduce((a, b) => a + b, 0), H0 = Math.min(h - lab, (w - gap*(lvs.length - 1))/A);
    let cx = x + (w - (A*H0 + gap*(lvs.length - 1)))/2; const top = y + (h - lab - H0)/2;
    return lvs.map((l, i) => { const cw = asp[i]*H0, s = `<div class="planbox" data-slot="plan${i ? i + 1 : ''}" data-optional="1" style="left:${cx.toFixed(2)}pt;top:${top.toFixed(2)}pt;width:${cw.toFixed(2)}pt;height:${H0.toFixed(2)}pt"><img data-plan="1" data-plan-img="1" src="${esc(l.src)}" alt=""></div>`
      + `<div class="kick plan-level" data-slot="plan.level${i}" data-fixed="1" data-lines="1" style="left:${(cx - gap/2).toFixed(2)}pt;top:${(top + H0 + 4).toFixed(2)}pt;width:${(cw + gap).toFixed(2)}pt;text-align:center;color:var(--ct-lapis);font-size:8.6pt;letter-spacing:1.2pt;white-space:nowrap">${esc(l.name || '')}</div>`;
      cx += cw + gap; return s; }).join(''); };
  CT.hasPlan = D => !!(((D.plan || {}).levels || [])[0] || {}).src;
  // the shared contact card on the near-black
  CT.card = (D, box, opts) => { const A = D.agent || {}, b = D.brand || {}, hs = D.cardMode === 'nohs' ? '' : (A.headshot || '');
    const br = Object.assign({}, b, {logo: CT.logoSrc(D)}); if(opts && opts.postcard){ br.address = ''; }   // a postcard carries the brokerage's address once, as its return address
    return window.ContactCard ? ContactCard.html(box, Object.assign({}, A, {headshot: hs}), br, Object.assign({fine: '', bottomGap: .5, fieldAccent: true}, opts || {})) : ''; };
  // a single piece, start to finish: build(D) -> {W, H, html, issues}
  CT.run = build => { window.brochureReady = (async function(){ const D = CT.data();
    if(!D.listing){ document.getElementById('pages').innerHTML = '<p style="padding:20pt">No data injected.</p>'; return; }
    document.body.dataset.mode = D.mode || 'email';
    await CT.setup(D);
    const r = build(D), f = CT.frame(D, r.W, r.H, r.html);
    document.getElementById('pages').innerHTML = f.html;
    window.pieceSize = {W: f.W, H: f.H, bleed: f.bleed};
    if(window.FO && FO.fitLists) FO.fitLists();
    await CT.finish(D);
    const issues = (r.issues || []).concat(r.after ? r.after() || [] : []);
    window.brochureCheck = () => CT.check(D, issues);
    window.photoPlacements = CT.placements; })(); };

  // ---------- open house ----------
  CT.openHouse = D => { const O = D.openHouse || {}, A = D.agent || {}, kinds = {public: 'Public Open House', broker: 'Broker Open House', realtor: 'REALTOR® Open House'};
    let kind = O.kind in kinds ? O.kind : 'public'; if(kind === 'realtor' && !A.nar) kind = 'broker';
    const r = {kind, label: kinds[kind], short: 'Open House', long: '', weekday: '', monthDay: '', month: '', day: '', time: '', note: '', refreshments: ''};
    if(kind !== 'public'){ r.note = String(O.note || '').trim(); r.refreshments = String(O.refreshments || '').trim(); }
    const dt = /^\d{4}-\d{2}-\d{2}$/.test(O.date || '') ? new Date(O.date + 'T12:00:00') : null;
    if(dt && !isNaN(dt)){ const f = o => dt.toLocaleDateString('en-US', o); r.weekday = f({weekday: 'long'}); r.month = f({month: 'long'}); r.day = f({day: 'numeric'}); r.monthDay = `${r.month} ${r.day}`; r.long = `${r.weekday}, ${r.monthDay}`; }
    const t12 = s => { const m = /^(\d{1,2}):(\d{2})$/.exec(s || ''); if(!m) return null; let H = +m[1]; const M = +m[2], ap = H >= 12 ? 'pm' : 'am'; H = H % 12 || 12; return {txt: M ? `${H}:${String(M).padStart(2, '0')}` : `${H}:00`, ap}; };
    const a = t12(O.start), z = t12(O.end);
    if(O.timeText) r.time = String(O.timeText); else if(a && z) r.time = a.ap === z.ap ? `${a.txt} to ${z.txt} ${z.ap}` : `${a.txt} ${a.ap} to ${z.txt} ${z.ap}`; else if(a) r.time = `${a.txt} ${a.ap}`;
    return r; };

  // ---------- single pieces ----------
  // email = the piece at trim size; print with bleed = trim + 0.125 in; print with a margin (the sign-in sheet, the feedback card: office
  // printers) = the piece inside a white margin, so nothing to read sits in its outer 18 pt
  CT.frame = function(D, trimW, trimH, inner){ const mode = D.mode || 'email', P = D.piece || {};
    const bleed = (mode === 'print' && P.print === 'bleed') ? 9 : 0, inset = (mode === 'print' && P.print === 'margin') ? (P.margin || 18) : 0, W = trimW + 2*bleed, H = trimH + 2*bleed;
    return {W, H, bleed, inset, html: `<div class="page spage" data-page="${esc(P.id || '')}" style="width:${W}pt;height:${H}pt;background:${inset ? '#fff' : 'var(--ct-night)'}">
      <div class="sheet abs panel" style="left:${bleed}pt;top:${bleed}pt;width:${trimW}pt;height:${trimH}pt;${inset ? `clip-path:inset(${inset}pt)` : ''}">${inner}</div></div>`}; };
  // everything a page does after its html is in: wait for pictures, fit, crop
  CT.finish = async D => { await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })));
    CT.fitOnes(); CT.fitWraps(); CT.fit();
    if(window.ContactCard) ContactCard.fit(document);
    if(D.plan && window.PlanInk){ PlanInk.applyAll(D, false);
      await Promise.all([...document.querySelectorAll('img[data-plan]')].map(i => i.complete && i.naturalWidth ? (i.decode ? i.decode().catch(() => 0) : 0) : new Promise(r => { i.onload = i.onerror = r; }))); }
    CT.issues.push(...CT.focus(D)); };

  // ---------- print checks ----------
  // Overflow per slot, type under 8 pt (6 pt fine print), photos under 300 ppi at print size, empty slots, prices, sample text on a
  // real agent's piece, a photo slot too thin, the same space twice on a page, the contact card's own checks.
  CT.check = function(D, extra){ const issues = [...CT.issues, ...(extra || [])];
    if(D && D.preview) issues.push({slot: 'copy', kind: 'preview-text', detail: 'rough-draft preview lines; the writer has not run'});
    const sample = /\b(avery morgan|any brokerage|your brokerage|your website|lorem|ipsum|placeholder|tbd|xx+)\b|555[.\-]01\d\d/i, screen = !!(D.piece && D.piece.px);
    document.querySelectorAll('[data-slot]').forEach(el => { const name = el.dataset.slot, cs = getComputedStyle(el), txt = el.textContent.trim();
      if(!el.getClientRects().length || el.closest('.cc')) return;
      const size = parseFloat(cs.fontSize)*72/96, oneLine = cs.whiteSpace === 'nowrap', max = +el.dataset.lines || 0;
      const over = el.querySelector('img') ? false : oneLine ? el.scrollWidth > el.clientWidth + 1 : max ? CT.lines(el).n > max || el.scrollWidth > el.clientWidth + 1 : el.scrollHeight > el.clientHeight + 1;
      if(over) issues.push({slot: name, kind: 'overflow', text: txt.slice(0, 80)});
      if(!screen && txt && size < 8 && !el.dataset.fine) issues.push({slot: name, kind: 'type-too-small', size: +size.toFixed(1)});
      if(!screen && txt && size < 6) issues.push({slot: name, kind: 'fine-print-below-6pt', size: +size.toFixed(1)});
      if(!txt && !el.dataset.optional && !el.querySelector('img')) issues.push({slot: name, kind: 'empty-slot'});
      if(/\$\s?\d/.test(txt)) issues.push({slot: name, kind: 'price', text: txt.slice(0, 80)});
      if(!D.sample && sample.test(txt)) issues.push({slot: name, kind: 'placeholder', text: txt.slice(0, 80)}); });
    document.querySelectorAll('.tx[data-fit]').forEach(el => { const L = +el.dataset.lines; if(!L) return; const m = CT.lines(el);
      if(m.n !== L) issues.push({slot: el.dataset.slot, kind: 'caption-short', lines: m.n, want: L}); });
    document.querySelectorAll('.ph').forEach(el => { const img = el.querySelector('img'), slot = el.dataset.slotPhoto || el.dataset.photo || 'photo';
      if(!img){ issues.push({slot, kind: 'empty-photo-slot'}); return; }
      if(!img.complete || !img.naturalWidth){ issues.push({slot, kind: 'photo-missing', src: img.getAttribute('src')}); return; }
      const wIn = el.clientWidth/96, hIn = el.clientHeight/96, ppi = Math.min(img.naturalWidth/wIn, img.naturalHeight/hIn);
      if(ppi < 300) issues.push({slot, photo: el.dataset.photo, kind: 'photo-under-300ppi', ppi: Math.round(ppi), placedIn: [+wIn.toFixed(2), +hIn.toFixed(2)]});
      const h = el.clientHeight*72/96, w = el.clientWidth*72/96; if(!screen && (h < 85 || w/h > 3.4)) issues.push({slot, kind: 'photo-too-thin', detail: `${w.toFixed(0)} x ${h.toFixed(0)} pt`}); });
    document.querySelectorAll('.panel').forEach(pn => { const ids = [...pn.querySelectorAll('.ph[data-photo]')].map(e => e.dataset.photo).filter(Boolean);
      ids.forEach((id, i) => { if(ids.indexOf(id) !== i) issues.push({slot: id, kind: 'duplicate-photo', detail: `${id} is on the page twice`}); });
      CT.spaceRepeats(D, [...new Set(ids)]).forEach(([sp, ps]) => issues.push({slot: sp, kind: 'near-duplicate-photo', detail: `${ps.join(' and ')} show one space on one page`})); });
    if(/\bqr\b|scan for/i.test(document.body.innerText)) issues.push({slot: 'piece', kind: 'qr-text'});
    if(/virtually staged/i.test(document.body.innerText)) issues.push({slot: 'piece', kind: 'staging'});
    if(D.listing && D.listing.county && new RegExp('\\b' + D.listing.county + ' county\\b', 'i').test(document.body.innerText)) issues.push({slot: 'piece', kind: 'county'});
    if(window.ContactCard) issues.push(...ContactCard.check(document));
    return issues; };
})();

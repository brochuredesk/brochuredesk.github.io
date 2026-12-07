/* BrochureDesk · Sundown · the set's engine.
   The color is the listing's own evening: data.sundown (made by palette.py from the hero photo: the dusk of its sky, the rose near
   the roofline, the amber of its lit windows) sets every field. A hero with no dusk sky falls back to the agent's kit colors, then to a
   stock evening. Every field under type is darkened until white holds its contrast (AG.palette).
   The three marks: the melt (AG.ph: a photo's edge fades out through a mask, so the field's own color takes over with no hard edge),
   film grain (AG.grain: one seeded noise tile laid over fields and photos, under the type), the horizon (AG.hz: one thin amber line).
   Text: whole sentences picked from each spot's pool until its lines are full (AG.fill), then justified. */
(function(){
  const AG = window.AG = {};
  const esc = AG.esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  AG.data = () => JSON.parse(document.getElementById('brochure-data').textContent || '{}');
  const n2 = v => +(+v).toFixed(2);

  // ---------- color ----------
  const rgb = h => { h = String(h || '').replace('#', ''); if(h.length === 3) h = h.split('').map(c => c + c).join(''); const n = parseInt(h, 16) || 0; return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
  const hex = c => '#' + c.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const lum = h => { const c = rgb(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
  const contrast = AG.contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const mix = AG.mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v + (y[i] - v) * t)); };
  const rgba = (h, a) => { const c = rgb(h); return `rgba(${c[0]},${c[1]},${c[2]},${n2(a)})`; };
  const STOCK = {duskColor: '#9aa6f2', rose: '#d98cc4', amber: '#e2ac62', night: '#16172b'};
  // the evening every page is set in. src: 'photo' (the hero's own dusk), 'kit' (the agent's colors), 'stock'
  AG.palette = D => {
    const P = D.sundown || {}, c = (D.brand || {}).colors || {};
    let dusk, rose, amber, night, src;
    if(P.dusk && P.duskColor){ src = 'photo'; dusk = P.duskColor; rose = P.rose || mix(dusk, STOCK.rose, .6); amber = P.amber || STOCK.amber; night = P.night || mix(dusk, '#000000', .86); }
    else if(c.main || c.dark){ src = 'kit'; const base = c.dark || c.main; night = mix(base, '#000000', .35); dusk = mix(c.main || base, '#ffffff', .45); rose = mix(c.main || base, c.accent || STOCK.rose, .4); amber = c.accent || STOCK.amber; }
    else { src = 'stock'; dusk = STOCK.duskColor; rose = STOCK.rose; amber = STOCK.amber; night = STOCK.night; }
    const hold = (col, on, min) => { let k = 0; while(contrast(col, on) < min && k++ < 60) col = mix(col, lum(on) > .5 ? '#000000' : '#ffffff', .06); return col; };
    night = hold(night, '#ffffff', 14);                                   // the base field: white on it at 14:1 or better
    let violet = hold(mix(night, dusk, .46), '#ffffff', 5.6);             // the glows: never lighter than white at 5.6:1 (body type sits on them)
    let roseF = hold(mix(night, rose, .44), '#ffffff', 5.6);
    let ember = hold(mix(night, amber, .30), '#ffffff', 6.5);
    const deep = mix(night, dusk, .18);
    amber = hold(mix(amber, '#ffffff', .06), violet, 4.6); amber = hold(amber, roseF, 4.6);   // the accent reads on the lightest glow
    const haze = mix('#ffffff', dusk, .06), soft = hold(mix('#ffffff', dusk, .30), violet, 4.6);
    const k = AG.k = {src, night, deep, violet, rose: roseF, ember, amber, haze, soft, dusk, sky: P.top || []};
    const r = document.documentElement.style, set = (n, v) => r.setProperty(n, v);
    set('--ag-night', night); set('--ag-deep', deep); set('--ag-violet', violet); set('--ag-rose', roseF); set('--ag-ember', ember); set('--ag-amber', amber);
    set('--ag-haze', haze); set('--ag-soft', soft); set('--cc-paper', night);
    return k;
  };
  // the field: soft glows of the evening's colors on the night base. glows: [[color key, cx, cy, rx, ry, strength 0-1], ...] in pt.
  // Returned as one CSS background for the page itself (no box is drawn, so nothing has an edge).
  AG.PAPER = '#f6f4fa';
  AG.bg = (glows, dx, dy) => { const k = AG.k; dx = dx || 0; dy = dy || 0;
    // ['paper', y0, y1, fade]: a light write-in field from y0 to y1 (sign-in sheet, feedback card), drawn over the glows, eased in and out
    return (glows || []).map(([c, x, y, rx, ry, a]) => { if(c === 'paper'){ const y0 = x + dy, y1 = y + dy, f = rx || 8, pp = AG.PAPER;
        return `linear-gradient(180deg, ${rgba(pp, 0)} ${n2(y0)}pt, ${rgba(pp, 1)} ${n2(y0 + f)}pt, ${rgba(pp, 1)} ${n2(y1 - f)}pt, ${rgba(pp, 0)} ${n2(y1)}pt)`; }
      const col = k[c] || c; a = a == null ? 1 : a;
      return `radial-gradient(${n2(rx)}pt ${n2(ry)}pt at ${n2(x + dx)}pt ${n2(y + dy)}pt, ${rgba(col, a)} 0%, ${rgba(col, a * .82)} 18%, ${rgba(col, a * .55)} 38%, ${rgba(col, a * .27)} 58%, ${rgba(col, a * .09)} 78%, ${rgba(col, 0)} 100%)`; }).concat([k.night]).join(','); };

  // ---------- grain ----------
  let TILE = null;
  const tile = () => { if(TILE) return TILE; const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), im = x.createImageData(256, 256);
    let s = 20261205; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
    for(let i = 0; i < im.data.length; i += 4){ const v = 128 + (rnd() + rnd() + rnd() - 1.5) * 96; im.data[i] = im.data[i + 1] = im.data[i + 2] = Math.max(0, Math.min(255, v)); im.data[i + 3] = 255; }
    x.putImageData(im, 0, 0); return (TILE = c); };
  // one canvas per page, under the type: drawn after the page is in the document
  AG.grainTag = (x, y, w, h) => `<canvas class="ag-grain" data-clear-skip="1" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt"></canvas>`;
  AG.grain = () => document.querySelectorAll('canvas.ag-grain').forEach(c => { const r = c.getBoundingClientRect(), k = 2; c.width = Math.round(r.width * k); c.height = Math.round(r.height * k);
    const x = c.getContext('2d'); x.fillStyle = x.createPattern(tile(), 'repeat'); x.fillRect(0, 0, c.width, c.height); });

  // ---------- photos ----------
  // the melt: an eased fade over the last `f` of the photo toward that side (0-1 of its width or height)
  // owner 12/5 review: less fade, more of each photo at full strength, some fade kept. Every melt zone is cut to AG.MELT of its
  // old size (one place, so print, socials, slides and the email all carry it); type that sat in the old melt keeps its contrast
  // from a local glow behind the type (.on / .sh), never from re-fading the photo.
  // owner 12/6 review: "not lighter; same strength of fade, shorter and faster, covering less of each photo". The zone drops from
  // .56 to .40 of its first depth, and AG.RAMP holds the photo near full strength longer, then falls faster to the same end: the
  // last 8% of the zone is the field's own color, as strong as before.
  AG.MELT = .40;
  // [v, alpha]: v = place in the melt zone, 1 = where it starts on the photo, 0 = the photo's edge
  AG.RAMP = [[1, 1], [.8, .94], [.64, .8], [.5, .56], [.38, .32], [.27, .14], [.16, .04], [.08, 0]];
  // the gradient stops from s% (photo at full strength) to e% (the field's color), in the gradient's own direction
  AG.ramp = (s, e) => AG.RAMP.map(([v, a]) => `${a >= 1 ? '#000' : a <= 0 ? 'transparent' : `rgba(0,0,0,${a})`} ${n2(e - (e - s) * v)}%`).join(', ');
  const fade = (side, f) => { f = f * AG.MELT;
    return `linear-gradient(to ${side}, #000 0, ${AG.ramp((1 - f) * 100, 100)}, transparent 100%)`; };
  // box [x, y, w, h] in pt; o.melt {top, bottom, left, right}: share of the photo that fades on that side
  AG.ph = (D, id, box, slot, o) => { o = o || {}; const p = (D.photos || {})[id] || {}, m = o.melt || {}, g = [];
    for(const s of ['bottom', 'top', 'left', 'right']) if(m[s]) g.push(fade(s, m[s]));
    const mask = g.length ? `-webkit-mask-image:${g.join(',')};-webkit-mask-composite:source-in;mask-image:${g.join(',')};mask-composite:intersect;` : '';
    return `<div class="ph" data-photo="${esc(id || '')}" data-slot-photo="${esc(slot || '')}"${o.focus ? ` data-focus="${o.focus}"` : ''} style="left:${n2(box[0])}pt;top:${n2(box[1])}pt;width:${n2(box[2])}pt;height:${n2(box[3])}pt">${id && p.src ? `<img src="${esc(p.src)}" alt="" style="${mask}">` : ''}</div>`; };
  // after layout: each photo's crop. A photo with a house box (fractions of the photo) keeps the whole house inside its box; data-focus="x,y"
  // (0-1) sets any other photo's crop point. A house that does not fit is reported.
  AG.focus = D => { const issues = [];
    document.querySelectorAll('.ph[data-photo]').forEach(el => { const p = (D.photos || {})[el.dataset.photo], img = el.querySelector('img'); if(!p || !img) return;
      const W = p.w || img.naturalWidth, H = p.h || img.naturalHeight; if(!W || !H) return;
      const tw = el.clientWidth, th = el.clientHeight, ia = W / H, ta = tw / th, vis = ia > ta ? {w: ta / ia, h: 1} : {w: 1, h: ia / ta};
      let fx = .5, fy = .5; if(el.dataset.focus){ const f = el.dataset.focus.split(',').map(Number); fx = f[0]; fy = f[1]; }
      if(p.box){ const [x0, y0, x1, y1] = p.box, place = (lo, hi, v) => v >= 1 ? .5 : Math.min(1 - v, Math.max(0, (lo + hi) / 2 - v / 2)) / (1 - v);
        if(vis.w < 1) fx = place(x0, x1, vis.w); if(vis.h < 1) fy = el.dataset.focus ? Math.min(Math.max(fy, (y1 - vis.h) / (1 - vis.h)), y0 / (1 - vis.h)) : place(y0, y1, vis.h);
        const ox = (1 - vis.w) * fx, oy = (1 - vis.h) * fy;
        if(x0 < ox - .004 || x1 > ox + vis.w + .004 || y0 < oy - .004 || y1 > oy + vis.h + .004) issues.push({slot: el.dataset.slotPhoto || el.dataset.photo, kind: 'house-cropped', detail: 'the whole house does not fit this photo box'}); }
      img.style.objectPosition = `${(fx * 100).toFixed(1)}% ${(fy * 100).toFixed(1)}%`; });
    return issues; };
  AG.placements = () => [...document.querySelectorAll('.ph img')].map(img => ({src: img.getAttribute('src'), w: img.parentElement.clientWidth / 96, h: img.parentElement.clientHeight / 96}));

  // ---------- pieces of a page ----------
  AG.hz = (x, y, w) => `<div class="ag-hz" style="left:${n2(x)}pt;top:${n2(y)}pt;width:${n2(w)}pt"></div>`;
  // a text box. o: {w, h, cls, style, attrs, fixed}
  AG.t = (slot, x, y, html, o) => { o = o || {};
    return `<div class="t ${o.cls || ''}" data-slot="${slot}" data-fixed="1"${o.lines ? ` data-lines="${o.lines}"` : ''}${o.attrs ? ' ' + o.attrs : ''} style="left:${n2(x)}pt;top:${n2(y)}pt;${o.w ? `width:${n2(o.w)}pt;` : ''}${o.h ? `height:${n2(o.h)}pt;` : ''}${o.style || ''}">${html}</div>`; };
  // a write-up or caption: `lines` full lines picked from the pool. o: {cls 'ag-p' | 'ag-c', fs, lh, style}
  // a write-up takes only whole sentences: one with no verb is a fragment (the standards check's list, scripts/libsets/standards_check.py)
  const VERBS = (() => { const out = new Set(["there", "it's", "there's", "that's", "here's", "i'd", "i'll", "you'll", "we'll", "isn't", "aren't", "doesn't", "don't"]);
    ('be is are was were been being am have has had do does did can could will would may might must shall should add anchor answer bring build call carry catch circle climb close come cook cover cross face feel fill finish fit flank frame give glow go ' +
     'greet guide hang head help hide hold hug keep lead leave let lie light line list live look make mark match mean meet move need offer open overlook pass peak point pour pull put raise reach rest ride rise roll run say see seat sell serve set share shine show sit sleep slope ' +
     'slow spill stand start stay step stretch suit surround take talk tell top tuck turn wait walk want wrap write work hear know include sits sat stood ran rose hung led held kept built laid lit made met put told took went came gave got brought began bought ' +
     'sold found left felt read redone replaced reworked leveled braced finished updated added painted installed remodeled renovated explain plan get stop lift continue end begin divide separate connect join span border edge enclose shade warm trim floor cap flood ring back front age matter').split(' ')
      .forEach(b => [b, b + 's', b + 'es', b + 'ed', b + 'd', b + 'ing', b.endsWith('y') ? b.slice(0, -1) + 'ies' : b, b.endsWith('e') ? b.slice(0, -1) + 'ing' : b].forEach(v => out.add(v)));
    return out; })();
  const verbIn = s => { const w = String(s).toLowerCase().replace(/’/g, "'").match(/[a-z0-9][a-z0-9'½-]*/g) || []; return w.length < 3 || w.some(x => VERBS.has(x)) || /\b(i|we|you)\b/i.test(s); };
  AG.whole = s => String(s).trim().split(/(?<=[.!?])\s+(?=[A-Z0-9"“‘])/).every(verbIn);
  AG.para = (slot, x, y, w, lines, pool, o) => { o = o || {}; const cap = o.cls === 'ag-c', lh = o.lh || (cap ? 13.4 : 15.4), fs = o.fs || (cap ? 9.4 : 10.4);
    const list = [].concat((pool && pool.s) || pool || []).map(v => Array.isArray(v) ? v[0] : v).filter(Boolean).filter(AG.whole);
    return `<div class="t ${o.cls || 'ag-p'}" data-slot="${slot}" data-fixed="1" data-lines="${lines}" data-nmin="${lines}" data-nmax="${lines}"${o.attrs ? ' ' + o.attrs : ''} data-s='${esc(JSON.stringify(list)).replace(/'/g, '&#39;')}' style="left:${n2(x)}pt;top:${n2(y)}pt;width:${n2(w)}pt;height:${n2(lines * lh)}pt;font-size:${fs}pt;line-height:${lh}pt;${o.style || ''}"></div>`; };
  // the place line and the facts, all from the listing
  AG.place = L => [L.city, [L.state, L.zip].filter(Boolean).join(' ')].filter(Boolean).join(', ');
  AG.street = L => { const m = /^(\d+[A-Za-z]?)\s+(.*)$/.exec(String(L.address || '').trim()); return m ? {no: m[1], st: m[2]} : {no: '', st: String(L.address || '')}; };
  AG.facts = D => { const L = D.listing || {}, out = [];
    if(L.beds) out.push([String(L.beds), +L.beds === 1 ? 'Bedroom' : 'Bedrooms']);
    if(L.baths){ const b = window.BD && BD.bathNum ? BD.bathNum(L) : {num: String(L.baths), label: 'Full Baths'}; out.push([b.num, b.label]); }
    if(L.sqft) out.push([Number(L.sqft).toLocaleString('en-US'), 'Square Feet']);
    if(L.yearBuilt) out.push([String(L.yearBuilt), 'Year Built']);
    const st = {1: 'One', 2: 'Two', 3: 'Three', 4: 'Four'}[+L.stories]; if(st) out.push([st, +L.stories === 1 ? 'Story' : 'Stories']);
    return out; };
  // the facts as one quiet row: numeral in the display face, its word in tracked caps. n: how many (from the front)
  AG.factRow = (D, x, y, w, o) => { o = o || {}; const f = AG.facts(D).slice(0, o.n || 5);
    return `<div class="t ag-facts" data-fixed="1" style="left:${n2(x)}pt;top:${n2(y)}pt;width:${n2(w)}pt;${o.fn ? `--fn:${o.fn}pt;` : ''}${o.fl ? `--fl:${o.fl}pt;` : ''}${o.style || ''}">` +
      f.map(([n, l], i) => `<div class="f"><b data-slot="fact.${i + 1}.n" data-fixed="1">${n}</b><span data-slot="fact.${i + 1}" data-fixed="1">${esc(l)}</span></div>`).join('') + `</div>`; };
  // the listing's own "what's new" list as one running italic line of notes, an amber point between each; fills its box exactly (AG.notesFit)
  AG.notes = (D, slot, x, y, w, h, o) => { o = o || {}; const items = ((D.listing || {}).whatsNew || []).map(s => esc(String(s).trim().replace(/\.$/, '')));
    return items.length ? `<div class="t ag-notes" data-slot="${slot}" data-fixed="1" data-notes="${o.lh || 1.42}" data-max="${o.max || 17}" data-min="${o.min || 10}" data-items='${esc(JSON.stringify(items)).replace(/'/g, '&#39;')}' data-label="${esc(o.label || '')}" style="left:${n2(x)}pt;top:${n2(y)}pt;width:${n2(w)}pt;height:${n2(h)}pt;overflow:hidden">${o.label ? `<b>${esc(o.label)}</b> ` : ''}${items.join(' <i>·</i> ')}</div>` : ''; };
  AG.notesFit = () => document.querySelectorAll('[data-notes]').forEach(el => { const H = el.clientHeight, lo = +el.dataset.min, hi = +el.dataset.max, W0 = parseFloat(el.style.width); let best = null;
    el.style.textAlign = 'left'; el.style.textAlignLast = 'auto';
    const LH = +el.dataset.notes || 1.42;
    const search = () => { best = null;
    for(let fs = hi; fs >= lo && !(best && best.ok && best.h / H > .9); fs -= .05){ const lh = Math.round(fs * LH * 10) / 10; el.style.fontSize = fs.toFixed(2) + 'pt'; el.style.lineHeight = lh + 'pt';
      for(let w = W0; w >= W0 * .93; w -= 2){ el.style.width = w + 'pt'; const L = AG.lines(el), n = L.fills.length, hpx = n * lh * 96 / 72; if(hpx > H + .5) continue;
        const ok = n > 1 && Math.min(...L.fills.slice(0, -1)) >= .88 && L.fills[n - 1] >= .93, score = (ok ? 10 : 0) + hpx / H + L.fills[n - 1] * .3 + Math.min(...L.fills) * .3;
        if(!best || score > best.score) best = {fs, lh, score, n, ok, w, h: hpx}; if(ok && hpx / H > .9) break; } } };
    search();
    // a longer list than the box holds (or none that sets clean): the last items drop, one at a time, down to three (12/6 versions);
    // a list that already fits is set exactly as before
    if(!(best && best.ok) && el.dataset.items){ const items = JSON.parse(el.dataset.items), lab = el.dataset.label, html0 = el.innerHTML, b0 = best;
      for(let k = items.length - 1; k >= 3 && !(best && best.ok); k--){ el.innerHTML = (lab ? `<b>${lab}</b> ` : '') + items.slice(0, k).join(' <i>·</i> '); el.style.width = W0 + 'pt'; search(); }
      if(!(best && best.ok)){ el.innerHTML = html0; el.style.width = W0 + 'pt'; search(); if(!best) best = b0; } }
    if(best){ el.style.width = best.w + 'pt'; el.style.fontSize = best.fs.toFixed(2) + 'pt'; el.style.lineHeight = best.lh + 'pt'; const pad = Math.max(0, (H * 72 / 96 - best.n * best.lh) / 2);
      // the box draws in to its lines, centered where the full box sat: never a part-empty box
      el.style.top = (parseFloat(el.style.top) + pad - 1).toFixed(2) + 'pt'; el.style.height = (best.n * best.lh + 2).toFixed(2) + 'pt'; el.style.paddingTop = '1pt'; el.style.boxSizing = 'border-box'; }
    el.style.textAlign = best && best.ok ? '' : 'left'; el.style.textAlignLast = best && best.ok ? '' : 'left'; });
  // a headline of two or three lines: balanced, its box drawn in to its longest line, its last line never a stub
  AG.snug = () => document.querySelectorAll('[data-snug]').forEach(el => { const max = +el.dataset.snug, fs0 = parseFloat(getComputedStyle(el).fontSize) * .75, lh0 = parseFloat(getComputedStyle(el).lineHeight) * .75;
    el.style.whiteSpace = 'nowrap'; el.style.width = 'auto';
    for(let k = 1; k >= .8; k -= .02){ el.style.fontSize = (fs0 * k).toFixed(2) + 'pt'; if(el.getBoundingClientRect().width * .75 <= max - 4){ el.style.width = (el.getBoundingClientRect().width * .75 + 4).toFixed(2) + 'pt'; el.dataset.lines = 1; return; } }
    el.style.whiteSpace = ''; el.style.fontSize = fs0 + 'pt';
    el.style.textWrap = 'balance'; const rows = () => { const r = document.createRange(); r.selectNodeContents(el); const m = new Map(); for(const q of r.getClientRects()){ if(q.width < 1) continue; const k = Math.round(q.top); const o = m.get(k) || {l: q.left, r: q.right}; o.l = Math.min(o.l, q.left); o.r = Math.max(o.r, q.right); m.set(k, o); } return [...m.entries()].sort((a, b) => a[0] - b[0]).map(e => e[1].r - e[1].l); };
    let best = null; for(const k of [1, .97, 1.03, .94, 1.06, .91, .88]){ el.style.width = max + 'pt'; el.style.fontSize = (fs0 * k).toFixed(2) + 'pt'; el.style.lineHeight = (lh0 * k).toFixed(2) + 'pt'; const w = rows(); if(!w.length) continue;
      const wide = Math.max(...w), last = w[w.length - 1] / wide; if(!best || last > best.last + .02) best = {k, wide, last, n: w.length}; if(w.length === 1 || last >= .86) break; }
    if(best){ el.style.fontSize = (fs0 * best.k).toFixed(2) + 'pt'; el.style.lineHeight = (lh0 * best.k).toFixed(2) + 'pt'; el.style.paddingRight = '4pt'; el.style.width = (best.wide * .75 + 5.5).toFixed(2) + 'pt'; el.dataset.lines = best.n;
      if(best.n > 1){ const r = document.createRange(), tn = el.firstChild, txt = el.textContent, parts = []; let start = 0, top = null;
        for(let i = 0; i < txt.length; i++){ r.setStart(tn, i); r.setEnd(tn, i + 1); const q = r.getClientRects()[0]; if(!q || q.width < .2) continue; const t = Math.round(q.top); if(top !== null && t > top + 2){ parts.push(txt.slice(start, i).trim()); start = i; } top = t; }
        parts.push(txt.slice(start).trim());
        if(parts.length === best.n){ el.innerHTML = parts.map(x => `<span style="display:block;white-space:nowrap">${esc(x)}</span>`).join(''); const fs = parseFloat(getComputedStyle(el).fontSize);
          const sp = [...el.children], ws = sp.map(e => { e.style.display = 'inline-block'; const w = e.getBoundingClientRect().width; e.style.display = 'block'; return w; }), wide = Math.max(...ws);
          sp.forEach((e, i) => { const n = e.textContent.length - 1; if(n > 0 && ws[i] < wide - 1) e.style.letterSpacing = Math.min(.03 * fs, (wide - ws[i]) / n).toFixed(2) + 'px'; }); } } } });

  // ---------- text that fills its lines ----------
  AG.lines = el => { const r = document.createRange(); r.selectNodeContents(el); const cs = getComputedStyle(el), lh = parseFloat(cs.lineHeight) || 12, rows = [];
    for(const q of r.getClientRects()){ if(q.width < .5 || q.height < .5) continue; const m = (q.top + q.bottom) / 2, row = rows.find(x => Math.abs(x.m - m) < lh * .5); if(row){ row.l = Math.min(row.l, q.left); row.r = Math.max(row.r, q.right); } else rows.push({m, l: q.left, r: q.right}); }
    const b = el.getBoundingClientRect(), inner = b.width - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
    return {n: rows.length, fills: rows.sort((a, c) => a.m - c.m).map(x => (x.r - x.l) / inner)}; };
  // whole sentences from the spot's pool, in the pool's order, that set in exactly its line count with every line full
  AG.fill = () => { document.querySelectorAll('[data-s][data-lines]').forEach(AG.fillOne); AG.fillUnder(); };
  AG.fillOne = el => { const pool = JSON.parse(el.dataset.s || '[]'), N = +el.dataset.lines; if(!pool.length || !N) return;
    el.style.textAlign = 'left'; el.style.textAlignLast = 'auto';
    const measure = ids => { el.textContent = ids.map(i => pool[i]).join(' '); return AG.lines(el); };
    let best = null, tries = 0;
    const score = L => L.n !== N ? -10 + L.n - Math.abs(L.n - N) * 2 : Math.min(...L.fills.slice(0, -1), 1) * .4 + L.fills[N - 1];
    const walk = (ids, from) => { if(tries > 900 || (best && best.done)) return;
      for(let i = from; i < pool.length; i++){ const next = ids.concat(i), L = measure(next); tries++;
        if(L.n > N) continue;
        const sc = score(L), done = L.n === N && L.fills[N - 1] >= .93 && (N < 2 || Math.min(...L.fills.slice(0, -1)) >= .84);
        if(!best || sc > best.sc) best = {ids: next, sc, done};
        if(done){ best = {ids: next, sc, done: true}; return; }
        walk(next, i + 1); if(tries > 900 || (best && best.done)) return; } };
    walk([], 0);
    const L = measure(best ? best.ids : pool.map((_, i) => i)); el.dataset.fillok = best && best.done ? '1' : '0';
    if(L.n === N && L.fills[N - 1] >= .9){ el.style.textAlign = 'justify'; el.style.textAlignLast = 'justify'; } else { el.style.textAlign = ''; el.style.textAlignLast = ''; } };
  // the write-up under a room sizes table is long when the table is short: if no pick of sentences fills every line, the type moves
  // by a hair (0.3 pt at most, no reader sees it) and the pick runs again, so the block always ends full and level with the plan
  AG.fillUnder = () => document.querySelectorAll('[data-under-table][data-fillok="0"]').forEach(el => { const fs = parseFloat(el.style.fontSize);
    for(const d of [.1, -.1, .2, -.2, .3, -.3]){ el.style.fontSize = (fs + d) + 'pt'; AG.fillOne(el); if(el.dataset.fillok === '1') return; }
    el.style.fontSize = fs + 'pt'; AG.fillOne(el); });
  // a one-line display word wider than its box steps down until it fits (never under `min`)
  AG.fitWide = () => document.querySelectorAll('[data-fit]').forEach(el => { const min = +el.dataset.fit || 18; let fs = parseFloat(getComputedStyle(el).fontSize) * .75, k = 0;
    while(el.scrollWidth > el.clientWidth + 1 && fs > min && k++ < 200){ fs -= .5; el.style.fontSize = fs + 'pt'; } });

  // ---------- open house, from data only ----------
  AG.openHouse = D => { const O = D.openHouse || {}, A = D.agent || {}, kinds = {public: 'Open House', broker: 'Broker Open House', realtor: 'REALTOR® Open House'};
    let kind = O.kind in kinds ? O.kind : 'public'; if(kind === 'realtor' && !A.nar) kind = 'broker';
    const r = {kind, label: kinds[kind], long: '', weekday: '', monthDay: '', time: ''};
    const dt = /^\d{4}-\d{2}-\d{2}$/.test(O.date || '') ? new Date(O.date + 'T12:00:00') : null;
    if(dt && !isNaN(dt)){ const f = o => dt.toLocaleDateString('en-US', o); r.weekday = f({weekday: 'long'}); r.monthDay = `${f({month: 'long'})} ${f({day: 'numeric'})}`; r.long = `${r.weekday}, ${r.monthDay}`; } else if(O.date) r.long = String(O.date);
    const t12 = s => { const m = /^(\d{1,2}):(\d{2})$/.exec(s || ''); if(!m) return null; let H = +m[1]; const M = +m[2], ap = H >= 12 ? 'PM' : 'AM'; H = H % 12 || 12; return {txt: `${H}:${String(M).padStart(2, '0')}`, ap}; };
    const a = t12(O.start), z = t12(O.end);
    if(a && z) r.time = a.ap === z.ap ? `${a.txt} to ${z.txt} ${z.ap}` : `${a.txt} ${a.ap} to ${z.txt} ${z.ap}`; else if(a) r.time = `${a.txt} ${a.ap}`;
    return r; };

  // ---------- the shared contact card, set on the field ----------
  AG.card = (D, box, o) => window.ContactCard ? ContactCard.html(box, D.agent || {}, Object.assign({}, D.brand || {}, {logo: AG.logoSrc(D)}), Object.assign({fieldAccent: true, floor: 8.6, fine: ''}, o || {})) : '';
  AG.logoSrc = D => { const b = D.brand || {}; return b.logoOnDark || b.logoKnockout || b.logo || ''; };
  AG.fine = D => { const A = D.agent || {}, b = D.brand || {}, L = D.listing || {};
    return [[A.designation, b.brokerage].filter(Boolean).join(', '), L.sqftSource ? `Square footage per ${L.sqftSource}` : '', (D.companion || {}).fineprint || 'Information deemed reliable but not guaranteed'].filter(Boolean).join('  ·  ') + '.'; };

  // ---------- the listing's own plan ----------
  AG.plan = (D, x, y, w, h, W, H) => { if(!D.plan || !window.IvoryPlan) return {html: '', issues: [], usedW: 0, usedH: 0};
    const r = IvoryPlan.draw(D.plan, {x, y, w, h}, {allowRotate: false});
    return {html: `<div class="abs planwrap" style="left:0;top:0;width:${W || 612}pt;height:${H || 792}pt">${r.html}</div>`, issues: r.issues || [], usedW: r.usedW || w, usedH: r.usedH || h}; };
  // the plan zone (owner 12/6/2026, Sundown address book p26/p30: "make the floor plans larger; they're not filling up the space"):
  // floors held to the zone's width (three or four tall floors in a row) first take up to `widen` pt more width from the room sizes
  // column beside them; what height is still left over comes off the zone's bottom (the plan sits at the top and the table's
  // write-up ends level with it), and the piece hands that height to the photos below: never blank space.
  // Returns {pl, w, h, slack, colX, colW}.
  AG.planZone = (D, x, y, w, h, colX, colW, widen) => { let pl = AG.plan(D, x, y, w, h), pw = w;
    if(pl.html && widen && pl.usedH < h - 30){ const p2 = AG.plan(D, x, y, w + widen, h); if(p2.usedH > pl.usedH + 4){ pl = p2; pw = w + widen; colX += widen; colW -= widen; } }
    const slack = pl.html ? Math.max(0, Math.floor(h - pl.usedH - 2)) : 0;
    if(slack > 8) pl = AG.plan(D, x, y, pw, h - slack);
    return slack > 8 ? {pl, w: pw, h: h - slack, slack, colX, colW} : {pl, w: pw, h, slack: 0, colX, colW}; };
  // every room the listing gives, with its size, as tight ruled rows. cols: how many columns of rows
  AG.rooms = (D, slot, x, y, w, rowH, cols) => { const rooms = ((D.listing || {}).rooms || []).filter(r => r && r.name && r.size); cols = cols || 1; const per = Math.ceil(rooms.length / cols), gap = 18, cw = (w - gap * (cols - 1)) / cols; let h = '';
    for(let c = 0; c < cols; c++){ const part = rooms.slice(c * per, (c + 1) * per);
      h += `<div class="t ag-rows" data-fixed="1" style="left:${n2(x + c * (cw + gap))}pt;top:${n2(y)}pt;width:${n2(cw)}pt;line-height:${n2(rowH - 1.5)}pt">` + part.map((r, i) => `<div data-slot="${slot}.${c * per + i + 1}.name" data-fixed="1">${esc(r.name)}</div><div data-slot="${slot}.${c * per + i + 1}.size" data-fixed="1">${esc(r.size)}</div>`).join('') + `</div>`; }
    return {html: h, rows: per, h: per * rowH}; };
  // a write-up under the room sizes table fills down to the bottom of the floor plan beside it (owner 12/6/2026): the gap under the
  // table stays; fewer rooms, a shorter table and a longer write-up. Whole lines only: what is left of a line is shared out among
  // the table's rows (a little taller each), so the last line ends level with the plan. Returns {rowH, lines, lh}.
  AG.tableFill = (D, top, bottom, gap, rowH, lh) => { const n = ((D.listing || {}).rooms || []).filter(r => r && r.name && r.size).length;
    if(!D.plan || !n) return {rowH, lines: 6, lh};
    let avail = bottom - top - gap - n * rowH;
    if(avail < 3 * lh){ const tight = Math.max(14, (bottom - top - gap - 3 * lh) / n); if(tight < rowH){ rowH = tight; avail = bottom - top - gap - n * rowH; } }
    const lines = Math.floor(avail / lh + .02); if(lines < 3) return {rowH, lines: 0, lh};
    let left = avail - lines * lh; const up = Math.min(left / n, 3); rowH += up; left -= up * n;
    return {rowH, lines, lh: lh + Math.max(0, left) / lines}; };

  // ---------- the palette sampler, in the page (12/6/2026: the order page runs no Python) ----------
  // The same reading templates/sundown/palette.py makes, step for step: the hero scaled to 320 px wide with Pillow's own LANCZOS
  // (its integer arithmetic, horizontal pass then vertical), HSV, the same masks and medians, Python's rounding. It runs only when the
  // data carries no "sundown" palette (a live order); the photo is read from its own file with no colour conversion. A photo the page
  // may not read keeps the old path: the agent's kit colors or the stock evening.
  const PB = 22, ONE = 2 ** PB;
  const sinc = x => { if(x === 0) return 1; x *= Math.PI; return Math.sin(x) / x; };
  const lanczos = x => (-3 <= x && x < 3) ? sinc(x) * sinc(x / 3) : 0;
  const coeffs = (inN, outN) => { const scale = inN / outN, fs = Math.max(1, scale), support = 3 * fs, out = [];
    for(let i = 0; i < outN; i++){ const c = (i + .5) * scale; let x0 = Math.trunc(c - support + .5), x1 = Math.trunc(c + support + .5); if(x0 < 0) x0 = 0; if(x1 > inN) x1 = inN;
      const w = []; let ww = 0; for(let x = x0; x < x1; x++){ const v = lanczos((x - c + .5) / fs); w.push(v); ww += v; }
      out.push({x0, k: w.map(v => { if(ww !== 0) v /= ww; return Math.trunc(v < 0 ? -.5 + v * ONE : .5 + v * ONE); })}); }
    return out; };
  const clip8 = v => v >= ONE * 256 ? 255 : v <= 0 ? 0 : Math.floor(v / ONE);
  const pyRound = v => { const f = Math.floor(v), d = v - f; return d > .5 ? f + 1 : d < .5 ? f : (f % 2 === 0 ? f : f + 1); };
  const hexc = c => '#' + c.map(v => Math.max(0, Math.min(255, pyRound(v))).toString(16).padStart(2, '0')).join('');
  const fmod = (a, m) => ((a % m) + m) % m;
  const rgb2hsv = (r, g, b) => { const mx = Math.max(r, g, b), mn = Math.min(r, g, b); if(mn === mx) return [0, 0, mx];
    const s = (mx - mn) / mx, rc = (mx - r) / (mx - mn), gc = (mx - g) / (mx - mn), bc = (mx - b) / (mx - mn);
    const h = r === mx ? bc - gc : g === mx ? 2 + rc - bc : 4 + gc - rc; return [fmod(h / 6, 1), s, mx]; };
  const hsv2rgb = (h, s, v) => { if(s === 0) return [v, v, v]; let i = Math.trunc(h * 6); const f = h * 6 - i, p = v * (1 - s), q = v * (1 - s * f), t = v * (1 - s * (1 - f)); i = fmod(i, 6);
    return [[v, t, p], [q, v, p], [p, v, t], [p, q, v], [t, p, v], [v, p, q]][i]; };
  const median = vals => { if(!vals.length) return null; const a = Float64Array.from(vals).sort(), n = a.length; return n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2; };
  AG.samplePixels = (px, iw, ih) => {   // px: RGBA bytes of the hero at full size
    const W = 320, H = Math.max(40, pyRound(W * ih / iw)), kx = coeffs(iw, W), ky = coeffs(ih, H);
    const mid = new Uint8Array(W * ih * 3), a = new Uint8Array(W * H * 3);
    for(let y = 0; y < ih; y++) for(let i = 0; i < W; i++){ const c = kx[i]; for(let ch = 0; ch < 3; ch++){ let s = ONE / 2; for(let t = 0; t < c.k.length; t++) s += px[(y * iw + c.x0 + t) * 4 + ch] * c.k[t]; mid[(y * W + i) * 3 + ch] = clip8(s); } }
    for(let j = 0; j < H; j++){ const c = ky[j]; for(let i = 0; i < W; i++) for(let ch = 0; ch < 3; ch++){ let s = ONE / 2; for(let t = 0; t < c.k.length; t++) s += mid[((c.x0 + t) * W + i) * 3 + ch] * c.k[t]; a[(j * W + i) * 3 + ch] = clip8(s); } }
    const N = W * H, Hh = new Float64Array(N), Sa = new Float64Array(N), Va = new Float64Array(N);
    for(let p = 0; p < N; p++){ const r = a[p * 3] / 255, g = a[p * 3 + 1] / 255, b = a[p * 3 + 2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; let h = 0;
      if(d > 1e-6){ if(mx === r) h = fmod((g - b) / d, 6); else if(mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4; }
      Hh[p] = h * 60; Sa[p] = mx > 0 ? d / Math.max(mx, 1e-6) : 0; Va[p] = mx; }
    const pick = f => { const out = []; for(let p = 0; p < N; p++) if(f(p, Math.floor(p / W) / H)) out.push(p); return out; };
    const med = ps => ps.length ? [0, 1, 2].map(ch => median(ps.map(p => a[p * 3 + ch]))) : null;
    const isSky = (p, row) => row < .45 && Va[p] > .70 && Sa[p] > .08 && (Hh[p] >= 200 || Hh[p] <= 10);
    const sky = pick(isSky), blue = sky.filter(p => Hh[p] >= 200 && Hh[p] < 250), pink = sky.filter(p => Hh[p] >= 262 || Hh[p] <= 10);
    let upperRows = 0; for(let y = 0; y < H; y++) if(y / H < .45) upperRows++;
    const share = sky.length / Math.max(1, upperRows * W), violet = sky.filter(p => Hh[p] >= 228).length / Math.max(1, sky.length), pinkShare = pink.length / Math.max(1, sky.length);
    const r3 = v => +v.toFixed(3), band = Math.max(2, Math.floor(H / 28));
    const top = [[0, .34], [.33, .67], [.66, 1]].map(([x0, x1]) => { const ps = []; for(let y = 0; y < band; y++) for(let x = Math.trunc(W * x0); x < Math.trunc(W * x1); x++) ps.push(y * W + x); return hexc(med(ps)); });
    const out = {dusk: !!(share > .06 && (violet > .25 || pinkShare > .04)), skyShare: r3(share), violetShare: r3(violet), roseShare: r3(pinkShare), top};
    let d = med(sky.filter(p => Hh[p] >= 215 && Hh[p] < 252)); if(!d) d = med(blue);
    const r = med(pink), lit = pick((p, row) => row > .3 && row < .8 && Hh[p] >= 18 && Hh[p] <= 52 && Sa[p] > .35 && Va[p] > .82), am = med(lit);
    if(d) out.duskColor = hexc(d);
    if(r && pink.length > 20){ const [hh, ss, vv] = rgb2hsv(r[0] / 255, r[1] / 255, r[2] / 255); out.roseSky = hexc(r); out.rose = hexc(hsv2rgb(hh, Math.max(ss, .36), Math.min(vv, .86)).map(c => c * 255)); }
    if(am && lit.length > 12) out.amber = hexc(am);
    if(d){ let [hh, ss] = rgb2hsv(d[0] / 255, d[1] / 255, d[2] / 255); hh = (200 <= hh * 360 && hh * 360 <= 300) ? fmod(hh * 360 + 6, 360) : hh * 360;
      out.night = hexc(hsv2rgb(hh / 360, Math.min(.62, Math.max(.45, ss + .12)), .17).map(c => c * 255));
      out.deep = hexc(hsv2rgb(hh / 360, Math.min(.55, Math.max(.4, ss + .08)), .30).map(c => c * 255)); }
    const bot = []; for(let y = H - band; y < H; y++) for(let x = 0; x < W; x++) bot.push(y * W + x); out.bottom = hexc(med(bot));
    return out; };
  AG.heroOf = D => { const P = D.photos || {}, h = (D.sw || {}).hero;
    if(h && P[h]) return h; if(P.front) return 'front';
    return Object.keys(P).find(k => /front|exterior/i.test([P[k].role, P[k].tags, P[k].room].join(' '))) || Object.keys(P)[0]; };
  AG.sample = async D => { const hero = AG.heroOf(D), p = (D.photos || {})[hero]; if(!p || !p.src) return null;
    const bm = await createImageBitmap(await (await fetch(p.src)).blob(), {colorSpaceConversion: 'none', premultiplyAlpha: 'none'});
    const cv = document.createElement('canvas'); cv.width = bm.width; cv.height = bm.height; const x = cv.getContext('2d', {willReadFrequently: true}); x.drawImage(bm, 0, 0);
    return Object.assign(AG.samplePixels(x.getImageData(0, 0, bm.width, bm.height).data, bm.width, bm.height), {hero, by: 'templates/sundown/ag.js'}); };

  // a social shape still held for a redesign (socials.json look.held, e.g. "js-story"; owner 12/6/2026) is not drawn: the page shows
  // "Coming soon" on the evening's night field, the size of the shape, and runs no checks of the held design
  AG.held = D => { const P = D.piece || {}, m = P.moment || (P.kind === 'oh-social' ? 'oh' : 'jl'); return !!P.shape && ((D.socialLook || {}).held || []).includes(m + '-' + P.shape); };
  AG.soon = D => { const P = D.piece || {}, px = P.px || [1080, 1920], W = px[0] / 2, H = px[1] / 2, k = AG.k || {};
    return `<div class="page soc panel" data-page="${esc(P.id || 'social')}" data-held="1" style="width:${W}px;height:${H}px;background:${k.night || STOCK.night};display:flex;align-items:center;justify-content:center">` +
      `<div style="font-family:'Jost',sans-serif;font-weight:500;letter-spacing:.22em;text-transform:uppercase;color:#ffffff;font-size:${Math.round(W * .05)}px">Coming soon</div></div>`; };

  // ---------- the page ----------
  AG.setup = async D => { if(!D.sundown){ try { D.sundown = await AG.sample(D) || undefined; } catch(e) { /* unreadable here: kit colors or the stock evening */ } }
    AG.palette(D);
    await Promise.all(['400 10pt "Bodoni Moda"', 'italic 400 10pt "Bodoni Moda"', '500 10pt "Bodoni Moda"', '600 10pt "Bodoni Moda"', '300 10pt "Jost"', '400 10pt "Jost"', '500 10pt "Jost"', '600 10pt "Jost"'].map(f => document.fonts.load(f).catch(() => 0))); };
  AG.loaded = () => Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })));
  // a single piece (flyer, postcard, sheet, card): print adds 0.125 in bleed where the piece bleeds, or the white home-printer margin
  AG.frame = (D, W, H, inner, glows) => { const mode = D.mode || 'email', P = D.piece || {};
    const bleed = (mode === 'print' && P.print === 'bleed') ? 9 : 0, inset = (mode === 'print' && P.print === 'margin') ? (P.margin || 18) : 0;
    return {W: W + 2 * bleed, H: H + 2 * bleed, bleed, inset, html: `<div class="page spage" data-page="${esc(P.id || '')}" style="width:${W + 2 * bleed}pt;height:${H + 2 * bleed}pt;background:${inset ? '#ffffff' : AG.bg(glows, bleed, bleed)}">` +
      `<div class="sheet abs panel" style="left:${bleed}pt;top:${bleed}pt;width:${W}pt;height:${H}pt;${inset ? `clip-path:inset(${inset}pt);background:${AG.bg(glows, 0, 0)}` : ''}">${inner}${AG.grainTag(-bleed, -bleed, W + 2 * bleed, H + 2 * bleed)}</div></div>`}; };

  // ---------- checks the set runs on itself (the renderer adds the shared ones) ----------
  AG.check = (D, extra) => { const issues = [...(extra || [])], PT = 72 / 96;
    document.querySelectorAll('[data-slot]').forEach(el => { if(!el.getClientRects().length || el.tagName === 'IMG') return; const name = el.dataset.slot, cs = getComputedStyle(el), txt = el.textContent.trim(), size = parseFloat(cs.fontSize) * PT;
      const one = cs.whiteSpace === 'nowrap', max = +el.dataset.lines || 0;
      const over = one ? el.scrollWidth > el.clientWidth + 1.5 : max ? AG.lines(el).n > max : el.scrollHeight > el.clientHeight + 1.5;
      if(over) issues.push({slot: name, kind: 'overflow', text: txt.slice(0, 80)});
      if(size < 8.5 && !el.dataset.fine && !el.closest('.cc, .planwrap, .mg')) issues.push({slot: name, kind: 'type-too-small', size: +size.toFixed(1), detail: 'reversed type is 8.5 pt or larger'});
      if(!txt && !el.dataset.optional) issues.push({slot: name, kind: 'empty-slot'});
      if(/\$\s?\d/.test(txt)) issues.push({slot: name, kind: 'price', text: txt.slice(0, 80)}); });
    document.querySelectorAll('[data-s][data-lines]').forEach(el => { const L = AG.lines(el), N = +el.dataset.lines;
      if(L.n < N) issues.push({slot: el.dataset.slot, kind: 'caption-short', lines: L.n, want: N}); else if(L.fills[L.n - 1] < .9) issues.push({slot: el.dataset.slot, kind: 'last-line-short', pct: Math.round(L.fills[L.n - 1] * 100)}); });
    document.querySelectorAll('.ph').forEach(el => { const img = el.querySelector('img'), slot = el.dataset.slotPhoto || el.dataset.photo || 'photo';
      if(!img){ issues.push({slot, kind: 'empty-photo-slot'}); return; }
      if(!img.complete || !img.naturalWidth){ issues.push({slot, kind: 'photo-missing', src: img.getAttribute('src')}); return; }
      const wIn = el.clientWidth / 96, hIn = el.clientHeight / 96, ppi = Math.min(img.naturalWidth / wIn, img.naturalHeight / hIn);
      if(ppi < 300 && !D.screen) issues.push({slot, photo: el.dataset.photo, kind: 'photo-under-300ppi', ppi: Math.round(ppi), placedIn: [+wIn.toFixed(2), +hIn.toFixed(2)]}); });
    // one room once on a page: the same photo never sits twice on a face
    document.querySelectorAll('.panel').forEach(pn => { const seen = new Set(); pn.querySelectorAll('.ph[data-photo]').forEach(el => { const id = el.dataset.photo; if(seen.has(id)) issues.push({slot: el.dataset.slotPhoto || id, kind: 'duplicate-photo', detail: `${id} is on the page twice`}); seen.add(id); }); });
    // the evening holds its contrast: white on every field color the type can sit on
    const k = AG.k || {}; for(const c of ['night', 'violet', 'rose', 'ember']) if(k[c] && contrast(k[c], '#ffffff') < 4.5) issues.push({slot: 'field.' + c, kind: 'field-contrast', detail: `white on ${k[c]} is under 4.5:1`});
    if(/\bqr\b|scan for/i.test(document.body.innerText)) issues.push({slot: 'piece', kind: 'qr-text'});
    if(window.ContactCard) issues.push(...ContactCard.check(document));
    if(window.IvoryPlan && IvoryPlan.check) issues.push(...IvoryPlan.check());
    return issues; };
})();

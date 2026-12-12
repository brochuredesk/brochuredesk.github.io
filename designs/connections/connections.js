/* Portrait book-fold sets: shared helpers for the fold-over (data, photos, captions that fill their boxes, logos, print checks).

   Captions and paragraphs are written as a lead plus whole sentences (data-s). Each box has a line count; the fill pass
   picks the sentences, in the writer's order, that set in exactly that many lines with the last line at least 3/4 full.
   It never cuts a word or a sentence; when no set of whole sentences fits, the box is reported and goes back to the writer. */
(function(){
  const CN = {};
  const esc = CN.esc = s => String(s==null?'':s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const pt = px => px*72/96;
  CN.data = () => JSON.parse(document.getElementById('brochure-data').textContent || '{}');

  // ---------- photos ----------
  CN.src = (D, id) => (D.photos && D.photos[id] && D.photos[id].src) || '';
  CN.photo = (D, id, style, slot) => {
    const p = (D.photos||{})[id] || {};
    return `<div class="ph" data-photo="${esc(id||'')}" data-slot-photo="${esc(slot||'')}" style="${style||''}">${id && p.src ? `<img src="${esc(p.src)}" alt="">` : ''}</div>`;
  };
  // After layout: set each photo's crop from where the photo's subject sits. A photo with a house box (fractions of the
  // photo) is cropped so the whole house stays inside; the check reports it when it cannot.
  CN.focus = (D) => {
    const issues = [];
    document.querySelectorAll('.ph[data-photo]').forEach(el => {
      if(window.HouseFit) HouseFit.steer(D, el);   // a box that can't show the whole house takes a wider shot (11/30)
      const p = (D.photos||{})[el.dataset.photo], img = el.querySelector('img');
      if(!p || !img) return;
      const W = p.w || img.naturalWidth, H = p.h || img.naturalHeight; if(!W || !H) return;
      const tw = el.clientWidth, th = el.clientHeight, ia = W/H, ta = tw/th;
      let fx = (p.focusX != null ? p.focusX : 50)/100, fy = (p.focusY != null ? p.focusY : 50)/100;
      const vis = ia > ta ? {w: ta/ia, h: 1} : {w: 1, h: ia/ta};   // visible share of the photo, each way
      if(p.box){
        const [x0, y0, x1, y1] = p.box;
        const place = (lo, hi, v, f) => { const c = (lo+hi)/2; const off = Math.min(1-v, Math.max(0, c - v/2)); return v >= 1 ? 0.5 : off/(1-v); };
        if(vis.w < 1) fx = place(x0, x1, vis.w, fx);
        if(vis.h < 1) fy = place(y0, y1, vis.h, fy);
        const offx = (1-vis.w)*fx, offy = (1-vis.h)*fy;
        if(x0 < offx - .002 || x1 > offx + vis.w + .002 || y0 < offy - .002 || y1 > offy + vis.h + .002)
          issues.push({slot: el.dataset.slotPhoto || el.dataset.photo, kind:'house-cropped', detail:`the whole house does not fit this photo box (${(tw*.75).toFixed(0)} x ${(th*.75).toFixed(0)} pt, photo ${W} x ${H})`});
      }
      img.style.objectPosition = `${(fx*100).toFixed(1)}% ${(fy*100).toFixed(1)}%`;
    });
    return issues;
  };

  // ---------- text that fills its box ----------
  // lines a block of text sets in, and the share of the last line that is filled
  CN.lines = el => {
    const r = document.createRange(); r.selectNodeContents(el);
    const rects = [...r.getClientRects()].filter(q => q.width > .5 && q.height > .5);
    const lh = parseFloat(getComputedStyle(el).lineHeight) || 12;
    const lines = [];
    for(const q of rects){ const l = lines.find(x => Math.abs(x.top - q.top) < lh*0.5); if(l){ l.l = Math.min(l.l,q.left); l.r = Math.max(l.r,q.right); } else lines.push({top:q.top,l:q.left,r:q.right}); }
    lines.sort((a,b)=>a.top-b.top);
    const box = el.getBoundingClientRect().width;
    // fill = the shortest line of the box (every line set ragged counts, not only the last): text under a photo runs the photo's width (owner 11/8/2026)
    return {n: lines.length, fill: lines.length ? Math.min(...lines.map(x => (x.r-x.l)/box)) : 0};
  };
  CN.textWidth = el => { const r = document.createRange(); r.selectNodeContents(el); return pt(r.getBoundingClientRect().width); };
  const html = (lead, sents) => (lead ? `<b>${esc(lead)}</b> ` : '') + esc(sents.join(' '));
  // The sets of whole sentences (the first always stays) that set in exactly T lines with the last line 3/4 full or more.
  // Returns {pick, fill} (fewest sentences first), or null with el.dataset.diag saying how close the pool came.
  // a sentence may also run without its trailing clause (", with ...", ", under ...", ", beside ...", " and ..."): same fact, shorter
  const trim = t => {
    if(typeof t !== 'string') return null;   // a missing sentence (no copy for this box) never stops the page
    const m = [...t.matchAll(/, (?:with|under|beside|over|set|just|where|which) |, and /g)].pop();
    if(m && m.index >= 38) return t.slice(0, m.index) + '.';
    const a = [...t.matchAll(/ and /g)];
    // never cut inside a clause that has not finished ("..., where high ceilings." is half a sentence; reviewer 11/12 p28;
    // ", with the kitchen." drops the rest of a list: reviewer4 p25)
    if(a.length === 1 && a[0].index >= 48 && !/^(?:A|An|The)\s[^,]*\sand\s/.test(t.slice(0, a[0].index + 5)) && !/,\s(?:where|which|who|that|when|while|as|with|under|beside|over|past|near|just)\s[^,.]*$/.test(t.slice(0, a[0].index))) return t.slice(0, a[0].index) + '.';
    return null;
  };
  const variants = alts => { const out = alts.slice(); const t = trim(alts[0]); if(t && !out.includes(t)) out.push(t); return out; };
  const pickFor = (el, T) => {
    // each sentence is a string, or a list of ways to say the same fact at different lengths (only one is ever used)
    const S = JSON.parse(el.dataset.s).map(x => [].concat(x).filter(v => typeof v === 'string')).filter(a => a.length).map(variants), lead = el.dataset.lead || '', n = Math.min(S.length, 12);
    let best = null, near = null, hi = null, lo = null;
    const full = S.map(a => a[0]);
    el.innerHTML = html(lead, full); const A = CN.lines(el), allLen = (lead ? lead.length + 1 : 0) + full.join(' ').length, cpl = allLen / Math.max(.5, A.n - 1 + A.fill);
    const lead0 = lead ? lead.length + 1 : 0;
    const test = pick => {
      const est = (lead0 + pick.join(' ').length) / cpl;
      if(est < T - 1.5 || est > T + 0.9) return;
      const mc = test.mc = (test.mc || 0) + 1, pn = window.__pickN = (window.__pickN || 0) + 1; if(mc > (best ? 1500 : 600) || (pn > 20000 && mc > 40)){ test.stop = 1; return; }   // work limit (owner 12/12/2026): a search stops measuring after 1,500 tries once a set fills its box (600 while none has), and once the page has measured 20,000 times every search keeps to 40; the nearest set is used (FXS-11 froze the order page for minutes)
      el.innerHTML = html(lead, pick);
      const L = CN.lines(el);
      if(L.n === T + 1 && (!hi || L.fill < hi.fill)) hi = {fill: L.fill};
      if(L.n === T - 1 && (!lo || L.fill > lo.fill)) lo = {fill: L.fill};
      if(L.n !== T) return;
      if(!near || L.fill > near.fill) near = {pick, fill: L.fill};
      if(L.fill < 0.8) return;
      const score = (L.fill >= 0.9 ? 1000 : 500) - pick.length * 10 + L.fill;   // the fewest, fullest sentences that fill the box; the last line well filled
      if(!best || score > best.score) best = {score, pick, fill: L.fill};
    };
    const walk = (m, i, acc) => { if(test.stop || (walk.v = (walk.v || 0) + 1) > ((window.__walkN = (window.__walkN || 0) + 1) > 2000000 ? 5000 : 200000)) return;   // work limit (12/12/2026): past the measuring limit, or 200,000 combinations, stop looking; once the page has looked at 2,000,000, each search keeps to 5,000
      if(i === n){ test(acc); return; }
      if(!(m >> i & 1)){ walk(m, i + 1, acc); return; }
      for(const alt of S[i]) walk(m, i + 1, acc.concat(alt));
    };
    for(let m = 1; m < (1 << n); m += 2) walk(m, 0, []);   // the first sentence always stays: it carries the point of the box
    if(best) return best;
    el.dataset.diag = `best ${T} lines: ${near ? Math.round(near.fill*100) + '%' : 'none'}` + (hi ? `; ${T+1} lines min ${Math.round(hi.fill*100)}%` : '') + (lo ? `; ${T-1} lines max ${Math.round(lo.fill*100)}%` : '');
    el.__near = near;
    return null;
  };
  const LH = 12.5, CAPPAD = 5;

  // justified lines whose word gaps would open past 2x a normal space set ragged instead (owner 11/10, 11/12: never spread words)
  const gapsTooWide = el => {
    const r = document.createRange(); r.selectNodeContents(el); const box = el.getBoundingClientRect(); if(!box.width) return false;
    const lh = parseFloat(getComputedStyle(el).lineHeight) || 12, fs = parseFloat(getComputedStyle(el).fontSize) || 10, rows = [];
    const prev = el.style.textAlign; el.style.textAlign = 'left';
    for(const q of r.getClientRects()){ if(q.width < .5) continue; const w = rows.find(x => Math.abs(x.t - q.top) < lh*.5); if(w){ w.r = Math.max(w.r, q.right); } else rows.push({t: q.top, l: q.left, r: q.right}); }
    el.style.textAlign = prev;
    if(rows.length < 2) return false;
    // words on each line, counted word by word (a line of three long words must not be averaged with its roomier neighbours)
    const wc = rows.map(() => 0), tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for(let n = tw.nextNode(); n; n = tw.nextNode()) for(const m of n.textContent.matchAll(/\S+/g)){
      const w = document.createRange(); w.setStart(n, m.index); w.setEnd(n, m.index + m[0].length);
      const q = w.getClientRects()[0]; if(!q) continue; const k = rows.findIndex(x => Math.abs(x.t - q.top) < lh*.5); if(k >= 0) wc[k]++; }
    // the normal space measured in the box's own type (the space glyph plus letter and word spacing, as the print check measures it);
    // a line whose own gap would pass 2x that space sets the block ragged (owner 11/12: never spread words)
    const cs = getComputedStyle(el), cv = CN._cv || (CN._cv = document.createElement('canvas').getContext('2d'));
    cv.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const sp = cv.measureText(' ').width + (parseFloat(cs.wordSpacing) || 0) + (parseFloat(cs.letterSpacing) || 0) || fs*0.26;
    const right = box.right - (parseFloat(cs.paddingRight) || 0) - (parseFloat(cs.borderRightWidth) || 0);
    return rows.slice(0, -1).some((x, k) => wc[k] > 1 && (right - x.r) / (wc[k] - 1) + sp > sp*1.6);   // 1.6x (reviewer6 p26/p28: ~1.7x still read loose)
  };
  CN.gapsTooWide = gapsTooWide;
  CN.raggedPass = () => document.querySelectorAll('[data-s], [data-slot]').forEach(el => { if(el.querySelector('[data-slot]')) return; if(getComputedStyle(el).textAlign === 'justify' && gapsTooWide(el)) el.style.textAlign = 'left'; });
  CN.fill = () => {
    const issues = [];
    const caps = [...document.querySelectorAll('.cap .a[data-s]')], rest = [...document.querySelectorAll('[data-s]')].filter(e => !caps.includes(e));
    // no phrase twice on one piece (owner 11/10/2026, rule 7): a pool sentence that repeats four words in a row already printed
    // anywhere on the piece is left out of that box's pool (its other true lines fill it)
    const SW = new Set('a an the and of to in on with at by its it is are or for from this that as up'.split(' '));
    const sh = t => { const w = String(t).toLowerCase().match(/[a-z0-9']+/g) || [], o = []; for(let i = 0; i + 4 <= w.length; i++){ const g = w.slice(i, i + 4); if(g.filter(x => !SW.has(x)).length >= 2) o.push(g.join(' ')); } return o; };
    const seen = new Set();
    document.querySelectorAll('[data-slot]').forEach(el => { if(el.dataset.s || el.querySelector('[data-slot]')) return; sh(el.textContent).forEach(g => seen.add(g)); });
    const prune = el => { let S; try { S = JSON.parse(el.dataset.s); } catch(e){ return; }
      const keep = S.map(x => { const vs = [].concat(x).filter(v => typeof v === 'string'), ok = vs.filter(v => !sh(v).some(g => seen.has(g))); return ok.length ? (Array.isArray(x) ? ok : x) : null; }).filter(Boolean);
      if(!(keep.length >= 2 || (keep.length && S.length < 2)) || keep.length === S.length) return;
      // keep the shorter pool only when it still fills the box (else the box keeps its true lines and fills)
      const old = el.dataset.s, T = +el.dataset.lines || 1; el.dataset.s = JSON.stringify(keep);
      if(!pickFor(el, T)) el.dataset.s = old; delete el.__near; };
    const note = el => sh(el.textContent).forEach(g => seen.add(g));
    const settle = (el, T) => {   // T lines: the best set, else the nearest and a report
      const lead = el.dataset.lead || '';
      let b = pickFor(el, T);
      // no set fills every line at this size: the type may grow (up to 12%, owner 11/8) until one does (never spread words)
      if(!b){ const fs0 = parseFloat(getComputedStyle(el).fontSize), inl = el.style.fontSize, near0 = el.__near;
        for(const z of [1.03, 1.06, 1.09, 1.12]){ el.style.fontSize = (fs0*z) + 'px'; b = pickFor(el, T); if(b) break; }
        if(!b){ el.style.fontSize = inl; el.__near = near0 || el.__near; } }
      if(b){ el.innerHTML = html(lead, b.pick); delete el.dataset.diag; el.style.textAlign = 'justify'; if(gapsTooWide(el)) el.style.textAlign = 'left'; }
      else el.innerHTML = html(lead, el.__near ? el.__near.pick : JSON.parse(el.dataset.s).map(x => [].concat(x)[0]).filter(v => typeof v === 'string'));
      el.dataset.lines = T; return !!b;
    };
    rest.forEach(el => { prune(el); settle(el, +el.dataset.lines || 1); note(el); });
    // photo captions shrink to what their sentences honestly fill (never padded): the photo takes the room. The captions in one row share a line count when they can.
    const groups = new Map();
    caps.forEach(el => { const g = el.closest('.row') || el; (groups.get(g) || groups.set(g, []).get(g)).push(el); });
    groups.forEach(els => {
      els.forEach(prune);
      const max = Math.max(...els.map(e => +e.dataset.lines));
      let chosen = null;
      for(let T = max; T >= 2 && !chosen; T--) if(els.every(e => pickFor(e, T))) chosen = T;
      // no count every caption fills well: the most lines every caption can set exactly, last lines shorter
      // (captions side by side always share a line count; CaptionRow sends any row that still differs back to the writer)
      for(let T = max; T >= 2 && !chosen; T--) if(els.every(e => pickFor(e, T) || e.__near)) chosen = T;
      els.forEach(e => {
        const lead = e.dataset.lead || '';
        let T = chosen;
        if(!T){   // no common count: this one alone, at the count it fills best (or comes closest to)
          let bestNear = null;
          for(let t = max; t >= 2 && !T; t--){ if(pickFor(e, t)) T = t; else if(e.__near && (!bestNear || e.__near.fill > bestNear.fill)) bestNear = {t, fill: e.__near.fill}; }
          if(!T) T = bestNear ? bestNear.t : 2;
        }
        settle(e, T); note(e);
      });
      const h = Math.max(...els.map(e => +e.dataset.lines));
      els.forEach(e => { const lh = +e.dataset.lh || LH; e.style.height = (+e.dataset.lines * lh) + 'pt'; });
      const lh0 = +els[0].dataset.lh || LH;
      
    });
    CN.raggedPass();
    return issues;
  };

  // ---------- logos ----------
  CN.fitLogos = () => document.querySelectorAll('.logo[data-area] img').forEach(img => {
    const box = img.parentElement, a = img.naturalWidth / img.naturalHeight || 1;
    const maxW = pt(box.clientWidth) || 170;
    let h = Math.min(+box.dataset.maxh, Math.sqrt(+box.dataset.area / a));
    if(h * a > maxW) h = maxW / a;
    img.style.height = h + 'pt'; img.style.width = (h * a) + 'pt'; img.style.maxWidth = 'none'; img.style.maxHeight = 'none';
  });

  // ---------- listing facts ----------
  const n = v => Number(v).toLocaleString('en-US');
  const pl = (k, one, many) => `${n(k)} ${k==1 ? one : many}`;
  CN.stats = L => {
    const s = [];
    if(L.beds) s.push(pl(L.beds, 'Bedroom', 'Bedrooms'));
    if(L.baths){ const bt = BD.bathsText(L); s.push(bt.main); if(bt.half) s.push(bt.half); }
    if(L.sqft) s.push(`${n(L.sqft)} Sq Ft`);
    if(L.yearBuilt) s.push(`Built in ${L.yearBuilt}`);
    s.push(L.stories == 1 ? 'One Story' : `${L.stories} Stories`);
    return s;
  };

  // ---------- print checks ----------
  // Overflow per slot, type under 8 pt (6 pt for fine print), photos under 300 ppi at print size, empty slots, prices,
  // captions whose last line is under 3/4 full, sample text on a real agent's piece.
  CN.check = function(D, extra){
    const issues = [...(extra||[])];
    if(D && D.preview) issues.push({slot:'copy', kind:'preview-text', detail:'rough-draft preview lines; the writer has not run'});
    const sample = /\b(avery morgan|any brokerage|your brokerage|your website|lorem|ipsum|placeholder|tbd|xx+)\b|555[.\-]01\d\d/i;
    document.querySelectorAll('[data-slot]').forEach(el=>{
      const name = el.dataset.slot, cs = getComputedStyle(el), txt = el.textContent.trim();
      if(!el.getClientRects().length) return;
      const size = parseFloat(cs.fontSize)*72/96;
      const oneLine = cs.whiteSpace === 'nowrap';
      const max = +el.dataset.lines || 0;
      const over = oneLine ? el.scrollWidth > el.clientWidth + 1
                 : max ? CN.lines(el).n > max || el.scrollWidth > el.clientWidth + 1
                 : el.scrollHeight > el.clientHeight + 1;
      if(over) issues.push({slot:name, kind:'overflow', text:txt.slice(0,80), ...(max && !oneLine ? {lines:CN.lines(el).n, max} : {})});
      if(size < 8 && !el.dataset.fine) issues.push({slot:name, kind:'type-too-small', size:+size.toFixed(1)});
      if(size < 6) issues.push({slot:name, kind:'fine-print-below-6pt', size:+size.toFixed(1)});
      if(!txt && !el.dataset.optional && el.tagName !== 'IMG') issues.push({slot:name, kind:'empty-slot'});
      if(/\$\s?\d/.test(txt)) issues.push({slot:name, kind:'price', text:txt.slice(0,80)});
      if(!D.sample && sample.test(txt)) issues.push({slot:name, kind:'placeholder', text:txt.slice(0,80)});
    });
    document.querySelectorAll('[data-s][data-slot]').forEach(el=>{
      if(+el.dataset.lines < 2 || !el.textContent.trim()) return;
      const L = CN.lines(el);
      if(L.n < +el.dataset.lines) issues.push({slot:el.dataset.slot, kind:'caption-short', lines:L.n, want:+el.dataset.lines, diag: el.dataset.diag || ''});
      else if(L.fill < 0.75) issues.push({slot:el.dataset.slot, kind:'last-line-short', pct:Math.round(L.fill*100), diag: el.dataset.diag || ''});
    });
    document.querySelectorAll('.ph').forEach(el=>{
      const img = el.querySelector('img'), slot = el.dataset.slotPhoto || el.dataset.photo || 'photo';
      if(!img){ issues.push({slot, kind:'empty-photo-slot'}); return; }
      if(!img.complete || !img.naturalWidth){ issues.push({slot, kind:'photo-missing', src:img.getAttribute('src')}); return; }
      const wIn = el.clientWidth/96, hIn = el.clientHeight/96;
      const ppi = Math.min(img.naturalWidth/wIn, img.naturalHeight/hIn);
      if(ppi < 300) issues.push({slot, photo:el.dataset.photo, kind:'photo-under-300ppi', ppi:Math.round(ppi), placedIn:[+wIn.toFixed(2),+hIn.toFixed(2)]});
    });
    document.querySelectorAll('.ph').forEach(el => { const h = el.clientHeight*72/96, w = el.clientWidth*72/96;
      if(h < 85 || w/h > 3.1) issues.push({slot: el.dataset.slotPhoto || el.dataset.photo, kind:'photo-too-thin', detail: `${w.toFixed(0)} x ${h.toFixed(0)} pt`}); });
    // no photo number, QR, pin or listing price anywhere on the piece
    if(/\bqr\b|scan for/i.test(document.body.innerText)) issues.push({slot:'piece', kind:'qr-text'});
    if(window.ContactCard) issues.push(...ContactCard.check(document));
    if(window.IvoryPlan) issues.push(...IvoryPlan.check());
    return issues;
  };
  CN.placements = () => [...document.querySelectorAll('.ph img')].map(img => ({src: img.getAttribute('src'), w: img.parentElement.clientWidth/96, h: img.parentElement.clientHeight/96}));


  // ---------- single pieces (Open House flyers, postcards) ----------
  // The page: print adds 0.125 in bleed on postcards, and a white 0.25 in margin on flyers (home printers); the navy field fills what is left.
  CN.frame = function(D, trimW, trimH, inner){
    const mode = D.mode || 'email', P = D.piece || {};
    const bleed = (mode === 'print' && P.print === 'bleed') ? 9 : 0;
    const inset = (mode === 'print' && P.print === 'margin') ? (P.margin || 18) : 0;
    const W = trimW + 2*bleed, H = trimH + 2*bleed;
    return {W, H, bleed, inset, html: `<div class="page spage" data-page="${esc(P.id||'')}" style="width:${W}pt;height:${H}pt;background:${inset ? '#fff' : 'var(--navy)'}">
      <div class="field" style="left:${inset}pt;top:${inset}pt;right:${inset}pt;bottom:${inset}pt"></div>
      <div class="sheet" style="left:${bleed}pt;top:${bleed}pt;width:${trimW}pt;height:${trimH}pt">${inner}</div></div>`};
  };
  CN.setup = async function(D){
    const b = D.brand || {};
    if(b.accent) document.documentElement.style.setProperty('--navy', b.accent);
    const nav = getComputedStyle(document.documentElement).getPropertyValue('--navy').trim();
    document.documentElement.style.setProperty('--cc-accent', nav);
    document.documentElement.style.setProperty('--cc-ink', nav);
    await Promise.all(['400 10pt Manrope','500 10pt Manrope','600 10pt Manrope','700 10pt Manrope','400 10pt "Source Sans 3"','600 10pt "Source Sans 3"','700 10pt "Source Sans 3"'].map(f => document.fonts.load(f)));
  };
  CN.place = L => [L.city, [L.state, L.zip].filter(Boolean).join(' ')].filter(Boolean).join(', ');
  // a paragraph box: whole sentences that fill exactly `lines` lines (fill pass); lead optional
  CN.para = (c, slot, lines, cls, style, lh) => `<div class="${cls||''}" data-slot="${slot}" data-lines="${lines}" data-lead="${esc(c.lead||'')}" data-s='${esc(JSON.stringify([].concat(c.s || c))).replace(/'/g,'&#39;')}' style="height:${lines*(lh||14)}pt;line-height:${lh||14}pt;${style||''}"></div>`;
  // Open house fields. Everything comes from data: nothing is invented. A public open house shows date and time only;
  // broker and REALTOR(R) opens may carry refreshments and a note, and no RSVP wording ever prints (rule of 10/27/2026).
  CN.noRSVP = s => { s = String(s||'').trim(); const ask = /\brsvp|r\.s\.v\.p|please reply|reply by\b/i; if(!ask.test(s)) return s;
    return s.split(/\s*(?:[·;|•]|(?<=[.!?])\s)\s*/).filter(p => p && !ask.test(p)).join('  ·  ').trim(); };
  CN.openHouse = function(D){
    const O = D.openHouse || {}, A = D.agent || {};
    const kinds = {public:'Public Open House', broker:'Broker Open House', realtor:'REALTOR® Open House'};
    let kind = O.kind in kinds ? O.kind : 'public';
    if(kind === 'realtor' && !A.nar) kind = 'broker';
    const r = {kind, label:kinds[kind], long:'', weekday:'', monthDay:'', month:'', monthShort:'', day:'', time:'', note:'', refreshments:''};
    if(kind !== 'public'){ r.note = CN.noRSVP(O.note || O.coop || ''); r.refreshments = String(O.refreshments || '').trim(); }
    const dt = /^\d{4}-\d{2}-\d{2}$/.test(O.date||'') ? new Date(O.date + 'T12:00:00') : null;
    if(dt && !isNaN(dt)){
      const f = o => dt.toLocaleDateString('en-US', o);
      r.weekday = f({weekday:'long'}); r.month = f({month:'long'}); r.monthShort = f({month:'short'}); r.day = f({day:'numeric'});
      r.monthDay = `${r.month} ${r.day}`; r.long = `${r.weekday}, ${r.monthDay}`;
    } else if(O.date){ r.long = String(O.date); }
    const t12 = s => { const m = /^(\d{1,2}):(\d{2})$/.exec(s||''); if(!m) return null; let H = +m[1]; const M = +m[2]; const ap = H >= 12 ? 'pm' : 'am'; H = H % 12 || 12; return {txt: M ? `${H}:${String(M).padStart(2,'0')}` : `${H}:00`, ap}; };
    const a = t12(O.start), z = t12(O.end);
    if(O.timeText) r.time = String(O.timeText);
    else if(a && z) r.time = a.ap === z.ap ? `${a.txt} to ${z.txt} ${z.ap}` : `${a.txt} ${a.ap} to ${z.txt} ${z.ap}`;
    else if(a) r.time = `${a.txt} ${a.ap}`;
    return r;
  };


  // Does the whole house (photo.box, fractions) stay inside a w x h frame when the photo covers it? (a photo with no box always does)
  CN.fits = (D, id, w, h) => {
    const p = (D.photos||{})[id]; if(!p || !p.box || !p.w || !p.h) return true;
    const ia = p.w/p.h, ta = w/h, [x0, y0, x1, y1] = p.box;
    return ta >= ia ? (ia/ta >= (y1 - y0) - .002) : (ta/ia >= (x1 - x0) - .002);
  };
  // The hero frame: the whole house across w x h. A tall, narrow house that would be cut in a frame that wide takes a narrower
  // frame (1.3 : 1) and two interiors (side: two photo ids) stacked beside it, so the house is never cut.
  CN.heroHtml = (D, id, x, y, w, h, slot, side) => {
    const box = (px, py, pw, ph, pid, sl) => `<div class="abs" style="left:${px}pt;top:${py}pt;width:${pw}pt;height:${ph}pt">${CN.photo(D, pid, 'position:absolute;inset:0', sl)}</div>`;
    if(!side || !side.length || CN.fits(D, id, w, h)) return box(x, y, w, h, id, slot);
    const w1 = Math.round(h*1.3), gap = 12, w2 = w - w1 - gap, hh = (h - 10)/2;
    return box(x, y, w1, h, id, slot) + box(x + w1 + gap, y, w2, hh, side[0], slot + '.side0') + box(x + w1 + gap, y + hh + 10, w2, hh, side[1], slot + '.side1');
  };


  // paragraphs that take the height of their box: the line count is what the box holds
  CN.sizeParas = () => document.querySelectorAll('[data-auto]').forEach(el => {
    const lh = +el.dataset.lh || 14, T = Math.max(1, Math.floor(el.clientHeight * 0.75 / lh + 0.02));
    el.dataset.lines = T; el.style.height = (T * lh) + 'pt'; el.style.lineHeight = lh + 'pt';
  });

  // a paragraph that takes the most lines (from hi down to lo) its sentences fill honestly: data-fillto="hi-lo"
  CN.fitTexts = () => document.querySelectorAll('[data-fillto]').forEach(el => {
    const [hi, lo] = el.dataset.fillto.split('-').map(Number), lh = +el.dataset.lh || 14, lead = el.dataset.lead || '';
    for(let T = hi; T >= lo; T--){
      el.dataset.lines = T; el.style.height = (T * lh) + 'pt';
      const b = pickFor(el, T);
      if(b){ el.innerHTML = html(lead, b.pick); return; }
    }
    // nothing fills a count honestly: the shortest lead sentence alone, set at the lines it takes
    const first = ((JSON.parse(el.dataset.s).map(x => [].concat(x).filter(v => typeof v === 'string'))[0]) || ['']).slice().sort((a, b) => a.length - b.length)[0] || '';
    el.innerHTML = html(lead, [first]); el.style.height = 'auto'; el.dataset.lines = Math.max(1, CN.lines(el).n);
  });
  // text beside a photo: the text column takes the narrowest width at which the sentences fill the photo's height exactly
  // (then the photo takes the rest); when no width fills it, the text sets a line shorter and the photo keeps its height
  CN.fitPairs = () => { CN.fitPairs1(); CN.raggedPass(); };
  CN.fitPairs1 = () => document.querySelectorAll('.pair[data-wmin]').forEach(p => {
    const bt = p.querySelector('.btxt'), pw = p.querySelector('.pw'), a = bt.querySelector('[data-s]'), hd = bt.querySelector('.h');
    const lh = +a.dataset.lh || 14, lead = a.dataset.lead || '', thin = bt.querySelector('.thin') ? 96 : 0, H = p.clientHeight * 0.75 - thin, headH = hd.offsetHeight * 0.75 + 4;
    const Tmax = Math.floor((H - headH) / lh + 0.02), wmin = +p.dataset.wmin, wmax = +p.dataset.wmax;
    a.style.flex = 'none';
    // first: the text fills the photo's full height, type and leading up to 12% larger (owner 11/10/2026: no idle band
    // under the write-up; never spread words, never fewer true lines)
    { const fs0 = parseFloat(getComputedStyle(a).fontSize);
      for(const z of [1, 1.04, 1.08, 1.12]){ const lz = lh*z, T = Math.floor((H - headH) / lz + 0.02); if(T < 2) continue;
        a.style.fontSize = (fs0*z) + 'px'; a.style.lineHeight = lz + 'pt'; a.dataset.lh = lz;
        for(let w = wmin; w <= wmax; w += 6){ bt.style.flex = `0 0 ${w}pt`; pw.style.flex = '1 1 0'; a.dataset.lines = T; a.style.height = (T * lz) + 'pt';
          const b = pickFor(a, T); if(b){ a.innerHTML = html(lead, b.pick); return; } } }
      a.style.fontSize = ''; a.style.lineHeight = ''; a.dataset.lh = lh; }
    for(let T = Tmax; T >= 2; T--){
      for(let w = wmin; w <= wmax; w += 6){
        bt.style.flex = `0 0 ${w}pt`; pw.style.flex = '1 1 0';
        a.dataset.lines = T; a.style.height = (T * lh) + 'pt';
        const b = pickFor(a, T);
        if(b){ a.innerHTML = html(lead, b.pick);
          return; }
      }
    }
    bt.style.flex = `0 0 ${wmax}pt`;
    const first = JSON.parse(a.dataset.s).map(x => [].concat(x))[0].slice().sort((u, v) => u.length - v.length)[0];
    a.innerHTML = html(lead, [first]); a.style.height = 'auto'; a.dataset.lines = Math.max(1, CN.lines(a).n);
  });
  window.CN = CN;
})();

/* Bath wording (owner 11/1/2026; templates/_shared/baths.js): load it here for every page of this set, and wrap the "½" so it takes the shared full-size style wherever it lands in text. */
(function(){
  if(!window.BD || !BD.bathsText) document.write('<script src="../engine/baths.js"><\/script>');
  const wrap = root => { const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), hit = [];
    while(tw.nextNode()){ const t = tw.currentNode; if(t.nodeValue.indexOf('½') >= 0 && !(t.parentNode.closest && t.parentNode.closest('.bd-half,script,style,textarea'))) hit.push(t); }
    hit.forEach(t => { const f = document.createDocumentFragment(); t.nodeValue.split('½').forEach((part, i) => { if(i){ const s = document.createElement('span'); s.className = 'bd-half'; s.textContent = '½'; f.appendChild(s); } f.appendChild(document.createTextNode(part)); }); t.parentNode.replaceChild(f, t); }); };
  const go = () => new MutationObserver(() => wrap(document.body)).observe(document.body, {childList: true, subtree: true});
  if(document.body) go(); else document.addEventListener('DOMContentLoaded', go);
})();

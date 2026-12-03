/* templates/crosscut/cx-social.js: Crosscut's own Just Listed and Just Sold social images (owner 11/18/2026: every follow-on piece
   matches its set's main pieces; owner 12/1/2026: build the missing socials in each set's design language). Plugs into
   templates/_shared/socialset.js (fonts, data, the checks) and replaces its three layouts for this set only; nothing shared changes.

   Read off the approved Crosscut pieces (postcard.html, flyer.html, foldover.html / cx-fo.js, cx-tokens.css, cx-marks.css, cx.js):
     - the two leans, both at the flyer's own angle (CX.T, 44 pt over 612 pt): an edge that FALLS to the right is a photo's foot, with
       the accent stripe riding it and the kit's dark slab under it; an edge that CLIMBS to the right is the main-color field's edge,
       always behind a thin gap of the kit's paper (both postcard fronts, the flyer, the cover). A cut never crosses the house: the
       lean turns flatter a quarter at a time until the house box clears it (CX.wedgeFix's rule)
     - the kit's dark as the slab (white type, gold second voice) and the kit's main color as the field (white type, gold caps)
     - the two voices: Epilogue 700 caps in white over a Crimson Pro 600 line in the gold (the Just Listed front's street over its
       place on the slab; the Just Sold front's JUST SOLD over the street in the gold serif)
     - Just Listed: JUST / LISTED stacked in white Epilogue 700 caps (the postcard front's big word); the facts as Epilogue 700
       numerals with tracked gold caps, hairlines between; the highlights on small gold squares (.cx-mk); the write-up in Crimson Pro
       500 (the set's body face)
     - Just Sold: JUST SOLD on one line in white caps on the slab, the street right under it in the gold serif, the main-color field
       climbing in under the street's end with "Thinking about selling?" in the gold Epilogue 700, the note in Crimson Pro 500 and
       who to call (the Just Sold front, top to bottom)
     - the agent: the name in Epilogue 700, REALTOR(R) in tracked gold caps, the number in Epilogue 600, the headshot, the one
       knockout logo (the postcard fronts' agent line)
     - the street: Epilogue 700 caps where the measure holds it at the phone reading floor, else Epilogue 700 mixed case (.cx-street,
       the flyer's address line), else the gold serif voice; always whole, never shortened and never split
   Rules carried: no price, no county, no broker address, no beds/baths/square feet on Just Sold and a seller note on every Just
   Sold image, the whole house in every frame, every note and write-up line 80%+ and the last 90%+ of its measure, no photo or
   slide numbers, text at the phone floors of templates/_shared/readsize.js. */
(function(){
  const K = .375, SHOWN = {wide: 330, gbp: 360}, r2 = v => Math.round(v*2)/2, esc = s => Ivory.esc(s), TL = .072, BS = 1.1;
  const EP = "'Epilogue'", CR = "'Crimson Pro'";
  const DK = {on: 'var(--cx-on-dark)', soft: 'var(--cx-soft-dark)', gold: 'var(--cx-gold-dark)', main: 0};   // on the slab
  const MN = {on: 'var(--cx-on-main)', soft: 'var(--cx-soft-main)', gold: 'var(--cx-gold-main)', main: 1};   // on the field
  const MAIN = 'var(--cx-main)', DARK = 'var(--cx-dark)', STRIPE = 'var(--cx-stripe)', SHEET = 'var(--cx-sheet)';
  const Q = 'Thinking about selling?';
  const F = {
    word: s => `font:700 ${s}pt ${EP};text-transform:uppercase;letter-spacing:${(-s*.012).toFixed(2)}pt`,
    street: s => `font:700 ${s}pt ${EP};letter-spacing:${(-s*.01).toFixed(2)}pt`,
    serif: s => `font:600 ${s}pt ${CR}`,
    caps: s => `font:600 ${s}pt ${EP};text-transform:uppercase;letter-spacing:${(s*.18).toFixed(2)}pt`,
    num: s => `font:700 ${s}pt ${EP}`,
    body: s => `font:500 ${s}pt ${CR}`,
    hl: s => `font:500 ${s}pt ${EP}`,
    name: s => `font:700 ${s}pt ${EP}`,
    phone: s => `font:600 ${s}pt ${EP}`,
    q: s => `font:700 ${s}pt ${EP};letter-spacing:${(-s*.01).toFixed(2)}pt`,
  };
  const CSS = `<style>
    .ss .cxs-logo .logo{width:100%;height:100%;display:flex;align-items:center;justify-content:flex-end}
    .ss .cxs-logo.c .logo{justify-content:center}
    .ss .cxs-logo img{max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;display:block}
    .ss .cxs-logo .text{font:600 12pt/1.15 ${EP};text-align:right;color:inherit}
    .ss .cxs-hs{position:absolute;overflow:hidden}.ss .cxs-hs img{width:100%;height:100%;object-fit:cover;object-position:center 22%;display:block}
    .ss .cxs-w{position:absolute;white-space:nowrap}
    .ss .cxs-row{position:absolute;white-space:nowrap;overflow:hidden;display:flex;align-items:baseline}
    .ss .cxs-bul{position:absolute;white-space:nowrap;overflow:hidden;display:flex;align-items:center}
    .ss .cxs-bul i{background:${STRIPE};flex:none;display:block}
    .ss .cxs-p{position:absolute;overflow:visible;pointer-events:none;display:block}
    .ss .wr{white-space:normal;overflow:hidden}</style>`;

  // ---------- measuring ----------
  const kit = (D, shape) => {
    const f = D.piece.px[0]/(SHOWN[shape] || 393)*K*1.03;
    const T = {f, FE: Math.ceil(16*f*2)/2, FB: Math.ceil(12*f*2)/2, FS: Math.ceil(10*f*2)/2};
    const M = document.createElement('div'); document.body.appendChild(M);
    const tmemo = new Map();
    T.tw = (t, css) => { const key = t + '|' + css; if(tmemo.has(key)) return tmemo.get(key); M.style.cssText = `position:absolute;left:-9999pt;top:0;visibility:hidden;white-space:nowrap;${css}`; M.textContent = t; const v = M.getBoundingClientRect().width*.75; tmemo.set(key, v); return v; };
    const memo = new Map();
    T.rows = (t, css, w, lh) => { const key = t + '|' + css + '|' + w.toFixed(1) + '|' + lh.toFixed(2); if(memo.has(key)) return memo.get(key);
      M.style.cssText = `position:absolute;left:-9999pt;top:0;visibility:hidden;white-space:normal;width:${w}pt;${css};line-height:${lh}pt;text-align:left`; M.textContent = t;
      const rg = document.createRange(); rg.selectNodeContents(M); const out = [];
      [...rg.getClientRects()].forEach(b => { if(b.width < .5) return; const r = out.find(x => Math.abs(x.top - b.top) < b.height*.5); if(r){ r.l = Math.min(r.l, b.left); r.r = Math.max(r.r, b.right); } else out.push({top: b.top, l: b.left, r: b.right}); });
      out.sort((a, b) => a.top - b.top); const ws = out.map(r => (r.r - r.l)*.75);
      const res = {n: out.length, ws, wide: Math.max(1, ...ws), last: ws[ws.length - 1] || 0}; memo.set(key, res); return res;
    };
    T.one = (t, face, w, max, min) => { for(let s = Math.max(max, min); s >= min - .01; s -= .5) if(T.tw(t, face(s)) <= w) return s; return T.tw(t, face(min)) <= w ? min : null; };
    T.done = () => M.remove();
    return T;
  };
  // Epilogue 700 capitals, measured on the page: the cap height and where the baseline falls in a line box as tall as the type (em)
  let MET = null;
  const met = () => { if(MET) return MET; const c = document.createElement('canvas').getContext('2d'); c.font = `700 200px ${EP}`;
    const p = document.createElement('div'); p.style.cssText = `position:absolute;left:-9999px;top:0;font:700 200px ${EP};line-height:200px;white-space:nowrap`;
    p.innerHTML = 'H<span style="display:inline-block;width:0;height:0"></span>'; document.body.appendChild(p);
    const base = (p.lastChild.getBoundingClientRect().bottom - p.getBoundingClientRect().top)/200; p.remove();
    MET = {cap: c.measureText('H').actualBoundingBoxAscent/200, base}; return MET; };
  const rect = (x, y, w, h, css) => `<div class="abs" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt;${css}"></div>`;
  const hair = (x, y, w, tone) => rect(x, y, w, 1, `background:${tone.on};opacity:.45`), vhair = (x, y, h, tone) => rect(x, y, 1, h, `background:${tone.on};opacity:.45`);
  // a flat shape between the set's edges, drawn as a polygon (a field or a stripe, never a box)
  const poly = (pts, fill) => { const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0;
    return `<svg class="cxs-p" style="left:${x0}pt;top:${y0}pt;width:${w}pt;height:${h}pt" viewBox="0 0 ${w.toFixed(2)} ${h.toFixed(2)}" preserveAspectRatio="none"><polygon points="${pts.map(([a, b]) => `${(a - x0).toFixed(2)},${(b - y0).toFixed(2)}`).join(' ')}" style="fill:${fill}"/></svg>`; };
  // a band th thick under (off >= 0) the line at(x), from xa to xb; a field from the line down to yEnd
  const rib = (at, xa, xb, off, th, fill) => poly([[xa, at(xa) + off], [xb, at(xb) + off], [xb, at(xb) + off + th], [xa, at(xa) + off + th]], fill);
  const field = (at, xa, xb, yEnd, fill) => poly([[xa, at(xa)], [xb, at(xb)], [xb, yEnd], [xa, yEnd]], fill);
  const txt = (slot, t, x, y, w, s, lhK, face, color, o) => { o = o || {}; const n = o.n || 1;
    return `<div class="abs ${n > 1 ? 'wr' : 'nw'}" data-slot="${slot}" data-lines="${n}"${o.small ? ' data-small="1"' : ''} style="left:${x}pt;top:${y}pt;width:${w}pt;height:${n*s*lhK + (n > 1 ? s*.15 : 0)}pt;${face(s)};line-height:${s*lhK}pt;color:${color};text-align:${o.align || 'left'};${o.css || ''}">${o.html || esc(t)}</div>`; };
  const none = {h: 0, html: () => ''};

  // ---------- the house and the wedges ----------
  const heroKit = (D, f) => {
    const id = OHL.hero(D, ''), HP = D.photos[id] || {}, pAR = HP.w && HP.h ? HP.w/HP.h : 1.5, full = Ivory.fullHouse(D, id), hb = HP.house && full ? HP.house : null, fx0 = HP.focusX;
    const X = {id, pAR, hb};
    // a frame taller than the photo's shape centers on the house
    X.focus = (w, h) => { if(hb && h > w/pAR + .5){ const vis = w/(h*pAR), cx = (hb.left + hb.right)/2, lft = Math.max(0, Math.min(1 - vis, cx - vis/2)); HP.focusX = Math.round(lft/(1 - vis)*1000)/10; } else if(fx0 == null) delete HP.focusX; else HP.focusX = fx0; };
    X.box = (w, h) => { X.focus(w, h); return OHL.houseInFrame(D, id, w, h); };
    // does the whole house stand in a frame w x h (a little air at the sides and the foot)? no box: only the photo's own shape
    X.whole = (w, h) => { if(!full) return true; if(!hb) return Math.abs(h - w/pAR) <= 2; const b = X.box(w, h); return !!b && b.left >= .012 && b.right <= .988 && b.bottom <= .985 && h >= w/pAR*.755 - .5; };
    X.min = w => Math.min(OHL.minFrameH(D, id, w, 99999), Math.ceil(w/pAR));
    X.max = w => Math.ceil(hb ? Math.max(w/pAR, w/((hb.right - hb.left + .06)*pAR)) : w/pAR);
    X.nat = w => Math.ceil(w/pAR);
    // the tallest frame w wide, at most hMax, that keeps the house whole (0: none)
    X.tallest = (w, hMax) => { for(let h = Math.min(hMax, X.max(w)); h >= X.min(w) - 8; h -= 2) if(X.whole(w, h)) return h; return X.whole(w, X.min(w)) && X.min(w) <= hMax ? X.min(w) : 0; };
    // a frame cut by the two leans: its top climbing to the right (ft pt lower at the left), its foot falling to the right (fb pt
    // higher at the left)
    const cut = (h, ft, fb) => [[0, ft/h], [1, 0], [1, 1], [0, 1 - fb/h]];
    // how much of each lean the frame can take with the house whole inside the cut: a quarter flatter at a time, the foot's lean
    // (the stripe) kept before the top's
    X.leans = (pid, w, h, ft0, fb0) => { if(pid === id) X.focus(w, h); const qs = [1, .75, .5, .25, 0], c = [];
      (fb0 ? qs : [0]).forEach(b => (ft0 ? qs : [0]).forEach(a => c.push([a, b]))); c.sort((p, q) => (q[0] + q[1]*1.01) - (p[0] + p[1]*1.01));
      for(const [a, b] of c) if(OHL.polyFits(D, pid, w, h, cut(h, ft0*a, fb0*b), .015)) return {ft: ft0*a, fb: fb0*b};
      return {ft: 0, fb: 0}; };
    X.photo = (pid, x, y, w, h, ft, fb) => { if(pid === id) X.focus(w, h); const st = `left:0;top:0;width:${w}pt;height:${h}pt`;
      return `<div class="abs" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt">${ft || fb ? OHL.maskedPhoto(D, pid, st, cut(h, ft || 0, fb || 0)) : OHL.photo(D, pid, st)}</div>`; };
    X.side = () => (window.OHEmail ? OHEmail.support(D, id, 1) : OHL.photos(D).filter(p => p !== id && !Ivory.fullHouse(D, p)))[0] || null;
    // the head of a tall image: the house across the head, bleeding off the top and both sides, its foot falling on the accent stripe.
    // A house that needs a narrower frame stands at the right with a room beside it behind a paper gap, both feet on the one stripe
    // (the postcard back's two rooms). Returns the html and the stripe's line.
    X.head = (W, ph, pwF, rb, pg) => { const L0 = TL*W, hx = W - pwF; X.focus(pwF, ph); let L = 0;
      for(const q of [1, .75, .5, .25, 0]){ L = L0*q; if(OHL.polyFits(D, id, pwF, ph, cut(ph, 0, L*pwF/W), .015)) break; }
      const at = x => ph - L*(1 - x/W), sideW = hx - pg, side = pwF < W && sideW >= 40*f ? X.side() : null; let h = '';
      if(side) h += poly([[sideW, 0], [hx, 0], [hx, at(hx)], [sideW, at(sideW)]], SHEET)
        + `<div class="abs" style="left:0;top:0;width:${sideW}pt;height:${ph}pt">${OHL.maskedPhoto(D, side, `left:0;top:0;width:${sideW}pt;height:${ph}pt`, [[0, 0], [1, 0], [1, at(sideW)/ph], [0, at(0)/ph]])}</div>`;
      else if(pwF < W) h += poly([[0, 0], [hx, 0], [hx, at(hx)], [0, at(0)]], MAIN);
      h += X.photo(id, hx, 0, pwF, ph, 0, L*pwF/W) + rib(at, 0, W, 0, rb, STRIPE);
      return {html: h, at}; };
    // room photos along the foot of a story (no words there), paper gaps between
    X.strip = (x, y, w, h, n, pg) => { const all = window.OHEmail ? OHEmail.support(D, id, n + 6) : OHL.photos(D).filter(p => p !== id && !Ivory.fullHouse(D, p)), root = p => String((D.photos[p] || {}).tags || p).split(',')[0].trim().toLowerCase().replace(/[\s\d]+$/, '').replace(/b$/, ''), ids = [];
      all.forEach(p => { if(ids.length < n && !ids.some(q => root(q) === root(p))) ids.push(p); }); if(!ids.length || h < 22) return '';
      const cw = (w - (ids.length - 1)*pg)/ids.length;
      return rect(x, y - pg, w, h + pg + 1, `background:${SHEET}`) + ids.map((p, i) => `<div class="abs" style="left:${x + i*(cw + pg)}pt;top:${y}pt;width:${cw}pt;height:${h + 1}pt">${OHL.photo(D, p, `left:0;top:0;width:${cw}pt;height:${h + 1}pt`)}</div>`).join(''); };
    return X;
  };

  // ---------- words ----------
  // JUST over LISTED, white Epilogue 700 caps, set by its ink: the top of the capitals at y (the Just Listed front's big word)
  const wordBlock = (T, b, w, max, min, tone) => { const ss = T.one(b, F.word, w - 1, max, min); if(!ss) return null;
    const m = met(), ww = Math.max(T.tw('Just', F.word(ss)), T.tw(b, F.word(ss))), step = (m.cap + .22)*ss, h = step + m.cap*ss;
    const line = (slot, t, x, y) => `<div class="cxs-w" data-slot="${slot}" data-lines="1" style="left:${x - ss*.04}pt;top:${y - (m.base - m.cap)*ss}pt;width:${ww + ss*.1}pt;height:${ss}pt;${F.word(ss)};line-height:${ss}pt;color:${tone.on}">${t}</div>`;
    return {ss, h, w: ww, html: (x, y) => line('moment', 'Just', x, y) + line('moment.1', b, x, y + step)}; };
  // both words on one line: JUST SOLD in white (the Just Sold front); two: the second word in the gold (the set's two-tone line)
  const wordLine = (T, b, w, max, min, tone, two) => { const t = 'Just ' + b, ss = T.one(t, F.word, w - 1, max, min); if(!ss) return null; const m = met(), ww = T.tw(t, F.word(ss));
    return {ss, h: m.cap*ss, w: ww, one: 1, html: (x, y) => `<div class="cxs-w" data-slot="moment" data-lines="1" style="left:${x - ss*.04}pt;top:${y - (m.base - m.cap)*ss}pt;width:${ww + ss*.1}pt;height:${ss}pt;${F.word(ss)};line-height:${ss}pt;color:${tone.on}">Just ${two ? `<span style="color:${tone.gold}">${b}</span>` : b}</div>`}; };
  // the street, never shortened and never split: one line, Epilogue 700 caps where the measure holds them at the reading floor, else
  // mixed case (the flyer's address line); serif: the gold Crimson Pro line (the Just Sold front's street)
  const street = (T, Li, w, max, tone, serif) => { const t = Li.address; let face = serif ? F.serif : F.word, s = T.one(t, face, w, serif ? max*1.12 : max, T.FE);
    if(!s && !serif){ face = F.street; s = T.one(t, face, w, max, T.FE); }
    if(!s && !serif){ serif = 2; face = F.serif; s = T.one(t, face, w, max*1.12, T.FE); }   // a measure too narrow for Epilogue: the set's serif voice
    if(!s) return null;
    const st = {t, s, n: 1, serif, w: T.tw(t, face(s)), h: s*(serif ? 1.16 : 1.12)}; st.wide = st.w;
    st.html = (x, y) => txt('address', st.t, x, y, st.w + 2, st.s, serif ? 1.16 : 1.12, face, serif ? tone.gold : tone.on, {html: `<span>${esc(st.t)}</span>`});
    return st; };
  // the second voice under the street: the place in the gold Crimson Pro (under an Epilogue street), or in tracked soft caps (under
  // the gold serif street)
  const withPlace = (T, st, Li, w, k, tone) => { if(!st) return null; const caps = !!st.serif, t = OHL.place(Li), face = caps ? F.caps : F.serif;
    const s = T.one(t, face, w, r2(T.FS*(caps ? 1.05 : 1.3)*Math.min(Math.max(k, 1), 1.3)), caps ? T.FS : r2(T.FS*1.1)); if(!s) return null;
    const pw = T.tw(t, face(s)), gp = caps ? 2*T.f : 1*T.f, lh = caps ? 1.3 : 1.2;
    return {h: st.h + gp + s*lh, s: st.s, serif: st.serif, w: st.w, wide: Math.max(st.w, pw), html: (x, y) => st.html(x, y) + txt('place', t, x, y + st.h + gp, pw + 2, s, lh, face, caps ? tone.soft : tone.gold, {small: 1})}; };
  // the facts: an Epilogue 700 numeral with its tracked gold caps label, one to a row, hairlines between
  const parts = D => { const L = D.listing, n = v => Number(v).toLocaleString('en-US'), out = [];
    if(L.beds) out.push([String(L.beds), L.beds == 1 ? 'Bedroom' : 'Bedrooms']);
    if(L.baths){ const bt = window.BD && BD.bathsText ? BD.bathsText(L) : {main: `${L.baths} Full Baths`}; [bt.main, bt.half].filter(Boolean).forEach(t => { const m = /^([\d.,½]+)\s+(.*)$/.exec(String(t)); if(m) out.push([m[1], m[2]]); }); }
    if(L.sqft) out.push([n(L.sqft), 'Sq Ft']);
    const yr = L.yearBuilt || L.year; if(yr) out.push([String(yr), 'Built']);
    const lot = (OHL.factSix(L).find(([ic]) => ic === 'lot') || [])[1], lm = lot && /^([\d.,]+)\s+(.*)$/.exec(lot); if(lm) out.push([lm[1], lm[2]]);
    if(L.stories) out.push([String(L.stories), L.stories == 1 ? 'Story' : 'Stories']);
    return out; };
  const factRows = (T, list, w, k, cols, top, tone) => { cols = cols || 1; if(!list.length) return null;
    const g = r2(10*T.f), cw = (w - (cols - 1)*g)/cols;
    for(let ns = r2(T.FB*1.5*Math.max(k, .8)); ns >= T.FB - .01; ns -= .5){ const ls = Math.max(T.FS, r2(ns*.5)), gp = ls*.55;
      if(list.some(([a, b]) => T.tw(a, F.num(ns)) + gp + T.tw(b, F.caps(ls)) > cw - 1)) continue;
      const rh = ns*1.36, rows = Math.ceil(list.length/cols);
      return {h: rows*rh, n: list.length, wide: cols > 1 ? w : Math.max(...list.map(([a, b]) => T.tw(a, F.num(ns)) + gp + T.tw(b, F.caps(ls)))), html: (x, y) => [...Array(rows - (top ? 0 : 1))].map((_, r) => hair(x, y + (r + (top ? 0 : 1))*rh - .5, w, tone)).join('') + list.map(([a, b], i) => `<div class="cxs-row" data-slot="facts.${i}" data-lines="1" style="left:${x + (i % cols)*(cw + g)}pt;top:${y + Math.floor(i/cols)*rh}pt;width:${cw}pt;height:${rh}pt;font:700 ${ns}pt/${rh}pt ${EP};color:${tone.on}"><span>${esc(a)}</span><span data-small="1" style="${F.caps(ls)};color:${tone.gold};margin-left:${gp}pt">${esc(b)}</span></div>`).join('')}; }
    return null; };
  const factText = (T, D, w, k, tone) => { const six = OHL.factSix(D.listing).filter(([ic]) => ic !== 'stories').map(([ic, t]) => ic === 'bed' ? t.replace('bedroom', 'bed') : ic === 'area' ? t.replace(' square feet', ' sq ft') : ic === 'cal' ? t.replace('Built in', 'Built') : t);
    const face = z => `font:600 ${z}pt ${EP}`, J = l => l.join('  ·  ');
    // whole facts to a line (a dot only between two facts on one line), two lines before three, the shortest line as long as it can be
    const cutsOf = n => { const out = []; for(let a = 1; a < n; a++){ out.push([a]); for(let c = a + 1; c < n; c++) out.push([a, c]); } return out.sort((p, q) => p.length - q.length); };
    for(const n of [Math.min(six.length, 4)]){ const list = six.slice(0, n);
      for(let z = r2(T.FB*1.4); z >= T.FB - .01; z -= .5){ let best = null;
        for(const ct of cutsOf(n)){ const ls = [0].concat(ct).map((a, q, arr) => list.slice(a, q + 1 < arr.length ? arr[q + 1] : n)), ws = ls.map(l => T.tw(J(l), face(z))); if(Math.max(...ws) > w) continue;
          const sc = -ls.length*1000 + Math.min(...ws); if(!best || sc > best.sc) best = {ls, sc, wide: Math.max(...ws), lo: Math.min(...ws)}; }
        if(!best || (best.ls.length > 2 && z > T.FB + .01)) continue; const m = best.ls.length;
        return {h: m*z*1.36 + z*.15, n, wide: best.wide, lo: best.lo, html: (x, y) => [...Array(m - 1)].map((_, r) => hair(x, y + (r + 1)*z*1.36, w, tone)).join('') + txt('facts', '', x, y, w, z, 1.36, face, tone.gold, {n: m, html: best.ls.map(l => esc(J(l))).join('<br>'), css: 'white-space:nowrap'})}; } }
    return null; };
  // the highlights on small gold squares (the postcard front's list); cols 2 or 3: columns across a wide measure
  const tagList = D => { if(!(window.FXS && FXS.tagFacts)) return []; let t = [];
    try { t = FXS.tagFacts(D).tags || []; } catch(e){ t = []; }
    t = t.filter(x => x && !SocialSet.CONDITION.test(x)).filter((x, i, a) => !a.slice(0, i).some(u => window.SW && SW.sameFact ? SW.sameFact(x, u) : x === u));
    const rank = x => /\b(19|20)\d\d\b/.test(x) ? 0 : /^new\b|replaced|updated|remodel|renovat|added\b/i.test(x) ? 1 : 2;
    return t.map((x, i) => [rank(x), i, x]).sort((p, q) => p[0] - q[0] || p[1] - q[1]).map(x => x[2]); };
  const bullets = (T, list, w, k, rows, cols, tone) => { cols = cols || 1; if(rows < 1) return null;
    const g = r2(12*T.f), fs0 = r2(Math.max(T.FB, T.FB*1.06*Math.min(k, 1.35)));
    for(let fs = fs0; fs >= T.FB - .01; fs -= .5){ const dot = Math.max(5, fs*.44), gp = fs*.6, iw = t => T.tw(t, F.hl(fs)) + dot + gp + 1;
      const fit = list.filter(t => iw(t) <= (cols > 1 ? w*.6 : w - 1)).slice(0, rows*cols); if(fit.length < rows*cols){ if(fs > T.FB + .01) continue; if(cols > 1 || fit.length < 2) return null; }
      const cws = [...Array(cols)].map((_, j) => Math.max(0, ...fit.filter((_, i) => i % cols === j).map(iw))), sum = cws.reduce((p, q) => p + q, 0);
      if(sum + (cols - 1)*g > w){ if(fs > T.FB + .01) continue; return null; }
      const gap = cols > 1 ? (w - sum)/(cols - 1) : 0, xs = cws.map((_, j) => cws.slice(0, j).reduce((p, q) => p + q + gap, 0));
      const rh = fs*1.62, nr = Math.ceil(fit.length/cols);
      return {h: nr*rh, n: fit.length, gap, html: (x, y) => (gap > 44*T.f ? cws.slice(0, -1).map((_, j) => vhair(x + xs[j] + cws[j] + gap/2, y + rh*.18, nr*rh - rh*.36, tone)).join('') : '') + fit.map((t, i) => `<div class="cxs-bul" style="left:${x + xs[i % cols]}pt;top:${y + Math.floor(i/cols)*rh}pt;width:${cols > 1 ? cws[i % cols] + 1 : w}pt;height:${rh}pt"><i style="width:${dot}pt;height:${dot}pt;margin-right:${gp}pt"></i><span data-slot="hl.${i}" data-lines="1" style="${F.hl(fs)};line-height:${rh}pt;color:${tone.on}">${esc(t)}</span></div>`).join('')}; }
    return null; };

  // ---------- Just Sold: the question and the agent's own note ----------
  // "Thinking about selling?" in the gold, Epilogue 700 (the Just Sold front's line on the field), as large as max and the measure allow
  const askLine = (T, w, max, tone) => { const s = T.one(Q, F.q, w, Math.max(max, T.FB), T.FB); if(!s) return null;
    return {h: s*1.25, s, wide: T.tw(Q, F.q(s)), html: (x, y) => txt('sold.q', Q, x, y, w, s, 1.25, F.q, tone.gold)}; };
  // a column too narrow for one line: two lines
  const ask2 = (T, w, max, tone) => { const s = T.one('Thinking about', F.q, w, Math.max(max, T.FB), T.FB); if(!s) return null;
    return {h: s*2.36, s, wide: T.tw('Thinking about', F.q(s)), html: (x, y) => txt('sold.q', 'Thinking about', x, y, w, s, 1.18, F.q, tone.gold) + txt('sold.q2', 'selling?', x, y + s*1.18, w, s, 1.18, F.q, tone.gold)}; };
  // the note's wordings: the writer's sentences in order from the first, each in its short or long form
  const notePool = D => { if(D._cxNotes) return D._cxNotes;
    const N = (((((D.sw || {}).pc || {}).js || {}).front || {}).note || {}), S = [].concat(N.s || []).map(x => [].concat(x).map(String).filter(t => !SocialSet.CONDITION.test(t))).filter(a => a.length);
    const out = [], sh = a => a[0], lg = a => a[a.length - 1], n = Math.min(S.length, 6);
    for(let mask = 3; mask < (1 << n); mask += 2){ const run = S.filter((_, i) => i < n && (mask & (1 << i))); out.push(run.map(sh).join(' '), run.map(lg).join(' ')); if(run.length > 1) out.push(run.map((a, i) => i === 0 ? lg(a) : sh(a)).join(' ')); }
    out.push(SocialSet.SOLD_POST);
    return (D._cxNotes = out.filter((t, i, a) => a.indexOf(t) === i)); };
  // the fullest wording that sets in maxN lines or fewer at width w: every line 80%+ and the last 90%+ of the measure (owner 11/8),
  // the measure narrowed a little or the type raised up to 12% to get there. Set on the field in Crimson Pro 500 (the Just Sold front).
  const pickNote = (T, D, w, s0, maxN, grow, tone) => { const list = notePool(D); let best = null; T.pn = T.pn || {}; const key = [Math.round(w*2), s0, maxN, grow ? 1 : 0].join('|'); if(key in T.pn) return T.pn[key];
    for(const m of (grow ? [1, .97, .94] : [1, .96, .92, .88])) for(const s of [s0, r2(s0*1.06), r2(s0*1.12)].concat(grow ? [r2(s0*1.2), r2(s0*1.3), r2(s0*1.4)] : [])) for(const t of list){ const ww = w*m, r = T.rows(t, F.body(s), ww, s*1.34); if(r.n > maxN) continue;
      if(r.n === 1 ? r.wide < .9*ww : (r.last < .9*ww || r.ws.slice(0, -1).some(x => x < .8*ww))) continue;
      const sc = r.n*100 + m*30 - (s - s0)*3 + t.length*.05 - (t === SocialSet.SOLD_POST ? 60 : 0); if(!best || sc > best.sc) best = {t, n: r.n, s, w: ww, sc}; }
    if(!best) return (T.pn[key] = null);
    T.pn[key] = best; best.h = best.n*best.s*1.34 + best.s*.15;
    best.html = (x, y) => txt('sold.note', best.t, x, y, best.w, best.s, 1.34, F.body, tone.on, {n: best.n});
    return best; };

  // ---------- the agent: the name in Epilogue 700 over the number, REALTOR(R) in tracked gold caps, the headshot, the one knockout logo ----------
  // tone: on the slab or on the field. mode 'row': the headshot, the lines, the logo at the right end; 'stack': the headshot and the
  // lines, the logo centered under them. rise(x): the room over the row at x from its left end where the field's edge climbs (the logo
  // grows into it). The headshot (where the agent shows one) and REALTOR(R) are on every image.
  const agent = (D, T, w, k, mode, tone, rise) => {
    const A = D.agent || {}, hsOn = OHL.cardMode(D) === 'headshot' && !!A.headshot, nar = A.nar || /realtor/i.test(A.designation || ''), gap = r2(9*T.f);
    const kk = Math.max(.75, Math.min(k, 1.35)), ck = (window.CX && CX.k) || {}, lt = (tone.main ? ck.onM : ck.onD) === '#161616' ? 'light' : 'dark';
    const logo = (x, y, lw, lh, c) => `<div class="abs cxs-logo${c ? ' c' : ''}" style="left:${x}pt;top:${y}pt;width:${lw}pt;height:${lh}pt;color:${tone.on}">${OHL.logo(D, lt, '')}</div>`;
    // the lines in a measure cw: the name, the number, REALTOR(R) beside the number, else beside the name, else on its own line
    const lines = cw => { const ps = T.one(A.phone || '', F.phone, cw, T.FB*1.18*kk, T.FB), ns = T.one(A.name || '', F.name, cw, T.FB*1.45*kk, T.FB*1.1), ds = r2(Math.max(T.FS, T.FS*Math.min(kk, 1.15))); if(!ps || !ns) return null;
      const nW = T.tw(A.name || '', F.name(ns)), pW = T.tw(A.phone || '', F.phone(ps)), dW = nar ? T.tw('REALTOR®', F.caps(ds)) : 0; if(dW > cw) return null;
      const at = !nar ? '' : pW + ps*.7 + dW <= cw ? 'phone' : nW + ns*.5 + dW <= cw ? 'name' : 'own';
      const th = ns*1.2 + (at === 'own' ? ds*1.35 : 0) + ps*1.3, wide = Math.max(nW + (at === 'name' ? ns*.5 + dW : 0), pW + (at === 'phone' ? ps*.7 + dW : 0), at === 'own' ? dW : 0);
      return {th, wide, ns, html: (x, y) => { const py = y + ns*1.2 + (at === 'own' ? ds*1.35 : 0);
        return txt('agent.name', A.name || '', x, y, nW + 2, ns, 1.2, F.name, tone.on) + txt('agent.phone', A.phone || '', x, py, pW + 2, ps, 1.3, F.phone, tone.on)
          + (at === 'phone' ? txt('agent.desig', 'REALTOR®', x + pW + ps*.7, py + ps*1.3*.79 - ds*1.3*.79, dW + 2, ds, 1.3, F.caps, tone.gold, {small: 1})
            : at === 'name' ? txt('agent.desig', 'REALTOR®', x + nW + ns*.5, y + ns*1.2*.79 - ds*1.3*.79, dW + 2, ds, 1.3, F.caps, tone.gold, {small: 1})
            : at === 'own' ? txt('agent.desig', 'REALTOR®', x, y + ns*1.2, dW + 2, ds, 1.3, F.caps, tone.gold, {small: 1}) : ''); }}; };
    const hs = (x, y, hw, hh) => `<div class="abs cxs-hs" style="left:${x}pt;top:${y}pt;width:${hw}pt;height:${hh}pt"><img src="${esc(A.headshot)}" alt=""></div>`;
    let hsW0 = hsOn ? Math.round((T.FB*1.45*kk*1.2 + T.FB*1.18*kk*1.3)*.84) : 0, tx = hsOn ? hsW0 + gap : 0;
    if(hsOn && mode !== 'row' && !lines(w - tx)){ hsW0 = Math.round(hsW0*.8); tx = hsW0 + gap; }
    if(mode === 'row'){ const lmin = Math.max(34*T.f, w*.22), L = lines(w - tx - lmin - gap*1.5); if(!L) return null;
      const th = Math.max(L.th, hsOn ? hsW0*1.1 : 0), av = w - tx - L.wide - gap*1.5; let lw = Math.min(av, th*3.5), up = 0;
      if(rise){ up = rise(w - lw); lw = Math.min(av, (th + up)*3.2); up = Math.min(up, rise(w - lw)); }
      const lh = rise ? th + up : Math.min(th, Math.max(L.th*.92, lw/3.4));
      // a hairline stands between the agent and the logo where the row leaves them apart
      const rx = tx + L.wide + gap*.75, far = w - lw - rx > 30*T.f;
      return {h: th, lw, html: (x, y) => (hsOn ? hs(x, y, hsW0, th) : '') + L.html(x + tx, y + (th - L.th)/2) + (far ? '' : vhair(x + rx, y + 2, th - 4, tone)) + logo(x + w - lw, rise ? y - up : y + (th - lh)/2, lw, lh)}; }
    const L = lines(w - tx); if(!L) return null;
    const th = Math.max(L.th, hsOn ? hsW0*1.1 : 0), lh = r2(Math.max(L.ns*1.35, T.FB*1.55)), gl = r2(6*T.f), tot = tx + L.wide, x0 = (w - tot)/2, mid = x0 + tx + L.wide/2, lw = Math.min(w, lh*3.6, 2*Math.min(mid, w - mid));
    return {h: th + gl + lh, html: (x, y) => (hsOn ? hs(x + x0, y, hsW0, th) : '') + L.html(x + x0 + tx, y + (th - L.th)/2) + logo(x + mid - lw/2, y + th + gl, lw, lh, 1)};
  };

  // a column of blocks set from the top, the room left over opened evenly between them (never more than `open` at each)
  const flow = (blocks, x, y, room, open) => { blocks = blocks.filter(b => b && b[0]);
    const tot = blocks.reduce((s, [b, g]) => s + b.h + g, 0), e = Math.max(0, Math.min(open == null ? 1e9 : open, (room - tot)/(blocks.length + 1))); let yy = y + (room - tot - e*(blocks.length - 1))/2, h = '';
    blocks.forEach(([b, g], i) => { yy += g + (i ? e : 0); h += b.html(x, yy); yy += b.h; }); return h; };
  const total = blocks => blocks.filter(b => b && b[0]).reduce((s, [b, g]) => s + b.h + g, 0);
  // Just Listed: the writer's lines (the house's story and what is nearby): the sentences in order, the first always kept, that fill
  // maxN lines or fewer at width w, every line 80%+ and the last 90%+ of the measure (owner 11/8); Crimson Pro 500, the set's body face
  const writeUp = (T, D, w, s0, maxN, tone) => { T.wu = T.wu || {}; const key = [Math.round(w), s0, maxN].join('|'); if(key in T.wu) return T.wu[key];
    const pool = SocialSet.sentences(D, Ivory.facts(D.listing)).slice(0, 7), near = /\bmiles?\b/i; let best = null;
    for(let mask = 1; mask < (1 << pool.length); mask += 2){ const pk = pool.filter((_, i) => mask & (1 << i)); if(pk.length > 4) continue; const t = pk.join(' ');
      for(const m of [1, .96, .92, .88, .84]) for(const s of [s0, r2(s0*1.06), r2(s0*1.12), r2(s0*1.18)]){ const r = T.rows(t, F.body(s), w*m, s*1.34); if(r.n > maxN || r.n < 2) continue;
        if(r.last < .9*w*m || r.ws.slice(0, -1).some(x => x < .8*w*m)) continue;
        const sc = r.n*100 + (near.test(t) ? 80 : 0) + m*20 - (s - s0)*2 + t.length*.1; if(!best || sc > best.sc) best = {t, pk, n: r.n, s, w: w*m, sc}; } }
    if(best){ best.h = best.n*best.s*1.34 + best.s*.15;
      best.html = (x, y, W0) => txt('writeup', best.t, x + (W0 - best.w)/2, y, best.w, best.s, 1.34, F.body, tone.soft, {n: best.n}); }
    return (T.wu[key] = best); };

  const CS = {};
  // ================= post, pin, story, square =================
  // The house across the head, its foot falling on the accent stripe; the dark slab under the stripe. Just Listed: JUST / LISTED
  // stacked on the slab, a hairline, the street in caps over the place in the gold serif and the facts beside it (the street and the
  // place across the measure over them where the column cannot hold the street), the writer's lines, the highlights on gold squares;
  // across the foot the main-color field, its edge climbing behind the paper gap, with the agent and the logo. Just Sold: JUST SOLD on
  // one line with the street under it in the gold serif; the main-color field climbs in under the street's end with the question in
  // the gold, the agent's note, a hairline and the agent. A story's foot is a row of rooms (no words in the top and bottom 250 px).
  const tall = (D, L, W, H, shape) => {
    const T = kit(D, shape), {f, FE, FB, FS} = T, X = heroKit(D, f), Li = D.listing, sold = D.piece.moment === 'js', story = shape === 'story';
    const m = r2(15*f), g = r2(8*f), gv = r2(11*f), w = W - 2*m, rb = r2(5*f), pg = r2(3.5*f), lean = TL*W;
    const BOT = story ? H - Math.max(96, r2(100*f)) : H, tags = sold ? [] : tagList(D), P = sold ? [] : parts(D);
    const same = (a, c) => window.SW && SW.sameFact ? SW.sameFact(a, c) : false;
    const rise = xo => Math.max(0, lean*(m + xo)/W - r2(5*f));
    const build = (k, o) => {
      const ag = agent(D, T, w, k, 'row', MN, sold ? null : rise); if(!ag) return null;
      const bp = r2(8*f*Math.min(Math.max(k, .8), 1.25)), bb = story ? bp : Math.max(bp, r2(m*.8));
      let B;
      if(!sold){
        const wb = wordBlock(T, 'Listed', w*(o.wk || .5), FE*3.5*k, FE*1.5, DK); if(!wb) return null;
        const cw = w - wb.w - 2*gv; let stT = null, st = null;
        if(o.top){ stT = withPlace(T, street(T, Li, w, FE*1.9*Math.min(Math.max(k, 1), 1.3), DK), Li, w, k, DK); if(!stT) return null; }
        else { st = withPlace(T, street(T, Li, cw, Math.min(wb.ss*.62, FE*1.6*Math.min(k, 1.5)), DK), Li, cw, k, DK); if(!st) return null; }
        let fr = null, fb = null, wu = null, bul = null; const nMin = Math.min(P.length, 4), lim = wb.h*(o.lf || 1.08) - (st ? st.h + g*.7 : 0);
        for(const kr of [2, 1.7, 1.45, 1.2, 1, .8, .6]){ if((kr > k*1.25 && kr > 1) || T.FB*1.5*kr > wb.ss*.62) continue;
          for(const cols of [1, 2]) for(let n = Math.min(P.length, cols > 1 ? 6 : 5); n >= nMin && !fr; n--){ if(cols > 1 && n % 2) continue; const c = factRows(T, P.slice(0, n), cw, kr, cols, false, DK); if(!c || c.h > lim) continue;
            if(cols > 1 || c.wide >= cw*.55) fr = c; else { fb = fb || c; break; } }
          if(fr) break; }
        fr = fr || fb; if(!fr) return null;
        const col = st ? [[st, 0], [fr, g*.7]] : [[fr, 0]];
        if(o.wl){ wu = writeUp(T, D, w, r2(Math.max(FB*BS, FB*BS*1.03*Math.min(k, 1.3))), o.wl, DK); if(!wu) return null; }
        if(o.bul){ const tg = wu ? tags.filter(t => !wu.pk.some(x => same(t, x))) : tags, b3 = bullets(T, tg, w, k, o.bul, 3, DK), b2 = bullets(T, tg, w, k, o.bul, 2, DK); bul = b3 && (!b2 || b3.gap <= b2.gap) ? b3 : b2; bul = bul || bullets(T, tg, w, k, Math.min(4, o.bul*2), 1, DK); if(!bul) return null; }
        const colH = total(col), pairH = Math.max(wb.h, colH), bandH = bp + ag.h + bb;
        const textH = g*1.5 + (stT ? stT.h + g*1.2 : 0) + pairH + (wu ? g*1.3 + wu.h : 0) + (bul ? g*1.2 + bul.h : 0) + g*1.5 + pg + lean + bandH;
        B = {wb, cw, col, colH, leftH: wb.h, pairH, stT, wu, bul, bandH, textH, slack: Math.max(0, cw - Math.max(st ? st.wide : 0, fr.wide || cw)) + (stT ? Math.max(0, w - stT.wide)*.5 : 0), size: wb.ss};
      } else {
        const wl = wordLine(T, 'Sold', w, FE*4.4, FE*1.5, DK); if(!wl) return null;
        // a short street set large enough to run most of the measure: the cap shrinks with the type scale only for a street that still
        // runs 85% of the measure under it; a short street keeps the full cap at the smallest scales too (no slab left beside it)
        let s0 = street(T, Li, w, Math.min(wl.ss*.8, FE*3.2*Math.max(.5, Math.min(k, 1))), DK, true); if(!s0) return null;
        if(s0.wide < w*.85){ const s1 = street(T, Li, w, Math.min(wl.ss*.8, FE*3.2), DK, true); if(s1) s0 = s1; }
        const st = withPlace(T, s0, Li, w, k, DK); if(!st) return null;
        const kn = Math.min(k, 1.5), q = askLine(T, w, FB*3.6*Math.min(1, .55 + k*.4), MN); if(!q) return null;
        const nt = pickNote(T, D, w, r2(Math.max(FB*BS*(story || shape === 'pin' ? 1.2 : 1), FB*BS*1.02*kn)), o.nl, false, MN); if(!nt || (nt.n < 2 && o.nl > 1)) return null;
        // the field's edge climbs in under the street's end: from the street's foot to the question's head
        const edge = g*.9 + pg + TL*st.wide + g*1.1, tail = g*1.3 + 1 + bp + ag.h + bb;
        const textH = g*1.4 + wl.h + g*.75 + st.h + edge + q.h + g*.8 + nt.h + tail;
        B = {wl, st, q, nt, textH, slack: Math.max(0, w - q.wide)*.5 + Math.max(0, w - nt.w), size: wl.ss*.7};
      }
      return Object.assign(B, {ag, bp, bb, room: BOT - rb - B.textH});
    };
    const tops = (a, n) => [].concat(...a.map(x => n ? [Object.assign({top: 0}, x), Object.assign({top: 1}, x)] : [x]));
    const opts = sold ? [4, 3, 2, 1].map(nl => ({nl}))
      : tops(shape === 'square' ? [{wl: 2, bul: 0}, {wl: 0, bul: 1}, {wl: 0, bul: 2}, {wl: 0, bul: 0}] : shape === 'post' ? [{wl: 3, bul: 1}, {wl: 3, bul: 0}, {wl: 2, bul: 1}, {wl: 2, bul: 0}, {wl: 0, bul: 3}, {wl: 0, bul: 2}] : [{wl: 3, bul: 2}, {wl: 3, bul: 1}, {wl: 2, bul: 1}, {wl: 3, bul: 0}, {wl: 2, bul: 0}, {wl: 2, bul: 3}, {wl: 0, bul: 3}, {wl: 0, bul: 2}], 1);
    const KMAX = 2.4, KMIN = .7, need = Math.min(X.nat(W), X.min(W) + (story ? 1 : .6)*(X.nat(W) - X.min(W)));
    const capH = Math.ceil(X.nat(W)*1.05);   // the house photo whole: never cropped in from the sides
    let pick = null;
    for(const o0 of opts) for(const lf of (sold ? [1] : [1.08, 1.4])) for(const wk of (sold ? [1] : [.62, .56, .5, .44, .38])){ const o = Object.assign({wk, lf}, o0);
      for(let k = KMAX; k >= KMIN - .001; k -= .1){ const B = build(k, o); if(!B || B.room < (k < KMIN + .05 ? X.min(W) : need)) continue;
        const sc = Math.min(k, 1.5)*.6 + (o.bul || 0)*.25 + (o.wl || 0)*.35 + (o.nl || 0)*.3 + B.size/FE*.45 - (sold ? 0 : Math.abs(B.colH - B.leftH)/B.pairH*.5) - B.slack/w*2 - Math.max(0, B.room - capH)/H*8;
        if(!pick || sc > pick.sc) pick = {o, k, sc}; break; } }
    // nothing leaves the house its room at these sizes: the smallest type, the fewest lines, and the house takes what is left
    if(!pick) for(const o of (sold ? [{nl: 2}, {nl: 1}] : [{wl: 0, bul: 0, wk: .5, lf: 1.4, top: 0}, {wl: 0, bul: 0, wk: .44, lf: 1.8, top: 0}, {wl: 0, bul: 0, wk: .5, lf: 1.4, top: 1}, {wl: 0, bul: 0, wk: .36, lf: 2.2, top: 1}])){ const B = build(KMIN, o); if(B){ pick = {o, k: KMIN}; break; } }
    if(!pick){ T.done(); return CSS; }
    const B = build(pick.k, pick.o);
    // the house: as tall as the room allows while it stands whole; a room too short for it narrows the frame and sets a room beside it
    let room = B.room, pwF = W, ph;
    if(room < X.min(W)){ pwF = Math.floor(W*room/X.min(W)); ph = X.tallest(pwF, room) || room; }
    else ph = X.tallest(W, Math.min(room, capH)) || Math.min(room, X.nat(W));
    const spare = Math.max(0, room - ph), e = spare/(sold ? 4 : 1.5 + (B.stT ? 1 : 0) + (B.wu ? 1 : 0) + (B.bul ? 1 : 0));   // the room the house leaves, opened evenly at every gap
    const hd = X.head(W, ph, pwF, rb, pg);
    let h = CSS + hd.html, y = ph + rb;
    if(!sold){
      y += g*1.5 + e;
      if(B.stT){ h += B.stT.html(m, y); y += B.stT.h + g*1.2 + e; }
      // the word rises into the room the falling stripe leaves at the left, centered between the stripe and the pair's foot
      const yL = BOT - B.bandH, at = x => yL - lean*x/W;
      const xr = m + B.wb.w + gv, top = B.stT ? y : Math.min(y, hd.at(xr) + rb + g*1.5 + e*.5), bot = B.wu || B.bul ? y + B.pairH : Math.max(y + B.pairH, at(xr) - pg - g*1.5), wy = top + Math.max(0, (bot - top - B.leftH)/2);
      h += B.wb.html(m, wy) + vhair(xr, top + 2, bot - top - 4, DK) + flow(B.col, xr + gv, y, B.pairH, g);
      y += B.pairH;
      if(B.wu){ y += g*1.3 + e; h += B.wu.html(m, y, w); y += B.wu.h; }
      if(B.bul){ y += g*1.2 + e; h += B.bul.html(m, y); y += B.bul.h; }
      // the field across the foot: its edge climbs to the right behind the paper gap; the logo grows into the taller end
      h += rib(at, 0, W, -pg, pg, SHEET) + field(at, 0, W, BOT + (story ? 0 : 1), MAIN) + B.ag.html(m, yL + B.bp);
    } else {
      y += g*1.4 + e; h += B.wl.html(m, y); y += B.wl.h + g*.75; h += B.st.html(m, y); y += B.st.h;
      const yb = y + g*.9 + pg - TL*(W - m - B.st.wide), at = x => yb + TL*(W - x);
      h += rib(at, 0, W, -pg, pg, SHEET) + field(at, 0, W, BOT + (story ? 0 : 1), MAIN);
      y = at(m) + g*1.1 + e; h += B.q.html(m, y); y += B.q.h + g*.8; h += B.nt.html(m, y);
      const ay = BOT - B.bb - B.ag.h;
      h += hair(m, ay - B.bp - 1, w, MN) + B.ag.html(m, ay);
    }
    if(story) h += X.strip(0, BOT + pg, W, H - BOT - pg, 3, pg);
    T.done();
    return h;
  };

  // ================= wide (X) and Google Business Profile: the postcard fronts =================
  // Just Listed: the main color is the image; the house is the wedge at the right, its top climbing behind the paper gap, its foot
  // falling on the accent stripe, with the dark slab under the stripe carrying the street over the place. On the field at the left
  // JUST / LISTED stacked, a hairline, the facts one to a row, a hairline, the agent with the logo under.
  const card = (D, L, W, H, shape) => {
    const T = kit(D, shape), {f, FE, FB, FS} = T, X = heroKit(D, f), Li = D.listing;
    const pad = r2(Math.min(15*f, W*(shape === 'wide' ? .033 : .042))), pv = r2(Math.min(14*f, H*(shape === 'wide' ? .045 : .05))), g = r2(Math.min(8*f, H*.03)), gC = r2(Math.min(15*f, W*.035)), rb = r2(4.5*f), pg = r2(3*f), P = parts(D);
    const room = H - 2*pv, hole = .0295*W*H, rule = cw => ({h: 1, html: (x, y) => hair(x, y, cw, MN)});
    const search = strict => { let pick = null; const take = c => { if(!pick || c.sc > pick.sc) pick = c; };
      for(let fr = .68; fr >= (strict ? .5 : .44); fr -= (shape === 'wide' ? .01 : .02)){
        const fw = Math.round(W*fr), PX = W - fw, cw = PX - pad - gC, ux = PX + gC*.6, uw = W - pad - ux; if(cw < 70*f) continue;
        // the caption's street large where the house keeps its height, at the reading floor where the house needs the room
        let stU = null, capFix = 0, PH = 0;
        for(const sm of [1.5, 1.2, 1]){ stU = withPlace(T, street(T, Li, uw, FE*sm, DK), Li, uw, 1, DK); if(!stU) break;
          capFix = rb + g*1.2 + stU.h + pv*.8;
          PH = X.tallest(fw, Math.min(H - capFix, fw/1.04)); if(PH) break; }   // never a slice: no taller than its width
        if(!stU || !PH) continue;
        const slackU = H - PH - capFix, area = fw*PH/(W*H), ln = X.leans(X.id, fw, PH, TL*fw, TL*fw);
        const c0 = Math.min(6, H*.2/FE);
        for(const cap of [c0, c0*.84, c0*.7, c0*.56, 0]){
          const wb = cap ? wordBlock(T, 'Listed', cw, FE*cap, FE*1.5, MN) : wordLine(T, 'Listed', cw, FE*2.6, FE, MN, true); if(!wb || (cap && cap < c0 && wb.ss < FE*cap - .6)) continue;
          const jw = cap ? T.tw('Just', F.word(wb.ss)) : wb.w;
          const pen = (cap ? 0 : 70) + ((cw + gC - jw)*wb.ss*1.12 > hole || (cw + gC - wb.w)*(wb.h + 12*f) > hole ? 200 : 0) + Math.max(0, cw - wb.w - 10*f)*3;
          for(const k of [1.35, 1.15, 1, .8]) for(const am of ['stack', 'row']) for(const ru of [1, 0]){
            const ag = agent(D, T, cw, k, am, MN); if(!ag) continue;
            const foot = ru ? [[rule(cw), g*1.1], [ag, g*1.1]] : [[ag, g*1.05]];
            let best = null;
            for(let n = Math.min(P.length, 5); n >= Math.min(P.length, 4) && !best; n--) for(const kr of [1.3, 1.1, .9, .67]){ if(T.FB*1.5*kr > wb.ss*.7) continue;
              const fc = factRows(T, P.slice(0, n), cw, kr, 1, false, MN); if(!fc) continue;
              const blocks = [[wb, 0], [rule(cw), g*1.2], [fc, g*.6]].concat(foot), tot = total(blocks); if(tot > room) continue;
              best = {blocks, tot, sc: 40 + n*30 + kr*20 - Math.min(45, Math.max(0, cw - fc.wide - 16*f))}; break; }
            // the column cannot hold four rows: the same facts as lines of words
            if(!best){ const ft = factText(T, D, cw, k, MN); if(ft){ const blocks = [[wb, 0], [rule(cw), g*1.2], [ft, g*1.1]].concat(foot), tot = total(blocks); if(tot <= room) best = {blocks, tot, sc: ft.n*30 - Math.min(60, Math.max(0, cw - ft.lo - 30*f)*.6)}; } }
            if(!best) continue;
            const left = room - best.tot;
            take({stU, blocks: best.blocks, PX, fw, PH, ux, ln,
              sc: best.sc + k*25 + wb.ss/FE*14 + area*420 + (ln.ft + ln.fb)/f - left*3 - slackU*3 - pen - (stU.serif ? 25 : 0) - (am === 'row' ? (ag.lw < 58*f ? 60 : 0) : 8) - (ru ? 0 : 5)});
          }
        }
      }
      return pick; };
    const p = search(true) || search(false);
    if(!p){ T.done(); return null; }
    const foot = x => p.PH - p.ln.fb*(W - x)/p.fw;   // the stripe's line under the house
    let h = CSS + rect(0, 0, W, H, `background:${MAIN}`) + X.photo(X.id, p.PX, 0, p.fw, p.PH, p.ln.ft, p.ln.fb);
    if(p.ln.ft) h += rib(x => p.ln.ft*(W - x)/p.fw, p.PX, W, -pg, pg, SHEET);
    h += rib(foot, p.PX, W, 0, rb, STRIPE) + field(x => foot(x) + rb, p.PX, W, H + 1, DARK);
    // the caption on the slab, centered between the stripe (where the caption ends) and the image's foot
    { const top = foot(Math.min(W, p.ux + p.stU.wide)) + rb; h += p.stU.html(p.ux, top + Math.max(g*.9, (H - top - p.stU.h)/2)); }
    h += flow(p.blocks, pad, pv, room, g*.9);
    T.done();
    return h;
  };
  // Just Sold (the Just Sold front): the slab is the image. At the left JUST SOLD on one line in white with the street under it in
  // the gold serif; the main-color field climbs in under the street's end behind the paper gap, with the question in the gold and the
  // agent's note. At the right the house, its foot falling on the accent stripe, and the agent with the logo on the slab under it.
  const cardSold = (D, L, W, H, shape) => {
    const T = kit(D, shape), {f, FE, FB, FS} = T, X = heroKit(D, f), Li = D.listing, wide = shape === 'wide';
    const pad = r2(Math.min(15*f, W*(wide ? .033 : .042))), pv = r2(Math.min(14*f, H*(wide ? .045 : .05))), g = r2(Math.min(8*f, H*.03)), gC = r2(Math.min(15*f, W*.035)), rb = r2(4.5*f), pg = r2(3*f), room = H - 2*pv;
    let pick = null; const take = c => { if(!pick || c.sc > pick.sc) pick = c; };
    for(let fr = .62; fr >= .34; fr -= (wide ? .01 : .02)){
      const fw = Math.round(W*fr), PX = W - fw, fx = PX - 2*pg, cw = fx - pad - gC*.7; if(cw < 70*f) continue;
      const wb = wordLine(T, 'Sold', cw, FE*3.4, FE*1.25, DK); if(!wb) continue;
      for(const ka of [1.15, 1, .85]) for(const am of ['stack', 'row']){
        const ag = agent(D, T, fw - 2*pad, ka, am, DK); if(!ag || wb.ss < FB*1.45*ka*1.08) continue;
        const capFix = rb + g*1.1 + ag.h + pv*.9, PH = X.tallest(fw, Math.min(H - capFix, fw/1.04)); if(!PH) continue;   // never a slice: no taller than its width
        const slackU = H - PH - capFix, ln = X.leans(X.id, fw, PH, 0, TL*fw), area = fw*PH/(W*H);
        for(const pl of [1, 0]){
          const s0 = street(T, Li, cw, Math.min(wb.ss*.66, FE*1.7), DK, true), st = pl ? withPlace(T, s0, Li, cw, 1, DK) : s0; if(!st) continue;
          const head = {h: wb.h + g*.75 + st.h, html: (x, y) => wb.html(x, y) + st.html(x, y + wb.h + g*.75)};
          // the field's edge climbs in under the street's end: from the street's foot to the question's head
          const edge = {h: g*.9 + pg + TL*st.wide + g*1.1, html: (x, y) => { const yR = y + g*.9 + pg - TL*(fx - x - st.wide), at = q => yR + TL*(fx - q); return rib(at, 0, fx, -pg, pg, SHEET) + field(at, 0, fx, H + 1, MAIN); }};
          for(const k of [1.35, 1.15, 1, .8]) for(const [qi, q] of [askLine(T, cw, FB*1.7*k, MN), ask2(T, cw, FB*1.7*k, MN)].entries()){ if(!q) continue;
            const z0 = r2(Math.max(FB*BS, FB*BS*1.02*Math.min(k, 1.15)));
            for(let nl = 7; nl >= 1; nl--){ const nt = pickNote(T, D, cw, z0, nl, true, MN) || pickNote(T, D, cw, z0, nl, false, MN); if(!nt) break;
              const blocks = [[head, 0], [edge, 0], [q, 0], [nt, g*.7]], tot = total(blocks); if(tot > room) continue;
              const left = room - tot;
              take({blocks, ag, PX, fw, PH, ln, sc: Math.min(nt.n, 5)*16 + Math.min(nt.t.length, 220)*.1 - (nt.t === SocialSet.SOLD_POST ? 90 : 0) - qi*45 - (am === 'row' && ag.lw < 58*f ? 60 : 0) - Math.max(0, cw - q.wide - 12*f)*.8 - Math.max(0, cw - nt.w)*.6 - Math.max(0, cw - wb.w - 10*f)*2
                + k*20 + ka*10 + wb.ss/FE*14 + area*420 + ln.fb/f - left*3 - slackU*3 - (pl ? 0 : 40) - (nt.n < 2 ? 60 : 0)});
              break; } }
        }
      }
    }
    if(!pick){ T.done(); return null; }
    const p = pick, foot = x => p.PH - p.ln.fb*(W - x)/p.fw, top = p.PH + rb;
    let h = CSS + X.photo(X.id, p.PX, 0, p.fw, p.PH, 0, p.ln.fb) + rib(foot, p.PX, W, 0, rb, STRIPE);
    h += p.ag.html(p.PX + pad, top + Math.max(g*.8, (H - top - p.ag.h)/2)) + flow(p.blocks, pad, pv, room, g*.9);
    T.done();
    return h;
  };
  CS.portrait = (D, L, W, H, shape) => tall(D, L, W, H, shape);
  CS.landscape = (D, L, W, H, shape) => (D.piece.moment === 'js' ? cardSold : card)(D, L, W, H, shape) || tall(D, L, W, H, shape);

  // ================= carousel photo slides: the room across the head, its foot falling on the accent stripe; on the slab under it
  // JUST LISTED / JUST SOLD on one line (the second word in the gold), a hairline, the street over the place =================
  CS.slide = (D, L, W, H) => {
    const T = kit(D, 'slide'), {f, FE} = T, X = heroKit(D, f), m = r2(15*f), g = r2(8*f), gv = r2(11*f), rb = r2(5*f), w = W - 2*m, sold = D.piece.moment === 'js', Li = D.listing, b = sold ? 'Sold' : 'Listed';
    let wl = null, st = null;
    for(let z = FE*2.4; z >= FE - .01 && !st; z -= 1){ wl = wordLine(T, b, w*.56, z, FE, DK, true); if(!wl) break; const cw = w - wl.w - 2*gv; st = withPlace(T, street(T, Li, cw, Math.max(FE, wl.ss*.7), DK), Li, cw, 1, DK); }
    let foot, draw;
    if(wl && st){ const rowH = Math.max(wl.h, st.h); foot = g*1.7 + rowH + g*1.8;
      draw = y => wl.html(m, y + (rowH - wl.h)/2) + vhair(m + wl.w + gv, y, rowH, DK) + st.html(m + wl.w + 2*gv, y + (rowH - st.h)/2); }
    else { wl = wordLine(T, b, w, FE*2, FE, DK, true); st = withPlace(T, street(T, Li, w, FE*1.3, DK), Li, w, 1, DK) || none; foot = g*1.7 + wl.h + g + st.h + g*1.6;
      draw = y => wl.html(m, y) + st.html(m, y + wl.h + g); }
    const ph = H - rb - foot, ln = X.leans(D.piece.photo, W, ph, 0, TL*W), at = x => ph - ln.fb*(1 - x/W);
    const h = CSS + X.photo(D.piece.photo, 0, 0, W, ph, 0, ln.fb) + rib(at, 0, W, 0, rb, STRIPE) + draw(ph + rb + g*1.7);
    T.done();
    return h;
  };
  window.CXSocial = CS;
})();

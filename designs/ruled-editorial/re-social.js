/* templates/ruled-editorial/re-social.js: Ruled Editorial's own Just Listed and Just Sold social images (owner 11/18/2026: every
   follow-on piece matches its set's main pieces; owner 12/1/2026: build the missing socials in each set's design language). Plugs
   into templates/_shared/socialset.js (fonts, data, the checks) and replaces its three layouts for this set only; nothing shared
   changes.

   Read off the approved Ruled Editorial pieces (postcard.html, flyer.html, foldover.html / re-fo.js, re-tokens.css, re-marks.css):
     - the kit's paper as the field, ink type, the kit's main color only for the join, the place lines, the labels and the number
       (every piece; RE.brand)
     - THE DECK (FO.deck: the Just Listed postcard front, the fold-over cover): full-measure ink rules dividing the image like a
       magazine page; JUST in Epilogue 600 caps set huge and tight between two rules, LISTED / SOLD pushed flush right between the
       next two, and the small two-line "join" in the main color tucked into the room the first line leaves (the city over the
       state and zip: the shared engine keeps the neighborhood off socials). Where the join has no room the place runs under the
       street instead, as on the postcard front
     - the Just Listed front's wide-house arrangement on the tall images: the house crisp and square across the head, bleeding off
       the top and both sides; under it the deck at the left, a column rule, and the street with the facts beside it; on the wide
       images its side arrangement turned over: the house bleeding off the top and the right, the deck column on the paper
     - the street in Epilogue 600; the place in spaced Hanken Grotesk caps in the main color (.re-place); the facts as an Epilogue
       numeral with its Hanken caps label in the main color (.re-num / .lbl), hairlines between the rows
     - the highlights as the Just Listed front's ruled rows: a short ink dash, the item in Hanken 600, a hairline over every row
     - Just Sold (the Just Sold postcard front): JUST SOLD on one line across the whole measure between two rules, the house as a
       square picture on the margins under it, the street with the place flush right (the postcard back's street | place line),
       and the note in the white card with the thin ink line (P01's event box): "Thinking about selling?" in Epilogue over the
       agent's own note. On the wide images the deck stacks beside the picture and the card sits under it
     - the agent on the foot rule (the postcards' agent row): the name in Epilogue 600, the number in Hanken in the main color,
       REALTOR(R), the square headshot, the one logo flush right; on the tall images the row sits on the card tint under a rule
       that runs from edge to edge (the postcard backs' field and bleed-to-bleed rules)
     - photos crisp and square, no frame, no fade; on a story the rooms run square on the gutters off the foot
     - carousel slides: the room square off the head, then one deck row between two full-measure rules: JUST LISTED / JUST SOLD,
       a column rule, the street over the place
   The street is never shortened or split (the set's print pieces set it whole): a measure that cannot hold it on one line at the
   reading floor is not used.
   Rules carried: no price, no county, no broker address, no beds/baths/square feet on Just Sold and a seller note on every Just
   Sold image, the whole house in every frame, every note and write-up line 80%+ and the last 90%+ of its measure, no photo or
   slide numbers, no rule touching text, text at the phone floors of templates/_shared/readsize.js. */
(function(){
  const K = .375, SHOWN = {wide: 330, gbp: 360}, r2 = v => Math.round(v*2)/2, esc = s => Ivory.esc(s);
  const EP = "'Epilogue'", HK = "'Hanken'";
  const INK = 'var(--re-ink)', TEXT = 'var(--re-soft)', MAIN = 'var(--re-main)', HAIR = 'var(--re-hair)', TINT = 'var(--re-tint)', CARD = 'var(--re-card)';
  const Q = 'Thinking about selling?';
  const F = {
    word: s => `font:600 ${s}pt ${EP};text-transform:uppercase;letter-spacing:${(-s*.03).toFixed(2)}pt`,
    street: s => `font:600 ${s}pt ${EP};letter-spacing:${(-s*.012).toFixed(2)}pt`,
    eye: tr => s => `font:600 ${s}pt ${HK};text-transform:uppercase;letter-spacing:${(s*tr).toFixed(2)}pt`,
    caps: s => `font:700 ${s}pt ${HK};text-transform:uppercase;letter-spacing:${(s*.16).toFixed(2)}pt`,
    num: s => `font:600 ${s}pt ${EP};letter-spacing:${(-s*.02).toFixed(2)}pt`,
    body: s => `font:400 ${s}pt ${HK}`,
    hl: s => `font:600 ${s}pt ${HK}`,
    join: s => `font:600 ${s}pt ${HK}`,
    name: s => `font:600 ${s}pt ${EP};letter-spacing:${(-s*.01).toFixed(2)}pt`,
    phone: s => `font:600 ${s}pt ${HK};letter-spacing:${(s*.02).toFixed(2)}pt`,
    q: s => `font:600 ${s}pt ${EP};letter-spacing:${(-s*.012).toFixed(2)}pt`,
  };
  const CSS = `<style>
    .ss .res-logo .logo{width:100%;height:100%;display:flex;align-items:center;justify-content:flex-end}
    .ss .res-logo.c .logo{justify-content:center}
    .ss .res-logo img{max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;display:block}
    .ss .res-logo .text{font:600 12pt/1.15 ${EP};text-align:right;color:inherit}
    .ss .res-hs{position:absolute;overflow:hidden}.ss .res-hs img{width:100%;height:100%;object-fit:cover;object-position:center 22%;display:block}
    .ss .res-w{position:absolute;white-space:nowrap}
    .ss .res-row{position:absolute;white-space:nowrap;overflow:hidden;display:flex;align-items:baseline}
    .ss .res-bul{position:absolute;white-space:nowrap;overflow:hidden;display:flex;align-items:center}
    .ss .res-bul i{background:${INK};flex:none;display:block}
    .ss .wr{white-space:normal;overflow:hidden}</style>`;

  // ---------- measuring ----------
  const kit = (D, shape) => {
    const f = D.piece.px[0]/(SHOWN[shape] || 393)*K*1.03;
    const T = {f, FE: Math.ceil(16*f*2)/2, FB: Math.ceil(12*f*2)/2, FS: Math.ceil(10*f*2)/2, RW: Math.max(1.5, r2(1.5*f))};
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
  // Epilogue 600 capitals, measured on the page: the cap height and where the baseline falls in a line box as tall as the type (em)
  let MET = null;
  const met = () => { if(MET) return MET; const c = document.createElement('canvas').getContext('2d'); c.font = `600 200px ${EP}`;
    const p = document.createElement('div'); p.style.cssText = `position:absolute;left:-9999px;top:0;font:600 200px ${EP};line-height:200px;white-space:nowrap`;
    p.innerHTML = 'H<span style="display:inline-block;width:0;height:0"></span>'; document.body.appendChild(p);
    const base = (p.lastChild.getBoundingClientRect().bottom - p.getBoundingClientRect().top)/200; p.remove();
    MET = {cap: c.measureText('H').actualBoundingBoxAscent/200, base}; return MET; };
  const rect = (x, y, w, h, css) => `<div class="abs" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt;${css}"></div>`;
  const hair = (x, y, w) => rect(x, y, w, 1, `background:${HAIR}`), vhair = (x, y, h) => rect(x, y, 1, h, `background:${HAIR}`);
  const txt = (slot, t, x, y, w, s, lhK, face, color, o) => { o = o || {}; const n = o.n || 1;
    return `<div class="abs ${n > 1 ? 'wr' : 'nw'}" data-slot="${slot}" data-lines="${n}"${o.small ? ' data-small="1"' : ''} style="left:${x}pt;top:${y}pt;width:${w}pt;height:${n*s*lhK + (n > 1 ? s*.15 : 0)}pt;${face(s)};line-height:${s*lhK}pt;color:${color};text-align:${o.align || 'left'};${o.css || ''}">${o.html || esc(t)}</div>`; };
  const none = {h: 0, html: () => ''};
  // the ink rule that divides the image (re-marks.css .re-rule) and its column rule
  const rule = (T, x, y, w) => rect(x, y, w, T.RW, `background:${INK}`), vrule = (T, x, y, h) => rect(x - T.RW/2, y, T.RW, h, `background:${INK}`);

  // ---------- the house and the rooms: crisp square photos, no frame, no fade ----------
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
    X.shot = (pid, x, y, w, h) => { if(pid === id) X.focus(w, h); return `<div class="abs" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt">${OHL.photo(D, pid, `left:0;top:0;width:${w}pt;height:${h}pt`)}</div>`; };
    X.side = () => (window.OHEmail ? OHEmail.support(D, id, 1) : OHL.photos(D).filter(p => p !== id && !Ivory.fullHouse(D, p)))[0] || null;
    // room photos square on the gutters along the foot of a story (no words in its bottom 250 px)
    X.strip = (x, y, w, h, n) => { const all = window.OHEmail ? OHEmail.support(D, id, n + 6) : OHL.photos(D).filter(p => p !== id && !Ivory.fullHouse(D, p)), root = p => String((D.photos[p] || {}).tags || p).split(',')[0].trim().toLowerCase().replace(/[\s\d]+$/, '').replace(/b$/, ''), ids = [];
      all.forEach(p => { if(ids.length < n && !ids.some(q => root(q) === root(p))) ids.push(p); }); if(!ids.length || h < 30) return '';
      const g = r2(4*f), cw = (w - (ids.length - 1)*g)/ids.length;
      return ids.map((p, i) => X.shot(p, x + i*(cw + g), y, cw, h)).join(''); };
    return X;
  };

  // ---------- words ----------
  // one line of the huge caps, its capitals centered between y0 and y1 (the rule over it and the rule under it)
  const hl = (slot, t, x, y0, y1, ss, color) => { const m = met(), ct = (y0 + y1 - m.cap*ss)/2;
    return `<div class="res-w" data-slot="${slot}" data-lines="1" style="left:${x}pt;top:${ct - (m.base - m.cap)*ss}pt;height:${ss}pt;${F.word(ss)};line-height:${ss}pt;color:${color || INK}">${esc(t)}</div>`; };
  const rowH = (T, ss) => r2(ss*(met().cap + .3));
  // the join: the city over the state and zip in the main color, flush right in the room the first line leaves
  const fitJoin = (T, Li, room, hh) => { const t = String(OHL.place(Li) || ''), i = t.indexOf(','), ps = (i > 0 ? [t.slice(0, i), t.slice(i + 1).trim()] : [t]).filter(Boolean); if(!ps.length) return null;
    for(let s = r2(Math.min(T.FS*1.7, hh/(ps.length*1.25))); s >= T.FS - .01; s -= .5) if(ps.every(p => T.tw(p, F.join(s)) <= room)) return {s,
      html: (xr, y0, y1) => ps.map((p, j) => `<div class="res-w" data-slot="place${j ? '.' + j : ''}" data-small="1" data-lines="1" style="left:${xr - room}pt;width:${room}pt;text-align:right;top:${(y0 + y1 - ps.length*s*1.25)/2 + j*s*1.25}pt;height:${s*1.25}pt;${F.join(s)};line-height:${s*1.25}pt;color:${MAIN}">${esc(p)}</div>`).join('')};
    return null; };
  // THE DECK: rule, JUST (and the join), rule, LISTED / SOLD flush right, rule. o.span: the rules run that width; o.Li: try the join.
  // html(x, y, hT): hT opens the two rows so the deck stands exactly that tall (its foot rule on the line of the column beside it)
  const wordBlock = (T, b, w, max, min, o) => { o = o || {}; const ss = T.one(b, F.word, w - 1, max, min); if(!ss) return null;
    const RW = T.RW, wJ = T.tw('Just', F.word(ss)), wB = T.tw(b, F.word(ss)), ww = o.span || Math.max(wJ, wB), R0 = rowH(T, ss);
    const jn = o.Li && ww - wJ - ss*.2 > 20 ? fitJoin(T, o.Li, ww - wJ - ss*.2, R0 - RW - ss*.24) : null;
    return {ss, R: R0, h: 2*R0 + RW, w: ww, join: !!jn, gapJ: jn ? 0 : ww - wJ, gapB: ww - wB,
      html: (x, y, hT) => { const R = hT ? (hT - RW)/2 : R0;
        return rule(T, x, y, ww) + hl('moment', 'Just', x, y + RW, y + R, ss) + (jn ? jn.html(x + ww, y + RW, y + R) : '') + rule(T, x, y + R, ww) + hl('moment.1', b, x + ww - wB, y + R + RW, y + 2*R, ss) + rule(T, x, y + 2*R, ww); }}; };
  // both words on one line (the Just Sold front's line, the slides' row): the words alone; the rules are drawn by the layout
  const lineWord = (T, t, w, max, min) => { const u = T.tw(t, F.word(100))/100, ss = Math.min(max, Math.floor((w - 1)/u*2)/2); if(ss < min) return null;
    return {ss, R: rowH(T, ss), w: T.tw(t, F.word(ss)), html: (x, y0, y1) => hl('moment', t, x, y0, y1, ss)}; };
  // one deck row at width w: rule, the line, rule
  const lineDeck = (T, t, w, max, min) => { const l = lineWord(T, t, w, max, min); if(!l) return null;
    return {ss: l.ss, R: l.R, h: l.R + T.RW, w, gapJ: 0, gapB: w - l.w, html: (x, y) => rule(T, x, y, w) + l.html(x, y + T.RW, y + l.R) + rule(T, x, y + l.R, w)}; };
  // the city line with its zip in tracked caps: the eyebrow over the word (accent, the postcard front's first line) or the line under
  // the street (the postcard back). fillTo: the tracking opened so the line runs that width.
  const placeLine = (T, Li, w, k, color, fillTo) => { const t = OHL.place(Li);
    for(const tr of [.28, .2, .13, .07]){ const s = T.one(t, F.eye(tr), w, T.FS*1.08*Math.min(Math.max(k, 1), fillTo ? 1.7 : 1.25), T.FS); if(!s) continue;
      let tr2 = tr; if(fillTo) for(let q = tr; q <= .5 && T.tw(t, F.eye(q)(s)) <= Math.min(w, fillTo); q += .01) tr2 = q;
      return {h: s*1.3, wide: T.tw(t, F.eye(tr2)(s)), html: (x, y) => txt('place', t, x, y, w, s, 1.3, F.eye(tr2), color, {small: 1})}; }
    return null; };
  // the street with the city line under it
  const withPlace = (T, st, Li, w, k, color, fillTo) => { const pl = st && placeLine(T, Li, w, k, color, fillTo); if(!pl) return null; const gp = 2*T.f;
    return {h: st.h + gp + pl.h, n: st.n, s: st.s, w: Math.max(st.w || 0, pl.wide), wide: Math.max(st.w || 0, pl.wide), html: (x, y, c) => st.html(x, y, c) + pl.html(x, y + st.h + gp)}; };
  // the street, never shortened and never split: one line, down to the floor size; a measure too narrow for that is not used
  const street = (T, Li, w, max) => { const t = Li.address, s = T.one(t, F.street, w, max, T.FE); if(!s) return null;
    const st = {t, s, n: 1, w: T.tw(t, F.street(s)), h: s*1.18};
    st.html = (x, y, color) => txt('address', st.t, x, y, w, st.s, 1.18, F.street, color || INK, {html: `<span>${esc(st.t)}</span>`});
    return st; };
  // the postcard back's line: the street flush left, the place flush right in the main color on its baseline; stacked where the
  // measure cannot hold both
  const splitLine = (T, Li, w, max) => { const t = OHL.place(Li), a = Li.address;
    for(let s = r2(max); s >= T.FE - .01; s -= .5){ const sw = T.tw(a, F.street(s)); if(sw > w) continue;
      for(const tr of [.22, .14, .07]){ const ps = T.one(t, F.eye(tr), w - sw - s*.8, Math.max(T.FS, r2(s*.52)), T.FS); if(!ps) continue;
        return {h: s*1.18, s, html: (x, y) => `<div class="res-row" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${s*1.18}pt;justify-content:space-between;line-height:${s*1.18}pt"><span data-slot="address" data-lines="1" style="${F.street(s)};color:${INK}">${esc(a)}</span><span data-slot="place" data-small="1" data-lines="1" style="${F.eye(tr)(ps)};color:${MAIN}">${esc(t)}</span></div>`}; } }
    return withPlace(T, street(T, Li, w, max), Li, w, 1, MAIN); };
  // the facts as the fold-over sets them: an Epilogue numeral with its Hanken caps label in the main color, one to a row
  const parts = D => { const L = D.listing, n = v => Number(v).toLocaleString('en-US'), out = [];
    if(L.beds) out.push([String(L.beds), L.beds == 1 ? 'Bedroom' : 'Bedrooms']);
    if(L.baths){ const bt = window.BD && BD.bathsText ? BD.bathsText(L) : {main: `${L.baths} Full Baths`}; [bt.main, bt.half].filter(Boolean).forEach(t => { const m = /^([\d.,½]+)\s+(.*)$/.exec(String(t)); if(m) out.push([m[1], m[2]]); }); }
    if(L.sqft) out.push([n(L.sqft), 'Sq Ft']);
    const yr = L.yearBuilt || L.year; if(yr) out.push([String(yr), 'Built']);
    const lot = (OHL.factSix(L).find(([ic]) => ic === 'lot') || [])[1], lm = lot && /^([\d.,]+)\s+(.*)$/.exec(lot); if(lm) out.push([lm[1], lm[2]]);
    if(L.stories) out.push([String(L.stories), L.stories == 1 ? 'Story' : 'Stories']);
    return out; };
  const factRows = (T, list, w, k, cols, top) => { cols = cols || 1; if(!list.length) return null;
    const g = r2(10*T.f), cw = (w - (cols - 1)*g)/cols;
    for(let ns = r2(T.FB*1.5*Math.max(k, .8)); ns >= T.FB - .01; ns -= .5){ const ls = Math.max(T.FS, r2(ns*.5)), gp = ls*.5;
      if(list.some(([a, b]) => T.tw(a, F.num(ns)) + gp + T.tw(b, F.caps(ls)) > cw - 1)) continue;
      const rh = ns*1.36, rows = Math.ceil(list.length/cols);
      return {h: rows*rh, n: list.length, wide: cols > 1 ? w : Math.max(...list.map(([a, b]) => T.tw(a, F.num(ns)) + gp + T.tw(b, F.caps(ls)))), html: (x, y) => [...Array(rows - (top ? 0 : 1))].map((_, r) => hair(x, y + (r + (top ? 0 : 1))*rh - .5, w)).join('') + list.map(([a, b], i) => `<div class="res-row" data-slot="facts.${i}" data-lines="1" style="left:${x + (i % cols)*(cw + g)}pt;top:${y + Math.floor(i/cols)*rh}pt;width:${cw}pt;height:${rh}pt;font:600 ${ns}pt/${rh}pt ${EP};color:${INK}"><span>${esc(a)}</span><span data-small="1" style="${F.caps(ls)};color:${MAIN};margin-left:${gp}pt">${esc(b)}</span></div>`).join('')}; }
    return null; };
  const factText = (T, D, w, k) => { const six = OHL.factSix(D.listing).filter(([ic]) => ic !== 'stories').map(([ic, t]) => ic === 'bed' ? t.replace('bedroom', 'bed') : ic === 'area' ? t.replace(' square feet', ' sq ft') : ic === 'cal' ? t.replace('Built in', 'Built') : t);
    const face = z => `font:700 ${z}pt ${HK}`, J = l => l.join('  ·  ');
    // whole facts to a line (a dot only between two facts on one line), two lines before three, the shortest line as long as it can be
    const cutsOf = n => { const out = []; for(let a = 1; a < n; a++){ out.push([a]); for(let c = a + 1; c < n; c++) out.push([a, c]); } return out.sort((p, q) => p.length - q.length); };
    for(const n of [Math.min(six.length, 4)]){ const list = six.slice(0, n);
      for(let z = r2(T.FB*1.4); z >= T.FB - .01; z -= .5){ let best = null;
        for(const ct of cutsOf(n)){ const ls = [0].concat(ct).map((a, q, arr) => list.slice(a, q + 1 < arr.length ? arr[q + 1] : n)), ws = ls.map(l => T.tw(J(l), face(z))); if(Math.max(...ws) > w) continue;
          const sc = -ls.length*1000 + Math.min(...ws); if(!best || sc > best.sc) best = {ls, sc, wide: Math.max(...ws), lo: Math.min(...ws)}; }
        if(!best || (best.ls.length > 2 && z > T.FB + .01)) continue; const m = best.ls.length;
        return {h: m*z*1.36 + z*.15, n, wide: best.wide, lo: best.lo, html: (x, y) => txt('facts', '', x, y, w, z, 1.36, face, INK, {n: m, html: best.ls.map(l => esc(J(l))).join('<br>'), css: 'white-space:nowrap'})}; } }
    return null; };
  // the highlights on ruled rows: a short ink dash, a hairline over every row (the postcard front's list); cols 2: two columns across a wide measure
  const tagList = D => { if(!(window.FXS && FXS.tagFacts)) return []; let t = [];
    try { t = FXS.tagFacts(D).tags || []; } catch(e){ t = []; }
    t = t.filter(x => x && !SocialSet.CONDITION.test(x)).filter((x, i, a) => !a.slice(0, i).some(u => window.SW && SW.sameFact ? SW.sameFact(x, u) : x === u));
    const rank = x => /\b(19|20)\d\d\b/.test(x) ? 0 : /^new\b|replaced|updated|remodel|renovat|added\b/i.test(x) ? 1 : 2;
    return t.map((x, i) => [rank(x), i, x]).sort((p, q) => p[0] - q[0] || p[1] - q[1]).map(x => x[2]); };
  const bullets = (T, list, w, k, rows, cols) => { cols = cols || 1; if(rows < 1) return null;
    const g = r2(12*T.f), fs0 = r2(Math.max(T.FB, T.FB*1.06*Math.min(k, 1.35)));
    for(let fs = fs0; fs >= T.FB - .01; fs -= .5){ const dot = r2(fs*.8), gp = fs*.6, iw = t => T.tw(t, F.hl(fs)) + dot + gp + 1;
      const fit = list.filter(t => iw(t) <= (cols > 1 ? w*.6 : w - 1)).slice(0, rows*cols); if(fit.length < rows*cols){ if(fs > T.FB + .01) continue; if(cols > 1 || fit.length < 2) return null; }
      const cws = [...Array(cols)].map((_, j) => Math.max(0, ...fit.filter((_, i) => i % cols === j).map(iw))), sum = cws.reduce((p, q) => p + q, 0);
      if(sum + (cols - 1)*g > w){ if(fs > T.FB + .01) continue; return null; }
      const gap = cols > 1 ? (w - sum)/(cols - 1) : 0, xs = cws.map((_, j) => cws.slice(0, j).reduce((p, q) => p + q + gap, 0));
      const rh = fs*1.9, nr = Math.ceil(fit.length/cols);
      return {h: nr*rh, n: fit.length, gap, html: (x, y, noTop) => [...Array(nr)].map((_, r) => r || !noTop ? hair(x, y + r*rh - .5, w) : '').join('') + (gap > 44*T.f ? cws.slice(0, -1).map((_, j) => vhair(x + xs[j] + cws[j] + gap/2, y + rh*.18, nr*rh - rh*.36)).join('') : '') + fit.map((t, i) => `<div class="res-bul" style="left:${x + xs[i % cols]}pt;top:${y + Math.floor(i/cols)*rh}pt;width:${cols > 1 ? cws[i % cols] + 1 : w}pt;height:${rh}pt"><i style="width:${dot}pt;height:${T.RW}pt;margin-right:${gp}pt"></i><span data-slot="hl.${i}" data-lines="1" style="${F.hl(fs)};line-height:${rh}pt;color:${INK}">${esc(t)}</span></div>`).join('')}; }
    return null; };

  // ---------- Just Sold: the note in the white card with the thin ink line ----------
  // the note's wordings: the writer's sentences in order from the first, each in its short or long form
  const notePool = D => { if(D._reNotes) return D._reNotes;
    const N = (((((D.sw || {}).pc || {}).js || {}).front || {}).note || {}), S = [].concat(N.s || []).map(x => [].concat(x).map(String).filter(t => !SocialSet.CONDITION.test(t))).filter(a => a.length);
    const out = [], sh = a => a[0], lg = a => a[a.length - 1], n = Math.min(S.length, 6);
    for(let mask = 3; mask < (1 << n); mask += 2){ const run = S.filter((_, i) => i < n && (mask & (1 << i))); out.push(run.map(sh).join(' '), run.map(lg).join(' ')); if(run.length > 1) out.push(run.map((a, i) => i === 0 ? lg(a) : sh(a)).join(' ')); }
    out.push(SocialSet.SOLD_POST);
    return (D._reNotes = out.filter((t, i, a) => a.indexOf(t) === i)); };
  // the fullest wording that sets in maxN lines or fewer at width w: every line 80%+ and the last 90%+ of the measure (owner 11/8),
  // the measure narrowed a little or the type raised up to 12% to get there
  const pickNote = (T, D, w, s0, maxN, grow) => { const list = notePool(D); let best = null; T.pn = T.pn || {}; const key = [Math.round(w*2), s0, maxN, grow ? 1 : 0].join('|'); if(key in T.pn) return T.pn[key];
    for(const m of (grow ? [1, .96, .92] : [1, .94, .88, .82])) for(const s of [s0, r2(s0*1.06), r2(s0*1.12)].concat(grow ? [r2(s0*1.2), r2(s0*1.3), r2(s0*1.4)] : [])) for(const t of list){ const ww = w*m, r = T.rows(t, F.body(s), ww, s*1.42); if(r.n > maxN) continue;
      if(r.n === 1 ? r.wide < .9*ww : (r.last < .9*ww || r.ws.slice(0, -1).some(x => x < .8*ww))) continue;
      const sc = r.n*100 + m*30 - (s - s0)*3 + t.length*.05 - (t === SocialSet.SOLD_POST ? 60 : 0); if(!best || sc > best.sc) best = {t, n: r.n, s, w: ww, sc, just: r.n > 1 && r.ws.slice(0, -1).every(x => x >= .93*ww)}; }
    if(!best) return (T.pn[key] = null);
    T.pn[key] = best; best.h = best.n*best.s*1.42 + best.s*.15;
    best.html = (x, y) => txt('sold.note', best.t, x, y, best.w, best.s, 1.42, F.body, TEXT, {n: best.n, css: ''});
    return best; };
  const qBlock = (T, w, k) => { const s = T.one(Q, F.q, w, r2(T.FB*1.7*Math.min(Math.max(k, 1), 1.3)), T.FB); if(s) return {h: s*1.25, html: (x, y) => txt('sold.q', Q, x, y, w, s, 1.25, F.q, INK)};
    const s2 = T.one('Thinking about', F.q, w, T.FB*1.35, T.FB); if(!s2) return null;
    return {h: s2*2.4, html: (x, y) => txt('sold.q', 'Thinking about', x, y, w, s2, 1.2, F.q, INK) + txt('sold.q2', 'selling?', x, y + s2*1.2, w, s2, 1.2, F.q, INK)}; };
  // the card: the question in Epilogue over the agent's note, the same room above and below
  const noteCard = (T, D, w, k, nl, sk, cp0) => { const cp = cp0 || r2(10*T.f), iw = w - 2*cp - 2*T.RW, q = qBlock(T, iw, k); if(!q) return null;
    const s0 = r2(Math.max(T.FB*(sk || 1), T.FB*1.02*Math.min(k, 1.3))), nt = pickNote(T, D, iw, s0, nl, true) || pickNote(T, D, iw, s0, nl); if(!nt) return null;
    const gq = r2(4*T.f), hh = 2*T.RW + 2*cp + q.h + gq + nt.h - nt.s*.15;
    return {h: hh, nt, html: (x, y, hF) => { const hb = hF || hh, o = (hb - hh)/2;   // hF: the card stands that tall, the words centered in it
      return rect(x, y, w, hb, `background:${CARD};border:${T.RW}pt solid ${INK};box-sizing:border-box`) + q.html(x + T.RW + cp, y + o + T.RW + cp - q.h*.06) + nt.html(x + T.RW + cp, y + o + T.RW + cp + q.h + gq); }}; };

  // ---------- the agent: the name in Epilogue over the number in the main color, REALTOR(R), the square headshot, the one logo ----------
  const agent = (D, T, w, k, tone, mode) => {
    const A = D.agent || {}, hsOn = OHL.cardMode(D) === 'headshot' && !!A.headshot, nar = A.nar || /realtor/i.test(A.designation || ''), onB = tone === 'band', gap = r2(9*T.f);
    const cN = onB ? ONB : INK, cP = onB ? ONB : MAIN, cT = onB ? ONB : TEXT, kk = Math.max(.75, Math.min(k, 1.35));
    const logo = (x, y, lw, lh, c) => `<div class="abs res-logo${c ? ' c' : ''}" style="left:${x}pt;top:${y}pt;width:${lw}pt;height:${lh}pt;color:${cN}">${OHL.logo(D, onB ? 'dark' : 'light', '')}</div>`;
    // the lines in a measure cw: the name, the number, REALTOR(R) beside the number, else beside the name, else on its own line
    const lines = cw => { const ps = T.one(A.phone || '', F.phone, cw, T.FB*1.18*kk, T.FB), ns = T.one(A.name || '', F.name, cw, T.FB*1.5*kk, T.FB*1.1), ds = r2(Math.max(T.FS, T.FS*Math.min(kk, 1.15))); if(!ps || !ns) return null;
      const nW = T.tw(A.name || '', F.name(ns)), pW = T.tw(A.phone || '', F.phone(ps)), dW = nar ? T.tw('REALTOR®', F.caps(ds)) : 0; if(dW > cw) return null;
      const at = !nar ? '' : pW + ps*.7 + dW <= cw ? 'phone' : nW + ns*.5 + dW <= cw ? 'name' : 'own';
      const th = ns*1.2 + (at === 'own' ? ds*1.35 : 0) + ps*1.3, wide = Math.max(nW + (at === 'name' ? ns*.5 + dW : 0), pW + (at === 'phone' ? ps*.7 + dW : 0), at === 'own' ? dW : 0);
      return {th, wide, ns, html: (x, y) => { const py = y + ns*1.2 + (at === 'own' ? ds*1.35 : 0);
        return txt('agent.name', A.name || '', x, y, nW + 2, ns, 1.2, F.name, cN) + txt('agent.phone', A.phone || '', x, py, pW + 2, ps, 1.3, F.phone, cP)
          + (at === 'phone' ? txt('agent.desig', 'REALTOR®', x + pW + ps*.7, py + ps*1.3*.79 - ds*1.3*.79, dW + 2, ds, 1.3, F.caps, cT, {small: 1})
            : at === 'name' ? txt('agent.desig', 'REALTOR®', x + nW + ns*.5, y + ns*1.2*.79 - ds*1.3*.79, dW + 2, ds, 1.3, F.caps, cT, {small: 1})
            : at === 'own' ? txt('agent.desig', 'REALTOR®', x, y + ns*1.2, dW + 2, ds, 1.3, F.caps, cT, {small: 1}) : ''); }}; };
    const hs = (x, y, hw, hh) => `<div class="abs res-hs" style="left:${x}pt;top:${y}pt;width:${hw}pt;height:${hh}pt"><img src="${esc(A.headshot)}" alt=""></div>`;
    let hsW0 = hsOn ? Math.round((T.FB*1.5*kk*1.2 + T.FB*1.18*kk*1.3)*.84) : 0, tx = hsOn ? hsW0 + gap : 0;
    if(hsOn && mode !== 'row' && !lines(w - tx)){ hsW0 = Math.round(hsW0*.8); tx = hsW0 + gap; }
    if(mode === 'row'){ const lmin = Math.max(34*T.f, w*.22), L = lines(w - tx - lmin - gap*1.5); if(!L) return null;
      const th = Math.max(L.th, hsOn ? hsW0*1.1 : 0), lw = Math.min(w - tx - L.wide - gap*1.5, th*4.4), lh = Math.min(th, Math.max(L.th*.92, lw/3.4));
      return {h: th, lw, html: (x, y) => (hsOn ? hs(x, y, hsW0, th) : '') + L.html(x + tx, y + (th - L.th)/2) + logo(x + w - lw, y + (th - lh)/2, lw, lh)}; }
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
  // maxN lines or fewer at width w, every line 80%+ and the last 90%+ of the measure (owner 11/8)
  const writeUp = (T, D, w, s0, maxN) => { T.wu = T.wu || {}; const key = [Math.round(w), s0, maxN].join('|'); if(key in T.wu) return T.wu[key];
    const pool = SocialSet.sentences(D, Ivory.facts(D.listing)).slice(0, 7), near = /\bmiles?\b/i; let best = null;
    for(let mask = 1; mask < (1 << pool.length); mask += 2){ const pk = pool.filter((_, i) => mask & (1 << i)); if(pk.length > 4) continue; const t = pk.join(' ');
      for(const m of [1, .96, .92]) for(const s of [s0, r2(s0*1.06), r2(s0*1.12)]){ const r = T.rows(t, F.body(s), w*m, s*1.42); if(r.n > maxN || r.n < 2) continue;
        if(r.last < .9*w*m || r.ws.slice(0, -1).some(x => x < .8*w*m)) continue;
        const sc = r.n*100 + (near.test(t) ? 80 : 0) + m*20 - (s - s0)*2 + t.length*.1; if(!best || sc > best.sc) best = {t, pk, n: r.n, s, w: w*m, sc, just: r.ws.slice(0, -1).every(x => x >= .93*w*m)}; } }
    if(best){ best.h = best.n*best.s*1.42 + best.s*.15;
      best.html = (x, y, W0) => txt('writeup', best.t, x + (W0 - best.w)/2, y, best.w, best.s, 1.42, F.body, TEXT, {n: best.n}); }
    return (T.wu[key] = best); };

  const RS = {};
  // the foot of a tall image: the card tint under a rule that runs from edge to edge, the agent row on it
  const footBand = (T, W, by, bandH, ag, pad, bp) => rect(0, by, W, bandH + 1, `background:${TINT}`) + rect(0, by, W, T.RW, `background:${INK}`) + ag.html(pad, by + T.RW + bp);

  // ================= post, pin, story, square: Just Listed =================
  // the house square across the head, bleeding off the top and both sides; a full-measure rule; the deck at the left, a column rule,
  // the street and the facts beside it; a full-measure rule; the writer's lines; the highlights as ruled rows; the agent on the tint.
  const tallListed = (D, L, W, H, shape) => {
    const T = kit(D, shape), {f, FE, FB, FS, RW} = T, X = heroKit(D, f), Li = D.listing, story = shape === 'story';
    const pad = r2(17*f), g = r2(8*f), gv = r2(10*f), w = W - 2*pad, BOT = story ? H - Math.max(96, r2(100*f)) : H, tags = tagList(D), P = parts(D);
    const same = (a, c) => window.SW && SW.sameFact ? SW.sameFact(a, c) : false;
    const build = (k, o) => {
      const ag = agent(D, T, w, k, 'paper', 'row'); if(!ag) return null;
      const bp = r2(9*f*Math.min(Math.max(k, .8), 1.25)), bandH = RW + ag.h + 2*bp;
      const wb = wordBlock(T, 'Listed', w*o.wk, FE*3.5*k, FE*1.5, {Li}); if(!wb) return null;
      const cw = w - wb.w - 2*gv, st0 = street(T, Li, cw, Math.min(wb.ss*.7, FE*2.1*Math.min(k, 1.5))); if(!st0) return null;
      const st = wb.join ? st0 : withPlace(T, st0, Li, cw, k, MAIN); if(!st) return null;
      let fr = null, fb = null; const nMin = Math.min(P.length, 4), lim = wb.h*o.lf - 2*RW - g - st.h - g*.7;
      for(const kr of [2, 1.7, 1.45, 1.2, 1, .8, .6]){ if((kr > k*1.25 && kr > 1) || T.FB*1.5*kr > wb.ss*.62) continue;
        for(const cols of [1, 2]) for(let n = Math.min(P.length, cols > 1 ? 6 : 5); n >= nMin && !fr; n--){ if(cols > 1 && n % 2) continue; const c = factRows(T, P.slice(0, n), cw, kr, cols); if(!c || c.h > lim) continue;
          if(cols > 1 || c.wide >= cw*.55) fr = c; else { fb = fb || c; break; } }
        if(fr) break; }
      fr = fr || fb; if(!fr) return null;
      const col = [[st, 0], [fr, g*.7]], colH = total(col), pairH = Math.max(wb.h, colH + g + 2*RW);
      let wu = null, bul = null;
      if(o.wl){ wu = writeUp(T, D, w, r2(Math.max(FB, FB*1.03*Math.min(k, 1.3))), o.wl); if(!wu) return null; }
      if(o.bul){ const tg = wu ? tags.filter(t => !wu.pk.some(x => same(t, x))) : tags, b3 = bullets(T, tg, w, k, o.bul, 3), b2 = bullets(T, tg, w, k, o.bul, 2); bul = b3 && (!b2 || b3.gap <= b2.gap) ? b3 : b2; if(!bul) return null; }
      const textH = g*1.4 + pairH + (wu ? g*1.2 + wu.h : 0) + (bul ? g*1.1 + bul.h : 0) + g*1.4;
      return {ag, bp, bandH, wb, cw, col, colH, pairH, bul, wu, textH, slack: Math.max(0, cw - Math.max(st.w || 0, st.wide || 0, fr.wide || cw)), room: BOT - textH - bandH};
    };
    const opts = shape === 'square' ? [{wl: 2, bul: 0}, {wl: 0, bul: 1}, {wl: 0, bul: 0}] : shape === 'post' ? [{wl: 3, bul: 1}, {wl: 3, bul: 0}, {wl: 2, bul: 1}, {wl: 2, bul: 0}] : [{wl: 3, bul: 2}, {wl: 3, bul: 1}, {wl: 2, bul: 1}, {wl: 3, bul: 0}, {wl: 2, bul: 0}];
    const KMAX = 2.4, KMIN = .7, need = Math.min(X.nat(W), X.min(W) + (story ? 1 : .6)*(X.nat(W) - X.min(W))), capH = Math.ceil(X.nat(W)*1.05);
    let pick = null;
    for(const o0 of opts) for(const lf of [1.08, 1.3]) for(const wk of [.62, .56, .5, .44, .38]){ const o = Object.assign({wk, lf}, o0);
      for(let k = KMAX; k >= KMIN - .001; k -= .1){ const B = build(k, o); if(!B || B.room < (k < KMIN + .05 ? X.min(W) : need)) continue;
        const sc = Math.min(k, 1.5)*.6 + (o.bul || 0)*.25 + (o.wl || 0)*.35 + B.wb.ss/FE*.45 + (B.wb.join ? .3 : 0) - (B.pairH - Math.min(B.wb.h, B.colH + g + 2*RW))/B.pairH*.8 - B.slack/w*4 - Math.max(0, B.room - capH)/H*8;
        if(!pick || sc > pick.sc) pick = {o, k, sc}; break; } }
    if(!pick) for(const o of [{wl: 0, bul: 0, wk: .5, lf: 1.4}, {wl: 0, bul: 0, wk: .44, lf: 1.8}, {wl: 0, bul: 0, wk: .36, lf: 2.2}]){ const B = build(KMIN, o); if(B){ pick = {o, k: KMIN}; break; } }
    if(!pick){ T.done(); return CSS; }
    const B = build(pick.k, pick.o);
    // the house: as tall as the room allows while it stands whole; a room too short for it narrows the photo and a room stands beside it
    let room = B.room, pwF = W, ph;
    if(room < X.min(W)){ pwF = Math.floor(W*room/X.min(W)); ph = room; } else ph = X.tallest(W, Math.min(room, capH)) || Math.min(room, capH);
    const spare = Math.max(0, room - ph), e = spare/4, gp = r2(4*f), sideW = W - pwF - gp, side = sideW >= 44*f ? X.side() : null;
    let h = CSS + (side ? X.shot(side, 0, 0, sideW, ph) : '') + X.shot(X.id, side ? W - pwF : (W - pwF)/2, 0, pwF, ph), y = ph + g*1.4 + e;
    h += B.wb.html(pad, y, B.pairH) + rule(T, pad, y, w) + rule(T, pad, y + B.pairH - RW, w) + vrule(T, pad + B.wb.w + gv, y, B.pairH) + flow(B.col, pad + B.wb.w + 2*gv, y + RW + g*.5, B.pairH - 2*RW - g, g);
    y += B.pairH;
    if(B.wu){ y += g*1.2 + e; h += B.wu.html(pad, y, w); y += B.wu.h; }
    if(B.bul){ y += g*1.1 + e; h += B.bul.html(pad, y, !B.wu); y += B.bul.h; }
    h += footBand(T, W, BOT - B.bandH, B.bandH, B.ag, pad, B.bp);
    if(story) h += X.strip(0, BOT + gp, W, H - BOT - gp, 3);
    T.done();
    return h;
  };

  // ================= post, pin, story, square: Just Sold =================
  // JUST SOLD on one line across the whole measure between two rules; the house as a square picture on the margins under it; the
  // street with the place flush right; the note in the white card; the agent on the tint. A story opens on the house off the head
  // (no words in its top 250 px), the line under it.
  const tallSold = (D, L, W, H, shape) => {
    const T = kit(D, shape), {f, FE, FB, FS, RW} = T, X = heroKit(D, f), Li = D.listing, story = shape === 'story';
    const pad = r2(17*f), g = r2(8*f), w = W - 2*pad, BOT = story ? H - Math.max(96, r2(100*f)) : H, pw = story ? W : w, x0 = story ? 0 : pad;
    const dk = lineDeck(T, 'Just Sold', w, 999, FE*1.5);
    const build = (k, o) => {
      const ag = agent(D, T, w, k, 'paper', 'row'); if(!ag || !dk) return null;
      const bp = r2(9*f*Math.min(Math.max(k, .8), 1.25)), bandH = RW + ag.h + 2*bp;
      const sl = splitLine(T, Li, w, Math.min(FE*2.1, FE*1.45*Math.max(k, 1))); if(!sl) return null;
      const cd = noteCard(T, D, w, Math.min(k, 1.5), o.nl, story || shape === 'pin' ? 1.3 : 1); if(!cd || (cd.nt.n < 2 && o.nl > 1)) return null;
      return {ag, bp, bandH, sl, cd, room: BOT - ((story ? 0 : pad) + dk.h + g*1.2 + g*1.1 + sl.h + g*1.1 + cd.h + g*1.5 + bandH)};
    };
    const KMAX = 2.4, KMIN = .7, need = Math.min(X.nat(pw), X.min(pw) + (story ? 1 : .6)*(X.nat(pw) - X.min(pw))), capH = Math.ceil(X.nat(pw)*1.05);
    let pick = null;
    for(const nl of [4, 3, 2, 1]) for(let k = KMAX; k >= KMIN - .001; k -= .1){ const B = build(k, {nl}); if(!B || B.room < (k < KMIN + .05 ? X.min(pw) : need)) continue;
      const sc = Math.min(k, 1.5)*.6 + nl*.3 - Math.max(0, B.room - capH)/H*8; if(!pick || sc > pick.sc) pick = {o: {nl}, k, sc}; break; }
    if(!pick) for(const nl of [2, 1]){ const B = build(KMIN, {nl}); if(B){ pick = {o: {nl}, k: KMIN}; break; } }
    if(!pick){ T.done(); return CSS; }
    const B = build(pick.k, pick.o);
    let room = B.room, pwF = pw, ph;
    if(room < X.min(pw)){ pwF = Math.floor(pw*room/X.min(pw)); ph = X.tallest(pwF, room) || room; } else ph = X.tallest(pw, Math.min(room, capH)) || Math.min(room, X.nat(pw));
    const spare = Math.max(0, room - ph), e = spare/4, gp = r2(4*f), sideW = pw - pwF - gp, side = sideW >= 44*f ? X.side() : null;
    const shots = y => (side ? X.shot(side, x0 + pwF + gp, y, sideW, ph) : '') + X.shot(X.id, side ? x0 : x0 + (pw - pwF)/2, y, pwF, ph);
    let h = CSS, y;
    if(story){ h += shots(0); y = ph + g*1.2 + e; h += dk.html(pad, y); y += dk.h; }
    else { y = pad; h += dk.html(pad, y); y += dk.h + g*1.2 + e; h += shots(y); y += ph; }
    y += g*1.1 + e; h += B.sl.html(pad, y); y += B.sl.h + g*1.1 + e; h += B.cd.html(pad, y);
    h += footBand(T, W, BOT - B.bandH, B.bandH, B.ag, pad, B.bp);
    if(story) h += X.strip(0, BOT + gp, W, H - BOT - gp, 3);
    T.done();
    return h;
  };

  // ================= wide (X) and Google Business Profile =================
  // Just Listed (the postcard front's side arrangement): the house square at the right, bleeding off the top and the right edge,
  // the street under it as its caption; on the paper beside it the deck with its join across the column, the facts one to a row
  // with hairlines between them, a rule, the agent. Just Sold where the row arrangement below finds no fit: the house as a square picture on the left margin with the street
  // and the place under it; beside it the deck, the note in the white card, a rule, the agent (on X the agent runs along the foot
  // on the tint, on both moments).
  const card = (D, L, W, H, shape) => {
    const T = kit(D, shape), {f, FE, FB, FS, RW} = T, X = heroKit(D, f), Li = D.listing, sold = D.piece.moment === 'js', b = sold ? 'Sold' : 'Listed';
    const pad = r2(Math.min(17*f, W*(shape === 'wide' ? .035 : .045))), pv = r2(Math.min(15*f, H*(shape === 'wide' ? .026 : .04))), g = r2(Math.min(8*f, H*.03)), gC = r2(Math.min(15*f, W*.035)), P = sold ? [] : parts(D);
    const agB = shape === 'wide' ? agent(D, T, W - 2*pad, .76, 'paper', 'row') : null, bp = r2(7*f*.5), bandH = agB ? agB.h + 2*bp + RW : 0;
    const room = H - bandH - 2*pv, hole = .0295*W*H, rl = cw => ({h: RW, html: (x, y) => rule(T, x, y, cw)});
    const search = strict => { let pick = null; const take = c => { if(!pick || c.sc > pick.sc) pick = c; };
      for(let fr = .64; fr >= (sold ? .36 : strict ? .5 : .46); fr -= (shape === 'wide' && !sold ? .01 : .02)){
        const PX = Math.round(W*(1 - fr)), fw = W - PX, PW = Math.round(W*fr) - pad, cx = sold ? pad + PW + gC*1.3 : pad, cw = sold ? W - pad - cx : PX - pad - gC; if(cw < 70*f) continue;
        const uw = sold ? PW : fw - gC*.5 - pad, pw = sold ? PW : fw;   // the caption's width; the photo's width
        // the caption: the street large where the photo keeps its height, at the reading floor where the house needs the room; the
        // place under it unless the deck's join carries it
        const capOf = withP => { for(const sm of [1.5, 1.2, 1]){ const s0 = street(T, Li, uw, FE*sm), stU = !s0 ? null : withP ? withPlace(T, s0, Li, uw, 1, MAIN) : s0; if(!stU) return null;
            const capFix = g*(agB ? 1.1 : 1.5) + stU.h + (sold ? 0 : pv*.9), PH = X.tallest(pw, Math.min((sold ? room : H - bandH) - capFix, pw/1.04)); if(PH) return {stU, capFix, PH, slackU: (sold ? room : H - bandH) - PH - capFix, area: pw*PH/(W*H)}; } return null; };
        const caps = {}, capFor = j => { const key = j ? 'j' : 'p'; if(!(key in caps)) caps[key] = capOf(!j); return caps[key]; };
        const c0 = Math.min(6, H*(sold ? .27 : .2)/FE);
        for(const cap of (sold ? [6, c0, c0*.84, c0*.7, c0*.56, 0] : [c0, c0*.84, c0*.7, c0*.56, 0])){
          const wb = cap ? wordBlock(T, b, cw, FE*cap, FE, {span: cw, Li: sold ? null : Li}) : lineDeck(T, 'Just ' + b, cw, FE*2.6, FE); if(!wb || (cap && cap < (sold ? 6 : c0) && wb.ss < FE*cap - .6)) continue;
          const C = capFor(!!wb.join); if(!C) continue;
          const pen = (cap ? 0 : 150) + ((wb.gapJ + gC)*wb.R > hole || (wb.gapB + gC)*wb.R > hole ? 200 : 0) + wb.gapB*3 + wb.gapJ*.6;
          for(const k of [1.35, 1.15, 1, .8]) for(const am of ['stack', 'row']) for(const ru of [1, 0]){
            if(agB && (am !== 'stack' || ru)) continue;
            const ag = agB ? none : agent(D, T, cw, k, 'paper', am); if(!ag) continue;
            const foot = agB ? [] : ru ? [[rl(cw), g*1.1], [ag, g*1.1]] : [[ag, g*1.05]];
            let best = null;
            if(!sold){
              for(let n = Math.min(P.length, 5); n >= Math.min(P.length, 4) && !best; n--) for(const kr of [1.3, 1.1, .9, .67]){ if(T.FB*1.5*kr > wb.ss*.7) continue;
                for(const cols of [1, 2]){ if(best || (cols > 1 && n % 2)) continue; const fc = factRows(T, P.slice(0, n), cw, kr, cols, false); if(!fc) continue;
                  const blocks = [[wb, 0], [fc, g*.6]].concat(foot), tot = total(blocks); if(tot > room) continue;
                  best = {blocks, tot, sc: 40 + n*30 + kr*20 - (cols > 1 ? 6 : Math.min(45, Math.max(0, cw - fc.wide - 16*f)))}; }
                if(best) break; }
              // the column cannot hold four rows: the same facts as lines of words
              if(!best){ const ft = factText(T, D, cw, k); if(ft){ const blocks = [[wb, 0], [ft, g*1.1]].concat(foot), tot = total(blocks); if(tot <= room) best = {blocks, tot, sc: ft.n*30 - Math.min(60, Math.max(0, cw - ft.lo - 30*f)*.6)}; } }
            } else {
              for(let nl = 7; nl >= 1; nl--){ const cd = noteCard(T, D, cw, k, nl, 1, r2(Math.min(10*f, H*.03))); if(!cd || (strict && cd.nt.n < 2)) break;
                const blocks = [[wb, 0], [cd, g*1.05]].concat(foot), tot = total(blocks); if(tot > room) continue;
                best = {blocks, tot, sc: Math.min(cd.nt.n, 5)*16 + Math.min(cd.nt.t.length, 220)*.1 - (cd.nt.t === SocialSet.SOLD_POST ? 80 : 0)}; break; }
            }
            if(!best) continue;
            const left = room - best.tot;
            take({k, C, wb, blocks: best.blocks, left, PX, fw, PW, cx, cw,
              sc: best.sc + k*25 + wb.ss/FE*14 + C.area*(sold ? 260 : 420) + (wb.join ? 12 : 0) - left*(sold ? 3 : 1.5) - C.slackU*3 - pen - (am === 'row' ? (!sold && ag.lw < 58*f ? 60 : 0) : 8) - (ru ? 0 : 5)});
          }
        }
      }
      return pick; };
    const pick = search(true) || search(false);
    if(!pick){ T.done(); return null; }
    let h = CSS; const C = pick.C;
    if(agB) h += footBand(T, W, H - bandH, bandH, agB, pad, bp);
    if(!sold){
      const y0 = C.PH + g*1.5 + Math.max(0, C.slackU)*.45;
      h += X.shot(X.id, pick.PX, 0, pick.fw, C.PH) + C.stU.html(pick.PX + gC*.5, y0) + flow(pick.blocks, pick.cx, pv, room, g*.9);
    } else {
      const cg = g*(agB ? 1.1 : 1.5), tot = C.PH + cg + C.stU.h, y0 = pv + (room - tot)/2;
      h += X.shot(X.id, pad, y0, pick.PW, C.PH) + C.stU.html(pad, y0 + C.PH + cg) + flow(pick.blocks, pick.cx, pv, room, g*.9);
    }
    T.done();
    return h;
  };
  // ================= wide (X) and Google Business Profile: Just Sold (the Just Sold postcard front, turned to the shape) =================
  // one deck row across the whole measure between two rules: JUST SOLD, a column rule, the street over the place; under it the house
  // as a square picture on the left margin and the note in the white card beside it, as tall as the picture; the agent along the
  // foot on the tint.
  const wideSold = (D, L, W, H, shape) => {
    const T = kit(D, shape), {f, FE, RW} = T, X = heroKit(D, f), Li = D.listing, wide = shape === 'wide';
    const pad = r2(Math.min(17*f, W*(wide ? .035 : .045))), pv = r2(Math.min(15*f, H*(wide ? .026 : .04))), g = r2(Math.min(8*f, H*.03)), gv = r2(Math.min(10*f, W*.025)), gC = r2(Math.min(12*f, W*.03)), w = W - 2*pad;
    const ag = agent(D, T, w, wide ? .76 : .9, 'paper', 'row'); if(!ag){ T.done(); return null; }
    const bp = r2(wide ? 3.5*f : 6*f), bandH = ag.h + 2*bp + RW;
    let head = null;
    for(let z = FE*3.2; z >= FE*1.2 - .01; z -= 1){ const wl = lineWord(T, 'Just Sold', w*.6, z, FE*1.2); if(!wl) continue;
      const cw = w - wl.w - 2*gv, s0 = street(T, Li, cw, Math.max(FE, wl.ss*.72)), st = s0 && withPlace(T, s0, Li, cw, s0.s/FE, MAIN, s0.w); if(!st) continue;
      const rh = Math.max(wl.R, st.h + g*1.2 + RW), sc = wl.ss*1.2 - Math.max(0, cw - st.w)*.6 - rh*.3; if(!head || sc > head.sc) head = {wl, st, cw, rh, sc}; }
    if(!head){ T.done(); return null; }
    const y0 = pv, yA = y0 + head.rh + RW + g*1.2, hA = H - bandH - g*1.2 - yA;
    let pick = null;
    for(let PW = Math.round(w*.62); PW >= w*.3; PW -= r2(7*f)){ if(!X.whole(PW, hA)) continue; const cx = pad + PW + gC, cw = W - pad - cx;
      for(const k of [1.35, 1.1, .9]) for(const nl of [6, 4, 3, 2, 1]){ const cd = noteCard(T, D, cw, k, nl, 1, r2(Math.min(10*f, H*.035))); if(!cd) break; if(cd.h > hA) continue;
        const sc = PW/w*60 + k*10 + Math.min(cd.nt.n, 5)*8 - (hA - cd.h)*.8 - (cd.nt.t === SocialSet.SOLD_POST ? 120 : 0); if(!pick || sc > pick.sc) pick = {PW, cx, cw, cd, sc}; break; } }
    if(!pick){ T.done(); return null; }
    const h = CSS + rule(T, pad, y0, w) + head.wl.html(pad, y0 + RW, y0 + head.rh) + vrule(T, pad + head.wl.w + gv, y0, head.rh) + head.st.html(pad + head.wl.w + 2*gv, y0 + RW + (head.rh - RW - head.st.h)/2) + rule(T, pad, y0 + head.rh, w)
      + X.shot(X.id, pad, yA, pick.PW, hA) + pick.cd.html(pick.cx, yA, hA) + footBand(T, W, H - bandH, bandH, ag, pad, bp);
    T.done();
    return h;
  };
  RS.portrait = (D, L, W, H, shape) => D.piece.moment === 'js' ? tallSold(D, L, W, H, shape) : tallListed(D, L, W, H, shape);
  RS.landscape = (D, L, W, H, shape) => (D.piece.moment === 'js' && wideSold(D, L, W, H, shape)) || card(D, L, W, H, shape) || RS.portrait(D, L, W, H, shape);

  // ================= carousel photo slides: the room square off the head; under it one deck row between two full-measure rules:
  // JUST LISTED / JUST SOLD, a column rule, the street over the place =================
  RS.slide = (D, L, W, H) => {
    const T = kit(D, 'slide'), {f, FE, RW} = T, X = heroKit(D, f), pad = r2(17*f), g = r2(8*f), gv = r2(10*f), w = W - 2*pad, Li = D.listing, t = D.piece.moment === 'js' ? 'Just Sold' : 'Just Listed';
    let wl = null, st = null;
    for(let z = FE*2.4; z >= FE - .01 && !st; z -= 1){ wl = lineWord(T, t, w*.56, z, FE); if(!wl) break; const cw = w - wl.w - 2*gv, s0 = street(T, Li, cw, Math.max(FE, wl.ss*.7)); st = s0 ? withPlace(T, s0, Li, cw, 1, MAIN) : null; }
    let foot, draw;
    if(wl && st){ const rh = Math.max(wl.R, st.h + g*1.4 + RW); foot = g*1.6 + rh + RW + g*1.6;
      draw = y => rule(T, pad, y, w) + wl.html(pad, y + RW, y + rh) + vrule(T, pad + wl.w + gv, y, rh) + st.html(pad + wl.w + 2*gv, y + RW + (rh - RW - st.h)/2) + rule(T, pad, y + rh, w); }
    else { wl = lineWord(T, t, w, FE*2, FE); st = withPlace(T, street(T, Li, w, FE*1.3), Li, w, 1, MAIN) || none; foot = g*1.6 + wl.R + RW + g + st.h + g*1.4;
      draw = y => rule(T, pad, y, w) + wl.html(pad, y + RW, y + wl.R) + rule(T, pad, y + wl.R, w) + st.html(pad, y + wl.R + RW + g); }
    const ph = H - foot, h = CSS + X.shot(D.piece.photo, 0, 0, W, ph) + draw(ph + g*1.6);
    T.done();
    return h;
  };
  window.RESocial = RS;
})();

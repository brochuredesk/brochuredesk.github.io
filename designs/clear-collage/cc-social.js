/* templates/clear-collage/cc-social.js: Clear Collage's own Just Listed and Just Sold social images (owner 11/18/2026: every
   follow-on piece matches its set's main pieces; owner 12/1/2026: build the missing socials in each set's design language). Plugs into
   templates/_shared/socialset.js (fonts, data, the checks) and replaces its three layouts for this set only; nothing shared changes.

   Read off the approved Clear Collage pieces (postcard.html, flyer.html, foldover.html / cc-pages.js, cc-tokens.css, cc-marks.css):
     - THE WINDOW (CCT.frame, every piece): a clear white sheet inside a solid frame of the agent's main color; here the page is the
       frame and the sheet sits inside it
     - THE BAR (CCT.bar, the flyer's bar and the postcards' bars): one bar of the main color run frame to frame, white Fraunces at
       the left and Outfit at the right. Across the foot of the tall images it carries who to call, reversed, with the knockout logo
       (the Just Listed postcard front's foot bar, the postcard backs' contact row); under the house on the Google post it carries the
       street in white Fraunces and the city line in the accent's tracked caps; on the carousel slides "Just Listed" / "Just Sold" in
       white Fraunces at the left and the street in tracked Outfit caps at the right
     - Just Sold, its own card (the Just Sold postcard front): the bar across the HEAD with "Just Sold" in white Fraunces and the
       street in tracked white Outfit caps under it; the house pane; "Thinking about selling?" in Fraunces in the main color; the
       agent's note on the pale panel (.pc-wbox, the main color a whisper on the white), centered in it
     - photos as square-cornered panes that run to the frame, rooms beside or under the house on the collage's narrow white gutter
       (the flyer's collage; the postcard fronts' house pane)
     - "Just" over "Listed" / "Sold" in Fraunces 600 in the main color, sentence case (the Just Listed postcard front)
     - the facts on the set's line icons, a Fraunces numeral and its tracked Outfit caps label, all in the main color (the Just Listed
       postcard back's mail column, CCT.barFacts); the highlights on the set's open circles (.bul:before in cc-marks.css; the print
       fronts number them, the socials carry no numbers); the place in tracked Outfit caps in the main color (.cc-place)
     - the agent: the name in Fraunces, the number in Outfit, REALTOR(R) in small tracked caps (the accent on the bar, the main color
       on the white), the square-cornered headshot where the agent shows one, the one logo (knockout on the bar, the paper logo on white)
   The street is never shortened or split (the set's print pieces set it whole).
   Rules carried: no price, no county, no broker address, no beds/baths/square feet on Just Sold and a seller note on every Just Sold
   image, the whole house in every frame (the house pane is never cropped in from the sides), every note and write-up line 80%+ and
   the last 90%+ of its measure, no photo or slide numbers, text at the phone floors of templates/_shared/readsize.js. */
(function(){
  const K = .375, SHOWN = {wide: 330, gbp: 360}, r2 = v => Math.round(v*2)/2, esc = s => Ivory.esc(s);
  const FR = "'Fraunces'", OU = "'Outfit'";
  const INK = '#161616', TEXT = '#2a2a2a', MAIN = 'var(--cc-main-ink)', ACC = 'var(--cc-main-ink)', RULE = 'rgba(0,0,0,.2)', BAND = 'var(--cc-main)', ONB = 'var(--cc-on-main)', GOLD = 'var(--cc-gold)', TINT = 'var(--cc-tint)';
  const Q = 'Thinking about selling?';
  const F = {
    word: s => `font:600 ${s}pt ${FR};letter-spacing:${(-s*.008).toFixed(2)}pt`,
    street: s => `font:600 ${s}pt ${FR};letter-spacing:${(-s*.015).toFixed(2)}pt`,
    eye: tr => s => `font:600 ${s}pt ${OU};text-transform:uppercase;letter-spacing:${(s*tr).toFixed(2)}pt`,
    caps: s => `font:600 ${s}pt ${OU};text-transform:uppercase;letter-spacing:${(s*.16).toFixed(2)}pt`,
    cap5: tr => s => `font:500 ${s}pt ${OU};text-transform:uppercase;letter-spacing:${(s*tr).toFixed(2)}pt`,
    num: s => `font:600 ${s}pt ${FR}`,
    body: s => `font:400 ${s}pt ${OU}`,
    name: s => `font:600 ${s}pt ${FR};letter-spacing:${(-s*.01).toFixed(2)}pt`,
    phone: s => `font:600 ${s}pt ${OU};letter-spacing:${(s*.04).toFixed(2)}pt`,
    q: s => `font:600 ${s}pt ${FR};letter-spacing:${(-s*.012).toFixed(2)}pt`,
  };
  const CSS = `<style>
    .ss .ccs-logo .logo{width:100%;height:100%;display:flex;align-items:center;justify-content:flex-end}
    .ss .ccs-logo.c .logo{justify-content:center}
    .ss .ccs-logo img{max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;display:block}
    .ss .ccs-logo .text{font:600 12pt/1.15 ${OU};text-align:right;color:inherit}
    .ss .ccs-hs{position:absolute;overflow:hidden}.ss .ccs-hs img{width:100%;height:100%;object-fit:cover;object-position:center 22%;display:block}
    .ss .ccs-w{position:absolute;white-space:nowrap}
    .ss .ccs-row{position:absolute;white-space:nowrap;overflow:hidden;display:flex;align-items:baseline}
    .ss .ccs-bul{position:absolute;white-space:nowrap;overflow:hidden;display:flex;align-items:center}
    .ss .ccs-bul i{border-radius:50%;border:1pt solid ${MAIN};background:transparent;box-sizing:border-box;flex:none;display:block}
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
  // Fraunces 600 capitals, measured on the page: the cap height and where the baseline falls in a line box as tall as the type (em)
  let MET = null;
  const met = () => { if(MET) return MET; const c = document.createElement('canvas').getContext('2d'); c.font = `600 200px ${FR}`;
    const p = document.createElement('div'); p.style.cssText = `position:absolute;left:-9999px;top:0;font:600 200px ${FR};line-height:200px;white-space:nowrap`;
    p.innerHTML = 'H<span style="display:inline-block;width:0;height:0"></span>'; document.body.appendChild(p);
    const base = (p.lastChild.getBoundingClientRect().bottom - p.getBoundingClientRect().top)/200; p.remove();
    MET = {cap: c.measureText('H').actualBoundingBoxAscent/200, base}; return MET; };
  const rect = (x, y, w, h, css) => `<div class="abs" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt;${css}"></div>`;
  const hair = (x, y, w) => rect(x, y, w, 1, `background:${RULE}`), vhair = (x, y, h) => rect(x, y, 1, h, `background:${RULE}`);
  const txt = (slot, t, x, y, w, s, lhK, face, color, o) => { o = o || {}; const n = o.n || 1;
    return `<div class="abs ${n > 1 ? 'wr' : 'nw'}" data-slot="${slot}" data-lines="${n}"${o.small ? ' data-small="1"' : ''} style="left:${x}pt;top:${y}pt;width:${w}pt;height:${n*s*lhK + (n > 1 ? s*.15 : 0)}pt;${face(s)};line-height:${s*lhK}pt;color:${color};text-align:${o.align || 'left'};${o.css || ''}">${o.html || esc(t)}</div>`; };
  const none = {h: 0, html: () => ''};

  // ---------- the house and the panes ----------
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
    // a photo as a square-cornered pane (the collage); the house centers in a frame taller than its shape
    X.pane = (pid, x, y, w, h) => { if(pid === id) X.focus(w, h); return OHL.photo(D, pid, `left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt`); };
    // up to n room photos, one of a kind
    X.rooms = n => { const all = window.OHEmail ? OHEmail.support(D, id, n + 6) : OHL.photos(D).filter(p => p !== id && !Ivory.fullHouse(D, p)), root = p => String((D.photos[p] || {}).tags || p).split(',')[0].trim().toLowerCase().replace(/[\s\d]+$/, '').replace(/b$/, ''), ids = [];
      all.forEach(p => { if(ids.length < n && !ids.some(q => root(q) === root(p))) ids.push(p); }); return ids; };
    // a row of room panes on the collage gutter (the foot of a story)
    X.strip = (x, y, w, h, n) => { const ids = X.rooms(n); if(!ids.length || h < 30) return ''; const g = r2(4.5*f), cw = (w - (ids.length - 1)*g)/ids.length;
      return ids.map((p, i) => X.pane(p, x + i*(cw + g), y, cw, h)).join(''); };
    return X;
  };

  // ---------- words ----------
  // "Just" in ink over "Listed" / "Sold" in the main color, set by its ink: the top of the capitals at y
  const wordBlock = (T, b, w, max, min) => { const ss = T.one(b, F.word, w - 1, max, min); if(!ss) return null;
    const m = met(), ww = Math.max(T.tw('Just', F.word(ss)), T.tw(b, F.word(ss))), step = ss*.97, h = step + m.cap*ss;
    const line = (slot, t, x, y, c) => `<div class="ccs-w" data-slot="${slot}" data-lines="1" style="left:${x - ss*.035}pt;top:${y - (m.base - m.cap)*ss}pt;width:${ww + ss*.12}pt;height:${ss}pt;${F.word(ss)};line-height:${ss}pt;color:${c}">${t}</div>`;
    return {ss, h, w: ww, html: (x, y) => line('moment', 'Just', x, y, MAIN) + line('moment.1', b, x, y + step, MAIN)}; };
  // both words on one line (the bars: white on the main color)
  const wordLine = (T, b, w, max, min, c) => { const t = 'Just ' + b, ss = T.one(t, F.word, w - 1, max, min); if(!ss) return null; const m = met(), ww = T.tw(t, F.word(ss));
    return {ss, h: m.cap*ss, w: ww, html: (x, y) => `<div class="ccs-w" data-slot="moment" data-lines="1" style="left:${x}pt;top:${y - (m.base - m.cap)*ss}pt;width:${ww + 2}pt;height:${ss}pt;${F.word(ss)};line-height:${ss}pt;color:${c || MAIN}">${t}</div>`}; };
  // the city line with its zip in tracked caps: the eyebrow over the word (accent, the postcard front's first line) or the line under
  // the street (the postcard back). fillTo: the tracking opened so the line runs that width.
  const placeLine = (T, Li, w, k, color, fillTo) => { const t = OHL.place(Li);
    for(const tr of [.28, .2, .13, .07]){ const s = T.one(t, F.eye(tr), w, T.FS*1.08*Math.min(Math.max(k, 1), fillTo ? 1.7 : 1.25), T.FS); if(!s) continue;
      let tr2 = tr; if(fillTo) for(let q = tr; q <= .5 && T.tw(t, F.eye(q)(s)) <= Math.min(w, fillTo); q += .01) tr2 = q;
      return {h: s*1.3, wide: T.tw(t, F.eye(tr2)(s)), html: (x, y) => txt('place', t, x, y, w, s, 1.3, F.eye(tr2), color, {small: 1})}; }
    return null; };
  const eyebrow = (T, D, w, k, fillTo) => placeLine(T, D.listing, w, k, ACC, fillTo) || none;
  // the street with the city line under it
  const withPlace = (T, st, Li, w, k, color, fillTo) => { const pl = st && placeLine(T, Li, w, k, color, fillTo); if(!pl) return null; const gp = 2*T.f;
    return {h: st.h + gp + pl.h, n: st.n, s: st.s, w: Math.max(st.w || 0, pl.wide), wide: Math.max(st.w || 0, pl.wide), html: (x, y, c) => st.html(x, y, c) + pl.html(x, y + st.h + gp)}; };
  // the street, never shortened and never split: one line, down to the floor size; a measure too narrow for that is not used
  const street = (T, Li, w, max) => { const t = Li.address, s = T.one(t, F.street, w, max, T.FE); if(!s) return null;
    const st = {t, s, n: 1, w: T.tw(t, F.street(s)), h: s*1.18};
    st.html = (x, y, color) => txt('address', st.t, x, y, w, st.s, 1.18, F.street, color || INK, {html: `<span>${esc(st.t)}</span>`});
    return st; };
  // the facts as the flyer sets them: a Fraunces numeral with its tracked caps label in the main color, one to a row
  const parts = D => { const L = D.listing, n = v => Number(v).toLocaleString('en-US'), out = [];
    if(L.beds) out.push([String(L.beds), L.beds == 1 ? 'Bedroom' : 'Bedrooms']);
    if(L.baths){ const bt = window.BD && BD.bathsText ? BD.bathsText(L) : {main: `${L.baths} Full Baths`}; [bt.main, bt.half].filter(Boolean).forEach(t => { const m = /^([\d.,½]+)\s+(.*)$/.exec(String(t)); if(m) out.push([m[1], m[2]]); }); }
    if(L.sqft) out.push([n(L.sqft), 'Sq Ft']);
    const yr = L.yearBuilt || L.year; if(yr) out.push([String(yr), 'Built']);
    const lot = (OHL.factSix(L).find(([ic]) => ic === 'lot') || [])[1], lm = lot && /^([\d.,]+)\s+(.*)$/.exec(lot); if(lm) out.push([lm[1], lm[2]]);
    if(L.stories) out.push([String(L.stories), L.stories == 1 ? 'Story' : 'Stories']);
    return out; };
  // the set's line icons (cc-pages.js CCT.icon), drawn in the main color
  const ICON = {
    bed: '<svg viewBox="0 0 24 24"><path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/></svg>',
    bath: '<svg viewBox="0 0 24 24"><path d="M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM6 12V5a2 2 0 0 1 4 0M7 19l-1 2M17 19l1 2"/></svg>',
    area: '<svg viewBox="0 0 24 24"><path d="M4 4h16v16H4zM4 9h5M15 4v5M9 20v-5M20 15h-5"/></svg>',
    cal: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="1.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    floors: '<svg viewBox="0 0 24 24"><path d="M3 20h18M6 20V10l6-6 6 6v10M6 15h12"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.4"/></svg>'};
  const icon = (b, z) => ICON[/bed/i.test(b) ? 'bed' : /bath/i.test(b) ? 'bath' : /built/i.test(b) ? 'cal' : /stor/i.test(b) ? 'floors' : /lot|acre/i.test(b) ? 'pin' : /sq|feet/i.test(b) ? 'area' : 'pin']
    .replace('<svg', `<svg style="width:${z}pt;height:${z}pt;stroke:currentColor;fill:none;stroke-width:1.5;flex:none;align-self:center;margin-right:${(z*.45).toFixed(1)}pt;color:${MAIN}"`);
  // the facts as the Just Listed postcard back sets them: the line icon, a Fraunces numeral and its tracked caps label, one to a row
  const factRows = (T, list, w, k, cols, top) => { cols = cols || 1; if(!list.length) return null;
    const g = r2(10*T.f), cw = (w - (cols - 1)*g)/cols;
    for(let ns = r2(T.FB*1.5*Math.max(k, .8)); ns >= T.FB - .01; ns -= .5){ const ls = Math.max(T.FS, r2(ns*.5)), gp = ls*.5, iz = r2(ns*.82), iw = iz*1.45;
      if(list.some(([a, b]) => iw + T.tw(a, F.num(ns)) + gp + T.tw(b, F.caps(ls)) > cw - 1)) continue;
      const rh = ns*1.36, rows = Math.ceil(list.length/cols);
      return {h: rows*rh, n: list.length, wide: cols > 1 ? w : Math.max(...list.map(([a, b]) => iw + T.tw(a, F.num(ns)) + gp + T.tw(b, F.caps(ls)))), html: (x, y) => [...Array(rows - (top ? 0 : 1))].map((_, r) => hair(x, y + (r + (top ? 0 : 1))*rh - .5, w)).join('') + list.map(([a, b], i) => `<div class="ccs-row" data-slot="facts.${i}" data-lines="1" style="left:${x + (i % cols)*(cw + g)}pt;top:${y + Math.floor(i/cols)*rh}pt;width:${cw}pt;height:${rh}pt;font:600 ${ns}pt/${rh}pt ${FR};color:${MAIN}">${icon(b, iz)}<span>${esc(a)}</span><span data-small="1" style="${F.caps(ls)};color:${MAIN};margin-left:${gp}pt">${esc(b)}</span></div>`).join('')}; }
    return null; };
  const factText = (T, D, w, k) => { const six = OHL.factSix(D.listing).filter(([ic]) => ic !== 'stories').map(([ic, t]) => ic === 'bed' ? t.replace('bedroom', 'bed') : ic === 'area' ? t.replace(' square feet', ' sq ft') : ic === 'cal' ? t.replace('Built in', 'Built') : t);
    const face = z => `font:600 ${z}pt ${OU}`, J = l => l.join('  ·  ');
    // whole facts to a line (a dot only between two facts on one line), two lines before three, the shortest line as long as it can be
    const cutsOf = n => { const out = []; for(let a = 1; a < n; a++){ out.push([a]); for(let c = a + 1; c < n; c++) out.push([a, c]); } return out.sort((p, q) => p.length - q.length); };
    for(const n of [Math.min(six.length, 4)]){ const list = six.slice(0, n);
      for(let z = r2(T.FB*1.4); z >= T.FB - .01; z -= .5){ let best = null;
        for(const ct of cutsOf(n)){ const ls = [0].concat(ct).map((a, q, arr) => list.slice(a, q + 1 < arr.length ? arr[q + 1] : n)), ws = ls.map(l => T.tw(J(l), face(z))); if(Math.max(...ws) > w) continue;
          const sc = -ls.length*1000 + Math.min(...ws); if(!best || sc > best.sc) best = {ls, sc, wide: Math.max(...ws), lo: Math.min(...ws)}; }
        if(!best || (best.ls.length > 2 && z > T.FB + .01)) continue; const m = best.ls.length;
        return {h: m*z*1.36 + z*.15, n, wide: best.wide, lo: best.lo, html: (x, y) => txt('facts', '', x, y, w, z, 1.36, face, MAIN, {n: m, html: best.ls.map(l => esc(J(l))).join('<br>'), css: 'white-space:nowrap'})}; } }
    return null; };
  // the highlights on round accent marks (the postcard front's list); cols 2: two columns across a wide measure
  const tagList = D => { if(!(window.FXS && FXS.tagFacts)) return []; let t = [];
    try { t = FXS.tagFacts(D).tags || []; } catch(e){ t = []; }
    t = t.filter(x => x && !SocialSet.CONDITION.test(x)).filter((x, i, a) => !a.slice(0, i).some(u => window.SW && SW.sameFact ? SW.sameFact(x, u) : x === u));
    const rank = x => /\b(19|20)\d\d\b/.test(x) ? 0 : /^new\b|replaced|updated|remodel|renovat|added\b/i.test(x) ? 1 : 2;
    return t.map((x, i) => [rank(x), i, x]).sort((p, q) => p[0] - q[0] || p[1] - q[1]).map(x => x[2]); };
  const bullets = (T, list, w, k, rows, cols) => { cols = cols || 1; if(rows < 1) return null;
    const g = r2(12*T.f), fs0 = r2(Math.max(T.FB, T.FB*1.06*Math.min(k, 1.35)));
    for(let fs = fs0; fs >= T.FB - .01; fs -= .5){ const dot = Math.max(5, fs*.46), gp = fs*.6, iw = t => T.tw(t, F.body(fs)) + dot + gp + 1;
      const fit = list.filter(t => iw(t) <= (cols > 1 ? w*.6 : w - 1)).slice(0, rows*cols); if(fit.length < rows*cols){ if(fs > T.FB + .01) continue; if(cols > 1 || fit.length < 2) return null; }
      const cws = [...Array(cols)].map((_, j) => Math.max(0, ...fit.filter((_, i) => i % cols === j).map(iw))), sum = cws.reduce((p, q) => p + q, 0);
      if(sum + (cols - 1)*g > w){ if(fs > T.FB + .01) continue; return null; }
      const gap = cols > 1 ? (w - sum)/(cols - 1) : 0, xs = cws.map((_, j) => cws.slice(0, j).reduce((p, q) => p + q + gap, 0));
      const rh = fs*1.62, nr = Math.ceil(fit.length/cols);
      return {h: nr*rh, n: fit.length, gap, html: (x, y) => (gap > 44*T.f ? cws.slice(0, -1).map((_, j) => vhair(x + xs[j] + cws[j] + gap/2, y + rh*.18, nr*rh - rh*.36)).join('') : '') + fit.map((t, i) => `<div class="ccs-bul" style="left:${x + xs[i % cols]}pt;top:${y + Math.floor(i/cols)*rh}pt;width:${cols > 1 ? cws[i % cols] + 1 : w}pt;height:${rh}pt"><i style="width:${dot}pt;height:${dot}pt;margin-right:${gp}pt"></i><span data-slot="hl.${i}" data-lines="1" style="${F.body(fs)};line-height:${rh}pt;color:${INK}">${esc(t)}</span></div>`).join('')}; }
    return null; };

  // ---------- Just Sold: the question and the agent's own note ----------
  // the seller question in Fraunces in the main color (the Just Sold postcard front), on one line; on two where the measure is narrow
  const ask = (T, w, k) => { const mx = T.FB*1.75*Math.min(Math.max(k, .9), 2), s1 = T.one(Q, F.q, w, mx, T.FB*1.15); if(s1) return {h: s1*1.25, html: (x, y) => txt('sold.q', Q, x, y, w, s1, 1.25, F.q, MAIN)};
    const s2 = T.one('Thinking about', F.q, w, mx, T.FB); if(!s2) return null;
    return {h: s2*2.4, html: (x, y) => txt('sold.q', 'Thinking about', x, y, w, s2, 1.2, F.q, MAIN) + txt('sold.q2', 'selling?', x, y + s2*1.2, w, s2, 1.2, F.q, MAIN)}; };
  // the note's wordings: the writer's sentences in order from the first, each in its short or long form
  const notePool = D => { if(D._ccNotes) return D._ccNotes;
    const N = (((((D.sw || {}).pc || {}).js || {}).front || {}).note || {}), S = [].concat(N.s || []).map(x => [].concat(x).map(String).filter(t => !SocialSet.CONDITION.test(t))).filter(a => a.length);
    const out = [], sh = a => a[0], lg = a => a[a.length - 1], n = Math.min(S.length, 6);
    for(let mask = 3; mask < (1 << n); mask += 2){ const run = S.filter((_, i) => i < n && (mask & (1 << i))); out.push(run.map(sh).join(' '), run.map(lg).join(' ')); if(run.length > 1) out.push(run.map((a, i) => i === 0 ? lg(a) : sh(a)).join(' ')); }
    out.push(SocialSet.SOLD_POST);
    return (D._ccNotes = out.filter((t, i, a) => a.indexOf(t) === i)); };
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

  // ---------- the agent: the name in Fraunces over the number, REALTOR(R), the square headshot, the one logo ----------
  // tone 'paper' (on the white sheet) or 'band' (reversed on the bar).
  // mode 'row': the headshot, the lines, the logo at the right end; 'stack': the headshot and the lines, the logo centered under them.
  // The headshot (where the agent shows one) and REALTOR(R) are on every image; an arrangement that cannot hold them is not used.
  const agent = (D, T, w, k, tone, mode) => {
    const A = D.agent || {}, hsOn = OHL.cardMode(D) === 'headshot' && !!A.headshot, nar = A.nar || /realtor/i.test(A.designation || ''), onB = tone === 'band', gap = r2(9*T.f);
    const cN = onB ? ONB : MAIN, cP = onB ? ONB : INK, cT = onB ? GOLD : MAIN, kk = Math.max(.75, Math.min(k, 1.35));
    const logo = (x, y, lw, lh, c) => `<div class="abs ccs-logo${c ? ' c' : ''}" style="left:${x}pt;top:${y}pt;width:${lw}pt;height:${lh}pt;color:${cN}">${OHL.logo(D, onB ? 'dark' : 'light', '')}</div>`;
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
    const hs = (x, y, hw, hh) => `<div class="abs ccs-hs" style="left:${x}pt;top:${y}pt;width:${hw}pt;height:${hh}pt;border-radius:0"><img src="${esc(A.headshot)}" alt=""></div>`;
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

  // the agent's note on the pale panel (the Just Sold postcard front's note box), centered in it
  const panelNote = (T, D, w, s0, maxN, grow) => { const np = r2(9*T.f), nt = pickNote(T, D, w - 2*np, s0, maxN, grow); if(!nt) return null;
    const h = nt.n*nt.s*1.42 + 2*np;
    return {n: nt.n, t: nt.t, s: nt.s, h, html: (x, y) => rect(x, y, w, h, `background:${TINT}`) + nt.html(x + (w - nt.w)/2, y + np)}; };
  // the bar's line (the flyer's date bar): the street in white Fraunces at the left, the city line in tracked Outfit caps at the right;
  // a measure that cannot hold both on one line, or a bar tall enough for two, sets the street over the city line. hh: the height to fill.
  const barLine = (T, Li, w, hh, cS, cP) => { cS = cS || ONB; cP = cP || GOLD; const a = Li.address, p = OHL.place(Li); let one = null, two = null;
    const s1 = T.one(a, F.street, w, Math.min(T.FE*2.4, hh/1.18), T.FE);
    if(s1) for(let s = s1; s >= T.FE - .01 && !one; s -= .5){ const aw = T.tw(a, F.street(s));
      for(const tr of [.22, .14, .08]){ const ps = T.one(p, F.eye(tr), w - aw - s*.9, Math.max(T.FS, r2(s*.5)), T.FS); if(!ps) continue; const pw = T.tw(p, F.eye(tr)(ps));
        one = {h: s*1.18, html: (x, y) => txt('address', a, x, y, aw + 2, s, 1.18, F.street, cS) + txt('place', p, x + w - pw - 1, y + (s*1.18 - ps*1.3)/2, pw + 2, ps, 1.3, F.eye(tr), cP, {small: 1})}; break; } }
    const st = street(T, Li, w, Math.min(T.FE*2.4, hh/1.18*.68)), tp = st && withPlace(T, st, Li, w, st.s/T.FE, cP, st.w);
    if(tp && (tp.h <= hh || !one)) two = {h: tp.h, html: (x, y) => tp.html(x, y, cS)};
    return !one ? two : !two ? one : two.h > one.h*1.25 ? two : one; };
  // under "Just Sold" on the head bar (the Just Sold postcard front): the street in tracked white Outfit caps, its tracking opened to
  // run the word's width, and the city line in the accent's small caps under it, opened to the same width
  const soldLine = (T, Li, w, fillTo) => { const a = Li.address;
    for(const tr of [.2, .14, .08]){ const s = T.one(a, F.cap5(tr), Math.min(w, fillTo || w), T.FE*1.9, T.FE) || T.one(a, F.cap5(tr), w, T.FE, T.FE); if(!s) continue;
      let tr2 = tr; for(let q = tr; q <= .36 && T.tw(a, F.cap5(q)(s)) <= Math.min(w, fillTo || 0); q += .01) tr2 = q;
      const aw = T.tw(a, F.cap5(tr2)(s)), pl = placeLine(T, Li, w, 1.7, GOLD, aw); if(!pl) continue;
      return {h: s*1.3 + pl.h, html: (x, y) => txt('address', a, x, y, aw + 2, s, 1.3, F.cap5(tr2), ONB) + pl.html(x, y + s*1.3)}; }
    return null; };
  // the clear white sheet inside the solid frame of the main color (the page itself is the frame)
  const sheet = (W, H, fr, inner) => inner == null ? null : `<div class="abs" style="left:${fr}pt;top:${fr}pt;width:${W - 2*fr}pt;height:${H - 2*fr}pt;background:#fff;overflow:hidden">${inner}</div>`;
  const frameOf = (D, shape) => r2((SHOWN[shape] ? 5.5 : 8)*D.piece.px[0]/(SHOWN[shape] || 393)*K*1.03);

  const CS = {};
  // ================= post, pin, story, square =================
  // Just Listed: the house as a pane at the head, to the frame, with rooms as panes beside it on the collage gutter where the words need
  // the height; on the white "Just / Listed" in Fraunces in the main color, a column hairline, the street, the city line and the facts on
  // their line icons beside it; the writer's lines; the highlights on open circles; the bar across the foot, frame to frame, with who to
  // call reversed on it. Just Sold: the bar across the head with "Just Sold" in white Fraunces and the street in tracked caps under it;
  // the house pane, rooms beside it where the words need the height; "Thinking about selling?" in Fraunces; the agent's note on the pale panel; the same foot bar. A story opens on the
  // house and closes on a row of room panes (no words in the top and bottom 250 px).
  const tall = (D, L, W, H, shape, fr) => {
    const T = kit(D, shape), {f, FE, FB, FS} = T, X = heroKit(D, f), Li = D.listing, sold = D.piece.moment === 'js', story = shape === 'story', b = sold ? 'Sold' : 'Listed';
    const pad = r2(15*f), g = r2(8*f), gv = r2(11*f), gt = r2(4.5*f), w = W - 2*pad, BOT = story ? H + fr - Math.max(96, r2(100*f)) : H, tags = sold ? [] : tagList(D), P = sold ? [] : parts(D);
    const same = (a, c) => window.SW && SW.sameFact ? SW.sameFact(a, c) : false, cl = (v, a, z) => Math.max(a, Math.min(z, v));
    const build = (k, o) => {
      const ag = agent(D, T, w, k, 'band', 'row'); if(!ag) return null;
      const bp = r2(10*f*cl(k, .8, 1.25)), bandH = ag.h + 2*bp;
      if(sold){
        const kn = Math.min(k, 1.5), wl = wordLine(T, b, w, FE*6, FE*2, ONB); if(!wl) return null;
        const sl = soldLine(T, Li, w, wl.w); if(!sl) return null;
        const hp = r2(11*f*cl(k, .8, 1.3)), headH = hp + wl.h + g*.9 + sl.h + hp*.8;
        const qh = ask(T, w, Math.max(kn, 1.15)*1.3); if(!qh) return null;
        const note = panelNote(T, D, w, r2(Math.max(FB*(story || shape === 'pin' ? 1.3 : 1), FB*1.02*kn)), o.nl); if(!note || (note.n < 2 && o.nl > 1)) return null;
        const textH = headH + g*1.3 + qh.h + g*.8 + note.h + g*1.4;
        return {ag, bp, bandH, wl, sl, hp, headH, qh, note, textH, wb: {ss: wl.ss}, colH: 1, leftH: 1, pairH: 1, stn: 1, slack: 0, room: BOT - textH - bandH};
      }
      const wb = wordBlock(T, b, w*(o.wk || .5), FE*3.5*k, FE*1.5); if(!wb) return null;
      const cw = w - wb.w - 2*gv; let st0, st, top = null;
      if(o.top){ const one = street(T, Li, w, FE*1.7*Math.min(k, 1.5)); top = one && barLine(T, Li, w, one.s*1.18, INK, ACC); if(!top || top.h > one.s*1.2) return null; st0 = {n: 1}; st = {h: 0, w: 0}; }
      else { st0 = street(T, Li, cw, Math.min(wb.ss*.62, FE*1.6*Math.min(k, 1.5))); if(!st0) return null;
        st = withPlace(T, st0, Li, cw, k, ACC); if(!st) return null; }
      let fr2 = null, fb = null, bul = null, wu = null; const nMin = Math.min(P.length, 4), lim = wb.h*(o.lf || 1.08) - (top ? 0 : st.h + g*.7);
      for(const kr of [2, 1.7, 1.45, 1.2, 1, .8, .6]){ if((kr > k*1.25 && kr > 1) || T.FB*1.5*kr > wb.ss*.62) continue;
        for(const cols of [1, 2]) for(let n = Math.min(P.length, cols > 1 ? 6 : 5); n >= nMin && !fr2; n--){ if(cols > 1 && n % 2) continue; const c = factRows(T, P.slice(0, n), cw, kr, cols); if(!c || c.h > lim) continue;
          if(cols > 1 || c.wide >= cw*.55) fr2 = c; else { fb = fb || c; break; } }
        if(fr2) break; }
      fr2 = fr2 || fb; if(!fr2) return null;
      const col = top ? [[fr2, 0]] : [[st, 0], [fr2, g*.7]];
      if(o.wl){ wu = writeUp(T, D, w, r2(Math.max(FB, FB*1.03*Math.min(k, 1.3))), o.wl); if(!wu) return null; }
      if(o.bul){ const tg = wu ? tags.filter(t => !wu.pk.some(x => same(t, x))) : tags, b3 = bullets(T, tg, w, k, o.bul, 3), b2 = bullets(T, tg, w, k, o.bul, 2); bul = b3 && (!b2 || b3.gap <= b2.gap) ? b3 : b2; if(!bul) return null; }
      const colH = total(col), leftH = wb.h, pairH = Math.max(leftH, colH);
      const textH = g*1.5 + (top ? top.h + g*1.1 : 0) + pairH + (wu ? g*1.3 + wu.h : 0) + (bul ? g*1.2 + bul.h : 0) + g*1.5;
      return {ag, bp, bandH, wb, cw, col, colH, leftH, pairH, bul, wu, top, textH, stn: st0.n, slack: Math.max(0, cw - Math.max(st.w || 0, ...col.slice(top ? 0 : 1).map(c => (c[0] && c[0].wide) || cw))), room: BOT - textH - bandH};
    };
    const opts = sold ? [4, 3, 2, 1].map(nl => ({nl})) : shape === 'square' ? [{wl: 2, bul: 0}, {wl: 0, bul: 1}, {wl: 0, bul: 0}] : shape === 'post' ? [{wl: 3, bul: 1}, {wl: 3, bul: 0}, {wl: 2, bul: 1}, {wl: 2, bul: 0}, {wl: 0, bul: 2}, {wl: 0, bul: 1}] : [{wl: 3, bul: 2}, {wl: 3, bul: 1}, {wl: 2, bul: 1}, {wl: 3, bul: 0}, {wl: 2, bul: 0}, {wl: 0, bul: 3}, {wl: 0, bul: 2}, {wl: 0, bul: 1}];
    // the collage: the house pane the full width, or four fifths or two thirds of it with rooms on the gutter beside it
    const wfs = story || !X.rooms(1).length ? [1] : [1, .8, .68], pwOf = wf => wf < 1 ? Math.round(W*wf) : W;
    const KMAX = 2.4, KMIN = .7;
    let pick = null;
    for(const wf of wfs){ const pw = pwOf(wf), need = Math.min(X.nat(pw), X.min(pw) + (story ? 1 : .6)*(X.nat(pw) - X.min(pw))), capH = Math.ceil(X.nat(pw)*1.05);
      for(const o0 of opts) for(const top of (sold ? [0] : [0, 1])) for(const lf of (sold ? [1] : [1.08, 1.4])) for(const wk of (sold ? [1] : [.62, .56, .5, .44, .38])){ const o = Object.assign({wk, lf, wf, top}, o0);
        for(let k = KMAX; k >= KMIN - .001; k -= .1){ const B = build(k, o); if(!B || B.room < (k < KMIN + .05 ? X.min(pw) : need)) continue;
          const sc = Math.min(k, 1.5)*.6 + (o.bul || 0)*.25 + (o.wl || 0)*.35 + (o.nl || 0)*.3 + B.wb.ss/FE*.45 - Math.abs(B.colH - B.leftH)/B.pairH*1.6 - B.slack/w*2 + (wf < 1 ? .35 - (1 - wf) : 0) - Math.max(0, B.room - capH)/H*8;
          if(!pick || sc > pick.sc) pick = {o, k, sc}; break; } } }
    // nothing leaves the house its room at these sizes: the smallest type, the fewest lines, and the pane takes what is left
    if(!pick) for(const o of (sold ? [{nl: 2}, {nl: 1}] : [{wl: 0, bul: 0, wk: .5, lf: 1.4}, {wl: 0, bul: 0, wk: .44, lf: 1.8}, {wl: 0, bul: 0, wk: .36, lf: 2.2}])){ const B = build(KMIN, o); if(B){ pick = {o, k: KMIN}; break; } }
    if(!pick){ T.done(); return CSS; }
    const B = build(pick.k, pick.o), pw = pwOf(pick.o.wf || 1), capH = Math.ceil(X.nat(pw)*1.05);
    // the pane: as tall as the room allows while the house stands whole; a room too short for it narrows the pane instead
    let room = B.room, pwF = pw, ph;
    if(room < X.min(pw)){ pwF = Math.floor(pw*room/X.min(pw)); ph = room; } else ph = Math.min(room, capH);
    const spare = Math.max(0, room - ph), sideW = W - pwF - gt, sides = sideW >= 44*f ? X.rooms(ph/sideW >= 1.15 ? 2 : 1) : [], hx = sides.length ? 0 : (W - pwF)/2;
    const rowH = spare >= gt + 40*f && X.rooms(sides.length + 2).length > sides.length + 1 ? Math.min(spare - gt, Math.round(W/3.2)) : 0, rowIds = rowH ? X.rooms(sides.length + 3).slice(sides.length) : [];
    const photos = y0 => (rowH ? rowIds.map((p, i) => { const cw = (W - (rowIds.length - 1)*gt)/rowIds.length; return X.pane(p, i*(cw + gt), y0 + ph + gt, cw, rowH); }).join('') : '') + X.pane(X.id, hx, y0, pwF, ph) + sides.map((p, i) => { const sh = (ph - (sides.length - 1)*gt)/sides.length; return X.pane(p, pwF + gt, y0 + i*(sh + gt), sideW, sh); }).join('');
    let h = CSS, y; const PHT = ph + (rowH ? rowH + gt : 0), sp2 = spare - (rowH ? rowH + gt : 0);
    if(!sold){ const e = sp2/5;
      h += photos(0); y = PHT + g*1.5 + e;
      if(B.top){ h += B.top.html(pad, y); y += B.top.h + g*1.1; }
      h += B.wb.html(pad, y + (B.pairH - B.leftH)/2) + vhair(pad + B.wb.w + gv, y + 2, B.pairH - 4) + flow(B.col, pad + B.wb.w + 2*gv, y, B.pairH, g);
      y += B.pairH;
      if(B.wu){ y += g*1.3 + e; h += B.wu.html(pad, y, w); y += B.wu.h; }
      if(B.bul){ y += g*1.2 + e; h += B.bul.html(pad, y); y += B.bul.h; }
    } else { const e = sp2/2, bar = y0 => rect(0, y0, W, B.headH, `background:${BAND}`) + B.wl.html(pad, y0 + B.hp) + B.sl.html(pad, y0 + B.hp + B.wl.h + g*.9);
      h += story ? photos(0) + bar(PHT) : bar(0) + photos(B.headH);
      y = B.headH + PHT + g*1.3 + e; h += B.qh.html(pad, y); y += B.qh.h + g*.8; h += B.note.html(pad, y); }
    const by = BOT - B.bandH;
    h += rect(0, by, W, B.bandH + (story ? 0 : 1), `background:${BAND}`) + B.ag.html(pad, by + B.bp);
    if(story) h += X.strip(0, BOT + gt, W, H - BOT - gt, 3);
    T.done();
    return h;
  };

  // ================= wide (X) and Google Business Profile =================
  // Google post. Just Listed: the house pane at the right, to the frame, the bar under it to the frame's foot with the street in white
  // Fraunces and the city line in tracked caps; on the white beside it "Just / Listed", a hairline, the facts on their line icons, a
  // hairline, who to call with the logo on the paper. Just Sold: the house pane and its bar at the left; beside them "Just / Sold",
  // the question in Fraunces, the agent's note on the pale panel, who to call. Wide (X): see the block inside.
  const card = (D, L, W, H, shape, foot) => {
    const T = kit(D, shape), {f, FE, FB, FS} = T, X = heroKit(D, f), Li = D.listing, sold = D.piece.moment === 'js', b = sold ? 'Sold' : 'Listed';
    const pad = r2(Math.min(15*f, W*(shape === 'wide' ? .032 : .042))), pv = r2(Math.min(13*f, H*(shape === 'wide' ? .024 : .04))), g = r2(Math.min(8*f, H*.03)), gC = r2(Math.min(15*f, W*.035)), P = sold ? [] : parts(D);
    const agB = shape === 'wide' || foot === true ? agent(D, T, W - 2*pad, .76, 'band', 'row') : null, bp = r2(7*f*.5), bandH = agB ? agB.h + 2*bp : 0;
    const room = H - bandH - 2*pv, colH = H - bandH, hole = .0295*W*H, rule = cw => ({h: 1, html: (x, y) => hair(x, y, cw)}), bpad = g*1.2;
    const search = strict => { let pick = null; const take = c => { if(!pick || c.sc > pick.sc) pick = c; };
      for(let q = .64; q >= (sold ? .455 + pad/W : strict ? .5 : .46); q -= (shape === 'wide' ? .01 : .02)){
        const PX = Math.round(W*(1 - q)), fw = W - PX, pw = sold ? Math.round(W*q) : fw, cx = sold ? pw + gC*1.3 : pad, cw = sold ? W - pad - cx : PX - pad - gC; if(cw < 70*f) continue;
        const uw = pw - 2*pad, PH = X.tallest(pw, Math.min(colH - FE*1.18 - 2*bpad, pw/1.04)); if(!PH) continue;   // never a slice: no taller than its width
        const hb = colH - PH, cap = barLine(T, Li, uw, hb - 2*bpad); if(!cap) continue;
        const slackU = Math.max(0, hb - cap.h - 2*bpad), area = pw*PH/(W*H);
        const c0 = Math.min(6, H*(sold ? .27 : .2)/FE);
        for(const cp of (sold ? [6, c0, c0*.84, c0*.7, c0*.56, 0] : [c0, c0*.84, c0*.7, c0*.56, 0])){
          const wb = cp ? wordBlock(T, b, cw, FE*cp, FE*1.5) : wordLine(T, b, cw, FE*2.6, FE); if(!wb || (cp && cp < (sold ? 6 : c0) && wb.ss < FE*cp - .6)) continue;
          const jw = cp ? T.tw('Just', F.word(wb.ss)) : wb.w;
          const pen = (cp ? 0 : 70) + ((cw + gC + 6*f - jw)*wb.ss*1.12 > hole || (cw + gC + 6*f - wb.w)*(wb.h + 12*f) > hole ? 200 : 0) + Math.max(0, cw - wb.w - 10*f)*3;
          for(const k of [1.35, 1.15, 1, .8]) for(const am of ['stack', 'row']) for(const ru of [1, 0]){
            if(agB && (am !== 'stack' || ru)) continue;
            const ag = agB ? none : agent(D, T, cw, k, 'paper', am); if(!ag) continue;
            const foot = agB ? [] : ru ? [[rule(cw), g*1.1], [ag, g*1.1]] : [[ag, g*1.05]];
            let best = null;
            if(!sold){
              for(let n = Math.min(P.length, 5); n >= Math.min(P.length, 4) && !best; n--) for(const kr of [1.3, 1.1, .9, .67]){ if(T.FB*1.5*kr > wb.ss*.7) continue;
                const fc = factRows(T, P.slice(0, n), cw, kr, 1, false); if(!fc) continue;
                const blocks = [[wb, 0], [rule(cw), g*1.2], [fc, g*.6]].concat(foot), tot = total(blocks); if(tot > room) continue;
                best = {blocks, tot, sc: 40 + n*30 + kr*20 - Math.min(45, Math.max(0, cw - fc.wide - 16*f))}; break; }
              // the column cannot hold four rows: the same facts as lines of words
              if(!best){ const ft = factText(T, D, cw, k); if(ft){ const blocks = [[wb, 0], [rule(cw), g*1.2], [ft, g*1.1]].concat(foot), tot = total(blocks); if(tot <= room) best = {blocks, tot, words: 1, sc: ft.n*30 - Math.min(60, Math.max(0, cw - ft.lo - 30*f)*.6)}; } }
            } else { const qh = ask(T, cw, k); if(!qh) continue;
              for(let nl = 7; nl >= 1; nl--){ const s0 = r2(Math.max(FB, FB*1.02*Math.min(k, 1.15))), nt = panelNote(T, D, cw, s0, nl, true) || panelNote(T, D, cw, s0, nl); if(!nt || (strict && nt.n < 2)) break;
                const blocks = [[wb, 0], [qh, g*1.05], [nt, g*.7]].concat(foot), tot = total(blocks); if(tot > room) continue;
                const sc = Math.min(nt.n, 5)*16 + Math.min(nt.t.length, 220)*.1 - (nt.t === SocialSet.SOLD_POST ? 30 : 0); if(!best || sc > best.sc) best = {blocks, tot, sc}; break; }
            }
            if(!best) continue;
            const left = room - best.tot;
            take({k, cap, wb, blocks: best.blocks, words: best.words, left, PX, fw, pw, PH, hb, cx, cw, slackU,
              sc: best.sc + k*25 + wb.ss/FE*14 + area*420 - left*3 - slackU*3 - pen - (am === 'row' ? (!sold && ag.lw < 58*f ? 60 : 0) : 8) - (ru ? 0 : 5)});
          }
        }
      }
      return pick; };
    // a wide image (both moments): the bar runs the foot, frame to frame, with who to call; the house pane stands at the left from the
    // frame to the bar, a room pane under it on the gutter where the house leaves the height; on the white the word on one line, the
    // street whole with the city line, then the facts on their icons (Just Listed) or the question and the note on its panel (Just Sold)
    if(agB){ let best = null; const rm = colH - 2*pv, gt = r2(4.5*f), stepW = Math.max(8, Math.round(W/44));
      for(let pw = Math.round(W*.7); pw >= W*.28; pw -= stepW){ const cx = pw + gC, cw = W - pad - cx; if(!street(T, Li, cw, FE)) continue;
        // the house as tall as it stands whole; where that leaves too little under it for a room pane, a shorter frame (the house still
        // whole) gives the pane its height, so the column can narrow to its words instead of skipping this width
        let PH = colH <= pw/.9 && X.whole(pw, colH) ? colH : X.tallest(pw, Math.min(colH, pw/1.04)); if(!PH) continue;
        if(PH < colH && colH - PH < gt + 34*f){ const h2 = Math.floor(colH - gt - 34*f); if(h2 >= X.min(pw) - 8 && X.whole(pw, h2)) PH = h2; }
        const rest = colH - PH, rp = rest > 0 ? X.rooms(1)[0] : null; if(rest > 0 && (rest < gt + 34*f || !rp)) continue;
        for(const z of [3.2, 2.6, 2.1, 1.7, 1.4]){ const wl = wordLine(T, b, cw, FE*z, FE*1.3); if(!wl || wl.ss < FE*z - 1) continue;
          for(const k of [1.3, 1.1, .95, .8]){ const st0 = street(T, Li, cw, Math.min(wl.ss*.72, FE*1.6*k)); if(!st0) continue;
            for(const stB of [withPlace(T, st0, Li, cw, 1, ACC), sold ? st0 : null]){ if(!stB) continue; const head = [[wl, 0], [stB, g*1.1]]; let hit = null;
              if(!sold){ for(const cols of [2, 1]) for(let n = Math.min(P.length, cols > 1 ? 6 : 4); n >= Math.min(P.length, 3) && !hit; n--){ if(cols > 1 && n % 2) continue;
                  const fc = factRows(T, P.slice(0, n), cw, k, cols, false); if(!fc) continue; const blocks = head.concat([[fc, g*1.2]]), tot = total(blocks); if(tot > rm) continue;
                  hit = {blocks, tot, sc: n*14 + k*30}; }
              } else { for(const qh of [ask(T, cw, k), null]){ let h2 = null;
                  for(let nl = 5; nl >= 1 && !h2; nl--){ const s0 = r2(Math.max(FB, FB*1.02*Math.min(k, 1.15))), nt = panelNote(T, D, cw, s0, nl, true) || panelNote(T, D, cw, s0, nl); if(!nt) continue;
                    const blocks = head.concat(qh ? [[qh, g*1.2]] : [], [[nt, g*.9]]), tot = total(blocks); if(tot > rm) continue;
                    h2 = {blocks, tot, sc: Math.min(nt.n, 4)*18 + k*25 + (qh ? 12 : 0) - (nt.t === SocialSet.SOLD_POST ? 30 : 0)}; }
                  if(h2 && (!hit || h2.sc > hit.sc)) hit = h2; } }
              if(!hit) continue;
              hit.sc += wl.ss/FE*14 + (stB === st0 ? 0 : 14) + pw*PH/(W*H)*420 + (rp ? 10 : 0) - (rm - hit.tot)*3 - Math.max(0, cw - Math.max(wl.w, st0.w))*1.2;
              if(!best || hit.sc > best.sc) best = Object.assign(hit, {pw, PH, rest, rp, cx}); } } } }
      if(best){ let h = CSS + X.pane(X.id, 0, 0, best.pw, best.PH) + (best.rp ? X.pane(best.rp, 0, best.PH + gt, best.pw, best.rest - gt) : '');
        h += rect(0, H - bandH, W, bandH + 1, `background:${BAND}`) + agB.html(pad, H - bandH + bp) + flow(best.blocks, best.cx, pv, rm, g*.9);
        T.done(); return h; } }
    const pick = search(true) || search(false);
    if(!pick){ T.done(); return null; }
    if(pick.words && !agB && foot !== 'keep'){ T.done(); const c2 = card(D, L, W, H, shape, true); if(c2) return c2; return card(D, L, W, H, shape, 'keep'); }
    let h = CSS; const px = sold ? 0 : pick.PX;
    h += X.pane(X.id, px, 0, pick.pw, pick.PH) + rect(px, pick.PH, pick.pw, pick.hb + (agB ? 0 : 1), `background:${BAND}`) + pick.cap.html(px + pad, pick.PH + (pick.hb - pick.cap.h)/2);
    if(agB) h += rect(0, H - bandH, W, bandH + 1, `background:${BAND}`) + rect(pad, H - bandH, W - 2*pad, 1, `background:${ONB};opacity:.4`) + agB.html(pad, H - bandH + bp);
    h += flow(pick.blocks, pick.cx, pv, room, g*.9);
    T.done();
    return h;
  };
  CS.portrait = (D, L, W, H, shape) => { const fr = frameOf(D, shape); return sheet(W, H, fr, tall(D, L, W - 2*fr, H - 2*fr, shape, fr)); };
  CS.landscape = (D, L, W, H, shape) => { const fr = frameOf(D, shape), c = card(D, L, W - 2*fr, H - 2*fr, shape) || (shape === 'wide' ? null : card(D, L, W - 2*fr, H - 2*fr, shape, true)); return sheet(W, H, fr, c == null ? tall(D, L, W - 2*fr, H - 2*fr, shape, fr) : c); };

  // ================= carousel photo slides: the room as one pane inside the frame, and the bar across the foot, frame to frame, as
  // the flyer's bar: "Just Listed" / "Just Sold" in white Fraunces at the left, the street in tracked Outfit caps at the right with
  // the city line under it =================
  CS.slide = (D, L, W0, H0) => {
    const T = kit(D, 'slide'), {f, FE, FB, FS} = T, fr = frameOf(D, 'slide'), W = W0 - 2*fr, H = H0 - 2*fr, pad = r2(15*f), g = r2(8*f), w = W - 2*pad, sold = D.piece.moment === 'js', Li = D.listing, b = sold ? 'Sold' : 'Listed', pid = D.piece.photo;
    const right = cw => { for(const tr of [.18, .12, .07]){ const s = T.one(Li.address, F.cap5(tr), cw, FE*1.1, FE); if(!s) continue; const pl = placeLine(T, Li, cw, 1, GOLD); if(!pl) continue;
        return {h: s*1.3 + pl.h, html: (x, y, al) => txt('address', Li.address, x, y, cw, s, 1.3, F.cap5(tr), ONB, {align: al}) + pl.html(x, y + s*1.3).replace('text-align:left', 'text-align:' + al)}; } return null; };
    let wl = null, rt = null, row = true;
    for(let z = FE*2.3; z >= FE*1.2 - .01 && !rt; z -= 1){ wl = wordLine(T, b, w*.52, z, FE*1.2, ONB); if(!wl) break; rt = right(w - wl.w - 2*g); }
    if(!rt){ row = false; wl = wordLine(T, b, w, FE*2, FE, ONB); rt = right(w) || none; }
    const bv = g*1.5, inH = row ? Math.max(wl.h, rt.h) : wl.h + g + rt.h, barH = inH + 2*bv;
    // a house on a slide stands whole: the pane no taller than the house allows, the bar taking the rest
    let ph = H - barH;
    if(Ivory.fullHouse(D, pid)){ const P0 = D.photos[pid] || {}, nat = P0.w && P0.h ? Math.ceil(W*P0.h/P0.w) : ph, ok = hh => { const q = OHL.houseInFrame(D, pid, W, hh); return !q || (q.left >= .012 && q.right <= .988 && q.bottom <= .985); };
      while(ph > nat && !ok(ph)) ph -= 4; }
    const by = ph, bh = H - ph, y0 = by + (bh - inH)/2;
    let h = CSS + OHL.photo(D, pid, `left:0;top:0;width:${W}pt;height:${ph}pt`) + rect(0, by, W, bh + 1, `background:${BAND}`);
    h += row ? wl.html(pad, y0 + (inH - wl.h)/2) + rt.html(W - pad - (w - wl.w - 2*g), y0 + (inH - rt.h)/2, 'right') : wl.html(pad, y0) + rt.html(pad, y0 + wl.h + g, 'left');
    T.done();
    return sheet(W0, H0, fr, h);
  };
  window.CCSocial = CS;
})();

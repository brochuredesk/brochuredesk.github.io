/* templates/arrow/ar-social.js: Arrow's own Just Listed and Just Sold social images (owner 11/18/2026: every follow-on piece
   matches its set's main pieces; owner 12/1/2026: build the missing socials in each set's design language). Plugs into
   templates/_shared/socialset.js (fonts, data, the checks) and replaces its three layouts for this set only; nothing shared changes.

   Read off the approved Arrow pieces (postcard.html, flyer.html, foldover.html / ar-fo.js, ar-tokens.css, ar-marks.css):
     - the brand kit's dark as the field, white type, soft white for running text (every piece)
     - the main-color tab down the left edge with the place set upright in tracked caps (fold-over cover, flyer front, both
       postcard fronts): the city line with its zip lives there on every image, never a second time
     - the house in a right-pointing arrow with its accent echo just behind, right and down (AR.arrow: cover, flyer, postcard
       fronts); the point and the notch step down until the house box clears them, and a house that fills its frame keeps
       square corners. A second photo nests into the first as a chain of arrows (the fold-over cover's strip)
     - Just Listed: JUST in white over LISTED in the accent, Jost 600 caps lightly tracked (the Just Listed postcard front);
       the street in Jost 600 sentence case; the facts as a Jost 600 numeral with its tracked accent caps label, 1 pt hairlines
       between rows; the highlights on small accent pointers (the postcard front's list); a 1 pt hairline over the agent
     - Just Sold: JUST SOLD in white caps on the main-color pointer banner growing out of the tab (the approved 11/30 Just Sold
       front), the street beside or under it, "Thinking about selling?" in the accent, the agent's note in the white box with
       the accent edge (the piece's one light moment), the agent with the headshot and the one logo
     - the accent rule that fills a row between two things (the postcard backs' status line)
     - the agent: the name in Jost 600, the number, REALTOR(R) in tracked accent caps, the square headshot, the white logo
   Rules carried: no price, no county, no broker address, no beds/baths/square feet on Just Sold and a seller note on every Just
   Sold image, the whole house in every frame, every note and write-up line 80%+ and the last 90%+ of its measure, no photo or
   slide numbers, text at the phone floors of templates/_shared/readsize.js. */
(function(){
  const K = .375, SHOWN = {wide: 330, gbp: 360}, r2 = v => Math.round(v*2)/2, esc = s => Ivory.esc(s);
  const JO = "'Jost'";
  const ON = 'var(--ar-on)', SOFT = 'var(--ar-soft)', MAIN = 'var(--ar-main)', ONM = 'var(--ar-on-main)', ACC = 'var(--ar-accent)', RULE = 'var(--ar-rule)';
  const BOXT = '#2c2c2c', BOXL = 'var(--ar-box-line)';
  const Q = 'Thinking about selling?';
  const F = {
    word: s => `font:600 ${s}pt ${JO};text-transform:uppercase;letter-spacing:${(s*.03).toFixed(2)}pt`,
    street: s => `font:600 ${s}pt ${JO}`,
    eye: tr => s => `font:600 ${s}pt ${JO};text-transform:uppercase;letter-spacing:${(s*tr).toFixed(2)}pt`,
    caps: s => `font:600 ${s}pt ${JO};text-transform:uppercase;letter-spacing:${(s*.18).toFixed(2)}pt`,
    num: s => `font:600 ${s}pt ${JO}`,
    body: s => `font:400 ${s}pt ${JO}`,
    hl: s => `font:500 ${s}pt ${JO}`,
    name: s => `font:600 ${s}pt ${JO};letter-spacing:${(s*.04).toFixed(2)}pt`,
    phone: s => `font:600 ${s}pt ${JO}`,
    q: s => `font:600 ${s}pt ${JO}`,
  };
  const CSS = `<style>
    .ss .ars-logo .logo{width:100%;height:100%;display:flex;align-items:center;justify-content:flex-end}
    .ss .ars-logo.c .logo{justify-content:center}
    .ss .ars-logo img{max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;display:block}
    .ss .ars-logo .text{font:600 12pt/1.15 ${JO};text-align:right;color:inherit}
    .ss .ars-hs{position:absolute;overflow:hidden}.ss .ars-hs img{width:100%;height:100%;object-fit:cover;object-position:center 22%;display:block}
    .ss .ars-w{position:absolute;white-space:nowrap}
    .ss .ars-row{position:absolute;white-space:nowrap;overflow:hidden;display:flex;align-items:baseline}
    .ss .ars-bul{position:absolute;white-space:nowrap;overflow:hidden;display:flex;align-items:center}
    .ss .ars-bul i{background:${ACC};flex:none;display:block;clip-path:polygon(0 0,45% 0,100% 50%,45% 100%,0 100%)}
    .ss .ars-echo{position:absolute;overflow:visible;pointer-events:none}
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
  // Jost 600 capitals, measured on the page: the cap height and where the baseline falls in a line box as tall as the type (em)
  let MET = null;
  const met = () => { if(MET) return MET; const c = document.createElement('canvas').getContext('2d'); c.font = `600 200px ${JO}`;
    const p = document.createElement('div'); p.style.cssText = `position:absolute;left:-9999px;top:0;font:600 200px ${JO};line-height:200px;white-space:nowrap`;
    p.innerHTML = 'H<span style="display:inline-block;width:0;height:0"></span>'; document.body.appendChild(p);
    const base = (p.lastChild.getBoundingClientRect().bottom - p.getBoundingClientRect().top)/200; p.remove();
    MET = {cap: c.measureText('H').actualBoundingBoxAscent/200, base}; return MET; };
  const rect = (x, y, w, h, css) => `<div class="abs" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt;${css}"></div>`;
  const hair = (x, y, w) => rect(x, y, w, 1, `background:${RULE}`), vhair = (x, y, h) => rect(x, y, 1, h, `background:${RULE}`);
  const txt = (slot, t, x, y, w, s, lhK, face, color, o) => { o = o || {}; const n = o.n || 1;
    return `<div class="abs ${n > 1 ? 'wr' : 'nw'}" data-slot="${slot}" data-lines="${n}"${o.small ? ' data-small="1"' : ''} style="left:${x}pt;top:${y}pt;width:${w}pt;height:${n*s*lhK + (n > 1 ? s*.15 : 0)}pt;${face(s)};line-height:${s*lhK}pt;color:${color};text-align:${o.align || 'left'};${o.css || ''}">${o.html || esc(t)}</div>`; };
  const none = {h: 0, html: () => ''};

  // ---------- the tab: the main color down the left edge, the place set upright in it ----------
  const tabW = T => r2(26*T.f);
  const tab = (T, Li, H, tw) => { const t = OHL.place(Li), s = T.FS, lim = H*.56; let tr = .04;
    for(let q = .04; q <= .6 && T.tw(t, F.eye(q)(s)) <= lim; q += .02) tr = q;
    const len = T.tw(t, F.eye(tr)(s)) + 4, lh = s*1.2;
    return rect(0, 0, tw, H, `background:${MAIN}`) + `<div class="abs nw" data-slot="place" data-lines="1" data-small="1" style="left:${tw/2 - len/2}pt;top:${H/2 - lh/2}pt;width:${len}pt;height:${lh}pt;${F.eye(tr)(s)};line-height:${lh}pt;color:${ONM};text-align:center;transform:rotate(-90deg)">${esc(t)}</div>`; };

  // ---------- the house and the arrows ----------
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
    const pts = (dx, nx) => [[0, 0], [1 - dx, 0], [1, .5], [1 - dx, 1], [0, 1], [nx, .5]];
    // the depth of the point and the notch a frame can take: the house box clear of both (AR.arrow's rule, the full depth kept clear)
    X.depth = (pid, w, h, d0) => { const house = Ivory.fullHouse(D, pid); if(!house) return Math.round(d0);
      if(pid === id) X.focus(w, h); const b = OHL.houseInFrame(D, pid, w, h); if(!b) return 0;
      for(const q of [1, .8, .6, .45, .3]){ const d = Math.round(d0*q); if(b.left*w >= d + 2 && b.right*w <= w - d - 2 && OHL.polyFits(D, pid, w, h, pts(d/w, d/w), .015)) return d; }
      return 0; };
    // the photo in the arrow, its accent echo behind it (right and down); o.notch: the notch's own depth (a chain's first arrow has none)
    X.arrow = (pid, x, y, w, h, d0, o) => { o = o || {}; const d = X.depth(pid, w, h, d0), n = o.notch == null ? d : Math.min(o.notch, d), e = o.echo === false ? 0 : (o.e || r2(5*f)), sw = Math.max(1.3, 1.25*f);
      if(pid === id) X.focus(w, h);
      const P = pts(d/w, n/w), st = `left:0;top:0;width:${w}pt;height:${h}pt`;
      const echo = e ? `<svg class="ars-echo" style="left:${x + e}pt;top:${y + e}pt;width:${w}pt;height:${h}pt" viewBox="0 0 ${w} ${h}"><polygon points="${P.map(([a, b]) => `${(a*w).toFixed(1)},${(b*h).toFixed(1)}`).join(' ')}" fill="none" stroke="${ACC}" stroke-width="${sw.toFixed(2)}"/></svg>` : '';
      return echo + `<div class="abs" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt">${d || n ? OHL.maskedPhoto(D, pid, st, P) : OHL.photo(D, pid, st)}</div>`; };
    X.side = () => (window.OHEmail ? OHEmail.support(D, id, 1) : OHL.photos(D).filter(p => p !== id && !Ivory.fullHouse(D, p)))[0] || null;
    // the house with a room nested into its point when the house's frame is narrower than the row (the fold-over cover's chain)
    X.pair = (x, y, w, wF, h, d0) => { const g = r2(5*f), e = r2(5*f), sW = w - wF - g, side = sW >= 44*f ? X.side() : null;
      if(!side) return X.arrow(id, x + (w - wF)/2, y, wF, h, d0);
      const d = X.depth(id, wF, h, d0);
      return X.arrow(id, x, y, wF, h, d0, {echo: false}) + X.arrow(side, x + wF + g - d, y, sW + d - e, h, d || d0*.6, {notch: d}); };
    // room photos as a chain of arrows along the foot of a story (no words there)
    X.strip = (x, y, w, h, n) => { const all = window.OHEmail ? OHEmail.support(D, id, n + 6) : OHL.photos(D).filter(p => p !== id && !Ivory.fullHouse(D, p)), root = p => String((D.photos[p] || {}).tags || p).split(',')[0].trim().toLowerCase().replace(/[\s\d]+$/, '').replace(/b$/, ''), ids = [];
      all.forEach(p => { if(ids.length < n && !ids.some(q => root(q) === root(p))) ids.push(p); }); if(!ids.length || h < 22) return '';
      const g = r2(5*f), d = Math.round(Math.min(h*.24, 18*f)), step = (w + g - d)/ids.length, aw = step - g + d;
      return ids.map((p, i) => X.arrow(p, x + i*step, y, aw, h, d, {echo: false, notch: i ? d : 0})).join(''); };
    return X;
  };

  // ---------- words ----------
  // JUST in white over LISTED in the accent, Jost 600 caps, set by its ink: the top of the capitals at y
  const wordBlock = (T, b, w, max, min) => { const ss = T.one(b, F.word, w - 1, max, min); if(!ss) return null;
    const m = met(), ww = Math.max(T.tw('Just', F.word(ss)), T.tw(b, F.word(ss))), step = (m.cap + .28)*ss, h = step + m.cap*ss;   // the J's hook hangs under the line: LISTED starts clear of it
    const line = (slot, t, x, y, c) => `<div class="ars-w" data-slot="${slot}" data-lines="1" style="left:${x - ss*.04}pt;top:${y - (m.base - m.cap)*ss}pt;width:${ww + ss*.1}pt;height:${ss}pt;${F.word(ss)};line-height:${ss}pt;color:${c}">${t}</div>`;
    return {ss, h, w: ww, html: (x, y) => line('moment', 'Just', x, y, ON) + line('moment.1', b, x, y + step, ACC)}; };
  // both words on one line in the two tones (a short column, the carousel slides' foot)
  const wordLine = (T, b, w, max, min) => { const t = 'Just ' + b, ss = T.one(t, F.word, w - 1, max, min); if(!ss) return null; const m = met(), ww = T.tw(t, F.word(ss));
    return {ss, h: m.cap*ss, w: ww, html: (x, y) => `<div class="ars-w" data-slot="moment" data-lines="1" style="left:${x - ss*.04}pt;top:${y - (m.base - m.cap)*ss}pt;width:${ww + 2}pt;height:${ss}pt;${F.word(ss)};line-height:${ss}pt;color:${ON}">Just <span style="color:${ACC}">${b}</span></div>`}; };
  // JUST SOLD in white caps on the main-color pointer banner (the Just Sold postcard front); pl: the air before the first letter
  const bannerAt = (T, t, w, pl, max, min) => { for(let ss = Math.max(max, min); ss >= min - .01; ss -= .5){ const BH = r2(ss*1.36), tip = r2(BH*.42), tx = T.tw(t, F.word(ss)), bw = pl + tx + ss*.22 + tip;
      if(bw <= w) return {ss, h: BH, w: bw, html: (x, y) => rect(x, y, bw, BH, `background:${MAIN};clip-path:polygon(0 0,${bw - tip}pt 0,${bw}pt 50%,${bw - tip}pt 100%,0 100%)`)
        + `<div class="abs nw" data-slot="moment" data-lines="1" style="left:${x + pl}pt;top:${y}pt;width:${tx + 2}pt;height:${BH}pt;${F.word(ss)};line-height:${BH}pt;color:${ONM}">${esc(t)}</div>`}; }
    return null; };
  // the street, never shortened and never split: one line, down to the floor size; a measure too narrow for that is not used.
  // rule: the accent rule fills the row from the street to the measure's end (the postcard backs' status line)
  const street = (T, Li, w, max, rule) => { let t = Li.address, s = T.one(t, F.street, w, max, T.FE);
    if(!s && OHL.printStreet(t) !== t){ t = OHL.printStreet(t); s = T.one(t, F.street, w, max, T.FE); }   // the print pieces' rule ("Street" dropped) where the full line cannot fit at the reading floor
    if(!s) return null;
    const st = {t, s, n: 1, w: T.tw(t, F.street(s)), h: s*1.18}, gp = r2(9*T.f), rw = w - st.w - gp;
    st.wide = st.w;
    st.html = (x, y, color) => txt('address', st.t, x, y, st.w + 2, st.s, 1.18, F.street, color || ON, {html: `<span>${esc(st.t)}</span>`})
      + (rule && rw >= 20*T.f ? rect(x + st.w + gp, y + st.h*.54, rw, Math.max(1.2, 1.1*T.f), `background:${ACC}`) : '');
    return st; };
  // the facts: a Jost 600 numeral with its tracked accent caps label, one to a row, hairlines between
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
    for(let ns = r2(T.FB*1.5*Math.max(k, .8)); ns >= T.FB - .01; ns -= .5){ const ls = Math.max(T.FS, r2(ns*.5)), gp = ls*.55;
      if(list.some(([a, b]) => T.tw(a, F.num(ns)) + gp + T.tw(b, F.caps(ls)) > cw - 1)) continue;
      const rh = ns*1.36, rows = Math.ceil(list.length/cols);
      return {h: rows*rh, n: list.length, wide: cols > 1 ? w : Math.max(...list.map(([a, b]) => T.tw(a, F.num(ns)) + gp + T.tw(b, F.caps(ls)))), html: (x, y) => [...Array(rows - (top ? 0 : 1))].map((_, r) => hair(x, y + (r + (top ? 0 : 1))*rh - .5, w)).join('') + list.map(([a, b], i) => `<div class="ars-row" data-slot="facts.${i}" data-lines="1" style="left:${x + (i % cols)*(cw + g)}pt;top:${y + Math.floor(i/cols)*rh}pt;width:${cw}pt;height:${rh}pt;font:600 ${ns}pt/${rh}pt ${JO};color:${ON}"><span>${esc(a)}</span><span data-small="1" style="${F.caps(ls)};color:${ACC};margin-left:${gp}pt">${esc(b)}</span></div>`).join('')}; }
    return null; };
  const factText = (T, D, w, k) => { const six = OHL.factSix(D.listing).filter(([ic]) => ic !== 'stories').map(([ic, t]) => ic === 'bed' ? t.replace('bedroom', 'bed') : ic === 'area' ? t.replace(' square feet', ' sq ft') : ic === 'cal' ? t.replace('Built in', 'Built') : t);
    const face = z => `font:600 ${z}pt ${JO}`, J = l => l.join('  ·  ');
    // whole facts to a line (a dot only between two facts on one line), two lines before three, the shortest line as long as it can be
    const cutsOf = n => { const out = []; for(let a = 1; a < n; a++){ out.push([a]); for(let c = a + 1; c < n; c++) out.push([a, c]); } return out.sort((p, q) => p.length - q.length); };
    for(const n of [Math.min(six.length, 4)]){ const list = six.slice(0, n);
      for(let z = r2(T.FB*1.4); z >= T.FB - .01; z -= .5){ let best = null;
        for(const ct of cutsOf(n)){ const ls = [0].concat(ct).map((a, q, arr) => list.slice(a, q + 1 < arr.length ? arr[q + 1] : n)), ws = ls.map(l => T.tw(J(l), face(z))); if(Math.max(...ws) > w) continue;
          const sc = -ls.length*1000 + Math.min(...ws); if(!best || sc > best.sc) best = {ls, sc, wide: Math.max(...ws), lo: Math.min(...ws)}; }
        if(!best || (best.ls.length > 2 && z > T.FB + .01)) continue; const m = best.ls.length;
        return {h: m*z*1.36 + z*.15, n, wide: best.wide, lo: best.lo, html: (x, y) => [...Array(m - 1)].map((_, r) => hair(x, y + (r + 1)*z*1.36, w)).join('') + txt('facts', '', x, y, w, z, 1.36, face, ACC, {n: m, html: best.ls.map(l => esc(J(l))).join('<br>'), css: 'white-space:nowrap'})}; } }
    return null; };
  // the highlights on small accent pointers (the postcard front's list); cols 2 or 3: columns across a wide measure
  const tagList = D => { if(!(window.FXS && FXS.tagFacts)) return []; let t = [];
    try { t = FXS.tagFacts(D).tags || []; } catch(e){ t = []; }
    t = t.filter(x => x && !SocialSet.CONDITION.test(x)).filter((x, i, a) => !a.slice(0, i).some(u => window.SW && SW.sameFact ? SW.sameFact(x, u) : x === u));
    const rank = x => /\b(19|20)\d\d\b/.test(x) ? 0 : /^new\b|replaced|updated|remodel|renovat|added\b/i.test(x) ? 1 : 2;
    return t.map((x, i) => [rank(x), i, x]).sort((p, q) => p[0] - q[0] || p[1] - q[1]).map(x => x[2]); };
  const bullets = (T, list, w, k, rows, cols) => { cols = cols || 1; if(rows < 1) return null;
    const g = r2(12*T.f), fs0 = r2(Math.max(T.FB, T.FB*1.06*Math.min(k, 1.35)));
    for(let fs = fs0; fs >= T.FB - .01; fs -= .5){ const dot = Math.max(6, fs*.6), gp = fs*.55, iw = t => T.tw(t, F.hl(fs)) + dot + gp + 1;
      const fit = list.filter(t => iw(t) <= (cols > 1 ? w*.6 : w - 1)).slice(0, rows*cols); if(fit.length < rows*cols){ if(fs > T.FB + .01) continue; if(cols > 1 || fit.length < 2) return null; }
      const cws = [...Array(cols)].map((_, j) => Math.max(0, ...fit.filter((_, i) => i % cols === j).map(iw))), sum = cws.reduce((p, q) => p + q, 0);
      if(sum + (cols - 1)*g > w){ if(fs > T.FB + .01) continue; return null; }
      const gap = cols > 1 ? (w - sum)/(cols - 1) : 0, xs = cws.map((_, j) => cws.slice(0, j).reduce((p, q) => p + q + gap, 0));
      const rh = fs*1.62, nr = Math.ceil(fit.length/cols);
      return {h: nr*rh, n: fit.length, gap, html: (x, y) => (gap > 44*T.f ? cws.slice(0, -1).map((_, j) => vhair(x + xs[j] + cws[j] + gap/2, y + rh*.18, nr*rh - rh*.36)).join('') : '') + fit.map((t, i) => `<div class="ars-bul" style="left:${x + xs[i % cols]}pt;top:${y + Math.floor(i/cols)*rh}pt;width:${cols > 1 ? cws[i % cols] + 1 : w}pt;height:${rh}pt"><i style="width:${dot}pt;height:${dot*1.1}pt;margin-right:${gp}pt"></i><span data-slot="hl.${i}" data-lines="1" style="${F.hl(fs)};line-height:${rh}pt;color:${ON}">${esc(t)}</span></div>`).join('')}; }
    return null; };

  // ---------- Just Sold: the question and the agent's own note ----------
  // "Thinking about selling?" in the accent, Jost 600 (the Just Sold front's line over the white box), as large as max and the measure allow
  const askLine = (T, w, max) => { const s = T.one(Q, F.q, w, Math.max(max, T.FB), T.FB); if(!s) return null;
    return {h: s*1.25, s, wide: T.tw(Q, F.q(s)), html: (x, y) => txt('sold.q', Q, x, y, w, s, 1.25, F.q, ACC)}; };
  // a column too narrow for one line: two lines
  const ask2 = (T, w, max) => { const s = T.one('Thinking about', F.q, w, Math.max(max, T.FB), T.FB); if(!s) return null;
    return {h: s*2.36, s, wide: T.tw('Thinking about', F.q(s)), html: (x, y) => txt('sold.q', 'Thinking about', x, y, w, s, 1.18, F.q, ACC) + txt('sold.q2', 'selling?', x, y + s*1.18, w, s, 1.18, F.q, ACC)}; };
  // the note's wordings: the writer's sentences in order from the first, each in its short or long form
  const notePool = D => { if(D._arNotes) return D._arNotes;
    const N = (((((D.sw || {}).pc || {}).js || {}).front || {}).note || {}), S = [].concat(N.s || []).map(x => [].concat(x).map(String).filter(t => !SocialSet.CONDITION.test(t))).filter(a => a.length);
    const out = [], sh = a => a[0], lg = a => a[a.length - 1], n = Math.min(S.length, 6);
    for(let mask = 3; mask < (1 << n); mask += 2){ const run = S.filter((_, i) => i < n && (mask & (1 << i))); out.push(run.map(sh).join(' '), run.map(lg).join(' ')); if(run.length > 1) out.push(run.map((a, i) => i === 0 ? lg(a) : sh(a)).join(' ')); }
    out.push(SocialSet.SOLD_POST);
    return (D._arNotes = out.filter((t, i, a) => a.indexOf(t) === i)); };
  // the fullest wording that sets in maxN lines or fewer at width w: every line 80%+ and the last 90%+ of the measure (owner 11/8),
  // the measure narrowed a little or the type raised up to 12% to get there
  const pickNote = (T, D, w, s0, maxN, grow) => { const list = notePool(D); let best = null; T.pn = T.pn || {}; const key = [Math.round(w*2), s0, maxN, grow ? 1 : 0].join('|'); if(key in T.pn) return T.pn[key];
    for(const m of (grow ? [1, .96, .92] : [1, .94, .88, .82])) for(const s of [s0, r2(s0*1.06), r2(s0*1.12)].concat(grow ? [r2(s0*1.2), r2(s0*1.3), r2(s0*1.4)] : [])) for(const t of list){ const ww = w*m, r = T.rows(t, F.body(s), ww, s*1.42); if(r.n > maxN) continue;
      if(r.n === 1 ? r.wide < .9*ww : (r.last < .9*ww || r.ws.slice(0, -1).some(x => x < .8*ww))) continue;
      const sc = r.n*100 + m*30 - (s - s0)*3 + t.length*.05 - (t === SocialSet.SOLD_POST ? 60 : 0); if(!best || sc > best.sc) best = {t, n: r.n, s, w: ww, sc}; }
    if(!best) return (T.pn[key] = null);
    T.pn[key] = best; best.h = best.n*best.s*1.42 + best.s*.15;
    best.html = (x, y) => txt('sold.note', best.t, x, y, best.w, best.s, 1.42, F.body, BOXT, {n: best.n});
    return best; };
  // the note in the white box with the accent edge (the piece's one light moment), centered in it
  const noteBox = (T, nt, w) => { if(!nt) return null; const pv = r2(Math.max(8*T.f, nt.s*.62)), bh = nt.n*nt.s*1.42 + 2*pv;
    return {h: bh, n: nt.n, t: nt.t, html: (x, y) => rect(x, y, w, bh, `background:#fff;border:1.2pt solid ${BOXL};box-sizing:border-box`) + nt.html(x + (w - nt.w)/2, y + pv)}; };

  // ---------- the agent: the name in Jost 600 over the number, REALTOR(R) in accent caps, the square headshot, the one white logo ----------
  // mode 'row': the headshot, the lines, the logo at the right end; 'stack': the headshot and the lines, the logo centered under them.
  // The headshot (where the agent shows one) and REALTOR(R) are on every image; an arrangement that cannot hold them is not used.
  const agent = (D, T, w, k, mode) => {
    const A = D.agent || {}, hsOn = OHL.cardMode(D) === 'headshot' && !!A.headshot, nar = A.nar || /realtor/i.test(A.designation || ''), gap = r2(9*T.f);
    const kk = Math.max(.75, Math.min(k, 1.35));
    const logo = (x, y, lw, lh, c) => `<div class="abs ars-logo${c ? ' c' : ''}" style="left:${x}pt;top:${y}pt;width:${lw}pt;height:${lh}pt;color:${ON}">${OHL.logo(D, 'dark', '')}</div>`;
    // the lines in a measure cw: the name, the number, REALTOR(R) beside the number, else beside the name, else on its own line
    const lines = cw => { const ps = T.one(A.phone || '', F.phone, cw, T.FB*1.18*kk, T.FB), ns = T.one(A.name || '', F.name, cw, T.FB*1.5*kk, T.FB*1.1), ds = r2(Math.max(T.FS, T.FS*Math.min(kk, 1.15))); if(!ps || !ns) return null;
      const nW = T.tw(A.name || '', F.name(ns)), pW = T.tw(A.phone || '', F.phone(ps)), dW = nar ? T.tw('REALTOR®', F.caps(ds)) : 0; if(dW > cw) return null;
      const at = !nar ? '' : pW + ps*.7 + dW <= cw ? 'phone' : nW + ns*.5 + dW <= cw ? 'name' : 'own';
      const th = ns*1.2 + (at === 'own' ? ds*1.35 : 0) + ps*1.3, wide = Math.max(nW + (at === 'name' ? ns*.5 + dW : 0), pW + (at === 'phone' ? ps*.7 + dW : 0), at === 'own' ? dW : 0);
      return {th, wide, ns, html: (x, y) => { const py = y + ns*1.2 + (at === 'own' ? ds*1.35 : 0);
        return txt('agent.name', A.name || '', x, y, nW + 2, ns, 1.2, F.name, ON) + txt('agent.phone', A.phone || '', x, py, pW + 2, ps, 1.3, F.phone, ON)
          + (at === 'phone' ? txt('agent.desig', 'REALTOR®', x + pW + ps*.7, py + ps*1.3*.79 - ds*1.3*.79, dW + 2, ds, 1.3, F.caps, ACC, {small: 1})
            : at === 'name' ? txt('agent.desig', 'REALTOR®', x + nW + ns*.5, y + ns*1.2*.79 - ds*1.3*.79, dW + 2, ds, 1.3, F.caps, ACC, {small: 1})
            : at === 'own' ? txt('agent.desig', 'REALTOR®', x, y + ns*1.2, dW + 2, ds, 1.3, F.caps, ACC, {small: 1}) : ''); }}; };
    const hs = (x, y, hw, hh) => `<div class="abs ars-hs" style="left:${x}pt;top:${y}pt;width:${hw}pt;height:${hh}pt"><img src="${esc(A.headshot)}" alt=""></div>`;
    let hsW0 = hsOn ? Math.round((T.FB*1.5*kk*1.2 + T.FB*1.18*kk*1.3)*.84) : 0, tx = hsOn ? hsW0 + gap : 0;
    if(hsOn && mode !== 'row' && !lines(w - tx)){ hsW0 = Math.round(hsW0*.8); tx = hsW0 + gap; }
    if(mode === 'row'){ const lmin = Math.max(34*T.f, w*.22), L = lines(w - tx - lmin - gap*1.5); if(!L) return null;
      const th = Math.max(L.th, hsOn ? hsW0*1.1 : 0), lw = Math.min(w - tx - L.wide - gap*1.5, th*3.5), lh = Math.min(th, Math.max(L.th*.92, lw/3.4));
      // the accent rule fills the row between the agent and the logo (the postcard backs' status line)
      const rx = tx + L.wide + gap*1.3, rw = w - lw - gap*1.3 - rx;
      return {h: th, lw, html: (x, y) => (hsOn ? hs(x, y, hsW0, th) : '') + L.html(x + tx, y + (th - L.th)/2) + (rw >= 18*T.f ? rect(x + rx, y + th/2, rw, Math.max(1.2, 1.1*T.f), `background:${ACC}`) : '') + logo(x + w - lw, y + (th - lh)/2, lw, lh)}; }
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
      for(const m of [1, .96, .92, .88, .84]) for(const s of [s0, r2(s0*1.06), r2(s0*1.12), r2(s0*1.18)]){ const r = T.rows(t, F.body(s), w*m, s*1.42); if(r.n > maxN || r.n < 2) continue;
        if(r.last < .9*w*m || r.ws.slice(0, -1).some(x => x < .8*w*m)) continue;
        const sc = r.n*100 + (near.test(t) ? 80 : 0) + m*20 - (s - s0)*2 + t.length*.1; if(!best || sc > best.sc) best = {t, pk, n: r.n, s, w: w*m, sc}; } }
    if(best){ best.h = best.n*best.s*1.42 + best.s*.15;
      best.html = (x, y, W0) => txt('writeup', best.t, x + (W0 - best.w)/2, y, best.w, best.s, 1.42, F.body, SOFT, {n: best.n}); }
    return (T.wu[key] = best); };

  const AS = {};
  // ================= post, pin, story, square =================
  // The tab down the left edge with the place upright. Just Listed: the house in the arrow with its echo across the head; under it
  // JUST / LISTED stacked, a column hairline, the street and the facts beside them (the postcard front's column), the writer's lines,
  // the highlights on their pointers, a hairline and the agent with the logo. Just Sold: the same arrow; JUST SOLD on the pointer
  // banner growing out of the tab with the street beside it (or under it with the accent rule), the question in the accent, the
  // agent's note in the white box, the same foot. A story's foot is a chain of room arrows (no words in the top and bottom 250 px).
  const tall = (D, L, W, H, shape) => {
    const T = kit(D, shape), {f, FE, FB, FS} = T, X = heroKit(D, f), Li = D.listing, sold = D.piece.moment === 'js', story = shape === 'story';
    const tw = tabW(T), m = r2(13*f), x0 = tw + m, g = r2(8*f), gv = r2(11*f), ex = r2(5*f), w = W - x0 - m, pw = w - ex, d0 = Math.min(30*f, pw*.085);
    const BOT = story ? H - Math.max(96, r2(100*f)) : H, tags = sold ? [] : tagList(D), P = sold ? [] : parts(D);
    const same = (a, c) => window.SW && SW.sameFact ? SW.sameFact(a, c) : false;
    const build = (k, o) => {
      const ag = agent(D, T, w, k, 'row'); if(!ag) return null;
      const bp = r2(9*f*Math.min(Math.max(k, .8), 1.25)), bandH = ag.h + bp + (story ? r2(6*f) : m);
      let B;
      if(!sold){
        const wb = wordBlock(T, 'Listed', w*(o.wk || .5), FE*3.5*k, FE*1.5); if(!wb) return null;
        const cw = w - wb.w - 2*gv, st = street(T, Li, cw, Math.min(wb.ss*.62, FE*1.6*Math.min(k, 1.5))); if(!st) return null;
        let fr = null, fb = null, wu = null, bul = null; const nMin = Math.min(P.length, 4), lim = wb.h*(o.lf || 1.08) - st.h - g*.7;
        for(const kr of [2, 1.7, 1.45, 1.2, 1, .8, .6]){ if((kr > k*1.25 && kr > 1) || T.FB*1.5*kr > wb.ss*.62) continue;
          for(const cols of [1, 2]) for(let n = Math.min(P.length, cols > 1 ? 6 : 5); n >= nMin && !fr; n--){ if(cols > 1 && n % 2) continue; const c = factRows(T, P.slice(0, n), cw, kr, cols); if(!c || c.h > lim) continue;
            if(cols > 1 || c.wide >= cw*.55) fr = c; else { fb = fb || c; break; } }
          if(fr) break; }
        fr = fr || fb; if(!fr) return null;
        const col = [[st, 0], [fr, g*.7]];
        if(o.wl){ wu = writeUp(T, D, w, r2(Math.max(FB, FB*1.03*Math.min(k, 1.3))), o.wl); if(!wu) return null; }
        if(o.bul){ const tg = wu ? tags.filter(t => !wu.pk.some(x => same(t, x))) : tags, b3 = bullets(T, tg, w, k, o.bul, 3), b2 = bullets(T, tg, w, k, o.bul, 2); bul = b3 && (!b2 || b3.gap <= b2.gap) ? b3 : b2; bul = bul || bullets(T, tg, w, k, Math.min(4, o.bul*2), 1); if(!bul) return null; }
        const colH = total(col), pairH = Math.max(wb.h, colH);
        const textH = g*1.5 + pairH + (wu ? g*1.3 + wu.h : 0) + (bul ? g*1.2 + bul.h : 0) + g*1.5;
        B = {wb, cw, col, colH, leftH: wb.h, pairH, wu, bul, textH, slack: Math.max(0, cw - Math.max(st.w, fr.wide || cw)), size: wb.ss};
      } else {
        // the banner: as wide as the measure with the street under it, or at the scale's size with the street beside it
        const bn = o.beside ? bannerAt(T, 'Just Sold', w*.66, m, FE*2.6*k, FE*1.5) : bannerAt(T, 'Just Sold', W - tw - m, m, FE*4.2, FE*1.5); if(!bn) return null;
        const sx = tw + bn.w + gv*.7, st = o.beside ? street(T, Li, W - m - sx, Math.min(bn.h*.62, FE*2.4)) : street(T, Li, w, Math.min(bn.ss*.8, FE*2.4*Math.max(k, 1)), true); if(!st) return null;
        if(o.beside && (st.w < (W - m - sx)*.72 || st.h < bn.h*.5)) return null;
        const kn = Math.min(k, 1.5), q = askLine(T, w, FB*2.7); if(!q) return null;   // the question runs the measure (the Just Sold front's big accent line)
        const nt = pickNote(T, D, w - 2*r2(12*f), r2(Math.max(FB*(story || shape === 'pin' ? 1.25 : 1), FB*1.02*kn)), o.nl), nb = noteBox(T, nt, w); if(!nb || (nb.n < 2 && o.nl > 1)) return null;
        const textH = g*1.5 + bn.h + (o.beside ? 0 : g*.9 + st.h) + g*1.2 + q.h + g*.8 + nb.h + g*1.5;
        B = {bn, st, sx, q, nb, textH, slack: Math.max(0, w - q.wide)*.5, size: bn.ss};
      }
      return Object.assign(B, {ag, bp, bandH, room: BOT - m - ex - B.textH - bandH});
    };
    const opts = sold ? [].concat(...[4, 3, 2, 1].map(nl => [{nl, beside: 0}, {nl, beside: 1}]))
      : shape === 'square' ? [{wl: 2, bul: 0}, {wl: 0, bul: 1}, {wl: 0, bul: 2}, {wl: 0, bul: 0}] : shape === 'post' ? [{wl: 3, bul: 1}, {wl: 3, bul: 0}, {wl: 2, bul: 1}, {wl: 2, bul: 0}, {wl: 0, bul: 3}, {wl: 0, bul: 2}] : [{wl: 3, bul: 2}, {wl: 3, bul: 1}, {wl: 2, bul: 1}, {wl: 3, bul: 0}, {wl: 2, bul: 0}, {wl: 2, bul: 3}, {wl: 0, bul: 3}, {wl: 0, bul: 2}];
    const KMAX = 2.4, KMIN = .7, need = Math.min(X.nat(pw), X.min(pw) + (story ? 1 : .6)*(X.nat(pw) - X.min(pw)));
    const capH = Math.ceil(X.nat(pw)*1.05);   // the house photo whole: never cropped in from the sides
    let pick = null;
    for(const o0 of opts) for(const lf of (sold ? [1] : [1.08, 1.4])) for(const wk of (sold ? [1] : [.62, .56, .5, .44, .38])){ const o = Object.assign({wk, lf}, o0);
      for(let k = KMAX; k >= KMIN - .001; k -= .1){ const B = build(k, o); if(!B || B.room < (k < KMIN + .05 ? X.min(pw) : need)) continue;
        const sc = Math.min(k, 1.5)*.6 + (o.bul || 0)*.25 + (o.wl || 0)*.35 + (o.nl || 0)*.3 + B.size/FE*.45 - (sold ? 0 : Math.abs(B.colH - B.leftH)/B.pairH*.5) - B.slack/w*2 - Math.max(0, B.room - capH)/H*8;
        if(!pick || sc > pick.sc) pick = {o, k, sc}; break; } }
    // nothing leaves the house its room at these sizes: the smallest type, the fewest lines, and the arrow takes what is left
    if(!pick) for(const o of (sold ? [{nl: 2, beside: 1}, {nl: 1, beside: 1}, {nl: 2, beside: 0}, {nl: 1, beside: 0}] : [{wl: 0, bul: 0, wk: .5, lf: 1.4}, {wl: 0, bul: 0, wk: .44, lf: 1.8}, {wl: 0, bul: 0, wk: .36, lf: 2.2}])){ const B = build(KMIN, o); if(B){ pick = {o, k: KMIN}; break; } }
    if(!pick){ T.done(); return CSS; }
    const B = build(pick.k, pick.o);
    // the arrow: as tall as the room allows while the house stands whole; a room too short for it narrows the arrow and nests a room into it
    let room = B.room, pwF = pw, ph;
    if(room < X.min(pw)){ pwF = Math.floor(pw*room/X.min(pw)); ph = X.tallest(pwF, room) || room; }
    else ph = X.tallest(pw, Math.min(room, capH)) || Math.min(room, X.nat(pw));
    const spare = Math.max(0, room - ph), e = spare/(sold ? (pick.o.beside ? 3.5 : 4) : 2.5 + (B.wu ? 1 : 0) + (B.bul ? 1 : 0));   // the room the arrow leaves, opened evenly at every gap
    let h = CSS + tab(T, Li, H, tw), y = m + e*.5;
    h += pwF < pw ? X.pair(x0, y, w, pwF, ph, d0) : X.arrow(X.id, x0, y, pw, ph, d0);
    y += ph + ex + g*1.5 + e;
    if(!sold){
      h += B.wb.html(x0, y + (B.pairH - B.leftH)/2) + vhair(x0 + B.wb.w + gv, y + 2, B.pairH - 4) + flow(B.col, x0 + B.wb.w + 2*gv, y, B.pairH, g);
      y += B.pairH;
      if(B.wu){ y += g*1.3 + e; h += B.wu.html(x0, y, w); y += B.wu.h; }
      if(B.bul){ y += g*1.2 + e; h += B.bul.html(x0, y); y += B.bul.h; }
    } else {
      h += B.bn.html(tw, y);
      if(pick.o.beside) h += B.st.html(B.sx, y + (B.bn.h - B.st.h)/2);
      y += B.bn.h;
      if(!pick.o.beside){ y += g*.9 + e*.5; h += B.st.html(x0, y); y += B.st.h; }
      y += g*1.2 + e; h += B.q.html(x0, y); y += B.q.h + g*.8; h += B.nb.html(x0, y); y += B.nb.h;
    }
    const by = BOT - B.bandH;
    h += hair(x0, by, w) + B.ag.html(x0, by + B.bp);
    if(story) h += X.strip(x0, BOT + r2(4*f), w, H - BOT - r2(4*f) - m, 3);
    T.done();
    return h;
  };

  // ================= wide (X) and Google Business Profile =================
  // The tab down the left edge. Just Listed: the words in a column (JUST / LISTED stacked, or on one line where the column cannot
  // hold the stack), a hairline, the facts one to a row with hairlines between, a hairline, the agent with the logo under; the house
  // in the arrow at the right pointing off the image, the street under it with the accent rule. Just Sold: the arrow at the left
  // pointing at the words (the Just Sold front); beside it JUST SOLD on the pointer banner, the question in the accent, the note in
  // the white box, a hairline, the agent (across the foot on the wide image).
  const card = (D, L, W, H, shape) => {
    const T = kit(D, shape), {f, FE, FB, FS} = T, X = heroKit(D, f), Li = D.listing, sold = D.piece.moment === 'js';
    const tw = tabW(T), Wi = W - tw, pad = r2(Math.min(15*f, Wi*(shape === 'wide' ? .032 : .042))), pv = r2(Math.min(14*f, H*(shape === 'wide' ? .045 : .05))), g = r2(Math.min(8*f, H*.03)), gC = r2(Math.min(15*f, Wi*.035)), ex = r2(4*f), P = sold ? [] : parts(D);
    const agB = sold && shape === 'wide' ? agent(D, T, Wi - 2*pad, .76, 'row') : null, bp = r2(5*f), bandH = agB ? agB.h + bp + r2(8*f) : 0;
    const room = agB ? H - bandH - pv - g : H - 2*pv, hole = .0295*W*H, rule = cw => ({h: 1, html: (x, y) => hair(x, y, cw)});
    const search = strict => { let pick = null; const take = c => { if(!pick || c.sc > pick.sc) pick = c; };
      for(let fr = .64; fr >= (sold && !agB ? .34 : strict ? .46 : .4); fr -= (shape === 'wide' ? .01 : .02)){
        const pz = Math.round(Wi*fr), pw = pz - ex, cw = Wi - 2*pad - gC - pz; if(cw < 70*f) continue;
        const px = sold ? tw + pad : tw + pad + cw + gC, cx = sold ? px + pz + gC : tw + pad;
        // the caption's street large where the arrow keeps its height, at the reading floor where the house needs the room
        for(const ap of (sold && !agB ? [1, 0] : [0])){
        const agP = ap ? agent(D, T, pw, 1, 'row') : null; if(ap && !agP) continue;
        let stU = null, capFix = 0, PH = 0;
        for(const sm of [1.5, 1.2, 1]){ stU = street(T, Li, pw, FE*sm, true); if(!stU) break;
          capFix = ex + g*1.3 + stU.h + (agP ? g*2.2 + 1 + agP.h : 0);
          PH = X.tallest(pw, Math.min(room - capFix, pw/1.04)); if(PH) break; }   // never a slice: no taller than its width
        if(!stU || !PH) continue;
        // room left under the street: a chain of room arrows (the fold-over cover's strip)
        let stripH = 0; { const sl = room - PH - capFix - g; if(sl >= Math.max(22, H*.065)){ stripH = Math.min(sl, pw*.3); capFix += g + stripH; } }
        const slackU = room - PH - capFix, area = pw*PH/(W*H), dp = X.depth(X.id, pw, PH, Math.min(26*f, pw*.085));
        const c0 = Math.min(6, H*.2/FE);
        for(const cap of (sold ? [1] : [c0, c0*.84, c0*.7, c0*.56, 0])){
          const wb = sold ? bannerAt(T, 'Just Sold', cw, r2(9*f), FE*3.4, FE) : cap ? wordBlock(T, 'Listed', cw, FE*cap, FE*1.5) : wordLine(T, 'Listed', cw, FE*2.6, FE); if(!wb || (!sold && cap && cap < c0 && wb.ss < FE*cap - .6)) continue;
          const jw = sold ? wb.w : cap ? T.tw('Just', F.word(wb.ss)) : wb.w;
          const pen = (sold || cap ? 0 : 70) + (!sold && ((cw + gC - jw)*wb.ss*1.12 > hole || (cw + gC - wb.w)*(wb.h + 12*f) > hole) ? 200 : 0) + Math.max(0, cw - wb.w - 10*f)*3;
          for(const k of [1.35, 1.15, 1, .8]) for(const am of ['stack', 'row']) for(const ru of [1, 0]){
            if((agB || agP) && (am !== 'stack' || ru)) continue;
            const ag = agB || agP ? none : agent(D, T, cw, k, am); if(!ag) continue;
            const foot = agB || agP ? [] : ru ? [[rule(cw), g*1.1], [ag, g*1.1]] : [[ag, g*1.05]];
            let best = null;
            if(!sold){
              for(let n = Math.min(P.length, 5); n >= Math.min(P.length, 4) && !best; n--) for(const kr of [1.3, 1.1, .9, .67]){ if(T.FB*1.5*kr > wb.ss*.7) continue;
                const fc = factRows(T, P.slice(0, n), cw, kr, 1, false); if(!fc) continue;
                const blocks = [[wb, 0], [rule(cw), g*1.2], [fc, g*.6]].concat(foot), tot = total(blocks); if(tot > room) continue;
                best = {blocks, tot, sc: 40 + n*30 + kr*20 - Math.min(45, Math.max(0, cw - fc.wide - 16*f))}; break; }
              // the column cannot hold four rows: the same facts as lines of words
              if(!best){ const ft = factText(T, D, cw, k); if(ft){ const blocks = [[wb, 0], [rule(cw), g*1.2], [ft, g*1.1]].concat(foot), tot = total(blocks); if(tot <= room) best = {blocks, tot, sc: ft.n*30 - Math.min(60, Math.max(0, cw - ft.lo - 30*f)*.6)}; } }
            } else {
              for(const q of [askLine(T, cw, FB*1.7*k), ask2(T, cw, FB*1.7*k)]){ if(!q) continue;
                const s0 = r2(Math.max(FB, FB*1.02*Math.min(k, 1.15))), nw = cw - 2*r2(10*f);
                for(let nl = 7; nl >= 1; nl--){ const nt = pickNote(T, D, nw, s0, nl, true) || pickNote(T, D, nw, s0, nl); if(!nt || (strict && nt.n < 2)) break;
                  const nb = noteBox(T, nt, cw), blocks = [[wb, 0], [q, g*1.05], [nb, g*.7]].concat(foot), tot = total(blocks); if(tot > room) continue;
                  const sc = Math.min(nt.n, 5)*16 + Math.min(nt.t.length, 220)*.1 - (nt.t === SocialSet.SOLD_POST ? 30 : 0) - Math.max(0, cw - q.wide - 12*f)*.8; if(!best || sc > best.sc) best = {blocks, tot, sc}; break; }
                if(best) break; }
            }
            if(!best) continue;
            const left = room - best.tot;
            take({k, stU, stripH, agP, wb, blocks: best.blocks, left, px, pw, PH, cx, cw, slackU, capFix,
              sc: best.sc + k*25 + wb.ss/FE*14 + area*420 + dp*2 - left*3 - slackU*3 - pen - (am === 'row' ? (!sold && ag.lw < 58*f ? 60 : 0) : 8) - (ru ? 0 : 5)});
          }
        }
        }
      }
      return pick; };
    const pick = search(true) || search(false);
    if(!pick){ T.done(); return null; }
    const y0 = pv + Math.max(0, pick.slackU)/2;
    let h = CSS + tab(T, Li, H, tw);
    h += X.arrow(X.id, pick.px, y0, pick.pw, pick.PH, Math.min(26*f, pick.pw*.085), {e: ex}) + pick.stU.html(pick.px, y0 + pick.PH + ex + g*1.3) + flow(pick.blocks, pick.cx, pv, room, g*.9);
    { const yu = y0 + pick.PH + ex + g*1.3 + pick.stU.h;
      if(pick.agP) h += hair(pick.px, yu + g*1.1, pick.pw) + pick.agP.html(pick.px, yu + g*2.2 + 1);
      if(pick.stripH) h += X.strip(pick.px, yu + (pick.agP ? g*2.2 + 1 + pick.agP.h : 0) + g, pick.pw, pick.stripH, 3); }
    if(agB) h += hair(tw + pad, H - bandH, Wi - 2*pad) + agB.html(tw + pad, H - bandH + bp);
    T.done();
    return h;
  };
  AS.portrait = (D, L, W, H, shape) => tall(D, L, W, H, shape);
  AS.landscape = (D, L, W, H, shape) => card(D, L, W, H, shape) || tall(D, L, W, H, shape);

  // ================= carousel photo slides: the tab with the place upright, the room in the arrow with its echo; under it
  // JUST LISTED / JUST SOLD in the two tones on one line, a hairline and the street =================
  AS.slide = (D, L, W, H) => {
    const T = kit(D, 'slide'), {f, FE} = T, X = heroKit(D, f), tw = tabW(T), m = r2(13*f), x0 = tw + m, g = r2(8*f), gv = r2(11*f), ex = r2(5*f), w = W - x0 - m, sold = D.piece.moment === 'js', Li = D.listing;
    let wl = null, st = null;
    for(let z = FE*2.4; z >= FE - .01 && !st; z -= 1){ wl = wordLine(T, sold ? 'Sold' : 'Listed', w*.56, z, FE); if(!wl) break; st = street(T, Li, w - wl.w - 2*gv, Math.max(FE, wl.ss*.8)); }
    let foot, draw;
    if(wl && st){ const rowH = Math.max(wl.h, st.h); foot = g*1.8 + rowH + g*1.9;
      draw = y => wl.html(x0, y + (rowH - wl.h)/2) + vhair(x0 + wl.w + gv, y, rowH) + st.html(x0 + wl.w + 2*gv, y + (rowH - st.h)/2); }
    else { wl = wordLine(T, sold ? 'Sold' : 'Listed', w, FE*2, FE); st = street(T, Li, w, FE*1.3, true) || none; foot = g*1.8 + wl.h + g + st.h + g*1.6;
      draw = y => wl.html(x0, y) + st.html(x0, y + wl.h + g); }
    const ph = H - m - ex - foot, h = CSS + tab(T, Li, H, tw) + X.arrow(D.piece.photo, x0, m, w - ex, ph, Math.min(26*f, w*.08)) + draw(m + ph + ex + g*1.8);
    T.done();
    return h;
  };
  window.ARSocial = AS;
})();

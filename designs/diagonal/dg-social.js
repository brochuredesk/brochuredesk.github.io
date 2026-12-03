/* templates/diagonal/dg-social.js: Diagonal's own Just Listed and Just Sold social images (owner 11/18/2026: every follow-on
   piece matches its set's main pieces; owner 12/1/2026: build the missing socials in each set's design language). Plugs into
   templates/_shared/socialset.js (fonts, data, the checks) and replaces its three layouts for this set only; nothing shared changes.

   Read off the approved Diagonal pieces (postcard.html, the fold-over cover, dg-tokens.css, dg-marks.css, dg.js):
     - the brand kit's MAIN color as the page, type in the page's own white, the kit's accent for the second tone
     - the one straight cut rising to the right at the set's angle (DG.S = 0.125; nothing slopes the other way) that a photo's
       edge follows, with the accent stripe riding the cut (.dg-cut / .dg-stripe): the house's foot on the line on Just Listed
       (the Just Listed postcard front), the house's top on the line under the kit's dark on Just Sold (the Just Sold front)
     - the one big word in Barlow 700 caps set tight, in two tones: JUST in the page's type color, LISTED / SOLD in the accent
       (.dg-two: the postcard fronts' JUST LISTED / JUST SOLD)
     - the street as the two-tone headline on one line: the house number in the accent, the street name in white, Barlow 700
       (the postcard backs' headline); the place in tracked accent caps under it (.dg-place)
     - the facts as a Barlow 700 numeral with its tracked caps label (.stat), hairlines at half white between the rows (.dg-hair)
     - the highlights each on an accent square (.dg-mk, the Just Listed front's list)
     - Just Sold: the kit's dark across the head with JUST SOLD and the street (the Just Sold front's dark field), "Thinking
       about selling?" in accent Barlow 700, the agent's note in P22's white box with its accent line (.dg-wb), dark type
     - the kit's dark as the foot bar with the agent reversed on it (the postcard backs' bar): the name in Barlow 700, the
       number, REALTOR(R) in tracked gold caps, the headshot square-cornered where the agent shows one, the one logo
     - a story's foot: two room photos whose tops climb on the line (the Just Listed back's pair of rooms)
   Rules carried: no price, no broker address, no beds/baths/square feet on Just Sold and a seller note on every Just Sold image,
   the whole house in every frame (every cut is tested with OHL.polyFits; where a house would be cut the line turns flatter, a
   quarter of its rise at a time, as DG.slashFix does on the print pieces), the line and its stripe never nearer than their
   clearance to any line of type, every note and write-up line 80%+ and the last 90%+ of its measure, text at the phone floors
   of templates/_shared/readsize.js, the street never shortened. */
(function(){
  const K = .375, SHOWN = {wide: 330, gbp: 360}, r2 = v => Math.round(v*2)/2, esc = s => Ivory.esc(s);
  const BA = "'Barlow'", S0 = (window.DG && DG.S) || .125, SLOPES = [S0, S0*.75, S0*.5, S0*.25, 0];
  const ON = 'var(--dg-on)', SOFT = 'var(--dg-soft)', ACC = 'var(--dg-accent)', STRIPE = 'var(--dg-stripe)', RULE = 'var(--dg-rule)';
  const DARK = 'var(--dg-dark)', OND = 'var(--dg-on-dark)', GOLDD = 'var(--dg-gold-dark)', BOXINK = '#1b1b1b';
  const Q = 'Thinking about selling?';
  const F = {
    word: s => `font:700 ${s}pt ${BA};text-transform:uppercase;letter-spacing:${(-s*.012).toFixed(2)}pt`,
    street: s => `font:700 ${s}pt ${BA};letter-spacing:${(-s*.005).toFixed(2)}pt`,
    eye: tr => s => `font:600 ${s}pt ${BA};text-transform:uppercase;letter-spacing:${(s*tr).toFixed(2)}pt`,
    caps: s => `font:700 ${s}pt ${BA};text-transform:uppercase;letter-spacing:${(s*.16).toFixed(2)}pt`,
    num: s => `font:700 ${s}pt ${BA}`,
    body: s => `font:500 ${s}pt ${BA}`,
    name: s => `font:700 ${s}pt ${BA}`,
    phone: s => `font:600 ${s}pt ${BA};letter-spacing:${(s*.02).toFixed(2)}pt`,
    q: s => `font:700 ${s}pt ${BA}`,
  };
  const CSS = `<style>
    .ss .dgs-logo .logo{width:100%;height:100%;display:flex;align-items:center;justify-content:flex-end}
    .ss .dgs-logo.c .logo{justify-content:center}
    .ss .dgs-logo img{max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;display:block}
    .ss .dgs-logo .text{font:700 12pt/1.15 ${BA};text-align:right;color:inherit}
    .ss .dgs-hs{position:absolute;overflow:hidden}.ss .dgs-hs img{width:100%;height:100%;object-fit:cover;object-position:center 22%;display:block}
    .ss .dgs-w{position:absolute;white-space:nowrap}
    .ss .dgs-row{position:absolute;white-space:nowrap;overflow:hidden;display:flex;align-items:baseline}
    .ss .dgs-bul{position:absolute;white-space:nowrap;overflow:hidden;display:flex;align-items:center}
    .ss .dgs-bul i{background:${STRIPE};flex:none;display:block}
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
  // Barlow 700 capitals, measured on the page: the cap height and where the baseline falls in a line box as tall as the type (em)
  let MET = null;
  const met = () => { if(MET) return MET; const c = document.createElement('canvas').getContext('2d'); c.font = `700 200px ${BA}`;
    const p = document.createElement('div'); p.style.cssText = `position:absolute;left:-9999px;top:0;font:700 200px ${BA};line-height:200px;white-space:nowrap`;
    p.innerHTML = 'H<span style="display:inline-block;width:0;height:0"></span>'; document.body.appendChild(p);
    const base = (p.lastChild.getBoundingClientRect().bottom - p.getBoundingClientRect().top)/200; p.remove();
    MET = {cap: c.measureText('H').actualBoundingBoxAscent/200, base}; return MET; };
  const rect = (x, y, w, h, css) => `<div class="abs" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt;${css}"></div>`;
  const hair = (x, y, w) => rect(x, y, w, 1, `background:${RULE}`), vhair = (x, y, h) => rect(x, y, 1, h, `background:${RULE}`);
  // a flat field between four corners (pt): the kit's dark with its edge on the line, and the stripe riding a cut
  const quad = (pts, color) => { const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x = Math.min(...xs), y = Math.min(...ys), w = Math.max(...xs) - x, h = Math.max(...ys) - y;
    return rect(x, y, w, h, `background:${color};clip-path:polygon(${pts.map(p => `${(p[0] - x).toFixed(2)}pt ${(p[1] - y).toFixed(2)}pt`).join(',')})`); };
  const stripe = (xa, ya, xb, yb, th) => quad([[xa, ya - th/2], [xb, yb - th/2], [xb, yb + th/2], [xa, ya + th/2]], STRIPE);
  const txt = (slot, t, x, y, w, s, lhK, face, color, o) => { o = o || {}; const n = o.n || 1;
    return `<div class="abs ${n > 1 ? 'wr' : 'nw'}" data-slot="${slot}" data-lines="${n}"${o.small ? ' data-small="1"' : ''} style="left:${x}pt;top:${y}pt;width:${w}pt;height:${n*s*lhK + (n > 1 ? s*.15 : 0)}pt;${face(s)};line-height:${s*lhK}pt;color:${color};text-align:${o.align || 'left'};${o.css || ''}">${o.html || esc(t)}</div>`; };
  const none = {h: 0, html: () => ''};
  const logoTone = onB => { const k = (window.DG && DG.k) || {}; return onB ? (k.onD === '#161616' || k.onD === '#000000' ? 'light' : 'dark') : (k.light === false ? 'light' : 'dark'); };

  // ---------- the house and the cut ----------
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
    // the frame's shape once the line has cut it: 'foot' keeps what lies above the line from (0, yl) to (w, yr), 'top' what lies under it
    X.poly = (edge, h, yl, yr) => edge === 'top' ? [[0, yl/h], [1, yr/h], [1, 1], [0, 1]] : [[0, 0], [1, 0], [1, yr/h], [0, yl/h]];
    const flat = (edge, h, yl, yr) => edge === 'top' ? Math.max(yl, yr) < .5 : Math.min(yl, yr) > h - .5;
    // the whole house inside the cut frame (a room photo always fits)
    X.fits = (pid, w, h, edge, yl, yr) => { if(pid !== id) return !Ivory.fullHouse(D, pid) || flat(edge, h, yl, yr) || OHL.polyFits(D, pid, w, h, X.poly(edge, h, yl, yr), .012);
      if(!X.whole(w, h)) return false; return !full || flat(edge, h, yl, yr) || (!!hb && OHL.polyFits(D, id, w, h, X.poly(edge, h, yl, yr), .012)); };
    // the tallest frame w wide, at most hMax, that keeps the house whole inside the cut (0: none). rise: how far the line climbs across it
    X.tallest = (w, hMax, edge, rise) => { for(let h = Math.min(hMax, X.max(w) + rise); h >= X.min(w) - 8; h -= 2) if(edge === 'top' ? X.fits(id, w, h, 'top', rise, 0) : X.fits(id, w, h, 'foot', h, h - rise)) return h; return 0; };
    X.cut = (pid, x, y, w, h, edge, yl, yr) => { if(pid === id) X.focus(w, h); const st = `left:0;top:0;width:${w}pt;height:${h}pt`;
      return `<div class="abs" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt">${flat(edge, h, yl, yr) ? OHL.photo(D, pid, st) : OHL.maskedPhoto(D, pid, st, X.poly(edge, h, yl, yr))}</div>`; };
    const rooms = n => { const all = window.OHEmail ? OHEmail.support(D, id, n + 6) : OHL.photos(D).filter(p => p !== id && !Ivory.fullHouse(D, p)), root = p => String((D.photos[p] || {}).tags || p).split(',')[0].trim().toLowerCase().replace(/[\s\d]+$/, '').replace(/b$/, ''), ids = [];
      all.forEach(p => { if(ids.length < n && !Ivory.fullHouse(D, p) && !ids.some(q => root(q) === root(p))) ids.push(p); }); return ids; };
    X.side = () => rooms(1)[0] || null;
    // two rooms along the foot of a story, split by a gap of the page, their tops climbing on the one line (the Just Listed back's pair)
    X.pair = (x, y, w, h, rise, gap) => { const ids = rooms(2); if(!ids.length || h < 30) return '';
      const cw = (w - (ids.length - 1)*gap)/ids.length, ln = px => rise*(1 - px/w);
      return ids.map((p, i) => { const x0 = i*(cw + gap); return X.cut(p, x + x0, y, cw, h, 'top', ln(x0), ln(x0 + cw)); }).join('') + stripe(x, y + rise, x + w, y, Math.min(rise ? 99 : 0, r2(3*f))); };
    return X;
  };

  // ---------- words ----------
  // JUST in the page's type color over LISTED / SOLD in the accent, Barlow 700 caps set tight, set by its ink: the top of the capitals at y
  const wordBlock = (T, b, w, max, min, c1, c2) => { const ss = T.one(b, F.word, w - 1, max, min); if(!ss) return null;
    const m = met(), ww = Math.max(T.tw('Just', F.word(ss)), T.tw(b, F.word(ss))), step = (m.cap + .16)*ss, h = step + m.cap*ss;
    const line = (slot, t, x, y, c) => `<div class="dgs-w" data-slot="${slot}" data-lines="1" style="left:${x - ss*.03}pt;top:${y - (m.base - m.cap)*ss}pt;width:${ww + ss*.1}pt;height:${ss}pt;${F.word(ss)};line-height:${ss}pt;color:${c}">${t}</div>`;
    return {ss, h, w: ww, html: (x, y) => line('moment', 'Just', x, y, c1 || ON) + line('moment.1', b, x, y + step, c2 || ACC)}; };
  // both words on one line (the postcard fronts' big word)
  const wordLine = (T, b, w, max, min, c1, c2) => { const t = 'Just ' + b, ss = T.one(t, F.word, w - 1, max, min); if(!ss) return null; const m = met(), ww = T.tw(t, F.word(ss));
    return {ss, h: m.cap*ss, w: ww, html: (x, y) => `<div class="dgs-w" data-slot="moment" data-lines="1" style="left:${x - ss*.03}pt;top:${y - (m.base - m.cap)*ss}pt;width:${ww + ss*.1}pt;height:${ss}pt;${F.word(ss)};line-height:${ss}pt;color:${c1 || ON}">Just <span style="color:${c2 || ACC}">${b}</span></div>`}; };
  // the city line with its zip in tracked accent caps under the street. fillTo: the tracking opened so the line runs that width.
  const placeLine = (T, Li, w, k, color, fillTo) => { const t = OHL.place(Li);
    for(const tr of [.24, .18, .12, .06]){ const s = T.one(t, F.eye(tr), w, T.FS*1.08*Math.min(Math.max(k, 1), fillTo ? 1.7 : 1.25), T.FS); if(!s) continue;
      let tr2 = tr; if(fillTo) for(let q = tr; q <= .5 && T.tw(t, F.eye(q)(s)) <= Math.min(w, fillTo); q += .01) tr2 = q;
      return {h: s*1.3, wide: T.tw(t, F.eye(tr2)(s)), html: (x, y) => txt('place', t, x, y, w, s, 1.3, F.eye(tr2), color, {small: 1})}; }
    return null; };
  // the street with the city line under it
  const withPlace = (T, st, Li, w, k, color, fillTo) => { const pl = st && placeLine(T, Li, w, k, color, fillTo); if(!pl) return null; const gp = 2*T.f;
    return {h: st.h + gp + pl.h, n: st.n, s: st.s, w: Math.max(st.w || 0, pl.wide), wide: Math.max(st.w || 0, pl.wide), sw: st.w, html: (x, y) => st.html(x, y) + pl.html(x, y + st.h + gp)}; };
  // the street, never shortened and never split: one line, down to the floor size; a measure too narrow for that is not used.
  // Two tones (the postcard backs' headline): the house number in the accent, the street name in the field's type color.
  const street = (T, Li, w, max, c1, c2) => { const t = String(Li.address || ''), s = T.one(t, F.street, w, max, T.FE); if(!s) return null;
    const m = /^(\S*\d\S*)\s+(.*)$/.exec(t), st = {t, s, n: 1, w: T.tw(t, F.street(s)), h: s*1.18};
    st.html = (x, y) => txt('address', st.t, x, y, w, st.s, 1.18, F.street, c1 || ON, {html: m ? `<span><span style="color:${c2 || ACC}">${esc(m[1])}</span> ${esc(m[2])}</span>` : `<span>${esc(st.t)}</span>`});
    return st; };
  // the facts as the set's .stat: a Barlow 700 numeral with its tracked caps label in the accent, one to a row, hairlines between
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
      return {h: rows*rh, n: list.length, wide: cols > 1 ? w : Math.max(...list.map(([a, b]) => T.tw(a, F.num(ns)) + gp + T.tw(b, F.caps(ls)))), html: (x, y) => [...Array(rows - (top ? 0 : 1))].map((_, r) => hair(x, y + (r + (top ? 0 : 1))*rh - .5, w)).join('') + list.map(([a, b], i) => `<div class="dgs-row" data-slot="facts.${i}" data-lines="1" style="left:${x + (i % cols)*(cw + g)}pt;top:${y + Math.floor(i/cols)*rh}pt;width:${cw}pt;height:${rh}pt;font:700 ${ns}pt/${rh}pt ${BA};color:${ON}"><span>${esc(a)}</span><span data-small="1" style="${F.caps(ls)};color:${ACC};margin-left:${gp}pt">${esc(b)}</span></div>`).join('')}; }
    return null; };
  const factText = (T, D, w, k) => { const six = OHL.factSix(D.listing).filter(([ic]) => ic !== 'stories').map(([ic, t]) => ic === 'bed' ? t.replace('bedroom', 'bed') : ic === 'area' ? t.replace(' square feet', ' sq ft') : ic === 'cal' ? t.replace('Built in', 'Built') : t);
    const face = z => `font:600 ${z}pt ${BA}`, J = l => l.join('  ·  ');
    // whole facts to a line (a dot only between two facts on one line), two lines before three, the shortest line as long as it can be
    const cutsOf = n => { const out = []; for(let a = 1; a < n; a++){ out.push([a]); for(let c = a + 1; c < n; c++) out.push([a, c]); } return out.sort((p, q) => p.length - q.length); };
    for(const n of [Math.min(six.length, 4)]){ const list = six.slice(0, n);
      for(let z = r2(T.FB*1.4); z >= T.FB - .01; z -= .5){ let best = null;
        for(const ct of cutsOf(n)){ const ls = [0].concat(ct).map((a, q, arr) => list.slice(a, q + 1 < arr.length ? arr[q + 1] : n)), ws = ls.map(l => T.tw(J(l), face(z))); if(Math.max(...ws) > w) continue;
          const sc = -ls.length*1000 + Math.min(...ws); if(!best || sc > best.sc) best = {ls, sc, wide: Math.max(...ws), lo: Math.min(...ws)}; }
        if(!best || (best.ls.length > 2 && z > T.FB + .01)) continue; const m = best.ls.length;
        return {h: m*z*1.36 + z*.15, n, wide: best.wide, lo: best.lo, html: (x, y) => txt('facts', '', x, y, w, z, 1.36, face, ON, {n: m, html: best.ls.map(l => esc(J(l))).join('<br>'), css: 'white-space:nowrap'})}; } }
    return null; };
  // the highlights each on an accent square (the Just Listed front's list); cols 2 or 3: columns across a wide measure
  const tagList = D => { if(!(window.FXS && FXS.tagFacts)) return []; let t = [];
    try { t = FXS.tagFacts(D).tags || []; } catch(e){ t = []; }
    t = t.filter(x => x && !SocialSet.CONDITION.test(x)).filter((x, i, a) => !a.slice(0, i).some(u => window.SW && SW.sameFact ? SW.sameFact(x, u) : x === u));
    const rank = x => /\b(19|20)\d\d\b/.test(x) ? 0 : /^new\b|replaced|updated|remodel|renovat|added\b/i.test(x) ? 1 : 2;
    return t.map((x, i) => [rank(x), i, x]).sort((p, q) => p[0] - q[0] || p[1] - q[1]).map(x => x[2]); };
  const bullets = (T, list, w, k, rows, cols) => { cols = cols || 1; if(rows < 1) return null;
    const g = r2(12*T.f), fs0 = r2(Math.max(T.FB, T.FB*1.06*Math.min(k, 1.35)));
    for(let fs = fs0; fs >= T.FB - .01; fs -= .5){ const dot = Math.max(5, fs*.42), gp = fs*.6, iw = t => T.tw(t, F.body(fs)) + dot + gp + 1;
      const fit = list.filter(t => iw(t) <= (cols > 1 ? w*.6 : w - 1)).slice(0, rows*cols); if(fit.length < rows*cols){ if(fs > T.FB + .01) continue; if(cols > 1 || fit.length < 2) return null; }
      const cws = [...Array(cols)].map((_, j) => Math.max(0, ...fit.filter((_, i) => i % cols === j).map(iw))), sum = cws.reduce((p, q) => p + q, 0);
      if(sum + (cols - 1)*g > w){ if(fs > T.FB + .01) continue; return null; }
      const gap = cols > 1 ? (w - sum)/(cols - 1) : 0, xs = cws.map((_, j) => cws.slice(0, j).reduce((p, q) => p + q + gap, 0));
      const rh = fs*1.62, nr = Math.ceil(fit.length/cols);
      return {h: nr*rh, n: fit.length, gap, html: (x, y) => (gap > 44*T.f ? cws.slice(0, -1).map((_, j) => vhair(x + xs[j] + cws[j] + gap/2, y + rh*.18, nr*rh - rh*.36)).join('') : '') + fit.map((t, i) => `<div class="dgs-bul" style="left:${x + xs[i % cols]}pt;top:${y + Math.floor(i/cols)*rh}pt;width:${cols > 1 ? cws[i % cols] + 1 : w}pt;height:${rh}pt"><i style="width:${dot}pt;height:${dot}pt;margin-right:${gp}pt"></i><span data-slot="hl.${i}" data-lines="1" style="${F.body(fs)};line-height:${rh}pt;color:${ON}">${esc(t)}</span></div>`).join('')}; }
    return null; };

  // ---------- Just Sold: the question and the agent's own note ----------
  // the seller question in accent Barlow 700 (the Just Sold front), on one line as large as kMax allows, else on two
  const ask = (T, w, k, kMax) => { const s0 = r2(Math.max(T.FB, T.FB*(kMax || 1.3)*Math.min(Math.max(k, .8), 1.5))), s = T.one(Q, F.q, w, s0, T.FB);
    if(s) return {h: s*1.25, wide: T.tw(Q, F.q(s)), html: (x, y) => txt('sold.q', Q, x, y, w, s, 1.25, F.q, ACC)};
    const s2 = T.one('Thinking about', F.q, w, s0, T.FB); if(!s2) return null;
    return {h: s2*2.4, wide: T.tw('Thinking about', F.q(s2)), html: (x, y) => txt('sold.q', 'Thinking about', x, y, w, s2, 1.2, F.q, ACC) + txt('sold.q2', 'selling?', x, y + s2*1.2, w, s2, 1.2, F.q, ACC)}; };
  // the note's wordings: the writer's sentences in order from the first, each in its short or long form
  const notePool = D => { if(D._dgNotes) return D._dgNotes;
    const N = (((((D.sw || {}).pc || {}).js || {}).front || {}).note || {}), S = [].concat(N.s || []).map(x => [].concat(x).map(String).filter(t => !SocialSet.CONDITION.test(t))).filter(a => a.length);
    const out = [], sh = a => a[0], lg = a => a[a.length - 1], n = Math.min(S.length, 6);
    for(let mask = 3; mask < (1 << n); mask += 2){ const run = S.filter((_, i) => i < n && (mask & (1 << i))); out.push(run.map(sh).join(' '), run.map(lg).join(' ')); if(run.length > 1) out.push(run.map((a, i) => i === 0 ? lg(a) : sh(a)).join(' ')); }
    out.push(SocialSet.SOLD_POST);
    return (D._dgNotes = out.filter((t, i, a) => a.indexOf(t) === i)); };
  // the fullest wording that sets in maxN lines or fewer at width w: every line 80%+ and the last 90%+ of the measure (owner 11/8),
  // the measure narrowed a little or the type raised up to 12% to get there
  const pickNote = (T, D, w, s0, maxN, grow) => { const list = notePool(D); let best = null; T.pn = T.pn || {}; const key = [Math.round(w*2), s0, maxN, grow ? 1 : 0].join('|'); if(key in T.pn) return T.pn[key];
    for(const m of (grow ? [1, .97, .94] : [1, .96, .92, .88])) for(const s of [s0, r2(s0*1.06), r2(s0*1.12)].concat(grow ? [r2(s0*1.2), r2(s0*1.3), r2(s0*1.4)] : [])) for(const t of list){ const ww = w*m, r = T.rows(t, F.body(s), ww, s*1.42); if(r.n > maxN) continue;
      if(r.n === 1 ? r.wide < .9*ww : (r.last < .9*ww || r.ws.slice(0, -1).some(x => x < .8*ww))) continue;
      const sc = r.n*100 + m*30 - (s - s0)*3 + t.length*.05 - (t === SocialSet.SOLD_POST ? 60 : 0); if(!best || sc > best.sc) best = {t, n: r.n, s, w: ww, sc}; }
    if(!best) return (T.pn[key] = null);
    best.h = best.n*best.s*1.42 + best.s*.15; return (T.pn[key] = best); };
  // the note in P22's white box with its accent line, dark type, centered in the box
  const noteBox = (T, D, w, s0, maxN, grow) => { const nb = r2(9*T.f), nt = pickNote(T, D, w - 2*nb, s0, maxN, grow); if(!nt) return null;
    const h = nt.h + 2*nb - nt.s*.15;
    return {h, n: nt.n, t: nt.t, s: nt.s, html: (x, y) => rect(x, y, w, h, `background:#fff;border:1.2pt solid ${STRIPE};box-sizing:border-box`) + txt('sold.note', nt.t, x + (w - nt.w)/2, y + nb + nt.s*.02, nt.w, nt.s, 1.42, F.body, BOXINK, {n: nt.n})}; };

  // ---------- the agent: the name in Barlow 700 over the number, REALTOR(R) in tracked caps, the headshot, the one logo ----------
  // tone 'band' (reversed on the kit's dark foot bar, the postcard backs) or 'paper' (on the main-color page).
  // mode 'row': the headshot, the lines, the logo at the right end; 'stack': the headshot and the lines, the logo centered under them.
  // The headshot (where the agent shows one) and REALTOR(R) are on every image; an arrangement that cannot hold them is not used.
  const agent = (D, T, w, k, tone, mode) => {
    const A = D.agent || {}, hsOn = OHL.cardMode(D) === 'headshot' && !!A.headshot, nar = A.nar || /realtor/i.test(A.designation || ''), onB = tone === 'band', gap = r2(9*T.f);
    const cN = onB ? OND : ON, cP = onB ? OND : ON, cT = onB ? GOLDD : ACC, kk = Math.max(.75, Math.min(k, 1.35));
    const logo = (x, y, lw, lh, c) => `<div class="abs dgs-logo${c ? ' c' : ''}" style="left:${x}pt;top:${y}pt;width:${lw}pt;height:${lh}pt;color:${cN}">${OHL.logo(D, logoTone(onB), '')}</div>`;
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
    const hs = (x, y, hw, hh) => `<div class="abs dgs-hs" style="left:${x}pt;top:${y}pt;width:${hw}pt;height:${hh}pt"><img src="${esc(A.headshot)}" alt=""></div>`;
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
        const sc = r.n*100 + (near.test(t) ? 80 : 0) + m*20 - (s - s0)*2 + t.length*.1; if(!best || sc > best.sc) best = {t, pk, n: r.n, s, w: w*m, sc}; } }
    if(best){ best.h = best.n*best.s*1.42 + best.s*.15;
      best.html = (x, y, W0) => txt('writeup', best.t, x + (W0 - best.w)/2, y, best.w, best.s, 1.42, F.body, SOFT, {n: best.n}); }
    return (T.wu[key] = best); };

  const DS = {};
  // ================= post, pin, story, square =================
  // Just Listed (and a Just Sold story, whose words keep clear of the top): the house across the head, bleeding off the top and both
  // sides, its foot cut on the rising line with the stripe riding the cut from edge to edge. Under the line on the main color: JUST
  // over LISTED in the two tones, a hairline, and beside them the street as the two-tone headline, the place and the facts (that
  // column starts higher, where the line has climbed); the writer's lines; the highlights on their accent squares; the kit's dark
  // along the foot with the agent. A story's foot is a pair of rooms whose tops climb on the line.
  // Just Sold (post, pin, square), its own card: the kit's dark across the head with JUST SOLD on one line and the street under it,
  // the dark's foot on the rising line under the stripe; the house under the line, its top cut on it; the question, the agent's
  // note in the white box, the same foot bar.
  const tall = (D, L, W, H, shape) => {
    const T = kit(D, shape), {f, FE, FB} = T, X = heroKit(D, f), Li = D.listing, sold = D.piece.moment === 'js', story = shape === 'story', b = sold ? 'Sold' : 'Listed';
    const pad = r2(17*f), g = r2(8*f), gv = r2(11*f), w = W - 2*pad, th = r2(5*f), clr = r2(7*f), BOT = story ? H - Math.max(96, r2(100*f)) : H, tags = sold ? [] : tagList(D), P = sold ? [] : parts(D);
    const same = (a, c) => window.SW && SW.sameFact ? SW.sameFact(a, c) : false, head = sold && !story, padT = r2(15*f);
    const KMAX = 2.4, KMIN = .7, need = Math.min(X.nat(W), X.min(W) + (story ? 1 : .6)*(X.nat(W) - X.min(W))), capH = Math.ceil(X.nat(W)*1.05);
    const foot = k => { const ag = agent(D, T, w, k, 'band', 'row'); if(!ag) return null; const bp = r2(10*f*Math.min(Math.max(k, .8), 1.25)); return {ag, bp, bandH: ag.h + 2*bp}; };
    const noteSize = k => r2(Math.max(FB*(story || shape === 'pin' ? 1.3 : 1), FB*1.02*Math.min(k, 1.5)));
    // ----- the house first -----
    const build = (k, o, S) => {
      const ft = foot(k); if(!ft) return null;
      const wb = wordBlock(T, b, w*(o.wk || .5), FE*3.5*k, FE*1.5); if(!wb) return null;
      const cx = pad + wb.w + 2*gv, cw = W - pad - cx, up = S*(cx - pad), st0 = street(T, Li, cw, sold ? Math.min(wb.ss*.8, FE*3) : Math.min(wb.ss*.62, FE*1.6*Math.min(k, 1.5))); if(!st0) return null;
      let col, bul = null, note = null, wu = null, st = st0, qh = null;
      if(!sold){
        st = withPlace(T, st0, Li, cw, k, ACC); if(!st) return null;
        let fr = null, fb = null; const nMin = Math.min(P.length, 4), lim = wb.h*(o.lf || 1.08) + up - st.h - g*.7;
        for(const kr of [2, 1.7, 1.45, 1.2, 1, .8, .6]){ if((kr > k*1.25 && kr > 1) || T.FB*1.5*kr > wb.ss*.62) continue;
          for(const cols of [1, 2]) for(let n = Math.min(P.length, cols > 1 ? 6 : 5); n >= nMin && !fr; n--){ if(cols > 1 && n % 2) continue; const c = factRows(T, P.slice(0, n), cw, kr, cols); if(!c || c.h > lim) continue;
            if(cols > 1 || c.wide >= cw*.55) fr = c; else { fb = fb || c; break; } }
          if(fr) break; }
        fr = fr || fb; if(!fr) return null;
        col = [[st, 0], [fr, g*.7]];
        if(o.wl){ wu = writeUp(T, D, w, r2(Math.max(FB, FB*1.03*Math.min(k, 1.3))), o.wl); if(!wu) return null; }
        if(o.bul){ const tg = wu ? tags.filter(t => !wu.pk.some(x => same(t, x))) : tags, b3 = bullets(T, tg, w, k, o.bul, 3), b2 = bullets(T, tg, w, k, o.bul, 2); bul = b3 && (!b2 || b3.gap <= b2.gap) ? b3 : b2; if(!bul) return null; }
      } else {
        st = withPlace(T, st0, Li, cw, Math.max(k, st0.s/FE), ACC, st0.w); if(!st) return null;
        const qc = ask(T, cw, Math.min(k, 1.5), 1.5); if(!qc) return null;
        note = noteBox(T, D, w, noteSize(k), o.nl); if(!note || (note.n < 2 && o.nl > 1)) return null;
        col = [[st, 0], [qc, g*.9]];
      }
      const colH = total(col), leftH = wb.h, pairH = Math.max(leftH, colH - up);
      const textH = th/2 + clr + pairH + (wu ? g*1.3 + wu.h : 0) + (bul ? g*1.2 + bul.h : 0) + (note ? g*1.3 + note.h : 0) + g*1.5;
      return Object.assign(ft, {wb, cx, cw, up, col, colH, leftH, pairH, bul, wu, note, qh, textH, slack: Math.max(0, cw - Math.max(st.w || 0, ...col.slice(1).map(c => (c[0] && c[0].wide) || cw))), room: BOT - textH - ft.bandH + S*pad});
    };
    // ----- Just Sold, its own card: the dark head first -----
    const buildH = (k, o, S) => {
      const ft = foot(k); if(!ft) return null;
      const wl = wordLine(T, 'Sold', w, 999, FE*1.5, OND, GOLDD); if(!wl) return null;
      // the street under the word, as large as it can be and still sit above the line the word sets (the Just Sold front); where
      // the line is too flat for that, the street at its largest and the line under it
      const gw = g*.8 + wl.ss*.06, wB = padT + wl.h, lineW = wB + clr + th/2 + S*(pad + wl.w), sMax = Math.min(wl.ss*.5, FE*2.4); let st = null;
      for(let z = sMax; z >= FE - .01; z -= .5){ const c = street(T, Li, w, z, OND, GOLDD); if(c && wB + gw + c.h + clr + th/2 + S*(pad + c.w) <= lineW + 5*f){ st = c; break; } }
      st = st || street(T, Li, w, sMax, OND, GOLDD); if(!st) return null;
      const sB = wB + gw + st.h, yl = Math.max(lineW, sB + clr + th/2 + S*(pad + st.w)), gapS = yl - S*(pad + st.w) - th/2 - clr - sB;
      const qh = ask(T, w, Math.min(k, 1.5), 1.5), note = qh && noteBox(T, D, w, noteSize(k), o.nl); if(!note || (note.n < 2 && o.nl > 1)) return null;
      const below = g*1.3 + qh.h + g*.7 + note.h + g*1.5, yT = yl - S*W;
      return Object.assign(ft, {wl, st, gw, wB, yl, yT, gapS, qh, note, below, room: BOT - ft.bandH - below - yT});
    };
    const opts = sold ? [4, 3, 2, 1].map(nl => ({nl})) : shape === 'square' ? [{wl: 2, bul: 0}, {wl: 0, bul: 1}, {wl: 0, bul: 0}] : shape === 'post' ? [{wl: 3, bul: 1}, {wl: 3, bul: 0}, {wl: 2, bul: 1}, {wl: 2, bul: 0}] : [{wl: 3, bul: 2}, {wl: 3, bul: 1}, {wl: 2, bul: 1}, {wl: 3, bul: 0}, {wl: 2, bul: 0}];
    const find = S => { let pick = null;
      if(head){ for(const o of opts) for(let k = KMAX; k >= KMIN - .001; k -= .1){ const B = buildH(k, o, S); if(!B || B.room < (k < KMIN + .05 ? X.min(W) : need) + S*W*.5) continue;
          const sc = Math.min(k, 1.5)*.6 + o.nl*.3 + B.wl.ss/FE*.3 - B.gapS/H*8 - Math.max(0, B.room - capH - S*W)/H*8; if(!pick || sc > pick.sc) pick = {o, k, sc}; break; }
        return pick; }
      for(const o0 of opts) for(const lf of (sold ? [1] : [1.08, 1.4])) for(const wk of (sold ? [.56, .5, .44, .38] : [.62, .56, .5, .44, .38])){ const o = Object.assign({wk, lf}, o0);
        for(let k = KMAX; k >= KMIN - .001; k -= .1){ const B = build(k, o, S); if(!B || B.room < (k < KMIN + .05 ? X.min(W) : need)) continue;
          const sc = Math.min(k, 1.5)*.6 + (o.bul || 0)*.25 + (o.wl || 0)*.35 + (o.nl || 0)*.3 + B.wb.ss/FE*.45 - Math.abs(B.colH - B.up - B.leftH)/B.pairH*(sold ? 3 : .5) - B.slack/w*2 - Math.max(0, B.room - capH)/H*8;
          if(!pick || sc > pick.sc) pick = {o, k, sc}; break; } }
      // nothing leaves the house its room at these sizes: the smallest type, the fewest lines, and the photo takes what is left
      if(!pick) for(const o of (sold ? [{nl: 2, wk: .44}, {nl: 2, wk: .36}, {nl: 1, wk: .36}] : [{wl: 0, bul: 0, wk: .5, lf: 1.4}, {wl: 0, bul: 0, wk: .44, lf: 1.8}, {wl: 0, bul: 0, wk: .36, lf: 2.2}])){ if(build(KMIN, o, S)){ pick = {o, k: KMIN}; break; } }
      return pick; };
    // the line as steep as the house allows: the set's own slope first, then flatter a quarter at a time
    let S = 0, pick = null, B = null, ph = 0, pwF = W;
    const mk = (p, s) => head ? buildH(p.k, p.o, s) : build(p.k, p.o, s);
    for(const s of SLOPES){ const p = find(s); if(!p) continue; const b2 = mk(p, s), h2 = b2 ? X.tallest(W, Math.min(b2.room, capH + (head ? s*W : 0)), head ? 'top' : 'foot', s*W) : 0; if(h2){ S = s; pick = p; B = b2; ph = h2; break; } }
    // a room too short for the whole house at full width: the smallest type and the fewest lines, the house narrower at the right
    // with a room photo beside it, both cut on the same line
    if(!ph){ const FBK = head ? [{nl: 2}, {nl: 1}] : sold ? [{nl: 2, wk: .44}, {nl: 2, wk: .36}, {nl: 1, wk: .36}] : [{wl: 0, bul: 0, wk: .5, lf: 1.4}, {wl: 0, bul: 0, wk: .44, lf: 1.8}, {wl: 0, bul: 0, wk: .36, lf: 2.2}];
      outer: for(const s of SLOPES) for(const o of FBK){ const b2 = mk({k: KMIN, o}, s); if(!b2 || b2.room < 60*f) continue;
        for(let pw2 = Math.min(W, Math.floor(W*b2.room/X.min(W))); pw2 >= W*.4; pw2 -= 3){ const ok = head ? X.fits(X.id, pw2, b2.room, 'top', s*pw2, 0) : X.fits(X.id, pw2, b2.room, 'foot', b2.room - s*(W - pw2), b2.room - s*W);
          if(ok){ S = s; B = b2; ph = b2.room; pwF = pw2; pick = {k: KMIN, o}; break outer; } } } }
    if(!ph){ T.done(); return CSS; }
    const spare = Math.max(0, B.room - ph), sideW = W - pwF - r2(5*f), side = sideW >= 44*f ? X.side() : null; let e = spare/5;
    let h = CSS, y;
    if(head){
      // room left over once the house has its height: the question grows into it (never wider than the measure)
      if(spare > 6*f){ const sq = Math.min(T.one(Q, F.q, w, 999, FB) || 0, (B.qh.h + spare*.7)/1.25, FB*3); if(sq*1.25 > B.qh.h + 1){ const d = sq*1.25 - B.qh.h; B.qh = {h: sq*1.25, html: (x, y) => txt('sold.q', Q, x, y, w, sq, 1.25, F.q, ACC)}; e = Math.max(0, spare - d)/5; } }
      const yl = B.yl + e, yT = yl - S*W;
      h += quad([[0, -1], [W, -1], [W, yT], [0, yl]], DARK) + B.wl.html(pad, padT + e*.5) + B.st.html(pad, B.wB + B.gw + e*.5 + B.gapS/2);
      h += (side ? X.cut(side, 0, yT, sideW, ph, 'top', S*W, S*(W - sideW)) : '') + X.cut(X.id, W - pwF, yT, pwF, ph, 'top', S*pwF, 0) + stripe(0, yl, W, yT, th);
      y = yT + ph + g*1.3 + e*1.5; h += B.qh.html(pad, y); y += B.qh.h + g*.7 + e*.5; h += B.note.html(pad, y);
    } else {
      const yr = ph - S*W;
      h += (side ? X.cut(side, 0, 0, sideW, ph, 'foot', ph, ph - S*sideW) : '') + X.cut(X.id, W - pwF, 0, pwF, ph, 'foot', ph - S*(W - pwF), yr) + stripe(0, ph, W, yr, th);
      y = ph + th/2 + clr - S*pad + e;
      h += B.wb.html(pad, y + B.pairH - B.wb.h) + vhair(pad + B.wb.w + gv, y - S*(B.wb.w + gv) + 3, B.pairH + S*(B.wb.w + gv) - 5) + flow(B.col, B.cx, y - B.up, B.pairH + B.up, g);
      y += B.pairH;
      if(B.wu){ y += g*1.3 + e; h += B.wu.html(pad, y, w); y += B.wu.h; }
      if(B.bul){ y += g*1.2 + e; h += B.bul.html(pad, y); y += B.bul.h; }
      if(B.note){ y += g*1.3 + e; h += B.note.html(pad, y); y += B.note.h; }
    }
    const by = BOT - B.bandH;
    h += rect(0, by, W, B.bandH + (story ? 0 : 1), `background:${DARK}`) + B.ag.html(pad, by + B.bp);
    if(story){ const gp = r2(4*f), sh = H - BOT - gp; h += X.pair(0, BOT + gp, W, sh, Math.min(S0*W, sh*.3), gp); }
    T.done();
    return h;
  };

  // ================= wide (X) and Google Business Profile =================
  // Just Listed: the house at the right, bleeding off the top and the right edge, its foot cut on the rising line under the stripe;
  // under the line, as its caption, the street as the two-tone headline and the place. On the main color beside it JUST over LISTED
  // in the two tones (on one line where the column cannot hold the stack with everything else), a hairline, the facts one to a row
  // with hairlines between them, a hairline, the agent with the logo under. Just Sold: the kit's dark at the head of the left side
  // with the street and the place, its foot on the rising line under the stripe; the house under the line, its top cut on it;
  // beside it JUST over SOLD, the question, the agent's note in the white box, a hairline, the agent.
  const card = (D, L, W, H, shape) => {
    const T = kit(D, shape), {f, FE, FB} = T, X = heroKit(D, f), Li = D.listing, sold = D.piece.moment === 'js', b = sold ? 'Sold' : 'Listed';
    const pad = r2(Math.min(17*f, W*(shape === 'wide' ? .035 : .045))), pv = r2(Math.min(15*f, H*(shape === 'wide' ? .026 : .04))), g = r2(Math.min(8*f, H*.03)), gC = r2(Math.min(15*f, W*.035)), P = sold ? [] : parts(D);
    const th = r2(Math.min(5*f, H*.02)), clr = r2(Math.min(6*f, H*.022));
    const agB = sold && shape === 'wide' ? agent(D, T, W - 2*pad, .76, 'band', 'row') : null, bp = r2(7*f*.5), bandH = agB ? agB.h + 2*bp : 0;
    const room = H - bandH - 2*pv, hole = .0295*W*H, rule = cw => ({h: 1, html: (x, y) => hair(x, y, cw)});
    const search = strict => { let pick = null; const take = c => { if(!pick || c.sc > pick.sc) pick = c; };
      for(let fr = .64; fr >= (sold ? .4 : strict ? .5 : .46); fr -= (shape === 'wide' ? .01 : .02)){
        const PX = Math.round(W*(1 - fr)), fw = W - PX, PW = Math.round(W*fr) - pad, pwJ = pad + PW, cx = sold ? pwJ + gC*1.2 : pad, cw = sold ? W - pad - cx : PX - pad - gC; if(cw < 70*f) continue;
        const uw = sold ? PW - gC*.4 : fw - gC*.5 - pad, pw = sold ? pwJ : fw;   // the caption's measure; the photo's width
        // the caption's street as large as its measure holds; the line as steep as the house allows
        let stU = null, PH = 0, S = 0, slackU = 0, yl = 0;
        for(const sm of [1.9, 1.5, 1.2, 1]){ const s0 = street(T, Li, uw, FE*sm, sold ? OND : ON, sold ? GOLDD : ACC); stU = s0 && withPlace(T, s0, Li, uw, 1, sold ? GOLDD : ACC, s0.w); if(!stU) break;
          for(const s of SLOPES){ S = s; const rise = S*pw;
            if(!sold){ const av = H - (th/2 + clr + stU.h + pv*.9) + S*gC*.5; PH = X.tallest(pw, Math.min(av, pw/1.04), 'foot', rise); slackU = av - PH; }
            else { yl = pv + stU.h + clr + th/2 + S*(pad + stU.w); const av = H - bandH - (yl - rise); PH = X.tallest(pw, Math.min(av, pw/1.04 + rise), 'top', rise); slackU = av - PH; }
            if(PH && slackU < H*.12) break; PH = 0; }
          if(PH) break; }
        if(!stU || !PH) continue;
        const area = pw*PH/(W*H), c0 = Math.min(6, H*(sold ? .27 : .2)/FE);
        for(const cap of (sold ? [6, c0, c0*.84, c0*.7, c0*.56, 0] : [c0, c0*.84, c0*.7, c0*.56, 0])){
          const wb = cap ? wordBlock(T, b, cw, FE*cap, FE*1.5) : wordLine(T, b, cw, FE*2.6, FE); if(!wb || (cap && cap < (sold ? 6 : c0) && wb.ss < FE*cap - .6)) continue;
          const jw = cap ? T.tw('Just', F.word(wb.ss)) : wb.w;
          const pen = (cap ? 0 : 70) + ((cw + gC + 6*f - jw)*wb.ss*.9 > hole || (cw + gC + 6*f - wb.w)*(wb.h + 12*f) > hole ? 200 : 0) + Math.max(0, cw - wb.w - 10*f)*3;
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
              if(!best){ const ft = factText(T, D, cw, k); if(ft){ const blocks = [[wb, 0], [rule(cw), g*1.2], [ft, g*1.1]].concat(foot), tot = total(blocks); if(tot <= room) best = {blocks, tot, sc: ft.n*30 - Math.min(60, Math.max(0, cw - ft.lo - 30*f)*.6)}; } }
            } else {
              const q = ask(T, cw, k, 1.3); if(!q) continue; const s0 = r2(Math.max(FB, FB*1.02*Math.min(k, 1.15)));
              for(let nl = 7; nl >= 1; nl--){ const nt = noteBox(T, D, cw, s0, nl, true) || noteBox(T, D, cw, s0, nl); if(!nt || (strict && nt.n < 2)) break;
                const blocks = [[wb, 0], [q, g*1.05], [nt, g*.7]].concat(foot), tot = total(blocks); if(tot > room) continue;
                const sc = Math.min(nt.n, 5)*16 + Math.min(nt.t.length, 220)*.1 - (nt.t === SocialSet.SOLD_POST ? 30 : 0) - Math.max(0, cw - q.wide - 20*f)*.5; if(!best || sc > best.sc) best = {blocks, tot, sc}; break; }
            }
            if(!best) continue;
            const left = room - best.tot;
            take({k, stU, uw, wb, blocks: best.blocks, left, PX, fw, PW, pwJ, PH, S, yl, cx, cw, slackU,
              sc: best.sc + k*25 + wb.ss/FE*14 + area*420 + S/S0*40 - left*3 - slackU*3 - Math.max(0, uw - stU.w)*.6 - pen - (am === 'row' ? (!sold && ag.lw < 58*f ? 60 : 0) : 8) - (ru ? 0 : 5)});
          }
        }
      }
      return pick; };
    const pick = search(true) || search(false);
    if(!pick){ T.done(); return null; }
    let h = CSS; const sl = Math.max(0, pick.slackU);
    if(!sold){
      const rise = pick.S*pick.fw, y0 = pick.PH - pick.S*gC*.5 + th/2 + clr + sl*.45;
      h += X.cut(X.id, pick.PX, 0, pick.fw, pick.PH, 'foot', pick.PH, pick.PH - rise) + stripe(pick.PX, pick.PH, W, pick.PH - rise, th) + pick.stU.html(pick.PX + gC*.5, y0) + flow(pick.blocks, pick.cx, pv, room, g*.9);
    } else {
      if(agB) h += rect(0, H - bandH, W, bandH + 1, `background:${DARK}`) + agB.html(pad, H - bandH + bp);
      const rise = pick.S*pick.pwJ, yl = pick.yl + sl, yT = yl - rise;
      h += quad([[0, -1], [pick.pwJ, -1], [pick.pwJ, yT], [0, yl]], DARK) + pick.stU.html(pad, pv + sl/2) + X.cut(X.id, 0, yT, pick.pwJ, pick.PH, 'top', rise, 0) + stripe(0, yl, pick.pwJ, yT, th) + flow(pick.blocks, pick.cx, pv, room, g*.9);
    }
    T.done();
    return h;
  };
  DS.portrait = (D, L, W, H, shape) => tall(D, L, W, H, shape);
  DS.landscape = (D, L, W, H, shape) => card(D, L, W, H, shape) || tall(D, L, W, H, shape);

  // ================= carousel photo slides: the room across the head, its foot cut on the rising line under the stripe; on the
  // main color under it JUST LISTED / JUST SOLD in the two tones on one line, a hairline, and the street with the place =================
  DS.slide = (D, L, W, H) => {
    const T = kit(D, 'slide'), {f, FE} = T, X = heroKit(D, f), pad = r2(17*f), g = r2(8*f), gv = r2(11*f), w = W - 2*pad, th = r2(5*f), clr = r2(7*f), sold = D.piece.moment === 'js', Li = D.listing, pid = D.piece.photo;
    let wl = null, st = null;
    for(let z = FE*2.4; z >= FE - .01 && !st; z -= 1){ wl = wordLine(T, sold ? 'Sold' : 'Listed', w*.56, z, FE); if(!wl) break; const cw = w - wl.w - 2*gv, s0 = street(T, Li, cw, Math.max(FE, wl.ss*.7)); st = s0 ? withPlace(T, s0, Li, cw, 1, ACC) : null; }
    const two = !!(wl && st);
    if(!two){ wl = wordLine(T, sold ? 'Sold' : 'Listed', w, FE*2, FE); st = withPlace(T, street(T, Li, w, FE*1.3), Li, w, 1, ACC) || none; }
    const cx = two ? pad + wl.w + 2*gv : pad, fit = (S, ph) => X.fits(pid, W, ph, 'foot', ph, ph - S*W);
    let S = 0, ph = 0, rowH = 0, up = 0;
    for(const s of SLOPES){ S = s; up = two ? S*(cx - pad) : 0; rowH = two ? Math.max(wl.h, st.h - up) : wl.h + g + st.h; ph = H - (th/2 + clr - S*pad + rowH + g*1.9); if(fit(S, ph)) break; }
    let h = CSS + X.cut(pid, 0, 0, W, ph, 'foot', ph, ph - S*W) + stripe(0, ph, W, ph - S*W, th);
    const y = ph + th/2 + clr - S*pad;
    if(two) h += wl.html(pad, y + (rowH - wl.h)/2) + vhair(pad + wl.w + gv, y - S*(wl.w + gv) + 3, rowH + S*(wl.w + gv) - 5) + st.html(cx, y - up + (rowH + up - st.h)/2);
    else h += wl.html(pad, y) + st.html(pad, y + wl.h + g);
    T.done();
    return h;
  };
  window.DGSocial = DS;
})();

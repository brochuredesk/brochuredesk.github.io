/* templates/tall-column/tc-social.js: Tall Column's own Just Listed and Just Sold social images (owner 11/18/2026: every
   follow-on piece matches its set's main pieces; owner 12/1/2026: build the missing socials in each set's design language). Plugs
   into templates/_shared/socialset.js (fonts, data, the checks) and replaces its three layouts for this set only; nothing shared
   changes.

   Read off the approved Tall Column pieces (postcard.html, flyer.html, foldover.html / tc-fo.js, tc-tokens.css, tc-marks.css):
     - white paper; THE COLUMN, the agent's main color washed to 90% white, running the full height of the image and holding the
       words (every piece; TC.brand). One color only: the kit's accent is not used
     - the tall capitals (.tc-tall, FO.stack): JUST over LISTED / SOLD in Asap Condensed 700, flush left, each line as large as
       the column allows (JUST up to 1.3 times the word under it, so both run the column's width), in the main color
     - P26's 2 pt main rule under the display block (.tc-rule)
     - the street in the same face, not capitals, whole on one line (the postcard fronts' address); the city line in Barlow 600
       tracked capitals (.tc-eye), its tracking opened to the street's width
     - the facts on line icons in solid main discs, Barlow 600 capitals beside each (.tc-fact, FO.icon), a hairline (.tc-hair)
       between the rows; the highlights on small main discs in Barlow 500 (.bul, the Just Listed front's list)
     - the gallery: square-cut photos one gutter in from the trim with white gutters between them, the house first and whole,
       rooms beside or under it (the Just Listed front, the flyer)
     - the white box with the main line (.tc-box / .pc-wbox): the writer's lines and the highlights on Just Listed, the agent's
       note on Just Sold; the question in the tall face in the main color (.pc-call)
     - the plinth (.tc-plinth, the postcard backs): the solid main color edge to edge along the foot carrying the agent reversed:
       the name in Asap Condensed 700, the number in Barlow 600, REALTOR(R) in tracked capitals, the square headshot, the one logo
     - tall images (the Just Sold front turned upright): the house across the head laid over the column; under it the column
       holds the stacked capitals over the rule, and beside it on the paper stand the street, the city line and the facts (the
       question on Just Sold); the white box across both; the plinth
     - wide images (the Just Listed front): the column at the left holds everything in one flush-left stack, the gallery stands
       beside it, the plinth runs under both
     - carousel slides: the room one gutter in over the column; at the foot the column holds JUST LISTED / JUST SOLD over the
       rule, the street and the city line beside it on the paper
   Rules carried: no price, no county, no broker address, no beds/baths/square feet on Just Sold and a seller note on every Just
   Sold image, the whole house in every frame, every note and write-up line 80%+ and the last 90%+ of its measure, no photo or
   slide numbers, no rule touching text, text at the phone floors of templates/_shared/readsize.js. The street is never
   shortened or split. */
(function(){
  const K = .375, SHOWN = {wide: 330, gbp: 360}, r2 = v => Math.round(v*2)/2, esc = s => Ivory.esc(s), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const AC = "'Asap Condensed'", BW = "'Barlow'";
  const COL = 'var(--tc-col)', MAIN = 'var(--tc-main)', MINK = 'var(--tc-main-ink)', ONM = 'var(--tc-on-main)', INK = 'var(--tc-ink)', TEXT = 'var(--tc-text)', LINE = 'var(--tc-line)';
  const Q = 'Thinking about selling?';
  const F = {
    tall: s => `font:700 ${s}pt ${AC};text-transform:uppercase`,
    street: s => `font:700 ${s}pt ${AC}`,
    eye: tr => s => `font:600 ${s}pt ${BW};text-transform:uppercase;letter-spacing:${(s*tr).toFixed(2)}pt`,
    fact: s => `font:600 ${s}pt ${BW};text-transform:uppercase;letter-spacing:${(s*.05).toFixed(2)}pt`,
    hl: s => `font:500 ${s}pt ${BW}`,
    body: s => `font:400 ${s}pt ${BW}`,
    phone: s => `font:600 ${s}pt ${BW};letter-spacing:${(s*.03).toFixed(2)}pt`,
  };
  F.desig = F.eye(.14);
  const CSS = `<style>
    .ss .tcs-logo .logo{width:100%;height:100%;display:flex;align-items:center;justify-content:center}
    .ss .tcs-logo img{max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;display:block}
    .ss .tcs-logo .text{font:700 12pt/1.15 ${AC};text-align:center;color:inherit}
    .ss .tcs-hs{position:absolute;overflow:hidden}.ss .tcs-hs img{width:100%;height:100%;object-fit:cover;object-position:center 22%;display:block}
    .ss .tcs-disc{border-radius:50%;display:flex;align-items:center;justify-content:center}
    .ss .tcs-disc svg{stroke:currentColor;fill:none;stroke-width:1.6;display:block}
    .ss .tcs-bul{position:absolute;white-space:nowrap;overflow:hidden;display:flex;align-items:center}
    .ss .tcs-bul i{flex:none;display:block;border-radius:50%;background:${MAIN}}
    .ss .tcs-cap{position:absolute;white-space:nowrap}
    .ss .wr{white-space:normal;overflow:hidden}</style>`;
  // the flyer's line icons (tc-fo.js ICON), a lot and a floors mark drawn the same way
  const ICON = {
    bed: '<svg viewBox="0 0 24 24"><path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/></svg>',
    bath: '<svg viewBox="0 0 24 24"><path d="M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM6 12V5a2 2 0 0 1 4 0M7 19l-1 2M17 19l1 2"/></svg>',
    area: '<svg viewBox="0 0 24 24"><path d="M4 4h16v16H4zM4 9h5M15 4v5M9 20v-5M20 15h-5"/></svg>',
    cal: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="1.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    lot: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" stroke-dasharray="2.2 1.8"/><path d="M7.5 14.5l4.5-4 4.5 4M9 13.2V17h6v-3.8"/></svg>',
    floors: '<svg viewBox="0 0 24 24"><path d="M4 20h16M6 20V9.5l6-5 6 5V20M6 15h12M6 10.5h12"/></svg>',
  };
  const icon = (name, size) => (ICON[name] || ICON.area).replace('<svg', `<svg style="width:${size}pt;height:${size}pt"`);

  // ---------- measuring ----------
  const kit = (D, shape) => {
    const f = D.piece.px[0]/(SHOWN[shape] || 393)*K*1.03;
    const T = {f, FE: Math.ceil(16*f*2)/2, FB: Math.ceil(12*f*2)/2, FS: Math.ceil(10*f*2)/2, M: r2(Math.min(9*f, D.piece.px[0]*K*.021)), R2: Math.max(2, r2(2*f)), BL: Math.max(1.5, r2(1.3*f))};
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
    T.one = (t, face, w, max, min) => { for(let s = r2(Math.max(max, min)); s >= min - .01; s -= .5) if(T.tw(t, face(s)) <= w) return s; return T.tw(t, face(min)) <= w ? min : null; };
    T.done = () => M.remove();
    return T;
  };
  // Asap Condensed 700 capitals, measured on the page: the cap height and where the baseline falls in a line box as tall as the type (em)
  let MET = null;
  const met = () => { if(MET) return MET; const c = document.createElement('canvas').getContext('2d'); c.font = `700 200px ${AC}`;
    const p = document.createElement('div'); p.style.cssText = `position:absolute;left:-9999px;top:0;font:700 200px ${AC};line-height:200px;white-space:nowrap`;
    p.innerHTML = 'H<span style="display:inline-block;width:0;height:0"></span>'; document.body.appendChild(p);
    const base = (p.lastChild.getBoundingClientRect().bottom - p.getBoundingClientRect().top)/200; p.remove();
    MET = {cap: c.measureText('H').actualBoundingBoxAscent/200, base}; return MET; };
  const rect = (x, y, w, h, css) => `<div class="abs" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt;${css}"></div>`;
  const hair = (x, y, w) => rect(x, y, w, 1, `background:${LINE}`);
  const hairB = w => ({h: 1, html: (x, y) => hair(x, y, w)});
  const ruleB = (T, w) => ({h: T.R2, html: (x, y) => rect(x, y, w, T.R2, `background:${MAIN}`)});
  const txt = (slot, t, x, y, w, s, lhK, face, color, o) => { o = o || {}; const n = o.n || 1;
    return `<div class="abs ${n > 1 ? 'wr' : 'nw'}" data-slot="${slot}" data-lines="${n}"${o.small ? ' data-small="1"' : ''} style="left:${x}pt;top:${y}pt;width:${w}pt;height:${n*s*lhK + (n > 1 ? s*.15 : 0)}pt;${face(s)};line-height:${s*lhK}pt;color:${color};text-align:${o.align || 'left'};${o.css || ''}">${o.html || esc(t)}</div>`; };
  const none = {h: 0, html: () => ''};

  // ---------- the gallery: square-cut photos, one gutter in from the trim, white gutters between ----------
  const heroKit = (D, T) => {
    const f = T.f, id = OHL.hero(D, ''), HP = D.photos[id] || {}, pAR = HP.w && HP.h ? HP.w/HP.h : 1.5, full = Ivory.fullHouse(D, id), hb = HP.house && full ? HP.house : null, fx0 = HP.focusX;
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
    X.rooms = n => { const all = window.OHEmail ? OHEmail.support(D, id, n + 6) : OHL.photos(D).filter(p => p !== id && !Ivory.fullHouse(D, p)), root = p => String((D.photos[p] || {}).tags || p).split(',')[0].trim().toLowerCase().replace(/[\s\d]+$/, '').replace(/b$/, ''), ids = [];
      all.forEach(p => { if(ids.length < n && !ids.some(q => root(q) === root(p))) ids.push(p); }); return ids; };
    X.side = () => X.rooms(1)[0] || null;
    // rooms in a row on the gutters
    X.strip = (x, y, w, h, n) => { const ids = X.rooms(n); if(!ids.length || h < 30) return ''; const cw = (w - (ids.length - 1)*T.M)/ids.length;
      return ids.map((p, i) => X.shot(p, x + i*(cw + T.M), y, cw, h)).join(''); };
    // the gallery in a frame w x h: the house whole at that height, else as tall as it stands whole with rooms in a row under it
    X.block = (w, h) => { const minS = 40*f;
      if(X.whole(w, h)) return {strip: 0, html: (x, y) => X.shot(id, x, y, w, h)};
      const ph = X.tallest(w, h - T.M - minS); if(!ph) return null;
      const sh = h - ph - T.M, n = clamp(Math.round(w/(sh*1.45)), 1, 3);
      return {strip: 1, html: (x, y) => X.shot(id, x, y, w, ph) + X.strip(x, y + ph + T.M, w, sh, n)}; };
    return X;
  };

  // ---------- words ----------
  // one line of the tall capitals, set by its ink: the top of the capitals at y
  const capLine = (T, slot, t, x, y, s, color) => { const m = met();
    return `<div class="tcs-cap" data-slot="${slot}" data-lines="1" style="left:${x - s*.03}pt;top:${y - (m.base - m.cap)*s}pt;width:${T.tw(t, F.tall(s)) + s*.1}pt;height:${s}pt;${F.tall(s)};line-height:${s}pt;color:${color}">${esc(t)}</div>`; };
  // JUST over LISTED / SOLD, each as large as the column allows (JUST up to 1.3 times the word under it)
  const stack = (T, b, w, max, min) => { const B = b.toUpperCase(), s2 = T.one(B, F.tall, w, max, min); if(!s2) return null;
    const s1 = T.one('JUST', F.tall, w, s2*1.3, min) || s2, m = met(), gp = r2(s2*.17);
    return {s: s2, two: 1, h: m.cap*(s1 + s2) + gp, wide: Math.max(T.tw('JUST', F.tall(s1)), T.tw(B, F.tall(s2))), html: (x, y) => capLine(T, 'moment', 'JUST', x, y, s1, MINK) + capLine(T, 'moment.1', B, x, y + m.cap*s1 + gp, s2, MINK)}; };
  // both words on one line (a wide image's column, the carousel slides)
  const line1 = (T, b, w, max, min) => { const t = 'JUST ' + b.toUpperCase(), s = T.one(t, F.tall, w, max, min); if(!s) return null; const m = met();
    return {s, two: 0, h: m.cap*s, wide: T.tw(t, F.tall(s)), html: (x, y) => capLine(T, 'moment', t, x, y, s, MINK)}; };
  // the street in the tall face, not capitals: whole, on one line, never under the reading floor
  const street = (T, t, w, max) => { const s = T.one(t, F.street, w, Math.max(max, T.FE), T.FE); if(!s) return null;
    return {s, h: s*1.12, w: T.tw(t, F.street(s)), html: (x, y) => txt('address', t, x, y, w + 2, s, 1.12, F.street, MINK)}; };
  // the city line with its zip in tracked capitals, the tracking opened so the line runs fillTo wide
  const place = (T, Li, w, k, fillTo) => { const t = OHL.place(Li); if(!t) return null;
    for(const tr of [.24, .18, .12, .07]){ const s = T.one(t, F.eye(tr), w, T.FS*1.08*clamp(k, 1, 1.3), T.FS); if(!s) continue;
      let tr2 = tr; if(fillTo) for(let q = tr; q <= .7 && T.tw(t, F.eye(q)(s)) - q*s <= Math.min(w, fillTo); q += .01) tr2 = q;
      return {h: s*1.3, wide: T.tw(t, F.eye(tr2)(s)) - tr2*s, html: (x, y) => txt('place', t, x, y, w + tr2*s + 2, s, 1.3, F.eye(tr2), INK, {small: 1})}; }
    return null; };
  // the facts, the flyer's own list: [icon, the words, the short words]
  const factList = D => { const L = D.listing, n = v => Number(v).toLocaleString('en-US'), out = [];
    if(L.beds) out.push(['bed', `${L.beds} bedroom${L.beds == 1 ? '' : 's'}`, `${L.beds} bed${L.beds == 1 ? '' : 's'}`]);
    if(L.baths){ const bt = window.BD && BD.bathsText ? BD.bathsText(L) : {main: `${L.baths} Baths`}; const m = String(bt.main || '').toLowerCase(); if(m) out.push(['bath', m, bt.half ? m : m.replace(/ full /, ' ')]); if(bt.half) out.push(['bath', String(bt.half).toLowerCase(), String(bt.half).toLowerCase()]); }
    if(L.sqft) out.push(['area', `${n(L.sqft)} square feet`, `${n(L.sqft)} sq ft`]);
    const yr = L.yearBuilt || L.year; if(yr) out.push(['cal', `Built in ${yr}`, `Built ${yr}`]);
    const lot = (OHL.factSix(L).find(([ic]) => ic === 'lot') || [])[1]; if(lot) out.push(['lot', String(lot), String(lot)]);
    if(L.stories) out.push(['floors', `${L.stories} ${L.stories == 1 ? 'story' : 'stories'}`, `${L.stories} ${L.stories == 1 ? 'story' : 'stories'}`]);
    return out; };
  // the facts on solid main discs, a hairline between the rows; cols 2: two columns, the second ending on the measure's right edge
  const discGrid = (T, list, w, k, cols, n) => { if(list.length < n || n % cols) return null; const L = list.slice(0, n), rows = n/cols, g = r2(12*T.f);
    for(const sh of [0, 1]) for(let s = r2(T.FB*1.25*clamp(k, .85, 1.5)); s >= T.FB - .01; s -= .5){ const d = r2(s*1.6), tg = s*.5, cw = f => d + tg + T.tw(f[sh ? 2 : 1], F.fact(s)) + 1;
      const cws = [...Array(cols)].map((_, j) => Math.max(...L.filter((_, i) => i % cols === j).map(cw))), sum = cws.reduce((p, q) => p + q, 0); if(sum + (cols - 1)*g > w) continue;
      const gap = cols > 1 ? (w - sum)/(cols - 1) : 0, xs = cws.map((_, j) => cws.slice(0, j).reduce((p, q) => p + q + gap, 0)), rh = r2(d + s*.5);
      return {h: rows*rh, n, s, wide: cols > 1 ? w : cws[0], html: (x, y) => [...Array(rows - 1)].map((_, r) => hair(x, y + (r + 1)*rh - .5, w)).join('')
        + L.map((f, i) => { const cx = x + xs[i % cols], cy = y + Math.floor(i/cols)*rh + (rh - d)/2;
          return `<div class="abs tcs-disc" style="left:${cx}pt;top:${cy}pt;width:${d}pt;height:${d}pt;background:${MAIN};color:${ONM}">${icon(f[0], r2(d*.6))}</div><div class="abs nw" data-slot="facts.${i}" data-lines="1" style="left:${cx + d + tg}pt;top:${cy}pt;height:${d}pt;${F.fact(s)};line-height:${d}pt;color:${INK}">${esc(f[sh ? 2 : 1])}</div>`; }).join('')}; }
    return null; };
  // the same facts as one or two lines of words (a column too short for the discs)
  const factText = (T, list, w, k) => { const J = l => l.join('  ·  ');
    for(const n of [4, 3, 2]){ const a = list.slice(0, n).map(f => f[2]); if(a.length < n) continue;
      for(const cut of [n, Math.ceil(n/2)]){ const ls = cut === n ? [a] : [a.slice(0, cut), a.slice(cut)], ss = ls.map(l => T.one(J(l), F.fact, w, T.FB*1.2*clamp(k, .9, 1.2), T.FB)); if(ss.some(s => !s)) continue; const s = Math.min(...ss);
        return {h: ls.length*s*1.45, n, text: 1, wide: Math.max(...ls.map(l => T.tw(J(l), F.fact(s)))), html: (x, y) => ls.map((l, i) => txt('facts' + (i ? '.' + i : ''), J(l), x, y + i*s*1.45, w + 2, s, 1.45, F.fact, INK)).join('')}; } }
    return null; };
  // the highlights on small main discs (the Just Listed front's list); cols: columns across a wide measure
  const tagList = D => { if(!(window.FXS && FXS.tagFacts)) return []; let t = [];
    try { t = FXS.tagFacts(D).tags || []; } catch(e){ t = []; }
    t = t.filter(x => x && !SocialSet.CONDITION.test(x)).filter((x, i, a) => !a.slice(0, i).some(u => window.SW && SW.sameFact ? SW.sameFact(x, u) : x === u));
    const rank = x => /\b(19|20)\d\d\b/.test(x) ? 0 : /^new\b|replaced|updated|remodel|renovat|added\b/i.test(x) ? 1 : 2;
    return t.map((x, i) => [rank(x), i, x]).sort((p, q) => p[0] - q[0] || p[1] - q[1]).map(x => x[2]); };
  const bullets = (T, list, w, k, rows, cols) => { cols = cols || 1; if(rows < 1) return null;
    const g = r2(12*T.f), fs0 = r2(Math.max(T.FB, T.FB*1.06*Math.min(k, 1.35)));
    for(let fs = fs0; fs >= T.FB - .01; fs -= .5){ const dot = Math.max(5, r2(fs*.5)), gp = fs*.6, iw = t => T.tw(t, F.hl(fs)) + dot + gp + 1;
      const fit = list.filter(t => iw(t) <= (cols > 1 ? w*.6 : w - 1)).slice(0, rows*cols); if(fit.length < rows*cols){ if(fs > T.FB + .01) continue; if(cols > 1 || fit.length < 2) return null; }
      const cws = [...Array(cols)].map((_, j) => Math.max(0, ...fit.filter((_, i) => i % cols === j).map(iw))), sum = cws.reduce((p, q) => p + q, 0);
      if(sum + (cols - 1)*g > w){ if(fs > T.FB + .01) continue; return null; }
      const gap = cols > 1 ? (w - sum)/(cols - 1) : 0, xs = cws.map((_, j) => cws.slice(0, j).reduce((p, q) => p + q + gap, 0));
      const rh = r2(fs*1.62), nr = Math.ceil(fit.length/cols);
      return {h: nr*rh, n: fit.length, gap, wide: cols > 1 ? w : sum, html: (x, y) => fit.map((t, i) => `<div class="tcs-bul" style="left:${x + xs[i % cols]}pt;top:${y + Math.floor(i/cols)*rh}pt;width:${cols > 1 ? cws[i % cols] + 1 : w}pt;height:${rh}pt"><i style="width:${dot}pt;height:${dot}pt;margin-right:${gp}pt"></i><span data-slot="hl.${i}" data-lines="1" style="${F.hl(fs)};line-height:${rh}pt;color:${INK}">${esc(t)}</span></div>`).join('')}; }
    return null; };

  // ---------- Just Sold: the question in the tall face and the agent's own note ----------
  const ask = (T, w, max) => { const t = Q.toUpperCase(), m = met(), s = T.one(t, F.tall, w, max, T.FB*1.15);
    if(s) return {h: m.cap*s, s, wide: T.tw(t, F.tall(s)), html: (x, y) => capLine(T, 'sold.q', t, x, y, s, MINK)};
    const s2 = T.one('THINKING ABOUT', F.tall, w, max, T.FB*1.15); if(!s2) return null; const gp = r2(s2*.2);
    return {h: 2*m.cap*s2 + gp, s: s2, wide: T.tw('THINKING ABOUT', F.tall(s2)), html: (x, y) => capLine(T, 'sold.q', 'THINKING ABOUT', x, y, s2, MINK) + capLine(T, 'sold.q2', 'SELLING?', x, y + m.cap*s2 + gp, s2, MINK)}; };
  // the note's wordings: the writer's sentences in order from the first, each in its short or long form
  const notePool = D => { if(D._tcNotes) return D._tcNotes;
    const N = (((((D.sw || {}).pc || {}).js || {}).front || {}).note || {}), S = [].concat(N.s || []).map(x => [].concat(x).map(String).filter(t => !SocialSet.CONDITION.test(t))).filter(a => a.length);
    const out = [], sh = a => a[0], lg = a => a[a.length - 1], n = Math.min(S.length, 6);
    for(let mask = 3; mask < (1 << n); mask += 2){ const run = S.filter((_, i) => i < n && (mask & (1 << i))); out.push(run.map(sh).join(' '), run.map(lg).join(' ')); if(run.length > 1) out.push(run.map((a, i) => i === 0 ? lg(a) : sh(a)).join(' ')); }
    out.push(SocialSet.SOLD_POST);
    return (D._tcNotes = out.filter((t, i, a) => a.indexOf(t) === i)); };
  // the fullest wording that sets in maxN lines or fewer at width w: every line 80%+ and the last 90%+ of the measure (owner 11/8),
  // the measure narrowed a little or the type raised to get there
  const pickNote = (T, D, w, s0, maxN, grow) => { const list = notePool(D); let best = null; T.pn = T.pn || {}; const key = [Math.round(w*2), s0, maxN, grow ? 1 : 0].join('|'); if(key in T.pn) return T.pn[key];
    for(const m of (grow ? [1, .96, .92] : [1, .94, .88, .82])) for(const s of [s0, r2(s0*1.06), r2(s0*1.12)].concat(grow ? [r2(s0*1.2), r2(s0*1.3), r2(s0*1.4)] : [])) for(const t of list){ const ww = w*m, r = T.rows(t, F.body(s), ww, s*1.42); if(r.n > maxN) continue;
      if(r.n === 1 ? r.wide < .9*ww : (r.last < .9*ww || r.ws.slice(0, -1).some(x => x < .8*ww))) continue;
      const sc = r.n*100 + m*30 - (s - s0)*3 + t.length*.05 - (t === SocialSet.SOLD_POST ? 60 : 0); if(!best || sc > best.sc) best = {t, n: r.n, s, w: ww, sc}; }
    if(!best) return (T.pn[key] = null);
    T.pn[key] = best; best.h = best.n*best.s*1.42 + best.s*.15;
    best.html = (x, y) => txt('sold.note', best.t, x, y, best.w, best.s, 1.42, F.body, TEXT, {n: best.n});
    return best; };
  // Just Listed: the writer's lines (the house's story and what is nearby): the sentences in order, the first always kept, that fill
  // maxN lines or fewer at width w, every line 80%+ and the last 90%+ of the measure (owner 11/8)
  const writeUp = (T, D, w, s0, maxN) => { T.wu = T.wu || {}; const key = [Math.round(w), s0, maxN].join('|'); if(key in T.wu) return T.wu[key];
    const pool = SocialSet.sentences(D, Ivory.facts(D.listing)).slice(0, 7), near = /\bmiles?\b/i; let best = null;
    for(let mask = 1; mask < (1 << pool.length); mask += 2){ const pk = pool.filter((_, i) => mask & (1 << i)); if(pk.length > 4) continue; const t = pk.join(' ');
      for(const m of [1, .96, .92]) for(const s of [s0, r2(s0*1.06), r2(s0*1.12)]){ const r = T.rows(t, F.body(s), w*m, s*1.42); if(r.n > maxN || r.n < 2) continue;
        if(r.last < .9*w*m || r.ws.slice(0, -1).some(x => x < .8*w*m)) continue;
        const sc = r.n*100 + (near.test(t) ? 80 : 0) + m*20 - (s - s0)*2 + t.length*.1; if(!best || sc > best.sc) best = {t, pk, n: r.n, s, w: w*m, sc}; } }
    if(best){ best.h = best.n*best.s*1.42 + best.s*.15;
      best.html = (x, y) => txt('writeup', best.t, x + (w - best.w)/2, y, best.w, best.s, 1.42, F.body, TEXT, {n: best.n}); }
    return (T.wu[key] = best); };
  // the white box with the main line
  const box = (T, x, y, w, h) => rect(x, y, w, h, `background:#fff;border:${T.BL}pt solid ${MAIN};box-sizing:border-box`);

  // ---------- the agent on the plinth: the square headshot, the name in the tall face over the number, REALTOR(R), the one logo
  // centered in the room beside them ----------
  const agent = (D, T, w, k) => {
    const A = D.agent || {}, hsOn = OHL.cardMode(D) === 'headshot' && !!A.headshot, nar = A.nar || /realtor/i.test(A.designation || ''), gap = r2(10*T.f), kk = clamp(k, .75, 1.35);
    const dark = !(window.TC && TC.k && TC.k.onMain && String(TC.k.onMain).toLowerCase() !== '#ffffff');
    // the lines in a measure cw: the name, the number, REALTOR(R) beside the number, else beside the name, else on its own line
    const lines = cw => { const ps = T.one(A.phone || '', F.phone, cw, T.FB*1.15*kk, T.FB), ns = T.one(A.name || '', F.street, cw, T.FB*1.8*kk, T.FB*1.25), ds = r2(Math.max(T.FS, T.FS*Math.min(kk, 1.15))); if(!ps || !ns) return null;
      const nW = T.tw(A.name || '', F.street(ns)), pW = T.tw(A.phone || '', F.phone(ps)), dW = nar ? T.tw('REALTOR®', F.desig(ds)) : 0; if(dW > cw) return null;
      const at = !nar ? '' : pW + ps*.7 + dW <= cw ? 'phone' : nW + ns*.5 + dW <= cw ? 'name' : 'own';
      const nh = ns*1.14, th = nh + (at === 'own' ? ds*1.4 : 0) + ps*1.28, wide = Math.max(nW + (at === 'name' ? ns*.5 + dW : 0), pW + (at === 'phone' ? ps*.7 + dW : 0), at === 'own' ? dW : 0);
      return {th, wide, ns, html: (x, y) => { const py = y + nh + (at === 'own' ? ds*1.4 : 0);
        return txt('agent.name', A.name || '', x, y, nW + 2, ns, 1.14, F.street, ONM) + txt('agent.phone', A.phone || '', x, py, pW + 2, ps, 1.28, F.phone, ONM)
          + (at === 'phone' ? txt('agent.desig', 'REALTOR®', x + pW + ps*.7, py + ps*1.28*.79 - ds*1.3*.79, dW + 2, ds, 1.3, F.desig, ONM, {small: 1})
            : at === 'name' ? txt('agent.desig', 'REALTOR®', x + nW + ns*.5, y + nh*.8 - ds*1.3*.79, dW + 2, ds, 1.3, F.desig, ONM, {small: 1})
              : at === 'own' ? txt('agent.desig', 'REALTOR®', x, y + nh, dW + 2, ds, 1.3, F.desig, ONM, {small: 1}) : ''); }}; };
    const hsW = hsOn ? Math.round((T.FB*1.8*kk*1.14 + T.FB*1.15*kk*1.28)*.92) : 0, tx = hsOn ? hsW + gap : 0;
    const lmin = Math.max(34*T.f, w*.22), L = lines(w - tx - lmin - gap*1.5); if(!L) return null;
    const th = Math.max(L.th, hsW), lx = tx + L.wide + gap*1.5, lw = w - lx, lh = Math.min(th, Math.max(L.th*.9, lw/4.2));
    return {h: th, html: (x, y) => (hsOn ? `<div class="abs tcs-hs" style="left:${x}pt;top:${y}pt;width:${hsW}pt;height:${th}pt"><img src="${esc(A.headshot)}" alt=""></div>` : '') + L.html(x + tx, y + (th - L.th)/2)
      + `<div class="abs tcs-logo" style="left:${x + lx}pt;top:${y + (th - lh)/2}pt;width:${lw}pt;height:${lh}pt;color:${ONM}">${OHL.logo(D, dark ? 'dark' : 'light', '')}</div>`};
  };

  // a column of blocks set from the top, the room left over opened evenly between them (never more than `open` at each)
  const flow = (blocks, x, y, room, open) => { blocks = blocks.filter(b => b && b[0]); if(!blocks.length) return '';
    const tot = blocks.reduce((s, [b, g]) => s + b.h + g, 0), e = Math.max(0, Math.min(open == null ? 1e9 : open, (room - tot)/(blocks.length + 1))); let yy = y + (room - tot - e*(blocks.length - 1))/2, h = '';
    blocks.forEach(([b, g], i) => { yy += g + (i ? e : 0); h += b.html(x, yy); yy += b.h; }); return h; };
  const total = blocks => blocks.filter(b => b && b[0]).reduce((s, [b, g]) => s + b.h + g, 0);
  const plinth = (T, W, y, bandH, ag, pad, over) => rect(0, y, W, bandH + (over || 0), `background:${MAIN}`) + ag.html(pad, y + (bandH - ag.h)/2);

  const TS = {};
  // ================= post, pin, story, square =================
  // The Just Sold postcard front turned upright: the house across the head, one gutter in, laid over the column. Under it the
  // column holds JUST over LISTED / SOLD and the 2 pt rule; beside it on the paper the street, the city line, a hairline and the
  // facts on their discs (Just Sold: the question in the tall face). The white box with the main line runs across both and holds
  // the writer's lines and the highlights (Just Sold: the agent's note). The plinth carries the agent along the foot. A story's
  // foot is a row of rooms on the gutters (no words in its top and bottom 250 px).
  const tall = (D, L, W, H, shape) => {
    const T = kit(D, shape), {f, FE, FB, M} = T, X = heroKit(D, T), Li = D.listing, sold = D.piece.moment === 'js', story = shape === 'story', b = sold ? 'Sold' : 'Listed';
    const pad = r2(15*f), g = r2(8*f), gv = r2(10*f), PW = W - 2*M, bp = r2(10*f), mw = PW - 2*bp, BOT = story ? H - Math.max(96, r2(100*f)) : H;
    const tags = sold ? [] : tagList(D), P = sold ? [] : factList(D), same = (a, c) => window.SW && SW.sameFact ? SW.sameFact(a, c) : false;
    const build = (k, o) => {
      const ag = agent(D, T, W - 2*pad, k); if(!ag) return null;
      const bandH = ag.h + 2*r2(8*f*clamp(k, .8, 1.25));
      const st = stack(T, b, r2((W - 2*pad)*o.wk), FE*6, FE*1.5); if(!st) return null;
      const tw = st.wide, CR = r2(pad + tw + gv), rx = CR + gv, rw = W - pad - rx; if(rw < 80*f) return null;
      const sr = street(T, Li.address, rw, Math.min(st.s*.85, FE*2.6)), pl = sr && place(T, Li, rw, k, sr.w); if(!pl) return null;
      const left = [[st, 0], [ruleB(T, tw), g*1.1]], leftH = total(left), headH = sr.h + g*.1 + pl.h + g*.7 + 1 + g*.7;
      let last, wu = null, bul = null, note = null;
      if(!sold){ let bd = 1e9; last = null;
        for(const [c, n] of [[2, 6], [2, 4], [1, 5], [1, 4], [1, 3]]){ const t = discGrid(T, P, rw, k, c, n); if(!t) continue; const d = Math.abs(headH + t.h - leftH) - n*1.5*f; if(d < bd){ bd = d; last = t; } }
        if(!last) return null;
        if(o.wl){ wu = writeUp(T, D, mw, r2(Math.max(FB, FB*1.03*Math.min(k, 1.3))), o.wl); if(!wu) return null; }
        if(o.bul){ const tg = wu ? tags.filter(t => !wu.pk.some(x => same(t, x))) : tags, b3 = bullets(T, tg, mw, k, o.bul, 3), b2 = bullets(T, tg, mw, k, o.bul, 2); bul = b3 && (!b2 || b3.gap <= b2.gap) ? b3 : b2; if(!bul) return null; }
      } else {
        last = ask(T, rw, Math.min(st.s*.6, FE*2.2)); if(!last) return null;
        const s0 = r2(Math.max(FB*(story || shape === 'pin' ? 1.25 : 1), FB*1.02*Math.min(k, 1.5)));
        note = pickNote(T, D, mw, s0, o.nl, true) || pickNote(T, D, mw, s0, o.nl); if(!note || (note.n < 2 && o.nl > 1)) return null;
      }
      const right = [[sr, 0], [pl, g*.1], [hairB(rw), g*.7], [last, g*.7]], rightH = total(right), pairH = Math.max(leftH, rightH);
      const inner = (wu ? wu.h : 0) + (bul ? (wu ? g*.7 : 0) + bul.h : 0) + (note ? note.h : 0), boxH = inner ? inner + 2*bp - (bul ? 0 : FB*.15) : 0;
      const textH = g*1.5 + pairH + g*1.5 + (boxH ? boxH + g*1.3 : 0);
      return {ag, bandH, st, tw, CR, rx, rw, left, right, leftH, rightH, pairH, wu, bul, note, boxH, slack: Math.max(0, rw - Math.max(sr.w, last.wide || 0)), room: BOT - M - textH - bandH};
    };
    const opts = sold ? [5, 4, 3, 2, 1].map(nl => ({nl})) : shape === 'square' ? [{wl: 2, bul: 0}, {wl: 0, bul: 1}, {wl: 0, bul: 0}] : shape === 'post' ? [{wl: 3, bul: 1}, {wl: 2, bul: 1}, {wl: 3, bul: 0}, {wl: 2, bul: 0}, {wl: 0, bul: 1}] : [{wl: 3, bul: 2}, {wl: 3, bul: 1}, {wl: 2, bul: 1}, {wl: 3, bul: 0}, {wl: 2, bul: 0}];
    const KMAX = 2.2, KMIN = .7, need = Math.min(X.nat(PW), X.min(PW) + (story ? 1 : .6)*(X.nat(PW) - X.min(PW))), capH = Math.ceil(X.nat(PW)*1.05);
    let pick = null;
    for(const o0 of opts) for(const wk of [.56, .5, .44, .38, .32, .26]){ const o = Object.assign({wk}, o0);
      for(let k = KMAX; k >= KMIN - .001; k -= .1){ const B = build(k, o); if(!B || B.room < (k < KMIN + .05 ? X.min(PW) : need)) continue;
        const sc = Math.min(k, 1.5)*.6 + (o.bul || 0)*.25 + (o.wl || 0)*.35 + (o.nl || 0)*.3 + B.st.s/FE*.5 - Math.abs(B.leftH - B.rightH)/B.pairH*2.5 - B.slack/W*5 - Math.max(0, B.room - capH)/H*8;
        if(!pick || sc > pick.sc) pick = {o, k, sc}; break; } }
    // nothing leaves the house its room at these sizes: the smallest type, the fewest lines, and the gallery takes what is left
    if(!pick) for(const o of (sold ? [{nl: 2, wk: .38}, {nl: 2, wk: .3}, {nl: 1, wk: .3}] : [{wl: 0, bul: 0, wk: .38}, {wl: 0, bul: 0, wk: .3}, {wl: 0, bul: 0, wk: .24}])){ const B = build(KMIN, o); if(B && B.room > 60*f){ pick = {o, k: KMIN}; break; } }
    if(!pick){ T.done(); return CSS; }
    const B = build(pick.k, pick.o);
    // the house: as tall as the room allows while it stands whole; a room too short for it narrows the photo and a room stands beside it
    let room = B.room, pwF = PW, ph;
    if(room < X.min(PW)){ pwF = Math.floor(PW*room/X.min(PW)); ph = X.tallest(pwF, room) || room; } else ph = X.tallest(PW, Math.min(room, capH)) || Math.min(room, X.nat(PW));
    const sideW = PW - pwF - M, sidePh = sideW >= 44*f ? X.side() : null, e = Math.max(0, room - ph)/3, yF = BOT - B.bandH;
    let h = CSS + rect(0, 0, B.CR, story ? H : yF, `background:${COL}`);
    h += (sidePh ? X.shot(sidePh, M + pwF + M, M, sideW, ph) : '') + X.shot(X.id, sidePh ? M : M + (PW - pwF)/2, M, pwF, ph);
    let y = M + ph + g*1.5 + e;
    h += flow(B.left, pad, y, B.pairH, g*1.5) + flow(B.right, B.rx, y, B.pairH, g*1.2);
    y += B.pairH + g*1.5 + e;
    if(B.boxH){ h += box(T, M, y, PW, B.boxH); let yy = y + bp;
      if(B.wu){ h += B.wu.html(M + bp, yy); yy += B.wu.h + g*.7; }
      if(B.bul) h += B.bul.html(M + bp, yy);
      if(B.note) h += B.note.html(M + bp + (mw - B.note.w)/2, yy); }
    h += plinth(T, W, yF, B.bandH, B.ag, pad, story ? 0 : 1);
    if(story) h += X.strip(M, BOT + M, PW, H - BOT - 2*M, 3);
    T.done();
    return h;
  };

  // ================= wide (X) and Google Business Profile =================
  // The Just Listed postcard front: the column at the left, the full height down to the plinth, holds one flush-left stack: the
  // tall capitals (stacked where the column holds them with everything else, on one line where it does not), the street, the city
  // line, the 2 pt rule, the facts on their discs with hairlines between the rows, the highlights. The gallery stands beside it one
  // gutter in: the house whole, rooms under it where the frame is taller than the house. The plinth runs under both with the agent.
  // Just Sold: the same column holds the capitals, the street, the city line, the rule, the question and the agent's note.
  const side = (D, L, W, H, shape) => {
    const T = kit(D, shape), {f, FE, FB, M} = T, X = heroKit(D, T), Li = D.listing, sold = D.piece.moment === 'js', wide = shape === 'wide', b = sold ? 'Sold' : 'Listed';
    const pad = r2(Math.min(15*f, W*.032)), pv = r2(Math.min(13*f, H*.04)), g = r2(Math.min(8*f, H*.026)), gv = r2(Math.min(10*f, W*.02)), P = sold ? [] : factList(D), tags = sold ? [] : tagList(D);
    const agB = agent(D, T, W - 2*pad, wide ? .8 : .95); if(!agB){ T.done(); return null; }
    const bandH = agB.h + 2*r2((wide ? 3.5 : 6)*f), Hz = H - bandH, room = Hz - 2*pv;
    let pick = null; const take = c => { if(!pick || c.sc > pick.sc) pick = c; };
    for(let fr = .64; fr >= .3 - .001; fr -= .02){
      const gw = Math.round(W*fr) - M, gx = W - M - gw, CR = gx - M, tw = CR - pad - gv; if(tw < 76*f) continue;
      const pb = X.block(gw, Hz - 2*M); if(!pb) continue;
      const area = gw*(Hz - 2*M)/(W*H);
      for(const two of [1, 0]){ const hd = two ? stack(T, b, tw, FE*8, FE*1.5) : line1(T, b, tw, FE*8, FE); if(!hd) continue;
        // the city line stands under the street wherever the column holds it (always on Just Listed)
        for(const wp of (sold ? [1, 0] : [1])){
        const st = street(T, Li.address, tw, Math.min(hd.s*.85, FE*2.4)), pl = st && place(T, Li, tw, 1, tw); if(!pl) continue;
        const head = [[hd, 0], [st, g*.7], [wp ? pl : null, 0], [ruleB(T, tw), g*.8]], slackH = Math.max(0, tw - hd.wide - 6*f) + Math.max(0, tw - st.w - 6*f);
        for(const k of [1.4, 1.2, 1, .85]){
          if(!sold){
            for(const nf of [5, 4, 3, 2, 0]) for(const nb of (wide ? [0] : [3, 2, 0])){
              const fc = nf ? discGrid(T, P, tw, k, 1, nf) : factText(T, P, tw, k); if(!fc) continue;
              const bul = nb ? bullets(T, tags, tw, k, nb, 1) : null; if(nb && (!bul || bul.n < nb)) continue;
              const blocks = head.concat([[fc, g*.9]], bul ? [[hairB(tw), g*.7], [bul, g*.5]] : []), left = room - total(blocks); if(left < 0) continue;
              take({blocks, gw, gx, CR, pb, sc: area*300 + k*26 + hd.s/FE*8 + two*30 + (nf ? nf*24 : fc.n*17) + nb*13 - left*2.6 - slackH*1.2 - Math.min(40, Math.max(0, tw - fc.wide - 20*f)*.4) - (bul ? Math.max(0, tw - bul.wide - 24*f)*1.5 : 0) - (pb.strip ? 10 : 0)}); }
          } else {
            // the question stands over the note wherever the column holds both; the agent's own words come before the question
            for(const wq of [1, 0]){
            const q = wq ? ask(T, tw, Math.min(hd.s*.62, FE*1.5*k)) : none; if(!q) continue;
            const s0 = r2(Math.max(FB, FB*1.02*Math.min(k, 1.2)));
            for(let nl = 8; nl >= 1; nl--){ const nt = pickNote(T, D, tw, s0, nl, true) || pickNote(T, D, tw, s0, nl); if(!nt) break;
              const blocks = head.concat(wq ? [[q, g*1.1], [nt, g*.5]] : [[nt, g*.9]]), left = room - total(blocks); if(left < 0) continue;
              const stock = nt.t === SocialSet.SOLD_POST;
              take({blocks, gw, gx, CR, pb, sc: wp*40 + wq*60 + area*260 + k*24 + hd.s/FE*8 + two*30 + Math.min(nt.n, 6)*15 + Math.min(nt.t.length, 240)*.1 - (stock ? 400 : 0) - left*2.8 - slackH*1.2 - (wq ? Math.max(0, tw - q.wide - 10*f)*.5 : 0) - (pb.strip ? 10 : 0)}); break; } }
          }
        }
        }
      }
    }
    if(!pick){ T.done(); return null; }
    const h = CSS + rect(0, 0, pick.CR, Hz, `background:${COL}`) + pick.pb.html(pick.gx, M) + flow(pick.blocks, pad, pv, room, g*1.8) + plinth(T, W, Hz, bandH, agB, pad, 1);
    T.done();
    return h;
  };
  TS.portrait = (D, L, W, H, shape) => tall(D, L, W, H, shape);
  TS.landscape = (D, L, W, H, shape) => side(D, L, W, H, shape) || tall(D, L, W, H, shape);

  // ================= carousel photo slides: the room one gutter in, laid over the column; at the foot the column holds
  // JUST LISTED / JUST SOLD over the 2 pt rule, and the street and the city line stand beside it on the paper =================
  TS.slide = (D, L, W, H) => {
    const T = kit(D, 'slide'), {f, FE, M} = T, X = heroKit(D, T), pad = r2(15*f), g = r2(8*f), gv = r2(10*f), w = W - 2*pad, Li = D.listing, b = D.piece.moment === 'js' ? 'Sold' : 'Listed';
    let best = null;
    for(let z = FE*2.8; z >= FE - .01; z -= 1){ const wl = line1(T, b, w*.6, z, FE); if(!wl) continue;
      const CR = r2(pad + wl.wide + gv), rx = CR + gv, rw = W - pad - rx, st = street(T, Li.address, rw, Math.max(FE, wl.s*.95)), pl = st && place(T, Li, rw, 1, st.w); if(!pl) continue;
      const sc = wl.s - (rw - Math.max(st.w, pl.wide))*2; if(!best || sc > best.sc) best = {wl, st, pl, CR, rx, sc}; }
    let foot, draw, CR;
    if(best){ const {wl, st, pl} = best, lh = wl.h + g*.9 + T.R2, rh = st.h + pl.h, rowH = Math.max(lh, rh); CR = best.CR; foot = g*1.7 + rowH + g*1.7;
      draw = y => wl.html(pad, y + (rowH - lh)/2) + ruleB(T, wl.wide).html(pad, y + (rowH - lh)/2 + wl.h + g*.9) + st.html(best.rx, y + (rowH - rh)/2) + pl.html(best.rx, y + (rowH - rh)/2 + st.h); }
    else { const wl = line1(T, b, w, FE*2, FE) || none, st = street(T, Li.address, w, FE*1.3) || none; CR = W; foot = g*1.7 + wl.h + g*.9 + T.R2 + g*.7 + st.h + g*1.5;
      draw = y => wl.html(pad, y) + ruleB(T, w).html(pad, y + wl.h + g*.9) + st.html(pad, y + wl.h + g*.9 + T.R2 + g*.7); }
    const ph = H - M - foot, h = CSS + rect(0, 0, CR, H + 1, `background:${COL}`) + X.shot(D.piece.photo, M, M, W - 2*M, ph) + draw(M + ph + g*1.7);
    T.done();
    return h;
  };
  window.TCSocial = TS;
})();

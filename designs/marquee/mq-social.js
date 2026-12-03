/* templates/marquee/mq-social.js: Marquee's own Just Listed and Just Sold social images (owner 11/18/2026: every follow-on
   piece matches its set's main pieces; owner 12/1/2026: build the missing socials in each set's design language). Plugs into
   templates/_shared/socialset.js (fonts, data, the checks) and replaces its three layouts for this set only; nothing shared changes.

   Read off the approved Marquee pieces (postcard.html, mq-layout.js's cover and flyer front, mq-tokens.css, mq-marks.css, mq.js):
     - the brand kit's MAIN color as the field, edge to edge, type in the field's own white (MQ.brand)
     - the one poster line in Anton capitals, as large as its block holds: JUST LISTED / JUST SOLD on ONE line with the street in
       Anton right under it, set as wide as the word above it so no empty corner stands beside it (the postcard fronts; the street
       in the type color on Just Listed, in the accent on Just Sold, as the two fronts set it)
     - the LEAF: the kit's dark as a panel at the right of the poster block (the cover's and the flyer front's leaf). On Just
       Listed it holds the house's numbers as Anton numerals in the accent, each over its tracked caps label, thin lines between
       them (the flyer front's leaf; across a wide image the numbers run in one row under the house, as the Just Listed
       postcard's leaf band). On Just Sold it holds the agent (the postcard's "the leaf holds the numbers or the agent")
     - the SEAM: the accent line, edge to edge, wherever a block meets a photo (.mq-seam)
     - the place in tracked Work Sans 700 accent caps (.mq-kk); Work Sans for everything that is not the poster line
     - the highlights each on a small accent square (the Just Listed front's list); hairlines at .mq-rule
     - Just Sold: P51's white box with its accent line, THINKING ABOUT SELLING? in Anton in the main color centered at its head and
       the agent's note in dark type under it (the Just Sold front's box)
     - the agent as the fronts set it: the name in Anton capitals, REALTOR(R) in tracked accent caps beside the number, the one
       logo; the headshot (where the agent shows one) and a story's two rooms in the sign-in sheet's thin frame (.mq-pf)
   Rules carried: no price, no broker address, no beds/baths/square feet on Just Sold and a seller note on every Just Sold image,
   the whole house in every frame (never cropped past its outline), every note and write-up line 80%+ and the last 90%+ of its
   measure, text at the phone floors of templates/_shared/readsize.js, the street never shortened or split.
   One exception to the usual content, by room only: a wide (X) Just Sold image whose street is too long for the house's caption
   sets the street under JUST SOLD in the column and leaves the city line off (Just Sold needs the street, not the city line). */
(function(){
  const K = .375, SHOWN = {wide: 330, gbp: 360}, r2 = v => Math.round(v*2)/2, esc = s => Ivory.esc(s);
  const AN = "'Anton'", WS = "'WorkSans'";
  const ON = 'var(--mq-on)', SOFT = 'var(--mq-soft)', ACC = 'var(--mq-accent)', RULE = 'var(--mq-rule)';
  const DARK = 'var(--mq-dark)', OND = 'var(--mq-on-dark)', ACCD = 'var(--mq-acc-dark)', BOXLINE = 'var(--mq-box-line)', MAININK = 'var(--mq-main-ink)', BOXINK = '#1b1b1b';
  const LRULE = `color-mix(in srgb, ${OND} 40%, transparent)`;
  const Q = 'Thinking about selling?';
  const F = {
    word: s => `font:400 ${s}pt ${AN};text-transform:uppercase;letter-spacing:${(s*.012).toFixed(2)}pt`,
    eye: tr => s => `font:700 ${s}pt ${WS};text-transform:uppercase;letter-spacing:${(s*tr).toFixed(2)}pt`,
    caps: s => `font:700 ${s}pt ${WS};text-transform:uppercase;letter-spacing:${(s*.14).toFixed(2)}pt`,
    num: s => `font:400 ${s}pt ${AN};letter-spacing:${(s*.01).toFixed(2)}pt`,
    body: s => `font:400 ${s}pt ${WS}`,
    bul: s => `font:600 ${s}pt ${WS}`,
    name: s => `font:400 ${s}pt ${AN};text-transform:uppercase;letter-spacing:${(s*.02).toFixed(2)}pt`,
    phone: s => `font:600 ${s}pt ${WS};letter-spacing:${(s*.02).toFixed(2)}pt`,
  };
  F.street = F.word; F.q = F.word;
  const CSS = `<style>
    .ss .mqs-logo .logo{width:100%;height:100%;display:flex;align-items:center;justify-content:flex-end}
    .ss .mqs-logo.c .logo{justify-content:center}
    .ss .mqs-logo img{max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;display:block}
    .ss .mqs-logo .text{font:700 12pt/1.15 ${WS};text-align:right;color:inherit}
    .ss .mqs-logo.c .text{text-align:center}
    .ss .mqs-hs{position:absolute;overflow:hidden;box-sizing:border-box}.ss .mqs-hs img{width:100%;height:100%;object-fit:cover;object-position:center 22%;display:block}
    .ss .mqs-w{position:absolute;white-space:nowrap}
    .ss .mqs-bul{position:absolute;white-space:nowrap;overflow:hidden;display:flex;align-items:center}
    .ss .mqs-bul i{background:${ACC};flex:none;display:block}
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
  // Anton capitals, measured on the page: the cap height and where the baseline falls in a line box as tall as the type (em)
  const METS = {};
  const metOf = font => { if(METS[font]) return METS[font]; const c = document.createElement('canvas').getContext('2d'); c.font = `${font.replace('$', '200px')}`;
    const p = document.createElement('div'); p.style.cssText = `position:absolute;left:-9999px;top:0;font:${font.replace('$', '200px')};line-height:200px;white-space:nowrap`;
    p.innerHTML = 'H<span style="display:inline-block;width:0;height:0"></span>'; document.body.appendChild(p);
    const base = (p.lastChild.getBoundingClientRect().bottom - p.getBoundingClientRect().top)/200; p.remove();
    return (METS[font] = {cap: c.measureText('H').actualBoundingBoxAscent/200, base}); };
  const met = () => metOf(`400 $ ${AN}`);
  const rect = (x, y, w, h, css) => `<div class="abs" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt;${css}"></div>`;
  const hair = (x, y, w) => rect(x, y, w, 1, `background:${RULE}`);
  const seamH = (x0, x1, y, th) => rect(x0, y - th/2, x1 - x0, th, `background:${ACC};z-index:3`), seamV = (x, y0, y1, th) => rect(x - th/2, y0, th, y1 - y0, `background:${ACC};z-index:3`);
  const txt = (slot, t, x, y, w, s, lhK, face, color, o) => { o = o || {}; const n = o.n || 1;
    return `<div class="abs ${n > 1 ? 'wr' : 'nw'}" data-slot="${slot}" data-lines="${n}"${o.small ? ' data-small="1"' : ''} style="left:${x}pt;top:${y}pt;width:${w}pt;height:${n*s*lhK + (n > 1 ? s*.15 : 0)}pt;${face(s)};line-height:${s*lhK}pt;color:${color};text-align:${o.align || 'left'};${o.css || ''}">${o.html || esc(t)}</div>`; };
  // one line of Anton set by its ink: the top of the capitals at y, the block as tall as the capitals; W0: centered in that width
  const ink = (T, slot, t, s, color, face) => { face = face || F.word; const m = met(), w = T.tw(t, face(s));
    return {s, w, wide: w, h: m.cap*s, html: (x, y, W0) => `<div class="mqs-w" data-slot="${slot}" data-lines="1" style="left:${W0 != null ? x + (W0 - w)/2 : x}pt;top:${y - (m.base - m.cap)*s}pt;width:${w + s*.06}pt;height:${s}pt;${face(s)};line-height:${s}pt;color:${color}">${esc(t)}</div>`}; };
  const none = {h: 0, html: () => ''};
  const tone = (D, leaf) => { const k = window.MQ && MQ.colors ? MQ.colors(D) : {}; return !window.MQ || MQ.on(leaf ? k.dark : k.main) === '#ffffff' ? 'dark' : 'light'; };

  // ---------- the house ----------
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
    X.frame = (pid, x, y, w, h) => { if(pid === id) X.focus(w, h); return `<div class="abs" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt">${OHL.photo(D, pid, `left:0;top:0;width:${w}pt;height:${h}pt`)}</div>`; };
    const rooms = n => { const all = window.OHEmail ? OHEmail.support(D, id, n + 6) : OHL.photos(D).filter(p => p !== id && !Ivory.fullHouse(D, p)), root = p => String((D.photos[p] || {}).tags || p).split(',')[0].trim().toLowerCase().replace(/[\s\d]+$/, '').replace(/b$/, ''), ids = [];
      all.forEach(p => { if(ids.length < n && !Ivory.fullHouse(D, p) && !ids.some(q => root(q) === root(p))) ids.push(p); }); return ids; };
    X.side = () => rooms(1)[0] || null;
    // two rooms side by side in the sign-in sheet's thin frame (the cover's pair of framed rooms)
    X.pair = (x, y, w, h, gap) => { const ids = rooms(2); if(!ids.length || h < 30) return ''; const cw = (w - (ids.length - 1)*gap)/ids.length, bw = Math.max(1.5, r2(1.5*f));
      return ids.map((p, i) => X.frame(p, x + i*(cw + gap), y, cw, h) + rect(x + i*(cw + gap), y, cw, h, `border:${bw}pt solid ${ON};box-sizing:border-box;z-index:2`)).join(''); };
    return X;
  };

  // ---------- words ----------
  // JUST LISTED / JUST SOLD on one line in Anton capitals, as wide as its column holds
  const wordLine = (T, b, w, max, min) => { const t = 'Just ' + b, s = T.one(t, F.word, w - 1, max, min); return s ? ink(T, 'moment', t, s, ON) : null; };
  // the street in Anton capitals on one line, never shortened and never split, no larger than the word above it
  const streetLine = (T, Li, w, max, color) => { const t = String(Li.address || ''), s = T.one(t, F.street, w - 1, Math.max(max, T.FE), T.FE); return s ? ink(T, 'address', t, s, color || ON) : null; };
  // the city line with its zip in tracked caps (.mq-kk). fillTo: the tracking opened so the line runs that width.
  const placeLine = (T, Li, w, k, color, fillTo) => { const t = OHL.place(Li);
    for(const tr of [.3, .22, .14, .07]){ const s = T.one(t, F.eye(tr), w, T.FS*1.08*Math.min(Math.max(k, 1), 1.3), T.FS); if(!s) continue;
      let tr2 = tr; if(fillTo) for(let q = tr; q <= .5 && T.tw(t, F.eye(q)(s)) <= Math.min(w, fillTo); q += .01) tr2 = q;
      const wide = T.tw(t, F.eye(tr2)(s));
      return {h: s*1.3, wide, html: (x, y, W0) => txt('place', t, W0 != null ? x + (W0 - wide)/2 : x, y, Math.min(w, wide + 2), s, 1.3, F.eye(tr2), color, {small: 1})}; }
    return null; };
  // the house's numbers: [numeral, short caps label]
  const parts = D => { const L = D.listing, n = v => Number(v).toLocaleString('en-US'), out = [];
    if(L.beds) out.push([String(L.beds), L.beds == 1 ? 'Bed' : 'Beds']);
    if(L.baths){ const bt = window.BD && BD.bathsText ? BD.bathsText(L) : {main: `${L.baths} Full Baths`};
      [bt.main, bt.half].filter(Boolean).forEach(t => { const m = /^([\d.,½]+)\s+(.*)$/.exec(String(t)); if(m) out.push([m[1], bt.half ? m[2] : m[2].replace(/^Full\s+/i, '')]); }); }
    if(L.sqft) out.push([n(L.sqft), 'Sq Ft']);
    const yr = L.yearBuilt || L.year; if(yr) out.push([String(yr), 'Built']);
    if(L.stories) out.push([String(L.stories), L.stories == 1 ? 'Story' : 'Stories']);
    return out; };
  // the leaf's cells: an Anton numeral in the accent over its tracked caps label, centered in its cell, thin lines between cells.
  // The numerals are one size, as large as the cell holds. cols x rows cells in a box w x h (no h: the natural height at size k).
  const leaf = (T, list, w, h, cols, k) => { if(!list.length) return null; const n = list.length, rows = Math.ceil(n/cols), m = met(), f = T.f;
    const cw = w/cols, inner = cw - r2(12*f), ls = T.FS; let tr = .14;
    const lab = q => s => `font:700 ${s}pt ${WS};text-transform:uppercase;letter-spacing:${(s*q).toFixed(2)}pt`;
    for(; tr >= .03 && list.some(([, b]) => T.tw(b, lab(tr)(ls)) > inner); tr -= .03);
    if(list.some(([, b]) => T.tw(b, lab(tr)(ls)) > inner)) return null;
    const lh = ls*1.25, pc = r2(5*f), gk = .11, g0 = Math.max(ls*.3, 3.2);   // a comma's tail stays 3 pt clear of the label
    let ns = Math.min(...list.map(([a]) => T.one(a, F.num, inner, T.FB*4.5, T.FB) || 0)); if(!ns) return null;
    if(h == null){ ns = Math.min(ns, r2(T.FB*1.9*Math.max(.8, Math.min(k || 1, 1.6)))); h = rows*((m.cap + gk)*ns + g0 + lh + 2*pc); }
    const ch = h/rows; ns = r2(Math.min(ns, (ch - 2*pc - g0 - lh)/(m.cap + gk)) - .25); if(ns < T.FB*1.15) return null;
    const gp = g0 + gk*ns;
    const content = m.cap*ns + gp + lh, blank = ch - content;
    return {h, ns, n, blank, html: (x, y) => { let s = '';
      list.forEach(([a, b], i) => { const cx = x + (i % cols)*cw, cy = y + Math.floor(i/cols)*ch, t0 = cy + (ch - content)/2, nb = ink(T, `facts.${i}`, a, ns, ACCD, F.num), lw = T.tw(b, lab(tr)(ls));
        if(i % cols) s += rect(cx - .5, cy + ch*.2, 1, ch*.6, `background:${LRULE}`);
        if(i >= cols && cols === 1) s += rect(cx + cw*.2, cy - .5, cw*.6, 1, `background:${LRULE}`);
        if(i >= cols && cols > 1 && i % cols === 0) s += rect(x + cw*.1, cy - .5, w - cw*.2, 1, `background:${LRULE}`);
        s += nb.html(cx, t0, cw) + txt(`facts.${i}.l`, b, cx + (cw - lw)/2, t0 + m.cap*ns + gp, lw + 2, ls, 1.25, lab(tr), OND, {small: 1}); });
      return s; }}; };
  // the highlights each on a small accent square (the Just Listed front's list); cols 2 or 3: columns across a wide measure
  const tagList = D => { if(!(window.FXS && FXS.tagFacts)) return []; let t = [];
    try { t = FXS.tagFacts(D).tags || []; } catch(e){ t = []; }
    t = t.filter(x => x && !SocialSet.CONDITION.test(x)).filter((x, i, a) => !a.slice(0, i).some(u => window.SW && SW.sameFact ? SW.sameFact(x, u) : x === u));
    const rank = x => /\b(19|20)\d\d\b/.test(x) ? 0 : /^new\b|replaced|updated|remodel|renovat|added\b/i.test(x) ? 1 : 2;
    return t.map((x, i) => [rank(x), i, x]).sort((p, q) => p[0] - q[0] || p[1] - q[1]).map(x => x[2]); };
  const bullets = (T, list, w, k, rows, cols, fill) => { cols = cols || 1; if(rows < 1) return null;
    const g = r2(12*T.f), fs0 = r2(Math.max(T.FB, T.FB*1.06*Math.min(k, fill ? 1.5 : 1.35)));
    for(let fs = fs0; fs >= T.FB - .01; fs -= .5){ const dot = Math.max(5, fs*.42), gp = fs*.6, iw = t => T.tw(t, F.bul(fs)) + dot + gp + 1;
      let fit = list.filter(t => iw(t) <= (cols > 1 ? w*.6 : w - 1));
      // a narrow column (fill): the longest highlights that fit it, in their own order, so no room stands beside them
      if(fill && cols === 1){ const top = fit.slice().sort((p, q) => iw(q) - iw(p)).slice(0, rows); fit = fit.filter(t => top.includes(t)); }
      fit = fit.slice(0, rows*cols); if(fit.length < rows*cols){ if(fs > T.FB + .01) continue; if(cols > 1 || fit.length < 2) return null; }
      const cws = [...Array(cols)].map((_, j) => Math.max(0, ...fit.filter((_, i) => i % cols === j).map(iw))), sum = cws.reduce((p, q) => p + q, 0);
      if(sum + (cols - 1)*g > w){ if(fs > T.FB + .01) continue; return null; }
      const gap = cols > 1 ? (w - sum)/(cols - 1) : 0, xs = cws.map((_, j) => cws.slice(0, j).reduce((p, q) => p + q + gap, 0));
      const rh = fs*1.62, nr = Math.ceil(fit.length/cols);
      return {h: nr*rh, n: fit.length, gap, wide: cols > 1 ? w : Math.max(...cws), html: (x, y) => (gap > 30*T.f ? cws.slice(0, -1).map((_, j) => rect(x + xs[j] + cws[j] + gap/2, y + rh*.15, 1, nr*rh - rh*.3, `background:${RULE}`)).join('') : '') + fit.map((t, i) => `<div class="mqs-bul" style="left:${x + xs[i % cols]}pt;top:${y + Math.floor(i/cols)*rh}pt;width:${cols > 1 ? cws[i % cols] + 1 : w}pt;height:${rh}pt"><i style="width:${dot}pt;height:${dot}pt;margin-right:${gp}pt"></i><span data-slot="hl.${i}" data-lines="1" style="${F.bul(fs)};line-height:${rh}pt;color:${ON}">${esc(t)}</span></div>`).join('')}; }
    return null; };

  // ---------- Just Sold: the question and the agent's own note in P51's white box ----------
  // the note's wordings: the writer's sentences in order from the first, each in its short or long form
  const notePool = D => { if(D._mqNotes) return D._mqNotes;
    const N = (((((D.sw || {}).pc || {}).js || {}).front || {}).note || {}), S = [].concat(N.s || []).map(x => [].concat(x).map(String).filter(t => !SocialSet.CONDITION.test(t))).filter(a => a.length);
    const out = [], sh = a => a[0], lg = a => a[a.length - 1], n = Math.min(S.length, 6);
    for(let mask = 3; mask < (1 << n); mask += 2){ const run = S.filter((_, i) => i < n && (mask & (1 << i))); out.push(run.map(sh).join(' '), run.map(lg).join(' ')); if(run.length > 1) out.push(run.map((a, i) => i === 0 ? lg(a) : sh(a)).join(' ')); }
    out.push(SocialSet.SOLD_POST);
    return (D._mqNotes = out.filter((t, i, a) => a.indexOf(t) === i)); };
  // the fullest wording that sets in maxN lines or fewer at width w: every line 80%+ and the last 90%+ of the measure (owner 11/8),
  // the measure narrowed a little or the type raised up to 12% to get there
  const pickNote = (T, D, w, s0, maxN, grow) => { const list = notePool(D); let best = null; T.pn = T.pn || {}; const key = [Math.round(w*2), s0, maxN, grow ? 1 : 0].join('|'); if(key in T.pn) return T.pn[key];
    for(const m of (grow ? [1, .97, .94] : [1, .96, .92, .88])) for(const s of [s0, r2(s0*1.06), r2(s0*1.12)].concat(grow ? [r2(s0*1.2), r2(s0*1.3), r2(s0*1.4)] : [])) for(const t of list){ const ww = w*m, r = T.rows(t, F.body(s), ww, s*1.42); if(r.n > maxN) continue;
      if(r.n === 1 ? r.wide < .9*ww : (r.last < .9*ww || r.ws.slice(0, -1).some(x => x < .8*ww))) continue;
      const sc = r.n*100 + m*30 - (s - s0)*3 + t.length*.05 - (t === SocialSet.SOLD_POST ? 60 : 0); if(!best || sc > best.sc) best = {t, n: r.n, s, w: ww, sc}; }
    if(!best) return (T.pn[key] = null);
    best.h = best.n*best.s*1.42 + best.s*.15; return (T.pn[key] = best); };
  // the white box with its accent line: the question in Anton in the main color centered at its head, the note in dark type under it,
  // the two centered top to bottom in the box
  const noteBox = (T, D, w, s0, maxN, grow, qk) => { const nb = r2(10*T.f), iw = w - 2*nb, nt = pickNote(T, D, iw, s0, maxN, grow); if(!nt) return null;
    const qMax = r2(T.FB*2.1*Math.max(.8, Math.min(qk || 1, 1.5))); let qs = T.one(Q, F.q, Math.min(iw, nt.w*1.02), qMax, T.FB*1.1), q;
    if(qs) q = ink(T, 'sold.q', Q, qs, MAININK, F.q);
    else { // a box too narrow for the question on one line: on two, centered
      qs = T.one('Thinking about', F.q, iw, qMax, T.FB*1.1); if(!qs) return null;
      const a = ink(T, 'sold.q', 'Thinking about', qs, MAININK, F.q), c = ink(T, 'sold.q2', 'selling?', qs, MAININK, F.q), lg = r2(qs*.22);
      q = {w: a.w, h: a.h + lg + c.h, html: (x, y, W0) => a.html(x, y, W0) + c.html(x, y + a.h + lg, W0)}; }
    const gq = r2(qs*.42), inner = q.h + gq + nt.h - nt.s*.15, h = inner + 2*nb, bw = Math.max(1.2, r2(1.5*T.f));
    return {h, n: nt.n, t: nt.t, s: nt.s, qw: q.w, html: (x, y, hh) => { hh = hh || h; const y0 = y + (hh - inner)/2 - nt.s*.06;
      return rect(x, y, w, hh, `background:#fff;border:${bw}pt solid ${BOXLINE};box-sizing:border-box`) + q.html(x + nb, y0, iw) + txt('sold.note', nt.t, x + (w - nt.w)/2, y0 + q.h + gq, nt.w, nt.s, 1.42, F.body, BOXINK, {n: nt.n}); }}; };

  // ---------- the agent: the name in Anton capitals, REALTOR(R) in tracked accent caps beside the number, the headshot in the thin
  // frame, the one logo. tone 'field' (on the main color) or 'leaf' (on the kit's dark). ----------
  const agentKit = (D, T, k, tn) => {
    const A = D.agent || {}, hsOn = OHL.cardMode(D) === 'headshot' && !!A.headshot, nar = A.nar || /realtor/i.test(A.designation || ''), lf = tn === 'leaf', gap = r2(9*T.f);
    const cN = lf ? OND : ON, cT = lf ? ACCD : ACC, kk = Math.max(.75, Math.min(k, 1.35));
    const logo = (x, y, lw, lh, c) => `<div class="abs mqs-logo${c ? ' c' : ''}" style="left:${x}pt;top:${y}pt;width:${lw}pt;height:${lh}pt;color:${cN}">${OHL.logo(D, tone(D, lf), '')}</div>`;
    // the lines in a measure cw: the name; REALTOR(R) and the number on one line, else the number over REALTOR(R). W0: centered in it
    const lines = cw => { const ps = T.one(A.phone || '', F.phone, cw, T.FB*1.14*kk, T.FB), ns = T.one(A.name || '', F.name, cw, T.FB*1.6*kk, T.FB*1.1), ds = r2(Math.max(T.FS, T.FS*Math.min(kk, 1.15))); if(!ps || !ns) return null;
      const nW = T.tw(A.name || '', F.name(ns)), pW = T.tw(A.phone || '', F.phone(ps)), dW = nar ? T.tw('REALTOR®', F.caps(ds)) : 0; if(dW > cw) return null;
      const sp = ds*.75, inl = nar && dW + sp + pW <= cw, r1 = ns*1.2, r2h = ps*1.32, r3 = nar && !inl ? ds*1.35 : 0, wide = Math.max(nW, inl ? dW + sp + pW : Math.max(pW, dW));
      return {th: r1 + r2h + r3, wide, ns, html: (x, y, W0) => { const cx = t => W0 != null ? x + (W0 - t)/2 : x, by = y + r1 + ps*1.32*.79 - ds*1.3*.79;
        let s = txt('agent.name', A.name || '', cx(nW), y, nW + 2, ns, 1.2, F.name, cN);
        if(inl){ const x0 = cx(dW + sp + pW); s += txt('agent.desig', 'REALTOR®', x0, by, dW + 2, ds, 1.3, F.caps, cT, {small: 1}) + txt('agent.phone', A.phone || '', x0 + dW + sp, y + r1, pW + 2, ps, 1.32, F.phone, cN); }
        else { s += txt('agent.phone', A.phone || '', cx(pW), y + r1, pW + 2, ps, 1.32, F.phone, cN); if(nar) s += txt('agent.desig', 'REALTOR®', cx(dW), y + r1 + r2h, dW + 2, ds, 1.3, F.caps, cT, {small: 1}); }
        return s; }}; };
    // everything on one line (the slim leaf along the foot of a wide image): the name, REALTOR(R), the number, on one baseline
    const line1 = cw => { const ps = T.one(A.phone || '', F.phone, cw, T.FB*1.14*kk, T.FB), ns = T.one(A.name || '', F.name, cw, T.FB*1.6*kk, T.FB*1.1), ds = r2(Math.max(T.FS, T.FS*Math.min(kk, 1.15))); if(!ps || !ns) return null;
      const m = met(), mw = metOf(`600 $ ${WS}`), nm = ink(T, 'agent.name', A.name || '', ns, cN, F.name), pW = T.tw(A.phone || '', F.phone(ps)), dW = nar ? T.tw('REALTOR®', F.caps(ds)) : 0, sp = ns*.7, wide = nm.w + (nar ? sp + dW : 0) + sp + pW; if(wide > cw) return null;
      const th = r2(ns*1.3);
      return {th, wide, ns, html: (x, y) => { const y0 = y + (th - nm.h)/2, yb = y0 + nm.h, top = z => yb - (mw.base + .15)*z;
        return nm.html(x, y0) + (nar ? txt('agent.desig', 'REALTOR®', x + nm.w + sp, top(ds), dW + 2, ds, 1.3, F.caps, cT, {small: 1}) : '') + txt('agent.phone', A.phone || '', x + nm.w + (nar ? sp + dW : 0) + sp, top(ps), pW + 2, ps, 1.3, F.phone, cN); }}; };
    const bw = Math.max(1.2, r2(1.5*T.f));
    const hs = (x, y, hw, hh) => `<div class="abs mqs-hs" style="left:${x}pt;top:${y}pt;width:${hw}pt;height:${hh}pt;border:${bw}pt solid ${cN}"><img src="${esc(A.headshot)}" alt=""></div>`;
    const hsW0 = hsOn ? Math.round((T.FB*1.6*kk*1.2 + T.FB*1.14*kk*1.32)*.9) : 0;
    return {hsOn, gap, lines, line1, logo, hs, hsW0};
  };
  // one row: the headshot, the lines, the logo at the right end
  const agentRow = (D, T, w, k, tn, one) => { const G = agentKit(D, T, k, tn);
    if(one){ const lmin = Math.max(50*T.f, w*.2), probe = G.line1(w), hw = G.hsOn && probe ? Math.round(probe.th*.95) : 0, tx = hw ? hw + G.gap : 0, L = G.line1(w - tx - lmin - G.gap*1.5); if(!L) return null;
      const lw = Math.min(w - tx - L.wide - G.gap*1.5, L.th*4.4);
      return {h: L.th, lw, html: (x, y) => (hw ? G.hs(x, y, hw, L.th) : '') + L.html(x + tx, y) + G.logo(x + w - lw, y, lw, L.th)}; }
    const tx = G.hsOn ? G.hsW0 + G.gap : 0, lmin = Math.max(34*T.f, w*.22), L = G.lines(w - tx - lmin - G.gap*1.5); if(!L) return null;
    const th = Math.max(L.th, G.hsOn ? G.hsW0*1.1 : 0), lw = Math.min(w - tx - L.wide - G.gap*1.5, th*4.4), lh = Math.min(th, Math.max(L.th*.92, lw/3.4));
    return {h: th, lw, html: (x, y) => (G.hsOn ? G.hs(x, y, G.hsW0, th) : '') + L.html(x + tx, y + (th - L.th)/2) + G.logo(x + w - lw, y + (th - lh)/2, lw, lh)}; };
  // a stack centered on its measure: 'side' the headshot beside the lines, 'col' the headshot over them; the logo centered under
  const agentStack = (D, T, w, k, tn, mode) => { const G = agentKit(D, T, k, tn), gl = r2(6*T.f);
    if(G.hsOn && mode === 'col'){ const L = G.lines(w); if(!L) return null; const hw = Math.min(w, Math.round(G.hsW0*1.15)), lh = r2(Math.max(L.ns*1.35, T.FB*1.55)), lw = Math.min(w, lh*3.6);
      return {h: hw + gl + L.th + gl + lh, wide: Math.max(L.wide, hw, lw*.8), html: (x, y) => G.hs(x + (w - hw)/2, y, hw, hw) + L.html(x, y + hw + gl, w) + G.logo(x + (w - lw)/2, y + hw + gl + L.th + gl, lw, lh, 1)}; }
    let hsW = G.hsW0, tx = G.hsOn ? hsW + G.gap : 0, L = G.lines(w - tx);
    if(!L && G.hsOn){ hsW = Math.round(hsW*.8); tx = hsW + G.gap; L = G.lines(w - tx); } if(!L) return null;
    const th = Math.max(L.th, G.hsOn ? hsW*1.1 : 0), lh = r2(Math.max(L.ns*1.35, T.FB*1.55)), tot = tx + L.wide, x0 = (w - tot)/2, mid = x0 + tx + L.wide/2, lw = Math.min(w, lh*3.6, 2*Math.min(mid, w - mid));
    return {h: th + gl + lh, wide: Math.max(tot, lw*.8), html: (x, y) => (G.hsOn ? G.hs(x + x0, y, hsW, th) : '') + L.html(x + x0 + tx, y + (th - L.th)/2) + G.logo(x + mid - lw/2, y + th + gl, lw, lh, 1)}; };

  // a column of blocks set from the top, the room left over opened evenly between them (never more than `open` at each)
  const flow = (blocks, x, y, room, open, W0) => { blocks = blocks.filter(b => b && b[0]);
    const tot = blocks.reduce((s, [b, g]) => s + b.h + g, 0), e = Math.max(0, Math.min(open == null ? 1e9 : open, (room - tot)/(blocks.length + 1))); let yy = y + (room - tot - e*(blocks.length - 1))/2, h = '';
    blocks.forEach(([b, g], i) => { yy += g + (i ? e : 0); h += b.html(x, yy, W0); yy += b.h; }); return h; };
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

  const MS = {};
  // ================= post, pin, story, square =================
  // The house across the head, bleeding off the top and both sides, the accent seam under it from edge to edge. Under the seam
  // the poster block (the cover and the flyer front): on the main color the place in tracked accent caps, JUST LISTED / JUST SOLD
  // on one line as wide as the column, the street under it as wide as the word; at the right the dark leaf, bleeding off the edge.
  // Just Listed: the leaf holds the house's numbers; under the block the writer's lines, the highlights on their accent squares, a
  // hairline and the agent in one row. Just Sold: the leaf holds the agent; under the block the white box with the question and
  // the agent's note. A story's foot is two rooms in the thin frame (no words in its top and bottom strips).
  const tall = (D, L, W, H, shape) => {
    const T = kit(D, shape), {f, FE, FB} = T, X = heroKit(D, f), Li = D.listing, sold = D.piece.moment === 'js', story = shape === 'story', b = sold ? 'Sold' : 'Listed';
    const pad = r2(17*f), g = r2(8*f), gv = r2(12*f), w = W - 2*pad, th = r2(4*f), pV = r2(11*f), pL = r2(9*f), BOT = story ? H - Math.max(96, r2(100*f)) : H, tags = sold ? [] : tagList(D), P = sold ? [] : parts(D);
    const same = (a, c) => window.SW && SW.sameFact ? SW.sameFact(a, c) : false;
    const KMAX = 2.2, KMIN = .7, need = Math.min(X.nat(W), X.min(W) + (story ? 1 : .6)*(X.nat(W) - X.min(W))), capH = Math.ceil(X.nat(W)*1.05);
    const noteSize = k => r2(Math.max(FB*(story || shape === 'pin' ? 1.3 : 1), FB*1.02*Math.min(k, 1.5)));
    const build = (k, o) => {
      const lw = r2(W*o.lw), cw = W - pad - gv - lw;
      const wd = wordLine(T, b, cw, FE*6, FE*1.5); if(!wd) return null;
      const st = streetLine(T, Li, cw, wd.s, sold ? ACC : ON); if(!st) return null;
      const pl = placeLine(T, Li, cw, k, sold ? ON : ACC, sold ? Math.max(st.w, wd.w) : 0); if(!pl) return null;
      const gs = r2(wd.s*.17), gp = r2(Math.max(g*.7, wd.s*.13));
      const left = sold ? [[wd, 0], [st, gs], [pl, gp*.8]] : [[pl, 0], [wd, gp], [st, gs]], leftH = total(left);
      let blockH = leftH + 2*pV, lf = null, ag = null, wu = null, bul = null, box = null, foot = null, below = 0;
      if(!sold){
        lf = leaf(T, P.slice(0, o.n), lw, blockH, 1); if(!lf) return null;
        foot = agentRow(D, T, w, k, 'field'); if(!foot) return null;
        if(o.wl){ wu = writeUp(T, D, w, r2(Math.max(FB, FB*1.03*Math.min(k, 1.3))), o.wl); if(!wu) return null; }
        if(o.bul){ const tg = wu ? tags.filter(t => !wu.pk.some(x => same(t, x))) : tags, b3 = bullets(T, tg, w, k, o.bul, 3), b2 = bullets(T, tg, w, k, o.bul, 2); bul = b3 && (!b2 || b3.gap <= b2.gap) ? b3 : b2; if(!bul) return null; }
        below = (wu ? g*1.2 + wu.h : 0) + (bul ? g*1.1 + bul.h : 0) + g*1.2 + 1 + g*1.1 + foot.h + pad*.75;
      } else {
        const cands = ['col', 'side'].map(md => agentStack(D, T, lw - 2*pL, k, 'leaf', md)).filter(Boolean); if(!cands.length) return null;
        ag = cands.sort((p, q) => Math.abs(p.h - leftH) - Math.abs(q.h - leftH))[0];
        blockH = Math.max(leftH, ag.h) + 2*pV;
        box = noteBox(T, D, w, noteSize(k), o.nl, false, k); if(!box || (box.n < 2 && o.nl > 1)) return null;
        below = g*1.4 + box.h + pad*.8;
      }
      return {lw, cw, wd, st, left, leftH, blockH, lf, ag, wu, bul, box, foot, below, slack: Math.max(0, cw - st.w) + Math.max(0, cw - wd.w), room: BOT - th/2 - blockH - below};
    };
    const LWS = sold ? [.3, .34, .38, .42, .46] : [.22, .26, .3, .34, .38];
    const opts = sold ? [4, 3, 2, 1].map(nl => ({nl})) : shape === 'square' ? [{wl: 2, bul: 0}, {wl: 0, bul: 1}, {wl: 0, bul: 0}] : shape === 'post' ? [{wl: 3, bul: 1}, {wl: 3, bul: 0}, {wl: 2, bul: 1}, {wl: 2, bul: 0}] : [{wl: 3, bul: 2}, {wl: 3, bul: 1}, {wl: 2, bul: 1}, {wl: 3, bul: 0}, {wl: 2, bul: 0}];
    const NS = sold ? [0] : [4, 3, 5].filter(n => n <= P.length);
    let pick = null;
    for(const o0 of opts) for(const lw of LWS) for(const n of NS){ const o = Object.assign({lw, n}, o0);
      for(let k = KMAX; k >= KMIN - .001; k -= .1){ const B = build(k, o); if(!B || B.room < (k < KMIN + .05 ? X.min(W) : need)) continue;
        const sc = Math.min(k, 1.5)*.6 + (o.bul || 0)*.25 + (o.wl || 0)*.35 + (o.nl || 0)*.3 + B.wd.s/FE*.3 - B.slack/w*3 - (B.lf ? B.lf.blank/B.blockH*4 + (4 - Math.min(4, n))*.25 : 0) - (B.ag ? Math.abs(B.ag.h - B.leftH)/B.blockH*2.5 + Math.max(0, B.lw - 2*pL - B.ag.wide)/w*3 : 0) - Math.max(0, B.room - capH)/H*8;
        if(!pick || sc > pick.sc) pick = {o, k, sc}; break; } }
    // nothing leaves the house its room at these sizes: the smallest type, the fewest lines, and the photo takes what is left
    if(!pick) for(const lw of LWS.slice().reverse()){ const o = sold ? {nl: 2, lw} : {wl: 0, bul: 0, lw, n: Math.min(P.length, 3)}; let B = build(KMIN, o); if(!B && sold){ o.nl = 1; B = build(KMIN, o); } if(B && B.room >= 60*f){ pick = {o, k: KMIN}; break; } }
    if(!pick){ T.done(); return CSS; }
    const B = build(pick.k, pick.o);
    // the photo: as tall as the room allows while the house stands whole; a room too short for it narrows the photo instead,
    // a room photo beside it
    let room = B.room, pwF = W, ph;
    if(room < X.min(W)){ ph = room; for(pwF = Math.min(W, Math.floor(W*room/X.min(W))); pwF > W*.4 && !X.whole(pwF, ph); pwF -= 3); }
    else ph = X.tallest(W, Math.min(room, capH)) || Math.min(room, X.nat(W));
    const spare = Math.max(0, room - ph), e = spare/(sold ? 2 : 4);
    const gS = r2(4*f), sideW = W - pwF - gS, side = sideW >= 44*f ? X.side() : null;
    let h = CSS + (side ? X.frame(side, 0, 0, sideW, ph) : '') + X.frame(X.id, side ? W - pwF : (W - pwF)/2, 0, pwF, ph) + seamH(0, W, ph, th), y = ph + th/2;
    const bH = B.blockH + (sold ? 0 : e), lx = W - B.lw;
    h += rect(lx, y, B.lw + 1, bH, `background:${DARK}`) + flow(B.left, pad, y, bH, 0);
    if(!sold){ const lf = e > 1 ? leaf(T, P.slice(0, pick.o.n), B.lw, bH, 1) || B.lf : B.lf; h += lf.html(lx, y + (bH - lf.h)/2); }
    else h += B.ag.html(lx + pL, y + (bH - B.ag.h)/2);
    y += bH;
    if(B.wu){ y += g*1.2 + e; h += B.wu.html(pad, y, w); y += B.wu.h; }
    if(B.bul){ y += g*1.1 + e; h += B.bul.html(pad, y); y += B.bul.h; }
    if(B.box){ y += g*1.4 + e*.5; h += B.box.html(pad, y, B.box.h + e*1.5); }
    if(B.foot){ const fy = BOT - pad*.75 - B.foot.h; h += hair(pad, fy - g*1.1 - 1, w) + B.foot.html(pad, fy); }
    if(story){ const sy = BOT + r2(2*f); h += X.pair(pad, sy, w, H - sy - pad*.9, g); }
    T.done();
    return h;
  };

  // ================= wide (X) and Google Business Profile =================
  // Just Listed (the Just Listed postcard front): the house at the right, bleeding off the top and the right edge, the seam down
  // its left side and under it; under the house the dark leaf with the house's numbers in one row. On the main color beside it the
  // place, JUST LISTED across the column, the street as wide as the word, a hairline, the highlights on their accent squares, a
  // hairline, the agent. Just Sold (the Just Sold front): the house at the left with the seam under it and the street in the
  // accent and the place as its caption; beside it JUST SOLD across the column and the white box with the question and the note;
  // the dark leaf along the foot holds the agent.
  const card = (D, L, W, H, shape) => {
    const T = kit(D, shape), {f, FE, FB} = T, X = heroKit(D, f), Li = D.listing, sold = D.piece.moment === 'js', b = sold ? 'Sold' : 'Listed';
    const pad = r2(Math.min(17*f, W*(shape === 'wide' ? .035 : .045))), pv = r2(Math.min(15*f, H*(shape === 'wide' ? .026 : .04))), g = r2(Math.min(8*f, H*.03)), gC = r2(Math.min(15*f, W*.035)), th = r2(Math.min(4*f, H*.018)), P = sold ? [] : parts(D), tags = sold ? [] : tagList(D);
    const rule = cw => ({h: 1, html: (x, y) => hair(x, y, cw)});
    let pick = null; const take = c => { if(!pick || c.sc > pick.sc) pick = c; };
    if(!sold){
      const room = H - 2*pv;
      for(let fr = .62; fr >= .4; fr -= (shape === 'wide' ? .01 : .02)){
        const PX = Math.round(W*(1 - fr)), fw = W - PX, cw = PX - pad - gC; if(cw < 70*f) continue;
        const wd = wordLine(T, b, cw, FE*6, FE*1.4), st = wd && streetLine(T, Li, cw, wd.s, ON), pl = st && placeLine(T, Li, cw, 1, ACC, 0); if(!pl) continue;
        const gs = r2(wd.s*.17), gp = r2(Math.max(g*.6, wd.s*.12)), head = {h: pl.h + gp + wd.h + gs + st.h, html: (x, y) => pl.html(x, y) + wd.html(x, y + pl.h + gp) + st.html(x, y + pl.h + gp + wd.h + gs)};
        // the leaf under the house: the numbers in one row, the leaf as tall as the house leaves it
        let lf = null, PH = 0;
        for(const n of [4, 3, 5].filter(q => q <= P.length)){ const l0 = leaf(T, P.slice(0, n), fw - pad*.5, null, n, .75); if(!l0) continue;
          const ph = X.tallest(fw, Math.min(H - l0.h, fw/1.04)); if(!ph) continue; const l1 = leaf(T, P.slice(0, n), fw - pad*.5, H - ph - th/2, n) || l0;
          if(!lf || l1.blank < lf.blank - 2*f){ lf = l1; PH = ph; } if(lf.blank < 14*f) break; }
        if(!lf) continue;
        const area = fw*PH/(W*H);
        for(const k of [1.35, 1.15, 1, .8]) for(const am of ['row', 'side', 'col']){
          const ag = am === 'row' ? agentRow(D, T, cw, k, 'field') : agentStack(D, T, cw, k, 'field', am); if(!ag) continue;
          for(const [nb, nc] of [[4, 1], [3, 1], [2, 2], [2, 1], [1, 2], [0, 1]]){ const bl = nb ? bullets(T, tags, cw, 1.5, nb, nc, true) : null; if(nb && (!bl || bl.n < nb*nc)) continue;
            const blocks = [[head, 0]].concat(bl ? [[rule(cw), g*1.1], [bl, g*.7]] : []).concat([[rule(cw), g*1.1], [ag, g*1.1]]), tot = total(blocks); if(tot > room) continue;
            const left = room - tot;
            take({blocks, PX, fw, PH, lf, cw, sc: k*25 + wd.s/FE*14 + area*420 + (bl ? bl.n*14 - Math.max(0, cw - bl.wide - 14*f)*3 : 0) - left*3 - lf.blank*4 - Math.max(0, cw - st.w)*1.5 - (am === 'row' ? (ag.lw < 60*f ? 300 : 0) : Math.max(0, cw - ag.wide - 30*f)*.8)});
            }
        }
      }
      if(!pick){ T.done(); return null; }
      const lh = H - pick.PH - th/2;
      const h = CSS + X.frame(X.id, pick.PX, 0, pick.fw, pick.PH) + rect(pick.PX, pick.PH, pick.fw + 1, H - pick.PH + 1, `background:${DARK}`) + seamH(pick.PX, W, pick.PH, th) + seamV(pick.PX, 0, H, th)
        + pick.lf.html(pick.PX + th/2, pick.PH + th/2 + (lh - pick.lf.h)/2) + flow(pick.blocks, pad, pv, room, g*1.2);
      T.done(); return h;
    }
    const agB = (shape === 'wide' && agentRow(D, T, W - 2*pad, .9, 'leaf', true)) || agentRow(D, T, W - 2*pad, shape === 'wide' ? .78 : .95, 'leaf'); if(!agB){ T.done(); return null; }
    const bp = r2(shape === 'wide' ? 4*f : 7*f), bandH = agB.h + 2*bp, top = H - bandH, room = top - 2*pv;
    // the street and the place: the house's caption under the seam ('under'), or, where the house needs the whole height (a tall
    // house), in the column under the word ('col')
    for(let fr = .62; fr >= .3; fr -= .02){
      const pwJ = Math.round(W*fr), cx = pwJ + gC, cw = W - pad - cx, uw = pwJ - pad - gC*.4; if(cw < 70*f) continue;
      for(const wk of [1, .88, .76]){
      const wd = wordLine(T, b, cw*wk, FE*6, FE*1.4); if(!wd) continue;
      const caps = [];
      for(const sm of [2.2, 1.7, 1.3, 1]){ const st = streetLine(T, Li, uw, FE*sm, ACC), pl = st && placeLine(T, Li, uw, 1, ON, st.w); if(!pl) break;
        const gp = r2(4*f), capB = st.h + gp + pl.h, capF = th/2 + pv*.8 + capB + pv*.8, PH = X.tallest(pwJ, Math.min(top - capF, pwJ/1.04)); if(!PH) continue;
        caps.push({md: 'under', st, pl, gp, capB, PH, slackU: top - capF - PH, pen: Math.max(0, uw - st.w)*.8}); if(top - capF - PH < H*.1) break; }
      { const st = streetLine(T, Li, cw, wd.s, ACC), pl = st && placeLine(T, Li, cw, 1, ON, Math.max(st.w, wd.w)), PH = pl ? X.tallest(pwJ, top) : 0;
        if(PH) caps.push({md: 'col', st, pl, gp: r2(Math.max(g*.6, wd.s*.12)), PH, slackU: top - PH, pen: Math.max(0, cw - st.w)*1.5 + 12});
        // a column too short for the place line too (a long street on a wide image): the word and the street alone
        const st2 = PH ? null : streetLine(T, Li, cw, wd.s, ACC), PH2 = st2 ? X.tallest(pwJ, top) : 0;
        if(PH) caps.push({md: 'col', st, pl: none, gp: 0, PH, slackU: top - PH, pen: Math.max(0, cw - st.w)*1.5 + 40});
        else if(PH2) caps.push({md: 'col', st: st2, pl: none, gp: 0, PH: PH2, slackU: top - PH2, pen: Math.max(0, cw - st2.w)*1.5 + 40}); }
      for(const c of caps){ const area = pwJ*c.PH/(W*H), gs = r2(wd.s*.17), headH = wd.h + (c.md === 'col' ? gs + c.st.h + c.gp + c.pl.h : 0);
        for(const k of [1.4, 1.15, 1, .8]){ const s0 = r2(Math.max(FB, FB*1.02*k));
          for(let nl = Math.min(7, Math.floor((room - headH - g*1.3 - 30*f)/(s0*1.42))); nl >= 1; nl--){ const bx = noteBox(T, D, cw, s0, nl, true, k) || noteBox(T, D, cw, s0, nl, false, k); if(!bx) continue;
            const tot = headH + g*1.3 + bx.h; if(tot > room) continue; const left = room - tot;
            take(Object.assign({wd, gs, headH, bx, pwJ, cx, cw, left, sc: k*20 + wd.s/FE*14 + area*420 + Math.min(bx.n, 5)*14 - (bx.t === SocialSet.SOLD_POST ? 40 : 0) - left*3 - c.slackU*3 - c.pen - Math.max(0, cw - wd.w)*1.5}, c));
            break; } } }
      }
    }
    if(!pick){ T.done(); return null; }
    const cy = pick.PH + th/2, ch = top - cy, grow = Math.min(pick.left, 10*f), bh = pick.bx.h + grow, e = (pick.left - grow)/3;
    let h = CSS + X.frame(X.id, 0, 0, pick.pwJ, pick.PH) + (pick.PH < top - 1 ? seamH(0, pick.pwJ, pick.PH, th) : '') + seamV(pick.pwJ, 0, Math.min(top, pick.PH + th/2), th)
      + pick.wd.html(pick.cx, pv + e) + pick.bx.html(pick.cx, pv + e + pick.headH + g*1.3 + e, bh)
      + rect(0, top, W, bandH + 1, `background:${DARK}`) + seamH(0, pick.md === 'col' ? pick.pwJ : 0, top, pick.md === 'col' ? th : 0) + agB.html(pad, top + bp);
    if(pick.md === 'under') h += pick.st.html(pad, cy + (ch - pick.capB)/2) + pick.pl.html(pad, cy + (ch - pick.capB)/2 + pick.st.h + pick.gp);
    else h += pick.st.html(pick.cx, pv + e + pick.wd.h + pick.gs) + pick.pl.html(pick.cx, pv + e + pick.wd.h + pick.gs + pick.st.h + pick.gp);
    T.done();
    return h;
  };
  MS.portrait = (D, L, W, H, shape) => tall(D, L, W, H, shape);
  MS.landscape = (D, L, W, H, shape) => card(D, L, W, H, shape) || tall(D, L, W, H, shape);

  // ================= carousel photo slides: the room across the head, the accent seam under it; under the seam the poster block:
  // JUST LISTED / JUST SOLD in Anton on the main color, and at the right the dark leaf with the street and the place =================
  MS.slide = (D, L, W, H) => {
    const T = kit(D, 'slide'), {f, FE} = T, X = heroKit(D, f), pad = r2(17*f), gv = r2(12*f), pV = r2(12*f), pL = r2(11*f), th = r2(4*f), sold = D.piece.moment === 'js', Li = D.listing, b = sold ? 'Sold' : 'Listed', pid = D.piece.photo;
    let pk = null;
    for(let s = FE*2.2; s >= FE - .01 && !pk; s -= .5){ const st = ink(T, 'address', String(Li.address || ''), s, OND, F.street), pl = placeLine(T, Li, W*.6, 1, ACCD, st.w); if(!pl) break;
      const lw = Math.max(st.w, pl.wide) + pL + pad, cw = W - pad - gv - lw, wd = cw > 60*f ? wordLine(T, b, cw, FE*5, FE) : null; if(!wd) continue;
      const gp = r2(4*f), sh = st.h + gp + pl.h; if(sh <= wd.h + pV*.6 || s <= FE + .01) pk = {st, pl, lw, wd, gp, sh}; }
    if(!pk){ const wd = wordLine(T, b, W - 2*pad, FE*2, FE), fh = (wd ? wd.h : 0) + 2*pV, ph = H - fh - th/2; T.done(); return CSS + X.frame(pid, 0, 0, W, ph) + seamH(0, W, ph, th) + (wd ? wd.html(pad, ph + th/2 + pV) : ''); }
    const fh = Math.max(pk.wd.h, pk.sh) + 2*pV, ph = H - fh - th/2, y = ph + th/2, lx = W - pk.lw, iw = pk.lw - pL - pad;
    const h = CSS + X.frame(pid, 0, 0, W, ph) + seamH(0, W, ph, th) + rect(lx, y, pk.lw + 1, fh + 1, `background:${DARK}`)
      + pk.wd.html(pad, y + (fh - pk.wd.h)/2) + pk.st.html(lx + pL, y + (fh - pk.sh)/2, iw) + pk.pl.html(lx + pL, y + (fh - pk.sh)/2 + pk.st.h + pk.gp, iw);
    T.done();
    return h;
  };
  window.MQSocial = MS;
})();

/* templates/white-editorial/we-social.js: White Editorial's own Just Listed and Just Sold social images (owner 11/18/2026: every
   follow-on piece matches its set's main pieces; owner 12/1/2026: build the missing socials in each set's design language). Plugs
   into templates/_shared/socialset.js (fonts, data, the checks) and replaces its three layouts for this set only; nothing shared
   changes.

   Read off the approved White Editorial pieces (postcard.html, flyer.html, foldover.html / we-fo.js, we-tokens.css, we-marks.css):
     - white paper and near-black ink on every image; the house (and every room) as a square-cornered photo held INSIDE white
       margins, never bled, never tilted, no shadow (the postcard fronts, the flyer front)
     - JUST over LISTED in Newsreader 500 caps, tracked, the shorter word tracked out to the longer, sitting on P24's double rule:
       a heavy stroke in the kit's accent over an ink hairline (the Just Listed postcard front; WE.rule2)
     - the city line as the eyebrow in tracked Hanken Grotesk caps in the main color over the street in Newsreader 500 (.we-eyebrow
       over .we-serif on the postcard fronts); the facts as a Newsreader numeral with its tracked Hanken caps label (.stat on the
       flyer), hairlines between the rows; the highlights on small square main-color marks (the postcard front's list)
     - the piece's ONE solid block of the main color with white type inside it (.we-blk / .we-lt). Just Listed: a band across the
       foot, edge to edge, with the agent and the one logo reversed on it (the Just Listed postcard front's foot band). Just Sold:
       the block holds the words, centered: the city line, JUST SOLD, the street, a short double rule, "Thinking about selling?"
       in Newsreader, the agent's note in P24's white box, a hairline, the agent and the logo (the Just Sold postcard front: down
       the side of the picture on the wide images, across the foot under it on the tall ones, as its wide-house arrangement)
     - the agent's name in Newsreader over the number in Hanken 600, REALTOR(R), the square headshot, the one logo
     - a story's foot: two rooms square on the white margins (the postcard back's photo band); carousel slides: the room inside
       the white margins, the double rule, then JUST LISTED / JUST SOLD, a column hairline and the city line over the street
   The street is never shortened or split (the set's print pieces set it whole): a measure that cannot hold it on one line at the
   reading floor is not used.
   Rules carried: no price, no county, no broker address, no beds/baths/square feet on Just Sold and a seller note on every Just
   Sold image, the whole house in every frame, every note and write-up line 80%+ and the last 90%+ of its measure, no photo or
   slide numbers, no rule touching text, text at the phone floors of templates/_shared/readsize.js. */
(function(){
  const K = .375, SHOWN = {wide: 330, gbp: 360}, r2 = v => Math.round(v*2)/2, esc = s => Ivory.esc(s);
  const NR = "'Newsreader'", HG = "'Hanken Grotesk'";
  const INK = 'var(--we-ink)', TEXT = 'var(--we-soft)', MAIN = 'var(--we-accent)', GOLD = 'var(--we-gold)', RULE = 'var(--we-rule)', BLK = 'var(--we-blk)', ONB = 'var(--we-onblk)', RULEB = 'color-mix(in srgb, var(--we-onblk) 55%, transparent)';
  const Q = 'Thinking about selling?', TRK = .06;
  const F = {
    word: s => `font:500 ${s}pt ${NR};text-transform:uppercase;letter-spacing:${(s*TRK).toFixed(2)}pt`,
    wordx: (s, ex) => `font:500 ${s}pt ${NR};text-transform:uppercase;letter-spacing:${(s*TRK + ex).toFixed(2)}pt`,
    street: s => `font:500 ${s}pt ${NR};letter-spacing:${(-s*.012).toFixed(2)}pt`,
    eye: tr => s => `font:600 ${s}pt ${HG};text-transform:uppercase;letter-spacing:${(s*tr).toFixed(2)}pt`,
    caps: s => `font:600 ${s}pt ${HG};text-transform:uppercase;letter-spacing:${(s*.18).toFixed(2)}pt`,
    num: s => `font:500 ${s}pt ${NR}`,
    body: s => `font:400 ${s}pt ${HG}`,
    hl: s => `font:500 ${s}pt ${HG}`,
    name: s => `font:500 ${s}pt ${NR};letter-spacing:${(-s*.008).toFixed(2)}pt`,
    phone: s => `font:600 ${s}pt ${HG};letter-spacing:${(s*.04).toFixed(2)}pt`,
    q: s => `font:500 ${s}pt ${NR};letter-spacing:${(-s*.01).toFixed(2)}pt`,
  };
  const CSS = `<style>
    .ss .wes-logo .logo{width:100%;height:100%;display:flex;align-items:center;justify-content:flex-end}
    .ss .wes-logo.c .logo{justify-content:center}
    .ss .wes-logo img{max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;display:block}
    .ss .wes-logo .text{font:600 12pt/1.15 ${HG};text-align:right;color:inherit}
    .ss .wes-hs{position:absolute;overflow:hidden}.ss .wes-hs img{width:100%;height:100%;object-fit:cover;object-position:center 22%;display:block}
    .ss .wes-w{position:absolute;white-space:nowrap}
    .ss .wes-row{position:absolute;white-space:nowrap;overflow:hidden;display:flex;align-items:baseline}
    .ss .wes-bul{position:absolute;white-space:nowrap;overflow:hidden;display:flex;align-items:center}
    .ss .wes-bul i{background:${MAIN};flex:none;display:block}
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
  // Newsreader 500 capitals, measured on the page: the cap height and where the baseline falls in a line box as tall as the type (em)
  let MET = null;
  const met = () => { if(MET) return MET; const c = document.createElement('canvas').getContext('2d'); c.font = `500 200px ${NR}`;
    const p = document.createElement('div'); p.style.cssText = `position:absolute;left:-9999px;top:0;font:500 200px ${NR};line-height:200px;white-space:nowrap`;
    p.innerHTML = 'H<span style="display:inline-block;width:0;height:0"></span>'; document.body.appendChild(p);
    const base = (p.lastChild.getBoundingClientRect().bottom - p.getBoundingClientRect().top)/200; p.remove();
    MET = {cap: c.measureText('H').actualBoundingBoxAscent/200, base}; return MET; };
  const rect = (x, y, w, h, css) => `<div class="abs" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt;${css}"></div>`;
  const hair = (x, y, w, c) => rect(x, y, w, 1, `background:${c || RULE}`), vhair = (x, y, h) => rect(x, y, 1, h, `background:${RULE}`);
  const txt = (slot, t, x, y, w, s, lhK, face, color, o) => { o = o || {}; const n = o.n || 1;
    return `<div class="abs ${n > 1 ? 'wr' : 'nw'}" data-slot="${slot}" data-lines="${n}"${o.small ? ' data-small="1"' : ''} style="left:${x}pt;top:${y}pt;width:${w}pt;height:${n*s*lhK + (n > 1 ? s*.15 : 0)}pt;${face(s)};line-height:${s*lhK}pt;color:${color};text-align:${o.align || 'left'};${o.css || ''}">${o.html || esc(t)}</div>`; };
  const none = {h: 0, html: () => ''};
  // P24's double rule: a heavy stroke in the accent over a hairline (WE.rule2)
  const rule2 = (T, w, hc) => { const hv = Math.max(2, r2(2.6*T.f)), gap = r2(3.2*T.f);
    return {h: hv + gap + 1, w, html: (x, y) => rect(x, y, w, hv, `background:${GOLD}`) + rect(x, y + hv + gap, w, 1, `background:${hc || INK}`)}; };
  // a block set in the middle of a measure W0
  const mid = (b, W0, bw) => ({h: b.h, html: (x, y) => b.html(x + (W0 - (bw == null ? b.w : bw))/2, y)});

  // ---------- the house and the rooms: square photos inside the white margins ----------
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
    X.flat = (pid, x, y, w, h) => { if(pid === id) X.focus(w, h); return `<div class="abs" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt">${OHL.photo(D, pid, `left:0;top:0;width:${w}pt;height:${h}pt`)}</div>`; };
    const rooms = n => { const all = window.OHEmail ? OHEmail.support(D, id, n + 6) : OHL.photos(D).filter(p => p !== id && !Ivory.fullHouse(D, p)), root = p => String((D.photos[p] || {}).tags || p).split(',')[0].trim().toLowerCase().replace(/[\s\d]+$/, '').replace(/b$/, ''), ids = [];
      all.forEach(p => { if(ids.length < n && !ids.some(q => root(q) === root(p))) ids.push(p); }); return ids; };
    X.side = () => rooms(1)[0] || null;
    // rooms square on the white margins along the foot of a story (the postcard back's photo band)
    X.strip = (x, y, w, h, n) => { const ids = rooms(n); if(!ids.length || h < 30) return ''; const g = r2(5*f), cw = (w - (ids.length - 1)*g)/ids.length;
      return ids.map((p, i) => X.flat(p, x + i*(cw + g), y, cw, h)).join(''); };
    return X;
  };

  // ---------- words ----------
  // JUST over LISTED / SOLD in tracked Newsreader caps, the shorter word tracked out to the longer, on the double rule (rw wide;
  // the words' own width where none is given). Set by its ink: the top of the capitals at y.
  const wordBlock = (T, b, w, max, min, color, rw, ctr) => { const ss = T.one(b, F.word, w - 1, max, min); if(!ss) return null;
    const m = met(), ls = ss*TRK, wB = T.tw(b, F.word(ss)) - ls, wJ = T.tw('Just', F.word(ss)) - ls;
    const jx = wB > wJ ? Math.min(ss*.3, (wB - wJ)/3) : 0, bx = wJ > wB ? Math.min(ss*.3, (wJ - wB)/(b.length - 1)) : 0;
    const ww = Math.max(wB + bx*(b.length - 1), wJ + jx*3), step = ss*1.02, gr = ss*.2, R = rule2(T, rw || ww, color === ONB ? ONB : INK), h = step + m.cap*ss + gr + R.h;
    const line = (slot, t, x, y, ex) => `<div class="wes-w" data-slot="${slot}" data-lines="1" style="left:${x - ss*.03}pt;top:${y - (m.base - m.cap)*ss}pt;width:${ww + ls + ex + ss*.1}pt;height:${ss}pt;${F.wordx(ss, ex)};line-height:${ss}pt;color:${color}">${t}</div>`;
    const dx = ctr && rw > ww ? (rw - ww)/2 : 0;
    return {ss, h, w: ww, html: (x, y) => line('moment', 'Just', x + dx, y, jx) + line('moment.1', b, x + dx, y + step, bx) + R.html(x, y + step + m.cap*ss + gr)}; };
  // both words on one line
  // (fill: the tracking opened so the line runs the whole measure, as LISTED runs out to its column on the postcard front)
  const wordLine = (T, b, w, max, min, color, fill, rw, ctr) => { const t = 'Just ' + b, ss = T.one(t, F.word, w - 1, max, min); if(!ss) return null; const m = met(), ls = ss*TRK, w0 = T.tw(t, F.word(ss)) - ls;
    const ex = fill ? Math.max(0, Math.min(ss*.2, (w - 1 - w0)/(t.length - 1))) : 0, ww = w0 + ex*(t.length - 1);
    const R = rw ? rule2(T, rw, color === ONB ? ONB : INK) : null, gr = ss*.24, dx = ctr && rw > ww ? (rw - ww)/2 : 0;
    return {ss, h: m.cap*ss + (R ? gr + R.h : 0), w: ww, html: (x, y) => `<div class="wes-w" data-slot="moment" data-lines="1" style="left:${x + dx}pt;top:${y - (m.base - m.cap)*ss}pt;width:${ww + ls + ex + 2}pt;height:${ss}pt;${F.wordx(ss, ex)};line-height:${ss}pt;color:${color}">${t}</div>` + (R ? R.html(x, y + m.cap*ss + gr) : '')}; };
  // the city line with its zip in tracked caps (.we-eyebrow). fillTo: the tracking opened so the line runs that width.
  const placeLine = (T, Li, w, k, color, fillTo, al) => { const t = OHL.place(Li);
    for(const tr of [.26, .2, .13, .07]){ const s = T.one(t, F.eye(tr), w, T.FS*1.08*Math.min(Math.max(k, 1), fillTo ? 1.7 : 1.25), T.FS); if(!s) continue;
      let tr2 = tr; if(fillTo) for(let q = tr; q <= .5 && T.tw(t, F.eye(q)(s)) <= Math.min(w, fillTo); q += .01) tr2 = q;
      return {h: s*1.3, s, wide: T.tw(t, F.eye(tr2)(s)), html: (x, y) => txt('place', t, x, y, w, s, 1.3, F.eye(tr2), color, {small: 1, align: al, css: al === 'center' ? `text-indent:${(s*tr2).toFixed(2)}pt` : al === 'right' ? `margin-left:${(s*tr2).toFixed(2)}pt` : ''})}; }
    return null; };
  // the street, never shortened and never split: one line, down to the floor size; a measure too narrow for that is not used
  const street = (T, Li, w, max, al) => { const t = Li.address, s = T.one(t, F.street, w, max, T.FE); if(!s) return null;
    const st = {t, s, n: 1, w: T.tw(t, F.street(s)), h: s*1.18};
    st.html = (x, y, color) => txt('address', st.t, x, y, w, st.s, 1.18, F.street, color || INK, {align: al, html: `<span>${esc(st.t)}</span>`});
    return st; };
  // the city line over the street (the postcard fronts), the eyebrow's tracking opened toward the street's width
  const withPlace = (T, st, Li, w, k, color, sc) => { const pl = st && placeLine(T, Li, w, k, color, st.w); if(!pl) return null; const gp = 1.5*T.f;
    return {h: pl.h + gp + st.h, n: 1, s: st.s, w: Math.max(st.w, pl.wide), wide: Math.max(st.w, pl.wide), html: (x, y) => pl.html(x, y) + st.html(x, y + pl.h + gp, sc)}; };
  // under a picture, as its caption: the street at the left and the city line flush right on its baseline; a street too long for
  // that takes the line to itself with the city line over it
  const caption = (T, Li, w, max, color) => { const st = street(T, Li, w, max); if(!st) return null;
    const rem = w - st.w - 14*T.f, pl = rem > 60*T.f ? placeLine(T, Li, rem, 1, color, rem, 'right') : null;
    if(pl && pl.wide >= rem*.8) return {h: st.h, s: st.s, html: (x, y) => st.html(x, y) + pl.html(x + w - rem, y + st.h*.8 - pl.h*.8)};
    return withPlace(T, st, Li, w, 1, color); };
  // the facts as the flyer sets them (.stat): a Newsreader numeral with its tracked caps label, one to a row
  const parts = D => { const L = D.listing, n = v => Number(v).toLocaleString('en-US'), out = [];
    if(L.beds) out.push([String(L.beds), L.beds == 1 ? 'Bedroom' : 'Bedrooms']);
    if(L.baths){ const bt = window.BD && BD.bathsText ? BD.bathsText(L) : {main: `${L.baths} Full Baths`}; [bt.main, bt.half].filter(Boolean).forEach(t => { const m = /^([\d.,½]+)\s+(.*)$/.exec(String(t)); if(m) out.push([m[1], m[2]]); }); }
    if(L.sqft) out.push([n(L.sqft), 'Sq Ft']);
    const yr = L.yearBuilt || L.year; if(yr) out.push([String(yr), 'Built']);
    const lot = (OHL.factSix(L).find(([ic]) => ic === 'lot') || [])[1], lm = lot && /^([\d.,]+)\s+(.*)$/.exec(lot); if(lm) out.push([lm[1], lm[2]]);
    if(L.stories) out.push([String(L.stories), L.stories == 1 ? 'Story' : 'Stories']);
    return out; };
  // (spread: the label flush right on its row, as a ruled table across the column)
  const factRows = (T, list, w, k, cols, top, spread) => { cols = cols || 1; if(!list.length) return null;
    const g = r2(10*T.f), cw = (w - (cols - 1)*g)/cols;
    for(let ns = r2(T.FB*1.5*Math.max(k, .8)); ns >= T.FB - .01; ns -= .5){ const ls = Math.max(T.FS, r2(ns*.5)), gp = ls*.55;
      if(list.some(([a, b]) => T.tw(a, F.num(ns)) + gp + T.tw(b, F.caps(ls)) > cw - 1)) continue;
      const rh = ns*1.36, rows = Math.ceil(list.length/cols);
      return {h: rows*rh, n: list.length, wide: cols > 1 || spread ? w : Math.max(...list.map(([a, b]) => T.tw(a, F.num(ns)) + gp + T.tw(b, F.caps(ls)))), html: (x, y) => [...Array(rows - (top ? 0 : 1))].map((_, r) => hair(x, y + (r + (top ? 0 : 1))*rh - .5, w)).join('') + list.map(([a, b], i) => `<div class="wes-row" data-slot="facts.${i}" data-lines="1" style="left:${x + (i % cols)*(cw + g)}pt;top:${y + Math.floor(i/cols)*rh}pt;width:${cw}pt;height:${rh}pt;font:500 ${ns}pt/${rh}pt ${NR};color:${INK}${spread ? ';justify-content:space-between' : ''}"><span>${esc(a)}</span><span data-small="1" style="${F.caps(ls)};color:${MAIN};margin-left:${gp}pt">${esc(b)}</span></div>`).join('')}; }
    return null; };
  // the highlights on small square marks in the main color (the postcard front's list); cols 2 or 3: columns across a wide measure
  const tagList = D => { if(!(window.FXS && FXS.tagFacts)) return []; let t = [];
    try { t = FXS.tagFacts(D).tags || []; } catch(e){ t = []; }
    t = t.filter(x => x && !SocialSet.CONDITION.test(x)).filter((x, i, a) => !a.slice(0, i).some(u => window.SW && SW.sameFact ? SW.sameFact(x, u) : x === u));
    const rank = x => /\b(19|20)\d\d\b/.test(x) ? 0 : /^new\b|replaced|updated|remodel|renovat|added\b/i.test(x) ? 1 : 2;
    return t.map((x, i) => [rank(x), i, x]).sort((p, q) => p[0] - q[0] || p[1] - q[1]).map(x => x[2]); };
  // (ruled: a hairline over every row, the postcards' ruled list)
  const bullets = (T, list, w, k, rows, cols, ruled) => { cols = cols || 1; if(rows < 1) return null;
    const g = r2(12*T.f), fs0 = r2(Math.max(T.FB, T.FB*1.06*Math.min(k, 1.35)));
    for(let fs = fs0; fs >= T.FB - .01; fs -= .5){ const dot = Math.max(5, fs*.42), gp = fs*.7, iw = t => T.tw(t, F.hl(fs)) + dot + gp + 1;
      const fit = list.filter(t => iw(t) <= (cols > 1 ? w*.6 : w - 1)).slice(0, rows*cols); if(fit.length < rows*cols){ if(fs > T.FB + .01) continue; if(cols > 1 || fit.length < 2) return null; }
      const cws = [...Array(cols)].map((_, j) => Math.max(0, ...fit.filter((_, i) => i % cols === j).map(iw))), sum = cws.reduce((p, q) => p + q, 0);
      if(sum + (cols - 1)*g > w){ if(fs > T.FB + .01) continue; return null; }
      const gap = cols > 1 ? (w - sum)/(cols - 1) : 0, xs = cws.map((_, j) => cws.slice(0, j).reduce((p, q) => p + q + gap, 0));
      const rh = fs*1.62, nr = Math.ceil(fit.length/cols);
      return {h: nr*rh, n: fit.length, gap, wide: cols > 1 ? w : Math.max(...cws), html: (x, y) => (ruled ? [...Array(nr)].map((_, r) => hair(x, y + r*rh - .5, w)).join('') : '') + (gap > 44*T.f ? cws.slice(0, -1).map((_, j) => vhair(x + xs[j] + cws[j] + gap/2, y + rh*.18, nr*rh - rh*.36)).join('') : '') + fit.map((t, i) => `<div class="wes-bul" style="left:${x + xs[i % cols]}pt;top:${y + Math.floor(i/cols)*rh}pt;width:${cols > 1 ? cws[i % cols] + 1 : w}pt;height:${rh}pt"><i style="width:${dot}pt;height:${dot}pt;margin-right:${gp}pt"></i><span data-slot="hl.${i}" data-lines="1" style="${F.hl(fs)};line-height:${rh}pt;color:${INK}">${esc(t)}</span></div>`).join('')}; }
    return null; };

  // ---------- Just Sold: the question and the agent's own note ----------
  // "Thinking about selling?" in Newsreader (the Just Sold postcard front): one line, or two where the measure cannot hold it
  const ask = (T, w, max, color, al) => { const s1 = T.one(Q, F.q, w, Math.max(max, T.FB), T.FB); if(s1 && (s1 >= T.FB*1.15 || !T.one('Thinking about', F.q, w, max, T.FB*1.3))) return {h: s1*1.25, wide: T.tw(Q, F.q(s1)), html: (x, y) => txt('sold.q', Q, x, y, w, s1, 1.25, F.q, color, {align: al})};
    const s2 = T.one('Thinking about', F.q, w, max, T.FB); if(!s2) return s1 ? {h: s1*1.25, wide: T.tw(Q, F.q(s1)), html: (x, y) => txt('sold.q', Q, x, y, w, s1, 1.25, F.q, color, {align: al})} : null;
    return {h: s2*2.4, wide: T.tw('Thinking about', F.q(s2)), html: (x, y) => txt('sold.q', 'Thinking about', x, y, w, s2, 1.2, F.q, color, {align: al}) + txt('sold.q2', 'selling?', x, y + s2*1.2, w, s2, 1.2, F.q, color, {align: al})}; };
  // the note's wordings: the writer's sentences in order from the first, each in its short or long form
  const notePool = D => { if(D._weNotes) return D._weNotes;
    const N = (((((D.sw || {}).pc || {}).js || {}).front || {}).note || {}), S = [].concat(N.s || []).map(x => [].concat(x).map(String).filter(t => !SocialSet.CONDITION.test(t))).filter(a => a.length);
    const out = [], sh = a => a[0], lg = a => a[a.length - 1], n = Math.min(S.length, 6);
    for(let mask = 3; mask < (1 << n); mask += 2){ const run = S.filter((_, i) => i < n && (mask & (1 << i))); out.push(run.map(sh).join(' '), run.map(lg).join(' ')); if(run.length > 1) out.push(run.map((a, i) => i === 0 ? lg(a) : sh(a)).join(' ')); }
    out.push(SocialSet.SOLD_POST);
    return (D._weNotes = out.filter((t, i, a) => a.indexOf(t) === i)); };
  // the fullest wording that sets in maxN lines or fewer at width w: every line 80%+ and the last 90%+ of the measure (owner 11/8),
  // the measure narrowed a little or the type raised to get there
  const pickNote = (T, D, w, s0, maxN, grow) => { const list = notePool(D); let best = null; T.pn = T.pn || {}; const key = [Math.round(w*2), s0, maxN, grow ? 1 : 0].join('|'); if(key in T.pn) return T.pn[key];
    for(const m of (grow ? [1, .96, .92] : [1, .94, .88, .82])) for(const s of [s0, r2(s0*1.06), r2(s0*1.12)].concat(grow ? [r2(s0*1.2), r2(s0*1.3), r2(s0*1.4)] : [])) for(const t of list){ const ww = w*m, r = T.rows(t, F.body(s), ww, s*1.42); if(r.n > maxN) continue;
      if(r.n === 1 ? r.wide < .9*ww : (r.last < .9*ww || r.ws.slice(0, -1).some(x => x < .8*ww))) continue;
      const sc = r.n*100 + m*30 - (s - s0)*3 + t.length*.05 - (t === SocialSet.SOLD_POST ? 60 : 0); if(!best || sc > best.sc) best = {t, n: r.n, s, w: ww, sc}; }
    if(!best) return (T.pn[key] = null);
    T.pn[key] = best; best.h = best.n*best.s*1.42;
    best.html = (x, y) => txt('sold.note', best.t, x, y, best.w, best.s, 1.42, F.body, TEXT, {n: best.n});
    return best; };
  // P24's white box on the color block, sized to the note, the note in ink inside it
  const noteBox = (T, nt, W0, full) => { const bx = r2(11*T.f), by = r2(8*T.f), bw = full ? W0 : Math.min(W0, nt.w + 2*bx), h = nt.h + 2*by;
    return {h, w: bw, html: (x, y) => rect(x + (W0 - bw)/2, y, bw, h, 'background:#fff') + nt.html(x + (W0 - bw)/2 + (bw - nt.w)/2, y + by)}; };
  const boxPad = T => 2*r2(11*T.f);

  // ---------- the agent: the name in Newsreader over the number in Hanken 600, REALTOR(R), the square headshot, the one logo ----------
  // tone 'band': reversed on the block of the main color. mode 'row': the headshot, the lines, the logo at the right end;
  // 'stack': the headshot and the lines centered, the logo centered under them.
  const agent = (D, T, w, k, tone, mode) => {
    const A = D.agent || {}, hsOn = OHL.cardMode(D) === 'headshot' && !!A.headshot, nar = A.nar || /realtor/i.test(A.designation || ''), onB = tone === 'band', gap = r2(9*T.f);
    const cN = onB ? ONB : INK, cP = onB ? ONB : MAIN, cT = onB ? ONB : TEXT, kk = Math.max(.75, Math.min(k, 1.35));
    const logo = (x, y, lw, lh, c) => `<div class="abs wes-logo${c ? ' c' : ''}" style="left:${x}pt;top:${y}pt;width:${lw}pt;height:${lh}pt;color:${cN}">${OHL.logo(D, onB ? 'dark' : 'light', '')}</div>`;
    const lines = cw => { const ps = T.one(A.phone || '', F.phone, cw, T.FB*1.18*kk, T.FB), ns = T.one(A.name || '', F.name, cw, T.FB*1.6*kk, T.FB*1.1), ds = r2(Math.max(T.FS, T.FS*Math.min(kk, 1.15))); if(!ps || !ns) return null;
      const nW = T.tw(A.name || '', F.name(ns)), pW = T.tw(A.phone || '', F.phone(ps)), dW = nar ? T.tw('REALTOR®', F.caps(ds)) : 0; if(dW > cw) return null;
      const at = !nar ? '' : pW + ps*.7 + dW <= cw ? 'phone' : nW + ns*.5 + dW <= cw ? 'name' : 'own';
      const th = ns*1.2 + (at === 'own' ? ds*1.35 : 0) + ps*1.3, wide = Math.max(nW + (at === 'name' ? ns*.5 + dW : 0), pW + (at === 'phone' ? ps*.7 + dW : 0), at === 'own' ? dW : 0);
      return {th, wide, ns, html: (x, y) => { const py = y + ns*1.2 + (at === 'own' ? ds*1.35 : 0);
        return txt('agent.name', A.name || '', x, y, nW + 2, ns, 1.2, F.name, cN) + txt('agent.phone', A.phone || '', x, py, pW + 2, ps, 1.3, F.phone, cP)
          + (at === 'phone' ? txt('agent.desig', 'REALTOR®', x + pW + ps*.7, py + ps*1.3*.79 - ds*1.3*.79, dW + 2, ds, 1.3, F.caps, cT, {small: 1})
            : at === 'name' ? txt('agent.desig', 'REALTOR®', x + nW + ns*.5, y + ns*1.2*.79 - ds*1.3*.79, dW + 2, ds, 1.3, F.caps, cT, {small: 1})
            : at === 'own' ? txt('agent.desig', 'REALTOR®', x, y + ns*1.2, dW + 2, ds, 1.3, F.caps, cT, {small: 1}) : ''); }}; };
    const hs = (x, y, hw, hh) => `<div class="abs wes-hs" style="left:${x}pt;top:${y}pt;width:${hw}pt;height:${hh}pt"><img src="${esc(A.headshot)}" alt=""></div>`;
    let hsW0 = hsOn ? Math.round((T.FB*1.6*kk*1.2 + T.FB*1.18*kk*1.3)*.84) : 0, tx = hsOn ? hsW0 + gap : 0;
    if(hsOn && mode !== 'row' && !lines(w - tx)){ hsW0 = Math.round(hsW0*.8); tx = hsW0 + gap; }
    if(mode === 'row'){ const lmin = Math.max(34*T.f, w*.22), L = lines(w - tx - lmin - gap*1.5); if(!L) return null;
      const th = Math.max(L.th, hsOn ? hsW0*1.1 : 0), lw = Math.min(w - tx - L.wide - gap*1.5, th*4.4), lh = Math.min(th, Math.max(L.th*.92, lw/3.4));
      return {h: th, lw, html: (x, y) => (hsOn ? hs(x, y, hsW0, th) : '') + L.html(x + tx, y + (th - L.th)/2) + logo(x + w - lw, y + (th - lh)/2, lw, lh)}; }
    const L = lines(w - tx); if(!L) return null;
    const th = Math.max(L.th, hsOn ? hsW0*1.1 : 0), lh = r2(Math.max(L.ns*1.35, T.FB*1.55)), gl = r2(6*T.f), tot = tx + L.wide, x0 = (w - tot)/2, lw = Math.min(w, lh*3.6);
    return {h: th + gl + lh, html: (x, y) => (hsOn ? hs(x + x0, y, hsW0, th) : '') + L.html(x + x0 + tx, y + (th - L.th)/2) + logo(x + (w - lw)/2, y + th + gl, lw, lh, 1)};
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
      best.html = (x, y, W0) => txt('writeup', best.t, x + (W0 - best.w)/2, y, best.w, best.s, 1.42, F.body, TEXT, {n: best.n}); }
    return (T.wu[key] = best); };

  const WS = {};
  // ================= post, pin, story, square =================
  // Just Listed: the house square inside the white margins across the head; under it JUST / LISTED on the double rule at the left,
  // a column hairline, and the city line, the street and the facts beside it (the postcard front's wide-house arrangement); the
  // writer's lines, the highlights on their square marks, and the band of the main color across the foot with the agent and the
  // logo reversed on it. Just Sold: the house inside the white margins; under it the block of the main color to the foot holding
  // the words centered: the city line, JUST SOLD, the street, the short double rule, the question, the note in the white box, a
  // hairline, the agent. A story's foot is two rooms on the margins (no words in the top and bottom 250 px).
  const tall = (D, L, W, H, shape) => {
    const T = kit(D, shape), {f, FE, FB, FS} = T, X = heroKit(D, f), Li = D.listing, sold = D.piece.moment === 'js', story = shape === 'story';
    const m = r2(15*f), pad = r2(19*f), g = r2(8*f), gv = r2(11*f), w = W - 2*pad, pw = W - 2*m, gp = r2(11*f), BOT = story ? H - Math.max(96, r2(100*f)) : H, tags = sold ? [] : tagList(D), P = sold ? [] : parts(D);
    const same = (a, c) => window.SW && SW.sameFact ? SW.sameFact(a, c) : false;
    const build = (k, o) => {
      const ag = agent(D, T, w, k, 'band', 'row'); if(!ag) return null;
      if(!sold){
        const bp = r2(10*f*Math.min(Math.max(k, .8), 1.25)), bandH = ag.h + 2*bp;
        const wb = wordBlock(T, 'Listed', w*(o.wk || .5), FE*3.5*k, FE*1.5, INK); if(!wb) return null;
        const cw = w - wb.w - 2*gv, st0 = street(T, Li, cw, Math.min(wb.ss*.72, FE*1.7*Math.min(k, 1.5))); if(!st0) return null;
        const st = withPlace(T, st0, Li, cw, k, MAIN); if(!st) return null;
        let fr = null, fb = null, wu = null, bul = null; const nMin = Math.min(P.length, 4), lim = wb.h*(o.lf || 1.08) - st.h - g*.7;
        for(const kr of [2, 1.7, 1.45, 1.2, 1, .8, .6]){ if((kr > k*1.25 && kr > 1) || T.FB*1.5*kr > wb.ss*.62) continue;
          for(const cols of [1, 2]) for(let n = Math.min(P.length, cols > 1 ? 6 : 5); n >= nMin && !fr; n--){ if(cols > 1 && n % 2) continue; const c = factRows(T, P.slice(0, n), cw, kr, cols); if(!c || c.h > lim) continue;
            if(cols > 1 || c.wide >= cw*.55) fr = c; else { fb = fb || c; break; } }
          if(fr) break; }
        fr = fr || fb; if(!fr) return null;
        const col = [[st, 0], [fr, g*.7]];
        if(o.wl){ wu = writeUp(T, D, w, r2(Math.max(FB, FB*1.03*Math.min(k, 1.3))), o.wl); if(!wu) return null; }
        if(o.bul){ const tg = wu ? tags.filter(t => !wu.pk.some(x => same(t, x))) : tags, b3 = bullets(T, tg, w, k, o.bul, 3), b2 = bullets(T, tg, w, k, o.bul, 2); bul = b3 && (!b2 || b3.gap <= b2.gap) ? b3 : b2; if(!bul) return null; }
        const colH = total(col), pairH = Math.max(wb.h, colH), textH = g*1.5 + pairH + (wu ? g*1.3 + wu.h : 0) + (bul ? g*1.2 + bul.h : 0) + g*1.5;
        return {ag, bp, bandH, wb, cw, col, colH, pairH, bul, wu, textH, slack: Math.max(0, cw - Math.max(st.w || 0, fr.wide || cw)), room: BOT - bandH - textH - m};
      }
      // o.c: a short image gives up the city line and the foot hairline (1), then the question as well (2), and closes its gaps
      const c = o.c || 0, gk = c ? .8 : 1, kn = Math.min(k, 1.6), wl = wordLine(T, 'Sold', w, FE*3.6*k, FE*1.6, ONB, true); if(!wl) return null;
      const st = street(T, Li, w, Math.max(FE, Math.min(wl.ss*.66, FE*2.2*k)), 'center'); if(!st) return null;
      const eb = c ? none : placeLine(T, Li, w, k, ONB, Math.min(w, wl.w), 'center') || none, q = c > 1 ? none : ask(T, w, FB*1.7*kn, ONB, 'center'); if(!q) return null;
      const nt = pickNote(T, D, w - boxPad(T), r2(Math.max(FB*(story || shape === 'pin' ? 1.3 : 1), FB*1.02*kn)), o.nl); if(!nt || (nt.n < 2 && o.nl > 1)) return null;
      const stB = {h: st.h, html: (x, y) => st.html(x, y, ONB)}, hr = {h: 1, html: (x, y) => hair(x, y, w, RULEB)};
      const blocks = [[eb, 0], [mid(wl, w), eb.h ? g*.9 : 0], [stB, g*.9*gk], [rule2(T, w, ONB), g*.7*gk], q.h ? [q, g*gk] : null, [noteBox(T, nt, w, true), g*gk], c ? null : [hr, g*1.3], [ag, g*1.1*gk]].filter(Boolean);
      const textH = total(blocks) + g*3.2*gk;
      return {ag, wl, nt, gk, blocks, textH, slack: 0, room: BOT - textH - m - gp};
    };
    const opts = sold ? [4, 3, 2, 1].map(nl => ({nl})).concat([{nl: 3, c: 1}, {nl: 2, c: 1}, {nl: 2, c: 2}, {nl: 1, c: 2}]) : shape === 'square' ? [{wl: 2, bul: 0}, {wl: 0, bul: 1}, {wl: 0, bul: 0}] : shape === 'post' ? [{wl: 3, bul: 1}, {wl: 3, bul: 0}, {wl: 2, bul: 1}, {wl: 2, bul: 0}] : [{wl: 3, bul: 2}, {wl: 3, bul: 1}, {wl: 2, bul: 1}, {wl: 3, bul: 0}, {wl: 2, bul: 0}];
    const KMAX = 2.4, KMIN = .7, need = Math.min(X.nat(pw), X.min(pw) + (story ? 1 : .6)*(X.nat(pw) - X.min(pw)));
    const capH = Math.ceil(X.nat(pw)*1.05);   // the house photo whole: never cropped in from the sides
    let pick = null;
    for(const o0 of opts) for(const lf of (sold ? [1] : [1.08, 1.4])) for(const wk of (sold ? [1] : [.62, .56, .5, .44, .38])){ const o = Object.assign({wk, lf}, o0);
      for(let k = KMAX; k >= KMIN - .001; k -= .1){ const B = build(k, o); if(!B || B.room < (k < KMIN + .05 ? X.min(pw) : need)) continue;
        const sc = sold ? Math.min(k, 1.6)*.6 + B.nt.n*.4 - (B.nt.t === SocialSet.SOLD_POST ? 1.2 : 0) - (o.c || 0)*.5 - (B.room < need ? 2 : 0) + B.wl.ss/FE*.45 - Math.max(0, B.room - capH)/H*8
          : Math.min(k, 1.5)*.6 + (o.bul || 0)*.25 + (o.wl || 0)*.35 + B.wb.ss/FE*.45 - Math.abs(B.colH - B.wb.h)/B.pairH*.5 - B.slack/w*4 - Math.max(0, B.room - capH)/H*8;
        if(!pick || sc > pick.sc) pick = {o, k, sc}; break; } }
    // nothing leaves the house its room at these sizes: the smallest type, the fewest lines, and the picture takes what is left
    if(!pick) for(const o of (sold ? [{nl: 2, c: 2}, {nl: 1, c: 2}] : [{wl: 0, bul: 0, wk: .5, lf: 1.4}, {wl: 0, bul: 0, wk: .44, lf: 1.8}, {wl: 0, bul: 0, wk: .36, lf: 2.2}])){ const B = build(KMIN, o); if(B){ pick = {o, k: KMIN}; break; } }
    if(!pick){ T.done(); return CSS; }
    const B = build(pick.k, pick.o);
    // the picture: as tall as the room allows while the house stands whole; a room too short for it narrows the picture and a room
    // photo stands beside it on the same margins
    let room = B.room, pwF = pw, ph;
    if(room < X.min(pw)){ pwF = Math.floor(pw*room/X.min(pw)); ph = X.tallest(pwF, room) || room; }
    else ph = X.tallest(pw, Math.min(room, capH)) || Math.min(room, X.nat(pw));
    const spare = Math.max(0, room - ph), gs = r2(5*f), sideW = pw - pwF - gs, side = sideW >= 44*f ? X.side() : null;
    let h = CSS + (side ? X.flat(side, m + pwF + gs, m, sideW, ph) : '') + X.flat(X.id, side ? m : m + (pw - pwF)/2, m, pwF, ph), y = m + ph;
    if(!sold){ const e = spare/4;
      y += g*1.5 + e;
      h += B.wb.html(pad, y + (B.pairH - B.wb.h)/2) + vhair(pad + B.wb.w + gv, y + 2, B.pairH - 4) + flow(B.col, pad + B.wb.w + 2*gv, y, B.pairH, g);
      y += B.pairH;
      if(B.wu){ y += g*1.3 + e; h += B.wu.html(pad, y, w); y += B.wu.h; }
      if(B.bul){ y += g*1.2 + e; h += B.bul.html(pad, y); y += B.bul.h; }
      const by = BOT - B.bandH;
      h += rect(0, by, W, B.bandH + (story ? 0 : 1), `background:${BLK}`) + B.ag.html(pad, by + B.bp);
    } else { const yB = y + gp;
      h += rect(0, yB, W, BOT - yB + (story ? 0 : 1), `background:${BLK}`) + flow(B.blocks, pad, yB + g*1.6*B.gk, BOT - yB - g*3.2*B.gk, g*1.6);
    }
    if(story) h += X.strip(m, BOT + m*.6, pw, H - BOT - m*1.6, 2);
    T.done();
    return h;
  };

  // ================= wide (X) and Google Business Profile =================
  // Just Listed: the house square inside the white margins at the right, the street and the city line under it as its caption; on
  // the paper beside it JUST / LISTED on the double rule across the column, the facts one to a row with hairlines between them and
  // the highlights on their square marks; the band of the main color across the foot with the agent and the logo. Just Sold (the
  // Just Sold postcard front): the house inside the white margins at the left with the same caption; the block of the main color
  // down the right, off three edges, holding JUST / SOLD on the double rule, the question, the note in the white box, a hairline
  // and the agent, centered.
  const card = (D, L, W, H, shape) => {
    const T = kit(D, shape), {f, FE, FB, FS} = T, X = heroKit(D, f), Li = D.listing, sold = D.piece.moment === 'js', b = sold ? 'Sold' : 'Listed';
    const pad = r2(Math.min(17*f, W*(shape === 'wide' ? .035 : .045))), pv = r2(Math.min(15*f, H*(shape === 'wide' ? .03 : .04))), g = r2(Math.min(8*f, H*.03)), gC = r2(Math.min(15*f, W*.035)), P = sold ? [] : parts(D), tags = sold ? [] : tagList(D);
    // the agent across the foot on the block: every Just Listed image (the foot band), and the Just Sold wide image, whose side
    // column cannot hold the headshot beside the name: there the block turns the corner and runs across the foot as well (an L)
    // (tried only after the plain side block, which a tall house needs for its height)
    const agF = !sold || shape === 'wide' ? agent(D, T, W - 2*pad, shape === 'wide' ? .76 : .95, 'band', 'row') : null; if(!sold && !agF){ T.done(); return null; }
    const bp = r2(7*f*(shape === 'wide' ? .6 : .9));
    let agB = sold ? null : agF, bandH = agB ? agB.h + 2*bp : 0, room = H - bandH - 2*pv;
    const hole = .0295*W*H, rule = cw => ({h: 1, html: (x, y) => hair(x, y, cw, RULEB)});
    const mm = new Map(), memo = (key, fn) => { if(!mm.has(key)) mm.set(key, fn()); return mm.get(key); }, sideOn = !!X.side();
    const search = strict => { let pick = null; const take = c => { if(!pick || c.sc > pick.sc) pick = c; };
      for(let fr = .64; fr >= (sold ? .455 + pad/W : strict ? .5 : .46); fr -= (shape === 'wide' ? .01 : .02)){
        const PX = Math.round(W*(1 - fr)), PW = (sold ? Math.round(W*fr) : W - PX) - pad, cx = sold ? pad + PW + gC*1.3 : pad, cw = sold ? W - pad - cx : PX - pad - gC; if(cw < 70*f) continue;
        // the caption's street large where the picture keeps its height, at the reading floor where the house needs the room
        let stU = null, capFix = 0, PH = 0;
        for(const sm of [1.6, 1.3, 1]){ stU = caption(T, Li, PW, FE*sm, MAIN); if(!stU) break;
          capFix = g*1.3 + stU.h;
          PH = X.tallest(PW, Math.min(room - capFix, PW/1.04)); if(PH) break; }   // never a slice: no taller than its width
        if(!stU || !PH) continue;
        const slackU = room - PH - capFix, area = PW*PH/(W*H), slP = slackU >= 34*f && sideOn ? 20 : slackU*3;   // room left under the caption takes two rooms on the margins
        const c0 = Math.min(6, H*(sold ? .27 : .2)/FE);
        for(const cap of (sold ? [6, c0, c0*.84, c0*.7, c0*.56, 0] : [c0, c0*.84, c0*.7, c0*.56, 0])){
          const wb = cap ? wordBlock(T, b, cw, FE*cap, FE*1.5, sold ? ONB : INK, cw, sold) : wordLine(T, b, cw, FE*2.6, FE, sold ? ONB : INK, false, cw, sold); if(!wb || (cap && cap < (sold ? 6 : c0) && wb.ss < FE*cap - .6)) continue;
          const wbB = wb;
          const pen = (cap ? 0 : 70) + ((cw + gC + 6*f - wb.w)*(wb.h + 12*f) > hole*(sold ? 2 : 1) ? 200 : 0) + Math.max(0, cw - wb.w - 10*f)*(sold ? 1.5 : 3);
          if(!sold){
            for(const kr of [1.5, 1.3, 1.1, .9, .67]){ if(T.FB*1.5*kr > wb.ss*.7) continue;
              // a wide column sets the facts and the highlights two across, so no room stands empty beside them
              for(const cols of [1, 2]) for(let n = Math.min(P.length, 6); n >= Math.min(P.length, 4); n--){ if(cols > 1 && n % 2) continue; const fc = memo(['f', n, cw, kr, cols].join('|'), () => factRows(T, P.slice(0, n), cw, kr, cols, false, cols === 1)); if(!fc) continue;
                for(let nb = cols > 1 ? 3 : 5; nb >= 0; nb--){ if(nb*cols === 1) continue; const bl = nb ? memo(['b', nb, cw, kr, cols].join('|'), () => bullets(T, tags, cw, kr, nb, cols, true)) : null; if(nb && (!bl || bl.n < nb*cols)) continue;
                  const blocks = [[wbB, 0], [fc, g*1.2]].concat(bl ? [[bl, 0]] : []), tot = total(blocks); if(tot > room) continue;
                  const left = room - tot, sl = !bl || cols > 1 ? 0 : Math.max(0, cw + gC - bl.wide), bare = bl && sl*(bl.h/bl.n + left/2) > hole*.75 ? 300 : 0;
                  take({wb, blocks, left, PX, PW, PH, cx, cw, slackU, stU, sc: 40 + n*30 + kr*20 + nb*cols*14 - Math.min(45, sl) - bare + wb.ss/FE*14 + area*420 - left*3 - slP - pen}); break; } } }
            continue; }
          for(const k of [1.35, 1.15, 1, .8]) for(const am of ['stack', 'row']) for(const ru of [1, 0]){
            if(agB && (am !== 'stack' || ru)) continue;
            const ag = agB ? none : memo(['a', cw, k, am].join('|'), () => agent(D, T, cw, k, 'band', am)); if(!ag) continue;
            const foot = agB ? [] : ru ? [[rule(cw), g*1.1], [ag, g*1.1]] : [[ag, g*1.05]];
            let best = null;
            // the question over the note; where the column cannot hold both with the agent's own words, the note alone
            for(const q of [memo(['q', cw, k].join('|'), () => ask(T, cw, FB*1.6*k, ONB, 'center')), none]) if(q) for(let nl = 7; nl >= 1; nl--){ const s0 = r2(Math.max(FB, FB*1.02*Math.min(k, 1.15))), nt = pickNote(T, D, cw - boxPad(T), s0, nl, true) || pickNote(T, D, cw - boxPad(T), s0, nl); if(!nt || (strict && nt.n < 2)) break;
              const blocks = [[wbB, 0], q.h ? [q, g*1.05] : null, [noteBox(T, nt, cw, true), g*(q.h ? .8 : 1.1)]].filter(Boolean).concat(foot), tot = total(blocks); if(tot > room) continue;
              const sc = (q.h ? 12 : 0) + Math.min(nt.n, 5)*16 + Math.min(nt.t.length, 220)*.25 - (nt.t === SocialSet.SOLD_POST ? 120 : 0); if(!best || sc > best.sc) best = {blocks, tot, sc}; break; }
            if(!best) continue;
            const left = room - best.tot;
            take({k, stU, wb, blocks: best.blocks, left, PX, PW, PH, cx, cw, slackU, agB, bandH, room,
              sc: best.sc + k*25 + wb.ss/FE*14 + area*420 - left*3 - slP - pen - (am === 'row' ? (ag.lw < 58*f ? 60 : 8) : 0) - (ru ? 0 : 5)});
          }
        }
      }
      return pick; };
    let pick = search(true) || search(false);
    if(sold && agF){ agB = agF; bandH = agB.h + 2*bp; room = H - bandH - 2*pv; const p2 = search(true) || search(false);
      if(p2 && (!pick || p2.sc > pick.sc)) pick = p2; else { agB = null; bandH = 0; room = H - 2*pv; } }
    if(!pick){ T.done(); return null; }
    let h = CSS; const cg = g*1.3, tot0 = pick.PH + cg + pick.stU.h, sH = room - tot0 - cg, strip = sH >= 34*f - cg && X.side() ? X.strip(sold ? pad : pick.PX, pv + tot0 + cg, pick.PW, sH, 2) : '', y0 = strip ? pv : pv + (room - tot0)/2;
    h += strip;
    if(!sold){
      h += rect(0, H - bandH, W, bandH + 1, `background:${BLK}`) + agB.html(pad, H - bandH + bp);
      h += X.flat(X.id, pick.PX, y0, pick.PW, pick.PH) + pick.stU.html(pick.PX, y0 + pick.PH + cg) + flow(pick.blocks, pick.cx, pv, room, g*.9);
    } else {
      const BX = pick.cx - gC*.8;
      h += rect(BX, -1, W - BX + 1, H + 2, `background:${BLK}`) + (agB ? rect(-1, H - bandH, W + 2, bandH + 1, `background:${BLK}`) + agB.html(pad, H - bandH + bp) : '');
      h += X.flat(X.id, pad, y0, pick.PW, pick.PH) + pick.stU.html(pad, y0 + pick.PH + cg) + flow(pick.blocks, pick.cx, pv, room, g*.9);
    }
    T.done();
    return h;
  };
  WS.portrait = (D, L, W, H, shape) => tall(D, L, W, H, shape);
  WS.landscape = (D, L, W, H, shape) => card(D, L, W, H, shape) || tall(D, L, W, H, shape);

  // ================= carousel photo slides: the room square inside the white margins; under it the double rule across the
  // measure, then JUST LISTED / JUST SOLD, a column hairline and the city line over the street =================
  WS.slide = (D, L, W, H) => {
    const T = kit(D, 'slide'), {f, FE} = T, X = heroKit(D, f), m = r2(15*f), g = r2(8*f), gv = r2(11*f), w = W - 2*m, sold = D.piece.moment === 'js', Li = D.listing, R = rule2(T, w, INK);
    let wl = null, st = null;
    for(let z = FE*2.4; z >= FE - .01 && !st; z -= 1){ wl = wordLine(T, sold ? 'Sold' : 'Listed', w*.56, z, FE, INK); if(!wl) break; const cw = w - wl.w - 2*gv, s0 = street(T, Li, cw, Math.max(FE, wl.ss*.7)); st = s0 ? withPlace(T, s0, Li, cw, 1, MAIN) : null; }
    let foot, draw;
    if(wl && st){ const rowH = Math.max(wl.h, st.h); foot = g*1.3 + R.h + g*1.5 + rowH + g*1.8;
      draw = y => wl.html(m, y + (rowH - wl.h)/2) + vhair(m + wl.w + gv, y, rowH) + st.html(m + wl.w + 2*gv, y + (rowH - st.h)/2); }
    else { wl = wordLine(T, sold ? 'Sold' : 'Listed', w, FE*2, FE, INK); st = withPlace(T, street(T, Li, w, FE*1.3), Li, w, 1, MAIN) || none; foot = g*1.3 + R.h + g*1.5 + wl.h + g + st.h + g*1.6;
      draw = y => wl.html(m, y) + st.html(m, y + wl.h + g); }
    const ph = H - foot - m, h = CSS + X.flat(D.piece.photo, m, m, w, ph) + R.html(m, m + ph + g*1.3) + draw(m + ph + g*1.3 + R.h + g*1.5);
    T.done();
    return h;
  };
  window.WESocial = WS;
})();

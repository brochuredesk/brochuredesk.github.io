/* templates/serif-headline/sh-social.js: Serif Headline's own Just Listed and Just Sold social images (owner 11/18/2026: every
   follow-on piece matches its set's main pieces; owner 12/1/2026: build the missing socials in each set's design language). Plugs
   into templates/_shared/socialset.js (fonts, data, the checks) and replaces its three layouts for this set only; nothing shared
   changes.

   Read off the approved Serif Headline pieces (postcard.html, flyer.html, foldover.html / sh-fo.js, sh-tokens.css, sh-marks.css):
     - white paper and near-black ink; the agent's main color as the second voice and as THE FLOOR, the one solid field that runs
       edge to edge under the lower part of the image; the kit's accent (gold) only on the floor (every piece; HL.brand)
     - the house inside the white margin, crisp and square, standing across the floor's top edge (the Just Listed postcard front,
       the fold-over cover): the paper shows around its head, the floor around its foot
     - the two-tone headline (.sh-hl): "Just Listed" / "Just Sold" in EB Garamond 500 roman, big and tight, centered, the closing
       word in the main color on the paper, white with the closing word gold on the floor
     - the ruled register (HL.reg): the street in EB Garamond held centered between two thin rules; never shortened or split
     - the facts on outlined rings with the flyer's line icons (HL.ring / HL.ICON), Manrope 600 beside each ring
     - the label (.sh-caps): Manrope 700 tracked capitals, main color on the paper and gold on the floor: the city line
     - Just Listed on the tall images (the postcard front turned upright): the headline, the register and the rings on the paper,
       the house across the seam, and on the floor the writer's lines, the highlights on small gold rings with a white hairline
       under each row (the front's highlight rows), and the agent. A story opens on the house and carries its words on the floor
     - Just Listed on the wide images (the postcard front's side arrangement): the house at the right inside the margin across
       the floor; beside it the label, the stacked two-tone headline and the register on the paper, the facts on white rings and
       the agent on the floor
     - Just Sold (the Just Sold postcard front): the words centered on the floor: JUST SOLD in white and gold, the street, the
       short gold rule, "Thinking about selling?" in gold EB Garamond, the agent's note in the deepened card ruled gold top and
       foot (.sh-card on the floor), the agent. On the wide images the floor is the right side of the card (a vertical seam) and
       the house stands across it, as on the postcard
     - the agent on the floor (agentFoot): the name in EB Garamond over the number in Manrope 600, REALTOR(R) in gold tracked
       caps, the square headshot where the agent shows one, the one logo
     - carousel slides: the room inside the white margin across the floor; on the floor the two-tone line, the street in the
       register, the city label in gold
   Rules carried: no price, no county, no broker address, no beds/baths/square feet on Just Sold and a seller note on every Just
   Sold image, the whole house in every frame, every note and write-up line 80%+ and the last 90%+ of its measure, no photo or
   slide numbers, no rule touching text, text at the phone floors of templates/_shared/readsize.js. */
(function(){
  const K = .375, SHOWN = {wide: 330, gbp: 360}, r2 = v => Math.round(v*2)/2, esc = s => Ivory.esc(s), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const GA = "'EB Garamond'", MN = "'Manrope'";
  const GOLD = 'var(--sh-gold)', FLOOR = 'var(--sh-floor)', FLOOR2 = 'var(--sh-floor2)';
  // the two grounds: the paper and the floor (sh-marks.css: everything on the floor turns white, the second voice gold, the rules heavier)
  const PA = {ink: 'var(--sh-ink)', two: 'var(--sh-main)', body: 'var(--sh-body)', line: 'var(--sh-ink)', lnO: .5, hairO: .3, lnK: 1, ring: 'var(--sh-main)'};
  const FL = {ink: 'var(--sh-on)', two: GOLD, body: 'var(--sh-on-soft)', line: 'var(--sh-on)', lnO: .62, hairO: .45, lnK: 1.6, ring: 'var(--sh-on)'};
  const Q = 'Thinking about selling?';
  const F = {
    hl: s => `font:500 ${s}pt ${GA};letter-spacing:${(-s*.018).toFixed(2)}pt`,
    ser: s => `font:500 ${s}pt ${GA}`,
    caps: tr => s => `font:700 ${s}pt ${MN};text-transform:uppercase;letter-spacing:${(s*tr).toFixed(2)}pt`,
    fact: s => `font:600 ${s}pt ${MN}`,
    body: s => `font:400 ${s}pt ${MN}`,
    phone: s => `font:600 ${s}pt ${MN};letter-spacing:${(s*.02).toFixed(2)}pt`,
  };
  F.desig = F.caps(.2);
  const CSS = `<style>
    .ss .shs-logo .logo{width:100%;height:100%;display:flex;align-items:center;justify-content:flex-end}
    .ss .shs-logo.c .logo{justify-content:center}
    .ss .shs-logo img{max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;display:block}
    .ss .shs-logo .text{font:500 12pt/1.15 ${GA};text-align:right;color:inherit}
    .ss .shs-hs{position:absolute;overflow:hidden}.ss .shs-hs img{width:100%;height:100%;object-fit:cover;object-position:center 22%;display:block}
    .ss .shs-ring{border-radius:50%;box-sizing:border-box;display:flex;align-items:center;justify-content:center}
    .ss .shs-ring svg{stroke:currentColor;fill:none;stroke-width:1.5;display:block}
    .ss .shs-bul{position:absolute;white-space:nowrap;overflow:hidden;display:flex;align-items:center}
    .ss .shs-bul i{flex:none;display:block;border-radius:50%;box-sizing:border-box}
    .ss .shs-hl i{font-style:normal}
    .ss .wr{white-space:normal;overflow:hidden}</style>`;
  // the flyer's line icons (sh-fo.js HL.ICON, itself the library flyer's)
  const ICON = {
    bed: '<svg viewBox="0 0 24 24"><path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/></svg>',
    bath: '<svg viewBox="0 0 24 24"><path d="M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM6 12V5a2 2 0 0 1 4 0M7 19l-1 2M17 19l1 2"/></svg>',
    area: '<svg viewBox="0 0 24 24"><path d="M4 4h16v16H4zM4 9h5M15 4v5M9 20v-5M20 15h-5"/></svg>',
    cal: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="1.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    lot: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" stroke-dasharray="2.2 1.8"/><path d="M7.5 14.5l4.5-4 4.5 4M9 13.2V17h6v-3.8"/></svg>',
  };
  const icon = (name, size) => (ICON[name] || ICON.area).replace('<svg', `<svg style="width:${size}pt;height:${size}pt"`);

  // ---------- measuring ----------
  const kit = (D, shape) => {
    const f = D.piece.px[0]/(SHOWN[shape] || 393)*K*1.03;
    const T = {f, FE: Math.ceil(16*f*2)/2, FB: Math.ceil(12*f*2)/2, FS: Math.ceil(10*f*2)/2, RW: Math.max(1, r2(.9*f))};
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
  const rect = (x, y, w, h, css) => `<div class="abs" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt;${css}"></div>`;
  const ln = (T, x, y, w, tn) => rect(x, y, w, T.RW*tn.lnK, `background:${tn.line};opacity:${tn.lnO}`);          // a register rule
  const hair = (T, x, y, w, tn) => rect(x, y, w, Math.max(1, T.RW*tn.lnK*.8), `background:${tn.line};opacity:${tn.hairO}`);
  const txt = (slot, t, x, y, w, s, lhK, face, color, o) => { o = o || {}; const n = o.n || 1;
    return `<div class="abs ${n > 1 ? 'wr' : 'nw'}" data-slot="${slot}" data-lines="${n}"${o.small ? ' data-small="1"' : ''} style="left:${x}pt;top:${y}pt;width:${w}pt;height:${n*s*lhK + (n > 1 ? s*.15 : 0)}pt;${face(s)};line-height:${s*lhK}pt;color:${color};text-align:${o.align || 'left'};${o.css || ''}">${o.html || esc(t)}</div>`; };
  const none = {h: 0, html: () => ''};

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
    // room photos square on the gutters (the foot of a story: no words in its bottom 250 px; under a house that cannot fill its frame)
    X.strip = (x, y, w, h, n) => { const all = window.OHEmail ? OHEmail.support(D, id, n + 6) : OHL.photos(D).filter(p => p !== id && !Ivory.fullHouse(D, p)), root = p => String((D.photos[p] || {}).tags || p).split(',')[0].trim().toLowerCase().replace(/[\s\d]+$/, '').replace(/b$/, ''), ids = [];
      all.forEach(p => { if(ids.length < n && !ids.some(q => root(q) === root(p))) ids.push(p); }); if(!ids.length || h < 30) return '';
      const g = r2(4*f), cw = (w - (ids.length - 1)*g)/ids.length;
      return ids.map((p, i) => X.shot(p, x + i*(cw + g), y, cw, h)).join(''); };
    // the house in a frame w x h inside the margin: whole at that height, else as tall as it stands whole with the rooms in a row under it
    X.block = (w, h) => { const gp = r2(4*f), minS = 40*f;
      if(X.whole(w, h)) return {strip: 0, html: (x, y) => X.shot(id, x, y, w, h)};
      const ph = X.tallest(w, h - gp - minS); if(!ph) return null;
      const sh = h - ph - gp, n = clamp(Math.round(w/(sh*1.45)), 1, 3);
      return {strip: 1, html: (x, y) => X.shot(id, x, y, w, ph) + X.strip(x, y + ph + gp, w, sh, n)}; };
    return X;
  };

  // ---------- words ----------
  // the two-tone headline: Just Listed / Just Sold, centered in w; one line, or stacked where a column is narrow
  const headline = (T, b, w, max, min, tn, stack) => {
    if(stack){ const s1 = T.one('Just', F.hl, w, max, min), s2 = T.one(b, F.hl, w, max, min); if(!s1 || !s2) return null; const ss = Math.min(s1, s2), lh = r2(ss*.92);
      const one = (slot, t, x, y, c) => `<div class="abs nw shs-hl" data-slot="${slot}" data-lines="1" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${lh}pt;${F.hl(ss)};line-height:${lh}pt;color:${c};text-align:center">${esc(t)}</div>`;
      return {ss, h: 2*lh + ss*.06, wide: Math.max(T.tw('Just', F.hl(ss)), T.tw(b, F.hl(ss))), html: (x, y) => one('moment', 'Just', x, y, tn.ink) + one('moment.1', b, x, y + lh, tn.two)}; }
    const t = 'Just ' + b, ss = T.one(t, F.hl, w, max, min); if(!ss) return null; const lh = r2(ss*1.02);
    return {ss, h: lh, wide: T.tw(t, F.hl(ss)), html: (x, y) => `<div class="abs nw shs-hl" data-slot="moment" data-lines="1" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${lh}pt;${F.hl(ss)};line-height:${lh}pt;color:${tn.ink};text-align:center">Just <i style="color:${tn.two}">${esc(b)}</i></div>`}; };
  // the ruled register: the street in EB Garamond centered between two thin rules; whole, on one line, never under the reading floor
  const register = (T, t, w, max, tn) => { const s = T.one(t, F.ser, w - 4*T.f, Math.max(max, T.FE), T.FE); if(!s) return null;
    const tw = T.tw(t, F.ser(s)), rw = w, lw = T.RW*tn.lnK, hh = r2(s*1.62), lh = s*1.2;
    return {h: hh + lw, s, wide: rw, tw, html: (x, y) => { const rx = x + (w - rw)/2; return ln(T, rx, y, rw, tn) + ln(T, rx, y + hh, rw, tn)
      + `<div class="abs nw" data-slot="address" data-lines="1" style="left:${x}pt;top:${y + lw + (hh - lw - lh)/2}pt;width:${w}pt;height:${lh}pt;${F.ser(s)};line-height:${lh}pt;color:${tn.ink};text-align:center">${esc(t)}</div>`; }}; };
  // the street alone, centered (Just Sold: the postcard front sets it under the headline with no register)
  const streetLine = (T, t, w, max, tn) => { const s = T.one(t, F.ser, w - 2, Math.max(max, T.FE), T.FE); if(!s) return null;
    return {h: s*1.2, s, tw: T.tw(t, F.ser(s)), html: (x, y) => txt('address', t, x, y, w, s, 1.2, F.ser, tn.ink, {align: 'center'})}; };
  // the label: the city line with its zip in tracked caps (main color on the paper, gold on the floor)
  const eyebrow = (T, Li, w, k, tn) => { const t = OHL.place(Li); if(!t) return null;
    for(const tr of [.3, .22, .14, .08]){ const s = T.one(t, F.caps(tr), w - tr*T.FS*2 - 2, T.FS*1.1*clamp(k, 1, 1.3), T.FS); if(!s) continue;
      return {h: s*1.35, html: (x, y) => txt('place', t, x, y, w, s, 1.35, F.caps(tr), tn.two, {small: 1, align: 'center', css: `text-indent:${(tr*s).toFixed(2)}pt`})}; }
    return null; };
  const goldRule = T => ({h: Math.max(1.5, T.RW*1.6), html: (w => (x, y) => rect(x + w/2 - 28*T.f, y, 56*T.f, Math.max(1.5, T.RW*1.6), `background:${GOLD}`))});
  // the facts, the flyer's own list: [icon, the words, the short words]
  const factList = D => { const L = D.listing, n = v => Number(v).toLocaleString('en-US'), out = [];
    if(L.beds) out.push(['bed', `${L.beds} bedroom${L.beds == 1 ? '' : 's'}`, `${L.beds} bed${L.beds == 1 ? '' : 's'}`]);
    if(L.baths){ const bt = window.BD && BD.bathsText ? BD.bathsText(L) : {main: `${L.baths} Baths`}; const m = String(bt.main || '').toLowerCase(); if(m) out.push(['bath', m, bt.half ? m : m.replace(/ full /, ' ')]); if(bt.half) out.push(['bath', String(bt.half).toLowerCase(), String(bt.half).toLowerCase()]); }
    if(L.sqft) out.push(['area', `${n(L.sqft)} square feet`, `${n(L.sqft)} sq ft`]);
    const yr = L.yearBuilt || L.year; if(yr) out.push(['cal', `Built in ${yr}`, `Built ${yr}`]);
    const lot = (OHL.factSix(L).find(([ic]) => ic === 'lot') || [])[1]; if(lot) out.push(['lot', String(lot), String(lot)]);
    return out; };
  const ringItem = (T, f, i, x, y, d, s, tn, sh) => `<div class="abs shs-ring" style="left:${x}pt;top:${y}pt;width:${d}pt;height:${d}pt;border:${T.RW*tn.lnK}pt solid ${tn.ring};color:${tn.ring}">${icon(f[0], r2(d*.54))}</div>`
    + `<div class="abs nw" data-slot="facts.${i}" data-lines="1" style="left:${x + d + s*.45}pt;top:${y}pt;height:${d}pt;${F.fact(s)};line-height:${d}pt;color:${tn.ink}">${esc(f[sh ? 2 : 1])}</div>`;
  const ringW = (T, f, d, s, sh) => d + s*.45 + T.tw(f[sh ? 2 : 1], F.fact(s)) + 1;
  // the facts on rings in centered rows across a measure: as many as it holds, the words before the short words
  const ringRows = (T, list, w, k, tn, rows) => {
    for(const r of (rows > 1 ? [2, 1] : [1])) for(let n = Math.min(list.length, r > 1 ? 6 : 4); n >= (r > 1 ? 4 : 2); n--){ if(n % r) continue;
      for(const sh of [0, 1]) for(let s = r2(T.FB*1.2*clamp(k, .9, 1.35)); s >= T.FB - .01; s -= .5){ const d = r2(s*1.8), gm = s*1.1, per = n/r, R = [...Array(r)].map((_, j) => list.slice(j*per, (j + 1)*per)), ws = R.map(row => row.map(f => ringW(T, f, d, s, sh))), sum = a => a.reduce((p, q) => p + q, 0);
        if(ws.some(a => sum(a) + (a.length - 1)*gm > w)) continue;
        const rg = r2(s*.6);
        return {h: r*d + (r - 1)*rg, n, fill: Math.min(...ws.map(a => (sum(a) + (a.length - 1)*s*2.6)/w)), html: (x, y) => R.map((row, j) => { const tot = sum(ws[j]), gp = row.length > 1 ? Math.min(s*2.6, (w - tot)/(row.length - 1)) : 0; let xx = x + (w - tot - gp*(row.length - 1))/2;
          return row.map((f, i) => { const o = ringItem(T, f, j*per + i, xx, y + j*(d + rg), d, s, tn, sh); xx += ws[j][i] + gp; return o; }).join(''); }).join('')}; } }
    return null; };
  // the facts on rings one to a row with a hairline between the rows (a side column), the rows centered as one block
  const ringList = (T, list, w, k, tn, n) => { if(list.length < n) return null; const L = list.slice(0, n);
    for(const sh of [0, 1]) for(let s = r2(T.FB*1.15*clamp(k, .9, 1.3)); s >= T.FB - .01; s -= .5){ const d = r2(s*1.6), ws = L.map(f => ringW(T, f, d, s, sh)), cw = Math.max(...ws); if(cw > w) continue;
      const rh = r2(d + s*.6), hw = Math.min(w, Math.max(cw, w*.72)), x0 = (w - hw)/2, xi = x0 + (hw - cw)/2;
      return {h: n*rh, n, slack: w - cw, html: (x, y) => L.map((f, i) => ringItem(T, f, i, x + xi, y + i*rh + (rh - d)/2, d, s, tn, sh) + (i < n - 1 ? hair(T, x + x0, y + (i + 1)*rh - .5, hw, tn) : '')).join('')}; }
    return null; };
  // the facts as one or two centered lines of words (a column too short for the rings)
  const factLine = (T, list, w, k, tn) => { const J = l => l.join('  ·  ');
    for(const n of [4, 3]){ const a = list.slice(0, n).map(f => f[2]); if(a.length < n) continue;
      for(const cut of [n, Math.ceil(n/2)]){ const ls = cut === n ? [a] : [a.slice(0, cut), a.slice(cut)], ss = ls.map(l => T.one(J(l), F.fact, w, T.FB*1.2*clamp(k, .9, 1.2), T.FB)); if(ss.some(s => !s)) continue; const s = Math.min(...ss);
        return {h: ls.length*s*1.42, n, slack: w - Math.min(...ls.map(l => T.tw(J(l), F.fact(s)))), html: (x, y) => ls.map((l, i) => txt('facts' + (i ? '.' + i : ''), J(l), x, y + i*s*1.42, w, s, 1.42, F.fact, tn.ink, {align: 'center'})).join('')}; } }
    return null; };
  // the highlights (the postcard front's rows on the floor): a small ring, the item, a hairline under every row; cols: columns across a wide measure
  const tagList = D => { if(!(window.FXS && FXS.tagFacts)) return []; let t = [];
    try { t = FXS.tagFacts(D).tags || []; } catch(e){ t = []; }
    t = t.filter(x => x && !SocialSet.CONDITION.test(x)).filter((x, i, a) => !a.slice(0, i).some(u => window.SW && SW.sameFact ? SW.sameFact(x, u) : x === u));
    const rank = x => /\b(19|20)\d\d\b/.test(x) ? 0 : /^new\b|replaced|updated|remodel|renovat|added\b/i.test(x) ? 1 : 2;
    return t.map((x, i) => [rank(x), i, x]).sort((p, q) => p[0] - q[0] || p[1] - q[1]).map(x => x[2]); };
  const bullets = (T, list, w, k, rows, cols, tn) => { cols = cols || 1; if(rows < 1) return null;
    const g = r2(12*T.f), fs0 = r2(Math.max(T.FB, T.FB*1.06*Math.min(k, 1.35)));
    for(let fs = fs0; fs >= T.FB - .01; fs -= .5){ const dot = r2(fs*.62), gp = fs*.6, iw = t => T.tw(t, F.fact(fs)) + dot + gp + 1;
      const fit = list.filter(t => iw(t) <= (cols > 1 ? w*.6 : w - 1)).slice(0, rows*cols); if(fit.length < rows*cols){ if(fs > T.FB + .01) continue; if(cols > 1 || fit.length < 2) return null; }
      const cws = [...Array(cols)].map((_, j) => Math.max(0, ...fit.filter((_, i) => i % cols === j).map(iw))), sum = cws.reduce((p, q) => p + q, 0);
      if(sum + (cols - 1)*g > w){ if(fs > T.FB + .01) continue; return null; }
      // the columns stand centered as one block when they leave room at the sides
      const gap = cols > 1 ? Math.min((w - sum)/(cols - 1), fs*3.2) : 0, bw = sum + gap*(cols - 1), x0 = cols > 1 ? (w - bw)/2 : (w - Math.min(w, Math.max(sum, w*.72)))/2, hw = cols > 1 ? bw : Math.min(w, Math.max(sum, w*.72)), xi = cols > 1 ? 0 : (hw - sum)/2, xs = cws.map((_, j) => cws.slice(0, j).reduce((p, q) => p + q + gap, 0));
      const rh = r2(fs*1.9), nr = Math.ceil(fit.length/cols);
      return {h: nr*rh, n: fit.length, gap, slack: w - bw, html: (x, y) => [...Array(nr)].map((_, r) => hair(T, x + x0, y + (r + 1)*rh - 1, hw, tn)).join('') + fit.map((t, i) => `<div class="shs-bul" style="left:${x + x0 + xi + xs[i % cols]}pt;top:${y + Math.floor(i/cols)*rh}pt;width:${cws[i % cols] + 1}pt;height:${rh - 1}pt"><i style="width:${dot}pt;height:${dot}pt;border:${T.RW*tn.lnK}pt solid ${tn.two};margin-right:${gp}pt"></i><span data-slot="hl.${i}" data-lines="1" style="${F.fact(fs)};line-height:${rh - 1}pt;color:${tn.ink}">${esc(t)}</span></div>`).join('')}; }
    return null; };

  // ---------- Just Sold: the note in the deepened card, ruled gold top and foot (.sh-card on the floor) ----------
  // the note's wordings: the writer's sentences in order from the first, each in its short or long form
  const notePool = D => { if(D._shNotes) return D._shNotes;
    const N = (((((D.sw || {}).pc || {}).js || {}).front || {}).note || {}), S = [].concat(N.s || []).map(x => [].concat(x).map(String).filter(t => !SocialSet.CONDITION.test(t))).filter(a => a.length);
    const out = [], sh = a => a[0], lg = a => a[a.length - 1], n = Math.min(S.length, 6);
    for(let mask = 3; mask < (1 << n); mask += 2){ const run = S.filter((_, i) => i < n && (mask & (1 << i))); out.push(run.map(sh).join(' '), run.map(lg).join(' ')); if(run.length > 1) out.push(run.map((a, i) => i === 0 ? lg(a) : sh(a)).join(' ')); }
    out.push(SocialSet.SOLD_POST);
    return (D._shNotes = out.filter((t, i, a) => a.indexOf(t) === i)); };
  // the fullest wording that sets in maxN lines or fewer at width w: every line 80%+ and the last 90%+ of the measure (owner 11/8),
  // the measure narrowed a little or the type raised to get there
  const pickNote = (T, D, w, s0, maxN, grow) => { const list = notePool(D); let best = null; T.pn = T.pn || {}; const key = [Math.round(w*2), s0, maxN, grow ? 1 : 0].join('|'); if(key in T.pn) return T.pn[key];
    for(const m of (grow ? [1, .96, .92] : [1, .94, .88, .82])) for(const s of [s0, r2(s0*1.06), r2(s0*1.12)].concat(grow ? [r2(s0*1.2), r2(s0*1.3), r2(s0*1.4)] : [])) for(const t of list){ const ww = w*m, r = T.rows(t, F.body(s), ww, s*1.42); if(r.n > maxN) continue;
      if(r.n === 1 ? r.wide < .9*ww : (r.last < .9*ww || r.ws.slice(0, -1).some(x => x < .8*ww))) continue;
      const sc = r.n*100 + m*30 - (s - s0)*3 + t.length*.05 - (t === SocialSet.SOLD_POST ? 60 : 0); if(!best || sc > best.sc) best = {t, n: r.n, s, w: ww, sc}; }
    if(!best) return (T.pn[key] = null);
    T.pn[key] = best; best.h = best.n*best.s*1.42 + best.s*.15;
    best.html = (x, y) => txt('sold.note', best.t, x, y, best.w, best.s, 1.42, F.body, FL.body, {n: best.n});
    return best; };
  // the question in gold EB Garamond, centered, over the card; the note in the card, the same room above and below
  const noteCard = (T, D, w, k, nl, o) => { o = o || {}; const cp = r2(Math.min(10*T.f, o.cp || 99)), bw = Math.max(1.5, r2(T.RW*2)), iw = w - 2*cp;
    const qs = o.q === 0 ? 0 : T.one(Q, F.ser, w*(o.qw || 1) - 2, o.qw ? T.FB*3.2 : r2(T.FB*1.75*clamp(k, 1, 1.3)), T.FB*1.2); if(o.q !== 0 && !qs) return null;
    const s0 = r2(Math.max(T.FB*(o.sk || 1), T.FB*1.02*Math.min(k, 1.3))), nt = pickNote(T, D, iw, s0, nl, true) || pickNote(T, D, iw, s0, nl); if(!nt) return null;
    const qh = qs ? qs*1.2 + r2(5*T.f) : 0, ch = 2*bw + 2*cp + nt.h - nt.s*.15;
    return {h: qh + ch, nt, html: (x, y) => (qs ? txt('sold.q', Q, x, y, w, qs, 1.2, F.ser, GOLD, {align: 'center'}) : '')
      + rect(x, y + qh, w, ch, `background:${FLOOR2};border-top:${bw}pt solid ${GOLD};border-bottom:${bw}pt solid ${GOLD};box-sizing:border-box`) + nt.html(x + cp + (iw - nt.w)/2, y + qh + bw + cp)}; };

  // ---------- the agent on the floor: the name in EB Garamond over the number, REALTOR(R) in gold caps, the square headshot, the one logo ----------
  const agent = (D, T, w, k, mode) => {
    const A = D.agent || {}, hsOn = OHL.cardMode(D) === 'headshot' && !!A.headshot, nar = A.nar || /realtor/i.test(A.designation || ''), gap = r2(9*T.f);
    const cN = FL.ink, kk = clamp(k, .75, 1.35), dark = !(window.HL && HL.k && HL.k.onF && HL.k.onF !== '#ffffff');
    const logo = (x, y, lw, lh, c) => `<div class="abs shs-logo${c ? ' c' : ''}" style="left:${x}pt;top:${y}pt;width:${lw}pt;height:${lh}pt;color:${cN}">${OHL.logo(D, dark ? 'dark' : 'light', '')}</div>`;
    // the lines in a measure cw: the name, the number, REALTOR(R) beside the number, else beside the name, else on its own line
    const lines = cw => { const ps = T.one(A.phone || '', F.phone, cw, T.FB*1.12*kk, T.FB), ns = T.one(A.name || '', F.ser, cw, T.FB*1.75*kk, T.FB*1.3), ds = r2(Math.max(T.FS, T.FS*Math.min(kk, 1.15))); if(!ps || !ns) return null;
      const nW = T.tw(A.name || '', F.ser(ns)), pW = T.tw(A.phone || '', F.phone(ps)), dW = nar ? T.tw('REALTOR®', F.desig(ds)) : 0; if(dW > cw) return null;
      const at = !nar ? '' : pW + ps*.7 + dW <= cw ? 'phone' : nW + ns*.5 + dW <= cw ? 'name' : 'own';
      const nh = ns*1.24, th = nh + (at === 'own' ? ds*1.5 : 0) + ps*1.3, wide = Math.max(nW + (at === 'name' ? ns*.5 + dW : 0), pW + (at === 'phone' ? ps*.7 + dW : 0), at === 'own' ? dW : 0);
      // c: every line centered on the block's middle (a centered stack)
      return {th, wide, ns, html: (x, y, c) => { const py = y + nh + (at === 'own' ? ds*1.5 : 0), nx = c ? x + (wide - nW - (at === 'name' ? ns*.5 + dW : 0))/2 : x, px = c ? x + (wide - pW - (at === 'phone' ? ps*.7 + dW : 0))/2 : x, dx = c ? x + (wide - dW)/2 : x;
        return txt('agent.name', A.name || '', nx, y, nW + 2, ns, 1.24, F.ser, cN) + txt('agent.phone', A.phone || '', px, py, pW + 2, ps, 1.3, F.phone, cN)
          + (at === 'phone' ? txt('agent.desig', 'REALTOR®', px + pW + ps*.7, py + ps*1.3*.79 - ds*1.3*.79, dW + 2, ds, 1.3, F.desig, GOLD, {small: 1})
            : at === 'name' ? txt('agent.desig', 'REALTOR®', nx + nW + ns*.5, y + nh*.8 - ds*1.3*.79, dW + 2, ds, 1.3, F.desig, GOLD, {small: 1})
              : at === 'own' ? txt('agent.desig', 'REALTOR®', dx, y + nh + ds*.15, dW + 2, ds, 1.3, F.desig, GOLD, {small: 1}) : ''); }}; };
    const hs = (x, y, hw, hh) => `<div class="abs shs-hs" style="left:${x}pt;top:${y}pt;width:${hw}pt;height:${hh}pt"><img src="${esc(A.headshot)}" alt=""></div>`;
    let hsW0 = hsOn ? Math.round((T.FB*1.75*kk*1.24 + T.FB*1.12*kk*1.3)*.86) : 0, tx = hsOn ? hsW0 + gap : 0;
    if(hsOn && mode !== 'row' && !lines(w - tx)){ hsW0 = Math.round(hsW0*.8); tx = hsW0 + gap; }
    if(mode === 'row'){ const lmin = Math.max(34*T.f, w*.22), L = lines(w - tx - lmin - gap*1.5); if(!L) return null;
      const th = Math.max(L.th, hsOn ? hsW0*1.1 : 0), lw = Math.min(w - tx - L.wide - gap*1.5, th*4.4), lh = Math.min(th, Math.max(L.th*.92, lw/3.4));
      // mid (the band across a wide image): the logo centered in the room right of the agent's lines, so no bare stretch stands between them
      return {h: th, lw, html: (x, y, mid) => (hsOn ? hs(x, y, hsW0, th) : '') + L.html(x + tx, y + (th - L.th)/2) + (mid ? logo(x + tx + L.wide + gap, y + (th - lh)/2, w - tx - L.wide - gap, lh, 1) : logo(x + w - lw, y + (th - lh)/2, lw, lh))}; }
    const L = lines(w - tx); if(!L) return null;
    const th = Math.max(L.th, hsOn ? hsW0*1.1 : 0), lh = r2(Math.max(L.ns*1.25, T.FB*1.55)), gl = r2(6*T.f), tot = tx + L.wide, x0 = (w - tot)/2, lw = Math.min(w, lh*3.6);
    return {h: th + gl + lh, html: (x, y) => (hsOn ? hs(x + x0, y, hsW0, th) : '') + L.html(x + x0 + tx, y + (th - L.th)/2, !hsOn) + logo(x + (w - lw)/2, y + th + gl, lw, lh, 1)};
  };

  // a column of blocks set from the top, the room left over opened evenly between them (never more than `open` at each)
  const flow = (blocks, x, y, room, open) => { blocks = blocks.filter(b => b && b[0]); if(!blocks.length) return '';
    const tot = blocks.reduce((s, [b, g]) => s + b.h + g, 0), e = Math.max(0, Math.min(open == null ? 1e9 : open, (room - tot)/(blocks.length + 1))); let yy = y + (room - tot - e*(blocks.length - 1))/2, h = '';
    blocks.forEach(([b, g], i) => { yy += g + (i ? e : 0); h += b.html(x, yy); yy += b.h; }); return h; };
  const total = blocks => blocks.filter(b => b && b[0]).reduce((s, [b, g]) => s + b.h + g, 0);
  // Just Listed: the writer's lines (the house's story and what is nearby): the sentences in order, the first always kept, that fill
  // maxN lines or fewer at width w, every line 80%+ and the last 90%+ of the measure (owner 11/8)
  const writeUp = (T, D, w, s0, maxN, tn) => { T.wu = T.wu || {}; const key = [Math.round(w), s0, maxN].join('|'); if(key in T.wu) return T.wu[key];
    const pool = SocialSet.sentences(D, Ivory.facts(D.listing)).slice(0, 7), near = /\bmiles?\b/i; let best = null;
    for(let mask = 1; mask < (1 << pool.length); mask += 2){ const pk = pool.filter((_, i) => mask & (1 << i)); if(pk.length > 4) continue; const t = pk.join(' ');
      for(const m of [1, .96, .92]) for(const s of [s0, r2(s0*1.06), r2(s0*1.12)]){ const r = T.rows(t, F.body(s), w*m, s*1.42); if(r.n > maxN || r.n < 2) continue;
        if(r.last < .9*w*m || r.ws.slice(0, -1).some(x => x < .8*w*m)) continue;
        const sc = r.n*100 + (near.test(t) ? 80 : 0) + m*20 - (s - s0)*2 + t.length*.1; if(!best || sc > best.sc) best = {t, pk, n: r.n, s, w: w*m, sc}; } }
    if(best){ best.h = best.n*best.s*1.42 + best.s*.15;
      best.html = (x, y) => txt('writeup', best.t, x + (w - best.w)/2, y, best.w, best.s, 1.42, F.body, tn.body, {n: best.n}); }
    return (T.wu[key] = best); };

  const RS = {};
  // the agent along the foot of the floor: a white hairline, the agent row under it
  const footBand = (T, by, bandH, ag, pad, w) => hair(T, pad, by, w, FL) + ag.html(pad, by + (bandH - ag.h)/2 + .5);

  // ================= post, pin, story, square =================
  // Just Listed: the label, the two-tone headline, the street in the register and the facts on rings on the paper; the house inside
  // the white margin across the floor's top edge; on the floor the writer's lines, the highlights and the agent. A story opens on
  // the house (no words in its top 250 px) and carries all of its words on the floor.
  // Just Sold: the house at the head across the seam; on the floor, centered, JUST SOLD in white and gold, the street, the short
  // gold rule, the question, the note in the deepened card, the agent.
  const tall = (D, L, W, H, shape) => {
    const T = kit(D, shape), {f, FE, FB, RW} = T, X = heroKit(D, f), Li = D.listing, story = shape === 'story', sold = D.piece.moment === 'js';
    const pad = r2(17*f), g = r2(8*f), w = W - 2*pad, BOT = story ? H - Math.max(96, r2(100*f)) : H, onPaper = !sold && !story, tn = onPaper ? PA : FL;
    const tags = sold ? [] : tagList(D), P = sold ? [] : factList(D), same = (a, c) => window.SW && SW.sameFact ? SW.sameFact(a, c) : false;
    const full = t => T.one(t, F.hl, w*.96, FE*9, FE) || FE;   // the size at which the headline runs the whole measure
    const build = (k, o) => {
      const ag = agent(D, T, w, k, 'row'); if(!ag) return null;
      const bandH = ag.h + 2*r2(8*f*clamp(k, .8, 1.25));
      let head, below;
      if(!sold){
        const hl = headline(T, 'Listed', w*.96, Math.max(FE*3.6*k, full('Just Listed')*(o.hf || .8)), FE*1.5, tn); if(!hl) return null;
        const reg = register(T, Li.address, w, Math.min(hl.ss*.6, FE*2*Math.min(k, 1.5)), tn), rg = ringRows(T, P, w, k, tn, o.rr); if(!reg || !rg) return null;
        head = [[eyebrow(T, Li, w, k, tn), 0], [hl, g*.15], [reg, g*.7], [rg, g*1.2]];
        let wu = null, bul = null;
        if(o.wl){ wu = writeUp(T, D, w, r2(Math.max(FB, FB*1.03*Math.min(k, 1.3))), o.wl, FL); if(!wu) return null; }
        if(o.bul){ const tg = wu ? tags.filter(t => !wu.pk.some(x => same(t, x))) : tags, b3 = bullets(T, tg, w, k, o.bul, 3, FL), b2 = bullets(T, tg, w, k, o.bul, 2, FL); bul = b3 && (!b2 || b3.slack <= b2.slack) ? b3 : b2; if(!bul) return null; }
        below = [[wu, 0], [bul, wu ? g*.9 : 0]];
      } else {
        const hl = headline(T, 'Sold', w*.96, Math.max(FE*4.2*k, full('Just Sold')*(o.hf || .93)), FE*1.6, FL); if(!hl) return null;
        const st = streetLine(T, Li.address, w, Math.min(hl.ss*.55, FE*2.6), FL), cd = noteCard(T, D, w, Math.min(k, 1.5), o.nl, {sk: story || shape === 'pin' ? 1.3 : 1, qw: .9}); if(!st || !cd || (cd.nt.n < 2 && o.nl > 1)) return null;
        const gr = goldRule(T); head = []; below = [[hl, 0], [st, g*.1], [{h: gr.h, html: gr.html(w)}, g*.9], [cd, g*.9]];
      }
      const above = onPaper ? head : [], under = onPaper ? below : head.concat(below);
      const aboveH = above.length ? g*2 + total(above) + g*1.5 : pad, underH = total(under) ? g*1.4 + total(under) + g*1.5 : g*.4;
      return {ag, bandH, above, under, aboveH, underH, room: BOT - aboveH - underH - bandH};
    };
    const opts = sold ? [5, 4, 3, 2, 1].map(nl => ({nl}))
      : shape === 'square' ? [{wl: 2, bul: 0}, {wl: 0, bul: 1}, {wl: 0, bul: 0}] : shape === 'post' ? [{wl: 3, bul: 1}, {wl: 2, bul: 1}, {wl: 3, bul: 0}, {wl: 2, bul: 0}, {wl: 0, bul: 1}] : [{wl: 3, bul: 2, rr: 2}, {wl: 3, bul: 2}, {wl: 3, bul: 1, rr: 2}, {wl: 3, bul: 1}, {wl: 2, bul: 1}, {wl: 3, bul: 0}, {wl: 2, bul: 0}];
    const KMAX = 2.4, KMIN = .7, need = Math.min(X.nat(w), X.min(w) + (story ? 1 : .6)*(X.nat(w) - X.min(w))), capH = Math.ceil(X.nat(w)*1.05);
    let pick = null;
    for(const o of opts) for(let k = KMAX; k >= KMIN - .001; k -= .1){ const B = build(k, o); if(!B || B.room < (k < KMIN + .05 ? X.min(w) : need)) continue;
      const sc = Math.min(k, 1.5)*.6 + (o.bul || 0)*.25 + (o.wl || 0)*.35 + (o.rr || 0)*.08 + (o.nl || 0)*.3 - Math.max(0, B.room - capH)/H*8; if(!pick || sc > pick.sc) pick = {o, k, sc}; break; }
    if(!pick) for(const o of (sold ? [{nl: 2}, {nl: 1}] : [{wl: 0, bul: 0}])){ const B = build(KMIN, o); if(B && B.room > 40*f){ pick = {o, k: KMIN}; break; } }
    if(!pick){ T.done(); return CSS; }
    const B = build(pick.k, pick.o);
    // the house: as tall as the room allows while it stands whole; a room too short for it narrows the photo and a room stands beside it
    let room = B.room, pwF = w, ph;
    if(room < X.min(w)){ pwF = Math.floor(w*room/X.min(w)); ph = X.tallest(pwF, room) || room; } else ph = X.tallest(w, Math.min(room, capH)) || Math.min(room, X.nat(w));
    const spare = Math.max(0, room - ph), gp = r2(4*f), sideW = w - pwF - gp, sidePh = sideW >= 44*f ? X.side() : null;
    const yP = B.above.length ? B.aboveH + spare*.3 : pad, yU = yP + ph, yF = BOT - B.bandH;
    let h = CSS + rect(0, yP + Math.round(ph*.58), W, H - yP - Math.round(ph*.58) + 1, `background:${FLOOR}`);
    h += (sidePh ? X.shot(sidePh, pad + pwF + gp, yP, sideW, ph) : '') + X.shot(X.id, sidePh ? pad : pad + (w - pwF)/2, yP, pwF, ph);
    if(B.above.length) h += flow(B.above, pad, g*.5, yP - g*.5, g*1.2);
    h += flow(B.under, pad, yU, yF - yU, g*2.2) + footBand(T, yF, B.bandH, B.ag, pad, w);
    if(story) h += X.strip(pad, BOT + gp, w, H - BOT - gp - pad, 3);
    T.done();
    return h;
  };

  // ================= wide (X) and Google Business Profile =================
  // Just Listed (the postcard front's side arrangement): the house at the right inside the white margin, standing across the floor's
  // top edge; beside it on the paper the label, the stacked two-tone headline and the street in the register; under them on the
  // floor the facts on white rings and the agent.
  // Just Sold (the Just Sold postcard front): the floor is the right side of the image, the house inside the margin at the left
  // standing across that seam; on the floor, centered, JUST SOLD, the street, the short gold rule, the question, the note in the
  // deepened card, the agent and the logo.
  const side = (D, L, W, H, shape) => {
    const T = kit(D, shape), {f, FE, FB, RW} = T, X = heroKit(D, f), Li = D.listing, sold = D.piece.moment === 'js', wide = shape === 'wide'; let PH;
    const pad = r2(Math.min(17*f, W*(wide ? .028 : .04))), pv = r2(pad*.9), g = r2(Math.min(8*f, H*.028)), gC = r2(Math.min(14*f, W*.03)), P = sold ? [] : factList(D), tags = sold ? [] : tagList(D);
    const hr = w => ({h: Math.max(1, RW*1.3), html: (x, y) => hair(T, x, y, w, FL)}), gr = goldRule(T);
    // on X the type stands so large that the agent runs in one row along the foot of the floor, the whole width (the postcard backs'
    // floor running back across the foot under the one-row contact); the house stands above that band
    const agB = wide ? agent(D, T, W - 2*r2(pad*1.3), .8, 'row') : null, bandH = agB ? agB.h + 2*r2(3.5*f) : 0, Hz = H - bandH;
    if(wide && !agB){ T.done(); return null; }
    PH = Hz - pad - (wide ? g : pad);
    let pick = null; const take = c => { if(!pick || c.sc > pick.sc) pick = c; };
    for(let fr = .62; fr >= (sold ? .3 : .4) - .001; fr -= .02){
      const PW = Math.round(W*fr), pb = X.block(PW, PH); if(!pb) continue;
      const TX = sold ? pad + PW + gC : r2(pad*1.3), TW = sold ? W - r2(pad*1.3) - TX : W - pad - PW - gC - TX; if(TW < 76*f) continue;
      const area = PW*PH/(W*H);
      for(const k of [1.5, 1.3, 1.15, 1, .85]) for(const am of (wide ? ['band'] : ['row', 'stack'])){
        const ag = wide ? null : agent(D, T, TW, k, am); if(!wide && !ag) continue;
        const foot = wide ? g*1.2 : pv, tiny = ag && am === 'row' && ag.lw < 58*f ? 60 : 0;
        if(!sold){
          for(const stack of [1, 0]) for(const hm of [3.4, 2.5, 1.9, 1.5, 1.3]){ const hl = headline(T, 'Listed', TW, FE*hm, FE*1.3, PA, stack); if(!hl || (hm < 3.4 && hl.ss < FE*hm - .6)) continue;
            const reg = register(T, Li.address, TW, Math.min(hl.ss*.62, FE*1.7*k), PA); if(!reg) continue;
            const eye = eyebrow(T, Li, TW, k, PA), paper = [[eye, 0], [hl, g*.2], [reg, g*.8]], pH = pv + total(paper) + g*1.3;
            for(const nf of [4, 3, 2, 0]) for(const nb of (wide ? [0] : [2, 1, 0])){
              const fc = nf ? ringList(T, P, TW, k, FL, nf) : factLine(T, P, TW, k, FL); if(!fc) continue;
              const bul = nb ? bullets(T, tags, TW, k, nb, 1, FL) : null; if(nb && (!bul || bul.n < nb)) continue;
              const fl = [[fc, 0], [bul, g*.6]].concat(ag ? [[hr(TW), g*1.1], [ag, g*1.1]] : []), fH = g*1.3 + total(fl) + foot, left = Hz - pH - fH; if(left < 0) continue;
              const FS = pH + left*.5;
              take({paper, fl, FS, PW, TX, TW, pb, sc: area*300 + k*28 + hl.ss/FE*12 + (nf ? nf*22 : 30) + nb*12 - left*2.6 - (pb.strip ? 14 : 0) - Math.min(40, (fc.slack || 0)*.25) - Math.min(30, Math.max(0, TW - reg.wide)*.3) + (eye ? 40 : 0) - (am === 'stack' ? 4 : 0) - tiny - Math.abs(FS/Hz - .56)*40}); }
          }
        } else {
          for(const stack of [0, 1]) for(const hm of [3.6, 2.8, 2.2, 1.8, 1.5]){ const hl = headline(T, 'Sold', TW, FE*hm, FE*1.5, FL, stack); if(!hl || (hm < 3.6 && hl.ss < FE*hm - .6)) continue;
            const st = streetLine(T, Li.address, TW, Math.min(hl.ss*.55, FE*1.7*k), FL); if(!st) continue;
            for(const q of [1, 0]) for(const ru of [1, 0]){ if(!q && ru) continue;
              for(let nl = 7; nl >= 1; nl--){ const cd = noteCard(T, D, TW, k, nl, {q, cp: H*.03}); if(!cd) break;
                const blocks = [[hl, 0], [st, g*.1], [ru ? {h: gr.h, html: gr.html(TW)} : null, g*.8], [cd, g*.8], [ag, g*1.2]], tot = total(blocks), left = Hz - pv - foot - tot; if(left < 0) continue;
                const stock = cd.nt.t === SocialSet.SOLD_POST, bare = ((TW - Math.max(hl.wide, st.tw))/2 + gC)*(hl.h + st.h + g*2)/(W*H) > .024 ? 300 : 0;
                take({blocks, PW, TX, TW, pb, sc: area*240 + k*25 + hl.ss/FE*12 + Math.min(cd.nt.n, 5)*16 + Math.min(cd.nt.t.length, 220)*.1 - (stock ? 90 : 0) + q*12 + ru*4 - left*3 - (pb.strip ? 14 : 0) - (stack ? 6 : 0) - (am === 'row' ? 6 : 0) - tiny - bare}); break; } }
          }
        }
      }
    }
    if(!pick){ T.done(); return null; }
    let h = CSS;
    if(!sold) h += rect(0, pick.FS, W, H - pick.FS + 1, `background:${FLOOR}`) + pick.pb.html(W - pad - pick.PW, pad) + flow(pick.paper, pick.TX, 0, pick.FS, g*1.4) + flow(pick.fl, pick.TX, pick.FS, Hz - pick.FS - (wide ? g*.2 : 0), g*1.4);
    else { const SX = pad + Math.round(pick.PW*.7); h += rect(SX, 0, W - SX + 1, H, `background:${FLOOR}`) + (wide ? rect(0, Hz, W, bandH + 1, `background:${FLOOR}`) : '') + pick.pb.html(pad, pad) + flow(pick.blocks, pick.TX, pv, Hz - pv - (wide ? g*1.2 : pv), g*1.8); }
    if(agB) h += hair(T, r2(pad*1.3), Hz, W - 2*r2(pad*1.3), FL) + agB.html(r2(pad*1.3), Hz + (bandH - agB.h)/2 + .5, 1);
    T.done();
    return h;
  };
  RS.portrait = (D, L, W, H, shape) => (shape === 'square' && side(D, L, W, H, shape)) || tall(D, L, W, H, shape);
  RS.landscape = (D, L, W, H, shape) => side(D, L, W, H, shape) || tall(D, L, W, H, shape);

  // ================= carousel photo slides: the room inside the white margin across the floor's top edge; on the floor the two-tone
  // line, the street in the register and the city label in gold =================
  RS.slide = (D, L, W, H) => {
    const T = kit(D, 'slide'), {f, FE} = T, X = heroKit(D, f), pad = r2(17*f), g = r2(8*f), w = W - 2*pad, Li = D.listing;
    const hl = headline(T, D.piece.moment === 'js' ? 'Sold' : 'Listed', w*.9, FE*2.3, FE, FL) || none, reg = register(T, Li.address, w, Math.min((hl.ss || FE)*.62, FE*1.4), FL) || none;
    const blocks = [[hl, 0], [reg, g*.7], [eyebrow(T, Li, w, 1, FL), g*.9]], foot = g*1.2 + total(blocks) + g*1.5, ph = H - foot - pad, fy = pad + Math.round(ph*.62);
    const h = CSS + rect(0, fy, W, H - fy + 1, `background:${FLOOR}`) + X.shot(D.piece.photo, pad, pad, w, ph) + flow(blocks, pad, pad + ph, foot, g);
    T.done();
    return h;
  };
  window.SHSocial = RS;
})();

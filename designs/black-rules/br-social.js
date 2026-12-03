/* templates/black-rules/br-social.js: Black Rules' own Just Listed and Just Sold social images (owner 11/18/2026: every follow-on
   piece matches its set's main pieces; owner 12/1/2026: build the missing socials in each set's design language). Plugs into
   templates/_shared/socialset.js (fonts, data, the checks) and replaces its three layouts for this set only; nothing shared changes.

   Read off the approved Black Rules pieces (postcard.html, flyer.html, foldover.html / br-fo.js, br-tokens.css, br-marks.css):
     - white paper, the kit's dark for every rule and field, the kit's main color only for small labels and the right-hand half
       of a split line (every piece)
     - THE HEAD (FO.header: the Just Listed postcard front, the flyer front, the fold-over cover): the heavy bar that opens a
       face, the display line in Red Hat Display 700 caps tracked wide and centered, a 2 pt rule, the split line, a 2 pt rule;
       the lighter bar that closes the face at its foot
     - THE SPLIT LINE (FO.split): the street flush left in Red Hat Display 700, the place flush right in tracked Libre Franklin
       caps in the main color, centered in their band between the rules (the Just Listed front's street | place). Where a
       measure cannot hold both on one line the street sits over the place, centered, a hairline between
     - THE TILES (FO.tiles: the flyer front's facts row, the sign-in sheet's squares): the facts as dark cells on the gutter
       grid, a white Red Hat Display numeral over its unit in tracked Libre Franklin caps; beside the house as a ruled column
       where the house stands two thirds wide (the Just Listed postcard front's column)
     - the highlights as the sign-in sheet's rows (the Just Listed front's list): a small dark square, the item in Libre
       Franklin 600, a hairline over every row
     - photos square-cornered on the white, rooms on the same gutters (P39's grid); on a story the house bleeds off the head and
       the rooms off the foot (the postcard backs' photo off the head)
     - Just Sold: the bar grown into the slab across the head with JUST SOLD in white, and the street in white under it on the
       tall images (the Just Sold postcard front); "Thinking about selling?" in Red Hat Display caps over a 2 pt rule; the
       agent's note in the white box framed 2 pt in the dark (P39's box), centered in it
     - the agent: the name in Red Hat Display 700, the number in Libre Franklin 700, REALTOR(R) in the main-color label, the
       square headshot, a column hairline, the one logo on the paper (BR.logoPaper)
     - carousel slides: the opening bar, the room square-cornered, a 2 pt rule, the split line with JUST LISTED / JUST SOLD flush
       left and the street flush right in the main color, the closing bar
   The street is never shortened or split (the set's print pieces set it whole): a measure that cannot hold it on one line at the
   reading floor is not used.
   Rules carried: no price, no county, no broker address, no beds/baths/square feet on Just Sold and a seller note on every Just
   Sold image, the whole house in every frame, every note and write-up line 80%+ and the last 90%+ of its measure, no photo or
   slide numbers, text at the phone floors of templates/_shared/readsize.js. */
(function(){
  const K = .375, SHOWN = {wide: 330, gbp: 360}, r2 = v => Math.round(v*2)/2, esc = s => Ivory.esc(s);
  const RH = "'Red Hat Display'", LF = "'Libre Franklin'";
  const ON = 'var(--br-on)', SOFT = 'var(--br-soft)', INK = 'var(--br-ink)', ACC = 'var(--br-accent)', WH = '#ffffff', NOTE = '#1b1b1b';
  const Q = 'Thinking about selling?';
  const F = {
    disp: tr => s => `font:700 ${s}pt ${RH};text-transform:uppercase;letter-spacing:${(s*tr).toFixed(2)}pt`,
    street: s => `font:700 ${s}pt ${RH}`,
    caps: s => `font:700 ${s}pt ${LF};text-transform:uppercase;letter-spacing:${(s*.13).toFixed(2)}pt`,
    place: s => `font:600 ${s}pt ${LF};text-transform:uppercase;letter-spacing:${(s*.13).toFixed(2)}pt`,
    num: s => `font:700 ${s}pt ${RH}`,
    body: s => `font:400 ${s}pt ${LF}`,
    hl: s => `font:600 ${s}pt ${LF}`,
    name: s => `font:700 ${s}pt ${RH}`,
    phone: s => `font:700 ${s}pt ${LF}`,
    q: s => `font:700 ${s}pt ${RH};text-transform:uppercase;letter-spacing:${(s*.05).toFixed(2)}pt`,
  };
  const CSS = `<style>
    .ss .brs-logo .logo{width:100%;height:100%;display:flex;align-items:center;justify-content:flex-start}
    .ss .brs-logo.c .logo{justify-content:center}
    .ss .brs-logo img{max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;display:block}
    .ss .brs-logo .text{font:700 12pt/1.15 ${RH};text-align:left;color:inherit}
    .ss .brs-hs{position:absolute;overflow:hidden}.ss .brs-hs img{width:100%;height:100%;object-fit:cover;object-position:center 22%;display:block}
    .ss .brs-t{position:absolute;white-space:nowrap}
    .ss .brs-tile{position:absolute;background:${INK};color:#fff;display:flex;align-items:center;justify-content:center;white-space:nowrap;overflow:hidden}
    .ss .brs-bul{position:absolute;white-space:nowrap;overflow:hidden;display:flex;align-items:center}
    .ss .brs-bul i{background:${INK};flex:none;display:block}
    .ss .wr{white-space:normal;overflow:hidden}</style>`;

  // ---------- measuring ----------
  const kit = (D, shape, W, H) => {
    const f = D.piece.px[0]/(SHOWN[shape] || 393)*K*1.03;
    const T = {f, FE: Math.ceil(16*f*2)/2, FB: Math.ceil(12*f*2)/2, FS: Math.ceil(10*f*2)/2};
    T.RW = Math.max(1.5, Math.min(r2(2*f), 3)); T.R1 = Math.max(.75, Math.min(.8*f, 1.2)); T.G = r2(Math.min(6*f, H*.02));
    // an empty rectangle the fill check would count (3% of the image, 8% each way)
    T.hole = (wd, ht) => wd >= .08*W && ht >= .08*H && wd*ht >= .027*W*H;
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
  // a face's capitals, measured on the page: the cap height and where the baseline falls in a line box as tall as the type (em)
  const METS = {};
  const met = (fam, wt) => { const key = fam + wt; if(METS[key]) return METS[key]; const c = document.createElement('canvas').getContext('2d'); c.font = `${wt} 200px ${fam}`;
    const p = document.createElement('div'); p.style.cssText = `position:absolute;left:-9999px;top:0;font:${wt} 200px ${fam};line-height:200px;white-space:nowrap`;
    p.innerHTML = 'H<span style="display:inline-block;width:0;height:0"></span>'; document.body.appendChild(p);
    const base = (p.lastChild.getBoundingClientRect().bottom - p.getBoundingClientRect().top)/200; p.remove();
    return (METS[key] = {cap: c.measureText('H').actualBoundingBoxAscent/200, base}); };
  const rect = (x, y, w, h, css) => `<div class="abs" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt;${css}"></div>`;
  const ink = (x, y, w, h) => rect(x, y, w, h, `background:${INK}`);
  const txt = (slot, t, x, y, w, s, lhK, face, color, o) => { o = o || {}; const n = o.n || 1;
    return `<div class="abs ${n > 1 ? 'wr' : 'nw'}" data-slot="${slot}" data-lines="${n}"${o.small ? ' data-small="1"' : ''} style="left:${x}pt;top:${y}pt;width:${w}pt;height:${n*s*lhK + (n > 1 ? s*.15 : 0)}pt;${face(s)};line-height:${s*lhK}pt;color:${color};text-align:${o.align || 'left'};${o.css || ''}">${o.html || esc(t)}</div>`; };
  // one line set by its capitals: their middle at yc
  const capT = (slot, t, x, yc, w, s, face, fam, wt, color, align, o) => { o = o || {}; const m = met(fam, wt);
    return `<div class="brs-t" data-slot="${slot}" data-lines="1"${o.small ? ' data-small="1"' : ''} style="left:${x}pt;top:${yc - (m.base - m.cap/2)*s}pt;width:${w}pt;height:${s}pt;${face(s)};line-height:${s}pt;color:${color};text-align:${align || 'left'};${o.css || ''}">${o.html || esc(t)}</div>`; };
  const none = {h: 0, html: () => ''};

  // ---------- the house and the rooms: square corners on the gutter grid ----------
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
    const tm = new Map();
    X.tallest = (w, hMax) => { const key = Math.round(w*2) + '|' + Math.round(hMax); if(tm.has(key)) return tm.get(key); let out = 0;
      for(let h = Math.min(hMax, X.max(w)); h >= X.min(w) - 8; h -= 2) if(X.whole(w, h)){ out = h; break; }
      if(!out && X.whole(w, X.min(w)) && X.min(w) <= hMax) out = X.min(w);
      tm.set(key, out); return out; };
    X.shot = (pid, x, y, w, h) => { if(pid === id) X.focus(w, h); return OHL.photo(D, pid, `left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt`); };
    X.rooms = n => { const all = window.OHEmail ? OHEmail.support(D, id, n + 6) : OHL.photos(D).filter(p => p !== id && !Ivory.fullHouse(D, p)), root = p => String((D.photos[p] || {}).tags || p).split(',')[0].trim().toLowerCase().replace(/[\s\d]+$/, '').replace(/b$/, ''), ids = [];
      all.forEach(p => { if(ids.length < n && !Ivory.fullHouse(D, p) && !ids.some(q => root(q) === root(p))) ids.push(p); }); return ids; };
    // the house with a room beside it on the gutter when the house's frame is narrower than the row
    X.pair = (x, y, w, wF, h) => { const sW = w - wF - T.G, side = sW >= 44*f ? X.rooms(1)[0] : null;
      if(!side) return X.shot(id, x + (w - wF)/2, y, wF, h);
      return X.shot(id, x, y, wF, h) + X.shot(side, x + wF + T.G, y, sW, h); };
    // rooms in a row on the gutters
    X.strip = (x, y, w, h, n) => { const ids = X.rooms(n); if(!ids.length || h < 22) return ''; const cw = (w - (ids.length - 1)*T.G)/ids.length;
      return ids.map((p, i) => X.shot(p, x + i*(cw + T.G), y, cw, h)).join(''); };
    return X;
  };

  // ---------- words ----------
  // THE DISPLAY LINE: Red Hat Display 700 caps, tracked wide (a tenth of its size and up, opened until the line runs its measure,
  // never past a third), centered; set by its capitals, their top at y
  const disp = (T, t, w, max, min, o) => { o = o || {}; const U = String(t).toUpperCase(), m = met(RH, 700); let s = null;
    for(let z = r2(Math.max(max, min)); z >= min - .01; z -= .5) if(T.tw(U, F.disp(.11)(z)) <= w - 1){ s = z; break; }
    if(!s) return null;
    let tr = .11; for(let q = .11; q <= (o.trMax || .32) + .001; q += .01){ if(T.tw(U, F.disp(q)(s)) - s*q <= w - 1) tr = q; else break; }
    const ww = T.tw(U, F.disp(tr)(s)) - s*tr;
    return {s, tr, h: m.cap*s, w: ww, html: (x, y, color, slot) => `<div class="brs-t" data-slot="${slot || 'moment'}" data-lines="1" style="left:${x}pt;top:${y - (m.base - m.cap)*s}pt;width:${w}pt;height:${s}pt;${F.disp(tr)(s)};line-height:${s}pt;color:${color || ON};text-align:center;text-indent:${(s*tr).toFixed(2)}pt">${esc(t)}</div>`}; };
  // THE SPLIT LINE: the street flush left in Red Hat Display 700, the place flush right in the main color, centered in the band;
  // a measure that cannot hold both on one line sets the street over the place, centered, a hairline between. Never shortened.
  const split = (T, Li, w, max, o) => { o = o || {}; const t = Li.address, pl = o.noPlace ? '' : OHL.place(Li), gap = r2(12*T.f), color = o.color || ON;
    if(pl && !o.stack) for(let s = r2(Math.max(max, T.FE)); s >= T.FE - .01; s -= .5){ const ps = Math.max(T.FS, r2(s*.6)), sw = T.tw(t, F.street(s)), pw = T.tw(pl, F.place(ps)); if(sw + gap + pw > w) continue;
      const h = r2(s*1.5); if(T.hole(w - sw - pw, h)) continue;
      return {one: 1, s, h, html: (x, y, hh) => { const yc = y + (hh || h)/2; return capT('address', t, x, yc, sw + 2, s, F.street, RH, 700, color) + capT('place', pl, x + w - pw - 1, yc, pw + 1, ps, F.place, LF, 600, o.pc || ACC, 'right', {small: 1}); }}; }
    const s = T.one(t, F.street, w - 2, Math.max(max, T.FE), T.FE); if(!s) return null;
    if(!pl){ const h = r2(s*1.5); return {s, h, html: (x, y, hh) => capT('address', t, x, y + (hh || h)/2, w, s, F.street, RH, 700, color, 'center')}; }
    const ps = T.one(pl, F.place, w - 2, Math.max(T.FS, r2(s*.6)), T.FS); if(!ps) return null;
    const h1 = r2(s*1.3), h2 = r2(ps*1.62), h = h1 + T.R1 + h2;
    return {s, h, html: (x, y, hh) => { const e = ((hh || h) - h)/2; return capT('address', t, x, y + e + h1/2, w, s, F.street, RH, 700, color, 'center') + ink(x, y + e + h1, w, T.R1) + capT('place', pl, x, y + e + h1 + T.R1 + h2/2, w, ps, F.place, LF, 600, o.pc || ACC, 'center', {small: 1, css: `text-indent:${(ps*.13).toFixed(2)}pt`}); }}; };
  // the street alone, centered (the slab)
  const streetC = (T, Li, w, max) => { const t = Li.address, s = T.one(t, F.street, w - 2, Math.max(max, T.FE), T.FE); if(!s) return null; const m = met(RH, 700);
    return {s, h: s*1.2, cap: m.cap*s, w: T.tw(t, F.street(s)), html: (x, y, color) => capT('address', t, x, y + m.cap*s/2, w, s, F.street, RH, 700, color || ON, 'center')}; };
  // the facts
  const SHORT = {Bedrooms: 'Beds', Bedroom: 'Bed', 'Full Baths': 'Baths', 'Full Bath': 'Bath', 'Half Baths': 'Half', 'Half Bath': 'Half', Baths: 'Baths'};
  const parts = D => { const L = D.listing, n = v => Number(v).toLocaleString('en-US'), out = [];
    if(L.beds) out.push([String(L.beds), L.beds == 1 ? 'Bedroom' : 'Bedrooms']);
    if(L.baths){ const bt = window.BD && BD.bathsText ? BD.bathsText(L) : {main: `${L.baths} Full Baths`}; [bt.main, bt.half].filter(Boolean).forEach(t => { const m = /^([\d.,½]+)\s+(.*)$/.exec(String(t)); if(m) out.push([m[1], m[2]]); }); }
    if(L.sqft) out.push([n(L.sqft), 'Sq Ft']);
    const yr = L.yearBuilt || L.year; if(yr) out.push([String(yr), 'Built']);
    if(L.stories) out.push([String(L.stories), L.stories == 1 ? 'Story' : 'Stories']);
    return out; };
  // THE TILES: dark cells on the gutters, a white numeral over (or, in a short cell, beside) its unit in tracked caps
  const tileGrid = (T, list, w, cols, k, o) => { o = o || {}; const n = list.length; if(!n || n % cols) return null;
    const G = T.G, cw = (w - (cols - 1)*G)/cols, rows = n/cols, pad = r2(5*T.f), us = T.FS, iw = cw - 2*pad;
    for(let ns = r2(Math.max(T.FB*1.9*k, T.FB)); ns >= T.FB - .01; ns -= .5){ const gp = o.inline ? ns*.32 : r2(Math.max(us*.35, ns*.2 + 2));
      const labs = list.map(([a, b]) => [b, SHORT[b]].filter(Boolean).find(t => o.inline ? T.tw(a, F.num(ns)) + gp + T.tw(t, F.caps(us)) <= iw : T.tw(t, F.caps(us)) <= iw));
      if(labs.some(x => !x) || list.some(([a]) => T.tw(a, F.num(ns)) > iw)) continue;
      const pv = r2(Math.max(ns*.3, 4*T.f)), th = o.inline ? ns + 2*pv*.8 : ns*.86 + gp + us + 2*pv;
      return {h: rows*th + (rows - 1)*G, n, ns, html: (x, y, hh) => { const t2 = hh ? (hh - (rows - 1)*G)/rows : th;
        return list.map(([a], i) => `<div class="brs-tile" style="left:${x + (i % cols)*(cw + G)}pt;top:${y + Math.floor(i/cols)*(t2 + G)}pt;width:${cw}pt;height:${t2}pt;flex-direction:${o.inline ? 'row' : 'column'};gap:${gp}pt${o.inline ? ';align-items:baseline;align-content:center;flex-wrap:wrap' : ''}"><span data-slot="facts.${i}" data-lines="1" style="${F.num(ns)};line-height:${(ns*.86).toFixed(2)}pt;color:#fff">${esc(a)}</span><span data-slot="facts.${i}.l" data-lines="1" data-small="1" style="${F.caps(us)};line-height:${us}pt;color:#fff">${esc(labs[i])}</span></div>`).join(''); }}; }
    return null; };
  // the highlights as the sign-in sheet's rows: a small dark square, the item, a hairline over every row
  const tagList = D => { if(!(window.FXS && FXS.tagFacts)) return []; let t = [];
    try { t = FXS.tagFacts(D).tags || []; } catch(e){ t = []; }
    t = t.filter(x => x && !SocialSet.CONDITION.test(x)).filter((x, i, a) => !a.slice(0, i).some(u => window.SW && SW.sameFact ? SW.sameFact(x, u) : x === u));
    const rank = x => /\b(19|20)\d\d\b/.test(x) ? 0 : /^new\b|replaced|updated|remodel|renovat|added\b/i.test(x) ? 1 : 2;
    return t.map((x, i) => [rank(x), i, x]).sort((p, q) => p[0] - q[0] || p[1] - q[1]).map(x => x[2]); };
  const bullets = (T, list, w, k, rows, cols) => { if(rows < 1) return null; const gC = r2(14*T.f), cw = (w - (cols - 1)*gC)/cols;
    for(let fs = r2(Math.max(T.FB, T.FB*1.06*Math.min(k, 1.3))); fs >= T.FB - .01; fs -= .5){ const dot = Math.max(4, r2(fs*.42)), gp = fs*.6, iw = t => T.tw(t, F.hl(fs)) + dot + gp + 1;
      let fit = list.filter(t => iw(t) <= cw).slice(0, rows*cols); if(fit.length < rows*cols){ if(fs > T.FB + .01) continue; fit = fit.slice(0, Math.floor(fit.length/cols)*cols); if(fit.length < Math.max(2, cols)) return null; }
      const rh = r2(fs*1.85), nr = fit.length/cols;
      return {h: nr*rh, n: fit.length, html: (x, y) => [...Array(cols)].map((_, j) => [...Array(nr)].map((_, r) => ink(x + j*(cw + gC), y + r*rh, cw, T.R1)).join('')).join('')
        + fit.map((t, i) => `<div class="brs-bul" style="left:${x + (i % cols)*(cw + gC)}pt;top:${y + Math.floor(i/cols)*rh + T.R1}pt;width:${cw}pt;height:${rh - T.R1}pt"><i style="width:${dot}pt;height:${dot}pt;margin-right:${gp}pt"></i><span data-slot="hl.${i}" data-lines="1" style="${F.hl(fs)};line-height:${rh - T.R1}pt;color:${ON}">${esc(t)}</span></div>`).join('')}; }
    return null; };

  // ---------- Just Sold: the question and the agent's own note ----------
  // "Thinking about selling?" in Red Hat Display 700 caps (the Just Sold front's line over its rule), as large as max and the measure allow
  const askLine = (T, w, max) => { const s = T.one(Q, F.q, w - 1, Math.max(max, T.FB), T.FB); if(!s) return null; const m = met(RH, 700);
    return {h: m.cap*s, s, wide: T.tw(Q, F.q(s)), html: (x, y, c) => capT('sold.q', Q, x, y + m.cap*s/2, w, s, F.q, RH, 700, c || ON)}; };
  // a column too narrow for one line: two lines, centered as the display line over them
  const ask2 = (T, w, max) => { const a = 'Thinking about', s = T.one(a, F.q, w - 1, Math.max(max, T.FB), T.FB); if(!s) return null; const m = met(RH, 700); const st = r2(s*1.16);
    return {h: st + m.cap*s, s, wide: T.tw(a, F.q(s)), html: (x, y, c) => capT('sold.q', a, x, y + m.cap*s/2, w, s, F.q, RH, 700, c || ON, 'center') + capT('sold.q2', 'selling?', x, y + st + m.cap*s/2, w, s, F.q, RH, 700, c || ON, 'center')}; };
  // the note's wordings: the writer's sentences in order from the first, each in its short or long form
  const notePool = D => { if(D._brNotes) return D._brNotes;
    const N = (((((D.sw || {}).pc || {}).js || {}).front || {}).note || {}), S = [].concat(N.s || []).map(x => [].concat(x).map(String).filter(t => !SocialSet.CONDITION.test(t))).filter(a => a.length);
    const out = [], sh = a => a[0], lg = a => a[a.length - 1], n = Math.min(S.length, 6);
    for(let mask = 3; mask < (1 << n); mask += 2){ const run = S.filter((_, i) => i < n && (mask & (1 << i))); out.push(run.map(sh).join(' '), run.map(lg).join(' ')); if(run.length > 1) out.push(run.map((a, i) => i === 0 ? lg(a) : sh(a)).join(' ')); }
    out.push(SocialSet.SOLD_POST);
    return (D._brNotes = out.filter((t, i, a) => t && a.indexOf(t) === i)); };
  // the fullest wording that sets in maxN lines or fewer at width w: every line 80%+ and the last 90%+ of the measure (owner 11/8),
  // the measure narrowed a little or the type raised up to 12% to get there
  const pickNote = (T, D, w, s0, maxN, grow) => { const list = notePool(D); let best = null; T.pn = T.pn || {}; const key = [Math.round(w*2), s0, maxN, grow ? 1 : 0].join('|'); if(key in T.pn) return T.pn[key];
    for(const m of (grow ? [1, .96, .92] : [1, .94, .88, .82])) for(const s of [s0, r2(s0*1.06), r2(s0*1.12)].concat(grow ? [r2(s0*1.2), r2(s0*1.3), r2(s0*1.4)] : [])) for(const t of list){ const ww = w*m, r = T.rows(t, F.body(s), ww, s*1.42); if(r.n > maxN) continue;
      if(r.n === 1 ? r.wide < .9*ww : (r.last < .9*ww || r.ws.slice(0, -1).some(x => x < .8*ww))) continue;
      const sc = r.n*100 + m*30 - (s - s0)*3 + t.length*.05 - (t === SocialSet.SOLD_POST ? 60 : 0); if(!best || sc > best.sc) best = {t, n: r.n, s, w: ww, sc}; }
    if(!best) return (T.pn[key] = null);
    T.pn[key] = best; best.h = best.n*best.s*1.42 + best.s*.15;
    best.html = (x, y) => txt('sold.note', best.t, x, y, best.w, best.s, 1.42, F.body, NOTE, {n: best.n});
    return best; };
  // the note in the white box framed in the dark (P39's box), centered in it; hh: a taller box
  const noteBox = (T, nt, w) => { if(!nt) return null; const pv = r2(Math.max(8*T.f, nt.s*.62)), th = nt.n*nt.s*1.42, bh = th + 2*pv;
    return {h: bh, th, n: nt.n, t: nt.t, html: (x, y, hh) => { const H2 = hh || bh; return rect(x, y, w, H2, `background:#fff;border:${T.RW}pt solid ${INK};box-sizing:border-box`) + nt.html(x + (w - nt.w)/2, y + (H2 - th)/2); }}; };

  // ---------- the agent: the name in Red Hat Display 700 over the number in Libre Franklin 700, REALTOR(R) in the main-color label,
  // the square headshot, the one logo on the paper ----------
  // mode 'row': the headshot, the lines, a column hairline, the logo, centered together in the measure; 'stack': the headshot and
  // the lines, the logo centered under them. The headshot (where the agent shows one) and REALTOR(R) are on every image; an
  // arrangement that cannot hold them is not used.
  const agent = (D, T, w, k, mode) => {
    const A = D.agent || {}, hsOn = OHL.cardMode(D) === 'headshot' && !!A.headshot, nar = A.nar || /realtor/i.test(A.designation || ''), gap = r2(9*T.f);
    const kk = Math.max(.75, Math.min(k, 1.35));
    const logo = (x, y, lw, lh, c) => `<div class="abs brs-logo${c ? ' c' : ''}" style="left:${x}pt;top:${y}pt;width:${lw}pt;height:${lh}pt;color:${ON}">${OHL.logo(D, 'light', '')}</div>`;
    // the lines in a measure cw: the name, the number, REALTOR(R) beside the number, else beside the name, else on its own line
    const lines = cw => { const ps = T.one(A.phone || '', F.phone, cw, T.FB*1.15*kk, T.FB), ns = T.one(A.name || '', F.name, cw, T.FB*1.5*kk, T.FB*1.1), ds = r2(Math.max(T.FS, T.FS*Math.min(kk, 1.1))); if(!ps || !ns) return null;
      const nW = T.tw(A.name || '', F.name(ns)), pW = T.tw(A.phone || '', F.phone(ps)), dW = nar ? T.tw('REALTOR®', F.caps(ds)) : 0; if(dW > cw) return null;
      const at = !nar ? '' : pW + ps*.7 + dW <= cw ? 'phone' : nW + ns*.5 + dW <= cw ? 'name' : 'own';
      const th = ns*1.2 + (at === 'own' ? ds*1.35 : 0) + ps*1.3, wide = Math.max(nW + (at === 'name' ? ns*.5 + dW : 0), pW + (at === 'phone' ? ps*.7 + dW : 0), at === 'own' ? dW : 0);
      // c: every line centered in the block (a stack with no headshot, under the centered display line)
      return {th, wide, ns, html: (x, y, c) => { const py = y + ns*1.2 + (at === 'own' ? ds*1.35 : 0), off = lw => c ? (wide - lw)/2 : 0;
        const xn = x + off(nW + (at === 'name' ? ns*.5 + dW : 0)), xp = x + off(pW + (at === 'phone' ? ps*.7 + dW : 0));
        return txt('agent.name', A.name || '', xn, y, nW + 2, ns, 1.2, F.name, ON) + txt('agent.phone', A.phone || '', xp, py, pW + 2, ps, 1.3, F.phone, ON)
          + (at === 'phone' ? txt('agent.desig', 'REALTOR®', xp + pW + ps*.7, py + ps*1.3*.79 - ds*1.3*.79, dW + 2, ds, 1.3, F.caps, ACC, {small: 1})
            : at === 'name' ? txt('agent.desig', 'REALTOR®', xn + nW + ns*.5, y + ns*1.2*.79 - ds*1.3*.79, dW + 2, ds, 1.3, F.caps, ACC, {small: 1})
            : at === 'own' ? txt('agent.desig', 'REALTOR®', x + off(dW), y + ns*1.2, dW + 2, ds, 1.3, F.caps, ACC, {small: 1}) : ''); }}; };
    const hs = (x, y, hw, hh) => `<div class="abs brs-hs" style="left:${x}pt;top:${y}pt;width:${hw}pt;height:${hh}pt"><img src="${esc(A.headshot)}" alt=""></div>`;
    let hsW0 = hsOn ? Math.round((T.FB*1.5*kk*1.2 + T.FB*1.15*kk*1.3)*.86) : 0, tx = hsOn ? hsW0 + gap : 0;
    if(hsOn && mode !== 'row' && !lines(w - tx)){ hsW0 = Math.round(hsW0*.8); tx = hsW0 + gap; }
    if(mode === 'row'){ const lmin = Math.max(34*T.f, w*.2), L = lines(w - tx - lmin - gap*2.4 - T.R1); if(!L) return null;
      const th = Math.max(L.th, hsOn ? hsW0*1.08 : 0), lh = Math.min(th, Math.max(L.th*.86, T.FB*2)), lw = Math.min(w - tx - L.wide - gap*2.4 - T.R1, lh*3.34);
      const tot = tx + L.wide + gap*2.4 + T.R1 + lw, x0 = (w - tot)/2, rx = x0 + tx + L.wide + gap*1.2;
      return {h: th, lw, html: (x, y) => (hsOn ? hs(x + x0, y, hsW0, th) : '') + L.html(x + x0 + tx, y + (th - L.th)/2) + ink(x + rx, y + th*.06, T.R1, th*.88) + logo(x + rx + T.R1 + gap*1.2, y + (th - lh)/2, lw, lh)}; }
    const L = lines(w - tx); if(!L) return null;
    const th = Math.max(L.th, hsOn ? hsW0*1.08 : 0), lh = r2(Math.max(L.ns*1.35, T.FB*1.6)), gl = r2(5*T.f), tot = tx + L.wide, x0 = (w - tot)/2, m0 = x0 + tx + L.wide/2;
    // the logo centers under the agent's lines; beside a headshot it leans a tenth of their width toward the column's middle for room
    const mid = m0 + Math.sign(w/2 - m0)*Math.min(.1*L.wide, Math.abs(w/2 - m0)), lw = Math.min(w, lh*3.34, 2*Math.min(mid, w - mid)), lh2 = Math.min(lh, lw/3.34);
    return {h: th + gl + lh2, wide: tot, html: (x, y) => (hsOn ? hs(x + x0, y, hsW0, th) : '') + L.html(x + x0 + tx, y + (th - L.th)/2, !hsOn) + logo(x + mid - lw/2, y + th + gl, lw, lh2, 1)};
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

  const BS = {};
  // ================= post, pin, story, square =================
  // Just Listed: the head (the bar, JUST LISTED tracked wide, a 2 pt rule, the split line street | place, a 2 pt rule), the house whole
  // and square-cornered, the facts as a row of dark tiles (beside the house as a ruled column where the image is short), the writer's
  // lines, the highlights on the sign-in rows, a 2 pt rule and the agent with the logo, the closing bar. Just Sold: the slab across the
  // head with JUST SOLD and the street in white, the house, the question over its 2 pt rule, the note in the framed box, the agent,
  // the closing bar. A story's house bleeds off the head and a row of rooms off the foot (no words in the top and bottom 250 px).
  const tall = (D, L, W, H, shape) => {
    const T = kit(D, shape, W, H), {f, FE, FB, FS, RW, G} = T, X = heroKit(D, T), Li = D.listing, sold = D.piece.moment === 'js', story = shape === 'story';
    const m = r2(14*f), g = r2(8*f), x0 = m, w = W - 2*m, BAR = r2(5*f), BARC = r2(4*f), pw0 = story ? W : w, tail = story ? 0 : m;
    const BOT = story ? H - Math.max(96, r2(100*f)) : H, tags = sold ? [] : tagList(D), P = sold ? [] : parts(D), n = Math.min(P.length, 4);
    const same = (a, c) => window.SW && SW.sameFact ? SW.sameFact(a, c) : false;
    const build = (k, o) => {
      const ag = agent(D, T, w, k, 'row'); if(!ag) return null;
      const bp = r2(8*f*Math.min(Math.max(k, .8), 1.25));
      if(!sold){
        const d = disp(T, 'Just Listed', w, FE*2.7*k, FE*1.4); if(!d) return null;
        const sp = split(T, Li, w, Math.min(d.s*.62, FE*1.3*Math.min(k, 1.4))); if(!sp) return null;
        const headH = BAR + g*.9 + d.h + g*.9 + RW + sp.h + RW;
        const tl = o.side ? null : tileGrid(T, P.slice(0, n), w, n, Math.min(k, 1.5)); if(!o.side && !tl) return null;
        let wu = null, bul = null;
        if(o.wl){ wu = writeUp(T, D, w, r2(Math.max(FB, FB*1.03*Math.min(k, 1.3))), o.wl); if(!wu) return null; }
        if(o.bul){ const tg = wu ? tags.filter(t => !wu.pk.some(x => same(t, x))) : tags; bul = bullets(T, tg, w, k, o.bul, 2) || bullets(T, tg, w, k, Math.min(4, o.bul*2), 1); if(!bul) return null; }
        const textH = (tl ? G + tl.h : 0) + (wu ? g*1.2 + wu.h : 0) + (bul ? g*1.2 + bul.h : 0) + g*1.3;
        const footH = RW + bp + ag.h + g + BARC + tail;
        const room = BOT - (story ? g*1.3 : m) - headH - (story ? 0 : G) - textH - footH;
        let ph = 0, pwF = pw0, col = null;
        if(!o.side) ph = X.tallest(pw0, room);
        else for(let q = Math.floor(w*.72); q >= w*.5 && !ph; q -= 3){ const hq = X.tallest(q, room); if(!hq) continue; const cwT = w - q - G, kt = Math.min(k, 1.3);
          const c = [tileGrid(T, P.slice(0, n), cwT, 1, kt), tileGrid(T, P.slice(0, n), cwT, 1, kt, {inline: 1}), tileGrid(T, P.slice(0, n), cwT, 1, .7, {inline: 1})].find(c => c && c.h <= hq); if(!c) continue;
          ph = hq; pwF = q; col = c; }
        if(!ph) return null;
        return {d, sp, headH, tl, col, wu, bul, ag, bp, footH, ph, pwF, spare: room - ph, size: d.s};
      }
      const d = disp(T, 'Just Sold', w, FE*3.3*k, FE*1.5); if(!d) return null;
      const st = streetC(T, Li, w, Math.min(d.s*.6, FE*1.5*Math.min(k, 1.4))); if(!st) return null;
      const pS = r2(Math.max(g*1.5, story ? 0 : m)), SH = pS + d.h + g*1.1 + st.cap + pS;
      const q = askLine(T, w, FB*2.6); if(!q) return null;
      const nbp = r2(11*f), nt = pickNote(T, D, w - 2*nbp, r2(Math.max(FB*(story || shape === 'pin' ? 1.2 : 1), FB*1.02*Math.min(k, 1.5))), o.nl), nb = noteBox(T, nt, w); if(!nb || nb.n < Math.min(2, o.nl)) return null;
      const textH = g*1.4 + q.h + g*.7 + RW + g + nb.h + g*1.2, footH = ag.h + g + BARC + tail;
      const room = BOT - SH - (story ? 0 : G) - textH - footH;
      let ph = X.tallest(pw0, room), pwF = pw0;
      if(!ph && !story) for(let z = Math.floor(w*.84); z >= w*.5 && !ph; z -= 3){ const hq = X.tallest(z, room); if(hq){ ph = hq; pwF = z; } }
      if(!ph) return null;
      return {d, st, pS, SH, q, nb, ag, footH, ph, pwF, spare: room - ph, size: d.s};
    };
    const opts = sold ? [5, 4, 3, 2].map(nl => ({nl}))
      : [].concat(...(story ? [0] : [0, 1]).map(side => [{wl: 3, bul: 2}, {wl: 3, bul: 1}, {wl: 2, bul: 2}, {wl: 2, bul: 1}, {wl: 3, bul: 0}, {wl: 2, bul: 0}, {wl: 0, bul: 3}, {wl: 0, bul: 2}, {wl: 0, bul: 1}, {wl: 0, bul: 0}].map(o => Object.assign({side}, o))));
    let pick = null;
    for(const o of opts) for(let k = 2.2; k >= .7 - .001; k -= .1){ const B = build(k, o); if(!B) continue;
      const sc = Math.min(k, 1.5)*.6 + (o.bul || 0)*.22 + (o.wl || 0)*.3 + (o.nl || 0)*.25 + B.size/FE*.3 + B.ph*B.pwF/(W*H)*2.2 - B.spare/H*9 - (o.side ? .35 : 0) - (B.pwF < pw0 && !o.side ? .5 : 0);
      if(!pick || sc > pick.sc) pick = {o, k, sc}; }
    if(!pick){ T.done(); return CSS; }
    const B = build(pick.k, pick.o);
    let h = CSS, y;
    if(!sold){
      const nG = (B.tl ? 1 : 0) + (B.wu ? 1 : 0) + (B.bul ? 1 : 0) + 1, e = B.spare/nG;
      const head = yy => { let s = ink(story ? 0 : x0, yy, story ? W : w, BAR); yy += BAR + g*.9; s += B.d.html(x0, yy, ON); yy += B.d.h + g*.9; s += ink(x0, yy, w, RW); yy += RW; s += B.sp.html(x0, yy); yy += B.sp.h; s += ink(x0, yy, w, RW); return [s, yy + RW]; };
      if(story){ h += X.shot(X.id, 0, 0, W, B.ph); y = B.ph + g*1.3; const [s, y2] = head(y); h += s; y = y2; }
      else { const [s, y2] = head(m); h += s; y = y2 + G;
        if(B.col){ h += X.shot(X.id, x0, y, B.pwF, B.ph) + B.col.html(x0 + B.pwF + G, y, B.ph); } else h += X.shot(X.id, x0, y, w, B.ph);
        y += B.ph; }
      if(B.tl){ y += G + (story ? 0 : e*.4); h += B.tl.html(x0, y, B.tl.h + e*.6*(story ? 1.66 : 1)); y += B.tl.h + e*.6*(story ? 1.66 : 1); }
      if(B.wu){ y += g*1.2 + e*.5; h += B.wu.html(x0, y, w); y += B.wu.h + e*.5; }
      if(B.bul){ y += g*1.2 + e*.5; h += B.bul.html(x0, y); y += B.bul.h + e*.5; }
      const by = BOT - B.footH;
      h += ink(x0, by, w, RW) + B.ag.html(x0, by + RW + B.bp + 0) + ink(x0, BOT - tail - BARC, w, BARC);
    } else {
      const e = B.spare/3;
      if(story){ h += X.shot(X.id, 0, 0, W, B.ph); y = B.ph; } else y = 0;
      h += ink(0, y, W, B.SH) + B.d.html(x0, y + B.pS, WH) + B.st.html(x0, y + B.pS + B.d.h + g*1.1, WH); y += B.SH;
      if(!story){ y += G; h += B.pwF < w ? X.pair(x0, y, w, B.pwF, B.ph) : X.shot(X.id, x0, y, w, B.ph); y += B.ph; }
      y += g*1.4 + e*.8; h += B.q.html(x0, y); y += B.q.h + g*.7; h += ink(x0, y, w, RW); y += RW + g;
      h += B.nb.html(x0, y, B.nb.h + e*1.4); y += B.nb.h + e*1.4;
      h += B.ag.html(x0, BOT - B.footH) + ink(x0, BOT - tail - BARC, w, BARC);
    }
    if(story) h += X.strip(0, BOT + G, W, H - BOT - G, 3);
    T.done();
    return h;
  };

  // ================= wide (X) and Google Business Profile: the postcard fronts =================
  // Just Listed: the head across the image (the bar, JUST LISTED tracked wide, a 2 pt rule); the house at the left with the split line
  // (street | place) under it over a 2 pt rule; the ruled column at the right with the facts as dark tiles, a 2 pt rule, the agent and
  // the logo; the closing bar. Just Sold: the slab across the head with JUST SOLD in white; the column at the left with the question
  // over its 2 pt rule and the note in the framed box; the house at the right with the street under it; the agent across the foot
  // under a 2 pt rule (in the column where it holds it), the closing bar.
  const card = (D, L, W, H, shape) => {
    const T = kit(D, shape, W, H), {f, FE, FB, FS, RW, G} = T, X = heroKit(D, T), Li = D.listing, sold = D.piece.moment === 'js';
    const pad = r2(Math.min(14*f, W*.03)), pv = r2(Math.min(12*f, H*.036)), g = r2(Math.min(8*f, H*.028)), gC = r2(Math.min(14*f, W*.028)), w = W - 2*pad;
    const BAR = r2(Math.min(5*f, H*.02)), BARC = r2(BAR*.8), P = sold ? [] : parts(D), rule = cw => ({h: RW, html: (x, y) => ink(x, y, cw, RW)});
    let pick = null; const take = c => { if(!pick || c.sc > pick.sc) pick = c; };
    for(const dk of (sold ? [2.1, 1.8, 1.5, 1.25, 1] : [1.7, 1.45, 1.2, 1])){
      const d = disp(T, sold ? 'Just Sold' : 'Just Listed', w, FE*dk, FE, {trMax: .3}); if(!d) continue;
      const pS = r2(g*1.3), stS = sold ? streetC(T, Li, w, Math.min(d.s*.62, FE*1.4)) : null; if(sold && !stS) continue;
      const top = sold ? pS + d.h + g + stS.cap + pS + G : pv + BAR + g + d.h + g + RW + G;
      // the slab's two lines run its width: no dark field left empty beside them
      if(sold && (T.hole((w - d.w)/2 + pad, pS + d.h + g*.5) || T.hole((w - stS.w)/2 + pad, stS.cap + pS + g*.5) || T.hole((w - Math.max(d.w, stS.w))/2 + pad, top - G))) continue;
      for(const kB of (sold ? [1, .85, .76, 0] : [0])){
        const agB = kB ? agent(D, T, w, kB, 'row') : null; if(kB && !agB) continue;
        const bp = r2(6*f), foot = (agB ? G + RW + bp + agB.h + g : G) + BARC + pv, R = H - top - foot; if(R < 60) continue;
        for(let fr = .64; fr >= .38; fr -= .02){
          const pz = Math.round(w*fr), cw = w - pz - gC; if(cw < 70*f) continue;
          let sp = null, PH = 0; const capR = sold ? 0 : RW;
          if(sold){ sp = none; PH = X.tallest(pz, Math.min(R, pz/1.04)); }
          else for(const sm of [1.4, 1.15, 1]){ sp = split(T, Li, pz, FE*sm); if(!sp) break;
            PH = X.tallest(pz, Math.min(R - sp.h - RW, pz/1.04)); if(PH) break; }   // never a slice: no taller than its width
          if(!sp || !PH) continue;
          let slackU = R - PH - sp.h - capR, stripH = 0;
          if(slackU - G >= Math.max(22, H*.065)){ stripH = Math.min(slackU - G, pz*.3); slackU -= stripH + G; }
          const area = pz*PH/(W*H);
          if(!sold){
            for(const [nT, cols, inline] of [[4, 2, 0], [4, 1, 1], [3, 3, 0], [3, 1, 1], [2, 2, 0], [2, 1, 1]]){ if(P.length < nT) continue;
              for(const kt of [1.3, 1, .75, .5]){ const tl = tileGrid(T, P.slice(0, nT), cw, cols, kt, {inline}); if(!tl) continue;
                for(const k of [1.35, 1.15, 1, .85]){ const ag = agent(D, T, cw, k, 'stack'); if(!ag || T.hole((cw - ag.wide)/2 + gC*.5, ag.h + g) || T.hole((cw - ag.wide)/2 + gC*.5 + ag.wide*.12, ag.h*.7)) continue;
                  const blocks = [[tl, 0], [rule(cw), g*1.1], [ag, g*1.1]], tot = total(blocks); if(tot > R) continue;
                  const left = R - tot, grow = Math.min(left, tl.h*.5);
                  take({d, top, agB: null, pz, cw, sp, PH, slackU, stripH, blocks, tl, grow, R,
                    sc: nT*45 + kt*12 + k*22 + d.s/FE*14 + area*430 - (left - grow)*3 - slackU*3 - (inline ? 6 : 0) - (sp.one ? 0 : 4)}); } } }
          } else {
            for(const k of [1.3, 1.1, 1, .85]){ const ag = agB ? null : agent(D, T, cw, k, 'stack'); if(!agB && !ag) continue;
              for(const q of [askLine(T, cw, FB*1.7*k), ask2(T, cw, FB*1.7*k)]){ if(!q) continue;
                const s0 = r2(Math.max(FB, FB*1.02*Math.min(k, 1.15))), nw = cw - 2*r2(10*f); let best = null;
                for(let nl = 7; nl >= 1 && !best; nl--){ const nt = pickNote(T, D, nw, s0, nl, true) || pickNote(T, D, nw, s0, nl); if(!nt) continue;
                  const nb = noteBox(T, nt, cw), blocks = [[q, 0], [rule(cw), g*.7], [nb, g]].concat(ag ? [[ag, g*1.1]] : []), tot = total(blocks); if(tot > R) continue;
                  const left = R - tot, grow = Math.max(0, Math.min(left, nb.h*.35, .15*H - (nb.h - nb.th)));
                  best = {d, stS, top, agB, bp, pz, cw, sp, PH, slackU, stripH, blocks, nb, grow, R,
                    sc: Math.min(nt.n, 5)*16 + Math.min(nt.t.length, 220)*.1 - (nt.t === SocialSet.SOLD_POST ? 80 : 0) - (nt.n < 2 ? 40 : 0) + k*22 + d.s/FE*14 + area*430 - (left - grow)*3 - slackU*3 - Math.max(0, cw - q.wide - 12*f)*.8 + (agB ? 0 : 6)}; }
                if(best){ take(best); break; } } }
          }
        }
      }
    }
    if(!pick){ T.done(); return null; }
    const c = pick, px = sold ? pad + c.cw + gC : pad, cx = sold ? pad : pad + c.pz + gC, y0 = c.top;
    let h = CSS;
    if(sold){ const pS = r2(g*1.3); h += ink(0, 0, W, c.top - G) + c.d.html(pad, pS, WH) + c.stS.html(pad, pS + c.d.h + g, WH); }
    else { h += ink(pad, pv, w, BAR) + c.d.html(pad, pv + BAR + g, ON) + ink(pad, pv + BAR + g + c.d.h + g, w, RW); }
    // the house, the split line centered in the room under it, its 2 pt rule, a row of rooms where there is room
    if(sold){ const yp = y0 + (c.stripH ? 0 : Math.max(0, c.slackU)/2); h += X.shot(X.id, px, yp, c.pz, c.PH); if(c.stripH) h += X.strip(px, y0 + c.PH + G, c.pz, c.stripH + Math.max(0, c.slackU), 3); }
    else { const capH = c.sp.h + Math.max(0, c.slackU);
      h += X.shot(X.id, px, y0, c.pz, c.PH) + c.sp.html(px, y0 + c.PH, capH) + ink(px, y0 + c.PH + capH, c.pz, RW);
      if(c.stripH) h += X.strip(px, y0 + c.PH + capH + RW + G, c.pz, c.stripH, 3); }
    // the column: the block that can grow takes the room left, the rest is opened evenly
    { const gb = c.tl || c.nb, bl = c.blocks.map(([b, gp]) => b === gb ? [{h: b.h + c.grow, html: (x, y) => b.html(x, y, b.h + c.grow)}, gp] : [b, gp]);
      h += flow(bl, cx, y0, c.R, g*1.2); }
    if(c.agB){ const fy = H - pv - BARC - g - c.agB.h - c.bp - RW; h += ink(pad, fy, w, RW) + c.agB.html(pad, fy + RW + c.bp); }
    h += ink(pad, H - pv - BARC, w, BARC);
    T.done();
    return h;
  };
  // Just Sold where the image is too short for the slab across the head (X): the slab stands as the left column, bleeding off the
  // head, the side and the foot, with JUST SOLD and the street in white, a white 2 pt rule, the question in white and the note in
  // the white box; at the right the opening bar, the house, a 2 pt rule, the agent with the logo and the closing bar.
  const soldCol = (D, L, W, H, shape) => {
    const T = kit(D, shape, W, H), {f, FE, FB, RW, G} = T, X = heroKit(D, T), Li = D.listing;
    const pad = r2(Math.min(14*f, W*.03)), pv = r2(Math.min(12*f, H*.036)), g = r2(Math.min(8*f, H*.028)), BAR = r2(Math.min(5*f, H*.02)), BARC = r2(BAR*.8), R = H - 2*pv;
    let pick = null; const on = (b, hh) => ({h: hh == null ? b.h : hh, html: (x, y) => b.html(x, y, WH)});
    for(let fr = .64; fr >= .42; fr -= .02){ const sw = Math.round(W*fr), cw = sw - 2*pad, pz = W - sw - 2*pad; if(pz < 80*f) continue;
      const st = streetC(T, Li, cw, FE*1.3); if(!st) continue;
      for(const dk of [1.8, 1.5, 1.25, 1]){ const d = disp(T, 'Just Sold', cw, FE*dk, FE, {trMax: .3}); if(!d) continue;
        for(const k of [1.3, 1.1, 1, .85]){ const ag = agent(D, T, pz, k, 'stack'); if(!ag) continue;
          const roomP = R - BAR - G - g - RW - g - ag.h - g - BARC, PH = X.tallest(pz, Math.min(roomP, pz/.85)); if(!PH) continue;
          for(const q of [askLine(T, cw, FB*1.7*k), ask2(T, cw, FB*1.7*k)]){ if(!q) continue;
            const s0 = r2(Math.max(FB, FB*1.02*Math.min(k, 1.15))), nw = cw - 2*r2(10*f); let best = null;
            for(let nl = 7; nl >= 1 && !best; nl--){ const nt = pickNote(T, D, nw, s0, nl, true) || pickNote(T, D, nw, s0, nl); if(!nt) continue;
              const nb = noteBox(T, nt, cw), tot = d.h + g*1.2 + st.cap + g*1.3 + RW + g*1.3 + q.h + g*1.1 + nb.h; if(tot > R) continue;
              const left = R - tot, grow = Math.max(0, Math.min(left, nb.h*.35, .15*H - (nb.h - nb.th))), slackR = roomP - PH;
              best = {sw, cw, pz, st, d, ag, PH, q, nb, grow, slackR,
                sc: pz*PH/(W*H)*430 + Math.min(nt.n, 5)*16 + Math.min(nt.t.length, 220)*.1 - (nt.t === SocialSet.SOLD_POST ? 80 : 0) - (nt.n < 2 ? 40 : 0) + d.s/FE*14 + k*22 - (left - grow)*3 - slackR*3 - Math.max(0, cw - q.wide - 12*f)*.8}; }
            if(best){ if(!pick || best.sc > pick.sc) pick = best; break; } } } } }
    if(!pick){ T.done(); return null; }
    const c = pick, nbG = {h: c.nb.h + c.grow, html: (x, y) => c.nb.html(x, y, c.nb.h + c.grow)}, px = c.sw + pad;
    let h = CSS + ink(0, 0, c.sw, H);
    h += flow([[on(c.d), 0], [on(c.st, c.st.cap), g*1.2], [{h: RW, html: (x, y) => rect(x, y, c.cw, RW, 'background:#fff')}, g*1.3], [on(c.q), g*1.3], [nbG, g*1.1]], pad, pv, R, g*1.6);
    const e = Math.max(0, c.slackR)/2; let y = pv;
    h += ink(px, y, c.pz, BAR); y += BAR + G; h += X.shot(X.id, px, y, c.pz, c.PH); y += c.PH + g + e; h += ink(px, y, c.pz, RW); y += RW + g + e;
    h += c.ag.html(px, y) + ink(px, H - pv - BARC, c.pz, BARC);
    T.done();
    return h;
  };
  BS.portrait = (D, L, W, H, shape) => tall(D, L, W, H, shape);
  BS.landscape = (D, L, W, H, shape) => card(D, L, W, H, shape) || (D.piece.moment === 'js' ? soldCol(D, L, W, H, shape) : null) || tall(D, L, W, H, shape);

  // ================= carousel photo slides: the opening bar, the room square-cornered on the white, a 2 pt rule, the split line
  // (JUST LISTED / JUST SOLD flush left, the street flush right in the main color), the closing bar =================
  BS.slide = (D, L, W, H) => {
    const T = kit(D, 'slide', W, H), {f, FE, RW, G} = T, X = heroKit(D, T), m = r2(14*f), g = r2(8*f), w = W - 2*m, BAR = r2(5*f), BARC = r2(4*f), sold = D.piece.moment === 'js', Li = D.listing;
    const word = sold ? 'Just Sold' : 'Just Listed', U = word.toUpperCase(), ad = Li.address, mR = met(RH, 700), gap = r2(12*f);
    let one = null;
    for(let s = FE*1.3; s >= FE - .01 && !one; s -= .5){ const ww = T.tw(U, F.disp(.11)(s)) - s*.11, sw = T.tw(ad, F.street(s)); if(ww + gap + sw <= w) one = {s, ww, sw}; }
    let rowH, draw;
    if(one){ rowH = r2(one.s*1.7); draw = y => capT('moment', word, m, y + rowH/2, one.ww + one.s*.2, one.s, F.disp(.11), RH, 700, ON) + capT('address', ad, m + w - one.sw - 1, y + rowH/2, one.sw + 1, one.s, F.street, RH, 700, ACC, 'right'); }
    else { const d = disp(T, word, w, FE*1.6, FE), st = streetC(T, Li, w, FE*1.2) || none, h1 = d.h + g*1.6; rowH = h1 + T.R1 + (st.h ? st.cap + g*1.6 : 0);
      draw = y => d.html(m, y + g*.8, ON) + (st.h ? ink(m, y + h1, w, T.R1) + st.html(m, y + h1 + T.R1 + g*.8, ACC) : ''); }
    const py = m + BAR + G, ph = H - py - G - RW - rowH - BARC - m;
    const h = CSS + ink(m, m, w, BAR) + X.shot(D.piece.photo, m, py, w, ph) + ink(m, py + ph + G, w, RW) + draw(py + ph + G + RW) + ink(m, H - m - BARC, w, BARC);
    T.done();
    return h;
  };
  window.BRSocial = BS;
})();

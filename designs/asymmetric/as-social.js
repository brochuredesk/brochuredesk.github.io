/* templates/asymmetric/as-social.js: Asymmetric's own Just Listed and Just Sold social images (owner 11/18/2026: every follow-on
   piece matches its set's main pieces; owner 12/1/2026: build the missing socials in each set's design language). Plugs into
   templates/_shared/socialset.js (fonts, data, the checks) and replaces its three layouts for this set only; nothing shared changes.

   Read off the approved Asymmetric pieces (postcard.html, flyer.html, foldover.html / as-p18.js, as-tokens.css, as-marks.css):
     - THE SIGNATURE (AS.blk / AS.tri, every piece): the photo with square corners, a solid block of the main color offset down
       and right behind it, the accent triangle on its top-left corner. On Just Listed the block runs on off the right edge (and,
       on the wide images, off the foot too), the Just Listed postcard front's and the fold-over cover's move; on Just Sold the
       field is the main color and the block turns over into the kit's paper (the Just Sold postcard front)
     - the narrow column beside the wide one, everything set flush left (the P18 grid: as-p18.js): JUST / LISTED or JUST / SOLD
       stacked in Red Hat Display 700 caps (AS.stack: tight tracking, lines .98 apart) in the narrow column, the street in Red
       Hat Display 700 with the place under it in tracked Outfit 600 accent caps (FO.eye) in the wide one
     - Just Listed: the kit's paper as the field, the stack in the main color, the facts on the flyer's line icons in Outfit 600
       two by two (AS.fact, the Just Listed front), the highlights on small main-color squares (the Just Listed front's list),
       the band of the main color across the foot (the flyer's band) carrying the agent in white and the one white logo
     - Just Sold: the main color as the field, the stack and the street in white, "Thinking about selling?" in the accent in
       Red Hat Display 700, the agent's note in the paper box sized to its text (the Just Sold front's event box, its one light
       moment), the cover's white hairline over the agent, the white logo
     - the wide images are the postcard fronts: Just Listed with the words, place, facts and agent in the narrow column on the
       paper and the house in the wide one, its block running off the right edge and the foot and carrying the street in white
       (the flyer's band) and the white logo (the postcard's logo on the block); Just Sold with the house at the left on its
       paper block and the stack, question, note and agent in the column
     - the agent: the name in Red Hat Display 700, the number in Outfit 600, REALTOR(R) in tracked Outfit caps, the square
       headshot with the accent notch on its corner (AS.num's notch)
     - carousel slides: the cover's stepped shape: the room with the triangle on its corner, the block behind it running off the
       right edge and down into the band across the foot, JUST LISTED / JUST SOLD and the street on the band in white
   The street is never shortened or split (the set's print pieces set it whole): a measure that cannot hold it on one line at the
   reading floor is not used.
   Rules carried: no price, no county, no broker address, no beds/baths/square feet on Just Sold and a seller note on every Just
   Sold image, the whole house in every frame, every note and write-up line 80%+ and the last 90%+ of its measure, no photo or
   slide numbers, text at the phone floors of templates/_shared/readsize.js. */
(function(){
  const K = .375, SHOWN = {wide: 330, gbp: 360}, r2 = v => Math.round(v*2)/2, esc = s => Ivory.esc(s);
  const RH = "'Red Hat Display'", OU = "'Outfit'";
  const INK = 'var(--as-on)', SOFT = 'var(--as-soft)', MAIN = 'var(--as-main)', MP = 'var(--as-mp)', ONM = 'var(--as-on-main)', SOFTM = 'var(--as-soft-main)';
  const ACCP = 'var(--as-accent)', ACCM = 'var(--as-acc-m)', TRI = 'var(--as-tri)', PAPER = 'var(--as-paper)', BOXT = '#161616';
  // the two fields a line can sit on: the paper (ink type, the main color for the display line and marks) and the main color (white)
  const TP = {on: INK, soft: SOFT, key: MP, eye: ACCP, rule: `color-mix(in srgb, ${MP} 45%, transparent)`, main: false};
  const TM = {on: ONM, soft: SOFTM, key: ONM, eye: ACCM, rule: 'var(--cc-line)', main: true};
  const Q = 'Thinking about selling?';
  const F = {
    word: s => `font:700 ${s}pt ${RH};text-transform:uppercase;letter-spacing:${(-s*.006).toFixed(2)}pt`,
    street: s => `font:700 ${s}pt ${RH}`,
    eye: tr => s => `font:600 ${s}pt ${OU};text-transform:uppercase;letter-spacing:${(s*tr).toFixed(2)}pt`,
    caps: s => `font:600 ${s}pt ${OU};text-transform:uppercase;letter-spacing:${(s*.16).toFixed(2)}pt`,
    fact: s => `font:600 ${s}pt ${OU}`,
    body: s => `font:400 ${s}pt ${OU}`,
    hl: s => `font:600 ${s}pt ${OU}`,
    name: s => `font:700 ${s}pt ${RH}`,
    phone: s => `font:600 ${s}pt ${OU}`,
    q: s => `font:700 ${s}pt ${RH};letter-spacing:${(-s*.004).toFixed(2)}pt`,
  };
  const CSS = `<style>
    .ss .ass-logo .logo{width:100%;height:100%;display:flex;align-items:center;justify-content:flex-end}
    .ss .ass-logo.l .logo{justify-content:flex-start}
    .ss .ass-logo.c .logo{justify-content:center}
    .ss .ass-logo img{max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;display:block}
    .ss .ass-logo .text{font:700 12pt/1.15 ${RH};text-align:right;color:inherit}
    .ss .ass-hs{position:absolute;overflow:hidden}.ss .ass-hs img{width:100%;height:100%;object-fit:cover;object-position:center 22%;display:block}
    .ss .ass-hs i{position:absolute;left:0;top:0;background:${TRI};clip-path:polygon(0 0,100% 0,0 100%);display:block}
    .ss .ass-w{position:absolute;white-space:nowrap}
    .ss .ass-row{position:absolute;white-space:nowrap;overflow:hidden;display:flex;align-items:center}
    .ss .ass-row b{flex:none;display:block;font-weight:inherit}
    .ss .ass-bul{position:absolute;white-space:nowrap;overflow:hidden;display:flex;align-items:center}
    .ss .ass-bul i{flex:none;display:block}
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
  // Red Hat Display 700 capitals, measured on the page: the cap height and where the baseline falls in a line box as tall as the type (em)
  let MET = null;
  const met = () => { if(MET) return MET; const c = document.createElement('canvas').getContext('2d'); c.font = `700 200px ${RH}`;
    const p = document.createElement('div'); p.style.cssText = `position:absolute;left:-9999px;top:0;font:700 200px ${RH};line-height:200px;white-space:nowrap`;
    p.innerHTML = 'H<span style="display:inline-block;width:0;height:0"></span>'; document.body.appendChild(p);
    const base = (p.lastChild.getBoundingClientRect().bottom - p.getBoundingClientRect().top)/200; p.remove();
    MET = {cap: c.measureText('H').actualBoundingBoxAscent/200, base}; return MET; };
  const rect = (x, y, w, h, css) => `<div class="abs" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt;${css}"></div>`;
  const hair = (x, y, w, c) => rect(x, y, w, 1, `background:${c}`);
  const txt = (slot, t, x, y, w, s, lhK, face, color, o) => { o = o || {}; const n = o.n || 1;
    return `<div class="abs ${n > 1 ? 'wr' : 'nw'}" data-slot="${slot}" data-lines="${n}"${o.small ? ' data-small="1"' : ''} style="left:${x}pt;top:${y}pt;width:${w}pt;height:${n*s*lhK + (n > 1 ? s*.15 : 0)}pt;${face(s)};line-height:${s*lhK}pt;color:${color};text-align:${o.align || 'left'};${o.css || ''}">${o.html || esc(t)}</div>`; };
  const none = {h: 0, html: () => ''};

  // ---------- the signature: the photo, the block offset behind it, the accent triangle on its corner ----------
  // o.off: the offset; o.block: the block's own box where it grows into a field; o.color: the block's color; o.tri: the triangle's size
  const sig = (D, pid, x, y, w, h, o) => { const b = o.block || [x + o.off, y + o.off, w, h];
    return rect(b[0], b[1], b[2], b[3], `background:${o.color || MAIN}`) + OHL.photo(D, pid, `left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt`)
      + (o.tri ? rect(x - o.tri*.45, y - o.tri*.45, o.tri, o.tri, `background:${TRI};clip-path:polygon(0 0,100% 0,0 100%)`) : ''); };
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
    X.house = (x, y, w, h, o) => { X.focus(w, h); return sig(D, id, x, y, w, h, o); };
    X.sig = sig; X.side = () => (window.OHEmail ? OHEmail.support(D, id, 1) : OHL.photos(D).filter(p => p !== id && !Ivory.fullHouse(D, p)))[0] || null;
    // a house whose frame is narrower than the row takes a room beside it; one block behind the pair
    X.pair = (x, y, w, wF, h, o) => { const g = r2(5*f), sW = w - wF - g, side = sW >= 44*f ? X.side() : null;
      if(!side) return X.house(x + (w - wF)/2, y, wF, h, Object.assign({}, o, {block: o.block || [x + (w - wF)/2 + o.off, y + o.off, wF, h]}));
      return X.house(x, y, wF, h, Object.assign({}, o, {block: o.block || [x + o.off, y + o.off, w, h]})) + OHL.photo(D, side, `left:${x + wF + g}pt;top:${y}pt;width:${sW}pt;height:${h}pt`); };
    // room photos in a row (a story's foot, the room a wide image has left under its street): no words there
    X.strip = (x, y, w, h, n) => { const all = window.OHEmail ? OHEmail.support(D, id, n + 6) : OHL.photos(D).filter(p => p !== id && !Ivory.fullHouse(D, p)), root = p => String((D.photos[p] || {}).tags || p).split(',')[0].trim().toLowerCase().replace(/[\s\d]+$/, '').replace(/b$/, ''), ids = [];
      all.forEach(p => { if(ids.length < n && !ids.some(q => root(q) === root(p))) ids.push(p); }); if(!ids.length || h < 22) return '';
      const g = r2(5*f), aw = (w - (ids.length - 1)*g)/ids.length;
      return ids.map((p, i) => OHL.photo(D, p, `left:${x + i*(aw + g)}pt;top:${y}pt;width:${aw}pt;height:${h}pt`)).join(''); };
    return X;
  };

  // ---------- words ----------
  // JUST over LISTED / SOLD, Red Hat Display 700 caps, the lines .98 apart (AS.stack), set by its ink: the top of the capitals at y
  const wordBlock = (T, b, w, max, min, tone) => { const ss = T.one(b, F.word, w - 1, max, min); if(!ss || T.tw('Just', F.word(ss)) > w - 1) return null;
    const m = met(), ww = Math.max(T.tw('Just', F.word(ss)), T.tw(b, F.word(ss))), step = .98*ss, h = step + m.cap*ss;
    const line = (slot, t, x, y) => `<div class="ass-w" data-slot="${slot}" data-lines="1" style="left:${x - ss*.04}pt;top:${y - (m.base - m.cap)*ss}pt;width:${ww + ss*.1}pt;height:${ss}pt;${F.word(ss)};line-height:${ss}pt;color:${tone.key}">${t}</div>`;
    return {ss, h, w: ww, html: (x, y) => line('moment', 'Just', x, y) + line('moment.1', b, x, y + step)}; };
  // both words on one line (a short column, the carousel slides' band)
  const wordLine = (T, b, w, max, min, tone) => { const t = 'Just ' + b, ss = T.one(t, F.word, w - 1, max, min); if(!ss) return null; const m = met(), ww = T.tw(t, F.word(ss));
    return {ss, h: m.cap*ss, w: ww, html: (x, y) => `<div class="ass-w" data-slot="moment" data-lines="1" style="left:${x - ss*.04}pt;top:${y - (m.base - m.cap)*ss}pt;width:${ww + 2}pt;height:${ss}pt;${F.word(ss)};line-height:${ss}pt;color:${tone.key}">Just ${b}</div>`}; };
  // the street, never shortened and never split: one line, down to the floor size; a measure too narrow for that is not used
  const street = (T, Li, w, max, tone) => { const t = Li.address, s = T.one(t, F.street, w, max, T.FE); if(!s) return null;
    const st = {t, s, n: 1, w: T.tw(t, F.street(s)), h: s*1.18}; st.wide = st.w;
    st.html = (x, y) => txt('address', st.t, x, y, st.w + 2, st.s, 1.18, F.street, tone.on, {html: `<span>${esc(st.t)}</span>`});
    return st; };
  // the place in tracked accent caps (FO.eye): the tracking gives before the size does
  const place = (T, Li, w, s, tone) => { const t = OHL.place(Li); let tr = null;
    for(let q = .2; q >= .019; q -= .02) if(T.tw(t, F.eye(q)(s)) <= w){ tr = q; break; }
    if(tr == null) return null; const pw = T.tw(t, F.eye(tr)(s));
    return {h: s*1.3, wide: pw, w: pw, html: (x, y) => txt('place', t, x, y, pw + 2, s, 1.3, F.eye(tr), tone.eye, {small: 1})}; };
  // the street with the place right under it (the Just Listed front's pair)
  const addr = (T, Li, w, max, tone) => { const st = street(T, Li, w, max, tone), ps = st ? r2(Math.max(T.FS, Math.min(T.FS*1.35, st.s*.44))) : 0, pl = st ? place(T, Li, w, ps, tone) || place(T, Li, w, T.FS, tone) : null; if(!st || !pl) return null;
    const gp = st.s*.12; return {h: st.h + gp + pl.h, wide: Math.max(st.w, pl.w), s: st.s, html: (x, y) => st.html(x, y) + pl.html(x, y + st.h + gp)}; };
  // the facts on the flyer's line icons, Outfit 600 (AS.facts: beds, baths, square feet, year built, lot)
  const factList = D => { let l = []; try { l = window.AS.facts(D.listing) || []; } catch(e){ l = []; }
    return l.map(([ic, t]) => [ic, String(t).replace(/ square feet/i, ' sq ft')]); };
  // the same facts in their short words, for a column that cannot hold the long ones at the reading floor
  const factShort = list => list.map(([ic, t]) => [ic, t.replace(/Bedroom/, 'Bed').replace(/Full Bath/, 'Bath').replace(/^Built in /, 'Built ')]);
  const factRows = (T, list, w, k, cols, tone) => { cols = cols || 1; if(!list.length) return null;
    const g = r2(10*T.f), cw = (w - (cols - 1)*g)/cols;
    for(let fs = r2(T.FB*1.3*Math.max(k, .8)); fs >= T.FB - .01; fs -= .5){ const ic = r2(fs*1.4), gp = fs*.5, iw = t => ic + gp + T.tw(t, F.fact(fs)) + 1;
      if(list.some(([, t]) => iw(t) > cw)) continue;
      const rh = fs*1.9, rows = Math.ceil(list.length/cols), lastCol = list.filter((_, i) => i % cols === cols - 1).map(([, t]) => iw(t));
      return {h: rows*rh, n: list.length, fs, wide: cols > 1 ? (cols - 1)*(cw + g) + Math.max(0, ...lastCol) : Math.max(...list.map(([, t]) => iw(t))),
        html: (x, y) => list.map(([icn, t], i) => `<div class="ass-row" style="left:${x + (i % cols)*(cw + g)}pt;top:${y + Math.floor(i/cols)*rh}pt;width:${cw}pt;height:${rh}pt"><b style="width:${ic}pt;height:${ic}pt;margin-right:${gp}pt">${window.AS.icon(icn, ic, tone.key)}</b><span data-slot="facts.${i}" data-lines="1" style="${F.fact(fs)};line-height:${rh}pt;color:${tone.on}">${esc(t)}</span></div>`).join('')}; }
    return null; };
  // the highlights on small main-color squares (the Just Listed front's list); cols 2 or 3: columns across a wide measure
  const tagList = D => { if(!(window.FXS && FXS.tagFacts)) return []; let t = [];
    try { t = FXS.tagFacts(D).tags || []; } catch(e){ t = []; }
    t = t.filter(x => x && !SocialSet.CONDITION.test(x)).filter((x, i, a) => !a.slice(0, i).some(u => window.SW && SW.sameFact ? SW.sameFact(x, u) : x === u));
    const rank = x => /\b(19|20)\d\d\b/.test(x) ? 0 : /^new\b|replaced|updated|remodel|renovat|added\b/i.test(x) ? 1 : 2;
    return t.map((x, i) => [rank(x), i, x]).sort((p, q) => p[0] - q[0] || p[1] - q[1]).map(x => x[2]); };
  const bullets = (T, list, w, k, rows, cols, tone) => { cols = cols || 1; if(rows < 1) return null;
    const g = r2(12*T.f), fs0 = r2(Math.max(T.FB, T.FB*1.06*Math.min(k, 1.35)));
    for(let fs = fs0; fs >= T.FB - .01; fs -= .5){ const dot = Math.max(4.5, fs*.5), gp = fs*.6, iw = t => T.tw(t, F.hl(fs)) + dot + gp + 1;
      const fit = list.filter(t => iw(t) <= (cols > 1 ? w*.6 : w - 1)).slice(0, rows*cols); if(fit.length < rows*cols){ if(fs > T.FB + .01) continue; if(cols > 1 || fit.length < 2) return null; }
      const cws = [...Array(cols)].map((_, j) => Math.max(0, ...fit.filter((_, i) => i % cols === j).map(iw))), sum = cws.reduce((p, q) => p + q, 0);
      if(sum + (cols - 1)*g > w){ if(fs > T.FB + .01) continue; return null; }
      const gap = cols > 1 ? (w - sum)/(cols - 1) : 0, xs = cws.map((_, j) => cws.slice(0, j).reduce((p, q) => p + q + gap, 0));
      const rh = fs*1.7, nr = Math.ceil(fit.length/cols);
      return {h: nr*rh, n: fit.length, gap, wide: cols > 1 ? w : Math.max(...cws), html: (x, y) => (gap > 44*T.f ? cws.slice(0, -1).map((_, j) => rect(x + xs[j] + cws[j] + gap/2, y + rh*.18, 1, nr*rh - rh*.36, `background:${tone.rule}`)).join('') : '') + fit.map((t, i) => `<div class="ass-bul" style="left:${x + xs[i % cols]}pt;top:${y + Math.floor(i/cols)*rh}pt;width:${cols > 1 ? cws[i % cols] + 1 : w}pt;height:${rh}pt"><i style="width:${dot}pt;height:${dot}pt;margin-right:${gp}pt;background:${tone.key}"></i><span data-slot="hl.${i}" data-lines="1" style="${F.hl(fs)};line-height:${rh}pt;color:${tone.on}">${esc(t)}</span></div>`).join('')}; }
    return null; };

  // ---------- Just Sold: the question and the agent's own note ----------
  // "Thinking about selling?" in the accent, Red Hat Display 700 (the Just Sold front's line over the box)
  const askLine = (T, w, max) => { const s = T.one(Q, F.q, w, Math.max(max, T.FB), T.FB); if(!s) return null;
    return {h: s*1.25, s, wide: T.tw(Q, F.q(s)), html: (x, y) => txt('sold.q', Q, x, y, w, s, 1.25, F.q, ACCM)}; };
  // a column too narrow for one line: two lines
  const ask2 = (T, w, max) => { const s = T.one('Thinking about', F.q, w, Math.max(max, T.FB), T.FB); if(!s) return null;
    return {h: s*2.36, s, wide: T.tw('Thinking about', F.q(s)), html: (x, y) => txt('sold.q', 'Thinking about', x, y, w, s, 1.18, F.q, ACCM) + txt('sold.q2', 'selling?', x, y + s*1.18, w, s, 1.18, F.q, ACCM)}; };
  // the note's wordings: the writer's sentences in order from the first, each in its short or long form
  const notePool = D => { if(D._asNotes) return D._asNotes;
    const N = (((((D.sw || {}).pc || {}).js || {}).front || {}).note || {}), S = [].concat(N.s || []).map(x => [].concat(x).map(String).filter(t => !SocialSet.CONDITION.test(t))).filter(a => a.length);
    const out = [], sh = a => a[0], lg = a => a[a.length - 1], n = Math.min(S.length, 6);
    for(let mask = 3; mask < (1 << n); mask += 2){ const run = S.filter((_, i) => i < n && (mask & (1 << i))); out.push(run.map(sh).join(' '), run.map(lg).join(' ')); if(run.length > 1) out.push(run.map((a, i) => i === 0 ? lg(a) : sh(a)).join(' ')); }
    out.push(SocialSet.SOLD_POST);
    return (D._asNotes = out.filter((t, i, a) => a.indexOf(t) === i)); };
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
  // the note in the paper box sized to its text (the Just Sold front's event box, the piece's one light moment), centered in it
  const noteBox = (T, nt, w) => { if(!nt) return null; const pv = r2(Math.max(8*T.f, nt.s*.62)), bh = nt.n*nt.s*1.42 + 2*pv;
    return {h: bh, n: nt.n, t: nt.t, wide: w, html: (x, y) => rect(x, y, w, bh, `background:${PAPER}`) + nt.html(x + (w - nt.w)/2, y + pv)}; };

  // ---------- the agent: the name in Red Hat Display 700 over the number, REALTOR(R) in tracked caps, the square headshot with the
  // accent notch, the one logo ----------
  // mode 'row': the headshot, the lines, the logo at the right end; 'stack': the headshot and the lines, the logo under them, flush
  // left with the column; o.noLogo: the image shows its one logo elsewhere (the wide Just Listed image: on the block).
  // The headshot (where the agent shows one) and REALTOR(R) are on every image; an arrangement that cannot hold them is not used.
  const logoTone = tone => tone.main ? ((window.AS.k || {}).onM && window.AS.k.onM !== '#ffffff' ? 'light' : 'dark') : 'light';
  const logoAt = (D, tone, x, y, lw, lh, al) => `<div class="abs ass-logo${al ? ' ' + al : ''}" style="left:${x}pt;top:${y}pt;width:${lw}pt;height:${lh}pt;color:${tone.on}">${OHL.logo(D, logoTone(tone), '')}</div>`;
  const agent = (D, T, w, k, mode, tone, o) => { o = o || {};
    const A = D.agent || {}, hsOn = OHL.cardMode(D) === 'headshot' && !!A.headshot, nar = A.nar || /realtor/i.test(A.designation || ''), gap = r2(9*T.f);
    const kk = Math.max(.75, Math.min(k, 1.35));
    // the lines in a measure cw: the name, the number, REALTOR(R) beside the number, else beside the name, else on its own line
    const lines = cw => { const ps = T.one(A.phone || '', F.phone, cw, T.FB*1.18*kk, T.FB), ns = T.one(A.name || '', F.name, cw, T.FB*1.5*kk, T.FB*1.1), ds = r2(Math.max(T.FS, T.FS*Math.min(kk, 1.15))); if(!ps || !ns) return null;
      const nW = T.tw(A.name || '', F.name(ns)), pW = T.tw(A.phone || '', F.phone(ps)), dW = nar ? T.tw('REALTOR®', F.caps(ds)) : 0; if(dW > cw) return null;
      const at = !nar ? '' : pW + ps*.7 + dW <= cw ? 'phone' : nW + ns*.5 + dW <= cw ? 'name' : 'own';
      const th = ns*1.2 + (at === 'own' ? ds*1.35 : 0) + ps*1.3, wide = Math.max(nW + (at === 'name' ? ns*.5 + dW : 0), pW + (at === 'phone' ? ps*.7 + dW : 0), at === 'own' ? dW : 0);
      return {th, wide, ns, html: (x, y) => { const py = y + ns*1.2 + (at === 'own' ? ds*1.35 : 0);
        return txt('agent.name', A.name || '', x, y, nW + 2, ns, 1.2, F.name, tone.on) + txt('agent.phone', A.phone || '', x, py, pW + 2, ps, 1.3, F.phone, tone.on)
          + (at === 'phone' ? txt('agent.desig', 'REALTOR®', x + pW + ps*.7, py + ps*1.3*.79 - ds*1.3*.79, dW + 2, ds, 1.3, F.caps, tone.key, {small: 1})
            : at === 'name' ? txt('agent.desig', 'REALTOR®', x + nW + ns*.5, y + ns*1.2*.79 - ds*1.3*.79, dW + 2, ds, 1.3, F.caps, tone.key, {small: 1})
            : at === 'own' ? txt('agent.desig', 'REALTOR®', x, y + ns*1.2, dW + 2, ds, 1.3, F.caps, tone.key, {small: 1}) : ''); }}; };
    const hs = (x, y, hw, hh) => `<div class="abs ass-hs" style="left:${x}pt;top:${y}pt;width:${hw}pt;height:${hh}pt"><img src="${esc(A.headshot)}" alt=""><i style="width:${r2(hw*.24)}pt;height:${r2(hw*.24)}pt"></i></div>`;
    let hsW0 = hsOn ? Math.round((T.FB*1.5*kk*1.2 + T.FB*1.18*kk*1.3)*.84) : 0, tx = hsOn ? hsW0 + gap : 0;
    if(hsOn && mode !== 'row' && !lines(w - tx)){ hsW0 = Math.round(hsW0*.8); tx = hsW0 + gap; }
    if(mode === 'row'){ const lmin = Math.max(34*T.f, w*.22), L = lines(w - tx - lmin - gap*1.5); if(!L) return null;
      const th = Math.max(L.th, hsOn ? hsW0*1.1 : 0), lw = Math.min(w - tx - L.wide - gap*1.5, th*3.5), lh = Math.min(th, Math.max(L.th*.92, lw/3.4));
      const rx = tx + L.wide + gap*1.3, rw = w - lw - gap*1.3 - rx;   // the hairline fills the row between the agent and the logo
      return {h: th, lw, wide: w, html: (x, y) => (hsOn ? hs(x, y, hsW0, th) : '') + L.html(x + tx, y + (th - L.th)/2) + (rw >= 18*T.f ? hair(x + rx, y + th/2, rw, tone.rule) : '') + logoAt(D, tone, x + w - lw, y + (th - lh)/2, lw, lh)}; }
    const L = lines(w - tx); if(!L) return null;
    const th = Math.max(L.th, hsOn ? hsW0*1.1 : 0);
    if(o.noLogo) return {h: th, wide: tx + L.wide, html: (x, y) => (hsOn ? hs(x, y, hsW0, th) : '') + L.html(x + tx, y + (th - L.th)/2)};
    // the logo under the lines, centered on them (never adrift of the agent)
    const lh = r2(Math.max(L.ns*1.35, T.FB*1.55)), gl = r2(6*T.f), mid = tx + L.wide/2, lw = Math.min(w, lh*3.6, 2*Math.min(mid, w - mid));
    return {h: th + gl + lh, wide: Math.max(tx + L.wide, mid + lw/2), html: (x, y) => (hsOn ? hs(x, y, hsW0, th) : '') + L.html(x + tx, y + (th - L.th)/2) + logoAt(D, tone, x + mid - lw/2, y + th + gl, lw, lh, 'c')};
  };

  // a column of blocks set from the top, the room left over opened evenly between them (never more than `open` at each)
  const flow = (blocks, x, y, room, open) => { blocks = blocks.filter(b => b && b[0]);
    const tot = blocks.reduce((s, [b, g]) => s + b.h + g, 0), e = Math.max(0, Math.min(open == null ? 1e9 : open, (room - tot)/(blocks.length + 1))); let yy = y + (room - tot - e*(blocks.length - 1))/2, h = '';
    blocks.forEach(([b, g], i) => { yy += g + (i ? e : 0); h += b.html(x, yy); yy += b.h; }); return h; };
  const total = blocks => blocks.filter(b => b && b[0]).reduce((s, [b, g]) => s + b.h + g, 0);
  // Just Listed: the writer's lines (the house's story and what is nearby): the sentences in order, the first always kept, that fill
  // maxN lines or fewer at width w, every line 80%+ and the last 90%+ of the measure (owner 11/8)
  const writeUp = (T, D, w, s0, maxN) => { T.wu = T.wu || {}; const key = [Math.round(w), s0, maxN].join('|'); if(key in T.wu) return T.wu[key];
    const shown = Ivory.facts(D.listing).concat(factList(D).map(x => x[1])), pool = SocialSet.sentences(D, shown).slice(0, 7), near = /\bmiles?\b/i; let best = null;
    for(let mask = 1; mask < (1 << pool.length); mask += 2){ const pk = pool.filter((_, i) => mask & (1 << i)); if(pk.length > 4) continue; const t = pk.join(' ');
      for(const m of [1, .96, .92, .88, .84]) for(const s of [s0, r2(s0*1.06), r2(s0*1.12), r2(s0*1.18)]){ const r = T.rows(t, F.body(s), w*m, s*1.42); if(r.n > maxN || r.n < 2) continue;
        if(r.last < .9*w*m || r.ws.slice(0, -1).some(x => x < .8*w*m)) continue;
        const sc = r.n*100 + (near.test(t) ? 80 : 0) + m*20 - (s - s0)*2 + t.length*.1; if(!best || sc > best.sc) best = {t, pk, n: r.n, s, w: w*m, sc}; } }
    if(best){ best.h = best.n*best.s*1.42 + best.s*.15;
      best.html = (x, y) => txt('writeup', best.t, x, y, best.w, best.s, 1.42, F.body, SOFT, {n: best.n}); }
    return (T.wu[key] = best); };

  const S = {};
  // ================= post, pin, story, square =================
  // The house across the head with the triangle on its corner and the block offset behind it (Just Listed: the main color, running
  // off the right edge; Just Sold: the paper on the main-color field). Under it the grid: JUST / LISTED or JUST / SOLD stacked in
  // the narrow column; in the wide one the street, the place, and the facts on their icons (Just Listed) or the question (Just
  // Sold). Then the writer's lines and the highlights on their squares (Just Listed) or the agent's note in the paper box (Just
  // Sold). The foot: the band of the main color with the agent and the logo in white (Just Listed), the white hairline and the
  // same row (Just Sold). A story's foot is a row of rooms (no words in the top and bottom 250 px).
  const tall = (D, L, W, H, shape) => {
    const T = kit(D, shape), {f, FE, FB, FS} = T, X = heroKit(D, f), Li = D.listing, sold = D.piece.moment === 'js', story = shape === 'story', tone = sold ? TM : TP;
    const m = r2(13*f), x0 = m, g = r2(8*f), gv = r2(14*f), off = r2(8*f), tri = r2(22*f), w = W - 2*m, pw = w - off;
    const BOT = story ? H - Math.max(96, r2(100*f)) : H, tags = sold ? [] : tagList(D), P = sold ? [] : factList(D);
    const same = (a, c) => window.SW && SW.sameFact ? SW.sameFact(a, c) : false;
    const build = (k, o) => {
      const ag = agent(D, T, w, k, 'row', TM); if(!ag) return null;
      const bp = r2(9*f*Math.min(Math.max(k, .8), 1.25)), bandH = ag.h + bp + (story ? r2(6*f) : sold ? m : bp);
      const wb = wordBlock(T, sold ? 'Sold' : 'Listed', w*(o.wk || .5), FE*3.5*k, FE*1.5, tone); if(!wb) return null;
      const cw = w - wb.w - gv, ad = addr(T, Li, cw, sold ? Math.min(wb.ss*.8, FE*2.4*Math.min(k, 1.5)) : Math.min(wb.ss*.62, FE*1.6*Math.min(k, 1.5)), tone); if(!ad) return null;
      let col, wu = null, bul = null, nb = null, wide = ad.wide;
      if(!sold){
        let fr = null, fb = null; const nMin = Math.min(P.length, 4), lim = wb.h*(o.lf || 1.08) - ad.h - g*.7;
        for(const kr of [2, 1.7, 1.45, 1.2, 1, .8, .6]){ if((kr > k*1.25 && kr > 1) || T.FB*1.3*kr > wb.ss*.5) continue;
          for(const cols of [2, 1]) for(let n = Math.min(P.length, cols > 1 ? 6 : 5); n >= nMin && !fr; n--){ if(cols > 1 && n % 2) continue; const c = factRows(T, P.slice(0, n), cw, kr, cols, tone); if(!c || c.h > lim) continue;
            if(cols > 1 || c.wide >= cw*.55) fr = c; else { fb = fb || c; break; } }
          if(fr) break; }
        fr = fr || fb; if(!fr) return null;
        col = [[ad, 0], [fr, g*.7]]; wide = Math.max(wide, fr.wide);
        if(o.wl){ wu = writeUp(T, D, w, r2(Math.max(FB, FB*1.03*Math.min(k, 1.3))), o.wl); if(!wu) return null; }
        if(o.bul){ const tg = wu ? tags.filter(t => !wu.pk.some(x => same(t, x))) : tags, b3 = bullets(T, tg, w, k, o.bul, 3, tone), b2 = bullets(T, tg, w, k, o.bul, 2, tone); bul = b3 && (!b2 || b3.gap <= b2.gap) ? b3 : b2; bul = bul || bullets(T, tg, w, k, Math.min(4, o.bul*2), 1, tone); if(!bul) return null; }
      } else {
        const q = askLine(T, cw, Math.min(FB*3.2*Math.min(k, 1.5), ad.s*1.05)) || ask2(T, cw, FB*1.6); if(!q) return null;
        col = [[ad, 0], [q, g*.9]]; wide = Math.max(wide, q.wide);
        const kn = Math.min(k, 1.5), nt = pickNote(T, D, w - 2*r2(12*f), r2(Math.max(FB*(story || shape === 'pin' ? 1.25 : 1), FB*1.02*kn)), o.nl); nb = noteBox(T, nt, w); if(!nb || (nb.n < 2 && o.nl > 1)) return null;
      }
      const colH = total(col), pairH = Math.max(wb.h, colH);
      const textH = g*1.5 + pairH + (wu ? g*1.3 + wu.h : 0) + (bul ? g*1.2 + bul.h : 0) + (nb ? g*1.3 + nb.h : 0) + g*1.5;
      return {wb, cw, col, colH, leftH: wb.h, pairH, wu, bul, nb, textH, slack: Math.max(0, cw - wide), size: wb.ss, ag, bp, bandH, room: BOT - m - off - textH - bandH};
    };
    const opts = sold ? [4, 3, 2, 1].map(nl => ({nl}))
      : shape === 'square' ? [{wl: 2, bul: 0}, {wl: 0, bul: 1}, {wl: 0, bul: 2}, {wl: 0, bul: 0}] : shape === 'post' ? [{wl: 3, bul: 1}, {wl: 3, bul: 0}, {wl: 2, bul: 1}, {wl: 2, bul: 0}, {wl: 0, bul: 3}, {wl: 0, bul: 2}] : [{wl: 3, bul: 2}, {wl: 3, bul: 1}, {wl: 2, bul: 1}, {wl: 3, bul: 0}, {wl: 2, bul: 0}, {wl: 2, bul: 3}, {wl: 0, bul: 3}, {wl: 0, bul: 2}];
    const KMAX = 2.4, KMIN = .7, need = Math.min(X.nat(pw), X.min(pw) + (story ? 1 : .6)*(X.nat(pw) - X.min(pw)));
    const capH = Math.ceil(X.nat(pw)*1.05);   // the house photo whole: never cropped in from the sides
    let pick = null;
    for(const o0 of opts) for(const lf of (sold ? [1] : [1.08, 1.4])) for(const wk of (sold ? [.5, .44, .38, .32, .26] : [.62, .56, .5, .44, .38])){ const o = Object.assign({wk, lf}, o0);
      for(let k = KMAX; k >= KMIN - .001; k -= .1){ const B = build(k, o); if(!B || B.room < (k < KMIN + .05 ? X.min(pw) : need)) continue;
        const sc = Math.min(k, 1.5)*.6 + (o.bul || 0)*.25 + (o.wl || 0)*.35 + (o.nl || 0)*.3 + B.size/FE*.45 - Math.abs(B.colH - B.leftH)/B.pairH*.5 - B.slack/w*(sold ? 7 : 2) - Math.max(0, B.room - capH)/H*8;
        if(!pick || sc > pick.sc) pick = {o, k, sc}; break; } }
    // nothing leaves the house its room at these sizes: the smallest type, the fewest lines, and the photo takes what is left
    if(!pick) for(const o of (sold ? [{nl: 2, wk: .38, lf: 1}, {nl: 1, wk: .38, lf: 1}, {nl: 2, wk: .3, lf: 1}, {nl: 1, wk: .3, lf: 1}] : [{wl: 0, bul: 0, wk: .5, lf: 1.4}, {wl: 0, bul: 0, wk: .44, lf: 1.8}, {wl: 0, bul: 0, wk: .36, lf: 2.2}])){ const B = build(KMIN, o); if(B){ pick = {o, k: KMIN}; break; } }
    if(!pick){ T.done(); return CSS; }
    const B = build(pick.k, pick.o);
    // the photo: as tall as the room allows while the house stands whole; a room too short for it narrows the house and sets a room beside it
    let room = B.room, pwF = pw, ph;
    if(room < X.min(pw)){ pwF = Math.floor(pw*room/X.min(pw)); ph = X.tallest(pwF, room) || room; }
    else ph = X.tallest(pw, Math.min(room, capH)) || Math.min(room, X.nat(pw));
    const spare = Math.max(0, room - ph), e = spare/(2.5 + (B.wu ? 1 : 0) + (B.bul ? 1 : 0) + (B.nb ? 1 : 0));   // the room the photo leaves, opened evenly at every gap
    let h = CSS + (sold ? rect(0, 0, W, H, `background:${MAIN}`) : ''), y = m + e*.5;
    const so = {off, tri, color: sold ? PAPER : MAIN, block: sold ? null : [x0 + off, y + off, W - x0 - off, ph]};
    h += pwF < pw ? X.pair(x0, y, pw, pwF, ph, so) : X.house(x0, y, pw, ph, so);
    y += ph + off + g*1.5 + e;
    h += B.wb.html(x0, y + (B.pairH - B.leftH)/2) + flow(B.col, x0 + B.wb.w + gv, y, B.pairH, g);
    y += B.pairH;
    if(B.wu){ y += g*1.3 + e; h += B.wu.html(x0, y); y += B.wu.h; }
    if(B.bul){ y += g*1.2 + e; h += B.bul.html(x0, y); y += B.bul.h; }
    if(B.nb){ y += g*1.3 + e; h += B.nb.html(x0, y); y += B.nb.h; }
    const by = BOT - B.bandH;
    h += (sold ? hair(x0, by, w, TM.rule) : rect(0, by, W, H - by, `background:${MAIN}`)) + B.ag.html(x0, by + B.bp);
    if(story) h += X.strip(x0, BOT + r2(4*f), w, H - BOT - r2(4*f) - m, 3);
    T.done();
    return h;
  };

  // ================= wide (X) and Google Business Profile: the postcard fronts =================
  // Just Listed: the narrow column on the paper at the left (JUST / LISTED stacked, the place, the facts on their icons, the
  // highlights where there is room, a hairline, the agent), the house in the wide column with the triangle on its corner; its block
  // runs off the right edge and the foot and carries the street in white and the white logo. Just Sold: the main color as the
  // field, the house at the left on its paper block with the street under it; in the column JUST / SOLD stacked in white, the
  // question in the accent, the note in the paper box, a white hairline, the agent and the logo (across the foot on the wide image).
  const card = (D, L, W, H, shape) => {
    const T = kit(D, shape), {f, FE, FB, FS} = T, X = heroKit(D, f), Li = D.listing, sold = D.piece.moment === 'js', tone = sold ? TM : TP;
    const pad = r2(Math.min(15*f, W*(shape === 'wide' ? .032 : .042))), pv = r2(Math.min(14*f, H*(shape === 'wide' ? .045 : .05))), g = r2(Math.min(8*f, H*.03)), gC = r2(Math.min(16*f, W*.035)), off = r2(7*f), tri = r2(18*f), ip = r2(8*f);
    const P = sold ? [] : factList(D), tags = sold ? [] : tagList(D);
    // the wide Just Sold image: the agent and the logo run across the foot. The wide Just Listed image is the Just Listed postcard
    // front itself: the street moves into the column and the agent and the logo sit on the block under the house
    const agB = sold && shape === 'wide' ? agent(D, T, W - 2*pad, .76, 'row', TM) : null, inCol = !sold && shape === 'wide', bp = r2(5*f), bandH = agB ? agB.h + bp + r2(8*f) : 0;
    const room = agB ? H - bandH - pv - g : H - 2*pv, roomP = sold ? room : H - pv, hole = .0295*W*H, rule = cw => ({h: 1, html: (x, y) => hair(x, y, cw, tone.rule)});
    const search = strict => { let pick = null; const take = c => { if(!pick || c.sc > pick.sc) pick = c; };
      for(let fr = .66; fr >= (inCol ? .3 : sold && !agB ? .34 : strict ? .46 : .4); fr -= (shape === 'wide' ? .01 : .02)){
        const pz = Math.round(W*fr), pw = pz - off, cw = W - 2*pad - gC - pz; if(cw < 70*f) continue;
        const px = sold ? pad : pad + cw + gC, cx = sold ? pad + pz + gC : pad;
        const rowX = sold ? px : px + off + ip, rowW = sold ? pw : W - pad - rowX;
        for(const ap of (sold && !agB ? [1, 0] : [0])){
        const agP = ap ? agent(D, T, pw, 1, 'row', TM) : null; if(ap && !agP) continue;
        // the street under the house: large where the photo keeps its height, at the reading floor where the house needs the room
        let stU = null, capFix = 0, PH = 0, rowH = 0, agU = null;
        if(inCol){ stU = none; for(const ka of [1.2, 1, .8]){ agU = agent(D, T, rowW, ka, 'stack', TM); if(!agU) continue; rowH = agU.h; capFix = g*1.4 + rowH + g*1.4; PH = X.tallest(pw, Math.min(roomP - capFix, pw/1.04)); if(PH) break; } }
        else for(const sm of [1.6, 1.3, 1]){ stU = street(T, Li, sold ? rowW : rowW*.68, FE*sm, TM); if(!stU) break;
          rowH = sold ? stU.h : Math.max(stU.h, r2(FB*2.3));
          capFix = sold ? off + g*1.3 + rowH + (agP ? g*2.2 + 1 + agP.h : 0) : g*1.4 + rowH + g*1.4;
          PH = X.tallest(pw, Math.min(roomP - capFix, pw/1.04)); if(PH) break; }   // never a slice: no taller than its width
        if(!stU || !PH) continue;
        // room left under the street: a row of rooms
        let stripH = 0; if(!inCol){ const sl = roomP - PH - capFix - g; if(sl >= Math.max(22, H*.065)){ stripH = Math.min(sl, pw*.3); capFix += g + stripH; } }
        const slackU = roomP - PH - capFix, area = pw*PH/(W*H);
        const c0 = Math.min(6, H*.2/FE);
        for(const cap of [c0, c0*.84, c0*.7, c0*.56, 0]){
          const wb = cap ? wordBlock(T, sold ? 'Sold' : 'Listed', cw, FE*cap, FE*1.5, tone) : wordLine(T, sold ? 'Sold' : 'Listed', cw, FE*2.6, FE, tone); if(!wb || (cap && cap < c0 && wb.ss < FE*cap - .6)) continue;
          const jw = cap ? T.tw('Just', F.word(wb.ss)) : wb.w;
          const pen = (cap || inCol ? 0 : 70) + ((cw + gC - jw)*wb.ss*1.0 > hole || (cw + gC - wb.w)*(wb.h + 12*f) > hole ? 200 : 0) + Math.max(0, cw - wb.w - 10*f)*3;
          for(const k of [1.35, 1.15, 1, .8]) for(const am of (sold ? ['stack', 'row'] : ['stack'])) for(const ru of [1, 0]){
            if((agB || agP || inCol) && (am !== 'stack' || ru)) continue;
            const ag = agB || agP || inCol ? none : agent(D, T, cw, k, am, tone, {noLogo: !sold}); if(!ag) continue;
            const foot = agB || agP || inCol ? [] : ru ? [[rule(cw), g*1.1], [ag, g*1.1]] : [[ag, g*1.05]];
            let best = null;
            if(!sold){
              const pl = inCol ? addr(T, Li, cw, Math.min(FE*1.5, wb.ss*.9), tone) : place(T, Li, cw, r2(Math.max(FS, FS*Math.min(k, 1.3))), tone); if(!pl) continue;
              for(const nb of (inCol ? [0] : [3, 2, 0])){ if(best) break;
                for(const PP of [P, factShort(P)]) for(const cols of [1]) for(let n = Math.min(P.length, cols > 1 ? 4 : 5); n >= Math.min(P.length, 3) && !best; n--) for(const kr of [1.6, 1.45, 1.3, 1.1, .9, .77]){ if(T.FB*1.3*kr > Math.max(wb.ss*.7, T.FB*1.01) || (cols > 1 && n % 2)) continue;
                  let fc = factRows(T, PP.slice(0, n), cw, kr, cols, tone); if(!fc) continue;
                  // the wide image's column is as wide as its street: a room stands beside the facts on its own small block (never paper)
                  if(inCol){ const o2 = r2(4*f), hw = cw - fc.wide - r2(14*f), side = hw >= 34*f ? X.side() : null, f0 = fc;
                    if(side) fc = {h: f0.h, n: f0.n, wide: cw, html: (x, y) => f0.html(x, y) + sig(D, side, x + cw - hw, y + f0.fs*.2, hw - o2, f0.h - f0.fs*.4 - o2, {off: o2})}; }
                  const bl = nb ? bullets(T, tags, cw, Math.min(k, kr), nb, 1, tone) : null; if(nb && (!bl || bl.n < nb)) continue;
                  const blocks = [[wb, 0], [pl, g*.9], [fc, g*.9]].concat(bl ? [[bl, g*.5]] : []).concat(foot), tot = total(blocks); if(tot > room) continue;
                  best = {blocks, tot, sc: 40 + n*30 + nb*14 + kr*20 - Math.min(45, Math.max(0, cw - fc.wide - 16*f)) - ((cw + gC - Math.max(fc.wide, bl ? bl.wide : 0))*(fc.h + (bl ? bl.h : 0)) > hole ? 200 : 0)}; break; } }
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
            take({k, stU, agU, rowH, rowX, rowW, stripH, agP, wb, blocks: best.blocks, left, px, pw, PH, cx, cw, slackU, capFix,
              sc: best.sc + k*25 + wb.ss/FE*14 + area*420 - left*3 - slackU*3 - pen - (am === 'row' ? 0 : 8) - (ru ? 0 : 5)});
          }
        }
        }
      }
      return pick; };
    const pick = search(true) || search(false);
    if(!pick){ T.done(); return null; }
    let h = CSS + (sold ? rect(0, 0, W, H, `background:${MAIN}`) : '');
    const p = pick;
    if(!sold){
      // the block runs off the right edge and the foot; the street and the logo sit centered in what shows under the house
      h += X.house(p.px, pv, p.pw, p.PH, {off, tri, block: [p.px + off, pv + off, W - p.px - off, H - pv - off]}) + flow(p.blocks, p.cx, pv, room, g*.9);
      const zone = H - pv - p.PH, inner = p.rowH + (p.stripH ? g + p.stripH : 0), yr = pv + p.PH + (zone - inner)/2;
      if(inCol) h += p.agU.html(p.rowX + Math.max(0, (p.rowW - p.agU.wide)/2), yr);
      else { const lx = p.rowX + p.stU.w + r2(14*f), lh = Math.min(p.rowH*1.5, zone - 2*g), lw = Math.min(W - pad - lx, lh*4.2);
        h += p.stU.html(p.rowX, yr + (p.rowH - p.stU.h)/2) + logoAt(D, TM, W - pad - lw, yr + (p.rowH - lh)/2, lw, lh); }
      if(p.stripH) h += X.strip(p.rowX, yr + p.rowH + g, p.rowW, p.stripH, 3);
    } else {
      const y0 = pv + Math.max(0, p.slackU)/2, yu = y0 + p.PH + off + g*1.3;
      h += X.house(p.px, y0, p.pw, p.PH, {off, tri, color: PAPER}) + flow(p.blocks, p.cx, pv, room, g*.9);
      h += p.stU.html(p.px, yu);
      { const pl = place(T, Li, p.pw - p.stU.w - r2(16*f), FS, TM); if(pl) h += pl.html(p.px + p.pw - pl.w, yu + p.stU.h*.8 - FS*1.3*.8); }
      if(p.agP) h += hair(p.px, yu + p.rowH + g*1.1, p.pw, TM.rule) + p.agP.html(p.px, yu + p.rowH + g*2.2 + 1);
      if(p.stripH) h += X.strip(p.px, yu + p.rowH + (p.agP ? g*2.2 + 1 + p.agP.h : 0) + g, p.pw, p.stripH, 3);
      if(agB) h += hair(pad, H - bandH, W - 2*pad, TM.rule) + agB.html(pad, H - bandH + bp);
    }
    T.done();
    return h;
  };
  S.portrait = (D, L, W, H, shape) => tall(D, L, W, H, shape);
  S.landscape = (D, L, W, H, shape) => card(D, L, W, H, shape) || tall(D, L, W, H, shape);

  // ================= carousel photo slides: the cover's stepped shape. The room with the triangle on its corner, the block behind
  // it running off the right edge and down into the band across the foot; JUST LISTED / JUST SOLD and the street on the band in white
  S.slide = (D, L, W, H) => {
    const T = kit(D, 'slide'), {f, FE} = T, m = r2(13*f), g = r2(8*f), gv = r2(14*f), off = r2(9*f), tri = r2(22*f), w = W - 2*m, sold = D.piece.moment === 'js', Li = D.listing;
    let wl = null, st = null;
    for(let z = FE*2.2; z >= FE - .01 && !st; z -= 1){ wl = wordLine(T, sold ? 'Sold' : 'Listed', w*.56, z, FE, TM); if(!wl) break; st = street(T, Li, w - wl.w - gv, Math.max(FE, wl.ss*.8), TM); }
    let inner, draw;
    if(wl && st){ inner = Math.max(wl.h, st.h); draw = y => wl.html(m, y + (inner - wl.h)/2) + st.html(m + w - st.w, y + (inner - st.h)/2); }
    else { wl = wordLine(T, sold ? 'Sold' : 'Listed', w, FE*2, FE, TM); st = street(T, Li, w, FE*1.3, TM) || none; inner = wl.h + g + st.h; draw = y => wl.html(m, y) + st.html(m, y + wl.h + g); }
    const bpv = r2(g*1.9), bandH = inner + 2*bpv, by = H - bandH, ph = by - off - m;
    const h = CSS + rect(0, by, W, bandH, `background:${MAIN}`) + sig(D, D.piece.photo, m, m, w - off, ph, {off, tri, block: [m + off, m + off, W - m - off, by - m - off + 1]}) + draw(by + bpv);
    T.done();
    return h;
  };
  window.ASSocial = S;
})();

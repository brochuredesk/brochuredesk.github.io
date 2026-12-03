/* templates/civic-diagonal/cd-social.js: Civic Diagonal's own Just Listed and Just Sold social images (owner 11/18/2026: every
   follow-on piece matches its set's main pieces; owner 12/1/2026: build the missing socials in each set's design language). Plugs
   into templates/_shared/socialset.js (fonts, data, the checks) and replaces its three layouts for this set only; nothing shared
   changes.

   Read off the approved Civic Diagonal pieces (postcard.html, flyer.html, foldover.html / cd-fo.js, cd-tokens.css, cd-marks.css):
     - the white page; the kit's DARK as one slab anchored to an edge, one of its edges on the set's slant (CD.S = 0.15, rising to
       the right; every cut on an image is parallel to it); the white channel beside that edge and the house on its other side,
       cut on the same slant (the Just Listed and Just Sold postcard fronts, the flyer front, the fold-over cover)
     - the one display word in Jost Light caps spread to its measure (.cd-wide: JUST LISTED / JUST SOLD on the postcard fronts),
       white on the slab; on a wide image's white field JUST over LISTED, both spread to one measure (the Just Listed front)
     - the street in tracked Jost 500 caps (.cd-addr) and the place in tracked 600 caps (.cd-place): on the slab the street white
       and the place gold on Just Listed (the Just Listed front's welcome block); the street gold on Just Sold (the Just Sold front)
     - the kit's gold only on the slab; on the paper the type is the kit's dark, labels and the number in the main color
     - the facts with P45's line icons in the main color beside the fact in Jost 500 (.cd-fact, CD.factSix, CD.icon)
     - the highlights behind a short main-color rule (.cd-mk, the Just Listed front's list)
     - Just Sold: the slab across the head with JUST SOLD and the street; "Thinking about selling?" in main-color caps; the agent's
       note in the sign-in sheet's tinted panel under its dark rule (.cd-wb), centered in it (the Just Sold front)
     - the agent in the sign-in sheet's tinted row under the dark rule along the foot: the name in Jost 600, the number in the
       main color, REALTOR(R) in tracked caps, the headshot square-cornered where the agent shows one, the one logo
     - a story's foot and the stair of lines on the slab follow the slant: the photos under a story are split by a white gap and
       cut on the same line (P45's pair of photos), and each line on the slab starts where the slant leaves it room
   Rules carried: no price, no broker address, no beds/baths/square feet on Just Sold and a seller note on every Just Sold image, the
   whole house in every frame (every cut is tested with OHL.polyFits; where a house would be cut the line turns flatter, as
   CD.slashFix does on the print pieces), the slant never nearer than its clearance to any line of type, every note and write-up
   line 80%+ and the last 90%+ of its measure, text at the phone floors of templates/_shared/readsize.js, the street never
   shortened. */
(function(){
  const K = .375, SHOWN = {wide: 330, gbp: 360}, r2 = v => Math.round(v*2)/2, esc = s => Ivory.esc(s);
  const JO = "'Jost'", S0 = (window.CD && CD.S) || .15, SLOPES = [S0, S0*.75, S0*.5, S0*.25, 0];
  const DARK = 'var(--cd-dark)', OND = 'var(--cd-on-dark)', GOLD = 'var(--cd-gold-dark)', SOFTD = 'var(--cd-soft-dark)', INK = 'var(--cd-on)', MAIN = 'var(--cd-accent)', SOFT = 'var(--cd-soft)', TINT = 'var(--cd-tint)', RULE = 'var(--cd-rule)';
  const Q = 'Thinking about selling?';
  const F = {
    wide: ls => s => `font:300 ${s}pt ${JO};text-transform:uppercase;letter-spacing:${ls.toFixed(2)}pt`,
    addr: s => `font:500 ${s}pt ${JO};text-transform:uppercase;letter-spacing:${(s*.09).toFixed(2)}pt`,
    addr2: s => `font:500 ${s}pt ${JO};text-transform:uppercase;letter-spacing:${(s*.03).toFixed(2)}pt`,
    strt: s => `font:600 ${s}pt ${JO}`,
    eye: tr => s => `font:600 ${s}pt ${JO};text-transform:uppercase;letter-spacing:${(s*tr).toFixed(2)}pt`,
    caps: s => `font:600 ${s}pt ${JO};text-transform:uppercase;letter-spacing:${(s*.16).toFixed(2)}pt`,
    fact: s => `font:500 ${s}pt ${JO}`,
    body: s => `font:400 ${s}pt ${JO}`,
    name: s => `font:600 ${s}pt ${JO}`,
    phone: s => `font:600 ${s}pt ${JO};letter-spacing:${(s*.04).toFixed(2)}pt`,
  };
  const CSS = `<style>
    .ss .cds-logo .logo{width:100%;height:100%;display:flex;align-items:center;justify-content:flex-end}
    .ss .cds-logo.c .logo{justify-content:center}
    .ss .cds-logo img{max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;display:block}
    .ss .cds-logo .text{font:600 12pt/1.15 ${JO};text-align:right;color:inherit}
    .ss .cds-hs{position:absolute;overflow:hidden}.ss .cds-hs img{width:100%;height:100%;object-fit:cover;object-position:center 22%;display:block}
    .ss .cds-w{position:absolute;white-space:nowrap}
    .ss .cds-fact{position:absolute;white-space:nowrap;overflow:hidden;display:flex;align-items:center}
    .ss .cds-fact .ic{flex:none;display:block;color:${MAIN}}
    .ss .cds-bul{position:absolute;white-space:nowrap;overflow:hidden;display:flex;align-items:center}
    .ss .cds-bul i{background:${MAIN};flex:none;display:block}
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
  // Jost Light capitals, measured on the page: the cap height and where the baseline falls in a line box as tall as the type (em)
  let MET = null;
  const met = () => { if(MET) return MET; const c = document.createElement('canvas').getContext('2d'); c.font = `300 200px ${JO}`;
    const p = document.createElement('div'); p.style.cssText = `position:absolute;left:-9999px;top:0;font:300 200px ${JO};line-height:200px;white-space:nowrap`;
    p.innerHTML = 'H<span style="display:inline-block;width:0;height:0"></span>'; document.body.appendChild(p);
    const base = (p.lastChild.getBoundingClientRect().bottom - p.getBoundingClientRect().top)/200; p.remove();
    MET = {cap: c.measureText('H').actualBoundingBoxAscent/200, base}; return MET; };
  const rect = (x, y, w, h, css) => `<div class="abs" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt;${css}"></div>`;
  const hair = (x, y, w) => rect(x, y, w, 1, `background:${RULE}`);
  const txt = (slot, t, x, y, w, s, lhK, face, color, o) => { o = o || {}; const n = o.n || 1;
    return `<div class="abs ${n > 1 ? 'wr' : 'nw'}" data-slot="${slot}" data-lines="${n}"${o.small ? ' data-small="1"' : ''} style="left:${x}pt;top:${y}pt;width:${w}pt;height:${n*s*lhK + (n > 1 ? s*.15 : 0)}pt;${face(s)};line-height:${s*lhK}pt;color:${color};text-align:${o.align || 'left'};${o.css || ''}">${o.html || esc(t)}</div>`; };
  const none = {h: 0, html: () => ''};
  // a flat field between four corners (pt): the slab with its slanted edge
  const quad = (pts, color) => { const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x = Math.min(...xs), y = Math.min(...ys), w = Math.max(...xs) - x, h = Math.max(...ys) - y;
    return rect(x, y, w, h, `background:${color};clip-path:polygon(${pts.map(p => `${(p[0] - x).toFixed(2)}pt ${(p[1] - y).toFixed(2)}pt`).join(',')})`); };

  // ---------- the house and the cuts ----------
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
    // the frame w x h cut on the slant: edge 'top' (the line falls `rise` pt from the frame's top right to its left edge) or 'foot'
    // (the line rises `rise` pt from the frame's bottom left to its right edge)
    X.poly = (edge, h, rise) => edge === 'top' ? [[0, rise/h], [1, 0], [1, 1], [0, 1]] : [[0, 0], [1, 0], [1, 1 - rise/h], [0, 1]];
    X.fits = (pid, w, h, edge, rise) => { if(pid !== id) return !Ivory.fullHouse(D, pid) || OHL.polyFits(D, pid, w, h, X.poly(edge, h, rise), .012);
      if(!full) return true; if(rise < .5 || !hb) return rise < .5 && X.whole(w, h);
      X.focus(w, h); return h >= w/pAR*.755 - .5 && OHL.polyFits(D, id, w, h, X.poly(edge, h, rise), .012); };
    // the tallest frame w wide, at most hMax, whose cut keeps the house whole (0: none)
    X.tallest = (w, hMax, edge, rise) => { for(let h = Math.min(hMax, X.max(w) + rise); h >= Math.min(X.min(w), w/pAR*.755) - 2; h -= 2) if(X.fits(id, w, h, edge, rise)) return h; return 0; };
    X.cut = (pid, x, y, w, h, edge, rise) => { if(pid === id) X.focus(w, h); const st = `left:0;top:0;width:${w}pt;height:${h}pt`;
      return `<div class="abs" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt">${rise >= .5 ? OHL.maskedPhoto(D, pid, st, X.poly(edge, h, rise)) : OHL.photo(D, pid, st)}</div>`; };
    X.side = () => (window.OHEmail ? OHEmail.support(D, id, 1) : OHL.photos(D).filter(p => p !== id && !Ivory.fullHouse(D, p)))[0] || null;
    // P45's pair of photos under a story: split by a white gap, their tops cut on the one line across the image
    X.pair = (x, y, w, h, rise, gap) => { const all = window.OHEmail ? OHEmail.support(D, id, 8) : OHL.photos(D).filter(p => p !== id && !Ivory.fullHouse(D, p)), root = p => String((D.photos[p] || {}).tags || p).split(',')[0].trim().toLowerCase().replace(/[\s\d]+$/, '').replace(/b$/, ''), ids = [];
      all.forEach(p => { if(ids.length < 2 && !Ivory.fullHouse(D, p) && !ids.some(q => root(q) === root(p))) ids.push(p); }); if(!ids.length || h < 30) return '';
      const cw = (w - (ids.length - 1)*gap)/ids.length;
      return ids.map((p, i) => { const x0 = i*(cw + gap), poly = [[0, (1 - x0/w)*rise/h], [1, (1 - (x0 + cw)/w)*rise/h], [1, 1], [0, 1]];
        return `<div class="abs" style="left:${x + x0}pt;top:${y}pt;width:${cw}pt;height:${h}pt">${rise >= .5 ? OHL.maskedPhoto(D, p, `left:0;top:0;width:${cw}pt;height:${h}pt`, poly) : OHL.photo(D, p, `left:0;top:0;width:${cw}pt;height:${h}pt`)}</div>`; }).join(''); };
    return X;
  };

  // ---------- words ----------
  // the display word: Jost Light caps, its letters spread to the measure w (never more than `cap` em between letters); set by its
  // ink, the top of the capitals at y
  const wide = (T, t, w, max, min, o) => { o = o || {}; const n = [...t].length, m = met();
    for(let s = Math.max(max, min); s >= min - .01; s -= .5){ const w0 = T.tw(t, F.wide(0)(s)); if(w0 + (n - 1)*s*.05 > w) continue;
      const ls = Math.min((w - w0)/(n - 1), s*(o.cap || 1.2)), ink = w0 + ls*(n - 1);
      return {s, ls, h: m.cap*s, w: ink, html: (x, y, color, slot) => `<div class="cds-w" data-slot="${slot || 'moment'}" data-lines="1" style="left:${x}pt;top:${y - (m.base - m.cap)*s}pt;width:${ink + 2}pt;height:${s}pt;${F.wide(ls)(s)};line-height:${s}pt;color:${color}"><span style="margin-right:${(-ls).toFixed(2)}pt">${esc(t)}</span></div>`}; }
    return null; };
  // JUST over LISTED / SOLD, both spread to one measure (the Just Listed front's display word on the white field)
  const wordStack = (T, b, w, max, min, color) => { const lo = wide(T, b, w, max, min); if(!lo) return null; const up = wide(T, 'Just', w, lo.s, lo.s, {cap: 1.2}); if(!up) return null;
    const step = lo.h + lo.s*.3;
    return {s: lo.s, h: step + lo.h, w: lo.w, html: (x, y) => up.html(x, y, color, 'moment') + lo.html(x, y + step, color, 'moment.1')}; };
  // the street, never shortened and never split: one line in tracked 500 caps, down to the floor size
  // (.cd-addr); a measure that cannot hold the caps at the floor takes them closer set, then the flyer's mixed-case 600 (.cd-street)
  const street = (T, Li, w, max) => { const t = Li.address;
    for(const [face, tr] of [[F.addr, .09], [F.addr2, .03], [F.strt, 0]]){ const s = T.one(t, face, w + T.FE*tr, Math.max(max, T.FE), T.FE); if(!s) continue; const tw = T.tw(t, face(s)) - s*tr;
      return {s, w: tw, h: s*1.2, html: (x, y, color) => txt('address', t, x, y, tw + s*.2, s, 1.2, face, color || INK, {html: `<span>${esc(t)}</span>`})}; }
    return null; };
  // the city line with its zip in tracked 600 caps
  const place = (T, Li, w, k) => { const t = OHL.place(Li);
    for(const tr of [.22, .16, .1, .06]){ const s = T.one(t, F.eye(tr), w, T.FS*1.08*Math.min(Math.max(k, 1), 1.3), T.FS); if(!s) continue; const tw = T.tw(t, F.eye(tr)(s)) - s*tr;
      return {h: s*1.3, w: tw, html: (x, y, color) => txt('place', t, x, y, tw + s*.4, s, 1.3, F.eye(tr), color || MAIN, {small: 1})}; }
    return null; };
  // lines on a slab that hangs from the top, its foot on the slant (lower at the left): set from padT down, flush left at x0; the
  // slab is as deep at its left edge (yl) as the lines need to keep `clr` over the line at their right ends
  const over = (lines, x0, S, padT, clr) => { let y = padT, yl = 0; const ys = [];
    lines.forEach(([b, gp]) => { y += gp; ys.push(y); y += b.h; yl = Math.max(yl, y + clr + S*(x0 + b.w)); });
    return {ys, yl}; };
  // lines on a slab under the slant (its top lower at the left): flush right at x1, each line starting where the slant leaves it
  // `clr`; heights from the slab's top left corner
  const under = (lines, x1, S, clr, padB) => { let y = -1e9; const ys = [];
    lines.forEach(([b, gp]) => { y = Math.max(y + gp, clr - S*(x1 - b.w)); ys.push(y); y += b.h; });
    return {ys, bottom: y + padB}; };
  // the facts as P45 sets them: a line icon in the main color beside the fact in Jost 500; columns spread to the measure
  const colX = (cws, w, lim) => { const n = cws.length, sum = cws.reduce((p, q) => p + q, 0), gap = n > 1 ? (w - sum)/(n - 1) : 0;
    if(n < 2) return [0];
    if(gap <= lim) return cws.map((_, j) => cws.slice(0, j).reduce((p, q) => p + q + gap, 0));
    const e = (w - sum)/n; return cws.map((_, j) => e/2 + cws.slice(0, j).reduce((p, q) => p + q + e, 0)); };
  const facts = D => CD.factSix(D.listing).map(([ic, t]) => [ic, ic === 'bed' ? t.replace('bedroom', 'bed') : ic === 'area' ? t.replace(' square feet', ' sq ft') : ic === 'cal' ? t.replace('Built in', 'Built') : t]);
  const factGrid = (T, list, w, k, cols, hairs) => { if(!list.length) return null; const g = r2(12*T.f);
    for(let fs = r2(Math.max(T.FB, T.FB*1.15*Math.min(k, 1.6))); fs >= T.FB - .01; fs -= .5){ const ic = r2(fs*1.35), gp = fs*.5, iw = t => ic + gp + T.tw(t, F.fact(fs)) + 1;
      const cws = [...Array(cols)].map((_, j) => Math.max(0, ...list.filter((_, i) => i % cols === j).map(([, t]) => iw(t)))), sum = cws.reduce((p, q) => p + q, 0);
      if(sum + (cols - 1)*g > w) continue;
      const xs = colX(cws, w, 40*T.f), rh = fs*(hairs ? 1.9 : 1.7), nr = Math.ceil(list.length/cols);
      return {h: nr*rh, n: list.length, wide: cols > 1 ? w : sum, lo: cols > 1 ? w : Math.min(...list.map(([, t]) => iw(t))), fs, html: (x, y) => (hairs ? [...Array(nr - 1)].map((_, r) => hair(x, y + (r + 1)*rh - .5, w)).join('') : '')
        + list.map(([k2, t], i) => `<div class="cds-fact" style="left:${x + xs[i % cols]}pt;top:${y + Math.floor(i/cols)*rh}pt;width:${cols > 1 ? cws[i % cols] + 1 : w}pt;height:${rh}pt;color:${INK}"><span class="ic" style="margin-right:${gp}pt">${CD.icon(k2, ic)}</span><span data-slot="facts.${i}" data-lines="1" style="${F.fact(fs)};line-height:${rh}pt">${esc(t)}</span></div>`).join('')}; }
    return null; };
  // the highlights behind a short main-color rule (the Just Listed front's list), in columns spread to the measure
  const tagList = D => { if(!(window.FXS && FXS.tagFacts)) return []; let t = [];
    try { t = FXS.tagFacts(D).tags || []; } catch(e){ t = []; }
    t = t.filter(x => x && !SocialSet.CONDITION.test(x)).filter((x, i, a) => !a.slice(0, i).some(u => window.SW && SW.sameFact ? SW.sameFact(x, u) : x === u));
    const rank = x => /\b(19|20)\d\d\b/.test(x) ? 0 : /^new\b|replaced|updated|remodel|renovat|added\b/i.test(x) ? 1 : 2;
    return t.map((x, i) => [rank(x), i, x]).sort((p, q) => p[0] - q[0] || p[1] - q[1]).map(x => x[2]); };
  const bullets = (T, list, w, k, rows, cols) => { if(rows < 1) return null;
    const g = r2(12*T.f), fs0 = r2(Math.max(T.FB, T.FB*1.06*Math.min(k, 1.35)));
    for(let fs = fs0; fs >= T.FB - .01; fs -= .5){ const mk = r2(fs*.75), gp = fs*.55, iw = t => T.tw(t, F.fact(fs)) + mk + gp + 1;
      const fit = list.filter(t => iw(t) <= (cols > 1 ? w*.6 : w - 1)).slice(0, rows*cols); if(fit.length < rows*cols){ if(fs > T.FB + .01) continue; return null; }
      const cws = [...Array(cols)].map((_, j) => Math.max(0, ...fit.filter((_, i) => i % cols === j).map(iw))), sum = cws.reduce((p, q) => p + q, 0);
      if(sum + (cols - 1)*g > w){ if(fs > T.FB + .01) continue; return null; }
      const gap = cols > 1 ? (w - sum)/(cols - 1) : 0, xs = colX(cws, w, 40*T.f), rh = fs*1.62, nr = Math.ceil(fit.length/cols);
      return {h: nr*rh, n: fit.length, gap, html: (x, y) => fit.map((t, i) => `<div class="cds-bul" style="left:${x + xs[i % cols]}pt;top:${y + Math.floor(i/cols)*rh}pt;width:${cols > 1 ? cws[i % cols] + 1 : w}pt;height:${rh}pt"><i style="width:${mk}pt;height:1.5pt;margin-right:${gp}pt"></i><span data-slot="hl.${i}" data-lines="1" style="${F.fact(fs)};line-height:${rh}pt;color:${SOFT}">${esc(t)}</span></div>`).join('')}; }
    return null; };

  // ---------- Just Sold: the question and the agent's own note ----------
  // the seller question in tracked main-color caps: one line, as large as hh allows; where the measure cannot hold it, two lines
  const ask = (T, w, k, big, MAIN) => { MAIN = MAIN || 'var(--cd-accent)'; const s0 = r2(Math.max(T.FB, T.FB*(big || 1.1)*Math.min(k, 1.6)));
    for(const tr of [.2, .14, .09]){ const s = T.one(Q, F.eye(tr), w + s0*tr, s0, T.FB); if(!s) continue; let tr2 = tr; if(s >= s0 - .01) for(let q = tr; q <= .34 && T.tw(Q, F.eye(q)(s)) - s*q <= w; q += .01) tr2 = q;
      return {h: s*1.3, w: T.tw(Q, F.eye(tr2)(s)) - s*tr2, html: (x, y) => txt('sold.q', Q, x, y, w + s, s, 1.3, F.eye(tr2), MAIN)}; }
    for(const tr of [.16, .1, .06]){ const s = T.one('Thinking about', F.eye(tr), w + s0*tr, s0*1.25, T.FB); if(!s) continue;
      return {h: s*2.6, w: T.tw('Thinking about', F.eye(tr)(s)) - s*tr, html: (x, y) => txt('sold.q', 'Thinking about', x, y, w + s, s, 1.3, F.eye(tr), MAIN) + txt('sold.q2', 'selling?', x, y + s*1.3, w + s, s, 1.3, F.eye(tr), MAIN)}; }
    return null; };
  // the note's wordings: the writer's sentences in order from the first, each in its short or long form
  const notePool = D => { if(D._cdNotes) return D._cdNotes;
    const N = (((((D.sw || {}).pc || {}).js || {}).front || {}).note || {}), S = [].concat(N.s || []).map(x => [].concat(x).map(String).filter(t => !SocialSet.CONDITION.test(t))).filter(a => a.length);
    const out = [], sh = a => a[0], lg = a => a[a.length - 1], n = Math.min(S.length, 6);
    for(let mask = 3; mask < (1 << n); mask += 2){ const run = S.filter((_, i) => i < n && (mask & (1 << i))); out.push(run.map(sh).join(' '), run.map(lg).join(' ')); if(run.length > 1) out.push(run.map((a, i) => i === 0 ? lg(a) : sh(a)).join(' ')); }
    out.push(SocialSet.SOLD_POST);
    return (D._cdNotes = out.filter((t, i, a) => a.indexOf(t) === i)); };
  // the fullest wording that sets in maxN lines or fewer at width w: every line 80%+ and the last 90%+ of the measure (owner 11/8),
  // the measure narrowed a little or the type raised up to 12% to get there
  const pickNote = (T, D, w, s0, maxN, grow) => { const list = notePool(D); let best = null; T.pn = T.pn || {}; const key = [Math.round(w*2), s0, maxN, grow ? 1 : 0].join('|'); if(key in T.pn) return T.pn[key];
    for(const m of (grow ? [1, .96, .92] : [1, .94, .88, .82])) for(const s of [s0, r2(s0*1.06), r2(s0*1.12)].concat(grow ? [r2(s0*1.2), r2(s0*1.3), r2(s0*1.4)] : [])) for(const t of list){ const ww = w*m, r = T.rows(t, F.body(s), ww, s*1.42); if(r.n > maxN) continue;
      if(r.n === 1 ? r.wide < .9*ww : (r.last < .9*ww || r.ws.slice(0, -1).some(x => x < .8*ww))) continue;
      const sc = r.n*100 + m*30 - (s - s0)*3 + t.length*.05 - (t === SocialSet.SOLD_POST ? 60 : 0); if(!best || sc > best.sc) best = {t, n: r.n, s, w: ww, sc}; }
    if(!best) return (T.pn[key] = null);
    T.pn[key] = best; best.h = best.n*best.s*1.42 + best.s*.15;
    best.html = (x, y) => txt('sold.note', best.t, x, y, best.w, best.s, 1.42, F.body, SOFT, {n: best.n});
    return best; };
  // the sign-in sheet's tinted panel under its dark rule, sized to the note, the note centered in it
  const panel = (nt, w, nb) => { const h = nt.h + 2*nb + 1.5;
    return {h, n: nt.n, t: nt.t, html: (x, y) => rect(x, y, w, h, `background:${TINT};border-top:1.5pt solid ${INK};box-sizing:border-box`) + nt.html(x + (w - nt.w)/2, y + 1.5 + nb + nt.s*.075)}; };

  // ---------- the agent: the name in Jost 600 over the number in the main color, REALTOR(R), the headshot, the one logo ----------
  // mode 'row': the headshot, the lines, the logo at the right end; 'stack': the headshot and the lines, the logo centered under them.
  // The headshot (where the agent shows one) and REALTOR(R) are on every image; an arrangement that cannot hold them is not used.
  const agent = (D, T, w, k, mode) => {
    const A = D.agent || {}, hsOn = OHL.cardMode(D) === 'headshot' && !!A.headshot, nar = A.nar || /realtor/i.test(A.designation || ''), gap = r2(9*T.f);
    const kk = Math.max(.75, Math.min(k, 1.35));
    const logo = (x, y, lw, lh, c) => `<div class="abs cds-logo${c ? ' c' : ''}" style="left:${x}pt;top:${y}pt;width:${lw}pt;height:${lh}pt;color:${INK}">${OHL.logo(D, 'light', '')}</div>`;
    // the lines in a measure cw: the name, the number, REALTOR(R) beside the number, else beside the name, else on its own line
    const lines = cw => { const ps = T.one(A.phone || '', F.phone, cw, T.FB*1.18*kk, T.FB), ns = T.one(A.name || '', F.name, cw, T.FB*1.5*kk, T.FB*1.1), ds = r2(Math.max(T.FS, T.FS*Math.min(kk, 1.15))); if(!ps || !ns) return null;
      const nW = T.tw(A.name || '', F.name(ns)), pW = T.tw(A.phone || '', F.phone(ps)), dW = nar ? T.tw('REALTOR®', F.caps(ds)) : 0; if(dW > cw) return null;
      const at = !nar ? '' : pW + ps*.7 + dW <= cw ? 'phone' : nW + ns*.5 + dW <= cw ? 'name' : 'own';
      const th = ns*1.2 + (at === 'own' ? ds*1.35 : 0) + ps*1.3, wd = Math.max(nW + (at === 'name' ? ns*.5 + dW : 0), pW + (at === 'phone' ? ps*.7 + dW : 0), at === 'own' ? dW : 0);
      return {th, wide: wd, ns, html: (x, y) => { const py = y + ns*1.2 + (at === 'own' ? ds*1.35 : 0);
        return txt('agent.name', A.name || '', x, y, nW + 2, ns, 1.2, F.name, INK) + txt('agent.phone', A.phone || '', x, py, pW + 2, ps, 1.3, F.phone, MAIN)
          + (at === 'phone' ? txt('agent.desig', 'REALTOR®', x + pW + ps*.7, py + ps*1.3*.79 - ds*1.3*.79, dW + 2, ds, 1.3, F.caps, SOFT, {small: 1})
            : at === 'name' ? txt('agent.desig', 'REALTOR®', x + nW + ns*.5, y + ns*1.2*.79 - ds*1.3*.79, dW + 2, ds, 1.3, F.caps, SOFT, {small: 1})
            : at === 'own' ? txt('agent.desig', 'REALTOR®', x, y + ns*1.2, dW + 2, ds, 1.3, F.caps, SOFT, {small: 1}) : ''); }}; };
    const hs = (x, y, hw, hh) => `<div class="abs cds-hs" style="left:${x}pt;top:${y}pt;width:${hw}pt;height:${hh}pt"><img src="${esc(A.headshot)}" alt=""></div>`;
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
  const flow = (blocks, x, y, room, open, top) => { blocks = blocks.filter(b => b && b[0]);
    const tot = blocks.reduce((s, [b, g]) => s + b.h + g, 0), e = Math.max(0, Math.min(open == null ? 1e9 : open, (room - tot)/(blocks.length + (top ? -1 : 1) || 1))); let yy = top ? y : y + (room - tot - e*(blocks.length - 1))/2, h = '';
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
      best.html = (x, y) => txt('writeup', best.t, x + (w - best.w)/2, y, best.w, best.s, 1.42, F.body, SOFT, {n: best.n}); }
    return (T.wu[key] = best); };

  const CDS = {};
  // ================= post, pin, square; story =================
  // post, pin, square: the slab hangs across the head, its foot on the slant, with the display word spread across it in white and
  // the street and the place stepping down its deeper left end; under the white channel the house, its top cut on the same line;
  // on the white field the facts with their line icons, the writer's lines and the highlights (Just Listed), or the seller
  // question and the note in the tinted panel (Just Sold); the agent in the tinted row under the dark rule along the foot.
  // story (no words in the top and bottom 250 px): the house across the head, its foot cut on the slant; under the channel the
  // slab, the place, the street and the display word stepping down its top from the right; the same field and agent row, the
  // row's foot on the slant; under it a pair of rooms split by a white gap, their tops cut on the same line.
  const tall = (D, L, W, H, shape) => {
    const T = kit(D, shape), {f, FE, FB} = T, X = heroKit(D, f), Li = D.listing, sold = D.piece.moment === 'js', story = shape === 'story', word = sold ? 'Just Sold' : 'Just Listed';
    const pad = r2(17*f), g = r2(8*f), w = W - 2*pad, ch = r2(6*f), clr = r2(7*f), nb = r2(10*f), BOT = story ? H - Math.max(96, r2(100*f)) : H;
    const tags = sold ? [] : tagList(D), P = sold ? [] : facts(D), same = (a, c) => window.SW && SW.sameFact ? SW.sameFact(a, c) : false;
    const capH = Math.ceil(X.nat(W)*1.05), cmemo = new Map();
    // the words at scale k with the option o (nothing here depends on the slant)
    const content = (k, o) => { const key = k.toFixed(2) + JSON.stringify(o); if(cmemo.has(key)) return cmemo.get(key);
      const res = (() => {
        const ag = agent(D, T, w, k, 'row'); if(!ag) return null;
        const bp = r2(9*f*Math.min(Math.max(k, .8), 1.25)), bandH = ag.h + 2*bp + 1.5;
        const wd = wide(T, word, w, FE*(sold ? 3.4 : 2.9)*k, FE*1.5); if(!wd) return null;
        const st = street(T, Li, w*.9, Math.min(wd.s*.6, FE*1.5*Math.min(k, 1.5))), pl = sold ? none : place(T, Li, w*.8, k), pl2 = st ? place(T, Li, w - st.w - 2*g, k) : null; if(!st || !pl) return null;
        let blocks;
        if(!sold){
          const n = o.fc*o.fr, fg = P.length >= n ? factGrid(T, P.slice(0, n), w, k, o.fc) : null; if(!fg) return null;
          blocks = [[fg, 0]]; let wu = null;
          if(o.wl){ wu = writeUp(T, D, w, r2(Math.max(FB, FB*1.03*Math.min(k, 1.3))), o.wl); if(!wu) return null; blocks.push([{h: 1, html: (x, y) => hair(x, y, w)}, g*.9], [wu, g*1.1]); }
          if(o.bul){ const tg = wu ? tags.filter(t => !wu.pk.some(x => same(t, x))) : tags, b3 = bullets(T, tg, w, k, o.bul, 3), b2 = bullets(T, tg, w, k, o.bul, 2), bl = b3 && (!b2 || b3.gap <= b2.gap) ? b3 : b2; if(!bl) return null; blocks.push([bl, g]); }
        } else {
          const q = o.noq ? null : ask(T, w, k, 1.25); if(!q && !o.noq) return null;
          const nt = pickNote(T, D, w - 2*nb, r2(Math.max(FB*(story || shape === 'pin' ? 1.2 : 1), FB*1.02*Math.min(k, 1.5))), o.nl); if(!nt || (nt.n < 2 && o.nl > 1)) return null;
          blocks = q ? [[q, 0], [panel(nt, w, nb), g*.9]] : [[panel(nt, w, nb), 0]];
        }
        return {ag, bp, bandH, wd, st, pl, pl2, blocks, fieldH: g*1.5 + total(blocks) + g*1.5};
      })();
      cmemo.set(key, res); return res; };
    // the slab, the house and the room each takes on the slant S. mode 'head': the slab across the head, the house under it, its top
    // cut; 'foot': the house across the head, its foot cut, the slab under it (a story; and a house with no sky over it to cut)
    const slabLines = (C, S, mode) => { const cS = sold ? GOLD : OND, gj = g*.4 + C.wd.s*.16;
      // a slab the slant leaves nearly level: the street and the place share one row across it, the place flush right
      const pl = C.pl2, row = pl && S*W < C.st.h*(mode === 'foot' ? 1.6 : 1) ? {h: C.st.h, w, html: (x, y) => C.st.html(x, y, cS) + pl.html(x + w - pl.w, y + (C.st.h - pl.h)*.62, sold ? SOFTD : GOLD)} : null;
      if(row) return mode === 'foot' ? [[row, 0], [C.wd, g*.9, OND]] : [[C.wd, 0, OND], [row, gj]];
      if(mode === 'foot') return [[C.pl, 0, GOLD], [C.st, g*.1, cS], [C.wd, g*.9, OND]].filter(l => l[0].h);
      return [[C.wd, 0, OND], [C.st, gj, cS], [C.pl, g*.1, GOLD]].filter(l => l[0].h); };
    const geom = (C, S, k, mode) => { const rise = S*W, lines = slabLines(C, S, mode);
      if(mode === 'head'){
        const sl = over(lines, pad, S, r2(13*f*Math.min(Math.max(k, .8), 1.3)), clr);
        const y0 = sl.yl - rise + ch, room = BOT - C.bandH - C.fieldH - y0, ph = X.tallest(W, Math.min(room, capH + rise*.5), 'top', rise); if(!ph) return null;
        return {mode, lines, sl, rise, y0, ph, spare: room - ph, by: BOT - C.bandH};
      }
      const sl = under(lines, W - pad, S, clr, r2(12*f*Math.min(Math.max(k, .8), 1.3)));
      const by1 = story ? Math.min(BOT, H - ch - rise - 72*f) : BOT, room = by1 - C.bandH - C.fieldH - ch - sl.bottom, ph = X.tallest(W, Math.min(room, capH), 'foot', rise); if(!ph) return null;
      return {mode, lines, sl, rise, y0: 0, ph, spare: room - ph, by1};
    };
    const FO = sold ? [] : (P.length >= 6 ? [[3, 2], [2, 2]] : P.length >= 4 ? [[4, 1], [2, 2]] : [[Math.max(1, P.length), 1]]).concat(shape === 'square' && P.length >= 3 ? [[3, 1]] : []);
    const WB = shape === 'square' ? [[2, 0], [0, 1], [0, 0]] : shape === 'post' ? [[3, 1], [3, 0], [2, 1], [2, 0], [0, 1], [0, 0]] : [[3, 2], [3, 1], [2, 1], [3, 0], [2, 0], [0, 1], [0, 0]];
    const opts = sold ? [5, 4, 3, 2, 1].map(nl => ({nl})).concat([3, 2, 1].map(nl => ({nl, noq: 1}))) : FO.flatMap(([fc, fr]) => WB.map(([wl, bul]) => ({fc, fr, wl, bul})));
    const KMAX = 2.2, KMIN = .45; let pick = null;
    const MODES = story ? ['foot'] : ['head', 'foot'];
    for(const o of opts) for(const mode of MODES) for(const S of SLOPES) for(let k = KMAX; k >= KMIN - .001; k -= .1){ const C = content(k, o); if(!C) continue; const G = geom(C, S, k, mode); if(!G) continue;
      const sc = Math.min(k, 1.5)*.6 + S*3 + (mode === 'head' ? .08 : 0) + (o.bul || 0)*.25 + (o.wl || 0)*.35 + (o.fr || 0)*(o.fc || 0)*.06 + (o.nl || 0)*.3 - (o.noq ? .5 : 0) + C.wd.s/FE*.3 - (story ? Math.max(0, G.spare - 110*f)/H*4 : G.spare/H*8);
      if(!pick || sc > pick.sc) pick = {o, k, S, mode, sc}; break; }
    let C, G;
    if(pick){ C = content(pick.k, pick.o); G = geom(C, pick.S, pick.k, pick.mode); }
    else {   // nothing leaves the house its room: the smallest type, the fewest lines, a level cut, and the house takes what is left
      const fits = c => { if(story) return true; const sl = over(slabLines(c, 0, 'head'), pad, 0, r2(11*f), clr), room = BOT - c.bandH - c.fieldH - sl.yl - ch; for(let pw = Math.floor(W - ch - 62*f); pw > W*.6; pw -= 3) if(X.whole(pw, room)) return true; return false; };
      for(const o of (sold ? [{nl: 2, noq: 1}, {nl: 1, noq: 1}] : [{fc: FO[FO.length - 1][0], fr: FO[FO.length - 1][1], wl: 0, bul: 0}, {fc: Math.min(3, P.length), fr: 1, wl: 0, bul: 0}])){
        for(let k = 1.4; k >= KMIN - .001 && !C; k -= .1){ const c = content(k, o); if(c && (k < KMIN + .05 || fits(c))) C = c; }
        if(C) break; }
      if(!C){ T.done(); return CSS; }
      const lines = slabLines(C, 0, story ? 'foot' : 'head');
      if(!story){ const sl = over(lines, pad, 0, r2(11*f), clr), y0 = sl.yl + ch, room = BOT - C.bandH - C.fieldH - y0; let pwF = W; if(!X.whole(W, room)) for(pwF = Math.floor(W - ch - 62*f); pwF > W*.5 && !X.whole(pwF, room); pwF -= 3);
        G = {mode: 'head', lines, sl, rise: 0, y0, ph: Math.max(40, room), spare: 0, by: BOT - C.bandH, pwF}; }
      else { const sl = under(lines, W - pad, 0, clr, r2(10*f)), by1 = Math.min(BOT, H - ch - 72*f), room = by1 - C.bandH - C.fieldH - ch - sl.bottom; G = {mode: 'foot', lines, sl, rise: 0, y0: 0, ph: Math.max(40, room), spare: 0, by1}; }
    }
    const {lines, sl, rise, ph} = G; let h = CSS, yF, by;
    if(G.mode === 'head'){
      // a house that needs more height than the image has left stands narrower, whole, a room beside it across the white gap (P45's
      // pair; the room's frame runs up under the slab, so the facts under the two never read as a row of captions)
      const side = G.pwF && W - G.pwF - ch >= 40*f ? X.side() : null, up = ch + r2(5*f);
      h += side ? X.cut(X.id, 0, G.y0, G.pwF, ph, 'top', 0) + X.cut(side, G.pwF + ch, G.y0 - up, W - G.pwF - ch, ph + up, 'top', 0) : X.cut(X.id, 0, G.y0, W, ph, 'top', rise);
      h += quad([[0, 0], [W, 0], [W, sl.yl - rise], [0, sl.yl]], DARK) + (side ? rect(0, sl.yl, W, ch, 'background:#fff') : '') + lines.map(([b, , c], i) => b.html(pad, sl.ys[i], c)).join('');
      yF = G.y0 + ph; by = G.by;
      h += rect(0, by, W, H - by + 1, `background:${TINT};border-top:1.5pt solid ${INK};box-sizing:border-box`);
    } else {
      // room the house does not take goes to the pair of rooms under the agent's row
      const ys = ph + ch + sl.bottom, give = story ? Math.min(G.spare, Math.max(0, 150*f - (H - G.by1 - ch))) : 0;
      by = G.by1 - give - C.bandH;
      h += X.cut(X.id, 0, 0, W, ph, 'foot', rise) + quad([[0, ph + ch], [W, ph + ch - rise], [W, ys], [0, ys]], DARK) + lines.map(([b, , c], i) => b.html(W - pad - b.w, ph + ch + sl.ys[i], c)).join('');
      yF = ys;
      const yb = by + C.bandH;
      h += story ? quad([[0, by], [W, by], [W, yb], [0, yb + rise]], TINT) + rect(0, by, W, 1.5, `background:${INK}`) + X.pair(0, yb + ch, W, H - yb - ch, rise, ch)
        : rect(0, by, W, H - by + 1, `background:${TINT};border-top:1.5pt solid ${INK};box-sizing:border-box`);
    }
    h += flow(C.blocks, pad, yF, by - yF, g*2.5) + C.ag.html(pad, by + 1.5 + C.bp);
    T.done();
    return h;
  };

  // ================= wide (X) and Google Business Profile =================
  // Just Listed (the Just Listed postcard front): the slab holds the top right with the street in white and the place in gold,
  // its foot on the slant; under the white channel the house fills the right of the image, its top cut on the same line. On the
  // white field at the left JUST over LISTED spread to one measure and the facts with their line icons between hairlines. Just
  // Sold (the Just Sold front): the slab runs across the whole head with JUST SOLD in white and the street in gold; under the
  // channel the house holds the left, its top cut on the slant; on the white field at the right the question and the note in the
  // tinted panel (the street heads that column where the slab cannot hold it at the reading floor). Both: the agent in the
  // tinted row under the dark rule along the foot. Room the house cannot use (it is never cropped) deepens the slab.
  const card = (D, L, W, H, shape) => {
    const T = kit(D, shape), {f, FE, FB} = T, X = heroKit(D, f), Li = D.listing, sold = D.piece.moment === 'js', wideS = shape === 'wide';
    const pad = r2(Math.min(17*f, W*(wideS ? .035 : .045))), pv = r2(Math.min(14*f, H*(wideS ? .03 : .04))), g = r2(Math.min(8*f, H*.03)), gC = r2(Math.min(14*f, W*.03)), ch = r2(Math.min(6*f, 8)), clr = r2(Math.min(7*f, 10)), nb = r2(Math.min(9*f, 13)), P = sold ? [] : facts(D), PL = sold ? [] : P.map(([ic, t], i) => ic === 'bed' ? [ic, CD.factSix(D.listing)[i][1]] : [ic, t]);
    const agB = agent(D, T, W - 2*pad, wideS ? .76 : 1, 'row'); if(!agB){ T.done(); return null; }
    const bp = r2(wideS ? 4*f : 7*f), bandH = agB.h + 2*bp + 1.5, HR = H - bandH;
    const rule = cw => ({h: 1, html: (x, y) => hair(x, y, cw)}), tint = (b, c) => ({h: b.h, html: (x, y) => b.html(x, y, c)});
    let pick = null; const take = c => { if(!pick || c.sc > pick.sc) pick = c; };
    for(const S of SLOPES) for(let fr = .68; fr >= .42; fr -= .02){
      if(!sold){
        const PX = Math.round(W*(1 - fr)), fw = W - PX, cw = PX - pad - gC, ps = r2(Math.min(13*f, fw*.045)); if(cw < 60*f) continue;
        const st = street(T, Li, fw - 2*ps, FE*1.5); if(!st) continue;
        const room = HR - 2*pv, c0 = Math.min(5.2, HR*.3/FE/.72), words = [];
        [c0, c0*.85, c0*.7, c0*.55].forEach(cap => { const wb = wordStack(T, 'Listed', cw, FE*cap, FE*1.5, INK); if(wb && !words.some(q => q.s === wb.s)) words.push(Object.assign(wb, {stack: 1})); });
        { const w1 = wide(T, 'Just Listed', cw, FE*1.6, FE); if(w1) words.push({s: w1.s, h: w1.h, html: (x, y) => w1.html(x, y, INK)}); }
        for(const plOn of [1, 0]){ const pl = place(T, Li, plOn ? fw - 2*ps : cw, 1.2); if(!pl) continue;
          const lines = plOn ? [[st, 0, OND], [pl, g*.15, GOLD]] : [[st, 0, OND]], sl = over(lines, ps, S, pv, clr), rise = S*fw, avail = HR - (sl.yl - rise + ch);
          const ph = X.tallest(fw, Math.min(avail, fw*1.1), 'top', rise); if(!ph) continue; const extra = avail - ph; if(extra > 40*f) continue;
          let best = null;
          // the facts as P45 words them ("3 beds"), or the bedrooms written out where the short word leaves its row bare beside the others
          for(const PF of [P, PL]) for(const wb of words) for(const k of [1.5, 1.3, 1.15, 1, .8]) for(let n = Math.min(PF.length, 6); n >= Math.min(PF.length, 2); n--){ const fc = factGrid(T, PF.slice(0, n), cw, k, 1, true); if(!fc || fc.fs > wb.s*.75) continue;
            const blocks = [[wb, 0]].concat(plOn ? [] : [[tint(pl, MAIN), g*.6]], [[rule(cw), g*1.1], [fc, g*.3]]), tot = total(blocks); if(tot > room) continue;
            const sc = n*30 + k*26 + wb.s/FE*16 + (wb.stack ? 40 : 0) - (room - tot)*3 - Math.max(0, cw - fc.wide - 30*f)*.5 - Math.max(0, cw - fc.lo - 60*f)*.5; if(!best || sc > best.sc) best = {blocks, sc}; break; }
          if(!best) continue;
          take({S, PX, fw, lines, sl, rise, ph, ps, cw, extra, room, blocks: best.blocks, sc: best.sc + S*900 + fw*ph/(W*H)*420 - extra*2 + (plOn ? 15 : 0)});
        }
      } else {
        const PW = Math.round(W*fr), cx = PW + gC, cw = W - pad - cx; if(cw < 70*f) continue; let last = 0;
        // the slab's right end is never left empty: the word runs across the whole slab, or the question takes the end beside it
        // (the Just Sold postcard front), or the slant leaves no room there
        for(const full of [0, 1]) for(const cap of [3.4, 2.9, 2.4, 1.9, 1.5]){ const wd = wide(T, 'Just Sold', full ? W - 2*pad : PW - pad, FE*cap, FE*1.5); if(!wd || wd.s === last) continue; last = wd.s;
          // the street on the slab at its usual size, or larger across the slab where the usual size leaves the slab bare beside it
          for(const stOn of [1, 0]) for(const sz of (stOn ? [1.4, 1.8, 2.2] : [1.25])) for(const qOn of (full ? [0] : [1, 0])){
            if(stOn && sz > 1.4 && (full ? 0 : 1)) continue;
            const st = street(T, Li, stOn ? (full ? W - 2*pad : PW - pad) : cw, stOn ? Math.min(wd.s*.6, FE*sz) : FE*sz); if(!st) continue;
            if(sz > 1.4 && st.s < FE*(sz - .3)) continue;
            const qS = qOn ? ask(T, W - 2*pad - wd.w - gC*1.5, 1.1, 1.1, GOLD) : null; if(qOn && !qS) continue;
            const lines = stOn ? [[wd, 0, OND], [st, g*.4 + wd.s*.16, GOLD]] : [[wd, 0, OND]], sl = over(lines, pad, S, pv, clr);
            if(qS) sl.yl = Math.max(sl.yl, pv + qS.h + clr + S*(W - pad));
            const avail = HR - (sl.yl + ch - S*PW), ph = X.tallest(PW, Math.min(avail, PW*1.1), 'top', S*PW); if(!ph) continue; const extra = avail - ph; if(extra > 40*f) continue;
            const yl = sl.yl + extra, ytop = yl + ch - S*cx + g, room = HR - pv*.9 - ytop; let best = null;
            // the slab left bare beside the word (pt2)
            const xe = pad + wd.w + gC, bare = full || qS ? 0 : Math.max(0, W - xe)*Math.max(0, yl - S*(xe + W)/2);
            for(const q of (qS ? [null] : [ask(T, cw, 1.1, 1.1), null])){ if(!q && best) break;
              for(let nl = 7; nl >= 1; nl--){ const s0 = r2(Math.max(FB, FB*1.02)), nt = pickNote(T, D, cw - 2*nb, s0, nl, true) || pickNote(T, D, cw - 2*nb, s0, nl); if(!nt) continue;
                const mk = v => [stOn ? null : [tint(st, INK), 0], q ? [q, stOn ? 0 : g*.8] : null, [panel(nt, cw, v), stOn && !q ? 0 : g*.9]];
                let blocks = mk(nb), tot = total(blocks); if(tot > room) continue;
                blocks = mk(nb + Math.min((room - tot)/2, 4*f)); tot = total(blocks);
                const sc = Math.min(nt.n, 6)*18 + Math.min(nt.t.length, 240)*.1 + (q || qS ? 30 : 0) - (room - tot)*3 - (nt.t === SocialSet.SOLD_POST ? 40 : 0);
                if(!best || sc > best.sc) best = {blocks, sc}; break; } }
            if(!best) continue;
            // the slab left bare beside the street (a short street under a word that runs the whole slab)
            // (or with the street off the slab, the slab bare under the word over its left half)
            const bareSt = !full ? 0 : stOn ? Math.max(0, W - 2*pad - st.w - gC*2)*st.h : (W/2 - pad)*Math.max(0, yl - S*W/2 - pv - wd.h - clr);
            take({S, PW, cx, cw, lines, sl, yl, ytop, room, ph, extra, qS, blocks: best.blocks, sc: best.sc + (stOn ? 25 : 0) + wd.s/FE*20 + S*900 + PW*ph/(W*H)*420 - extra*2 - bare/(W*H)*4000 - bareSt/(W*H)*4000});
          } }
      }
    }
    if(!pick){ T.done(); return null; }
    let h = CSS; const p = pick;
    if(!sold){ const yl = p.sl.yl + p.extra;
      h += quad([[p.PX, 0], [W, 0], [W, yl - p.rise], [p.PX, yl]], DARK) + p.lines.map(([b, , c], i) => b.html(p.PX + p.ps, p.sl.ys[i] + p.extra/2, c)).join('');
      h += X.cut(X.id, p.PX, yl - p.rise + ch, p.fw, p.ph, 'top', p.rise) + flow(p.blocks, pad, pv, p.room, g*1.2);
    } else {
      h += quad([[0, 0], [W, 0], [W, p.yl - p.S*W], [0, p.yl]], DARK) + p.lines.map(([b, , c], i) => b.html(pad, p.sl.ys[i] + p.extra/2, c)).join('');
      if(p.qS) h += p.qS.html(W - pad - p.qS.w, pv + (p.yl - p.S*(W - pad) - clr - pv - p.qS.h)/2);
      h += X.cut(X.id, 0, p.yl + ch - p.S*p.PW, p.PW, p.ph, 'top', p.S*p.PW) + flow(p.blocks, p.cx, p.ytop, p.room, g*1.2, 1);
    }
    h += rect(0, HR, W, bandH + 1, `background:${TINT};border-top:1.5pt solid ${INK};box-sizing:border-box`) + agB.html(pad, HR + 1.5 + bp);
    T.done();
    return h;
  };
  CDS.portrait = (D, L, W, H, shape) => tall(D, L, W, H, shape);
  CDS.landscape = (D, L, W, H, shape) => card(D, L, W, H, shape) || tall(D, L, W, H, shape);

  // ================= carousel photo slides: the room across the image, its foot cut on the slant; under the white channel the
  // slab along the foot, the street stepping down its top from the right over JUST LISTED / JUST SOLD spread to the measure =================
  CDS.slide = (D, L, W, H) => {
    const T = kit(D, 'slide'), {f, FE} = T, X = heroKit(D, f), pad = r2(17*f), g = r2(8*f), w = W - 2*pad, ch = r2(6*f), clr = r2(7*f), sold = D.piece.moment === 'js', Li = D.listing, pid = D.piece.photo;
    const wd = wide(T, sold ? 'Just Sold' : 'Just Listed', w, FE*2.4, FE), st = street(T, Li, w*.9, wd ? Math.min(wd.s*.6, FE*1.3) : FE) || none;
    if(!wd){ T.done(); return CSS + X.cut(pid, 0, 0, W, H, 'foot', 0); }
    let h = CSS;
    for(const S of SLOPES){ const lines = [[st, 0, sold ? GOLD : OND], [wd, g*.9, OND]].filter(l => l[0].h), sl = under(lines, W - pad, S, clr, r2(13*f)), rise = S*W, ph = H - ch - sl.bottom;
      if(S && !X.fits(pid, W, ph, 'foot', rise)) continue;
      h += X.cut(pid, 0, 0, W, ph, 'foot', rise) + quad([[0, ph + ch], [W, ph + ch - rise], [W, H + 1], [0, H + 1]], DARK) + lines.map(([b, , c], i) => b.html(W - pad - b.w, ph + ch + sl.ys[i], c)).join('');
      break; }
    T.done();
    return h;
  };
  window.CDSocial = CDS;
})();

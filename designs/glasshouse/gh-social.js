/* Glasshouse socials and carousel slides (new 12/5/2026), in the set's own hand: the whole image is the listing photo, the house stands
   clear between two sheets of frosted glass (the sky's reflection above it, the lawn's below), and every word, fact chip and small
   room photo sits on that glass. All lengths here are image px (GH.U = 'px'; the renderer shoots at 2x, so GH.K = 0.5; the Pinterest
   pin is the 1080-wide drawing scaled to 1000).
     SOC.build(D)        the markup for data.piece (shape post / story / square / pin / wide / gbp / slide, moment jl / oh / js)
     SOC.fitLines(D)     stand-in lines: whole lines from the pool at the type size where they fill their box's lines edge to edge
     window.SocialSlides the carousel's photos in order (no slide or photo numbers anywhere) */
(function(){
  const SOC = window.SOC = {};
  const e = s => GH.esc(s), u = v => GH.u(v);
  const LABEL = {jl: 'Just Listed', oh: 'Open House', js: 'Just Sold'};
  const R = 68;   // a sheet's free corners; panes 40, small photos 28, chips fully round

  const ohFields = D => { if(window.FO && FO.ohFields) return FO.ohFields(D);
    const O = D.openHouse || {}, dt = O.date ? new Date(O.date + 'T12:00:00') : null;
    const t12 = t => { if(!t) return ''; const [hh, mm] = t.split(':').map(Number); return (((hh + 11) % 12) + 1) + ':' + String(mm).padStart(2, '0'); };
    const ap = t => +String(t || '0').split(':')[0] >= 12 ? 'PM' : 'AM';
    return {label: 'Open House', date: dt ? dt.toLocaleDateString('en-US', {weekday: 'long', month: 'long', day: 'numeric'}) : '',
      time: O.timeText || (O.start ? (ap(O.start) === ap(O.end || O.start) ? `${t12(O.start)} to ${t12(O.end)} ${ap(O.start)}` : `${t12(O.start)} ${ap(O.start)} to ${t12(O.end)} ${ap(O.end)}`) : '')}; };

  // where the engine will stand the house in a tile (GH.focus centers the house box in the crop): the house box in page px
  const lay = (D, id, r) => { const p = (D.photos || {})[id] || {w: 3, h: 2}, b = p.box || [.1, .25, .9, .7], s = Math.max(r[2]/p.w, r[3]/p.h), w = p.w*s, h = p.h*s;
    const off = (lo, hi, v) => v >= 1 ? 0 : Math.min(1 - v, Math.max(0, (lo + hi)/2 - v/2));
    const ox = off(b[0], b[2], r[2]/w), oy = off(b[1], b[3], r[3]/h);
    return {x0: r[0] + (b[0] - ox)*w, x1: r[0] + (b[2] - ox)*w, y0: r[1] + (b[1] - oy)*h, y1: r[1] + (b[3] - oy)*h}; };
  const sheetTop = (W, y, inner) => GH.glass([-6, -80, W + 12, y + 80], {level: 0, r: [0, 0, R, R]}, inner);
  const sheetBot = (W, H, y, inner) => GH.glass([-6, y, W + 12, H - y + 80], {level: 0, r: [R, R, 0, 0]}, inner);

  // ---------- pieces of a layout: {h, f(x, y, w)} ----------
  // the status: the set's one accent, the small round light, then the words
  const status = (label, fs, slot, x, y) => `<div class="abs srow" style="left:${u(x)};top:${u(y)};height:${u(fs*1.2)}"><span class="sdot" style="width:${u(fs*.34)};height:${u(fs*.34)};margin-right:${u(fs*.3)}"></span><span class="t-air" data-slot="${slot}" data-fixed="1" style="font-size:${u(fs)};line-height:${u(fs*1.2)};white-space:nowrap">${e(label)}</span></div>`;
  const B = {};
  B.status = (label, fs, slot) => ({h: fs*1.2, f: (x, y) => status(label, fs, slot, x, y)});
  B.address = (D, fs, min, o) => ({h: fs*1.04, f: (x, y, w) => GH.fitbox([x, y, w, fs*1.04], e(D.listing.address), Object.assign({slot: 'address', cls: 't-addr', fs, min, lh: 1}, o || {}))});
  B.place = (D, fs) => ({h: fs*2.2, f: (x, y) => GH.chip(e([D.listing.neighborhood, GH.place(D.listing)].filter(Boolean).join('  ·  ')), {slot: 'place', fs, h: fs*2.2, abs: [x, y]})});
  B.chips = (items, fs, rows, o) => { o = o || {}; const ch = o.ch || fs*2.25, g = o.gap || fs*.4, h = rows*ch + (rows - 1)*g;
    return {h, f: (x, y, w) => GH.chips([x, y, w, h], items, {slot: 'fact', fs, h: ch, gap: g})}; };
  B.head = (text, fs, slot) => ({h: fs*1.22, f: (x, y, w) => GH.fitbox([x, y, w, fs*1.22], e(text), {slot: slot || 'head', fs, min: 34, lh: 1.15})});
  B.date = (F, fs, min) => ({h: fs*1.12, f: (x, y, w) => GH.fitbox([x, y, w, fs*1.12], e(F.date), {slot: 'oh.date', fs, min, lh: 1.08})});
  B.time = (F, fs) => ({h: fs*1.2, f: (x, y) => `<div class="abs t-time" data-slot="oh.time" data-fixed="1" style="left:${u(x)};top:${u(y)};font-size:${u(fs)};line-height:${u(fs*1.2)}">${e(F.time)}</div>`});
  B.row = (h, left, right) => ({h, f: (x, y, w) => left(x, y, w) + right(x, y, w)});
  // stand-in lines (SOC.fitLines sets them)
  SOC.sx = (r, pool, o) => `<div class="tx sx ${o.cls || 't-body'}" data-slot="${o.slot || 'line'}" data-fixed="1" data-lines="${o.T}" data-lo="${o.lo}" data-hi="${o.hi}" data-lhk="${o.lh}" data-y="${r[1]}" data-h="${r[3]}" data-spool='${e(JSON.stringify([].concat(pool || []))).replace(/'/g, '&#39;')}' style="left:${u(r[0])};top:${u(r[1])};width:${u(r[2])};height:${u(r[3])};font-size:${u(o.hi)};line-height:${u(o.hi*o.lh)}"></div>`;
  B.lines = (pool, T, lo, hi, o) => { o = o || {}; const lh = o.lh || 1.2; return {h: T*hi*lh, f: (x, y, w) => SOC.sx([x, y, w, T*hi*lh], pool, Object.assign({T, lo, hi, lh}, o))}; };
  // who to call, on a raised light pane: the name, the phone, the brokerage's logo beside them
  B.agent = (D, o) => { o = o || {}; const A = D.agent || {}, br = D.brand || {}, h = o.h || 132, nf = o.nf || 42, pf = o.pf || 35, pad = o.pad || 38;
    return {h, f: (x, y, w) => { const lh = h - 2*(o.lp || 26), lw = Math.min(w*.34, lh*3.4), phone = o.short ? (A.phone || '') : [A.phoneLabel, A.phone].filter(Boolean).join('  ');
      const logo = o.logo === false || !br.logo ? '' : `<img class="blogo" src="${e(br.logo)}" alt="" style="position:absolute;left:${u(x + w - pad - lw)};top:${u(y + (h - lh)/2)};width:${u(lw)};height:${u(lh)};object-fit:contain;object-position:right center">`;
      const t0 = y + (h - nf*1.2 - pf*1.3)/2;
      const words = o.inline
        ? `<div class="abs srow" style="left:${u(x + pad)};top:${u(y)};height:${u(h)}"><span class="t-lab" data-slot="agent.name" data-fixed="1" style="font-size:${u(nf)};line-height:${u(nf*1.2)}">${e(A.name)}</span><span class="t-body" data-slot="agent.phone" data-fixed="1" style="font-size:${u(pf)};line-height:${u(pf*1.2)};margin-left:${u(nf*.75)};white-space:nowrap">${e(phone)}</span></div>`
        : `<div class="abs t-lab" data-slot="agent.name" data-fixed="1" style="left:${u(x + pad)};top:${u(t0)};font-size:${u(nf)};line-height:${u(nf*1.2)}">${e(A.name)}</div><div class="abs t-body" data-slot="agent.phone" data-fixed="1" style="left:${u(x + pad)};top:${u(t0 + nf*1.2)};font-size:${u(pf)};line-height:${u(pf*1.3)};white-space:nowrap">${e(phone)}</div>`;
      return GH.glass([x, y, w, h], {level: 2, tone: 'light', r: o.r || 40}, words + logo); }}; };
  // rooms: small sharp photos set on the glass, each with its pill chip
  B.rooms = (D, ids, h, fs) => ({h, f: (x, y, w) => { const g = 24, n = ids.length, iw = (w - g*(n - 1))/n; fs = fs || 33;
    return ids.map((id, i) => { const c = D.companion.social.slides[id] || {}, xx = x + i*(iw + g);
      return GH.tile(D, id, [xx, y, iw, h], {slot: 'room' + (i + 1), r: 28}) + GH.chip(e(c.lead || ''), {slot: 'room' + (i + 1) + '.label', fs, h: fs*2.15, abs: [xx + 16, y + 16]}); }).join(''); }});
  // a carousel slide's words: the room's chip on the pane's shoulder, two airy lines on the pane
  B.panel = (c, o) => { o = o || {}; const ch = 76, hi = o.hi || 80, th = 2*hi*1.2, ph = 52 + th + 38;
    return {h: ch/2 + ph, f: (x, y, w) => GH.chip(e(c.lead || ''), {slot: 'room.label', fs: 34, h: ch, abs: [x + 30, y]})
      + GH.glass([x, y + ch/2, w, ph], {level: 1, r: 40}, SOC.sx([x + 44, y + ch/2 + 52, w - 88, th], c.s, {T: 2, lo: 44, hi, lh: 1.2, cls: 't-air', slot: 'slide.line'}))}; };
  const pickRooms = (D, m, n, not) => { const S = D.companion.social, seen = new Set(), out = [];
    for(const id of (S.order[m] || []).concat(S.order.jl || [])){ const c = S.slides[id], p = (D.photos || {})[id];
      if(!c || !p || p.box || id === 'living' || id === 'openplan' || not.includes(id) || out.includes(id) || seen.has(c.lead) || /above|front/i.test(c.lead || '')) continue;
      seen.add(c.lead); out.push(id); if(out.length === n) break; }
    return out; };

  // blocks in a column: the first and last sit on the room's edges, the gaps between are equal (one block: centered)
  const stack = (x, y, w, h, blocks, gmax) => { const n = blocks.length, tot = blocks.reduce((t, b) => t + b.h, 0); let g = n > 1 ? (h - tot)/(n - 1) : 0, yy = n > 1 ? y : y + (h - tot)/2, out = '';
    if(n > 1 && g > gmax){ yy = y + (h - tot - gmax*(n - 1))/2; g = gmax; }
    for(const b of blocks){ out += b.f(x, yy, w); yy += b.h + g; }
    return out; };

  // ---------- the house between two sheets of glass ----------
  // c: W, H, photo, top [blocks], bot [blocks]; the house shows as large as the words leave room for, and no glass touches it
  function between(D, c){
    const W = c.W, H = c.H, id = c.photo, p = D.photos[id], b = p.box || [.1, .25, .9, .7];
    const M = c.M || 56, m = c.m || 34, PT = c.pt || 50, PB = c.pb || 50, PH = c.ph || 30, PHt = c.pht || PH, gmin = c.gmin || 20, gmax = c.gmax || 58;
    const sum = a => a.reduce((t, x) => t + x.h, 0), gaps = a => Math.max(0, a.length - 1), ng = gaps(c.top) + gaps(c.bot);
    const sMin = W/p.w, sMax = Math.max(sMin, Math.min(1.5, W*.94/((b[2] - b[0])*p.w)));
    const need = PT + PB + PHt + PH + 2*m + sum(c.top) + sum(c.bot) + gmin*ng;
    const s = Math.max(sMin, Math.min(sMax, (H - need)/((b[3] - b[1])*p.h)));
    const tf = p.h*s, hh = (b[3] - b[1])*tf, spare = H - need - hh;
    const g = gmin + (ng ? Math.max(-gmin*.5, Math.min(gmax - gmin, spare/ng)) : 0), pe = (spare - (g - gmin)*ng)/4, pp = Math.max(0, pe);
    // the house's top edge on the page; the photo is set so the house stands exactly there (the tile is trimmed at the image's edges)
    const Yt = PT + pe + sum(c.top) + g*gaps(c.top) + PHt + pe + m, y0n = Yt - b[1]*tf, top = Math.max(0, y0n), bot = Math.min(H, y0n + tf), th = bot - top;
    const vw = W/(p.w*s), vh = th/tf, ox = vw >= 1 ? 0 : Math.min(1 - vw, Math.max(0, (b[0] + b[2])/2 - vw/2)), oy = (top - y0n)/tf;
    const fx = vw < 1 - 1e-6 ? ox/(1 - vw)*100 : 50, fy = vh < 1 - 1e-6 ? oy/(1 - vh)*100 : 50;
    const te = Yt - m, be = Yt + hh + m;
    let h = GH.tile(D, id, [0, top, W, th], {slot: 'hero', hero: true, fx: +fx.toFixed(3), fy: +fy.toFixed(3)}) + (top > 1 ? GH.mirror('hero', 'top') : '') + (bot < H - 1 ? GH.mirror('hero', 'bottom') : '');
    // the Open House event has the top sheet to itself: .evp marks the sheet's seen part as its panel (the glass itself is a baked canvas)
    h += sheetTop(W, te, (c.event ? `<div class="abs evp" style="left:0;top:0;width:${u(W)};height:${u(te)}"></div>` : '') + stack(M, PT + pp, W - 2*M, te - PHt - PT - 2*pp, c.top, gmax));
    h += sheetBot(W, H, be, stack(M, be + PH + pp, W - 2*M, H - PB - be - PH - 2*pp, c.bot, gmax));
    return h;
  }

  function momentImage(D, shape, m){
    if(shape === 'wide') return wide(D, m);
    const S = D.companion.social, K = S[m], L = D.listing, F = ohFields(D), J = D.companion.justSold || {};
    const tall = shape === 'story' || shape === 'pin', g = shape === 'gbp', sq = shape === 'square', t = g ? 1.22 : 1;
    const c = {W: g ? 1200 : 1080, H: g ? 900 : shape === 'post' ? 1350 : shape === 'story' ? 1920 : sq ? 1080 : 1620, photo: (tall ? K.tall : K.hero) || K.hero, top: [], bot: []};
    if(g) Object.assign(c, {pt: 34, pb: 34, ph: 22, m: 24, gmin: 14, M: 48});
    if(shape === 'story') Object.assign(c, {pt: 120, pb: 140});
    const f3 = GH.facts(L).slice(0, 3), f5 = GH.facts(L).concat(L.garage ? [L.garage] : []), pool = K.line.s, rooms = tall ? pickRooms(D, m, 2, [c.photo]) : [];
    if(m === 'jl'){
      c.top = [B.status(LABEL.jl, g ? 64 : 70, 'moment'), B.address(D, g ? 96 : 116, g ? 56 : 46)]; if(!sq && !g) c.top.push(B.place(D, 30));
      c.bot = [shape === 'story' ? B.chips(f5, 34, 2) : B.chips(f3, g ? 40 : 34, 1)]; if(!g) c.bot.push(sq ? B.lines(pool, 1, 40, 54) : B.lines(pool, 2, 50, 88, {cls: 't-air'}));
      if(rooms.length === 2) c.bot.push(B.rooms(D, rooms, shape === 'story' ? 300 : 250));
      c.bot.push(sq || g ? B.agent(D, {h: 100, nf: 44, pf: 40, inline: true, short: true, lp: 20}) : B.agent(D));
    } else if(m === 'oh'){
      c.event = true; if(shape === 'story') c.pht = 96;
      c.top = g ? [B.status(F.label, 86, 'oh.label'), B.row(70, (x, y, w) => GH.fitbox([x, y, w*.62, 70], e(F.date), {slot: 'oh.date', fs: 62, min: 50, lh: 1.08}), (x, y, w) => GH.fitbox([x + w*.62 + 20, y, w*.38 - 20, 70], e(F.time), {slot: 'oh.time', cls: 't-time', fs: 54, min: 46, lh: 1.1, align: 'right'}))]
        : [B.status(F.label, 112, 'oh.label'), B.date(F, 80, 46), B.time(F, 58)];
      c.bot = [B.address(D, (g ? 96 : 100), 46*t)];
      if(!sq && !g) c.bot.push(B.chips(f3, 34, 1));
      if(!g && !sq) c.bot.push(shape === 'story' ? B.lines(pool, 2, 50, 88, {cls: 't-air'}) : B.lines(pool, 1, 34, 46));
      if(rooms.length === 2) c.bot.push(B.rooms(D, rooms, shape === 'story' ? 300 : 250));
      c.bot.push(sq || g ? B.agent(D, {h: 100, nf: 44, pf: 40, inline: true, short: true, lp: 20}) : B.agent(D));
    } else {
      // Just Sold: the status about twice the agent's name, the street under it, a note to the neighbors, who to call; no house features
      const big = tall;
      c.top = [B.status(LABEL.js, g ? 104 : big ? 120 : 104, 'moment'), B.address(D, g ? 80 : big ? 110 : 96, 46*t)];
      if(g) c.bot = [B.lines(pool, 1, 40, 54), B.agent(D, {h: 104, nf: 52, pf: 44, inline: true, short: true})];
      else if(sq) c.bot = [B.lines(pool, 2, 34, 42, {lh: 1.36}), B.agent(D, {h: 140, nf: 48, pf: 38})];
      else if(big) c.bot = [B.head(J.ctaHead || 'Thinking about selling?', 72), B.lines(pool, 4, 36, 46, {lh: 1.36}), B.head(J.ctaNext || 'Call or text me anytime.', 52, 'next'), B.agent(D, {h: 164, nf: 58, pf: 42})];
      else c.bot = [B.head(J.ctaHead || 'Thinking about selling?', 60), B.lines(pool, 3, 34, 42, {lh: 1.36}), B.agent(D, {h: 140, nf: 50, pf: 38})];
    }
    return between(D, c);
  }

  // X / LinkedIn (1600 x 900): the photo fills the image; the house keeps the top, one sheet of glass lies on the lawn
  function wide(D, m){
    const W = 1600, H = 900, S = D.companion.social, K = S[m], id = K.wide || K.hero, hb = lay(D, id, [0, 0, W, H]), F = ohFields(D), L = D.listing, A = D.agent || {}, M = 60;
    const edge = hb.y1 + 30, x0 = M, w0 = W - 2*M, y0 = edge + 22, h0 = H - 34 - y0;
    let rows;
    if(m === 'jl') rows = [B.row(104, (x, y) => status(LABEL.jl, 84, 'moment', x, y + 2), (x, y, w) => GH.fitbox([x + 600, y, w - 600, 104], e(L.address), {slot: 'address', cls: 't-addr', fs: 108, min: 78, lh: 1, align: 'right'})),
      B.chips(GH.facts(L).slice(0, 3), 58, 1, {ch: 110, gap: 20}), B.lines(K.line.s, 1, 58, 70)];
    else if(m === 'oh'){ const ph = 244;
      rows = [{h: ph, f: (x, y, w) => GH.glass([x, y, w, ph], {level: 1, r: 40, style: 'border:1px solid transparent;'},
          status(F.label, 100, 'oh.label', x + 36, y + 6) + GH.fitbox([x + 700, y + 14, w - 736, 100], e(F.time), {slot: 'oh.time', cls: 't-time', fs: 80, min: 78, lh: 1.1, align: 'right'})
          + GH.fitbox([x + 36, y + 136, w - 72, 96], e(F.date), {slot: 'oh.date', fs: 84, min: 76, lh: 1.08}))},
        B.row(96, (x, y) => GH.fitbox([x, y, 820, 96], e(L.address), {slot: 'address', cls: 't-addr', fs: 92, min: 78, lh: 1}),
          (x, y, w) => GH.fitbox([x + 850, y, w - 850, 96], e([L.neighborhood, L.city].filter(Boolean).join('  ·  ')), {slot: 'place', cls: 't-body', fs: 54, min: 49, lh: 1.2, align: 'right'}))]; }
    else rows = [B.row(134, (x, y) => status(LABEL.js, 112, 'moment', x, y), (x, y, w) => GH.fitbox([x + 660, y + 12, w - 660, 110], e(L.address), {slot: 'address', cls: 't-addr', fs: 100, min: 78, lh: 1, align: 'right'})),
      B.lines(K.line.s, 1, 58, 70), B.agent(D, {h: 106, nf: 60, pf: 58, inline: true, lp: 22})];
    let h = GH.tile(D, id, [0, 0, W, H], {slot: 'hero', hero: true});
    h += sheetBot(W, H, edge, stack(x0, y0, w0, h0, rows, 40));
    // who to call, on a pane in the corner the house leaves free
    const lg = (D.brand || {}).logo;
    if(m !== 'js' && hb.x0 > 500) h += GH.glass([40, 40, 452, lg ? 292 : 196], {level: 2, tone: 'light', r: 40},
      GH.fitbox([72, 56, 388, 82], e(A.name), {slot: 'agent.name', cls: 't-lab', fs: 60, min: 58, lh: 1.2}) + GH.fitbox([72, 138, 388, 82], e(A.phone), {slot: 'agent.phone', cls: 't-body', fs: 60, min: 58, lh: 1.2})
      + (lg ? `<img class="blogo" src="${e(lg)}" alt="" style="position:absolute;left:${u(72)};top:${u(226)};width:${u(388)};height:${u(84)};object-fit:contain;object-position:left center">` : ''));
    return h;
  }

  // ---------- carousel slides (1080 x 1350) ----------
  function slide(D, P, m){
    const S = D.companion.social, c = S.slides[P.photo] || {photo: P.photo, lead: '', s: S[m].line.s}, W = 1080, H = 1350, L = D.listing, F = ohFields(D), J = D.companion.justSold || {};
    if(P.photo === (S.order[m] || [])[0]){
      // the first slide says the moment: the house between two sheets, the status over the sky's reflection
      const k = {W, H, photo: P.photo, top: [], bot: []};
      if(m === 'jl'){ k.top = [B.status(LABEL.jl, 70, 'moment'), B.address(D, 112, 46), B.place(D, 30)]; k.bot = [B.panel(c)]; }
      else if(m === 'oh'){ k.event = true; k.top = [B.status(F.label, 112, 'oh.label'), B.date(F, 80, 46), B.time(F, 58)]; k.bot = [B.address(D, 100, 46), B.panel(c)]; }
      else { k.top = [B.status(LABEL.js, 104, 'moment'), B.address(D, 96, 46)]; k.bot = [B.head(J.ctaHead || 'Thinking about selling?', 60), B.panel(c)]; }
      return between(D, k);
    }
    // every other slide: the room sharp across the image, its reflection under a sheet, the room's chip on the seam
    const th = 930, edge = 884, ch = 76, hi = 80, ph = 2*hi*1.2 + 96, py = edge + ch/2 + 44;
    return GH.tile(D, P.photo, [0, 0, W, th], {slot: 'slide'}) + GH.mirror('slide', 'bottom')
      + sheetBot(W, H, edge, GH.chip(e(c.lead || ''), {slot: 'room.label', fs: 34, h: ch, abs: [56, edge - ch/2]})
        + GH.glass([56, py, W - 112, ph], {level: 1, r: 40}, SOC.sx([100, py + 48, W - 200, 2*hi*1.2], c.s, {T: 2, lo: 44, hi, lh: 1.2, cls: 't-air', slot: 'slide.line'})));
  }

  SOC.build = function(D){
    const P = D.piece || {}, m = P.moment || 'jl', px = P.px || [1080, 1350];
    GH.U = 'px'; GH.K = P.shape === 'pin' ? .5*px[0]/1080 : .5;
    const inner = P.shape === 'slide' ? slide(D, P, m) : momentImage(D, P.shape || 'post', m);
    return `<div class="page" data-page="${e(P.id || '')}" style="width:${px[0]/2}px;height:${px[1]/2}px"><div class="sheetbox" style="left:0;top:0;width:${px[0]/2}px;height:${px[1]/2}px">${inner}</div></div>`;
  };

  // ---------- stand-in lines ----------
  // whole lines from the box's pool (never one already on this image), at the largest size inside lo..hi where they fill the box's
  // line count with every line full; then justified. The block stays centered top to bottom in the room it was given.
  SOC.fitLines = function(D){
    const avoid = new Set(((D.glasshouse || {}).avoid) || []), used = new Set(), issues = [];
    document.querySelectorAll('.sx[data-spool]').forEach(el => {
      const pool = [...new Set(JSON.parse(el.dataset.spool))].filter(s => s && !avoid.has(s) && !used.has(s)).slice(0, 12);
      const T = +el.dataset.lines, lo = +el.dataset.lo, hi = +el.dataset.hi, lhk = +el.dataset.lhk, y = +el.dataset.y, h = +el.dataset.h;
      const set = fs => { el.style.fontSize = u(fs); el.style.lineHeight = u(fs*lhk); el.style.height = u(T*fs*lhk); el.style.top = u(y + (h - T*fs*lhk)/2); };
      if(!pool.length){ issues.push({slot: el.dataset.slot, kind: 'empty-slot', detail: 'no stand-in lines left for this box'}); return; }
      el.style.textAlign = 'left'; el.style.textAlignLast = 'auto';
      // each line's width on one line at the largest size, as a share of the box
      set(hi); el.style.whiteSpace = 'nowrap';
      const nat = s => { el.textContent = s; return GH.measure(el)[0] || 0; };
      const n1 = pool.map(nat), sp = Math.max(0, nat('x x') - nat('xx'));
      el.style.whiteSpace = 'normal';
      const combos = [];
      (function go(start, idx, n){ if(idx.length){ const fsTop = hi*T/n, fsLow = hi*(T - .2)/n; if(fsTop >= lo && fsLow <= hi) combos.push({idx, n, est: Math.min(hi, hi*(T - .04)/n)}); }
        if(idx.length >= 5 || n > T*hi/lo + .2) return;
        for(let i = start; i < pool.length; i++) go(i + 1, idx.concat(i), n + (idx.length ? sp : 0) + n1[i]); })(0, [], 0);
      combos.sort((a, b) => b.est - a.est || a.idx.length - b.idx.length);
      let got = null;
      for(const c of combos.slice(0, 60)){
        el.textContent = c.idx.map(i => pool[i]).join(' ');
        for(let fs = Math.min(hi, Math.ceil(hi*T/c.n*2)/2 + 1); fs >= Math.max(lo, hi*(T - .24)/c.n); fs -= .5){
          set(fs); const f = GH.measure(el); if(f.length > T) continue; if(f.length < T) break;
          if((T > 1 ? Math.min(...f.slice(0, -1)) : 1) >= .86 && f[T - 1] >= .93){ got = {c, fs}; break; }
        }
        if(got) break;
      }
      if(got){ got.c.idx.forEach(i => used.add(pool[i])); el.style.textAlign = 'justify'; el.style.textAlignLast = 'justify'; el.dataset.filled = '1'; }
      else { el.textContent = pool[0]; let fs = hi; set(fs); while(GH.measure(el).length > T && fs > lo){ fs -= .5; set(fs); } used.add(pool[0]);
        issues.push({slot: el.dataset.slot, kind: 'last-line-short', detail: `no set of whole stand-in lines fills ${T} line(s) here between ${lo} and ${hi} px`}); }
    });
    return issues;
  };

  // the carousel: Just Listed every photo in order (up to 19 after the post), Open House 8, Just Sold exactly 2; never the marked photo
  window.SocialSlides = function(D, moment){
    const S = ((D.companion || {}).social) || {}, n = moment === 'js' ? 2 : moment === 'oh' ? 8 : 19;
    return ((S.order || {})[moment] || []).filter(id => id !== 'living' && (D.photos || {})[id] && (D.photos[id].src)).slice(0, n);
  };
})();

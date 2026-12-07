/* Glasshouse: the fold-over's four panels, the two-sided flyer and the Open House flyer. Lengths are pt on a 612 x 792 trim; photos and
   sheets run 9 pt past it (the bleed). Every page is one leading photo, its reflection under a sheet of glass, and panes, chips and
   small sharp photos on the glass (the set's thread: out/new5/glasshouse/NOTES.md). */
(function(){
  const FO = window.FO = {};
  const W = 612, H = 792, B = 9, e = s => GH.esc(s);
  const X = s => e(String(s || '').replace(/\s*x\s*/g, ' × '));
  // a room chip: the room's name and, when the listing's plan gives one, its size
  FO.roomChip = (c, slot, pos, o) => GH.chip(`${e(c.lead)}${c.sz ? `<span style="font-weight:400;margin-left:.7em">${X(c.sz)}</span>` : ''}`, Object.assign({slot, fs: 9, h: 21, tone: 'light'}, pos, o || {}));   // every room label the same light pill (fix pass 12/5)
  // a small sharp photo on the glass, its room chip on its top left corner and its caption under it at the photo's full width
  FO.inset = (D, c, rect, slot, o) => { o = o || {}; const [x, y, w, h] = rect, lh = o.lh || 14.5, n = o.lines == null ? 3 : o.lines;
    return GH.tile(D, c.photo, rect, {slot, r: 14}) + FO.roomChip(c, slot + '.label', {abs: [x + 8, y + 8]})
      + (n ? `<div class="cap" style="${GH.box([x, y + h + (o.gap || 7), w, n*lh])}">` + GH.tx([0, 0, w, n*lh], c.s, {slot, lines: n, fs: o.fs || 9.8, lh, cls: 'a'}) + '</div>' : ''); };
  const facts = D => { const L = D.listing; return GH.facts(L).concat(L.garage ? [L.garage] : []); };
  const sheetTop = (y, inner, o) => GH.glass([-B - 2, -B - 40, W + 2*B + 4, y + B + 40], Object.assign({level: 0, r: [0, 0, 40, 40]}, o || {}), inner);
  const sheetBottom = (y, inner, o) => GH.glass([-B - 2, y, W + 2*B + 4, H - y + B + 40], Object.assign({level: 0, r: [40, 40, 0, 0]}, o || {}), inner);
  const newCard = (D, rect, slot) => { const [x, y, w, h] = rect, items = (D.listing.whatsNew || []);
    return GH.glass(rect, {level: 2, r: 18, tone: 'light'}, `<div class="abs t-lab" data-slot="${slot}.label" data-fixed="1" style="left:${x + 16}pt;top:${y + 8}pt;font-size:10pt;line-height:13pt">What’s new</div>` + GH.chips([x + 14, y + 24, w - 28, h - 31], items, {slot: slot + '.fact', fs: 8.8, h: h < 115 ? 16.5 : 19, gap: h < 115 ? 3.2 : 4.5, tone: 'light'})); };

  // ---------- cover: the house between two sheets of glass ----------
  FO.front = function(D){
    const K = D.sw.front, L = D.listing, y0 = 126;
    let h = GH.tile(D, K.hero, [-B, y0, W + 2*B, 420], {slot: 'front.hero', hero: true, clear: [206 - y0, y0 + 420 - 486]}) + GH.mirror('front.hero', 'top') + GH.mirror('front.hero', 'bottom');
    h += sheetTop(206, GH.chip(e([L.neighborhood, GH.place(L)].filter(Boolean).join('  ·  ')), {slot: 'front.place', fs: 9.5, h: 22, abs: [28, 24]})
      + GH.fitbox([28, 52, 556, 96], e(L.address), {slot: 'front.address', cls: 't-addr', fs: 68, min: 30, lh: 1})
      + GH.chips([28, 154, 556, 27], facts(D), {slot: 'front.fact', fs: 10, h: 27, gap: 7}));
    h += sheetBottom(486, GH.fitbox([28, 504, 556, 76], e(K.head), {slot: 'front.head', fs: 31, min: 16, lines: 2, lh: 1.16})
      + GH.tx([28, 592, 268, 174], K.intro.s, {slot: 'front.intro1', fs: 10.8, lh: 16.5}) + GH.tx([316, 592, 268, 174], K.more.s, {slot: 'front.intro2', fs: 10.8, lh: 16.5}));
    return h;
  };

  // ---------- inside spread: one horizon, one sheet of glass across the fold ----------
  FO.left = function(D){
    const K = D.sw.left, G = 3.6;
    let h = GH.tile(D, K.hero.photo, [-B, -B, W + B - G, 452], {slot: 'left.hero'}) + GH.mirror('left.hero', 'bottom');
    h += FO.roomChip(K.hero, 'left.hero.label', {abs: [28, 26]}, {fs: 10, h: 24});
    h += GH.glass([28, 318, 282, 108], {level: 1}, GH.fitbox([46, 330, 246, 84], e(K.head), {slot: 'left.head', fs: 27, min: 14, lines: 3, lh: 1.16}));
    h += sheetBottom(404, GH.tx([28, 452, 268, 198], K.intro.s, {slot: 'left.intro', fs: 10.5, lh: 15.5})
      + FO.inset(D, K.side, [316, 426, 268, 163], 'left.cap1', {lines: 4})
      + newCard(D, [28, 660, 556, 108], 'left.new'), {r: [40, 0, 0, 0]});
    return h;
  };
  FO.right = function(D){
    const K = D.sw.right, G = 3.6;
    let h = GH.tile(D, K.hero.photo, [G, -B, W + B - G, 452], {slot: 'right.hero'}) + GH.mirror('right.hero', 'bottom');
    h += FO.roomChip(K.hero, 'right.hero.label', {abs: [28, 26]}, {fs: 10, h: 24});
    h += GH.glass([302, 318, 282, 108], {level: 1}, GH.fitbox([320, 330, 246, 84], e(K.head), {slot: 'right.head', fs: 27, min: 14, lines: 3, lh: 1.16}));
    const xs = [28, 219, 410];
    h += sheetBottom(404, K.rooms.map((c, i) => FO.inset(D, c, [xs[i], 436, 174, 124], 'right.cap' + (i + 1), {lines: 4})).join('')
      + GH.tx([28, 632, 268, 139.5], K.story.s, {slot: 'right.story1', fs: 10.5, lh: 15.5}) + GH.tx([316, 632, 268, 139.5], K.more.s, {slot: 'right.story2', fs: 10.5, lh: 15.5}), {r: [0, 40, 0, 0]});
    return h;
  };

  // ---------- back (and the flyer's back): the yard, then the listing's plan and every room's size on the glass ----------
  // 12/6 versions. The plan area at (x, y), h tall, under a sheet that starts at sy. One level: exactly as approved (one image, h tall, as
  // wide as its shape). Two to four levels (a multi-story listing): every level side by side at one height, each level's name under it,
  // the row no wider than maxW. No plan: a sharp room photo takes the plan's place, its chip on it and its own caption at its full width.
  // Returns {pw: the width used, under: the plan images under the glass, inner: what sits on the glass}.
  FO.planArea = (D, x, y, h, sy, maxW, pw1, top, slot) => {
    const lvs = ((D.plan || {}).levels || []).filter(l => l && l.src), img = (lv, l, t, w, hh) => `<img data-plan="1" data-slot-plan="plan" src="${e(lv.src)}" alt="" style="position:absolute;left:${l + B + 2}pt;top:${t - sy}pt;width:${w}pt;height:${hh}pt;mix-blend-mode:multiply">`;
    if(lvs.length === 1) return {pw: pw1, under: img(lvs[0], x, y, pw1, h), inner: ''};
    if(!lvs.length){ const pw = Math.min(maxW, pw1), lh = 14.5;
      return {pw, under: '', inner: top ? FO.inset(D, top, [x, y, pw, h - 3*lh - 7], slot, {gap: 7, lines: 3, lh}) : ''}; }
    const gap = 12, labH = 15, ws = lvs.map(l => (l.w || 4)/(l.h || 3)); let ih = h - labH;
    const k = Math.min(1, (maxW - gap*(lvs.length - 1))/(ih*ws.reduce((a, b) => a + b, 0))); ih *= k;
    const pw = Math.round(ih*ws.reduce((a, b) => a + b, 0) + gap*(lvs.length - 1)), t0 = y + (h - ih - labH)/2; let cx = x, under = '';
    lvs.forEach((lv, i) => { const w = ih*ws[i]; under += img(lv, cx, t0, +w.toFixed(2), +ih.toFixed(2))
      + `<div class="abs t-lab" data-slot="plan.level${i + 1}" data-fixed="1" style="left:${(cx - 6 + B + 2).toFixed(2)}pt;top:${(t0 + ih + 3 - sy).toFixed(2)}pt;width:${(w + 12).toFixed(2)}pt;text-align:center;font-size:9pt;line-height:12pt;white-space:nowrap">${e(lv.name || '')}</div>`; cx += w + gap; });
    return {pw, under, inner: ''}; };
  FO.planFine = D => (((D.plan || {}).levels || []).length ? 'Floor plan as the listing gives it.' : 'Room sizes as the listing gives them.');
  FO.plan = (D, rect) => { const lv = ((D.plan || {}).levels || [])[0]; if(!lv) return '';
    return GH.glass(rect, {level: 2, r: 16, tone: 'light', cls: 'planpane', raw: true}, `<img data-plan="1" data-slot-plan="plan" src="${e(lv.src)}" alt="" style="position:absolute;left:0;top:0;width:100%;height:100%;border-radius:inherit">`); };
  FO.roomTable = (D, rect, slot, fs) => { const [x, y, w, h] = rect, rooms = D.listing.rooms || [];
    return GH.glass(rect, {level: 2, r: 16, tone: 'light'}, `<div class="abs t-lab" data-slot="${slot}.label" data-fixed="1" style="left:${x + 16}pt;top:${y + 11}pt;font-size:10pt;line-height:13pt">Room sizes</div>`
      + `<div class="rt" style="${GH.box([x + 16, y + 30, w - 32, h - 40])}font-size:${fs || 9.6}pt">${rooms.map((r, i) => `<div class="r"><b data-slot="${slot}.room${i + 1}" data-fixed="1">${e(r.name)}</b><span data-slot="${slot}.size${i + 1}" data-fixed="1">${X(r.size)}</span></div>`).join('')}</div>`); };
  FO.back = function(D, o){
    o = o || {}; const K = o.flyer ? D.companion.flyer.back : D.sw.back, L = D.listing, pre = o.flyer ? 'fback' : 'back', side = o.flyer ? K.photos[0] : K.side;
    const lv = ((D.plan || {}).levels || [])[0] || {w: 4, h: 3}, PA = FO.planArea(D, 28, 308, 268, 246, 364, Math.round(268*lv.w/lv.h), K.top, pre + '.top'), pw = PA.pw;
    let h = GH.tile(D, K.hero.photo, [-B, -B, W + 2*B, 318], {slot: pre + '.hero'}) + GH.mirror(pre + '.hero', 'bottom');
    h += FO.roomChip(K.hero, pre + '.hero.label', {abs: [28, 26]}, {fs: 10, h: 24});
    const src = L.sqftSource ? ` ${Number(L.sqft).toLocaleString('en-US')} square feet per ${L.sqftSource}.` : '';
    h += sheetBottom(246, GH.fitbox([28, 258, 556, 44], e(o.flyer ? K.head : D.plan ? 'Floor plan and room sizes' : 'Room sizes'), {slot: pre + '.head', fs: 28, min: 14, lh: 1.1})
      + PA.inner + FO.roomTable(D, [28 + pw + 12, 308, 556 - pw - 12, 268], pre + '.rooms')
      + GH.tile(D, side.photo, [28, 588, 132, 88], {slot: pre + '.cap1', r: 14}) + FO.roomChip({lead: side.lead}, pre + '.cap1.label', {abs: [36, 596]})
      + GH.tx([174, 588, 410, 88], (K.about || side).s, {slot: pre + '.about', fs: 10.5, lh: 15.5})
      + `<div class="fine" data-slot="${pre}.fine" data-fine="1" data-fixed="1" style="left:28pt;top:681pt;width:556pt;text-align:center">${FO.planFine(D)}${e(src)} ${e((D.companion || {}).fineprint || '')}</div>`
      + GH.card(D, [28, 696, 556, 72], {opts: {layout: 'panel', size: 'half'}}), {under: PA.under});
    return h;
  };

  // ---------- flyer front (owner 12/5 review: more like the cover): the house between two sheets of glass, the grayed photo behind,
  // the sharp house on top; the address in the cover's type on the top sheet; the headline and the full write-up on the bottom sheet,
  // the listing's "what's new" at its foot. No contact block and no broker logo on a flyer front.
  FO.flyerFront = function(D){
    const K = D.companion.flyer.front, L = D.listing, y0 = 120;
    let h = GH.tile(D, K.hero, [-B, y0, W + 2*B, 344], {slot: 'flyer.hero', hero: true, clear: [204 - y0, y0 + 344 - 440]}) + GH.mirror('flyer.hero', 'top') + GH.mirror('flyer.hero', 'bottom');
    h += sheetTop(204, GH.chip(e([L.neighborhood, GH.place(L)].filter(Boolean).join('  ·  ')), {slot: 'flyer.place', fs: 9.5, h: 22, abs: [28, 24]})
      + GH.fitbox([28, 52, 556, 96], e(L.address), {slot: 'flyer.address', cls: 't-addr', fs: 68, min: 30, lh: 1})
      + GH.chips([28, 154, 556, 27], facts(D), {slot: 'flyer.fact', fs: 10, h: 27, gap: 7}));
    h += sheetBottom(440, GH.fitbox([28, 456, 556, 70], e(K.head), {slot: 'flyer.head', fs: 29, min: 16, lines: 2, lh: 1.16})
      + GH.tx([28, 534, 268, 124], K.intro.s, {slot: 'flyer.intro1', fs: 10.5, lh: 15.5}) + GH.tx([316, 534, 268, 124], K.more.s, {slot: 'flyer.intro2', fs: 10.5, lh: 15.5})
      + newCard(D, [28, 666, 556, 104], 'flyer.new').replace('data-level="2"', 'data-level="1"'));
    return h;
  };
  // ---------- flyer back (owner 12/5 review: photos instead of the write-up): the yard sharp across the top, its reflection under the
  // glass; the listing's own plan, larger and near the top, with every room's size in a tight table beside it; a row of sharp room
  // photos, each with its full-width caption; the half-height contact block.
  FO.flyerBack = function(D){
    const K = D.companion.flyer.back, L = D.listing, pre = 'fback', xs = [28, 219, 410];
    // owner 12/6 review: the back-of-house photo bigger and more prominent (190 to 250 pt tall); the plan and the room sizes table
    // smaller to make the room (plan 300 to 240 pt tall; the table narrower beside it, its type 11.6 to 12 pt so each row runs its
    // width, still every room in tight rows)
    const lv = ((D.plan || {}).levels || [])[0] || {w: 4, h: 3}, ph = 240, sy = 208, py = sy + 46;
    const PA = FO.planArea(D, 28, py, ph, sy, 372, Math.min(372, Math.round(ph*lv.w/lv.h)), K.top, pre + '.top'), pw = PA.pw;
    let h = GH.tile(D, K.hero.photo, [-B, -B, W + 2*B, 250], {slot: pre + '.hero', hero: true}) + GH.mirror(pre + '.hero', 'bottom');
    h += FO.roomChip(K.hero, pre + '.hero.label', {abs: [28, 26]}, {fs: 10, h: 24});
    const src = L.sqftSource ? ` ${Number(L.sqft).toLocaleString('en-US')} square feet per ${L.sqftSource}.` : '';
    h += sheetBottom(sy, GH.fitbox([28, sy + 10, 556, 30], D.plan ? 'Floor plan and room sizes' : 'Room sizes', {slot: pre + '.head', fs: 24, min: 14, lh: 1.1})
      + PA.inner + FO.roomTable(D, [28 + pw + 12, py, 556 - pw - 12, ph], pre + '.rooms', 12)
      + K.photos.map((c, i) => FO.inset(D, c, [xs[i], 504, 174, 120], pre + '.cap' + (i + 1), {gap: 7, lines: 3})).join('')
      + `<div class="fine" data-slot="${pre}.fine" data-fine="1" data-fixed="1" style="left:28pt;top:681pt;width:556pt;text-align:center">${FO.planFine(D)}${e(src)} ${e((D.companion || {}).fineprint || '')}</div>`
      + GH.card(D, [28, 696, 556, 72], {opts: {layout: 'panel', size: 'half'}}), {under: PA.under});
    return h;
  };

  // ---------- Open House flyer: the event on a pane over the lawn, the date the largest words on the page ----------
  FO.ohFields = D => { const O = D.openHouse || {}, dt = O.date ? new Date(O.date + 'T12:00:00') : null;
    const t12 = t => { if(!t) return ''; const [hh, mm] = t.split(':').map(Number), h12 = ((hh + 11) % 12) + 1; return h12 + ':' + String(mm).padStart(2, '0'); };
    const ap = t => +String(t || '0').split(':')[0] >= 12 ? 'PM' : 'AM';
    return {label: O.kind === 'realtor' ? 'REALTOR® Open House' : 'Open House',
      date: dt ? dt.toLocaleDateString('en-US', {weekday: 'long', month: 'long', day: 'numeric'}) : '',
      time: O.timeText || (O.start ? (ap(O.start) === ap(O.end || O.start) ? `${t12(O.start)} to ${t12(O.end)} ${ap(O.start)}` : `${t12(O.start)} ${ap(O.start)} to ${t12(O.end)} ${ap(O.end)}`) : ''),
      extra: O.kind === 'realtor' ? [O.refreshments, O.note].filter(Boolean).join('  ·  ') : ''}; };
  FO.openHouse = function(D){
    const K = D.companion.openhouse, L = D.listing, F = FO.ohFields(D), xs = [28, 219, 410];
    let h = GH.tile(D, K.hero, [-B, -B, W + 2*B, 354], {slot: 'oh.hero', hero: true}) + GH.mirror('oh.hero', 'bottom');
    // "Open House" the largest line, the date second (still above the address), the time third (fix pass 12/5)
    const lf = F.label.length > 12 ? 30 : 44, yD = 190 + lf*1.1, yT = yD + 36, yE = yT + 22;
    h += GH.glass([24, 186, 376, yE - 186 + (F.extra ? 14 : 0) + 6], {level: 1, style: 'border:1px solid transparent;'}, `<div class="abs" style="left:42pt;top:190pt;display:flex;align-items:center;height:${lf*1.1}pt"><span class="chip-dot" style="display:inline-block;width:14pt;height:14pt;border-radius:50%;background:var(--gh-accent);margin-right:10pt"></span><span class="t-lab" data-slot="oh.label" data-fixed="1" style="font-size:${lf}pt;line-height:${lf*1.1}pt;letter-spacing:0">${e(F.label)}</span></div>`
      + `<div class="abs t-air" data-slot="oh.date" data-fixed="1" style="left:42pt;top:${yD}pt;font-size:33pt;line-height:36pt;white-space:nowrap">${e(F.date)}</div>`
      + `<div class="abs" data-slot="oh.time" data-fixed="1" style="left:42pt;top:${yT}pt;font-size:18.5pt;line-height:22pt;font-weight:500;white-space:nowrap">${e(F.time)}</div>`
      + (F.extra ? `<div class="abs" data-slot="oh.note" data-fixed="1" style="left:42pt;top:${yE}pt;font-size:9.5pt;line-height:13pt;white-space:nowrap">${e(F.extra)}</div>` : ''));
    h += sheetBottom(312, GH.fitbox([28, 326, 556, 42], e(L.address), {slot: 'address', cls: 't-addr', fs: 32, min: 20, lh: 1})
      + GH.chips([28, 372, 556, 24], [L.neighborhood].concat(facts(D)).filter(Boolean), {slot: 'oh.fact', fs: 9.2, h: 24, gap: 6})
      + GH.fitbox([28, 404, 556, 36], e(K.head), {slot: 'ohf.head', fs: 24, min: 14, lh: 1.1})
      + GH.tx([28, 446, 268, 64], K.intro.s, {slot: 'ohf.intro1', fs: 10.5, lh: 15.5}) + GH.tx([316, 446, 268, 64], K.more.s, {slot: 'ohf.intro2', fs: 10.5, lh: 15.5})
      + K.row.map((c, i) => FO.inset(D, c, [xs[i], 520, 174, 122], 'ohf.cap' + (i + 1), {gap: 6})).join('')
      + GH.card(D, [28, 696, 556, 72], {opts: {layout: 'panel', size: 'half'}}));
    return h;
  };
})();

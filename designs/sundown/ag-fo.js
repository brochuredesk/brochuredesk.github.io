/* BrochureDesk · Sundown · the 11 x 17 fold-over, four upright 8.5 x 11 panels (612 x 792 pt, 9 pt bleed).
   FRONT  the hero full bleed from the top, melting down into the night; the street set over the melt; the horizon line with the
          facts hanging under it; the headline and opening beside a room that glows in from the corner. No agent, no brokerage.
   LEFT   the kitchen full bleed across the top, its name over the melt; under the horizon the write-up beside a second room; the
          listing's "what's new" as one line of italic notes across the foot.
   RIGHT  the same horizon carried across the fold: two rooms hang from the top edge, the write-up between; under the line the
          primary room rises full bleed from the foot, its name in the melt.
   BACK   the listing's own plan, large, with every room's size in tight rows beside it; under the horizon two photos that bleed
          off the sides; the half-height contact card.
   Each face returns {html, glows}: the glows are the field (AG.bg), set on the page itself. */
(function(){
  const FO = window.FO = {}, esc = AG.esc;
  const label = (c, D) => (c && c.lead) || '';
  const NS = 'font-weight:400;text-shadow:0 0 30pt rgba(8,8,20,.75),0 0 16pt rgba(8,8,20,.9),0 0 6pt rgba(8,8,20,.8),0 0 2pt rgba(8,8,20,.6)';   // the house number sits on the photo's melt
  // a small room: the photo, its name in caps over the melt, its caption under it filling the photo's width
  FO.tile = (D, slot, c, box, o) => { o = o || {}; const [x, y, w, h] = box, cx = o.cx != null ? o.cx : x, cw = o.cw || w, lines = o.lines || 3;
    return AG.ph(D, c.photo, box, slot, {melt: Object.assign({bottom: .3}, o.melt || {}), focus: o.focus}) +
      AG.t(slot + '.label', (o.lx != null ? o.lx : cx), y + h - 22, esc(label(c)), {cls: 'ag-k w on'}) +
      AG.para(slot + '.cap', cx, y + h + 8, cw, lines, c, {cls: 'ag-c'}); };

  FO.front = D => { const L = D.listing || {}, K = (D.sw || {}).front || {}, S = AG.street(L); let h = '';
    h += AG.ph(D, (D.sw || {}).hero || 'front', [-9, -9, 630, 421], 'front.hero', {melt: {bottom: .29}});
    // the address block (owner 12/6/2026): the house number larger, still under the street name; the street a little smaller; the
    // neighborhood line under the street, larger
    h += AG.t('address', 33, 278, `<span class="ag-n ag-no" style="display:block;font-size:40pt;line-height:42pt;margin-left:3pt;${NS}">${esc(S.no)}</span><span class="ag-d on" data-fit="48" style="display:block;font-size:72pt;line-height:66pt;width:560pt">${esc(S.st)}</span>`, {w: 566, style: 'white-space:nowrap'});
    h += AG.t('front.place', 37, 391, esc([L.neighborhood, AG.place(L)].filter(Boolean).join('  ·  ')), {cls: 'ag-k w on ag-hood', w: 540, attrs: 'data-fit="9.5"', style: 'font-size:12.5pt;line-height:16pt;letter-spacing:.22em'});
    h += AG.hz(-9, 420, 630);
    h += AG.factRow(D, 36, 434, 540, {fn: 25});
    h += AG.t('front.head', 36, 474, esc(K.headline), {cls: 'ag-h', w: 540, attrs: 'data-snug="540"', style: 'font-size:21pt;line-height:26pt'});
    h += AG.ph(D, K.side.photo, [330, 512, 291, 289], 'front.side', {melt: {left: .34, top: .2}, focus: '.72,.5'});
    h += AG.para('front.intro', 36, 514, 270, 15, K.intro);
    return {html: h, glows: [['violet', 60, 600, 420, 330, .85], ['rose', 300, 450, 330, 150, .5], ['ember', 600, 800, 330, 260, .7]]}; };

  // the inside spread is one field: glows are given in spread coordinates (the left page 0-612, the right 612-1224)
  FO.SPREAD = [['violet', 90, 600, 430, 330, .85], ['rose', 610, 770, 420, 200, .62], ['violet', 1100, 250, 420, 300, .8], ['rose', 640, 330, 300, 190, .45], ['ember', 330, 770, 300, 120, .5]];
  FO.left = D => { const L = D.listing || {}, K = (D.sw || {}).left || {}; let h = '';
    h += AG.ph(D, K.hero.photo, [-9, -9, 617, 429], 'left.hero', {melt: {bottom: .36, right: .07}});
    h += AG.t('left.kicker', 37, 314, esc(L.address || ''), {cls: 'ag-k w on'});
    h += AG.t('left.hero.name', 33, 338, esc(label(K.hero)), {cls: 'ag-d on', w: 560, attrs: 'data-fit="44"', style: 'font-size:78pt;line-height:76pt'});
    h += AG.hz(-9, 420, 621);
    h += AG.para('left.hero', 36, 438, 256, 15, K.hero);
    h += FO.tile(D, 'left.photo1', K.a, [312, 440, 296, 190], {cx: 312, cw: 272, lx: 324});
    h += AG.t('left.new.kicker', 36, 675, esc(K.newTitle || 'What’s new'), {cls: 'ag-k'});
    h += AG.notes(D, 'left.new', 36, 690, 548, 80, {max: 17, min: 11});
    return {html: h, glows: FO.SPREAD.map(g => g.slice())}; };
  FO.right = D => { const L = D.listing || {}, K = (D.sw || {}).right || {}; let h = '';
    h += FO.tile(D, 'right.photo1', K.a, [4, -9, 250, 214], {cx: 28, cw: 218, lx: 28});
    h += FO.tile(D, 'right.photo2', K.b, [262, -9, 359, 214], {cx: 268, cw: 316, lx: 274});
    h += AG.para('right.more', 28, 252.2, 218, 12, K.more, {cls: 'ag-c'});   // continues the caption above in the same type: one write-up
    h += AG.t('right.kicker', 268, 271, esc([L.neighborhood, L.city].filter(Boolean).join('  ·  ')), {cls: 'ag-k'});
    h += AG.t('right.head', 267, 288, esc(K.headline), {cls: 'ag-h', w: 316, attrs: 'data-snug="316"', style: 'font-size:22pt;line-height:27pt'});
    h += AG.para('right.hero', 268, 332, 316, 5, K.hero);
    h += AG.hz(-9, 420, 630);
    h += AG.ph(D, K.hero.photo, [4, 486, 617, 315], 'right.hero', {melt: {top: .5}, focus: '.5,1'});   // 12/5: the lighter melt still covers the ceiling fan under the room name   // cropped from the floor up and set lower, so the room name sits in the field, never on the ceiling fixtures
    h += AG.t('right.hero.kicker', 30, 428, esc(L.address || ''), {cls: 'ag-k w on'});
    h += AG.t('right.hero.name', 26, 442, esc(label(K.hero)), {cls: 'ag-d on', w: 560, attrs: 'data-fit="36"', style: 'font-size:62pt;line-height:62pt'});
    return {html: h, glows: FO.SPREAD.map(g => [g[0], g[1] - 612, g[2], g[3], g[4], g[5]])}; };

  FO.back = D => { const L = D.listing || {}, K = (D.sw || {}).back || {}, issues = []; let h = '';
    const lvl = ((D.plan || {}).levels || [])[0] || {};
    h += AG.t('back.kicker', 28, 34, esc(L.address || ''), {cls: 'ag-k'});
    h += AG.t('back.title', 25, 52, 'The floor plan', {cls: 'ag-d', w: 360, style: 'font-size:42pt;line-height:44pt'});
    const Z = AG.planZone(D, 28, 112, 352, 286, 404, 180, 22), pl = Z.pl, S = Z.slack; h += pl.html; issues.push(...pl.issues); window.planIssues = pl.issues;
    h += AG.t('back.rooms.kicker', Z.colX, 60, 'Room sizes', {cls: 'ag-k'});
    const tf = AG.tableFill(D, 78, 112 + Z.h, 14, 17.4, 13.4), rt = AG.rooms(D, 'back.rooms', Z.colX, 78, Z.colW, tf.rowH, 1); h += rt.html;
    if(tf.lines) h += AG.para('back.intro', Z.colX, 78 + rt.h + 14, Z.colW, tf.lines, K.intro, {cls: 'ag-c', lh: tf.lh, attrs: 'data-under-table="1"'});   // fills down to the plan's bottom
    h += AG.t('back.plannote', 28, 400 - S, esc((D.plan || {}).source ? `${D.plan.source} Sizes are approximate.` : 'Sizes are approximate.'), {cls: 'ag-fine', attrs: 'data-fine="1"', w: Z.w});
    h += AG.hz(-9, 420 - S, 630);
    h += FO.tile(D, 'back.photo1', K.a, [-9, 429 - S, 318, 186 + S], {cx: 28, cw: 270, lx: 28});   // a shorter plan zone hands its height to the photos
    h += FO.tile(D, 'back.photo2', K.b, [315, 429 - S, 306, 186 + S], {cx: 326, cw: 258, lx: 326});
    h += AG.card(D, [27, 676, 558, 70], {layout: 'panel', size: 'half', grow: 6, bottomGap: .5});
    h += AG.t('fineprint', 27, 752, esc(AG.fine(D)), {cls: 'ag-fine', attrs: 'data-fine="1" data-lines="1"', w: 558, style: 'text-align:center;white-space:nowrap'});
    return {html: h, issues, glows: [['violet', 200, 250, 430, 330, .8], ['rose', 590, 380, 280, 200, .5], ['ember', 60, 730, 320, 150, .5], ['violet', 620, 700, 260, 200, .5]]}; };
})();

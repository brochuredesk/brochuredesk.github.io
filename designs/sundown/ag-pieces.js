/* BrochureDesk · Sundown · the single pieces. Each builder returns {W, H, html, glows, issues}; piece.html frames it (AG.frame).
   FLYER FRONT   the street set in the night sky at the top; the hero's own sky melts up into it; the horizon with the facts; the
                 headline and two columns of write-up. No agent, no brokerage.
   FLYER BACK    the listing's plan, large, every room's size in tight rows beside it; three rooms under the horizon; the listing's
                 "what's new" as a line of notes; the half-height contact card.
   OPEN HOUSE    the hero from the top; the date, the largest type on the page, set over its melt with the time; the street, the
                 facts, three rooms, the contact card.
   JUST LISTED   front: the hero full bleed, the words over the melting lawn, the street and facts on the horizon.
                 back: a room from the top left corner; the horizon runs the whole card, between the postage box and the address
                 block, with the facts hanging under it on the mail side; write-up, what's new, the contact row.
   JUST SOLD     front: its own composition, the words in the night sky over the house. back: a seller's card: no features.
   SIGN-IN       landscape: the house melting in the top left corner, "Please sign in", the ruled rows.
   FEEDBACK      the same hand at card size. */
(function(){
  const PC = window.PC = {}, esc = AG.esc, sh = 'text-shadow:0 0 28pt rgba(8,8,20,.7),0 0 14pt rgba(8,8,20,.9),0 0 5pt rgba(8,8,20,.8),0 0 2pt rgba(8,8,20,.6)';   // 12/6: a wider glow, since the shorter melt leaves more photo under the street and facts
  const lead = c => (c && c.lead) || '';
  const tile = (D, slot, c, box, o) => { o = o || {}; const [x, y, w, h] = box, lines = o.lines || 3;
    return AG.ph(D, c.photo, box, slot, {melt: Object.assign({bottom: .3}, o.melt || {}), focus: o.focus}) +
      AG.t(slot + '.label', x + (o.lx || 10), y + h - 21, esc(lead(c)), {cls: 'ag-k w', style: sh}) +
      AG.para(slot + '.cap', o.cx != null ? o.cx : x, y + h + 7, o.cw || w, lines, c, {cls: 'ag-c'}); };
  const placeLine = L => [L.neighborhood, AG.place(L)].filter(Boolean).join('  ·  ');

  // ---------------------------------------------------------------- two-sided flyer
  PC.flyerFront = D => { const L = D.listing || {}, K = (D.sw || {}).flyer || {}, S = AG.street(L); let h = '';
    // the address block (owner 12/6/2026): number larger, street a little smaller, the neighborhood line under the street, larger
    h += AG.t('address', 33, 28, `<span class="ag-n ag-no" style="display:block;font-size:38pt;line-height:39pt;margin-left:3pt">${esc(S.no)}</span><span class="ag-d" data-fit="48" style="display:block;font-size:69pt;line-height:62pt;width:546pt">${esc(S.st)}</span>`, {w: 552, style: 'white-space:nowrap'});
    h += AG.t('front.place', 37, 134, esc(placeLine(L)), {cls: 'ag-k ag-hood', w: 540, attrs: 'data-fit="9.5"', style: 'font-size:12.5pt;line-height:16pt;letter-spacing:.22em'});
    h += AG.ph(D, (K.intro || {}).photo || 'front', [0, 152, 612, 444], 'front.hero', {melt: {top: .27, bottom: .13}});
    h += AG.hz(0, 600, 612);
    h += AG.factRow(D, 36, 612, 540, {fn: 23});
    h += AG.t('front.head', 36, 648, esc(K.headline), {cls: 'ag-h', w: 540, attrs: 'data-snug="540"', style: 'font-size:19.5pt;line-height:25pt'});
    h += AG.para('front.intro', 36, 680, 261, 5, K.intro);
    h += AG.para('front.more', 315, 680, 261, 5, K.more);
    return {W: 612, H: 792, html: h, glows: [['violet', 470, 80, 420, 230, .75], ['rose', 120, 150, 330, 190, .4], ['violet', 120, 720, 420, 200, .8], ['ember', 560, 760, 300, 170, .5]]}; };

  PC.flyerBack = D => { const L = D.listing || {}, K = ((D.sw || {}).flyer || {}).back || {}, issues = []; let h = '';
    h += AG.t('back.kicker', 37, 40, esc(L.address || ''), {cls: 'ag-k'});
    h += AG.t('back.title', 33, 56, 'The floor plan', {cls: 'ag-d', w: 340, style: 'font-size:38pt;line-height:40pt'});
    const Z = AG.planZone(D, 36, 108, 336, 258, 394, 182, 22), pl = Z.pl, S = Z.slack; h += pl.html; issues.push(...pl.issues); window.planIssues = pl.issues;
    h += AG.t('back.rooms.kicker', Z.colX, 60, 'Room sizes', {cls: 'ag-k'});
    const tf = AG.tableFill(D, 78, 108 + Z.h, 12, 17.4, 13.4), rt = AG.rooms(D, 'back.rooms', Z.colX, 78, Z.colW, tf.rowH, 1); h += rt.html;
    if(tf.lines) h += AG.para('back.intro', Z.colX, 78 + rt.h + 12, Z.colW, tf.lines, K.intro, {cls: 'ag-c', lh: tf.lh, attrs: 'data-under-table="1"'});   // fills down to the plan's bottom
    h += AG.t('back.plannote', 36, 371 - S, esc((D.plan || {}).source ? `${D.plan.source} Sizes are approximate.` : 'Sizes are approximate.'), {cls: 'ag-fine', attrs: 'data-fine="1"', w: Math.max(340, Z.w)});
    h += AG.hz(0, 390 - S, 612);
    const TW = 174, TG = 9;   // a shorter plan zone hands its height to the photo row
    ['a', 'b', 'c'].forEach((k, i) => { if(K[k]) h += tile(D, `back.photo${i + 1}`, K[k], [36 + i * (TW + TG), 400 - S, TW, 132 + S], {lines: 4}); });
    h += AG.notes(D, 'back.new', 36, 610, 540, 62, {max: 15, min: 10, label: 'What’s new'});
    h += `<div class="ag-rule" style="left:36pt;top:673.5pt;width:540pt;height:1.5pt"></div>`;   // the contact row's own top rule, as the room rows are ruled
    h += AG.card(D, [36, 678, 540, 70], {layout: 'panel', size: 'half', grow: 0, bottomGap: .5});
    h += AG.t('fineprint', 36, 751, esc(AG.fine(D)), {cls: 'ag-fine', attrs: 'data-fine="1" data-lines="1"', w: 540, style: 'text-align:center;white-space:nowrap'});
    return {W: 612, H: 792, html: h, issues, glows: [['violet', 190, 240, 420, 320, .8], ['rose', 590, 360, 280, 200, .5], ['ember', 80, 640, 330, 130, .5], ['violet', 600, 660, 280, 170, .5]]}; };

  // ---------------------------------------------------------------- Open House flyer
  PC.openHouse = D => { const L = D.listing || {}, K = (D.companion || {}).oh || {}, O = AG.openHouse(D); let h = '';
    h += AG.ph(D, (K.intro || {}).photo || 'front', [0, 0, 612, 372], 'oh.hero', {melt: {bottom: .44}});
    h += AG.t('oh.place', 37, 210, esc(L.neighborhood || L.city || ''), {cls: 'ag-k w', style: 'text-shadow:0 0 5pt rgba(8,8,20,.9),0 0 2pt rgba(8,8,20,.8)'});   // over the lawn, short enough to stay clear of the drive
    h += AG.t('oh.label', 37, 226, esc(O.label), {cls: 'ag-k w', style: `font-size:20.5pt;line-height:24pt;letter-spacing:.3em;${sh}`});
    h += AG.t('oh.date', 32, 254, esc(O.long), {cls: 'ag-d on', w: 560, attrs: 'data-fit="44"', style: 'font-size:63pt;line-height:66pt'});
    h += AG.t('oh.time', 37, 324, esc(O.time), {cls: 'ag-n', style: `font-size:27pt;line-height:32pt;${sh}`});
    h += AG.hz(0, 380, 612);
    h += AG.t('address', 34, 394.5, esc(L.address || ''), {cls: 'ag-d', w: 268, attrs: 'data-fit="18"', style: 'font-size:30pt;line-height:36pt;white-space:nowrap'});
    h += AG.t('oh.city', 37, 439, esc(AG.place(L)), {cls: 'ag-k w', w: 265, style: 'font-size:9pt;line-height:12pt'});
    h += AG.para('oh.intro', 315, 394, 261, 4, K.intro, {cls: 'ag-c'});
    const TW = 174, TG = 9;
    ['a', 'b', 'c'].forEach((k, i) => { if(K[k]) h += tile(D, `oh.photo${i + 1}`, K[k], [36 + i * (TW + TG), 458, TW, 118], {lines: 4}); });
    h += AG.factRow(D, 36, 646, 540, {fn: 23});
    h += AG.card(D, [36, 678, 540, 70], {layout: 'panel', size: 'half', grow: 0, bottomGap: .5});
    h += AG.t('fineprint', 36, 751, esc(AG.fine(D)), {cls: 'ag-fine', attrs: 'data-fine="1" data-lines="1"', w: 540, style: 'text-align:center;white-space:nowrap'});
    return {W: 612, H: 792, html: h, glows: [['violet', 100, 470, 430, 240, .8], ['rose', 580, 430, 300, 190, .5], ['ember', 90, 720, 320, 130, .45], ['violet', 600, 700, 280, 170, .5]]}; };

  // ---------------------------------------------------------------- postcards
  const mail = (D, W, H) => { const dx = W - 648, MP = 5, Z = {postage: [552 + dx, 12, 84, 98.25], address: [405 + dx, 187.5, 240, 112.5], barcode: [306 + dx, 387, 342, 45]}; let h = '';
    const pnl = (x, y, w, hh) => `<div class="mailp" data-mail-panel="1" data-mail="1" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${hh}pt;z-index:6"></div>`;
    h += pnl(Z.postage[0] - MP, Z.postage[1] - MP, Z.postage[2] + 2 * MP, Z.postage[3] + 2 * MP) + pnl(Z.address[0] - MP, Z.address[1] - MP, Z.address[2] + 2 * MP, Z.address[3] + 2 * MP) + pnl(Z.barcode[0] - MP, Z.barcode[1] - MP, Z.barcode[2] + 2 * MP, Z.barcode[3] + 2 * MP);
    const b = D.brand || {}, ret = [b.brokerage || ''].concat([].concat(b.returnAddress || b.address || []).flatMap(a => String(a).split('\n'))).filter(Boolean).slice(0, 3), rx = Z.address[0];
    h += `<div class="ag-return" data-small="1" data-fine="1" data-fixed="1" data-slot="back.return" style="text-shadow:0 0 6pt rgba(8,8,20,.95),0 0 2pt rgba(8,8,20,.9);left:${rx}pt;top:15pt;width:${Z.postage[0] - 12 - rx}pt;text-align:right"><b>${esc(ret[0] || '')}</b>${ret.slice(1).map(t => '<br>' + esc(t)).join('')}</div>`;
    if((D.mode || 'email') !== 'print'){ const gb = z => `left:${z[0]}pt;top:${z[1]}pt;width:${z[2]}pt;height:${z[3]}pt`;
      h += `<div class="mg mg-stamp" data-mail="1" style="${gb(Z.postage)}">Postage<br>mail vendor</div><div class="mg mg-addr" data-mail="1" style="${gb(Z.address)}">Address block · filled by the mail vendor</div><div class="mg mg-bar" data-mail="1" style="${gb(Z.barcode)}">Barcode strip · keep clear</div>`; }
    return {html: h, Z, MP, dx}; };
  const pcCard = (D, box, big) => AG.card(D, box, {postcard: true, grow: 0, bottomGap: .5, s: {inlineLabel: true, desigInline: true, pad: [3, 0, 3], hsGap: 10, hsW: 36, name: 17, nameFloor: 13, desig: 8.6, phone: big ? 12.5 : 11.5, label: 8.6, line: big ? 9 : 8.6, rowGap: big ? 14 : 10, panelW: big ? 236 : 196, panelPad: [2, 0], panelGap: big ? 10 : 8, office: 8.6, officeLH: 1.2, logo: {wide: big ? [116, 32] : [100, 28], square: [34, 34], tall: [36, 36]}}});

  // the Just Sold call to action (owner: a seller pitch, never the house's features). On the order page's rough draft (D.preview) the
  // writer has not run, and its stand-in line for this short label ran a sentence long and shrank under 8.5 pt; the card's own
  // wording shows there instead. Real copy is the writer's.
  PC.soldCta = D => D.preview ? {} : ((D.companion || {}).justSold || {});
  // a call-to-action line longer than its box (a long name or a longer line from the writer): a line with room on its left grows
  // into it (never past the line it shares the row with), then steps down, never under the set's 8.5 pt floor. A line that fits is
  // left exactly as drawn.
  PC.ctaFit = () => document.querySelectorAll('[data-ctafit]').forEach(el => { const over = () => el.scrollWidth > el.clientWidth + 1;
    if(!over()) return;
    const g = el.dataset.growleft && document.querySelector(`[data-slot="${el.dataset.growleft}"]`);
    if(g){ const r = document.createRange(); r.selectNodeContents(g); const gr = Math.max(...[...r.getClientRects()].map(q => q.right)), er = el.getBoundingClientRect().right;
      const room = (er - gr) * .75 - 10, want = el.scrollWidth * .75 + 1, w0 = parseFloat(el.style.width), w = Math.min(Math.max(w0, want), Math.max(w0, room));
      if(w > w0){ el.style.left = (parseFloat(el.style.left) - (w - w0)).toFixed(2) + 'pt'; el.style.width = w.toFixed(2) + 'pt'; } }
    let fs = parseFloat(getComputedStyle(el).fontSize) * .75, k = 0;
    while(over() && fs > 8.5 && k++ < 200){ fs = Math.max(8.5, fs - .25); el.style.fontSize = fs.toFixed(2) + 'pt'; } });
  PC.postcardFront = (D, sold) => { const P = D.piece || {}, big = P.size === '6x11', W = big ? 792 : 648, H = 432, L = D.listing || {}, K = ((D.sw || {}).pc || {})[sold ? 'sold' : 'listed'] || {}; let h = '';
    const hero = ((D.sw || {}).pc || {}).listed && ((D.sw.pc.listed.intro || {}).photo) || 'front';
    if(!sold){
      // the words over the melting lawn; the street and three facts on the horizon
      h += AG.ph(D, hero, big ? [21, -9, 780, 450] : [-9, -9, 666, 450], 'front.hero', {melt: big ? {bottom: .44, left: .12} : {bottom: .44}, focus: '.5,0'});
      h += AG.t('front.place', 27, 250, esc(placeLine(L)), {cls: 'ag-k w', style: sh});
      h += AG.t('front.status', 22, 268, 'Just Listed', {cls: 'ag-d on', w: W - 60, style: `font-size:${big ? 96 : 90}pt;line-height:${big ? 92 : 88}pt`});
      h += AG.hz(-9, 366, W + 18);
      h += AG.t('address', 26, 377, esc(L.address || ''), {cls: 'ag-n', w: big ? 380 : 300, attrs: 'data-fit="16"', style: `font-size:${big ? 25 : 23}pt;line-height:30pt;letter-spacing:.04em;${sh}`});
      h += AG.factRow(D, big ? 430 : 338, 381, big ? 336 : 286, {n: 3, fn: big ? 22 : 19, fl: 8.6, style: sh});
      return {W, H, html: h, glows: [['violet', 120, 400, 420, 200, .8], ['rose', W - 80, 420, 320, 170, .5]]}; }
    // Just Sold: the words across the whole night sky, the street tucked into the melt under them, the house rising below
    const fs = big ? 170 : 138, lh = big ? 152 : 124, py = 28 + lh + (big ? 0 : 8);
    h += AG.t('front.place', 0, 17, esc(placeLine(L)), {cls: 'ag-k', w: W, style: 'text-align:center'});
    h += AG.t('front.status', 0, 28, 'Just Sold', {cls: 'ag-d', w: W, lines: 1, style: `text-align:center;white-space:nowrap;font-size:${fs}pt;line-height:${lh}pt`});
    h += AG.ph(D, hero, big ? [21, py, 780, 441 - py] : [-9, py, 666, 441 - py], 'front.hero', {melt: big ? {top: .2, left: .1} : {top: .2}, focus: '.5,0'});
    h += AG.t('address', 0, py + 7, esc(L.address || ''), {cls: 'ag-n', w: W, style: `text-align:center;font-size:23pt;line-height:27pt;letter-spacing:.04em;${sh}`});
    { const A = D.agent || {}, J = PC.soldCta(D);
      h += AG.t('front.cta', 0, H - 40, esc([J.ctaHead || 'Thinking about selling?', ['Call', A.name].filter(Boolean).join(' '), A.phone].filter(Boolean).join('  ·  ')), {cls: 'ag-k w', w: W, attrs: 'data-ctafit="1"', style: `text-align:center;font-size:${big ? 12 : 11}pt;line-height:16pt;letter-spacing:.16em;text-shadow:0 0 8pt rgba(8,8,20,.95),0 0 3pt rgba(8,8,20,.9)`}); }
    return {W, H, html: h, glows: [['violet', W - 150, 60, 420, 210, .8], ['rose', 200, 150, 380, 150, .5]]}; };

  PC.postcardBack = (D, sold) => { const P = D.piece || {}, big = P.size === '6x11', W = big ? 792 : 648, H = 432, L = D.listing || {}, K = ((D.sw || {}).pc || {})[sold ? 'sold' : 'listed'] || {}, C = D.companion || {}; let h = '';
    const M = mail(D, W, H), Z = M.Z, X = 20, RX = Z.address[0] - M.MP - 12, CW = RX - X, HZ = 138, CY = 318, G = 16, colW = (CW - G) / 2;
    // the room from the top left corner, melting toward the mail side and down to the horizon
    const room = sold ? ((D.sw || {}).front || {}).side || {photo: 'living2'} : (K.a || {photo: 'living3'});
    const room2 = K.b || (sold ? {photo: 'dining2'} : {photo: 'kitchen'}), PW = Math.round((W + 18) * .56);
    h += AG.ph(D, room.photo, [-9, -9, PW, 147], 'back.photo1', {melt: {bottom: .34, right: .22}, focus: '.5,.42'});
    h += AG.ph(D, room2.photo, [W + 9 - PW, -9, PW, 147], 'back.photo2', {melt: {bottom: .34, left: .22}, focus: '.5,.5'});
    h += AG.hz(-9, HZ, W + 18);
    // on the mail side the horizon passes between the postage box and the address block, one line of the listing hanging under it
    const bn = window.BD && BD.bathNum ? BD.bathNum(L).num.replace(/<[^>]+>/g, '') : L.baths;   // plain text: the line is escaped (a half bath showed its markup)
    const line = sold ? [L.neighborhood, L.city].filter(Boolean).join('  ·  ') : [L.beds && `${L.beds} Beds`, bn && `${bn} Baths`, L.sqft && `${Number(L.sqft).toLocaleString('en-US')} Sq Ft`].filter(Boolean).join('  ·  ');
    h += AG.t('back.line', Z.address[0], HZ + 17, esc(line), {cls: 'ag-k w', w: Z.address[2] - 14, style: 'text-align:right;white-space:nowrap'});
    h += AG.t('back.status', X - 2, HZ + 10, sold ? 'Just Sold' : 'Just Listed', {cls: 'ag-d', style: 'font-size:34pt;line-height:36pt'});
    h += AG.t('address', X + 178, HZ + 25, esc(L.address || ''), {cls: 'ag-k w', w: CW - 178, style: 'font-size:9pt'});
    const TY = HZ + 56;
    if(sold){ const J = PC.soldCta(D);
      h += AG.t('back.cta', X, TY, esc(J.ctaHead || 'Thinking about selling?'), {cls: 'ag-h', w: colW + 60, lines: 1, attrs: 'data-ctafit="1"', style: 'font-size:17pt;line-height:21pt;white-space:nowrap'});
      h += AG.t('back.cta.next', X + CW - 170, TY + 7, esc(J.ctaNext || 'Call or text me anytime.'), {cls: 'ag-k', w: 170, attrs: 'data-ctafit="1" data-growleft="back.cta"', style: 'text-align:right;white-space:nowrap;letter-spacing:.16em'});
      const SL = big ? 5 : 6, SH = big ? {cls: 'ag-c', lh: 16, fs: 10} : {cls: 'ag-c'};   // the wider 6 x 11 columns: five lines at a larger size, same block height
      h += AG.para('back.intro', X, TY + 28, colW, SL, K.intro, SH);
      h += AG.para('back.more', X + colW + G, TY + 28, colW, SL, K.more, SH);
    } else {
      h += AG.para('back.intro', X, TY, colW, 4, K.intro, {cls: 'ag-c'});
      h += AG.para('back.more', X + colW + G, TY, colW, 4, K.a, {cls: 'ag-c'});
      h += AG.notes(D, 'back.new', X, TY + 60, CW, CY - 8 - (TY + 60), {max: 12.5, min: 9, label: 'What’s new', lh: 1.36});
    }
    // the contact row, full width between the address block and the barcode strip; the fine print beside the strip
    h += pcCard(D, [X, CY, W - 2 * X, 48], big);
    h += `<div class="t ag-fine" data-slot="back.fine" data-fixed="1" data-fine="1" data-lines="2" style="left:${X}pt;top:393pt;width:${Z.barcode[0] - M.MP - 10 - X}pt;white-space:nowrap"><div>Information deemed reliable but not guaranteed.</div><div>Not intended to solicit property listed with a broker.</div></div>`;
    h += M.html;
    return {W, H, html: h, glows: [['violet', 120, 300, 380, 220, .8], ['rose', W - 240, 150, 300, 160, .55], ['ember', W - 330, 330, 220, 120, .45], ['violet', W - 60, 40, 220, 160, .5]]}; };

  // ---------------------------------------------------------------- Open House sign-in sheet (landscape) and feedback card
  PC.signIn = D => { const L = D.listing || {}, K = (D.companion || {}).signin || {}, W = 792, H = 612; let h = '';
    h += AG.ph(D, K.photo || 'front2', [0, 0, 344, 198], 'signin.photo', {melt: {right: .3, bottom: .32}, focus: '.5,0'});
    h += AG.t('signin.kicker', 371, 40, 'Open House', {cls: 'ag-k'});
    h += AG.t('signin.title', 366, 56, 'Please sign in', {cls: 'ag-d', w: 390, style: 'font-size:60pt;line-height:62pt'});
    h += AG.t('address', 371, 124, esc(L.address || ''), {cls: 'ag-n', w: 385, style: 'font-size:19pt;line-height:24pt;letter-spacing:.04em'});
    h += AG.para('signin.intro', 371, 152, 385, 2, K.intro, {cls: 'ag-c'});
    h += AG.hz(0, 204, W);
    h += '<div class="ag-ink">';   // the write-in rows on the light paper
    const cols = [['Name', 36, 172], ['Phone', 222, 110], ['Email', 346, 166], ['Working with an agent?', 526, 100], ['Agent’s name', 640, 116]], Y0 = 216, RH = 34, N = 8;
    cols.forEach(([t, x, w], i) => { h += AG.t(`signin.col${i + 1}.label`, x, Y0, esc(i === 3 ? 'With an agent?' : t), {cls: 'ag-k', w, style: 'font-size:8.6pt;letter-spacing:.14em'}); });
    for(let r = 0; r < N; r++){ const y = Y0 + 16 + (r + 1) * RH;
      cols.forEach(([t, x, w], i) => { if(i === 3) h += AG.t(`signin.row${r + 1}.yn`, x, y - 17, 'Yes&nbsp;&nbsp;&nbsp;/&nbsp;&nbsp;&nbsp;No', {cls: 'ag-c', w, style: 'font-size:9.4pt;line-height:13pt;white-space:nowrap;overflow:visible', attrs: 'data-fine="1"'}); else h += `<div class="ag-rule" style="left:${x}pt;top:${y}pt;width:${w}pt;height:1.5pt"></div>`; }); }
    h += '</div>';
    h += AG.card(D, [36, 518, 720, 70], {layout: 'panel', size: 'half', grow: 0, bottomGap: .5});
    return {W, H, html: h, glows: [['paper', 205, 512, 10], ['violet', 620, 110, 420, 200, .8], ['rose', 200, 230, 340, 160, .45], ['violet', 150, 480, 460, 220, .7], ['ember', 700, 560, 300, 130, .45], ['rose', 560, 380, 300, 150, .3]]}; };

  PC.feedback = D => { const L = D.listing || {}, K = (D.companion || {}).feedback || {}, A = D.agent || {}, b = D.brand || {}, W = 612, H = 396; let h = '';
    h += AG.ph(D, K.photo || 'front2', [0, 0, 300, 134], 'feedback.photo', {melt: {right: .3, bottom: .32}, focus: '.5,0'});
    h += AG.t('feedback.kicker', 323, 34, 'Open House', {cls: 'ag-k'});
    h += AG.t('feedback.title', 319, 48, 'Your feedback', {cls: 'ag-d', w: 270, style: 'font-size:38pt;line-height:42pt'});
    h += AG.t('address', 323, 96, esc(L.address || ''), {cls: 'ag-n', w: 253, style: 'font-size:14pt;line-height:18pt;letter-spacing:.04em'});
    h += AG.para('feedback.intro', 323, 118, 253, 2, K.intro, {cls: 'ag-c'});
    h += AG.hz(0, 156, W);
    h += '<div class="ag-ink">';   // the questions and write-in lines on the light paper
    const q = (slot, x, y, t, w) => AG.t(slot, x, y, esc(t), {cls: 'ag-k', w, style: 'font-size:8.6pt;letter-spacing:.14em'});
    const opt = (slot, x, y, t, w) => AG.t(slot, x, y, t, {cls: 'ag-c', w, style: 'font-size:10pt;line-height:14pt;white-space:nowrap;overflow:visible', attrs: 'data-fine="1"'});
    const sp = '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;';
    h += q('feedback.q1.label', 36, 170, 'Your price opinion', 250) + opt('feedback.q1.opts', 36, 186, ['Too high', 'About right', 'Too low'].join(sp + '·' + sp), 250);
    h += q('feedback.q2.label', 36, 216, 'Condition', 120) + opt('feedback.q2.opts', 36, 232, [1, 2, 3, 4, 5].join(sp), 120);
    h += q('feedback.q3.label', 170, 216, 'How it shows', 120) + opt('feedback.q3.opts', 170, 232, [1, 2, 3, 4, 5].join(sp), 120);
    ['What did you like most?', 'What would help it show better?', 'What would hold a buyer back?'].forEach((t, i) => { const y = 170 + i * 46; h += q(`feedback.p${i + 1}.label`, 318, y, t, 258) + `<div class="ag-rule" style="left:318pt;top:${y + 36}pt;width:258pt;height:1.5pt"></div>`; });
    h += q('feedback.n1.label', 36, 262, 'Your name', 250) + `<div class="ag-rule" style="left:36pt;top:${262 + 36}pt;width:250pt;height:1.5pt"></div>`;
    h += q('feedback.n2.label', 36, 308, 'Phone or email', 250) + `<div class="ag-rule" style="left:36pt;top:${308 + 36}pt;width:250pt;height:1.5pt"></div>`;
    h += q('feedback.p4.label', 318, 308, 'Anything else?', 258) + `<div class="ag-rule" style="left:318pt;top:${308 + 36}pt;width:258pt;height:1.5pt"></div>`;
    [[318, 170, 258], [318, 216, 258], [318, 262, 258], [36, 262, 250], [36, 308, 250], [318, 308, 258]].forEach(([x, y, w]) => { h += `<div class="ag-rule" style="left:${x}pt;top:${y + 24}pt;width:${w}pt;height:.8pt;opacity:.45"></div>`; });
    h += '</div>';
    h += AG.t('fineprint', 36, 361, esc([[A.name, A.designation].filter(Boolean).join(', '), b.brokerage, A.phone].filter(Boolean).join('  ·  ')), {cls: 'ag-fine', attrs: 'data-fine="1" data-lines="1"', w: 540, style: 'text-align:center;white-space:nowrap'});
    return {W, H, html: h, glows: [['paper', 157, 354, 8], ['violet', 480, 80, 330, 170, .8], ['rose', 150, 190, 300, 140, .45], ['violet', 120, 340, 380, 160, .7], ['ember', 560, 360, 260, 110, .45]]}; };

  PC.build = D => { const P = D.piece || {}, id = P.id || '';
    if(P.variant === 'openhouse') return PC.openHouse(D);
    if(P.variant === 'signin') return PC.signIn(D);
    if(P.variant === 'feedback') return PC.feedback(D);
    if(P.variant === 'flyer') return P.side === 'back' ? PC.flyerBack(D) : PC.flyerFront(D);
    const sold = P.card === 'sold'; return P.side === 'back' ? PC.postcardBack(D, sold) : PC.postcardFront(D, sold); };
})();

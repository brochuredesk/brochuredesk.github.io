/* Cantilever single pieces: the flyer front, the Open House flyer, the Just Listed and Just Sold postcards, the sign-in sheet and the
   feedback card. Each builder returns {W, H, html} in trim coordinates (pt); CT.run (ct.js) frames it, fits it and checks it.
   Every piece is the same stack of planes: photo, lapis slab over the photo's edge, one gold plate over the slab's edge. */
(function(){
  const P = window.CTP = {}, esc = CT.esc, M = 30;
  const addrHtml = (a, two) => { const m = /^(\d+\S*)\s+(.+)$/.exec(String(a || '')); return m ? `${esc(m[1])}${two ? '<br>' : ' '}${esc(m[2])}` : esc(a); };
  P.addrHtml = addrHtml;
  // the facts on one line: each gold figure, its word beside it
  P.factRow = (F, x, y, w, h, slot, o) => { o = o || {}; return `<div class="frow ${o.cls || ''}" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt;${o.style || ''}">` + F.map((f, i) => `<div class="fi"><span class="n" data-slot="${slot}${i}.n" data-fixed="1" data-lines="1" style="font-size:${o.size || 22}pt">${esc(f.n)}</span><span class="l" data-slot="${slot}${i}.l" data-fixed="1" data-lines="1" ${o.lsize ? `style="font-size:${o.lsize}pt"` : ''}>${esc(f.l)}</span></div>`).join('') + '</div>'; };
  // a line of large type on a slab, centered top to bottom in its own height
  const line = (slot, x, y, w, h, text, o) => { o = o || {}; return `<div class="${o.cls || 'big'}" data-slot="${slot}" data-fixed="1" data-lines="1" data-one="${o.size},${o.min || o.size*.6}" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt;line-height:${h}pt;font-size:${o.size}pt;white-space:nowrap;${o.style || ''}">${o.html || esc(text)}</div>`; };

  // ---------- TWO-SIDED FLYER, FRONT: the house full bleed; the lapis slab over the lawn, off the right edge, with the street, the
  // headline and the write-up; the facts down the night at the left; a room off the foot's right corner, its lines beside it ----------
  P.flyerFront = D => { const L = D.listing, K = ((D.companion || {}).flyer || {}).front || {}, side = K.side || {}; let h = '';
    const py = 436, sy = 396, sx = 170, sb = 646;
    // 12/6: the photo ends as high as it needs to (still under the slab) for the whole house to show inside the trim: a photo cut to
    // the box's width lost the house's ends past the trim (house-cropped, once the check stopped counting the bleed as shown)
    const ph0 = CT.heroH(D, K.hero || 'front', 630, sy + 9 + 16, py + 9);
    h += CT.photo(D, K.hero || 'front', -9, -9, 630, ph0, 'flyer.hero', {keep: [0, 0, 1, (sy + 9)/ph0]});
    h += CT.slab(sx, sy, 621 - sx, sb - sy, 'lapis', {fascia: 't'});
    h += CT.plate('flyer.place', -9, sy + 14, sx + 50 + 9, 40, [L.neighborhood, L.city].filter(Boolean).join('  ·  '), {size: 9.6});
    const tx = sx + 50 + 22, tw = 612 - M - tx;
    h += CT.one('flyer.address', tx, sy + 20, tw, '', {cls: 'addr', size: [44, 28], lh: 1.0, html: addrHtml(L.address, true)});
    h += CT.wrap('flyer.title', tx, sy + 128, tw, 46, K.head, {size: [18, 13.5], lines: 2, anchor: 'top'});
    h += CT.tx('flyer.intro', tx, sy + 182, tw, sb - 14 - sy - 182, K.intro, {size: [10.2, 9.4], lh: 1.46});
    h += FO.factCol(L, M, sy + 66, sx - M - 18, sb - sy - 66, 'fact.flyer', {size: 23, lsize: 8.6, cls: 'tight'});
    const qy = sb + 18, qx = 318;
    if(side.photo){ h += CT.photo(D, side.photo, qx, qy, 621 - qx, 801 - qy, 'flyer.side');
      h += CT.kick('flyer.side.label', M, qy + 2, qx - 16 - M, FO.roomLabel(side));
      h += CT.tx('flyer.side.cap', M, qy + 20, qx - 16 - M, 765 - qy - 20, side, {size: [10, 9.2], lh: 1.4, lead: ''}); }
    return {W: 612, H: 792, html: h}; };

  // ---------- OPEN HOUSE FLYER: the house full bleed; the event on a large gold slab off the left edge (the date is the largest type
  // on the page); the lapis slab beside and under it with the street and the facts; two rooms with their lines; the card ----------
  P.openHouse = D => { const L = D.listing, K = (D.companion || {}).openhouse || {}, O = CT.openHouse(D), row = (K.row || []).slice(0, 2); let h = '';
    // 12/6 (taller houses): the gold slab's top steps down (at most 22 pt) until the whole house shows above it
    const hp = (D.photos || {})[K.hero || 'front'] || {}, Hp = hp.w ? 630/(hp.w/hp.h) : 0, gy = hp.box && Hp > 405 ? Math.min(354, Math.max(332, Math.ceil((hp.box[3] - hp.box[1] + .02)*Hp))) : 332;
    const py = 396, gb = 520, gx = 322, ly = 378, lb = 506, g0 = gy + 6;   // the gold slab is the taller plane: the lapis tucks in beside it
    h += CT.photo(D, K.hero || 'front', -9, -9, 630, py + 9, 'oh.hero', {keep: [0, 0, 1, (gy + 9)/(py + 9)]});
    h += CT.slab(gx - 30, ly, 621 - gx + 30, lb - ly, 'lapis', {fascia: 't'});
    h += CT.slab(-9, gy, gx + 9, gb - gy, 'gold', {style: 'z-index:3'});
    // (12/6) a gold slab that starts lower is shorter: the date steps down (42 to about 34 pt at the most) and the event moves up with it,
    // so the event stays centered in the slab with the same room above and below as on the approved flyer
    const sh = gy - 332, ex = M, ew = gx - 22 - ex, ds = Math.min(42 - Math.round(sh*.36*4)/4, Math.floor(4*(ew - 2)/Math.max(CT.em(O.weekday + ',', 'Geologica', 600), CT.em(O.monthDay, 'Geologica', 600)))/4), ey = g0 + 44 - Math.round(sh*.3);
    h += CT.one('oh.label', ex, g0 + 14 - Math.round(sh*.2), ew, O.label, {cls: 'head ink', size: [20, 20], lh: 1.2, style: 'font-weight:600'});
    if(O.long){ h += CT.one('oh.weekday', ex, ey, ew, O.weekday + ',', {cls: 'addr ink', size: [ds, ds], lh: 1.0});
      h += CT.one('oh.date', ex, ey + ds, ew, O.monthDay, {cls: 'addr ink', size: [ds, ds], lh: 1.0}); }
    if(O.time) h += CT.one('oh.time', ex, ey + 2*ds + 6, ew, O.time, {cls: 'head ink', size: [23, 16], lh: 1.15});
    const rx = gx + 22, rw = 612 - M - rx + 6;
    h += CT.kick('place.hood', rx, ly + 17, rw, L.neighborhood || L.city || '');
    h += CT.one('address', rx, ly + 32, rw, '', {cls: 'addr', size: [23, 15], lh: 1.2, html: addrHtml(L.address)});
    h += CT.kick('place', rx, ly + 63, rw, CT.cityZip(L), {style: 'color:var(--ct-soft)'});
    const F = CT.facts(L);
    h += P.factRow(F.slice(0, 2), rx, ly + 84, rw, 20, 'fact.oh', {size: 15, lsize: 8.6}) + P.factRow(F.slice(2, 4), rx, ly + 108, rw, 20, 'fact.ohb', {size: 15, lsize: 8.6});
    const qy = gb + 12, qb = 632, cw = 300;
    if(row[0]){ h += CT.photo(D, row[0].photo, -9, qy, cw + 9, qb - qy, 'row0');
      h += CT.tx('row0.cap', M, qb + 7, cw - M, 41, row[0], {size: [9.8, 9], lh: 1.36, sz: row[0].sz, group: 'cap'}); }
    if(row[1]){ h += CT.photo(D, row[1].photo, cw + 12, qy, 621 - cw - 12, qb - qy, 'row1');
      h += CT.tx('row1.cap', cw + 12, qb + 7, 612 - M - cw - 12, 41, row[1], {size: [9.8, 9], lh: 1.36, sz: row[1].sz, group: 'cap'}); }
    h += CT.card(D, [27, 698, 558, 70], {layout: 'panel', size: 'half'});
    return {W: 612, H: 792, html: h}; };

  // ---------- POSTCARDS (6 x 9 and 6 x 11) ----------
  P.postcard = D => { const pc = D.piece || {}, big = pc.size === '6x11', W = big ? 792 : 648, H = 432, sold = pc.card === 'sold', front = pc.side !== 'back';
    const L = D.listing, A = D.agent || {}, b = D.brand || {}, JS = (D.companion || {}).justSold || {};
    const K = ((((D.sw || {}).pc || {})[sold ? 'js' : 'jl']) || {})[front ? 'front' : 'back'] || {}; let h = '';
    // Just Sold words describe no house: the neutral stand-in lines (data.cantilever.jsLines), never the room bank
    const JL = (D.cantilever || {}).jsLines || []; if(sold && JL.length){ if(front) K.note = {s: JL.slice()}; else K.about = {s: JL.slice(6).concat(JL.slice(0, 6))}; }
    if(front && !sold){
      // JUST LISTED, front: the house off the top and the right edge; the facts down the night at the left; the lapis slab along the
      // foot, over the lawn and off the right edge, with the street; the gold plate over the slab's left end with the status, read first
      // 12/6 (taller houses): the house photo is never wider than lets the whole house's height show above the slab; a tall house
      // widens the facts column on the night just enough (a four-story home on the 6 x 11)
      // A house too tall for the default photo width first steps the slab down (at most 24 pt, its plate and street riding up inside it
      // by half of that, clear of the trim), so the photo grows taller as well as narrower and stays well larger than the 6 x 9's (6 x 11 scale check)
      const hp = (D.photos || {})[K.hero || 'front'] || {}, bw0 = big ? 110 : 106, ar = hp.box && hp.w ? (hp.w/hp.h)/(hp.box[3] - hp.box[1] + .02) : 0;
      const sy = ar && ar*318 < W + 9 - bw0 ? Math.min(342, Math.ceil((W + 9 - bw0)/ar)) : 318, wmax = ar ? ar*sy : 1e9, so = 24 - Math.round((sy - 318)/2);
      const bw = Math.max(bw0, Math.ceil(W + 9 - wmax)), py = sy + 8, pw = big ? 330 : 286, gy = sy + so, gh = 58;
      h += CT.photo(D, K.hero || 'front', bw, -9, W + 9 - bw, py + 9, 'front.hero', {keep: [0, 0, 1, (sy + 9)/(py + 9)]});
      h += FO.factCol(L, 20, 18, bw - 20 - 10, sy - 18 - 8, 'fact.front', {size: big ? 25 : 22, lsize: 8.6, cls: 'tight'});
      h += CT.slab(bw - 34, sy, W + 9 - bw + 34, H + 9 - sy, 'lapis', {fascia: 't'});
      h += CT.slab(-9, gy, pw + 9, gh, 'gold', {style: 'z-index:6'});
      h += line('front.status', 20, gy, pw - 38, gh, 'Just Listed', {cls: 'big ink', size: big ? 34 : 29, style: 'z-index:7;letter-spacing:.05em;text-align:center'});
      const tx = pw + 22, tw = W - 22 - tx;
      h += CT.one('front.address', tx, sy + so - 2, tw, '', {cls: 'addr', size: [big ? 42 : 32, 22], lh: 1.1, html: addrHtml(L.address)});
      h += CT.kick('front.place', tx + 1, sy + so - 2 + (big ? 53 : 43), tw, [L.neighborhood, CT.place(L)].filter(Boolean).join('  ·  '), {style: `letter-spacing:${big ? 2.6 : 1.9}pt;font-size:${big ? 9.6 : 8.8}pt`});
    } else if(front){
      // JUST SOLD, front: the house off the top, left and foot; a lapis slab down the right for the neighbors (the question, a few lines,
      // who to call: no features of the house); JUST SOLD on a gold slab over the foot of both, the largest type on the card
      const px = big ? 500 : 404, gy = 306, gx = px + 34;
      // owner 12/6 (6 x 9 front: "the house crop is way off"): the part left clear for the house now leaves out the trim bleed on the
      // left and top and the lapis slab's 12 pt overhang on the right (it was counted as clear). Everything under the gold slab is
      // hidden, so the photo may end there (24 pt under the slab's edge): it ends as high as it needs to for the whole house to show
      // with 4% of the photo to spare on each side; on the 6 x 11 that is still the full card (unchanged).
      const hid = K.hero || 'front3', hp = (D.photos || {})[hid] || {}, ia = (hp.w || 3)/(hp.h || 2), hw = hp.box ? hp.box[2] - hp.box[0] : 0, pw0 = px + 9;
      // 12/6 (taller houses): the photo shows its full height here, so it must also end high enough that the house's foot clears the
      // gold slab (2% of the photo to spare)
      const ylim = hp.box ? (gy + 9)/(hp.box[3] + .02) : Infinity;
      const kl = 9/pw0, kr = (px - 12 + 9)/pw0, ph0 = hw ? Math.max(gy + 9 + 24, Math.min(H + 18, pw0/(ia*(hw + .08)/(kr - kl)), ylim)) : H + 18;
      h += CT.photo(D, hid, -9, -9, pw0, ph0, 'front.hero', {keep: [kl, 9/ph0, kr, (gy + 9)/ph0]});
      h += CT.slab(px - 12, -9, W + 9 - px + 12, H + 18, 'lapis', {fascia: 'l'});
      const bx = px + 14, bw = W - 22 - bx;
      h += CT.wrap('front.cta', bx, 22, bw, big ? 62 : 58, JS.ctaHead || 'Thinking about selling?', {cls: 'head', size: [big ? 27 : 24, 17], lines: 2, lh: 1.08, anchor: 'top', style: 'font-weight:600'});
      const ny = big ? 92 : 88, nb = 246;
      h += CT.tx('front.note', bx, ny, bw, nb - ny, K.note, {size: big ? [11.4, 10.6] : [10.2, 9.6], lh: 1.4});
      h += `<div class="say" data-slot="front.next" data-fixed="1" data-lines="1" style="left:${bx}pt;top:${nb + 7}pt;width:${bw}pt;font-size:${big ? 13 : 12}pt;line-height:17pt;color:var(--ct-gold);font-weight:700">${esc(JS.ctaNext || 'Call or text me anytime.')}</div>`;
      // the agent's name and number on one line, the full width of the slab
      const phs = big ? 14 : 12.5, phw = CT.em(A.phone || '', 'Onest', 600)*phs + 2, ns = Math.min(big ? 23 : 21, Math.floor(4*(bw - phw - 8)/CT.em(A.name || '', 'Geologica', 600))/4);
      h += `<div class="abs" style="left:${bx}pt;top:${nb + 28}pt;width:${bw}pt;display:flex;align-items:baseline;justify-content:space-between;white-space:nowrap;z-index:4"><div class="addr" data-slot="front.agent.name" data-fixed="1" data-lines="1" style="position:static;font-size:${ns}pt;line-height:${(ns*1.2).toFixed(1)}pt">${esc(A.name || '')}</div><div class="say" data-slot="front.agent.phone" data-fixed="1" data-lines="1" style="position:static;font-size:${phs}pt;line-height:${(ns*1.2).toFixed(1)}pt;font-weight:600">${esc(A.phone || '')}</div></div>`;
      h += CT.slab(-9, gy, gx + 9, H + 9 - gy, 'gold', {style: 'z-index:6'});
      // JUST SOLD sits centered between the slab's top edge and the street under it
      const sw = gx - 20 - 18, ss = Math.min(big ? 70 : 62, Math.floor(4*(sw - 4)/CT.em('JUST SOLD', 'Geologica', 700))/4), d = Math.max(0, (417 - (gy + 40.6 + ss))/2), sy0 = gy + 12.6 + d;
      h += line('front.status', 20, sy0, sw, ss, 'Just Sold', {cls: 'big ink', size: ss, min: 40, style: 'z-index:7'});
      h += line('front.address', 21, sy0 + ss + 8 + d, sw, 20, '', {cls: 'head ink', size: big ? 17 : 15.5, min: 12, style: 'z-index:7;font-weight:500', html: `${esc(L.address)}<span style="letter-spacing:.14em;font-size:.6em;text-transform:uppercase;font-weight:600;margin-left:1.2em">${esc([L.neighborhood, L.city].filter(Boolean).join(' · '))}</span>`});
      h += CT.logo(D, gx + 14, gy + 14, W - 20 - gx - 14, H - 16 - gy - 14, false, 'front.logo');
    } else {
      // BACKS: the design runs the whole width. The design side: a room off the top corner, the lapis slab over its edge with the street
      // and a few lines, the status on the gold plate over the slab's top edge, the compact card. The mail side: a second room under
      // the return address; the mail vendor's three boxes are small light markups set over the design.
      const Z = {postage: [W - 96, 12, 84, 98.25], address: [W - 243, 187.5, 240, 112.5], barcode: [W - 342, 387, 342, 45]}, MP = 5;
      const noHs = D.cardMode === 'nohs' || !(D.agent || {}).headshot;   // 12/6: with no headshot the card's top row sits lower, so the slab reaches 8 pt closer to it (no empty band across the card)
      const ps = K.photos || [], status = sold ? 'Just Sold' : 'Just Listed', cy = 324, DW = Z.address[0] - MP - 10, sy = big ? 146 : 134, py = sy + 10, sb = cy - (noHs ? 8 : 16), sx = DW - 44;
      if(ps[0]) h += CT.photo(D, ps[0].photo, -9, -9, DW + 9, py + 9, 'back.photo0', {keep: [0, 0, 1, (sy + 9)/(py + 9)]});
      h += CT.slab(-9, sy, sx + 9, sb - sy, 'lapis', {fascia: 't'});
      h += CT.plate('back.status', sx - (big ? 150 : 130), sy - 15, (big ? 150 : 130) + 44, 32, status, {W, size: big ? 11.6 : 10.6, track: 3});
      const rx = Z.address[0], rw = Z.postage[0] - 12 - rx, my = 58, mb = Z.address[1] - MP - 8;
      if(ps[1]) h += CT.photo(D, ps[1].photo, rx - MP, my, W + 9 - rx + MP, mb - my, 'back.photo1');
      const ret = [b.brokerage || ''].concat([].concat(b.returnAddress || b.address || []).flatMap(a => String(a).split('\n'))).filter(Boolean).slice(0, 3);
      h += `<div class="ret" data-slot="return.back" data-fine="1" data-small="1" style="left:${rx}pt;top:14pt;width:${rw}pt"><b>${esc(ret[0] || '')}</b>${ret.slice(1).map(t => '<br>' + esc(t)).join('')}</div>`;
      const tx = 20, tw = sx - 18 - tx, y0 = sy + 24;
      h += CT.one('back.address', tx, y0, tw, '', {cls: 'addr', size: [big ? 25 : 21, 15], lh: 1.15, html: addrHtml(L.address)});
      h += CT.kick('back.place', tx, y0 + (big ? 35 : 30), tw, [L.neighborhood, CT.cityZip(L)].filter(Boolean).join('  ·  '), {style: `letter-spacing:${big ? 1.9 : 1.6}pt;font-size:${big ? 8.8 : 8.6}pt`});
      const ay = y0 + (big ? 54 : 47);
      h += CT.tx('back.about', tx, ay, tw, sb - 13 - ay, K.about, {size: big ? [10.8, 10.2] : [9.4, 9], lh: 1.38, lead: sold ? (JS.ctaHead || '') : ''});
      // the compact card (under 50 pt tall: about half the old card) runs the width of the card under the address block
      h += CT.card(D, [18, cy, W - 36, 48], {postcard: true, grow: 0, s: {inlineLabel: true, desigInline: true, pad: [3, 12, 3], hsGap: 11, hsW: 38, name: 18, nameFloor: 14, desig: 8.6, phone: 12.5, label: 8.6, line: 9, office: 8.6, officeLH: 1.2, rowGap: 9, panelW: big ? 236 : 204, panelPad: [1, 0], panelGap: 3, logo: {wide: [190, 31], square: [31, 31], tall: [32, 32]}}});
      h += `<div class="fine" data-slot="fine.back" data-fine="1" data-lines="2" style="left:20pt;top:390pt;width:${Z.barcode[0] - MP - 8 - 20}pt;height:18pt">Information deemed reliable but not guaranteed.<br>Not intended to solicit property listed with a broker.</div>`;
      const pnl = (x, y, w, hh) => `<div class="mailp" data-mail-panel="1" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${hh}pt"></div>`;
      h += pnl(Z.postage[0] - MP, Z.postage[1] - MP, Z.postage[2] + 2*MP, Z.postage[3] + 2*MP);
      h += pnl(Z.address[0] - MP, Z.address[1] - MP, W + 9 - (Z.address[0] - MP), Z.address[3] + 2*MP);
      h += pnl(Z.barcode[0] - MP, Z.barcode[1] - MP, W + 9 - (Z.barcode[0] - MP), H + 9 - (Z.barcode[1] - MP));
      if((D.mode || 'email') !== 'print'){ const gb = z => `left:${z[0]}pt;top:${z[1]}pt;width:${z[2]}pt;height:${z[3]}pt;`;
        h += `<div class="mg mg-stamp" style="${gb(Z.postage)}">Postage<br><span style="text-transform:none">mail vendor</span></div>
          <div class="mg mg-addr" style="${gb(Z.address)}">${[0, 1, 2, 3].map(i => `<div class="aline" style="left:12pt;right:12pt;top:${28 + i*17.25}pt"></div>`).join('')}<div class="gl" style="left:12pt;bottom:9pt">Address block · filled by the mail vendor</div></div>
          <div class="mg mg-bar" style="${gb(Z.barcode)}"><div class="gl" style="left:0;right:0;top:50%;text-align:center;transform:translateY(-50%)">Barcode strip · keep clear</div></div>`; }
    }
    return {W, H, html: h}; };

  // ---------- OPEN HOUSE SIGN-IN SHEET (11 x 8.5): the lapis slab off the top corner over the house's edge, the street on the gold
  // plate; four chalk columns to write on, nine visitors, half an inch each; the card ----------
  P.signin = D => { const W = 792, H = 612, L = D.listing, O = CT.openHouse(D), K = (D.companion || {}).openhouse || {}; let h = '';
    const sx = 486, sb = 112, x0 = 26, x1 = W - 26;
    h += CT.photo(D, K.signinHero || K.hero || 'front', sx, -9, W - sx, 136, 'signin.hero');   // 12/6: signinHero, a tall house that can't show whole in this strip   // 12/6: ends at the trim, so the house's right end is not lost past it
    h += CT.slab(-9, -9, sx + 9, sb + 9, 'lapis', {fascia: 'b'});
    h += line('signin.title', x0, 26, sx - x0 - 20, 46, 'Please sign in', {cls: 'addr', size: 40, min: 26});
    h += CT.kick('signin.when', x0 + 2, 80, sx - x0 - 24, ['Open House', O.long, O.time].filter(Boolean).join('  ·  '), {style: 'letter-spacing:1.8pt'});
    h += CT.plate('signin.address', sx - 150, sb - 14, 250, 34, L.address || '', {W, size: 10.4, track: 2});
    const cols = [[x0, 226, 'Name'], [x0 + 230, 246, 'Phone / Email'], [x0 + 480, 104, 'Working with an agent?'], [x0 + 588, x1 - x0 - 588, 'Agent’s name']], T0 = 138, LH = 28, RH = 36, N = 9, TB = T0 + LH + N*RH;
    cols.forEach(([x, cw, lab], ci) => {
      h += `<div class="lab on" data-slot="fact.signin.col${ci}" data-fixed="1" data-lines="1" style="left:${x + 2}pt;top:${T0}pt;width:${cw - 4}pt;height:${LH - 7}pt;display:flex;align-items:flex-end;white-space:nowrap">${esc(lab)}</div>`;
      h += CT.slab(x, T0 + LH, cw, N*RH, 'chalk', {flat: true});
      for(let r = 1; r < N; r++) h += `<div class="rule" style="left:${x}pt;top:${T0 + LH + r*RH}pt;width:${cw}pt"></div>`;
      if(ci === 2) for(let r = 0; r < N; r++) h += `<div class="opt" data-slot="fact.signin.yn${r}" data-fixed="1" data-lines="1" style="left:${x + 10}pt;top:${T0 + LH + r*RH + (RH - 11)/2}pt;width:${cw - 20}pt"><span><i></i>Yes</span><span><i></i>No</span></div>`; });
    h += CT.card(D, [x0, TB + 20, 566, 70], {layout: 'panel', size: 'half'});   // the card grows 10 pt upward: it starts 10 pt under the rows
    h += CT.slab(x0 + 584, TB + 14, W + 9 - x0 - 584, H + 9 - TB - 14, 'lapis', {fascia: 'l'});
    h += CT.wrap('signin.thanks', x0 + 604, TB + 14, x1 - x0 - 604, H - TB - 14, 'Thank you for visiting today.', {size: [19, 14], lines: 2, lh: 1.16});
    return {W, H, html: h}; };

  // ---------- FEEDBACK CARD (8.5 x 5.5): the same top (slab, house, plate); chalk boxes to write in: three questions, then the price
  // opinion, the two ratings, the visitor's name ----------
  P.feedback = D => { const W = 612, H = 396, L = D.listing, A = D.agent || {}, K = (D.companion || {}).openhouse || {}; let h = '';
    const sx = 372, sb = 76, x0 = 26, x1 = W - 26;
    h += CT.photo(D, K.feedbackHero || K.hero || 'front', sx, -9, W - sx, 96, 'feedback.hero');   // 12/6: feedbackHero, as the sign-in sheet   // 12/6: ends at the trim (as the sign-in sheet)
    h += CT.slab(-9, -9, sx + 9, sb + 9, 'lapis', {fascia: 'b'});
    h += line('feedback.title', x0, 22, sx - x0 - 16, 32, 'Your feedback', {cls: 'addr', size: 28, min: 20});
    h += CT.kick('feedback.kicker', x0 + 1, 52, sx - x0 - 18, 'Thank you for visiting  ·  ' + [L.neighborhood, L.city].filter(Boolean).join(', '), {style: 'letter-spacing:1.5pt'});
    h += CT.plate('feedback.address', sx - 96, sb - 10, 196, 28, L.address || '', {W, size: 9.4, track: 1.6});
    const T0 = 98, TB = 344, LB = 15;   // the card prints with a quarter-inch margin: nothing to read sits in the outer 18 pt
    const lab = (slot, x, y, w, t) => `<div class="lab on" data-slot="fact.feedback.${slot}" data-fixed="1" data-lines="1" style="left:${x}pt;top:${y}pt;width:${w}pt;white-space:nowrap">${esc(t)}</div>`;
    const rule = (x, y, w) => `<div class="rule" style="left:${x}pt;top:${y}pt;width:${w}pt"></div>`;
    const lx = x0, lw = 340, qh = (TB - T0)/3;
    ['What did you like most?', 'What should the seller update or change?', 'What would hold a buyer back?'].forEach((q, i) => { const y = T0 + i*qh;
      h += lab('q' + i, lx + 2, y + 2, lw - 4, q) + CT.slab(lx, y + LB + 3, lw, qh - LB - 8, 'chalk', {flat: true}) + rule(lx + 8, y + LB + 3 + (qh - LB - 8)/2, lw - 16); });
    const qx = lx + lw + 12, iw = x1 - qx, rows = [['price', 'Your price opinion', 22], ['cond', 'Condition', 22], ['shows', 'How it shows', 22], ['scale', 'Circle one: 1 low, 5 high', 0], ['name', 'Your name', 26], ['reach', 'Phone or email', 26]];
    const used = rows.reduce((a, r) => a + (r[2] ? r[2] + LB + 3 : 12), 0), gap = (TB - T0 - 5 - used)/(rows.length - 1); let y = T0;
    rows.forEach(([k, t, bh]) => { h += lab(k, qx + 2, y + 2, iw - 4, t); if(!bh){ y += 12 + gap; return; }
      h += CT.slab(qx, y + LB + 3, iw, bh, 'chalk', {flat: true});
      const oy = y + LB + 3 + (bh - 15)/2, ox = qx + 10, ow = iw - 20;
      if(k === 'price') h += `<div class="opt" data-slot="fact.feedback.price.opts" data-fixed="1" data-lines="1" style="left:${ox}pt;top:${oy}pt;width:${ow}pt;height:15pt"><span><i></i>Too high</span><span><i></i>About right</span><span><i></i>Too low</span></div>`;
      if(k === 'cond' || k === 'shows') h += `<div class="opt" data-slot="fact.feedback.${k}.dots" data-fixed="1" data-lines="1" style="left:${ox + 14}pt;top:${oy}pt;width:${ow - 28}pt;height:15pt">${[1, 2, 3, 4, 5].map(n => `<span class="d">${n}</span>`).join('')}</div>`;
      y += LB + 3 + bh + gap; });
    h += `<div class="say" data-slot="agent.line" data-fixed="1" data-lines="1" style="left:${lx + 2}pt;top:${TB + 9}pt;width:${lw - 4}pt;font-size:9.4pt">${[A.name, A.phone, A.email].filter(Boolean).map(esc).join('&nbsp;&nbsp;·&nbsp;&nbsp;')}</div>`;
    h += CT.logo(D, qx + 20, TB + 3, iw - 40, 26, false);
    return {W, H, html: h}; };
})();

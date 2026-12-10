/* Cantilever fold-over and flyer back: the page compositions. Lengths are pt in trim coordinates (612 x 792); -9 and +9 past the trim
   are the bleed. Each page is a stack of planes: photo, lapis slab over the photo's edge, one gold plate over the slab's edge. */
(function(){
  const FO = window.FO = {}, esc = CT.esc, M = 30, YB = 765;
  const roomLabel = c => [c.lead, String(c.sz || '').replace(/ x /g, ' × ')].filter(Boolean).join('  ·  ');   // set in capitals: the size keeps a true multiplication sign, not a capital X
  FO.roomLabel = roomLabel;
  // the "what's new" list: the listing's own items, one under another, a rule between
  FO.newList = (D, x, y, w, h, slot, o) => { o = o || {}; const items = (D.listing.whatsNew || []).filter(Boolean);
    return `<div class="nl ${o.cls || ''}" data-newlist="${o.max || 9.8},${o.min || 8.6}" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt">` + items.map((t, i) => `<div class="it" data-slot="fact.${slot}.${i}" data-fixed="1">${esc(t)}</div>`).join('') + '</div>'; };
  FO.fitLists = () => document.querySelectorAll('[data-newlist]').forEach(el => { const [mx, mn] = el.dataset.newlist.split(',').map(Number); let s = mx;
    const set = () => { el.style.fontSize = s + 'pt'; el.style.lineHeight = (s*1.28).toFixed(2) + 'pt'; };
    set(); while(s > mn && el.scrollHeight > el.clientHeight + .5){ s -= .1; set(); } });
  // facts down a column on the night: a large gold figure over its word, a rule between
  FO.factCol = (L, x, y, w, h, slot, o) => { o = o || {}; const F = CT.facts(L), fh = h/F.length; let s = '';
    F.forEach((f, i) => { s += CT.fact(f, x, y + i*fh, w, fh, slot + i, {size: o.size || 36, lsize: o.lsize, cls: o.cls});
      if(i) s += `<div class="hair" style="left:${x}pt;top:${y + i*fh - .5}pt;width:${w}pt;height:1pt"></div>`; });
    return s; };

  // ---------- COVER: the house full bleed; the lapis slab over the lawn, off the left edge and the foot, with the street and the
  // write-up; the facts down the night beside it; the gold plate over the slab's corner with the neighborhood ----------
  FO.front = D => { const L = D.listing, K = (D.sw || {}).front || {}; let h = '';
    const py = 436, sy = 396, sx = 452;
    const ph0 = CT.heroH(D, K.hero || 'front', 630, sy + 9 + 16, py + 9);   // 12/6: as the flyer front, the whole house inside the trim
    h += CT.photo(D, K.hero || 'front', -9, -9, 630, ph0, 'front.hero', {keep: [0, 0, 1, (sy + 9)/ph0]});
    h += CT.slab(-9, sy, sx + 9, 801 - sy, 'lapis', {fascia: 't'});
    const tw = sx - M - 24, am = /^(\d+\S*)\s+(.+)$/.exec(String(L.address || ''));
    h += CT.one('front.address', M, sy + 22, tw, '', {cls: 'addr', size: [54, 34], lh: 1.0, html: am ? `${esc(am[1])}<br>${esc(am[2])}` : esc(L.address)});
    h += CT.tx('front.intro', M, sy + 152, tw, YB - sy - 152, K.intro, {size: [10.8, 9.6], lh: 1.5});
    h += CT.plate('front.place', sx - 50, sy + 14, 621 - sx + 50, 40, [L.neighborhood, L.city].filter(Boolean).join('  ·  '), {size: 9.6});
    h += FO.factCol(L, sx + 22, sy + 70, 612 - M - sx - 22 + 6, YB + 4 - sy - 70, 'front.fact');
    return h; };

  // ---------- INSIDE: one long lapis slab runs across the fold over the feet of two full-bleed rooms; each room's name on a gold plate
  // at the slab's outer end. LEFT: the "what's new" list down the night at the outer edge, a room and its lines against the fold.
  // RIGHT: a room and its lines against the fold, two rooms stacked at the outer edge. Photos stop 0.05 in short of the fold. ----------
  const HY = 330, SY = 296, SB = 478;
  FO.left = D => { const L = D.listing, K = (D.sw || {}).left || {}, fr = 608.4, sx = 190; let h = '';
    h += CT.photo(D, K.hero.photo, -9, -9, fr + 9, HY + 9, 'left.hero', {keep: [0, 0, 1, (SY + 9)/(HY + 9)]});
    h += CT.slab(sx, SY, 621 - sx, SB - SY, 'lapis', {fascia: 't'});
    h += CT.plate('left.hero.label', -9, SY + 16, sx + 40 + 9, 38, roomLabel(K.hero), {size: 9.6, track: 1.8});
    const tx = sx + 24 + 40, tw = 588 - tx;
    h += CT.wrap('left.title', tx, SY + 18, tw, 56, K.head, {size: [23, 16], lines: 2, anchor: 'top'});
    h += CT.tx('left.intro', tx, SY + 84, tw, SB - 16 - SY - 84, K.intro, {size: [10.2, 9.4], lh: 1.46});
    h += CT.kick('left.new.title', M, SY + 74, sx - M - 16, (D.cantilever || {}).newTitle || 'What’s new');   // 12/6: a listing with no updates names its list "Highlights"
    h += FO.newList(D, M, SY + 94, sx - M - 18, YB - SY - 94, 'new');
    const py = SB + 16, pb = 700;
    h += CT.photo(D, K.side.photo, sx, py, fr - sx, pb - py, 'left.side');
    h += CT.tx('left.side.cap', sx, pb + 8, 594 - sx, YB - pb - 8, K.side, {size: [9.8, 9], lh: 1.36, sz: K.side.sz, group: 'cap'});
    return h; };
  FO.right = D => { const L = D.listing, K = (D.sw || {}).right || {}, fl = 3.6, sx = 422; let h = '';
    h += CT.photo(D, K.hero.photo, fl, -9, 621 - fl, HY + 9, 'right.hero', {keep: [0, 0, 1, (SY + 9)/(HY + 9)]});
    h += CT.slab(-9, SY, sx + 9, SB - SY, 'lapis', {fascia: 't'});
    h += CT.plate('right.hero.label', sx - 40, SY + 16, 621 - sx + 40, 38, roomLabel(K.hero), {size: 9.6, track: 1.8});
    const tx = 24, tw = sx - 40 - 20 - tx;
    h += CT.wrap('right.title', tx, SY + 18, tw, 56, K.head, {size: [23, 16], lines: 2, anchor: 'top'});
    h += CT.tx('right.intro', tx, SY + 84, tw, SB - 16 - SY - 84, K.intro, {size: [10.2, 9.4], lh: 1.46});
    const py = SB + 16, pb = 700;
    h += CT.photo(D, K.side.photo, fl, py, sx - fl, pb - py, 'right.side');
    h += CT.tx('right.side.cap', 18, pb + 8, sx - 18, YB - pb - 8, K.side, {size: [9.8, 9], lh: 1.36, sz: K.side.sz, group: 'cap'});
    const cx = sx + 16, y0 = SY + 70, gp = 9, ch = 54, ph = (YB - y0 - 2*(gp + ch) - gp)/2;
    (K.stack || []).slice(0, 2).forEach((c, i) => { const y = y0 + i*(ph + gp + ch + gp);
      h += CT.photo(D, c.photo, cx, y, 621 - cx, ph, 'right.stack' + i);
      h += CT.tx(`right.stack${i}.cap`, cx, y + ph + gp, 594 - cx, ch, c, {size: [9.8, 9], lh: 1.36, sz: c.sz, group: 'cap'}); });
    return h; };

  // ---------- BACK (and the flyer back): the listing's plan on a chalk slab off the top corner, every room's size down the night beside
  // it; two photos full bleed, the lapis slab over their feet with their lines, the headline and the write-up; the half-height card ----------
  FO.back = (D, o) => { o = o || {}; const L = D.listing, K = o.flyer ? (((D.companion || {}).flyer || {}).back || {}) : ((D.sw || {}).back || {}), pre = o.flyer ? 'flyer.back' : 'back'; let h = '';
    const y1 = 356, cx = 404, rows = CT.rooms(D), plan = CT.hasPlan(D), T = K.top;
    const rx = cx + 22, rw = 612 - M - rx + 6, ty0 = 40, tyb = y1 - 22;
    if(plan){
      h += CT.slab(-9, -9, cx + 9, y1 + 9, 'chalk') + CT.plan(D, 22, 14, cx - 22 - 16, y1 - 14 - 26);
      h += `<div class="plan-disclosure" data-slot="plan.disc" data-fine="1" style="left:22pt;top:${y1 - 17}pt;width:300pt;color:var(--ct-lapis)">${esc((D.plan || {}).source || 'Floor plan as the listing gives it.')}</div>`;
    } else if(T){
      // 12/6, no plan: a room photo takes the chalk slab's place (same corner, same size), its name and size on the gold plate over its
      // foot, its own lines in the column beside it under the room sizes
      h += CT.photo(D, T.photo, -9, -9, cx + 9, y1 + 9, pre + '.top');
    }
    // the room sizes, tight rows (12/6: a short list keeps rows of at most 27 pt and the column's foot takes write-up instead of air)
    h += CT.kick(pre + '.rooms.kicker', rx, 22, rw, 'Room sizes');
    const want = plan ? Math.min(tyb - ty0, rows.length*27) : Math.min(tyb - ty0 - 92, rows.length*21), rest = tyb - ty0 - want;
    h += CT.roomTable(rows, rx, ty0, rw, want, pre + '.rooms', {cls: 'on', size: 9.4});
    if(!plan && T) h += CT.tx(pre + '.top.cap', rx, ty0 + want + 14, rw, rest - 14, T, {size: [9.8, 9], lh: 1.36, lead: '', group: 'topcap'});
    else if(rest > 40) h += CT.tx(pre + '.rooms.note', rx, ty0 + want + 14, rw, rest - 14, K.roomsNote || {s: []}, {size: [9.8, 9], lh: 1.36, group: 'topcap'});
    h += CT.plate(pre + '.plan.label', cx - 96, y1 - 16, 621 - cx + 96, 36, plan || !T ? 'Floor plan  ·  every room' : FO.roomLabel(T), {size: 9.6, track: plan ? 2.2 : 1.8});
    const y2 = y1 + 34, pb = 566, sy = 538, P = o.flyer ? (K.photos || []).slice(0, 2) : [K.photo, K.aerial].filter(Boolean), gx = 312;
    const cy = sy + 16, chh = 54, cardY = 792 - 24 - 70, sb = cardY - 15;
    if(P[0]) h += CT.photo(D, P[0].photo, -9, y2, gx - 6 + 9, pb - y2, pre + '.photo0', {keep: [0, 0, 1, (sy - y2)/(pb - y2)]});
    if(P[1]) h += CT.photo(D, P[1].photo, gx + 6, y2, 621 - gx - 6, pb - y2, pre + '.photo1', {keep: [0, 0, 1, (sy - y2)/(pb - y2)]});
    h += CT.slab(-9, sy, 630, sb - sy, 'lapis', {fascia: 't'});
    if(P[0]) h += CT.tx(pre + '.photo0.cap', M, cy, gx - 6 - M, chh, P[0], {size: [9.8, 9], lh: 1.36, sz: P[0].sz, group: 'cap'});
    if(P[1]) h += CT.tx(pre + '.photo1.cap', gx + 6, cy, 612 - M - gx - 6, chh, P[1], {size: [9.8, 9], lh: 1.36, sz: P[1].sz, group: 'cap'});
    const ty = cy + chh + 9, th = sb - 9 - ty;
    h += CT.wrap(pre + '.title', M, ty, gx - 6 - M - 10, th, K.head, {size: [21, 17], lines: 2});
    h += CT.tx(pre + '.intro', gx + 6, ty, 612 - M - gx - 6, th, K.intro, {size: [10, 9.2], lh: 1.42});
    h += CT.card(D, [27, cardY, 558, 70], {layout: 'panel', size: 'half'});
    return h; };
})();

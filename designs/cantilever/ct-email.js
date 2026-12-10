/* Cantilever Open House email (the email version of the Open House flyer): 600 px wide, drawn at 450 pt. The flyer's top: the house,
   clean; the event on a gold slab over its foot (the date is the largest type in the email); the lapis slab under and beside it with
   the street and the facts. Under that: the write-up, two rooms each with its lines, the agent with the brokerage's logo. Type sizes
   are the phone floors of templates/_shared/readsize.js for an email (15 pt reading text, 20 pt date, time and street, 12.5 pt small caps). */
(function(){
  const E = window.CTE = {}, esc = CT.esc;
  E.build = D => { const W = 450, L = D.listing, A = D.agent || {}, K = (D.companion || {}).email || {}, O = CT.openHouse(D), row = (K.row || []).slice(0, 2); let h = '';
    const body = 15, small = 12.5, M = 20, tw = W - 2*M;
    const kick = (slot, x, y, w, t, color) => `<div class="kick" data-slot="${slot}" data-fixed="1" data-lines="1" data-small="1" style="left:${x}pt;top:${y}pt;width:${w}pt;font-size:${small}pt;line-height:${small*1.3}pt;letter-spacing:2.4pt;${color ? `color:${color};` : ''}">${esc(t)}</div>`;
    // ---- the house, the gold slab with the event over its foot
    // 12/6 (taller houses): the gold slab steps down until the whole house shows above it; the photo grows with it
    const hp = (D.photos || {})[K.hero || 'front'] || {}, Hp = hp.w ? W/(hp.w/hp.h) : 0, gy = hp.box && Hp > 262 ? Math.max(228, Math.ceil((hp.box[3] - hp.box[1] + .02)*Hp)) : 228, hb = gy + 34, gw = 372, ex = M, ew = gw - M - 18;
    h += CT.photo(D, K.hero || 'front', 0, 0, W, hb, 'oh.hero', {keep: [0, 0, 1, gy/hb]});
    let y = gy + 16, g = '';
    g += CT.one('oh.label', ex, y, ew, O.label, {cls: 'head ink', size: [21, 20], lh: 1.2, style: 'font-weight:600;z-index:7'}); y += 21*1.2 + 6;
    if(O.long){ const wd = O.weekday + ',', ds = Math.min(52, Math.floor(4*(ew - 4)/Math.max(CT.em(wd, 'Geologica', 600), CT.em(O.monthDay, 'Geologica', 600)))/4);
      g += CT.one('oh.weekday', ex, y, ew, wd, {cls: 'addr ink', size: [ds, ds], lh: 1.0, style: 'z-index:7'}) + CT.one('oh.date', ex, y + ds, ew, O.monthDay, {cls: 'addr ink', size: [ds, ds], lh: 1.0, style: 'z-index:7'}); y += 2*ds + 8; }
    if(O.time){ g += CT.one('oh.time', ex, y, ew, O.time, {cls: 'head ink', size: [27, 20], lh: 1.15, style: 'z-index:7'}); y += 27*1.15; }
    const gb = Math.round(y + 16);
    // ---- the lapis slab under and beside it: the street and the facts
    const ly = gb - 26, lx = 44, ix = lx + 22, iw = W - M - ix; y = gb + 20;
    let s = kick('place.hood', ix, y, iw, L.neighborhood || L.city || ''); y += small*1.3 + 4;
    const as = Math.min(40, Math.floor(4*(iw - 2)/CT.em(L.address, 'Geologica', 600))/4);
    s += CT.one('address', ix, y, iw, '', {cls: 'addr', size: [as, 20], lh: 1.12, html: esc(L.address)}); y += as*1.12 + 5;
    s += kick('place', ix, y, iw, CT.cityZip(L), 'var(--ct-soft)'); y += small*1.3 + 14;
    const F = CT.facts(L), cw = iw/2;
    F.forEach((f, i) => { const fx = ix + (i % 2)*cw, fy = y + Math.floor(i/2)*38;
      s += `<div class="abs" style="left:${fx}pt;top:${fy}pt;width:${cw - 6}pt;height:32pt;display:flex;align-items:baseline;gap:7pt;white-space:nowrap;z-index:4">`
        + `<div class="addr" data-slot="fact.em${i}.n" data-fixed="1" data-lines="1" style="position:static;font-size:26pt;line-height:32pt;color:var(--ct-gold);font-weight:500">${esc(f.n)}</div>`
        + `<div class="kick" data-slot="fact.em${i}.l" data-fixed="1" data-lines="1" data-small="1" style="position:static;font-size:${small}pt;line-height:32pt;letter-spacing:1.2pt;overflow:visible;color:var(--ct-on)">${esc(f.l.replace('Square Feet', 'Sq Ft').replace('Year Built', 'Built').replace('Bedrooms', 'Beds').replace('Full Baths', 'Baths'))}</div></div>`; });
    y += Math.ceil(F.length/2)*38 + 12;
    const lb = Math.round(y);
    h += CT.slab(lx, ly, W - lx, lb - ly, 'lapis') + CT.slab(0, gy, gw, gb - gy, 'gold', {style: 'z-index:6'}) + g + s;
    // ---- the write-up
    y = lb + 22;
    const ih = 6*body*1.46;
    h += CT.tx('intro', M, y, tw, +ih.toFixed(2), K.intro, {size: [body + .6, body], lh: 1.46}); y += ih + 22;
    // ---- two rooms, each with its lines
    row.forEach((c, i) => { const ph = 250, ch = 3*(body + .6)*1.42;
      h += CT.photo(D, c.photo, 0, y, W, ph, 'row' + i);
      h += CT.tx(`row${i}.cap`, M, y + ph + 16, tw, +ch.toFixed(2), c, {size: [body + .6, body], lh: 1.42, sz: c.sz, group: 'cap'}); y += ph + 16 + ch + 16; });
    // ---- the agent, the brokerage's logo beside
    const lgw = 150, nx = M, nw = tw - lgw - 14;
    h += `<div class="fa" style="left:${M}pt;top:${y - 6}pt;width:${tw}pt;height:2pt"></div>`; y += 12;
    h += CT.one('agent.name', nx, y, nw, A.name || '', {cls: 'addr', size: [28, 20], lh: 1.15});
    h += `<div class="say" data-slot="agent.phone" data-fixed="1" data-lines="1" style="left:${nx}pt;top:${y + 38}pt;width:${nw}pt;font-size:19pt;line-height:24pt;font-weight:600"><span style="font-family:var(--ct-display);font-weight:600;font-size:${small}pt;letter-spacing:2pt;text-transform:uppercase;color:var(--ct-gold);margin-right:8pt" data-small="1">${esc(A.phoneLabel || 'Call / Text')}</span>${esc(A.phone || '')}</div>`;
    h += `<div class="say" data-slot="agent.email" data-fixed="1" data-lines="1" style="left:${nx}pt;top:${y + 66}pt;width:${nw}pt;font-size:${body}pt;line-height:${body*1.3}pt">${esc(A.email || '')}</div>`;
    h += CT.logo(D, W - M - lgw, y + 8, lgw, 66, false, 'broker.logo'); y += 66 + body*1.3 + 14;
    h += `<div class="fine" data-slot="fine" data-fine="1" style="left:${M}pt;top:${y}pt;width:${tw}pt;font-size:10pt;line-height:13pt;white-space:nowrap">${esc((D.companion || {}).fineprint || 'Information deemed reliable but not guaranteed.')}</div>`; y += 13 + 16;
    return {W, H: Math.round(y), html: h}; };
  E.run = () => CT.run(D => E.build(D));
})();

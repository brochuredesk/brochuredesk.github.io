/* Glasshouse postcards: Just Listed and Just Sold, 6 x 9 and 6 x 11, front and back. Lengths are pt on a W x 432 trim; photos and
   glass run 9 pt past it. Fronts: the house whole and sharp, the words on a sheet of glass over the lawn (Just Listed) or over the
   photo's own mirror image at the side (Just Sold: a seller pitch, never the house's features). Backs: one photo across the whole
   card under smoked glass, so the three mail zones are the only white on the card, small clear markups set into the glass. */
(function(){
  const PC = window.PC = {};
  const B = 9, H = 432, e = s => GH.esc(s);
  const maxW = (D, id) => Math.floor((((D.photos || {})[id] || {}).w || 1536)*0.48) - 1;   // the widest a photo may print (150 ppi)
  const across = (D, id, slot, W, o) => { const full = W + 2*B, tw = Math.min(full, maxW(D, id));
    return {tw, short: tw < full, html: GH.tile(D, id, [-B, -B, tw, H + 2*B], Object.assign({slot}, o || {}))}; };
  const status = (text, slot, x, y, fs) => `<div class="abs" style="left:${x}pt;top:${y}pt;display:flex;align-items:center;height:${(fs*1.14).toFixed(1)}pt"><span style="display:inline-block;width:${(fs*0.28).toFixed(1)}pt;height:${(fs*0.28).toFixed(1)}pt;border-radius:50%;background:var(--gh-accent);margin-right:${(fs*0.24).toFixed(1)}pt;flex:none"></span><span class="t-air" data-slot="${slot}" data-fixed="1" style="font-size:${fs}pt;line-height:${(fs*1.14).toFixed(1)}pt;white-space:nowrap">${e(text)}</span></div>`;

  // ---------- the mail side: smoked glass over the photo (or its mirror image), three small white markups ----------
  const mail = (D, W, band) => { const big = W > 700; const b = D.brand || {}, x0 = W - 262, guides = (D.mode || 'email') !== 'print';
    const ret = [b.brokerage].concat(b.returnAddress || []).filter(Boolean);
    // the photo (or its mirror image) runs on under a thin smoked sheet with no words on it; the return address rides on its own small pane
    let h = GH.glass([x0, -B - 40, 262 + B + 2, H + 2*B + 80], {level: 0, tone: 'dark', r: [0, 0, 0, 0], a: {'data-tint': .22}});
    h += GH.glass([x0 + 8, 9, 262 - 96 - 20, (big ? 12.4 : 11.2)*ret.length + 14], {level: 2, tone: 'dark', r: 12},
      `<div class="abs" data-slot="mail.return" data-fixed="1" style="left:${x0 + 18}pt;top:16pt;font-size:${big ? 9.4 : 8.5}pt;line-height:${big ? 12.4 : 11.2}pt;font-weight:500;color:#fff;white-space:nowrap">${ret.map((s, i) => i ? e(s) : `<b style="font-weight:700">${e(s)}</b>`).join('<br>')}</div>`);
    h += `<div class="mz" data-zone="postage" style="left:${W - 96}pt;top:12pt;width:84pt;height:98.25pt">${guides ? '<span class="g" style="left:0;right:0;top:45pt;text-align:center">Postage</span>' : ''}</div>`;
    h += `<div class="mz" data-zone="address" style="left:${W - 243}pt;top:187.5pt;width:240pt;height:112.5pt">${guides ? '<span class="g" style="left:14pt;top:12pt">Mailing address prints here</span>' + [46, 66, 86].map(y => `<i class="al" style="left:14pt;right:14pt;top:${y}pt"></i>`).join('') : ''}</div>`;
    h += `<div class="mz" data-zone="barcode" style="left:${W - 342}pt;top:387pt;width:${342 + B + 2}pt;height:${45 + B + 2}pt;border-radius:5pt 0 0 0">${guides ? '<span class="g" style="left:14pt;top:18pt">Barcode area, kept clear</span>' : ''}</div>`;
    if(band) h += GH.tile(D, band.photo, [W - 243, 117, 188, 64], {slot: 'mail.photo', r: 12}) + GH.chip(e(band.lead), {slot: 'mail.photo.label', fs: big ? 9.4 : 8.4, h: big ? 20 : 18, abs: [W - 237, 123]});
    return h; };
  // the agent on a postcard back: one compact row on its own smoked pane across both halves of the card (about 48 pt: the short contact
  // block postcard backs take), headshot, name, how to reach them, and the brokerage logo; no broker address (the return address is on the card)
  const card = (D, W) => { const A = D.agent || {}, b = D.brand || {}, big = W > 700, x = 14, y = 333, w = W - 28, hh = 48, hs = D.cardMode === 'none' ? '' : (A.headshot || ''), logo = b.logoKnockout || b.logoOnDark || b.logo || '';
    const tx0 = x + (hs ? 58 : 18), row = [A.phone ? `<b data-slot="agent.phone" data-fixed="1" style="font-weight:700;font-size:${big ? 13 : 12}pt">${e((A.phoneLabel ? A.phoneLabel + ' ' : '') + A.phone)}</b>` : '', A.email ? `<span data-slot="agent.email" data-fixed="1">${e(A.email)}</span>` : '', A.web ? `<span data-slot="agent.web" data-fixed="1">${e(A.web)}</span>` : ''].filter(Boolean).join('<span style="margin:0 7pt;opacity:.7">·</span>');
    return GH.glass([x, y, w, hh], {level: 2, tone: 'dark', r: 16, cls: 'cardpane'},
      (hs ? `<img data-headshot="1" src="${e(hs)}" alt="" style="position:absolute;left:${x + 9}pt;top:${y + 5}pt;width:38pt;height:38pt;border-radius:50%;object-fit:cover;box-shadow:0 0 0 1pt rgba(255,255,255,.7)">` : '')
      + `<div class="abs" style="left:${tx0}pt;top:${y + 6}pt;white-space:nowrap;color:#fff;line-height:18pt"><span data-slot="agent.name" data-fixed="1" style="font-size:${big ? 16 : 15}pt;font-weight:600">${e(A.name || '')}</span>${A.designation ? `<span data-slot="agent.designation" data-fixed="1" style="font-size:8.6pt;font-weight:600;letter-spacing:.12em;margin-left:8pt">${e(A.designation)}</span>` : ''}</div>`
      + `<div class="abs" style="left:${tx0}pt;top:${y + 26}pt;white-space:nowrap;color:#fff;font-size:${big ? 10.6 : 9.6}pt;line-height:16pt;display:flex;align-items:baseline">${row}</div>`
      + (logo ? `<div class="abs" style="left:${x + w - 16 - 170}pt;top:${y + 7}pt;width:170pt;height:34pt;display:flex;align-items:center;justify-content:flex-end"><img data-logo="1" class="cc-logo" src="${e(logo)}" alt="" style="max-height:34pt;max-width:170pt;width:auto;height:auto"></div>` : '')); };
  const fine = (D, W, more) => { const w = W > 700 ? 230 : 210;
    return GH.glass([14, 391, w, 30], {level: 1, tone: 'dark', r: 12}, `<div class="fine" data-slot="pc.fine" data-fine="1" data-fixed="1" style="left:14pt;top:391pt;width:${w}pt;height:30pt;display:flex;align-items:center;justify-content:center;text-align:center;white-space:normal;line-height:9pt;padding:0 12pt">${e([more, (D.companion || {}).fineprint].filter(Boolean).join(' '))}</div>`); };

  // ---------- Just Listed, front: the whole house, the words on glass over the lawn ----------
  PC.listedFront = function(D, W){
    const K = D.sw.pc.jl.front, L = D.listing, big = W > 700, A = across(D, K.hero, 'pcf.hero', W, {hero: true}), m = 28;
    let h = A.html + (A.short ? `<div class="abs" data-under="1" style="left:${A.tw - B - .5}pt;top:${-B}pt;width:${W + 2*B - A.tw + .5}pt;height:${H + 2*B}pt;background:url('${e(D.photos[K.hero].src)}') right center / ${A.tw}pt ${H + 2*B}pt no-repeat;transform:scaleX(-1)"></div>` : '');
    const y = big ? 258 : 266, fsM = big ? 50 : 43, mh = fsM*1.14, aw = big ? 410 : 330, fs = big ? 10.8 : 10.2, lh = big ? 15.4 : 14.6, cy = y + 14 + mh + 9, ty = cy + 24 + 10;
    h += GH.glass([-B - 2, y, W + 2*B + 4, H - y + B + 40], {level: 0, r: [36, 36, 0, 0]},
      status('Just Listed', 'moment', m, y + 14, fsM)
      + GH.fitbox([W - m - aw, y + 14, aw, mh], e(L.address), {slot: 'address', cls: 't-addr', fs: big ? 40 : 33, min: 18, align: 'right', lh: 1})
      + GH.chips([m, cy, W - 2*m, 24], [L.neighborhood, GH.place(L)].concat(GH.facts(L)).filter(Boolean), {slot: 'pcf.fact', fs: big ? 10 : 9, h: 24, gap: big ? 8 : 6})
      + GH.tx([m, ty, W - 2*m, 3*lh], K.line.s, {slot: 'pcf.line', fs, lh, lines: 3}));
    return h; };

  // ---------- Just Listed, back: the yard across the card, two rooms and the write-up on a pane, the mail side on glass ----------
  PC.listedBack = function(D, W){
    const K = D.sw.pc.jl.back, big = W > 700, A = across(D, K.hero, 'pcb.hero', W), pw = W - 262 - 28, ix = 30, iw = pw - 32;
    let h = A.html + (A.short ? GH.mirror('pcb.hero', 'right') : '');
    const gw = (iw - 10)/2, ph = big ? 140 : 124, fs = big ? 11 : 10, lh = big ? 16 : 14.2, ty = 60 + ph + 9, n = Math.round((321 - ty)/lh);
    h += GH.glass([14, 14, pw, 312], {level: 1, tone: 'dark'},
      GH.fitbox([ix, 24, iw, 30], e(K.head), {slot: 'pcb.head', fs: big ? 22 : 19, min: 11})
      + K.photos.map((c, i) => GH.tile(D, c.photo, [ix + i*(gw + 10), 60, gw, ph], {slot: 'pcb.cap' + (i + 1), r: 14}) + FO.roomChip(c, 'pcb.cap' + (i + 1) + '.label', {abs: [ix + i*(gw + 10) + 7, 67]}, {fs: big ? 9.4 : 8.4, h: big ? 21 : 19})).join('')
      + GH.tx([ix, ty, iw, 321 - ty], K.about.s, {slot: 'pcb.about', fs, lh: +((321 - ty)/n).toFixed(2), lines: n}));
    return h + mail(D, W, K.mail || {photo: 'aerial', lead: 'From above'}) + card(D, W) + fine(D, W, '');
  };

  // ---------- Just Sold, front: the house, and beside it a sheet of glass with the news and the pitch to the next seller ----------
  PC.soldFront = function(D, W){
    const K = D.sw.pc.js.front, L = D.listing, Ag = D.agent || {}, J = (D.companion || {}).justSold || {}, big = W > 700;
    const sw = big ? 262 : 232, x0 = big ? 200 : 176, m = 26, cw = sw - m - 22, fsM = big ? 40 : 34, mh = fsM*1.14, fs = big ? 10.4 : 9.6, lh = big ? 15 : 14;
    let h = GH.tile(D, K.hero, [x0, -B, W + B - x0, H + 2*B], {slot: 'jsf.hero', hero: true, safe: [sw - x0 + 12, 0, 0, 0]}) + GH.mirror('jsf.hero', 'left');
    const y1 = big ? 20 : 34, y2 = y1 + mh + 6, y3 = y2 + (big ? 50 : 34), y4 = y3 + 34, y5 = y4 + 29, yA = 350, n = Math.floor((yA - 14 - y5)/lh);
    h += GH.glass([-B - 40, -B - 40, sw + B + 40, H + 2*B + 80], {level: 0, r: [0, 0, 0, 0]},
      status('Just Sold', 'moment', m, y1, fsM)
      + GH.fitbox([m, y2, cw, 28], e(L.address), {slot: 'address', cls: 't-addr', fs: 24, min: 13, lh: 1})
      + (L.neighborhood ? GH.chip(e(L.neighborhood), {slot: 'place', fs: 8.6, h: 20, abs: [m, y3]}) : '')
      + `<div class="abs t-lab" data-slot="jsf.cta" data-fixed="1" style="left:${m}pt;top:${y4}pt;font-size:${big ? 20 : 17}pt;line-height:24pt;letter-spacing:0">${e(J.ctaHead || '')}</div>`
      + GH.tx([m, y5, cw, yA - 14 - y5], K.note.s, {slot: 'jsf.note', fs, lh, lines: n})
      + `<div class="abs t-lab" data-slot="jsf.agent" data-fixed="1" style="left:${m}pt;top:${yA}pt;font-size:12pt;line-height:16pt;letter-spacing:0">${e(Ag.name || '')}</div>`
      + `<div class="abs" data-slot="jsf.phone" data-fixed="1" style="left:${m}pt;top:${yA + 17}pt;font-size:${big ? 16 : 15}pt;line-height:19pt;font-weight:700;color:var(--ink);white-space:nowrap">${e(Ag.phone || '')}</div>`
      + `<div class="abs" data-slot="jsf.next" data-fixed="1" style="left:${m}pt;top:${yA + 38}pt;font-size:9.4pt;line-height:13pt;color:var(--ink);white-space:nowrap">${e(J.ctaNext || '')}</div>`);
    return h; };

  // ---------- Just Sold, back: the street from above, the pitch on a pane, the mail side on glass ----------
  PC.soldBack = function(D, W){
    const K = D.sw.pc.js.back, L = D.listing, J = (D.companion || {}).justSold || {}, big = W > 700, A = across(D, K.hero, 'jsb.hero', W), pw = W - 262 - 28, ix = 30, iw = pw - 32;
    let h = A.html + (A.short ? GH.mirror('jsb.hero', 'right') : '');
    // the news first, set clearly bigger than the agent's name on the card below: "Just Sold" and the street on one smoked pane
    h += GH.glass([14, 14, big ? 330 : 300, (big ? 120 : 134) - 24], {level: 1, tone: 'dark', r: 22},
      status('Just Sold', 'moment', 30, big ? 22 : 26, big ? 40 : 38)
      + GH.fitbox([30, (big ? 22 : 26) + (big ? 46 : 44) + 4, (big ? 330 : 300) - 32, 26], e(L.address), {slot: 'address', cls: 't-addr', fs: big ? 24 : 22, min: 14, lh: 1}));
    const py = big ? 120 : 134, fs = big ? 11 : 10, ty = py + 42, pwI = big ? 215 : 0, tw = iw - (pwI ? pwI + 12 : 0), n = Math.round((315 - ty)/(big ? 15.4 : 14)), lh = +((315 - ty)/n).toFixed(2);
    h += GH.glass([14, py, pw, 325 - py], {level: 1, tone: 'dark'},
      GH.fitbox([ix, py + 9, iw, 28], e(J.ctaHead || K.head), {slot: 'jsb.head', fs: big ? 21 : 18, min: 10})
      + GH.tx([ix, ty, tw, 315 - ty], K.about.s, {slot: 'jsb.about', fs, lh, lines: n})
      + (pwI ? GH.tile(D, K.front || 'front3', [ix + iw - pwI, ty, pwI, 315 - ty], {slot: 'jsb.photo', r: 14}) + GH.chip('Front of the home', {slot: 'jsb.photo.label', fs: 9.4, h: 21, abs: [ix + iw - pwI + 7, ty + 7]}) : ''));
    return h + mail(D, W, K.mail || {photo: 'patio', lead: 'Backyard'}) + card(D, W) + fine(D, W, '');
  };

  PC.card = function(D, W){ const P = D.piece || {}, sold = P.card === 'sold', back = P.side === 'back';
    return sold ? (back ? PC.soldBack(D, W) : PC.soldFront(D, W)) : (back ? PC.listedBack(D, W) : PC.listedFront(D, W)); };
})();

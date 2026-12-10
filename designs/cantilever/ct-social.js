/* Cantilever socials: Just Listed, Open House and Just Sold in every shape (post, story, square, pin, wide, Google) and the set's own
   carousel slides. The same planes as the print pieces, in screen sizes: the house fills the top, clean; the lapis slab lies over its
   foot with the words; the gold plate hangs over the slab's top edge with the moment. Type sizes come from how wide each shape shows
   on a phone (templates/_shared/readsize.js: 12 px for reading text, 16 px for the date, the time and the street).
   Carousel: each slide is one room, whole and clean, the slab over its foot with that room's lines and the gold plate with its name
   (the moment on the first slide). No slide numbers. */
(function(){
  const S = window.CTS = {}, esc = CT.esc;
  const SHOWN = {post: 393, slide: 393, square: 393, pin: 393, story: 393, wide: 330, gbp: 360};
  const order = (D, mo) => { const so = (D.companion || {}).social || {}, all = (so.order || {})[mo] || Object.keys(so.slides || {}); return all.filter(id => (D.photos || {})[id]); };
  window.SocialSlides = (D, moment) => order(D, moment).slice(0, moment === 'js' ? 2 : 19);
  // a line of type at a set size: {slot, t (text) | html, cls, face, w (weight), max, min, track, color, style}
  const size = (it, width) => { const tt = it.two ? it.two.reduce((a, b) => CT.em(a, it.face || 'Onest', it.w || 500) >= CT.em(b, it.face || 'Onest', it.w || 500) ? a : b) : it.t, em = CT.em(tt, it.face || 'Onest', it.w || 500), tr = (it.track || 0)*String(tt).length; return Math.max(it.min || 0, Math.min(it.max, Math.floor(4*(width - 1 - tr)/em)/4)); };
  const line = (it, x, y, w, s) => `<div class="${it.cls || 'head'}" data-slot="${it.slot}" data-fixed="1" data-lines="${it.two ? 2 : 1}" ${it.small ? 'data-small="1"' : ''} style="left:${x}pt;top:${y}pt;width:${w}pt;font-size:${s}pt;line-height:${(s*(it.lh || 1.16)).toFixed(2)}pt;height:${(s*(it.lh || 1.16)*(it.two ? 2 : 1)).toFixed(2)}pt;white-space:nowrap;${it.track ? `letter-spacing:${it.track}pt;` : ''}${it.color ? `color:${it.color};` : ''}${it.style || ''}">${it.html || (it.two ? it.two.map(esc).join('<br>') : esc(it.t))}</div>`;
  const stack = (items, x, y, w, gap) => { let h = '', yy = y; items.forEach(it => { if(it.logo){ h += it.logo(x, yy, w); yy += it.h + gap; return; }
      const s = it.s || size(it, w); h += line(it, x, yy, w, s); yy += s*(it.lh || 1.16)*(it.two ? 2 : 1) + gap; }); return {h: yy - gap - y, html: h}; };
  const height = (items, w, gap) => items.reduce((a, it) => a + (it.logo ? it.h : (it.s = size(it, w))*(it.lh || 1.16)*(it.two ? 2 : 1)) + gap, -gap);
  // the exterior whose whole house fits a box of this shape
  const need = p => p && p.box ? (p.box[2] - p.box[0])*1.05*((p.w || 3)/(p.h || 2)) : 0;   // the narrowest box (width over height) that still shows the whole house
  // does the photo's whole house fit a box of this shape (as S.hero judges it)
  S.fits = (D2, id, asp) => { const p = D2.photos[id], bx = p.box; if(!bx) return true; const ia = (p.w || 3)/(p.h || 2), vw = Math.min(1, asp/ia), vh = Math.min(1, ia/asp); return (bx[2] - bx[0]) <= vw*.985 && (bx[3] - bx[1]) <= vh*.86; };
  S.hero = (D, pref, aspect) => { const c = [pref, 'front', 'front3', 'front2'].filter((v, i, a) => v && a.indexOf(v) === i && (D.photos || {})[v]);
    const fits = id => { const p = D.photos[id], b = p.box; if(!b) return true; const ia = (p.w || 3)/(p.h || 2), vw = Math.min(1, aspect/ia), vh = Math.min(1, ia/aspect); return (b[2] - b[0]) <= vw*.985 && (b[3] - b[1]) <= vh*.86; };
    return c.find(fits) || c.slice().sort((a, b) => need(D.photos[a]) - need(D.photos[b]))[0]; };
  // the gold plate with the moment, over the slab's top edge at the left, off the left edge
  const plate = (slot, text, top, ps, mg, W) => { const hh = Math.round(ps*2.1), tw = CT.em(String(text).toUpperCase(), 'Geologica', 700)*ps + String(text).length*ps*.07, w = Math.min(W - mg, tw + mg*2.1), y = Math.round(top - hh*.55);
    return {b: y + hh, html: CT.slab(0, y, w, hh, 'gold', {style: 'z-index:6'}) + `<div class="big ink" data-slot="${slot}" data-fixed="1" data-lines="1" style="left:${mg}pt;top:${y}pt;width:${w - mg*1.6}pt;height:${hh}pt;line-height:${hh}pt;font-size:${ps}pt;letter-spacing:.07em;z-index:7">${esc(text)}</div>`}; };

  S.build = D => { const P = D.piece || {}, [pw, ph] = P.px || [1080, 1350], W = pw/2*.75, H = ph/2*.75, shape = P.shape || 'post', mo = P.moment || 'jl';
    const f = 2*(SHOWN[shape] || 393)/pw/.75, up = v => Math.ceil(4*v/f)/4, body = up(12.5), ev = up(16.6), small = up(10.4);   // pt that show at 12 / 16 / 10 px on a phone
    if(shape === 'slide') return S.slide(D, W, H, body, ev, mo);
    const land = W > H, L = D.listing, A = D.agent || {}, so = (D.companion || {}).social || {}, JS = (D.companion || {}).justSold || {};
    const two = shape === 'story' || shape === 'pin', sold = mo === 'js', oh = mo === 'oh', O = CT.openHouse(D), word = sold ? 'Just Sold' : oh ? 'Open House' : 'Just Listed'; let h = '';
    const mg = Math.max(12, W*.045), x0 = mg; let x1 = W - mg, tw = x1 - x0, gap = Math.round(body*.3), pad = Math.round(body*(land ? .7 : .95));
    const disp = 'Geologica', gold = 'var(--ct-gold)';
    // 12/6, taller houses: a landscape shape whose top half can't hold any exterior's whole house (a two-story or taller home in a wide
    // strip) turns the stack on its side: the house full height at the right, the lapis slab down the left over its edge with the words
    const sq = shape === 'square', sideAsp = W/(H*(land ? .6 : .55)), pref0 = (so[mo] || {}).hero || (sold ? 'front3' : 'front'), hero0 = land || sq ? S.hero(D, pref0, sideAsp) : null;   // the square too, for a four-story home
    const side = (land || sq) && hero0 && !S.fits(D, hero0, sideAsp), sp = side ? Math.round(Math.min(W*.5, Math.max(W*.36, H*need(D.photos[hero0])*1.1))) : 0, sbite = Math.round(W*.02);
    if(side){ x1 = W - sp - mg*.8; tw = x1 - x0; }
    const street = {slot: 'address', t: L.address, cls: 'addr', face: disp, w: 600, max: body*2.5, min: ev, lh: 1.14};
    const hood = {slot: 'place', t: String([L.neighborhood, L.city].filter(Boolean).join('  ·  ')).toUpperCase(), cls: 'kick', face: disp, w: 600, max: small, min: small, track: small*.2, small: 1, lh: 1.3, style: 'text-transform:uppercase;'};
    const F = CT.facts(L).slice(0, 3).map(x => `${x.n} ${x.l.replace('Square Feet', 'Sq Ft')}`), facts = k => ({slot: 'fact.line', t: F.slice(0, k).join('  ·  '), cls: 'say', w: 500, max: body, min: body, lh: 1.3, color: 'var(--ct-soft)'});
    const name = {slot: 'agent.name', t: A.name || '', cls: 'addr', face: disp, w: 600, max: body*(side ? 1.15 : 1.36), min: body, lh: 1.18}, phone = {slot: 'agent.phone', t: A.phone || '', cls: 'say', w: 600, max: body, min: body, lh: 1.25, style: 'font-weight:600;'};
    const ask = {slot: 'cta', t: JS.ctaHead || 'Thinking about selling?', cls: 'head', face: disp, w: 500, max: body*1.25, min: body, lh: 1.25, color: gold};
    const date = {slot: 'oh.date', t: O.long, cls: 'addr', face: disp, w: 600, max: body*2.4, min: ev, lh: 1.14}, time = {slot: 'oh.time', t: O.time, cls: 'head', face: disp, w: 500, max: ev*1.12, min: ev, lh: 1.2, color: gold};
    const logoH = Math.round(body*(land ? 1.5 : 1.9));
    // two lines sharing one row: the first at the left edge, the second at the right, on one baseline
    const pair = (a, b, w) => { a.s = a.min; const wa = CT.em(a.t, a.face || 'Onest', a.w || 500)*a.s; b.s = Math.max(b.min, Math.min(b.max, Math.floor(4*(w - wa - body - 1)/CT.em(b.t, b.face || 'Onest', b.w || 500))/4));
      const cell = it => `<div class="${it.cls || 'head'}" data-slot="${it.slot}" data-fixed="1" data-lines="1" style="position:static;font-size:${it.s}pt;line-height:${(it.s*(it.lh || 1.16)).toFixed(2)}pt;white-space:nowrap;${it.color ? `color:${it.color};` : ''}${it.style || ''}">${it.html || esc(it.t)}</div>`;
      return {h: Math.max(a.s*(a.lh || 1.16), b.s*(b.lh || 1.16)), logo: (x, y, ww) => `<div class="abs" style="left:${x}pt;top:${y}pt;width:${ww}pt;display:flex;align-items:baseline;justify-content:space-between;z-index:4">${cell(a)}${cell(b)}</div>`}; };
    const fk = CT.em(facts(3).t, 'Onest', 500)*body <= tw - 1 ? 3 : 0;   // all three facts or none
    const small2 = Object.assign({}, street, {slot: 'street', max: body*1.3, min: body});
    const mk = () => land ? (oh ? [date, pair(time, small2, tw)] : sold ? [street, ask] : [street, fk ? facts(3) : hood])
                          : (oh ? [date, time, street] : sold ? [street, hood, ask] : [street, hood].concat(fk ? [facts(3)] : []));
    let rows = mk(), hr = height(rows, tw, gap), agent, rowH;
    if(land && !side){ const pw2 = CT.em(phone.t, 'Onest', 600)*body, lgw = Math.min(tw*.25, logoH*3.6), ns = Math.max(body, Math.min(body*1.3, Math.floor(4*(tw - lgw - pw2 - 2*body)/CT.em(name.t, disp, 600))/4));
      rowH = Math.max(ns*1.18, logoH);
      agent = y => `<div class="abs" style="left:${x0}pt;top:${y + (rowH - ns*1.18)/2}pt;width:${tw - lgw - body}pt;display:flex;align-items:baseline;gap:${(body*.8).toFixed(1)}pt;z-index:4">`
        + `<div class="addr" data-slot="agent.name" data-fixed="1" data-lines="1" style="position:static;font-size:${ns}pt;line-height:${(ns*1.18).toFixed(2)}pt">${esc(name.t)}</div>`
        + `<div class="say" data-slot="agent.phone" data-fixed="1" data-lines="1" style="position:static;font-size:${body}pt;line-height:${(ns*1.18).toFixed(2)}pt;font-weight:600">${esc(phone.t)}</div></div>`
        + CT.logo(D, x1 - lgw, y + (rowH - logoH)/2, lgw, logoH, false, 'brand.logo'); }
    else { const nw = Math.ceil(CT.em(name.t, disp, 600)*name.max + 2), lgw = Math.min(tw*.36, tw - nw - 8); rowH = name.max*1.18 + body*1.25 + 2;
      agent = y => line(name, x0, y, tw - lgw - 8, name.max) + line(phone, x0, y + name.max*1.18 + 2, tw - lgw - 8, body)
        + CT.logo(D, x1 - lgw, y + (rowH - Math.min(rowH, logoH*1.25))/2, lgw, Math.min(rowH, logoH*1.25), false, 'brand.logo'); }
    const ps = Math.round(Math.max(ev, body*(land ? 1.5 : 1.7))), lip = Math.round(ps*2.1*.45);   // the plate's type; how far the plate reaches down into the slab
    let band = lip + hr + gap*2.2 + rowH + 2*pad;
    // a landscape shape keeps more than half its height for the house: the street (or the date) steps down until the words leave it that
    if(land) for(const k of [2.2, 1.9, 1.6, 1.4, 1]){ if(band <= H*.47) break; street.max = Math.max(ev, body*k); date.max = Math.max(ev, body*k); rows = mk(); hr = height(rows, tw, gap); band = lip + hr + gap*2.2 + rowH + 2*pad; }
    if(side){ const P0 = plate(oh ? 'oh.banner' : 'moment', word, Math.round(mg*.5) + Math.round(ps*2.1*.55), ps, mg, W - sp);
      // the column is narrow: the date on two lines, the neighborhood and the facts only when they fit its width; the agent's row sits
      // at the foot, the words centered between the plate and it
      const fitsW = it => CT.em(it.t, it.face || 'Onest', it.w || 500)*it.max + (it.track || 0)*String(it.t).length <= tw - 1;
      const wd = Object.assign({}, date, {slot: 'oh.weekday', t: O.weekday + ','}), md = Object.assign({}, date, {t: O.monthDay});
      const hood1 = fitsW(hood) ? hood : Object.assign({}, hood, {t: String(L.neighborhood || L.city || '').toUpperCase()});
      const factRows = fitsW(facts(3)) ? [facts(3)] : CT.facts(L).slice(0, 3).map((x, i) => ({slot: 'fact.line' + i, t: `${x.n} ${x.l.replace('Square Feet', 'Sq Ft')}`, cls: 'say', w: 500, max: body, min: body, lh: 1.3, color: 'var(--ct-soft)'}));
      rows = oh ? [wd, md, time, small2] : sold ? [street, hood1, ask] : [street, hood1].concat(factRows);
      const ay = H - pad - rowH, room = ay - gap*1.2 - P0.b - pad*.6;
      // the words step down in size until they fit between the plate and the agent's row; failing that the facts go
      // (12/6) a street too long for the narrow column at a good size goes on two lines (the number over the street's name)
      const pr = String(L.address || '').match(/^(\S+)\s+(.+)$/), street2 = pr ? Object.assign({}, street, {two: [pr[1], pr[2]]}) : null; let stc = street;
      for(const k of [2.4, 2.1, 1.8, 1.55, 1.35]){ const sz = Math.max(ev, body*k); [street, street2, wd, md].forEach(it => { if(it){ it.max = sz; delete it.s; } });
        if(street2 && !oh){ const use = size(street2, tw) > size(street, tw)*1.2 ? street2 : street; rows = rows.map(it => it === stc ? use : it); stc = use; }
        rows.forEach(it => delete it.s); hr = height(rows, tw, gap); if(hr <= room) break; }
      if(hr > room && !oh && !sold){ rows = [stc, hood1].concat(fitsW(facts(3)) ? [facts(3)] : []); hr = height(rows, tw, gap); }
      if(hr > room && oh){ rows = [wd, md, time]; hr = height(rows, tw, gap); }
      let y0 = P0.b + Math.max(pad*.6, (ay - gap*1.2 - P0.b - hr)/2), stH = '';
      // an Open House: the street sits under the plate and the event (date and time) is centered between it and the agent's row
      if(oh && rows.includes(small2)){ const ev0 = rows.filter(it => it !== small2), st = stack([small2], x0, P0.b + pad*.6, tw, gap), eh = height(ev0, tw, gap), top0 = P0.b + pad*.6 + st.h;
        stH = st.html; rows = ev0; hr = eh; y0 = top0 + (ay - top0 - eh)/2; }
      h += CT.photo(D, hero0, W - sp - sbite, 0, sp + sbite, H, 'hero', {keep: [sbite/(sp + sbite), 0, 1, 1]});
      h += CT.slab(0, 0, W - sp, H, 'lapis', {fascia: 'r'}) + P0.html;
      h += stH + stack(rows, x0, y0, tw, gap).html + agent(ay);
      return {W, H, html: h}; }
    const pref = (so[mo] || {}).hero || (sold ? 'front3' : 'front'), bite = Math.round(H*.03);
    // the house whole with air at its sides: when the photo over the words would be too upright for that, the words take more room
    if(!two){ const pick = S.hero(D, pref, W/(H - band)), nd = need((D.photos || {})[pick])*1.04;
      const extra = Math.min(H*.09, Math.max(0, (H - band) - W/nd)); if(extra > 1){ pad += extra*.3; gap += extra*.4/(rows.length + 1.2); hr = height(rows, tw, gap); band = lip + hr + gap*2.2 + rowH + 2*pad; } }
    const top = H - band;
    if(two){ const h1 = Math.round(Math.min(top*.58, W/.98)), hero = S.hero(D, pref, W/h1), room = (so[mo] || {}).room || (sold ? 'yard2' : 'living2'), g = Math.round(W*.014);
      h += CT.photo(D, hero, 0, 0, W, h1, 'hero');
      h += CT.photo(D, room, 0, h1 + g, W, top + bite - h1 - g, 'room', {keep: [0, 0, 1, (top - h1 - g)/(top + bite - h1 - g)]}); }
    else { const hero = S.hero(D, pref, W/top); h += CT.photo(D, hero, 0, 0, W, top + bite, 'hero', {keep: [0, 0, 1, top/(top + bite)]}); }
    h += CT.slab(0, top, W, band, 'lapis', {fascia: 't'});
    h += plate(oh ? 'oh.banner' : 'moment', word, top, ps, mg, W).html;
    const y = top + lip + pad;
    h += stack(rows, x0, y, tw, gap).html + agent(y + hr + gap*2.2);
    return {W, H, html: h}; };

  // ---------- a carousel slide ----------
  // One room, whole and clean, off the top and both sides; the lapis slab over its foot with that room's lines; the gold plate over the
  // slab's top edge with the room's name (the moment on the first slide). Every Open House slide carries the date and the time; the
  // Just Sold slides carry seller lines, never a write-up of the house. No slide numbers.
  S.slide = (D, W, H, body, ev, mo) => { const P = D.piece, L = D.listing, ids = order(D, mo).slice(0, mo === 'js' ? 2 : 19), i = Math.max(0, ids.indexOf(P.photo));
      let c = ((((D.companion || {}).social || {}).slides) || {})[P.photo] || {}; const mg = Math.max(12, W*.045), ph = (D.photos || {})[P.photo]; let h = '';
      const O = CT.openHouse(D), oh = mo === 'oh', sold = mo === 'js', JS = (D.companion || {}).justSold || {}, word = sold ? 'Just Sold' : oh ? 'Open House' : 'Just Listed';
      if(sold) c = Object.assign({}, c, {s: ((D.cantilever || {}).jsLines || []).slice(i*9).concat(((D.cantilever || {}).jsLines || []).slice(0, i*9))});
      const nd = need(ph), ps = Math.round(body*1.5), lip = Math.round(ps*2.1*.45), pad = Math.round(body*1.1), bite = Math.round(H*.03), tw = W - 2*mg;
      const title = i === 0 ? L.address : sold ? (JS.ctaHead || 'Thinking about selling?') : '', hs = Math.round(body*1.9), titleH = title ? hs*1.2 + 4 : 0;
      const when = [O.long, O.time].filter(Boolean).join('  ·  '), kq = oh, kk = kq ? Math.min(body*1.9, Math.floor(4*(tw*.97)/CT.em(when, 'Geologica', 600))/4) : 0, kH = kq ? kk*1.3 + 4 : 0, lhw = (body + .5)*1.42;   // the date and the time, the slide's full width
      // the photo keeps the room's own shape as far as the slide allows; the words take whole lines
      const room = H - pad - lip - pad - titleH - kH, Ln = Math.max(3, Math.ceil((room - Math.min(H*.7, nd ? W/nd : W/1.38))/lhw - .001)), hp = +(room - Ln*lhw).toFixed(2);
      h += CT.photo(D, P.photo, 0, 0, W, hp + bite, 'room', {keep: [0, 0, 1, hp/(hp + bite)]});
      h += CT.slab(0, hp, W, H - hp, 'lapis', {fascia: 't'});
      h += plate(i === 0 ? 'moment' : 'slide.label', i === 0 ? word : sold ? word : (c.lead || word), hp, ps, mg, W).html;
      let y = hp + lip + pad;
      if(kq){ h += line({slot: 'oh.when', t: when, cls: 'head', face: 'Geologica', w: 600, color: 'var(--ct-gold)', style: 'font-weight:600;'}, mg, y, tw, kk); y += kH; }
      if(title){ h += line({slot: 'slide.title', t: title, cls: 'addr'}, mg, y, tw, Math.min(hs, Math.floor(4*(tw - 2)/CT.em(title, 'Geologica', 600))/4)); y += titleH; }
      h += CT.tx('slide.words', mg, y, tw, +(Ln*lhw).toFixed(2), c, {size: [body + .5, body], lh: 1.42, lead: ''});
      return {W, H, html: h}; };

  S.run = () => CT.run(D => S.build(D));
})();

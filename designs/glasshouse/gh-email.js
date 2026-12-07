/* Glasshouse: the Open House email (the email version of the Open House flyer), 600 CSS px wide, drawn in px (GH.U = 'px').
   The same hand as the print pieces: the house stands whole between two sheets of glass. The upper sheet lies over the sky's
   mirror image and carries the event (the date the largest words on the page), the street and the city line; the lower sheet
   lies over the lawn and its mirror image and carries the fact chips, the headline and write-up, two small sharp room photos
   with their room chips and captions, and the agent with the brokerage's one logo on a raised light pane. */
(function(){
  const GE = window.GE = {};
  const e = s => GH.esc(s);
  GE.email = function(D){
    const K = (D.companion || {}).email || {}, L = D.listing || {}, A = D.agent || {}, b = D.brand || {}, F = FO.ohFields(D);
    const W = 600, PL = 28, CW = W - 2*PL, HH = 400;
    // a broker or REALTOR(R) open house may add what is served and a note: one line each under the time, only when filled in
    const O = D.openHouse || {}, more = (!O.kind || O.kind === 'public') ? [] : [['oh.refreshments', O.refreshments], ['oh.note', O.note]].filter(m => String(m[1] || '').trim());
    const dy = more.length ? more.length*28 + 8 : 0, Y0 = 204 + dy;
    const facts = GH.facts(L).concat(L.garage ? [L.garage] : []);
    // the house, whole, with its mirror image above and below
    let h = GH.tile(D, K.hero, [0, Y0, W, HH], {slot: 'email.hero', hero: true}) + GH.mirror('email.hero', 'top') + GH.mirror('email.hero', 'bottom');
    // upper sheet: the event, then where
    const TOP = Y0 + 76;
    h += GH.glass([-2, -40, W + 4, TOP + 40], {level: 0, r: [0, 0, 40, 40], a: {'data-noise': 3}},
      `<div class="abs" style="left:${PL}px;top:22px;display:flex;align-items:center;height:56px"><span style="display:inline-block;width:19px;height:19px;border-radius:50%;background:var(--gh-accent);margin-right:13px"></span><span class="t-lab" data-slot="oh.label" data-fixed="1" style="font-size:${F.label.length > 12 ? 40 : 56}px;line-height:56px;letter-spacing:0">${e(F.label)}</span></div>`
      + GH.fitbox([PL, 82, CW, 50], e(F.date), {slot: 'oh.date', fs: 42, min: 32, lh: 1.08})
      + `<div class="abs" data-slot="oh.time" data-fixed="1" style="left:${PL}px;top:134px;font-size:29px;line-height:36px;font-weight:500;white-space:nowrap;color:var(--ink)">${e(F.time)}</div>`
      + more.map((m, i) => `<div class="abs" data-slot="${m[0]}" data-fixed="1" style="left:${PL}px;top:${174 + i*28}px;width:${CW}px;font-size:20px;line-height:28px;white-space:nowrap;color:var(--ink)">${e(String(m[1]).trim())}</div>`).join('')
      + GH.fitbox([PL, 180 + dy, CW, 46], e(L.address), {slot: 'address', cls: 't-addr', fs: 39, min: 28, lh: 1})
      + `<div class="abs t-lab" data-slot="place" data-fixed="1" style="left:${PL}px;top:${229 + dy}px;font-size:18px;line-height:24px">${e([L.neighborhood, GH.place(L)].filter(Boolean).join('  ·  '))}</div>`);
    // lower sheet
    const S = Y0 + 294; let y = S + 26, inner = '';
    inner += GH.chips([PL, y, CW, 92], facts, {slot: 'email.fact', fs: 20, h: 42, gap: 8}); y += 92 + 20;
    inner += GH.fitbox([PL, y, CW, 44], e(K.head), {slot: 'email.head', fs: 32, min: 20, lh: 1.12}); y += 44 + 8;
    inner += GH.tx([PL, y, CW, 150], (K.intro || {}).s, {slot: 'email.intro', fs: 20, lh: 30, lines: 5}); y += 150 + 24;
    // two rooms: each a small sharp photo with its room chip, its caption beside it on the glass over the photo's own mirror image
    const cw2 = 280, pw = CW - 16 - cw2, ph = 196, capN = 6, capLh = 28;   // a caption 280 px wide holds full lines at 20 px; narrower ones rarely do
    (K.row || []).slice(0, 2).forEach((c, i) => { const left = i % 2 === 0, x = left ? PL : PL + cw2 + 16, cx2 = left ? PL + pw + 16 : PL, slot = 'email.cap' + (i + 1);
      inner += GH.tile(D, c.photo, [x, y, pw, ph], {slot, cls: 'ge-room', style: 'border-radius:14px;'}) + GH.mirror(slot, left ? 'right' : 'left') + (i === 1 ? GH.mirror(slot, 'bottom') : '')
        + GH.chip(e(c.lead), {slot: slot + '.label', fs: 20, h: 40, abs: [x + 10, y + 10]})
        + `<div class="cap" style="${GH.box([cx2, y, cw2, ph])}">` + GH.tx([0, 0, cw2, ph], c.s, {slot, lines: capN, fs: 20, lh: capLh, cls: 'a'}) + '</div>';
      y += ph + (i === 0 ? 16 : 26); });
    // the agent and the one logo, on a raised light pane
    const ch = 142, cx = PL - 4, cw = CW + 8;
    inner += GH.glass([cx, y, cw, ch], {level: 2, tone: 'light', r: 22, a: {'data-noise': 3}},
      `<div class="abs" data-slot="agent.name" data-fixed="1" style="left:${cx + 26}px;top:${y + 22}px;font-size:26px;line-height:32px;font-weight:600;white-space:nowrap;color:var(--ink)">${e(A.name)}</div>`
      + `<div class="abs" data-slot="agent.phone" data-fixed="1" style="left:${cx + 26}px;top:${y + 58}px;font-size:22px;line-height:30px;font-weight:500;white-space:nowrap;color:var(--ink)">${e([A.phoneLabel, A.phone].filter(Boolean).join(' '))}</div>`
      + `<div class="abs" data-slot="agent.email" data-fixed="1" style="left:${cx + 26}px;top:${y + 90}px;font-size:20px;line-height:28px;white-space:nowrap;color:var(--ink)">${e(A.email)}</div>`
      + (b.logo ? `<img src="${e(b.logo)}" alt="" style="position:absolute;left:${cx + cw - 26 - 196}px;top:${y + 20}px;width:196px;height:${ch - 40}px;object-fit:contain;object-position:right center">` : `<div class="abs logo t-lab" style="left:${cx + cw - 26 - 220}px;top:${y + 54}px;width:220px;text-align:right;font-size:22px;line-height:30px">${e(b.brokerage)}</div>`));
    y += ch + 28;
    h += GH.glass([-2, S, W + 4, y - S + 40], {level: 0, r: [40, 40, 0, 0], a: {'data-noise': 3}}, inner);
    return {html: h, W, H: y};
  };
  /* Narrow captions: the engine's fill (GH.fill) tries a pool's lines in pool order only, which rarely fills a caption about 27
     letters wide. This pass takes each box the engine left unfilled and tries the same pool's lines in other orders until every
     line is full (86%, the last 93%; failing that 82% and 90%, the shared stand-in measure), then justifies it the way the engine does. Returns the slots it filled. */
  GE.refill = function(D){
    const txs = [...document.querySelectorAll('.tx[data-pool]')], avoid = new Set(((D.glasshouse || {}).avoid) || []), done = [];
    txs.filter(el => !el.dataset.filled).forEach(el => {
      const T = +el.dataset.lines, was = el.textContent, others = txs.filter(o => o !== el).map(o => o.textContent).join(' ');
      const pool = [...new Set(JSON.parse(el.dataset.pool))].filter(s => s && !avoid.has(s) && !others.includes(s)); if(!pool.length || !T) return;
      el.style.textAlign = 'left'; el.style.textAlignLast = 'auto';
      el.textContent = pool.join(' '); const f0 = GH.measure(el), cpl = el.textContent.length/Math.max(.5, f0.length - 1 + f0[f0.length - 1]);
      const lo = cpl*(T - 1 + .8), hi = cpl*(T + .1); let best = null, seed = 7;
      const rnd = () => (seed = (seed*1103515245 + 12345) % 2147483648)/2147483648;   // the same draw on every render
      for(let t = 0; t < 6000 && !(best && best.stop); t++){
        const order = pool.map((_, i) => i); for(let i = order.length - 1; i > 0; i--){ const j = Math.floor(rnd()*(i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
        const idx = []; let len = 0; for(const i of order){ const l2 = len + (len ? 1 : 0) + pool[i].length; if(l2 > hi) continue; idx.push(i); len = l2; if(len >= lo) break; }
        if(len < lo) continue;
        el.textContent = idx.map(i => pool[i]).join(' '); const f = GH.measure(el); if(f.length !== T) continue;
        const mn = T > 1 ? Math.min(...f.slice(0, -1)) : 1, last = f[T - 1];
        // full by the engine's own measure (86%, last 93%) when a set reaches it; else by the shared stand-in measure (82%, last 90%: templates/_shared/standinfit.js)
        const tier = mn >= .86 && last >= .93 ? 2 : mn >= .82 && last >= .9 ? 1 : 0; if(!tier) continue;
        if(!best || tier > best.tier || (tier === best.tier && mn + last > best.sc)) best = {tier, sc: mn + last, idx, stop: tier === 2 && mn >= .9 && last >= .96};
      }
      if(!best){ el.textContent = was; return; }
      el.textContent = best.idx.map(i => pool[i]).join(' '); el.style.textAlign = 'justify'; el.style.textAlignLast = T > 1 ? 'justify' : 'auto'; el.dataset.filled = '1'; done.push(el.dataset.slot);
    });
    return done;
  };
})();

/* Pale Gallery fold-over and two-sided flyer builders (grown from the FXS-14 builders; the hand is the approved Open House library
   flyer B01). Panel coordinates in pt: trim 612 x 792 (the proof page adds a 9 pt bleed; anything that bleeds runs to -9 / 621 / 801).
   B01's closed frame sits at 20/30/592/776 on every panel, drawn last. After the fill: FO.refit sets any block, caption row or table
   that still misses the fill rules again (type size, line count, caption widths, at its own height); FO.capSnug / frontSnug / sideCenter /
   leftHead close the room a block did not use. */
(function(){
  const FO = window.FO = {}, esc = SW.esc;
  FO.tp = h => `<div class="abs tp" style="left:0;top:0;width:612pt;height:792pt">${h}</div>`;
  FO.cards = (D, ids) => (ids || []).map(id => FXS.cardFor(D, id)).filter(Boolean);
  FO.lead = (D, id) => { const P = ((D.sw || {}).plan || {}), l = (P.leads || {})[id] || (FXS.cardFor(D, id) || {}).lead || FXS.labelFor(id); return FXS.leadLabel(l).name; };
  FO.kick = (t, x, y, slot) => `<div class="abs fo-kick" style="left:${x}pt;top:${y}pt" data-slot="${slot}" data-lines="1">${esc(String(t).toUpperCase())}</div>`;
  FO.title = (t, x, y, w, slot, lines, fs) => `<div class="abs fo-title" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${lines*fs*1.4}pt;font-size:${fs}pt;line-height:${fs*1.4}pt" data-slot="${slot}" data-lines="${lines}" data-fine="1">${esc(String(t).replace(/\.$/, '').toUpperCase())}</div>`;
  FO.wu = (list, x, y, w, h, slot, fs, lh, cls) => { const n = Math.max(2, Math.floor(h/lh)), tr = []; for(let q = n; q >= 2; q--) tr.push(q);
    return `<div class="abs ${cls || 'wu'}" data-slot="${slot}" data-lines="${n}" data-try="${tr.join(',')}" data-lh="${lh}" ${FXS.sd(list)} style="left:${x}pt;top:${y}pt;width:${w}pt;height:${n*lh}pt;font-size:${fs}pt;line-height:${lh}pt"></div>`; };
  // a write-up that keeps its full width (never narrowed), justified, last line at least 90% full: owner 11/8 (FXS-14 r3 p6/p12; carried to every write-up beside the plan or deck)
  FO.full = s => s.replace('data-slot=', `data-narrow="0" data-fill="0.9" data-lfill="0.8" data-justify="1" data-h0="${(/height:([\d.]+)pt/.exec(s) || [0, 0])[1]}" data-slot=`);   // set ragged while the sentences are picked (every line 80%+), justified after the fill
  // after the fill: a full-width write-up whose sentences end short of its box takes the smallest bigger type (0.25 pt steps, up to 1.25x) at which a set of its sentences fills the box,
  // every line still 80%+ and the last 90%+ set ragged; then it is justified (owner 11/7 "a back that still has room takes bigger type"; 11/8 no blank space)
  FO.grow = () => document.querySelectorAll('[data-justify]').forEach(el => { if(!el.textContent.trim() || !SW.pfN) return;
    const H = el.dataset.span ? +el.dataset.span : +(el.dataset.h0 || parseFloat(el.style.height)), cs = getComputedStyle(el), fs0 = parseFloat(cs.fontSize)*0.75, r = (parseFloat(cs.lineHeight)*0.75)/fs0 || 1.5;
    const keep = el.innerHTML; el.style.textAlign = 'left'; el.style.height = 'auto'; let best = null;
    for(let fs = fs0; fs <= fs0*(el.dataset.center ? 1.45 : 1.25) + 0.01 && !best; fs += 0.25){ el.style.fontSize = fs + 'pt'; el.style.lineHeight = (fs*r) + 'pt';   // the smallest step up that fills the box
      const T = Math.floor((H + 0.5)/(fs*r)); if(T < 2) continue;
      if(fs === fs0 && !el.dataset.diag){ const n0 = SW.lines(el).n; if((n0 === T || n0 === T - 1) && n0*fs*1.7 >= H){ best = {fs, n: n0, pick: null}; break; } }   // the fill already filled it at this size: same answer, no second search
      for(const t of [T, T - 1]){ if(t*fs*1.7 < H) continue; const b = SW.pfN(el, t); if(b){ best = {fs, n: t, pick: b.pick}; break; } } }
    if(!best){ el.style.fontSize = fs0 + 'pt'; el.innerHTML = keep; el.style.lineHeight = (fs0*r) + 'pt'; best = {fs: fs0, n: SW.lines(el).n}; }
    else if(best.pick){ el.style.fontSize = best.fs + 'pt'; el.innerHTML = best.pick.map(x => x.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))).join(' '); SW.noteGrams(el, best.pick.join(' ')); }
    const lh = el.dataset.span ? best.fs*r : Math.min(H/best.n, best.fs*1.7);
    el.style.lineHeight = lh + 'pt'; el.style.height = (best.n*lh) + 'pt'; el.dataset.lines = best.n; el.style.textAlign = 'justify'; });
  // owner 11/8/2026 (FXS-14 versions review p3-p27, standing rule): every write-up runs at least three full lines at its full width (never narrowed, so no line
  // runs past the rule above it), set ragged with every line 80%+ while its true sentences are picked and the last line 90%+, then justified so every line but
  // the last reaches the edge. Runs before SW.fill on the fold-over and flyer; FO.just3 justifies after the fill; FO.fill3Check reports any block that misses.
  FO.prep3 = () => document.querySelectorAll('[data-s][data-slot]').forEach(el => {
    el.dataset.narrow = '0'; el.dataset.fill = Math.max(0.9, +el.dataset.fill || 0); el.dataset.lfill = Math.max(+el.dataset.lfill || 0, el.dataset.h0 ? 0.8 : !(/\.box\.t\d+$/.test(el.dataset.slot) || el.closest('.cap')) ? 0.75 : parseFloat(el.style.width) < 150 ? 0.8 : 0.84); el.dataset.j3 = '1';   // rows and captions 84% (80% in a narrow column) while picked so the box check holds; floor write-ups their approved 80%; intros 75% el.dataset.j3 = '1';   // a table row: 84% while picked so the box check (80%) holds; a floor write-up keeps its approved 80%
    if(el.dataset.try){ let t = el.dataset.try.split(',').map(Number).filter(n => n >= 3); if(el.dataset.span){ const S = JSON.parse(el.dataset.s).slice(0, +el.dataset.pool || 12).map(x => [].concat(x).sort((p, q) => q.length - p.length)[0]), keep = el.innerHTML;   // a spread write-up: only the counts its sentences can reach
        el.innerHTML = SW.esc(S.join(' ')); const most = SW.lines(el).n; el.innerHTML = keep; const r = t.filter(n => n <= most); t = r.length ? r : t.slice(-1); }
      else if(el.dataset.h0) t = t.slice(0, 2);   // a floor write-up fills its box (its top two counts), never a short block over blank space (owner p21/p27)
      el.dataset.try = (t.length ? t : [3]).join(','); }
    if(el.closest('.cap')){ el.dataset.min = Math.max(3, +el.dataset.min || 0); } });
  FO.just3 = () => document.querySelectorAll('[data-j3]').forEach(el => { if(el.textContent.trim() && SW.lines(el).n >= 2) el.style.textAlign = 'justify'; });
  FO.gaps = () => document.querySelectorAll('[data-slot]').forEach(el => { if(el.dataset.rag){ el.style.textAlign = 'left'; return; }   /* a body paragraph in a narrow column is set ragged (justified, its word gaps open) */
    if(getComputedStyle(el).textAlign !== 'justify' || el.querySelector('[data-slot]')) return;
    const sp = parseFloat(getComputedStyle(el).fontSize)*0.28; let worst = 0; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for(let n = w.nextNode(); n; n = w.nextNode()){ const t = n.textContent; for(let i = 0; i < t.length; i++){ if(t[i] !== ' ') continue; const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + 1); const q = r.getBoundingClientRect(); if(q.width > worst && q.height > 0) worst = q.width; } }
    if(worst > sp*3.2) el.style.textAlign = 'left'; });
  FO.fill3Check = () => [...document.querySelectorAll('[data-j3]')].filter(el => el.textContent.trim()).flatMap(el => { const L = SW.lines(el);
    return L.n < 3 ? [{slot: el.dataset.slot, kind: 'writeup-under-3-lines', lines: L.n}] : L.fill < 0.895 ? [{slot: el.dataset.slot, kind: 'writeup-last-line-short', pct: Math.round(L.fill*100)}] : []; });

  // Pale Gallery: a labeled-items table (*.box.t<N>) is set as one: the line count and type size at which EVERY row's true sentences
  // fill their lines (every line 80%+ set ragged, the last 90%+), all rows the same; rows keep their height (lines x leading <= the box).
  // Tried from the row's own size up 1.75 pt in 0.25 steps, then down 0.5; the best partial answer stays when none fits every row.
  FO.tableFit = () => { const T = new Map();
    document.querySelectorAll('[data-slot][data-s]').forEach(el => { const m = /^(.*\.box)\.t\d+$/.exec(el.dataset.slot || ''); if(m) (T.get(m[1]) || T.set(m[1], []).get(m[1])).push(el); });
    T.forEach(rows => { const H = Math.min(...rows.map(e => +e.dataset.h00 || (e.dataset.h00 = parseFloat(e.style.height)))), fs0 = parseFloat(rows[0].style.fontSize) || parseFloat(getComputedStyle(rows[0]).fontSize)*0.75;
      const counts = [...new Set([].concat(...rows.map(e => (e.dataset.try || e.dataset.lines).split(',').map(Number))))].filter(n => n >= 3).sort((a, b) => b - a);
      const sizes = []; for(let f = fs0; f <= fs0 + 1.75 + 1e-6; f += 0.25) sizes.push(+f.toFixed(2)); sizes.push(fs0 - 0.25, fs0 - 0.5);
      let best = null;
      for(const n of counts) for(const f of sizes){ const lh = Math.min(H/n, f*1.42); if(lh < f*1.18) continue;
        let ok = 0; const picks = rows.map(e => { e.style.fontSize = f + 'pt'; e.style.lineHeight = lh + 'pt'; e.style.height = 'auto'; const b = SW.pfN(e, n); if(b) ok++; return b; });
        if(!best || ok > best.ok) best = {ok, n, f, lh, picks};
        if(ok === rows.length) break; }
      if(best && best.ok === rows.length || best && best.ok > 0){ rows.forEach((e, i) => { e.style.fontSize = best.f + 'pt'; e.style.lineHeight = best.lh + 'pt'; e.style.height = (best.n*best.lh) + 'pt'; e.dataset.lines = best.n;
        const p = best.picks[i]; if(p){ e.innerHTML = p.pick.map(x => SW.esc(x)).join(' '); SW.noteGrams(e, p.pick.join(' ')); delete e.dataset.diag; } }); }
    }); };

  // Pale Gallery refit (after SW.fill and the table pass): any block, caption row or labeled table that still misses the fill rules
  // (three lines or more, every line 80%+ set ragged, the last 90%+, rows of one table or one photo row on one line count) is set again
  // as a group: the line counts it may take x type sizes from its own size up a quarter (0.25 pt steps) and down 8%, at its own height
  // (the leading follows), until every member's true sentences fill. Nothing is cut or narrowed; only whole sentences, only real copy.
  const okEl = (el, T) => { const L = SW.lines(el); return L.n === T && L.fill >= Math.max(0.895, (+el.dataset.fill || 0) - 0.005) && (L.n < 2 || L.min >= 0.8) && !SW.sameFactIn(el.textContent) && !SW.rep5(el.textContent); };
  FO.refit = () => { const G = new Map();
    document.querySelectorAll('[data-s][data-slot]').forEach(el => { if(!el.getClientRects().length || el.dataset.nofit) return;
      const tb = /^(.*\.box)\.t\d+$/.exec(el.dataset.slot || ''), cap = el.closest('.cap'), face = el.closest('.panel, .sheet');
      const key = tb ? 'tb:' + tb[1] : cap ? 'cap:' + [...document.querySelectorAll('.panel, .sheet')].indexOf(face) + ':' + Math.round(parseFloat(el.style.top)) : 'el:' + el.dataset.slot;
      (G.get(key) || G.set(key, []).get(key)).push(el); });
    [...G.values()].sort((a, b) => (b[0].closest('.cap') ? 1 : 0) - (a[0].closest('.cap') ? 1 : 0)).forEach(els => { const n0 = Math.max(...els.map(e => SW.lines(e).n));   // photo captions first: their pools are the thinnest
      const minl = +els[0].dataset.minl || 3;
      const clash = els.some(e => { if(!e.closest('.cap')) return false; const face = e.closest('.panel, .sheet'), mine = SW.sentences(e.textContent, e.dataset.lead || ''); return [...(face ? face.querySelectorAll('.cap .a[data-slot]') : [])].some(o => o !== e && SW.sentences(o.textContent, '').some(x => mine.some(y => SW.sameFact(x, y)))); });
      if(n0 >= minl && !clash && els.every(e => okEl(e, n0))) return;
      const H = Math.min(...els.map(e => +e.dataset.hbox || +e.dataset.hfit || (e.dataset.hfit = parseFloat(e.style.height) || e.getBoundingClientRect().height*0.75)));   // the planned box (data-hbox) when the caption has one, not the height the first fill left it at
      const fs0 = +els[0].dataset.fs0 || (els[0].dataset.fs0 = parseFloat(getComputedStyle(els[0]).fontSize)*0.75);
      const tmax = Math.max(3, Math.min(8, Math.floor((H + 24)/(fs0*1.18)))), counts = []; for(let t = tmax; t >= minl; t--) if(Math.abs(t - Math.max(minl, n0)) <= 1 || els.every(e => e.closest('.cap.side')) || (els.length > 1 && els.every(e => e.dataset.nopair))) counts.push(t);   // a locked row (data-nopair) may take any count its box allows
      const sizes = []; for(let f = fs0; f <= fs0*1.28 + 1e-6; f += 0.2) sizes.push(+f.toFixed(2)); for(let f = fs0 - 0.2; f >= fs0*0.92 - 1e-6; f -= 0.2) sizes.push(+f.toFixed(2));
      const keep = els.map(e => [e.innerHTML, e.style.fontSize, e.style.lineHeight, e.style.height]);
      let done = false;
      // a row of two photo captions may share its width unevenly (each photo as wide as its caption's true sentences fill)
      const pair = els.length === 2 && els.every(e => e.closest('.cap') && !e.closest('.cap.side') && !e.dataset.nopair), parts = pair ? els.map(e => { const sl = e.dataset.slot, ph = document.querySelector(`.ph[data-slot-photo="${sl}"]`), lb = document.querySelector(`[data-slot="${sl}.label"]`); return {e, pb: ph && ph.parentElement, lb: lb && lb.parentElement, x: parseFloat(e.style.left), w: parseFloat(e.style.width)}; }).sort((p, q) => p.x - q.x) : null;
      const split = r => { if(!pair) return; const [A, B] = parts, span = B.x + B.w - A.x, g = B.x - A.x - A.w, wa = (span - g)*r, wb = span - g - wa;
        [[A, A.x, wa], [B, A.x + wa + g, wb]].forEach(([P, x, w]) => { [P.e, P.pb, P.lb].forEach(el => { if(el){ el.style.left = x + 'pt'; el.style.width = w + 'pt'; } }); if(P.lb && P.lb.firstElementChild) P.lb.firstElementChild.style.maxWidth = w + 'pt'; P.e.dataset.w0 = w; P.e.__pfMemo = null; }); };
      const ratios = pair ? [0.5, 0.55, 0.45, 0.6, 0.4, 0.64, 0.36] : [null];
      const side = els.length === 1 && els[0].closest('.cap.side'), spb = side ? (() => { const ph = document.querySelector(`.ph[data-slot-photo="${els[0].dataset.slot}"]`); return ph && ph.parentElement; })() : null, pw0 = spb ? (+spb.dataset.pw0 || (spb.dataset.pw0 = parseFloat(spb.style.width))) : 0;
      const shrink = els.length === 1 && els[0].dataset.shrinkphoto, sp = shrink ? (() => { const e = els[0], sl = e.dataset.slot, ph = document.querySelector(`.ph[data-slot-photo="${sl}"]`), lb = document.querySelector(`[data-slot="${sl}.label"]`); return {pb: ph && ph.parentElement, lb: lb && lb.parentElement}; })() : null;
      const ms = side ? [1, 0.88, 0.76, 1.15, 1.3] : shrink ? [1, 0.93, 0.86, 0.8, 0.74, 0.68] : (els[0].dataset.measures || '1').split(',').map(Number), w0 = +els[0].dataset.wfit || (els[0].dataset.wfit = parseFloat(els[0].style.width)), x0 = +els[0].dataset.xfit || (els[0].dataset.xfit = parseFloat(els[0].style.left));
      const flex = els.every(e => e.closest('.cap') || e.dataset.flexh);   // a caption beside its photo: as many lines as it fills, top aligned
      // a caption under its photo may take up to 24 pt from the photo's foot when a bigger size needs the room (the label and caption move up with it)
      const capParts = els.map(e => { const sl = e.dataset.slot, ph = document.querySelector(`.ph[data-slot-photo="${sl}"]`), lb = document.querySelector(`[data-slot="${sl}.label"]`); return {e, pb: !e.closest('.cap.side') && ph && ph.parentElement, lb: lb && lb.parentElement}; });
      capParts.forEach(c => { c.ph0 = c.pb ? parseFloat(c.pb.style.height) : 0; c.lt0 = c.lb ? parseFloat(c.lb.style.top) : 0; c.et0 = parseFloat(c.e.style.top); });
      const lift = d => capParts.forEach(c => { if(!c.pb) return; c.pb.style.height = (c.ph0 - d) + 'pt'; if(c.lb) c.lb.style.top = (c.lt0 - d) + 'pt'; c.e.style.top = (c.et0 - d) + 'pt'; });
      for(const rr of ratios){ if(done) break; if(rr != null) split(rr);
      for(const m of ms){ if(ms.length > 1) els.forEach(e => { e.style.width = (w0*m) + 'pt'; e.style.left = (side ? x0 + w0*(1 - m) : e.dataset.malign === 'left' || shrink ? x0 : x0 + w0*(1 - m)/2) + 'pt'; if(side && spb){ spb.style.width = (pw0 + w0*(1 - m)) + 'pt'; const lb = document.querySelector(`[data-slot="${e.dataset.slot}.label"]`); if(lb) lb.parentElement.style.left = e.style.left; } e.dataset.w0 = w0*m; e.__pfMemo = null; if(shrink){ [sp.pb, sp.lb].forEach(q => { if(q) q.style.width = (w0*m) + 'pt'; }); if(sp.lb && sp.lb.firstElementChild) sp.lb.firstElementChild.style.maxWidth = (w0*m) + 'pt'; } });
      for(const f of sizes){ for(const T of counts){ const lh = flex ? f*1.32 : H/T; if(!flex && (lh < f*1.2 || lh > f*1.75)) continue; const over = flex ? T*lh - H : 0; if(over > 24.5 || (over > 0.5 && capParts.some(c => !c.pb || isNaN(c.et0) || (c.ph0 - over) < parseFloat(c.pb.style.width)/2.7))) continue; lift(Math.max(0, over));
          let dead = false; const picks = els.map(e => { if(dead) return null; e.style.fontSize = f + 'pt'; e.style.lineHeight = lh + 'pt'; e.style.height = (flex ? T*lh : H) + 'pt'; e.style.textAlign = 'left'; const b = SW.pfN(e, T); if(!b) dead = true; /* one member cannot fill at this size and count: the rest are not tried */ if(b){ const lead = e.dataset.lead || ''; e.innerHTML = (lead ? `<b>${SW.esc(lead)}</b> ` : '') + b.pick.map(x => SW.esc(x)).join(' '); } return b; });   // each member set as soon as it is picked, so the next one sees it
          if(picks.every(Boolean)){ els.forEach((e, i) => { const lead = e.dataset.lead || ''; e.innerHTML = (lead ? `<b>${SW.esc(lead)}</b> ` : '') + picks[i].pick.map(x => SW.esc(x)).join(' '); SW.noteGrams(e, lead + ' ' + picks[i].pick.join(' ')); e.dataset.lines = T; delete e.dataset.diag; });
            if(els.every(e => okEl(e, T))){ done = true; break; } } }
        if(done) break; }
      if(done) break; }
      }
      if(!done && pair) split(0.5);
      if(!done) lift(0);
      if(!done){ els.forEach((e, i) => { [e.innerHTML, e.style.fontSize, e.style.lineHeight, e.style.height] = keep[i]; }); if(ms.length > 1) els.forEach(e => { e.style.width = w0 + 'pt'; e.style.left = x0 + 'pt'; e.dataset.w0 = w0; if(shrink) [sp.pb, sp.lb].forEach(q => { if(q) q.style.width = w0 + 'pt'; }); }); }
    }); };

  // after the fill: a row of captions that set fewer lines than their box hands the unused lines to its photos (they grow down; the label
  // and caption move with them), so no gap opens under a caption (textbox-underfull, blank check)
  FO.capSnug = () => { const rows = new Map();
    document.querySelectorAll('.cap .a[data-slot]').forEach(el => { const k = Math.round(parseFloat(el.style.top)) + '|' + [...document.querySelectorAll('.panel, .sheet')].indexOf(el.closest('.panel, .sheet')); (rows.get(k) || rows.set(k, []).get(k)).push(el); });
    rows.forEach(els => { if(els.some(e => e.closest('.cap.side'))) return; const lh = parseFloat(els[0].style.lineHeight) || +els[0].dataset.lh || 13, box = Math.max(+els[0].dataset.hfit || 0, +els[0].dataset.hbox || 0) || parseFloat(els[0].style.height), n = Math.max(...els.map(e => SW.lines(e).n)); if(!(n >= 1) || n*lh >= box - 0.5) return; const d = box - n*lh;
      els.forEach(el => { const sl = el.dataset.slot, ph = document.querySelector(`.ph[data-slot-photo="${sl}"]`), pb = ph && ph.parentElement, lbl = document.querySelector(`[data-slot="${sl}.label"]`);
        if(pb) pb.style.height = (parseFloat(pb.style.height) + d) + 'pt'; if(lbl) lbl.parentElement.style.top = (parseFloat(lbl.parentElement.style.top) + d) + 'pt';
        el.style.top = (parseFloat(el.style.top) + d) + 'pt'; el.style.height = (n*lh) + 'pt'; el.dataset.lines = n; }); }); };
  FO.sideCenter = () => document.querySelectorAll('.cap.side').forEach(c => { const a = c.querySelector('.a'), lbl = a && document.querySelector(`[data-slot="${a.dataset.slot}.label"]`); if(!a || !lbl) return;
    const n = SW.lines(a).n, lh = parseFloat(a.style.lineHeight), hh = 20 + n*lh, top = +c.dataset.phTop + (+c.dataset.phH - hh)/2; a.style.height = (n*lh) + 'pt'; lbl.parentElement.style.top = top + 'pt'; a.style.top = (top + 20) + 'pt'; });
  // after the fill: an inside-left intro whose true sentences are all said elsewhere on the piece (it cannot set three full lines) is left out;
  // the heading column then sets its title larger and sits centered beside the room photo
  FO.leftHead = () => { const it = document.querySelector('[data-slot="left.intro"]'), ti = document.querySelector('[data-slot="left.title"]'), kk = document.querySelector('[data-slot="left.kicker"]'), ru = document.querySelector('[data-role="left-rule"]');
    if(!it || !ti || !kk || !ru) return; const L = SW.lines(it); if(it.textContent.trim() && L.n >= 3 && L.fill >= 0.895) return;
    it.remove(); const HW = +ti.dataset.hw || parseFloat(ti.style.width), T = FO.fitTitle(ti.textContent, "font-family:'Tenor Sans';letter-spacing:3.4pt", HW, 24, 13, 5), lh = T.f*1.3, H = 17 + T.n*lh + 9 + 1.2, y = 30 + (270 - 30 - H)/2;
    kk.style.top = y + 'pt'; ti.style.top = (y + 17) + 'pt'; ti.style.fontSize = T.f + 'pt'; ti.style.width = T.w + 'pt'; ti.style.lineHeight = lh + 'pt'; ti.style.height = (T.n*lh) + 'pt'; ti.dataset.lines = T.n; ru.style.top = (y + 17 + T.n*lh + 9) + 'pt'; };
  // after the fill: the cover write-up sits on the frame's foot; the rooms above it grow down into any room it did not use (no empty band)
  FO.frontSnug = () => { const su = document.querySelector('[data-slot="front.summary"]'); if(!su || !su.textContent.trim()) return; const n = SW.lines(su).n, lh = parseFloat(su.style.lineHeight), top = 766 - n*lh;
    const lbls = [...document.querySelectorAll('[data-slot^="front.strip"][data-slot$=".label"]')]; if(!lbls.length) return; const lb = Math.max(...lbls.map(l => parseFloat(l.style.top) + 11)), d = top - 16 - lb; su.style.top = top + 'pt'; su.style.height = (n*lh) + 'pt'; if(d <= 0) return;
    lbls.forEach(l => { l.style.top = (parseFloat(l.style.top) + d) + 'pt'; const ph = document.querySelector(`.ph[data-slot-photo="${l.dataset.slot.replace(/\.label$/, '')}"]`), pb = ph && ph.parentElement; if(pb) pb.style.height = (parseFloat(pb.style.height) + d) + 'pt'; }); };
  // a photo with its name under it (no caption text): a strip or row tile
  FO.tile = (D, id, x, y, w, h, slot) => `${FXS.box(D, id, x, y, w, h, slot)}<div class="abs" style="left:${x}pt;top:${y + h + 7}pt;width:${w}pt;white-space:nowrap"><div class="lbl" data-slot="${slot}.label" data-lines="1" style="max-width:${w}pt">${esc(FO.lead(D, id).split(/ and |, /)[0].toUpperCase())}</div></div>`;

  // ---------------- Pale Gallery geometry (pt, panel trim 612 x 792) ----------------
  // B01's closed frame sits 20 pt in from the sides, 30 from the top and 16 from the foot; text keeps inside X0..X1.
  // P15's mat: everything hangs 30 pt in from the trim on the 8 pt hang line
  const FR = [30, 30, 582, 762], X0 = 30, X1 = 582, CW = X1 - X0, G = 8;
  FO.FR = FR; FO.X0 = X0; FO.X1 = X1; FO.CW = CW;
  FO.G = G;
  FO.frame = () => '';   // no frame on this set: the mat and the hang line are the structure
  FO.band = (x, y, w, h, cls) => `<div class="pg-band ${cls || ''}" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt"></div>`;
  // the centered heading of B01: accent eyebrow, Tenor Sans caps, the short accent rule (returns {html, y} with y under the rule)
  FO.head = (kicker, title, slot, y, o) => { o = o || {}; const ts = FXS.fitSize(String(title).replace(/\.$/, '').toUpperCase(), "font-family:'Tenor Sans';letter-spacing:3.4pt", CW, o.max || 21, 12);
    let h = `<div class="abs fo-kick c" style="left:${X0}pt;top:${y}pt;width:${CW}pt" data-slot="${slot}.kicker" data-lines="1">${esc(String(kicker).toUpperCase())}</div>`;
    h += `<div class="abs fo-title c" style="left:${X0}pt;top:${y + 17}pt;width:${CW}pt;height:${ts*1.3}pt;font-size:${ts}pt;line-height:${ts*1.3}pt" data-slot="${slot}.title" data-lines="1">${esc(String(title).replace(/\.$/, '').toUpperCase())}</div>`;
    const ry = y + 17 + ts*1.3 + 7; h += `<div class="pg-rule" style="left:${306 - 40}pt;top:${ry}pt;width:80pt"></div>`;
    return {html: h, y: ry + 1.2}; };
  // a photo tile with its name centered under it in the accent caps
  FO.tileC = (D, id, x, y, w, h, slot) => `${FXS.box(D, id, x, y, w, h, slot)}<div class="abs fo-tile-l" style="left:${x}pt;top:${y + h + 7}pt;width:${w}pt" data-slot="${slot}.label" data-lines="1">${esc(FO.lead(D, id).split(/ and |, /)[0].toUpperCase())}</div>`;
  // how many lines a text sets in width w (greedy word wrap, measured)
  FO.wrapN = (t, css, w) => { let n = 1, cur = ''; String(t).split(/\s+/).forEach(wd => { const tr = cur ? cur + ' ' + wd : wd; if(cur && FXS.width(tr, css) > w - 1) { n++; cur = wd; } else cur = tr; }); return n; };
  // a heading that wraps: the size (from max down) at which its last line is at least 80% of the box (the last-line rule), else the largest one-line size
  FO.wrapLines = (t, css, w) => { const out = []; let cur = ''; String(t).split(/\s+/).forEach(wd => { const tr = cur ? cur + ' ' + wd : wd; if(cur && FXS.width(tr, css) > w - 1){ out.push(cur); cur = wd; } else cur = tr; }); if(cur) out.push(cur); return out.map(l => FXS.width(l, css)); };
  FO.fitTitle = (t, fam, w, max, min, maxLines) => { for(let f = max; f >= min; f -= 0.25){ const L = FO.wrapLines(t, `${fam};font-size:${f}pt`, w); if(L.length <= maxLines && (L.length === 1 || L[L.length - 1] >= 0.8*w)) return {f, n: L.length, w}; }
    for(const k of [0.95, 0.9, 0.85, 0.8, 0.75, 0.7, 0.65, 0.6]) for(let f = max; f >= min; f -= 0.25){ const L = FO.wrapLines(t, `${fam};font-size:${f}pt`, w*k); if(L.length <= maxLines && (L.length === 1 || L[L.length - 1] >= 0.8*w*k)) return {f, n: L.length, w: w*k}; }
    return {f: min, n: FO.wrapLines(t, `${fam};font-size:${min}pt`, w).length, w}; };
  // the soft lift of the dark field into a photo's top edge (B01: never down to the roof)
  FO.lift = (x, y, w, h) => `<div class="pg-lift" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h || 22}pt"></div>`;
  // the standard contact card as B01's footer: agent on the left, the brokerage panel on the right with the one logo, knockout on the dark
  FO.contact = (D, x, y, w, H) => { const A = D.agent || {}, b = Object.assign({}, D.brand || {}), hsSrc = A.headshot && ((D.photos || {})[A.headshot] ? D.photos[A.headshot].src : A.headshot) || '';
    b.logo = PG.logoSrc(D); const ko = false;   // the wall is light: the brand's own logo, never whitened
    const pw = 180, lh = Math.min(46, H - 30), s = {name: 18, nameFloor: 15, hsW: Math.round(H*0.74), panelW: pw, inlineLabel: H < 72, wrap: false, lock: 9.5, logo: {wide: [pw - 20, lh], square: [H - 34, H - 34], tall: [H - 32, H - 32]}};
    return `<div style="--cc-display:'Josefin Sans';--cc-body:Jost">` + ContactCard.html([x, y, w, H], Object.assign({}, A, {headshot: hsSrc}), b, {layout: 'panel', size: 'short', s, grow: 6, floor: 8.6, fine: '', bottomGap: 0.5, fieldAccent: true, logoStyle: ko ? 'filter:brightness(0) invert(1)' : ''}) + '</div>'; };

  // ---------------- FRONT (fold-over cover: no agent, no brokerage) ----------------
  // Pale Gallery cover, grown from the P15 flyer's order: the whole house hung large inside the 30 pt mat, then THE band (the main color)
  // with the street as the one display moment (Josefin Sans bold capitals, as wide as the band allows), the neighborhood as the flanked
  // kicker of the sign-in sheet above it, the city in the accent under it and the cover's one line; then the hang row of rooms.
  FO.heroId = (D, id) => { const ph = D.photos || {}, sp = SW.space(D, id); if((ph[id] || {}).dusk) return id; const d = Object.keys(ph).find(k => ph[k].dusk && ph[k].fullHouse && SW.space(D, k) === sp); return d || id; };
  FO.isDusk = (D, id) => !!((D.photos || {})[id] || {}).dusk;
  // the flanked kicker (P15 sign-in X.flank): caps between two short hairlines, centered on cx; cls 'wall' sets it in the main color on the wall
  FO.flank = (t, cx, y, w, fs, slot, cls) => { t = String(t || '').toUpperCase(); const tr = +(fs*0.42).toFixed(2), css = `font-family:'Josefin Sans';font-weight:700;letter-spacing:${tr}pt`, tw = Math.min(FXS.width(t, `${css};font-size:${fs}pt`), w - 100), rl = Math.max(18, Math.min(54, (w - tw)/2 - 16));
    return `<div class="pg-flank ${cls || ''}" style="left:${cx - w/2}pt;top:${y}pt;width:${w}pt;height:${(fs*1.3).toFixed(2)}pt;font-size:${fs}pt;letter-spacing:${tr}pt;gap:${Math.max(8, fs)}pt"><i style="width:${rl}pt"></i><span data-slot="${slot}" data-lines="1" style="text-indent:${tr}pt">${esc(t)}</span><i style="width:${rl}pt"></i></div>`; };
  // a centered line of capitals at the largest size (max..min) that fits w
  FO.capsFit = (t, w, max, min, track, wt) => FXS.fitSize(String(t).toUpperCase(), `font-family:'Josefin Sans';font-weight:${wt || 700};letter-spacing:${track}pt`, w, max, min);
  // a hero whose photo leans (an obstruction on one side, photos.<id>.lean: the 3-story's tree) hangs narrower, cropped away from the
  // obstruction with the whole house kept, and two rooms hang stacked beside it on the 8 pt line (a salon pair); returns {html, used}
  FO.hang = (D, hero, x, y, w, h, side) => { const p = (D.photos || {})[hero] || {};
    if(!p.lean || !side || side.length < 2) return {html: SW.heroHtml(D, hero, x, y, w, h, 'front.house', []), used: 0};
    const w1 = Math.round(Math.min(w*0.62, h*0.7)), sw = w - w1 - G, sh = (h - G)/2;
    return {html: FXS.box(D, hero, x, y, w1, h, 'front.house') + FXS.box(D, side[0], x + w1 + G, y, sw, sh, 'front.side0') + FXS.box(D, side[1], x + w1 + G, y + sh + G, sw, sh, 'front.side1'), used: 2}; };
  FO.front = (D, o) => { o = o || {};
    const L = D.listing, K = (D.sw || {}).front || {}, F = ((D.companion || {}).flyer || {}).front || {}, P = (D.sw || {}).plan || {};
    const hood = FXS.hood(L), city = FXS.placeLine(L).replace(/\s+\d{5}(-\d{4})?$/, ''), hero = FO.heroId(D, F.hero || K.hero || 'front');
    const lean = !!((D.photos || {})[hero] || {}).lean, strip0 = (o.strip || P.strip || []).filter(id => id !== hero).slice(0, 3), strip = lean ? strip0.slice(2) : strip0, RH = strip.length ? 150 : 0, HY = 30;
    const BH = 222, HH = 762 - HY - 8 - BH - (RH ? 8 + RH : 0);
    let h = FO.hang(D, hero, X0, HY, CW, HH, lean ? strip0 : null).html;
    const BY = HY + HH + 8; h += FO.band(X0, BY, CW, BH);
    // the band's block, centered top to bottom: kicker, the street (one display moment), the city in the accent, the cover's line
    const ad = String(L.address || ''), as = FO.capsFit(ad, CW - 48, 50, 26, 3), line = String(K.line || '').replace(/\.$/, ''), ls = line ? FXS.fitSize(line, "font-family:'Josefin Sans';font-weight:400;letter-spacing:.3pt", CW - 70, 19, 13) : 0;
    const kH = 11*1.3, gap1 = 14, aH = as*1.12, gap2 = 9, cH = 11*1.3, gap3 = line ? 16 : 0, lH = line ? ls*1.3 : 0, tot = (hood ? kH + gap1 : 0) + aH + gap2 + cH + gap3 + lH;
    let y = BY + (BH - tot)/2;
    if(hood){ h += FO.flank(hood, 306, y, CW - 40, 11, 'front.place'); y += kH + gap1; }
    h += `<div class="pg-caps" data-slot="address" data-lines="1" style="left:${X0 + 12}pt;top:${y}pt;width:${CW - 24}pt;height:${aH}pt;font-size:${as}pt;line-height:${aH}pt;letter-spacing:3pt;text-indent:3pt">${esc(ad.toUpperCase())}</div>`; y += aH + gap2;
    h += `<div class="pg-time" data-slot="front.city" data-lines="1" style="left:${X0 + 12}pt;top:${y}pt;width:${CW - 24}pt;height:${cH}pt;font-size:11pt;line-height:${cH}pt;letter-spacing:4.4pt;text-indent:4.4pt">${esc(city.toUpperCase())}</div>`; y += cH + gap3;
    if(line) h += `<div class="pg-light" data-slot="front.line" data-lines="1" style="left:${X0 + 12}pt;top:${y}pt;width:${CW - 24}pt;height:${lH}pt;font-size:${ls}pt;line-height:${lH}pt;letter-spacing:.3pt">${esc(line)}</div>`;
    // the hang row: the rooms on the 8 pt hang line, the same height, under the band
    if(RH){ const n = strip.length, tw = (CW - (n - 1)*G)/n, ry = BY + BH + 8; strip.forEach((id, i) => { h += FXS.box(D, id, X0 + i*(tw + G), ry, tw, RH, 'front.strip' + i); }); }
    return h;
  };

  // ---------------- FLYER FRONT (two-sided flyer; no agent, no brokerage): its own composition in the same hand ----------------
  // The band leads (a title wall over the picture): the neighborhood kicker, the street as large as the band allows, the facts in the
  // accent; the house hung under it; the rooms on the hang line; the write-up as a white wall label at the foot.
  FO.flyerFront = (D, o) => { o = o || {};
    const L = D.listing, K = (D.sw || {}).front || {}, F = ((D.companion || {}).flyer || {}).front || {}, P = (D.sw || {}).plan || {}, intro = o.intro || F.intro || K.summary || [];
    const hero = FO.heroId(D, F.hero || K.hero || 'front'), hood = FXS.hood(L), city = FXS.placeLine(L).replace(/\s+\d{5}(-\d{4})?$/, '');
    const items = FXS.statItems(L).filter(x => !/^Built/.test(x)); const yr = L.yearBuilt || L.year; if(yr) items.push('Built ' + yr);
    const facts = items.join('  ·  ').toUpperCase(), BY = 30, BH = 168;
    let h = FO.band(X0, BY, CW, BH);
    const ad = String(L.address || ''), as = FO.capsFit(ad, CW - 40, 54, 26, 3), fs = Math.max(8.6, FO.capsFit(facts, CW - 40, 11.5, 8.6, 2.2, 600));
    const kH = 11*1.3, aH = as*1.12, fH = fs*1.35, tot = kH + 12 + aH + 10 + fH; let y = BY + (BH - tot)/2;
    h += FO.flank([hood, city].filter(Boolean).join('  ·  '), 306, y, CW - 40, 11, 'front.place'); y += kH + 12;
    h += `<div class="pg-caps" data-slot="address" data-lines="1" style="left:${X0 + 12}pt;top:${y}pt;width:${CW - 24}pt;height:${aH}pt;font-size:${as}pt;line-height:${aH}pt;letter-spacing:3pt;text-indent:3pt">${esc(ad.toUpperCase())}</div>`; y += aH + 10;
    h += `<div class="pg-time" data-slot="front.facts" data-lines="1" style="left:${X0 + 12}pt;top:${y}pt;width:${CW - 24}pt;height:${fH}pt;font-size:${fs}pt;line-height:${fH}pt;letter-spacing:2.2pt;text-indent:2.2pt">${esc(facts)}</div>`;
    const lean = !!((D.photos || {})[hero] || {}).lean, strip0 = (o.strip || P.flyerStrip || P.strip || []).slice(0, 3), RH = lean ? 0 : 116, nl = o.lines || 4, lh = 17, LH = nl*lh + 30, strip = lean ? [] : strip0;
    const HY = BY + BH + 8, HH = 762 - HY - 8 - (RH ? RH + 8 : 0) - LH;
    h += FO.hang(D, hero, X0, HY, CW, HH, lean ? strip0 : null).html;
    const ry = HY + HH + 8, n = Math.max(1, strip.length), tw = (CW - (n - 1)*G)/n;
    strip.forEach((id, i) => { h += FXS.box(D, id, X0 + i*(tw + G), ry, tw, RH, 'front.strip' + i); });
    const ly = ry + (RH ? RH + 8 : 0); h += `<div class="pg-card" style="left:${X0}pt;top:${ly}pt;width:${CW}pt;height:${762 - ly}pt"></div>`;
    h += FO.full(`<div class="abs wu" data-slot="front.summary" data-lines="${nl}" data-try="${nl},${nl - 1}" data-lh="${lh}" ${FXS.sd(intro)} style="left:${X0 + 20}pt;top:${ly + (762 - ly - nl*lh)/2}pt;width:${CW - 40}pt;height:${nl*lh}pt;font-size:11.2pt;line-height:${lh}pt"></div>`);
    return h;
  };
  // Design pass 11/15: hero crops go tighter on the subject house, but never under 300 ppi. After SW.focus has placed the crop, a hero whose
  // house (photos.<id>.box) leaves room on every side is enlarged in its frame, centered on the house, until the house has a 5% margin
  // (the whole roof and both sides always stay inside). The enlargement is capped by the photo's OWN pixels (photos.<id>.w/h, never the
  // renderer's enlarged copy) at the printed size: only a photo with pixels to spare is tightened, and only as far as 300 ppi allows.
  // SW.check fails any photo enlarged in its frame past that (hero-enlarged-under-300ppi).
  FO.tighten = (D, m) => { m = m == null ? 0.05 : m; document.querySelectorAll('.ph[data-photo]').forEach(el => { if(!/^front\.(house|hero)$/.test(el.dataset.slotPhoto || '')) return; const p = (D.photos || {})[el.dataset.photo], img = el.querySelector('img'); if(!p || !p.box || !img || !p.w || !p.h) return;
    const W = p.w, H = p.h, tw = el.clientWidth, th = el.clientHeight, ia = W/H, ta = tw/th, vis = ia > ta ? {w: ta/ia, h: 1} : {w: 1, h: ia/ta};
    const ppi1 = W*vis.w/(tw/96), zmax = ppi1/300;   // the photo's own resolution in this frame before any enlargement; the most it may be enlarged
    const [x0, y0, x1, y1] = p.box, z = Math.min(1.5, zmax, vis.w/((x1 - x0) + 2*m), vis.h/((y1 - y0) + 2*m)); if(!(z > 1.03)) return;
    const op = (img.style.objectPosition || '50% 50%').split(' ').map(v => parseFloat(v)/100), px = isNaN(op[0]) ? .5 : op[0], py = isNaN(op[1]) ? .5 : op[1];
    const place = (c, v, p0) => { const lo = (1 - v)*p0, start = Math.min(Math.max(c - v/(2*z), lo), lo + v - v/z); return (start - lo)/v; };   // where the enlarged window starts inside the crop (0 .. 1 - 1/z)
    const sx = place((x0 + x1)/2, vis.w, px), sy = place((y0 + y1)/2, vis.h, py);
    img.style.cssText = `position:absolute;max-width:none;width:${z*100}%;height:${z*100}%;left:${-sx*z*100}%;top:${-sy*z*100}%;object-fit:cover;object-position:${px*100}% ${py*100}%`; }); };

  // Design pass 11/15: the one display moment of an inside panel. The accent eyebrow (tracked caps), then the headline in the address face
  // (Spectral), sentence case, on two lines at the largest size from `max` down to 30 pt; a short headline takes a narrower measure so it
  // still breaks in two; the short accent rule under it. An eyebrow that only repeats its headline's words is left out. Returns {html, y}.
  FO.HORIZON = 196;   // one horizon across the inside spread: both pages' photos start here, the headlines end on one baseline above it
  FO.head2 = (kicker, title, slot, o) => { o = o || {}; const t = String(title || '').replace(/\.$/, '').replace(/(^| )([AaI]) /g, '$1$2 '), fam = "font-family:'Spectral';font-weight:500;letter-spacing:-.2pt", x = o.x == null ? X0 : o.x;   // a one-letter word never ends a display line
    const words = q => new Set((String(q).toLowerCase().match(/[a-z0-9]+/g) || []).filter(w => w.length > 2 && !['the', 'and', 'with'].includes(w))), kw = [...words(kicker)], tw = words(title), rep = kw.length > 0 && kw.every(w => tw.has(w) || tw.has(w.replace(/s$/, '')) || tw.has(w + 's'));
    const nl = (ff, ww) => { let n = 1, cur = ''; t.split(' ').forEach(wd => { const tr = cur ? cur + ' ' + wd : wd; if(cur && FXS.width(tr, `${fam};font-size:${ff}pt`) > ww - 1){ n++; cur = wd; } else cur = tr; }); return n; };
    let f = o.max || 44, w = o.w || 500;
    while(f > 30 && nl(f, w) > 2) f -= 0.5;
    while(nl(f, w) > 2 && w < CW) w += 10;
    const one = FXS.width(t, `${fam};font-size:${f}pt`); if(one <= w - 1){ let ww = one*0.56; while(nl(f, ww) > 2 && ww < w) ww += 4; w = ww; }
    const lh = +(f*1.16).toFixed(2), hb = FO.HORIZON - 27, hy = hb - 2*lh, ky = hy - 17;
    let h = rep || !kicker ? '' : `<div class="abs fo-kick" style="left:${x}pt;top:${ky}pt" data-slot="${slot}.kicker" data-lines="1">${esc(String(kicker).toUpperCase())}</div>`;
    h += `<div class="pg-head" style="left:${x}pt;top:${hy}pt;width:${Math.ceil(w) + 2}pt;height:${2*lh}pt;font-size:${f}pt;line-height:${lh}pt" data-slot="${slot}.title" data-lines="2" data-fine="1">${esc(t)}</div>`;
    // one accent rule across the fold: the same height on both inside pages, running from the text margin through the frame to the fold,
    // where it meets its match on the other page (the frame breaks where the rule passes through it)
    const fold = o.fold || (/^left/.test(slot) ? 'r' : /^right/.test(slot) ? 'l' : ''), rx = fold === 'l' ? -9 : X0, rw = fold === 'r' ? 621 - X0 : fold === 'l' ? X1 + 9 : CW;
    h += `<div class="pg-rule" style="left:${rx}pt;top:${hb + 9}pt;width:${rw}pt;height:1pt"></div>`;
    if(fold) h += `<div class="pg-cut" style="left:${fold === 'r' ? FR[2] - 3 : FR[0] - 3}pt;top:${hb + 8}pt;width:7pt;height:3pt"></div>`;
    return {html: h, y: FO.HORIZON}; };

  // Design pass 11/15: a labeled table in the set's own panel. Every row is one full line: the label in accent caps in a column as wide as
  // the longest label needs (labels never touch values), then the fullest true wording of the row that sets on one line. The type size
  // (10 to 12 pt) and the value column's width are chosen so the most rows fill 86% or more of their line (set ragged: a one-line row justified opens wide word gaps).
  // A row that cannot fill its line is left out while four or more remain (a short row reads as a mistake); kept rows keep their order.
  FO.tableRows = (items0, liw, taken, o) => { o = o || {}; const lcss = "font-family:'Josefin Sans';font-weight:700;font-size:8.6pt;letter-spacing:2.2pt", LW0 = o.stack ? 0 : Math.ceil(Math.max(...items0.map(it => FXS.width(String(it.l).toUpperCase(), lcss)))) + 20;
    const ok = a => !taken || !taken(a); let best = null; const MIN = 0.86, opts = o.stack ? (o.Vs || [178, 184, 190, 196, 202, 208, 214]).map(V => [0, V]) : [0, 6, 12, 18, 24, 30, 36, 42, 48, 54, 60].map(d => [LW0 + d, liw - LW0 - d]);
    for(let f = o.stack ? 10 : 10.5; f <= (o.stack ? 11.51 : 12.01); f += 0.25) for(const [LW, V] of opts){ const css = `font-family:Jost;font-weight:400;font-size:${f}pt`;
      const rows = items0.map(it => { const S = (it.s || []).map(x => [].concat(x).filter(ok)).filter(a => a.length); let bt = '', bw = 0;
        const walk = (i, acc) => { if(i === S.length){ const t = acc.join(' '); if(!t || SW.sameFactIn(t)) return; const w = FXS.width(t, css); if(w <= V - 2 && w > bw){ bw = w; bt = t; } return; } walk(i + 1, acc); S[i].forEach(a => walk(i + 1, acc.concat(a))); };
        walk(0, []); return {l: it.l, t: bt, fill: bw/V}; }).filter(r => r.t);
      const full = Math.min(rows.filter(r => r.fill >= MIN).length, o.maxRows || 99), score = full*100 + (LW === LW0 ? 3 : 0) + f - (o.stack ? V*0.04 : rows.filter(r => r.fill < MIN).length*2) + Math.min(...rows.map(r => r.fill).concat(1))*10;
      if(!best || score > best.score) best = {score, f, LW, V, rows}; }
    let rows = best.rows; const good = rows.filter(r => r.fill >= MIN);
    if(good.length >= 4) rows = good; else { const keep = rows.slice().sort((a, b) => b.fill - a.fill).slice(0, Math.max(4, good.length)); rows = rows.filter(r => keep.includes(r)); }
    return Object.assign(best, {rows: rows.slice(0, o.maxRows || 99)}); };
  // Design pass 11/15 (second review): the card beside the kitchen is the fold-over's one light moment (B01's white card), four rows of real
  // detail. Each row is its label over TWO full lines (the first 80%+ of the measure, the last 90%+, by the house fill rules): the
  // wording, the type size (10 to 11.5 pt) and the measure are chosen so every kept row fills; a row that cannot is left out.
  FO.wrapW = (t, css, V) => { const out = []; let cur = ''; String(t).split(' ').forEach(wd => { const tr = cur ? cur + ' ' + wd : wd; if(cur && FXS.width(tr, css) > V - 0.5){ out.push(FXS.width(cur, css)); cur = wd; } else cur = tr; }); if(cur) out.push(FXS.width(cur, css)); return out; };
  FO.tableRows2 = (items0, taken, o) => { o = o || {}; const ok = a => !taken || !taken(a); let best = null;
    for(let f = 10; f <= 11.51; f += 0.25) for(const V of (o.Vs || [184, 190, 196, 202, 208, 214, 220])){ const css = `font-family:Jost;font-weight:400;font-size:${f}pt`;
      const rows = items0.map(it => { const S = (it.s || []).map(x => [].concat(x).filter(ok)).filter(a => a.length); let bt = '', bs = -1;
        const walk = (i, acc) => { if(i === S.length){ const t = acc.join(' '); if(!t || SW.sameFactIn(t)) return; const Lw = FO.wrapW(t, css, V); if(Lw.length !== 2 || Lw[0] < 0.8*V || Lw[1] < 0.9*V) return; const sc = (Lw[0] + Lw[1])/V; if(sc > bs){ bs = sc; bt = t; } return; } walk(i + 1, acc); S[i].forEach(a => walk(i + 1, acc.concat(a))); };
        walk(0, []); return {l: it.l, t: bt}; }).filter(r => r.t);
      const n = Math.min(rows.length, o.maxRows || 4), score = n*100 + f*2 - V*0.05;
      if(!best || score > best.score) best = {score, f, V, LW: 0, rows: rows.slice(0, o.maxRows || 4)}; }
    return best; };
  FO.tableStack2 = (T, kicker, heading, x, y, w, hgt, slot) => { const n = Math.max(1, T.rows.length), lx = x + 18, liw = w - 36, hs = heading ? FXS.fitSize(String(heading).replace(/\.$/, ''), "font-family:'Josefin Sans';font-weight:600", liw, 15, 11) : 0, top = heading ? 56 : 36, rowH = (hgt - top - 9)/n, lh = +(T.f*1.4).toFixed(2);
    let b = `<div class="pg-wbox lt" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${hgt}pt"></div>`;
    b += `<div class="abs fo-kick" style="left:${lx}pt;top:${y + 15}pt" data-slot="${slot}.box.kicker" data-lines="1">${esc(String(kicker || '').toUpperCase())}</div>`;
    if(heading) b += `<div class="abs fo-sub" style="left:${lx}pt;top:${y + 29}pt;width:${liw}pt;font-size:${hs}pt" data-slot="${slot}.box.heading" data-lines="1">${esc(String(heading).replace(/\.$/, ''))}</div>`;
    T.rows.forEach((r, i) => { const ry = y + top + i*rowH, c0 = ry + (rowH - 11 - 3 - 2*lh)/2;
      b += `<div class="abs hr" style="left:${lx}pt;top:${ry - .5}pt;width:${liw}pt"></div>`;
      b += `<div class="abs fo-li-l" style="left:${lx}pt;top:${c0 + 1}pt;width:${liw}pt;color:var(--pg-accent)" data-slot="${slot}.list.l${i}" data-lines="1">${esc(r.l)}</div>`;
      b += `<div class="abs" style="left:${lx}pt;top:${c0 + 14}pt;width:${liw + 1}pt;height:${2*lh}pt;font-weight:400;font-size:${T.f}pt;line-height:${lh}pt;font-family:var(--pg-font);color:var(--fx-soft);overflow:hidden" data-slot="${slot}.list.t${i}" data-lines="2">${esc(r.t)}</div>`; });
    return `<div class="pg-lt">${b}</div>`; };
  FO.table = (T, kicker, heading, x, y, w, hgt, slot) => { const n = T.rows.length, lx = x + 18, liw = w - 36, top = heading ? 58 : 36, rowH = (hgt - top - 12)/n;
    let b = `<div class="pg-wbox" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${hgt}pt"></div>`;
    b += `<div class="abs fo-kick" style="left:${lx}pt;top:${y + 16}pt" data-slot="${slot}.box.kicker" data-lines="1">${esc(String(kicker || '').toUpperCase())}</div>`;
    if(heading) b += `<div class="abs fo-sub" style="left:${lx}pt;top:${y + 30}pt;width:${liw}pt" data-slot="${slot}.box.heading" data-lines="1">${esc(String(heading).replace(/\.$/, ''))}</div>`;
    T.rows.forEach((r, i) => { const ry = y + top + i*rowH, lh = Math.round(T.f*1.5);
      if(i) b += `<div class="abs hr" style="left:${lx}pt;top:${ry - .4}pt;width:${liw}pt"></div>`;
      b += `<div class="abs fo-li-l" style="left:${lx}pt;top:${ry + rowH/2 - 5.5}pt;width:${T.LW - 8}pt;color:var(--pg-accent)" data-slot="${slot}.list.l${i}" data-lines="1">${esc(r.l)}</div>`;
      b += `<div class="abs" style="left:${lx + T.LW}pt;top:${ry + rowH/2 - lh/2}pt;width:${T.V}pt;height:${lh}pt;font-weight:400;font-size:${T.f}pt;line-height:${lh}pt;font-family:var(--pg-font);color:var(--fx-soft);white-space:nowrap;overflow:hidden;" data-slot="${slot}.list.t${i}" data-lines="1">${esc(r.t)}</div>`; });
    return b; };
  // the room's card beside its big photo: a narrow panel as tall as the photo, each row its label in accent caps over one full line of true detail; the rows share the height evenly (the box is sized to its content)
  FO.tableStack = (T, kicker, heading, x, y, w, hgt, slot) => { const n = T.rows.length, lx = x + 18, liw = w - 36, hs = heading ? FXS.fitSize(String(heading).replace(/\.$/, ''), "font-family:'Josefin Sans';font-weight:600", liw, 15, 11) : 0, top = heading ? 56 : 36, rowH = (hgt - top - 9)/n, lh = Math.round(T.f*1.4);
    let b = `<div class="pg-wbox" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${hgt}pt"></div>`;
    b += `<div class="abs fo-kick" style="left:${lx}pt;top:${y + 15}pt" data-slot="${slot}.box.kicker" data-lines="1">${esc(String(kicker || '').toUpperCase())}</div>`;
    if(heading) b += `<div class="abs fo-sub" style="left:${lx}pt;top:${y + 29}pt;width:${liw}pt;font-size:${hs}pt" data-slot="${slot}.box.heading" data-lines="1">${esc(String(heading).replace(/\.$/, ''))}</div>`;
    T.rows.forEach((r, i) => { const ry = y + top + i*rowH, c0 = ry + (rowH - 11 - 3 - lh)/2;
      b += `<div class="abs hr" style="left:${lx}pt;top:${ry - .5}pt;width:${liw}pt"></div>`;
      b += `<div class="abs fo-li-l" style="left:${lx}pt;top:${c0 + 1}pt;width:${liw}pt;color:var(--pg-accent)" data-slot="${slot}.list.l${i}" data-lines="1">${esc(r.l)}</div>`;
      b += `<div class="abs" style="left:${lx}pt;top:${c0 + 14}pt;width:${liw}pt;height:${lh}pt;font-weight:400;font-size:${T.f}pt;line-height:${lh}pt;font-family:var(--pg-font);color:var(--fx-soft);white-space:nowrap;overflow:hidden;" data-slot="${slot}.list.t${i}" data-lines="1">${esc(r.t)}</div>`; });
    return b; };

  // ---------------- INSIDE SPREAD: one rail across the fold ----------------
  // The picture rail: ONE band of the main color runs across both inside pages at the same height, through the fold, carrying each page's
  // flanked kicker and its headline (Josefin Sans bold capitals, two lines at most). Under it the pictures hang on the 8 pt line, mirrored
  // about the fold: the kitchen and the lead bedroom sit at the fold side, the kitchen's wall label toward the trim.
  FO.HORIZON = 188; FO.RAIL = [30, 150];   // the rail's top and height; the pictures hang from the horizon
  FO.railHead = (t, w) => { t = String(t || '').replace(/\.$/, '').replace(/(^| )([AaI]) /g, '$1$2 ').toUpperCase(); const css = "font-family:'Josefin Sans';font-weight:700;letter-spacing:2pt";
    for(let f = 34; f >= 20; f -= 0.5){ const Lw = FO.wrapLines(t, `${css};font-size:${f}pt`, w); if(Lw.length <= 2 && (Lw.length === 1 || Lw[1] >= 0.45*w)) return {t, f, n: Lw.length}; }
    return {t, f: 20, n: 2}; };
  FO.rail = (kicker, title, slot, side) => { const [RY, RHt] = FO.RAIL, x = side === 'left' ? X0 : -9, w = side === 'left' ? 621 - X0 : 9 + X1;
    const words = q => new Set((String(q).toLowerCase().match(/[a-z0-9]+/g) || []).filter(w => w.length > 2 && !['the', 'and', 'with'].includes(w))), kw = [...words(kicker)], tw = words(title), rep = kw.length > 0 && kw.every(w => tw.has(w) || tw.has(w.replace(/s$/, '')) || tw.has(w + 's'));
    const T = FO.railHead(title, CW - 44), lh = +(T.f*1.12).toFixed(2), kH = 13, g = 12, blk = (rep || !kicker ? 0 : kH + g) + T.n*lh; let y = RY + (RHt - blk)/2;
    let h = `<div class="pg-band" style="left:${x}pt;top:${RY}pt;width:${w}pt;height:${RHt}pt"></div>`;
    if(!rep && kicker){ h += FO.flank(kicker, 306, y, CW - 60, 10, slot + '.kicker'); y += kH + g; }
    h += `<div class="pg-head" style="left:${X0 + 22}pt;top:${y}pt;width:${CW - 44}pt;height:${T.n*lh}pt;font-size:${T.f}pt;line-height:${lh}pt;letter-spacing:2pt;text-indent:2pt" data-slot="${slot}.title" data-lines="${T.n}" data-fine="1">${esc(T.t)}</div>`;
    return {html: h, y: FO.HORIZON}; };

  // INSIDE LEFT (the living level): under the rail, the kitchen's wall label (its facts, or on the one-story house the "What's new"
  // story) on the outer side and the kitchen big beside it toward the fold, its name hung under it; then two captioned rooms on the hang
  // line, wide toward the trim and narrow toward the fold (the right page answers narrow / wide: a salon hang across the spread).
  // a pair hung on the hang line shares its width by what each caption has to say (more true words, the wider frame; 38 to 62 percent),
  // and a portrait photo never takes the wide frame of a pair
  FO.pool = c => (c && c.s || []).reduce((n, x) => n + Math.max(...[].concat(x).map(a => String(a).length)), 0);
  FO.split2 = (D, cs, W, fixFirst) => { if(cs.length !== 2) return [W]; const p = cs.map(FO.pool), por = cs.map(c => { const q = (D.photos || {})[c.photo] || {}; return q.w && q.h && q.h > q.w; });
    let r = Math.max(0.38, Math.min(0.62, p[0]/Math.max(1, p[0] + p[1]))); if(fixFirst != null) r = fixFirst; if(por[0] && !por[1]) r = Math.min(r, 0.4); if(por[1] && !por[0]) r = Math.max(r, 0.6);
    return [W*r - G/2, W*(1 - r) - G/2]; };
  FO.left = (D) => { const K = D.sw || {}, I = K.left || {}, box = I.box || {}, P = K.plan || {}, ids = P.left || [], heroC = FXS.cardFor(D, ids[0]), rowC = FO.cards(D, ids.slice(1, 3));
    const hd = FO.rail(I.kicker, I.title, 'left', 'left'), Y0 = hd.y; let h = hd.html;
    const SFb = FXS.sellingFacts(D), BXb = ((K.back || {}).boxes) || {}, backT = [].concat((BXb.inside && BXb.inside.items) || SFb.inside, (BXb.outside && BXb.outside.items) || SFb.outside).map(String) /* only what the back's lists print */, backG = new Set(backT.flatMap(t => SW.grams4(t)));
    // night-fade fix: a row is dropped only for a fact the back's lists really print; a two-word list item ("Covered patio") repeats only when
    // both its words are in the row; a row never opens on a pronoun
    const taken = a => SW.grams4(a).some(g => backG.has(g)) || backT.some(b => SW.sameFact(b, a) && (b.split(/\s+/).length >= 3 || b.toLowerCase().split(/\s+/).every(w => a.toLowerCase().includes(w)))) || /^(It|Its|They|This|That)\b/.test(a);
    const PH = 316, L = 4, clh = 14, T = FO.tableRows2((box.items || []).slice(0, 10), taken, {maxRows: 5, Vs: [172, 178, 184, 190, 196, 202, 208, 214]});
    const cardW = T.V + 36, KX = X0 + cardW + G, KW = X1 - KX, L0 = FXS.leadLabel(heroC.lead);
    h += FO.tableStack2(T, box.kicker || 'The kitchen', box.heading, X0, Y0, cardW, PH, 'left');
    h += FXS.box(D, heroC.photo, KX, Y0, KW, PH, 'left.wide');
    h += `<div class="abs" style="left:${KX}pt;top:${Y0 + PH + 6}pt;width:${KW}pt;white-space:nowrap;text-align:right"><div class="lbl" data-slot="left.wide.label" data-lines="1">${esc(L0.name.toUpperCase())}</div>${L0.size ? `<div class="lbl sz" data-size="1">${esc(L0.size)}</div>` : ''}</div>`;
    const y2 = Y0 + PH + 30, RH = 766 - y2 - 25 - L*clh, n = rowC.length, ws = FO.split2(D, rowC, CW);
    let x = X0; rowC.forEach((c, i) => { h += FXS.captioned(D, c, x, y2, ws[i], RH, L, 'left.photo' + i, {fs: 10.5, lh: clh, min: 3}).replace(`data-slot="left.photo${i}" data-room`, `data-slot="left.photo${i}" data-nopair="1" data-room`); x += ws[i] + G; });
    return h;
  };

  // INSIDE RIGHT (bedrooms and baths): the salon hang. The lead bedroom large at the fold side with a smaller room beside it, then the row
  // answers it narrow / wide, so one photo leads and the rest hang around it on the same 8 pt line; baths and empty rooms go small.
  FO.right = (D) => { const K = D.sw || {}, R = K.right || {}, P = K.plan || {}, cs = FO.cards(D, P.right || []);
    const hd = FO.rail(R.kicker || '', R.title || '', 'right', 'right'), Y0 = hd.y; let h = hd.html;
    const L1 = 3, lh1 = 14.5, L2 = 3, lh2 = 14, gapR = 16, top = cs.slice(0, 2), bot = cs.slice(2, 4), intro = cs.length === 3 ? [].concat(R.intro || []) : [], label = intro.length >= 2;   // three rooms: the third hangs beside a wall label with the page's intro
    const avail = 766 - Y0 - (25 + L1*lh1) - (bot.length ? gapR + 25 + L2*lh2 : 0), PH1 = bot.length ? Math.round(avail*0.585) : avail, PH2 = avail - PH1;
    const wTop = top.length === 2 ? [CW*0.64 - G/2, CW*0.36 - G/2] : [CW], wBot = label ? [CW*0.6 - G/2, CW*0.4 - G/2] : FO.split2(D, bot, CW);
    let x = X0; top.forEach((c, i) => { h += FXS.captioned(D, c, x, Y0, wTop[i], PH1, L1, 'right.photo' + i, {fs: i ? 10.5 : 11, lh: lh1, min: 3}).replace(`data-slot="right.photo${i}" data-room`, `data-slot="right.photo${i}" data-nopair="1" data-room`); x += wTop[i] + G; });
    const y2 = Y0 + PH1 + 25 + L1*lh1 + gapR; x = X0;
    bot.forEach((c, i) => { const k = i + 2; h += FXS.captioned(D, c, x, y2, wBot[i], PH2, L2, 'right.photo' + k, {fs: 10.5, lh: lh2, min: 3}).replace(`data-slot="right.photo${k}" data-room`, `data-slot="right.photo${k}" data-nopair="1" data-room`); x += wBot[i] + G; });
    if(label){ const lw = wBot[1], lhh = PH2 + 25 + L2*lh2, LH = 19, n = Math.max(3, Math.floor((lhh - 28)/LH)), lx = X0 + wBot[0] + G;   // the wall label: the page's intro, large, centered in its card
      h += `<div class="pg-card" style="left:${lx}pt;top:${y2}pt;width:${lw}pt;height:${lhh}pt"></div>`;
      h += FO.full(FO.wu(intro, lx + 16, y2 + 14, lw - 32, n*LH, 'right.intro', 12.5, LH, 'body')).replace('data-slot="right.intro"', `data-slot="right.intro" data-center="1" data-span="${(lhh - 28).toFixed(2)}"`); }
    return h;
  };
  FO.rightFit = () => {}; FO.leftHead = () => {};

  // ---------------- BACK (fold-over) and flyer back ----------------
  // each nearby place sits centered top to bottom between its rules (owner 11/7, p6)
  const nearRows = (D, x, y, w, o) => { o = o || {}; const N = ((D.sw || {}).back || {}).nearby || [], top = o.top == null ? 20 : o.top, rh = o.rowH || 28, ds = o.d || 15, ps = o.p || 8.5;
    const pfit = Math.min(...N.slice(0, 3).map(n => { let q = ps; while(q > 8.5 && FXS.width(String(n.dist), `font-family:'Josefin Sans';font-weight:600;font-size:${ds}pt`) + 9 + FXS.width(String(n.place).toUpperCase(), `font-family:'Josefin Sans';font-weight:700;letter-spacing:1.6pt;font-size:${q}pt`) > w - 3) q -= 0.2; return q; }));
    return N.slice(0, 3).map((n, i) => `<div class="fo-near" style="left:${x}pt;top:${y + top + i*rh}pt;width:${w}pt;height:${rh - 0.5}pt" data-slot="back.near${i}" data-lines="1" data-fine="1"><div class="in"><span class="d" style="font-size:${ds}pt">${esc(n.dist)}</span><span class="p" style="font-size:${pfit}pt">${esc(n.place)}</span></div></div>`).join('') + FO.kick('Nearby', x, y, 'back.near.kicker'); };
  // the plan in its box (the design's own dark background; the plan prints clear with light lines, PlanInk). Design pass 11/15: the box is as
  // wide as the drawing needs and no wider (a narrow plan gets a narrow box; the write-up beside it takes the rest)
  FO.planBox = (D, x, y, maxH, maxW) => { const A = D.plan.turn && D.plan.kind === 'color' ? 270 : undefined, rot = !!D.plan.turn, noteW = Math.ceil(FXS.width((D.plan.source || 'The listing floor plan, placed as given.') + ' Sizes are approximate.', 'font-family:Jost;font-size:8pt')) + 34;
    const r0 = IvoryPlan.draw(D.plan, {x: 0, y: 0, w: rot ? maxW - 44 : 900, h: maxH - 34}, {allowRotate: rot, angle: A}); let cw = Math.min(maxW, Math.max(Math.ceil((r0.usedW || 300)) + 40, D.plan.minCard || 0, noteW, 188));
    // the plan may print smaller than the box allows (its own resolution): the box then follows the drawing, never a small plan in a big box
    for(let hh = maxH; hh >= 130; hh -= 6){ const big = IvoryPlan.draw(D.plan, {x: 0, y: 0, w: cw - 28.8, h: hh}, {allowRotate: rot, angle: A}); if(!(big.issues || []).some(i => i.kind === 'plan-under-300ppi')){ if(big.usedW) cw = Math.min(cw, Math.max(Math.ceil(big.usedW) + 40, D.plan.minCard || 0, noteW, 188)); break; } }
    return FXS.planCard(D, x, y, cw, maxH); };
  FO.CARD_H = 62; FO.CARD_Y = 690;   // the half-height contact card on the wall (owner 11/15: about 70 pt), the fine print under it
  FO.fine = D => { const A = D.agent || {}, b = D.brand || {}, C = D.companion || {};
    return `<div class="abs fine" style="left:${X0}pt;top:756pt;width:${CW}pt;height:8pt;text-align:center" data-slot="fineprint" data-lines="1" data-fine="1">${esc([[A.designation, b.brokerage].filter(Boolean).join(', '), C.fineprint || 'Information deemed reliable but not guaranteed.'].filter(Boolean).join('  ·  '))}</div>`; };
  // Pale Gallery back (fold-over and flyer): the catalogue page. A centered head on the wall (the flanked kicker in the main color, the
  // headline in Josefin capitals); the plan hung on the wall in a box its own width (or the big outdoor photo) with the write-up beside it;
  // the captioned photos on the hang line, wide / narrow as inside; at the foot the white wall label with the two lists and, beside it, the
  // set's band holding Nearby (the distances large in white, the places in the accent); the half-height card; the fine print.
  FO.back = (D, o) => { o = o || {}; if(!o.flyer && !o.legacy) return FO.backFold(D, o);   /* legacy: the back the cover and inside were approved beside (foldover.html sets them with it, then swaps it out) */  const K = D.sw || {}, KB = K.back || {}, FB = ((D.companion || {}).flyer || {}).back || {}, hasPlan = !!D.plan, P = K.plan || {}, flyer = !!o.flyer, issues = [];
    const topId = flyer ? P.flyerTop : (P.back || [])[0] || (P.backNoplan || [])[0];
    const rowIds = flyer ? (P.flyerBack || []).slice(0, 3) : (P.backRow || ['bath2']).slice(0, 3), rowCards = FO.cards(D, rowIds);
    const L0 = X0, R0 = X1;
    // the head: kicker and the one display line, centered on the wall above everything
    const kickT = +(D.listing || {}).stories > 1 ? 'Floor by floor' : 'Room by room', ht = String((hasPlan ? (KB.plan || {}).title : (KB.noplan || {}).title) || '').replace(/\.$/, '').replace(/(^| )([AaI]) /g, '$1$2 ');
    const hs = ht ? FO.capsFit(ht, CW - 30, 30, 18, 2.4) : 0, HDY = 30;
    let h = FO.flank(kickT, 306, HDY + 2, CW - 80, 9.5, 'back.about.title', 'wall');
    if(ht) h += `<div class="pg-caps wall" style="left:${X0}pt;top:${HDY + 22}pt;width:${CW}pt;height:${hs*1.12}pt;font-size:${hs}pt;line-height:${hs*1.12}pt;letter-spacing:2.4pt;text-indent:2.4pt" data-slot="back.about.head" data-lines="1">${esc(ht.toUpperCase())}</div>`;
    const TOP = HDY + 22 + (ht ? hs*1.12 : 0) + 16;
    let top, leftW;
    const LV = hasPlan ? (D.plan.levels || []) : [], tall = hasPlan && (LV.length >= 4 || (LV.length === 1 && LV[0].h/LV[0].w > 1.5));
    const TH = tall ? 360 : flyer ? (P.flyerTH || 300) - 64 : (P.backTH || 282) - 44;
    if(hasPlan){ const pc = FO.planBox(D, L0, TOP, TH, tall ? 300 : flyer ? 360 : 340); h += pc.html; issues.push(...pc.issues); window.planIssues = pc.issues; top = pc.bottom; leftW = Math.round(parseFloat(/width:([\d.]+)pt/.exec(pc.html)[1])); }
    const BX = KB.boxes || {}, SF = FXS.sellingFacts(D), c1 = ((BX.inside && BX.inside.items) || SF.inside.filter(t => !/^Built in|story|bedrooms|square feet/i.test(t))).slice(0, 6), c2 = ((BX.outside && BX.outside.items) || SF.outside).slice(0, 6), t1 = (BX.inside && BX.inside.title) || 'New and updated';
    if(!hasPlan){   // the big outdoor photo: as tall as leaves the row under it a full-size photo
      const nb0 = Math.max(Math.min(c1.length, 5), Math.min(c2.length, 5), 3), room = FO.CARD_Y - 14 - (16 + 20 + nb0*22 + 12) - 14 - (25 + 3*13.5) - 18 - (25 + 3*14) - TOP, tph = Math.max(150, Math.min(214, room - 122));
      leftW = Math.round(336*Math.max(0.86, tph/214)); const c = (FXS.cardFor(D, topId) || FXS.cards(D, [])[0]); h += FXS.captioned(D, c, L0, TOP, leftW, tph, 3, 'back.top', {fs: 11, lh: 14, min: 3}); top = TOP + tph + 25 + 3*14; }
    const used = FO.cards(D, [topId].filter(Boolean).concat(rowIds));
    const stem = w => w.replace(/^hardwood$/, 'wood').replace(/s$/, ''), saysBox = a => [...c1, ...c2].some(t => { const bw = (String(t).toLowerCase().match(/[a-z0-9'-]+/g) || []).filter(w => !['new','a','the','and','of','with'].includes(w)).map(stem), xw = new Set((String(a).toLowerCase().match(/[a-z0-9'-]+/g) || []).map(stem)); return bw.length > 0 && bw.every(w => xw.has(w)); });
    const keep = list => { const k = list.filter(x => ![].concat(x).some(saysBox) && !used.some(c => (c.s || []).some(s => [].concat(s).some(b => [].concat(x).some(a => SW.sameFact(a, b)))))); return k.length >= 3 ? k : list; };
    const floors = FB.floors || [], isTop = f => f.top != null ? !!f.top : f.level === 2, f2 = [].concat(...floors.filter(isTop).map(f => f.s)), f1 = [].concat(...floors.filter(f => !isTop(f)).map(f => f.s)), ax = L0 + leftW + 20, aw = R0 - ax;
    const BOXB = FO.CARD_Y - 12, NW = 184;
    let rowEnd, bandTop = null;
    if(tall){
      // the plan runs the height of the page's upper part at its own shape; beside it one captioned photo, then the write-up as two short
      // paragraphs set ragged (no rivers); the photo takes up whatever the paragraphs leave (FO.tallStack)
      const c0 = rowCards[0], PHt = 118, lh = 15.5, yE = TOP + PHt + 25 + 3*13.5 + 14, T0 = yE, R = top - T0 - 9, N = Math.max(6, Math.floor(R/lh)), n1 = Math.ceil(N/2), n2 = N - n1;
      if(c0) h += FXS.captioned(D, c0, ax, TOP, aw, PHt, 3, 'back.photo0', {fs: 10.5, lh: 13.5, min: 3});
      const para = (list, y, n, slot) => FO.wu(list, ax, y, aw, n*lh + 0.01, slot, 11, lh, 'body').replace(`data-slot="${slot}"`, `data-slot="${slot}" data-narrow="0" data-fill="0.9" data-lfill="0.8" data-rag="1" data-tall="1" data-para="1"${P.pool ? ` data-pool="${P.pool}"` : ''}`);
      h += para(keep(f2), T0, n1, 'back.about') + para(keep(f1), T0 + n1*lh + 9, n2, 'back.about2');
      h += `<div data-tallcol="${top}" style="display:none"></div>`;
      rowEnd = top;
    } else {
      const T0 = TOP + 4, n = Math.floor((top - T0)/16), lh = +((top - T0)/n).toFixed(3);
      h += FO.full(FO.wu(keep(f2.concat(f1)), ax, T0, aw, n*lh + 0.01, 'back.about', 11, lh, 'body')).replace('data-slot="back.about"', `data-slot="back.about"${aw < 240 ? ' data-rag="1"' : ''} data-center="1" data-span="${(top - T0).toFixed(2)}"${P.pool ? ` data-pool="${P.pool}"` : ''}`);
      const y0 = top + 16, rc = rowCards.slice(0, 2), n2 = rc.length, RW = CW - NW - G, ws = FO.split2(D, rc, RW); bandTop = y0;
      const nb = Math.max(Math.min(c1.length, 5), Math.min(c2.length, 5), 3), need = 16 + 20 + nb*25 + 16, PH = Math.max(110, Math.min(200, BOXB - need - 14 - y0 - 25 - 3*13.5));
      let x = L0; rc.forEach((c, i) => { h += FXS.captioned(D, c, x, y0, ws[i], PH, 3, 'back.photo' + i, {fs: ws[i] < 170 ? 9.6 : 10.5, lh: ws[i] < 170 ? 12.6 : 13.5, min: 3}).replace(`data-slot="back.photo${i}" data-room`, `data-slot="back.photo${i}" data-nopair="1" data-room`); x += ws[i] + G; });
      rowEnd = y0 + PH + 25 + 3*13.5;
    }
    // the foot: the wall label with the two lists, and the set's band with Nearby beside it, the same height
    const by = rowEnd + 14, BH = BOXB - by, LW = CW - NW - G, NX = L0 + LW + G, bt = bandTop == null ? by : bandTop;
    let t = `<div class="pg-wbox" style="left:${L0}pt;top:${by}pt;width:${LW}pt;height:${BH}pt"></div>`;
    { const ty = by + 16, ly = ty + 20, cw = (LW - 36 - 16)/2, X = [L0 + 18, L0 + 18 + cw + 16], fs = 10;
      const cap = Math.max(3, Math.min(5, Math.floor((BOXB - 14 - ly)/19))), b1 = FXS.bullets(c1, X[0], 0, cw, 1, 'x', cap, fs).n, b2 = FXS.bullets(c2, X[1], 0, cw, 1, 'x', cap, fs).n, rows = Math.max(b1, b2, 3), rh = Math.min(30, (by + BH - 12 - ly)/rows), used2 = rows*rh, off = (by + BH - 12 - ly - used2)/2;
      t += FO.kick(t1, X[0], ty + off, 'back.updates.title') + FXS.bullets(c1, X[0], ly + off, cw, rh, 'back.updates', cap, fs).html;
      t += FO.kick('Outside', X[1], ty + off, 'back.outside.title') + FXS.bullets(c2, X[1], ly + off, cw, rh, 'back.outside', cap, fs).html; }
    t += FO.band(NX, bt, NW, BOXB - bt) + nearBand(D, NX, bt, NW, BOXB - bt);
    h += `<div class="pg-ink">${t}</div>`;
    h += FO.contact(D, X0, window.__cardY || FO.CARD_Y, CW, FO.CARD_H) + FO.fine(D);
    return {html: h, issues};
  };
  // Nearby on the band: the kicker flanked in the accent, then each place as a large white distance over its name in accent caps, centered,
  // the three spread evenly top to bottom (owner 11/16: centered in its space)
  const nearBand = (D, x, y, w, hgt) => { const N = (((D.sw || {}).back || {}).nearby || []).slice(0, 3), n = Math.max(1, N.length), kH = 12, top = y + 14 + kH, cell = (hgt - 14 - kH - 10)/n, two = cell < 40;
    let h = FO.flank('Nearby', x + w/2, y + 12, w - 16, 9, 'back.near.kicker');
    N.forEach((p, i) => { const cy = top + i*cell, ds = Math.min(24, cell*0.36), pl = String(p.place).toUpperCase(), ps = Math.max(8.6, FXS.fitSize(pl, "font-family:'Josefin Sans';font-weight:700;letter-spacing:1.4pt", w - 20, 9.5, 8.6)), blk = ds*1.1 + 3 + ps*1.25, by0 = cy + (cell - blk)/2;
      h += `<div class="pg-light" style="left:${x + 6}pt;top:${by0}pt;width:${w - 12}pt;height:${ds*1.1}pt;font-weight:600;font-size:${ds}pt;line-height:${ds*1.1}pt;letter-spacing:.4pt" data-slot="back.near${i}" data-lines="1" data-fine="1">${esc(p.dist)}</div>`;
      h += `<div class="pg-time" style="left:${x + 6}pt;top:${by0 + ds*1.1 + 3}pt;width:${w - 12}pt;height:${ps*1.25}pt;font-weight:700;font-size:${ps}pt;line-height:${ps*1.25}pt;letter-spacing:1.4pt;text-indent:1.4pt" data-slot="back.near${i}.p" data-lines="1" data-fine="1">${esc(pl)}</div>`; });
    return h; };
  // ---------------- the fold-over back, redesigned (owner 11/17/2026, new full packages p28: "needs a lot more information; everything is
  // too spaced out and the font is huge") ----------------
  // The catalogue page set tight at reading sizes. The head sits on the set's band, as on the inside pages. Under it the listing's own plan
  // in a box its own width (or the big outdoor photo with its caption) and beside it one column: the house floor by floor (labeled
  // write-ups) and Nearby as a ruled list. Then a hang row of up to three captioned photos (every photo the other panels do not show), the
  // white wall label with three lists (the property, features, outside), the half-height card and the fine print. A tall plan (one tall
  // drawing, four levels) runs down past the row and its photos hang at the foot of the column. The write-ups are set after everything
  // else on the piece (FO.backCol), so the back never takes a sentence from the cover or the inside. The flyer back keeps FO.back above.
  // the property on the set's band (the row's third cell when two photos hang there): the kicker flanked in the accent, then each fact as a
  // white figure over its name in accent capitals, centered, spread evenly top to bottom
  const propBand = (D, x, y, w, hgt) => { const L = D.listing || {}, hood = FXS.hood(L), n0 = v => Number(v).toLocaleString('en-US'), lot = /^([\d,.]+)\s*(.+)$/.exec(String(L.lotSize || ''));
    const N = [L.sqft ? [n0(L.sqft), 'Square feet'] : null, L.yearBuilt ? [String(L.yearBuilt), 'Year built'] : null, lot ? [lot[1], lot[2]] : hood ? [hood, [L.city, L.state].filter(Boolean).join(', ')] : null].filter(Boolean), n = Math.max(1, N.length), kH = 12, top = y + 14 + kH, cell = (hgt - 14 - kH - 10)/n;
    let h = FO.band(x, y, w, hgt) + FO.flank('The property', x + w/2, y + 12, w - 16, 9, 'back.property.title');
    N.forEach(([v, l], i) => { const cy = top + i*cell, ds = Math.min(20, cell*0.36, FXS.fitSize(v, "font-family:'Josefin Sans';font-weight:600;letter-spacing:.4pt", w - 24, 20, 11)), pl = String(l).toUpperCase(), ps = Math.max(8, FXS.fitSize(pl, "font-family:'Josefin Sans';font-weight:700;letter-spacing:1.4pt", w - 20, 9, 8)), blk = ds*1.1 + 3 + ps*1.25, by0 = cy + (cell - blk)/2;
      h += `<div class="pg-light" style="left:${x + 6}pt;top:${by0}pt;width:${w - 12}pt;height:${ds*1.1}pt;font-weight:600;font-size:${ds}pt;line-height:${ds*1.1}pt;letter-spacing:.4pt" data-slot="back.property${i}" data-lines="1" data-fine="1">${esc(v)}</div>`;
      h += `<div class="pg-time" style="left:${x + 6}pt;top:${by0 + ds*1.1 + 3}pt;width:${w - 12}pt;height:${ps*1.25}pt;font-weight:700;font-size:${ps}pt;line-height:${ps*1.25}pt;letter-spacing:1.4pt;text-indent:1.4pt" data-slot="back.property${i}.p" data-lines="1" data-fine="1">${esc(pl)}</div>`; });
    return h; };
  // the listing's room list (MLS sizes, as given) as up to three plain sentences: the main living space with the primary bedroom, the
  // kitchen with the dining room, then the other rooms that have a clear name (never a bath, a plain "Bedroom" or a covered structure)
  FO.roomSizes = L => { const R = Array.isArray(L.rooms) ? L.rooms : [...String(L.rooms || '').matchAll(/'name':\s*'([^']+)',\s*'size':\s*'([^']+)'/g)].map(m => ({name: m[1], size: m[2]})), nm = n => { const k = String(n || '').toLowerCase().trim();
      return ({living: 'living room', dining: 'dining room', breakfast: 'breakfast area', 'home office/study': 'study', 'office/study': 'study'})[k] || (/bath|^bedroom$|structure|utility|laundry/.test(k) ? '' : k); };
    const sz = r => { const m = /^(\d+)\s*'?\s*x\s*(\d+)\s*'?$/i.exec(String(r.size || '').trim()); return m ? [m[1], m[2]] : null; };
    const rs = R.map(r => ({n: nm(r.name), s: sz(r)})).filter(r => r.n && r.s), get = re => { const i = rs.findIndex(r => re.test(r.n)); return i < 0 ? null : rs.splice(i, 1)[0]; }, out = [];
    const live = get(/family|living|great/), pri = get(/^primary bedroom$/), kit = get(/^kitchen$/), din = get(/^dining/);
    if(live && pri) out.push(`The ${live.n} measures ${live.s[0]} by ${live.s[1]} feet, and the primary bedroom ${pri.s[0]} by ${pri.s[1]}.`);
    else [live, pri].filter(Boolean).forEach(r => out.push(`The ${r.n} measures ${r.s[0]} by ${r.s[1]} feet.`));
    if(kit && din) out.push(`The kitchen is ${kit.s[0]} by ${kit.s[1]} feet and the ${din.n} ${din.s[0]} by ${din.s[1]}.`);
    else [kit, din].filter(Boolean).forEach(r => out.push(`The ${r.n} is ${r.s[0]} by ${r.s[1]} feet.`));
    const rest = rs.filter(r => !/^bedroom/.test(r.n)).slice(0, 2);
    if(rest.length) out.push(`The ${rest[0].n} is ${rest[0].s[0]} by ${rest[0].s[1]} feet${rest[1] ? `, the ${rest[1].n} ${rest[1].s[0]} by ${rest[1].s[1]}` : ''}.`);
    return out; };
  FO.backFold = (D, o) => { o = o || {}; const K = D.sw || {}, KB = K.back || {}, FB = ((D.companion || {}).flyer || {}).back || {}, hasPlan = !!D.plan, P = K.plan || {}, L = D.listing || {}, issues = [];
    const L0 = X0, R0 = X1, FS = 9.5, LH = 13.3, KH = 15, GAP = 10, CAPH = 25 + 3*12.6, NEARK = 16, NR0 = 19;
    const LV = hasPlan ? (D.plan.levels || []) : [], tall = hasPlan && (LV.length >= 4 || (LV.length === 1 && LV[0].h/LV[0].w > 1.5));
    // the photos: the top one (no plan), then every captioned photo the cover and the inside do not show, one physical space once
    const topId = hasPlan ? null : (P.back || [])[0] || (P.backNoplan || [])[0];
    const shown = [...String(o.others || '').matchAll(/data-photo="([^"]+)"/g)].map(m => m[1]).concat([topId].filter(Boolean)), spaces = new Set(shown.map(id => SW.space(D, id)));
    const cands = []; (P.backRow || []).concat(Object.keys(P.cards || {})).forEach(id => { if(cands.includes(id) || shown.includes(id) || !(D.photos || {})[id] || !FXS.cardFor(D, id)) return;
      const sp = SW.space(D, id); if(cands.some(r => SW.space(D, r) === sp) || (spaces.has(sp) && !(P.backRow || []).includes(id))) return; cands.push(id); });
    // a photo hangs in the row only when its own true sentences fill three lines under it at the row's width (tried on a hidden caption)
    const capOK = (id, w) => { const c = FXS.augment(D, FXS.cardFor(D, id)), t = document.createElement('div'), f0 = w < 170 ? 9.2 : 9.6; t.className = 'cap'; t.style.cssText = 'position:absolute;left:0;top:0;visibility:hidden';
      t.innerHTML = `<div class="a" style="position:absolute;left:0;top:0;width:${w}pt" data-slot="back.dry" data-room="${esc(FXS.leadLabel(c.lead).name)}" data-narrow="0" data-fill="0.9" data-lfill="${w < 150 ? 0.8 : 0.84}" ${FXS.sd(c.s)}></div>`;
      document.body.appendChild(t); const el = t.firstChild; let ok = false;
      for(const d of [0, 0.2, 0.4, 0.6, 0.8, 1, 1.4, 1.8, -0.2, -0.4, -0.6]){ el.style.fontSize = (f0 + d) + 'pt'; el.style.lineHeight = ((f0 + d)*1.32) + 'pt'; el.__pfMemo = null; if(SW.pfN(el, 3)){ ok = true; break; } }   // the sizes FO.refit may set it at
      t.remove(); return ok; };
    const combos = (a, k) => k === 0 ? [[]] : a.flatMap((x, i) => combos(a.slice(i + 1), k - 1).map(r => [x].concat(r)));
    // the row's make-up, first that works: three photos; two that share the width; two at a third each with the property band as the
    // third cell ('2n'); one. A tall plan's column takes two or one. A photo that failed in a make-up on an earlier build is left out of it.
    const skip = FO.backSkip || [], w3 = (CW - 2*G)/3, okAt = new Map(), ok = (id, w) => { const key = id + '|' + Math.round(w); if(!okAt.has(key)) okAt.set(key, capOK(id, w)); return okAt.get(key); };
    const tryMode = (mode, k, wsOf) => { for(const ids of combos(cands.filter(id => !skip.includes(id + '@' + mode)), k)){ const ws = wsOf(ids); if(ids.every((id, i) => ok(id, ws[i]))) return {ids, mode, ws}; } return null; };
    const choose = (n, RW) => (n >= 3 && tryMode('3', 3, () => [w3, w3, w3])) || (n >= 2 && tryMode('2', 2, ids => FO.split2(D, FO.cards(D, ids), RW))) || (n >= 3 && tryMode('2n', 2, () => [w3, w3])) || tryMode('1', 1, () => [RW]) || {ids: [], mode: '0', ws: []};
    // the lists of the wall label at the foot
    const BX = KB.boxes || {}, SF = FXS.sellingFacts(D), t1 = (BX.inside && BX.inside.title) || 'Features';
    const c0 = [FXS.hood(L), [L.city, [L.state, L.zip].filter(Boolean).join(' ')].filter(Boolean).join(', '), L.sqft ? Number(L.sqft).toLocaleString('en-US') + ' square feet' : '', L.yearBuilt ? 'Built in ' + L.yearBuilt : '', L.lotSize ? String(L.lotSize).replace(/sq\.? ?ft\.? lot/i, 'sq ft lot') : ''].filter(Boolean);
    const wordsOf = t => (String(t).toLowerCase().match(/[a-z0-9'-]+/g) || []).filter(w => !['new','a','the','and','of','with','in'].includes(w)).map(w => w.replace(/^hardwood$/, 'wood').replace(/s$/, ''));
    // each list: the items the package gives, then its other short selling facts (three words at most, none already said in either list)
    const g1 = BX.inside && BX.inside.items, g2 = BX.outside && BX.outside.items, capL = Math.max(4, (g1 || []).length, (g2 || []).length) + 1, okIn = t => !/^Built in|story|bedrooms|square feet|garage/i.test(t);
    const more = (given, extra, other) => { const out = (given || []).slice(); extra.forEach(t => { if(out.length >= capL || String(t).split(/\s+/).length > 3) return; const w = wordsOf(t); if(out.concat(other).some(x => { const xw = wordsOf(x); return w.some(a => xw.includes(a)); })) return; out.push(t); }); return out; };
    const c1 = more(g1 || SF.inside.filter(okIn).slice(0, 5), g1 ? SF.inside.filter(okIn) : [], g2 || SF.outside).slice(0, 6), c2 = more(g2 || SF.outside.slice(0, 5), g2 ? SF.outside : [], c1).slice(0, 6);
    const sel0 = tall ? null : choose(3, CW), band3 = !!sel0 && sel0.mode === '2n';   // '2n': the property goes on the band in the row, the label keeps two lists
    const lists = (band3 ? [] : [['The property', c0, 'back.property']]).concat([[t1, c1, 'back.updates'], ['Outside', c2, 'back.outside']]).filter(l => l[1].length), nl = Math.max(1, lists.length);
    const BOXB = FO.CARD_Y - 12, cwB = (CW - 36 - (nl - 1)*18)/nl, XB = lists.map((l, i) => L0 + 18 + i*(cwB + 18)), bfs = 9.5;
    const nb = lists.map(l => FXS.bullets(l[1], 0, 0, cwB, 1, 'x', 5, bfs).n), rows = Math.max(3, Math.min(5, Math.max(0, ...nb)));
    // the page's budget, top to bottom (pt): band head, plan or photo with the column, the hang row, the wall label. What the plan does not
    // take (it prints no larger than its own resolution allows) goes to the row's photos, then the label's rows, then the band.
    const HD0 = 58, RH0 = 15.5, BH0 = 13 + 12 + 7 + rows*RH0 + 11, ROOM = BOXB - 30 - HD0 - 10 - 12 - BH0;   // for the upper part and the row
    let tallW = 0; if(tall){ const p0 = FO.planBox(D, L0, 0, ROOM - 36, 290); tallW = R0 - (L0 + Math.round(parseFloat(/width:([\d.]+)pt/.exec(p0.html)[1])) + 16); }
    const sel = tall ? choose(tallW >= 300 ? 2 : 1, tallW) : sel0, rowIds = sel.ids, rowCards = FO.cards(D, rowIds), nr = rowCards.length; FO.backMode = sel.mode;
    // a row photo is never cropped more than about twice past its own shape: the row is as tall as its narrowest-shaped photo needs
    const rowWs = sel.ws, shapeH = Math.max(0, ...rowCards.map((c, i) => { const q = (D.photos || {})[c.photo] || {}; return q.w && q.h ? rowWs[i]/((q.w/q.h)*2.1) : 0; }));
    const wRow = nr ? Math.min(...rowWs) : 0, PHT = Math.max(shapeH, tall ? 100 : nr >= 3 || band3 ? 104 : nr ? 132 : 0), PHCAP = tall ? PHT : Math.max(PHT, Math.min(170, wRow/1.3)), rowBlk = !tall && nr ? 12 + CAPH : 0;
    let secH, pc0 = null;
    if(hasPlan){ pc0 = FO.planBox(D, L0, 0, ROOM - rowBlk - (tall ? 0 : PHT) - 36, tall ? 290 : 340); secH = pc0.bottom; }
    else secH = ROOM - rowBlk - PHT;
    let slack = ROOM - secH - rowBlk, PH = tall ? PHT : 0;
    if(!tall && nr){ PH = Math.max(PHT, Math.min(PHCAP, slack)); slack -= PH; } else if(!tall) slack = Math.max(0, slack);
    const dR = Math.min(Math.max(0, slack), rows*4.5); slack -= dR; const RHB = RH0 + dR/rows, BH = BH0 + dR, by = BOXB - BH;
    const dH = Math.min(Math.max(0, slack), 26); slack -= dH; const HDH = HD0 + dH, gx = Math.max(0, slack)/(nr && !tall ? 3 : 2);
    // the head on the band: the flanked kicker in the accent, the one display line in white capitals, centered top to bottom
    const kickT = 'The house', ht = String((hasPlan ? (KB.plan || {}).title : (KB.noplan || {}).title) || '').replace(/\.$/, '').replace(/(^| )([AaI]) /g, '$1$2 ');
    const hs = ht ? FO.capsFit(ht, CW - 60, 20, 14, 2.2) : 0, HDY = 30, blk = 11.7 + (ht ? 7 + hs*1.12 : 0), hy = HDY + (HDH - blk)/2 + 1;
    let h = FO.band(L0, HDY, CW, HDH) + FO.flank(kickT, 306, hy, CW - 80, 9, 'back.about.title');
    if(ht) h += `<div class="pg-caps" style="left:${X0 + 12}pt;top:${hy + 11.7 + 7}pt;width:${CW - 24}pt;height:${hs*1.12}pt;font-size:${hs}pt;line-height:${hs*1.12}pt;letter-spacing:2.2pt;text-indent:2.2pt" data-slot="back.about.head" data-lines="1">${esc(ht.toUpperCase())}</div>`;
    const TOP = HDY + HDH + 10 + gx, top = TOP + secH;
    let leftW;
    if(hasPlan){ const pc = FO.planBox(D, L0, TOP, pc0.bottom - 36, tall ? 290 : 340); h += pc.html; issues.push(...pc.issues); window.planIssues = pc.issues; leftW = Math.round(parseFloat(/width:([\d.]+)pt/.exec(pc.html)[1])); }
    else { const c = (FXS.cardFor(D, topId) || FXS.cards(D, [])[0]); leftW = 340; if(c) h += FXS.captioned(D, c, L0, TOP, leftW, secH - CAPH, 3, 'back.top', {fs: 9.6, lh: 12.6, min: 3}); else leftW = -16; }
    const ax = L0 + leftW + 16, aw = R0 - ax;
    // the column: the house floor by floor (never a fact the lists or the captions on this page say), then Nearby
    const used = FO.cards(D, [topId].filter(Boolean).concat(rowIds));
    const stem = w => w.replace(/^hardwood$/, 'wood').replace(/s$/, ''), saysBox = a => [...c1, ...c2].some(t => { const bw = (String(t).toLowerCase().match(/[a-z0-9'-]+/g) || []).filter(w => !['new','a','the','and','of','with'].includes(w)).map(stem), xw = new Set((String(a).toLowerCase().match(/[a-z0-9'-]+/g) || []).map(stem)); return bw.length > 0 && bw.every(w => xw.has(w)); });
    const keep = list => list.filter(x => ![].concat(x).some(saysBox) && !used.some(c => (c.s || []).some(s => [].concat(s).some(b => [].concat(x).some(a => SW.sameFact(a, b))))));
    const floors = FB.floors || [], isTop = f => f.top != null ? !!f.top : f.level === 2, FT = KB.floorTitles || [], nm = fs => { const ns = fs.map(f => String(f.n || '')).filter(Boolean); return ns.length === 1 ? ns[0] : ns.length ? 'Upper floors' : ''; };
    const gT = floors.filter(isTop), gR = floors.filter(f => !isTop(f));
    const groups = [[FT[0] || nm(gT), keep([].concat(...gT.map(f => f.s)))], [FT[1] || nm(gR), keep([].concat(...gR.map(f => f.s)))]].filter(g => g[1].length);
    // the listing's own room sizes (owner 11/17/2026, book 1 before-after p21: a bigger write-up, real listing facts only), last in the
    // pool so the column takes them only when its other sentences run out
    if(groups.length) groups[groups.length - 1][1] = groups[groups.length - 1][1].concat(FO.roomSizes(L));
    const N3 = (KB.nearby || []).slice(0, 3), nearMin = N3.length ? NEARK + N3.length*NR0 : 0, colPh = tall && nr ? 12 + PH + CAPH : 0;
    { let y = TOP; groups.forEach(([name, list], i) => { const slot = i ? 'back.about' + (i + 1) : 'back.about';
        h += FO.kick(name || 'The house', ax, y, slot + '.kick');
        h += `<div class="abs body" data-slot="${slot}" data-lines="3" data-late='${esc(JSON.stringify(list)).replace(/'/g, '&#39;')}' data-bcol="${i}" data-narrow="0" data-fill="0.9" data-lfill="0.8" data-j3="1"${aw < 240 ? ' data-rag="1"' : ''} data-pool="${P.pool || 14}" style="left:${ax}pt;top:${y + KH}pt;width:${aw}pt;height:${3*LH}pt;font-size:${FS}pt;line-height:${LH}pt"></div>`;
        y += KH + 3*LH + GAP; });
      if(N3.length){ h += FO.kick('Nearby', ax, y, 'back.near.kicker').replace('class="abs fo-kick"', 'class="abs fo-kick" data-bnear="k"');
        N3.forEach((n, i) => { const pl = String(n.place), ps = FXS.fitSize(pl.toUpperCase(), "font-family:'Josefin Sans';font-weight:700;letter-spacing:1.6pt", aw - 70, 8.6, 8);
          h += `<div class="fo-near" data-bnear="${i}" style="left:${ax}pt;top:${y + NEARK + i*NR0}pt;width:${aw}pt;height:${NR0 - 0.5}pt"><div class="in"><span class="d" style="font-size:12.5pt;display:inline-block;min-width:58pt" data-slot="back.near${i}" data-lines="1" data-fine="1">${esc(n.dist)}</span><span class="p" style="font-size:${ps}pt" data-slot="back.near${i}.p" data-lines="1" data-fine="1">${esc(pl)}</span></div></div>`; }); }
      h += `<div data-bcolh="${(secH - colPh).toFixed(2)}" data-bcoltop="${TOP}" data-bcolph="${tall && nr ? 1 : 0}" style="display:none"></div>`; }
    // the hang row: under the plan and the column, or (tall plan) at the foot of the column, on the plan's foot
    if(nr){ const y0 = tall ? top - PH - CAPH : top + 12 + gx, x0 = tall ? ax : L0, ws = rowWs;
      let x = x0; rowCards.forEach((c, i) => { const nar = ws[i] < 170; h += FXS.captioned(D, c, x, y0, ws[i], PH, 3, 'back.photo' + i, {fs: nar ? 9.2 : 9.6, lh: 12.6, min: 3}).replace(`data-slot="back.photo${i}" data-room`, `data-slot="back.photo${i}" data-nopair="1"${tall ? ' data-bcolcap="1"' : ''} data-room`); x += ws[i] + G; });
      if(band3) h += propBand(D, x, y0, R0 - x, PH + CAPH); }
    // the foot: the wall label with its three lists
    let t = `<div class="pg-wbox" style="left:${L0}pt;top:${by}pt;width:${CW}pt;height:${BH}pt"></div>`;
    lists.forEach(([ti, items, slot], i) => {
      t += FO.kick(ti, XB[i], by + 13, slot + '.title') + FXS.bullets(items, XB[i], by + 13 + 12 + 7, cwB, RHB, slot, rows, bfs).html; });
    h += `<div class="pg-ink">${t}</div>`;
    h += FO.contact(D, X0, window.__cardY || FO.CARD_Y, CW, FO.CARD_H) + FO.fine(D);
    return {html: h, issues};
  };
  // the photos of the back's hang row whose caption did not fill once the whole piece was set (under three lines, a line under 80%, a clipped label)
  FO.backRowBad = () => [...document.querySelectorAll('.cap .a[data-slot^="back.photo"]')].filter(a => { const L = SW.lines(a), lb = document.querySelector(`[data-slot="${a.dataset.slot}.label"]`);
    return !a.textContent.trim() || L.n < 3 || L.fill < 0.8 || L.min < 0.8 || (lb && lb.scrollWidth > lb.clientWidth + 1); }).map(a => { const ph = document.querySelector(`.ph[data-slot-photo="${a.dataset.slot}"]`); return ph && ph.dataset.photo ? ph.dataset.photo + '@' + (FO.backMode || '') : ''; }).filter(Boolean);
  // after everything else is set: the back's column. Each write-up takes as many of its true sentences as the column holds (every line 80%+
  // set ragged, the last 90%+; a floor too thin to fill three lines joins the other under one label). What the sentences leave goes to the
  // leading (never the type), then to Nearby's rows, then (tall plan) to the photos at the column's foot, then evenly between the blocks.
  FO.backCol = () => { const mk = document.querySelector('[data-bcolh]'); if(!mk) return; const H = +mk.dataset.bcolh, TOP = +mk.dataset.bcoltop, KH = 15, GAP = 10, NEARK = 16, NR0 = 19;
    let els = [...document.querySelectorAll('[data-bcol]')]; const nearK = document.querySelector('[data-bnear="k"]'), nearR = [...document.querySelectorAll('.fo-near[data-bnear]')], nearMin = nearK ? NEARK + nearR.length*NR0 : 0;
    const pool = el => JSON.parse(el.dataset.late || el.dataset.s || '[]'), setPick = (el, b, T) => { el.innerHTML = b.pick.map(x => SW.esc(x)).join(' '); SW.noteGrams(el, b.pick.join(' ')); el.dataset.lines = T; delete el.dataset.diag; };
    const pick = (el, max, min) => { el.dataset.s = JSON.stringify(pool(el)); el.style.textAlign = 'left'; el.style.height = 'auto'; SW.pfN(el, 3); el.__pfMemo = null;   // the sentences no other block on the piece says
      const S = (el.__S || []).slice(0, +el.dataset.pool || 12).map(a => a.slice().sort((p, q) => q.length - p.length)[0]); el.innerHTML = SW.esc(S.join(' ')); const most = S.length ? SW.lines(el).n : 0; el.innerHTML = '';
      for(let T = Math.min(max, most); T >= min; T--){ const b = SW.pfN(el, T); el.__pfMemo = null; if(b){ setPick(el, b, T); return T; } } return 0; };
    const budget = () => Math.floor((H - els.length*KH - (els.length - 1)*GAP - (nearK ? GAP + nearMin : 0))/LH);
    let ln = [], LH = 13.3;
    const setAll = () => { ln = [];
      if(els.length === 2){ const N = budget(), a = pick(els[0], Math.max(3, Math.ceil(N/2)), 3), b = a ? pick(els[1], N - a, 3) : 0;
        if(a && b){ ln = [a, b]; if(a + b < N){ const a2 = pick(els[0], N - b, a + 1); if(a2) ln[0] = a2; else pick(els[0], a, a); } }
        else { const k2 = document.querySelector(`[data-slot="${els[1].dataset.slot}.kick"]`), k1 = document.querySelector(`[data-slot="${els[0].dataset.slot}.kick"]`); els[0].dataset.late = JSON.stringify(pool(els[0]).concat(pool(els[1]))); els[0].innerHTML = ''; els[1].remove(); if(k2) k2.remove(); if(k1) k1.textContent = 'THE HOUSE'; els = [els[0]]; } }
      if(els.length === 1 && !ln.length){ const a = pick(els[0], budget(), 3); ln = [a]; if(!a){ const near = els[0].__near; els[0].innerHTML = SW.esc((near ? near.pick : (els[0].__S || []).slice(0, 3).map(x => x[0])).join(' ')); ln = [Math.max(1, SW.lines(els[0]).n)]; return false; } }
      return true; };
    // the type grows (owner 11/17/2026, book 1 before-after p21: "bigger write-up with bigger type, so it fills the space down to Nearby"):
    // the largest size up to 12 pt whose whole lines leave the least room, then the leading takes what is left
    const fs0 = els.length ? parseFloat(els[0].style.fontSize) : 9.5, setFs = f => { els.forEach(el => { el.style.fontSize = f + 'pt'; el.style.lineHeight = f*1.4 + 'pt'; el.__pfMemo = null; }); LH = f*1.4; };
    const freeAt = () => H - (els.length*KH + ln.reduce((p, q) => p + q, 0)*LH + (els.length + (nearK ? 1 : 0) - 1)*GAP + nearMin);
    let fs = fs0;
    if(els.length){ let best = null; for(let f = fs0; f <= 12.001; f += 0.25){ setFs(f); if(!setAll()) continue; const fr = freeAt(); if(fr >= -0.5 && (!best || fr <= best.fr + 0.5)) best = {f, fr}; }
      fs = best ? best.f : fs0; setFs(fs); setAll(); }
    els.forEach(el => { el.style.textAlign = el.dataset.rag ? 'left' : 'justify'; });
    const tot = ln.reduce((p, q) => p + q, 0), ng = els.length, nb = ng + (nearK ? 1 : 0);
    let free = H - (ng*KH + tot*LH + (nb - 1)*GAP + nearMin);
    const dL = Math.max(0, Math.min(free, tot*(fs*1.52 - LH))); free -= dL; const lh = LH + (tot ? dL/tot : 0);
    const dN = nearR.length ? Math.max(0, Math.min(free, nearR.length*7)) : 0; free -= dN; const nrh = NR0 + (nearR.length ? dN/nearR.length : 0);
    let dP = 0; if(+mk.dataset.bcolph){ dP = Math.max(0, Math.min(free, 40)); free -= dP; }
    const gap = GAP + Math.max(0, free)/Math.max(1, nb - 1 + (+mk.dataset.bcolph ? 1 : 0));
    if(free > 36) (window.planIssues = window.planIssues || []).push({slot: 'back.about', kind: 'back-column-blank', detail: `the back's write-up column has ${Math.round(free)} pt it cannot fill (more true sentences, a photo, or a shorter plan)`, level: 'fail'});
    let y = TOP; els.forEach((el, i) => { const k = document.querySelector(`[data-slot="${el.dataset.slot}.kick"]`); if(k) k.style.top = y + 'pt';
      el.style.top = (y + KH) + 'pt'; el.style.lineHeight = lh + 'pt'; el.style.height = (ln[i]*lh + 0.01) + 'pt'; el.dataset.lh = lh; y += KH + ln[i]*lh + gap; });
    if(nearK){ nearK.style.top = y + 'pt'; nearR.forEach((r, i) => { r.style.top = (y + NEARK + i*nrh) + 'pt'; r.style.height = (nrh - 0.5) + 'pt'; const d = r.querySelector('.d'); if(d) d.style.fontSize = Math.min(13.5, 12.5 + (nrh - NR0)*0.15) + 'pt'; }); }
    if(dP > 0.5) document.querySelectorAll('.cap .a[data-bcolcap]').forEach(a => { const ph = document.querySelector(`.ph[data-slot-photo="${a.dataset.slot}"]`), pb = ph && ph.parentElement; if(pb){ pb.style.top = (parseFloat(pb.style.top) - dP) + 'pt'; pb.style.height = (parseFloat(pb.style.height) + dP) + 'pt'; } }); };
  FO.tallStack = () => { const col = document.querySelector('[data-tallcol]'); if(!col) return; const bottom = +col.dataset.tallcol, ps = [...document.querySelectorAll('[data-para]')]; if(ps.length < 2) return;
    const [a, b] = ps, la = parseFloat(a.style.lineHeight), lb = parseFloat(b.style.lineHeight), na = SW.lines(a).n, nb = SW.lines(b).n;
    a.style.height = (na*la) + 'pt'; b.style.top = (parseFloat(a.style.top) + na*la + 9) + 'pt'; b.style.height = (nb*lb) + 'pt';
    const free = bottom - 8 - (parseFloat(b.style.top) + nb*lb); if(free < 1) return;
    const cap = document.querySelector('.cap .a[data-slot="back.photo0"]'), ph = document.querySelector('.ph[data-slot-photo="back.photo0"]'), pb = ph && ph.parentElement, lbl = document.querySelector('[data-slot="back.photo0.label"]');
    if(pb) pb.style.height = (parseFloat(pb.style.height) + free) + 'pt'; if(lbl) lbl.parentElement.style.top = (parseFloat(lbl.parentElement.style.top) + free) + 'pt'; if(cap) cap.style.top = (parseFloat(cap.style.top) + free) + 'pt';
    document.querySelectorAll('[data-tall]').forEach(e => { e.style.top = (parseFloat(e.style.top) + free) + 'pt'; }); };
  // after the fill: a block with data-span spreads the lines it took over that height, so its last line ends where its neighbor's does (owner 11/7, p12)
  FO.span = () => document.querySelectorAll('[data-span]').forEach(el => { const T = +el.dataset.lines, lh = Math.min(+el.dataset.span/T, parseFloat(getComputedStyle(el).fontSize)*0.75*1.75); el.style.lineHeight = lh + 'pt'; el.style.height = (T*lh) + 'pt'; el.style.top = (parseFloat(el.style.top) + (+el.dataset.span - T*lh)*(el.dataset.center ? 0.5 : 1)) + 'pt'; });   // data-center: a write-up beside the plan sits centered on it (owner 11/16)
  // the facts row: no two facts closer than 6 pt (text boxes measured on the letters)
  FO.factsCheck = () => { const out = [], it = [...document.querySelectorAll('.fo-fact')].map(e => { const r = document.createRange(); r.selectNodeContents(e); const qs = [...r.getClientRects()].filter(q => q.width > 1); return {slot: e.dataset.slot, l: Math.min(...qs.map(q => q.left)), r: Math.max(...qs.map(q => q.right)), t: Math.min(...qs.map(q => q.top)), b: Math.max(...qs.map(q => q.bottom))}; }).sort((a, b) => a.l - b.l);
    for(let i = 1; i < it.length; i++){ const a = it[i-1], b = it[i], gap = (b.l - a.r)*0.75, vo = Math.min(a.b, b.b) - Math.max(a.t, b.t); if(vo > 2 && gap < 6) out.push({slot: b.slot, kind: 'facts-collide', detail: `${a.slot} and ${b.slot} are ${gap.toFixed(1)} pt apart (6 pt minimum)`}); }
    return out; };
  // no text may sit under a photo or the agent card (the owner's clearance rule, 11/7): any text box that overlaps one fails
  FO.overlapCheck = () => { const out = [], els = [...document.querySelectorAll('.ph, .fo-acard:not(.abs)')].map(e => ({e, r: e.getBoundingClientRect()})).filter(x => x.r.width > 2 && x.r.height > 2), w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for(let n = w.nextNode(); n; n = w.nextNode()){ const p = n.parentElement; if(!p || !n.textContent.trim() || p.closest('script, style, .plan-svg, .planwrap, .fo-acard, .logo')) continue;
      const rg = document.createRange(); rg.selectNodeContents(n); [...rg.getClientRects()].forEach(q => { if(q.width < 2 || q.height < 2) return;
        els.forEach(({e, r}) => { if(e.contains(p)) return; const ox = Math.min(q.right, r.right) - Math.max(q.left, r.left), oy = Math.min(q.bottom, r.bottom) - Math.max(q.top, r.top);
          if(ox > 1.5 && oy > 3) out.push({slot: (p.closest('[data-slot]') || {dataset: {}}).dataset.slot || 'text', kind: 'text-under-element', detail: `"${n.textContent.trim().slice(0, 28)}" overlaps a ${e.className.split(' ')[0]}`}); }); }); }
    const seen = new Set(); return out.filter(i => { const k = i.slot + i.detail; if(seen.has(k)) return false; seen.add(k); return true; }); };
})();

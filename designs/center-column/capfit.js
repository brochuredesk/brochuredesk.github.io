/* Caption fill (owner 11/8/2026): a caption set under a photo runs every line at least 80% of the photo's width, the last line too
   (ideally 90%). Same lines, same box. Copy is never shortened. In order:
     1. the type steps up (at most 12%) and, as a last resort, tracking opens a hair (at most .025em), until every line reaches 80%+;
     2. a caption that carries extra true sentences (data-x, a JSON list) may take some of them in place of others: whole sentences
        that fill the same number of lines honestly (the first sentence always stays);
     then the caption is justified. A caption that cannot fill stays as it was (left aligned) and the check reports it.
     CapFit.run(elements, refWidth)   refWidth(el): the width the lines are measured against (default: the element's own width; a caption
     inside a padded block measures against the photo above it) */
(function(){
  const lineStats = el => {
    const rg = document.createRange(), rs = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while(w.nextNode()){ const n = w.currentNode, re = /\S+/g; let m;
      while((m = re.exec(n.textContent))){ rg.setStart(n, m.index); rg.setEnd(n, m.index + m[0].length); for(const r of rg.getClientRects()) if(r.width > .5 && r.height > .5) rs.push(r); } }
    const lines = [];
    for(const r of rs){ const mid = (r.top + r.bottom) / 2, l = lines.find(x => Math.abs(x.m - mid) < r.height * .5);
      if(l){ l.l = Math.min(l.l, r.left); l.r = Math.max(l.r, r.right); l.n++; } else lines.push({m: mid, l: r.left, r: r.right, n: 1}); }
    return lines.sort((a, b) => a.m - b.m);
  };
  const SIZES = [1, 1.01, 1.02, 1.03, 1.04, 1.05, 1.06, 1.07, 1.08, 1.09, 1.10, 1.11, 1.12], TRACK = [0, .005, .01, .015, .02, .025], WORD = [0];   // no extra word spacing: big word gaps are out (owner 11/10, rule 8)
  // accepted: the last line 80%+ and every other line 90%+ (they are justified out to the full width; was 68%; word gaps stay under ~2.5x a space, printchecks word-gap-wide); score: the last line's fill, a bonus when every other line is 80%+ too
  const acc = e => { const L = e.pcts, last = L[L.length - 1], inner = Math.min(...L.slice(0, -1)); return last >= .8 && inner >= .8 && (e.gap || 1) <= 2.5 ? last + (inner >= .93 ? .3 : inner * .3) : 0; };   // inner lines 90%+: justifying them opens only small gaps (owner 11/10, rule 8)
  const words = t => new Set((String(t).toLowerCase().match(/[a-z]{5,}/g) || []).map(w => w.replace(/s$/, '')));
  const sents = t => (String(t).match(/[^.!?]+[.!?]+["”’)]*|[^.!?]+$/g) || []).map(x => x.trim()).filter(Boolean);
  const CTX = document.createElement('canvas').getContext('2d');
  window.CapFit = {run(els, refWidth, opts){
    // two passes: a caption that grows can move its column's width, so the second pass settles every caption against the final layout
    els = [...els]; const T0 = performance.now(), late = () => performance.now() - T0 > 9000;   // a time budget: the render waits 30 s for the page
    for(const pass of [1, 2]) for(const el of els){
      if(pass === 2 && el.dataset.capfit === 'none' && el.dataset.capw == el.clientWidth) continue;
      if(pass === 2 && el.dataset.capfit && el.dataset.capfit !== 'none'){ const L = lineStats(el), W = refWidth ? refWidth(el) : el.clientWidth, e = {pcts: L.map(x => (x.r - x.l) / W)}; if(L.length > 1 && acc(e)) continue; }
      if(el.dataset.caporig === undefined){ el.dataset.caporig = el.innerHTML; el.dataset.capst = JSON.stringify([el.style.maxWidth, el.style.fontSize, el.style.letterSpacing, el.style.textAlign]); }
      else { const st = JSON.parse(el.dataset.capst); el.innerHTML = el.dataset.caporig; [el.style.maxWidth, el.style.fontSize, el.style.letterSpacing, el.style.textAlign] = st; el.style.wordSpacing = ''; }
      const ref = () => (refWidth ? refWidth(el) : el.clientWidth);
      const keep = {mw: el.style.maxWidth, fs: el.style.fontSize, ls: el.style.letterSpacing, ta: el.style.textAlign, html: el.innerHTML};
      el.style.maxWidth = ''; if(!el.clientWidth) continue;
      const fs0 = parseFloat(getComputedStyle(el).fontSize); el.style.textAlign = 'left';
      // gap: the widest word gap once a line above the last is justified out to the width, in normal spaces (owner 11/10 rule 8: no big gaps)
      // measured like printchecks word-gap-wide: a normal space from the font itself; a gap only counts as wide when it is both 2.5x a space
      // and more than .42 em over it (the check fails past 2.6x and .45 em)
      const ev = () => { const L = lineStats(el), W = ref(), cs = getComputedStyle(el), fs = parseFloat(cs.fontSize);
        CTX.font = `${cs.fontStyle} ${cs.fontWeight} ${fs}px ${cs.fontFamily}`; const sp = CTX.measureText(' ').width + (parseFloat(cs.letterSpacing) || 0);
        const gap = Math.max(1, ...L.slice(0, -1).map(x => { if(x.n < 2) return 9; const g = sp + (el.getBoundingClientRect().left + W - x.r) / (x.n - 1); return (g / sp > 2.5 && g - sp > .42 * fs) ? g / sp : Math.min(g / sp, 2.4); }));
        return {n: L.length, pcts: L.map(x => (x.r - x.l) / W), gap, over: el.scrollHeight > el.clientHeight + 1}; };
      const base = ev(); if(base.n < 2){ el.style.maxWidth = keep.mw; el.style.textAlign = keep.ta; continue; }
      const search = () => { let best = null;
        outer: for(const wd of WORD) for(const t of TRACK) for(const s of SIZES){
          if(late() || (best && best.mn >= 1.18)) break outer;
          el.style.fontSize = (fs0 * s) + 'px'; el.style.letterSpacing = t ? t + 'em' : ''; el.style.wordSpacing = wd ? wd + 'em' : '';
          const e = ev(); if(e.n !== base.n || e.over) continue;
          const mn = acc(e); if(!mn) continue;
          const score = mn * 100 - (s - 1) * 40 - t * 2000 - wd * 300;
          if(!best || score > best.score) best = {score, s, t, wd, mn};
        } return best; };
      let best = search(), via = 'size';
      if(!best && el.dataset.x && !late()){
        // whole sentences, same line count
        let extra = []; try { extra = JSON.parse(el.dataset.x); } catch(e) {}
        let must = []; try { must = JSON.parse(el.dataset.keep || '[]'); } catch(e) {}
        const TN = el.dataset.lines ? [base.n] : [base.n, base.n + 1, base.n + 2];   // a free caption (no fixed box) may take a line or two more true detail
        const orig = sents(el.textContent), pool = orig.concat(extra.filter(x => !orig.includes(x))).slice(0, 11);
        el.style.fontSize = ''; el.style.letterSpacing = ''; el.style.wordSpacing = '';
        el.textContent = pool.join(' ');
        const A = lineStats(el), allLen = pool.join(' ').length, lastW = A.length ? (A[A.length-1].r - A[A.length-1].l) / el.clientWidth : 1;
        // the first sentence stays, unless the caption is one long sentence
        const ow = words(orig.join(' ')); const cpl = allLen / Math.max(.5, A.length - 1 + lastW), cand = [], k = pool.length;
        for(let m = 1; m < (1 << k); m += (orig.length > 1 ? 2 : 1)){ const pick = []; for(let i = 0; i < k; i++) if(m >> i & 1) pick.push(pool[i]);
          const len = pick.join(' ').length / cpl, okN = TN.find(tn => len >= tn - 1 + .8 && len <= tn - 1 + 1.02); if(!okN) continue;
          if(pick.join(' ').length < orig.join(' ').length) continue;   // never shorter than the caption it replaces (owner 11/10/2026)
          if(must.some(t => !pick.includes(t))) continue;   // a sentence the piece must show (data-keep) always stays (owner 11/13: never lose a fact)
          cand.push({tn: okN, pick, kept: pick.filter(p => orig.includes(p)).length, len, cover: [...ow].filter(w => words(pick.join(' ')).has(w)).length / Math.max(1, ow.size)}); }
        cand.sort((a, b) => a.tn - b.tn || b.kept - a.kept || b.cover - a.cover || Math.abs(a.len - a.tn + .1) - Math.abs(b.len - b.tn + .1));
        let found = null;
        for(const sc of [1, 1.04, 1.08, 1.12]){ el.style.fontSize = (fs0 * sc) + 'px';
          for(const c of cand.slice(0, 60)){ if(late()) break; el.textContent = c.pick.join(' '); const e = ev(); if(e.n !== c.tn || e.over) continue;
            const mn = acc(e); if(mn && (!found || mn > found.mn + .04)){ found = {pick: c.pick, mn, sc}; if(mn >= 1.15) break; } }
          if(found) break; }
        if(found){ el.textContent = found.pick.join(' '); best = {s: found.sc, t: 0, mn: Math.min(1, found.mn)}; via = 'sentences'; }
        else el.innerHTML = keep.html;
      }
      if(best){ el.style.fontSize = (fs0 * best.s) + 'px'; el.style.letterSpacing = best.t ? best.t + 'em' : ''; el.style.wordSpacing = best.wd ? best.wd + 'em' : ''; el.style.textAlign = 'justify'; el.dataset.fixed = '1'; el.dataset.capfit = via + '/' + best.s + '/' + best.t + '/' + Math.round(best.mn * 100); }
      else { el.style.maxWidth = keep.mw; el.style.fontSize = keep.fs; el.style.letterSpacing = keep.ls; el.style.wordSpacing = ''; el.style.textAlign = keep.ta; el.dataset.capfit = 'none'; if(window.AT && AT.balance) AT.balance(el); }   // no fill: set ragged with a balanced last line (never wide gaps)
      el.dataset.capw = el.clientWidth;
    }
    if(opts && opts.sameJob) CapFit.sameJob(els, refWidth);
    CapFit.noWide(els);
  },
  // owner 12/1/2026 (same job, same type): captions doing the same job on a page (slots that differ only by their number) share one
  // size. Every size from the group's smallest to its largest is tried on all of them (same text, same line count, nothing overflows);
  // the size that fills the most of them wins. A caption that size can't fill is set ragged (the fill checks then say so).
  sameJob(els, refWidth){
    const groups = {};
    for(const el of els){ if(!el.clientWidth || !el.dataset.slot) continue;
      const k = el.dataset.slot.replace(/\d+/g, '#'); (groups[k] = groups[k] || []).push(el); }
    for(const k in groups){ const g = groups[k]; if(g.length < 2) continue;
      const fs = g.map(el => parseFloat(getComputedStyle(el).fontSize)); if(Math.max(...fs) - Math.min(...fs) < .2) continue;
      const st = g.map(el => { let extra = [], must = []; try { extra = JSON.parse(el.dataset.x || '[]'); } catch(e) {} try { must = JSON.parse(el.dataset.keep || '[]'); } catch(e) {}
        const text = el.textContent.trim(), orig = sents(text), first = (el.dataset.caporig !== undefined ? (d => { d.innerHTML = el.dataset.caporig; return d.textContent.trim(); })(document.createElement('div')) : text);
        return {fs: el.style.fontSize, ta: el.style.textAlign, ls: el.style.letterSpacing, n: lineStats(el).length, text, minLen: first.length, must,
          pool: orig.concat(extra.filter(x => !orig.includes(x))).slice(0, 10)}; });
      const W = el => refWidth ? refWidth(el) : el.clientWidth;
      // (a hair of tracking, as the fit above allows, may move a line break; the best tracking is kept with the text)
      const evText = (el, i, t) => { el.textContent = t; let bv = -1, bls = '';
        for(const tr of [0, .005, -.005, .01, -.01, .015, -.015, .02, .025]){ el.style.letterSpacing = tr ? tr + 'em' : ''; const L = lineStats(el);
          const v = (L.length !== st[i].n || el.scrollHeight > el.clientHeight + 1) ? -1 : acc({pcts: L.map(x => (x.r - x.l) / W(el))}) - Math.abs(tr)*4;
          if(v > bv){ bv = v; bls = el.style.letterSpacing; } if(bv > 1) break; }
        el.style.letterSpacing = bls; el.__ls = bls; return bv; };
      // the best text for this caption at this size: its own, else whole true sentences (first kept, never shorter, kept facts stay)
      const fillAt = (el, i, px) => { el.style.fontSize = px + 'px'; el.style.letterSpacing = ''; el.style.textAlign = 'left';
        const S = st[i]; let best = {v: evText(el, i, S.text), t: S.text, ls: el.__ls}; if(best.v > 0) return best;
        const P = S.pool, n = P.length; if(n < 2) return best;
        el.textContent = S.text; const L = lineStats(el), lw = L.length ? (L[L.length - 1].r - L[L.length - 1].l) / W(el) : 1, cpl = S.text.length / Math.max(.5, L.length - 1 + lw);
        const cand = [];
        for(let m = 1; m < (1 << n); m += 2){ const pick = []; for(let q = 0; q < n; q++) if(m >> q & 1) pick.push(P[q]); const t = pick.join(' ');
          if(t.length < S.minLen || S.must.some(x => !pick.includes(x))) continue; const len = t.length / cpl; if(len < S.n - 1 + .7 || len > S.n - 1 + 1.1) continue; cand.push({t, d: Math.abs(len - S.n + .05)}); }
        cand.sort((a, b) => a.d - b.d);
        for(const c of cand.slice(0, 30)){ const v = evText(el, i, c.t); if(v > best.v){ best = {v, t: c.t, ls: el.__ls}; if(v >= 1.15) break; } }
        return best; };
      let pick = null;
      const lo = Math.max(8*96/72, Math.min(...fs)*.98), hi = Math.max(...fs)*1.02, step = Math.max(.05, (hi - lo)/14);
      for(let px = lo; px <= hi + .01; px += step){
        const r = g.map((el, i) => fillAt(el, i, px)); if(r.some(x => x.v < 0)) continue;
        const v = r.filter(x => x.v > 0).length*1000 + r.reduce((a, x) => a + x.v, 0); if(!pick || v > pick.v) pick = {v, px, r}; }
      if(!pick){ g.forEach((el, i) => { el.textContent = st[i].text; el.style.fontSize = st[i].fs; el.style.textAlign = st[i].ta; el.style.letterSpacing = st[i].ls; }); continue; }
      g.forEach((el, i) => { el.textContent = pick.r[i].t; el.style.fontSize = pick.px + 'px'; el.style.letterSpacing = pick.r[i].v > 0 ? (pick.r[i].ls || '') : ''; el.style.textAlign = pick.r[i].v > 0 ? 'justify' : 'left'; el.dataset.samejob = pick.px.toFixed(2); });
    }
  },
  // owner 11/12: never spread words. The last step: a justified caption whose lines would open a word gap past about 1.7x a normal space
  // (the line's slack over its word gaps, plus a normal space of its own type) is set ragged. The fill rules above measure lines ragged,
  // so they still hold.
  noWide(els, maxX){
    maxX = maxX || 1.7;   // 2x reads wide at caption size; 1.7 keeps every justified gap visibly even
    for(const el of els){
      if(!el.clientWidth) continue;
      const cs = getComputedStyle(el); if(!/justify/.test(cs.textAlign)) continue;
      const ta = el.style.textAlign; el.style.textAlign = 'left'; const L = lineStats(el); el.style.textAlign = ta;
      if(L.length < 2) continue;
      CTX.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const sp = CTX.measureText(' ').width + (parseFloat(cs.wordSpacing) || 0) + (parseFloat(cs.letterSpacing) || 0);
      const R = el.getBoundingClientRect().right - (parseFloat(cs.paddingRight) || 0);
      if(sp > .5 && L.slice(0, -1).some(x => x.n > 1 && (R - x.r) / (x.n - 1) + sp > maxX * sp)){ el.style.textAlign = 'left'; el.style.textAlignLast = ''; el.dataset.ragged = '1'; }
    }
  }};
})();

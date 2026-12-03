// SameJob: three rules from the owner's 12/1/2026 review (design calls 1, 2 and 4, p20/p31/p32; every piece of every design).
// Part of the renderer's copy checks (renderer fact_repeats hook); every hit is fail-level.
//   same-job-size-mixed  text doing the same job on a page (the captions of a row or page, a box's bullets, one kind of write-up:
//                        slots that differ only by their number, "back.story0.a" / "back.story1.a") set in more than one font, size
//                        or line spacing (the fit step blew a short one up)
//   label-partial-row    photos side by side in a row where some carry a label and some don't (labels are all or nothing)
//   caption-uncentered   a caption between a photo and the next photo below it that is not centered top to bottom in that gap
// New standards apply forward only: approved pieces that trip these are reported, not reworked.
(function(){
  const PX = 96/72;
  const vis = el => { const r = el.getBoundingClientRect(), s = getComputedStyle(el); return r.width > 1 && r.height > 1 && s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > .02; };
  const leaf = el => !el.querySelector('[data-slot]');
  const words = t => String(t || '').trim().split(/\s+/).filter(Boolean);
  const NOT_PROSE = /title|head|\.h$|\.h\.|name|status|address|place|phone|email|web|fact|stat|label|lbl|kicker|floor|\.n$|\.d$|\.v$|dims|size|logo|agent|broker|fine|disc|legal|footer|cta|eyebrow|tag|lede|date|time|price|qr|plan|room\d*$|r\d+$|tile|num/i;
  const pageOf = el => el.closest('.page, [data-page], .sheet, .panel') || document.body;
  const lineRects = el => { const r = document.createRange(); r.selectNodeContents(el); return [...r.getClientRects()].filter(q => q.width > .5 && q.height > .5); };
  const textBox = el => { const q = lineRects(el); if(!q.length) return null; return {t: Math.min(...q.map(x => x.top)), b: Math.max(...q.map(x => x.bottom)), l: Math.min(...q.map(x => x.left)), r: Math.max(...q.map(x => x.right))}; };
  // the size most of the element's letters are set in
  const domSize = el => { const by = new Map(), tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for(let n = tw.nextNode(); n; n = tw.nextNode()){ const t = n.textContent.trim(); if(!t || !n.parentElement) continue; const cs = getComputedStyle(n.parentElement), k = cs.fontSize + '|' + cs.fontFamily.split(',')[0];
      by.set(k, (by.get(k) || 0) + t.length); }
    let best = null, m = 0; by.forEach((v, k) => { if(v > m){ m = v; best = k; } }); if(!best) return null;
    const [fs, fam] = best.split('|'); return {fs: parseFloat(fs)/PX, fam: fam.replace(/["']/g, '').trim()}; };

  function sameJob(){
    const out = [], groups = new Map();
    for(const el of document.querySelectorAll('[data-slot]')){
      const slot = el.dataset.slot || ''; if(!leaf(el) || !vis(el) || NOT_PROSE.test(slot) || !/\d/.test(slot)) continue;
      if(words(el.textContent).length < 4) continue;
      const k = slot.replace(/\d+/g, '#'), pg = pageOf(el); let g = groups.get(pg); if(!g) groups.set(pg, g = new Map());
      (g.get(k) || g.set(k, []).get(k)).push(el);
    }
    groups.forEach(g => g.forEach((els, k) => {
      if(els.length < 2) return;
      const m = els.map(el => { const d = domSize(el); if(!d) return null; const cs = getComputedStyle(el); let lh = parseFloat(cs.lineHeight); if(!(lh > 0)) lh = d.fs*1.2*PX; return {el, fs: d.fs, fam: d.fam, lh: lh/PX}; }).filter(Boolean);
      if(m.length < 2) return;
      const fs = m.map(x => x.fs), lh = m.map(x => x.lh), fams = new Set(m.map(x => x.fam));
      const fsBad = Math.max(...fs) - Math.min(...fs) > Math.max(.3, Math.min(...fs)*.04), lhBad = Math.max(...lh) - Math.min(...lh) > Math.max(.5, Math.min(...lh)*.06);
      if(fsBad || lhBad || fams.size > 1) out.push({slot: m.map(x => x.el.dataset.slot).join(' | '), kind: 'same-job-size-mixed', level: 'fail',
        detail: `text doing the same job (${k}) is set ${m.map(x => `${x.fs.toFixed(1)}/${x.lh.toFixed(1)} pt`).join(', ')}${fams.size > 1 ? ' in ' + [...fams].join(', ') : ''}: one font, size and line spacing (owner 12/1/2026)`});
    }));
    return out;
  }

  // the photos on the page: drawn images (and photo boxes that hold one), big enough to be a photo, not a logo or headshot
  const photos = () => [...document.querySelectorAll('img')].filter(i => vis(i) && !/logo|headshot|brand|icon|qr|plan/i.test((i.closest('[data-slot]') || {}).dataset ? ((i.closest('[data-slot]').dataset.slot || '') + ' ' + i.className + ' ' + (i.getAttribute('src') || '')) : (i.className + ' ' + (i.getAttribute('src') || ''))))
    .map(i => { const box = i.closest('.ph, [data-slot-photo]') || i.parentElement, r = (box && box.getBoundingClientRect().width > 1 ? box : i).getBoundingClientRect(); return {el: i, l: r.left, r: r.right, t: r.top, b: r.bottom, w: r.width, h: r.height, pg: pageOf(i)}; })
    .filter(p => p.w > 50 && p.h > 40)
    .filter((p, i, a) => a.findIndex(q => Math.abs(q.l - p.l) < 2 && Math.abs(q.t - p.t) < 2 && Math.abs(q.w - p.w) < 2) === i);

  function labels(){
    const out = [], P = photos(), labs = [...document.querySelectorAll('[data-slot]')].filter(el => leaf(el) && vis(el) && /label|lbl|\.h$|name|tag|lead/i.test(el.dataset.slot || '') && el.textContent.trim() && words(el.textContent.replace(/\d+(\.\d+)?['’]?\s*(\d+"?)?\s*x\s*\d+(\.\d+)?['’]?(\s*\d+"?)?/gi, ' ')).length <= 5)   // a room size beside the name is not label words ("Covered garage and patio 14' x 24'")
      .map(el => { const b = textBox(el); return b && {el, ...b}; }).filter(Boolean);
    const used = new Set();
    P.forEach(p => { if(used.has(p)) return;
      const row = P.filter(q => q.pg === p.pg && Math.abs(q.t - p.t) < 4 && Math.abs(q.h - p.h) < Math.max(4, p.h*.08)); if(row.length < 2) return;
      row.forEach(q => used.add(q));
      const has = row.map(q => labs.some(L => (L.l + L.r)/2 > q.l && (L.l + L.r)/2 < q.r && L.t > q.t - 4 && L.t < q.b + 30*PX));
      const n = has.filter(Boolean).length;
      if(n && n < row.length) out.push({slot: row.map(q => (q.el.closest('[data-slot]') || {dataset: {}}).dataset.slot || 'photo').join(' | '), kind: 'label-partial-row', level: 'fail',
        detail: `${n} of the ${row.length} photos in this row carry a label: labels are all or nothing in a row (owner 12/1/2026)`});
    });
    return out;
  }

  function centered(){
    const out = [], P = photos();
    for(const el of document.querySelectorAll('[data-slot]')){
      const slot = el.dataset.slot || ''; if(!leaf(el) || !vis(el) || NOT_PROSE.test(slot) || words(el.textContent).length < 4) continue;
      const tb = textBox(el); if(!tb) continue; const w = tb.r - tb.l, pg = pageOf(el);
      const ov = p => Math.min(p.r, tb.r) - Math.max(p.l, tb.l) > .6*w;
      const above = P.filter(p => p.pg === pg && ov(p) && p.b <= tb.t + 2).sort((a, b) => b.b - a.b)[0], below = P.filter(p => p.pg === pg && ov(p) && p.t >= tb.b - 2).sort((a, b) => a.t - b.t)[0];
      if(!above || !below || below.t - above.b > 220*PX) continue;
      // the caption's label rides with it: any short text between the photo above and the caption
      let top = tb.t;
      for(const L of document.querySelectorAll('[data-slot]')){ if(L === el || !leaf(L) || !vis(L) || !L.textContent.trim()) continue; const b = textBox(L); if(b && b.t >= above.b - 1 && b.b <= tb.t + 1 && Math.min(b.r, tb.r) - Math.max(b.l, tb.l) > 0) top = Math.min(top, b.t); }
      const gA = top - above.b, gB = below.t - tb.b, big = Math.max(gA, gB);
      if(big > 10*PX && Math.abs(gA - gB) > Math.max(6*PX, .35*big)) out.push({slot, kind: 'caption-uncentered', level: 'fail',
        detail: `the caption sits ${Math.round(gA/PX)} pt under its photo and ${Math.round(gB/PX)} pt over the next photo: centered between them, filling the gap (owner 12/1/2026)`});
    }
    return out;
  }

  const check = () => [].concat(sameJob(), labels(), centered());
  window.SameJob = {check, sameJob, labels, centered};
})();

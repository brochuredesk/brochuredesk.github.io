/* Never a photo twice (owner 11/30/2026, design call #4): when a listing has fewer usable photos than a fold-over has photo
   boxes, the copy names some photos twice. The first box keeps the photo; every later box that would show the same photo
   (same id or same file) gets one of these instead, drawn in the set's own colors and type:
   - a box with its caption under (or beside) it becomes one ROOM WRITE-UP box over both: the room's name and size, then its
     caption copy and the caption's spare facts, set as large as fills the box (justified); room sizes from the listing fill
     any room left at the foot
   - a box with no caption of its own takes, in turn, the listing's own floor plan (as given, background clear, never redrawn),
     the listing's room sizes, or the house's facts
   With enough photos nothing changes: no photo repeats, so no box is touched.

   Use (per set): PF.install(NS, {look}) once, after NS.photo and NS.cap exist; PF.start(NS) before the panels are drawn;
   html = PF.resolve(NS, D, html) on each panel's html; after the pages are in the DOM, PF.fit(document); add PF.check(document)
   to the piece's checks. NS.photo(D, id, x, y, w, h, ...) and NS.cap(c, slot, x, y, w, ...) keep their own signatures.
   look: {bg, ink, sub, rule, head, body, kick, pad, headCase, headTrack, headWeight, planBg} (CSS values; set defaults below). */
(function(){
  if(window.PF) return;
  const PF = {};
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const txt = x => Array.isArray(x) ? x.join(' ') : (x == null ? '' : String(x));
  const LOOK = {bg: 'var(--ink)', ink: 'var(--paper)', sub: 'currentColor', rule: 'currentColor', head: 'var(--font-display)', body: 'var(--font-body)',
    kick: 'var(--font-display)', pad: 12, headCase: 'none', headTrack: 0, headWeight: 800, kickWeight: 700, planBg: 'transparent', ruleW: .6};

  PF.install = (NS, opts) => {
    if(NS._pfInstalled) return; NS._pfInstalled = true;
    NS._pfLook = Object.assign({}, LOOK, (opts || {}).look || {}); NS._pfMode = (opts || {}).mode || 'after';
    const photo = NS.photo, cap = NS.cap;
    NS.photo = function(D, id, x, y, w, h){
      const S = NS._pf;
      if(!S || !id) return photo.apply(this, arguments);
      const src = NS.src ? NS.src(D, id) : ((D.photos || {})[id] || {}).src;
      if(S.ids.has(id) || (src && S.srcs.has(src))){
        const n = S.fills.length; S.fills.push({n, id, x, y, w, h, cap: null, orig: photo.apply(this, arguments)}); S.pending = n;
        return `<!--PF${n}-->`;
      }
      S.ids.add(id); if(src) S.srcs.add(src); S.pending = null;
      return photo.apply(this, arguments);
    };
    NS.cap = function(c, slot, x, y, w, lines, kind){
      const S = NS._pf;
      if(S && S.pending != null && c){
        const f = S.fills[S.pending]; S.pending = null;
        // the caption belongs to the box when it sits right under it (same column) or right beside it (same row)
        const html = cap.apply(this, arguments), tmp = document.createElement('div'); tmp.innerHTML = html;
        const el = tmp.firstElementChild, st = el ? el.style : {}, ch = parseFloat(st.height) || 0;
        const under = Math.abs(x - f.x) < 2 && y >= f.y + f.h - 1 && y - (f.y + f.h) < 24;
        const beside = Math.abs(y - f.y) < 2 && x >= f.x + f.w - 1 && x - (f.x + f.w) < 24;
        if((under || beside) && txt(c.text).trim()){
          const cw = beside ? w : Math.max(w, f.w), uw = beside ? f.w + (x - f.x - f.w) + w : cw, uh = beside ? Math.max(f.h, ch) : f.h + (y - f.y - f.h) + ch, pad = (NS._pfLook || LOOK).pad;
          // room for the copy at 9 pt (the caption size; about 4.5 pt of width a character at 1.4 leading) under a heading: merge; too tight: the caption stays
          const need = (txt(c.text).length + 6)*9*.5*12.6 + (uw - 2*pad)*30;
          f.cap = {c, slot, x, y, w: cw, h: ch, html, wu: need < (uw - 2*pad)*(uh - 2*pad)*.92}; return `<!--PFC${f.n}-->`;
        }
        return html;
      }
      if(S) S.pending = null;
      return cap.apply(this, arguments);
    };
  };
  // which spread a panel name or an element is on
  PF.spreadOf = k => { if(k && k.nodeType){ const pg = k.closest('[data-page]'); k = pg ? pg.dataset.page : ''; }
    return /^(front|cover|back|outside)$/.test(String(k || '')) ? 'outside' : 'inside'; };
  // owner 12/1/2026 (design call #4 review, Q1): a box that would repeat a photo takes the listing's floor plan first, then the room
  // sizes (only where every room fits). mode 'before' (the sets the owner kept as Before): with neither to give, the box shows what
  // it showed before (the photo and its caption). mode 'after' (Negative, Long View's inside): the room write-up, then the house's
  // facts, only as the last resort. opts.mode: 'before' | 'after' | spread => mode
  PF.mode = (NS, spread) => { const m = NS._pfMode || 'after'; return typeof m === 'function' ? m(spread) : m; };
  // a design that draws a repeated photo's caption itself hands its html over, so a Before box can bring it back
  PF.attach = (NS, marker, html) => { const m = /^<!--PF(\d+)-->$/.exec(marker || ''), S = NS._pf; if(!m || !S) return html; S.fills[+m[1]].capHtml = html; return `<!--PFA${m[1]}-->`; };
  PF.start = NS => { NS._pf = {ids: new Set(), srcs: new Set(), fills: [], pending: null, std: 0}; };
  // a design whose caption is not NS.cap hands it over: the repeated photo's box and this caption become one write-up
  PF.claim = (NS, marker, c, slot, x, y, w, h, spread) => {
    const m = /^<!--PF(\d+)-->$/.exec(marker || ''), S = NS._pf; if(!m || !S || !c || !txt(c.text).trim()) return false;
    const f = S.fills[+m[1]], pad = (NS._pfLook || LOOK).pad, uh = y + h - f.y;
    if(PF.mode(NS, spread || 'outside') === 'before'){ f.keep = true; S.pending = null; return false; }   // the design draws its caption; the box keeps its photo
    if((txt(c.text).length + 6)*9*.5*12.6 + (w - 2*pad)*30 >= (w - 2*pad)*(uh - 2*pad)*.92) return false;
    f.cap = {c, slot, x, y, w, h}; S.pending = null; return true;
  };
  // whether a photo is already on the piece (a design can lay out around it instead, e.g. widen the photo beside it)
  PF.seen = (NS, D, id) => { const S = NS._pf; if(!S || !id) return false; const src = NS.src ? NS.src(D, id) : ((D.photos || {})[id] || {}).src; return S.ids.has(id) || !!(src && S.srcs.has(src)); };
  PF.active = NS => !!(NS._pf && NS._pf.fills.length);

  // the listing's rooms with sizes: listing.rooms [{name, size, level}] or the copy's room list [{l, v}]
  PF.rooms = D => {
    const L = D.listing || {}, C = D.copy || {};
    let r = (L.rooms || []).filter(x => x && x.name && x.size).map(x => ({n: x.name, v: String(x.size).replace(/\s*x\s*/i, ' x '), lv: x.level}));
    if(!r.length) r = ((C.front || {}).rooms || []).filter(x => x && x.l && x.v).map(x => ({n: x.l, v: x.v}));
    return r;
  };
  PF.facts = D => {
    const L = D.listing || {}, f = [];
    if(L.beds) f.push([String(L.beds), +L.beds === 1 ? 'Bedroom' : 'Bedrooms']);
    if(window.BD && BD.bathCells && L.baths) BD.bathCells(L).forEach(c => f.push([c[0], c[1]]));
    else if(L.baths) f.push([String(L.baths), +L.halfBaths ? 'Baths' : (+L.baths === 1 ? 'Full bath' : 'Full baths')]);
    if(L.sqft) f.push([Number(L.sqft).toLocaleString('en-US'), 'Square feet']);
    if(L.yearBuilt || L.year) f.push([String(L.yearBuilt || L.year), 'Year built']);
    if(L.stories) f.push([String(L.stories), +L.stories === 1 ? 'Story' : 'Stories']);
    if(L.acres) f.push([String(L.acres), 'Acres']);
    else if(L.lotSqft) f.push([Number(L.lotSqft).toLocaleString('en-US'), 'Lot sq ft']);
    if(L.garage) f.push([String(L.garage), 'Car garage']);
    return f;
  };

  const box = (f, cls, look, inner, slot) => `<div class="pf ${cls}" data-pf="${f.n}" data-pfslot="${esc(slot)}" style="position:absolute;left:${f.x}pt;top:${f.y}pt;width:${f.w}pt;height:${f.h}pt;`
    + `background:${look.bg};color:${look.ink};padding:${look.pad}pt;${look.border ? `border-top:${look.border};` : ''}overflow:hidden;display:flex;flex-direction:column;justify-content:center">${inner}</div>`;
  const kick = (t, look, slot) => `<div class="pf-k" data-slot="${slot}" data-lines="1" style="font:${look.kickWeight} 7.5pt/10pt ${look.kick};letter-spacing:1.4pt;text-transform:uppercase;color:${look.sub};white-space:nowrap;overflow:hidden;flex:none">${esc(t)}</div>`;
  const rule = look => `<div class="pf-r" style="height:${look.ruleW}pt;background:${look.rule};opacity:.55;margin:5pt 0 6pt;flex:none"></div>`;
  const rows = (list, look, slot) => `<div class="pf-tab" style="display:flex;flex-direction:column;flex:1 1 auto;min-height:0">${list.map((r, i) =>
    `<div class="pf-row" style="display:flex;justify-content:space-between;align-items:center;gap:8pt;flex:1 1 0;min-height:0;${i ? `border-top:${look.ruleW}pt solid ${look.rule};` : ''}">`
    + `<span class="pf-rn" data-slot="${slot}.${i}.n" data-lines="1" style="font-family:${look.head};font-weight:${look.headWeight};text-transform:${look.headCase};letter-spacing:${look.headTrack}pt;white-space:nowrap;overflow:hidden;text-overflow:clip">${esc(r[0])}</span>`
    + `<span class="pf-rv" data-slot="${slot}.${i}.v" data-lines="1" style="font-family:${look.body};white-space:nowrap;opacity:.9">${esc(r[1])}</span></div>`).join('')}</div>`;

  // replace the markers in one panel's html with the fills
  // key: the panel's name; the plan, the room sizes and the facts each show once per spread (outside: cover and back; inside: the two inside panels)
  PF.resolve = (NS, D, html, key) => {
    const S = NS._pf; if(!S || !S.fills.length) return html;
    window.__pfData = D;
    const look0 = NS._pfLook || LOOK, sp = PF.spreadOf(key), U = (S.used = S.used || {})[sp] = S.used[sp] || {};
    S.fills.forEach(f => {
      if(!html.includes(`<!--PF${f.n}-->`)) return;
      // a set may give a second look (look.alt) that the fills take in turn, so two fills side by side never read as one block
      const look = look0.alt && (S.k = (S.k || 0) + 1) % 2 === 0 ? Object.assign({}, look0, look0.alt) : look0;
      let out;
      const mode = PF.mode(NS, sp), fc = f.cap && f.cap.html != null ? f.cap : null;
      // the region the fill may take: the box, with its caption when one sits under or beside it
      const u = fc ? (() => { const r = {n: f.n, x: Math.min(f.x, fc.x), y: Math.min(f.y, fc.y)}; r.w = Math.max(f.x + f.w, fc.x + fc.w) - r.x; r.h = Math.max(f.y + f.h, fc.y + fc.h) - r.y; return r; })() : f;
      const has = D.plan && D.plan.levels && D.plan.levels.length, pad0 = look.pad || 12;
      const canPlan = !f.keep && has && NS.plan && Math.min(u.w, u.h) >= 150 && !U.plan && !/data-plan=/.test(html);   // never a second plan on the same panel
      const capRows = Math.floor((u.h - 2*pad0 - 24)/15)*Math.max(1, Math.min(3, Math.floor((u.w - 2*pad0)/150)));   // every room fits: rows 15 pt apart, a column each 150 pt
      const canRooms = !f.keep && !U.rooms && PF.rooms(D).length >= 3 && capRows >= PF.rooms(D).length;
      const restore = () => { if(fc) html = html.replace(`<!--PFC${f.n}-->`, fc.html); if(f.capHtml != null) html = html.replace(`<!--PFA${f.n}-->`, f.capHtml); return f.orig || ''; };
      const drop = () => { html = html.replace(`<!--PFC${f.n}-->`, '').replace(`<!--PFA${f.n}-->`, ''); };
      if(canPlan){
        U.plan = true; drop();
        const pl = NS.plan(D, {x: u.x + 6, y: u.y + 6, w: u.w - 12, h: u.h - 12});
        out = `<div class="pf pf-plan" data-pf="${f.n}" style="position:absolute;left:${u.x}pt;top:${u.y}pt;width:${u.w}pt;height:${u.h}pt;background:${look.planBg}"></div>` + (pl.html || '');
      } else if(canRooms){
        U.rooms = true; drop(); const slot = `fill${f.n}`;
        out = box(u, 'pf-fx pf-rooms pf-sp-' + sp, look, kick('Room sizes', look, slot + '.kicker') + rule(look) + rows(PF.rooms(D).map(r => [r.n, r.v]), look, slot), slot);
      } else if(mode === 'before' || f.keep){
        out = restore();
      } else if(fc && fc.wu){
        const c = fc.c;
        const extra = (c.x || []).map(txt).filter(Boolean), base = txt(c.text);
        const inner = (c.tag ? kick(c.tag, look, fc.slot + '.tag') : '')
          + `<div class="pf-h" data-slot="${fc.slot}.name" data-lines="3" style="font-family:${look.head};font-weight:${look.headWeight};text-transform:${look.headCase};letter-spacing:${look.headTrack}pt;font-size:14pt;line-height:16pt;flex:none;${c.tag ? 'margin-top:3pt;' : ''}">${esc(c.name)}</div>`
          + rule(look)
          + `<div class="pf-t" data-slot="${fc.slot}.text" data-pf-base="${esc(base)}" data-pf-x="${esc(JSON.stringify(extra))}" style="font-family:${look.body};text-align:justify;text-align-last:left;hyphens:auto;-webkit-hyphens:auto;flex:none">${esc(base)}</div>`;
        out = box(u, 'pf-wu', look, inner, fc.slot);
        html = html.replace(`<!--PFC${f.n}-->`, '');
      } else {
        if(fc) html = html.replace(`<!--PFC${f.n}-->`, fc.html);   // a caption too long to merge stays under the box
        if(f.capHtml != null) html = html.replace(`<!--PFA${f.n}-->`, '');
        const slot = `fill${f.n}`; U.facts = true;
        out = box(f, 'pf-fx pf-facts pf-sp-' + sp, look, kick('The house', look, slot + '.kicker') + rule(look) + rows(PF.facts(D), look, slot), slot);
      }
      html = html.replace(`<!--PF${f.n}-->`, out);
    });
    return html;
  };

  const lineFill = el => {
    const r = document.createRange(); r.selectNodeContents(el);
    const rects = [...r.getClientRects()].filter(q => q.width > .5), lh = parseFloat(getComputedStyle(el).lineHeight) || 12, lines = [];
    for(const q of rects){ const l = lines.find(x => Math.abs(x.top - q.top) < lh*.5); if(l){ l.l = Math.min(l.l, q.left); l.r = Math.max(l.r, q.right); } else lines.push({top: q.top, l: q.left, r: q.right}); }
    lines.sort((a, b) => a.top - b.top); const last = lines[lines.length - 1];
    return [lines.length, last ? (last.r - last.l)/el.getBoundingClientRect().width : 0];
  };
  const PX = 96/72;
  const ctx = document.createElement('canvas').getContext('2d');
  // the widest word gap on any line but the last, over a normal space (the word-gap check's measure)
  const gapRatio = el => {
    const cs = getComputedStyle(el), fs = parseFloat(cs.fontSize) || 10; ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${fs}px ${cs.fontFamily}`;
    const normal = ctx.measureText(' ').width, by = {}, tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), rg = document.createRange();
    for(let n = tw.nextNode(); n; n = tw.nextNode()){ const s = n.textContent;
      for(let i = 0; i < s.length; i++){ if(s[i] !== ' ') continue; rg.setStart(n, i); rg.setEnd(n, i + 1); const q = rg.getBoundingClientRect(); if(q.width > 0) (by[Math.round(q.top)] = by[Math.round(q.top)] || []).push(q.width); } }
    const ks = Object.keys(by).map(Number).sort((a, b) => a - b).slice(0, -1); let worst = 0; for(const k of ks) worst = Math.max(worst, ...by[k]);
    return worst/normal > 3.3 && worst - normal > fs*.7 ? 9 : worst/normal;
  };
  // size the type in every fill so it fills its box
  PF.fit = root => {
    (root || document).querySelectorAll('.pf-wu').forEach(b => {
      const t = b.querySelector('.pf-t'), h = b.querySelector('.pf-h'), base = t.dataset.pfBase;
      // a spare fact joins only when none of its four-word runs is already said on the piece (no phrase twice)
      const norm = x => String(x).toLowerCase().replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
      const said = () => norm([...document.querySelectorAll('[data-slot]')].filter(e => !b.contains(e) && !e.querySelector('[data-slot]')).map(e => e.textContent).join(' | ') + ' ' + base);
      const grams = x => { const w = norm(x).split(' '); return w.length < 4 ? [w.join(' ')] : w.slice(0, -3).map((_, i) => w.slice(i, i + 4).join(' ')); };
      const xs = []; { const all = said(); for(const x of JSON.parse(t.dataset.pfX || '[]')){ if(!grams(x).some(g => all.includes(g)) && !xs.some(y => grams(x).some(g => norm(y).includes(g)))) xs.push(x); } }
      const cs = getComputedStyle(b), H = b.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom), W = b.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const used = () => [...b.children].reduce((a, e) => { const m = getComputedStyle(e); return a + e.getBoundingClientRect().height + parseFloat(m.marginTop) + parseFloat(m.marginBottom); }, 0);
      const setH = s => { h.style.fontSize = s + 'pt'; h.style.lineHeight = (Math.round(s*1.12*4)/4) + 'pt'; };
      // a heading sits on one line, or on full lines (the last 80%+ of the widest), never a word cut
      const hOK = () => { if(h.scrollWidth > h.clientWidth + 1) return false; const [n, last] = lineFill(h); return n < 2 || (n <= 3 && last >= .8); };
      let hBase = Math.max(13, Math.min(18, W/(PX*13)));
      for(let s = hBase; s >= 11; s -= .25){ setH(s); hBase = s; if(hOK()) break; }
      const setT = (k, fs, lk, ls, ins) => { t.style.marginLeft = t.style.marginRight = (ins || 0) + 'pt'; t.textContent = [base].concat(xs.slice(0, k)).filter(Boolean).join(' '); t.style.fontSize = fs + 'pt'; t.style.lineHeight = (Math.round(fs*lk*4)/4) + 'pt'; t.style.letterSpacing = ls ? ls + 'em' : ''; t.style.textAlign = 'justify'; };
      // the copy (plus as many of the caption's spare facts as it takes) at 10 to 12.5 pt: the fullest box wins, then the bigger type
      // line breaks first (a full last line, no wide word gaps; a small inset or tracking step finds them), then the leading that fills best
      let best = null;
      const find = () => {
      search: for(let ins = 0; ins <= 14; ins++) for(const ls of [0, .01, -.01, .02, -.02]) for(let k = 0; k <= xs.length; k++) for(let fs = 14.5; fs >= 9; fs -= .25){
        setT(k, fs, 1.38, ls, ins); if(used() > H + .5) continue;
        const [n, last] = lineFill(t), ok = (n < 2 || last >= .82) && gapRatio(t) < 9;
        if(!ok && (ins || ls)) continue;
        for(const lk of [1.38, 1.45, 1.52, 1.6]){
          setT(k, fs, lk, ls, ins); const u = used(); if(u > H + .5) break;
          const fill = u/H, sc = (ok ? 200 : 0) + (fill >= .93 ? 100 : fill*90) - Math.abs(fs - 11.5)*1.5 - k*.4 - (lk - 1.38)*10 - Math.abs(ls)*100 - ins*.3;
          if(!best || sc > best.sc) best = {sc, k, fs, lk, ls, ins, fill};
        }
        if(best && best.sc >= 295) break search;
      }
      };
      find();
      // a tight box: the heading steps down (to 10.5 pt) and the rule closes up until the copy fits
      if(!best){ const r = b.querySelector('.pf-r'); if(r) r.style.margin = '3pt 0 4pt';
        for(let s = hBase - .5; s >= 10.5 && !best; s -= .5){ setH(s); if(hOK()){ hBase = s; find(); } } }
      if(!best) best = {k: 0, fs: 9, lk: 1.38, ls: 0, fill: 1};
      setT(best.k, best.fs, best.lk, best.ls, best.ins);
      // no line left that the piece hasn't already said: the write-up steps out and the listing's facts or room sizes fill under the name
      const bodyFont = getComputedStyle(t).fontFamily;
      if(!t.textContent.trim()){ t.remove(); best.fs = 11; }
      // room left: the listing's room sizes, or else the house's facts, fill the foot (each once per piece; rows spread to the bottom)
      if(used() < H*.93){
        const D = window.__pfData || {}, sp = PF.spreadOf(b), same = sel => [...document.querySelectorAll(sel)].some(e => PF.spreadOf(e) === sp);
        const haveR = same('.pf-rooms, .pf-foot-rooms'), haveF = same('.pf-facts, .pf-foot-facts');
        const rs = PF.rooms(D), fit0 = Math.floor((H - used() - 12)/(Math.min(best.fs, 10)*1.6*PX)), kind = !haveR && rs.length >= 3 && fit0 >= rs.length ? 'rooms' : !haveF ? 'facts' : !haveR && rs.length >= 3 && fit0 >= 3 ? 'rooms' : null;   // the facts shown already: as many rooms as the foot holds
        const list = kind === 'rooms' ? rs.map(r => [r.n, r.v]) : kind === 'facts' ? PF.facts(D) : [];
        const left = H - used(), fs = Math.min(best.fs, 10), n = Math.min(list.length, Math.floor((left - 12)/(fs*1.6*PX)));
        if(kind && n >= 2){
          const hs = getComputedStyle(h), wrap = document.createElement('div'), rc = 'rgba(127,127,127,.6)';
          wrap.innerHTML = rule({rule: 'currentColor', ruleW: .6}) + rows(list.slice(0, n), {rule: rc, ruleW: .6, head: hs.fontFamily,
            headWeight: hs.fontWeight, headCase: hs.textTransform, headTrack: 0, body: bodyFont}, b.dataset.pfslot + '.' + kind);
          [...wrap.children].forEach(e => b.appendChild(e));
          const tab = b.querySelector('.pf-tab'); tab.classList.add('pf-foot-' + kind); tab.style.fontSize = fs + 'pt';
          for(let f2 = fs; f2 >= 9 && [...tab.children].some(r => r.scrollWidth > r.clientWidth + 1); f2 -= .25) tab.style.fontSize = f2 + 'pt';
        }
      }
      // still room: the room's name grows (the set's display face, up to three lines) until the box is full
      if(used() < H*.93){
        let s = hBase;
        let good = s;
        for(; s <= 64; s += .5){ setH(s); if(used() > H + .5) break; if(hOK()){ good = s; if(used() >= H*.94) break; } }
        setH(good);
      }
      // still a little short: the block sits centered with equal room above and below (the box's own padding grows, at most 24 pt a side)
      if(used() < H*.93){ const extra = Math.min(24*PX, (H - used()/.95)/2), ps = getComputedStyle(b);
        if(extra > 0){ b.style.paddingTop = (parseFloat(ps.paddingTop) + extra) + 'px'; b.style.paddingBottom = (parseFloat(ps.paddingBottom) + extra) + 'px'; b.style.justifyContent = 'center'; } }
    });
    (root || document).querySelectorAll('.pf-fx').forEach(b => {
      const tab = b.querySelector('.pf-tab'); if(!tab) return;
      // a box too short for a list (under three rows): the facts as one strip of figures, each over its label (the box's padding closes up)
      if(tab.clientHeight < 3*15*PX && b.classList.contains('pf-facts')){
        const cells = [...tab.children].map(r => [r.children[0].textContent, r.children[1].textContent]);
        b.style.padding = '6pt 10pt'; b.querySelectorAll('.pf-k, .pf-r').forEach(e => e.remove());
        const W = b.clientWidth - 20*PX, n = Math.max(2, Math.min(cells.length, Math.floor(W/(46*PX)))), hs = getComputedStyle(tab.querySelector('.pf-rn'));
        tab.className = 'pf-tab pf-strip'; tab.removeAttribute('style');
        Object.assign(tab.style, {display: 'grid', gridTemplateColumns: `repeat(${n}, 1fr)`, alignItems: 'center', height: '100%', columnGap: '8pt'});
        tab.innerHTML = cells.slice(0, n).map((c, i) => `<div style="text-align:center;min-width:0;${i ? 'border-left:.6pt solid currentColor;' : ''}"><div class="pf-rn" data-slot="${b.dataset.pfslot}.${i}.n" data-lines="1" style="font-family:${hs.fontFamily};font-weight:${hs.fontWeight};font-size:15pt;line-height:17pt;white-space:nowrap">${esc(c[0])}</div>`
          + `<div class="pf-rv" data-slot="${b.dataset.pfslot}.${i}.v" data-lines="1" style="font-size:8pt;line-height:10pt;letter-spacing:.6pt;text-transform:uppercase;white-space:nowrap;opacity:.85">${esc(c[1])}</div></div>`).join('');
        for(let f = 15; f >= 10 && [...tab.querySelectorAll('.pf-rn, .pf-rv')].some(e => e.scrollWidth > e.parentElement.clientWidth + 1); f -= .5) tab.querySelectorAll('.pf-rn').forEach(e => e.style.fontSize = f + 'pt');
        return;
      }
      // rows at least 15 pt apart (9 pt type): a short box takes two or three columns, and the list stops where the box ends
      let rowsEl = [...tab.children]; const Ht = tab.clientHeight, minRow = 15*PX;
      let cols = 1; while(cols < 3 && Math.ceil(rowsEl.length/cols)*minRow > Ht && tab.clientWidth/(cols + 1) > 140*PX) cols++;
      const per = Math.max(1, Math.min(Math.ceil(rowsEl.length/cols), Math.floor(Ht/minRow)));
      rowsEl.slice(per*cols).forEach(r => r.remove()); rowsEl = rowsEl.slice(0, per*cols);
      if(cols > 1){ Object.assign(tab.style, {display: 'grid', gridAutoFlow: 'column', gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${per}, 1fr)`, columnGap: '14pt'});
        rowsEl.forEach((r, i) => { if(i % per === 0) r.style.borderTop = '0'; }); }
      const rh = Ht/per;
      let fs = Math.max(9, Math.min(15, rh*.42/PX));
      const fitW = () => rowsEl.every(r => r.scrollWidth <= r.clientWidth + 1 && [...r.children].every(c => c.scrollWidth <= c.clientWidth + 1));
      for(; fs >= 9; fs -= .25){ tab.style.fontSize = fs + 'pt'; if(fitW()) break; }
    });
  };

  // checks on the fills: nothing spills out, type 9 pt or larger, the write-up fills its box
  PF.check = root => {
    const out = [];
    (root || document).querySelectorAll('.pf').forEach(b => {
      if(b.classList.contains('pf-plan')) return;
      const cs = getComputedStyle(b), H = b.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      const used = [...b.children].reduce((a, e) => { const m = getComputedStyle(e); return a + e.getBoundingClientRect().height + parseFloat(m.marginTop) + parseFloat(m.marginBottom); }, 0);
      const slot = b.dataset.pfslot || 'fill';
      if(used > H + 1.5) out.push({slot, kind: 'fill-overflow', detail: `${Math.round(used*.75)} pt of ${Math.round(H*.75)} pt`});
      if(b.classList.contains('pf-wu') && used < H*.8 && !b.querySelector('.pf-tab')) out.push({slot, kind: 'fill-underfull', detail: `write-up fills ${Math.round(used/H*100)}% of its box`});
      b.querySelectorAll('.pf-row').forEach(r => { if(r.scrollWidth > r.clientWidth + 1 || [...r.children].some(c => c.scrollWidth > c.clientWidth + 1)) out.push({slot, kind: 'fill-overflow', detail: 'row too wide'}); });
      b.querySelectorAll('.pf-t, .pf-row, .pf-h').forEach(e => { const s = parseFloat(getComputedStyle(e).fontSize)*.75; if(s < 8.95) out.push({slot, kind: 'type-too-small', size: +s.toFixed(1)}); });
    });
    return out;
  };
  window.PF = PF;
})();

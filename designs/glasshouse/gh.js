/* Glasshouse engine (new 12/5/2026). The whole page is photograph; every word sits on frosted glass.

   What this file does:
     tiles    GH.tile: a listing photo in a box (object-fit cover), steered so the whole house stays in view (photo.box) and so a
              photo's focus stays in view (focusX / focusY). GH.mirror: the photo's own mirror image past one of the tile's edges.
              Nothing sharp is drawn there; it is what the glass over that part of the page shows (the "reflection").
     glass    GH.glass / GH.chip: an element of class "glass". GH.glaze() bakes a canvas into each one: the photos (and reflections)
              behind it are drawn at their printed position, blurred, saturated a little, then lifted with white (light glass, dark
              ink) or deepened with ink (smoked glass, white type), with a soft sheen and a fine light edge. It is a real bitmap in
              the page, so the PNG and the print PDF carry it (a CSS backdrop-filter is dropped by the PDF: out/new5/glasshouse/proof).
              The tint adapts: data-tone="auto" reads the photo's tone grid (photo.tone, a small grid of lightness made when the
              listing photos come in: templates/glasshouse/glasstone.py) under the pane, picks light or smoked glass and raises the
              tint until the type holds 5.5:1 against the darkest (or lightest) spot behind it. With no grid the pane takes the
              tint that holds over any photo.
     text     GH.tx: a write-up or caption box with a pool of whole lines (data-pool); GH.fill() sets the lines that fill the box's
              line count with every line full, then justifies. GH.fit: a heading or address at the largest size that fits its box.
     checks   GH.check: the piece's own print checks (overflow, type size, photo resolution, empty slots, prices), plus
              house-cropped, glass-over-house (a pane on a house the piece is there to show) and glass-contrast.
   Lengths are pt on print pieces; socials and the email pass unit 'px'. */
(function(){
  const GH = window.GH = {};
  const PX = 96/72;
  const esc = GH.esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  GH.data = () => JSON.parse(document.getElementById('brochure-data').textContent || '{}');
  GH.U = 'pt'; GH.K = 1;   // socials are drawn in image px at K = 0.5 (the renderer shoots them at 2x)
  const u = GH.u = v => (+(v*GH.K).toFixed(2)) + GH.U;
  const toPx = v => GH.U === 'pt' ? v*PX : v*GH.K;   // design units -> CSS px
  GH.box = r => `left:${u(r[0])};top:${u(r[1])};width:${u(r[2])};height:${u(r[3])};`;
  const rad = r => r == null ? '' : `border-radius:${[].concat(r).map(u).join(' ')};`;
  const attr = o => Object.entries(o || {}).map(([k, v]) => v == null || v === false ? '' : ` ${k}="${esc(v)}"`).join('');

  // ---------- setup ----------
  GH.setup = async function(D){
    const b = D.brand || {}, c = b.colors || {};
    document.documentElement.style.setProperty('--gh-accent', c.accent || b.accent || '#4a2c4f');
    await Promise.all(['300', '400', '500', '600', '700'].map(w => document.fonts.load(`${w} 10pt "Figtree"`)).concat(['500', '600'].map(w => document.fonts.load(`${w} 10pt "Cormorant Garamond"`))));
  };
  GH.place = L => [L.city, [L.state, L.zip].filter(Boolean).join(' ')].filter(Boolean).join(', ');
  const num = v => Number(v).toLocaleString('en-US');
  GH.facts = L => { const s = [];
    if(L.beds) s.push(`${num(L.beds)} ${L.beds == 1 ? 'Bedroom' : 'Bedrooms'}`);
    if(L.baths) s.push(`${L.baths} ${L.baths == 1 ? 'Bath' : 'Baths'}`);
    if(L.sqft) s.push(`${num(L.sqft)} Square Feet`);
    if(L.yearBuilt) s.push(`Built ${L.yearBuilt}`);
    return s; };

  // ---------- markup ----------
  // a photo tile. o: slot (name), hero (the piece shows the house here: no glass over the house), r (corner radius: a small sharp photo on glass)
  GH.tile = (D, id, rect, o) => { o = o || {}; const p = (D.photos || {})[id] || {};
    return `<div class="ph${o.r != null ? ' inset' : ''}${o.cls ? ' ' + o.cls : ''}" data-photo="${esc(id || '')}" data-slot-photo="${esc(o.slot || id || '')}"${o.hero ? ' data-hero="1"' : ''}${o.safe ? ` data-safe="${o.safe.join(',')}"` : ''}${o.fx != null ? ` data-fx="${o.fx}"` : ''}${o.fy != null ? ` data-fy="${o.fy}"` : ''}${o.clear ? ` data-clear="${o.clear.join(',')}"` : ''} style="${GH.box(rect)}${rad(o.r)}${o.style || ''}">${id && p.src ? `<img src="${esc(p.src)}" alt="">` : ''}</div>`; };
  // the tile's mirror image past its bottom / top / left / right edge (what the glass there shows)
  GH.mirror = (slot, side) => `<i class="vph" data-of="${esc(slot)}" data-side="${side}"></i>`;
  // glass. o: level 0 sheet, 1 pane, 2 raised pane, 3 chip; tone auto | light | dark; r radius (one or four); cls; slot attributes in o.a
  GH.glass = (rect, o, inner) => { o = o || {};
    return `<div class="glass${o.cls ? ' ' + o.cls : ''}" data-level="${o.level == null ? 1 : o.level}" data-tone="${o.tone || 'auto'}"${attr(o.a)} style="${GH.box(rect)}${rad(o.r)}${o.style || ''}">${o.under || ''}${inner ? (o.raw ? inner : `<div class="org" style="left:${u(-rect[0])};top:${u(-rect[1])}">${inner}</div>`) : ''}</div>`; };
  // a pill chip. o: fs (type size), h (height), pad, dot (the status light), slot, abs [x, y], tone, style
  GH.chip = (text, o) => { o = o || {}; const fs = o.fs || 9, h = o.h || fs*2.3, pad = o.pad == null ? h*0.52 : o.pad;
    return `<span class="glass chip${o.abs || o.right ? ' abs' : ''}${o.cls ? ' ' + o.cls : ''}" data-level="3" data-tone="${o.tone || 'auto'}" style="${o.abs ? `left:${u(o.abs[0])};top:${u(o.abs[1])};` : ''}${o.right ? `right:${u(o.right[0])};top:${u(o.right[1])};` : ''}height:${u(h)};padding:0 ${u(pad)};font-size:${u(fs)};line-height:${u(h)};${o.style || ''}">${o.dot ? `<span class="dot" style="width:${u(fs*0.62)};height:${u(fs*0.62)};margin-right:${u(fs*0.55)}"></span>` : ''}<span${o.slot ? ` data-slot="${esc(o.slot)}" data-fixed="1"` : ''}${o.role ? ` data-role="${o.role}"` : ''}>${text}</span></span>`; };
  // a block of chips that fills its box: every row runs the full width, rows spread top to bottom
  GH.chips = (rect, items, o) => { o = o || {}; const gap = o.gap == null ? 6 : o.gap;
    return `<div class="chips" style="${GH.box(rect)}gap:${u(gap)};${o.style || ''}">${items.map((t, i) => GH.chip(esc(t), Object.assign({}, o, {abs: null, right: null, slot: o.slot ? o.slot + (i + 1) : null, style: ''}))).join('')}</div>`; };
  // a write-up box: whole lines from the pool fill `lines` lines at fs / lh. o: slot, lines, fs, lh, weight, cls, group (boxes sharing one pool)
  GH.tx = (rect, pool, o) => { o = o || {}; const lh = o.lh || 15, fs = o.fs || 10.5, n = o.lines || Math.max(1, Math.floor((rect[3] + 0.5)/lh));
    const top = rect[1] + (rect[3] - n*lh)/2;   // the block is centered top to bottom in the room it was given
    return `<div class="tx t-body${o.cls ? ' ' + o.cls : ''}" data-slot="${esc(o.slot)}" data-fixed="1" data-lines="${n}" data-pool='${esc(JSON.stringify([].concat(pool || []))).replace(/'/g, '&#39;')}'${o.group ? ` data-group="${esc(o.group)}"` : ''} style="left:${u(rect[0])};top:${u(top)};width:${u(rect[2])};height:${u(n*lh)};font-size:${u(fs)};line-height:${u(lh)};${o.weight ? 'font-weight:' + o.weight + ';' : ''}${o.style || ''}"></div>`; };
  // one line or a heading at the largest size that fits its box. o: slot, fs (largest), min, cls, lh (ratio), lines, align, valign
  GH.fitbox = (rect, text, o) => { o = o || {};
    return `<div class="abs" style="${GH.box(rect)}display:flex;align-items:${o.valign || 'center'};justify-content:${o.align === 'center' ? 'center' : o.align === 'right' ? 'flex-end' : 'flex-start'};${o.boxStyle || ''}"><div class="${o.cls || 't-air'}" data-slot="${esc(o.slot)}" data-fixed="1" data-fit="${o.min || 8}" data-fs="${o.fs}" data-maxlines="${o.lines || 1}" style="font-size:${u(o.fs)};line-height:${o.lh || 1.12};max-width:100%;${o.lines > 1 ? 'white-space:normal;' : 'white-space:nowrap;'}text-align:${o.align || 'left'};${o.style || ''}">${text}</div></div>`; };

  // ---------- photos: crop steering ----------
  const visShare = (W, H, tw, th) => { const ia = W/H, ta = tw/th; return ia > ta ? {w: ta/ia, h: 1} : {w: 1, h: ia/ta}; };
  GH.focus = function(D){
    const issues = [];
    document.querySelectorAll('.ph[data-photo]').forEach(el => {
      const p = (D.photos || {})[el.dataset.photo], img = el.querySelector('img'); if(!p || !img) return;
      const W = p.w || img.naturalWidth, H = p.h || img.naturalHeight; if(!W || !H) return;
      if(el.classList.contains('bleedfill')){ img.style.objectPosition = '100% 50%'; return; }   // the mirrored last points of the photo beside it, in the bleed
      const tw = el.clientWidth, th = el.clientHeight, vis = visShare(W, H, tw, th);
      let fx = (el.dataset.fx != null ? +el.dataset.fx : p.focusX != null ? p.focusX : 50)/100, fy = (el.dataset.fy != null ? +el.dataset.fy : p.focusY != null ? p.focusY : 50)/100;
      if(p.box){
        // the house (fractions of the photo) stays whole inside the part of the tile that survives the trim
        const [x0, y0, x1, y1] = p.box, sb = el.closest('.sheetbox'), S = sb.getBoundingClientRect(), R = el.getBoundingClientRect();
        const sf = (el.dataset.safe || '0,0,0,0').split(',').map(v => toPx(+v));   // room a sheet of glass takes from the tile's left, top, right, bottom
        const cutL = Math.max(sf[0], S.left - R.left, 0)/R.width, cutR = Math.max(sf[2], R.right - S.right, 0)/R.width, cutT = Math.max(sf[1], S.top - R.top, 0)/R.height, cutB = Math.max(sf[3], R.bottom - S.bottom, 0)/R.height;
        const place = (lo, hi, v, cA, cB, f) => { if(v >= 1) return 0.5; const safeLo = cA*v, safeHi = v - cB*v;   // the window's safe part, in photo fractions from the window's start
          let off = (lo + hi)/2 - (safeLo + safeHi)/2; if(el.dataset.fx != null || el.dataset.fy != null) off = f*(1 - v);
          off = Math.max(hi - safeHi, Math.min(lo - safeLo, off)); off = Math.min(1 - v, Math.max(0, off)); return off/(1 - v); };
        if(vis.w < 1) fx = place(x0, x1, vis.w, cutL, cutR, fx);
        if(vis.h < 1) fy = place(y0, y1, vis.h, cutT, cutB, fy);
        // o.clear [top, bottom]: the glass sheets over the tile's ends. A house the centered crop puts under a sheet (a tall
        // townhouse) is moved into the clear band between them when it fits there; a house that already clears them keeps its crop
        if(el.dataset.clear && vis.h < 1){ const cl = el.dataset.clear.split(',').map(v => toPx(+v)/R.height), offy0 = (1 - vis.h)*fy;
          const under = y0 < offy0 + cl[0]*vis.h - .004 || y1 > offy0 + vis.h - cl[1]*vis.h + .004;
          if(under && (y1 - y0) <= vis.h*(1 - Math.max(cutT, cl[0]) - Math.max(cutB, cl[1]))) fy = place(y0, y1, vis.h, Math.max(cutT, cl[0]), Math.max(cutB, cl[1]), fy); }
        const offx = (1 - vis.w)*fx, offy = (1 - vis.h)*fy, e = .004;
        if(x0 < offx + cutL*vis.w - e || x1 > offx + vis.w - cutR*vis.w + e || y0 < offy + cutT*vis.h - e || y1 > offy + vis.h - cutB*vis.h + e)
          issues.push({slot: el.dataset.slotPhoto, kind: 'house-cropped', level: 'fail', detail: 'the whole house does not fit this photo box inside the trim'});
      }
      if(p.avoid && !el.classList.contains('vph')){   // a corner of the photo that must never show (a mark in the listing photo): [x0, y0, x1, y1]
        const [ax0, ay0, ax1, ay1] = p.avoid, offx = (1 - vis.w)*fx, offy = (1 - vis.h)*fy;
        if(ax0 < offx + vis.w && ax1 > offx && ay0 < offy + vis.h && ay1 > offy) issues.push({slot: el.dataset.slotPhoto, kind: 'photo-mark-shown', level: 'fail', detail: 'this crop shows the part of the photo that carries a mark'});
      }
      img.style.objectPosition = `${(fx*100).toFixed(2)}% ${(fy*100).toFixed(2)}%`;
      el.__fx = fx; el.__fy = fy;
    });
    return issues;
  };
  // the photo's drawn rect in CSS px relative to its sheet (the whole image, before the tile clips it)
  const drawn = (el, S) => { const img = el.querySelector('img'), R = el.getBoundingClientRect(); const W = img.naturalWidth, H = img.naturalHeight;
    const sc = Math.max(R.width/W, R.height/H), w = W*sc, h = H*sc, fx = el.__fx == null ? .5 : el.__fx, fy = el.__fy == null ? .5 : el.__fy;
    return {x: R.left - S.left + (R.width - w)*fx, y: R.top - S.top + (R.height - h)*fy, w, h}; };
  const rel = (R, S) => ({x: R.left - S.left, y: R.top - S.top, w: R.width, h: R.height});
  const hit = (a, b, m) => a.x < b.x + b.w + m && a.x + a.w > b.x - m && a.y < b.y + b.h + m && a.y + a.h > b.y - m;

  // ---------- glass ----------
  const LIFT = {light: [0.56, 0.68, 0.80, 0.72], dark: [0.64, 0.70, 0.78, 0.72]};
  const BLUR = [15, 18, 20, 7];   // pt
  const INK = [16, 20, 26], lin = v => { v /= 255; return v <= .03928 ? v/12.92 : Math.pow((v + .055)/1.055, 2.4); };
  const contrast = (a, b) => (Math.max(a, b) + .05)/(Math.min(a, b) + .05);
  GH.sources = sb => { const S = sb.getBoundingClientRect(), out = [];
    const tiles = [...sb.querySelectorAll('.ph:not(.inset)')].filter(el => { const im = el.querySelector('img'); return im && im.complete && im.naturalWidth; });
    const real = tiles.map(el => ({el, img: el.querySelector('img'), clip: rel(el.getBoundingClientRect(), S), d: drawn(el, S), flip: null}));
    sb.querySelectorAll('.vph').forEach(v => { const t = real.find(t => t.el.dataset.slotPhoto === v.dataset.of); if(!t) return; const c = t.clip, side = v.dataset.side;
      const clip = side === 'bottom' ? {x: c.x, y: c.y + c.h, w: c.w, h: c.h} : side === 'top' ? {x: c.x, y: c.y - c.h, w: c.w, h: c.h} : side === 'right' ? {x: c.x + c.w, y: c.y, w: c.w, h: c.h} : {x: c.x - c.w, y: c.y, w: c.w, h: c.h};
      const flip = side === 'bottom' ? {axis: 'y', at: c.y + c.h} : side === 'top' ? {axis: 'y', at: c.y} : side === 'right' ? {axis: 'x', at: c.x + c.w} : {axis: 'x', at: c.x};
      out.push({el: t.el, img: t.img, clip, d: t.d, flip}); });
    return out.concat(real); };
  // lightness (0..255) of the photos behind a rect: mean, darkest and lightest cell of the tone grid
  const toneUnder = (D, R, srcs) => { let n = 0, sum = 0, mn = 255, mx = 0, known = true;
    for(const s of srcs){ if(!hit(R, s.clip, 0)) continue; const p = (D.photos || {})[s.el.dataset.photo] || {}, g = p.tone;
      const x0 = Math.max(R.x, s.clip.x), x1 = Math.min(R.x + R.w, s.clip.x + s.clip.w), y0 = Math.max(R.y, s.clip.y), y1 = Math.min(R.y + R.h, s.clip.y + s.clip.h);
      if(x1 <= x0 || y1 <= y0) continue; if(!g){ known = false; continue; }
      for(let i = 0; i < 6; i++) for(let k = 0; k < 6; k++){ let x = x0 + (x1 - x0)*(i + .5)/6, y = y0 + (y1 - y0)*(k + .5)/6;
        if(s.flip){ if(s.flip.axis === 'y') y = 2*s.flip.at - y; else x = 2*s.flip.at - x; }
        const uu = (x - s.d.x)/s.d.w, vv = (y - s.d.y)/s.d.h; if(uu < 0 || uu >= 1 || vv < 0 || vv >= 1) continue;
        const v = g.l[Math.min(g.h - 1, Math.floor(vv*g.h))*g.w + Math.min(g.w - 1, Math.floor(uu*g.w))]; const wgt = (x1 - x0)*(y1 - y0);
        sum += v*wgt; n += wgt; mn = Math.min(mn, v); mx = Math.max(mx, v); } }
    return n && known ? {mean: sum/n, min: mn, max: mx, known: true} : {mean: 128, min: 0, max: 255, known: false}; };
  // ---------- the tone grid, in the page (12/6/2026: the order page runs no Python) ----------
  // A photo with no photo.tone (a live order: its photos arrive in the page) gets the same grid templates/glasshouse/glasstone.py
  // makes: Pillow's convert('L') then a BOX resize to 16 x 12, both in Pillow's own integer arithmetic, so the panes pick the same glass
  // and tint as the Python step. The photo is read from its own file (no colour conversion); a photo the page may not read (a file
  // picture in the renderer, a site with no CORS) keeps no grid and its pane takes the tint that holds over any photo, as before.
  const TW = 16, TH = 12, PB = 22, ONE = 2 ** PB;
  const boxK = (inN, outN) => { const scale = inN/outN, fs = Math.max(1, scale), support = .5*fs, out = [];
    for(let i = 0; i < outN; i++){ const c = (i + .5)*scale; let x0 = Math.trunc(c - support + .5), x1 = Math.trunc(c + support + .5); if(x0 < 0) x0 = 0; if(x1 > inN) x1 = inN;
      const w = []; let ww = 0; for(let x = x0; x < x1; x++){ const t = (x - c + .5)/fs, v = (t > -.5 && t <= .5) ? 1 : 0; w.push(v); ww += v; }
      out.push({x0, k: w.map(v => { v = ww ? v/ww : 0; return Math.trunc(v < 0 ? -.5 + v*ONE : .5 + v*ONE); })}); }
    return out; };
  const clip8 = v => v >= ONE*256 ? 255 : v <= 0 ? 0 : Math.floor(v/ONE);
  GH.toneGrid = function(px, W, H){   // px: RGBA bytes of the photo at full size
    const L = new Uint8Array(W*H);
    for(let i = 0, j = 0; i < L.length; i++, j += 4) L[i] = (px[j]*19595 + px[j + 1]*38470 + px[j + 2]*7471 + 0x8000) >>> 16;
    const kx = boxK(W, TW), ky = boxK(H, TH), mid = new Uint8Array(TW*H), l = [];
    for(let y = 0; y < H; y++) for(let i = 0; i < TW; i++){ const c = kx[i]; let s = ONE/2; for(let t = 0; t < c.k.length; t++) s += L[y*W + c.x0 + t]*c.k[t]; mid[y*TW + i] = clip8(s); }
    for(let j = 0; j < TH; j++) for(let i = 0; i < TW; i++){ const c = ky[j]; let s = ONE/2; for(let t = 0; t < c.k.length; t++) s += mid[(c.x0 + t)*TW + i]*c.k[t]; l.push(clip8(s)); }
    return {w: TW, h: TH, l, by: 'gh.js'}; };
  GH.toneOf = async function(src){
    const blob = await (await fetch(src)).blob();
    const bm = await createImageBitmap(blob, {colorSpaceConversion: 'none', premultiplyAlpha: 'none'});
    const cv = document.createElement('canvas'); cv.width = bm.width; cv.height = bm.height;
    const x = cv.getContext('2d', {willReadFrequently: true}); x.drawImage(bm, 0, 0);
    return GH.toneGrid(x.getImageData(0, 0, bm.width, bm.height).data, bm.width, bm.height); };
  GH.tones = async function(D){
    const P = D.photos || {}, used = new Set([...document.querySelectorAll('[data-photo]')].map(el => el.dataset.photo));
    await Promise.all([...used].map(async id => { const p = P[id]; if(!p || p.tone || !p.src) return;
      try { p.tone = await GH.toneOf(p.src); } catch(e) { /* unreadable here: the safe tint */ } })); };

  GH.glaze = function(D){
    document.querySelectorAll('.sheetbox').forEach(sb => {
      const S = sb.getBoundingClientRect(), srcs = GH.sources(sb);
      sb.querySelectorAll('.glass').forEach(g => {
        const R = rel(g.getBoundingClientRect(), S); if(R.w < 2 || R.h < 2) return;
        const level = +g.dataset.level, sig = toPx((+g.dataset.blur || BLUR[level] || 16)*(GH.U === 'px' ? 1.8 : 1)), m = Math.ceil(sig*2.6);
        const t = toneUnder(D, R, srcs);
        let tone = g.dataset.tone; if(tone !== 'light' && tone !== 'dark') tone = t.mean > 196 ? 'dark' : 'light';
        // the tint that holds the type: 5.5:1 against the worst spot behind the pane (the grid is read before the blur, so the real pane is safer still)
        let a = LIFT[tone][level] == null ? LIFT[tone][1] : LIFT[tone][level];
        if(tone === 'light'){ const need = 142; a = Math.max(a, (need - t.min)/(255 - t.min)); if(t.mean < 70) a = Math.max(a, LIFT.light[level] + .06); }
        else { const need = 104; if(t.max > need) a = Math.max(a, (t.max - need)/(t.max - 12)); }
        a = Math.min(.9, a);
        // data-tint: a thin wordless sheet keeps the tint it is given, so the photo reads through it (postcard mail side, fix pass 12/5)
        if(g.dataset.tint && !g.textContent.trim()) a = +g.dataset.tint;
        const worst = tone === 'light' ? t.min*(1 - a) + 255*a : t.max*(1 - a) + 12*a;
        g.dataset.used = tone; g.dataset.alpha = a.toFixed(3); g.dataset.contrast = contrast(lin(worst), tone === 'light' ? lin(INK[0]) : 1).toFixed(2);
        const k = Math.min(1.5, Math.sqrt(3.4e6/((R.w + 2*m)*(R.h + 2*m))));   // canvas px per CSS px: 144 ppi unless the pane is huge
        const off = document.createElement('canvas'); off.width = Math.ceil((R.w + 2*m)*k); off.height = Math.ceil((R.h + 2*m)*k);
        const c = off.getContext('2d'); c.imageSmoothingQuality = 'high'; c.scale(k, k); c.translate(m - R.x, m - R.y);
        for(const s of srcs){ if(!hit(R, s.clip, m)) continue; c.save(); c.beginPath(); c.rect(s.clip.x, s.clip.y, s.clip.w, s.clip.h); c.clip();
          if(s.flip){ if(s.flip.axis === 'y'){ c.translate(0, 2*s.flip.at); c.scale(1, -1); } else { c.translate(2*s.flip.at, 0); c.scale(-1, 1); } }
          c.drawImage(s.img, s.d.x, s.d.y, s.d.w, s.d.h); c.restore(); }
        // past the photos' edges the glass shows their average, never a hole
        const tiny = document.createElement('canvas'); tiny.width = tiny.height = 6; tiny.getContext('2d').drawImage(off, 0, 0, 6, 6);
        c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'destination-over'; for(let i = 0; i < 8; i++) c.drawImage(tiny, 0, 0, off.width, off.height);
        // data-solid: where no photo lies behind a corner at all, the 6 x 6 average is empty there too; fill what is left with the photos' one
        // mean color so the glass never fades to the paper (sign-in sheet and feedback card corners, fix pass 12/5)
        if(g.dataset.solid){ const one = document.createElement('canvas'); one.width = one.height = 1; one.getContext('2d').drawImage(off, 0, 0, 1, 1);
          for(let i = 0; i < 14; i++) c.drawImage(one, 0, 0, off.width, off.height); }   // the canvas holds file photos, so no pixel reads: the 1 px mean, drawn under until opaque
        let cv = g.querySelector(':scope > canvas.gz'); if(!cv){ cv = document.createElement('canvas'); cv.className = 'gz'; g.insertBefore(cv, g.firstChild); }
        cv.width = Math.ceil(R.w*k); cv.height = Math.ceil(R.h*k);
        const x = cv.getContext('2d'); x.filter = `blur(${(sig*k).toFixed(2)}px) saturate(${tone === 'light' ? 1.45 : 1.2})`; x.drawImage(off, -m*k, -m*k); x.filter = 'none';
        x.fillStyle = tone === 'light' ? `rgba(255,255,255,${a})` : `rgba(12,16,22,${a})`; x.fillRect(0, 0, cv.width, cv.height);
        // sheen: a soft light falling from the top edge
        const sh = x.createLinearGradient(0, 0, 0, Math.min(cv.height, toPx(GH.U === 'px' ? 160 : 90)*k)); sh.addColorStop(0, `rgba(255,255,255,${tone === 'light' ? .20 : .10})`); sh.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = sh; x.fillRect(0, 0, cv.width, cv.height);
        // data-noise: a fine grain (plus or minus n levels, the same on every render) so a smooth blur does not band when a renderer squeezes the colors
        if(+g.dataset.noise){ const n = +g.dataset.noise, T = 256, nc = document.createElement('canvas'); nc.width = nc.height = T; const nx = nc.getContext('2d'), id = nx.createImageData(T, T), d = id.data; let sd = 1234567;
          for(let i = 0; i < d.length; i += 4){ sd = (sd*1664525 + 1013904223) >>> 0; const v = (sd >>> 8)/16777216; const w = v > .5 ? 255 : 0; d[i] = d[i + 1] = d[i + 2] = w; d[i + 3] = Math.round(Math.abs(v - .5)*2*n*2.2); }
          nx.putImageData(id, 0, 0); x.fillStyle = x.createPattern(nc, 'repeat'); x.fillRect(0, 0, cv.width, cv.height); }
        // the fine light edge, drawn inside the pane's own corners
        const cs = getComputedStyle(g), rr = ['borderTopLeftRadius', 'borderTopRightRadius', 'borderBottomRightRadius', 'borderBottomLeftRadius'].map(p => Math.min(parseFloat(cs[p]) || 0, R.w/2, R.h/2)*k);
        const lw = toPx((level === 3 ? 1.0 : 1.2)*(GH.U === 'px' ? 1.8 : 1))*k;
        x.lineWidth = lw; x.strokeStyle = tone === 'light' ? 'rgba(255,255,255,.82)' : 'rgba(255,255,255,.40)';
        x.beginPath(); x.roundRect(lw/2, lw/2, cv.width - lw, cv.height - lw, rr.map(r => Math.max(0, r - lw/2))); x.stroke();
      });
    });
  };

  // ---------- text ----------
  const measure = el => { const r = document.createRange(); r.selectNodeContents(el); const cs = getComputedStyle(el), lh = parseFloat(cs.lineHeight) || 12, rows = [];
    for(const q of r.getClientRects()){ if(q.width < .5 || q.height < .5) continue; const mid = (q.top + q.bottom)/2, row = rows.find(x => Math.abs(x.m - mid) < lh*.5); if(row){ row.l = Math.min(row.l, q.left); row.r = Math.max(row.r, q.right); } else rows.push({m: mid, l: q.left, r: q.right}); }
    const w = el.getBoundingClientRect().width; rows.sort((a, b) => a.m - b.m); return rows.map(x => (x.r - x.l)/w); };
  GH.measure = measure;
  const USED = new Map();   // group -> Set of lines already set on this piece
  GH.fill = function(D){
    const avoid = new Set(((D.glasshouse || {}).avoid) || []), issues = [];
    const fillOne = (el, extra) => {
      const used = USED.get('*') || USED.set('*', new Set()).get('*');
      let pool = [...new Set(JSON.parse(el.dataset.pool).concat(extra || []))].filter(s => s && !avoid.has(s) && !used.has(s) && !/^Whatever this photo shows/.test(s)), T = +el.dataset.lines;
      // order-page rough draft (D.preview): the package's stand-in lines can run out before the last boxes of a piece (the fold-over takes
      // most of the line bank); the box then takes its own stand-in lines again and the order page's preview pass swaps the repeat for a
      // line this face has not shown. Real copy and print files never take this path.
      // (set straight in, with no search: the search over the earlier boxes' lines made the fold-over's rough draft too slow to open)
      if(!pool.length && D.preview){ const own = [...new Set(JSON.parse(el.dataset.pool))].filter(s => s && !/^Whatever this photo shows/.test(s));
        if(own.length){ let t = ''; for(const s of own){ el.textContent = (t ? t + ' ' : '') + s; if(measure(el).length > T) break; t = el.textContent; } el.textContent = t || own[0];
          issues.push({slot: el.dataset.slot, kind: 'last-line-short', detail: `no set of whole lines fills ${T} lines here`}); return; } }
      if(!pool.length){ issues.push({slot: el.dataset.slot, kind: 'empty-slot', detail: 'no lines left for this box'}); return; }
      el.style.textAlign = 'left'; el.style.textAlignLast = 'auto';
      el.textContent = pool.join(' '); const f0 = measure(el), cpl = el.textContent.length/Math.max(.5, f0.length - 1 + f0[f0.length - 1]);
      const lo = cpl*(T - 1 + .84), hi = cpl*(T + .06), L = pool.map(s => s.length), cands = [];
      (function dfs(start, idx, sum){ if(cands.length > 6000) return; for(let i = start; i < pool.length; i++){ const s2 = sum + (sum ? 1 : 0) + L[i]; if(s2 > hi) continue; const nx = idx.concat(i); if(s2 >= lo) cands.push({idx: nx, len: s2}); if(nx.length < 13) dfs(i + 1, nx, s2); } })(0, [], 0);
      const want = cpl*(T - .03); cands.sort((a, b) => Math.abs(a.len - want) - Math.abs(b.len - want));
      let best = null, near = null, ok2 = null;
      for(const cnd of cands.slice(0, 520)){ el.textContent = cnd.idx.map(i => pool[i]).join(' '); const f = measure(el); if(f.length !== T){ continue; }
        const mn = T > 1 ? Math.min(...f.slice(0, -1)) : 1, last = f[T - 1];
        if(!near || last + mn > near.score) near = {score: last + mn, idx: cnd.idx};
        if(mn < .86 || last < .93){ if(mn >= .82 && last >= .905 && (!ok2 || last + mn > ok2.score)) ok2 = {score: last + mn, idx: cnd.idx}; continue; }
        if(!best || last + mn > best.score) best = {score: last + mn, idx: cnd.idx};
        if(last >= .97 && mn >= .9) break; }
      if(!best) best = ok2;
      if(!best){ out: for(const cnd of cands.slice(0, 60)){ el.textContent = cnd.idx.map(i => pool[i]).join(' '); for(const ws of [.3, -.3, .6, -.6, .9, -.9, 1.2, -1.2, .45, -.45, 1.5]) for(const ls of [0, .1, -.1, .2, -.2]){ el.style.wordSpacing = ws + 'pt'; el.style.letterSpacing = ls + 'pt'; const f = measure(el); if(f.length === T && (T < 2 || Math.min(...f.slice(0, -1)) >= .82) && f[T - 1] >= .905){ best = {score: 1, idx: cnd.idx}; break out; } } el.style.wordSpacing = ''; el.style.letterSpacing = ''; } }   // a hair of word spacing where no set of lines lands on its own
      // still nothing: the lines the boxes before this one left unused join its pool (stand-in lines fit any spot)
      if(!best && !extra){ const res = []; for(const o of document.querySelectorAll('.tx[data-pool]')){ if(o === el) break; res.push(...JSON.parse(o.dataset.pool)); } if(res.length){ el.style.wordSpacing = ''; el.style.letterSpacing = ''; return fillOne(el, res); } }
      const got = best || near;
      if(got){ el.textContent = got.idx.map(i => pool[i]).join(' '); got.idx.forEach(i => used.add(pool[i])); }
      else { let t = ''; for(const s of pool){ el.textContent = (t ? t + ' ' : '') + s; if(measure(el).length > T) break; t = el.textContent; used.add(s); } el.textContent = t || pool[0]; }
      if(best){ el.style.textAlign = 'justify'; el.style.textAlignLast = T > 1 || measure(el)[0] >= .93 ? 'justify' : 'auto'; el.dataset.filled = '1'; }
      else issues.push({slot: el.dataset.slot, kind: 'last-line-short', detail: `no set of whole lines fills ${T} lines here`});
    };
    document.querySelectorAll('.tx[data-pool]').forEach(el => fillOne(el));
    return issues;
  };
  GH.resetFill = () => USED.clear();
  // headings, the address, one-line labels: the largest size (up to data-fs) at which the text fits its box and line count
  GH.fit = function(){
    document.querySelectorAll('[data-fit]').forEach(el => { const box = el.parentElement, min = +el.dataset.fit, maxL = +el.dataset.maxlines || 1; let fs = +el.dataset.fs;
      const bw = box.clientWidth, bh = box.clientHeight;
      const ok = () => { if(el.scrollWidth > bw + .5 || el.getBoundingClientRect().width > bw + .5) return false; if(el.getBoundingClientRect().height > bh + .5) return false;
        if(maxL > 1){ const n = measure(el).length; if(n > maxL) return false; } return true; };
      el.style.fontSize = u(fs); let guard = 0;
      while(!ok() && fs > min && guard++ < 600){ fs -= (GH.U === 'px' ? .5 : .25); el.style.fontSize = u(fs); }
      if(maxL > 1 && measure(el).length > 1){ el.style.textWrap = 'balance'; const r = document.createRange(); r.selectNodeContents(el); const rc = [...r.getClientRects()].filter(q => q.width > 1); if(rc.length) el.style.width = (Math.max(...rc.map(q => q.right)) - Math.min(...rc.map(q => q.left)) + 2) + 'px'; }
    });
  };

  // ---------- frames ----------
  // a single piece: print adds 0.125 in bleed (print "bleed") or clips to a white margin (print "margin": office printers)
  GH.frame = function(D, W, H, inner){
    const mode = D.mode || 'email', P = D.piece || {}, bleed = (mode === 'print' && P.print === 'bleed') ? 9 : 0, inset = (mode === 'print' && P.print === 'margin') ? (P.margin || 18) : 0;
    return {W: W + 2*bleed, H: H + 2*bleed, bleed, html: `<div class="page" data-page="${esc(P.id || '')}" style="width:${W + 2*bleed}pt;height:${H + 2*bleed}pt"><div class="sheetbox sheet" style="left:${bleed}pt;top:${bleed}pt;width:${W}pt;height:${H}pt;${inset ? `clip-path:inset(${inset}pt)` : ''}">${inner}</div></div>`};
  };
  GH.images = () => Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })));
  // after the markup is in the page: crops, text, card, plan, glass
  GH.finish = async function(D){
    const issues = [];
    await GH.images();
    issues.push(...GH.focus(D));
    GH.fit();
    issues.push(...GH.fill(D));
    if(window.ContactCard) ContactCard.fit(document);
    if(D.plan && window.PlanInk) PlanInk.applyAll(D, false);
    await GH.images();
    await GH.tones(D);
    GH.glaze(D);
    return issues;
  };
  GH.placements = () => [...document.querySelectorAll('.ph img')].map(img => ({src: img.getAttribute('src'), w: img.parentElement.clientWidth/96, h: img.parentElement.clientHeight/96}));

  // ---------- the shared contact card, on a pane ----------
  GH.card = function(D, rect, o){ o = o || {}; const A = D.agent || {}, b = D.brand || {}, hs = D.cardMode === 'none' ? '' : (A.headshot || '');
    const br = Object.assign({}, b, {logo: o.dark ? (b.logoKnockout || b.logoOnDark || b.logo) : b.logo}); if(o.noAddress) delete br.address;
    const card = window.ContactCard ? ContactCard.html([0, 0, rect[2], rect[3]], Object.assign({}, A, {headshot: hs}), br, Object.assign({fine: '', bottomGap: .5, grow: 0}, o.opts || {})) : '';
    return GH.glass(rect, {level: o.level == null ? 2 : o.level, tone: o.dark ? 'dark' : 'light', r: o.r == null ? 18 : o.r, cls: 'cardpane', raw: true}, `<div class="ccwrap" style="overflow:hidden;border-radius:inherit">${card}</div>`); };

  // ---------- print checks ----------
  GH.check = function(D, extra){
    const issues = [...(extra || [])];
    if(D && D.preview) issues.push({slot: 'copy', kind: 'preview-text', detail: 'rough-draft preview lines; the writer has not run'});
    const ptOf = px => px*72/96, unitK = GH.U === 'px' ? 1 : 1;
    document.querySelectorAll('[data-slot]').forEach(el => {
      const name = el.dataset.slot, cs = getComputedStyle(el), txt = el.textContent.trim(); if(!el.getClientRects().length) return;
      if(el.closest('.ccwrap')) return;   // the shared card checks itself
      const size = ptOf(parseFloat(cs.fontSize)), oneLine = cs.whiteSpace === 'nowrap', max = +el.dataset.lines || 0;
      const over = oneLine ? el.scrollWidth > el.clientWidth + 1 : max ? measure(el).length > max : el.scrollHeight > el.clientHeight + 1;
      if(over) issues.push({slot: name, kind: 'overflow', text: txt.slice(0, 80)});
      if(GH.U === 'pt'){ if(size < 7.95 && !el.dataset.fine) issues.push({slot: name, kind: 'type-too-small', size: +size.toFixed(1)}); if(size < 5.95) issues.push({slot: name, kind: 'fine-print-below-6pt', size: +size.toFixed(1)}); }
      if(!txt && !el.dataset.optional) issues.push({slot: name, kind: 'empty-slot'});
      if(/\$\s?\d/.test(txt)) issues.push({slot: name, kind: 'price', text: txt.slice(0, 80)});
    });
    document.querySelectorAll('.ph').forEach(el => { const img = el.querySelector('img'), slot = el.dataset.slotPhoto || el.dataset.photo || 'photo';
      if(!img){ issues.push({slot, kind: 'empty-photo-slot'}); return; }
      if(!img.complete || !img.naturalWidth){ issues.push({slot, kind: 'photo-missing', src: img.getAttribute('src')}); return; }
      const wIn = el.clientWidth/96, hIn = el.clientHeight/96, ppi = Math.min(img.naturalWidth/wIn, img.naturalHeight/hIn);
      if(ppi < 300) issues.push({slot, photo: el.dataset.photo, kind: 'photo-under-300ppi', ppi: Math.round(ppi), placedIn: [+wIn.toFixed(2), +hIn.toFixed(2)]}); });
    // the same photo never shows twice on a piece
    { const seen = new Set(); document.querySelectorAll('.ph[data-photo]:not(.bleedfill)').forEach(el => { const k = el.dataset.photo + '|' + (el.closest('.page') ? '' : ''); if(seen.has(k) && !document.querySelector('.half')) issues.push({slot: el.dataset.slotPhoto, kind: 'photo-twice', detail: el.dataset.photo + ' shows twice on this piece'}); seen.add(k); }); }
    // glass: never over the house a piece is there to show; type on it holds print contrast
    document.querySelectorAll('.sheetbox').forEach(sb => { const S = sb.getBoundingClientRect();
      sb.querySelectorAll('.ph[data-hero]').forEach(el => { const p = (D.photos || {})[el.dataset.photo] || {}; if(!p.box || !el.querySelector('img') || !el.querySelector('img').naturalWidth) return;
        const d = drawn(el, S), hb = {x: d.x + p.box[0]*d.w, y: d.y + p.box[1]*d.h, w: (p.box[2] - p.box[0])*d.w, h: (p.box[3] - p.box[1])*d.h};
        sb.querySelectorAll('.glass, .ph.inset, .mz').forEach(g => { const R = rel(g.getBoundingClientRect(), S); if(hit(R, hb, -1.5)) issues.push({slot: el.dataset.slotPhoto, kind: 'glass-over-house', level: 'fail', detail: `a ${g.classList.contains('glass') ? 'pane' : 'box'} sits on the house in the ${el.dataset.photo} photo`}); }); }); });
    // a pane on a page that is not shown (the order page draws one fold-over panel per frame and hides the other pages) is neither
    // glazed nor checked, like the text slots above; the print file shows every page, so every pane is checked there
    document.querySelectorAll('.glass').forEach(g => { if(!g.getClientRects().length) return; if(g.dataset.contrast && +g.dataset.contrast < 4.5 && g.textContent.trim()) issues.push({slot: (g.querySelector('[data-slot]') || {dataset: {}}).dataset.slot || 'glass', kind: 'glass-contrast', level: 'fail', detail: `type on this pane would print at ${g.dataset.contrast}:1 over the worst spot behind it (4.5 minimum)`}); if(!g.querySelector(':scope > canvas.gz')) issues.push({slot: 'glass', kind: 'glass-not-baked', level: 'fail', detail: 'a pane has no baked glass'}); });
    if(window.ContactCard) issues.push(...ContactCard.check(document));
    return issues;
  };
})();

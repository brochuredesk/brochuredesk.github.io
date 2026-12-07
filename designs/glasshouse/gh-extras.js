/* Glasshouse: the Open House sign-in sheet (792 x 612) and feedback card (612 x 396). Both print in the office inside a white
   18 pt margin, so type, lines and the house stay 30 pt inside the trim. The same hand as the rest of the set: the house in a
   photo band of about a third, its mirror image under a sheet of glass that carries the event, and one large raised light pane
   to write on (lifted further than the engine's light glass so a pen shows and a home printer is not flooded with ink). */
(function(){
  const GX = window.GX = window.GX || {};
  const e = s => GH.esc(s);
  const M = 30;
  if(!document.getElementById('gx-style')){
    const st = document.createElement('style'); st.id = 'gx-style';
    st.textContent = '.gx-lift{position:absolute;inset:0;border-radius:inherit;background:rgba(255,255,255,.64);pointer-events:none}'
      + '.gx-pill{position:absolute;border:1pt solid rgba(16,20,26,.55);border-radius:999pt;display:flex;align-items:center;justify-content:center;font-weight:500;color:rgba(16,20,26,.62);white-space:nowrap}'
      + '.gx-q{position:absolute;font-weight:600;letter-spacing:.01em;color:var(--ink);white-space:nowrap}'
      + '.gx-w{position:absolute;font-weight:400;color:var(--ink);white-space:nowrap}'
      + '.gx-logo{position:absolute;object-fit:contain}';
    document.head.appendChild(st);
  }
  const LIFT = '<i class="gx-lift"></i>';
  const wl = (x, y, w) => `<i class="wl" style="left:${x}pt;top:${y - 1}pt;width:${w}pt;height:0"></i>`;
  const status = (x, y, label, slot, fs) => `<div class="abs" style="left:${x}pt;top:${y}pt;display:flex;align-items:center;height:${fs*1.4}pt"><span style="display:inline-block;width:${fs*.62}pt;height:${fs*.62}pt;border-radius:50%;background:var(--gh-accent);margin-right:${fs*.55}pt"></span><span class="t-lab" data-slot="${slot}" data-fixed="1" style="font-size:${fs}pt;line-height:${fs*1.4}pt">${e(label)}</span></div>`;
  const agentLine = A => [A.phoneLabel, A.phone].filter(Boolean).join(' ');
  /* The photo band: the house on the right, a sheet of glass over the photo's left end and its mirror image, then one sheet under
     the rest. The photo is set as wide as lets the whole house (photo.box) stand in the band, 30 pt under the trim's top and clear
     of the glass below, never wider than it prints at 150 ppi; the sheet's edge stops just short of the house. o.head(hw) draws the
     words for a heading box hw wide. */
  const stage = (D, W, H, hero, slot, o) => {
    const p = (D.photos || {})[hero] || {}, a = p.w && p.h ? p.w/p.h : 1.5, bx = p.box || [.15, .45, .85, .55], BAND = o.band;
    const TW = Math.round(Math.max((BAND + 4)*a, Math.min(o.tw, (BAND - M - 12)*a/Math.max(.05, bx[3] - bx[1]), (p.w || 1e5)*72/150)));
    const hS = TW/a, TX = W - TW, TH = Math.round(Math.max(BAND + 2, Math.min(o.th, hS, hS*(1 - bx[3]) + BAND - 8)));
    const ov = Math.max(0, Math.min(140, bx[0]*TW - 17)), SW = TX + ov;
    return GH.tile(D, hero, [TX, 0, TW, TH], {slot, hero: true, safe: [ov + 6, M, M, TH - BAND + 4]}) + GH.mirror(slot, 'left') + GH.mirror(slot, 'bottom')
      + GH.glass([-40, -40, SW + 40, BAND + 40], {level: 0, r: [0, 0, o.r || 36, 0], a: {'data-solid': 1}}, o.head(Math.min(o.hwMax, SW - 34 - 18)))
      + GH.glass([-40, BAND, W + 80, H - BAND + 40], {level: 0, r: 0, a: {'data-solid': 1}});
  };

  // ---------- sign-in sheet ----------
  GX.signin = function(D, W, H){
    const K = (D.companion || {}).signin || {}, L = D.listing || {}, A = D.agent || {}, b = D.brand || {}, F = FO.ohFields(D);
    const BAND = 207, hx = 34;
    const head = hw => status(hx, 32, F.label, 'signin.label', 12.5)
      + GH.fitbox([hx, 54, hw, 46], 'Please sign in', {slot: 'signin.title', fs: 39, min: 22, lh: 1})
      + GH.fitbox([hx, 102, hw, 36], e(L.address), {slot: 'address', cls: 't-addr', fs: 29, min: 16, lh: 1})
      + GH.chips([hx, 148, hw, 23], [F.date, F.time].filter(Boolean), {slot: 'signin.when', fs: 9.2, h: 23, gap: 6});
    let h = stage(D, W, H, K.hero, 'signin.hero', {tw: 600, th: 306, band: BAND, hwMax: 300, head});
    // the writing pane
    const P = [M, BAND + 10, W - 2*M, H - M - BAND - 10], x0 = P[0] + 24, top = P[1];
    const cols = [['Name', 204], ['Phone', 128], ['Email', 212], ['Working with an agent?', 92]], gap = 16, rowH = 36, rows = 8, y0 = top + 24;
    let inner = '', x = x0;
    cols.forEach((c, i) => { c.x = x; inner += `<div class="gx-q" data-slot="signin.col${i + 1}" data-fixed="1" style="left:${x}pt;top:${top + 11}pt;font-size:9.6pt;line-height:13pt">${e(c[0])}</div>`; x += c[1] + gap; });
    for(let r = 1; r <= rows; r++){ const y = y0 + r*rowH;
      cols.slice(0, 3).forEach(c => { inner += wl(c.x, y, c[1]); });
      inner += ['Yes', 'No'].map((t, k) => `<span class="gx-pill" style="left:${cols[3].x + k*48}pt;top:${y - 19}pt;width:42pt;height:18pt;font-size:8.4pt">${t}</span>`).join(''); }
    // foot: the brokerage's logo, a short note, the agent
    const fy = y0 + rows*rowH + 9, fh = P[1] + P[3] - 8 - fy, right = P[0] + P[2] - 24;
    inner += (b.logo ? `<img class="gx-logo" src="${e(b.logo)}" alt="" style="left:${x0}pt;top:${fy}pt;width:124pt;height:${fh}pt;object-position:left center">` : '')
      + GH.tx([x0 + 144, fy, 316, fh], (K.note || {}).s, {slot: 'signin.note', fs: 9, lh: 12, lines: 3})
      + `<div class="gx-q" data-slot="agent.name" data-fixed="1" style="left:${right - 180}pt;top:${fy + fh/2 - 14}pt;width:180pt;text-align:right;font-size:11pt;line-height:14pt">${e(A.name)}</div>`
      + `<div class="gx-w" data-slot="agent.phone" data-fixed="1" style="left:${right - 180}pt;top:${fy + fh/2}pt;width:180pt;text-align:right;font-size:9.8pt;line-height:14pt">${e(agentLine(A))}</div>`;
    h += GH.glass(P, {level: 2, tone: 'light', r: 22, a: {'data-blur': 26, 'data-solid': 1}, under: LIFT}, inner);
    return h;
  };

  // ---------- feedback card ----------
  GX.feedback = function(D, W, H){
    const K = (D.companion || {}).feedback || {}, L = D.listing || {}, A = D.agent || {}, b = D.brand || {}, F = FO.ohFields(D);
    const BAND = 122, hx = 34;
    const head = hw => status(hx, 30, F.label, 'feedback.label', 10.5)
      + GH.fitbox([hx, 48, hw, 36], 'Your feedback', {slot: 'feedback.title', fs: 31, min: 18, lh: 1})
      + GH.fitbox([hx, 85, hw, 28], e(L.address), {slot: 'address', cls: 't-addr', fs: 23, min: 14, lh: 1});
    let h = stage(D, W, H, K.hero, 'feedback.hero', {tw: 462, th: 198, band: BAND, hwMax: 230, head, r: 30});
    const P = [M, BAND + 10, W - 2*M, H - M - BAND - 10], top = P[1], cw = 244, xl = P[0] + 16, xr = P[0] + P[2] - 16 - cw;
    const q = (x, y, t, n) => `<div class="gx-q" data-slot="feedback.q${n}" data-fixed="1" style="left:${x}pt;top:${y}pt;font-size:9.4pt;line-height:12pt">${e(t)}</div>`;
    // a row of five empty round pills to mark, 1 to 5, with a word under each end
    const scale = (x, y, lo, hi) => { const pw = 40, g = (cw - 5*pw)/4; let s = '';
      for(let i = 0; i < 5; i++) s += `<span class="gx-pill" style="left:${x + i*(pw + g)}pt;top:${y}pt;width:${pw}pt;height:19pt;font-size:8.4pt">${i + 1}</span>`;
      return s + `<div class="gx-w" style="left:${x}pt;top:${y + 21}pt;font-size:8.2pt;line-height:11pt">${e(lo)}</div><div class="gx-w" style="left:${x}pt;top:${y + 21}pt;width:${cw}pt;text-align:right;font-size:8.2pt;line-height:11pt">${e(hi)}</div>`; };
    let inner = q(xl, top + 12, 'How did the home feel overall?', 1) + scale(xl, top + 28, 'Not for me', 'Love it')
      + q(xl, top + 68, 'How does it compare with other homes you have seen?', 2) + scale(xl, top + 84, 'Not as well', 'The best yet')
      + q(xl, top + 124, 'Your name and phone, if you would like a call', 5) + wl(xl, top + 160, cw)
      + q(xr, top + 12, 'What did you like most?', 3) + wl(xr, top + 48, cw) + wl(xr, top + 74, cw)
      + q(xr, top + 88, 'What would you change?', 4) + wl(xr, top + 124, cw) + wl(xr, top + 150, cw);
    // foot: the logo, a short note, the thank-you and the agent
    const fy = top + 172, fh = P[1] + P[3] - 9 - fy, right = P[0] + P[2] - 16;
    inner += (b.logo ? `<img class="gx-logo" src="${e(b.logo)}" alt="" style="left:${xl}pt;top:${fy}pt;width:96pt;height:${fh}pt;object-position:left center">` : '')
      + GH.tx([xl + 110, fy, 212, fh], (K.note || {}).s, {slot: 'feedback.note', fs: 8.6, lh: 11.5, lines: 2})
      + `<div class="gx-q" data-slot="feedback.thanks" data-fixed="1" style="left:${right - 190}pt;top:${fy + fh/2 - 13}pt;width:190pt;text-align:right;font-size:10.4pt;line-height:13pt">Thank you for coming.</div>`
      + `<div class="gx-w" data-slot="agent.name" data-fixed="1" style="left:${right - 190}pt;top:${fy + fh/2}pt;width:190pt;text-align:right;font-size:9pt;line-height:13pt">${e([A.name, agentLine(A)].filter(Boolean).join('  ·  '))}</div>`;
    h += GH.glass(P, {level: 2, tone: 'light', r: 20, a: {'data-blur': 24, 'data-solid': 1}, under: LIFT}, inner);
    return h;
  };
})();

/* templates/gallery-line/gl-social.js: Gallery Line's Just Listed post, square, pin and story, filled edge to edge (12/1/2026;
   owner 11/17: no card reaches review with big white space; owner 11/18: every follow-on piece matches its set's main pieces).
   Loaded from social.html after templates/_shared/socialset.js. It wraps SocialSet.portrait and SocialSet.landscape and steps in
   only when D.piece.moment === 'jl'; Just Sold (approved 11/17, live) goes straight to the engine's own functions, untouched.
   Nothing in templates/_shared changes. Wide and Google stay as the engine sets them (approved sizes and places, no empty space).

   The engine lays the image out first (the paper band, the house, the field, the phone floors); then, on the field under the house:
     - post and square: the street set larger on the left with the city line in tracked Jost caps on the right, on one shared line:
       the row the approved Just Sold socials carry under their photo ("2219 Alder Row ... HOUSTON, TX"), here with the zip, and a
       thin accent line between the two, the set's seam (gl-marks.css .gl-rule / .gl-seam: the accent line the key photo hangs on)
     - pin and story (larger type, the two will not share a line): the street on its line, the city line under it at the right edge,
       each finished to the other edge by the same accent line
     - the facts spread across the whole column with hairlines between them, the flyer's and fold-over's ruled columns
       (gl-marks.css .near: columns parted by a hairline; .gl-on's hairline at 38% white on the field)
     - where the engine stacked the logo under the agent beside empty field (a headshot card on the pin), the logo goes beside the
       agent behind a hairline, as on the post and the square, and the house photo and the spacing take the height that frees
   Carried rules: no price, no county, no broker address, nothing touches text (the accent line stops clear of both ends), type only
   ever grows from the engine's phone-floor sizes, the whole house stays in its frame (a taller frame only up to the engine's own
   limit, centered on the house). */
(function(){
  const SS = window.SocialSet; if(!SS) return;
  const portrait0 = SS.portrait, landscape0 = SS.landscape, K = .375;
  const HAIR = 'rgba(255,255,255,.38)';   // .gl-on --fx-rule
  const jl = D => !!(D && D.piece && D.piece.moment === 'jl');

  const fill = (html, D, L, W, H, shape) => {
    const f = D.piece.px[0]/393*K*1.03;
    const st = document.createElement('div'); st.className = 'page ss';
    st.style.cssText = `position:absolute;left:-99999pt;top:0;width:${W}pt;height:${H}pt`;
    st.innerHTML = html; document.body.appendChild(st);
    const P = st.getBoundingClientRect(), pt = v => v*.75, num = (e, p) => parseFloat(e.style[p]) || 0;
    const q = s => st.querySelector(`[data-slot="${s}"]`);
    const ink = e => { const rg = document.createRange(); rg.selectNodeContents(e); const r = [...rg.getClientRects()].filter(x => x.width > .5);
      return r.length ? {l: pt(Math.min(...r.map(x => x.left)) - P.left), r: pt(Math.max(...r.map(x => x.right)) - P.left)} : null; };
    // type scaled from its as-set size (font, line, tracking; the element and its inline spans)
    const base = new Map();
    const parts = e => [e, ...e.querySelectorAll('[style*="font"]')];
    const scale = (e, g) => parts(e).forEach(x => { if(!base.has(x)){ const c = getComputedStyle(x); base.set(x, {fs: pt(parseFloat(c.fontSize)), lh: pt(parseFloat(c.lineHeight)) || 0, ls: pt(parseFloat(c.letterSpacing)) || 0, mr: pt(parseFloat(c.marginRight)) || 0}); }
      const o = base.get(x); x.style.fontSize = (o.fs*g).toFixed(2) + 'pt'; if(o.lh) x.style.lineHeight = (o.lh*g).toFixed(2) + 'pt'; if(o.ls) x.style.letterSpacing = (o.ls*g).toFixed(2) + 'pt'; if(o.mr) x.style.marginRight = (o.mr*g).toFixed(2) + 'pt'; });
    const size = e => { scale(e, 1); return base.get(e); };
    const rect = (x, y, w, h, css) => st.insertAdjacentHTML('beforeend', `<div class="abs" style="left:${x.toFixed(2)}pt;top:${y.toFixed(2)}pt;width:${w.toFixed(2)}pt;height:${h.toFixed(2)}pt;${css}"></div>`);
    const ad = q('address'), pl = q('place'), fa = q('facts');
    const done = () => { const out = st.innerHTML; st.remove(); return out; };
    if(!ad || !pl || ad.dataset.lines !== '1') return done();
    const x = num(ad, 'left'), w = num(ad, 'width');

    // ---- a logo stacked under a left-set agent block (beside empty field): the logo goes beside the agent, behind a hairline ----
    const logo = st.querySelector('.sc-logo'), hs = st.querySelector('.sc-hs'), lines = [...st.querySelectorAll('[data-slot^="agent."]')];
    if(shape !== 'story' && logo && hs && lines.length){
      const top = Math.min(num(hs, 'top'), ...lines.map(e => num(e, 'top'))), bot = Math.max(num(hs, 'top') + num(hs, 'height'), ...lines.map(e => num(e, 'top') + num(e, 'height')));
      const right = Math.max(...lines.map(e => (ink(e) || {r: 0}).r)), gap = 10*f, oldBot = num(logo, 'top') + num(logo, 'height');
      let lw = Math.min(w*.34, x + w - right - 2*gap);
      if(num(logo, 'top') >= bot - 1 && lw >= 52*f){
        const th = bot - top, freed = oldBot - bot;
        // a narrow logo column: the agent's lines set at 90% (still over the phone floors), centered on the headshot, so the logo reads
        if(lw < 80*f){ const c = .9, cx = Math.min(...lines.map(e => num(e, 'left')));
          lines.forEach(e => { e.style.left = (cx + (num(e, 'left') - cx)*c) + 'pt'; e.style.top = (top + (num(e, 'top') - top)*c + th*(1 - c)/2) + 'pt'; e.style.width = (num(e, 'width')*c) + 'pt'; e.style.height = (num(e, 'height')*c) + 'pt'; scale(e, c); });
          lw = Math.min(w*.34, x + w - Math.max(...lines.map(e => (ink(e) || {r: 0}).r)) - 2*gap); }
        logo.style.left = (x + w - lw + gap*.2) + 'pt'; logo.style.top = top + 'pt'; logo.style.width = (lw - gap*.2) + 'pt'; logo.style.height = th + 'pt'; logo.style.transform = '';
        rect(x + w - lw - gap, top + 2, .6, th - 4, 'background:#ffffff;opacity:.3');
        // the height the logo's row leaves: a taller house frame first (to the engine's limit: taller crops the sides, never the house), then the spacing
        const ph = [...st.querySelectorAll('.photo')], hero = ph.sort((a, b) => num(b, 'width')*num(b, 'height') - num(a, 'width')*num(a, 'height'))[0];
        if(hero && freed > 1){
          const id = hero.dataset.photo, HP = (D.photos || {})[id] || {}, pAR = HP.w && HP.h ? HP.w/HP.h : 1.5, hw = num(hero, 'width'), hh = num(hero, 'height'), hy = num(hero, 'top');
          const hb = HP.house && Ivory.fullHouse(D, id) ? HP.house : null, max = Math.ceil(hb ? Math.max(hw/pAR, hw/((hb.right - hb.left + .05)*pAR)) : hw/pAR);
          const alone = id && ph.length === 1 && hw > W - 1;
          const add = alone ? Math.min(freed, Math.max(0, max - hh)) : 0, rest = freed - add, cards = new Set([logo, hs, ...lines, st.lastElementChild]);
          [...st.children].forEach(e => { if(e === hero || e.tagName === 'STYLE' || num(e, 'top') < hy + hh - .5) return; e.style.top = (num(e, 'top') + add + rest*(cards.has(e) ? 2/3 : 1/3)) + 'pt'; });
          if(add > 0){
            const nh = hh + add;
            if(hb && nh > hw/pAR){ const nat = nh*pAR, vis = hw/nat, cx = (hb.left + hb.right)/2, lft = Math.max(0, Math.min(1 - vis, cx - vis/2)); HP.focusX = Math.round(lft/(1 - vis)*1000)/10; }
            hero.outerHTML = OHL.photo(D, id, `left:${num(hero, 'left')}pt;top:${hy}pt;width:${hw}pt;height:${nh}pt`);
          }
        }
      }
    }

    // ---- the street larger on the left, the city line on the right on its line, the accent line between them ----
    const a0 = size(ad), p0 = size(pl), top = num(ad, 'top'), room = num(pl, 'top') + num(pl, 'height') - top;
    const set = (ga, gp) => { scale(ad, ga); scale(pl, gp); ad.style.width = pl.style.width = w + 'pt'; const a = ink(ad), p = ink(pl); return a && p ? {aw: a.r - a.l, pw: p.r - p.l} : null; };
    const tall = shape === 'pin' || shape === 'story';
    let row = null;
    if(tall){
      // pin and story (the type is set larger there): the street on its line and the city line under it at the right edge, each
      // finished to the other edge by the accent line
      const m = set(1, 1), ah = num(ad, 'height'), phh = num(pl, 'height'), py = num(pl, 'top');
      if(m){
        ad.style.width = (m.aw + 2) + 'pt';
        pl.style.left = (x + w - m.pw - 2) + 'pt'; pl.style.width = (m.pw + 2) + 'pt'; pl.style.textAlign = 'right';
        const xa = x + m.aw + 10*f, xp = x + w - m.pw - 10*f;
        if(x + w - xa >= 16*f) rect(xa, top + ah*.78 - a0.fs*.25 - .6, x + w - xa, 1.2, `background:${L.accent}`);
        if(xp - x >= 16*f) rect(x, py + phh*.78 - p0.fs*.36 - .6, xp - x, 1.2, `background:${L.accent}`);
      }
    } else for(const gp of [1.2, 1.1, 1]){
      for(let ga = Math.min(1.7, room/(a0.fs*1.15)); ga >= 1 - .001; ga -= .02){ const m = set(ga, gp); if(m && m.aw + m.pw + 14*f <= w){ row = {ga, gp, m}; break; } }
      if(row) break;
    }
    if(row){
      const as = a0.fs*row.ga, ah = as*1.15, ps = p0.fs*row.gp, phh = ps*1.3, ay = top + (room - ah)/2, py = ay + (ah - phh)*.78;
      ad.style.top = ay + 'pt'; ad.style.height = ah + 'pt'; ad.style.lineHeight = ah + 'pt'; ad.style.width = (row.m.aw + 2) + 'pt'; ad.style.textAlign = 'left';
      pl.style.top = py + 'pt'; pl.style.height = phh + 'pt'; pl.style.lineHeight = phh + 'pt'; pl.style.left = (x + w - row.m.pw - 2) + 'pt'; pl.style.width = (row.m.pw + 2) + 'pt'; pl.style.textAlign = 'right';
      const x0 = x + row.m.aw + 10*f, x1 = x + w - row.m.pw - 10*f;
      if(x1 - x0 >= 16*f) rect(x0, py + phh*.78 - ps*.36 - .6, x1 - x0, 1.2, `background:${L.accent}`);
    } else if(!tall){ scale(ad, 1); scale(pl, 1); }

    // ---- the facts across the whole column, hairlines between them ----
    if(fa && fa.dataset.lines === '1'){
      const items = fa.textContent.split(/\s+·\s+/).map(t => t.trim()).filter(Boolean), b = size(fa), i0 = ink(fa);
      if(items.length > 1 && i0){
        const g = Math.max(1, Math.min(1.18, (w - items.length*14*f)/(i0.r - i0.l))), dh = (g - 1)*num(fa, 'height');
        scale(fa, g); fa.style.top = (num(fa, 'top') - dh/2) + 'pt'; fa.style.height = (num(fa, 'height') + dh) + 'pt';
        fa.style.left = x + 'pt'; fa.style.width = w + 'pt'; fa.style.display = 'flex'; fa.style.justifyContent = 'space-between'; fa.style.alignItems = 'center';
        fa.innerHTML = items.map(t => `<span>${Ivory.esc(t)}</span>`).join(`<i style="flex:none;display:block;width:.8pt;height:${(b.fs*g*.95).toFixed(2)}pt;background:${HAIR}"></i>`);
      }
    }
    return done();
  };

  SS.portrait = (D, L, W, H, shape) => {
    const html = portrait0(D, L, W, H, shape);
    return jl(D) ? fill(html, D, L, W, H, shape) : html;
  };
  // wide and Google: the engine's own layout for both moments
  SS.landscape = (D, L, W, H, shape) => landscape0(D, L, W, H, shape);
})();

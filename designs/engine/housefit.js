/* HouseFit: a photo box that cannot show the whole house takes a wider shot of it (owner 11/30/2026, design calls #3 and #5:
   "the photo picker steers each box toward a wider shot of the house, no layout change").

   HouseFit.steer(D, el) runs in each design's crop step (its focus pass, after layout), right before the crop is set. When the
   box's photo has a house outline (box [l, t, r, b], fractions of the photo) that cannot fit the box's shape, it looks for
   another photo of the whole house that does fit: same side of the house (front stays front), not shown anywhere else on the
   piece, with its size known. The one with the most room around the house wins; the box's image and data-photo switch to
   it. With none, nothing changes and the design's own check still reports the crop. */
(function(){
  const SIDE = t => /\b(back|rear|backyard)\b/i.test(t) ? 'back' : /\b(aerial|drone|overhead)\b/i.test(t) ? 'air' : /\b(front|street|curb)\b/i.test(t) ? 'front' : '';
  // how much the house has to spare in a box of shape ta (width / height): >= 0 fits
  const slack = (p, ta) => {
    if(!p || !p.box || !p.w || !p.h) return -1;
    const [x0, y0, x1, y1] = p.box, ia = p.w/p.h;
    return ia > ta ? ta/ia - (x1 - x0) : ia/ta - (y1 - y0);
  };
  const steer = (D, el) => {
    try {
      const P = (D && D.photos) || {}, id = el.dataset.photo, p = P[id], img = el.querySelector('img');
      if(!p || !p.box || !img || !el.clientWidth || !el.clientHeight) return false;
      const W = p.w || img.naturalWidth, H = p.h || img.naturalHeight; if(!W || !H) return false;
      const ta = el.clientWidth/el.clientHeight;
      if(slack(Object.assign({}, p, {w: W, h: H}), ta) >= -.002) return false;
      const doc = el.ownerDocument, shown = new Set([...doc.querySelectorAll('[data-photo] img, img[data-photo]')].map(i => i.getAttribute('src')));
      const side = SIDE(p.tags || ''), seen = new Set();
      let best = null, bestS = 0;
      for(const [cid, c] of Object.entries(P)){
        if(!c || !c.src || c.src === p.src || seen.has(c.src) || shown.has(c.src)) continue;
        seen.add(c.src);
        const cs = SIDE(c.tags || '');
        if(side && cs && cs !== side) continue;
        const s = slack(c, ta);
        if(s >= 0 && (!best || s > bestS)){ best = cid; bestS = s; }
      }
      if(!best) return false;
      el.dataset.photo = best; img.src = P[best].src;
      return true;
    } catch(e){ return false; }
  };
  window.HouseFit = {steer, slack};
})();

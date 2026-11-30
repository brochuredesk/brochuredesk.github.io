/* What each package buys: the one list every screen shows (operational audit 11/28, FB-17). The homepage, the order
   page's package picker, the checkout box and Agent home all read it from here, so they can't drift apart.
   Matches docs/context/product.md "The full package ($25)" in the code repo; change both together. */
(function(){
  const P = {
    full: {name: 'Full package', cents: 2500, items: ['Fold-over brochure', 'Two-sided listing flyer', 'Open House flyer with its sign-in sheet',
      'Just Listed postcard', 'Just Sold postcard after the sale', 'Social posts', 'A coloring page']},
    essentials: {name: 'The Essentials', cents: 2000, items: ['Open House flyer with its sign-in sheet', 'Just Listed postcard',
      'Just Sold postcard after the sale', 'Social posts', 'A coloring page']},
    single: {name: 'A single piece', cents: 1000, items: ['One fold-over brochure, Open House flyer or Just Listed postcard, with its social posts']},
  };
  // "a, b and c": the items as one line
  // (names like Open House and Just Listed keep their capitals; other items after the first start lower case)
  const low = s => /^(Open House|Just )/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1);
  const line = kind => { const i = (P[kind] || {items: []}).items.map((s, n) => n ? low(s) : s);
    return (i.length < 2 ? (i[0] || '') : i.slice(0, -1).join(', ') + ' and ' + i[i.length - 1]) + '.'; };
  for(const k of Object.keys(P)) P[k].line = line(k);
  window.BDPackage = P;
  // any element marked data-pkg-line="full|essentials|single" shows that line
  const fill = () => document.querySelectorAll('[data-pkg-line]').forEach(el => { const k = el.getAttribute('data-pkg-line'); if(P[k]) el.textContent = P[k].line; });
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill); else fill();
})();

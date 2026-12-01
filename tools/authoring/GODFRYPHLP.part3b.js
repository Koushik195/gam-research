// Godfrey Phillips report, part 3b: leaf tobacco and exports; the associate (Philip Morris India Trading), confectionery and the
// retail exit.
const X = require('./GODFRYPHLP.ctx');
const { C, n0, n1, pc, sa, q, MB, YRS, BL, build, leafShare, ASSOC, F, SHARES, AS } = X;
const FYS = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const E = C.revenueLines.exports, A26 = MB.associate;
const assocShare = YRS.map((_, i) => ASSOC[i] / F.pat[i] * 100);

const leaf = {
  id: 'leaf', nav: 'Leaf tobacco & exports', kicker: 'Segment line: leaf tobacco and exports', title: 'Leaf exports: ₹442 cr to ₹2,010 cr in three years, two-thirds sold to Philip Morris affiliates; down 42% in Q1FY27',
  blocks: [
    { p: `Godfrey buys non-FCV tobacco (mainly burley, plus newer varieties such as sun-cured Virginia and Kurnool rustica) from contracted farmers in Andhra Pradesh and Karnataka, processes it at Ongole and sells it abroad. Unmanufactured-tobacco exports rose from ₹${n0(E.FY22.umt)} cr in FY22 to ₹${n0(E.FY23.umt)} cr, ₹${n0(E.FY24.umt)} cr and a record ₹${n0(E.FY25.umt)} cr in FY25, then dipped to ₹${n0(E.FY26.umt)} cr in FY26 (H1 −15%). Cigarette exports (contract-made and own brands such as Jaisalmer) are small and shrinking (₹${n0(E.FY23.cig)} cr in FY23, ₹${n0(E.FY26.cig)} cr in FY26). The customer list is concentrated: PMI-group companies bought ₹1,362 cr in FY26, about two-thirds of exports, including ₹345 cr by Philip Morris's Russian unit. In Q1FY27 leaf exports fell to ₹${q('Q1FY27').umtExports} cr from ₹${q('Q1FY26').umtExports} cr (−42%), which the CEO put down to "various geopolitical factors". Godfrey does not disclose the margin on exports; the cigarette segment result includes them.` },
    { pair: [
      { type: 'column', title: 'Leaf (unmanufactured tobacco) exports by year', unit: '₹ crore (Board\'s report)', x: FYS, series: [{ name: 'Leaf exports', values: FYS.map(f => E[f].umt), fmt: 'num' }], labels: 'all', source: 'AR FY23-FY26 Board\'s reports' },
      { type: 'column', title: 'International sales by quarter: lumpy, and down 42% in Q1FY27', unit: 'International gross sales value (₹ crore; leaf + cigarettes)', x: ['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'International', values: ['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'].map(z => q(z).intlGsv), fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Quarterly decks (Q2-Q4 derived from H1, 9M and FY totals)' },
    ] },
    { exhibit: { type: 'table', title: 'Our leaf and export forecast (₹ crore)', head: ['', 'FY25', 'FY26', ...YRS], rows: [
      ['Leaf and exports revenue (incl. small domestic leaf sales)', n0(sa('FY25').leaf), n0(sa('FY26').leaf), ...build.leaf.map(n0)],
      ['Growth', '+58%', '−4%', ...BL.growth.leaf.map(v => `${v > 0 ? '+' : ''}${v}%`)],
      ['Share of net revenue', `${n1(sa('FY25').leaf / sa('FY25').revenue * 100)}%`, `${n1(sa('FY26').leaf / sa('FY26').revenue * 100)}%`, ...YRS.map((_, i) => `${n1(leafShare(i))}%`)],
    ], source: 'AR revenue notes; GAM estimates' } },
    { callout: '**Our view:** the export boom was real but it rode one customer group and a good crop cycle; it is now going the other way. We assume −20% in FY27E (Q1 −42%, a weak H1FY26 base helps later quarters) and +8% a year after. Exports carry a lower margin than domestic cigarettes, so the profit effect is smaller than the revenue effect, but it is also a reason not to extrapolate the FY23-FY25 growth.' },
  ],
};

const associate = {
  id: 'associate', nav: 'The associate & other businesses', kicker: 'Associates and other businesses', title: 'Philip Morris India Trading: Godfrey\'s 24.8% share went from nil to ₹283 cr (19% of profit), then fell 56% in Q1FY27',
  blocks: [
    { p: `Philip Morris India Trading Pvt Ltd (formerly IPM India Wholesale Trading) is the company that buys the Marlboro Godfrey makes and sells it in India. Godfrey holds 24.8%; Godfrey's accounts do not name the other shareholders, but the company carries Philip Morris's name and the Marlboro business. Its profit was ₹${n0(A26.profit.FY26)} cr in FY26; Godfrey's share went from −₹0.04 cr (FY22) to ₹${n0(A26.share.FY23)} cr, ₹${n0(A26.share.FY24)} cr, ₹${n0(A26.share.FY25)} cr and ₹${n0(A26.share.FY26)} cr, which is roughly ₹18 of FY26's ₹98 EPS. It pays out most of it: dividends to Godfrey were ₹${n0(A26.dividendReceived.FY24)} cr, ₹${n0(A26.dividendReceived.FY25)} cr and ₹${n0(A26.dividendReceived.FY26)} cr in FY24-26. Quarterly, the share was ₹${A26.share.Q1FY26} cr in Q1FY26, ₹${A26.share.Q4FY26} cr in Q4FY26 (a transition quarter) and ₹${A26.share.Q1FY27} cr in Q1FY27: the trading company's margin was squeezed by the tax just as Godfrey's was. Godfrey has no control over its pricing or payout. KKM Management Centre (36.75%) contributes nothing material.` },
    { pair: [
      { type: 'column', title: 'Share of Philip Morris India Trading\'s profit: actual and our forecast', unit: '₹ crore (post-tax, below EBITDA); FY27-29E = GAM', x: [...FYS, ...YRS], series: [{ name: 'Associate share', values: [...FYS.map(f => Math.max(0, A26.share[f])), ...ASSOC], fmt: 'num' }], labels: 'all', source: 'AR FY23-FY26; GAM estimates' },
      { type: 'column', title: 'The associate as a share of Godfrey\'s profit', unit: '% of net profit (owners)', x: [...FYS, ...YRS], series: [{ name: 'Share of profit', values: [...FYS.map(f => Math.round(Math.max(0, A26.share[f]) / sa(f).pat * 1000) / 10), ...assocShare.map(v => Math.round(v * 10) / 10)], fmt: 'pct' }], labels: 'all', source: 'AR; GAM' },
    ] },
    { p: `**Our forecast:** ₹${ASSOC.join(' / ')} cr for ${YRS.join(' / ')}. FY27E = Q1's ₹28 cr plus ~₹45-60 cr a quarter as Marlboro prices rise (pocket Marlboro ₹70 → ₹85 by May); FY28-29E recover towards FY26 but not past it. Each ₹10 cr of associate profit is ~₹${n1(10 / SHARES)} of EPS (no tax: it is already post-tax).` },
    { exhibit: { type: 'table', title: 'The other businesses', head: ['Business', 'FY25', 'FY26', 'Comment'], wide: [3], rows: [
      ['Confectionery (Funda Goli, Naturalz Imli, Lemon Chaskaa)', '₹67 cr', '₹106 cr', 'Volume +26%, operating profit +31% in FY26; Lemon Chaskaa in ~4.5 lakh outlets'],
      ['Ferrero distribution (gross)', '₹22 cr', '₹51 cr', 'Product supply agreement with Ferrero India'],
      ['"Others" segment result', `₹${n1(C.segmentResult.others.FY25)} cr`, `−₹${n1(-C.segmentResult.others.FY26)} cr`, 'Roughly break-even; Q1FY27 ₹6.6 cr'],
      ['24Seven retail (discontinued)', '−₹81 cr after tax', '+₹1 cr', `${C.retailExit.text.split('. ')[0]}.`],
    ], source: 'AR FY26 Board\'s report and notes 27, 45, 49; Q4FY26 deck' } },
  ],
};

module.exports = { leaf, associate, _u: { pc, AS } };

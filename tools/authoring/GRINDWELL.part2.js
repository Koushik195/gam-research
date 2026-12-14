// Grindwell Norton report, part 2: what the company does, history, industry, tailwind test, and dealings with Saint-Gobain.
const X = require('./GRINDWELL.ctx');
const { C, D, A, n0, n1, b, yr, SQ } = X;
const F26 = C.fy26, Y = yr('FY26'), Y25 = yr('FY25'), RP = C.relatedParty, SGI = C.sgipl;
const sh = v => `${Math.round(v / F26.revenue * 100)}%`, gr = k => `${Y[k] >= Y25[k] ? '+' : '−'}${Math.abs((Y[k] / Y25[k] - 1) * 100).toFixed(1)}%`;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'Grinding wheels, kiln parts, seals and tapes: small items that keep factories running',
  blocks: [
    { p: `Grindwell Norton (GNO) is the Indian abrasives, ceramics and polymers arm of France's Saint-Gobain, which owns 51.6%. **Abrasives** are the wheels, discs and papers that cut, grind and polish metal, stone and wood. **Ceramics & Plastics** covers heat-proof linings and kiln parts for steel and foundries, silicon carbide grain, and engineered polymers: bearings, seals, tubing and single-use bags for drug makers, and tapes for cars. **Digital Services** is an IT centre that works only for Saint-Gobain. The company sells over ${n0(C.profile.products)} abrasive products a year through ${n0(C.profile.dealers)} dealers and directly, and has ${n0(C.profile.employees)} permanent employees.` },
    { exhibit: { type: 'table', title: 'Revenue and profit by business, FY26 (₹ crore)', head: ['Business', 'Revenue', 'Share', 'Growth', 'Segment result', 'Margin', 'Margin FY25'], rows: [
      ...[['Abrasives', 'ab'], ['Ceramics & Plastics', 'cp'], ['Digital Services', 'dg'], ['Others', 'ot']].map(([t, k]) => [t, n0(Y[k + 'Rev']), sh(Y[k + 'Rev']), gr(k + 'Rev'), n0(Y[k + 'Pbit']), n1(Y[k + 'Margin']) + '%', n1(Y25[k + 'Margin']) + '%']),
      ['Sales between segments', `−${n0(-Y.elRev)}`, '', '', '', '', ''],
      { hl: true, cells: ['**Total**', `**${n0(Y.rev)}**`, '100%', `+${F26.growth}%`, `**${n0(Y.segPbit)}**`, `${n1(Y.segPbit / Y.rev * 100)}%`, `${n1(Y25.segPbit / Y25.rev * 100)}%`] },
    ], source: 'AR FY26 segment note (segment result is after depreciation, before interest, unallocated income and tax)' } },
    { p: `Ceramics & Plastics has earned more than Abrasives since at least FY21 and now makes ${Math.round(Y.cpPbit / Y.segPbit * 100)}% of segment profit. India brings ${sh(F26.india)} of revenue. Sales outside India were ₹${n0(F26.outside)} cr, and a large part of that goes to other Saint-Gobain companies: one of them bought ₹${n0(RP.serviceIncomeSGDigital.FY26)} cr of IT services alone.` },
    { callout: '**So what:** this is a play on Indian factory output with no single customer industry dominating. Profit moves with two things: how fast Ceramics & Plastics grows, and how hard Chinese abrasives compete on price.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'Thirty years under Saint-Gobain, with few surprises',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events', head: ['When', 'What happened', 'Source'], wide: [1], rows: [
      ['1996', 'Saint-Gobain takes control; its first majority-owned company in India', 'MNCL, 30-Sep-2026'],
      ['May-2022', 'Buys PRS Permacel (industrial and automotive tapes) for about ₹120 cr', 'MNCL, 30-Sep-2026'],
      ['FY22-FY24', 'Heavy capex: coated-abrasives line, ceramics at Halol, silicon-carbide products', 'MNCL; AR FY26'],
      ['Jan-2024', 'Buys 49% of Advanced Synthetic Minerals, which makes abrasive grain', 'AR FY26'],
      ['Apr-2025', 'Venugopal Shanbhag succeeds B. Santhanam as Managing Director', 'AR FY26'],
      ['May-2025', 'CFO Hari Singudasu steps down, stays as Executive Director', 'AR FY26'],
      ['FY26', 'Buys freehold land at Halol; adds silicon-carbide ceramics capacity', 'AR FY26'],
      ['May-2026', 'Annual analyst meet: "Lead & Grow 2030" plan, from selling products to selling solutions', 'PL, 1-Jun-2026'],
    ], source: 'As cited' } },
    { p: `The share price tells a livelier story. It rose from about ₹700 in early 2021 to a peak near ₹2,856 in July 2024, then halved to ₹1,370 in March 2026 as growth stalled and investors stopped paying 60 times next year's earnings. After two strong quarters it stood at ₹${n0(X.price)} on 30 September 2026 (weekly closing prices, Screener.in).` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Two full-range abrasives makers, and a flood of cheap imports that may be easing',
  blocks: [
    { p: D.industry.size }, { p: `${D.industry.players} In ceramics and refractories GNO meets Vesuvius, RHI Magnesita and IFGL; in silicon carbide, the annual report counts three main Indian producers plus imports from China, Vietnam and Russia.` }, { p: `**The China question.** ${D.industry.china}` },
    { exhibit: { type: 'table', title: 'The two full-range abrasives makers, side by side', head: ['', 'Grindwell Norton', 'Carborundum Universal'], rows: X.cumiRows, source: 'Annual reports FY26; Screener.in at the 30-Sep-2026 close; GAM Research' } },
    { callout: `**So what:** CUMI makes its own grain and owns businesses abroad, which brought write-downs in FY25 and FY26. GNO leans on its parent's technology and stays close to home. That has spared it write-offs.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Grindwell Norton?', title: 'In ceramics and polymers, yes; in abrasives, only lately',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches GNO', 'Verdict'], wide: [1], rows: [
      ['Indian factory output', `Abrasives grew 3.3% in FY25 and ${gr('abRev').slice(1)} in FY26, then 15.1% in Q4FY26 and 10.0% in Q1FY27`, '**Yes, recently**'],
      ['Steel and foundry investment', `Ceramics & Plastics ${gr('cpRev')} in FY26, +23.3% in Q4FY26 and +18.8% in Q1FY27`, '**Yes**'],
      ['Drug making, electric vehicles', 'Single-use bags and battery tapes are growing (PL, 1-Jun-2026), but are not sized', '**Yes, small**'],
      ['China ends export rebate', 'Chinese prices are up since April 2026, but dealers still hold cheap stock, so management has not yet seen the full effect (MNCL)', '**Not yet visible**'],
      ['Semiconductors, aerospace', 'Abrasives are under 0.5% of a chip plant\'s turnover, and a real Indian market is some years away (management, per MNCL)', '**No, years away**'],
      ['Conversion into profit', `EPS +22% in Q1FY27, but only 4.7% a year from FY23 to FY26`, '**Just starting**'],
    ], source: 'AR FY26; results filings; broker notes as cited' } },
  ],
};

const FYS = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], RV = { FY22: 2012.76, FY23: 2541.34, FY24: 2686.77, FY25: 2811.59, FY26: 3073.19 };
const tot = y => RP.royaltyPaid[y] + RP.expensesCharged[y];
const parent = {
  id: 'parent', nav: 'Dealings with the parent', kicker: 'Saint-Gobain', title: 'Dealings with Saint-Gobain: a modest royalty, and a group charge that nearly doubled',
  blocks: [
    { p: `**Royalty.** GNO paid ₹${n1(RP.royaltyPaid.FY26)} cr to group companies in FY26, ${n1(RP.royaltyPaid.FY26 / F26.revenue * 100)}% of revenue, two-thirds of it to Saint-Gobain Abrasives Inc of the US. (The profit and loss account shows ₹${n1(RP.royaltyPL.FY26)} cr of royalties in all; the report does not explain the gap.) In return it gets full access to the group's research. Management puts the rate at about 2.5% of the sales that carry a royalty (MNCL, 30-Sep-2026). In our view that is a fair price for this much technology.` },
    { p: `**Group charges.** The line "expenses charged by other companies" rose from ₹${n1(RP.expensesCharged.FY25)} cr to ₹${n1(RP.expensesCharged.FY26)} cr in FY26. Charges from Saint-Gobain Abrasives Inc alone went from ₹${n1(RP.expensesChargedSGAbrasivesInc.FY25)} cr to ₹${n1(RP.expensesChargedSGAbrasivesInc.FY26)} cr. The annual report does not say what they are for, and MNCL calls the reasons "undisclosed". Royalty and charges together were ${n1(tot('FY26') / RV.FY26 * 100)}% of revenue, against ${n1(tot('FY25') / RV.FY25 * 100)}% in FY25 and ${n1(tot('FY22') / RV.FY22 * 100)}% in FY22: back near the old level, not out of line with it.` },
    { pair: [
      { type: 'column', title: 'Royalty and group charges', unit: '₹ crore', x: FYS, series: [{ name: 'Royalty paid', values: FYS.map(y => RP.royaltyPaid[y]), fmt: 'num' }, { name: 'Expenses charged', values: FYS.map(y => RP.expensesCharged[y]), fmt: 'num' }], labels: 'all', source: 'Annual reports FY22-FY26, related-party note' },
      { type: 'column', title: 'Goods bought from the group, and IT services sold to it', unit: '₹ crore', x: FYS, series: [{ name: 'Goods bought', values: FYS.map(y => RP.purchases[y]), fmt: 'num' }, { name: 'Services sold', values: FYS.map(y => RP.serviceIncome[y]), fmt: 'num' }], labels: 'all', source: 'Annual reports FY22-FY26, related-party note' },
    ] },
    { p: `**Goods and services.** GNO bought ₹${n0(RP.purchases.FY26)} cr of goods from group companies (${sh(RP.purchases.FY26)} of revenue) and sold them ₹${n0(RP.sales.FY26)} cr of goods and ₹${n0(RP.serviceIncome.FY26)} cr of services, mostly IT. It also bought ₹${n1(RP.capitalAssets.FY26)} cr of equipment from the group in FY26 (none in FY25). The Board's Report says all of this was "in the ordinary course of business and on an arm's length basis", that the Audit Committee approved it in advance, and that none was "material" under the listing rules, so no shareholder vote was needed.` },
    { exhibit: { type: 'table', title: 'Other Saint-Gobain companies in India', head: ['Company', 'Business', 'Could it compete with GNO?'], wide: [1, 2], rows: [
      ['Saint-Gobain India (unlisted)', 'Glass (~55% of FY25 revenue), construction products (~31%), ceramics (~10%)', `**Some overlap possible:** its ceramics sales were roughly ₹1,100 cr. GNO owns ${SGI.pctHeld}%`],
      ['Saint-Gobain Sekurit India (listed)', 'Car glass', 'No; same car-maker customers'],
      ['L.M. Van Moppes Diamond Tools India', 'Diamond tools, by its name', '**Possible overlap** with GNO\'s super-abrasives'],
      ['Chryso India, Fosroc Chemicals India', 'Construction chemicals', 'Little: GNO sells some sealants and adhesives'],
    ], source: 'AR FY26 (directorships and related-party list); MNCL (30-Sep-2026) for Saint-Gobain India. The overlap column is our inference: the company discloses no conflict' } },
    { callout: `**So what:** the parent's share of the pie is modest, and it also gives GNO a steady ₹${n0(RP.serviceIncome.FY26)} cr of service revenue. Two things deserve an answer: what the group charges pay for, and how Saint-Gobain decides which Indian company gets a new ceramics or polymer product.` },
  ],
};
module.exports = { business, history, industry, tailwind, parent };

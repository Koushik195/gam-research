// 3M India report, part 2: what the company does, history and the merger, industry, tailwind test, parent and Solventum.
const X = require('./3MINDIA.ctx');
const { C, D, A, SA, n0, n1, b, yr } = X;
const F26 = C.fy26, Y = yr('FY26'), Y25 = yr('FY25'), RP = C.relatedParty, SV = C.solventum, MG = C.merger;
const sh = v => Math.round(v / F26.revenue * 100), gr = k => `+${((Y[k] / Y25[k] - 1) * 100).toFixed(1)}%`;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'Thousands of small, engineered products sold to factories, carmakers, hospitals and homes',
  blocks: [
    { p: `3M India is 75% owned by 3M Company of the US. It makes and sells 3M's products in India through four business groups. **Safety & Industrial**: abrasives, industrial tapes and adhesives, protective masks, electrical joints. **Transportation & Electronics**: tapes and films for carmakers, reflective road signs, graphics, materials for electronics. **Health Care**: surgical dressings, medical tapes, dental products. **Consumer**: Scotch-Brite, Scotch tape, Post-it, Command hooks. It has ${C.profile.plants} plants (${C.profile.plantsTxt}), an R&D centre in Bengaluru and ${n0(C.profile.employees)} employees.` },
    { exhibit: { type: 'table', title: 'Revenue and profit by business, FY26 (₹ crore)', head: ['Business', 'Revenue', 'Share', 'Growth', 'Segment result', 'Margin', 'Margin FY25'], rows: [
      ...[['Transportation & Electronics', 'te'], ['Safety & Industrial', 'si'], ['Health Care', 'hc'], ['Consumer', 'co'], ['Others', 'ot']].map(([t, k]) => [t, n0(Y[k + 'Rev']), sh(Y[k + 'Rev']) + '%', k === 'ot' ? 'n.m.' : gr(k + 'Rev'), n0(Y[k + 'Pbit']), n1(Y[k + 'Margin']) + '%', n1(Y25[k + 'Margin']) + '%']),
      { hl: true, cells: ['**Total**', `**${n0(Y.rev)}**`, '100%', `+${F26.growth}%`, `**${n0(Y.segPbit)}**`, `${n1(Y.segPbit / Y.rev * 100)}%`, `${n1(Y25.segPbit / Y25.rev * 100)}%`] },
    ], source: 'AR FY26 segment note (segment result is after depreciation, before interest and tax)' } },
    { p: `${sh(F26.finishedGoods)}% of FY26 revenue came from goods made in India and ${sh(F26.traded)}% from goods bought and resold, mostly imported from 3M plants abroad. Exports are tiny (₹${n0(F26.exports)} cr). So this is a business that earns rupees and pays many of its bills in dollars, yen and Singapore dollars.` },
    { callout: '**So what:** no single product or customer makes or breaks the year. What moves profit is the gap between rupee prices and imported costs.' },
  ],
};

const history = {
  id: 'history', nav: 'History & merger', kicker: 'History & corporate actions', title: 'Why there are no consolidated accounts any more',
  blocks: [
    { p: `${MG.why} The board approved the merger on ${MG.board}; the tribunals cleared it on ${MG.nclt.replace('NCLT Chennai ', '').replace('; NCLT Bengaluru ', ' (Chennai) and ')} (Bengaluru); it took effect on ${MG.effective}, counted from ${MG.appointed}.` },
    { p: `**What it does to the numbers.** Only FY24 was restated: revenue moved from ₹3,927 cr to ₹4,189 cr and profit from ₹536 cr to ₹583 cr, exactly the old consolidated figures. Data services still show the old standalone figures for FY23 and earlier, which makes FY24 growth look like 12% when it was 6%. **This report uses the old consolidated figures for FY18-FY23**, so every year covers the same business. The restated years do not affect our forecasts, which start from FY26.` },
    { exhibit: { type: 'table', title: 'Key events', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(([w, t, s]) => [w, t, C.src[s].what.split(/:| \(/)[0]]), source: 'Company filings and press as cited' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Specialty materials: small-ticket, hard to replace, and largely imported',
  blocks: [
    { p: D.industry.what },
    { exhibit: { type: 'table', title: 'Who it competes with', head: ['Product group', 'Main rivals (GAM reading)'], wide: [1], rows: D.industry.rivals, source: 'GAM Research; AR FY26 names no competitors' } },
    { p: `${D.industry.demand}` },
    { p: `${D.industry.threats}` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach 3M India?', title: 'In sales, clearly; in profit, only while the rupee holds',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches 3M India', 'Verdict'], wide: [1], rows: [
      ['Factory output and safety rules', `Safety & Industrial ${gr('siRev')} in FY26 and +23% in Q1FY27`, '**Yes**'],
      ['Premium cars and local electronics', `Transportation & Electronics ${gr('teRev')} in FY26, +14% in Q1FY27, against passenger-vehicle output up 6-7%`, '**Yes, in sales**'],
      ['Health-care spending', `Health Care ${gr('hcRev')} in FY26, +23.5% in Q1FY27`, '**Yes, under Solventum\'s licence**'],
      ['Household brands, e-commerce', `Consumer ${gr('coRev')} in FY26, +13% in Q1FY27`, '**Yes**'],
      ['Making more in India', `${sh(F26.finishedGoods)}% of revenue is made locally; capex only ₹${n0(F26.capex)} cr a year`, '**Slow**'],
      ['Conversion into profit', 'Q1FY27 profit before one-offs fell 4% on 19% sales growth', '**Not at today\'s exchange rate**'],
    ], source: 'AR FY26; Q1FY27 results' } },
  ],
};

const FYS = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const parent = {
  id: 'parent', nav: 'The parent\'s share', kicker: '3M Company', title: 'The parent takes little in royalty; it earns through product sales and fees',
  blocks: [
    { p: `**Royalty.** 3M India pays its parent 3.25% of sales on goods it manufactures, and nothing on goods it resells, since 1-Apr-2023. The shareholder notice says 3M Company charges most group companies 7%. Royalty to 3M Company was ₹${n1(RP.royalty3M.FY26)} cr in FY26 (${n1(RP.royalty3M.FY26 / F26.revenue * 100)}% of revenue). The profit and loss account shows ₹${n1(RP.royaltyPL.FY26)} cr; we believe the difference is mainly the 4% royalty on Solventum licences and tax on it.` },
    { p: `**Management fees** were ₹${n1(F26.mgmtFee)} cr, flat for five years while revenue grew 53%. **Purchases** matter most: ₹${n0(RP.purchases.FY26)} cr from 3M group companies, ${sh(RP.purchases.FY26)}% of revenue, led by 3M Company (₹${n0(RP.purchases3M)} cr) and 3M Singapore (₹${n0(RP.purchasesSingapore)} cr). The price of those goods is set within the group, which is why tax and customs authorities have challenged it (see Earnings quality). Shareholders approved FY27 limits of ₹${RP.limitsFY27.threeM} cr with 3M Company, ₹${RP.limitsFY27.singapore} cr with 3M Singapore and ₹${RP.limitsFY27.royalty} cr of royalty in March 2026.` },
    { pair: [
      { type: 'column', title: 'Royalty and management fees: 4.5% of revenue in FY26', unit: '₹ crore (profit and loss account)', x: FYS, series: [{ name: 'Royalty', values: FYS.map(y => RP.royaltyPL[y]), fmt: 'num' }, { name: 'Management fees', values: FYS.map(y => RP.mgmtFee[y]), fmt: 'num' }], labels: 'all', source: 'Annual reports FY23-FY26' },
      { type: 'column', title: 'Purchases from 3M group: flat as sales grew', unit: '₹ crore', x: FYS.slice(1), series: [{ name: 'Purchases from the group', values: FYS.slice(1).map(y => RP.purchases[y]), fmt: 'num' }], labels: 'all', source: 'Annual reports; FY23-24 standalone as filed; Solventum companies excluded from 1-Apr-2024' },
    ] },
    { callout: '**So what:** the royalty is less than half of what most 3M affiliates pay, and fees have not grown with sales. The risk is that the parent sets the terms and can ask to change them.' },
  ],
};
module.exports = { business, history, industry, tailwind, parent };

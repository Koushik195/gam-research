// Cupid report, part 3: product lines and our build, costs and margins, competitive advantage.
const X = require('./CUPID.ctx');
const { C, D, F, AS, BL, LINES, LBL, build, fmcgShare, n0, n1, FY26, SQ, Q1 } = X;
const PM = C.productMix;
const g = l => BL.growth[l].map(v => `+${v}%`).join(' / ');

const segments = {
  id: 'segments', nav: 'Product lines', kicker: 'Product lines', title: `Product lines: we model revenue of {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} ₹ cr, with FMCG rising to ~${Math.round(fmcgShare[2])}% of the total`,
  blocks: [
    { p: `The company discloses an indicative split once a year and no quarterly split, so we build revenue from the FY26 mix with our own growth rates. ${BL._note}` },
    { exhibit: { type: 'table', title: 'Our product build (₹ crore)', head: ['Line', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Growth FY27-29E', 'Why'], wide: [6], rows: [
      ...LINES.map(l => [LBL[l], n1(BL.base[l]), ...build.map(r => n0(r[l])), g(l), BL[`_${l}Why`] || '']),
      { hl: true, cells: ['**Revenue**', `**${n1(FY26.revenue)}**`, ...build.map(r => `**${n0(r.rev)}**`), '{{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}', 'Checked against the model in CUPID.ctx.js'] },
      ['Management (Aug-2026)', '', '725-750', n0(C.guidance.aug26.FY28.revenue), n0(C.guidance.aug26.FY29.revenue), '', 'AR FY26 chairman\'s letter'],
    ], source: 'Company presentations; GAM Research estimates' } },
    { pair: [
      { type: 'column', title: 'Revenue by line: FMCG becomes the largest line by FY29E on our numbers', unit: '₹ crore', x: ['FY26', ...F.years], series: ['male', 'female', 'ivd', 'fmcg'].map(l => ({ name: LBL[l], values: [Math.round(BL.base[l]), ...build.map(r => Math.round(r[l]))], fmt: 'num' })), labels: 'none', source: 'GAM Research' },
      { type: 'column', title: 'Revenue by quarter: ₹39 cr to ₹155 cr in two years', unit: 'Revenue (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.revenue), fmt: 'num' }], labels: 'all', source: 'Screener.in consolidated; Q1FY27 results' },
    ] },
    { callout: `**So what:** our FY27E is ~3-6% below the guidance range, our FY28E ~16% below and FY29E ~25% below. The gap is almost all FMCG and the Palava ramp: we assume both happen, more slowly than management says. If Baazar stores do not sell ~₹150 cr of Cupid products in FY27, FY27E revenue would be closer to ₹${n0(F.sales[0] - 150)} cr.` },
  ],
};

const costs = {
  id: 'costs', nav: 'Costs & margins', kicker: 'Costs', title: `Costs: materials are 41% of revenue; operating leverage on employees and overheads took the margin from 23% to ${Q1.ebitdaMarginPct}%`,
  blocks: [
    { exhibit: { type: 'table', title: 'FY26 cost structure (₹ crore, consolidated)', head: ['Cost', 'FY26', '% of revenue', 'FY25', 'Comment'], wide: [4], rows: [
      ['Raw materials and inventory change', n1(FY26.rawMaterial), `${n1(FY26.rawMaterial / FY26.revenue * 100)}%`, '67.3', 'Natural-rubber latex, nitrile, packaging; crude-linked inputs; >6 months of stock held'],
      ['Employees', n1(FY26.employee), `${n1(FY26.employee / FY26.revenue * 100)}%`, '29.2', 'Up 9% while revenue doubled'],
      ['Other expenses', n1(FY26.otherExp), `${n1(FY26.otherExp / FY26.revenue * 100)}%`, '45.3', 'Power, freight, testing, selling'],
      { hl: true, cells: ['**EBITDA**', `**${n1(FY26.ebitda)}**`, `**${FY26.ebitdaMarginPct}%**`, '**41.7**', 'FY25 margin 22.7%'] },
    ], source: 'Q4FY26 presentation slide 19 (15-May-2026)' } },
    { pair: [
      { type: 'line', title: 'Cost lines as % of revenue by quarter: employees and overheads fell, materials did not', unit: '% of revenue', x: SQ.map(q => q.q), series: [{ name: 'Materials', values: SQ.map(q => q.materialPct), fmt: 'pct0' }, { name: 'Employees', values: SQ.map(q => q.employeePct), fmt: 'pct0' }, { name: 'Other expenses', values: SQ.map(q => q.otherPct), fmt: 'pct0' }], labels: 'last', source: 'Screener.in consolidated quarterly cost schedule' },
      { type: 'line', title: 'EBITDA margin: our path vs history', unit: 'EBITDA margin (%)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'EBITDA margin', values: [...['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => Math.round(X.A.ebitdaMargin[X.ix(y)] * 10) / 10), ...F.ebitdaMargin], fmt: 'pct' }], labels: 'all', min: 0, max: 45, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**What we assume:** ${X.AJ._marginWhy}` },
  ],
};

const scoreTxt = s => ({ 5: 'Strong', 4: 'Good', 3: 'Moderate', 2: 'Weak', 1: 'Very weak' }[s]);
const MOAT = [
  { factor: 'Regulatory gate (prequalification)', score: 4, note: 'WHO/UNFPA prequalified for male and female condoms; USFDA 510(k); CE-IVDR kits. Takes years to earn and must be kept through audits.' },
  { factor: 'Scarcity in female condoms', score: 4, note: 'One of very few qualified makers; supplied to 50+ countries; nitrile variant in development against a single incumbent.' },
  { factor: 'Customer relationships', score: 3, note: 'Repeat tenders and a long-term PFSCM contract; but buyers are few, large and re-tender regularly.' },
  { factor: 'Cost and scale', score: 2, note: 'Small next to Karex and Chinese makers; Palava will help. Materials are 41% of revenue and partly crude-linked.' },
  { factor: 'Brands and distribution in India', score: 2, note: 'FMCG launched FY24; 1.5 lakh outlets reached but against Mankind, Reckitt, TTK and HLL in condoms and much larger personal-care companies.' },
  { factor: 'Pricing power', score: 3, note: 'A 10% export price increase stuck in Q1FY27; tender prices are set competitively each cycle.' },
];
const avg = MOAT.reduce((s, r) => s + r.score, 0) / MOAT.length;
const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat: narrow but real in certified institutional supply; none yet in branded FMCG',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'Score (1-5)'], wide: [1], rows: MOAT.map(r => [r.factor, r.note, `**${r.score}** ${scoreTxt(r.score)}`]), source: 'AR FY26; company presentations (Aug-2025, Jan-2026, May-2026); Sahi and Ventura on Q1FY27 pricing; GAM Research (scores are ours)' } },
    { callout: `**Verdict: narrow (average score ${n1(avg)} of 5).** ${D.moat} The certificate protects margins on what Cupid wins; it does not guarantee how much it wins. That is why the competitive-position flag is AMBER.` },
  ],
};

module.exports = { segments, costs, moat };

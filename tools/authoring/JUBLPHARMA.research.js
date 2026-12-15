// Jubilant Pharmova report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in
// JUBLPHARMA.ctx.js / JUBLPHARMA.val.js. Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./JUBLPHARMA.val');
const { F, V, n0, n1, pc, SQ, Q1, FY26, price, rating, ST, YRS, SM, segShare, medTp, maxTp, SENS, HEV, sBase, HB, shortDate, peFy28, ndCo, derateEv, PEER_SET, shortName, SECTOR_EV, byBase } = X;
const P2 = require('./JUBLPHARMA.part2'), P3 = require('./JUBLPHARMA.part3'), P4 = require('./JUBLPHARMA.part4'), P5 = require('./JUBLPHARMA.part5'), P5b = require('./JUBLPHARMA.part5b'), P6 = require('./JUBLPHARMA.part6');
const QL = SQ.map(q => q.q), qm = k => SQ.map(q => Math.round(q[k + 'Ebitda'] / q[k + 'Rev'] * 1000) / 10);

const cover = {
  headline: `The parts are worth more than the group: radiopharma and US injectables should recover from Montreal's FDA problems, and we value the seven businesses at {{dcf.tp|inr}}`,
  lead: `Jubilant Pharmova earns most of its money in North America: radiopharmaceuticals made in Montreal and sold through its own US radiopharmacies, allergy extracts and contract sterile injectables made in Spokane, plus drug-discovery services, API and generics in India. FY26 revenue was ₹${n0(FY26.revenue)} cr (+14%). Its Montreal plant has been under FDA remediation since 2025 and received a warning letter in Q1FY27, so the high-margin SPECT kits ran short: Q1FY27 EBITDA fell 12% and profit 46%. Meanwhile it is spending ~₹1,650 cr a year on new capacity, mainly Spokane Lines 3 and 4. We expect EPS of ₹${n1(F.eps[0])} in FY27E, then ₹${n1(F.eps[1])} and ₹${n1(F.eps[2])} as SPECT supply returns and Spokane fills. Like ICICI Direct, the one broker that publishes its method, we value each business separately: its segment multiples, moved by the pharma sector's +${SECTOR_EV}% re-rating, on Sep-28E numbers give **{{dcf.tp|inr}}, ${rating}** (bull {{scen.bull.tp|inr}}, bear {{scen.bear.tp|inr}}). That is above every street target we found (highest ₹${n0(maxTp)}).`,
  arguments: [
    { h: 'Three good niches, one bad plant', p: `Radiopharmaceuticals (₹${n0(1178)} cr, 41% margin in FY26, 47-50% before Montreal's problems), allergy (35%) and Spokane injectables (27%) earned ~₹1,220 cr of the ₹${n0(FY26.ebitdaCompany)} cr FY26 EBITDA. Montreal's contract line lost ~₹150 cr in FY26 and ~₹72 cr in Q1FY27, and its FDA status keeps SPECT kits short until H2FY27 (company).` },
    { h: 'FY28 is the earnings year', p: `Spokane revenue rose 48% in FY26; Line 3 adds US$60-80 m in FY27 and Lines 3+4 peak at US$160-180 m. With SPECT back and Montreal losses shrinking, we forecast EBITDA of ₹{{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr for FY27-29E. Capex falls from FY28 and net debt (company basis) peaks at ~₹${n0(ndCo[1])} cr at Mar-27.` },
    { h: 'Governance and accounting: AMBER', p: 'Exceptional items in every year since FY22, ₹4,040 cr of work in progress, two CFO departures in eight months, a promoter-group sale of ~3% in Jun-2025 (disclosed), and an FDA warning letter. A majority-independent board, a clean audit opinion and detailed segment disclosure on the other side.' },
    { h: 'Valuation: cheap on the parts, not on the group', p: `Radiopharma at ${SM.rpharm.base}x and CDMO at ${SM.cdmo.base}x Sep-28E EBITDA are ${Math.round(segShare('rpharm') + segShare('cdmo'))}% of our business value. On group multiples the stock is not cheap: ${n1(X.P.JUBLPHARMA.evEbitda)}x trailing EV/EBITDA vs a ${n1(HEV.med)}x median, and its own history would give only ~₹${n0(SENS.groupEv)}. At ${n1(peFy28)}x FY28E EPS it is below its ${n1(HB.med)}x forward P/E median.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin (Screener basis)', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹; history reported)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Governance', v: 'AMBER' },
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): first SPECT kit releases from Montreal and the size of the Montreal loss.',
    'FDA response to Jubilant\'s warning-letter reply for Montreal; full SPECT availability in H2FY27 (company).',
    'Spokane Line 3: FDA approvals for commercial products (late FY27); Line 4 technology transfers from Q4FY27.',
    'MIBG (I-131) NDA filing in H2FY27; new PET/SPECT launches from contract makers in FY28-29.',
    'Capex and net debt: whether FY27 capex stays near FY26\'s ₹1,668 cr and net debt peaks this year.',
  ],
};

const sortedPeers = [...PEER_SET].sort((a, c) => derateEv[c] - derateEv[a]);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue ₹${n0(Q1.revenue)} cr in Q1FY27, +17%`, unit: 'Revenue (₹ crore), quarterly, company', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.consRev), fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Company decks' },
      { type: 'line', title: 'Radiopharma margin: 47% → 34% as SPECT kits ran short', unit: 'EBITDA margin (%), quarterly', x: QL, series: [{ name: 'Radiopharmaceuticals', values: qm('rpharm'), fmt: 'pct' }, { name: 'Allergy', values: qm('allergy'), fmt: 'pct' }, { name: 'CDMO injectables', values: qm('cdmo'), fmt: 'pct' }], labels: 'last', min: 0, max: 60, source: 'Company decks' },
    ] },
    { pair: [
      { type: 'column', title: 'CDMO injectables: Spokane grows, Montreal loses', unit: 'Revenue (₹ crore), quarterly', x: QL, series: [{ name: 'CDMO sterile injectables', values: SQ.map(q => q.cdmoRev), fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Company decks' },
      { type: 'column', title: 'EPS before one-offs: a trough, a recovery, a dip, then growth', unit: 'EPS (₹); FY27-29E = GAM', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'EPS', values: [2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029].map(y => Math.round(byBase[y] * 10) / 10), fmt: 'n1' }], labels: 'all', highlight: 'FY26', source: 'Company (normalised PAT); GAM' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(peFy28)}x FY28E today vs a ${n1(HB.med)}x median`, unit: 'Price ÷ next full-year EPS before one-offs (x), every fifth week; trough years out', x: sBase.map(x => x[0]), series: [{ name: 'Forward P/E', values: sBase.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }], source: 'Screener.in weekly prices; company normalised EPS to FY26, GAM FY27-28E' },
      { type: 'hbar', title: `Pharma EV/EBITDA re-rated (+${SECTOR_EV}%)`, unit: 'Trailing EV/EBITDA at the 30-Sep-2026 close vs five-year median (%)', x: [...sortedPeers.map(shortName), 'Jubilant Pharmova'], series: [{ name: 'vs median', values: [...sortedPeers.map(s => Math.round(derateEv[s] * 10) / 10), Math.round(derateEv.JUBLPHARMA * 10) / 10], fmt: 'pct' }], labels: 'all', highlight: 'Jubilant Pharmova', source: 'Screener.in EV multiple series, scaled to NSE closes (asof-peers.js)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', text: 'CMP' }], source: 'Broker summaries (Jan-Aug 2026); GAM' },
      { type: 'hbar', title: 'Sum of the parts: where the value is', unit: '₹ per share, base case', x: Object.keys(X.segPs).map(s => P2.SHORT[s]), series: [{ name: 'Value', values: Object.values(X.segPs).map(Math.round), fmt: 'num' }], labels: 'all', source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P3.radio, P3.cdmo, P3.allergy, P3.crdmo, P3.moat, p.financials, p.capital, P4.guidance, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5b.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

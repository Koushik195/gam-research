// Garden Reach Shipbuilders report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, order book & the NGC, engineering lines & expansion, moat, Q1FY27, earnings quality, ownership, governance, forecasts,
// street, valuation, verdict, glossary, statement notes). Shared inputs in GRSE.ctx.js / ctx2.js. Forecast and valuation figures
// are live tokens ({{...}}) that follow assumptions.json.
const X = require('./GRSE.ctx');
const { C, F, V, A, n0, n1, pc, SQ, QL, b, price, OWN, OWNB, MULT, ALT, altTp, epsSep, sector, rating, latest, medTp, fwdNow, fwdAll, mv, BL, YRS, netCashPs27, withEps } = X;
const P2 = require('./GRSE.part2'), P3 = require('./GRSE.part3'), P4 = require('./GRSE.part4'), P5 = require('./GRSE.part5'), P6 = require('./GRSE.part6');
const peMult = MULT.base, OB = C.orderBook.history, obEnd = OB.at(-1)[1];
const icici = withEps.find(s => /ICICI/.test(s.broker));

const cover = {
  headline: 'A good warship yard at the top of its earnings cycle: the frigates are almost done, the corvette order that replaces them is unsigned, and the price assumes it all goes right',
  lead: `Garden Reach Shipbuilders (GRSE) is the Navy's Kolkata yard for frigates, corvettes and patrol, survey and research ships. Revenue rose six-fold in five years to ₹${n0(A.sales[b])} cr in FY26 as the P-17A frigates and the anti-submarine craft reached their delivery years; both finish in FY27. On 30-Sep-2026 the order book was ₹${n0(obEnd)} cr (1.8x revenue, the lowest in ten years) and the ~₹33,000 cr Next Generation Corvette order, where GRSE has been the lowest bidder since 2025, was still unsigned; in its design years it books only 3-5% of its value a year. We forecast revenue of ₹{{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr and EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} (FY27-29E): a peak in FY27, then a dip, ~35-40% below the street's FY28E. The street values GRSE on **P/E on FY28E (35-40x)**, median target ₹${n0(medTp)}. Applying **${peMult}x** (GRSE's ${n1(OWN.med)}x forward-P/E median since 2021, raised ${pc(sector)} for the defence sector) to **Sep-28E EPS of ₹${n1(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Flag: the stock re-rated from 8-20x forward earnings (2021-mid 2024) to 25-58x since; the post-2024 window gives ${ALT.postBreak}x and ₹${n0(altTp.postBreak)}, still a SELL. Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}; DCF ₹${n0(Math.round(mv('dcf').value / 10) * 10)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}} (net cash ~₹${n0(netCashPs27)} a share).`,
  arguments: [
    { h: 'A capable, customer-funded warship yard', p: 'First Indian yard to deliver 100 warships; P-17A frigates delivered ahead of schedule; the only Indian yard building specialised research vessels. The Navy pays as it builds: ₹5,751 cr of customer advances at Mar-2026, no debt, a 32% ROE and interest on the float (a quarter of pre-tax profit).' },
    { h: 'But FY27 is the peak of this cycle', p: `The last P-17A frigate (₹4,519 cr left) and four ASW craft (₹1,815 cr) finish in FY27; what remains (patrol vessels, research ships, German multipurpose vessels) is ~₹7,400 cr. The NGC (~₹33,000 cr) has slipped for over a year and books 3-5% a year in design. Management declined to say FY28 revenue would not dip (12-May-2026). We forecast FY28E revenue {{F.salesGrowth.1|chg}}.` },
    { h: 'Thin margins, flattered by write-backs', p: `EBITDA margin (before other income) was 6.5-8.3% in FY24-25 and ${n1(A.ebitdaMargin[b])}% in FY26, helped by contract re-estimates (₹62.6 cr, AR note 48); Q1FY27 was 8.2%. Antique puts the sustainable level at 9.5-10%. Tendered naval work and commercial ships give no pricing power; a 15-20% wage revision is due.` },
    { h: 'Valuation: the rule says SELL, and so do most sensitivities', p: `At ₹${n0(price)} GRSE trades at ${n1(fwdNow)}x our FY28E EPS. Its forward P/E was 8-20x until mid-2024 and ${n1(OWNB.med)}x median since Apr-2024; the rule gives ${peMult}x and {{dcf.tp|inr}}. The post-2024 window gives ₹${n0(altTp.postBreak)}; the street's ${X.stMult}x on our EPS ₹${n0(X.tpAt(X.stMult))}. Only the street's earnings (ICICI Direct FY28E ₹${n1(icici.eps.FY28E)}) at the street's multiple support the price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Next Generation Corvettes (~₹33,000 cr, GRSE L1): contract signing ("this quarter", CMD, 6-Aug-2026) and the size of the advance.',
    'Q2FY27 results (due by mid-November 2026): delivery of the last P-17A frigate (targeted by Nov-2026) and the four remaining ASW craft through FY27.',
    'Naval tenders: P-17B frigates (AoN ₹70,000 cr), fast interceptor craft and follow-on FACs (~₹3,500 cr each), Coast Guard NGOPVs (~₹2,500 cr); MCMV and LPD RFPs expected in CY2026.',
    'Approvals for the Raichak and Gujarat greenfield yards (expected in CY2026) and their capex.',
    'Commercial tenders from PSU demand aggregation (ONGC PSVs already at LoI; MR tankers, VLGCs with partner yards).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue x6 since FY21; we expect FY27 to be the peak for now', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'EPS: ₹65 in FY26, ~₹47-66 to FY29E on our numbers', unit: 'EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Order book: ₹25,111 cr (Mar-23) to ₹13,596 cr (Jun-26)', unit: 'Order book at period end (₹ crore)', x: OB.map(o => o[0].replace(/^\d+-/, '')), series: [{ name: 'Order book', values: OB.map(o => o[1]), fmt: 'num' }], labels: 'all', source: 'ICICI Direct (Mar-23); company calls and AR FY26' },
      { type: 'stacked', title: 'Our revenue build: the NGC starts slowly', unit: "Revenue by source (₹ '000 crore)", x: ['FY26', ...YRS], series: [['existingBook', 'Existing order book'], ['ngc', 'Next Generation Corvettes'], ['newOrders', 'Other new orders']].map(([k, nm]) => ({ name: nm, values: ['FY26', ...YRS].map(y => Math.round(BL[y][k] / 100) / 10), fmt: 'n1' })), labels: 'none', source: 'GAM Research estimates; FY26 reported' },
    ] },
    { pair: [
      { type: 'line', title: 'Quarterly EBITDA margin: 5-17%, 8.2% in Q1FY27', unit: 'EBITDA margin, excl. other income (%)', x: QL, series: [{ name: 'EBITDA margin', values: SQ.map(q => q.opm), fmt: 'pct0' }], labels: 'all', min: 0, max: 20, source: 'Screener.in (standalone quarters)' },
      { type: 'column', title: 'Cash ~₹3,400-4,300 cr since FY23, mostly customer money', unit: '₹ crore (year end)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Cash and bank', values: [-4, -3, -2, -1, 0].map(k => A.cash[b + k]), fmt: 'num' }], labels: 'all', source: 'Screener.in (standalone)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: 8-20x to mid-2024, ${n1(OWNB.med)}x since Apr-2024, ${n1(OWN.med)}x median since 2021`, unit: 'Price ÷ next full-year EPS (x)', x: [...fwdAll.map(x => x[0]), X.ASOF], series: [{ name: 'Forward P/E', values: [...fwdAll.map(x => x[1]), Math.round(fwdNow * 10) / 10], fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median since 2021: ${n1(OWN.med)}x` }, { v: OWNB.med, text: `Since Apr-2024: ${n1(OWNB.med)}x` }], source: 'Screener.in prices (5-weekly samples plus the 30-Sep-2026 close); actual EPS, GAM estimates for FY27-28E.' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (May-Aug 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press reports (May-Aug 2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.orders, P3.expansion, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

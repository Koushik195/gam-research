// Nava report, part B: cover, the story in charts, and the merger of the part files (business, history, industry, Zambia,
// India, growth, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, risks, glossary,
// statement notes). Shared inputs in NAVA.ctx.js; forecast and valuation figures are live tokens that follow assumptions.json.
const X = require('./NAVA.ctx');
const { F, V, SA, yr, A26, A, ia, CB, n0, n1, n2, pc1, price, MULT, OWN, FAC, rating, SP, shares, ebParts, impliedX, mv, zb, X: MX } = X;
const P2 = require('./NAVA.part2'), P2B = require('./NAVA.part2b'), P3 = require('./NAVA.part3'), P4 = require('./NAVA.part4'), P4B = require('./NAVA.part4b'), P5 = require('./NAVA.part5'), P6 = require('./NAVA.part6');
const ps = re => Math.round(SP.find(p => re.test(p.name))?.perShare || 0);
const fy = ['FY23', 'FY24', 'FY25', 'FY26'], fy5 = ['FY22', ...fy];
const opM = f => Math.round(yr(f).melOpEbUsd / yr(f).melOpRevUsd * 100);

const cover = {
  headline: 'A good Zambian power plant, priced as if its only customer can never miss a payment again: SELL',
  lead: `Nava owns 65% of Maamba, a 300 MW mine-mouth coal plant in Zambia that sells its output in dollars to the state utility ZESCO and earned ~${Math.round(X.zamShare('FY26'))}% of FY26 operating EBITDA; around it sit 414 MW of Indian merchant power, silico-manganese smelters and new sugar and avocado projects in Zambia. ZESCO's arrears (US$490 m collected since the Dec-2022 award) turned a stock that traded at 2-4x EBITDA into one at ~9x. A second 300 MW unit and 100 MW of solar, both sold to ZESCO, lift our EBITDA to ₹${n0(F.ebitda[2])} cr by FY29E. But at ₹${n0(price)} the stock already pays ${n1(impliedX)}x Sep-28E EBITDA for that growth; on its own five-year median (${MULT.base}x) the parts are worth {{dcf.tp|inr}} after ZCCM-IH's 35% and the build-out debt.`,
  arguments: [
    { h: 'Maamba works; its customer is the risk', p: `Maamba has run at ~90% load factor every year since FY19 and earned US$${n1(yr('FY26').melOpEbUsd)} m of operating EBITDA in FY26 (before credit-loss write-backs and other income). The arrears are almost gone (US$13.4 m on 14-Aug-2026). But the operating margin has slipped from ${opM('FY23')}% (FY23) to ${opM('FY26')}% (FY26) and ~50% in Q1FY27 on kwacha-driven costs, and Phase II and the solar plant double the group's exposure to the same buyer.` },
    { h: 'Growth is real, and back-ended', p: `Zambia's EBITDA (100%) goes from ₹${n0(A26.zamEb)} cr (FY26) to ₹${zb.map(r => n0(r.eb)).join(' / ')} cr in FY27-29E as solar starts (Oct-2026) and Phase II follows (guided Q2FY28, already six months later than guided in May). Capex of ₹${n0(F.capex.reduce((s, x) => s + x, 0))} cr over FY27-29E (incl. ~US$${['sugar', 'avocado'].reduce((s, k) => s + X.ZB.capexUsd[k].reduce((a, b) => a + b, 0), 0)} m of sugar and avocados) turns ₹1,297 cr of net cash into net debt. Our EPS: ₹${F.eps.map(n1).join(' / ')} against ₹${n1(MX.EPSA[2026])} in FY26 before one-offs.` },
    { h: 'Reported profit is not the signal', p: `Credit-loss write-backs (₹137-195 cr a year in FY24-FY26) flattered profit; the kwacha deferred-tax charge (₹262 cr in FY26) and the end of Maamba's tax holiday hurt it. Before one-offs, EPS was ₹${[2022, 2023, 2024, 2025, 2026].map(y => n1(MX.EPSA[y])).join(' / ')} in FY22-FY26: flat, not the rise reported profit suggests. ZCCM-IH takes 35% of Zambia, and dividends pay tax again in India.` },
    { h: 'Valuation: the post-award multiple is assumed permanent', p: `${MULT.base}x Sep-28E EBITDA (Nava's own forward median ${n2(OWN.med)}x since Apr-2021 × the nine Power peers' ${pc1(FAC.ev)} move) on Zambia, India and ferro alloys, agribusiness at cost, less net debt and ZCCM-IH's 35%, gives {{dcf.tp|inr}} ({{dcf.upside|chg}}). Both cross-checks sit below the price: P/E ₹${n0(mv('pe').value)}, DCF ₹${n0(mv('dcf').value)}. Only the multiple since 2024 (8x) justifies the price. **${rating}.**` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (ECL write-backs, kwacha deferred tax)', v: 'AMBER' },
    { k: 'Governance (family-run; related-party EPC)', v: 'AMBER' },
    { k: 'Earnings momentum (Q1FY27 owners\' profit −10%)', v: 'AMBER' },
    { k: 'Balance sheet (low debt; one Zambian buyer)', v: 'AMBER' },
    { k: 'Valuation (vs own history and cash flows)', v: 'RED' },
  ],
  catalysts: [
    'Maamba solar 100 MW: commissioning guided for end-September 2026; first full quarter in Q3FY27.',
    'Q2FY27 results (due by mid-November 2026): Maamba margin and receivables, the kwacha, Indian merchant prices.',
    'Phase II 300 MW: synchronisation of the first unit (guided Q2FY28); any further slip or cost change.',
    'Zambia after the 13-Aug-2026 election: ZESCO tariffs and payments, the IMF programme, tax on mining and power.',
    'Capital allocation: Nava Global dividends and buybacks, the US$100 m sugar loan, any new Nava buyback.',
  ],
};

const segX = [...fy, ...F.years], segV = (k, kk) => [...fy.map(f => Math.round(yr(f)[kk])), ...F.seg[k].adjEbitda.map(Math.round)];
const cbs = (...ks) => CB.map(c => Math.round(ks.reduce((s, k) => s + c[k], 0)));
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 6 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'EBITDA before other income and ECL: Zambia does the work', unit: 'Segment EBITDA (₹ crore)', x: segX, series: [{ name: 'Zambia (100%)', values: segV('zam', 'zamEb'), fmt: 'num' }, { name: 'India power, services, corporate', values: segV('inp', 'inpEb'), fmt: 'num' }, { name: 'Ferro alloys', values: segV('fap', 'fapEb'), fmt: 'num' }, { name: 'Agri and others', values: segV('oth', 'othEb'), fmt: 'num' }], labels: 'none', source: 'AR FY23-FY26 (Maamba US$ accounts, segment notes); GAM estimates. India = the residual.' },
      { type: 'line', title: 'Maamba operating EBITDA margin: drifting down', unit: 'Operating EBITDA ÷ operating revenue (%, US$ basis)', x: fy, series: [{ name: 'Maamba', values: fy.map(opM), fmt: 'pct0' }], labels: 'all', min: 30, max: 70, source: 'AR FY24, AR FY26; GAM (before other income and ECL write-backs). Q1FY27 ~50%; we use 48%.' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: reported vs before one-offs', unit: 'EPS (₹, split-adjusted; FY27-29E GAM)', x: [...fy5, ...F.years], series: [{ name: 'Before one-offs', values: [...fy5.map(f => Math.round(MX.EPSA[2000 + +f.slice(2)] * 10) / 10), ...F.eps.map(e => Math.round(e * 10) / 10)], fmt: 'n1' }, { name: 'Reported', values: [...fy5.map(f => Math.round(A.eps[ia(f)] * 10) / 10), ...F.eps.map(e => Math.round(e * 10) / 10)], fmt: 'n1', grey: true }], labels: 'none', source: 'Company filings; GAM (one-offs: ECL, FX, kwacha tax items, exceptional items)' },
      { type: 'stacked', title: `Capex: ₹${n0(F.capex[0])} cr in FY27E, mostly Zambia`, unit: 'Capex (₹ crore)', x: F.years, series: [{ name: 'Phase II and solar', values: cbs('phase2', 'solar'), fmt: 'num' }, { name: 'Sugar and avocados', values: cbs('sugar', 'avocado'), fmt: 'num' }, { name: 'Maintenance', values: cbs('maintenance'), fmt: 'num', grey: true }], labels: 'none', source: 'GAM estimates (capexBuild)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: median ${n1(OWN.med)}x; our ${MULT.base}x`, unit: 'EV ÷ next year\'s operating EBITDA (x)', x: MX.evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: MX.evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (ours ${MULT.base}x)` }, { v: OWN.p75, text: `75th ${n1(OWN.p75)}x` }, { v: OWN.p25, text: `25th ${n1(OWN.p25)}x` }], source: 'Screener.in prices and March balance sheets (EV incl. minorities); GAM FY27-28E' },
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} (₹ per share)`, unit: '₹ per share', x: ['Zambia (100%)', 'India power and services', 'Ferro alloys', 'Agri at cost', 'Net debt (Sep-27E)', 'ZCCM-IH 35%'], series: [{ name: '₹/share', values: [/^Zambia/, /^India/, /^Ferro/, /^Avocado/, /net debt/, /ZCCM/].map(ps), fmt: 'num' }], labels: 'all', source: `GAM Research. Sep-28E EBITDA ₹${n0(ebParts)} cr × ${MULT.base}x; ${n2(shares)} cr shares.` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2B.zambia, P3.india, P3.growth, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4B.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

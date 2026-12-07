// Vodafone Idea report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, subscribers and ARPU, funding and government dues, moat, Q1FY27, earnings quality, ownership,
// governance, forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in IDEA.ctx.js; forecast
// and valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./IDEA.ctx');
const { F, V, A, QS, Q1, n0, n1, price, mv, OWN, MULT, sectorMv, rating, medTp, opsSep, fwdEvNow, SP, evRows, ST, shares, cashEb } = X;
const P2 = require('./IDEA.part2'), P3 = require('./IDEA.part3'), P4 = require('./IDEA.part4'), P5 = require('./IDEA.part5'), P6 = require('./IDEA.part6');
const ps = name => SP.find(p => p.name.startsWith(name))?.perShare || 0;
const perK = v => (v * MULT.base / shares).toFixed(2); // ₹ a share per ₹v cr of Sep-28E EBITDA

const cover = {
  headline: 'Survival is no longer the question; the price already assumes a tariff increase: HOLD',
  lead: `Vodafone Idea is India's third mobile operator: 193 mn customers, ₹44,873 cr of FY26 revenue and ₹1.93 lakh cr of borrowings, almost all owed to the government (spectrum and AGR dues) or to lessors. In FY25-26 the state turned ₹36,950 cr of dues into equity (it owns 49%) and cut the AGR bill from ₹87,695 cr to ₹64,046 cr, payable mostly in FY36-FY41; promoters added ₹4,730 cr of warrants; ARPU rose 10% to ₹195 and net additions turned positive in Q1FY27. But the business still loses ~₹19,000 cr a year, the ₹25,000 cr bank loan was not closed by 30-Sep, and spectrum instalments rise to ~₹27,000 cr in FY29. On ${MULT.base}x Sep-28E EBITDA of ₹${n0(opsSep)} cr (the stock's own forward median of ${n1(OWN.med)}x since 2021, with telecom peers ${sectorMv >= 0 ? '+' : '−'}${Math.abs(sectorMv).toFixed(1)}% vs their five-year medians), less ~₹2.0 lakh cr of net debt, we get **{{dcf.tp|inr1}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Street median ₹${n1(medTp)}. Bull {{scen.bull.tp|inr1}}; bear {{scen.bear.tp|inr1}}.`,
  arguments: [
    { h: 'The government has chosen to keep three private operators', p: 'Two conversions of dues into equity (Feb-2023, Apr-2025), a Cabinet freeze of AGR dues (31-Dec-2025) and a 27% cut by DoT\'s committee (30-Apr-2026) took ~₹1.1 lakh cr off what Vi owes (₹16,133 cr and ₹36,950 cr converted, ₹55,622 cr written back). Ratings on its bank facilities rose to A- (CRISIL May-2026; ICRA Jun-2026, from BBB in Mar-2026). The going-concern debate that set the price for five years is largely over.' },
    { h: 'Operations are finally moving the right way, slowly', p: `Customer ARPU ₹${Q1.arpu} in Q1FY27 (+10% YoY, 20 straight quarterly rises), 4G/5G customers ${n1(Q1.subs4g)} mn, ~15,600 sites added in a year, 5G in 200+ cities, churn down 24 bp. Revenue grew 6% and EBITDA 9% YoY. But Vi still has ~4% monthly churn, 87% 4G coverage and 34% of customers on 2G.` },
    { h: 'The cash gap is closed only on paper', p: `Management needs ₹45,000 cr of capex and ~₹49,000 cr of spectrum payments in FY27-29 and plans to fund them by tripling cash EBITDA plus ₹35,000 cr of bank facilities. We forecast cash EBITDA of ~₹${n0(Math.round(cashEb[2] / 100) * 100)} cr in FY29E (FY26 ₹9,217 cr): without a tariff increase and the bank loan, more equity or another conversion of dues follows, and each one dilutes.` },
    { h: 'Valuation: the market already pays for the recovery', p: `At ₹${n1(price)} Vi trades at ${n1(fwdEvNow)}x FY28E EBITDA (EV incl. all government dues and leases), close to its own forward median (${n1(OWN.med)}x); on trailing EBITDA it is ${n1(X.P.IDEA.evEbitda)}x against Bharti's ${n1(X.P.BHARTIARTL.evEbitda)}x. Leverage cuts both ways: each ₹1,000 cr of Sep-28E EBITDA is ~₹${perK(1000)} a share, so a 10% tariff increase is worth a lot and a missed one costs as much. The DCF (${mv('dcf').value < 0 ? '−₹' + n1(-mv('dcf').value) : '₹' + n1(mv('dcf').value)} a share) says cash flows alone do not cover the debt.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA (₹ cr)', 'ebitda', 'num'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['Capex (₹ cr)', 'capex', 'num']],
  flags: [
    { k: 'Accounting (AGR gain, CLAM fair value, Ind AS 116)', v: 'AMBER' },
    { k: 'Governance (government 49% holder, promoter support)', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'RED' },
    { k: 'Balance sheet and funding', v: 'RED' },
    { k: 'Valuation (vs own history)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): net additions, ARPU and the pace of the ₹9,000 cr of capex orders.',
    'Closing of the SBI-led ₹25,000 cr term loan and ₹10,000 cr of non-fund facilities (under discussion at the Q1 call, 11-Aug-2026).',
    'An industry tariff increase: none announced by 30-Sep-2026; Jio\'s Prime offer protects members\' plans until 5-Sep-2027.',
    'Exercise of ABG\'s 430 cr warrants (₹3,548 cr due) within 18 months of Jun-2026; Vodafone\'s ₹2,307 cr CLAM payments over the 12 months from Dec-2025.',
    'Spectrum instalments of ~₹15,000 cr in FY28; any request to convert further dues into equity.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Customer ARPU: ₹154 to ₹${Q1.arpu} in two years`, unit: 'Customer ARPU excl. M2M (₹ a month)', x: QS.map(q => q.q), series: [{ name: 'ARPU', values: QS.map(q => q.arpu), fmt: 'num' }], labels: 'all', source: 'Investor presentation Sep-2026 p.17' },
      { type: 'column', title: 'Subscribers: losses stopped in Q4FY26; first net additions in Q1FY27', unit: 'Subscribers, end of quarter (mn)', x: QS.map(q => q.q), series: [{ name: 'Total', values: QS.map(q => q.subs), fmt: 'n1' }, { name: '4G/5G', values: QS.map(q => q.subs4g), fmt: 'n1' }], labels: 'all', source: 'Investor presentation Sep-2026 p.17' },
    ] },
    { pair: [
      { type: 'column', title: 'Cash EBITDA (after lease rentals): ~₹2,100-2,500 cr a quarter', unit: 'Cash EBITDA, pre-Ind AS 116 (₹ crore)', x: QS.map(q => q.q), series: [{ name: 'Cash EBITDA', values: QS.map(q => q.cashEbitda), fmt: 'num' }], labels: 'all', source: 'Investor presentation Sep-2026 p.17' },
      { type: 'column', title: 'Capex: ₹760-4,200 cr a quarter; the plan needs ~₹3,750 cr', unit: 'Capex (₹ crore)', x: QS.map(q => q.q), series: [{ name: 'Capex', values: QS.map(q => q.capex), fmt: 'num' }], labels: 'all', source: 'Investor presentation Sep-2026 p.17; plan = ₹45,000 cr over 12 quarters' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(OWN.med)}x median since Apr-2021, our ${MULT.base}x`, unit: 'EV (incl. government dues and leases) ÷ next year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and balance sheets; GAM estimates for FY27-28E EBITDA' },
      { type: 'column', title: 'Borrowings: government dues converted and cut, ₹2.44 → ₹1.93 lakh cr', unit: 'Borrowings incl. dues and leases (₹ crore)', x: A.labels.slice(-6), series: [{ name: 'Borrowings', values: A.borrowings.slice(-6).map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n1(V.tp)} target (₹ per share)`, unit: '₹ per share (11,264 cr diluted shares)', x: ['EBITDA × multiple', 'Net debt (Sep-27E)', 'Warrant money'], series: [{ name: '₹/share', values: ['Mobility', 'Less: net debt', 'Add: ABG'].map(nm => Math.round(ps(nm) * 100) / 100), fmt: 'n2', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n1(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n1(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'n1' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and dated listings as cited in the street table; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.subs, P3.funding, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

// RailTel report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// telecom, projects and order book, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation,
// verdict, glossary, statement notes). Shared inputs in RAILTEL.ctx.js; forecast and valuation figures are live tokens.
const X = require('./RAILTEL.ctx');
const { F, V, SA, SQ, n0, n1, pc, pc1, price, mv, FM, MV, MULT, SENS, epsSep, at, rating, isec, sepNow, A26, Q1, postMed, dy } = X;
const P2 = require('./RAILTEL.part2'), P3 = require('./RAILTEL.part3'), P4 = require('./RAILTEL.part4'), P5 = require('./RAILTEL.part5'), P6 = require('./RAILTEL.part6');
const L8 = SQ.slice(-8);

const cover = {
  headline: 'A railway fibre landlord that grows like a contractor: cheap against its own history, but the growth earns 4-5%',
  lead: `RailTel, the Railways' 72.8%-government-owned telecom arm, runs a fibre network along the tracks (telecom: ~38% EBITDA margin) and a fast-growing government IT project business (4-5% margin, now 65% of revenue). Q1FY27 revenue rose 20% and the order book reached ₹${n0(Q1.orderBook)} cr, but profit was flat after a provision for old receivables. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E. The street values RailTel on **P/E** (ICICI Securities, the only broker, Reduce ₹${isec.tp} at 20x FY28E). On the house rule we start from its own one-year-forward P/E median since Apr-2021 (${n1(FM.median)}x) and apply the railway-PSU sector move (RITES, Container Corp, Ircon, RVNL: ${pc1(MV.rail)}). **${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Flag: the own median spans a regime break (${n1(X.preMed)}x before the 2023 PSU re-rating, ${n1(postMed)}x after); the post-break window with the same-window peer move gives ₹${n0(at(SENS.post))}. The DCF gives ₹${n0(mv('dcf').value)}; the street's 20x on our EPS ~₹${n0(Math.round(20 * F.eps[1] / 5) * 5)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The asset earns the profit; the contracts earn the growth', p: `Telecom was ${n1(A26.telRev / A26.sales * 100)}% of FY26 revenue but ~84% of segment EBITDA (${n1(A26.telEbitdaMargin)}% margin); projects were ${n1(A26.projRev / A26.sales * 100)}% of revenue at ${n1(A26.projMargin)}%. Pure bandwidth revenue is flat; data centres (₹202 cr in FY26, +59%; target ~₹300 cr FY27) and digital services carry telecom growth. We assume +10-12% a year for telecom at 37.5-38%.` },
    { h: 'An order book that guarantees revenue, not returns', p: `Orders of ₹${n0(Q1.ordersReceived)} cr in Q1FY27 (₹721 cr a year earlier) took the book to ₹${n0(Q1.orderBook)} cr, 3.4x FY26 project revenue: state e-governance, school labs, surveillance, hospital IT and ~₹1,000 cr of Kavach. Management guides ~20% revenue growth and ₹3,000-3,500 cr of project revenue in FY27 at a 4-5% margin. Receivables (175 days) and a yearly credit-loss charge mean free cash flow was only ₹44 cr in FY26.` },
    { h: 'A debt-free PSU with an owner who is also seller and customer', p: `No debt, ~₹730 cr of net treasury, a ~30% payout (yield ${n1(dy)}%), Navratna since Aug-2024. The Railways are ~21-25% of the order book and own the right of way; the Ministry is considering 5-10% OFS in six railway PSUs including RailTel in FY27, and the board has only two independent directors.` },
    { h: 'Valuation: the multiple has halved since 2024', p: `At ₹${n0(price)} RailTel trades at ${n1(price / F.eps[0])}x FY27E and ${n1(sepNow)}x Sep-28E EPS, against a ${n1(FM.median)}x forward median since 2021 (${n1(postMed)}x since mid-2023; peak 55x in Jul-2024); the stock is 55% below its Jul-2024 high. The railway PSUs as a group trade near their five-year medians (${pc1(MV.rail)}). Our ₹${n0(V.tp)} needs the multiple back at its own median, not at the 2024 peak; the DCF supports ~₹${n0(mv('dcf').value)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Policy & governance', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): project margin, telecom recovery after Q1 renewal delays, ECL charge and the half-year receivables.',
    'Government OFS (RailTel on the Railways\' FY27 list of 5-10% stake sales; nothing announced by 30-Sep-2026): a supply overhang until it is done.',
    'Kavach billing from FY27 (OEM approval pending in Jul-2026) and any new Kavach tenders (none seen this year).',
    'Data centres: edge sites at Indore, Ujjain, Chandigarh and Vizag in FY27; Noida 5 MW phase by May-2027; FY27 data-centre revenue vs the ~₹300 cr target.',
    'Order inflow: the order book (₹11,747 cr) converting at ₹3,000-3,500 cr of project revenue in FY27.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Projects grew from a third to two-thirds of revenue', unit: 'Segment revenue (₹ crore)', x: SA.map(a => a.fy), series: [{ name: 'Telecom services', values: SA.map(a => Math.round(a.telRev)), fmt: 'num' }, { name: 'Project work', values: SA.map(a => Math.round(a.projRev)), fmt: 'num' }], minLabel: 300, source: 'Segment notes in the annual results (FY21-FY26)' },
      { type: 'column', title: 'But telecom still makes ~84% of segment EBITDA', unit: 'FY26 segment EBITDA (₹ crore)', x: ['Telecom (result + depreciation)', 'Project work (result)'], series: [{ name: 'Segment EBITDA', values: [Math.round(A26.telEbitda), Math.round(A26.projEbitda)], fmt: 'num' }], labels: 'all', source: 'AR FY26 note 52; Screener.in depreciation' },
    ] },
    { pair: [
      { type: 'line', title: 'Project margin 3-5%; telecom EBITDA margin 32-44%', unit: '% of segment revenue', x: L8.map(x => x.q), series: [{ name: 'Telecom EBITDA margin', values: L8.map(x => x.telEbitdaMargin), fmt: 'pct' }, { name: 'Project margin', values: L8.map(x => x.projMargin), fmt: 'pct' }], labels: 'last', source: 'Quarterly segment results' },
      { type: 'column', title: 'Order book: ₹7,197 cr to ₹11,747 cr in a year', unit: 'Order book (₹ crore)', x: ['Jul-25', 'Dec-25', 'Mar-26', 'Apr-26', 'Jul-26'], series: [{ name: 'Order book', values: [7197, 8563, 10650, 11466, 11747], fmt: 'num' }], labels: 'all', source: 'Company calls (Jul-2025 to Jul-2026); Mar-26 approximate' },
    ] },
    { pair: [
      { type: 'column', title: 'EBITDA margin: from 24% (FY21) to 15%', unit: 'EBITDA margin (%)', x: SA.map(a => a.fy), series: [{ name: 'EBITDA margin', values: SA.map(a => Math.round(a.ebitda / a.sales * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 0, source: 'Screener.in (standalone)' },
      { type: 'column', title: `EPS: ~${Math.round(X.epsCagrFwd)}% a year FY26-29E after ${Math.round(X.epsCagrHist)}% in FY23-26`, unit: 'EPS (₹)', x: ['FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'EPS', values: [5.87, 7.67, 9.34, 10.79, ...F.eps.map(e => Math.round(e * 10) / 10)], fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(price / F.eps[1])}x FY28E now vs a ${n1(FM.median)}x median since 2021`, unit: 'Price ÷ next full-year EPS (x)', x: FM.series.map(x => x[0]), series: [{ name: 'Forward P/E', values: FM.series.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }, { v: 20, text: 'ICICI Sec: 20x' }], source: 'Screener.in prices; actual EPS, GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Our target vs the street and the sensitivities', unit: `₹ per share; CMP ₹${n0(price)}`, x: ['ICICI Sec', 'Street 20x on our EPS', 'DCF', 'Post-2023 window', 'Telecom set (EV)', 'GAM (base)'], series: [{ name: 'Value', values: [isec.tp, Math.round(20 * F.eps[1] / 5) * 5, Math.round(mv('dcf').value), at(SENS.post), at(SENS.telEv), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'ICICI Securities (5-May-2026); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.telecom, P3.projects, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

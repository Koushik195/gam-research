// Whirlpool of India report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, our forecasts.
const X = require('./WHIRLPOOL.ctx');
const { C, D, F, A, b, Q1, FY26, G, n0, n1, n2, pc, ttmOI, epsCagr, epsAdj, ST } = X;
const OI = C.otherIncomeFy26, EX = C.exceptional, rup = s => String(s).replace(/Rs ?/g, '₹');

const guidance = {
  id: 'q1', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: `Q1FY27: record revenue (+${n1(Q1.revenueYoY)}%), EBITDA margin down 358bp to ${n1(Q1.ebitdaMargin)}%, profit −30%`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY27', 'YoY', 'Comment'], wide: [3], rows: [
      ['Revenue (consolidated)', n0(Q1.revenue), `+${n1(Q1.revenueYoY)}%`, 'Highest quarterly revenue ever; industry mid-single-digit, share +30-35bp, ACs +50%, front-load volumes +80%, two price increases'],
      ['Revenue (standalone)', n0(Q1.saRevenue), `+${n1(Q1.saGrowth)}%`, 'Third quarter of growth after −4% in H1FY26 (Q3FY26 +4%, Q4FY26 +7%)'],
      ['Elica India', '–', `+${Q1.elicaRev}%`, `Profit before tax +${Q1.elicaPbt}%`],
      ['EBITDA (consolidated)', n0(Q1.ebitda), '−34%', `Margin ${n1(Q1.ebitdaMargin)}% vs ${n1(Q1.ebitdaMarginLastYear)}%; standalone ${n1(Q1.saMargin)}% (−377bp)`],
      ['Profit before tax', n0(Q1.pbt), `${n1(Q1.pbtYoY)}%`, 'No exceptional items; other income ₹69 cr'],
      ['Net profit / EPS', `${n0(Q1.pat)} / ₹${n2(Q1.eps)}`, `${n1(Q1.patYoY)}%`, `EPS ₹${n2(Q1.epsLastYear)} a year earlier`],
    ], source: 'Q1FY27 presentation and call (6-Aug-2026; transcript filed 12-Aug-2026); results coverage (Kotak Neo, 5-Aug-2026); Screener.in' } },
    { p: `**Why margins fell.** ${rup(Q1.why)} The CFO put the war-related costs (crude at ${Q1.crude}; the rupee from ${Q1.inr}) at roughly twice the energy-norm cost. **FY26 in one paragraph.** ${rup(FY26.why)}` },
    { exhibit: { type: 'table', title: 'What management has said', head: ['Topic', 'What they said', 'Our reading'], wide: [1, 2], rows: [
      ['Margins', rup(G.margin), 'We model {{F.ebitdaMargin.0|pct}} for FY27E (Q2 ~2.5%), recovering to {{F.ebitdaMargin.1|pct}} in FY28E'],
      ['Revenue', rup(G.revenue), 'We model +{{F.salesGrowth.0|pct0}} in FY27E: Q1 +12%, then ~9%'],
      ['Pricing', rup(G.pricing), 'The core problem: Whirlpool is not the price leader'],
      ['Capex', rup(G.capex), 'We model ₹{{as.capex.0|num}} cr a year'],
      ['Cash', rup(G.cash), 'Upside if returned; risk if spent on a poor acquisition'],
      ['ACs and front-load', `${rup(G.ac)}. ${rup(G.frontLoad)}`, 'Share gains continue; margin accretion unproven'],
      ['Elica', rup(G.elica), 'The highest-margin part of the group keeps growing'],
    ], source: 'Q4FY26 call (22-May-2026) and Q1FY27 call (6-Aug-2026)' } },
    { callout: '**So what:** demand is not Whirlpool\'s problem (record revenue, share gains). Cost is: a war-driven jump in crude-linked materials and the dollar, on top of energy-norm and e-waste costs, in an industry where nobody can raise prices alone. The MD called it a "black swan" and refused to guide. We assume the worst of it falls in FY27.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Clean accounts; half of profit is interest; e-waste provisions are conservative',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings-quality checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Audit', `${C.management.auditor}; unmodified opinion on the FY26 accounts`, 'Green'],
      ['Cash conversion', 'Cash from operations ₹2,371 cr over FY21-FY26 against owners\' net profit of ₹2,007 cr (118%); FY26 ₹298 cr as receivables rose with AC sales', 'Green'],
      ['Other income', `₹${n1(OI.total)} cr in FY26 (₹${n1(OI.fy25Total)} cr in FY25), of which bank-deposit interest ₹${n1(OI.bankInterest)} cr, grants and incentives ₹${n1(OI.grantsIncentives)} cr, forex gains ₹${n1(OI.fxGains)} cr: 50% of FY26 profit before tax. Year to Jun-2026 ₹${n0(ttmOI)} cr on Screener. We forecast ₹{{F.otherIncome.0|num}} cr for FY27E`, 'Amber (dependence)'],
      ['One-offs', `FY22 +₹${n1(EX.FY22[0])} cr (Elica remeasurement; EPS ₹44.64 reported, ~₹${n1(epsAdj[2022])} before it); FY24 ₹${n1(EX.FY24[0])} cr (warehouse fire); FY25 +₹${n1(EX.FY25[0])} cr and FY26 ₹${n1(EX.FY26[0])} cr (insurance; Labour Codes). Screener puts them inside other income; our multiple uses EPS before them`, 'Green (adjusted)'],
      ['E-waste provision', `Expense ₹${n1(FY26.eWaste.FY26)} cr in FY26 (₹${n1(FY26.eWaste.FY25)} cr in FY25); provision ₹${n1(FY26.eWaste.provisionMar26)} cr at Mar-2026, accrued at the notified price that the industry is contesting. Conservative: a settlement would release some of it`, 'Green'],
      ['Related parties', `Brand royalty ₹${n1(C.licences.royaltyHistory.FY26[0])} cr and know-how fees ₹${n1(C.licences.techFee.FY26)} cr to Whirlpool Corp; services billed to it ₹179 cr (cost plus 18%). Terms disclosed (16-Oct-2025)`, 'Amber'],
      ['Contingent liabilities', `Direct-tax disputes ₹${n1(C.contingent.directTax)} cr; ${rup(C.contingent.amp)}`, 'Amber'],
      ['Goodwill', '₹748 cr from the Elica acquisition, not amortised; Elica India earns ₹84 cr PBT, so no impairment sign', 'Green'],
    ], source: 'AR FY22, FY24, FY25, FY26 (notes on other income, exceptional items, e-waste, contingent liabilities, related parties); Screener.in' } },
    { callout: '**Accounting flag: GREEN.** Reported profit is reliable and, on e-waste, conservative. The quality issue is economic, not accounting: half of profit before tax is interest on cash, so the operating business earns far less than the headline P/E suggests. ICICI Securities values only the core earnings plus cash for this reason.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `Whirlpool Mauritius (the US parent) holds ${n2(OH.promoter)}%. At Jun-2026 Indian institutions held ${n2(OH.dii)}%, foreign funds ${n2(OH.fii)}% and the public ${n2(OH.public)}%, across ${(OH.shareholders / 1e5).toFixed(2)} lakh holders. ${OH.trend} The largest named holders at 31-Mar-2026 (AR FY26): ${C.holdersMar26.slice(1, 7).map(h => `${h[0]} ${n2(h[1])}%`).join(', ')}. Named holders for Jun-2026 were not available.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (%)', head: ['', 'Dec-2023', 'Mar-2024', 'Sep-2025', 'Dec-2025', 'Jun-2026'], rows: [
    ['Promoter (Whirlpool Mauritius)', '75.00', '51.00', '51.00', '39.76', '39.76'], ['Domestic institutions', '12.63', '33.68', '28.49', '35.55', '34.18'], ['Foreign institutions', '3.64', '6.47', '11.12', '11.89', '12.48'], ['Public and others', '8.73', '8.84', '9.39', '12.79', '13.58'],
  ], source: 'BSE shareholding pattern via Screener.in' } },
  { callout: '**So what:** the free float has gone from 25% to 60% in two years, and Indian mutual funds (Nippon, Aditya Birla, SBI, HDFC, Kotak) bought most of it. Those same funds would decide whether to tender into any open offer. The parent\'s remaining 39.76% (₹4,490 cr at the 30-Sep price) is the single biggest influence on the stock.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a professional team, a board in transition, and a former parent that still licenses the brand',
  blocks: [
    { p: `Managing Director: ${C.management.md}. ${C.management.cfo}. ${C.management.ed}. Chairman: ${C.management.chair}. Company Secretary: ${C.management.cs}. Auditor: ${C.management.auditor}. ${rup(C.management.esop)}.` },
    { verdicts: [
      ['Audit and accounts', 'Strong', 'EY-network auditor; unmodified opinion; one-offs disclosed', 'No accounting red flags.'],
      ['Board', 'Moderate', 'Chairman re-designated non-independent (May-2026); shareholders did not approve one director\'s re-designation as independent (AR FY26)', 'Board structure still settling after the parent\'s exit.'],
      ['Capital allocation', 'Weak', '₹2,550 cr of cash earning ~7%; ₹5 dividend for five years; no buy-back despite investor pressure; plan promised within 12 months', 'Cash drags ROE to 7%.'],
      ['Related parties', 'Moderate', 'Royalty and fees to Whirlpool Corp (~1.3% of sales) on terms disclosed in Oct-2025; services billed back at cost plus 18%', 'Arm\'s length by management\'s account; costs rise over time.'],
      ['Alignment', 'Moderate', 'ESOP 2026 vests only on performance after three years, but at face value; the MD and team bought shares with their own money', 'Better than the old parent-share scheme.'],
      ['Disclosure and candour', 'Moderate', 'Quarterly analyst calls and presentations; detailed commentary, but no category revenue, capacity or guidance', 'Candid on problems; light on numbers.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 calls; licence disclosure (16-Oct-2025)' },
  ],
};

const nb = ST.find(s => s.broker === 'Nirmal Bang');
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}; FY27 is the trough, FY29 is back above FY25',
  blocks: [
    { p: `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr; other income ₹{{F.otherIncome.0|num}} / ₹{{F.otherIncome.1|num}} / ₹{{F.otherIncome.2|num}} cr (7-7.25% on net cash plus ₹20 cr of grants and other items); finance cost ₹{{as.interest.0|num}} cr; tax {{as.taxRate.0|pct0}}. EPS falls to ₹{{F.eps.0|n2}} in FY27E (from ₹${n2(epsAdj[2026])} before one-offs in FY26), then recovers: ~${Math.round(epsCagr)}% a year over FY26-29E.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (actuals incl. exceptional items)', ref: 'fin.otherIncome' },
      { name: 'Net profit (owners)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (gross to FY26; net of lease liabilities in forecasts)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (latest published estimates)', head: ['', 'GAM', 'Nirmal Bang (16-Feb-26)'], rows: [
      ['Revenue FY27E (₹ cr)', '{{F.sales.0|num}}', n0(nb.revenue.FY27E)], ['Revenue FY28E (₹ cr)', '{{F.sales.1|num}}', n0(nb.revenue.FY28E)],
      ['EBITDA margin FY27E', '{{F.ebitdaMargin.0|pct}}', n1(nb.margin.FY27E) + '%'], ['EBITDA margin FY28E', '{{F.ebitdaMargin.1|pct}}', n1(nb.margin.FY28E) + '%'],
      ['EPS FY27E (₹)', '{{F.eps.0|n2}}', n2(nb.eps.FY27E)], ['EPS FY28E (₹)', '{{F.eps.1|n2}}', n2(nb.eps.FY28E)],
      { hl: true, cells: ['**GAM vs broker, FY28E EPS**', '', `**${pc((F.eps[1] / nb.eps.FY28E - 1) * 100)}**`] },
    ], source: 'Nirmal Bang (16-Feb-2026, report read). No broker estimates published after Q4FY26 were found (data gap); ICICI Securities and Jefferies figures not available.' } },
    { callout: `**Why we are far below the last published estimates.** Nirmal Bang's February numbers (EPS ₹${n1(nb.eps.FY27E)} / ₹${n1(nb.eps.FY28E)}, margins 8.3-8.4%) predate the Middle East war, the rupee's fall and the full e-waste charge; Q1FY27 (5.1% margin) shows how far reality has moved. Our FY28E margin of ${n1(F.ebitdaMargin[1])}% is the FY26 level, not a return to FY20's 11%. A one-point miss in FY28E margin moves EPS by ~₹${n1(F.sales[1] * 0.01 * 0.745 / F.shares)}.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };

// Welspun Corp report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./WELCORP.ctx');
const { C, D, F, A, b, Q1, n0, n1, n2, pc, epsCagr, epsX, ST, GAIN } = X;
const G = C.guidance, OH = D.ownership, rup = s => String(s).replace(/Rs ?/g, '₹');

const guidance = {
  id: 'q1', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: record EBITDA of ₹756 cr (+35%); profit ₹1,046 cr, of which ₹548 cr was the EPIC sale',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY27', 'Q1FY26', 'Comment'], wide: [3], rows: [
      ['Revenue', n0(Q1.revenue), '3,551', '+15%; Q4FY26 ₹4,313 cr'],
      ['Sales volume: line pipes / DI / stainless / TMT (kt)', '193 / 69 / 6.3 / 47', '182 / 65 / 8.3 / 40', 'Line pipes +6%; management asks investors to judge it by the year'],
      ['EBITDA (company, incl. other income)', n0(Q1.ebitdaCompany), '560', `${n1(Q1.ebitdaMarginCompany)}% margin; operating EBITDA excl. other income ₹692 cr (17.0%)`],
      ['Depreciation / interest', `${n0(Q1.dep)} / ${n0(Q1.interest)}`, '85 / 63', 'US HFIW mill started; debt repaid'],
      ['Share of associates (EPIC etc.)', n0(Q1.associates), '49', 'EPIC at 26.5% until 9-Jun, 22% after'],
      ['One-off gain on 4.5% EPIC sale', n0(Q1.exceptionalEpicGain), '–', 'In other income on Screener; taxed at ~zero'],
      ['Profit to owners / before the gain', `${n0(Q1.pat)} / ${n0(Q1.patExExceptional)}`, '350 / 350', `EPS ₹${n1(Q1.eps)}; +42% before the gain`],
      ['Net cash / order book', `${n0(Q1.netCash)} / ${n0(Q1.orderBookCall)}`, '–', 'After ₹834 cr of capex in the quarter; ROCE 23.1% annualised'],
    ], source: 'Q1FY27 presentation (24-Jul-2026) and call (27-Jul-2026); Screener.in' } },
    { exhibit: { type: 'table', title: 'What management has said (21-May to 21-Aug-2026)', head: ['Topic', 'Guidance', 'Our reading'], wide: [1, 2], rows: [
      ['FY27', `Revenue ₹${n0(G.fy27Revenue)} cr, EBITDA ₹${n0(G.fy27Ebitda)} cr (+19%/+20%); "the bare minimum"; not raised after Q1`, 'Revenue {{F.sales.0|num}} cr; operating EBITDA {{F.ebitda.0|num}} cr ({{F.ebitdaMargin.0|pct}}) plus ~₹190 cr of treasury income = ~₹3,000 cr company EBITDA, ~5% above guidance'],
      ['Guardrails', rup(G.guardrails), 'Met; net cash builds in our model'],
      ['US margins', rup(G.usEbitdaPerT), 'We assume margins stay high through FY29 (orders are priced) and fade in the DCF'],
      ['FY30', rup(G.fy30EbitdaComment), 'Our FY29E operating EBITDA {{F.ebitda.2|num}} cr is on that path'],
      ['Capex', 'Remaining ~₹1,800-2,000 cr in FY27; nothing new committed (27-Jul-2026)', 'Capex {{as.capex.0|num}} / {{as.capex.1|num}} / {{as.capex.2|num}} cr'],
      ['Cash use', 'Dividend, buyback or investment "will be figured out" by year-end (27-Jul-2026)', 'We assume a 10% payout; any buyback is upside to EPS'],
    ], source: 'Q4FY26 presentation and call (21/22-May-2026); Q1FY27 call (27-Jul-2026); Outlook Business (21-Aug-2026)' } },
    { callout: '**So what:** FY27 is largely in the bag: a record Q1, an order book that covers FY27-28 and new US and Saudi capacity. The debate is FY29 onward, when today\'s high US prices are no longer fully booked and new Saudi capacity competes with rivals.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: AMBER. Operating profit is real; reported profit leans on stake sales and an associate',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings-quality checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Cash conversion', 'Operating cash flow ₹1,306 cr (FY24), ₹1,504 cr (FY25), ₹3,204 cr (FY26) against operating EBITDA of ₹1,561-2,236 cr; FY26 was flattered by customer advances (other liabilities +₹2,172 cr)', 'Green'],
      ['One-off gains', `FY25: ₹843 cr pre-tax (Nauyaan ₹477 cr, EPIC ₹378 cr, −₹11 cr). Q1FY27: ₹${GAIN} cr EPIC gain booked in other income, not exceptional items. Before one-offs EPS was ₹46.2 in FY25 (reported ₹72.7) and FY27E is ₹${n2(epsX[0])} (reported ₹{{F.eps.0|n2}})`, 'Amber'],
      ['Associates', 'Share of profit ₹157 cr (FY24), ₹231 cr (FY25), ₹342 cr (FY26) = 16% of pre-tax profit, non-cash except dividends (₹132 cr of dividends received in FY26)', 'Amber'],
      ['Tax rate', 'Effective 24.5% in FY26 on PBT incl. post-tax associates; Q1FY27 13% because the EPIC gain was untaxed', 'Green'],
      ['Minorities', 'Small (₹7 cr in FY26); Screener\'s Net Profit is before them; we use profit to owners (WELCORP.patch.js)', 'Green'],
      ['Revenue recognition', 'Project revenue on shipment; one customer was 17.1% of FY26 revenue (₹2,874 cr); steel prices pass through, so revenue swings without profit', 'Amber'],
      ['Contingent items', 'Letters of credit ₹1,367 cr; EPCG export obligations ₹901 cr; government grants ₹207 cr carried as liabilities', 'Green'],
    ], source: 'Annual Report FY26 (MD&A, notes 21, 45-50); Q4FY26 and Q1FY27 presentations; Screener.in' } },
    { callout: '**Accounting flag: AMBER.** The operating business converts to cash. But in three of the last seven quarters profit was lifted by stake sales (EPIC ₹378 cr in Q3FY25, Nauyaan ₹477 cr in Q4FY25, EPIC ₹548 cr in Q1FY27), and one-sixth of normal pre-tax profit is an associate\'s earnings. We value on EPS before one-offs and say so.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoter group (B.K. Goenka's Welspun group) held ${n2(OH.categories.promoters)}%, foreign institutions ${n2(OH.categories.fii)}%, domestic institutions ${n2(OH.categories.dii)}% and the public ${n2(OH.categories.public)}%, across ${(OH.shareholders / 1e5).toFixed(2)} lakh holders. Named holders: ${OH.named.map(r => `${rup(r[0])} ${r[1]}%`).join('; ')}. ${rup(OH.history)}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (%)', head: ['', 'Mar-2024', 'Mar-2025', 'Sep-2025', 'Mar-2026', 'Jun-2026'], rows: [
    ['Promoters', '50.14', '50.00', '49.77', '49.73', '49.73'], ['Foreign institutions', '10.70', '12.18', '11.79', '11.23', '14.61'], ['Domestic institutions', '11.99', '20.50', '20.89', '21.49', '19.96'], ['Public and others', '27.16', '17.31', '17.55', '17.55', '15.71'],
  ], source: 'BSE shareholding pattern via Screener.in' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. Disciplined guardrails, but insiders sold into the rally and stake sales prop up profit',
  blocks: [
    { p: `Chairman: ${rup(C.management.chairman)}. MD & CEO: ${rup(C.management.mdCeo)}. CFO: ${C.management.cfo}.` },
    { verdicts: [
      ['Capital discipline', 'Good', 'ROCE above 20% and net debt/EBITDA below 1x kept through a ₹5,482 cr programme; no new capex committed', 'The best-run part of the group\'s record.'],
      ['Guidance', 'Good', 'FY26 EBITDA ₹2,371 cr vs ₹2,200 cr guided; four years met or beaten (management)', 'Guidance is conservative by design.'],
      ['Insider selling', 'Poor', 'Promoter-group entity (60 lakh shares) and the CEO (3 lakh) named as sellers in the ₹1,433 cr block deal of 26-Aug-2026, six days after the record order', 'Those closest to the business took money off the table at ~₹2,275.'],
      ['Asset sales and disclosure', 'Moderate', 'Three EPIC sell-downs and the Nauyaan exit; the Q1FY27 gain sits in other income; volumes and order split withheld on calls', 'Read reported EPS with care.'],
      ['Diversification record', 'Poor', 'Shipyard assets bought and sold; DI, TMT, stainless and Sintex earn ~nothing on ₹4,451 cr of revenue', 'Capital outside pipes has not earned its cost.'],
      ['Pay and board', 'Moderate', 'CEO pay ₹10.0 cr (179.6x median); promoter chairman', 'Normal for Indian family groups.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Annual Report FY26; Q1FY27 call; Business Today (26-Aug-2026)' },
  ],
};

const col = s => `${s.broker} (${s.date.slice(8, 10)}-${s.date.slice(5, 7)})`;
const withEps = ST.filter(s => s.eps);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}} (FY27E includes the ₹548 cr EPIC gain)',
  blocks: [
    { p: `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; operating EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr; other income ₹{{F.otherIncome.0|num}} / ₹{{F.otherIncome.1|num}} / ₹{{F.otherIncome.2|num}} cr (treasury yield, associates at 22% of EPIC, and the Q1 gain in FY27E); interest ₹{{as.interest.0|num}} / ₹{{as.interest.1|num}} / ₹{{as.interest.2|num}} cr; tax plus minorities {{as.taxRate.0|pct}} / {{as.taxRate.1|pct}} / {{as.taxRate.2|pct}} of PBT. Before the gain, FY27E EPS is ₹${n2(epsX[0])}. EPS grows ~${Math.round(epsCagr)}% a year from FY26's ₹${n2(A.eps[b])} to FY29E.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (excl. other income)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (incl. associates and gains)', ref: 'fin.otherIncome' },
      { name: 'Net profit (to owners)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (gross to FY26; net of borrowings in forecasts)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates. The engine holds working capital at FY26\'s −6.6% of revenue (customer advances), so growth releases cash.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates we could verify, standing on 30-Sep-2026)', head: ['', 'GAM', ...withEps.map(col)], rows: [
      ['EPS FY27E (₹, reported)', '{{F.eps.0|n2}}', ...withEps.map(s => n1(s.eps.FY27E))],
      ['EPS FY28E (₹)', '{{F.eps.1|n2}}', ...withEps.map(s => n1(s.eps.FY28E))],
      { hl: true, cells: ['**GAM vs broker, FY28E EPS**', '', ...withEps.map(s => `**${pc((F.eps[1] / s.eps.FY28E - 1) * 100)}**`)] },
    ], source: 'Kotak Securities PCG one-pager (28-Jul-2026, before the US$1.8 bn order). Other brokers\' EPS were not available to us; Nuvama\'s ~22x FY28E at ~₹2,300 implies ~₹105 (press report); Jefferies expects 32-33% EPS CAGR FY26-29E (~₹140 in FY29E on FY26\'s ₹61).' } },
    { callout: '**Where we differ.** Our FY28E EPS of ₹{{F.eps.1|n2}} is close to what Nuvama\'s quoted multiple implies and above Kotak\'s pre-order ₹90.9. Our FY29E (₹{{F.eps.2|n2}}) is well below the ~₹140 that Jefferies\' 32-33% growth implies: we haircut the US order book for steel pass-through and slippage, ramp the Saudi plants over three years and assume no buyback.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };

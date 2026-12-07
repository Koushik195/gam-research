// Waaree Energies report, part 4: Q1FY27 and what management said, earnings quality, ownership, governance, forecasts vs street.
const X = require('./WAAREEENER.ctx');
const { C, D, F, A, AS, n0, n1, b, SQ, QL, Q1, FY26, latest, epsCagr, fy27Need } = X;
const MG = C.management;

const q1 = {
  id: 'q1', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: record order book, but adjusted EBITDA fell to 14% and the FY27 guidance now needs a big H2',
  blocks: [
    { p: `Revenue ₹${n0(Q1.revenue)} cr (+${n1(Q1.revenueYoY)}%), operating EBITDA ₹${n0(Q1.opEbitda)} cr (${n1(Q1.opEbitdaMargin)}%), profit ₹${n0(Q1.pat)} cr (₹${n0(Q1.patAttrib)} cr after minorities, EPS ₹${Q1.eps}). These include ~₹${Q1.usTariffRefund} cr of refunded US reciprocal tariffs; without it (Emkay, PL), revenue was ₹${n0(Q1.adjRevenue)} cr, EBITDA ₹${n0(Q1.adjEbitda)} cr (${Q1.adjEbitdaMargin}%, against 22.5% a year earlier) and profit after minorities ~₹${n0(Q1.adjPatAttrib)} cr. Module output fell to ${Q1.moduleProductionGW} GW from 4.2 GW in Q4FY26 (Indian lines at 50% utilisation). Management listed four causes: metal and Chinese price inflation, slower US customs clearances, US supply partly from OEM partners (smaller 45X credit), and non-DCR buyers deferring offtake after ALMM-II took effect on 1-Jun-2026. It reaffirmed FY27 operating EBITDA of ₹7,000-7,700 cr: from Q1's adjusted ₹${n0(Q1.adjEbitda)} cr that needs ~₹${n0(fy27Need)} cr over Q2-Q4, about ₹${n0(fy27Need / 3)} cr a quarter, above any quarter so far.` },
    { exhibit: { type: 'table', title: 'What management said (Q1FY27 call, 30-Jul-2026; Q4FY26 call, 30-Apr-2026)', head: ['Topic', 'Comment'], wide: [1], rows: [
      ['Guidance', 'FY27 operating EBITDA ₹7,000-7,700 cr reaffirmed; includes start-up costs of new plants; FY28 is "a very big step jump"'],
      ['Cells', 'Chikhli ~400 MW a month; cell output ~1.2 GW in Q2, ~1.5 GW in Q3; 10 GW Unn line "very near" to production; integration ~20% to ~65%'],
      ['Pricing', 'DCR $0.20-0.25/Wp; non-DCR $0.13-0.14; exports $0.25-0.26; long-range DCR orders $0.21-0.22'],
      ['US', 'New 1.6 GW lines start in the next few months; utilisation to 75-80%; 45X credits monetised from Q3-Q4 by sale or refund'],
      ['Order book', '₹61,500 cr (25.2 GW) on 28-Jul-2026: India ~40%, US domestic ~36%, exports ~24%; ₹16,000 cr won in the quarter; retail cash-and-carry excluded'],
      ['Capex and funding', '₹31,497 cr programme, ₹9,450 cr spent; balance 30/40/30% over FY27-29; ~₹7,000 cr cash; QIP approved, timing open'],
      ['Long term', '"Safest assumption" is a 19-20% margin for a decade (Q4FY26); "near ₹1 lakh crore" revenue vision in 4-5 years'],
    ], source: 'Q1FY27 call transcript (filed 6-Aug-2026); Q4FY26 call transcript (filed 8-May-2026)' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: down 6% QoQ in Q1FY27', unit: 'Revenue (₹ crore, consolidated)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Quarterly profit after minorities: peaked in Q3-Q4FY26', unit: 'Net profit after minorities (₹ crore)', x: QL, series: [{ name: 'Net profit', values: SQ.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Screener.in (Q3FY26 after the EAPA provision)' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: government credits and refunds in revenue, a US customs case, and cash that lagged profit in FY26',
  blocks: [
    { p: `**Cash.** Operating cash was ₹${n0(A.cfo[b])} cr in FY26, ${Math.round(A.cfo[b] / A.ebitda[b] * 100)}% of EBITDA (${Math.round(A.cfo[b - 1] / A.ebitda[b - 1] * 100)}% in FY25), because inventory rose by ₹3,164 cr (material stuck at ports, management said) and receivables by ₹1,425 cr. Over FY22-26 operating cash (₹${n0(A.cfo.slice(-5).reduce((s, x) => s + x, 0))} cr) exceeded profit (₹${n0(A.pat.slice(-5).reduce((s, x) => s + x, 0))} cr), helped by customer advances.` },
    { p: `**What sits in revenue.** FY26 revenue includes ₹350 cr of US 45X production credits (other operating income), ₹170 cr of export incentives and subsidies, and is net of ₹125 cr of liquidated-damages provisions; Q1FY27 includes a ~₹349 cr US tariff refund. Together these are a meaningful share of EBITDA and depend on governments. **Exceptional items:** the ₹294.78 cr EAPA provision (FY26) and a ₹373 cr exceptional gain in FY24 (Screener). **Audit:** S R B C & Co (EY network); emphasis of matter on the EAPA uncertainty; an audit-trail gap for some database changes (note 65).` },
    { callout: '**Accounting flag: AMBER.** Nothing suggests the numbers are wrong, but a growing slice of profit comes from policy (45X credits, refunds, DCR premiums), the US customs case is open with an auditor emphasis of matter, and working capital absorbed most of FY26\'s operating cash. We use reported figures and flag the Q1FY27 refund as non-recurring.' },
  ],
};

const ownership = base => ({
  ...base,
  blocks: [
    { p: `At Jun-2026 the promoter group (the Doshi family and its companies) held ${D.ownership.categoriesPct.promoter}%, foreign investors ${D.ownership.categoriesPct.fii}%, domestic institutions ${D.ownership.categoriesPct.dii}% and the public ${D.ownership.categoriesPct.public}% across ${n0(D.ownership.shareholders)} shareholders, an unusually retail-heavy register for a ₹68,000 cr company. Named promoter holdings (Mar-2026): ${D.ownership.named.map(([n, p]) => `${n} ${p}%`).join('; ')}. No shares are pledged. Foreign holdings rose from 1.4% (Dec-2024) to 8.6%.` },
    ...base.blocks,
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a founder-run group expanding fast, with a CEO change and a US customs case',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'View'], wide: [1], rows: [
      ['Promoter', `${MG.chairman}; ${MG.wtd}; family holds 64%`, 'Aligned, but a family-run board'],
      ['Management', `${MG.ceo}; CFO ${MG.cfo}; ${MG.strategy}`, 'Execution on capacity has been strong'],
      ['Capital allocation', '₹31,500 cr programme across eight businesses; QIP approved; acquisitions (APSPL, Meyer Burger line, Oman stake)', 'Watch: breadth of bets'],
      ['Related parties', 'Transactions with promoter-group firms are small (e.g. sales to Dhari Solar Park ₹105 cr, FY26 standalone)', 'Acceptable'],
      ['Legal and regulatory', 'US CBP EAPA case; ₹295 cr provision; auditor emphasis of matter', 'Negative until resolved'],
      ['Disclosure', 'Three Ind AS segments; per-watt economics on calls; numeric EBITDA guidance', 'Good for a new listing'],
      ['Audit and rating', `${MG.auditor}; ${MG.rating}`, 'Neutral'],
    ], source: 'AR FY26; Q1FY27 call; CARE rating (company)' } },
  ],
};

const SB = latest.filter(s => s.eps && s.eps.FY28E);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our EPS is below every broker: FY27 EBITDA below guidance, a tripling of depreciation and rising minorities',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts', head: ['₹ crore', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue', n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['growth', `${Math.round(A.salesGrowth[b])}%`, '{{F.salesGrowth.0|pct}}', '{{F.salesGrowth.1|pct}}', '{{F.salesGrowth.2|pct}}'],
      ['Operating EBITDA', n0(A.ebitda[b]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['EBITDA margin', `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Depreciation', n0(A.dep[b]), '{{F.dep.0|num}}', '{{F.dep.1|num}}', '{{F.dep.2|num}}'],
      ['Net profit after minorities', n0(A.pat[b]), '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹)**', `**${n1(A.eps[b])}**`, '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**'] },
    ], source: 'Screener.in; GAM estimates' } },
    { exhibit: { type: 'table', title: 'EPS: GAM vs brokers that disclose estimates (₹)', head: ['Source (date)', 'FY27E', 'FY28E', 'FY29E', 'GAM FY28E vs'], rows: [
      ...SB.map(s => [`${s.broker} (${s.date})`, s.eps.FY27E ? n1(s.eps.FY27E) : '–', n1(s.eps.FY28E), s.eps.FY29E ? n1(s.eps.FY29E) : '–', `${Math.round((F.eps[1] / s.eps.FY28E - 1) * 100)}%`]),
      { hl: true, cells: ['**GAM Research**', '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**', ''] },
    ], source: 'PL (30-Jul-2026), Emkay (31-Jul-2026), MOSL (2-May-2026)' } },
    { p: `Why we are lower: (1) EBITDA: ₹{{F.ebitda.0|num}} cr in FY27E, below the ₹7,000-7,700 cr guidance, because Q1 delivered ₹${n0(Q1.adjEbitda)} cr adjusted and the cell ramp lands mostly in Q4; (2) depreciation: ₹{{F.dep.0|num}} / {{F.dep.1|num}} / {{F.dep.2|num}} cr as ₹23,000 cr of capex is commissioned in three years (FY26: ₹${n0(A.dep[b])} cr); (3) minorities: our tax-plus-minorities rate is ${AS.taxRate[0]}% against 26.5% in FY26 as APSPL and outside equity in BESS add to minorities. EPS grows ~${Math.round(epsCagr)}% a year from FY26 to FY29E against ~12-18% a year in the broker estimates (from their adjusted FY26 bases).` },
  ],
};

module.exports = { q1, quality, ownership, governance, forecasts };

// Aegis Vopak Terminals report, part 4: Q1FY27 and momentum, earnings quality, ownership, governance, forecasts.
const X = require('./AEGISVOPAK.ctx');
const { C, D, F, A, AS, BL, n0, n1, n2, pc, pc1, b, price, MI, taxOnly, intRate, peFwdNow, sepPe } = X;
const Q = C.q1fy27;
const yoy = (a, p) => pc1((a / p - 1) * 100);
const jefEb28 = Math.round(686.5 * 1.41 * 1.41 / 10) * 10; // ~41% EBITDA CAGR FY26-28E (Jefferies via Upstox, 10-Jun-2026)

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & momentum', kicker: 'Momentum', title: 'Q1FY27: EBITDA +16% on liquids; profit −12% as LPG volumes, interest and depreciation bit',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue', n1(Q.revenuePrev), n1(Q.revenue), yoy(Q.revenue, Q.revenuePrev)],
      ['Liquid terminal revenue', n1(Q.liqRevPrev), n1(Q.liqRev), yoy(Q.liqRev, Q.liqRevPrev)],
      ['Gas terminal revenue', n1(Q.gasRevPrev), n1(Q.gasRev), yoy(Q.gasRev, Q.gasRevPrev)],
      ['EBITDA', n1(Q.ebitdaPrev), n1(Q.ebitda), yoy(Q.ebitda, Q.ebitdaPrev)],
      ['EBITDA margin', '74.6%', `${Q.margin}%`, '+2.1 pts'],
      ['Profit before tax', n1(Q.pbtPrev), n1(Q.pbt), yoy(Q.pbt, Q.pbtPrev)],
      ['Profit after tax (before minorities)', n1(Q.patPrev), n1(Q.pat), yoy(Q.pat, Q.patPrev)],
      { hl: true, cells: ['**Profit after minorities**', '**71**', `**${Q.patAttrib}**`, `**${yoy(Q.patAttrib, 71)}**`] },
      ['EPS (₹)', n2(Q.epsPrev), n2(Q.eps), yoy(Q.eps, Q.epsPrev)],
    ], source: 'Q1FY27 presentation p.6 (revised 7-Aug-2026, restated Q1FY26); Screener.in' } },
    { bullets: [
      `**Liquids carried the quarter:** +31% with no new tanks, on JNPA plot 1 at ~₹6,000/cbm and a better product mix.`,
      '**LPG volumes fell:** ~0.9 mn t (vs ~1.0 mn t in Q4FY26) as Hormuz disruption cut India\'s imports; by July the country was at ~80-85% of normal (management).',
      `**Below EBITDA:** depreciation ₹${Q.dep} cr (+33% y/y) on the Mangalore, Pipavav and Haldia assets; other income ₹${Q.otherIncome} cr (vs ₹11.5 cr when IPO money sat in the bank); interest ₹${Q.interest} cr (+30%); tax 22% (15-17% last year).`,
      '**New projects:** JNPA 52,000 t LPG tank and Kochi +49,577 cbm approved; ammonia terminal commissioned; Pipavav liquid rail gantry with a 15-year take-or-pay (>0.5 mtpa) to start by year-end.',
    ] },
    { exhibit: { type: 'table', title: 'What management has said (Jun-Aug 2026)', head: ['When', 'Topic', 'What was said'], wide: [2], rows: C.guidance, source: 'Q4FY26 call (Jun-2026) and Q1FY27 call (14-Aug-2026) transcripts' } },
    { callout: `**Why it matters:** the earnings ramp is back-ended. Our FY27E needs H2 EBITDA ~₹${n0((F.ebitda[0] - Q.ebitda) / 3)} cr a quarter (Q1 ₹${n0(Q.ebitda)} cr) from JNPA phase 1, pipeline links and ammonia. Q2FY27 results (due by mid-November 2026) will show whether LPG volumes are back above 1 mn t a quarter.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean fee income and cash; the questions are related-party prices and a tax holiday',
  blocks: [
    { bullets: [
      `**Cash conversion is high:** cash from operations ₹${n0(A.cfo[b])} cr in FY26, ${Math.round(A.cfo[b] / A.ebitda[b] * 100)}% of EBITDA (FY25: ${Math.round(A.cfo[b - 1] / A.ebitda[b - 1] * 100)}%). Fees are billed monthly; receivables 74 days, partly from group companies.`,
      '**A tax holiday flatters profit:** the effective tax rate was 15.9% in FY26 (statutory 25.2%) thanks to a port-infrastructure tax holiday worth ₹38 cr; Q1FY27 was 22%. We take 20-22%.',
      '**Related parties are both suppliers and customers:** ~16% of revenue comes from Aegis companies, and FY26 asset purchases from the group were ₹671 cr (Mangalore), ₹428 cr (Pipavav slump sale) and ₹702 cr (HALPG shares). Capital advances of ₹710 cr were with Aegis Logistics at Mar-26. All approved by the audit committee and shareholders, but the prices decide AVTL\'s returns.',
      '**Restated history:** FY25 and FY26 were restated to include HALPG from the start (common control), so FY25 revenue is ₹789 cr, not the ₹621 cr first reported. Growth rates are only comparable on the restated basis.',
      '**Other income is falling to normal:** ₹37.5 cr in FY26 included interest on unspent IPO money; ~₹4 cr a quarter since Q3FY26.',
      '**Interest is partly capitalised:** FY26 P&L interest of ₹110 cr on ~₹3,700 cr of debt and leases implies a low ~3% rate; some interest sits in CWIP until JNPA is commissioned, so P&L interest will rise when it is.',
    ] },
    { callout: '**Accounting flag: AMBER.** Unqualified audit (CNK & Associates, also Aegis Logistics\' auditor). The flags are the scale of related-party asset purchases and build-and-transfer contracts, the restatement, and the tax holiday.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `Aegis Logistics owns ${OH.named[0][1]}% and Vopak India BV (Royal Vopak) ${OH.named[1][1]}%, ${OH.categories.promoters}% in all, unchanged since listing. Foreign funds hold ${OH.categories.fii}%, Indian institutions ${OH.categories.dii}% and ~${n0(50411)} other shareholders ${OH.categories.public}% (Jun-2026). No pledges are disclosed.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest holders (Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h, p + '%']), ['Foreign portfolio investors', OH.categories.fii + '%'], ['Domestic institutions', OH.categories.dii + '%'], ['Public and others', OH.categories.public + '%']], source: OH.src } },
  { callout: '**Our read:** a 13% free float makes the stock thin and volatile (it fell ~45% from its Oct-2025 high to Mar-2026 and then rose ~85%). By 2-Jun-2028 at least ~12% of the company must reach the public, through an offer for sale by the parents or new shares. Either way that supply is an overhang; new shares would also fund the capex plan.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: strong parents, a thin executive team, and the group on both sides of the capex',
  blocks: [
    { p: `Management (Sep-2026): ${C.management.map(m => `${m.name}, ${m.role}`).join('; ')}. Board of eight: Aegis and Vopak nominees plus four independent directors. Auditor: ${C.auditor} Rating: ${C.ratings}` },
    { verdicts: [
      ['Parents', 'Good', 'Royal Vopak (global leader, AAA ESG rating) and Aegis (Indian LPG and terminals)', 'Know-how, customers and safety standards.'],
      ['Related-party model', 'Watch', C.rpt, 'AVTL\'s returns depend on prices set with its promoters.'],
      ['Executive bench', 'Thin', 'The Chairman & MD draws no pay; the calls are led by a non-executive Aegis director; 477 employees; construction is done by group companies', 'AVTL is run as part of the Aegis group, not as a stand-alone company.'],
      ['Disclosure', 'Moderate', 'Segment revenue and throughput each quarter; no quarterly segment EBITDA, no project costs for Kochi, CRL-4 or the JNPA LPG tank; "we don\'t give guidance"', 'Hard to test capex returns project by project.'],
      ['Capital allocation', 'Watch', 'ROCE 8-9%; US$5 bn plan; IPO money used to buy a group asset', 'Growth first; returns still to be proven.'],
      ['Minority alignment', 'Moderate', 'Mandatory float increase by Jun-2028; dividend ₹0.20 a share', 'Little cash returned during the build-out.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (Board report, AGM notice, Notes 36 and 43); Q4FY26 and Q1FY27 calls' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EBITDA ₹{{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}',
  blocks: [
    { p: `Two segments: liquids (average capacity ${BL.liqCapAvg.map(n0).join(' / ')}k cbm × ₹${BL.liqRate.map(n0).join(' / ₹')} per cbm, 72-73% margin) and gas (throughput ${BL.throughput.map(t => n1(t / 1000)).join(' / ')} mn t × ~₹1,220 a tonne plus ammonia, 84% margin), less ₹${AS.unallocated.join(' / ')} cr unallocated. Capex ₹${AS.capex.map(n0).join(' / ')} cr; depreciation ${AS.depRateOnGrossBlock}% of gross block; other income ₹${AS.otherIncome.join(' / ')} cr; interest ₹${AS.interest.join(' / ')} cr (~${intRate.map(n1).join(' / ')}% of average net debt, lifted as JNPA leaves CWIP). Tax at ${AS.minorities.taxOnPbt.join(' / ')}% (₹${taxOnly.map(n0).join(' / ')} cr) plus minorities of ₹${MI.join(' / ')} cr (the engine carries both in one line). No equity raise is modelled. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit (after minorities)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'FY26A', 'GAM FY27E', 'GAM FY28E', 'Street FY28E'], rows: [
      ['Revenue (₹ cr)', '923', '{{F.sales.0|num}}', '{{F.sales.1|num}}', 'n.a.'],
      { hl: true, cells: ['**EBITDA (₹ cr)**', '**687**', '**{{F.ebitda.0|num}}**', '**{{F.ebitda.1|num}}**', `**~${n0(jefEb28)} (Jefferies, implied)**`] },
      ['LPG throughput (mn t)', '3.9', n1(BL.throughput[0] / 1000), n1(BL.throughput[1] / 1000), '~8.3 (Jefferies: ~46% CAGR FY26-28E)'],
      ['EPS (₹)', '2.80', '{{F.eps.0|n2}}', '{{F.eps.1|n2}}', 'n.a.'],
    ], source: 'Jefferies via Upstox (10-Jun-2026): ~41% EBITDA CAGR FY26-28E on ~46% LPG volume CAGR (our arithmetic on FY26 actuals). JM Financial cut FY27E/FY28E EBITDA by 6%/4% (levels not public).' } },
    { callout: `We are well below Jefferies on FY28E EBITDA (~${Math.round((1 - F.ebitda[1] / jefEb28) * 100)}% lower) because we assume LPG throughput of ${n1(BL.throughput[1] / 1000)} mn t in FY28E, not ~8 mn t: that would mean more than doubling volumes in two years through a war. EPS slips in FY27E (${pc(F.epsGrowth[0])}) as depreciation, interest and a normal tax rate catch up, then ${pc(F.epsGrowth[1])} in FY28E. At ₹${n0(price)} the stock trades at ${n1(peFwdNow)}x FY28E and ${n1(sepPe)}x Sep-28E EPS.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };

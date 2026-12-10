// Jyoti CNC report, part 4: Q1FY27 and the outlook, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./JYOTICNC.ctx');
const { C, D, F, n0, n1, n2, pc, Q1, FY26, SQ, ST, ttmOI } = X;
const OH = D.ownership, MG = C.management, QC = Q1.consolidated;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: revenue +24%, profit −20%; India strong, Huron and forex weak',
  blocks: [
    { p: `Consolidated revenue rose 24% to ₹${n1(QC.revenue)} cr (standalone +37% to ₹${n1(Q1.standalone.revenue)} cr; the consolidated figure nets off ₹35 cr of sales from India to Huron). Machines sold rose 26% to ${n0(Q1.machines)}. EBITDA was ₹${n1(QC.ebitda)} cr (${QC.ebitdaMargin}%) after a ₹${QC.fxLoss} cr unrealised forex loss (₹${n1(QC.adjEbitda)} cr, 23.4%, before it), against ₹100 cr (24.4%) a year earlier. Huron billed ~€3 mn against ~€6.5 mn built because it now waits for export licences, which management says cost ~₹35 cr of revenue and ₹20-22 cr of margin. Interest doubled to ₹${n1(QC.finance)} cr on the new plant's loans (management chose not to capitalise it), other income fell from ₹20.5 cr to ₹${QC.otherIncome} cr, and profit fell 20% to ₹${n1(QC.pat)} cr (EPS ₹${QC.eps}). Order intake was ₹${n0(Q1.orderIntake)} cr and the order book rose to ₹${n0(Q1.orderBook)} cr. The stock fell more than 10% intraday on the results.` },
    { exhibit: { type: 'table', title: 'What management said (Q1FY27 call, 7-Aug-2026; Q4FY26 call, 29-May-2026)', head: ['Topic', 'Statement'], wide: [1], rows: [
      ['Growth', '25-30% revenue growth in FY27 ("we are fully committed"); "more than 8,000 machines this year"; H2 "particularly robust"'],
      ['Margin', 'EBITDA ~25% "and sometimes go plus"; "we will not go down by 25%" even as realisation falls toward ₹30 lakh a machine'],
      ['Capacity', '10,000-machine plant by end-Sep-2026; machine shop, assembly, sheet metal and paint shop ready; foundry ~1 month late (October)'],
      ['Capex and debt', 'FY27 capex ₹200-250 cr; debt flat this year; self-imposed limit of debt ~2x EBITDA'],
      ['Cash flow', 'Operating cash flow ~50% of EBITDA in FY27; working capital to improve "drastically" once the plant runs'],
      ['Orders', 'FY27 order intake ₹2,500-3,000 cr; record bookings in July; EMS customers still delaying'],
      ['Huron', 'FY27 revenue ₹300-325 cr, EBITDA 8-10%, PAT positive; 7-8 machines awaiting licences; no impairment expected'],
      ['New products', 'NX double-column machine (railway bogies, heavy engineering; 6m, with 8m and 10m in development); own CNC controller in ~2 years'],
    ], source: 'Q1FY27 and Q4FY26 call transcripts and presentations (BSE)' } },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: ₹178 cr peak (Q4FY25), ₹109 cr in Q1FY27', unit: 'EBITDA before other income (₹ crore)', x: 'Q.labels', series: [{ name: 'EBITDA', ref: 'Q.ebitda', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Quarterly interest cost doubled to ₹24 cr', unit: 'Finance cost (₹ crore)', x: 'Q.labels', series: [{ name: 'Interest', ref: 'Q.interest', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: amber. Unbilled revenue, a revenue reversal and an emphasis of matter',
  blocks: [
    { p: `Three things make Jyoti's reported profit harder to trust than most. **First, revenue recognised before billing:** unbilled revenue (contract assets) was ₹${n0(FY26.unbilled)} cr at Mar-2026, 29% of FY26 revenue, up from ₹${n0(FY26.unbilledFY25)} cr. **Second, the Huron reversal:** ₹67 cr booked on percentage of completion had to be reversed in Q4FY26, and Huron's rule has changed, so its quarters are now lumpy. **Third, forex:** FY26 other income of ₹${n1(FY26.otherIncome)} cr included a ₹${n1(FY26.fxGain)} cr exchange gain (9% of pre-tax profit), while Q1FY27 carried a ₹10 cr unrealised loss inside EBITDA. On the plus side, FY26 had no exceptional items (FY25: ₹9.1 cr of TDS compounding charges), and there are no minorities.` },
    { exhibit: { type: 'table', title: 'Earnings-quality checklist', head: ['Item', 'Finding'], wide: [1], rows: [
      ['Auditor and opinion', `${MG.auditor} Unqualified opinions with an emphasis of matter on the Huron investigation (AR FY26)`],
      ['Revenue recognition', `Unbilled revenue ₹${n0(FY26.unbilled)} cr; Huron moved from percentage of completion to licence-based recognition; ₹67 cr reversed`],
      ['Cash conversion', `Operating cash flow −₹48 cr / −₹105 cr / +₹${n0(FY26.cfo)} cr (FY24-26) vs EBITDA ₹301 / 491 / 527 cr; inventory 453 days`],
      ['Other income', `₹${n1(FY26.otherIncome)} cr in FY26 (interest ₹${n1(FY26.interestIncome)} cr, forex ₹${n1(FY26.fxGain)} cr); ₹${n0(ttmOI)} cr in the four quarters to Jun-2026`],
      ['Capitalisation', 'Key audit matter: ₹139 cr of additions in FY26; interest on the new plant expensed, not capitalised, in Q1FY27 (conservative)'],
      ['Related parties', MG.relatedParty],
      ['Contingent items', `Standby letters of credit and comfort ₹${n0(FY26.sblcComfort)} cr; LCs and guarantees ₹${n0(FY26.lcBg)} cr; disputed indirect taxes ~₹24 cr (AR FY26 note 33)`],
    ], source: 'AR FY26 (notes 13, 25, 33, 35, 42; auditor\'s reports; cash-flow statement); Screener.in; calls' } },
    { callout: '**Accounting flag: AMBER.** Nothing we read suggests the Indian profit is overstated, and Q1FY27\'s decision to expense rather than capitalise interest is conservative. But the size of unbilled revenue and inventory against weak cash flow, the Huron reversal and the open investigation mean the profit needs to be confirmed by cash before it deserves full trust.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The promoter group holds ${n2(OH.promoters)}% (Jun-2026), unchanged since listing: ${OH.named} **Pledge:** ${OH.pledge} At Jun-2026 FIIs held ${n2(OH.fiis)}%, domestic institutions ${n2(OH.diis)}% (mutual funds ${n2(OH.mfs)}%, insurers ${n2(OH.insurance)}%) and the public ${n2(OH.public)}% across ~${n0(OH.shareholders / 1000)},000 holders. Foreign funds cut from 9.91% (Sep-2025) to 6.29% around the investigation; retail holders rose from ~73,000 to ~90,000 in the June quarter.` },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a founder-run company with an open investigation, a pledge and thin disclosure',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Leadership', `${MG.cmd}; ${MG.wtd}; CFO ${MG.cfo}`, 'Founder-driven'],
      ['Execution', 'Revenue 3.9x FY21-FY26 and capacity 4,400 → 6,000 → 16,000; but FY26 growth (+15%) below the 25-30% guided, and the cash promises have not yet been met', 'Mixed'],
      ['Subsidiary control', 'Huron\'s Director General under formal investigation; management says compliance was in order; the auditor added an emphasis of matter', 'Red'],
      ['Capital allocation', 'IPO money repaid debt, then debt rose again for capacity; no dividend; capex within guidance', 'Fair'],
      ['Promoter behaviour', '62.55% unchanged since listing; but 20.92% of promoter shares pledged (co-promoter A. Virani), more in Aug-2026; loans to and from promoter LLP Jyoti International (₹198 cr each way in FY26)', 'Amber'],
      ['Board', `${MG.independents}; three executive directors`, 'Fair'],
      ['Disclosure', 'No quarterly Huron P&L; analysts asked for it and for a change of auditor on the Q1FY27 call; consolidated and standalone figures confuse even regular analysts', 'Weak'],
      ['Pay', 'CMD paid 43x the median employee (₹2.77 lakh); CFO pay +142% in FY26 (AR FY26)', 'Reasonable'],
    ], source: 'AR FY26 (board\'s report, notes 35 and 42); calls; Trendlyne shareholding (Jun-2026); press as cited' } },
    { callout: '**Governance flag: RED** while the Huron investigation is open. We do not allege wrongdoing; the company denies it. But a French criminal investigation into a subsidiary\'s exports, a pledged promoter stake and thin subsidiary disclosure are exactly the issues that keep long-only investors away and cap the multiple.' },
  ],
};

const withEps = ST.filter(s => s.eps && s.current);
const sdc = d => `${+d.slice(8)}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'][+d.slice(5, 7) - 1]}`;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}, well below the street',
  blocks: [
    { p: 'Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} (standalone machines × realisation plus Huron, chapter "India business"); EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr as the plant is capitalised; interest ₹{{F.interest.0|num}} / ₹{{F.interest.1|num}} / ₹{{F.interest.2|num}} cr; other income ₹{{F.otherIncome.0|num}} / ₹{{F.otherIncome.1|num}} / ₹{{F.otherIncome.2|num}} cr (no forex gains); tax {{as.taxRate.0|pct}} / {{as.taxRate.1|pct}} / {{as.taxRate.2|pct}}. Working capital is held at FY26\'s ratio to revenue (89%), so the model shows weak operating cash flow and rising net debt: this is our main difference from management, which expects cash flow of ~50% of EBITDA.' },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Interest', ref: 'fin.interest' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (gross to FY26; cash net of debt in forecasts)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (notes with estimates, latest per broker)', head: ['', 'GAM', ...withEps.map(s => `${s.broker} (${sdc(s.date)})`)], rows: [
      ['EPS FY27E (₹)', '{{F.eps.0|n2}}', ...withEps.map(s => n2(s.eps.FY27E))],
      ['EPS FY28E (₹)', '{{F.eps.1|n2}}', ...withEps.map(s => n2(s.eps.FY28E))],
      { hl: true, cells: ['**GAM vs broker, FY28E EPS**', '', ...withEps.map(s => `**${pc((F.eps[1] / s.eps.FY28E - 1) * 100)}**`)] },
    ], source: 'Bajaj Broking (13-Aug-2026, read in full); Nirmal Bang (24-Jun-2026 initiation; estimates from its 21-Jul-2026 coverage table).' } },
    { callout: '**Where we differ:** our FY28E EPS is about a fifth below Bajaj (₹25.2) and Nirmal Bang (₹26.6). Revenue is similar to Bajaj (₹2,616 cr FY27E) but below Nirmal Bang (₹3,003 cr); the gap is mostly below EBITDA: we carry Q1FY27\'s interest run-rate (~₹90 cr a year), depreciation on the new plant, no forex gains and a 23.5-24.5% margin rather than 25%+. If the plant ramps as guided and Huron books its deferred machines, the street\'s numbers are reachable; we would rather see it first.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };

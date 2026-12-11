// Graphite India report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./GRAPHITE.ctx');
const { C, D, F, n0, n1, A, b, MULT, A26, yr } = X;
const Q = C.q1fy27, G = D.governance, E = D.street.emkayEstimates;

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: operating EBITDA ₹${n0(Q.opEbitda)} cr (17.1%), the best of the last twelve quarters, on volume and costs, not price`,
  blocks: [
    { p: `Revenue was ₹${n0(Q.revenue)} cr (+${Q.revenueYoY}% YoY, +3% QoQ), operating EBITDA ₹${n0(Q.opEbitda)} cr at a ${Q.opMargin}% margin (company EBITDA including ₹${Q.otherIncome} cr of other income: ₹${Q.companyEbitda} cr) and net profit ₹${n0(Q.pat)} cr (EPS ₹${Q.eps}). Utilisation was 97% (82% a year earlier). About ₹23 cr of the EBITDA was the release of earlier inventory write-downs (₹47 cr at Mar-26, ₹24 cr at Jun-26), so the underlying margin was ~14.4%. Graphite and carbon revenue rose 15.5% to ₹${Q.segments.ge} cr and steel more than doubled to ₹${Q.segments.steel} cr. Net cash rose to ₹${n0(Q.netCash)} cr.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated, ₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Revenue', '665', '816', n0(Q.revenue)],
      ['Other income', '150', '39', String(Q.otherIncome)],
      ['Company EBITDA (incl. other income)', '193', '(100)', String(Q.companyEbitda)],
      ['Operating EBITDA (our basis)', '43', '(139); 103 before the GrafTech loss', String(Q.opEbitda)],
      ['Depreciation', '24', '23', String(Q.dep)],
      ['Net profit', '133', '(105)', String(Q.pat)],
      ['Inventory write-down at quarter end', '77', '47', String(Q.nrvBalJun26)],
      ['Utilisation (standalone)', '82%', '104%', '97%'],
    ], source: 'Q1FY27 presentation (4-Aug-2026) pp.8-13; Q4FY26 presentation (28-May-2026); Screener.in' } },
    { exhibit: { type: 'table', title: 'What management said (known by 30-Sep-2026)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Q1FY27 chairman\'s message', Q.chairman],
      ['Price increases (NDR, Sep-2026)', C.industry.graftechExit],
      ['Costs (NDR)', C.industry.costs],
      ['Trade cases', C.industry.trade],
      ['Anode and advanced materials', `${C.history.sgam} ${C.history.advanced}`],
    ], source: 'Q1FY27 presentation; Emkay NDR note (15-Sep-2026), which reports the chairman\'s comments at the investor roadshow. GIL does not hold earnings calls.' } },
    { callout: `**What we assume for the rest of FY27:** Q2-Q4 operating EBITDA of ~₹${n0(F.ebitda[0] - Q.opEbitda)} cr (~₹${n0((F.ebitda[0] - Q.opEbitda) / 3)} cr a quarter), with no further write-down releases, flat-to-slightly-higher prices into the CY2027 contract season and the first new phase late in Q4. FY27E EBITDA ₹${n0(F.ebitda[0])} cr against Emkay's ₹${n0(E.ebitda[0])} cr. Q2FY27 results are due by mid-November 2026.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: watch the write-down releases, the fair-value gains and what the company calls EBITDA',
  blocks: [
    { p: `S. R. Batliboi & Co. (EY) gave an unmodified opinion on FY26 with the net realisable value of electrode inventory as a key audit matter. Four adjustments matter. (1) **Company "EBITDA" includes other income**: FY26 ₹375 cr = operating ₹${n0(A.ebitda[b])} cr + other income ₹174 cr. We value operating EBITDA. (2) **Inventory write-downs move EBITDA between years**: −₹292 cr in FY24, +₹215 cr in FY25, +₹66 cr in FY26, +₹23 cr in Q1FY27. Underlying EBITDA was ~₹${n0(yr('FY24').ebitdaAdj)} / ${n0(yr('FY25').ebitdaAdj)} / ${n0(A26.ebitdaAdj)} cr in FY24-26; we use these figures in our multiple history. (3) **Other income is mostly mark-to-market**: ₹3,634 cr of investments are at fair value through profit, so FY25's ₹336 cr gain and Q4FY26's ₹242 cr GrafTech loss both ran through profit; quarterly the loss sat in operating expenses, annually it nets in other income. (4) **One-offs**: the ₹954 cr Bengaluru land gain (FY24) and labour-code charges (−₹11 cr in FY26) are exceptional; our EPS history excludes them.` },
    { exhibit: { type: 'table', title: 'From the company\'s numbers to ours (FY26, ₹ crore)', head: ['', '₹ crore', 'Note'], wide: [2], rows: [
      ['Company EBITDA (incl. other income)', '375', 'Q4FY26 presentation'],
      ['Less: other income', '−174', 'AR FY26 note 23'],
      { hl: true, cells: ['**Operating EBITDA (our basis, = Screener)**', `**${n0(A.ebitda[b])}**`, 'Audited P&L'] },
      ['Less: release of inventory write-down', '−66', '₹113 cr (Mar-25) → ₹47 cr (Mar-26)'],
      ['EBITDA before write-down entries', n0(A26.ebitdaAdj), 'Used in our multiple history'],
      ['Net profit to owners / EPS', '175 / ₹8.97', 'Minorities carried a ₹4 cr loss'],
      ['Cash from operations / capex', `${n0(A.cfo[b])} / ${n0(A.capex[b])}`, 'Screener cash flow'],
    ], source: 'AR FY26; Q4FY26 presentation; Screener.in; GAM' } },
    { callout: '**Our approach:** forecasts carry no write-downs, releases or fair-value items; other income is a portfolio return. A patch puts Screener\'s net profit on the after-minorities basis (₹4 cr in FY26); the Excel model reads the raw row.' },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `The Bangur family's promoter group owns ${CT.promoters}% (Jun-2026), unchanged for years; Emerald Company Pvt Ltd alone holds 61.33%. ${OH.pledge} Indian institutions own ${CT.dii}%, foreign investors ${CT.fii}% and the public ${CT.public}% (~${n0(CT.shareholders)} holders). The free float is ~35%.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h, p.toFixed(2) + '% (Mar-26)']), ['Promoter group, total (Jun-26)', CT.promoters + '%'], ['Domestic institutions (Jun-26)', CT.dii + '%'], ['Foreign investors (Jun-26)', CT.fii + '%'], ['Public and others (Jun-26)', (CT.public + CT.government).toFixed(2) + '%']], source: `${OH.src}. ${OH.namedNote}` } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: conservative and clean in the main; the questions are about capital allocation, not conduct',
  blocks: [
    { p: G.board },
    { verdicts: [
      ['Balance-sheet discipline', 'Good', 'Net cash every year since FY15; dividends through the downturn; AA+ rating.', 'The reason the company survived seven lean years without dilution.'],
      ['Treasury management', 'Watch', G.treasury, 'Returns are reasonable over time but volatile; a 9.8% stake in a struggling competitor is an unusual use of shareholders\' cash.'],
      ['Capital allocation ahead', 'Watch', 'The ₹46.5 bn plan (₹34.5 bn anodes, ₹12 bn renewables) is far larger than anything since FY19; phasing and approvals not published.', 'The single biggest governance question for the next three years.'],
      ['Related parties', 'Minor', G.relatedParty, 'Small sums.'],
      ['Board pay', 'Minor', 'Non-executive chairman\'s commission ₹2.30 cr (FY26) on profit of ₹175 cr; special resolution at the AGM.', 'Not material.'],
      ['Disclosure', 'Weak', 'No earnings calls; no volume or price disclosure; strategy is learnt through broker roadshows.', 'Makes the stock harder to own and model.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (8-Jul-2026); presentations; Emkay NDR note' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EBITDA ₹${F.ebitda.map(n0).join(' / ')} cr in FY27-29E; EPS ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])}`,
  blocks: [
    { p: `We forecast revenue from the segment build and one EBITDA margin for the group (15% / 20% / 21%), then add depreciation (4.6% of gross block: ₹${F.dep.map(n0).join(' / ')} cr), other income (₹${F.otherIncome.map(n0).join(' / ')} cr), finance cost (₹16 / 20 / 25 cr), tax at 24% and a 40% payout. Capex is ₹450 / 600 / 600 cr (expansion, renewables, anode pilot). Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit to owners', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', 'Emkay (15-Sep-2026)'], rows: [
      ['FY27E revenue (₹ cr)', n0(F.sales[0]), n0(E.revenue[0])], ['FY28E revenue (₹ cr)', n0(F.sales[1]), n0(E.revenue[1])],
      ['FY27E EBITDA (₹ cr)', n0(F.ebitda[0]), n0(E.ebitda[0])], ['FY28E EBITDA (₹ cr)', n0(F.ebitda[1]), n0(E.ebitda[1])], ['FY29E EBITDA (₹ cr)', n0(F.ebitda[2]), n0(E.ebitda[2])],
      ['FY27E EPS (₹)', n1(F.eps[0]), n1(E.eps[0])], ['FY28E EPS (₹)', n1(F.eps[1]), n1(E.eps[1])],
      ['Multiple', `${MULT.base}x Sep-28E EBITDA`, '13.5x Sep-27E EBITDA'],
    ], source: 'Emkay NDR note (15-Sep-2026); GAM Research. Jefferies\' estimates are not available to us.' } },
    { callout: `**Where we differ:** on price and cost, not volume. Emkay's FY28E EBITDA (₹${n0(E.ebitda[1])} cr, 24.6% margin) assumes realisations and costs we see as the upside case; ours (₹${n0(F.ebitda[1])} cr, 20%) is what Q1FY27's spread plus the new capacity and modest price gains deliver. Our FY27E is close to theirs (₹${n0(F.ebitda[0])} cr vs ₹${n0(E.ebitda[0])} cr). Our EPS is helped by ~₹${n0(F.otherIncome[1])} cr of treasury income a year, which Emkay also counts.` },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };

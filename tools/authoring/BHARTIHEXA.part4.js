// Bharti Hexacom report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./BHARTIHEXA.ctx');
const { C, D, F, SG, n0, n1, bld, MULT, AS } = X;
const QC = C.q1fy27;
const sq = q => SG.quarterly.find(r => r.q === q);
const Q3 = ['Q1FY26', 'Q4FY26', 'Q1FY27'];

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27', kicker: 'Latest quarter', title: `Q1FY27: revenue +10.9%, ARPU ₹${QC.arpu} (+5.1%), net profit ₹${n0(QC.netIncome)} cr (+23%); net adds and homes slowed`,
  blocks: [
    { p: `In the Jun-2026 quarter revenue rose 10.9% to ₹${n0(QC.revenue)} cr (+4.0% QoQ, helped by one extra day). Mobile revenue was ₹${n0(QC.mobileRev)} cr (+9.3%) on ARPU of ₹${QC.arpu} and ${n1(QC.mobileSubsM)} m customers (+210k in the quarter, churn 2.3%); smartphone customers rose by 344k. Homes revenue was ₹${n1(QC.homesRev)} cr (+61%) with 75k net adds. EBITDA on the Screener basis was ₹${n0(QC.ebitdaScreener)} cr (52.7%); the company's EBITDA ₹${n0(QC.ebitdaCo)} cr (54.8%). Energy cost fell 10.5% YoY on seasonal solar and one-offs; the diesel price rise was only partly in the quarter. Net profit was ₹${n1(QC.netIncome)} cr (EPS ₹${QC.eps}), with no exceptional items. Capex was ₹${n0(QC.capex)} cr. Operating cash flow of ₹1,563 cr (incl. ₹242 cr from payables) cut net debt excluding leases from ₹2,030 cr to ₹${n0(QC.netDebtExLease)} cr. MOSL called the quarter a beat (revenue 2% and EBITDA 3% above its estimates); Emkay also said results were ahead of expectations but kept Reduce on valuation.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance', head: ['', ...Q3], rows: [
      ['Revenue (₹ cr)', ...Q3.map(q => n0(sq(q).totalRev))],
      ['Mobile revenue (₹ cr)', ...Q3.map(q => n0(sq(q).mobileRev))],
      ['Homes revenue (₹ cr)', ...Q3.map(q => n1(sq(q).homesRev))],
      ['EBITDA, company basis (₹ cr)', ...Q3.map(q => n0(sq(q).coEbitda))],
      ['Mobile EBITDA margin', ...Q3.map(q => sq(q).mobileMargin + '%')],
      ['Homes EBITDA margin', ...Q3.map(q => sq(q).homesMargin + '%')],
      ['ARPU (₹)', ...Q3.map(q => sq(q).arpu)],
      ['Mobile customers (m)', ...Q3.map(q => n1(sq(q).mobileSubsM))],
      ['Homes customers (000)', ...Q3.map(q => sq(q).homesSubsK)],
      ['Capex (₹ cr)', ...Q3.map(q => n0(sq(q).capex))],
      ['Net debt excl. leases (₹ cr)', ...Q3.map(q => n0(sq(q).netDebtExLease))],
    ], source: 'Company quarterly reports (Q4FY26, Q1FY27)' } },
    { exhibit: { type: 'table', title: 'What management said on 5-Aug-2026', head: ['Point'], wide: [0], rows: C.callQ1fy27.map(t => [t]), source: 'Q1FY27 earnings webinar transcript (joint with Bharti Airtel), filed 10-Aug-2026' } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: cash-backed, but regulatory items and the EBITDA definition need watching',
  blocks: [
    { verdicts: [
      ['Cash conversion', 'Good', 'Operating cash flow ₹4,464 cr in FY26 vs Screener EBITDA ₹4,890 cr; customers prepay, so working capital is negative.', 'Profits turn into cash.'],
      ['EBITDA definition', 'Watch', 'Company EBITDA adds USOF grants (₹145 cr in FY26) and other income items and adds back charity; ₹179 cr above Screener in FY26.', 'We value on the lower Screener basis, as brokers do.'],
      ['Exceptional items', 'Watch', 'Every year has one: FY24 −₹407 cr, FY25 +₹213 cr (AGR-linked interest waiver less levies), FY26 −₹34 cr (labour codes, levies).', 'Regulatory noise; our forecasts carry none.'],
      ['Leases', 'Neutral', 'Ind AS 116: tower and site rentals sit in depreciation and interest, not in EBITDA. EBITDAaL (after leases) was 48.2% in Q1FY27 vs 54.8%.', 'We include leases in net debt to match.'],
      ['Contingent liabilities', 'Watch', '₹161 cr of claims plus a ₹458 cr one-time spectrum charge demand under a court stay.', 'Small vs equity of ₹7,647 cr.'],
      ['Deferred tax', 'Neutral', 'Deferred tax credits (₹50 cr in Q1FY27) lower the tax rate below 25%; current tax is higher.', 'We use 25.2-25.5%.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Earnings quality scorecard', source: 'AR FY26 (notes 15, 20, 21.1, 28); Q1FY27 quarterly report' },
  ],
};

const OW = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `Bharti Airtel owned ${OW.promoter.pct}% at Jun-2026, unchanged since the IPO. ${OW.tcil.name} owned ~${OW.tcil.pct}% (shown inside "public" because the government is not a promoter); ${OW.tcil.note} Foreign investors held ${OW.fii}% (down from 5.06% at Sep-24), domestic institutions ${OW.dii}% (up from 8.88%), and ~${n0(OW.shareholders)} shareholders the rest. The true free float is therefore only ~15%.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [[OW.promoter.name + ' (promoter)', OW.promoter.pct + '%'], [OW.tcil.name, '~' + OW.tcil.pct + '%'], ['Domestic institutions', OW.dii + '%'], ['Foreign investors', OW.fii + '%'], ['Others (incl. retail)', '~' + OW.retailAndOthers + '%']], source: 'Q1FY27 quarterly report; BSE shareholding pattern (Jun-2026)' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: run as part of Airtel, with related-party contracts at the centre of the business',
  blocks: [
    { p: `The CEO is ${C.management.ceo.replace(' (CEO)', '')}; the CFO, ${C.management.cfo}; the chairman, ${C.management.chairman}. Results are presented by Bharti Airtel's group CFO (Soumen Ray, a Hexacom director) in a joint call with the parent, and Hexacom's questions come after Airtel's. ${C.relatedParty.note}` },
    { verdicts: [
      ['Execution', 'Good', 'Revenue share up 925 bp in five years; margins up every year since FY21.', 'Airtel\'s execution, applied locally.'],
      ['Capital allocation', 'Good', 'Bank debt repaid; payout 33% (FY25) and 52% (FY26); no diversification.', 'Cash comes back to shareholders.'],
      ['Related parties', 'Watch', 'Up to ₹4,200 cr a year with Airtel (45% of turnover) and ₹2,000 cr with Indus Towers; brand royalty up to ₹70 cr.', 'Terms are set inside the group; minorities vote on the materiality approvals.'],
      ['Minority shareholders', 'Watch', 'Airtel 70%, TCIL ~15%, free float ~15%.', 'Small float; group decides.'],
      ['Disclosure', 'Good', 'Full quarterly report with KPIs, segment P&L and net-debt schedule.', 'Better than most mid-caps.'],
      ['Government', 'Watch', 'The government is a creditor (₹2,694 cr DPL) and a 15% seller-in-waiting.', 'OFS overhang.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (AGM notice items 6-7); Q1FY27 quarterly report and call' },
  ],
};

const SB = D.street.brokers, mo = SB.find(b => /Motilal/.test(b.broker)), em = SB.find(b => /Emkay/.test(b.broker));
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(F.eps[0])} in FY27E, ₹${n1(F.eps[1])} in FY28E, ₹${n1(F.eps[2])} in FY29E`,
  blocks: [
    { p: `We build mobile revenue from average customers × ARPU × 12 plus other mobile revenue, homes from customers × ARPU, and EBITDA from segment margins, less ₹${AS.unallocated.join(' / ')} cr of items the company counts in EBITDA but Screener does not. Capex ₹${AS.capex.map(n0).join(' / ')} cr (including ~₹350 cr a year of new leases); depreciation at ${AS.depRateOnGrossBlock}% of gross block; other income ₹${AS.otherIncome.map(n0).join(' / ')} cr; finance cost ₹${AS.interest.map(n0).join(' / ')} cr; tax ${AS.taxRate.join(' / ')}%; payout 50%.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', 'Motilal Oswal (5-Aug)', 'Emkay (5-Aug)'], rows: [
      ['Revenue FY27E / FY28E (₹ cr)', `${n0(F.sales[0])} / ${n0(F.sales[1])}`, '10,504 / 12,160', '10,424 / 11,790'],
      ['EBITDA FY27E / FY28E (₹ cr)', `${n0(F.ebitda[0])} / ${n0(F.ebitda[1])}`, '5,688 / 6,950', '5,591 / 6,500'],
      ['EBITDA FY29E (₹ cr)', n0(F.ebitda[2]), '8,040', '7,205'],
      ['EPS FY27E / FY28E (₹)', `${n1(F.eps[0])} / ${n1(F.eps[1])}`, '45.6 / 62.5', '44.4 / 56.2'],
      ['ARPU FY27E / FY28E (₹)', `${bld[0].arpu} / ${bld[1].arpu}`, '270 / 301', 'n.a.'],
      ['Method', `${MULT.base}x Sep-28E EV/EBITDA`, mo.multiple, em.multiple],
    ], source: 'MOSL and Emkay Q1FY27 result updates (5-Aug-2026); GAM Research' } },
    { callout: `**Where we differ:** our EBITDA sits between MOSL (which assumes a ~15% tariff hike in Q3FY27) and Emkay (which thinks the street's ARPU is too high). Our FY28E EPS is below MOSL's mainly because our FY28E EBITDA is ~5% lower (a ~10% rather than ~15% tariff round), and above Emkay's because we do assume a round.` },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };

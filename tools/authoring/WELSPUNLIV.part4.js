// Welspun Living report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./WELSPUNLIV.ctx');
const { C, D, F, SG, M, n0, n1, bld, ebSep, MULT, AS } = X;
const Q = C.q1fy27, FY = C.fy26, AC = C.accounting, CT = D.ownership.categories, E = D.street.estimates, CL = C.claims;
const sq = q => SG.quarterly.find(r => r.q === q);
const q3 = ['Q1FY26', 'Q4FY26', 'Q1FY27'];
const closeOn = d => M.price.series.filter(r => r[0] <= d).slice(-1)[0][1];
const pxQ1 = closeOn('2026-08-13');

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: revenue +24%, EBITDA ₹${n0(Q.ebitdaScreener)} cr against ₹${n0(sq('Q1FY26').screenerEbitda)} cr, on volumes coming back after the duty cut`,
  blocks: [
    { p: `In the June 2026 quarter revenue from operations was ₹${n0(Q.revenue)} cr (+24% YoY, +15% QoQ). EBITDA was ₹${n0(Q.ebitdaCompany)} cr on the company's basis (${Q.marginCompany}% of total income) and ₹${n0(Q.ebitdaScreener)} cr on Screener's (${sq('Q1FY27').screenerMargin}%). Profit to owners was ₹${n0(Q.patOwners)} cr (+84%), EPS ₹${Q.eps}. Home-textile B2B sales rose 31% and branded 26%; bath linen ran at 83%. Gross margin fell 246 bp from a year earlier on dearer raw materials, so the gain came from volume and fixed-cost absorption, not price.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated, ₹ crore)', head: ['', ...q3], rows: [
      ['Revenue from operations', ...q3.map(q => n0(sq(q).sales))],
      ['EBITDA, Screener basis', ...q3.map(q => n0(sq(q).screenerEbitda))],
      ['EBITDA margin, Screener basis', ...q3.map(q => n1(sq(q).screenerMargin) + '%')],
      ['Home-textile segment EBITDA (company basis)', ...q3.map(q => n0(sq(q).htEbitda))],
      ['Flooring segment EBITDA (company basis)', ...q3.map(q => n0(sq(q).flEbitda))],
      ['Net profit to owners', ...q3.map(q => n0(sq(q).patOwners))],
    ], source: 'Screener.in (consolidated, Profit for EPS); segment figures from the quarterly presentations' } },
    { exhibit: { type: 'table', title: 'What management said on 13-Aug-2026 (known by 30-Sep)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['FY27 guidance', Q.guidance],
      ['Tariffs', C.tariffs.statusAsOf],
      ['Vapi flood', Q.vapi],
      ['Utilisation', C.capacity.guidance],
      ['Gross margin', Q.grossMargin],
    ], source: 'Q1FY27 earnings call and presentation (13-Aug-2026)' } },
    { callout: `**What happened after the results (to 30-Sep):** the share price rose from ₹${n0(pxQ1)} on 13-Aug to ₹${n0(X.price)}, a gain of ${n0((X.price / pxQ1 - 1) * 100)}%. Jefferies upgraded to Buy on 9-Sep with a ₹260 target; RoSCTL was extended to 31-Dec-2026 on the last day of September; the promoter family trust was reported to have sold 2.59% on 23-Sep. No results were published in the period. Q2FY27 results (due by mid-November 2026) will carry the Vapi flood; we assume a weak second quarter inside our FY27E EBITDA of ₹${n0(bld[0].ebitda)} cr, which needs ₹${n0((bld[0].ebitda - Q.ebitdaScreener) / 3)} cr a quarter for the rest of the year against ₹${n0(Q.ebitdaScreener)} cr in Q1.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audit; two things to know are the EBITDA definition and ₹553 cr of government grants receivable',
  blocks: [
    { p: `The FY26 accounts carry an unmodified opinion from ${AC.auditor.split(';')[0]} (EY network). Four points. (1) **EBITDA definition.** The company's EBITDA includes other income: ₹${n0(FY.ebitdaCompany)} cr, 9.1% of total income in FY26. Screener's operating profit excludes it: ₹${n0(FY.ebitdaScreener)} cr, 8.4% of revenue. We forecast and value on Screener's basis and add other income below; the company's "low-teens" margin guidance is on its own basis. (2) **Government grants.** ${AC.grantsReceivable.note} The auditor's one key audit matter on the consolidated accounts is the measurement of these grants. The balance fell in FY26, which is the right direction; it is still about ${(AC.grantsReceivable.mar26 / FY.patOwners).toFixed(1)}x FY26 profit to owners. (3) **Export incentives** sit inside revenue and are not split out in what we read; RoSCTL has been extended only to 31-Dec-2026. (4) **Exceptional item:** ${AC.exceptional} We leave it in reported profit.` },
    { exhibit: { type: 'table', title: 'From the company\'s numbers to ours (FY26, ₹ crore)', head: ['', '₹ crore', 'Note'], wide: [2], rows: [
      ['Company EBITDA (including other income)', n0(FY.ebitdaCompany), 'Q4FY26 presentation; 9.1% of total income'],
      ['Less: other income', '−' + n0(FY.otherIncome), 'Treasury income and other gains'],
      { hl: true, cells: ['**Operating profit, Screener basis (what we forecast)**', `**${n0(FY.ebitdaScreener)}**`, '8.4% of revenue; rounding ₹1 cr'] },
      ['Depreciation', '−' + n0(FY.dep), ''],
      ['Finance cost', '−' + n0(FY.finance), 'Includes interest on leases'],
      ['Other income', '+' + n0(FY.otherIncome), ''],
      ['Exceptional item', '−' + n0(FY.exceptional), 'Labour Codes'],
      ['Profit before tax', n0(FY.pbt), ''],
      ['Tax', '−' + n0(FY.tax), n1(FY.tax / FY.pbt * 100) + '% of PBT'],
      ['Minority interests', '−' + n0(FY.nci), 'Outside holders in subsidiaries (Welspun Global Brands is 98.03% owned)'],
      { hl: true, cells: ['**Profit to owners**', `**${n0(FY.patOwners)}**`, `EPS ₹${FY.epsBasic} on the old share count; ₹${(FY.patOwners / X.SH).toFixed(2)} on the ${X.SH} cr shares after the buyback`] },
    ], source: 'Annual Report FY26; Screener.in. Our model carries minorities inside the tax rate (26.3% for FY27E) because the engine has no minorities line.' } },
    { callout: '**Accounting flag: AMBER**, for the size of grant income and receivables against profit and for a margin target quoted on a basis that includes other income. Nothing in the audit report or notes we read suggests misstatement. Cash conversion was good in FY26: free cash flow ₹956 cr (management), helped by ₹776 cr released from working capital, which will not repeat.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The promoter group owned ${CT.promoters}% at Jun-2026, after the June buyback; the Welspun Group Master Trust is the main holder. Indian institutions held ${CT.dii}%, foreign investors ${CT.fii}% and the public ${CT.public}% across about ${(CT.shareholders / 1e5).toFixed(2)} lakh shareholders. The company names ${D.ownership.named.join(', ')} as its top institutional holders, without percentages.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'What the disclosures say about the promoters\' share dealings', head: ['When', 'Source wording', 'Source'], wide: [1], rows: [
    ['Aug-2024', CL[1].wording, 'India Infoline, 30-Aug-2024'],
    ['23-Sep-2026', CL[0].wording, 'Choice (summary of the Regulation 29(2) disclosure), 24-Sep-2026'],
  ], source: 'As cited. ' + CL[0].note } },
  { callout: `**How we read it:** both reported sales came within months of a company buyback (at ₹220 in August 2024 and ₹175 in June 2026) and the second came after the share price had risen ${n0((X.price / pxQ1 - 1) * 100)}% in seven weeks. A promoter selling is not wrongdoing and the group keeps control with about 63-64% if the September disclosure is as reported. But it is the seller who knows the business best, and it has now sold twice into strength. The Sep-2026 shareholding pattern, due in October, will confirm the figure.` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a professional structure inside a family group; promoter selling and double pay are the marks against',
  blocks: [
    { p: `${C.management.people.map(([n, r]) => `${n} (${r})`).join('; ')}. ${AC.board} ${C.management.auditor} ${C.management.wtdExit} ${AC.rating}` },
    { p: `**Related parties.** ${CL[2].wording} These are flows inside the consolidated group and cancel on consolidation; the point for a shareholder is that the listed company owns 98.03% of the exporting arm, not 100%, and that minorities (₹61 cr at book) take a small share of profit. **Pay.** ${CL[3].wording}` },
    { verdicts: [
      ['Execution', 'Good', 'Net debt cut from ₹1,603 cr to ₹775 cr in FY26 through a tariff shock; Nevada pillow plant started; Q1FY27 rebound.', 'Operations are well run.'],
      ['Capital allocation', 'Mixed', 'Two buybacks (₹278 cr at ₹220 in 2024; ₹252 cr at ₹175 in 2026); flooring has ₹1,569 cr of assets and loses money.', 'Cash is returned; the flooring bet has not paid.'],
      ['Promoter share dealings', 'Watch', 'Trust reported to have sold 3.9% in Aug-2024 and 2.59% on 23-Sep-2026 (sources in the ownership chapter).', 'Selling into strength, twice, close to buybacks.'],
      ['Pay', 'Watch', 'MD paid ₹4.35 cr plus 1% commission by the company and ₹4.31 cr plus 2% of profits by Welspun Global Brands.', 'Pay from two group entities is hard to assess against one profit.'],
      ['Board and audit', 'Good', 'Four independent directors of eight; S R B C & CO LLP; unmodified opinion.', 'Standard for a large family company.'],
      ['Group structure', 'Moderate', 'The Chairman also chairs Welspun Corp and Welspun Enterprises; exports go through a 98%-owned subsidiary and a US company held jointly with it.', 'More layers than the business needs.'],
      ['Disclosure', 'Good', 'Quarterly utilisation, channel and business mix, net debt; transcripts for every call.', 'Better than most textile peers. No June balance sheet.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Annual Report FY26 (corporate governance report, AGM notice); disclosures cited in the ownership chapter; GAM Research judgement' },
    { callout: '**Governance flag: AMBER.** Nothing in the filings we read establishes wrongdoing. Operations, audit and disclosure are good. The amber is for a promoter trust reported to have sold shares twice in two years while the company was buying its own, and for pay drawn from both the parent and a subsidiary.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(F.eps[0])} in FY27E, ₹${n1(F.eps[1])} in FY28E, ₹${n1(F.eps[2])} in FY29E; below the street on margin`,
  blocks: [
    { p: `We build revenue from four business lines plus other operating income (see the home-textiles chapter) and apply one consolidated margin on Screener's basis: ${F.ebitdaMargin.map(v => n1(v) + '%').join(' / ')}. Capex ₹${AS.capex.map(n0).join(' / ')} cr (guidance ₹400-500 cr for FY27); depreciation 4.7% of gross block; finance cost ₹${AS.interest.map(n0).join(' / ')} cr as debt is repaid (FY26: ₹${n0(FY.finance)} cr); other income ₹${AS.otherIncome.map(n0).join(' / ')} cr; tax and minorities ${AS.taxRate.map(v => n1(v) + '%').join(' / ')}. FY27E cash out to shareholders is 45.5% of profit: the ₹252 cr buyback plus a small dividend. We use ${X.SH} cr shares throughout.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit to owners', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates. Historical EPS is on the share count of each year; FY26 and forecasts on 94.47 cr shares.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', 'MOFSL (13-Aug)', 'Arihant (14-Aug)'], rows: [
      ['FY27E revenue (₹ cr)', n0(F.sales[0]), n0(E.mofsl.sales[0]), 'n.d.'],
      ['FY28E revenue (₹ cr)', n0(F.sales[1]), n0(E.mofsl.sales[1]), n0(E.arihant.salesFY28)],
      ['FY27E EBITDA (₹ cr)', n0(F.ebitda[0]), n0(E.mofsl.ebitda[0]), 'n.d.'],
      ['FY28E EBITDA (₹ cr)', n0(F.ebitda[1]), n0(E.mofsl.ebitda[1]), n0(E.arihant.salesFY28 * 0.13) + ' (13.0% margin)'],
      ['FY28E EBITDA margin', n1(F.ebitdaMargin[1]) + '%', n1(E.mofsl.ebitda[1] / E.mofsl.sales[1] * 100) + '%', '13.0%'],
      ['FY27E EPS (₹)', n1(F.eps[0]), n1(E.mofsl.eps[0]), E.arihant.eps[0].toFixed(2)],
      ['FY28E EPS (₹)', n1(F.eps[1]), n1(E.mofsl.eps[1]), E.arihant.eps[1].toFixed(2)],
      ['FY29E EPS (₹)', n1(F.eps[2]), 'n.d.', E.arihant.eps[2].toFixed(2)],
    ], source: 'MOFSL result update (13-Aug-2026); Arihant Capital result update (14-Aug-2026); GAM Research. Jefferies\' estimates are not public beyond the growth rates in the street table.' } },
    { callout: `**Where we differ:** our FY28E EPS of ₹${n1(F.eps[1])} is ${n0((1 - F.eps[1] / E.mofsl.eps[1]) * 100)}% below MOFSL and ${n0((1 - F.eps[1] / E.arihant.eps[1]) * 100)}% below Arihant, on lower revenue (the Vapi flood and a slower bed-linen recovery) and a margin 0.5-0.7 points lower. Both brokers published the day or two after the results and before the flood's effect is known. Sep-28E EBITDA on our numbers is ₹${n0(ebSep)} cr; at ${MULT.base}x that gives {{dcf.tp|inr}}.` },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };

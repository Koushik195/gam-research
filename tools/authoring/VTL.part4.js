// Vardhman Textiles report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./VTL.ctx');
const { C, D, F, SG, M, n0, n1, n2, bld, ebSep, MULT, AS, LB, SH, rs } = X;
const Q = C.q1fy27, FY = C.fy26, AC = C.accounting, CT = D.ownership.categories, E = D.street.estimates, CL = C.claims, ON = FY.otherIncomeNote;
const sq = q => SG.quarterly.find(r => r.q === q);
const q3 = ['Q1FY26', 'Q4FY26', 'Q1FY27'];
const closeOn = d => M.price.series.filter(r => r[0] <= d).slice(-1)[0][1];
const pxPre = closeOn('2026-07-24'), pxPost = closeOn('2026-07-31');
const gl = k => ({ _why: rs(LB.lines.find(l => l.key === k)._why) });

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: revenue +13%, operating profit ₹${n0(Q.ebitdaScreener)} cr against ₹${n0(sq('Q1FY26').screenerEbitda)} cr; the stock fell, because the market read it as a peak`,
  blocks: [
    { p: `In the June 2026 quarter consolidated revenue was ₹${n0(Q.revenue)} cr (+${Q.yoy.revenue}% YoY). Operating profit before other income was ₹${n0(Q.ebitdaScreener)} cr (${Q.marginScreener}% of revenue; +${Q.yoy.ebitda}%). The company's own figure, standalone and including other income, was ₹${n0(Q.standalone.ebitdaCompany)} cr (${Q.standalone.marginCompany}%). Profit to owners was ₹${n0(Q.patOwners)} cr (+${n0(Q.yoy.patOwners)}%), EPS ₹${Q.eps}. Yarn sales volume rose ${Q.volumes.yarnSalesYoY}% and production 2%; grey fabric output fell ${Math.abs(Q.volumes.greyYoY)}%. The textiles segment result rose from ₹${n0(Q.segments.q1fy26.textilesResult)} cr to ₹${n0(Q.segments.textilesResult)} cr and acrylic fibre from a small loss to ₹${n1(Q.segments.fibreResult)} cr.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated, ₹ crore)', head: ['', ...q3], rows: [
      ['Revenue from operations', ...q3.map(q => n0(sq(q).sales))],
      ['Operating profit, Screener basis', ...q3.map(q => n0(sq(q).screenerEbitda))],
      ['Operating margin, Screener basis', ...q3.map(q => n1(sq(q).screenerMargin) + '%')],
      ['Company EBITDA (standalone, incl. other income)', ...q3.map(q => n0(sq(q).companyEbitda))],
      ['Textiles segment result', ...q3.map(q => n0(sq(q).textilesResult))],
      ['Yarn production (tonnes)', ...q3.map(q => n0(sq(q).yarnProdT))],
      ['Net profit to owners', ...q3.map(q => n0(sq(q).patOwners))],
    ], source: 'Q1FY27 results (30-Jul-2026); Q4FY26 and Q1FY27 presentations; Screener.in (consolidated, Profit for EPS)' } },
    { callout: `**What happened after the results (to 30-Sep):** the share price went from ₹${n0(pxPre)} (24-Jul) to ₹${n0(pxPost)} (31-Jul) and ₹${n0(X.price)} on 30-Sep, ${n0((1 - X.price / 666.25) * 100)}% below the weekly closing high of ₹666 on 3-Jul. Motilal Oswal cut its target from ₹700 to ₹665 on 1-Aug and to ₹600 on 30-Sep, on the view that spreads peak in Q2FY27. No results were published in the period. Q2FY27 results are due by mid-November 2026; management said the April-May price rises would show in them. Our FY27E EBITDA of ₹${n0(bld[0].ebitda)} cr needs ₹${n0((bld[0].ebitda - Q.ebitdaScreener) / 3)} cr a quarter for the rest of the year against ₹${n0(Q.ebitdaScreener)} cr in Q1.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: a clean audit; know the EBITDA definition, the size of other income and the cotton in stock',
  blocks: [
    { p: `The FY26 accounts carry an unmodified opinion from Deloitte Haskins & Sells LLP. Four points. (1) **EBITDA definition.** ${AC.ebitdaBasis} (2) **Other income.** ${AC.otherIncome} With the share of associates it was ${n0(274 / FY.pbt * 100)}% of FY26 profit before tax. About ₹${n0(ON.fairValueGain)} cr of it was unrealised fair-value gain on investments and ₹${n0(ON.gainOnPPE)} cr gains on selling old plant: neither is a steady income. (3) **Cotton stock.** ${AC.inventory} (4) **Tax and one-offs.** ${AC.tax} ${FY.labourCode}` },
    { exhibit: { type: 'table', title: 'From the company\'s numbers to ours (FY26, ₹ crore)', head: ['', '₹ crore', 'Note'], wide: [2], rows: [
      ['Company EBITDA (standalone, including other income)', n0(FY.standalone.ebitdaCompany), 'Q1FY27 presentation; 15.1% of total income'],
      { hl: true, cells: ['**Operating profit, consolidated, before other income (what we forecast)**', `**${n0(FY.ebitdaScreener)}**`, '12.6% of revenue; Screener'] },
      ['Depreciation', '−' + n0(FY.dep), ''],
      ['Finance cost', '−' + n0(FY.finance), ''],
      ['Other income', '+' + n0(FY.otherIncome), 'Investment gains ₹93 cr, subsidy ₹45 cr, plant sales ₹37 cr, interest ₹14 cr, other ₹34 cr'],
      ['Share of profit of associates', '+' + n0(FY.associates), 'After tax; Screener shows it inside other income'],
      ['Profit before tax', n0(FY.pbt), 'Rounding ₹1 cr'],
      ['Tax', '−' + n0(FY.tax), n1(FY.tax / FY.pbt * 100) + '% of PBT, after a ₹17 cr reversal of old provisions'],
      ['Minority interests', '−' + n0(FY.nci), '29.26% of Vardhman Acrylics'],
      { hl: true, cells: ['**Profit to owners**', `**${n0(FY.patOwners)}**`, `EPS ₹${FY.epsBasic} reported; ₹${(FY.patOwners / SH).toFixed(2)} on the ${SH} cr shares outside the group at 30-Sep-2026`] },
    ], source: 'Annual Report FY26; Screener.in. Our model carries minorities inside the tax rate (25.8% for FY27E) because the engine has no minorities line.' } },
    { p: `**Share count.** ${C.shares.note} Screener divides profit by all issued shares and shows FY26 EPS of ₹25.76; we use the audited basis. Our market value at ₹${n2(X.price)} is therefore ₹${n0(X.mcap)} cr on ${SH} cr shares.` },
    { callout: '**Accounting flag: AMBER**, for other income at 29% of profit before tax (part of it unrealised), a company EBITDA figure that includes it, and profits that carry gains and losses on cotton stock which are not disclosed. Nothing in the audit report or the notes we read suggests misstatement. Cash conversion is lumpy for a plain reason: cotton is bought once a year.' },
  ],
};

const PE = D.ownership.promoterEntities;
const ownership = base => ({ ...base, blocks: [
  { p: `The promoter group owned ${CT.promoters}% at Jun-2026. Indian institutions held ${CT.dii}%, foreign investors ${CT.fii}% and the public ${CT.public}% across ${n0(CT.shareholders)} shareholders. The largest institutional holders at Jun-2026 were ${D.ownership.named.map(([n, v]) => `${n} (${v}%)`).join(', ')} (Q1FY27 presentation). The promoter total includes ${PE[3][1]}% held by VTL Investments, the company's own wholly owned subsidiary; these shares carry no economic interest for outside holders, and we leave them out of the share count.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Promoter entities (Mar-2026) and what the disclosures say about changes in holdings', head: ['Holder', '% of shares', 'What the source says'], wide: [2], rows: [
    [PE[0][0], PE[0][1] + '%', '28.85% at Mar-2025 (AR FY26 note 16.7)'],
    [PE[1][0], PE[1][1] + '%', ''],
    [PE[2][0], PE[2][1] + '%', CL[2].wording.split(';')[0] + '. ' + CL[2].note],
    [PE[3][0], PE[3][1] + '%', '46,61,745 shares; deducted in consolidated EPS'],
    [PE[4][0], PE[4][1] + '%', '29,87,955 shares'],
    ['HDFC Mutual Fund (public holder)', '6.12% at Jun-2026', CL[3].wording + ' ' + CL[3].note],
  ], source: 'Annual Report FY26 (25-Aug-2026), standalone notes 16.6 and 16.7; Q1FY27 presentation p.20.' } },
  { callout: `**How we read it:** the family holds about 63.5% outside the subsidiary's stake and its reported holding has edged up, from 64.1% in December 2023 to ${CT.promoters}%. The free float is about 35%, of which domestic funds hold two-fifths; their share fell from 16.0% to ${CT.dii}% in the June 2026 quarter, when the stock was near its high. Dividends to the three main promoter entities were ₹83 cr in FY26, pro rata to their holdings.` },
] });

const MG = C.management;
const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a conservative family company with a clean record in what we read; the marks against are succession and the Chairman\'s pay',
  blocks: [
    { p: `${MG.people.map(([n, r]) => `**${n}**: ${r}`).join('. ')}. ${MG.board} ${MG.auditor} ${C.balanceSheet.rating}` },
    { p: `**Related parties.** ${CL[0].wording} ${CL[0].note} **Dividends to promoters.** ${CL[1].wording} **Pay.** The Chairman and Managing Director, aged 84, was paid ₹${MG.pay.cmd} cr in FY26: 421 times the median employee and ${MG.pay.shareOfProfit.split(';')[0].replace('CMD pay is ', '')}. The two Joint Managing Directors together drew ₹${MG.pay.jointMds} cr. **Options.** ${MG.esop}` },
    { verdicts: [
      ['Execution', 'Good', 'Spindles full; ₹3,660 cr programme largely delivered (two plants started in March 2026); profitable in every year of the cycle.', 'Operations are well run.'],
      ['Capital allocation', 'Mixed', 'Capex in the same businesses at ROCE of 9-11%; about ₹1,900 cr kept in investments and cash; dividend 19% of profit.', 'Careful, but low-return: cash is neither put to high-return use nor paid out.'],
      ['Balance sheet prudence', 'Good', 'Net cash of ₹56 cr on Screener\'s basis at Mar-2026; CRISIL AA+.', 'It has not borrowed to chase a cycle.'],
      ['Succession', 'Watch', 'Chairman and Managing Director aged 84; daughter is Vice-Chairperson and Joint MD; a granddaughter is Executive Director and another joined the board in May 2025.', 'Succession stays in the family; no plan is published.'],
      ['Pay', 'Watch', `CMD ₹${MG.pay.cmd} cr, 3.0% of profit to owners and 421 times the median; managerial pay rose 0.74% in FY26 against 7.52% for other employees.`, 'High for the size of profit; it did not rise in a weak year.'],
      ['Board and audit', 'Good', 'Six independent directors of twelve; five family members; Deloitte; unmodified opinion.', 'Meets the standard for a family company.'],
      ['Group structure', 'Moderate', 'Three listed group companies (Vardhman Holdings, Vardhman Special Steels, Vardhman Acrylics); the company\'s own subsidiary holds 1.61% of it.', 'Cross-holdings are small and disclosed.'],
      ['Related parties', 'Good', 'Sales to Mahavir Traders ₹67.89 cr (0.7% of revenue); the report says arm\'s length.', 'Small.'],
      ['Disclosure', 'Moderate', 'Quarterly volumes and calls with transcripts; no yarn or fabric profit, no cotton stock, standalone presentations.', 'Adequate; the spread has to be inferred.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Annual Report FY26 (Board report, corporate governance report, notes 16 and 46); GAM Research judgement' },
    { callout: '**Governance flag: AMBER.** Nothing in the filings we read establishes wrongdoing, and audit, leverage and related-party dealings are clean. The amber is for an 84-year-old Chairman and Managing Director with no published succession plan, his pay at 3% of profit, and a board on which five of twelve seats are held by one family.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(F.eps[0])} in FY27E, ₹${n1(F.eps[1])} in FY28E, ₹${n1(F.eps[2])} in FY29E; a peak in FY27 and below the street after it`,
  blocks: [
    { p: `**Revenue.** Yarn: ${gl('yarn')._why} Fabric: ${gl('fabric')._why} Acrylic fibre: ${gl('acrylic')._why}` },
    { p: `**Below revenue.** One consolidated margin on Screener's basis: ${F.ebitdaMargin.map(v => n1(v) + '%').join(' / ')} (reasons in the yarn chapter). Capex ₹${AS.capex.map(n0).join(' / ')} cr; depreciation ₹${F.dep.map(n0).join(' / ')} cr (Q1FY27 annualised: ₹505 cr); finance cost ₹${AS.interest.map(n0).join(' / ')} cr; other income including associates ₹${AS.otherIncome.map(n0).join(' / ')} cr (FY26: ₹274 cr); tax and minorities ${AS.taxRate.map(v => n1(v) + '%').join(' / ')} of profit before tax; dividend ${AS.payout[0]}% of profit. We use ${SH} cr shares throughout.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit to owners', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: `Company, Screener.in, GAM Research estimates. EPS is per share outside the group; FY26 and forecasts on ${SH} cr shares.` } },
    { exhibit: { type: 'table', title: 'GAM vs Motilal Oswal, the one broker with published 2026 estimates', head: ['', 'GAM', 'MOFSL 22-Jun', 'MOFSL 1-Aug', 'MOFSL 30-Sep'], rows: [
      ['FY27E revenue (₹ cr)', n0(F.sales[0]), n0(E.mofslInit.sales[0]), n0(E.mofslAug.sales[0]), 'n.d.'],
      ['FY28E revenue (₹ cr)', n0(F.sales[1]), n0(E.mofslInit.sales[1]), n0(E.mofslAug.sales[1]), 'n.d.'],
      ['FY27E EBITDA (₹ cr)', n0(F.ebitda[0]), n0(E.mofslInit.ebitda[0]), 'n.d.', 'n.d.'],
      ['FY28E EBITDA (₹ cr)', n0(F.ebitda[1]), n0(E.mofslInit.ebitda[1]), 'about ' + n0(X.mofslEb28) + ' (cut 3.5%)', 'n.d.'],
      ['FY28E EBITDA margin', n1(F.ebitdaMargin[1]) + '%', n1(E.mofslInit.margin[1]) + '%', n1(X.mofslEb28 / E.mofslAug.sales[1] * 100) + '%', 'n.d.'],
      ['FY27E EPS (₹)', n1(F.eps[0]), n1(E.mofslInit.eps[0]), 'n.d.', 'about ' + n1(E.mofslSep.eps[0])],
      ['FY28E EPS (₹)', n1(F.eps[1]), n1(E.mofslInit.eps[1]), 'about 43.5 (cut 3.9%)', 'about ' + n1(E.mofslSep.eps[1])],
    ], source: 'Motilal Oswal textile thematic (22-Jun-2026), result update of 1-Aug-2026 (read through a dated summary) and sector update of 30-Sep-2026. "About" marks our arithmetic: the stated percentage cuts applied to the June estimates, and ₹530 divided by the P/E in the September table. n.d. = not disclosed in what we read.' } },
    { callout: `**Where we differ:** our FY27E EPS of ₹${n1(F.eps[0])} is ${n0((1 - F.eps[0] / E.mofslSep.eps[0]) * 100)}% below Motilal Oswal's and our FY28E EPS of ₹${n1(F.eps[1])} is ${n0((1 - F.eps[1] / E.mofslSep.eps[1]) * 100)}% below. Our FY27E EBITDA is higher than its June figure (we have the Q1 result; it did not). The gap in FY28E is the margin (${n1(F.ebitdaMargin[1])}% against 16.0%) and other income: its June model has ₹335 cr and ₹375 cr before associates against ₹223 cr reported for FY26; we have ₹${n0(AS.otherIncome[1])} cr including associates. Sep-28E EBITDA on our numbers is ₹${n0(ebSep)} cr; at ${MULT.base}x, with net cash and minorities, that gives {{dcf.tp|inr}}.` },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };

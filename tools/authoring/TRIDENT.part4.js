// Trident report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./TRIDENT.ctx');
const { C, D, F, SG, M, n0, n1, n2, bld, ebSep, MULT, AS } = X;
const Q = C.q1fy27, FY = C.fy26, AC = C.accounting, CT = D.ownership.categories, E = D.street.estimates, TG = C.tgcl, MG = C.management;
const sq = q => SG.quarterly.find(r => r.q === q);
const q3 = ['Q1FY26', 'Q4FY26', 'Q1FY27'];
const closeOn = d => M.price.series.filter(r => r[0] <= d).slice(-1)[0][1];
const pxQ1 = closeOn('2026-07-21');
const m = (e, r) => n1(e / r * 100) + '%';
const depSave = Q.q1fy26.dep - Q.dep, patUp = Q.pat - Q.q1fy26.pat;

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: revenue +4.7%, profit +13%; the gain came from yarn and from lower depreciation, not from towels and sheets`,
  blocks: [
    { p: `In the June 2026 quarter revenue from operations was ₹${n0(Q.revenue)} cr (+${Q.yoy.revenue}% YoY). EBITDA was ₹${n0(Q.ebitdaCompany)} cr on the company's basis (${n1(Q.marginCompany)}% of total income) and ₹${n0(Q.ebitdaScreener)} cr on Screener's (${sq('Q1FY27').screenerMargin}%), against ₹${n0(sq('Q1FY26').screenerEbitda)} cr a year earlier. Net profit was ₹${n0(Q.pat)} cr (+${n0(Q.yoy.pat)}%), EPS ₹${Q.eps}. Two things explain the profit. Yarn EBIT more than doubled to ₹${n0(Q.segments.yarn[1])} cr while towels fell to ₹${n0(Q.segments.towel[1])} cr. And depreciation was ₹${n0(Q.dep)} cr against ₹${n0(Q.q1fy26.dep)} cr: the ₹${n0(depSave)} cr saving before tax is about as large as the whole ₹${n0(patUp)} cr rise in net profit (our arithmetic).` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated, ₹ crore)', head: ['', ...q3], rows: [
      ['Revenue from operations', ...q3.map(q => n0(sq(q).sales))],
      ['EBITDA, Screener basis', ...q3.map(q => n0(sq(q).screenerEbitda))],
      ['EBITDA margin, Screener basis', ...q3.map(q => n1(sq(q).screenerMargin) + '%')],
      ['Yarn segment EBIT (margin)', ...q3.map(q => `${n0(sq(q).yarnEbit)} (${m(sq(q).yarnEbit, sq(q).yarnRev)})`)],
      ['Towel segment EBIT (margin)', ...q3.map(q => `${n0(sq(q).towelEbit)} (${m(sq(q).towelEbit, sq(q).towelRev)})`)],
      ['Bed-sheet segment EBIT (margin)', ...q3.map(q => `${n0(sq(q).bedEbit)} (${m(sq(q).bedEbit, sq(q).bedRev)})`)],
      ['Paper segment EBIT (margin)', ...q3.map(q => `${n0(sq(q).paperEbit)} (${m(sq(q).paperEbit, sq(q).paperRev)})`)],
      ['Net profit', ...q3.map(q => n0(sq(q).pat))],
    ], source: 'Screener.in (consolidated); segment figures from the NSE integrated filings (Q1FY26 segment split from the standalone note; the subsidiaries are small)' } },
    { exhibit: { type: 'table', title: 'What was said about FY27 (known by 30-Sep-2026)', head: ['Source', 'What was said'], wide: [1], rows: [
      ['Crisil Ratings, 25-Aug-2026', 'Operating margin "improved to 17.3% in the first quarter of fiscal 2027" with "improvement in realisation and large inventory benefit in the yarn segment"; expects 15-16% for FY27 and revenue growth of 7-8%'],
      ['CARE Ratings, 7-Sep-2026', 'Revenue growth "over 8%" and margin "~14-15%" in the medium term; no major capex plans, routine capex of about ₹150-200 cr a year'],
      ['MOFSL, 21-Jul-2026', 'FY27E revenue ₹7,559 cr, EBITDA margin 14.0%; margins "gradually toward 14-15%"'],
      ['Company, 21-Jul and 25-Jul-2026', `${Q.board} Net debt ₹${n0(Q.netDebtStandalone.jun26)} cr at Jun-2026 against ₹${n0(Q.netDebtStandalone.mar26)} cr at Mar-2026 (standalone, presentation)`],
    ], source: 'As cited. The company holds no earnings call and gives no numerical guidance in its presentations; the rating agencies\' figures come from their discussions with management.' } },
    { callout: `**What happened after the results (to 30-Sep):** the share price went from ₹${n1(pxQ1)} just before the results to ₹${n2(X.price)}, down ${n0((1 - X.price / pxQ1) * 100)}%. The US set a 10% Section 301 duty on India on 24-Jul; the AGM on 31-Jul approved a stock option plan of 5% of capital and the debenture issue; Crisil and CARE reaffirmed AA ratings; RoSCTL was extended to 31-Dec-2026 on 30-Sep. No results were published in the period. Our FY27E EBITDA of ₹${n0(bld[0].ebitda)} cr needs ₹${n0((bld[0].ebitda - Q.ebitdaScreener) / 3)} cr a quarter for the rest of the year against ₹${n0(Q.ebitdaScreener)} cr in Q1 and ₹${n0((sq('Q2FY26').screenerEbitda + sq('Q3FY26').screenerEbitda + sq('Q4FY26').screenerEbitda) / 3)} cr a quarter in the last nine months of FY26.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audit; the two things to know are an unexplained fall in depreciation and a yarn inventory gain in Q1',
  blocks: [
    { p: `The FY26 accounts carry an unmodified opinion from ${MG.auditor.split(';')[0]}. Five points. (1) **Depreciation.** ${AC.depreciation} FY26 profit before tax rose ₹${n0(FY.pbt - FY.fy25.pbt)} cr; depreciation fell ₹${n0(FY.depFy25 - FY.dep)} cr. So all of FY26's rise in pre-tax profit, and nearly all of Q1FY27's rise in net profit, is lower depreciation (our arithmetic). We forecast depreciation of ₹${F.dep.map(n0).join(' / ')} cr, near the Q1 run-rate, because that is what the company now charges. (2) **EBITDA definition.** ${AC.ebitdaBasis} (3) **Interest subsidy.** Finance cost is shown net of interest subsidy under textile schemes: ₹48.5 cr in FY26 against a reported finance cost of ₹${n0(FY.finance)} cr. (4) **Export incentives** of about 8-9% of export revenue sit inside revenue. (5) **Revalued assets.** ${FY.fairValueNote} It makes book value higher and ROE lower than on historical cost.` },
    { exhibit: { type: 'table', title: 'From the company\'s numbers to ours (FY26, ₹ crore)', head: ['', '₹ crore', 'Note'], wide: [2], rows: [
      ['Revenue from operations', n0(FY.revenue), 'Consolidated'],
      { hl: true, cells: ['**Operating profit, Screener basis (what we forecast)**', `**${n0(FY.ebitdaScreener)}**`, '13.0% of revenue. The company\'s own EBITDA adds other income: ₹944.5 cr standalone'] },
      ['Depreciation', '−' + n0(FY.dep), `FY25: ₹${n0(FY.depFy25)} cr`],
      ['Finance cost', '−' + n0(FY.finance), 'Net of ₹48.5 cr of interest subsidy'],
      ['Other income', '+' + n0(FY.otherIncome), `Of which interest income ₹${n0(FY.interestIncome)} cr`],
      ['Share of profit of associate (TGCL)', '+' + n1(FY.associateShare), '30.42% of TGCL since September 2025'],
      ['Profit before tax', n0(FY.pbt), `FY25: ₹${n0(FY.fy25.pbt)} cr`],
      ['Tax', '−' + n0(FY.tax), n1(FY.tax / FY.pbt * 100) + '% of PBT'],
      { hl: true, cells: ['**Net profit**', `**${n0(FY.pat)}**`, `EPS ₹${FY.eps} on ${X.SH.toFixed(1)} cr shares; no minorities`] },
      ['Cash from operations', n0(FY.cashFlow.cfo), `FY25: ₹${n0(FY.cashFlow.cfoFy25)} cr`],
      ['Capex / investment in TGCL / dividend paid', `−${n0(FY.cashFlow.capex)} / −${n0(FY.cashFlow.associate)} / −${n0(FY.dividend.amount)}`, 'Together more than cash from operations, which is why debt rose'],
    ], source: 'Annual Report FY26 (consolidated statements, p.136-137, and notes); Screener.in for operating profit' } },
    { callout: `**Accounting flag: AMBER.** The audit opinion is clean and we found no sign of misstatement. The amber is for a ₹49 cr fall in annual depreciation that the report does not explain in what we could read, and for a first-quarter margin that a rating agency attributes partly to an inventory gain. Contingent liabilities are small (about ₹${n0(FY.contingent.incomeTax + FY.contingent.serviceTax)} cr of disputed tax).` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `Promoters owned ${CT.promoters}% at Jun-2026: ${D.ownership.named.slice(0, 2).join(' and ')}. Institutions are almost absent: foreign investors held ${CT.fii}% and Indian institutions ${CT.dii}%. The public held ${CT.public}% across about ${(CT.shareholders / 1e5).toFixed(1)} lakh shareholders; the count was 5.46 lakh at Mar-2021 and peaked at 21.4 lakh in Dec-2024 (Screener). ${D.ownership.note.split('. ').slice(1).join('. ')}` },
  ...base.blocks,
  { callout: `**How we read it:** this is a promoter-controlled company whose free float is held by retail investors. That matters for the valuation: the multiples of 2021-2024, which lift our rule-based multiple, were set when retail ownership quadrupled. It also matters for dilution: the option plan approved on 31-Jul-2026 covers ${C.shares.esop2026.match(/[\d,]+ options/)[0]}, 5% of capital. Our forecasts use ${X.SH.toFixed(2)} cr shares and no dilution; full exercise would lower each EPS figure by about 4.8%.` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: an independent-majority board and a big-four auditor, but ₹250 cr went into a related party the company had sold two years earlier for a fraction of the price',
  blocks: [
    { p: `${MG.board} ${MG.kmp} ${MG.founder} ${MG.promoters}` },
    { p: `**The TGCL transactions, in the company's words.** ${TG.wording} The stated purpose (${TG.purpose.replace(/^MD&A \(AR FY26, p\.40\): /, 'MD&A, AR FY26 p.40: ')}).` },
    { exhibit: { type: 'table', title: 'Trident Global Corp (TGCL): the two transactions side by side', head: ['', 'Sale, 14-Sep-2023', 'Purchase, 9-Sep-2025'], rows: [
      ['Stake', TG.sold2023.stake + '% (all of Trident\'s holding)', TG.stake + '% (fresh issue by TGCL)'],
      ['Cash', '₹' + TG.sold2023.price + ' cr received', '₹' + n0(TG.invested) + ' cr paid'],
      ['Value of all of TGCL implied (our arithmetic)', '~₹' + n0(TG.sold2023.price / TG.sold2023.stake * 100) + ' cr', '~₹' + n0(TG.invested / TG.stake * 100) + ' cr after the money; ~₹' + n0(TG.invested / TG.stake * 100 - TG.invested) + ' cr before it'],
      ['Basis stated', 'Not stated in the passages we read; buyer not named there', '"based on independent valuation and Board approval dated September 2, 2025"'],
      ['TGCL in FY26', '', `Total income ₹${n0(TG.tgclFy26.totalIncome)} cr, net profit ₹${n1(TG.tgclFy26.pat)} cr; Trident's share ₹${n1(TG.tgclFy26.shareOfProfit)} cr; carrying value ₹${n0(TG.tgclFy26.carrying)} cr`],
    ], source: 'Annual Report FY26 (filed 9-Jul-2026), p.40, p.127 and p.173. The implied values are our arithmetic, not the company\'s.' } },
    { p: `**Our reading, labelled as ours.** The company sold control of TGCL at a price that valued it at about ₹57 cr and, two years later, bought a minority stake from TGCL at about ten times that value before the new money. The annual report says the price rested on an independent valuation and a related party is on the other side. On TGCL's FY26 profit the stake was bought at roughly ${n0(TG.invested / TG.stake * 100 / TG.tgclFy26.pat)} times earnings. We do not allege wrongdoing and have not seen the valuation report; we record that ₹250 cr, two-thirds of a year's profit, left the listed company for a related party on terms an outside shareholder cannot check. **Pay.** ${FY.kmpPay.note} The total was ₹${FY.kmpPay.fy26} cr in FY26, about ${n0(FY.kmpPay.fy26 / FY.pat * 100)}% of net profit.` },
    { verdicts: [
      ['Related-party dealings', 'Poor', 'TGCL sold for ₹36.55 cr (63.95%) in 2023; 30.42% bought for ₹250 cr in 2025.', 'The largest single use of cash in FY26 after the dividend and capex.'],
      ['Capital allocation', 'Mixed', `Dividend ₹0.50 a share (68% of FY26 profit); capex kept to ₹150-200 cr; debt up ₹197 cr in FY26; up to ₹500 cr of debentures approved.`, 'Cash is returned, and also sent to an associate.'],
      ['Board and audit', 'Good', 'Four independent directors of six, independent chairman; S.R. Batliboi & Co. LLP; unmodified opinion.', 'Standard or better for a promoter company.'],
      ['Promoter influence', 'Watch', 'The founder is Chairman Emeritus, off the board, and a sitting Rajya Sabha member; pay to directors, promoter and KMP ₹36.9 cr against the MD\'s ₹2.09 cr.', 'Influence without a board seat; political exposure.'],
      ['Management continuity', 'Watch', 'CFO resigned with 29-May-2026 as his last day, ten days after signing the accounts.', 'No reason beyond the filing summary was read.'],
      ['Dilution', 'Watch', 'ESOP 2026: 25.48 cr options, 5% of capital.', 'Large for a company with flat profit.'],
      ['Disclosure', 'Weak', 'No earnings calls or transcripts; utilisation, volumes and realisations no longer published.', 'Investors rely on rating agencies for guidance.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Annual Report FY26; CARE Ratings (7-Sep-2026); The Tribune (17-Oct-2025); press summaries of exchange filings; GAM Research judgement' },
    { callout: '**Governance flag: RED.** Nothing we read establishes wrongdoing, and the board and auditor are sound on paper. The red is for a ₹250 cr related-party investment at a valuation about ten times the one at which the company sold control of the same business two years earlier, with thin disclosure (no calls, no utilisation data) and a 5% option plan on top. A reader should hold the target price against that.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n2(F.eps[0])} in FY27E, ₹${n2(F.eps[1])} in FY28E, ₹${n2(F.eps[2])} in FY29E; close to MOFSL, above JM Financial`,
  blocks: [
    { p: `We build revenue from the four segments less inter-segment yarn sales (see the yarn and paper chapter) and apply one consolidated margin on Screener's basis: ${F.ebitdaMargin.map(v => n1(v) + '%').join(' / ')} (FY26: 13.0%; Q1FY27: 16.8%). Capex ₹${AS.capex.map(n0).join(' / ')} cr (the top of the ₹150-200 cr guidance); depreciation ${AS.depRateOnGrossBlock}% of gross block, which gives ₹${F.dep.map(n0).join(' / ')} cr; finance cost ₹${AS.interest.map(n0).join(' / ')} cr as debt is repaid (FY26: ₹${n0(FY.finance)} cr); other income ₹${AS.otherIncome.map(n0).join(' / ')} cr, which includes the share of TGCL's profit; tax ${AS.taxRate.map(v => n1(v) + '%').join(' / ')}; dividend payout ${AS.payout.join('% / ')}%, which holds the dividend at about ₹0.50 a share. We use ${X.SH.toFixed(2)} cr shares throughout and no option dilution.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', 'MOFSL (21-Jul)', 'JM Financial (25-May)'], rows: [
      ['FY27E revenue (₹ cr)', n0(F.sales[0]), n0(E.mofsl.sales[0]), n0(E.jm.sales[0])],
      ['FY28E revenue (₹ cr)', n0(F.sales[1]), n0(E.mofsl.sales[1]), n0(E.jm.sales[1])],
      ['FY27E EBITDA (₹ cr)', n0(F.ebitda[0]), n0(E.mofsl.ebitda[0]), n0(E.jm.ebitda[0])],
      ['FY28E EBITDA (₹ cr)', n0(F.ebitda[1]), n0(E.mofsl.ebitda[1]), n0(E.jm.ebitda[1])],
      ['FY28E EBITDA margin', n1(F.ebitdaMargin[1]) + '%', n1(E.mofsl.ebitda[1] / E.mofsl.sales[1] * 100) + '%', n1(E.jm.ebitda[1] / E.jm.sales[1] * 100) + '%'],
      ['FY27E EPS (₹)', n2(F.eps[0]), n2(E.mofsl.eps[0]), n2(E.jm.eps[0])],
      ['FY28E EPS (₹)', n2(F.eps[1]), n2(E.mofsl.eps[1]), n2(E.jm.eps[1])],
    ], source: 'MOFSL results update (21-Jul-2026); JM Financial result update (25-May-2026, before Q1FY27); GAM Research' } },
    { callout: `**Where we differ:** on FY27E we are within 1% of MOFSL on EBITDA and EPS. On FY28E our EBITDA is ${n0((1 - F.ebitda[1] / E.mofsl.ebitda[1]) * 100)}% below MOFSL's because we assume slower towel and sheet growth (8-12% against its 16%), and ${n0((F.ebitda[1] / E.jm.ebitda[1] - 1) * 100)}% above JM Financial's, which was written before the June quarter. The difference with the street is not in the earnings; it is in the multiple. Sep-28E EBITDA on our numbers is ₹${n0(ebSep)} cr; at ${MULT.base}x that gives {{dcf.tp|inr}}, and at MOFSL's 12x about ₹${n0(X.atMult(12))}.` },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };

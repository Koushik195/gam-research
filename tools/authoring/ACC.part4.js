// ACC report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./ACC.ctx');
const { C, D, F, SG, n0, n1, bld, ebSep, MULT } = X;
const QC = C.q1fy27, CALL = QC.call;
const sq = q => SG.quarterly.find(r => r.q === q);
const QQ = ['Q1FY26', 'Q4FY26', 'Q1FY27'];

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: volume −7%, EBITDA −41% to ₹${n0(QC.ebitda)} cr (₹${n0(QC.ebitdaPerT)}/t), profit ₹${n0(QC.pat)} cr`,
  blocks: [
    { p: `In the Jun-2026 quarter ACC sold ${n1(sq('Q1FY27').salesMt)} MT (−7% YoY) as large kilns went into planned maintenance and old units stayed shut, while the mix improved (trade 81%, premium 44% of trade). Revenue was ₹${n0(QC.revenue)} cr (−5% on Screener's basis); EBITDA ₹${n0(QC.ebitda)} cr (−41%), ₹${n0(QC.ebitdaPerT)} a tonne against ₹730 a year earlier and ₹525 in Q4FY26; margin 7.9%. The company blamed "higher MSA volumes with parent Ambuja" (more purchased cement) and the West Asia fuel shock. Profit was ₹${n0(QC.pat)} cr (EPS ₹${QC.eps}), after a ₹24 cr voluntary-severance charge. MOFSL's EBITDA estimate was missed by 31%, BOBCAPS' by 29%, Nomura's by 24%.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated)', head: ['', ...QQ], rows: [
      ['Sales volume (MT)', ...QQ.map(q => n1(sq(q).salesMt))],
      ['Revenue (₹ cr, Screener)', ...QQ.map(q => n0(sq(q).sales))],
      ['EBITDA (₹ cr, Screener)', ...QQ.map(q => n0(sq(q).screenerEbitda))],
      ['EBITDA per tonne (₹, company)', '730', '525', '458'],
      ['Net profit (₹ cr)', ...QQ.map(q => n0(sq(q).pat))],
      ['Trade share / premium (% of trade)', '76% / 41%', '– / 45%', '81% / 44%'],
      ['Kiln fuel (₹ per 000 kcal) / power (₹/kWh)', '1.56 / 6.1', '1.65 / 5.8', '1.67 / 5.6'],
      ['Green power share / primary lead (km)', '26% / 290', '31% / 273', '31% / 254'],
    ], source: 'Screener.in (consolidated); ACC Q1FY27 release (24-Jul-2026); BOBCAPS (28-Jul-2026) for the Q1FY26 trade share' } },
    { exhibit: { type: 'table', title: 'What management said (release 24-Jul-2026; joint call 28-Jul-2026; known by 30-Sep)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Volume and mix', CALL.volume], ['Costs and margin', CALL.costs], ['Group cost programme', CALL.group], ['Capacity', CALL.capacity], ['Merger', CALL.merger], ['Balance sheet', CALL.balance],
    ], source: 'ACC Q1FY27 release; joint Ambuja-ACC Q1FY27 call transcript (28-Jul-2026, filed by ACC 3-Aug-2026); Q4FY26 call; MOFSL, BOBCAPS' } },
    { callout: `**What happened after the results (to 30-Sep):** ${D.industry.afterQ1} We assume Q2FY27 is weak (fuel peak in the monsoon quarter) and H2 recovers with the cost programme and restarted units: FY27E EBITDA ₹${n0(bld[0].ebitda)} cr on ${n1(bld[0].vol)} MT (₹${n0(bld[0].ept)}/t). Q2FY27 results are due by mid-November 2026.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: one-off grants, write-backs and transfer prices; FY26 adjusted profit was ~60% of reported',
  blocks: [
    { p: 'The accounts are audited by S R B C & Co LLP (EY network) for FY26. Five things to watch: (1) **one-time grants in revenue**: FY25 EBITDA included the ₹637 cr Gagal excise refund and ₹12 cr of prior-year GST subsidy, booked as government grants; FY26 grants fell to ₹200 cr; (2) **other income**: FY25 included ₹642 cr of reversed interest liabilities and ₹129 cr of interest on tax refunds; (3) **tax**: FY26 tax was ₹19 cr on ₹2,157 cr of profit before tax, after a ₹594 cr write-back for earlier years; (4) **transfer pricing**: ₹3,361 cr of sales to and ₹4,011 cr of purchases from Ambuja (standalone, FY26) are priced by the group, so ACC\'s margin is partly a policy choice; (5) **contingent claims**: CCI matters ₹2,440 cr incl. interest, GST matters ₹591 cr (AR FY26 note 43).' },
    { exhibit: { type: 'table', title: 'From reported to adjusted (₹ crore)', head: ['', 'FY25', 'FY26', 'Note'], wide: [3], rows: [
      ['Reported EBITDA (Screener)', '3,061', '2,958', 'Company operating EBITDA ₹3,061 / ₹2,950 cr'],
      ['less one-time grants in revenue', '(649)', '–', 'Gagal excise refund ₹637 cr; AFCL GST subsidy for earlier years ₹12 cr'],
      { hl: true, cells: ['**EBITDA used in our history**', '**2,412**', '**2,958**', ''] },
      ['Reported PAT', '2,402', '2,137', 'FY26 tax ₹19 cr after a ₹594 cr write-back'],
      ['MOFSL adjusted PAT (standalone)', '1,339', '1,292', 'Ex exceptional items, refunds and write-backs'],
      ['EPS reported / MOFSL adjusted (₹)', '127.9 / 71.2', '113.8 / 68.7', 'Screener; MOFSL (24-Jul-2026)'],
    ], source: 'AR FY26 notes 30, 31, 43; Screener.in; MOFSL result update (24-Jul-2026); GAM' } },
    { callout: '**Our approach:** forecasts carry no exceptional items, grants above the FY26 run-rate or tax write-backs (tax 25.5%). Our EV/EBITDA history uses FY25 EBITDA without the one-time grants (reported = sensitivity) and the P/E cross-check uses MOFSL\'s adjusted EPS. We do not deduct the CCI claim; it is a risk of ~₹130 a share incl. interest.' },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `The Adani promoter group owned ${CT.promoters}% at Jun-2026, unchanged for years: Ambuja 50.05%, Holderind Investments 4.48% and Endeavour Trade 2.16% (AR FY26 note 20). Indian institutions held ${CT.dii}% (LIC alone 10.51% at Mar-26, up from 7.69%) and foreign investors ${CT.fii}% (${CT.fiiLY}% a year earlier); retail and others ~${n1(CT.public + CT.government)}% across ${(CT.shareholders / 1e5).toFixed(1)} lakh shareholders. On the merger each ACC share becomes 3.28 Ambuja shares and Ambuja's own ACC shares are cancelled, so ACC's ~43% of public shareholders (incl. LIC) become Ambuja holders.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h + ' (Mar-26)', p.toFixed(2) + '%']), ['Promoter group, total (Jun-26)', CT.promoters + '%'], ['Foreign investors (Jun-26)', CT.fii + '%'], ['Domestic institutions (Jun-26)', CT.dii + '%'], ['Retail and others (Jun-26)', n1(CT.public + CT.government) + '%']], source: OH.src } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a subsidiary run by its parent, lending it money, about to be merged into it',
  blocks: [
    { p: D.governance.board },
    { verdicts: [
      ['Execution', 'Weak', 'EBITDA per tonne ₹868 (FY24) → ₹674 (FY26) → ₹458 (Q1FY27); ~3 MTPA of old units shut; Q1FY27 EBITDA missed every broker estimate we found by 24-31%.', 'ACC\'s own numbers are going the wrong way.'],
      ['Minority protection', 'Watch', D.governance.relatedParty, 'Related-party terms decide where profit and cash sit.'],
      ['Merger terms', 'Fair to the market', `3.28 Ambuja per ACC: ACC traded ${n1(X.SWAPV.disc)}% below the swap value on 30-Sep-2026; independent valuers and SEBI pricing guidelines (management); SEBI and the exchanges raised no objection (4-Jun-2026).`, 'Minorities exchange ACC\'s problems for a share of the platform.'],
      ['Group risk', 'Watch', D.governance.usCase, 'Headline risk for the group; no charge against ACC.'],
      ['Disclosure', 'Adequate', 'Quarterly release with volume, EBITDA per tonne and cost KPIs; the call is held jointly with Ambuja; no ACC-only presentation.', 'Enough to model per tonne; little on MSA prices.'],
      ['Dividends', 'Low', '₹7.50 a share a year since the takeover (~6-7% of profit; ₹58 for CY2021 under Holcim).', 'Cash stays in the group.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (corporate governance report, notes 20, 43, 48); Q4FY26 and Q1FY27 calls; ACC Q1FY27 release; Screener.in' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(F.eps[0])} in FY27E, ₹${n1(F.eps[1])} in FY28E, ₹${n1(F.eps[2])} in FY29E (no one-offs)`,
  blocks: [
    { p: `We forecast one consolidated business: volume × revenue per tonne and volume × EBITDA per tonne (Screener basis), on today's structure (ACC still listed; the merger is not assumed). Capex ₹${X.AS.capex.map(n0).join(' / ')} cr; depreciation at ${X.AS.depRateOnGrossBlock}% of gross block (~₹1,160-1,320 cr); other income ₹${X.AS.otherIncome.map(n0).join(' / ')} cr; finance cost ₹${X.AS.interest.map(n0).join(' / ')} cr; tax ${X.AS.taxRate.join(' / ')}%; dividends ₹7.50 a share in FY27E (the FY26 dividend), then 12% of profit. EPS falls in FY27E from the reported ₹113.8 because FY26 carried a ₹594 cr tax write-back and EBITDA per tonne has fallen; on MOFSL's adjusted basis FY26 EPS was ₹68.7. Working capital stays at FY26's ${n1(F.owcPct)}% of revenue, i.e. the receivable from Ambuja is not assumed to come back as cash. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. FY23 = 15 months.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: D.street.estHead, rows: D.street.estRows.map(r => r.map(c => (c === '@GAM_EB27' ? n0(bld[0].ebitda) : c === '@GAM_EB28' ? n0(bld[1].ebitda) : c === '@GAM_EPS27' ? n1(F.eps[0]) : c === '@GAM_EPS28' ? n1(F.eps[1]) : c === '@GAM_EPT28' ? n0(bld[1].ept) : c === '@GAM_MULT' ? MULT.base + 'x Sep-28E' : c))), source: 'MOFSL (24-Jul-2026) and BOBCAPS (28-Jul-2026) result updates (standalone); GAM Research (consolidated).' } },
    { callout: D.street.estCallout.replace('@EBSEP', n0(ebSep)).replace('@MULT', MULT.base) },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };

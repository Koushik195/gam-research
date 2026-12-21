// Adani Ports report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./ADANIPORTS.ctx');
const { C, D, F, AS, SG, n0, n1, ebSep, MULT, Q1, QS } = X;
const Q = C.q1fy27, G = C.guidance, CL = Object.fromEntries(C.claims.map(c => [c.id, c]));
const sq = q => QS.find(r => r.q === q);
const qcols = ['Q1FY26', 'Q4FY26', 'Q1FY27'];

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: revenue +${n0((Q.revenue / Q.revenuePrev - 1) * 100)}%, EBITDA +${n0((Q.ebitda / Q.ebitdaPrev - 1) * 100)}%, with NQXT doing much of the work`,
  blocks: [
    { p: `In the Jun-2026 quarter APSEZ handled ${n1(Q.totalVol)} MMT (+${n0((Q.totalVol / Q.totalVolPrev - 1) * 100)}%): ${n1(Q.domVol)} MMT in India (+${n1((Q.domVol / Q.domVolPrev - 1) * 100)}%) and ${n1(Q.intlVol)} MMT overseas (${n1(Q.intlVolPrev)} MMT a year earlier, before NQXT). Revenue was ₹${n0(Q.revenue)} cr and EBITDA ₹${n0(Q.ebitda)} cr on the company's basis (Screener ₹${n0(Q.screenerOp)} cr, after a JV contra line; see earnings quality). Profit was ₹${n0(Q.pat)} cr (+${n0((Q.pat / Q.patPrev - 1) * 100)}%). Gross debt ₹${n0(Q.grossDebt)} cr, cash ₹${n0(Q.cash)} cr, net debt ${Q.netDebtToEbitda}x EBITDA. Management kept FY27 guidance (revenue ₹${G.fy27.revenue} cr, EBITDA ₹${G.fy27.ebitda} cr, capex ₹${G.fy27.capex} cr) and said it would revisit EBITDA after the first half.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated, company segment basis)', head: ['', ...qcols], rows: [
      ['Cargo incl. overseas (MMT)', ...qcols.map(q => (sq(q).cargo != null ? n1(sq(q).cargo) : '–'))],
      ['Revenue (₹ cr)', ...qcols.map(q => n0(sq(q).sales))],
      ['EBITDA, company (₹ cr)', ...qcols.map(q => n0(sq(q).coEbitda))],
      ['Domestic ports revenue (₹ cr)', ...qcols.map(q => n0(sq(q).domRev))],
      ['International ports revenue (₹ cr)', ...qcols.map(q => n0(sq(q).intlRev))],
      ['Logistics revenue (₹ cr)', ...qcols.map(q => n0(sq(q).logRev))],
      ['Marine revenue (₹ cr)', ...qcols.map(q => n0(sq(q).marRev))],
      ['Rail containers (TEU)', ...qcols.map(q => n0(sq(q).railTeu))],
    ], source: 'Company presentations (Q1FY26, Q4FY26, Q1FY27); Q4FY26 logistics revenue derived as FY26 less nine months' } },
    { exhibit: { type: 'table', title: 'What management said on 29-Jul-2026 (known by 30-Sep)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Guidance', 'FY27 EBITDA ₹25,000-26,000 cr kept; "after half year, we will have a discussion on that"; capex "slightly ahead" of the ₹12,000-14,000 cr guidance.'],
      ['West Asia', D.industry.westAsia],
      ['Krishnapatnam', Q.krishnapatnam],
      ['Mundra', `${Q.mundraTranshipment}.`],
      ['Balance sheet', '"Today, I am at 1.9x. If I do nothing ... I will be negative in 5 years" (net debt to EBITDA, CEO); acquisitions judged on five-to-seven-year returns, funded in local currency, with partners abroad.'],
      ['M&A', `${C.abp.what} ${C.abp.status}`],
    ], source: 'Q1FY27 earnings call transcript (29-Jul-2026); Business Today (29-Jul-2026)' } },
    { callout: `**What happened after the call (to 30-Sep):** ${D.industry.afterQ1} Our FY27E EBITDA of ₹${n0(F.ebitda[0])} cr is a little above guidance, as most brokers' are. Q2FY27 results are due by mid-November 2026.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: an unqualified audit and small one-offs, but JV accounting, acquisitions and related-party deals need watching',
  blocks: [
    { p: `M S K A & Associates (BDO network) has audited APSEZ since 12-Aug-2023, when Deloitte resigned (see governance); the FY26 opinion is unqualified. Six things to watch: (1) **JV accounting**: Mundra CT-3 and CT-4, Dhamra LNG and others are equity-accounted. In Q1FY27 ₹518 cr of JV dividends were booked in other income and a ₹288 cr "share of loss from JVs" contra line sits above Screener's operating profit, so Screener's Q1 EBITDA (₹${n0(Q.screenerOp)} cr) is ₹${n0(Q.ebitda - Q.screenerOp)} cr below the company's; (2) **acquisitions change the base** (NQXT from 23-Dec-2025), so FY26-27 growth is partly bought; (3) **one-offs**: the ₹603 cr Ennore stake gain sits in the company's FY25 revenue and EBITDA (Screener leaves it out), and FY26 had ${C.fy26.exceptional.replace(/Rs/g, '₹')} of exceptional items; (4) **finance cost swings**: ₹846-1,605 cr a quarter in FY26 on Screener (Q4 highest), on debt partly in foreign currency; (5) **low tax**: 14-16% because of port and SEZ tax holidays; (6) **related parties**: group companies are large customers, and NQXT was bought from the promoter group.` },
    { exhibit: { type: 'table', title: 'From the company\'s numbers to ours', head: ['', 'FY26', 'Q1FY27', 'Note'], wide: [3], rows: [
      ['EBITDA, company (segments)', n0(SG.annual.find(a => a.fy === 'FY26').coEbitda), n0(Q.ebitda), 'Before other income, forex and JV share'],
      ['EBITDA, Screener (operating profit)', n0(X.opBy[2026]), n0(Q.screenerOp), 'Q1FY27 after the ₹288 cr JV contra line'],
      ['Net profit, incl. minorities', n0(C.fy26.pat), n0(Q.pat), 'Screener "Net Profit"'],
      { hl: true, cells: ['**Net profit to owners (our line)**', `**${n0(C.fy26.patOwners)}**`, `**${n0(X.S.schedules.quarters['Net Profit']['Profit for EPS']['Jun 2026'])}**`, 'Screener "Profit for EPS" (ADANIPORTS.patch.js)'] },
      ['EPS (₹)', String(C.fy26.epsScreener), '15.71', C.fy26.epsNote],
    ], source: 'Q4FY26 and Q1FY27 presentations; AR FY26; Screener.in schedules; GAM' } },
    { callout: '**Our approach:** we forecast company-basis segment EBITDA (Screener\'s figure was within ₹17 cr of it for FY26) and put JV dividends and share of profit in other income. Forecasts carry no exceptional items and no forex. Our historical multiples use Screener\'s operating profit, so they are on the same basis as the target EBITDA within ~1%.' },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `The Adani promoter group owned ${CT.promoters}% at Jun-2026, mostly through the S. B. Adani Family Trust and offshore group entities; it was ${68.02}% after the NQXT share issue (Mar-2026) and fell when a promoter-group entity sold ~2% in early May-2026 (${CL.promsale.wording.split(';')[0]}). Foreign investors held ${CT.fii}% (13.25% in Mar-2026), domestic institutions ${CT.dii}% (LIC ${OH.named.find(r => /Life Insurance/.test(r[0]))[1]}% at Mar-2026) and the public ${CT.public}%, across ${(CT.shareholders / 1e5).toFixed(1)} lakh shareholders. Free float is about 34%. ${OH.pledge}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [`${h} (Mar-26)`, p.toFixed(2) + '%']), ['Promoter group, total (Jun-26)', CT.promoters + '%'], ['Foreign investors (Jun-26)', CT.fii + '%'], ['Domestic institutions (Jun-26)', CT.dii + '%'], ['Public (Jun-26)', CT.public + '%']], source: OH.src } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: the 2023-24 allegations are closed or settled without findings against the company; related-party deals and group risk remain',
  blocks: [
    { p: D.governance.board },
    { exhibit: { type: 'table', title: 'Regulatory and legal matters (what the sources say)', head: ['Date', 'Matter', 'What the source says', 'Source'], wide: [2], rows: ['ssr', 'deloitte', 'usdoj', 'usdismissal', 'sebipmc', 'sebimps', 'sebirpt'].map(id => [CL[id].date.split('-').reverse().join('-'), CL[id].what, CL[id].wording, `${CL[id].src.split(' (')[0]} (${CL[id].published.split('-').reverse().join('-')})`]), source: 'Sources as listed; quotations are the sources\' words. "Alleged" where nothing has been established.' } },
    { verdicts: [
      ['Short-seller allegations (Jan-2023)', 'Closed', 'Supreme Court disposed of the matters (3-Jan-2024); SEBI closed two show-cause notices on related-party transactions with no penalty (18-Sep-2025), per AR FY26 note 50.', 'The overhang that cut the stock 36% in two weeks is gone; the memory is not.'],
      ['US indictment and SEC case (Nov-2024)', 'Closed', 'Concerned a non-executive director and Adani Green\'s business; APSEZ "has not been named". Criminal charges dismissed with prejudice on 10-Aug-2026; SEC settled for US$18 mn without admission (Outlook India).', 'No direct legal exposure; the judge\'s criticism of the dismissal keeps it in the news.'],
      ['SEBI settlements (Sep-2026)', 'Watch', 'MD and former CFO settled a PMC Projects related-party case (₹13.65 lakh each, no admission; company: no financial impact); public-shareholding case settled (₹37.05 lakh for the APSEZ noticees), with SEBI finding the allegations "have not been established".', 'Small amounts; they show disclosure lapses, not losses.'],
      ['Auditor', 'Watch', 'Deloitte resigned in Aug-2023 after qualifying two quarters; MSKA (BDO) has given clean opinions since.', 'A clean audit; but the resignation is a fact a buyer should know.'],
      ['Related parties', 'Watch', D.governance.relatedParty, 'Value can move between APSEZ and the promoters\' companies; minority approval was obtained for NQXT.'],
      ['Control and board', 'Moderate', 'Promoter 66%; Chairman non-executive; MD is the Chairman\'s son; professional CEO and CFO.', 'Family control with professional management.'],
      ['Disclosure', 'Good', 'Segment revenue and EBITDA, port clusters, JV figures, monthly cargo updates.', 'Enough to model by business.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 notes 50 and 54; company announcements; SEBI orders as reported (Business Today, Bar and Bench); Outlook India' },
    { callout: '**Our view (an inference):** the legal record against APSEZ itself is thin, and the 2023-24 matters have been closed or settled without admission. The governance risk that remains is structural: a controlling family that also owns APSEZ\'s large customers and sells it assets, and a group whose events move all its stocks together. We rate governance AMBER for that reason, not for any finding against the company.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(F.eps[0])} in FY27E, ₹${n1(F.eps[1])} in FY28E, ₹${n1(F.eps[2])} in FY29E`,
  blocks: [
    { p: `We forecast five segments (revenue growth and EBITDA margin each; table in the segments chapter). Capex ₹${AS.capex.map(n0).join(' / ')} cr; depreciation at ${AS.depRateOnGrossBlock}% of gross block; other income ₹${AS.otherIncome.map(n0).join(' / ')} cr (treasury income plus JV dividends and profit); finance cost ₹${AS.interest.map(n0).join(' / ')} cr; tax ${AS.taxRate.join(' / ')}%; dividends ₹7.50 a share in FY27E (the FY26 dividend), then 13% of profit. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Finance cost', ref: 'fin.interest' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit to owners', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: D.street.estHead, rows: D.street.estRows.map(r => (Array.isArray(r) ? r : { ...r, cells: r.cells.map(c => c.replace('@GAM_EB27', n0(F.ebitda[0])).replace('@GAM_EB28', n0(F.ebitda[1])).replace('@GAM_EPS27', n1(F.eps[0])).replace('@GAM_EPS28', n1(F.eps[1]))) })), source: 'Broker notes as cited in the street table; company guidance (29-Jul-2026); GAM Research.' } },
    { callout: D.street.estCallout.replace('@EBSEP', n0(ebSep)).replace('@MULT', MULT.base) },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };

// CAMS report, part 4: moat scorecard, Q1FY27 and guidance, earnings quality, ownership, governance.
// Every claim about regulators, related parties or the auditor is in company.json governanceClaims with its source wording.
const X = require('./CAMS.ctx');
const { C, A, b, n0, n1, n2, Q1, FY26, SQ } = X;
const CL = id => C.governanceClaims.find(c => c.id === id);
if (['board', 'auditor', 'sebi', 'pay', 'jv', 'esop', 'cii'].some(id => !CL(id))) throw new Error('governance claim without a source record');
const P = C.profile, SH = C.shareholding;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A switching-cost moat with scale, but clients who set the price',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Score (1-5)', 'Evidence'], wide: [2], rows: [
      ['Switching costs', '5', `Moving a fund house means migrating its whole investor record and every SIP mandate; CAMS's share has held near ${P.mktSharePct}-68%`],
      ['Scale', '4', `${n1(P.txnMnQ1)} mn transactions a quarter, ${n1(P.foliosMn)} mn folios, ${P.serviceCentres} service centres; a new entrant would need years of volume to match its unit costs`],
      ['Regulatory position', '4', 'SEBI-registered RTA in a two-player market; its systems are designated Critical Information Infrastructure (AR FY26); MF Central is a joint platform with KFin under a SEBI circular'],
      ['Client concentration', '2', `${P.clients} fund-house clients, including ${P.top15}; the largest negotiate hard at renewal (FY25-26 yield −10%). Revenue by client is not disclosed (gap)`],
      ['Pricing power', '1', 'Fees fall with telescopic slabs every year and at every large renewal; the fund houses\' own fees are capped by SEBI and they pass the pressure on'],
      ['Returns on capital', '5', `ROE ${n1(A.roe[b])}% in FY26 with a third of equity in cash and no debt`],
    ], source: 'Q1FY27 deck; AR FY26; Q4FY26 and Q1FY27 calls; GAM Research' } },
    { callout: '**Verdict: a wide moat on volume, a narrow one on price.** The fund houses cannot easily leave CAMS, but they can, and do, take a share of its scale gains at each renewal. The moat protects the stream of revenue; it does not protect the margin per rupee of AUM (our view).' },
  ],
};

const guidance = {
  id: 'q1', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: `Q1FY27: revenue +${Math.round(Q1.revenueGrowth)}%, margin up ${n1(Q1.opEbitdaMargin - Q1.opEbitdaMarginPrev)} points, profit +${Math.round(Q1.patGrowth)}%`,
  blocks: [
    { p: `Results published 3-Aug-2026 (consolidated): revenue ₹${n1(Q1.revenue)} cr (+${Q1.revenueGrowth}%; asset-based +${Q1.assetRevGrowth}%, non-asset MF ${Q1.nonAssetRevGrowth}%, non-MF +${Q1.nonMfGrowth}%), operating EBITDA ₹${n1(Q1.opEbitda)} cr, margin ${Q1.opEbitdaMargin}% (${Q1.opEbitdaMarginPrev}% a year earlier), other income ₹${n1(Q1.otherIncome)} cr, profit to owners ₹${n1(Q1.pat)} cr (+${Q1.patGrowth}%), EPS ₹${n2(Q1.eps)} (₹${n2(Q1.epsPrev)}). Cash and treasury ₹${n0(Q1.cashCr)} cr; interim dividend ₹${Q1.interimDps}. MOSL (Buy) said it had "largely maintained" its estimates; Emkay kept Buy.` },
    { p: `**Guidance known on 30-Sep-2026.** ${C.guidance.map(g => `${g.what} (${g.src})`).join('. ')}.` },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: +11.5% YoY in Q1', unit: 'Revenue from operations (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'n1' }], labels: 'all', source: 'Q1FY27 deck; Emkay (5-Aug-2026)' },
      { type: 'line', title: 'Operating EBITDA margin: up ~2.7 points in a year', unit: 'Company-reported EBITDA margin (%)', x: SQ.map(q => q.q), series: [{ name: 'Margin', values: SQ.map(q => q.ebitdaMarginCo), fmt: 'pct' }], labels: 'all', min: 40, max: 50, source: 'Company decks (Q1FY26-Q1FY27)' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: cash-backed fee income; watch the capitalised re-architecture spend',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Revenue recognition', 'Fees accrue on AUM serviced and transactions processed; receivables are small (14 days of revenue at Mar-2026, Screener)', 'GREEN'],
      ['Cash conversion', `Cash from operations ₹${n0(A.cfo[b])} cr vs profit ₹${n0(A.pat[b])} cr in FY26 (${Math.round(A.cfo[b] / A.pat[b] * 100)}%); five-year average above 100%`, 'GREEN'],
      ['Capitalised technology spend', `Of the ₹500 cr re-architecture programme, ~₹290 cr is capitalised and amortised over 10 years; work in progress rose from ₹13 cr (Mar-24) to ₹89 cr (Mar-26). Capitalising lifts EBITDA today and moves the cost into depreciation`, 'AMBER'],
      ['Other income', `₹${n1(FY26.otherIncome)} cr in FY26 (${Math.round(FY26.otherIncome / FY26.pbt * 100)}% of PBT): deposit interest ₹${n1(FY26.depositInterest)} cr and fund gains ₹${n1(FY26.mtmAndSaleGains)} cr`, 'GREEN'],
      ['Share-based pay', CL('esop').claim, 'GREEN'],
      ['Profit to owners', `Screener shows total profit (₹${n1(FY26.patTotal)} cr in FY26); profit to owners is ₹${n1(FY26.pat)} cr, as small subsidiaries with minority holders lose money. We use profit to owners and basic EPS`, 'GREEN'],
      ['Auditor', CL('auditor').claim, 'GREEN'],
    ], source: 'AR FY26 (notes 21-27, 36); Q1FY27 call; Screener.in; GAM Research' } },
    { callout: `**EPS: one number.** We use profit to owners on ${n1(FY26.sharesMar26)} cr shares (post-split): FY26 EPS ₹${n2(A.eps[b])}. Trailing P/E at the 30-Sep close is ${n1(X.trailingPe)}x on TTM EPS of ₹${n2(X.ttmEps)} (FY26 + Q1FY27 − Q1FY26); Screener's peer table shows ${n1(X.PR.CAMS.pe)}x on its own TTM profit. Our tables quote ${n1(X.peNow)}x on FY28E and ${n1(X.peSep)}x on Sep-28E.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `CAMS has had no promoter since FY24, when Great Terrain (Warburg Pincus) sold its last shares. At Jun-2026 foreign investors held ${SH.jun26.fii}%, Indian institutions ${SH.jun26.dii}% and the public ${SH.jun26.public}% (${n0(SH.jun26.holders)} holders; ${n1(SH.jun26.shares)} cr shares). The Q1FY27 deck lists the largest holders by name (${SH.namedTop.split(' (')[0]}), but their stakes were not legible in the copy we read, and the BSE shareholding page refused automated access, so we show categories only (gap).` },
  { callout: `**Overhang: none from a promoter; a slow rotation instead.** Foreign holding has fallen from 57.6% (Dec-2024) to ${SH.jun26.fii}% while Indian institutions rose from 16.7% (Mar-2025) to ${SH.jun26.dii}% (Screener). With no controlling holder, a large block sale can come at any time, but no single holder is large enough to set the price.` },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: GREEN. An independent-majority board, no promoter and a clean regulatory record; pay is high',
  blocks: [
    { exhibit: { type: 'table', title: 'Board and key managers (AR FY26)', head: ['Name', 'Role', 'FY26 pay'], wide: [1], rows: C.management.map(m => [m.name, m.role, m.pay ? `₹${m.pay} cr${m.payNote ? `; ${m.payNote}` : ''}` : '–']), source: 'AR FY26 PDF pp.31, 129, 142; Q1FY27 deck p.37' } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'What the filings say'], wide: [2], rows: [
      ['Board independence', 'GREEN', CL('board').claim],
      ['Audit', 'GREEN', CL('auditor').claim],
      ['Regulator', 'GREEN', CL('sebi').claim],
      ['Related parties', 'GREEN', CL('jv').claim],
      ['Systems and data', 'GREEN', CL('cii').claim],
      ['Pay', 'AMBER', CL('pay').claim],
    ], source: 'AR FY26 (published 12-Jun-2026) PDF pp.31, 119-120, 129, 142, 147, 163, 305; Q1FY27 deck p.37; GAM Research' } },
    { callout: '**Overall: GREEN.** Four of six directors are independent, there is no promoter to extract value, the audit is clean and the company reports no penalties from SEBI or the exchanges. The one amber is pay: the MD\'s ₹7.3 cr plus options is 255 times the median employee\'s, high for a company of this size, though shareholders re-appointed him with 99.8% of votes. The related-party exposure is a 50:50 joint venture with the only competitor, set up at SEBI\'s instance to run a common investor platform.' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance };

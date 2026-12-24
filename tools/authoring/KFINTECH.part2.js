// KFin Technologies (KFINTECH) report, part 2: business, history, industry, tailwind test.
const X = require('./KFINTECH.ctx');
const { C, D, n0, n1, Q1, FY26, price } = X;
const P = C.profile, A = C.ascent;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: `India's second mutual-fund registrar (${P.mfShareQ1}% of AUM serviced), registrar to 11,000+ companies, and now a fund administrator abroad`,
  blocks: [
    { p: `KFin is a **registrar and transfer agent (RTA)**: it keeps the register of who owns which units or shares, processes purchases, redemptions, SIPs, dividends and corporate actions, and sends statements, for a fee. It has four revenue lines (FY26, Q4FY26 deck):` },
    { bullets: [
      `**Domestic mutual funds (₹${n0(FY26.dmf)} cr, 66%).** Registrar to ${P.mfAmcsServiced} operating AMCs, ${P.mfShareQ1}% of industry average AUM (₹${n1(P.mfAaumBnQ1 / 1000)} lakh crore in Q1FY27), ${P.liveFoliosMn} mn live folios and ${P.sipFoliosMn} mn SIP folios. Fees are a few basis points on AUM, falling as funds grow (${C.profile.mfYieldBps.Q1FY27} bps in Q1FY27, our arithmetic).`,
      `**Issuer solutions (₹${n0(FY26.issuer)} cr, 12%).** Share registry for ${n0(P.issuerClients)} companies (${P.nse500Share}% of the NSE 500 by count), ${P.issuerFoliosMn} mn folios; fees on folios, IPOs (${P.ipoIssueShareQ1}% of Q1FY27 IPO issue size), corporate actions and AGMs.`,
      `**International and other investor solutions (₹${n0(FY26.intl)} cr, 21%).** Ascent Fund Services (Singapore; ${P.ascentClients} clients, ${P.ascentFunds} funds, US$${P.ascentAuaUsdBn} bn administered), mutual-fund registry in South-East Asia (${P.seaClients} clients), alternatives (${P.aifFunds} AIFs, ${P.aifShare}% share), NPS record-keeping (${P.npsSubsMn} mn subscribers, ${P.npsShare}% share), wealth and PMS platforms and global business services.`,
      `**Other operating revenue (₹${n0(FY26.ope)} cr, 2%):** mainly expenses recovered from clients.`,
    ] },
    { pair: [
      { type: 'donut', title: 'FY26 revenue by line', unit: '₹ crore', x: ['Domestic MF', 'Issuer', 'International & other', 'Other operating'], series: [{ name: 'Revenue', values: [FY26.dmf, FY26.issuer, FY26.intl, FY26.ope].map(Math.round), fmt: 'num' }], source: 'Q4FY26 deck' },
      { type: 'donut', title: 'FY26 segment result (before central costs)', unit: '₹ crore', x: ['Domestic MF', 'Issuer', 'International & other'], series: [{ name: 'Result', values: [FY26.segResult.dmf, FY26.segResult.issuer, FY26.segResult.intl].map(Math.round), fmt: 'num' }], source: 'AR FY26 note 36' },
    ] },
    { callout: `**Concentration.** The two largest customers paid ₹${n0(FY26.topTwoCustomers)} cr in FY26, ${FY26.topTwoShare}% of revenue (AR FY26 note 36). Domestic MF registry earns ${Math.round(FY26.segResult.dmf / FY26.segRevenue.dmf * 100)}% of its revenue as segment result; issuer solutions ${Math.round(FY26.segResult.issuer / FY26.segRevenue.issuer * 100)}%; international ${Math.round(FY26.segResult.intl / FY26.segRevenue.intl * 100)}% (all before ₹${n0(FY26.segResult.unallocExp)} cr of central costs).` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From the Karvy group to a private-equity buyout (2018), a listing (2022) and a first large acquisition (2025)',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(h => [h.date, h.what, h.src]), source: 'Company decks, AR FY26, news reports as shown' } },
    { p: `**Ascent, in numbers.** KFin bought 51% of Ascent Fund Services on 13-Oct-2025 for ₹${n1(A.considerationCr)} cr (US$${A.considerationUsdMn} mn; enterprise value US$${A.evUsdMn} mn). The other 49% is bought in three equal tranches after the twelve months to July 2028, 2029 and 2030, priced on Ascent's adjusted EBITDA; KFin recorded ₹${n1(A.liabilityMar26Cr)} cr for it at Mar-2026. Because KFin treats the deal as an anticipated acquisition, it consolidates 100% of Ascent with no minority interest, and changes in that liability go to equity, not profit (AR FY26). Goodwill from Ascent was ₹${n1(A.goodwillCr)} cr against ₹${A.netAssetsCr} cr of net assets.` },
    { p: `**The promoter has been selling.** General Atlantic (through GA Singapore Fund) sold ~5.8% in May-2024, ~10% in May-2025 and 8.75% on 20-Aug-2026 at ~₹925, keeping ~13.1% (Business Standard, Business Today). The stock closed at ₹${price} on 30-Sep-2026.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: `A two-firm market: mutual-fund AUM +${P.industryAaumGrowthQ1}%, fees on it falling`,
  blocks: [
    { p: `${D.industry.note} Industry average AUM grew ${P.industryAaumGrowthQ1}% a year to Q1FY27; KFin's grew ${P.mfAaumGrowthQ1}%. Its share of equity AUM was ${P.equityShareQ1}% (${P.equityShareQ1FY26}% a year earlier). SIP inflows through KFin were ₹${n0(P.sipInflowBnQ1 * 100)} cr in Q1FY27. KFin won 24 of the last 42 AMCs launched (deck p.5), but new AMCs are small, so fee growth depends mostly on the existing large clients (our view).` },
    { pair: [
      { type: 'column', title: 'MF AAUM serviced by KFin', unit: '₹ lakh crore (average for the period)', x: ['FY25', 'FY26', 'Q1FY27'], series: [{ name: 'AAUM', values: [21.2, 25.3, 27.3], fmt: 'n1' }], labels: 'all', source: 'Q4FY26 and Q1FY27 decks' },
      { type: 'column', title: '…while the fee yield fell', unit: 'Domestic MF revenue ÷ average AAUM (bps)', x: ['FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Yield', values: [P.mfYieldBps.FY25, P.mfYieldBps.FY26, P.mfYieldBps.Q1FY27], fmt: 'n2' }], labels: 'all', source: 'GAM arithmetic from company figures' },
    ] },
    { callout: '**Competition.** CAMS is the other mutual-fund registrar and services most of the AUM KFin does not (our inference from KFin\'s share). Contracts run for years and switching is rare, but large AMCs renegotiate price at renewal: management said one large contract is up for renewal this year and has provided for it (Q1FY27 call). Abroad, Ascent competes with global fund administrators.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does India\'s mutual-fund boom reach KFin? In volumes yes; in fees only partly',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches KFin?', 'Evidence'], wide: [2], rows: [
      ['Mutual-fund AUM growth', 'Partly', `AAUM +${P.mfAaumGrowthQ1}%, domestic MF revenue +${Q1.dmfGrowth}% (Q1FY27): the yield fell ~8%`],
      ['More SIP investors and folios', 'Yes', `${P.sipFoliosMn} mn SIP folios; ${P.mfTxnMnQ1} mn MF transactions in Q1FY27`],
      ['IPOs and new listings', 'Yes, cyclical', `${P.ipoIssueShareQ1}% of Q1FY27 IPO issue size; ${P.issuerClientsAddedQ1} issuer clients added; issuer revenue +${Q1.issuerGrowth}% as corporate actions were tepid`],
      ['Alternatives, NPS, wealth', 'Yes', `${P.aifShare}% of AIFs; NPS subscribers +${P.npsSubsGrowth}%`],
      ['Fund administration abroad', 'Yes, at a low margin', `International +${Q1.intlExAscentGrowth}% without Ascent in Q1FY27; Ascent EBITDA margin ~${Q1.ascentEbitdaMargin}%`],
    ], source: 'Q1FY27 deck and call; GAM Research' } },
    { callout: '**Verdict:** the boom reaches KFin through volumes and new lines, not through price: the mutual-fund fee yield falls as AUM grows. For shareholders the test is EPS: +3% in FY26, and +{{F.epsGrowth.0|pct}} / +{{F.epsGrowth.1|pct}} / +{{F.epsGrowth.2|pct}} in FY27-29E on our numbers.' },
  ],
};

module.exports = { business, history, industry, tailwind };

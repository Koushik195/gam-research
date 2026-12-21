// IRFC report, part 5: ownership (government stake, OFSs, minimum public shareholding, index and liquidity),
// management and governance, forecasts vs management and the (absent) street, street view.
const X = require('./IRFC.ctx');
const { C, D, F, OW, MK, n0, n1, n2, price, shares } = X;
const GV = C.governance, CA = C.corporateActions;
const toMps = OW.promoter - 75, mpsShares = toMps / 100 * shares, mpsValue = mpsShares * price, floatNow = (100 - OW.promoter) / 100 * shares;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `The President of India, through the Ministry of Railways, held 86.36% from the IPO until Dec-2025. Two offers for sale (OFS) in 2026 cut that to ${OW.promoter}% by Jun-2026. Domestic institutions bought most of what was sold (DIIs ${OW.dii}%, up from ~1.5%); foreign investors stayed at ~${n1(OW.fii)}%; retail holds ${OW.public}% through ${n0(OW.shareholders)} accounts (down from a peak of ${n0(OW.shareholdersPeak)} in Mar-2025).` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'The two government stake sales of 2026', head: ['Date', 'What happened', 'Stake after'], wide: [1], rows: [
      ['25-26 Feb-2026', 'Offer for sale at a floor of ₹104: 1.71% sold; non-retail ~95% subscribed, retail weak; green shoe not exercised', '84.65%'],
      ['24-25 Jun-2026', 'Offer for sale at a floor of ₹91: 22.88 cr shares (1.75%) incl. the green shoe, ~₹2,084 cr; non-retail 1.86x on day 1, retail 41%', '82.90%'],
    ], source: 'AR FY2025-26 note 40; Q1FY27 results note 10; press reports' } },
    { p: `**The overhang.** Listed companies must have at least 25% public shareholding. The CPSE exemption ran to 1-Aug-2026 and SEBI gave a one-time relaxation (no penal action) for deadlines falling between 1-Apr and 30-Sep-2026; we found no further extension for IRFC by 30-Sep-2026. To reach 75% the government must sell another ${n1(toMps)}% (~${n0(mpsShares)} cr shares, ~₹${n0(mpsValue)} cr at ₹${n2(price)}), which would add ~${n0(mpsShares / floatNow * 100)}% to today's free float. Each OFS so far was priced at a discount (floors ₹104 and ₹91) and retail demand was weak (41% of the retail portion in June). Expect more supply in the next 12-18 months.` },
    { p: `**Index and liquidity.** IRFC is in the Nifty Next 50, Nifty 100, Nifty PSE, Nifty India Railways PSU and Nifty High Beta 50, among others (market value ~₹${n2(price * shares / 100000)} lakh cr at 30-Sep). It remains liquid, but trading volume in Apr-Sep 2026 was about half the 2025 level and a fifth of the 2024 frenzy (Screener volume data). A higher free float after more OFSs could raise its index weights; continued price falls could lower them.` },
    { callout: '**So what:** this is a retail stock with a government seller. Institutions own only ~5%, so the price has been set by retail flows (up 6.6x from Jun-2023 to Jul-2024, down 64% since). Further OFSs are near-certain and will be priced at a discount.' },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a clean, simple company run by its main customer; no independent director on the board when the annual report went out',
  blocks: [
    { p: `IRFC is run by ${GV.cmd}. The Director (Finance) post has been held as an additional charge by a Railway Board officer since May-2025. Two government nominee directors represent the MoR. The joint statutory auditors (${GV.auditors.replace(/ \(.*\)/, '')}) are appointed by the Comptroller and Auditor General. IRFC had 59 people at Mar-2026 (16 executives joined in FY26 for the new lending); salaries cost ₹21 cr a year.` },
    { verdicts: [
      ['Promoter and group', 'Moderate', 'The Government of India (82.9%) is owner, regulator-adjacent and 92% of the customer base.', 'Sovereign backing, but minorities cannot outvote the MoR on terms or timing.'],
      ['Management execution', 'Moderate', 'Beat FY26 guidance on new lending (₹72,949 cr signed, ₹35,067 cr disbursed); profit growth below the stated double-digit aim.', 'Credible on volume; margins still to prove.'],
      ['Related-party dealings', 'Weak (structural)', 'Almost all income comes from the owner under leases whose margin the owner sets each year; the MoR also decided to stop funding through IRFC.', 'The key governance risk; disclosed fully in note 33.'],
      ['Board independence', 'Weak', `${GV.board}`, 'Below SEBI LODR minimums; common in CPSEs, but there is no independent check today.'],
      ['Accounting and audit', 'Strong', 'Zero NPA, simple balance sheet, C&AG-appointed joint auditors, detailed lease notes.', 'No red flags; the complexity is in presentation, not judgement.'],
      ['Dividends and capital', 'Strong', '39% payout in FY26 (two interims), above the 30% CPSE floor; no equity dilution since the IPO.', 'Shareholder-friendly within the CPSE framework.'],
      ['Disclosure', 'Moderate', 'Detailed annual report and calls; the FY26 investor presentation link on the website was dead when we checked.', 'Adequate, not investor-friendly.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY2025-26 (corporate information, governance report pp. 67-72, note 33); company website; GAM Research' },
    { callout: '**Our view:** the governance risk at IRFC is not fraud or bad lending; it is that the company exists to serve the Railways. When the MoR decided to fund capex from the budget, IRFC\'s growth stopped, and minority shareholders had no say. IRFC 2.0 is management\'s answer, and it needs the MoR\'s continued blessing.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: 'Our forecasts: AUM +2-3% a year, NIM 1.6-1.7%, EPS +5-7% a year; no street estimates to compare',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'AUM (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'AUM growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'NIM on average AUM (%)', ref: 'fin.nim', fmt: 'pct' }, { name: 'Operating costs (₹ cr)', ref: 'fin.opex', fmt: 'num' }, { name: 'Provisions (₹ cr)', ref: 'fin.provisions', fmt: 'num' },
      { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'EPS growth (%)', ref: 'fin.epsGrowth', fmt: 'pct' },
      { name: 'Dividend per share (₹)', ref: 'fin.dps', fmt: 'n2' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in; GAM estimates. No tax; payout 40%.' } },
    { exhibit: { type: 'table', title: 'Our estimates vs management (no dated street estimates exist)', head: ['Metric', 'GAM', 'Management', 'Comment'], wide: [3], rows: [
      ['AUM, Mar-2027 (₹ lakh cr)', '{{F.aum.0|num}}', '~5.0 ("maybe 4.95")', 'In line'],
      ['Non-MoR disbursements FY27E (₹ cr)', '38,000', 'Above FY26\'s 35,067', 'In line; Q1 was only ~2,000'],
      ['NIM FY27E', '{{F.nim.0|pct}} (our basis; FY26 1.54%)', '1.65% by Q4; +10bp a year', 'Below: we model 3-8bp a year'],
      ['PAT growth FY27E', '{{F.epsGrowth.0|pct}}', 'Double digit (aim)', 'Below; FY27E excludes the ₹130 cr Q1 FX gain (+1.8%)'],
      ['Tax', 'Nil to FY29E', 'Nil for 5-7 years', 'In line; full-tax case shown in Returns'],
    ], source: 'Q4FY26 and Q1FY27 calls; GAM estimates. No broker estimates dated up to 30-Sep-2026 were found (gap).' } },
    { callout: '**Where we could be wrong:** upside if the MoR or the high-speed-rail programme borrows through IRFC again (each ₹50,000 cr of MoR money adds ~₹200 cr of NII at 40bp, plus equity-funded income) or if new-loan margins hold at 120bp; downside if banks win the refinancing bids and IRFC must accept <100bp.' },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street: no institutional coverage we could find; retail sets the price',
  blocks: [
    { p: `We searched broker sites, Trendlyne, BusinessToday, Economic Times, Moneycontrol, Investing.com and Alpha Spread for notes on IRFC with a rating, a 12-month target and a valuation method dated up to 30-Sep-2026. **We found none.** The only items were the IDBI Capital IPO note (Jan-2021, a ₹100 long-term value, not a 12-month target) and technical comments in September 2026 (Anand Rathi: range ₹76-90; Bonanza: exit), which say nothing about value. Fewer than two brokers disclose a method, so we cannot confirm the street's method from IRFC notes; we use P/B, the house default for lenders and the method brokers use for PFC and REC, the closest listed comparables (ICICI Direct valued PFC at ~1.15x FY28E book on 10-Aug-2026).` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: D.critiques.map(c => [c.argument, c.who, c.view]), source: 'Analyst questions on the Q4FY26 and Q1FY27 calls; market commentary; GAM Research' } },
    { callout: '**Why coverage matters here:** with institutions owning ~5% and no broker anchoring value, IRFC\'s price has swung between 0.5x and 5x forward book in five years. That history is what our valuation rule uses, and it is not a stable anchor.' },
  ],
};

module.exports = { ownership, governance, forecasts, street };

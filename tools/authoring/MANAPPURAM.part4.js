// Manappuram Finance report, part 4: funding and capital, ROA tree, moat, Q1FY27 and guidance, earnings quality.
const X = require('./MANAPPURAM.ctx');
const { C, F, Q1, F26, G, n0, n1, pc } = X;

const funding = {
  id: 'funding', nav: 'Funding & capital', kicker: 'Funding & capital', title: 'Funding and capital: AA-rated, 21% capital adequacy, Bain\'s money still arriving',
  blocks: [
    { p: `${C.funding.jun26}. Ratings: ${C.funding.ratings}. Commercial paper was 7.4% of borrowings and cash ₹${n0(3316)} cr in June. The standalone capital adequacy ratio was ${Q1.crar}% (minimum 15%), Asirvad's 31%. Consolidated net worth was ₹${n0(Q1.netWorth)} cr (₹${Q1.bvps} a share).` },
    { exhibit: { type: 'table', title: 'Capital and leverage (consolidated)', x: 'fin.labels', from: 'FY20', to: 'FY29E', rowsRef: [
      { name: 'Net worth (₹ cr)', ref: 'fin.netWorth', fmt: 'num' }, { name: 'AUM ÷ net worth (x)', ref: 'fin.leverage', fmt: 'n2' },
      { name: 'Borrowings ÷ net worth (x)', ref: 'fin.debtEquity', fmt: 'n2' }, { name: 'Equity ÷ AUM (%)', ref: 'fin.equityToAum', fmt: 'pct', hl: true },
      { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
    ], source: 'Screener.in, company; GAM estimates (FY28E includes ₹1,644 cr from Bain\'s warrants and 9.29 cr new shares)' } },
    { callout: '**So what:** capital is not a constraint. Even at our 21% AUM growth in FY27E equity stays above 23% of AUM, and the warrant money lifts it again in FY28E. The flip side: a lot of equity per rupee of loans caps ROE unless the payout rises.' },
  ],
};

const roaTree = {
  id: 'roa', nav: 'ROA → ROE', kicker: 'Returns', title: 'From ROA to ROE: lower yield, much lower credit cost, modest leverage',
  blocks: [
    { exhibit: { type: 'table', title: 'ROA tree (% of average AUM unless stated)', x: 'fin.labels', from: 'FY20', to: 'FY29E', rowsRef: [
      { name: 'Revenue (yield)', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'NII (NIM)', ref: 'fin.nim', fmt: 'pct' },
      { name: 'Operating expenses', ref: 'fin.opexPct', fmt: 'pct' }, { name: 'Pre-provision profit', ref: 'fin.ppopPct', fmt: 'pct' },
      { name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'ROA on average AUM', ref: 'fin.roaAum', fmt: 'pct', hl: true },
      { name: 'ROA on total assets', ref: 'fin.roa', fmt: 'pct' }, { name: 'Leverage: AUM ÷ net worth (x)', ref: 'fin.leverage', fmt: 'n2' },
      { name: 'ROE', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Screener.in, company; GAM estimates' } },
    { p: 'In FY19-FY24 Manappuram earned a 4.5-6.5% ROA on its loans because it charged 22-24% for gold and lent unsecured microfinance at even higher rates. That model ended in FY25. The new one earns a ~10% NIM; with opex at ~4.5% of AUM (5.5% in FY26, falling as tickets grow) and credit cost ~1%, ROA on AUM settles at ~3.3-3.4% and ROE at ~14%, just below management\'s 3.5-4% ROA target and below its 15-18% ROE target, because the Bain money keeps leverage low.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real franchise in gold, a weaker one than Muthoot\'s, none elsewhere',
  blocks: [
    { verdicts: [
      ['Branch network and trust', 'Moderate', '~4,050 gold branches; 29 lakh gold customers leave family jewellery in its vaults', 'Hard to copy quickly, but Muthoot and the banks have larger networks'],
      ['Digital (online gold loans)', 'Moderate', `${Q1.oglShare}% of the gold book on the online platform since 2015`, 'Lowers cost to serve; rivals now have similar apps'],
      ['Funding cost', 'Weak', 'CRISIL AA, S&P/Fitch BB-; 9.1% cost of borrowing (Jun-2026)', 'Cannot win a price war with banks'],
      ['Underwriting in gold', 'Strong', 'Standalone GNPA 1.56%; auctions small', 'Gold lending is a skill it has'],
      ['Non-gold businesses', 'Weak', 'Microfinance lost ₹1,218 cr in FY25-26; vehicle GNPA 13.3%', 'No edge; capital at risk'],
    ], head: ['Source', 'Strength', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'Company presentations and calls; GAM Research' },
    { callout: '**Verdict: a narrow moat in gold, none outside it.** Manappuram competes as the cheaper, smaller alternative to Muthoot. It can grow with the gold price, but it does not set prices; the 5-point yield cut of FY25-26 showed that.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: profit ₹585 crore, gold +12% in the quarter, Asirvad in profit',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated, ₹ crore)', head: ['', 'Q1FY27', 'Q4FY26', 'QoQ', 'Q1FY26', 'YoY'], rows: [
      ['AUM', n0(Q1.aum), '63,798', '+9.1%', '44,304', '+57.2%'],
      ['Gold AUM', n0(Q1.goldAumConsol), '50,953', '+11.9%', '28,802', '+97.9%'],
      ['Revenue from operations', n0(Q1.revenue), '2,614', '+16.0%', '2,262', '+34.1%'],
      ['Net interest income', n0(Q1.nii), '1,504', '+16.9%', '1,407', '+25.0%'],
      ['Operating expenses', n0(Q1.opex), '737', '+3.0%', '749', '+1.4%'],
      ['Provisions', n0(Q1.provisions), '216', '+4.6%', '559', '−59.7%'],
      ['Net profit', n0(Q1.pat), '405', '+44.5%', '132', '+341%'],
      ['ROE (annualised)', '14.3%', '12.3%', '', '4.3%', ''],
    ], source: 'Q1FY27 presentation p8, p11' } },
    { exhibit: { type: 'table', title: 'What management guided (Aug-2026) and what we assume', head: ['Item', 'Guidance', 'GAM'], wide: [1], rows: [
      ['Gold-loan growth FY27', G.goldGrowthFy27, 'Group AUM +{{F.aumGrowth.0|pct0}}; with non-gold flat that implies gold ~+26%'],
      ['Gold yield', G.yield, 'Group yield 18.0% → 17.4%'],
      ['Branches', G.branchesFy27, 'In opex: 4.7% of AUM in FY27E'],
      ['Mix', `${G.goldShareTarget}; ${G.mfiCap}; ${G.vehicle}`, 'Non-gold flat in FY27E, +8% a year after'],
      ['Returns', G.roaRoe, 'ROA on AUM {{F.roaAum.1|pct}}, ROE {{F.roe.1|pct}} in FY28E'],
    ], source: 'Q1FY27 call (11-Aug-2026); Q4FY26 call (4-May-2026); GAM Research' } },
    { callout: '**So what:** guidance is for strong gold growth at a stable yield, and Q1 delivered both. Our FY27E profit of ₹{{F.pat.0|num}} cr needs ~₹' + n0((F.pat[0] - Q1.pat) / 3) + ' cr a quarter for the rest of the year against ₹585 cr in Q1 (~₹680 cr before the ₹125 cr one-off provision): we are a little below the run-rate, because we expect branch costs and the competitive yield to bite.' },
  ],
};

const earningsQuality = {
  id: 'quality-of-earnings', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: AMBER, for deferred-tax help, a restated quarter and one-off provisions',
  blocks: [
    { verdicts: [
      ['Tax rate', 'Watch', 'FY26 effective tax 21.8% (25.2% in Q1FY27), helped by deferred-tax credits on Asirvad\'s losses', 'FY26 profit flattered by ~₹50 cr'],
      ['Restated interest income', 'Watch', 'Q4FY26 call: an analyst found consolidated Q3FY26 interest income changed between releases; CFO: "there is some regrouping"', 'Small, but quarter comparisons need care'],
      ['One-off provisions', 'Neutral', 'Q1FY27 includes a ₹125 cr ECL model revision (Motilal Oswal); Q4FY26 had one-off releases at Asirvad', 'Underlying Q1 profit was higher than reported'],
      ['EPS basis', 'Note', 'Screener FY26 EPS ₹10.68 on 93.9 cr year-end shares; company ₹11.7 on the weighted-average share count (Bain\'s shares were issued in Mar-2026)', 'We use year-end shares for book value'],
      ['Warrant money in book', 'Note', '₹548 cr received for warrants sits in FY26 net worth; 9.29 cr shares not yet issued', 'Book per share slightly overstated until conversion'],
      ['Auditors', 'Clean', 'Joint auditors KKC & Associates and Chokshi & Chokshi; unmodified opinions', ''],
    ], head: ['Item', 'Flag', 'Evidence', 'So what'], title: 'Accounting checklist', source: 'Annual Report FY26; Q4FY26 and Q1FY27 calls; Screener.in; GAM Research' },
  ],
};

module.exports = { funding, roaTree, moat, guidance, earningsQuality };

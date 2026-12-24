// ACME Solar report, part 2: what it does, history and corporate actions, the industry.
const X = require('./ACMESOLAR.ctx');
const { C, D, SG, SA, n0, n1, pxOn, P, Q1 } = X;
const B = C.business, CP = B.capacity, PF = SG.portfolioJun26, yr = f => SA.find(a => a.fy === f), G26 = yr('FY26'), G25 = yr('FY25');
const sumMw = rows => rows.reduce((s, r) => s + r[2], 0);
const fdre = SG.ucPpa.filter(r => r[1] === 'FDRE'), hyb = SG.ucPpa.filter(r => r[1] !== 'FDRE');

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A Rajasthan solar developer turning into a storage company: 2,990 MW running, 5,080 MW being built (59% FDRE/hybrid) and India\'s largest fleet of batteries',
  blocks: [
    { p: `ACME Solar Holdings builds, owns and runs solar, wind, hybrid and "firm and dispatchable" (FDRE) power plants and sells the power under 25-year fixed-tariff contracts, mostly to central agencies (SECI, NTPC, NHPC, SJVN). It designs and builds its own plants (in-house EPC) and maintains them itself. At 30-Jun-2026 it ran **${n0(CP['Jun-26'])} MW** (weighted tariff ₹${PF.operatingTariff}/kWh; ~75% in Rajasthan) and had **${n0(PF.ucMw)} MW under construction** at a weighted ₹${PF.ucTariff}/kWh, ${n0(PF.ucPpaSignedMw)} MW of it with signed PPAs. The portfolio of ${n0(PF.totalMw)} MW is ${PF.mix.solar}% solar, ${PF.mix.wind}% wind and ${PF.mix.fdreHybrid}% FDRE/hybrid, and will need ~${PF.ucBessGwh} GWh of batteries.` },
    { p: `Since March 2026 ACME has also become India's largest battery operator: ${n0(SG.bessPlanMwh['Mar-26'])} MWh at Mar-26, ${n0(Q1.bessMwh)} MWh at Jun-26 and 3,621 MWh by end-July (~40% of India's commissioned BESS by its own count), heading for ~${n0(SG.bessPlanMwh['Mar-27E'])} MWh by Mar-27. These batteries are built early for future FDRE contracts and, until those plants are connected, sell stored power at peak hours on short-term contracts and the exchanges. In Q1FY27 that earned ₹${Q1.bessRev} cr of revenue (26% of the total) at ~82% EBITDA margin.` },
    { exhibit: { type: 'table', title: 'The portfolio at 30-Jun-2026', head: ['', 'MW', 'Weighted tariff (₹/kWh)', 'BESS (GWh)', 'Status'], rows: [
      ['Operating', n0(PF.operatingMw), PF.operatingTariff.toFixed(1), n1(PF.operatingBessGwh), 'Rajasthan 2,250 MW at 32.5% CUF in Q1FY27; wind 150 MW at 41.4%'],
      ['Under construction, PPA signed', n0(PF.ucPpaSignedMw), '', `~${PF.ucPpaBessGwh}`, `${fdre.length} FDRE contracts (${n0(sumMw(fdre))} MW) and ${hyb.length} hybrid (${n0(sumMw(hyb))} MW)`],
      ['Under construction, LoA only', n0(PF.ucLoaMw), '', `~${PF.ucLoaBessGwh}`, 'Tariffs ₹2.52-4.70; PPAs to follow'],
      { hl: true, cells: ['**Total**', `**${n0(PF.totalMw)}**`, `**${PF.operatingTariff} / ${PF.ucTariff}**`, '**~24**', `**${n0(PF.ppaSignedTotalMw)} MW with PPAs signed**`] },
    ], source: 'Q1FY27 presentation (29-Jul-2026). Since then: LoA for 300 MW (1,200 MWh) in SECI\'s FDRE-IX tender at ₹6/kWh (25-Aug-2026); 25-year PPA for 130 MW RTC at ₹4.35 (Marigold, REMCL, 26-Aug-2026).' } },
    { h: 'How the money is made' },
    { p: 'A solar plant has no fuel cost: it earns its contracted tariff on every unit it generates, and operating costs are ~10-12% of revenue. So returns are fixed at the auction: **capex per MW** (plain solar ~₹3-4 cr), **CUF** (Rajasthan 27-33%), **tariff** (₹2.44 for the 1,200 MW Jaisalmer block commissioned in Dec-2024/Jan-2025; ₹4.3-6.7 for FDRE and peak power) and **the cost of debt** (8.4% on operating projects). FDRE contracts promise power at agreed hours, so each contracted MW needs roughly twice the solar and wind behind it plus 3-4 MWh of batteries: capex per contracted MW is two to three times plain solar, and so is the revenue.' },
    { exhibit: { type: 'table', title: 'Who buys the power', head: ['', 'What we know', 'Source'], wide: [1], rows: [
      ['Contracts', '25-year fixed tariffs; FDRE, hybrid and peak-power PPAs with SECI, NTPC, NHPC, SJVN, Tata Power-D, MPPMCL, REMCL', 'Q1FY27 presentation'],
      ['Offtaker mix', `Operating: ${PF.offtakeOperating.central}% central, ${PF.offtakeOperating.state}% state, ${PF.offtakeOperating.guvnl}% GUVNL; whole portfolio ${PF.offtakeTotal.central}% / ${PF.offtakeTotal.state}% / ${PF.offtakeTotal.guvnl}%`, 'Q1FY27 presentation'],
      ['Concentration', 'Two customers ₹1,307.9 cr, 65% of FY26 revenue', 'AR FY26 note 33'],
      ['Collections', 'Billed DSO 20 days ex-BESS at Jun-26 (181 days in FY23); central buyers pay in 6-7 days for the prompt-payment discount; AP/Telangana arrears settled under the LPS rules', 'Q1FY27 presentation; Q4FY26 call'],
      ['BESS sales', `~85% short-term contracts (DEEP portal, HP-DAM) at ₹8-10/kWh, ~15% exchange sales; ₹1,400 cr+ locked for FY27`, 'Q1FY27 call'],
    ], source: 'As cited.' } },
    { callout: '**So what:** the contracted book is a high-quality annuity (central buyers, prompt payment, Rajasthan sun). What changed in 2026 is that a quarter of revenue now comes from selling stored power at peak prices, a market that did not exist two years ago. It is very profitable today; nobody yet knows what the spread will be when every developer has batteries.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Sold 369 MW, listed at ₹289, raised ₹2,800 cr in a QIP at ₹279.50 and then doubled in four months',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and events that changed the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['FY20-FY23', 'Older portfolio with more state PPAs and slow-paying states; ACME has sold 1,379 MW of operating assets over its history (AR FY25 track record)', 'Revenue ₹1,777 cr (FY20) → ₹1,295 cr (FY23) as plants were sold; billed DSO 181 days in FY23 (company)'],
      ['FY24', 'Sold 369 MW of operating solar assets', 'Exceptional gain ₹744 cr; FY24 PAT ₹698 cr vs ₹64 cr adjusted (AR FY25)'],
      ['13-Nov-2024', `IPO at ₹289: ₹2,395 cr fresh issue + ₹505 cr offer for sale by the promoter`, `₹1,795 cr repaid subsidiary debt, ₹498 cr general purposes; first weekly close ₹${n1(pxOn('2024-11-14'))}`],
      ['Dec-2024 to Jan-2025', '1,200 MW in Jaisalmer (4 × 300 MW, SECI ₹2.44) commissioned', 'Capacity 1,340 MW → 2,540 MW (Mar-25); FY26 generation +61%'],
      ['FY26', '+442 MW (Sikar 300 MW merchant-first; 150 MW wind); ₹15,000 cr of project debt tied up; ₹3,300 cr refinanced ~150 bps lower; first BESS (1,324 MWh by Mar-26)', 'EBITDA ₹1,237 cr → ₹1,785 cr; ₹130 cr derivative gain in other income; net debt ₹7,507 cr → ₹12,830 cr (company)'],
      ['4-Jun-2026', 'QIP: 10.02 cr shares at ₹279.50 (₹2,800 cr); promoter 83.29% → 71.40%; ESOP trust 7.24 lakh shares (18-Jun)', 'Shares 60.60 cr → 70.69 cr (+16.7%); operating net debt/TTM EBITDA 3.9x (Mar-26) → 2.9x (Jun-26)'],
      ['13-Jul-2026', 'Fire at the Acme Suryodaya BESS site (AC cabling short circuit)', 'No battery damage reported'],
      ['Jul-Sep 2026', 'Q1FY27: revenue +68%, PAT +80%; BESS ₹226 cr; FY27 capex guidance raised to ₹15,000-20,000 cr; FDRE-IX LoA (300 MW) and Marigold 130 MW PPA in August', `Stock ₹${n1(pxOn('2026-07-24'))} (24-Jul) → ₹439 on 30-Sep-2026; HSBC raised its target to ₹450 (15-Sep)`],
    ], source: 'AR FY25, AR FY26 (Directors\' report, notes 39 and 52); Q4FY25, Q4FY26 and Q1FY27 calls; Screener.in weekly closes; press as cited in deep.json' } },
    { callout: `**What history says about risk:** ACME delivered its FY25 and FY26 capacity guidance, which few Indian developers do. But the share price has had two lives: ₹190-300 for 16 months after listing (₹${n1(pxOn('2026-02-06'))} on 6-Feb-2026) and ₹${n1(pxOn('2026-06-26'))}-443 since the batteries started earning. The second life rests on one year of BESS results.` },
  ],
};

const ren = ['NTPCGREEN', 'ADANIGREEN', 'ACMESOLAR'].map(s => `${X.shortName(s)} ~${n1(P[s].evEbitda)}x`).join(', ');
const industry = {
  id: 'industry', nav: 'The industry', kicker: 'Industry', title: 'India needs power at 7 pm, not at noon: storage and firm renewables are where the new contracts are',
  blocks: [
    { p: 'India hit an all-time peak demand of 256 GW on 25-Apr-2026 (250 GW in May-2024); consumption grew 8.9% in April 2026. About 55 GW of renewable capacity was added in FY26, taking the total to 283 GW, and non-fossil sources passed 50% of installed capacity in June 2025, five years ahead of the 2030 target. Non-fossil sources still made only 29% of FY26 generation (539 BU of 1,845 BU), because solar produces in the middle of the day while demand peaks in the evening.' },
    { p: 'That mismatch reshapes the auctions. Plain-solar tariffs have settled at ₹2.5-2.7/kWh, but buyers now pay ₹4.3-4.7 for FDRE (power at agreed hours) and ₹6-6.7 for assured peak power, and states are tendering standalone batteries (ACME: 550 MWh with NHPC at ₹2.1-2.2 lakh per MW a month). Battery costs have fallen to ~$100/kWh installed (ACME capitalises ~₹93 lakh per MWh). The exchanges show the spread: ~₹2-3/kWh in solar hours against ₹8-10 at the evening peak. SECI became the single renewable implementing agency in 2026, and management expects 15-20 GW of bids a year, increasingly with storage.' },
    { p: 'The bottleneck is the grid. CTU substations run up to ~6 months late (management: ~60% on time) and developers cannot sell power before their connectivity (GNA) is live; CERC proposed extending deadlines by up to a year with compensation, and lets batteries charge from the grid for 36 months. State-connected plants face curtailment (ACME: <1% of revenue), central-connected ones are compensated. Curtailment and late connectivity are why ACME builds batteries first.' },
    { p: `**Competition.** Auctions are contested by ReNew, Adani Green, NTPC Green, JSW Neo, Tata Power Renewables, Greenko/AM Green, Avaada and others. At the 30-Sep-2026 close the listed renewables traded at ${ren} trailing EV/EBITDA (Screener). ACME is the smallest by capacity but the largest battery operator.` },
    { callout: '**So what:** the market ACME is building for (firm, storage-backed power under 25-year contracts) is real and growing. The near-term earnings driver, short-term battery sales, is a scarcity market: every FDRE winner is building batteries, and the spread that makes ACME\'s BESS earn 20%+ on capex in 2026 will not last at that level.' },
  ],
};

module.exports = { business, history, industry };

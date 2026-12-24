// Nippon Life India AMC report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./NAM-INDIA.ctx');
const { C, A, b, n0, n1, Q1, FY26, SQ } = X;
const P = C.profile, R = C.regulation, rv = C.rivals.iciciPruAmc, S10 = C.shares10;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'An asset manager paid a small slice of the money it manages, with India\'s largest ETF book',
  blocks: [
    { p: `Nippon Life India Asset Management is the investment manager of Nippon India Mutual Fund. It is paid a fee on the assets in each scheme, charged daily inside the scheme's expense ratio; after distributor commissions and the scheme's other costs, it keeps about ${Q1.yieldBps} bps (0.41%) of average mutual-fund AUM a year as revenue (our arithmetic: consolidated revenue ÷ QAAUM; it includes the ~${P.nonMfRevPct}% of revenue from PMS, AIF, offshore and advisory). Revenue is therefore **average AUM × fee yield**, and both depend on the mix: equity funds earn ~${Q1.eqYield} bps excluding arbitrage, debt ~${Q1.debtYield} bps, liquid ~${Q1.liquidYield} bps and ETFs ~${Q1.etfYield} bps, with gold and silver ETFs "more or less comparable with the equity numbers" (Q1FY27 call, CFO). At Jun-2026 it managed ₹${P.totalAumTrn} trillion in all, of which mutual-fund QAAUM was ₹${n0(P.qaaumBn)} bn, ${P.qaaumShare}% of the industry and the fourth-largest AMC, through ${P.branches} branches (${P.locations} locations), ${n1(P.distributorsK)}k distributors (none above ${P.maxDistributorPct}% of assets) and ${n0(P.employees)} employees. Nippon Life Insurance of Japan owns 71.8%.` },
    { pair: [
      { type: 'hbar', title: 'QAAUM by asset class, Jun-2026', unit: '% of MF QAAUM', x: ['Equity-oriented', 'ETFs (index, gold, silver)', 'Liquid', 'Debt', 'Arbitrage and others'], series: [{ name: 'Nippon India MF', values: [P.eqMix, P.etfMix, P.liquidMix, P.debtMix, Math.round((100 - P.eqMix - P.etfMix - P.liquidMix - P.debtMix) * 10) / 10], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 deck p.14 (AMFI); MOSL 22-Jul-2026 p.1' },
      { type: 'hbar', title: 'Nippon\'s share of the industry, Jun-2026', unit: '% of industry', x: ['Unique investors', 'ETF QAAUM', 'B-30 cities AUM', 'SIP flows', 'Total QAAUM', 'Equity QAAUM'], series: [{ name: 'Share', values: [P.investorShare, P.etfShare, P.b30Share, P.sipShare, P.qaaumShare, P.eqShare], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 deck pp.10-11, 17; Q1FY27 call (SIP share)' },
    ] },
    { callout: `**Why the mix matters.** Only ${P.eqMix}% of Nippon's QAAUM is equity-oriented (industry ${P.eqMixIndustry}%), because ${P.etfMix}% sits in ETFs, where it holds ${P.etfShare}% of the industry and 45%+ of ETF folios and volumes (call). ETFs earn ~${Q1.etfYield} bps against ~${Q1.eqYield} bps for active equity, so Nippon earns less per rupee than HDFC AMC (~47 bps), but its ETF book brings in a huge retail base: ${P.uniqueInvestorsMn} mn unique investors, ${P.investorShare}% of all mutual-fund investors in India. Gold and silver ETFs are ~12% of MF QAAUM, a source of growth (and of volatility) that rivals do not have on this scale.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From Reliance\'s fund house to Nippon Life\'s, now the fastest-growing of the top ten',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(h => [h[0], h[1], h[2]]), source: 'AR FY26; Q1FY27 deck; Screener.in; Business Standard (16-Jan-2026); Whalesbook (24-Apr-2026)' } },
    { p: `**Effect on the numbers.** No bonus or split since listing; the share count rises slowly with ESOP allotments (${FY26.shares} cr at Mar-2026; diluted EPS ₹${FY26.epsDiluted} vs basic ₹${FY26.epsBasic} in FY26). FY26 EPS ₹${n1(A.eps[b])} on Screener's count, dividend ₹${FY26.dps}. The subsidiaries (AIF manager, Singapore, GIFT City) are small: consolidated revenue in Q1FY27 was ₹${Q1.revenue} cr against ₹${Q1.revenueStandalone} cr standalone. When DWS takes 40% of the AIF manager (approvals pending), a small minority interest will appear.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: `A ₹${P.industryQaaumTrn} lakh crore industry growing ~15% a year on SIPs, with fees under steady regulatory pressure`,
  blocks: [
    { p: `Industry quarterly average AUM was ₹${P.industryQaaumTrn} trillion in Q1FY27, up ${P.industryGrowth}% in a year; ${P.industryInvestorsMn} mn unique investors hold mutual funds and quarterly SIP inflows were ₹${n0(P.industrySipQBn)} bn (deck, AMFI). The top three (SBI, ICICI Prudential, HDFC) hold ~40% of QAAUM; Nippon is fourth and gaining. ETF net inflows were ₹291 bn in Q1FY27, lower than the previous quarter as gold and silver flows cooled (call).` },
    { exhibit: { type: 'table', title: 'QAAUM market share of the ten largest AMCs', head: S10.head, rows: S10.rows.map(r => [r[0], `${r[1]}%`, `${r[2]}%`, `${r[3]}%`]), source: 'Analyst-day deck, 31-Aug-2026, p.5 (AMFI)' } },
    { exhibit: { type: 'table', title: 'The 2026 rule changes (SEBI Mutual Funds Regulations, 2026)', head: ['Date', 'What changed', 'Source wording'], wide: [1, 2], rows: R.map(r => [X.shortDate(r.date), r.what, r.wording]), source: 'Business Today (17-Dec-2025); Business Standard (16-Jan-2026); Q1FY27 call (22-Jul-2026)' } },
    { callout: `**Competition.** Nippon gained 176 bps of share in three years (7.28% to 9.04%) while SBI, Aditya Birla Sun Life, UTI and Axis lost. ICICI Prudential AMC listed on ${X.shortDate(rv.listed)} (issue ₹${n0(rv.issue)}) and is now the most valuable listed AMC; HDFC AMC, UTI AMC, Aditya Birla Sun Life AMC and Canara Robeco AMC are also listed. SBI Funds and Kotak AMC are not.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the savings boom reach Nippon? Yes: it is taking share in every segment',
  blocks: [
    { exhibit: { type: 'table', title: 'Industry tailwind vs what Nippon captured (year to Jun-2026)', head: ['Measure', 'Industry', 'Nippon India MF', 'Verdict'], rows: [
      ['QAAUM growth', `+${P.industryGrowth}%`, `+${Math.round((SQ.at(-1).qaaumBn / SQ[0].qaaumBn - 1) * 100)}%`, `Ahead (share ${P.qaaumSharePrev}% → ${P.qaaumShare}%)`],
      ['Equity QAAUM share', '–', `${P.eqSharePrev}% → ${P.eqShare}%`, 'Gaining'],
      ['ETF QAAUM', '–', `₹${n0(P.etfQaaumBn)} bn (+40%)`, 'Ahead; share 21.35% (+159 bps)'],
      ['Unique investors', `${P.industryInvestorsMn} mn`, `${P.uniqueInvestorsMn} mn (+12.9%; ${P.investorShare}% share)`, 'Ahead'],
      ['SIP flows', `₹${n0(P.industrySipQBn)} bn in the quarter`, `SIP share ${P.sipShare}%; flows +17%`, 'In line to ahead'],
      ['B-30 cities', '–', `₹${n0(P.b30Bn)} bn (${P.b30Pct}% of AUM; ${P.b30Share}% share)`, 'Ahead'],
    ], source: 'Q1FY27 deck pp.10-18; analyst-day deck p.6; Q1FY27 call' } },
    { callout: '**Verdict: the tailwind reaches Nippon fully, and it is taking more than its share.** It gained share in retail, HNI, corporate and B-30 money over three years (analyst-day deck p.6). The caveat is mix: much of the gain is ETFs, including gold and silver, which earn half the fee of active equity and whose flows depend on bullion prices (our view).' },
  ],
};

module.exports = { business, history, industry, tailwind };

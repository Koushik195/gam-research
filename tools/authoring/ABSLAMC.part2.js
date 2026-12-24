// Aditya Birla Sun Life AMC report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./ABSLAMC.ctx');
const { C, A, b, n0, n1, Q1, FY26, SQ } = X;
const P = C.profile, R = C.regulation, rv = C.rivals.iciciPruAmc;
const S10 = require('../../data/raw/NAM-INDIA/research/company.json').shares10; // AMFI shares of the top ten (Nippon analyst-day deck, 31-Aug-2026)

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A fund manager paid a slice of the money it manages: India\'s sixth-largest mutual fund, losing share',
  blocks: [
    { p: `Aditya Birla Sun Life AMC is the investment manager of Aditya Birla Sun Life Mutual Fund. It is paid a fee on the assets in each scheme, charged daily inside the scheme's expense ratio; after distributor commissions and the scheme's other costs it keeps about ${Q1.yieldBps} bps (0.43%) of average mutual-fund AUM a year as revenue (our arithmetic with MOSL: consolidated revenue ÷ QAAUM; it includes the ~${P.pmsAifGrossPct}% of gross revenue from PMS and AIFs). Revenue is therefore **average AUM × fee yield**, and both depend on the mix: equity funds earn ~${P.eqYield} bps, debt ~${P.debtYield} bps, liquid ~${P.liquidYield} bps and ETFs ~${P.etfYield} bps (Q1FY27 call, CFO). In Q1FY27 its mutual-fund QAAUM was ₹${n0(P.qaaumBn)} bn (${P.qaaumShare}% of the industry including ETFs, sixth-largest), of which equity ₹${n0(P.eqQaaumBn)} bn (${P.eqMix}%). Total QAAUM including alternates was ₹${n0(P.totalQaaumBn)} bn, but ₹${n0(P.mandateBn)} bn of that is the ESIC and EPFO mandates, which earn "very marginal" revenue (call). It reaches investors through ${n0(P.mfds)}+ distributors, ${P.nds}+ national distributors, ${P.banks}+ banks and ${P.locations}+ locations (${P.b30LocPct}% in B-30 cities) with ${n0(P.employees)} employees. Aditya Birla Capital owns 44.9% and Sun Life of Canada 29.9%.` },
    { pair: [
      { type: 'hbar', title: 'MF QAAUM by asset class, Q1FY27', unit: '% of MF QAAUM', x: ['Equity (incl. SIF)', 'Debt (incl. ETFs)', 'Liquid', 'Other'], series: [{ name: 'ABSL MF', values: [P.eqMix, P.debtMix, P.liquidMix, Math.round((100 - P.eqMix - P.debtMix - P.liquidMix) * 10) / 10], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 deck pp.4, 11' },
      { type: 'hbar', title: 'Where assets come from, Q1FY27', unit: '% of overall asset sourcing (ex-ETF)', x: ['Direct', 'Mutual-fund distributors', 'National distributors', 'Banks'], series: [{ name: 'Share', values: [P.chDirect, P.chMfd, P.chNd, P.chBank], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 deck p.15; MOSL 21-Jul-2026 p.1' },
    ] },
    { callout: `**Two AUM numbers, one revenue engine.** The headline "₹${P.closingAumTrn} trillion closing AUM" and "₹${n0(P.totalQaaumBn)} bn QAAUM, +${P.totalQaaumGrowth}%" include the government provident-fund mandates (ESIC and, from Q4FY26, EPFO, ~₹${P.epfoTrn} trillion). Management says these earn very little and need a separate team; they matter as a door to private provident funds, not as profit. The revenue engine is the ₹${n0(P.qaaumBn)} bn mutual fund, which grew ${P.qaaumGrowth}% in the year to Jun-2026, and the ~₹${n0(P.pmsEquityCr)} cr listed-equity PMS and AIF credit funds management wants to scale.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a Birla-Capital Group JV to a listed Birla-Sun Life AMC; two promoter sales since 2021',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(h => [h[0], h[1], h[2]]), source: 'AR FY26; Q1FY27 deck and call; Business Standard (11-Oct-2021, 18-Mar-2024); Screener.in' } },
    { p: `**Effect on the numbers.** No bonus, split or new shares since listing; the count rises slowly with ESOP allotments (${FY26.shares} cr at Mar-2026; diluted EPS ₹${FY26.epsDiluted} vs basic ₹${FY26.epsBasic} in FY26). FY26 EPS ₹${n1(A.eps[b])} on Screener's count, dividend ₹${FY26.dps}. Both promoter sales (the 2021 IPO and the 2024 offer for sale) moved shares from the promoters to the market and raised no money for the company. The subsidiaries (offshore, Singapore, Dubai, GIFT City) are small.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'An ₹83 lakh crore industry growing ~15% a year on SIPs, with fees under steady regulatory pressure',
  blocks: [
    { p: `Industry quarterly average AUM was ₹${n0(P.industryQaaumBn)} bn in Q1FY27, up ${P.industryGrowth}% in a year; monthly SIP contributions were ₹${P.industrySipBn} bn in June 2026 (+17%); individual investors held ${P.industryIndividualPct}% of AUM and B-30 cities ${P.industryB30Pct}% (AMFI via deck pp.6-8; call). The top three (SBI, ICICI Prudential, HDFC) hold ~40% of QAAUM; Nippon is fourth and gaining; ABSL is sixth and losing.` },
    { exhibit: { type: 'table', title: 'QAAUM market share of the ten largest AMCs', head: S10.head, rows: S10.rows.map(r => [r[0] === 'Aditya Birla Sun Life' ? '**Aditya Birla Sun Life**' : r[0], `${r[1]}%`, `${r[2]}%`, `${r[3]}%`]), source: 'Nippon Life India AMC analyst-day deck, 31-Aug-2026, p.5 (AMFI)' } },
    { exhibit: { type: 'table', title: 'The 2026 rule changes (SEBI Mutual Funds Regulations, 2026)', head: ['Date', 'What changed', 'Source wording'], wide: [1, 2], rows: R.map(r => [X.shortDate(r.date), r.what, r.wording]), source: 'Business Today (17-Dec-2025); Business Standard (16-Jan-2026); ABSL Q1FY27 call (21-Jul-2026)' } },
    { callout: `**Competition.** ABSL lost 175 bps of share in three years (6.89% to 5.14%), the largest loss among the top ten after SBI; Nippon gained 176 bps. ICICI Prudential AMC listed on ${X.shortDate(rv.listed)} and is now the most valuable listed AMC; HDFC AMC, Nippon, UTI AMC and Canara Robeco AMC are also listed. SBI Funds and Kotak AMC are not.` },
  ],
};

const qShare = S10.rows.find(r => r[0] === 'Aditya Birla Sun Life');
const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the savings boom reach ABSL? Only partly: it grows, but at less than half the industry\'s pace',
  blocks: [
    { exhibit: { type: 'table', title: 'Industry tailwind vs what ABSL captured (year to Jun-2026)', head: ['Measure', 'Industry', 'ABSL MF', 'Verdict'], rows: [
      ['MF QAAUM growth', `+${P.industryGrowth}%`, `+${P.qaaumGrowth}%`, `Behind (share ${qShare[2]}% → ${qShare[3]}% in a quarter; ${qShare[1]}% in Jun-2023)`],
      ['Equity QAAUM', '–', `+${P.eqGrowth}% (₹${n0(P.eqQaaumBn)} bn); ${P.eqShareExEtf}% of industry equity (ex-ETF)`, 'No industry growth figure in the deck'],
      ['ETF QAAUM', '+29%', `+${P.etfGrowth}% (₹${P.etfBn} bn)`, 'Ahead, from a small base'],
      ['SIP', `₹${P.industrySipBn} bn a month (+17%)`, `₹${P.sipJunBn} bn in June; accounts ${P.sipAccountsMn} mn (${P.sipAccountsMar} mn in March)`, 'Behind; share slipped in Q1 (call)'],
      ['Individual AUM', `${P.industryIndividualPct}% of AUM`, `₹${n0(P.individualBn)} bn (${P.individualPct}% of MF AUM)`, 'Less retail than the industry'],
      ['B-30 cities', `${P.industryB30Pct}% of AUM`, `₹${n0(P.b30Bn)} bn (${P.b30Pct}%)`, 'In line'],
    ], source: 'Q1FY27 deck pp.4-13; Q1FY27 call; MOSL 21-Jul-2026; Nippon analyst-day deck p.5' } },
    { callout: '**Verdict: the tailwind reaches ABSL, but it captures less of it than its peers.** Its AUM grows with markets and SIPs, yet its share fell from 6.89% (Jun-2023) to 5.14% (Jun-2026), which we read as the cost of weaker flagship-fund performance in those years; management points to better recent performance, new bank empanelments (HDFC Bank, Kotak, Standard Chartered) and a "focus funds" push (call). Until the share loss stops, ABSL grows slower than the industry (our view).' },
  ],
};

module.exports = { business, history, industry, tailwind };

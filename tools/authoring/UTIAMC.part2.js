// UTI AMC report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./UTIAMC.ctx');
const { C, A, b, n0, n1, Q1, FY26, SQ } = X;
const P = C.profile;
const mixTot = Object.values(P.mixJun26).reduce((s, v) => s + v, 0), mixPct = k => Math.round(P.mixJun26[k] / mixTot * 1000) / 10;
const g = (a, z) => Math.round((a / z - 1) * 1000) / 10;
const lakh = cr => n1(cr / 1e5); // ₹ crore -> ₹ lakh crore

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A mutual-fund manager with a big pension arm: paid a small slice of the money it manages',
  blocks: [
    { p: `UTI Asset Management Company is the investment manager of UTI Mutual Fund. It is paid a fee on each scheme's assets, charged daily inside the scheme's expense ratio; after distributor commissions it kept ~${Q1.mfYieldBps} bps (0.31%) of average mutual-fund AUM as fees in Q1FY27 (our arithmetic: MF fees ₹${Q1.mfFees} cr × 4 ÷ QAAUM). The rate depends on the mix: equity and hybrid funds earn ~${P.yields['Equity and hybrid']} bps, debt ~${P.yields['Income (debt)']} bps, liquid and arbitrage ~${P.yields['Cash and arbitrage']} bps and ETFs and index funds ~${P.yields['ETFs and index']} bps (CFO, Q1FY27 call). At Jun-2026 MF QAAUM was ₹${n0(P.qaaumBn)} bn, ${P.share}% of the industry. Beyond the mutual fund, UTI manages much larger sums at very low fees: ₹${lakh(P.npsAumCr)} lakh crore of NPS pension money through **UTI Pension Fund** (100% owned; ${P.npsShare}% of NPS assets), ~₹${lakh(P.pmsAumCr)} lakh crore of portfolio-management mandates (mostly retirement-fund mandates, earning a fraction of a basis point: PMS fees were ₹${FY26.pms} cr in FY26), ₹${n0(P.intlAumCr)} cr (US$${P.intlAumUsdBn} bn) offshore through **UTI International** and ₹${n0(P.altAumCr)} cr in **UTI Alternatives** (AIFs). Group AUM was ~₹${lakh(P.groupAumCr)} lakh crore, but the fees that pay the bills come mainly from the mutual fund: ₹${n0(FY26.mfFees)} cr of ₹${n0(FY26.services)} cr of FY26 revenue. It reaches investors through ${P.ufc} financial centres, ~${n0(P.mfdApprox)} distributors and ${n0(P.employees)} employees (consolidated).` },
    { pair: [
      { type: 'hbar', title: 'QAAUM by asset class, Jun-2026', unit: '% of MF QAAUM', x: Object.keys(P.mixJun26), series: [{ name: 'UTI MF', values: Object.keys(P.mixJun26).map(mixPct), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 deck (QAAUM by asset class); GAM arithmetic' },
      { type: 'hbar', title: 'FY26 revenue by business', unit: 'Sale of services (₹ crore)', x: ['Mutual fund fees', 'UTI Pension Fund', 'UTI International', 'PMS', 'Alternatives'], series: [{ name: '₹ cr', values: [FY26.mfFees, FY26.pfl, FY26.intl, FY26.pms, FY26.alt], fmt: 'num' }], labels: 'all', source: 'Q4FY26 deck p.13 (before ₹19 cr of inter-company eliminations)' },
    ] },
    { callout: `**Why the mix matters.** ${mixPct('ETFs and index')}% of UTI's QAAUM sits in ETFs and index funds, much of it large passive mandates, which earn ~${P.yields['ETFs and index']} bps; active equity and hybrid (${n1(mixPct('Equity') + mixPct('Hybrid'))}% of QAAUM) earn ~${P.yields['Equity and hybrid']} bps and bring in roughly three-quarters of MF fees (our arithmetic). So the AUM headline overstates the fee base: what matters is whether active equity grows, and in the year to Jun-2026 it did not.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From the Unit Trust of India to a listed fund house with no promoter',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(h => [h[0], h[1], h[2]]), source: 'AR FY26; quarterly decks and calls; Screener.in; Business Standard (2022); Dealroom (4-Sep-2026)' } },
    { p: `**Effect on the numbers.** No bonus or split since listing; the share count rises slowly with ESOP allotments (${FY26.sharesCr} cr at Mar-2026; FY26 basic EPS ₹${FY26.epsBasic}, diluted ₹${FY26.epsDiluted}). All operating subsidiaries are 100% owned (UTI International, UTI Pension Fund, UTI Alternatives and its units). Minority interest in FY24-26 came only from consolidating two of UTI's own AIF schemes, in which outside investors held most of the units; that ended in Q3FY26, so Q1FY27 profit (₹${n1(Q1.pat)} cr) is all attributable to UTI. FY26 profit to owners was ₹${n1(FY26.owners)} cr after ₹${n1(FY26.nci)} cr of minority interest and ₹${n1(FY26.exceptional)} cr of exceptional items (pre-tax).` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: `A ₹${lakh(P.industryQaaumCr)} lakh crore industry growing ~15% a year; UTI growing at about half that`,
  blocks: [
    { p: `Industry QAAUM was ₹${lakh(P.industryQaaumCr)} lakh crore in Q1FY27, up ${P.industryGrowth}% in a year, with ~${P.industryFoliosCr} cr folios (Q1FY27 deck, AMFI). Growth comes from monthly SIPs and from equity markets; fees are capped by SEBI's expense-ratio rules, which since 1-Apr-2026 cap a base expense ratio (BER) excluding statutory levies, scrap the extra 5 bps for exit-load schemes and cut brokerage caps. UTI says it passed the change to distributors: "no impact on our margin number" (CFO, Q1FY27 call). The NPS is a separate, low-fee market regulated by PFRDA, where UTI Pension Fund is one of the largest managers. Listed peers: HDFC AMC, Nippon Life India AMC, ICICI Prudential AMC (listed Dec-2025), Aditya Birla Sun Life AMC and Canara Robeco AMC; SBI Funds and Kotak AMC are unlisted.` },
    { exhibit: { type: 'table', title: 'UTI against the industry, year to Jun-2026', head: ['Measure', 'Industry', 'UTI', 'Source'], rows: [
      ['MF QAAUM', `₹${lakh(P.industryQaaumCr)} lakh cr (+${P.industryGrowth}%)`, `₹${n0(P.qaaumBn)} bn (+${g(P.qaaumBn, P.qaaumPrevBn)}%)`, 'Q1FY27 deck'],
      ['QAAUM market share', '–', `${P.sharePrev.toFixed(2)}% → ${P.share}%`, 'Q1FY27 deck'],
      ['ETF and index market share', '–', `${P.etfIndexSharePrev}% → ${P.etfIndexShare}%`, 'Q1FY27 deck'],
      ['NPS AUM', '–', `₹${lakh(P.npsAumCr)} lakh cr (+${g(P.npsAumCr, P.npsAumPrevCr)}%); share ${P.npsSharePrev}% → ${P.npsShare}%`, 'Q1FY27 deck and call'],
    ], source: 'Q1FY27 deck pp.4-12; Q1FY27 call (23-Jul-2026)' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the savings boom reach UTI? Only partly: passive and cash funds grow, active equity does not',
  blocks: [
    { exhibit: { type: 'table', title: 'Industry tailwind vs what UTI captured (QAAUM, Jun-2025 to Jun-2026)', head: ['Asset class', 'Jun-25 (₹ bn)', 'Jun-26 (₹ bn)', 'Growth', 'Fee yield (bps)'], rows: Object.keys(P.mixJun26).map(k => [k, n0(P.mixJun25[k] / 100), n0(P.mixJun26[k] / 100), `${g(P.mixJun26[k], P.mixJun25[k]) >= 0 ? '+' : '−'}${Math.abs(g(P.mixJun26[k], P.mixJun25[k]))}%`, `~${k === 'Equity' || k === 'Hybrid' ? P.yields['Equity and hybrid'] : P.yields[k]}`]).concat([['**Total**', n0(P.qaaumPrevBn), n0(P.qaaumBn), `+${g(P.qaaumBn, P.qaaumPrevBn)}% (industry +${P.industryGrowth}%)`, `${Q1.mfYieldBps} (MF fees ÷ QAAUM)`]]), source: 'Q1FY27 deck (QAAUM by asset class); Q1FY27 call (yields); GAM arithmetic' } },
    { callout: `**Verdict: the tailwind reaches UTI's low-fee books, not its high-fee one.** QAAUM grew +${g(P.qaaumBn, P.qaaumPrevBn)}% against the industry's +${P.industryGrowth}%, and the growth was in ETFs, index and cash funds (8-12 bps). Active equity, which earns ~${P.yields['Equity and hybrid']} bps, was flat. SIP AUM grew ${P.sipAumGrowth}% to ₹${n0(P.sipAumCr)} cr. The NPS arm is the part that does ride the savings boom (+${g(P.npsAumCr, P.npsAumPrevCr)}% AUM). Management's Mission 2031 says flow share in equity must exceed stock share; until it does, UTI keeps losing share (our view).` },
  ],
};

module.exports = { business, history, industry, tailwind };

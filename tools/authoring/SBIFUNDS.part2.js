// SBI Funds Management report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./SBIFUNDS.ctx');
const { C, A, b, n0, n1, n2, P, FY26 } = X;
const R = C.regulation, L = C.listing;
const S10 = require('../../data/raw/NAM-INDIA/research/company.json').shares10; // AMFI shares of the top ten (Nippon analyst-day deck, 31-Aug-2026)
const sbi = S10.rows.find(r => r[0] === 'SBI'), icici = S10.rows.find(r => r[0] === 'ICICI Prudential');
const pctOf = v => Math.round(v / P.qaaumBn * 1000) / 10;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'India\'s largest mutual fund (₹12.6 lakh crore, 15% of the industry), paid ~0.36% a year, sold through SBI\'s 23,000 branches',
  blocks: [
    { p: `SBI Funds Management is the investment manager of SBI Mutual Fund, and also runs PMS and advisory mandates (₹${n0(P.pmsBn)} bn, mostly institutional, e.g. retirement funds), AIFs (₹${P.aifBn} bn), offshore funds (from Mauritius and GIFT City) and specialised investment funds. It is paid a fee on the assets in each scheme, charged daily inside the scheme's expense ratio; mutual-fund distributor commissions are paid from the scheme, so they never enter the company's revenue. Revenue is therefore **average AUM × fee yield**, and the yield depends on the mix: equity funds earn ~${P.yEq} bps, gold and silver ETFs ${P.yGold - 1}-${P.yGold} bps, arbitrage ~${P.yArb} bps, liquid ~${P.yLiquid} bps and plain index ETFs ~${P.yEtf} bps (call). In Q1FY27 its MF QAAUM was ₹${n0(P.qaaumBn)} bn (${P.qaaumShare}% of the industry, the largest): equity-oriented ₹${n0(P.eqBn)} bn (${pctOf(P.eqBn)}%), passives ₹${n0(P.passiveBn)} bn (${pctOf(P.passiveBn)}%; ${P.passiveShare}% of the industry's passives), fixed income ₹${n0(P.fiBn)} bn, liquid ₹${n0(P.liquidBn)} bn and SIFs ₹${P.sifBn} bn (deck p.26). In active funds it is second to ICICI Prudential (${P.activeShare}% share). It serves ${P.investorsMn} mn investors through ${n0(P.distributors)}+ distribution partners (${n0(P.ifas)}+ IFAs), SBI's ${n0(P.sbiBranches)} branches and ${P.offices} offices of its own, with ${n0(P.employees)} employees. SBI owns 55.46% and Amundi 32.56% after the July-2026 IPO.` },
    { pair: [
      { type: 'hbar', title: 'MF QAAUM by asset class, Q1FY27', unit: '₹ bn', x: ['Equity-oriented (incl. hybrid, arbitrage)', 'Passive (ETF, index)', 'Fixed income', 'Liquid', 'SIF'], series: [{ name: 'QAAUM', values: [P.eqBn, P.passiveBn, P.fiBn, P.liquidBn, P.sifBn], fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck pp.9-10, 26' },
      { type: 'hbar', title: 'Where AUM comes from: SBI 20% overall, 35% of active equity', unit: '% of MF AUM', x: ['SBI branches: all MF AUM', 'SBI branches: active equity', 'Direct: all MF AUM', 'Direct: equity'], series: [{ name: 'Share', values: [P.chSbiAll, P.chSbiEquity, P.chDirectAll, P.chDirectEquity], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 deck p.28; call (S. Jain, D.P. Singh)' },
    ] },
    { callout: `**Why its yield is the lowest of the large AMCs.** A third of its QAAUM is passive, much of it large index ETFs for institutions such as the EPFO at ~2 bps, and another ~22% is fixed income and liquid. So it earns ~36 bps on its AUM against ICICI Prudential's ~56 bps; its operating margin was ${P.opMarginBps} bps of AUM in Q1FY27, ${P.opMarginExPassiveBps} bps excluding passives (deck p.23). Mutual funds bring 90-92% of revenue; PMS, advisory and international ~8%, at low fees (call).` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'A 1992 SBI company, an SBI-Amundi joint venture since 2004, listed on 21-Jul-2026 through a ₹9,795 cr offer for sale',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(h => [h[0], h[1], h[2]]), source: 'AR FY26; RHP (Jul-2026); Chittorgarh; Business Today and Free Press Journal (Jul-2026)' } },
    { p: `**Effect on the numbers.** The 3-for-1 bonus (Dec-2025) quadrupled the share count to ${FY26.shares} cr with no new money; Screener's history is already bonus-adjusted (FY26 EPS ₹${n2(A.eps[b])}; the accounts show ₹${FY26.eps} basic). The special dividend took ₹3,562 cr out of the balance sheet, which lowered treasury income and lifted ROE. The IPO (listed ${X.shortDate(L.date)} at ₹${n0(L.issue)}) was 100% an offer for sale: ${n2(L.sbiShares)} cr shares from SBI (₹${n0(L.sbiCr)} cr) and ${n2(L.amundiShares)} cr from Amundi (₹${n0(L.amundiCr)} cr), none to the company; subscribed ${L.subscribed} times. It listed at ₹${L.listOpen} and closed the first day at ₹${L.listClose}; by ${X.ASOF_TXT} it was ₹${n2(X.price)}, ${X.pc((X.price / L.issue - 1) * 100)} on the issue price.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'An ₹83 lakh crore industry growing ~15% a year on SIPs, with fees under steady regulatory pressure',
  blocks: [
    { p: `Industry quarterly average AUM was ~₹${P.industryQaaumTrn} trillion in Q1FY27, up ~${P.industryGrowth}% in a year; monthly SIP inflows stayed above ₹${n0(P.industrySipBn * 100)} cr and ~${P.industryInvestorsMn} mn unique investors held mutual funds (deck p.6; call). The top three (SBI, ICICI Prudential, HDFC) hold ~40% of QAAUM. SBI is the largest but has lost share for three years: ${sbi[1]}% in Jun-2023 to ${sbi[3]}% in Jun-2026, while ICICI Prudential rose from ${icici[1]}% to ${icici[3]}%. The deck's own number is ${P.qaaumShare}%.` },
    { exhibit: { type: 'table', title: 'QAAUM market share of the ten largest AMCs', head: S10.head, rows: S10.rows.map(r => [r[0] === 'SBI' ? '**SBI**' : r[0], `${r[1]}%`, `${r[2]}%`, `${r[3]}%`]), source: 'Nippon Life India AMC analyst-day deck, 31-Aug-2026, p.5 (AMFI)' } },
    { exhibit: { type: 'table', title: 'The 2026 rule changes (SEBI Mutual Funds Regulations, 2026)', head: ['Date', 'What changed', 'Source wording'], wide: [1, 2], rows: R.map(r => [X.shortDate(r.date), r.what, r.wording]), source: 'Business Today (17-Dec-2025); Business Standard (16-Jan-2026); SBI Funds Management Q1FY27 call (7-Aug-2026)' } },
    { callout: `**Competition.** The listed peers are ICICI Prudential AMC, HDFC AMC, Nippon, UTI AMC, Aditya Birla Sun Life AMC and Canara Robeco AMC; Kotak and Axis AMC are unlisted. SBI's edge is distribution in smaller towns (B30 MAAUM share ${P.b30Share}%; ~${P.b30SipPct}% of its SIP contributions come from B30 locations) and scale in passives (${P.passiveShare}%) and the new SIF category (${P.sifShare}%). Its weakness is active equity performance: its equity and hybrid flow share is "around 11-12%" (call), below its 15% AUM share.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the savings boom reach SBI Funds? Partly: it grew slower than the industry in the year to Jun-2026',
  blocks: [
    { exhibit: { type: 'table', title: 'Industry tailwind vs what SBI Funds captured (year to Jun-2026)', head: ['Measure', 'Industry', 'SBI Funds MF', 'Verdict'], rows: [
      ['MF QAAUM growth', `~+${P.industryGrowth}%`, `+${P.qaaumGrowth}% (₹${n0(P.qaaumBn)} bn)`, `Behind (share ${sbi[1]}% Jun-23 → ${sbi[3]}% Jun-26)`],
      ['Active funds', '–', `+${P.activeGrowth}%; share ${P.activeShare}%`, 'Second to ICICI Prudential'],
      ['Equity-oriented', '–', `+${P.eqGrowth}% (₹${n0(P.eqBn)} bn)`, 'Growing; flow share ~11-12%'],
      ['Passive', '–', `+${P.passiveGrowth}% (₹${n0(P.passiveBn)} bn); share ${P.passiveShare}%`, 'Largest, but low yield'],
      ['Fixed income', '–', `+${P.fiGrowth}%`, 'Flat (institutional redemptions)'],
      ['SIP flows', `>₹${n0(P.industrySipBn * 100)} cr a month`, `~₹${P.sipMonthlyBn * 100} cr a month (₹${P.sipPrevBn * 100} cr a year earlier); ${P.liveSipMn} mn live SIPs`, '+14% in a year: in line'],
      ['Investors', `~${P.industryInvestorsMn} mn`, `${P.investorsMn} mn (${P.investorsPrevMn} mn a year earlier)`, '+12%; new investors mainly B30'],
    ], source: 'Q1FY27 deck pp.6-12, 26; call; Nippon analyst-day deck p.5' } },
    { callout: '**Verdict: the tailwind reaches SBI Funds, but less than its peers.** SIPs and investor numbers grow with the industry, and the SBI branch network keeps bringing first-time investors from smaller towns. But its QAAUM grew ~4 points slower than the industry over the year, because low-fee passive and debt money (where it is largest) grew slowly and its active-equity flow share is below its AUM share. Revenue grew faster than AUM (+15% in Q1FY27) because the mix moved to higher-fee funds (our view).' },
  ],
};

module.exports = { business, history, industry, tailwind };

// Bank of Baroda report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const fs = require('fs');
const path = require('path');
const X = require('./BANKBARODA.ctx');
const { C, SG, A, fin, n0, n1, pc, Q1, K, PS, ROOT, shortName } = X;
const LB = SG.loanBookQ1FY27, SA = Q1.standalone, q1 = K[2];

const business = {
  id: 'business', nav: 'What the bank does', kicker: 'The business', title: 'A government-controlled universal bank: 80% domestic, a fifth of loans abroad, and a small group of subsidiaries',
  blocks: [
    { p: `Bank of Baroda (founded 1908, nationalised 1969; Vijaya Bank and Dena Bank merged into it on 1-Apr-2019) is a universal bank controlled by the Government of India (63.97%). At Jun-2026 it had ₹${n0(SA.globalAdvances)} cr of gross advances and ₹${n0(SA.globalDeposits)} cr of deposits (standalone). About 81% of advances are domestic (₹${n0(SA.domesticAdvances)} cr) and 19% international (₹${n0(SA.intlAdvances)} cr, +23% YoY), booked through overseas branches and subsidiaries in East Africa and elsewhere.` },
    { p: `The domestic book is 37% corporate, 32% retail (home, auto, mortgages, personal, education and gold loans, including pool purchases, staff and other loans), 17% agriculture and 15% MSME (Q1FY27 deck p.13-14). Management is growing the "RAM" book (retail, agriculture, MSME: 63% of domestic credit) faster than corporate and in Q1FY27 deliberately cut low-yield corporate loans (−6.5% QoQ) to protect margins. NBFC exposure is ₹1.5 lakh crore (13% of domestic advances), 74% rated AAA.` },
    { pair: [
      { type: 'hbar', title: 'Where the growth is: Q1FY27 year-on-year', unit: 'Growth in gross advances by book, standalone (%)', x: LB.growthYoY.map(r => r[0]), series: [{ name: 'Growth', values: LB.growthYoY.map(r => r[1]), fmt: 'pct0' }], labels: 'all', source: LB.src },
      { type: 'hbar', title: 'Corporate is still the largest book', unit: 'Gross advances at Jun-2026 (₹ crore)', x: LB.booksCr.map(r => r[0]), series: [{ name: 'Advances', values: LB.booksCr.map(r => r[1]), fmt: 'num' }], labels: 'all', source: LB.src },
    ] },
    { exhibit: { type: 'table', title: 'Group structure (consolidated in our model)', head: ['Entity', 'Stake', 'Latest (Q1FY27)'], wide: [2], rows: C.subsidiaries.map(s => [s.name, s.stake != null ? `${s.stake}%` : '–', s.note]), source: 'Q1FY27 presentation p.40-43 (24-Jul-2026)' } },
    { callout: '**So what:** the subsidiaries are small next to the bank (their combined Q1FY27 profits were a few hundred crore against ₹5,528 cr of underlying bank profit) and no broker we found values them separately. Our consolidated model carries them at book through the group balance sheet; we do not add a sum-of-the-parts value.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: a three-way merger, a five-year clean-up, no equity issue since 2021, and a USD 600 mn legal settlement',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'Event', 'Effect on the numbers'], wide: [1, 2], rows: [
      ['1-Apr-2019', 'Vijaya Bank and Dena Bank amalgamated into Bank of Baroda', 'Shares issued to their holders; FY20 profit only ₹981 cr (consolidated) as merged books were cleaned'],
      ['FY21', `Equity capital ₹${n0(A.equity?.[A.labels.indexOf('FY20')] ?? 925)} cr → ₹1,036 cr (Screener)`, '≈56 cr new shares (+12%), before our since-Apr-2021 valuation window'],
      ['FY22-FY25', 'Clean-up pays off: provisions fall from ₹16,876 cr (FY21) to ₹10,280 cr (FY25) while advances grow 71%', 'Consolidated ROE 2% → 16%; gross NPA ~2.3% by FY25'],
      ['Apr-2021 to Jun-2026', 'No equity issue: paid-up capital unchanged at ₹1,036 cr (517.1 cr shares of ₹2)', 'Own P/B history needs no share-issue adjustment'],
      ['1-Jul-2026', 'USD 600 mn (₹5,680 cr) paid to settle the NMC group litigation (ADGM and UK courts), out of court, without admission of liability', 'Q1FY27 exceptional item; ₹4,250 cr after tax; ~₹8 a share of book'],
      ['24-Jul-2026', 'Management plans ₹8,500 cr of equity by Mar-2028; ECL transition ~₹9,500-10,000 cr net', 'Not in our base numbers; sensitivity rows in Valuation'],
    ], source: 'Analyst presentations Q4FY22, Q4FY24, Q4FY26, Q1FY27; Q1FY27 analyst-meet transcript (24-Jul-2026); Screener.in' } },
    { pair: [
      { type: 'line', title: 'Book value per share: ₹159 (FY21) to ₹321 (FY26)', unit: 'Book value per share, consolidated (₹)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'BVPS', ref: 'fin.bvps', fmt: 'n1' }], labels: 'ends', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Shares: unchanged since FY21', unit: 'Shares (crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Shares', ref: 'fin.sharesOut', fmt: 'num' }], labels: 'all', min: 200, source: 'Screener.in; GAM estimates' },
    ] },
  ],
};

// PSU-bank comparison from each member's screener.json (FY26, consolidated where Screener has it)
const fy26 = sym => { try { const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')), pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026'), k = pl.periods.indexOf('Mar 2025');
  const bs = S.tables['balance-sheet'], jb = bs.periods.indexOf('Mar 2026'), kb = bs.periods.indexOf('Mar 2025'); if (j < 0 || jb < 0) return null;
  const nw = i => bs.rows['Equity Capital'][i] + bs.rows.Reserves[i], np = pl.rows['Net Profit'][j];
  return [shortName(sym), n0(pl.rows.Revenue[j]), pc((pl.rows.Revenue[j] / pl.rows.Revenue[k] - 1) * 100), n0(np), n1(np / ((nw(jb) + nw(kb)) / 2) * 100) + '%', n1(PS.bank(sym).pbNow) + 'x']; } catch (e) { return null; } };
const saList = PS.MEMBERS.filter(PS.have).filter(s => PS.bank(s).basis === 'standalone').map(shortName).join(', ') || 'none';
const psuRows = ['BANKBARODA', ...PS.MEMBERS.filter(s => s !== 'BANKBARODA')].filter(PS.have).map(fy26).filter(Boolean);
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'The PSU banks: clean books, 15%+ ROEs in FY24-FY25, margins now under pressure',
  blocks: [
    { p: 'India\'s public-sector banks spent FY16-FY21 recognising and provisioning bad corporate loans, with government recapitalisation and mergers (Bank of Baroda absorbed Vijaya and Dena; others merged in 2020). By FY24-FY26 the larger ones earned 1% ROAs and mid-teens ROEs on clean books. In FY26 the RBI\'s rate cuts repriced floating-rate (repo-linked) loans faster than deposits, so margins compressed across the sector; competition for deposits pushed banks toward bulk and certificate-of-deposit funding. The next shift is the move to expected-credit-loss provisioning, which every bank must fund from capital.' },
    { exhibit: { type: 'table', title: `PSU banks, FY26 (Screener; consolidated except standalone for ${saList})`, head: ['Bank', 'Interest earned (₹ cr)', 'Growth', 'Net profit (₹ cr)', 'ROE', 'P/B 30-Sep-26'], rows: psuRows, source: 'Screener.in FY26 statements; NSE close 30-Sep-2026 ÷ last published book; GAM Research. ROE = net profit ÷ average net worth.' } },
    { callout: '**So what:** Bank of Baroda is among the largest PSU banks by interest earned (table) and earns a sector-typical ROE, yet it trades below most of the set on P/B after the settlement quarter. The sector\'s common risks (margin squeeze, ECL, wage and pension costs, government-directed lending) apply to all; the NMC settlement was specific to BoB and is now closed.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the sector tailwind reach Bank of Baroda? Volume yes, margins no',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches BoB?', 'Evidence'], wide: [2], rows: [
      ['Credit growth of 12-14% a year', 'Yes, faster', `Global advances +${SA.advYoY}% YoY in Q1FY27 (guidance 12-14%)`],
      ['Retail, MSME and gold loans', 'Yes', `Retail +${SA.retailYoY}%, gold +${SA.goldYoY}% (agri gold), MSME +20%, auto +25%`],
      ['Falling deposit costs after the rate cuts', 'Partly', `Cost of deposits 5.05% → ${q1.costOfDeposits}% in a year, but yield on advances fell faster (8.09% → ${q1.yieldOnAdvances}%)`],
      ['Benign credit cycle', 'Yes', `Slippage ${q1.slippage}%, credit cost ${q1.creditCost}% (Q1FY27); SMA-1/2 7bp of standard advances`],
      ['Fee pools (cards, wealth, insurance)', 'Not yet', `Fees −20% YoY in Q1FY27 as charges were waived to win loans`],
      ['Sovereign ownership in a deposit war', 'Yes', 'Government ownership keeps deposits sticky; domestic ratings AAA (CRISIL, ICRA, CARE, India Ratings: Q1FY27 deck p.4)'],
    ], source: 'Q1FY27 presentation p.6-8, 13, 20-23; Q1FY27 analyst-meet transcript' } },
  ],
};

module.exports = { business, history, industry, tailwind };

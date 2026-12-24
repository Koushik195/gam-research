// HDFC Bank report, part 2: what the bank does, history and corporate actions, industry, tailwind test.
const X = require('./HDFCBANK.ctx');
const { C, SG, A, fin, n0, n1, pc, Q1, AK, SUB, MU } = X;
const MIX = SG.aumMix, mixLast = i => Object.entries(MIX.rows).map(([k, v]) => [k, v[i]]);

const business = {
  id: 'business', nav: 'What the bank does', kicker: 'The business', title: 'India\'s largest private bank and a financial conglomerate: mortgages, retail, SME and corporate loans, plus insurance, asset management and broking',
  blocks: [
    { p: `HDFC Bank (incorporated 1994, listed 1995; no promoter since HDFC Ltd merged into it on 1-Jul-2023) had ₹${n0(Q1.netAdvances)} cr of net advances and ₹${n0(Q1.deposits)} cr of deposits at Jun-2026 (standalone), and total assets of ₹${n0(Q1.totalAssets)} cr. The loan book is about half retail (mortgages 29% of assets under management, other retail 23%), a fifth small and mid-market business (21%) and a quarter corporate and wholesale (27%) (Q1FY27 deck). It earns about two-thirds of its operating income from net interest and a third from fees, foreign exchange, treasury and other income.` },
    { pair: [
      { type: 'hbar', title: 'Loan mix at Jun-2026', unit: 'Share of assets under management (%)', x: mixLast(5).map(r => r[0]), series: [{ name: 'Share', values: mixLast(5).map(r => r[1]), fmt: 'pct0' }], labels: 'all', source: MIX.src },
      { type: 'hbar', title: 'Profit before tax by segment, FY26', unit: '₹ crore (standalone, segment reporting)', x: SG.segmentPbtFY26.rows.map(r => r[0]), series: [{ name: 'PBT', values: SG.segmentPbtFY26.rows.map(r => r[1]), fmt: 'num' }], labels: 'all', source: SG.segmentPbtFY26.src },
    ] },
    { exhibit: { type: 'table', title: 'Group structure: the subsidiaries we value separately (Jun-2026)', head: ['Entity', 'Bank\'s stake', 'Listed?', 'Q1FY27 profit (₹ cr)', 'Book value per share (₹)'], rows: SUB.rows.map(r => [r.name, `${r.stake}%`, r.sym ? `Yes (${r.sym})` : 'No', n0(r.patQ), n1(r.bvps)]), source: 'Q1FY27 presentation p.21-26' } },
    { callout: '**So what:** HDFC Bank is two things. The bank (about 87% of our value) is a deposit-funded lender with the lowest credit losses among large Indian banks. The rest is a stake portfolio: half of HDFC Life (16.3% of individual life premium) and of HDFC AMC (11.2% of mutual-fund AUM), three-quarters of a large NBFC, and the general-insurance and broking arms. The street, and we, value the two separately.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: the 2023 merger changed the bank; a bonus issue, an IPO and a chairman\'s resignation followed',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'Event', 'Effect on the numbers'], wide: [1, 2], rows: [
      ['1-Jul-2023', 'HDFC Ltd (with HDFC Investments, HDFC Holdings) merges into HDFC Bank; HDFC Ltd holders receive new bank shares under the scheme', `Equity ₹2.80 → ₹4.40 lakh cr, advances ₹16.0 → ₹24.8 lakh cr (FY23 → FY24); shares ${C.merger.sharesMar23Cr} → ${C.merger.sharesMar24Cr} cr; HDFC Life, HDFC AMC and HDFC ERGO become subsidiaries; borrowings jump to 18-21% of liabilities`],
      ['2-Jul-2025', 'HDB Financial Services lists; the bank sells ₹10,000 cr in the offer for sale at ₹740 (13.5 cr shares)', 'Gain ₹9,128 cr in Q1FY26 other income (₹9,179 cr for FY26); stake 74.12%'],
      ['Q1FY26', '₹9,000 cr floating provision and ₹1,700 cr contingent provision; ₹1,144 cr tax write-back', 'FY26 provisions doubled; FY26 reported growth is not like-for-like'],
      ['28-Aug-2025', '1:1 bonus issue (767.7 cr shares)', 'Share count ~1,540 cr; all per-share figures in this report are bonus-adjusted'],
      ['18-Mar-2026', 'Part-time Chairman Atanu Chakraborty resigns; Keki Mistry interim Chairman (RBI-approved); external law-firm review', 'Stock fell; findings (26-Jun-2026): concerns "not substantiated by the record reviewed and witness interviews"'],
      ['16-Jun-2026', 'Bank subscribes ₹1,000 cr of HDFC Life shares (preferential)', 'Stake 50.54%'],
      ['Jul-2026', 'Rajiv Kumar welcomed as part-time Chairman on the Q1 call; MD & CEO reappointment under Board review', 'Leadership overhang partly eased'],
    ], source: 'AR FY26 (p.14, 238-239); Q1FY27 results notes 6, 8, 12-14; Q1FY27 call; Q4FY26 call' } },
    { pair: [
      { type: 'line', title: 'Book value per share compounding at ~14% a year', unit: 'Book value per share, standalone (₹, bonus-adjusted)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'BVPS', ref: 'fin.bvps', fmt: 'n1' }], labels: 'ends', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Shares outstanding: the merger step in FY24, the bonus in FY26', unit: 'Shares (crore; FY26 onward after the 1:1 bonus)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Shares', ref: 'fin.sharesOut', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**Per-share history is merger-neutral in our valuation.** The merger issued new shares at market for HDFC Ltd\'s book; the swap was struck close to book parity, so book per share barely moved (Jun-2023 ₹262.7 → Sep-2023 ₹265.9, bonus-adjusted). For P/B history we restate pre-merger book to the merged bank\'s basis (factor ' + MU.k.toFixed(4) + '); it changes the median by less than 0.01x (valuation chapter).' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian banking in FY26: credit growth back to ~12%, deposits the constraint, margins squeezed by rate cuts',
  blocks: [
    { p: 'System credit grew about 11-12% in FY26 (HDFC Bank\'s estimate on the Q4 call: consensus had been ~10.5%), after a slower FY25. The RBI cut the repo rate by a cumulative 125bp between Feb-2025 and Dec-2025 (AR FY26); loans linked to external benchmarks repriced immediately, deposits only as they matured, so margins fell across the sector in FY26 and are only now stabilising. Deposits, not capital, have been the constraint on growth: savers moved from current and savings accounts to term deposits, pushing CASA ratios down at almost every large bank.' },
    { exhibit: { type: 'table', title: 'HDFC Bank vs the system, FY26', head: ['Metric', 'System', 'HDFC Bank (standalone)', 'Read-across'], wide: [3], rows: [
      ['Advances growth', '~11-12%', `${pc((AK[5].advancesSa / AK[4].advancesSa - 1) * 100)}`, 'Slightly faster, after 5.4% in FY25 (AR FY26)'],
      ['Deposit growth', 'below credit', `${pc((AK[5].deposits / AK[4].deposits - 1) * 100)}`, 'Faster: market-share gains'],
      ['CASA ratio', '–', '34% (Mar-26), 32% (Jun-26)', 'Below its own 38% at the merger'],
      ['Gross NPA', '–', '1.15%', 'Among the lowest of large banks'],
      ['ROA', '–', '1.9%', 'Stable through the margin squeeze, helped by costs'],
    ], source: 'Q4FY26 call (24-Apr-2026); AR FY26 p.14, 238-239; Q4FY26 presentation. System figures as stated by the bank; "–" = not sourced' } },
    { callout: '**So what:** the industry problem of FY25-26 (deposits growing slower than loans, margins compressed by rate cuts) hit HDFC Bank harder than peers because the merger left it with a loan-to-deposit ratio near 100% (PL\'s series starts at 99.8%) and expensive borrowings to replace. That is why it de-rated more than ICICI, Kotak or Axis. The same arithmetic now works in its favour as the borrowings run off.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the sector tailwind reach HDFC Bank? Credit and deposits yes; margins later',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches HDFC Bank?', 'Evidence'], wide: [2], rows: [
      ['Credit growth of 11-14% a year', 'Yes', `Gross advances +${Q1.grossAdvYoY}% YoY in Q1FY27; corporate +${Q1.corporateYoY}%, SME/business banking +${Q1.msmeBbYoY}%`],
      ['Household savings moving to financial assets', 'Yes, through subsidiaries too', 'HDFC AMC (11.2% MF market share), HDFC Life (16.3% individual WRP share), HDFC Securities'],
      ['Falling funding costs after the 2025 rate cuts', 'Yes, with a lag', 'Cost of funds ~4.4% in Q1FY27, down 40-50bp YoY (ICICI Direct call summary); >7% borrowings roll off'],
      ['Benign credit cycle', 'Yes', 'GNPA 1.17%; credit cost ~40bp gross, 29bp net of recoveries'],
      ['Retail lending recovery', 'Slowly', 'Retail mix 52% vs the ~60% management wants; card book +2-3% only'],
    ], source: 'Q1FY27 presentation p.2, 14, 19, 23-24; ICICI Direct (19-Jul-2026)' } },
  ],
};

module.exports = { business, history, industry, tailwind };

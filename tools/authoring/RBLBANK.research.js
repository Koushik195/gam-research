// RBL Bank report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, loan book, spread and NIM, asset quality, deposits and funding, capital and ENBD, ROA tree, moat, Q1FY27 and
// guidance, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary, statement notes).
// Shared inputs in RBLBANK.ctx.js. Forecast and valuation figures are live tokens that follow assumptions.json.
const X = require('./RBLBANK.ctx');
const { F, V, SG, n0, n1, pc, price, pbMult, bvSep28, PB23, PB21raw, fwdPb, fwdPbNow, trailPbNow, rating, ST, Q1, mv, roeTw27, bvps26, mv23, tpMed, EN, sharesNow, PBpost } = X;
const P2 = require('./RBLBANK.part2'), P3 = require('./RBLBANK.part3'), P4 = require('./RBLBANK.part4'), P5 = require('./RBLBANK.part5'), P6 = require('./RBLBANK.part6');

const cover = {
  headline: 'Emirates NBD fixed RBL\'s capital and funding, not its returns: ROE stays ~6-7% to FY29E, and at 1.3x forward book the stock already prices the rescue',
  lead: `RBL Bank is a ₹1.16 lakh crore mid-size private bank: 45% wholesale loans, 31% secured retail and 24% unsecured retail (credit cards, personal loans, microfinance), funded by ₹1.25 lakh crore of deposits with a 29% CASA ratio. On 18-Jun-2026 Emirates NBD paid ₹26,016 cr for 92.9 cr new shares at ₹280 and now owns 60% (open offer: nil tendered at ₹282.38 with the stock far above it). Capital adequacy went to 33.3%, the ratings to AAA. The street values it on **price to adjusted book (0.9-1.4x FY28E; targets ₹290-430, median ₹${n0(tpMed)})**. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E on 2.5x as many shares and ROE of only ~6-7%. Applying **${pbMult}x to Sep-28E book of ₹${n0(bvSep28)}** (its own ${n1(PB23.med * 100) / 100}x median forward P/B since Apr-2023, neutral to the ENBD issue, × the bank set's ${pc(mv23)} move) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The returns-based cross-checks are far lower (justified P/B ₹${n0(mv('jpb').value)}, residual income ₹${n0(mv('ri').value)}). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A rescue at a fair price, not a growth story', p: `ENBD bought 60% at ₹280, ~1.03x Mar-26 book of ₹${n0(bvps26)}, so book per share barely moved (₹${n0(Q1.bvps)} at Jun-26) while the share count went from 61.8 cr to ${n1(sharesNow)} cr. The money earns what it saves on deposits and borrowings (~6-7% pre-tax) until it is lent out: FY27E ROE is ~${n1(roeTw27)}% on time-weighted equity, and ~6.5% even in FY28-29E, against a 13.4% cost of equity.` },
    { h: 'The parent can fix funding, which was the real weakness', p: 'AAA ratings (CRISIL, ICRA, CARE in Jun-Jul 2026), a 60% owner with 1,425 branches in 13 countries, and a plan to win NRI and FCNR deposits in the Gulf corridor address RBL\'s oldest problem: deposits that cost ~6% with a CASA ratio of 25-29%. About ₹10,000 cr of 7.25% money was retired in Q1 and as much again is to follow; management expects NIM to rise 30-40bp in Q2FY27.' },
    { h: 'Credit cards still drive the losses', p: `Cards and personal loans (~₹19,000 cr by our arithmetic: unsecured retail less microfinance, ~17% of advances) took ₹575 cr of the ₹597 cr Q1 loan provisions, a credit cost of ~11-12% on that book; gross additions to card NPAs rose again in Q1. Management expects a "very sharp reduction" from Q3FY27; analysts on the call noted that card slippages rose again in Q1 even so. Microfinance (₹8,400 cr gross) has improved, and management says 95-96% of its provisioning is covered by the CGFMU guarantee. GNPA 1.30% / NNPA 0.37% look clean only because cards are written off fast.` },
    { h: 'The multiple already moved', p: `At ₹${n0(price)} the stock trades at ${n1(fwdPbNow)}x our FY28E book and ${n1(trailPbNow)}x Jun-26 book, up from 0.6-0.9x before the deal (forward median ${n1(PB21raw.med * 100) / 100}x since 2021 on the unadjusted series) and close to its post-announcement high of ${n1(PBpost.max * 100) / 100}x. Our rule-based ${pbMult}x already includes the mid-bank re-rating of ${pc(mv23)}; the stock needs ROE well into double digits to justify more, which management itself puts 3-4 years away.` },
  ],
  keyRows: [['Advances (₹ cr)', 'aum', 'num'], ['Advances growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NII ÷ avg advances', 'nim', 'pct'], ['Credit cost', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the first full quarter with the ENBD equity; management guided a 30-40bp NIM step-up and lower card credit costs only from Q3.',
    'Card slippages in Q3FY27: management\'s "very sharp reduction" (card credit cost toward a "5% handle") is the single biggest earnings swing.',
    'Approval of the amalgamation of ENBD\'s three India branches into RBL (more shares to ENBD at ₹280; size not disclosed).',
    'First FCNR / NRI deposit flows from the Gulf corridor and any change in the dividend policy under the new parent.',
    'Expected-credit-loss (ECL) provisioning for banks from FY28 (RBI); the bank says it will follow the RBI timetable, not ENBD\'s IFRS.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const QQ = SG.quarterly;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Advances: stalled in FY20-FY22, ~20% a year since', unit: 'Net advances at March (₹ \'000 crore); FY27-29E GAM', x: 'fin.labels', from: 'FY16', to: 'FY29E', series: [{ name: 'Advances', ref: 'fin.aum', scale: 0.001, fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p37; GAM estimates' },
      { type: 'stacked', title: 'Wholesale is now the growth engine; unsecured retail stands still', unit: 'Net advances by book (₹ \'000 crore), quarter-end', x: QQ.map(q => q.q), series: [
        { name: 'Wholesale', values: QQ.map(q => Math.round(q.wholesale / 100) / 10), fmt: 'n1' },
        { name: 'Secured retail', values: QQ.map(q => Math.round(q.securedRetail / 100) / 10), fmt: 'n1' },
        { name: 'Unsecured retail', values: QQ.map(q => Math.round(q.unsecuredRetail / 100) / 10), fmt: 'n1' },
      ], minLabel: 15, source: 'Q1FY27 presentation p11' },
    ] },
    { pair: [
      { type: 'column', title: 'Credit cost: Covid, then cards and microfinance', unit: 'Provisions ÷ average advances (%); FY22-23 standalone; FY24 not captured; FY27-29E GAM', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', min: 0, max: 5.5, source: 'Company, Screener.in; GAM estimates' },
      { type: 'line', title: 'Equity in place of deposits lifts the spread from FY27E', unit: 'Interest earned ÷ avg advances, interest expended ÷ avg funding, NII ÷ avg advances (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Yield (all interest ÷ advances)', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }, { name: 'NII ÷ advances', ref: 'fin.nim', fmt: 'pct' }], labels: 'ends', min: 4, max: 17, source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Book per share: the ₹280 issue barely moved it', unit: 'Book value per share at March (₹)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'BVPS', ref: 'fin.bvps', fmt: 'num' }], labels: 'all', highlight: 'FY27E', source: 'Screener.in; GAM estimates' },
      { type: 'line', title: 'ROE single-digit since FY20, and stays there', unit: 'ROE and ROA on total assets (%)', x: 'fin.labels', from: 'FY16', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }, { name: 'ROA', ref: 'fin.roa', fmt: 'pct' }], labels: 'ends', min: -2, max: 14, source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: from ~0.4x in 2022 to ${n1(fwdPbNow)}x`, unit: `Price ÷ next full-year book (x), neutral to the ENBD issue before 18-Jun-2026; orange line = our ${pbMult}x`, x: fwdPb.filter(x => x[0] >= '2018-04-01').map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPb.filter(x => x[0] >= '2018-04-01').map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, min: 0, lines: [{ v: Math.round(PB23.med * 100) / 100, text: `Median since Apr-2023: ${n1(PB23.med * 100) / 100}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book per share; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Apr-Jul 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker.replace(/ \(.*\)$/, '')), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes (27-Apr to 20-Jul 2026), GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.spread, P3.quality, P3.funding, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

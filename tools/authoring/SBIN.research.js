// State Bank of India report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in SBIN.ctx.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./SBIN.ctx');
const { F, V, fin, n0, n1, n2, pc, pc1, price, SB, bankMult, CORE21, SET, rating, ST, K, Q1, tpMed, tpLo, tpHi, fwdCoreNow, fwdTotalNow, trailPbNow, mv, own, subsNowPs, HOLD, AK } = X;
const P2 = require('./SBIN.part2'), P3 = require('./SBIN.part3'), P4 = require('./SBIN.part4'), P5 = require('./SBIN.part5'), P6 = require('./SBIN.part6');

const cover = {
  headline: 'India\'s biggest bank, in its best shape in two decades, and priced about right: HOLD',
  lead: `State Bank of India holds about a quarter of India's deposits and loans: ₹60 lakh crore of deposits and ₹50 lakh crore of advances at Jun-2026, with gross NPA at a two-decade low of 1.47% and CET1 capital of 12.9%. It also owns 55% of SBI Life, 69% of SBI Card and 55% of the newly listed SBI Funds Management. The street values it as a sum of the parts, the bank at **1.4-1.5x adjusted book** plus subsidiaries, with targets of ₹${n0(tpLo)}-${n0(tpHi)} (median ₹${n0(tpMed)}, all set in August when the stock was ~₹1,050-1,100). We follow the same method but derive the bank multiple from SBI's own history: after taking out its listed subsidiaries, the core bank has traded at a median **${n2(CORE21.med)}x forward book** since Apr-2021, and the PSU-bank set sits ${pc1(SET.move)} against its medians, so we apply **${n2(bankMult.base)}x to Sep-28E standalone book** (₹${n0(SB.bv28)}) and add the three listed subsidiaries less ${HOLD}%: **{{dcf.tp|inr}} ({{dcf.upside|chg}}), HOLD.** Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The balance sheet is the cleanest in a generation', p: `Gross NPA fell from 3.97% (FY22) to 1.47% (Q1FY27), net NPA to 0.38%, provision cover 74% (92% with written-off loans). Slippage ran at 0.57% of loans in Q1FY27; CET1 rose to 12.9% after the ₹25,000 cr QIP (Jul-2025) and the SBI MF stake sale. Little is left to clean up, and nothing needs fixing.` },
    { h: 'But the earnings tailwinds are spent', p: `Domestic NIM is ~3.0% (3.58% in FY23); deposits grow 10-11% against loans 14-15%, so the loan-deposit ratio (83%) rises and funding gets dearer; treasury gains fell 32% in Q1FY27. We forecast EPS of ₹{{F.eps.0|n0}} / {{F.eps.1|n0}} / {{F.eps.2|n0}} (FY27E includes ~₹7,000 cr pre-tax from the SBI MF sale) and ROE drifting from ~16% to ~15%.` },
    { h: 'The subsidiaries are real value, about a fifth of the price', p: `At 30-Sep prices SBI's share of SBI Life, SBI Card and SBI MF was worth ₹${n0(subsNowPs)} a share (${pc((subsNowPs / price) * 100).replace('+', '')} of the price) before any holding discount. At our targets for SBI Life (₹1,540) and SBI Card (₹810) and SBI MF at market, less ${HOLD}%, they add ₹${n0(SB.subsNetPs)} a share to the bank's ₹${n0(SB.bankPs)}.` },
    { h: 'The street underwrites a re-rating; we do not', p: `Brokers put the core bank at 1.4-1.5x book. SBI's core bank traded above 1.3x forward book in only ${X.fwdCore.filter(x => x[0] >= '2021-04-01' && x[1] > 1.3).length} of ${CORE21.n} weeks since Apr-2021 (Feb-Mar 2026, peak ${n2(CORE21.max)}x); the median is ${n2(CORE21.med)}x. The stock is now ${n2(fwdCoreNow)}x on the same basis, ${n2(trailPbNow)}x FY26 (Mar-2026) standalone book. Without a re-rating, the upside is the book growth itself.` },
  ],
  keyRows: [['Advances (₹ cr)', 'aum', 'num'], ['Advances growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['Other income (₹ cr)', 'otherIncome', 'num'], ['Credit cost', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the SBI MF sale gain, domestic NIM vs the ~3% guide, deposit growth vs loans, and the first ECL guidance.',
    'Expected-credit-loss (ECL) provisioning: management expects no material hit; the number is not yet public.',
    'SBI General Insurance listing: management calls it the next candidate after SBI MF, with no timeline (MOSL, ICICI Direct, Aug-2026).',
    'Rate cuts or a slower deposit market: each squeezes a bank with 39% CASA and a large floating-rate loan book.',
    'Government decisions: dividends, directed lending, or any further dilution (the stake is 55.5%).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const q = K.map(k => k.q), SG = X.SG, SQ = SG.quarterly || [];
const withTp = ST.filter(s => s.tp);
const coreSer = X.fwdCore.filter(x => x[0] >= '2021-04-01');
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Advances +78% in four years; we model 13-15% a year', unit: 'Standalone net advances at March (₹ lakh crore)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Advances', ref: 'fin.aum', scale: 0.00001, fmt: 'n1' }], labels: 'all', source: 'SBI results via BOBCAPS / PL Capital; GAM estimates FY27-29E' },
      { type: 'column', title: 'Gross NPA: 3.97% to 1.49% in four years', unit: 'Gross and net NPA at March, standalone (%)', x: AK.map(a => a.fy), series: [{ name: 'Gross NPA', values: AK.map(a => a.gnpa), fmt: 'n2' }, { name: 'Net NPA', values: AK.map(a => a.nnpa), fmt: 'n2' }], labels: 'all', source: 'SBI results via BOBCAPS, PL Capital, JM Financial' },
    ] },
    { pair: [
      { type: 'line', title: 'Domestic NIM: down from 3.58% (FY23) to ~3%', unit: 'Domestic net interest margin, company (%)', x: AK.filter(a => a.nim).map(a => a.fy), series: [{ name: 'Domestic NIM', values: AK.filter(a => a.nim).map(a => a.nim), fmt: 'n2' }], labels: 'all', min: 2.5, max: 3.8, source: 'SBI results via PL Capital, press reports' },
      { type: 'line', title: 'Loans outgrow deposits: the loan-deposit gap is the constraint', unit: 'Standalone, ₹ lakh crore (MOSL quarterly table)', x: SQ.map(s => s.q), series: [{ name: 'Deposits', values: SQ.map(s => s.depositsLakhCr), fmt: 'n1' }, { name: 'Loans', values: SQ.map(s => s.loansLakhCr), fmt: 'n1' }], labels: 'ends', min: 35, max: 65, source: 'Motilal Oswal Q1FY27 result update (8-Aug-2026)' },
    ] },
    { pair: [
      { type: 'line', title: 'ROE ~16-17% on our basis; ROA ~1.1%', unit: 'ROE and ROA, standalone (%); FY27-29E GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }, { name: 'ROA', ref: 'fin.roa', fmt: 'pct' }], labels: 'ends', min: 0, max: 20, lines: [{ v: V.ke, text: `Cost of equity ${n1(V.ke)}%`, color: '#b4232a' }], source: 'Screener.in; GAM estimates' },
      { type: 'hbar', title: 'PSU banks sit near their 2021-26 P/B medians; large private banks below', unit: 'Trailing P/B on 30-Sep-2026 vs own median since Apr-2021 (%)', x: [own, ...SET.rows, ...X.LARGE.rows].map(r => X.shortName(r.sym)), series: [{ name: 'Move', values: [own, ...SET.rows, ...X.LARGE.rows].map(r => Math.round(r.moveTrail * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'SBI', source: 'Screener.in book value and prices; NSE close 30-Sep-2026; GAM Research (SBIN.psuset.js)' },
    ] },
    { pair: [
      { type: 'line', title: `Core-bank forward P/B: median ${n2(CORE21.med)}x since 2021; now ${n2(fwdCoreNow)}x`, unit: `(Price − 80% of listed subsidiaries) ÷ next-but-one March book (x); orange = our ${n2(bankMult.base)}x`, x: coreSer.map(x => x[0]), series: [{ name: 'Core forward P/B', values: coreSer.map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: bankMult.base, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; SBI Life, SBI Card, HDFC AMC (SBI MF proxy) prices; book FY22-FY26, GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Aug-2026 notes)', unit: `₹ per share; CMP ₹${n1(price)}`, x: [...withTp.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes as cited in the street table, GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.loans, P3.spread, P3.quality, P4.capital, P4.roaTree, p.financials, P4.subsidiaries, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

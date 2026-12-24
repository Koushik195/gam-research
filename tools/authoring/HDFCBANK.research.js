// HDFC Bank report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in HDFCBANK.ctx.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./HDFCBANK.ctx');
const { F, V, MU, n0, n1, n2, pc, pc1, price, pbMult, bvSep28, coreMult, subsNet, SET, rating, ST, Q1, tpMed, tpLo, tpHi, trailPbNow, fwdPbNow, mv, own, AK } = X;
const P2 = require('./HDFCBANK.part2'), P3 = require('./HDFCBANK.part3'), P4 = require('./HDFCBANK.part4'), P5 = require('./HDFCBANK.part5'), P6 = require('./HDFCBANK.part6');

const cover = {
  headline: 'India\'s largest private bank at its cheapest in years: the merger hangover is in the price, a ~14% ROE franchise is not',
  lead: `HDFC Bank is India's largest private bank: ₹30.4 lakh crore of advances and ₹31.7 lakh crore of deposits at Jun-2026 (standalone), with stakes in HDFC Life, HDFC AMC, HDB Financial, HDFC ERGO and HDFC Securities. Three years after absorbing HDFC Ltd it still carries the merger's costs (borrowings at 11% of liabilities, a 95.8% loan-to-deposit ratio, NIM 3.26%), and in Mar-2026 its Chairman resigned citing concerns the bank's external review later found "not substantiated". The stock fell 27% in a year to ₹${n1(price)}: ${n2(trailPbNow)}x FY26 book (${n2(own.pbNow)}x Jun-2026 book, the lowest weekly reading since at least 2016), and ${pc(own.moveTrail)} below its own median since 2021. The street values it as a **sum of the parts: 2.0-2.1x FY28E adjusted book plus subsidiaries less a holding discount**, median target ₹${n0(tpMed)}. On our rule the core bank gets its own forward P/B median since 2021 (${n2(MU.PB21.med)}x, merger-neutral) cut by the large-four set's ${pc1(SET.move)} de-rating: **${coreMult}x Sep-28E book (₹${n0(bvSep28)}) plus ₹${n0(subsNet)} a share of subsidiaries after a 20% holding discount = {{dcf.tp|inr}} ({{dcf.upside|chg}}). We initiate with ${rating}.** Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The best deposit franchise in Indian banking is still growing share', p: `Deposits +${Q1.depYoY}% YoY to ₹31.7 lakh crore at Jun-2026, faster than the system again (FY26: +14.4%). CASA fell to 32% (38% before the merger) as savers moved to term deposits, but ₹40-50k cr of >7% borrowings roll off over two years and get replaced by cheaper deposits.` },
    { h: 'Asset quality and capital are not the issue', p: `Gross NPA 1.17%, net 0.41%; credit cost ~40bp; CRAR 19.6%, CET1 17.4%; ₹21,400 cr of floating and ₹15,600 cr of contingent provisions ahead of the ECL switch in Apr-2027 (Motilal Oswal). Few banks anywhere carry that much excess capital.` },
    { h: 'Returns are lower than before, but above the cost of equity', p: `ROE was 16-17% before the merger and is ~14% now ({{F.roe.0|pct}} FY27E, {{F.roe.2|pct}} FY29E in our model) against our 12.5% cost of equity. Justified P/B on a 15% long-run ROE is ${n2(V.justifiedPb)}x book; the market pays ${n2(fwdPbNow)}x our FY28E book including the subsidiaries.` },
    { h: 'Valuation: the market prices a de-rating that the rule does not need to extend', p: `Excluding subsidiaries, the bank trades at ~${n2(MU.coreNow / F.bvps[1])}x FY28E book against a ${n2(MU.PB21.med)}x median since 2021. Our ${coreMult}x already cuts that median by the whole large-bank de-rating. The subsidiaries alone are worth ~₹${n0(MU.subsMktNet)} a share at 80% of market. Street targets ₹${n0(tpLo)}-${n0(tpHi)}; ours is below all three.` },
  ],
  keyRows: [['Advances (₹ cr)', 'aum', 'num'], ['Advances growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['Other income (₹ cr)', 'otherIncome', 'num'], ['Credit cost', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'GREEN' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due mid-October 2026): NIM direction (management would not call a bottom in July) and whether the FCNR(B) deposit push shows up in deposit growth.',
    'MD & CEO reappointment: "work in progress" with the nomination committee and Board at the Q1 call; the decision ends the leadership overhang either way.',
    'Expected-credit-loss (ECL) rules from 1-Apr-2027: management expects no material P&L impact given the floating and contingent buffers.',
    'Borrowing run-off: ₹40-50k cr of >7% borrowings maturing over two years (100-125bp cheaper if replaced by retail deposits).',
    'Subsidiary values: HDFC Life, HDFC AMC and HDB Financial are listed; every ₹100 on our HDFC Life value moves our target by ~₹6 a share (after the 20% discount).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const fy = AK.map(a => a.fy), withTp = ST.filter(s => s.tp);
const allRows = [own, ...SET.rows];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'The merger added ₹8 lakh crore of loans in one year', unit: 'Standalone net advances at March (₹ lakh crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Advances', ref: 'fin.aum', scale: 0.00001, fmt: 'n1' }], labels: 'all', source: 'AR FY26 10-year highlights; GAM estimates FY27-29E' },
      { type: 'line', title: 'CASA ratio: 38% at the merger, 32% now', unit: 'CASA ÷ total deposits, standalone (%)', x: X.SG.aumMix.periods, series: [{ name: 'CASA ratio', values: X.SG.aumMix.casaRatio, fmt: 'pct0' }], labels: 'all', min: 25, max: 42, source: 'Q1FY27 presentation p.14' },
    ] },
    { pair: [
      { type: 'column', title: 'Borrowings: from 21% of liabilities to 11%', unit: 'Borrowings ÷ total liabilities, standalone (%)', x: X.SG.aumMix.periods, series: [{ name: 'Borrowings share', values: X.SG.aumMix.borrowingsPctLiabilities, fmt: 'pct0' }], labels: 'all', min: 0, max: 25, source: 'Q1FY27 presentation p.14' },
      { type: 'column', title: 'Asset quality steady: GNPA ~1.2%', unit: 'Gross and net NPA, standalone (% of advances)', x: X.K.map(k => k.q), series: [{ name: 'Gross NPA', values: X.K.map(k => k.gnpa), fmt: 'n2' }, { name: 'Net NPA', values: X.K.map(k => k.nnpa), fmt: 'n2' }], labels: 'all', source: 'Q1FY27 results p.1; Q4FY26 presentation' },
    ] },
    { pair: [
      { type: 'line', title: 'ROE stepped down with the merger, stays above the cost of equity', unit: 'ROE and ROA (%), standalone; FY27-29E GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }, { name: 'ROA', ref: 'fin.roa', fmt: 'pct' }], labels: 'ends', min: 0, max: 20, lines: [{ v: V.ke, text: `Cost of equity ${n1(V.ke)}%`, color: '#b4232a' }], source: 'Screener.in; GAM estimates' },
      { type: 'hbar', title: 'Every large bank de-rated; HDFC Bank most', unit: 'Standalone trailing P/B on 30-Sep-2026 vs own median since Apr-2021 (%)', x: allRows.map(r => X.shortName(r.sym)), series: [{ name: 'Move', values: allRows.map(r => Math.round(r.moveTrail * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'HDFC Bank', source: 'Screener.in standalone book value and prices; NSE close 30-Sep-2026; GAM Research' },
    ] },
    { pair: [
      { type: 'line', title: `Core-bank forward P/B: from ~2.2x to ${n2(MU.coreNow / F.bvps[1])}x`, unit: `(Price − subsidiaries at 80%) ÷ book of the next-but-one March (x); orange = our ${coreMult}x`, x: MU.corePb.filter(x => x[0] >= '2019-04-01').map(x => x[0]), series: [{ name: 'Core forward P/B', values: MU.corePb.filter(x => x[0] >= '2019-04-01').map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: coreMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; standalone book FY20-FY26, GAM estimates FY27-29E; merger-neutral before FY24' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Jul-2026)', unit: `₹ per share; CMP ₹${n1(price)}`, x: [...withTp.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes as cited in the street table, GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.loans, P3.spread, P3.quality, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.sotp, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

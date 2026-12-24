// Federal Bank report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in FEDERALBNK.ctx.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./FEDERALBNK.ctx');
const { F, V, fin, fi, n0, n1, n2, pc, pc1, price, pbMult, bvSep28, PB21, SET, rating, ST, K, Q1, W, tpMed, tpLo, tpHi, trailPbNow, fwdPbNow, ctiCo, mv, own } = X;
const P2 = require('./FEDERALBNK.part2'), P3 = require('./FEDERALBNK.part3'), P4 = require('./FEDERALBNK.part4'), P5 = require('./FEDERALBNK.part5'), P6 = require('./FEDERALBNK.part6');

const cover = {
  headline: 'A well-run Kerala bank on the mend, priced as if the turnaround were finished: ROE 12%, 1.95x book',
  lead: `Federal Bank is India's sixth-largest private bank by balance sheet: ₹2.77 lakh crore of advances, ₹3.2 lakh crore of deposits, a fifth of India's inward remittances and a decade-low net NPA of 0.18%. Under KVS Manian (CEO since Sep-2024) margins, fees and costs have all improved: Q1FY27 profit +37%, NIM 3.33%, cost-to-income 52.5%. A Blackstone affiliate has committed ₹6,196 cr for 9.99%. The stock has re-rated to ${n2(trailPbNow)}x trailing book, against a ${n2(own.medTrail)}x median since Apr-2021. The street values it on **P/ABV of FY28E / Sep-28E book (1.5-2.0x)**, median target ₹${n0(tpMed)}. On our rule (its own forward P/B median since 2021, ${n2(PB21.med)}x, lifted by the mid-size bank set's ${pc1(SET.move)} re-rating) we apply **${pbMult}x to Sep-28E book of ₹${n0(bvSep28)}**: **{{dcf.tp|inr}} ({{dcf.upside|chg}}), we initiate with ${rating}.** It is a narrow call, a few rupees from HOLD, and the intrinsic cross-checks (justified P/B ₹${n0(mv('jpb').value)}, residual income ₹${n0(mv('ri').value)}) are lower still. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The franchise is real: retail deposits and remittances', p: `85% of deposits are CASA or retail term deposits below ₹3 crore; NR deposits crossed ₹1 lakh crore; remittance market share 20.3%. CASA ratio rose from 30.4% to 32.2% in a year (still below the ~36% industry average). Cost of deposits fell 57bp YoY to 5.21% in Q1FY27.` },
    { h: 'The turnaround is visible in the numbers', p: `NIM 2.94% → 3.33% (Q1FY26 → Q1FY27, excl. one-offs), cost-to-income 54.9% → 52.5%, credit cost 65bp → 41bp, GNPA 1.91% → 1.52%, ROA 1.00% → 1.22%. We forecast attributable profit +{{F.patGrowth.0|pct0}} in FY27E and ROE {{F.roe.0|pct}}.` },
    { h: 'But returns are still only at the cost of equity', p: `Even after the improvement, ROE is ~12% (FY26 11.5% standalone, Q1 12.0%) against our 12.5% cost of equity, and the warrants add ~10% more equity in FY28E. Justified P/B on a 14% long-run ROE is ${n2(V.justifiedPb)}x; the market pays ${n2(trailPbNow)}x trailing and ${n2(fwdPbNow)}x our FY28E book.` },
    { h: 'Valuation: the re-rating has run ahead', p: `Federal's forward P/B was 0.7-1.2x for most of 2021-24 (median ${n2(PB21.med)}x since Apr-2021); its trailing P/B is ${pc(own.moveTrail)} above its own median, more than the mid-size set (${pc(SET.move)}) and against a ${pc(Math.abs(X.LARGE.move))} de-rating of the four large banks. Street targets range ₹${n0(tpLo)}-${n0(tpHi)}; ours is at the bottom.` },
  ],
  keyRows: [['Advances (₹ cr)', 'aum', 'num'], ['Advances growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['Other income (₹ cr)', 'otherIncome', 'num'], ['Credit cost', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether NIM holds above 3.3% once deposit repricing is done, and loan growth stays at 15%+.',
    'Blackstone warrant conversion (₹4,647 cr; due within 18 months of the FY26 allotment): adds ~1.9 points of CRAR and ~10% to the share count; a Blackstone nominee joins the board.',
    'Expected-credit-loss (ECL) transition: the ₹456 cr floating provision created in Q4FY26 is meant to cushion it; the final impact is not yet known.',
    'Standard Chartered India credit-card portfolio acquisition: terms and closing not disclosed by 30-Sep-2026.',
    'Project Breakthrough 4.0 targets to FY28 (CASA ratio 36%, credit cost 50-60bp, cost-to-income 53-55%): delivery or a miss resets the multiple.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const q = K.map(k => k.q);
const withTp = ST.filter(s => s.tp);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Advances doubled in five years; we model 15-16% a year', unit: 'Consolidated net advances at March (₹ \'000 crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Advances', ref: 'fin.aum', scale: 0.001, fmt: 'num' }], labels: 'all', source: 'Annual reports; GAM estimates FY27-29E' },
      { type: 'line', title: 'CASA ratio up 190bp in a year, still below the industry\'s ~36%', unit: 'CASA ÷ total deposits, standalone (%)', x: q, series: [{ name: 'CASA ratio', values: K.map(k => k.casa), fmt: 'pct' }], labels: 'all', min: 28, max: 34, source: 'Q1FY27 presentation p.13' },
    ] },
    { pair: [
      { type: 'column', title: 'Cost-to-income: 54.9% to 52.5% in a year', unit: 'Operating cost ÷ net total income, standalone (%); Q4FY26 incl. one-offs', x: q, series: [{ name: 'Cost-to-income', values: K.map(k => k.costToIncome), fmt: 'pct' }], labels: 'all', min: 40, max: 58, source: 'Q1FY27 presentation p.31' },
      { type: 'column', title: 'Net NPA at a decade low: 0.18%', unit: 'Gross and net NPA, standalone (% of advances)', x: q, series: [{ name: 'Gross NPA', values: K.map(k => k.gnpa), fmt: 'n2' }, { name: 'Net NPA', values: K.map(k => k.nnpa), fmt: 'n2' }], labels: 'all', source: 'Q1FY27 presentation p.8-9, 31' },
    ] },
    { pair: [
      { type: 'line', title: 'ROE recovering, but still at about the cost of equity', unit: 'ROE and ROA (%), consolidated; FY27-29E GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }, { name: 'ROA', ref: 'fin.roa', fmt: 'pct' }], labels: 'ends', min: 0, max: 17, lines: [{ v: V.ke, text: `Cost of equity ${n1(V.ke)}%`, color: '#b4232a' }], source: 'Screener.in; GAM estimates' },
      { type: 'hbar', title: 'P/B vs own median since Apr-2021: Federal re-rated most', unit: 'Trailing P/B on 30-Sep-2026 vs own median (%)', x: [own, ...SET.rows, ...X.LARGE.rows].map(r => X.shortName(r.sym)), series: [{ name: 'Move', values: [own, ...SET.rows, ...X.LARGE.rows].map(r => Math.round(r.moveTrail * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Federal Bank', source: 'Screener.in book value and prices; NSE close 30-Sep-2026; GAM Research' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: from ~1.0x to ${n1(fwdPbNow)}x`, unit: `Price ÷ book of the next-but-one March (x); orange = our ${pbMult}x`, x: X.fwdPb.filter(x => x[0] >= '2019-01-01').map(x => x[0]), series: [{ name: 'Forward P/B', values: X.fwdPb.filter(x => x[0] >= '2019-01-01').map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book FY19-FY26, GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Apr-Aug 2026)', unit: `₹ per share; CMP ₹${n1(price)}`, x: [...withTp.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes as cited in the street table, GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.loans, P3.spread, P3.quality, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

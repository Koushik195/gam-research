// Union Bank report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in UNIONBANK.ctx.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./UNIONBANK.ctx');
const { F, V, SG, n0, n1, n2, pc, pc1, price, pbMult, bvSep28, PB21, PB24, SET, rating, ST, K, Q1, FY26, tpMed, tpLo, tpHi, trailPbNow, fwdPbNow, mv, own, uw, uwMult } = X;
const P2 = require('./UNIONBANK.part2'), P3 = require('./UNIONBANK.part3'), P4 = require('./UNIONBANK.part4'), P5 = require('./UNIONBANK.part5'), P6 = require('./UNIONBANK.part6');
const lo = Math.min(...X.sensRows.map(r => r[2])), hi = Math.max(...X.sensRows.map(r => r[2]));

const cover = {
  headline: `The house rule says ${rating} at {{dcf.tp|inr}}; we would underwrite ~₹${uw}. Union is repaired, but ROE is heading back to the cost of equity`,
  lead: `Union Bank of India is a Government-owned bank (74.76%) formed in its current shape by the Apr-2020 merger with Andhra Bank and Corporation Bank: ₹${n2(Q1.grossAdvances / 100000)} lakh crore of gross advances, ₹12.8 lakh crore of deposits and ~8,700 branches. GNPA has fallen from 13.7% (FY21) to ${Q1.gnpa}%, CET1 is ${Q1.cet1}% and Q1FY27 ROE was ${Q1.roe}%. But deposits grew only ${Q1.depYoY}% against loans +${Q1.advYoY}%, FY26 profit leaned on ₹${n0(FY26.recoveryTWO + FY26.itRefundInterest)} cr of recoveries and tax-refund interest, and ~₹6,000 cr of ECL provisions are coming. We forecast profit {{F.patGrowth.0|chg}} in FY27E and ROE ~13%. The street (two notes) values it on **P/ABV, ~1.0x FY28E adjusted book; targets ₹${n0(tpLo)}-${n0(tpHi)}, median ₹${n0(tpMed)}**. The house rule (own forward P/B median since Apr-2021, ${n2(PB21.med)}x, share-issue-neutral, × the PSU-bank set's ${pc1(SET.move)} move) gives **${pbMult}x Sep-28E book of ₹${n0(bvSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating} by the rule.** We flag it: every variant gives ₹${n0(lo)}-${n0(hi)}, but the window includes the post-merger years of 6% ROE. On its own history since the Apr-2024 re-rating (${n2(uwMult)}x) we would underwrite ~₹${uw}, about the price: a HOLD in substance. Justified P/B ₹${n0(mv('jpb').value)}, residual income ₹${n0(mv('ri').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The repair is done: the cleanest balance sheet in Union\'s history', p: `GNPA 13.74% → ${Q1.gnpa}% and net NPA 4.62% → ${Q1.nnpa}% (FY21 → Q1FY27), PCR ${Q1.pcr}%, CRAR 12.56% → ${Q1.crar}%. Recoveries exceed slippages, and three QIPs (₹9,447 cr, FY22-FY24) plus retained profit rebuilt capital; no equity is needed now.` },
    { h: 'Deposits are now the constraint', p: `Deposits grew ${Q1.depYoY}% YoY in Q1FY27 against loans +${Q1.advYoY}%; the credit-deposit ratio is ${Q1.cdRatio}% and management says it "will not go much beyond" 85-86%. CASA is ${Q1.casaRatio}%, but bulk deposits are ~20% of the book. We cap loan growth at {{F.aumGrowth.0|pct0}} a year.` },
    { h: 'Earnings quality: profit falls in FY27E', p: `FY26 other income included ₹${n0(FY26.recoveryTWO)} cr of recoveries from written-off loans and ₹${n0(FY26.itRefundInterest)} cr of tax-refund interest; credit cost was only 0.23%. As recoveries fade and ~₹6,000 cr of ECL provisions are taken (we phase them over FY27-28E), we forecast ROE {{F.roe.0|pct}} / {{F.roe.1|pct}} (FY27-28E) against a ${n1(V.ke)}% cost of equity.` },
    { h: 'Valuation: re-rated more than the PSU group', p: `Union trades at ${n2(own.pbNow)}x its last published book (${n2(trailPbNow)}x FY26 consolidated book), ${pc(own.moveTrail)} above its own median since 2021; the other PSU banks are ${pc(SET.move)}. Its forward P/B median is ${n2(PB21.med)}x since Apr-2021 and ${n2(PB24.med)}x since Apr-2024; at ${n2(fwdPbNow)}x our FY28E book the stock is above both.` },
  ],
  keyRows: [['Advances (₹ cr)', 'aum', 'num'], ['Advances growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['Other income (₹ cr)', 'otherIncome', 'num'], ['Credit cost', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): deposit growth, NIM after the Q1 rise to 2.80%, and recoveries.',
    'ECL transition from 1-Apr-2027: how much of the ~₹6,000 cr is taken upfront vs phased over four years.',
    'Capital plan FY27 (board-approved ₹3,000 cr equity, ₹5,000 cr AT1): any equity issue would dilute; we assume none.',
    'Government action: an offer for sale (none announced by 30-Sep-2026), directed lending or dividend demands.',
    'Wage revision for PSU bank employees: the next settlement resets the cost base.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const q = K.map(k => k.q), SQ = SG.quarterly;
const withTp = ST.filter(s => s.tp);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `In a year loans grew ${Q1.advYoY}%, deposits only ${Q1.depYoY}%`, unit: 'Standalone, ₹ \'000 crore', x: SQ.map(s => s.q), series: [{ name: 'Gross advances', values: SQ.map(s => Math.round(s.grossAdvances / 1000)), fmt: 'num' }, { name: 'Deposits', values: SQ.map(s => Math.round(s.deposits / 1000)), fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations' },
      { type: 'column', title: 'Gross NPA down to 2.65%; net NPA under 0.5%', unit: 'Gross and net NPA, standalone (% of advances)', x: q, series: [{ name: 'Gross NPA', values: K.map(k => k.gnpa), fmt: 'n2' }, { name: 'Net NPA', values: K.map(k => k.nnpa), fmt: 'n2' }], labels: 'all', source: 'Q1FY27 presentation p.15' },
    ] },
    { pair: [
      { type: 'column', title: 'Other income: recoveries are a big, fading slice', unit: 'Standalone other income by source (₹ crore)', x: q, stacked: true, series: [{ name: 'Fees', values: K.map(k => k.fee), fmt: 'num' }, { name: 'Treasury', values: K.map(k => k.treasury), fmt: 'num' }, { name: 'Recoveries from written-off loans', values: K.map(k => k.recoveryTWO), fmt: 'num' }], labels: 'none', source: 'Q4FY26 and Q1FY27 presentations' },
      { type: 'column', title: 'Credit cost has been very low; ECL will lift it', unit: 'Credit cost, standalone (bp, annualised)', x: q, series: [{ name: 'Credit cost', values: K.map(k => k.creditCostBps), fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations' },
    ] },
    { pair: [
      { type: 'line', title: 'ROE peaked in FY25; we see ~13% ahead', unit: 'ROE and ROA (%), consolidated; FY27-29E GAM', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }, { name: 'ROA', ref: 'fin.roa', fmt: 'pct' }], labels: 'ends', min: 0, max: 19, lines: [{ v: V.ke, text: `Cost of equity ${n1(V.ke)}%`, color: '#b4232a' }], source: 'Screener.in; GAM estimates' },
      { type: 'hbar', title: 'P/B vs own median since Apr-2021: Union re-rated more than its peers', unit: 'Trailing P/B on 30-Sep-2026 vs own median (%)', x: [own, ...SET.rows].map(r => X.shortName(r.sym)), series: [{ name: 'Move', values: [own, ...SET.rows].map(r => Math.round(r.moveTrail * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Union Bank', source: 'Screener.in book value and prices; NSE close 30-Sep-2026; GAM Research' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: ~0.3x at the 2020 low, ${n2(fwdPbNow)}x now`, unit: `Price ÷ book of the next-but-one March, share-issue-neutral (x); orange = our ${pbMult}x`, x: X.fwdPb.filter(x => x[0] >= '2019-01-01').map(x => x[0]), series: [{ name: 'Forward P/B', values: X.fwdPb.filter(x => x[0] >= '2019-01-01').map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book FY19-FY26, GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Jul-2026)', unit: `₹ per share; CMP ₹${n1(price)}`, x: [...withTp.map(s => s.broker), 'GAM (underwrite)', 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), uw, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes as cited in the street table, GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.loans, P3.spread, P3.quality, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

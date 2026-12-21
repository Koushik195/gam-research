// REC Ltd report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, franchise and disbursements, spread and NIM, asset quality, funding, capital, ROA tree, PFC and the merger,
// moat, Q1FY27 and guidance, earnings quality, ownership, governance, forecasts, street, valuation, risks,
// glossary, statement notes). Shared inputs in RECLTD.ctx.js. As of 30-Sep-2026.
const fs = require('fs');
const path = require('path');
const X = require('./RECLTD.ctx');
const { F, V, C, SG, n0, n1, n2, pc, price, pbMult, bvSep28, PBF, fwdPb, fwdPbNow, fwdPeNow, trailPb, trailPbJun, rating, ST, Q1, mv, swap, secPb5, ASOF, ROOT } = X;
const P2 = require('./RECLTD.part2'), P3 = require('./RECLTD.part3'), P4 = require('./RECLTD.part4'), P5 = require('./RECLTD.part5'), P6 = require('./RECLTD.part6');
const ke = V.ke, dy = F.dps[0] / price * 100;

const cover = {
  headline: `India's power-sector lender: clean books, a 16-18% ROE and 6% dividend yield at 0.73x forward book, but no growth and a merger into PFC ahead. We initiate at ${rating}.`,
  lead: `REC lends ₹5.9 lakh cr to India's power sector: 84% to state-owned utilities (distribution companies, generators, transmission firms) and 16% to private projects, mostly renewables. It borrows at AAA rates (cost of funds ~7%), lends at ~9.6% and has almost no bad loans left (Stage 3 0.23% after nine stressed projects were resolved in FY26). That gives an ROE of ~18-20%. The trouble is growth: the loan book rose 3% in FY26 and 1% in Q1FY27 because borrowers repaid ₹1.9 lakh cr in FY26, much of it early, and spreads are falling. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E (FY26 ₹61.93) and ROE of {{F.roe.0|pct}}-{{F.roe.2|pct}}. The street values REC on **P/B of FY28E book (1.1-1.2x)**. Applying **${pbMult.toFixed(2)}x to Sep-28E book of ₹${n0(bvSep28)}** (REC's own ${n2(PBF.med)}x median forward P/B since Apr-2021, adjusted for the ${pc(secPb5)} move in listed lenders' P/B) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}.** On 28-Jun-2026 the boards agreed to merge REC into its parent PFC at 88 PFC shares for 100 REC shares; we keep the merger out of the forecasts and value REC on its own. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Cheap for what it earns', p: `At ₹${n0(price)} REC trades at ${n2(trailPbJun)}x Jun-2026 book, ${n2(fwdPbNow)}x FY28E book and ${n1(fwdPeNow)}x FY28E EPS, with a ${n1(dy)}% dividend yield. The price implies a long-run ROE of ~{{dcf.impliedRoe|pct0}} at our ${n1(ke)}% cost of equity; we forecast 16-18% and REC has not earned below 20% since FY20. Justified P/B (₹${n0(mv('jpb').value)}) and residual income (₹${n0(mv('ri').value)}) are far above the target.` },
    { h: 'The clean-up is done', p: `Gross Stage 3 fell from 7.24% (Mar-2019) to 0.23% (Jun-2026). In FY26 alone REC resolved Sinnar Thermal (₹2,331 cr), TRN Energy (₹1,504 cr) and Bhadreshwar Vidyut (₹993 cr) and wrote off five long-dead loans (₹1,398 cr). Only two NCLT cases (₹1,380 cr, 51% provided) remain. The flip side: write-backs that lifted FY24 and Q1FY27 profit cannot recur at scale.` },
    { h: 'Growth and spreads are the problem', p: `Record disbursements (₹2.11 lakh cr in FY26) went straight out again as states and large borrowers prepaid (₹49,000 cr in H1FY26 alone: Kaleshwaram, Andhra and Telangana discoms, Adani). Management guided 11-12% growth for FY26 and delivered 3%. Spread fell from 2.94% (FY25) to 2.53% (Q1FY27). We model loan growth of ${F.aumGrowth.map(v => n0(v)).join(' / ')}% and NIM down ~30bp to FY29E, so EPS barely grows to FY28E.` },
    { h: 'The merger fixes REC to PFC', p: `At 88 PFC shares per 100 REC shares, REC's ₹${n0(price)} was ${n0(swap.prem)}% above the value of the PFC shares it would convert into (₹${n0(swap.recAtPfc)} at PFC's ₹325.5). Our {{dcf.tp|inr}} is equivalent to ₹${n0(swap.impliedPfc)} a PFC share. The government's PFC stake would fall to ~42% unless it injects equity or preference capital; how that is solved, and when, decides what REC holders end up owning. None of it is in our numbers.` },
  ],
  keyRows: [['Loan book (₹ cr)', 'aum', 'num'], ['Loan growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NIM (on loans)', 'nim', 'pct'], ['Credit cost (% of loans)', 'creditCost', 'n2'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA (on assets)', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Parent & regulation', v: 'RED' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (late October 2026): whether disbursements recover from Q1\'s ₹33,741 cr and prepayments stay low; any FY27 growth guidance.',
    'The merger timetable: NCLT-convened shareholder and creditor meetings of REC and PFC, and SEBI/RBI approvals, for the 1-Apr-2027 appointed date.',
    'How the government keeps majority control of the merged PFC (fresh equity, preference shares or another route): it decides dilution and the merged company\'s capital.',
    'The discom debt-restructuring package management called "at an advanced stage" (Oct-2025): it could refinance REC loans at lower rates or add new lending.',
    'The rupee and RBI policy: Q1FY27 carried a ₹910 cr exchange loss; a repo hike would lift bank-loan costs faster than loan yields.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const AK = C.annualKpis, LB = SG.loanBook, QR = SG.quarterlyRatios;
const PFC = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'PFC', 'screener.json'), 'utf8'));
const atP = d => { const f = PFC.charts.price.Price.filter(([x]) => x <= d); return f.length ? f.at(-1)[1] : null; };
const recW = X.M.price.series.filter(([d]) => d >= '2025-10-01' && d <= ASOF), pairX = recW.map(x => x[0]);
const swapS = recW.map(([d]) => (d === ASOF ? 325.5 : atP(d)) * 0.88);
const fwdChart = fwdPb.filter((_, i, a) => i % 2 === 0 || i === a.length - 1);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Distribution and renewables grew; generation and infra shrank', unit: 'Loan book by segment (₹ \'000 crore)', x: LB.periods, series: [...LB.rows.slice(0, 4), { name: 'Transmission, RBPF and others', values: LB.periods.map((_, i) => LB.rows.slice(4).reduce((t, r) => t + r.values[i], 0)) }].map((r, k) => ({ name: r.name, values: r.values.map(v => Math.round(v / 100) / 10), fmt: 'n1', ...(k >= 4 ? { grey: true } : {}) })), minLabel: 30, source: 'Q4FY26 and Q1FY27 presentations' },
      { type: 'column', title: 'Record disbursements, but repayments rose even faster', unit: '₹ \'000 crore in the year', x: AK.map(k => k.fy), series: [{ name: 'Disbursements', values: AK.map(k => Math.round(k.disbursements / 100) / 10), fmt: 'n1' }, { name: 'Principal repaid', values: AK.map(k => Math.round(k.repayments / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'AR FY24 p32; AR FY26 at a glance' },
    ] },
    { pair: [
      { type: 'column', title: 'Gross Stage 3: 7.2% in 2019, 0.23% now', unit: 'Gross Stage 3 at period end (% of loans)', x: Object.keys(SG.staging.gnpaHistory), series: [{ name: 'Gross Stage 3', values: Object.values(SG.staging.gnpaHistory).map(v => v[0]), fmt: 'n2' }], labels: 'all', source: 'Q1FY27 presentation' },
      { type: 'line', title: 'Yield fell faster than funding cost through FY26', unit: 'Yield on loans and cost of funds, calculated (%)', x: QR.periods, series: [{ name: 'Yield', values: QR.yield, fmt: 'n2' }, { name: 'Cost of funds', values: QR.cof, fmt: 'n2' }], labels: 'ends', min: 6, max: 10.5, source: 'Motilal Oswal (25-Jul-2026), company data' },
    ] },
    { pair: [
      { type: 'line', title: `ROE above the ${n1(ke)}% cost of equity every year, but falling`, unit: 'Return on average equity (%); red line = our cost of equity', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 25, lines: [{ v: ke, text: `Cost of equity ${n1(ke)}%`, color: '#b4232a' }], source: 'Screener.in; GAM estimates' },
      { type: 'line', title: `Forward P/B: 0.4x, then 2.0x, now ${n2(fwdPbNow)}x`, unit: `Price ÷ next full-year book (x); orange = our ${pbMult.toFixed(2)}x`, x: fwdChart.map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: PBF.med, text: `Median since Apr-21: ${n2(PBF.med)}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in weekly prices (every other week), NSE close 30-Sep-2026; GAM estimates FY27-28E' },
    ] },
    { pair: [
      { type: 'line', title: 'REC vs its PFC swap value: 13-15% above it before the Budget, 0-5% above since the June ratio', unit: '₹ per share, weekly: REC vs 0.88 × PFC', x: pairX, series: [{ name: 'REC', values: recW.map(x => x[1]), fmt: 'inr' }, { name: '0.88 × PFC', values: swapS.map(v => Math.round(v * 10) / 10), fmt: 'inr' }], labels: 'last', source: 'Screener.in weekly prices; NSE closes 30-Sep-2026' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (targets standing on 30-Sep-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Motilal Oswal (25-Jul-2026), Emkay (26-Jul-2026), GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.disbursements, P3.spread, P3.quality, P4.funding, P4.capital, P4.roaTree, p.financials, P4.parent, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

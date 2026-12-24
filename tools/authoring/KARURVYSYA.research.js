// Karur Vysya Bank report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in KARURVYSYA.ctx.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./KARURVYSYA.ctx');
const { F, V, SG, n0, n1, n2, pc, pc1, price, pbMult, bvSep28, MX, fwdChart, fwdPbNow, trailPb, rating, ST, Q1, AK, mv, tpMed, tpHi, tpLo, postTp, postMult, postUp } = X;
const P2 = require('./KARURVYSYA.part2'), P3 = require('./KARURVYSYA.part3'), P4 = require('./KARURVYSYA.part4'), P5 = require('./KARURVYSYA.part5'), P6 = require('./KARURVYSYA.part6');

const cover = {
  headline: 'A turnaround that is complete: 20% ROE, 0.2% net NPAs, and a price that already pays for both',
  lead: `Karur Vysya Bank (KVB), a 110-year-old Tamil Nadu bank lending to small businesses, farmers (mostly against gold) and households, earned a record ₹${n0(Q1.pat)} cr in Q1FY27 (+${Q1.patGrowth}% YoY) on advances +${Q1.advancesGrowth}%, ROA ${Q1.roa}% and ROE ${Q1.roe}%; net NPAs are ${Q1.nnpa}%. Five years ago its ROE was ~5%. The street values KVB on **P/ABV (1.7-2.0x FY28E adjusted book)**. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E as margins ease toward the guided 3.7-3.8% and write-off recoveries fade. The house rule (own ${n2(MX.exact21)}x forward P/B median since Apr-2021 × the bank set's ${pc1(MX.set21)} re-rating) gives **${pbMult}x Sep-28E book of ₹${n0(bvSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}**, below every broker (median ₹${n0(tpMed)}, range ₹${n0(tpLo)}-${n0(tpHi)}). We flag a regime break: the median is pulled down by 2021-22, when KVB traded at ~0.4x book on a 5-9% ROE. On the window since Apr-2024 (ROE already ~17%) the same rule gives ${postMult}x = **₹${n0(postTp)} (${pc(postUp)}, HOLD), the value we would underwrite.** Justified P/B ₹${n0(mv('jpb').value)}, residual income ₹${n0(mv('ri').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The clean-up is finished', p: `Gross NPAs fell from ₹4,143 cr (7.8%) in FY21 to ₹${n0(Q1.gnpaCr)} cr (${Q1.gnpa}%) at Jun-2026; net NPAs ${Q1.nnpa}%, provision cover ${Q1.pcr}% (${Q1.pcrInclTw}% incl. technical write-offs), SMA 30+ only ${Q1.sma30}%. Provisions fell from ~3% of advances (FY18-20) to ~0.8% (FY26), ${n2(Q1.provisions * 4 / ((X.fin.aum[X.fi('FY26')] + Q1.netAdvances) / 2) * 100)}% annualised in Q1. We hold {{F.creditCost.0|pct}} / {{F.creditCost.1|pct}} as ECL arrives in Apr-2027.` },
    { h: 'Growth is secured and broad', p: `Gross advances ₹${n0(Q1.grossAdvances)} cr (+${Q1.advancesGrowth}% YoY): commercial/MSME 35%, retail 27% (loans against property +${Q1.lapGrowth}%), agriculture 25%, corporate 14%; gold loans ₹${n0(Q1.goldLoans)} cr (${Q1.goldShare}%, LTV ${n1(Q1.goldLtv)}%). Guidance: 1-2% above industry. We model {{F.aumGrowth.0|pct}} / {{F.aumGrowth.1|pct}} / {{F.aumGrowth.2|pct}}.` },
    { h: 'Peak returns: margins and recoveries are above their steady state', p: `NIM ${Q1.nimCo}% in Q1 vs a 3.7-3.8% FY27 guide; recoveries from written-off loans (₹${Q1.twoRecoveries} cr in Q1, ₹500-600 cr guided for FY27) are a shrinking pool. We forecast ROE {{F.roe.0|pct}} → {{F.roe.2|pct}} (Q1 ${Q1.roe}%) and EPS growth of ~8% a year, below PL's ~12%.` },
    { h: 'Valuation: the re-rating has happened', p: `₹${n0(price)} is ${n2(trailPb)}x trailing and ${n2(fwdPbNow)}x FY28E book, against ~0.4x in 2021-22 and a ${n2(MX.exact25)}x median since Apr-2025; the stock rose 55% in the year to 30-Sep-2026. The rule (${pbMult}x) mixes the low-ROE years with today's; the post-Apr-2024 window (${postMult}x, ₹${n0(postTp)}) and the intrinsic checks (₹${n0(mv('jpb').value)}-${n0(mv('ri').value)}) say the stock is about fairly priced, not cheap.` },
  ],
  keyRows: [['Net advances (₹ cr)', 'aum', 'num'], ['Advances growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NII ÷ avg advances', 'nim', 'pct'], ['Credit cost', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA (on assets)', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due in October 2026): the NIM guidance review promised "at the end of September"; Q2 NIM was guided above 4%.',
    'Write-off recoveries vs the ₹500-600 cr FY27 aim (₹103 cr in Q1).',
    'ECL transition from 1-Apr-2027: KVB says its ~1.7% total provisions cover it; the steady-state cost is not yet quantified.',
    'CEO succession: the MD & CEO plans to step down within about two years; the board is working on it.',
    'Gold prices and the RBI\'s gold-loan rules (~30% of the book); MSME exporters and the West Asia conflict (₹163 cr buffer held).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const QN = SG.quarterly.find(q => q.q === 'Q1FY27');
const keys = SG.keys, names = SG.names;
const AKd = AK.filter(r => r.deposits && r.fy >= 'FY21');
const AKn = AK.filter(r => r.gnpa != null && r.nnpa != null);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Net advances doubled in five years (₹50,364 cr to ₹98,191 cr)', unit: 'Net advances at March (₹ \'000 crore)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'Advances', ref: 'fin.aum', scale: 0.001, fmt: 'n1' }], labels: 'all', source: 'Annual reports and Q4 presentations; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Commercial 35%, retail 27%, agriculture 25%, corporate 14%', unit: 'Share of gross advances, Jun-2026 (%)', x: keys.map(k => names[k]), series: [{ name: 'Share', values: keys.map(k => Math.round(QN[k] / QN.total * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation p15' },
    ] },
    { pair: [
      { type: 'line', title: 'GNPA: 6.0% (FY22) to 0.74% (Jun-26)', unit: 'Gross and net NPA (% of advances)', x: [...AKn.map(r => r.fy), 'Q1FY27'], series: [{ name: 'GNPA', values: [...AKn.map(r => r.gnpa), Q1.gnpa], fmt: 'n2' }, { name: 'NNPA', values: [...AKn.map(r => r.nnpa), Q1.nnpa], fmt: 'n2' }], labels: 'all', min: 0, max: 8, source: 'Q4FY23-Q4FY26 presentations; Q1FY27 presentation p22 (FY22-FY23 computed from NPA tables)' },
      { type: 'column', title: 'Loan losses: ~3% of advances (FY18-20) to under 1%', unit: 'Provisions ÷ average net advances (%)', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', source: 'Company, Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Deposits: ₹63,278 cr (FY21) to ₹1,22,587 cr (Jun-26)', unit: 'Deposits (₹ \'000 crore); Q1FY27 at June', x: [...AKd.map(r => r.fy), 'Q1FY27'], series: [{ name: 'Deposits', values: [...AKd.map(r => Math.round(r.deposits / 100) / 10), Math.round(Q1.deposits / 100) / 10], fmt: 'n1' }], labels: 'all', highlight: 'Q1FY27', source: 'Company presentations, Screener.in' },
      { type: 'line', title: 'ROE from 5% (FY21) to 19% (FY26); ROA ~2%', unit: 'ROE and ROA on total assets (%)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }, { name: 'ROA', ref: 'fin.roa', fmt: 'pct' }], labels: 'ends', min: 0, max: 22, source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: ${n2(fwdPbNow)}x now vs ${n2(MX.exact21)}x median since 2021`, unit: `Price ÷ next-but-one March book (x); orange = our ${pbMult}x`, x: fwdChart.map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, lines: [{ v: MX.exact21, text: `Median since 2021: ${n2(MX.exact21)}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book value per share (bonus-adjusted); GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (targets standing on 30-Sep-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes (Feb-Jul 2026) via PL, BOB Capital, Business Today, Whalesbook and Trendlyne; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.spread, P3.quality, P4.funding, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

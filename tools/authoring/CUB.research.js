// City Union Bank report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in CUB.ctx.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./CUB.ctx');
const { F, V, C, SG, n0, n1, n2, pc, pc1, price, pbMult, bvSep28, MX, fwdChart, fwdPbNow, trailPb, rating, ST, Q1, AK, mv, tpMed, tpHi, tpLo, postTp, postMult } = X;
const P2 = require('./CUB.part2'), P3 = require('./CUB.part3'), P4 = require('./CUB.part4'), P5 = require('./CUB.part5'), P6 = require('./CUB.part6');

const cover = {
  headline: 'A 122-year-old bank that never lost money is growing again; the re-rating is mostly priced, the rule still leaves room',
  lead: `City Union Bank (CUB), a Tamil Nadu bank that lends small, secured loans to MSMEs and against gold, grew advances 25% and deposits 21% in the year to Jun-2026 while gross NPAs fell to 1.73% (2.99% a year earlier): Q1FY27 profit rose 25% to a record ₹383 cr, ROA 1.57%, ROE 14.4%. A new MD & CEO (R. Vijay Anandh, from 1-May-2026) guides growth 2-3% above the industry. The street values CUB on **P/B (1.7-2.2x FY28E or Sep-28E adjusted book)**. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E at a ~14% ROE. The house rule (own ${MX.house}x forward P/B median since 2021 × the bank set's ${pc1(MX.set21)} re-rating) gives **${pbMult}x Sep-28E book of ₹${n0(bvSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}**, just above the BUY line. Street median ₹${n0(tpMed)} (range ₹${n0(tpLo)}-${n0(tpHi)}). We flag that the factor is a sector re-rating CUB has already shared (${pc1(MX.self.moveTrail)}); on its post-Apr-2025 window the rule gives ${postMult}x = ₹${n0(postTp)}. Intrinsic checks are lower (justified P/B ₹${n0(mv('jpb').value)}, residual income ₹${n0(mv('ri').value)}). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Growth is back, and it is secured', p: `Net advances +25% YoY to ₹${n0(Q1.netAdvances)} cr (+26% in FY26, the fastest in 13 years) after 4-14% a year in FY20-FY25. MSME is ~37% of loans and gold ~31% (average LTV ${n1(Q1.goldLtv)}%). We model {{F.aumGrowth.0|pct}} / {{F.aumGrowth.1|pct}} / {{F.aumGrowth.2|pct}}; Q1 grew only 1.5% QoQ as MSME utilisation dipped.` },
    { h: 'The asset-quality clean-up is done', p: `GNPA ${Q1.gnpa}% and NNPA ${Q1.nnpa}% (5.1% / 3.0% in FY21); recoveries above slippages for ~10 quarters; SMA book ${Q1.smaTotal}% vs 10.8% in Sep-2024. Provisions are ~0.5% of advances; we hold {{F.creditCost.0|pct}}. The tailwind from falling losses is largely used up.` },
    { h: 'Returns are capped by capital, not risk', p: `ROA ~1.5% but ROE only 13-14% because Tier-I capital is ${Q1.tier1}%. Margins (company NIM ${Q1.nimCo}%) are guided to 3.65-3.70% as deposit costs rise; CASA has slipped to ${Q1.casaRatio}%. We forecast ROE {{F.roe.0|pct}} → {{F.roe.2|pct}}.` },
    { h: 'Valuation: fair on fundamentals, cheap only against the re-rated set', p: `₹${n0(price)} is ${n2(trailPb)}x trailing and ${n2(fwdPbNow)}x FY28E book, above CUB's own ${MX.house}x median forward P/B since 2021 after a ~49% rise in the 12 months to 29-Jul-2026 (Prabhudas Lilladher). The rule adds the peer set's re-rating to that median and lands at {{dcf.tp|inr}}, inside the broker range; justified P/B (₹${n0(mv('jpb').value)}) says the price already pays for a ~{{dcf.impliedRoe|pct0}} long-run ROE.` },
  ],
  keyRows: [['Net advances (₹ cr)', 'aum', 'num'], ['Advances growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NII ÷ avg advances', 'nim', 'pct'], ['Credit cost', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA (on assets)', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'GREEN' },
    { k: 'Predictability', v: 'GREEN' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): MSME growth after Q1\'s utilisation dip; fee recovery; NIM vs the 3.65-3.70% guide.',
    'ECL transition from 1-Apr-2027: CUB estimates ~0.45% of loans (~65bp of capital).',
    'The new CEO\'s first full year: delivery on "2-3% above industry" growth and 1.60-1.65% exit ROA.',
    'Gold prices and the RBI\'s gold-loan rules (31% of the book).',
    'Use (or not) of the ₹500 cr QIP enabling resolution approved at the 14-Aug-2026 AGM.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const QN = SG.quarterly.find(q => q.q === 'Q1FY27');
const keys = SG.keys, names = SG.names;
const AKd = AK.filter(r => r.deposits);
const AKn = AK.filter(r => r.gnpa != null && r.fy >= 'FY20');
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Net advances: slow for five years, +26% in FY26', unit: 'Net advances at March (₹ \'000 crore)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'Advances', ref: 'fin.aum', scale: 0.001, fmt: 'n1' }], labels: 'all', source: 'Q4FY26 presentation (15-year table); GAM estimates FY27-29E' },
      { type: 'hbar', title: 'MSME 37%, gold (agri + non-agri) ~31%', unit: 'Share of gross advances, Jun-2026 (%)', x: keys.map(k => names[k]), series: [{ name: 'Share', values: keys.map(k => Math.round(QN[k] / QN.total * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation p22' },
    ] },
    { pair: [
      { type: 'line', title: 'GNPA: 5.1% (FY21) to 1.73% (Jun-26)', unit: 'Gross and net NPA (% of advances)', x: [...AKn.map(r => r.fy), 'Q1FY27'], series: [{ name: 'GNPA', values: [...AKn.map(r => r.gnpa), Q1.gnpa], fmt: 'n2' }, { name: 'NNPA', values: [...AKn.map(r => r.nnpa), Q1.nnpa], fmt: 'n2' }], labels: 'all', min: 0, max: 6, source: 'Q4FY26 presentation p8; Q1FY27 presentation p27' },
      { type: 'column', title: 'Loan losses: 2.3% of advances (FY20) to ~0.5%', unit: 'Provisions ÷ average net advances (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', source: 'Company, Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Deposits +23% in FY26, +21% YoY in Q1', unit: 'Deposits (₹ \'000 crore); Q1FY27 at June', x: [...AKd.map(r => r.fy), 'Q1FY27'], series: [{ name: 'Deposits', values: [...AKd.map(r => Math.round(r.deposits / 100) / 10), Math.round(Q1.deposits / 100) / 10], fmt: 'n1' }], labels: 'all', highlight: 'Q1FY27', source: 'Company presentations, Screener.in' },
      { type: 'line', title: 'ROE stuck at 12-14%; ROA ~1.5%', unit: 'ROE and ROA on total assets (%)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }, { name: 'ROA', ref: 'fin.roa', fmt: 'pct' }], labels: 'ends', min: 0, max: 18, source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: ${n2(fwdPbNow)}x now vs a ${MX.house}x median since 2021`, unit: `Price ÷ next-but-one March book (x); orange = our ${pbMult}x`, x: fwdChart.map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, lines: [{ v: MX.house, text: `Median since 2021: ${MX.house}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book value per share (bonus-adjusted); GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (29-Jul-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes (29-Jul-2026) via PL, DSIJ and Trendlyne; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.spread, P3.quality, P4.funding, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

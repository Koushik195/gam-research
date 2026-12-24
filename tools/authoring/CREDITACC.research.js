// CreditAccess Grameen report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, franchise and AUM mix, spread and NIM, asset quality, funding, capital, ROA tree, moat, Q1FY27 and
// guidance, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary, statement notes).
// Shared inputs in CREDITACC.ctx.js. Forecast and valuation figures are live tokens ({{...}}) that follow
// assumptions.json. As of 30-Sep-2026.
const X = require('./CREDITACC.ctx');
const { F, V, C, SG, n0, n1, pc, price, pbMult, bvSep28, pbAll, pbPre, pbPost, setMove, fwdPbChart, fwdPbNow, rating, ST, Q1, QK, mv, underwrite, tpMed, ASOF_TXT } = X;
const P2 = require('./CREDITACC.part2'), P3 = require('./CREDITACC.part3'), P4 = require('./CREDITACC.part4'), P5 = require('./CREDITACC.part5'), P6 = require('./CREDITACC.part6');

const cover = {
  headline: 'The microfinance cycle has turned and CreditAccess came through it profitable; at 1.8x forward book the price is about right, not cheap',
  lead: `CreditAccess Grameen lends small collateral-free loans to ${Q1.borrowersLakh} lakh rural women through ${n0(Q1.branches)} branches, mostly in Karnataka, Maharashtra and Tamil Nadu (₹${n0(Q1.aum)} cr AUM, ${Q1.rfShare}% now individual "retail finance" loans). The FY25-FY26 industry stress took credit cost to 7.7% and 6.7% and ROE to 7.7% and 10.7% (company basis; our engine basis in the table below differs slightly), but it never made a loss; in Q1FY27 credit cost fell to ${Q1.creditCostPctNonAnn}% for the quarter and ROE reached ${Q1.roeCo}%. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E and ROE of ~18-19%. Applying **${pbMult}x to Sep-28E book of ₹${n0(bvSep28)}** (its ${pbAll}x forward P/B median since 2021 × the ${pc(setMove)} move of its peer lenders) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}**. The stock de-rated when the stress began; on the post-stress window we would underwrite **~₹${n0(underwrite.tp)}**, also a HOLD. All seven brokers are positive (median ₹${n0(tpMed)}). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The cycle has turned', p: `Every flow measure is back to normal: PAR 15+ accretion ~${Q1.par15AccretionBps}bp a month, X-bucket collection efficiency ${Q1.xBucketCe}%, GNPA ${Q1.gnpa}% (4.70% a year earlier), quarterly credit cost ${Q1.creditCostPctNonAnn}% from 2.23%. Q1FY27 PAT was ₹${Q1.pat} cr, eight times a year earlier, and management kept FY27 guidance (AUM +20-25%, credit cost 3-4%, ROE 16-20%).` },
    { h: 'A low-cost operator that stays profitable through shocks', p: `Opex of ~4.5-5% of AUM on ~₹60,000 group loans, weekly contact and conservative provisioning (Stage 3 from 60 days) let CreditAccess earn a positive ROE in Covid (4.9%) and the FY25 stress (7.7%), and 18-25% in normal years. Capital is ample (CRAR ${Q1.crar}%) and the ₹50,000 cr AUM plan for 2028 needs no equity.` },
    { h: 'But peak returns will be handed back', p: `Management plans ~100bp of rate cuts in FY27 if credit cost holds, aiming for a through-cycle ROA of ~4.5% and ROE of 18-20%, not Q1's ${Q1.roaCo}% and ${Q1.roeCo}%. Karnataka is still ~29% of AUM, retail finance is young, and the promoter has been reported to be seeking an exit since 2024 (a 2.28% block on 6-Aug-2026; no deal for control announced). We model ROE {{F.roe.0|pct0}} → {{F.roe.2|pct0}} and credit cost of 3.0-3.3%, below the street on profit.` },
    { h: 'Valuation: fair on the rule, the post-stress window and the cross-checks', p: `At ₹${n0(price)} (after a fall from ₹1,593 on 31-Jul) the stock trades at ${n1(fwdPbNow)}x our FY28E book. The rule gives ${pbMult}x Sep-28E book = {{dcf.tp|inr}}; P/E (₹${n0(mv('pe').value)}), justified P/B (₹${n0(mv('jpb').value)}) and residual income (₹${n0(mv('ri').value)}) agree within ~₹100. The price implies a ~{{dcf.impliedRoe|pct0}} long-run ROE, close to our 18%. The street's 2.5x FY28E book needs the pre-stress multiple back.` },
  ],
  keyRows: [['AUM (₹ cr)', 'aum', 'num'], ['AUM growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NIM', 'nim', 'pct'], ['Credit cost', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA (on assets)', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether credit cost stays near Q1\'s level and whether management lifts FY27 guidance after "one more quarter".',
    'The planned lending-rate cuts (~50bp in Q3FY27, ~50bp in Q4FY27): their timing and size set the FY28E margin.',
    'The promoter\'s exit: any agreement for the 64-66% stake, or further block sales.',
    'State-level events in Karnataka, Maharashtra and Tamil Nadu (~68% of AUM), and any revision of the industry guardrails.',
    'Retail finance seasoning: PAR and Stage 2/3 as the individual-loan book (from 7% to 21% of AUM in a year) ages.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const AKs = C.annualKpis;
const aumX = [...AKs.map(k => k.fy), 'Q1FY27', ...F.years], aumV = [...AKs.map(k => k.aum), Q1.aum, ...F.aum].map(v => Math.round(v / 100) / 10);
const QN = SG.quarterly.find(q => q.q === 'Q1FY27');
const mix = SG.lines.map(l => [l.name, Math.round(QN[l.key] / QN.total * 1000) / 10]).sort((a, z) => z[1] - a[1]);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'AUM: one flat year in the stress, then growth again', unit: 'AUM at March (₹ \'000 crore); Q1FY27 = Jun-2026; FY27-29E GAM', x: aumX, series: [{ name: 'AUM', values: aumV, fmt: 'n1' }], labels: 'all', highlight: 'Q1FY27', source: 'Company presentations; GAM estimates' },
      { type: 'hbar', title: 'Group loans are still ~80% of the book', unit: 'Share of AUM, Jun-2026 (%)', x: mix.map(m => m[0]), series: [{ name: 'Share', values: mix.map(m => m[1]), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation p41' },
    ] },
    { pair: [
      { type: 'column', title: 'Credit cost back to normal after two hard years', unit: 'Credit cost, % of average AUM (company basis); FY21-FY26 annual', x: AKs.map(k => k.fy), series: [{ name: 'Credit cost', values: AKs.map(k => k.creditCostCo), fmt: 'n1' }], labels: 'all', min: 0, source: 'Company presentations' },
      { type: 'column', title: `Quarterly credit cost: 2.23% to ${Q1.creditCostPctNonAnn}% in a year`, unit: 'Credit cost for the quarter, % of AUM (not annualised)', x: QK.map(q => q.q), series: [{ name: 'Credit cost', values: QK.map(q => q.ccNonAnn), fmt: 'n2' }], labels: 'all', highlight: 'Q1FY27', min: 0, source: 'Company presentations' },
    ] },
    { pair: [
      { type: 'column', title: 'ROE never went negative', unit: 'ROE (%), company basis; Q1FY27 annualised', x: [...AKs.map(k => k.fy), 'Q1FY27'], series: [{ name: 'ROE', values: [...AKs.map(k => k.roeCo), Q1.roeCo], fmt: 'n1' }], labels: 'all', highlight: 'Q1FY27', min: 0, source: 'Company presentations' },
      { type: 'line', title: 'Our ROE path: ~18-19%, above the cost of equity', unit: `ROE (%); red line = our ${n1(V.ke)}% cost of equity`, x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 30, lines: [{ v: V.ke, text: `Cost of equity ${n1(V.ke)}%`, color: '#b4232a' }], source: 'Screener.in; GAM estimates (engine basis)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: ${pbPre}x before the stress, ${pbPost}x since; ${n1(fwdPbNow)}x on 30-Sep`, unit: `Price ÷ next full-year book (x); orange line = our ${pbMult}x; last point = ${ASOF_TXT} close`, x: fwdPbChart.map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPbChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: pbAll, text: `Median since 2021: ${pbAll}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book value per share; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (May-Jul 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)', 'GAM (underwrite)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp, underwrite.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and summaries dated 10-May to 28-Jul 2026 (standing on 30-Sep), GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.spread, P3.quality, P4.funding, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

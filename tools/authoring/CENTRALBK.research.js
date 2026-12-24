// Central Bank of India report, part B: cover, story in charts, and the merger of part2-6b (business, history, industry,
// tailwind test, loan book, spread and NIM, asset quality, deposits and funding, capital and the government stake, ROA
// tree, moat, Q1FY27 and guidance, earnings quality, ownership, governance, forecasts, street, valuation, verdict,
// glossary, statement notes). Shared inputs in CENTRALBK.ctx.js. Forecast and valuation figures are live tokens.
const X = require('./CENTRALBK.ctx');
const { F, V, SG, AK, QK, n0, n1, n2, x2, pc, pc1, price, pbMult, bvSep28, PB22, fwdPb, fwdPbNow, trailPbNow, pabvCo, rating, ST, Q1, mv, set22, mps, gov, tpMed } = X;
const P2 = require('./CENTRALBK.part2'), P3 = require('./CENTRALBK.part3'), P4 = require('./CENTRALBK.part4'), P5 = require('./CENTRALBK.part5'), P6 = require('./CENTRALBK.part6');

const cover = {
  headline: 'A cleaned-up state bank at two-thirds of book: the turnaround is real, the price assumes it is not, but recoveries, ECL and a 6% government sell-down limit the upside',
  lead: `Central Bank of India is a ₹3.47 lakh crore-advances state-owned bank with ₹4.79 lakh crore of deposits (46.6% CASA) and 4,605 branches, 65% of them rural or semi-urban. It lost money every year from FY16 to FY21 and was under the RBI's Prompt Corrective Action from June 2017 to September 2022; gross NPAs have since fallen from 14.8% (Mar-22) to 2.6% (Jun-26) and ROE has risen to ~13%. The government sold 8% in a May-2026 offer for sale at ₹31 and still owns ${n1(gov)}%, against the 75% maximum the listing rules allow. **Broker coverage is thin**: the only dated call we found is HDFC Securities' retail desk (fair value ₹44, Feb-2026). We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E and ROE of ~11-13%. Applying **${pbMult}x to Sep-28E book of ₹${n1(bvSep28)}** (its own ${n2(PB22.med)}x median forward P/B since Apr-2022, the turnaround window, × the PSU-bank set's ${pc1(set22.move)} move over the same window) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The cross-checks agree the stock is below value (justified P/B ₹${n0(mv('jpb').value)}, residual income ₹${n0(mv('ri').value)}, P/E ₹${n0(mv('pe').value)}). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The clean-up is done', p: `Gross / net NPAs ${AK.FY22.gnpa}% / ${AK.FY22.nnpa}% at Mar-22 → ${QK.at(-1).gnpa}% / ${QK.at(-1).nnpa}% at Jun-26, provision coverage ~96% (incl. technical write-offs), CET1 ${AK.FY22.cet1}% → ${QK.at(-1).cet1}%. Slippages were 0.29% of advances in Q1FY27 and the restructured book is ₹3,818 cr (~1.1%). This is no longer a PCA bank; it now grows faster than the system (advances +28.6% YoY in Q1).` },
    { h: 'But a third of profit is not repeatable', p: `FY26 other income of ₹6,316 cr (standalone) included ₹2,921 cr of "other receipts", mostly recoveries from written-off loans (₹2,100 cr), and ₹1,162 cr of treasury gains; in Q1FY27 both fell and other income dropped 44%. Expected-credit-loss rules from 1-Apr-2027 need another ₹3,000-3,500 cr of provisions. We forecast FY28E profit (₹{{F.pat.1|num}} cr) below FY27E (₹{{F.pat.0|num}} cr) for these reasons.` },
    { h: 'The price already discounts most of that', p: `At ₹${n2(price)} the stock trades at ${n2(trailPbNow)}x Jun-26 book on Screener (${n2(pabvCo)}x the bank's own book less net NPAs) and ${n2(fwdPbNow)}x our FY28E book, against ${n2(PB22.med)}x since Apr-2022 and ~1.4x at the 2024 peak. At ROE of ~12% and a 13.7% cost of equity, a fair multiple is ~0.75x, the same as our rule-based multiple.` },
    { h: 'The supply overhang is the catch', p: `To reach 25% public shareholding the government must sell ~${n1(mps.sellPct)}% more (~${n0(mps.sellShares)} cr shares, ~₹${n0(mps.sellValue)} cr at today's price) or the bank must issue ~${n0(mps.qipShares)} cr new shares (${n1(mps.qipPct)}% dilution, ~${n1(Math.abs(mps.bvDil))}% lower book per share, as new shares would be issued below book). The 1-Aug-2026 deadline has passed without compliance; we found no dated notice of a further extension. The May OFS came 8.6% below the market price.` },
  ],
  keyRows: [['Advances (₹ cr)', 'aum', 'num'], ['Advances growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NII ÷ avg advances', 'nim', 'pct'], ['Credit cost', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether write-off recoveries and treasury income recover from Q1\'s ₹500 cr, and the slippage ratio (guided below 0.25% a quarter).',
    'The next government sell-down (OFS) or a QIP to reach 75%, and any extension of the 1-Aug-2026 minimum-public-shareholding deadline.',
    'Expected-credit-loss provisioning from 1-Apr-2027: ₹1,525 cr made of ₹4,500-5,000 cr needed; whether it is staggered (management: up to five years) or taken at once (~80bp of capital).',
    'Repo-rate moves: deposits are 47% CASA and largely repriced, while advances reprice faster.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const AN = [...SG.annual, ...SG.quarterly.map(q => ({ ...q, fy: q.q }))];
const KP = [...['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => ({ k: y, ...AK[y] })), { k: 'Jun-26', ...QK.at(-1) }];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Net advances doubled in four years', unit: 'Net advances at March (₹ \'000 crore); FY27-29E GAM', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Advances', ref: 'fin.aum', scale: 0.001, fmt: 'num' }], labels: 'all', source: 'FY26 presentation p22; GAM estimates' },
      { type: 'stacked', title: 'Corporate is the fastest-growing book again', unit: 'Gross domestic advances by sector (₹ \'000 crore)', x: AN.map(r => r.fy), series: [
        { name: 'Retail', values: AN.map(r => Math.round(r.retail / 100) / 10), fmt: 'n1' }, { name: 'Agriculture', values: AN.map(r => Math.round(r.agri / 100) / 10), fmt: 'n1' },
        { name: 'MSME', values: AN.map(r => Math.round(r.msme / 100) / 10), fmt: 'n1' }, { name: 'Corporate', values: AN.map(r => Math.round(r.corporate / 100) / 10), fmt: 'n1', color: '#7a5195' },
      ], minLabel: 25, source: 'Corporate presentation p13 (30-Sep-2026); Q1FY27 presentation p27' },
    ] },
    { pair: [
      { type: 'line', title: 'Gross NPAs 14.8% → 2.6%; net NPAs below 0.5%', unit: '% of advances', x: KP.map(r => r.k), series: [{ name: 'Gross NPA', values: KP.map(r => r.gnpa), fmt: 'pct' }, { name: 'Net NPA', values: KP.map(r => r.nnpa), fmt: 'pct' }], labels: 'all', min: 0, max: 16, source: 'FY26 presentation p22; Q1FY27 presentation p20' },
      { type: 'column', title: 'Credit cost: down to ~0.6%; ECL lifts it in FY28E', unit: 'Provisions (ex-tax) ÷ average advances (%); FY27-29E GAM', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', min: 0, max: 2.5, source: 'Company presentations; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Capital rebuilt: CET1 11.5% → 16.5%', unit: 'CET1 ratio (%)', x: KP.map(r => r.k), series: [{ name: 'CET1', values: KP.map(r => r.cet1), fmt: 'pct' }], labels: 'all', min: 0, max: 20, highlight: 'Jun-26', source: 'Corporate presentation p5; Q1FY27 presentation p25' },
      { type: 'line', title: 'ROE back to ~12-13%, and roughly flat from here', unit: 'ROE and ROA on total assets (%), consolidated', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }, { name: 'ROA', ref: 'fin.roa', fmt: 'pct' }], labels: 'ends', min: -32, max: 16, source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: ${n2(fwdPbNow)}x now vs ${n2(PB22.med)}x median since Apr-2022`, unit: `Price ÷ next full-year book (x); orange line = our ${pbMult}x`, x: fwdPb.filter(x => x[0] >= '2018-04-01').map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPb.filter(x => x[0] >= '2018-04-01').map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, min: 0, lines: [{ v: Math.round(PB22.med * 100) / 100, text: `Median since Apr-2022: ${x2(PB22.med)}` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book per share; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the one dated street call', unit: `₹ per share; CMP ₹${n2(price)}`, x: [...ST.map(s => 'HDFC Securities (Feb-26)'), 'GAM bear', 'GAM (base)', 'GAM bull'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), X.M.forecast.scenarios.bear.tp, V.tp, X.M.forecast.scenarios.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'HDFC Securities via HDFC Sky (4-Mar-2026); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.spread, P3.quality, P3.funding, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

// Home First Finance report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, franchise and AUM mix, spread and NIM, asset quality, funding, capital and the QIP, ROA tree, moat,
// Q1FY27 and guidance, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary,
// statement notes). Shared inputs in HOMEFIRST.ctx.js; multiples in HOMEFIRST.mult.js. As of 30-Sep-2026.
const X = require('./HOMEFIRST.ctx');
const { F, V, C, SG, n0, n1, n2, pc, pc1, price, pbMult, bvSep28, fwdPbNow, trailPb, rating, ST, Q1, mv, P, shortName, factor, ownMed, ownMedRule, ruleTp, ruleUp, MU, CONS } = X;
const P2 = require('./HOMEFIRST.part2'), P3 = require('./HOMEFIRST.part3'), P4 = require('./HOMEFIRST.part4'), P5 = require('./HOMEFIRST.part5'), P6 = require('./HOMEFIRST.part6');
const ke = V.ke, jpbV = mv('jpb').value, riV = mv('ri').value, peV = mv('pe').value;

const cover = {
  headline: `A first-rate affordable-housing lender whose sector has de-rated by ${Math.abs(Math.round(factor))}%: our rule gives ₹${n0(V.tp)} against a ₹${n0(price)} price. We initiate at ${rating}, close to fair value.`,
  lead: `Home First Finance (HomeFirst) lends ₹12 lakh home loans to first-time buyers earning under ₹50,000 a month, 68% of them salaried, across 175 branches in 13 states. It grows ~25% a year, earns a return on assets of ~4% (Q1FY27: 4.2%) and keeps gross Stage 3 loans at 1.8%. The Apr-2025 QIP (₹1,250 cr at ₹970, ${n1(X.dilutionPct)}% more shares) left it with 42.6% capital adequacy, so ROE fell from 16.5% to 14.5% and rebuilds only as leverage returns. The street values HFCs on **P/B on FY28E book** (2.6x, targets ₹${n0(CONS.loTp)}-${n0(CONS.hiTp)}). Our rule: HomeFirst's own forward P/B median since Apr-2021, on a QIP-neutral basis (${n2(ownMed)}x), × the housing-finance set's ${pc1(factor)} move against its five-year medians = **${pbMult}x Sep-28E book of ₹${n1(bvSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}.** Without the QIP adjustment the rule gives ${n1(MU.MULT_RULE.base)}x and ₹${n0(ruleTp)} (${pc1(ruleUp)}, HOLD). Justified P/B (₹${n0(jpbV)}), P/E (₹${n0(peV)}) and residual income (₹${n0(riV)}) all sit between ₹970 and ₹1,100: **the value we would underwrite is ~₹1,050-1,100, about today's price**. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A real franchise: high-yield, granular, still growing ~25%', p: `AUM ₹16,938 cr (+25.7% yoy) in Jun-2026; record disbursements of ₹1,628 cr in Q1; average ticket ₹12.1 lakh; 88% of borrowers now have a credit history. Portfolio yield 13.1% against a 7.8% cost of borrowing: a 5.3% spread that management guides at 5.00-5.25%. ROA ${n1(Q1.roa)}% is among the best of any Indian housing lender.` },
    { h: 'But the QIP capital caps ROE in the mid-teens for years', p: `Equity rose 73% in FY26 (QIP plus profit); CRAR is 42.6% against a 15% minimum and debt only ~2.4x equity. ROE was 16.5% in FY25, 15.7% in FY26 and 14.5% in Q1FY27. We model {{F.roe.0|pct}} → {{F.roe.2|pct}} by FY29E, around our ${n1(ke)}% cost of equity plus 2-3 points: good, not exceptional.` },
    { h: `The whole HFC group has de-rated, HomeFirst with it`, p: `On ${X.ASOF_TXT} the five HFCs with five years of history traded at a median ${pc1(factor)} to their own five-year P/B medians (Aavas ${pc(P.AAVAS.move)}, Aptus ${pc(P.APTUS.move)}, Can Fin ${pc(P.CANFINHOME.move)}). HomeFirst trades at ${n2(trailPb)}x trailing book (${pc(P.HOMEFIRST.move)} vs its own five-year median) and ${n2(fwdPbNow)}x our FY28E book. Our rule applies that sector move to the stock's own history; the street's 2.6x FY28E does not.` },
    { h: `Rule says ${rating}; the cross-checks say fairly priced`, p: `${pbMult}x Sep-28E book gives {{dcf.tp|inr}}. The rule as written without the QIP adjustment gives ₹${n0(ruleTp)}; P/E (${X.peMult}x Sep-28E EPS) ₹${n0(peV)}; justified P/B ₹${n0(jpbV)}; residual income ₹${n0(riV)}. The street's median ₹${n0(CONS.medianTp)} needs ${n1(CONS.medianTp / bvSep28)}x Sep-28E book: the stock's own QIP-neutral median (${n2(ownMed)}x) with no allowance for the sector de-rating, while every listed peer but PNB Housing trades below its own history.` },
  ],
  keyRows: [['AUM (₹ cr)', 'aum', 'num'], ['AUM growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NIM (on AUM)', 'nim', 'pct'], ['Credit cost (% of AUM)', 'creditCost', 'n2'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA (on assets)', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'GREEN' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): AUM growth against the ~25% guide, opex back toward 2.6-2.7% of assets, and spreads against the 5.00-5.25% band.',
    'Appointment of a new CFO (Nutan Patwari stepped down on 31-Aug-2026; the board said it would "conclude the CFO appointment soon").',
    'Leverage rebuilding: every 0.5x of extra assets to equity adds ~2 points of ROE at today\'s ROA; watch CRAR fall from 42.6%.',
    'A sector re-rating: HFC multiples are well below their five-year medians; a turn in rates or credit sentiment would lift the whole group.',
    'Balance-transfer (BT-out) attrition: 4.5% annualised in Q1, a multi-quarter low; a rise would signal banks moving down-market.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const AK = C.annualKpis.filter(k => k.fy >= 'FY20'), ST8 = SG.states.rows;
const hfcPb = [...X.HFC_ALL, 'HOMEFIRST'].map(s => P[s]).sort((a, c) => c.pb - a.pb);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'AUM: ₹3,600 cr to ₹15,900 cr in six years', unit: 'AUM at March (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'AUM', ref: 'fin.aum', fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p46; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Gujarat is still 29% of the book; new states grow fastest', unit: 'Share of gross loan assets, Mar-2026 (%)', x: ST8.map(r => r[0]), series: [{ name: 'Share', values: ST8.map(r => r[2]), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation p12' },
    ] },
    { pair: [
      { type: 'line', title: 'ROE: 16.5% before the QIP, mid-teens after', unit: `Return on average equity (%); red line = our ${n1(ke)}% cost of equity`, x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 20, lines: [{ v: ke, text: `Cost of equity ${n1(ke)}%`, color: '#b4232a' }], source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Gross Stage 3 loans: steady at 1.6-1.8% since FY23', unit: 'Gross Stage 3 ÷ loans (%), at March', x: AK.map(k => k.fy), series: [{ name: 'Gross Stage 3', values: AK.map(k => k.gnpa), fmt: 'n1' }], labels: 'all', source: 'Q1FY27 presentation p46 (FY22 onward on the Nov-2021 RBI definition)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Housing-finance P/B at the 30-Sep-2026 close', unit: 'Trailing P/B (x), exact book; FY26 ROE in brackets', x: hfcPb.map(p => `${shortName(p.s)} (${n1(p.roe)}%)`), series: [{ name: 'P/B', values: hfcPb.map(p => Math.round(p.pb * 100) / 100), fmt: 'x' }], labels: 'all', highlight: `Home First Finance (${n1(P.HOMEFIRST.roe)}%)`, source: 'Screener.in book value and NSE closes, GAM Research' },
      { type: 'hbar', title: `HFCs vs their own five-year P/B medians: median ${pc1(factor)}`, unit: 'P/B at 30-Sep-2026 vs own median since 30-Sep-2021 (%)', x: [...MU.PB5.rows.map(r => shortName(r.s)), 'Home First Finance'], series: [{ name: 'Move', values: [...MU.PB5.rows.map(r => Math.round(r.move * 10) / 10), Math.round(P.HOMEFIRST.move * 10) / 10], fmt: 'n1' }], labels: 'all', highlight: 'Home First Finance', source: 'Screener.in, GAM Research (HOMEFIRST.mult.js)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: ${n1(MU.HPB.max)}x at the peak, about 2x now (${n2(fwdPbNow)}x on FY28E book at 30-Sep)`, unit: `Price ÷ next full-year book (x); blue = as traded, second line = QIP-neutral; orange line = our ${pbMult}x`, x: X.fwdPbNeu.map(x => x[0]), series: [{ name: 'Forward P/B (as traded)', values: MU.sPb.map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }, { name: 'QIP-neutral', values: X.fwdPbNeu.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: ownMed, text: `QIP-neutral median: ${n2(ownMed)}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book per share (actual, then GAM FY27-28E)' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Jul-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and Trendlyne summaries (28-29 Jul 2026), GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.spread, P3.quality, P4.funding, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

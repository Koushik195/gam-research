// Aavas Financiers report, part B: cover, story in charts, and the merger of part2-6 (business, history and the CVC deal,
// industry, tailwind test, franchise and mix, spread and NIM, asset quality, funding, capital, ROA tree, leadership change and
// NHB review, moat, Q1FY27 and guidance, earnings quality, ownership, governance, forecasts, street, valuation, verdict,
// glossary, statement notes). Shared inputs in AAVAS.ctx.js. Forecast and valuation figures are live tokens. As of 30-Sep-2026.
const X = require('./AAVAS.ctx');
const { F, V, C, SG, n0, n1, n2, pc, price, pbMult, bvSep28, OWN, FAC, SENS, fwdPb, fwdPbNow, trailPb, rating, ST, CONS, Q1, mv, P, HFC, shortName, offer, offerDisc, hi26 } = X;
const P2 = require('./AAVAS.part2'), P3 = require('./AAVAS.part3'), P4 = require('./AAVAS.part4'), P5 = require('./AAVAS.part5'), P6 = require('./AAVAS.part6');
const ke = V.ke, post = SENS.find(r => /rating watch/.test(r.label)), r12 = SENS.find(r => /Last 12 months/.test(r.label));

const cover = {
  headline: `A pristine rural home-loan book at its cheapest in five years, because four top managers left and the regulator came calling. The P/B rule says ${rating}; we would underwrite less, but still see upside.`,
  lead: `Aavas Financiers lends ₹10 lakh home and property loans to self-employed families in small-town Rajasthan, Gujarat, Madhya Pradesh and Maharashtra. Its book is among the cleanest in Indian lending (gross NPA ${Q1.gnpa}%, lifetime write-offs ~12bp), its ROA is ~3.2% and it is barely geared (equity 22% of AUM). In 2025 CVC bought control at ₹1,635 a share and ran an open offer at ₹${n2(offer)}; today the stock is ${pc(offerDisc)} below that price. Between April and July 2026 the MD & CEO, CFO, CRO and business head all left, ICRA and CARE put the AA rating on watch, and in September NHB levied a ₹1.09 cr penalty after a refinance audit. The street values HFCs on **P/B**. Applying **${pbMult}x to Sep-28E book of ₹${n0(bvSep28)}** (the stock's own ${OWN.FROM.med}x median forward P/B since Apr-2021, cut by the ${pc(FAC.pb5)} de-rating of listed housing-finance companies) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}**. That rule ignores the stock-specific discount: on the post-watch multiple (${post.mult}x) the value is ~₹${n0(post.tp)} (${pc(post.up)}), still a BUY, and that is the number we would underwrite. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A credit franchise that has never had a bad year', p: `Gross NPA ${Q1.gnpa}% and net ${Q1.nnpa}% (Jun-26), 1+ DPD ${Q1.dpd1plus}%, credit cost 10-45bp of assets every year since FY21 (incl. Covid), lifetime write-offs ~₹51 cr on ~₹42,500 cr lent. Borrowers have no salary slips; Aavas underwrites cash incomes in person through 440 branches, 80%+ in Tier 3+ towns, at ~55% loan-to-value. That is hard to copy quickly.` },
    { h: 'But growth slowed, costs rose, and then management left', p: `AUM growth fell from 25% (FY23) to 15% (FY26); loan volumes were flat in FY26 despite 38 new branches, and cost-to-income rose to ~45%. The MD & CEO resigned on 20-Apr-2026, the business head on 1-May, the CFO and CRO by end-June. A new CEO (Manu Singh) is in place with RBI approval; CFO and CRO are interim. Q1FY27 was encouraging (disbursement +41%, PAT +23%), but it is one quarter.` },
    { h: 'The NHB matter: small money, big signal', p: `NHB's thematic refinance audit ended (so far) with ₹1.09 cr of penal charges and ~₹12.24 cr of refinance to repay: 0.2% of a year's profit and 0.08% of borrowings. The company "strongly refuted" June media reports about the audit; what NHB found is not public. CARE keeps the rating on watch until there is "more clarity". We treat it as a governance amber flag, not a solvency issue.` },
    { h: `Valuation: ${n1(fwdPbNow)}x forward book, half its five-year median`, p: `Aavas traded at a ${OWN.FROM.med}x median forward P/B since Apr-2021 (peak ${X.peak[1]}x in Feb-2022); today ${n1(fwdPbNow)}x FY28E book and ${n1(trailPb)}x trailing, for a ${n1(F.roe[0])}-${n1(F.roe[2])}% ROE. Listed HFCs as a group are ${pc(FAC.pb5)} below their own medians; Aavas is ${pc(P.AAVAS.pbVs5)}. Brokers' targets (₹${n0(X.tpLo)}-${n0(X.tpHi)}, median ₹${n0(CONS.median)}) sit between our post-watch value and the rule's ${'{{dcf.tp|inr}}'}.` },
  ],
  keyRows: [['AUM (₹ cr)', 'aum', 'num'], ['AUM growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NIM (on AUM)', 'nim', 'pct'], ['Credit cost (% of AUM)', 'creditCost', 'n2'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA (on assets)', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): does the Q1 disbursement pick-up (+41%) hold on a normal base, and does the spread stay near 5%?',
    'Resolution of the ICRA and CARE rating watches, and the appointment of a permanent CFO and CRO.',
    'Any further NHB or RBI communication on the refinance audit; the company\'s corrective steps.',
    'CVC\'s plans: dividend policy, any further stake purchase, or (with control at 48.9%) a sale of the company in a few years.',
    'FY27 delivery against guidance: AUM +17-18%, disbursement +22-23%, credit cost below 25bp, opex to AUM trending below 3%.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const AK = C.annualKpis, QK = C.quarterlyKpis;
const hfc = [...HFC, 'AAVAS'].map(s => P[s]).sort((a, c) => c.pb - a.pb);
const vs5 = [...HFC, 'AAVAS'].map(s => P[s]).filter(p => p.pbVs5 != null).sort((a, c) => a.pbVs5 - c.pbVs5);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'AUM: ₹9,454 cr to ₹23,452 cr in five years; ~₹39,000 cr by FY29E', unit: 'AUM at March (₹ \'000 crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'AUM', ref: 'fin.aum', scale: 0.001, fmt: 'n1' }], labels: 'all', source: 'Company presentations; GAM estimates FY27-29E' },
      { type: 'line', title: 'Growth slowed every year from FY23 to FY26', unit: 'AUM growth (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'AUM growth', ref: 'fin.aumGrowth', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: 'Company presentations; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Credit cost: tiny in every year, even Covid', unit: 'Credit cost ÷ average total assets (%), company basis', x: AK.map(k => k.fy), series: [{ name: 'Credit cost', values: AK.map(k => k.creditCostTa), fmt: 'n2' }], labels: 'all', source: 'Q4FY26 presentation p36' },
      { type: 'line', title: 'Gross NPA ~1.0-1.2% for three years; net ~0.7-0.85%', unit: 'Gross / net Stage 3 (% of loans), quarter-end', x: X.M.quarterly.labels, series: [{ name: 'Gross NPA', values: X.M.quarterly.periods.map(p => { const r = X.S.tables.quarters; const i = r ? r.periods.indexOf(p) : -1; return i >= 0 ? r.rows['Gross NPA %'][i] : null; }), fmt: 'n2' }, { name: 'Net NPA', values: X.M.quarterly.periods.map(p => { const r = X.S.tables.quarters; const i = r ? r.periods.indexOf(p) : -1; return i >= 0 ? r.rows['Net NPA %'][i] : null; }), fmt: 'n2' }], labels: 'ends', min: 0, max: 1.6, source: 'Screener.in quarterly (company results)' },
    ] },
    { pair: [
      { type: 'line', title: `ROE 13-14% against a ${n1(ke)}% cost of equity: small value creation`, unit: 'Return on average equity (%); red line = our cost of equity', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 18, lines: [{ v: ke, text: `Cost of equity ${n1(ke)}%`, color: '#b4232a' }], source: 'Screener.in; GAM estimates' },
      { type: 'hbar', title: 'Aavas has de-rated more than any listed HFC', unit: 'Trailing P/B at the 30-Sep-2026 close vs own five-year median (%)', x: vs5.map(p => shortName(p.symbol)), series: [{ name: 'vs median', values: vs5.map(p => Math.round(p.pbVs5 * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Aavas Financiers', source: 'Screener.in (P/B scaled to the NSE close), GAM Research' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: ${X.peak[1]}x at the 2022 peak, ${n1(fwdPbNow)}x now`, unit: `Price ÷ next full-year book value per share (x); orange line = our ${pbMult}x`, x: fwdPb.filter(x => x[0] >= '2021-04-01').map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPb.filter(x => x[0] >= '2021-04-01').map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: OWN.FROM.med, text: `Median since Apr-2021: ${OWN.FROM.med}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book value per share; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our values vs the street and the CVC offer price', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'CVC open offer (2025)', 'GAM post-watch value', 'GAM target (rule)'], series: [{ name: 'Value', values: [...ST.map(s => s.tp), Math.round(offer), post.tp, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM target (rule)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Trendlyne broker list (targets standing on 30-Sep-2026), SEBI open-offer DPS (Aug-2024), GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.spread, P3.quality, P4.funding, P4.capital, P4.roaTree, p.financials, P4.leadership, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

// IREDA report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// loan mix and sanctions, borrowers and concentration, spread and NIM, asset quality, funding, capital, ROA tree,
// government ownership and policy, moat, Q1FY27 and outlook, earnings quality, ownership, governance, forecasts, street,
// valuation, verdict, glossary, statement notes). Shared inputs in IREDA.ctx.js. As of 30-Sep-2026.
const X = require('./IREDA.ctx');
const { F, V, C, SG, n0, n1, n2, pc1, price, pbMult, bvSep28, OWN, FAC, fwdPb, fwdPbNow, fwdPeNow, trailPb, rating, CUR, Q1, mv, peak, ke, tpAt, SENS, MT, mixAt } = X;
const P2 = require('./IREDA.part2'), P3 = require('./IREDA.part3'), P4 = require('./IREDA.part4'), P5 = require('./IREDA.part5'), P6 = require('./IREDA.part6');
const govRow = SENS.find(r => /government financiers, same window/.test(r.label) && !/Post-break/.test(r.label));
const brkRow = SENS.find(r => /Post-break: own since 2-Jul-2025 × government/.test(r.label)), tenRow = SENS.find(r => /^House default set aside/.test(r.label));

const cover = {
  headline: `India's green-energy lender: 29% loan growth, a thin 2.4% spread and lumpy losses. Valued like the other government-owned financiers, it is close to fair value: ${rating}, target {{dcf.tp|inr}}.`,
  lead: `Indian Renewable Energy Development Agency (IREDA), 71.76% owned by the government, lends ₹${n0(Q1.loanBook)} cr (Jun-2026) to solar, wind, hydro, storage and green-manufacturing projects and to state power utilities. It borrows from banks and the bond market at ~7.1% on its AAA rating and lends at ~9.5%, runs on costs of under 0.4% of loans, and so earns 2.0-2.4% on assets as long as loan losses stay low. They did not in FY26: the Gensol fraud and an old Andhra Pradesh group took Stage 3 from 2.45% to 4.13% in one quarter, and impairment to ₹777 cr. In Q1FY27 sanctions fell 71% as management slowed lending to over-supplied solar manufacturing, and loans grew just 2% in the quarter. The stock trades at ₹${n0(price)}: ${n1(trailPb)}x trailing and ${n1(fwdPbNow)}x our FY28E book, a third of its Jul-2024 peak multiple (${n1(peak[1])}x).`,
  arguments: [
    { h: 'The government\'s dedicated green financier', p: `Loans grew from ₹33,931 cr (FY22) to ₹93,069 cr (FY26), 29% a year. Solar is ${Math.round(mixAt('Solar', 4) / MT['Jun-26'] * 100)}% of the book, state utilities ${Math.round(mixAt('State utilities (gencos, discoms)', 4) / MT['Jun-26'] * 100)}%, wind 11% and equipment manufacturing 11%; 77% of loans are to private developers. AAA ratings, 54EC tax-saving bonds and multilateral lines (JICA, EIB) keep funding cheap; the market (500 GW non-fossil target for 2030) is large.` },
    { h: 'A thin-margin lender, so loan losses decide everything', p: `Spread is ~2.3-2.5% and costs ~0.37% of loans, so the pre-provision return is ~3.3% of loans. Loans are large (top 20 borrowers = 43% of the book) and project-based, so losses come in lumps: Stage 3 was 10% in FY20, 2.4% in FY24 and ${Q1.gnpa}% in Jun-2026 (cover ${Q1.pcr}%). We model credit cost of {{F.creditCost.0|n2}}% / {{F.creditCost.1|n2}}% / {{F.creditCost.2|n2}}% (FY27-29E) and ROE of {{F.roe.0|pct}}-{{F.roe.2|pct}}, against our ${n1(ke)}% cost of equity.` },
    { h: 'Growth is slowing, partly by choice', p: `Q1FY27 sanctions were ₹3,380 cr (−71%) and loans grew 2.0% in the quarter. We model ${F.aumGrowth.map(v => n0(v)).join(' / ')}% loan growth for FY27-29E against 21-25% at the two brokers with current notes, so our FY28E EPS (₹{{F.eps.1|n2}}) is 12-25% below theirs. A ₹2,994 cr QIP was approved in March 2026 but not launched; the government's dilution cap limits it to ~₹1,700 cr at the 30-Sep price.` },
    { h: `Valuation: ${pbMult}x Sep-28E book, valued against the government-owned financiers`, p: `We use the street's method (P/B). IREDA's median forward P/B since Mar-2024 (${n2(OWN.FROM.med)}x) × the move of the government-owned financiers (PFC, REC, IRFC, HUDCO) against their own medians over the same window (${pc1(FAC.gov_pbW)}) = ${pbMult}x Sep-28E book of ₹${n1(bvSep28)} → {{dcf.tp|inr}} (${rating}). We use that set, not the ten private lenders, because IREDA's own history sits almost entirely inside the 2024 re-rating of government-owned stocks, which the government financiers shared and the private lenders did not; on the private lenders' move (${pc1(FAC.ten_pbW)}) the answer would be ₹${tenRow.tp}. The street is at ₹143-150; justified P/B and residual income ~₹${n0(mv('jpb').value)}-${n0(mv('ri').value)}.` },
  ],
  keyRows: [['Loans (₹ cr)', 'aum', 'num'], ['Loan growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NIM (on loans)', 'nim', 'pct'], ['Credit cost (% of loans)', 'creditCost', 'n2'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA (on assets)', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'AMBER' }, { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' }, { k: 'Government & regulation', v: 'AMBER' }, { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether sanctions recover from Q1\'s ₹3,380 cr and whether Stage 3 holds after ₹330 cr of new bad loans in Q1.',
    'The QIP of up to ₹2,994 cr (shareholder approval Mar-2026, not launched by 30-Sep): size and price; the government\'s 3.76pp dilution cap limits it to ~15.5 cr shares.',
    'Resolution of Gensol (NCLT since Jun-2025) and the Andhra Pradesh group (one OTS settled for ₹143 cr in Mar-2026; a second OTS and a ₹520 cr restructuring pending): write-backs or more provisions.',
    'A permanent chairman and managing director (the CFO has held additional charge since 1-Jul-2026) and the missing independent directors.',
    'RBI\'s October policy (a hike was widely expected in late September): bank loans are ~51% of IREDA\'s liabilities and reprice with MCLR.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const QK = C.quarterlyKpis.filter(q => q.gnpa != null), QY = C.quarterlyKpis.filter(q => q.yieldYtdPct != null);
const mixJ = SG.mix.map(r => [r[0], r[4]]).sort((a, c) => c[1] - a[1]);
const fwdChart = fwdPb.filter((_, i, a) => i % 2 === 0 || i === a.length - 1);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Loans: ₹34,000 cr to ₹93,000 cr in four years; slower from here', unit: 'Loans outstanding at March (₹ \'000 crore)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Loans', ref: 'fin.aum', scale: 0.001, fmt: 'n1' }], labels: 'all', source: 'AR FY26 five-year summary; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Solar and state utilities are 45% of the book', unit: 'Loans outstanding, Jun-2026 (₹ \'000 crore)', x: mixJ.map(r => r[0]), series: [{ name: 'Loans', values: mixJ.map(r => Math.round(r[1] / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'Q1FY27 presentation' },
    ] },
    { pair: [
      { type: 'column', title: 'Sanctions and disbursements kept rising to FY26; Q1FY27 sanctions fell 71%', unit: '₹ \'000 crore', x: SG.flowsHistory.head.slice(1), series: [{ name: 'Sanctions', values: SG.flowsHistory.sanctions.map(v => Math.round(v / 100) / 10), fmt: 'n1' }, { name: 'Disbursements', values: SG.flowsHistory.disbursements.map(v => Math.round(v / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'AR FY26 p538' },
      { type: 'line', title: 'Bad loans doubled in Q1FY26 and have not come back down', unit: 'Gross and net NPA (Stage 3), % of loans', x: QK.map(q => q.q), series: [{ name: 'Gross NPA', values: QK.map(q => q.gnpa), fmt: 'n2' }, { name: 'Net NPA', values: QK.map(q => q.nnpa), fmt: 'n2' }], labels: 'ends', min: 0, max: 5, source: 'Company presentations' },
    ] },
    { pair: [
      { type: 'line', title: 'Spread: 2.1% to 2.6% as funding got cheaper, 2.34% now', unit: 'Company yield on loans and cost of borrowings, year-to-date (%)', x: QY.map(q => q.q), series: [{ name: 'Yield on loans', values: QY.map(q => q.yieldYtdPct), fmt: 'n2' }, { name: 'Cost of borrowings', values: QY.map(q => q.cobYtdPct), fmt: 'n2' }], labels: 'ends', min: 6, max: 11, source: 'Company presentations' },
      { type: 'line', title: `ROE has been above our ${n1(ke)}% cost of equity, but not by much since FY26`, unit: 'Return on average equity (%); red line = our cost of equity', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 20, lines: [{ v: ke, text: `Cost of equity ${n1(ke)}%`, color: '#b4232a' }], source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: 5.8x at the Jul-2024 peak, ${n1(fwdPbNow)}x now`, unit: `Price ÷ next full-year book value per share (x); orange line = our ${pbMult}x`, x: fwdChart.map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: OWN.FROM.med, text: `Median since Mar-2024: ${n2(OWN.FROM.med)}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in weekly prices (every other week), NSE close 30-Sep-2026; book value per share; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (current notes) and our sensitivities', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...CUR.map(s => s.broker.replace(/ \(ICICI Direct\)/, '').replace(' Securities', ' Sec')), 'GAM: private-lender factor (set aside)', 'GAM: post-break window', 'GAM (base)'], series: [{ name: 'Target', values: [...CUR.map(s => s.tp), tenRow.tp, brkRow.tp, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'ICICI Securities (4-Aug-2026), HDFC Securities (12-Feb-2026), GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.borrowers, P3.spread, P3.quality, P4.funding, P4.capital, P4.roaTree, p.financials, P4.government, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

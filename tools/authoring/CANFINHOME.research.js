// Can Fin Homes report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in CANFINHOME.ctx.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./CANFINHOME.ctx');
const { F, V, C, SG, n0, n1, n2, pc, price, pbMult, bvSep28, HPB, PB5, fwdPbNow, trailPb, rating, cur, Q1, mv, P, HFC, shortName, tp12, tpMed, sens12, FR } = X;
const P2 = require('./CANFINHOME.part2'), P3 = require('./CANFINHOME.part3'), P4 = require('./CANFINHOME.part4'), P5 = require('./CANFINHOME.part5'), P6 = require('./CANFINHOME.part6');
const ke = V.ke;

const cover = {
  headline: `A low-cost, low-loss prime mortgage lender whose growth has stalled at ~11% and whose sector has de-rated by a third: fairly priced at 1.6x book. We initiate at ${rating}.`,
  lead: `Can Fin Homes, promoted by Canara Bank (29.99%), lends ₹42,961 cr mainly to salaried home buyers, largely in south India, at bank-like rates (loan yield 9.81%), funded at 6.98% with AAA ratings. Costs are ~0.8% of loans and gross bad loans 0.87%, so it earns a 2.3-2.6% ROA and a 16-18% ROE. The problem is growth: borrowers prepay or move to banks at 4.4% of the book a quarter, so the book grew only 10.8% in the year to Jun-2026 against a 14% plan. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E (FY27 flat as IT costs rise) and ROE of {{F.roe.0|pct}}-{{F.roe.2|pct}}. Housing-finance stocks value on **P/B**. Our rule (Can Fin's own ${n2(HPB.med)}x median forward P/B since Apr-2021 × the ${pc(PB5.f)} move of five listed HFCs against their five-year medians) gives **${pbMult}x Sep-28E book of ₹${n1(bvSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}.** The street (median ₹${n0(tpMed)}, three Buys) is far above us; on the last 12 months alone the rule gives ₹${n0(tp12)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A lean, low-risk operator', p: `Opex is ~19.5% of income with 1,356 staff and 250 branches; cost of funds 6.98% with 62% from banks; gross NPA 0.87%, net 0.42%, credit cost ~10bp guided. ROA ${n2(Q1.roa)}% in Q1FY27. That is a business that earns well above its ${n1(ke)}% cost of equity without taking much risk.` },
    { h: 'But the book is not growing: run-down eats two-thirds of disbursements', p: `Disbursements rose 29% in Q1FY27 to ₹2,609 cr, yet the book added only ₹752 cr because ₹1,857 cr (4.4% of the opening book) ran off, the most in at least four years. FY26 grew 10.4% against a 15% ambition. Management still guides 14% for FY27; we model {{F.aumGrowth.0|pct}}.` },
    { h: 'Margins have peaked and costs are rising', p: `Loan yield fell from 10.09% to 9.81% in a year as most of the book moved from annual to quarterly reset (annual-reset loans 67% of AUM → 13%) and repo cuts passed through; new bank money costs 7.25-7.5% against 6.95% a year ago. The core-system overhaul (₹300 cr over five years) adds ~₹40 cr to FY27 costs. We forecast FY27E profit of ₹{{F.pat.0|num}} cr, flat on FY26's reported ₹1,086 cr (which carried ₹59.5 cr of one-time tax gains).` },
    { h: `Valuation: the sector de-rated by a third; Can Fin with it`, p: `Can Fin trades at ${n2(trailPb)}x Mar-26 book and ${n2(fwdPbNow)}x FY28E book, against a ${n2(HPB.med)}x median forward P/B since Apr-2021. The five listed HFCs with five years of history trade ${Math.round(Math.abs(PB5.f))}% below their own medians, so the rule gives ${pbMult}x Sep-28E book. On the last 12 months instead (${n2(sens12.med)}x × ${pc(sens12.f)}) it would be ${sens12.m}x, ₹${n0(tp12)}. Brokers' ₹${n0(tpMed)} median implies ${n2(X.streetPbSep28)}x Sep-28E book, above Can Fin's own last-12-month median.` },
  ],
  keyRows: [['AUM (₹ cr)', 'aum', 'num'], ['AUM growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NIM (on AUM)', 'nim', 'pct'], ['Credit cost (% of AUM)', 'creditCost', 'n2'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA (on assets)', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'GREEN' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether ₹3,000 cr of quarterly disbursements arrives during the core-system migration, and whether run-down eases from 4.4% a quarter.',
    'The new loan-origination and loan-management systems (live across branches from July 2026): turnaround times, the planned digital journeys and the promised cut in DSA dependence (80% of sourcing).',
    'The rate cycle: a repo hike would reprice ~85% of loans within a quarter; a cut would squeeze the loan yield again.',
    'Karnataka and Telangana (the largest markets): the delinquency pool fell from 10.3% to 8.0% of the book in a year; a relapse would reverse it.',
    `Housing-finance sector multiples: the five HFCs with history trade ${Math.round(Math.abs(PB5.f))}% below their five-year medians; any re-rating lifts our multiple mechanically.`,
  ],
};

// ---------------------------------------------------------------- Story in charts
const QK = C.quarterlyKpis, AK = C.annualKpis;
const pbSer = X.MU.sPb.at(-1)[0] < X.ASOF ? [...X.MU.sPb, [X.ASOF, fwdPbNow]] : X.MU.sPb; // add the 30-Sep close (not a house point)
const hfcPb = [...HFC, 'CANFINHOME'].map(s => P[s]).sort((a, c) => c.pb - a.pb);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Loan book: ₹20,706 cr to ₹42,209 cr in six years (13% a year)', unit: 'Loan book (AUM) at March (₹ \'000 crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'AUM', ref: 'fin.aum', scale: 0.001, fmt: 'n1' }], labels: 'all', source: 'Annual Report FY2025-26; GAM estimates FY27-29E' },
      { type: 'line', title: 'Run-down has risen to 4.4% of the book a quarter', unit: 'Repayments, prepayments and transfers ÷ opening book, per quarter (%)', x: QK.map(q => q.q), series: [{ name: 'Run-down', values: QK.map(q => q.runDownPct), fmt: 'n2' }], labels: 'all', min: 3, max: 5, source: 'Q1FY27 presentation p44' },
    ] },
    { pair: [
      { type: 'line', title: 'Loan yield down 28bp in a year; funding cost down 49bp', unit: 'Company-reported yield and cost of borrowing (%), quarterly', x: QK.map(q => q.q), series: [{ name: 'Yield on loans', values: QK.map(q => q.yield), fmt: 'n2' }, { name: 'Cost of borrowing', values: QK.map(q => q.costOfFunds), fmt: 'n2' }], labels: 'ends', min: 6, max: 11, source: 'Q1FY27 presentation p39' },
      { type: 'column', title: 'Gross bad loans: below 1% in every year', unit: 'Gross NPA (% of loans), March; Q1FY27 = Jun-2026', x: [...AK.map(k => k.fy), 'Q1FY27'], series: [{ name: 'Gross NPA', values: [...AK.map(k => k.gnpa), Q1.gnpa], fmt: 'n2' }], labels: 'all', highlight: 'Q1FY27', source: 'Annual Report FY2025-26 p12; Q1FY27 presentation' },
    ] },
    { pair: [
      { type: 'line', title: `ROE stays well above our ${n1(ke)}% cost of equity`, unit: 'Return on average equity (%); red line = cost of equity', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 24, lines: [{ v: ke, text: `Cost of equity ${n1(ke)}%`, color: '#b4232a' }], source: 'Screener.in; GAM estimates' },
      { type: 'hbar', title: 'Cheaper than affordable-housing lenders, dearer than LIC Housing', unit: 'Trailing P/B at the 30-Sep-2026 close (x, exact book); ROE FY26 in brackets', x: hfcPb.map(p => `${shortName(p.symbol)} (${n1(p.roe)}%)`), series: [{ name: 'P/B', values: hfcPb.map(p => Math.round(p.pb * 100) / 100), fmt: 'x' }], labels: 'all', highlight: `Can Fin Homes (${n1(P.CANFINHOME.roe)}%)`, source: 'Screener.in book value; NSE closes; GAM Research' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: ${n2(HPB.max)}x at the 2021 peak, ${n2(fwdPbNow)}x now`, unit: `Price ÷ next full-year book value per share (x); orange line = our ${pbMult}x`, x: pbSer.map(x => x[0]), series: [{ name: 'Forward P/B', values: pbSer.map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: Math.round(HPB.med * 100) / 100, text: `Median since Apr-2021: ${n2(HPB.med)}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book value per share; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...cur.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...cur.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker reports listed by Trendlyne (Apr-Jul 2026), GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.spread, P3.quality, P4.funding, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

// ACC report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// cement economics, the merger and the MSA, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street,
// valuation, verdict, glossary, statement notes). Shared inputs in ACC.ctx.js; forecast and valuation figures are live
// tokens ({{...}}) that follow assumptions.json.
const X = require('./ACC.ctx');
const { F, V, SA, QS, EPT, bld, n0, n1, price, mv, OWN, OWN_POST, MULT, POSTMULT, sectorMv, rating, medTp, medPost, fwdEvNow, evRows, ST, Q1, ebSep, pc1, SWAPV, AMB, SWAP, impliedAmb } = X;
const P2 = require('./ACC.part2'), P3 = require('./ACC.part3'), P4 = require('./ACC.part4'), P5 = require('./ACC.part5'), P6 = require('./ACC.part6');
const yrsQ = QS.map(q => q.q);
const HIST = ['CY21', 'FY24', 'FY25', 'FY26'];
const eptH = f => (f === 'FY25' ? X.yr('FY25').normEbitdaPerT : EPT[f]);

const cover = {
  headline: `Cheap on its own history, priced as 3.28 Ambuja shares: ${rating} on the house rule, with the swap as the reality check`,
  lead: `ACC, India's oldest cement brand (40.4 MTPA, 43.9 MT sold in FY26), is a 50.05% subsidiary of Ambuja and is being merged into it at 328 Ambuja shares per 100 ACC shares (shareholder meetings held 29-Sep-2026; tribunal sanction pending; completion expected in FY27). Its own EBITDA per tonne has fallen from ₹1,038 (CY21) to ₹${n0(EPT.FY26)} (FY26) and ₹${n0(Q1.ebitdaPerT)} in Q1FY27, as old plants were shut and more cement was bought from Ambuja at group transfer prices; we assume ₹${bld.map(r => n0(r.ept)).join(' / ')} for FY27-29E. On the house cement method (own forward EV/EBITDA median since Apr-2021 ${n1(OWN.med)}x, × the sector's ${pc1(sectorMv)} move = ${MULT.base}x Sep-28E EBITDA of ₹${n0(ebSep)} cr, plus net cash) **we derive {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}.** The swap ratio is the reality check: 3.28 × our published Ambuja target (₹${n0(AMB.tp)}) is ₹${n0(SWAPV.tp)} (${X.pc(SWAPV.up)}, also ${SWAPV.rating}), and the street (median ₹${n0(medTp)}) values ACC at 5.5-8x. Our target needs Ambuja at ~₹${n0(impliedAmb)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The swap ratio sets the price', p: `ACC closed at ₹${n0(price)} on 30-Sep-2026, ${n1(SWAPV.disc)}% below the ₹${n0(SWAPV.mkt)} that 3.28 Ambuja shares were worth. If the tribunal sanctions the scheme (expected in FY27), every ACC share becomes 3.28 Ambuja shares: from then on ACC's value is Ambuja's value, whatever ACC's own EBITDA does.` },
    { h: 'On its own numbers ACC has de-rated far more than the sector', p: `ACC trades at ${n1(fwdEvNow)}x our FY28E EBITDA against a forward median of ${n1(OWN.med)}x since Apr-2021 (${n1(OWN_POST)}x since the Adani takeover); cement peers are ${Math.abs(sectorMv).toFixed(1)}% below their five-year medians. The house rule therefore gives a large upside; the street (5.5-8x) prices ACC near its swap value instead.` },
    { h: 'Margins: old plants, transfer prices and a cost programme', p: `EBITDA per tonne ₹${HIST.map(f => n0(eptH(f))).join(' → ₹')} (CY21-FY26, FY25 ex one-off), ₹${n0(Q1.ebitdaPerT)} in Q1FY27. ~3 MTPA of old units are shut for upgrades; purchases from Ambuja rose to ₹4,011 cr (FY26). The platform's ~₹250/t cost programme should help; we keep ACC's FY28E at ₹${n0(bld[1].ept)}/t (MOFSL ₹623).` },
    { h: 'Minority shareholders fund the parent', p: `ACC's receivable from Ambuja rose from ₹269 cr to ₹4,015 cr in FY26 and its operating cash flow was −₹1,364 cr; shareholders approved 8% ICDs to Ambuja. Treating that receivable as cash would add ~₹${n0(X.MSA_XS / X.shares)} a share; we leave it in working capital. CCI penalties under appeal: ₹2,440 cr with interest (~₹${n0(X.CCI / X.shares)} a share).` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (one-off grants, tax write-backs, MSA transfer pricing)', v: 'AMBER' },
    { k: 'Governance (parent-run; large related-party flows; funds the parent)', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position (old plants; run by the group)', v: 'AMBER' },
    { k: 'Valuation (house rule vs swap value vs street)', v: 'AMBER' },
  ],
  catalysts: [
    'Tribunal (NCLT Ahmedabad) sanction of the ACC-Ambuja scheme and the record date: ACC holders get 3.28 Ambuja shares and ACC is delisted (expected during FY27).',
    'Q2FY27 results (due by mid-November 2026): the West Asia fuel peak in the monsoon quarter; does EBITDA per tonne recover from ₹458?',
    'Restart or closure of the suspended old units (~3 MTPA); Salai Banwa (2.4 MTPA) and Kalamboli (+1 MTPA) ramp-up.',
    'Settlement of the receivable from Ambuja through ICDs; disclosure of the amount in the half-year balance sheet.',
    'NCLAT ruling on the 2016 CCI cartel penalty (₹1,148 cr plus interest).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Sales volume: 25.5 MT (CY20) → 43.9 MT (FY26); FY27E 42.4 MT', unit: 'Consolidated cement sales (MT; FY23 = 15 months)', x: [...SA.map(a => a.fy), ...F.years], series: [{ name: 'MT', values: [...SA.map(a => a.salesMt), ...bld.map(r => r.vol)], fmt: 'n1' }], labels: 'all', source: 'AR FY24 and AR FY26; GAM estimates FY27-29E' },
      { type: 'column', title: 'EBITDA per tonne: ₹1,038 (CY21) → ₹674 (FY26); Q1FY27 ₹457', unit: '₹ per tonne (Screener basis; FY25 ex one-time grants)', x: [...SA.map(a => a.fy), 'Q1FY27', ...F.years], series: [{ name: '₹/t', values: [...SA.map(a => a.normEbitdaPerT || a.ebitdaPerT), Q1.ebitdaPerT, ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in operating profit ÷ company volumes; FY23 = 15 months; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA per tonne: ₹846 (Q2FY26) to ₹457 (Q1FY27)', unit: '₹ per tonne (Screener basis)', x: yrsQ, series: [{ name: '₹/t', values: QS.map(q => q.ebitdaPerT), fmt: 'num' }], labels: 'all', source: 'Screener.in; company volumes (Q2FY26 derived)' },
      { type: 'column', title: 'ACC tracks the swap: price vs 3.28 × Ambuja on 30-Sep-2026', unit: '₹ per ACC share', x: ['ACC price', '3.28 × Ambuja price', '3.28 × our Ambuja target', 'Our ACC target (house rule)', 'Street median'], series: [{ name: '₹', values: [price, SWAPV.mkt, SWAPV.tp, V.tp, medTp].map(Math.round), fmt: 'inr' }], labels: 'all', source: 'NSE closes 30-Sep-2026; scheme (328 Ambuja per 100 ACC); GAM Ambuja report; broker notes' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(OWN.med)}x median since Apr-2021, ${n1(fwdEvNow)}x now; our ${MULT.base}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in prices and accounts; company cash incl. deposits; GAM estimates for FY27-28E EBITDA. Adani control from 15-Sep-2022.' },
      { type: 'hbar', title: `Cement peers' EV/EBITDA vs their five-year medians: median ${pc1(sectorMv)}`, unit: '% vs own five-year median (trailing EV/EBITDA, 30-Sep-2026)', x: X.USED.map(X.shortName), series: [{ name: 'Move', values: X.USED.map(s => Math.round(X.evMove[s] * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in; GAM (excluding ACC, Ambuja, Orient, India Cements)' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: [`Cement EBITDA × ${MULT.base}x`, 'Net cash (Sep-27E)', 'Minorities (book)'], series: [{ name: '₹/share', values: X.SP.map(p => Math.round(p.perShare)), fmt: 'inr', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and reports as cited in the street table; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.cement, P3.structure, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

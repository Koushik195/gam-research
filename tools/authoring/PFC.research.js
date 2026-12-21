// Power Finance Corporation report, part B: cover, story in charts, and the merger of part2-6 (business, history,
// industry, loan book, spread, asset quality, funding, capital and ROA tree, REC merger, Q1FY27 and guidance,
// earnings quality, ownership, forecasts, street, valuation, verdict, glossary). Shared inputs in PFC.ctx.js.
const X = require('./PFC.ctx');
const { F, V, C, SG, MULT, SB, SOTP, MERGER, n0, n1, n2, pc, price, rating, ST, Q1, S, recMktPs, recNowPct, peerTable, factor, mcap } = X;
const P2 = require('./PFC.part2'), P3 = require('./PFC.part3'), P4 = require('./PFC.part4'), P5 = require('./PFC.part5'), P6 = require('./PFC.part6');
const core = SB.parts[0], cm = S.core.multiple;

const cover = {
  headline: `India's power-sector lender with a 52.6% stake in REC: cheap on book, but growth has stalled and the REC merger is unfinished. We initiate at ${rating}.`,
  lead: `Power Finance Corporation lends ₹5.70 lakh cr, 77% of it to state and central government power utilities, at a ~2.5% spread over AAA quasi-sovereign funding, and owns 52.63% of REC Ltd, the other state power financier. Its numbers have been excellent: profit doubled in four years to ₹20,051 cr (FY26), Stage 3 fell from 5.6% to 1.1% of loans and ROE reached 20.7%. Now the tide has turned: the loan book shrank 1.7% in Q1FY27 as banks refinance projects, yield on assets fell 45bp in a year (10.01% to 9.56%) and FY26 profit included ~₹1,800 cr of write-backs. The stock fell from ₹425 in June to ₹${n1(price)}. The street values PFC as **standalone PFC on price to book plus the REC stake at market less a holding discount**, and so do we: core PFC at **${n2(cm.base)}x Sep-28E book** (its own ex-REC median since April 2021 × the ${X.pc1(factor.ten.pb)} sector move) is ₹${n0(core.perShare)} a share, REC at the 30-Sep close less 20% ₹${n0(recMktPs)}, other subsidiaries ₹${n0(SB.parts[2].perShare)}: **{{dcf.tp|inr}} ({{dcf.upside|chg}}), ${rating}.** Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}. A completed merger without a holding discount is worth ~₹${n0(MERGER.perShare)} on our numbers: not a big prize.`,
  arguments: [
    { h: 'A quasi-sovereign franchise with clean books', p: `PFC borrows at ~7% (AAA, Government-owned, 97% of FX debt hedged) and lends to state utilities whose dues are now paid on time under the 2022 Late Payment Surcharge Rules (₹1.39 lakh cr of the ₹1.40 lakh cr legacy backlog cleared). Stage 3 is ₹6,315 cr (1.11%) with 86% cover; net Stage 3 is only ₹874 cr. Capital is ample (CRAR 23.4%, Tier 1 22.0%).` },
    { h: 'But the earnings cycle has peaked', p: `Loan growth was 6.8% in FY26 and −1.7% QoQ in Q1FY27 (disbursements −44%); yield on assets fell from 10.01% to 9.56% in a year after the 2025 rate cuts. Four years of write-backs are ending. We forecast EPS of ₹${n2(F.eps[0])} in FY27E (−8%), then ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])}, and ROE of {{F.roe.0|pct}} → {{F.roe.2|pct}}: still good, but no longer rising.` },
    { h: 'The REC merger: scale, but questions', p: `REC will merge into PFC at 88 PFC shares for 100 REC shares (appointed date 1-Apr-2027; RBI, exchange, shareholder and NCLT approvals pending on 30-Sep-2026). It removes the holding discount, but a plain swap cuts the Government to ~${n0(MERGER.goiPct)}% of PFC, below the 51% that keeps it a government company and underpins its funding; the fix was not announced by 30-Sep-2026. Group exposure limits also tighten.` },
    { h: `Valuation: cheap for a reason`, p: `At ₹${n1(price)} the REC stake (after our 20% discount) is ${n0(recNowPct)}% of the price, and the market pays ${n2(MULT.now.exRec)}x forward book for core PFC, against a ${n2(MULT.exRec.med)}x median since 2021 (0.25-0.47x in 2021-22, 0.9-1.3x in the 2024 PSU rally). Our ${n2(cm.base)}x is close to that median. The street's ₹410-520 targets apply ~1.0-1.2x to a book that already holds REC at cost and then add REC again; we do not.` },
  ],
  keyRows: [['Gross loans (₹ cr)', 'aum', 'num'], ['Loan growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NIM (on loans)', 'nim', 'pct'], ['Credit cost (% of loans)', 'creditCost', 'n2'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Government & policy', v: 'AMBER' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether disbursements pick up as promised and how much more write-back is left.',
    'Merger approvals: RBI and stock-exchange no-objections, then shareholder and creditor meetings and the NCLT; the appointed date is 1-Apr-2027.',
    'How the Government keeps 51% of the merged company (fresh capital, a special share structure or a change in the law): the single biggest open question for funding costs.',
    'RBI policy and bond yields: PFC\'s loans reprice faster than its fixed-rate bonds, so further rate cuts squeeze spreads; rate rises help.',
    'State utility finances: the 15th Integrated Rating of DISCOMs and RDSS progress (AT&C losses 15% in FY25).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const LM = SG.loanMix, mixRows = LM.rows.map(r => [r.name, r.v[1]]).sort((a, b) => b[1] - a[1]);
const AK = C.annualKpis;
const fwd = MULT.series.filter((_, i, a) => i % 2 === 0 || i === a.length - 1);
const lend = [...peerTable.GOV, 'PFC'].map(s => peerTable.P[s]);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Loans: ₹3.7 to ₹5.8 lakh cr in four years; slower from here', unit: 'Gross loans at March (₹ lakh crore), standalone', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Loans', ref: 'fin.aum', scale: 0.00001, fmt: 'n2' }], labels: 'all', source: 'Annual reports; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Distribution and conventional generation are two-thirds of loans', unit: 'Gross loans, Jun-2026 (₹ \'000 crore)', x: mixRows.map(r => r[0]), series: [{ name: 'Loans', values: mixRows.map(r => Math.round(r[1] / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'Q1FY27 presentation (loan asset mix)' },
    ] },
    { pair: [
      { type: 'line', title: 'Yields fall faster than funding costs: spread ~3.0% (FY26) to ~2.65%', unit: 'Our basis: % of average loans (yield, NIM) or borrowings (cost of funds)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'Yield', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }, { name: 'NIM', ref: 'fin.nim', fmt: 'pct' }], labels: 'ends', min: 2, max: 11, source: 'Screener.in (standalone), annual reports; GAM estimates' },
      { type: 'column', title: 'Gross Stage 3: 5.7% (FY21) to 1.1%', unit: 'Gross Stage 3 / NPA (% of loans)', x: ['FY21', ...AK.map(a => a.fy), 'Q1FY27'], series: [{ name: 'Gross Stage 3', values: [5.70, ...AK.map(a => a.gnpa), Q1.gnpa], fmt: 'n2' }, { name: 'Net Stage 3', values: [2.09, ...AK.map(a => a.nnpa), Q1.nnpa], fmt: 'n2' }], labels: 'all', source: 'Q1FY27 presentation' },
    ] },
    { pair: [
      { type: 'line', title: 'ROE: 18-21% for five years; ~16% in our forecast', unit: 'Return on average equity (%), standalone; red line = our cost of equity', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 10, max: 22, lines: [{ v: V.ke, text: `Cost of equity ${n1(V.ke)}%`, color: '#b4232a' }], source: 'Screener.in (standalone); GAM estimates' },
      { type: 'hbar', title: 'All four government financiers trade below their five-year P/B', unit: 'Trailing P/B at the 30-Sep-2026 close (x); in brackets: vs own five-year median', x: lend.map(p => `${p.name} (${pc(p.pbVs5)})`), series: [{ name: 'P/B', values: lend.map(p => Math.round(p.pb * 100) / 100), fmt: 'x' }], labels: 'all', highlight: `PFC (consolidated) (${pc(peerTable.P.PFC.pbVs5)})`, source: 'Screener.in (consolidated P/B scaled to the NSE close), GAM Research' },
    ] },
    { pair: [
      { type: 'line', title: `Core PFC: 0.25x to 1.28x forward book since 2021; ${n2(MULT.now.exRec)}x now`, unit: 'Ex-REC one-year-forward P/B (x): price less REC stake (at market less 20%) ÷ standalone book less subsidiaries\' cost', x: fwd.map(s => s.d), series: [{ name: 'Core P/B', values: fwd.map(s => Math.round(s.exRec * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: MULT.exRec.med, text: `Median since Apr-21: ${n2(MULT.exRec.med)}x` }, { v: cm.base, text: '', color: '#cf8f1f' }], source: 'Screener.in weekly prices (PFC, REC), NSE closes 30-Sep-2026; annual reports; GAM estimates FY27-28E (PFC.mult.js)' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (targets standing on 30-Sep-2026)', unit: `₹ per share; CMP ₹${n1(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press reports (May-Aug 2026; see the street table), GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P3.franchise, P3.spread, P4.quality, P4.funding, P4.capital, p.financials, P5.merger, P5.guidance, P5.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P6.forecasts, P6.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

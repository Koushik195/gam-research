// Ambuja report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// cement economics, mergers and minorities, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street,
// valuation, verdict, glossary, statement notes). Shared inputs in AMBUJACEM.ctx.js; forecast and valuation figures are live
// tokens ({{...}}) that follow assumptions.json.
const X = require('./AMBUJACEM.ctx');
const { F, V, A, SA, QS, EPT, bld, n0, n1, price, mv, OWN, OWN_POST, MULT, POSTMULT, sectorMv, rating, medTp, medPost, fwdEvNow, fwdPe, evRows, ST, Q1, nd27, ebSep, pc1, D, NCI, BREAK } = X;
const P2 = require('./AMBUJACEM.part2'), P3 = require('./AMBUJACEM.part3'), P4 = require('./AMBUJACEM.part4'), P5 = require('./AMBUJACEM.part5'), P6 = require('./AMBUJACEM.part6');
const CONS = D.street.consensus;
const yrsQ = QS.map(q => q.q);

const cover = {
  headline: `A cost story the market already half-believes: ${rating} on the cement sector's de-rating`,
  lead: `Ambuja, the Adani group's cement company (with ACC and Orient, 109 MTPA), sold 73.7 MT in FY26 and earned ₹${n0(EPT.FY26)} a tonne of EBITDA (Screener basis), less than the ₹1,081 of FY24, despite four years of promised synergies; Q1FY27 showed the first real cost cut (₹4,241 a tonne, −₹206 QoQ) while volume fell 7% as low-margin sales were dropped. We assume ₹${bld.map(r => n0(r.ept)).join(' / ')} a tonne for FY27-29E. The street values cement on EV/EBITDA; Ambuja's own forward median since Apr-2021 is ${n1(OWN.med)}x, but listed cement peers trade ${Math.abs(sectorMv).toFixed(1)}% below their five-year medians, so we apply ${MULT.base}x to Sep-28E EBITDA of ₹${n0(ebSep)} cr, less minorities (ACC, Orient) of ₹${n0(NCI)} cr at book: **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The post-takeover window alone gives the same ${POSTMULT}x. The street (median ₹${n0(medTp)}; post-Q1 ₹${n0(medPost)}) uses 14-16x. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Volume came from buying, margin has not followed', p: `Capacity went from ~68 MTPA (Sep-2022) to 109 MTPA, volume from 59 MT (FY24, CLC) to 73.7 MT (FY26), much of it bought (Sanghi, Penna, Orient). EBITDA per tonne fell over the same period, and ROCE dropped from 14-17% under Holcim to 6% in FY26 (Screener).` },
    { h: 'The cost programme is real, but unproven at the margin line', p: `Total cost ₹4,447 → ₹4,241 a tonne QoQ in Q1FY27; target ₹4,250 for FY27 and ≤ ₹4,000 by end-FY28 (green power 34% → 60%, clinker factor 64%, shorter leads). Management guides cost, not EBITDA ("price is a market force"). Our FY28E ₹${n0(bld[1].ept)}/t is in line with the street (₹975-1,040).` },
    { h: 'Structure: mergers, minorities and the group', p: `ACC (50.05%) and Orient (72.66%) merge into Ambuja once the tribunal sanctions the schemes approved on 28-29 Sep 2026 (~32.6 cr new shares, minorities gone). We value today's structure: minorities ₹${n0(NCI)} cr at book, close to their ₹${n0(X.MERGE.mktNci)} cr market value. Related-party flows with the Adani group are large; the chairman faces a US indictment (Ambuja not named).` },
    { h: 'Valuation: fair once the sector de-rating is applied', p: `At ₹${n0(price)} Ambuja trades at ${n1(fwdEvNow)}x our FY28E EBITDA and ${n1(fwdPe)}x FY28E EPS. ${MULT.base}x Sep-28E gives {{dcf.tp|inr}}; P/E cross-check ₹${n0(mv('pe').value)} (inflated by a depressed-EPS history); DCF ₹${n0(mv('dcf').value)}. Without the sector move (own median, ${n1(OWN.med)}x) the value would be ~₹${n0(X.atMult(X.half(OWN.med)))}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (one-offs, tax reversals, merger restatements)', v: 'AMBER' },
    { k: 'Governance (group related parties; chairman\'s US case)', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation (sector de-rating vs street multiples)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the West Asia fuel peak meets the monsoon quarter; does cost stay near ₹4,250 a tonne?',
    'Tribunal (NCLT Ahmedabad) sanction of the ACC and Orient mergers: ~32.6 cr new shares, minorities and ACC\'s listing gone.',
    'Volumes: return of the trade-led growth (+8% in July) and restart of the suspended high-cost plants (~6 months).',
    'Capacity: 119 MTPA by Mar-2027 (Kalamboli, Warisaliganj in Q2; Maratha clinker in 2027); any decision on the next leg.',
    'Cost: green power to 60% and captive coal; ≤ ₹4,000 a tonne by end-FY28.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Sales volume: 59 MT (FY24) → 88 MT (FY29E)', unit: 'Consolidated cement sales (MT, net of inter-company)', x: [...SA.map(a => a.fy), ...F.years], series: [{ name: 'MT', values: [...SA.map(a => a.salesMt), ...bld.map(r => r.vol)], fmt: 'n1' }], labels: 'all', source: 'Q4FY25 (FY24, clinker + cement) and Q4FY26 presentations; GAM estimates FY27-29E' },
      { type: 'column', title: 'EBITDA per tonne: ₹1,081 → ₹892 (FY24-26); Q1FY27 ₹929; we assume a recovery', unit: '₹ per tonne (Screener basis; FY25 normalised)', x: [...SA.map(a => a.fy), 'Q1FY27', ...F.years], series: [{ name: '₹/t', values: [EPT.FY24, SA[1].normEbitdaPerT, EPT.FY26, Q1.ebitdaPerT, ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in operating profit ÷ company volumes; FY25 ex ₹964 cr one-time grants; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA per tonne: ₹716-1,066 in the last six quarters', unit: '₹ per tonne (Screener basis)', x: yrsQ, series: [{ name: '₹/t', values: QS.map(q => q.ebitdaPerT), fmt: 'num' }], labels: 'all', source: 'Screener.in; company volumes (quarterly presentations)' },
      { type: 'column', title: 'Cash and deposits: ₹15,999 cr → ₹1,770 cr; small net debt ahead', unit: 'Net cash (₹ crore; + = cash)', x: ['Mar-24', 'Mar-25', 'Mar-26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net cash', values: [15999 + 849 - 699, 10125 + 1912 - 788, 1770 + 113 - 866, ...F.treasury].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Company cash incl. bank deposits, Screener investments and borrowings incl. leases; GAM estimates (before the working-capital correction)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(OWN.med)}x median since Apr-2021, ${n1(fwdEvNow)}x now; our ${MULT.base}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in prices and accounts; company cash; GAM estimates for FY27-28E EBITDA. Adani control from 15-Sep-2022.' },
      { type: 'hbar', title: `Cement peers' EV/EBITDA vs their five-year medians: median ${pc1(sectorMv)}`, unit: '% vs own five-year median (trailing EV/EBITDA, 30-Sep-2026)', x: X.USED.map(X.shortName), series: [{ name: 'Move', values: X.USED.map(s => Math.round(X.evMove[s] * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in; GAM (excluding Ambuja, ACC, Orient, India Cements)' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: [`Cement EBITDA × ${MULT.base}x`, 'Net cash (Sep-27E)', 'Minorities (book)', 'Working-capital correction'], series: [{ name: '₹/share', values: X.SP.map(p => Math.round(p.perShare)), fmt: 'inr', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and reports as cited in the street table; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.cement, P3.structure, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

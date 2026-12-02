// Jindal Stainless report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, stainless economics, Indonesia and subsidiaries, moat, Q1FY27, earnings quality, ownership, governance,
// forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in JSL.ctx.js; forecast and valuation
// figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./JSL.ctx');
const { F, V, A, SA, QS, EPT, bld, n0, n1, price, mv, OWN, POST, MULT, sectorMv, rating, medTp, fwdEvNow, fwdPe, evRows, ST, Q1, shares, nd27, ebSep } = X;
const P2 = require('./JSL.part2'), P3 = require('./JSL.part3'), P4 = require('./JSL.part4'), P5 = require('./JSL.part5'), P6 = require('./JSL.part6');
const yrs = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const volSep = (bld[1].vol + bld[2].vol) / 2;

const cover = {
  headline: 'India\'s stainless leader, growing tonnes and run well, but the price already pays for it: HOLD',
  lead: `Jindal Stainless sold 2.57 MT in FY26 (8% exported), against Indian consumption of 5.16 MT, from 4.2 MTPA of melt capacity including a new 1.2 MTPA melt shop in Indonesia. Q1FY27 EBITDA was ₹${n0(Q1.ebitdaPerT)} a tonne (Screener basis) as prices rose with nickel, despite a gas shortage that cut volume 7%; management guides ₹18,000-20,000 and the FY23-26 average was ~₹20,300. We assume ₹21,500 in FY27E and ₹21,000 in FY28-29E on volumes growing to ${n1(bld[2].vol)} MT. On ${MULT.base}x Sep-28E EBITDA of ₹${n0(ebSep)} cr (the stock's own forward median of ${n1(OWN.med)}x, steel peers ${sectorMv >= 0 ? '+' : '−'}${Math.abs(sectorMv).toFixed(1)}% vs their five-year medians), less net debt of ₹${n0(nd27)} cr at Sep-27E, we get **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The street (all Buy, median ₹${n0(medTp)}) uses 9-11x on higher EBITDA per tonne. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}} (the bear multiple comes from the pre-merger years, a regime break we flag).`,
  arguments: [
    { h: 'A real market leader with volume growth ahead', p: `India used 5.16 MT of stainless in FY26 (+7.5%) at 3.6 kg a head vs ~7 kg globally. JSL sold 2.57 MT (+8%) and targets 3.5 MT by FY29 as cold rolling rises from 2.05 to 2.67 MTPA and Indonesian slabs arrive. We model ${bld.map(r => n1(r.vol)).join(' / ')} MT in FY27-29E. Growth is funded from cash: net debt ~0.5x EBITDA, ROCE ~20%.` },
    { h: 'The margin is borrowed from nickel and trade policy', p: `Q1FY27's ₹${n0(Q1.ebitdaPerT)}/t came with revenue per tonne up 10% QoQ on nickel. Imports from China, Indonesia and Vietnam cap prices; the anti-dumping case had its hearing on 9-Sep-2026 and the QCO is suspended to Mar-2027. With no duty in our base, we use ₹21,000/t from FY28; the street uses ₹22,000-24,500.` },
    { h: 'Indonesia: security, with complexity', p: 'JSL owns 49% of a nickel pig iron smelter (EBITDA ~US$3,000/t of nickel in Q4FY26) and of a 1.2 MTPA melt shop that it consolidated for one year and turned into an associate from 1-Jul-2026. They secure nickel and slabs; their profit swings with Indonesian ore policy, and their numbers are not disclosed.' },
    { h: 'Valuation: a full multiple on a re-rated stock', p: `At ₹${n1(price)} JSL trades at ${n1(fwdEvNow)}x FY28E EBITDA and ${n1(fwdPe)}x FY28E EPS on our numbers. Its forward EV/EBITDA was 2.5-6x before the merger closed (2021-23) and 9-13x since; both the full-window rule (${n1(OWN.med)}x) and the post-merger window (${n1(POST.med)}x, × the same-window peer move) give ${MULT.base}x. P/E cross-check ₹${n0(mv('pe').value)}; DCF ₹${n0(mv('dcf').value)}. Each ₹1,000/t of EBITDA is ~₹${n0(1000 * volSep / 10 * MULT.base / shares)} a share.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (restated history, Indonesian consolidation)', v: 'GREEN' },
    { k: 'Governance (promoter control, related parties)', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation (vs own history)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results and H2FY27 EBITDA-per-tonne guidance (due by mid-November 2026); volume recovery after the gas shortage.',
    'DGTR findings in the anti-dumping probe on stainless imports from China, Indonesia and Vietnam (hearing held 9-Sep-2026); the QCO after Mar-2027.',
    'Commissioning of the 1.1 MTPA HRAP line at Jajpur (around end-Q3FY27) and cold rolling to 2.67 MTPA by FY28.',
    'Ramp-up of the Indonesian melt shop (70-80% utilisation in year one expected) and nickel prices.',
    'The Maharashtra greenfield plan (land acquisition under way; a plan promised within one or two quarters of Aug-2026).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'EBITDA per tonne: ₹18,800-21,400 in FY23-26, ₹30,500 at the FY22 peak, ₹22,900 in Q1FY27', unit: 'EBITDA per tonne sold (₹, Screener basis)', x: [...yrs, 'Q1FY27', ...F.years], series: [{ name: '₹ per tonne', values: [...yrs.map(f => EPT[f]), Q1.ebitdaPerT, ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in operating profit ÷ company sales volumes; GAM estimates FY27-29E. FY21 JSL alone.' },
      { type: 'column', title: 'Sales volume: 1.67 MT (FY22) → 3.3 MT (FY29E)', unit: 'Finished-goods sales (MT)', x: [...yrs, ...F.years], series: [{ name: 'MT', values: [...yrs.map(f => SA.find(a => a.fy === f).salesMt), ...bld.map(r => r.vol)], fmt: 'n1' }], labels: 'all', source: 'ICICI Direct (5-Aug-2026) table, company presentations; GAM estimates. FY21 JSL alone.' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: ₹1,030-1,455 cr; Q1FY27 held up despite lost volume', unit: 'EBITDA (₹ crore, Screener basis)', x: QS.map(q => q.q), series: [{ name: 'EBITDA', values: QS.map(q => q.screenerEbitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Net debt stays low and turns to net cash on our numbers', unit: 'Net debt (₹ crore; negative = net cash)', x: ['Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net debt', values: [A.netDebt[A.labels.length - 4], A.netDebt[A.labels.length - 3], A.netDebt[A.labels.length - 2], A.netDebt[A.labels.length - 1], ...F.treasury.map(t => -t)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: re-rated from 2.5-6x to 9-13x; median ${n1(OWN.med)}x, our ${MULT.base}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in prices and accounts; GAM estimates for FY27-28E EBITDA' },
      { type: 'column', title: 'Capex ₹2,500-2,600 cr a year; the Maharashtra plan is not in it', unit: 'Capex (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Capex', ref: 'fin.capex', fmt: 'num' }], labels: 'all', source: 'Screener.in; company guidance; GAM estimates' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: ['Stainless operations (EBITDA × multiple)', 'Net debt at Sep-27E'], series: [{ name: '₹/share', values: X.SP.map(p => Math.round(p.perShare)), fmt: 'inr', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n1(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and listings as cited in the street table; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.steel, P3.other, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

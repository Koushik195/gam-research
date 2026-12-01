// Ola Electric report, part B: cover, the story in charts, and the merger of part2-6 (business, history,
// industry, tailwind test, competition, volumes & distribution, unit economics, cell business, moat, Q1FY27,
// earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary, statement notes).
// Shared inputs in OLAELEC.ctx.js; forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./OLAELEC.ctx');
const { F, V, SQ, QL, n0, n1, price, mv, EVS, MULT, sector12, rating, medTp, ST, evNow, evSep, salesSep, C, D } = X;
const P2 = require('./OLAELEC.part2'), P3 = require('./OLAELEC.part3'), P4 = require('./OLAELEC.part4'), P5 = require('./OLAELEC.part5'), P6 = require('./OLAELEC.part6');
const OM = D.competition.olaMonthly, GQ = SQ.filter(q => q.gmPct != null);

const cover = {
  headline: 'Leaner, but still small and still burning cash: priced for a recovery that has only half started',
  lead: `Ola Electric makes electric scooters and Roadster motorcycles at its Krishnagiri Futurefactory (1 mn a year) and lithium-ion cells at a gigafactory next door (6 GWh from Sep-2026). It was India's largest e-scooter maker in FY24; after a service crisis and regulatory trouble its deliveries halved in FY26 to ${n0(X.A26.units)} and its share of e-2W registrations fell from 29% (FY25) to 12% (FY26) and ${OM.at(-1)[2]}% in Aug-2026. FY26 revenue was ₹${n0(X.A26.revenue)} cr and the loss ₹1,833 cr. The FY26 "reset" cut operating costs in half and lifted gross margin to ~30%, and Q1FY27 deliveries doubled from a very low Q4, but Ola still sells about half the scooters it needs to break even and has net debt, a ₹780 cr QIP (Jun-2026) behind it and a rights issue of up to ₹1,000 cr approved two days before our as-of date. The street is negative (median target ₹${n0(medTp)}; four Sells, one Reduce and one Neutral among the six notes we can date). On EV/Sales, the only method a broker discloses (Emkay), **${MULT.base}x Sep-28E revenue of ₹${n0(salesSep.base)} cr** (the stock's own 12-month forward median of ${n1(EVS.med)}x, less the auto sector's ${Math.abs(sector12).toFixed(1)}% move) less Sep-28E net debt gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The cross-checks are far lower: at the multiple we give Ather Energy, ₹${n0(mv('ath').value)}; our DCF is negative. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The reset is real', p: 'Quarterly operating costs (incl. lease rent) fell from ~₹840 cr at the Q4FY25 peak to ₹333 cr in Q1FY27, gross margin rose from 18% (FY25) to 31% (FY26) on the Gen-3 platform and in-house motors and packs, and warranty costs fell from ₹500+ cr to ₹59 cr. In Q1FY27 registrations grew 97% quarter on quarter against a market up 17%.' },
    { h: 'But the volume has not come back', p: `Ola needs 20,000-25,000 deliveries a month to break even (its own estimate, raised from 15,000 in Feb-2026); it delivered ~13,000 a month in Q1FY27. Its May-2026 aim of a 15-20% share "in six months" became 8.4% in Q1 and ${OM.at(-1)[2]}% in August, while TVS, Bajaj, Ather and Hero captured a market growing 70%. We model {{F.volume.0|num}} / {{F.volume.1|num}} / {{F.volume.2|num}} deliveries in FY27-29E and EBITDA margins of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}.` },
    { h: 'Cash, dilution and governance', p: 'Net debt was ~₹460 cr after the QIP and rises by ~₹1,000 cr a year on our numbers; a rights issue (up to ₹1,000 cr) and a further ₹1,500 cr enabling resolution were approved in September. The auditor qualified its FY26 opinion on internal controls (inventory checks) and the Q1FY27 review (a ₹57 cr PLI-penalty reversal); SEBI issued a show-cause notice in Apr-2026; the founder\'s other companies (Krutrim, ANI Technologies) trade with Ola; the CFO and COO left within nine months.' },
    { h: 'Valuation: fair only on its own history', p: `At ₹${n1(price)} the stock trades on ${n1(evNow)}x our FY28E and ${n1(evSep)}x Sep-28E revenue, close to its 12-month forward median of ${n1(EVS.med)}x, so the house rule gives a target near the price. But that history was set while the company shrank: at the ${mv('ath').mult}x we derive for Ather, a faster-growing, nearly breakeven rival, Ola is worth ₹${n0(mv('ath').value)}, and a DCF on our forecasts gives no equity value. Six of eight houses in Bloomberg's Aug-2026 count say Sell.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (qualified internal controls)', v: 'AMBER' },
    { k: 'Governance and regulators', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'RED' },
    { k: 'Funding (net debt, more equity needed)', v: 'RED' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Rights issue of up to ₹1,000 cr (approved 28-Sep-2026; price and ratio still to be set) and the separate ₹1,500 cr enabling resolution: how much, at what price, and whether the founder takes up his share (he said he will).',
    'Q2FY27 results (due by mid-November 2026): the first quarter with dealers; whether opex reaches the ₹300-325 cr target and gross margin holds at 30%+.',
    'Monthly Vahan registrations through the festive season: 7.7% share in August; does the dealer network lift it towards 10%+?',
    'Cell business: 6 GWh commissioned by end-Sep-2026, yields from ~80% to 90%+, first Mahashakti (grid storage) revenue in Q3-Q4FY27, and the equity raise in the cell subsidiary for 6 → 20 GWh.',
    'Regulators: SEBI show-cause (Apr-2026), CCPA complaints case, PLI-Auto and ACC-PLI claims (ACC timelines extended on 12-Aug-2026).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Quarterly deliveries: 125k in Q1FY25, 20k in Q4FY26, 39k in Q1FY27', unit: 'Vehicles delivered', x: QL, series: [{ name: 'Deliveries', values: SQ.map(q => q.units), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
      { type: 'line', title: `E-2W market share: ${OM[1][2]}% in Feb-2026, ${OM.at(-1)[2]}% in Aug (29% in FY25)`, unit: 'Ola share of e-2W registrations (%)', x: OM.map(m => m[0]), series: [{ name: 'Market share', values: OM.map(m => m[2]), fmt: 'pct' }], labels: 'all', min: 0, max: 12, source: `${D.competition.olaMonthlySrc}` },
    ] },
    { pair: [
      { type: 'line', title: 'Gross margin: 14% in Q4FY25, 30-38% since', unit: 'Consolidated gross margin (%)', x: GQ.map(q => q.q), series: [{ name: 'Gross margin', values: GQ.map(q => q.gmPct), fmt: 'pct' }], labels: 'all', source: 'Company presentations (Q4FY26 includes PLI; 33.5% without it)' },
      { type: 'column', title: 'Opex (incl. lease rent) cut from ₹844 cr to ₹333 cr a quarter', unit: '₹ crore a quarter', x: GQ.map(q => q.q), series: [{ name: 'Operating expenses', values: GQ.map(q => q.opex), fmt: 'num' }], labels: 'all', source: 'Company presentations; Q1FY27 includes a ₹55 cr one-off reversal' },
    ] },
    { pair: [
      { type: 'column', title: `Deliveries: 3.6 lakh in FY25, 1.7 lakh in FY26, ${n1(F.volume[2] / 1e5)} lakh by FY29E`, unit: 'Vehicles delivered', x: 'fin.labels', from: 'FY24', to: 'FY29E', series: [{ name: 'Deliveries', ref: 'kpi.units', fmt: 'num' }], labels: 'all', source: 'Company; GAM estimates FY27-29E' },
      { type: 'column', title: 'EBITDA stays negative to FY29E on our numbers', unit: 'EBITDA before other income (₹ crore)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/Sales: ${n1(evNow)}x now vs ${n1(EVS.med)}x 12-month median`, unit: 'EV ÷ next full-year revenue (x)', x: X.evs.map(x => x[0]), series: [{ name: 'Forward EV/Sales', values: X.evs.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; GAM estimates of FY27-28E revenue; shares and net debt step on the Jun-2026 QIP' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-2026)', unit: `₹ per share; CMP ₹${n1(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes, 21-May to 29-Sep-2026 (median ₹${n0(medTp)}), GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P2.competition, P3.volumes, P3.economics, P3.cell, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

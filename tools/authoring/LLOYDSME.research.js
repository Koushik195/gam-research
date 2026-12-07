// Lloyds Metals report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, ferrous / MDO / copper chapters, moat, Q1FY27, earnings quality, ownership, governance, forecasts,
// street, valuation, verdict, glossary, statement notes). Shared inputs in LLOYDSME.ctx.js; forecast and valuation figures
// are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./LLOYDSME.ctx');
const { C, SG, F, A, V, AS, n0, n1, pc, price, MULT, OWN, OWN5, evMove, rating, postQ1, medTp, evSeries, evNowFy28, peNowFy28, segE, ndBy, parts, mv, ST, POST } = X;
const P2 = require('./LLOYDSME.part2'), P3 = require('./LLOYDSME.part3'), P4 = require('./LLOYDSME.part4'), P5 = require('./LLOYDSME.part5'), P6 = require('./LLOYDSME.part6');
const H = C.history5y, Q = C.q1fy27, SA = SG.annual;
const perShare = k => n0(parts[k].value / X.shares);
const street28 = ST.filter(s => s.ebitda?.FY28E && !s.broker.startsWith('Choice')).map(s => s.ebitda.FY28E); // consolidated estimates only (Choice is standalone)

const cover = {
  headline: 'A superb ore body, a debt-funded diversification and a full price',
  lead: `Lloyds Metals turned a dormant iron-ore lease in Gadchiroli into one of India's lowest-cost ore-and-pellet businesses: standalone EBITDA rose from ₹810 cr (FY23) to ₹4,516 cr (FY26) and ₹2,120 cr in Q1FY27 alone, at a 39% margin. It is now spending that success on a wire-rod mill, BHQ beneficiation, more pellets, a related-party mining contractor (Thriveni, TEIPL) and DRC copper, and net debt has gone from nil to ~₹19,000 cr. We forecast EPS of ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}} for FY27-29E. The street values LMEL as a **sum of the parts on EV/EBITDA (FY28-29E)**; so do we. Earnings broke upward in FY23, so the stock's own forward multiple is measured from Apr-2023 (median ${n1(OWN.med)}x), moved with the mining and steel peers' ${pc(evMove)} change over the same window: **${MULT.base}x Sep-28E EBITDA**, less net debt and the minorities' share, gives **{{dcf.tp|inr}}** ({{dcf.upside|chg}}). **${rating}**: the operating story is excellent, but at ${n1(evNowFy28)}x our FY28E EV/EBITDA the price already pays for it, and more.`,
  arguments: [
    { h: 'The ore-and-pellet machine is real', p: `Iron-ore output went from ${H.ironOreMt[0]} MT (FY22) to ${H.ironOreMt[4]} MT (FY26); FY27 guidance is 26 MT plus 7.75-8 MT of pellets. The 85 km slurry pipeline saves ₹500-600 a tonne of freight, and pellets earned ₹${n0(Q.pellets.ebitdaPerT)} a tonne in Q1FY27 against ₹${n0(Q.ironOre.ebitdaPerT)} for ore sold. This is a genuine cost advantage on a lease that runs to 2057.` },
    { h: 'Growth now comes with debt and related parties', p: `FY26 brought TEIPL (bought from the promoter group for ₹70 cr, with ₹5,373 cr of its own net debt), Surya Mines and 49% of Chemaf (~US$800 m of inherited debt). Net debt went from ₹${n0(ndBy[2025])} cr (Mar-25) to ₹${n0(ndBy[2026])} cr (Mar-26); capex of ₹12,000-15,000 cr a year keeps it rising to ~₹${n0(-F.treasury[2])} cr by Mar-29E in our model. Standalone LMEL also lent ₹1,959 cr to related parties.` },
    { h: 'Our earnings are at the low end of the street', p: `FY28E EBITDA of ₹{{F.ebitda.1|num}} cr vs ₹${n0(Math.min(...street28))}-${n0(Math.max(...street28))} cr for the brokers: we assume flat-to-softer ore and pellet prices, pellets only reaching the third plant in FY29, a steel mill ramping over two years and copper at about half of management's aspirations. EPS is lower still (₹{{F.eps.1|n1}} FY28E): depreciation and interest step up as projects commission, and outside shareholders take a rising share of TEIPL and copper.` },
    { h: 'Valuation: the price already pays the post-turnaround multiple', p: `At ₹${n0(price)} LMEL trades at ${n1(evNowFy28)}x FY28E EV/EBITDA (Mar-26 net debt) and ${n1(peNowFy28)}x FY28E EPS, above its own ${n1(OWN.med)}x forward median since Apr-2023, while mining and steel peers trade ${Math.abs(evMove).toFixed(1)}% below theirs. Ferrous (₹${perShare(0)}), TEIPL (₹${perShare(1)}) and copper (₹${perShare(2)}) less net debt (₹${n0(-parts[3].value / X.shares)}) and minorities (₹${n0(-parts[4].value / X.shares)}) give {{dcf.tp|inr}}. The street (median ₹${n0(medTp)}) adds capital work in progress and uses higher earnings; Nomura and I-Sec already call it fully priced.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'RED' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the monsoon quarter after softer ore and pellet prices in Jul-Aug.',
    'Chemaf financial closure and debt restructuring (management: within three to four months of Aug-2026; debt to fall 40-50%).',
    'Commissioning of the 1.2 MTPA wire-rod mill (Q4FY27) and the second-year ramp of the pellet plants.',
    'TEIPL margin: from 24.6% in Q1 to the guided 28-30% as fuel pass-through is negotiated.',
    'Capital allocation: any Board decision on the larger Konsari steel plant or Panguna (PNG); related-party loans and guarantees.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const fyA = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], fyF = F.years;
const ferA = [null, ...SA.filter(a => a.saEbitda).map(a => a.saEbitda)];
const ndPath = [ndBy[2024], ndBy[2025], ndBy[2026], Q.netDebtConsolidated, ...F.treasury.map(t => -t)];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Iron ore mined: ${H.ironOreMt[0]} MT (FY22) to ${H.ironOreMt[4]} MT (FY26), 26 MT guided`, unit: 'Iron-ore production (million tonnes)', x: [...fyA, 'FY27 guide'], series: [{ name: 'Production', values: [...H.ironOreMt, 26], fmt: 'n1' }], labels: 'all', source: 'AR FY26; Q1FY27 deck (FY27 guidance)' },
      { type: 'column', title: 'Standalone (ferrous) EBITDA: ₹810 cr (FY23) to ₹4,516 cr (FY26); GAM ₹7,800-9,400 cr', unit: 'LMEL standalone EBITDA (₹ crore)', x: [...fyA, ...fyF], series: [{ name: 'Ferrous EBITDA', values: [...ferA, ...segE('ferrous').map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Company decks (standalone); GAM estimates (ferrous segment)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Q1FY27 EBITDA per tonne: pellets and DRI earn 2.5-3x ore', unit: '₹ per tonne sold, Q1FY27', x: ['Iron ore', 'Pellets', 'DRI (sponge iron)'], series: [{ name: 'EBITDA/t', values: [Q.ironOre.ebitdaPerT, Q.pellets.ebitdaPerT, Q.dri.ebitdaPerT], fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck and call' },
      { type: 'column', title: 'Where FY27-29E EBITDA comes from: ferrous, TEIPL, copper', unit: 'EBITDA by part (₹ crore)', x: fyF, series: [{ name: 'Ferrous', values: segE('ferrous').map(Math.round) }, { name: 'MDO (TEIPL, 100%)', values: segE('mdo').map(Math.round) }, { name: 'Copper (100%)', values: segE('copper').map(Math.round) }], stacked: true, labels: 'none', source: 'GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Net debt: from net cash (Mar-24) to ~₹19,000 cr (Jun-26) and rising', unit: 'Net debt (₹ crore; negative = net cash)', x: ['Mar-24', 'Mar-25', 'Mar-26', 'Jun-26', 'Mar-27E', 'Mar-28E', 'Mar-29E'], series: [{ name: 'Net debt', values: ndPath.map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in balance sheets; CFO on the Q1 call (Jun-26, approximate); GAM estimates' },
      { type: 'column', title: 'Capex: ₹750 cr (FY24) to ₹9,962 cr (FY26), ₹12,000-15,000 cr ahead', unit: 'Capex (₹ crore)', x: ['FY24', 'FY25', 'FY26', ...fyF], series: [{ name: 'Capex', values: [A.capex[A.labels.indexOf('FY24')], A.capex[A.labels.indexOf('FY25')], A.capex[A.labels.indexOf('FY26')], ...AS.capex].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates (guided ₹11,000-11,500 cr a year, then ₹15,000-20,000 cr)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(evNowFy28)}x FY28E now; ${n1(OWN.med)}x median since the Apr-2023 break`, unit: 'EV ÷ next full-year EBITDA (x)', x: evSeries.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: evSeries.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and balance sheets; realised EBITDA (standalone before Jul-2025, pro forma after), GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (post-Q1 notes)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...postQ1.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...postQ1.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes 11-12 Aug-2026; all five standing targets' median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.ferrous, P3.mdo, P3.copper, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

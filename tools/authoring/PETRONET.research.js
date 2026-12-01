// Petronet LNG report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, terminals and volumes, use-or-pay and trading, projects, moat, Q1FY27, earnings quality, ownership, governance,
// forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in PETRONET.ctx.js; forecast and
// valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./PETRONET.ctx');
const { projectsDcf } = require('./PETRONET.proj');
const { C, SG, F, A, n0, n1, pc, price, mv, MULT, FM, peMove, epsSep, rating, fwdWeekly, fwdNow, sepNow, epmHist, epmQ, AS, medTp, PEERS, shortName, bld, ASOF } = X;
const P2 = require('./PETRONET.part2'), P3 = require('./PETRONET.part3'), P4 = require('./PETRONET.part4'), P5 = require('./PETRONET.part5'), P6 = require('./PETRONET.part6');
const PJ = projectsDcf(X), VA = C.volumes;

const cover = {
  headline: 'A cash-rich toll road for LNG, spending its cash on petrochemicals just as its biggest supplier went silent',
  lead: `Petronet LNG handles the largest share of India's LNG imports at Dahej and Kochi and earns a contracted toll on every mmBtu. Qatar, its main supplier, stopped shipping in March-2026 when the Strait of Hormuz closed, a month after Dahej's capacity rose to 22.5 mmtpa. Customers' own cargoes and trading gains have kept profit up so far, but the next three years bring a ~₹27,000 cr petrochemical and terminal build, re-contracting of Dahej from 2028 and the end of the cash pile that pays ~₹750 cr of interest a year. We forecast EPS of ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}} for FY27-29E, flat on FY26's ₹26.1. The street values Petronet on P/E (PL 10x, BOBCAPS 9.5x) or DCF. The house rule (own forward P/E median since Apr-2021 of ${n1(FM.median)}x, moved by the gas peers' ${pc(peMove)}) gives **${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating} on our rule.** The street's median target is ₹${n0(medTp)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A good asset with a contracted toll', p: `Dahej ran at 92-97% in FY24-FY26 and is India's best-connected terminal (six evacuation pipelines). Regas tariffs (~₹69/mmBtu at Dahej) have risen ~5% a year, and use-or-pay clauses back the long-term bookings. EBITDA has been ₹5,200-5,500 cr a year since FY22.` },
    { h: 'But earnings are going sideways', p: `Volumes have not grown in five years (${n0(VA.totalTbtu[1])} TBTU in FY21, ${n0(VA.totalTbtu[6])} in FY26), Qatar is on force majeure, the last two quarters were flattered by one-offs (₹496 cr use-or-pay reversal, ₹494 cr trading and inventory gains), and the cash that earned ₹746 cr of interest in FY26 is being spent. Our EPS: ₹26.1 (FY26) to ₹{{F.eps.2|n1}} (FY29E).` },
    { h: 'The petchem bet changes the company', p: 'The ₹20,685 cr PDH-PP complex at Dahej (750 KTA propylene, 500 KTA polypropylene; ~42% complete, due mid-FY29) is larger than the whole FY26 gross block. Petronet has not disclosed its expected return. A regas utility becomes, in part, a commodity chemicals producer; returns fall (ROE 18.6% in FY26, {{F.roe.2|pct}} in FY29E).' },
    { h: 'Cheap on history, not on our numbers', p: `At ₹${n0(price)} the stock trades at ${n1(fwdNow)}x FY28E and ${n1(sepNow)}x Sep-28E EPS, a little above its own ${n1(FM.median)}x median, while gas peers trade ${n1(Math.abs(peMove))}% below theirs. On our flat EPS that is not cheap. Our projects-adjusted DCF gives ₹${n0(PJ.byFactor[0])} with the projects worth nothing and ₹${n0(PJ.byFactor[1])} if they earn their cost of capital: the market is already paying for some petchem success.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['EBITDA (₹ cr)', 'ebitda', 'num'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): volumes without Qatar, and whether trading gains continue.',
    'QatarEnergy lifting the force majeure (declared month by month) once the Strait of Hormuz reopens.',
    'Re-contracting of Dahej capacity with GAIL, IOC, BPCL and GSPC for the renewed Qatar volume from 2028 (management: in 2-3 quarters).',
    'Mechanical completion of the Kochi-Bengaluru pipeline (guided for end-Q2FY27) and Kochi utilisation.',
    'Petchem progress (~42%), propane sourcing and any disclosure of project returns; third jetty (FY28).',
  ],
};

const vYears = [...VA.years, ...F.years];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Volumes: flat for five years, then the Qatar shock', unit: 'LNG processed (TBTU)', x: vYears, series: [{ name: 'Volume', values: [...VA.totalTbtu.map(Math.round), ...bld.map(r => r.v)], fmt: 'num' }], labels: 'all', source: 'Annual reports FY23, FY25, FY26; GAM estimates FY27-29E' },
      { type: 'column', title: 'EBITDA per mmBtu: ₹57-65 since FY22', unit: 'EBITDA ÷ volume (₹ per mmBtu)', x: [...epmHist.map(x => x.fy), ...F.years], series: [{ name: '₹/mmBtu', values: [...epmHist.map(x => Math.round(x.v * 10) / 10), ...AS.build.ebitdaPerMmbtu], fmt: 'n1' }], labels: 'all', source: 'Screener.in (consolidated EBITDA); annual reports (TBTU); GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA per mmBtu: ~₹50 without one-offs', unit: '₹ per mmBtu', x: epmQ.map(x => x.q), series: [{ name: 'Reported', values: epmQ.map(x => Math.round(x.v * 10) / 10), fmt: 'n1' }, { name: 'Without disclosed one-offs', values: epmQ.map(x => Math.round(x.core * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Screener.in; Q4FY26 and Q1FY27 calls (use-or-pay reversal, trading and inventory gains)' },
      { type: 'column', title: 'EPS: flat at ~₹26 through the capex cycle', unit: 'EPS (₹)', x: 'fin.labels', from: 'FY20', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Capex: ~₹9,000 cr a year in FY27-28E vs ~₹2,500 cr in FY26', unit: '₹ crore', x: 'fin.labels', from: 'FY20', series: [{ name: 'Capex', ref: 'fin.capex', fmt: 'num' }], labels: 'all', source: 'Screener.in; company guidance; GAM estimates' },
      { type: 'line', title: `Forward P/E: ${n1(fwdNow)}x FY28E now; median since 2021 ${n1(FM.median)}x`, unit: 'Price ÷ next full-year EPS (x)', x: fwdWeekly.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdWeekly.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Target multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in; GAM estimates FY27-28E' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Trailing P/E at 30-Sep-2026: Petronet vs gas peers', unit: 'P/E (x)', x: PEERS.filter(p => ['PETRONET', 'GAIL', 'IGL', 'MGL'].includes(p.symbol)).map(p => shortName(p.symbol)), series: [{ name: 'P/E', values: PEERS.filter(p => ['PETRONET', 'GAIL', 'IGL', 'MGL'].includes(p.symbol)).map(p => p.pe), fmt: 'x' }], labels: 'all', highlight: 'Petronet LNG', source: 'Screener.in; NSE close 30-Sep-2026 (Adani Total Gas at ~100x not shown)' },
      { type: 'hbar', title: 'Target, cross-checks and the street', unit: '₹ per share', x: ['P/E target', 'EV/EBITDA', 'DCF (engine)', 'DCF, petchem at 0.5x cost', 'Street median', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), PJ.byFactor[0.5], medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'P/E target', source: 'GAM Research; broker notes to 28-Sep-2026' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.terminals, P3.contracts, P3.projects, P3.moat, p.financials, p.seasons, P4.guidance, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

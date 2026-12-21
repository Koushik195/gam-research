// Nava Ltd: write the derived valuation inputs into assumptions.json. NAVA.mult.js derives the EV/EBITDA multiple (own
// one-year-forward EV/EBITDA median since 1-Apr-2021, every weekly close, × the nine other Power names' five-year move,
// −1.50%; bull/bear = 75th/25th percentile × move; nearest half-turn) and the P/E cross-check multiple. Every operating
// part gets the same multiple: none of Nava's businesses has a listed history of its own, so each takes the company's own
// median on the SOTP's metric (PLAYBOOK §7c). Parts valued at 100% are Zambia (65% owned), so ZCCM-IH's 35% of Zambia's
// equity value (at the same multiple, less Zambia's own net debt) is deducted once. Avocado and sugar are added at the cost
// spent by Sep-27E (they earn nothing material inside Sep-28E EBITDA; their EBITDA is left out of the parts).
// Usage: node tools/authoring/NAVA.val.js (also run by NAVA.js). One pass converges (multiples do not change EBITDA/EPS).
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'NAVA', 'research', 'assumptions.json');
const AGRI_MAR26 = 409.8; // ₹ cr invested at Mar-26: Kawambwa Sugar equity ₹146.27 cr + Nava Avocado equity ₹142.37 cr + NAPL loan ₹121.16 cr (AR FY26 AOC-1, related-party note)
const ZND = { phase2Usd: 290, mselUsd: 61, cashUsd: 40 }; // Zambia at Sep-27E: Phase II fully drawn, solar after first repayments, working cash (GAM)

const agriAt = cb => AGRI_MAR26 + cb[0].avocado + cb[0].sugar + (cb[1].avocado + cb[1].sugar) / 2;
const zamNetDebt = fx => (ZND.phase2Usd + ZND.mselUsd - ZND.cashUsd) * (fx[0] + fx[1]) / 2 / 10;

function syncVal() {
  delete require.cache[require.resolve('./NAVA.mult')];
  const X = require('./NAVA.mult');
  const { MULT, OWN, FAC, PEMULT, PEOWN, MV5, evRows, M } = X;
  const F = M.forecast.F, sep = a => (a[1] + a[2]) / 2;
  const n1 = v => (Math.round(v * 10) / 10).toFixed(1), n0 = v => Math.round(v).toLocaleString('en-IN');
  const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation);
  const peers = MV5.map(r => `${r.s} ${pc1(r.mvEv)}`).join(', ');
  const why = `Own one-year-forward EV/EBITDA since 1-Apr-2021 (no trough inside the window; turnaround rule not applicable; EV = market value + borrowings + minorities − cash − investments at the latest published March balance sheet; forward EBITDA before other income and before ECL movements on the ZESCO receivable): median ${n1(OWN.med)}x on ${OWN.n} weekly closes (25th ${n1(OWN.p25)}x, 75th ${n1(OWN.p75)}x), × the nine other Power names' five-year EV/EBITDA move (${peers}; median ${pc1(FAC.ev)}) = ${n1(OWN.med * (1 + FAC.ev / 100))}x → ${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x).`;
  const roll = { year: 'Sep-28E', roll: ['FY28E', 'FY29E', 0.5] };
  const agri = Math.round(agriAt(as.capexBuild)), znd = Math.round(zamNetDebt(as.zamBuild.fx));
  const zamSep = F.seg?.zam ? sep(F.seg.zam.adjEbitda) : 0;
  const nciAdj = m => -Math.round(0.35 * (zamSep * m - znd));
  as.valuation = { method: 'sotp', round: 1, parts: [
    { name: 'Zambia: Maamba Phase I and II, solar (100%)', seg: 'zam', field: 'adjEbitda', ...roll, metricLabel: 'Sep-28E EBITDA before other income (½ FY28E + ½ FY29E)', multiple: { ...MULT }, note: `No listed history of its own: Nava's own forward EV/EBITDA × the sector factor (house rule). ${why}` },
    { name: 'India power, O&M services and corporate', seg: 'inp', field: 'adjEbitda', ...roll, metricLabel: 'Sep-28E EBITDA', multiple: { ...MULT }, note: 'Same multiple (house rule: no listed history of its own).' },
    { name: 'Ferro alloys', seg: 'fap', field: 'adjEbitda', ...roll, metricLabel: 'Sep-28E EBITDA', multiple: { ...MULT }, note: 'Same multiple (house rule). Listed manganese-alloy makers are not in the house peer set.' },
    { name: 'Avocado and sugar at cost', adj: { base: agri, bull: agri, bear: Math.round(agri / 2) }, metricLabel: `Invested at Mar-26 ₹${n0(AGRI_MAR26)} cr + FY27E + ½ FY28E spend (capexBuild); bear at half of cost`, note: 'Start-ups: the avocado farm is planting until May-2027 and sugar commissions in Q4FY28, so their EBITDA is not in the parts. Cost = zero net present value; the bear case halves it.' },
    { name: 'Less: net debt at Sep-27E', netCash: true, roll: ['FY27E', 'FY28E', 0.5], metricLabel: '½ Mar-27E + ½ Mar-28E: borrowings less cash and investments (model)', note: 'Model forecast; includes all project debt (Phase II, solar, sugar) and the cash spent on agribusiness.' },
    { name: 'Less: ZCCM-IH\'s 35% of Zambia', adj: { base: nciAdj(MULT.base), bull: nciAdj(MULT.bull), bear: nciAdj(MULT.bear) }, metricLabel: `35% × (Zambia Sep-28E EBITDA ₹${n0(zamSep)} cr × the multiple − Zambia net debt ₹${n0(znd)} cr at Sep-27E)`, note: `Zambia is valued at 100% above, so the minority is deducted once, at the same multiple. Zambia net debt = Phase II US$${ZND.phase2Usd} m + solar US$${ZND.mselUsd} m − cash US$${ZND.cashUsd} m (GAM). Minorities at Mar-26 book (₹2,019 cr) shown as a sensitivity.` },
  ], blend: { round: 10, methods: [
    { key: 'sotp', name: 'Sum of the parts (EV/EBITDA)', method: 'sotp', role: 'primary', why: `No broker with a current note discloses a method, so the method is ours: how the house values private power producers with several businesses (Tata Power, JSW Energy, Torrent Power, Adani Power). Zambia, India power and ferro alloys on Sep-28E EBITDA × ${MULT.base}x, avocado and sugar at cost, less net debt at Sep-27E and ZCCM-IH's 35% of Zambia. ${why}` },
    { key: 'pe', name: 'P/E', method: 'pe', role: 'cross-check', ...roll, multiple: { ...PEMULT }, why: `Own one-year-forward P/E since 1-Apr-2021 on EPS to owners before material one-offs (ECL movements, kwacha deferred tax, FX, insurance claim): median ${n1(PEOWN.med)}x, × the nine peers' five-year P/E move (${pc1(FAC.pe)}): ${PEMULT.base}x Sep-28E EPS (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x).` },
    { key: 'dcf', name: 'DCF', method: 'dcf', role: 'cross-check', why: 'Tests whether cash flows after the Phase II, solar and sugar spend support the primary value; WACC 14.25% for Zambian country risk.' },
  ] } };
  const changed = JSON.stringify(as.valuation) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`NAVA.val: updated. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}, agri ₹${agri} cr, Zambia ND ₹${znd} cr, NCI ${nciAdj(MULT.base)}. Re-run node src/model.js NAVA.`); }
  else console.log(`NAVA.val: unchanged. EV/EBITDA ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)} (${evRows.length} closes)`);
  return { changed };
}

module.exports = { syncVal, agriAt, zamNetDebt, AGRI_MAR26, ZND };
if (require.main === module) syncVal();

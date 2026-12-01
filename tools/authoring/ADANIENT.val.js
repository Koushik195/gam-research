// Adani Enterprises: valuation derivations (house rule, PLAYBOOK §4 and §7c), shared by ADANIENT.sync.js and the Part B
// files. AEL is an incubator whose businesses are unlisted, so (as for RELIANCE) each business takes the multiple of the
// closest listed peer set, from that set's own one-year-forward EV/EBITDA history:
//   Airports, Roads <- transport infrastructure (GMR Airports, Adani Ports, JSW Infrastructure, IRB Infrastructure). GMR is
//                      the only listed airport and IRB the only listed toll-road developer with a full history, so the
//                      natural sets have one name each; per the brief we widen to the transport-infrastructure group the
//                      market uses and show GMR-only and IRB-only as sensitivity rows.
//   ANIL            <- solar and wind equipment makers (Suzlon, Inox Wind, Waaree Energies, Premier Energies; Waaree and
//                      Premier listed in Oct/Sep-2024, so their history is short: kept, said so; Suzlon + Inox only as a
//                      sensitivity row).
//   Copper          <- non-ferrous metals set (Hindalco, Hindustan Zinc, NALCO, Hindustan Copper; Vedanta Aluminium
//                      listed in 2026 with no history, left out).
//   Mining services, IRM <- no listed MDO operator or coal trader: broker-anchored (Motilal Oswal, the only house that
//                      discloses, 12x for IRM and mining). The coal-mining set (Coal India, NMDC) is shown as a sensitivity.
// Level = median of the peers' own forward EV/EBITDA medians (weekly closes Apr-2021 to Mar-2025, so every forward year to
// FY26 is reported; trough years left out). Sector move = median of the peers' trailing EV/EBITDA at the 30-Sep-2026 close
// vs their own five-year median (Screener 'EV Multiple'). Base = level x (1 + move), nearest half-turn; bull = level (no
// move); bear = median of the peers' 25th percentiles x (1 + move). Same construction as RELIANCE.val.js.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..'), ASOF = '2026-09-30';
const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const pct = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const medOf = a => { const s = a.filter(x => x != null && isFinite(x)).sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const half = x => Math.round(x * 2) / 2;
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const lastFy = d => { const y = +d.slice(0, 4); return d >= `${y}-05-30` ? y : y - 1; };

// One-year-forward EV/EBITDA on weekly closes (EV = price x shares + borrowings + minority interest - cash - investments,
// at the last fiscal year-end published by that date; Screener consolidated).
function fwdEv(sym, from = '2021-04-01', to = '2025-03-31') {
  const S = scr(sym), pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'];
  const by = (t, row) => Object.fromEntries(t.periods.map((p, i) => [p, t.rows[row]?.[i]]).filter(([p]) => /^Mar \d{4}$/.test(p)).map(([p, v]) => [+p.slice(-4), v]));
  const sch = (sec, a, b) => Object.fromEntries(Object.entries(S.schedules?.[sec]?.[a]?.[b] || {}).filter(([p]) => /^Mar \d{4}$/.test(p)).map(([p, v]) => [+p.slice(-4), v]));
  const E = by(pl, 'Operating Profit'), eps = by(pl, 'EPS in Rs'), np = by(pl, 'Net Profit'), pfe = sch('profit-loss', 'Net Profit', 'Profit for EPS');
  const bor = by(bs, 'Borrowings'), inv = by(bs, 'Investments'), cash = sch('balance-sheet', 'Other Assets', 'Cash Equivalents'), nci = sch('balance-sheet', 'Other Liabilities', 'Non controlling int');
  const trough = fy => { const pk = Math.max(...[1, 2, 3].map(j => E[fy - j]).filter(v => v != null)); return !(E[fy] > 0) || E[fy] < 0.5 * pk; };
  const ser = S.charts.price.Price.filter(([d]) => d >= from && d <= to).map(([d, px]) => {
    const fy = fyOf(d), L = lastFy(d), sh = (pfe[L] ?? np[L]) / eps[L], net = (cash[L] || 0) + (inv[L] || 0) - (bor[L] || 0) - (nci[L] || 0);
    return [d, fy, (px * sh - net) / E[fy]]; }).filter(([, fy, x]) => E[fy] > 0 && isFinite(x));
  const kept = ser.filter(([, fy]) => !trough(fy)), v = kept.map(x => x[2]);
  return { sym, med: pct(v, 0.5), p25: pct(v, 0.25), p75: pct(v, 0.75), n: kept.length, first: kept[0]?.[0], troughs: [...new Set(ser.filter(([, fy]) => trough(fy)).map(([, fy]) => `FY${String(fy).slice(2)}`))] };
}
function move(sym, P) {
  const S = scr(sym), f = (c, k) => (S.charts?.[c]?.[k] || []).filter(([d, x]) => d <= ASOF && d >= '2021-09-30' && x > 0).map(x => x[1]);
  const ev5 = pct(f('evEbitda', 'EV Multiple'), 0.5), pe5 = pct(f('pe', 'Price to Earning'), 0.5);
  return { ev: P.evEbitda, ev5, evMove: (P.evEbitda / ev5 - 1) * 100, pe: P.pe, pe5, peMove: (P.pe / pe5 - 1) * 100 };
}
const SETS = {
  tr: { label: 'Transport infrastructure', syms: ['GMRAIRPORT', 'ADANIPORTS', 'JSWINFRA', 'IRB'], excl: {} },
  anil: { label: 'Solar and wind equipment', syms: ['SUZLON', 'INOXWIND', 'WAAREEENER', 'PREMIERENE'], excl: {} },
  nf: { label: 'Non-ferrous metals', syms: ['HINDALCO', 'HINDZINC', 'NATIONALUM', 'HINDCOPPER'], excl: {} },
  min: { label: 'Coal and iron-ore mining (sensitivity)', syms: ['COALINDIA', 'NMDC'], excl: {} },
};
const NAMES = { GMRAIRPORT: 'GMR Airports', ADANIPORTS: 'Adani Ports', JSWINFRA: 'JSW Infrastructure', IRB: 'IRB Infrastructure', SUZLON: 'Suzlon Energy', INOXWIND: 'Inox Wind', WAAREEENER: 'Waaree Energies', PREMIERENE: 'Premier Energies', HINDALCO: 'Hindalco', HINDZINC: 'Hindustan Zinc', NATIONALUM: 'NALCO', HINDCOPPER: 'Hindustan Copper', COALINDIA: 'Coal India', NMDC: 'NMDC', ADANIENT: 'Adani Enterprises' };
const ALL = Object.values(SETS).flatMap(s => s.syms);
const PEERS = peersAsOf(['ADANIENT', ...ALL], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const D = {};
for (const [k, s] of Object.entries(SETS)) {
  const rows = s.syms.map(sym => ({ sym, name: NAMES[sym], ...fwdEv(sym), ...move(sym, P[sym]), excluded: !!s.excl[sym] }));
  const used = rows.filter(r => !r.excluded);
  const level = medOf(rows.map(r => r.med)), p25 = medOf(rows.map(r => r.p25)), p75 = medOf(rows.map(r => r.p75));
  const mv = medOf(used.map(r => r.evMove)), mvPe = medOf(used.map(r => r.peMove));
  D[k] = { ...s, rows, level, p25, p75, move: mv, movePe: mvPe, mult: { base: half(level * (1 + mv / 100)), bull: half(level), bear: half(p25 * (1 + mv / 100)) }, multPe: half(level * (1 + mvPe / 100)) };
}
// Sub-set sensitivities (one-name natural sets; long-history ANIL peers)
const sub = (k, syms) => { const r = D[k].rows.filter(x => syms.includes(x.sym)); const lv = medOf(r.map(x => x.med)), mv = medOf(r.map(x => x.evMove)); return { level: lv, move: mv, mult: half(lv * (1 + mv / 100)) }; };
const SUB = { aptGmr: sub('tr', ['GMRAIRPORT']), roadIrb: sub('tr', ['IRB']), anilLong: sub('anil', ['SUZLON', 'INOXWIND']) };
const own = fwdEv('ADANIENT'), ownMove = move('ADANIENT', P.ADANIENT);
// Broker anchors: Motilal Oswal initiation (27-Aug-2026, reiterated 9-Sep-2026), Exhibit 87, Sep-28E EV/EBITDA
const STREET = { apt: 35, anil: 20, dc: 30, irmms: 12, road: 11, cu: 10 };
const MULT = {
  apt: D.tr.mult, road: D.tr.mult, anil: D.anil.mult, cu: D.nf.mult,
  ms: { base: STREET.irmms, bull: STREET.irmms, bear: STREET.irmms },
  irm: { base: STREET.irmms, bull: STREET.irmms, bear: D.min.mult.base },
};

module.exports = { ASOF, SETS, NAMES, D, P, PEERS, SUB, own, ownMove, STREET, MULT, half, medOf, pct, fwdEv, move };
if (require.main === module) {
  for (const [k, d] of Object.entries(D)) console.log(k, 'level', d.level.toFixed(2), 'p25', d.p25.toFixed(2), 'move', d.move.toFixed(1), 'pe-move', d.movePe.toFixed(1), JSON.stringify(d.mult), d.rows.map(r => `${r.sym} ${r.med?.toFixed(1)} n${r.n} from ${r.first} [${r.troughs}] ev ${r.ev}/${r.ev5?.toFixed(1)} ${r.evMove?.toFixed(1)}`).join('; '));
  console.log('SUB', JSON.stringify(SUB), 'own fwd EV/EBITDA', own.med.toFixed(1), 'move', ownMove.evMove.toFixed(1), 'pe', ownMove.peMove.toFixed(1), 'MULT', JSON.stringify(MULT));
}

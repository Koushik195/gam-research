// Bharti Airtel: valuation derivations (PLAYBOOK §4, §7c), shared by BHARTIARTL.sync.js and the Part B files.
//  1) Telecom sector move (the B48 set at the top of BHARTIARTL.ctx.js): peers' trailing EV/EBITDA at the 30-Sep-2026 close vs
//     their five-year medians (Screener 'EV Multiple'), excluding Bharti itself and IDEA (distorted).
//  2) Own history: consolidated one-year-forward EV/EBITDA on weekly closes, Apr-2021 to the as-of date (forward = next full
//     fiscal year, as the house forwardMedian; FY27E/FY28E from our model). EV = price x shares + borrowings (incl. leases and
//     spectrum/AGR dues) + minority interest at book - cash - investments, at the last fiscal year-end published by that date.
//     It blends India, Africa and Indus, so it cannot price the India business alone (Airtel Africa's price history is not in
//     our data): it is the group cross-check, not the segment multiple.
//  3) India multiple (base, lead's decision 04-Dec-2026) = own forward EV/EBITDA median with Indus stripped (val2) x the sector move;
//     the street's India multiple (12x) x the move = 11x is a sensitivity row.
//  4) Listed stakes at the 30-Sep market value less 20% (§7c); India net debt at Sep-27E from a cash-flow bridge.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { TELECOM_SET } = require('./BHARTIARTL.peers');
const ROOT = path.join(__dirname, '..', '..'), ASOF = '2026-09-30';
const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const medOf = a => { const s = a.filter(x => x != null && isFinite(x)).sort((x, y) => x - y), n = s.length; return n ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : null; };
const pct = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const half = x => Math.round(x * 2) / 2;
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const lastFy = d => { const y = +d.slice(0, 4); return d >= `${y}-05-30` ? y : y - 1; };

// 1) sector move
const SET = ['IDEA', 'INDUSTOWER', 'TATACOMM', 'RAILTEL', 'BHARTIHEXA', 'BHARTIARTL'];
const NAMES = { BHARTIARTL: 'Bharti Airtel', IDEA: 'Vodafone Idea', INDUSTOWER: 'Indus Towers', TATACOMM: 'Tata Communications', RAILTEL: 'RailTel', BHARTIHEXA: 'Bharti Hexacom' };
const P = Object.fromEntries(peersAsOf(SET, ASOF).map(p => [p.symbol, p]));
const moveOf = (sym, from = '2021-09-30') => { const S = scr(sym), f = (c, k) => (S.charts?.[c]?.[k] || []).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]);
  const ev5 = medOf(f('evEbitda', 'EV Multiple')), pe5 = medOf(f('pe', 'Price to Earning'));
  return { sym, name: NAMES[sym], ev: P[sym].evEbitda, ev5, evMove: (P[sym].evEbitda / ev5 - 1) * 100, pe: P[sym].pe, pe5, peMove: pe5 ? (P[sym].pe / pe5 - 1) * 100 : null }; };
const ROWS = SET.map(s => ({ ...moveOf(s), role: s === 'BHARTIARTL' ? 'self' : TELECOM_SET.excluded[s] ? 'excluded' : TELECOM_SET.sensitivityOnly[s] ? 'sensitivity' : 'used' }));
const USED = ROWS.filter(r => r.role === 'used');
const MOVE = medOf(USED.map(r => r.evMove)), MOVE_PE = medOf(USED.map(r => r.peMove));
const SUBSETS = { 'Indus + Tata Comm only (no widening)': medOf(ROWS.filter(r => ['INDUSTOWER', 'TATACOMM'].includes(r.sym)).map(r => r.evMove)),
  'Including Vodafone Idea': medOf(ROWS.filter(r => r.role === 'used' || r.sym === 'IDEA').map(r => r.evMove)) };
const HEXA_LISTED = moveOf('BHARTIHEXA', '2024-10-01'); // since-listing window (IPO months skipped)

// 2) own consolidated forward EV/EBITDA (needs the built model for FY27E/FY28E)
function ownFwdEv(M, from = '2021-04-01', to = ASOF) {
  const S = scr('BHARTIARTL'), pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'];
  const by = (t, row) => Object.fromEntries(t.periods.map((p, i) => [p, t.rows[row]?.[i]]).filter(([p]) => /^Mar \d{4}$/.test(p)).map(([p, v]) => [+p.slice(-4), v]));
  const sch = (sec, a, b) => Object.fromEntries(Object.entries(S.schedules?.[sec]?.[a]?.[b] || {}).filter(([p]) => /^Mar \d{4}$/.test(p)).map(([p, v]) => [+p.slice(-4), v]));
  const E = by(pl, 'Operating Profit'), eps = by(pl, 'EPS in Rs'), pfe = sch('profit-loss', 'Net Profit', 'Profit for EPS');
  M.forecast.F.years.forEach((y, i) => (E[2000 + +y.slice(2, 4)] = M.forecast.F.ebitda[i]));
  const bor = by(bs, 'Borrowings'), inv = by(bs, 'Investments'), cash = sch('balance-sheet', 'Other Assets', 'Cash Equivalents'), nci = sch('balance-sheet', 'Other Liabilities', 'Non controlling int');
  const trough = fy => { const pk = Math.max(...[1, 2, 3].map(j => E[fy - j]).filter(v => v != null)); return !(E[fy] > 0) || E[fy] < 0.5 * pk; };
  const ser = S.charts.price.Price.filter(([d]) => d >= from && d <= to).map(([d, px]) => {
    const fy = fyOf(d), L = lastFy(d), sh = pfe[L] / eps[L], net = (cash[L] || 0) + (inv[L] || 0) - (bor[L] || 0) - (nci[L] || 0);
    return [d, fy, (px * sh - net) / E[fy]]; }).filter(([, fy, x]) => E[fy] > 0 && isFinite(x));
  const kept = ser.filter(([, fy]) => !trough(fy)), v = kept.map(x => x[2]);
  return { med: pct(v, 0.5), p25: pct(v, 0.25), p75: pct(v, 0.75), n: kept.length, last: ser.at(-1), troughs: [...new Set(ser.filter(([, fy]) => trough(fy)).map(([, fy]) => `FY${String(fy).slice(2)}`))], series: kept.map(([d, , x]) => [d, Math.round(x * 100) / 100]) };
}

// 3) street India-business multiples (result notes of 5-6 Aug-2026; deep.json street table)
const STREET_INDIA = [['Motilal Oswal (wireless + homes, Sep-28E; DTH 5x, enterprise 10x)', 12], ['Emkay (India ex-Indus, Jun-28E TTM)', 12], ['PL Capital (India, implied, FY28E)', 12.2], ['Axis (mobile 10x, homes 9x, DTV 8x, enterprise 7x, FY28E; blended)', 9.86]];
const STREET_MED = medOf(STREET_INDIA.map(x => x[1]));
// Street-anchored India multiple: sensitivity only since 04-Dec-2026 (lead's decision: the rule as written, as RELIANCE's Jio).
const STREET_MULT = { base: half(STREET_MED * (1 + MOVE / 100)), bull: half(STREET_MED), bear: half(pct(STREET_INDIA.map(x => x[1]), 0) * (1 + MOVE / 100)) };
// BASE (house rule): Bharti's own consolidated forward EV/EBITDA median since Apr-2021, Indus stripped out (BHARTIARTL.val2.js),
// x the telecom sector move, nearest half-turn. Bull: the own median, no move. Bear: own 25th percentile x the move.
const MF = path.join(ROOT, 'data', 'models', 'BHARTIARTL.json');
const CORE = fs.existsSync(MF) ? require('./BHARTIARTL.val2').ownFwdEvCore(JSON.parse(fs.readFileSync(MF, 'utf8'))) : { med: 8.57, p25: 7.47 };
const MULT = { base: half(CORE.med * (1 + MOVE / 100)), bull: half(CORE.med), bear: half(CORE.p25 * (1 + MOVE / 100)) };
const HEXA_SHARE = 4890 / 68035; // Hexacom FY26 EBITDA (Screener operating profit) / Mobile India FY26 EBITDA (KPI workbook)

// 4) listed stakes at 30-Sep-2026, market value less 20% (§7c)
const DISC = 0.20;
const AAF = { sharesMn: 595.204251 / 0.1631 - 10.2, stake: 0.7911, pence: 308.44, gbpinr: 128.0882,
  note: 'Airtel Africa shares in issue ~3,639 mn (595,204,251 ICIL shares = 16.31%, less ~10.2 mn bought back to 30-Jun); Bharti 79.11% (Q1FY27 results note 4). Price: VWAP of the buyback purchases of 21-28 Sep-2026 (308.44p; RNS 29-Sep-2026), the last LSE price we can source on or before 30-Sep. GBP/INR 128.09 (RBI reference rate, 18-Sep-2026).' };
AAF.valueCr = AAF.sharesMn * 1e6 * AAF.stake * AAF.pence / 100 * AAF.gbpinr / 1e7;
const STAKES = {
  afr: { name: 'Airtel Africa', stake: AAF.stake, mcap: AAF.sharesMn * 1e6 * AAF.pence / 100 * AAF.gbpinr / 1e7, value: AAF.valueCr },
  indus: { name: 'Indus Towers', stake: 0.5126, mcap: P.INDUSTOWER.mcapCr, value: 0.5126 * P.INDUSTOWER.mcapCr },
  hexa: { name: 'Bharti Hexacom', stake: 0.70, mcap: P.BHARTIHEXA.mcapCr, value: 0.70 * P.BHARTIHEXA.mcapCr },
};
for (const s of Object.values(STAKES)) s.net = s.value * (1 - DISC);

// 5) India net debt (ex Indus, ex Hexacom) at Sep-27E: Jun-26 actual less 15 months of free cash flow (bridge in BHARTIARTL.sync.js)
const ND = { indiaSaJun26: 103477, indusMar26: 21127 - 4316 - 1552, hexaMar26: 6137 - 631 - 61, africaJun26: 53762, consJun26: 157240, nciJun26: 38832, agrSubJudice: 34704, carlyleNxtra: 4800 };
ND.exSubsJun26 = ND.indiaSaJun26 - ND.indusMar26 - ND.hexaMar26;

module.exports = { ASOF, SET, NAMES, P, ROWS, USED, MOVE, MOVE_PE, SUBSETS, HEXA_LISTED, ownFwdEv, STREET_INDIA, STREET_MED, STREET_MULT, CORE, MULT, HEXA_SHARE, DISC, AAF, STAKES, ND, medOf, pct, half };
if (require.main === module) {
  console.log('rows', ROWS.map(r => `${r.sym}[${r.role}] ev ${r.ev}/${r.ev5.toFixed(1)} ${r.evMove.toFixed(1)}% pe ${r.peMove?.toFixed(1)}`).join('; '));
  console.log('move', MOVE.toFixed(2), 'pe', MOVE_PE.toFixed(2), JSON.stringify(SUBSETS), 'hexa since Oct-24', HEXA_LISTED.evMove.toFixed(1));
  console.log('street med', STREET_MED, 'STREET_MULT', JSON.stringify(STREET_MULT), 'CORE', CORE.med.toFixed(2), CORE.p25.toFixed(2), 'MULT', JSON.stringify(MULT), 'stakes', JSON.stringify(Object.fromEntries(Object.entries(STAKES).map(([k, s]) => [k, [Math.round(s.mcap), Math.round(s.value), Math.round(s.net)]]))), 'ND exSubs Jun26', ND.exSubsJun26);
  const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BHARTIARTL.json'), 'utf8'));
  const o = ownFwdEv(M); console.log('own fwd EV/EBITDA', o.med.toFixed(2), o.p25.toFixed(2), o.p75.toFixed(2), o.n, o.troughs, 'last', JSON.stringify(o.last));
}

// Power Finance Corporation initiation: shared context, part 2 (peers and the sector factor), as of 30-Sep-2026.
// The base factor reproduces the ten-lender P/B move of our HDB Financial report (HDBFS.ctx.js peer() logic, copied
// here, not edited there): each lender's Screener P/B at the 30-Sep-2026 close (scaled from the last weekly point
// to the NSE close) against its own median since 30-Sep-2021; the factor is the median of the ten moves.
// Sensitivities: the same on exact book (price ÷ Screener's book value per share, not the 0.1x-rounded P/B), the
// post-break window (medians since Apr-2023), and the government-financier set (REC, IRFC, HUDCO; PFC excluded).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const ASOF = '2026-09-30';
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const at = (s, d) => { const f = (s || []).filter(([x, v]) => x <= d && v != null); return f.length ? f[f.length - 1][1] : null; };
const medOf = a => { const s = a.filter(x => x != null).sort((x, y) => x - y), m = s.length / 2; return s.length ? (s.length % 2 ? s[Math.floor(m)] : (s[m - 1] + s[m]) / 2) : null; };
const TEN = ['BAJFINANCE', 'CHOLAFIN', 'SHRIRAMFIN', 'MUTHOOTFIN', 'SBICARD', 'MANAPPURAM', 'LTF', 'M&MFIN', 'POONAWALLA', 'ABCAPITAL'];
const GOV = ['RECLTD', 'IRFC', 'HUDCO'];
const NAMES = { BAJFINANCE: 'Bajaj Finance', CHOLAFIN: 'Cholamandalam', SHRIRAMFIN: 'Shriram Finance', MUTHOOTFIN: 'Muthoot Finance', SBICARD: 'SBI Cards', MANAPPURAM: 'Manappuram', LTF: 'L&T Finance', 'M&MFIN': 'M&M Financial', POONAWALLA: 'Poonawalla Fincorp', ABCAPITAL: 'Aditya Birla Capital', RECLTD: 'REC', IRFC: 'IRFC', HUDCO: 'HUDCO', PFC: 'PFC (consolidated)' };

function peer(sym) {
  const P0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
  const px = P0.charts.price.Price, wk = at(px, ASOF), c = closes[sym] ?? wk, k = c / wk;
  const pbS = P0.charts.pb?.['Price to book value'] || [], peS = P0.charts.pe?.['Price to Earning'] || [], bvS = P0.charts.pb?.['Book value'] || [];
  const med = (s, from, minN) => { const v = s.filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]).sort((a, z) => a - z); return v.length >= minN ? v[Math.floor(v.length / 2)] : null; };
  const exact = px.filter(([d]) => d <= ASOF).map(([d, p]) => [d, at(bvS, d) ? p / at(bvS, d) : null]);
  const pb = at(pbS, ASOF), pe = at(peS, ASOF);
  const o = { sym, name: NAMES[sym] || sym, close: c, pb: pb ? pb * k : null, pbMed5: med(pbS, '2021-09-30', 200), pbMedPost: med(pbS, '2023-04-01', 150), pe: pe ? pe * k : null, peMed5: med(peS, '2021-09-30', 200),
    pbExact: c / at(bvS, ASOF), pbExactMed5: med(exact, '2021-09-30', 200), bvps: at(bvS, ASOF) };
  const vs = (x, m) => (x && m ? (x / m - 1) * 100 : null);
  Object.assign(o, { pbVs5: vs(o.pb, o.pbMed5), pbVsPost: vs(o.pb, o.pbMedPost), peVs5: vs(o.pe, o.peMed5), pbExactVs5: vs(o.pbExact, o.pbExactMed5) });
  const pl = P0.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026'), bs = P0.tables['balance-sheet'], jb = bs.periods.indexOf('Mar 2026'), jb0 = bs.periods.indexOf('Mar 2025');
  const eq = i => bs.rows['Equity Capital'][i] + bs.rows.Reserves[i];
  o.roe = j >= 0 && jb0 >= 0 ? pl.rows['Net Profit'][j] / ((eq(jb) + eq(jb0)) / 2) * 100 : null; // Screener net profit (before minorities where consolidated)
  return o;
}
const P = Object.fromEntries([...TEN, ...GOV, 'PFC'].map(s => [s, peer(s)]));
const factor = {
  ten: { pb: medOf(TEN.map(s => P[s].pbVs5)), pe: medOf(TEN.map(s => P[s].peVs5)) },
  tenPost: { pb: medOf(TEN.map(s => P[s].pbVsPost)) },
  tenExact: { pb: medOf(TEN.map(s => P[s].pbExactVs5)) },
  gov: { pb: medOf(GOV.map(s => P[s].pbVs5)), pe: medOf(GOV.map(s => P[s].peVs5)) },
  govPost: { pb: medOf(GOV.map(s => P[s].pbVsPost)) },
  govExact: { pb: medOf(GOV.map(s => P[s].pbExactVs5)) },
};
const peerTable = { TEN, GOV, P, NAMES };
module.exports = { factor, peerTable };

if (require.main === module) {
  for (const s of [...TEN, ...GOV, 'PFC']) { const o = P[s]; console.log(s.padEnd(11), 'pb', o.pb?.toFixed(2), 'med5', o.pbMed5, 'vs', o.pbVs5?.toFixed(1), 'post', o.pbMedPost, o.pbVsPost?.toFixed(1), '| exact', o.pbExact.toFixed(2), o.pbExactMed5?.toFixed(2), o.pbExactVs5?.toFixed(1), '| pe', o.pe?.toFixed(1), o.peVs5?.toFixed(1), 'roe', o.roe?.toFixed(1)); }
  console.log(JSON.stringify(factor));
}

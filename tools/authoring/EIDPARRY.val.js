// EIDPARRY: valuation inputs derived from data (no picked numbers).
// 1. Sugar multiple (PLAYBOOK §7c sugar peer set, settled 7-Dec-2026): EID has no traded history of its sugar business
//    on its own, so the anchor is the sugar peers' five-year EV/EBITDA history: peer-median of each peer's median
//    (30-Sep-2021 to 30-Sep-2026, Screener weekly EV/EBITDA) x (1 + the set's five-year EV/EBITDA move, +47.1%),
//    rounded to the nearest half-turn. Bull/bear = peer-median 75th/25th percentile x the same factor.
//    Sensitivity: the three-name set without Balrampur (+33.3%).
// 2. Holding-company discount: EIDPARRY.hold.js (median / 25th / 75th percentile of 21 quarter-ends).
// 3. P/E cross-check: EID's own one-year-forward P/E median since Apr-2021 (forwardMedian; trough rule), on
//    reported EPS and on EPS before exceptional items (Screener "Profit for PE" / shares).
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { history, pctl } = require('./EIDPARRY.hold');
const RAW = path.join(__dirname, '..', '..', 'data', 'raw');
const ASOF = '2026-09-30', FROM = '2021-09-30';
const half = x => Math.round(x * 2) / 2;
const med = a => pctl(a, 0.5);
const SET_EV = ['TRIVENI', 'DALMIASUG', 'DHAMPURSUG', 'BALRAMCHIN'];
const SET_PE = ['DALMIASUG', 'DHAMPURSUG', 'BANARISUG', 'AVADHSUGAR', 'BALRAMCHIN'];
const NAMES = { TRIVENI: 'Triveni Engineering', DALMIASUG: 'Dalmia Bharat Sugar', DHAMPURSUG: 'Dhampur Sugar Mills', BALRAMCHIN: 'Balrampur Chini', BANARISUG: 'Bannari Amman Sugars', AVADHSUGAR: 'Avadh Sugar & Energy' };

function peerStats(set, metric) {
  const key = metric === 'ev' ? ['evEbitda', 'EV Multiple', 'evEbitda'] : ['pe', 'Price to Earning', 'pe'];
  const now = Object.fromEntries(peersAsOf(set, ASOF).map(p => [p.symbol, p]));
  return set.map(s => {
    const X = JSON.parse(fs.readFileSync(path.join(RAW, s, 'screener.json'), 'utf8'));
    const a = (X.charts?.[key[0]]?.[key[1]] || []).filter(([d, x]) => d >= FROM && d <= ASOF && x > 0).map(x => x[1]);
    const m = +med(a).toFixed(1), cur = now[s][key[2]];
    return { sym: s, name: NAMES[s], cur, med: m, p25: +pctl(a, 0.25).toFixed(2), p75: +pctl(a, 0.75).toFixed(2), move: +((cur / m - 1) * 100).toFixed(1), n: a.length };
  });
}
const EV = peerStats(SET_EV, 'ev'), PE = peerStats(SET_PE, 'pe');
const factor = rows => med(rows.map(r => r.move)) / 100;
const fEv = factor(EV), fPe = factor(PE), EV3 = EV.filter(r => r.sym !== 'BALRAMCHIN'), fEv3 = factor(EV3);
const anchor = { med: med(EV.map(r => r.med)), p25: med(EV.map(r => r.p25)), p75: med(EV.map(r => r.p75)) };
const anchor3 = { med: med(EV3.map(r => r.med)), p25: med(EV3.map(r => r.p25)), p75: med(EV3.map(r => r.p75)) };
const raw = { base: anchor.med * (1 + fEv), bull: anchor.p75 * (1 + fEv), bear: anchor.p25 * (1 + fEv) };
const MULT = { base: half(raw.base), bull: half(raw.bull), bear: half(raw.bear) };
const MULT3 = { base: half(anchor3.med * (1 + fEv3)), raw: anchor3.med * (1 + fEv3) };
const peerNowMed = med(EV.map(r => r.cur));
const H = history(MULT.base);
const DISC = { base: +H.med.toFixed(1), bull: +H.p25.toFixed(1), bear: +H.p75.toFixed(1) };

// Forward P/E history (needs the model built with forecasts).
function peHistory(M) {
  const fm = forwardMedian('EIDPARRY', M);
  const S = JSON.parse(fs.readFileSync(path.join(RAW, 'EIDPARRY', 'screener.json'), 'utf8'));
  const pl = S.tables['profit-loss'], pfp = S.schedules['profit-loss']['Net Profit']['Profit for PE'];
  const by = {}, byX = {};
  pl.periods.forEach((p, i) => { if (/Mar/.test(p)) { const y = +p.slice(-4), eps = pl.rows['EPS in Rs'][i], pfe = S.schedules['profit-loss']['Net Profit']['Profit for EPS'][p]; by[y] = eps; byX[y] = pfp[p] != null && pfe ? eps * pfp[p] / pfe : eps; } });
  M.forecast.F.years.forEach((y, i) => { by[2000 + +y.slice(2, 4)] = M.forecast.F.eps[i]; byX[2000 + +y.slice(2, 4)] = M.forecast.F.eps[i]; });
  const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
  const trough = (b, fy) => { const prev = [b[fy - 1], b[fy - 2], b[fy - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(b[fy] > 0) || (pk > 0 && b[fy] < 0.5 * pk); };
  const px = S.charts.price.Price.filter(([d]) => d >= '2021-04-01' && d <= ASOF).filter((_, i) => i % 5 === 0);
  const ser = b => px.map(([d, p]) => [d, b[fyOf(d)] > 0 && !trough(b, fyOf(d)) ? p / b[fyOf(d)] : null]).filter(x => x[1] != null);
  const sX = ser(byX), mX = (() => { const s = sX.map(x => x[1]).sort((a, b) => a - b); return s[Math.floor(s.length / 2)]; })();
  const all = fm.series.map(x => x[1]);
  return { reported: fm.median, all: fm.medianAll, trough: fm.troughYears, preExc: Math.round(mX * 10) / 10, p25: pctl(sX.map(x => x[1]), 0.25), p75: pctl(sX.map(x => x[1]), 0.75), n: sX.length, pRep25: pctl(all, 0.25), pRep75: pctl(all, 0.75), epsX: byX, eps: by, series: fm.series };
}
module.exports = { EV, PE, EV3, fEv, fPe, fEv3, anchor, anchor3, raw, MULT, MULT3, peerNowMed, H, DISC, peHistory, half, NAMES, SET_EV, SET_PE };
if (require.main === module) {
  console.table(EV); console.log('EV factor', (fEv * 100).toFixed(2), 'three-name', (fEv3 * 100).toFixed(2), 'anchor', JSON.stringify(anchor), 'raw', JSON.stringify(raw), 'MULT', JSON.stringify(MULT), 'MULT3', JSON.stringify(MULT3), 'peer now median', peerNowMed);
  console.table(PE); console.log('PE factor', (fPe * 100).toFixed(2)); console.log('DISC', JSON.stringify(DISC), 'now', H.now.disc.toFixed(1));
}

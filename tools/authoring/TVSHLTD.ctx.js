// TVS Holdings initiation: shared context for the report parts (data, built model, SOTP, the stock's own
// holding-company discount history, P/E cross-check). As of 30-Sep-2026 (Q1FY27 basis).
// Discount rule (PLAYBOOK section 4): one discount, the median of the stock's own discount to look-through value.
// Window: quarter-ends from Sep-2023, because the die-casting business left the company on 11-Aug-2023.
const fs = require('fs');
const path = require('path');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'TVSHLTD', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TVSHLTD.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'TVSHLTD', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, AS = M.forecast.assumptions, SC = M.forecast.scenarios, A = M.annual;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN').replace('-', '−'), n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), A26 = SA[SA.length - 1], A25 = SA[SA.length - 2];
const price = M.price.last, sh = F.shares, mcap = price * sh, ps = v => v / sh;
const BM = V.blend.methods, mv = k => BM.find(m => m.key === k);
const P = (V.sotp || V).parts, VP = AS.valuation.parts, part = re => P[VP.findIndex(p => re.test(p.name))];
const adjOf = re => VP.find(p => re.test(p.name)).adj;
const pTvs = part(/^TVS Motor/), pHc = part(/^Home Credit/), pOth = part(/^Other/), pNd = part(/net debt/), pPref = part(/own 6%/), pDisc = part(/discount$/);
const gross = pTvs.value + pHc.value + pOth.value, ltv = gross + pNd.value + pPref.value, claims = -(pNd.value + pPref.value);

// Discount history.
const H = D.holdcoHistory, TS = H.tvsMotorShares;
const row = (d, close, tv, nd, oth) => { const stake = TS * tv, l = stake + oth - nd, m = close * H.shares; return { d, close, tv, stake, oth, nd, ltv: l, mcap: m, disc: (1 - m / l) * 100, simple: (1 - m / stake) * 100 }; };
const hist = H.rows.map(r => row(...r)), now = row(ASOF, price, 4106, claims, pHc.value + pOth.value), all13 = [...hist, now];
const med = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const med13 = med(all13.map(r => r.disc)), med12 = med(hist.map(r => r.disc));
const spike = hist.filter(r => /2024-(06|09|12)/.test(r.d)).map(r => r.disc), dec24 = hist.find(r => r.d === '2024-12-31').disc;
// Weekly check on Screener prices, other assets and debt stepped at each balance-sheet or deal date.
const netAt = d => (d < '2024-12-31' ? 147 : d < '2025-03-01' ? 0 : d < '2025-06-27' ? -54 : d < '2025-09-01' ? 405 : d < '2025-12-15' ? 1360 : d < '2026-03-28' ? 1703 : d < '2026-07-02' ? 2677 : d < '2026-09-01' ? 3178 : 2304);
const T = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'TVSMOTOR', 'screener.json'), 'utf8')), tpx = new Map(T.charts.price.Price.map(([d, v]) => [d, +v]));
const weekly = S.charts.price.Price.filter(([d]) => d >= '2021-04-01' && d <= ASOF && tpx.get(d)).map(([d, v]) => [d, (1 - sh * +v / (TS * tpx.get(d) + netAt(d))) * 100]);
const wk = (a, b = ASOF) => weekly.filter(([d]) => d >= a && d <= b).map(x => x[1]);
const wkMed = med(wk('2023-09-01')), wkMed21 = med(wk('2021-04-01')), wkMin25 = Math.min(...wk('2025-01-01')), wkRange = [Math.min(...wk('2023-09-01')), Math.max(...wk('2023-09-01'))];
const derived = { base: Math.round(med13), bull: Math.round(dec24), bear: Math.round(now.disc) };
const lab = VP.find(p => /discount$/.test(p.name)).metricLabel, assumed = k => +lab.match(new RegExp(`${k} (\\d+)%`))[1];
for (const k of ['base', 'bull', 'bear']) if (assumed(k) !== derived[k]) console.warn(`TVSHLTD: discount ${k} in assumptions ${assumed(k)}% differs from derived ${derived[k]}%`);

// Target under other inputs. tv = TVS Motor price, d = discount %, hc = Home Credit value, x = extra value (Rs cr).
const tpAt = ({ tv = 4106, d = derived.base, hc = pHc.value, x = 0 } = {}) => Math.round((TS * tv + hc + pOth.value - claims + x) * (1 - d / 100) / sh / 10) * 10;
const up = t => (t / price - 1) * 100, chg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const sens = (name, o, why) => { const t = tpAt(o); return { name, t, up: up(t), rating: ratingFor(up(t)), why }; };
const beDisc = (1 - price * 1.15 * sh / ltv) * 100, beTv = ((price * 1.15 * sh) / (1 - derived.base / 100) - pHc.value - pOth.value + claims) / TS;

// P/E cross-check: price to next full-year EPS on every weekly close since the demerger, then the auto peers' move over the same window.
const eps = {}; S.tables['profit-loss'].periods.forEach((p, i) => { if (/Mar/.test(p)) eps[+p.slice(-4)] = S.tables['profit-loss'].rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => (eps[2000 + +y.slice(2, 4)] = F.eps[i]));
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };
const peSer = S.charts.price.Price.filter(([d]) => d >= '2023-09-01' && d <= ASOF).map(([d, v]) => [d, Math.round(+v / eps[fyOf(d)] * 10) / 10]);
const q = (a, p) => [...a].sort((x, y) => x - y)[Math.floor((a.length - 1) * p)], peV = peSer.map(x => x[1]);
const OEM = ['MARUTI', 'M&M', 'BAJAJ-AUTO', 'EICHERMOT', 'HEROMOTOCO', 'ASHOKLEY'], PE = peersAsOf(OEM, ASOF);
const oem = PE.map(p => { const X = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', p.symbol, 'screener.json'), 'utf8')).charts.pe, s = X['PE Ratio'] || X.PE || X[Object.keys(X).find(k => !/Median|EPS/i.test(k))];
  const m = med(s.filter(([d, v]) => d >= '2023-09-01' && d <= ASOF && v > 0).map(x => +x[1])); return { ...p, med: m, move: (p.pe / m - 1) * 100 }; });
const peMove = med(oem.map(x => x.move)), peDer = Object.fromEntries([['base', .5], ['bull', .75], ['bear', .25]].map(([k, p]) => [k, Math.round(q(peV, p) * (1 + peMove / 100) * 10) / 10]));
const pe = mv('pe');
for (const k of ['base', 'bull', 'bear']) if (Math.abs(pe.multiple[k] - peDer[k]) > 0.051) console.warn(`TVSHLTD: P/E ${k} in assumptions ${pe.multiple[k]}x differs from derived ${peDer[k]}x`);

const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], qlab = d => `${MON[+d.slice(5, 7) - 1]}-${d.slice(2, 4)}`;
module.exports = { fs, path, RD, C, D, SG, M, F, V, AS, SC, A, ASOF, ASOF_TXT, n0, n1, SA, SQ, QL, A26, A25, price, sh, mcap, ps, BM, mv, P, VP, pTvs, pHc, pOth, pNd, pPref, pDisc, gross, ltv, claims, adjOf,
  hist, now, all13, med13, med12, spike, dec24, weekly, wkMed, wkMed21, wkMin25, wkRange, derived, tpAt, up, chg, sens, beDisc, beTv, peSer, peV, q, oem, peMove, peDer, pe, rating, buyBelow, sellAbove, ruleText, ratingFor, qlab, TS };
if (require.main === module) {
  all13.forEach(r => console.log(r.d, n0(r.stake), n0(r.oth), n0(r.nd), n0(r.ltv), n0(r.mcap), n1(r.disc), n1(r.simple)));
  console.log('med13', n1(med13), 'med12', n1(med12), 'derived', derived, 'weekly', n1(wkMed), n1(wkMed21), n1(wkMin25), wkRange.map(n1), 'breakeven disc', n1(beDisc), 'tv', n0(beTv));
  console.log('PE', q(peV, .5), q(peV, .25), q(peV, .75), 'move', n1(peMove), peDer, oem.map(x => [x.symbol, n1(x.move)].join(' ')).join(', '));
  console.log('TP', V.tp, n1(V.upside), rating, SC.bull.tp, SC.bear.tp, 'buyBelow', buyBelow, 'sellAbove', sellAbove);
}

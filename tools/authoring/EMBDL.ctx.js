// Embassy Developments initiation: shared context for the report parts. As of 30-Sep-2026 (Q1FY27 basis).
//
// REALTY PEER SET (first realty report in the library; later realty reports should read this and match it):
//   DLF, LODHA, GODREJPROP, PRESTIGE, OBEROIRLTY, PHOENIXLTD, BRIGADE, SOBHA  (each report excludes itself).
//   Metric: PRICE TO BOOK on exact book values (exchange close / Screener's "Book value" series then published), each
//   peer against its own median over the window, median of the moves. Screener's P/B chart is rounded to 0.1x: not used.
//   Why not P/E: developers book revenue at handover, so P/E swings. Inside the five-year window Screener's weekly P/E
//   peaks above 100x for LODHA, GODREJPROP, PRESTIGE, PHOENIXLTD, BRIGADE and SOBHA, and GODREJPROP (31 points) and
//   BRIGADE (6) have loss points. Under the pharma rule only DLF and OBEROIRLTY would be usable on P/E.
//   PHOENIXLTD is a mall owner (annuity assets, valued by the street on EV/EBITDA or cap rates): kept in the set as the
//   lead's list has it; the set without it is a sensitivity row. Not in the set: SIGNATURE (listed Sep-2023), ANANTRAJ and
//   ABREL (not fetched; ABREL is mid-way through a business change). EMBDL itself is loss-making and outside any set.
//   Moves at 30-Sep-2026 (P/B): five-year window from 2021-09-30; own-window from 2025-10-01 (see below).
//
// METHOD: net asset value (NAV) = present value of management's project surplus after our selling and overhead cost and tax,
//   less net institutional debt and shareholder debt; land bank at nil. Target = NAV x price-to-NAV multiple, where the multiple
//   is the stock's own median P/NAV on weekly closes over 1-Oct-2025 to 30-Sep-2026 (project surplus is disclosed only from the
//   Sep-2025 quarter; the merger took effect 24-Jan-2025) x the realty peers' P/B move over the same window, to the nearest 0.05x.
const fs = require('fs');
const path = require('path');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'EMBDL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'EMBDL.json'), 'utf8'));
const sc = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const S = sc('EMBDL'), closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, AS = M.forecast.assumptions, SC = M.forecast.scenarios, A = M.annual;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', WIN = '2025-10-01', W5 = '2021-09-30', WPB = '2025-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN').replace('-', '−'), n1 = v => (Math.round(v * 10) / 10).toFixed(1).replace('-', '−'), n2 = v => (Math.round(v * 100) / 100).toFixed(2).replace('-', '−');
const med = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const q = (a, p) => [...a].sort((x, y) => x - y)[Math.floor((a.length - 1) * p)], r05 = v => Math.round(v * 20) / 20;
const price = M.price.last, sh = F.shares, mcap = price * sh, ps = v => v / sh;

// ---- NAV engine. Timing = years from the valuation date over which each group's surplus is assumed to arrive (evenly).
const BASE = { r: 13.5, oh: 8, tax: 25, gdvCut: 0, land: 0 };
const T = { oc: [0, 1], legacy: [0, 4], launched: [1, 8], upcoming: [2, 7], planned: [4, 10], dm: [0, 6] };
const pvf = ([a, b], r) => { let s = 0; for (let k = a; k < b; k++) s += Math.pow(1 + r / 100, -(k + 0.5)); return s / (b - a); };
const R = D.navHistory.rows, mar = R.find(x => x.d === '2026-03-31'), mb = k => mar.buckets.find(b => b[0] === k);
const ocJun = R[R.length - 1].buckets.find(b => b[0] === 'oc');
// Jun-2026 shows completed (OC) stock separately and merges older ongoing projects with the FY26 launches; split the merged
// group in the Mar-2026 proportions (older ongoing = Mar-26 "OC + ongoing" less the OC stock).
const legG = mb('legacy')[1] - ocJun[1], legS = mb('legacy')[2] - ocJun[2], wG = legG / (legG + mb('launched')[1]), wS = legS / (legS + mb('launched')[2]);
const expand = bs => bs.flatMap(([k, g, s]) => (k === 'launchedAndUc' ? [['legacy', g * wG, s * wS], ['launched', g * (1 - wG), s * (1 - wS)]] : [[k, g, s]]));
const navOf = (row, o = {}) => { const p = { ...BASE, ...o }; const parts = expand(row.buckets).map(([k, g, s]) => {
  const g2 = k === 'dm' ? g : g * (1 - p.gdvCut / 100), s2 = k === 'dm' ? s * (1 - p.gdvCut / 100) : s - g * p.gdvCut / 100, net = k === 'dm' ? s2 : s2 - g2 * p.oh / 100;
  return { k, gdv: g, surplus: s, afterCost: net, afterTax: net * (1 - p.tax / 100), f: pvf(T[k], p.r), pv: net * (1 - p.tax / 100) * pvf(T[k], p.r) }; });
  const gross = parts.reduce((t, x) => t + x.pv, 0), debt = row.netDebt + row.shDebt - (o.debtCut || 0), nav = gross + p.land - debt, shares = row.shares + (o.newShares || 0);
  return { d: row.d, parts, gross, debt, nav, shares, navPs: nav / shares, px: row.px, pnav: row.px / (nav / shares) }; };
const cur = R[R.length - 1], now = navOf({ ...cur, px: price, shares: sh });
const group = k => now.parts.filter(x => x.k === k).reduce((t, x) => t + x.pv, 0);

// ---- Own P/NAV on weekly closes: each week uses the latest quarter-end strictly before it (so 30-Sep-2026 uses Jun-2026).
const rowAt = d => { let r0 = null; for (const r of R) if (r.d < d) r0 = r; return r0; };
const WK = S.charts.price.Price.filter(([d, v]) => d >= WIN && d < ASOF && v != null).map(([d, v]) => [d, +v]).concat([[ASOF, price]]);
const pnavSer = (o = {}) => WK.map(([d, v]) => { const r = rowAt(d), n = navOf({ ...r, px: v }, o); return [d, v / n.navPs, n.navPs]; });
const pn = pnavSer(), pnV = pn.map(x => x[1]), pnMed = med(pnV), pnQ = { p25: q(pnV, 0.25), p75: q(pnV, 0.75), min: Math.min(...pnV), max: Math.max(...pnV) };
const qEnds = R.map(r => navOf(r)).concat([{ ...now, d: ASOF }]);

// ---- Realty peers: P/B at the 30-Sep-2026 close vs own median over a window, on exact book values.
const SET = D.peers.realtySet;
const peerRow = (s, from) => { const X = sc(s), BV = X.charts.pb['Book value'], P = X.charts.price.Price;
  const bvAt = d => { let v = null; for (const [x, b] of BV) { if (x > d) break; if (b != null) v = +b; } return v; };
  const ser = P.filter(([d, v]) => d >= from && d <= ASOF && v != null).map(([d, v]) => +v / bvAt(d)).filter(x => isFinite(x) && x > 0);
  const c = closes[s] / bvAt(ASOF), m = med(ser); return { s, name: X.name, px: closes[s], bv: bvAt(ASOF), pb: c, med: m, move: (c / m - 1) * 100, n: ser.length }; };
const peersWin = SET.map(s => peerRow(s, WIN)), peers5 = SET.map(s => peerRow(s, W5)), peersPb = SET.map(s => peerRow(s, WPB));
const fac = rows => med(rows.map(r => r.move)), facWin = fac(peersWin), fac5 = fac(peers5), facPb = fac(peersPb), facWinExPhx = fac(peersWin.filter(r => r.s !== 'PHOENIXLTD'));

// ---- Derived multiple and target
const multRaw = pnMed * (1 + facWin / 100), mult = r05(multRaw);
const tpAt = (o = {}, m = mult) => { const n = navOf({ ...cur, px: price, shares: sh }, o); return Math.round(n.navPs * m); };
const up = v => (v / price - 1) * 100, chg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const sens = (name, o, m, why) => { const v = tpAt(o, m ?? mult); return { name, t: v, up: up(v), rating: ratingFor(up(v)), why }; };
const BULL = { oh: 5.3, r: 12 }, BEAR = { gdvCut: 10 }, bullN = navOf({ ...cur, px: price, shares: sh }, BULL), bearN = navOf({ ...cur, px: price, shares: sh }, BEAR);
const multBull = r05(pnQ.p75 * (1 + facWin / 100)), multBear = 1;

// ---- P/B cross-check: price / next March book on every weekly close since 1-Apr-2025 x peers' move over the same window.
const bv = {}; A.labels.forEach((l, i) => (bv[2000 + +l.slice(2, 4)] = A.bvps[i])); F.years.forEach((y, i) => (bv[2000 + +y.slice(2, 4)] = F.bvps[i]));
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 1 : +d.slice(0, 4));
const pbSer = S.charts.price.Price.filter(([d, v]) => d >= WPB && d < ASOF && v != null).map(([d, v]) => [d, +v / bv[fyOf(d)]]).concat([[ASOF, price / bv[2027]]]);
const pbV = pbSer.map(x => x[1]), pbMed = med(pbV), pbDer = { base: r05(pbMed * (1 + facPb / 100)), bull: r05(q(pbV, 0.75) * (1 + facPb / 100)), bear: r05(q(pbV, 0.25) * (1 + facPb / 100)) };
const BM = V.blend.methods, mv = k => BM.find(m => m.key === k), pb = mv('pb');
const bookNow = A.netWorth[A.netWorth.length - 1], pbNow = price / (bookNow / sh), goodwill = C.fy26.goodwill;

const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], qlab = d => `${MON[+d.slice(5, 7) - 1]}-${d.slice(2, 4)}`;
module.exports = { fs, path, RD, C, D, SG, M, S, F, V, AS, SC, A, ASOF, ASOF_TXT, WIN, WPB, n0, n1, n2, med, q, r05, price, sh, mcap, ps, BASE, T, pvf, R, navOf, cur, now, group, pn, pnV, pnMed, pnQ, qEnds,
  SET, peersWin, peers5, peersPb, facWin, fac5, facPb, facWinExPhx, multRaw, mult, multBull, multBear, tpAt, up, chg, sens, BULL, BEAR, bullN, bearN, pbSer, pbV, pbMed, pbDer, pb, BM, mv, bookNow, pbNow, goodwill,
  rating, buyBelow, sellAbove, ruleText, ratingFor, qlab, closes };
if (require.main === module) {
  now.parts.forEach(x => console.log(x.k.padEnd(9), n0(x.gdv), n0(x.surplus), n0(x.afterCost), n0(x.afterTax), n2(x.f), n0(x.pv)));
  console.log('gross', n0(now.gross), 'debt', n0(now.debt), 'NAV', n0(now.nav), 'per share', n1(now.navPs), 'P/NAV now', n2(now.pnav), 'shares', n2(sh));
  qEnds.forEach(x => console.log(x.d, 'px', x.px, 'gross', n0(x.gross), 'debt', n0(x.debt), 'nav/sh', n1(x.navPs), 'P/NAV', n2(x.pnav)));
  console.log('weekly n', pnV.length, 'median', n2(pnMed), 'p25', n2(pnQ.p25), 'p75', n2(pnQ.p75), 'min', n2(pnQ.min), 'max', n2(pnQ.max));
  peersWin.forEach((r, i) => console.log(r.s.padEnd(11), n2(r.pb), 'win med', n2(r.med), n1(r.move), '| 5y', n2(peers5[i].med), n1(peers5[i].move), '| Apr25', n1(peersPb[i].move)));
  console.log('fac win', n2(facWin), 'exPhx', n2(facWinExPhx), '5y', n2(fac5), 'Apr25', n2(facPb), 'mult raw', n2(multRaw), '->', mult, 'bull', multBull);
  console.log('TP base', tpAt(), chg(up(tpAt())), 'bull', Math.round(bullN.navPs * multBull), 'bear', Math.round(bearN.navPs * multBear), 'navPs bull/bear', n1(bullN.navPs), n1(bearN.navPs));
  console.log('PB med', n2(pbMed), 'der', pbDer, 'now', n2(pbNow), 'model TP', V.tp, n1(V.upside), rating);
}
// ---- Values the assumptions file must carry (node tools/authoring/EMBDL.ctx.js --sync writes them; a build warns if they drift).
const N3 = { base: now, bull: bullN, bear: bearN }, M3 = { base: mult, bull: multBull, bear: multBear }, r1 = v => Math.round(v * 10) / 10;
const g3 = ks => Object.fromEntries(Object.entries(N3).map(([c, n]) => [c, r1(n.parts.filter(x => ks.includes(x.k)).reduce((t, x) => t + x.pv, 0))]));
const want = [g3(['oc', 'legacy']), g3(['launched']), g3(['upcoming']), g3(['planned']), g3(['dm']), { base: -cur.netDebt, bull: -cur.netDebt, bear: -cur.netDebt }, { base: -cur.shDebt, bull: -cur.shDebt, bear: -cur.shDebt },
  Object.fromEntries(Object.entries(N3).map(([c, n]) => [c, r1(n.nav * (M3[c] - 1))]))];
module.exports.want = want; module.exports.M3 = M3; module.exports.N3 = N3;
const AF = path.join(RD, 'assumptions.json'), a0 = JSON.parse(fs.readFileSync(AF, 'utf8'));
const drift = a0.valuation.parts.some((p, i) => ['base', 'bull', 'bear'].some(c => Math.abs((p.adj[c] ?? 0) - want[i][c]) > 0.06)) || ['base', 'bull', 'bear'].some(c => Math.abs(a0.valuation.blend.methods[1].multiple[c] - pbDer[c]) > 0.001);
if (process.argv.includes('--sync')) { a0.valuation.parts.forEach((p, i) => (p.adj = want[i])); a0.valuation.blend.methods[1].multiple = pbDer; fs.writeFileSync(AF, JSON.stringify(a0, null, 1)); console.log('assumptions.json valuation synced'); }
else if (drift) console.warn('EMBDL: valuation parts or P/B multiple in assumptions.json differ from the derived values; run node tools/authoring/EMBDL.ctx.js --sync, then rebuild the model');

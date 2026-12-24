// Bajaj Holdings & Investment initiation: shared context for the report parts. As of 30-Sep-2026 (Q1FY27 basis).
// METHOD NOTE (investment holdcos; TATAINVEST follows this treatment):
// - Primary = sum of the parts less ONE holding-company discount (PLAYBOOK section 4; JSWHL / TVSHLTD / BBTC precedent). The only
//   broker we found (Sharekhan, Buy, last note 18-Mar-2025, SOTP) is 18 months old at the as-of date: shown, not used.
// - Look-through value (LTV) = listed group stakes at the NSE close (Bajaj Auto 9,55,47,251 sh; Bajaj Finserv 61,27,42,140 sh
//   after the 6-Jun-2025 block sale, 62,31,42,140 before, 6,23,14,214 before the Sep-2022 1:5 split + 1:1 bonus; Maharashtra
//   Scooters 58,28,560 sh) + everything else at the audited March values from the MD&A investment tables (insurance stakes at
//   audited fair value, other group companies, financial investments and properties at market value) + other net assets
//   (standalone net worth less investments and investment property at carrying value; includes deferred tax). Before tax on
//   any sale of the stakes, as in our other holdco reports. Non-stake items are interpolated in a straight line between
//   Marches and held at Mar-2026 after it; the as-of row adds the cash moves known by 30-Sep-2026 (Bajaj Auto dividend in,
//   BHIL's FY26 final and FY27 interim dividends out).
// - Discount = median of the stock's own discount at the 21 quarter-ends Jun-2021..Jun-2026 plus the 30-Sep-2026 close (22
//   points), rounded to a whole per cent, judged against the as-of level. Closes from NSE bhavcopies. No sector factor (none
//   of the holdco precedents applies one). Bull = the as-of discount; bear = the median before the late-2024 holding-company
//   re-rating (Jun-2021..Sep-2024). Regime break flagged: Dec-2024..Sep-2026 window shown as a sensitivity row.
// - Sensitivity rows: 20% ("market less 20%", the rule for stakes inside OPERATING companies), the street's implied discount
//   (Sharekhan, our inference), post-break window, weekly median, stakes at our own published targets, insurance at cost.
// - Cross-check: own one-year-forward P/E median since Apr-2021 on EPS before exceptional items (Bajaj Finserv block-sale gain
//   FY26), 25th/75th percentiles as bear/bull. No DCF: cash reaching the holdco is dividends, not the value of the stakes.
const fs = require('fs');
const path = require('path');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'BAJAJHLDNG', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BAJAJHLDNG.json'), 'utf8'));
const sc = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const S = sc('BAJAJHLDNG');
const F = M.forecast.F, V = M.forecast.dcf, AS = M.forecast.assumptions, SC = M.forecast.scenarios, A = M.annual;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN').replace('-', '−'), n1 = v => (Math.round(v * 10) / 10).toFixed(1), n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const SA = SG.annual, SQ = SG.quarterly, A26 = SA[SA.length - 1], A25 = SA[SA.length - 2];
const price = M.price.last, sh = F.shares, mcap = price * sh, ps = v => v / sh;
const BM = V.blend.methods, mv = k => BM.find(m => m.key === k);
const P = (V.sotp || V).parts, VP = AS.valuation.parts, part = re => P[VP.findIndex(p => re.test(p.name))];
const pBal = part(/^Bajaj Auto/), pBfs = part(/^Bajaj Finserv/), pMsl = part(/^Maharashtra/), pIns = part(/^Bajaj General/), pOg = part(/^Other group/), pFin = part(/^Financial/), pNoa = part(/^Other net/), pDisc = part(/discount$/);
const listed = pBal.value + pBfs.value + pMsl.value, ltv = P.filter(p => p !== pDisc).reduce((s, p) => s + p.value, 0);

// Discount history (method above). OM = non-stake block (other group, insurance, financial, properties + other net assets).
const H = D.holdcoHistory, IT = C.investmentTables.rows, SH = H.shares;
const OM = Object.fromEntries(IT.map(r => [`20${r.fy.slice(2)}-03-31`, r.grand - r.bal - r.bfs - r.msl + (r.netWorth - r.invCarrying - r.propCarrying - r.recv)]));
const md = Object.keys(OM).sort(), t = d => new Date(d).getTime();
const ip = (o, d) => { if (d >= md[md.length - 1]) return o[md[md.length - 1]]; for (let i = 0; i < md.length - 1; i++) if (d >= md[i] && d <= md[i + 1]) { const w = (t(d) - t(md[i])) / (t(md[i + 1]) - t(md[i])); return o[md[i]] * (1 - w) + o[md[i + 1]] * w; } return o[md[0]]; };
const balSh = d => (d < '2024-03-01' ? H.balShares.toFeb24 : H.balShares.fromMar24);
const bfsSh = d => (d < '2022-09-01' ? H.bfsShares.preSplit : d < '2025-06-06' ? H.bfsShares.toJun25 : H.bfsShares.fromJun25);
const CF = C.asOfCash, asOfCash = CF.bajajAutoDividend.amount - CF.finalPaid - CF.interimDeclared;
const row = (d, px, ba, bf, ms, o) => { const bal = balSh(d) * ba, bfs = bfsSh(d) * bf, msl = H.mslShares * ms, l = bal + bfs + msl + o, m = px * SH;
  return { d, px, ba, bf, ms, bal, bfs, msl, oth: o, ltv: l, mcap: m, disc: (1 - m / l) * 100, discListed: (1 - m / (bal + bfs)) * 100 }; };
const hist = H.rows.map(([d, px, ba, bf, ms]) => row(d, px, ba, bf, ms, ip(OM, d))), X0 = H.asOfCloses;
const now = row(ASOF, price, X0['BAJAJ-AUTO'], X0.BAJAJFINSV, X0.MAHSCOOTER, OM['2026-03-31'] + asOfCash), all = [...hist, now];
const med = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const medAll = med(all.map(r => r.disc)), medHist = med(hist.map(r => r.disc)), pre = all.filter(r => r.d < '2024-10-01'), medPre = med(pre.map(r => r.disc));
const post = all.filter(r => r.d >= '2024-12-01'), medPost = med(post.map(r => r.disc)), since26 = all.filter(r => r.d >= '2026-03-01'), medListed = med(all.map(r => r.discListed));
const derived = { base: Math.round(medAll), bull: Math.round(now.disc), bear: Math.round(medPre) };
const lab = VP.find(p => /discount$/.test(p.name)).metricLabel, assumed = k => +lab.match(new RegExp(`${k} (\\d+)%`))[1];
for (const k of ['base', 'bull', 'bear']) if (assumed(k) !== derived[k]) console.warn(`BAJAJHLDNG: discount ${k} in assumptions ${assumed(k)}% differs from derived ${derived[k]}%`);
if (Math.abs(ltv - now.ltv) > 1) console.warn(`BAJAJHLDNG: SOTP look-through ${n0(ltv)} differs from history as-of ${n0(now.ltv)}`);

// Weekly check on Screener prices (Maharashtra Scooters has no Screener series: its March values are interpolated).
const pxMap = s => new Map(sc(s).charts.price.Price.map(([d, v]) => [d, +v])), WA = pxMap('BAJAJ-AUTO'), WF = pxMap('BAJAJFINSV');
const MS = Object.fromEntries(IT.map(r => [`20${r.fy.slice(2)}-03-31`, r.msl]));
const weekly = S.charts.price.Price.filter(([d]) => d >= '2021-04-01' && d <= ASOF && WA.get(d) && WF.get(d)).map(([d, v]) => {
  const bfsAdj = d < '2025-06-06' ? H.bfsShares.toJun25 : H.bfsShares.fromJun25, o = d >= '2026-07-01' ? OM['2026-03-31'] + asOfCash : ip(OM, d);
  const l = balSh(d) * WA.get(d) + bfsAdj * WF.get(d) + ip(MS, d) + o; return [d, (1 - SH * +v / l) * 100]; });
const wk = (a, b = ASOF) => weekly.filter(([d]) => d >= a && d <= b).map(x => x[1]);
const wkMed = med(wk('2021-04-01')), wkPre = med(wk('2021-04-01', '2024-09-30')), wkPost = med(wk('2024-12-01')), wkMin = Math.min(...wk('2021-04-01')), wkMax = Math.max(...wk('2021-04-01'));

// Target under other inputs. ba / bf = Bajaj Auto / Finserv price, d = discount %, ins = insurance value, x = extra value (Rs cr).
const fixed = pMsl.value + pOg.value + pFin.value + pNoa.value;
const tpAt = ({ ba = X0['BAJAJ-AUTO'], bf = X0.BAJAJFINSV, d = derived.base, ins = pIns.value, x = 0 } = {}) => Math.round((H.balShares.fromMar24 * ba + H.bfsShares.fromJun25 * bf + ins + fixed + x) * (1 - d / 100) / sh / 10) * 10;
const up = v => (v / price - 1) * 100, chg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const sens = (name, o, why) => { const v = tpAt(o); return { name, t: v, up: up(v), rating: ratingFor(up(v)), why }; };
const beDisc = (1 - price * 0.95 * sh / ltv) * 100, beBuy = (1 - price * 1.15 * sh / ltv) * 100;

// P/E cross-check: price / next full-year EPS before exceptional items, every weekly close since Apr-2021.
const xEps = { 2025: (C.fy25.consPat - 88) / SH, 2026: C.fy26.consPatExSale / SH };
const eps = {}; A.labels.forEach((l, i) => (eps[2000 + +l.slice(2, 4)] = xEps[2000 + +l.slice(2, 4)] || A.eps[i])); F.years.forEach((y, i) => (eps[2000 + +y.slice(2, 4)] = F.eps[i]));
const fyOf = d => { const x = new Date(d); return x.getMonth() >= 3 ? x.getFullYear() + 2 : x.getFullYear() + 1; };
const peSer = S.charts.price.Price.filter(([d]) => d >= '2021-04-01' && d <= ASOF).map(([d, v]) => [d, +v / eps[fyOf(d)]]);
const peV = peSer.map(x => x[1]), q = (a, p) => [...a].sort((x, y) => x - y)[Math.floor((a.length - 1) * p)], r05 = v => Math.round(v * 2) / 2;
const peDer = { base: r05(med(peV)), bull: r05(q(peV, 0.75)), bear: r05(q(peV, 0.25)) }, pe = mv('pe');
for (const k of ['base', 'bull', 'bear']) if (Math.abs(pe.multiple[k] - peDer[k]) > 0.001) console.warn(`BAJAJHLDNG: P/E ${k} in assumptions ${pe.multiple[k]}x differs from derived ${peDer[k]}x`);

const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], qlab = d => `${MON[+d.slice(5, 7) - 1]}-${d.slice(2, 4)}`;
module.exports = { fs, path, RD, C, D, SG, M, S, F, V, AS, SC, A, ASOF, ASOF_TXT, n0, n1, n2, SA, SQ, A26, A25, price, sh, mcap, ps, BM, mv, P, VP, pBal, pBfs, pMsl, pIns, pOg, pFin, pNoa, pDisc, listed, ltv, H, X0, IT, OM,
  hist, now, all, med, medAll, medHist, medPre, medPost, post, pre, since26, medListed, derived, weekly, wkMed, wkPre, wkPost, wkMin, wkMax, tpAt, up, chg, sens, beDisc, beBuy, asOfCash,
  peSer, peV, peDer, pe, q, eps, rating, buyBelow, sellAbove, ruleText, ratingFor, qlab };
if (require.main === module) {
  all.forEach(r => console.log(r.d, r.px, n0(r.bal), n0(r.bfs), n0(r.msl), n0(r.oth), n0(r.ltv), n0(r.mcap), n1(r.disc), n1(r.discListed)));
  console.log('medAll', n2(medAll), 'medHist', n2(medHist), 'pre', n2(medPre), 'post', n2(medPost), 'listed', n1(medListed), 'derived', derived, 'weekly', n1(wkMed), n1(wkPre), n1(wkPost), n1(wkMin), n1(wkMax), weekly.length);
  console.log('PE', peDer, n2(med(peV)), 'TP', V.tp, n1(V.upside), rating, SC.bull.tp, SC.bear.tp, 'buyBelow', buyBelow, 'sellAbove', sellAbove, 'beDisc', n1(beDisc), 'beBuy', n1(beBuy), 'ltv', n0(ltv), n0(ps(ltv)));
}

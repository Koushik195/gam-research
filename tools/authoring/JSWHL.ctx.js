// JSW Holdings initiation: shared context for the report parts (data, built model, sum of the parts, the stock's own
// holding-company discount history, P/B cross-check). As of 30-Sep-2026 (Q1FY27 basis).
// Discount rule (PLAYBOOK section 4, GODREJIND / TVSHLTD pattern): one discount = the median of the stock's own discount to
// look-through value at quarter-ends since Apr-2021 (first: Jun-2021) plus the as-of close, judged against the as-of level.
// Regime break flagged: the late-2024 holding-company re-rating (Nov-2024 to Feb-2026); the post-break window is a sensitivity row.
const fs = require('fs');
const path = require('path');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'JSWHL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JSWHL.json'), 'utf8'));
const sc = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const S = sc('JSWHL');
const F = M.forecast.F, V = M.forecast.dcf, AS = M.forecast.assumptions, SC = M.forecast.scenarios, A = M.annual;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN').replace('-', '−'), n1 = v => (Math.round(v * 10) / 10).toFixed(1), n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const SA = SG.annual, SQ = SG.quarterly, A26 = SA[SA.length - 1], A25 = SA[SA.length - 2];
const price = M.price.last, sh = F.shares, mcap = price * sh, ps = v => v / sh;
const BM = V.blend.methods, mv = k => BM.find(m => m.key === k);
const P = (V.sotp || V).parts, VP = AS.valuation.parts, part = re => P[VP.findIndex(p => re.test(p.name))];
const pJsw = part(/^JSW Steel/), pOthL = part(/^Other listed/), pUnq = part(/^Unquoted/), pNoa = part(/^Loans/), pDisc = part(/discount$/);
const ltv = pJsw.value + pOthL.value + pUnq.value + pNoa.value, listed = pJsw.value + pOthL.value;

// Discount history: listed shares at NSE closes; unquoted + associates (NQ) and net other assets (NOA) from audited March books,
// interpolated between Marches and held at Mar-2026 afterwards.
const H = D.holdcoHistory, MB = C.marchBooks, md = Object.keys(MB).sort(), t = d => new Date(d).getTime();
const ip = (d, f) => { if (d >= md[md.length - 1]) return f(MB[md[md.length - 1]]); for (let i = 0; i < md.length - 1; i++) if (d >= md[i] && d <= md[i + 1]) { const w = (t(d) - t(md[i])) / (t(md[i + 1]) - t(md[i])); return f(MB[md[i]]) * (1 - w) + f(MB[md[i + 1]]) * w; } return f(MB[md[0]]); };
const nqAt = d => ip(d, m => m.inv - m.quoted), noaAt = d => ip(d, m => m.equity + m.dtl - m.inv);
const jslSh = d => (d < '2023-03-01' ? H.jslShares.toDec22 : H.jslShares.fromMar23), hisSh = d => (d < '2023-03-01' ? H.hisarShares : 0);
const row = (d, px, js, jsp, jsl, his, nsil) => { const stake = H.jswSteelShares * js, othq = H.jspShares * jsp + jslSh(d) * jsl + hisSh(d) * his + H.nsilShares * nsil, nq = nqAt(d), noa = noaAt(d), l = stake + othq + nq + noa, m = px * H.shares;
  return { d, px, js, stake, othq, nq, noa, ltv: l, mcap: m, disc: (1 - m / l) * 100, discListed: (1 - m / (stake + othq)) * 100 }; };
const hist = H.rows.map(r => row(...r)), X0 = H.asOfCloses;
const now = row(ASOF, price, X0.JSWSTEEL, X0.JINDALSTEL, X0.JSL, 0, X0.NSIL), all = [...hist, now];
const med = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const BREAK = ['2024-11-01', '2026-03-01'];
const medAll = med(all.map(r => r.disc)), medHist = med(hist.map(r => r.disc)), pre = all.filter(r => r.d < '2024-10-01'), medPre = med(pre.map(r => r.disc));
const post = all.filter(r => r.d >= '2024-12-01'), medPost = med(post.map(r => r.disc)), since26 = all.filter(r => r.d >= BREAK[1]), medListed = med(all.map(r => r.discListed));
const derived = { base: Math.round(medAll), bull: Math.round(now.disc), bear: Math.round(medPre) };
const lab = VP.find(p => /discount$/.test(p.name)).metricLabel, assumed = k => +lab.match(new RegExp(`${k} (\\d+)%`))[1];
for (const k of ['base', 'bull', 'bear']) if (assumed(k) !== derived[k]) console.warn(`JSWHL: discount ${k} in assumptions ${assumed(k)}% differs from derived ${derived[k]}%`);

// Weekly check on Screener prices (Jindal Steel, Jindal Stainless and JSW Steel weekly; small holdings at Rs15 cr).
const pxMap = s => new Map(sc(s).charts.price.Price.map(([d, v]) => [d, +v])), WJ = pxMap('JSWSTEEL'), WP = pxMap('JINDALSTEL'), WL = pxMap('JSL');
const weekly = S.charts.price.Price.filter(([d]) => d >= '2021-04-01' && d <= ASOF && WJ.get(d) && WP.get(d) && WL.get(d)).map(([d, v]) => {
  const l = H.jswSteelShares * WJ.get(d) + H.jspShares * WP.get(d) + (d < '2023-03-01' ? 2 * H.jslShares.toDec22 : H.jslShares.fromMar23) * WL.get(d) + 15 + nqAt(d) + noaAt(d); return [d, (1 - H.shares * +v / l) * 100]; });
const wk = (a, b = ASOF) => weekly.filter(([d]) => d >= a && d <= b).map(x => x[1]);
const wkMed = med(wk('2021-04-01')), wkPre = med(wk('2021-04-01', '2024-09-30')), wkPost = med(wk('2024-11-01')), wkMin = Math.min(...wk('2021-04-01')), wkMax = Math.max(...wk('2021-04-01'));

// Target under other inputs. js = JSW Steel price, d = discount %, nq = unquoted block (Rs cr), x = extra value (Rs cr).
const tpAt = ({ js = X0.JSWSTEEL, d = derived.base, nq = pUnq.value, x = 0 } = {}) => Math.round((H.jswSteelShares * js + pOthL.value + nq + pNoa.value + x) * (1 - d / 100) / sh / 10) * 10;
const up = v => (v / price - 1) * 100, chg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const sens = (name, o, why) => { const v = tpAt(o); return { name, t: v, up: up(v), rating: ratingFor(up(v)), why }; };
const beDisc = (1 - price * 0.95 * sh / ltv) * 100, beJs = ((price * 0.95 * sh) / (1 - derived.base / 100) - pOthL.value - pUnq.value - pNoa.value) / H.jswSteelShares;

// P/B cross-check: price / next March book on every weekly close since Apr-2021 (forwardSeries rounds to 0.1x, too coarse here).
const bv = {}; A.labels.forEach((l, i) => (bv[2000 + +l.slice(2, 4)] = A.bvps[i])); F.years.forEach((y, i) => (bv[2000 + +y.slice(2, 4)] = F.bvps[i]));
const fyOf = d => { const x = new Date(d); return x.getMonth() >= 3 ? x.getFullYear() + 2 : x.getFullYear() + 1; };
const pbSer = S.charts.price.Price.filter(([d]) => d >= '2021-04-01' && d <= ASOF).map(([d, v]) => [d, +v / bv[fyOf(d)]]);
const pbV = pbSer.map(x => x[1]), q = (a, p) => [...a].sort((x, y) => x - y)[Math.floor((a.length - 1) * p)], r05 = v => Math.round(v * 20) / 20;
const pbDer = { base: r05(med(pbV)), bull: r05(q(pbV, 0.75)), bear: r05(q(pbV, 0.25)) }, pb = mv('pb');
for (const k of ['base', 'bull', 'bear']) if (Math.abs(pb.multiple[k] - pbDer[k]) > 0.001) console.warn(`JSWHL: P/B ${k} in assumptions ${pb.multiple[k]}x differs from derived ${pbDer[k]}x`);
const bookNow = A.netWorth[A.netWorth.length - 1], pbNow = price / (bookNow / sh);

const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], qlab = d => `${MON[+d.slice(5, 7) - 1]}-${d.slice(2, 4)}`;
module.exports = { fs, path, RD, C, D, SG, M, S, F, V, AS, SC, A, ASOF, ASOF_TXT, n0, n1, n2, SA, SQ, A26, A25, price, sh, mcap, ps, BM, mv, P, VP, pJsw, pOthL, pUnq, pNoa, pDisc, ltv, listed, H, X0,
  hist, now, all, med, medAll, medHist, medPre, medPost, post, pre, since26, medListed, BREAK, derived, weekly, wkMed, wkPre, wkPost, wkMin, wkMax, tpAt, up, chg, sens, beDisc, beJs,
  pbSer, pbV, pbDer, pb, q, bookNow, pbNow, rating, buyBelow, sellAbove, ruleText, ratingFor, qlab };
if (require.main === module) {
  all.forEach(r => console.log(r.d, r.px, r.js, n0(r.stake), n0(r.othq), n0(r.nq), n0(r.noa), n0(r.ltv), n0(r.mcap), n1(r.disc), n1(r.discListed)));
  console.log('medAll', n2(medAll), 'medHist', n2(medHist), 'pre', n2(medPre), 'post', n2(medPost), 'listed', n1(medListed), 'derived', derived, 'weekly', n1(wkMed), n1(wkPre), n1(wkPost), n1(wkMin), n1(wkMax));
  console.log('PB', pbDer, n2(med(pbV)), 'now P/B', n2(pbNow), 'TP', V.tp, n1(V.upside), rating, SC.bull.tp, SC.bear.tp, 'buyBelow', buyBelow, 'sellAbove', sellAbove, 'beDisc', n1(beDisc), 'beJs', n0(beJs), 'ltv', n0(ltv));
}

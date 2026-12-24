// Jio Financial Services initiation: shared context for the report parts. As of 30-Sep-2026 (Q1FY27 basis).
// METHOD NOTE (holding company with operating children; follows the BAJAJHLDNG holdco note, PLAYBOOK section 4):
// - Primary = sum of the parts with ONE holding-company premium/discount from the stock's own history. Street: Motilal Oswal
//   (SOTP, RIL stake at market less 10%) and Geojit (1.3x FY28E book); Deven Choksey's method is not public. We do not build a
//   lender model: Jio Credit and the other businesses sit at book inside "the rest of the book"; the BofA price for Jio Credit
//   and Motilal Oswal's part multiples are cross-checks.
// - Look-through value (LTV) = 82.56 crore RIL shares (RIIHL + RSHL) at the RIL close + consolidated book ex-RIL (net worth less
//   the RIL stake at the balance-sheet-date price), anchored on the audited Marches FY24-FY26 and interpolated; Jun-2026 adds Q1
//   profit and the Rs5,934 cr warrant tranche; the as-of row deducts the FY26 dividend. Before tax on any sale of RIL shares.
// - Window: recently-listed rule. Listed 21-Aug-2023; from six months after listing: quarter-ends Mar-2024..Jun-2026 + the
//   30-Sep-2026 close (11 points). Premium = market value / LTV - 1 (the stock has traded ABOVE look-through value throughout,
//   so the holdco "discount" is negative). Base = median, rounded to a whole per cent. No sector factor (holdco precedent); the
//   same-window move of the five holdcos in our library is a sensitivity row. Bull = median of the four 2024 quarter-ends (before
//   the premium collapsed), bear = the as-of level. Regime break flagged: since Mar-2025 window as a sensitivity row.
// - Cross-check: P/B on Sep-28E book at the own forward P/B median (all weekly closes since 21-Feb-2024). No DCF, no P/E (ROE ~2%).
const fs = require('fs');
const path = require('path');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'JIOFIN', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JIOFIN.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'JIOFIN', 'screener.json'), 'utf8'));
const RS = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'RELIANCE', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, AS = M.forecast.assumptions, SC = M.forecast.scenarios, A = M.annual;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN').replace('-', '−'), n1 = v => (Math.round(v * 10) / 10).toFixed(1), n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const SA = SG.annual, SQ = SG.quarterly;
const price = M.price.last, sh = F.shares, mcap = price * sh, ps = v => v / sh;
const BM = V.blend.methods, mv = k => BM.find(m => m.key === k);
const P = (V.sotp || V).parts, VP = AS.valuation.parts;
const pRil = P[0], pBook = P[1], pPrem = P[2], ltv = pRil.value + pBook.value;

// History (method above).
const H = D.holdcoHistory, RN = H.rilShares, X0 = H.asOfCloses, BA = H.bookAnchors;
const K = Object.fromEntries(Object.entries(BA).map(([d, b]) => [d, b.netWorth - RN * b.ril]));
K['2026-06-30'] = K['2026-03-31'] + H.jun26Adds.q1Pat + H.jun26Adds.warrantTranche;
const kd = Object.keys(K).sort(), t = d => new Date(d).getTime();
const ip = d => { if (d >= kd[kd.length - 1]) return K[kd[kd.length - 1]]; for (let i = 0; i < kd.length - 1; i++) if (d >= kd[i] && d <= kd[i + 1]) { const w = (t(d) - t(kd[i])) / (t(kd[i + 1]) - t(kd[i])); return K[kd[i]] * (1 - w) + K[kd[i + 1]] * w; } return K[kd[0]]; };
const shOn = d => (d >= '2026-06-01' ? H.shares.fromJun26 : H.shares.toMar26);
const row = (d, px, ril, k, s) => { const rilV = RN * ril, l = rilV + k, m = px * s; return { d, px, ril, rilV, book: k, ltv: l, mcap: m, prem: (m / l - 1) * 100, ltvps: l / s }; };
const hist = H.rows.map(([d, , px, ril]) => row(d, px, ril, ip(d), shOn(d)));
const kAsOf = K['2026-06-30'] - H.asOfAdds.fy26Dividend * H.shares.fromJun26;
const now = row(ASOF, price, X0.RELIANCE, kAsOf, sh), all = [...hist, now];
const med = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const medAll = med(all.map(r => r.prem)), pre = all.filter(r => r.d < '2025-01-01'), medPre = med(pre.map(r => r.prem));
const post = all.filter(r => r.d >= '2025-03-01'), medPost = med(post.map(r => r.prem)), since26 = all.filter(r => r.d >= '2026-03-01'), med26 = med(since26.map(r => r.prem));
const derived = { base: Math.round(medAll), bull: Math.round(medPre), bear: Math.round(now.prem) };
const lab = VP[2].metricLabel, assumed = k => +lab.match(new RegExp(`${k} (\\d+)%`))[1];
for (const k of ['base', 'bull', 'bear']) if (assumed(k) !== derived[k]) console.warn(`JIOFIN: premium ${k} in assumptions ${assumed(k)}% differs from derived ${derived[k]}%`);
if (Math.abs(ltv - now.ltv) > 1) console.warn(`JIOFIN: SOTP look-through ${n0(ltv)} differs from history as-of ${n0(now.ltv)}`);
if (Math.abs(pRil.value - now.rilV) > 1) console.warn('JIOFIN: RIL part differs from history');

// Weekly premium (every Screener weekly close since the window start, 21-Feb-2024).
const RW = new Map(RS.charts.price.Price.map(([d, v]) => [d, +v]));
const weekly = S.charts.price.Price.filter(([d]) => d >= '2024-02-21' && d < ASOF && RW.get(d)).map(([d, v]) => [d, row(d, +v, RW.get(d), ip(d), shOn(d)).prem]);
weekly.push([ASOF, now.prem]);
const wk = (a, b = ASOF) => weekly.filter(([d]) => d >= a && d <= b).map(x => x[1]);
const wkMed = med(wk('2024-02-21')), wkMin = Math.min(...wk('2024-02-21')), wkMax = Math.max(...wk('2024-02-21'));

// Target under other inputs: ril = RIL price, p = premium %, x = extra value (Rs cr), s = shares (crore).
const tpAt = ({ ril = X0.RELIANCE, p = derived.base, x = 0, s = sh } = {}) => Math.round((RN * ril + kAsOf + x) * (1 + p / 100) / s / 5) * 5;
const up = v => (v / price - 1) * 100, chg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const sens = (name, o, why) => { const v = tpAt(o); return { name, t: v, up: up(v), rating: ratingFor(up(v)), why }; };
const beHold = (price * 0.95 * sh / ltv - 1) * 100, beBuy = (price * 1.15 * sh / ltv - 1) * 100;

// Holdco set's same-window move (sensitivity only) and the BofA price for Jio Credit.
const HM = D.peers.holdcoMove, hcF = HM.median;
const BD = C.bofaDeal, jclBook = C.jioCredit.netWorthMar26, jclUplift = BD.preMoney - jclBook;
const dilGain = (1 - BD.maxStake / 100) * (jclBook + BD.total) - jclBook;
const marks = (ltv + jclUplift) / sh;

// P/B cross-check: price / next year-end book on every weekly close since 21-Feb-2024 (house function keeps every 5th point).
const byB = {}; A.labels.forEach((l, i) => (byB[2000 + +l.slice(2, 4)] = A.bvps[i])); F.years.forEach((y, i) => (byB[2000 + +y.slice(2, 4)] = F.bvps[i]));
const fyOf = d => { const x = new Date(d); return x.getMonth() >= 3 ? x.getFullYear() + 2 : x.getFullYear() + 1; };
const pbSer = [...S.charts.price.Price.filter(([d]) => d >= '2024-02-21' && d < ASOF), [ASOF, price]].map(([d, v]) => [d, +v / byB[fyOf(d)]]);
const pbV = pbSer.map(x => x[1]), q = (a, p) => [...a].sort((x, y) => x - y)[Math.floor((a.length - 1) * p)], r05 = v => Math.round(v * 20) / 20;
const pbDer = { base: r05(med(pbV)), bull: r05(q(pbV, 0.75)), bear: r05(q(pbV, 0.25)) }, pb = mv('pb');
for (const k of ['base', 'bull', 'bear']) if (Math.abs(pb.multiple[k] - pbDer[k]) > 0.001) console.warn(`JIOFIN: P/B ${k} in assumptions ${pb.multiple[k]}x differs from derived ${pbDer[k]}x`);

const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], qlab = d => `${MON[+d.slice(5, 7) - 1]}-${d.slice(2, 4)}`;
module.exports = { fs, path, RD, C, D, SG, M, S, F, V, AS, SC, A, ASOF, ASOF_TXT, n0, n1, n2, SA, SQ, price, sh, mcap, ps, BM, mv, P, VP, pRil, pBook, pPrem, ltv, H, RN, X0, K, kAsOf,
  hist, now, all, med, medAll, medPre, medPost, med26, post, pre, since26, derived, weekly, wkMed, wkMin, wkMax, tpAt, up, chg, sens, beHold, beBuy, HM, hcF, BD, jclBook, jclUplift, dilGain, marks,
  pbSer, pbV, pbDer, pb, q, rating, buyBelow, sellAbove, ruleText, ratingFor, qlab };
if (require.main === module) {
  all.forEach(r => console.log(r.d, n2(r.px), n1(r.ril), n0(r.rilV), n0(r.book), n0(r.ltv), n0(r.mcap), n1(r.prem), n1(r.ltvps)));
  console.log('medAll', n2(medAll), 'pre', n2(medPre), 'post', n2(medPost), 'since26', n2(med26), 'derived', derived, 'weekly', n1(wkMed), n1(wkMin), n1(wkMax), weekly.length);
  console.log('PB', pbDer, n2(med(pbV)), pbV.length, 'TP', V.tp, n1(V.upside), rating, SC.bull.tp, SC.bear.tp, 'buyBelow', buyBelow, 'sellAbove', sellAbove, 'beHold', n1(beHold), 'beBuy', n1(beBuy), 'ltv', n0(ltv), n2(ps(ltv)));
  console.log('hcF', tpAt({ p: ((1 + medAll / 100) * hcF - 1) * 100 }), 'post', tpAt({ p: medPost }), 'marks', n1(marks), 'dilGain', n0(dilGain), tpAt({ x: dilGain }), 'warrants', tpAt({ x: 5934, s: sh + 25 }), 'ril1200', tpAt({ ril: 1200 }));
}

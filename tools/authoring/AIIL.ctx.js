// Authum Investment & Infrastructure initiation: shared context for the report parts. As of 30-Sep-2026 (Q1FY27 basis).
// METHOD NOTE (investment holdco rule, PLAYBOOK section 4; BAJAJHLDNG / TATAINVEST precedent):
// - Engine: the general SOTP engine, not the lender engine. Investments are 72% of segment assets at 30-Jun-2026 and carried at
//   fair value (listed at market, unlisted at level-3 estimates; >20% stakes in Prataap, Nitco, MIRC, Katra are NOT equity-
//   accounted), loans at amortised cost net of ECL. So book value is the look-through value; net deferred tax is tiny
//   (Rs7.74 cr at Mar-26), so no tax add-back is needed. Forecasts feed only the P/E and P/B cross-checks and the statements.
// - Primary = owners' book at 30-Jun-2026 (segment net assets less NCI) x (1 + premium). Premium = median of the stock's own
//   price-to-book at 21 quarter-ends Jun-2021..Jun-2026 plus 30-Sep-2026 (22 points), rounded to a whole per cent, judged
//   against the as-of level. No broker covers the stock; no sector factor (no holdco precedent applies one).
// - Book history: research/company.json bookHistory (standalone to Dec-2022, consolidated owners from Mar-2023; prior March +
//   cumulative TCI as filed; non-TCI gap to the next audited March spread evenly; FY22 quarters interpolated, scans only).
// - Bull = the as-of premium; bear = the median before the re-rating (Jun-2021..Mar-2024). Regime break flagged: Jun-2024 onward
//   window is a sensitivity row. Cross-checks: own forward P/E and forward P/B medians since Apr-2021 (quartiles bull/bear).
const fs = require('fs');
const path = require('path');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'AIIL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AIIL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'AIIL', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, AS = M.forecast.assumptions, SC = M.forecast.scenarios, A = M.annual;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN').replace('-', '−'), n1 = v => (Math.round(v * 10) / 10).toFixed(1), n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const SA = SG.annual, SQ = SG.quarterly, Q1 = C.q1fy27, F6 = C.fy26;
const price = M.price.last, sh = F.shares, mcap = price * sh, ps = v => v / sh;
const BM = V.blend.methods, mv = k => BM.find(m => m.key === k);
const P = (V.sotp || V).parts, VP = AS.valuation.parts, part = re => P[VP.findIndex(p => re.test(p.name))];
const pInv = part(/^Investment/), pLend = part(/^Credit/), pArc = part(/^ARC/), pRent = part(/^Rental/), pNci = part(/non-controlling/), pPrem = part(/premium/);
const book = Q1.bookJun26, bps = book / sh;

// Book at each quarter-end (method above) and price-to-book history.
const BH = C.bookHistory, MAR = BH.march, H = D.holdcoHistory, SHR = H.shares;
const fyEnd = fy => String(2000 + +fy.slice(2)), fyStart = fy => String(2000 + +fy.slice(2) - 1);
const frac = { q1: 0.25, h1: 0.5, m9: 0.75 };
const bookAt = ([d, kind, k]) => {
  if (kind === 'march') return MAR[d.slice(0, 4)];
  if (kind === 'interp') { const i = { '06': 1, '09': 2, '12': 3 }[d.slice(5, 7)]; return MAR['2021'] + (MAR['2022'] - MAR['2021']) * i / 4; }
  const T = BH.tciCum[kind], open = MAR[fyStart(kind)];
  if (kind === 'FY27') return open + T.q1;
  const close = kind === 'FY23' ? BH.standaloneMar23 : MAR[fyEnd(kind)], gap = close - open - T.fy;
  return open + T[k] + gap * frac[k];
};
const PX = S.charts.price.Price, pxAt = d => PX.filter(x => x[0] <= d).pop();
const row = (d, px, bk) => ({ d, px, bk, mcap: px * SHR, pb: px * SHR / bk, prem: (px * SHR / bk - 1) * 100 });
const hist = H.rows.map(r => { const q = pxAt(r[0]); return { ...row(r[0], q[1], bookAt(r)), pxDate: q[0], how: r[1] }; });
const now = row(ASOF, price, book);
const all = [...hist, now];
const med = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pre = all.filter(r => r.d < H.breakDate), post = all.filter(r => r.d >= H.breakDate);
const medAll = med(all.map(r => r.prem)), medHist = med(hist.map(r => r.prem)), medPre = med(pre.map(r => r.prem)), medPost = med(post.map(r => r.prem));
const exInterp = all.filter(r => r.how !== 'interp'), medExInterp = med(exInterp.map(r => r.prem));
const derived = { base: Math.round(medAll), bull: Math.round(now.prem), bear: Math.round(medPre) };
const lab = pPrem && VP.find(p => /premium/.test(p.name)).metricLabel, assumed = k => +lab.match(new RegExp(`${k} (\\d+)%`))[1];
for (const k of ['base', 'bull', 'bear']) if (assumed(k) !== derived[k]) console.warn(`AIIL: premium ${k} in assumptions ${assumed(k)}% differs from derived ${derived[k]}%`);
const netParts = P.filter(p => p !== pPrem).reduce((s, p) => s + p.value, 0);
if (Math.abs(netParts - book) > 1) console.warn(`AIIL: SOTP parts ${n0(netParts)} differ from owners' book ${n0(book)}`);

// Value under other inputs: m = premium %, f = factor on the listed share of the investment book, x = extra Rs cr.
const listedInv = (Q1.segAssets.inv - Q1.segLiab.inv) * F6.listedPct / 100;
const tpAt = ({ m = derived.base, f = 1, x = 0 } = {}) => Math.round((book + listedInv * (f - 1) + x) * (1 + m / 100) / sh / 10) * 10;
const up = v => (v / price - 1) * 100, chg = v => (Math.abs(v) < 0.05 ? '0.0%' : `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`);
const sens = (name, o, why) => { const v = tpAt(o); return { name, t: v, up: up(v), rating: ratingFor(up(v)), why }; };
const beHold = (price * 0.95 / bps - 1) * 100, beBuy = (price * 1.15 / bps - 1) * 100;

// Cross-checks: price / next full-year EPS and / next March book, every weekly close since Apr-2021 (raw Screener EPS for FY22).
const RAW = S.tables['profit-loss'], rawEps = l => RAW.rows['EPS in Rs'][RAW.periods.indexOf(l)];
const eps = { 2022: rawEps('Mar 2022 (S)') }; A.labels.forEach((l, i) => (eps[2000 + +l.slice(2, 4)] = A.eps[i])); F.years.forEach((y, i) => (eps[2000 + +y.slice(2, 4)] = F.eps[i]));
const bv = {}; Object.entries(MAR).forEach(([y, b]) => (bv[+y] = b / SHR)); F.years.forEach((y, i) => (bv[2000 + +y.slice(2, 4)] = F.bvps[i]));
const fyOf = d => { const x = new Date(d); return x.getMonth() >= 3 ? x.getFullYear() + 2 : x.getFullYear() + 1; };
const wk = PX.filter(([d]) => d >= '2021-04-01' && d <= ASOF); if (wk[wk.length - 1][0] < ASOF) wk.push([ASOF, price]);
const peSer = wk.map(([d, v]) => [d, +v / eps[fyOf(d)]]), pbSer = wk.map(([d, v]) => [d, +v / bv[fyOf(d)]]);
const q = (a, p) => [...a].sort((x, y) => x - y)[Math.floor((a.length - 1) * p)], r05 = v => Math.round(v * 2) / 2, r005 = v => Math.round(v * 20) / 20;
const peV = peSer.map(x => x[1]), pbV = pbSer.map(x => x[1]);
const peDer = { base: r05(med(peV)), bull: r05(q(peV, 0.75)), bear: r05(q(peV, 0.25)) }, pbDer = { base: r005(med(pbV)), bull: r005(q(pbV, 0.75)), bear: r005(q(pbV, 0.25)) };
const pe = mv('pe'), pb = mv('pb');
for (const k of ['base', 'bull', 'bear']) {
  if (Math.abs(pe.multiple[k] - peDer[k]) > 0.001) console.warn(`AIIL: P/E ${k} ${pe.multiple[k]}x differs from derived ${peDer[k]}x`);
  if (Math.abs(pb.multiple[k] - pbDer[k]) > 0.001) console.warn(`AIIL: P/B ${k} ${pb.multiple[k]}x differs from derived ${pbDer[k]}x`);
}

const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], qlab = d => `${MON[+d.slice(5, 7) - 1]}-${d.slice(2, 4)}`;
const HC = D.peers.holdcos;
module.exports = { fs, path, RD, C, D, SG, M, S, F, V, AS, SC, A, ASOF, ASOF_TXT, n0, n1, n2, SA, SQ, Q1, F6, price, sh, mcap, ps, BM, mv, P, VP, pInv, pLend, pArc, pRent, pNci, pPrem, book, bps,
  hist, now, all, pre, post, med, medAll, medHist, medPre, medPost, medExInterp, derived, listedInv, tpAt, up, chg, sens, beHold, beBuy, peSer, pbSer, peV, pbV, peDer, pbDer, pe, pb, q, rating, buyBelow, sellAbove, ruleText, ratingFor, qlab, HC };
if (require.main === module) {
  all.forEach(r => console.log(r.d, r.pxDate || '', n2(r.px), n0(r.bk), n0(r.mcap), n2(r.pb), n1(r.prem)));
  console.log('medAll', n2(medAll), 'medHist', n2(medHist), 'pre', n2(medPre), 'post', n2(medPost), 'exInterp', n2(medExInterp), 'derived', derived);
  console.log('PE', peDer, n2(med(peV)), 'PB', pbDer, n2(med(pbV)), 'TP', V.tp, n1(V.upside), rating, SC.bull.tp, SC.bear.tp, 'buyBelow', buyBelow, 'sellAbove', sellAbove, 'beHold', n1(beHold), 'beBuy', n1(beBuy), 'bps', n1(bps), 'listedInv', n0(listedInv));
}

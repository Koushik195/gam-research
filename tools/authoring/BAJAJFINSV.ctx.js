// Bajaj Finserv initiation: shared context for the report parts. As of 30-Sep-2026 (Q1FY27 basis).
// METHOD NOTE (financial holdco; follows BAJAJHLDNG.ctx.js, kept consistent with it):
// - Primary = sum of the parts less ONE holding-company discount (PLAYBOOK section 4). The street also uses a sum of the parts
//   (Motilal Oswal, ICICI Direct, Emkay, all 1-Aug-2026), but values Bajaj Finance on P/B of FY28E book; our house rule puts
//   listed stakes at the as-of NSE close. We do not build a lender or insurer model.
// - Look-through value (LTV) = Bajaj Finance at the NSE close (319.37 crore shares; 31.78 / 31.94 crore ₹2 shares before the
//   Jun-2025 split and bonus) + 77.33% of Bajaj General and Bajaj Life (74% before 8-Jan-2026) at the audited 31-Mar-2026
//   fair value Bajaj Holdings put on its 18.10% of each (the value BAJAJHLDNG used), less Bajaj General's Q1FY27 dividend
//   + the holding company's other net assets (standalone net worth less the cost of Bajaj Finance and the insurers; includes
//   the emerging businesses at cost and surplus funds). Before tax on any sale, as in our other holdco reports.
// - History: insurers at constant Mar-2026 multiples (Bajaj General 5.69x Ind AS net assets, Bajaj Life 2.14x embedded value)
//   on each March's audited figures, interpolated between Marches; Jun-2026 uses Q1FY27 figures. Other net assets likewise.
// - Discount = median of the stock's own discount at the 21 quarter-ends Jun-2021..Jun-2026 plus the 30-Sep-2026 close (22
//   points), rounded to a whole per cent, judged against the as-of level. NSE bhavcopy closes. No sector factor (holdco
//   precedents). Bull = median before the late-2024 holding-company re-rating (Jun-2021..Sep-2024, as BAJAJHLDNG);
//   bear = the as-of discount (the widest since 2021). Flag: the discount has widened since Sep-2025 (window shown).
// - Cross-check: own one-year-forward P/E since Apr-2021 on EPS after minorities, 25th/75th percentiles as bear/bull.
const fs = require('fs');
const path = require('path');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'BAJAJFINSV', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BAJAJFINSV.json'), 'utf8'));
const sc = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const S = sc('BAJAJFINSV');
const F = M.forecast.F, V = M.forecast.dcf, AS = M.forecast.assumptions, SC = M.forecast.scenarios, A = M.annual;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN').replace('-', '−'), n1 = v => (Math.round(v * 10) / 10).toFixed(1), n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const SA = SG.annual, SQ = SG.quarterly, A26 = SA[SA.length - 1], A25 = SA[SA.length - 2];
const price = M.price.last, sh = F.shares, mcap = price * sh, ps = v => v / sh;
const BM = V.blend.methods, mv = k => BM.find(m => m.key === k);
const P = (V.sotp || V).parts, VP = AS.valuation.parts, part = re => P[VP.findIndex(p => re.test(p.name))];
const pBaf = part(/^Bajaj Finance/), pGen = part(/^Bajaj General/), pLife = part(/^Bajaj Life/), pNoa = part(/^Holding company/), pDisc = part(/discount$/);
const ltv = P.filter(p => p !== pDisc).reduce((s, p) => s + p.value, 0), pIns = { value: pGen.value + pLife.value };

// Inputs for the history (method above).
const IM = C.insurerMetrics, ST = C.stakes, H = D.holdcoHistory, FV = ST.bhilFairValueMar26;
const mk = o => Object.fromEntries(Object.entries(o).filter(([k]) => /^FY/.test(k)).map(([k, v]) => [`20${k.slice(2)}-03-31`, v]));
const NA = mk(IM.generalNetAssetsIndAs), EV = mk(IM.lifeEV), PNW = mk(IM.parentNetWorth), COST = mk(IM.costOfBafAndInsurers);
const GEN100 = FV.impliedGeneral100, LIFE100 = FV.impliedLife100, pbG = GEN100 / NA['2026-03-31'], pev = LIFE100 / EV['2026-03-31'];
const Q1 = C.q1fy27, DIVG = Q1.general.dividendPaid, FINAL = C.fy26.dividendCr;
const md = Object.keys(NA).sort(), t = d => new Date(d).getTime();
const ip = (o, d) => { if (d >= md[md.length - 1]) return o[md[md.length - 1]]; for (let i = 0; i < md.length - 1; i++) if (d >= md[i] && d <= md[i + 1]) { const w = (t(d) - t(md[i])) / (t(md[i + 1]) - t(md[i])); return o[md[i]] * (1 - w) + o[md[i + 1]] * w; } return o[md[0]]; };
const SHS = C.shares, bfsSh = d => (d < '2022-09-01' ? SHS.mar21 / 1e7 : d < '2023-04-01' ? SHS.mar23 / 1e7 : d < '2024-04-01' ? SHS.mar24 / 1e7 : d < '2025-04-01' ? SHS.mar25 / 1e7 : SHS.mar26 / 1e7);
const bafSh = d => (d < '2025-03-26' ? ST.bajajFinance.sharesPreSplit.toMar25 / 1e7 : d < '2025-06-16' ? ST.bajajFinance.sharesPreSplit.fromMar25 / 1e7 : ST.bajajFinance.shares / 1e7);
const insPct = d => (d < '2026-01-08' ? ST.insurers.pct.toJan26 : d < '2026-03-12' ? ST.insurers.pct.fromJan26 : ST.insurers.pct.fromMar26) / 100;
const q1 = d => d >= '2026-06-30';
const parts = d => { const dd = d === '2026-03-30' ? '2026-03-31' : d;
  return { gen: insPct(d) * (q1(d) ? GEN100 - DIVG : pbG * ip(NA, dd)), life: insPct(d) * (q1(d) ? LIFE100 : pev * ip(EV, dd)), oth: q1(d) ? IM.parentNetWorth.Q1FY27 - COST['2026-03-31'] - (d > '2026-06-30' ? FINAL : 0) : ip(PNW, dd) - ip(COST, dd) }; };
const row = (d, px, bf) => { const p = parts(d), baf = bafSh(d) * bf, l = baf + p.gen + p.life + p.oth, m = px * bfsSh(d);
  return { d, px, bf, baf, ...p, ins: p.gen + p.life, ltv: l, mcap: m, disc: (1 - m / l) * 100, discListed: (1 - m / baf) * 100 }; };
const hist = [...H.rows, H.jun26].map(([d, px, bf]) => row(d, px, bf)), X0 = H.asOf;
const now = row(ASOF, price, X0.BAJFINANCE), all = [...hist, now];
const med = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const medAll = med(all.map(r => r.disc)), medHist = med(hist.map(r => r.disc)), pre = all.filter(r => r.d < '2024-10-01'), medPre = med(pre.map(r => r.disc));
const post = all.filter(r => r.d >= '2025-09-01'), medPost = med(post.map(r => r.disc)), medListed = med(all.map(r => r.discListed));
const derived = { base: Math.round(medAll), bull: Math.round(medPre), bear: Math.round(now.disc) };
const lab = VP.find(p => /discount$/.test(p.name)).metricLabel, assumed = k => +lab.match(new RegExp(`${k} (\\d+)%`))[1];
for (const k of ['base', 'bull', 'bear']) if (assumed(k) !== derived[k]) console.warn(`BAJAJFINSV: discount ${k} in assumptions ${assumed(k)}% differs from derived ${derived[k]}%`);
if (Math.abs(ltv - now.ltv) > 1) console.warn(`BAJAJFINSV: SOTP look-through ${n0(ltv)} differs from history as-of ${n0(now.ltv)}`);

// Weekly check on Screener prices (split-adjusted, so post-split share counts throughout).
const pxMap = s => new Map(sc(s).charts.price.Price.map(([d, v]) => [d, +v])), WB = pxMap('BAJFINANCE');
const adjB = d => (d < '2025-03-26' ? ST.bajajFinance.sharesPreSplit.toMar25 * 10 : ST.bajajFinance.shares) / 1e7, adjS = d => (d < '2022-09-01' ? SHS.mar21 * 10 / 1e7 : bfsSh(d));
const weekly = S.charts.price.Price.filter(([d]) => d >= '2021-04-01' && d <= ASOF && WB.get(d)).map(([d, v]) => {
  const p = parts(d > '2026-06-30' ? ASOF : d >= '2026-06-30' ? '2026-06-30' : d), l = adjB(d) * WB.get(d) + p.gen + p.life + p.oth; return [d, (1 - adjS(d) * +v / l) * 100]; });
const wk = (a, b = ASOF) => weekly.filter(([d]) => d >= a && d <= b).map(x => x[1]);
const wkMed = med(wk('2021-04-01')), wkPre = med(wk('2021-04-01', '2024-09-30')), wkPost = med(wk('2025-09-01')), wkMin = Math.min(...wk('2021-04-01')), wkMax = Math.max(...wk('2021-04-01'));

// Target under other inputs. bf = Bajaj Finance price, d = discount %, gen/life = 100% insurer values, x = extra value (Rs cr).
const tpAt = ({ bf = X0.BAJFINANCE, d = derived.base, gen = GEN100 - DIVG, life = LIFE100, x = 0 } = {}) => Math.round((ST.bajajFinance.shares / 1e7 * bf + 0.7733 * (gen + life) + pNoa.value + x) * (1 - d / 100) / sh / 10) * 10;
const up = v => (v / price - 1) * 100, chg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const sens = (name, o, why) => { const v = tpAt(o); return { name, t: v, up: up(v), rating: ratingFor(up(v)), why }; };
const beHold = (1 - price * 0.95 * sh / ltv) * 100, beBuy = (1 - price * 1.15 * sh / ltv) * 100;

// P/E cross-check: price / next full-year EPS (after minorities), every weekly close since Apr-2021.
const eps = {}; A.labels.forEach((l, i) => (eps[2000 + +l.slice(2, 4)] = A.eps[i])); F.years.forEach((y, i) => (eps[2000 + +y.slice(2, 4)] = F.eps[i]));
const fyOf = d => { const x = new Date(d); return x.getMonth() >= 3 ? x.getFullYear() + 2 : x.getFullYear() + 1; };
const peSer = S.charts.price.Price.filter(([d]) => d >= '2021-04-01' && d <= ASOF).map(([d, v]) => [d, +v / eps[fyOf(d)]]);
const peV = peSer.map(x => x[1]), q = (a, p) => [...a].sort((x, y) => x - y)[Math.floor((a.length - 1) * p)], r05 = v => Math.round(v * 2) / 2;
const peDer = { base: r05(med(peV)), bull: r05(q(peV, 0.75)), bear: r05(q(peV, 0.25)) }, pe = mv('pe');
for (const k of ['base', 'bull', 'bear']) if (Math.abs(pe.multiple[k] - peDer[k]) > 0.001) console.warn(`BAJAJFINSV: P/E ${k} in assumptions ${pe.multiple[k]}x differs from derived ${peDer[k]}x`);

const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], qlab = d => `${MON[+d.slice(5, 7) - 1]}-${d.slice(2, 4)}`;
module.exports = { fs, path, RD, C, D, SG, M, S, F, V, AS, SC, A, ASOF, ASOF_TXT, n0, n1, n2, SA, SQ, A26, A25, price, sh, mcap, ps, BM, mv, P, VP, pBaf, pGen, pLife, pIns, pNoa, pDisc, ltv, H, X0, ST, IM, GEN100, LIFE100, DIVG, pbG, pev,
  hist, now, all, med, medAll, medHist, medPre, medPost, post, pre, medListed, derived, weekly, wkMed, wkPre, wkPost, wkMin, wkMax, tpAt, up, chg, sens, beHold, beBuy,
  peSer, peV, peDer, pe, q, eps, rating, buyBelow, sellAbove, ruleText, ratingFor, qlab };
if (require.main === module) {
  all.forEach(r => console.log(r.d, r.px, r.bf, n0(r.baf), n0(r.gen), n0(r.life), n0(r.oth), n0(r.ltv), n0(r.mcap), n1(r.disc), n1(r.discListed)));
  console.log('medAll', n2(medAll), 'medHist', n2(medHist), 'pre', n2(medPre), 'post', n2(medPost), 'listed', n1(medListed), 'derived', derived, 'weekly', n1(wkMed), n1(wkPre), n1(wkPost), n1(wkMin), n1(wkMax), weekly.length);
  console.log('PE', peDer, n2(med(peV)), 'TP', V.tp, n1(V.upside), rating, SC.bull?.tp, SC.bear?.tp, 'buyBelow', buyBelow, 'sellAbove', sellAbove, 'beHold', n1(beHold), 'beBuy', n1(beBuy), 'ltv', n0(ltv), n0(ps(ltv)), 'pbG', n2(pbG), 'pev', n2(pev));
}

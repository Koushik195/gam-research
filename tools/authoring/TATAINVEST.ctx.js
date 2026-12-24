// Tata Investment Corporation initiation: shared context for the report parts. As of 30-Sep-2026 (Q1FY27 basis).
// METHOD NOTE (follows the BAJAJHLDNG investment-holdco note; PLAYBOOK section 4):
// - Primary = sum of the parts less ONE holding-company discount. No broker covers the stock (two 2018 notes only), so the
//   house rule sets the method.
// - Look-through value (LTV), before tax on any sale (BAJAJHLDNG / JSWHL precedent) = the company's own standalone total equity
//   (published every quarter: investments at market or estimated value, after deferred tax) + its deferred tax liabilities +
//   the consolidated uplift (associates such as Tata AMC at equity value, Simto). Deferred tax is published only at March:
//   other quarter-ends scale the March ratio to total equity, interpolated; Jun-2026 adds the tax booked in Q1FY27. The uplift
//   is interpolated between Marches. The as-of row rolls the 30-Jun-2026 value forward: the March-2026 listed holdings re-priced
//   from the 30-Jun to the 30-Sep close, less the FY26 final dividend paid in July.
// - Discount = median at the 21 quarter-ends Jun-2021..Jun-2026 plus 30-Sep-2026 (22 points), rounded, judged against the
//   as-of level. Closes from NSE bhavcopies (pre-split closes / 10). No sector factor. Bull = the as-of discount; bear = the
//   median before the re-rating (Jun-2021..Dec-2023). Regime break flagged: Mar-2024..Sep-2026 window is a sensitivity row.
// - Cross-check: own one-year-forward P/E median since Apr-2021 (25th/75th percentiles as bear/bull). No DCF.
const fs = require('fs');
const path = require('path');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'TATAINVEST', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TATAINVEST.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'TATAINVEST', 'screener.json'), 'utf8'));
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, AS = M.forecast.assumptions, SC = M.forecast.scenarios, A = M.annual;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN').replace('-', '−'), n1 = v => (Math.round(v * 10) / 10).toFixed(1), n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const SA = SG.annual, SQ = SG.quarterly;
const price = M.price.last, sh = F.shares, mcap = price * sh, ps = v => v / sh;
const BM = V.blend.methods, mv = k => BM.find(m => m.key === k);
const P = (V.sotp || V).parts, VP = AS.valuation.parts, part = re => P[VP.findIndex(p => re.test(p.name))];
const pTitan = part(/^Titan/), pTrent = part(/^Trent/), pTcpl = part(/^Tata Consumer/), pTcap = part(/^Tata Capital/), pOthT = part(/^Other listed Tata/), pNonT = part(/^Other listed shares/), pRest = part(/^Unlisted/), pDisc = part(/discount$/);
const ltv = P.filter(p => p !== pDisc).reduce((s, p) => s + p.value, 0), listed = ltv - pRest.value, tataListed = listed - pNonT.value;

// Holdings (Mar-2026 counts) at the 30-Jun and 30-Sep closes; three small lines held at their Mar-2026 value.
const HD = C.holdings, val = (h, k) => (h.note ? h.fvMar26 : h.shares * (k === 'sep' ? CL[h.sym] : h.closeJun30) / 1e7);
const mvJun = HD.reduce((s, h) => s + val(h, 'jun'), 0), mvSep = HD.reduce((s, h) => s + val(h, 'sep'), 0);
const mvMar = HD.reduce((s, h) => s + h.fvMar26, 0);

// Discount history (method above).
const H = D.holdcoHistory, MB = C.marchBooks, md = Object.keys(MB).filter(k => /^\d/.test(k)).sort(), t = d => new Date(d).getTime();
const ip = (d, f) => { if (d >= md[md.length - 1]) return f(MB[md[md.length - 1]]); for (let i = 0; i < md.length - 1; i++) if (d >= md[i] && d <= md[i + 1]) { const w = (t(d) - t(md[i])) / (t(md[i + 1]) - t(md[i])); return f(MB[md[i]]) * (1 - w) + f(MB[md[i + 1]]) * w; } return f(MB[md[0]]); };
const qe = d => { const [y, m] = d.split('-'); return `${y}-${m}-${{ '03': '31', '06': '30', '09': '30', '12': '31' }[m]}`; };
const DJ = H.dtlJun26, dtlJun26 = DJ.start + DJ.ociTax + DJ.ociTaxBonds + DJ.deferredPL, Q1 = C.q1fy27.standalone, t26 = -Q1.ociTax / Q1.fvOci;
const row = (d, px, te, dtl, up) => { const l = te + dtl + up, m = px * H.shares; return { d, px, te, dtl, up, ltv: l, mcap: m, disc: (1 - m / l) * 100, discPost: (1 - m / te) * 100 }; };
const hist = H.rows.map(([d, px, te]) => { const q = qe(d); return row(d, px, te, q === '2026-06-30' ? dtlJun26 : ip(q, b => b.dtl / b.te) * te, ip(q, b => b.cons - b.te)); });
const last = hist[hist.length - 1], roll = mvSep - mvJun, paid = C.asOfCash.finalPaid;
const now = row(ASOF, price, last.te + roll * (1 - t26) - paid, last.dtl + roll * t26, last.up);
const all = [...hist, now];
const med = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const medAll = med(all.map(r => r.disc)), medHist = med(hist.map(r => r.disc)), pre = all.filter(r => r.d < '2024-03-01'), medPre = med(pre.map(r => r.disc));
const post = all.filter(r => r.d >= '2024-03-01'), medPost = med(post.map(r => r.disc)), medPostTax = med(all.map(r => r.discPost));
const exSpike = all.filter(r => r.d !== '2025-09-30'), medExSpike = med(exSpike.map(r => r.disc));
const derived = { base: Math.round(medAll), bull: Math.round(now.disc), bear: Math.round(medPre) };
const lab = VP.find(p => /discount$/.test(p.name)).metricLabel, assumed = k => +lab.match(new RegExp(`${k} (\\d+)%`))[1];
for (const k of ['base', 'bull', 'bear']) if (assumed(k) !== derived[k]) console.warn(`TATAINVEST: discount ${k} in assumptions ${assumed(k)}% differs from derived ${derived[k]}%`);
if (Math.abs(ltv - now.ltv) > 1) console.warn(`TATAINVEST: SOTP look-through ${n0(ltv)} differs from history as-of ${n0(now.ltv)}`);

// Target under other inputs. f = factor on all listed holdings, d = discount %, x = extra value (Rs cr), tgt = Tata stakes at our targets.
const TGT = { TITAN: 3580, TRENT: 2410, TATACONSUM: 1060, VOLTAS: 1530, INDHOTEL: 540, TATACHEM: 560, TATASTEEL: 185 };
const tgtDelta = Object.entries(TGT).reduce((s, [k, v]) => { const h = HD.find(x => x.sym === k); return s + h.shares * (v - CL[k]) / 1e7; }, 0);
const tpAt = ({ f = 1, d = derived.base, x = 0 } = {}) => Math.round((listed * f + pRest.value + x) * (1 - d / 100) / sh / 10) * 10;
const up = v => (v / price - 1) * 100, chg = v => (Math.abs(v) < 0.05 ? '0.0%' : `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`);
const sens = (name, o, why) => { const v = tpAt(o); return { name, t: v, up: up(v), rating: ratingFor(up(v)), why }; };
const beDisc = (1 - price * 0.95 * sh / ltv) * 100, beBuy = (1 - price * 1.15 * sh / ltv) * 100;
const navPostNow = now.te, tpPost = Math.round(navPostNow * (1 - Math.round(medPostTax) / 100) / sh / 10) * 10;

// Hidden assets (sensitivities only). Tata AMC at the AMC set's median trailing P/E on 30-Sep-2026; Tata Sons at a reported range.
const { peersAsOf } = require('./asof-peers');
const amc = peersAsOf(D.peers.amcSet, ASOF), amcPe = med(amc.map(p => p.pe)), AC = C.associates.tataAmc;
const amcExtra = AC.profitShareFY26 * amcPe - AC.netWorthShare;
const TS = C.unquotedMar26.tataSons, tsPct = TS.shares / C.tataSons.totalShares, tsAt = lakhCr => lakhCr * 1e5 * tsPct, tsExtra = tsAt(10.5) - TS.fv;
const gap = price * sh - (ltv + amcExtra) * (1 - derived.base / 100), tsNeed = (price * sh / (1 - derived.base / 100) - ltv) / TS.shares;

// P/E cross-check: price / next full-year EPS, every weekly close since Apr-2021.
const eps = {}; A.labels.forEach((l, i) => (eps[2000 + +l.slice(2, 4)] = A.eps[i])); F.years.forEach((y, i) => (eps[2000 + +y.slice(2, 4)] = F.eps[i]));
const fyOf = d => { const x = new Date(d); return x.getMonth() >= 3 ? x.getFullYear() + 2 : x.getFullYear() + 1; };
const peSer = S.charts.price.Price.filter(([d]) => d >= '2021-04-01' && d <= ASOF).map(([d, v]) => [d, +v / eps[fyOf(d)]]);
if (peSer[peSer.length - 1][0] < ASOF) peSer.push([ASOF, price / eps[fyOf(ASOF)]]);
const peV = peSer.map(x => x[1]), q = (a, p) => [...a].sort((x, y) => x - y)[Math.floor((a.length - 1) * p)], r05 = v => Math.round(v * 2) / 2;
const peDer = { base: r05(med(peV)), bull: r05(q(peV, 0.75)), bear: r05(q(peV, 0.25)) }, pe = mv('pe');
for (const k of ['base', 'bull', 'bear']) if (Math.abs(pe.multiple[k] - peDer[k]) > 0.001) console.warn(`TATAINVEST: P/E ${k} in assumptions ${pe.multiple[k]}x differs from derived ${peDer[k]}x`);

const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], qlab = d => `${MON[+d.slice(5, 7) - 1]}-${d.slice(2, 4)}`;
module.exports = { fs, path, RD, C, D, SG, M, S, F, V, AS, SC, A, ASOF, ASOF_TXT, n0, n1, n2, SA, SQ, price, sh, mcap, ps, BM, mv, P, VP, pTitan, pTrent, pTcpl, pTcap, pOthT, pNonT, pRest, pDisc, listed, tataListed, ltv, HD, CL, mvJun, mvSep, mvMar, H, MB,
  hist, now, all, med, medAll, medHist, medPre, medPost, medPostTax, medExSpike, post, pre, derived, tpAt, up, chg, sens, beDisc, beBuy, tgtDelta, TGT, navPostNow, tpPost, t26, dtlJun26, roll, paid,
  amc, amcPe, amcExtra, AC, TS, tsPct, tsAt, tsExtra, gap, tsNeed, peSer, peV, peDer, pe, q, eps, rating, buyBelow, sellAbove, ruleText, ratingFor, qlab };
if (require.main === module) {
  all.forEach(r => console.log(r.d, n2(r.px), n0(r.te), n0(r.dtl), n0(r.up), n0(r.ltv), n0(r.mcap), n1(r.disc), n1(r.discPost)));
  console.log('medAll', n2(medAll), 'medHist', n2(medHist), 'pre', n2(medPre), 'post', n2(medPost), 'postTax', n2(medPostTax), 'exSpike', n2(medExSpike), 'derived', derived, 'tpPost', tpPost);
  console.log('PE', peDer, n2(med(peV)), 'TP', V.tp, n1(V.upside), rating, SC.bull.tp, SC.bear.tp, 'buyBelow', buyBelow, 'sellAbove', sellAbove, 'beDisc', n1(beDisc), 'beBuy', n1(beBuy), 'ltv', n0(ltv), n0(ps(ltv)), 'mv', n0(mvMar), n0(mvJun), n0(mvSep));
  console.log('amcPe', amcPe, 'amcExtra', n0(amcExtra), 'tsExtra', n0(tsExtra), 'tsNeed', n2(tsNeed), 'tgtDelta', n0(tgtDelta), 't26', n2(t26));
}

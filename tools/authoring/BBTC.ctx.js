// Bombay Burmah (BBTC) initiation: shared context for the report parts (data, built model, sum of the parts, the stock's
// own holding-company discount history, P/E cross-check). As of 30-Sep-2026 (Q1FY27 basis).
// Discount rule (PLAYBOOK section 4, GODREJIND / TVSHLTD / JSWHL pattern): one discount = the median of the stock's own
// discount to look-through value at quarter-ends since Apr-2021 (first: Jun-2021) plus the as-of close, judged against the
// as-of level. Regime check (1-Dec rule): the Go Airlines years (2022 to mid-2023, discount 86-90%) and the 2024 holding-company
// re-rating (75-80%) are both inside the window; neither lasted. Published on the full window; sub-windows are sensitivity rows.
const fs = require('fs');
const path = require('path');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const { forwardMedian } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'BBTC', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BBTC.json'), 'utf8'));
const sc = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const S = sc('BBTC');
const F = M.forecast.F, V = M.forecast.dcf, AS = M.forecast.assumptions, SC = M.forecast.scenarios, A = M.annual;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN').replace('-', '−'), n1 = v => (Math.round(v * 10) / 10).toFixed(1), n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), A26 = SA[SA.length - 1], A25 = SA[SA.length - 2];
const price = M.price.last, sh = F.shares, mcap = price * sh, ps = v => v / sh;
const BM = V.blend.methods, mv = k => BM.find(m => m.key === k);
const P = (V.sotp || V).parts, VP = AS.valuation.parts, part = re => P[VP.findIndex(p => re.test(p.name))];
const pBrit = part(/^Britannia/), pBd = part(/^Bombay Dyeing/), pNap = part(/^Naperol/), pNfa = part(/^Net financial/), pOps = part(/^Own businesses/), pDisc = part(/discount$/);
const other = pBd.value + pNap.value + pNfa.value + pOps.value, ltv = pBrit.value + other;

// Discount history. Unlisted pieces come from audited March balance sheets (company.json marchBooks), interpolated between
// Marches and held at Mar-2026 afterwards; the Sep-2026 roll-forward adds Britannia's final dividend net of tax.
const H = D.holdcoHistory, MB = C.marchBooks, md = Object.keys(MB).sort(), t = d => new Date(d).getTime(), ROLL = C.sep26Roll;
const ip = (d, k) => { if (d >= md[md.length - 1]) return MB[md[md.length - 1]][k]; for (let i = 0; i < md.length - 1; i++) if (d >= md[i] && d <= md[i + 1]) { const w = (t(d) - t(md[i])) / (t(md[i + 1]) - t(md[i])); return MB[md[i]][k] * (1 - w) + MB[md[i + 1]][k] * w; } return MB[md[0]][k]; };
const nfaAt = d => ip(d, 'nfa') + (d >= '2026-09-01' ? ROLL.britanniaDividendNet : 0), opsAt = d => (d >= '2026-06-01' ? ROLL.opsJun26 : ip(d, 'ops'));
const row = (d, px, br, bd) => { const stake = H.britanniaShares * br, bdv = ip(d, 'bdmcPct') / 100 * H.bdmcTotalShares * bd, nap = ip(d, 'napVal'), nfa = nfaAt(d), ops = opsAt(d), oth = bdv + nap + nfa + ops, l = stake + oth, m = px * H.shares;
  return { d, px, br, bd, stake, bdv, nap, nfa, ops, oth, ltv: l, mcap: m, disc: (1 - m / l) * 100, simple: (1 - m / stake) * 100 }; };
const hist = H.rows.map(r => row(...r)), X0 = H.asOfCloses, now = row(ASOF, price, X0.BRITANNIA, X0.BOMDYEING), all = [...hist, now];
const med = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const q = (a, p) => [...a].sort((x, y) => x - y)[Math.floor((a.length - 1) * p)];
const dAll = all.map(r => r.disc), medAll = med(dAll), medHist = med(hist.map(r => r.disc)), medSimple = med(all.map(r => r.simple));
const goAir = all.filter(r => r.d >= '2022-03-01' && r.d <= '2023-06-30'), post = all.filter(r => r.d >= '2023-12-01'), y24 = all.filter(r => r.d >= '2024-06-01' && r.d <= '2025-03-31'), since25 = all.filter(r => r.d >= '2025-01-01');
const medGo = med(goAir.map(r => r.disc)), medPost = med(post.map(r => r.disc)), med24 = med(y24.map(r => r.disc)), med25 = med(since25.map(r => r.disc)), medExGo = med(all.filter(r => !goAir.includes(r)).map(r => r.disc));
const derived = { base: Math.round(medAll), bull: Math.round(q(dAll, 0.25)), bear: Math.round(q(dAll, 0.75)) };
const lab = VP.find(p => /discount$/.test(p.name)).metricLabel, assumed = k => +lab.match(new RegExp(`${k} (\\d+)%`))[1];
for (const k of ['base', 'bull', 'bear']) if (assumed(k) !== derived[k]) console.warn(`BBTC: discount ${k} in assumptions ${assumed(k)}% differs from derived ${derived[k]}%`);

// Weekly check on Screener prices (Britannia and Bombay Dyeing weekly; other pieces interpolated as above).
const pxMap = s => new Map(sc(s).charts.price.Price.map(([d, v]) => [d, +v])), WB = pxMap('BRITANNIA'), WD = pxMap('BOMDYEING');
const weekly = S.charts.price.Price.filter(([d]) => d >= '2021-04-01' && d <= ASOF && WB.get(d) && WD.get(d)).map(([d, v]) => [d, row(d, +v, WB.get(d), WD.get(d)).disc]);
const wk = (a, b = ASOF) => weekly.filter(([d]) => d >= a && d <= b).map(x => x[1]);
const wkMed = med(wk('2021-04-01')), wkMin = Math.min(...wk('2021-04-01')), wkMax = Math.max(...wk('2021-04-01')), wkPost = med(wk('2023-12-01'));

// Target under other inputs. br = Britannia price, d = discount %, x = extra value (Rs cr).
const tpAt = ({ br = X0.BRITANNIA, d = derived.base, x = 0 } = {}) => Math.round((H.britanniaShares * br + other + x) * (1 - d / 100) / sh / 10) * 10;
const up = v => (v / price - 1) * 100, chg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const sens = (name, o, why) => { const v = tpAt(o); return { name, t: v, up: up(v), rating: ratingFor(up(v)), why }; };
const beBuy = (1 - price * 1.15 * sh / ltv) * 100, beSell = (1 - price * 0.95 * sh / ltv) * 100;
const beBrBuy = ((price * 1.15 * sh) / (1 - derived.base / 100) - other) / H.britanniaShares, beBrSell = ((price * 0.95 * sh) / (1 - derived.base / 100) - other) / H.britanniaShares;

// P/E cross-check. House rule: forwardMedian (price / next full-year EPS since Apr-2021; loss year FY23 drops out), then the
// FMCG sector move for names outside the set (PLAYBOOK 7c: P/E -28.3% at 30-Sep-2026 against five-year medians).
const FMCG = -28.3, fm = forwardMedian('BBTC', M), eps = {};
S.tables['profit-loss'].periods.forEach((p, i) => { if (/Mar/.test(p)) eps[+p.slice(-4)] = S.tables['profit-loss'].rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => (eps[2000 + +y.slice(2, 4)] = F.eps[i]));
const fyOf = d => { const x = new Date(d); return x.getMonth() >= 3 ? x.getFullYear() + 2 : x.getFullYear() + 1; };
const peSer = S.charts.price.Price.filter(([d]) => d >= '2021-04-01' && d <= ASOF && eps[fyOf(d)] > 0).map(([d, v]) => [d, Math.round(+v / eps[fyOf(d)] * 10) / 10]), peV = peSer.map(x => x[1]);
const half = v => Math.round(v * 2) / 2, peDer = { base: half(fm.median * (1 + FMCG / 100)), bull: half(q(peV, 0.75) * (1 + FMCG / 100)), bear: half(q(peV, 0.25) * (1 + FMCG / 100)) }, pe = mv('pe');
for (const k of ['base', 'bull', 'bear']) if (Math.abs(pe.multiple[k] - peDer[k]) > 0.001) console.warn(`BBTC: P/E ${k} in assumptions ${pe.multiple[k]}x differs from derived ${peDer[k]}x`);
const ttmEps = SQ.slice(-4).reduce((s, x) => s + x.patAttr, 0) / H.shares;

const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], qlab = d => `${MON[+d.slice(5, 7) - 1]}-${d.slice(2, 4)}`;
module.exports = { fs, path, RD, C, D, SG, M, S, F, V, AS, SC, A, ASOF, ASOF_TXT, n0, n1, n2, SA, SQ, QL, A26, A25, price, sh, mcap, ps, BM, mv, P, VP, pBrit, pBd, pNap, pNfa, pOps, pDisc, other, ltv, H, X0, MB, ROLL,
  hist, now, all, med, q, medAll, medHist, medSimple, medGo, medPost, med24, med25, medExGo, goAir, post, derived, weekly, wkMed, wkMin, wkMax, wkPost, tpAt, up, chg, sens, beBuy, beSell, beBrBuy, beBrSell,
  FMCG, fm, peSer, peV, peDer, pe, ttmEps, rating, buyBelow, sellAbove, ruleText, ratingFor, qlab };
if (require.main === module) {
  all.forEach(r => console.log(r.d, r.px, r.br, n0(r.stake), n0(r.bdv), n0(r.nap), n0(r.nfa), n0(r.ops), n0(r.ltv), n0(r.mcap), n1(r.disc), n1(r.simple)));
  console.log('medAll', n2(medAll), 'hist', n2(medHist), 'simple', n2(medSimple), 'goAir', n2(medGo), 'post', n2(medPost), '2024', n2(med24), 'since25', n2(med25), 'exGo', n2(medExGo), 'q25/q75', n2(q(dAll, .25)), n2(q(dAll, .75)), 'derived', derived);
  console.log('weekly', weekly.length, n1(wkMed), n1(wkMin), n1(wkMax), 'post', n1(wkPost), '| breakeven disc buy', n1(beBuy), 'sell', n1(beSell), 'brit buy', n0(beBrBuy), 'sell', n0(beBrSell), 'ltv', n0(ltv), 'now', n2(now.disc));
  console.log('PE fm', fm.median, fm.medianAll, fm.troughYears, 'weekly med', med(peV), q(peV, .25), q(peV, .75), peDer, 'ttm EPS', n1(ttmEps), 'TP', V.tp, n1(V.upside), rating, SC.bull.tp, SC.bear.tp, 'buyBelow', buyBelow, 'sellAbove', sellAbove);
}

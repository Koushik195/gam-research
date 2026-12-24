// Cholamandalam Financial Holdings initiation: shared context for the report parts. As of 30-Sep-2026 (Q1FY27 basis).
// METHOD NOTE (follows the investment-holdco note at the top of BAJAJHLDNG.ctx.js; TATAINVEST used the same rule):
// - Primary = sum of the parts less ONE holding-company discount (PLAYBOOK section 4). No broker note on CFHL stood on
//   30-Sep-2026 (deep.json street); the last initiation (HDFC Securities, Jul-2021) was also a SOTP less a holdco discount.
// - Look-through value (LTV) = 37,28,85,889 CIFCL shares at the NSE close (count unchanged since FY20) + 60% of Chola MS General
//   Insurance at the street's unlisted-insurer multiple (Motilal Oswal 25x PAT for Bajaj General, 1-Aug-2026) on Chola MS's
//   FY26 IGAAP profit of Rs331 cr (we do not forecast the insurer) + 49.5% of Chola MS Risk Services at book + other net assets
//   (standalone net worth less the cost of the three stakes; no debt). For past quarter-ends, Chola MS is scaled by its net worth
//   (annual-report series, interpolated between Marches): i.e. the same multiple of book at every date. Before tax on any sale.
// - Discount = median of the stock's own discount at the 21 quarter-ends Jun-2021..Jun-2026 plus the 30-Sep-2026 close (22
//   points), rounded to a whole per cent, judged against the as-of level. NSE bhavcopy closes. No sector factor (holdco
//   precedents apply none). Bull = 25th percentile of the 22 points; bear = the 30-Sep-2026 level (widest since Mar-2023).
//   Post-Dec-2024 window (after the holding-company re-rating) shown as a flagged sensitivity row.
// - Basis: STANDALONE model (holdco's own dividends and costs). Consolidated attributable EPS (research/screener-consolidated.json)
//   feeds the P/E cross-check here, outside the engine: own one-year-forward P/E median since Apr-2021 on weekly closes; forward
//   EPS = our published CIFCL profit x 43.75% + 60% of Chola MS (Ind AS) + small others. No DCF: the holdco's cash is dividends.
const fs = require('fs');
const path = require('path');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'CHOLAHLDNG', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), SC0 = rd('screener-consolidated.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CHOLAHLDNG.json'), 'utf8'));
const MF = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CHOLAFIN.json'), 'utf8'));
const sc = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const S = sc('CHOLAHLDNG');
const F = M.forecast.F, V = M.forecast.dcf, AS = M.forecast.assumptions, SC = M.forecast.scenarios, A = M.annual;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN').replace('-', '−'), n1 = v => (Math.round(v * 10) / 10).toFixed(1), n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const SA = SG.annual, SQ = SG.quarterly;
const price = M.price.last, sh = C.shares.cr, mcap = price * sh, ps = v => v / sh;
const BM = V.blend.methods, mv = k => BM.find(m => m.key === k);
const P = (V.sotp || V).parts, VP = AS.valuation.parts, part = re => P[VP.findIndex(p => re.test(p.name))];
const pCifc = part(/^Cholamandalam Investment/), pCms = part(/^Chola MS General/), pRs = part(/^Chola MS Risk/), pNoa = part(/^Other net/), pDisc = part(/discount$/);
const ltv = P.filter(p => p !== pDisc).reduce((s, p) => s + p.value, 0);

// Discount history (method above).
const H = D.holdcoHistory, CS = H.cifclShares, X0 = H.asOfCloses, CM = C.cms, NW = CM.history.netWorth, SN = C.netWorthHistory.standalone, COST = C.structure.costOfStakes;
const fyD = k => `20${k.slice(2)}-03-31`, NWd = Object.fromEntries(Object.entries(NW).map(([k, v]) => [fyD(k), v])), SNd = Object.fromEntries(Object.entries(SN).filter(([k]) => /^FY/.test(k)).map(([k, v]) => [fyD(k), v]));
const md = Object.keys(NWd).sort(), t = d => new Date(d).getTime();
const ip = (o, d) => { if (d >= md[md.length - 1]) return o[md[md.length - 1]]; for (let i = 0; i < md.length - 1; i++) if (d >= md[i] && d <= md[i + 1]) { const w = (t(d) - t(md[i])) / (t(md[i + 1]) - t(md[i])); return o[md[i]] * (1 - w) + o[md[i + 1]] * w; } return o[md[0]]; };
const cmsAt = d => pCms.value * ip(NWd, d) / NW.FY26, othAt = d => ip(SNd, d) - COST + pRs.value;
const row = (d, px, c, cms, oth) => { const cifc = CS * c, l = cifc + cms + oth, m = px * H.shares; return { d, px, c, cifc, cms, oth, ltv: l, mcap: m, disc: (1 - m / l) * 100, discListed: (1 - m / cifc) * 100 }; };
const hist = H.rows.map(([d, px, c]) => row(d, px, c, cmsAt(d), othAt(d)));
const now = row(ASOF, price, X0.CHOLAFIN, pCms.value, pRs.value + pNoa.value), all = [...hist, now];
const med = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const q = (a, p) => [...a].sort((x, y) => x - y)[Math.floor((a.length - 1) * p)];
const discs = all.map(r => r.disc), medAll = med(discs), medHist = med(hist.map(r => r.disc)), p25 = q(discs, 0.25), p75 = q(discs, 0.75);
const pre = all.filter(r => r.d < '2024-10-01'), medPre = med(pre.map(r => r.disc)), post = all.filter(r => r.d >= '2024-12-01'), medPost = med(post.map(r => r.disc));
const medListed = med(all.map(r => r.discListed)), maxD = Math.max(...discs), minD = Math.min(...discs);
const derived = { base: Math.round(medAll), bull: Math.round(p25), bear: Math.round(now.disc) };
const lab = VP.find(p => /discount$/.test(p.name)).metricLabel, assumed = k => +lab.match(new RegExp(`${k} (\\d+)%`))[1];
for (const k of ['base', 'bull', 'bear']) if (assumed(k) !== derived[k]) console.warn(`CHOLAHLDNG: discount ${k} in assumptions ${assumed(k)}% differs from derived ${derived[k]}%`);
if (Math.abs(ltv - now.ltv) > 1) console.warn(`CHOLAHLDNG: SOTP look-through ${n0(ltv)} differs from history as-of ${n0(now.ltv)}`);

// Weekly check on Screener prices (both series weekly; non-stake items as above).
const pxMap = s => new Map(s.charts.price.Price.map(([d, v]) => [d, +v])), WF = pxMap(sc('CHOLAFIN'));
const weekly = S.charts.price.Price.filter(([d]) => d >= '2021-04-01' && d <= ASOF && WF.get(d)).map(([d, v]) => {
  const l = CS * WF.get(d) + (d >= '2026-07-01' ? pCms.value + pRs.value + pNoa.value : cmsAt(d) + othAt(d)); return [d, (1 - H.shares * +v / l) * 100]; });
const wk = (a, b = ASOF) => weekly.filter(([d]) => d >= a && d <= b).map(x => x[1]);
const wkMed = med(wk('2021-04-01')), wkPre = med(wk('2021-04-01', '2024-09-30')), wkPost = med(wk('2024-12-01')), wkMin = Math.min(...wk('2021-04-01')), wkMax = Math.max(...wk('2021-04-01'));

// Target under other inputs. c = CIFCL price, d = discount %, cms = Chola MS value (60%), x = extra value (Rs cr).
const fixed = pRs.value + pNoa.value;
const tpAt = ({ c = X0.CHOLAFIN, d = derived.base, cms = pCms.value, x = 0 } = {}) => Math.round((CS * c + cms + fixed + x) * (1 - d / 100) / sh / 10) * 10;
const up = v => (v / price - 1) * 100, chg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const sens = (name, o, why) => { const v = tpAt(o); return { name, t: v, up: up(v), rating: ratingFor(up(v)), why }; };
const beDisc = (1 - price * 0.95 * sh / ltv) * 100, beBuy = (1 - price * 1.15 * sh / ltv) * 100;
const cmsPat = { 2027: 300, 2028: 350, 2029: 400 }, cifcShare = CS / MF.forecast.F.shares, OTH = 5;

// P/E cross-check on CONSOLIDATED attributable EPS (consolidated Screener copy; forecasts from our CHOLAFIN model).
const cl = SC0.tables['profit-loss'], eps = {};
cl.periods.forEach((p, i) => { if (/^Mar 20(2[0-6])/.test(p)) eps[+p.slice(4)] = cl.rows['EPS in Rs'][i]; });
const FCF = MF.forecast.F; FCF.years.forEach((y, i) => { const yr = 2000 + +y.slice(2, 4); eps[yr] = (FCF.pat[i] * cifcShare + 0.6 * cmsPat[yr] + OTH) / sh; });
const fyOf = d => { const x = new Date(d); return x.getMonth() >= 3 ? x.getFullYear() + 2 : x.getFullYear() + 1; };
const peSer = S.charts.price.Price.filter(([d]) => d >= '2021-04-01' && d <= ASOF).map(([d, v]) => [d, +v / eps[fyOf(d)]]);
const peV = peSer.map(x => x[1]), r05 = v => Math.round(v * 2) / 2;
const peDer = { base: r05(med(peV)), bull: r05(q(peV, 0.75)), bear: r05(q(peV, 0.25)) }, eps28 = (eps[2028] + eps[2029]) / 2;
const peVal = k => Math.round(peDer[k] * eps28 / 10) * 10;

const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], qlab = d => `${MON[+d.slice(5, 7) - 1]}-${d.slice(2, 4)}`;
const CIFC_TP = MF.forecast.dcf.tp;
module.exports = { fs, path, RD, C, D, SG, M, MF, S, F, V, AS, SC, A, ASOF, ASOF_TXT, n0, n1, n2, SA, SQ, price, sh, mcap, ps, BM, mv, P, VP, pCifc, pCms, pRs, pNoa, pDisc, ltv, H, X0, CS,
  hist, now, all, med, medAll, medHist, medPre, medPost, post, pre, medListed, p25, p75, maxD, minD, derived, weekly, wkMed, wkPre, wkPost, wkMin, wkMax, tpAt, up, chg, sens, beDisc, beBuy,
  eps, eps28, cmsPat, cifcShare, peSer, peV, peDer, peVal, q, rating, buyBelow, sellAbove, ruleText, ratingFor, qlab, CIFC_TP };
if (require.main === module) {
  all.forEach(r => console.log(r.d, r.px, r.c, n0(r.cifc), n0(r.cms), n0(r.oth), n0(r.ltv), n0(r.mcap), n1(r.disc), n1(r.discListed)));
  console.log('medAll', n2(medAll), 'medHist', n2(medHist), 'p25', n1(p25), 'p75', n1(p75), 'pre', n2(medPre), 'post', n2(medPost), 'listed', n1(medListed), 'derived', derived, 'weekly', n1(wkMed), n1(wkPre), n1(wkPost), n1(wkMin), n1(wkMax), weekly.length);
  console.log('EPS', Object.entries(eps).map(([k, v]) => k + ':' + n1(v)).join(' '), 'eps28', n1(eps28), 'PE', peDer, n2(med(peV)), peVal('base'), peVal('bull'), peVal('bear'));
  console.log('TP', V.tp, n1(V.upside), rating, SC.bull.tp, SC.bear.tp, 'buyBelow', buyBelow, 'sellAbove', sellAbove, 'beDisc', n1(beDisc), 'beBuy', n1(beBuy), 'ltv', n0(ltv), n0(ps(ltv)), 'CIFC TP', CIFC_TP, tpAt({ c: CIFC_TP }));
}

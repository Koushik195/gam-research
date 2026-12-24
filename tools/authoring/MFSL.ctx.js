// Max Financial Services initiation: shared context for the report parts. As of 30-Sep-2026 (Q1FY27 basis).
// METHOD NOTE (holding company of an unlisted life insurer; BAJAJHLDNG / TATAINVEST holdco rule):
// - Street: every broker that discloses a method values MFSL on Axis Max Life's embedded value (EV): ~2.0x FY28E P/EV or an
//   appraisal value that works out to 1.9-2.0x, times MFSL's ~80% stake, less a 0-15% holding-company discount.
// - Primary = sum of the parts less ONE holding-company discount (PLAYBOOK section 4). Axis Max Life has no market price, so it
//   is marked at the median P/EV of the three listed private life insurers (HDFCLIFE, SBILIFE, ICICIPRULI) on 30-Sep-2026: the
//   "listed stakes at market" of the holdco precedents. Look-through value (LTV) = MFSL's stake x Axis Max Life EV x that P/EV +
//   holdco liquid funds (no holdco debt). EV is the latest figure published before each date (EV at the previous quarter-end;
//   the decks come out within six weeks), plus any Axis capital put in since, so price and EV are what the market knew.
// - Discount = median of MFSL's own discount to LTV at the 21 quarter-ends Jun-2021..Jun-2026 plus 30-Sep-2026 (22 points),
//   each point using the peers' P/EV on that date; rounded to a whole per cent. No separate sector factor: the peers' P/EV is
//   the market mark (holdco precedents apply none). Bull = the as-of level; bear = median before the Dec-2024 break.
// - 12-month target: EV rolled to Jun-2027 (the EV the market will know at Sep-2027) at our 17% growth, at today's peer P/EV.
// - Cross-checks: (a) the form the lead suggested, own median P/attributable EV since Apr-2021 x the peers' move against their
//   own medians (house P/E rule applied to EV); (b) the street's 2.0x FY28E EV less 10%. No P/E (EPS ~Rs2-10, P/E in the hundreds)
//   and no DCF (we do not model the insurer).
// - Regime break (1-Dec rule): from Dec-2024 MFSL traded at or above the peers' P/EV (merger news, peers de-rating). Published on
//   the rule; post-break window shown as a flagged sensitivity row and on the cover.
const fs = require('fs');
const path = require('path');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'MFSL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MFSL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'MFSL', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, AS = M.forecast.assumptions, SC = M.forecast.scenarios, A = M.annual;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN').replace('-', '−'), n1 = v => (Math.round(v * 10) / 10).toFixed(1), n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const SA = SG.annual, SQ = SG.quarterly, price = M.price.last, sh = F.shares, ps = v => v / sh;
const med = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const t = d => new Date(d).getTime();

// Axis Max Life EV known at a date, MFSL's stake, holdco cash.
const EV = C.ev.map(r => [r.date, r.ev]), INF = C.infusions.map(r => [r.date, r.amount]);
const known = (arr, d) => arr.filter(([x]) => x < d).at(-1);
const evKnown = d => { const [ed, v] = known(EV, d); return v + INF.filter(([x]) => x > ed && x <= d).reduce((s, [, a]) => s + a, 0); };
const SS = C.stakeSchedule, stake = d => (SS.filter(([x]) => x <= d).at(-1) || [null, 90.83])[1] / 100;
const CP = C.holdcoCash.points, cash = d => { for (let i = 0; i < CP.length - 1; i++) if (d >= CP[i][0] && d < CP[i + 1][0]) { if (CP[i][0] === '2022-09-30') return CP[i][1]; const w = (t(d) - t(CP[i][0])) / (t(CP[i + 1][0]) - t(CP[i][0])); return CP[i][1] * (1 - w) + CP[i + 1][1] * w; } return CP.at(-1)[1]; };
const N = C.shares.crore;

// Listed life insurers' P/EV on the EV known at each date.
const PS = D.peers.set, PEV = D.peers.ev, SBM = D.peers.sharesByMarch;
const pShares = (k, d) => (SBM[k].filter(([x]) => x <= d).at(-1) || SBM[k][0])[1];
const pEv = (k, d) => { let [ed, v] = known(PEV[k].ev.map(r => [r.date, r.ev]), d); if (k === 'HDFCLIFE' && ed === '2021-12-31' && d >= '2022-01-01') v += 32958 - 30048; if (k === 'HDFCLIFE' && ed === '2022-03-31') v = 32958; return [ed, v]; };
const H = D.holdcoHistory, COL = H.columns;
const row = (d, pxs) => { const px = pxs.MFSL, s = stake(d), ev = evKnown(d), c = cash(d), pp = PS.map(k => pxs[k] * pShares(k, d) / pEv(k, d)[1]), ppm = med(pp);
  const aev = s * ev + c, ltv = s * ev * ppm + c, mcap = px * N; return { d, px, s, ev, c, pp, ppm, aev, ltv, mcap, pev: mcap / aev, disc: (1 - mcap / ltv) * 100 }; };
const hist = H.rows.map(r => row(r[0], Object.fromEntries(COL.slice(1).map((k, i) => [k, r[i + 1]]))));
const now = row(ASOF, Object.fromEntries(COL.slice(1).map((k, i) => [k, H.asOf[i]]))), all = [...hist, now];
const medAll = med(all.map(r => r.disc)), pre = all.filter(r => r.d < '2024-10-01'), medPre = med(pre.map(r => r.disc));
const post = all.filter(r => r.d >= '2024-12-01'), medPost = med(post.map(r => r.disc));
const derived = { base: Math.round(medAll), bull: Math.round(now.disc), bear: Math.round(medPre) };

// Peers' move against their own medians (cross-check a) and MFSL's own P/attributable EV.
const peerMed = PS.map((k, i) => med(all.map(r => r.pp[i]))), peerMove = PS.map((k, i) => now.pp[i] / peerMed[i] - 1), sectorMove = med(peerMove);
const ownPev = med(all.map(r => r.pev)), r05 = v => Math.round(v * 20) / 20, xMult = r05(ownPev * (1 + sectorMove));

// Target build: EV rolled to Jun-2027 at evGrowth; stake and cash as at 30-Sep-2026.
const G = AS.evGrowth / 100, evJun26 = EV.at(-1)[1], evJun27 = evJun26 * (1 + G), evAt = yrs => evJun26 * Math.pow(1 + G, yrs);
const sNow = stake(ASOF), cNow = cash(ASOF), ins = sNow * evJun27 * now.ppm, ltvT = ins + cNow;
const tpAt = ({ d = derived.base, pev = now.ppm, ev = evJun27, s = sNow } = {}) => Math.round((s * ev * pev + cNow) * (1 - d / 100) / sh / 10) * 10;
const VP = AS.valuation.parts, P = (V.sotp || V).parts, pIns = P[0], pCash = P[1], pDisc = P[2];
const lab = VP[2].metricLabel, assumed = k => { const m = lab.match(new RegExp(`${k} (−?-?\\d+)%`)); return m ? +m[1].replace('−', '-') : NaN; };
for (const k of ['base', 'bull', 'bear']) if (assumed(k) !== derived[k]) console.warn(`MFSL: discount ${k} in assumptions ${assumed(k)}% differs from derived ${derived[k]}%`);
if (Math.abs(VP[0].adj.base - Math.round(ins * 10) / 10) > 1) console.warn(`MFSL: insurer part ${VP[0].adj.base} differs from derived ${n1(ins)}`);
for (const k of ['base', 'bull', 'bear']) { const want = Math.round(-ltvT * derived[k] / 100 * 10) / 10; if (Math.abs(VP[2].adj[k] - want) > 1) console.warn(`MFSL: discount part ${k} ${VP[2].adj[k]} differs from derived ${want}`); }

const up = v => (v / price - 1) * 100, chg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const sens = (name, o, why) => { const v = tpAt(o); return { name, t: v, up: up(v), rating: ratingFor(up(v)), why }; };
const beDisc = (1 - price * 0.95 * sh / ltvT) * 100, beBuy = (1 - price * 1.15 * sh / ltvT) * 100;
const xVal = Math.round(xMult * (sNow * evJun27 + cNow) / sh / 10) * 10;
const evMar28 = evAt(1.75), streetVal = Math.round(2.0 * sNow * evMar28 * 0.9 / sh / 10) * 10;
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], qlab = d => `${MON[+d.slice(5, 7) - 1]}-${d.slice(2, 4)}`;
const ST = D.street, stTg = ST.brokers.map(b => b.target);
module.exports = { fs, path, RD, C, D, SG, M, S, F, V, AS, SC, A, ASOF, ASOF_TXT, n0, n1, n2, SA, SQ, price, sh, ps, med, EV, evKnown, stake, cash, N, PS, hist, now, all, medAll, medPre, medPost, pre, post, derived,
  peerMed, peerMove, sectorMove, ownPev, xMult, xVal, G, evJun26, evJun27, evAt, evMar28, streetVal, sNow, cNow, ins, ltvT, tpAt, VP, P, pIns, pCash, pDisc, up, chg, sens, beDisc, beBuy, rating, buyBelow, sellAbove, ruleText, ratingFor, qlab, ST, stTg };
if (require.main === module) {
  all.forEach(r => console.log(r.d, r.px, n2(r.s * 100), n0(r.ev), n0(r.c), r.pp.map(n2).join('/'), n2(r.ppm), n0(r.ltv), n0(r.mcap), n2(r.pev), n1(r.disc)));
  console.log('medAll', n2(medAll), 'pre', n2(medPre), 'post', n2(medPost), 'derived', derived, 'peerMed', peerMed.map(n2), 'move', peerMove.map(v => n1(v * 100)), 'sector', n1(sectorMove * 100), 'ownPev', n2(ownPev), 'xMult', xMult, 'xVal', xVal);
  console.log('evJun27', n0(evJun27), 'ins', n1(ins), 'ltvT', n1(ltvT), 'disc parts', ['base', 'bull', 'bear'].map(k => n1(-ltvT * derived[k] / 100)), 'tp', tpAt(), tpAt({ d: derived.bull }), tpAt({ d: derived.bear }), 'post', tpAt({ d: medPost }), 'street', streetVal, 'engine', V.tp, n1(V.upside), rating, 'beDisc', n1(beDisc), 'beBuy', n1(beBuy));
}

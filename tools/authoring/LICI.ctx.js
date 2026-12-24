// Life Insurance Corporation of India (NSE: LICI) initiation: shared context. As of 30-Sep-2026 (Q1FY27 basis).
// METHOD NOTE (matches the life-set note at the top of HDFCLIFE.ctx.js, 21-Dec-2026; two differences, explained):
// - Street: P/EV on embedded value (IEV) about 18 months out, at a deep discount to the private insurers: Motilal Oswal 0.6x
//   FY28E EV, Emkay 0.7x (implied), BOB Capital 0.7x Mar-28E. Primary method = P/EV.
// - Peers: the whole life set (HDFCLIFE, SBILIFE, ICICIPRULI). LIC is a sensitivity row in their reports (listed May-2022,
//   state-owned); in its own report the three private insurers are the natural peers (three usable names, no widening needed).
//   MFSL (holding company) only in a widened sensitivity row, as in the other life reports.
// - DIFFERENCE 1, window (recently-listed rule, PLAYBOOK section 4): LIC listed 17-May-2022, so its own median uses the 18 points
//   from the first quarter-end after listing (Jun-2022..Jun-2026 quarter-ends + 30-Sep-2026), and the peers' move is measured
//   against their medians over the SAME 18 points (not the 22-point five-year medians). LIC listed below its issue price, so there
//   were no IPO-premium months to skip. A 12-month window (also allowed for recent listings) is a sensitivity row.
// - DIFFERENCE 2, EV date (as ICICILIFE): LIC discloses EV only at March and September, so the 30-Sep-2026 point uses Mar-2026 EV
//   and the 12-month target applies the multiple to Mar-2027E EV (the EV the market will know at 30-Sep-2027).
// - P/EV inputs: as-traded closes; 632.5 crore shares before the 1:1 bonus record date (29-May-2026), 1,265 crore after.
//   History snapshot in data/raw/LICI/research/deep.json peers.history (built from HDFCLIFE.ctx.js series, read only).
// - Regime-break flag (1-Dec rule): post-Dec-2024 window as a sensitivity row. Stock-specific pattern: LIC has barely de-rated
//   (-11.6%) while the peers fell 25-41%; the rule applies the peers' fall, which gives a target far below every broker. We publish
//   on the rule and show the no-sector-factor value prominently (HAVELLS / KEC / AFCONS precedent).
const fs = require('fs');
const path = require('path');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'LICI', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'LICI.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, AS = M.forecast.assumptions, SC = M.forecast.scenarios, A = M.annual;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN').replace('-', '−'), n1 = v => (Math.round(v * 10) / 10).toFixed(1), n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const SA = SG.annual, SQ = SG.quarterly, price = M.price.last, sh = F.shares;
const med = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const r05 = v => Math.round(v * 20) / 20, chg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], qlab = d => `${MON[+d.slice(5, 7) - 1]}-${d.slice(2, 4)}`;
const NM = { LICI: 'LIC', HDFCLIFE: 'HDFC Life', SBILIFE: 'SBI Life', ICICIPRULI: 'ICICI Pru Life' };
const SELF = 'LICI';

// P/EV history (18 points since listing) and the derived multiple.
const H = D.peers.history, PS = D.peers.set, ALL = [SELF, ...PS];
const ser = (k, rows = H) => rows.map(r => r[k].pev);
const ownMed = med(ser(SELF)), ownNow = H.at(-1)[SELF].pev;
const moveOf = (k, rows = H) => rows.at(-1)[k].pev / med(ser(k, rows)) - 1;
const peerMed = Object.fromEntries(ALL.map(k => [k, med(ser(k))])), peerMove = Object.fromEntries(ALL.map(k => [k, moveOf(k)]));
const factor = med(PS.map(k => peerMove[k])), rawMult = ownMed * (1 + factor), mult = r05(rawMult);
const win = from => { const R = H.filter(r => r.date >= from), o = med(ser(SELF, R)), f = med(PS.map(k => moveOf(k, R))); return { from, n: R.length, own: o, factor: f, mult: r05(o * (1 + f)) }; };
const POSTW = win('2024-12-01'), L12 = win('2025-09-30');
const POST = H.filter(r => r.date >= POSTW.from), ownPost = POSTW.own, factorPost = POSTW.factor, multPost = POSTW.mult;
const MF = D.peers.widened.MFSL.move, factorWide = med([...PS.map(k => peerMove[k]), MF]), multWide = r05(ownMed * (1 + factorWide));
const multNoF = r05(ownMed), multNow = r05(ownNow);
if (mult !== +AS.valuation.parts[0].name.match(/at ([\d.]+)x/)[1]) console.warn(`LICI: derived multiple ${mult} differs from assumptions`);

// EV roll-forward and target (Mar-27E EV: the EV the market will know at 30-Sep-2027).
const EVS = C.ev, evMar26 = EVS.at(-1).ev, G = AS.evGrowth / 100, evAt = (yrs, g = G) => evMar26 * Math.pow(1 + g, yrs);
const evMar27 = evAt(1), evJun27 = evAt(1.25), evSep27 = evAt(1.5), evMar28 = evAt(2);
const tpAt = ({ m = mult, ev = evMar27 } = {}) => Math.round(m * ev / sh / 10) * 10;
const P = V.parts || V.sotp.parts, VP = AS.valuation.parts;
if (Math.abs(VP[0].adj.base - evMar26 * mult) > 1) console.warn(`LICI: part 1 ${VP[0].adj.base} differs from ${n1(evMar26 * mult)}`);
if (Math.abs(VP[0].adj.base + VP[1].adj.base - evMar27 * mult) > 1) console.warn('LICI: parts do not sum to Mar-27E EV x multiple');
for (const [k, m, g] of [['bull', AS.multBull, AS.evGrowthBull], ['bear', AS.multBear, AS.evGrowthBear]]) if (Math.abs(VP[0].adj[k] + VP[1].adj[k] - m * evMar26 * (1 + g / 100)) > 1) console.warn(`LICI: ${k} parts off`);
if (tpAt() !== V.tp) console.warn(`LICI: ctx target ${tpAt()} differs from engine ${V.tp}`);

// VNB path (cross-check, appraisal form) and other numbers.
const K = C.annualKpis, Q1 = C.q1fy27, F6 = C.fy26, W = C.evWalkFY26, apeG = 0.10, vM = 0.235, vnb27 = K.at(-1).ape * (1 + apeG) * vM, vnb28 = vnb27 * (1 + apeG);
const impliedVnbX = (V.tp * sh - evMar27) / vnb28;
const up = v => (v / price - 1) * 100;
const sens = (name, o, why) => { const v = tpAt(o); return { name, t: v, up: up(v), rating: ratingFor(up(v)), why }; };
const beMult = price * 0.95 * sh / evMar27, beBuyMult = price * 1.15 * sh / evMar27;
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const ST = D.street, stTg = ST.brokers.map(b => b.target), streetVal = tpAt({ m: ST.streetMultiple, ev: evMar28 });
const peNow = price / F.eps[0], peSep28 = price / ((F.eps[1] + F.eps[2]) / 2);
const mcap = price * C.shares.crore, pevNow = price / (evMar26 / C.shares.crore), evps = evMar26 / C.shares.crore;
module.exports = { fs, path, RD, C, D, SG, M, F, V, AS, SC, A, ASOF, ASOF_TXT, n0, n1, n2, SA, SQ, price, sh, med, r05, chg, qlab, NM, SELF, H, PS, ALL, ser, ownMed, ownNow, peerMed, peerMove, factor, rawMult, mult,
  POSTW, L12, POST, ownPost, factorPost, multPost, MF, factorWide, multWide, multNoF, multNow, EVS, evMar26, G, evAt, evMar27, evJun27, evSep27, evMar28, tpAt, P, VP, K, Q1, F6, W, apeG, vM, vnb27, vnb28, impliedVnbX,
  up, sens, beMult, beBuyMult, rating, buyBelow, sellAbove, ruleText, ratingFor, ST, stTg, streetVal, peNow, peSep28, mcap, pevNow, evps };
if (require.main === module) {
  H.forEach(r => console.log(r.date, ALL.map(k => n2(r[k].pev)).join(' / ')));
  console.log('ownMed', ownMed.toFixed(4), 'now', n2(ownNow), 'moves', ALL.map(k => `${k} ${n2(peerMove[k] * 100)}`).join(', '), 'factor', n2(factor * 100), 'raw', rawMult.toFixed(4), 'mult', mult);
  console.log('post', POSTW.n, n2(ownPost), n1(factorPost * 100), multPost, tpAt({ m: multPost }), 'l12', L12.n, n2(L12.own), n1(L12.factor * 100), L12.mult, tpAt({ m: L12.mult }), 'wide', n1(factorWide * 100), multWide, tpAt({ m: multWide }), 'noF', multNoF, tpAt({ m: multNoF }), 'now', multNow, tpAt({ m: multNow }));
  console.log('EV Mar27', n0(evMar27), 'Jun27', tpAt({ ev: evJun27 }), 'Sep27', tpAt({ ev: evSep27 }), 'Mar28', n0(evMar28), tpAt({ ev: evMar28 }), 'street', streetVal, 'tp', tpAt(), V.tp, n1(V.upside), rating, 'bull', SC.bull.tp, 'bear', SC.bear.tp);
  console.log('vnb28', n0(vnb28), 'impliedX', n1(impliedVnbX), 'beMult', n2(beMult), n2(beBuyMult), 'pe', n1(peNow), n1(peSep28), 'pevNow', n2(pevNow), 'street median', ST.median, 'buyBelow', buyBelow, 'sellAbove', sellAbove);
}

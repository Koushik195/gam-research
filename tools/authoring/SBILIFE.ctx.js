// SBI Life initiation: shared context for the report parts. As of 30-Sep-2026 (Q1FY27 basis).
// METHOD NOTE (matches the life-set note at the top of HDFCLIFE.ctx.js, 21-Dec-2026; no differences):
// - Street: P/EV on embedded value (IEV) 18 months out: Motilal Oswal 2.0x FY28E, ICICI Direct 1.9x FY28E, PL appraisal value
//   (FY27E EV + 14.6x FY28E VNB) = 2.0x FY28E. Primary method = P/EV.
// - House rule (PLAYBOOK section 4 applied to EV): own median P/EV at 22 points (quarter-ends Jun-2021..Jun-2026 + 30-Sep-2026;
//   price / latest EV published before the date, no interpolation) x the life set's move excluding SBI Life (HDFCLIFE and
//   ICICIPRULI, each at 30-Sep vs its own median over the same points), rounded to 0.05x. History reused from MFSL (read only),
//   snapshot in deep.json peers.history.
// - Because each point's EV is the EV already published (about one quarter stale), the multiple is applied to the EV the market
//   will know at the 12-month target date: Jun-2027E EV (HDFCLIFE note, MFSL precedent). Sep-27E and Mar-28E (the street's year)
//   are sensitivity rows.
// - Sensitivities: LICI and MFSL widened set; post-Dec-2024 own window x same-window peers' move (regime-break flag, 1-Dec rule);
//   no sector factor. Cross-checks: street method, implied VNB multiple (appraisal form), P/E (not meaningful, shown for scale).
const fs = require('fs');
const path = require('path');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'SBILIFE', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SBILIFE.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, AS = M.forecast.assumptions, SC = M.forecast.scenarios, A = M.annual;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN').replace('-', '−'), n1 = v => (Math.round(v * 10) / 10).toFixed(1), n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const SA = SG.annual, SQ = SG.quarterly, price = M.price.last, sh = F.shares;
const med = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const r05 = v => Math.round(v * 20) / 20, chg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], qlab = d => `${MON[+d.slice(5, 7) - 1]}-${d.slice(2, 4)}`;
const NM = { HDFCLIFE: 'HDFC Life', SBILIFE: 'SBI Life', ICICIPRULI: 'ICICI Pru Life' };

// P/EV history (22 points) and the derived multiple.
const H = D.peers.history, PS = D.peers.set, ALL = ['SBILIFE', ...PS];
const ser = (k, rows = H) => rows.map(r => r[k].pev);
const ownMed = med(ser('SBILIFE')), ownNow = H.at(-1).SBILIFE.pev;
const moveOf = (k, rows = H) => rows.at(-1)[k].pev / med(ser(k, rows)) - 1;
const peerMed = Object.fromEntries(ALL.map(k => [k, med(ser(k))])), peerMove = Object.fromEntries(ALL.map(k => [k, moveOf(k)]));
const factor = med(PS.map(k => peerMove[k])), rawMult = ownMed * (1 + factor), mult = r05(rawMult);
// Post-Dec-2024 window (regime-break sensitivity): own median x peers' same-window move.
const POST = H.filter(r => r.date >= '2024-12-01'), ownPost = med(ser('SBILIFE', POST)), factorPost = med(PS.map(k => moveOf(k, POST))), multPost = r05(ownPost * (1 + factorPost));
const WD = D.peers.widened, factorWide = med([...PS.map(k => peerMove[k]), WD.LICI.move, WD.MFSL.move]), multWide = r05(ownMed * (1 + factorWide));
const multNoF = r05(ownMed);

// EV roll-forward and target.
const EVS = C.ev, evJun26 = EVS.at(-1).ev, G = AS.evGrowth / 100, evAt = (yrs, g = G) => evJun26 * Math.pow(1 + g, yrs);
const evJun27 = evAt(1), evSep27 = evAt(1.25), evMar28 = evAt(1.75), evMar27 = evAt(0.75);
const tpAt = ({ m = mult, ev = evJun27 } = {}) => Math.round(m * ev / sh / 10) * 10;
const P = V.parts || V.sotp.parts, VP = AS.valuation.parts;
if (Math.abs(VP[0].adj.base - evJun26 * mult) > 1) console.warn(`SBILIFE: part 1 ${VP[0].adj.base} differs from ${n1(evJun26 * mult)}`);
if (Math.abs(VP[0].adj.base + VP[1].adj.base - evJun27 * mult) > 1) console.warn('SBILIFE: parts do not sum to Jun-27E EV x multiple');
if (tpAt() !== V.tp) console.warn(`SBILIFE: ctx target ${tpAt()} differs from engine ${V.tp}`);

// VNB path (cross-check: what the target implies for future new business).
const K = C.annualKpis, Q1 = C.q1fy27, apeG = 0.14, vM = 0.27, vnb27 = K.at(-1).ape * (1 + apeG) * vM, vnb28 = vnb27 * (1 + apeG);
const impliedVnbX = (V.tp * sh - evMar27) / vnb28, plVnbX = 14.6;
const up = v => (v / price - 1) * 100;
const sens = (name, o, why) => { const v = tpAt(o); return { name, t: v, up: up(v), rating: ratingFor(up(v)), why }; };
const beMult = price * 0.95 * sh / evJun27, beBuyMult = price * 1.15 * sh / evJun27;
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const ST = D.street, stTg = ST.brokers.map(b => b.target), streetVal = tpAt({ m: 2.0, ev: evMar28 });
const peNow = price / F.eps[0], peSep28 = price / ((F.eps[1] + F.eps[2]) / 2);
const mcap = price * C.shares.crore, pevNow = price / (evJun26 / C.shares.crore);
module.exports = { fs, path, RD, C, D, SG, M, F, V, AS, SC, A, ASOF, ASOF_TXT, n0, n1, n2, SA, SQ, price, sh, med, r05, chg, qlab, NM, H, PS, ALL, ser, ownMed, ownNow, peerMed, peerMove, factor, rawMult, mult,
  POST, ownPost, factorPost, multPost, WD, factorWide, multWide, multNoF, EVS, evJun26, G, evAt, evJun27, evSep27, evMar28, evMar27, tpAt, P, VP, K, Q1, apeG, vM, vnb27, vnb28, impliedVnbX, plVnbX,
  up, sens, beMult, beBuyMult, rating, buyBelow, sellAbove, ruleText, ratingFor, ST, stTg, streetVal, peNow, peSep28, mcap, pevNow };
if (require.main === module) {
  H.forEach(r => console.log(r.date, ALL.map(k => n2(r[k].pev)).join(' / ')));
  console.log('ownMed', n2(ownMed), 'now', n2(ownNow), 'moves', ALL.map(k => `${k} ${n1(peerMove[k] * 100)}`).join(', '), 'factor', n1(factor * 100), 'raw', rawMult.toFixed(3), 'mult', mult);
  console.log('post', POST.length, n2(ownPost), n1(factorPost * 100), multPost, tpAt({ m: multPost }), 'wide', n1(factorWide * 100), multWide, tpAt({ m: multWide }), 'noF', multNoF, tpAt({ m: multNoF }));
  console.log('EV Jun27', n0(evJun27), 'Sep27', n0(evSep27), tpAt({ ev: evSep27 }), 'Mar28', n0(evMar28), tpAt({ ev: evMar28 }), 'street', streetVal, 'tp', tpAt(), V.tp, n1(V.upside), rating, 'bull', SC.bull.tp, 'bear', SC.bear.tp);
  console.log('vnb27', n0(vnb27), 'vnb28', n0(vnb28), 'impliedX', n1(impliedVnbX), 'beMult', n2(beMult), n2(beBuyMult), 'pe', n1(peNow), n1(peSep28), 'pevNow', n2(pevNow), 'street median', ST.median);
}

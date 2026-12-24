// HDFC Life initiation: shared context for the report parts. As of 30-Sep-2026 (Q1FY27 basis).
// ============================================================================================================================
// LIFE-SET NOTE (written first by HDFCLIFE, 21-Dec-2026; SBILIFE and ICICILIFE read it and match it)
// Members: HDFCLIFE, SBILIFE, ICICIPRULI (ICICI Prudential Life; Screener now shows it as ICICILIFE, NSE/BSE closes to
//   30-Sep-2026 carry ICICIPRULI). Each report excludes itself, so each has TWO peers. Out of the base, sensitivity rows only:
//   LICI (listed 17-May-2022: no five-year history; state-owned, P/EV 0.6-0.9x, a different business; 1:1 bonus between Mar-26
//   and Jun-26 by its prices, record date not verified), MFSL (a holding company whose price carries a holdco discount and the
//   Axis-merger re-rating, so its P/attributable EV is not a clean insurer multiple). The thin-peer rule would widen a two-name
//   set; GAM Research's batch guide (21-Dec) names LICI sensitivity-only and MFSL a holdco, so we follow the guide and show the
//   widened set (two peers + LICI since listing + MFSL) as a flagged sensitivity row. Reviewer: please confirm.
// Street method: P/EV on embedded value (Indian EV, IEV) one to two years forward, or appraisal value (EV + VNB x multiple).
// House rule (PLAYBOOK section 4 applied to EV, as the life-set guide says): base multiple = own median P/EV since Apr-2021 x
//   the two peers' median P/EV move (each peer at 30-Sep-2026 vs its own median over the same points), rounded to 0.05x.
// P/EV history method (identical for all three, reused from MFSL: tools/authoring/MFSL.ctx.js, data/raw/MFSL/research/deep.json
//   peers.ev / sharesByMarch / holdcoHistory, read only):
//   - Points: the 21 quarter-ends Jun-2021..Jun-2026 plus 30-Sep-2026 = 22 points (BSE bhavcopy closes; 30-Sep = NSE close).
//   - EV at each point = the latest EV for a period ending BEFORE that date ("latest-earlier"; HDFCLIFE and SBILIFE (from Jun-24)
//     disclose quarterly, ICICIPRULI and SBILIFE before Jun-24 only at Mar/Sep). No interpolation. At 30-Sep-2026 that is the
//     Jun-2026 EV (Mar-2026 for ICICIPRULI, which gives no Jun EV).
//   - Shares = equity capital / Rs10 at each March (Screener), HDFCLIFE 211.3 cr from the Jan-2022 Exide Life share issue and
//     217.25 cr from the 16-Jun-2026 preferential issue (Rs1,000 cr added to the Mar-26 EV for the Jun-26 point); HDFCLIFE Mar-22
//     EV taken including Exide Life (Rs32,958 cr) and Dec-21 EV + Rs2,910 cr from Jan-2022 (MFSL's pEv rule). SBILIFE/ICICIPRULI
//     exactly as MFSL (deep.json peers.ev / sharesByMarch, copied into data/raw/HDFCLIFE/research/deep.json).
//   - Results (own median / 30-Sep-2026 / move), 22 points: HDFCLIFE 3.136x / 1.719x / -45.18% (MFSL, without the Jun-2026
//     share-issue correction: 1.708x, -45.55%); SBILIFE 2.750x / 1.995x / -27.47%; ICICIPRULI 2.056x / 1.214x / -40.96%.
//     MFSL's -41.0% (median of all three) checks out (-40.96%).
//   - Factor excluding self (use these): HDFCLIFE -34.21%; SBILIFE -43.07%; ICICIPRULI -36.33%. Exported below as lifeSet.
//   - HDFCLIFE: 3.136x x (1 - 34.21%) = 2.063x -> 2.05x. Widened sensitivity (two peers + LICI since listing + MFSL P/aEV): see ctx.
// Target EV: each point's EV is the EV already disclosed (one quarter stale), so the 12-month target applies the multiple to the EV
//   the market will know at 30-Sep-2027 = Jun-2027E EV (MFSL precedent; the guide's "Sep-27E" basis, lagged one quarter to match
//   the history). Sep-27E and Mar-28E EV are sensitivity rows. EV roll-forward = Jun-26 EV x (1 + growth from op RoEV less dividends).
// Cross-checks (not weighted): street form (1.9x Mar-28E EV), post-break window; P/E not meaningful; no DCF of the insurer.
// Regime break (1-Dec rule): HDFC Life's P/EV fell from 4.6-5.3x (2021) to 2.8-3.5x (2022-25) and 1.7x now; the peers fell too,
//   which the sector factor carries. Post-break own windows (since the Apr-2023 tax change; since Dec-2024) are flagged
//   sensitivity rows with the peers' move over the same windows.
// ============================================================================================================================
const fs = require('fs');
const path = require('path');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'HDFCLIFE', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const MP = path.join(ROOT, 'data', 'models', 'HDFCLIFE.json'), M = fs.existsSync(MP) ? JSON.parse(fs.readFileSync(MP, 'utf8')) : null;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN').replace('-', '−'), n1 = v => (Math.round(v * 10) / 10).toFixed(1), n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const med = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const r05 = v => Math.round(v * 20) / 20;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], qlab = d => `${MON[+d.slice(5, 7) - 1]}-${d.slice(2, 4)}`;

// ---- P/EV history (life set) ----
const P = D.peers, PR = P.prices, rows = [...PR.rows, PR.asOf], col = k => PR.columns.indexOf(k);
const known = (arr, d) => arr.filter(([x]) => x < d).at(-1);
const hEv = C.ev.map(r => [r.date, r.ev]), hSh = d => P.hdfclifeShares.filter(([x]) => x <= d).at(-1)[1];
const evH = d => { let [ed, v] = known(hEv, d); if (ed === '2021-12-31' && d >= '2022-01-01') v += 32958 - 30048; if (ed === '2022-03-31') v = 32958; if (ed < C.prefIssue.date && d >= C.prefIssue.date) v += C.prefIssue.amountCr; return [ed, v]; };
const pShares = (k, d) => (P.sharesByMarch[k].filter(([x]) => x <= d).at(-1) || P.sharesByMarch[k][0])[1];
const evP = (k, d) => known(P.ev[k].ev.map(r => [r.date, r.ev]), d);
const pev = { HDFCLIFE: (px, d) => px * hSh(d) / evH(d)[1], SBILIFE: (px, d) => px * pShares('SBILIFE', d) / evP('SBILIFE', d)[1], ICICIPRULI: (px, d) => px * pShares('ICICIPRULI', d) / evP('ICICIPRULI', d)[1] };
const LIFE = ['HDFCLIFE', 'SBILIFE', 'ICICIPRULI'], PEERS = P.set;
const series = Object.fromEntries(LIFE.map(k => [k, rows.map(r => ({ d: r[0], px: r[col(k)], v: pev[k](r[col(k)], r[0]) }))]));
const stats = (k, from = '2021-04-01') => { const s = series[k].filter(p => p.d >= from), m = med(s.map(p => p.v)), now = s.at(-1).v; return { med: m, now, move: now / m - 1, n: s.length }; };
const lifeSet = Object.fromEntries(LIFE.map(k => [k, { ...stats(k), factorExSelf: med(LIFE.filter(x => x !== k).map(x => stats(x).move)) }]));
const own = stats('HDFCLIFE'), sectorMove = lifeSet.HDFCLIFE.factorExSelf, multRaw = own.med * (1 + sectorMove), mult = r05(multRaw);
const winMult = from => { const o = stats('HDFCLIFE', from), f = med(PEERS.map(k => stats(k, from).move)); return { from, own: o, factor: f, raw: o.med * (1 + f), mult: r05(o.med * (1 + f)) }; };
const wTax = winMult('2023-06-01'), wDec24 = winMult('2024-12-01');
// LICI (since listing, from Jun-2022) and MFSL (P/attributable EV, from MFSL's published ctx history) for the widened sensitivity.
const LE = P.ev.LICI.ev.map(r => [r.date, r.ev]), LS = P.liciShares;
const lici = rows.filter(r => r[0] >= '2022-06-01' && r[col('LICI')]).map(r => r[col('LICI')] * (r[0] >= LS.switch ? LS.post : LS.pre) / known(LE, r[0])[1]);
const liciMove = lici.at(-1) / med(lici) - 1;
const MFSL_MOVE = -0.0909; // MFSL own P/attributable EV now vs its 22-point median (tools/authoring/MFSL.ctx.js output: ownPev 2.14x, now 1.95x)
const wideFactor = med([...PEERS.map(k => stats(k).move), liciMove, MFSL_MOVE]), wideMult = r05(own.med * (1 + wideFactor));

// ---- EV roll-forward and target ----
const G = (M ? M.forecast.assumptions.evGrowth : rd('assumptions.json').evGrowth) / 100, evJun26 = hEv.at(-1)[1];
const evAt = yrs => evJun26 * Math.pow(1 + G, yrs), evJun27 = evAt(1), evSep27 = evAt(1.25), evMar28 = evAt(1.75);
const sh =M ? M.forecast.F.shares : 217.2475;
const price = M ? M.price.last : PR.asOf[col('HDFCLIFE')];
const tpAt = ({ m = mult, ev = evJun27 } = {}) => Math.round(m * ev / sh / 10) * 10;
const bull = { m: r05(own.med * (1 + sectorMove / 2)), g: 0.16 }, bear = { m: r05(lifeSet.HDFCLIFE.now), g: 0.11 };
const partVal = { base: Math.round(mult * evJun27 * 10) / 10, bull: Math.round(bull.m * evJun26 * (1 + bull.g) * 10) / 10, bear: Math.round(bear.m * evJun26 * (1 + bear.g) * 10) / 10 };
const up = v => (v / price - 1) * 100, chg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const sens = (name, o, why) => { const v = tpAt(o); return { name, t: v, up: up(v), rating: ratingFor(up(v)), why }; };
const evPs = evJun26 / sh, pevNow = price / evPs;
const beMult = price * 1.15 * sh / evJun27, beHold = price * 0.95 * sh / evJun27;
const ST = D.street, stTg = ST.brokers.map(b => b.target);
const streetVal = Math.round(1.9 * evMar28 / sh / 10) * 10;
let V = null, SC = null, F = null, AS = null, A = null, rating = null, buyBelow = null, sellAbove = null;
if (M) {
  ({ dcf: V, scenarios: SC, F, assumptions: AS } = M.forecast); A = M.annual;
  rating = ratingFor(V.upside); buyBelow = Math.round(buyAt(V.tp) / 10) * 10; sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
  const VP = AS.valuation.parts[0].adj; for (const k of ['base', 'bull', 'bear']) if (Math.abs(VP[k] - partVal[k]) > 1) console.warn(`HDFCLIFE: part ${k} ${VP[k]} differs from derived ${partVal[k]}`);
  if (V.tp !== tpAt()) console.warn(`HDFCLIFE: engine tp ${V.tp} differs from ctx ${tpAt()}`);
}
module.exports = { fs, path, RD, C, D, SG, M, V, SC, F, AS, A, ASOF, ASOF_TXT, n0, n1, n2, med, r05, qlab, series, stats, lifeSet, own, sectorMove, multRaw, mult, wTax, wDec24, lici, liciMove, MFSL_MOVE, wideFactor, wideMult,
  G, evJun26, evJun27, evSep27, evMar28, evAt, sh, price, tpAt, bull, bear, partVal, up, chg, sens, evPs, pevNow, beMult, beHold, ST, stTg, streetVal, rating, buyBelow, sellAbove, ruleText, ratingFor, PEERS, LIFE };
if (require.main === module) {
  for (const k of LIFE) { const s = lifeSet[k]; console.log(k, 'n', s.n, 'med', n2(s.med), 'now', s.now.toFixed(3), 'move', n2(s.move * 100), 'factorExSelf', n2(s.factorExSelf * 100)); }
  console.log('mult', multRaw.toFixed(4), '->', mult, 'wTax', n2(wTax.own.med), n2(wTax.factor * 100), wTax.mult, 'wDec24', n2(wDec24.own.med), n2(wDec24.factor * 100), wDec24.mult);
  console.log('lici move', n2(liciMove * 100), 'wide', n2(wideFactor * 100), wideMult, 'evJun27', n0(evJun27), 'parts', partVal, 'tp', tpAt(), 'bull', tpAt({ m: bull.m, ev: evJun26 * (1 + bull.g) }), 'bear', tpAt({ m: bear.m, ev: evJun26 * (1 + bear.g) }), 'street', streetVal, 'pevNow', n2(pevNow));
}

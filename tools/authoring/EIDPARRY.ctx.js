// EIDPARRY: shared context for the report parts (as of 30-Sep-2026, Q1FY27 basis). Reads the built model
// (data/models/EIDPARRY.json), the research files and the derivations in EIDPARRY.build/val/hold/mult.js, and computes
// the sensitivities and the DCF cross-check (sugar, consumer products and nutraceuticals outside Coromandel + the stake).
const fs = require('fs');
const path = require('path');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'EIDPARRY', 'research');
const rj = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'EIDPARRY.json'), 'utf8'));
const AS = rj('assumptions.json'), SG = rj('segments.json'), CO = rj('company.json'), D = rj('deep.json');
const Bd = require('./EIDPARRY.build'), V = require('./EIDPARRY.val'), MU = require('./EIDPARRY.mult');
const F = M.forecast.F, DV = M.forecast.dcf, SC = M.forecast.scenarios, A = M.annual;
const SO = DV.sotp || DV, P = SO.parts, VP = AS.valuation.parts;
const n0 = v => Math.round(v).toLocaleString('en-IN'), n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : ''}${n1(v)}%`;
const price = M.price.last, sh = F.shares, mcap = price * sh, ASOF_TXT = '30-Sep-2026';
const ps = v => v / sh, r10 = v => Math.round(v / 10) * 10;
const SA = SG.annual, A26 = SA.find(a => a.fy === 'FY26'), A25 = SA.find(a => a.fy === 'FY25');
const H = V.H, DISC = V.DISC, MULT = V.MULT;
const part = re => P[VP.findIndex(p => re.test(p.name))];
const pStake = part(/^Coromandel/), pSugar = part(/^Sugar/), pCpd = part(/^Consumer/), pNutra = part(/^Nutra/), pInv = part(/Potash/), pNd = part(/net debt/), pPs = part(/commitment/), pDisc = part(/discount/);
const ltvBase = P.filter(p => p !== pDisc).reduce((s, p) => s + p.value, 0);
const e28 = AS._derived.e28, e27 = (F.seg.sugar.adjEbitda[0] + F.seg.sugar.adjEbitda[1]) / 2;
const tp = DV.tp, upside = DV.upside, rating = ratingFor(upside);
const buyBelow = r10(buyAt(tp)), sellAbove = r10(sellAt(tp));
// Sensitivities: base parts with one thing changed; target = (look-through value) x (1 - discount) / shares, rounded to Rs10.
const tpOf = (ltv, d) => r10(ltv * (1 - d / 100) / sh);
const sens = (label, ltv, d, note) => { const t = tpOf(ltv, d); return { label, ltv, d, tp: t, up: (t / price - 1) * 100, rating: ratingFor((t / price - 1) * 100), note }; };
const stakeAt = px => MU.CIL_SH * px;
const SENS = [
  sens('Base case', ltvBase, DISC.base, `${MULT.base}x sugar, ${DISC.base}% discount, Coromandel at ₹1,758.20`),
  sens('Coromandel at our own target (₹1,310)', ltvBase - pStake.value + stakeAt(1310), DISC.base, 'GAM Coromandel report: SELL, ₹1,310 (30-Sep-2026)'),
  sens(`Discount at the 30-Sep-2026 level (${n1(H.now.disc)}%)`, ltvBase, +H.now.disc.toFixed(1), 'No narrowing'),
  sens(`Post-break window: median since Mar-2025 (${n1(H.postMed)}%)`, ltvBase, +H.postMed.toFixed(1), `${H.postN} quarter-ends since the refinery impairments began`),
  sens(`Three-name sugar set without Balrampur (${V.MULT3.base}x)`, ltvBase - pSugar.value + V.MULT3.base * e28, DISC.base, `factor ${pc(V.fEv3 * 100)}, peer median ${n1(V.anchor3.med)}x`),
  sens('Sugar multiple on Sep-27E EBITDA (trailing-consistent)', ltvBase - pSugar.value + MULT.base * e27, DISC.base, `₹${n0(e27)} cr vs ₹${n0(e28)} cr Sep-28E: the peers' history is on trailing EBITDA`),
  sens('Coromandel at ₹1,310 and discount at the 30-Sep level', ltvBase - pStake.value + stakeAt(1310), +H.now.disc.toFixed(1), 'Both downside cases together'),
];
const per10 = stakeAt(1758.2) * 0.1 * (1 - DISC.base / 100) / sh; // Rs per EID share for every 10% move in Coromandel
// DCF cross-check: FCFF of everything outside Coromandel (sugar + consumer products + residual incl. corporate costs),
// valued on 30-Sep-2026 (half of FY27E left), WACC 11.3% and 5% terminal growth (same as our Balrampur DCF), terminal
// capex Rs150 cr (~depreciation), tax 25% on terminal EBIT; then + stake at market + investments - net debt - commitment.
const WACC = 11.3, G = 5;
const ncE = [0, 1, 2].map(i => F.seg.sugar.adjEbitda[i] + F.seg.cpd.adjEbitda[i] + F.seg.oth.adjEbitda[i]);
const fcf = ncE.map((e, i) => e - Bd.NONCIL.capex[i]);
const disc_ = t => Math.pow(1 + WACC / 100, t);
const pvExp = fcf[0] / 2 / disc_(0.25) + fcf[1] / disc_(1) + fcf[2] / disc_(2);
const e30 = ncE[2] * (1 + G / 100), dep30 = 180, fcf30 = e30 - 0.25 * Math.max(0, e30 - dep30) - 150;
const tv = fcf30 / (WACC / 100 - G / 100), pvTv = tv / disc_(2);
const dcfEv = pvExp + pvTv;
const dcfLtv = pStake.value + dcfEv + pInv.value + pNd.value + pPs.value;
const DCF = { ncE, fcf, pvExp, e30, fcf30, tv, pvTv, ev: dcfEv, ltv: dcfLtv, tp: tpOf(dcfLtv, DISC.base), tpNoDisc: r10(dcfLtv / sh), wacc: WACC, g: G };
const peM = DV.blend.methods.find(m => m.key === 'pe');
const eps28 = (F.eps[1] + F.eps[2]) / 2;
const divs = Bd.cilDividends();
module.exports = { fs, path, ROOT, RD, M, AS, SG, CO, D, Bd, V, MU, F, DV, SC, A, SO, P, VP, n0, n1, pc, price, sh, mcap, ASOF_TXT, ps, r10, SA, A26, A25, H, DISC, MULT,
  pStake, pSugar, pCpd, pNutra, pInv, pNd, pPs, pDisc, ltvBase, e28, e27, tp, upside, rating, buyBelow, sellAbove, ruleText, ratingFor, tpOf, SENS, stakeAt, per10, DCF, peM, eps28, divs };
if (require.main === module) {
  console.log('tp', tp, n1(upside), rating, 'buyBelow', buyBelow, 'sellAbove', sellAbove, 'ltv', n0(ltvBase), 'bull', SC.bull.tp, 'bear', SC.bear.tp);
  for (const s of SENS) console.log(s.label.padEnd(58), n0(s.ltv), s.d, s.tp, pc(s.up), s.rating);
  console.log('DCF', JSON.stringify({ ncE: DCF.ncE.map(Math.round), fcf: DCF.fcf.map(Math.round), pvExp: Math.round(DCF.pvExp), fcf30: Math.round(DCF.fcf30), pvTv: Math.round(DCF.pvTv), ev: Math.round(DCF.ev), ltv: Math.round(DCF.ltv), tp: DCF.tp, tpNoDisc: DCF.tpNoDisc }));
  console.log('PE', peM.value, 'eps28', n1(eps28), 'per10', n1(per10), 'divs', divs.map(d => Math.round(d.cr)).join('/'));
}

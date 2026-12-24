// HDFC Bank: core-bank forward P/B and P/E history (share-issue-neutral for the HDFC Ltd merger) and the SOTP that turns
// the house multiple into the engine's P/B multiple. Read by HDFCBANK.ctx.js; run it to print the derivation.
// Core value per share at date d = price − 80% × subsidiaries per share (listed stakes at that week's close; unlisted
// ERGO, HSL and HDB before its 2-Jul-2025 listing at today's value scaled by the bank's trailing book per share).
// Forward book = book of the next-but-one March (fyOf), × the merger factor k for pre-merger books (FY21-FY23).
const fs = require('fs');
const path = require('path');
const LS = require('./HDFCBANK.largeset');
const ROOT = path.join(__dirname, '..', '..');
const rj = p => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const ASOF = '2026-09-30', FROM = '2021-04-01', POST = '2023-07-01', DISC = 20;
const S = rj('data/raw/HDFCBANK/screener.json');
const C = rj('data/raw/HDFCBANK/research/company.json'), D = rj('data/raw/HDFCBANK/research/deep.json');
const M = rj('data/models/HDFCBANK.json'), fin = M.fin;
const closes = rj(`data/market/closes/${ASOF}.json`).closes;
const SH = 1540.13; // crore shares at 30-Jun-2026 (q1res)
const sub = n => C.subsidiaries.rows.find(r => r.name === n);
const perBank = r => (r.sharesMn * r.stake / 100) / (SH * 10); // subsidiary shares per HDFC Bank share
const k = LS.bank('HDFCBANK').k;
const med = LS.med;
// Street median per-share values of the unlisted parts (before the discount), deep.json subsByBroker
const stMed = n => med(Object.values(D.street.subsByBroker[n]));
const ERGO = stMed('HDFC ERGO'), HSL = stMed('HDFC Securities');
// Our values per HDFC Bank share (before the discount): GAM Research targets for the listed subsidiaries
const TARGETS = { HDFCLIFE: 710, HDFCAMC: 3440, HDBFS: 680 };
const LISTED = [['HDFCLIFE', 'HDFC Life Insurance'], ['HDFCAMC', 'HDFC AMC'], ['HDBFS', 'HDB Financial Services']];
const ratio = Object.fromEntries(LISTED.map(([s, n]) => [s, perBank(sub(n))]));
const subsOurs = { HDFCLIFE: ratio.HDFCLIFE * TARGETS.HDFCLIFE, HDFCAMC: ratio.HDFCAMC * TARGETS.HDFCAMC, HDBFS: ratio.HDBFS * TARGETS.HDBFS, ERGO, HSL };
const subsOursGross = Object.values(subsOurs).reduce((a, b) => a + b, 0), subsOursNet = subsOursGross * (1 - DISC / 100);
const subsMkt = { HDFCLIFE: ratio.HDFCLIFE * closes.HDFCLIFE, HDFCAMC: ratio.HDFCAMC * closes.HDFCAMC, HDBFS: ratio.HDBFS * closes.HDBFS, ERGO, HSL };
const subsMktNet = Object.values(subsMkt).reduce((a, b) => a + b, 0) * (1 - DISC / 100);
// Price series of the listed subsidiaries (latest close on or before d)
const pxOf = sym => { const p = rj(`data/raw/${sym}/screener.json`).charts.price.Price; return d => { let v = null; for (const [x, y] of p) { if (x <= d) v = y; else break; } return v; }; };
const PX = { HDFCLIFE: pxOf('HDFCLIFE'), HDFCAMC: pxOf('HDFCAMC'), HDBFS: pxOf('HDBFS') };
const HDB_LIST = '2025-07-02';
const own = LS.bank('HDFCBANK'), bookNow = own.bookNow;
const trailBook = d => { let b = null; for (const [x, v] of own.steps) { if (x <= d) b = v; else break; } return b; };
function subsAt(d) {
  const scale = trailBook(d) / bookNow;
  let v = ratio.HDFCLIFE * PX.HDFCLIFE(d) + ratio.HDFCAMC * PX.HDFCAMC(d) + (ERGO + HSL) * scale;
  v += d >= HDB_LIST ? ratio.HDBFS * PX.HDBFS(d) : ratio.HDBFS * closes.HDBFS * scale;
  return v * (1 - DISC / 100);
}
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const lab = fy => `FY${String(fy).slice(2)}${fy >= 2027 ? 'E' : ''}`;
const fi = l => fin.labels.indexOf(l);
const bvOf = (fy, raw) => fin.bvps[fi(lab(fy))] * (!raw && fy <= 2023 ? k : 1), epsOf = fy => fin.eps[fi(lab(fy))];
const px = S.charts.price.Price.filter(([d, v]) => d >= '2019-04-01' && d <= ASOF && v > 0);
const series = (f) => px.map(([d, p]) => { const v = f(d, p); return v != null && isFinite(v) && v > 0 ? [d, v] : null; }).filter(Boolean);
const corePb = series((d, p) => (p - subsAt(d)) / bvOf(fyOf(d)));
const corePbRaw = series((d, p) => (p - subsAt(d)) / bvOf(fyOf(d), true));
const asTradedPb = series((d, p) => p / bvOf(fyOf(d)));
const corePe = series((d, p) => (p - subsAt(d)) / epsOf(fyOf(d)));
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: med(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const PB21 = stat(corePb, FROM), PB21raw = stat(corePbRaw, FROM), PBpost = stat(corePb, POST), PB5 = stat(corePb, LS.FROM5), PBtraded = stat(asTradedPb, FROM), PE21 = stat(corePe, FROM);
const SET = LS.setMove('HDFCBANK'), SET5 = LS.setMove('HDFCBANK', { five: true });
const r05 = v => Math.round(v * 20) / 20, r5 = v => Math.round(v * 2) / 2;
const coreBase = r05(PB21.med * (1 + SET.move / 100));
const coreBull = r05(PB21.med);                               // de-rating unwinds to the own median
const coreBear = r05(PBpost.p25 * (1 + SET.move / 100));       // post-merger window's lower quartile with the set's de-rating
const peBase = r5(PE21.med * (1 + SET.move / 100)), peBull = r5(PE21.med), peBear = r5(stat(corePe, POST).p25 * (1 + SET.move / 100));
// Engine multiple = (core multiple × Sep-28E book + subsidiaries per share after the discount) ÷ Sep-28E book
const r4 = v => Math.round(v * 10000) / 10000;
const sotpMult = (core, book, subs = subsOursNet) => r4(core + subs / book);
const sotpMultPe = (core, eps, subs = subsOursNet) => r4(core + subs / eps);
const coreNow = (closes.HDFCBANK - subsMktNet);
module.exports = { ASOF, FROM, POST, DISC, k, ratio, subsOurs, subsOursGross, subsOursNet, subsMkt, subsMktNet, ERGO, HSL, TARGETS, corePb, corePbRaw, asTradedPb, corePe,
  PB21, PB21raw, PBpost, PB5, PBtraded, PE21, SET, SET5, coreBase, coreBull, coreBear, peBase, peBull, peBear, sotpMult, sotpMultPe, coreNow, stat, bvOf, epsOf, fyOf };

if (require.main === module) {
  const F = M.forecast.F, B = M.forecast.dcf.blend.methods.find(m => m.key === 'pb'), E = M.forecast.dcf.blend.methods.find(m => m.key === 'pe');
  const SC = M.forecast.scenarios || {}; const sm = (c, key) => SC[c]?.blend?.methods.find(m => m.key === key)?.metric;
  console.log({ k, ratio, subsOurs, subsOursGross, subsOursNet, subsMktNet, coreNow, PB21, PB21raw, PBpost, PB5, PBtraded, PE21, set: SET.move, set5: SET5.move, coreBase, coreBull, coreBear, peBase, peBull, peBear });
  console.log('book Sep-28E', B.metric, 'eps', E.metric, '| pb mult base', sotpMult(coreBase, B.metric), 'bull', sm('bull', 'pb') && sotpMult(coreBull, sm('bull', 'pb')), 'bear', sm('bear', 'pb') && sotpMult(coreBear, sm('bear', 'pb'), subsMktNet));
  console.log('pe mult base', sotpMultPe(peBase, E.metric), 'bull', sm('bull', 'pe') && sotpMultPe(peBull, sm('bull', 'pe')), 'bear', sm('bear', 'pe') && sotpMultPe(peBear, sm('bear', 'pe'), subsMktNet));
  console.log('value base', coreBase * B.metric + subsOursNet, 'core now P/B fwd', coreNow / F.bvps[1]);
}

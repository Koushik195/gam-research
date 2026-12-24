// Bank of Maharashtra initiation: shared context for Part B (research.js, part2-6). Loads the research JSONs and the
// built model, and computes the valuation inputs once: forward P/B / P/E history (share-issue-neutral for the three QIPs),
// the PSU-bank set's move (SBIN.psuset.js, note at the top of SBIN.ctx.js; matched, read only), the multiple derivation,
// the post-break sensitivity / value we would underwrite, and the street table. As of 30-Sep-2026.
// Set note followed as written: all thirteen PSU banks, MAHABANK excludes itself, distortion screen from SBIN.psuset.js.
// Differences from SBIN: (1) no subsidiaries of weight, so P/B of the whole bank (no SOTP); (2) three QIPs inside the
// window (Jul-2021 ₹404 cr, Jun-2023 ₹1,000 cr, Oct-2024 ₹3,500 cr) → share-issue-neutral own median (17-Dec rule);
// (3) MAHABANK had no loss year FY21-FY26 (last loss FY19), so the turnaround rule does not apply; but its ROE moved
// from 5% (FY21) to 17-23% (FY23-26): the since-Apr-2023 window (1-Apr after FY23, the first year of normal returns)
// paired with the set's same-window move is shown as the flagged post-break row and the value we would underwrite.
const fs = require('fs');
const path = require('path');
const { forwardMedian, forwardMedianPb } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const PS = require('./SBIN.psuset');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MAHABANK', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MAHABANK.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'MAHABANK', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', POST = '2023-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26
const Q1 = C.q1fy27, G27 = C.fy27Guidance, EQ = C.equity, K = C.quarterlyKpis, AK = C.annualKpis;

const price = M.price.last, shares26 = F.shares, mcap = price * shares26;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.bvps[b], eps26 = A.eps[b];
const ctiCo = i => fin.opex[i] / (fin.nii[i] + fin.otherIncome[i]) * 100; // company-style cost-to-income
const ppopCo = i => fin.nii[i] + fin.otherIncome[i] - fin.opex[i];

// Forward P/B / P/E on every weekly close: price ÷ book (EPS) of the next-but-one March (realised to FY26, ours after).
// Share-issue-neutral (17-Dec rule, GODREJPROP/RBLBANK method): before each QIP opened, add its proceeds per (forward-
// year) share to price, and to book while that March book does not yet contain the issue.
const ISSUES = [['2021-07-13', 404], ['2023-06-01', 1000], ['2024-09-30', 3500]];
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const lab = fy => `FY${String(fy).slice(2)}${fy >= 2027 ? 'E' : ''}`;
const bvOf = fy => fin.bvps[fi(lab(fy))], epsOf = fy => fin.eps[fi(lab(fy))], shOf = fy => fin.sharesOut[fi(lab(fy))];
const px = S.charts.price.Price.filter(([d, v]) => d >= '2016-04-01' && d <= ASOF && v > 0);
const fwdPbRaw = px.map(([d, p]) => { const bv = bvOf(fyOf(d)); return bv > 0 ? [d, p / bv] : null; }).filter(Boolean);
const fwdPb = px.map(([d, p]) => { const fy = fyOf(d), bv = bvOf(fy), sh = shOf(fy); if (!(bv > 0)) return null; let P = p, B = bv;
  for (const [id, amt] of ISSUES) if (d < id) { P += amt / sh; if (`${fy}-03-31` < id) B += amt / sh; } return [d, P / B]; }).filter(Boolean);
const fwdPe = px.map(([d, p]) => { const e = epsOf(fyOf(d)); return e > 0 ? [d, p / e] : null; }).filter(Boolean);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: PS.med(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const PB21 = stat(fwdPb, PS.FROM), PB21raw = stat(fwdPbRaw, PS.FROM), PB5 = stat(fwdPb, PS.FROM5), PBPOST = stat(fwdPb, POST), PE21 = stat(fwdPe, PS.FROM), PEPOST = stat(fwdPe, POST);
const fmPb = forwardMedianPb('MAHABANK', M), fmPe = forwardMedian('MAHABANK', M);
const fwdPbNow = price / F.bvps[1], fwdPeNow = price / F.eps[1], trailPbNow = price / bvps26, pe27 = price / F.eps[0];

// The PSU set (SBIN.ctx.js note): P/B move excluding MAHABANK, and sensitivities
const SET = PS.setMove('MAHABANK'), SET5 = PS.setMove('MAHABANK', { five: true }), SETPOST = PS.setMove('MAHABANK', { from: POST });
const LARGE = PS.setMove('MAHABANK', { syms: PS.LARGE }), ALLPSU = PS.setMove('MAHABANK', { syms: PS.MEMBERS });
const own = PS.bank('MAHABANK');
const shortName = s => ({ SBIN: 'SBI', BANKBARODA: 'Bank of Baroda', PNB: 'Punjab National', CANBK: 'Canara Bank', UNIONBANK: 'Union Bank', INDIANB: 'Indian Bank', BANKINDIA: 'Bank of India', CENTRALBK: 'Central Bank', IOB: 'Indian Overseas', UCOBANK: 'UCO Bank', MAHABANK: 'Bank of Maharashtra', IDBI: 'IDBI Bank', 'J&KBANK': 'J&K Bank', HDFCBANK: 'HDFC Bank', ICICIBANK: 'ICICI Bank', AXISBANK: 'Axis Bank', KOTAKBANK: 'Kotak Mahindra' }[s] || s);
// Peer P/E move (Screener trailing P/E, rescaled to the 30-Sep close, vs own median since Apr-2021) for the P/E cross-check
function peMove(sym) { const P = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')); const s = (P.charts.pe?.['Price to Earning'] || []).filter(([d, v]) => d >= PS.FROM && d <= ASOF && v > 0);
  const wk = P.charts.price.Price.filter(([d]) => d <= ASOF).at(-1)[1], k = PS.bank(sym).close / wk; return (s.at(-1)[1] * k / PS.med(s.map(x => x[1])) - 1) * 100; }
const setPe = PS.med(SET.syms.map(peMove));

// Multiple derivation: own share-issue-neutral forward P/B median since Apr-2021 × set move; bull = upper quartile ×
// move; bear = lower quartile × move (the move works both ways). P/E cross-check the same way. Rounded to 0.05x / 0.5x.
const r05 = v => Math.round(v * 20) / 20, rh = v => Math.round(v * 2) / 2;
const pbDerived = r05(PB21.med * (1 + SET.move / 100)), pbBull = r05(PB21.p75 * (1 + SET.move / 100)), pbBear = r05(PB21.p25 * (1 + SET.move / 100));
const peDerived = rh(PE21.med * (1 + setPe / 100)), peBull = rh(PE21.p75 * (1 + setPe / 100)), peBear = rh(PE21.p25 * (1 + setPe / 100));
const chk = (a, x, t) => { if (Math.abs(a - x) > 1e-6) console.warn(`MAHABANK: ${t} should be ${x} (assumptions ${a})`); };
const pbM = AS.valuation.blend.methods.find(m => m.key === 'pb').multiple, peM = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple;
chk(pbM.base, pbDerived, 'P/B base'); chk(pbM.bull, pbBull, 'P/B bull'); chk(pbM.bear, pbBear, 'P/B bear');
chk(peM.base, peDerived, 'P/E base'); chk(peM.bull, peBull, 'P/E bull'); chk(peM.bear, peBear, 'P/E bear');
// Post-break window (since 1-Apr-2023) × the set's same-window move: flagged sensitivity and the value we would underwrite
const pbPost = PBPOST.med * (1 + SETPOST.move / 100), underwrite = pbPost * bvSep28;
const sensRows = [['Rule as written (no share-issue adjustment)', PB21raw.med * (1 + SET.move / 100)], ['Five-year window (since 30-Sep-2021)', PB5.med * (1 + SET5.move / 100)],
  ['Post-break window since Apr-2023 × same-window set move (flagged)', pbPost], ['Large four private banks as the set', PB21.med * (1 + LARGE.move / 100)],
  ['All twelve other PSU banks (no exclusions)', PB21.med * (1 + ALLPSU.move / 100)], ['No sector factor', PB21.med]].map(([k, x]) => [k, x, x * bvSep28]);

const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) * 2) / 2, sellAbove = Math.round(sellAt(V.tp) * 2) / 2;
const ST = D.street.brokers, tps = ST.filter(s => s.tp).map(s => s.tp), tpHi = Math.max(...tps), tpLo = Math.min(...tps), tpMed = PS.med(tps);
// Pending ₹5,000 cr raise (not in the base): book per share and share count if issued at the 30-Sep price
const raise = { cr: EQ.planFy27.amountCr, sh: EQ.planFy27.amountCr / price }; raise.bvAdd = (F.netWorth[1] + raise.cr) / (shares26 + raise.sh) - F.bvps[1]; raise.pctSh = raise.sh / shares26 * 100;
const SRC = 'Bank of Maharashtra annual report FY26, Q4FY24 investor presentation, Q1FY27 results (10-Jul-2026), Screener.in, GAM Research';

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, POST, n0, n1, n2, pc, pc1, SRC, b, Q1, G27, EQ, K, AK, PS,
  price, shares26, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, ctiCo, ppopCo, fwdPb, fwdPbRaw, fwdPe, PB21, PB21raw, PB5, PBPOST, PE21, PEPOST, fmPb, fmPe,
  fwdPbNow, fwdPeNow, trailPbNow, pe27, SET, SET5, SETPOST, LARGE, ALLPSU, own, shortName, setPe, pbDerived, pbBull, pbBear, peDerived, peBull, peBear, pbPost, underwrite, sensRows,
  rating, buyBelow, sellAbove, ST, tps, tpHi, tpLo, tpMed, raise, ISSUES };

if (require.main === module) console.log({ PB21, PB21raw: PB21raw.med, PBPOST: PBPOST.med, PE21: PE21.med, PEPOST: PEPOST.med, fmPb: fmPb.median, fmPe: fmPe.median, set: SET.move, syms: SET.syms.join(','), set5: SET5.move, setPost: SETPOST.move, large: LARGE.move, allpsu: ALLPSU.move, setPe, pbDerived, pbBull, pbBear, peDerived, peBull, peBear, pbPost, underwrite, tp: V.tp, upside: V.upside, rating, fwdPbNow, trailPbNow, tpMed, raise, sens: sensRows.map(r => [r[0], r[1].toFixed(2), Math.round(r[2])]), excluded: PS.EXCLUDED });

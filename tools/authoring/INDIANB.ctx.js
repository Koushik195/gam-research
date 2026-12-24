/* Indian Bank initiation: shared context for Part B (research.js, part2-6). Loads the research JSONs and the built model and
   computes the valuation inputs once. Method (matches the PSU-bank set note at the top of SBIN.ctx.js; read only):
   - Street: P/ABV or P/B of FY28E / Sep-28E book, 1.24-1.5x (deep.json street). Indian Bank has no listed subsidiary, so no
     SOTP (unlike SBIN). House rule: own one-year-forward P/B median since Apr-2021 × the PSU set's P/B move (SBIN.psuset.js,
     setMove('INDIANB'): usable members excluding Indian Bank itself), on Sep-28E consolidated book.
   - Share-issue-neutral own history (17-Dec rule, SBIN/RBLBANK practice): QIPs of Jun-2021 (₹1,650 cr at ₹142.15) and
     Dec-2023 (₹4,000 cr at ₹394) fall inside the window. Before each issue: market value + proceeds; book + proceeds while the
     forward book does not yet contain them (it does from FY22 / FY24 respectively). Both QIPs were priced at or below book, so
     the adjustment is tiny; the unadjusted median is shown as a sensitivity row.
   - Regime break (1-Dec practice): PSU banks re-rated from ~0.35x to ~1.1x forward book between 2021 and 2024. The rule as
     written anchors on the whole window; the post-break window (since Apr-2024) is a flagged sensitivity row, and the value we
     would underwrite (justified P/B / residual income) is stated on the cover (HAVELLS / BANDHANBNK pattern). */
const fs = require('fs');
const path = require('path');
const { forwardMedian, forwardMedianPb } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const PS = require('./SBIN.psuset');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'INDIANB', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'INDIANB.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'INDIANB', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SRC = 'Indian Bank annual reports FY21-FY26, results presentations Q4FY26 and Q1FY27, Screener.in (consolidated), GAM Research';
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26
const Q1 = C.q1fy27, G27 = C.fy27Guidance, K = C.quarterlyKpis, AK = C.annualKpis, CH = C.capitalHistory, MPS = C.mps;

const price = M.price.last, shares26 = F.shares, mcap = price * shares26;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.bvps[b], eps26 = A.eps[b];
const ctiCo = i => fin.opex[i] / (fin.nii[i] + fin.otherIncome[i]) * 100; // company-style cost-to-income
const ppopCo = i => fin.nii[i] + fin.otherIncome[i] - fin.opex[i];

// Forward P/B and P/E on every price point, exact book: price ÷ book of the next-but-one March (our FY27E-FY28E for recent dates)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const lab = fy => `FY${String(fy).slice(2)}${fy >= 2027 ? 'E' : ''}`;
const bvOf = fy => fin.bvps[fi(lab(fy))], epsOf = fy => fin.eps[fi(lab(fy))], shOf = fy => fin.sharesOut[fi(lab(fy))];
const px = S.charts.price.Price.filter(([d, v]) => d >= '2016-04-01' && d <= ASOF && v > 0);
// QIPs inside the window (AR FY22 / AR FY24 give the month only: treated as effective from the 1st of the month)
const ISS = [{ d: '2021-06-01', fy: 2022, cr: 1650, sh: 11.6074569 }, { d: '2023-12-01', fy: 2024, cr: 4000, sh: 10.1522842 }];
const SH_NOW = 134.6964, shAt = d => SH_NOW - ISS.filter(x => d < x.d).reduce((a, x) => a + x.sh, 0);
const fwdPbRaw = px.map(([d, p]) => { const bv = bvOf(fyOf(d)); return bv > 0 ? [d, p / bv] : null; }).filter(Boolean);
const fwdPb = px.map(([d, p]) => { const fy = fyOf(d), bv = bvOf(fy); if (!(bv > 0)) return null;
  let mc = p * shAt(d), bk = bv * shOf(fy);
  for (const x of ISS) if (d < x.d) { mc += x.cr; if (fy < x.fy) bk += x.cr; }
  return [d, mc / bk]; }).filter(Boolean);
const fwdPe = px.map(([d, p]) => { const e = epsOf(fyOf(d)); return e > 0 ? [d, p / e] : null; }).filter(Boolean);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: PS.med(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const PB21 = stat(fwdPb, PS.FROM), PB21raw = stat(fwdPbRaw, PS.FROM), PB5 = stat(fwdPb, PS.FROM5), PB24 = stat(fwdPb, '2024-04-01'), PE21 = stat(fwdPe, PS.FROM);
const PByr = ['2021', '2022', '2023', '2024', '2025', '2026'].map(y => [y, stat(fwdPb, y + '-01-01', y + '-12-31').med]);
const fmPb = forwardMedianPb('INDIANB', M), fmPe = forwardMedian('INDIANB', M);
const fwdPbNow = price / F.bvps[1], fwdPeNow = price / F.eps[1], trailPbNow = price / bvps26, pe27 = price / F.eps[0];

// PSU set (note at the top of SBIN.ctx.js): move excluding Indian Bank; sensitivities
const SET = PS.setMove('INDIANB'), SET5 = PS.setMove('INDIANB', { five: true });
const LARGE = PS.setMove('INDIANB', { syms: PS.LARGE }), ALL = PS.setMove('INDIANB', { syms: PS.MEMBERS });
const own = PS.bank('INDIANB');
const NAMES = { SBIN: 'SBI', BANKBARODA: 'Bank of Baroda', PNB: 'PNB', CANBK: 'Canara Bank', UNIONBANK: 'Union Bank', INDIANB: 'Indian Bank', BANKINDIA: 'Bank of India', CENTRALBK: 'Central Bank', IOB: 'Indian Overseas', UCOBANK: 'UCO Bank', MAHABANK: 'Bank of Maharashtra', IDBI: 'IDBI Bank', 'J&KBANK': 'J&K Bank', HDFCBANK: 'HDFC Bank', ICICIBANK: 'ICICI Bank', AXISBANK: 'Axis Bank', KOTAKBANK: 'Kotak Mahindra' };
const shortName = s => NAMES[s] || s;
// Peer P/E move (Screener trailing P/E vs own median since Apr-2021, same usable set) for the P/E cross-check
function peMove(sym) { const P = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')); const s = (P.charts.pe?.['Price to Earning'] || []).filter(([d, v]) => d >= PS.FROM && d <= ASOF && v > 0);
  if (!s.length) return null; const wk = P.charts.price.Price.filter(([d]) => d <= ASOF).at(-1)[1], k = PS.bank(sym).close / wk; return (s.at(-1)[1] * k / PS.med(s.map(x => x[1])) - 1) * 100; }
const setPe = PS.med(SET.syms.map(peMove).filter(v => v != null));

// Multiple derivation: share-issue-neutral own forward P/B median since Apr-2021 × set move; bull = own upper quartile × move,
// bear = own median without the move (FEDERALBNK pattern). P/E cross-check the same way.
const r05 = v => Math.round(v * 20) / 20;
const pbDerived = r05(PB21.med * (1 + SET.move / 100)), pbBull = r05(PB21.p75 * (1 + SET.move / 100)), pbBear = r05(PB21.med);
const peDerived = Math.round(PE21.med * (1 + setPe / 100) * 2) / 2, peBull = Math.round(PE21.p75 * (1 + setPe / 100) * 2) / 2, peBear = Math.round(PE21.med * 2) / 2;
const chk = (a, x, t) => { if (Math.abs(a - x) > 1e-6) console.warn(`INDIANB: ${t} should be ${x} (assumptions ${a})`); };
const pbM = AS.valuation.blend.methods.find(m => m.key === 'pb').multiple, peM = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple;
chk(pbM.base, pbDerived, 'P/B base'); chk(pbM.bull, pbBull, 'P/B bull'); chk(pbM.bear, pbBear, 'P/B bear');
chk(peM.base, peDerived, 'P/E base'); chk(peM.bull, peBull, 'P/E bull'); chk(peM.bear, peBear, 'P/E bear');
const sensRows = [['Rule as written (no share-issue adjustment)', PB21raw.med * (1 + SET.move / 100)], ['Five-year window (since 30-Sep-2021)', PB5.med * (1 + SET5.move / 100)],
  ['Post-re-rating window (since Apr-2024) × set move (flagged)', PB24.med * (1 + SET.move / 100)], ['All thirteen PSU banks in the move (no exclusions)', PB21.med * (1 + ALL.move / 100)],
  ['Large four private banks as the set', PB21.med * (1 + LARGE.move / 100)], ['No sector factor', PB21.med]].map(([k, x]) => [k, x, x * bvSep28]);

// The value we would underwrite (cover): intrinsic cross-checks, not the history anchor
const underwrite = Math.round((mv('jpb').value + mv('ri').value) / 2 / 10) * 10;
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const ST = D.street.brokers, tps = ST.filter(s => s.tp).map(s => s.tp), tpHi = Math.max(...tps), tpLo = Math.min(...tps), tpMed = PS.med(tps);

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, SRC, b, Q1, G27, K, AK, CH, MPS, PS,
  price, shares26, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, ctiCo, ppopCo, fwdPb, fwdPbRaw, fwdPe, PB21, PB21raw, PB5, PB24, PE21, PByr, fmPb, fmPe,
  fwdPbNow, fwdPeNow, trailPbNow, pe27, SET, SET5, LARGE, ALL, own, shortName, setPe, pbDerived, pbBull, pbBear, peDerived, peBull, peBear, sensRows,
  underwrite, rating, buyBelow, sellAbove, ST, tps, tpHi, tpLo, tpMed };

if (require.main === module) console.log({ PB21, PB21raw, PB5, PB24, PE21, PByr, fmPb: fmPb.median, fmPe: fmPe.median, set: SET.move, setSyms: SET.syms, set5: SET5.move, large: LARGE.move, all: ALL.move, setPe, pbDerived, pbBull, pbBear, peDerived, peBull, peBear, tp: V.tp, upside: V.upside, rating, fwdPbNow, trailPbNow, tpMed, underwrite, jpb: mv('jpb').value, ri: mv('ri').value, sens: sensRows.map(r => [r[0], r[1].toFixed(2), Math.round(r[2])]) });

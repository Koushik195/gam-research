// NSE (National Stock Exchange of India; app symbol 544937, the BSE scrip code: NSE is listed on BSE only) initiation: shared
// context for the Part B files. As of 30-Sep-2026 (Q1FY27). Part 2 (544937.ctx2.js): peers, derived multiples, rating, rows.
//
// CHOICES MADE BEFORE COMPUTING ANY RESULT
// LISTING: BSE, 24-Sep-2026 (IPO Rs1,785, all offer for sale). Five trading closes to 30-Sep-2026 (24, 25, 28, 29, 30 Sep).
// METHOD: consolidated P/E on Sep-28E EPS, the street's method (PL Capital 35x FY29E, Emkay 38x Sep-28E, Asian Markets 40x FY28E;
// Macquarie quotes P/E and EV/EBITDA). EV/EBITDA and DCF are cross-checks.
// MULTIPLE: listed less than three months before the as-of date, so the recently-listed rule (12-month own window) cannot give a
// median. GAM Research's 22-Dec-2026 instruction: value on the relevant peer set's own multiple, the median one-year-forward P/E
// of the set at the 30-Sep close, and flag "thin own history" on the cover. No separate sector move: the set's 30-Sep multiples
// already carry whatever de-rating or re-rating the sector has had (the house sector factor adjusts an OWN median to today's
// sector level; here the starting point is today's sector level itself).
// PEER SET: the capital-market set used in the MCX report (BSE, MCX, CDSL, CAMS, KFINTECH) plus NSDL (544467). One-year-forward
// = FY28E at 30-Sep-2026 (house convention: the next full fiscal year from April). Forward EPS = GAM's published FY28E for each
// name, so all forward multiples are on one basis (MCX, CAMS, KFINTECH, NSDL). BSE and CDSL have no GAM forecast: they cannot
// enter the forward median without mixing bases; they enter the trailing-P/E cross-check and a sensitivity row. Distortion test
// for an as-of multiple: forward EPS positive and forward P/E below 100x (computed in ctx2, not typed).
// BULL / BEAR: the highest and lowest forward P/E in the set (with four names an interquartile range is not meaningful).
// ONE-OFFS: FY24-26 and Q1FY27 carry large one-offs (SEBI settlement fees, an additional Core SGF contribution in FY24, gains on
// selling associates (NSDL), labour code, interest on tax refunds). Forecasts carry none; the TTM P/E is shown on both reported
// and normalised EPS.
const fs = require('fs');
const path = require('path');
const SYM = '544937';
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2026-09-24';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, Q1 = C.q1fy27, FY26 = C.fy26, ann = fy => SA.find(a => a.fy === fy);
const b = A.labels.length - 1, YRS = F.years, yi = y => YRS.indexOf(y);
const sep = a => (a[yi('FY28E')] + a[yi('FY29E')]) / 2;
const median = a => { const v = a.slice().sort((x, y) => x - y), k = v.length; return k % 2 ? v[(k - 1) / 2] : (v[k / 2 - 1] + v[k / 2]) / 2; };
const half = v => Math.round(v * 2) / 2;

// 1) Revenue build: transaction charges (ADTV x days x rate) + other transaction + non-transaction = model revenue (within 0.5%)
const RB = AS.revenueBuild;
const cashRev = YRS.map((_, i) => RB.cashAdtv[i] * RB.days[i] * RB.cashRate), futRev = YRS.map((_, i) => RB.futAdtv[i] * RB.days[i] * RB.futRate);
const optRev = YRS.map((_, i) => RB.premAdtv[i] * RB.days[i] * RB.optRate);
const txnRev = YRS.map((_, i) => cashRev[i] + futRev[i] + optRev[i] + RB.otherTxn[i]), buildRev = YRS.map((_, i) => txnRev[i] + RB.nonTxn[i]);
YRS.forEach((y, i) => { if (Math.abs(buildRev[i] / F.sales[i] - 1) > 0.005) throw new Error(`${SYM} revenue build ${y}: ${n0(buildRev[i])} vs model ${n0(F.sales[i])}`); });
const fy26Rates = { cash: FY26.cash / (FY26.adtv.cash * RB.fy26.days), fut: FY26.fut / (FY26.adtv.fut * RB.fy26.days), opt: FY26.opt / (FY26.adtv.premium * RB.fy26.days) };
const q1Rates = { cash: Q1.cash / (Q1.adtv.cash * RB.q1fy27.days), fut: Q1.fut / (Q1.adtv.fut * RB.q1fy27.days), opt: Q1.opt / (Q1.adtv.premium * RB.q1fy27.days) };

// 2) Price and model outputs (BSE close; the BSE bhavcopy close of 30-Sep-2026 is Rs1,763.05)
const price = M.price.last, sh = F.shares, mcap = price * sh;
if (M.price.lastDate !== ASOF || Math.abs(price - 1763.05) > 0.01) throw new Error(`${SYM}: as-of close not applied (${M.price.lastDate} ${price})`);
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const t = 1 - AS.taxRate[1] / 100;
const epsSep28 = sep(F.eps), ebitdaSep28 = sep(F.ebitda), netSep28 = sep(F.treasury);
const ownCash0 = A.cash[b] + A.investments[b] + AS.otherTreasury.base - A.borrowings[b];

// 3) The thin own history: every close since listing (five points), on FY28E (our forecast)
const closes = M.price.series.filter(([d]) => d >= LISTED && d <= ASOF);
const ownPe = closes.map(([d, p]) => [d, p / F.eps[yi('FY28E')]]);
const peNow = price / F.eps[yi('FY28E')], peSep = price / epsSep28, peIssue = C.listing.issuePrice / epsSep28;
// Trailing EPS to Jun-2026: FY26 + Q1FY27 - Q1FY26 (reported). Normalised: the company's normalised PBT (RHP) taxed at the
// reported rates, continuing operations only.
const ttmEps = A.eps[b] + Q1.eps - C.q1fy26.eps, trailingPe = price / ttmEps;
const normPat = FY26.normPbt * (1 - FY26.tax / FY26.pbtCont) + Q1.normPbt * (1 - Q1.tax / Q1.pbtCont) - C.q1fy26.normPbt * (1 - C.q1fy26.tax / C.q1fy26.pbtCont);
const ttmNormEps = normPat / C.shares.count, trailingNormPe = price / ttmNormEps;

module.exports = { SYM, ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, n0, n1, n2, pc, pc1, shortDate, SA, SQ, Q1, FY26, ann, b, YRS, yi, sep, median, half,
  RB, cashRev, futRev, optRev, txnRev, buildRev, fy26Rates, q1Rates, price, sh, mcap, BM, mv, t, epsSep28, ebitdaSep28, netSep28, ownCash0, closes, ownPe, peNow, peSep, peIssue,
  ttmEps, trailingPe, normPat, ttmNormEps, trailingNormPe };
Object.assign(module.exports, require('./544937.ctx2')(module.exports));

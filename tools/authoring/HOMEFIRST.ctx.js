// Home First Finance initiation: shared context for the Part B files (research.js, part2-6). Loads the research JSONs,
// the built model and the multiple derivation (HOMEFIRST.mult.js), and computes the figures the text uses once.
// HOUSING-FINANCE SET (lender batch, 22-Dec-2026; matches BAJAJHFL.ctx.js HFC_SYMS): LICHSGFIN, PNBHOUSING, CANFINHOME,
// AAVAS, APTUS, AADHARHFC, BAJAJHFL (+ SAMMAANCAP for history). Sector P/B move for HOMEFIRST = median of the five names
// with five years of history (LICHSGFIN, PNBHOUSING, CANFINHOME, AAVAS, APTUS), each at the 30-Sep-2026 close vs its own
// five-year median on exact book. Out: AADHARHFC (listed May-2024) and BAJAJHFL (Sep-2024): too short, sensitivity row;
// SAMMAANCAP: loss years FY25-FY26 (distorted). HOMEFIRST itself excluded. Written as of 30-Sep-2026 (Q1FY27 basis).
const fs = require('fs');
const path = require('path');
const { forwardSeries } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const MU = require('./HOMEFIRST.mult');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HOMEFIRST', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HOMEFIRST.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SRC = 'HomeFirst presentations, calls and annual report (FY25-Q1FY27), Screener.in (standalone), GAM Research';
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const b = A.labels.length - 1; // FY26 in actuals
const Q1 = C.q1fy27, G = C.guidance, F26 = C.fy26, QIP = C.qip;

// Price and model outputs
const price = M.price.last, shares = F.shares, mcap = price * shares;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.netWorth[b] / shares, eps26 = A.eps[b], bvJun26 = Q1.bvps;
const fwdPbNow = price / F.bvps[1], fwdPeNow = price / F.eps[1], trailPb = price / bvps26, trailPbJun = price / bvJun26, pbSep28Now = price / bvSep28;
const fwdPb = forwardSeries('HOMEFIRST', M, 'bvps').filter(x => x[0] >= '2021-04-01');
const fwdPbNeu = MU.sNeu.map(([d, v]) => [d, Math.round(v * 100) / 100]);

// Peers at the as-of close (from HOMEFIRST.mult.js, exact book)
const P = Object.fromEntries([...MU.ALL, MU.OWN].map(r => [r.s, r]));
const HFC_ALL = ['LICHSGFIN', 'PNBHOUSING', 'CANFINHOME', 'AAVAS', 'APTUS', 'AADHARHFC', 'BAJAJHFL'];
const shortName = s => ({ BAJAJHFL: 'Bajaj Housing Finance', LICHSGFIN: 'LIC Housing Finance', PNBHOUSING: 'PNB Housing Finance', CANFINHOME: 'Can Fin Homes', AAVAS: 'Aavas Financiers', APTUS: 'Aptus Value Housing', HOMEFIRST: 'Home First Finance', AADHARHFC: 'Aadhar Housing Finance', SAMMAANCAP: 'Sammaan Capital' }[s] || s);
const factor = MU.PB5.f, factorPe = MU.PB5.fpe, ownMed = MU.HPB_NEU.med, ownMedRule = MU.HPB.med;
const tpAt = x => Math.round(x * bvSep28);
const ruleTp = tpAt(MU.MULT_RULE.base), ruleUp = (ruleTp / price - 1) * 100;

// QIP effects
const qipPctBook = QIP.amountCr / C.annualKpis.find(k => k.fy === 'FY25').netWorth * 100; // ₹1,250 cr vs Mar-25 net worth
const qipPbAtIssue = QIP.price / 280.0; // ₹970 ÷ Mar-25 BVPS ₹280.0 (q1ppt p43)
const dilutionPct = QIP.shares / QIP.sharesMar25 * 100;

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));

// Street as it stood on 30-Sep-2026
const ST = D.street.brokers, CONS = D.street.consensus, SE = D.street.streetEstimates;
const tps = ST.map(s => s.tp), tpHi = Math.max(...tps), tpLo = Math.min(...tps);
const emkayAtOurBook = 1400 / bvSep28, plAtOurBook = 1385 / bvSep28;

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, fin, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, SRC, shortDate, b, Q1, G, F26, QIP, MU,
  price, shares, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, bvJun26, fwdPbNow, fwdPeNow, trailPb, trailPbJun, pbSep28Now, fwdPb, fwdPbNeu,
  P, HFC_ALL, shortName, factor, factorPe, ownMed, ownMedRule, tpAt, ruleTp, ruleUp, qipPctBook, qipPbAtIssue, dilutionPct,
  rating, buyBelow, sellAbove, ST, CONS, SE, tpHi, tpLo, emkayAtOurBook, plAtOurBook };

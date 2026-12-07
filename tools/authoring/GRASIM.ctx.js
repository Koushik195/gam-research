// Grasim Industries initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
// Model basis: STANDALONE (Screener --standalone). Valuation: SOTP built in GRASIM.val.js and synced into assumptions.json.
// Here: the nbBuild check, the SOTP read-back, the DCF-based SOTP cross-check, the consolidated look-through P/E cross-check,
// the market-implied holding-company discount and its history, street figures.
const fs = require('fs');
const path = require('path');
const VAL = require('./GRASIM.val');
const { ratingFor, buyBelow: buyAt, sellAbove: sellAt, ruleText } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GRASIM', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GRASIM.json'), 'utf8'));
const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const CONS = rd('screener-consolidated.json');
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const { medOf, pct, half, MULT, LISTED, listedMv, CL } = VAL;
const SA = SG.annual, QS = SG.quarterly, yr = fy => SA.find(a => a.fy === fy), Q1 = QS[QS.length - 1];
const price = M.price.last, SH = C.shares.total, shares = F.shares, mcap = price * SH;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const ix = fy => F.years.indexOf(fy);

// 1) New-business build vs the model
const NB = AS.nbBuild;
F.years.forEach((y, i) => { const rev = NB.paints[i] + NB.b2b[i], m = F.seg.nb; if (Math.abs(m.revenue[i] / rev - 1) > 0.003 || Math.abs(m.adjEbitda[i] - NB.ebitda[i]) > 3) throw new Error(`GRASIM nb build ${y}: model ${n0(m.revenue[i])}/${n0(m.adjEbitda[i])} vs ${n0(rev)}/${n0(NB.ebitda[i])}`); });
const segE = k => F.seg[k].adjEbitda, segR = k => F.seg[k].revenue;

// 2) SOTP read-back
const SOTP = V.sotp, SP = SOTP.parts, part = re => SP.find(p => re.test(p.name));
const opsEv = SP.filter(p => p.mult && p.mult > 0 || /royalty/.test(p.name)).reduce((t, p) => t + p.value, 0);
const nbVal = SP.filter(p => /Opus|Pivot|new-business/.test(p.name)).reduce((t, p) => t + p.value, 0);
const listedNet = SP.filter(p => / at market, net of book/.test(p.name)).reduce((t, p) => t + p.value, 0);
const discPart = part(/holding-company discount/), LTV = SOTP.equity - discPart.value, HD = VAL.HDISC, dB = HD.base / 100;
// Consistency check (GODREJIND): the discount written into assumptions must equal the derived one, and LTV x (1 - d) = equity
const assumedPct = k => { const lab = AS.valuation.parts.find(p => /holding-company discount/.test(p.name)).metricLabel; const mm = (lab.split(k + ' ')[1] || '').match(/^([0-9]+)%/); return mm ? +mm[1] : null; };
const consistency = ['base', 'bull', 'bear'].map(k => ({ k, assumed: assumedPct(k), derived: HD[k], ok: assumedPct(k) === HD[k] }));
consistency.forEach(r => { if (!r.ok) console.warn(`GRASIM: discount ${r.k} in assumptions (${r.assumed}%) differs from derived ${r.derived}%; re-run GRASIM.val.js and rebuild.`); });
if (Math.abs(LTV * (1 - dB) - SOTP.equity) > 0.002 * SOTP.equity) console.warn(`GRASIM: LTV x (1 - ${HD.base}%) = ${Math.round(LTV * (1 - dB))} vs equity ${Math.round(SOTP.equity)}; rebuild to converge.`);
const listedBook = LISTED.reduce((t, s) => t + s.book, 0), listed20 = LISTED.reduce((t, s) => t + s.adj20, 0);
const netCashPart = part(/^Net cash/), divAdj = part(/FY28E dividends/);
// "True" standalone net debt at Sep-27E: net cash incl. investments at book, less the listed stakes' book (incl. the Jun-26 ABCL cash)
const ndSep27 = -(netCashPart.value - listedBook + divAdj.value);
const ebSep = { vsf: sep(segE('vsf')), chem: sep(segE('chem')), oth: sep(segE('oth')), nb: sep(segE('nb')) };

// 3) DCF-based SOTP: engine DCF (standalone operations incl. new businesses, + treasury at book) + listed stakes at market less 20% net of book
const KE = V.ke, roll6 = Math.pow(1 + KE / 100, 0.5);
const dcfSotp = (V.ev * roll6 + V.netCash + listedNet) * (1 - dB) / shares; // same holding-company discount on the DCF look-through value

// 4) Consolidated look-through P/E cross-check
const UT = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ULTRACEMCO.json'), 'utf8')).forecast.F;
const AB = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ABCAPITAL.json'), 'utf8'));
const abSaFy26 = AB.annual.pat[AB.annual.labels.indexOf('FY26')], abSaSep = sep(AB.forecast.F.pat);
const abConsFy26 = 3864; // ABCL consolidated profit to owners FY26 (Screener consolidated, research/ABCAPITAL screener-consolidated.json)
const abConsSep = abConsFy26 * abSaSep / abSaFy26;
const utDivSep = (VAL.UTDPS27 * C.stakes.ULTRACEMCO.shares + 146 * C.stakes.ULTRACEMCO.shares) / 2 * (1 - AS.taxRate[1] / 100);
const LT = { ut: 0.5611 * sep(UT.pat), abcl: 0.523 * abConsSep, sa: sep(F.pat) - utDivSep };
LT.total = LT.ut + LT.abcl + LT.sa; LT.eps = LT.total / SH;
// Own one-year-forward P/E on consolidated EPS (Screener consolidated, Profit for EPS), weekly closes Apr-2021 to Mar-2025
const cpl = CONS.tables['profit-loss'], cEps = {}; cpl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) cEps[+p.slice(-4)] = cpl.rows['EPS in Rs'][i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const trEps = fy => { const pk = Math.max(cEps[fy - 1], cEps[fy - 2], cEps[fy - 3]); return !(cEps[fy] > 0) || cEps[fy] < 0.5 * pk; };
const PX = scr('GRASIM').charts.price.Price;
const peRows = PX.filter(([d]) => d >= '2021-04-01' && d <= '2025-03-31').map(([d, p]) => ({ d, fy: fyOf(d), m: p / cEps[fyOf(d)], t: trEps(fyOf(d)) }));
const peKept = peRows.filter(r => !r.t), PEOWN = { med: pct(peKept.map(r => r.m), 0.5), p25: pct(peKept.map(r => r.m), 0.25), n: peKept.length, all: pct(peRows.map(r => r.m), 0.5), troughs: [...new Set(peRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))] };
const PEX = half(PEOWN.med), peVal = PEX * LT.eps, peNowLT = price / LT.eps;

// 5) Market-implied holding-company discount, now and at quarter-ends since Jun-2021 (UltraTech + ABCL only, Grasim's
// share counts at each date; mcap / value of the two stakes). The 'now' figure also nets our standalone values.
const at = (ser, d) => { let v = null; for (const [x, p] of ser) { if (x <= d) v = p; else break; } return v; };
const UTP = scr('ULTRACEMCO').charts.price.Price, ABP = scr('ABCAPITAL').charts.price.Price;
const grSh = d => (d < '2024-01-31' ? 65.8 : SH), abSh = d => (d < '2026-06-23' ? C.stakes.ABCAPITAL.sharesMar26 : LISTED[1].shares);
const QE = []; for (let y = 2021; y <= 2026; y++) for (const m of ['03-31', '06-30', '09-30', '12-31']) { const d = `${y}-${m}`; if (d >= '2021-06-30' && d <= '2026-06-30') QE.push(d); }
const ratioRow = (d, gp, up, ap) => { const two = up * C.stakes.ULTRACEMCO.shares + ap * abSh(d); return { d, mc: gp * grSh(d), two, ratio: gp * grSh(d) / two * 100 }; };
const RH = QE.map(d => ratioRow(d, at(PX, d), at(UTP, d), at(ABP, d))), RNOW = ratioRow(ASOF, price, CL.ULTRACEMCO, CL.ABCAPITAL);
const ratioMed = medOf(RH.map(r => r.ratio));
const standaloneOurs = opsEv + nbVal - ndSep27; // our standalone equity value
const impliedDisc = VAL.DNOW.disc; // market value vs look-through value at 30-Sep-2026 on the history conventions

// Paint makers for context (EV/sales = EV/EBITDA x margin)
const PAINT = require('./asof-peers').peersAsOf(['ASIANPAINT', 'BERGEPAINT', 'KANSAINER', 'INDIGOPNTS'], ASOF);
const evs = PAINT.map(p => p.evEbitda * p.ebitdaMargin / 100).sort((a, b) => a - b), PAINTEVS = `${n1(evs[0])}-${n1(evs[evs.length - 1])}x`;

// 6) Rating and street
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp));
const perShare = cr => cr / shares;
const atDisc = dsc => Math.round((LTV - listedNet + LISTED.reduce((t, s) => t + s.mv * (1 - dsc) - s.book, 0)) / shares / 10) * 10; // per-stake discount, no holdco discount
const atHold = d => Math.round(LTV * (1 - d) / shares / 10) * 10; // one discount on the whole look-through value
const atMult = m => Math.round((SOTP.equity + (m - MULT.base) * (ebSep.vsf + ebSep.chem + ebSep.oth + sep(F.unalloc)) * (1 - dB)) / shares / 10) * 10;
const atDelta = cr => Math.round((SOTP.equity + cr * (1 - dB)) / shares / 10) * 10;

module.exports = { fs, path, ROOT, RD, VAL, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, pc, pc1, medOf, pct, half, SA, QS, yr, Q1, price, SH, shares, mcap, sep, ix,
  NB, segE, segR, SOTP, SP, part, opsEv, nbVal, listedNet, listedBook, listed20, discPart, LTV, HD, dB, consistency, atHold, atDelta, ndSep27, ebSep, KE, dcfSotp, LT, abConsSep, abSaSep, abSaFy26, utDivSep, PEOWN, PEX, peVal, peNowLT, peRows,
  RH, RNOW, ratioMed, standaloneOurs, impliedDisc, rating, buyBelow, sellAbove, ruleText, ST, medTp, perShare, atDisc, atMult, PAINT, PAINTEVS, MULT, LISTED, listedMv, CL };

if (require.main === module) {
  console.log('TP', V.tp, n1(V.upside), rating, 'scen', SC.bull.tp, SC.bear.tp, '| opsEv', n0(opsEv), 'nb', n0(nbVal), 'listedNet', n0(listedNet), 'ndSep27', n0(ndSep27), 'eb', JSON.stringify(Object.fromEntries(Object.entries(ebSep).map(([k, v]) => [k, Math.round(v)]))));
  console.log('dcfSotp', n0(dcfSotp), 'DCF engine', V.intrinsicTp, '| LT', JSON.stringify(Object.fromEntries(Object.entries(LT).map(([k, v]) => [k, Math.round(v)]))), 'PE own', n1(PEOWN.med), n1(PEOWN.p25), PEOWN.n, PEOWN.troughs, 'all', n1(PEOWN.all), 'PEX', PEX, 'peVal', n0(peVal), 'P/E now', n1(peNowLT));
  console.log('ratio med', n1(ratioMed), 'now', n1(RNOW.ratio), 'implied disc', n1(impliedDisc), 'standalone ours', n0(standaloneOurs), RH.map(r => `${r.d.slice(0, 7)} ${n1(r.ratio)}`).join(' '));
  console.log('LTV', n0(LTV), 'HD', JSON.stringify(HD), JSON.stringify(consistency.map(r => r.ok)), 'atDisc 20/25/35/40', atDisc(0.2), atDisc(0.25), atDisc(0.35), atDisc(0.4), 'hold 0/28/31', atHold(0), atHold(0.28), atHold(0.31), 'atMult 8.5/5', atMult(8.5), atMult(5), 'medTp', medTp);
}

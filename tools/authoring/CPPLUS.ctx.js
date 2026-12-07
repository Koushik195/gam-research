// Aditya Infotech (CP PLUS) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// PEER SET (no listed Indian surveillance pure-play; MOSL benchmarks Aditya against 'EMS, component manufacturers and consumer
// durable companies', its Exhibit 30): the house EMS set (DIXON.ctx.js: PGEL, AMBER, KAYNES, SYRMA, DIXON) widened with the
// appliances and electricals set (LGEINDIA.ctx.js: HAVELLS, VOLTAS, BLUESTARCO, CROMPTON, WHIRLPOOL, POLYCAB), as DIXON and PGEL do.
//   Used (7): PGEL, KAYNES, SYRMA, HAVELLS, BLUESTARCO, WHIRLPOOL, POLYCAB. KAYNES and SYRMA (listed 2022) have full history over
//   Aditya's 12-month window, so they count here (they lack only a five-year median).
//   Excluded: DIXON (trailing EPS carries the fair-value gains on its Aditya stake, PGEL.ctx.js), AMBER and VOLTAS (trough),
//   CROMPTON (Q4FY26 loss). LGEINDIA (listed 14-Oct-2025, inside the window): sensitivity only. Sub-sets = sensitivities.
// OWN MULTIPLE (recently listed 5-Aug-2025; JSWCEMENT / HYUNDAI / WAAREEENER precedent): one-year-forward P/E on EVERY weekly
//   close plus the 30-Sep-2026 NSE close, from 1-Oct-2025 (IPO months Aug-Sep 2025 skipped), x the used peers' trailing-P/E
//   move against their own medians over the SAME 12 months (sector-factor.js median). Forward EPS = next full fiscal year
//   (our FY27E for Oct-25 to Mar-26 dates, FY28E for Apr-26 to Sep-26), on post-QIP shares (house practice: one EPS path).
// REGIME BREAK (1-Dec rule): forward P/E ran at 23-32x to Mar-2026 and 40-50x after the May-2026 guidance raise. Published on
//   the rule; the post-break window (since 1-Apr-2026, same-window peer move) is a sensitivity and flagged.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CPPLUS', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CPPLUS.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'CPPLUS', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2025-08-05', FROM = '2025-10-01', BREAK = '2026-04-01', ISSUE = 675;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const sd = d => { const [y, m, dd] = d.split('-'); return `${dd ? +dd + '-' : ''}${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q);
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26, QIP = C.qip;

// 1) Business-line build (single reported segment): lines must sum to model revenue; other income is all non-treasury
const BL = AS.businessLines, LK = Object.keys(BL.base), LINES = Object.fromEntries(LK.map(k => [k, []]));
F.years.forEach((y, i) => {
  let t = 0; LK.forEach(k => { const v = (i ? LINES[k][i - 1] : BL.base[k]) * (1 + BL.growth[k][i] / 100); LINES[k].push(v); t += v; });
  if (Math.abs(t - F.sales[i]) > 3) throw new Error(`CPPLUS business lines ${y}: ${t} vs ${F.sales[i]}`);
  if (Math.abs(F.otherIncome[i] - AS.otherIncome[i]) > 0.6) throw new Error(`CPPLUS other income ${y}`);
});
if (Math.abs(BL.base.cpplus + BL.base.other - A.sales[b]) > 2) throw new Error('CPPLUS FY26 business lines');
const cpShare = LINES.cpplus.map((v, i) => v / F.sales[i] * 100);
const ttmOI = M.quarterly.otherIncome.slice(-4).reduce((s, x) => s + x, 0);
const qipNet = 1470, qipPerShare = qipNet / shares; // assumed 2% costs (gap)

// 2) Own one-year-forward P/E on every weekly close + the 30-Sep close (pre-QIP and post-QIP dates on one EPS path)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsBy = {}; A.labels.forEach((l, i) => { if (A.eps[i]) epsBy[2000 + +l.slice(2)] = A.eps[i]; }); F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const ebBy = {}; F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const weekly = [...S.charts.price.Price.filter(([d]) => d >= LISTED && d < ASOF), [ASOF, price]];
const fwd = weekly.map(([d, p]) => [d, Math.round(p / epsBy[fyOf(d)] * 10) / 10]);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, FROM), OWNL = stat(fwd, LISTED), OWNB = stat(fwd, BREAK), OWNH1 = stat(fwd, FROM, '2026-03-31');
const FMH = forwardMedian('CPPLUS', M, { from: FROM }); // house grid (every 5th week): reference only
const fwd27 = price / F.eps[0], fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;
const ipoPe = ISSUE / F.eps[0], listPe = weekly[0][1] / F.eps[0];

// Own one-year-forward EV/EBITDA: EV = price x shares then + net debt then (pro forma for the IPO before the FY26 results,
// for the QIP on 30-Sep) / next fiscal year's EBITDA
const ndAt = d => (d < '2026-05-27' ? (A.borrowings[b - 1] - A.cash[b - 1] - A.investments[b - 1]) - C.ipo.netFresh : (A.borrowings[b] - A.cash[b] - A.investments[b]) - (d >= QIP.date ? qipNet : 0));
const shAt = d => (d >= QIP.date ? QIP.sharesAfter : QIP.sharesBefore) / 1e7;
const fwdEv = weekly.map(([d, p]) => [d, Math.round((p * shAt(d) + ndAt(d)) / ebBy[fyOf(d)] * 10) / 10]);
const EVS = stat(fwdEv, FROM), EVB = stat(fwdEv, BREAK);

// 3) Sector move: peers' trailing P/E (EV/EBITDA) at the 30-Sep close vs their own medians over a window
const SET = D.peers.set, USED = D.peers.used, EXCL = Object.keys(D.peers.excluded), ALL = ['CPPLUS', ...SET, 'LGEINDIA'];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const scr = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const SER = { pe: ['pe', 'Price to Earning', 'pe'], ev: ['evEbitda', 'EV Multiple', 'evEbitda'] };
const medFrom = (sym, from, m = 'pe') => { const v = (scr(sym).charts?.[SER[m][0]]?.[SER[m][1]] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = (from, m = 'pe') => Object.fromEntries(ALL.filter(s => s !== 'CPPLUS').map(s => { const md = medFrom(s, from, m), cur = P[s]?.[SER[m][2]]; return [s, cur && md ? (cur / md - 1) * 100 : null]; }));
const drW = mvF(FROM), drB = mvF(BREAK), drL = mvF(LISTED), dr5 = mvF('2021-09-30'), evW = mvF(FROM, 'ev'), evB = mvF(BREAK, 'ev');
const medW = Object.fromEntries(SET.concat('LGEINDIA').map(s => [s, medFrom(s, FROM)]));
const secOf = (dr, syms = USED) => qmed(syms.map(s => dr[s]));
const sector = secOf(drW), sectorEv = secOf(evW), sectorB = secOf(drB), sectorEvB = secOf(evB), sectorL = secOf(drL);
const SUB = { ems: secOf(drW, ['PGEL', 'KAYNES', 'SYRMA']), appl: secOf(drW, ['HAVELLS', 'BLUESTARCO', 'WHIRLPOOL', 'POLYCAB']), withLG: secOf(drW, [...USED, 'LGEINDIA']), withDixon: secOf(drW, [...USED, 'DIXON']), allSet: secOf(drW, SET) };
const k = 1 + sector / 100, kEv = 1 + sectorEv / 100;
const shortName = s => ({ CPPLUS: 'Aditya Infotech', DIXON: 'Dixon Technologies', AMBER: 'Amber Enterprises', PGEL: 'PG Electroplast', KAYNES: 'Kaynes Technology', SYRMA: 'Syrma SGS', HAVELLS: 'Havells India', VOLTAS: 'Voltas', BLUESTARCO: 'Blue Star', CROMPTON: 'Crompton Greaves Consumer', WHIRLPOOL: 'Whirlpool of India', POLYCAB: 'Polycab India', LGEINDIA: 'LG Electronics India' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, FROM, BREAK, ISSUE, n0, n1, n2, pc, pc1, half, medOf, qmed, sd, SA, SQ, QL, b, price, shares, mcap, sep, Q1, FY26, QIP,
  BL, LK, LINES, cpShare, ttmOI, qipNet, qipPerShare, fyOf, epsBy, weekly, fwd, stat, OWN, OWNL, OWNB, OWNH1, FMH, fwd27, fwdNow, sepNow, trailEps, trailPe, ipoPe, listPe, fwdEv, EVS, EVB,
  SET, USED, EXCL, ALL, PEERS, P, drW, drB, drL, dr5, evW, evB, medW, sector, sectorEv, sectorB, sectorEvB, sectorL, SUB, k, kEv, shortName, buyAt, sellAt, ratingFor };
Object.assign(module.exports, require('./CPPLUS.ctx2')(module.exports));

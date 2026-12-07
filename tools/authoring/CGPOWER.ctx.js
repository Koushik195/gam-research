// CG Power initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
// PEER SET: the final electrical-equipment / capital-goods set written by BHEL at the top of BHEL.ctx.js (04-Dec-2026):
// CGPOWER, THERMAX, LT, CUMMINSIND, KPIL, TRITURBINE; CG Power excludes itself (median of the other five). The set is read
// from BHEL.ctx.js's text (not require'd, so BHEL's own build is not run) and checked against the copy below.
// OWN MULTIPLE (PLAYBOOK §4, §7c): one-year-forward P/E on EPS BEFORE exceptional items and discontinued operations (FY21-24
// carry large debt-settlement and deconsolidation gains; A18 batch practice). Trough rule: no trough years. Turnaround rule
// (24-Nov): core earnings broke from a loss (FY21, PBT before exceptional items -Rs117 cr) to a profit in FY22, the first full
// year under Murugappa control; as with FORCEMOT the own window starts at the beginning of the year after the break year
// (1-Apr-2022) and pairs with the peers' move over the same window. Since-Apr-2021 medians (core and reported) = sensitivities.
// The stock also re-rated in 2023-24 (forward P/E ~45x in FY23 to 75-90x since FY25): post-break window since 1-Apr-2024 =
// sensitivity row (1-Dec rule), flagged.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CGPOWER', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CGPOWER.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'CGPOWER', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', BREAK = '2022-04-01', POST = '2024-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q);
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26;

// 0) Peer set: must match BHEL.ctx.js
const EE_SET = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE'];
const bhelTxt = fs.readFileSync(path.join(__dirname, 'BHEL.ctx.js'), 'utf8');
const bhelSet = JSON.parse((bhelTxt.match(/const EE_SET = (\[[^\]]*\])/) || [])[1]?.replace(/'/g, '"') || '[]');
if (bhelSet.join() !== EE_SET.join()) throw new Error(`CGPOWER: peer set differs from BHEL.ctx.js: ${bhelSet}`);
const EE_EXCLUDED = { ABB: 'Screener P/E series broken before Dec-2025: no five-year median', SIEMENS: 'energy demerger (Apr-2025) and an 18-month year distort the EPS series', POWERINDIA: 'trough-distorted (FY23 EPS ₹22 vs ₹48)', 'GVT&D': 'losses in FY22-23', SCHNEIDER: 'FY21 loss; P/E up to 207x', BHEL: 'loss/trough-distorted', ENRIN: 'listed Jun-2025', KEC: 'trough-distorted' };

// 1) Segment build: engine revenue = sum of segments (checked); FY26 bases = segments.json
const SEGK = AS.segments.map(s => s.key), segRev = (k, i) => F.seg[k].revenue[i], segE = (k, i) => F.seg[k].adjEbitda[i];
F.years.forEach((y, i) => { const t = SEGK.reduce((s, k) => s + segRev(k, i), 0); if (Math.abs(t / F.sales[i] - 1) > 0.002) throw new Error(`CGPOWER segments ${y}`); });
const fy26 = SA.at(-1);
if (Math.abs(fy26.pwRev + fy26.inRev + fy26.smRev + fy26.otRev + fy26.elim - A.sales[b]) > 1) throw new Error('CGPOWER FY26 segment sum');

// 2) Own one-year-forward P/E: core EPS (company.json) then our FY27-29E; house forwardMedian (reported EPS) for reference
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsCore = {}, epsRep = {}; const pl = S.tables['profit-loss'];
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
C.coreEps.rows.forEach(r => { epsCore[2000 + +r[0].slice(2)] = r[6]; });
F.years.forEach((y, i) => { epsCore[2000 + +y.slice(2, 4)] = F.eps[i]; epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const weekly = [...S.charts.price.Price.filter(([d]) => d <= ASOF && d < '2026-09-30'), [ASOF, price]];
const series = (eps, pts) => pts.map(([d, p]) => [d, eps[fyOf(d)] > 0 ? Math.round(p / eps[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= '2021-04-01');
const fwd = series(epsCore, weekly), fwdRep = series(epsRep, weekly);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const FM = forwardMedian('CGPOWER', M); // house: since Apr-2021, reported EPS, every 5th weekly close
const OWN = stat(fwd, BREAK), OWNF = stat(fwd, FROM), OWNREP = stat(fwdRep, FROM), OWNP = stat(fwd, POST);
const byFY = fy => stat(fwd, `${fy - 1}-04-01`, `${fy}-03-31`);
const fwd27 = price / F.eps[0], fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E (EV/EBITDA) at the 30-Sep close vs their own medians over a window (sector-factor.js method)
const SET = EE_SET.filter(s => s !== 'CGPOWER');
const PEERS = peersAsOf(['CGPOWER', ...SET], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const scr = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const qmed = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const SER = { pe: ['pe', 'Price to Earning', 'pe'], ev: ['evEbitda', 'EV Multiple', 'evEbitda'] };
const medFrom = (sym, from, m = 'pe') => { const v = (scr(sym).charts?.[SER[m][0]]?.[SER[m][1]] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = (from, m = 'pe') => Object.fromEntries(['CGPOWER', ...SET].map(s => { const md = medFrom(s, from, m), cur = P[s]?.[SER[m][2]]; return [s, cur && md ? (cur / md - 1) * 100 : null]; }));
const dr5 = mvF(FIVE), drB = mvF(BREAK), drF = mvF(FROM), drP = mvF(POST), evB = mvF(BREAK, 'ev');
const med5 = Object.fromEntries(['CGPOWER', ...SET].map(s => [s, medFrom(s, FIVE)])), medB = Object.fromEntries(['CGPOWER', ...SET].map(s => [s, medFrom(s, BREAK)]));
const sector = qmed(SET.map(s => drB[s])), sector5 = qmed(SET.map(s => dr5[s])), sectorF = qmed(SET.map(s => drF[s])), sectorP = qmed(SET.map(s => drP[s])), sectorEv = qmed(SET.map(s => evB[s]));
const k = 1 + sector / 100;
const shortName = s => ({ CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', CUMMINSIND: 'Cummins India', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, BREAK, POST, n0, n1, n2, pc, pc1, half, medOf, qmed, SA, SQ, QL, b, price, shares, mcap, sep, Q1, FY26,
  EE_SET, EE_EXCLUDED, SEGK, segRev, segE, fy26, fyOf, epsCore, epsRep, weekly, fwd, fwdRep, stat, FM, OWN, OWNF, OWNREP, OWNP, byFY, fwd27, fwdNow, sepNow, trailEps, trailPe,
  SET, PEERS, P, dr5, drB, drF, drP, evB, med5, medB, sector, sector5, sectorF, sectorP, sectorEv, k, shortName };
Object.assign(module.exports, require('./CGPOWER.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('OWN(break)', OWN, 'since21 core', OWNF.med, 'rep', OWNREP.med, 'house', FM.median, FM.troughYears, 'post24', OWNP.med);
  console.log('byFY', [2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000}:${byFY(y).med}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe), n2(trailEps));
  console.log('drB', JSON.stringify(Object.fromEntries(Object.entries(drB).map(([s, v]) => [s, v && +v.toFixed(1)]))), 'sector', sector.toFixed(2), '5y', sector5.toFixed(2), 'F', sectorF.toFixed(2), 'P', sectorP.toFixed(2), 'ev', sectorEv.toFixed(2));
  console.log('MULT', X.MULT, 'ALT', X.ALT, 'altTp', JSON.stringify(X.altTp), 'EV', X.EVS.med, X.evMULT, 'epsSep', X.epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp, 'semis', JSON.stringify(X.SEMI));
}

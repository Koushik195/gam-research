// Premier Energies initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
// RECENTLY LISTED (3-Sep-2024; PLAYBOOK §7c, WAAREEENER/HYUNDAI/EMCURE precedent): own one-year-forward multiple on EVERY weekly
// close plus the 30-Sep close, from 1-Mar-2025 (the six IPO-premium months Sep-2024 to Feb-2025 skipped: the stock listed at
// 2.4x its Rs450 issue price and traded at 52-217x trailing P/E), x the peers' move over the SAME window (their trailing multiple
// at the 30-Sep close vs their own median since 1-Mar-2025). The same window as WAAREEENER.ctx.js.
// PEERS (thin-peer rule): Waaree Energies is the only usable listed solar maker over the window (Websol loss/turnaround-distorted;
// Vikram, Saatvik, Emmvee listed after Mar-2025; WRTL is an EPC firm), so the set is widened to the capital-goods set at the top
// of BHEL.ctx.js (read from its text and checked), exactly as WAAREEENER did with Premier. Base = all seven; sub-sets = sensitivities.
// REGIME BREAK (1-Dec rule): checked in the derivation (by fiscal-year medians); none: see the derivation table.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PREMIERENE', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PREMIERENE.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'PREMIERENE', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2024-09-03', FROM = '2025-03-01', JAN25 = '2025-01-01', R12 = '2025-10-01', FIVE = '2021-09-30';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const sd = d => { const [y, m, dd] = d.split('-'); return `${dd ? +dd + '-' : ''}${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), yr = fy => SA.find(a => a.fy === fy);
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26, A26 = yr('FY26'), A25 = yr('FY25');

// 0) Peer set: the capital-goods part must match BHEL.ctx.js; the solar peer is Waaree (WAAREEENER.ctx.js used Premier)
const EE_SET = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE'];
const bhelTxt = fs.readFileSync(path.join(__dirname, 'BHEL.ctx.js'), 'utf8');
const bhelSet = JSON.parse((bhelTxt.match(/const EE_SET = (\[[^\]]*\])/) || [])[1]?.replace(/'/g, '"') || '[]');
if (bhelSet.join() !== EE_SET.join()) throw new Error(`PREMIERENE: capital-goods set differs from BHEL.ctx.js: ${bhelSet}`);
const SOLAR = ['WAAREEENER'], SET = [...SOLAR, ...EE_SET];
if (D.peers.set.join() !== SET.join()) throw new Error('PREMIERENE: deep.json peer set differs');

// 1) Business-line build must sum to model revenue
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'], BLK = ['cells', 'modules', 'transformers', 'newbiz'];
const blSum = y => BLK.reduce((s, k) => s + BL[y][k], 0);
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`PREMIERENE businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 2) throw new Error('PREMIERENE FY26 business lines');

// 2) Own one-year-forward P/E on every weekly close since listing (+ the 30-Sep close): price ÷ next full fiscal year's EPS
//    (Screener EPS after minorities to FY26; our FY27-29E)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsRep = {}; const pl = S.tables['profit-loss'];
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const weekly = [...S.charts.price.Price.filter(([d]) => d >= LISTED && d < ASOF), [ASOF, price]];
const fwd = weekly.map(([d, p]) => [d, Math.round(p / epsRep[fyOf(d)] * 10) / 10]);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, FROM), OWNL = stat(fwd, LISTED), OWNJ = stat(fwd, JAN25), OWN12 = stat(fwd, R12);
const FMH = forwardMedian('PREMIERENE', M, { from: FROM }); // house grid (every 5th week): reference only
const byFY = (s, fy) => stat(s, `${fy - 1}-04-01`, `${fy}-03-31`); // dates inside fiscal year fy
const fwd27 = price / F.eps[0], fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E (EV/EBITDA) at the 30-Sep close vs their own medians over a window (sector-factor.js)
const ALL = ['PREMIERENE', ...SET, 'WEBELSOLAR'];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const scr = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const SER = { pe: ['pe', 'Price to Earning', 'pe'], ev: ['evEbitda', 'EV Multiple', 'evEbitda'] };
const medFrom = (sym, from, m = 'pe') => { const v = (scr(sym).charts?.[SER[m][0]]?.[SER[m][1]] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = (from, m = 'pe') => Object.fromEntries(ALL.map(s => { const md = medFrom(s, from, m), cur = P[s]?.[SER[m][2]]; return [s, cur && md ? (cur / md - 1) * 100 : null]; }));
const drW = mvF(FROM), drL = mvF(LISTED), drJ = mvF(JAN25), dr12 = mvF(R12), dr5 = mvF(FIVE), evW = mvF(FROM, 'ev'), evL = mvF(LISTED, 'ev'), evJ = mvF(JAN25, 'ev'), ev12 = mvF(R12, 'ev'), ev5 = mvF(FIVE, 'ev');
const medW = Object.fromEntries(ALL.map(s => [s, medFrom(s, FROM)])), med5 = Object.fromEntries(ALL.map(s => [s, medFrom(s, FIVE)]));
const sectorW = qmed(SET.map(s => drW[s])), sectorL = qmed(SET.map(s => drL[s])), sectorJ = qmed(SET.map(s => drJ[s])), sector12 = qmed(SET.map(s => dr12[s]));
const sector5 = qmed(SET.map(s => dr5[s])), sectorEv = qmed(SET.map(s => evW[s]));
const evSec = { L: qmed(SET.map(s => evL[s])), J: qmed(SET.map(s => evJ[s])), R12: qmed(SET.map(s => ev12[s])), five: qmed(SET.map(s => ev5[s])), solar: qmed(SOLAR.map(s => evW[s])), cap: qmed(EE_SET.map(s => evW[s])) };
const medEvW = Object.fromEntries(ALL.map(s => [s, medFrom(s, FROM, 'ev')]));
const solarW = qmed(SOLAR.map(s => drW[s])), capW = qmed(EE_SET.map(s => drW[s]));
const k = 1 + sectorW / 100;
const shortName = s => ({ WAAREEENER: 'Waaree Energies', PREMIERENE: 'Premier Energies', WEBELSOLAR: 'Websol Energy', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', CUMMINSIND: 'Cummins India', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine' }[s] || s);
const peSer = (scr('PREMIERENE').charts?.pe?.['Price to Earning'] || []).filter(([d, x]) => d <= ASOF && x > 0);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, FROM, JAN25, R12, FIVE, n0, n1, n2, pc, pc1, half, medOf, qmed, sd, SA, SQ, QL, yr, b, price, shares, mcap, sep, Q1, FY26, A26, A25,
  EE_SET, SOLAR, SET, BL, YRS, BLK, blSum, fyOf, epsRep, weekly, fwd, stat, OWN, OWNL, OWNJ, OWN12, FMH, byFY, fwd27, fwdNow, sepNow, trailEps, trailPe, peSer,
  ALL, PEERS, P, drW, drL, drJ, dr12, dr5, evW, evL, evJ, ev12, ev5, evSec, medEvW, medW, med5, sectorW, sectorL, sectorJ, sector12, sector5, sectorEv, solarW, capW, k, shortName };
Object.assign(module.exports, require('./PREMIERENE.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('OWN', OWN, 'listed', OWNL.med, 'jan', OWNJ.med, '12m', OWN12.med, 'house', FMH.median, FMH.troughYears);
  console.log('byFY pe', [2025, 2026, 2027].map(y => `FY${y - 2000}:${byFY(fwd, y).med}`).join(' '), 'ev', [2025, 2026, 2027].map(y => `FY${y - 2000}:${byFY(X.fwdEv, y).med}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe));
  console.log('drW', JSON.stringify(Object.fromEntries(Object.entries(drW).map(([s, v]) => [s, v && +v.toFixed(1)]))), 'W', sectorW.toFixed(2), 'L', sectorL.toFixed(2), 'J', sectorJ.toFixed(2), '12', sector12.toFixed(2), '5y', sector5.toFixed(2), 'ev', sectorEv.toFixed(2), 'solar', solarW.toFixed(1), 'cap', capW.toFixed(2));
  console.log('EVSEC', JSON.stringify(evSec), 'evW', JSON.stringify(Object.fromEntries(Object.entries(evW).map(([s, v]) => [s, v && +v.toFixed(1)]))), 'EVS', X.EVS, X.EVL.med, X.EVJ.med, X.EV12.med, 'ALTEV', JSON.stringify(X.ALTEV), JSON.stringify(X.altEvTp));
  console.log('MULT', X.MULT, 'ALT', X.ALT, 'altTp', JSON.stringify(X.altTp), 'EV', X.EVS.med, X.evMULT, 'epsSep', X.epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp, 'evNow', X.evNow.toFixed(1));
}

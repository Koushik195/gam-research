// Emmvee Photovoltaic Power initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
// RECENTLY LISTED (18-Nov-2025, 10.5 months before the as-of date; PLAYBOOK §7c, WAAREEENER/PREMIERENE/HYUNDAI/HDBFS precedent):
// own one-year-forward multiple on EVERY daily close Screener gives (plus the 30-Sep close) SINCE LISTING, x the peers' move over the
// SAME window (their trailing multiple at the 30-Sep close vs their own median since 18-Nov-2025). The since-listing window is also
// the 12-month window (no Oct-2025 trading). No IPO-premium months are skipped: the stock listed at Rs219.40 against a Rs217 issue
// price and fell ~21% in its first month, so there was no listing premium to strip out (AETHER/WAAREEENER skipped months only because
// those stocks listed far above their issue price).
// PEERS (match WAAREEENER/PREMIERENE): the two usable listed solar makers (Waaree, Premier) are fewer than three, so the set is widened
// to the capital-goods set at the top of BHEL.ctx.js (read from its text and checked). Vikram Solar (listed Aug-2025) and Saatvik
// Green (Sep-2025) listed 1-3 months before the window starts, so their own medians over it are set inside their IPO-premium months
// (Vikram's P/E started at 87x): sensitivity row only. Websol excluded (loss/turnaround-distorted, as in WAAREEENER).
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'EMMVEE', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'EMMVEE.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'EMMVEE', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2025-11-18', JAN26 = '2026-01-01', APR26 = '2026-04-01', FIVE = '2021-09-30';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), yr = fy => SA.find(a => a.fy === fy);
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26, IPO = C.ipo;

// 0) Peer set: the capital-goods part must match BHEL.ctx.js; the solar part matches WAAREEENER/PREMIERENE
const EE_SET = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE'];
const bhelTxt = fs.readFileSync(path.join(__dirname, 'BHEL.ctx.js'), 'utf8');
const bhelSet = JSON.parse((bhelTxt.match(/const EE_SET = (\[[^\]]*\])/) || [])[1]?.replace(/'/g, '"') || '[]');
if (bhelSet.join() !== EE_SET.join()) throw new Error(`EMMVEE: capital-goods set differs from BHEL.ctx.js: ${bhelSet}`);
const SOLAR = ['WAAREEENER', 'PREMIERENE'], SET = [...SOLAR, ...EE_SET], NEWSOLAR = ['VIKRAMSOLR', 'SAATVIKGL'];
if (D.peers.set.join() !== SET.join()) throw new Error('EMMVEE: deep.json peer set differs');

// 1) Business-line build must sum to model revenue
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'], BLK = ['pv', 'others'];
const blSum = y => BLK.reduce((s, k) => s + BL[y][k], 0);
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`EMMVEE businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 2) throw new Error('EMMVEE FY26 business lines');

// 2) Own one-year-forward P/E on every close since listing (+ the 30-Sep close): price ÷ next full fiscal year's EPS (our FY27-28E;
//    every date in the window falls in FY26 or FY27, so the forward year is always a forecast year)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsRep = {}; const pl = S.tables['profit-loss'];
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const weekly = [...S.charts.price.Price.filter(([d]) => d >= LISTED && d < ASOF), [ASOF, price]]; // daily closes (Screener gives daily for a short history)
const fwd = weekly.map(([d, p]) => [d, Math.round(p / epsRep[fyOf(d)] * 10) / 10]);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, LISTED), OWNJ = stat(fwd, JAN26), OWNA = stat(fwd, APR26);
const fwd27 = price / F.eps[0], fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E (EV/EBITDA) at the 30-Sep close vs their own medians over a window (sector-factor.js)
const ALL = ['EMMVEE', ...SET, ...NEWSOLAR];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const scr = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const SER = { pe: ['pe', 'Price to Earning', 'pe'], ev: ['evEbitda', 'EV Multiple', 'evEbitda'] };
const medFrom = (sym, from, m = 'pe') => { const v = (scr(sym).charts?.[SER[m][0]]?.[SER[m][1]] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = (from, m = 'pe') => Object.fromEntries(ALL.map(s => { const md = medFrom(s, from, m), cur = P[s]?.[SER[m][2]]; return [s, cur && md ? (cur / md - 1) * 100 : null]; }));
const drW = mvF(LISTED), drJ = mvF(JAN26), drA = mvF(APR26), dr5 = mvF(FIVE), evW = mvF(LISTED, 'ev'), evJ = mvF(JAN26, 'ev'), evA = mvF(APR26, 'ev'), ev5 = mvF(FIVE, 'ev');
const medW = Object.fromEntries(ALL.map(s => [s, medFrom(s, LISTED)])), med5 = Object.fromEntries(ALL.map(s => [s, medFrom(s, FIVE)])), medEvW = Object.fromEntries(ALL.map(s => [s, medFrom(s, LISTED, 'ev')]));
const sm = (set, m) => qmed(set.map(s => m[s]));
const sectorW = sm(SET, drW), sectorEv = sm(SET, evW);
const evSec = { J: sm(SET, evJ), A: sm(SET, evA), five: sm(SET, ev5), solar: sm(SOLAR, evW), solar4: sm([...SOLAR, ...NEWSOLAR], evW), cap: sm(EE_SET, evW) };
const peSec = { J: sm(SET, drJ), A: sm(SET, drA), five: sm(SET, dr5), solar: sm(SOLAR, drW), solar4: sm([...SOLAR, ...NEWSOLAR], drW), cap: sm(EE_SET, drW) };
const k = 1 + sectorW / 100;
const shortName = s => ({ EMMVEE: 'Emmvee', WAAREEENER: 'Waaree Energies', PREMIERENE: 'Premier Energies', VIKRAMSOLR: 'Vikram Solar', SAATVIKGL: 'Saatvik Green', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', CUMMINSIND: 'Cummins India', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, JAN26, APR26, FIVE, n0, n1, n2, pc, pc1, half, medOf, qmed, SA, SQ, QL, yr, b, price, shares, mcap, sep, Q1, FY26, IPO,
  EE_SET, SOLAR, NEWSOLAR, SET, BL, YRS, BLK, blSum, fyOf, epsRep, weekly, fwd, stat, OWN, OWNJ, OWNA, fwd27, fwdNow, sepNow, trailEps, trailPe,
  ALL, PEERS, P, drW, drJ, drA, dr5, evW, evJ, evA, ev5, evSec, peSec, medEvW, medW, med5, sectorW, sectorEv, k, shortName };
Object.assign(module.exports, require('./EMMVEE.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('OWN', OWN, 'jan', OWNJ.med, 'apr', OWNA.med, 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe));
  console.log('drW', JSON.stringify(Object.fromEntries(Object.entries(drW).map(([s, v]) => [s, v && +v.toFixed(1)]))), 'W', sectorW.toFixed(2), JSON.stringify(peSec));
  console.log('evW', JSON.stringify(Object.fromEntries(Object.entries(evW).map(([s, v]) => [s, v && +v.toFixed(1)]))), 'EV', sectorEv.toFixed(2), JSON.stringify(evSec));
  console.log('EVS', X.EVS, 'EVJ', X.EVJ.med, 'EVA', X.EVA.med, 'evNow', n1(X.evNow), 'ALTEV', JSON.stringify(X.ALTEV), JSON.stringify(X.altEvTp));
  console.log('MULT', X.MULT, 'ALT', JSON.stringify(X.ALT), JSON.stringify(X.altTp), 'evMULT', X.evMULT, 'ebSep', X.ebSep, 'nc', X.ncSep27, 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp);
}

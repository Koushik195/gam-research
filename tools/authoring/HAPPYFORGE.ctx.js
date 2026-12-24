// Happy Forgings initiation: shared context for the Part B files. Loads the research JSONs and the built model, checks the
// end-market revenue build (CV, farm, industrials, off-highway, PV) against model revenue, reconciles other income, and
// derives the P/E and EV/EBITDA multiples once (house rule, PLAYBOOK §4 and §7c). Recently listed (27-Dec-2023): own
// forward-P/E median from 1-Jul-2024 (first six months after listing left out, EMCURE/LATENTVIEW practice) x the
// auto-component peers' move against their own medians over the SAME window (BELRISE, HYUNDAI, ANTHEM precedent).
// PEER SET: the auto-component set of the Uno Minda / Motherson / Bosch / Belrise initiations (deep.json peers.set),
// Happy Forgings itself out; BHARATFORG (exceptional-charge-distorted TTM EPS) and GABRIEL (P/E series from May-2024;
// kept out for consistency with every auto-component report) excluded. Forgers (RKFORGE, CRAFTSMAN, CIEINDIA) are a
// reference sub-set (sensitivity row). syncBuild() writes revenue growth from the build into assumptions.json;
// syncMultiples() writes the derived multiples (EPS does not depend on them, so one pass converges). As of 30-Sep-2026.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HAPPYFORGE', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HAPPYFORGE.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'HAPPYFORGE', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2023-12-27', FROM = '2024-07-01', R12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q);
const Q1 = C.q1fy27, b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E

// 1) End-market build vs model revenue
const SEGS = ['cv', 'farm', 'industrial', 'offHighway', 'pv'];
const SEGN = { cv: 'Commercial vehicles', farm: 'Farm equipment', industrial: 'Industrials', offHighway: 'Off-highway', pv: 'Passenger vehicles' };
function runBuild(BL) {
  const cur = { ...BL.base }; let prev = SEGS.reduce((t, k) => t + cur[k], 0); const out = [];
  for (let i = 0; i < 3; i++) { SEGS.forEach(k => (cur[k] *= 1 + BL.growth[k][i] / 100)); const rev = SEGS.reduce((t, k) => t + cur[k], 0);
    out.push({ y: ['FY27E', 'FY28E', 'FY29E'][i], ...Object.fromEntries(SEGS.map(k => [k, cur[k]])), rev, growth: (rev / prev - 1) * 100 }); prev = rev; }
  return out;
}
const BL = AS.build, bld = runBuild(BL), base26 = SEGS.reduce((t, k) => t + BL.base[k], 0);
bld.forEach((r, i) => { r.gap = (F.sales[i] / r.rev - 1) * 100; });
const assertBuild = () => { if (Math.abs(base26 - A.sales[b]) > 2) throw new Error(`HAPPYFORGE build base ${base26} vs FY26 ${A.sales[b]}`);
  bld.forEach((r, i) => { if (Math.abs(r.gap) > 0.3) throw new Error(`HAPPYFORGE build check ${r.y}: revenue ${n0(F.sales[i])} vs ${n0(r.rev)}. Run syncBuild().`); }); };
const share = k => bld.map(r => r[k] / r.rev * 100);

// 2) Other income vs the run-rate (FY26, Q1FY27 x4, four quarters to Jun-26)
const QO = M.quarterly.otherIncome, ttmOI = QO.slice(-4).reduce((s, x) => s + x, 0);
const oiCheck = { fy27: F.otherIncome[0], q1x4: QO.at(-1) * 4, ttm: ttmOI, fy26: A.otherIncome[b] };
const assertOi = () => { if (F.otherIncome[0] < 0.9 * oiCheck.ttm || F.otherIncome[0] > 1.1 * oiCheck.q1x4) throw new Error(`HAPPYFORGE other income FY27E ${F.otherIncome[0]} off the run-rate`); };
const liquid0 = (A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base, net0 = liquid0 - A.borrowings[b];

// 3) Forward P/E on EVERY weekly close since listing (forwardSeries keeps every 5th point), plus the 30-Sep close.
//    Next full fiscal year's EPS: actual (FY24-26), then ours (FY27E for Apr-Sep 2026).
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsBy = {}; A.labels.forEach((l, i) => { if (A.eps[i]) epsBy[2000 + +l.slice(2)] = A.eps[i]; }); F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const px = S.charts.price.Price.filter(([d]) => d >= LISTED && d <= ASOF); if (px.at(-1)[0] < ASOF) px.push([ASOF, price]);
const fwdPe = px.map(([d, p]) => [d, Math.round(p / epsBy[fyOf(d)] * 10) / 10]);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: medOf(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwdPe, FROM), PEL = stat(fwdPe, LISTED), PE12 = stat(fwdPe, R12), PEIPO = stat(fwdPe, LISTED, '2024-06-30'), PE25 = stat(fwdPe, '2025-04-01', '2026-03-31'), POST = stat(fwdPe, '2026-04-01');
const FMh = forwardMedian('HAPPYFORGE', M, { from: FROM }); // house function (every 5th week): shown as a check
const trough = Object.entries(epsBy).filter(([y, e]) => { const prev = [1, 2, 3].map(k => epsBy[+y - k]).filter(x => x); return prev.length && (e <= 0 || e < Math.max(...prev) / 2); }).map(([y]) => `FY${String(y).slice(2)}`);
const PER = { 2025: 'Dec-23–Mar-24', 2026: 'Apr-24–Mar-25', 2027: 'Apr-25–Mar-26', 2028: 'Apr-26–Sep-26' };
const buckets = [2025, 2026, 2027, 2028].map(fy => { const v = fwdPe.filter(([d]) => fyOf(d) === fy && d >= LISTED).map(x => x[1]); return { fy: `FY${String(fy).slice(2)}${fy > 2026 ? "E" : ""}`, period: PER[fy], eps: epsBy[fy], n: v.length, med: medOf(v), lo: Math.min(...v), hi: Math.max(...v) }; });
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), fwd27 = price / F.eps[0];
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 4) Sector move: auto-component peers' trailing P/E at the 30-Sep close vs their own medians over the same window (primary)
//    and vs five-year medians (shown); Happy Forgings excluded (§7c)
const PEER_SYMS = D.peers.set, FORG = D.peers.forging, EXCL = Object.keys(D.peers.excluded), USED = PEER_SYMS.filter(s => !EXCL.includes(s));
const ALL = [...new Set(['HAPPYFORGE', ...PEER_SYMS, ...FORG])];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const peSeries = sym => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.pe?.['Price to Earning'] || []);
const medFrom = (sym, from) => { const v = peSeries(sym).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? medOf(v) : null; };
const MEDW = Object.fromEntries(ALL.map(s => [s, medFrom(s, FROM)])), MED5 = Object.fromEntries(ALL.map(s => [s, medFrom(s, '2021-09-30')]));
const drW = Object.fromEntries(ALL.map(s => [s, P[s]?.pe && MEDW[s] ? (P[s].pe / MEDW[s] - 1) * 100 : null]));
const dr5 = Object.fromEntries(ALL.map(s => [s, P[s]?.pe && MED5[s] ? (P[s].pe / MED5[s] - 1) * 100 : null]));
const sectorW = medOf(USED.map(s => drW[s])), sectorWAll = medOf(PEER_SYMS.filter(s => drW[s] != null).map(s => drW[s])), sector5 = medOf(USED.map(s => dr5[s]));
const FORG_USED = FORG.filter(s => s !== 'BHARATFORG' && drW[s] != null), sectorForg = medOf(FORG_USED.map(s => drW[s]));
const k = 1 + sectorW / 100, k5 = 1 + sector5 / 100;
const shortName = s => ({ HAPPYFORGE: 'Happy Forgings', UNOMINDA: 'Uno Minda', MOTHERSON: 'Samvardhana Motherson', BOSCHLTD: 'Bosch', SONACOMS: 'Sona BLW', BHARATFORG: 'Bharat Forge', ENDURANCE: 'Endurance Tech', MSUMI: 'Motherson Sumi Wiring', SCHAEFFLER: 'Schaeffler India', TIINDIA: 'Tube Investments', ZFCVINDIA: 'ZF CV Control', GABRIEL: 'Gabriel India', RKFORGE: 'Ramkrishna Forgings', CRAFTSMAN: 'Craftsman Automation', CIEINDIA: 'CIE Automotive' }[s] || s);

// 5) Multiples (nearest half-turn): base = own median x same-window move; bull = no move; bear = own 25th pct x move
const MULT = { base: half(OWN.med * k), bull: half(OWN.med), bear: half(OWN.p25 * k) };
const epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const SENS = { listing: half(PEL.med * k), r12: half(PE12.med * k), five: half(OWN.med * k5), forg: half(OWN.med * (1 + sectorForg / 100)), allPeers: half(OWN.med * (1 + sectorWAll / 100)), mosl: 38, mncl: 37, post: half(POST.med * k), postNoMove: half(POST.med) };
const evHist = (S.charts.evEbitda['EV Multiple'] || []).filter(([d, x]) => d >= FROM && d <= ASOF && x > 0).map(x => x[1]);
const evMed = medOf(evHist), evP25 = [...evHist].sort((x, y) => x - y)[Math.floor(evHist.length * 0.25)];
const ttmEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0), ebitdaSep28 = sep(F.ebitda), rest = ttmEbitda / ebitdaSep28;
const evMULT = { base: half(evMed * k * rest), bull: half(evMed * rest), bear: half(evP25 * k * rest) };

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const epsCagrFwd = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100, salesCagrFwd = (Math.pow(F.sales[2] / A.sales[b], 1 / 3) - 1) * 100;
const epsCagrHist = (Math.pow(A.eps[b] / A.eps[b - 5], 1 / 5) - 1) * 100, salesCagrHist = (Math.pow(A.sales[b] / A.sales[b - 5], 1 / 5) - 1) * 100;

// Street standing on 30-Sep-2026 (latest note per house)
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp)), MO = ST[0], IS = ST[1], MN = ST[2];

const writeIf = (FILE, as, msg) => { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(msg); return true; };
function syncBuild() {
  const FILE = path.join(RD, 'assumptions.json'), as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const g = runBuild(as.build).map(x => Math.round(x.growth * 1000) / 1000);
  if (JSON.stringify(g) === JSON.stringify(as.revenueGrowth)) { console.log('HAPPYFORGE build unchanged'); return false; }
  as.revenueGrowth = g; return writeIf(FILE, as, `HAPPYFORGE build UPDATED: growth ${g}. Re-run node src/model.js HAPPYFORGE.`);
}
function syncMultiples() {
  const FILE = path.join(RD, 'assumptions.json'), as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const pe = as.valuation.blend.methods.find(x => x.key === 'pe'), ev = as.valuation.blend.methods.find(x => x.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(x => a?.[x] === c[x]);
  if (same(pe.multiple, MULT) && same(ev.multiple, evMULT)) { console.log(`HAPPYFORGE multiples unchanged: P/E ${JSON.stringify(MULT)}, EV/EBITDA ${JSON.stringify(evMULT)}`); return false; }
  pe.multiple = MULT; ev.multiple = evMULT;
  return writeIf(FILE, as, `HAPPYFORGE multiples UPDATED: P/E ${JSON.stringify(MULT)}, EV/EBITDA ${JSON.stringify(evMULT)}. Re-run node src/model.js HAPPYFORGE, then node tools/authoring/HAPPYFORGE.js.`);
}

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, FROM, R12, n0, n1, n2, pc, pc1, half, medOf, sd, SA, SQ, QL, Q1, b, price, shares, mcap, sep,
  SEGS, SEGN, BL, bld, base26, assertBuild, share, ttmOI, oiCheck, assertOi, liquid0, net0, fyOf, epsBy, fwdPe, OWN, PEL, PE12, PEIPO, PE25, POST, FMh, trough, buckets, fwdNow, sepNow, fwd27, trailEps, trailPe,
  PEER_SYMS, FORG, FORG_USED, EXCL, USED, PEERS, P, MEDW, MED5, drW, dr5, sectorW, sectorWAll, sector5, sectorForg, k, k5, shortName,
  MULT, epsSep, SENS, evMed, evP25, evMULT, ttmEbitda, ebitdaSep28, rest, BM, mv, rating, buyBelow, sellAbove, epsCagrFwd, salesCagrFwd, epsCagrHist, salesCagrHist, ST, medTp, MO, IS, MN, syncBuild, syncMultiples };

if (require.main === module) {
  console.log('build', bld.map(r => `${r.y} ${n0(r.rev)} ${n1(r.growth)}% gap ${r.gap.toFixed(2)}`).join(' | '), 'base26', base26, 'oi', oiCheck, 'liquid0', liquid0, 'net0', net0);
  console.log('OWN', OWN, 'PEL', PEL.med, 'PE12', PE12.med, 'PEIPO', PEIPO.med, 'POST', POST, 'FMh', FMh.median, FMh.medianAll, FMh.troughYears, 'trough', trough, buckets.map(x => `${x.fy}:${n1(x.med)}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe));
  console.log('drW', USED.map(s => `${s} ${n1(drW[s])}`).join(', '), '| excl', EXCL.map(s => `${s} ${drW[s] == null ? 'na' : n1(drW[s])}`).join(', '), '| forg', FORG.map(s => `${s} ${drW[s] == null ? 'na' : n1(drW[s])}`).join(', '), '| sectorW', n1(sectorW), 'all', n1(sectorWAll), 'five', n1(sector5), 'forg', n1(sectorForg), 'own', n1(drW.HAPPYFORGE));
  console.log('MULT', MULT, 'SENS', SENS, 'ev', evMed, evP25, rest.toFixed(3), evMULT, 'epsSep', epsSep, 'tp', V.tp, 'upside', n1(V.upside), rating, 'medTp', medTp, 'buy<', buyBelow, 'sell>', sellAbove);
}

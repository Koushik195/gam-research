// GAIL (India) initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis). Standalone accounts
// (GAIL.patch.js points the model at the standalone Screener fetch).
//
// ===== METHOD (IOC template, adapted to a company whose listed stakes are worth ~2.5x their book) ==================
// Primary: sum of the parts on EV/EBITDA, as the street values GAIL (MOSL, Emkay; Geojit on PBIT): segment EBITDA on
//   Sep-28E (½ FY28E + ½ FY29E) × one derived multiple, less net debt at Sep-27E (investments at book inside), plus the
//   listed stakes at the 30-Sep-2026 close less 20% (PLAYBOOK §7c) minus their book value already inside net debt.
// Multiple: GAIL's own ONE-YEAR-FORWARD CORE EV/EBITDA since Apr-2021, every weekly close: core EV = market value +
//   borrowings (incl. leases) − cash − listed stakes at that week's market value less 20% − unlisted investments at
//   the latest published book (the same deduction the SOTP adds back, so the multiple prices only the operating
//   business); EBITDA = next full year's standalone operating profit (Screener; our FY27E/FY28E for recent dates).
//   Trough years (forward EBITDA below half the highest of the previous three) left out: FY23.
// Sector move: EV/EBITDA analogue of the house factor: gas set (PETRONET, IGL, MGL, ATGL) trailing EV/EBITDA at the
//   30-Sep-2026 close vs five-year medians, excluding GAIL, GSPL (merged, no 30-Sep price) and GUJENERGY (distorted by
//   the May-2026 GSPC-group merger). Base = own median × (1 + move); bull = own median; bear = 25th pct × (1 + move).
// =================================================================================================================
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GAIL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), S = rd('screener-standalone.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GAIL.json'), 'utf8'));
const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), A26 = yr('FY26'), Q1 = SG.quarterly[0];
const price = M.price.last, sh = C.shares.count, mcap = price * sh, ps = v => v / sh;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const at = (ser, d) => { let v = null; for (const [x, p] of ser) { if (x <= d) v = p; else break; } return v; };
const SEGK = ['ngt', 'lpgt', 'mkt', 'pc', 'lhc', 'oth'];
const SEGN = { ngt: 'Gas transmission', lpgt: 'LPG transmission', mkt: 'Gas marketing', pc: 'Petrochemicals', lhc: 'LPG & liquid hydrocarbons', oth: 'Other (city gas, E&P, power)' };

// 1) Transmission build (volume × tariff) vs the model's segment
const NB = AS.ngtBuild;
const ngtBuild = F.years.map((y, i) => ({ y, vol: NB.vol[i], tariff: NB.tariff[i], rev: NB.vol[i] * 365 * NB.tariff[i] / 10, mRev: F.seg.ngt.revenue[i], mE: F.seg.ngt.adjEbitda[i] }));
ngtBuild.forEach(r => { if (Math.abs(r.mRev / r.rev - 1) > 0.002) throw new Error(`GAIL transmission build check failed ${r.y}: model ${n0(r.mRev)} vs build ${n0(r.rev)}`); });

// 2) Listed stakes at the 30-Sep-2026 close; China Gas (HKEX) at its AR FY26 implied market value
const INV = C.investments, LST = INV.listed.filter(s => s.sym !== 'GIPCL');
const PXS = Object.fromEntries(LST.map(s => [s.sym, scr(s.sym).charts.price.Price]));
const mar26 = s => at(PXS[s], '2026-03-31');
const chinaGasMv = INV.quotedMarketMar26 - INV.listed.find(s => s.sym === 'ONGC').bookMar26 - INV.listed.find(s => s.sym === 'GIPCL').bookMar26 - ['PETRONET', 'IGL', 'MGL'].reduce((t, s) => t + LST.find(x => x.sym === s).sharesCr * mar26(s), 0);
const STK = [...INV.listed.map(s => ({ ...s, px: CL[s.sym], mv: s.sharesCr * CL[s.sym] })), { sym: 'CHINAGAS', name: 'China Gas Holdings (HKEX)', sharesCr: INV.chinaGas.sharesCr, pct: INV.chinaGas.pct, type: 'Associate (at cost)', bookMar26: INV.chinaGas.bookMar26, px: null, mv: chinaGasMv }];
const listedMv = STK.reduce((t, s) => t + s.mv, 0), listedBook = INV.quotedBookMar26, unlistedBook = INV.unlistedTotalMar26;
const DISC = { base: 20, bull: 20, bear: 30 };
const reval = Object.fromEntries(Object.entries(DISC).map(([c, d]) => [c, listedMv * (1 - d / 100) - listedBook]));

// 3) Own one-year-forward core EV/EBITDA since Apr-2021 (every weekly close), trough years left out
const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], cashS = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents'];
const opBy = {}, bsBy = {}, epsBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) { opBy[+p.slice(-4)] = pl.rows['Operating Profit'][i]; epsBy[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; } });
F.years.forEach((y, i) => { opBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const ONGCSH = LST.find(s => s.sym === 'ONGC').sharesCr, OTHERQBOOK = listedBook - INV.listed.find(s => s.sym === 'ONGC').bookMar26; // associates at cost + GIPCL + China Gas
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) { const y = +p.slice(-4); const ongcFv = ONGCSH * at(PXS.ONGC, `${y}-03-31`); bsBy[y] = { debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: cashS[p], unl: bs.rows.Investments[i] - ongcFv - OTHERQBOOK }; } });
bsBy[2026].unl = unlistedBook; // AR FY26 aggregate unquoted (net of impairment)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const bsAt = d => bsBy[d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1];
const trough = (by, fy) => { const pk = Math.max(by[fy - 1], by[fy - 2], by[fy - 3]); return !(by[fy] > 0) || by[fy] < 0.5 * pk; };
const stakesAt = d => LST.reduce((t, s) => t + s.sharesCr * (d === ASOF ? CL[s.sym] : at(PXS[s.sym], d)), 0);
const weekly = S.charts.price.Price.filter(([d]) => d >= FROM && d <= ASOF);
if (weekly[weekly.length - 1][0] !== ASOF) weekly.push([ASOF, price]);
const evRows = weekly.map(([d, p]) => { const q = bsAt(d), fy = fyOf(d), L = stakesAt(d); const ev = p * sh + q.debt - q.cash - L * (1 - DISC.base / 100) - INV.chinaGas.bookMar26 - q.unl, evBook = p * sh + q.debt - q.cash - q.inv; return { d, fy, p, ev, m: ev / opBy[fy], mBook: evBook / opBy[fy], t: trough(opBy, fy) }; });
const evKept = evRows.filter(r => !r.t), evVals = evKept.map(r => r.m);
const OWN = { med: pct(evVals, 0.5), p25: pct(evVals, 0.25), p75: pct(evVals, 0.75), n: evKept.length, all: pct(evRows.map(r => r.m), 0.5), book: pct(evKept.map(r => r.mBook), 0.5) };
const evTroughFy = [...new Set(evRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const evNow = evRows[evRows.length - 1];
const evByFy = Object.fromEntries([...new Set(evRows.map(r => r.fy))].map(fy => [`FY${String(fy).slice(2)}`, { med: medOf(evRows.filter(r => r.fy === fy).map(r => r.m)), eb: opBy[fy], n: evRows.filter(r => r.fy === fy).length, trough: trough(opBy, fy) }]));

// 4) Sector move (EV/EBITDA and P/E) vs five-year medians, at the 30-Sep-2026 close
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded).filter(s => s !== 'GAIL'), USED = SET.filter(s => !EXCL.includes(s)), WIDE = D.peers.widened;
const ALLP = ['GAIL', ...SET, ...WIDE];
const PEERS = peersAsOf(ALLP, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => scr(sym).charts?.[ch]?.[k] || [];
const med5 = (sym, ch, k) => medOf(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= '2021-09-30' && x > 0).map(x => x[1]));
const EVMED5 = Object.fromEntries(ALLP.map(s => [s, med5(s, 'evEbitda', 'EV Multiple')]));
const PEMED5 = Object.fromEntries(ALLP.map(s => [s, med5(s, 'pe', 'Price to Earning')]));
const evMove = Object.fromEntries(ALLP.map(s => [s, P[s]?.evEbitda && EVMED5[s] ? (P[s].evEbitda / EVMED5[s] - 1) * 100 : null]));
const peMove = Object.fromEntries(ALLP.map(s => [s, P[s]?.pe && PEMED5[s] ? (P[s].pe / PEMED5[s] - 1) * 100 : null]));
const sectorMv = medOf(USED.map(s => evMove[s])), k = 1 + sectorMv / 100;
const SENSMV = { withGujEnergy: medOf([...USED, 'GUJENERGY'].map(s => evMove[s])), wide: medOf([...USED, ...WIDE].map(s => evMove[s])), cgd: medOf(D.peers.subsets.cgd.map(s => evMove[s])), pe: medOf(USED.map(s => peMove[s])) };
const shortName = s => ({ GAIL: 'GAIL', PETRONET: 'Petronet LNG', IGL: 'IGL', MGL: 'MGL', ATGL: 'Adani Total Gas', GUJENERGY: 'Gujarat Energy', GSPL: 'GSPL', ONGC: 'ONGC', OIL: 'Oil India', IOC: 'Indian Oil', BPCL: 'BPCL', COALINDIA: 'Coal India', RELIANCE: 'Reliance', MRPL: 'MRPL', CHENNPETRO: 'Chennai Petroleum', HINDPETRO: 'HPCL' }[s] || s);

// 5) Multiples (nearest half-turn)
const MULT = { base: half(OWN.med * k), bull: half(OWN.med), bear: half(OWN.p25 * k) };

// 6) P/E cross-check on standalone EPS before exceptional items (FY25 LNG-supplier settlement), every weekly close
const EXC_EPS = { 2025: 2440.03 * (1 - 0.2517) / sh };
const epsAdj = Object.fromEntries(Object.entries(epsBy).map(([y, v]) => [y, v - (EXC_EPS[y] || 0)]));
const peRowsOf = by => weekly.map(([d, p]) => ({ d, fy: fyOf(d), m: p / by[fyOf(d)], t: trough(by, fyOf(d)) }));
const peRows = peRowsOf(epsAdj), peKept = peRows.filter(r => !r.t);
const PEOWN = { med: pct(peKept.map(r => r.m), 0.5), p25: pct(peKept.map(r => r.m), 0.25), n: peKept.length, rep: pct(peRowsOf(epsBy).filter(r => !r.t).map(r => r.m), 0.5) };
const peTroughFy = [...new Set(peRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const kPe = 1 + SENSMV.pe / 100, PEMULT = { base: half(PEOWN.med * kPe), bull: half(PEOWN.med), bear: half(PEOWN.p25 * kPe) };
let FM = null; try { FM = forwardMedian('GAIL', M); } catch { FM = null; } // house function reads the consolidated screener.json: reference only

// Valuation outputs, street
const BM = V.blend?.methods || [], mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const ebSep = sep(F.ebitda), segSep = Object.fromEntries(SEGK.map(s => [s, sep(F.seg[s].adjEbitda)]));
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, withTp = ST.filter(s => s.tp), medTp = medOf(withTp.map(s => s.tp));
const fwdEvNow = (mcap + A.borrowings[A.labels.length - 1] - A.cash[A.labels.length - 1] - listedMv * (1 - DISC.base / 100) - unlistedBook) / F.ebitda[1];
const fwdPe = price / F.eps[1];

module.exports = { fs, path, ROOT, RD, C, D, SG, S, M, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, n0, n1, pc, pc1, half, medOf, pct, SA, yr, A26, Q1, price, sh, mcap, ps, sep, SEGK, SEGN,
  ngtBuild, STK, listedMv, listedBook, unlistedBook, chinaGasMv, DISC, reval, opBy, epsBy, epsAdj, bsBy, evRows, evKept, OWN, evTroughFy, evNow, evByFy,
  SET, EXCL, USED, WIDE, PEERS, P, EVMED5, PEMED5, evMove, peMove, sectorMv, k, SENSMV, shortName, MULT, peRows, PEOWN, peTroughFy, kPe, PEMULT, FM,
  BM, mv, SP, ebSep, segSep, rating, buyBelow, sellAbove, ruleText, ST, withTp, medTp, fwdEvNow, fwdPe, CL };

if (require.main === module) {
  console.log('ngt build', ngtBuild.map(r => `${r.y} ${n0(r.rev)}/${n0(r.mRev)}`).join(' '));
  console.log('stakes', STK.map(s => `${s.sym} ${n0(s.mv)}`).join(' '), 'total', n0(listedMv), 'book', n0(listedBook), 'reval', JSON.stringify(Object.fromEntries(Object.entries(reval).map(([c, v]) => [c, Math.round(v)]))));
  console.log('bsBy', Object.entries(bsBy).filter(([y]) => y >= 2020).map(([y, q]) => `${y}: debt ${q.debt} cash ${q.cash} inv ${q.inv} unl ${Math.round(q.unl)}`).join(' | '));
  console.log('OWN', JSON.stringify(OWN), 'trough', evTroughFy, 'now', n1(evNow.m), 'fwdEvNow', n1(fwdEvNow));
  console.log('evByFy', JSON.stringify(evByFy));
  console.log('moves EV', USED.map(s => `${s} ${n1(evMove[s])}`).join(', '), '| sector', n1(sectorMv), 'sens', JSON.stringify(SENSMV), '| GAIL ev', n1(evMove.GAIL));
  console.log('MULT', JSON.stringify(MULT), 'PEOWN', JSON.stringify(PEOWN), 'trough', peTroughFy, 'PEMULT', JSON.stringify(PEMULT), 'FM', FM && n1(FM.median));
  console.log('TP', V.tp, 'upside', V.upside && n1(V.upside), rating, 'medTp', medTp, 'fwdPe', n1(fwdPe), 'segSep', JSON.stringify(segSep));
}

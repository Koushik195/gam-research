// Gujarat Energy (formerly Gujarat Gas) initiation: shared context (as of 30-Sep-2026, Q1FY27 basis). Standalone accounts.
//
// ===== METHOD ======================================================================================================
// Primary: sum of the parts on EV/EBITDA, as every broker with a standing target values the company. Segment EBITDA on
//   Sep-28E (½ FY28E + ½ FY29E), plus net cash and investments at Sep-27E, unlisted investments at 0.8x book (MOSL).
// Gas trading at the brokers' median multiple (4.5x); E&P and wind at the midpoint of PL and BOBCAPS.
// City gas multiple = what our own share price has implied on EVERY daily close since the pipeline shares were separated
//   (record date 2-Jul-2026), one year forward (FY28E), after taking out cash, investments, trading, E&P and wind at the
//   same values the target uses. PLAYBOOK §4: own median from Apr-2021 "or from listing / demerger if later" (VAML and
//   TMPV precedents), × the gas set's EV/EBITDA move OVER THE SAME WINDOW (windows shorter than five years, §7c).
// Flagged alternative (regime break): old Gujarat Gas's own forward EV/EBITDA since Apr-2021, × the five-year set move.
// =================================================================================================================
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'GUJENERGY', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), PXD = rd('price-daily.json').Price;
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GUJENERGY.json'), 'utf8'));
const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', SPLIT = '2026-07-02', FROM = '2021-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN'), n1 = v => (Math.round(v * 10) / 10).toFixed(1), n2 = v => v.toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`, pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2;
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), A26 = yr('FY26'), A25 = yr('FY25'), QS = SG.quarterly;
const price = M.price.last, sh = C.shares.count, mcap = price * sh, ps = v => v / sh, sep = a => (a[1] + a[2]) / 2;
if (Math.abs(F.shares / sh - 1) > 0.001) throw new Error(`GUJENERGY share count ${F.shares} vs ${sh}`);

// 1) City gas build check
const CB = AS.cgdBuild;
const build = F.years.map((y, i) => ({ y, vol: CB.vol[i], real: CB.real[i], mgn: CB.margin[i], rev: CB.vol[i] * 36.5 * CB.real[i], e: CB.vol[i] * 36.5 * CB.margin[i], mRev: F.seg.cgd.revenue[i], mE: F.seg.cgd.adjEbitda[i] }));
build.forEach((r, i) => { if (Math.abs(r.mRev / r.rev - 1) > 0.002 || Math.abs(r.mE / r.e - 1) > 0.002) throw new Error(`city gas build ${r.y}`); const s = Object.values(CB.parts).reduce((t, p) => t + p[i], 0); if (Math.abs(s - r.vol) > 0.02) throw new Error(`volume parts ${r.y}: ${s}`); });

// 2) Cash and investments at 31-Mar-2026
const NC = C.netCash, INV = C.investments;
const netCash26 = NC.cashScreener + NC.gsfsDeposits + NC.otherBankDeposits - NC.leases;
const invVal = 0.8 * INV.book + INV.other;

// 3) Own implied city gas multiple, every daily close since 2-Jul-2026 (forward year FY28E)
const P0 = AS.valuation.parts, mult = nm => P0.find(p => p.name === nm).multiple;
const TRX = mult('Gas trading'), EPX = mult('Oil & gas production'), WX = mult('Wind power');
const e28 = k => F.seg[k].adjEbitda[1], un28 = -F.unalloc[1];
const cgdX = (p, t = TRX.base, inv = invVal, nc = netCash26) => (p * sh - nc - inv - t * e28('trd') - EPX.base * e28('ep') - WX.base * e28('wind')) / (e28('cgd') - un28);
const daily = PXD.filter(([d]) => d >= SPLIT && d <= ASOF).map(([d, p]) => ({ d, p: d === ASOF ? price : p, m: cgdX(d === ASOF ? price : p), co: ((d === ASOF ? price : p) * sh - netCash26 - invVal) / F.ebitda[1], pe: (d === ASOF ? price : p) / F.eps[1] }));
daily.forEach(r => { r.lab = `${+r.d.slice(8)} ${['Jul', 'Aug', 'Sep'][+r.d.slice(5, 7) - 7]}`; });
const q3 = k => ({ med: medOf(daily.map(r => r[k])), p25: pct(daily.map(r => r[k]), 0.25), p75: pct(daily.map(r => r[k]), 0.75), n: daily.length });
const OWN = q3('m'), OWNCO = q3('co'), PEOWN = q3('pe'), now = daily[daily.length - 1], pxMed = medOf(daily.map(r => r.p));

// 4) Peer moves: same window (2-Jul to 30-Sep-2026) and five years
const USED = D.peers.set.filter(s => !D.peers.excluded[s]), EXCL = D.peers.excluded;
const PEERS = peersAsOf(USED, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const med = (s, ch, k, from) => medOf((scr(s).charts?.[ch]?.[k] || []).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const mv = (from, pe) => Object.fromEntries(USED.map(s => [s, ((pe ? P[s].pe : P[s].evEbitda) / med(s, ...(pe ? ['pe', 'Price to Earning'] : ['evEbitda', 'EV Multiple']), from) - 1) * 100]));
const EVMED5 = Object.fromEntries(USED.map(s => [s, med(s, 'evEbitda', 'EV Multiple', '2021-09-30')])), EVMEDW = Object.fromEntries(USED.map(s => [s, med(s, 'evEbitda', 'EV Multiple', SPLIT)]));
const evW = mv(SPLIT), peW = mv(SPLIT, 1), ev5 = mv('2021-09-30'), pe5 = mv('2021-09-30', 1);
const mOf = o => medOf(Object.values(o)), cgdOf = o => medOf(D.peers.subsets.cgd.map(s => o[s]));
const MV = { w: mOf(evW), peW: mOf(peW), y5: mOf(ev5), pe5: mOf(pe5), cgdW: cgdOf(evW), cgd5: cgdOf(ev5) };
const shortName = s => ({ GAIL: 'GAIL', PETRONET: 'Petronet LNG', IGL: 'IGL', MGL: 'MGL', ATGL: 'Adani Total Gas' }[s] || s);

// 5) Multiples (nearest half-turn). Bull = own median, no move; bear = 25th percentile × move.
const MULT = { base: half(OWN.med * (1 + MV.w / 100)), bull: half(OWN.med), bear: half(OWN.p25 * (1 + MV.w / 100)) };
const PEMULT = { base: half(PEOWN.med * (1 + MV.peW / 100)), bull: half(PEOWN.med), bear: half(PEOWN.p25 * (1 + MV.peW / 100)) };

// 6) Alternative window: old Gujarat Gas (a pure city gas company), own forward EV/EBITDA since Apr-2021, weekly closes.
//    Prices are re-based for the pipeline separation (Screener scales them by ~0.868); 68.84 cr shares; net cash = standalone
//    cash less leases and debt at the last reported year-end; forward EBITDA = old Gujarat Gas actuals, then city gas.
const OLD = { eb: { 2022: 2103, 2023: 2422, 2024: 1904, 2025: 1880, 2026: 1900, 2027: F.seg.cgd.adjEbitda[0], 2028: F.seg.cgd.adjEbitda[1] }, nc: { 2020: 612 - 2055, 2021: 319 - 983, 2022: 21 - 629, 2023: 681 - 152, 2024: 926 - 150, 2025: 1642 - 150 }, f: 0.8678, sh: C.shares.old };
const fyF = d => { const y = +d.slice(0, 4), m = +d.slice(5, 7); return m >= 4 ? y + 2 : y + 1; };
const oldRows = scr('GUJENERGY').charts.price.Price.filter(([d]) => d >= FROM && d <= '2026-04-30').map(([d, p]) => { const y = +d.slice(0, 4), b = OLD.nc[d.slice(5) >= '05-30' ? y : y - 1]; return { d, p: p / OLD.f, fy: fyF(d), m: (p / OLD.f * OLD.sh - b) / OLD.eb[fyF(d)] }; });
const oq = r => ({ med: medOf(r.map(x => x.m)), p25: pct(r.map(x => x.m), 0.25), n: r.length });
const OWN21 = oq(oldRows), OWN21A = oq(oldRows.filter(r => r.d <= '2024-08-30')), OWN12 = oq(oldRows.filter(r => r.d >= '2025-05-01'));
const X21 = half(OWN21.med * (1 + MV.y5 / 100)), X12 = half(OWN12.med * (1 + MV.y5 / 100));

// 7) Target under other inputs (same parts, same rounding as the engine)
const nc27 = (F.treasury[0] + F.treasury[1]) / 2, seg = k => sep(F.seg[k].adjEbitda), un = -sep(F.unalloc);
const tpOf = ({ c = MULT.base, t = TRX.base, invX = 0.8, dCash = 0, dCgd = 0, dTrd = 0, all = null } = {}) => {
  const ops = all ? all * (sep(F.ebitda) + dCgd + dTrd) : c * (seg('cgd') + dCgd - un) + t * (seg('trd') + dTrd) + EPX.base * seg('ep') + WX.base * seg('wind');
  const raw = (ops + nc27 - (1 - invX) * INV.book + dCash) / sh, tp = Math.round(raw / 5) * 5;
  return { raw, tp, up: (tp / price - 1) * 100, r: ratingFor((tp / price - 1) * 100) };
};
const BM = V.blend.methods, mvl = k => BM.find(m => m.key === k), SP = (V.sotp || {}).parts || [];
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp)), ebSep = sep(F.ebitda);

module.exports = { fs, path, ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, SPLIT, n0, n1, n2, pc, pc1, half, medOf, pct, SA, yr, A25, A26, QS, price, sh, mcap, ps, sep, build, CB, netCash26, invVal, INV, NC,
  TRX, EPX, WX, cgdX, daily, OWN, OWNCO, PEOWN, now, pxMed, USED, EXCL, P, EVMED5, EVMEDW, evW, peW, ev5, pe5, MV, shortName, MULT, PEMULT, oldRows, OWN21, OWN21A, OWN12, X21, X12, nc27, seg, un, tpOf, BM, mvl, SP, rating, buyBelow, sellAbove, ruleText, ratingFor, ST, medTp, ebSep };

if (require.main === module) {
  console.log('netCash26', n0(netCash26), 'invVal', n0(invVal), 'nc27', n0(nc27), 'mcap', n0(mcap));
  console.log('OWN', OWN, 'CO', OWNCO, 'PE', PEOWN, 'now', now, 'pxMed', pxMed);
  console.log('MV', MV, 'evW', evW, 'peW', peW, 'ev5', ev5); console.log('MULT', MULT, 'PEMULT', PEMULT);
  console.log('OLD', OWN21, OWN21A, OWN12, X21, X12);
  const s = (n, o) => { const r = tpOf(o); console.log(n.padEnd(44), r.raw.toFixed(1), r.tp, pc1(r.up), r.r); };
  s('base', {}); s(`since 2021 ${X21}x`, { c: X21 }); s(`last 12m ${X12}x`, { c: X12 }); s('5y move', { c: half(OWN.med * (1 + MV.y5 / 100)) }); s('cgd 5y move', { c: half(OWN.med * (1 + MV.cgd5 / 100)) }); s('cgd 7.5', { c: 7.5 }); s('cgd 10', { c: 10 });
  s('trade 4', { t: 4 }); s('trade 7', { t: 7 }); s('whole co', { all: half(OWNCO.med * (1 + MV.w / 100)) }); s('inv 1x', { invX: 1 }); s('inv 0', { invX: 0 }); s('cash -25%', { dCash: -0.25 * (nc27 - INV.book - INV.other) }); s('refund+losses', { dCash: 1378 }); s('vedanta+tax', { dCash: -2889 });
  console.log('rating', rating, V.tp, pc1(V.upside), 'buyBelow', buyBelow, 'sellAbove', sellAbove, 'med street', medTp);
}

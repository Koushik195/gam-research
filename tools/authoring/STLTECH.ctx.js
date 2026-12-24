// Sterlite Technologies initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// PEER SET: matches the telecom-equipment / optical-fibre set at the top of HFCL.ctx.js (published 4-Dec-2026; TEJASNET
// matched it): VINDHYATEL, POLYCAB, KEI, FINCABLES (FINCABLES read from research/screener-consolidated.json, as the FINCABLES
// note in WORK-SPLIT asks). STLTECH is itself. HFCL excluded as distorted (TEJASNET.ctx.js treatment: its earnings broke upward
// and it re-rated from Apr-2026); HFCL included is a sensitivity row. TEJASNET, ITI, AKSHOPTFBR loss-makers; BIRLACABLE trough.
// METHOD: the street's disclosed method is EV/EBITDA (Nuvama: 15x Mar-28E EBITDA in its 1-May-2026 note; CLSA undisclosed), so
// the primary is EV/EBITDA on Sep-28E EBITDA, built as an engine SOTP so that the Rs1,874 cr of QIP and warrant cash that is not
// in the FY26 balance sheet can enter as a cited adjustment line. P/E and DCF are cross-checks.
// WINDOW: STL lost money in FY24 (EPS -1.28) and FY25 (-2.52); FY26 (EPS 1.15) was the first full profit year, and Q1FY27 EPS
// (4.03) alone was 3.5x FY26. That is the 24-Nov turnaround case. Settled practice (PAYTM, DELHIVERY): the own window starts on
// 1 April after the first full recovery year = 1-Apr-2026, every weekly close, paired with the peers' move over the same
// window. The demerger (record date 24-Apr-2025) would start the window earlier (PLAYBOOK §4); it is a sensitivity row, as is
// the house forwardMedian since Apr-2021 (trough years excluded).
// EV at each weekly close = price x diluted shares + net debt: Mar-26 balance sheet (borrowings Rs1,942 cr less cash Rs323 cr and
// investments Rs467 cr = Rs1,152 cr per Screener), less the Rs373.7 cr due on the promoter warrants (counted in the shares from
// 30-Mar-2026), and from 3-Jul-2026 (QIP allotment) plus 2.57 cr shares and less Rs1,500 cr. Forward = next full fiscal year's
// operating EBITDA (our FY28E for Apr-Sep 2026).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'STLTECH', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'STLTECH.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'STLTECH', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', BREAK = '2026-04-01', L12 = '2025-10-01', DEMERGE = '2025-04-25', POSTQ1 = '2026-07-24', QIPD = '2026-07-03';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q);
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26;
const ADJ = 1874; // Rs cr: QIP Rs1,500 cr (Jul-2026) + Rs373.725 cr due on the promoter warrants
const PRYS = Math.round(101.25 * 86.9 / 10); // US$101.25 mn at Rs86.9/US$ (FY26 revenue Rs4,745 cr / US$546 mn, AR FY26 highlights)

// 1) Segment build checks
const SEG = F.seg, KEYS = ['onb', 'dig', 'elim'];
F.years.forEach((y, i) => {
  const r = KEYS.reduce((s, k) => s + SEG[k].revenue[i], 0), e = KEYS.reduce((s, k) => s + SEG[k].adjEbitda[i], 0);
  if (Math.abs(r - F.sales[i]) > 1) throw new Error(`STLTECH segment revenue ${y}`);
  if (Math.abs(e - AS.unallocated[i] - F.ebitda[i]) > 1) throw new Error(`STLTECH EBITDA build ${y}`);
});
const fy26Seg = SA.find(r => r.fy === 'FY26'); if (Math.abs(fy26Seg.onbRev + fy26Seg.digRev + fy26Seg.elimRev - A.sales[b]) > 2) throw new Error('STLTECH FY26 segment sum');
const segM = k => SEG[k].adjEbitda.map((e, i) => e / SEG[k].revenue[i] * 100);

// 2) Own one-year-forward EV/EBITDA and P/E on every weekly close
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const ebBy = {}, epsBy = {}; A.labels.forEach((l, i) => { ebBy[2000 + +l.slice(2)] = A.ebitda[i]; epsBy[2000 + +l.slice(2)] = S.tables['profit-loss'].rows['EPS in Rs'][S.tables['profit-loss'].periods.indexOf('Mar 20' + l.slice(2))]; });
epsBy[2026] = 1.15; // reported basic (the model's FY26 EPS is pro forma on diluted shares)
F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const nd = { 2025: 1926 - 468 - 90, 2026: 1942 - 323 - 467 }; // Screener: borrowings less cash less investments
// latest 31-March balance sheet before the date; warrants counted (with their Rs373.7 cr) from allotment; QIP from 3-Jul-2026
const capAt = d => d >= QIPD ? { sh: 56.07, nd: nd[2026] - ADJ } : d >= '2026-03-30' ? { sh: 53.50, nd: nd[2026] - 373.7 } : { sh: 48.80, nd: nd[2025] };
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF);
const evSeries = from => weekly.filter(([d]) => d >= from).map(([d, p]) => { const c = capAt(d); return [d, Math.round((p * c.sh + c.nd) / ebBy[fyOf(d)] * 10) / 10]; });
const peSeries = from => weekly.filter(([d]) => d >= from).map(([d, p]) => [d, epsBy[fyOf(d)] > 0 ? Math.round(p / epsBy[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null);
const stat = s => { const v = s.map(x => x[1]).sort((a, c) => a - c); return { med: qmed(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const evB = evSeries(BREAK), peB = peSeries(BREAK), evD = evSeries(DEMERGE), evQ = evSeries(POSTQ1);
const EVB = stat(evB), PEB = stat(peB), EVD = stat(evD), EVQ = stat(evQ);
const FM = forwardMedian('STLTECH', M); // house P/E since Apr-2021 (sensitivity)

// 3) Sector move: peers' multiples at the 30-Sep close vs their own medians over the same window
const SET = D.peers.set, USED = D.peers.used, EXCL = Object.keys(D.peers.excluded);
const PEERS = peersAsOf(['STLTECH', ...SET], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const pfile = s => path.join(ROOT, 'data', 'raw', s, s === 'FINCABLES' ? 'research/screener-consolidated.json' : 'screener.json');
const PS = Object.fromEntries(SET.filter(s => fs.existsSync(pfile(s))).map(s => [s, JSON.parse(fs.readFileSync(pfile(s), 'utf8'))]));
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const lastAt = (a, d) => { const x = (a || []).filter(([t, v]) => t <= d && v != null); return x.length ? x.at(-1)[1] : null; };
const curM = (s, key, name) => { const Sx = PS[s]; const w = lastAt(Sx.charts.price.Price, ASOF), v = lastAt(Sx.charts[key][name], ASOF); return v * (closes[s] ? closes[s] / w : 1); };
const moveOf = (s, key, name, from) => { const Sx = PS[s]; if (!Sx) return null; const v = (Sx.charts[key]?.[name] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); const m = qmed(v), c = curM(s, key, name); return m && c > 0 ? { cur: c, med: m, mv: (c / m - 1) * 100 } : null; };
const MV = {};
for (const [tag, key, name] of [['ev', 'evEbitda', 'EV Multiple'], ['pe', 'pe', 'Price to Earning']]) for (const [w, from] of [['b', BREAK], ['5', FIVE], ['12', L12]]) MV[tag + w] = Object.fromEntries(SET.map(s => [s, moveOf(s, key, name, from)]));
const setMove = (tbl, names) => qmed(names.map(s => tbl[s]?.mv).filter(x => x != null));
const sector = setMove(MV.evb, USED), sectorPe = setMove(MV.peb, USED);
const subsets = { five: setMove(MV.ev5, USED), twelve: setMove(MV.ev12, USED), withHfcl: setMove(MV.evb, [...USED, 'HFCL']), cables: setMove(MV.evb, ['POLYCAB', 'KEI', 'FINCABLES']), telecom: MV.evb.VINDHYATEL.mv };
const k = 1 + sector / 100, kPe = 1 + sectorPe / 100;
const shortName = s => ({ STLTECH: 'Sterlite Technologies', HFCL: 'HFCL', TEJASNET: 'Tejas Networks', AKSHOPTFBR: 'Aksh Optifibre', ITI: 'ITI', VINDHYATEL: 'Vindhya Telelinks', BIRLACABLE: 'Birla Cable', POLYCAB: 'Polycab India', KEI: 'KEI Industries', FINCABLES: 'Finolex Cables' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, BREAK, L12, DEMERGE, POSTQ1, n0, n1, n2, pc, pc1, half, medOf, qmed, SA, SQ, QL, b, price, shares, mcap, sep, Q1, FY26, ADJ, PRYS,
  SEG, KEYS, segM, fyOf, ebBy, epsBy, weekly, evB, peB, evD, evQ, EVB, PEB, EVD, EVQ, FM, SET, USED, EXCL, PEERS, P, MV, sector, sectorPe, subsets, k, kPe, shortName };
Object.assign(module.exports, require('./STLTECH.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('seg margins', KEYS.map(s => `${s} ${segM(s).map(n1).join('/')}`).join(' | '), 'dep', F.dep.map(n0));
  console.log('EVB', EVB, 'PEB', PEB, 'EVD', EVD.med, 'EVQ', EVQ.med, 'house PE', FM.median, FM.troughYears);
  for (const t of Object.keys(MV)) console.log(t, Object.entries(MV[t]).map(([s, v]) => `${s} ${v ? n1(v.mv) : '-'}`).join(', '));
  console.log('sector', n2(sector), 'pe', n2(sectorPe), JSON.stringify(Object.fromEntries(Object.entries(subsets).map(([a, v]) => [a, v == null ? null : +v.toFixed(1)]))));
  console.log('MULT', X.MULT, 'peMULT', X.peMULT, 'ALT', X.ALT, 'ebSep', n0(X.ebSep.base), 'epsSep', n2(X.epsSep.base), 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp, 'DCFX', X.DCFX);
}

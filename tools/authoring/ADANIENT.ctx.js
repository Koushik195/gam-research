// Adani Enterprises initiation: shared context for the Part B files. Loads the research JSONs, the built model and the
// valuation derivations (ADANIENT.val.js), checks the segment bridge, and computes sensitivities and our own DCF once.
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const { forwardMedian } = require('./valuation-blend');
const VAL = require('./ADANIENT.val');
const SY = require('./ADANIENT.sync');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ADANIENT', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ADANIENT.json'), 'utf8'));
const SCR = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'ADANIENT', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const lk = v => `₹${(v / 1e5).toFixed(2)} lakh cr`;
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const { medOf, half, MULT } = VAL;
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), yr = fy => SA.find(a => a.fy === fy);
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = half FY28E + half FY29E
const seg = k => F.seg[k];
const KEYS = ['apt', 'anil', 'ms', 'irm', 'cu', 'road', 'oth'];
const SEGNAME = { apt: 'Airports', anil: 'ANIL', ms: 'Mining services', irm: 'IRM (coal trading)', cu: 'Copper', road: 'Roads', oth: 'Others + other income' };

// 1) bridge: company EBITDA (sum of segments) − other income inside it = model (Screener) EBITDA
const coEbitda = F.years.map((_, i) => KEYS.reduce((s, k) => s + seg(k).adjEbitda[i], 0));
F.years.forEach((y, i) => { if (Math.abs(coEbitda[i] - AS.unallocated[i] - F.ebitda[i]) > 1) throw new Error(`ADANIENT EBITDA bridge ${y}`); });
if (Math.abs(A.sales.at(-1) - AS.segments.reduce((s, x) => s + x.base, 0)) > 1) throw new Error('ADANIENT FY26 revenue bridge');

// 2) SOTP pieces and sensitivities
const SP = V.sotp.parts, part = re => SP.find(p => re.test(p.name)), val = re => part(re).value;
const E = Object.fromEntries(['apt', 'anil', 'ms', 'irm', 'cu', 'road'].map(k => [k, sep(seg(k).adjEbitda)]));
const SEGRE = { apt: /^Airports/, anil: /^New energy/, ms: /^Mining services/, irm: /^Integrated resources/, cu: /^Copper/, road: /^Roads/ };
const MINRE = /outside shareholders/, K = SY.K;
const FIXED = SP.filter(p => !Object.values(SEGRE).some(re => re.test(p.name)) && !MINRE.test(p.name)).reduce((s, p) => s + p.value, 0);
const OTH = val(/^Commercial mining/), DC = val(/^Data centres/);
const aptMin = m => -K.APT_OUT * (E.apt * m - K.APT_DEBT);
// Equity value per share at any set of multiples / fixed-value overrides (Sep-28E EBITDA, our net debt)
const sotpAt = (o = {}) => {
  const m = k => o[k] ?? MULT[k].base;
  const ev = ['apt', 'anil', 'ms', 'irm', 'cu', 'road'].reduce((s, k) => s + E[k] * m(k), 0);
  const fixed = FIXED + ((o.oth ?? 1) - 1) * OTH + (o.dc != null ? o.dc - DC : 0) + (o.extra || 0);
  return Math.round((ev + aptMin(m('apt')) + fixed) / shares);
};
const netClaims = ['net debt at Sep-27E', 'lease liabilities', 'Jaiprakash deferred'].reduce((s, t) => s + SP.find(p => p.name.includes(t)).value, 0);
const B = SY.bridge(M, AS);
const aahlPost = K.AAHL_RAISE / K.AAHL_STAKE; // post-money equity value of AAHL implied by the Sep-2026 round
const aptTxnMult = (aahlPost - K.AAHL_RAISE + K.APT_DEBT) / E.apt; // pre-money equity + airport debt, on our Sep-28E EBITDA

// 3) own DCF: the engine's FCFF rows (consolidated, incl. the other businesses) with our claims at Mar-27E
const ke = V.ke, w = V.wacc / 100, g = V.terminalGrowth / 100;
const dcfRows = V.rows;
const dcfClaims = -B.mar27 - K.LEASES - K.JAL_DEFERRED + K.JAL_COST + K.DC_BOOK + aptMin(MULT.apt.base) * 0; // minorities sit in the tax line
const dcfAt = (ww, gg) => { const pv = dcfRows.reduce((s, r, k) => s + r.fcff / Math.pow(1 + ww, k + 0.5), 0); const tv = dcfRows.at(-1).fcff * (1 + gg) / (ww - gg) / Math.pow(1 + ww, dcfRows.length); return { pv, tv, ev: pv + tv, eq: pv + tv + dcfClaims, ps: (pv + tv + dcfClaims) / shares * Math.pow(1 + ke / 100, 0.5) }; };
const DCF = dcfAt(w, g), dcfTp = Math.round(DCF.ps / 10) * 10;
const dcfSens = { ws: [-1, -0.5, 0, 0.5, 1].map(x => V.wacc + x), gs: [-1, -0.5, 0, 0.5, 1].map(x => V.terminalGrowth + x) };
dcfSens.grid = dcfSens.ws.map(ww => dcfSens.gs.map(gg => Math.round(dcfAt(ww / 100, gg / 100).ps / 10) * 10));

// 4) own multiples history (cross-checks): forward P/E on reported EPS (house function) and on EPS before exceptional items
const FM = forwardMedian('ADANIENT', M), peM = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple;
const pl = SCR.tables['profit-loss'], schN = SCR.schedules['profit-loss']['Net Profit'];
const epsEx = {}; pl.periods.forEach((p, i) => { if (!/^Mar \d{4}$/.test(p)) return; const y = +p.slice(-4), pfe = schN['Profit for EPS'][p], ex = schN['Exceptional items AT'][p], eps = pl.rows['EPS in Rs'][i]; if (pfe && eps) epsEx[y] = (pfe - (ex || 0)) / (pfe / eps); });
epsEx[2026] = (9339 - 6819) / 129.15; epsEx[2027] = F.eps[0]; // FY26 on reported weighted shares; FY27 = our forecast
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const exSeries = SCR.charts.price.Price.filter(([d]) => d >= '2021-04-01' && d <= ASOF).map(([d, px]) => [d, px / epsEx[fyOf(d)]]).filter(([, x]) => x > 0 && isFinite(x));
const FMex = { median: medOf(exSeries.map(x => x[1])), n: exSeries.length };
const mv = key => V.blend.methods.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const impliedPe = V.tp / sep(F.eps), impliedEv = (V.tp * shares + B.sep27 + K.LEASES) / sep(coEbitda);
const mktEv = mcap + B.sep27 + K.LEASES, mktEvE = mktEv / sep(coEbitda);

// 5) street as it stood on 30-Sep-2026
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp));
const SMO = VAL.STREET, mofslDc = 799313 / 10; // MOSL's data-centre EV (₹ cr)
const streetMult = sotpAt({ apt: SMO.apt, anil: SMO.anil, ms: SMO.irmms, irm: SMO.irmms, road: SMO.road, cu: SMO.cu, dc: mofslDc, oth: 0 });
const streetAt = { 'Motilal Oswal': streetMult };

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, pc, pc1, lk, shortDate, medOf, half, SA, SQ, QL, yr, price, shares, mcap, sep, seg, KEYS, SEGNAME,
  coEbitda, SP, part, val, E, MULT, FIXED, OTH, DC, sotpAt, aptMin, netClaims, B, K, VAL, SY, aahlPost, aptTxnMult, dcfRows, dcfClaims, DCF, dcfTp, dcfSens, ke, FM, FMex, peM, mv, rating, buyBelow, sellAbove, impliedPe, impliedEv, mktEv, mktEvE,
  ST, medTp, streetAt, streetMult, mofslDc };

if (require.main === module) {
  console.log('tp', V.tp, rating, 'upside', n1(V.upside), 'bull/bear', SC.bull.tp, SC.bear.tp, 'E', JSON.stringify(Object.fromEntries(Object.entries(E).map(([k, v]) => [k, Math.round(v)]))));
  console.log('check sotpAt base', sotpAt(), 'vs', Math.round(V.sotp.equity / shares), 'streetMult', streetMult, 'aahlPost', n0(aahlPost), 'aptTxnMult', n1(aptTxnMult), 'at txn', sotpAt({ apt: aptTxnMult }));
  console.log('DCF', dcfTp, 'pv', n0(DCF.pv), 'tv', n0(DCF.tv), 'claims', n0(dcfClaims), 'FM', FM.median?.toFixed(1), FM.troughYears, 'FMex', n1(FMex.median), FMex.n, 'PE', mv('pe').value.toFixed(0), JSON.stringify(Object.fromEntries(Object.entries(epsEx).map(([k, v]) => [k, +v.toFixed(1)]))));
  console.log('medTp', medTp, 'buyBelow', buyBelow, 'sellAbove', sellAbove, 'impliedPe', n1(impliedPe), 'impliedEv', n1(impliedEv), 'mkt EV/EBITDA Sep-28E', n1(mktEvE), 'netClaims', n0(netClaims), 'bridge', JSON.stringify(B));
  console.log('fcff', dcfRows.map(r => Math.round(r.fcff)).join(' '));
}

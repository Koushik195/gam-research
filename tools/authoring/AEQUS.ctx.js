// Aequs initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis). Consolidated.
//
// PRIMARY METHOD: EV/EBITDA on Sep-28E EBITDA (½ FY28E + ½ FY29E). The only broker method disclosed that uses a multiple is
//   JM Financial's EV/EBITDA (26x FY30E discounted back, 26-May-2026); Nuvama uses a DCF (our cross-check); IIFL does not
//   disclose. P/E cannot be used: the group is loss-making in FY26 and FY27E and barely profitable in FY28E.
// WINDOW (recently-listed rule): listed 10-Dec-2025. The listing month is skipped (MEESHO, listed the same day, used 1-Jan-2026
//   to 30-Sep-2026); every daily close in the window (~185 points). One-year-forward = next full fiscal year (FY27E for Jan-Mar 2026,
//   FY28E from April), as in PINELABS.ctx.js. EV = price x 67.07 cr shares + net debt: Mar-26 (₹239 cr) until the Q1 results,
//   Jun-26 (₹373 cr) from 29-Jul-2026. Since-listing and from-1-Apr-2026 windows are sensitivity rows.
// PEER SET: the settled defence/aerospace DEF_SET (HAL.ctx.js), as for DATAPATTNS; moves over the same window. The street's
//   aerospace suppliers, JM's EMS names and JM's full eight-name set are sensitivity rows (deep.json peers).
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { DEF_SET } = require('./HAL.ctx');
const { buildForecast } = require('../../src/forecast');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AEQUS', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AJ = rd('assumptions.json');
const MRAW = fs.readFileSync(path.join(ROOT, 'data', 'models', 'AEQUS.json'), 'utf8'), M = JSON.parse(MRAW);
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'AEQUS', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2025-12-10', FROM = '2026-01-01', APR = '2026-04-01', Q1DATE = '2026-07-29', ISSUE = 124;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const SA = SG.annual, SQ = SG.quarterly, sa = fy => SA.find(r => r.fy === fy), sq = q => SQ.find(r => r.q === q);
const b = A.labels.length - 1; // FY26
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26, BS = C.balanceMar26, J = C.jun26, G = C.guidance, W = C.warrants;
const segE = k => F.seg?.[k]?.ebitda || null;

// 1) Treasury: Mar-26 (cash + investments − borrowings incl. leases) reproduces the engine's opening point
const treas0 = (A.cash[b] || 0) + (A.investments[b] || 0) - (A.borrowings[b] || 0);
if (Math.abs(-treas0 - BS.netDebt) > 1.5) throw new Error(`AEQUS net debt Mar-26 ${treas0} vs ${BS.netDebt}`);
F.years.forEach((y, i) => { if (Math.abs((AS.otherIncome?.[i] || 0) - F.otherIncome[i]) > 0.5) throw new Error(`AEQUS other income ${y}`); });

// 2) Own one-year-forward EV/EBITDA and EV/Sales on every daily close
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const ebitdaBy = {}, salesBy = {};
A.labels.forEach((l, i) => { ebitdaBy[2000 + +l.slice(2)] = A.ebitda[i]; salesBy[2000 + +l.slice(2)] = A.sales[i]; });
F.years.forEach((y, i) => { ebitdaBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; salesBy[2000 + +y.slice(2, 4)] = F.sales[i]; });
const px = S.charts.price.Price.filter(([d]) => d >= LISTED && d <= ASOF); if (px.at(-1)[0] < ASOF) px.push([ASOF, price]);
const ndAt = d => d >= Q1DATE ? J.netDebt : BS.netDebt;
const evAt = (p, d = ASOF) => p * shares + ndAt(d);
const fwdEv = px.map(([d, p]) => [d, Math.round(evAt(p, d) / ebitdaBy[fyOf(d)] * 10) / 10]);
const fwdEvs = px.map(([d, p]) => [d, Math.round(evAt(p, d) / salesBy[fyOf(d)] * 100) / 100]);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: medOf(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const EVW = stat(fwdEv, FROM), EVL = stat(fwdEv, LISTED), EVA = stat(fwdEv, APR), EVQ4 = stat(fwdEv, FROM, '2026-03-31');
const EVSW = stat(fwdEvs, FROM);
const ebitdaSep = sep(F.ebitda), salesSep = sep(F.sales), pickTreas = sep(F.treasury);
const evNow = evAt(price), evSepNow = evNow / ebitdaSep, evFy28Now = evNow / F.ebitda[1], evFy29Now = evNow / F.ebitda[2], evsSepNow = evNow / salesSep;
const pxAll = px.map(x => x[1]), hi = Math.max(...pxAll), lo = Math.min(...pxAll), pxAt = d => px.filter(([x]) => x <= d).at(-1)[1];

// 3) Sector move: peers' trailing multiple at the 30-Sep close vs their own medians over the same window (Screener weekly series)
const PS = D.peers, USED = DEF_SET.filter(s => PS.used.includes(s)), SENS = PS.sensitivity, EXCL = Object.keys(PS.excluded);
if (USED.length !== PS.used.length) throw new Error('AEQUS peer set differs from DEF_SET');
const ALLS = ['AEQUS', ...new Set([...USED, ...SENS])].filter(s => fs.existsSync(path.join(ROOT, 'data', 'raw', s, 'screener.json')));
const PEERS = peersAsOf(ALLS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const SER = {}; const ser = (sym, ch, key) => ((SER[sym] ||= JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'))).charts?.[ch]?.[key] || []);
const win = (sym, from, ch, key) => ser(sym, ch, key).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]);
const medFrom = (sym, from, ch, key) => { const v = win(sym, from, ch, key); return v.length ? medOf(v) : null; };
const maxFrom = (sym, from, ch, key) => { const v = win(sym, from, ch, key); return v.length ? Math.max(...v) : null; };
const lastAt = (sym, ch, key) => ser(sym, ch, key).filter(([d, x]) => d <= ASOF && x > 0).at(-1)?.[1] ?? null;
const mv = (from, ch, key, cur) => Object.fromEntries(ALLS.map(s => { const m = medFrom(s, from, ch, key), c = cur(s); return [s, c > 0 && m ? (c / m - 1) * 100 : null]; }));
const evMv = mv(FROM, 'evEbitda', 'EV Multiple', s => P[s]?.evEbitda), evMvL = mv(LISTED, 'evEbitda', 'EV Multiple', s => P[s]?.evEbitda), evMvA = mv(APR, 'evEbitda', 'EV Multiple', s => P[s]?.evEbitda);
const msMv = mv(FROM, 'mcapSales', 'Market Cap to Sales', s => lastAt(s, 'mcapSales', 'Market Cap to Sales'));
const evMed = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FROM, 'evEbitda', 'EV Multiple')]));
const peMax = Object.fromEntries(ALLS.map(s => [s, maxFrom(s, FROM, 'pe', 'Price to Earning')]));
const md = (set, m = evMv) => medOf(set.filter(s => m[s] != null).map(s => m[s]));
const secEv = md(USED), kEv = 1 + secEv / 100, secMs = md(USED, msMv), kMs = 1 + secMs / 100;
const SUB = { aero: md(PS.aero), ems: md(PS.ems), jm: md(PS.jm), listed: md(USED, evMvL), apr: md(USED, evMvA) };
const shortName = s => ({ AEQUS: 'Aequs', HAL: 'HAL', BEL: 'BEL', BDL: 'Bharat Dynamics', MAZDOCK: 'Mazagon Dock', GRSE: 'GRSE', SOLARINDS: 'Solar Industries', MIDHANI: 'Mishra Dhatu', AZAD: 'Azad Engineering', PTCIL: 'PTC Industries', MTARTECH: 'MTAR Technologies', UNIMECH: 'Unimech Aerospace', DATAPATTNS: 'Data Patterns', DIXON: 'Dixon', KAYNES: 'Kaynes', AMBER: 'Amber Enterprises', SYRMA: 'Syrma SGS', AVALON: 'Avalon Technologies' }[s] || s);

// 4) Multiples (nearest half-turn): base = own median x same-window move; bull = no move; bear = 25th percentile x move
const evMULT = { base: half(EVW.med * kEv), bull: half(EVW.med), bear: half(EVW.p25 * kEv) };
const evsMULT = { base: half(EVSW.med * kMs), bull: half(EVSW.med), bear: half(EVSW.p25 * kMs) };
const tpEv = m => Math.round((m * ebitdaSep + pickTreas) / shares / 5) * 5;
const ALT = { listed: half(EVL.med * (1 + SUB.listed / 100)), apr: half(EVA.med * (1 + SUB.apr / 100)), aero: half(EVW.med * (1 + SUB.aero / 100)), ems: half(EVW.med * (1 + SUB.ems / 100)),
  jm: half(EVW.med * (1 + SUB.jm / 100)), now: half(evSepNow) };

// 5) Sensitivities the engine cannot carry: working capital at the company's 125 days; the promoter warrants
const OWC_ALT = Math.round(G.nwcDays / 365 * 1000) / 10; // ~34% of revenue
const alt = (() => { const as = JSON.parse(JSON.stringify(AJ)); as.owcPctOfSales = OWC_ALT; const out = buildForecast(JSON.parse(MRAW), as); return out; })();
const tpOwc = Math.round((evMULT.base * ebitdaSep + sep(alt.F.treasury)) / shares / 5) * 5, dcfOwc = alt.dcf.perShare, treasOwc = sep(alt.F.treasury);
const wCr = W.count / 1e7, wTp = tp => Math.round((tp * shares + W.amountCr) / (shares + wCr) / 5) * 5;

const BM = V.blend.methods, mvM = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const ST = D.street.brokers, latest = ST.filter(s => s.latest && s.tp), medTp = medOf(latest.map(s => s.tp));
const sb = n => ST.filter(s => s.broker.startsWith(n)).at(-1);
const streetMultAt = tp => (tp * shares - pickTreas) / ebitdaSep; // what a target implies on our Sep-28E EBITDA

module.exports = { ROOT, RD, C, D, SG, AJ, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, FROM, APR, Q1DATE, ISSUE, n0, n1, n2, pc, pc1, half, medOf, SA, SQ, sa, sq, b, price, shares, mcap, sep,
  Q1, FY26, BS, J, G, W, segE, treas0, fyOf, ebitdaBy, salesBy, px, fwdEv, fwdEvs, EVW, EVL, EVA, EVQ4, EVSW, ebitdaSep, salesSep, pickTreas, evNow, evSepNow, evFy28Now, evFy29Now, evsSepNow,
  hi, lo, pxAt, PS, USED, SENS, EXCL, ALLS, PEERS, P, evMv, evMvL, evMvA, msMv, evMed, peMax, secEv, kEv, secMs, kMs, SUB, shortName, evMULT, evsMULT, tpEv, ALT,
  OWC_ALT, tpOwc, dcfOwc, treasOwc, wCr, wTp, BM, mvM, rating, buyBelow, sellAbove, ST, latest, medTp, sb, streetMultAt };

if (require.main === module) {
  console.log('treas0', n0(treas0), 'EVW', EVW, 'EVQ4', EVQ4.med, 'EVA', EVA.med, EVA.n, 'EVL', EVL.med, 'EVSW', EVSW, 'now', n1(evSepNow), n1(evFy28Now), n1(evFy29Now), 'evs', n2(evsSepNow), 'hi/lo', hi, lo);
  console.log('evMv', JSON.stringify(Object.fromEntries(Object.entries(evMv).map(([s, v]) => [s, v && +v.toFixed(1)]))));
  console.log('msMv', JSON.stringify(Object.fromEntries(Object.entries(msMv).map(([s, v]) => [s, v && +v.toFixed(1)]))), 'peMax', JSON.stringify(peMax));
  console.log('secEv', secEv.toFixed(2), 'secMs', secMs.toFixed(2), 'SUB', JSON.stringify(Object.fromEntries(Object.entries(SUB).map(([k, v]) => [k, +v.toFixed(2)]))));
  console.log('evMULT', evMULT, 'evsMULT', evsMULT, 'ALT', ALT, 'tpALT', Object.fromEntries(Object.entries(ALT).map(([k, m]) => [k, tpEv(m)])), 'sepE', n0(ebitdaSep), 'pickTreas', n0(pickTreas), 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, 'methods', BM.map(m => [m.key, Math.round(m.value)]), 'scen', SC.bull.tp, SC.bear.tp);
  console.log('owc', OWC_ALT, 'tpOwc', tpOwc, 'dcfOwc', Math.round(dcfOwc), 'treasOwc', n0(treasOwc), 'wTp', wTp(V.tp), 'streetMult', latest.map(s => [s.broker, n1(streetMultAt(s.tp))]));
}

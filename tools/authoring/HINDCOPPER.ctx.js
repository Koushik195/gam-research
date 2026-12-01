// Hindustan Copper initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis). Loads the research
// JSONs and the built model, checks the business-line build (MIC tonnes x LME x USD/INR x realisation factor, royalty %, cash
// cost per tonne) against model revenue and EBITDA, checks the other-income build, and derives the multiples once.
// Method (non-ferrous set and method fixed at the top of HINDALCO.ctx.js; NATIONALUM and HINDZINC follow it; HINDCOPPER is
// excluded from its own set):
//   Own ONE-YEAR-FORWARD EV/EBITDA on every weekly close since Apr-2021 (EV = price x shares (FY25 profit / EPS = 96.7 cr; the
//   Apr-2021 QIP closed on 12-Apr, so only the first close is affected) + borrowings - cash - investments from the last March
//   balance sheet published by then (results by end-May); EBITDA = Screener operating profit of the next full fiscal year;
//   our FY27E/FY28E for recent dates). Trough years (forward EBITDA below half the best of the prior three) are left out.
//   Sector move: HINDALCO, HINDZINC, NATIONALUM trailing EV/EBITDA at the 30-Sep-2026 close vs five-year medians (VAML: no
//   history). Base = own median x (1 + move); bull = own median; bear = own 25th percentile x (1 + move); nearest half-turn.
//   P/E cross-check: house forwardMedian (reported EPS, trough years out) x the same peers' P/E move.
//   Regime break (1-Dec decision): the post-Apr-2024 window is a sensitivity row; the turnaround rule does not apply (no
//   loss or near-zero forward EBITDA/EPS inside the window).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const { lineAt, base } = require('./HINDCOPPER.build');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HINDCOPPER', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HINDCOPPER.json'), 'utf8'));
const S = scr('HINDCOPPER');
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const b = A.labels.length - 1; // FY26
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const SA = SG.annual, SQ = SG.quarterly, BL = AS.build;

// 1) Business-line build vs model revenue and EBITDA
const B0 = base(BL);
const bld = F.years.map((y, i) => { const l = lineAt(BL, i); return { y, ...l, gap: (F.sales[i] / l.rev - 1) * 100, gapE: (F.ebitda[i] / l.ebitda - 1) * 100 }; });
bld.forEach(r => { if (Math.abs(r.gap) > 0.3 || Math.abs(r.gapE) > 0.3) throw new Error(`HINDCOPPER build check failed ${r.y}: revenue gap ${r.gap.toFixed(2)}%, EBITDA gap ${r.gapE.toFixed(2)}%`); });
if (Math.abs(B0.rev - A.sales[b]) > 1 || Math.abs(B0.ebitda - A.ebitda[b]) > 1) throw new Error('HINDCOPPER FY26 base does not match Screener');

// 2) Other income: treasury yield on opening net treasury + built non-treasury items; reconcile to FY26 and TTM
const tre0 = (A.cash[b] || 0) + (A.investments[b] || 0) - (A.borrowings[b] || 0);
const oiRows = []; { let open = tre0; F.years.forEach((y, i) => { const tInt = AS.treasuryYield[i] / 100 * Math.max(open, 0);
  oiRows.push({ y, open, tInt, nonT: AS.otherIncome[i], total: F.otherIncome[i] }); open = F.treasury[i]; }); }
oiRows.forEach(r => { if (Math.abs(r.tInt + r.nonT - r.total) > 2) throw new Error(`HINDCOPPER other-income check ${r.y}`); });
const ttmOI = M.quarterly.otherIncome.slice(-4).reduce((s, x) => s + x, 0), q1OI = M.quarterly.otherIncome.slice(-1)[0];

// 3) Own forward EV/EBITDA (weekly, HINDALCO.ctx.js construction)
const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], cs = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents'];
const op = {}, np = {}, eps = {}, bsy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) { const y = +p.slice(-4); op[y] = pl.rows['Operating Profit'][i]; np[y] = pl.rows['Net Profit'][i]; eps[y] = pl.rows['EPS in Rs'][i]; } });
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && +p.slice(-4) <= 2026) bsy[+p.slice(-4)] = { debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: cs[p] }; });
F.years.forEach((y, i) => { op[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const nSh = np[2025] / eps[2025];
const bsAt = d => bsy[d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1];
const troughE = fy => { const pk = Math.max(...[1, 2, 3].map(j => op[fy - j]).filter(v => v != null)); return !(op[fy] > 0) || op[fy] < 0.5 * pk; };
const px = S.charts.price.Price.filter(([d]) => d >= FROM && d < ASOF); px.push([ASOF, price]);
const evRows = px.map(([d, p]) => { const fy = fyOf(d), q = bsAt(d), ev = p * nSh + q.debt - q.cash - q.inv; return { d, fy, p, ev, m: ev / op[fy], t: troughE(fy) }; });
const stats = v => ({ med: medOf(v), p25: pct(v, 0.25), p75: pct(v, 0.75), n: v.length });
const OWN = stats(evRows.filter(r => !r.t).map(r => r.m));
const OWN_H = stats(evRows.filter(r => !r.t && r.d <= '2025-03-31').map(r => r.m)); // forward years all reported
const OWN_POST = stats(evRows.filter(r => !r.t && r.d >= '2024-04-01').map(r => r.m)); // after the 2024 re-rating (regime-break sensitivity)
const evTroughs = [...new Set(evRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const evSeries = evRows.filter(r => !r.t).map(r => [r.d, Math.round(r.m * 100) / 100]);
const evByFy = {}; evRows.forEach(r => (evByFy[`FY${String(r.fy).slice(2)}`] ||= []).push(r.m));
const evNowFy28 = (mcap - tre0) / F.ebitda[1], evNowSep = (mcap - sep(F.treasury)) / sep(F.ebitda), peNowFy28 = price / F.eps[1];
const FM = forwardMedian('HINDCOPPER', M);

// 4) Sector move: trailing EV/EBITDA (and P/E) at the 30-Sep close vs five-year medians (HINDALCO.ctx.js construction)
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = SET.filter(s => !EXCL.includes(s)), WIDE = D.peers.widened, EXTRA = Object.keys(D.peers.notInSet);
const ALLP = ['HINDCOPPER', ...USED, ...EXTRA, ...WIDE];
const PEERS = peersAsOf([...ALLP, ...EXCL], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const med5 = (s, ch, kk) => pct((scr(s).charts?.[ch]?.[kk] || []).filter(([d, x]) => d <= ASOF && d >= '2021-09-30' && x > 0).map(x => x[1]), 0.5);
const EVMED5 = Object.fromEntries(ALLP.map(s => [s, med5(s, 'evEbitda', 'EV Multiple')])), PEMED5 = Object.fromEntries(ALLP.map(s => [s, med5(s, 'pe', 'Price to Earning')]));
const evMv = Object.fromEntries(ALLP.map(s => [s, P[s]?.evEbitda > 0 && EVMED5[s] ? (P[s].evEbitda / EVMED5[s] - 1) * 100 : null]));
const peMv = Object.fromEntries(ALLP.map(s => [s, P[s]?.pe > 0 && PEMED5[s] ? (P[s].pe / PEMED5[s] - 1) * 100 : null]));
const evMove = medOf(USED.map(s => evMv[s])), peMove = medOf(USED.map(s => peMv[s])), kEv = 1 + evMove / 100, kPe = 1 + peMove / 100;
const sens = { withVedl: medOf([...USED, ...EXTRA].map(s => evMv[s])), wide: medOf([...USED, ...WIDE].map(s => evMv[s])), wideNoVedl: medOf(WIDE.map(s => evMv[s])) };
const shortName = s => ({ HINDCOPPER: 'Hindustan Copper', NATIONALUM: 'NALCO', HINDALCO: 'Hindalco', HINDZINC: 'Hindustan Zinc', VAML: 'Vedanta Aluminium', VEDL: 'Vedanta', JSWSTEEL: 'JSW Steel', TATASTEEL: 'Tata Steel', JINDALSTEL: 'Jindal Steel', SAIL: 'SAIL', JSL: 'Jindal Stainless', LLOYDSME: 'Lloyds Metals', NMDC: 'NMDC', COALINDIA: 'Coal India' }[s] || s);

// 5) Multiples (nearest half-turn)
const MULT = { base: half(OWN.med * kEv) }; MULT.bull = Math.max(MULT.base, half(OWN.med)); MULT.bear = half(OWN.p25 * kEv);
const peMULT = { base: half(FM.median * kPe) }; peMULT.bull = Math.max(peMULT.base, half(FM.median)); peMULT.bear = half(pct(FM.series.map(x => x[1]), 0.25) * kPe);
const ebitdaSep = sep(F.ebitda), ncSep = sep(F.treasury), epsSep = sep(F.eps);
const evAt = x => Math.round((x * ebitdaSep + ncSep) / shares); // value per share at a given multiple
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, STALE = D.street.stale, medTp = medOf(ST.map(s => s.tp)), AR = ST.find(s => s.broker === 'Anand Rathi'), HD = STALE.find(s => /HDFC/.test(s.broker));

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, BL, ASOF, ASOF_TXT, FROM, n0, n1, n2, pc, pc1, half, pct, medOf, b, price, shares, mcap, sep, SA, SQ,
  B0, bld, tre0, oiRows, ttmOI, q1OI, evRows, OWN, OWN_H, OWN_POST, evTroughs, evSeries, evByFy, op, evNowFy28, evNowSep, peNowFy28, FM, nSh,
  SET, EXCL, USED, WIDE, EXTRA, PEERS, P, EVMED5, PEMED5, evMv, peMv, evMove, peMove, kEv, kPe, sens, shortName,
  MULT, peMULT, ebitdaSep, ncSep, epsSep, evAt, BM, mv, rating, buyBelow, sellAbove, ST, STALE, medTp, AR, HD };

if (require.main === module) {
  console.log('build', bld.map(r => [r.y, Math.round(r.rev), Math.round(r.ebitda), Math.round(r.rsT), r.gap.toFixed(2), r.gapE.toFixed(2)]), 'base', JSON.stringify(B0));
  console.log('OI', oiRows.map(r => [r.y, Math.round(r.open), Math.round(r.tInt), r.nonT, Math.round(r.total)]), 'ttm', ttmOI, 'q1', q1OI);
  console.log('EV own', OWN, 'H-window', OWN_H, 'post', OWN_POST, 'troughs', evTroughs, 'nSh', nSh);
  console.log('byFy', Object.entries(evByFy).map(([f, v]) => `${f}:${medOf(v).toFixed(2)}(${v.length})`).join(' '), 'now FY28', evNowFy28.toFixed(2), 'Sep28', evNowSep.toFixed(2), 'PE FY28', peNowFy28.toFixed(1));
  console.log('FM', FM.median, FM.medianAll, FM.troughYears, 'moves', USED.map(s => `${s} ev ${evMv[s]?.toFixed(1)} pe ${peMv[s]?.toFixed(1)}`).join(' | '));
  console.log('evMove', evMove.toFixed(2), 'peMove', peMove.toFixed(2), 'sens', JSON.stringify(sens), 'MULT', MULT, 'pe', peMULT);
  console.log('ebitdaSep', Math.round(ebitdaSep), 'ncSep', Math.round(ncSep), 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, 'methods', BM.map(m => [m.key, n1(m.value)]), 'scen', SC.bull.tp, SC.bear.tp);
}

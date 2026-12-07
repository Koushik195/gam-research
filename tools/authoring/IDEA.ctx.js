// Vodafone Idea initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
//
// Method (how the street values Vi: EV/EBITDA on FY28E / Sep-28E, government dues inside net debt; Nomura 14x FY28E,
// Motilal Oswal ~14.3x Sep-28E). Base = Sep-28E EBITDA (½ FY28E + ½ FY29E) × one derived multiple, less net debt at
// Sep-27E, plus the ₹4,730 cr ABG warrant money, on 11,264.3 cr fully diluted shares (IDEA.patch.js).
// EV definition, used the same way for every date since Apr-2021: market value (price × shares outstanding) + ALL
//   borrowings at book (deferred spectrum payment obligations, AGR dues, lease liabilities, bank loans, NCDs) − cash and
//   investments, from the latest 31-March consolidated balance sheet (Screener), adjusted between balance sheets for
//   dated events: (1) 7-Feb-2023: +1,613.3 cr shares to the Government, −₹16,133 cr of dues; (2) 23-Apr-2024: FPO
//   +1,636.4 cr shares, +₹18,000 cr cash; (3) the Mar-2025 conversion of ₹36,950 cr of spectrum dues is already in the
//   Mar-25 balance sheet (shares pending allotment counted from 31-Mar-2025); (4) the AGR remeasurement (−₹55,622 cr) is
//   in the Mar-26 balance sheet as an adjusting event but was only communicated on 30-Apr-2026, so it is added back
//   for 31-Mar to 29-Apr-2026. AGR dues are at book: nominal plus accrued interest until Dec-2025, present value after.
//   Forward EBITDA = the next full year's consolidated operating profit (Screener basis; our FY27E/FY28E for recent
//   dates). Trough years (forward EBITDA below half the best of the previous three) are left out: none for Vi.
// Sector move: telecom set fixed in BHARTIARTL.ctx.js (BHARTIARTL, INDUSTOWER, TATACOMM, RAILTEL); IDEA sits outside
//   it, so it takes the median of all four names (EV/EBITDA, trailing at the 30-Sep-2026 close vs five-year median).
// Regime break (GAM decision 1-Dec-2026): the Dec-2025 Cabinet relief and the Apr-2026 AGR remeasurement changed what
//   is in EV; we publish on the rule (since Apr-2021) and show the post-break window, with the peers' move over the
//   same window, as a sensitivity row.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
// Copied from the top of BHARTIARTL.ctx.js (03-Dec-2026) so this report does not depend on that file's later edits.
const TELECOM_SET = { set: ['BHARTIARTL', 'INDUSTOWER', 'TATACOMM', 'RAILTEL'], excluded: { IDEA: 'Distorted: losses except a one-off Q4FY26 AGR write-back gain; EV moved by government dues relief/equity conversion' }, sensitivityOnly: { BHARTIHEXA: 'Listed 12-Apr-2024: no five-year history' }, widenedWith: { RAILTEL: "Exchange industry 'Telecom - Services' (thin-peer rule)" } };
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'IDEA', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'IDEA.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'IDEA', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', BREAK = '2026-01-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const medI = a => { const s = [...a].sort((x, y) => x - y); const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // as sector-factor.js
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const price = M.price.last, shares = F.shares, SH_OUT = C.shares.outstanding, mcap = price * SH_OUT;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const QS = SG.quarterly, Q1 = QS[QS.length - 1], Q1Y = QS[QS.length - 5];

// 1) Telecom build (average subscribers × blended revenue per user) vs the model
const TB = AS.telecomBuild, bld = F.years.map((y, i) => ({ y, subs: TB.avgSubs[i], rpu: TB.revPerSub[i], rev: TB.avgSubs[i] * TB.revPerSub[i] * 1.2, mRev: F.sales[i] }));
bld.forEach(r => { if (Math.abs(r.mRev / r.rev - 1) > 0.005) throw new Error(`IDEA build check failed ${r.y}: model revenue ${n0(r.mRev)} vs build ${n0(r.rev)}`); });

// 2) Own one-year-forward EV/EBITDA since Apr-2021 on every weekly close
const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], cashS = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents'];
const opBy = {}, bsBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) opBy[+p.slice(-4)] = pl.rows['Operating Profit'][i]; });
F.years.forEach((y, i) => { opBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p <= 'Mar 2026') bsBy[+p.slice(-4)] = { debt: bs.rows.Borrowings[i], cash: cashS[p] + bs.rows.Investments[i], sh: bs.rows['Equity Capital'][i] / 10 }; });
bsBy[2025].sh += 3695; // ₹36,950 cr spectrum dues converted (DoT order 30-Mar-2025), held as share capital pending allotment at Mar-25
const EVENTS = [
  { from: '2023-02-07', to: '2023-03-31', sh: 1613.3, debt: -16133, what: 'Government conversion of interest dues (₹16,133 cr at ₹10)' },
  { from: '2024-04-23', to: '2025-03-31', sh: 1636.4, cash: 18000, what: 'FPO (₹18,000 cr at ₹11)' },
  { from: '2026-03-31', to: '2026-04-30', debt: 55622, what: 'AGR remeasurement in the Mar-26 books, communicated 30-Apr-2026' },
];
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; }; // the next full fiscal year
const bsAt = d => bsBy[d.slice(5) >= '03-31' ? +d.slice(0, 4) : +d.slice(0, 4) - 1];
const troughEb = fy => { const pk = Math.max(opBy[fy - 1], opBy[fy - 2], opBy[fy - 3]); return !(opBy[fy] > 0) || opBy[fy] < 0.5 * pk; };
const evAt = (d, p) => { const q = bsAt(d); let sh = q.sh, debt = q.debt, cash = q.cash; for (const e of EVENTS) if (d >= e.from && d < e.to) { sh += e.sh || 0; debt += e.debt || 0; cash += e.cash || 0; } return { sh, debt, cash, ev: p * sh + debt - cash }; };
const weekly = S.charts.price.Price.filter(([d]) => d >= FROM && d <= ASOF);
if (weekly[weekly.length - 1][0] < ASOF) weekly.push([ASOF, price]);
const evRows = weekly.map(([d, p]) => { const e = evAt(d, p), fy = fyOf(d); return { d, fy, p, ...e, eb: opBy[fy], m: e.ev / opBy[fy], t: troughEb(fy) }; });
const evKept = evRows.filter(r => !r.t), evVals = evKept.map(r => r.m);
const OWN = { med: pct(evVals, 0.5), p25: pct(evVals, 0.25), p75: pct(evVals, 0.75), n: evKept.length, all: pct(evRows.map(r => r.m), 0.5) };
const evTroughFy = [...new Set(evRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const evByFy = Object.fromEntries([...new Set(evRows.map(r => r.fy))].map(fy => [`FY${String(fy).slice(2)}`, { med: medOf(evRows.filter(r => r.fy === fy).map(r => r.m)), eb: opBy[fy], n: evRows.filter(r => r.fy === fy).length, trough: troughEb(fy) }]));
const evNow = evRows[evRows.length - 1];
const winMed = from => pct(evKept.filter(r => r.d >= from).map(r => r.m), 0.5);
const OWN_POST = { from: BREAK, med: winMed(BREAK), n: evKept.filter(r => r.d >= BREAK).length, med25: winMed('2025-04-01') };
const netDebt26 = bsBy[2026].debt - bsBy[2026].cash;
const fwdEvNow = evNow.ev / F.ebitda[1], fwdEv27 = evNow.ev / F.ebitda[0], fwdEvSep = evNow.ev / sep(F.ebitda);

// 3) Sector move (EV/EBITDA; P/E shown) vs medians, at the 30-Sep-2026 close (same logic as sector-factor.js)
const SET = TELECOM_SET.set, ALLP = [...SET, 'BHARTIHEXA', 'IDEA'];
const PEERS = peersAsOf(ALLP, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
const medFrom = (sym, ch, k, from) => { const v = ser(sym, ch, k).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? medI(v) : null; };
const moveOf = (sym, from = '2021-09-30', metric = 'ev') => { const [ch, k, cur] = metric === 'ev' ? ['evEbitda', 'EV Multiple', 'evEbitda'] : ['pe', 'Price to Earning', 'pe']; const m = medFrom(sym, ch, k, from), c = P[sym]?.[cur]; return c && m ? +((c / m - 1) * 100).toFixed(1) : null; };
const EVMED5 = Object.fromEntries(ALLP.map(s => [s, medFrom(s, 'evEbitda', 'EV Multiple', '2021-09-30')]));
const evMove = Object.fromEntries(ALLP.map(s => [s, moveOf(s)])), peMove = Object.fromEntries(ALLP.map(s => [s, moveOf(s, '2021-09-30', 'pe')]));
const mvOf = (list, mv = evMove) => medI(list.map(s => mv[s]).filter(v => v != null));
const sectorMv = mvOf(SET), k = 1 + sectorMv / 100;
const postMove = medI(SET.map(s => moveOf(s, BREAK)).filter(v => v != null)), move25 = medI(SET.map(s => moveOf(s, '2025-04-01')).filter(v => v != null));
const SENSMV = { core: mvOf(['BHARTIARTL', 'INDUSTOWER', 'TATACOMM']), withHexa: mvOf([...SET, 'BHARTIHEXA']), pe: mvOf(SET, peMove), post: postMove, from25: move25 };
const shortName = s => ({ IDEA: 'Vodafone Idea', BHARTIARTL: 'Bharti Airtel', INDUSTOWER: 'Indus Towers', TATACOMM: 'Tata Communications', RAILTEL: 'RailTel', BHARTIHEXA: 'Bharti Hexacom' }[s] || s);

// 4) Multiples (nearest half-turn)
const MULT = { base: half(OWN.med * k), bull: Math.max(half(OWN.med * k), half(OWN.med)), bear: half(OWN.p25 * k) };
const POSTMULT = half(OWN_POST.med * (1 + postMove / 100));

// Valuation outputs, street
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const ebSep = sep(F.ebitda), opsSep = sep(F.seg.mobility.adjEbitda);
const rating = ratingFor(V.upside), buyBelow = buyAt(V.tp), sellAbove = sellAt(V.tp);
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp)), POSTQ1 = ST.filter(s => s.date >= '2026-08-10'), medPost = medOf(POSTQ1.map(s => s.tp));
const cashEb = F.years.map((y, i) => F.ebitda[i] - 9786 * F.sales[i] / 44873); // GAM estimate: lease rentals scale with revenue from FY26's ₹9,786 cr
const WARRANT = 4730;

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, BREAK, n0, n1, n2, pc, pc1, half, medOf, pct, price, shares, SH_OUT, mcap, sep, QS, Q1, Q1Y,
  TB, bld, opBy, bsBy, EVENTS, evRows, evKept, OWN, OWN_POST, evTroughFy, evByFy, evNow, netDebt26, fwdEvNow, fwdEv27, fwdEvSep,
  SET, PEERS, P, EVMED5, evMove, peMove, sectorMv, k, postMove, move25, SENSMV, shortName, MULT, POSTMULT,
  BM, mv, SP, ebSep, opsSep, rating, buyBelow, sellAbove, ST, medTp, POSTQ1, medPost, cashEb, WARRANT, TELECOM_SET };

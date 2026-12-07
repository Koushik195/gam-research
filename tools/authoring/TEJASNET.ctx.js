// Tejas Networks initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// PEER SET: matches the telecom-equipment set at the top of HFCL.ctx.js (published 4-Dec-2026): base sector move = median of
// VINDHYATEL, POLYCAB, KEI, FINCABLES (trailing P/E at the 30-Sep-2026 close vs five-year medians, +11.8%). TEJASNET is itself.
// HFCL is tested on the same evidence HFCL.ctx.js uses and excluded as distorted (its EPS broke upward in FY26-27 and the stock
// re-rated from Apr-2026, so its trailing-P/E "move" of ~+65% is company-specific arithmetic, as for STLTECH); HFCL included
// is a sensitivity row. Sub-sets and same-window moves are sensitivity rows.
// METHOD: Tejas loses money in FY26, Q1FY27 and (on our numbers) every year to FY29E, so P/E and EV/EBITDA cannot be used.
// EV/Sales on Sep-28E revenue (OLAELEC precedent). Own one-year-forward EV/Sales since Apr-2021 on every weekly close: EV =
// price x shares + borrowings - cash - investments at the latest 31-March balance sheet, adjusted for the Tata deal (from
// 29-Jul-2021: +7.17 cr shares and +Rs1,850 cr; Mar-22 base: Rs1,012.5 cr of warrant money still due). Forward = next full
// fiscal year's revenue (realised; our FY27E/FY28E for recent dates).
// TROUGH / TURNAROUND / REGIME: the 24-Nov turnaround rule does not fit (no upward break: revenue and profit collapsed after
// FY25). A literal revenue analogue of the §4 trough test would drop every window after Mar-2024 because the reference year,
// FY25, was a one-off contract year (82% from TCS for BSNL), leaving only windows that priced the BSNL boom; it does not fit
// either. 1-Dec decision: publish on the rule (median since Apr-2021, all windows), show the post-break window (since
// 1-Apr-2025, peers' move over the same window), the one-off-adjusted trough test and the literal test as sensitivities; flag.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TEJASNET', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TEJASNET.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'TEJASNET', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', BREAK = '2025-04-01', L12 = '2025-10-01', TATA_DATE = '2021-07-29';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pctl = (arr, q) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * q)]; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q);
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26;
const idx = {}; A.labels.forEach((l, i) => { idx[2000 + +l.slice(2)] = i; });

// 1) Revenue and EBITDA build (three lines, contribution margin less fixed costs) must equal the model
const BL = AS.build;
const bld = F.years.map((y, i) => {
  const rev = BL.nonBsnl[i] + BL.bsnl[i] + BL.amc[i];
  const contrib = BL.nonBsnl[i] * BL.cmNonBsnl[i] / 100 + BL.bsnl[i] * BL.cmBsnl[i] / 100 + BL.amc[i] * BL.cmAmc[i] / 100;
  return { y, nonBsnl: BL.nonBsnl[i], bsnl: BL.bsnl[i], amc: BL.amc[i], rev, contrib, fixed: BL.fixed[i], ebitda: contrib - BL.fixed[i] };
});
bld.forEach((r, i) => {
  if (Math.abs(r.rev - F.sales[i]) > 1.5) throw new Error(`TEJASNET revenue build ${r.y}: ${r.rev} vs ${F.sales[i]}`);
  if (Math.abs(r.ebitda - F.ebitda[i]) > 1.5) throw new Error(`TEJASNET EBITDA build ${r.y}: ${r.ebitda} vs ${F.ebitda[i]}`);
});

// 2) Working-capital norm: Screener-basis operating working capital (other assets - cash - other liabilities) / revenue,
//    median of FY19-FY24; the FY26 excess over the norm is otherTreasury in assumptions.json
const owcOf = i => A.otherAssets[i] - (A.cash[i] || 0) - A.otherLiab[i];
const WCH = ['FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(l => { const i = A.labels.indexOf(l); return { fy: l, owc: owcOf(i), pct: owcOf(i) / A.sales[i] * 100 }; });
const wcNorm = medOf(WCH.filter(r => r.fy <= 'FY24').map(r => r.pct)), owc26 = owcOf(b), excess = owc26 - wcNorm / 100 * A.sales[b];
if (Math.abs(excess - AS.otherTreasury.base) > 2) throw new Error(`TEJASNET otherTreasury ${AS.otherTreasury.base} vs derived ${excess.toFixed(0)}`);
const tcsNet = FY26.tcsReceivables - FY26.tcsOtherCurrentLiab; // Rs1,464 cr

// 3) Own one-year-forward EV/Sales since Apr-2021, every weekly close plus the as-of close
const TATA_SH = (19423813 + 36821706 + 15503876) / 1e7, TATA_CASH = 1850, WARR_DUE = 0.75 * 1350;
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const salesOf = y => (y >= 2027 ? F.sales[y - 2027] : A.sales[idx[y]]);
const capAt = d => {
  const fy = fyOf(d), base = fy - 2, i = idx[base];
  let sh = A.shares[i], nd = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0);
  if (base === 2021 && d >= TATA_DATE) { sh += TATA_SH; nd -= TATA_CASH; }
  if (base === 2022) { sh = A.shares[idx[2021]] + TATA_SH; nd -= WARR_DUE; }
  return { fy, sh, nd };
};
const px = S.charts.price.Price.filter(([d]) => d >= FROM && d <= ASOF); if (px.at(-1)[0] < ASOF) px.push([ASOF, price]);
const evAll = px.map(([d, p]) => { const c = capAt(d); return [d, Math.round((p * c.sh + c.nd) / salesOf(c.fy) * 100) / 100, c.fy]; });
const stat = arr => ({ med: medOf(arr), p25: pctl(arr, 0.25), p75: pctl(arr, 0.75), min: Math.min(...arr), max: Math.max(...arr), n: arr.length });
const pick = f => evAll.filter(f).map(x => x[1]);
const EVS = stat(pick(() => true));
const byFY = Object.fromEntries([...new Set(evAll.map(x => x[2]))].map(fy => [fy, stat(pick(x => x[2] === fy))]));
// trough tests on forward revenue (sensitivities): literal (best of previous three incl. FY25) and with FY25 treated as one-off
const best3 = (fy, skip = []) => Math.max(...[fy - 3, fy - 2, fy - 1].filter(y => !skip.includes(y)).map(salesOf));
const troughLit = [...new Set(evAll.map(x => x[2]))].filter(fy => salesOf(fy) < best3(fy) / 2);
const troughAdj = [...new Set(evAll.map(x => x[2]))].filter(fy => salesOf(fy) < best3(fy, [2025]) / 2);
const EVLIT = stat(pick(x => !troughLit.includes(x[2]))), EVADJ = stat(pick(x => !troughAdj.includes(x[2])));
const EVB = stat(pick(x => x[0] >= BREAK)), EV12 = stat(pick(x => x[0] >= L12));
const evNow = (mcap - F.treasury[1]) / F.sales[1], evSep = (mcap - sep(F.treasury)) / sep(F.sales);
const ndJun = Q1.netDebt, evSpot = mcap + ndJun, evFy27 = evSpot / F.sales[0], evFy28 = evSpot / F.sales[1];
const ttmSales = M.quarterly.sales.slice(-4).reduce((s, x) => s + x, 0);

// 4) Sector move: peers' trailing P/E (and EV/EBITDA) at the 30-Sep close vs their own medians
const SET = D.peers.set, USED = D.peers.used, EXCL = Object.keys(D.peers.excluded);
const PEERS = peersAsOf(['TEJASNET', ...SET], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const scr = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const qmed = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const medFrom = (sym, from, key = 'pe') => { const c = scr(sym).charts || {}; const ser = key === 'pe' ? c.pe?.['Price to Earning'] : c.evEbitda?.['EV Multiple']; const v = (ser || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = (from, key = 'pe') => Object.fromEntries(SET.map(s => { const m = medFrom(s, from, key), now = key === 'pe' ? P[s]?.pe : P[s]?.evEbitda; return [s, now > 0 && m ? (now / m - 1) * 100 : null]; }));
const dr5 = mvF(FIVE), drB = mvF(BREAK), dr12 = mvF(L12), dr5ev = mvF(FIVE, 'ev');
const med5 = Object.fromEntries(SET.map(s => [s, medFrom(s, FIVE)]));
const sector = qmed(USED.map(s => dr5[s]));
const subsets = {
  cables: qmed(['POLYCAB', 'KEI', 'FINCABLES'].map(s => dr5[s])), telecom: dr5.VINDHYATEL, withHfcl: qmed([...USED, 'HFCL'].map(s => dr5[s])),
  usedBreak: qmed(USED.map(s => drB[s])), used12: qmed(USED.map(s => dr12[s])), evEbitda: qmed(USED.map(s => dr5ev[s])),
};
const k = 1 + sector / 100;
const evSalesOf = p => (p && p.evEbitda > 0 && p.ebitdaMargin > 0 ? p.evEbitda * p.ebitdaMargin / 100 : null);
const peerEvs = qmed(USED.map(s => evSalesOf(P[s])).filter(x => x != null));
const shortName = s => ({ TEJASNET: 'Tejas Networks', HFCL: 'HFCL', STLTECH: 'Sterlite Technologies', AKSHOPTFBR: 'Aksh Optifibre', ITI: 'ITI', VINDHYATEL: 'Vindhya Telelinks', BIRLACABLE: 'Birla Cable', POLYCAB: 'Polycab India', KEI: 'KEI Industries', FINCABLES: 'Finolex Cables' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, BREAK, L12, n0, n1, n2, pc, pc1, half, medOf, qmed, SA, SQ, QL, b, price, shares, mcap, sep, Q1, FY26,
  bld, WCH, wcNorm, owc26, excess, tcsNet, TATA_SH, fyOf, salesOf, evAll, EVS, byFY, troughLit, troughAdj, EVLIT, EVADJ, EVB, EV12, evNow, evSep, ndJun, evSpot, evFy27, evFy28, ttmSales,
  SET, USED, EXCL, PEERS, P, dr5, drB, dr12, dr5ev, med5, sector, subsets, k, evSalesOf, peerEvs, shortName };
Object.assign(module.exports, require('./TEJASNET.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('build', bld.map(r => `${r.y} ${n0(r.rev)} ebitda ${n0(r.ebitda)}`).join(' | '), 'wcNorm', n1(wcNorm), 'excess', n0(excess), 'tcsNet', n0(tcsNet));
  console.log('EVS', EVS, 'byFY', Object.entries(byFY).map(([f, s]) => `FY${f - 2000}:${s.med}`).join(' '), 'lit', troughLit, EVLIT.med, 'adj', troughAdj, EVADJ.med, 'brk', EVB.med, '12m', EV12.med);
  console.log('now', n2(evNow), n2(evSep), 'spot', n2(evFy27), n2(evFy28), 'dr5', Object.entries(dr5).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '), 'sector', sector.toFixed(2), JSON.stringify(subsets), 'peerEvs', peerEvs);
  console.log('MULT', X.MULT, 'ALT', X.ALT, 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'DCFALT', X.DCFALT, 'scen', SC.bull.tp, SC.bear.tp);
}

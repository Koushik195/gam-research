// Zydus Wellness initiation: shared context, part 2 (re-exports ZYDUSWELL.ctx.js). The one-year-forward P/E history on
// the consistent post-split share basis and five EPS bases, the trough test on each, the FMCG sector factor for a name
// outside the set (PLAYBOOK §7c: P/E -28.3%, EV/EBITDA -27.9%; reproduced per peer at the 30-Sep close), the same-window
// peer move since the Comfort Click acquisition (sensitivity only), the derived multiples and Screener's EV/EBITDA history.
const X1 = require('./ZYDUSWELL.ctx');
const { fs, path, ROOT, C, D, M, S, F, AS, ASOF, FROM, half, cagr, medI, pctl, statOf, price, SHARES, mcap, YRS, sep, fyOf, forwardMedian, AMORT, TAXN, netDebt26, ttmEbitda } = X1;
const { peersAsOf } = require('./asof-peers');

// ---------------------------------------------------------------- 3) EPS by fiscal year on five bases (₹ per post-split share)
const ROWS = C.eps.rows, epsBase = {}, epsRep = {}, epsAdj = {}, epsTax = {}, epsNorm = {};
ROWS.forEach(r => { const y = 2000 + +r.fy.slice(2), sh = r.shares || SHARES;
  epsBase[y] = r.epsBefore; epsRep[y] = r.epsReported; epsAdj[y] = r.epsBefore + (r.amort || 0) / sh;
  epsTax[y] = r.pbtBefore * (1 - TAXN) / sh; epsNorm[y] = (r.pbtBefore + (r.amort || 0)) * (1 - TAXN) / sh; });
YRS.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4);
  epsBase[fy] = F.eps[i]; epsRep[fy] = F.eps[i]; epsAdj[fy] = (F.pat[i] + AMORT) / SHARES;
  epsTax[fy] = F.pbt[i] * (1 - TAXN) / SHARES; epsNorm[fy] = (F.pbt[i] + AMORT) * (1 - TAXN) / SHARES; });
const trough = (by, fy) => { const prev = [by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[fy] > 0) || (pk > 0 && by[fy] < 0.5 * pk); };
const FYS = [2023, 2024, 2025, 2026, 2027, 2028];
const troughRows = FYS.map(fy => { const r = by => by[fy] / Math.max(by[fy - 1], by[fy - 2], by[fy - 3]); return { fy: `FY${String(fy).slice(2)}${fy > 2026 ? 'E' : ''}`, base: epsBase[fy], baseRatio: r(epsBase), rep: epsRep[fy], repRatio: r(epsRep), adj: epsAdj[fy], adjRatio: r(epsAdj), tax: epsTax[fy], taxRatio: r(epsTax) }; });
const troughOf = by => FYS.filter(fy => trough(by, fy)).map(fy => `FY${String(fy).slice(2)}`);
const troughBase = troughOf(epsBase), troughRep = troughOf(epsRep), troughAdj = troughOf(epsAdj), troughTax = troughOf(epsTax), troughNorm = troughOf(epsNorm);

// ---------------------------------------------------------------- 4) Forward P/E since Apr-2021 (house sampling: every 5th weekly close), all bases
const PXF = S.charts.price.Price.filter(([d]) => d <= ASOF);
const px5 = PXF.filter((_, i) => i % 5 === 0).filter(([d]) => d >= FROM);
const PX = PXF.slice(); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, price]);
const pxWk = PX.filter(([d]) => d >= FROM);
const seriesOn = (by, pts, dropTroughs = true) => pts.filter(([d]) => !dropTroughs || !trough(by, fyOf(d))).map(([d, p]) => [d, Math.round(p / by[fyOf(d)] * 10) / 10]);
const sBase = seriesOn(epsBase, px5), sBaseWk = seriesOn(epsBase, pxWk), sRep = seriesOn(epsRep, px5), sAdj = seriesOn(epsAdj, px5), sTax = seriesOn(epsTax, px5), sNorm = seriesOn(epsNorm, px5);
const BREAK = C.acquisitions.comfortClick.completed, POST_FROM = '2025-09-01', sPost = sBaseWk.filter(([d]) => d >= POST_FROM); // all weekly closes: short window
const HB = statOf(sBase.map(x => x[1])), HBW = statOf(sBaseWk.map(x => x[1])), HR = statOf(sRep.map(x => x[1])), HA = statOf(sAdj.map(x => x[1])), HT = statOf(sTax.map(x => x[1])), HN = statOf(sNorm.map(x => x[1])), HP = statOf(sPost.map(x => x[1]));
const FM = forwardMedian('ZYDUSWELL', M); // house: Screener prices and Screener reported EPS (incl. exceptional items)
const byFwdFy = {}; sBase.forEach(([d, x]) => (byFwdFy[fyOf(d)] ||= []).push(x));
const FWDFY = Object.keys(byFwdFy).sort().map(fy => ({ fy: `FY${String(fy).slice(2)}${+fy > 2026 ? 'E' : ''}`, med: pctl(byFwdFy[fy], 0.5), n: byFwdFy[fy].length, eps: epsBase[fy], epsTax: epsTax[fy], epsAdj: epsAdj[fy] }));
const peFY27 = price / F.eps[0], peFY28 = price / F.eps[1], peSep28 = price / sep(F.eps), peTtm = price / epsBase[2026];
const fwdNowVsMed = (peFY28 / HB.med - 1) * 100;
const epsSepAdj = sep(YRS.map((_, i) => epsAdj[2027 + i])), epsSepTax = sep(YRS.map((_, i) => epsTax[2027 + i])), epsSepNorm = sep(YRS.map((_, i) => epsNorm[2027 + i]));

// ---------------------------------------------------------------- 5) Sector factor (FMCG set of 1-Dec-2026; Zydus Wellness is outside it: median of all eleven)
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), ALL = ['ZYDUSWELL', ...SET, ...EXCL];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const RAW = {}; const rawOf = sym => (RAW[sym] ||= JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')));
const medFrom = (sym, key, sub, from) => medI((rawOf(sym).charts?.[key]?.[sub] || []).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const MED5 = Object.fromEntries(ALL.map(s => [s, medFrom(s, 'pe', 'Price to Earning', '2021-09-30')]));
const MED5EV = Object.fromEntries(ALL.map(s => [s, medFrom(s, 'evEbitda', 'EV Multiple', '2021-09-30')]));
const rnd1 = v => Math.round(v * 10) / 10; // sector-factor.js rounds each peer's move to one decimal
const moveOf = (cur, med) => (cur && med ? rnd1((cur / med - 1) * 100) : null);
const derate = Object.fromEntries(ALL.map(s => [s, moveOf(P[s].pe, MED5[s])])), derateEv = Object.fromEntries(ALL.map(s => [s, moveOf(P[s].evEbitda, MED5EV[s])]));
const sectorCalc = medI(SET.map(s => derate[s])), sectorEv = medI(SET.map(s => derateEv[s]));
const SET_FACTOR = D.peers.factorSet, SET_FACTOR_EV = D.peers.factorEvSet;
const FACTOR_DIFF = Math.abs(sectorCalc - SET_FACTOR) > 0.05, FACTOR_DIFF_EV = Math.abs(sectorEv - SET_FACTOR_EV) > 0.05;
if (FACTOR_DIFF || FACTOR_DIFF_EV) console.warn(`WARNING: reproduced FMCG factor ${sectorCalc.toFixed(2)}% / EV ${sectorEv.toFixed(2)}% differs from the settled ${SET_FACTOR}% / ${SET_FACTOR_EV}%`);
const k = 1 + SET_FACTOR / 100, kev = 1 + SET_FACTOR_EV / 100;
const ownDrScr = derate.ZYDUSWELL, ownDr = fwdNowVsMed;
const MEDPOST = Object.fromEntries(SET.map(s => [s, medFrom(s, 'pe', 'Price to Earning', POST_FROM)]));
const derPost = Object.fromEntries(SET.map(s => [s, moveOf(P[s].pe, MEDPOST[s])])), sectorPost = medI(SET.map(s => derPost[s])); // same-window move (sensitivity)
const FOODS = ['BRITANNIA', 'MARICO', 'DABUR', 'TATACONSUM', 'EMAMILTD'], sectorFoods = medI(FOODS.map(s => derate[s])); // Indian food / wellness brands (sensitivity)
const shortName = s => ({ HINDUNILVR: 'HUL', ITC: 'ITC', BRITANNIA: 'Britannia', DABUR: 'Dabur', MARICO: 'Marico', GODREJCP: 'Godrej Consumer', COLPAL: 'Colgate-Palmolive', TATACONSUM: 'Tata Consumer', EMAMILTD: 'Emami', PGHH: 'P&G Hygiene', GILLETTE: 'Gillette India', NESTLEIND: 'Nestle India', JYOTHYLAB: 'Jyothy Labs', ZYDUSWELL: 'Zydus Wellness' }[s] || s);

module.exports = { ...X1, ROWS, epsBase, epsRep, epsAdj, epsTax, epsNorm, trough, FYS, troughRows, troughBase, troughRep, troughAdj, troughTax, troughNorm, PX, pxWk, sBase, sBaseWk, sRep, sAdj, sTax, sNorm, sPost, BREAK, POST_FROM, HB, HBW, HR, HA, HT, HN, HP, FM, FWDFY, peFY27, peFY28, peSep28, peTtm, fwdNowVsMed, epsSepAdj, epsSepTax, epsSepNorm,
  SET, EXCL, ALL, PEERS, P, MED5, MED5EV, derate, derateEv, sectorCalc, sectorEv, SET_FACTOR, SET_FACTOR_EV, FACTOR_DIFF, FACTOR_DIFF_EV, k, kev, ownDr, ownDrScr, MEDPOST, derPost, sectorPost, FOODS, sectorFoods, shortName, rawOf, medFrom };

if (require.main === module) {
  const X = module.exports, { n1 } = X;
  console.log('eps base', FYS.map(y => n1(epsBase[y])).join('/'), '| rep', FYS.map(y => n1(epsRep[y])).join('/'), '| adj', FYS.map(y => n1(epsAdj[y])).join('/'), '| tax', FYS.map(y => n1(epsTax[y])).join('/'), '| norm', FYS.map(y => n1(epsNorm[y])).join('/'));
  console.log('troughs base', troughBase, 'rep', troughRep, 'adj', troughAdj, 'tax', troughTax, 'norm', troughNorm, '| ratios', troughRows.map(t => `${t.fy} ${t.baseRatio.toFixed(2)}/${t.repRatio.toFixed(2)}/${t.adjRatio.toFixed(2)}/${t.taxRatio.toFixed(2)}`).join(' '));
  console.log('HB', JSON.stringify(HB), '| wk', HBW.med, HBW.n, '| rep', HR.med, '| adj', JSON.stringify(HA), '| tax', JSON.stringify(HT), '| norm', JSON.stringify(HN), '| post', JSON.stringify(HP), '| house', FM.median, FM.medianAll, FM.troughYears);
  console.log('by fwd FY', FWDFY.map(f => `${f.fy} ${f.med}x (${f.n}, eps ${n1(f.eps)})`).join(', '), '| now FY27', n1(peFY27), 'FY28', n1(peFY28), 'Sep-28E', n1(peSep28), 'vs med', n1(fwdNowVsMed));
  console.log('factor', sectorCalc.toFixed(2), 'EV', sectorEv.toFixed(2), 'post', sectorPost.toFixed(2), 'foods', sectorFoods.toFixed(2), 'own scr', ownDrScr, 'own pe/med', P.ZYDUSWELL.pe, MED5.ZYDUSWELL, 'ev', P.ZYDUSWELL.evEbitda, MED5EV.ZYDUSWELL);
  console.log('eps Sep-28E base', n1(sep(F.eps)), 'adj', n1(epsSepAdj), 'tax', n1(epsSepTax), 'norm', n1(epsSepNorm), '| base x', half(HB.med * k), half(HB.p75 * k), half(HB.p25 * k));
}

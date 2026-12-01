// Britannia initiation, context part 2: FMCG sector factor (PLAYBOOK §7c, set 1-Dec-2026), derived multiples, own EV/EBITDA
// history, sensitivities, checks, rating and street. Called from BRITANNIA.ctx.js with its exports.
module.exports = (X, { peersAsOf, buyAt, sellAt, ratingFor, ruleText }) => {
  const { fs, path, ROOT, D, M, S, F, V, A, AS, SC, ASOF, b, price, SHARES, mcap, sep, half, medOf, pctl, statOf, HX, HR, HW, PX, releasedBy, epsEx, cagr } = X;
  // 4) Sector factor: the other ten FMCG-set names' trailing multiples at the 30-Sep close vs their five-year medians
  const SET = D.peers.set, USED = SET.filter(s => s !== 'BRITANNIA'), EXTRA = Object.keys(D.peers.excluded), ALLS = [...SET, ...EXTRA];
  const PEERS = peersAsOf(ALLS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
  const rawOf = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
  const med5 = (sym, key, sub) => { const v = (rawOf(sym).charts?.[key]?.[sub] || []).filter(([d, x]) => d <= ASOF && d >= '2021-09-30' && x > 0).map(x => x[1]); if (!v.length) return null; const s = v.sort((a, c) => a - c), i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
  const MED5 = Object.fromEntries(ALLS.map(s => [s, med5(s, 'pe', 'Price to Earning')])), MED5EV = Object.fromEntries(ALLS.map(s => [s, med5(s, 'evEbitda', 'EV Multiple')]));
  const dr = (cur, m) => (cur && m ? (cur / m - 1) * 100 : null);
  const derate = Object.fromEntries(ALLS.map(s => [s, dr(P[s]?.pe, MED5[s])])), derateEv = Object.fromEntries(ALLS.map(s => [s, dr(P[s]?.evEbitda, MED5EV[s])]));
  const sectorCalc = medOf(USED.map(s => derate[s])), sectorEv = medOf(USED.map(s => derateEv[s]));
  const SET_FACTOR = D.peers.factorSet, SET_FACTOR_EV = D.peers.factorEvSet; // −28.95% / −30.0% (PLAYBOOK §7c)
  const FACTOR_DIFF = Math.abs(sectorCalc - SET_FACTOR) > 0.05 || Math.abs(sectorEv - SET_FACTOR_EV) > 0.05;
  if (FACTOR_DIFF) console.warn(`WARNING: reproduced FMCG factor ${sectorCalc.toFixed(2)}% / ${sectorEv.toFixed(2)}% differs from the settled ${SET_FACTOR}% / ${SET_FACTOR_EV}%`);
  const k = 1 + SET_FACTOR / 100, kev = 1 + SET_FACTOR_EV / 100;
  const ownDr = derate.BRITANNIA, ownDrEv = derateEv.BRITANNIA;
  const noColpal = medOf(USED.filter(s => s !== 'COLPAL').map(s => derate[s])), noPghh = medOf(USED.filter(s => s !== 'PGHH').map(s => derate[s]));
  const FOODS = ['ITC', 'TATACONSUM', 'NESTLEIND'], foods = medOf(FOODS.map(s => derate[s]).filter(v => v != null));
  const shortName = s => ({ BRITANNIA: 'Britannia', HINDUNILVR: 'Hindustan Unilever', ITC: 'ITC', DABUR: 'Dabur', MARICO: 'Marico', GODREJCP: 'Godrej Consumer', COLPAL: 'Colgate-Palmolive', TATACONSUM: 'Tata Consumer', EMAMILTD: 'Emami', PGHH: 'P&G Hygiene', GILLETTE: 'Gillette India', NESTLEIND: 'Nestlé India', JYOTHYLAB: 'Jyothy Labs' }[s] || s);

  // 5) Derived P/E multiples: base = median since Apr-2021 on EPS before exceptional items x factor; bull/bear = 75th/25th percentile x factor
  const MULT = { base: half(HX.med * k), bull: half(HX.p75 * k), bear: half(HX.p25 * k) }, derived = HX.med * k;
  const epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
  const val = m => Math.round(m * epsSep.base / 10) * 10;
  const epsCagrHist = cagr(epsEx[2021], epsEx[2026], 5), epsCagrFwd = cagr(epsEx[2026], F.eps[2], 3);
  const keV = V.ke, roeSus = 45, gSus = 7, justPe = (1 - gSus / roeSus) / ((keV - gSus) / 100);
  const pegWin = HX.med / epsCagrHist, pegMult = pegWin * epsCagrFwd;
  const SENS = { reported: half(HR.med * k), repBull: half(HR.p75 * k), repBear: half(HR.p25 * k), allWeeks: half(HW.med * k), noFactor: half(HX.med), own: half(HX.med * (1 + ownDr / 100)),
    mid: half(HX.med * (1 + (SET_FACTOR + ownDr) / 200)), noColpal: half(HX.med * (1 + noColpal / 100)), foods: half(HX.med * (1 + foods / 100)), peg: half(pegMult), gordon: half(justPe) };

  // 6) Own trailing EV/EBITDA since Apr-2021: (market value − net treasury at the last March, from its release) / trailing EBITDA
  //    (quarterly sales x OPM from Screener's margins chart, counted only once released; Screener EBITDA basis incl. the JV loss)
  const QS = S.charts.margins['Quarter Sales'], QO = Object.fromEntries(S.charts.margins.OPM.map(([d, v]) => [d, v]));
  const QE = QS.filter(([d]) => QO[d] != null).map(([d, s]) => [d, s * QO[d] / 100]);
  const NC_YE = {}; A.labels.forEach((l, i) => (NC_YE[2000 + +l.slice(2)] = (A.cash[i] || 0) + (A.investments[i] || 0) - (A.borrowings[i] || 0)));
  const ncAt = d => { let v = null; for (const y of Object.keys(NC_YE).map(Number).sort()) if (`${y}-05-30` <= d) v = NC_YE[y]; return v; };
  const ttmEbitdaAt = d => { const rel = QE.filter(([q]) => releasedBy(q, d)); return rel.length < 4 ? null : rel.slice(-4).reduce((s, x) => s + x[1], 0); };
  const sh = A.shares[b];
  const evHist = PX.filter(([d]) => d >= '2021-04-01').map(([d, p]) => { const e = ttmEbitdaAt(d), nc = ncAt(d); return e && nc != null ? [d, Math.round((p * sh - nc) / e * 10) / 10] : null; }).filter(Boolean);
  const HEV = statOf(evHist.map(x => x[1]));
  const scrEv = (S.charts.evEbitda['EV Multiple'] || []).filter(([d, x]) => d >= '2021-04-01' && d <= ASOF && x > 0), HEVS = statOf(scrEv.map(x => x[1]));
  const EVM = { base: half(HEV.med * kev), bull: half(HEV.p75 * kev), bear: half(HEV.p25 * kev) };
  const ttmEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0), engNet = X.engNet26, evNow = mcap - engNet, evTtmNow = evNow / ttmEbitda;
  const ebitdaT27 = (F.ebitda[0] + F.ebitda[1]) / 2, treasT27 = (F.treasury[0] + F.treasury[1]) / 2;

  // 7) Checks: assumptions carry the derived multiples; targets come from the P/E value
  const PEM = AS.valuation.blend.methods.find(x => x.key === 'pe'), EVA = AS.valuation.blend.methods.find(x => x.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a[key] === c[key]);
  const multOk = same(PEM.multiple, MULT), evOk = same(EVA.multiple, EVM);
  if (!process.env.TP_NOCHECK) {
    if (!multOk || !evOk) throw new Error(`BRITANNIA: assumptions multiples differ from the derivation (P/E ${JSON.stringify(MULT)}, EV ${JSON.stringify(EVM)}); run node tools/authoring/BRITANNIA.mult.js`);
    [['base', V.tp, V], ['bull', SC.bull.tp, SC.bull], ['bear', SC.bear.tp, SC.bear]].forEach(([c, tp, X2]) => { const pv = X2.blend.methods.find(m => m.key === 'pe').value; if (tp !== Math.round(pv / 10) * 10) throw new Error(`BRITANNIA ${c} target ${tp} is not the P/E value ${Math.round(pv)}`); });
  }

  // 8) Rating (house rule, never typed) and the street on 30-Sep-2026
  const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
  const ST = D.street.brokers, br = n => ST.find(s => s.broker === n), withTp = ST.filter(s => s.tp), postQ1 = ST.filter(s => s.date >= '2026-08-01');
  const medTp = medOf(postQ1.map(s => s.tp)), CONS = D.street.consensus;
  const streetEps = y => medOf(ST.filter(s => s.eps?.[y]).map(s => s.eps[y]));
  const divYield = F.dps[0] / price * 100, fcfYield = F.fcf[1] / mcap * 100;
  return { SET, USED, EXTRA, ALLS, PEERS, P, MED5, MED5EV, derate, derateEv, sectorCalc, sectorEv, SET_FACTOR, SET_FACTOR_EV, FACTOR_DIFF, k, kev, ownDr, ownDrEv, noColpal, noPghh, FOODS, foods, shortName,
    MULT, derived, epsSep, val, epsCagrHist, epsCagrFwd, keV, roeSus, gSus, justPe, pegWin, pegMult, SENS, QE, NC_YE, evHist, HEV, scrEv, HEVS, EVM, ttmEbitda, evNow, evTtmNow, ebitdaT27, treasT27, multOk, evOk,
    rating, ruleText, buyBelow, sellAbove, ST, br, withTp, postQ1, medTp, CONS, streetEps, divYield, fcfYield };
};

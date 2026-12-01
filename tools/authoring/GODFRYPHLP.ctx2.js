// Godfrey Phillips initiation, context part 2: sector factor (PLAYBOOK §7c thin-peer-set rule: the FMCG set of 1-Dec-2026, Godfrey
// outside it, −28.3% P/E / −27.9% EV/EBITDA; the cigarette pair ITC + VSTIND as a sensitivity), same-window moves for the post-break
// sensitivities, derived multiples, own EV/EBITDA history, checks, rating and street. Called from GODFRYPHLP.ctx.js with its exports.
module.exports = (X, { peersAsOf, buyAt, sellAt, ratingFor, ruleText }) => {
  const { fs, path, ROOT, D, M, S, F, V, A, AS, SC, ASOF, b, price, SHARES, mcap, sep, half, medOf, statOf, HX, HR, HW, HPB, HPB2, BREAK, BREAK2, PX, releasedBy, epsCont, cagr } = X;
  // 4) Sector factor: trailing multiple at the 30-Sep close (asof-peers.js) vs the median over a window (positive weekly points)
  const SET = D.peers.set, CIG = D.peers.cigSet, EXTRA = ['NESTLEIND'], ALLS = [...new Set([...SET, ...CIG, ...EXTRA, 'GODFRYPHLP'])];
  const PEERS = peersAsOf(ALLS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
  const rawOf = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
  const RAW = Object.fromEntries(ALLS.map(s => [s, rawOf(s)]));
  const medW = (sym, key, sub, from) => { const v = (RAW[sym].charts?.[key]?.[sub] || []).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]); if (!v.length) return null; const s = v.sort((a, c) => a - c), i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
  const dr = (cur, m) => (cur && m ? (cur / m - 1) * 100 : null);
  const moves = (from, key = 'pe') => Object.fromEntries(ALLS.map(s => [s, dr(key === 'pe' ? P[s]?.pe : P[s]?.evEbitda, medW(s, key === 'pe' ? 'pe' : 'evEbitda', key === 'pe' ? 'Price to Earning' : 'EV Multiple', from))]));
  const MED5 = Object.fromEntries(ALLS.map(s => [s, medW(s, 'pe', 'Price to Earning', '2021-09-30')])), MED5EV = Object.fromEntries(ALLS.map(s => [s, medW(s, 'evEbitda', 'EV Multiple', '2021-09-30')]));
  const derate = moves('2021-09-30'), derateEv = moves('2021-09-30', 'ev');
  const sectorCalc = medOf(SET.map(s => derate[s])), sectorEv = medOf(SET.map(s => derateEv[s]));
  const cigCalc = medOf(CIG.map(s => derate[s])), cigEvCalc = medOf(CIG.map(s => derateEv[s]));
  const SET_FACTOR = D.peers.factorSet, SET_FACTOR_EV = D.peers.factorEvSet, CIG_FACTOR = D.peers.cigFactor, CIG_FACTOR_EV = D.peers.cigFactorEv;
  const FACTOR_DIFF = Math.abs(sectorCalc - SET_FACTOR) > 0.05 || Math.abs(sectorEv - SET_FACTOR_EV) > 0.05 || Math.abs(cigCalc - CIG_FACTOR) > 0.05 || Math.abs(cigEvCalc - CIG_FACTOR_EV) > 0.05;
  if (FACTOR_DIFF) console.warn(`WARNING: reproduced factors ${sectorCalc.toFixed(2)}/${sectorEv.toFixed(2)} (FMCG) ${cigCalc.toFixed(2)}/${cigEvCalc.toFixed(2)} (cigarettes) differ from the settled values`);
  const k = 1 + SET_FACTOR / 100, kev = 1 + SET_FACTOR_EV / 100, kcig = 1 + CIG_FACTOR / 100, kcigEv = 1 + CIG_FACTOR_EV / 100;
  const ownDr = derate.GODFRYPHLP, ownDrEv = derateEv.GODFRYPHLP;
  const winPb = moves(BREAK), winPb2 = moves(BREAK2);
  const pbFmcg = medOf(SET.map(s => winPb[s])), pbCig = medOf(CIG.map(s => winPb[s])), pb2Fmcg = medOf(SET.map(s => winPb2[s])), pb2Cig = medOf(CIG.map(s => winPb2[s]));
  const shortName = s => ({ GODFRYPHLP: 'Godfrey Phillips', VSTIND: 'VST Industries', HINDUNILVR: 'Hindustan Unilever', ITC: 'ITC', BRITANNIA: 'Britannia', DABUR: 'Dabur', MARICO: 'Marico', GODREJCP: 'Godrej Consumer', COLPAL: 'Colgate-Palmolive', TATACONSUM: 'Tata Consumer', EMAMILTD: 'Emami', PGHH: 'P&G Hygiene', GILLETTE: 'Gillette India', NESTLEIND: 'Nestlé India' }[s] || s);

  // 5) Derived P/E: base = own median since Apr-2021 on continuing-ops EPS x FMCG factor; bull/bear = 75th/25th percentile x factor
  const MULT = { base: half(HX.med * k), bull: half(HX.p75 * k), bear: half(HX.p25 * k) }, derived = HX.med * k;
  const epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
  const val = m => Math.round(m * epsSep.base / 10) * 10;
  const epsCagrHist = cagr(epsCont[2022], epsCont[2026], 4), epsCagrFwd = cagr(epsCont[2026], F.eps[2], 3);
  const SENS = { reported: half(HR.med * k), allWeeks: half(HW.med * k), noFactor: half(HX.med), cig: half(HX.med * kcig), own: half(HX.med * (1 + ownDr / 100)),
    pb: half(HPB.med * (1 + pbFmcg / 100)), pbCig: half(HPB.med * (1 + pbCig / 100)), pb2: half(HPB2.med * (1 + pb2Fmcg / 100)), mid: half(HX.med * (1 + (SET_FACTOR + ownDr) / 200)) };

  // 6) Own trailing EV/EBITDA since Apr-2021: (market value − net cash at the last March, from its release) / trailing EBITDA
  //    (quarterly sales x OPM from Screener's margins chart, counted only once released)
  const QS = S.charts.margins['Quarter Sales'], QO = Object.fromEntries(S.charts.margins.OPM.map(([d, v]) => [d, v]));
  const QE = QS.filter(([d]) => QO[d] != null).map(([d, s]) => [d, s * QO[d] / 100]);
  const NC_YE = {}; A.labels.forEach((l, i) => (NC_YE[2000 + +l.slice(2)] = (A.cash[i] || 0) + (A.investments[i] || 0) - (A.borrowings[i] || 0)));
  const ncAt = d => { let v = null; for (const y of Object.keys(NC_YE).map(Number).sort()) if (`${y}-05-30` <= d) v = NC_YE[y]; return v; };
  const ttmEbitdaAt = d => { const rel = QE.filter(([qd]) => releasedBy(qd, d)); return rel.length < 4 ? null : rel.slice(-4).reduce((s, x) => s + x[1], 0); };
  const sh = A.shares[b];
  const evHist = PX.filter(([d]) => d >= '2021-04-01').map(([d, p]) => { const e = ttmEbitdaAt(d), nc = ncAt(d); return e && nc != null ? [d, Math.round((p * sh - nc) / e * 10) / 10] : null; }).filter(Boolean);
  const HEV = statOf(evHist.map(x => x[1]));
  const scrEv = (S.charts.evEbitda['EV Multiple'] || []).filter(([d, x]) => d >= '2021-04-01' && d <= ASOF && x > 0), HEVS = statOf(scrEv.map(x => x[1]));
  const EVM = { base: half(HEV.med * kev), bull: half(HEV.p75 * kev), bear: half(HEV.p25 * kev) };
  const ttmEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0), evNow = mcap - X.engNet26, evTtmNow = evNow / ttmEbitda;

  // 7) Checks: assumptions carry the derived multiples; targets come from the P/E value
  const PEM = AS.valuation.blend.methods.find(x => x.key === 'pe'), EVA = AS.valuation.blend.methods.find(x => x.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a[key] === c[key]);
  const multOk = same(PEM.multiple, MULT), evOk = same(EVA.multiple, EVM);
  if (!process.env.TP_NOCHECK) {
    if (!multOk || !evOk) throw new Error(`GODFRYPHLP: assumptions multiples differ from the derivation (P/E ${JSON.stringify(MULT)}, EV ${JSON.stringify(EVM)}); run node tools/authoring/GODFRYPHLP.mult.js`);
    [['base', V.tp, V], ['bull', SC.bull.tp, SC.bull], ['bear', SC.bear.tp, SC.bear]].forEach(([c, tp, X2]) => { const pv = X2.blend.methods.find(m => m.key === 'pe').value; if (tp !== Math.round(pv / 10) * 10) throw new Error(`GODFRYPHLP ${c} target ${tp} is not the P/E value ${Math.round(pv)}`); });
  }

  // 8) Rating (house rule, never typed) and the street on 30-Sep-2026 (no standing broker note found)
  const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
  const ST = D.street.brokers, HIST = D.street.historical;
  const divYield = F.dps[0] / price * 100, fcfYield = F.fcf[1] / mcap * 100, keV = V.ke;
  const impliedPeNow = price / epsSep.base, perTurn = epsSep.base;
  return { SET, CIG, EXTRA, ALLS, PEERS, P, MED5, MED5EV, derate, derateEv, sectorCalc, sectorEv, cigCalc, cigEvCalc, SET_FACTOR, SET_FACTOR_EV, CIG_FACTOR, CIG_FACTOR_EV, FACTOR_DIFF, k, kev, kcig, kcigEv, ownDr, ownDrEv,
    winPb, winPb2, pbFmcg, pbCig, pb2Fmcg, pb2Cig, shortName, MULT, derived, epsSep, val, epsCagrHist, epsCagrFwd, SENS, QE, NC_YE, evHist, HEV, scrEv, HEVS, EVM, ttmEbitda, evNow, evTtmNow, multOk, evOk,
    rating, ruleText, buyBelow, sellAbove, ST, HIST, divYield, fcfYield, keV, impliedPeNow, perTurn };
};

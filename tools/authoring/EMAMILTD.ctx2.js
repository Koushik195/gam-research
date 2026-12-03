// Emami initiation, context part 2: FMCG sector factor (PLAYBOOK §7c, set 1-Dec-2026; Emami excluded from its own factor:
// −28.05% P/E, −28.5% EV/EBITDA), same-window peer moves for the sensitivities, derived multiples, EV/EBITDA history,
// checks, rating and street. Called from EMAMILTD.ctx.js with its exports.
module.exports = (X, { peersAsOf, buyAt, sellAt, ratingFor, ruleText }) => {
  const { fs, path, ROOT, D, M, S, F, V, AS, SC, ASOF, POST_FROM, price, SHARES, mcap, sep, half, medOf, statOf, HX, HXB, HN, HA, HP, H12, HW, epsRep, cagr, engNet26, epsSepAdj } = X;
  // 4) Sector factor: the other ten FMCG-set names' trailing multiples at the 30-Sep close vs their medians over a window
  const USED = D.peers.set, EXTRA = Object.keys(D.peers.excluded), ALLS = ['EMAMILTD', ...USED, ...EXTRA];
  const PEERS = peersAsOf(ALLS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
  const RAW = {}; const rawOf = sym => (RAW[sym] ||= JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')));
  const medFrom = (sym, key, sub, from = '2021-09-30') => { const v = (rawOf(sym).charts?.[key]?.[sub] || []).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]); if (!v.length) return null; const s = v.sort((a, c) => a - c), i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
  const MED5 = Object.fromEntries(ALLS.map(s => [s, medFrom(s, 'pe', 'Price to Earning')])), MED5EV = Object.fromEntries(ALLS.map(s => [s, medFrom(s, 'evEbitda', 'EV Multiple')]));
  const rnd1 = v => Math.round(v * 10) / 10; // sector-factor.js rounds each peer's move to one decimal
  const dr = (cur, m) => (cur && m ? rnd1((cur / m - 1) * 100) : null);
  const derate = Object.fromEntries(ALLS.map(s => [s, dr(P[s]?.pe, MED5[s])])), derateEv = Object.fromEntries(ALLS.map(s => [s, dr(P[s]?.evEbitda, MED5EV[s])]));
  const sectorCalc = medOf(USED.map(s => derate[s])), sectorEv = medOf(USED.map(s => derateEv[s]));
  const moveFrom = from => medOf(USED.map(s => dr(P[s]?.pe, medFrom(s, 'pe', 'Price to Earning', from))));
  const sectorPost = moveFrom(POST_FROM), sector12 = moveFrom('2025-09-30');
  const SET_FACTOR = D.peers.factorSet, SET_FACTOR_EV = D.peers.factorEvSet, FPOST = D.peers.factorPost, F12 = D.peers.factor12m;
  const FACTOR_DIFF = Math.abs(sectorCalc - SET_FACTOR) > 0.05 || Math.abs(sectorEv - SET_FACTOR_EV) > 0.05;
  if (FACTOR_DIFF) console.warn(`WARNING: reproduced FMCG factor ${sectorCalc.toFixed(2)}% / ${sectorEv.toFixed(2)}% differs from the settled ${SET_FACTOR}% / ${SET_FACTOR_EV}%`);
  if (Math.abs(sectorPost - FPOST) > 0.05 || Math.abs(sector12 - F12) > 0.05) console.warn(`WARNING: same-window moves ${sectorPost.toFixed(2)}% / ${sector12.toFixed(2)}% differ from deep.json ${FPOST}% / ${F12}%`);
  const k = 1 + SET_FACTOR / 100, kev = 1 + SET_FACTOR_EV / 100, kpost = 1 + FPOST / 100, k12 = 1 + F12 / 100;
  const ownDr = derate.EMAMILTD, ownDrEv = derateEv.EMAMILTD;
  const noPghh = medOf(USED.filter(s => s !== 'PGHH').map(s => derate[s]));
  const HPC_PEERS = ['HINDUNILVR', 'DABUR', 'MARICO', 'COLPAL', 'GODREJCP'], hpcPeers = medOf(HPC_PEERS.map(s => derate[s]));
  const shortName = s => ({ EMAMILTD: 'Emami', DABUR: 'Dabur', BRITANNIA: 'Britannia', HINDUNILVR: 'Hindustan Unilever', ITC: 'ITC', MARICO: 'Marico', GODREJCP: 'Godrej Consumer', COLPAL: 'Colgate-Palmolive', TATACONSUM: 'Tata Consumer', PGHH: 'P&G Hygiene', GILLETTE: 'Gillette India', NESTLEIND: 'Nestlé India', JYOTHYLAB: 'Jyothy Labs' }[s] || s);

  // 5) Derived P/E multiples: base = house median since Apr-2021 (reported EPS) x factor; bull/bear = 75th/25th percentile x factor
  const MULT = { base: half(HX.med * k), bull: half(HX.p75 * k), bear: half(HX.p25 * k) }, derived = HX.med * k;
  const epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
  const val = m => Math.round(m * epsSep.base / 10) * 10;
  const epsCagrHist = cagr(epsRep[2021], epsRep[2026], 5), epsCagrFwd = cagr(epsRep[2026], F.eps[2], 3), pbtCagrFwd = cagr(M.annual.pbt.at(-1), F.pbt[2], 3);
  const keV = V.ke, roeSus = Math.round(F.roe[2]), gSus = 7, justPe = (1 - gSus / roeSus) / ((keV - gSus) / 100);
  const SENS = { bei: half(HXB.med * k), norm: half(HN.med * k), adj: half(HA.med * k), post: half(HP.med * kpost), w12: half(H12.med * k12), allWeeks: half(HW.med * k), noFactor: half(HX.med),
    own: half(HX.med * (1 + ownDr / 100)), mid: half(HX.med * (1 + (SET_FACTOR + ownDr) / 200)), noPghh: half(HX.med * (1 + noPghh / 100)), hpc: half(HX.med * (1 + hpcPeers / 100)), gordon: half(justPe) };
  const valAdj = Math.round(SENS.adj * epsSepAdj / 10) * 10; // adjusted-EPS multiple on adjusted Sep-28E EPS

  // 6) EV/EBITDA cross-check: Screener's trailing EV/EBITDA since Apr-2021 x the EV factor
  const scrEv = (S.charts.evEbitda['EV Multiple'] || []).filter(([d, x]) => d >= '2021-04-01' && d <= ASOF && x > 0), HEV = statOf(scrEv.map(x => x[1]));
  const EVM = { base: half(HEV.med * kev), bull: half(HEV.p75 * kev), bear: half(HEV.p25 * kev) };
  const ttmEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0), evNow = mcap - engNet26, evTtmNow = evNow / ttmEbitda;

  // 7) Checks: assumptions carry the derived multiples; targets come from the P/E value
  const PEM = AS.valuation.blend.methods.find(x => x.key === 'pe'), EVA = AS.valuation.blend.methods.find(x => x.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a[key] === c[key]);
  const multOk = same(PEM.multiple, MULT), evOk = same(EVA.multiple, EVM);
  if (!process.env.TP_NOCHECK) {
    if (!multOk || !evOk) throw new Error(`EMAMILTD: assumptions multiples differ from the derivation (P/E ${JSON.stringify(MULT)}, EV ${JSON.stringify(EVM)}); run node tools/authoring/EMAMILTD.mult.js`);
    [['base', V.tp, V], ['bull', SC.bull.tp, SC.bull], ['bear', SC.bear.tp, SC.bear]].forEach(([c, tp, X2]) => { const pv = X2.blend.methods.find(m => m.key === 'pe').value; if (tp !== Math.round(pv / 10) * 10) throw new Error(`EMAMILTD ${c} target ${tp} is not the P/E value ${Math.round(pv)}`); });
  }

  // 8) Rating (house rule, never typed) and the street on 30-Sep-2026
  const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
  const ST = D.street.brokers, br = n => ST.find(s => s.broker === n), withTp = ST.filter(s => s.tp), postQ1 = ST.filter(s => s.tp && s.date >= '2026-08');
  const medTp = medOf(postQ1.map(s => s.tp)), peStreet = ST.filter(s => s.method === 'P/E');
  const atOurs = s => { const x = parseFloat(s.multiple), on = s.on || ''; const i = /Jun-28/.test(on) ? [0.75, 0.25] : /Mar-28|FY28/.test(on) ? [1, 0] : null; if (!x || !i) return null; const e = F.eps[1] * i[0] + F.eps[2] * i[1], a = s.basis === 'adjusted' ? X.amortPs[1] * i[0] + X.amortPs[2] * i[1] : 0; return Math.round(x * (e + a) / 10) * 10; };
  const divYield = F.dps[0] / price * 100, fcfYield = F.fcf[1] / mcap * 100;
  return { USED, EXTRA, ALLS, PEERS, P, MED5, MED5EV, derate, derateEv, sectorCalc, sectorEv, sectorPost, sector12, SET_FACTOR, SET_FACTOR_EV, FPOST, F12, FACTOR_DIFF, k, kev, kpost, k12, ownDr, ownDrEv, noPghh, HPC_PEERS, hpcPeers, shortName,
    MULT, derived, epsSep, val, epsCagrHist, epsCagrFwd, pbtCagrFwd, keV, roeSus, gSus, justPe, SENS, valAdj, scrEv, HEV, EVM, ttmEbitda, evNow, evTtmNow, multOk, evOk,
    rating, ruleText, buyBelow, sellAbove, ST, br, withTp, postQ1, medTp, peStreet, atOurs, divYield, fcfYield };
};

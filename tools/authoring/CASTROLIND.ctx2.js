// Castrol India initiation, context part 2: sector factor (thin-peer rule, PLAYBOOK §7c), derived multiples, own EV/EBITDA
// history, sensitivities, open-offer arithmetic, checks, rating and street. Called from CASTROLIND.ctx.js with its exports.
module.exports = (X, { peersAsOf, buyAt, sellAt, ratingFor, ruleText }) => {
  const { fs, path, ROOT, D, M, S, F, V, A, AS, SC, ASOF, half, medOf, statOf, b, sep, price, SHARES, mcap, HR, HX, HW, H12, PX, releasedBy, engNet25, OM, OO, cagr, epsRep } = X;
  // 4) Sector factor: trailing P/E (and EV/EBITDA) at the 30-Sep close vs five-year medians (sector-factor.js method)
  const PR = D.peers, USED = PR.set, EXTRA = Object.keys(PR.excluded);
  const FMCG = ['HINDUNILVR', 'ITC', 'BRITANNIA', 'DABUR', 'MARICO', 'GODREJCP', 'COLPAL', 'TATACONSUM', 'EMAMILTD', 'PGHH', 'GILLETTE'];
  const ALLS = ['CASTROLIND', ...USED, ...EXTRA, ...FMCG];
  const PEERS = peersAsOf(ALLS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
  const rawOf = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
  const med5 = (sym, key, sub, from = '2021-09-30') => { const v = (rawOf(sym).charts?.[key]?.[sub] || []).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]); if (!v.length) return null; const s = v.sort((a, c) => a - c), i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
  const MED5 = Object.fromEntries(ALLS.map(s => [s, med5(s, 'pe', 'Price to Earning')])), MED5EV = Object.fromEntries(ALLS.map(s => [s, med5(s, 'evEbitda', 'EV Multiple')]));
  const rnd1 = v => Math.round(v * 10) / 10; // sector-factor.js rounds each peer's move to one decimal
  const dr = (cur, m) => (cur && m ? rnd1((cur / m - 1) * 100) : null);
  const derate = Object.fromEntries(ALLS.map(s => [s, dr(P[s]?.pe, MED5[s])])), derateEv = Object.fromEntries(ALLS.map(s => [s, dr(P[s]?.evEbitda, MED5EV[s])]));
  const sectorCalc = medOf(USED.map(s => derate[s])), sectorEv = medOf(USED.map(s => derateEv[s]));
  const SET_FACTOR = PR.factorSet, SET_FACTOR_EV = PR.factorEvSet;
  const FACTOR_DIFF = Math.abs(sectorCalc - SET_FACTOR) > 0.05 || Math.abs(sectorEv - SET_FACTOR_EV) > 0.05;
  if (FACTOR_DIFF) console.warn(`WARNING: reproduced factor ${sectorCalc.toFixed(2)}% / ${sectorEv.toFixed(2)}% differs from the set ${SET_FACTOR}% / ${SET_FACTOR_EV}%`);
  const k = 1 + SET_FACTOR / 100, kev = 1 + SET_FACTOR_EV / 100, ownDr = derate.CASTROLIND, ownDrEv = derateEv.CASTROLIND;
  const ALT = { pair: medOf(['GULFOILLUB', 'VEEDOL'].map(s => derate[s])), petro: medOf(['GULFOILLUB', 'VEEDOL', 'IOC', 'RELIANCE'].map(s => derate[s])),
    full: medOf([...USED, ...EXTRA].map(s => derate[s])), fmcg: medOf(FMCG.map(s => derate[s])) };
  [['pair', -18.30], ['petro', -8.75], ['full', -2.35], ['fmcg', -28.30]].forEach(([key, v]) => { if (Math.abs(ALT[key] - v) > 0.05) console.warn(`WARNING: ${key} factor ${ALT[key]} vs ${v} (sector-factor.js)`); });
  const shortName = s => ({ CASTROLIND: 'Castrol India', GULFOILLUB: 'Gulf Oil Lubricants', VEEDOL: 'Tide Water (Veedol)', IOC: 'Indian Oil', RELIANCE: 'Reliance', ONGC: 'ONGC', OIL: 'Oil India', GAIL: 'GAIL', PETRONET: 'Petronet LNG', BPCL: 'BPCL', HINDPETRO: 'HPCL', MRPL: 'MRPL', CHENNPETRO: 'Chennai Petroleum' }[s] || s);

  // 5) Derived P/E multiples: base = own forward median since Apr-2021 x factor; bull/bear = 75th/25th percentile x factor
  const MULT = { base: half(HR.med * k), bull: half(HR.p75 * k), bear: half(HR.p25 * k) }, derived = HR.med * k;
  const epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
  const R = AS.valuation.blend.round, val = m => Math.round(m * epsSep.base / R) * R;
  const SENS = { exEps: half(HX.med * k), allWeeks: half(HW.med * k), noFactor: half(HR.med), own: half(HR.med * (1 + ownDr / 100)),
    pair: half(HR.med * (1 + ALT.pair / 100)), petro: half(HR.med * (1 + ALT.petro / 100)), full: half(HR.med * (1 + ALT.full / 100)), fmcg: half(HR.med * (1 + ALT.fmcg / 100)), w12: half(H12.med) };
  const epsCagrHist = cagr(epsRep[2021], epsRep[2025], 4), epsCagrFwd = cagr(epsRep[2025], F.eps[2], 3);

  // 6) Own trailing EV/EBITDA since Apr-2021: (market value − net cash at the last December, from its release) / trailing EBITDA
  const QS = S.charts.margins['Quarter Sales'], QO = Object.fromEntries(S.charts.margins.OPM.map(([d, v]) => [d, v]));
  const QE = QS.filter(([d]) => QO[d] != null && d <= ASOF).map(([d, s]) => [d, s * QO[d] / 100]);
  const NC_YE = {}; A.labels.forEach((l, i) => (NC_YE[2000 + +l.slice(2)] = (A.cash[i] || 0) + (A.investments[i] || 0) - (A.borrowings[i] || 0)));
  const ncAt = d => { let v = null; for (const y of Object.keys(NC_YE).map(Number).sort()) if (`${y + 1}-02-15` <= d) v = NC_YE[y]; return v; };
  const ttmEbitdaAt = d => { const rel = QE.filter(([q]) => releasedBy(q, d)); return rel.length < 4 ? null : rel.slice(-4).reduce((s, x) => s + x[1], 0); };
  const evHist = PX.filter(([d]) => d >= '2021-04-01').map(([d, p]) => { const e = ttmEbitdaAt(d), nc = ncAt(d); return e && nc != null ? [d, Math.round((p * SHARES - nc) / e * 10) / 10] : null; }).filter(Boolean);
  const HEV = statOf(evHist.map(x => x[1]));
  const EVM = { base: half(HEV.med * kev), bull: half(HEV.p75 * kev), bear: half(HEV.p25 * kev) };
  const ttmEbitda = X.SQ.slice(-4).reduce((s, q) => s + q.ebitda, 0), evNow = mcap - engNet25, evTtmNow = evNow / ttmEbitda;

  // 7) Open offer (PA 24-Dec-2025): ₹194.04 + 10% a year from 23-Dec-2025 to the DPS date; dividends since the PA possibly deducted
  const offerAt = (date, deduct = true) => OO.initialPrice * (1 + OM.ratePa / 100 * (new Date(date) - new Date(OM.from)) / 864e5 / 365) - (deduct ? OM.dividendsSincePA : 0);
  ['2026-09-30', '2026-12-30'].forEach(d => { const g = offerAt(d, false); if (!(Math.abs(g - (d < '2026-10' ? OM.valueIfDpsAt30Sep.gross : OM.valueIfDpsEndDec.gross)) <= 0.05)) throw new Error(`CASTROLIND offer arithmetic ${d}: ${g}`); });
  const accept = OO.pctEquity / (100 - 51); // if every public holder tenders
  const tenderAll = tp => accept * offerAt('2026-12-30') + (1 - accept) * tp;

  // 8) Checks: assumptions carry the derived multiples; targets come from the P/E value
  const PEM = AS.valuation.blend.methods.find(x => x.key === 'pe'), EVA = AS.valuation.blend.methods.find(x => x.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a?.[key] === c[key]);
  const multOk = same(PEM.multiple, MULT), evOk = same(EVA?.multiple, EVM);
  if (!process.env.TP_NOCHECK) {
    if (!multOk || !evOk) throw new Error(`CASTROLIND: assumptions multiples differ from the derivation (P/E ${JSON.stringify(MULT)}, EV ${JSON.stringify(EVM)}); run node tools/authoring/CASTROLIND.mult.js`);
    [['base', V.tp, V], ['bull', SC.bull.tp, SC.bull], ['bear', SC.bear.tp, SC.bear]].forEach(([c, tp, X2]) => { const pv = X2.blend.methods.find(m => m.key === 'pe').value; if (tp !== Math.round(pv / R) * R) throw new Error(`CASTROLIND ${c} target ${tp} is not the P/E value ${Math.round(pv)}`); });
  }

  // 9) Rating (house rule, never typed) and the street on 30-Sep-2026
  const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
  const ST = D.street, medTp = medOf(ST.map(s => s.tp));
  const divYield = F.dps[0] / price * 100, fcfYield = F.fcf[1] / mcap * 100;
  return { USED, EXTRA, FMCG, ALLS, PEERS, P, MED5, MED5EV, derate, derateEv, sectorCalc, sectorEv, SET_FACTOR, SET_FACTOR_EV, FACTOR_DIFF, k, kev, ownDr, ownDrEv, ALT, shortName,
    MULT, derived, epsSep, R, val, SENS, epsCagrHist, epsCagrFwd, QE, evHist, HEV, EVM, ttmEbitda, evNow, evTtmNow, offerAt, accept, tenderAll, multOk, evOk,
    rating, ruleText, buyBelow, sellAbove, ST, medTp, divYield, fcfYield };
};

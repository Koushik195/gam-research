// P&G Hygiene and Health Care initiation, context part 2 (called from PGHH.ctx.js with its exports): the FMCG sector factor (PLAYBOOK
// §7c, set 1-Dec-2026: PGHH is in the eleven-name set, so the median of the other ten: P/E −27.4%, EV/EBITDA −26.4%,
// reproduced per peer at the 30-Sep close the way sector-factor.js does), the same-window moves for the post-break and
// 12-month windows (sensitivity rows, 1-Dec decision), the derived multiples (own forward median x factor, nearest half-turn;
// bull/bear = 75th/25th percentile x factor), PGHH's own trailing EV/EBITDA history, the checks that assumptions.json
// carries the derived multiples and that targets equal the P/E value, the rating (house rule) and the street.
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
module.exports = X => {
  const { fs, path, ROOT, D, M, S, F, V, A, AS, SC, ASOF, FROM, BREAK, price, SHARES, mcap, sep, half, medOf, statOf, cagr, HB, HW, HV, HAM, HBRK, HA24, H12, PX, QS, OPM, COMP, netCash26, peFY28 } = X;
  // 5) Sector factor: the other ten FMCG-set names' trailing multiples at the 30-Sep close vs their medians over a window
  const USED = D.peers.set, EXTRA = Object.keys(D.peers.excluded), ALLS = ['PGHH', ...USED, ...EXTRA];
  const PEERS = peersAsOf(ALLS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
  const rawOf = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
  const RAW = Object.fromEntries(ALLS.map(s => [s, rawOf(s)]));
  const medW = (sym, key, sub, from = '2021-09-30') => { const v = (RAW[sym].charts?.[key]?.[sub] || []).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]); if (!v.length) return null; const s = v.sort((a, c) => a - c), i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
  const rnd1 = v => Math.round(v * 10) / 10; // sector-factor.js rounds each peer's move to one decimal
  const dr = (cur, m) => (cur && m ? rnd1((cur / m - 1) * 100) : null);
  const moves = (key, sub, fld, from) => Object.fromEntries(ALLS.map(s => [s, dr(P[s]?.[fld], medW(s, key, sub, from))]));
  const MED5 = Object.fromEntries(ALLS.map(s => [s, medW(s, 'pe', 'Price to Earning')])), MED5EV = Object.fromEntries(ALLS.map(s => [s, medW(s, 'evEbitda', 'EV Multiple')]));
  const derate = moves('pe', 'Price to Earning', 'pe'), derateEv = moves('evEbitda', 'EV Multiple', 'evEbitda');
  const derateBrk = moves('pe', 'Price to Earning', 'pe', BREAK), derateBrkEv = moves('evEbitda', 'EV Multiple', 'evEbitda', BREAK), derate12 = moves('pe', 'Price to Earning', 'pe', '2025-09-30');
  const setMed = o => medOf(USED.map(s => o[s]));
  const sectorCalc = setMed(derate), sectorEv = setMed(derateEv), sectorBrk = setMed(derateBrk), sectorBrkEv = setMed(derateBrkEv), sector12 = setMed(derate12);
  const SET_FACTOR = D.peers.factorSet, SET_FACTOR_EV = D.peers.factorEvSet, FBRK = D.peers.factorBreak, F12 = D.peers.factor12m;
  const FACTOR_DIFF = Math.abs(sectorCalc - SET_FACTOR) > 0.05 || Math.abs(sectorEv - SET_FACTOR_EV) > 0.05 || Math.abs(sectorBrk - FBRK) > 0.05 || Math.abs(sector12 - F12) > 0.05;
  if (FACTOR_DIFF) console.warn(`WARNING: reproduced FMCG factor ${sectorCalc.toFixed(2)}% / EV ${sectorEv.toFixed(2)}% / post-break ${sectorBrk.toFixed(2)}% / 12m ${sector12.toFixed(2)}% differs from the settled ${SET_FACTOR}% / ${SET_FACTOR_EV}% / ${FBRK}% / ${F12}%`);
  const k = 1 + SET_FACTOR / 100, kev = 1 + SET_FACTOR_EV / 100, kbrk = 1 + FBRK / 100, k12 = 1 + F12 / 100, kA24 = 1 + D.peers.factorApr24 / 100;
  const ownDr = derate.PGHH, ownDrEv = derateEv.PGHH;
  const noGil = medOf(USED.filter(s => s !== 'GILLETTE').map(s => derate[s]));
  const MNC_PEERS = ['HINDUNILVR', 'COLPAL', 'GILLETTE'], mncPeers = medOf(MNC_PEERS.map(s => derate[s]));
  const HPC_PEERS = ['HINDUNILVR', 'DABUR', 'MARICO', 'GODREJCP', 'COLPAL', 'EMAMILTD', 'GILLETTE'], hpcPeers = medOf(HPC_PEERS.map(s => derate[s]));
  const shortName = s => ({ GILLETTE: 'Gillette India', COLPAL: 'Colgate-Palmolive', DABUR: 'Dabur', BRITANNIA: 'Britannia', HINDUNILVR: 'Hindustan Unilever', ITC: 'ITC', MARICO: 'Marico', GODREJCP: 'Godrej Consumer', TATACONSUM: 'Tata Consumer', EMAMILTD: 'Emami', PGHH: 'P&G Hygiene', NESTLEIND: 'Nestlé India', JYOTHYLAB: 'Jyothy Labs' }[s] || s);

  // 6) Derived P/E multiples: base = median since Apr-2021 (reported EPS; FY-change mapping) x factor; bull/bear = 75th/25th percentile x factor
  const MULT = { base: half(HB.med * k), bull: half(HB.p75 * k), bear: half(HB.p25 * k) }, derived = HB.med * k;
  const peMetric = (b, e) => b?.methods?.find(m => m.key === 'pe')?.metric ?? sep(e); // the engine's unrounded Sep-28E EPS, so the page shows one figure
  const epsSep = { base: peMetric(V.blend, F.eps), bull: peMetric(SC.bull.blend, SC.bull.eps), bear: peMetric(SC.bear.blend, SC.bear.eps) };
  const val = m => Math.round(m * epsSep.base / 10) * 10;
  const epsCagrHist = cagr(COMP[2021].eps, COMP[2026].eps, 5), epsCagrFwd = cagr(COMP[2026].eps, F.eps[2], 3);
  const keV = V.ke, roeSus = F.roe[2], gSus = 8, justPe = (1 - gSus / roeSus) / ((keV - gSus) / 100);
  const SENS = { vrs: half(HV.med * k), allWeeks: half(HW.med * k), aprMar: half(HAM.med * k), noFactor: half(HB.med), own: half(HB.med * (1 + ownDr / 100)), mid: half(HB.med * (1 + (SET_FACTOR + ownDr) / 200)),
    brk: half(HBRK.med * kbrk), w12: half(H12.med * k12), noGil: half(HB.med * (1 + noGil / 100)), a24: half(HA24.med * kA24), mofsl: 35, today: Math.round(price / ((F.eps[0] + F.eps[1]) / 2) * 10) / 10, mnc: half(HB.med * (1 + mncPeers / 100)), hpc: half(HB.med * (1 + hpcPeers / 100)), gordon: half(justPe) };

  // 7) Own trailing EV/EBITDA since Apr-2021: (market value − cash at the last balance sheet, from its release) / trailing EBITDA
  //    (quarterly sales x OPM from Screener's chart, counted only once released; June year-ends before 2025, March after)
  const rel = q => { const dt = new Date(q), yearEnd = q < '2025-01-01' ? dt.getUTCMonth() === 5 : dt.getUTCMonth() === 2; dt.setUTCDate(dt.getUTCDate() + (yearEnd ? 60 : 45)); return dt.toISOString().slice(0, 10); };
  const QE = Object.keys(QS).sort().map(d => [d, QS[d] * OPM[d] / 100, rel(d)]);
  const NC = A.labels.map((l, i) => [/^Jun/.test(l) ? `20${l.slice(3)}-08-30` : `20${l.slice(2)}-05-30`, (A.cash[i] || 0) + (A.investments[i] || 0) - (A.borrowings[i] || 0)]).filter(x => x[1] > 0);
  const ncAt = d => { let v = null; for (const [from, x] of NC) if (from <= d) v = x; return v; };
  const ttmEbitdaAt = d => { const r = QE.filter(x => x[2] <= d); return r.length < 4 ? null : r.slice(-4).reduce((s, x) => s + x[1], 0); };
  const evHist = PX.filter(([d]) => d >= FROM).map(([d, p]) => { const e = ttmEbitdaAt(d), nc = ncAt(d); return e && nc != null ? [d, Math.round((p * SHARES - nc) / e * 10) / 10] : null; }).filter(Boolean);
  const HEV = statOf(evHist.map(x => x[1]));
  const scrEv = (S.charts.evEbitda['EV Multiple'] || []).filter(([d, x]) => d >= FROM && d <= ASOF && x > 0), HEVS = statOf(scrEv.map(x => x[1]));
  const EVM = { base: half(HEV.med * kev), bull: half(HEV.p75 * kev), bear: half(HEV.p25 * kev) };
  const ttmEbitda = ttmEbitdaAt(ASOF), evNow = mcap - netCash26, evTtmNow = evNow / ttmEbitda, evFy28 = (mcap - F.treasury[0]) / F.ebitda[1];
  const ebT = fy => (fy >= 2027 ? F.ebitda[fy - 2027] : COMP[fy].ebitda);
  const ebitdaTrough = [2022, 2023, 2024, 2025, 2026, 2027, 2028].map(fy => ({ fy, ratio: ebT(fy) / Math.max(ebT(fy - 1), ebT(fy - 2), ebT(fy - 3)) }));
  if (ebitdaTrough.some(t => t.ratio < 0.5)) throw new Error('PGHH EBITDA trough year in the EV/EBITDA window');

  // 8) Checks: assumptions carry the derived multiples; targets come from the P/E value
  const PEM = AS.valuation.blend.methods.find(x => x.key === 'pe'), EVA = AS.valuation.blend.methods.find(x => x.key === 'ev');
  const same = (a, c) => ['base', 'bull', 'bear'].every(key => a[key] === c[key]);
  const multOk = same(PEM.multiple, MULT), evOk = same(EVA.multiple, EVM);
  if (!process.env.TP_NOCHECK) {
    if (!multOk || !evOk) throw new Error(`PGHH: assumptions multiples differ from the derivation (P/E ${JSON.stringify(MULT)}, EV ${JSON.stringify(EVM)}); run node tools/authoring/PGHH.mult.js`);
    [['base', V.tp, V], ['bull', SC.bull.tp, SC.bull], ['bear', SC.bear.tp, SC.bear]].forEach(([c, tp, X2]) => { const pv = X2.blend.methods.find(m => m.key === 'pe').value; if (tp !== Math.round(pv / 10) * 10) throw new Error(`PGHH ${c} target ${tp} is not the P/E value ${Math.round(pv)}`); });
  }

  // 9) Rating (house rule, never typed) and the street on 30-Sep-2026
  const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
  const ST = D.street.brokers, br = n => ST.find(s => s.broker === n), latest = [ST[0]], peStreet = ST.filter(s => s.method === 'P/E');
  const divYield = F.dps[0] / price * 100, fcfYield = F.fcf[1] / mcap * 100, fwdNowBrk = (peFY28 / HBRK.med - 1) * 100;
  return { USED, EXTRA, ALLS, PEERS, P, MED5, MED5EV, derate, derateEv, derateBrk, derateBrkEv, derate12, sectorCalc, sectorEv, sectorBrk, sectorBrkEv, sector12, SET_FACTOR, SET_FACTOR_EV, FBRK, F12, FACTOR_DIFF, k, kev, kbrk, k12, ownDr, ownDrEv, noGil, MNC_PEERS, mncPeers, HPC_PEERS, hpcPeers, shortName,
    MULT, derived, epsSep, val, epsCagrHist, epsCagrFwd, keV, roeSus, gSus, justPe, SENS, QE, NC, evHist, HEV, scrEv, HEVS, EVM, ttmEbitda, evNow, evTtmNow, evFy28, ebitdaTrough, multOk, evOk,
    rating, ruleText, buyBelow, sellAbove, ST, br, latest, peStreet, divYield, fcfYield, fwdNowBrk };
};

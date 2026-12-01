// Oil India context, part 2: holdings, the implied core-P/E history, the sector move, the SOTP per case and the P/E cross-check.
// Loaded by OIL.ctx.js (do not run on its own).
const X = require('./OIL.ctx');
const { C, D, M, V, F, ASOF, CLOSE, n0, n1, pc, half, r05, med, pct, price, sh, mcap, ps, CASES, scr, NSTAKE, NRLBOOK, nrlBookSep27,
  coreSep, fyOf, fwdCore, troughCore, forwardMedian, peersAsOf, buyAt, sellAt, ratingFor } = X;

// 5) Holdings. Indian Oil: listed, at market. NRL: book x the listed refiners' P/B. Mozambique: share of cost. Others: cost.
const ST = C.stakes.listed, LSYM = Object.keys(ST);
const stakeMv = Object.fromEntries(LSYM.map(s => [s, ST[s].sharesCr * CLOSE[s]]));
const listedMv = LSYM.reduce((t, s) => t + stakeMv[s], 0);
const DISC = { base: 20, bull: 20, bear: 25 }; // §7c: 20% unless the street clearly differs (BOB 20%; MOSL, PL, HSIE 25%; Emkay 30%)
// NRL multiple: listed refiners' price-to-book (Screener weekly P/B), set = IOC, BPCL, MRPL, CHENNPETRO (HPCL excluded as for IOC)
const REF = ['IOC', 'BPCL', 'MRPL', 'CHENNPETRO'], REF_X = 'HINDPETRO';
const pbSer = s => (scr(s).charts?.pb?.['Price to book value'] || []).filter(([d, x]) => d <= ASOF && x > 0);
const PBMED5 = Object.fromEntries([...REF, REF_X].map(s => [s, med(pbSer(s).filter(([d]) => d >= '2021-09-30').map(x => x[1]))]));
const PBNOW = Object.fromEntries([...REF, REF_X].map(s => [s, pbSer(s).slice(-1)[0][1]]));
const pbMove = Object.fromEntries([...REF, REF_X].map(s => [s, (PBNOW[s] / PBMED5[s] - 1) * 100]));
const refPbLevel = med(REF.map(s => PBMED5[s])), refPbMove = med(REF.map(s => pbMove[s]));
const NRLPB = { base: r05(refPbLevel * (1 + refPbMove / 100)), bull: r05(refPbLevel), bear: r05(Math.min(...REF.map(s => PBMED5[s])) * (1 + refPbMove / 100)) };
const NRLV = Object.fromEntries(CASES.map(c => [c, nrlBookSep27 * NSTAKE * NRLPB[c] * (1 - DISC[c] / 100)]));
const MOZ = C.stakes.mozambique.costCr, MOZPS = { base: (64 + 37) / 2, bull: 64, bear: 37 }; // BOB at cost (Rs64/sh), MOSL 0.5x equity (Rs37/sh)
const MOZV = Object.fromEntries(CASES.map(c => [c, MOZPS[c] * sh])), MOZR = MOZV.base / MOZ.FY26;
const UC = C.stakes.unlistedCostCr, UNL = Object.values(UC).reduce((t, v) => t + v, 0);

// 6) Core multiple from Oil India's own history: implied forward core P/E =
//    (market value - Indian Oil x 0.8 - NRL book x 69.63% x refiners' five-year median P/B x 0.8 - Mozambique x 77% of cost - others at cost) / next-FY core profit
const at = (ser, d) => { let v = null; for (const [x, p] of ser) { if (x <= d) v = p; else break; } return v; };
const PX = X.S.charts.price.Price, SPX = Object.fromEntries(LSYM.map(s => [s, scr(s).charts.price.Price]));
const cur = d => `FY${String(fyOf(d) - 1).slice(2)}`; // fiscal year the date falls in
const nrlAt = (d, pb = refPbLevel) => NRLBOOK[cur(d)] * NSTAKE * pb * (1 - DISC.base / 100);
const mozAt = d => MOZR * (MOZ[cur(d)] ?? MOZ.FY26);
const impliedAt = (d, oPx, basis = 'norm') => { const mc = oPx * sh, L = LSYM.reduce((t, s) => t + ST[s].sharesCr * (d === ASOF ? CLOSE[s] : at(SPX[s], d)), 0), N = nrlAt(d), Z = mozAt(d), resid = mc - L * (1 - DISC.base / 100) - N - Z - UNL, fc = fwdCore(fyOf(d), basis); return { d, px: oPx, mc, L, N, Z, resid, fc, fy: `FY${String(fyOf(d)).slice(2)}`, pe: resid / fc }; };
const WK = PX.filter(([d]) => d >= '2021-04-01' && d <= ASOF);
const implAll = WK.map(([d, p]) => impliedAt(d, p)), impl = implAll.filter(r => !troughCore.includes(r.fy));
const implRep = WK.map(([d, p]) => impliedAt(d, p, 'rep')).filter(r => !troughCore.includes(r.fy));
const implMed = med(impl.map(r => r.pe)), implP25 = pct(impl.map(r => r.pe), 0.25), implP75 = pct(impl.map(r => r.pe), 0.75);
const implMedAll = med(implAll.map(r => r.pe)), implMedRep = med(implRep.map(r => r.pe));
const implNow = impliedAt(ASOF, price);
const implSepNow = (mcap - listedMv * (1 - DISC.base / 100) - NRLV.base - MOZV.base - UNL) / coreSep('base');

// 7) Sector move (§7c): the oil-and-gas set used for ONGC, with ONGC in and Oil India out
const PEER_SYMS = D.peers.set, EXCL = Object.keys(D.peers.excluded).filter(s => s !== 'OIL'), USED = PEER_SYMS.filter(s => !EXCL.includes(s));
const PEERS = peersAsOf(['OIL', ...PEER_SYMS, 'MRPL', 'CHENNPETRO'], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const med5 = s => med((scr(s).charts?.pe?.['Price to Earning'] || []).filter(([d, x]) => d <= ASOF && d >= '2021-09-30' && x > 0).map(x => x[1]));
const MED5 = Object.fromEntries(['OIL', ...PEER_SYMS, 'MRPL', 'CHENNPETRO'].map(s => [s, med5(s)]));
const derate = Object.fromEntries(Object.keys(MED5).map(s => [s, P[s]?.pe && MED5[s] ? (P[s].pe / MED5[s] - 1) * 100 : null]));
const sectorDr = med(USED.map(s => derate[s])), k = 1 + sectorDr / 100;
const subDr = Object.fromEntries(Object.entries(D.peers.subsets).map(([n, ss]) => [n, med(ss.filter(s => USED.includes(s)).map(s => derate[s]))]));
// Core multiple (base): Oil India's own one-year-forward P/E on reported standalone EPS since Apr-2021 (forwardMedian, trough years
// left out) x the sector move. The look-through history above cannot be used on its own: valued as we value them today, the holdings
// were worth ~all of Oil India's market value in FY22-FY24, so the residual core P/E is ~zero or negative (median 0.4x). It is shown
// as an exhibit, with its median since Apr-2025 (after the market began to price the holdings) as a sensitivity row.
const FM = forwardMedian('OIL', M);
const fmP25 = pct(FM.series.map(x => x[1]), 0.25), fmP75 = pct(FM.series.map(x => x[1]), 0.75);
const PEM = { base: half(FM.median * k), bull: half(fmP75 * k), bear: half(fmP25 * k) };
const CM = { ...PEM };
const implRecent = implAll.filter(r => r.d >= '2025-04-01'), implMedRecent = med(implRecent.map(r => r.pe)), CMrecent = half(implMedRecent * k);

// 8) SOTP per case (Rs crore)
const sotpCase = c => { const core = CM[c] * coreSep(c), disc = -DISC[c] / 100 * listedMv; return { core, ...stakeMv, disc, nrl: NRLV[c], moz: MOZV[c], unl: UNL, total: core + listedMv + disc + NRLV[c] + MOZV[c] + UNL }; };
const SOTP = Object.fromEntries(CASES.map(c => [c, sotpCase(c)]));

// 9) P/E cross-check on reported standalone EPS uses the same PEM multiples (above)

const BM = V.blend?.methods || [], mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const STR = D.street.brokers, current = STR.filter(s => /^Current/.test(s.standing) && s.tp), medTp = med(current.map(s => s.tp));
const shortName = s => ({ ONGC: 'ONGC', OIL: 'Oil India', COALINDIA: 'Coal India', IOC: 'Indian Oil', BPCL: 'BPCL', HINDPETRO: 'HPCL', GAIL: 'GAIL', PETRONET: 'Petronet LNG', MRPL: 'MRPL', CHENNPETRO: 'Chennai Petroleum' }[s] || s);

function report() {
  console.log('implied core P/E: med', n1(implMed), 'p25', n1(implP25), 'p75', n1(implP75), 'all', n1(implMedAll), 'rep', n1(implMedRep), 'n', impl.length, '/', implAll.length, '| now fwd', n1(implNow.pe), 'on Sep-28E', n1(implSepNow), 'recent', n1(implMedRecent), CMrecent);
  console.log('refiners P/B med5', JSON.stringify(PBMED5), 'move', JSON.stringify(pbMove), 'level', refPbLevel, 'mv', n1(refPbMove), 'NRLPB', JSON.stringify(NRLPB), 'book Sep27', n0(nrlBookSep27));
  console.log('derate', Object.entries(derate).map(([s, v]) => `${s} ${v?.toFixed(1)}`).join(', '), '| sector', n1(sectorDr), 'subs', JSON.stringify(subDr), 'CM', JSON.stringify(CM));
  console.log('IOC stake', n0(listedMv), `(${n1(ps(listedMv))}/sh)`, 'NRL', CASES.map(c => n0(NRLV[c])).join('/'), 'MOZ', CASES.map(c => n0(MOZV[c])).join('/'), 'UNL', n0(UNL));
  for (const c of CASES) { const s = SOTP[c]; console.log(c, 'core', n0(s.core), 'IOC', n0(listedMv), 'disc', n0(s.disc), 'nrl', n0(s.nrl), 'moz', n0(s.moz), 'unl', n0(s.unl), 'total', n0(s.total), 'ps', n0(ps(s.total)), pc((ps(s.total) / price - 1) * 100)); }
  console.log('FM', n1(FM.median), n1(FM.medianAll), FM.troughYears, 'p25', n1(fmP25), 'p75', n1(fmP75), 'PEM', JSON.stringify(PEM), '| TP', V.tp, V.upside && n1(V.upside), rating, 'medTp', medTp);
}

module.exports = { ST, LSYM, stakeMv, listedMv, DISC, REF, REF_X, PBMED5, PBNOW, pbMove, refPbLevel, refPbMove, NRLPB, NRLV, MOZ, MOZPS, MOZV, MOZR, UC, UNL,
  impliedAt, implAll, implRecent, implMedRecent, CMrecent, impl, implRep, implMed, implP25, implP75, implMedAll, implMedRep, implNow, implSepNow, PEER_SYMS, EXCL, USED, PEERS, P, MED5, derate, sectorDr, k, subDr, CM, SOTP,
  FM, fmP25, fmP75, PEM, BM, mv, rating, buyBelow, sellAbove, STR, current, medTp, shortName, report };

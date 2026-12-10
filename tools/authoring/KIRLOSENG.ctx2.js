// Kirloskar Oil Engines context, part 2: the sum of the parts (standalone P/E, KOEL Fluid Dynamics P/E, Arka P/B), the
// implied multiple carried into the engine, sensitivities, the EV/EBITDA cross-check multiple, street summary and rating.
// Called by KIRLOSENG.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, AS, P, OWN, OWNP, FM, k, sector5, sectorP, sectorEv, exCum, half, twentieth, qmed, medOf, weekly, fyOf, stat, FROM, shares, price } = X;
  // Sep-28E standalone EPS exactly as the engine uses it (unrounded metric of the primary method)
  const primOf = B => B?.methods?.find(m => m.role === 'primary')?.metric;
  const sep = a => (a[1] + a[2]) / 2;
  const EPS = { base: primOf(V.blend) ?? sep(F.eps), bull: primOf(SC.bull.blend) ?? sep(SC.bull.eps), bear: primOf(SC.bear.blend) ?? sep(SC.bear.eps) };
  // 4a) Standalone multiple: own forward-P/E median since Apr-2021 (house grid) x the peers' five-year move; bull/bear = p75/p25
  const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };

  // 4b) KOEL Fluid Dynamics (B2C pumps): P/E on its earnings in the twelve months to the target date (Sep-27E)
  const KP = AS.sotpParts.kfd; let rev = KP.fy26.rev; const kfdRows = KP.revGrowth.map((g, i) => { rev *= 1 + g / 100; const ebit = rev * KP.ebitMargin[i] / 100, pat = (ebit - KP.interest) * (1 - KP.taxRate / 100); return { fy: F.years[i], rev, ebit, pat }; });
  const kfdEarn = (kfdRows[0].pat + kfdRows[1].pat) / 2;
  const pumpPe = Object.fromEntries(KP.peers.map(s => [s, P[s]?.pe]));
  const kfdPe = { base: half(qmed(KP.peers.map(s => P[s].pe))), bull: half(P.KIRLOSBROS.pe), bear: KP.bearMultiple };
  const KFD = { rows: kfdRows, earn: kfdEarn, pe: kfdPe, value: Object.fromEntries(['base', 'bull', 'bear'].map(s => [s, kfdPe[s] * kfdEarn])) };

  // 4c) Arka on P/B of Sep-28E book: residual income (base, bear) and the street's 1.3x (bull)
  const AK = AS.sotpParts.arka; let bk = AK.bookMar26; const arkaRows = AK.pat.map((p, i) => { const b0 = bk; bk += p; return { fy: F.years[i], pat: p, book: bk, roe: p / ((b0 + bk) / 2) * 100 }; });
  const arkaBook = (arkaRows[1].book + arkaRows[2].book) / 2, roe29 = arkaRows[2].roe;
  const riPb = roes => { let B = 1, pv = 0; roes.forEach((r, t) => { pv += (r - AK.ke) / 100 * B / Math.pow(1 + AK.ke / 100, t + 1); B *= 1 + r / 100; }); return 1 + pv; };
  const path = []; for (let r = roe29; r < AK.ke; r += AK.roeStep) path.push(r);
  const arkaPb = { base: twentieth(riPb(path)), bull: AK.bullPb, bear: twentieth(riPb(Array(10).fill(roe29))) };
  const ARKA = { rows: arkaRows, book: arkaBook, roe29, path, pbRaw: { base: riPb(path), bear: riPb(Array(10).fill(roe29)) }, pb: arkaPb, value: Object.fromEntries(['base', 'bull', 'bear'].map(s => [s, arkaPb[s] * arkaBook])) };

  // 4d) SOTP and the implied multiple of standalone Sep-28E EPS (carried into the engine by KIRLOSENG.sotp.js)
  const SOTP = Object.fromEntries(['base', 'bull', 'bear'].map(s => { const sa = MULT[s] * EPS[s], kf = KFD.value[s] / shares, ar = ARKA.value[s] / shares, tot = sa + kf + ar; return [s, { eps: EPS[s], mult: MULT[s], standalone: sa, kfd: kf, arka: ar, perShare: tot, implied: tot / EPS[s] }]; }));
  const sotpAt = m => Math.round((m * EPS.base + (KFD.value.base + ARKA.value.base) / shares) / 10) * 10;
  // Sensitivities (shown, never blended): post-break window x same-window move; no sector move; set excluding Cummins India;
  // the street's 35x core multiple; KFD and Arka at the street's multiples
  const ALT = { postBreak: half(OWNP.med * (1 + sectorP / 100)), noMove: half(OWN.med), exCummins: half(OWN.med * (1 + exCum / 100)), street35: 35 };
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, sotpAt(m)]));
  altTp.streetParts = Math.round((SOTP.base.standalone + (KP.bearMultiple * kfdEarn + AK.bullPb * arkaBook) / shares) / 10) * 10;

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since 1-Apr-2021 (EV at each weekly close = price x shares + the last
  // reported year-end borrowings less cash and investments, incl. subsidiaries at cost; forward-year EBITDA) x the peers' move.
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); shBy[y] = A.shares[i]; });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const fwdEv = weekly.filter(([d]) => d >= FROM).map(([d, p]) => { const fy = fyOf(d), sh = shBy[fy - 2] || shares; return [d, Math.round((p * sh + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, FROM), EVP = stat(fwdEv, '2024-04-01');
  const kEv = 1 + sectorEv / 100;
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.p75 * kEv), bear: half(EVS.p25 * kEv) };

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp);
  const medTp = latest.length ? medOf(latest.map(s => s.tp)) : null;
  const nBuy = latest.filter(s => /Buy|Add|Positive/i.test(s.rating)).length, nHold = latest.filter(s => /Hold|Neutral/i.test(s.rating)).length;
  return { EPS, MULT, KFD, pumpPe, ARKA, SOTP, sotpAt, ALT, altTp, fwdEv, EVS, EVP, kEv, evMULT, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, latest, medTp, nBuy, nHold };
};

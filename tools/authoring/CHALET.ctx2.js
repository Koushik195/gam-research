// Chalet context, part 2: hotel peers and the sector move (same window as the own history), derivation checks, sensitivities with
// the rating each one would give, what the price implies, street. Called from CHALET.ctx.js.
// `node tools/authoring/CHALET.ctx2.js` prints the derivation; CHALET_NOCHECK=1 skips the equality checks while deriving.
const fs = require('fs');
const path = require('path');

module.exports = (X, L) => {
  const { ROOT, ASOF, WIN, WIN22, WIN21, WIN5, ITC_WIN, ITC_LISTED, C, D, F, V, AS, HEV, HEV22, HCORE, HCORE21, HSEG, HUC, H10, H14, HPE, price, mcap, sh, vpart, part, H28, R28, CO28, HC28, CORE28, nd28, CRE, median, half } = X;
  const PEER_SYMS = ['CHALET', 'INDHOTEL', 'EIHOTEL', 'LEMONTREE', 'ITCHOTELS'], CORE = ['INDHOTEL', 'EIHOTEL', 'LEMONTREE', 'ITCHOTELS'];
  const PEERS = L.peersAsOf(PEER_SYMS, ASOF), PR = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
  const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
  const medFrom = (sym, chart, key, w) => median((scr(sym).charts?.[chart]?.[key] || []).filter(([d, x]) => d <= ASOF && d >= w && x > 0).map(x => x[1]));
  const win = (s, w, itc = ITC_WIN) => (s === 'ITCHOTELS' ? itc : w);
  const evMove = (s, w, itc) => (PR[s].evEbitda / medFrom(s, 'evEbitda', 'EV Multiple', win(s, w, itc)) - 1) * 100;
  const peMove = (s, w) => (PR[s].pe / medFrom(s, 'pe', 'Price to Earning', win(s, w)) - 1) * 100;
  const MED = {}, drEv = {}, drPe = {};
  PEER_SYMS.forEach(s => { MED[s] = { ev: medFrom(s, 'evEbitda', 'EV Multiple', win(s, WIN)), pe: medFrom(s, 'pe', 'Price to Earning', win(s, WIN)) }; drEv[s] = evMove(s, WIN); drPe[s] = peMove(s, WIN); });
  const mEv = (set, w = WIN, itc) => median(set.map(s => evMove(s, w, itc)));
  const sectorDrEv = mEv(CORE), sectorDrPe = median(CORE.map(s => drPe[s]));
  const mv22 = mEv(CORE, WIN22), mv21 = mEv(CORE, WIN21), mv5 = mEv(CORE, WIN5), not = s => CORE.filter(x => x !== s);
  const shortName = s => ({ INDHOTEL: 'IHCL', EIHOTEL: 'EIH (Oberoi)', CHALET: 'Chalet', LEMONTREE: 'Lemon Tree', ITCHOTELS: 'ITC Hotels' }[s] || s);

  // Derived multiples (nearest half-turn) must equal assumptions.json
  const k = 1 + sectorDrEv / 100, kpe = 1 + sectorDrPe / 100;
  const evAfter = HEV.med * k, evBull = HEV.p75 * k, evBear = HEV.p25 * k, peAfter = HPE.med * kpe, peBull = HPE.p75 * kpe, peBear = HPE.p25 * kpe;
  const hm = vpart(/^Hotels/).multiple, pem = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple, crem = vpart(/^Offices/).multiple;
  const chk = (n, got, want) => ['base', 'bull', 'bear'].forEach((c, i) => { if (process.env.CHALET_NOCHECK !== '1' && half(got[i]) !== want[c]) throw new Error(`${n} (${c}) not derived: ${got[i].toFixed(2)} vs ${want[c]}`); });
  chk('EV/EBITDA', [evAfter, evBull, evBear], hm); chk('P/E', [peAfter, peBull, peBear], pem);
  const corpPart = vpart(/corporate/).multiple; if (['base', 'bull', 'bear'].some(c => corpPart[c] !== hm[c])) throw new Error('corporate costs must use the hotel multiple');
  const streetCre = median(D.street.brokers.filter(s => s.cap).map(s => 100 / s.cap)); // 12.1x
  if (half(streetCre) !== crem.base) throw new Error(`office multiple ${streetCre} vs ${crem.base}`);
  const adv = part(/^Koramangala/).value;

  // One SOTP function for every sensitivity: value per share (rounded to 5), upside and the rating it would give
  const sotp = o => { const q = { h: hm.base, cre: CRE, corp: CO28, corpX: null, resi: adv, nd: nd28, add: 0, hotel: H28, rent: R28, ...o };
    const eq = q.core ? q.core * CORE28 + q.resi - q.nd + q.add : q.hotel * q.h - q.corp * (q.corpX ?? q.h) + q.rent * q.cre + q.resi - q.nd + q.add;
    const tp = Math.round(eq / sh / 5) * 5, up = (tp / price - 1) * 100; return { tp, up, rating: L.ratingFor(up) }; };
  const base = sotp({}); if (base.tp !== V.tp) throw new Error(`SOTP helper ${base.tp} != model ${V.tp}`);
  const x = (med, mv) => half(med * (1 + mv / 100));
  const ucSep28 = 1200; // our estimate of capital in unopened projects at Sep-28E (see part5b)
  const SENS = [
    ['window', 'Window from 1-Apr-2022 (as the published hotel reports)', x(HEV22.med, mv22), {}],
    ['noItc', 'Peers without ITC Hotels', x(HEV.med, mEv(not('ITCHOTELS'))), {}],
    ['itcList', 'ITC Hotels measured from listing (29-Jan-2025)', x(HEV.med, mEv(CORE, WIN, ITC_LISTED)), {}],
    ['noIhcl', 'Peers without IHCL', x(HEV.med, mEv(not('INDHOTEL'))), {}], ['noEih', 'Peers without EIH', x(HEV.med, mEv(not('EIHOTEL'))), {}], ['noLt', 'Peers without Lemon Tree', x(HEV.med, mEv(not('LEMONTREE'))), {}],
    ['five', 'Five-year peer medians', x(HEV.med, mv5), {}],
    ['own', 'Own median, no sector move (not the house rule)', half(HEV.med), {}],
    ['cap8', 'Offices at 14x throughout (history and target)', x(H14.med, sectorDrEv), { cre: 14 }], ['cap10', 'Offices at 10x (a 10% cap rate) throughout', x(H10.med, sectorDrEv), { cre: 10 }],
    ['noCorp', 'Corporate costs ignored in history and target (as brokers do)', x(HSEG.med, sectorDrEv), { corp: 0 }],
    ['street', 'Street hotel multiple: 18x on segment EBITDA, no corporate costs', 18, { corp: 0 }],
    ['nav', 'Flats at the brokers\' NAV (~Rs328 cr) instead of our −Rs216 cr', hm.base, { resi: 328 }],
    ['uc', 'Unopened projects at cost, taken out of the history too', x(HUC.med, sectorDrEv), { add: ucSep28 }],
    ['nd27', 'Net debt at Sep-27E', hm.base, { nd: -(F.treasury[0] + F.treasury[1]) / 2 }],
    ['mat', 'MAT credit balance (Rs228 cr) added', hm.base, { add: 228 }],
    ['dial', 'Delhi airport hotel company: 26% sold for nothing (extreme case)', hm.base, { add: -0.26 * 1000 }],
  ].map(([key, name, h, o]) => ({ key, name, h, ...sotp({ h, ...o }) }));
  const coreX = half(HCORE.med * k), coreSens = { key: 'core', name: 'Whole core business on its own EV/EBITDA (no separate offices)', h: coreX, ...sotp({ core: coreX }) };
  const core21X = half(HCORE21.med * (1 + mv21 / 100)), core21 = { key: 'core21', name: 'The same, since 1-Apr-2021 (no turnaround window)', h: core21X, ...sotp({ core: core21X }) };
  SENS.splice(1, 0, coreSens, core21);
  const S = key => SENS.find(s => s.key === key);

  const perTurn = HC28 / sh, impliedHotelX = (mcap + nd28 - adv - CRE * R28) / HC28;
  const rating = L.ratingFor(V.upside), buyBelow = Math.round(L.buyAt(V.tp) / 5) * 5, sellAbove = Math.round(L.sellAt(V.tp) / 5) * 5;
  const ST = D.street.brokers.filter(s => s.tp && s.date <= ASOF), medAll = median(ST.map(s => s.tp));
  const streetX = tp => (tp * sh + nd28 - adv - CRE * R28) / HC28;
  const coreCagrFwd = (Math.pow(X.coreBy[2029] / X.coreBy[2026], 1 / 3) - 1) * 100, coreCagrHist = (Math.pow(X.coreBy[2026] / X.coreBy[2023], 1 / 3) - 1) * 100, epsCagr = (Math.pow(F.eps[2] / C.epsAdj.FY26.v, 1 / 3) - 1) * 100;
  const dcfAt = w => { const pv = V.rows.reduce((s, r, i) => s + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0), last = V.rows.at(-1), tv = last.fcff * (1 + V.terminalGrowth / 100) / ((w - V.terminalGrowth) / 100) / Math.pow(1 + w / 100, V.rows.length); return (pv + tv + V.netCash) / sh * Math.pow(1 + V.ke / 100, 0.5); };
  let lo = V.terminalGrowth + 0.3, hi = 20; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (dcfAt(m) > price) lo = m; else hi = m; }
  return { PEER_SYMS, CORE, PEERS, PR, MED, drEv, drPe, sectorDrEv, sectorDrPe, mv22, mv21, mv5, shortName, k, kpe, evAfter, evBull, evBear, peAfter, peBull, peBear, hm, pem, crem, streetCre, adv, sotp, SENS, S, ucSep28,
    perTurn, impliedHotelX, rating, ratingFor: L.ratingFor, buyBelow, sellAbove, ruleText: L.ruleText, ST, medAll, streetX, coreCagrFwd, coreCagrHist, epsCagr, impliedWacc: (lo + hi) / 2 };
};

if (require.main === module) {
  const X = require('./CHALET.ctx'), r = v => Math.round(v * 100) / 100, J = o => JSON.stringify(Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'number' ? r(v) : v])));
  ['HEV', 'HEV22', 'HCORE', 'HCORE21', 'HSEG', 'HUC', 'H10', 'H14', 'HPE', 'HPErep', 'drEv', 'drPe', 'hotBy', 'rentBy', 'coreBy', 'epsCore'].forEach(k => console.log(k, J(X[k])));
  console.log('now', J(X.evNow), 'FM', X.FM.median, X.FM.medianAll, X.FM.troughYears, 'trough', X.troughEv);
  console.log('move', r(X.sectorDrEv), r(X.mv22), r(X.mv21), r(X.mv5), 'pe', r(X.sectorDrPe), '| EV', r(X.evAfter), r(X.evBull), r(X.evBear), '| PE', r(X.peAfter), r(X.peBull), r(X.peBear), 'cre', r(X.streetCre));
  console.log('H28', r(X.H28), 'R28', r(X.R28), 'CO28', r(X.CO28), 'nd28', r(X.nd28), 'TP', X.V.tp, X.rating, r(X.V.upside), 'bull/bear', X.SC.bull.tp, X.SC.bear.tp, 'implied x', r(X.impliedHotelX), 'perTurn', r(X.perTurn), 'street', X.medAll, r(X.streetX(X.medAll)), 'wacc', r(X.impliedWacc));
  X.SENS.forEach(s => console.log(`${s.name} | ${s.h}x | ${s.tp} | ${r(s.up)}% | ${s.rating}`));
}

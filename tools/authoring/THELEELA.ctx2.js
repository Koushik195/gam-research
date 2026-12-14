// Leela Palaces context, part 2: hotel peers and the sector move (same window as the own history), multiple derivation checks,
// rating from the house rule, sensitivities, what the price implies, street helpers. Called from THELEELA.ctx.js.
const fs = require('fs');
const path = require('path');

module.exports = (X, L) => {
  const { ROOT, ASOF, WIN, WIN12, LISTED, WIN5, D, F, V, AS, HEV, HEVlist, HEV12, HPE, price, mcap, sh, vpart, part, ebitdaSep28, netLineSep28, NCI, median, n1, half } = X;
  const PEER_SYMS = ['INDHOTEL', 'EIHOTEL', 'CHALET', 'LEMONTREE', 'ITCHOTELS'];
  const PEERS = L.peersAsOf([...PEER_SYMS, 'THELEELA'], ASOF), PR = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
  const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
  const CH = {}; [...PEER_SYMS, 'THELEELA'].forEach(s => (CH[s] = scr(s).charts));
  const medFrom = (sym, chart, key, from) => median((CH[sym]?.[chart]?.[key] || []).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
  const mvOf = (now, med) => (now / med - 1) * 100;
  const evMove = (s, from) => mvOf(PR[s].evEbitda, medFrom(s, 'evEbitda', 'EV Multiple', from)), peMove = (s, from) => mvOf(PR[s].pe, medFrom(s, 'pe', 'Price to Earning', from));
  const MED = {}, drEv = {}, drPe = {};
  [...PEER_SYMS, 'THELEELA'].forEach(s => { MED[s] = { ev: medFrom(s, 'evEbitda', 'EV Multiple', WIN), ev5: medFrom(s, 'evEbitda', 'EV Multiple', WIN5) }; drEv[s] = evMove(s, WIN); drPe[s] = peMove(s, WIN); });
  const CORE = ['INDHOTEL', 'EIHOTEL', 'LEMONTREE', 'ITCHOTELS'], LEFT_OUT = ['CHALET'];
  const sectorDrEv = median(CORE.map(s => drEv[s])), sectorDrPe = median(CORE.map(s => drPe[s]));
  const five = CORE.filter(s => s !== 'ITCHOTELS');
  const sens = { listing: median(CORE.map(s => evMove(s, LISTED))), m12: median(CORE.map(s => evMove(s, WIN12))), five: median(five.map(s => evMove(s, WIN5))), withChalet: median([...CORE, 'CHALET'].map(s => drEv[s])), exItc: median(five.map(s => drEv[s])), luxury: median(['INDHOTEL', 'EIHOTEL', 'ITCHOTELS'].map(s => drEv[s])) };
  // What the peers' own multiples would imply for Leela: their trailing EV/EBITDA now and their five-year (ITC Hotels: since listing) medians
  const peerNow = median(CORE.map(s => PR[s].evEbitda)), peerMed = median(CORE.map(s => (s === 'ITCHOTELS' ? medFrom(s, 'evEbitda', 'EV Multiple', '2025-04-01') : MED[s].ev5)));
  const shortName = s => ({ INDHOTEL: 'IHCL', EIHOTEL: 'EIH (Oberoi)', CHALET: 'Chalet Hotels', LEMONTREE: 'Lemon Tree', ITCHOTELS: 'ITC Hotels', THELEELA: 'The Leela' }[s] || s);

  // Derived multiples (nearest half-turn) must equal assumptions. Base = own median x sector move; bull = own median, no sector move;
  // bear = own 25th percentile x sector move (the rule of the other recent listings, HYUNDAI.ctx.js and LGEINDIA.ctx.js: the middle
  // half of a 13-month window, 16.3-17.9x, is too narrow to make a bull case)
  const k = 1 + sectorDrEv / 100, kpe = 1 + sectorDrPe / 100;
  const evAfter = HEV.med * k, evBull = HEV.med, evBear = HEV.p25 * k;
  const peAfter = HPE.med * kpe, peBull = HPE.med, peBear = HPE.p25 * kpe;
  const hm = vpart(/^Hotels/).multiple, pem = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple;
  const CHECK = process.env.THELEELA_NOCHECK !== '1';
  if (CHECK && (half(evAfter) !== hm.base || half(evBull) !== hm.bull || half(evBear) !== hm.bear)) throw new Error(`EV/EBITDA not derived: ${n1(evAfter)} / ${n1(evBull)} / ${n1(evBear)} vs ${hm.base}/${hm.bull}/${hm.bear}`);
  if (CHECK && (half(peAfter) !== pem.base || half(peBull) !== pem.bull || half(peBear) !== pem.bear)) throw new Error(`P/E not derived: ${n1(peAfter)} / ${n1(peBull)} / ${n1(peBear)} vs ${pem.base}/${pem.bull}/${pem.bear}`);

  // What the price pays, and what each variant gives
  const equity = V.sotp.equity, rest = equity - part(/^Hotels/).value;
  const impliedMult = (mcap - rest) / ebitdaSep28, perTurn = ebitdaSep28 / sh;
  const r5 = v => Math.round(v / 5) * 5;
  const tpOf = (mult, extra = 0, e = ebitdaSep28) => r5((mult * e + rest + extra) / sh);
  const rating = L.ratingFor(V.upside), rateOf = tp => L.ratingFor((tp / price - 1) * 100);
  const buyBelow = r5(L.buyAt(V.tp)), sellAbove = r5(L.sellAt(V.tp));
  const multForBuy = (price * 1.15 * sh - rest) / ebitdaSep28, multForSell = (price * 0.95 * sh - rest) / ebitdaSep28;

  // Sensitivity rows: each re-prices the hotels, all else equal; the rating is the house rule on the row's target
  const ELARA = D.street.estimates[0], elBy = { 2027: ELARA.FY27E.ebitda, 2028: ELARA.FY28E.ebitda };
  const medElara = median(X.win.map(x => (x.p * sh + X.evAdj(X.ndAt(x.d))) / elBy[x.fy]));
  const jeff = [2, 3].map(y => X.FY26.ebitda * Math.pow(1.195, y)), ebitdaStreet = (jeff[0] + jeff[1]) / 2; // Jefferies: +19-20% a year to FY29
  const mk = (name, own, move, mult, extra, e) => { const m = mult ?? half(own * (1 + move / 100)), tp = tpOf(m, extra, e); return { name, own, move, mult: m, tp, up: (tp / price - 1) * 100, rating: rateOf(tp) }; };
  const VAR = [
    mk('Since listing (2-Jun-2025), peers over the same window', HEVlist.med, sens.listing),
    mk('Last 12 months only (from 1-Oct-2025), same window for peers', HEV12.med, sens.m12),
    mk('Adding Chalet (five peers)', HEV.med, sens.withChalet),
    mk('Without ITC Hotels (IHCL, EIH, Lemon Tree: the set of the other hotel reports)', HEV.med, sens.exItc),
    mk('Peers against five-year medians (not the same window; no ITC Hotels)', HEV.med, sens.five),
    mk('Own history on a broker\'s EBITDA (Elara, Jan-2026) instead of ours', medElara, sectorDrEv),
    mk('No sector move: own median only', HEV.med, 0),
  ];
  const VAR2 = [
    mk('Today\'s market multiple holds (what the 30-Sep price pays on FY28E)', null, null, half(X.evNow.ev)),
    mk('Peers\' current median trailing multiple, put on Leela', null, null, half(peerNow)),
    mk('Peers\' own long-run medians, put on Leela (five years; ITC Hotels since Apr-2025)', null, null, half(peerMed)),
    mk('Choice\'s 18x', null, null, 18), mk('JM Financial\'s 20x', null, null, 20), mk('Elara\'s and ICICI Securities\' 22x', null, null, 22),
  ];
  const VAR3 = [
    mk('Street growth: EBITDA +19.5% a year to FY29 (Jefferies), our multiple', null, null, hm.base, 0, ebitdaStreet),
    mk('Street growth and JM Financial\'s 20x together', null, null, 20, 0, ebitdaStreet),
    mk('Joint-venture stakes worth nothing', null, null, hm.base, -X.jvSep28),
    mk('Joint-venture stakes worth 1.5x cost', null, null, hm.base, X.jvSep28 * 0.5),
    mk('Net line as it stood at Jun-2026 (no further cash build or spending)', null, null, hm.base, -X.evAdj(X.ND.at(-1)) - rest),
    mk('New Delhi floor-area demand lost in full (Rs313.5 cr)'.replace('Rs', '₹'), null, null, hm.base, -313.5),
  ];

  // Street on 30-Sep-2026
  const ST = (D.street?.brokers || []).filter(s => s.tp && !s.stale), STALL = (D.street?.brokers || []);
  const medAll = ST.length ? median(ST.map(s => s.tp)) : null, postQ1 = ST.filter(s => s.date >= '2026-07-31'), medPost = postQ1.length ? median(postQ1.map(s => s.tp)) : null;
  const firm = ST.filter(s => !s.low), medFirm = firm.length ? median(firm.map(s => s.tp)) : null;
  const streetOnOurs = m => (m * F.ebitda[1] + F.treasury[1] - NCI) / sh; // a street FY28E multiple on our FY28E EBITDA and net line
  const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
  const ebitdaCagrFwd = cagr(X.FY26.ebitda, F.ebitda[2], 3), epsCagrFwd = cagr(X.A.eps[X.b], F.eps[2], 3);

  // DCF: discount rate at which our cash flows justify today's price
  const dcfAt = w => { const pv = V.rows.reduce((s, r, i) => s + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0); const last = V.rows.at(-1); const tv = last.fcff * (1 + V.terminalGrowth / 100) / ((w - V.terminalGrowth) / 100) / Math.pow(1 + w / 100, V.rows.length); return (pv + tv + V.netCash) / F.shares * Math.pow(1 + V.ke / 100, 0.5); };
  const solve = target => { let lo = V.terminalGrowth + 0.3, hi = 20; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (dcfAt(m) > target) lo = m; else hi = m; } return (lo + hi) / 2; };
  const impliedWacc = solve(price);

  return { PEER_SYMS, PEERS, PR, MED, drEv, drPe, CORE, LEFT_OUT, sectorDrEv, sectorDrPe, sens, peerNow, peerMed, shortName, k, kpe, evAfter, evBull, evBear, peAfter, peBull, peBear, hm, pem,
    VAR, VAR2, VAR3, medElara, ebitdaStreet, equity, rest, impliedMult, perTurn, r5, tpOf, rating, rateOf, buyBelow, sellAbove, multForBuy, multForSell, ruleText: L.ruleText, ST, STALL, medAll, postQ1, medPost, firm, medFirm, streetOnOurs,
    ebitdaCagrFwd, epsCagrFwd, dcfAt, impliedWacc };
};

if (require.main === module) {
  const X = require('./THELEELA.ctx');
  const r = v => Math.round(v * 100) / 100, J = o => JSON.stringify(Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'number' ? r(v) : v])));
  console.log('HEV', J(X.HEV), '12m', J(X.HEV12), 'list', J(X.HEVlist), 'now', r(X.evNow.ev), r(X.evNow.pe));
  console.log('drEv', J(X.drEv), 'sector', r(X.sectorDrEv), 'sens', J(X.sens), 'evAfter', r(X.evAfter), r(X.evBull), r(X.evBear), 'peerNow', r(X.peerNow), 'peerMed', r(X.peerMed));
  console.log('HPE', J(X.HPE), 'FM', X.FM.median, X.FM.medianAll, 'drPe', J(X.drPe), 'sectorPe', r(X.sectorDrPe), 'peAfter', r(X.peAfter), r(X.peBull), r(X.peBear));
  console.log('TP', X.V.tp, X.rating, r(X.V.upside), 'impliedMult', r(X.impliedMult), 'multForBuy', r(X.multForBuy), 'sell', r(X.multForSell), 'WACC', r(X.impliedWacc), 'perTurn', r(X.perTurn), 'street', X.medAll, X.medPost, X.medFirm);
  [...X.VAR, ...X.VAR2, ...X.VAR3].forEach(v => console.log(`${v.name} | own ${v.own && r(v.own)} move ${v.move != null ? r(v.move) : ''} | ${v.mult}x | ${v.tp} | ${r(v.up)} | ${v.rating}`));
  console.log('net debt', X.netDebtF.map(Math.round), 'jv', X.jvBook.map(Math.round), 'Sep28', Math.round(X.ndSep28), Math.round(X.jvSep28), 'E', r(X.ebitdaSep28), 'bull/bear', X.SC.bull.tp, X.SC.bear.tp, 'MED', JSON.stringify(X.MED));
}

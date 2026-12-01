// ITC context, part 2: rating from the house rule, street helpers, forecasts vs the street, DCF implied discount rate,
// peer tables at the 30-Sep-2026 close. Called from ITC.ctx.js.
const { peersAsOf } = require('./asof-peers');
const { ratingFor, buyBelow: buyAt, sellAbove: sellAt, ruleText } = require('../../src/ratings');

module.exports = X => {
  const { D, F, V, A, b, price, sh, median, n1, yi, OWN, VAL, ASOF } = X;
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;

  // Street standing on 30-Sep-2026
  const ST = (D.street?.brokers || []).filter(s => s.tp);
  const medAll = median(ST.map(s => s.tp)), avgAll = ST.reduce((t, s) => t + s.tp, 0) / ST.length;
  const methods = ST.filter(s => s.method && s.method !== 'n.d.'), sotpN = methods.filter(s => /SOTP/.test(s.method)).length;
  const withEps = ST.filter(s => s.eps?.FY28E);
  const epsCons = y => median(withEps.filter(s => s.eps[y]).map(s => s.eps[y]));
  const vsStreet = y => withEps.filter(s => s.eps[y]).map(s => [s.broker, s.eps[y], (F.eps[yi(y)] / s.eps[y] - 1) * 100]);
  const streetLo = Math.min(...ST.map(s => s.tp)), streetHi = Math.max(...ST.map(s => s.tp));

  // DCF: discount rate at which our cash flows justify today's price
  const dcfAt = w => { const pv = V.rows.reduce((s, r, i) => s + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0); const last = V.rows.at(-1); const tv = last.fcff * (1 + V.terminalGrowth / 100) / ((w - V.terminalGrowth) / 100) / Math.pow(1 + w / 100, V.rows.length); return (pv + tv + V.netCash) / F.shares * Math.pow(1 + V.ke / 100, 0.5); };
  const solve = target => { let lo = V.terminalGrowth + 0.3, hi = 25; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (dcfAt(m) > target) lo = m; else hi = m; } return (lo + hi) / 2; };
  const impliedWacc = solve(price);

  // Peers at the close: ITC, the two cigarette makers and the FMCG set
  const PEER_SYMS = ['ITC', 'GODFRYPHLP', 'VSTIND', 'HINDUNILVR', 'NESTLEIND', 'BRITANNIA', 'TATACONSUM', 'DABUR', 'MARICO', 'GODREJCP', 'COLPAL', 'EMAMILTD'];
  const PEERS = peersAsOf(PEER_SYMS, ASOF), PR = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
  const fmcgRows = VAL.D.fmcg.rows, itcMove = VAL.move('ITC', VAL.P.ITC);
  const ownMove = itcMove.peMove;

  // Growth
  const epsCagr = (Math.pow(F.eps[2] / X.epsBei26, 1 / 3) - 1) * 100, ebitdaCagr = (Math.pow(F.ebitda[2] / A.ebitda[b], 1 / 3) - 1) * 100;
  const divYield = F.dps[0] / price * 100;
  return { rating, buyBelow, sellAbove, ruleText, ST, medAll, avgAll, methods, sotpN, withEps, epsCons, vsStreet, streetLo, streetHi, dcfAt, impliedWacc,
    PEER_SYMS, PEERS, PR, fmcgRows, itcMove, ownMove, epsCagr, ebitdaCagr, divYield };
};

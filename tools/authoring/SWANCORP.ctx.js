// Swan Corp initiation: shared context for the research parts (data, built model, look-through value and the
// holding-company discount history, peers, street). As of 30-Sep-2026 (Q1FY27 basis).
const fs = require('fs');
const path = require('path');
const { forwardMedianPb, forwardSeries } = require('./valuation-blend');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const { peersAsOf } = require('./asof-peers');
const Hd = require('./SWANCORP.hold');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SWANCORP', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SWANCORP.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, AS = M.forecast.assumptions, SC = M.forecast.scenarios, A = M.annual;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const SA = SG.annual, SQ = SG.quarterly;
const ann = fy => SA.find(a => a.fy === fy);
const A26 = ann('FY26'), A25 = ann('FY25'), A24 = ann('FY24');
const price = M.price.last, shReal = Hd.SH, sh = F.shares, mcap = price * shReal;
const yi = y => F.years.indexOf(y);
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const P = (V.sotp || V).parts, VP = AS.valuation.parts;
const part = re => P[VP.findIndex(p => re.test(p.name))];
const ps = v => v / shReal;
const pSdhi = part(/^Swan Defence/), pLoan = part(/loan to SDHI/), pVer = part(/^Veritas/), pRest = part(/^Other businesses/), pDisc = part(/discount/);
const { now, hist, derived, medAll, medPost, lngHaircut, BREAK, tpAt } = Hd;
const ltvBase = now.ltv;
// Consistency: assumptions must carry the derived discount and the current look-through parts.
for (const k of ['base', 'bull', 'bear']) { const lab = VP.find(p => /discount/.test(p.name)).metricLabel; const m = lab.match(new RegExp(`${k} (\\d+)%`)); if (!m || +m[1] !== derived[k]) console.warn(`SWANCORP: discount ${k} in assumptions differs from derived ${derived[k]}%; re-run SWANCORP.val.js`); }
if (Math.abs(pSdhi.value - now.sdhiV) > 1) console.warn('SWANCORP: SDHI part differs from SWANCORP.hold.js; re-run SWANCORP.val.js');

// P/B cross-check: own one-year-forward P/B since Apr-2021 (no trough exclusion for book value).
const pbFm = forwardMedianPb('SWANCORP', M);
const peSeries = forwardSeries('SWANCORP', M, 'eps').filter(([d]) => d >= '2021-04-01');

// Peers at the 30-Sep-2026 close (context only: shipbuilders vs SDHI, Petronet vs the LNG terminal).
const SHIP = ['MAZDOCK', 'COCHINSHIP', 'GRSE'], ALL = [...SHIP, 'PETRONET', 'SWANDEF', 'SWANCORP'];
const PEERS = Object.fromEntries(peersAsOf(ALL, ASOF).map(p => [p.symbol, p]));
const sc = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const bsAt = (s, y) => { const B = sc(s).tables['balance-sheet'], j = B.periods.indexOf(y); return { nw: B.rows['Equity Capital'][j] + B.rows.Reserves[j], debt: B.rows.Borrowings[j], cash: null }; };
const evSales = s => { const p = PEERS[s], b = bsAt(s, 'Mar 2026'); return (p.mcapCr + b.debt) / p.revenue; };
const pbOf = s => PEERS[s].mcapCr / bsAt(s, 'Mar 2026').nw;
const shipEvSalesMed = (() => { const v = SHIP.map(evSales).sort((a, b) => a - b); return v[1]; })();
const sdhiEvSales = evSales('SWANDEF'), sdhiPbOwn = pbOf('SWANDEF');
// What SDHI would be worth at the listed shipbuilders' EV/sales on our FY28E shipyard revenue (sensitivity only).
const sdhiNetDebt = C.sdhi.borrowingsMar26.nabfidTermLoan + C.sdhi.borrowingsMar26.hazelInterestFree;
const sdhiAtPeers = Math.max(0, shipEvSalesMed * F.seg.ship.revenue[yi('FY28E')] - sdhiNetDebt) * now.stake;

const streetRows = D.street.brokers.map(b => [b.broker, b.rating, b.tp, b.method, b.multiple, b.date, b.thesis]);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const SRC = 'Swan Corp AR FY26 and Q1FY27 results, SDHI AR FY26, NSE/BSE closes, GAM Research';

module.exports = { fs, path, C, D, SG, M, F, V, AS, SC, A, ASOF, ASOF_TXT, n0, n1, SA, SQ, ann, A26, A25, A24, price, sh, shReal, mcap, yi, BM, mv, P, VP, part, ps,
  pSdhi, pLoan, pVer, pRest, pDisc, now, hist, derived, medAll, medPost, lngHaircut, BREAK, tpAt, ltvBase, pbFm, peSeries, SHIP, PEERS, evSales, pbOf, shipEvSalesMed, sdhiEvSales, sdhiPbOwn, sdhiAtPeers, sdhiNetDebt,
  streetRows, rating, buyBelow, sellAbove, ruleText, SRC, Hd };

if (require.main === module) {
  console.log('TP', V.tp, n1(V.upside), rating, 'bull', SC.bull.tp, 'bear', SC.bear.tp, '| LTV', n0(ltvBase), 'disc now', n1(now.disc), 'medAll', n1(medAll), 'medPost', n1(medPost), JSON.stringify(derived));
  console.log('P/B fwd median', pbFm.median, pbFm.min, pbFm.max, 'pb value', n0(mv('pb').value), '| ship EV/sales', SHIP.map(s => n1(evSales(s))).join('/'), 'median', n1(shipEvSalesMed), 'SDHI', n1(sdhiEvSales), 'SDHI P/B own', n1(sdhiPbOwn), '| SDHI at peers', n0(sdhiAtPeers), 'vs', n0(now.sdhiV));
  console.log('buyBelow', buyBelow, 'sellAbove', sellAbove, 'shares', sh, shReal, 'mcap', n0(mcap));
}

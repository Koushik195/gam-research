// The Phoenix Mills initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
//
// ===== METHOD NOTE (stated plainly) ===============================================================================
// Phoenix is a mall, office and hotel OWNER, not a land-bank developer. Brokers value it as a sum of the parts built
//   on cap rates (Motilal Oswal 29-Jul-2026; ICICI Direct 3-Aug-2026, plus a 70% growth premium) and Emkay (29-Jul-2026)
//   states its sum as 25x Jun-28E EV/EBITDA. A broker-style NAV cannot be rebuilt for past dates, so the house base is
//   EV/EBITDA on Sep-28E consolidated EBITDA (½ FY28E + ½ FY29E), and the NAV / cap-rate sum at 1.0x and P/B are
//   cross-checks in their own tables (PHOENIXLTD.ctx2.js), never weighted.
// Multiple = own ONE-YEAR-FORWARD EV/EBITDA median since 1-Apr-2021 (every weekly close + the 30-Sep-2026 close) × the
//   realty EV/EBITDA move, nearest half-turn. EV at every date = price × shares (bonus-adjusted) + borrowings − cash −
//   investments + minorities at book (Screener, latest published balance sheet; results public by end-May); from
//   24-Jul-2025 (CPP buyout agreed) + the price still owed to CPP − CPP's minority at book. EBITDA = next full year's
//   consolidated operating profit (Screener; our FY27E/FY28E for recent dates). The target uses the same definition.
// Trough rule (§7c), year by year: the forward years in the window are FY23 to FY28E. None is below half the highest of
//   its previous three years, so nothing is left out. The Covid years FY21 (Rs501 cr) and FY22 (Rs735 cr) are never a
//   forward year in a window that starts in April 2021.
// Sector move: EV/EBITDA at the 30-Sep-2026 close vs own five-year median (from 30-Sep-2021) for the realty set of the
//   DLF / EMBDL reports. Tested name by name: usable LODHA, PRESTIGE, OBEROIRLTY, BRIGADE (four, so no widening needed);
//   not usable DLF (rental arm equity-accounted; points above 100x), GODREJPROP (operating profit negative or near nil),
//   SOBHA (EBITDA trough). Base = median of the four. Sensitivity rows: all seven, realty P/B move on exact book,
//   hotel owners (INDHOTEL, EIHOTEL, CHALET, LEMONTREE), PVR INOX, and no sector move. The base always keeps the move.
// Bull / bear multiple = own 75th / 25th percentile × the same move (DLF convention).
// ==================================================================================================================
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PHOENIXLTD', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const sc = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PHOENIXLTD.json'), 'utf8'));
const S = sc('PHOENIXLTD');
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', W5 = '2021-09-30', DEAL = '2025-07-24';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2;
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), A26 = yr('FY26'), A25 = yr('FY25'), QS = SG.quarterly, Q1 = QS[QS.length - 1], Q1p = QS.find(q => q.q === 'Q1FY26');
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2;
const ps = cr => cr / shares;

// 1) Build checks: rental build vs the malls segment; partners' profit share vs the tax line
const BL = AS.businessLines, RB = BL.rental;
const rental = []; { let e = RB.existing.base; F.years.forEach((y, i) => { e *= 1 + RB.existing.growth[i] / 100; rental.push({ y, existing: e, bp2: RB.bengaluruPhase2[i], pal: RB.palladiumExpansion[i], kol: RB.kolkata[i], sur: RB.surat[i], total: e + RB.bengaluruPhase2[i] + RB.palladiumExpansion[i] + RB.kolkata[i] + RB.surat[i] }); }); }
rental.forEach((r, i) => { const g = r.total / (i ? rental[i - 1].total : RB.existing.base) - 1, sg = F.seg.retail.revenue[i] / (i ? F.seg.retail.revenue[i - 1] : AS.segments[0].base) - 1; if (Math.abs(g - sg) > 0.003) throw new Error(`PHOENIXLTD rental build ${r.y}: rental ${n1(g * 100)}% vs segment ${n1(sg * 100)}%`); });
const MB = BL.minorities, TAX_ONLY = 22;
const mi = F.years.map((y, i) => ({ y, cpp: MB.ismdplProfit[i] * MB.cppSharePct[i] / 100, other: MB.otherPartners[i] })).map(r => ({ ...r, total: r.cpp + r.other }));
const taxWant = mi.map((r, i) => Math.round((TAX_ONLY + r.total / F.pbt[i] * 100) * 100) / 100);
const patPreMi = F.pbt.map(p => p * (1 - TAX_ONLY / 100));

// 2) Own one-year-forward EV/EBITDA since 1-Apr-2021
const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], sbs = S.schedules['balance-sheet'];
const cashS = sbs['Other Assets']['Cash Equivalents'], nciS = sbs['Other Liabilities']['Non controlling int'];
const opBy = {}, bsBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) opBy[+p.slice(-4)] = pl.rows['Operating Profit'][i]; });
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && +p.slice(-4) <= 2026) bsBy[+p.slice(-4)] = { debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: cashS[p], nci: nciS[p] || 0, nw: bs.rows['Equity Capital'][i] + bs.rows.Reserves[i] }; });
F.years.forEach((y, i) => { opBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const bsYr = d => (d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1), bsAt = d => bsBy[bsYr(d)];
const I = C.ismdpl, CPP = { total: I.total, unpaid: I.unpaid, nci25: 1881.2, nci26: C.nci.byEntityMar26[0][1] }; // nci25: AR FY26 note 53, ISMDPL group at 31-Mar-2025
const cppAt = d => (d < DEAL ? 0 : bsYr(d) <= 2025 ? CPP.total - CPP.nci25 : CPP.unpaid - CPP.nci26);
const troughEb = fy => { const pk = Math.max(opBy[fy - 1], opBy[fy - 2], opBy[fy - 3]); return !(opBy[fy] > 0) || opBy[fy] < 0.5 * pk; };
const weekly = S.charts.price.Price.filter(([d, v]) => d >= FROM && d < ASOF && v != null).concat([[ASOF, CL.PHOENIXLTD]]);
const evRows = weekly.map(([d, p]) => { const q = bsAt(d), fy = fyOf(d), ev = p * shares + q.debt - q.cash - q.inv + q.nci + cppAt(d); return { d, fy, p, ev, m: ev / opBy[fy], t: troughEb(fy) }; });
const evKept = evRows.filter(r => !r.t), evVals = evKept.map(r => r.m);
const OWN = { med: pct(evVals, 0.5), p25: pct(evVals, 0.25), p75: pct(evVals, 0.75), min: Math.min(...evVals), max: Math.max(...evVals), n: evKept.length, nAll: evRows.length };
const evTroughFy = [...new Set(evRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const evByFy = [...new Set(evRows.map(r => r.fy))].map(fy => ({ fy: `FY${String(fy).slice(2)}${fy > 2026 ? 'E' : ''}`, med: medOf(evRows.filter(r => r.fy === fy).map(r => r.m)), eb: opBy[fy], n: evRows.filter(r => r.fy === fy).length, prevPk: Math.max(opBy[fy - 1], opBy[fy - 2], opBy[fy - 3]), trough: troughEb(fy) }));
const evNow = evRows[evRows.length - 1];
const q26 = bsBy[2026], netDebt26 = q26.debt - q26.cash - q26.inv, NCI = q26.nci, cppNet = CPP.unpaid - CPP.nci26;
const noCpp = medOf(evRows.map(r => (r.ev - cppAt(r.d)) / opBy[r.fy])); // sensitivity: CPP at book throughout

// 3) Sector moves at the 30-Sep-2026 close vs five-year medians
const SET = D.peers.set, CORE = D.peers.core, HOTELS = ['INDHOTEL', 'EIHOTEL', 'CHALET', 'LEMONTREE'], LEIS = ['PVRINOX'];
const ALL = ['PHOENIXLTD', ...SET, ...HOTELS, ...LEIS];
const P = Object.fromEntries(peersAsOf(ALL, ASOF).map(p => [p.symbol, p]));
const evPts = s => (sc(s).charts?.evEbitda?.['EV Multiple'] || []).filter(([d]) => d >= W5 && d <= ASOF);
const evStat = Object.fromEntries(ALL.map(s => { const a = evPts(s), pos = a.filter(x => x[1] > 0).map(x => x[1]), m = pos.length ? medOf(pos) : null; return [s, { now: P[s]?.evEbitda, med: m, move: P[s]?.evEbitda && m ? (P[s].evEbitda / m - 1) * 100 : null, over100: pos.filter(v => v > 100).length, neg: a.length - pos.length, n: a.length }]; }));
const mvOf = list => medOf(list.map(s => evStat[s].move).filter(v => v != null));
const pbRow = s => { const X = sc(s), BV = X.charts.pb['Book value'], PR = X.charts.price.Price; const bvAt = d => { let v = null; for (const [x, b] of BV) { if (x > d) break; if (b != null) v = +b; } return v; };
  const ser = PR.filter(([d, v]) => d >= W5 && d <= ASOF && v != null).map(([d, v]) => +v / bvAt(d)).filter(x => isFinite(x) && x > 0); const c = CL[s] / bvAt(ASOF), m = medOf(ser); return { s, pb: c, med: m, move: (c / m - 1) * 100 }; };
const pbRows = SET.map(pbRow), pbSelf = pbRow('PHOENIXLTD');
const sectorMv = mvOf(CORE), k = 1 + sectorMv / 100;
const SENSMV = { all: mvOf(SET), pb: medOf(pbRows.map(r => r.move)), hotels: mvOf(HOTELS), leisure: mvOf(LEIS), none: 0 };
const shortName = s => ({ PHOENIXLTD: 'Phoenix Mills', DLF: 'DLF', LODHA: 'Lodha', GODREJPROP: 'Godrej Properties', PRESTIGE: 'Prestige Estates', OBEROIRLTY: 'Oberoi Realty', BRIGADE: 'Brigade', SOBHA: 'Sobha', INDHOTEL: 'Indian Hotels', EIHOTEL: 'EIH', CHALET: 'Chalet Hotels', LEMONTREE: 'Lemon Tree', PVRINOX: 'PVR INOX' }[s] || s);

// 4) Multiple, the CPP line and the target arithmetic
const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
const cppKept = MB.ismdplProfit[0] * MB.cppSharePct[0] / 100 + MB.ismdplProfit[1] * MB.cppSharePct[1] / 100 + 0.5 * MB.ismdplProfit[2] * MB.cppSharePct[2] / 100; // CPP's profit share to Sep-28E, taken out of profit but not paid out: the price is fixed
const CPP_ADJ = Math.round(-CPP.unpaid + CPP.nci26 + cppKept);
const ebSep = sep(F.ebitda), ndSep = -sep(F.treasury);
const tpAt = (m, eb = ebSep) => Math.round((m * eb - ndSep + CPP_ADJ) / shares / 5) * 5;
const up = tp => (tp / price - 1) * 100;
const sensRow = (name, mv, own = OWN.med) => { const m = half(own * (1 + mv / 100)), tp = tpAt(m); return { name, mv, m, tp, up: up(tp), rating: ratingFor(up(tp)) }; };
const SENS = [sensRow('Base: four usable realty names', sectorMv), sensRow('All seven realty names', SENSMV.all), sensRow('Realty P/B move (exact book, seven names)', SENSMV.pb), sensRow('Hotel owners (four names)', SENSMV.hotels), sensRow('PVR INOX (one name)', SENSMV.leisure), sensRow('No sector move (own median)', 0), sensRow('CPP stake at book in the history (no buyout price)', sectorMv, noCpp)];

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp));
const evToday = mcap + netDebt26 + NCI + cppNet, fwdEv = { fy27: evToday / F.ebitda[0], fy28: evToday / F.ebitda[1], sep28: evToday / ebSep };
const fwdPe = price / F.eps[1];

module.exports = { fs, path, ROOT, RD, sc, C, D, SG, M, S, CL, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, W5, DEAL, n0, n1, n2, pc, pc1, half, medOf, pct, SA, yr, A26, A25, QS, Q1, Q1p, price, shares, mcap, sep, ps,
  BL, rental, mi, TAX_ONLY, taxWant, patPreMi, opBy, bsBy, fyOf, CPP, cppAt, evRows, evKept, OWN, evTroughFy, evByFy, evNow, q26, netDebt26, NCI, cppNet, noCpp,
  SET, CORE, HOTELS, LEIS, P, evStat, mvOf, pbRows, pbSelf, sectorMv, k, SENSMV, shortName, MULT, cppKept, CPP_ADJ, ebSep, ndSep, tpAt, up, sensRow, SENS, BM, mv, SP, rating, buyBelow, sellAbove, ST, medTp, evToday, fwdEv, fwdPe, ratingFor };

if (require.main === module) {
  console.log('own fwd EV/EBITDA', n2(OWN.med), 'p25', n2(OWN.p25), 'p75', n2(OWN.p75), 'range', n1(OWN.min), n1(OWN.max), 'n', OWN.n, '/', OWN.nAll, 'trough', evTroughFy, 'noCpp', n2(noCpp));
  evByFy.forEach(r => console.log(' ', r.fy, 'med', n1(r.med), 'EBITDA', n0(r.eb), 'prev peak', n0(r.prevPk), 'n', r.n, r.trough ? 'TROUGH' : ''));
  Object.entries(evStat).forEach(([s, r]) => console.log(' ', s.padEnd(11), 'now', r.now, 'med', r.med && n1(r.med), 'move', r.move != null && n1(r.move), '>100x', r.over100, 'neg', r.neg, 'n', r.n));
  console.log('P/B moves', pbRows.map(r => `${r.s} ${n2(r.pb)}/${n2(r.med)} ${n1(r.move)}`).join('; '), '| self', n2(pbSelf.pb), n2(pbSelf.med), n1(pbSelf.move));
  console.log('sector', n2(sectorMv), 'sens', SENSMV, 'MULT', MULT, 'CPP adj', CPP_ADJ, 'kept', n1(cppKept), 'ebSep', n0(ebSep), 'ndSep', n0(ndSep));
  SENS.forEach(r => console.log(' ', r.name.padEnd(52), n1(r.mv), r.m, r.tp, n1(r.up), r.rating));
  console.log('mi', mi.map(r => n0(r.total)), 'taxWant', taxWant, 'model tax', AS.taxRate, 'EV today', n0(evToday), 'fwd', n1(fwdEv.fy27), n1(fwdEv.fy28), n1(fwdEv.sep28), 'TP', V.tp, n1(V.upside), rating, 'street', medTp);
}

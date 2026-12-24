// Vedanta Ltd initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
// Method: holding company (PLAYBOOK §4; GODREJIND / JSWHL / TVSHLTD / BAJAJHLDNG / JIOFIN precedents).
//   Look-through value = HZL 60.71% stake at the 30-Sep-2026 close + unlisted businesses at EV/EBITDA on Sep-28E
//   (½ FY28E + ½ FY29E) at the house multiples already published for the same businesses (Zinc International at
//   HINDZINC's 7.5x / bull 7.5x / bear 6.5x on Vedanta's 74%; copper, others and the unallocated line at HINDALCO's
//   copper/India parts 3.5x / 4x / 3x), less net debt outside HZL (Jun-26 actual).
//   ONE holding-company discount, derived from Vedanta's own discount to that look-through value on every weekly close
//   since the demerger took effect (1-May-2026; Screener's earlier prices are back-adjusted for the demerger), with
//   HZL at its own weekly close, the unlisted businesses held at our base value and net debt as published by that date
//   (Mar-26 until the Q1 results on 30-Jul-2026, then Jun-26). Base = median; bull = 25th percentile; bear = the
//   as-of discount if wider than the median (else 75th percentile); nearest whole per cent.
//   P/E cross-check: own forward P/E (FY28E EPS) on the same weekly closes x the non-ferrous peers' same-window P/E move.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { SHARES } = require('./VEDL.patch');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'VEDL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'VEDL.json'), 'utf8'));
const HZM = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HINDZINC.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', EXDATE = '2026-05-01', Q1DATE = '2026-07-30';
const CLOSES = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2;
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = arr => ({ med: medOf(arr), p25: pct(arr, 0.25), p75: pct(arr, 0.75), min: Math.min(...arr), max: Math.max(...arr), n: arr.length });
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), Q1 = C.q1fy27, FY26 = C.fy26;
const b = A.labels.length - 1, price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2;
const seg = k => F.seg[k];
const OWN_ZI = 0.74, KASES = ['base', 'bull', 'bear'];
if (Math.abs(shares / SHARES - 1) > 0.001) throw new Error(`VEDL shares ${shares} vs ${SHARES}`);

// 1) Look-through value: HZL at market, unlisted businesses at house multiples, net debt outside HZL
const HZ_SH = C.hzlStake.shares, HZ_PX = CLOSES.HINDZINC, HZV = Math.round(HZ_SH * HZ_PX);
if (Math.abs(HZ_PX - HZM.price.last) > 0.01) throw new Error('HZL close mismatch');
const HZ_TP = HZM.forecast.dcf.tp;
const HZA = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'HINDZINC', 'research', 'assumptions.json'), 'utf8')).valuation.blend.methods.find(m => m.key === 'ev').multiple;
const HAA = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'HINDALCO', 'research', 'assumptions.json'), 'utf8')).valuation.parts.find(p => /^Copper/.test(p.name)).multiple;
const MULT = { zi: { ...HZA }, cu: { ...HAA }, oth: { ...HAA } };
const NDX = Q1.netDebt - Q1.entityNetDebt.zincIndia, NDX_MAR = Q1.netDebtMar26 - Q1.entityNetDebt.zincIndiaMar26;
// segment EBITDA by scenario, replicating the engine's deltas (forecast.js scenarios)
const segPath = (k, kase) => { const s = AS.segments.find(x => x.key === k), d = kase === 'base' ? {} : (AS.scenarios[kase].segments?.[k] || {}); let dr = s.base;
  return s.growth.map((g, i) => { dr *= 1 + (g + (d.growthDelta || 0)) / 100; return dr * (s.marginPct[i] + (d.marginDelta || 0)) / 100; }); };
const OPS = Object.fromEntries(KASES.map(c => { const zi = sep(segPath('zi', c)) * OWN_ZI * MULT.zi[c], cu = sep(segPath('cu', c)) * MULT.cu[c], oth = sep(segPath('oth', c)) * MULT.oth[c], un = sep(F.unalloc) * MULT.oth[c];
  return [c, { zi, cu, oth, un, ev: zi + cu + oth + un }]; }));
if (Math.abs(sep(segPath('zi', 'base')) - sep(seg('zi').adjEbitda)) > 1) throw new Error('VEDL scenario replica');
const LT = Object.fromEntries(KASES.map(c => [c, HZV + OPS[c].ev - NDX]));
const hzShare = HZV / LT.base;

// 2) Own discount to look-through on weekly closes since the ex-date
const at = (series, d) => { const s = series.filter(([x, v]) => x <= d && v != null); return s.length ? s[s.length - 1][1] : null; };
const VP = scr('VEDL').charts.price.Price.filter(([d]) => d >= EXDATE && d <= ASOF), HP = scr('HINDZINC').charts.price.Price;
if (VP.at(-1)[0] < ASOF) VP.push([ASOF, price]);
const hist = VP.map(([d, p]) => { const hz = d === ASOF ? HZ_PX : at(HP, d), nd = d >= Q1DATE ? NDX : NDX_MAR, lt = HZ_SH * hz + OPS.base.ev - nd, mc = p * SHARES;
  return { d, p, hz, nd, lt, mc, disc: (1 - mc / lt) * 100, pe: p / F.eps[1] }; });
const DS = stat(hist.map(h => h.disc)), now = hist.at(-1);
const r0 = x => Math.round(x);
const DISC = { base: r0(DS.med), bull: r0(DS.p25), bear: r0(now.disc > DS.med ? now.disc : DS.p75) };
const DISC_ADJ = Object.fromEntries(KASES.map(c => [c, -Math.round(DISC[c] / 100 * LT[c])]));
const preQ1 = stat(hist.filter(h => h.d < Q1DATE).map(h => h.disc)), postQ1 = stat(hist.filter(h => h.d >= Q1DATE).map(h => h.disc));
const preList = stat(hist.filter(h => h.d < '2026-06-15').map(h => h.disc)), postList = stat(hist.filter(h => h.d >= '2026-06-15').map(h => h.disc));

// 3) P/E cross-check: own forward P/E x peers' same-window P/E move (Screener 'Price to Earning')
const SET = D.peers.set, WIDE = D.peers.widened, ALL = [...SET, 'VAML', ...WIDE];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const medFrom = (s, ch, kk, from) => { const v = (scr(s).charts?.[ch]?.[kk] || []).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]); return v.length ? medOf(v) : null; };
const mv = (nowV, m) => (nowV > 0 && m ? (nowV / m - 1) * 100 : null);
const PEL = {}, EVL = {};
for (const s of ALL) { PEL[s] = mv(P[s]?.pe, medFrom(s, 'pe', 'Price to Earning', EXDATE)); EVL[s] = mv(P[s]?.evEbitda, medFrom(s, 'evEbitda', 'EV Multiple', EXDATE)); }
const med = (o, set) => medOf(set.filter(s => o[s] != null).map(s => o[s]));
const peMv = med(PEL, SET), kPe = 1 + peMv / 100, evMv = med(EVL, SET), peWide = med(PEL, [...SET, ...WIDE]);
const OWNPE = stat(hist.map(h => h.pe));
const PEMULT = { base: half(OWNPE.med * kPe), bull: half(OWNPE.med), bear: half(OWNPE.p25 * kPe) };
const shortName = s => ({ HINDALCO: 'Hindalco', HINDZINC: 'Hindustan Zinc', NATIONALUM: 'NALCO', HINDCOPPER: 'Hindustan Copper', VAML: 'Vedanta Aluminium', VEDL: 'Vedanta', JSWSTEEL: 'JSW Steel', TATASTEEL: 'Tata Steel', JINDALSTEL: 'Jindal Steel', SAIL: 'SAIL', NMDC: 'NMDC', COALINDIA: 'Coal India' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, HZM, F, V, A, AS, SC, ASOF, ASOF_TXT, EXDATE, Q1DATE, n0, n1, n2, pc, pc1, half, medOf, pct, stat, SA, SQ, QL, Q1, FY26, b, price, shares, mcap, sep, seg, OWN_ZI, KASES,
  HZ_SH, HZ_PX, HZV, HZ_TP, HZA, HAA, MULT, NDX, NDX_MAR, segPath, OPS, LT, hzShare, hist, DS, now, DISC, DISC_ADJ, preQ1, postQ1, preList, postList,
  SET, WIDE, ALL, PEERS, P, PEL, EVL, peMv, kPe, evMv, peWide, OWNPE, PEMULT, shortName, SHARES };
Object.assign(module.exports, require('./VEDL.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log(hist.map(h => `${h.d} ${h.p} hz ${h.hz} disc ${n1(h.disc)} pe ${n2(h.pe)}`).join('\n'));
  console.log('DS', JSON.stringify(DS), 'pre/post Q1', n1(preQ1.med), n1(postQ1.med), 'pre/post listing', n1(preList.med), n1(postList.med));
  console.log('DISC', DISC, 'ADJ', DISC_ADJ, 'LT', LT, 'OPS', JSON.stringify(OPS), 'NDX', NDX, NDX_MAR, 'hzShare', n1(hzShare * 100));
  console.log('PEL', Object.entries(PEL).map(([s, v]) => `${s} ${v == null ? 'na' : v.toFixed(1)}`).join(', '), 'peMv', n2(peMv), 'evMv', n2(evMv), 'OWNPE', JSON.stringify(OWNPE), 'PEMULT', PEMULT);
  console.log('tp', V.tp, n1(V.upside), X.rating, 'bull/bear', SC.bull.tp, SC.bear.tp, 'medTp', X.medTp, 'range', X.minTp, X.maxTp, 'SENS', JSON.stringify(X.SENS));
}

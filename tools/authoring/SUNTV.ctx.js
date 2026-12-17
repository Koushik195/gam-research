// Sun TV Network initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
// MEDIA PEER SET (set by SUNTV, the first media report; PVRINOX and PFOCUS read this and match it):
//   const MEDIA_SET = ['SAREGAMA', 'TIPSMUSIC', 'DBCORP', 'JAGRAN', 'HATHWAY', 'DEN'];   // P/E, five-year
//   EV/EBITDA uses the same set without DEN (its cash exceeds its market value: negative enterprise value).
//   Excluded: ZEEL and TVTODAY (trough-distorted: trailing profit under half the previous three-year high), NETWORK18 and
//   PVRINOX (losses through most of the window), NAZARA (listed Mar-2021; P/E missing or above 100x). No listed broadcaster has
//   usable earnings, so the set is widened under the thin-peer rule to music, print and cable. Each report excludes itself.
//   Sub-sets shown as sensitivity rows: old media (DBCORP, JAGRAN, HATHWAY, DEN), music (SAREGAMA, TIPSMUSIC), and the two
//   distorted broadcasters (ZEEL, TVTODAY).
//   Five-year factors at 30-Sep-2026 (trailing multiple at the close vs median since 2021-09-30): P/E -9.3%, EV/EBITDA -28.3%.
// METHOD: sum of the parts, as Motilal Oswal and Elara do. Broadcasting + movies on EV/EBITDA = the stock's own one-year-forward
// EV/EBITDA median since 1-Apr-2021 (weekly closes; EV = market value less cash and investments at the last year-end; EBITDA of
// the next full year, Screener basis, whole company) x the peers' EV/EBITDA move, nearest half-turn. Sunrisers Hyderabad at the
// Rajasthan Royals sale value less 20%; Sunrisers Leeds at cost; net cash at Sep-27E. No trough years (forward EBITDA never below
// half its previous three-year high). P/E on the whole company and DCF are cross-checks.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ME = 'SUNTV', ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', ME, 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${ME}.json`), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', ME, 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', POST = '2024-04-01', R12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), yr = fy => SA.find(a => a.fy === fy);
const b = A.labels.length - 1, ix = l => A.labels.indexOf(l); // b = FY26
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2, sep27 = a => (a[0] + a[1]) / 2;
const Q1 = C.q1fy27, F26 = C.fy26, RP = C.relatedParty, CK = C.cricket, GOV = C.governance, DEALS = C.iplDeals;
const seg = k => F.seg[k];

// 1) Business-line build must equal the broadcasting segment
const BL = AS.businessLines, lines = { ad: [], sub: [], content: [] };
for (const k of Object.keys(lines)) { let v = BL.base[k]; BL.growth[k].forEach(g => { v *= 1 + g / 100; lines[k].push(v); }); }
F.years.forEach((y, i) => { const t = lines.ad[i] + lines.sub[i] + lines.content[i]; if (Math.abs(t - seg('tv').revenue[i]) > 0.6) throw new Error(`SUNTV: broadcasting lines ${t.toFixed(1)} != segment ${seg('tv').revenue[i].toFixed(1)} in ${y}`); });

// 2) Own one-year-forward multiples since 1-Apr-2021
const FM = forwardMedian(ME, M); // house P/E median (reported EPS), with trough years
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const eb = {}, nc = {}, ep = {};
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); eb[y] = A.ebitda[i]; ep[y] = A.eps[i]; nc[y] = (A.cash[i] || 0) + (A.investments[i] || 0) - (A.borrowings[i] || 0); });
F.years.forEach((y, i) => { const k = 2000 + +y.slice(2, 4); eb[k] = F.ebitda[i]; ep[k] = F.eps[i]; });
const weekly = [...S.charts.price.Price.filter(([d]) => d < ASOF), [ASOF, price]].filter(([d]) => d >= FROM);
const fwdEv = weekly.map(([d, p]) => [d, Math.round((p * shares - nc[fyOf(d) - 2]) / eb[fyOf(d)] * 100) / 100]);
const fwdPe = weekly.map(([d, p]) => [d, Math.round(p / ep[fyOf(d)] * 10) / 10]);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to && Number.isFinite(x[1])).map(x => x[1]).sort((a, c) => a - c); return { med: qmed(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const EVS = stat(fwdEv, FROM), EVP = stat(fwdEv, POST), EV12 = stat(fwdEv, R12), PES = stat(fwdPe, FROM), PEP = stat(fwdPe, POST);
const byFY = (s, fy) => stat(s, `${fy - 1}-04-01`, `${fy}-03-31`);
const troughEv = Object.keys(eb).map(Number).filter(y => y >= 2023 && eb[y] < 0.5 * Math.max(eb[y - 1], eb[y - 2], eb[y - 3]));
if (troughEv.length) throw new Error(`SUNTV: trough year in forward EBITDA ${troughEv}`);
const evNow = fwdEv.at(-1)[1], peNow = price / F.eps[1], peSepNow = price / sep(F.eps), pe27 = price / F.eps[0];
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps; // four quarters to Jun-2026 (model frozen at as-of)

// 3) Sector move: peers' trailing multiple at the 30-Sep close vs their own medians since 2021-09-30
const MEDIA_SET = D.peers.set, EV_SET = D.peers.evSet, OLD = ['DBCORP', 'JAGRAN', 'HATHWAY', 'DEN'], MUSIC = ['SAREGAMA', 'TIPSMUSIC'], TVB = ['ZEEL', 'TVTODAY'];
const ALL = [...new Set([ME, ...MEDIA_SET, ...TVB, 'NETWORK18', 'PVRINOX'])];
const P = Object.fromEntries(peersAsOf(ALL, ASOF).map(p => [p.symbol, p]));
const CH = Object.fromEntries(ALL.map(s => [s, JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')).charts]));
const SER = { pe: ['pe', 'Price to Earning', 'pe'], ev: ['evEbitda', 'EV Multiple', 'evEbitda'] };
const medFrom = (sym, from, m = 'pe') => { const v = (CH[sym]?.[SER[m][0]]?.[SER[m][1]] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = (from, m = 'pe') => Object.fromEntries(ALL.map(s => { const md = medFrom(s, from, m), cur = P[s]?.[SER[m][2]]; return [s, cur > 0 && md ? (cur / md - 1) * 100 : null]; }));
const dr5 = mvF(FIVE), ev5 = mvF(FIVE, 'ev'), evPost = mvF(POST, 'ev'), med5 = Object.fromEntries(ALL.map(s => [s, { pe: medFrom(s, FIVE), ev: medFrom(s, FIVE, 'ev') }]));
const mq = (set, dr) => qmed(set.map(s => dr[s]));
const sectorPe = mq(MEDIA_SET, dr5), sectorEv = mq(EV_SET, ev5), sectorEvPost = mq(EV_SET, evPost);
const altEv = { old: mq(['DBCORP', 'JAGRAN', 'HATHWAY'], ev5), music: mq(MUSIC, ev5), tvb: mq(TVB, ev5) }, altPe = { old: mq(OLD, dr5), music: mq(MUSIC, dr5), tvb: mq(TVB, dr5) };
const kEv = 1 + sectorEv / 100, kPe = 1 + sectorPe / 100;
const NAMES = { SUNTV: 'Sun TV Network', SAREGAMA: 'Saregama', TIPSMUSIC: 'Tips Music', DBCORP: 'DB Corp', JAGRAN: 'Jagran Prakashan', HATHWAY: 'Hathway Cable', DEN: 'DEN Networks', ZEEL: 'Zee Entertainment', TVTODAY: 'TV Today', NETWORK18: 'Network18', PVRINOX: 'PVR INOX' };
const shortName = s => NAMES[s] || s;

module.exports = { ME, ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, POST, R12, n0, n1, n2, pc, pc1, half, qmed, SA, SQ, QL, yr, b, ix, price, shares, mcap, sep, sep27,
  Q1, F26, RP, CK, GOV, DEALS, seg, lines, FM, fyOf, eb, nc, ep, weekly, fwdEv, fwdPe, stat, EVS, EVP, EV12, PES, PEP, byFY, evNow, peNow, peSepNow, pe27, trailEps, trailPe,
  MEDIA_SET, EV_SET, OLD, MUSIC, TVB, ALL, P, dr5, ev5, med5, sectorPe, sectorEv, sectorEvPost, altEv, altPe, kEv, kPe, shortName };
Object.assign(module.exports, require('./SUNTV.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports, r = o => JSON.stringify(o, (kk, v) => (typeof v === 'number' ? +v.toFixed(2) : v));
  console.log('EV own', r(EVS), 'post', r(EVP), '12m', EV12.med, 'now', evNow, 'byFY', [2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000}:${n1(byFY(fwdEv, y).med)}`).join(' '));
  console.log('PE own', r(PES), 'house', FM.median, FM.medianAll, FM.troughYears, 'post', PEP.med, 'now', n1(pe27), n1(peNow), 'trail', n1(trailPe), 'byFY', [2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000}:${n1(byFY(fwdPe, y).med)}`).join(' '));
  console.log('dr5', r(dr5), 'ev5', r(ev5)); console.log('sector pe', r(sectorPe), 'ev', r(sectorEv), 'evPost', r(sectorEvPost), r(altEv), r(altPe));
  console.log('MULT', r(X.MULT), 'PE', r(X.peMULT), 'parts', r(X.PARTS), 'ALT', r(X.altTp), 'tp', V.tp, 'unrounded', n1(X.tpRaw), 'up', n1(V.upside), X.rating, 'buy', X.buyBelow, 'sell', X.sellAbove, 'street med', X.medTp);
}

// Ratnamani Metals & Tubes initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// ===================== PEER SET: the steel-pipes set written at the top of WELCORP.ctx.js =====================
// Set: WELCORP, MAHSEAMLES, APLAPOLLO, MANINDS, SURYAROSNI, HITECH, JINDALSAW (+ RATNAMANI itself). This report drops itself and
// JINDALSAW (trough-distorted, exactly as WELCORP.ctx.js and MAHSEAMLES.ctx.js do) and uses the other five plus Welspun Corp, as
// the WELCORP header prescribes. Six usable names: no widening. Sector move (base) = median of the six's trailing P/E at the
// 30-Sep-2026 close vs their five-year medians (from 30-Sep-2021; tools/authoring/sector-factor.js method; EV/EBITDA analogue for
// the cross-check). Sub-sets (seamless/stainless = Maharashtra Seamless alone once Ratnamani is out; line pipe: WELCORP + MANINDS;
// tubes: APLAPOLLO, HITECH, SURYAROSNI; all seven incl. Jindal Saw; without the two line-pipe re-raters) are sensitivity rows only.
// ===============================================================================================================
// PRIMARY METHOD: P/E on Sep-28E EPS (to owners). The two dated notes we found value the stock on P/E (Sharekhan, P/E band;
// MNCL, average of 30x P/E and 17x EV/EBITDA on Jun-28E). EV/EBITDA and DCF are cross-checks.
// OWN MULTIPLE: house forwardMedian (valuation-blend.js): one-year-forward P/E since Apr-2021, every 5th weekly close, reported EPS
// (one-offs are immaterial: exceptional items -Rs8 cr in FY26, +Rs2 cr in FY24-25). Trough rule: no year qualifies (EPS fell from
// Rs88.9 to Rs68.9 over FY24-26 and our FY27E Rs63.6 is above half the three-year peak). Regime break: forward P/E was 18-22x in
// FY22-23 and 30-55x from Apr-2023 as forward EPS fell while the price held (1-Dec decision: publish on the rule; the post-break
// window since 1-Apr-2023 with the peers' same-window move is a flagged sensitivity). Not a turnaround (EPS never near zero).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'RATNAMANI', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'RATNAMANI.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'RATNAMANI', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', BREAK = '2023-04-01', L12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const qmed = a => { const s = [...a].filter(v => v != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q);
const b = A.labels.length - 1; // FY26
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26;

// 1) Business-line build must sum to model revenue; tax line = tax at 24.5% + minorities from the entity build
const RB = AS.revenueBuild.lines, line = k => RB.find(l => l.key === k).values;
F.years.forEach((y, i) => { const s = RB.reduce((t, l) => t + l.values[i], 0); if (Math.abs(s / F.sales[i] - 1) > 0.005) throw new Error(`RATNAMANI build ${y}: lines ${s} vs model ${F.sales[i]}`); });
if (Math.abs(RB.reduce((t, l) => t + l.fy26, 0) - A.sales[b]) > 2) throw new Error('RATNAMANI FY26 build');
const MB = AS.minorityBuild;
const rfssEb = line('rfss').map((r, i) => r * MB.rfssMargin[i] / 100), rtlEb = line('rtl').map((r, i) => r * MB.rtlMargin[i] / 100);
const rfssPat = rfssEb.map((e, i) => (e - MB.rfssDepInt[i]) * (1 - MB.tax / 100)), rtlPat = rtlEb.map(e => e * MB.rtlPatToEbitda / 100);
const nci = F.years.map((y, i) => 0.49 * rfssPat[i] + 0.25 * rtlPat[i]);
const taxCheck = F.years.map((y, i) => ({ y, rate: F.tax[i] / F.pbt[i] * 100, implied: (MB.tax / 100 * F.pbt[i] + nci[i]) / F.pbt[i] * 100 }));
taxCheck.forEach(t => { if (Math.abs(t.rate - t.implied) > 0.3) throw new Error(`RATNAMANI tax+NCI ${t.y}: ${t.rate.toFixed(2)} vs implied ${t.implied.toFixed(2)}`); });
const mixEb = F.years.map((y, i) => line('sa')[i] * MB.saMargin[i] / 100 + rtlEb[i] + rfssEb[i] + line('ksa')[i] * MB.ksaMargin[i] / 100 + line('oth')[i] * 0.05);
F.years.forEach((y, i) => { if (Math.abs(mixEb[i] / F.ebitda[i] - 1) > 0.01) throw new Error(`RATNAMANI margin mix ${y}: ${mixEb[i]} vs ${F.ebitda[i]}`); });
// Other income split (engine: yield x opening net treasury + non-treasury items)
const trOpen = [(A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base - (A.borrowings[b] || 0), F.treasury[0], F.treasury[1]];
const oiTreasury = F.years.map((y, i) => AS.treasuryYield[i] / 100 * Math.max(trOpen[i], 0));

// 2) Own one-year-forward P/E since Apr-2021 (house forwardMedian, reported EPS to owners)
const FM = forwardMedian('RATNAMANI', M);
const fwd = FM.series;
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF);
if (weekly.at(-1)[0] < ASOF) weekly.push([ASOF, price]);
const epsBy = {}; A.labels.forEach((l, i) => { epsBy[2000 + +l.slice(2)] = A.eps[i]; }); F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const fwdW = weekly.filter(([d]) => d >= FROM).map(([d, p]) => [d, Math.round(p / epsBy[fyOf(d)] * 10) / 10]);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, FROM), OWNW = stat(fwdW, FROM), OWNB = stat(fwdW, BREAK), OWNPRE = stat(fwdW, FROM, '2023-03-31'), OWN12 = stat(fwdW, L12);
if (Math.abs(OWN.med - FM.median) > 0.05) throw new Error(`RATNAMANI own median ${OWN.med} vs house ${FM.median}`);
const byFY = fy => stat(fwdW, `${fy - 1}-04-01`, `${fy}-03-31`);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0);
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), fy27Now = price / F.eps[0];

// 3) Sector move: peers' trailing P/E (and EV/EBITDA) at the 30-Sep close vs their own medians
const SET = D.peers.set, USED = D.peers.used, EXCL = Object.keys(D.peers.excluded);
const PEERS = peersAsOf(['RATNAMANI', ...SET], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || []);
const medFrom = (sym, from, ev) => qmed(ser(sym, ev ? 'evEbitda' : 'pe', ev ? 'EV Multiple' : 'Price to Earning').filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const mvF = (from, ev) => Object.fromEntries(['RATNAMANI', ...SET].map(s => { const cur = ev ? P[s]?.evEbitda : P[s]?.pe, m = medFrom(s, from, ev); return [s, cur && m ? (cur / m - 1) * 100 : null]; }));
const dr5 = mvF(FIVE), ev5 = mvF(FIVE, true), drB = mvF(BREAK), dr12 = mvF(L12);
const med5 = Object.fromEntries(['RATNAMANI', ...SET].map(s => [s, medFrom(s, FIVE)]));
const sector = qmed(USED.map(s => dr5[s])), evSector = qmed(USED.map(s => ev5[s]));
const subsets = {
  seamless: dr5.MAHSEAMLES, linePipe: qmed(['WELCORP', 'MANINDS'].map(s => dr5[s])), tubes: qmed(['APLAPOLLO', 'HITECH', 'SURYAROSNI'].map(s => dr5[s])),
  all7: qmed(SET.map(s => dr5[s])), exLine: qmed(USED.filter(s => !['WELCORP', 'MANINDS'].includes(s)).map(s => dr5[s])),
  usedBreak: qmed(USED.map(s => drB[s])), used12: qmed(USED.map(s => dr12[s])), own: dr5.RATNAMANI,
};
const k = 1 + sector / 100;
const shortName = s => ({ WELCORP: 'Welspun Corp', JINDALSAW: 'Jindal Saw', MAHSEAMLES: 'Maharashtra Seamless', RATNAMANI: 'Ratnamani Metals', APLAPOLLO: 'APL Apollo Tubes', MANINDS: 'Man Industries', SURYAROSNI: 'Surya Roshni', HITECH: 'Hi-Tech Pipes' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, BREAK, L12, n0, n1, n2, pc, pc1, half, qmed, SA, SQ, QL, b, price, shares, mcap, sep, Q1, FY26,
  RB, line, rfssEb, rtlEb, rfssPat, rtlPat, nci, taxCheck, trOpen, oiTreasury, FM, fwd, fwdW, weekly, epsBy, fyOf, stat, OWN, OWNW, OWNB, OWNPRE, OWN12, byFY, trailEps, trailEbitda, fwdNow, sepNow, fy27Now,
  SET, USED, EXCL, PEERS, P, dr5, ev5, drB, dr12, med5, sector, evSector, subsets, k, shortName };
Object.assign(module.exports, require('./RATNAMANI.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('tax', taxCheck.map(t => `${t.y} ${n2(t.rate)} vs ${n2(t.implied)}`).join(' | '), 'nci', nci.map(n0), 'mixEb', mixEb.map(n0), 'oiT', oiTreasury.map(n0), 'trOpen', trOpen.map(n0));
  console.log('OWN', OWN, 'weekly', OWNW.med, 'break', OWNB, 'pre', OWNPRE.med, '12m', OWN12.med, 'trough', FM.troughYears, 'byFY', [2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000}:${byFY(y).med}`).join(' '));
  console.log('now fy27', n1(fy27Now), 'fy28', n1(fwdNow), 'sep', n1(sepNow), 'trail', n1(price / trailEps), 'trailEps', n2(trailEps));
  console.log('dr5', Object.entries(dr5).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '), '| sector', sector.toFixed(2), 'ev', evSector.toFixed(2), JSON.stringify(Object.fromEntries(Object.entries(subsets).map(([a, v]) => [a, v == null ? null : +v.toFixed(1)]))));
  console.log('MULT', X.MULT, 'ALT', JSON.stringify(X.ALT), 'EV', X.EVS.med, X.EVS.p25, X.evMULT, 'epsSep', X.epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp, 'evAdj', n0(X.evValueAdj), 'dcfAdj', n0(X.dcfAdj));
}

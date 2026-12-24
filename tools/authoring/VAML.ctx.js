// Vedanta Aluminium Metal initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
// Method (PLAYBOOK §4/§7c; non-ferrous set and EV/EBITDA construction as in HINDALCO.ctx.js):
//   Primary = proportionate EV/EBITDA sum of the parts on Sep-28E (½ FY28E + ½ FY29E): Vedanta Aluminium at 100%, BALCO at
//   VAML's 51% (the Government of India owns 49%), the company-vs-Screener EBITDA gap, less net debt at Sep-27E, plus the
//   minorities' 49% of BALCO's Mar-26 net debt. Multiple derived, not picked:
//   (1) Own ONE-YEAR-FORWARD EV/EBITDA on EVERY daily close since listing (15-Jun-2026; 3.5 months, so forwardSeries'
//       every-5th-point sampling is not used), owners' basis: EV = price x 391.04 cr shares + owners' net debt (company net
//       debt less 49% of BALCO's, from the last quarter published by that date: Mar-26 until the Q1 results on 30-Jul-2026,
//       then Jun-26); EBITDA = FY28E (next full fiscal year from Apr-2026) less 49% of BALCO's. No trough year in the window.
//   (2) Sector move over the SAME window (§7c A21: a short own window pairs with the peers' move over that window): the
//       non-ferrous peers' trailing EV/EBITDA at the 30-Sep close vs their own medians since 15-Jun-2026; median of
//       HINDALCO, HINDZINC, NATIONALUM, HINDCOPPER (VAML excluded as itself). Five-year move = sensitivity.
//   Base = own median x (1 + move); bull = own median; bear = own 25th percentile x (1 + move); nearest half-turn.
//   P/E cross-check: own forward P/E since listing (FY28E EPS) x the peers' same-window P/E move.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const { builds } = require('./VAML.val');
const { SHARES } = require('./VAML.patch');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'VAML', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), SCON = rd('screener-consolidated.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'VAML.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2026-06-15', Q1DATE = '2026-07-30';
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
const OWN_BALCO = 0.51, MI = 0.49;

// 1) Builds must match the engine's segment lines; EBITDA bridge; share count
const BLD = builds(AS);
F.years.forEach((y, i) => {
  if (Math.abs(F.sales[i] / BLD.rev[i] - 1) > 0.002 || Math.abs(seg('va').adjEbitda[i] / BLD.va[i] - 1) > 0.002 || Math.abs(seg('balco').adjEbitda[i] / BLD.balco[i] - 1) > 0.002) throw new Error(`VAML build ${y}`);
  if (Math.abs(seg('va').adjEbitda[i] + seg('balco').adjEbitda[i] - AS.unallocated[i] - F.ebitda[i]) > 1) throw new Error(`VAML EBITDA bridge ${y}`);
});
if (Math.abs(shares / SHARES - 1) > 0.001) throw new Error(`VAML shares ${shares} vs ${SHARES}`);
const coE = F.years.map((_, i) => seg('va').adjEbitda[i] + seg('balco').adjEbitda[i]); // company-definition EBITDA
const ownE = F.ebitda.map((e, i) => e - MI * seg('balco').adjEbitda[i]); // owners' share (Screener basis)
const usdT = F.years.map((_, i) => coE[i] * 1e4 / (BLD.kt[i] * AS.alBuild.fx[i]));
const fees = F.sales.map(s => s * 0.03);

// 2) Sector move: trailing EV/EBITDA (and P/E) at the 30-Sep close vs medians since listing (base) and five-year (sensitivity)
const SET = D.peers.set, WIDE = D.peers.widened, EXTRA = Object.keys(D.peers.notInSet);
const ALL = [...SET, ...EXTRA, ...WIDE];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const medFrom = (s, ch, kk, from) => { const v = (scr(s).charts?.[ch]?.[kk] || []).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]); return v.length ? medOf(v) : null; };
const mv = (now, med) => (now > 0 && med ? (now / med - 1) * 100 : null);
const EVL = {}, EV5 = {}, PEL = {}, PE5 = {};
for (const s of ALL) {
  EVL[s] = mv(P[s]?.evEbitda, medFrom(s, 'evEbitda', 'EV Multiple', LISTED)); EV5[s] = mv(P[s]?.evEbitda, medFrom(s, 'evEbitda', 'EV Multiple', '2021-09-30'));
  PEL[s] = mv(P[s]?.pe, medFrom(s, 'pe', 'Price to Earning', LISTED)); PE5[s] = mv(P[s]?.pe, medFrom(s, 'pe', 'Price to Earning', '2021-09-30'));
}
const EVMEDL = Object.fromEntries(ALL.map(s => [s, medFrom(s, 'evEbitda', 'EV Multiple', LISTED)]));
const EVMED5 = Object.fromEntries(ALL.map(s => [s, medFrom(s, 'evEbitda', 'EV Multiple', '2021-09-30')]));
const med = (o, set) => medOf(set.filter(s => o[s] != null).map(s => o[s]));
const sectorMv = med(EVL, SET), k = 1 + sectorMv / 100, peMv = med(PEL, SET), kPe = 1 + peMv / 100;
const SENS = { five: med(EV5, SET), withVedl: med(EVL, [...SET, ...EXTRA]), wide: med(EVL, [...SET, ...WIDE]), pe5: med(PE5, SET) };
const shortName = s => ({ VAML: 'Vedanta Aluminium', HINDALCO: 'Hindalco', HINDZINC: 'Hindustan Zinc', NATIONALUM: 'NALCO', HINDCOPPER: 'Hindustan Copper', VEDL: 'Vedanta', JSWSTEEL: 'JSW Steel', TATASTEEL: 'Tata Steel', JINDALSTEL: 'Jindal Steel', SAIL: 'SAIL', JSL: 'Jindal Stainless', LLOYDSME: 'Lloyds Metals', NMDC: 'NMDC', COALINDIA: 'Coal India' }[s] || s);

// 3) Own one-year-forward EV/EBITDA and P/E on every daily close since listing (owners' basis)
const ND = [{ from: LISTED, nd: FY26.netDebt, balco: FY26.netDebtBalco, lbl: 'Mar-26' }, { from: Q1DATE, nd: Q1.netDebt, balco: Q1.netDebtBalco, lbl: 'Jun-26' }];
const ndAt = d => [...ND].reverse().find(x => d >= x.from);
const ownNd = x => x.nd - MI * x.balco;
const px = SCON.charts.price.Price.filter(([d]) => d >= LISTED && d <= ASOF); if (px.at(-1)[0] < ASOF) px.push([ASOF, price]);
const fwdE = ownE[1], fwdEps = F.eps[1];
const own = px.map(([d, p]) => { const x = ndAt(d), ev = p * SHARES + ownNd(x); return { d, p, ev, m: ev / fwdE, pe: p / fwdEps, nd: x.lbl }; });
const OWN = stat(own.map(r => r.m)), OWNPE = stat(own.map(r => r.pe)), now = own.at(-1);
const exJun = stat(own.filter(r => r.d >= '2026-07-01').map(r => r.m)), preQ1 = stat(own.filter(r => r.d < Q1DATE).map(r => r.m)), postQ1 = stat(own.filter(r => r.d >= Q1DATE).map(r => r.m));
const juneAvg = medOf(own.filter(r => r.d < '2026-07-01').map(r => r.p)), laterAvg = medOf(own.filter(r => r.d >= '2026-07-01').map(r => r.p));
// NALCO proxy (sensitivity): HINDALCO's derived NALCO forward median (Apr-2021 to Mar-2025, trough years out)
const NAL = (() => { try { const H = require('./HINDALCO.ctx'); return H.NAL; } catch (e) { return null; } })();

// 4) Multiples (nearest half-turn; base = own median x move, bull = own median, bear = 25th percentile x move)
const MULT = { base: half(OWN.med * k), bull: half(OWN.med), bear: half(OWN.p25 * k) };
const PEMULT = { base: half(OWNPE.med * kPe), bull: half(OWNPE.med), bear: half(OWNPE.p25 * kPe) };
const MI_ADJ = Math.round(MI * FY26.netDebtBalco);
const ALT = { five: half(OWN.med * (1 + SENS.five / 100)), exJun: half(exJun.med * k), wide: half(OWN.med * (1 + SENS.wide / 100)), nal: NAL ? half(NAL.med * k) : null };

module.exports = { ROOT, RD, C, D, SG, SCON, M, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, Q1DATE, n0, n1, n2, pc, pc1, half, medOf, pct, stat, SA, SQ, QL, Q1, FY26, b, price, shares, mcap, sep, seg, OWN_BALCO, MI,
  BLD, coE, ownE, usdT, fees, SET, WIDE, EXTRA, PEERS, P, EVL, EV5, PEL, PE5, EVMEDL, EVMED5, sectorMv, k, peMv, kPe, SENS, shortName,
  ND, own, OWN, OWNPE, now, exJun, preQ1, postQ1, juneAvg, laterAvg, NAL, MULT, PEMULT, MI_ADJ, ALT, SHARES };
Object.assign(module.exports, require('./VAML.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('EVL', Object.entries(EVL).map(([s, v]) => `${s} ${v == null ? 'na' : v.toFixed(1)}`).join(', '));
  console.log('EV5', Object.entries(EV5).map(([s, v]) => `${s} ${v == null ? 'na' : v.toFixed(1)}`).join(', '));
  console.log('sector', n2(sectorMv), 'pe', n2(peMv), 'SENS', JSON.stringify(SENS));
  console.log('OWN', JSON.stringify(OWN), 'PE', JSON.stringify(OWNPE), 'now', n2(now.m), n2(now.pe), 'exJun', n2(exJun.med), 'pre/post', n2(preQ1.med), n2(postQ1.med), 'june/later px', juneAvg, laterAvg, 'NAL', NAL && n2(NAL.med));
  console.log('MULT', MULT, 'PE', PEMULT, 'ALT', ALT, 'MI', MI_ADJ, 'tp', V.tp, n1(V.upside), X.rating, 'ownE', ownE.map(Math.round), 'usdT', usdT.map(Math.round), 'medTp', X.medTp);
}

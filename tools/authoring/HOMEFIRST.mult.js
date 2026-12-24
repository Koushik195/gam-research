// HOMEFIRST: derivation of the target multiples (P/B primary, P/E cross-check). As of 30-Sep-2026, Q1FY27 basis.
// METHOD (PLAYBOOK §4, §7b, §7c; lender batch notes in GUIDES eighth batch; code shape of GODREJPROP.mult.js):
//   Own multiple: one-year-forward P/B = price ÷ the next full fiscal year's book value per share (actuals from the model,
//     then our base-case forecasts), exact, at the house points (every 5th weekly close, as valuation-blend forwardSeries),
//     from 1-Apr-2021 (listed 3-Feb-2021, so the window starts on the house date). Book never collapses: no trough test.
//   Sector factor: housing-finance set excluding HOMEFIRST = LICHSGFIN, PNBHOUSING, CANFINHOME, AAVAS, APTUS: each peer's
//     trailing P/B at the 30-Sep-2026 close vs its own median since 30-Sep-2021 (five years) on weekly closes, on EXACT book
//     (Screener's "Book value" series, which steps on results dates; Screener's own P/B series is rounded to 0.1x, too
//     coarse at 1-2x: NTPC / FEDERALBNK practice). Median of the five moves.
//     Out of the set: AADHARHFC (listed May-2024) and BAJAJHFL (Sep-2024): no five-year history (sensitivity row on their
//     since-listing medians); SAMMAANCAP: net losses in FY25 (₹-1,807 cr) and FY26 (₹-7,145 cr) and a book re-based by
//     write-offs and new equity (distorted; pharma/power rule).
//   Base = own median × (1 + factor), to 0.1x. Bull / bear = own 75th / 25th percentile × the same factor. No uplift.
//   THE SHARE ISSUE (QIP allotted 11-Apr-2025: 1,28,86,597 shares at ₹970 = ₹1,250 cr, ~3.5x the Mar-25 book of ₹280 per
//     share): new money enters book at 1.0x, so P/B falls even if the market values the existing business exactly as
//     before. Base = the QIP-neutral series (brief 17-Dec, GODREJPROP / PRESTIGE method): for every point before the
//     issue, ₹1,250 cr is added to the market value and, where the forward book is still pre-issue (forward FY ≤ FY25),
//     to the book as well. Flagged rows: (a) the rule with no adjustment; (b) since the issue only × peers' same window.
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian, forwardMedianPb } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HOMEFIRST.json'), 'utf8'));
const ASOF = '2026-09-30', FROM = '2021-04-01', W5 = '2021-09-30', QIP = '2025-04-11', L12 = '2025-10-01';
const QIP_CR = 1250, QIP_SH = 1.2886597, SH_PRE = 9.005554, QIP_PX = 970;
const SET = ['LICHSGFIN', 'PNBHOUSING', 'CANFINHOME', 'AAVAS', 'APTUS'], LISTED = { AADHARHFC: '2024-11-08', BAJAJHFL: '2024-10-25' };
const OUT = { AADHARHFC: 'listed May-2024: no five-year history', BAJAJHFL: 'listed Sep-2024: no five-year history', SAMMAANCAP: 'net losses FY25 (₹-1,807 cr) and FY26 (₹-7,145 cr); book re-based' };
const A = M.annual, F = M.forecast.F, price = M.price.last;
const k = f => 1 + f / 100, p1 = x => Math.round(x * 10) / 10, h2 = x => Math.round(x * 2) / 2;
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: pctl(v, 0.5), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const pxAt = (ser, d) => { let v = null; for (const [x, p] of ser) { if (x > d) break; if (p != null) v = +p; } return v; };

// ---- Book value and EPS by fiscal year: actuals from the model, then our forecasts
const BV = {}, NW = {}, EPS = {};
A.labels.forEach((l, i) => { BV[yr(l)] = A.bvps[i]; NW[yr(l)] = A.netWorth[i]; EPS[yr(l)] = A.eps[i]; });
F.years.forEach((y, i) => { BV[yr(y)] = F.bvps[i]; NW[yr(y)] = F.netWorth[i]; EPS[yr(y)] = F.eps[i]; });

// ---- Own forward P/B: rule series and QIP-neutral series; forward P/E (rule; the QIP does not distort EPS much)
const S = raw('HOMEFIRST'), pts = forwardSeries('HOMEFIRST', M, 'bvps').map(x => x[0]);
const pxAll = S.charts.price.Price.filter(([d, v]) => d <= ASOF && v != null).map(([d, v]) => [d, +v]);
const pbAt = d => pxAt(pxAll, d) / BV[fyOf(d)];
const pbNeutral = d => { if (d >= QIP) return pbAt(d); const fy = fyOf(d), px = pxAt(pxAll, d);
  if (fy <= 2025) { const n = NW[fy] / BV[fy]; return (px * n + QIP_CR) / (NW[fy] + QIP_CR); }
  return (px * SH_PRE + QIP_CR) / NW[fy]; };
const ser = (fn, dates, from, to = ASOF) => dates.filter(d => d >= from && d <= to).map(d => [d, fn(d)]);
const sPb = ser(pbAt, pts, FROM), HPB = stat(sPb), sNeu = ser(pbNeutral, pts, FROM), HPB_NEU = stat(sNeu);
const HPB_POST = stat(ser(pbAt, pts, QIP)), HPB_L12 = stat(ser(pbAt, pts, L12));
const byFy = Object.entries(sPb.reduce((o, [d, v]) => { const key = `FY${String(fyOf(d) - 1).slice(2)}`; (o[key] ||= []).push([d, v]); return o; }, {}))
  .map(([key, s]) => { const t = stat(s), n = stat(s.map(([d]) => [d, pbNeutral(d)])); return { fy: key, med: t.med, n: t.n, min: t.min, max: t.max, neu: n.med, book: BV[2000 + +key.slice(2) + 1] }; });
const fwdPbNow = price / BV[fyOf(ASOF)], trailPb = price / A.bvps[A.bvps.length - 1];
const FMPB = forwardMedianPb('HOMEFIRST', M, { from: FROM }), FMPE = forwardMedian('HOMEFIRST', M, { from: FROM });
const sPe = ser(d => pxAt(pxAll, d) / EPS[fyOf(d)], pts, FROM), HPE = stat(sPe), fwdPeNow = price / EPS[fyOf(ASOF)];

// ---- HFC peers at the as-of close vs own median over a window: P/B on exact book; P/E on Screener's series (scaled)
const peerRow = (s, from) => { const X = raw(s), B = X.charts.pb['Book value'], P = X.charts.price.Price.filter(([d, v]) => d <= ASOF && v != null);
  const bvAt = d => { let v = null; for (const [x, b] of B) { if (x > d) break; if (b != null) v = +b; } return v; };
  const sr = P.filter(([d]) => d >= from).map(([d, v]) => +v / bvAt(d)).filter(x => isFinite(x) && x > 0);
  const close = closes[s] ?? P.at(-1)[1], wk = pxAt(P, ASOF), pb = close / bvAt(ASOF), m = medI(sr);
  const pe0 = (X.charts.pe?.['Price to Earning'] || []).filter(([d, v]) => d <= ASOF && v > 0), peNow = pxAt(pe0, ASOF) * close / wk, peMed = medI(pe0.filter(([d]) => d >= from).map(x => +x[1]));
  const pl = X.tables['profit-loss'], bs = X.tables['balance-sheet'], i = pl.periods.indexOf('Mar 2026'), j = bs.periods.indexOf('Mar 2026');
  const nw = jj => (bs.rows['Equity Capital'][jj] || 0) + (bs.rows.Reserves[jj] || 0), pat = pl.rows['Net Profit'][i];
  return { s, name: X.name, basis: X.basis, px: close, bv: bvAt(ASOF), pb, med: m, move: (pb / m - 1) * 100, n: sr.length, pe: peNow, peMed, peMove: (peNow / peMed - 1) * 100,
    roe: pat / ((nw(j) + nw(j - 1)) / 2) * 100, mcapCr: Math.round(close * nw(j) / bvAt(ASOF)), pat }; };
const fac = (from, syms = SET) => { const rows = syms.map(s => peerRow(s, typeof from === 'string' ? from : from[s])); return { rows, f: medI(rows.map(r => r.move)), fpe: medI(rows.map(r => r.peMove)) }; };
const PB5 = fac(W5), PBF = fac(FROM), PBQ = fac(QIP), PB12 = fac(L12, [...SET, 'AADHARHFC', 'BAJAJHFL']);
const PBL = fac({ ...Object.fromEntries(SET.map(s => [s, W5])), ...LISTED }, [...SET, 'AADHARHFC', 'BAJAJHFL']);
const ALL = [...SET, 'AADHARHFC', 'BAJAJHFL', 'SAMMAANCAP'].map(s => peerRow(s, LISTED[s] || W5)), OWN = peerRow('HOMEFIRST', W5);

// ---- Derived multiples (base = QIP-neutral series) and sensitivity rows (m = multiple on Sep-28E book)
const mk = (h, f) => ({ raw: h.med * k(f), base: p1(h.med * k(f)), bull: p1(h.p75 * k(f)), bear: p1(h.p25 * k(f)) });
const MULT = mk(HPB_NEU, PB5.f), MULT_RULE = mk(HPB, PB5.f);
const PEM = { raw: HPE.med * k(PB5.fpe), base: h2(HPE.med * k(PB5.fpe)), bull: h2(HPE.p75 * k(PB5.fpe)), bear: h2(HPE.p25 * k(PB5.fpe)) };
const sg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SENS = [
  { k: `The rule with no adjustment for the QIP: own median (${HPB.med.toFixed(2)}x) × five-year factor (${sg(PB5.f)})`, m: MULT_RULE.base, flag: 'qip', why: 'Pre-issue prices on pre-issue book: a smaller, higher-ROE capital base than the book we multiply' },
  { k: `Since the QIP only: own median from 11-Apr-2025 (${HPB_POST.med.toFixed(2)}x) × peers' same-window move (${sg(PBQ.f)})`, m: p1(HPB_POST.med * k(PBQ.f)), flag: 'qip', why: 'Regime-break flag: book rose by 50% in the issue year' },
  { k: `Peers since 1-Apr-2021 instead of five years (${sg(PBF.f)})`, m: p1(HPB_NEU.med * k(PBF.f)), why: 'Window matched to our own (FEDERALBNK bank-set practice)' },
  { k: `Seven HFCs incl. Aadhar and Bajaj Housing on since-listing medians (${sg(PBL.f)})`, m: p1(HPB_NEU.med * k(PBL.f)), why: 'Wider set; two recent listings' },
  { k: `Last twelve months: own median (${HPB_L12.med.toFixed(2)}x) × seven HFCs' same-window move (${sg(PB12.f)})`, m: p1(HPB_L12.med * k(PB12.f)), why: 'Not the rule; where the market is now' },
  { k: `Own median alone, no sector factor (${HPB_NEU.med.toFixed(2)}x)`, m: p1(HPB_NEU.med), why: 'Not the rule' },
];

module.exports = { ASOF, FROM, W5, QIP, QIP_CR, QIP_SH, QIP_PX, SH_PRE, SET, OUT, LISTED, HPB, HPB_NEU, HPB_POST, HPB_L12, HPE, byFy, sPb, sNeu, sPe, fwdPbNow, trailPb, fwdPeNow, FMPB, FMPE,
  PB5, PBF, PBQ, PB12, PBL, ALL, OWN, MULT, MULT_RULE, PEM, SENS, pbNeutral, medI };

if (require.main === module) {
  const f2 = v => (v == null ? '–' : v.toFixed(2));
  console.log(`own fwd P/B since Apr-21: rule ${f2(HPB.med)} (p25 ${f2(HPB.p25)} p75 ${f2(HPB.p75)} n ${HPB.n}); neutral ${f2(HPB_NEU.med)} (p25 ${f2(HPB_NEU.p25)} p75 ${f2(HPB_NEU.p75)}); forwardMedianPb ${FMPB.median}; post-QIP ${f2(HPB_POST.med)}; L12 ${f2(HPB_L12.med)}; now fwd ${f2(fwdPbNow)} trail ${f2(trailPb)}`);
  byFy.forEach(r => console.log(`  ${r.fy} med ${f2(r.med)} neu ${f2(r.neu)} n ${r.n} book ${f2(r.book)}`));
  console.log(`own fwd P/E: med ${f2(HPE.med)} p25 ${f2(HPE.p25)} p75 ${f2(HPE.p75)}; forwardMedian ${FMPE.median} trough ${JSON.stringify(FMPE.troughYears)}; now ${f2(fwdPeNow)}`);
  for (const [n, X] of Object.entries({ PB5, PBF, PBQ, PB12, PBL })) console.log(n, 'P/B', sg(X.f), 'P/E', sg(X.fpe), X.rows.map(r => `${r.s} ${f2(r.pb)}/${f2(r.med)} ${sg(r.move)} pe ${f2(r.pe)}/${f2(r.peMed)}`).join(' | '));
  console.log('MULT', MULT, 'RULE', MULT_RULE, 'PE', PEM);
  SENS.forEach(s => console.log(' ', s.m, s.k));
  ALL.forEach(r => console.log(`  ${r.s} roe ${f2(r.roe)} mcap ${r.mcapCr}`));
}

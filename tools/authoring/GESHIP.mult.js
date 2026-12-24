// GESHIP: own one-year-forward P/B (primary), P/E and EV/EBITDA (cross-checks) since Apr-2021, the sector factors, the
// regime-break windows and the derived multiples (PLAYBOOK §4 and §7c; 1-Dec decision on regime breaks; thin-peer rule).
//   Method: the street values GE Shipping on net asset value (Nomura, 28-Sep-2026: 0.75x Sep-28E ex-cash NAV plus net cash;
//     management publishes NAV every quarter). Our NAV history cannot be rebuilt for past dates (ship-by-ship broker values
//     are not public), so the closest rule-based form is price-to-book (DLF/realty precedent): own forward P/B median x the
//     peer set's P/B move, on Sep-28E book; NAV is the cross-check.
//   Own P/B: every weekly close from 1-Apr-2021 plus the 30-Sep-2026 close, divided by the next full fiscal year's book value
//     per share (actual: Screener equity + reserves / shares then in issue; FY27E-FY29E: our model on post-buyback shares).
//     Book value does not collapse, so there is no trough test (NHPC precedent).
//   Peer set (thin-peer rule): no listed Indian shipping owner with a usable five-year history except SCI, which is
//     government-controlled and demerged its land and buildings into SCILAL in Mar-2024 (book not like for like), so it
//     is a sensitivity row only. GE Shipping is an NSE 'Transport Services' name, so we use the infrastructure-asset set at
//     the top of ADANIPORTS.ctx.js (13 names; GESHIP is outside the set, so all 13), as INDIGO did. P/B move on exact
//     published book (NHPC.mult.js method). P/E and EV/EBITDA factors: tools/authoring/sector-factor.js on the same 13.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GESHIP.json'), 'utf8'));
const ASOF = '2026-09-30', FROM = '2021-04-01', W5 = '2021-09-30', BREAK = '2023-04-01';
const SET = ['ADANIPORTS', 'GPPL', 'CONCOR', 'NTPC', 'POWERGRID', 'TATAPOWER', 'JSWENERGY', 'NHPC', 'TORNTPOWER', 'NLCINDIA', 'SJVN', 'CESC', 'NAVA'];
const PORTS = ['ADANIPORTS', 'GPPL', 'CONCOR'], POWER = SET.filter(s => !PORTS.includes(s));
const F = M.forecast.F, k = f => 1 + f / 100;
const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100;
const half = x => Math.round(x * 2) / 2, p05 = x => Math.round(x * 20) / 20;
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: pctl(v, 0.5), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const pxAt = (ser, d) => { let v = null; for (const [x, p] of ser) { if (x > d) break; v = p; } return v; };

// ---- Book value per share, EPS, EBITDA and net debt by fiscal year (actuals at shares then in issue; then forecasts)
const S = raw('GESHIP'), pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'];
const BV = {}, EPS = {}, EB = {}, ND = {}, SHR = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) { const y = +p.slice(-4); EPS[y] = pl.rows['EPS in Rs'][i]; EB[y] = pl.rows['Operating Profit'][i]; SHR[y] = pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]; } });
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) { const y = +p.slice(-4); BV[y] = (bs.rows['Equity Capital'][i] + bs.rows.Reserves[i]) / SHR[y]; ND[y] = bs.rows.Borrowings[i] - bs.rows.Investments[i] - S.schedules['balance-sheet']['Other Assets']['Cash Equivalents'][p]; } });
F.years.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); BV[fy] = F.bvps[i]; EPS[fy] = F.eps[i]; EB[fy] = F.ebitda[i]; });
const bsYear = d => (d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1); // Mar balance sheet public by end-May

// ---- Own forward multiples at every weekly close since Apr-2021 + the as-of close
const PX = S.charts.price.Price.filter(([d]) => d < ASOF).concat([[ASOF, closes.GESHIP]]);
const shAt = d => (d >= '2026-09-04' ? F.shares : SHR[Math.min(bsYear(d), 2026)]);
const series = from => PX.filter(([d]) => d >= from).map(([d, p]) => { const fy = fyOf(d), y = Math.min(bsYear(d), 2026);
  return { d, fy, pb: p / BV[fy], pe: p / EPS[fy], ev: (p * shAt(d) + ND[y]) / EB[fy] }; });
// Ex-cash variant (sensitivity only; values net cash at 1.0x, as Nomura's NAV method does): (market value less latest published
// net cash) / (next year-end book less that year-end's net cash).
const NC = {}; Object.keys(ND).forEach(y => (NC[y] = -ND[y])); F.years.forEach((y, i) => (NC[2000 + +y.slice(2, 4)] = F.treasury[i]));
const NW = fy => BV[fy] * (fy <= 2026 ? SHR[fy] : F.shares);
const exSeries = from => PX.filter(([d]) => d >= from).map(([d, p]) => { const fy = fyOf(d), y = Math.min(bsYear(d), 2026); return [d, (p * shAt(d) - NC[y]) / (NW(fy) - NC[fy])]; });
const ALL = series(FROM), pick = (rows, key) => rows.map(r => [r.d, r[key]]);
const HPB = stat(pick(ALL, 'pb')), HPE = stat(pick(ALL, 'pe')), HEV = stat(pick(ALL, 'ev'));
const POST = ALL.filter(r => r.d >= BREAK), PRE = ALL.filter(r => r.d < BREAK);
const HPB_POST = stat(pick(POST, 'pb')), HPB_PRE = stat(pick(PRE, 'pb')), HPE_POST = stat(pick(POST, 'pe')), HEV_POST = stat(pick(POST, 'ev'));
const FM = forwardMedian('GESHIP', M, { from: FROM }); // house P/E helper: trough-year check (every 5th weekly point)
const TROUGH = [2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029].map(y => { const pk = Math.max(EPS[y - 1], EPS[y - 2], EPS[y - 3]); return { y: `FY${String(y).slice(2)}${y > 2026 ? 'E' : ''}`, eps: EPS[y], peak: pk, ratio: EPS[y] / pk, trough: !(EPS[y] > 0) || EPS[y] < 0.5 * pk }; });
const byFy = Object.entries(ALL.reduce((o, r) => { const key = `FY${String(r.fy - 1).slice(2)}`; (o[key] ||= []).push(r); return o; }, {}))
  .map(([key, rows]) => ({ fy: key, pb: medI(rows.map(r => r.pb)), pe: medI(rows.map(r => r.pe)), ev: medI(rows.map(r => r.ev)), n: rows.length }));
const pbLong = S.charts.price.Price.filter(([d]) => d >= '2014-04-01' && d < ASOF).concat([[ASOF, closes.GESHIP]]).filter((_, i) => i % 2 === 0 || true)
  .map(([d, p]) => [d, BV[fyOf(d)] ? r2(p / BV[fyOf(d)]) : null]).filter(x => x[1] > 0);
const NOW = ALL[ALL.length - 1];
const HEX = stat(exSeries(FROM)), ncSep28 = (F.treasury[1] + F.treasury[2]) / 2 / F.shares, exBookSep28 = (F.bvps[1] + F.bvps[2]) / 2 - ncSep28;

// ---- P/B factor on exact published book (NHPC.mult.js method)
const pbRow = (s, from) => { const X = raw(s), bv = (X.charts.pb['Book value'] || []).filter(([, v]) => v > 0), px = X.charts.price.Price;
  const bvAt = d => pxAt(bv, d), pts = px.filter(([d, p]) => d >= from && d <= ASOF && p).map(([d, p]) => p / bvAt(d)).filter(x => x > 0 && isFinite(x));
  const cur = closes[s] / bvAt(ASOF), med = medI(pts); return { s, bv: bvAt(ASOF), cur, med, move: (cur / med - 1) * 100, n: pts.length }; };
const pbFactor = (set, from) => { const rows = set.map(s => pbRow(s, from)); return { rows, f: medI(rows.map(r => r.move)) }; };
const PB5 = pbFactor(SET, W5), PBPOST = pbFactor(SET, BREAK), PBPORTS = pbFactor(PORTS, W5), PBPOWER = pbFactor(POWER, W5);
const SCI5 = pbRow('SCI', W5), SCIPOST = pbRow('SCI', BREAK), OWNPB5 = pbRow('GESHIP', W5);
// P/E and EV/EBITDA factors: same 13 names (sector-factor.js; ADANIPORTS.ctx.js gives -6.40% / -1.50% for names outside the set)
const { peersAsOf } = require('./asof-peers');
const P = Object.fromEntries(peersAsOf([...SET, 'SCI', 'GESHIP'], ASOF).map(p => [p.symbol, p]));
const medFrom = (s, ch, key, from) => medI((raw(s).charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const peRow = (s, from) => { const m = medFrom(s, 'pe', 'Price to Earning', from), me = medFrom(s, 'evEbitda', 'EV Multiple', from);
  return { s, cur: P[s]?.pe, med: m, move: r1((P[s]?.pe / m - 1) * 100), curEv: P[s]?.evEbitda, medEv: me, moveEv: r1((P[s]?.evEbitda / me - 1) * 100) }; };
const PE5 = { rows: SET.map(s => peRow(s, W5)) }; PE5.pe = medI(PE5.rows.map(r => r.move)); PE5.ev = medI(PE5.rows.map(r => r.moveEv));
const REF = { pe: -6.4, ev: -1.5 };
if (Math.abs(PE5.pe - REF.pe) > 0.05 || Math.abs(PE5.ev - REF.ev) > 0.05) console.warn(`WARNING: GESHIP factors ${PE5.pe}% / ${PE5.ev}% vs ADANIPORTS.ctx.js ${REF.pe}% / ${REF.ev}%`);

// ---- Derived multiples: own median x five-year factor; P/B to 0.05x, P/E and EV/EBITDA to a half-turn; bull/bear = p75/p25
const MULT = { pb: { base: p05(HPB.med * k(PB5.f)), bull: p05(HPB.p75 * k(PB5.f)), bear: p05(HPB.p25 * k(PB5.f)) },
  pe: { base: half(HPE.med * k(PE5.pe)), bull: half(HPE.p75 * k(PE5.pe)), bear: half(HPE.p25 * k(PE5.pe)) },
  ev: { base: half(HEV.med * k(PE5.ev)), bull: half(HEV.p75 * k(PE5.ev)), bear: half(HEV.p25 * k(PE5.ev)) } };
const SENS = [
  ['Base: own forward P/B since Apr-2021 × five-year P/B move of the 13-name infrastructure-asset set', HPB.med, PB5.f],
  ['Since the FY23 earnings step-up (from 1-Apr-2023) × the set\'s same-window move — FLAG', HPB_POST.med, PBPOST.f],
  ['Ports and container rail only (ADANIPORTS, GPPL, CONCOR; five-year)', HPB.med, PBPORTS.f],
  ['Power names only (ten; five-year)', HPB.med, PBPOWER.f],
  ['SCI (the only listed Indian shipowner; book not like for like after the SCILAL demerger)', HPB.med, SCI5.move],
  ['No sector adjustment (not the rule)', HPB.med, 0],
].map(([k0, med, f]) => ({ k: k0, med, f, m: p05(med * k(f)) }));

module.exports = { HEX, ncSep28, exBookSep28, NC, ASOF, FROM, W5, BREAK, SET, PORTS, POWER, M, F, BV, EPS, EB, ND, SHR, ALL, PRE, POST, HPB, HPE, HEV, HPB_POST, HPB_PRE, HPE_POST, HEV_POST, FM, TROUGH, byFy, pbLong, NOW,
  PB5, PBPOST, PBPORTS, PBPOWER, SCI5, SCIPOST, OWNPB5, P, PE5, REF, MULT, SENS, medI, pctl, stat, r1, r2, k, half, p05, fyOf, pxAt };
if (require.main === module) {
  console.log('HPB', JSON.stringify(HPB), '\nPOST', r2(HPB_POST.med), 'PRE', r2(HPB_PRE.med), 'HPE', JSON.stringify(HPE), 'HEV', JSON.stringify(HEV));
  console.log('FM', FM.median, FM.medianAll, JSON.stringify(FM.troughYears), 'trough', JSON.stringify(TROUGH.map(t => [t.y, r1(t.eps), r2(t.ratio), t.trough])));
  console.log('byFy', JSON.stringify(byFy.map(x => [x.fy, r2(x.pb), r1(x.pe), r1(x.ev), x.n])), 'NOW', JSON.stringify(NOW));
  console.log('PB5', r2(PB5.f), PB5.rows.map(r => [r.s, r2(r.cur), r2(r.med), r1(r.move)]).join(' | '));
  console.log('POST', r2(PBPOST.f), 'PORTS', r2(PBPORTS.f), 'POWER', r2(PBPOWER.f), 'SCI', r1(SCI5.move), r2(SCI5.cur), r2(SCI5.med), 'SCIpost', r1(SCIPOST.move), 'OWN', r1(OWNPB5.move));
  console.log('PE5', PE5.pe, PE5.ev, 'MULT', JSON.stringify(MULT)); SENS.forEach(s => console.log(' ', r2(s.med), r2(s.f), '->', s.m, s.k));
  console.log('HEX', JSON.stringify(HEX), 'ncSep28', r1(ncSep28), 'exBook', r1(exBookSep28), 'value', r1(p05(HEX.med * k(PB5.f)) * exBookSep28 + ncSep28));
  console.log('BV', JSON.stringify(Object.fromEntries(Object.entries(BV).map(([a, b]) => [a, r1(b)]))), 'ND', JSON.stringify(ND));
}

// ICICI Bank: own forward P/B histories (as traded and CORE bank) for the multiple derivation. As of 30-Sep-2026.
// Forward P/B = price ÷ standalone book at the next-but-one March (realised FY23-FY26 book; our FY27E/FY28E for dates
// from Apr-2025), on every weekly close (Screener price series, exact book from the model, not rounded).
// CORE bank (HDFCBANK.ctx.js note §5: the own median should be on the core bank so subsidiaries are not counted twice):
//   core price  = price − ICICI Pru Life and ICICI Lombard stakes at that day's market price (listed through the whole
//                 window) − the other subsidiaries (ICICI AMC, ICICI Securities, Home Finance, UK, Canada, PD, Venture,
//                 Pension) at their 30-Sep-2026 share of the bank's price, held constant (AMC listed only in Dec-2025 and
//                 ICICI Securities was delisted in Mar-2025, so they cannot be priced on every date: we assume their value
//                 moved with the bank's share price);
//   core book   = standalone book − equity investment in subsidiaries at cost (investor presentations), per share; at
//                 Mar-2023 ICICI Lombard was an associate (₹13.31 bn at cost, outside the subsidiary total) and is added back.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const rj = p => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const ASOF = '2026-09-30', FROM = '2021-04-01', FROM5 = '2021-09-30';
const C = rj('data/raw/ICICIBANK/research/company.json'), M = rj('data/models/ICICIBANK.json'), S = rj('data/raw/ICICIBANK/screener.json');
const closes = rj(`data/market/closes/${ASOF}.json`).closes;
const fin = M.fin, fi = l => fin.labels.indexOf(l);
const lab = fy => `FY${String(fy).slice(2)}${fy >= 2027 ? 'E' : ''}`;
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const med = a => { const s = a.filter(x => x != null && isFinite(x)).sort((x, y) => x - y), m = s.length / 2; return !s.length ? null : s.length % 2 ? s[Math.floor(m)] : (s[m - 1] + s[m]) / 2; };
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: med(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };

// Subsidiary inputs
const SUB = C.subsidiaries, ST = SUB.stakes;
const costCr = { 2023: (SUB.costHistoryBn.Mar23 + SUB.costHistoryBn.lombardAssocMar23) * 100, 2024: SUB.costHistoryBn.Mar24 * 100, 2025: SUB.costHistoryBn.Mar25 * 100, 2026: SUB.costHistoryBn.Mar26 * 100, 2027: SUB.costHistoryBn.Jun26 * 100, 2028: SUB.costHistoryBn.Jun26 * 100, 2029: SUB.costHistoryBn.Jun26 * 100 };
const sharesOf = fy => fin.sharesOut[fi(lab(fy))];
const bvOf = fy => fin.bvps[fi(lab(fy))];
const coreBvOf = fy => bvOf(fy) - costCr[fy] / sharesOf(fy);
const LIFE = { sym: 'ICICILIFE', shares: rj('data/models/ICICILIFE.json').forecast.F.shares, stake: ST.life / 100 };
const GI = { sym: 'ICICIGI', shares: rj('data/models/ICICIGI.json').forecast.F.shares, stake: d => (d < '2024-03-31' ? 0.4808 : ST.lombard / 100) };
const AMC = { sym: 'ICICIAMC', shares: rj('data/models/ICICIAMC.json').forecast.F.shares, stake: ST.amc / 100 };
const pxOf = sym => { const P = rj(`data/raw/${sym}/screener.json`).charts.price.Price.filter(([d, v]) => d <= ASOF && v > 0); return d => { let v = null; for (const [x, p] of P) { if (x <= d) v = p; else break; } return v; }; };
const lifePx = pxOf(LIFE.sym), giPx = pxOf(GI.sym);
const bankSharesAt = d => sharesOf(Math.min(Math.max(fyOf(d) - 1, 2021), 2026)); // shares at the last March before the date
const insurersPs = d => (LIFE.stake * LIFE.shares * lifePx(d) + GI.stake(d) * GI.shares * giPx(d)) / bankSharesAt(d);

// Street per-share values for the unlisted subsidiaries (median of PL 19-Jul-2026 Exhibit 17 and JM 19-Jul-2026 p.7)
const UNLISTED = [
  { key: 'isec', name: 'ICICI Securities (100%)', pl: 72, jm: 36 },
  { key: 'hfc', name: 'ICICI Home Finance (100%)', pl: 15, jm: 8 },
  { key: 'intl', name: 'ICICI Bank UK + Canada (100%)', pl: 9, jm: 10 },
  { key: 'pd', name: 'ICICI Securities Primary Dealership (100%)', pl: null, jm: 9 },
  { key: 'venture', name: 'ICICI Venture (100%)', pl: null, jm: 7 },
].map(u => ({ ...u, ps: med([u.pl, u.jm].filter(x => x != null)) }));
const price = closes.ICICIBANK, shNow = M.forecast.F.shares;
const pensionPs = SUB.costBn.pension * 100 / fin.sharesOut[fi('FY26')]; // at cost (bought Q1FY27 for ₹204 cr)
const amcMktPs = AMC.stake * AMC.shares * closes.ICICIAMC / shNow;
const othersMktPs = amcMktPs + UNLISTED.reduce((s, u) => s + u.ps, 0) + pensionPs;
const fOthers = othersMktPs / price;

const px = S.charts.price.Price.filter(([d, v]) => d >= '2016-04-01' && d <= ASOF && v > 0);
if (px.at(-1)[0] < ASOF) px.push([ASOF, price]); // the weekly series ends on 25-Sep: add the exact 30-Sep close
const fwdPb = px.map(([d, p]) => { const bv = bvOf(fyOf(d)); return bv > 0 ? [d, p / bv] : null; }).filter(Boolean);
const fwdCore = px.filter(([d]) => d >= '2021-04-01').map(([d, p]) => { const fy = fyOf(d); return [d, (p * (1 - fOthers) - insurersPs(d)) / coreBvOf(fy)]; });
const fwdCoreIns = px.filter(([d]) => d >= '2021-04-01').map(([d, p]) => [d, (p - insurersPs(d)) / coreBvOf(fyOf(d))]); // insurers only (sensitivity)
const PB21 = stat(fwdPb, FROM), CORE21 = stat(fwdCore, FROM), CORE5 = stat(fwdCore, FROM5), COREINS = stat(fwdCoreIns, FROM), CORE24 = stat(fwdCore, '2024-10-01');
const nowCore = fwdCore.at(-1), insNow = insurersPs(ASOF);

module.exports = { ASOF, FROM, FROM5, med, stat, LIFE, GI, AMC, UNLISTED, pensionPs, amcMktPs, othersMktPs, fOthers, insurersPs, insNow, coreBvOf, costCr,
  fwdPb, fwdCore, fwdCoreIns, PB21, CORE21, CORE5, COREINS, CORE24, nowCore, price, shNow };

if (require.main === module) {
  const f = x => JSON.stringify(Object.fromEntries(Object.entries(x).map(([k, v]) => [k, typeof v === 'number' ? Math.round(v * 1000) / 1000 : v])));
  console.log('as traded', f(PB21)); console.log('core', f(CORE21)); console.log('core 5y', f(CORE5)); console.log('core insurers-only', f(COREINS)); console.log('core since Oct-24', f(CORE24));
  console.log('now core', nowCore, 'insurers/sh', insNow.toFixed(1), 'others mkt/sh', othersMktPs.toFixed(1), 'f', fOthers.toFixed(4), 'amc/sh', amcMktPs.toFixed(1), UNLISTED.map(u => `${u.key} ${u.ps}`).join(', '), 'pension', pensionPs.toFixed(2));
}

// PB Fintech initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis). Consolidated.
//
// PEER SET: the internet-platform names ETERNAL.ctx.js / NYKAA.ctx.js use for their P/E rule (NAUKRI, INDIAMART), widened under the
//   thin-peer rule with the fee-based capital-market platforms (CDSL, CAMS, KFINTECH; BSE and MCX fail the >100x distortion test, as in the
//   21-Dec notes). ETERNAL, NYKAA, SWIGGY, PAYTM excluded (P/E distorted or no history). Insurers (HDFCLIFE, SBILIFE, STARHEALTH) are a
//   sensitivity row: they are PB's counterparties, not marketplaces. Platforms-only and capital-market-only are sensitivity rows.
// PRIMARY METHOD: P/E on Sep-28E EPS. Brokers split: DCF (MOSL; Bernstein until 30-Sep) vs P/E (Bernstein 25x FY30E from 30-Sep; HDFC
//   Securities' target implies 61x FY28E). A DCF cannot be derived by the house rule, the guide names P/E on FY28+ as a street method, and
//   the platform templates (ETERNAL, NAUKRI) use P/E, so P/E is primary and the DCF is a prominent cross-check (DELHIVERY precedent).
// TURNAROUND RULE: EPS −18.5 / −10.8 / +1.5 / +7.7 / +14.5 (FY22-26). FY24 is the first full year of profit, so the own window starts
//   1-Apr-2024 and pairs with the peers' move over the same window. FY24 EPS was near zero, so since-Apr-2025 is a sensitivity row.
// REGIME BREAK (1-Dec rule): IRDAI's 23-Sep-2026 draft cuts FY28E EPS; pre-draft prices over post-draft EPS inflate the own median. We
//   publish on the rule, show the post-draft as-of multiple as a sensitivity row and put both on the cover.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'POLICYBZR', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'POLICYBZR.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'POLICYBZR', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2024-04-01', ALT25 = '2025-04-01', L12 = '2025-10-01', PRE = '2026-09-18';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const SA = SG.annual, SQ = SG.quarterly, sa = fy => SA.find(r => r.fy === fy), sq = q => SQ.find(r => r.q === q);
const b = A.labels.length - 1; // FY26
const price = M.price.last, SHARES = 46.27, shares = F.shares, mcap = price * SHARES;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26, BS = C.balanceMar26, G = C.guidance, RG = C.regulation;

// 1) Business-line build reproduces model revenue
const BL = AJ.build, LINES = ['core', 'pbp', 'uaeCorp', 'other'];
const build = (() => { const v = { ...BL.base }; return F.years.map((y, i) => { LINES.forEach(k => { v[k] *= 1 + BL.growth[k][i] / 100; }); return { y, ...Object.fromEntries(LINES.map(k => [k, v[k]])), rev: LINES.reduce((s, k) => s + v[k], 0) }; }); })();
build.forEach((x, i) => { if (Math.abs(x.rev / F.sales[i] - 1) > 0.003) throw new Error(`POLICYBZR build ${x.y}: ${n0(x.rev)} vs model ${n0(F.sales[i])}`); });

// 2) Own one-year-forward P/E on every weekly close plus the as-of close
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const weekly = M.price.series.filter(([d]) => d <= ASOF);
if (weekly.at(-1)[0] < ASOF) weekly.push([ASOF, price]);
const epsBy = {};
A.labels.forEach((l, i) => { epsBy[2000 + +l.slice(2)] = A.eps[i]; });
F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const fwdPe = weekly.filter(([d]) => d >= FROM).map(([d, p]) => [d, Math.round(p / epsBy[fyOf(d)] * 10) / 10]).filter(x => x[1] > 0);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const PES = stat(fwdPe, FROM), PE25 = stat(fwdPe, ALT25), PE12 = stat(fwdPe, L12), PEpre = stat(fwdPe, FROM, PRE);
const byFY = fy => stat(fwdPe, `${fy - 2}-04-01`, `${fy - 1}-03-31`);
const trough = fy => { const prev = [epsBy[fy - 1], epsBy[fy - 2], epsBy[fy - 3]].filter(v => v != null); return !(epsBy[fy] > 0) || epsBy[fy] < 0.5 * Math.max(...prev); };
const epsTrough = [2027, 2028, 2029].filter(trough);
const epsSep = sep(F.eps), peNow = price / F.eps[1], peSepNow = price / epsSep, peFy27Now = price / F.eps[0];
const px = S.charts.price.Price.filter(([d]) => d <= ASOF);
const prePx = px.filter(([d]) => d <= PRE).at(-1)[1];

// 3) Sector move: peers' trailing P/E at the 30-Sep close vs their own medians over the same window
const SET = D.peers.set, USED = D.peers.used, EXCL = Object.keys(D.peers.excluded).filter(s => SET.includes(s));
const PLAT = D.peers.platforms, CAPM = D.peers.capmkt, INS = D.peers.insurers;
const ALLS = ['POLICYBZR', ...new Set([...SET, ...INS])].filter(s => fs.existsSync(path.join(ROOT, 'data', 'raw', s, 'screener.json')));
const PEERS = peersAsOf(ALLS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const raw = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts;
const series = sym => raw(sym)?.pe?.['Price to Earning'] || [];
const medFrom = (sym, from) => { const v = series(sym).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const maxFrom = (sym, from) => Math.max(...series(sym).filter(([d]) => d >= from && d <= ASOF).map(x => x[1]));
const cur = s => P[s]?.pe;
const mvFrom = from => Object.fromEntries(ALLS.map(s => { const m = medFrom(s, from); return [s, cur(s) && m ? (cur(s) / m - 1) * 100 : null]; }));
const peW = mvFrom(FROM), pe25 = mvFrom(ALT25), pe12 = mvFrom(L12);
const medPeW = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FROM)]));
const secPe = qmed(USED.map(s => peW[s])), kPe = 1 + secPe / 100;
const subsets = { pe25: qmed(USED.map(s => pe25[s])), pe12: qmed(USED.map(s => pe12[s])), plat: qmed(PLAT.map(s => peW[s])), capm: qmed(CAPM.map(s => peW[s])),
  ins: qmed(INS.filter(s => P[s]).map(s => peW[s])), exNaukri: qmed(USED.filter(s => s !== 'NAUKRI').map(s => peW[s])) };
const ownPeW = peW.POLICYBZR;
const shortName = s => ({ POLICYBZR: 'PB Fintech', NAUKRI: 'Info Edge', INDIAMART: 'IndiaMART', CDSL: 'CDSL', CAMS: 'CAMS', KFINTECH: 'KFin Technologies', ETERNAL: 'Eternal', NYKAA: 'Nykaa', SWIGGY: 'Swiggy', PAYTM: 'Paytm', BSE: 'BSE', MCX: 'MCX', HDFCLIFE: 'HDFC Life', SBILIFE: 'SBI Life', STARHEALTH: 'Star Health' }[s] || s);
const cagr = sym => { const T = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables['profit-loss'];
  const v = p => { const i = T.periods.indexOf(p); return i >= 0 ? (T.rows.Sales || T.rows.Revenue)?.[i] : null; }; const a = v('Mar 2023'), z = v('Mar 2026'); return a && z ? (Math.pow(z / a, 1 / 3) - 1) * 100 : null; };
const CAGR = Object.fromEntries(ALLS.map(s => [s, cagr(s)]));

// 4) Multiples (nearest half-turn): base = own median since Apr-2024 x same-window move; bull = no move; bear = 25th percentile x move
const peMULT = { base: half(PES.med * kPe), bull: half(PES.med), bear: half(PES.p25 * kPe) };
const tpPe = m => Math.round(m * epsSep / 5) * 5;
const ALT = { pe25: half(PE25.med * (1 + subsets.pe25 / 100)), pe12: half(PE12.med * (1 + subsets.pe12 / 100)), plat: half(PES.med * (1 + subsets.plat / 100)),
  capm: half(PES.med * (1 + subsets.capm / 100)), ins: half(PES.med * (1 + subsets.ins / 100)), exNaukri: half(PES.med * (1 + subsets.exNaukri / 100)),
  peOwn: half(PES.med * (1 + ownPeW / 100)), postDraft: half(peSepNow) };

// 5) DCF at a different long-run margin: the engine fades the margin linearly from FY29E to fadeMarginTo; re-run its rows with another end
//    margin (same sales, capex, working capital; 25% tax on the extra EBITDA) and solve for the margin the share price implies.
const dcfAtMargin = mT => { const d = AS.dcf, ke = V.ke / 100, rows = V.rows, m0 = rows[1].margin, nF = rows.length - 2, t = 0.25; let pv = 0, last = 0;
  rows.forEach((r, k) => { const m = k < 2 ? r.margin : m0 + (mT - m0) * (k - 1) / nF; last = r.fcff + (r.sales * m / 100 - r.ebitda) * (1 - t); pv += last * r.disc; });
  const tv = last * (1 + d.terminalGrowth / 100) / (ke - d.terminalGrowth / 100), pvTv = tv / Math.pow(1 + ke, rows.length);
  return (pv + pvTv + V.netCash) / shares * Math.pow(1 + ke, (d.rollForwardMonths ?? 6) / 12); };
const dcfCheck = dcfAtMargin(AS.dcf.fadeMarginTo);
if (Math.abs(dcfCheck / mv0() - 1) > 0.01) throw new Error(`POLICYBZR DCF replica ${dcfCheck} vs engine ${mv0()}`);
function mv0() { return V.blend.methods.find(m => m.key === 'dcf').value; }
const impliedMargin = (() => { let lo = 5, hi = 60; for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; if (dcfAtMargin(mid) < price) lo = mid; else hi = mid; } return (lo + hi) / 2; })();
const marginForTp = (() => { let lo = 5, hi = 80; for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; if (dcfAtMargin(mid) < V.tp) lo = mid; else hi = mid; } return (lo + hi) / 2; })();
const dcf25 = dcfAtMargin(25);

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const ST = D.street.brokers, current = ST.filter(s => s.tp), medTp = medOf(current.map(s => s.tp)), post = ST.filter(s => s.postDraft), medPost = medOf(post.map(s => s.tp));
const medPostAlt = medOf(post.map(s => s.broker === 'Macquarie' ? 1150 : s.tp));
const sb = n => ST.find(s => s.broker.startsWith(n)), mo = sb('Motilal'), hs = sb('HSBC'), be = sb('Bernstein'), mq = sb('Macquarie'), hd = sb('HDFC'), je = sb('Jefferies');
const pxYr = px.filter(([d]) => d >= '2025-09-30').map(x => x[1]);
const hi52 = Math.max(...pxYr, price), lo52 = Math.min(...pxYr, price);
const ipo = 980, fromIpo = (price / ipo - 1) * 100, fromPre = (price / prePx - 1) * 100;

module.exports = { ROOT, RD, C, D, SG, AJ, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, ALT25, L12, PRE, n0, n1, n2, pc, pc1, half, medOf, qmed, SA, SQ, sa, sq, b, price, SHARES, shares, mcap, sep,
  Q1, FY26, BS, G, RG, BL, LINES, build, fyOf, epsBy, fwdPe, PES, PE25, PE12, PEpre, byFY, epsTrough, epsSep, peNow, peSepNow, peFy27Now, prePx,
  SET, USED, EXCL, PLAT, CAPM, INS, PEERS, P, peW, pe25, pe12, medPeW, maxFrom, secPe, kPe, subsets, ownPeW, shortName, CAGR, peMULT, tpPe, ALT,
  BM, mv, dcfAtMargin, impliedMargin, marginForTp, dcf25, rating, buyBelow, sellAbove, ST, current, medTp, post, medPost, medPostAlt, mo, hs, be, mq, hd, je, hi52, lo52, ipo, fromIpo, fromPre };

if (require.main === module) {
  console.log('build', build.map(r => `${r.y} ${n0(r.rev)}`).join(' | '), 'model', F.sales.map(n0).join('/'), 'eps', JSON.stringify(epsBy));
  console.log('PES', PES, 'PE25', PE25.med, 'PE12', PE12.med, 'PEpre', PEpre.med, 'byFY', [2026, 2027, 2028].map(y => `FY${y - 2000}:${byFY(y).med}`).join(' '), 'now', n1(peNow), n1(peSepNow), n1(peFy27Now), 'troughs', epsTrough, 'prePx', prePx);
  console.log('peW', JSON.stringify(Object.fromEntries(Object.entries(peW).map(([s, v]) => [s, v && +v.toFixed(1)]))), 'cur', JSON.stringify(Object.fromEntries(ALLS.map(s => [s, cur(s)]))), 'med', JSON.stringify(Object.fromEntries(Object.entries(medPeW).map(([s, v]) => [s, v && +v.toFixed(1)]))));
  console.log('secPe', secPe.toFixed(2), 'subsets', JSON.stringify(Object.fromEntries(Object.entries(subsets).map(([a, v]) => [a, v && +v.toFixed(1)]))));
  console.log('peMULT', peMULT, 'tp', Object.fromEntries(Object.entries(peMULT).map(([k, m]) => [k, tpPe(m)])), 'ALT', ALT, 'tpALT', Object.fromEntries(Object.entries(ALT).map(([k, m]) => [k, tpPe(m)])), 'epsSep', n2(epsSep), 'modelTp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, medPost, medPostAlt, 'methods', BM.map(m => [m.key, Math.round(m.value)]), 'implied', impliedMargin.toFixed(1), marginForTp.toFixed(1), Math.round(dcf25), 'scen', SC.bull.tp, SC.bear.tp, 'hi/lo', hi52, lo52);
}

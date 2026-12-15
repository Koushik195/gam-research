// NTPC Green Energy initiation, context part 2: own forward EV/EBITDA, peer moves, multiples, sensitivities, street.
// Loaded by NTPCGREEN.ctx.js (which documents the method); not used on its own.
const fs = require('fs');
const path = require('path');
const X = require('./NTPCGREEN.ctx');
const { ROOT, S, M, F, A, D, V, AS, ASOF, FROM, medOf, pct, half, sep, price, shares, mcap, bsBy, q26, NCI, peersAsOf, forwardMedian, buyAt, sellAt, ratingFor } = X;

// 3) Own one-year-forward EV/EBITDA (weekly closes from 1-Jan-2025)
// Base on earnings before material one-offs (AR FY26): FY26 EBITDA + ₹29.66 cr tariff cut for FY25-and-earlier periods;
// FY26 owners' profit less IPO-money interest (₹89.25 cr) and liquidated damages (₹31.04 cr), plus that tariff cut, after 25% tax.
const pat26adj = 523 - (89.25 + 31.04 - 29.66) * 0.75, EPSADJ = { eb26: 2461 + 29.66, pat26: pat26adj, eps26: pat26adj / shares };
const ebRep = {};
A.labels.forEach((l, i) => { if (/^FY\d\d$/.test(l)) ebRep[2000 + +l.slice(2)] = A.ebitda[i]; });
F.years.forEach((y, i) => { ebRep[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const ebBy = { ...ebRep, 2026: EPSADJ.eb26 };
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const bsAt = d => bsBy[Math.max(2025, d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1)]; // Jan-May 2025: Mar-25 (first post-IPO)
const best3 = fy => Math.max(...[1, 2, 3].map(k => ebBy[fy - k] ?? -Infinity));
const troughEb = fy => !(ebBy[fy] > 0) || ebBy[fy] < 0.5 * best3(fy);
const priceW = S.charts.price.Price.filter(([d]) => d >= FROM && d <= ASOF);
const evOf = (d, p, q = bsAt(d)) => p * shares + q.debt + q.nci + q.cc - q.cash - q.inv;
const rowsFrom = (from, ev = evOf) => priceW.filter(([d]) => d >= from).map(([d, p]) => { const fy = fyOf(d), e = ev(d, p); return { d, fy, p, ev: e, m: e / ebBy[fy], t: troughEb(fy) }; });
const stats = rows => { const v = rows.filter(r => !r.t).map(r => r.m); return { med: pct(v, 0.5), p25: pct(v, 0.25), p75: pct(v, 0.75), n: v.length, min: Math.min(...v), max: Math.max(...v) }; };
const evRows = rowsFrom(FROM), OWN = stats(evRows), evNow = evRows[evRows.length - 1];
if (evRows.some(r => r.t)) throw new Error('NTPCGREEN: trough year inside the window: re-check the rule');
const W = { a25: '2025-04-01', ltm: '2025-10-01', f28: '2026-06-01' };
const OWNW = Object.fromEntries(Object.entries(W).map(([k, f]) => [k, stats(rowsFrom(f))]));
// Alternatives: Jan-May 2025 on the Mar-24 balance sheet plus the FY25 equity raised (₹11,780 cr less ₹53.5 cr IPO costs, as cash; no capital creditors); EV without capital creditors
const M24 = { debt: bs24('Borrowings'), nci: 0, cc: 0, cash: bs24cash() + 11726.5, inv: 0 };
function bs24(k) { const b = S.tables['balance-sheet']; return b.rows[k][b.periods.indexOf('Mar 2024')]; }
function bs24cash() { return S.schedules['balance-sheet']['Other Assets']['Cash Equivalents']['Mar 2024'] || 0; }
const EVALT = { m24: stats(rowsFrom(FROM, (d, p) => evOf(d, p, d < '2025-05-30' ? M24 : bsAt(d)))), noCc: stats(rowsFrom(FROM, (d, p) => { const q = bsAt(d); return evOf(d, p, { ...q, cc: 0 }); })),
  rep: stats(priceW.map(([d, p]) => ({ m: evOf(d, p) / ebRep[fyOf(d)], t: false }))) };
EPSADJ.same = Math.abs(EVALT.rep.med - OWN.med) < 1e-9;
const evByFy = Object.fromEntries([...new Set(evRows.map(r => r.fy))].map(fy => [`FY${String(fy).slice(2)}`, { med: medOf(evRows.filter(r => r.fy === fy).map(r => r.m)), eb: ebBy[fy], n: evRows.filter(r => r.fy === fy).length }]));
const evCoreNow = mcap + q26.debt + q26.nci + q26.cc - q26.cash - q26.inv;
const fwdEv27 = evCoreNow / F.ebitda[0], fwdEvNow = evCoreNow / F.ebitda[1], fwdEvSep = evCoreNow / sep(F.ebitda);

// 4) Peer moves: the ten Power names over the same window (base) and other windows; renewables pair; five-year
const SET = D.peers.set, REN = D.peers.renewables;
const PEERS = peersAsOf(SET, ASOF), P = Object.fromEntries([...PEERS, ...peersAsOf([...REN, 'NTPCGREEN'], ASOF)].map(p => [p.symbol, p]));
const ser = (sym, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
const medFrom = (sym, ch, k, from) => medOf(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const moveOf = (metric, from, set = SET) => Object.fromEntries(set.map(s => { const cur = metric === 'ev' ? P[s]?.evEbitda : P[s]?.pe, md = metric === 'ev' ? medFrom(s, 'evEbitda', 'EV Multiple', from) : medFrom(s, 'pe', 'Price to Earning', from); return [s, cur && md ? { cur, md: +md.toFixed(1), mv: +((cur / +md.toFixed(1) - 1) * 100).toFixed(1) } : null]; })); // rounded as sector-factor.js
const mvMed = o => medOf(Object.values(o).filter(Boolean).map(x => x.mv));
const EVMV = moveOf('ev', FROM), PEMV = moveOf('pe', FROM);
const sectorMv = mvMed(EVMV), peMv = mvMed(PEMV), k = 1 + sectorMv / 100;
if (Math.abs(sectorMv + 8.05) > 0.01 || Math.abs(peMv + 12.7) > 0.01) throw new Error(`NTPCGREEN: same-window factors ${sectorMv} / ${peMv} differ from sector-factor.js (−8.05% / −12.70%)`);
const EV5 = moveOf('ev', '2021-09-30'), PE5 = moveOf('pe', '2021-09-30');
const RENMV = { ev: moveOf('ev', FROM, REN), pe: moveOf('pe', FROM, REN), self: moveOf('ev', FROM, ['NTPCGREEN']).NTPCGREEN, selfPe: moveOf('pe', FROM, ['NTPCGREEN']).NTPCGREEN };
const SENSMV = { ev5: mvMed(EV5), pe5: mvMed(PE5), ren: mvMed(RENMV.ev), renPe: mvMed(RENMV.pe), ...Object.fromEntries(Object.entries(W).map(([kk, f]) => [kk, mvMed(moveOf('ev', f))])) };
if (Math.abs(SENSMV.ev5 + 0.75) > 0.01 || Math.abs(SENSMV.pe5 + 5.9) > 0.01) throw new Error(`NTPCGREEN: five-year factors ${SENSMV.ev5} / ${SENSMV.pe5} differ from PLAYBOOK (−0.75% / −5.90%)`);
const shortName = s => ({ NTPC: 'NTPC', POWERGRID: 'Power Grid', TATAPOWER: 'Tata Power', JSWENERGY: 'JSW Energy', NHPC: 'NHPC', TORNTPOWER: 'Torrent Power', NLCINDIA: 'NLC India', SJVN: 'SJVN', CESC: 'CESC', NAVA: 'Nava', NTPCGREEN: 'NTPC Green', ADANIGREEN: 'Adani Green', ACMESOLAR: 'ACME Solar' }[s] || s);

// 5) Multiples (nearest half-turn); P/E cross-check on the own forward P/E since Jan-2025 × same-window P/E move
const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
// Reported basis = the house forwardMedian (every fifth weekly close); base = same points on EPS before one-offs (FY26 only)
const FM = forwardMedian('NTPCGREEN', M, { from: FROM }), peRepSer = FM.series.map(x => x[1]);
if (FM.troughYears.length) throw new Error(`NTPCGREEN: P/E trough years ${FM.troughYears}`);
const epsBy = { 2026: EPSADJ.eps26 }; F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const peRows = S.charts.price.Price.filter(([d]) => d <= ASOF).filter((_, i) => i % 5 === 0).filter(([d]) => d >= FROM).map(([d, p]) => ({ d, m: Math.round(p / epsBy[fyOf(d)] * 10) / 10 }));
if (peRows.length !== peRepSer.length) throw new Error('NTPCGREEN: P/E sample differs from forwardMedian');
const peSer = peRows.map(r => r.m);
const PEOWN = { med: pct(peSer, 0.5), p25: pct(peSer, 0.25), p75: pct(peSer, 0.75), n: peSer.length };
const PEREP = { med: FM.median, p25: pct(peRepSer, 0.25), p75: pct(peRepSer, 0.75), n: peRepSer.length };
const oiSum = AS.oiBuild.rows.reduce((s, r) => s.map((x, i) => x + r[1][i]), [0, 0, 0]);
if (oiSum.some((x, i) => Math.abs(x - AS.otherIncome[i]) > 0.01)) throw new Error(`NTPCGREEN: oiBuild ${oiSum} ≠ otherIncome ${AS.otherIncome}`);
const PEMULT = { base: half(PEOWN.med * (1 + peMv / 100)), bull: half(PEOWN.p75 * (1 + peMv / 100)), bear: half(PEOWN.p25 * (1 + peMv / 100)) };
const peV = SET.map(s => P[s]?.pe).filter(x => x > 0);

// Valuation outputs, sensitivities, street
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const ebSep = sep(F.ebitda), ndSep = -(SP.find(p => /net debt/i.test(p.name))?.value || 0);
const tpAt = (x, eb = ebSep) => (x * eb - ndSep - NCI) / shares;
const SENS = [
 ['Base: own median since Jan-2025 × ten Power names\' same-window move', OWN.med, sectorMv],
 ['Own median since Jan-2025 × five-year outside-the-set factor', OWN.med, SENSMV.ev5],
 ['Renewables pair: own median since Jan-2025 × Adani Green / ACME Solar move', OWN.med, SENSMV.ren],
 ['IPO-premium quarter skipped: own median since Apr-2025 × same-window move', OWNW.a25.med, SENSMV.a25],
 ['Last 12 months: own median since Oct-2025 × same-window move', OWNW.ltm.med, SENSMV.ltm],
 ['FY28 forward only: own median since Jun-2026 × same-window move', OWNW.f28.med, SENSMV.f28],
 ['Own median since Jan-2025, no peer move', OWN.med, 0],
 ['Reported FY26 EBITDA (incl. the ₹29.7 cr earlier-year tariff cut) × same-window move', EVALT.rep.med, sectorMv],
].map(([label, med, mvp]) => ({ label, med, mvp, mult: half(med * (1 + mvp / 100)), tp: tpAt(half(med * (1 + mvp / 100))) }));
const STREETX = [14.5, 16].map(x => ({ x, tp: tpAt(x) }));
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp)), fwdPe = price / F.eps[1];
const pxOn = d => (S.charts.price.Price.find(([x]) => x >= d) || [])[1];

module.exports = { EPSADJ, ebRep, ebBy, fyOf, evRows, OWN, W, OWNW, EVALT, evByFy, evNow, evCoreNow, fwdEv27, fwdEvNow, fwdEvSep,
  SET, REN, PEERS, P, EVMV, PEMV, sectorMv, peMv, k, EV5, PE5, RENMV, SENSMV, shortName, MULT, FM, PEOWN, PEREP, peRows, PEMULT, peV,
  BM, mv, SP, ebSep, ndSep, tpAt, SENS, STREETX, rating, buyBelow, sellAbove, ST, medTp, fwdPe, pxOn };

// Castrol India initiation: shared context for the Part B files (research.js, part2-6) and CASTROLIND.mult.js. Loads the research
// JSONs and the built model and computes, once: the volume x realisation build (checked against model revenue), the other-income
// build (blended yield on opening net treasury + recurring items, checked against the engine), the one-year-forward P/E history
// since Apr-2021 (house forwardMedian on reported EPS = base; EPS before the CY25 Labour Codes charge as a sensitivity: 1.7% of
// PBT, below the materiality line), the trough check and the 12-month window. Part 2 (CASTROLIND.ctx2.js) adds the sector factor
// (thin-peer rule, PLAYBOOK §7c: lubricant pair widened to GAM's oil & gas set, loss-distorted refiners out), own EV/EBITDA
// history, derived multiples, sensitivities, the open-offer arithmetic, checks, rating and street. December year-end (§7d):
// CY26E = Jan-Dec 2026; one-year-forward EPS = next full calendar year. As of 30-Sep-2026: the Sep-2026 quarter is never read.
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CASTROLIND', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CASTROLIND.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'CASTROLIND', 'screener.json'), 'utf8')); // raw: always cut at ASOF below
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const pc2 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const cagr = (a, b, y) => (Math.pow(b / a, 1 / y) - 1) * 100;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pctl = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; }; // house percentiles (forwardMedian)
const statOf = arr => ({ med: pctl(arr, 0.5), p25: pctl(arr, 0.25), p75: pctl(arr, 0.75), min: Math.min(...arr), max: Math.max(...arr), n: arr.length });
const SRC = 'Castrol India annual report CY25, call transcripts and investor decks; Screener.in; GAM Research';
const b = A.labels.length - 1;
const SA = SG.annual, SQ = SG.quarterly, CY25 = C.cy25, CY24 = C.cy24, H1 = C.h1cy26, TR = C.treasury, OO = C.ownershipChange.openOffer, OM = D.openOfferMath;
const YRS = F.years, sep = a => a[1] * 0.25 + a[2] * 0.75; // Sep-28E = ¼ CY27E + ¾ CY28E
const price = M.price.last, SHARES = OO.equityShares / 1e7, mcap = price * SHARES;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const fwdYear = d => +d.slice(0, 4) + 1; // December year-end: next full calendar year
const releasedBy = (qEnd, asOf) => { const dt = new Date(qEnd); dt.setUTCDate(dt.getUTCDate() + 45); return dt.toISOString().slice(0, 10) <= asOf; };
if (Math.abs(F.shares / SHARES - 1) > 0.001) throw new Error(`CASTROLIND engine shares ${F.shares} vs ${SHARES} cr in issue`);
if (A.labels[b] !== 'CY25') throw new Error(`CASTROLIND base year ${A.labels[b]} is not CY25`);

// 1) Volume x realisation build (assumptions.volumeBuild) = model revenue
const VB = AS.volumeBuild;
let vol = VB.base, rpl = A.sales[b] * 10 / VB.base; // ₹ crore x 10 / million litres = ₹ per litre
const volF = [], rplF = [];
YRS.forEach((y, i) => { vol *= 1 + VB.volume[i] / 100; rpl *= 1 + VB.realisation[i] / 100; volF.push(vol); rplF.push(rpl);
  if (Math.abs(vol * rpl / 10 / F.sales[i] - 1) > 0.003) throw new Error(`CASTROLIND build ${y}: ${n0(vol * rpl / 10)} != model ${n0(F.sales[i])}`); });
const gmpl = SA.map(a => a.gmPerLitre), ebpl = YRS.map((_, i) => F.ebitda[i] * 10 / volF[i]);
const h2Rev = F.sales[0] - H1.h1.revenue, h2Ebitda = F.ebitda[0] - H1.h1.ebitda, h2Pat = F.pat[0] - H1.h1.pat;
const h2cy25Rev = SQ[2].revenue + SQ[3].revenue, h2cy25Pat = SQ[2].pat + SQ[3].pat;

// 2) Other income: blended yield x opening net treasury + recurring non-treasury items
const engNet25 = (A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base - A.borrowings[b];
const earning25 = TR.cashDec25 + TR.bankDec25 - TR.earmarked;
if (Math.abs(engNet25 - (earning25 + TR.kiMobility - TR.leasesDec25)) > 3) throw new Error(`CASTROLIND opening net treasury ${n1(engNet25)} != company build`);
const openNet = YRS.map((_, i) => (i ? F.treasury[i - 1] : engNet25));
const oiTreas = YRS.map((_, i) => AS.treasuryYield[i] / 100 * openNet[i]), RECUR = AS.otherIncome;
YRS.forEach((y, i) => { if (Math.abs(oiTreas[i] + RECUR[i] - F.otherIncome[i]) > 1) throw new Error(`CASTROLIND other-income build ${y}`); });
const earnYield = YRS.map((_, i) => oiTreas[i] / (openNet[i] - TR.kiMobility + TR.leasesDec25) * 100); // implied yield on earning cash
const yld25 = TR.treasuryIncomeCY25 / ((1399 - 16.10 + earning25) / 2) * 100;

// 3) One-year-forward P/E since Apr-2021: house forwardMedian (reported EPS) = base; before the CY25 charge = sensitivity
const FM = forwardMedian('CASTROLIND', M), HR = statOf(FM.series.map(x => x[1]));
const pl = S.tables['profit-loss'], EXC = CY25.exceptional, exAfterTax = -EXC * (1 - 0.2517);
const epsRep = {}, epsEx = {};
pl.periods.forEach((p, i) => { if (/^Dec \d{4}$/.test(p)) { const y = +p.slice(-4), e = pl.rows['EPS in Rs'][i]; epsRep[y] = e; epsEx[y] = e + (y === 2025 ? exAfterTax / SHARES : 0); } });
YRS.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; epsEx[2000 + +y.slice(2, 4)] = F.eps[i]; });
const PX = S.charts.price.Price.filter(([d]) => d <= ASOF); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, price]);
const fwdOn = (by, pts, from = '2021-04-01') => pts.filter(([d]) => d >= from).map(([d, p]) => [d, Math.round(p / by[fwdYear(d)] * 10) / 10]);
const every5 = S.charts.price.Price.filter(([d]) => d <= ASOF).filter((_, i) => i % 5 === 0);
const sRep5 = fwdOn(epsRep, every5), sEx5 = fwdOn(epsEx, every5), sAllWk = fwdOn(epsRep, PX), s12 = fwdOn(epsRep, PX, '2025-10-01');
const HX = statOf(sEx5.map(x => x[1])), HW = statOf(sAllWk.map(x => x[1])), H12 = statOf(s12.map(x => x[1]));
if (Math.abs(HR.med - statOf(sRep5.map(x => x[1])).med) > 0.05) throw new Error('CASTROLIND house forwardMedian does not reproduce');
const byYr = {}; sRep5.forEach(([d, x]) => (byYr[d.slice(0, 4)] ||= []).push(x));
const FWDYR = Object.keys(byYr).sort().map(y => ({ y, med: pctl(byYr[y], 0.5), min: Math.min(...byYr[y]), max: Math.max(...byYr[y]), n: byYr[y].length, eps: epsRep[+y + 1] }));
const fwdPe = forwardSeries('CASTROLIND', M, 'eps').filter(x => x[0] >= '2016-01-01');
const peCY26 = price / F.eps[0], peCY27 = price / F.eps[1], peSep28 = price / sep(F.eps);
const ttmEps = SQ.slice(-4).reduce((s, q) => s + q.eps, 0), peTtm = price / ttmEps, fwdNowVsMed = (peCY27 / HR.med - 1) * 100;
const troughCheck = [2022, 2023, 2024, 2025, 2026, 2027, 2028].map(y => { const pk = Math.max(epsRep[y - 1], epsRep[y - 2], epsRep[y - 3]); return { y: `CY${String(y).slice(2)}${y > 2025 ? 'E' : ''}`, eps: epsRep[y], peak3: pk, ratio: epsRep[y] / pk }; });
const troughYears = troughCheck.filter(t => !(t.eps > 0) || t.ratio < 0.5).map(t => t.y);
if (troughYears.length || FM.troughYears.length) throw new Error(`CASTROLIND trough years found: ${troughYears} / ${FM.troughYears}; revisit the derivation`);

module.exports = { fs, path, ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, pc2, half, cagr, shortDate, medOf, pctl, statOf, SRC, b, SA, SQ, CY25, CY24, H1, TR, OO, OM, YRS, sep, price, SHARES, mcap, BM, mv, fwdYear, releasedBy,
  VB, volF, rplF, gmpl, ebpl, h2Rev, h2Ebitda, h2Pat, h2cy25Rev, h2cy25Pat, engNet25, earning25, openNet, oiTreas, RECUR, earnYield, yld25,
  FM, HR, epsRep, epsEx, exAfterTax, PX, sRep5, sEx5, sAllWk, s12, HX, HW, H12, FWDYR, fwdPe, peCY26, peCY27, peSep28, ttmEps, peTtm, fwdNowVsMed, troughCheck, troughYears };
Object.assign(module.exports, require('./CASTROLIND.ctx2')(module.exports, { peersAsOf, buyAt, sellAt, ratingFor, ruleText }));

// Oil India initiation: shared context for the Part B files. Loads the research JSONs and the built model, runs the price x
// volume build and the NRL build, builds Oil India's standalone "core" profit (before dividends from its holdings and before
// one-offs), derives the core P/E from Oil India's own history (market value less: Indian Oil at market less 20%, NRL at the
// listed refiners' five-year median P/B on its book less 20%, Mozambique at 77% of cost, other unlisted holdings at cost;
// PLAYBOOK §4/§7c, ONGC.ctx.js method), the oil-and-gas sector move, the SOTP per case and the P/E cross-check.
// As of 30-Sep-2026 (Q1FY27 basis). Usage (check): node tools/authoring/OIL.ctx.js
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'OIL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AS = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'OIL.json'), 'utf8'));
const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const S = scr('OIL');
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const r05 = x => Math.round(x * 20) / 20; // P/B: nearest 0.05x
const med = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, SQ = SG.quarterly, ann = fy => SA.find(a => a.fy === fy);
const price = M.price.last, sh = C.shares.count, mcap = price * sh, ps = v => v / sh;
const CLOSE = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const T = 0.2517; // statutory tax; dividends are deductible under s.80M
const CASES = ['base', 'bull', 'bear'];

// 1) Price x volume build (assumptions.json 'build'), the source of the segment growth and margin
const B = AS.build, b0 = B.base;
const build = AS.years.map((y, i) => {
  const crude = b0.crudeRev * (B.crudeSoldMmt[i] / b0.crudeSoldMmt) * (B.realUsd[i] / b0.realUsd) * (B.inrUsd[i] / b0.inrUsd);
  const gas = b0.gasRev * (B.gasSoldBcm[i] / b0.gasSoldBcm) * (B.gasUsd[i] / b0.gasUsd) * (B.inrUsd[i] / b0.inrUsd);
  const royalty = (crude + gas) * B.royaltyPct[i] / 100, gst = royalty * B.gstOnRoyaltyPct[i] / 100;
  const rev = crude + gas + B.otherOpRev[i] - gst;
  const cess = crude * B.cessPct[i] / 100, levies = cess + royalty + B.otherLevies[i];
  const ebitda = rev - levies - B.opex[i] - B.explorationWo[i] - B.otherCosts[i];
  return { y, crude, gas, oth: B.otherOpRev[i], gst, rev, cess, royalty, levies, opex: B.opex[i], expl: B.explorationWo[i], other: B.otherCosts[i], ebitda, margin: ebitda / rev * 100 };
});
const buildGrowth = build.map((r, i) => (r.rev / (i ? build[i - 1].rev : b0.rev) - 1) * 100);

// 2) NRL build (our estimates; assumptions.json 'nrl'): EBITDA = throughput x (GRM - opex) + excise benefit on the old 3 MMTPA
const NB = AS.nrl, NSTAKE = C.stakes.nrl.pct / 100;
const nrl = AS.years.map((y, i) => {
  const bbl = NB.throughputMmt[i] * NB.bblPerT, usd = bbl * (NB.grmUsd[i] - NB.opexUsd[i]) + NB.baseMmt * NB.bblPerT * NB.exciseBenefitUsd[i];
  const ebitda = usd * B.inrUsd[i] / 10, pbt = ebitda - NB.belowEbitda[i], pat = pbt * (1 - NB.tax / 100);
  return { y, bbl, ebitda, pbt, pat };
});
let bk = NB.bookMar26; nrl.forEach(r => { bk += r.pat * (1 - NB.payout / 100); r.book = bk; });
const NRLBOOK = { ...Object.fromEntries(Object.entries(C.stakes.nrl.netWorthCr)), FY27: nrl[0].book, FY28: nrl[1].book, FY29: nrl[2].book };
const nrlBookSep27 = (nrl[0].book + nrl[1].book) / 2; // book at the 12-month target date (Sep-2027)

// 3) Core profit (before dividends from the holdings; normalised tax) per case, from the segment path with scenario deltas
const seg = AS.segments[0], DIV = AS.dividendIncome;
const corePath = c => { const d = AS.scenarios[c]?.segments?.ep || {}; let r = seg.base; return AS.years.map((y, i) => { r *= 1 + (seg.growth[i] + (d.growthDelta || 0)) / 100; const e = r * (seg.marginPct[i] + (d.marginDelta || 0)) / 100; const pbt = e - F.dep[i] + AS.otherIncome[i] - AS.interest[i]; return { y, rev: r, ebitda: e, pbt, core: (pbt - DIV[i]) * (1 - T), pat: pbt - (pbt - DIV[i]) * T }; }); };
const CP = Object.fromEntries(CASES.map(c => [c, corePath(c)]));
const coreSep = c => sep(CP[c].map(r => r.core)), coreSepEps = c => coreSep(c) / sh;

// 4) Historic core profit: (PBT before exceptional items - dividends) x (1 - 25.17%); 'rep' = reported PAT - dividends
const PH = C.pbtHistory, EXC = PH.exceptionalChargeCr, DIVH = C.otherIncomeFy26.dividendHistoryCr;
const HFY = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const PATH = Object.fromEntries(HFY.map(fy => [fy, A.pat[A.labels.indexOf(fy)]]));
const coreNorm = Object.fromEntries(HFY.map(fy => [fy, (PH.pbtCr[fy] + (EXC[fy] || 0) - DIVH[fy]) * (1 - T)]));
const coreRep = Object.fromEntries(HFY.map(fy => [fy, PATH[fy] - DIVH[fy]]));
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const fwdCore = (fy, basis = 'norm') => (fy <= 2026 ? (basis === 'norm' ? coreNorm : coreRep)[`FY${String(fy).slice(2)}`] : CP.base[fy - 2027].core);
const ALLCORE = { ...coreNorm, FY27: CP.base[0].core, FY28: CP.base[1].core, FY29: CP.base[2].core };
const troughCore = ['FY23', 'FY24', 'FY25', 'FY26', 'FY27', 'FY28'].filter(fy => { const n = +fy.slice(2), prev = [1, 2, 3].map(k => ALLCORE[`FY${n - k}`]).filter(v => v != null); return prev.length && ALLCORE[fy] < 0.5 * Math.max(...prev); });

module.exports = { fs, path, ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, pc, half, r05, med, pct, SA, SQ, ann, price, sh, mcap, ps, sep, T, CASES, scr, CLOSE,
  build, buildGrowth, nrl, NB, NSTAKE, NRLBOOK, nrlBookSep27, CP, coreSep, coreSepEps, coreNorm, coreRep, EXC, HFY, DIVH, fyOf, fwdCore, troughCore, forwardMedian, peersAsOf, ruleText, buyAt, sellAt, ratingFor };
Object.assign(module.exports, require('./OIL.ctx2'));

if (require.main === module) {
  const X = module.exports;
  build.forEach((r, i) => console.log(r.y, 'rev', n0(r.rev), 'g', n1(buildGrowth[i]), 'ebitda', n0(r.ebitda), 'm', n1(r.margin), '| model', n0(F.sales[i]), n0(F.ebitda[i]), 'dep', n0(F.dep[i]), 'pat', n0(F.pat[i]), 'eps', n1(F.eps[i])));
  nrl.forEach(r => console.log('NRL', r.y, 'ebitda', n0(r.ebitda), 'pat', n0(r.pat), 'book', n0(r.book)));
  console.log('core', CASES.map(c => `${c}: ${CP[c].map(r => n0(r.core)).join('/')} sep ${n0(coreSep(c))} (${n1(coreSepEps(c))}/sh)`).join(' | '));
  console.log('coreNorm', HFY.map(f => `${f}:${n0(coreNorm[f])}`).join(' '), '| trough', troughCore);
  X.report();
}

// Axis Bank initiation: shared context for the Part B files (research.js, part2-6). As of 30-Sep-2026 (Q1FY27 basis).
//
// METHOD NOTE vs the large-four set note (top of HDFCBANK.ctx.js; figures in HDFCBANK.largeset.js). Same members (Axis
// excluded as self: HDFCBANK, ICICIBANK, KOTAKBANK, SBIN), same trailing-P/B move on standalone book, same window (since
// 1-Apr-2021), SOTP convention (standalone bank + subsidiaries). Axis-specific steps:
// (1) BASIS. data/raw/AXISBANK/screener.json is now the STANDALONE fetch (22-Dec-2026); the consolidated copy is kept in
//     research/screener-consolidated.json, and research/screener-standalone.json feeds largeset.js. FEDERALBNK's large-four
//     sensitivity row is unchanged by the switch (Axis is not the middle value). Set move now −19.9% (all four peers standalone).
// (2) CORE BANK. All Axis subsidiaries are unlisted, so a market-priced "core" series (HDFCBANK.mult.js) cannot be built.
//     We take today's subsidiary value (30-Sep marks, after the 20% holding discount) as a share of FY28E book (r) and assume
//     it was the same share of forward book in the past: core forward P/B = forward P/B − r. As-traded median = sensitivity.
// (3) SUBSIDIARIES (gross, ₹ cr; 20% holding discount as Motilal Oswal and PLAYBOOK §7c): Axis Finance at the Kedaara
//     deal (₹750 cr for 5.08% on 13-Jul-2026 → ₹14,764 cr post-money; JM values it the same way); Axis AMC at the listed
//     AMC set's median trailing P/E (HDFCAMC.ctx.js set) on TTM PAT; Axis Max Life at MFSL's published mark (peer median
//     P/EV 1.71x on Jun-27E EV, MFSL.ctx.js); Axis Securities and Axis Capital at the median of three brokers' values.
// (4) ENGINE. The lender engine has no SOTP: the primary method is P/B on Sep-28E standalone book with an EFFECTIVE
//     multiple = core multiple + subsidiaries per share ÷ Sep-28E book (per scenario). Checked below against assumptions.
// (5) ONE-OFFS. FY23 standalone EPS (₹31.13) carries the ₹12,350 cr Citi charge: the P/E cross-check uses EPS before it
//     (MOSL ₹70.2), PLAYBOOK §4; P/B is unaffected in kind (book took the hit once).
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const LS = require('./HDFCBANK.largeset');
const BS = require('./FEDERALBNK.bankset');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AXISBANK', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const rj = p => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = rj('data/models/AXISBANK.json'), S = rj('data/raw/AXISBANK/screener.json');
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const x2 = v => (Math.round(v * 100) / 100).toFixed(2);
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const med = BS.med, fi = l => fin.labels.indexOf(l), b = A.labels.length - 1;
const Q1 = C.q1fy27, AK = Object.fromEntries(C.annualKpis.map(r => [r.fy, r])), QK = C.quarterlyKpis;
const price = M.price.last, shares = F.shares, mcap = price * shares;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const bvSep28 = mv('pb').metric, epsSep28 = mv('pe').metric, effMult = mv('pb').mult;
const bvps26 = A.bvps[b], eps26 = A.eps[b];
const bankCI = i => fin.opex[i] / (fin.nii[i] + fin.otherIncome[i]) * 100, bankPpop = i => fin.nii[i] + fin.otherIncome[i] - fin.opex[i];
const ciF = [0, 1, 2].map(i => F.opex[i] / (F.nii[i] + F.otherIncome[i]) * 100), ppopF = [0, 1, 2].map(i => F.nii[i] + F.otherIncome[i] - F.opex[i]);

// ---- Subsidiaries (₹ crore, gross before the holding discount)
const SB = D.street.subsByBroker, HOLD = 20;
const amcPe = D.peers.amcSet.median, amcTtm = 596 - 130 + Q1.axisAmcPat; // FY26 − Q1FY26 + Q1FY27
const evJun26 = 30415, evG = 0.17, mfslPev = 1.71, mlStake = 0.1999; // MFSL.ctx.js: EV Jun-26, 17% EV growth, peer P/EV at 30-Sep
const kedPost = 750 / 0.0508, afStake = 0.9492;
const SUBS = [
  { key: 'af', name: 'Axis Finance (94.92%)', basis: 'Kedaara deal, Jul-2026: ₹750 cr for 5.08% → ₹14,764 cr for 100%', now: kedPost * afStake, tgt: kedPost * afStake },
  { key: 'amc', name: 'Axis AMC (75%)', basis: `${n1(amcPe)}x the listed AMCs' trailing P/E on TTM PAT ₹${amcTtm} cr`, now: amcPe * amcTtm * 0.75, tgt: amcPe * amcTtm * 0.75 },
  { key: 'ml', name: 'Axis Max Life (19.99%)', basis: `MFSL's mark: ${mfslPev}x listed life peers' P/EV on EV (Jun-26 ₹30,415 cr; Jun-27E +17%)`, now: evJun26 * mfslPev * mlStake, tgt: evJun26 * (1 + evG) * mfslPev * mlStake },
  { key: 'sec', name: 'Axis Securities (100%)', basis: `Median of MOSL/PL/JM: ₹${med(Object.values(SB.axisSecurities))} a share`, now: med(Object.values(SB.axisSecurities)) * shares, tgt: med(Object.values(SB.axisSecurities)) * shares },
  { key: 'cap', name: 'Axis Capital (100%)', basis: `Median of MOSL/PL/JM: ₹${med(Object.values(SB.axisCapital))} a share`, now: med(Object.values(SB.axisCapital)) * shares, tgt: med(Object.values(SB.axisCapital)) * shares },
];
const subsGrossNow = SUBS.reduce((s, x) => s + x.now, 0), subsGrossTgt = SUBS.reduce((s, x) => s + x.tgt, 0);
const subsNowPs = subsGrossNow * (1 - HOLD / 100) / shares, subsTgtPs = subsGrossTgt * (1 - HOLD / 100) / shares;
const subsStreetPs = med(D.street.brokers.filter(x => x.subs).map(x => x.subs));

// ---- Own forward P/B (price ÷ next-but-one March standalone book; FY27E-28E ours) on all weekly closes
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const lab = fy => `FY${String(fy).slice(2)}${fy >= 2027 ? 'E' : ''}`;
const bvOf = fy => fin.bvps[fi(lab(fy))], epsOf = fy => (fy === 2023 ? AK.FY23 && 70.2 : fin.eps[fi(lab(fy))]);
const px = S.charts.price.Price.filter(([d, v]) => d >= '2016-04-01' && d <= ASOF && v > 0);
if (px.at(-1)[0] < ASOF) px.push([ASOF, price]);
const fwdPb = px.map(([d, p]) => { const bv = bvOf(fyOf(d)); return bv > 0 ? [d, p / bv] : null; }).filter(Boolean);
const r = subsNowPs / F.bvps[1]; // subsidiaries' share of forward book today
const fwdCore = fwdPb.map(([d, v]) => [d, v - r]);
const fwdPe = px.map(([d, p]) => { const e = epsOf(fyOf(d)); return e > 0 ? [d, p / e] : null; }).filter(Boolean);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c);
  return { med: med(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const PB21 = stat(fwdPb, LS.FROM), CORE21 = stat(fwdCore, LS.FROM), CORE5 = stat(fwdCore, LS.FROM5), PB16 = stat(fwdPb, '2016-04-01', '2021-03-31'), PE21 = stat(fwdPe, LS.FROM);
const fwdPbNow = price / F.bvps[1], trailPbNow = price / Q1.bvps, corePbNow = (price - subsNowPs) / F.bvps[1];

// ---- Large-four set move (HDFCBANK.largeset.js, excluding Axis) and sensitivities
const SET = LS.setMove('AXISBANK'), SET5 = LS.setMove('AXISBANK', { five: true });
const MID = BS.setMove('AXISBANK'); // mid-size usable set (FEDERALBNK note): Axis is outside it, so all four
const own = LS.bank('AXISBANK');
const r05 = v => Math.round(v * 20) / 20;
const f = 1 + SET.move / 100;
const core = { base: r05(CORE21.med * f), bull: r05(CORE21.p75 * f), bear: r05(CORE21.p25 * f) };
const bvScen = { base: bvSep28, bull: SC.bull.blend.methods.find(m => m.key === 'pb').metric, bear: SC.bear.blend.methods.find(m => m.key === 'pb').metric };
const eff = k => Math.round((core[k] + subsTgtPs / bvScen[k]) * 10000) / 10000;
const effWant = { base: eff('base'), bull: eff('bull'), bear: eff('bear') };
const pbM = AS.valuation.blend.methods.find(m => m.key === 'pb').multiple;
for (const k of ['base', 'bull', 'bear']) if (Math.abs(pbM[k] - effWant[k]) > 0.0002) console.warn(`AXISBANK: effective P/B ${k} should be ${effWant[k]} (assumptions ${pbM[k]})`);
const tpOf = (coreMult, subsPs = subsTgtPs, bv = bvSep28) => Math.round((coreMult * bv + subsPs) / 10) * 10;
const peDerived = Math.round(PE21.med * f * 2) / 2, peBull = Math.round(PE21.p75 * f * 2) / 2, peBear = Math.round(PE21.p25 * f * 2) / 2;
const peM = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple;
if (peM.base !== peDerived || peM.bull !== peBull || peM.bear !== peBear) console.warn(`AXISBANK: P/E should be ${peDerived}/${peBull}/${peBear}`);
const up = v => (v / price - 1) * 100;
const sensRows = [
  ['As-traded median (subsidiaries not stripped), × set move, no subsidiaries added', r05(PB21.med * f), 0, 'Rule as written on the as-traded series; treats the whole group as the bank'],
  ['Five-year window (since 30-Sep-2021)', r05(CORE5.med * (1 + SET5.move / 100)), subsTgtPs, `Core median ${x2(CORE5.med)}x × five-year move ${pc1(SET5.move)}`],
  ['No sector factor', r05(CORE21.med), subsTgtPs, 'The large-four de-rating reverses'],
  ['Mid-size bank set move (FEDERALBNK note)', r05(CORE21.med * (1 + MID.move / 100)), subsTgtPs, `All four usable mid-size banks ${pc1(MID.move)}`],
  ['Subsidiaries at the street median (₹' + subsStreetPs + ' net)', core.base, subsStreetPs, 'Street values per broker, after its own discount'],
  ['Subsidiaries with no holding discount', core.base, subsGrossTgt / shares, 'Gross values'],
].map(([k, m, s, why]) => ({ k, m, s, tp: tpOf(m, s), why }));

// ---- Peers (large four + SBIN) at the as-of close
const PEERS = LS.MEMBERS.map(s => { const x = LS.bank(s), P = s === 'AXISBANK' ? S : rj(path.relative(ROOT, path.join(ROOT, x.file)));
  const pl = P.tables['profit-loss'], bs = P.tables['balance-sheet'], i = pl.periods.indexOf('Mar 2026'), j = bs.periods.indexOf('Mar 2026'), j0 = bs.periods.indexOf('Mar 2025');
  const nw = k => bs.rows['Equity Capital'][k] + bs.rows['Reserves'][k];
  return { sym: s, name: P.name.replace(/ Ltd$/, ''), basis: x.basis, pb: x.pbNow, med21: x.medTrail, mv21: x.moveTrail, mv5: x.moveTrail5, roe: pl.rows['Net Profit'][i] / ((nw(j) + nw(j0)) / 2) * 100 }; });

// ---- Rating (rule, never typed) and street
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const ST = D.street.brokers, tps = ST.map(s => s.tp).sort((x, y) => x - y);
const tpMed = med(tps), tpHi = tps.at(-1), tpLo = tps[0];

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, x2, pc, pc1, shortDate, med, b, Q1, AK, QK,
  price, shares, mcap, mv, bvSep28, epsSep28, effMult, bvps26, eps26, bankCI, bankPpop, ciF, ppopF, SUBS, HOLD, amcPe, amcTtm, subsGrossNow, subsGrossTgt, subsNowPs, subsTgtPs, subsStreetPs,
  fwdPb, fwdCore, fwdPe, r, PB21, CORE21, CORE5, PB16, PE21, fwdPbNow, trailPbNow, corePbNow, SET, SET5, MID, own, core, bvScen, effWant, tpOf, peDerived, peBull, peBear, up, sensRows, PEERS,
  rating, buyBelow, sellAbove, ST, tps, tpMed, tpHi, tpLo };

if (require.main === module) {
  console.log({ subs: SUBS.map(x => [x.key, Math.round(x.now), Math.round(x.tgt)]), subsNowPs, subsTgtPs, subsStreetPs, r, PB21, CORE21, CORE5: CORE5.med, PE21: PE21.med, set: SET.move, set5: SET5.move, mid: MID.move, core, effWant, peDerived, peBull, peBear, bvScen,
    tp: V.tp, upside: V.upside, rating, fwdPbNow, corePbNow, trailPbNow, tpMed, sens: sensRows.map(x => [x.k.slice(0, 30), x.m, Math.round(x.s), x.tp]), peers: PEERS.map(p => [p.sym, p.basis, x2(p.pb), x2(p.med21), n1(p.mv21), n1(p.roe)]) });
}

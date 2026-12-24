// EID Parry (India) Q2FY27 results update, dated 16-Nov-2026: the trading day after the 13-Nov-2026 board meeting (results
// filed during market hours; the meeting ended 14:40 IST). The earnings call was held on the morning of 16-Nov-2026, so it is
// public by the close. Writes data/raw/EIDPARRY/research/updates/Q2FY27.json, read by public/update.html. New estimates,
// target and scenarios come from data/models/EIDPARRY.json; old estimates from history.json (initiation).
// The initiation's EIDPARRY.mult.js/build.js read the 30-Sep inputs (and the live Coromandel model), so `--sync` here
// repeats mult.js steps 1-3 with the Q2 evidence: segment growth/margins, other income, interest, capex, the
// tax-plus-minorities rate (1 - attributable profit / engine PBT) and the SOTP parts. Method, sugar multiple and
// holding-company discount are the initiation's (EIDPARRY.val.js), not re-derived.
// Usage: node tools/authoring/EIDPARRY.update-Q2FY27.js --sync && node src/model.js EIDPARRY   (repeat until "unchanged")
//        node tools/authoring/EIDPARRY.update-Q2FY27.js && node src/model.js EIDPARRY
// Do NOT run EIDPARRY.mult.js after this: it would put back the 30-Sep inputs.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'EIDPARRY', 'research');
const AFILE = path.join(RD, 'assumptions.json');
const rj = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const r1 = v => Math.round(v * 10) / 10, r3 = v => Math.round(v * 1000) / 1000;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const DATE = '2026-11-16', RESULT_DATE = '2026-11-13';
const PRICE = 648.15;                       // NSE bhavcopy ClsPric, 16-Nov-2026 (13-Nov: 654.90)
const CIL_PX = 1968.5, CIL_SH = 16.395558;  // Coromandel NSE close 16-Nov-2026; EID's 16,39,55,580 shares
const STAKE = CIL_SH / 29.4999;             // 55.58%
// Coromandel block = our Coromandel Q2FY27 update (13-Nov-2026, SELL Rs1,320), published before this note.
const CIL = { sales: [34867, 37961, 40904], ebitda: [3271, 4124, 4599], oi: [199, 253, 367], int: [470, 400, 380], capex: [900, 600, 600], pat: [1662, 2317, 2714], h1Pat: 382 + 523, h1Oi: 50 + 54 };
const DISC = { base: 50.9, bull: 46.9, bear: 53.9 }, MULT = { base: 11.5, bull: 14.5, bear: 9.5 }; // initiation (EIDPARRY.val.js)

// ------------------------------------------------ Q2FY27 actuals (results filing 13-Nov-2026; Rs crore; standalone segments)
// Sugar block EBITDA = sugar + cogen + distillery segment results + 92% of standalone D&A (initiation's definition).
const blk = (s, c, d, dep) => s + c + d + 0.92 * dep;
const Q = {
  q2: { cons: 11213.33, consE: 658.86 + 143.65 + 192.57 - 8.88, oi: 8.88, int: 143.65, dep: 192.57, pbt: 658.86, pat: 252.86, eps: 14.20,
    sa: 860.01, cpd: 120.44, nutraSa: 10.26, sugE: blk(5.79, -29.85, 2.17, 39.68), cpdE: -24.48, cil: 10294, cilE: 942 },
  q1: { cons: 8952.55, consE: 421.68 + 112.05 + 243.05 - 26.01, oi: 26.01, int: 112.05, dep: 243.05, pbt: 421.68, pat: 141.60, eps: 7.96,
    sa: 733.12, cpd: 94.20, nutraSa: 6.22, sugE: blk(-48.67, -21.93, 8.66, 39.51), cpdE: -11.98, cil: 8165, cilE: 756 },
  y: { cons: 10462.04, consE: 1023.44 + 119.76 + 147.92 - 147.34, oi: 147.34, pbt: 1023.44, pat: 424.41, eps: 23.87,
    sa: 748.96, cpd: 164.67, nutraSa: 7.60, sugE: blk(-19.69, -24.33, -16.03, 45.39), cpdE: -26.93, cil: 9654, cilE: 1147 },
  q1y: { sa: 755.91, cpd: 187.99, nutraSa: 5.94, sugE: blk(-43.55, -19.93, 15.23, 44.65) },
};
for (const k of ['q2', 'q1', 'y', 'q1y']) { const o = Q[k]; o.sugRev = o.sa - o.cpd - o.nutraSa; if (o.cons) { o.othRev = o.cons - o.cil - o.sugRev - o.cpd; o.othE = o.consE - o.cilE - o.sugE - o.cpdE; } }

// ------------------------------------------------ revised operating build (Rs crore)
const INIT = { sugRev: [2501.83, 2606.10, 2709.80], sugE: [131.55, 179.87, 218.49] }; // initiation build (frozen model)
const FY26 = { sugRev: 2480.52, sugE: 94.8 };
const H1 = { sugRev: Q.q1.sugRev + Q.q2.sugRev, sugE: Q.q1.sugE + Q.q2.sugE, cpdRev: Q.q1.cpd + Q.q2.cpd, cpdE: Q.q1.cpdE + Q.q2.cpdE,
  othRev: Q.q1.othRev + Q.q2.othRev, othE: Q.q1.othE + Q.q2.othE };
const H1y = { sugRev: Q.q1y.sa - Q.q1y.cpd - Q.q1y.nutraSa + Q.y.sugRev, sugE: Q.q1y.sugE + Q.y.sugE };
// H2FY27 sugar block: bridge from H2FY26 (FY26 less H1FY26). Volumes and prices from the Q2 deck/call and the FY26 base.
const D = {
  sold26: 3.80 - 1.188, crush26: 38.84 - 5.78, crush: 31.4,   // lakh t; H2 crush -5%: Karnataka season 10-15 days shorter, TN cane +8-10% (call)
  px26: (40.15 * 3.80 - 40.8 * 1.188) / (3.80 - 1.188), px: 46.0, // Rs/kg; ex-mill Rs50.5-51.3 on 13-Nov (S. Karnataka, Maharashtra), ~10% haircut
  alc26: 1618 - 824, alcP26: (66.80 * 1618 - 67.6 * 824) / 794, alc: 1450 - 809, alcP: 64.0, // lakh litres; FY27 guide 14-15 cr litres
  ka: 4.0, kaShare: 0.58, frp: 1.0,                           // Rs400/t over FRP on Karnataka cane (58% of capacity); FRP +Rs100/t
};
D.sold = D.sold26 * D.crush / D.crush26;
const H2 = { price: (D.px - D.px26) * D.sold * 10, frp: -D.frp * D.crush, ka: -D.kaShare * D.crush * D.ka,
  alcV: (D.alc - D.alc26) * 0.15 * 0.5, alcP: (D.alcP - D.alcP26) * D.alc / 100, cogen: (4.30 - 4.43) * 1400 / 100, fixed: 10 };
H2.base = FY26.sugE - H1y.sugE;
H2.e = H2.base + H2.price + H2.frp + H2.ka + H2.alcV + H2.alcP + H2.cogen + H2.fixed;
H2.rev = (FY26.sugRev - H1y.sugRev) + (D.px * D.sold - D.px26 * D.sold26) * 10 + 0.5 * (D.alc26 - D.alc) * D.alcP / 100 + (D.alc * D.alcP - D.alc26 * D.alcP26) / 100;
// FY28-29E: the initiation's path less the changes the quarter brought (no change to its crush or FRP path).
const X = {
  ka: [-D.kaShare * 39.5 * D.ka, -D.kaShare * 40.0 * D.ka],          // premium persists on the initiation's crush
  price: [(45.0 - 43.0) * 3.865 * 10, (44.5 - 44.0) * 3.913 * 10],    // Rs45.0 / 44.5 a kg (was 43.0 / 44.0)
  alcV: [-200 * 0.15 * 0.5, -200 * 0.15 * 0.5],                       // 1,450 / 1,500 lakh litres (was 1,650 / 1,700); half returns as sugar
  alcP: [-1 * 1450 / 100, -1 * 1500 / 100],                           // Rs65 / 66 a litre (was 66 / 67)
  rev: [(45.0 - 43.0) * 3.865 * 10 - 200 * 0.65 * 0.5 - 14.5, (44.5 - 44.0) * 3.913 * 10 - 200 * 0.66 * 0.5 - 15],
};
const SUG = [{ rev: H1.sugRev + H2.rev, e: H1.sugE + H2.e }].concat([0, 1].map(i => ({ rev: INIT.sugRev[i + 1] + X.rev[i], e: INIT.sugE[i + 1] + X.ka[i] + X.price[i] + X.alcV[i] + X.alcP[i] })));
const CPD = [{ rev: 460, e: -65 }, { rev: 550, e: -20 }, { rev: 630, e: 5 }];
const OTH = [{ rev: H1.othRev + 140, e: H1.othE + (20 - Q.q1.othE) * 2 / 3 }, { rev: 300, e: -12 }, { rev: 330, e: -9 }];
// Outside Coromandel below EBITDA. FY27E = H1 actual (EID consolidated less Coromandel) + H2.
const NC = {
  dep: [(Q.q1.dep - 203) + (Q.q2.dep - 152) + 81.4, 170, 175],
  int: [(Q.q1.int - 89) + (Q.q2.int - 138) + 41.3, 72, 72],
  oi: [(Q.q1.oi + Q.q2.oi) - CIL.h1Oi + 22, 47, 49],
};
const h2NonCil = (SUG[0].e - H1.sugE) + (CPD[0].e - H1.cpdE) + (OTH[0].e - H1.othE) - 81.4 - 41.3 + 22; // no tax: standalone losses
const PAT = [Q.q1.pat + Q.q2.pat + STAKE * (CIL.pat[0] - CIL.h1Pat) + h2NonCil].concat([1, 2].map(i => STAKE * CIL.pat[i] + SUG[i].e + CPD[i].e + OTH[i].e - NC.dep[i] - NC.int[i] + NC.oi[i]));

// ------------------------------------------------ SOTP inputs (Sep-26 balance sheets; results filing and Screener)
const STAKE_V = Math.round(CIL_SH * CIL_PX);
const BOOK = { cpd: 104.17 - 47.86, nutra: 321.28 - 126.53, inv: 433 };     // Sep-26 segment assets less liabilities
const NDB = { eid: 2465 - 615, cil: 1661 - 515, inv: 1277.54 - 479.82, siva: 45.9 }; // borrowings incl. leases less cash
const ND = Math.round(NDB.eid - NDB.cil + NDB.inv - NDB.siva), PSL = 33;    // PSRIPL liabilities (discontinued ops), Sep-26
const h2Cpd = { rev: CPD[0].rev - H1.cpdRev, e: CPD[0].e - H1.cpdE };
function cpdValue(delta) { // Sep-26 book less PV (12%) of losses until breakeven: H2FY27E, FY28E, FY29E
  const ys = [h2Cpd.e + delta / 100 * h2Cpd.rev, CPD[1].e + delta / 100 * CPD[1].rev, CPD[2].e + delta / 100 * CPD[2].rev], t = [0.25, 1, 2];
  const pv = ys.reduce((s, x, i) => s + Math.min(0, x) / Math.pow(1.12, t[i]), 0);
  return { value: Math.round(BOOK.cpd + pv), pv: Math.round(pv) };
}

function sync() {
  const as = rj(AFILE), M = rj(path.join(ROOT, 'data', 'models', 'EIDPARRY.json')), F = M.forecast.F;
  const before = JSON.stringify(as);
  as.asOf = DATE;
  const rows = { cil: CIL.sales.map((s, i) => ({ rev: s, e: CIL.ebitda[i] })), sugar: SUG, cpd: CPD, oth: OTH };
  for (const seg of as.segments) {
    let prev = seg.base;
    seg.growth = rows[seg.key].map(y => { const g = r3((y.rev / prev - 1) * 100); prev = y.rev; return g; });
    seg.marginPct = rows[seg.key].map(y => r3(y.e / y.rev * 100));
  }
  const S = k => as.segments.find(s => s.key === k);
  S('cil')._q2Why = `Revised 16-Nov-2026: now our Coromandel Q2FY27 update (13-Nov-2026, SELL ₹1,320): revenue ₹${CIL.sales.map(n0).join(' / ')} cr (was 35,421 / 38,560 / 41,545), EBITDA ₹${CIL.ebitda.map(n0).join(' / ')} cr (was 3,246 / 4,184 / 4,634). Kharif volumes fell 30%; the rabi NBS rates lift H2 margins; crop protection cut.`;
  S('sugar')._q2Why = `Revised 16-Nov-2026 (Q2FY27 results 13-Nov, call 16-Nov). EBITDA ₹${SUG.map(s => r1(s.e)).join(' / ')} cr (was ${INIT.sugE.map(r1).join(' / ')}). FY27E = H1 actual ₹${r1(H1.sugE)} cr + H2 ₹${r1(H2.e)} cr, bridged from H2FY26 (₹${r1(H2.base)} cr): sugar price ₹${D.px}/kg on ${r1(D.sold)} lakh t (H2FY26 ₹${r1(D.px26)}; Q2 realisation ₹45.11; ex-mill ₹50.5-51.3 in South Karnataka and Maharashtra on 13-Nov, cut ~10% for the new crush and Government supply measures) +₹${r1(H2.price)} cr; FRP +₹100/t on a ${D.crush} lakh t H2 crush (-5%: Karnataka season 10-15 days shorter, Tamil Nadu cane +8-10%) ₹${r1(H2.frp)} cr; Karnataka cane at ~₹3,800/t, ~₹400 above FRP (call), on 58% of the crush (Karnataka's share of capacity) ₹${r1(H2.ka)} cr; alcohol ${D.alc} lakh litres (FY27 guide 14-15 cr litres; B-heavy and syrup diversion banned for ESY 2026-27; half the lost contribution returns as sugar) ₹${r1(H2.alcV)} cr at ₹${D.alcP}/litre ₹${r1(H2.alcP)} cr; power tariff ₹4.30 ₹${r1(H2.cogen)} cr; cash fixed costs -6% (deck) +₹10 cr. FY28-29E = initiation less the Karnataka premium (persisting, ₹${X.ka.map(v => r1(-v)).join(' / ')} cr), plus sugar ₹45.0 / 44.5 a kg (was 43.0 / 44.0: SY2026-27 deficit, imports likely, call) ₹${X.price.map(r1).join(' / ')} cr, less alcohol 1,450 / 1,500 lakh litres (was 1,650 / 1,700) and ₹1/litre lower prices. Management said "an at par year" (FY27 near FY26's ₹95 cr; the CFO declined to guide): we are above it on price.`;
  S('cpd')._q2Why = `Revised 16-Nov-2026: H1 revenue ₹${r1(H1.cpdRev)} cr, result ₹${r1(H1.cpdE)} cr (Q2 ₹${r1(Q.q2.cpdE)} cr). Management now targets breakeven in FY28 and will "invest more" in brands (call); an analyst cited a ₹500 cr FY27 revenue target and 20-25% growth in FY28 (call). Revenue ₹460 / 550 / 630 cr (was 420 / 480 / 550), EBITDA ₹-65 / -20 / +5 cr (was -40 / -10 / +10).`;
  S('oth')._q2Why = `Revised 16-Nov-2026: H1 residual EBITDA ₹${r1(H1.othE)} cr includes ~₹107 cr that Coromandel reports as other income and EID's consolidation shows in operating lines (EID's H1 other income was ₹${r1(Q.q1.oi + Q.q2.oi)} cr against Coromandel's ₹${CIL.h1Oi} cr); it nets out at PBT (see other income). H2 at the initiation's run-rate; revenue ₹${r1(OTH[0].rev)} cr (nutraceuticals +49% in H1, deck). FY28-29E unchanged.`;
  as.otherIncome = CIL.oi.map((v, i) => Math.round(v + NC.oi[i]));
  as._q2OtherIncomeWhy = `Revised 16-Nov-2026: Coromandel ₹${CIL.oi.join(' / ')} cr (our 13-Nov model) + EID's own. FY27E EID: H1 consolidated other income ₹${r1(Q.q1.oi + Q.q2.oi)} cr less Coromandel's ₹${CIL.h1Oi} cr (the presentation difference above) + H2 ₹22 cr (rent, services, interest) = ₹${r1(NC.oi[0])} cr; FY28-29E ₹47 / 49 cr unchanged.`;
  as.interest = CIL.int.map((v, i) => Math.round(v + NC.int[i]));
  as._q2InterestWhy = `Revised 16-Nov-2026: Coromandel ₹${CIL.int.join(' / ')} cr (13-Nov model; was 400 / 370 / 370) + EID outside Coromandel ₹${NC.int.map(r1).join(' / ')} cr (was 90 / 82 / 80): H1 actual ₹28.7 cr; the refinery's bank debt was settled in Q1; standalone gross debt ₹711 cr at Sep-26 rising seasonally with the crush, at the 6.42% average cost.`;
  as.capex = CIL.capex.map(v => v + 110);
  if (F?.pbt) as.taxRate = PAT.map((p, i) => r1((1 - p / F.pbt[i]) * 100));
  as._q2TaxWhy = `Revised 16-Nov-2026: tax + minorities = 1 - profit attributable to EID (₹${PAT.map(n0).join(' / ')} cr) / consolidated PBT, as at initiation. FY27E attributable = H1 actual ₹${r1(Q.q1.pat + Q.q2.pat)} cr + 55.58% of Coromandel's H2 PAT + EID's own H2 (no tax: standalone losses).`;
  const sc = as.scenarios, dS = { base: 0, bull: sc.bull.segments.sugar.marginDelta, bear: sc.bear.segments.sugar.marginDelta };
  const dC = { base: 0, bull: sc.bull.segments.cpd.marginDelta, bear: sc.bear.segments.cpd.marginDelta };
  const cpd = Object.fromEntries(['base', 'bull', 'bear'].map(k => [k, cpdValue(dC[k])]));
  const e28 = (SUG[1].e + SUG[2].e) / 2, rev28 = (SUG[1].rev + SUG[2].rev) / 2, ltv = {}, disc = {};
  for (const k of ['base', 'bull', 'bear']) {
    ltv[k] = STAKE_V + MULT[k] * (e28 + dS[k] / 100 * rev28) + cpd[k].value + Math.round(BOOK.nutra) + BOOK.inv - ND - PSL;
    disc[k] = -Math.round(DISC[k] / 100 * ltv[k]);
  }
  const P = as.valuation.parts, part = re => P.find(p => re.test(p.name));
  const pc = part(/^Coromandel/);
  pc.adj = { base: STAKE_V, bull: STAKE_V, bear: STAKE_V };
  pc.metricLabel = `16.40 cr shares x Rs1,968.50 (NSE close, 16-Nov-2026)`;
  pc.note = `16,39,55,580 shares (unchanged). Held at market in every case (30-Sep-2026: Rs1,758.20); our own Coromandel target (Rs1,320, 13-Nov-2026) is a sensitivity.`;
  const ps = part(/^Sugar/);
  ps.note = ps.note.replace(/^No broker/, 'Multiple unchanged from the initiation (16-Nov-2026 update). No broker');
  const pk = part(/^Consumer/);
  pk.adj = { base: cpd.base.value, bull: cpd.bull.value, bear: cpd.bear.value };
  pk.metricLabel = `Segment net assets Rs${Math.round(BOOK.cpd)} cr (Sep-26, results filing) less PV of losses from Oct-2026 to breakeven (base Rs${-cpd.base.pv} cr, bull Rs${-cpd.bull.pv} cr, bear Rs${-cpd.bear.pv} cr)`;
  pk.note = 'Loss-making brand (H1FY27 result -Rs36.5 cr; breakeven now guided for FY28): book less the losses still to come, not on a multiple.';
  const pn = part(/^Nutra/);
  pn.adj = { base: Math.round(BOOK.nutra), bull: Math.round(BOOK.nutra), bear: Math.round(BOOK.nutra) };
  pn.metricLabel = 'Segment assets Rs321 cr less segment liabilities Rs127 cr (consolidated segment information, Sep-26)';
  pn.note = 'Small (H1FY27 revenue Rs131 cr, result Rs1.6 cr): at book.';
  const pd = part(/net debt/);
  pd.name = 'Less: net debt outside Coromandel (Sep-26, March basis)';
  pd.adj = { base: -ND, bull: -ND, bear: -ND };
  pd.metricLabel = `EID borrowings incl. leases Rs2,465 cr - cash Rs615 cr, less Coromandel's (Rs1,661 cr - Rs515 cr) = Rs${n0(NDB.eid - NDB.cil)} cr; + Rs${n0(NDB.inv)} cr seasonal fall in EID's sugar inventories since March; - Rs45.9 cr Sivagangai sale`;
  pd.note = 'September is the low point of the sugar working-capital cycle: the inventories are rebuilt by March, so we add back their H1 fall to stay on the March basis of the initiation (Mar-26: Rs1,207 cr). Sivagangai distillery slump sale agreed 13-Nov-2026.';
  const pr = part(/commitment|PSRIPL\) liab/);
  pr.name = 'Less: refinery (PSRIPL) liabilities';
  pr.adj = { base: -PSL, bull: -PSL, bear: -PSL };
  pr.metricLabel = 'Liabilities of the discontinued refinery at Sep-26 (consolidated segment information), incl. the SEZ exit duty provided at Mar-26';
  pr.note = 'Replaces the Rs65 cr support commitment: the refinery\'s inventories are sold and its bank debt settled; its plant and land stay at nil.';
  const pdi = part(/discount/);
  pdi.adj = disc;
  pdi.note = 'Median / 25th / 75th percentile of EID\'s own discount at 21 quarter-ends since Jun-2021 (unchanged from the initiation).';
  as._q2Note = `Valuation revised 16-Nov-2026 on the same method (sum of the parts less EID's own median holding-company discount; sugar at 11.5x Sep-28E EV/EBITDA). Changes: Coromandel stake at the 16-Nov close (Rs1,968.50, was Rs1,758.20); sugar Sep-28E EBITDA Rs${r1(e28)} cr (was Rs199.2 cr); consumer products and nutraceuticals at Sep-26 book; net debt on the Sep-26 balance sheet put back on a March basis (Rs${n0(ND)} cr, was Rs1,207 cr); refinery liabilities Rs33 cr (was a Rs65 cr commitment).`;
  sc.bull.narrative = sc.bull.narrative.replace('Coromandel stake held at its 30-Sep-2026 price.', 'Coromandel stake held at its 16-Nov-2026 price.');
  sc.bear.narrative = sc.bear.narrative.replace('Coromandel stake still at its 30-Sep-2026 price: the bigger downside, Coromandel falling to our Rs1,310 target', 'Coromandel stake still at its 16-Nov-2026 price: the bigger downside, Coromandel falling to our Rs1,320 target');
  as._derived = { ...as._derived, asOf: DATE, stakeValue: STAKE_V, e28: r1(e28), rev28: r1(rev28), ltv: Object.fromEntries(Object.entries(ltv).map(([k, v]) => [k, Math.round(v)])), disc: DISC, mult: MULT, cpd: Object.fromEntries(Object.entries(cpd).map(([k, v]) => [k, v.value])), nd: ND, patAttr: PAT.map(r1) };
  const after = JSON.stringify(as);
  fs.writeFileSync(AFILE, JSON.stringify(as, null, 1));
  console.log(before === after ? 'EIDPARRY Q2 sync: unchanged.' : `EIDPARRY Q2 sync: updated. tax ${JSON.stringify(as.taxRate)} LTV ${JSON.stringify(as._derived.ltv)} disc ${JSON.stringify(disc)}. Run node src/model.js EIDPARRY, then --sync again.`);
}
if (process.argv.includes('--sync')) { sync(); process.exit(0); }
if (process.argv.includes('--show')) {
  console.log('Q', JSON.stringify(Object.fromEntries(Object.entries(Q).map(([k, o]) => [k, Object.fromEntries(Object.entries(o).map(([a, b]) => [a, r1(b)]))]))));
  console.log('H1', JSON.stringify(H1), 'H1y', JSON.stringify(H1y), 'H2', JSON.stringify(Object.fromEntries(Object.entries(H2).map(([a, b]) => [a, r1(b)]))));
  console.log('SUG', JSON.stringify(SUG.map(s => [r1(s.rev), r1(s.e)])), 'OTH', JSON.stringify(OTH.map(s => [r1(s.rev), r1(s.e)])), 'NC', JSON.stringify(NC), 'PAT', PAT.map(r1), 'EPS', PAT.map(p => r1(p / 17.8014)));
  console.log('ND', ND, 'STAKE_V', STAKE_V, 'cpd', JSON.stringify(['base', 'bull', 'bear'].map(k => cpdValue({ base: 0, bull: 3, bear: -3 }[k]))));
  process.exit(0);
}
// ------------------------------------------------ the update note
const M = rj(path.join(ROOT, 'data', 'models', 'EIDPARRY.json'));
const H = rj(path.join(RD, 'history.json'));
if (M.meta.asOf !== DATE) throw new Error(`EIDPARRY model as-of is ${M.meta.asOf}; run --sync and node src/model.js EIDPARRY first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const upside = (V.tp / PRICE - 1) * 100, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const ch = (a, b) => r1((a / b - 1) * 100), sg = v => `${v >= 0 ? '+' : ''}${v}`;

// Sources, all public by the 16-Nov-2026 close. EID's own website was not needed: the BSE filing carries the results,
// segment information, press release and investor presentation.
const SRC = {
  res: { t: 'EID Parry outcome of board meeting: standalone and consolidated results, segment information, press release and Q2 FY27 investor presentation (BSE, 13-Nov-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachLive/a4561657-9683-4a1c-91e0-c4eda5408d8f.pdf' },
  call: { t: 'EID Parry Q2 FY27 earnings call, morning of 16-Nov-2026, hosted by DAM Capital (transcript later filed with BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=2eb2a849-6505-499e-9e9a-f07a1f9413a9.pdf' },
  siva: { t: 'EID Parry: slump sale of the Sivagangai distillery unit for ₹45.9 cr (BSE, 13-Nov-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=be1a7240-dd26-4605-8416-fee5e8c416d1.pdf' },
  news: { t: 'ChiniMandi, "EID Parry Q2 sugar revenue rises 32% as segment returns to profit" (14-Nov-2026)', url: 'https://www.chinimandi.com/eid-parry-q2-sugar-revenue-rises-32-as-segment-returns-to-profit/' },
  px: { t: 'ChiniMandi, Daily Sugar Market Update by Vizzie, 13-Nov-2026 (ex-mill prices by state)', url: 'https://www.chinimandi.com/daily-sugar-market-update-by-vizzie-13-11-2026/' },
  cil: { t: 'GAM Research, Coromandel International Q2FY27 results update (13-Nov-2026: SELL, ₹1,320)', url: null },
  nse: { t: 'NSE bhavcopy (capital market), closes of 13-Nov and 16-Nov-2026', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261116_F_0000.csv.zip' },
  scr: { t: 'Screener.in: EIDPARRY and COROMANDEL consolidated quarterly results and Sep-26 balance sheets', url: 'https://www.screener.in/company/EIDPARRY/consolidated/' },
  pre: { t: 'Univest Q2 FY27 preview: no published analyst estimate for the quarter', url: 'https://univest.in/blogs/eid-parry-india-q2-results-fy27-preview-date-expectations' },
};

// GAM's Q2 estimate = the initiation's FY27E path, block by block. Coromandel: our Coromandel initiation's Q2 path (as in
// its 13-Nov update: FY27E revenue less Q1 in FY26's Q2-Q4 shares, Q1's 9.3% margin, Q1 run-rate below EBITDA, 26% tax).
// Sugar block and consumer products: Q2FY26 plus Q2's share (by FY26 revenue) of the change FY27E implied for Q2-Q4 after Q1.
// Residual: a third of FY27E less Q1. Below EBITDA: Q1 run-rates and a quarter of EID's own other income (₹45 cr a year).
const e = {}, q24 = FY26.sugRev - Q.q1y.sugRev, c24 = 607.15 - Q.q1y.cpd;
e.cilRev = (35421 - 8165) * 9654 / (9654 + 8779 + 6004); e.cilE = e.cilRev * 756 / 8165; e.cilPat = (e.cilE - 203 + 50 - 89) * 0.74;
e.sugRev = Q.y.sugRev * (INIT.sugRev[0] - Q.q1.sugRev) / q24;
e.sugE = Q.y.sugE + ((INIT.sugE[0] - Q.q1.sugE) - (FY26.sugE - Q.q1y.sugE)) * Q.y.sugRev / q24;
e.cpdRev = Q.y.cpd * (420 - Q.q1.cpd) / c24; e.cpdE = (-40 - Q.q1.cpdE) * Q.y.cpd / c24;
e.othRev = (240 - Q.q1.othRev) / 3; e.othE = (20 - Q.q1.othE) / 3;
e.rev = e.cilRev + e.sugRev + e.cpdRev + e.othRev; e.ebitda = e.cilE + e.sugE + e.cpdE + e.othE;
e.ncDep = (165 - (Q.q1.dep - 203)) / 3; e.ncInt = (90 - (Q.q1.int - 89)) / 3;
e.oi = 50 + 45 / 4; e.int = 89 + e.ncInt; e.dep = 203 + e.ncDep; e.pbt = e.ebitda + e.oi - e.int - e.dep;
e.pat = STAKE * e.cilPat + (e.sugE + e.cpdE + e.othE - e.ncDep - e.ncInt + 45 / 4); e.eps = e.pat / sh;
const a = Q.q2, mg = (x, y) => x / y * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: a.cons, e: e.rev, c: null, y: Q.y.cons, q: Q.q1.cons, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: a.consE, e: e.ebitda, c: null, y: Q.y.consE, q: Q.q1.consE, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(a.consE, a.cons), e: mg(e.ebitda, e.rev), c: null, y: mg(Q.y.consE, Q.y.cons), q: mg(Q.q1.consE, Q.q1.cons), f: 'pct', bp: true },
    { k: 'Coromandel EBITDA, 100% (₹ cr)', a: a.cilE, e: e.cilE, c: null, y: Q.y.cilE, q: Q.q1.cilE, f: 'n0' },
    { k: 'Sugar, distillery & cogen EBITDA (₹ cr)', a: a.sugE, e: e.sugE, c: null, y: Q.y.sugE, q: Q.q1.sugE, f: 'n0', note: 'Segment results + 92% of standalone D&A' },
    { k: 'Consumer products result (₹ cr)', a: a.cpdE, e: e.cpdE, c: null, y: Q.y.cpdE, q: Q.q1.cpdE, f: 'n0' },
    { k: 'Other income (₹ cr)', a: a.oi, e: e.oi, c: null, y: Q.y.oi, q: Q.q1.oi, f: 'n0', note: 'See note on presentation' },
    { k: 'PBT, continuing (₹ cr)', a: a.pbt, e: e.pbt, c: null, y: Q.y.pbt, q: Q.q1.pbt, f: 'n0' },
    { k: 'PAT to EID shareholders (₹ cr)', a: a.pat, e: e.pat, c: null, y: Q.y.pat, q: Q.q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: a.eps, e: e.eps, c: null, y: Q.y.eps, q: Q.q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E path by block: Coromandel as in our Coromandel note (revenue ₹${n0(e.cilRev)} cr, 9.3% margin); sugar block and consumer products at Q2FY26 plus Q2's share of the change FY27E implied for Q2-Q4; residual a third of FY27E less Q1; Q1 run-rates below EBITDA. No published consensus or broker preview found. EID's other income (₹9 cr) was ₹64 cr below Coromandel's ₹54 cr plus EID's own ₹19 cr (after the ₹33 cr Coromandel dividend, eliminated); the same amount appears in EBITDA outside Coromandel, so it nets out at PBT. Q2FY26 PAT includes ₹39 cr from the refinery (now discontinued).`,
  src: [SRC.res, SRC.scr, SRC.pre],
};
const g = (x, y) => r1((x / y - 1) * 100);
const ops = {
  verticalsHead: 'Segment revenue', geosHead: 'Sugar, alcohol and power: volumes and prices', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['Coromandel (₹10,294 cr)', g(10294, 8165), g(10294, 9654)], ['Sugar (₹486 cr)', g(486.39, 409.78), g(486.39, 368.03)],
    ['Distillery (₹305 cr)', g(305.04, 254.82), g(305.04, 291.79)], ['Co-generation (₹18 cr)', g(17.67, 6.66), g(17.67, 11.94)],
    ['Consumer products (₹120 cr)', g(120.44, 94.20), g(120.44, 164.67)], ['Nutraceuticals, consolidated (₹70 cr)', g(70.10, 61.08), g(70.10, 61.27)]],
  geos: [['Cane crushed (4.03 lakh t)', g(4.03, 1.47), g(4.03, 3.66)], ['Sugar sold (84,000 t)', g(84, 172.2 - 84), g(84, 73)],
    ['Sugar realisation (₹45.11/kg)', g(45.11, 40.02), g(45.11, 40.67)], ['Alcohol sold (440 lakh litres)', g(440, 380), g(440, 409)],
    ['Alcohol realisation (₹63.99/litre)', g(63.99, 63.49), g(63.99, 67.55)], ['Power exported (175 lakh units)', null, g(175, 128)],
    ['Power tariff (₹3.73/unit)', g(3.73, 4.89), g(3.73, 4.04)]],
  kpis: [
    ['Gross recovery (%)', '7.86', '–', 'Q2FY26 7.97%; H1 7.8% (H1FY26 8.0%)'],
    ['Cane cost, landed (₹/t)', '3,798', '–', 'Q2FY26 ₹3,620; FRP ₹3,650/t for SY2026-27'],
    ['Sugar stock at 30-Sep', '56,000 t', '–', 'Valued at ₹42.5/kg, against ₹45.11 realised in Q2'],
    ['Standalone operational EBITDA (₹ cr)', '(8)', '(28)', 'Q2FY26 (36); excludes the ₹33 cr Coromandel dividend'],
    ['Value-added share of consumer revenue (%)', '28', '16 (Q2FY26)', 'Bulk dal and bulk white sugar exited'],
    ['Cash fixed costs, H1 (₹ cr)', '147', '157 (H1FY26)', '-6%, before ₹11 cr of one-off costs (VSS)'],
    ['Net debt outside Coromandel (₹ cr)', '704 (Sep-26)', '1,207 (Mar-26)', 'Seasonal: EID\'s sugar inventories fell ₹798 cr in H1'],
    ['Alcohol volume guidance', '14-15 cr litres', '–', 'This year and later; B-heavy and syrup diversion banned for ESY 2026-27'],
    ['Sivagangai distillery (64 KLPD)', 'Sale agreed', '–', 'Slump sale for ₹45.9 cr, approved 13-Nov-2026'],
  ],
  src: [SRC.res, SRC.call, SRC.siva, SRC.news],
};
const quotes = [
  ['Muthiah Murugappan, CEO', 'It is quite likely that India will need to import sugar in SY \'26-\'27 so as to bridge the gap.', 'call'],
  ['Ashiq J. A. H., COO, Sugar & Biofuel', 'Right now, I think largely in parts of Northern Karnataka, the cane price is around INR3,800, is what the companies seem to be committing to the farmers.', 'call'],
  ['Muthiah Murugappan, CEO', 'So, mills are having to pay significantly higher than the FRP, which is determined as per the rule of law.', 'call'],
  ['Ashiq J. A. H., COO, Sugar & Biofuel', 'About 14 crores litres to 14.5 crores litres to 15 crores litres is what we will be doing this year and in the subsequent years.', 'call'],
  ['Ashiq J. A. H., COO, Sugar & Biofuel (the CFO then declined to guide)', 'We would estimate an at par year compared to last year.', 'call'],
  ['Muthiah Murugappan, CEO', 'FY28 is when we are looking at a break-even for that segment. We will have to again invest more to build out that business.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const px27 = (42.4 * 1.722 + D.px * D.sold) / (1.722 + D.sold);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to EID shareholders (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Coromandel EBITDA, 100% (₹ cr)', [3246, 4184, 4634], CIL.ebitda],
    ['Sugar block EBITDA (₹ cr)', INIT.sugE.map(r1), SUG.map(s => r1(s.e))],
    ['Sugar realisation (₹/kg)', [42.5, 43.0, 44.0], [r1(px27), 45.0, 44.5]],
    ['Alcohol sold (lakh litres)', [1600, 1650, 1700], [1450, 1450, 1500]],
    ['Consumer products EBITDA (₹ cr)', [-40, -10, 10], CPD.map(c => c.e)],
  ],
};
const O = rj(path.join(ROOT, 'public', 'frozen', 'EIDPARRY.json')).forecast.dcf.parts;
const P = V.parts, pv = re => P.find(p => re.test(p.name)), ov = re => O.find(p => re.test(p.name)).value;
const pStake = pv(/^Coromandel/), pSug = pv(/^Sugar/), pDisc = pv(/discount/);
const gross = P.filter(p => p.value > 0).reduce((s, p) => s + p.value, 0);
const ltvBase = P.filter(p => p !== pDisc).reduce((s, p) => s + p.value, 0), kf = (1 - DISC.base / 100) / sh;
const discNow = (1 - PRICE * sh / ltvBase) * 100, discInit = (1 - init.price * sh / O.filter(p => !/discount/.test(p.name)).reduce((s, p) => s + p.value, 0)) * 100;
const tpCil = Math.round((ltvBase - pStake.value + CIL_SH * 1320) * kf / 10) * 10, per10 = CIL_SH * CIL_PX * 0.1 * kf;
const brStake = (pStake.value - ov(/^Coromandel/)) * kf, brSug = (pSug.value - ov(/^Sugar/)) * kf, brNd = (pv(/net debt/).value - ov(/net debt/)) * kf;
const brOth = (V.tp - prev.tp) - brStake - brSug - brNd;
const peM = V.blend.methods.find(m => m.key === 'pe'), eps28 = (ne[1] + ne[2]) / 2;
const sugE28 = (SUG[1].e + SUG[2].e) / 2;
const out = {
  symbol: 'EIDPARRY', quarter: 'Q2FY27', date: DATE, resultDate: RESULT_DATE, price: PRICE, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Sugar earns again on price; Coromandel's rally widens the discount. Target ₹${n0(V.tp)}, BUY retained`,
  verdict: `PAT to EID shareholders of ₹${n0(a.pat)} cr beat our ₹${n0(e.pat)} cr path by ${ch(a.pat, e.pat)}%: a better sugar quarter offset a weaker Coromandel and deeper consumer losses. FY27E EPS ${sg(ch(ne[0], oe[0]))}%, FY28-29E ${ch(ne[1], oe[1])}% / ${ch(ne[2], oe[2])}% (Karnataka cane costs, less alcohol). The target rises to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}) because Coromandel is up 12% since 30-Sep; at ₹${PRICE} the stock offers ${Math.round(upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(a.cons)} cr (+${g(a.cons, Q.y.cons)}% YoY) was ${Math.abs(ch(a.cons, e.rev))}% below our path and EBITDA ₹${n0(a.consE)} cr in line, but the mix differed: Coromandel's EBITDA ₹942 cr was ${Math.abs(ch(942, e.cilE))}% short (kharif volumes -30%), EID's sugar, distillery and cogeneration EBITDA ₹${n0(a.sugE)} cr against the ~₹${n0(Math.abs(e.sugE))} cr loss in our path, and consumer products lost ₹${n0(-a.cpdE)} cr (our ₹${n0(-e.cpdE)} cr).`,
    `Sugar was the bright spot: 84,000 t sold (+15% YoY) at ₹45.11/kg (+11%), segment profit ₹6 cr (a ₹20 cr loss a year ago); distillery ₹2 cr (loss ₹16 cr) on lower prices (₹63.99/litre, -5%); cogeneration lost ₹30 cr at a ₹3.73 tariff.`,
    `What changed: ex-mill sugar reached ₹50.5-51.3/kg by 13-Nov and management expects India to import, but Karnataka mills are committing ~₹3,800/t of cane (~₹400 above FRP) and alcohol volumes are guided to 14-15 cr litres (B-heavy ban). FY27E sugar EBITDA rises to ₹${n0(SUG[0].e)} cr (was ₹132 cr); FY28-29E fall to ₹${n0(SUG[1].e)} / ${n0(SUG[2].e)} cr (was ₹180 / 218 cr) as the cane premium stays.`,
    `Target ₹${n0(V.tp)}: the Coromandel stake adds ~₹${Math.round(brStake)} a share, a lower sugar value takes ~₹${Math.round(-brSug)} and net debt on a March basis ~₹${Math.round(-brNd)}. EID fell 5.5% since 30-Sep while Coromandel rose 12%, so the discount to look-through value is ~${Math.round(discNow)}% (median 50.9%). With Coromandel at our own ₹1,320 target, EID would be worth ~₹${n0(tpCil)}.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation's BUY rested on EID's discount to its look-through value (${Math.round(discInit)}% at 30-Sep against a 50.9% median since 2021) and on the sugar business climbing back from its FY25-26 lows. The quarter helps the first point (the discount is now ~${Math.round(discNow)}%) and half-helps the second: sugar profit came back on price, but EID's businesses outside Coromandel still lost ~₹114 cr after interest in H1 (~₹70 cr in Q1, ~₹44 cr in Q2), more than the ₹98 cr we had for the whole year.`,
    `The sugar cycle has turned on price and against us on cost. A short crop (lower yields and a shorter season in Karnataka) took ex-mill prices to ~₹51/kg, but the same shortage pushed North Karnataka cane to ~₹3,800/t, and the ban on B-heavy and syrup diversion cuts alcohol volumes to 14-15 cr litres. We take FY27E sugar EBITDA to ₹${n0(SUG[0].e)} cr (H2 price ₹46/kg, ~10% under the 13-Nov ex-mill price), above management's "an at par year" (~₹95 cr). For FY28-29E we assume the cane premium persists and prices ease to ₹45.0 / 44.5: Sep-28E sugar EBITDA ₹${n0(sugE28)} cr (was ₹199 cr), worth ₹${n0(pSug.value)} cr at the unchanged 11.5x (was ₹2,291 cr).`,
    `Consumer products are a slower fix than we assumed: the loss doubled QoQ to ₹24 cr as the business exits bulk lines and spends on brands, and management now guides breakeven for FY28 and more spending. We model ₹-65 / -20 / +5 cr (was ₹-40 / -10 / +10 cr) and value it at Sep-26 book less those losses (₹${n0(pv(/^Consumer/).value)} cr). The Sivagangai distillery sale (₹45.9 cr) and the refinery's closure (inventories sold, bank debt settled) tidy the balance sheet.`,
    `Net debt outside Coromandel looks better than it is: ₹704 cr at Sep-26 against ₹1,207 cr at Mar-26, but September is the low point of the sugar cycle (EID's inventories fell ₹798 cr and come back by March). On the initiation's March basis, after the Sivagangai proceeds, it is ₹${n0(-pv(/net debt/).value)} cr, ~₹250 cr worse than at initiation. Coromandel is still ~${Math.round(pStake.value / gross * 100)}% of the gross value of its assets, so EID remains a discounted way to own Coromandel, a stock our own Coromandel note rates SELL.`,
  ],
  valuation: {
    rows: [
      ['Coromandel 55.58% at market', '₹1,968.50 (16-Nov close)', Math.round(pStake.perShare)],
      ['Sugar, distillery & cogen', `11.5x Sep-28E EBITDA ₹${n0(sugE28)} cr`, Math.round(pSug.perShare)],
      ['Consumer products', 'Sep-26 book less losses to breakeven', Math.round(pv(/^Consumer/).perShare)],
      ['Nutraceuticals', 'Sep-26 book', Math.round(pv(/^Nutra/).perShare)],
      ['Indian Potash and others', 'Book (Mar-26)', Math.round(pv(/Potash/).perShare)],
      ['Less net debt outside Coromandel', 'Sep-26 on a March basis', Math.round(pv(/net debt/).perShare)],
      ['Less refinery liabilities', 'Sep-26', Math.round(pv(/PSRIPL\) liab/).perShare)],
      ['Less holding-company discount', '50.9% of look-through value', Math.round(pDisc.perShare)],
    ],
    text: `Method unchanged: sum of the parts with Coromandel at market, sugar at 11.5x Sep-28E EV/EBITDA and EID's own median holding-company discount (50.9%). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(upside)}% above the 16-Nov-2026 close of ₹${PRICE}. Each 10% move in Coromandel moves our target by ~₹${Math.round(per10)}; at our own Coromandel target (₹1,320) the target would be ~₹${n0(tpCil)}, ${Math.round((tpCil / PRICE - 1) * 100)}% from here. P/E cross-check: ${peM.mult}x Sep-28E EPS ₹${r1(eps28)} = ₹${n0(peM.value)}.`,
    scen: [['Bear', SC.bear.tp, 'Sugar 9.5x on a margin 2.5 pt lower, deeper consumer losses, discount 53.9%; Coromandel at market'], ['Base', V.tp, '11.5x Sep-28E sugar EBITDA, 50.9% discount'],
      ['Bull', SC.bull.tp, 'Sugar 14.5x on a margin 1.5 pt higher, consumer breakeven in FY28, discount 46.9%'], ['Coromandel at GAM target', tpCil, 'Base case with the stake at our ₹1,320 Coromandel target (SELL)']],
  },
  risks: [
    `Coromandel is ~${Math.round(pStake.value / gross * 100)}% of the gross value of EID's assets and our own view on it is SELL (₹1,320): at that price EID is worth ~₹${n0(tpCil)}.`,
    'Karnataka cane price: the ~₹3,800/t commitments followed farmer agitations and a committee is still working on a formula; each ₹100/t above our assumption costs ~₹23 cr of EBITDA a year.',
    'Sugar prices: duty-free raw imports, stock limits and larger quotas can pull ex-mill prices back; each ₹1/kg is ~₹40 cr of EBITDA.',
    'Consumer products miss the FY28 breakeven and need more money; nutraceuticals and the refinery wind-down (SEZ duty due) are further calls on cash.',
    'Upside: the discount narrows (no buyback is planned, CEO), the refinery\'s plant and SEZ land are sold (held at nil), or sugar prices hold above ₹50.',
  ],
  estimates,
  keyFinNote: 'PAT and EPS are attributable to EID shareholders (after the ~44% of Coromandel\'s profit that belongs to its other shareholders).',
  asOfNote: 'Written with information public by the close on 16-Nov-2026: the 13-Nov-2026 results, segment information, press release, investor presentation and Sivagangai sale filing, the earnings call held on the morning of 16-Nov-2026, results-day coverage, ChiniMandi ex-mill prices of 13-Nov-2026, our Coromandel update of 13-Nov-2026 and the 16-Nov-2026 NSE closes (EID ₹648.15, Coromandel ₹1,968.50). No published consensus or broker preview was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`EIDPARRY Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${PRICE} on ${DATE}, upside ${out.upside}%, bull ${out.bull} bear ${out.bear}, at CIL 1,320: ${tpCil}; est rev ${n0(e.rev)} EBITDA ${n0(e.ebitda)} PAT ${r1(e.pat)} EPS ${e.eps.toFixed(2)} vs act ${a.pat}; EPS old ${oe.map(r1)} new ${ne.map(r1)}; disc now ${r1(discNow)} init ${r1(discInit)}; bridge stake ${r1(brStake)} sugar ${r1(brSug)} nd ${r1(brNd)} other ${r1(brOth)}`);

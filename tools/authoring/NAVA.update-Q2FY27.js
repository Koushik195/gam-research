// Nava Ltd Q2FY27 (Jul-Sep 2026; March year-end, results "for the second quarter and half year ended September 30, 2026")
// results update, dated 13-Nov-2026: the trading day after the 12-Nov-2026 results (board meeting 10:00-11:50 IST, results,
// press release and presentation filed on 12-Nov; earnings call the same afternoon, hosted by ICICI Securities).
// Two modes:
//   node tools/authoring/NAVA.update-Q2FY27.js --assumptions   re-derives data/raw/NAVA/research/assumptions.json from the
//       initiation's drivers (versions/2026-09-30-initiation.json) with the Q2FY27 revisions below (same formulas as
//       NAVA.build.js and NAVA.val.js; NAVA.build.js itself stays as the initiation's record and is not re-run).
//   node tools/authoring/NAVA.update-Q2FY27.js                 writes data/raw/NAVA/research/updates/Q2FY27.json, read by
//       public/update.html. New estimates, target and scenarios come from data/models/NAVA.json; old estimates are the
//       initiation's (history.json).
// Build: --assumptions -> node src/model.js NAVA -> this script -> node src/model.js NAVA
// Share count: no split or bonus since the 1:2 sub-division (record date 20-Jan-2025); paid-up capital ₹28.34 cr of ₹1 shares
// at 30-Sep-2026 (₹28.31 cr at Mar-26: RSU/ESOP allotments), so the model's 28.30 cr shares stand.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NAVA', 'research');
const FILE = path.join(RD, 'assumptions.json');
const DATE = '2026-11-13';
const r1 = v => Math.round(v * 10) / 10, r4 = x => Math.round(x * 1e4) / 1e4;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const I0 = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8')).assumptions;

// H1FY27 actuals (consolidated results filed 12-Nov-2026, ₹ lakh / 100): EBITDA before other income and ECL Q1 ₹522.1 cr +
// Q2 ₹475.4 cr; PBT ₹932.8 cr; tax ₹195.8 cr + minorities ₹143.6 cr; other income ₹140.2 cr; owners' PAT ₹592.7 cr.
const H1 = { ebitda: 522.1 + 475.4, pbt: 932.8, taxNci: 195.8 + 143.6, oi: 140.2, pat: 592.7, capex: 1615 };

function revise() {
  const Z0 = I0.zamBuild, B = JSON.parse(JSON.stringify(Z0)); delete B.rows;
  B.p1 = { revUsd: [266, 252, 282], margin: [49, 46, 48] };
  B.p2 = { ...Z0.p2, share: [0, 0.6, 1], cod: [0, 0.67, 1] };
  B.solar = { ...Z0.solar, tariffAdj: [0.88, 1, 1] };
  B.inp = { rev: [1340, 1250, 1250], eb: [710, 520, 500] };
  B.fap = { rev: [1100, 1190, 1250], margin: [5.5, 5.2, 5.3] };
  B.oth = { rev: [25, 47, 431], eb: [-50, -25, 45] };
  const Y = I0.years, K = B.fx.map(f => f / 10);
  const zam = Y.map((_, i) => {
    const p1R = B.p1.revUsd[i] * K[i], p1E = p1R * B.p1.margin[i] / 100;
    const p2R = B.p2.fullRevUsd * B.p2.share[i] * K[i], p2E = p2R * B.p2.margin / 100;
    const sR = B.solar.fullRevUsd * B.solar.share[i] * B.solar.tariffAdj[i] * K[i], sE = sR * B.solar.margin / 100;
    return { p1R, p1E, p2R, p2E, sR, sE, rev: p1R + p2R + sR, eb: p1E + p2E + sE };
  });
  const capex = I0.capex; // unchanged: H1 cash capex ₹1,615 cr = 64% of FY27E ₹2,523 cr
  const intParts = Y.map((_, i) => ({ base: B.baseFinance, msel: B.debt.msel[i] * B.rate.msel / 100 * B.solar.share[i] * K[i], phase2: B.debt.phase2[i] * B.rate.phase2 / 100 * B.p2.cod[i] * K[i], sugar: B.debt.sugar[i] * B.rate.sugar / 100 * K[i] }));
  const interest = intParts.map(p => Math.round(p.base + p.msel + p.phase2 + p.sugar));
  const otherIncome = [Math.round(H1.oi + 2 * 40), I0.otherIncome[1], I0.otherIncome[2]];
  const ebitda = Y.map((_, i) => zam[i].eb + B.inp.eb[i] + B.fap.rev[i] * B.fap.margin[i] / 100 + B.oth.eb[i]);
  let gb = B.gb0;
  const taxBuild = Y.map((_, i) => {
    const open = gb; gb += capex[i]; const dep = B.depRate / 100 * (open + gb) / 2;
    const pbt = ebitda[i] - dep + otherIncome[i] - interest[i];
    const Z = B.zam, z = zam[i];
    const p1Pbt = z.p1E + Z.oiUsd * K[i] - Z.daP1Usd * K[i];
    const p2Pbt = z.p2E - Z.daP2Usd * B.p2.cod[i] * K[i] - intParts[i].phase2;
    const sPbt = z.sE - Z.daSolarUsd * B.solar.share[i] * K[i] - intParts[i].msel;
    const mining = Z.miningPbtUsd * K[i];
    const zTax = (p1Pbt - mining) * Z.taxP1Power / 100 + mining * Z.taxNew / 100 + Math.max(0, p2Pbt) * Z.taxNew / 100 + Math.max(0, sPbt) * Z.taxNew / 100;
    const zPbt = p1Pbt + p2Pbt + sPbt, zPat = zPbt - zTax, nci = zPat * B.nci / 100;
    const restPbt = pbt - zPbt, restTax = restPbt * B.india.tax / 100 + B.india.upstreamDivUsd * K[i] * B.india.tax / 100;
    const tax = zTax + restTax, rate = (tax + nci) / pbt * 100;
    // FY27E: H1 as reported (tax + minorities 36.4% of PBT, after Q1's ₹25 cr kwacha DTL charge and Q2's deferred-tax credit),
    // H2 at the formula rate.
    const blended = i === 0 ? (H1.taxNci + rate / 100 * (pbt - H1.pbt)) / pbt * 100 : rate;
    return { dep, pbt, zPbt, zTax, zPat, nci, restPbt, restTax, tax, formulaRate: rate, rate: blended };
  });
  return { B, zam, capex, intParts, interest, otherIncome, ebitda, taxBuild };
}

const WHY = {
  zam: 'Q2FY27: Maamba Phase I PLF 91.6% (Q1 89.3%); MEL revenue US$68.7 m, H1 US$134.0 m incl. ~US$4 m of other income; tariff +4.1% from 1-Sep-2026 (annual US-CPI indexation, CEO on the 12-Nov call; we had +1.6% a year). Phase I FY27E US$266 m at 49% (H1 operating margin ~48% after a forex loss on capital advances; H2 ~50% on the new tariff), FY28E US$252 m at 46% (major overhauls of both units from ~May-2027, ~2 months each: half of the ~1/6 of a year\'s availability lost taken as lost revenue, plus overhaul cost), FY29E US$282 m at 48%. Phase II: full commissioning July-2027 (was units ~Jun/Sep-2027), 80%+ PLF within 2-3 months: 60% of a year\'s output in FY28E (was 50%), interest expensed from ~Aug-2027 (67% of FY28E, was 60%); margin kept at 40% (the CEO\'s "EBITDA will be similar to Phase I" would need a ~60% margin at the 9.5 US cents/kWh PPA and conflicts with the ~15% return on equity guided earlier). Solar: commissioned end-Sep-2026 (88 MW by 12-Nov, 100 MW by end-Nov) at a first-year emergency tariff of US$0.09/kWh, ~US$18.5 m a year on ~205 GWh vs the US$20-22 m guided: FY27E revenue × 0.88.',
  inp: 'Q2FY27: India residual EBITDA ~₹194 cr (Q1 ~₹216 cr) = consolidated EBITDA before other income and ECL less MEL\'s operating EBITDA (US$ less ~US$2 m a quarter of other income, × ~₹95/US$), ferro alloys and others: H1 ~₹410 cr against our ₹450 cr for the whole year. IEX prices +40% YoY (CEO), PLF 82.8% (Q2FY26 65.7%), lower coal costs; NBEIL\'s surplus sold bilaterally to May-2027. FY27E ₹710 cr (H2 ₹150 cr a quarter as winter prices ease), FY28E ₹520 cr, FY29E ₹500 cr as merchant prices fade with new solar capacity (was ₹450 / 460 / 470 cr). Residual revenue H1 ~₹700 cr: FY27E ₹1,340 cr, ₹1,250 cr after.',
  fap: 'Q2FY27: ferro-alloy revenue ₹266 cr (H1 ₹523 cr, −8% YoY); H1 segment EBITDA ~6.3% (segment result + ~₹2.5 cr a quarter of depreciation); Odisha silico-manganese restarted Aug-2026. FY27E ₹1,100 cr at 5.5% (was ₹1,250 cr at 5.2%); FY28-29E +8% / +5% from the lower base.',
  oth: 'Q2FY27: Others segment loss ₹28.4 cr (H1 ₹44.0 cr, after depreciation): avocado and sugar start-up costs are expensed, and healthcare moved to an associate (Vitalis) on 3-Sep-2026. EBITDA FY27E −₹50 cr (first avocado harvest Nov-2026 to Mar-2027), FY28E −₹25 cr (was 0 / 0); FY29E unchanged (sugar from Q4FY28; press release: commercial operations from FY2028-29).',
  oi: 'Q2FY27: H1 other income ₹140 cr incl. a ~₹45 cr fair-value gain at Nava Global on two restructured subsidiaries (CEO: it "will keep fluctuating"); liquidity ₹3,369 cr at 30-Sep-2026 (drawn Phase II and solar dollars earn ~4.5%, CFO). FY27E = H1 + ₹40 cr a quarter = ₹220 cr (was ₹164 cr); FY28-29E unchanged.',
  int: 'Q2FY27: H1 finance cost ₹6.0 cr (the ₹12 cr a year base); Phase II interest now expensed from ~Aug-2027 (67% of FY28E, was 60%); solar from Oct-2026 as before.',
};

function writeAssumptions() {
  const R = revise(), { B, zam, taxBuild } = R, Y = I0.years;
  const growth = (arr, base) => arr.map((x, i) => r4((x / (i ? arr[i - 1] : base) - 1) * 100));
  const fapEb = B.fap.rev.map((r, i) => r * B.fap.margin[i] / 100);
  const parts = { zam: [zam.map(z => z.rev), zam.map(z => z.eb)], inp: [B.inp.rev, B.inp.eb], fap: [B.fap.rev, fapEb], oth: [B.oth.rev, B.oth.eb] };
  const segments = I0.segments.map(s => ({ ...s, growth: growth(parts[s.key][0], s.base), marginPct: parts[s.key][0].map((r, i) => r4(parts[s.key][1][i] / r * 100)), _q2fy27Why: WHY[s.key] }));
  const zamSep = (zam[1].eb + zam[2].eb) / 2, znd = Math.round((290 + 61 - 40) * (B.fx[0] + B.fx[1]) / 2 / 10);
  const val = JSON.parse(JSON.stringify(I0.valuation));
  const nci = val.parts.find(p => /ZCCM/.test(p.name)), M = val.parts[0].multiple;
  const nciAdj = m => -Math.round(0.35 * (zamSep * m - znd));
  nci.adj = { base: nciAdj(M.base), bull: nciAdj(M.bull), bear: nciAdj(M.bear) };
  nci.metricLabel = `35% × (Zambia Sep-28E EBITDA ₹${n0(zamSep)} cr × the multiple − Zambia net debt ₹${n0(znd)} cr at Sep-27E)`;
  const tb = taxBuild.map(t => Object.fromEntries(Object.entries(t).map(([k, v]) => [k, r1(v)])));
  const A = {
    ...I0, asOf: DATE, segments,
    zamBuild: { ...B, rows: zam.map(z => Object.fromEntries(Object.entries(z).map(([k, v]) => [k, r1(v)]))) },
    _q2fy27Capex: `Capex unchanged: H1FY27 cash capex ₹${n0(H1.capex)} cr = ${Math.round(H1.capex / I0.capex[0] * 100)}% of FY27E ₹${n0(I0.capex[0])} cr; the CEO expects Phase II and solar payments to bunch in the next few months.`,
    otherIncome: R.otherIncome, oiBuild: [{ h1Actual: H1.oi, h2: 80 }, ...I0.oiBuild.slice(1)], _q2fy27OiWhy: WHY.oi,
    interest: R.interest, interestBuild: R.intParts.map(p => Object.fromEntries(Object.entries(p).map(([k, v]) => [k, Math.round(v)]))), _q2fy27InterestWhy: WHY.int,
    taxRate: taxBuild.map(t => r1(t.rate)), taxBuild: tb,
    _q2fy27TaxWhy: `Q2FY27: FY27E = H1 as reported (tax ₹195.8 cr + minorities ₹143.6 cr = ${r1(H1.taxNci / H1.pbt * 100)}% of PBT ₹932.8 cr, after Q2's ₹87.4 cr deferred-tax credit as the kwacha fell ~8% QoQ and Q1's ₹40.2 cr deferred charge) + H2 at the formula rate (${r1(taxBuild[0].formulaRate)}%) = ${r1(taxBuild[0].rate)}% (was ${I0.taxRate[0]}%); FY28-29E by the initiation's formula on the revised Zambia mix (${tb[1].rate}% / ${tb[2].rate}%, was ${I0.taxRate[1]}% / ${I0.taxRate[2]}%).`,
    valuation: val,
    _q2fy27ValWhy: `Method and multiples unchanged (5.5x Sep-28E EV/EBITDA on every operating part; P/E 6.5x and DCF as cross-checks): one quarter does not change the evidence behind Nava's own forward EV/EBITDA history. ZCCM-IH's 35% recomputed on the revised Zambia Sep-28E EBITDA ₹${n0(zamSep)} cr (was ₹1,944 cr).`,
  };
  fs.writeFileSync(FILE, JSON.stringify(A, null, 1));
  console.log(`assumptions.json -> asOf ${DATE}; EBITDA ${R.ebitda.map(Math.round).join(' / ')} (was ${I0.zamBuild.rows.map((z, i) => Math.round(z.eb + I0.zamBuild.inp.eb[i] + I0.zamBuild.fap.rev[i] * I0.zamBuild.fap.margin[i] / 100 + I0.zamBuild.oth.eb[i])).join(' / ')}); zam ${zam.map(z => Math.round(z.eb)).join('/')}; interest ${R.interest.join('/')}; OI ${R.otherIncome.join('/')}; tax+NCI ${tb.map(t => t.rate).join('/')}%; NCI adj ${JSON.stringify(nci.adj)}; PBT ${tb.map(t => Math.round(t.pbt)).join('/')}`);
}

if (process.argv.includes('--assumptions')) { writeAssumptions(); process.exit(0); }

const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NAVA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const FR = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'NAVA.json'), 'utf8')); // the initiation as published
const A = JSON.parse(fs.readFileSync(FILE, 'utf8'));
if (M.meta.asOf !== DATE) throw new Error(`NAVA model as-of is ${M.meta.asOf}; run --assumptions and node src/model.js NAVA first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];

// Sources (all public by the 13-Nov-2026 close). The call was held on 12-Nov-2026; its transcript was filed later and is
// cited for what was said on the call.
const SRC = {
  res: { t: 'Nava Ltd, unaudited consolidated and standalone results for the quarter and half year ended 30-Sep-2026, with segment report (board meeting 12-Nov-2026, 10:00-11:50 IST; filed with NSE/BSE)', url: 'https://www.navalimited.com/wp-content/uploads/2026/11/fs_pdf_03_2026-27_q2.pdf' },
  pr: { t: 'Nava Ltd press release, "Nava Reports Highest Quarterly Revenue of ₹1,252 Crore", 12-Nov-2026', url: 'https://www.navalimited.com/wp-content/uploads/2026/11/pr_pdf_02_2027_12nov2026.pdf' },
  ppt: { t: 'Nava Ltd investor presentation, Q2 & H1FY27 (filed with NSE/BSE on 12-Nov-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=badeb541-01f6-464a-bbc0-cefb1d0da877.pdf' },
  call: { t: 'Nava Ltd Q2FY27 earnings call, 12-Nov-2026 afternoon (hosted by ICICI Securities; transcript filed with NSE/BSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=70150be5-c3b7-4c87-a2e3-cf4788e9e95a.pdf' },
  bse: { t: 'BSE equity bhavcopy, 12-Nov-2026 and 13-Nov-2026 (results-day move; close cross-check)', url: 'https://www.bseindia.com/download/BhavCopy/Equity/BhavCopy_BSE_CM_0_0_0_20261113_F_0000.CSV' },
  scr: { t: 'Screener.in consolidated results and price series (13-Nov-2026 close)', url: 'https://www.screener.in/company/NAVA/consolidated/' },
  uni: { t: 'Univest, Nava Q2 FY27 results preview (updated 17-Sep-2026): "No verified analyst estimate ... is in the public domain"', url: 'https://univest.in/blogs/nava-q2-results-fy27-preview-date-expectations' },
};

// GAM's implied Q2 estimate: the initiation's FY27E less Q1FY27 actual, with solar taken out (initiation: ₹100.3 cr revenue,
// ₹85.2 cr EBITDA, ~₹20 cr owners' PAT, all from Oct-2026) and the rest spread evenly over Q2-Q4. Solar owners' PAT = (85.2
// EBITDA - 17.2 D&A - 24.0 interest) x 70% after tax x 65% = ₹20.0 cr. EBITDA is before other income and ECL write-backs.
const q1 = { rev: 1211.8, ebitda: 522.1, oi: 57.0, pat: 277.3, eps: 9.80, taxNci: (146.4 + 55.5) / 479.6 * 100 };
const est = { rev: (init.estimates.sales[0] - q1.rev - 100.3) / 3, ebitda: (init.estimates.ebitda[0] - q1.ebitda - 85.2) / 3, oi: (I0.otherIncome[0] - q1.oi) / 3, pat: (init.estimates.pat[0] - q1.pat - 20.0) / 3, taxNci: I0.taxRate[0] };
est.eps = est.pat / sh;
const act = { rev: 1252.3, ebitda: 475.4, oi: 83.2, pat: 315.4, eps: 11.14, taxNci: (49.4 + 88.0) / 453.2 * 100 };
const ly = { rev: 963.7, ebitda: 289.8, oi: 26.0, pat: 129.5, eps: 4.57, taxNci: (66.3 + 48.0) / 244.2 * 100 };
const mg = o => o.ebitda / o.rev * 100;
// One-offs in Q2: deferred-tax credit (tax at Q1's 25.3% before its ₹25.2 cr DTL charge = ₹114.7 cr vs ₹49.4 cr booked; 65%
// to owners if Zambian) and the ~₹45 cr fair-value gain (Nava Global, 100% owned).
const adjPat = act.pat - (0.2527 * 453.2 - 49.4) * 0.65 - 45;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA before other income, ex-ECL (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'Tax + minorities (% of PBT)', a: act.taxNci, e: est.taxNci, c: null, y: ly.taxNci, q: q1.taxNci, f: 'pct', bp: true, lowerBetter: true },
    { k: 'PAT, owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E less Q1FY27 actual, solar (all in H2) taken out and the rest spread evenly over Q2-Q4: revenue ₹${n0(est.rev)} cr, EBITDA ₹${n0(est.ebitda)} cr (${r1(mg(est))}%), owners' PAT ₹${n0(est.pat)} cr; tax + minorities at the FY27E rate. EBITDA is before other income and before ECL write-backs (₹2.2 cr in Q2, ₹4.4 cr in Q1, ₹25.5 cr in Q2FY26). PAT includes a ₹87.4 cr deferred-tax credit (kwacha) and a ~₹45 cr fair-value gain in other income; before them we estimate owners' PAT at ~₹${Math.round(adjPat / 10) * 10} cr. No consensus: no broker covers Nava.`,
  src: [SRC.res, SRC.ppt, SRC.uni],
};

// Segment report (₹ lakh / 100) and the presentation's operating tables: [label, Q2FY27, Q1FY27, Q2FY26].
const pc = (a, b) => r1((a / b - 1) * 100);
const segRev = [['Energy (India + Zambia power)', 993.6, 962.0, 739.2], ['Mining (Maamba coal)', 153.6, 127.8, 115.5], ['Ferro alloys', 266.2, 257.1, 276.9], ['Revenue from operations', 1252.3, 1211.8, 963.7]];
const vol = [['Maamba units sold (548 MU)', 548.1, 526.4, 478.0], ['Maamba coal sold outside (172 kt)', 171.6, 121.4, 115.4], ['India units sold incl. captive (664 MU)', 664, 679, 524], ['Silico-manganese sold (30,408 t)', 30408, 29133, 32110], ['Energy segment result (₹416 cr)', 415.85, 442.63, 275.58], ['Mining segment result (₹17 cr)', 17.13, 13.64, 17.67]];
const ops = {
  verticalsHead: 'Segment revenue, Q2FY27 (gross, ₹ cr)', geosHead: 'Volumes and segment results', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: segRev.map(s => [`${s[0]} (${n0(s[1])})`, pc(s[1], s[2]), pc(s[1], s[3])]),
  geos: vol.map(s => [s[0], pc(s[1], s[2]), pc(s[1], s[3])]),
  kpis: [
    ['Maamba PLF (%)', '91.6', '89.3', 'Q2FY26 80.1%; tariff +4.1% from 1-Sep-2026 (annual US-CPI indexation)'],
    ['MEL revenue / EBITDA (US$ m)', '68.7 / 33.1', '65.3 / 34.0', 'EBITDA incl. other income and ECL; after a forex loss on capital advances (kwacha −8% QoQ), freight and shutdown costs'],
    ['MEL PAT (US$ m)', '26.7', '16.7', 'Deferred-tax liability reversed as the kwacha fell; Q2FY26 US$12.9 m'],
    ['ZESCO overdue receivable (US$ m)', '13.1', '18.4', 'US$10.5 m collected in Nov-2026; US$2.6 m left by 12-Nov'],
    ['India average PLF, 414 MW (%)', '82.8', '85.4', 'Q2FY26 65.7%; Telangana 84.2%, Odisha 81.6% (a 60 MW unit in major maintenance), NBEIL 82.9%'],
    ['Silico-manganese output (t)', '30,484', '24,462', 'Odisha resumed production in Aug-2026'],
    ['Other income (₹ cr)', '83.2', '57.0', '~₹45 cr fair-value gain at Nava Global (two restructured subsidiaries); the rest interest'],
    ['Tax / of which deferred (₹ cr)', '49.4 / (87.4)', '146.4 / 40.2', 'Kwacha DTL reversal; tax + minorities 30% of PBT (Q1 42%)'],
    ['Borrowings / cash and investments (₹ cr)', '3,000 / 3,487', '2,221 / 3,524 (Mar-26)', 'Phase II and solar drawdowns; H1 capex ₹1,615 cr; minorities ₹2,182 cr'],
  ],
  src: [SRC.res, SRC.ppt],
};

const quotes = [
  ['Ashwin Devineni, MD & CEO', 'All I can say is for the first year, we are receiving an emergency tariff of USD0.09, which has commenced from September onwards. [100 MW solar]', 'call'],
  ['Ashwin Devineni, MD & CEO', 'In terms of the 300 megawatt power plant, the EBITDA will be similar to Phase I.', 'call'],
  ['Ashwin Devineni, MD & CEO', 'When Phase II goes live, we will also start taking down Phase I for its major overhaul maintenance, unit by unit ... Each shutdown for each unit takes about two months.', 'call'],
  ['B. Srinivasa Rao, CFO', 'Zambia Kwacha depreciated by 8% when compared to the previous quarter ... certain capital advances have resulted into forex losses impacting the operational margin.', 'call'],
  ['Ashwin Devineni, MD & CEO', 'The IEX rates itself grew at a percentage of 40% over the corresponding year last year ... we have concluded, through bilateral contracts up until May, most of the available surplus. [NBEIL]', 'call'],
  ['Ashwin Devineni, MD & CEO', 'Part of that other income consists of fair market value gain at the Singapore company level ... The amount is about INR45 crores.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count (owners' profit).
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const Z0 = I0.zamBuild, Z1 = A.zamBuild;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT, owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Maamba Phase I revenue (US$ m)', Z0.p1.revUsd, Z1.p1.revUsd],
    ['Maamba Phase I EBITDA margin (%)', Z0.p1.margin, Z1.p1.margin],
    ['Phase II output (% of a full year)', Z0.p2.share.map(s => s * 100), Z1.p2.share.map(s => s * 100)],
    ['India power, services, corporate EBITDA (₹ cr)', Z0.inp.eb, Z1.inp.eb],
    ['Ferro-alloy revenue (₹ cr)', Z0.fap.rev, Z1.fap.rev],
    ['Agri and others EBITDA (₹ cr)', Z0.oth.eb, Z1.oth.eb],
    ['Tax + minorities (% of PBT)', I0.taxRate, A.taxRate],
  ],
};

const P = V.sotp.parts, P0 = FR.forecast.dcf.sotp.parts, ps = (arr, re) => arr.find(p => re.test(p.name));
const dPs = re => r1(ps(P, re).perShare - ps(P0, re).perShare);
const fx = A.zamBuild.fx, znd = (290 + 61 - 40) * (fx[0] + fx[1]) / 2 / 10;
const [pz, pi, pf, pa, pn, pm] = [/^Zambia/, /^India/, /^Ferro/, /^Avocado/, /net debt/, /ZCCM/].map(re => ps(P, re));
const impl = (M.price.last * sh - pa.value - pn.value - 0.35 * znd) / (0.65 * pz.metric + pi.metric + pf.metric);
const p2Up = (125 - A.zamBuild.p2.fullRevUsd * A.zamBuild.p2.margin / 100) * (A.zamBuild.p2.share[1] + A.zamBuild.p2.share[2]) / 2 * (fx[1] + fx[2]) / 20 * pz.mult * 0.65 / sh;
const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const chgE = i => Math.round((ne[i] / oe[i] - 1) * 100);
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'NAVA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-12', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Record quarter on Indian power and Maamba, flattered by one-offs. FY27E EPS +${chgE(0)}%, FY28-29E +${chgE(1)}-${chgE(2)}%; SELL retained`,
  verdict: `A clear beat: EBITDA before other income ₹${n0(act.ebitda)} cr vs our ₹${n0(est.ebitda)} cr path (+${Math.round((act.ebitda / est.ebitda - 1) * 100)}%), from Indian merchant power and Maamba's 92% PLF; owners' PAT ₹${n0(act.pat)} cr also carries a ₹87 cr deferred-tax credit and a ~₹45 cr fair-value gain. We raise FY27E EPS ${chgE(0)}% (mostly H1, already booked) but FY28-29E only ${chgE(1)}-${chgE(2)}%, as Phase I overhauls and Phase II interest arrive with Phase II; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% above it: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+30% YoY, +3% QoQ), ${Math.round((act.rev / est.rev - 1) * 100)}% above our path. Energy revenue +34% YoY: Maamba ran at 91.6% PLF (80.1% in Q2FY26, a maintenance quarter) with a 4.1% tariff step from 1-Sep; Indian plants at 82.8% (65.7%) with exchange prices ~40% higher YoY (CEO). Maamba's outside coal sales +41% QoQ; ferro alloys −4% YoY.`,
    `EBITDA before other income and credit-loss write-backs ₹${n0(act.ebitda)} cr (+64% YoY, −9% QoQ), margin ${mg(act).toFixed(1)}% vs our ${mg(est).toFixed(1)}%. India power, services and corporate made ~₹194 cr in the quarter (H1 ~₹410 cr against our ₹450 cr for FY27E). Margin fell ${Math.round(mg(q1) - mg(act))} pts QoQ: a forex loss on capital advances as the kwacha fell ~8%, freight and shutdown costs at Maamba, and a ₹28 cr loss in agri/others.`,
    `Owners' PAT ₹${n0(act.pat)} cr (+144% YoY) vs our ₹${n0(est.pat)} cr. Tax was ₹49 cr (a ₹87 cr deferred-tax credit on the kwacha) and other income ₹83 cr includes a ~₹45 cr fair-value gain; before both, owners' PAT was ~₹${Math.round(adjPat / 10) * 10} cr, still ~${Math.round((adjPat / est.pat - 1) * 100)}% above our path. ZESCO's overdue bill is down to US$2.6 m after US$10.5 m was collected in November.`,
    `What changed: Phase II full commissioning confirmed for July-2027 (we had units Jun/Sep-2027); solar on line at a first-year US$0.09/kWh emergency tariff; Phase I's two units go for ~2-month major overhauls from ~May-2027. We lift India power and Phase I, cut ferro alloys and agri; method and 5.5x Sep-28E EV/EBITDA unchanged.`,
  ],
  results, ops, quotes,
  view: [
    `The quarter supports the operating half of our case and leaves the valuation half intact. Maamba ran at 92% with a tariff step, ZESCO paid, and Indian merchant power had a strong half. But the beat sits in businesses we already value at 5.5x, and reported profit again moved on the kwacha: a ₹40 cr deferred-tax charge in Q1, an ₹87 cr credit and a forex loss in Q2. The initiation's point that reported profit is not the signal holds in both directions.`,
    `Estimates: India power, services and corporate goes to ₹${n0(A.zamBuild.inp.eb[0])} cr of EBITDA in FY27E (H2 ₹150 cr a quarter; was ₹450 cr) and ₹${A.zamBuild.inp.eb.slice(1).map(n0).join(' / ')} cr in FY28-29E as merchant prices fade with new solar capacity. Phase I gets the tariff step (US$266 m at 49% in FY27E) but drops to US$252 m at 46% in FY28E for the overhauls, the same year Phase II starts (now 60% of FY28E) and its interest stops being capitalised. Ferro alloys (₹1,100 cr at 5.5%) and the agri start-ups (EBITDA −₹50 / −25 cr in FY27-28E) are cut. EPS: ₹${ne.map(r1).join(' / ')} (was ₹${oe.map(r1).join(' / ')}); FY28E dips because H1FY27's one-offs and strong merchant prices do not repeat.`,
    `The CEO said Phase II's EBITDA "will be similar to Phase I". At the 9.5 US cents/kWh PPA and ~US$190 m of revenue that needs a ~60% margin, against the ~15% equity return guided earlier and our 40% (~US$76 m). We keep 40% until Phase II runs. If it earns like Phase I (~US$125 m), the target rises by ~₹${Math.round(p2Up / 5) * 5} to ~₹${Math.round((V.tp + p2Up) / 10) * 10}: still below the price. At ₹${n0(M.price.last)} the stock prices ~${r1(impl)}x Sep-28E EBITDA (7.3x at initiation) against Nava's own 5.5x median, so it needs both a Phase I-like Phase II and the post-2024 multiple to hold.`,
  ],
  valuation: {
    rows: [
      ['Sum of the parts (primary)', `Zambia (100%): ${pz.mult}x Sep-28E EBITDA ₹${n0(pz.metric)} cr`, r1(pz.perShare)],
      ['India power, services, corporate', `${pi.mult}x Sep-28E EBITDA ₹${n0(pi.metric)} cr`, r1(pi.perShare)],
      ['Ferro alloys', `${pf.mult}x Sep-28E EBITDA ₹${n0(pf.metric)} cr`, r1(pf.perShare)],
      ['Agri at cost; net cash Sep-27E', `₹${n0(pa.value)} cr; ₹${n0(pn.value)} cr`, r1(pa.perShare + pn.perShare)],
      ['Less ZCCM-IH\'s 35% of Zambia', `35% × (Zambia at ${pz.mult}x − ₹${n0(znd)} cr net debt)`, r1(pm.perShare)],
      ['SOTP = target', 'Rounded to ₹10', V.tp],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.wacc)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and multiple (5.5x Sep-28E EV/EBITDA on every operating part: Nava's own one-year-forward median since Apr-2021 × the power peers' five-year move): one quarter does not change that evidence. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}): Zambia ${dPs(/^Zambia/) >= 0 ? '+' : '−'}₹${Math.abs(dPs(/^Zambia/))}, India +₹${dPs(/^India/)}, net debt +₹${dPs(/net debt/)}, ferro alloys −₹${Math.abs(dPs(/^Ferro/))} and ZCCM-IH −₹${Math.abs(dPs(/ZCCM/))} a share. The stock rose 5.2% on 12-Nov (BSE ₹544.85 to ₹573.25) as the results came out during trading, and closed at ₹${n0(M.price.last)} on 13-Nov, ${Math.abs(Math.round(V.upside))}% above our target.`,
    scen: [['Bear', SC.bear.tp, '4x: Phase II slips six months, Phase I margin to ~45%, merchant prices fall back'], ['Base', V.tp, '5.5x Sep-28E EBITDA'], ['Bull', SC.bull.tp, '8.5x: Phase II at Phase I margins, merchant prices hold, the post-2024 multiple']],
  },
  risks: [
    `Upside: Phase II earns "similar to Phase I" (CEO): ~US$125 m of EBITDA instead of our ~US$76 m would add ~₹${Math.round(p2Up / 5) * 5} a share.`,
    'Upside: Indian merchant prices stay at FY27 levels (we fade India EBITDA from ₹710 cr to ₹500-520 cr); a buyback or a higher payout (the board looks at "corporate actions").',
    'Downside: one buyer, ZESCO, for Phase I, Phase II and solar from FY28; the kwacha drives forex losses and deferred-tax swings in reported profit.',
    'Execution: Phase II (July-2027) overlaps Phase I\'s overhauls; sugar (US$200 m, Mar-2028), avocado, lithium and Côte d\'Ivoire manganese are new, unproven uses of cash.',
    'Capital allocation: cash kept for projects "in the concept stage" and possible acquisitions rather than returned.',
  ],
  estimates,
  keyFinNote: 'FY27E includes H1\'s ₹87 cr deferred-tax credit and ~₹45 cr fair-value gain; PAT and EPS are owners\' profit, after ZCCM-IH\'s 35% of Zambia.',
  asOfNote: 'Written with information public by the close on 13-Nov-2026: the 12-Nov-2026 results filing (consolidated and standalone, with segment report), press release, investor presentation and earnings call, results-day prices, and the 13-Nov closing price (Screener.in; BSE bhavcopy cross-check). No broker covers Nava, so there is no consensus.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`NAVA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${ne.map((v, i) => r1((v / oe[i] - 1) * 100)).join('/')}%; implied ${r1(impl)}x; P2 up ₹${r1(p2Up)}`);

// Deepak Fertilisers and Petrochemicals Q2FY27 (Jul-Sep 2026; March year-end) results update, dated 16-Nov-2026: the
// trading day after the 13-Nov-2026 results (board meeting 18:00-18:12 IST, after the close). Earnings call 16-Nov-2026
// (evening). Writes data/raw/DEEPAKFERT/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/DEEPAKFERT.json; old estimates are the initiation's (history.json); old segment detail is
// the frozen initiation model (public/frozen/DEEPAKFERT.json).
// Usage: node src/model.js DEEPAKFERT && node tools/authoring/DEEPAKFERT.update-Q2FY27.js && node src/model.js DEEPAKFERT
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'DEEPAKFERT', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'DEEPAKFERT.json'), 'utf8'));
const O = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'DEEPAKFERT.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-16';
if (M.meta.asOf !== DATE) throw new Error(`DEEPAKFERT model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = O.forecast.F, OA = O.research.assumptions, NA = M.research.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
// The 16-Nov-2026 close (Screener.in daily series). The engine's price file for 16-Nov has no DEEPAKFERT close yet (it
// shows the 13-Nov close of Rs1,261.80), so price and upside are set here from the actual close.
const PX = 1352.8, PX0 = 1261.8;
const upside = (V.tp / PX - 1) * 100;

// Sources (all public by the 16-Nov-2026 close, or held that day: the call).
const SRC = {
  res: { t: 'DFPCL outcome of board meeting, 13-Nov-2026: unaudited Q2FY27 standalone and consolidated results, segment results, press release and earnings presentation (filed with BSE/NSE after 18:12 IST)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=4aa8779a-6b19-4c80-b8fe-a466c058be77.pdf' },
  call: { t: 'DFPCL Q2 & H1 FY27 earnings call, 16-Nov-2026, evening (hosted by Systematix; transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=91c70783-0a27-4f1d-a054-559d6ef11b89.pdf' },
  nbs: { t: 'News On AIR: Cabinet approves NBS rates for Rabi 2026-27 (11-Nov-2026)', url: 'https://newsonair.gov.in/govt-approves-nutrient-based-subsidy-for-rabi-2026-27-to-ensure-affordable-fertilisers-for-farmers/' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income) and daily price series (13-Nov and 16-Nov-2026 closes)', url: 'https://www.screener.in/company/DEEPAKFERT/consolidated/' },
};

// GAM's implied Q2FY27 estimate: the path stated in the initiation (assumptions _why / _marginWhy, frozen model).
// Chemicals: rest of FY27E revenue (Rs7,399 cr less Q1 Rs1,882 cr) spread evenly; EBITDA "~34% for Q2-Q4 (Rs633 cr a
// quarter)". Fertilisers: rest of FY27E revenue (Rs6,289 cr less Q1 Rs1,367 cr) evenly, at Q1's ~4.6% EBITDA margin (the
// initiation put the catch-up in H2). Segment EBIT = EBITDA less a quarter of FY26 segment D&A (Chemicals Rs288 cr,
// Fertilisers Rs77 cr). Unallocated a quarter of Rs260 cr; other income a quarter of Rs30 cr; depreciation Rs105 cr and
// interest Rs105 cr (FY27E Rs430 cr less Q1 Rs95 cr less ~Rs115 cr a quarter in H2, both as stated); tax 25.5%.
const DC = 288.42 / 4, DF = 76.65 / 4;
const q1 = { rev: 3256.26, chemRev: 1881.7, chemEbit: 805.19, fertRev: 1366.94, fertEbit: 43.85, othRev: 7.62, ebitda: 651.37 + 94.79 + 105.19 - 5.95, fin: 94.79, pat: 490.04, eps: 38.82 };
const est = {};
est.chemRev = (OF.seg.chem.revenue[0] - q1.chemRev) / 3; est.chemEbitda = 633; est.chemEbit = est.chemEbitda - DC;
est.fertRev = (OF.seg.fert.revenue[0] - q1.fertRev) / 3; est.fertEbitda = est.fertRev * (q1.fertEbit + DF) / q1.fertRev; est.fertEbit = est.fertEbitda - DF;
est.othRev = (OF.seg.oth.revenue[0] - q1.othRev) / 3;
est.rev = est.chemRev + est.fertRev + est.othRev;
est.ebitda = est.chemEbitda + est.fertEbitda - OA.unallocated[0] / 4;
est.fin = OA.interest[0] - q1.fin - 2 * 115;
est.pat = (est.ebitda + OA.otherIncome[0] / 4 - 105 - est.fin) * (1 - 0.255); est.eps = est.pat / sh;
// Actuals (consolidated, Rs cr; results filing 13-Nov-2026). EBITDA = PBT + finance cost + D&A - other income.
const act = { rev: 3333.96, chemRev: 1831.73, chemEbit: 649.19, fertRev: 1494.35, fertEbit: 125.39, ebitda: 544.70 + 112.60 + 103.63 - 11.35, fin: 112.60, pat: 393.76, eps: 31.19 };
const y = { rev: 3005.83, chemRev: 1285.27, chemEbit: 284.20, fertRev: 1713.36, fertEbit: 157.17, ebitda: 309.52 + 74.78 + 106.33 - 26.99, fin: 74.78, pat: 214.02, eps: 16.89 };
const mg = (o, a = 'ebitda', b = 'rev') => o[a] / o[b] * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: y.rev, q: q1.rev, f: 'n0' },
    { k: 'Chemicals revenue (₹ cr)', a: act.chemRev, e: est.chemRev, c: null, y: y.chemRev, q: q1.chemRev, f: 'n0' },
    { k: 'Chemicals segment EBIT (₹ cr)', a: act.chemEbit, e: est.chemEbit, c: null, y: y.chemEbit, q: q1.chemEbit, f: 'n0' },
    { k: 'Chemicals EBIT margin (%)', a: mg(act, 'chemEbit', 'chemRev'), e: mg(est, 'chemEbit', 'chemRev'), c: null, y: mg(y, 'chemEbit', 'chemRev'), q: mg(q1, 'chemEbit', 'chemRev'), f: 'pct', bp: true },
    { k: 'Fertilisers revenue (₹ cr)', a: act.fertRev, e: est.fertRev, c: null, y: y.fertRev, q: q1.fertRev, f: 'n0' },
    { k: 'Fertilisers segment EBIT (₹ cr)', a: act.fertEbit, e: est.fertEbit, c: null, y: y.fertEbit, q: q1.fertEbit, f: 'n0' },
    { k: 'Fertilisers EBIT margin (%)', a: mg(act, 'fertEbit', 'fertRev'), e: mg(est, 'fertEbit', 'fertRev'), c: null, y: mg(y, 'fertEbit', 'fertRev'), q: mg(q1, 'fertEbit', 'fertRev'), f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: y.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(y), q: mg(q1), f: 'pct', bp: true },
    { k: 'Finance cost (₹ cr)', a: act.fin, e: est.fin, c: null, y: y.fin, q: q1.fin, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated. GAM est. = the quarterly path implied by the initiation: Chemicals the rest of FY27E revenue spread evenly with ₹633 cr of EBITDA a quarter (~34%), Fertilisers the rest of FY27E revenue at Q1's ~4.6% EBITDA margin (catch-up placed in H2), segment EBIT after a quarter of FY26 segment D&A (₹72 cr / ₹19 cr), unallocated ₹65 cr, depreciation ₹105 cr, finance cost ₹${n0(est.fin)} cr, tax 25.5%. Q2FY26 EPS on PAT attributable to owners (₹213.2 cr). No pre-results consensus was found: no poll or broker preview was published (coverage is thin).`,
  src: [SRC.res, SRC.scr],
};

// Operating metrics (earnings presentation and results filing). Growth in %, QoQ and YoY.
const g = (a, b) => (b ? r1((a / b - 1) * 100) : null);
const ops = {
  verticals: [
    ['TAN revenue (₹734 cr)', g(734, 904), g(734, 590)],
    ['TAN volume (126 kt)', -4, -8],
    ['Industrial chemicals revenue (₹592 cr)', g(592, 490), g(592, 479)],
    ['Nitric acid volume (80 kt)', 9, 14],
    ['IPA volume (17 kt; Q1 hit by propylene curtailment)', 303, 2],
    ['Ammonia sales, blasting and other (₹506 cr)', g(505.7, 487.7), g(505.7, 216.3)],
    ['Crop nutrition revenue (₹1,494 cr)', g(1494.35, 1366.94), g(1494.35, 1713.36)],
    ['ANP + Smartek volume (134 kt)', 5, -38],
    ['Croptek volume', -40, -29],
  ],
  geos: [
    ['Revenue, consolidated', g(act.rev, q1.rev), g(act.rev, y.rev)],
    ['EBITDA, consolidated', g(act.ebitda, q1.ebitda), g(act.ebitda, y.ebitda)],
    ['Chemicals segment EBIT', g(act.chemEbit, q1.chemEbit), g(act.chemEbit, y.chemEbit)],
    ['Fertilisers segment EBIT', g(act.fertEbit, q1.fertEbit), g(act.fertEbit, y.fertEbit)],
    ['Unallocable expenditure, net (₹119 cr)', g(118.75, 102.01), g(118.75, 56.73)],
    ['Finance cost', g(act.fin, q1.fin), g(act.fin, y.fin)],
    ['PAT, consolidated', g(act.pat, q1.pat), g(act.pat, y.pat)],
  ],
  verticalsHead: 'Business lines (Q2FY27)', geosHead: 'Profit and loss (Q2FY27)', cols: ['QoQ (%)', 'YoY (%)'],
  kpis: [
    ['TAN revenue per kg (₹)', '58.3', '69.5', 'Q2FY26 ~₹43. Utilisation 93%; B2C 16% of TAN revenue (14% a year ago); TAN export ban lifted in Oct-2026 (call)'],
    ['Ammonia, bulk FOB Middle East ($/t)', '621', '762', 'Q2FY26 $340 (company deck). Phosphoric acid CFR $1,700/t (Q1 $1,360; Q2FY26 $1,258)'],
    ['Capacity utilisation (%)', 'DNA 111, CNA 81, IPA 95', '', 'Crop nutrition: ANP 60%, NPK 35%'],
    ['Specialty + Croptek share of crop nutrition revenue (%)', '28', '', '28% a year ago; specialty volumes -55% QoQ (raw-material cost, Maharashtra specialty ban)'],
    ['Traded revenue (₹ cr): fertilisers / chemicals', '757 / 200', '165 / 101', 'Chemicals trading is ammonia (CFO); fertiliser trading fills the Kharif volume gap'],
    ['Inventory, consolidated (₹ cr)', '2,611 (Sep-26)', '1,738 (Mar-26)', '"Entirely" crop nutrition, built for Rabi after a soft Kharif (CFO); funded by payables and ₹814 cr of short-term debt'],
    ['Net debt (₹ cr, company)', '4,743', '4,824 (Mar-26)', 'Net debt/EBITDA 1.5x; H1 capex ₹774 cr; H1 operating cash flow ₹1,316 cr'],
    ['Gopalpur TAN / Dahej nitric acid', '~98% complete', 'COD Q4FY27', 'Guided for Q2FY27 at our initiation; 75% utilisation from start-up, within the ~₹4,650 cr budget'],
  ],
  src: [SRC.res, SRC.call],
};

const quotes = [
  ['Subhash Anand, President & CFO', 'The two key projects what we have, both Gopalpur and the Dahej, will start contributing in our earnings from Q4. So definitely one need to see some impact of cooling down, but there\'s a significant trigger of upside also visible in the near term.', 'call'],
  ['Subhash Anand, President & CFO', 'Not exactly 22%, but in a good range, it should be sustainable in a range.', 'call'],
  ['Subhash Anand, President & CFO', 'We do see Q3, Q4, we should start making a normal margins for fertilizer businesses.', 'call'],
  ['Subhash Anand, President & CFO', 'It is majorly, in fact, entirely it is a Crop Nutrition Business which is carrying an excess inventory', 'call'],
  ['Subhash Anand, President & CFO', 'the indirect cost which is sitting in corporate office, spending additional resources for projects definitely comes in this and then sits as a part of overall cost.', 'call'],
  ['Tarun Sinha, President, Technical Ammonium Nitrate', 'whenever any new entrant comes in or some supply point drops out of the market, there is initially a little bit of turbulence in the market', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const segM = (S, k) => S[k].adjEbitda.map((v, i) => r1(v / S[k].revenue[i] * 100));
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['TAN volume (kt)', [650, 880, 930], [571, 880, 930]],
    ['Chemicals revenue (₹ \'00 cr)', OF.seg.chem.revenue.map(v => r1(v / 100)), F.seg.chem.revenue.map(v => r1(v / 100))],
    ['Chemicals EBITDA margin (%)', segM(OF.seg, 'chem'), segM(F.seg, 'chem')],
    ['Fertilisers EBITDA margin (%)', segM(OF.seg, 'fert'), segM(F.seg, 'fert')],
    ['Unallocated costs (₹ cr)', OA.unallocated, NA.unallocated],
    ['Finance cost (₹ cr)', OA.interest, NA.interest],
  ],
};

const blend = k => V.blend.methods.find(m => m.key === k);
const pe = blend('pe'), dcf = blend('dcf'), so = blend('sotp');
const P = V.sotp.parts, part = re => P.find(p => re.test(p.name));
const OP = O.forecast.dcf.sotp.parts, opart = re => OP.find(p => re.test(p.name));
const dCorp = part(/corporate/).perShare - opart(/corporate/).perShare, dDebt = part(/net debt/).perShare - opart(/net debt/).perShare;
const holdMult = (1285 * sh - (V.sotp.equity - part(/^Chemicals/).value)) / part(/^Chemicals/).metric;
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const ch = i => r1((ne[i] / oe[i] - 1) * 100);
const pv = (a, e) => Math.round((a / e - 1) * 100);
const out = {
  symbol: 'DEEPAKFERT', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-13', price: PX, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `A record H1 on Equinor gas and war-time ammonia, but the projects slip to Q4 and head-office costs jump. FY28-29E EPS cut ${Math.abs(Math.round(ch(2)))}-${Math.abs(Math.round(ch(1)))}%, SELL retained`,
  verdict: `A clear beat on our path (EBITDA +${pv(act.ebitda, est.ebitda)}%, PAT +${pv(act.pat, est.pat)}%): Chemicals held a ~39% EBITDA margin and Fertilisers earned an 8.4% EBIT margin in a washed-out Kharif. But Gopalpur and Dahej slip again, to Q4FY27, and unallocated costs are up ~70% YoY. FY27E EPS +${ch(0)}%, FY28-29E ${ch(1)}% / ${ch(2)}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). After a 7% jump on 16-Nov to ₹${n0(PX)}, the stock is ${Math.abs(Math.round(upside))}% above our target: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+11% YoY, +2% QoQ) was ${Math.abs(pv(act.rev, est.rev))}% below our path on fertiliser volumes; EBITDA ₹${n0(act.ebitda)} cr (+62% YoY; margin ${r1(mg(act))}%) beat our ₹${n0(est.ebitda)} cr and PAT ₹${n0(act.pat)} cr (+84% YoY) our ₹${n0(est.pat)} cr. H1 PAT of ₹884 cr is already ~64% of our initiation FY27E. No pre-results consensus was published.`,
    'Chemicals: segment EBIT ₹649 cr (Q1 ₹805 cr), a ~39% EBITDA margin against our 34% path. TAN revenue +24% YoY to ₹734 cr at ~₹58/kg (Q1 ~₹70) on 126 kt (-8% YoY: monsoon, export ban); industrial chemicals +24% on IPA prices and nitric acid volumes (+14%). Ammonia (ME FOB) fell to $621/t from $762/t, still ~80% above a year ago.',
    'Fertilisers: revenue -13% YoY (ANP/Smartek volumes -38% on deficient rain and short phosphoric acid), yet segment EBIT rose to ₹125 cr (8.4%) from ₹44 cr in Q1 as prices and subsidy outran costs. Inventory rose ~₹870 cr in H1, "entirely" crop nutrition (CFO), carried on payables and short-term debt.',
    'What changed: both projects (~98% complete) now start in Q4FY27, their fourth slip (the Q2FY27 date at our initiation already followed three); unallocated costs ran at ~₹212 cr in H1 against ₹248 cr in all of FY26. We raise FY27E Chemicals and Fertiliser margins by 100 bp each, cut FY27E TAN volume to 571 kt (was 650 kt) and lift corporate costs and interest. Method and multiples unchanged.',
  ],
  results, ops, quotes,
  keyFinNote: `EBITDA = Screener operating profit, before other income. FY27E depreciation (₹${n0(F.dep[0])} cr) includes a full year of Gopalpur and Dahej, which start in Q4: on start dates it would be ~₹440 cr and FY27E EPS ~₹9.5 higher.`,
  view: [
    'The initiation\'s SELL rested on Q1FY27 being a war-time windfall in Chemicals that would fade as ammonia and TAN prices eased, while the share price treated it as permanent. Q2 shows the fade under way, but slower than we assumed: ammonia fell 18% QoQ, TAN revenue per kg ~16%, and Chemicals EBIT 19%, yet the margin (~39% EBITDA) stayed well above our 34% path, helped by Equinor gas, IPA prices and more B2C sales. Management calls the gains "structural" and expects margins to stay "in a good range", while conceding "some impact of cooling down".',
    `Projects and FY27E: Gopalpur (TAN, 376 ktpa) and Dahej (nitric acid, 450 ktpa) were guided for Q2FY27 when we initiated; both are ~98% complete with trial runs under way and are now due in Q4FY27, at 75% utilisation from start-up (CFO). We cut FY27E TAN volume to ~571 kt but raise Chemicals revenue to ₹${n0(F.seg.chem.revenue[0])} cr (+43%) on the stronger H1 and IPA, with a 38.5% margin (H2 ~₹660 cr of EBITDA a quarter, ~8% below Q2). Fertilisers FY27E margin rises to 6.5% (H1 ~7.3%, H2 ~6%, inside the 5-7% "normal" range the CFO gave), helped by the Rabi NBS rates approved on 11-Nov (outlay +64%). FY27E EPS ₹${ne[0].toFixed(1)} (was ₹${oe[0].toFixed(1)}).`,
    `What we cut: unallocated costs. On the initiation's definition they were ~₹94 cr in Q1 and ~₹118 cr in Q2 (₹212 cr in H1 vs ₹248 cr in FY26); group employee cost rose 44% YoY and the CFO tied part of the rise to project overheads at head office. We now carry ₹420 cr in FY27E and ₹340-355 cr in FY28-29E (was ₹260-280 cr), assuming half the step-up ends with the projects. Finance cost (₹113 cr in Q2, with project interest still capitalised) rises to ₹440 / 420 cr in FY27-28E. Segment EBITDA for FY28-29E is unchanged, so EPS falls to ₹${ne[1].toFixed(1)} / ₹${ne[2].toFixed(1)} (${ch(1)}% / ${ch(2)}%).`,
    'Balance sheet: net debt fell to ₹4,743 cr (Mar-26: ₹4,824 cr; 1.5x EBITDA) despite ₹774 cr of H1 capex, as payables rose with the fertiliser stock (H1 operating cash flow ₹1,316 cr). That support reverses when Rabi stock is sold and suppliers are paid. The CFO put the DMSL CCD holders\' share at ~3.5% (Emkay had assumed ~6-7%); our ₹619 cr deduction plus the ₹181 cr debt part (₹800 cr) equals 3.5% of a ~₹22,900 cr DMSL, so we keep it.',
  ],
  valuation: {
    rows: [
      ['Sum of the parts (primary)', `Chemicals ${part(/^Chemicals/).mult}x and Fertilisers ${part(/^Fertilisers/).mult}x Sep-28E EBITDA, less corporate costs (${part(/corporate/).mult}x), the CCD claim and net debt at Sep-27E`, Math.round(so.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ~${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiples (sum of the parts on Sep-28E EBITDA, the street's method; multiples derived at initiation from the stock's own forward EV/EBITDA history and the sector's de-rating) and roll nothing forward. The target falls to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}): higher corporate costs take ₹${Math.abs(Math.round(dCorp))} a share and net debt ₹${Math.abs(Math.round(dDebt))}; segment values are unchanged. It is ${Math.abs(Math.round(upside))}% below the 16-Nov-2026 close of ₹${PX.toLocaleString('en-IN', { minimumFractionDigits: 2 })}; the stock rose 7.2% that day (from ₹${PX0.toLocaleString('en-IN', { minimumFractionDigits: 2 })}) and is back at its initiation price after falling to ~₹1,100 in late October. HOLD would need ~${holdMult.toFixed(1)}x on Chemicals.`,
    scen: [['Bear', SC.bear.tp, '6x / 5x: pre-war spreads by FY28 (ammonia ~$400/t, TAN ~₹45/kg), slow Gopalpur ramp, subsidies lag'], ['Base', V.tp, 'Chemicals 7x, Fertilisers 6x Sep-28E EBITDA'], ['Bull', SC.bull.tp, '9x / 7x: spreads last into FY28 (ammonia ~$600/t, TAN ~₹55/kg), Gopalpur full in a year, Rabi subsidies keep pace']],
  },
  risks: [
    'Upside: war-time spreads last; post-monsoon demand, reopened TAN exports and the Equinor gas contract keep Chemicals margins near 38-39% into FY28.',
    'Upside: a fast ramp of Gopalpur and Dahej (75%, then 85%, then >95% per the CFO) and a DMSL or MAL listing that values the parts above our multiples.',
    'Downside: another project slip (Q4FY27 is the fifth date given) or a costly start-up; new domestic TAN capacity (a competitor began seeding the market in Q2) presses prices.',
    'Downside: corporate costs stay at H1\'s ~₹420 cr annual rate; interest rises when capitalisation stops; fertiliser working capital unwinds slowly.',
    'Fertilisers: phosphoric acid at $1,700/t, high channel stock and the Maharashtra specialty ban; subsidy that lags costs.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Nov-2026: the 13-Nov-2026 results filing (results, segment results, press release, earnings presentation), the 16-Nov-2026 earnings call (held that evening; transcript filed later), the 11-Nov-2026 Rabi NBS approval, and the 16-Nov closing price (Screener.in daily series). No pre-results consensus or post-results broker notes are used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`DEEPAKFERT Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${r1(act.ebitda)}/${act.pat}; EPS chg ${[0, 1, 2].map(ch)}; HOLD needs ${holdMult.toFixed(2)}x`);

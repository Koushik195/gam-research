// IPCALAB Q2FY27 results update (dated 6-Nov-2026, the trading day after the 5-Nov-2026 results and 16:00 IST call).
// Writes data/raw/IPCALAB/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/IPCALAB.json; old estimates are the initiation's (history.json events[0]); the initiation's
// FY27E depreciation, other income and interest come from the frozen initiation model (public/frozen/IPCALAB.json).
// Usage: node src/model.js IPCALAB && node tools/authoring/IPCALAB.update-Q2FY27.js && node src/model.js IPCALAB
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'IPCALAB', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'IPCALAB.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'IPCALAB.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`IPCALAB model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, FI = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 6-Nov-2026 close). BSE's announcement API refuses automated requests (HTTP 403), so the
// results filing and press release were not fetched; figures are as stated on the call, in Screener's quarterly table
// and in results-day reports. The call transcript was filed with BSE/NSE on 6-Nov-2026 at 17:22 IST.
const SRC = {
  call: { t: 'Ipca Q2FY27 earnings call, 5-Nov-2026 16:00 IST (A.K. Jain, MD; hosted by DAM Capital); transcript filed with BSE/NSE 6-Nov-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/02ca599e-302c-4a1b-bcee-6a9b427b516c.pdf' },
  scr: { t: 'Screener.in consolidated quarterly results (revenue, operating profit, other income incl. exceptional, EPS) and daily price series', url: 'https://www.screener.in/company/IPCALAB/consolidated/' },
  cai: { t: 'CompoundingAI, "Ipca Laboratories Q2 FY27 results analysis", 5-Nov-2026 (consolidated PAT ₹375.13 cr, ₹24.26 cr exceptional provision, standalone lines, H1 cash flow)', url: 'https://compoundingai.in/market-news/ipcalab-q2-fy27-results-analysis' },
  choice: { t: 'Choice Institutional Equities, Q2FY27 result update (ADD, TP ₹2,080), 6-Nov-2026, via Investment Guru India', url: 'https://investmentguruindia.com/newsdetail/-add-ipca-laboratories-ltd-for-the-target-rs-2-080-by-choice-institutional-equities-ltd541443' },
  pl: { t: 'PL Capital (Prabhudas Lilladher), Q2FY27 result update (BUY, TP ₹2,200, 30x Sep-28E P/E), 6-Nov-2026', url: 'https://www.plindia.com/pl-research/ipca-laboratories-ipca-in-q2fy27-result-update-growth-guidance-intact-buy/' },
  elara: { t: 'Elara Capital, Q2FY27 (REDUCE, TP ₹1,981), 6-Nov-2026, via Investment Guru India', url: 'https://investmentguruindia.com/newsdetail/reduce-ipca-laboratories-ltd-for-target-rs-1-981-by-elara-capital771712' },
};

// Q2FY27 actual vs our implied Q2 estimate. GAM's estimate is the path the initiation implied once Q1FY27 was known:
// revenue for Q2-Q4 = FY27E ₹10,938 cr less Q1 ₹2,788 cr = ₹8,150 cr, i.e. +11.1% on Q2-Q4FY26 (₹7,336 cr), applied to
// Q2FY26 (₹2,556 cr); EBITDA margin for Q2-Q4 = (FY27E EBITDA ₹2,494 cr less Q1 ₹670 cr) / ₹8,150 cr = 22.4% (Screener
// basis); other income, interest and depreciation = the initiation's FY27E less Q1, spread evenly over three quarters;
// tax plus minorities at the initiation's 29.8% engine rate (PAT to shareholders).
const q1 = { rev: 2788, ebitda: 670, oi: 25, int: 12, dep: 111, pat: 402, eps: 15.84 };
const q2fy26 = { rev: 2556, ebitda: 545, pat: 282.6, eps: 11.14 };
const g = (init.estimates.sales[0] - q1.rev) / (2556 + 2392 + 2388);
const est = { rev: q2fy26.rev * g };
est.ebitda = est.rev * (init.estimates.ebitda[0] - q1.ebitda) / (init.estimates.sales[0] - q1.rev);
est.oi = (FI.otherIncome[0] - q1.oi) / 3; est.int = (FI.interest[0] - q1.int) / 3; est.dep = (FI.dep[0] - q1.dep) / 3;
est.pbt = est.ebitda + est.oi - est.int - est.dep; est.pat = est.pbt * (1 - 0.2981); est.eps = est.pat / sh;
// Actual: Screener revenue and operating profit; reported PAT to owners ₹375.13 cr after a ₹24.26 cr exceptional
// provision (in Screener's other income of ₹1 cr); adjusted PAT adds it back after 26% tax (₹393 cr, Choice: ₹392.5 cr).
const act = { rev: 2910, ebitda: 673, patRep: 375.13, eps: 14.79 };
act.pat = act.patRep + 24.26 * 0.74; act.epsAdj = act.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Choice est.', 'Var. vs Choice', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: 2914, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: 2914 * 0.245, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: 24.5, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Adj. PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: 444.3, y: q2fy26.pat, q: q1.pat, f: 'n0', note: 'Adds back the ₹24.3 cr exceptional provision after tax' },
    { k: 'Reported PAT to owners (₹ cr)', a: act.patRep, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'Reported EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the path implied by the initiation after Q1: Q2-Q4 revenue +${r1((g - 1) * 100)}% YoY (FY27E ₹10,938 cr less Q1), EBITDA margin ${r1(mg(est))}% (FY27E EBITDA less Q1, Screener basis), the initiation's FY27E other income, interest and depreciation less Q1 spread over three quarters, tax plus minorities 29.8%. No published poll was found: the "Choice est." column is Choice Institutional Equities' pre-results estimate (Elara: results within 1-3% of its estimates). Screener basis (company EBITDA margin 22.97%); Q1FY27 EBITDA included a ₹31.7 cr forex gain (22.9% without it).`,
  src: [SRC.scr, SRC.cai, SRC.call, SRC.choice],
};

const ops = {
  // The page labels these tables "Industry vertical" / "Geography" with "QoQ CC / YoY CC" columns (TCS layout);
  // for Ipca they are business lines and generic-export markets, YoY growth in rupees (market growth in local terms where stated).
  verticals: [
    ['Domestic formulations (₹1,157 cr)', null, 13.5],
    ['  of which pain franchise (₹628 cr)', null, 15.7],
    ['Export formulations, standalone (₹653 cr)', null, 32.5],
    ['  ROW promotional branded (₹172 cr)', null, 18.6],
    ['  Generics ex-tenders (₹364 cr)', null, 35.8],
    ['  Institutional (anti-malarials)', null, 45],
    ['APIs (standalone)', null, 6],
    ['Consolidated revenue (₹2,910 cr)', 4.4, 13.8],
  ],
  geos: [
    ['Canada (generics)', null, 45],
    ['South Africa (generics)', null, 46],
    ['US (generics, Ipca + Unichem; US$)', null, 31],
    ['Australia/NZ (generics)', null, 24],
    ['Europe (generics)', null, 23],
    ['West Asia (branded, H1)', null, -3],
    ['ROW branded (H1, total)', null, 22],
  ],
  kpis: [
    ['EBITDA margin, consolidated (company, %)', '22.97', '22.88', '+129 bp YoY despite input, freight and energy costs'],
    ['EBITDA margin, standalone Ipca (%)', '26.6', '26.3', '+114 bp YoY (Q2FY26 25.46%); Q1 ex-forex'],
    ['Unichem EBITDA margin (%)', '~11.3', '~11', '~₹30 cr extra freight; air shipments ~25% of volume (5-6% before)'],
    ['Unichem gross margin (%)', '~58', '', '"1% or 2% here and there"'],
    ['US quarterly sales (US$ m)', 'Unichem 38.5; Ipca 5.8', '', 'Ipca\'s own US portfolio +74% in US$'],
    ['IQVIA rank / market share (MAT Sep-26)', '16 / 2.11%', '16 / 2.09%', 'Chronic +20% vs IPM ~17%; acute +11%'],
    ['Institutional sales, H1 (₹ cr)', '236', '', 'FY27 now ₹325-340 cr (guided ~₹300 cr)'],
    ['H1 operating cash flow / capex (₹ cr)', '573 / 443', '', 'FCF ₹131 cr; borrowings ₹626 cr; ~₹700 cr cash'],
    ['Exceptional item (₹ cr)', '(24.3)', '', 'Provision, in other income on Screener basis'],
  ],
  src: [SRC.call, SRC.cai, SRC.scr],
};

const quotes = [
  ['A.K. Jain, MD', 'Whatever guidelines we have given earlier, that will stand ... earlier quarter, we have given guidance that overall growth guidelines was almost around 12% to 13%, which was revised to 14% to 16%. So that would remain.'],
  ['A.K. Jain, MD', 'Every year, we should be improving by almost around 1% to 1.25% of EBITDA on a consolidated basis. And Ipca EBITDA will grow by almost around 1.5% stand-alone EBITDA.'],
  ['A.K. Jain, MD', 'Volume-led growth may be almost around 8% to 9% and price growth may be around 4% to 4.5%.'],
  ['A.K. Jain, MD', 'From current INR1,500 crores of umbrella brand, we are looking similar kind of growth to continue for next 3, 4 years.'],
  ['A.K. Jain, MD', 'If situation normalizes, the margins can move up. But if your freight and all these cost -- energy costs and it remains high, maybe it may remain between 11% to 13% kind of thing, EBITDA margin.'],
  ['A.K. Jain, MD', 'Maybe it may become INR325 crores, INR330 crores, INR340 crores. But overall, we don\'t expect this business to grow significantly. It may come down also next year.'],
].map(([who, text]) => ({ who, text, src: SRC.call.t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const epsChg = i => r1((ne[i] / oe[i] - 1) * 100);
const IA = { growth: { domForm: [12.5, 11.5, 11], expGeneric: [20, 14, 12], api: [15, 10, 10], subsidiaries: [14, 10, 10] } };
const G = A.businessLines.growth;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Domestic formulations growth (%)', IA.growth.domForm, G.domForm],
    ['Export generics growth (%)', IA.growth.expGeneric, G.expGeneric],
    ['APIs growth (%)', IA.growth.api, G.api],
    ['Subsidiaries growth (%)', IA.growth.subsidiaries, G.subsidiaries],
    ['Minorities (₹ cr)', [80, 103, 129], A.taxBuild.minorities],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'IPCALAB', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Exports and pain carry the quarter; freight caps Unichem. Estimates up 2-3%, HOLD retained',
  verdict: `A beat on our path (revenue +2%, EBITDA +6%, adjusted PAT +${Math.round((act.pat / est.pat - 1) * 100)}%), though below Choice's more bullish margin call. We raise FY27-29E EPS by ${epsChg(0)}% / ${epsChg(1)}% / ${epsChg(2)}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} that is ${Math.round(V.upside)}% upside: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+13.8% YoY, +4.4% QoQ) against our ₹${n0(est.rev)} cr: standalone export formulations +32% (generics ex-tenders +36%, institutional +45%, ROW branded +19%) and domestic formulations +14% (pain +16%, chronic ~20% vs IPM 17%). APIs only +6% and subsidiaries +4.5%.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (company 22.97%, +129 bp YoY) vs our ${r1(mg(est))}%; standalone 26.6%. Unichem held at ~11.3% because of ~₹30 cr of extra freight (air shipments ~25% of volume). Adjusted PAT to owners ₹${n0(act.pat)} cr (+${Math.round((act.pat / q2fy26.pat - 1) * 100)}% YoY); reported ₹375 cr after a ₹24.3 cr exceptional provision.`,
    'Guidance unchanged: FY27 growth 14-16% and consolidated EBITDA margin 22-23%; institutional sales to ₹325-340 cr (was ~₹300 cr) but may fall in FY28; consolidated margin +100-125 bp a year for 2-3 years. H1 growth was 17.1%, so the guidance implies H2 slows to roughly 11-15%.',
    `What changed: FY27E revenue +${r1((F.sales[0] / old.sales[0] - 1) * 100)}% (domestic, generics and branded up; APIs and subsidiaries down), margin +${Math.round((F.ebitda[0] / F.sales[0] - old.ebitda[0] / old.sales[0]) * 10000)} bp, Unichem's profit cut (lower minorities). Same 29x Sep-28E P/E; target ₹${n0(V.tp)}.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the initiation thesis on Ipca\'s own business and leaves the Unichem question open. Domestic formulations have now grown 13-14% for two quarters with 8-9% volume in the pain franchise, and the standalone margin rose to 26.6%: management\'s 1.5 pp a year standalone margin climb looks credible. Exports did better than we assumed: generics grew in every market (Europe +23%, US +31%, Canada +45%), and the institutional business will beat its guidance for a second time.',
    'What did not move: Unichem. Its margin (~11.3%) is at the bottom of the 11-13% band management now quotes while freight stays high, against our 12.5% for FY27E; we cut Unichem\'s profit by ₹15 cr a year, which lowers the minorities to ₹73 / 96 / 122 cr; Ipca\'s 52.67% share of the cut is ~₹8 cr a year. APIs were weak (+6%; export APIs down), and the subsidiaries line grew only 4.5%.',
    `Revenue: FY27E ₹${n0(F.sales[0])} cr (+${r1(A.revenueGrowth[0])}%; H2 about +11% as the institutional run-rate, the API slowdown and freight weigh), at the bottom of the unchanged 14-16% guidance. EBITDA margin ${r1(F.ebitda[0] / F.sales[0] * 100)}% / ${r1(F.ebitda[1] / F.sales[1] * 100)}% / ${r1(F.ebitda[2] / F.sales[2] * 100)}% for FY27-29E: up 20-30 bp but still slower than management's +100-125 bp a year, because freight and energy costs remain high and biosimilar spend will rise.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (29x Sep-28E EPS: Ipca's median one-year-forward P/E since the Unichem deal times the pharma peers' re-rating factor, set at initiation) and roll nothing forward; the quarter changes earnings, not the evidence for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 6-Nov-2026 close of ₹${n0(M.price.last)}: HOLD under the house rule. The stock closed ₹1,949.60 on 5-Nov (results day) and fell 0.4% on 6-Nov. Post-results street targets: Elara ₹1,981 (REDUCE), Choice ₹2,080 (ADD), PL Capital ₹2,200 (BUY, 30x Sep-28E); ours sits inside that range. The DCF (₹${n0(dcf.value)}) remains far below the price: the market is paying for growth well beyond our 15-year fade.`,
    scen: [['Bear', SC.bear.tp, '26.5x: freight stays high, Unichem margin stuck at 11%, institutional and API decline'], ['Base', V.tp, '29x Sep-28E'], ['Bull', SC.bull.tp, '34.5x: Unichem to mid-teens a year early, domestic 13%+, generics 20%+']],
  },
  risks: [
    'Freight and energy: air shipments and higher sea freight (~₹30 cr a quarter at Unichem) persist into FY28.',
    'Institutional anti-malarial tenders are lumpy; management says FY28 sales may fall from ₹325-340 cr.',
    'APIs: export APIs fell in Q2; Pisgah is still loss-making until FY28.',
    'USFDA status at key plants (Pithampur, Ratlam, Unichem Goa) gates the US ramp-up.',
    'Rupee appreciation would cut export growth (export formulations and APIs ~43% of standalone sales in FY26); price control (NLEM) on pain and anti-malarial brands.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results (figures as stated on the call and in Screener\'s quarterly table and results-day reports; the BSE filing itself could not be fetched), the 5-Nov earnings call (transcript filed 6-Nov), broker notes of 6-Nov, and the 6-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`IPCALAB Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} (${r1(mg(est))}%) PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${Math.round(act.pat)}; EPS chg ${[0, 1, 2].map(epsChg)}`);

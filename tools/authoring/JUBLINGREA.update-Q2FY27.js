// Jubilant Ingrevia Q2FY27 results update (dated 28-Oct-2026, the trading day after the 27-Oct-2026 results; board meeting,
// press release, presentation and the 17:00 IST earnings call all on 27-Oct). Writes data/raw/JUBLINGREA/research/updates/Q2FY27.json,
// read by public/update.html. New estimates, target and scenarios come from data/models/JUBLINGREA.json; old estimates are the
// initiation's (history.json), old drivers from the frozen initiation model (public/frozen/JUBLINGREA.json).
// Modelled on TCS.update-Q2FY27.js. Usage: node src/model.js JUBLINGREA && node tools/authoring/JUBLINGREA.update-Q2FY27.js && node src/model.js JUBLINGREA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JUBLINGREA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JUBLINGREA.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'JUBLINGREA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-28';
if (M.meta.asOf !== DATE) throw new Error(`JUBLINGREA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 28-Oct-2026 close). The transcript was filed with BSE/NSE later; quotes cite the call (27-Oct-2026).
const SRC = {
  pr: { t: 'Jubilant Ingrevia Q2FY27 press release and investor presentation, filed with BSE/NSE 27-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=990952cf-df08-4734-8e65-4061db8c53d9.pdf' },
  call: { t: 'Jubilant Ingrevia Q2 & H1 FY27 earnings call, 27-Oct-2026 17:00 IST (Deepak Jain, CEO & MD; Varun Gupta, CFO; transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c3ec55d3-4cab-4131-855a-0489d46f84a3.pdf' },
  pl: { t: 'PL Capital, Jubilant Ingrevia Q2FY27 result update, 27-Oct-2026 (HOLD, TP ₹649, SoTP; PL\'s Q2 estimate and the Bloomberg revenue consensus)', url: 'https://plindia.com/ResReport/JUBLINGR-27-10-26-PL.pdf' },
  prc: { t: 'Procurement Resource, acetic acid prices (CFR India, Kandla, FOB China) through September 2026, 19-Oct-2026', url: 'https://www.procurementresource.com/news-and-articles/vinegar-cost-base-lifts-as-acetic-acid-prices' },
  ech: { t: 'ECHEMI, "Acetic acid prices retreat from high levels" (China average 11 and 21-Oct-2026), 22-Oct-2026', url: 'https://www.echemi.com/cms/3287392.html' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit, excl. other income) and daily closing prices (NSE)', url: 'https://www.screener.in/company/JUBLINGREA/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the rest-of-year path the initiation stated after Q1FY27 actuals (assumptions _why notes):
// Specialty FY27E ₹1,937 cr x 1.15 with sequential growth each quarter from Q1's ₹533 cr; Nutrition FY27E ₹790 cr x 1.22 with Q2 at
// Q1's level ("prices may ease from end-Q2"); Intermediates FY27E ₹1,662 cr x 1.13 with Q2 at Q1's level ("strong H1, normalising H2").
// Segment margins = the FY27E segment EBITDA left after Q1 (27% / 14% / 6% for the year) over the revenue left; unallocated
// (₹125 cr - Q1 ₹33 cr)/3; other income, depreciation and finance cost = FY27E less Q1, over three; tax 25.5%.
const I = { sc: 1937 * 1.15, nhs: 790 * 1.22, ci: 1662 * 1.13 }, Q1 = { sc: 533, scE: 139, nhs: 243, nhsE: 36, ci: 524, ciE: 57, un: 33, oi: 10, dep: 51, int: 17 };
const FI = FZ.forecast.F;
let lo = 0, hi = 0.2; for (let k = 0; k < 60; k++) { const g = (lo + hi) / 2, s = [1, 2, 3].reduce((a, j) => a + Q1.sc * Math.pow(1 + g, j), 0); if (s > I.sc - Q1.sc) hi = g; else lo = g; }
const gSc = (lo + hi) / 2;
const est = { sc: Q1.sc * (1 + gSc), nhs: Q1.nhs, ci: Q1.ci };
est.scM = (I.sc * 0.27 - Q1.scE) / (I.sc - Q1.sc); est.nhsM = (I.nhs * 0.14 - Q1.nhsE) / (I.nhs - Q1.nhs); est.ciM = (I.ci * 0.06 - Q1.ciE) / (I.ci - Q1.ci);
est.scE = est.sc * est.scM; est.nhsE = est.nhs * est.nhsM; est.ciE = est.ci * est.ciM; est.un = (125 - Q1.un) / 3;
est.rev = est.sc + est.nhs + est.ci; est.ebitda = est.scE + est.nhsE + est.ciE - est.un;
est.pat = (est.ebitda + (FI.otherIncome[0] - Q1.oi) / 3 - (FI.dep[0] - Q1.dep) / 3 - (FI.interest[0] - Q1.int) / 3) * (1 - 0.255); est.eps = est.pat / sh;
// Actuals: segments from the presentation; group from Screener (operating EBITDA excl. other income); PAT as PL quotes it (₹ mn / 10).
const act = { rev: 1394, sc: 560, scE: 140, nhs: 270, nhsE: 39, ci: 563, ciE: 64, ebitda: 212, oi: 9, dep: 51, int: 23, pat: 111.4 };
const q1 = { rev: 1300, sc: 533, scE: 139, nhs: 243, nhsE: 36, ci: 524, ciE: 57, ebitda: 199, pat: 105.8 };
const ly = { rev: 1121, sc: 485, scE: 125, nhs: 181, nhsE: 21, ci: 455, ciE: 20, ebitda: 135, pat: 69.6 };
for (const o of [act, q1, ly]) o.eps = o.pat / sh;
const cons = { rev: 1320, ebitda: 203.9, pat: 108.6 }; // revenue: Bloomberg via PL; EBITDA and PAT: PL's pre-results estimate
const mg = (o, k = 'ebitda', r = 'rev') => o[k] / o[r] * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: '  Specialty Chemicals', a: act.sc, e: est.sc, c: null, y: ly.sc, q: q1.sc, f: 'n0' },
    { k: '  Nutrition & Health', a: act.nhs, e: est.nhs, c: null, y: ly.nhs, q: q1.nhs, f: 'n0' },
    { k: '  Chemical Intermediates', a: act.ci, e: est.ci, c: null, y: ly.ci, q: q1.ci, f: 'n0' },
    { k: 'EBITDA, excl. other income (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(cons), y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: '  Specialty margin (%)', a: mg(act, 'scE', 'sc'), e: est.scM * 100, c: null, y: mg(ly, 'scE', 'sc'), q: mg(q1, 'scE', 'sc'), f: 'pct', bp: true },
    { k: '  Nutrition margin (%)', a: mg(act, 'nhsE', 'nhs'), e: est.nhsM * 100, c: null, y: mg(ly, 'nhsE', 'nhs'), q: mg(q1, 'nhsE', 'nhs'), f: 'pct', bp: true },
    { k: '  Intermediates margin (%)', a: mg(act, 'ciE', 'ci'), e: est.ciM * 100, c: null, y: mg(ly, 'ciE', 'ci'), q: mg(q1, 'ciE', 'ci'), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: cons.pat / sh, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the rest-of-year path stated at initiation, after Q1: Specialty ₹${n0(est.sc)} cr (+${r1(gSc * 100)}% QoQ) at ${r1(est.scM * 100)}%, Nutrition and Intermediates at Q1 revenue with margins of ${r1(est.nhsM * 100)}% and ${r1(est.ciM * 100)}% (the 6% FY27E Intermediates margin left only ${r1(est.ciM * 100)}% for Q2-Q4), unallocated ₹${r1(est.un)} cr, tax 25.5%. Segment margins are before unallocated costs (company basis). Consensus: revenue = Bloomberg; EBITDA and PAT = PL Capital's pre-results estimate (both as quoted by PL on 27-Oct-2026). EPS on 15.93 cr shares (reported basic EPS ₹7.1 uses shares net of the ESOP trust).`,
  src: [SRC.pr, SRC.scr, SRC.pl],
};

// Operating metrics. The page's two growth tables are headed "Industry vertical" / "Geography" (TCS layout): here they carry segment
// revenue and segment EBITDA growth (ABB precedent).
const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [['Specialty Chemicals revenue', g(act.sc, q1.sc), g(act.sc, ly.sc)], ['Nutrition & Health revenue', g(act.nhs, q1.nhs), g(act.nhs, ly.nhs)], ['Chemical Intermediates revenue', g(act.ci, q1.ci), g(act.ci, ly.ci)], ['Revenue from operations', g(act.rev, q1.rev), g(act.rev, ly.rev)]],
  geos: [['Specialty Chemicals EBITDA', g(act.scE, q1.scE), g(act.scE, ly.scE)], ['Nutrition & Health EBITDA', g(act.nhsE, q1.nhsE), g(act.nhsE, ly.nhsE)], ['Chemical Intermediates EBITDA', g(act.ciE, q1.ciE), g(act.ciE, ly.ciE)], ['EBITDA, excl. other income', g(act.ebitda, q1.ebitda), g(act.ebitda, ly.ebitda)]],
  kpis: [
    ['Specialty Chemicals: revenue / EBITDA (₹ cr)', '560 / 140', '533 / 139', `Margin 25.0% (26.1%), lowest in eight quarters: Fine Chemicals and CDMO volumes and prices up, pyridine prices soft (agro, Chinese overcapacity)`],
    ['Nutrition & Health: revenue / EBITDA (₹ cr)', '270 / 39', '243 / 36', 'Margin 14.4% (14.8%): niacinamide volumes +double digits (food, cosmetic grade); feed-grade B3 prices softer in the last weeks'],
    ['Chemical Intermediates: revenue / EBITDA (₹ cr)', '563 / 64', '524 / 57', 'Margin 11.4% (Q2FY26 4.4%). H1 EBITDA ₹121 cr vs our FY27E ₹113 cr and the ~₹100 cr guide'],
    ['Acetic acid, CFR India (US$/kg)', '~0.65', '', 'Up ~9% through September (FOB China ~0.54); China average down 9% from 11 to 21-Oct (ECHEMI)'],
    ['Company EBITDA incl. other income (₹ cr)', '221', '209', 'H1 ₹431 cr; FY27 guide ₹750-800 cr kept, "closer to the upper end"'],
    ['Agro-CDMO (innovator, US$300 mn+ contract)', 'First lot delivered', 'Part of volume paused', 'Volumes beyond the first lot: scenarios to be concluded "within next few weeks"'],
    ['Other confirmed CDMO molecules', '25+ (~₹1,500 cr peak)', '25+', 'At least one-third of peak revenue in FY27; ~₹2,000 cr with the big contract'],
    ['Capex, H1FY27 (₹ cr)', '~120', '', '"At least ₹400-500 cr" a year; Gajraula MPP "in next few months"'],
    ['Finance cost / depreciation (₹ cr)', '23 / 51', '17 / 51', 'Up 85% YoY: interest no longer capitalised on the CDMO plant (since March)'],
    ['ZettaOne (electronics design and manufacturing)', '40% for ₹189 cr', '', 'FY26 revenue ₹99 cr; 60-70% growth expected in FY27 at mid-teen EBITDA; agreement signed, not closed'],
  ],
  src: [SRC.pr, SRC.call, SRC.prc, SRC.ech],
};

const quotes = [
  ['Deepak Jain, CEO & MD', 'Given the strong performance in the first half of the year, we should hopefully be closer to the upper end of the guidance we have given for the year.', 'call'],
  ['Deepak Jain, CEO & MD', 'We expect some uplift starting to happen only from early part of next calendar year ... and hope to get a big blip in FY28 from that opportunity.', 'call'],
  ['Deepak Jain, CEO & MD', 'The first lot that we received as an order from the customer that has been delivered ... We are very close to concluding what the way forward would be.', 'call'],
  ['Deepak Jain, CEO & MD', 'Our aspiration is to continue to grow our specialty chemical portfolio at 20% to 25% year on year on a multi-year CAGR basis.', 'call'],
  ['Deepak Jain, CEO & MD', '... except for maybe vitamin B3 where we have seen some decline in the last few weeks which may linger into Q3.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json; drivers from the frozen 30-Sep model's assumptions), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OA = FZ.research.assumptions, os = k => OA.segments.find(s => s.key === k), ns = k => A.segments.find(s => s.key === k);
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
    ['Specialty revenue growth (%)', os('sc').growth, ns('sc').growth],
    ['Specialty margin (%)', os('sc').marginPct, ns('sc').marginPct],
    ['Nutrition revenue growth (%)', os('nhs').growth, ns('nhs').growth],
    ['Intermediates revenue growth (%)', os('ci').growth, ns('ci').growth],
    ['Intermediates margin (%)', os('ci').marginPct, ns('ci').marginPct],
    ['Finance cost (₹ cr)', OA.interest, A.interest],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const chgs = ne.map((v, i) => (v / oe[i] - 1) * 100), pcs = v => `${v >= 0 ? '+' : '−'}${Math.abs(r1(v)).toFixed(1)}%`;
const h2q = (F.ebitda[0] - q1.ebitda - act.ebitda) / 2, coE = F.ebitda[0] + F.otherIncome[0];
const comm = (q1.nhsE + act.nhsE + q1.ciE + act.ciE) / (q1.scE + act.scE + q1.nhsE + act.nhsE + q1.ciE + act.ciE) * 100;
const out = {
  symbol: 'JUBLINGREA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Acetyls and vitamins beat again while Specialty margins slip to 25%. FY27E EPS up 4%, FY28-29E trimmed; HOLD retained',
  verdict: '',
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+24% YoY, +7% QoQ), ${Math.round((act.rev / est.rev - 1) * 100)}% above our path and ${Math.round((act.rev / cons.rev - 1) * 100)}% above the Bloomberg consensus. Operating EBITDA ₹${act.ebitda} cr (${r1(mg(act))}% margin) beat our ₹${n0(est.ebitda)} cr (${r1(mg(est))}%) by ${Math.round((act.ebitda / est.ebitda - 1) * 100)}% and PL's estimate by ${Math.round((act.ebitda / cons.ebitda - 1) * 100)}%; PAT ₹${n0(act.pat)} cr (+60% YoY) was ${Math.round((act.pat / est.pat - 1) * 100)}% above ours and ${Math.round((act.pat / cons.pat - 1) * 100)}% above PL's.`,
    `The beat came from the commodity half again. Chemical Intermediates earned ₹${act.ciE} cr (11.4% margin) against our ₹${n0(est.ciE)} cr as acetic-acid-linked prices rose; Nutrition revenue grew 50% YoY on niacinamide volumes. Specialty Chemicals, the part that should compound, grew revenue 16% but EBITDA only 12% (₹${act.scE} cr): its margin fell to 25.0%, the lowest in eight quarters and below our 27%.`,
    'CDMO: the agro innovator\'s first lot (paused in Q1) has been delivered, but volumes beyond it are still being negotiated; the other 25+ confirmed molecules (~₹1,500 cr peak) should give a third of that in FY27. H1 capex ~₹120 cr, Gajraula MPP due in a few months, and a ₹189 cr cash deal for 40% of ZettaOne (electronics). FY27 EBITDA guide ₹750-800 cr kept, "closer to the upper end".',
    `What changed: FY27E EPS ${pcs(chgs[0])} (Intermediates margin 9.5% from 6%, Nutrition +28%), FY28E ${pcs(chgs[1])} and FY29E ${pcs(chgs[2])} (Specialty margin cut 100 bp and 50 bp, finance cost up ~₹20 cr a year, partly offset by European acetyl share gains). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}) on the same 21x Sep-28E P/E; the stock fell 5.9% on 28-Oct.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation said Q1's jump came from acetyl and vitamin prices and that Specialty was flat; Q2 repeats the pattern. Nutrition and Intermediates earned ${Math.round(comm)}% of H1 segment EBITDA (25% in FY26), and Intermediates' H1 EBITDA (₹121 cr) already exceeds our full-year ₹113 cr. Specialty grew, but its margin has slipped from 26.9% (Q4FY26) to 26.1% and 25.0% as pyridine prices stay soft; management's 20-25% Specialty growth is a multi-year aim, and H1 EBITDA grew 10%.`,
    'Acetic acid: prices rose through September (CFR India ~US$0.65/kg, +9%; Kandla ~US$0.82/kg); Chinese prices peaked in early October, then the China average fell 9% between 11 and 21-Oct as methanol eased and new capacity started. Against that, a European acetic-anhydride competitor closed in mid-September: Jubilant holds high-teens share in Europe, wants to double it and expects the gain from early CY27, if the plants stay shut. We take Intermediates to 9.5% margin in FY27E (H2 ~7.5%) and 7.5% / 7% in FY28-29E (was 6%), still far below H1\'s 11%.',
    `Specialty: we cut FY27E growth to 13.5% (H1 +13.5%) and margins to 25.5% / 26.5% / 27.5% (was 27% / 27.5% / 28%). The agro-CDMO contract is the swing factor: an analyst asked how the receivable is protected after the innovator secured its credit lines, and management said its risk is "fully protected" but gave no volumes. Nutrition grows 28% in FY27E (was 22%) with the margin unchanged at 14%, as B3 feed prices ease into Q3.`,
    `Net: FY27E operating EBITDA ₹${n0(F.ebitda[0])} cr, or ₹${n0(coE)} cr with other income on the company's definition, the top of the ₹750-800 cr guide; H2 implies ~₹${n0(h2q)} cr a quarter against ₹${act.ebitda} cr in Q2, so we assume part of the acetyl and B3 gains reverse. Finance cost rises to ₹85 / 90 / 85 cr (Q2: ₹23 cr), more than the small EBITDA upgrade in FY28-29E. ZettaOne (associate once closed) is not in our numbers.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${(Math.round(pe.metric * 100) / 100).toFixed(2)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, less net debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (21x P/E on Sep-28E EPS, derived at initiation from the stock's own one-year-forward P/E since April 2021 and the specialty-chemical peers' five-year de-rating): four weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 28-Oct-2026 close of ₹${M.price.last.toLocaleString('en-IN')}: HOLD. The stock fell 5.9% on 28-Oct from ₹630.40 (27-Oct) and is 9% below the initiation price. PL Capital (HOLD, ₹649, SoTP) implies 23x Sep-28E. The DCF (₹${n0(dcf.value)}) still supports much less than the price.`,
    scen: [['Bear', SC.bear.tp, '19x: the innovator cuts volumes, pyridine and B3 fall, acetic acid normalises fast'], ['Base', V.tp, '21x Sep-28E'], ['Bull', SC.bull.tp, '30x: CDMO at full volume, MPP fills, European share gains hold acetyl margins']],
  },
  risks: [
    'Agro-CDMO contract: volumes after the first lot are unknown; a cut, or weaker terms than the "full protection" described, would remove much of Specialty\'s growth.',
    'Acetyls: acetic-acid prices fall faster (new Chinese capacity) or the European competitor restarts, taking Intermediates back to FY26\'s 4% margin.',
    'Pyridine prices under Chinese overcapacity and B3 feed prices in Q3 keep pressing Specialty and Nutrition margins.',
    'Capital: ₹400-500 cr capex a year plus the ₹189 cr ZettaOne stake (outside the core chemistry) with ROCE near 10-13%; finance cost is already rising.',
    'Upside: acetyl margins stay near 11% on the European closure, or the CDMO contract is confirmed at full volume, would lift FY28E EPS 10%+.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 28-Oct-2026: the 27-Oct-2026 results, press release and presentation, the 27-Oct-2026 earnings call, PL Capital\'s 27-Oct-2026 result note (its pre-results estimate and the Bloomberg revenue consensus), acetic-acid price reports of 19 and 22-Oct-2026, and the 28-Oct closing price (Screener.in daily series, NSE). No other pre-results poll was found.',
  sources: Object.values(SRC),
};
out.verdict = `A clear beat (EBITDA ${Math.round((act.ebitda / est.ebitda - 1) * 100)}% above our path), but from acetyls and vitamins, not Specialty. We raise FY27E EPS by ${r1(chgs[0])}% and trim FY28-29E by ${Math.abs(r1(chgs[2]))}-${Math.abs(r1(chgs[1]))}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${M.price.last.toLocaleString('en-IN')} that is ${Math.round(V.upside)}% upside: ${rating}${rating === prev.rating ? ' retained' : ` (was ${prev.rating})`}.`;
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`JUBLINGREA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${r1(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${chgs.map(r1).join(' / ')}`);

// GLENMARK Q2FY27 results update (dated 6-Nov-2026, the trading day after the 5-Nov-2026 results and call).
// Writes data/raw/GLENMARK/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/GLENMARK.json; old estimates from history.json (initiation event).
// Usage: node src/model.js GLENMARK && node tools/authoring/GLENMARK.update-Q2FY27.js && node src/model.js GLENMARK
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GLENMARK', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GLENMARK.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`GLENMARK model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 6-Nov-2026). Glenmark filed the presentation with NSE/BSE at 17:23 IST on
// 5-Nov-2026; the call followed that evening (transcript filed later: we cite the call date and a same-morning summary).
const SRC = {
  ppt: { t: 'Glenmark Q2FY27 investor presentation, filed with NSE/BSE 5-Nov-2026 (17:23 IST)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=e993915f-b2eb-47b7-bb87-3a0e190a4b46.pdf' },
  pr: { t: 'Glenmark Q2FY27 press release, as carried by Equity Bulls (6-Nov-2026, 07:11 IST)', url: 'https://www.equitybulls.com/news/378631/glenmark-pharmaceuticals-announces-q2-fy27-results' },
  call: { t: 'Glenmark Q2FY27 earnings call, 5-Nov-2026 (summary: Sovrenn concall notes, 6-Nov-2026 10:27 IST)', url: 'https://www.sovrenn.com/concall-summary/glenmark-pharmaceuticals' },
  dsij: { t: 'DSIJ, 6-Nov-2026 14:30 IST (India secondary sales, market rank, price)', url: 'https://insights.dsij.in/dsijarticledetail/glenmarks-core-businesses-gain-momentum-as-q2-reported-revenue-falls-on-licensing-base-effect-60346' },
  vent: { t: 'Ventura Securities news, 6-Nov-2026 (adjusted PAT, Humana settlement, guidance retained)', url: 'https://www.venturasecurities.com/news/stocks/glenmark-shares-rebound-despite-57-q2-profit-fall-fy27-view-intact/' },
  scr: { t: 'Screener.in quarterly results (consolidated) and 6-Nov-2026 close', url: 'https://www.screener.in/company/GLENMARK/consolidated/' },
};

// GAM's implied Q2 estimate = the initiation's FY27E path (assumptions.businessLines, 30-Sep-2026):
//  India: (FY27E Rs5,399 cr - Q1 Rs1,432 cr) / 3 (Q2FY26 base was cut by GST destocking, so no YoY path);
//  North America core: (FY27E US$420mn - Q1 US$98.6mn) / 3 x Rs95, plus deferred ISB 2001 income US$17.5mn x Rs95;
//  Europe and emerging markets: Q2FY26 x (1 + FY27E growth 9% / 18%), keeping seasonality; other revenue FY27E / 4;
//  EBITDA at the FY27E reported margin of 21.0% (core 17.8% plus ~Rs665 cr deferred income on Rs16,954 cr);
//  adjusted PAT = (EBITDA - D&A 701/4 - finance cost 215/4 + other income 240/4) x (1 - 26%).
const FX = 95, defInc = 17.5 * FX / 10;
const est = { india: (5399 - 1432) / 3, na: (420 - 98.6) / 3 * FX / 10 + defInc, eu: 746.0 * 1.09, em: 658.5 * 1.18, oth: 50 / 4 };
est.rev = est.india + est.na + est.eu + est.em + est.oth; est.ebitda = est.rev * 0.2103;
est.pat = (est.ebitda - 701 / 4 - 215 / 4 + 240 / 4) * 0.74; est.eps = est.pat / sh;
// Actuals: presentation (regions, Rs mn / 10), Screener (P&L). Adjusted PAT before ~Rs284 cr pre-tax exceptional items.
const act = { rev: 4247.3, india: 1327.4, na: 1208.9, eu: 792.0, em: 876.9, ebitda: 863.8, pat: 485.2, patR: 263.8, eps: 485.2 / sh, epsR: 9.35 };
const q1 = { rev: 4018.5, india: 1432.1, na: 1097.4, eu: 747.2, em: 730.4, ebitda: 804.8, pat: 483, patR: 483, eps: 17.11, epsR: 17.11 };
const yo = { rev: 6046.9, india: 165.1, na: 4465.6, eu: 746.0, em: 658.5, ebitda: 2359.6, pat: 610.4, patR: 610.4, eps: 21.63, epsR: 21.63 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yo.rev, q: q1.rev, f: 'n0', note: 'Q2FY26 includes ₹3,670 cr of ISB 2001 upfront income' },
    { k: 'India (₹ cr)', a: act.india, e: est.india, c: null, y: yo.india, q: q1.india, f: 'n0' },
    { k: 'North America (₹ cr)', a: act.na, e: est.na, c: null, y: yo.na, q: q1.na, f: 'n0' },
    { k: 'Europe (₹ cr)', a: act.eu, e: est.eu, c: null, y: yo.eu, q: q1.eu, f: 'n0' },
    { k: 'Emerging markets (₹ cr)', a: act.em, e: est.em, c: null, y: yo.em, q: q1.em, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yo.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yo), q: mg(q1), f: 'pct', bp: true },
    { k: 'Adj. PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yo.pat, q: q1.pat, f: 'n0' },
    { k: 'Reported PAT (₹ cr)', a: act.patR, e: null, c: null, y: yo.patR, q: q1.patR, f: 'n0' },
    { k: 'Adj. EPS (₹)', a: act.eps, e: est.eps, c: null, y: yo.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarter implied by the initiation's FY27E build: India (FY27E less Q1)/3; North America core (US$420mn less Q1 US$98.6mn)/3 at ₹95 plus US$17.5mn deferred ISB 2001 income; Europe and EM at Q2FY26 x FY27E growth (+9% / +18%); EBITDA at the FY27E reported margin of 21.0%; adj. PAT after D&A, finance cost and other income at FY27E/4 and 26% tax. No pre-results consensus found. Q2FY26 India (₹165 cr) was cut by GST-driven destocking and Q2FY26 includes the ISB 2001 upfront, so YoY lines are not meaningful (like-for-like: India ~14%, NA core ~31%, group ~20%). Q2FY27 adj. PAT excludes ~₹284 cr pre-tax (~₹221 cr post-tax) of exceptional items incl. the US$15.3mn Humana settlement.`,
  src: [SRC.ppt, SRC.pr, SRC.scr, SRC.vent],
};

const naCoreQ2 = act.na - 17.5 * 95.57 / 10, naCoreQ1 = q1.na - 165.5;
const ops = {
  // The page labels these tables "Industry vertical" / "Geography" with "QoQ CC / YoY CC" columns (TCS layout);
  // for Glenmark they hold reported-rupee growth by region (left) and like-for-like / core growth (right).
  verticals: [['India (reported ₹)', -7.3, 704.2], ['North America (reported ₹)', 10.2, -72.9], ['Europe (₹)', 6.0, 6.2], ['Emerging markets (₹)', 20.1, 33.2], ['Consolidated (reported ₹)', 5.7, -29.8]],
  geos: [['India, like-for-like', -7.3, 14.0], ['North America core (ex ISB 2001)', r1((naCoreQ2 / naCoreQ1 - 1) * 100), 31.0], ['Group, like-for-like', 5.7, 20.0], ['H1: India like-for-like', null, 15.0], ['H1: North America core', null, 25.0], ['H1: Emerging markets', null, 30.6]],
  kpis: [
    ['North America core revenue (₹ cr)', n0(naCoreQ2), n0(naCoreQ1), `~US$${Math.round(naCoreQ2 * 10 / 95.57)}mn (Q1 US$98.6mn); deferred ISB 2001 income ~₹167 cr`],
    ['R&D (₹ cr)', '345', '–', '8.1% of revenue, including IGI (ISB 2001, ISB 2301)'],
    ['Adj. PAT margin (%)', '11.4', '12.0', 'Reported PAT ₹264 cr after exceptional items'],
    ['India secondary sales growth (%)', '16.7', '–', 'Indian pharma market 13.8%; Glenmark rank 13, share 2.4%'],
    ['US launches in the quarter', '4', '–', 'Incl. Fluticasone nasal spray (Rx); EIRs for Monroe and Goa'],
    ['Ryaltris markets', '58', '–', 'Brazil launched; ~10 more launches due; secondary sales >30% YoY'],
    ['Capex (₹ cr)', '262', '–', '~₹170 cr tangible, ~₹92 cr intangibles (call)'],
    ['Litigation cash paid, H1 (₹ cr)', '~520', '–', 'From provisions; gross debt to reach zero by end-FY27 (call)'],
    ['Exceptional items (₹ cr, pre-tax)', '~284', '–', 'Incl. US$15.3mn Humana/Landmark settlement, "not an admission of liability"'],
  ],
  src: [SRC.ppt, SRC.call, SRC.dsij, SRC.scr],
};

const quotes = [
  ['Glenn Saldanha, Chairman & MD', 'Q2 demonstrated the strength and resilience of Glenmark\'s base business. We remain on track to deliver our FY27 guidance with continued growth in India, a strong recovery in North America supported by multiple launches, and robust performance across Emerging Markets.', 'ppt'],
  ['Glenn Saldanha, Chairman & MD', 'Our partnered innovative oncology pipeline is advancing toward commercialization with the first launch expected by the end of FY27.', 'ppt'],
  ['Glenn Saldanha, Chairman & MD', 'IGI continues to advance its multispecific oncology pipeline with Phase 1 ISB 2001 data selected for oral presentation at the 2026 American Society of Hematology (ASH) Annual Meeting.', 'ppt'],
  ['Company, investor presentation (North America)', 'Launching additional products from Monroe in the upcoming quarters.', 'ppt'],
  ['Management, earnings call (as summarised)', 'Emerging markets growth of 15-20% is expected to be a consistent minimum for the next few years; gross debt to reach zero by the end of FY27, with H2 cash generation of Rs400-800 cr.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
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
    ['North America core (US$ mn)', [420, 460, 490], [425, 465, 495]],
    ['Emerging markets growth (%)', [18, 14, 13], [24, 15, 13]],
    ['Core EBITDA margin (%)', [17.8, 19.0, 19.8], F.ebitda.map((e, i) => r1(e / F.sales[i] * 100))],
    ['Other income (₹ cr)', [240, 250, 260], [170, 250, 260]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = r1(V.upside);
const out = {
  symbol: 'GLENMARK', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Emerging markets and US launches carry the quarter; margin still short of guidance. Estimates broadly unchanged, SELL retained',
  verdict: `A revenue beat (+${r1((act.rev / est.rev - 1) * 100)}% vs our path) at in-line EBITDA; adj. PAT ${r1(Math.abs(act.pat / est.pat - 1) * 100)}% below us on thin other income. We cut FY27E EPS ${r1(Math.abs(ne[0] / oe[0] - 1) * 100)}% and raise FY28-29E +${r1((ne[1] / oe[1] - 1) * 100)}% / +${r1((ne[2] / oe[2] - 1) * 100)}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). The stock rose 4.4% to ₹${n0(M.price.last)} on 6-Nov and prices in ISB 2001 upside we do not value: ${Math.abs(Math.round(up))}% downside, SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+5.7% QoQ; −29.8% YoY against the ISB 2001 upfront; ~20% like-for-like), ${r1((act.rev / est.rev - 1) * 100)}% above our path. Emerging markets ₹877 cr (+33.2%) did most of the work; North America core grew ~31% YoY (four launches) and India ~14% like-for-like; Europe +6.2% was light.`,
    `EBITDA ₹${n0(act.ebitda)} cr matched our ₹${n0(est.ebitda)} cr, but at 20.3% the margin is below both our 21.0% path and the 21-22% guidance; H1 is 20.2%, ~16.8% on a core basis. Adj. PAT ₹${n0(act.pat)} cr (our ₹${n0(est.pat)} cr): other income was ~nil. Reported PAT ₹264 cr after ~₹284 cr of exceptional items (incl. the US$15.3mn Humana settlement).`,
    'Guidance kept (₹17,000-18,000 cr revenue, 21-22% EBITDA margin); management now calls 15-20% EM growth a floor, expects zero gross debt by end-FY27 and the first partnered oncology launch by end-FY27. ISB 2001 Phase 1 data go to ASH 2026 as an oral presentation.',
    `What changed: EM growth up to 24% (FY27E), North America core up US$5mn a year, core margin trimmed 30 bp to 17.5% for FY27E, other income cut. Net: FY27E EPS (${r1(Math.abs(ne[0] / oe[0] - 1) * 100)}%), FY28-29E +${r1((ne[1] / oe[1] - 1) * 100)}% / +${r1((ne[2] / oe[2] - 1) * 100)}%. The 22x Sep-28E P/E is unchanged; at ₹${n0(M.price.last)} the stock trades at ~${r1(M.price.last / pe.metric)}x our Sep-28E EPS.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the operating half of the initiation: the base business is recovering after the FY26 India destocking, and emerging markets (Ryaltris, Russia dermatology, MEA) are growing faster than we modelled. North America is back to growth on respiratory launches, with Monroe injectables still ahead of us. Nothing in the quarter is a negative surprise on revenue.',
    `Our disagreement with the market is about price, not direction. On reported numbers the margin is still below the 21-22% guidance after two quarters, and about 3.5 pp of the reported margin is non-cash deferred ISB 2001 income that ends in Mar-2028; on our core numbers FY29E EPS is ₹${r1(ne[2])}, so the ₹${n0(M.price.last)} close is ~${r1(M.price.last / ne[1])}x FY28E and ~${r1(M.price.last / ne[2])}x FY29E core EPS against a 20x median forward P/E since 2021. The stock has re-rated on the ISB 2001 optionality (ASH data, AbbVie milestones), which we do not value; it is the bull case, not the base.`,
    'Estimate changes are small: emerging markets to 24% / 15% / 13% growth (was 18 / 14 / 13), North America core US$425 / 465 / 495mn (was 420 / 460 / 490), FY27E core EBITDA margin 17.5% (was 17.8%; FY28-29E unchanged at 19.0% / 19.8%) and FY27E other income ₹170 cr (was ₹240 cr). Revenue rises 1.4-1.6% a year; FY27E EPS falls on margin and other income, FY28-29E rise ~2%.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E core EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E core EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `Method and multiple unchanged (22x Sep-28E core EPS: Glenmark's 20.2x median one-year-forward P/E since Apr-2021 times the pharma sector factor; no separate value for ISB 2001). Five weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(up))}% below the 6-Nov-2026 close of ₹${n0(M.price.last)}; the stock is up 11% since our initiation (₹${n0(prev.price)}).`,
    scen: [['Bear', SC.bear.tp, '17.5x: US launches slip, another India channel disruption, core margin 16-17%'], ['Base', V.tp, '22x Sep-28E core EPS'], ['Bull', SC.bull.tp, '34.5x: 13-15% growth, US respiratory and oncology launches land, margin ~23%']],
  },
  risks: [
    'Upside: ISB 2001 milestones or royalties from AbbVie (not in our numbers), or a second IGI out-licensing deal.',
    'Upside: faster Monroe injectable and US respiratory approvals; emerging markets sustaining 25-30% growth.',
    'Downside: US litigation and antitrust settlements (another ~₹284 cr of exceptional items this quarter); USFDA compliance at Indore and other sites.',
    'Margin: freight and API costs, oncology launch spending and IGI R&D keep the core margin near 17%.',
    'Currency: rouble and Latin American currencies (EM is ~21% of revenue); rupee strength against the dollar.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results, investor presentation and earnings call, results-day news, and the 6-Nov closing price (Screener.in). No pre-results consensus was found; core estimates exclude ISB 2001 licensing income, as at initiation.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`GLENMARK Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} vs ${act.rev}; est EBITDA ${Math.round(est.ebitda)} vs ${act.ebitda}; est adj PAT ${Math.round(est.pat)} vs ${act.pat}`);

// Vedanta Aluminium Metal (VAML) Q2FY27 results update (dated 29-Oct-2026, the trading day after the 28-Oct-2026 results).
// Writes data/raw/VAML/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/VAML.json; old estimates are the initiation's (history.json). Usage:
//   node src/model.js VAML && node tools/authoring/VAML.update-Q2FY27.js && node src/model.js VAML
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'VAML', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'VAML.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`VAML model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const SHARES = 391.04; // crore shares

// Sources (all public by the 29-Oct-2026 close). Started by Team B (22-Dec), reviewed and finished by Team A (23-Dec).
const SRC = {
  pr: { t: 'VAML Q2FY27 press release and earnings presentation, filed with BSE/NSE 28-Oct-2026 (board meeting ended 15:12 IST)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=60afa6b5-ed29-4067-ab63-4256e4f3dda5.pdf' },
  call: { t: 'VAML Q2FY27 earnings call, 28-Oct-2026 17:00 IST (transcript later posted on the company website)', url: 'https://d1rbiogke1jwo5.cloudfront.net/wp-content/uploads/2026/11/Transcript_Earnings-Call-Q2FY27.pdf' },
  bt1: { t: 'Business Today, 28-Oct-2026 15:44 IST (results)', url: 'https://www.businesstoday.in/markets/stocks/story/vedanta-aluminium-q2-results-net-profit-more-than-doubles-to-rs-5167-crore-debt-falls-564307-2026-10-28' },
  bt2: { t: 'Business Today, 29-Oct-2026 12:28 IST (post-results broker targets ₹365-550)', url: 'https://www.businesstoday.in/markets/stocks/story/vedanta-aluminium-shares-vaml-falls-post-q2-but-analysts-see-up-to-58-upside-564475-2026-10-29' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closes', url: 'https://www.screener.in/company/VAML/consolidated/' },
  lme: { t: 'AlCircle, 28-Oct-2026 (LME aluminium cash US$3,077.5/t, 3-month US$3,062/t on 27-Oct)', url: 'https://www.alcircle.com/news/lme-aluminium-price-rallies-3-078-t-as-asian-ref-price-hits-1-5-surge-on-october-27-121719' },
};

// GAM's Q2 estimate = the path stated at initiation (assumptions alBuild._why): Jharsuguda (1,850 - 464) / 3 = 462 kt;
// BALCO old lines ~147 kt + ~48 kt from potline 3 on the ramp to ~270 kt in FY27 = 195 kt; revenue per tonne
// (Screener basis) = LME 3,250 less the hedge loss on 270 kt at US$2,830 spread over all tonnes, plus Q1's US$360
// premium/other; EBITDA US$1,580/t (hedge loss, planned power-plant shutdowns); INR/USD 94.5; Screener EBITDA = company
// less a quarter of the Rs700 cr unallocated; other income Rs250 cr, finance cost Rs925 cr, depreciation Rs800 cr;
// tax plus BALCO minorities 37.5% of PBT.
const est = { kt: 462 + 195, fx: 94.5 };
est.revT = 3250 - (3250 - 2830) * 270 / est.kt + 360;
est.rev = est.kt * est.revT * est.fx / 1e4;
est.ebitdaT = 1580;
est.ebitda = est.kt * est.ebitdaT * est.fx / 1e4;
est.op = est.ebitda - 700 / 4;
est.pat = (est.op + 250 - 925 - 800) * (1 - 0.375);
est.eps = est.pat / SHARES;
// Actuals: company release (EBITDA, attributable PAT), Screener (revenue and operating profit on the model's basis).
const act = { kt: 649, rev: 22324, ebitda: 10192, op: 10113, pat: 5167, eps: 13.21, fx: 95.56 };
const q1 = { kt: 632, rev: 21393, ebitda: 10499, op: 10299, pat: 5629, eps: 14.39, fx: 94.58 };
const q2fy26 = { kt: 617, rev: 15943, ebitda: 5582, op: 5544, pat: 2373, eps: 2373 / SHARES, fx: 87.33 };
// INR/USD per quarter = the presentation's aluminium CoP in ₹/t over US$/t (Q2FY27 164,560 / 1,722; Q1 160,593 / 1,698; Q2FY26 159,463 / 1,826).
const perT = o => o.ebitda * 1e7 / (o.kt * 1e3 * o.fx);
const mg = o => o.op / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Aluminium production (kt)', a: act.kt, e: est.kt, c: null, y: q2fy26.kt, q: q1.kt, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0', note: 'Screener basis' },
    { k: 'EBITDA, company (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA per tonne (US$)', a: perT(act), e: est.ebitdaT, c: null, y: perT(q2fy26), q: perT(q1), f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: est.op / est.rev * 100, c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: ${est.kt} kt (Jharsuguda 462, BALCO 195 on the potline-3 ramp), revenue US$${n0(est.revT)}/t (LME US$3,250 less the hedge loss on 270 kt at US$2,830, plus US$360 premium), EBITDA US$1,580/t, ₹94.5/US$, tax plus BALCO minorities 37.5% of PBT. Revenue and margin on the Screener basis (company revenue ₹22,066 cr); EBITDA per tonne = company EBITDA / production / INR-USD (company-reported margin US$1,646/t, Q1 US$1,804). Q2 PAT to owners is after a ₹363 cr exceptional charge (net of tax; up to ~₹5,530 cr before it). Q2FY26 is the re-presented (pre-listing) quarter. No pre-results consensus (poll or broker preview) was found by the update date.`,
  src: [SRC.pr, SRC.scr, SRC.bt1],
};

const ops = {
  verticals: [['Aluminium production (649 kt)', 2.7, 5.2], ['Jharsuguda (470 kt)', 1.3, 0.6], ['BALCO (178 kt; potline 3 ramping)', 6.0, 18.7], ['Alumina, Lanjigarh (895 kt)', 8.4, 37.1], ['Value-added sales (433 kt)', 13.4, 30.0], ['Ingot sales (216 kt)', -11.1, -25.0]],
  geos: [['EBITDA: Vedanta Aluminium (₹7,229 cr)', -5.3, 96.3], ['EBITDA: BALCO (₹2,970 cr)', 2.7, 56.7], ['LME aluminium (US$3,226/t)', -9.7, 23.2], ['Hot-metal cost (US$1,722/t)', 1.4, -5.7], ['Alumina cost (US$378/t)', 1.3, -0.3]],
  kpis: [
    ['Realisation (US$/t)', '3,510', '', 'LME 3,226 + premium/VAP 452 − hedging 168; premium was US$205 a year ago'],
    ['EBITDA margin (US$/t, company)', '1,646', '1,804', 'Q2FY26: 955 before a one-off'],
    ['Hot-metal cost (US$/t)', '1,722', '1,698', 'Alumina savings offset by carbon and fuel-oil inflation'],
    ['Domestic bauxite mix (%)', '37', '46', 'Lag as refinery output rose; target 90%+ exit FY27'],
    ['Net debt (₹ cr)', '26,442', '29,532', 'After ₹3,119 cr dividend; net debt/EBITDA 0.7x (0.9x)'],
    ['Cash (₹ cr)', '6,318', '~6,100', '₹7,000 cr+ refinanced; average cost ~8.5%'],
    ['Hedged, rest of FY27', '22% at US$3,274', '~28% at ~US$3,060-3,270', 'A small gain at LME ~US$3,075 (27-Oct), after US$168/t of hedge loss in Q2'],
    ['FY27 guidance', 'Al 2.6-2.7 Mt; CoP US$1,650-1,700/t', 'Same', 'Plus US$50-100/t war impact in H1'],
    ['Credit rating', 'AA+ (Stable)', 'AA+', 'India Ratings upgrade; ICRA, CRISIL reaffirmed'],
  ],
  src: [SRC.pr, SRC.call],
};
ops.note = 'Left table: volumes and entity EBITDA; right: prices and costs. Columns are QoQ and YoY change (%), not constant currency.';

const quotes = [
  ['Anup Agarwal, CFO', 'Sequentially, as you can see, LME was down 10% and the impact of which has been majorly offset by higher volumes and other operational factors.', 'call'],
  ['Anup Agarwal, CFO', 'H1 we did about $1,720, $1,710 per ton hot metal cost. H2, broadly, we should be around the same levels or slightly lower. Q3, because of the shutdowns and the carbon that I mentioned, one can expect a 4% or so cost increase compared to Q2.', 'call'],
  ['Anup Agarwal, CFO', 'We expect to have $100, $125 as we exit the year and the balance in maybe say another 1 or 2 quarters.', 'call'],
  ['Anup Agarwal, CFO', 'At current LME along with the planned value-added products, the expected cost levels, we expect to exit the year at an EBITDA run rate of $5 billion.', 'call'],
  ['Anup Agarwal, CFO', 'Now if we look at the hedges that we have currently outstanding for the balance of FY27, we are hedged around 22% of our volume at an average LME of $3,274 per ton.', 'call'],
  ['Rajesh Kumar, CEO', 'At Balco Potline 3, currently 50% of the pots are in full production, and we will reach the full capacity run rate by end of this year.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OB = { jsg: [1850, 1860, 1880], bal: [840, 1010, 1030], va: [1616, 1506, 1532], b: [1680, 1560, 1580], fx: [94.5, 94.5, 94.5], lme: [3280, 3000, 3000] };
const NB = AS.alBuild;
const blend = (j, b, vt, bt) => j.map((x, i) => (x * vt[i] + b[i] * bt[i]) / (x + b[i]));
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
    ['Aluminium volume (kt)', OB.jsg.map((j, i) => j + OB.bal[i]), NB.jsgKt.map((j, i) => j + NB.balcoKt[i])],
    ['Revenue per tonne (US$)', [3480, 3250, 3250], NB.revUsdT],
    ['EBITDA per tonne (US$)', blend(OB.jsg, OB.bal, OB.va, OB.b), blend(NB.jsgKt, NB.balcoKt, NB.vaUsdT, NB.balcoUsdT)],
    ['LME (US$/t)', OB.lme, NB.lme],
    ['INR/US$', OB.fx, NB.fx],
  ],
};

const sotp = V.blend.methods.find(m => m.key === 'sotp'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside, px = M.price.last;
const out = {
  symbol: 'VAML', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price: px, priceDate: M.price.lastDate,
  rating: up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Premiums and volume beat a 10% LME fall; estimates up ~3%, upgrade to BUY after a 15% fall in the stock',
  verdict: `A beat: EBITDA ₹${n0(act.ebitda)} cr was ${Math.round((act.ebitda / est.ebitda - 1) * 100)}% above our path as a US$452/t premium and VAP mix absorbed a US$168/t hedge loss. We raise FY27-29E EPS by ${r1((ne[0] / oe[0] - 1) * 100)}-${r1((ne[1] / oe[1] - 1) * 100)}% and the target by ${Math.round((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(px)} (−15% since initiation) the stock offers ${Math.round(up)}% upside: upgrade to BUY.`,
  takeaways: [
    `Record 649 kt of metal (+5% YoY, +3% QoQ) and 895 kt of alumina (+37% YoY). Revenue ₹22,066 cr (+41% YoY, +5% QoQ); EBITDA ₹10,192 cr (+83% YoY, −3% QoQ) against LME −10% QoQ. Our path had ₹${n0(est.ebitda)} cr at US$1,580/t; the company delivered US$${n0(perT(act))}/t on the same basis (reported margin US$1,646/t).`,
    'The surprise is realisation, not cost: US$3,510/t = LME 3,226 + premium/VAP 452 − hedging 168. VAP sales 433 kt (+30% YoY, 67% of sales). Hot-metal cost rose 1% QoQ to US$1,722/t: alumina savings were eaten by carbon and fuel-oil inflation.',
    `PAT to owners ₹${n0(act.pat)} cr (+118% YoY), after a ₹363 cr exceptional charge; net debt fell ₹3,090 cr to ₹26,442 cr even after a ₹3,119 cr dividend (0.7x net debt/EBITDA). India Ratings upgraded VAML to AA+.`,
    'What changed: hedging turns from a drag to a small gain (22% of H2 hedged at US$3,274 vs LME ~US$3,075 on 27-Oct), premiums are higher than we assumed, and BALCO potline 3 reaches its full run rate only by March (FY27E BALCO −40 kt). We keep LME at US$3,000 from FY28 and the 5.5x EV/EBITDA; the upgrade is mostly the price fall.',
  ],
  results, ops, quotes,
  view: [
    `The quarter backs the initiation thesis that volume and integration can offset a softer LME: LME fell 10% QoQ yet EBITDA fell only 3%. The beat versus our path came from the revenue line (premium and VAP mix of US$452/t, from US$205 a year ago: revenue per tonne on our Screener basis was US$3,600 against US$${n0(est.revT)} in our path); volume was in line and cost was in line at US$1,722/t, not yet falling.`,
    `Cost is the debate for H2. Management guides Q3 hot-metal cost ~4% higher (power-plant shutdowns, carbon), then US$100-125/t of savings by the March exit from captive alumina (refinery at design capacity, 85% captive) and domestic bauxite (Sijimali consent obtained, captive bauxite 40% to ~75%), with another ~US$100/t in one or two quarters after. We still bank about half of the US$150-175/t cut in FY28E; the US$1,550/t target and the US$5 bn EBITDA exit run rate "at current LME" (~₹47,500 cr a year) are upside to our FY28E ₹${n0(F.ebitda[1])} cr, which assumes LME US$3,000 and management's own warning of 1.0-1.4 Mt of new supply (Gulf restarts, Indonesia) late in FY27.`,
    `Estimates: FY27E volume 2,675 kt (Jharsuguda 1,875, BALCO 800 as potline 3 reaches full run rate only in March), revenue per tonne US$3,590 (H2 LME ~US$3,075, a small hedge gain, premium ~US$50 lower than Q2 as guided), EBITDA US$${n0(estimates.drivers[2][2][0])}/t, INR/USD 95.3. FY28E-29E keep the house LME of US$3,000 but carry ~US$50/t more premium and VAP mix (we do not extrapolate the war-lifted premium). FY27E other income is ₹200 cr lower (the Q2 exceptional charge) and finance cost ₹50 cr lower. EPS rises ${((ne[0] / oe[0] - 1) * 100).toFixed(1)}% / ${((ne[1] / oe[1] - 1) * 100).toFixed(1)}% / ${((ne[2] / oe[2] - 1) * 100).toFixed(1)}% for FY27-29E.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA sum of the parts (primary)', '5.5x Sep-28E EBITDA: Vedanta Aluminium 100%, BALCO 51%; less net debt at Sep-27E', Math.round(sotp.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (5.5x one-year-forward EV/EBITDA, from VAML's own trading since listing adjusted for the peers' de-rating) and roll nothing forward. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}): higher FY28-29E EBITDA and lower net debt. At the 29-Oct-2026 close of ₹${n0(px)} (−2.9% on the day, −15% since our 30-Sep initiation at ₹${n0(prev.price)}) the upside is ${Math.round(up)}%: BUY under the house rule. Post-results broker targets run from ₹365 (Ambit) to ₹550 (Investec, Emkay); MOFSL (₹480), ICICI Securities (₹490, from ₹520) and JM Financial (₹500, from ₹560, FY27-29E earnings cut 3.5-9% for lower aluminium prices) stay BUY.`,
    scen: [['Bear', SC.bear.tp, 'LME ~US$2,700, mines slip, EBITDA/t back toward US$1,200; 5.5x'], ['Base', V.tp, '5.5x Sep-28E EBITDA, LME US$3,000'], ['Bull', SC.bull.tp, '6x: LME ~US$3,300, full US$175-200/t cost cut on time']],
  },
  risks: [
    'LME: each US$100/t moves EBITDA by ~₹2,175-2,225 cr a year (company sensitivity); the war-lifted price and premiums may fade as Gulf smelters restart (management sees 1.0-1.4 Mt of extra supply late in FY27).',
    'Cost: Q3 shutdowns and carbon inflation; Sijimali, Kuraloi and Ghogharpalli could slip again, delaying the US$150-175/t cut.',
    'Rupee appreciation: each ₹1/US$ is ~₹675-725 cr of EBITDA a year.',
    'Capital allocation: a 3 Mtpa smelter (~US$2,100/t for the smelter alone, plus refinery and power) and related-party dealings in the Vedanta group.',
    'BALCO cash sits in a 51%-owned company; minorities (Government of India) take 49% of its rising profit.',
  ],
  estimates,
  keyFinNote: 'FY26 is VAML\'s only reported year (re-presented for the demerger and the BALCO purchase). FY27E PAT includes the Q2 exceptional charge of ₹363 cr (net of tax).',
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the 28-Oct-2026 results, press release and presentation, the earnings call of 28-Oct-2026, results-day and next-day news, LME prices to 27-Oct (AlCircle) and the 29-Oct close (Screener.in). Quotes are from the call as held (the transcript file was posted later).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`VAML Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} vs act ${act.ebitda}; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est rev ${Math.round(est.rev)} vs ${act.rev}`);

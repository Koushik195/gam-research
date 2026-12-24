// TATACONSUM Q2FY27 results update (dated 27-Oct-2026, the trading day after the 26-Oct-2026 results and call).
// Writes data/raw/TATACONSUM/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/TATACONSUM.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js TATACONSUM && node tools/authoring/TATACONSUM.update-Q2FY27.js && node src/model.js TATACONSUM
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TATACONSUM', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TATACONSUM.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-27';
if (M.meta.asOf !== DATE) throw new Error(`TATACONSUM model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, A = M.forecast.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 27-Oct-2026 close). Results, deck and call on 26-Oct-2026 (deck filed 16:57 IST; call that evening).
const SRC = {
  ppt: { t: 'Tata Consumer Q2FY27 investor presentation, filed with BSE/NSE 26-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=ad4aa66e-6204-4584-9396-e4c20d983aa3.pdf' },
  call: { t: 'Tata Consumer Q2FY27 earnings call, 26-Oct-2026 (transcript filed with BSE/NSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=beab15bc-4778-4541-9a17-881f245481dd.pdf' },
  pti: { t: 'PTI via HDFC Sky, 27-Oct-2026 09:33 IST (results detail: price/volume split, e-com/quick-commerce share)', url: 'https://hdfcsky.com/news/tata-consumer-q2-profit-volume-growth-fy27' },
  gr: { t: 'Goodreturns, 27-Oct-2026 10:04 IST (average of 11 brokerage estimates; Elara Capital note)', url: 'https://www.goodreturns.in/news/tata-consumer-share-price-surges-5-5-on-strong-q2-show-stock-rebounds-from-52-week-low-1543423.html' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily price series', url: 'https://www.screener.in/company/TATACONSUM/consolidated/' },
};

// GAM's Q2 estimate = the initiation's FY27E path applied to Q2FY26: segment revenue grows at the FY27E rates
// (India +13.6%, International +11%, Non-branded −5%, eliminations +7%); EBITDA margin = Q2FY26's 13.53% + the 60 bp
// FY27E expansion (14.36% vs 13.76% in FY26); D&A, finance cost and other income at a quarter of FY27E
// (₹653 / 150 / 211 cr); tax + JV share + minorities at 28% of PBT; 98.91 cr shares.
const y = { rev: 4966, in: 3122, intl: 1288, nb: 590, el: -34, ebitda: 672, pat: 406.5, eps: 4.09 };
const est = { in: y.in * 1.136, intl: y.intl * 1.11, nb: y.nb * 0.95, el: y.el * 1.07 };
est.rev = est.in + est.intl + est.nb + est.el;
est.ebitda = est.rev * (y.ebitda / y.rev + 0.006);
est.pat = (est.ebitda - 653 / 4 - 150 / 4 + 211 / 4) * (1 - 0.28); est.eps = est.pat / 98.91;
const act = { rev: 5661, in: 3666, intl: 1370, nb: 659, ebitda: 783, pat: 470, eps: 4.75 };
const q1 = { rev: 5349, in: 7206 - 3666, intl: 2713 - 1370, nb: 1156 - 659, ebitda: 724, pat: 427, eps: 4.31 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: y.rev, q: q1.rev, f: 'n0' },
    { k: 'India Business (₹ cr)', a: act.in, e: est.in, c: null, y: y.in, q: q1.in, f: 'n0' },
    { k: 'International (₹ cr)', a: act.intl, e: est.intl, c: null, y: y.intl, q: q1.intl, f: 'n0' },
    { k: 'Non-branded (₹ cr)', a: act.nb, e: est.nb, c: null, y: y.nb, q: q1.nb, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: y.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(y), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT, attributable (₹ cr)', a: act.pat, e: est.pat, c: 466, y: y.pat, q: q1.pat, f: 'n0', note: 'Consensus = average of 11 brokerages (Goodreturns)' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation (FY27E segment growth on Q2FY26; EBITDA margin +60 bp YoY; quarter of FY27E D&A, interest and other income; 28% tax incl. JV share). EBITDA on Screener\'s basis (₹783 cr; company-reported ₹794 cr, 14.0%). PAT includes a ₹7 cr exceptional charge; adjusted EPS (before exceptional items and brand amortisation) ₹5.18 (+17% YoY).',
  src: [SRC.ppt, SRC.scr, SRC.gr],
};

// Operating metrics. The page's two small tables are headed "Industry vertical" / "Geography" with QoQ / YoY columns
// (TCS layout, a shared file): we use them for business lines (₹ growth; CC where stated) and international markets.
const ops = {
  verticals: [['India salt (₹)', r1((1099 / 1090 - 1) * 100), 15], ['India tea & coffee (₹)', r1((1244 / 1234 - 1) * 100), -1], ['Growth businesses (₹)', r1((1438 / (2752 - 1438) - 1) * 100), 40], ['International (CC)', null, -2], ['Non-branded (CC)', null, 9], ['Consolidated (CC)', null, 11]],
  geos: [['US (CC)', null, 4], ['US coffee (CC)', null, 6], ['UK (CC)', null, -8], ['Canada (CC)', null, 8], ['Tata Starbucks JV (₹)', null, 15]],
  kpis: [
    ['India underlying volume growth (%)', '11', '13', 'India Business revenue +17%: price/mix ~6%'],
    ['Salt: volume / revenue growth (%)', '9 / 15', '7 / 7', '₹30→32 MRP (May), ₹32→34 from Oct-2026; value-added salt volume +17%'],
    ['Tea: volume / revenue growth (%)', '0 / −1', '2 / −4', 'Volume-value gap narrowed from 6 pts to 1 pt on pricing'],
    ['Sampann / RTD revenue growth (%)', '57 / 47', '58 / 41', 'RTD volume +34%; dry fruits + cold-pressed oils ARR ~₹1,000 cr'],
    ['Capital Foods / Organic India revenue (₹ cr)', '264 / 145', '', '+18% / +9%; domestic +24% combined; exports hit by shipping and Mundra port'],
    ['Growth businesses, share of India (%)', '38', '', '32% in Q2FY26; 31% in FY26'],
    ['A&P-to-sales, India (%)', '5.5', '', 'H1 5.8%; visibility now reported separately (total ~6.3-6.5%)'],
    ['Segment-result margin: India / Intl / NB (%)', '11.1 / 13.3 / 14.8', '', 'Q2FY26: 11.5 / 11.5 / 12.9'],
    ['Starbucks stores', '505', '498', '7 net openings; revenue +15%, 5th quarter of positive SSSG'],
  ],
  src: [SRC.ppt, SRC.call, SRC.pti],
};

const quotes = [
  ['Sunil D\'Souza, MD & CEO', 'We have taken pricing roughly ... around 8% to 10% pricing, which is in line with the inflation that we\'ve seen in tea ... it has not yet translated completely into the numbers, which you should see going forward.', 'call'],
  ['Sunil D\'Souza, MD & CEO', 'We had guided for 50 to 70 bps expansion when we started off the year. We\'ve seen margin pressure coming through the year, but we\'ve also taken price increases ... We remain aggressively focused on expanding margins for the year.', 'call'],
  ['Sunil D\'Souza, MD & CEO', 'My tea salt will grow mid- to high single digits. My growth categories will grow 30% plus. So -- and that view we see continuing for at least the next 2 to 3 years.', 'call'],
  ['Sunil D\'Souza, MD & CEO', 'The U.K. was impacted by the continued heat wave for the quarter. The good news is the weather has turned, and I do think U.K. is going to come back strongly because share continued to hold out.', 'call'],
  ['Ashish Goenka, Group CFO', 'India for the quarter, there was a bit of a contraction of the margin, largely on account of the inflationary pressures that we are seeing on tea and salt. Having said that, of course, we have taken calibrated pricing, which should start from quarter 3.', 'call'],
  ['Ashish Goenka, Group CFO', 'What you saw in quarter 2 would most likely sustain in the second half. [on non-branded margins]', 'call'],
  ['Sunil D\'Souza, MD & CEO', 'A good food business in India, food and beverage business in India should be in the 17% to 20% ballpark of EBITDA ... in the next 3 years or so, we should be in that ballpark.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const seg = k => A.segments.find(s => s.key === k);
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
    ['India Business growth (%)', [13.6, 12.4, 11.5], seg('in').growth],
    ['India EBITDA margin (%)', [15.8, 16.3, 16.8], seg('in').marginPct],
    ['International growth (%)', [11, 6, 6], seg('intl').growth],
    ['International EBITDA margin (%)', [15.3, 15.5, 15.5], seg('intl').marginPct],
    ['Non-branded growth (%)', [-5, 4, 4], seg('nb').growth],
    ['Non-branded EBITDA margin (%)', [13.5, 14, 14], seg('nb').marginPct],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside, rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const chg = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'TATACONSUM', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-26', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Salt and growth businesses carry a 14% quarter; tea pricing to show from Q3. EPS up ~3%, HOLD retained',
  verdict: `A beat on revenue (+3% vs our path), in line on EBITDA, PAT ₹${n0(act.pat)} cr 1% above the street. We raise FY27-29E EPS by ~${chg(1)}% and the target by ${r1((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; after the 7% results-day rally to ₹${n0(M.price.last)}, upside is ${Math.round(up)}%: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+14% YoY, +11% CC), 3% above our path: India Business +17% (UVG 11%), salt +15% (volume +9%), growth businesses +40% (Sampann +57%, RTD +47%), now 38% of India. Tea was the drag: volume flat, revenue −1%.`,
    `EBITDA ₹${n0(act.ebitda)} cr (Screener basis; company ₹794 cr, +18% YoY), in line with our path; margin 13.8%, ~30 bp below it. India segment margin fell 40 bp YoY on tea and salt inflation; International (+180 bp) and Non-branded (+190 bp) more than offset it.`,
    `PAT ₹${n0(act.pat)} cr (+16% YoY) vs ₹466 cr average of 11 brokerages and our ₹${n0(est.pat)} cr; adjusted EPS ₹5.18 (+17%). International was the soft spot: −2% CC (UK −8% CC on a heatwave), +6% in rupees.`,
    'What changed: pricing is in (tea 8-10% since Q1, salt ₹32→34 in October) and the growth businesses run well above the 30% we assumed. We raise India growth to 15.3% for FY27E, cut International to 8% and lift International/Non-branded margins; P/E 43.5x Sep-28E unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the initiation\'s core thesis, that the growth portfolio (Sampann, RTD, Capital Foods/Organic India) and salt can carry the group while tea works through a cost cycle. H1 India revenue is +15%, ahead of our +13.6% FY27E, with volume (UVG 11%) doing most of the work. The October salt price increase and the tea price increases taken through Q2 are not yet in the numbers.',
    'Margins are the open question. India segment margin contracted 40 bp in Q2; management keeps the "50 to 70 bps" FY27 expansion ambition but no longer states it as guidance. We leave the India EBITDA margin at 15.8% / 16.3% / 16.8% (H1 already +70 bp at the segment-result level) and lift International to 15.5% / 15.7% (US coffee costs easing) and Non-branded to 14.5% (CFO: Q2 margins should sustain). Group EBITDA margin moves only ~10 bp; the upgrade is mostly revenue.',
    `Net: FY27E revenue +${r1((F.sales[0] / old.sales[0] - 1) * 100)}%, EPS +${chg(0)}% (FY28E +${chg(1)}%, FY29E +${chg(2)}%). International is cut (FY27E +8%, was +11%) as the rupee tailwind fades and the UK recovers only with the weather. Tata Starbucks (+15% revenue, positive SSSG) helps the JV line, which we leave unchanged.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-27E EBITDA + net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (43.5x P/E on Sep-28E EPS: the stock's own forward-P/E median since 2021 times the FMCG sector de-rating factor, set at initiation); four weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 27-Oct-2026 close of ₹${n0(M.price.last)}: HOLD. The stock rose 6.8% on 27-Oct from ₹936.50; the DCF (₹${n0(dcf.value)}) still says the price leans on the growth businesses compounding for years.`,
    scen: [['Bear', SC.bear.tp, '39.5x: tea inflation outruns pricing, growth-business margins stall, India growth ~10%'], ['Base', V.tp, '43.5x Sep-28E'], ['Bull', SC.bull.tp, '48x: growth businesses 30%+ for longer, India margin toward 18%']],
  },
  risks: [
    'Tea costs: peak buying is under way after Puja; if prices rise further, the 8-10% pricing may not cover it and volumes may not recover to low-to-mid single digits.',
    'Salt: two price increases in five months (~13%); volume has held so far (management: "a point in time").',
    'Growth-business margins: Sampann and RTD are dilutive to the base; quick-commerce visibility spend rises with scale.',
    'International: UK category weakness, rupee appreciation (the FY27 currency gain fades), shipping disruption for Capital Foods/Organic India exports.',
    'Valuation: at ~43x FY28E EPS the stock leaves little room for a growth or margin miss.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 27-Oct-2026: the 26-Oct-2026 results, investor presentation and earnings call, results-day news, and the 27-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`TATACONSUM Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} ebitda ${Math.round(est.ebitda)} (${r1(mg(est))}%) PAT ${Math.round(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${chg(0)}/${chg(1)}/${chg(2)}%`);

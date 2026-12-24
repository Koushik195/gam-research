// Torrent Pharmaceuticals Q2FY27 results update (dated 26-Oct-2026, the trading day after the 23-Oct-2026 results
// and earnings call). Writes data/raw/TORNTPHARM/research/updates/Q2FY27.json, read by public/update.html.
// New estimates, target and scenarios come from data/models/TORNTPHARM.json; old estimates from history.json
// (the 30-Sep-2026 initiation). Usage: node src/model.js TORNTPHARM && node tools/authoring/TORNTPHARM.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TORNTPHARM', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TORNTPHARM.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-26';
if (M.meta.asOf !== DATE) throw new Error(`TORNTPHARM model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (M.price.lastDate !== DATE) throw new Error(`price date ${M.price.lastDate}: add the ${DATE} close to the Screener series first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 26-Oct-2026). Results and call on 23-Oct-2026 (call transcript on the
// company site, cited by call date). No pre-results consensus poll was found.
const SRC = {
  call: { t: 'Torrent Pharma Q2FY27 earnings call, 23-Oct-2026 (transcript, torrentpharma.com)', url: 'https://www.torrentpharma.com/pdf/investors/Q2-FY26-27_Earnings-Call-Transcript.pdf' },
  news: { t: 'Kotak Neo, "Torrent Pharmaceuticals Q2 FY27 Results: Revenue Rises 51% To ₹4,979 Crore, While Net Profit Falls 10%" (23-Oct-2026)', url: 'https://www.kotakneo.com/news/stocks/torrent-pharma-q2-fy-27-results-share-price-in-focus/' },
  pl: { t: 'Prabhudas Lilladher, Q2FY27 result update "In line quarter; JB integration on track", BUY, TP ₹5,500 (25-Oct-2026)', url: 'https://www.plindia.com/pl-research/torrent-pharmaceuticals-trp-in-q2fy27-result-update-in-line-quarter-jb-integration-on-track-buy/' },
  mo: { t: 'Motilal Oswal, Q2FY27 update, Neutral, TP ₹4,970 (24-Oct-2026, as summarised by investmentguruindia/Trendlyne)', url: '' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closing price', url: 'https://www.screener.in/company/TORNTPHARM/consolidated/' },
};

// Q2FY27 actual vs our implied estimate. GAM's Q2 estimate is the initiation's path applied to the Q2FY26 base:
// Torrent base (Q2FY26 ₹3,302 cr) x 1.132 (FY27E business-line growth: India +16%, Brazil +16%, US +12%, Germany +4%,
// RoW +8%, weighted 13.2%) + JB (Q2FY26 ~₹1,086 cr: flat YoY per the call) x 1.10 = ₹4,933 cr; EBITDA margin 33.8%
// (initiation FY27E); D&A, interest and other income at a quarter of FY27E (₹2,380 / 1,100 / 13 cr); tax 25%;
// 38.04 cr shares.
const est = { rev: 3302 * 1.132 + 1086 * 1.10 };
est.ebitda = est.rev * 0.338; est.pbt = est.ebitda - 2380 / 4 - 1100 / 4 + 13 / 4; est.pat = est.pbt * 0.75; est.eps = est.pat / 38.04;
const act = { rev: 4979, ebitda: 1666, dep: 609, int: 300, oi: -20, pbt: 737, pat: 534, eps: 14.04 };
const q1 = { rev: 4921, ebitda: 1664, dep: 593, int: 305, oi: -33, pbt: 733, pat: 566, eps: 16.72 };
const yq = { rev: 3302, ebitda: 1083, dep: 204, int: 48, oi: -40, pbt: 791, pat: 591, eps: 17.46 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yq.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the initiation path on the Q2FY26 base: Torrent base +13.2% and JB +10% YoY, EBITDA margin 33.8%, a quarter of FY27E D&A, interest and other income (₹595 / 275 / 3 cr; actual ₹609 / 300 / -20 cr), tax 25% (actual 28%), 38.04 cr shares. YoY is not like-for-like: JB (merged 8-Jul-2026; consolidated from 21-Jan-2026) adds ~₹1,086 cr of revenue plus ~₹335 cr a quarter of brand amortisation and the acquisition interest. PBT after exceptional items (Q2 -₹10 cr). Q1 and Q2FY26 EPS on fewer shares (33.84 cr before the 20-Jul-2026 allotment). No pre-results consensus found.',
  src: [SRC.scr, SRC.call, SRC.news],
};

const ops = {
  verticals: [['Torrent base business', null, 18], ['India base (Rx)', null, 20], ['Curatio (consumer)', null, 34], ['JB total', (1086 / 1201 - 1) * 100, 0], ['JB India branded', null, 7], ['JB international and CDMO', null, -7]],
  geos: [['India base (₹)', null, 20], ['Brazil (BRL)', null, 21], ['Brazil (₹)', null, 38], ['US (US$)', null, 13], ['US (₹)', null, 24], ['Germany (€)', null, -13], ['Germany (₹)', null, -7]],
  kpis: [
    ['India base revenue (₹ cr)', '2,181', '–', 'IPM +12% (PharmaTrac); Torrent +20%'],
    ['JB revenue (₹ cr)', '1,086', '1,201', 'India +7% (Q1 +13%), international -7%'],
    ['EBITDA margin (%)', '33.5', '33.8', 'R&D 4.2% of revenue (Q1 3.5%)'],
    ['R&D (% of revenue)', '4.2', '3.5', '4-4.5% for 2-3 years (US filings)'],
    ['India field force (Torrent + JB)', '9,100', '–', 'Flat in FY27; ~9,500-9,600 possible in FY28'],
    ['Semaglutide market share, India (%)', '32', '–', 'Oral + injectable; injectable supply restored in Sep'],
    ['Brazil revenue (BRL m)', '236', '–', 'Market +5.7% (IQVIA); Torrent +26%'],
    ['Net debt / EBITDA (x)', '1.8', '–', 'Novartis ophthalmology tranche ~₹950 cr due Dec-26'],
    ['Exceptional items (₹ cr)', '(10)', '(21)', 'Integration costs'],
  ],
  src: [SRC.call, SRC.news, SRC.scr],
};

const quotes = [
  ['Aman Mehta, MD', 'JB\'s international operations saw an impact from, again, the integration around plant network optimization and alignment of manufacturing and quality control systems. This led to postponement of deliveries in certain markets, and we see a gradual path to recovery in the subsequent quarters.'],
  ['Aman Mehta, MD', 'While India would be higher than double-digit, we believe the total JB business growth should recover to double-digit in H2.'],
  ['Sudhir Menon, CFO', 'Instead of three years, I think we should be able to get there in two years\' time.'],
  ['Sudhir Menon, CFO', 'We\'re not guiding on the number part, but at least definitely we feel H2 should be little higher than 33.5%.'],
  ['Sudhir Menon, CFO', 'In percentage spend, right now, this quarter is about 4.2% of revenues. We believe that the range should not exceed, say, between 4% to 4.5% even in the following year.'],
  ['Sanjay Gupta, ED International', 'On Germany ... I really cannot say or give guidance today. Best case, I would say slight decline in the coming quarters, and eventually some stability after maybe 3 or 4 quarters.'],
  ['Sanjay Gupta, ED International', 'I expect some new competitors on our recent launches in H2. So, there would be a pricing pressure increase in H2.'],
].map(([who, text]) => ({ who, text, src: SRC.call.t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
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
    ['Revenue growth (%)', [12.46, 11.16, 10.66], [13.2, 11.27, 10.63]],
    ['Interest (₹ cr)', [1100, 890, 680], F.interest],
    ['Other income (₹ cr)', [13, 57, 77], F.otherIncome],
  ],
};

const ev = V.blend.methods.find(m => m.key === 'ev'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside, rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const chgEps = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'TORNTPHARM', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-23', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Operations in line, below-the-line a miss; JB integration bites international. EPS cut, SELL maintained',
  verdict: `Revenue and EBITDA in line with our path; PAT 11% below it on interest, amortisation and forex. We cut FY27E EPS by ${Math.abs(chgEps(0))}% and FY28E by ${Math.abs(chgEps(1))}%; the target edges up to ₹${n0(V.tp)} (EV/EBITDA, higher EBITDA). At ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(up))}% above it: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+51% YoY with JB, +1.2% QoQ), 0.9% above our ₹${n0(est.rev)} cr. The Torrent base grew 18%: India +20% (IPM +12%), Brazil +38% in rupees, US +24%; Germany fell 7%. JB was flat at ₹1,086 cr (India +7%, international -7%) as the merger disrupted supplies.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin 33.5% (our 33.8%, Q1 33.8%): cost synergies are ahead of plan, but R&D rose to 4.2% of revenue (3.5% in Q1) and will stay at 4-4.5%.`,
    `PAT ₹${n0(act.pat)} cr (-10% YoY, -6% QoQ) against our ₹${n0(est.pat)} cr: finance cost ₹300 cr (our ₹275 cr), D&A ₹609 cr, other income -₹20 cr (forex losses) and a 28% tax rate.`,
    'What changed: faster synergies (most of the ₹450 cr by FY28, not FY29) are offset by higher R&D, a slower JB international recovery, a weaker Germany and costlier debt (Novartis tranche ~₹950 cr in Dec-26). Revenue up ~1%, EPS down 1-6%; EV/EBITDA 21x Sep-28E unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The operating thesis holds: the Torrent base is growing faster than we assumed (India +20%, Brazil and the US well ahead), and the JB cost synergies arrive a year early. That is why the target does not fall: EV/EBITDA, our primary method, looks through the brand amortisation and the debt, and FY28-29E EBITDA rises ~0.5%.',
    'The problem is everything below EBITDA. The acquisition costs ₹300 cr a quarter in interest and ~₹335 cr in brand amortisation, the hedging losses have not run off, and the ₹950 cr Novartis tranche delays deleveraging. Reported EPS of ₹58 in FY27E (was ₹62) leaves the stock on ~79x FY27E and ~55x FY28E reported earnings.',
    `JB is the swing factor. India brand transfers went as planned (+7% after +13% in Q1; H2 "higher" than 10%), but international (~40% of JB) fell 7% on plant and system integration and will recover "slightly longer". We now assume JB international +2% in FY27E (was +10%), Germany -6% (was +4%), and raise India base, Brazil and US growth. The stock (₹${n0(M.price.last)}) is below our 30-Sep price (₹${n0(prev.price)}) but still above our ₹${n0(V.tp)} target: the street (Motilal Oswal ₹4,970, Prabhudas Lilladher ₹5,500) is more generous because it capitalises synergy-led EBITDA at 25-28x.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, less net debt`, Math.round(ev.value)],
      ['P/E (cross-check)', `42x Sep-28E EPS before JB amortisation (= ${pe.mult}x reported ₹${r1(pe.metric)})`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (21x Sep-28E EV/EBITDA = Torrent's 19.9x median forward multiple since Apr-2021 x the pharma sector factor); the quarter changes earnings, not the evidence for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(r1(up))}% below the 26-Oct-2026 close of ₹${n0(M.price.last)}: SELL, though close to the -5% HOLD boundary. The stock rose 0.6% on 26-Oct from ₹4,524 on 23-Oct.`,
    scen: [['Bear', SC.bear.tp, '18x: JB loses prescribers, India slows to ~10%, synergies reinvested'], ['Base', V.tp, '21x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '26x: India mid-teens, smooth JB transfer, Brazil semaglutide, synergies early']],
  },
  risks: [
    'Upside: synergies beyond ₹450 cr (management may say by Q1-Q2 FY28), faster IPM growth (12% in H1) and semaglutide market expansion (₹800 cr generic market in year one, ₹2,000-2,500 cr in 3-5 years).',
    'Upside: Brazil generic semaglutide launch in 6-9 months; JB international recovers faster than we assume.',
    'Downside: JB integration loses prescribers or international supplies slip again; a US recall (one JB product in Q2) or new competition on recent US launches.',
    'Downside: Germany keeps declining (tender losses, mandated price cuts); forex hedging losses persist; trade-generic and price-control pressure in India.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 26-Oct-2026: the 23-Oct-2026 results and earnings call, results-day news, broker notes of 24-25 Oct-2026, and the 26-Oct closing price (Screener.in daily series). No pre-results consensus poll was found. Page template text: the operating tables are headed "Industry vertical" / "QoQ CC" / "YoY CC" (here: business lines and geographies; growth in the currency shown, reported); the "Bloomberg" and "Method" cells and the key-financials footnote are from the TCS pilot (Torrent: TRP IN, EV/EBITDA Sep-28E).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`TORNTPHARM Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} ebitda ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS chg ${chgEps(0)}/${chgEps(1)}/${chgEps(2)}`);

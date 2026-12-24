// Godrej Properties Q2FY27 results update (dated 26-Oct-2026: results and call Fri 23-Oct-2026, presentation filed 12:22 IST,
// call 17:00 IST). Writes data/raw/GODREJPROP/research/updates/Q2FY27.json, read by public/update.html. New estimates/target
// come from data/models/GODREJPROP.json; the old estimates are the initiation's (history.json). Modelled on TCS.update-Q2FY27.js.
// Usage: node src/model.js GODREJPROP && node tools/authoring/GODREJPROP.update-Q2FY27.js && node src/model.js GODREJPROP
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GODREJPROP', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GODREJPROP.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-26';
if (M.meta.asOf !== DATE) throw new Error(`GODREJPROP model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const neg = v => (v < 0 ? `(${n0(-v)})` : n0(v));

// Sources (all public by the close on 26-Oct-2026).
const SRC = {
  call: { t: 'Godrej Properties Q2FY27 earnings call, 23-Oct-2026 17:00 IST (audio on the company website the same day; transcript filed with BSE/NSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=82abb961-7b95-4607-b343-271045a1dfa3.pdf' },
  ppt: { t: 'Godrej Properties Q2FY27 results presentation, BSE/NSE filing 23-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=159aec4b-268f-404b-aa47-32a46b7a5059.pdf' },
  mosl: { t: 'Motilal Oswal, Godrej Properties 2QFY27 results update, 24-Oct-2026 (Buy, TP ₹2,200 from ₹2,350; its 2Q estimates used as the consensus proxy)', url: 'https://investmentguruindia.com/editorial/uploads/news-pdf/bc637e35_GPL-20261024-MOFSL-RU-PG010.pdf' },
  news: { t: 'Kotak Neo, results-day report (23-Oct-2026): stock down over 4%', url: 'https://www.kotakneo.com/news/stocks/godrej-properties-q2-fy27-results-share-price-in-focus/' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income) and daily closes', url: 'https://www.screener.in/company/GODREJPROP/consolidated/' },
};

// GAM's implied Q2 estimate, from the initiation's FY27E drivers: FY27E revenue ₹9,428 cr less Q1 (₹506 cr), phased over
// Q2-Q4 as in FY26 (Q2 = 740 / (740 + 498 + 3,458) = 15.8%); fees/hotel a quarter of FY27E (₹107 cr), the rest property
// at a 33% gross margin; overheads = (FY27E ₹2,990 cr less Q1 ₹591 cr) / 3; other income ₹300 cr (the initiation's run-rate);
// a third of the remaining FY27E depreciation and interest; tax 26.5%. That path implied a small pre-tax loss.
const sv = 382.45 * 1.12;
const est = { rev: (F.sales[0] - 506) * 740 / (740 + 498 + 3458) };
est.svc = sv / 4; est.dev = est.rev - est.svc;
est.ebitda = est.dev * 0.33 + est.svc - (2990 - 591) / 3;
est.oi = 300; est.pbt = est.ebitda + est.oi - (128.25 - 30) / 3 - (150 - 36) / 3;
est.pat = est.pbt * (1 - 0.265); est.eps = est.pat / sh;
const act = { rev: 1935, ebitda: -469, oi: 640, pbt: 98, pat: 154, eps: 5.12 };
const q1 = { rev: 506, ebitda: -294, oi: 839, pbt: 480, pat: 350, eps: 11.62 };
const ly = { rev: 740, ebitda: -596, oi: 1210, pbt: 566, pat: 405, eps: 13.45 };
const cons = { rev: 777, ebitda: -74, oi: 670, pbt: 524, pat: 374 };
const bvEst = (39000 - 8651) / 3, colEst = (24000 - 4348) / 3;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Booking value (₹ cr)', a: 8008, e: bvEst, c: null, y: 8505, q: 8651, f: 'n0', note: 'GAM est. = FY27 guidance less Q1, over three quarters' },
    { k: 'Collections (₹ cr)', a: 5318, e: colEst, c: 5318 / 1.16, y: 4066, q: 4348, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: `EBITDA (₹ cr; GAM ${neg(est.ebitda)}, cons. ${neg(cons.ebitda)})`, a: act.ebitda, e: null, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: cons.oi, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: `PBT (₹ cr; GAM ${neg(est.pbt)})`, a: act.pbt, e: null, c: cons.pbt, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: `PAT (₹ cr; GAM ${neg(est.pat)})`, a: act.pat, e: null, c: cons.pat, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: null, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarter implied by the initiation: revenue ₹${n0(est.rev)} cr (FY27E less Q1, phased as in FY26), property at a 33% gross margin, overheads ₹800 cr, other income ₹300 cr; it implied an EBITDA loss of ₹${n0(-est.ebitda)} cr and a small pre-tax loss (₹${n0(-est.pbt)} cr), so % variances on EBITDA, PBT and PAT are not meaningful and the estimate is shown in the label. Booking value and collections: GAM est. = FY27 guidance (₹39,000 cr / ₹24,000 cr) less Q1, spread evenly. Consensus = Motilal Oswal's 2Q estimates (collections backed out of "16% above our estimate"; no poll found). PAT after minorities (company).`,
  src: [SRC.ppt, SRC.scr, SRC.mosl],
};

// Bookings by city: Q1 = H1 less Q2 (results presentation). Growth in ₹ (not constant currency); YoY by city not disclosed.
const city = [['NCR', 1926, 3464], ['MMR', 1899, 3704], ['Bengaluru', 1564, 5362], ['Pune', 976, 1914], ['Hyderabad', 782, 1192], ['Others', 861, 1023]];
const ops = {
  verticals: city.map(([c, q2, h1]) => [`${c} bookings (₹${n0(q2)} cr)`, r1((q2 / (h1 - q2) - 1) * 100), null]),
  geos: [
    ['Booking value (₹8,008 cr)', -7.4, -5.8], ['Sustenance sales (₹5,054 cr)', 43, 83], ['Area sold (6.2 msf)', 0, -12.7],
    ['Collections (₹5,318 cr)', 22.3, 30.8], ['Operating cash flow (₹1,584 cr)', 297, 33], ['Construction outflow (₹2,121 cr)', null, 31],
    ['Revenue (₹1,935 cr)', r1((1935 / 506 - 1) * 100), r1((1935 / 740 - 1) * 100)],
  ],
  kpis: [
    ['Tables above', 'Bookings, cash', 'n.a.', 'Growth in ₹, not constant currency. Left: bookings by city, QoQ (Q1 = H1 less Q2; YoY by city not disclosed). Right: operating lines, QoQ / YoY'],
    ['Launches (₹ cr)', '~5,500', '~10,500', 'H1 ₹16,000 cr = 33% of the ₹48,000 cr FY27 plan; Bandra and Sector-63A Gurugram slipped to Q3; H2 pipeline ~₹32,000 cr'],
    ['Sustenance share of bookings (%)', '63', '~40', 'Best ever sustenance quarter; Trilogy (MMR), Vanantara (Bengaluru), Samaris (Gurugram) >₹500 cr each'],
    ['GPL share of bookings (%)', '85', '~95', 'H1 90% (CFO on the call)'],
    ['Deliveries (msf)', '2.5', '0.9', 'H1 3.4 msf of 13.5 msf guided for FY27; Mahalunge, Pune 2.0 msf'],
    ['Business development', '1 project, GDV ₹6,000 cr', '3 projects, ₹9,500 cr', 'Marine Lines, Mumbai; H1 ₹15,500 cr = 78% of the ₹20,000 cr guidance'],
    ['Net debt (₹ cr) / net D/E (x)', '7,908 / 0.41', '7,637 / 0.39', 'Average borrowing cost 7.25% (Q1 7.15%); net worth ₹19,359 cr'],
    ['H2FY27 guidance', 'Bookings ₹22,500-25,000 cr', 'FY27 ₹39,000 cr', 'FY27 bookings +15-20% YoY (above the ₹39,000 cr guidance); H2 collections ~₹15,000 cr, OCF ~₹7,000 cr, FCF positive'],
    ['FY28 guidance', 'OCF ₹11,000-12,000 cr', 'Unchanged', 'Collections ~₹30,000 cr; ~₹40,000 cr of booking value in the P&L by FY28; 20% reported ROE'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Pirojsha Godrej, Chairperson', 'While the headline bookings numbers for the quarter look muted, Q2 was a very strong operating quarter with sustenance sales growth of 83% year-on-year.', 'call'],
  ['Pirojsha Godrej, Chairperson', 'FY28, as we\'ve been indicating, is an important year for the company where the exceptional growth of the past 2 years becomes apparent in the reported financials under project completion accounting.', 'call'],
  ['Pirojsha Godrej, Chairperson', 'This was largely due again to the back-ended nature of deliveries this year, and we expect to see positive momentum, particularly in Q4.', 'call'],
  ['Rajendra Khetawat, CFO, on Mahalunge', 'Bulk of the profits were already accounted for in the past. And that\'s why you see that the sales and cost of sales are almost equal.', 'call'],
  ['Gaurav Pandey, MD & CEO', 'For quarter 3, 80% of whatever we needed was secured before even the quarter started because these were deferred launches.', 'call'],
  ['Gaurav Pandey, MD & CEO, on pricing', 'Generally, we\'ve not pushed pricing high in North markets, and we focused more on end user sales so that the quality of sale is higher.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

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
    ['Property revenue (₹ hundred cr)', [90, 190, 220], [90, 190, 220]],
    ['Property gross margin (%)', [33, 30, 29], [28, 30, 29]],
    ['Other income (₹ hundred cr)', [17.4, 13, 13.5], [20.8, 13, 13.5]],
    ['Tax rate (%)', [26.5, 26, 26], [22.5, 26, 26]],
  ],
};

const pb = V.blend.methods.find(m => m.key === 'pb'), nav = V.blend.methods.find(m => m.key === 'sotp');
const up = Math.round(V.upside), tpChg = (V.tp / prev.tp - 1) * 100;
const out = {
  symbol: 'GODREJPROP', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-23', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Cash and sustenance sales carry a launch-light quarter; the P&L still waits for Q4. BUY, target ₹${n0(V.tp)}`,
  verdict: `Operationally in line, a P&L that says little: bookings ₹8,008 cr (−6% YoY) were 21% below the guidance run-rate as launches slipped, but collections (+31%) and OCF were the best ever for a Q2. Reported PAT ₹${act.pat} cr beat our near-zero path on other income and a tax credit, not on operations. FY27E EPS −${Math.abs(r1((ne[0] / oe[0] - 1) * 100))}%, FY28-29E unchanged; target ₹${n0(V.tp)} ${Math.abs(tpChg) < 0.5 ? 'unchanged' : `(${r1(tpChg)}%)`}. At ₹${n0(M.price.last)} the stock offers ${up}% upside: BUY.`,
  takeaways: [
    `Bookings ₹8,008 cr (−6% YoY, −7% QoQ): only ~₹5,500 cr was launched (Bandra and Gurugram Sector-63A slipped to Q3), so 63% came from sustenance (₹5,054 cr, +83% YoY). H1 ₹16,659 cr (+7%) is 43% of the ₹39,000 cr guidance; management guides H2 ₹22,500-25,000 cr on a ~₹32,000 cr launch pipeline and FY27 growth of 15-20%.`,
    'Cash was the highlight: collections ₹5,318 cr (+31% YoY), OCF ₹1,584 cr (+33% YoY), construction outflow +31%. Net debt still rose ₹271 cr to ₹7,908 cr (0.41x) after ₹1,501 cr of land and approval spend and the ₹301 cr dividend.',
    `P&L: revenue ₹${n0(act.rev)} cr (+161% YoY) was mostly Mahalunge, Pune (₹1,589 cr) booked at almost no margin, so EBITDA was a ₹${-act.ebitda} cr loss. Other income ₹${act.oi} cr (our ₹300 cr) and a tax credit took PAT to ₹${act.pat} cr (−62% YoY; Motilal Oswal ₹${cons.pat} cr).`,
    'What changed: FY27E property margin cut to 28% from 33% (Mahalunge), offset by higher other income and a lower tax rate, so FY27E PAT is nearly unchanged; FY28E, where the ~₹40,000 cr of deliveries lands, is untouched. Method and multiple (3x Sep-28E book) unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The quarter neither proves nor breaks the thesis. Our BUY rests on FY28: about ₹40,000 cr of booking value reaching the P&L as handovers catch up with three years of record sales, and management reiterated both that and a 20% reported ROE in FY28. What Q2 adds is evidence on the two things that must happen first: construction (outflow +42% in H1, deliveries 3.4 msf of 13.5 msf) and cash (H1 OCF ₹1,983 cr, H2 guided at ~₹7,000 cr). Both are on track; deliveries remain back-ended to Q4, as in FY26.',
    `The P&L miss is accounting, not economics. Mahalunge was a JV whose profit GPL took earlier as fees and interest; after the partner's exit it was consolidated line by line, so ₹1,589 cr of revenue came with almost equal cost. We therefore cut the FY27E property gross margin from 33% to 28% on unchanged FY27E revenue of ₹9,000 cr. Other income (H1 ₹1,479 cr) and the H1 tax credit offset it: FY27E PAT ₹${n0(F.pat[0])} cr (was ₹${n0(old.pat[0])} cr), with H2 needing ~₹${n0(F.pat[0] - 504)} cr against H1's ₹504 cr.`,
    'Bookings are the watch item. Launches slipped into H2, and the 15-20% FY27 growth guidance now needs ₹22,500-25,000 cr in H2 against a previous best half of ~₹18,600 cr. Approvals for ~80% of Q3 launches were in hand before the quarter (CEO), which lowers the risk. A miss would not change our FY27-28E P&L (that is already sold) but would weigh on FY29E and the multiple.',
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E book ₹${n0(pb.metric)} a share`, Math.round(pb.value)],
      ['NAV at 1.0x (cross-check)', 'Book at 30-Sep-2026 plus PV of unbooked profit, launched stock and pipeline (other inputs as at initiation)', Math.round(nav.value)],
    ],
    text: `We keep the method and multiple (3x P/B on Sep-28E book: the stock's own median one-year-forward P/B since 2021 on today's capital base, adjusted for the realty peers' move); the quarter does not change that evidence. FY28-29E book barely moves, so the target is ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${up}% above the 26-Oct-2026 close of ₹${n0(M.price.last)}. The stock fell 4.4% on results day to ₹1,496.5 and closed +1.9% on 26-Oct. Motilal Oswal (24-Oct) cut its target to ₹2,200 from ₹2,350 on a higher WACC, the only post-results broker target we found; ours is above it. NAV at 1.0x is far lower (no premium, no unsigned projects).`,
    scen: [['Bear', SC.bear.tp, '2.65x book: occupancy certificates slip, launches miss again, margins fall 3 pt'], ['Base', V.tp, '3x Sep-28E book'], ['Bull', SC.bull.tp, '3.55x book: handovers on management\'s schedule, H2 bookings at the top of the range']],
  },
  risks: [
    'Handover timing: FY27E revenue needs ~₹7,000 cr in H2, mostly Q4; occupancy certificates or NCR construction bans (GRAP) can push it into FY28.',
    'Launch slippage: H1 launches were a third of the plan; H2 needs ~₹32,000 cr of launches for ₹22,500-25,000 cr of bookings.',
    'Margins on consolidation: more JV exits (management: 5-6 JVs left) can bring low-margin revenue like Mahalunge and settlement losses like Orris.',
    'Leverage and land spend: net debt rose to ₹7,908 cr; business development is opportunistic and could delay FCF.',
    'Demand and rates: Brent near $115 and weak equity markets (raised on the call); management sees no change in footfalls yet.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 26-Oct-2026: the 23-Oct-2026 results and presentation (BSE/NSE), the 23-Oct-2026 earnings call (audio posted that day; the transcript, filed 27-Oct, is cited for wording only), results-day news, Motilal Oswal\'s 24-Oct-2026 note, and the 26-Oct closing price (Screener.in daily series). The page\'s "Bloomberg" and "Method" cells, the "Industry vertical / Geography" and "CC" table headers and the key-financials footnote are template text from the TCS pilot: Godrej Properties is valued on P/B, and the tables above show bookings by city and operating lines in rupees.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`GODREJPROP Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PBT ${Math.round(est.pbt)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pbt}/${act.pat}`);

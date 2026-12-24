// PERSISTENT (Persistent Systems) Q2FY27 results update (dated 16-Oct-2026, the trading day after the 15-Oct-2026
// results; fact sheet filed 16:00 IST, call 17:00 IST, after market hours). Writes
// data/raw/PERSISTENT/research/updates/Q2FY27.json, read by public/update.html. New estimates/target/scenarios come
// from data/models/PERSISTENT.json; old estimates from history.json (initiation).
// Usage: node src/model.js PERSISTENT && node tools/authoring/PERSISTENT.update-Q2FY27.js && node src/model.js PERSISTENT
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PERSISTENT', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PERSISTENT.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-16';
if (M.meta.asOf !== DATE) throw new Error(`PERSISTENT model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 16-Oct-2026 close). The call was held on 15-Oct-2026 at 17:00 IST; its transcript was
// filed with NSE/BSE on 23-Oct-2026 and is cited for what was said on the call.
const SRC = {
  fs: { t: 'Persistent Q2FY27 investor presentation and fact sheet, filed with NSE/BSE 15-Oct-2026 16:00 IST', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/69eb4f2c-1eb5-4654-a500-c7bef33d2f19.pdf' },
  call: { t: 'Persistent Q2FY27 earnings call, 15-Oct-2026 17:00 IST (transcript filed with NSE/BSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/524eadda-3966-4f4f-8888-bfaf2cb0d69e.pdf' },
  upx: { t: 'Upstox, 16-Oct-2026 09:19 IST: results, Nagarro exceptional charge, 15-Oct close', url: 'https://upstox.com/news/market-news/earnings/persistent-systems-q2-results-profit-declines-27-qo-q-to-352-crore-as-margins-shrink-tcv-at-633-million/article-201927/' },
  dsij: { t: 'DSIJ, 16-Oct-2026: share reaction, JPMorgan on amortisation', url: 'https://insights.dsij.in/appmindshare/persistent-systems-shares-fall-4-as-q2-profit-drops-254-60064' },
  poll: { t: 'CNBC-TV18 Q2FY27 poll (sequential CC growth), via IndiaIPO IT Q2 preview', url: 'https://www.indiaipo.in/news/detail/it-q2-preview-large-cap-firms-seen-posting-weakest-growth-in-three-years-midcaps-may-outperform' },
  tl: { t: 'Trendlyne research-reports list: broker ratings and targets after Q2FY27 (15-16 Oct-2026)', url: 'https://trendlyne.com/' },
  scr: { t: 'Screener.in quarterly results and price series (consolidated)', url: 'https://www.screener.in/company/PERSISTENT/consolidated/' },
};

// GAM's Q2 estimate = the initiation path (assumptions.usdBuild._why and _marginWhy at 30-Sep-2026): US$ +4.8% QoQ on
// Q1's US$452.4 m (the large deal at 75-80% of run-rate), ₹95.3/US$, EBIT margin ~15.3% (Q1 16.0% less the 180-200 bp
// wage hike, about two-thirds recovered by the ramp; FY27E 16.0% needs Q3-Q4 at ~16.3-16.4%), D&A ~2.7% of revenue,
// treasury income ~₹38 cr + misc ₹3.5 cr, no FX gain or loss, finance cost ~₹21 cr, tax 23%; EPS on 15.775 cr shares.
const est = { usd: 452.4 * 1.048 };
est.rev = est.usd * 95.3 / 10; est.ebit = est.rev * 0.153; est.ebitda = est.ebit + est.rev * 0.0268;
est.pat = (est.ebit + 38 + 3.5 - 21) * 0.77; est.eps = est.pat / 15.775;
// Actual: PAT before the ₹185.3 cr Nagarro transaction cost (company's "operating PAT"); reported ₹351.5 cr / EPS ₹22.4.
const act = { rev: 4663.9, usd: 487.6, ebitda: 864.4, ebit: 697.7, pat: 495.2, rpat: 351.5, eps: 31.6, reps: 22.4 };
const q1 = { rev: 4303.2, usd: 452.4, ebitda: 802.2, ebit: 686.9, pat: 483.0, rpat: 483.0, eps: 30.9, reps: 30.9 };
const q2fy26 = { rev: 3580.7, usd: 406.2, ebitda: 683.8, ebit: 583.7, pat: 471.5, rpat: 471.5, eps: 30.3, reps: 30.3 };
const mg = (o, k) => o[k] / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue (US$ m)', a: act.usd, e: est.usd, c: null, y: q2fy26.usd, q: q1.usd, f: 'n1' },
    { k: 'CC growth QoQ (%)', a: 7.8, e: 4.8, c: 6.7, y: null, q: 4.1, f: 'pct', pp: true, note: 'Consensus = CNBC-TV18 poll' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act, 'ebitda'), e: mg(est, 'ebitda'), c: null, y: mg(q2fy26, 'ebitda'), q: mg(q1, 'ebitda'), f: 'pct', bp: true },
    { k: 'EBIT (₹ cr)', a: act.ebit, e: est.ebit, c: null, y: q2fy26.ebit, q: q1.ebit, f: 'n0' },
    { k: 'EBIT margin (%)', a: mg(act, 'ebit'), e: mg(est, 'ebit'), c: null, y: mg(q2fy26, 'ebit'), q: mg(q1, 'ebit'), f: 'pct', bp: true },
    { k: 'PAT before one-offs (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0', note: 'Excludes ₹185 cr Nagarro deal costs' },
    { k: 'PAT, reported (₹ cr)', a: act.rpat, e: null, c: null, y: q2fy26.rpat, q: q1.rpat, f: 'n0' },
    { k: 'EPS before one-offs (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n1' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation (US$ +4.8% QoQ, ₹95.3/US$, EBIT margin ~15.3% in the wage-hike quarter, no FX gain or loss, tax 23%). PAT before one-offs excludes ₹185.3 cr (pre- and post-tax, as disclosed) of Nagarro transaction costs booked as an exceptional item; reported PAT ₹351.5 cr. Below EBIT, Q2 carried an FX loss of ₹45.6 cr, a ₹11.6 cr mark-to-market loss on investments and higher finance cost (₹38 cr). No published consensus for margin or PAT was found; the street poll covered CC growth only.',
  src: [SRC.fs, SRC.call, SRC.poll, SRC.scr],
};

const ops = {
  verticals: [['Software, Hi-Tech & Emerging', 13.2, 28.5], ['BFSI', 6.8, 16.2], ['Healthcare & Life Sciences', 0.3, 12.0]],
  geos: [['North America', 10.9, 22.5], ['India', 1.2, 19.4], ['Europe', -10.0, -8.5], ['Rest of the World', -4.6, 67.0]],
  kpis: [
    ['TCV (US$ m)', '633.5', '1,146.2', 'New TCV 367.1 (Q1 952.2, incl. the US$650 m+ deal); deals slipped into Q3'],
    ['ACV (US$ m)', '481.0', '536.8', 'New ACV 262.3 (386.0); TTM ACV 1,964.8'],
    ['Top-5 clients (% of revenue)', '38.1', '33.2', 'Top-10 46.8% (43.0%): the large-deal ramp'],
    ['Headcount', '29,598', '28,640', `Net +${n0(29598 - 28640)}`],
    ['Utilisation (%)', '85.8', '86.5', 'Hiring ahead of the large-deal ramp'],
    ['TTM attrition (%)', '11.9', '12.3', ''],
    ['DSO billed / incl. unbilled (days)', '50 / 74', '61 / 86', 'Record collections'],
    ['OCF / PAT, TTM (%)', '96.6', '76.2', 'Excludes Nagarro costs'],
    ['Amortisation (₹ cr)', '141.6', '90.9', '~US$4 m a quarter of licences taken over in the large deal'],
    ['Hedges (US$ m / avg ₹)', '500 / 95.6', '500 / 93.3', ''],
    ['Cash and investments (₹ cr)', '3,000', '2,704', 'After the final dividend and Nagarro costs'],
  ],
  src: [SRC.fs, SRC.call],
};

const quotes = [
  ['Sandeep Kalra, CEO', 'It was underpinned by two large things ... a large deal that we did with one of the largest tech customers we have. The second one is basically a vendor consolidation exercise that happened in one of the largest financial services customers that we have.', 'call'],
  ['Vinit Teredesai, CFO', 'This investment in the third-party tools and licenses led to an increase in the quarterly amortization of approximately USD 4 million, which had an impact of 90 basis points on our Q2 EBIT margin.', 'call'],
  ['Vinit Teredesai, CFO', 'As we optimize the cost as well as our revenue also increases, this will gradually come down.', 'call'],
  ['Sandeep Kalra, CEO', 'We want to be in the 16 to 17% range, that is our aspiration ... We don\'t give forward looking guidance.', 'call'],
  ['Sandeep Kalra, CEO', 'We had a few deals that slipped over into this quarter, no excuses, we could have done better ... The slowdown of decision making in the last few weeks was pretty apparent.', 'call'],
  ['Vinit Teredesai, CFO', 'Over the next two quarters, we expect an incremental amount ranging between USD 25 to 30 million to be incurred towards the Nagarro transaction.', 'call'],
  ['Sandeep Kalra, CEO', 'We expect the deal closure by Q4-CY26 or Q1-CY27.', 'call'],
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
    ['US$ revenue growth (%)', [16.6, 15.1, 14.0], [17.9, 14.3, 14.0]],
    ['INR/US$', [95.52, 96.95, 98.41], [95.66, 97.09, 98.55]],
    ['EBIT margin (%)', [16.0, 16.3, 16.5], F.ebit.map((e, i) => r1(e / F.sales[i] * 100))],
    ['D&A (% of revenue)', [2.65, 2.52, 2.42], F.dep.map((e, i) => r1(e / F.sales[i] * 100))],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const epsChg = ne.map((v, i) => (v / oe[i] - 1) * 100);
const out = {
  symbol: 'PERSISTENT', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-15', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Growth beat, but the large deal brings its own amortisation; EPS cut ~5-6%, SELL retained',
  verdict: `A clear revenue beat, a 30 bp margin miss and a 10% miss on profit before one-offs. We cut FY27-29E EPS by ${Math.min(...epsChg.map(v => Math.abs(v))).toFixed(1)}-${Math.max(...epsChg.map(v => Math.abs(v))).toFixed(1)}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% above our target: SELL.`,
  takeaways: [
    `Revenue US$${act.usd} m, +7.8% QoQ CC (our +4.8%, CNBC-TV18 poll +6.7%), +20.0% YoY; ₹${n0(act.rev)} cr, 3% above our path. Two large ramps did it: the US$650 m+ Hi-Tech deal (Software/Hi-Tech +13% QoQ) and a vendor consolidation at a large BFSI client (+7%). HLS was flat and Europe fell 10% QoQ; top-5 clients are now 38% of revenue.`,
    `EBIT margin 15.0% (Q1 16.0%, our ~15.3%): the wage hike (net -140 bp) and, new, ~US$4 m a quarter of amortisation on licences taken over in the large deal (-90 bp), which the CFO says stays in the base. EBITDA margin held at 18.5%.`,
    `PAT before one-offs ₹${n0(act.pat)} cr (our ₹${n0(est.pat)} cr): an FX loss (₹46 cr), an investment mark-to-market loss and higher finance cost on top of the margin. Reported PAT ₹${n0(act.rpat)} cr after ₹185 cr of Nagarro deal costs; a further US$25-30 m is due over two quarters (kept out of our forecasts).`,
    `What changed: FY27E US$ growth up to 17.9% (16.6%), but EBIT margin down ~60 bp to 15.4% / 15.7% / 16.0% for FY27-29E and below-EBIT costs higher; EPS falls ${Math.min(...epsChg.map(v => Math.abs(r1(v))))}-${Math.max(...epsChg.map(v => Math.abs(r1(v))))}%. Same 22x Sep-28E P/E; the stock at ${r1(M.price.last / (pe.metric))}x Sep-28E EPS still prices in more than the base case.`,
  ],
  results, ops, quotes,
  view: [
    'Growth is better than we modelled and the quarter confirms Persistent can win and ramp very large deals: H1 US$ revenue is +18.1% YoY. But the shape of that growth is more concentrated (top-5 clients 38% of revenue, from 33%) and Q2 bookings were softer (TCV US$634 m, new TCV US$367 m; management concedes deals slipped). We take FY27E US$ growth to 17.9% (+2.5% QoQ in Q3 and Q4) and trim FY28E to 14.3% on the higher base.',
    'The margin story is worse. The large deal is an outcome-based takeover of 20 software products that carries third-party licences and cloud spend; Persistent capitalised ~US$100 m of these and amortises ~US$4 m a quarter. That puts a 90 bp drag in the base that fades only with scale and FinOps savings. Management repeats 16-17% as an "aspiration", not guidance; we model 15.4% / 15.7% / 16.0% (was 16.0 / 16.3 / 16.5%), with D&A at ~3.3% of revenue (was ~2.5%).',
    'Below EBIT, FX losses in both quarters (₹151 cr in H1) and finance cost on receivables financing take another ₹100 cr off FY27E. Nagarro (94% tendered, closing Q4CY26/Q1CY27, a US$450 m equity raise approved) is still outside our numbers; deal costs of ~US$50 m in all are one-offs and would hit reported EPS further.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (22x P/E on Sep-28E EPS: Persistent's median one-year-forward P/E since 2021 of 33.2x times the IT sector's de-rating factor of 0.66, set at initiation); sixteen days on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 16-Oct-2026 close of ₹${n0(M.price.last)}. The stock fell 1.7% on 16-Oct (low ₹5,492) from ₹5,840. Post-results targets run from ₹3,718 (BOBCAPS, Sell) to ₹5,670 (ICICI Securities, Hold), ₹6,550 (PL, ICICI Direct) and ₹6,700 (MOSL); most of the street pays 32-37x FY28E for the growth, which our house rule does not.`,
    scen: [['Bear', SC.bear.tp, '18x: AI deflation hits product engineering, top client slows, EBIT ~15%'], ['Base', V.tp, '22x Sep-28E'], ['Bull', SC.bull.tp, '26x: more mega-deals, USD growth 18-19% a year, EBIT 16.5-17%']],
  },
  risks: [
    'Upside risk to a SELL: another mega-deal or faster licence-cost savings would lift both growth and margin; the street pays far above our multiple.',
    'Concentration: top-5 clients are 38% of revenue and one Hi-Tech client drives the growth; a slowdown there would cut growth sharply.',
    'Nagarro: closing, integration and leverage (the €1.4 bn bridge to be refinanced with debt and up to US$450 m of equity); one-off costs of ~US$50 m weigh on reported EPS.',
    'Margins: the licence amortisation could persist or grow with more "software reinvention" deals.',
    'Rupee and hedges: FX losses in both quarters of H1; a sharp rupee move changes revenue and other income.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Oct-2026: the 15-Oct-2026 results, fact sheet and earnings call, results-day news and broker notes of 15-16 Oct, and the 16-Oct closing price (Screener.in). The QIP of 26-Oct-2026 is later and not used; EPS is on the pre-QIP 15.775 cr shares.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`PERSISTENT Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS chg ${epsChg.map(r1)}`);

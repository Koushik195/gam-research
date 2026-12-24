// LTM (LTIMindtree) Q2FY27 results update (dated 19-Oct-2026, the trading day after the 16-Oct-2026 results; Fri board
// meeting, call the same evening). Writes data/raw/LTM/research/updates/Q2FY27.json, read by public/update.html.
// New estimates/target/scenarios come from data/models/LTM.json; old estimates from history.json (initiation).
// Usage: node src/model.js LTM && node tools/authoring/LTM.update-Q2FY27.js && node src/model.js LTM
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'LTM', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'LTM.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-19';
if (M.meta.asOf !== DATE) throw new Error(`LTM model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 19-Oct-2026 close).
const SRC = {
  call: { t: 'LTM Q2FY27 earnings call, 16-Oct-2026 (transcript filed with NSE/BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=26917075-8e44-4188-bc41-9454cdf8ac19.pdf' },
  pr: { t: 'LTM Q2FY27 financial results and investor release, 16-Oct-2026 (BSE filing)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=0fbd3be1-6927-4e62-a7e1-577a1cdb3236.pdf' },
  ipo: { t: 'IndiaIPO, 19-Oct-2026: Bloomberg consensus (revenue, PAT), Nomura and MOSL views', url: 'https://www.indiaipo.in/news/detail/ltm-share-price-plunges-5-after-mixed-q2-is-it-a-buy-or-sell-now' },
  bt: { t: 'Business Today, 17-Oct-2026 09:52 IST: HDFC Institutional Equities, Nuvama, MOSL after Q2', url: 'https://www.businesstoday.in/markets/stocks/story/ltm-shares-down-28-in-2026-buy-amid-pivot-towards-short-term-ai-deals-target-prices-562221-2026-10-17' },
  pl: { t: 'Prabhudas Lilladher Q2FY27 result update, 18-Oct-2026 (HOLD, TP ₹4,240)', url: 'https://plindia.com/ResReport/LTM-18-10-26-PL.pdf' },
  scr: { t: 'Screener.in quarterly results and daily price (consolidated)', url: 'https://www.screener.in/company/LTM/consolidated/' },
};

// GAM's Q2 estimate = the initiation path (assumptions _why/_marginWhy/_otherIncomeWhy at 30-Sep-2026): US$ +1.75% QoQ
// on Q1's US$1,223.5 m (the 1.5-2% a quarter that gives FY27E US$5,025 m), Rs95.3/US$, EBIT margin 15.95% (Q2-Q4
// "~15.9-16.0%"), other income ~Rs47 cr (FY27E ~Rs200 cr less Q1's Rs58 cr ex the Voicing.AI gain, over three quarters),
// finance cost Rs78 cr, tax 25.5%, no minorities; EPS on 29.66 cr shares.
const est = { usd: 1223.5 * 1.0175 };
est.rev = est.usd * 95.3 / 10; est.ebit = est.rev * 0.1595; est.oi = 47; est.pat = (est.ebit + est.oi - 78) * 0.745; est.eps = est.pat / 29.66;
const act = { rev: 11807.6, usd: 1235.2, ebit: 1838.1, oi: 91.5, pat: 1397.9, eps: 47.2 };   // PAT attributable to owners
const q1 = { rev: 11608.0, usd: 1223.5, ebit: 1799.3, oi: 255.4, pat: 1466.3, eps: 49.5 };
const q2fy26 = { rev: 10394.3, usd: 1180.1, ebit: 1648.1, oi: 300.4, pat: 1401.1, eps: 47.3 };
const mg = o => o.ebit / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: 11787, y: q2fy26.rev, q: q1.rev, f: 'n0', note: 'Consensus = Bloomberg' },
    { k: 'Revenue (US$ m)', a: act.usd, e: est.usd, c: null, y: q2fy26.usd, q: q1.usd, f: 'n0' },
    { k: 'CC growth QoQ (%)', a: 1.1, e: 1.75, c: null, y: null, q: 0.3, f: 'pct', pp: true },
    { k: 'EBIT (₹ cr)', a: act.ebit, e: est.ebit, c: null, y: q2fy26.ebit, q: q1.ebit, f: 'n0' },
    { k: 'EBIT margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0', note: 'Q1 incl. ₹198 cr Voicing.AI gain' },
    { k: 'PAT, attributable (₹ cr)', a: act.pat, e: est.pat, c: 1494, y: q2fy26.pat, q: q1.pat, f: 'n0', note: 'Consensus = Bloomberg' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n1' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation (US$ +1.75% QoQ, ₹95.3/US$, EBIT margin ~15.95%, other income ~₹47 cr, tax 25.5%). PAT is attributable to owners (reported ₹1,380 cr before a ₹18 cr minority loss in the Saudi JV). Q1FY27 PAT includes the ₹198 cr pre-tax Voicing.AI fair-value gain.',
  src: [SRC.pr, SRC.ipo, SRC.scr],
};

const ops = {
  verticals: [['Financial Services', 3.1, 0.4], ['Consumer', 0.3, 8.6], ['Technology & Services', -4.0, 7.0], ['Production', 3.7, 7.4]],
  geos: [['North America', 1.5, 4.8], ['Europe', 1.0, 7.2], ['Rest of the World', -1.4, 4.4]],
  kpis: [
    ['Order inflow (US$ bn)', '1.26', '1.68', 'Short-tenure AI deals; Q2FY26: 1.59'],
    ['AI revenue (% of revenue)', '13.4', '', '+40% YoY; Enterprise + Business AI +47% YoY'],
    ['Headcount', '88,835', '87,886', 'Net +949; 1,743 freshers'],
    ['Utilisation ex trainees (%)', '86.4', '86.4', ''],
    ['TTM attrition (%)', '14.1', '14.2', ''],
    ['Active clients / US$100 m+', '729 / 3', '740 / 2', 'New US$100 m+ Financial Services client'],
    ['Top-5 client share (%)', '22.9', '23.5', 'Top-10: 31.4% (32.0%)'],
    ['DSO incl. unbilled (days)', '84', '85', 'Billed: 57 (56)'],
    ['FCF / PAT (%)', '24', '63', 'Gratuity funding, dividend TDS, advance tax'],
    ['Hedges outstanding (US$ m) / avg rate', '4,825 / 96.17', '5,031 / 95.17', 'Period-end ₹95.83/US$'],
    ['Interim dividend (₹/share)', '25', '', '+13.6% YoY'],
  ],
  src: [SRC.pr, SRC.call],
};

const quotes = [
  ['Venu Lambu, CEO & MD', 'Otherwise we would have been somewhere like 1.7% or 1.8% quarter-on-quarter growth ... the situation in Saudi is beyond our control.', 'call'],
  ['Venu Lambu, CEO & MD', 'When we started in Q1, I made a promise that every quarter will be better than the previous quarter ... Q3 and Q4 will be better quarters.', 'call'],
  ['Venu Lambu, CEO & MD', 'FY27 overall year growth coming to the FY26, that is our endeavor. We will try ... coming as close as we can.', 'call'],
  ['Venu Lambu, CEO & MD', 'This quarter we saw majority of those deals were AI-led deals ... shorter duration deals, but it has a great opportunity for faster revenue acceleration.', 'call'],
  ['Venu Lambu, CEO & MD', 'This was expected. This was seasonal renewal ... we will be back to the normal growth trajectory in the tech vertical.', 'call'],
  ['Vipul Chandra, CFO', 'We are still working towards maintaining our margin at similar levels to last year.', 'call'],
  ['Vipul Chandra, CFO', 'We expect to receive all the approvals in Q3 as previously communicated (Randstad digital businesses).', 'call'],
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
    ['US$ revenue growth (%)', [5.5, 6.7, 7.0], [4.9, 6.7, 7.0]],
    ['INR/US$', [95.44, 96.87, 98.32], [95.52, 96.96, 98.41]],
    ['EBIT margin (%)', [15.8, 16.0, 16.1], [15.65, 15.9, 16.0]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const epsChg = ne.map((v, i) => (v / oe[i] - 1) * 100);
const out = {
  symbol: 'LTM', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-16', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Saudi drag and a soft margin, but Financial Services is back; small cuts, BUY retained',
  verdict: `A slight miss on growth and margin, in line on profit. We trim FY27-29E EPS by ${Math.min(...epsChg.map(v => Math.abs(v))).toFixed(1)}-${Math.max(...epsChg.map(v => Math.abs(v))).toFixed(1)}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Revenue US$${n0(act.usd)} m, +1.1% QoQ CC (our ~1.75%), +5.1% YoY; ₹${n0(act.rev)} cr matched Bloomberg consensus. The CEO puts the Saudi (Middle East) loss at 0.6-0.7 pt of growth; Technology & Services fell 4% QoQ on its top client's July renewal cycle.`,
    `Financial Services, our weakest call, did best: +3.1% QoQ CC, back to YoY growth (+0.4%), and a new US$100 m+ client. Production +3.7% QoQ as CBDT started to bill.`,
    `EBIT margin 15.6% (+10 bp QoQ; our ~15.95%). Attributable PAT ₹${n0(act.pat)} cr was in line with our ₹${n0(est.pat)} cr (other income ₹92 cr, better than our hedge-loss path) but 6% below Bloomberg's ₹1,494 cr, which did not carry the hedge losses.`,
    `Order inflow fell to US$1.26 bn (Q1 1.68) as LTM pivots to short-tenure AI deals; FCF/PAT 24% on one-offs. We cut FY27E US$ growth to 4.9% (5.5%) and EBIT margin by 10-15 bp; 21.5x Sep-28E P/E unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The thesis holds but the year is pushed back slightly. We expected Q2-Q4 growth of ~1.75% a quarter; Q2 delivered 1.1% because of a Saudi business we cannot forecast and a seasonal tech renewal we under-weighted. Ex-Saudi, growth was ~1.7-1.8% (CEO), on our path. Financial Services, which we had at +2% for FY27, is now running ahead; we raise it to +3% and cut Consumer, Technology and Production.',
    'Margins: management now talks of FY27 margin "at similar levels to last year" (~15.4%) including Randstad amortisation, not of expansion. H1 is 15.55%; we model 15.65% for FY27E (was 15.8%) and keep a slow climb to 16.0% by FY29E. Other income was better than we feared: hedges outstanding are now at an average ₹96.17, above spot, so we ease the FY27-28E hedge drag; that offsets about half the EBIT cut.',
    'Order inflow (US$1.26 bn, 1.0x quarterly revenue) is the weak spot: management says AI deals are short and bill quickly, and promises an ACV split in a quarter or two. We leave FY28-29E segment growth unchanged for now; Randstad digital (US$500 m+ revenue, approvals expected in Q3) stays outside our numbers until it closes.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and multiple (21.5x P/E on Sep-28E EPS: LTM's post-merger median forward P/E of 29.7x less the IT peers' 28% de-rating, set at initiation); nineteen days on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 19-Oct-2026 close of ₹${n0(M.price.last)}. The stock ran up 12% from ₹3,915 to ₹4,390 in the week before results and fell 2.9% on 19-Oct. Post-results targets range from ₹4,240 (Prabhudas Lilladher, HOLD) and ₹4,410 (Nomura, Neutral) to ₹5,050 (MOSL), ₹5,200 (Nuvama) and ₹5,225 (HDFC Inst.).`,
    scen: [['Bear', SC.bear.tp, '19x: Saudi and AI deflation persist, growth 2-4% US$, margin 14.5-15%'], ['Base', V.tp, '21.5x Sep-28E'], ['Bull', SC.bull.tp, '23.5x: FS recovery broadens, AI deals scale, margin to ~17%']],
  },
  risks: [
    'Middle East: the Saudi JV business (in Technology & Services and Rest of World) could fall further.',
    'Bookings: order inflow at 1.0x quarterly revenue; if short AI deals do not repeat, FY28E growth is at risk.',
    'Top-client concentration (top 5 = 23% of revenue) and AI-led deflation on renewals.',
    'Hedge book (US$4.8 bn) and the rupee: a sharp rupee rally would hurt EBIT and reverse the hedge gains.',
    'Randstad digital integration and margin dilution once it closes (Q3-Q4FY27).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 19-Oct-2026: the 16-Oct-2026 results, investor release and earnings call, results-day and 17-19 Oct news, and the 19-Oct closing price (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`LTM Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS chg ${epsChg.map(r1)}`);

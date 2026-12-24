// Wipro Q2FY27 results update (dated 16-Oct-2026, the trading day after the 15-Oct-2026 results).
// Writes data/raw/WIPRO/research/updates/Q2FY27.json, read by public/update.html. Numbers that come from the
// model (new estimates, target, scenarios) are read from data/models/WIPRO.json; the old estimates are the
// initiation's, from history.json. Usage: node src/model.js WIPRO && node tools/authoring/WIPRO.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'WIPRO', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'WIPRO.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-16';
if (M.meta.asOf !== DATE) throw new Error(`WIPRO model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by 16-Oct-2026). The press release and datasheet figures are taken as reported on
// results day by the outlets below (they agree with each other and with Screener's quarterly table).
const SRC = {
  call: { t: 'Wipro Q2FY27 earnings call, 15-Oct-2026 (quotes as reported by CRN Asia, Oct-2026)', url: 'https://www.crnasia.com/india/news/2026/wipro-q2-earnings-we-will-continue-to-make-these-investments-even-when-they-create-near-term-margin-headwinds-ceo-says' },
  pr: { t: 'Wipro Q2FY27 results press release (15-Oct-2026), as reported by PSU Connect', url: 'https://www.psuconnect.in/financial/wipro-q2-fy27-it-services-flat-qoq-margin-improves-to-16-5' },
  bt: { t: 'Business Today, 15-Oct-2026: Wipro Q2 profit slips slightly YoY to Rs3,201 crore', url: 'https://www.businesstoday.in/markets/stocks/story/wipro-q2-profit-slips-slightly-yoy-to-rs-3201-crore-revenue-climbs-9-561842-2026-10-15' },
  nt: { t: 'NiftyTrader, 16-Oct-2026 (11:24 IST): polls (CNBC-TV18, LSEG), broker previews and post-results targets', url: 'https://www.niftytrader.in/markets/wipro-q2-fy27-results-200target-large-deal/' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBIT = operating profit less depreciation); 16-Oct-2026 close', url: 'https://www.screener.in/company/WIPRO/consolidated/' },
};

// Q2FY27 actual, our implied Q2 estimate and the street. GAM's Q2 estimate is the path stated in the
// initiation (assumptions.usdBuild._why / _marginWhy): H1 IT Services ~US$5,210 m, so Q2 = 5,210 - Q1 2,614.5
// = US$2,595.5 m (-0.7% QoQ, inside the -1.5% to +0.5% guide) at the guide's Rs94.5/US$, plus ~Rs100 cr of IT
// Products/reconciliation; IT Services EBIT margin 16.2% (16.0% in Q1 rising to the 16.3% FY27 average), less
// the ~0.3 pp Screener mapping, plus Q1 D&A of Rs804 cr = EBITDA; other income Rs730 cr (post-payout run-rate
// Rs665 cr + yield on the Q1 cash build), finance cost Rs459 cr ((FY27E 1,850 - Q1 473) / 3), tax and
// minorities 23.3%, EPS on 990.4 cr shares.
const est = { usd: 2595.5, ccq: (2595.5 / 2614.5 - 1) * 100, itsm: 16.2 };
est.rev = est.usd * 94.5 / 10 + 100; est.ebit = est.rev * (est.itsm - 0.3) / 100; est.ebitda = est.ebit + 804;
est.pat = (est.ebit + 730 - 459) * (1 - 0.233); est.eps = est.pat / sh;
const act = { rev: 24753, usd: 2611.5, ebitda: 4863, ebit: 4863 - 877, pat: 3200.6, eps: 3.23, itsm: 16.5 };
const q1 = { rev: 24479, usd: 2614.5, ebitda: 4633, ebit: 4633 - 804, pat: 3356, eps: 3.38, itsm: 16.0 };
const q2fy26 = { rev: 22697, usd: 2611.5 / 1.003, ebitda: 4372, ebit: 4372 - 692, pat: 3262, eps: 3.10, itsm: 16.7 };
const mg = (o, k) => o[k] / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: 24627, y: q2fy26.rev, q: q1.rev, f: 'n0', note: 'Consensus = LSEG average' },
    { k: 'IT Services revenue (US$ m)', a: act.usd, e: est.usd, c: null, y: q2fy26.usd, q: q1.usd, f: 'n0' },
    { k: 'IT Services CC growth QoQ (%)', a: 0.0, e: est.ccq, c: -1.0, y: null, q: null, f: 'pct', pp: true, note: 'Consensus = previews: Jefferies -1.4%, Nuvama -1%, MOSL -0.5%' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act, 'ebitda'), e: mg(est, 'ebitda'), c: null, y: mg(q2fy26, 'ebitda'), q: mg(q1, 'ebitda'), f: 'pct', bp: true },
    { k: 'IT Services EBIT margin (%)', a: act.itsm, e: est.itsm, c: null, y: q2fy26.itsm, q: q1.itsm, f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: 3248.6, y: q2fy26.pat, q: q1.pat, f: 'n0', note: 'Consensus = CNBC-TV18 poll' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation (IT Services US$2,595.5 m, -0.7% QoQ, ₹94.5/US$, IT Services EBIT margin 16.2%, other income ₹730 cr, finance cost ₹459 cr, 23.3% tax and minorities). PAT is attributable to shareholders. Q2FY26 IT Services revenue derived from the reported +0.3% YoY.',
  src: [SRC.pr, SRC.scr, SRC.nt],
};

const ops = {
  verticals: [['BFSI', 1.0, 1.3], ['IT Services (total)', 0.0, 0.6]],
  geos: [['Americas 1 (SMU)', -2.0, -2.7], ['Americas 2 (SMU)', 0.9, -4.7], ['Europe (SMU)', 0.6, 5.1], ['APMEA (SMU)', 3.1, 13.3]],
  kpis: [
    ['Total bookings (US$ m)', '2,595', '~3,370', '-22.9% QoQ CC, about 45% lower YoY; Q1 derived from the QoQ change'],
    ['Large-deal bookings (US$ m)', '674', '~1,630', '-58.6% QoQ CC, -76% YoY; nine large deals; two slipped into Q3'],
    ['IT Services EBIT margin (%)', '16.5', '16.0', '+50 bp QoQ, -20 bp YoY'],
    ['Voluntary attrition, LTM (%)', '13.8', '', ''],
    ['Operating cash flow (₹ cr)', '5,305', '~3,290', '165.8% of net income; +61% QoQ'],
    ['AI-native unit (engineers)', '2,000+', '', 'Launched Apr-2026'],
    ['Q3FY27 guide (US$ m)', '2,571-2,625', '', '-1.5% to +0.5% QoQ CC; furloughs'],
  ],
  src: [SRC.pr, SRC.call, SRC.nt],
};

const quotes = [
  ['Srini Pallia, CEO & MD', 'In this quarter, the demand environment has remained largely unchanged.', 'call'],
  ['Srini Pallia, CEO & MD', 'This balance between efficiency and growth is shaping demand across industries.', 'call'],
  ['Srini Pallia, CEO & MD', 'We will continue to make these investments, even when they create near-term margin headwinds.', 'call'],
  ['Srini Pallia, CEO & MD', 'They enhance our strategic position, expand our addressable markets and build a stronger foundation for future growth.', 'call'],
  ['Srini Pallia, CEO & MD', 'AI will open up new avenues for growth and accelerate demand for higher-value transformation.', 'call'],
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
    ['IT Services US$ growth (%)', [-0.5, 1.6, 2.7], [-0.3, 1.3, 2.7]],
    ['INR/US$', [94.3, 96.2, 98.1], [95.23, 97.1, 99.1]],
    ['IT Services EBIT margin (%)', [16.3, 16.6, 16.8], [16.4, 16.7, 16.8]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'WIPRO', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-15', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Flat quarter, better margin, bookings slump. Estimates broadly unchanged; the rally takes us to HOLD',
  verdict: `A small beat on revenue and margin, in line on profit. EPS moves by less than 0.5%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). The stock is up ${Math.round((M.price.last / prev.price - 1) * 100)}% since our initiation; at ₹${r1(M.price.last)} upside is ${Math.round(V.upside)}%: HOLD (was BUY).`,
  takeaways: [
    `IT Services US$${n0(act.usd)} m, flat QoQ in CC (our path -0.7%, previews -0.5% to -1.4%), near the top of the -1.5% to +0.5% guide. Revenue ₹${n0(act.rev)} cr (+9.1% YoY) was 0.5% above the LSEG average, helped by a weaker rupee (~₹95.8/US$).`,
    `IT Services EBIT margin 16.5% (+50 bp QoQ; our 16.2%). Attributable PAT ₹${n0(act.pat)} cr was in line with our path (₹${n0(est.pat)} cr) and 1.5% below the CNBC-TV18 poll: lower other income (₹764 cr vs ₹979 cr in Q1, after the June buyback payout) and higher finance cost (₹545 cr).`,
    'The weak spot is bookings: total US$2.6 bn (-22.9% QoQ CC) and large deals US$674 m (-58.6%); two deals slipped into Q3. Americas 1 fell 2% QoQ; APMEA (+3.1%) and Americas 2 (+0.9%) grew.',
    `The Q3 guide (-1.5% to +0.5% CC) repeats Q2's. We raise FY27E US$ growth slightly (-0.3% from -0.5%) and margins by 10-20 bp, but cut FY28E Americas 1 growth for weak bookings. Method and 14x Sep-28E P/E unchanged; target ₹${n0(V.tp)}.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter is a little better than the path we set at initiation: revenue held flat rather than slipping, Americas 2 and BFSI grew again after the Q1 client-specific issue, and margins rose 50 bp in a quarter of continued investment (AI-native unit, acquisitions). That supports the initiation view that Wipro is stabilising, not recovering.',
    'Bookings are the new worry. Large deals of US$674 m are a quarter of last year\'s US$2.9 bn, and the thesis for FY28 depended on the Q1 large deals ramping and Americas returning to growth. Management says two deals slipped into Q3 and calls the Q3 pipeline strong; we take a cautious middle path, cutting FY28E Americas 1 growth from +1% to 0% (FY28E US$ growth +1.3%, was +1.6%).',
    'Margins: we lift IT Services EBIT to 16.4% / 16.7% / 16.8% for FY27-29E (was 16.3 / 16.6 / 16.8), still below the 17-17.5% band management wants. Higher amortisation (D&A ₹877 cr in Q2) and finance cost (₹545 cr) absorb the gain, so EPS is ~unchanged: FY27E ₹13.2, FY28E ₹13.9. The weaker rupee (FY27E ₹95.2/US$, was ₹94.3) adds ~1% to rupee revenue.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (14x Sep-28E EPS: Wipro's own forward-P/E median cut by the IT sector's de-rating, set at initiation); one quarter does not change that evidence. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}; the P/E value of ₹${r1(pe.value)} rounds down to the nearest ₹5). The change in rating is the price, not the view: the stock rose from ₹${prev.price} at initiation to ₹${r1(M.price.last)} on 16-Oct-2026 (~6% on results day, from ₹174.05 on 15-Oct), leaving ${Math.round(V.upside)}% upside, inside the HOLD band. Post-results street targets on 16-Oct ran from ₹143 (Nirmal Bang, Sell) to ₹200 (Nomura, Buy; Dam Capital ₹180, PL ₹166): our ₹${n0(V.tp)} sits at the top of that range.`,
    scen: [['Bear', SC.bear.tp, '11x: AI deflation spreads, Americas keeps shrinking, IT Services EBIT ~15%'], ['Base', V.tp, '14x Sep-28E'], ['Bull', SC.bull.tp, '17x: large deals ramp, AI accretive, margin back to 17-17.5%']],
  },
  risks: [
    'Bookings: a second weak quarter of large deals would push the FY28 recovery out; slipped deals may not close in Q3.',
    'AI-led deflation on renewals faster than new AI work; Americas 1 (health, consumer) keeps shrinking.',
    'Margin: management will invest "even when they create near-term margin headwinds"; a wage hike from Mar-2027.',
    'Rupee appreciation (each 1% ≈ 1% of revenue and ~25 bp of margin).',
    'Acquisitions bought for growth at low margins; higher amortisation and finance cost.',
    'Upside risk to a HOLD: a sharp bookings rebound in Q3 or a further buyback.',
  ],
  estimates,
  street: { range: '143-200', note: 'Post-results targets on 16-Oct-2026 (NiftyTrader): Nomura Buy 200, Dam Capital Neutral 180, PL Hold 166, Nirmal Bang Sell 143.' },
  asOfNote: 'Written with information public by the close on 16-Oct-2026: the 15-Oct-2026 results, press release and earnings call as reported on results day, results-day news and polls, and the 16-Oct closing price (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`WIPRO Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} ebitda ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.pat}`);

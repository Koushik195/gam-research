// Aurobindo Pharma Q2FY27 results update (dated 5-Nov-2026, the trading day after the 4-Nov-2026 results; call held
// 5-Nov-2026 morning). Writes data/raw/AUROPHARMA/research/updates/Q2FY27.json, read by public/update.html. New estimates,
// target and scenarios come from data/models/AUROPHARMA.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js AUROPHARMA && node tools/authoring/AUROPHARMA.update-Q2FY27.js && node src/model.js AUROPHARMA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AUROPHARMA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AUROPHARMA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`AUROPHARMA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const SH_POST = 57.54; // post-buyback shares (cr); the engine EPS is on the FY26 count (58.09 cr)

// Sources (all public by the close on 5-Nov-2026). The call was held on 5-Nov-2026 (morning); the transcript was filed on
// 11-Nov-2026, so it is cited by call date.
const SRC = {
  ppt: { t: 'Aurobindo Pharma Q2FY27 earnings presentation, filed with BSE/NSE 4-Nov-2026 (19:43 IST)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/dd473eb4-9278-410e-9166-daa5e671f689.pdf' },
  call: { t: 'Aurobindo Pharma Q2FY27 earnings call, 5-Nov-2026 (transcript filed with BSE 11-Nov-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/86424134-1eaa-4a3a-8d33-bfadb65d86e5.pdf' },
  pti: { t: 'PTI, "Aurobindo Pharma posts 32.5 pc rise in Q2 net profit on record revenue", 5-Nov-2026 10:37 IST (via HDFC Sky)', url: 'https://hdfcsky.com/news/aurobindo-pharma-posts-32-5-pc-rise-in-q2-net-profit-on-record-revenue' },
  poll: { t: 'CNBC-TV18 poll (EBITDA ₹2,006 cr, margin 20.6%), as reported by Multibagg on results day', url: 'https://www.multibagg.ai/market-pulse/articles/aurobindo-pharma-q2-profit-revenue-cmw2i6pz700c62mtk76smpqwi' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily price series (5-Nov-2026 close ₹1,785)', url: 'https://www.screener.in/company/AUROPHARMA/consolidated/' },
  init: { t: 'GAM Research, Aurobindo Pharma initiation, 30-Sep-2026 (assumptions and business-line build)', url: '' },
};

// GAM's Q2 estimate = the Q2-Q4 path implied by the initiation's FY27E business lines after Q1 (assumptions.businessLines):
// US (US$1,800mn - Q1 399) / 3 = US$467mn and Europe (EUR1,105mn - 267) / 3 = EUR279mn, GM (460 - 113) / 3 = US$116mn,
// ARV (140 - 35) / 3 = US$35mn at ₹94.5/US$ and ₹110/EUR; APIs (FY26 ₹4,047 cr x 1.10 - Q1 ₹1,049 cr) / 3. EBITDA margin =
// the Q2-Q4 margin implied by FY27E (₹8,250 cr - Q1 ₹1,881 cr) / (₹39,287 cr - ₹9,150 cr); D&A, other income and interest =
// (FY27E - Q1) / 3; tax 29% (the initiation's Q2-Q4 rate); EPS on 57.54 cr post-buyback shares.
const est = { usd: (1800 - 399) / 3, eur: (1105 - 267) / 3, gm: (460 - 113) / 3, arv: (140 - 35) / 3, api: (4047 * 1.10 - 1049) / 3 };
est.rev = (est.usd + est.gm + est.arv) * 94.5 / 10 + est.eur * 110 / 10 + est.api;
est.mg = (8250 - 1881) / (39287 - 9150);
est.ebitda = est.rev * est.mg;
est.pbt = est.ebitda - (2042 - 487) / 3 + (542 - 212) / 3 - (413 - 102) / 3;
est.pat = est.pbt * 0.71; est.eps = est.pat / SH_POST;
const act = { rev: 10263, ebitda: 2156, pat: 1126, eps: 19.57, usd: 477, eur: 288, api: 1162, gm: 61.2 };
const q1 = { rev: 9150, ebitda: 1881, pat: 1033, eps: 17.86, usd: 399, eur: 267, api: 1049, gm: 60.4 };
const q2fy26 = { rev: 8286, ebitda: 1678, pat: 848, eps: 14.61, usd: 411, eur: 243, api: 961, gm: 59.7 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'US formulations (US$ m)', a: act.usd, e: est.usd, c: null, y: q2fy26.usd, q: q1.usd, f: 'n0', note: 'YoY and QoQ ex-gRevlimid' },
    { k: 'Europe (EUR m)', a: act.eur, e: est.eur, c: null, y: q2fy26.eur, q: q1.eur, f: 'n0' },
    { k: 'API (₹ cr)', a: act.api, e: est.api, c: null, y: q2fy26.api, q: q1.api, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: 2006, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0', note: 'Before forex and other income' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: 20.6, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT, attributable (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the Q2-Q4 path implied by the initiation's FY27E after Q1: US US$${n0(est.usd)} m, Europe EUR${n0(est.eur)} m, Growth Markets US$${n0(est.gm)} m, ARV US$${n0(est.arv)} m at ₹94.5/US$ and ₹110/EUR, APIs ₹${n0(est.api)} cr; EBITDA margin ${r1(est.mg * 100)}%; D&A, other income and interest = (FY27E − Q1) / 3; tax 29%; EPS on 57.54 cr post-buyback shares. Consensus = CNBC-TV18 poll (EBITDA, margin); no poll PAT found. Q2 is the first full quarter with Lannett (closed 29-Jun-2026). Tax rate 33.4% (Q1 31.9%).`,
  src: [SRC.ppt, SRC.scr, SRC.poll, SRC.init],
};

const pc = (a, b) => (a != null && b ? r1((a / b - 1) * 100) : null);
const ops = {
  verticals: [
    ['US formulations (US$; ex-gRevlimid)', pc(477, 399), pc(477, 411)],
    ['Europe (EUR)', pc(288, 267), pc(288, 243)],
    ['Growth Markets (US$)', pc(107, 112), pc(107, 101)],
    ['ARV (US$)', pc(38, 35), pc(38, 37)],
    ['API (₹)', pc(1162, 1049), pc(1162, 961)],
    ['  of which beta-lactam (₹)', pc(858, 800), pc(858, 687)],
  ],
  geos: [
    ['Revenue (₹)', pc(act.rev, q1.rev), pc(act.rev, q2fy26.rev)],
    ['US formulations (₹)', pc(4555, 3770), pc(4555, 3638)],
    ['Europe (₹)', pc(3161, 2937), pc(3161, 2480)],
    ['Formulations (₹)', pc(9102, 8101), pc(9102, 7325)],
    ['EBITDA (₹)', pc(act.ebitda, q1.ebitda), pc(act.ebitda, q2fy26.ebitda)],
    ['PAT, attributable (₹)', pc(act.pat, q1.pat), pc(act.pat, q2fy26.pat)],
  ],
  kpis: [
    ['Gross margin (%)', '61.2', '60.4', '+149 bp YoY: mix, Lannett, Pen-G yields; input and freight costs up (Gulf)'],
    ['R&D (₹ cr; % of revenue)', '376 (3.7%)', '344 (3.8%)', 'In line with our FY27E ₹1,450-1,500 cr'],
    ['US: launches / final approvals / filings', '10 / 12 / 7', '', 'Incl. gAdvair (mid-quarter) and ADQUEY, the first NCE (Oct-2026)'],
    ['US ANDAs: approved / tentative / under review', '747 / 35 / 118', '', '900 filed; addressable market of pending filings US$32.7 bn'],
    ['Net capex (US$ m)', '89', '78', 'US$47 m development, US$42 m strategic (biologics, partner products)'],
    ['Cash flow from business (US$ m)', '188', '98', 'US$146 m after capex and strategic investments'],
    ['Net cash incl. investments (₹ cr)', '1,812', '397', 'Gross debt ₹8,232 cr, cash ₹10,044 cr; average cost 4.9%'],
    ['Effective tax rate (%)', '33.4', '31.9', 'No deferred-tax credit on losses of new subsidiaries'],
    ['Average ₹/US$', '95.55', '94.53', 'Rupee 9.5% weaker YoY (₹87.29)'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['S. Subramanian, CFO', 'We reiterate our FY guidance with the double-digit revenue growth, EBITDA margins north of 21% and absolute EBITDA in excess of 8,000 crore ... We remain fully confident in our ability to further expand our EBITDA margin to upwards of 22% in the coming years.', 'call'],
  ['Swami Iyer, CEO, Aurobindo Pharma USA', 'I want to correct your impression that Lannett pulls down the EBITDA. Lannett is, by Aurobindo\'s standard, it is doing well.', 'call'],
  ['Swami Iyer, CEO, Aurobindo Pharma USA', 'This gAdvair has been launched somewhere in the middle of the quarter ... not the full benefit in this quarter that we are discussing. Going forward, you would see higher benefits.', 'call'],
  ['V. Muralidharan, CEO, Europe Formulations', 'There is no such thing as saturation ... we will be definitely sustaining this double-digit growth.', 'call'],
  ['S. Subramanian, CFO', 'We had an increase in the raw material procurement cost due to the Gulf issue, but still the overall impact of the cost has not gone into the consumption. It will be happening in the coming quarter also.', 'call'],
  ['S. Subramanian, CFO', 'Already we are in a positive EBITDA [on Pen-G], but it\'s a very low number ... I\'m talking about without taking into account the PLI benefit. [China:] We\'ll be achieving the breakeven this quarter.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the engine share count (as at initiation).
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
    ['US formulations (US$ m)', [1800, 1940, 2000], [1850, 2010, 2070]],
    ['Europe (EUR m)', [1105, 1200, 1290], [1145, 1250, 1350]],
    ['Growth Markets (US$ m)', [460, 505, 555], [455, 500, 550]],
    ['INR/US$', [94.5, 96.5, 98.5], [95.4, 97.3, 99.2]],
    ['Tax rate (%)', [30, 28.5, 28], [31.5, 29, 28]],
    ['Capex (₹ cr)', [5300, 2700, 2550], F.capex.map(Math.round)],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const epsPost = pe.metric * sh / SH_POST;
const up = r1(V.upside);
const out = {
  symbol: 'AUROPHARMA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Lannett lifts the US, Europe keeps compounding; estimates up 2-6%, but the stock already prices it: HOLD',
  verdict: `A clean beat on revenue (+2% vs our path) and EBITDA (+2% vs ours, +7% vs the poll), in line on PAT as tax ran at 33%. We raise FY27-29E EPS by 2-6% and the target by ${Math.round((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; after a 4.7% rise to ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% ${V.upside < 0 ? 'above' : 'below'} target: HOLD.`,
  takeaways: [
    `Record revenue ₹${n0(act.rev)} cr (+23.9% YoY, +12.2% QoQ). US US$477 m (+20% QoQ ex-gRevlimid) in the first full Lannett quarter with gAdvair only from mid-quarter; Europe EUR288 m (+18% cc); APIs ₹1,162 cr (+11% QoQ). Growth Markets (−4.5% QoQ in US$) was the soft spot.`,
    `EBITDA ₹${n0(act.ebitda)} cr at 21.0% (Q1 20.6%; our 21.1%; poll 20.6%), gross margin 61.2%. Lannett runs at about the group margin, not below it as we had assumed; China breaks even in Q3 and Pen-G is EBITDA-positive before PLI. PAT ₹${n0(act.pat)} cr (+33% YoY) was 1.5% below our path on a 33.4% tax rate.`,
    'Guidance reiterated (FY27 EBITDA above ₹8,000 cr, margin "north of 21%"); new: "upwards of 22% in the coming years". Net cash rose to ₹1,812 cr (US$189 m) after US$146 m of free cash flow.',
    `What changed: higher US and Europe run-rates and a weaker rupee lift revenue 3-3.5%; FY28-29E margin +20-40 bp; higher tax and capex offset part. EPS +${r1((ne[0] / oe[0] - 1) * 100)}% / +${r1((ne[1] / oe[1] - 1) * 100)}% / +${r1((ne[2] / oe[2] - 1) * 100)}% for FY27-29E. Same 18x Sep-28E P/E.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter strengthens two parts of the initiation thesis: Lannett is earning more, and sooner, than we had assumed (management: performance "exceeded our expectation", EBITDA "in line ... or better"), and Europe keeps compounding at double digits off a base near EUR300 m a quarter. The base US business also grew: US$477 m against ~US$400 m in Q1 cannot all be Lannett.',
    'What has not changed is the shape of the margin: 21% is still where Aurobindo sits, with Gulf-related input costs not yet through the P&L and overheads guided up to ~₹2,450 cr a quarter. We keep FY27E at 21.0% and lift FY28-29E only to 21.7% / 21.9%, short of the "upwards of 22%" ambition, because Eugia, US price erosion and biosimilar launch costs remain.',
    'Below EBITDA, tax (33.4%) is the drag: losses in China, CuraTeQ and TheraNym carry no tax credit yet. We raise FY27E tax to 31.5% and FY28E to 29%. Capex is running ahead (US$167 m net in H1 plus A1 Labs LLC), so FY27E capex rises to ₹5,800 cr. The new respiratory and specialty products (gAdvair, gQVAR, the in-house MDI, ADQUEY) are early and only partly in our numbers.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `18x Sep-28E EPS ₹${r1(epsPost)} (post-buyback; engine ${pe.mult}x on ₹${r1(pe.metric)})`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x trailing EBITDA at Sep-27E`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (18x Sep-28E EPS, Aurobindo's own one-year-forward P/E median since Apr-2021 times the pharma sector factor) and roll nothing forward: five weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); the stock closed at ₹${n0(M.price.last)} on 5-Nov-2026, up 4.7% from ₹1,705 on 4-Nov, ${Math.abs(up)}% ${up < 0 ? 'above' : 'below'} our target, inside the HOLD band (−5% to +15%). The DCF (₹${n0(dcf.value)}) still says cash flows do not support a higher multiple; Macquarie (Sell, ₹1,500, 7-Oct-2026) is the bear case on the street.`,
    scen: [['Bear', SC.bear.tp, '14x: US price erosion outruns launches, Eugia stays blocked, Pen-G floor lapses'], ['Base', V.tp, '18x Sep-28E'], ['Bull', SC.bull.tp, '21.5x: Lannett respiratory and biosimilars scale, margin 23%']],
  },
  risks: [
    'US price erosion and Eugia: further FDA action at injectables sites would block launches; a US generics tariff from 2028.',
    'Input and freight costs (Gulf disruption) not yet through the P&L; Pen-G economics depend on the minimum import price (to Jan-2027) and the anti-dumping case.',
    'Lannett integration and the respiratory ramp (gAdvair, gQVAR, the in-house MDI) may take longer than management expects.',
    'Tax stays above 30% if China, CuraTeQ and TheraNym losses persist; biosimilar and CMO capex (TheraNym Unit 2, US$180 m) could run ahead.',
    'Rupee: a stronger rupee would cut revenue (~75% is outside India); acquisitions (A1 Biochem, A1 Labs LLC) add related-party and integration risk.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 results and presentation, the 5-Nov-2026 earnings call, results-day news and the CNBC-TV18 poll, and the 5-Nov closing price (Screener.in daily series). Broker notes dated after 5-Nov are not used.',
  sources: Object.values(SRC).filter(s => s.url),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`AUROPHARMA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}`);

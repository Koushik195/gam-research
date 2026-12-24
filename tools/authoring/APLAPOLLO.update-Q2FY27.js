// APL Apollo Tubes Q2FY27 results update (dated 27-Oct-2026, the trading day after the 26-Oct-2026 results and call).
// Writes data/raw/APLAPOLLO/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/APLAPOLLO.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js APLAPOLLO && node tools/authoring/APLAPOLLO.update-Q2FY27.js && node src/model.js APLAPOLLO
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'APLAPOLLO', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'APLAPOLLO.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-27';
if (M.meta.asOf !== DATE) throw new Error(`APLAPOLLO model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 27-Oct-2026 close). Results, presentation and press release filed 26-Oct-2026 12:46 IST;
// the call was held on 26-Oct-2026 (transcript filed with BSE on 29-Oct-2026: cited by the call date).
const SRC = {
  pr: { t: 'APL Apollo Tubes Q2FY27 earnings presentation and press release, filed with NSE/BSE 26-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/0f09ca21-190f-43b3-a3e7-80459c4d5a4b.pdf' },
  call: { t: 'APL Apollo Tubes Q2FY27 earnings call, 26-Oct-2026 (hosted by ICICI Securities; transcript filed with BSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/3bca608c-0bbc-48de-98cb-1179ed4a4c88.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA excludes other income) and daily closing price', url: 'https://www.screener.in/company/APLAPOLLO/consolidated/' },
  news: { t: 'Angel One, results-day report, 26-Oct-2026', url: 'https://www.angelone.in/news/stocks/apl-apollo-tubes-share-price-in-focus-after-q2-fy27-earnings-results-total-income-up-26-7-yoy' },
};

// GAM's Q2 estimate = the initiation path: FY27E 3,850 kt less Q1's 745 kt, spread over Q2-Q4 in FY26's
// quarterly shape (Q2 = 855 / 2,697 of Q2-Q4) = 984 kt; FY27E revenue per tonne Rs71,394; EBITDA Rs5,250/t;
// a quarter of FY27E other income (Rs122 cr), interest (Rs150 cr) and depreciation (Rs264 cr); tax 24.5%.
const est = { vol: (3850 - 745) * 855 / 2697 };
est.rev = est.vol * 71394 / 1e4; est.ebitda = est.vol * 5250 / 1e4;
est.pbt = est.ebitda + 122 / 4 - 150 / 4 - 264 / 4; est.pat = est.pbt * (1 - 0.245); est.eps = est.pat / 27.76;
const act = { vol: 963.1, rev: 7002, ebitda: 578, pbt: 500, pat: 382, eps: 13.77 };
const q1 = { vol: 744.8, rev: 5607, ebitda: 411, pbt: 352, pat: 263, eps: 9.48 };
const yq = { vol: 855.0, rev: 5531, ebitda: 447, pbt: 386, pat: 302, eps: 10.86 };
const pt = o => o.ebitda / o.vol * 1e4, mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Sales volume (kt)', a: act.vol, e: est.vol, c: null, y: yq.vol, q: q1.vol, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA/tonne (₹)', a: 5999, e: 5250, c: null, y: 5228, q: 5522, f: 'n0', note: 'Company figures' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yq.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E volume 3,850 kt less Q1's 745 kt, spread over Q2-Q4 in FY26's quarterly shape (${n0(est.vol)} kt in Q2), ₹71,394/t revenue, ₹5,250/t EBITDA, a quarter of FY27E other income, interest and depreciation, 24.5% tax. No published consensus found. Revenue includes ₹220 cr of trading sales; Q2FY27 other income (₹40 cr) includes a ~₹10 cr gain on a stake sale in a subsidiary (call). Screener's Q2FY26 revenue includes traded sales the company has since regrouped (its own Q2FY26 figure is ₹5,206 cr, so it reports +34% YoY).`,
  src: [SRC.pr, SRC.scr, SRC.news],
};

const ops = {
  // Page columns are [name, QoQ, YoY]; for APL Apollo these are sales-volume growth by product line (not CC revenue).
  verticals: [['APL Apollo brand (volume)', 36.2, 18.5], ['Roofing products (volume)', 47.8, 28.7], ['SG Premium brand (volume)', -54.1, -29.8], ['UAE operations (volume)', 1.1, -54.7]],
  geos: [['Total volume', 29.3, 12.6], ['Revenue', 24.9, 26.6], ['EBITDA', 40.6, 29.3], ['EBITDA/tonne', 8.6, 14.7], ['PAT', 45.2, 26.5]],
  kpis: [
    ['Sales volume (kt)', '963', '745', 'Record quarter; APL Apollo brand 775 kt, roofing 135 kt'],
    ['EBITDA/tonne (₹)', '5,999', '5,522', 'H1FY27 ₹5,791; Q2FY26 ₹5,228'],
    ['Revenue/tonne (₹)', '72,700', '75,280', 'Incl. trading; lighter structures in the mix (~25%)'],
    ['Gross profit/tonne', '~₹500 lower QoQ', '', 'Light structures; offset by freight (−₹150/t) and power cost'],
    ['Net cash (₹ cr)', '1,628', '~1,400', 'FY26 ₹1,532 cr; dividend paid in Aug-Sep'],
    ['Net working capital (days)', '0', '0', 'H1FY27'],
    ['Capex, H1 (₹ cr)', '409', '216 (Q1)', 'H2 outflow expected to be low'],
    ['ROCE / ROE, H1 annualised (%)', '39.7 / 27.7', '37.3 / 25.3 (FY26)', ''],
    ['Finance cost (₹ cr)', '52', '39', '+90% YoY: LC and acceptance costs'],
  ],
  src: [SRC.pr, SRC.call],
};

const quotes = [
  ['Sanjay Gupta, CMD', 'In terms of EBITDA, which has been our goal post, I am glad to share that we are on track to achieve 20% growth on the absolute basis by March 2027 fiscal.', 'call'],
  ['Sanjay Gupta, CMD', 'Our absolute EBITDA should cross Rs. 2200 in any case ... In the Apollo brand and roofing product brand, we will achieve at least 15%-20% year-on-year growth.', 'call'],
  ['Sanjay Gupta, CMD', 'It will come more than this only. Q3 is much better than this ... Q3 will come above 6,000.', 'call'],
  ['Sanjay Gupta, CMD', 'Whenever Dubai comes back, our Rs. 500 crore EBITDA business is completely ready over there.', 'call'],
  ['Sanjay Gupta, CMD', 'Once we are able to deliver Rs. 6,000 per ton and above in two consecutive quarters ... our target is Rs. 6,000 to Rs. 6,500 next year.', 'call'],
  ['Anubhav Gupta, Chief Strategy Officer', 'Apollo brand also has now light structures ... that is why the GP per ton is around Rs. 500 per ton lower on quarter on quarter basis.', 'call'],
  ['Sanjay Gupta, CMD (press release)', 'Henceforth we expect 2HFY27 to perform better than 1HFY27.', 'pr'],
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
    ['Sales volume (kt)', [3850, 4430, 5000], F.volume.map(v => Math.round(v / 1000))],
    ['EBITDA/tonne (₹)', [5250, 5400, 5550], [5900, 6050, 6150]],
    ['Revenue/tonne (₹)', [71394, 71394, 72822], F.revPerUnit.map(v => Math.round(v))],
    ['Interest (₹ cr)', [150, 145, 140], F.interest.map(v => Math.round(v))],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const epsChg = ne.map((v, i) => Math.round((v / oe[i] - 1) * 100));
const out = {
  symbol: 'APLAPOLLO', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-26', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Spreads at ₹6,000/t: a record quarter on mix, not volume. EPS up 8-13%, BUY retained',
  verdict: `A clear beat on profit: EBITDA ${Math.round((act.ebitda / est.ebitda - 1) * 100)}% and PAT ${Math.round((act.pat / est.pat - 1) * 100)}% above our path, on EBITDA of ₹5,999/t (our ₹5,250). We cut volumes but raise spreads, lifting FY27-29E EPS by ${epsChg.join('/')}% and the target to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Record quarter: volume 963 kt (+13% YoY, +29% QoQ), EBITDA ₹${n0(act.ebitda)} cr (+29% YoY), PAT ₹${n0(act.pat)} cr (+27% YoY). Volume was 2% below our ~${n0(est.vol)} kt path, revenue in line; the beat is all spread.`,
    'EBITDA/t ₹5,999 (Q1 ₹5,522): APL Apollo brand +19% YoY and roofing +29% while low-margin SG Premium (−30%) and the Gulf-hit UAE plant (−55%) shrank to 6% of volume. Lower freight and power cost; fewer discounts after July.',
    'Guidance: FY27 EBITDA at least ₹2,200 cr (+20%), Q3 above ₹6,000/t, branded and roofing volume +15-20% in H2; ₹6,000-6,500/t targeted for FY28 after one more quarter of proof. No consolidated volume guidance (UAE, SG Premium "no visibility").',
    `What changed: we cut FY27E volume to ${n0(F.volume[0] / 1000)} kt (was 3,850) on UAE and SG Premium, but raise EBITDA/t to ₹5,900 / 6,050 / 6,150 (was 5,250 / 5,400 / 5,550). The 48.5x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that APL Apollo keeps its spread while volume recovers from the destocking quarter. Q2 delivered the spread and more: ₹5,999/t is the best since FY22, earned without inventory gains (the CMD says only ₹4-5 cr of inventory movement) and with HR coil prices high, when the brand premium (black pipe at ~₹70/kg against ₹68-69 for others) holds best.',
    'The mix has shifted for a reason we did not model. The domestic steel shortage and the Gulf conflict have shut the two low-margin channels (SG Premium against secondary steel, and UAE/exports), so the company is running a smaller, richer book. That lifts EBITDA/t but caps volume: we now see FY27E at 3.7 Mn t (+6%), well short of the 15-20% the company guided in May. When steel supply normalises (management: from December) and the Gulf reopens, volume should return at a lower per-tonne spread but higher absolute EBITDA: our FY28E assumes 4.4 Mn t at ₹6,050/t.',
    'Our FY27E EBITDA of ₹2,192 cr matches the ₹2,200 cr floor; FY28E ₹2,662 cr sits between management\'s ₹2,500 cr (Gulf still shut) and ₹3,000 cr (Gulf back). We raise interest cost (LC and acceptance charges rose with steel prices) and trim capex (₹409 cr already spent in H1). Net cash ₹1,628 cr at September; management expects ₹2,300 cr by March before ₹200-300 cr of capex.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (48.5x P/E on Sep-28E EPS, from the stock's own forward-P/E median since Apr-2021 adjusted for the steel-pipes peer de-rating) and roll nothing forward: four weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 27-Oct-2026 close of ₹${n0(M.price.last)}; the stock rose 6.5% on 27-Oct from ₹2,078. Brokers' published targets before the results ran from ₹2,140 to ₹2,402 on 33-37x FY28E: our multiple is well above theirs, and the DCF (₹${n0(dcf.value)}) does not support the price, so the call rests on spreads holding at ₹6,000/t and the multiple holding.`,
    scen: [['Bear', SC.bear.tp, '45.5x: integrated mills cut spreads, EBITDA/t back to ~₹5,400, slow plant fill'], ['Base', V.tp, '48.5x Sep-28E'], ['Bull', SC.bull.tp, '48.5x on faster volume (Gulf and SG Premium return) and ~₹6,350/t']],
  },
  risks: [
    'Spreads: Q2\'s ₹6,000/t came with high, rising HR coil prices; a steel-price fall brings back discounts and inventory losses (₹1,821/t in Q2FY25).',
    'Volume: no consolidated guidance; UAE (0.5 Mn t capacity by Mar-2027) and exports depend on the Gulf; SG Premium on the primary-secondary steel gap.',
    'Competition from integrated mills (Tata Steel, JSW) in structural tubes and roofing.',
    'Valuation: 48.5x P/E is above every broker\'s multiple; a de-rating to the street\'s 33-37x would take the value to ~₹2,300-2,600.',
    'Capacity: 2 Mn t of greenfield/brownfield plus 1 Mn t of debottlenecking by FY28 must fill without diluting spreads.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 27-Oct-2026: the 26-Oct-2026 results, presentation, press release and earnings call, results-day news, brokers\' pre-results targets, and the 27-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`APLAPOLLO Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.ebitda}/${act.pat}; EPS chg ${epsChg}`);

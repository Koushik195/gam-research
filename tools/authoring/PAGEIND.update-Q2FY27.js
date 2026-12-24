// Page Industries Q2FY27 results update (dated 13-Nov-2026, the trading day after the 12-Nov-2026 results).
// Writes data/raw/PAGEIND/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/PAGEIND.json; the old estimates are the initiation's, from history.json.
// Usage: node src/model.js PAGEIND && node tools/authoring/PAGEIND.update-Q2FY27.js && node src/model.js PAGEIND
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PAGEIND', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PAGEIND.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-13';
if (M.meta.asOf !== DATE) throw new Error(`PAGEIND model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by 13-Nov-2026). Results and presentation were filed at 14:02 IST on 12-Nov-2026, during market
// hours; the call was held the same afternoon (transcript filed with BSE/NSE on 19-Nov-2026: we cite the call itself).
const SRC = {
  pr: { t: 'Page Industries press release and Q2FY27 investor presentation, filed with BSE/NSE 12-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=ef4382a8-0919-44a7-8fdb-6f0525c7944b.pdf' },
  call: { t: 'Page Industries Q2 & H1 FY27 earnings call, 12-Nov-2026 (V.S. Ganesh, MD; Karthik Yathindra, CEO; Deepanjan B, CFO)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=7eda49e2-7f47-4944-b251-4f5a40f66772.pdf' },
  news: { t: 'Angel One, 12-Nov-2026 15:52 IST (results, NSE close ₹31,850, down 12.9%)', url: 'https://www.angelone.in/news/stocks/page-industries-share-price-falls-over-12-after-q2-fy27-earnings-results-total-income-up-10-9-yoy' },
  scr: { t: 'Screener.in quarterly results and price series (standalone = whole company)', url: 'https://www.screener.in/company/PAGEIND/' },
};

// Actuals (₹ cr; volume mn pieces). Q2FY26 volume = 59.8 / 1.055. Cost lines from Screener's % of sales.
const q2 = { rev: 1439.6, vol: 59.8, ebitda: 300.1, pat: 202.5, eps: 181.59, mat: 0.4279, emp: 0.1787, oth: 0.1849 };
const q1 = { rev: 1420.4, vol: 61.9, ebitda: 289.0, pat: 192.8, eps: 172.86, mat: 0.4275, emp: 0.1757, oth: 0.1933 };
const ly = { rev: 1290.9, vol: 59.8 / 1.055, ebitda: 279.5, pat: 194.8, eps: 174.61, mat: 0.4007, emp: 0.1918, oth: 0.1910 };
for (const o of [q2, q1, ly]) { o.rpp = o.rev / o.vol * 10; o.m = o.ebitda / o.rev * 100; o.gm = (1 - o.mat) * 100; o.volG = null; }
q2.volG = 5.5; q1.volG = 5.7;

// GAM's implied Q2 estimate = the initiation path (assumptions as of 30-Sep-2026): FY27E volume 228.4 x 1.08 = 246.7 mn,
// Q1 61.9 mn, so the remaining nine months grow 8.8% on 169.8 mn (FY26 less Q1FY26 58.6 mn); revenue per piece +4% for
// those nine months (3.5% for the year, Q1 only +2.1% before the May increase flowed through); EBITDA margin 20.8% (20.7%
// for the year after Q1's 20.3%); other income ₹12 cr, finance cost ₹13 cr, depreciation ₹29 cr, tax 25.4%.
const est = { vol: ly.vol * 1.088 };
est.rev = ly.rev * 1.088 * 1.04; est.rpp = est.rev / est.vol * 10; est.m = 20.8; est.ebitda = est.rev * 0.208;
est.pat = (est.ebitda + 12 - 13 - 29) * 0.746; est.eps = est.pat / sh; est.volG = 8.8;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: q2.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Volume (mn pieces)', a: q2.vol, e: est.vol, c: null, y: ly.vol, q: q1.vol, f: 'n1' },
    { k: 'Volume growth YoY (%)', a: q2.volG, e: est.volG, c: null, y: null, q: q1.volG, f: 'pct', pp: true },
    { k: 'Revenue per piece (₹)', a: q2.rpp, e: est.rpp, c: null, y: ly.rpp, q: q1.rpp, f: 'n0' },
    { k: 'Gross margin (%)', a: q2.gm, e: null, c: null, y: ly.gm, q: q1.gm, f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: q2.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: q2.m, e: est.m, c: null, y: ly.m, q: q1.m, f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: q2.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: q2.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: FY27E volume +8% needs +8.8% over Q2-Q4 after Q1\'s +5.7%; revenue per piece +4%; EBITDA margin 20.8%. No pre-results consensus was found in public sources. Gross margin = revenue less materials (Screener). Q2FY26 volume derived from the reported 5.5% growth.',
  src: [SRC.pr, SRC.call, SRC.scr],
};

const g = (a, b) => (a / b - 1) * 100, cost = (o, k) => o[k] * o.rev;
const ops = {
  verticals: [
    ['Revenue', g(q2.rev, q1.rev), g(q2.rev, ly.rev)],
    ['Sales volume', g(q2.vol, q1.vol), g(q2.vol, ly.vol)],
    ['Revenue per piece', g(q2.rpp, q1.rpp), g(q2.rpp, ly.rpp)],
    ['H1FY27 revenue (vs H1FY26)', null, 9.7],
    ['H1FY27 volume (vs H1FY26)', null, 5.6],
  ],
  geos: [
    ['Material cost', g(cost(q2, 'mat'), cost(q1, 'mat')), g(cost(q2, 'mat'), cost(ly, 'mat'))],
    ['Employee cost', g(cost(q2, 'emp'), cost(q1, 'emp')), g(cost(q2, 'emp'), cost(ly, 'emp'))],
    ['Other expenses', g(cost(q2, 'oth'), cost(q1, 'oth')), g(cost(q2, 'oth'), cost(ly, 'oth'))],
    ['EBITDA', g(q2.ebitda, q1.ebitda), g(q2.ebitda, ly.ebitda)],
    ['PAT', g(q2.pat, q1.pat), g(q2.pat, ly.pat)],
  ],
  kpis: [
    ['Gross margin (%)', r1(q2.gm).toFixed(1), r1(q1.gm).toFixed(1), `${r1(ly.gm).toFixed(1)}% a year ago: Q1's low-cost pre-positioned inventory ran out; raw materials +6.5-7% YoY against a 2.5% price increase`],
    ['EBITDA margin (%)', r1(q2.m).toFixed(1), r1(q1.m).toFixed(1), 'Within the guided 19-21% band; 21.7% a year ago'],
    ['Order fulfilment (%)', '96-97', '98-99 (normal)', '3-4% of primary orders lost (men\'s innerwear, women\'s outerwear); ~97-98% by mid-Nov'],
    ['New plants (K.R. Pete, Odisha), output vs attainable', '~40%', '', 'Peak utilisation by end-FY28; headcount and wage cost rise in H2'],
    ['Inventory days', '74.0', '74.8 (Mar-26)', ''],
    ['Net working capital days', '51.3', '55.9 (Mar-26)', ''],
    ['Multi-brand outlets', '115,426', '', 'Cumulative count; +8,000-10,000 outlets targeted for FY27'],
    ['Exclusive brand stores / large-format stores', '1,662 / 921', '', ''],
    ['FEMA matter (past online sales of imported goods)', '₹48 cr', '', '2014-26; penalty likely ~0.75% (~₹0.4 cr); Speedo online moved to a third-party franchisee'],
  ],
  src: [SRC.pr, SRC.call, SRC.scr],
};

const quotes = [
  ['Karthik Yathindra, CEO', 'The asking rate for H2, as you pointed out, is about 14% in volume growth to hit a double-digit number ... the build-up to the festive season has moved from September to October.', 'call'],
  ['Karthik Yathindra, CEO', 'Our guidance for the full financial year remains intact, and the targets that we are gunning for internally remains intact as well.', 'call'],
  ['Karthik Yathindra, CEO', 'From a supply and order fulfillment point of view, we\'ve historically operated at a 98%-99%. That has dropped to about 96% to 97% ... There has been about 3%-4% order loss that we\'ve experienced at a primary level.', 'call'],
  ['Karthik Yathindra, CEO', 'Quarter two is a good indication of both gross margin as well as EBITDA margin, considering the fact that the price increase has completely flown in, as well as the inflated raw material costs.', 'call'],
  ['Karthik Yathindra, CEO', 'In my view, I think it will come at some point, but we\'ll take it one month at a time and see when we need to press the button on another price increase.', 'call'],
  ['Deepanjan B, CFO', 'On the margin front, yes, we are still will be within this 19%-21% margin range, even the coming H2.', 'call'],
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
    ['Volume growth (%)', [8, 7.5, 7], [7.2, 7.5, 7]],
    ['Revenue per piece growth (%)', [3.5, 3, 3], [4, 3.5, 3]],
    ['EBITDA margin (%)', [20.7, 21, 21], [20.5, 20.7, 20.9]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = (V.tp / M.price.last - 1) * 100, rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const epsChg = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'PAGEIND', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-12', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Price did the work, volume did not; the stock has already paid for the miss. Upgrade to BUY',
  verdict: `In line on revenue, margin and profit; a clear miss on volume (+5.5% vs our +8.8%), offset by price and mix. We trim FY27-29E EPS by ${Math.min(...[0, 1, 2].map(i => Math.abs(epsChg(i))))}-${Math.max(...[0, 1, 2].map(i => Math.abs(epsChg(i))))}% and the target by ${Math.abs(r1((V.tp / prev.tp - 1) * 100))}% to ₹${n0(V.tp)}. After a 13% fall on results day, ₹${n0(M.price.last)} offers ${Math.round(up)}% upside: BUY (from HOLD).`,
  takeaways: [
    `Revenue ₹${n0(q2.rev)} cr (+11.5% YoY), 1.4% below our path; volume 59.8 mn pieces (+5.5%, H1 +5.6%) against the double-digit goal. Revenue per piece +5.7% YoY as the May price increase flowed through with premiumisation and EBO/online mix.`,
    `EBITDA margin 20.8% (our 20.8%; 21.7% a year ago): gross margin down ~270 bp YoY as raw materials ran 6.5-7% above last year, partly offset by tight employee (+3.9%) and other costs. PAT ₹${n0(q2.pat)} cr (+4.0%), in line with our ₹${n0(est.pat)} cr.`,
    'Why volume missed: festive stocking moved from September into October-November (Puja, Diwali, marketplace sales), and 3-4% of primary orders were lost to stock-outs in men\'s innerwear and women\'s outerwear while the two new plants run at ~40%. July-August primary growth was ~11-12%, per the CEO.',
    `What changed: management keeps double-digit FY27 volume (H2 needs ~14%); we model +9% for H2 and +7.2% for FY27E (was 8.0%), more price (FY27E 4.0%, FY28E 3.5%) and 20-30 bp less margin. 43x Sep-28E P/E unchanged; the stock fell 12.9% on results day and closed at ₹${n0(M.price.last)} on 13-Nov, so the rule moves us to BUY.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation called volume the swing factor (we were already below the double-digit goal at 8%); Q2 confirmed it. Underneath the headline, demand looks intact: tertiary sales kept pace through September, July-August primaries grew ~11-12%, and the shortfall came from timing (a later festive season) and from Page\'s own supply (fulfilment 96-97% against a normal 98-99%). Both should reverse in Q3, but neither proves the 14% H2 ask. We take the middle: +9% in H2.',
    'Price is doing more than we assumed. Revenue per piece rose 5.7% YoY with the 2.5% May increase fully in, and management signals another increase as raw materials stay 6.5-7% above last year. That keeps FY27E revenue essentially unchanged (₹' + n0(F.sales[0]) + ' cr vs ₹' + n0(old.sales[0]) + ' cr) despite less volume. Margin: management now calls Q2 (20.8%) a good guide for the rest of the year, while H2 carries the new plants\' hiring; we cut FY27E to 20.5% and FY28E to 20.7%.',
    'The FEMA issue raised by the market (₹48 cr of online sales of imported goods over 2014-26, now regularised; precedent penalty ~0.75%, ~₹0.4 cr) is immaterial to earnings. The risk is reputational and procedural, not financial.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${n0(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and multiple (43x Sep-28E EPS: Page's own one-year-forward P/E median since Apr-2021 times the retail peers' de-rating, set at initiation). Six weeks on, the quarter changes the earnings path a little, not the evidence behind the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 13-Nov-2026 close of ₹${n0(M.price.last)}. The DCF (₹${n0(dcf.value)}) still says the price needs a long run of double-digit growth: the reason our upgrade rests on the multiple, not on cash flows.`,
    scen: [['Bear', SC.bear.tp, 'Volume back to 3-5%, margin at the bottom of the 19-21% band'], ['Base', V.tp, '43x Sep-28E'], ['Bull', SC.bull.tp, 'Volume 10-11% a year, margin ~22%, 61x']],
  },
  risks: [
    'H2 volume falls well short of the ~14% ask: a third quarter of mid-single-digit volume would test both the guidance and our 7.2%.',
    'Input costs: cotton and crude-linked yarns stay high and a further price increase hurts volume, or is delayed and hurts margin.',
    'Execution: stock-outs persist while the K.R. Pete and Odisha plants ramp up; the S/4HANA go-live in Q4 disrupts billing.',
    'Competition and channel: online-first brands and heavy festive discounting take younger buyers; MBO count fell ~1,000 QoQ.',
    'Regulatory: the FEMA post-facto approval (DPIIT) and the Middle East partner contingency disclosed in FY26.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 13-Nov-2026: the 12-Nov-2026 results, press release, investor presentation and earnings call, results-day news, and the 13-Nov closing price (Screener.in). The stock closed at ₹31,850 on results day, down 12.9%.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`PAGEIND Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} vol ${r1(est.vol)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${q2.rev}/${q2.vol}/${q2.ebitda}/${q2.pat}; EPS chg ${epsChg(0)}/${epsChg(1)}/${epsChg(2)}`);

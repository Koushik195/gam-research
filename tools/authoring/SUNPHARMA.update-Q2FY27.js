// Sun Pharma Q2FY27 results update (dated 2-Nov-2026, the trading day after the 30-Oct-2026 results).
// Writes data/raw/SUNPHARMA/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/SUNPHARMA.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js SUNPHARMA && node tools/authoring/SUNPHARMA.update-Q2FY27.js && node src/model.js SUNPHARMA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SUNPHARMA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SUNPHARMA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A0 = { // initiation drivers (30-Sep-2026), for the drivers table
  revenueGrowth: [10.34, 8.43, 8.11], ebitdaMargin: [28.4, 29.2, 29.6], taxRate: [27.5, 27, 27],
  india: [14, 12, 11.5], usUsd: [-4, 6, 6], emUsd: [6, 7, 7],
};
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`SUNPHARMA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 2-Nov-2026).
const SRC = {
  call: { t: 'Sun Pharma Q2FY27 earnings call, 30-Oct-2026 18:30 IST (transcript filed with BSE/NSE 4-Nov-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/fe431adc-0e1a-48ee-9c2b-b6e39cba04e4.pdf' },
  gr: { t: 'Sun Pharma Q2FY27 results and press release as reported by Goodreturns (30-Oct-2026, 15:39 IST): exceptional items, share price', url: 'https://www.goodreturns.in/news/sun-pharma-q2-results-fy27-net-profit-falls-36-to-rs-1989-crore-revenue-rises-12-share-price-jump-1544127.html' },
  nt: { t: 'NiftyTrader results preview, 30-Oct-2026 (market estimates: revenue, EBITDA, PAT)', url: 'https://www.niftytrader.in/markets/sun-pharma-q2-fy27-results-oct-30/' },
  pl: { t: 'Prabhudas Lilladher Q2FY27 result update, 1-Nov-2026 (BUY, TP ₹2,150)', url: 'https://www.plindia.com/pl-research/sun-pharmaceutical-industries-sunp-in-q2fy27-result-update-in-line-quarter-rd-spend-to-pick-up-in-h2fy27-buy/' },
  emkay: { t: 'Emkay Global Q2FY27 result note, 2-Nov-2026 (ADD, TP ₹2,000), via investmentguruindia', url: 'https://investmentguruindia.com/newsdetail/add-sun-pharma-ltd-for-the-target-rs-2-000-by-emkay-global-financial-services-ltd316289' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily price series (2-Nov-2026 close ₹1,770.0)', url: 'https://www.screener.in/company/SUNPHARMA/consolidated/' },
};

// Q2FY27 actual vs our implied path. GAM's Q2 estimate is the path the initiation's FY27E numbers imply after Q1:
// the remaining nine months of FY27E revenue (₹64,507 cr less Q1's ₹15,300 cr) on a constant QoQ growth rate g
// (Q1 x [(1+g) + (1+g)^2 + (1+g)^3] = ₹49,207 cr => g ~3.5%); EBITDA margin = the nine-month margin left in FY27E
// ((18,320 - 4,418) / 49,207 = 28.25%); other income, depreciation and interest = a third of FY27E less Q1
// (₹2,074 / 3,034 / 390 cr less ₹520 / 739 / 100 cr); tax 27.5% (the initiation's FY27E rate; minorities and
// associates are netted in other income). EPS on 239.95 cr shares.
const I = { sales: 64507, ebitda: 18320, oi: 2074, dep: 3034, int: 390, tax: 27.5 };
const q1 = { rev: 15300, ebitda: 4418, oi: 520, dep: 739, int: 100, pat: 3089.5, rpat: 2901 };
const rest = I.sales - q1.rev; let g = 0.03;
for (let k = 0; k < 50; k++) { const s = q1.rev * ((1 + g) + (1 + g) ** 2 + (1 + g) ** 3); g += (rest - s) / (q1.rev * 6); }
const est = { rev: q1.rev * (1 + g) };
est.ebitda = est.rev * (I.ebitda - q1.ebitda) / rest;
est.oi = (I.oi - q1.oi) / 3; est.pat = (est.ebitda + est.oi - (I.dep - q1.dep) / 3 - (I.int - q1.int) / 3) * (1 - I.tax / 100); est.eps = est.pat / sh;
const act = { rev: 16199, ebitda: 4744, oi: -752 + 1269, pat: 3162, rpat: 1988.5, eps: 3162 / sh, reps: 8.29 };
const q2fy26 = { rev: 14478, ebitda: 4527, oi: 470, pat: 3118, rpat: 3118, eps: 13.0 };
const mg = o => o.ebitda / o.rev * 100;
const cons = { rev: 15769, ebitda: 4761, pat: (3118 + 3180) / 2 };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA, before forex (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(cons), y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income, before exceptionals (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'Adjusted PAT (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'Adjusted EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.pat / sh, f: 'n2' },
    { k: 'Reported PAT (₹ cr)', a: act.rpat, e: null, c: null, y: q2fy26.rpat, q: q1.rpat, f: 'n0' },
  ],
  note: `GAM est. = the path implied by the initiation's FY27E after Q1 (revenue +${r1(g * 100)}% QoQ, EBITDA margin ${r1(mg(est))}%, tax 27.5%). Consensus = NiftyTrader preview (30-Oct-2026): revenue ₹15,769 cr, EBITDA ₹4,761 cr, PAT midpoint of ₹3,118-3,180 cr. Adjusted PAT excludes exceptional items of ₹1,269 cr pre-tax (₹923 cr US generic-pricing antitrust settlement incl. legal costs; ₹346 cr Organon deal costs) less a ₹95 cr tax credit. Q1FY27 adjusted PAT = H1 ₹6,251.5 cr less Q2.`,
  src: [SRC.gr, SRC.call, SRC.scr, SRC.nt],
};

const ops = {
  verticals: [
    ['India formulations (₹; growth as reported)', r1((5552.3 / 5475 - 1) * 100), 17.3],
    ['US formulations (US$)', r1((455 / 427 - 1) * 100), -8.2],
    ['Emerging markets (US$; cc YoY +7.4%)', null, 7.6],
    ['Rest of World (US$)', r1((241 / 218 - 1) * 100), null],
    ['Global innovative medicines (US$)', r1((356 / 351 - 1) * 100), 6.9],
  ],
  geos: [
    ['Revenue from operations (₹)', r1((act.rev / q1.rev - 1) * 100), r1((act.rev / q2fy26.rev - 1) * 100)],
    ['EBITDA before forex (₹)', r1((act.ebitda / q1.ebitda - 1) * 100), r1((act.ebitda / q2fy26.ebitda - 1) * 100)],
    ['Adjusted PAT (₹)', r1((act.pat / q1.pat - 1) * 100), r1((act.pat / q2fy26.pat - 1) * 100)],
    ['India market (Pharmarack, Sep-26 qtr): Sun', null, 15.1],
    ['India volume: Sun vs IPM (+1.8%)', null, 6.7],
  ],
  kpis: [
    ['India / US / EM / RoW sales', '₹5,552 cr / $455 mn / $350 mn / $241 mn', '₹5,475 cr / $427 mn / – / $218 mn', 'India 34.5% of sales, US 27%, EM 20.7%, RoW 14.3%'],
    ['Innovative medicines (US$ mn; % of sales)', '356 (21.1%)', '351 (21.9%)', 'Ilumya slowed in the US; Ilumya ex-US, Cequa, Odomzo grew'],
    ['Gross margin (%)', '80.8', '80.5', 'Mix and currency (CFO)'],
    ['R&D (₹ cr; % of sales)', '778 (4.8%)', '~826 (5.4%)', 'Below the 6-7% guide; to "significantly ramp up" in H2 (chairman)'],
    ['India market share (MAT Sep-26, %)', '8.6', '8.5', '8.3% a year earlier; No.1 by prescriptions; 15 launches in Q2'],
    ['Forex gain (₹ cr)', '78.5', '122', 'In other income; lower than Q2FY26'],
    ['Tax rate before exceptionals (%)', '28.3', '27.8', '24.7% in Q2FY26'],
    ['Net cash (US$ bn)', '3.3', '3.4', 'Debut rupee NCD issue (8.2%) to refinance, not for Organon'],
  ],
  src: [SRC.call, SRC.gr, SRC.scr],
};

const quotes = [
  ['Richard Ascroft, CEO North America', 'This quarter, we saw a slowdown in Ilumya business in the US driven by a mix of factors ... We put actions in place to improve performance and anticipate further growth from these as well as the new psoriatic arthritis indication.', 'call'],
  ['Richard Ascroft, CEO North America', 'There\'s a bit of market, but frankly, part of it is execution as well, and that\'s the intervention we put in place.', 'call'],
  ['Kirti Ganorkar, MD', 'Regarding the guidance, I think we\'ll stick to what guidance we have given at the beginning of the year.', 'call'],
  ['Dilip Shanghvi, Chairman', 'We expect the R&D spend to significantly ramp up in the subsequent quarter. And our expectation is that as that ramps up, we should be able to meet the overall guidance.', 'call'],
  ['Kirti Ganorkar, MD', 'Almost like 50% to 60% of our growth comes from volume plus new product and the rest is coming from pricing.', 'call'],
  ['Kirti Ganorkar, MD', 'There are 11 ophthalmology products, which we have voluntarily recalled. And we voluntarily initiated a temporary cessation of our manufacturing activities [at the Assam plant].', 'call'],
  ['Jayashree Satagopan, CFO', 'The acquisition-relating cost will continue until day 1, and some of these could be back-ended.', 'call'],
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
    ['Revenue growth (%)', A0.revenueGrowth, AS.revenueGrowth],
    ['India formulations growth, ₹ (%)', A0.india, AS.businessLines.growth.india],
    ['US formulations growth, US$ (%)', A0.usUsd, AS.businessLines.usdLines.usGrowth],
    ['EM growth, US$ (%)', A0.emUsd, AS.businessLines.usdLines.emGrowth],
    ['Tax rate (%)', A0.taxRate, AS.taxRate],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside, rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const epsChg = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'SUNPHARMA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'India and EM carry the quarter; low R&D flatters the margin and Ilumya slows in the US. HOLD, target ₹1,800 unchanged',
  verdict: `An operating beat (EBITDA +6% vs our path, in line with the street) that we do not extrapolate: R&D was 4.8% of sales against a 6-7% guide. FY27E EPS +${epsChg(0)}%, FY28-29E +${epsChg(1)}% / +${epsChg(2)}%; target ₹${n0(V.tp)} unchanged. At ₹${n0(M.price.last)} the upside is ${r1(up)}%: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+11.9% YoY, +5.9% QoQ), 2% above our path and the street. India +17.3% to ₹5,552 cr (volume +6.7% vs IPM +1.8%, share 8.6%), EM $350 mn (+7.6%, cc +7.4%), RoW $241 mn; US $455 mn (−8.2% YoY on gRevlimid, +6.5% QoQ on five generic launches).`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin 29.3% (our ${r1(mg(est))}%; −200 bp YoY on gRevlimid): gross margin 80.8%, but R&D only 4.8% of sales. Adjusted PAT ₹${n0(act.pat)} cr (+1.4% YoY) was ${r1((act.pat / est.pat - 1) * 100)}% above our path; reported PAT ₹${n0(act.rpat)} cr after ₹1,269 cr of exceptionals (US antitrust settlement ₹923 cr, Organon costs ₹346 cr).`,
    'The concern is Ilumya: innovative medicines grew only 6.9% to $356 mn (Q1 +12.8%) as Ilumya slowed in the US, "part of it is execution". The psoriatic-arthritis approval (soft launch Nov-2026) and NCCN preferred status for Unloxcyt are the offsets.',
    `What changed: India and EM are stronger, the US specialty ramp slower, and the H2 R&D step-up keeps FY27E margin near 28.6%. EPS moves by ${epsChg(0)}% / ${epsChg(1)}% / ${epsChg(2)}% for FY27-29E; the 29.5x standalone P/E and the Organon treatment are unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the two-speed Sun of the initiation. India (17% growth, more than half from volume and new products) and the emerging markets are compounding faster than we assumed; the US is still digesting the loss of gRevlimid, with generics helped this quarter by launches, not a trend. Management again declined to raise the high-single-digit FY27 guidance after 11% growth in H1, which we read as caution about H2 (R&D, PCSK9 and Ilumya PsA launch costs) rather than a slowdown in sales.',
    'Margin quality is lower than the headline. At the guided 6-7% of sales, Q2 R&D would have been ₹200-350 cr higher, i.e. a 27-28% margin. We therefore raise FY27E margin by only 20 bp to 28.6% and leave FY28-29E at 29.2% / 29.6%. The Ilumya US slowdown matters more for FY28: we cut US dollar growth to 5% (from 6%), which offsets the higher India and EM base; FY28E revenue is now ₹' + n0(F.sales[1]) + ' cr (was ₹' + n0(old.sales[1]) + ' cr).',
    'Below EBITDA: the exceptional charges are one-offs outside our EPS, but the ₹923 cr antitrust settlement and continuing Organon costs (back-ended until closing, guided for Q4FY27) are cash leaving the ₹31,700 cr net-cash pile (~₹5 a share, not in our numbers). We raise FY27E tax to 28% (Q2 28.3%). The Assam plant shutdown (11 ophthalmic products recalled) is small at group level but adds to the list of plants under regulatory scrutiny.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)} (29.5x standalone less the Organon cash adjustment)`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 29.5x standalone Sep-28E EPS (Sun's forward-P/E median since Apr-2021 on EPS before exceptionals x the pharma sector factor), with Organon valued at what Sun pays (−₹26 a share for the cash that leaves Sun), giving an implied ${pe.mult}x. Sep-28E EPS rises to ₹${r1(pe.metric)} (was ₹61.8), so the target stays ₹${n0(V.tp)} (₹${n0(pe.value)} before rounding). At the 2-Nov-2026 close of ₹${n0(M.price.last)} (₹1,777.7 on results day, +0.9%) the upside is ${r1(up)}%: HOLD. Brokers' post-results targets are higher (Emkay ₹2,000, PL ₹2,150): they capitalise the combined entity or a higher multiple.`,
    scen: [['Bear', SC.bear.tp, '24.5x standalone, US specialty stalls, 10% Organon EBITDA shortfall'], ['Base', V.tp, `${pe.mult}x Sep-28E (29.5x standalone)`], ['Bull', SC.bull.tp, '36.5x standalone, Ilumya PsA and Unloxcyt ramp, Organon synergies']],
  },
  risks: [
    'Ilumya US: if the slowdown is structural (IL-23 competition, Part B pricing under MFN), innovative-medicine growth and margin mix fall short.',
    'R&D and launch spend: the H2 step-up to the 6-7% guide, plus PCSK9 (lerodalcibep) and Ilumya PsA launches, may cost more than we model.',
    'Regulatory: the Assam ophthalmic shutdown and recalls, and FDA action at Halol, Mohali and Dadra.',
    'Organon: closing (Q4FY27), integration and further deal costs; ~2.3x pro-forma net debt/EBITDA. Upside risk: synergies above $350 mn.',
    'US pricing: MFN extension to Medicaid under the US government agreement; rupee appreciation (US is 27% of sales).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 30-Oct-2026 results, press release and earnings call (transcript filed 4-Nov-2026; cited from the call), results-day news, the 30-Oct preview, broker notes of 1-2 Nov-2026, and the 2-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`SUNPHARMA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; g ${r1(g * 100)}%, est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS chg ${epsChg(0)}/${epsChg(1)}/${epsChg(2)}`);

// WOCKPHARMA (Wockhardt) Q2FY27 results update, dated 3-Nov-2026 (the trading day after the 2-Nov-2026 results).
// Writes data/raw/WOCKPHARMA/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/WOCKPHARMA.json; the old estimates are the initiation's (history.json).
// Modelled on tools/authoring/TCS.update-Q2FY27.js. Does NOT touch initiation.json.
// Usage: node src/model.js WOCKPHARMA && node tools/authoring/WOCKPHARMA.update-Q2FY27.js && node src/model.js WOCKPHARMA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'WOCKPHARMA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'WOCKPHARMA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-03';
if (M.meta.asOf !== DATE) throw new Error(`WOCKPHARMA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by 3-Nov-2026). No Q2FY27 earnings call or transcript was found by the update date, so the
// commentary is the company's own press release (no named-executive quotes in it).
const SRC = {
  pr: { t: 'Wockhardt Q2FY27 press release, Mumbai, 2-Nov-2026 (company website; results filed with BSE/NSE the same day)', url: 'https://www.wockhardt.com/wp-content/uploads/2026/11/press-release-q2-fy27.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit, R&D expensed is inside it; profit attributable to owners from Screener\'s "Profit for EPS")', url: 'https://www.screener.in/company/WOCKPHARMA/consolidated/' },
  md: { t: 'Medical Dialogues, 3-Nov-2026 (results coverage)', url: 'https://medicaldialogues.in/news/industry/pharma/wockhardt-reports-24-revenue-growth-to-rs-969-crore-in-q2-fy27-pat-rises-to-rs-73-crore-182669' },
  ipp: { t: 'Indian Pharma Post, 3-Nov-2026 (results coverage)', url: 'https://www.indianpharmapost.com/news/wockhardt-q2-revenue-jumps-24-to-rs-969-crore-h1-growth-hits-25-22309' },
  px: { t: 'Screener.in daily price series (3-Nov-2026 close ₹1,868.00)', url: 'https://www.screener.in/company/WOCKPHARMA/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the initiation's FY27E path less the reported Q1 (H1 not split at initiation):
// base revenue (ex-Zaynich) FY27E ₹3,857 cr (₹3,881 cr less ₹24 cr Zaynich, which starts only in H2) less Q1 ₹929 cr,
// spread evenly over Q2-Q4; EBITDA = 21.3% base margin less a third of the Zaynich FY27E cost not yet booked
// (₹60 cr less Q1's ₹9 cr pre-launch spend); other income, interest (incl. Zaynich amortisation) and depreciation =
// FY27E less Q1, a third each; tax 12%; no minorities (the initiation forecasts carry none).
const est = { rev: (3881 - 24 - 929) / 3 };
est.ebitda = est.rev * 0.213 - (60 - 9) / 3;
est.oi = (74 - 31) / 3; est.int = (227 - 52) / 3; est.dep = (218 - 55) / 3;
est.pbt = est.ebitda + est.oi - est.int - est.dep; est.pat = est.pbt * 0.88; est.eps = est.pat / 16.249;
// Actuals on Screener's basis (the model's basis); PAT attributable to owners (Screener "Profit for EPS"; reported PAT ₹73 cr is before a ₹6 cr minority share of Bio AG's loss).
const act = { rev: 969, ebitda: 173, pbt: 73, pat: 79, eps: 4.86, exZ: 201, emv: 310, ib: 146 };
const q1 = { rev: 929, ebitda: 192, pbt: 116, pat: 106, eps: 6.52, exZ: 197, emv: 263, ib: 156 };
const yq = { rev: 782, ebitda: 178, pbt: 91, pat: 78, eps: 4.80, exZ: 160, emv: 204, ib: 136 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'EBITDA ex pre-Zaynich costs, co. basis (₹ cr)', a: act.exZ, e: null, c: null, y: yq.exZ, q: q1.exZ, f: 'n0', note: 'Company basis (after all R&D)' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yq.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the path implied by the initiation's FY27E (Q1 reported, Q2-Q4 equal): base revenue ₹${n0(est.rev)} cr, 21.3% base EBITDA margin less ₹17 cr of Zaynich cost, tax 12%. EBITDA on Screener's basis (company basis Q2 ₹165 cr, 17.0%). PAT to owners: reported PAT ₹73 cr plus ₹6 cr of minorities' share of Wockhardt Bio AG's loss. No consensus figure was found (no broker preview or poll public by 3-Nov-2026).`,
  src: [SRC.pr, SRC.scr],
};

const pcg = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [
    ['UK (GBP)', pcg(28, 27), pcg(28, 27)],
    ['Ireland/Europe (EUR)', pcg(10, 11), 0],
    ['India branded (₹)', pcg(146, 156), pcg(146, 136)],
    ['India others (₹)', pcg(45, 46), pcg(45, 36)],
    ['Emerging markets (₹)', pcg(310, 263), pcg(310, 204)],
    ['Biotech, all markets (₹)', null, pcg(252, 150)],
  ],
  geos: [
    ['Revenue (₹)', pcg(act.rev, q1.rev), pcg(act.rev, yq.rev)],
    ['EBITDA, Screener basis (₹)', pcg(act.ebitda, q1.ebitda), pcg(act.ebitda, yq.ebitda)],
    ['EBITDA ex pre-Zaynich (₹)', pcg(act.exZ, q1.exZ), pcg(act.exZ, yq.exZ)],
    ['PBT (₹)', pcg(act.pbt, q1.pbt), pcg(act.pbt, yq.pbt)],
    ['PAT to owners (₹)', pcg(act.pat, q1.pat), pcg(act.pat, yq.pat)],
  ],
  kpis: [
    ['Pre-Zaynich launch expenses (₹ cr)', '36', '9', 'H1 ₹45 cr; ~₹145 cr a year at the Q2 rate, before any Zaynich revenue'],
    ['EBITDA margin ex pre-Zaynich, co. basis (%)', '20.8', '21.2', 'Q2FY26 20.5%; the base business is holding its margin'],
    ['R&D expensed (₹ cr; % of revenue)', '29 (3.0%)', '34 (3.6%)', 'Most NCE spend is capitalised'],
    ['Biotech revenue (₹ cr)', '252', '235', '+68% YoY; EM biotech ~+110% in H1 (Brazil, Thailand, Egypt, Algeria, LatAm)'],
    ['Emerging markets (₹ cr)', '310', '263', '+52% YoY on biotech insulin; H1 ₹574 cr (+54%)'],
    ['India branded (₹ cr)', '146', '156', '+8% YoY (H1 +14%); EMROK franchise +40% YoY'],
    ['UK (GBP mn)', '28', '27', '+4% YoY; H1 GBP 55 mn (+2%)'],
    ['International filings / approvals / launches', '24 / 18 / 11', '', 'Biosimilars: 2 filings, 4 approvals'],
    ['Zaynich', 'US, India approved', '', 'EMA review ongoing; no commercial launch reported by 2-Nov-2026'],
  ],
  src: [SRC.pr, SRC.scr],
};

const quotes = [
  ['Wockhardt, Q2FY27 press release', 'EBITDA of Rs.165 Cr compared to Rs.160 Cr in the previous year and EBITDA of Rs 201 Cr Excluding pre Zaynich Launch Expenses.'],
  ['Wockhardt, Q2FY27 press release', 'Our Emerging Market biotech segment growing at ~110% in H1 FY27 with accelerated business opportunities and strategic business partnerships, new deal acquisitions from our key markets like Brazil, Thailand, Egypt, Algeria and LATAM.'],
  ['Wockhardt, Q2FY27 press release', 'The India Business growth was aided by substantial jump in our branded operations due to performance driven by the Diabetic therapy, NCE (EMROK) and the introduction of Regenerative Derma segment.'],
  ['Wockhardt, Q2FY27 press release', 'EMA review process is progressing. In response to the Marketing Authorization Application (MAA), the EMA has communicated that the submitted dossier is adequate for review for the proposed indications.'],
  ['Wockhardt, Q2FY27 press release', 'Innovative portfolio contributes 30% of Revenue in Q2 FY27.'],
].map(([who, text]) => ({ who, text, src: SRC.pr.t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const BL = AS.businessLines;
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
    ['Emerging markets growth (%)', [22, 18, 15], BL.growth.em],
    ['India branded growth (%)', [16, 14, 13], BL.growth.indiaBranded],
    ['UK revenue (GBP mn)', [114, 118, 122], BL.ukGbpMn],
    ['Base EBITDA margin ex-Zaynich (%)', [21.3, 21.8, 22.3], BL.margin.baseMarginPct],
    ['Zaynich EBITDA (₹ cr)', [-60, -45, 100], BL.margin.zaynichEbitda],
    ['Tax rate (%)', [12, 18, 22], AS.taxRate],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const epsChg = ne.map((v, i) => (v / oe[i] - 1) * 100);
const out = {
  symbol: 'WOCKPHARMA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-02', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Biosimilars carry the quarter; Zaynich costs arrive before Zaynich revenue. Target trimmed to ₹' + n0(V.tp) + ', HOLD',
  verdict: `In line on revenue, a miss on EBITDA and PBT: pre-launch Zaynich spend of ₹36 cr took the margin to 17.9% (our 19.6%). We cut FY27E EPS by ${Math.abs(Math.round(epsChg[0]))}% and FY28E by ${Math.abs(Math.round(epsChg[1]))}% and the target by ${Math.abs(Math.round((V.tp / prev.tp - 1) * 100))}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+24% YoY, +4% QoQ), in line with our ₹${n0(est.rev)} cr. Emerging markets ₹310 cr (+52% YoY, +18% QoQ) on biosimilar insulin, with biotech ₹252 cr (+68%); India branded slowed to +8% (H1 +14%); UK GBP 28 mn (+4%).`,
    `EBITDA ₹${act.ebitda} cr on Screener's basis (17.9%), 9% below our ₹${n0(est.ebitda)} cr: pre-launch Zaynich expenses rose to ₹36 cr from ₹9 cr in Q1. Excluding them the company's EBITDA was ₹201 cr (20.8%), so the base business is running at our 21.3% path.`,
    `PAT to owners ₹${act.pat} cr (EPS ₹${act.eps}) was only 3% below our ₹${n0(est.pat)} cr because tax was ~nil and minorities absorbed ₹6 cr of Bio AG's loss; PBT ₹73 cr was 21% below our path.`,
    `What changed: Zaynich costs are arriving earlier and larger, with no launch yet. We raise FY27E emerging-market growth to 26% (from 22%), cut India branded to 13% (from 16%) and deepen the Zaynich loss to ₹100 cr in FY27E and ₹70 cr in FY28E. The 78x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the two halves of the initiation thesis. The base business is healthy: biosimilars (EM insulin, ~110% growth in H1) and the NCE brands (EMROK +40% YoY) drove 24% growth and a 20.8% margin before Zaynich costs, slightly above the 20.5% of Q2FY26. Zaynich is the swing factor, and in Q2 it was all cost: ₹36 cr of pre-launch spend against no revenue; the company reported no commercial launch in the US or India by 2-Nov-2026, five months after FDA approval.',
    `Estimates: revenue barely moves (FY27E ₹${n0(F.sales[0])} cr vs ₹${n0(old.sales[0])} cr): faster emerging markets offset slower India branded and a softer UK. EBITDA falls ${Math.abs(Math.round((F.ebitda[0] / old.ebitda[0] - 1) * 100))}% in FY27E and ${Math.abs(Math.round((F.ebitda[1] / old.ebitda[1] - 1) * 100))}% in FY28E because the Zaynich cost base, ~₹145 cr a year at the Q2 run-rate, is above the ~₹80 cr we assumed for FY27E; we keep our Zaynich revenue path (₹24 / 243 / 575 cr) until launch data exist. FY27E tax falls to 8% (H1 ~5%), which cushions EPS.`,
    'Emerging-market growth is lumpy and tender-driven: H2FY26 held ₹585 cr including the Q4FY26 peak, so our 26% for FY27E implies only ~8% growth in H2. The intangible asset for Zaynich (₹3,054 cr of intangibles at Sep-26 vs ₹1,581 cr at Mar-26) starts amortising on launch; our interest line already carries ₹22 / 88 / 88 cr of it.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (78x P/E on Sep-28E EPS, set at initiation from Wockhardt's own forward P/E since the earnings break and the pharma peers' move over the same window): one quarter does not change that evidence, so only earnings move the target. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 3-Nov-2026 close of ₹${n0(M.price.last)}. The stock fell 1.5% on 3-Nov (₹1,896.50 on 2-Nov) and is 12% below our 30-Sep initiation price; the upside widened, but not to the 15% the BUY rule needs. The DCF stays far below the market: the price discounts Zaynich success well beyond FY29E.`,
    scen: [['Bear', SC.bear.tp, `${AS.valuation.blend.methods[0].multiple.bear}x: slow Zaynich launch, costs run longer, EM tenders slip`], ['Base', V.tp, '78x Sep-28E'], ['Bull', SC.bull.tp, `${AS.valuation.blend.methods[0].multiple.bull}x: Zaynich adoption runs ahead, biosimilars double, base margin 24%`]],
  },
  risks: [
    'Zaynich: launch timing (none reported by 2-Nov-2026) and uptake; US antibiotic launches are usually slow, and pre-launch costs are already ~₹36 cr a quarter.',
    'Emerging-market biosimilar tenders are lumpy; a slip in H2 would undo our raised FY27E growth.',
    'India branded slowed to +8% in Q2; UK flat in sterling; Zaynich amortisation (from launch) lowers reported EPS.',
    'Regulatory: three Indian sites remain under USFDA import alert; EMA decision on Zaynich pending.',
    'Balance sheet: net debt ~₹1,700 cr (up ~₹200 cr in H1), promoter loans and pledges.',
    'Upside risk: a fast Zaynich launch, a UK NHS subscription award or an EU approval in early 2027.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 3-Nov-2026: the 2-Nov-2026 results and press release, results-day coverage, and the 3-Nov closing price (Screener.in daily series). No earnings call was found for the quarter.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`WOCKPHARMA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} EPS ${est.eps.toFixed(2)} | EPS chg ${epsChg.map(r1)}`);

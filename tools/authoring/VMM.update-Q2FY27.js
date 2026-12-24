// Vishal Mega Mart Q2FY27 results update (dated 22-Oct-2026, the trading day after the 21-Oct-2026 results and call).
// Writes data/raw/VMM/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/VMM.json; old estimates are the initiation's (history.json). Modelled on TCS.update-Q2FY27.js.
// Usage: node src/model.js VMM && node tools/authoring/VMM.update-Q2FY27.js && node src/model.js VMM
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'VMM', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'VMM.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-22';
if (M.meta.asOf !== DATE) throw new Error(`VMM model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 22-Oct-2026).
const SRC = {
  ppt: { t: 'VMM Q2/H1FY27 earnings presentation and results, filed with BSE/NSE 21-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=f14a1926-a439-48f8-9acd-076ad29c863d.pdf' },
  call: { t: 'VMM Q2FY27 earnings call, 21-Oct-2026 (audio filed the same day; transcript filed with BSE/NSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=761aa0d3-6c98-48d4-b5f5-94876d4d13c2.pdf' },
  bt: { t: 'Business Today, 22-Oct-2026 08:48 IST (broker reactions: Emkay, HDFC Inst. Eq., JPMorgan, Jefferies, Axis Capital, Investec, MOFSL)', url: 'https://www.businesstoday.in/markets/stocks/story/vishal-mega-mart-share-price-q2-disappoints-stock-gets-buy-but-with-target-cuts-562948-2026-10-22' },
  scr: { t: 'Screener.in quarterly results and daily closes (consolidated)', url: 'https://www.screener.in/company/VMM/consolidated/' },
};

// Q2FY27 actual (company, consolidated; EBITDA after Ind AS 116 and ESOP cost, = Screener operating profit), our implied
// Q2 estimate and the street. GAM's Q2 estimate is the path stated in the initiation (assumptions.json _revenueWhy /
// _marginWhy / _otherIncomeWhy / _interestWhy): revenue = Q2FY26 x (1 + FY27E growth of 17.76%); gross margin flat y/y
// at 28.3% (vendors absorb about half of input inflation, no price rises at entry price points); EBITDA margin = Q2FY26
// 13.2% less the 10 bp by which FY27E (14.8%) trails FY26 (14.9%); D&A = Q1 Rs185.5 cr + 3%; finance cost Rs47 cr
// (Q1 Rs46.3 cr); other income = FY27E Rs130 cr / 4; tax 25.3%; 468.43 cr shares.
const est = { rev: 2981.5 * 1.177592, gm: 28.3, mg: 13.2 - 0.1, sssg: 9.0 };
est.ebitda = est.rev * est.mg / 100; est.pat = (est.ebitda + 130 / 4 - 185.5 * 1.03 - 47) * (1 - 0.253); est.eps = est.pat / 468.43;
const act = { rev: 3398.5, gp: 950.1, ebitda: 412.0, pat: 157.9, eps: 0.34, sssg: 5.4 };
const q1 = { rev: 7125.5 - 3398.5, gp: 2018.9 - 950.1, ebitda: 956.7 - 412.0, pat: 416.6 - 157.9, eps: 0.55, sssg: 10.0 };
const q2fy26 = { rev: 2981.5, gp: 843.1, ebitda: 394.6, pat: 152.3, eps: 0.33 };
const pm = (o, k) => o[k] / o.rev * 100;
const emkayPat = 157.9 / 0.86; // Emkay: Q2 PAT 14% below its estimate (Business Today, 22-Oct-2026)
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Street', 'Var. vs street', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'SSSG (%)', a: act.sssg, e: est.sssg, c: null, y: null, q: q1.sssg, f: 'pct', pp: true },
    { k: 'Gross margin (%)', a: pm(act, 'gp'), e: est.gm, c: 28.3, y: pm(q2fy26, 'gp'), q: pm(q1, 'gp'), f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: pm(act, 'ebitda'), e: est.mg, c: null, y: pm(q2fy26, 'ebitda'), q: pm(q1, 'ebitda'), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: emkayPat, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation (revenue +17.8% YoY, gross margin 28.3%, EBITDA margin 13.1%, D&A ₹191 cr, finance cost ₹47 cr, other income ₹32.5 cr, tax 25.3%). EBITDA is after Ind AS 116 (rent excluded) and ESOP cost. Street: gross margin = HDFC Inst. Eq. estimate; PAT = Emkay estimate implied by its 14% miss. No published consensus poll found. SSSG 5.4% is about 9% after the 18-day festive shift into Q3 (company).',
  src: [SRC.ppt, SRC.scr, SRC.bt],
};

// Category sales (excl. other operating income). Q1FY27 = H1FY27 less Q2FY27 (presentation).
const cat = { app: [1376.7, 3142.1 - 1376.7, 1256.9], gm: [1010.2, 2020.9 - 1010.2, 867.4], fm: [1004.1, 1947.7 - 1004.1, 854.8] };
const qy = a => [r1((a[0] / a[1] - 1) * 100), r1((a[0] / a[2] - 1) * 100)];
const ops = {
  verticals: [['Category sales (QoQ % / YoY %)', null, null], ['Apparel (40.5% of sales)', ...qy(cat.app)], ['General merchandise (29.7%)', ...qy(cat.gm)], ['FMCG (29.6%)', ...qy(cat.fm)], ['Revenue from operations', ...qy([act.rev, q1.rev, q2fy26.rev])]],
  geos: [['Cost lines (QoQ % / YoY %)', null, null], ['Gross profit', ...qy([act.gp, q1.gp, q2fy26.gp])], ['Rent (Ind AS 116 impact)', ...qy([168.7, 334.3 - 168.7, 154.3])], ['ESOP expense', ...qy([18.9, 26.9 - 18.9, 12.6])], ['Operating EBITDA (pre-Ind AS, pre-ESOP)', ...qy([262.2, 649.2 - 262.2, 252.9])], ['Stores (period end)', ...qy([844, 819, 742])]],
  kpis: [
    ['Stores (period end)', '844', '819', '26 gross, 1 closure; 24 of 26 in Tier 2-3 towns; 15 in South (6 in Kerala)'],
    ['Retail area (mn sq ft)', '14.1', '13.8', '582 cities, 30 states/UTs'],
    ['SSSG (%)', '5.4', '10.0', '~9% adjusted for the festive shift; H1 7.7% (~9.5% adjusted)'],
    ['Own brands, share of sales (%)', '72.5', 'n.a.', 'H1FY27 73.9%'],
    ['Gross margin (%)', '28.0', '28.7', '−30 bp YoY, of which ~20 bp is the apparel shift into Q3 (CFO)'],
    ['Operating EBITDA margin (pre-Ind AS 116, pre-ESOP, %)', '7.7', '10.4', 'Q2FY26 8.5%'],
    ['Adjusted PAT (pre-ESOP, ₹ cr)', '172.0', '264.7', '+6.4% YoY; reported PAT ₹157.9 cr (+3.7%)'],
    ['Registered loyalty customers (cr)', '~18.1', 'n.a.', '+15% YoY; ~95% of H1 revenue'],
    ['Quick commerce: stores / users', '781 / 1.52 cr', 'n.a.', 'Stores +12% YoY, users +41%; 532 cities'],
    ['Small-format stores', '18', '16', 'UP and Haryana only; first "Belong & Co." pilot store opened'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Gunender Kapur, MD & CEO', 'The festivals this year have shifted from quarter 2 to quarter 3. This has had an impact of 3% to 4% on our same-store sales growth. Adjusting for that, our same-store sales growth in Q2 has been around 9%.', 'call'],
  ['Gunender Kapur, MD & CEO', 'Our goal is to achieve double-digit for the full year ... Q3 will have to be higher than 10%, as you rightly said, for the first nine months to look like double-digit growth.', 'call'],
  ['Gunender Kapur, MD & CEO', 'We have accounted for all that, and we\'ve been able to maintain our gross margins on account of cost reengineering across the board ... we do not see any material impact further going into quarter 3 and quarter 4 of the year.', 'call'],
  ['Gunender Kapur, MD & CEO', 'At the opening price points, we are not taking any price increases ... at this stage, there is absolutely no plan to tinker with the pricing, even beyond the festive season.', 'call'],
  ['Gunender Kapur, MD & CEO', 'Our growth would be double digit, whereas our cost inflation at the store level would be 6% to 7%, and that would probably improve our EBITDA margin by 30 bps every year.', 'call'],
  ['Gunender Kapur, MD & CEO', 'The number would be 100-plus and then the next year we would try to make it 100-plus-plus ... We are quite determined that the new stores should not be dilutive in any which way.', 'call'],
  ['Amit Gupta, CFO', 'What you see a 30 bps drop, compared to last year on gross margin, out of that, 20 bps is on account of shift in apparel business from Q2 to Q3.', 'call'],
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
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n2' },
  ],
  drivers: [
    ['Net store additions', [105, 110, 115], [105, 110, 115]],
    ['Revenue per sq ft growth (%)', [6.5, 6, 6], [6, 6, 6]],
    ['EBITDA margin (%)', [14.8, 15.0, 15.2], F.ebitda.map((e, i) => r1(e / F.sales[i] * 100))],
  ],
};
const chP = i => r1((F.pat[i] / old.pat[i] - 1) * 100);

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'VMM', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-21', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Festive shift hides a steady quarter; margin trimmed, target unchanged at ₹120, BUY',
  verdict: `A miss on our path (PAT ${Math.round((1 - act.pat / est.pat) * 100)}% below), mostly timing: Puja and Dussehra moved into Q3. We cut FY27E EPS by ${Math.abs(chP(0))}% and FY28-29E by ~2%; the target stays ₹${n0(V.tp)} and at ₹${r1(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+14.0% YoY), 3% below our path: SSSG 5.4% (about 9% after an 18-day festive shift into Q3, company) on store growth of 13.7% (844 stores, 14.1 mn sq ft). H1 revenue +16.4%, SSSG 7.7% (~9.5% adjusted).`,
    `EBITDA ₹${n0(act.ebitda)} cr (+4.4%), margin 12.1% vs 13.2% a year ago and our 13.1%: gross margin −30 bp (20 bp from mix), fixed costs spread over festival-light sales, minimum wages and a higher ESOP charge (₹18.9 cr vs ₹12.6 cr). PAT ₹${act.pat} cr (+3.7%), ~14% below Emkay and ${Math.abs(Math.round((act.pat / est.pat - 1) * 100))}% below our path.`,
    'Management held its ground: gross margin to be held YoY in H2 despite input inflation, no price rises at entry price points, a double-digit SSSG goal for FY27, 100-plus store openings rising every year and ~30 bp a year of EBITDA-margin gain.',
    `What changed: FY27E revenue per sq ft growth 6.0% (was 6.5%) and EBITDA margin 14.5% (was 14.8%); FY28-29E margin −10 bp. EPS cut ${Math.abs(chP(0))}% / ${Math.abs(chP(1))}% / ${Math.abs(chP(2))}%. The 39.5x Sep-28E P/E is unchanged; target ₹${n0(V.tp)} (rounded), at the bottom of the post-results street range (₹120-170).`,
  ],
  results, ops, quotes,
  view: [
    'The quarter is weaker than the initiation path but does not test the thesis. The shortfall is mainly calendar: last year Navratri and Dussehra sales fell in September, this year in October, which cost Q2 3-4 pp of SSSG and, with fixed rent and staff costs, about 100 bp of margin. Underlying SSSG of ~9% is close to the 8.5-9% we assumed; store openings (49 net in H1) and area are on our build.',
    'Two things are genuinely worse. First, cost: staff cost carries the Q1 minimum-wage increase and ESOP cost is running at ~₹19 cr a quarter, about ₹25 cr a year above our initiation. Second, H1 SSSG of ~9.5% adjusted is below the 10% of Q1 and management\'s "double-digit" ambition; Q3 has to exceed 10% for nine months to get there. We assume ~9% for the year, so revenue per sq ft growth falls to 6.0% and FY27E revenue to ₹' + n0(F.sales[0]) + ' cr (H2 +18% YoY).',
    `Margins: we cut FY27E EBITDA margin by 30 bp to 14.5% and FY28-29E by 10 bp to 14.9% / 15.1%. Management\'s ~30 bp a year of operating leverage (double-digit growth vs 6-7% store-cost inflation) and its confidence on H2 gross margin argue against deeper cuts; input inflation (fabric, West Asia-linked inputs) is the main risk to that view. Brokers cut FY27-28E earnings by 2-4% (HDFC, MOFSL); our cuts are similar.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (39.5x one-year-forward P/E on Sep-28E EPS, derived at initiation from VMM's own post-listing forward-P/E median and the retail peers' move): three weeks on, only the earnings change. Sep-28E EPS falls ~2%, which leaves the rounded target at ₹${n0(V.tp)} (P/E value ₹${Math.round(pe.value)}), ${Math.round(V.upside)}% above the 22-Oct-2026 close of ₹${r1(M.price.last)}. The stock fell 4.7% on results day (21-Oct) and a further 2.2% on 22-Oct to a 52-week low; it is down ~13% since our initiation at ₹${n0(prev.price)}. The DCF (₹${Math.round(dcf.value)}) remains below the price, as at initiation: the P/E carries the long store runway that the 15-year DCF fades.`,
    scen: [['Bear', SC.bear.tp, '36.5x: SSSG 4-5%, ~80 openings a year, margin −60 bp'], ['Base', V.tp, '39.5x Sep-28E'], ['Bull', SC.bull.tp, '45x: double-digit SSSG, 130+ stores a year, margin +40 bp']],
  },
  risks: [
    'Q3 festive and wedding demand below the >10% SSSG management needs for a double-digit nine months; a weak rural season (uneven monsoon, El Niño).',
    'Input inflation (fabric, West Asia-linked materials) that vendors stop absorbing; VMM will not raise entry prices, so gross margin takes it.',
    'Cost creep: minimum wages, ESOP charges (₹18.9 cr in Q2) and rent on faster expansion into new states (Kerala, Maharashtra, Gujarat).',
    'Competition in Tier 2-3 apparel (Zudio, V-Mart, V2 Retail) and quick-commerce price pressure in FMCG.',
    'Supply overhang: further sales by the promoter (PE) shareholder.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 22-Oct-2026: the 21-Oct-2026 results, earnings presentation and earnings call, results-day broker reactions, and the 22-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`VMM Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} PAT ${Math.round(est.pat)} vs act ${act.rev} / ${act.pat}; EPS chg ${chP(0)}/${chP(1)}/${chP(2)}%`);

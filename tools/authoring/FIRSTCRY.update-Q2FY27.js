// FirstCry (Brainbees Solutions) Q2FY27 results update, dated 16-Nov-2026: the trading day after the results of Saturday
// 14-Nov-2026 (shareholders' letter, investor presentation and results filed that day; earnings call 16-Nov-2026 16:00 IST,
// after the close). Writes data/raw/FIRSTCRY/research/updates/Q2FY27.json, read by public/update.html. New estimates, target
// and scenarios come from data/models/FIRSTCRY.json; old ones from the initiation (history.json, public/frozen/FIRSTCRY.json).
// Usage: node src/model.js FIRSTCRY && node tools/authoring/FIRSTCRY.update-Q2FY27.js && node src/model.js FIRSTCRY
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'FIRSTCRY', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'FIRSTCRY.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'FIRSTCRY.json'), 'utf8')); // initiation model
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-16';
if (M.meta.asOf !== DATE) throw new Error(`FIRSTCRY model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the end of 16-Nov-2026). Company figures are from the 14-Nov-2026 shareholders' letter and investor
// presentation (segment tables, slides 52-55); the call was held at 16:00 IST on 16-Nov-2026 (transcript filed later; we cite the call).
const SRC = {
  ppt: { t: 'Brainbees Solutions Q2 & H1 FY27 shareholders\' letter and earnings presentation, filed with NSE/BSE 14-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=173859c6-ad73-4ae7-ad8c-42fdec2c9eff.pdf' },
  call: { t: 'Brainbees Solutions Q2FY27 earnings call, 16-Nov-2026 16:00 IST (transcript filed with NSE/BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=4b80ae94-afce-41ea-b5a0-ee6848a04c0f.pdf' },
  inc42: { t: 'Inc42, "FirstCry Q2 net loss narrows 75% YoY to ₹12.6 cr, revenue up 14%", 14-Nov-2026', url: 'https://inc42.com/buzz/firstcry-q2-net-loss-narrows-75-yoy-to-₹12-6-cr-revenue-up-14/' },
  scr: { t: 'Screener.in quarterly results (consolidated; loss to owners from "Profit for EPS") and daily price (16-Nov-2026 close)', url: 'https://www.screener.in/company/FIRSTCRY/consolidated/' },
};

// Quarterly segment figures, ₹ crore (presentation; Q3-Q4FY26 from the same slides' history). GMV = India multichannel + International.
const Q = {
  q2fy26: { iG: 2363.0, iR: 1381.1, iE: 125.4, xG: 456.3, xR: 235.7, xE: -18.9, gR: 492.8, gE: 10.4, oR: 11.1, oE: 2.9, rev: 2099.1, ae: 120.8, esop: 58.6, pat: -50.5, own: -35, gm: 36.7 },
  q3fy26: { iG: 2840.6, iR: 1645.8, xG: 584.1, xR: 279.6, gR: 515.0, oR: 10.8, el: -27.6 },
  q4fy26: { iG: 2453.2, iR: 1489.9, xG: 428.2, xR: 224.8, gR: 460.0, oR: 12.2, el: -24.2 },
  q1fy27: { iG: 2380.9, iR: 1455.9, iE: 83.5, xG: 426.3, xR: 232.1, xE: -16.7, gR: 424.3, gE: 16.7, oR: 19.3, oE: 5.0, rev: 2106.2, ae: 89.3, esop: 29.6, pat: -43.9, own: -31, gm: 36.5, dep: 94.4, oi: 46.9, int: 36.5, el: -25.4, un: 0.8 },
  act: { iG: 2575.4, iR: 1637.9, iE: 112.2, xG: 502.1, xR: 249.3, xE: -15.9, gR: 530.6, gE: 19.2, oR: 13.3, oE: 5.3, rev: 2395.8, ae: 117.5, esop: 24.9, pat: -12.6, own: -7, gm: 35.1, pbt: -3.8, tax: 8.8 },
};
Q.q2fy26.el = -21.6;
for (const k of ['q2fy26', 'q1fy27', 'act']) { const o = Q[k]; o.gmv = o.iG + o.xG; o.ebitda = o.ae - o.esop; }
const { q2fy26: y, q1fy27: q, act: a } = Q;

// GAM's implied Q2FY27 estimate (ABB method): the initiation's FY27E for each line less the Q1FY27 actual, spread over Q2-Q4 on
// last year's Q2 share of Q2-Q4 (GMV on GMV, revenue and adjusted EBITDA on revenue); ESOP, depreciation, other income and
// interest straight-line over the three quarters; tax at the initiation's 60%.
const S = OF.seg, i0 = 0, w = k => y[k] / (y[k] + Q.q3fy26[k] + Q.q4fy26[k]);
const est = {
  iG: (S.imc.driver[i0] - q.iG) * w('iG'), iR: (S.imc.revenue[i0] - q.iR) * w('iR'), iE: (S.imc.adjEbitda[i0] - q.iE) * w('iR'),
  xG: (S.intl.driver[i0] - q.xG) * w('xG'), xR: (S.intl.revenue[i0] - q.xR) * w('xR'), xE: (S.intl.adjEbitda[i0] - q.xE) * w('xR'),
  gR: (S.gb.revenue[i0] - q.gR) * w('gR'), gE: (S.gb.adjEbitda[i0] - q.gE) * w('gR'),
  oR: (S.oth.revenue[i0] - q.oR) * w('oR'), oE: (S.oth.adjEbitda[i0] - q.oE) * w('oR'), el: (S.elim.revenue[i0] - q.el) * w('el'),
};
const unalloc0 = -FZ.forecast.assumptions.unallocated[0]; // +₹3 cr: consolidated adjusted EBITDA above the segments
est.gmv = est.iG + est.xG; est.rev = est.iR + est.xR + est.gR + est.oR + est.el;
est.ae = est.iE + est.xE + est.gE + est.oE + (unalloc0 - q.un) / 3;
est.esop = (FZ.forecast.assumptions.esop[0] - q.esop) / 3; est.ebitda = est.ae - est.esop;
est.pbt = est.ebitda - (OF.dep[0] - q.dep) / 3 + (OF.otherIncome[0] - q.oi) / 3 - (OF.interest[0] - q.int) / 3;
est.pat = est.pbt - Math.max(est.pbt, 0) * 0.6;
const pg = (o, k, d) => o[k] / o[d] * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'GMV, India + International (₹ cr)', a: a.gmv, e: est.gmv, c: null, y: y.gmv, q: q.gmv, f: 'n0' },
    { k: 'India multichannel GMV (₹ cr)', a: a.iG, e: est.iG, c: null, y: y.iG, q: q.iG, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: a.rev, e: est.rev, c: null, y: y.rev, q: q.rev, f: 'n0' },
    { k: 'India multichannel revenue (₹ cr)', a: a.iR, e: est.iR, c: null, y: y.iR, q: q.iR, f: 'n0' },
    { k: 'Gross margin (%)', a: a.gm, e: null, c: null, y: y.gm, q: q.gm, f: 'pct', bp: true },
    { k: 'Adjusted EBITDA, pre-ESOP (₹ cr)', a: a.ae, e: est.ae, c: null, y: y.ae, q: q.ae, f: 'n0' },
    { k: 'Adjusted EBITDA margin (%)', a: pg(a, 'ae', 'rev'), e: pg(est, 'ae', 'rev'), c: null, y: pg(y, 'ae', 'rev'), q: pg(q, 'ae', 'rev'), f: 'pct', bp: true },
    { k: 'India multichannel adj. EBITDA (₹ cr)', a: a.iE, e: est.iE, c: null, y: y.iE, q: q.iE, f: 'n0' },
    { k: 'International adj. EBITDA (% of GMV)', a: pg(a, 'xE', 'xG'), e: pg(est, 'xE', 'xG'), c: null, y: pg(y, 'xE', 'xG'), q: pg(q, 'xE', 'xG'), f: 'n2', bp: true },
    { k: 'Globalbees adj. EBITDA (₹ cr)', a: a.gE, e: est.gE, c: null, y: y.gE, q: q.gE, f: 'n1' },
    { k: 'EBITDA after ESOP cost (₹ cr)', a: a.ebitda, e: est.ebitda, c: null, y: y.ebitda, q: q.ebitda, f: 'n0' },
    { k: 'Net loss, reported (₹ cr)', a: -a.pat, e: null, c: null, y: -y.pat, q: -q.pat, f: 'n1' },
    { k: 'Net profit (% of revenue)', a: pg(a, 'pat', 'rev'), e: pg(est, 'pat', 'rev'), c: null, y: pg(y, 'pat', 'rev'), q: pg(q, 'pat', 'rev'), f: 'n2', bp: true },
  ],
  note: `GAM est. = the initiation's FY27E less Q1FY27, spread over Q2-Q4 on last year's Q2 share: India GMV ₹${n0(est.iG)} cr at revenue ${r1(pg(est, 'iR', 'iG'))}% of GMV and adj. EBITDA ${r1(pg(est, 'iE', 'iR'))}% of revenue; International adj. EBITDA loss ₹${r1(-est.xE)} cr; Globalbees revenue ₹${n0(est.gR)} cr; ESOP ₹${r1(est.esop)} cr, tax 60%: net profit ₹${r1(est.pat)} cr. The net loss is shown as a positive figure (YoY/QoQ = change in the loss); the beat/miss is on the margin row. Loss to owners ₹${-a.own} cr (Q2FY26 ₹${-y.own} cr; minorities own 48.3% of Globalbees). No pre-results consensus was found.`,
  src: [SRC.ppt, SRC.scr],
};

// Operating metrics. The page's column heads read "QoQ CC / YoY CC" (TCS pilot): here they are plain QoQ / YoY growth in ₹ or units.
const gr = (x, b) => r1((x / b - 1) * 100);
const ops = {
  verticals: [
    [`India multichannel revenue (₹${n0(a.iR)} cr)`, gr(a.iR, q.iR), gr(a.iR, y.iR)],
    [`International revenue (₹${n0(a.xR)} cr)`, gr(a.xR, q.xR), gr(a.xR, y.xR)],
    [`Globalbees revenue (₹${n0(a.gR)} cr)`, gr(a.gR, q.gR), gr(a.gR, y.gR)],
    [`Preschools revenue (₹${r1(a.oR)} cr)`, gr(133, 193), 19.3],
    [`Consolidated revenue (₹${n0(a.rev)} cr)`, gr(a.rev, q.rev), gr(a.rev, y.rev)],
  ],
  geos: [
    [`India GMV (₹${n0(a.iG)} cr)`, gr(a.iG, q.iG), gr(a.iG, y.iG)],
    ['India online GMV (₹1,999 cr)', gr(19985, 18512), gr(19985, 18518)],
    ['India offline GMV (₹577 cr)', gr(5769, 5297), gr(5769, 5111)],
    ['India orders (11.5 mn)', gr(25754 / 2231, 23809 / 2228), gr(25754 / 2231, 23630 / 2309)],
    ['India average order value (₹2,231)', gr(2231, 2228), gr(2231, 2309)],
    [`International GMV (₹${n0(a.xG)} cr)`, gr(a.xG, q.xG), gr(a.xG, y.xG)],
    ['International orders (0.52 mn)', gr(0.52, 0.47), 0],
  ],
  kpis: [
    ['Annual unique transacting customers (mn)', '12.1', '11.8', '+10% YoY; India 11.6 mn (+11%), International 0.55 mn (+5.5%)'],
    ['Home brands (% of India GMV)', '>58%', '>58% (FY26)', 'BabyHug and other own brands (37% in FY20); premium Bonfino range widened in H1'],
    ['India gross margin (%)', '33.9', '35.2', 'Q2FY26 37.0%. Retail (online + offline) +100 bp vs Q3FY26; own manufacturing hit by crude ($108.5/bbl in Oct-26 vs $63)'],
    ['India adj. EBITDA (% of revenue)', '6.9', '5.7', 'Q2FY26 9.1%. Costs below gross margin −70 bp YoY: marketing 4.7% of revenue (5.5%)'],
    ['International gross margin (%)', '28.5', '27.7', '+220 bp YoY; adj. EBITDA −6.4% of revenue (−8.0%): loss ₹15.9 cr (₹18.9 cr)'],
    ['Globalbees adj. EBITDA (% of revenue)', '3.6', '3.9', 'Q2FY26 2.1%; gross margin 41.3% (39.9%), hurt QoQ by the weaker rupee'],
    ['Modern stores', '1,188', '1,190 (Mar-26)', '−10 YoY: BabyHug COCO 220 (−70), FirstCry COCO 309 (+48, incl. 37 converted), FOFO 659 (+12)'],
    ['RocketBees / FirstCry Qwik cities', '102 / 16', '72 / 12', 'RocketBees >60% of online shipments; Qwik ~250,000 shipments in September (~125,000 in June)'],
    ['Inventory days', '105', '91', 'Sep-25: 99. Stock built for festive and platform sales moved into Q3; net working capital 61 days (67)'],
    ['Cash profit after tax (₹ cr)', '66.7', '50.8', 'Q2FY26 ₹71.6 cr; adjusted PAT (before ESOP and exceptional items) ₹7.7 cr vs a ₹4.0 cr loss'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Supam Maheshwari, MD & CEO (shareholders\' letter)', 'We are not yet back to the 9.1% we delivered a year ago, but the two pressures behind that gap are now beginning to ease.', 'ppt'],
  ['Gautam Sharma, Group CFO', 'We believe that Q3 margins should be significantly better than the Q2 margins and we\'ll continue to improve the margins going forward.', 'call'],
  ['Gautam Sharma, Group CFO', 'October is doing well, we believe Q3 growth should be better than the Q2 growth.', 'call'],
  ['Supam Maheshwari, MD & CEO', 'We believe that our India multichannel growth should continue to be in mid to late teens for a longer duration ...', 'call'],
  ['Abhinav Sharma, Country Head, Middle East', 'The Middle East business grew by 6% on the revenue terms with a much higher potential in a stable environment.', 'call'],
  ['Anuj Jain, CEO, Globalbees', 'Q3 should deliver stronger growth as well as improved margins.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model's 53.24 cr fully diluted shares.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const adjE = (FF, A) => FF.years.map((_, i) => Object.values(FF.seg).reduce((t, s) => t + s.adjEbitda[i], 0) - A.unallocated[i]);
const oAe = adjE(OF, FZ.forecast.assumptions), nAe = adjE(F, M.forecast.assumptions);
const imcM = FF => FF.years.map((_, i) => r1(FF.seg.imc.adjEbitda[i] / FF.seg.imc.revenue[i] * 100));
const sg = k => M.forecast.assumptions.segments.find(s => s.key === k), osg = k => FZ.forecast.assumptions.segments.find(s => s.key === k);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'Adjusted EBITDA, pre-ESOP (₹ cr)', old: oAe, neu: nAe, f: 'n0' },
    { k: 'EBITDA after ESOP (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n2' },
  ],
  drivers: [
    ['India GMV growth (%)', osg('imc').growth, sg('imc').growth],
    ['India revenue (% of GMV)', osg('imc').revPct, sg('imc').revPct],
    ['India adj. EBITDA (% of revenue)', imcM(OF), imcM(F)],
    ['Globalbees revenue growth (%)', osg('gb').growth, sg('gb').growth],
    ['ESOP cost (₹ cr)', FZ.forecast.assumptions.esop, M.forecast.assumptions.esop],
  ],
};

const P = V.sotp.parts, part = n => P.find(p => p.name.startsWith(n)), OPm = FZ.forecast.dcf.blend.methods;
const dcf = V.blend.methods.find(m => m.key === 'dcf'), ev = V.blend.methods.find(m => m.key === 'ev');
const oDcf = OPm.find(m => m.key === 'dcf'), oEv = OPm.find(m => m.key === 'ev'), oSotp = OPm.find(m => m.key === 'sotp');
const gb = part('Globalbees (100%)'), gbm = part('Globalbees minorities'), rest = ['Others', 'Inter-segment', 'Globalbees earn-outs', 'Net cash'].map(part);
const epsPct = F.years.map((_, i) => r1((ne[i] / oe[i] - 1) * 100)), sgn = v => (v < 0 ? '−' : '+') + Math.abs(v);
const epsChg = F.years.map((yy, i) => `${yy} ${sgn(epsPct[i])}%`).join(', ');
const mcap = M.price.last * sh;
const out = {
  symbol: 'FIRSTCRY', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-14', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'India growth is back, the margin is not yet. Estimates cut 4-14%, target ₹230 unchanged, BUY retained',
  verdict: `Revenue in line, margin short again: adjusted EBITDA ₹${r1(a.ae)} cr was ${Math.abs(Math.round((a.ae / est.ae - 1) * 100))}% below our path as crude-linked costs in own manufacturing outran price rises. We cut EPS (${epsChg}) but raise revenue conversion; the sum of the parts is ₹${Math.round(V.blend.methods.find(m => m.key === 'sotp').value)} and the target stays ₹${n0(V.tp)}. At ₹${r1(M.price.last)} the upside is ${Math.round(V.upside)}%: BUY.`,
  takeaways: [
    `Revenue ₹${n0(a.rev)} cr (+${gr(a.rev, y.rev)}% YoY, the fastest in six quarters), ${Math.abs(r1((a.rev / est.rev - 1) * 100))}% below our path. India multichannel revenue +${gr(a.iR, y.iR)}% (best in eight quarters) beat us by ${r1((a.iR / est.iR - 1) * 100)}% even though India GMV grew only ${gr(a.iG, y.iG)}% (orders +13%, order value −3%, Dussehra three weeks later): revenue is now ${r1(pg(a, 'iR', 'iG'))}% of GMV (${r1(pg(y, 'iR', 'iG'))}% a year ago).`,
    `Margins missed. India adjusted EBITDA ${r1(pg(a, 'iE', 'iR'))}% of revenue (Q1 5.7%, a year ago 9.1%; our path ${r1(pg(est, 'iE', 'iR'))}%): diaper discounting eased and retail gross margin rose ~100 bp from Q3FY26, but own manufacturing paid for crude at $108/bbl. Group adjusted EBITDA ₹${r1(a.ae)} cr (4.9%) vs our ₹${n0(est.ae)} cr; reported net loss ₹${r1(-a.pat)} cr (−75% YoY; ₹${-a.own} cr to owners) vs our ₹${r1(est.pat)} cr profit.`,
    `International is on our path: GMV +${gr(a.xG, y.xG)}%, loss down 16% to ₹${r1(-a.xE)} cr (−3.2% of GMV, our −3.1%), gross margin +220 bp. Globalbees revenue +${gr(a.gR, y.gR)}% and adjusted EBITDA ₹${r1(a.gE)} cr (+84%) but below our ₹${r1(est.gE)} cr: a warehouse move and festive platform sales slipped into Q3.`,
    `What changed: India adjusted EBITDA margin −40 bp a year (FY27E ${imcM(F)[0]}% of revenue), revenue conversion 62.5% of GMV (60.5%), India GMV FY27E +12% (13%), Globalbees FY27E +8% (10%), ESOP ₹100 cr (₹120 cr). Adjusted EBITDA −${Math.abs(r1((nAe[0] / oAe[0] - 1) * 100))}% / −${Math.abs(r1((nAe[1] / oAe[1] - 1) * 100))}% / −${Math.abs(r1((nAe[2] / oAe[2] - 1) * 100))}% for FY27-29E. SOTP method and the 1.15x EV/sales multiple unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'Our initiation case was that growth would come back from the delivery and store fixes and that the margin would recover once diaper discounting and input costs normalised. Q2 delivered the first half: India revenue grew 18.6%, orders 13%, offline GMV 13% from existing stores (ten fewer stores than a year ago), and online revenue net of discounts more than 10%. RocketBees now carries over 60% of online shipments and has halved returns-to-origin; Qwik doubled its shipments in three months. The second half has not come: India gross margin fell to 33.9% (35.2% in Q1) because price rises in own manufacturing (diapers, wipes) lag crude-linked costs. Savings below gross margin (marketing, reverse logistics) recovered only ~70 bp of the ~310 bp gross-margin loss.',
    `We now assume India adjusted EBITDA of ~7.9% of revenue in H2 (management: Q3 "significantly better", crude easing from early November), giving ${imcM(F).join('% / ')}% for FY27-29E (was ${imcM(OF).join('% / ')}%): still below FY25's 9.5%. Revenue conversion stays at 62.5% of GMV (H1 62.4%), which adds ~2% to India revenue but at low margin: the extra is own-manufacturing sales and lower discounts. India GMV growth is 12% for FY27E (H2 +13%: festive timing, 50-60 new stores) and 13% after. Net, FY27-29E revenue rises ~1% and EPS falls ${epsPct.map(v => Math.abs(v)).join('% / ')}%.`,
    `What is not in our numbers: the planned IPO of Swara, the hygiene-products (diapers, wipes) manufacturing subsidiary, in which FirstCry will sell shares (it will stay a consolidated subsidiary). It would bring cash and a market value for manufacturing but also minority leakage. At ₹${r1(M.price.last)} (12% below our initiation price) the stock trades at ${r1(mcap / F.sales[1])}x FY28E sales; the market is pricing a slower margin recovery than ours. Even our bear case (₹${SC.bear.tp}) is above the price, so we stay BUY; but the India margin is still 220 bp below a year ago, and Q3 has to show the turn.`,
  ],
  valuation: {
    rows: [
      ['Sum of the parts (primary)', `${part('India').mult}x Sep-28E EV/sales per segment, rounded to ₹5 (unrounded ₹${r1(V.blend.methods.find(m => m.key === 'sotp').value)})`, V.tp],
      ['India multichannel', `${part('India').mult}x Sep-28E revenue ₹${n0(part('India').metric)} cr`, Math.round(part('India').perShare)],
      ['International (UAE, KSA)', `${part('International').mult}x Sep-28E revenue ₹${n0(part('International').metric)} cr`, Math.round(part('International').perShare)],
      ['Globalbees, FirstCry\'s 51.68%', `${gb.mult}x Sep-28E revenue ₹${n0(gb.metric)} cr, less minorities`, Math.round(gb.perShare + gbm.perShare)],
      ['Preschools, inter-segment, earn-outs, net cash', `Net cash end-FY27E ₹${n0(part('Net cash').metric)} cr; earn-outs ₹200 cr`, r1(rest.reduce((t, p) => t + p.perShare, 0))],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA after ESOP`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method (segment sum of the parts on Sep-28E, the street's method) and the multiple (1.15x EV / forward sales for every segment, derived at initiation from FirstCry's own trading over the last 12 months and the internet sector's move); seven weeks on, only the estimates change. Higher India revenue adds ~₹4 a share; lower Globalbees and International revenue, more inter-segment sales and less year-end cash take ~₹2 back: the sum of the parts is ₹${r1(V.blend.methods.find(m => m.key === 'sotp').value)} (₹${r1(oSotp.value)}), so the target stays ₹${n0(V.tp)}, ${Math.round(V.upside)}% above the 16-Nov-2026 close of ₹${r1(M.price.last)} (−1.1% on the day, from ₹160.40). The EBITDA-based cross-checks fall with our margin cut: EV/EBITDA ₹${Math.round(ev.value)} (₹${Math.round(oEv.value)}), DCF ₹${Math.round(dcf.value)} (₹${Math.round(oDcf.value)}). An EV/sales target rises with revenue even when margins fall; the cross-checks are the honest reminder that the margin has to recover for ₹${n0(V.tp)} to hold.`,
    scen: [['Bear', SC.bear.tp, '1.0x sales: quick commerce keeps taking essentials, India margin stays ~7%, Globalbees stalls'], ['Base', V.tp, '1.15x Sep-28E sales per segment, India margin back to ~8.8% by FY29E'], ['Bull', SC.bull.tp, '1.3x sales: India GMV ~16% a year, margin to ~9.5%, International breaks even by FY29E']],
  },
  risks: [
    'Input costs: crude-linked raw materials stay high (or the rupee weakens further) and manufacturing price rises keep lagging; the India margin recovery slips again.',
    'Competition: quick commerce and horizontals restart diaper and essentials discounting; Qwik has to scale without diluting margin.',
    'Globalbees: the promised Q3 recovery fails; brand monetisation and the Kuber Mart creditor dispute (NCLT rejected the IBC claim) add noise.',
    'International: Gulf geopolitics hold back growth; losses (−6.4% of revenue) narrow more slowly.',
    'Working capital and capital use: inventory at 105 days; the Swara listing and its ₹500 cr capex plan change how much of manufacturing FirstCry keeps.',
  ],
  estimates,
  keyFinNote: 'FY25-26 PAT and EPS are attributable to owners; FY27-29E PAT is before Globalbees minorities (deducted in the sum of the parts), so EPS growth from FY26 is not meaningful.',
  asOfNote: 'Written with information public by the end of 16-Nov-2026: the 14-Nov-2026 results, shareholders\' letter and investor presentation, the earnings call held at 16:00 IST on 16-Nov-2026 (after the close), results-day news, and the 16-Nov closing price (Screener.in daily series). No pre-results consensus was found; broker notes published after 16-Nov are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`FIRSTCRY Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} adjEBITDA ${Math.round(est.ae)} PAT ${r1(est.pat)} vs act ${a.rev}/${a.ae}/${a.pat}`);

// Honasa Consumer (Mamaearth's parent) Q2FY27 results update, dated 9-Nov-2026. Results, investor presentation and earnings
// call on Friday 6-Nov-2026 (results out during market hours: the stock was -4% at 15:21 IST; call in the evening); 8-Nov was
// the one-hour Diwali Muhurat session, so 9-Nov is the first full trading day after the results.
// Writes data/raw/HONASA/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come from
// data/models/HONASA.json; old estimates are the initiation's (history.json); the implied Q2 estimate uses the frozen 30-Sep model.
// Usage: node src/model.js HONASA && node tools/authoring/HONASA.update-Q2FY27.js && node src/model.js HONASA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HONASA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HONASA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'HONASA.json'), 'utf8')); // the 30-Sep initiation model
const DATE = '2026-11-09';
if (M.meta.asOf !== DATE) throw new Error(`HONASA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;
// Close on 9-Nov-2026 from the NSE bhavcopy (the engine's weekly Screener series stops at the 8-Nov Muhurat close, ₹470.05).
const CLOSE = 484.05, MUHURAT = 470.05, RES_DAY = 466.4, PRE = 481.75;
if (M.price.lastDate !== DATE || Math.abs(M.price.last - CLOSE) > 0.005) console.warn(`NOTE: model price ₹${M.price.last} on ${M.price.lastDate}, not the ${DATE} close ₹${CLOSE}`);
const price = CLOSE, upside = pct(V.tp, price);
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';

// Sources (all public by the 9-Nov-2026 close). The transcript was filed on 10-Nov; it is cited by the call date (6-Nov).
const SRC = {
  ppt: { t: 'Honasa Q2FY27 investor presentation (P&L and balance-sheet summary), filed with NSE/BSE 6-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=f86007ef-f5a4-496b-8283-a1a7abcab777.pdf' },
  call: { t: 'Honasa Q2FY27 earnings call, 6-Nov-2026 (transcript filed with NSE/BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=58d4ee11-9747-4c0e-964f-1e38269142c3.pdf' },
  upd: { t: 'Honasa Q2FY27 business update, as reported by Inc42 (6-Oct-2026)', url: 'https://inc42.com/buzz/honasa-shares-jump-over-8-on-strong-q2-growth-outlook/' },
  inc: { t: 'Inc42, 6-Nov-2026 (results to two decimals; share price at 15:21 IST)', url: 'https://inc42.com/buzz/mamaearth-parent-honasas-q2-profit-jumps-87-yoy-to-₹73-cr/' },
  hdfc: { t: 'HDFC Securities, Q2FY27 result review, 7-Nov-2026 (Buy, target ₹565; its Q2 estimate and Bloomberg consensus)', url: 'https://www.hdfcsec.com/hsl.docs//Honasa - Q2FY27 - HSIE-202611071753358555033.pdf' },
  nse: { t: 'NSE bhavcopies, 5/6/9-Nov-2026 (closing prices)', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261109_F_0000.csv.zip' },
  scr: { t: 'Screener.in quarterly results (consolidated)', url: 'https://www.screener.in/company/HONASA/consolidated/' },
};

// GAM's implied Q2 estimate = the initiation's FY27E (frozen model) less the reported Q1, spread over Q2-Q4 at a constant YoY
// rate on Q2-Q4FY26 revenue (₹538.1 + 602 + 657 cr, all after the Flipkart settlement netting) and at the EBITDA margin left
// for the nine months; other income, depreciation and finance cost = FY27E less Q1, over three quarters; tax 25%.
// (The initiation text said "~11.7% for the last nine months"; the arithmetic on its own FY27E gives 11.1%, used here.)
const FI = FZ.forecast.F, Q1 = { rev: 755.9, ebitda: 110.2, oi: 22.5, dep: 10.5, int: 3.0 };
const rem = { rev: FI.sales[0] - Q1.rev, ebitda: FI.ebitda[0] - Q1.ebitda };
const est = { rev: 538.1 * rem.rev / (538.1 + 602 + 657) };
est.ebitda = est.rev * rem.ebitda / rem.rev; est.oi = (FI.otherIncome[0] - Q1.oi) / 3; est.dep = (FI.dep[0] - Q1.dep) / 3; est.int = (FI.interest[0] - Q1.int) / 3;
est.pbt = est.ebitda + est.oi - est.dep - est.int; est.pat = est.pbt * 0.75; est.eps = est.pat / FI.shares; est.g = pct(est.rev, 538.1);
// Actuals (presentation; two-decimal figures from the filing as reported, and HDFC Securities' ₹ mn table). Q1 = H1 less Q2.
const act = { rev: 731.2, gm: 69.9, ap: 33.4, ebitda: 92.9, oi: 21.8, pat: 73.2, eps: 2.24, g: 35.9 };
const q1 = { rev: 755.9, gm: 69.7, ap: 31.8, ebitda: 110.2, oi: 22.5, pat: 90.4, eps: 2.77, g: 27.0 };
const q2fy26 = { rev: 538.1, gm: 70.5, ap: 33.5, ebitda: 47.6, oi: 20.1, pat: 39.2, eps: 1.21 };
const street = { rev: 688.7, gm: 70.0, ap: 31.9, ebitda: 82.1, oi: 22.0, pat: 66.0, g: pct(688.7, 538.1) }; // HDFC Securities' Q2 estimate
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Street', 'Var. vs street', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: street.rev, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue growth YoY (%)', a: act.g, e: est.g, c: street.g, y: null, q: q1.g, f: 'pct', pp: true },
    { k: 'Gross margin (%)', a: act.gm, e: 70.0, c: street.gm, y: q2fy26.gm, q: q1.gm, f: 'pct', bp: true },
    { k: 'A&P (% of revenue)', a: act.ap, e: null, c: street.ap, y: q2fy26.ap, q: q1.ap, f: 'pct', bp: true, lowerBetter: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: street.ebitda, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(street), y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: street.oi, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: street.pat, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E less the reported Q1, spread evenly over Q2-Q4: revenue +${r1(est.g)}% YoY, EBITDA margin ${r1(mg(est))}%, other income ₹${r1(est.oi)} cr, depreciation ₹${r1(est.dep)} cr, finance cost ₹${r1(est.int)} cr, tax 25%; gross margin = the FY27E assumption. Street = HDFC Securities' Q2 estimate, printed in its 7-Nov-2026 review; no pre-results poll was found. The company's own 6-Oct business update guided to NSV growth "in the low thirties" and a "low double-digit" operating margin. Q1FY27 EBITDA includes a one-off ESOP reversal of ~₹11 cr (~150 bp).`,
  src: [SRC.ppt, SRC.inc, SRC.hdfc, SRC.upd],
};

// P&L lines (₹ cr; Q2 and Q2FY26 from HDFC Securities' ₹ mn table of the filing; Q1 = H1 less Q2 on the company's basis, i.e.
// with the ESOP reversal in staff cost) and the company's brand/channel growth words (YoY; "at least" where it said "+").
const L = [['Revenue from operations', 731.2, 755.9, 538.1], ['Gross profit', 511.4, 526.8, 379.3], ['Advertising and promotion', 245.0, 241.0, 180.0],
  ['Staff cost', 73.2, 66.4, 59.8], ['Other expenses (freight, commissions, other)', 100.3, 109.3, 91.8], ['EBITDA', 92.9, 110.2, 47.6], ['PAT', 73.2, 90.4, 39.2]];
const ops = {
  verticalsHead: 'P&L lines (Q2FY27)', geosHead: 'Brands, categories, channels (YoY, company)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: L.map(([k, a, q, y]) => [`${k} ₹${n0(a)} cr`, r1(pct(a, q)), r1(pct(a, y))]),
  geos: [['Underlying volume (ex Reginald Men)', null, 31.3], ['Focus categories, 80%+ of revenue (at least)', null, 40], ['Younger brands (at least)', null, 45],
    ['Younger brands ex Reginald Men (at least)', null, 40], ['Mamaearth ("high teens"; not disclosed)', null, null], ['E-commerce (at least)', null, 20],
    ['General trade, secondary sales (at least)', null, 40], ['Modern trade, offtake (at least)', null, 40]],
  kpis: [
    ['Gross margin (%)', '69.9', '69.7', '−55 bp YoY (70.5%): MRP increases offset crude-linked packaging costs'],
    ['A&P (% of revenue)', '33.4', '31.8', 'A&P +36% YoY to ₹245 cr; as a share of revenue flat YoY (33.5%)'],
    ['Other expenses (% of revenue)', '13.8', '14.5', '17.0% a year ago: offline and quick-commerce B2B sales carry no platform commission'],
    ['Staff cost (% of revenue)', '10.0', '8.8', 'Q1 helped by a one-off ESOP reversal (~₹11 cr); 11.1% a year ago'],
    ['EBITDA margin (%)', '12.7', '14.6', '+389 bp YoY: A&P efficiency and channel mix 250-270 bp, operating leverage 110-130 bp'],
    ['Mamaearth offline value share (%)', 'Face wash 7.1, shampoo 2.7', '', '+140 bp / +52 bp YoY (NielsenIQ, All India Urban)'],
    ['FMCG outlets stocking Mamaearth', '~3.2 lakh', '', '+26% YoY (NielsenIQ, direct + indirect); secondary sales per direct outlet +30%'],
    ['The Derma Co', 'ARR ₹1,000 cr+', 'ARR ₹1,000 cr', '65,000+ outlets; offline face-cleanser share 1.2% (+101 bp YoY)'],
    ['Cash generated, H1FY27 (₹ cr)', '110', '', '5x+ H1FY26 (company: PBT less working capital, tax, lease rentals and capex, plus non-cash items)'],
    ['Inventory / trade payables (₹ cr)', '232 / 426', '165 / 378 (Mar-26)', 'Festive stocking ahead of Q3; equity ₹1,486 cr, lease liabilities ₹129 cr'],
  ],
  src: [SRC.ppt, SRC.call, SRC.hdfc],
};

const quotes = [
  ['Varun Alagh, Co-founder, Chairman & CEO', 'Honasa has grown the net sales at 36%, while doubling our EBITDA and holding a solid 12.7% EBITDA profile.'],
  ['Varun Alagh, Co-founder, Chairman & CEO', '80% of the growth delta is from current stores, and which is what gives us even more confidence that this will continue next year as well.'],
  ['Varun Alagh, Co-founder, Chairman & CEO', 'One reason is, of course, some MRP increases. ... especially on account of the crude impact that we have seen. Because of that, we have taken some price increases.'],
  ['Varun Alagh, Co-founder, Chairman & CEO', 'I have not seen any benefits of being too aggressive. Conservative probably the better place to be.'],
  ['Varun Alagh, Co-founder, Chairman & CEO', 'We are confident of being able to hold our current trajectory and be in the same range of around 12.5.'],
  ['Varun Alagh, Co-founder, Chairman & CEO', 'There are years where we might choose to double down on growth and increase only by 50, 70 basis points.'],
].map(([who, text]) => ({ who, text, src: SRC.call.t }));

// Change in estimates: old = initiation (history.json; EPS on the model share count), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh), OA = FZ.research.assumptions;
const chg = i => r1((ne[i] / oe[i] - 1) * 100), chg0 = i => Math.round((ne[i] / oe[i] - 1) * 100), f1 = v => (Math.round(v * 10) / 10).toFixed(1);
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
    ['Mamaearth growth (%)', OA.brandBuild.mamaearth.growth, A.brandBuild.mamaearth.growth],
    ['Younger brands growth (%)', OA.brandBuild.younger.growth, A.brandBuild.younger.growth],
    ['Revenue growth (%)', OA.revenueGrowth.map(r1), A.revenueGrowth.map(r1)],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = r1(upside), dn = Math.abs(Math.round(upside)), h2 = F.sales[0] - 1487.1;
const out = {
  symbol: 'HONASA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-06', price, priceDate: DATE,
  rating, tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Best quarter since listing: 36% growth, 12.7% margin. Estimates up ${chg0(2)}-${chg0(0)}%, target ₹${n0(V.tp)}; the price already pays for more: SELL`,
  verdict: `A clear beat: revenue ${r1(pct(act.rev, est.rev))}% and EBITDA ${Math.round(pct(act.ebitda, est.ebitda))}% above our path, and ${Math.round(pct(act.rev, street.rev))}% / ${Math.round(pct(act.ebitda, street.ebitda))}% above HDFC Securities' estimate. We raise FY27-29E EPS by ${chg0(2)}-${chg0(0)}% and the target ${f1((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; at ₹${CLOSE} the stock trades ${dn}% above it: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+35.9% YoY, −3.3% QoQ on seasonality), ${r1(pct(act.rev, est.rev))}% above our ₹${n0(est.rev)} cr and above the company's own "low thirties" guide of 6-Oct. Underlying volume grew 31.3% (ex Reginald Men), with some MRP increases on top. Mamaearth grew in the high teens, the younger brands 45%+ (40%+ even without Reginald Men or The Derma Co); general and modern trade grew 40%+, e-commerce 20%+.`,
    `EBITDA ₹${r1(act.ebitda)} cr (+95% YoY), margin ${r1(mg(act))}% (+389 bp) vs our ${r1(mg(est))}% and HDFC Securities' ${r1(mg(street))}%. The gain came from channel mix and scale, not from spending less on brands: other expenses fell to 13.8% of revenue (17.0%) and staff to 10.0% (11.1%), while A&P stayed at 33.4% and gross margin slipped 55 bp to 69.9%. PAT ₹${r1(act.pat)} cr (+87%), ${Math.round(pct(act.pat, est.pat))}% above our path; H1 cash generation ₹110 cr, 5x+ a year ago.`,
    'Guidance: the CEO expects H2 margin "around 12.5" and does not raise the FY27 guide of +150-200 bp (H1: +550 bp: "Conservative probably the better place to be"), but calls the current level "a foundation"; the ~15% margin goal for FY31 is unchanged, with some years of only +50-70 bp as new brands and categories are funded.',
    `What changed: FY27E revenue +${r1(pct(F.sales[0], old.sales[0]))}% (H2 growth ~${Math.round(pct(h2, 1259))}%, slowing as Reginald Men laps), EBITDA margin ${f1(F.ebitda[0] / F.sales[0] * 100)}% (was ${f1(old.ebitda[0] / old.sales[0] * 100)}%) and +40-60 bp in FY28-29E. EPS +${f1(chg(0))}% / +${f1(chg(1))}% / +${f1(chg(2))}%. The 26x Sep-28E P/E is unchanged, so the target moves only to ₹${n0(V.tp)}.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was that Honasa had proved it can make money at scale again, that the margin depends on how cheaply it buys attention, and that the share price already paid for the recovery. Q2 supports the first part more strongly than we modelled: growth accelerated to 36% on 31% volume, Mamaearth and the younger brands both ran ahead of our path, and focus categories (80%+ of revenue) grew 40%+. The margin story is also sounder than we feared: it came from the channel mix (offline and quick-commerce B2B carry no platform commission) and operating leverage, while A&P held at a third of revenue.',
    `Estimates: FY27E revenue ₹${n0(F.sales[0])} cr (+${r1(F.salesGrowth[0])}%; was ₹${n0(old.sales[0])} cr) still assumes H2 slows to ~${Math.round(pct(h2, 1259))}% growth: Reginald Men is in the base from Q4 and the H2FY26 base is higher. FY27E EBITDA margin ${r1(F.ebitda[0] / F.sales[0] * 100)}% means ~${r1((F.ebitda[0] - 203) / h2 * 100)}% in H2, in line with the CEO's "around 12.5". For FY28-29E we keep brand growth rates (Mamaearth +10%, younger brands +23% / +20%) and lift margins to ${f1(A.ebitdaMargin[1])}% / ${f1(A.ebitdaMargin[2])}% (was ${f1(OA.ebitdaMargin[1])}% / ${f1(OA.ebitdaMargin[2])}%), only ~50 bp a year, because management itself plans years of reinvestment. Our FY28E EPS of ₹${ne[1].toFixed(1)} is now above HDFC Securities' ₹11.2 and the Bloomberg consensus of ₹10.7 (7-Nov).`,
    `Why still SELL: at ₹${CLOSE} the stock trades at ~${Math.round(CLOSE / ne[1])}x FY28E and ~${Math.round(CLOSE / ne[2])}x FY29E EPS. Our 26x is Honasa's own median forward P/E since April 2024, cut by the FMCG sector's de-rating over the same window. We have been wrong on the price so far: the stock is ${Math.round(pct(CLOSE, prev.price))}% above our 30-Sep initiation price, and it jumped 8% on the 6-Oct business update. The disagreement with the market is about the multiple, not the earnings: HDFC Securities pays ~46x (5x Sep-27E EV/sales) for the same numbers.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, plus net treasury`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (26x P/E on Sep-28E EPS: Honasa's 36.5x median one-year-forward P/E since 1-Apr-2024 times the FMCG set's 29% de-rating over the same window, set at initiation) and roll nothing forward: six weeks on, only the earnings change. A beat is evidence for our estimates, not for a higher multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${dn}% below the 9-Nov-2026 close of ₹${CLOSE}. The stock fell 3.2% on results day (₹${PRE.toFixed(2)} to ₹${RES_DAY.toFixed(2)}, results out during trading), closed at ₹${MUHURAT.toFixed(2)} in the 8-Nov Muhurat session and rose 3.0% on 9-Nov. HDFC Securities (7-Nov): Buy, target ₹565 (from ₹550).`,
    scen: [['Bear', SC.bear.tp, '23.5x: Mamaearth slips back to mid-single-digit growth; A&P has to rise again'], ['Base', V.tp, '26x Sep-28E'], ['Bull', SC.bull.tp, '43x: growth holds above 25%, the 15% margin arrives two years early']],
  },
  risks: [
    'Upside risk to our SELL: the street pays 45-50x forward EPS; if 30%+ volume growth carries into FY28 the multiple may not move toward our 26x.',
    'Competition in actives, sunscreen and face wash (HUL\'s Minimalist, L\'Oréal, new D2C brands): A&P, already a third of revenue, may have to rise.',
    'Input costs: crude-linked packaging and chemicals; gross margin fell 55 bp YoY even after MRP increases.',
    'Channel terms: platform settlement and commission changes (the FY26 Flipkart netting) and dependence on quick commerce.',
    'Share supply: early investors sold through block deals (Sep-2026); HDFC Securities calls PE stake dilution an overhang.',
  ],
  estimates,
  keyFinNote: `EPS on the model's ${sh.toFixed(2)} cr shares (Screener market cap ÷ price); after the 6-Nov-2026 ESOP allotment the company had 32.63 cr shares, 0.3% more. FY26 DPS reads 0 from Screener's payout data; Honasa declared its first dividend, ₹3 a share, for FY26.`,
  asOfNote: 'Written with information public by the close on 9-Nov-2026: the 6-Nov-2026 results, investor presentation and earnings call, the 6-Oct-2026 business update, results-day news, HDFC Securities\' 7-Nov-2026 review, and the 9-Nov closing price (NSE bhavcopy).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`HONASA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${r1(est.ebitda)} PAT ${r1(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${chg(0)}/${chg(1)}/${chg(2)}%`);

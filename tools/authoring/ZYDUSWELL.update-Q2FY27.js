// Zydus Wellness Q2FY27 results update (dated 4-Nov-2026, the trading day after the 3-Nov-2026 results and call).
// FY = April-March (Screener's yearly columns end in March; the presentation calls the quarter "Q2 FY2026-27"). Shares
// 31,81,60,720 of ₹2 (Q2 presentation), unchanged since the 1:5 sub-division (record date 18-Sep-2025); no bonus since.
// Writes data/raw/ZYDUSWELL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/ZYDUSWELL.json; old estimates are the initiation's (history.json). Usage:
// node src/model.js ZYDUSWELL && node tools/authoring/ZYDUSWELL.update-Q2FY27.js && node src/model.js ZYDUSWELL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ZYDUSWELL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ZYDUSWELL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`ZYDUSWELL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
// The 4-Nov-2026 NSE close (Screener.in daily series; BSE bhavcopy ₹488.65). data/market/closes/2026-11-04.json has no
// ZYDUSWELL entry, so the engine prices the stock at the 30-Oct weekly point until Team A adds the close.
const PRICE = 488.8, UP = (V.tp / PRICE - 1) * 100;
if (Math.abs(M.price.last - PRICE) > 0.01) console.warn(`NOTE: engine price ${M.price.last} (${M.price.lastDate}) is not the 4-Nov close ${PRICE}; add CLOSE ZYDUSWELL ${DATE} ${PRICE} before publishing`);

// Sources (all public by the 4-Nov-2026 close). The call was held at 4 pm on 3-Nov-2026 and its audio posted that day; the
// transcript (the record quoted here) was filed on 7-Nov. No pre-results consensus or broker preview was found (searches of
// news, Multibagg's 3-Nov "results awaited" note, broker sites).
const SRC = {
  ppt: { t: 'Zydus Wellness Q2 FY2026-27 earnings presentation, filed with BSE/NSE 3-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=ec354c62-13b0-40b5-a59e-24cfcc8c003a.pdf' },
  call: { t: 'Zydus Wellness Q2FY27 earnings call, 3-Nov-2026 16:00 IST (audio on zyduswellness.com that day; transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=b612932e-6fcd-4936-a754-8dff7e4f8ad5.pdf' },
  scr: { t: 'Screener.in consolidated quarterly results (other income, finance cost, D&A, tax, EPS) and daily price series (close ₹488.80 on 4-Nov-2026)', url: 'https://www.screener.in/company/ZYDUSWELL/consolidated/' },
  ipp: { t: 'Indian Pharma Post, "Zydus Wellness consolidated net sales up by 74.6% in Q2 FY27", 3-Nov-2026 (updated 17:07 IST)', url: 'https://www.indianpharmapost.com/news/lite/zydus-wellness-consolidated-net-sales-up-by-746-in-q2-fy27-22313' },
  fssai: { t: 'Upstox, FSSAI notices to Zydus Wellness and Nestle India over product claims, 22-Oct-2026 09:43 IST; company clarification to the exchanges as reported by Investywise, 23-Oct-2026', url: 'https://upstox.com/news/business-news/latest-updates/fssai-issues-notices-to-zydus-wellness-nestle-over-claims-on-complan-infant-formula-products/article-202199/' },
};

// GAM's Q2 estimate = the path stated at initiation (assumptions businessLines._why): core business +13% YoY in Q2 (Q2FY26
// core ₹490.5 cr = revenue ₹650.5 cr less ~₹160 cr of Comfort Click in its first 33 days, at the H1FY26 pro forma run-rate
// of ₹4.8 cr a day); Comfort Click a quarter of FY27E ₹2,306 cr; EBITDA margin 2.5% for the core in its weakest quarter
// (Q2FY25 4.0%, Q2FY26 ~0% after the GST change) and 14.7% for Comfort Click; a quarter of FY27E other income (₹10 cr),
// finance cost (₹103 cr) and D&A (₹232 cr); tax 26.5%. Adjusted PAT adds back ₹49 cr of brand amortisation (not taxed).
const est = { core: 490.5 * 1.13, cc: 2306 / 4, intl: 22.0, dom: 13.0 };
est.rev = est.core + est.cc; est.ebitda = est.core * 0.025 + est.cc * 0.147; est.dep = 232 / 4; est.fin = 103 / 4;
est.pbt = est.ebitda + 10 / 4 - est.fin - est.dep; est.pat = est.pbt * (1 - 0.265); est.adj = est.pat + 49; est.eps = est.pat / sh;
// Actual (presentation slide 40; Screener for other income, finance cost, D&A). GAM split of revenue: Comfort Click grew at
// the international like-for-like rate on its pro forma base (H1FY26 ₹864 cr: Q1 +24.8%, Q2 +12.4%); the core is the rest.
const act = { rev: 1126.6, ns: 1122.7, gm: 61.1, ebitda: 85.5, dep: 57.1, fin: 27.2, pbt: 7.6, pat: 5.1, adj: 54.5, eps: 0.16, core: 641.3, cc: 485.3, intl: 12.4, dom: 29.2 };
const q1 = { rev: 1437, ns: 1429.9, gm: 65.5, ebitda: 241.7, dep: 57.1, fin: 26.3, pbt: 162.1, pat: 118.9, adj: 167.9, eps: 3.74, core: 898.1, cc: 538.9, intl: 24.8, dom: 4.6 };
const q2fy26 = { rev: 650.5, ns: 642.9, gm: 52.4, ebitda: 23.0, dep: 25.1, fin: 15.7, pbt: -50.6, pat: -52.8, adj: 0.1, eps: -1.66, core: 490.5, cc: null };
const mg = o => o.ebitda / o.rev * 100;
const row = (k, key, f, extra = {}) => ({ k, a: act[key], e: est[key] ?? null, c: null, y: q2fy26[key] ?? null, q: q1[key], f, ...extra });
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    row('Revenue from operations (₹ cr)', 'rev', 'n0'),
    row('  Core business (GAM split)', 'core', 'n0'),
    row('  Comfort Click (GAM split)', 'cc', 'n0'),
    row('Domestic growth YoY (%)', 'dom', 'pct', { pp: true, y: null, note: 'GAM est. = our core path' }),
    row('International like-for-like growth (%)', 'intl', 'pct', { pp: true, y: null, note: 'GAM est. = Comfort Click path' }),
    row('Gross margin (% of net sales)', 'gm', 'pct', { bp: true }),
    row('EBITDA (₹ cr)', 'ebitda', 'n1'),
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    row('D&A incl. brand amortisation (₹ cr)', 'dep', 'n1', { lowerBetter: true }),
    row('Finance cost (₹ cr)', 'fin', 'n1'),
    row('PBT (₹ cr)', 'pbt', 'n1'),
    row('PAT (₹ cr)', 'pat', 'n1'),
    row('Adjusted PAT, company (₹ cr)', 'adj', 'n1'),
    row('EPS (₹)', 'eps', 'n2'),
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: core business +13% YoY (Q2FY26 core ₹490 cr after ~₹160 cr of Comfort Click in its first 33 days), Comfort Click a quarter of FY27E ₹2,306 cr; EBITDA margin 2.5% for the core in its weakest quarter and 14.7% for Comfort Click; a quarter of FY27E other income, finance cost and D&A; tax 26.5%. The company does not split revenue or EBITDA between the core and Comfort Click: the split is GAM\'s, with Comfort Click growing at the disclosed international like-for-like rate. Q2FY26 PBT and PAT include −₹34.2 cr of exceptional items (deal costs). Adjusted PAT = the company\'s, before brand amortisation and exceptional items. No pre-results consensus found.',
  src: [SRC.ppt, SRC.scr],
};

const ops = {
  verticalsHead: 'Revenue growth by portfolio', geosHead: 'P&L growth (company)', cols: ['Q2FY27 YoY (%)', 'H1FY27 YoY (%)'],
  verticals: [['Domestic (total)', 29.2, 13.3], ['  Seasonal brands (Glucon-D, Nycil)', 123.5, -8.7], ['  Skin and hair care', 37.5, 35.8], ['  Food and nutrition', 25.1, 20.7], ['International, like-for-like (incl. Comfort Click)', 12.4, 18.6]],
  geos: [['Net sales', 74.6, 70.1], ['Revenue from operations', 73.2, 69.6], ['Gross contribution', 100.3, 99.8], ['EBITDA', 271.7, 83.2]],
  kpis: [
    ['Gross margin (% of net sales)', '61.1', '65.5', '+870 bp YoY; Q1 and Q4 carry the higher-margin summer brands; H1 63.5% (+980 bp)'],
    ['EBITDA margin (%)', '7.6', '16.8', 'Q2FY26 3.5%; H1 12.8% (H1FY26 11.8%)'],
    ['Amortisation of acquired brands (₹ cr)', '49.4', '49.0', 'Comfort Click and RiteBite brands; Q2FY26 ₹18.7 cr'],
    ['Tax rate (%)', '32.9', '26.7', 'UK thin-capitalisation disallowance on a small profit; H1 26.9%'],
    ['Adjusted PAT (₹ cr)', '54.5', '167.9', 'Before brand amortisation and exceptional items; adjusted EPS ₹1.71 (Q2FY26 ₹0.1 cr)'],
    ['Organised channels (% of domestic, H1)', '38', '38', 'Modern trade 15%, e-commerce 23% (H1FY26 32%)'],
    ['Sugar Free share, MAT Sep-26 (%)', '96.0', '96.1', 'Glucon-D 60.0 (59.1), Nycil 32.8, Complan 3.9, Everyuth facial cleansing 8.4 (+53 bp YoY), scrubs 50.2, peel-off 75.6 (Nielsen/IQVIA, offline)'],
    ['Milk cost YoY (%)', '+17.8', '+6.8', 'Edible oils −8.3, dextrose +9.6, sucralose −13.8, stevia −16.4; blended price increase "less than 2%"'],
    ['Shares (cr)', '31.816', '31.816', 'No split or bonus since the 1:5 sub-division (record date 18-Sep-2025)'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Tarun Arora, CEO', 'This quarter has been slightly lower than our expectation, but some of the markets have also given us hope that we could build further on this.', 'call'],
  ['Tarun Arora, CEO', 'One was July to June Prime Day shift. One was a website shift in 1 of the countries and a general slowdown on marketplaces in a couple of places.', 'call'],
  ['Tarun Arora, CEO', 'There has been a higher intensity than we did imagine, but that\'s okay. That\'s expected.', 'call'],
  ['Tarun Arora, CEO', 'We believe that we\'ll continue to be on a double-digit growth that we\'ve talked about.', 'call'],
  ['Tarun Arora, CEO', 'This year is first year where our summer brands have had a struggle in the first quarter, but half year 1 has delivered a double-digit growth in, for domestic business at 13%-plus.', 'call'],
  ['Tarun Arora, CEO', 'We will look at gross margin enhancement and other operating leverage to improve our EBITDA margin rather than to cut the investments on marketing.', 'call'],
  ['Tarun Arora, CEO', 'We have a pricing power across our brand portfolio, and we\'ll pass on these. Sometimes there could be a lag because we don\'t lead with the price increases.', 'call'],
  ['Tarun Arora, CEO (asked whether Comfort Click\'s margin fell)', 'All I can tell you is that I think margins, Comfort Click is holding rather well.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OA = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8')).assumptions;
const NA = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const lfl = A => { let v = A.businessLines.base.comfortClick; return A.businessLines.growth.comfortClick.map((g, i) => { const p = i ? v : 1890; v *= 1 + g / 100; return r1((v / p - 1) * 100); }); };
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [ // old = initiation inputs (versions/2026-09-30-initiation.json), new = assumptions.json
    ['Core business revenue growth (%)', OA.businessLines.growth.core, NA.businessLines.growth.core],
    ['Comfort Click growth, like-for-like (%)', lfl(OA), lfl(NA)],
    ['Core business EBITDA margin (%)', OA.businessLines.marginPct.core, NA.businessLines.marginPct.core],
    ['Comfort Click EBITDA margin (%)', OA.businessLines.marginPct.comfortClick, NA.businessLines.marginPct.comfortClick],
    ['Finance cost (₹ cr)', OA.interest, NA.interest],
    ['Tax rate (%)', OA.taxRate, NA.taxRate],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const sg = v => `${v >= 0 ? "+" : "−"}${Math.abs(v).toFixed(1)}%`, vs = (a, b) => r1((a / b - 1) * 100), chg = i => vs(ne[i], oe[i]), amort = 49.4 * 4 / sh, adjVal = (pe.metric + amort) * 21.5;
const rating = UP >= 15 ? 'BUY' : UP >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'ZYDUSWELL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-03', price: PRICE, priceDate: DATE,
  rating, tp: V.tp, upside: r1(UP), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'The core business carries the quarter; Comfort Click slows to 12%. EBITDA 13% below our path, EPS cut ~6-7%; SELL',
  verdict: `Revenue in line with our path, EBITDA ${Math.abs(vs(act.ebitda, est.ebitda))}% below it, PAT ₹${act.pat} cr. We cut FY27-29E EPS by ${Math.abs(chg(0))}-${Math.abs(chg(2))}% and the target by ${Math.abs(vs(V.tp, prev.tp))}% to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${PRICE.toFixed(2)} our target is ${Math.abs(Math.round(UP))}% below the price: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+73% YoY; net sales +74.6%) was ${Math.abs(vs(act.rev, est.rev))}% below our ₹${n0(est.rev)} cr, but the mix was the reverse of ours. Domestic grew 29.2% (our core path +13%) off a base hit by the GST change: skin and hair care +37.5%, food and nutrition +25.1%, summer brands +123.5% from a tiny base. Comfort Click grew 12.4% like-for-like (Q1 +24.8%): ~₹${n0(act.cc)} cr on our split against our ₹${n0(est.cc)} cr.`,
    `EBITDA ₹${act.ebitda} cr, a 7.6% margin (our ₹${n0(est.ebitda)} cr, ${r1(mg(est))}%). On our split the core earned ~₹15 cr (2.4%), in line with us; the shortfall is Comfort Click's revenue. Below EBITDA, ₹49 cr of brand amortisation, ₹27 cr of interest on the euro loan and a 33% tax rate left PAT at ₹5.1 cr (our ₹${r1(est.pat)} cr) and EPS ₹0.16; the company's adjusted profit before brand amortisation was ₹54.5 cr.`,
    'H1 domestic growth was 13.3% even though the summer brands fell 8.7%: the other brands now carry the business. The core margin did not move, though: ~11.6% in H1, as in H1FY26, because gross-margin gains went back into advertising and milk (+17.8% YoY) was met with price increases of "less than 2%".',
    `What changed: Comfort Click. Management cites a Prime Day shift, a website change and a slower Amazon in one or two markets, admits competition is fiercer than it expected, and still promises double-digit growth in H2. We cut Comfort Click to +15% like-for-like for FY27E (was +22%) and +13% / +12% after, raise core FY27E growth to 12.4% (was 9.5%) and trim core margins by 30-40 bp. EBITDA ${sg(vs(F.ebitda[0], old.ebitda[0]))} / ${sg(vs(F.ebitda[1], old.ebitda[1]))} / ${sg(vs(F.ebitda[2], old.ebitda[2]))} for FY27-29E; the 27.5x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'Our SELL rested on two hopes built into the price: that the base business climbs to the 16-18% margin management has aimed for (and missed) since FY23, and that Comfort Click compounds at ~20%. The quarter helps the first only on growth and hurts the second. Domestic growth was better than we expected for the second quarter running outside the summer brands, but the extra revenue did not lift the margin. Comfort Click\'s like-for-like growth halved in one quarter, from 24.8% to 12.4%.',
    'Comfort Click is now ~40% of our FY28E revenue and EBITDA, and the company does not report its margin. On the call an analyst argued that the domestic numbers imply a low single-digit Comfort Click margin in Q2; management replied that margins were "holding rather well". We assume 14.5% (was 14.7%), the bottom of the 14-15% steady state. If the analyst is right, the core is stronger than we model and Comfort Click much weaker, which would be worse for the stock: Comfort Click is the part bought for ~₹2,880 cr of borrowed money.',
    `Core business: H1 revenue ~₹1,539 cr (+13.9% on our split). We keep the H2 path (Q3 +13%, Q4 +10%), so FY27E is +12.4%, and keep +11% / +10% after. Margins: 13.1% / 14.6% / 15.4% for FY27-29E (was 13.5% / 14.9% / 15.7%); H2 needs a normal summer in Q4 (20.5%, as in Q4FY25). Below EBITDA: finance cost ₹${NA.interest[0]} cr for FY27E (H1 ₹53.5 cr), tax 27% (thin-cap disallowance), brand amortisation ~₹197 cr a year (₹${r1(amort)} a share). Net debt fell to ~₹2,900 cr at September (borrowings ₹3,167 cr less ₹264 cr of cash and investments; ₹3,071 cr at March) on the summer quarter's cash; our Mar-27 figure (₹${n0(-F.treasury[0])} cr incl. leases and deferred consideration) is on the cautious side.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(1)} (reported, after brand amortisation)`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-27E EBITDA ₹${n0(ev.metric)} cr, less net debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and multiple: 27.5x Sep-28E reported EPS (the stock's 38.6x median forward P/E since Apr-2021 times the FMCG sector factor, derived at initiation); five weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(UP))}% below the 4-Nov-2026 close of ₹${PRICE.toFixed(2)}. The stock rose 2.1% on results day (₹493.35 on 3-Nov from ₹483.30) and slipped 0.9% on 4-Nov; it is down ${Math.abs(vs(PRICE, prev.price))}% since our initiation, after a ~10% fall between 19 and 23 Oct, the week FSSAI's notice on Complan's claims became public. On the company's adjusted EPS (before ~₹${r1(amort)} a share of brand amortisation) at the initiation's 21.5x sensitivity multiple the value is ~₹${Math.round(adjVal / 10) * 10}, still below the price.`,
    scen: [['Bear', SC.bear.tp, '23.5x: Comfort Click slows to single digits and its margin slips, another wet summer'], ['Base', V.tp, '27.5x Sep-28E EPS'], ['Bull', SC.bull.tp, '32x: Comfort Click back to ~20%, core margin to 16-17%']],
  },
  risks: [
    'Upside risk: Comfort Click re-accelerates (H1 was +18.6% like-for-like) as the Prime Day shift and the website change wash out, and US and Gulf launches work.',
    'Upside risk: the non-summer domestic brands keep growing 25-35% and operating leverage finally lifts the core margin towards 16-18%; a normal summer in FY28 restores Glucon-D and Nycil.',
    'Comfort Click: Amazon fees, ranking or slowdowns, and more competition; the business has no reported margin, so a fall may show only in the total.',
    'Input costs: milk +17.8% YoY with price increases below 2%; more "calibrated" increases are planned for H2.',
    'Regulation: FSSAI\'s show-cause notice on Complan\'s growth and immunity claims (received 24-Sep, answered 4-Oct; public 21-22 Oct). The company says it has no material impact; an adverse ruling could force label and advertising changes.',
    'The euro loan (~₹3,000 cr) is unhedged against the rupee and floats on EURIBOR: each 1 point costs ~₹28 cr a year (~₹0.65 of EPS).',
  ],
  estimates,
  keyFinNote: `EPS is reported EPS, after ~₹197 cr a year of amortisation of acquired brands (~₹${r1(amort)} a share, not tax-deductible); the company's adjusted EPS adds it back.`,
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the 3-Nov-2026 results, investor presentation and earnings call (held at 4 pm; transcript filed on 7-Nov), results-day news, October reports of the FSSAI notice, and the 4-Nov closing price (Screener.in daily series). No pre-results consensus was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ZYDUSWELL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${r1(est.ebitda)} PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${act.ebitda}/${act.pat}/${act.eps}; EPS chg ${chg(0)}/${chg(1)}/${chg(2)}%`);

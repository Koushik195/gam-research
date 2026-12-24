// Gland Pharma Q2FY27 results update (dated 9-Nov-2026, the first regular trading session after the 6-Nov-2026
// results and call; 8-Nov was the one-hour Diwali Muhurat session). Writes data/raw/GLAND/research/updates/Q2FY27.json,
// read by public/update.html. New estimates/target/scenarios come from data/models/GLAND.json; old estimates are the
// initiation's (history.json). Usage: node src/model.js GLAND && node tools/authoring/GLAND.update-Q2FY27.js && node src/model.js GLAND
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GLAND', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GLAND.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-09';
if (M.meta.asOf !== DATE) throw new Error(`GLAND model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 9-Nov-2026 close). The call was held on 6-Nov-2026 18:30 IST; the transcript was filed
// with BSE on 12-Nov-2026, so it is cited by the call date.
const SRC = {
  ppt: { t: 'Gland Pharma Q2FY27 investor presentation, filed with BSE/NSE 6-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=1694a96b-f187-4841-ba80-d69d33749961.pdf' },
  call: { t: 'Gland Pharma Q2FY27 earnings call, 6-Nov-2026 18:30 IST (transcript filed with BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=28f8c806-2cb0-441f-8dd9-8b0fdf269a6e.pdf' },
  axis: { t: 'Axis Securities (Axis Direct) Q2FY27 result note, via InvestmentGuruIndia, 9-Nov-2026', url: 'https://investmentguruindia.com/newsdetail/buy-gland-pharma-ltd-for-target-rs-3-890-by-axis-direct912665' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily price series (9-Nov-2026 close ₹3,302.4)', url: 'https://www.screener.in/company/GLAND/consolidated/' },
};

// GAM's Q2 estimate = the path stated in the initiation (assumptions businessLines._why): base business growth fading
// from Q1's +24% towards +18% for FY27 (Q2 +20% on Q2FY26 base ₹1,076.7 cr); Cenexi EUR~198 mn for FY27 with Q2
// the summer-shutdown quarter (22% of the year, as in FY26: EUR43.5 mn) at ~₹107/EUR; base EBITDA margin 36%,
// Cenexi EBITDA -EUR3 mn (Q2FY26: -EUR6 mn); other income ₹60 cr (Q1 ₹61 cr), interest ₹5 cr, D&A ₹113 cr, tax 27%.
const est = { base: 1076.7 * 1.20, cenEur: 43.5 };
est.cen = est.cenEur * 10.7; est.rev = est.base + est.cen;
est.ebitda = est.base * 0.36 - 3 * 10.7; est.pat = (est.ebitda + 60 - 5 - 113) * 0.73; est.eps = est.pat / sh;
// Actuals: Screener basis (our forecasts are on it; company-reported EBITDA ₹480.4 cr, adjusted ₹503.0 cr).
// Base/Cenexi split is GAM-derived: Cenexi EUR41 mn at ~₹107/EUR.
const act = { rev: 1834, ebitda: 484, pat: 291, eps: 17.62, cenEur: 41, cen: 41 * 10.7 }; act.base = act.rev - act.cen;
const q1 = { rev: 1800, ebitda: 489, pat: 317, eps: 19.21, cenEur: 48, base: 1290.7 };
const y = { rev: 1487, ebitda: 314, pat: 184, eps: 11.15, cenEur: 40, base: 1076.7 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: y.rev, q: q1.rev, f: 'n0' },
    { k: 'Base business revenue (₹ cr)', a: act.base, e: est.base, c: null, y: y.base, q: q1.base, f: 'n0', note: 'GAM-derived: consolidated less Cenexi at ~₹107/EUR' },
    { k: 'Cenexi revenue (EUR m)', a: act.cenEur, e: est.cenEur, c: null, y: y.cenEur, q: q1.cenEur, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: y.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(y), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarter implied by the initiation (base business +20% YoY, base EBITDA margin 36%; Cenexi EUR43.5 mn, EBITDA -EUR3 mn, ₹107/EUR; tax 27%). EBITDA on Screener\'s basis (company: ₹480 cr reported, ₹503 cr / 27.4% before ESOP cost of ₹23 cr). Tax 33% (Cenexi losses get no tax credit). No published pre-results consensus found; Axis Securities said revenue, EBITDA and PAT missed its estimates.',
  src: [SRC.ppt, SRC.scr, SRC.axis],
};

// Ops: [name, QoQ %, YoY %] (the page's column labels read "QoQ CC / YoY CC"; these are reported-rupee growth rates).
const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [
    ['CDMO (₹823 cr, 45%; incl. all of Cenexi)', g(8227, 8915), g(8227, 6289)],
    ['Critical injectables (₹1,011 cr, 55%)', g(10109, 9088), g(10109, 8580)],
    ['Base business (GAM-derived, ₹1,395 cr)', g(act.base, q1.base), g(act.base, y.base)],
    ['Cenexi (EUR41 mn)', g(41, 48), g(41, 40)],
  ],
  geos: [
    ['United States (₹1,180 cr, 64%)', g(11795, 9810), g(11795, 8279)],
    ['Europe (₹371 cr, 20%)', g(3710, 3954), g(3710, 2847)],
    ['Canada, Australia, NZ (₹40 cr)', g(400, 534), g(400, 488)],
    ['Rest of World (₹204 cr, 11%)', g(2044, 3039), g(2044, 2590)],
    ['India (₹39 cr, 2%)', g(387, 666), g(387, 665)],
  ],
  kpis: [
    ['Gross margin (%)', '63.5', '65.3', 'Lower Cenexi revenue (one-month summer shutdown); Cenexi has a higher gross margin'],
    ['R&D (₹ cr; % of revenue)', '108 (5.9%)', '77 (4.3%)', 'Complex injectables: suspensions, peptides, hormones, ophthalmics'],
    ['Cenexi EBITDA (EUR mn)', '-6', '2', 'Planned summer shutdowns; management expects profit from Q3'],
    ['Effective tax rate (%)', '33', '27', 'Cenexi losses get no tax credit'],
    ['US ANDAs filed / approved', '11 / 10', '-', 'Cumulative 399 filed, 350 approved; 4 US launches incl. Sugammadex'],
    ['RTU bags filed / approved', '24 / 18', '-', 'Additional bag line awaiting USFDA inspection; ~US$640 mn US market'],
    ['Net cash (₹ cr)', '3,222', '-', 'Cash ₹3,441 cr at 30-Sep-2026'],
    ['Cash conversion cycle (days)', '158', '164 (FY26)', 'H1 operating cash flow ₹603 cr'],
    ['USFDA inspections', 'VSEZ: 0 obs.', '-', 'Dundigal (Oct-2026): four procedural Form 483 observations'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Management (Q&A)', 'Our guidance for the full year growth remains same as 15% on constant currency basis. We have to see how the currency rate will impact that.', 'call'],
  ['Srinivas Sadu, Executive Chairman', 'As we speak, we are actually struggling for a couple of, whether it is ophthalmic, whether it is bags, even now liquid vials, we are struggling for capacities.', 'call'],
  ['Srinivas Sadu, Executive Chairman', 'Okay, base business, US business. Almost 42% growth just for the US.', 'call'],
  ['Management (Q&A)', 'Cenexi ... the focus is on making it more efficient and make profitable rather than the top line. There will be minimum growth from revenue perspective.', 'call'],
  ['Ravi Mitra, CFO', 'This quarter, lower number is already planned and considered in the estimate. We will, of course, go by the earlier estimate, which is on track. (On the near-EUR200 mn, high single-digit margin Cenexi guidance.)', 'call'],
  ['Ravi Mitra, CFO', 'Since losses at Cenexi is not eligible for current or deferred tax benefits, the higher tax rate was largely attributable to increase in losses incurred at Cenexi.', 'call'],
  ['Srinivas Sadu, Executive Chairman', 'The total capex outlay is expected to be approximately INR 10,000 million, with commercial operations anticipated to commence from FY2030 onwards. (Pashamylaram brownfield, three isolator vial lines.)', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const BL = A.businessLines;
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
    ['Base business growth (%)', [18, 15, 16], BL.growth.base],
    ['Cenexi growth, ₹ (%)', [13, 10, 9], BL.growth.cenexi],
    ['Base EBITDA margin (%)', [36, 36.5, 37], BL.ebitdaMargin.base],
    ['Cenexi EBITDA margin (%)', [5, 8, 10], BL.ebitdaMargin.cenexi],
    ['Tax rate (%)', [27, 26, 25.5], A.taxRate],
  ],
};
const epsChg = ne.map((v, i) => (v / oe[i] - 1) * 100);

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'GLAND', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-06', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'The US engine is firing; Cenexi is not. Estimates up 1-5%, but the stock has run past our target: downgrade to SELL',
  verdict: `A beat on our path: revenue +${r1(g(act.rev, est.rev))}%, EBITDA +${r1(g(act.ebitda, est.ebitda))}%, PAT +${r1(g(act.pat, est.pat))}%, all from the base business. We raise FY27-29E EPS by ${r1(Math.min(...epsChg))}-${r1(Math.max(...epsChg))}% and the target by ${r1((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)} (27.5x Sep-28E, unchanged). After a 14% rise since our initiation, ₹${n0(M.price.last)} is ${r1(-V.upside)}% above target: SELL (was HOLD).`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+23% YoY, +2% QoQ), ${r1(g(act.rev, est.rev))}% above our path. The US grew 42% YoY to ₹1,180 cr (Dalbavancin, multivitamin infusion, Sugammadex launched in Q2); CDMO +31%, critical injectables +18%. RoW fell 21% (Saudi NUPCO tender results delayed) and India 42%.`,
    `EBITDA ₹${n0(act.ebitda)} cr (${r1(mg(act))}% margin, +5.0 pp YoY) beat our ₹${n0(est.ebitda)} cr: we estimate the base business earned ~39% even with R&D at 6% of revenue. Cenexi lost EUR6 mn in its shutdown quarter and pushed the tax rate to 33%; PAT ₹${act.pat} cr (+58% YoY) was still ${r1(g(act.pat, est.pat))}% above our path.`,
    'Guidance unchanged: at least 15% constant-currency growth for FY27; Cenexi near EUR200 mn at a high single-digit margin, which needs ~EUR111 mn and an 18-20% margin in H2. We do not believe the Cenexi part and model EUR~189 mn at a 1% margin.',
    `What changed: base business growth (FY27E 18% to 22%) and margin (36% to 37.5%) up, Cenexi down, tax up, and ₹250 cr a year more capex for a new ₹1,000 cr brownfield. EPS rises ${r1(Math.min(...epsChg))}-${r1(Math.max(...epsChg))}%; the stock (+14% since 30-Sep) has moved more.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the initiation thesis on the base business and contradicts it nowhere: the US is growing at 40%+ on recent launches and CDMO supply, the base margin is at or above the top of management\'s 33-35% range, and capacity, not demand, is now the constraint (bags, ophthalmics and liquid vials are full; a shutdown was skipped). Two USFDA inspections closed cleanly (VSEZ nil, Dundigal four procedural observations).',
    'Cenexi is the weak spot again. H1 revenue was EUR89 mn, flat YoY, with an EBITDA loss of EUR4 mn; management keeps its FY27 guidance but says top-line growth will be "minimum" and the focus is cost (headcount reduction, faster lines) under a new Cenexi president. We cut Cenexi to +8% in rupees and a 1% margin for FY27E (from +13% and 5%) and to 6% / 9% margins in FY28-29E; its losses also lift the group tax rate to 28.5% for FY27E.',
    `Net effect: FY27E revenue ₹${n0(F.sales[0])} cr (+${r1(A.revenueGrowth[0])}%; H1 +21%), EBITDA margin ${r1(F.ebitda[0] / F.sales[0] * 100)}% (was ${r1(old.ebitda[0] / old.sales[0] * 100)}%), with H2 helped by Cenexi's return to profit and RoW recovery. FY28-29E margins rise to ${r1(F.ebitda[1] / F.sales[1] * 100)}% / ${r1(F.ebitda[2] / F.sales[2] * 100)}%, around management's ~30% adjusted-EBITDA aim. We add ₹250 cr a year of capex in FY28-29E for the Pashamylaram brownfield (commercial from FY30); the Vizag greenfield is not costed until the Board approves it. GLP-1 fill-finish stays outside our numbers, as management excludes it from guidance.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA + net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (27.5x Sep-28E EPS: Gland's own one-year-forward P/E median since the Cenexi acquisition, adjusted for the pharma peers' re-rating) and roll nothing forward: the quarter changes earnings, not the evidence on the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(-V.upside)}% below the 9-Nov-2026 close of ₹${n0(M.price.last)}; the stock fell 1% in the 8-Nov Muhurat session and rose 5.4% on 9-Nov. At ₹${n0(M.price.last)} it trades on ${r1(M.price.last / pe.metric)}x Sep-28E EPS, against a post-acquisition median of 25.4x and our 27.5x. The one post-results broker target we found, Axis Securities' ₹3,890 (Buy, 35x FY29E, 9-Nov-2026), values a year further out on a higher multiple; ours is below it.`,
    scen: [['Bear', SC.bear.tp, '25x: US price erosion returns, Saudi tenders stay lost, Cenexi near breakeven'], ['Base', V.tp, '27.5x Sep-28E EPS'], ['Bull', SC.bull.tp, '33x: ~20% revenue CAGR, bag line approved, early GLP-1 launches, Cenexi to mid-teens margin']],
  },
  risks: [
    'Upside: the bag line is approved and capacity is released earlier; GLP-1 CDMO volumes start before FY30; Cenexi delivers its EUR200 mn / high single-digit guidance.',
    'US price erosion as competitors enter Dalbavancin, Sugammadex and other recent launches.',
    'Cenexi: losses persist into H2, keeping the tax rate high; restructuring costs.',
    'Execution of a heavier capex programme (₹2,000 cr lines, ₹1,000 cr brownfield, Vizag greenfield) and USFDA compliance at Dundigal.',
    'Rupee appreciation (export-led revenue); RoW tender timing; a new CEO (Deepak Sapra, from 16-Nov-2026) may reset guidance.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 9-Nov-2026: the 6-Nov-2026 results and investor presentation, the 6-Nov-2026 earnings call, the 9-Nov-2026 Axis Securities result note, and the 9-Nov closing price (Screener.in daily series). Later events are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`GLAND Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${epsChg.map(r1)}`);

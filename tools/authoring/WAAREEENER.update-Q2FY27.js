// Waaree Energies Q2FY27 results update (dated 29-Oct-2026, the trading day after the 28-Oct-2026 results;
// the earnings call was held at 14:00 IST on 28-Oct-2026).
// Writes data/raw/WAAREEENER/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/WAAREEENER.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js WAAREEENER && node tools/authoring/WAAREEENER.update-Q2FY27.js && node src/model.js WAAREEENER
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'WAAREEENER', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'WAAREEENER.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`WAAREEENER model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the close on 29-Oct-2026).
const SRC = {
  ppt: { t: 'Waaree Energies Q2 & H1 FY27 earnings presentation, filed with BSE/NSE 28-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/ee210958-931a-4f2e-a92e-d07ebeeccdf2.pdf' },
  call: { t: 'Waaree Energies Q2FY27 earnings call, 28-Oct-2026 14:00 IST (transcript filed with BSE/NSE 4-Nov-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/723ec5d6-e4f5-41fc-86b7-1ea8c0fceb7c.pdf' },
  ipo: { t: 'IndiaIPO, 29-Oct-2026: broker ratings and targets after the Q2 results, share-price move, Bloomberg rating count', url: 'https://www.indiaipo.in/news/detail/waaree-energies-share-price-analysts-see-upto-55-upside-despite-target-cuts-after-q2-results' },
  scr: { t: 'Screener.in quarterly results (consolidated; operating profit = EBITDA before other income) and daily price series', url: 'https://www.screener.in/company/WAAREEENER/consolidated/' },
};

// Q2FY27 actual vs the quarter implied by the initiation. The initiation (assumptions _marginWhy, _pvWhy) had
// module utilisation rising to 70-75% only from Q3FY27 and the 10 GW cell line from H2, with FY27E EBITDA of
// ₹6,600 cr (20.0%). GAM's Q2 estimate therefore = revenue flat QoQ at Q1's ₹7,932 cr; EBITDA margin 18.5%
// (Q1 adjusted 14.4% plus more own cells and the US ramp; H2 then needs ~21.6% to reach FY27E); a quarter of
// FY27E other income (₹540 cr) and finance cost (₹400 cr); depreciation ₹350 cr (Q1 ₹330 cr plus capex);
// tax plus minorities 29.5% of PBT (owners' PAT). Owners' PAT for actuals = EPS × model shares.
const est = { rev: 7932, oi: 540 / 4, int: 400 / 4, dep: 350 };
est.ebitda = est.rev * 0.185; est.pbt = est.ebitda + est.oi - est.int - est.dep; est.pat = est.pbt * 0.705; est.eps = est.pat / sh;
const act = { rev: 7518, ebitda: 1335, oi: 147, int: 105, dep: 347, pbt: 1030, eps: 24.98 }; act.pat = act.eps * sh;
const q1 = { rev: 7932, ebitda: 1440, oi: 171, int: 70, dep: 330, pbt: 1210, eps: 29.56 }; q1.pat = q1.eps * sh;
const ly = { rev: 6066, ebitda: 1406, oi: 161, int: 96, dep: 240, pbt: 1231, eps: 29.29 }; ly.pat = ly.eps * sh;
const mg = x => x.ebitda / x.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Operating EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0', note: 'Q1 incl. ₹349 cr US tariff refund; Q2 ~₹11 cr' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: ly.int, q: q1.int, f: 'n0' },
    { k: 'Depreciation (₹ cr)', a: act.dep, e: est.dep, c: null, y: ly.dep, q: q1.dep, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0', note: 'Reported PAT incl. minorities ₹754 cr' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarter implied by the initiation: revenue flat QoQ (utilisation to rise only from Q3), EBITDA margin 18.5%, a quarter of FY27E other income and finance cost, depreciation ₹350 cr, tax plus minorities 29.5% of PBT. No numeric pre-results consensus was found; Kotak said profit was below its estimate. Owners' PAT = EPS × ${r1(sh)} cr shares. Q1FY27 adjusted for the ₹349 cr refund: EBITDA ₹1,091 cr (14.4%).`,
  src: [SRC.ppt, SRC.scr, SRC.ipo],
};

const ops = { // the page's two small tables are headed "Industry vertical / Geography" and "QoQ / YoY": here revenue mix and volumes
  verticals: [
    ['Retail (₹3,464 cr, 46% of revenue)', pc(3464, 2289), pc(3464, 982)],
    ['Overseas (₹1,389 cr)', pc(1389, 1958), pc(1389, 2875)],
    ['  US domestic manufacturing (₹1,300 cr)', pc(1300, 1389), pc(1300, 732)],
    ['  Exports from India (₹89 cr)', pc(89, 569), pc(89, 2143)],
    ['Utility / IPP / C&I (22.9% of revenue)', null, null],
    ['EPC, O&M and T&D (12.6% of revenue)', null, null],
  ],
  geos: [
    ['Modules sold (3.0 GW)', pc(3.0, 3.6), pc(3.0, 2.4)],
    ['India module production (2.7 GW)', pc(2.7, 3.0), null],
    ['India cell production (1.1 GW)', pc(1.1, 0.8), null],
    ['US module production (0.3 GW)', pc(0.3, 0.2), null],
    ['Order book (₹59,200 cr)', pc(59200, 61500), null],
    ['Module order book (25.6 GW)', pc(25.6, 25.2), null],
  ],
  kpis: [
    ['India module utilisation (%)', '45', '50', 'ALMM-II for cells deferred ~6 months: supply chain re-planned to non-DCR'],
    ['India cell utilisation (%)', '81', '62', '~90% in October; 10 GW new cells: 5 GW in Q3, 5 GW in Q4'],
    ['US module utilisation (%)', '71', '59', '+1.6 GW in Q3, +1.6 GW in Q4: 4.8 GW in total'],
    ['Export share of order book (%)', '7.8', '~24', '~3 GW of export orders no longer reported after US Section 232'],
    ['Order book geography (India / US / export, %)', '48.4 / 43.8 / 7.8', '', 'As at 26-Oct-2026'],
    ['Net cash (₹ cr)', '3,224', '', 'Net debt / equity -0.2x; ROCE 28.7%, ROE 24.2% (TTM, company)'],
    ['Operating cash flow, H1 (₹ cr)', '3,484', '575 (H1FY26)', ''],
    ['Retail revenue, H1 (₹ cr)', '5,753', '', 'FY27 guided ₹10,000-11,000 cr (FY26 ₹5,515 cr)'],
    ['FY27 EBITDA guidance (₹ cr)', '7,000-7,700', '7,000-7,700', 'Reaffirmed; H1 ₹2,775 cr; H2 to be 55-60% of guidance'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Jignesh Rathod, CEO', 'We affirm our operating EBITDA guidance of Rs. 7,000 to Rs. 7,700 crores in FY \'27.', 'call'],
  ['Abhishek Pareek, CFO', 'Whatever deemed cancellations were supposed to happen, we have written that off in this quarter.', 'call'],
  ['Abhishek Pareek, CFO', 'This certainly helped us to enhance our realization per watt peak basis from US from currently 26-27 cents to 30 cent range maybe around 35 cents plus going ahead.', 'call'],
  ['Abhishek Pareek, CFO', 'There was a temporary lower utilization owing to supply chain planning considering the ALMM II starting from July this year.', 'call'],
  ['Abhishek Pareek, CFO', 'So, yes, Q4 shall be heavy, Q3 shall also be loaded ... H2 overall shall be around 55% to 60% of the overall EBITDA guidance.', 'call'],
  ['Abhishek Pareek, CFO', 'So this year we are looking at around Rs. 10,000 to Rs. 11,000 crore revenue from this stream alone.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const o = init.estimates, oe = o.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: o.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: o.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: o.ebitda.map((v, i) => v / o.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: o.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Revenue growth (%)', [24.35, 21.82, 14.93], [20.4, 21.44, 14.93]],
    ['Solar PV segment revenue (₹ thousand cr)', [28.3, 32.8, 36.3], [27.3, 31.6, 35.0]],
    ['EPC revenue (₹ thousand cr)', [4.7, 5.9, 6.9], [4.6, 5.9, 6.9]],
    ['New businesses revenue (₹ thousand cr)', [1.3, 3.1, 4.85], [1.3, 2.9, 4.5]],
    ['Other income (₹ thousand cr)', [0.54, 0.5, 0.5], [0.6, 0.5, 0.5]],
    ['Finance cost (₹ thousand cr)', [0.4, 0.56, 0.6], [0.43, 0.56, 0.6]],
  ],
};

const S = V.sotp, ev = S.parts[0], nc = S.parts[1], mi = S.parts[2];
const fz = (() => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'WAAREEENER.json'), 'utf8')).forecast.dcf.sotp.parts[0].metric; } catch (e) { return null; } })();
const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const epsChg = ne.map((v, i) => r1((v / oe[i] - 1) * 100)), tpChg = r1((V.tp / prev.tp - 1) * 100);
const out = {
  symbol: 'WAAREEENER', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Section 232 shuts exports from India; retail and US plants carry the quarter. EPS cut 7-8%, BUY retained',
  verdict: `A miss: revenue ₹${n0(act.rev)} cr was 5% and operating EBITDA ₹${n0(act.ebitda)} cr ${Math.abs(pc(act.ebitda, est.ebitda))}% below our implied quarter, owners' PAT ₹${n0(act.pat)} cr ${Math.abs(pc(act.pat, est.pat))}% below. We cut FY27-29E EPS by ${Math.min(...epsChg.map(Math.abs))}-${Math.max(...epsChg.map(Math.abs))}% and the target by ${Math.abs(tpChg)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the upside is ${Math.round(V.upside)}%: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${pc(act.rev, ly.rev)}% YoY, ${pc(act.rev, q1.rev)}% QoQ) against our flat-QoQ ₹${n0(est.rev)} cr. Modules sold fell to 3.0 GW (Q1 3.6 GW) and India module utilisation to 45% as the ALMM-II cell rule was deferred and customers re-planned; exports from India collapsed to ₹89 cr (₹2,143 cr a year ago) ahead of the US Section 232 minimum import price.`,
    `Operating EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (our ${r1(mg(est))}%; Q1 18.2% with the ₹349 cr refund, 14.4% without). The underlying margin improved ~340 bp QoQ on more own cells (1.1 GW, 81% utilisation) and US plants at 71%. Owners' PAT ₹${n0(act.pat)} cr (${pc(act.pat, ly.pat)}% YoY) also carried higher depreciation and finance cost.`,
    'Retail was the bright spot: ₹3,464 cr (46% of revenue, 3.5x YoY), ₹5,753 cr in H1 against ₹5,515 cr in all of FY26. H1 operating cash flow ₹3,484 cr; net cash ₹3,224 cr. Order book ₹59,200 cr (25.6 GW of modules) after ~3 GW of export orders were dropped; India 48%, US 44%.',
    `What changed: management reaffirmed ₹7,000-7,700 cr of FY27 EBITDA, which needs ₹2,100-2,450 cr a quarter in H2 against ₹${n0(act.ebitda)} cr in Q2. We stay below it: FY27E EBITDA ₹${n0(F.ebitda[0])} cr (was ₹${n0(o.ebitda[0])} cr), FY28E ${pc(F.ebitda[1], o.ebitda[1])}%. Method and the 10.5x EV/EBITDA multiple are unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis rested on three legs: integration into cells lifts margins, the US plants earn 45X credits behind trade walls, and the domestic DCR premium lasts long enough to fund the capex. Q2 tests the third leg and the export business, not the first two. Cell output rose 38% QoQ and US output 50%, and the underlying margin rose from 14.4% to 17.8%. What fell away were volumes: the six-month deferral of ALMM-II for cells moved demand to non-DCR modules, where Waaree had to re-plan its supply chain, and Section 232 ended profitable exports from India to the US.',
    'Section 232 cuts both ways. It removes India-to-US exports (3-4 cents/Wp of EBITDA, per management) but sets a floor of 38 cents/Wp plus 15% duty on imported modules, which management says lifts US realisations from 26-27 cents to 30-35 cents. With 4.8 GW of US capacity by Q4FY27 and ~7 cents/Wp of production credits, the US business should earn more in FY28 than the exports it replaces; we give partial credit (FY28E revenue -3.5%, margin -50 bp) until the MIP-compliant contracts are signed.',
    `We now assume FY27E revenue ₹${n0(F.sales[0])} cr (${pc(F.sales[0], o.sales[0])}%) and EBITDA margin 19.4% (H2 ~20.8%), EBITDA ₹${n0(F.ebitda[0])} cr, 11-20% below the guidance range: the 10 GW cell line needs time to ramp (30-40% utilisation in Q4, CFO) and non-DCR prices are weak. FY28E EBITDA ₹${n0(F.ebitda[1])} cr (margin 20.5%, was 21%) and FY29E ₹${n0(F.ebitda[2])} cr. Owners' PAT falls ${Math.abs(pc(F.pat[0], o.pat[0]))}% / ${Math.abs(pc(F.pat[1], o.pat[1]))}% / ${Math.abs(pc(F.pat[2], o.pat[2]))}%.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `10.5x Sep-28E EBITDA ₹${n0(ev.metric)} cr${fz ? ` (was ₹${n0(fz)} cr)` : ''}`, Math.round(ev.perShare)],
      ['Add: net cash', `Sep-27E (model) ₹${n0(nc.metric)} cr`, Math.round(nc.perShare)],
      ['Less: minorities', 'Mar-26 book ₹574 cr', Math.round(mi.perShare)],
      ['Target price', 'Rounded to ₹10', V.tp],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `Method and multiple unchanged: 10.5x one-year-forward EV/EBITDA (Waaree's own median since Mar-2025 adjusted for the peers' move, set at initiation) on Sep-28E EBITDA, plus Sep-27E net cash, less minorities; nothing is rolled forward a month on. The quarter changes the earnings, not the evidence on the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}, ${tpChg}%), ${Math.round(V.upside)}% above the 29-Oct-2026 close of ₹${n0(M.price.last)}. The stock fell to ₹2,238 on results day (intraday 52-week low ₹2,162) and recovered 3.6% on 29-Oct; it is ${Math.abs(pc(M.price.last, prev.price))}% below the ₹${n0(prev.price)} at initiation. Post-results broker targets run from ₹2,000 (Jefferies, Underperform) to ₹3,457 (Centrum, Buy); our target sits inside that range. The DCF (₹${n0(dcf.value)}) remains far below the price: the case depends on margins holding near 20% for longer than our fade assumes.`,
    scen: [['Bear', SC.bear.tp, '9.5x: DCR premium collapses as ALMM-II cell supply arrives, US duty cases bite, new businesses lose money (margin ~17%)'], ['Base', V.tp, '10.5x Sep-28E EBITDA'], ['Bull', SC.bull.tp, '11x: guidance met, US plants at 75-80% with MIP pricing, BESS and T&D scale fast (margin ~22.5%)']],
  },
  risks: [
    'US trade: Section 232 MIP contracts still to be renegotiated; the anti-dumping/countervailing and EAPA cases could hit US-bound volumes or credits.',
    'Domestic pricing: ALMM-II for cells (deferred ~6 months) brings more cell capacity; DCR premiums could fall faster than our 20% margin assumes.',
    'Execution: 10 GW of cells, 3.2 GW of US modules, BESS cells and packs, ingots/wafers all ramp within 12 months; start-up losses and delays.',
    'Guidance credibility: FY27 EBITDA guidance needs H2 nearly 1.6x H1; a further miss would weigh on the multiple.',
    'Upside: faster US ramp at 30-35 cents/Wp and retail at ₹10,000-11,000 cr in FY27 could take EBITDA towards guidance.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the 28-Oct-2026 results and earnings presentation, the 28-Oct-2026 earnings call (transcript filed 4-Nov-2026), results-day news and broker targets reported on 29-Oct-2026, and the 29-Oct-2026 closing price (Screener.in daily series). No numeric pre-results consensus was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`WAAREEENER Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${Math.round(act.pat)}; EPS chg ${epsChg}`);

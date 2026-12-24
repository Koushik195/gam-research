// MAXHEALTH Q2FY27 results update (dated 4-Nov-2026: results and press release 30-Oct-2026, earnings call
// 3-Nov-2026; the note is dated the trading day after the call). Writes data/raw/MAXHEALTH/research/updates/Q2FY27.json,
// read by public/update.html. New estimates, target and scenarios come from data/models/MAXHEALTH.json; the old
// estimates are the initiation's (history.json). Usage: node src/model.js MAXHEALTH && node tools/authoring/MAXHEALTH.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MAXHEALTH', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MAXHEALTH.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`MAXHEALTH model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 4-Nov-2026 close).
const SRC = {
  pr: { t: 'Max Healthcare press release and earnings presentation, Q2 & H1 FY27, 30-Oct-2026 (BSE/NSE filing)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/7bf7af6c-77ed-4dc3-9f87-e6031a4733f4.pdf' },
  call: { t: 'Max Healthcare Q2 & H1 FY27 earnings call, 3-Nov-2026 (transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/c3d91cec-5dca-4232-af07-1a00daf644f2.pdf' },
  scr: { t: 'Screener.in quarterly results, MHIL consolidated (EBITDA = operating profit after ESOP cost)', url: 'https://www.screener.in/company/MAXHEALTH/consolidated/' },
  news: { t: 'PTI via HDFC Sky, 30-Oct-2026: "Max Healthcare Q2 network PAT up 10 pc at Rs 448 cr"', url: 'https://hdfcsky.com/news/max-healthcare-q2-network-pat-up-10-pc-at-rs-448-cr-rise-in-bed-occupancy-drives-revenues' },
  street: { t: 'Post-results broker targets, 3-4 Nov-2026: Anand Rathi Buy ₹1,200 (NewsBytes), PL Buy ₹1,080, Axis Direct Buy ₹1,110, ICICI Securities Buy ₹1,300 (DSIJ)', url: 'https://www.plindia.com/ResReport/MAXHEALT-4-11-26-PL.pdf' },
  px: { t: 'Screener.in daily closing prices (4-Nov-2026 close ₹927.15)', url: 'https://www.screener.in/company/MAXHEALTH/consolidated/' },
};

// GAM's Q2 estimate = the path implied by the initiation (MHIL consolidated, Screener basis). FY27E revenue ₹9,980 cr less
// Q1 actual ₹2,366 cr leaves ₹7,614 cr for Q2-Q4 = +20.0% on Q2-Q4FY26 (₹6,346 cr): Q2 = ₹2,135 cr x 1.20. Margin: the
// initiation's "Q2-Q4 ~0.5 pp above FY26's quarters, less Gurugram start-up" = Q2FY26 26.9% + 0.5 pp = 27.4% (Q3 26.5%,
// Q4 ~26.3% after Gurugram, which sums to FY27E ₹2,635 cr). Other income ₹156 cr / 4, finance cost ₹300 cr / 4,
// depreciation (FY27E ₹553 cr less Q1 ₹132 cr) / 3, tax plus minorities 24.5%, 97.30 cr shares.
const est = { rev: 2135 * 1.2 };
est.ebitda = est.rev * 0.274; est.pbt = est.ebitda + 156 / 4 - 300 / 4 - (553 - 132) / 3; est.pat = est.pbt * (1 - 0.245); est.eps = est.pat / 97.30;
const act = { rev: 2569, ebitda: 711, pbt: 541, pat: 414, eps: 4.26 };
const q1 = { rev: 2366, ebitda: 598, pbt: 436, pat: 322, eps: 3.31 };
const q2fy26 = { rev: 2135, ebitda: 575, pbt: 446, pat: 491, eps: 5.05 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['MHIL consolidated', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'Network gross revenue (₹ cr)', a: 3219, e: null, c: null, y: 2692, q: 2982, f: 'n0' },
    { k: 'Network operating EBITDA (₹ cr)', a: 820, e: null, c: null, y: 694, q: 704, f: 'n0' },
    { k: 'Network PAT (₹ cr)', a: 448, e: null, c: null, y: 406, q: 357, f: 'n0' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: revenue +20% YoY (what FY27E ₹9,980 cr needs over Q2-Q4 after Q1), EBITDA margin 27.4% (Q2FY26 + 0.5 pp), tax plus minorities 24.5%. Q2FY26 PAT and EPS include a one-time tax gain (₹149 cr at Network level); before it, YoY PAT growth is ~21%. Network rows (MHIL plus partner societies, management basis) are shown for reference; Q2FY26 Network PAT normalised. No pre-results consensus poll was found.',
  src: [SRC.scr, SRC.pr],
};

const ops = {
  // page columns are labelled "QoQ CC / YoY CC" (TCS template): here plain QoQ / YoY % growth in gross revenue
  verticals: [['Delhi NCR (2,676 beds, 79% occ.)', 6.2, 13.9], ['Uttar Pradesh (1,247 beds, 79%)', 7.1, 23.1], ['Maharashtra (596 beds, 72%)', 15.1, 30.4], ['Punjab (490 beds, 69%)', 4.0, 21.3], ['Others: Dehradun, Gurugram, Bhubaneswar (509, 70%)', 15.7, 37.2]],
  geos: [['Occupied bed days', 7.0, 13.0], ['IP volumes (discharges)', 7.8, 12.4], ['ARPP (₹2.31 lakh)', 0.4, 8.0], ['OP consults', 9.3, 13.3], ['International patients (₹307 cr)', 24.3, 32.9], ['Max Lab (₹66 cr)', 15.0, 24.0], ['Max@Home (₹86 cr)', 10.0, 37.0]],
  kpis: [
    ['Operational beds (end of quarter)', '5,518', '5,379', '+758 YoY (+16%); 202 brownfield beds added in Q2'],
    ['Occupancy (%)', '77', '75', 'Flat YoY despite 14% more operational beds'],
    ['Network operating EBITDA margin (%)', '26.8', '24.8', 'Q2FY26 26.9%; ex-Saket complex EBITDA +25% YoY'],
    ['Operating EBITDA per bed (₹ lakh p.a.)', '77', '', '+4% YoY'],
    ['Institutional bed share (%)', '29.3', '32.3', 'Q2FY26 34.0%: CGHS/ECHS de-empanelment at BLK, Shalimar Bagh'],
    ['Oncology share of IP revenue (%)', '20.9', '', 'Q2FY26 25.7%: high-value chemo drugs discontinued for institutional patients'],
    ['ALOS (days)', '3.9', '3.9', ''],
    ['Free cash from operations (₹ cr)', '500', '397', '₹292 cr into expansion, ₹195 cr dividend'],
    ['Network net debt (₹ cr)', '2,369', '2,384', 'Net debt / EBITDA below 1x'],
    ['Max Bhubaneswar (Kalinga)', '₹38 cr rev., ₹4 cr EBITDA', '', '52% occupancy; 80 beds shut for renovation; stake raised to 66%'],
  ],
  src: [SRC.pr, SRC.call],
};

const quotes = [
  ['Abhay Soi, Chairman & MD', 'At Max Smart, the newly commissioned 260 beds achieved EBITDA breakeven within 3 months of operations ... However, the initial ramp-up of these beds did create a drag on EBITDA of Saket Complex during Q2. Excluding the Saket complex, revenue grew by 20% and EBITDA by 25%.', 'call'],
  ['Abhay Soi, Chairman & MD', 'To a large extent, it is already normalized ... There is a hockey-stick growth curve.', 'call'],
  ['Abhay Soi, Chairman & MD', '500 beds at Sector-56, Gurgaon: We expect to start phase commissioning of this facility by the end of this financial year.', 'call'],
  ['Abhay Soi, Chairman & MD', 'If I was to draw a line in the sand, it would be around INR 40-50 crore. We are still working that number, but it should not be more than that. [Gurugram start-up EBITDA loss]', 'call'],
  ['Abhay Soi, Chairman & MD', 'Yes, that should be the case because you are coming off a lower base. [on growth accelerating in Q3-Q4 as the chemotherapy-drug impact anniversaries]', 'call'],
  ['Abhay Soi, Chairman & MD', 'We are still working it out. [on the impact of the trade-margin cap on non-scheduled drugs]', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OA = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8'));
const ob = (OA.assumptions && OA.assumptions.businessLines) || null;
const nb = A.businessLines;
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
    ['Average operational beds (Network)', ob ? ob.network.avgOpBeds : [5540, 6250, 6750], nb.network.avgOpBeds],
    ['Occupancy (%)', ob ? ob.network.occupancyPct : [74, 73, 73.5], nb.network.occupancyPct],
    ['ARPOB (₹ 000)', [82.3, 86.5, 91.25], nb.network.arpob.map(v => v / 1000)],
    ['Capex incl. new leases (₹ cr)', [2300, 3010, 2565], A.capex],
  ],
};

const ev = V.blend.methods.find(m => m.key === 'ev'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside, rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'MAXHEALTH', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Smart ramp-up masks a clean quarter; growth to accelerate from Q3. Estimates up ~1-3%, HOLD retained',
  verdict: `In line on revenue, a small beat on margin and PAT. We raise FY27E EPS by ${r1((ne[0] / oe[0] - 1) * 100)}% and FY28E by ${r1((ne[1] / oe[1] - 1) * 100)}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} the stock offers ${Math.round(up)}% upside: HOLD.`,
  takeaways: [
    `Consolidated revenue ₹${n0(act.rev)} cr (+20.3% YoY, +8.6% QoQ), in line with our path (₹${n0(est.rev)} cr). Network gross revenue ₹3,219 cr (+20%): occupied bed days +13%, ARPP +8%; ex-oncology revenue +25% as the loss of high-value chemo drugs for CGHS patients still weighs until Q3.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (our ${r1(mg(est))}%, Q1 ${r1(mg(q1))}%) despite a one-quarter drag from the 260 new Max Smart beds (ex-Saket EBITDA +25%). PAT ₹${n0(act.pat)} cr, ${r1((act.pat / est.pat - 1) * 100)}% above our path (+21% YoY before last year's one-time tax gain).`,
    'Capacity on track: 5,518 operational beds (+16% YoY) at 77% occupancy; 205 beds at Smart and Nanavati open after Diwali, 100 at Lucknow over two quarters; ₹415 cr approved for 209 more brownfield beds. Gurugram (500 beds) now phased from end-FY27, with a ₹40-50 cr start-up loss.',
    `What changed: a faster H2 (base effect, brownfield beds) and Gurugram losses pushed into FY28. FY27E revenue +0.4%, EBITDA +${r1((F.ebitda[0] / old.ebitda[0] - 1) * 100)}%; FY28E little changed. 30x Sep-28E EV/EBITDA kept; the stock has run up 8% since results, so HOLD stays.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the initiation thesis that brownfield capacity fills fast: Smart broke even within three months, occupancy held at 77% on 14% more beds, and international patients (+33%) and payor-mix distillation (institutional bed share 29% from 34%) lifted ARPP 8%. The margin dip we worried about in Q1 (25.3%) has reversed (27.7%).',
    'Revenue: we lift FY27E growth to 19.6% (was 19.2%): H2 needs +21% YoY, which the oncology base effect (from Q3), 205 post-Diwali beds and Lucknow support. Offsetting this, Gurugram slips by a quarter and 80 Bhubaneswar beds are under renovation, so we cut average FY27 beds to 5,480 (5,540) while raising occupancy to 74.5% (74%). FY28E +18.3% (17.7%); FY29E revenue is unchanged.',
    'Margins: FY27E +50 bp to 26.9% because Gurugram start-up losses (₹40-50 cr guided) now fall mainly in FY28; FY28E stays 26.9% and FY29E 27.4%. The new risk is the government trade-margin cap on non-scheduled drugs (management has not sized it; chemotherapy is ~30% of oncology revenue, oncology 21% of IP revenue) and the Supreme Court case on hospital drug pricing. We add ₹350 cr of capex over FY28-29E for the 209 newly approved brownfield beds.',
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, less net debt incl. leases`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 30x Sep-28E EV/EBITDA (Max's own median forward multiple since 2021, less the hospital sector's de-rating), on MHIL consolidated EBITDA. Five weeks on, only the estimates change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 4-Nov-2026 close of ₹${n0(M.price.last)}. The stock rose 7.8% from ₹860 before the results. Our target sits below every post-results broker target (₹1,080-1,300, all Buy): the street values Network EBITDA (PHF societies included) at 30-35x; we value only what MHIL consolidates. The DCF (₹${n0(dcf.value)}) says the price already discounts years of expansion.`,
    scen: [['Bear', SC.bear.tp, '26x: drug-margin caps spread, NCR competition, slow Gurugram/Zirakpur ramp'], ['Base', V.tp, '30x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '37.5x: brownfields fill like Smart, Gurugram breaks even within a year']],
  },
  risks: [
    'Regulation: trade-margin cap on non-scheduled drugs (unquantified), the Supreme Court case on hospital pricing of drugs and consumables, CGHS rate actions.',
    'Execution: Gurugram (500 beds), Zirakpur (400) and Nagpur (100) start-up losses larger or longer than guided (₹40-50 cr, ~₹30 cr).',
    'Competition for clinicians and patients in NCR as new capacity opens (Gurugram especially).',
    'Acquisitions and new cities dilute ARPOB and margins (Bhubaneswar: ₹38 cr revenue, ₹4 cr EBITDA in Q2).',
    'Capex creep: ₹415 cr of new brownfield projects on top of the existing ~₹6,000 cr pipeline; PHF funding sits outside MHIL.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the 30-Oct-2026 results, press release and presentation, the 3-Nov-2026 earnings call, results-day news, post-results broker targets as reported, and the 4-Nov closing price (Screener.in). Figures are MHIL consolidated unless labelled Network.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`MAXHEALTH Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}`);

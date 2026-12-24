// OLECTRA Q2FY27 results update (dated 13-Nov-2026, the trading day after the 12-Nov-2026 earnings call; the board
// approved the results on 9-Nov-2026, filed 16:10 IST after the close, and 10-Nov was the Diwali Balipratipada holiday).
// Writes data/raw/OLECTRA/research/updates/Q2FY27.json, read by public/update.html. New estimates/target come from
// data/models/OLECTRA.json; the old estimates are the initiation's (history.json).
// Usage: node src/model.js OLECTRA && node tools/authoring/OLECTRA.update-Q2FY27.js && node src/model.js OLECTRA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'OLECTRA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'OLECTRA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-13';
if (M.meta.asOf !== DATE) throw new Error(`OLECTRA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(r1(v)); // signed % change

const SRC = {
  res: { t: 'Olectra Greentech unaudited consolidated results for the quarter ended 30-Sep-2026 (board meeting 9-Nov-2026; BSE filing)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=0d91d704-6d45-4c38-a1ce-087fb56de86c.pdf' },
  ppt: { t: 'Olectra Q2FY27 investor presentation, 12-Nov-2026 (BSE filing)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=5a18d206-9f3f-4fc9-8b41-7f61376d388e.pdf' },
  call: { t: 'Olectra Q2FY27 earnings call hosted by Nomura, 12-Nov-2026 (transcript later filed with BSE)', url: 'https://olectra-uploads-573539704518-ap-south-1-an.s3.ap-south-1.amazonaws.com/Transcript_of_Conference_Call_12_11_2026_424322e979.pdf' },
  ac: { t: 'Autocar Professional, results-day report, 9-Nov-2026 (revenue ₹687 cr, attributable net profit ₹52.94 cr)', url:'https://www.autocarpro.in/news/olectra-greentech-q2-net-profit-rises-7-percent-to-rs-5294-crore-135832' },
  scr: { t: 'Screener.in quarterly results and prices (consolidated; EBITDA = operating profit before other income)', url: 'https://www.screener.in/company/OLECTRA/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the initiation's FY27E build spread evenly over Q2-Q4 after the reported Q1:
// vehicles (1,850 - 358) / 3 = 497 at Rs1.40 cr; insulators (FY26 Rs325.4 cr x 1.20 - Q1 Rs80.9 cr) / 3;
// Mobility PBIT 9.0%, Energy 24%; EBITDA = segment PBIT - other income (Rs20 cr - Q1 Rs4.7 cr) / 3 + depreciation
// (Rs63.4 cr - Q1 Rs14.6 cr) / 3; PAT = EBITDA + other income - interest (Rs95 cr - Q1 Rs23.6 cr) / 3 - depreciation,
// taxed (incl. minorities) at 26.5%.
const est = { units: (1850 - 358) / 3 };
est.mob = est.units * 1.40; est.en = (325.44 * 1.2 - 80.88) / 3; est.rev = est.mob + est.en;
est.oi = (20 - 4.7) / 3; est.dep = (63.41 - 14.6) / 3; est.int = (95 - 23.6) / 3;
est.ebitda = est.mob * 0.09 + est.en * 0.24 - est.oi + est.dep; est.pat = (est.ebitda + est.oi - est.int - est.dep) * 0.735; est.eps = est.pat / sh;
const act = { units: 401, rev: 687.01, ebitda: 687.01 - (632.39 - 22.05 - 15.11), pat: 52.94, eps: 6.45, mob: 588.97, en: 98.04, mobE: 71.27, enE: 23.51 };
// Q1FY27 segment revenue: Energy = H1 ₹178.92 cr - Q2 ₹98.04 cr = ₹80.88 cr; Mobility = ₹575.51 - 80.88 = ₹494.63 cr (as at initiation).
const q1 = { units: 358, rev: 575.51, ebitda: 575.51 - (545.49 - 23.59 - 14.62), pat: 25.95, eps: 3.16, mob: 494.63, en: 80.88, mobE: 40.43, enE: 17.85 };
// Q2 other income ₹15.02 cr + associates ₹3.09 cr against our path; PAT without that excess, taxed at 26.5%.
const oiX = 15.02 + 3.09 - est.oi, patExOi = act.pat - oiX * 0.735;
// Q2FY26 vehicles: H1FY26 536 (Q2FY27 presentation) - Q1FY26 161 = 375 (the call: volumes +7% YoY). The initiation's
// quarterly series had 310 for Q2FY26; the company's own H1 figure is used here.
const yq = { units: 375, rev: 656.62, ebitda: 656.62 - (591.99 - 13.83 - 10.72), pat: 49.55, eps: 6.04, mob: 581.25, en: 75.37, mobE: 57.14, enE: 25.14 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Vehicles delivered', a: act.units, e: est.units, c: null, y: yq.units, q: q1.units, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'Mobility revenue (₹ cr)', a: act.mob, e: est.mob, c: null, y: yq.mob, q: q1.mob, f: 'n0' },
    { k: 'Energy (insulator) revenue (₹ cr)', a: act.en, e: est.en, c: null, y: yq.en, q: q1.en, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT, attributable (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E build spread evenly over Q2-Q4 after Q1: ${Math.round(est.units)} vehicles at ₹1.40 cr, insulators +20% for the year, Mobility PBIT 9%, Energy 24%, tax incl. minorities 26.5%. EBITDA excludes other income (Screener basis); the company's ₹109.9 cr includes ₹15.0 cr of other income and ₹3.1 cr of associates' profit. Consensus: none found (no published pre-results poll or broker estimate).`,
  src: [SRC.res, SRC.ppt, SRC.ac, SRC.scr],
};

const g = (a, b) => (a / b - 1) * 100;
const ops = {
  verticalsHead: 'Volumes and revenue by division', geosHead: 'Segment profit and earnings', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    ['Vehicles delivered', g(act.units, q1.units), g(act.units, yq.units)],
    ['Mobility revenue', g(act.mob, q1.mob), g(act.mob, yq.mob)],
    ['Energy (insulator) revenue', g(act.en, q1.en), g(act.en, yq.en)],
    ['Consolidated revenue', g(act.rev, q1.rev), g(act.rev, yq.rev)],
  ],
  geos: [
    ['Mobility PBIT', g(act.mobE, q1.mobE), g(act.mobE, yq.mobE)],
    ['Energy PBIT', g(act.enE, q1.enE), g(act.enE, yq.enE)],
    ['EBITDA (Screener basis)', g(act.ebitda, q1.ebitda), g(act.ebitda, yq.ebitda)],
    ['PAT, attributable', g(act.pat, q1.pat), g(act.pat, yq.pat)],
  ],
  kpis: [
    ['Mobility revenue per vehicle (₹ cr)', (act.mob / act.units).toFixed(2), (q1.mob / q1.units).toFixed(2), 'H1 ₹1.43 cr. Up QoQ although most Q2 deliveries were 9-metre buses (~₹1.1 cr vs ~₹1.45 cr for 12-metre, call); the ratio includes services, spares and bus operations'],
    ['Mobility PBIT margin (%)', r1(act.mobE / act.mob * 100) + '', r1(q1.mobE / q1.mob * 100) + '', 'All other income and the associates\' share sit in this segment: ~9.0% without them (Q1 ~7.2%)'],
    ['Energy PBIT margin (%)', r1(act.enE / act.en * 100) + '', r1(q1.enE / q1.en * 100) + '', 'Q2FY26 33.4%: exports ~13% of H1 sales vs 40%+ last year (call)'],
    ['Other income (₹ cr)', '15.0', '2.1', 'H1 finance income only ₹4.1 cr (cash-flow statement); the rest is not explained in the filing or on the call. Associates ₹3.1 cr (Q1 ₹2.5 cr)'],
    ['Finance costs (₹ cr)', '22.0', '23.6', 'Q2FY26 ₹13.8 cr; H1 ₹45.6 cr (+77% YoY)'],
    ['Order book (buses)', '9,000+', '8,000+', 'Presentation overview (Q1: "over 8,000" on the call). The Q2 call cited ~1,500 9-metre and 3,000+ 12-metre buses pending; the two figures do not reconcile'],
    ['H1 operating cash flow (₹ cr)', '190', '', 'Consolidated (H1FY26: outflow of ₹31 cr): receivables absorbed ₹263 cr, more than offset by payables and other liabilities. Borrowings cut by ₹105 cr in H1'],
    ['Evey Trans (UJJ) stake', 'Sold', '34%', 'Entire 34% sold to Evey Trans for ₹34,000 (board, 9-Nov-2026)'],
  ],
  src: [SRC.res, SRC.ppt, SRC.call],
};

const quotes = [
  ['Mahesh Babu, MD', 'Olectra registered the highest 401 or delivered the 401 vehicle in this quarter ... the mobility division margins have come back to 14%, which is very good. We still have challenges in the energy division margin.', 'call'],
  ['Mahesh Babu, MD', 'Going forward in Q3 and Q4, the team is looking at working hard to get back some of the challenges we faced in Q1 and Q2. We will continue to grow at the rate of 20%-25% what we have been doing in the first half.', 'call'],
  ['Mahesh Babu, MD', 'This quarter, most of the deliveries were around 9 m, which is on the lower side. So, this product mix will keep happening, depending upon the depot readiness and which contract we are delivering.', 'call'],
  ['Mahesh Babu, MD', 'I don\'t think 35% margin is a sustainable margin for long ... I think we can look at between 25%-30% margin in insulator as a stable volume.', 'call'],
  ['Mahesh Babu, MD', 'We are planning to build a dozen trucks before we launch and test them very extensively before we launch at the end of the Q4 or early Q1 of next financial year.', 'call'],
  ['Sharat Chandra, CFO', 'The translation of the growth into PBT and PAT was moderated by higher depreciation arising from capacity expansion and increased finance costs associated with term debt and working capital requirements.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OB = { units: [1850, 2400, 2800], rpu: [1.40, 1.43, 1.46], mm: [9.0, 9.5, 9.5], eg: [20, 18, 15], em: [24, 24, 24] };
// H2 check: FY26 revenue ₹2,312.17 cr, H1FY26 ₹1,003.85 cr, H1FY27 ₹1,262.52 cr (results filing).
const h2g = ((F.sales[0] - 1262.52) / (2312.17 - 1003.85) - 1) * 100, unitsCut = OB.units.map((u, i) => (1 - AS.build.units[i] / u) * 100);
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
    ['Vehicles delivered (hundreds)', OB.units.map(u => u / 100), AS.build.units.map(u => u / 100)],
    ['Mobility revenue per vehicle (INR cr)', OB.rpu, AS.build.revPerUnit], // 'INR' makes the page show two decimals
    ['Mobility PBIT margin (%)', OB.mm, AS.build.mobMargin],
    ['Insulator revenue growth (%)', OB.eg, AS.build.enGrowth],
    ['Insulator PBIT margin (%)', OB.em, AS.build.enMargin],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const chgTp = (V.tp / prev.tp - 1) * 100;
const out = {
  symbol: 'OLECTRA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-09', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Deliveries miss again but margins recover; volumes cut, profit roughly intact. BUY retained',
  verdict: `A revenue miss (₹687 cr vs our ₹${n0(est.rev)} cr: 401 buses, not ~500) and an EBITDA miss, with a profit beat (PAT ₹53 cr vs our ₹${n0(est.pat)} cr) that rests on ₹15 cr of unexplained other income. Margins did recover. We cut FY27-29E vehicles ${Math.round(Math.min(...unitsCut))}-${Math.round(Math.max(...unitsCut))}% and FY28E EPS by ${Math.abs(r1((ne[1] / oe[1] - 1) * 100))}%; target ${chgTp < 0 ? 'down' : 'up'} ${Math.abs(r1(chgTp))}% to ₹${n0(V.tp)}. At ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹687 cr (+4.6% YoY, +19.4% QoQ), ${Math.round((1 - act.rev / est.rev) * 100)}% below our path: 401 vehicles (+7% YoY; H1 759, +42%) against the ~500 management had pencilled in for Q2. Mobility revenue was flat YoY (+1.3%) as deliveries were mostly 9-metre buses; insulators +30% YoY to ₹98 cr.`,
    `Margins were the good news: EBITDA ₹92 cr (${Math.round((1 - act.ebitda / est.ebitda) * 100)}% below our ₹${n0(est.ebitda)} cr on the lower revenue) at 13.4% (Q1 11.9%, our ${r1(mg(est))}%), and Mobility PBIT 12.1% (Q1 8.2%), ~9.0% before other income and associates (Q1 ~7.2%). Insulator PBIT fell to 24.0% from 33.4% as exports dropped to ~13% of sales; management now calls 25-30% the stable band.`,
    `PAT ₹52.9 cr (+6.8% YoY) beat our ₹${n0(est.pat)} cr only because other income jumped to ₹15.0 cr (Q1 ₹2.1 cr), which neither the filing nor the call explains: without the excess over our path, PAT would have been ~₹${n0(patExOi)} cr. Interest (₹22 cr, +59% YoY) and depreciation absorb most of the EBITDA growth (H1 company-basis EBITDA +23%, PAT +4%).`,
    `What changed: FY27E vehicles 1,850 → 1,700 (management's 2,000-2,500 is out of reach after H1 759; it now talks of 20-25% growth), offset by better revenue per vehicle (12-metre-heavy order book) and Mobility margin. FY27E EPS ${sg((ne[0] / oe[0] - 1) * 100)}%, FY28-29E ${sg((ne[1] / oe[1] - 1) * 100)}% / ${sg((ne[2] / oe[2] - 1) * 100)}%. Method and 60x Sep-28E P/E unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that Olectra has the order book and the plant but keeps under-delivering, and that profit growth would lag revenue as interest and depreciation step up. Q2 confirmed both: a record 401 vehicles was still ~20% short of the ~500 guided, and H1 PAT grew 4% on revenue +26%. The new information is that Mobility margins have recovered (PBIT ~9% before other income after 7% in Q1) despite a 9-metre-heavy mix, and that insulator margins have reset lower for as long as exports stay weak.',
    `Volumes: we now model 1,700 / 2,250 / 2,650 vehicles for FY27-29E (was 1,850 / 2,400 / 2,800). That leaves ~940 for H2FY27 (+26% on H2FY26's 744) and H2 revenue +${Math.round(h2g)}%, inside the MD's 20-25% growth for the second half; the Seetharampur plant (5,000 a year) is far from the constraint, depots and STU readiness are. Revenue per vehicle goes to ₹1.43 / 1.45 / 1.47 cr (was 1.40 / 1.43 / 1.46) as 12-metre buses are two-thirds of the pending order book. Insulator growth for FY27E rises to 30% (H1 +37%) at a 23.5% PBIT margin.`,
    `Net effect: FY27E revenue ${sg((F.sales[0] / old.sales[0] - 1) * 100)}%, EBITDA ${sg((F.ebitda[0] / old.ebitda[0] - 1) * 100)}%, PAT ${sg((F.pat[0] / old.pat[0] - 1) * 100)}% (higher other income, lower interest); FY28-29E EPS ${sg((ne[1] / oe[1] - 1) * 100)}% / ${sg((ne[2] / oe[2] - 1) * 100)}%. The e-truck (prototype now, launch end-Q4FY27 or early FY28) and the Tamil Nadu tender bid through an outside operator stay outside our numbers.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(1)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, less net debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (60x Sep-28E P/E, from Olectra's own forward-P/E median since Apr-2021 adjusted for the auto-OEM sector de-rating, set at initiation): six weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 13-Nov-2026 close of ₹${M.price.last.toLocaleString('en-IN', { minimumFractionDigits: 2 })}. The stock closed at ₹1,079.5 on 9-Nov before the results, ₹1,053.5 on 11-Nov (the next session; 10-Nov was a market holiday) and ₹1,025.25 on 13-Nov, ~5% lower. As at initiation, the DCF (₹${n0(dcf.value)}) is far below the target: the P/E prices in a long runway of growth the cash flows do not yet show, which is why the bear case is ₹${n0(SC.bear.tp)}.`,
    scen: [['Bear', SC.bear.tp, 'Deliveries slip again, STU cancellations, Evey funding strain; growth −10 pp a year, margin −1.5 pp, 46x'], ['Base', V.tp, '60x Sep-28E'], ['Bull', SC.bull.tp, 'Deliveries reach guidance, e-truck finds buyers, insulators back to 30%; 64.5x']],
  },
  risks: [
    'Execution: deliveries depend on STU depot readiness and Evey Trans funding; Olectra has missed volume guidance in FY26 and H1FY27.',
    'Working capital and debt: receivables rose ₹263 cr in H1 and finance costs were up 77% YoY; Evey Trans\' funding drives collections.',
    'Related-party concentration: most bus sales go to Evey Trans SPVs (MEIL group).',
    'Insulators: exports weak on US tariffs; domestic pricing and competition cap margins at 25-30% (management).',
    'Competition in e-buses (~14 players) and e-trucks (~13); tender pricing pressure; dependence on BYD technology.',
  ],
  estimates,
  keyFinNote: 'EBITDA excludes other income and the associates\' share (Screener basis; the company\'s own EBITDA includes them); PAT is attributable to equity holders. Historical DPS is derived from Screener\'s payout row; declared dividends were ₹0.40 for FY25 and ₹0.60 for FY26.',
  asOfNote: 'Written with information public by the close on 13-Nov-2026: the 9-Nov-2026 results filing (16:10 IST, after the close), the 12-Nov-2026 investor presentation and earnings call, results-day news (Autocar Professional), and the 13-Nov closing price (Screener.in daily series). Quotes are from the call as held (transcript filed later). No pre-results consensus was published.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`OLECTRA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} ebitda ${Math.round(est.ebitda)} pat ${r1(est.pat)} vs act ${act.rev} ${r1(act.ebitda)} ${act.pat}`);

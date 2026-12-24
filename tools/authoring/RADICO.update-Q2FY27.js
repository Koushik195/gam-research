// Radico Khaitan Q2FY27 results update (dated 29-Oct-2026: results and presentation filed 27-Oct-2026 at 14:02 IST,
// earnings call 28-Oct-2026 15:00 IST; the update is dated the trading day after the call).
// Writes data/raw/RADICO/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/RADICO.json; old estimates are the initiation's, from history.json.
// Usage: node src/model.js RADICO && node tools/authoring/RADICO.update-Q2FY27.js && node src/model.js RADICO
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'RADICO', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'RADICO.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`RADICO model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 29-Oct-2026 close).
const SRC = {
  ppt: { t: 'Radico Khaitan Q2FY27 earnings presentation (standalone), filed with BSE/NSE 27-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=f9f21f48-c1dd-4da6-aabb-57871a555bd1.pdf' },
  call: { t: 'Radico Khaitan Q2FY27 earnings call, 28-Oct-2026 15:00 IST (hosted by ICICI Securities; transcript filed with BSE/NSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=656a3c17-2d93-4bb4-8b18-5a37c861f995.pdf' },
  hsie: { t: 'HDFC Securities (HSIE) Q2FY27 results review, 28-Oct-2026 (BUY, Sep-27 TP ₹5,300; Q2 estimates)', url: 'https://www.hdfcsec.com/hsl.docs//Radico - Q2FY27 - HSIE-202610280721085365173.pdf?t=28102026133704374' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closing prices', url: 'https://www.screener.in/company/RADICO/consolidated/' },
};

// GAM's implied Q2FY27 estimate: the quarterly path of the initiation's line build (assumptions as of 30-Sep-2026).
// P&A: FY27E volume +26% on 16.70 mn = 21.04 mn; after Q1's 5.22 mn the rest of the year needs +23.0% on Q2-Q4FY26
// (12.86 mn), so Q2 = 3.89 x 1.23; realisation FY26 ₹1,834.5 a case +1.5%. Regular: flat quarters at Q2-Q4FY26's
// 4.83 mn x Q1's ₹628 a case. Other IMFL: FY27E ₹14.7 cr less Q1 ₹3.2 cr over three quarters. Non-IMFL: Q2FY26 +2%.
// Reconciliation -₹13.4 cr / 4. EBITDA: IMFL 23.0%, Non-IMFL 10.5%. Below EBITDA: Q1 depreciation (₹41 cr), FY27E
// finance cost ₹38 cr less Q1's ₹11.7 cr over three quarters, FY27E other income ₹26 cr / 4, tax 25%.
const e = {};
e.paVol = 3.89 * 1.23; e.pa = e.paVol * 1834.5 * 1.015 / 10; e.regVol = 4.83; e.reg = e.regVol * 628 / 10;
e.oth = (29.4 * 0.5 - 3.2) / 3; e.non = 446.5 * 1.02; e.imfl = e.pa + e.reg + e.oth;
e.rev = e.imfl + e.non - 13.4 / 4; e.ebitda = e.imfl * 0.23 + e.non * 0.105;
e.pat = (e.ebitda - 41 - (38 - 11.7) / 3 + 26 / 4) * 0.75; e.eps = e.pat / sh; e.vol = e.paVol + e.regVol;
// Actuals: consolidated P&L from Screener (company-filed results); volumes and segment revenue from the presentation.
const act = { rev: 1745, ebitda: 357, pat: 232, eps: 17.34, paVol: 5.28, regVol: 4.55, vol: 9.83, pa: 996.0, reg: 292.7, non: 452.9, imfl: 1292.2 };
const q1 = { rev: 1685, ebitda: 349, pat: 230, eps: 17.14, paVol: 5.22, regVol: 4.61, vol: 9.82, pa: 970.0, reg: 289.3, non: 422.2, imfl: 1262.5 };
const yq = { rev: 1494, ebitda: 238, pat: 140, eps: 10.42, paVol: 3.89, regVol: 5.04, vol: 8.93, pa: 718.4, reg: 322.8, non: 446.5, imfl: 1047.5 };
const hs = { rev: 1686.6, ebitda: 342.3, pat: 2323 / 1.07 / 10 }; // HSIE pre-results estimates (its review, 28-Oct)
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'HSIE est.', 'Var. vs HSIE', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'P&A volume (mn cases)', a: act.paVol, e: e.paVol, c: null, y: yq.paVol, q: q1.paVol, f: 'n2' },
    { k: 'Regular volume (mn cases)', a: act.regVol, e: e.regVol, c: null, y: yq.regVol, q: q1.regVol, f: 'n2' },
    { k: 'P&A revenue (₹ cr)', a: act.pa, e: e.pa, c: null, y: yq.pa, q: q1.pa, f: 'n0' },
    { k: 'IMFL revenue (₹ cr)', a: act.imfl, e: e.imfl, c: null, y: yq.imfl, q: q1.imfl, f: 'n0' },
    { k: 'Non-IMFL revenue (₹ cr)', a: act.non, e: e.non, c: null, y: yq.non, q: q1.non, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: e.rev, c: hs.rev, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: e.ebitda, c: hs.ebitda, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(e), c: mg(hs), y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: e.pat, c: hs.pat, y: yq.pat, q: q1.pat, f: 'n0', note: 'HSIE PAT implied from its "7% ahead"' },
    { k: 'EPS (₹)', a: act.eps, e: e.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated P&L (Screener); volumes and segment revenue standalone (presentation). GAM est. = the quarterly path of the initiation's line build: P&A volume +23% YoY (what FY27E +26% needed after Q1), ₹1,862 a case; Regular 4.83 mn cases at ₹628; Non-IMFL +2%; IMFL margin 23.0%, Non-IMFL 10.5%; Q1 depreciation, 25% tax. HSIE est. = HDFC Securities' pre-results estimates as stated in its 28-Oct review (PAT implied); no published poll found.`,
  src: [SRC.ppt, SRC.scr, SRC.hsie],
};

// [name, QoQ %, YoY %] (the page labels the columns "QoQ CC / YoY CC"; Radico is domestic, so these are reported growth).
const pc = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [
    ['P&A volume (5.28 mn cases)', pc(5.28, 5.22), 35.8],
    ['  of which vodka (2.96 mn; Magic Moments)', null, 49.0],
    ['Regular & others volume (4.55 mn)', pc(4.55, 4.61), -9.7],
    ['Total own IMFL volume (9.83 mn)', 0.1, 10.1],
    ['Royalty volume (0.18 mn)', null, pc(0.18, 0.42)],
    ['Total IMFL volume incl. royalty (10.02 mn)', 0.2, 7.2],
  ],
  geos: [
    ['P&A revenue (₹996 cr)', pc(996.0, 970.0), 38.6],
    ['Regular revenue (₹293 cr)', pc(292.7, 289.3), -9.3],
    ['IMFL revenue (₹1,292 cr)', pc(1292.2, 1262.5), 23.4],
    ['Non-IMFL revenue (₹453 cr)', pc(452.9, 422.2), 1.4],
    ['P&A revenue per case (₹1,886)', pc(996.0 / 5.28, 970.0 / 5.22), pc(996.0 / 5.28, 718.4 / 3.89)],
    ['Gross revenue (₹5,583 cr, incl. excise)', pc(5582.7, 5868.7), 10.4],
  ],
  kpis: [
    ['P&A share of IMFL revenue (%)', '77.1', '76.8', 'Q2FY26 68.6%; P&A 53.7% of own volume (43.6%)'],
    ['Gross margin, standalone (%)', '48.0', '49.1', '+440 bp YoY (mix +510 bp, price +85 bp, packaging ~-155 bp); QoQ: brand mix, grain'],
    ['EBITDA margin, standalone (%)', '20.4', '20.7', '+462 bp YoY; FY27 guidance "around 20%" reiterated'],
    ['IMFL / Non-IMFL EBITDA margin (%)', '24+ / 9.5-10', '23+ / 11-11.5', 'Management estimates on the call'],
    ['Packaging inflation (₹ cr)', '~27', '~30', 'Glass, PET resin, laminates (West Asia); grain relief expected from November'],
    ['A&SP (% of IMFL revenue)', '6.6', '6.9', 'Guided 6-8%'],
    ['Net debt (₹ cr)', '175', '106', 'Gross debt ₹247 cr; term loans ₹54 cr; working-capital build (grain stock); net-cash in H2'],
    ['Vodka share of IMFL industry (%)', '6.3', '–', 'FY25 3.7%, FY26 4.5%; Magic Moments ~60% share'],
    ['Luxury revenue', 'on track', '–', 'FY26 ₹475 cr; FY27 guidance +25% in value unchanged'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Abhishek Khaitan, MD', 'We upgrade our Prestige & Above volume growth guidance to 30% and reiterate EBITDA margin guidance of around 20% for FY27.', 'ppt'],
  ['Abhishek Khaitan, MD', 'Guidance is something where you are sure of. And as far as the momentum goes, I think we are seeing great momentum, especially with the festive season on. So, I think the momentum is as strong as it was in the first half.', 'call'],
  ['Abhishek Khaitan, MD', 'In 2025, it was 3.7%; in 2026, it became 4.5%; and this quarter Q2, it is 6.3%. So, we are seeing a lot of shift ... towards the whiter spirits.', 'call'],
  ['Dilip Banthiya, ED & CFO', 'This quarter also, there has been a negative impact of Rs. 27 crores, which is approximately 155 to 160 basis points on gross margin basis ... in the new crop season, which is starting from November onwards, the prices should stabilize.', 'call'],
  ['Dilip Banthiya, ED & CFO', 'The IMFL business margins because of the luxury and the vodka being major share, it is approximately 24% plus, and non-IMFL business is around 9.5% to 10% for this quarter.', 'call'],
  ['Saket Somani, Deputy CFO', 'While, this year, we have talked about 20% margin guidance, but the margin doesn\'t plateau at that level ... margins shall continue to expand.', 'call'],
  ['Dilip Banthiya, ED & CFO', 'You can take it as the benign kind of growth from here onwards, or 1% or 2% kind of growth on Regular category.', 'call'],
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
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['P&A volume growth (%)', [26, 18, 15], AS.businessLines.pa.volumeGrowth],
    ['Regular volume growth (%)', [-6, 3, 3], AS.businessLines.reg.volumeGrowth],
    ['P&A realisation growth (%)', [1.5, 2, 2.5], AS.businessLines.pa.realisationGrowth],
    ['IMFL EBITDA margin (%)', [23, 24, 24.7], AS.segMargins.imfl],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside, rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const epsChg = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'RADICO', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Vodka keeps the P&A engine at +36%; a clear beat. EPS up 6-8%, but 49x FY28E still prices in more: SELL, TP ₹' + n0(V.tp),
  verdict: `A beat on every line: revenue ${pc(act.rev, e.rev)}% and EBITDA ${pc(act.ebitda, e.ebitda)}% above our path, PAT ₹${act.pat} cr (+66% YoY). We raise FY27-29E EPS by ${epsChg(0)}-${epsChg(2)}% and the target by ${r1((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(up))}% above it: SELL retained.`,
  takeaways: [
    `P&A volume +35.8% to 5.28 mn cases (our path +23%), vodka +49% to 2.96 mn and non-vodka P&A ~+20%; P&A revenue +38.6% to ₹996 cr at ₹1,886 a case (+2.2% QoQ, ~85 bp of price). Regular −9.7% on the Andhra/Maharashtra base. Revenue ₹${n0(act.rev)} cr, +16.8% YoY, 6% above our path and 3.5% above HSIE.`,
    `EBITDA ₹${act.ebitda} cr (+50% YoY), margin ${r1(mg(act))}% vs our ${r1(mg(e))}%: IMFL "24% plus" (Q1 23% plus) despite ~₹27 cr of packaging inflation; gross margin 48.0% (−109 bp QoQ on mix and grain). PAT ₹${act.pat} cr, ${pc(act.pat, e.pat)}% above our path.`,
    'Guidance raised for the second time: FY27 P&A volume +30% (was "over 25%", originally 20%); EBITDA margin "around 20%" kept, with margins said not to plateau. Net debt ₹175 cr after a deliberate grain-stock build; net cash in H2.',
    `What changed: FY27E P&A volume to +31% (was +26%), FY28-29E +20% / +16%; IMFL margin +50 bp a year. EPS FY28E ₹${r1(ne[1])} (was ₹${r1(oe[1])}). The 35x Sep-28E P/E is unchanged: the beat is in the earnings, and the stock already trades at ${r1(M.price.last / ne[1])}x FY28E.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter strengthens the operating thesis we set out at initiation (premiumisation, vodka, state reforms) and weakens nothing in it: P&A growth did not slow from Q1 despite a 22% base, Maharashtra P&A is back in growth, Karnataka P&A more than doubled and Tamil Nadu is opening. Margins held above 20% through two quarters of packaging inflation, helped by mix and by grain bought ahead.',
    `We therefore raise volumes and margins. FY27E P&A volume +31% (H2 needs +27%, a shade above the +25% implied by the 30% guide), then +20% and +16%; realisation +2.5% this year. Regular falls 8% in FY27E and grows 2% after (management: "1% or 2%"). IMFL margin 23.5% / 24.5% / 25.2%; consolidated EBITDA margin ${F.ebitda.map((v, i) => r1(v / F.sales[i] * 100)).join('% / ')}%. EPS rises ${epsChg(0)}% / ${epsChg(1)}% / ${epsChg(2)}% to ₹${ne.map(r1).join(' / ₹')}.`,
    `Why still SELL: our disagreement with the market is on the multiple, not the delivery. ₹${n0(M.price.last)} is ${r1(M.price.last / ne[1])}x our FY28E and ${r1(M.price.last / ne[2])}x FY29E EPS, near Radico's own 48.5x five-year median forward P/E at a time when the consumer set has de-rated ~28% against its medians. HSIE (BUY, ₹5,300 at 55x) and the other brokers pay a premium to history; we do not. Near-term watch-points: the DRI review of bulk-Scotch imports under the UK FTA (management: compliant, no impact expected) and H2 glass and grain costs.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `Method and multiple unchanged: 35x Sep-28E EPS (Radico's own five-year median forward P/E of 48.5x less the consumer set's 28% de-rating, set at initiation); four weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(up))}% below the 29-Oct-2026 close of ₹${n0(M.price.last)}. The stock fell 3.6% on 28-Oct (₹4,290 to ₹4,135) and recovered to ₹4,235 on 29-Oct.`,
    scen: [['Bear', SC.bear.tp, `${pe.multiple?.bear || 31}x: vodka competition, P&A growth halves, margin back to 18-19%`], ['Base', V.tp, '35x Sep-28E'], ['Bull', SC.bull.tp, `${pe.multiple?.bull || 39}x: P&A +25%+ into FY28, luxury doubles, benign grain and glass`]],
  },
  risks: [
    'Upside risk to our SELL: growth keeps outrunning guidance (vodka shift, Tamil Nadu and Karnataka reforms) and the market keeps paying 50-60x.',
    'Input costs: grain (ENA) and glass/PET; Q1-Q2 absorbed ~₹57 cr of packaging inflation; state price approvals lag (cycle starts November, most policies in February).',
    'Regulation: the DRI review of bulk-Scotch imports under the UK FTA (duty 150% to 75%); state excise and route-to-market changes (Maharashtra MML, Andhra, Telangana pricing).',
    'Competition in flavoured vodka as larger players enter; UK FTA making bottled-in-origin Scotch 8-10% cheaper.',
    'Working capital: the H1 grain-stock build must unwind in H2 as guided.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the 27-Oct-2026 results and earnings presentation, the 28-Oct-2026 earnings call, HDFC Securities\' 28-Oct-2026 review, and the 29-Oct closing price (Screener.in daily series). Quotes are from the 28-Oct-2026 call as held.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`RADICO Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(e.rev)} EBITDA ${Math.round(e.ebitda)} PAT ${Math.round(e.pat)} EPS ${e.eps.toFixed(2)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS new ${ne.map(r1)} old ${oe.map(r1)}`);

// SRF Q2FY27 results update (dated 22-Oct-2026, the trading day after the 21-Oct-2026 results, released in market hours).
// Writes data/raw/SRF/research/updates/Q2FY27.json, read by public/update.html. New estimates/target/scenarios come from
// data/models/SRF.json; old estimates are the initiation's (history.json). Usage: node src/model.js SRF && node tools/authoring/SRF.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SRF', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SRF.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-22';
if (M.meta.asOf !== DATE) throw new Error(`SRF model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 22-Oct-2026).
const SRC = {
  ppt: { t: 'SRF Q2FY27 investor presentation, 21-Oct-2026 (BSE filing): segment revenue and operational EBIT', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/4bee2b6e-7ffa-4632-a371-ecd145b00ffa.pdf' },
  call: { t: 'SRF Q2 & H1 FY27 earnings call, 22-Oct-2026 (transcript on srf.com)', url: 'https://www.srf.com/storage/files/earning-calls/1793166072.pdf' },
  ux: { t: 'Upstox, "SRF Q2 results", 21-Oct-2026 17:31 IST (results and 21-Oct close)', url: 'https://upstox.com/news/market-news/earnings/srf-q2-results-net-profit-jumps-31-yo-y-to-509-crore-ebit-soars-26-check-numbers/article-202168/' },
  pl: { t: 'Prabhudas Lilladher Q2FY27 result update, 22-Oct-2026 (HOLD, TP ₹2,349; revenue estimate ₹4,413 cr), via Investment Guru India', url: 'https://investmentguruindia.com/newsdetail/hold-srf-ltd-for-the-target-rs-2-349-by-prabhudas-liladhar-ltd640931' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income) and daily closes', url: 'https://www.screener.in/company/SRF/consolidated/' },
};

// Actuals (₹ cr). Segment EBIT from the presentation; EBITDA, PAT, EPS from Screener (reported basis, after forex hedge losses).
const act = { rev: 4904.2, ebitda: 946, pat: 509.1, eps: 17.18, segEbit: 816.0, chem: 2079.5, chemEbit: 527.8, pack: 2122.4, packEbit: 206.2, text: 595.1, textEbit: 72.3, oth: 107.2, othEbit: 9.7 };
const q1 = { rev: 5033.3, ebitda: 1237, pat: 758.9, eps: 25.6, segEbit: 1116.1, chem: 2314.9, chemEbit: 638.4, pack: 2016.7, packEbit: 349.7, text: 596.8, textEbit: 107.8, oth: 104.9, othEbit: 20.2 };
const ly = { rev: 3640.2, ebitda: 774, pat: 388.2, eps: 13.1, segEbit: 650.0, chem: 1666.9, chemEbit: 481.3, pack: 1408.1, packEbit: 118.9, text: 474.3, textEbit: 42.3, oth: 90.8, othEbit: 7.5 };

// GAM's implied Q2 estimate = the initiation path (assumptions _why / _marginWhy): Q2-Q4 YoY growth chemicals +16.9%
// (FY27E +19% less Q1), films +10%, textiles +8%, others +10%; segment EBITDA margins 33.5% / 12.5% / 14% / 15%;
// segment D&A = FY26 segment D&A ÷ 4 × 1.06 (H1FY27 run-rate): ₹136 / 67 / 16 / 3 cr; unallocated (FY27E ₹200 cr less
// Q1's ₹102 cr) ÷ 3 = ₹33 cr; group D&A ₹226 cr, other income ₹29 cr, interest ₹70 cr, tax 24.5%.
const dep = { chem: 511.28 / 4 * 1.06, pack: 251.32 / 4 * 1.06, text: 61.16 / 4 * 1.06, oth: 3 };
const est = { chem: ly.chem * ((7778.97 * 1.19 - q1.chem) / (7778.97 - 1838.9)), pack: ly.pack * 1.10, text: ly.text * 1.08, oth: ly.oth * 1.10 };
const sEb = { chem: est.chem * 0.335, pack: est.pack * 0.125, text: est.text * 0.14, oth: est.oth * 0.15 };
for (const k of ['chem', 'pack', 'text', 'oth']) est[k + 'Ebit'] = sEb[k] - dep[k];
est.rev = est.chem + est.pack + est.text + est.oth;
est.segEbit = est.chemEbit + est.packEbit + est.textEbit + est.othEbit;
est.ebitda = sEb.chem + sEb.pack + sEb.text + sEb.oth - 33;
est.pat = (est.ebitda - 226 + 29 - 70) * 0.755; est.eps = est.pat / sh;
const mg = (o, k = 'ebitda') => o[k] / o.rev * 100;
const sm = (o, s) => o[s + 'Ebit'] / o[s] * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: 4413, note: 'Consensus = Prabhudas Lilladher estimate', y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Chemicals revenue (₹ cr)', a: act.chem, e: est.chem, c: null, y: ly.chem, q: q1.chem, f: 'n0' },
    { k: 'Films & Foil revenue (₹ cr)', a: act.pack, e: est.pack, c: null, y: ly.pack, q: q1.pack, f: 'n0' },
    { k: 'Segment EBIT (₹ cr)', a: act.segEbit, e: est.segEbit, c: null, y: ly.segEbit, q: q1.segEbit, f: 'n0' },
    { k: 'Chemicals EBIT margin (%)', a: sm(act, 'chem'), e: sm(est, 'chem'), c: null, y: sm(ly, 'chem'), q: sm(q1, 'chem'), f: 'pct', bp: true },
    { k: 'Films & Foil EBIT margin (%)', a: sm(act, 'pack'), e: sm(est, 'pack'), c: null, y: sm(ly, 'pack'), q: sm(q1, 'pack'), f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: Q2-Q4 YoY growth of 16.9% in Chemicals (FY27E +19% less Q1), 10% in Films & Foil, 8% in Textiles; segment EBITDA margins 33.5% / 12.5% / 14%, less FY26-run-rate segment D&A; ₹33 cr unallocated costs; ₹226 cr D&A, ₹29 cr other income, ₹70 cr interest, 24.5% tax. EBITDA is Screener\'s (after the ₹63 cr forex hedge loss). Consensus revenue = Prabhudas Lilladher\'s estimate (22-Oct note); no wider pre-results poll was found.',
  src: [SRC.ppt, SRC.scr, SRC.ux, SRC.pl],
};

const pc = (a, b) => r1((a / b - 1) * 100);
const ops = {
  // The page's table headers read "Industry vertical / Geography, QoQ CC / YoY CC" (an IT template): here they are
  // segment revenue (left) and segment operational EBIT (right), plain QoQ / YoY growth in ₹.
  verticals: [['Chemicals revenue', pc(act.chem, q1.chem), pc(act.chem, ly.chem)], ['Performance Films & Foil revenue', pc(act.pack, q1.pack), pc(act.pack, ly.pack)], ['Technical Textiles revenue', pc(act.text, q1.text), pc(act.text, ly.text)], ['Others (coated fabrics) revenue', pc(act.oth, q1.oth), pc(act.oth, ly.oth)], ['Consolidated revenue', pc(act.rev, q1.rev), pc(act.rev, ly.rev)]],
  geos: [['Chemicals EBIT', pc(act.chemEbit, q1.chemEbit), pc(act.chemEbit, ly.chemEbit)], ['Films & Foil EBIT', pc(act.packEbit, q1.packEbit), pc(act.packEbit, ly.packEbit)], ['Technical Textiles EBIT', pc(act.textEbit, q1.textEbit), pc(act.textEbit, ly.textEbit)], ['Others EBIT', pc(act.othEbit, q1.othEbit), pc(act.othEbit, ly.othEbit)], ['Segment EBIT (total)', pc(act.segEbit, q1.segEbit), pc(act.segEbit, ly.segEbit)]],
  kpis: [
    ['Tables above', 'QoQ / YoY', '', 'Left: segment revenue; right: segment operational EBIT; growth in ₹ (not constant currency)'],
    ['Chemicals EBIT margin (%)', r1(sm(act, 'chem')).toFixed(1), r1(sm(q1, 'chem')).toFixed(1), 'Q2FY26 28.9%; raw-material, freight and fuel costs only partly passed on'],
    ['Films & Foil EBIT margin (%)', r1(sm(act, 'pack')).toFixed(1), r1(sm(q1, 'pack')).toFixed(1), 'Q1 inventory gains faded; Q2FY26 8.4%'],
    ['Technical Textiles EBIT margin (%)', r1(sm(act, 'text')).toFixed(1), r1(sm(q1, 'text')).toFixed(1), 'Record belting exports; Q2FY26 8.9%'],
    ['Chemicals share of segment EBIT (%)', r1(act.chemEbit / act.segEbit * 100).toFixed(1), r1(q1.chemEbit / q1.segEbit * 100).toFixed(1), 'Q2FY26 74.0%'],
    ['Forex hedge loss (₹ cr)', '63', '102', 'Below segment EBIT; fourth quarter running'],
    ['Depreciation (₹ cr)', '229', '223', 'Interest ₹71 cr (Q1 ₹69 cr)'],
    ['H1FY27 revenue / PAT (₹ cr)', '9,937 / 1,268', '7,459 / 820 (H1FY26)', '+33% / +55% YoY'],
    ['New capex approved', '₹600 cr', '', 'Battery-grade and high-end aluminium foil, 12,000 tpa, Jetapur (MP); phase 1 ₹300 cr in ~23 months'],
  ],
  src: [SRC.ppt, SRC.call, SRC.scr],
};

const quotes = [
  ['Samir Kashyap, President & CFO', 'With a strong H1 performance delivered, we remain confident to reiterate that we expect to deliver towards the higher end of the stated guidance for FY27.', 'call'],
  ['Samir Kashyap, President & CFO', 'I can only tell you prices have stayed firm on the ref gas side. Volumes on specialty continue to hold versus kind of where we saw Q1 at.', 'call'],
  ['Samir Kashyap, President & CFO', 'As we walk into the second half of the year, I feel reasonably confident that we\'ll see significant growth in specialty revenues driven by better volumes between H2 and H1.', 'call'],
  ['Samir Kashyap, President & CFO', 'A lot more done on the operational efficiency side around the specialty business has helped offset a reasonably large part of the increases, but not entirely.', 'call'],
  ['Samir Kashyap, President & CFO', 'If input prices continue to go crazy, how much of that can get passed through is still a question mark.', 'call'],
  ['Samir Kashyap, President & CFO', 'Elevated raw material prices in the quarter led to a moderation in inventory-related benefits compared with the previous quarter.', 'call'],
  ['Samir Kashyap, President & CFO', 'The HFO project is on track for commissioning in Q4 FY28.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const segOf = (k) => F.seg.find(s => s.key === k) || {};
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
    ['Chemicals revenue growth (%)', [19, 12, 16], [20, 12, 16]],
    ['Chemicals EBITDA margin (%)', [33.5, 32.5, 33.5], [32.8, 32, 33]],
    ['Films & Foil revenue growth (%)', [18, 3, 8], [30, -2, 8]],
    ['Films & Foil EBITDA margin (%)', [14.9, 13.5, 14], [14.6, 13.5, 14]],
    ['Textiles revenue growth (%)', [13, 5, 5], [18, 5, 5]],
    ['Unallocated costs incl. hedge losses (₹ cr)', [200, 150, 160], [280, 200, 210]],
  ],
};
void segOf;

const sotp = V.blend.methods.find(m => m.key === 'sotp'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const upside = V.upside;
const out = {
  symbol: 'SRF', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-21', price: M.price.last, priceDate: M.price.lastDate,
  rating: upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Films carry the quarter as chemical margins slip; target trimmed 1.5%, the 6% fall in the stock lifts us to BUY',
  verdict: `Ahead of our path on revenue and PAT (Films & Foil +51%), but Chemicals EBIT margin fell to 25.4%. We trim FY27-29E EPS by up to 0.5% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock offers ${Math.round(upside)}% upside: BUY (was HOLD).`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+35% YoY, −3% QoQ), 19% above our path; PAT ₹${n0(act.pat)} cr (+31% YoY, −33% QoQ), ${Math.round((act.pat / est.pat - 1) * 100)}% above our ₹${n0(est.pat)} cr. Revenue was also 11% above Prabhudas Lilladher's ₹4,413 cr; the stock fell 5.2% on 21-Oct as chemical margins disappointed.`,
    `Chemicals: revenue ₹${n0(act.chem)} cr (+25% YoY) on higher HFC volumes and firm refrigerant prices, but EBIT margin 25.4% (Q1 27.6%, Q2FY26 28.9%) as raw-material, freight and fuel costs were only partly passed on. Management expects FY27 growth at the higher end of 15-20% and a stronger H2 in specialty.`,
    `Films & Foil was the surprise: revenue +51% YoY (+5% QoQ) after Q1's panic buying, EBIT ₹${n0(act.packEbit)} cr (9.7% margin, Q1 17.3%) as inventory gains faded. Textiles +25% with a 12.1% margin.`,
    'What changed: higher FY27E revenue (Films +30%, was +18%), lower Chemicals margins (−50 to −70 bp) and ₹50-80 cr a year more for recurring hedge losses largely offset each other; EPS barely moves. The ₹600 cr battery-foil plant adds to capex. SOTP multiples unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that refrigerants carry the earnings while specialty chemicals and films normalise. Q2 bent that: refrigerants held up (volumes, new markets, firm prices), specialty volumes were steady but margins were squeezed by input and freight costs, and films, which we expected to fade after Q1, grew 51% YoY. The quality of the beat is lower than the headline: most of it came from the lowest-multiple business (7x EV/EBITDA).',
    'Chemicals margin is the debate. Segment EBIT margin of 25.4% is the lowest since Q3FY25 and management would not commit to a return to 28-30% (pass-through "a question mark" if input prices keep rising). We now model 32.8% / 32.0% / 33.0% EBITDA margins for FY27-29E (−70 / −50 / −50 bp) and keep growth at 20% / 12% / 16% (FY27E +1 pt, on the guidance upgrade). HFOs (Q4FY28) and PVDF (Q3FY27) are on schedule.',
    'Films: H1 revenue ₹4,139 cr is already 72% of FY26. We assume H2 +15% YoY at ~12% EBITDA (FY27E +30%), then a 2% fall in FY28E as prices normalise. Hedge losses have recurred for four quarters, so unallocated costs rise to ₹280 / 200 / 210 cr. Net effect: FY27E EBITDA −0.3%, FY28E −0.3%, FY29E −0.2%; the target falls 1.5% because Chemicals, at 21x, carries a lower Sep-28E EBITDA.',
  ],
  valuation: {
    rows: [
      ['Sum of the parts (primary)', 'Sep-28E EBITDA: Chemicals 21x, Films & Foil 7x, Textiles 6x, Others 6x; less corporate costs (17x) and Sep-27E net debt', Math.round(sotp.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiples (segment EV/EBITDA on Sep-28E, set at initiation from peers and SRF's own history); the quarter changes the earnings mix, not the evidence for the multiples. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(upside)}% above the 22-Oct-2026 close of ₹${n0(M.price.last)}: just over the 15% BUY threshold, so the upgrade comes from the price (down 6% since 30-Sep), not from better numbers. Prabhudas Lilladher moved to HOLD with a ₹2,349 target on 22-Oct; our target is higher mainly because we value Chemicals at 21x against PL's 18x (on FY28-29E EBITDA).`,
    scen: [['Bear', SC.bear.tp, 'HFC prices fall in the 2027 free year, specialty stays under Chinese pressure, films margins revert; Chemicals 16x'], ['Base', V.tp, 'SOTP on Sep-28E EBITDA'], ['Bull', SC.bull.tp, 'Refrigerant prices hold, specialty recovers, HFOs and fluoropolymers on time; Chemicals 25x']],
  },
  risks: [
    'Input, freight and fuel costs keep rising and specialty pass-through stays partial: each 100 bp of Chemicals EBITDA margin ≈ 3% of FY28E EPS.',
    'Refrigerant prices soften in calendar 2027 as new capacity sells before India\'s HFC quotas; US demand stays soft.',
    'Films & Foil: H1 strength reverses faster than we assume (Middle East supply returns, Chinese/Indian BOPET capacity).',
    'Forex hedge losses on long-dated export hedges continue (₹63-126 cr a quarter in the last four).',
    'Capex execution: HFO (Q4FY28), PVDF, Chemours FEP/FKM and the new ₹600 cr battery-foil plant; net debt rises.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 22-Oct-2026: the 21-Oct-2026 results and investor presentation (BSE), the 22-Oct earnings call, results-day news and broker notes of 22-Oct, and the 22-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`SRF Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} segEBIT ${Math.round(est.segEbit)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.pat}`);
console.log('EPS chg', ne.map((v, i) => r1((v / oe[i] - 1) * 100)), 'EBITDA chg', F.ebitda.map((v, i) => r1((v / old.ebitda[i] - 1) * 100)), 'sotp', Math.round(sotp.value), 'pe', Math.round(pe.value), 'dcf', Math.round(dcf.value));

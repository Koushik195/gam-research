// Oil India Q2FY27 results update (dated 13-Nov-2026, the trading day after the 12-Nov-2026 board meeting).
// Writes data/raw/OIL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come from
// data/models/OIL.json; old estimates from history.json (the initiation). Drivers revised by OIL.update-Q2FY27.assump.js.
// Usage: node src/model.js OIL && node tools/authoring/OIL.update-Q2FY27.js && node src/model.js OIL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'OIL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'OIL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const OLD = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8'));
const DATE = '2026-11-13';
if (M.meta.asOf !== DATE) throw new Error(`OIL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 13-Nov-2026 close). Oil India's results filing was reported on 12-Nov-2026; the analyst call
// was held on 13-Nov-2026 (we use the call notes in PL's same-day report and Sovrenn's summary: paraphrase, not verbatim).
const SRC = {
  pr: { t: 'Oil India Q2FY27 results and press release, 12-Nov-2026, as reported by PSU Watch (12-Nov-2026, 14:03 IST)', url: 'https://psuwatch.com/newsupdates/oil-india-q2-standalone-profit-more-than-doubles-to-rs-2259-crore-on-higher-production-crude-realisations' },
  im: { t: 'Indian Masterminds, 12-Nov-2026 (consolidated PAT, NRL throughput and GRM)', url: 'https://indianmasterminds.com/news/oil-india-q2-fy27-results-net-profit-crude-oil-production-growth-249878/' },
  call: { t: 'Oil India Q2FY27 analyst call, 13-Nov-2026 (summary, not verbatim; via Sovrenn and PL call notes)', url: 'https://www.sovrenn.com/concall-summary/oil-india/oil-india-q2-fy27-concall-4-05-mmt-production-run-rate-outlook' },
  pl: { t: 'Prabhudas Lilladher, Oil India Q2FY27 result update, 13-Nov-2026 (volumes, realisations, call notes, Bloomberg consensus)', url: 'https://www.plindia.com/ResReport/OINL-13-11-26-PL.pdf' },
  scr: { t: 'Screener.in quarterly results (standalone) and prices', url: 'https://www.screener.in/company/OIL/' },
};

// GAM Q2 estimate = the initiation's FY27E price x volume build run for one quarter (assumptions 'build', 30-Sep-2026):
// crude 0.945 MMT sold (3.78/4) at US$88.6/bbl (EIA ~US$90 Brent for 2H2026 less the ~US$1.4 discount), Rs95/US$, gas 0.65 BCM
// at US$7.2/mmBtu, Rs250 cr other operating revenue, royalty 13.45%, GST 18% on royalty, cess 17.15%; a quarter of FY27E opex
// (Rs1,500 cr), write-offs (Rs650 cr) and other costs (Rs112.5 cr). Below EBITDA: a quarter of FY27E depreciation (Rs641 cr),
// other income (Rs537.5 cr) and interest (Rs250 cr); tax 22.03%.
const b = OLD.assumptions ? OLD.assumptions.build.base : AS.build.base;
const crude = b.crudeRev * (0.945 / b.crudeSoldMmt) * (88.6 / b.realUsd) * (95 / b.inrUsd), gas = b.gasRev * (0.65 / b.gasSoldBcm) * (7.2 / b.gasUsd) * (95 / b.inrUsd);
const roy = (crude + gas) * 0.1345, erev = crude + gas + 250 - roy * 0.18, eebitda = erev - crude * 0.1715 - roy - 5 - 1500 - 650 - 112.5;
const epbt = eebitda - 641 + 537.5 - 250, est = { rev: erev, ebitda: eebitda, wo: 650, oi: 537.5, pbt: epbt, pat: epbt * (1 - 0.2203) };
est.eps = est.pat / sh;
const act = { rev: 8071, ebitda: 3001, wo: 1480, oi: 845, pbt: 2867, pat: 2259, eps: 13.89 };
const q1 = { rev: 7958, ebitda: 4084, wo: 250, oi: 521, pbt: 3742, pat: 2870, eps: 17.65 };
const ly = { rev: 5457, ebitda: 1325, wo: 980, oi: 831, pbt: 1318, pat: 1044, eps: 6.42 };
const cons = { rev: 7740, ebitda: 3850, pat: 2600 };
const mg = o => o.ebitda / o.rev * 100, pre = o => o.ebitda + o.wo;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(cons), y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Exploration write-offs (₹ cr)', a: act.wo, e: null, c: null, y: ly.wo, q: q1.wo, f: 'n0' },
    { k: 'EBITDA before write-offs (₹ cr)', a: pre(act), e: pre(est), c: null, y: pre(ly), q: pre(q1), f: 'n0' },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: cons.pat / sh, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'Standalone. GAM est. = the initiation\'s FY27E price × volume build run for one quarter (crude 0.945 MMT sold at US$88.6/bbl, ₹95/US$, gas 0.65 BCM at US$7.2/mmBtu, a quarter of FY27E costs incl. ₹650 cr of write-offs, so the write-off line is ₹830 cr above our path). About ₹240 cr of the revenue beat is the build\'s calibration (FY26 revenue was net of the GST-on-royalty provision), not the quarter. Write-offs and provisions per PL (Q2FY26 ~₹980 cr). Consensus = Bloomberg, via PL.',
  src: [SRC.pr, SRC.scr, SRC.pl],
};

// ops tables (headed for IT on the page; used here for volumes and prices): [label, QoQ %, YoY %]
const ops = {
  verticals: [
    ['Crude production (1.021 MMT)', 7.5, 20.4],
    ['Crude sales (~0.98 MMT)', 7.0, 18.4],
    ['Gas production (~0.8 BCM)', 3.8, -2.2],
    ['Gas sales (~0.66 BCM)', 6.5, -1.7],
    ['NRL throughput (803 TMT)', 1.5, 6.6],
  ],
  geos: [
    ['Crude realisation (US$92.24/bbl)', -6.6, 35.3],
    ['Gas realisation (US$7.2/mmBtu)', 0.0, 6.0],
    ['NRL GRM (US$20.7/bbl)', -42.5, null],
    ['Standalone revenue (₹8,071 cr)', 1.4, 47.9],
    ['Standalone PAT (₹2,259 cr)', -21.3, 116.4],
  ],
  kpis: [
    ['Peak crude output (t/day)', '11,300', '—', '29-Sep-2026, a decade high (87,051 bbl/day); previous record 11,017 t/day on 3-Aug-2026'],
    ['Wells drilled, H1FY27', '42', '—', '16 exploratory, 26 development; target 100 in FY27 (highest-ever half)'],
    ['Write-offs and provisions (₹ cr)', '1,480', '250', 'Andaman Vijayapuram wells (VJ-1 ~₹1,400 cr, VJ-2 ~₹950 cr)'],
    ['Consolidated PAT (₹ cr)', '2,521', '4,027', '+53% YoY; H1 ₹6,548 cr (+77%)'],
    ['NRL GRM, H1 (US$/bbl)', '28.24', '7.73 (H1FY26)', 'Q2 US$20.7 incl. US$5.8 inventory gain; NRL PAT ~₹700 cr'],
    ['Upstream capex, H1 (₹ cr)', '~6,000', '—', 'FY27 guidance raised to ₹13,500-14,000 cr (budget ₹8,600 cr)'],
    ['Interim dividend (₹/share)', '7.00', '—', 'Q2FY26: ₹3.50'],
  ],
  src: [SRC.pr, SRC.im, SRC.pl, SRC.call],
};

const quotes = [
  ['Abhijit Majumdar, Director (Finance) (summary, not verbatim)', 'Oil India is confident of reaching a 4 MMT annual run rate of crude by March 2027, and of growing 2-3% a year after that (4.2-4.3 MMT).', 'call'],
  ['Management, analyst call (summary, not verbatim)', 'Gas growth is constrained by pipeline connectivity: the interconnection is physically complete this month with flow by end-January; full evacuation should be resolved in 18-20 months.', 'call'],
  ['Management, analyst call (summary, not verbatim)', 'Q2 write-offs of ~₹1,480 cr include ~₹950 cr for the second Andaman well; the normal run rate is ₹700-800 cr a quarter. A third well could add ₹850-900 cr, depending on new 3D seismic.', 'pl'],
  ['Management, analyst call (summary, not verbatim)', 'FY27 upstream capex is targeted at ₹13,500-14,000 cr: surveys ~₹1,200 cr, drilling ~₹4,000 cr, capital equipment ~₹4,500 cr.', 'pl'],
  ['NRL management, analyst call (summary, not verbatim)', 'GRM fell QoQ as product FOB prices dropped more than crude; the 6 MMTPA expansion completes by March 2027 and should run at 50-60% from Q3FY28 and 100% during FY29.', 'pl'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OB = { crude: [3.78, 3.91, 4.0], real: [89.1, 68.1, 68.6], gas: [2.6, 3.18, 3.9], wo: [2600, 2800, 2800] }, NB = AS.build;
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
    ['Crude sold (MMT)', OB.crude, NB.crudeSoldMmt],
    ['Crude realisation (US$/bbl)', OB.real, NB.realUsd],
    ['Gas sold (BCM)', OB.gas, NB.gasSoldBcm],
    ['Write-offs (₹ \'00 cr)', OB.wo.map(v => v / 100), NB.explorationWo.map(v => v / 100)],
  ],
};

const P = AS.valuation.parts, ps = v => Math.round(v / sh);
const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = Math.round(V.upside);
const out = {
  symbol: 'OIL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-12', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Record crude output, an Andaman write-off and slower gas: FY27E up, FY28-29E roughly flat; HOLD retained',
  verdict: `PAT ₹${n0(act.pat)} cr, 4% above our path (₹${n0(est.pat)} cr) but 13% below the Bloomberg consensus as ₹1,480 cr of write-offs hit EBITDA. We raise FY27E EPS ${Math.round((ne[0] / oe[0] - 1) * 100)}% and nudge the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)}, ${up}% upside: HOLD.`,
  takeaways: [
    `Volumes are the good news: crude production 1.021 MMT (+20% YoY, +7.5% QoQ) and a decade-high 11,300 t/day on 29-Sep; realisation US$92.24/bbl (+35% YoY, −6.6% QoQ). Revenue ₹${n0(act.rev)} cr (+48% YoY) beat our ₹${n0(est.rev)} cr and the street's ₹7,740 cr.`,
    `EBITDA ₹${n0(act.ebitda)} cr (37.2% margin) missed our ₹${n0(est.ebitda)} cr and Bloomberg's ₹3,850 cr only because of ₹1,480 cr of write-offs, mostly the second Andaman well (~₹950 cr). Before write-offs EBITDA was ₹${n0(pre(act))} cr, ${Math.round((pre(act) / pre(est) - 1) * 100)}% above our path.`,
    'Gas is the weak spot: ~0.8 BCM a quarter (−2% YoY) and growth now waits 18-20 months for evacuation. NRL GRM fell to US$20.7/bbl (Q1 US$36.0); the expansion slips to a Q3FY28 start at 50-60%.',
    `What changed: crude 4.0 MMT in FY27 (was 3.9), gas FY28-29E cut by 10-13%, write-offs ₹3,300 cr in FY27E (was ₹2,600 cr), capex raised. FY27E EPS ₹${r1(ne[0])} (was ₹${r1(oe[0])}); FY28-29E within ±2%. Same SOTP and 6.5x core P/E.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the initiation\'s volume case for crude: the mature fields are responding to the drilling programme (42 wells in H1, 100 targeted for FY27) and management now speaks of 4 MMT in FY27 with 2-3% a year after. We take 4.0 / 4.15 / 4.25 MMT of production. On price we only replace Q2 with the actual (US$92.24 vs our ~US$88.6); the deck for H2 and FY28-29E is unchanged at the initiation\'s EIA-based path, well below PL\'s new US$93.3 / 78.8.',
    'Gas is where we were too early. Our initiation had 3.8 BCM of production in FY28 on the DNPL-IGGL link and the Duliajan feeder; management now puts full evacuation 18-20 months away. We cut FY28E/FY29E gas production to 3.4 / 4.0 BCM (was 3.8 / 4.6). Andaman remains the swing cost: two wells written off (~₹2,350 cr together), a third at risk; we raise FY27E write-offs to ₹3,300 cr.',
    'We also fix a calibration gap: our FY26-based build carried revenue net of the GST-on-royalty provision and ran ~₹240 cr a quarter below reported revenue in H1, so we add ₹950 cr a year to other operating revenue. With higher interest (rupee on the Mozambique loan) and capex (guidance up to ₹13,500-14,000 cr), FY27E PAT rises 6% and FY28-29E PAT moves +2% / −2%. NRL: the expansion is slower (FY28E throughput 4.4 MMT, was 5.0), partly offset by a higher Indian Oil price (₹144.04 vs ₹134.93).',
  ],
  valuation: {
    rows: [
      ['Core standalone business', P[0].metricLabel, ps(P[0].adj.base)],
      ['Indian Oil 5.16% stake less 20%', `${P[1].metricLabel}; less 20%`, ps(P[1].adj.base + P[2].adj.base)],
      ['Numaligarh Refinery (69.63%)', P[3].metricLabel, ps(P[3].adj.base)],
      ['Mozambique and other holdings', 'Mozambique ₹50.5/share (BOB/MOSL midpoint); others at cost', ps(P[4].adj.base + P[5].adj.base)],
      ['Sum of the parts (target)', 'Rounded to ₹5', V.tp],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E standalone EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `Method and multiples unchanged: SOTP with the core business at 6.5x Sep-28E core profit (Oil India's own forward P/E to 30-Sep-2026 times the sector move), Indian Oil marked at the 13-Nov close less 20%, NRL on the listed refiners' P/B. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}): a lower core value (gas) and NRL book are offset by the Indian Oil mark. At the 13-Nov-2026 close of ₹${n0(M.price.last)} the upside is ${up}%: HOLD. PL (13-Nov) has ₹494 on 9x Sep-28E.`,
    scen: [['Bear', SC.bear.tp, 'Brent ~US$60 or a windfall tax; gas stuck; NRL ramp slips; 4x core'], ['Base', V.tp, '6.5x Sep-28E core + holdings'], ['Bull', SC.bull.tp, 'Brent ~US$80; 4.2 MMT and 5 BCM by FY29; 10.5x core']],
  },
  risks: [
    'Oil price: each US$5/bbl on realisation moves FY28E EPS by roughly 10%; the H2 deck (~US$84.5) is below the Q2 actual.',
    'More Andaman write-offs (a third well ~₹850-900 cr) and a bigger FY27 drilling budget.',
    'Gas evacuation delays beyond 18-20 months; APM ceiling of US$7.00-7.25/mmBtu.',
    'Return of a windfall tax (SAED) if crude stays above US$90.',
    'NRL: GRM normalisation, expansion and the Paradip-Numaligarh pipeline slipping past March 2027, ~₹20,500 cr of debt drawn.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 13-Nov-2026: the 12-Nov-2026 results and press release, the 13-Nov-2026 analyst call (summaries), PL\'s 13-Nov result update (Bloomberg consensus) and the 13-Nov closing price (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`OIL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} ebitda ${Math.round(est.ebitda)} pat ${Math.round(est.pat)} vs act ${act.pat}; EPS old ${oe.map(r1)} new ${ne.map(r1)}`);

// ONGC Q2FY27 results update (dated 6-Nov-2026, the trading day after the 5-Nov-2026 board meeting; analyst call 6-Nov-2026).
// Writes data/raw/ONGC/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come from
// data/models/ONGC.json; old estimates are the initiation's (history.json). Standalone basis (as the initiation).
// Usage: node src/model.js ONGC && node tools/authoring/ONGC.update-Q2FY27.sync.js && node src/model.js ONGC &&
//        node tools/authoring/ONGC.update-Q2FY27.js && node src/model.js ONGC
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ONGC', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ONGC.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`ONGC model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = 1257.99;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 6-Nov-2026). ongcindia.com refused the automated fetch (connection reset), so the
// call is cited from a same-day call summary; the transcript itself was filed with the exchanges on 12-Nov-2026.
const SRC = {
  pr: { t: 'ONGC press release, Q2FY27 results, 5-Nov-2026 (BSE filing)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/a36a045d-1511-4c00-9282-58625ffa5c06.pdf' },
  call: { t: 'ONGC Q2FY27 analyst and investor call, 6-Nov-2026 (audio filed with BSE the same day); as summarised by Cofacto/CompoundingAI', url: 'https://compoundingai.in/market-news/ongc-q2-fy27-earnings-call' },
  prev: { t: 'Q2FY27 broker previews (Elara, JM Financial, HDFC Securities), via Multibagg, 5-Nov-2026', url: 'https://www.multibagg.ai/market-pulse/articles/ongc-q2-fy27-preview-cmw3jq33c0005c42r2iesgezd' },
  scr: { t: 'Screener.in quarterly results (standalone; EBITDA = operating profit, after exploration write-offs)', url: 'https://www.screener.in/company/ONGC/' },
  eia: { t: 'US EIA Short-Term Energy Outlook, October 2026 (Brent path)', url: 'https://www.eia.gov/outlooks/steo/archives/oct26.pdf' },
};

// GAM's Q2 estimate = the initiation's FY27E build run for one quarter: a quarter of FY27E volumes (crude 18.4 MMT, gas 15.2 BCM
// sold), Brent US$96 (the initiation's Jul-Sep figure), gas US$8.9/mmBtu (Sep formula US$9.0), Rs95.4/US$, VAP at FY27E/4 scaled
// to US$96, cess 15.55% and royalty 9.8%, a quarter of FY27E opex (7,400), exploration (2,500) and other costs (1,250);
// other income 1,400 plus ~60% of FY27E dividends (2,400; the stakes pay their finals in Jul-Sep), FY27E depreciation and
// interest /4, tax 25.17% on PBT less dividends.
const b0 = AS.build.base;
const e = {}; e.crude = b0.crudeRev * (4.6 / b0.crudeSoldMmt) * (96 / b0.brent) * (95.4 / b0.inrUsd);
e.gas = b0.gasRev * (3.8 / b0.gasSoldBcm) * (8.9 / b0.gasUsd) * (95.4 / b0.inrUsd);
e.rev = e.crude + e.gas + 3550 * 96 / 90.5 + 125;
e.ebitda = e.rev - (e.crude * 0.1555 + (e.crude + e.gas) * 0.098 + 22.5) - 7400 - 2500 - 1250;
e.oi = 3800; e.dep = 25555 / 4; e.pbt = e.ebitda - e.dep + e.oi - 4350 / 4; e.pat = e.pbt - (e.pbt - 2400) * 0.2517; e.eps = e.pat / sh;
const act = { rev: 43875, ebitda: 24860, oi: 4466, dep: 8476, pbt: 19772, pat: 15489, eps: 12.31 };
const q1 = { rev: 46460, ebitda: 28355, oi: 1861, dep: 6283, pbt: 22848, pat: 17034, eps: 13.54 };
const ly = { rev: 33031, ebitda: 16599, oi: 3424, dep: 6369, pbt: 12545, pat: 9848, eps: 7.83 };
const cons = { rev: (43232 + 43311 + 44340) / 3, pat: (16423 + 15551 + 16100) / 3 };
const mg = o => o.ebitda / o.rev * 100;
const DGFT = 1861;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: e.rev, c: cons.rev, y: ly.rev, q: q1.rev, f: 'n0', note: 'Consensus = average of Elara, JM, HDFC Securities previews' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: e.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0', note: `After a ₹${n0(DGFT)} cr DGFT provision` },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(e), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'EBITDA before DGFT provision (₹ cr)', a: act.ebitda + DGFT, e: e.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'Other income (₹ cr)', a: act.oi, e: e.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: e.pat, c: cons.pat, y: ly.pat, q: q1.pat, f: 'n0', note: 'Consensus = average of Elara (16,423), JM (15,551), HDFC Sec (16,100)' },
    { k: 'EPS (₹)', a: act.eps, e: e.eps, c: cons.pat / sh, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Standalone. GAM est. = the initiation's FY27E price × volume build run for one quarter (Brent US$96, ₹95.4/US$, crude 4.6 MMT and gas 3.8 BCM sold, gas US$8.9/mmBtu, a quarter of FY27E costs; other income incl. ₹2,400 cr of the year's dividends). Q2 EBITDA is after a ₹${n0(DGFT)} cr provision against a DGFT terminal-excise-duty receivable (under litigation); depreciation includes impairment of exploratory wells held for long periods.`,
  src: [SRC.pr, SRC.scr, SRC.prev],
};

// ops.verticals / ops.geos: the page's two growth tables (headed for IT; used here for production and realisations): [label, QoQ %, YoY %]
const gr = (a, b) => Math.round((a / b - 1) * 1000) / 10;
const ops = {
  verticals: [
    ['Crude, standalone (4.437 MMT)', gr(4.437, 4.453), gr(4.437, 4.630)],
    ['Crude, JVs (0.244 MMT)', null, gr(0.244, 0.308)],
    ['Condensate (0.239 MMT)', null, gr(0.239, 0.254)],
    ['Gas, standalone (4.839 BCM)', gr(4.839, 4.756), gr(4.839, 4.918)],
    ['O+OEG excl. JVs (9.515 MMT)', gr(9.515, 9.445), gr(9.515, 9.802)],
  ],
  geos: [
    ['Crude, nomination (US$92.33/bbl)', gr(92.33, 99.35), gr(92.33, 67.34)],
    ['Crude, JV (US$97.02/bbl)', gr(97.02, 103.80), gr(97.02, 68.35)],
    ['Crude, nomination (₹8,826/bbl)', gr(8826, 9416), gr(8826, 5876)],
    ['APM gas (US$7.00/mmBtu)', 0, gr(7.00, 6.75)],
    ['New-well gas (US$10.24/mmBtu)', gr(10.24, 13.31), gr(10.24, 8.36)],
  ],
  kpis: [
    ['Brent average (US$/bbl)', '95.95', '102.93', 'EIA; nomination crude realised ~4% below Brent'],
    ['New-well gas revenue, H1 (₹ cr)', '7,050', '—', '>34% of nomination gas revenue; ₹2,859 cr above APM'],
    ['O+OEG excl. JVs, H1 (MMT)', '18.96', '19.58 (H1FY26)', '~37.9 MMT annualised vs ~39 MMT guided'],
    ['Consolidated PAT (₹ cr)', '18,535', '—', '+46.9% YoY; HPCL back in profit on refining margins'],
    ['DD&A and impairment (₹ cr)', '8,476', '6,283', 'Exploratory wells held for long periods impaired on audit advice'],
    ['DGFT provision in other expenses (₹ cr)', '1,861', '—', 'Terminal excise duty receivable, under High Court litigation'],
    ['Interim dividend (₹/share)', '8.00', '—', 'Highest ever; ₹10,064 cr; record date 12-Nov-2026 (Q2FY26: ₹6.00)'],
    ['Projects awarded (₹ cr)', '11,800 + 4,300', '—', 'Western Offshore developments (22 MMTOE) and PRP-X pipelines'],
  ],
  src: [SRC.pr, SRC.call, SRC.eia],
};

const quotes = [
  ['ONGC, results press release', 'ONGC maintained broadly stable production during Q2FY\'27 compared to Q1FY\'27. The year on year moderation in quarterly production was primarily attributable to reservoir behaviour complexities in KG-98/2 Asset.', 'pr'],
  ['ONGC, results press release', 'Gas production from onshore fields was also affected by lower customer offtake during the quarter, following disruptions at certain major consumer facilities.', 'pr'],
  ['Management, analyst call (summary, not verbatim)', 'FY27 production guidance of ~39 MMT of oil and oil-equivalent gas remains; FY28 should be 0.5-1 MMT higher.', 'call'],
  ['Management, analyst call (summary, not verbatim)', 'The KG-98/2 reservoir is much more complex than originally expected (oil ~19 kb/d, no ramp-up timeline); three gas wells (~1.5 mmscmd) are to be connected in Q4FY27.', 'call'],
  ['Management, analyst call (summary, not verbatim)', 'There is no change in the dividend policy (payout ~40%), in reply to an analyst\'s case for more than 50%.', 'call'],
  ['Anupam Agarwal, Director (Finance) (summary, not verbatim)', 'ONGC plans to sustain capex of US$3.5-4 bn a year.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on 1,257.99 cr shares.
const old = init.estimates;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: old.pat.map(p => p / sh), neu: F.pat.map(p => p / sh), f: 'n1' },
  ],
  drivers: [
    ['Brent (US$/bbl)', [90.5, 69.5, 70], AS.build.brent],
    ['Crude sold (MMT)', [18.4, 18.9, 19.1], AS.build.crudeSoldMmt],
    ['Gas sold (BCM)', [15.2, 16.0, 16.4], AS.build.gasSoldBcm],
    ['Gas realisation (US$/mmBtu)', [8.7, 7.8, 7.8], AS.build.gasUsd],
    ['DD&A incl. impairment (₹ \'000 cr)', [25.6, 27.3, 29.1], F.dep.map(v => Math.round(v / 100) / 10)],
  ],
};

const tp = V.tp, up = V.upside, px = M.price.last;
const parts = AS.valuation.parts, ps = v => Math.round(v / sh);
const core = parts[0], stakes = parts.slice(1, 6).reduce((t, p) => t + p.adj.base, 0), disc = parts[6].adj.base;
const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const out = {
  symbol: 'ONGC', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: px, priceDate: M.price.lastDate,
  rating: up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL', tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Price did the work again, volumes did not; a higher oil deck lifts FY27-28E, but SELL stays',
  verdict: `A miss on our numbers and the street's: PAT ₹${n0(act.pat)} cr was 10% below our path and 3% below the previews, on a weaker realisation, a ₹1,861 cr provision and well impairments. A higher Brent deck raises FY27-28E EPS by 4-11%, but lower volumes cut FY29E by 7%; the stakes have re-rated, so the target rises to ₹${n0(tp)} (from ₹${n0(prev.tp)}). At ₹${px} the stock is ${Math.abs(Math.round(up))}% above it: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+33% YoY, −6% QoQ), 4% below our path: crude realisation US$92.33/bbl was ~4% under Brent (US$95.95) and new-well gas fell to US$10.24 from US$13.31. The street previews (₹43,200-44,300 cr) were closer.`,
    `EBITDA ₹${n0(act.ebitda)} cr (56.7%) after a ₹1,861 cr DGFT provision; before it ₹${n0(act.ebitda + DGFT)} cr (60.9%), 3% above us as opex fell. Below EBITDA, DD&A jumped to ₹${n0(act.dep)} cr on impairment of long-held exploratory wells: PAT ₹${n0(act.pat)} cr (+57% YoY) missed our ₹${n0(e.pat)} cr and the ~₹16,000 cr previews.`,
    'Volumes are still the weak spot: standalone crude −4% YoY, gas −2%; H1 O+OEG runs at ~37.9 MMT annualised against the ~39 MMT guidance. KG-98/2 oil is stuck at ~19 kb/d with no timeline; its gas wells slipped to Q4FY27.',
    `What changed: Brent (EIA, Oct-2026) is ~US$9 higher for FY27E and ~US$8 for FY28E; we cut crude and gas volumes ~2% a year and raise DD&A. FY27E/28E EPS +4%/+11%, FY29E −7%. The core multiple (3.5x) is unchanged; the listed stakes are marked to the 6-Nov closes (+10%).`,
  ],
  results, ops, quotes,
  view: [
    'The quarter repeats the initiation thesis: ONGC\'s profit is a function of Brent and of what the government lets it keep, not of volumes. Realisations were ~37% higher YoY while crude output fell 4%. The new item is the cost of keeping the books clean: a ₹1,861 cr provision on a disputed DGFT receivable and well impairments booked on audit advice. Neither is cash, but both show H1 profit was flattered by the oil price, not by operations.',
    'We raise the oil deck because the evidence moved: the EIA\'s October outlook lifted 4Q26 Brent by US$14 to US$105 after the September attacks on Saudi export routes, and only sees US$74 by 4Q27. That adds ~₹7,500 cr to FY27E revenue and ~₹4,400 cr to FY28E PAT. It is the first part of the cycle that the market already prices: the stock is up only 3% since our initiation while the stakes are up ~10%.',
    'On volumes we are now below management. KG-98/2 is the swing asset, and management no longer gives a timeline for its oil. We assume crude sold of 18.0 / 18.5 / 18.7 MMT (was 18.4 / 18.9 / 19.1) and gas of 15.0 / 15.8 / 16.2 BCM. With Brent back at US$70 in FY29E, lower volumes and higher depreciation take FY29E EPS to ₹31.6, so the Sep-28E core profit we value is only ~2% higher than at initiation.',
  ],
  valuation: {
    rows: [
      ['Core standalone (P/E)', '3.5x Sep-28E core profit', ps(core.adj.base)],
      ['Listed stakes at 6-Nov-2026 closes', 'HPCL, MRPL, IOC, GAIL, Petronet', ps(stakes)],
      ['Less 20% holding discount', 'House rule', ps(disc)],
      ['ONGC Videsh + unlisted at cost', 'Unchanged', ps(parts[7].adj.base + parts[8].adj.base)],
      ['SOTP target (₹/share)', 'Rounded to ₹5', tp],
      ['P/E cross-check', `${pe.multiple?.base ?? 5.5}x Sep-28E EPS`, Math.round(pe.value)],
      ['DCF cross-check', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method (sum of the parts) and the core multiple (3.5x Sep-28E core profit, from ONGC's own implied history since Apr-2021 times the sector move). The listed stakes are marked to the 6-Nov-2026 closes: HPCL +10%, IOC +8%, GAIL +9%, Petronet +11%, MRPL +4% since 30-Sep; they now make up ~₹${ps(stakes + disc)} of the ₹${n0(tp)} target after the 20% discount. Target ₹${n0(tp)} (was ₹${n0(prev.tp)}): ${Math.round(up)}% from the 6-Nov close of ₹${px}. The stock fell 2% on results day (₹235.00 to ₹230.00) and closed at ₹${px} on 6-Nov.`,
    scen: [['Bear', SC.bear.tp, 'Brent ~US$60 or a windfall tax returns; flat output; 25% holding discount; OPaL at zero'], ['Base', tp, '3.5x Sep-28E core + stakes at market less 20%'], ['Bull', SC.bull.tp, 'Brent ~US$80 holds; KG-98/2 and Western Offshore lift output; 5.5x core']],
  },
  risks: [
    'Upside: Brent stays above US$95 into FY28 if Middle East flows stay constrained (each US$5/bbl ≈ ₹3,500-4,500 cr of PAT a year).',
    'Upside: KG-98/2 and the new Western Offshore projects (₹11,800 cr, 22 MMTOE) reverse the volume decline faster than we assume.',
    'Upside: a higher payout (management: no change from ~40%) or a holding-discount re-rating as HPCL earns again.',
    'Downside: a windfall tax or levy returns at these crude prices; more provisions and impairments of exploratory assets.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results and press release, the 6-Nov-2026 analyst call, pre-results broker previews, the EIA October 2026 STEO and the 6-Nov closing prices (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ONGC Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(e.pat)} vs act ${act.pat}; est rev ${Math.round(e.rev)} ebitda ${Math.round(e.ebitda)}`);

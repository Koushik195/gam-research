// Welspun Corp Q2FY27 results update (dated 30-Oct-2026, the trading day after the 29-Oct-2026 results and call).
// Writes data/raw/WELCORP/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/WELCORP.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js WELCORP && node tools/authoring/WELCORP.update-Q2FY27.js && node src/model.js WELCORP
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'WELCORP', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'WELCORP.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-30';
if (M.meta.asOf !== DATE) throw new Error(`WELCORP model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 30-Oct-2026).
const SRC = {
  ppt: { t: 'Welspun Corp, Investor Presentation Q2 & H1FY27, filed with BSE/NSE 29-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/8b379781-b35f-4b21-86b8-81f2fd6f95be.pdf' },
  call: { t: 'Welspun Corp Q2FY27 earnings call, 29-Oct-2026 (as summarised by CompoundingAI, 29/30-Oct-2026)', url: 'https://compoundingai.in/market-news/welcorp-q2-fy27-earnings-call' },
  sov: { t: 'Sovrenn, "Welspun Corp Q2 FY27 Concall: Rs 50,000 Cr Order Book & Outlook", 30-Oct-2026 17:47 IST', url: 'https://www.sovrenn.com/knowledge/welspun-corp-q2-fy27-concall-rs-50-000-cr-order-book-outlook' },
  fpj: { t: 'Free Press Journal, 29-Oct-2026 17:27 IST (results, US and Jordan capex)', url: 'https://www.freepressjournal.in/business/welspun-corp-reports-strong-q2fy27-earnings-with-25-ebitda-growth-and-record-50000-crore-order-book' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit excl. other income) and price series', url: 'https://www.screener.in/company/WELCORP/consolidated/' },
};

// GAM's implied Q2FY27 estimate: the initiation's FY27E less Q1FY27 actual, spread evenly over Q2-Q4 with the
// Saudi plants' Rs300 cr only in Q4. Revenue = (19,760 - 4,081 - 300) / 3 = Rs5,126 cr; EBITDA at the 9-month
// margin the initiation implied (2,826 - 692) / (19,760 - 4,081) = 13.6%; other income (974 - 685) / 3, depreciation
// (505 - 125) / 3, interest (190 - 45) / 3; tax + minorities at the 9-month rate (1 - 1,473 / 1,898 = 22.4%).
const est = { rev: (19760 - 4081 - 300) / 3 };
est.ebitda = est.rev * (2826 - 692) / (19760 - 4081);
est.oi = (974 - 685) / 3; est.dep = (505 - 125) / 3; est.int = (190 - 45) / 3;
est.pbt = est.ebitda + est.oi - est.dep - est.int; est.pat = est.pbt * (2521 - 1048) / (3105 - 1207); est.eps = est.pat / sh;
// Actuals: Screener consolidated (operating EBITDA, PBT incl. associates); PAT and EPS as reported (company, after minorities).
const act = { rev: 4644, ebitda: 727, oi: 97, pbt: 656, pat: 499, eps: 18.9 };
const q1 = { rev: 4081, ebitda: 692, oi: 685, pbt: 1207, pat: 1046, eps: 39.67 };
const q2ly = { rev: 4374, ebitda: 591, oi: 131, pbt: 588, pat: 440, eps: 16.68 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA excl. other income (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income incl. associates (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2ly.oi, q: q1.oi, f: 'n0', note: 'Q1FY27 includes the ₹548 cr EPIC stake-sale gain' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2ly.pat, q: q1.pat, f: 'n0', note: 'Q1FY27 includes the EPIC gain; before it ~₹498 cr' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: FY27E less Q1FY27 actual, spread evenly over Q2-Q4 with the Saudi plants (₹300 cr) in Q4 only; EBITDA at the implied 9-month margin of 13.6%; tax and minorities at 22.4%. EBITDA on the Screener basis (excl. other income); company EBITDA was ₹782 cr incl. ₹55 cr other income. No pre-results consensus was found in public sources.',
  src: [SRC.ppt, SRC.scr],
};

// The page's two small tables are labelled "Industry vertical" / "Geography" with QoQ / YoY columns (built for TCS);
// we use them for sales volumes and for the P&L lines, with the real labels in the row names.
// Volumes (kt): Q2FY27, Q2FY26, H1FY27, H1FY26 (presentation); Q1FY27 = H1 less Q2.
const VOL = [['Line pipes (India + USA)', 197, 252, 390, 434], ['DI pipes', 56, 79, 125, 144], ['Stainless bars and pipes', 8.8, 8.8, 15, 17], ['TMT rebars', 43, 34, 90, 74]];
const ops = {
  verticals: VOL.map(([k, q2, ly, h1]) => ['Volume: ' + k + ' (' + q2 + ' kt)', r1((q2 / (h1 - q2) - 1) * 100), r1((q2 / ly - 1) * 100)]),
  geos: [
    ['Revenue', r1((act.rev / q1.rev - 1) * 100), r1((act.rev / q2ly.rev - 1) * 100)],
    ['EBITDA excl. other income', r1((act.ebitda / q1.ebitda - 1) * 100), r1((act.ebitda / q2ly.ebitda - 1) * 100)],
    ['PAT (QoQ vs Q1 before the EPIC gain)', r1((act.pat / 498 - 1) * 100), r1((act.pat / q2ly.pat - 1) * 100)],
    ['H1 line-pipe volume (390 kt)', null, r1((390 / 434 - 1) * 100)],
  ],
  kpis: [
    ['Order book (₹ cr)', '~50,000', '~25,750 (Jul-26)', 'Record; ~US$5.2 bn; US capacity booked through FY29'],
    ['New US orders since initiation', 'US$412.5 mn + US$578 mn', '–', 'HFIW (FY28-29) and a data-centre line (FY29), Little Rock'],
    ['Net cash (₹ cr)', '3,887', '1,627 (Mar-26)', 'After ~₹1,616 cr H1 capex; EPIC sale proceeds'],
    ['ROCE, H1 annualised (%)', '22.7', '22.3 (FY26)', 'Guide >20%'],
    ['H1FY27 company EBITDA (₹ cr)', '1,538', '1,186 (H1FY26)', '54% of the ₹2,850 cr FY27 guide'],
    ['New capex: US spiral mill', '225 ktpa', '–', 'Up to US$115 mn; ready by Mar-2028'],
    ['New capex: Jordan spiral JV', '50:50 with Perma-Pipe', '–', 'US$125 mn total; against a water-pipeline order'],
    ['Sintex channel', '564 distributors', '521 (Mar-26)', '~38,000 retailers, ~92,000 plumbers'],
  ],
  src: [SRC.ppt, SRC.call, SRC.sov],
};

const quotes = [
  ['Vipul Mathur, MD & CEO', 'H1FY27 EBITDA grew by 30% to Rs. 1,538 cr, against our full-year guidance of Rs. 2,850 cr ... Our order book reached an all-time record high of ~50,000 cr, providing strong medium to long-term business visibility.', 'ppt'],
  ['Vipul Mathur, MD & CEO', 'With strong demand visibility in the USA and the Middle East, we are strengthening our manufacturing footprint by adding a new spiral pipe facility in the USA and setting up a greenfield spiral pipe facility in Jordan.', 'ppt'],
  ['Management', 'FY27 EBITDA will be "well within, if not better than" the guidance; "strong traction" expected in H2.', 'call'],
  ['CFO', 'Volume guidance for FY27 could be kept as the same ... domestic DI volumes [will be] substantially lower.', 'sov'],
  ['Vipul Mathur, MD & CEO', 'On the Saudi plants: aiming for at least 50-60% utilization in the first year, if not more.', 'sov'],
  ['Company presentation', 'Jal Jeevan Mission, Amrut 2.0: funding constraints persist and could continue for a longer time frame. Domestic water market under severe stress.', 'ppt'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const k = v => v / 1000;
const line = key => A.revenueBuild.lines.find(l => l.key === key).values;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [ // ₹'000 cr so the page's one-decimal driver format reads cleanly
    ["USA line pipes revenue (₹'000 cr)", [9.0, 12.5, 13.0], line('us').map(k)],
    ["India line pipes and exports (₹'000 cr)", [8.3, 8.715, 9.15], line('india').map(k)],
    ["DI pipes India (₹'000 cr)", [1.93, 2.03, 2.13], line('di').map(k)],
    ["Capex (₹'000 cr)", [2.0, 0.7, 0.7], A.capex.map(k)],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const ch = i => r1((F.pat[i] / old.pat[i] - 1) * 100);
const out = {
  symbol: 'WELCORP', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-29', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Margins beat, volumes slip; a ₹50,000 cr order book lifts FY29E. Target up 2%, SELL retained',
  verdict: `Revenue 9% below our path but EBITDA 4% and PAT ${r1((act.pat / est.pat - 1) * 100)}% above it on a 15.7% margin. We trim FY27E PAT ${Math.abs(ch(0))}%, leave FY28E flat and raise FY29E ${ch(2)}% on two new US orders; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% above it: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+6% YoY, +14% QoQ), 9% below our ₹${n0(est.rev)} cr path: line-pipe volumes fell to 197 kt (252 kt a year ago) and DI to 56 kt (79 kt) as the US book moved between projects and Indian water spending stayed frozen.`,
    `Operating EBITDA ₹727 cr (+23% YoY) at 15.7% margin (our 13.6%); PAT ₹499 cr (+13% YoY), 4% above our path. H1 company EBITDA ₹1,538 cr is 54% of the ₹2,850 cr guide, which management now expects to beat.`,
    'The order book doubled from ~₹25,750 cr (Jul-2026) to a record ~₹50,000 cr (US$5.2 bn): after the US$1.8 bn order, Little Rock won US$412.5 mn of HFIW pipe (FY28-29) and US$578 mn for a data-centre line (FY29). US capacity is now booked through FY29 with margins locked in.',
    'New capital: a 225 ktpa US spiral mill (US$115 mn, by Mar-2028) and a 50:50 Jordan spiral JV (US$125 mn). Net cash rose to ₹3,887 cr. FY29E EPS rises, but the stock at ~23x FY28E EPS already prices far more than this.',
  ],
  results, ops, quotes,
  view: [
    'The quarter strengthens the visibility leg of the bull case and does nothing to the cycle leg of ours. FY28-29 are now fully booked in the US at good prices; what the initiation questioned is what earnings look like after FY29, when the LNG and data-centre pipeline build-out and the tariff wall that keeps imports out of the US may both fade. A larger mill and a Jordan JV raise the exposure to that cycle, not the certainty of it.',
    'Near term, volumes are softer than we had: H1 line-pipe volumes -10%, DI -13%, stainless -12%. We cut FY27E revenue 6% to ₹18,500 cr (below the ₹20,000 cr guide, which management did not repeat) but raise the margin to 15.3% (was 14.3%) as US pricing holds above US$400/t, so FY27E EBITDA is unchanged at ~₹2,830 cr. Associates (EPIC) earned less (₹42 cr in Q2 vs ₹73 cr in Q1), so FY27E PAT falls 2%.',
    'FY28E revenue is unchanged (US up, India and DI down); FY29E rises 5% to ₹28,950 cr and the margin to 15.7% as the new orders and the spiral mill fill FY29. Capex rises by ₹1,200 cr over FY27-29E for the US mill and our share of Jordan, which lowers treasury income. Net: FY28E EPS flat, FY29E +3.5%.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 11.5x P/E on Sep-28E EPS, derived at initiation from Welspun's own one-year-forward P/E median since 2021 and the steel-pipe peers' de-rating. A longer order book argues for a higher multiple only if it extends the cycle beyond FY29, which the quarter does not show. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% from the 30-Oct-2026 close of ₹${n0(M.price.last)} (Screener); the stock is down 14% from ₹2,717 at our initiation.`,
    scen: [['Bear', SC.bear.tp, '7x: US cycle cools after FY28, Saudi ramp slow, DI weak'], ['Base', V.tp, '11.5x Sep-28E'], ['Bull', SC.bull.tp, '11.5x on bull earnings: US demand beyond FY29, Saudi fills fast, pricing holds']],
  },
  risks: [
    'Upside risk to our SELL: more multi-year US orders (LNG, data-centre gas lines) that extend visibility into FY30-31, or a re-rating on the order book.',
    'Saudi plants ramp faster than the 50-60% first-year utilisation management targets (Aramco, water, import substitution).',
    'Capital return: net cash of ₹3,887 cr could fund a buyback or a special dividend.',
    'Downside: US tariffs ease and imports return; Indian water spending stays frozen; execution slippage on the LSAW and spiral mills.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 30-Oct-2026: the 29-Oct-2026 results and investor presentation, the 29-Oct-2026 earnings call (as summarised the same and next day), results-day news, and the 30-Oct-2026 closing price (Screener.in). Q2FY27 figures are not yet in the model\'s quarterly tables (engine 45-day rule); they are carried in this note. FY27E PAT and EPS include the ₹548 cr Q1FY27 EPIC stake-sale gain (the key-financials footnote on FY26 one-offs is a page template line and does not apply to Welspun).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`WELCORP Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} ebitda ${Math.round(est.ebitda)} pat ${Math.round(est.pat)} vs act ${act.pat}`);

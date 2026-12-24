// Apollo Tyres Q2FY27 results update (dated 5-Nov-2026, the trading day after the 4-Nov-2026 results; call 5-Nov-2026).
// Writes data/raw/APOLLOTYRE/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/APOLLOTYRE.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js APOLLOTYRE && node tools/authoring/APOLLOTYRE.update-Q2FY27.js && node src/model.js APOLLOTYRE
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'APOLLOTYRE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'APOLLOTYRE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`APOLLOTYRE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 5-Nov-2026 close).
const SRC = {
  ppt: { t: 'Apollo Tyres Q2FY27 earnings presentation, filed with BSE/NSE 5-Nov-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/6b448b5c-b4dc-45a4-88ba-f11e2e6b438a.pdf' },
  call: { t: 'Apollo Tyres Q2FY27 earnings call, 5-Nov-2026 (hosted by IIFL Capital; quotes from the transcript later filed with BSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/23690c5f-ed4e-4335-8138-aa90cd4547d4.pdf' },
  univest: { t: 'Univest, Apollo Tyres Q2 results FY27 (4-Nov-2026, 17:29 IST)', url: 'https://univest.in/blogs/apollo-tyres-q2-results-fy27-pat-292-crore' },
  angel: { t: 'Angel One news, share price gains 5% on Q2FY27 results (5-Nov-2026, 13:04 IST)', url: 'https://www.angelone.in/news/stocks/apollo-tyres-share-price-gains-5-as-q2-fy27-net-profit-rises-13-2' },
  scr: { t: 'Screener.in quarterly results and daily prices (consolidated)', url: 'https://www.screener.in/company/APOLLOTYRE/consolidated/' },
};

// GAM's Q2 estimate = the path stated in the initiation: FY27E revenue +12.6% (APMEA +15%, Europe +8%) applied to
// Q2FY26 revenue; H1 margin path (standalone ~12%, Europe ~9.5%) gives a consolidated EBITDA margin of ~11.8%, flat on
// Q1's 11.7%; depreciation FY27E Rs1,638 cr / 4, interest Rs400 cr / 4, other income ~Rs22 cr a quarter after Q1, tax 24.5%.
const g27 = init.estimates.sales[0] / 28470.6; // FY26 revenue Rs28,471 cr
const est = { rev: 6831 * g27 };
est.ebitda = est.rev * 0.118; est.pbt = est.ebitda - 1638 / 4 - 400 / 4 + 22; est.adjPat = est.pbt * (1 - 0.245); est.eps = est.adjPat / 63.51;
// Actuals (company presentation; Rs cr). Exceptional items: Q2FY27 Rs27 cr charge (Europe, EUR2.3 mn), Q1FY27 Rs23.5 cr
// gain, Q2FY26 Rs180 cr charge (Enschede restructuring); "before exceptional" adds them back pre-tax.
const act = { rev: 7968, ebitda: 855, pat: 292, adjPat: 292 + 27, eps: 4.60 };
const q1 = { rev: 7398, ebitda: 868, pat: 349, adjPat: 349 - 23.5, eps: 5.49 };
const q2fy26 = { rev: 6831, ebitda: 1021, pat: 258, adjPat: 258 + 180, eps: 4.06 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'India (standalone) revenue (₹ cr)', a: 5922, e: null, c: null, y: 4715, q: 5462, f: 'n0' },
    { k: 'Europe revenue (EUR m)', a: 157, e: null, c: null, y: 177, q: 147, f: 'n0', note: 'Excl. ReifenCom' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT before exceptional (₹ cr)', a: act.adjPat, e: est.adjPat, c: null, y: q2fy26.adjPat, q: q1.adjPat, f: 'n0' },
    { k: 'Reported PAT (₹ cr)', a: act.pat, e: est.adjPat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'Reported EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: Q2FY26 revenue × FY27E growth (${r1((g27 - 1) * 100)}%), EBITDA margin 11.8% (standalone ~12%, Europe ~9.5% in H1), depreciation and interest at a quarter of FY27E, other income ₹22 cr, tax 24.5%; our estimate carries no exceptional items. "Before exceptional" adds back exceptional items pre-tax (Q2FY27 ₹27 cr charge, Q1FY27 ₹23.5 cr gain, Q2FY26 ₹180 cr charge). No pre-results consensus was found on file.`,
  src: [SRC.ppt, SRC.scr, SRC.univest],
};

// The page's operating tables are headed "QoQ CC / YoY CC": here they hold QoQ and YoY growth in reported terms
// (rupees for India, euros for Europe); the volume table has YoY only.
const ops = {
  verticals: [['India (standalone) revenue, ₹', 8.4, 25.6], ['Europe revenue, EUR (excl. ReifenCom)', 6.8, -11.3], ['Consolidated revenue, ₹', 7.7, 16.6], ['Consolidated EBITDA, ₹', -1.5, -16.2]],
  geos: [['India OEM volume', null, 25], ['India replacement volume', null, 12], ['  of which PCR', null, 15], ['  of which truck & bus', null, 8], ['India export volume', null, 0], ['Europe Vredestein PCLT volume', null, 5]],
  kpis: [
    ['Standalone EBITDA margin (%)', '11.1', '12.0', 'Q2FY26 15.3%: raw materials +25% YoY'],
    ['Europe EBITDA margin (%)', '10.3', '8.9', 'Q2FY26 12.7%; truck/agri supply hit by the Enschede closure'],
    ['Price increases taken (cumulative, India)', '13-15%', '~11%', 'Till end-October; ~16-17% needed to hold margins (CFO)'],
    ['Raw-material basket', '+25% YoY', '+17% QoQ', 'Q3: further mid-to-high single digit rise; natural rubber ~₹300/kg'],
    ['Capacity utilisation, H1 (%)', 'India 92, Europe 83', '', 'India plants at 85-90%+ (CFO)'],
    ['Net debt (₹ cr)', '~3,300', '~1,000 (Mar-26)', 'Net debt / EBITDA 0.9x (0.4x); H1 FCF ~(₹1,400 cr)'],
    ['Capex (₹ cr)', '~1,500 (H1)', '~1,400 (FY26)', '"Broadly in line with our full year plans"'],
    ['Exceptional items (₹ cr)', '(27)', '23.5', 'Europe employee costs, EUR2.3 mn; Enschede clean-up costs to trickle'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Ravi Kumar Shingari, CFO', 'Since April 2026, raw material costs have increased by approximately 25%, making this one of the steepest and fastest cost inflation episodes we have experienced in many years.', 'call'],
  ['Ravi Kumar Shingari, CFO', 'To compensate and maintain the margins at similar levels, we would have needed around, you know, 16% to 17% price increase. So, till now we have been able to across various categories on an average between 11% to 13% price increases.', 'call'],
  ['Ravi Kumar Shingari, CFO', 'We are basically expecting around mid to high single digit cost push on the entire basket from quarter two to quarter three.', 'call'],
  ['Ravi Kumar Shingari, CFO', 'In quarter three since we are already starting from a higher base, the large part of the revenue growth will come from pricing actions ... Our expectation is it should be between mid to high single digits.', 'call'],
  ['Ravi Kumar Shingari, CFO', 'While our margin recovery trajectory in Europe has taken longer than initially anticipated ... our strategic rationale remains unchanged.', 'call'],
  ['Ravi Kumar Shingari, CFO', 'Hopefully from next financial year, we should see largely stable operations in Europe and coming back to our normalized margin that we used to always have in Europe.', 'call'],
  ['Ravi Kumar Shingari, CFO', 'As of now our expectation is that we should see it peaking towards the end of the year and from next year onwards it should start stabilizing.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const segOld = { apmea: { g: [15, 11, 10], m: [14.2, 15, 15.3] }, eur: { g: [8, 7, 6], m: [12, 14, 15] } };
const segNew = k => M.forecast.assumptions.segments.find(s => s.key === k);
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
    ['APMEA (India) revenue growth (%)', segOld.apmea.g, segNew('apmea').growth],
    ['APMEA segment EBITDA margin (%)', segOld.apmea.m, segNew('apmea').marginPct],
    ['Europe revenue growth, ₹ (%)', segOld.eur.g, segNew('eur').growth],
    ['Europe segment EBITDA margin (%)', segOld.eur.m, segNew('eur').marginPct],
  ],
};
const epsChg = i => Math.round((ne[i] / oe[i] - 1) * 100);

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'APOLLOTYRE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'India sales +26% but rubber outruns pricing; Europe recovery slips to FY28. FY27E EPS cut 13%, BUY retained',
  verdict: `Revenue beat, margin missed: EBITDA ${Math.abs(Math.round((act.ebitda / est.ebitda - 1) * 100))}% below our path at a 10.7% margin. We cut FY27E EPS by ${Math.abs(epsChg(0))}% and FY28E by ${Math.abs(epsChg(1))}%; FY29E is unchanged, so the target moves only to ₹${n0(V.tp)} (₹${n0(prev.tp)}). At ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+16.6% YoY, +7.7% QoQ), ${Math.round((act.rev / est.rev - 1) * 100)}% above our path: India +25.6% YoY, the fastest in 17 quarters, split roughly equally between volume (~13%: OEM +25%, replacement low double digits, exports flat) and price.`,
    `EBITDA ₹${n0(act.ebitda)} cr (−16% YoY), margin 10.7% vs our 11.8%: the raw-material basket is up ~25% YoY while 13-15% of price increases have been taken. India margin 11.1% (15.3%), Europe 10.3% (12.7%) as revenue fell 11% in euros on lost truck and agri supply from Enschede.`,
    `PAT before exceptional ₹${n0(act.adjPat)} cr, in line with our ₹${n0(est.adjPat)} cr thanks to higher other income and lower depreciation; reported PAT ₹${n0(act.pat)} cr (+13% YoY) after a ₹27 cr Europe charge. Net debt rose to ~₹3,300 cr (0.9x EBITDA) on capex and working capital.`,
    'What changed: raw materials rise another mid-to-high single digit in Q3 and only peak towards year-end; Europe normalises only in FY28. We cut APMEA margin by 120 bp and Europe by 100 bp for FY27E, raise India growth to 19%, and keep 14.5x Sep-28E P/E.',
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that pricing power in India would rebuild margins once rubber cooled from Q3. Pricing power is there: Apollo has taken 13-15%, led truck-tyre increases and got OEMs (not all formula-linked) to accept them, while demand stays strong. What we got wrong is the timing: management now expects raw materials to rise another mid-to-high single digit in Q3 and peak only towards year-end, against the ~Q3 peak we assumed.',
    `India: we raise FY27E APMEA growth from 15% to 19% (H1 +21%; full Q3 benefit of price increases, volume mid-to-high single digits on the GST-boosted base) and cut the segment margin from 14.2% to 13.0% (standalone ~11.5% for the year, H2 ~11.5% before margins recover in FY28). FY28E margin 14.6% (15.0%), FY29E 15.2% (15.3%): as rubber turns, the price increases taken should hold, the industry pattern the IR head described.`,
    'Europe: revenue fell 11% in euros as truck and agri supply was disrupted by the Enschede shutdown; PCR keeps gaining share. Management now talks of stable operations "from next financial year". We cut FY27E growth to 4% (in rupees) and margin to 11.0% (12.0%), FY28E margin to 13.5% (14.0%), and keep 15% for FY29E. Net result: FY27E EPS −13%, FY28E −4%, FY29E unchanged; interest goes up with net debt (₹410/470/480 cr).',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, less net debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (14.5x P/E on Sep-28E EPS, set at initiation against the street's 16-18x and Apollo's own history). The cut is concentrated in FY27E, which is outside the valuation year, so the target falls only 2% to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}): ${Math.round(V.upside)}% above the 5-Nov-2026 close of ₹${n0(M.price.last)}. The stock rose 4.1% on 5-Nov (from ₹402.40), the day after the results (Angel One: up ~5% intraday).`,
    scen: [['Bear', SC.bear.tp, '11.5x: rubber stays high into FY28, price increases slip, Europe stays at ~10-12% margin'], ['Base', V.tp, '14.5x Sep-28E'], ['Bull', SC.bull.tp, '16x: rubber falls from Q4, prices stick, Europe to mid-teens margin by FY28']],
  },
  risks: [
    'Raw materials: natural rubber ~₹300/kg and crude derivatives keep rising beyond Q3, or competitors stop following price increases.',
    'Demand: replacement demand slows after 13-15% of price increases; exports stay weak (US, Europe).',
    'Europe: the supply-chain move from Enschede and Hungary TBR takes longer; agri and OHT share is lost for good.',
    'Capital: the ₹5,800 cr Andhra Pradesh expansion raises net debt and depresses ROCE before it ramps up (FY28-29).',
    'Management change: a new CFO from Q2FY27; the MD was absent from the call.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 results, the 5-Nov investor presentation and earnings call, results-day news, and the 5-Nov closing price (Screener.in daily series). Estimates are before exceptional items. Apollo Tyres\' FY26 EPS was ₹21.6 reported and ₹26.7 before one-offs (the generic key-financials footnote above does not apply to Apollo).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`APOLLOTYRE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} adjPAT ${Math.round(est.adjPat)} vs act ${act.rev}/${act.ebitda}/${act.adjPat}; EPS chg ${[0, 1, 2].map(epsChg)}`);

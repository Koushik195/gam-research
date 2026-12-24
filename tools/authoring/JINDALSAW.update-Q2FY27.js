// Jindal Saw Q2FY27 results update (dated 19-Oct-2026, the trading day after the Friday 16-Oct-2026 results, filed after
// market hours; 20-Oct-2026 was a market holiday). Writes data/raw/JINDALSAW/research/updates/Q2FY27.json, read by
// public/update.html. New estimates, target and scenarios come from data/models/JINDALSAW.json; old estimates are the
// initiation's (history.json); old drivers and the implied Q2 path come from the frozen initiation
// (versions/2026-09-30-initiation.json, public/frozen/JINDALSAW.json).
// Started by Team B (22-Dec-2026: frozen copy and sources), finished by Team A (23-Dec-2026).
// Usage: node src/model.js JINDALSAW && node tools/authoring/JINDALSAW.update-Q2FY27.js && node src/model.js JINDALSAW
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JINDALSAW', 'research');
const rd = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const M = rd(path.join(ROOT, 'data', 'models', 'JINDALSAW.json'));
const H = rd(path.join(RD, 'history.json'));
const FZ = rd(path.join(ROOT, 'public', 'frozen', 'JINDALSAW.json'));
const A0 = rd(path.join(RD, 'versions', '2026-09-30-initiation.json')).assumptions;
const A = rd(path.join(RD, 'assumptions.json'));
const DATE = '2026-10-19';
if (M.meta.asOf !== DATE) throw new Error(`JINDALSAW model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (FZ.forecast.dcf.tp !== 180 || A0.asOf !== '2026-09-30') throw new Error('frozen initiation copy is not the 30-Sep-2026 report');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, F0 = FZ.forecast.F, V0 = FZ.forecast.dcf;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const f1 = v => v.toFixed(1);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;
// Close on 19-Oct-2026 (Screener daily series, NSE): ₹295.60; 16-Oct ₹301.55. The engine's weekly series has no 19-Oct point.
const PX0 = 301.55, PX = M.price.lastDate === DATE ? M.price.last : 295.6;
const up = pct(V.tp, PX);

// Sources (all public by the end of 19-Oct-2026). Results and deck filed after the close on 16-Oct (deck signed 16:12 IST,
// IANS story 17:37 IST). The call was held at 15:00 IST on 19-Oct; the transcript was filed with BSE later.
const SRC = {
  ppt: { t: 'Jindal Saw, Financial Highlights Q2 FY27 (investor presentation: standalone and consolidated results, order book, volumes, debt, projects), filed with BSE/NSE 16-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=3a1c321b-65fe-457b-9fb2-278c42b827c7.pdf' },
  call: { t: 'Jindal Saw Q2FY27 earnings conference call, 19-Oct-2026 15:00 IST, hosted by ICICI Securities (transcript later filed with BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=9a0121a7-949f-410d-ad35-660ea8ccaedc.pdf' },
  ians: { t: 'IANS, "Jindal Saw clocks 69 pc drop in Q2 net profit to Rs 47 crore", 16-Oct-2026 17:37 IST (via Investment Guru India)', url: 'https://investmentguruindia.com/newsdetail/jindal-saw-clocks-69-pc-drop-in-q2-net-profit-to-rs-47-crore730563' },
  scr: { t: 'Screener.in quarterly results and Sep-2026 balance sheet (consolidated; EBITDA = operating profit excl. other income; profit and EPS to owners) and daily price series', url: 'https://www.screener.in/company/JINDALSAW/consolidated/' },
};

// GAM's implied Q2FY27 estimate, from the path the initiation stated (assumptions _marginWhy: "FY27E 10.3% (H1 ~9%,
// H2 ~11.5%)"; revenue flat in FY27E; management on 15-Jul: Q2 "may also be similar", H2 better than H1).
// Revenue = Q1 (Rs4,452 cr); EBITDA such that H1 margin = 9%: 9% x (4,452 + 4,452) - 391 = Rs410 cr (9.2%);
// other income, finance cost and depreciation = initiation FY27E less Q1, spread evenly over Q2-Q4;
// tax plus minorities at the FY27E 20%; EPS on the model share count.
const q1 = { rev: 4452, ebitda: 391, oi: 24, int: 108, dep: 164, pbt: 143, pat: 104, eps: 1.63 };
const est = { rev: q1.rev };
est.ebitda = 0.09 * (q1.rev + est.rev) - q1.ebitda;
est.oi = (A0.otherIncome[0] - q1.oi) / 3; est.int = (A0.interest[0] - q1.int) / 3; est.dep = (F0.dep[0] - q1.dep) / 3;
est.pbt = est.ebitda + est.oi - est.int - est.dep; est.pat = est.pbt * (1 - A0.taxRate[0] / 100); est.eps = est.pat / sh;
// Actuals: Screener consolidated (operating EBITDA excl. other income; PBT after the JV share); PAT and EPS to owners.
const act = { rev: 4472, ebitda: 258, oi: 51, int: 125, dep: 169, pbt: 14, pat: 47, eps: 0.74 };
const ly = { rev: 4234, ebitda: 451, oi: 40, int: 153, dep: 156, pbt: 183, pat: 152, eps: 2.38 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA excl. other income (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: ly.int, q: q1.int, f: 'n0' },
    { k: 'Depreciation (₹ cr)', a: act.dep, e: est.dep, c: null, y: ly.dep, q: q1.dep, f: 'n0' },
    { k: 'PBT after JV share (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0', note: 'Q2 includes a ₹26.7 cr prior-year tax credit' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: revenue at the Q1 level (FY27E flat; management in July: Q2 "may also be similar", H2 better than H1); EBITDA such that the H1 margin is the ~9% we stated (${f1(mg(est))}% in Q2); other income, finance cost and depreciation = FY27E less Q1, spread evenly over Q2-Q4; tax plus minorities at the FY27E 20%. EBITDA on the Screener basis, excl. other income (company EBITDA incl. other income: ₹312 cr). PAT and EPS to owners: consolidated PAT was ₹35 cr, minorities (Jindal ITF's losses) −₹12 cr; Q2 includes a ₹26.7 cr prior-year tax credit (about ₹20 cr to owners without it). No pre-results consensus or broker preview was found in public sources.`,
  src: [SRC.ppt, SRC.scr, SRC.ians],
};
// Standalone volumes (presentation p.6; its sales table labels the third column "Q4 FY26", but the 6M arithmetic shows it is
// Q2FY26: pellets 356 + 222 (Q1FY26) = 578 kt for 6M FY26). Abu Dhabi DI deliveries: 29 kt (34 kt in Q1).
const VOL = [['Pipe sales', 370, 362, 293], ['Pipe production', 330, 371, 293], ['Pellet sales', 321, 282, 356], ['Pellet production', 313, 290, 407]];
// Standalone (₹ mn, presentation p.3): total income, EBITDA, PAT for Q2FY27 / Q1FY27 / Q2FY26.
const SA = [['Standalone total income', 38814, 37557, 34091], ['Standalone EBITDA incl. other income', 2654, 3410, 3349], ['Standalone PAT', 707, 1098, 793]];
const ops = {
  verticalsHead: 'Volumes (standalone, kt) and Abu Dhabi DI', geosHead: 'Profit and loss, consolidated and standalone', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: VOL.map(([k, a, q, y]) => [`${k} (${a} kt)`, r1(pct(a, q)), r1(pct(a, y))]).concat([['Abu Dhabi DI pipe deliveries (29 kt)', r1(pct(29, 34)), null]]),
  geos: [
    [`Revenue, consolidated (₹${n0(act.rev)} cr)`, r1(pct(act.rev, q1.rev)), r1(pct(act.rev, ly.rev))],
    [`Operating EBITDA, consolidated (₹${act.ebitda} cr)`, r1(pct(act.ebitda, q1.ebitda)), r1(pct(act.ebitda, ly.ebitda))],
    [`PAT to owners, consolidated (₹${act.pat} cr)`, r1(pct(act.pat, q1.pat)), r1(pct(act.pat, ly.pat))],
  ].concat(SA.map(([k, a, q, y]) => [`${k} (₹${n0(a / 10)} cr)`, r1(pct(a, q)), r1(pct(a, y))])),
  kpis: [
    ['Order book, pipes and pellets (US$ mn)', '~1,135', '–', 'Pipes ~1.8 Mt incl. the ~0.6 Mt Saudi job-work order (on hold); exports 28% by value; executes over 9-12 months'],
    ['Pipe order book (kt)', '1,726', '1,780', '1,900 kt at Mar-26 and 1,964 kt at Dec-25: still shrinking'],
    ['LOIs outside the order book (US$ mn)', '~625', '–', 'US$575 mn at the results + US$50 mn after; US$480 mn exports (CIS 430, South-East Asia 50), mostly oil and gas; production from Feb-Mar 2027'],
    ['Abu Dhabi DI order book (US$ mn)', '~195', '~188', '~177 kt; plant at ~50% utilisation, trucking-range customers only'],
    ['Consolidated net institutional debt (₹ cr)', '2,174', '2,473', 'Term debt ₹532 cr + working-capital debt net of cash ₹1,642 cr; ₹2,528 cr at Mar-26'],
    ['Standalone EBITDA margin (%)', '6.8', '9.1', 'Gross profit ~₹41/kg, down from ~₹51/kg a few quarters ago (analyst on the call; management agreed it fell "drastically")'],
    ['Abu Dhabi seamless plant (US$ mn)', '~330', '~300 (initiation)', '300 ktpa; financial closure "in next few months"; COD FY28-29'],
    ['Jindal ITF v NTPC (₹1,891 cr award)', 'Split verdict', '–', 'Division bench split 1:1 on 2-Sep-2026; third judge; next hearing 22-Jan-2027'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Vinay Kumar Gupta, President and Head Treasury', 'The main challenge is not other order cancellation, but rather delay in shipping and revenue recognition.', 'call'],
  ['Vinay Kumar Gupta, President and Head Treasury', 'Surging raw material costs, particularly for coking coal have squeezed margins in the DI pipe business. This pressure was further compounded by lower capacity utilization.', 'call'],
  ['Vinay Kumar Gupta, President and Head Treasury', 'Pellet business and profitability has been impacted and may remain impacted to some extent due to increase in the diesel prices, low Fe content in the iron ore, coupled with higher stripping ratio.', 'call'],
  ['Management, Q&A', 'We can expect Q3, Q4 onward that the margins will be moved towards, you know, double-digit.', 'call'],
  ['Management, Q&A', 'We cannot comment on exact numbers as of now, but H2 should be better than H1.', 'call'],
  ['Management, Q&A', 'Effectively, these new orders production would start against the new order sometime towards the end of the year.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const ech = i => r1(pct(ne[i], oe[i]));
const k = v => v / 1000;
const line = (S, key) => S.revenueBuild.lines.find(l => l.key === key).values;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [ // ₹'000 cr so the page's one-decimal driver format reads cleanly
    ["Pipe revenue (₹'000 cr)", line(A0, 'pipes').map(k), line(A, 'pipes').map(k)],
    ['Operating EBITDA margin (%)', A0.segments[0].marginPct, A.segments[0].marginPct],
    ["Capex (₹'000 cr)", A0.capex.map(k), A.capex.map(k)],
    ['Working capital (% of revenue)', F0.years.map(() => r1(F0.owcPct)), F.years.map(() => A.owcPctOfSales)],
    ['Tax + minorities (% of PBT)', A0.taxRate, A.taxRate],
  ],
};
const P = V.sotp.parts, ev = P[0], nd = P[1], P0 = V0.sotp.parts;
const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const at = x => Math.round((x * ev.metric + nd.value - 80) / sh); // value per share at another Sep-28E EV/EBITDA
const mcap = PX * sh, impl = (mcap - nd.value + 80) / ev.metric, need = (mcap - nd.value + 80) / ev.mult;
const rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'JINDALSAW', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-16', price: PX, priceDate: DATE,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Margin falls to 5.8% with the Gulf shut and costs up; LOIs help only from FY28. Target cut to ₹150, SELL retained',
  verdict: `A large miss: operating EBITDA ₹${act.ebitda} cr (${f1(mg(act))}% margin) against our ₹${n0(est.ebitda)} cr path, and profit to owners ₹${act.pat} cr (about ₹20 cr before a prior-year tax credit) against ₹${n0(est.pat)} cr. We cut FY27-29E EPS by ${Math.abs(ech(0))}% / ${Math.abs(ech(1))}% / ${Math.abs(ech(2))}% and the target by ${Math.abs(Math.round(pct(V.tp, prev.tp)))}% to ₹${n0(V.tp)}; at ₹${PX.toFixed(2)} the stock is ${Math.abs(Math.round(up))}% above it: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${f1(pct(act.rev, ly.rev))}% YoY, flat QoQ), in line with our path, on 26% more standalone pipe tonnes (370 kt): a water-heavy, job-work mix at lower prices, with the Middle East export book and the 0.6 Mt Saudi job-work order still idle since March.`,
    `Operating EBITDA ₹${act.ebitda} cr (${f1(pct(act.ebitda, ly.ebitda))}% YoY) at ${f1(mg(act))}%, against our ${f1(mg(est))}% and Q1's ${f1(mg(q1))}%: coking-coal and freight costs up, domestic DI over-supply and slow Jal Jeevan payments, pellets hurt by a higher stripping ratio, Abu Dhabi DI at ~50% utilisation. Profit to owners ₹${act.pat} cr (${f1(pct(act.pat, ly.pat))}% YoY) includes a ₹26.7 cr prior-year tax credit.`,
    'The good news is in orders and cash: US$1,135 mn confirmed (~1.8 Mt) plus US$625 mn of LOIs, US$480 mn of them exports to CIS and South-East Asia, mostly oil and gas, but production starts only in Feb-Mar 2027. Net institutional debt fell to ₹2,174 cr (₹2,473 cr in June) as working capital released.',
    `What changed: margins. EBITDA margin ${A.segments[0].marginPct.map(f1).join(' / ')}% for FY27-29E (was ${A0.segments[0].marginPct.map(f1).join(' / ')}%); Abu Dhabi seamless now ~US$330 mn. Same 6x Sep-28E EV/EBITDA. At ₹${Math.round(PX)} the stock implies ~₹${n0(need)} cr of Sep-28E EBITDA at that multiple, above the FY24-25 peak (₹3,326 / 3,444 cr).`,
  ],
  results, ops, quotes,
  view: [
    `The initiation said Jindal Saw's 16-17% margins of FY24-25 came from an export-heavy mix and full plants, and that neither was coming back soon. Q2 is that thesis with the volume turned up: more tonnes than a year ago, but water pipes, job work and idle Gulf capacity, so the margin fell to ${f1(mg(act))}%, the lowest quarter in more than 20 years of Screener data (the previous low was 5.9% in Q3FY22). Management's own "H2 better than H1" is now a low bar (H1 margin ${f1((act.ebitda + q1.ebitda) / (act.rev + q1.rev) * 100)}%).`,
    `We keep FY27E revenue close to the initiation (₹${n0(F.sales[0])} cr, +${f1(pct(F.sales[0], old.sales[0]))}%) because management now expects FY27 pipe volumes above FY26, but cut the EBITDA margin to ${f1(A.segments[0].marginPct[0])}% (H2 ~9%: Q3 about 8%, Q4 near 10% as the mix shifts). FY28E: ${f1(A.segments[0].marginPct[1])}% (was ${f1(A0.segments[0].marginPct[1])}%): the export LOIs are mostly oil-and-gas work, priced, management says, with "sufficient cushion", but pellets (stripping ratio) and domestic DI (over-supply) have lost margin for longer than one quarter. FY29E ${f1(A.segments[0].marginPct[2])}%. Working capital came down, so we model it at 30% of revenue (was 32%), which lowers net debt; Abu Dhabi seamless capex rises ~₹280 cr; interest is unchanged. Net: EPS ${ech(0)}% / ${ech(1)}% / ${ech(2)}%.`,
    'What would make us wrong: a logistics route for the Saudi job-work order (management and the buyer are working on one), a double-digit margin as early as Q3, or a win for Jindal ITF in the NTPC case (₹1,891 cr award; third judge, hearing 22-Jan-2027). One gap: the deck now calls the 51% Saudi SAW company a step-down subsidiary (we had it as an equity-accounted JV); its capex is not disclosed and stays out of our numbers.',
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, less Sep-27E net debt ₹${n0(-nd.value)} cr and ₹80 cr minorities`, Math.round(V.sotp.equity / sh)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ~${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 6x Sep-28E operating EBITDA, from Jindal Saw's own one-year-forward EV/EBITDA median since 2021 (5.6x) moved by the steel-pipe peers' re-rating (+5.5%); one quarter does not change that evidence. Sep-28E EBITDA falls ${f1(-pct(ev.metric, P0[0].metric))}% to ₹${n0(ev.metric)} cr and Sep-27E net debt rises ₹${n0(-nd.value + P0[1].value)} cr (lower cash earnings, more Abu Dhabi capex, partly offset by working capital), so the target falls to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(up))}% below the 19-Oct-2026 close of ₹${PX.toFixed(2)} (₹${PX0.toFixed(2)} on 16-Oct; ₹${prev.price} at initiation). At the price the stock trades at ${f1(impl)}x our Sep-28E EBITDA; Elara's 6.5x (Apr-2026) on our numbers gives ₹${at(6.5)}, still a SELL.`,
    scen: [['Bear', SC.bear.tp, '4.5x: the Gulf stays shut into FY28, DI over-supply persists, Abu Dhabi adds debt before profit; margin 200 bp lower'], ['Base', V.tp, '6x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '6x on bull earnings: Hormuz reopens in H2FY27, Saudi job work and Gulf exports ship, seamless recovers; margin 200 bp higher, growth 4 pt faster']],
  },
  risks: [
    'Upside risk to our SELL: a shipping route opens for the 0.6 Mt Saudi job-work order or the Strait of Hormuz reopens, refilling idle capacity quickly.',
    'The US$625 mn LOIs convert fast and at export margins; margins reach double digits in Q3 rather than later.',
    'Jindal ITF wins the NTPC arbitration case (₹1,891 cr award plus interest; Jindal Saw owns 56.42%).',
    'Downside: pellet costs (stripping ratio, low-grade ore), coking coal and DI prices; Abu Dhabi seamless cost overrun (already US$300 to 330 mn) and Saudi project debt before profit.',
  ],
  estimates,
  keyFinNote: 'PAT and EPS to owners (after minorities; Jindal ITF\'s losses make minorities negative). FY27E includes the ₹26.7 cr prior-year tax credit of Q2. Historical DPS as derived from Screener\'s payout row; the declared FY26 dividend was ₹2 a share (₹128 cr).',
  asOfNote: 'Written with information public by the end of 19-Oct-2026: the 16-Oct-2026 results and investor presentation (filed after market hours), results-day news (IANS, 16-Oct), the earnings call held at 15:00 IST on 19-Oct-2026, and the 19-Oct-2026 closing price (Screener.in daily series; 20-Oct-2026 was a market holiday). Q2FY27 figures are not yet in the model\'s quarterly tables (engine 45-day rule); they are carried in this note.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`JINDALSAW Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate} (model ${M.price.last} on ${M.price.lastDate}), upside ${out.upside}%, bull ${out.bull} bear ${out.bear}; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} (${f1(mg(est))}%) oi ${f1(est.oi)} int ${f1(est.int)} dep ${f1(est.dep)} PBT ${Math.round(est.pbt)} PAT ${Math.round(est.pat)} EPS ${est.eps.toFixed(2)}; EPS ${oe.map(v => v.toFixed(2)).join('/')} -> ${ne.map(v => v.toFixed(2)).join('/')} (${[0, 1, 2].map(ech).join('/')}%); EV ${Math.round(ev.metric)} x${ev.mult} ND ${Math.round(nd.value)} (was ${Math.round(P0[0].metric)}, ${Math.round(P0[1].value)}); implied ${f1(impl)}x need ${Math.round(need)}; 6.5x ${at(6.5)}`);

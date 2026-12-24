// BSOFT (Birlasoft) Q2FY27 results update (dated 29-Oct-2026, the trading day after the 28-Oct-2026 results and call).
// Writes data/raw/BSOFT/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/BSOFT.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js BSOFT && node tools/authoring/BSOFT.update-Q2FY27.js && node src/model.js BSOFT
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BSOFT', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BSOFT.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`BSOFT model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares || 27.9506;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 29-Oct-2026 close). The call was held live on 28-Oct-2026 18:30 IST; the transcript
// was filed with the exchanges on 4-Nov-2026 and is used only for what was said on the call.
const SRC = {
  iu: { t: 'Birlasoft Investor Update and fact sheet Q2 FY27, filed with BSE/NSE 28-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/54a33d31-be6f-4ea3-8f0a-0794a0f4f5eb.pdf' },
  call: { t: 'Birlasoft Q2FY27 earnings call, 28-Oct-2026 18:30 IST (transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c2af3076-540a-490f-b467-5b73ddbaf80d.pdf' },
  bt: { t: 'Business Today, 29-Oct-2026 11:01 IST (share move, broker targets, Nomura preview figures, Bloomberg consensus target)', url: 'https://www.businesstoday.in/markets/stocks/story/birlasoft-shares-jump-12-as-q2-marks-first-qoq-growth-after-six-quarters-targets-564447-2026-10-29' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily price series', url: 'https://www.screener.in/company/BSOFT/consolidated/' },
};

// GAM's Q2 estimate = the path stated in the initiation (assumptions _why/_marginWhy at 30-Sep-2026): US$ revenue
// +1% QoQ from Q1's US$145.2 m, INR/USD 95.5, EBITDA margin ~15.0% (half the 170-200 bp wage hike absorbed),
// D&A at Q1's Rs19.3 cr, other income at Q1's Rs29.0 cr, finance cost at Q1's Rs4.3 cr, tax 29.5%; 27.9506 cr shares.
const est = { usd: 145.2 * 1.01 };
est.rev = est.usd * 95.5 / 10; est.ebitda = est.rev * 0.15; est.pbt = est.ebitda - 19.3 + 29.0 - 4.3;
est.pat = est.pbt * (1 - 0.295); est.eps = est.pat / 27.9506;
const act = { rev: 1416.2, usd: 148.3, ebitda: 215.3, dep: 25.1, oi: 42.5, fin: 7.7, pbt: 225.0, pat: 159.6, eps: 5.67 };
const q1 = { rev: 1379.4, usd: 145.2, ebitda: 222.8, pbt: 228.2, pat: 161.0, eps: 5.72 };
const ly = { rev: 1328.9, usd: 150.7, ebitda: 213.3, pbt: 210.0, pat: 116.1, eps: 4.16 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue (US$ m)', a: act.usd, e: est.usd, c: null, y: ly.usd, q: q1.usd, f: 'n1' },
    { k: 'CC growth QoQ (%)', a: 2.1, e: 1.0, c: 1.0, y: null, q: 0.3, f: 'pct', pp: true, note: 'Consensus = Nomura preview' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'EBIT margin (%)', a: 13.4, e: (est.ebitda - 19.3) / est.rev * 100, c: 13.0, y: 14.5, q: 14.7, f: 'pct', bp: true, note: 'Consensus = Nomura preview' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: US$ +1% QoQ, ₹95.5/US$, EBITDA margin 15.0%, D&A, other income and finance cost at Q1 levels, tax 29.5%. Q2FY26 PAT was depressed by a 44.7% tax rate (one-time US federal tax provision): YoY PAT +37.5% overstates the trend; PBT rose 7.1%. No pre-results PAT poll found; consensus rows are Nomura's preview as reported by Business Today.`,
  src: [SRC.iu, SRC.scr, SRC.bt],
};

const ops = {
  // Company gives vertical/service-line growth in US$ (= CC this quarter: US$ and CC both +2.1% QoQ). YoY from the
  // revenue mix x US$ revenue (Q2FY26 US$150.7 m, Q1FY27 US$145.2 m, Q2FY27 US$148.3 m).
  verticals: [['Manufacturing (US$)', 5.2, 4.0], ['BFSI (US$)', 3.6, 2.0], ['Lifesciences & Services (US$)', 2.1, -9.4], ['Energy & Utilities (US$)', -6.6, -9.0], ['Service line: Digital & Data', 3.4, -3.1], ['Service line: ERP', 2.9, 1.3], ['Service line: Infra', -6.6, -1.6]],
  geos: [['Americas (US$, 83.5% of revenue)', 2.9, -6.9], ['Rest of the World (US$)', -1.4, 38.8], ['Total, constant currency', 2.1, -1.1], ['Total, US$', 2.1, -1.6]],
  kpis: [
    ['Deal TCV (US$ m)', '116', '169', 'New wins US$47 m (Q1 57), renewals US$69 m; H1 TCV US$285 m, +15% YoY'],
    ['Top 5 / Top 10 clients, LTM share (%)', '44.2 / 57.0', '43.4 / 56.2', 'Concentration rising (Q2FY26: 39.2 / 53.3)'],
    ['Active clients', '209', '213', 'US$1 m+ clients 68 (72); US$5 m+ 22 (23); US$10 m+ 12 (10)'],
    ['Headcount', '11,142', '11,057', 'Net +85; LTM attrition 11.1% (11.7%)'],
    ['Utilisation (%)', '82.5', '81.7', 'CFO: near best-in-class, seen steady'],
    ['Offshore revenue share (%)', '61.4', '60.0', 'Q2FY26: 53.9%'],
    ['DSO (days)', '51', '55', 'Two-year best; collections US$164 m'],
    ['Cash and equivalents (₹ cr)', '2,879', '2,879', 'US$300.4 m; OCF ₹234 cr in the quarter'],
    ['Hedge book (US$ m)', '15.0 @ 92.1', '43.0 @ 90.9', 'Smaller book, smaller FX losses in other income'],
    ['Interim dividend (₹/share)', '3.00', '-', 'Declared with results'],
  ],
  src: [SRC.iu, SRC.call],
};

const quotes = [
  ['Angan Guha, CEO & MD', 'We are pretty confident that H2 performance, financial performance, will be better than H1 performance.', 'call'],
  ['Angan Guha, CEO & MD', 'If we can execute order book between now and, let\'s say, January or February, we expect 4Q to be our strongest quarter, but that is as of today.', 'call'],
  ['Angan Guha, CEO & MD', 'On the order book, I think we did not do a good job ... some of the deals got pushed out to Q3, not that we lost any deals.', 'call'],
  ['Chandrasekar Thyagarajan, CFO', 'Increment ate up about 170 basis points of margin on a quarter-on-quarter basis.', 'call'],
  ['Chandrasekar Thyagarajan, CFO', 'On a steady-state basis, our endeavour is to stay at or about the 15% range.', 'call'],
  ['Chandrasekar Thyagarajan, CFO', 'The E&U vertical ... recorded some softness due to ramp down of work for a customer in Europe. While we do not expect any further downside on that front, we do not see a bounce back in the short-term either.', 'call'],
  ['Angan Guha, CEO & MD', 'From a demand perspective, it is still steady. It\'s not getting worse, but it\'s not getting better either.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const oldA = { usd: [586.4, 607.4, 637.7], fx: [95.5, 96.9, 98.4] };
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
    ['US$ revenue (US$ m)', oldA.usd, A.usdBuild.usdRevM],
    ['INR/US$', oldA.fx, A.usdBuild.inrPerUsd],
    ['D&A (₹ cr)', [77.7, 82.7, 87.9], F.dep],
    ['Other income (₹ cr)', [115, 145, 166], F.otherIncome],
  ],
};
const chg = i => r1((ne[i] / oe[i] - 1) * 100);

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'BSOFT', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Growth returns, but D&A and leases eat the beat; the stock has run past our target: down to ${rating}`,
  verdict: `A clear beat on revenue (+2.1% CC QoQ vs our +1%) and margin (15.2% vs ~15.0%); PAT ₹${n0(act.pat)} cr was 5% above our path. We raise revenue ~1-2% but FY28-29E EPS ${chg(1)}% / ${chg(2)}% (higher D&A and lease interest from the new offices); target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). The stock rose 11.9% to ₹${n0(M.price.last)} on 29-Oct, ${V.upside < 0 ? `${r1(-V.upside)}% above our target` : `${r1(V.upside)}% below our target`}: ${rating} (from ${prev.rating}).`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+6.6% YoY, +2.7% QoQ); US$148.3 m, +2.1% QoQ in CC: the first sequential growth after six quarters. Manufacturing +5.2%, BFSI +3.6%, LSS +2.1%; E&U fell ~7% on a European client ramp-down.`,
    `EBITDA margin 15.2% after a ~170 bp wage hit (CFO), offset by utilisation (82.5%), offshore mix (61.4%) and better quality of revenue. But D&A jumped 30% QoQ to ₹25 cr and finance cost to ₹7.7 cr (tech infrastructure, new offices): PBT fell 1.4% QoQ.`,
    `Weak spot: deal intake. TCV US$116 m with new wins only US$47 m (Q1 57); the CEO says deals slipped to Q3/Q4, not lost. Top-5 share rose to 44.2%; active clients fell to 209.`,
    `What changed: FY27E US$ revenue to US$${A.usdBuild.usdRevM[0]} m (was 586.4; -0.6% YoY), margins unchanged at ~15.5%; D&A, finance cost and other income all higher. P/E 13.5x Sep-28E unchanged; the rating moves only because the price did.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the bottom we assumed at initiation, a quarter earlier than we modelled: growth was broad-based across three of four verticals and two of three service lines, and management now says H2 will be better than H1, with Q4 potentially the strongest quarter. The initiation thesis (stable ~15% margin, a slow US$ recovery, idle cash) is intact.',
    `We raise FY27E US$ revenue to US$${A.usdBuild.usdRevM[0]} m (H1 actual US$293.5 m, Q3 +0.3% with normal furloughs, Q4 +2.0% on renewals) and FY28E growth to 4.0% (from 3.6%); FY29E +5.0% unchanged. Rupee revenue rises ${r1((F.sales[0] / old.sales[0] - 1) * 100)}% / ${r1((F.sales[1] / old.sales[1] - 1) * 100)}% / ${r1((F.sales[2] / old.sales[2] - 1) * 100)}%. We do not chase the quarter further: net-new TCV is soft (US$47 m), E&U will not recover near term and concentration is rising.`,
    `Below EBITDA the quarter changes the evidence: D&A (₹25 cr a quarter, from ₹19 cr) and lease interest are stepping up with capex on tech infrastructure and offices, which we now model at ₹${A.capex.join('/')} cr. Other income is higher (₹150 cr FY27E) as the hedge book shrank. Net: FY27E EPS +${chg(0)}%, FY28E ${chg(1)}%, FY29E ${chg(2)}%. Capital allocation is unchanged ("The Board is seized of it"): a buyback stays outside our numbers.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA + net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `Method and multiple unchanged (13.5x Sep-28E EPS: Birlasoft's own forward-P/E median since Apr-2021 x the IT peers' de-rating, set at initiation); a month on, nothing is rolled forward. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(-V.upside)}% below the 29-Oct-2026 close of ₹${n0(M.price.last)}; the stock rose 11.9% that day from ₹306.10. Post-results broker targets ₹300-420 (Nuvama 300, 360 One 310, Nirmal Bang 317, Nomura 330, Axis 420; Bloomberg consensus ₹347): our target sits inside the range, below consensus.`,
    scen: [['Bear', SC.bear.tp, '11x: US$ revenue shrinks again (top-5 client cuts, E&U and ERP slide), margin toward 13-14%'], ['Base', V.tp, '13.5x Sep-28E'], ['Bull', SC.bull.tp, '18.5x: the larger sales team converts, US$ growth 6-8% from FY28, margin 16%+, buyback']],
  },
  risks: [
    'Upside to a HOLD: Q4 renewals and slipped deals land and growth holds at ~2% a quarter; a buyback or special dividend from ₹2,879 cr of cash (~36% of market value).',
    'Deal intake: net-new TCV of US$47 m does not support mid-single-digit growth for long; slippages may become losses.',
    'Concentration: top-5 clients are 44% of LTM revenue; E&U and the Q4FY26 MedTech issue show how one client can move a quarter.',
    'Margin: wage hike, sales investment and AI price give-backs (CEO: "immense" pricing pressure in competitive deals); D&A and lease costs keep rising.',
    'Rupee appreciation (each 1% ≈ 1% of revenue); US tariffs and macro hitting manufacturing clients.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the 28-Oct-2026 results and investor update, the 28-Oct-2026 earnings call (quotes as said on the call; wording per the exchange-filed transcript), results-day news and broker targets reported on 29-Oct-2026, and the 29-Oct close (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`BSOFT Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${r1(est.pat)} vs act ${act.pat}; est rev ${r1(est.rev)} vs ${act.rev}; EPS chg ${chg(0)}/${chg(1)}/${chg(2)}`);

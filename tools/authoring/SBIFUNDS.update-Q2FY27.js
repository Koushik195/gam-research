// SBI Funds Management Q2FY27 results update (dated 26-Oct-2026, the trading day after the 23-Oct-2026 results and call).
// Writes data/raw/SBIFUNDS/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/SBIFUNDS.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js SBIFUNDS && node tools/authoring/SBIFUNDS.update-Q2FY27.js && node src/model.js SBIFUNDS
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SBIFUNDS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SBIFUNDS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-26';
if (M.meta.asOf !== DATE) throw new Error(`SBIFUNDS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 26-Oct-2026 close). The results and call came on Friday 23-Oct-2026 after the market;
// the stock reacted on Monday 26-Oct. We did not obtain the company's own release or the call transcript: figures are
// from Screener (consolidated) and results-day coverage, and the call is quoted from published call summaries.
const SRC = {
  call: { t: 'SBI Funds Management Q2FY27 earnings call, 23-Oct-2026, as summarised by Cofacto Research (compoundingai.in, 24-Oct-2026)', url: 'https://compoundingai.in/market-news/sbifunds-q2-fy27-earnings-call' },
  sov: { t: 'Sovrenn, "SBI Funds Management Q2 FY27 concall: Rs 13.14 lakh cr AUM & outlook", 23-Oct-2026', url: 'https://www.sovrenn.com/knowledge/sbi-funds-management-q2-fy27-concall-rs-13-14-lakh-cr-aum-outlook' },
  bt: { t: 'Business Today, "SBI Funds Management stock falls on Q2 earnings", 26-Oct-2026 13:59 IST (standalone results, AUM, SIP and customer data)', url: 'https://www.businesstoday.in/markets/stocks/story/sbi-funds-management-stock-falls-on-q2-earnings-check-details-563603-2026-10-26' },
  fp: { t: '5paisa, "SBI Funds Management Q2 profit falls 6%", 26-Oct-2026 (consolidated results)', url: 'https://www.5paisa.com/blog/sbi-funds-management-q2-profit-falls-6-percent' },
  ians: { t: 'IANS via Investment Guru India, "SBI Funds hits record low after Q2 profit miss", 26-Oct-2026 15:38 IST (Equirus Securities: market shares, opex, Long, Rs540)', url: 'https://investmentguruindia.com/newsdetail/sbi-funds-hits-record-low-after-q2-profit-miss-stock-falls-24-pc-below-ipo-price969282' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closes', url: 'https://www.screener.in/company/SBIFUNDS/consolidated/' },
};

// GAM's Q2 estimate = the initiation's path (assumptions.revenueBuild._why): MF QAAUM from Q1's Rs12,609 bn +3% QoQ
// ("then ~3% a quarter"), FY27E yield 36.4 bps on consolidated revenue, EBITDA margin 79.8% (FY27E), other income ~Rs110 cr
// a quarter of treasury (~7.5% a year) plus ~Rs4 cr associate share, depreciation Rs50 cr / 4, lease interest Rs10 cr / 4,
// tax 25%, 203.65 cr shares.
const est = { aum: 12609 * 1.03 };
est.rev = est.aum * 36.4 / 100 / 4; est.ebitda = est.rev * 0.798; est.oi = 114;
est.pbt = est.ebitda + est.oi - 50 / 4 - 10 / 4; est.pat = est.pbt * 0.75; est.eps = est.pat / sh;
const yld = (rev, aum) => rev * 4 / aum * 100; // consolidated revenue from operations / MF QAAUM, bps annualised
const act = { aum: 13140, rev: 1193, ebitda: 913, oi: 50, pbt: 941, pat: 701, eps: 3.44 };
const q1 = { aum: 12609, rev: 1153, ebitda: 923, oi: 242, pbt: 1151, pat: 880, eps: 4.32 };
const q2fy26 = { aum: 13140 / 1.10, rev: 1095, ebitda: 866, oi: 108, pbt: 961, pat: 746, eps: 3.66 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'MF QAAUM (₹ bn)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue yield on MF QAAUM (bps)', a: yld(act.rev, act.aum), e: yld(est.rev, est.aum), c: null, y: yld(q2fy26.rev, q2fy26.aum), q: yld(q1.rev, q1.aum), f: 'n1' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'Consolidated (Screener basis). GAM est. = the initiation\'s path: MF QAAUM +3% QoQ, 36.4 bps yield, 79.8% EBITDA margin, ~₹114 cr other income, 25% tax. No published consensus was found; coverage called the quarter "weaker-than-anticipated" (IANS). Q2FY26 QAAUM implied from the reported +10% YoY. Standalone: revenue ₹1,187.4 cr (+9%), PAT ₹693.5 cr (−6%).',
  src: [SRC.scr, SRC.fp, SRC.bt, SRC.ians],
};

// Operating metrics. The page's tables are headed for verticals/geographies (TCS template): here the rows are AUM categories
// and flow comparisons, and the columns are plain QoQ / YoY growth in %.
const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [['MF QAAUM (all)', g(13140, 12609), 10.0], ['Active (non-passive)', g(8986, 12609 - 4032), 9.0], ['Equity QAAUM', 5.6, null], ['Passive', g(4154, 4032), 11.0], ['Liquid', null, 31.0], ['SIP AUM', null, 15.0]],
  geos: [['Industry equity QAAUM', 6.6, null], ['SBI equity QAAUM', 5.6, null], ['SIF AUM (SBI)', g(44, 35), null]],
  kpis: [
    ['MF QAAUM market share (%)', '15.0', '15.1', 'Largest AMC; passive QAAUM ₹4,154 bn, the largest in India'],
    ['Equity QAAUM share (%)', '12.53', '12.65', 'Equity QAAUM +5.6% QoQ vs industry +6.6% (Equirus)'],
    ['SIP inflow share, last month (%)', '12.0', '12.65', 'September vs June; SIP AUM share 11.59% (11.64%)'],
    ['New SIP registrations (m) / share (%)', '1.9 / 9.94', '– / 10.6', 'Quarter'],
    ['Yields: equity / debt / liquid (bps)', '62-63 / 30-35 / 11-12', '~62 / – / ~11', 'Joint CEO on the call; QoQ dip from mix, "not commissions"'],
    ['Revenue yield on QAAUM, consolidated (bps)', r1(yld(act.rev, act.aum)).toFixed(1), r1(yld(q1.rev, q1.aum)).toFixed(1), 'Our arithmetic; Equirus 36.1 bps standalone (−0.6 bp QoQ)'],
    ['Operating expenses (₹ cr)', '280', '230', 'Screener; +22% QoQ, +31% YoY (Equirus: opex +24.3% YoY to ₹301 cr incl. depreciation)'],
    ['Employee cost increase QoQ (₹ cr)', '27-28', '–', '~60% recurring (CFO); ~₹50 cr incremental spend in all'],
    ['SIF AUM (₹ bn)', '44', '35', '16%+ share of the SIF segment'],
    ['Unique customers (cr) / folios (cr)', '1.85 / 2.27', '–', '+10% / +12% YoY'],
  ],
  src: [SRC.call, SRC.sov, SRC.bt, SRC.ians],
};

const quotes = [
  ['Amol Joshi, CFO', 'On the one-time IT and HR spend: it "will be definitely moderated ... reduced to a large extent"; only "a very small part" may remain until the end of FY2026-27.', 'call'],
  ['Amol Joshi, CFO (as summarised)', 'About 60% of the ~₹27-28 cr QoQ rise in employee cost is recurring; the Q2 employee cost should be treated as the run rate, while the hiring-related 30-40% moderates.', 'call'],
  ['Srinivas Jain, Joint CEO (as summarised)', 'Equity yields ~62-63 bps, debt 30-35 bps, liquid 11-12 bps; overall yields are up 1-2 bps YoY and the QoQ dip reflects asset mix, not commissions.', 'call'],
  ['Management (as summarised)', 'Some cloud and AI costs will persist; the in-house data centre goes live in H2FY27 and should moderate part of them. No exceptional ESOP cost increase is expected in FY27.', 'call'],
  ['Management', 'Described flows as "wholesome" and said the company will return with "better results" in Q3.', 'call'],
  ['Debasish Mishra, MD & CEO', 'Closing: the focus stays on "trust, efficiency, productivity".', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build.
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
    ['MF AAAUM growth (%)', [9, 14, 13], [9.6, 13, 13]],
    ['Revenue yield on MF AAAUM (bps)', [36.4, 36.5, 36.5], [36.3, 36.3, 36.2]],
    ['Other income (₹ cr)', [596, 546, 653], F.otherIncome.map(Math.round)],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = r1(V.upside);
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const ch = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'SBIFUNDS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-23', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `AUM ahead, costs and treasury behind: EPS cut ~3%, target to ₹${n0(V.tp)}; the 12% fall makes it a ${rating}`,
  verdict: `A miss. AUM and revenue beat our path, but a ₹50 cr step-up in spend took the margin to 76.5% and treasury income fell to ₹50 cr, so PAT of ₹701 cr was 10% below our ₹${n0(est.pat)} cr. We cut FY27-29E EPS by ${Math.min(-ch(0), -ch(1), -ch(2))}-${Math.max(-ch(0), -ch(1), -ch(2))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)}, ${up}% upside: ${rating} by the house rule (was ${prev.rating}).`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+8.9% YoY, +3.4% QoQ) on MF QAAUM of ₹13,140 bn (+4.2% QoQ, ~10% YoY; our path +3%): a 1% beat. The yield slipped to ${r1(yld(act.rev, act.aum))} bps (Q1 ${r1(yld(q1.rev, q1.aum))}) as liquid AUM grew 31% YoY.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin 76.5% (Q1 80.1%; our 79.8%): expenses +22% QoQ to ₹280 cr on ~₹50 cr of extra people, technology, cloud and AI spend. The CFO says the one-time part fades from Q3, but ~60% of the employee step-up is recurring.`,
    `Other income fell to ₹${act.oi} cr (Q1 ₹242 cr), so PBT fell 18% QoQ and PAT ₹${act.pat} cr was −6% YoY and −20% QoQ. The stock hit a record low of ₹433.55 intraday on 26-Oct and closed at ₹${n0(M.price.last)} (−2.4%), 12% below our initiation price.`,
    `Flow share is slipping: equity QAAUM share 12.53% (−12 bp QoQ), SIP-inflow share 12.0% in September (12.65% in June). We raise FY27E AUM growth to 9.6% but cut FY28E to 13% and the yield by 0.1-0.3 bp; margins come down 160-190 bp. The 28x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation called SBI the scale-and-cost leader whose growth lags the industry as it loses share in passives and debt, fairly priced at 28x. Q2 confirms the lag but undermines the cost case: opex/AUM rose to ~8.5 bps annualised (FY26 ~7.6) as management invests in people, alternates, cloud and AI. We had assumed operating leverage would add ~80 bp of margin by FY29E; we now assume costs grow ~11-12% a year, close to revenue, and hold the margin near 78-79%.',
    'AUM was better than we feared: QAAUM +4.2% QoQ, led by liquid (+31% YoY) and active funds, with SIFs (₹44 bn, 16%+ share) and new launches (a Category 3 AIF, four more SIFs) adding later. But the mix is diluting the yield, and equity and SIP share keep slipping, so we trim FY28E AUM growth to 13% and hold the yield at 36.2-36.3 bps.',
    `Treasury income is volatile (₹-43 cr in Q4FY26, ₹242 cr in Q1, ₹50 cr in Q2): we cut FY27E other income to ₹${n0(F.otherIncome[0])} cr. Net: FY27E EPS ${ch(0)}%, FY28E ${ch(1)}%, FY29E ${ch(2)}%. The rating moves to ${rating} only because the price fell 12% since 30-Sep: upside is ${up}%, at the edge of the BUY band.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus treasury`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the 28x multiple (the listed AMCs' median forward P/E on 30-Sep-2026, set at initiation because SBI's own listed history is short); four weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${up}% above the 26-Oct-2026 close of ₹${n0(M.price.last)}: ${rating} under the house rule (BUY at +15% or more). The call is marginal: a 1% lower target would make it HOLD. Equirus kept "Long" with ₹540 after the results; pre-results targets were higher (Jefferies ₹710, MOSL ₹720).`,
    scen: [['Bear', SC.bear.tp, '26.5x: equity markets fall, share losses continue, SEBI cuts TERs; growth 6 pts lower, margin 3 pts lower'], ['Base', V.tp, '28x Sep-28E EPS'], ['Bull', SC.bull.tp, '36x: SBI branches sell more active equity and SIFs, alternates scale; growth 4 pts higher, margin 1 pt higher']],
  },
  risks: [
    'Equity markets: about two-thirds of QAAUM is active; a 10% fall in AUM cuts EPS by about as much, and treasury income falls with it.',
    'Share loss: equity QAAUM and SIP-inflow shares are slipping; passive and debt share loss (EPFO ETF flows) dilutes growth and yield.',
    'Costs: the Q2 step-up proves more recurring than the ~60% guided as alternates, PMS and the sales force are built.',
    'Regulation: further TER or distributor-commission changes from SEBI.',
    'Treasury volatility: other income swung from ₹-43 cr to ₹242 cr to ₹50 cr in three quarters.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 26-Oct-2026: the 23-Oct-2026 results and earnings call (as reported and summarised on 23-26 Oct), results-day news and broker comment (Equirus, 26-Oct), and the 26-Oct closing price (Screener.in). The company\'s release and the call transcript were not obtained directly.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`SBIFUNDS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} vs ${act.rev}, est PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS chg ${ch(0)}/${ch(1)}/${ch(2)}`);

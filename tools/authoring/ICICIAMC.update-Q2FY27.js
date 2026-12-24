// ICICI Prudential AMC Q2FY27 results update (dated 13-Oct-2026, the trading day after the 12-Oct-2026 results and call).
// Writes data/raw/ICICIAMC/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/ICICIAMC.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js ICICIAMC && node tools/authoring/ICICIAMC.update-Q2FY27.js && node src/model.js ICICIAMC
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ICICIAMC', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ICICIAMC.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-13';
if (M.meta.asOf !== DATE) throw new Error(`ICICIAMC model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 13-Oct-2026 close). The call was held on 12-Oct-2026 (evening); the transcript was posted later.
const SRC = {
  call: { t: 'ICICI Prudential AMC Q2FY27 earnings call, 12-Oct-2026 (transcript on the company site)', url: 'https://www.icicipruamc.com/blob/investor-relations/IR_Documents/Transcript_Earnings_Q2_FY27.pdf' },
  fp: { t: '5paisa, "ICICI Prudential AMC Q2 profit rises 6% to ₹889 crore", 13-Oct-2026 (results release figures)', url: 'https://www.5paisa.com/blog/icici-prudential-amc-q2-profit-889-crore-aum' },
  ind: { t: 'INDmoney, ICICI Prudential AMC Q2 results (expense lines from the investor presentation), 13-Oct-2026', url: 'https://www.indmoney.com/blog/stocks/icici-prudential-amc-q2-results' },
  bt: { t: 'Business Today, "ICICI Prudential AMC Q2 results beat estimates: here\'s what brokerages say", 13-Oct-2026 08:45 IST (Jefferies, Emkay)', url: 'https://www.businesstoday.in/markets/stocks/story/icici-prudential-amc-q2-results-beat-estimates-heres-what-brokerages-say-561152-2026-10-13' },
  scr: { t: 'Screener.in quarterly results (standalone) and daily closes', url: 'https://www.screener.in/company/ICICIAMC/' },
};

// GAM's Q2 estimate = the initiation's path (assumptions.revenueBuild._why): MF QAAUM from Q1's Rs11,172 bn +2.75% QoQ
// (the "~2.5-3% a quarter" to FY27E AAAUM Rs11,693 bn), FY27E yield 55.5 bps, EBITDA margin 72.8%, other income ~Rs75 cr a
// quarter (~7.5% a year on the book), depreciation Rs116 cr / 4, lease interest Rs19 cr / 4, tax 25%, 49.43 cr shares.
const est = { aum: 11172 * 1.0275 };
est.rev = est.aum * 55.5 / 100 / 4; est.ebitda = est.rev * 0.728; est.opex = est.rev - est.ebitda; est.oi = 75;
est.pbt = est.ebitda + est.oi - 116 / 4 - 19 / 4; est.pat = est.pbt * 0.75; est.eps = est.pat / 49.43;
const yld = (rev, aum) => rev * 4 / aum * 100; // revenue from operations / MF QAAUM, bps annualised
const act = { aum: 11610, rev: 1674, opex: 459, ebitda: 1215, oi: 17, pbt: 1198, pat: 889, eps: 17.99 };
const q1 = { aum: 11172, rev: 1564, opex: 432, ebitda: 1133, oi: 181, pbt: 1281, pat: 965, eps: 19.52 };
const q2fy26 = { aum: 10150, rev: 1439, opex: 388, ebitda: 1051, oi: 72, pbt: 1093, pat: 838, eps: 838 / 49.43 };
const mg = o => o.ebitda / o.rev * 100;
const cons = 889 / 1.04; // Emkay: PAT "beat estimates by 4%"
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Emkay est.', 'Var. vs Emkay', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'MF QAAUM (₹ bn)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue yield on MF QAAUM (bps)', a: yld(act.rev, act.aum), e: yld(est.rev, est.aum), c: 57.5, y: yld(q2fy26.rev, q2fy26.aum), q: yld(q1.rev, q1.aum), f: 'n1', note: 'Emkay column: yield as quoted by Emkay' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: 72.6, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: cons, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's path: MF QAAUM +2.75% QoQ, 55.5 bps revenue yield, 72.8% EBITDA margin, ~₹75 cr other income, 25% tax. Emkay est. PAT is implied by its "beat by 4%"; no published consensus was found. Yield = revenue from operations (incl. PMS/AIF and advisory fees) ÷ MF QAAUM, annualised. Q2FY26 EPS on today's 49.43 cr shares (post bonus/split). Comparatives as restated for the ICICI Venture AIF rights (Apr-2026).`,
  src: [SRC.fp, SRC.ind, SRC.scr, SRC.bt],
};

// Operating metrics. The page's tables are headed "Industry vertical / Geography" and "QoQ CC / YoY CC" (TCS template):
// here the rows are AUM categories and industry comparisons, and the columns are plain QoQ / YoY growth in %.
const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [['MF QAAUM (all)', g(11610, 11172), 14.4], ['Active schemes', g(9590, 9247), 11.1], ['Equity & equity-oriented', g(6590, 6312), 16.3], ['Equity-oriented hybrid', g(2290, 2215), g(2290, 1910)], ['PMS', g(30791, 29000), 21.4], ['Alternates (PMS+AIF+advisory)', g(80965, 79400), null]],
  geos: [['Industry MF QAAUM', 5.1, 13.4], ['Industry equity QAAUM', null, 15.3], ['Industry passive QAAUM', 3.1, 23.0], ['ICICI MF QAAUM', g(11610, 11172), 14.4], ['ICICI equity QAAUM', g(6590, 6312), 16.3]],
  kpis: [
    ['MF QAAUM market share (%)', '13.3', '13.4', 'Second-largest AMC; industry QAAUM grew faster QoQ (5.1% vs 3.9%)'],
    ['Equity & equity-oriented share (%)', '13.7', '–', 'Largest; equity hybrid share 26.4%'],
    ['Systematic transactions, last month (₹ cr)', '4,672', '4,872', 'Sep vs Jun; SIP plus STP, "moderated"'],
    ['Unique customers (cr)', '1.78', '–', '1.55 cr a year ago'],
    ['H1 yields: equity / debt / liquid / passive (bps)', '67 / 32 / 12 / 12', '66 / 32 / 12 / 12', 'Arbitrage 29 bps; equity includes SIF'],
    ['H1 company gross / net yield (bps)', '53.0 / 48.8', '–', 'Net of PMS/AIF fees and commission'],
    ['PMS/AIF yield, H1 gross / net (%)', '1.92 / 0.96', '–', 'Guided range for net: 0.90-0.95% (up to 1.00%)'],
    ['Fees and commission (₹ cr)', '133', '124', '+30% YoY with alternates (pass-through)'],
    ['Employee cost (₹ cr)', '213', '204', '+14% YoY; ESOP FY27 Rs64-68 cr unchanged'],
    ['SIF QAAUM (₹ cr)', '4,948', '2,678', 'Four funds; a fifth this quarter'],
    ['Interim dividend (₹/share)', '30', '–', 'Record date 21-Oct-2026'],
  ],
  src: [SRC.call, SRC.fp, SRC.ind],
};

const quotes = [
  ['Naveen Agarwal, CFO', 'Other income of INR16.9 crores reduced when compared to previous quarter, primarily due to mark to market.', 'call'],
  ['Nimesh Shah, MD & CEO', 'Gross flow is based on what is happening in the market, and that pretty remains the same as it was last year ... But what has change is that the redemptions.', 'call'],
  ['Nimesh Shah, MD & CEO', 'So right now the redemptions are slightly higher. Yes, they are slightly higher.', 'call'],
  ['Naveen Agarwal, CFO', 'We do not give guidance on what we expect of the yield. It\'s actually an outcome.', 'call'],
  ['Nimesh Shah, MD & CEO', 'Today, we are going on the front foot and saying that please invest in large caps ... I\'m waiting for the market to correct and then go on the front foot.', 'call'],
  ['Naveen Agarwal, CFO', 'On a broad basis ... the yield range has been between 90 to 95 or maybe 90 to 100 [bp, alternates net].', 'call'],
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
    ['MF AAAUM growth (%)', [13, 15, 14], [12.8, 15, 14]],
    ['Revenue yield on MF AAAUM (bps)', [55.5, 54.8, 54.1], [56.9, 56.1, 55.4]],
    ['Other income (₹ cr)', [402, 359, 424], F.otherIncome.map(Math.round)],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = r1(V.upside);
const out = {
  symbol: 'ICICIAMC', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-12', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Yields lift the core; a mark-to-market hit hides it. Estimates up ~2%, HOLD retained',
  verdict: `Core beat, reported PAT in line. Revenue was 5% above our path on a 57.7 bp yield; a ₹17 cr treasury line (MTM) took PAT to ₹889 cr, 1% below us. We raise FY28-29E EPS ~2% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} that is ${up}% upside: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+16.3% YoY, +7.0% QoQ) on MF QAAUM of ₹11,610 bn (+14.4% YoY, +3.9% QoQ): the yield on QAAUM rose to 57.7 bps (Q1 56.0; our path 55.5) on equity (67 bps in H1, incl. SIFs) and alternates (net ~96 bps).`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin 72.6% (our 72.8%): fees and commission +30% YoY as PMS/AIFs grow. Operating PBT ₹1,181 cr, +15.7% YoY. Other income fell to ₹17 cr (Q1 ₹181 cr) on mark-to-market, so PAT rose only 6.1% YoY and fell 7.8% QoQ.`,
    'Flows softened: market share 13.3% (13.4% in Q1) as the industry grew 5.1% QoQ, led by mid/small-cap funds where ICICI is light; systematic transactions ₹4,672 cr in September (₹4,872 cr in June); redemptions "slightly higher" (CEO).',
    'What changed: yield, not AUM. We lift the yield by 1.3-1.4 bps a year and FY27E other income by ₹54 cr less; FY27E AUM growth is a touch lower (12.8%). The 34x Sep-28E P/E is unchanged; the stock fell ~6% since initiation, so the rating stays HOLD.',
  ],
  results, ops, quotes,
  view: [
    'The initiation case was a best-in-class franchise fully priced. Q2 makes the earnings base better than we assumed: the yield did not fall as we modelled (55.5 bps) but rose to 57.7 bps, helped by equity mix, SIFs and alternates; management calls yields "an outcome" and gives no guidance, so we hold H2 near 57 bps and keep a 0.7-0.8 bp annual decline after FY27E.',
    'The soft spots are flows and treasury. ICICI lost ~10 bp of QAAUM share in a quarter when money chased mid and small caps, a segment it is deliberately underweight ("waiting for the market to correct"). Systematic flows moderated and redemptions rose; we keep H2 AUM growth at ~2% a quarter after the September-October fall in equities. Treasury income is volatile (₹-90 cr in Q4FY26, ₹181 cr in Q1, ₹17 cr in Q2): we cut FY27E other income to ₹348 cr.',
    `Net: FY27E EPS +${r1((ne[0] / oe[0] - 1) * 100)}%, FY28E +${r1((ne[1] / oe[1] - 1) * 100)}%, FY29E +${r1((ne[2] / oe[2] - 1) * 100)}%; margin assumptions trimmed 20 bp as more of the revenue comes from alternates with pass-through distributor fees. The ICICI Securities PMS acquisition (board-approved, awaiting approvals) is outside our numbers.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus treasury`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the 34x multiple (own forward P/E median since 19-Jun-2026 x the listed AMCs' de-rating over the same window, set at initiation); thirteen days on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${up}% above the 13-Oct-2026 close of ₹${n0(M.price.last)}: HOLD. The stock fell 2.0% on results day and 1.0% on 13-Oct. Brokers after the results sit at ₹3,420-3,800 on 38-43x (PL, Jefferies, Emkay; all BUY): our target is below all of them because our multiple comes from the short listed history.`,
    scen: [['Bear', SC.bear.tp, '33.5x: equity markets fall, SIPs stop, SEBI cuts TERs; growth 6 pts lower, margin 3 pts lower'], ['Base', V.tp, '34x Sep-28E EPS'], ['Bull', SC.bull.tp, '35x: share gains in equity, alternates scale, yields hold; growth 4 pts higher']],
  },
  risks: [
    'Equity markets: ~76% of MF QAAUM is equity and hybrid; a 10% fall in AUM cuts EPS by about as much, and treasury income falls with it.',
    'Flow share: the mid/small-cap shift and higher redemptions could keep ICICI\'s share slipping; ICICI Bank channel AUM has been flat for four quarters (an analyst\'s point on the call; management says its share there is "around the same").',
    'Regulation: further TER or distributor-commission changes from SEBI.',
    'Treasury volatility: other income swung from ₹-90 cr to ₹181 cr to ₹17 cr in three quarters.',
    'Upside risk to our HOLD: yields stay near 58 bps, or the market re-rates the stock to the 38-43x the brokers use.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 13-Oct-2026: the 12-Oct-2026 results, investor presentation and earnings call, results-day news and broker comments (13-Oct), and the 13-Oct closing price (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ICICIAMC Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} vs ${act.rev}, est PAT ${Math.round(est.pat)} vs act ${act.pat}`);

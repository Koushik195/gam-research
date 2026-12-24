// Nippon Life India AMC Q2FY27 results update (dated 23-Oct-2026, the trading day after the 22-Oct-2026 board meeting,
// results and call). Writes data/raw/NAM-INDIA/research/updates/Q2FY27.json, read by public/update.html. New estimates,
// target and scenarios come from data/models/NAM-INDIA.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js NAM-INDIA && node tools/authoring/NAM-INDIA.update-Q2FY27.js && node src/model.js NAM-INDIA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NAM-INDIA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NAM-INDIA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-23';
if (M.meta.asOf !== DATE) throw new Error(`NAM-INDIA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => (a / b - 1) * 100;

// Sources (all public by the close on 23-Oct-2026).
const SRC = {
  pr: { t: 'NAM India Q2FY27 investor presentation (Financial Summary p.34, Investment Book p.35), filed with BSE/NSE 22-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/fa23eb38-ae81-431c-95cb-e83c4170dcad.pdf' },
  call: { t: 'NAM India Q2FY27 earnings call, 22-Oct-2026 (recording on nipponindiaim.com; transcript later filed with BSE/NSE)', url: 'https://mf.nipponindiaim.com/InvestorServices/CorporateTranscripts/ConferenceCallRecordings/NAM-India-Q2-FY27-Call-Recording.mp3' },
  pl: { t: 'PL Capital, NAM India Q2FY27 result update, 23-Oct-2026 (BUY, TP ₹1,200 from ₹1,250; 37x Sep-28E core EPS)', url: 'https://www.plindia.com/pl-research/nippon-life-india-asset-management-nam-in-q2fy27-result-update-strong-retail-presence-an-advantage-buy/' },
  elara: { t: 'Elara Capital, "Steady quarter, yield shrinks", 22-Oct-2026 (Accumulate, TP ₹1,165 from ₹1,200), via InvestmentGuruIndia 23-Oct-2026', url: 'https://investmentguruindia.com/newsdetail/accumulate-nippon-life-india-asset-management-ltd-for-target-rs-1-165-by-elara-capital991196' },
  scr: { t: 'Screener.in quarterly results (consolidated) and price series', url: 'https://www.screener.in/company/NAM-INDIA/consolidated/' },
};

// Q2FY27 actual (consolidated; model basis = Screener: EBITDA = revenue less fee & commission, employee and other
// expenses) vs GAM's implied Q2 estimate. GAM est. = the initiation's stated path (assumptions.revenueBuild._why,
// _marginWhy, _treasuryWhy): QAAUM +2.5% QoQ on Q1's Rs7,515 bn; yield 40.2 bps (FY27E Rs3,150 cr less Q1 Rs767 cr spread
// over Q2-Q4 AUM of Rs7,703 / 7,896 / 8,093 bn); opex Rs277 cr (FY27E Rs1,090 cr less Q1 Rs259 cr, over three quarters);
// other income ~Rs65 cr (Rs63 cr treasury + ~Rs2 cr misc.); lease interest ~Rs2 cr, depreciation ~Rs13 cr; 25% tax.
const est = { aum: 7515 * 1.025 };
est.rev = est.aum * ((3150 - 767) * 400 / (7703 + 7896 + 8093)) / 400; est.opex = (1090 - 259) / 3; est.ebitda = est.rev - est.opex; est.oi = 65;
est.pbt = est.ebitda + est.oi - 1.75 - 12.7; est.pat = est.pbt * 0.75; est.eps = est.pat / sh;
// Actual: deck p.34 (Rs mn -> Rs cr). Adjusted PBT/PAT exclude the Rs96.8 cr exceptional SEBI settlement; adjusted PAT =
// reported + Rs96.8 cr (Elara's ₹4,211 mn; the company did not disclose a tax effect).
const act = { aum: 7871, rev: 795.8, ebitda: 795.8 - 22.0 - 138.8 - 97.4, oi: 23.1, pbt: 546.6, pat: 324.4 + 96.8, rpat: 324.4, eps: (324.4 + 96.8) / sh, reps: 5.07 };
const q1 = { aum: 7515, rev: 766.9, ebitda: 766.9 - 20.3 - 138.8 - 99.9, oi: 170.2, pbt: 664.5, pat: 503.7, rpat: 503.7, eps: 7.88, reps: 7.88 };
const q2fy26 = { aum: 6565, rev: 658.1, ebitda: 658.1 - 19.8 - 123.3 - 85.5, oi: 36.6, pbt: 455.5, pat: 344.6, rpat: 344.6, eps: 5.41, reps: 5.41 };
const mg = o => o.ebitda / o.rev * 100, yld = o => o.rev * 400 / o.aum;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'MF QAAUM (₹ bn)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue yield on QAAUM (bps)', a: yld(act), e: yld(est), c: null, y: yld(q2fy26), q: yld(q1), f: 'n1' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income, before exceptional (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT before exceptional (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'Adjusted PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'Reported PAT (₹ cr)', a: act.rpat, e: est.pat, c: null, y: q2fy26.rpat, q: q1.rpat, f: 'n0' },
    { k: 'Reported EPS (₹)', a: act.reps, e: est.eps, c: null, y: q2fy26.reps, q: q1.reps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: QAAUM +2.5% QoQ, 40.2 bps yield, opex ~₹277 cr, other income ~₹65 cr, 25% tax; no exceptional items. Reported PAT includes a ₹96.8 cr exceptional charge (SEBI settlement on past Yes Bank AT-1 investments); adjusted PAT adds it back (company gave no tax effect). No pre-results consensus could be verified. Yield = consolidated revenue from operations (incl. ~8% non-MF fees) ÷ MF QAAUM, annualised; management\'s MF-only blended yield is 37 bps.',
  src: [SRC.pr, SRC.scr, SRC.elara],
};

const ops = {
  // The page labels these tables "Industry vertical" / "Geography" with "QoQ CC / YoY CC" columns (engine gap):
  // here they hold NAM QAAUM by asset class and NAM vs industry, QoQ and YoY % growth.
  verticals: [['Total MF QAAUM', 4.7, 19.9], ['ETF QAAUM', 2.0, 36.0], ['Equity QAAUM (47.7% of mix)', 7.0, 20.1]],
  geos: [['Industry QAAUM', 4.9, 13.1], ['NAM unique investors', 1.0, 4.0], ['Industry monthly SIP flows (Sep)', 2.2, 10.5], ['NAM gold and silver ETF closing AUM', 6.6, null]],
  kpis: [
    ['MF QAAUM market share (%)', '9.02', '9.03', '+51 bp YoY; the first quarter without a gain in four'],
    ['Equity QAAUM market share (%)', '7.40', '7.38', '+27 bp YoY'],
    ['ETF market share (%)', '21.12', '–', '+135 bp YoY; ETFs 32% of NAM\'s MF AUM'],
    ['Yields: equity ex-arbitrage / debt / liquid / ETF (bps)', '52 / 25 / 12 / 25', '–', 'Deputy CFO; MF blended 37 bps. Equity ~2 bp lower on telescopic pricing (Elara)'],
    ['SIP market share, Sep (%)', '9.84', '9.84', 'Annualised systematic book ₹445 bn (+2% YoY; SIP ex-STP +9%)'],
    ['Unique investors (mn)', '24.3', '–', '38.4% of the industry; folios 40.6 mn'],
    ['Opex (₹ cr, Screener basis)', '258', '259', 'Flat QoQ; +13% YoY. ESOP charge ₹14.6 cr (H1 ₹28 cr; FY27 ~₹58 cr)'],
    ['Investment book (₹ cr)', '4,098', '4,527', 'After the FY26 final dividend and the settlement; 68% debt schemes, 17% equity'],
    ['Exceptional item (₹ cr)', '96.8', '–', '₹89.1 cr fee reversal incl. interest + ₹7.7 cr regulatory costs; "further communication from SEBI is awaited"'],
    ['Interim dividend (₹/share)', '9.50', '–', 'Declared with the results'],
  ],
  src: [SRC.pr, SRC.call],
};

const quotes = [
  ['Sundeep Sikka, MD & CEO', 'NAM India achieved its highest ever Quarterly Operating Profit at INR 5.23 bn (a growth of 25% YoY).', 'call'],
  ['Parag Joglekar, CFO', 'Any changes due to regulatory change has already happened in the first quarter ... This is purely due to the growth of our AUM and the flows which we are garnering, which have resulted in lower yields.', 'call'],
  ['Parag Joglekar, CFO', 'The settlement amount of INR 96.76 crore has been fully paid and recognised ... as an Exceptional Item, however, further communication from SEBI is awaited.', 'call'],
  ['Amol Bilagi, Deputy CFO', 'As guided in the quarter 1, on the overall cost front, we continue to maintain our guidance of 18% to 20% growth over the next 6 to 8 quarters.', 'call'],
  ['Sundeep Sikka, MD & CEO', 'AIF business, when you look at the consolidated, that is where we plan to expand ... you may see incremental cost in our AIF subsidiary over the next 3 to 6 quarters.', 'call'],
  ['Saugata Chatterjee, President & Deputy CEO', 'Some bit of moderation can happen because of market dynamics ... but yes, there is a slowdown in the industry, for sure.', 'call'],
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
    ['MF AAAUM growth (%)', [16, 16, 15], [15.3, 16, 15]],
    ['Revenue yield (bps)', [40.3, 39.0, 37.8], [40.3, 39.0, 37.8]],
    ['Treasury yield on opening book (%)', [9.2, 7.0, 7.0], [8.3, 7.0, 7.0]],
    ['Exceptional / other items (₹ cr)', [9, 9, 9], [-88, 9, 9]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'NAM-INDIA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-22', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Core beat, treasury and a SEBI settlement hit PAT; estimates barely move. Target ₹${n0(V.tp)} unchanged, upgrade to ${rating} on price`,
  verdict: `Core earnings beat (EBITDA +${r1(pc(act.ebitda, est.ebitda))}% vs our path) on higher AUM and flat costs; MTM treasury income collapsed and a ₹96.8 cr SEBI settlement took reported PAT to ₹${n0(act.rpat)} cr. Adjusted PAT was ${r1(pc(act.pat, est.pat))}% vs our path. FY28-29E EPS are unchanged, the target stays ₹${n0(V.tp)}; after a ${Math.round(-pc(M.price.last, 1060.25))}% fall in the week, at ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% above our target: ${rating} (was ${prev.rating}).`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+21% YoY, +4% QoQ), ${r1(pc(act.rev, est.rev))}% above our path: QAAUM ₹7,871 bn (+4.7% QoQ vs our +2.5%) more than offset a yield slip to ${r1(yld(act))} bps (Q1 ${r1(yld(q1))}), which management puts down to telescopic pricing as equity schemes grow.`,
    `Record EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (our ${r1(mg(est))}%): opex flat QoQ at ₹258 cr. But other income was only ₹${n0(act.oi)} cr (our ~₹65 cr) as bond yields rose 44 bp and equities fell, and a ₹96.8 cr exceptional SEBI settlement (Yes Bank AT-1 matter) cut reported PAT to ₹${n0(act.rpat)} cr (−6% YoY); adjusted ₹${n0(act.pat)} cr.`,
    'Share gains paused: MF QAAUM share 9.02% (flat QoQ, +51 bp YoY), equity 7.40%, ETF 21.1%; net equity flow share eased but stays near 10%. Closing MF AUM ₹7,540 bn was 4% below the quarter average, so H2 starts lower.',
    `What changed: the settlement we left out at initiation is now booked and paid (FY27E PAT −${r1(-pc(F.pat[0], old.pat[0]))}%), and we trim FY27E AUM growth and treasury income but lower costs. FY28-29E EPS move by under 0.5%; 29x Sep-28E P/E unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The core is doing what the initiation assumed: AUM growth above the industry (QAAUM +20% YoY vs +13%), a yield that slips about 1-2 bps a year, and costs that grow fast but from a base that leaves a 65-66% EBITDA margin. Q2 was better than our path on AUM and costs, a little worse on yield. We nudge FY27E AAAUM growth down to 15.3% (the September exit is lower) and opex down to ₹1,070 cr; FY27E EBITDA is unchanged at ~₹2,060 cr.',
    'Two items we could not forecast hit reported profit. Treasury income is largely mark-to-market and fell to ₹23 cr; we cut FY27E treasury yield to 8.3%. The SEBI settlement (₹89.1 cr fee reversal plus ₹7.7 cr costs) removes the governance overhang we flagged at initiation, but "further communication from SEBI is awaited" and the company would not explain the alleged non-compliance on the call.',
    'The stock fell ~13% in the week of the results (₹1,060 on 16-Oct to ₹922 on 23-Oct), more than the earnings change: the market is paying less for an AMC whose share gains have paused, whose yield falls faster than peers\' and whose inflows are slowing industry-wide. Our target barely moves; the rating moves to HOLD only because the price has come to it.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (29x P/E on Sep-28E EPS: own forward-P/E median since Apr-2021 x the listed-AMC set's move) and roll nothing forward. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(V.upside)}% vs the 23-Oct-2026 close of ₹${n0(M.price.last)}: HOLD by the house rule (−5% to +15%). We remain well below the street: PL Capital BUY ₹1,200 (37x Sep-28E core EPS, 23-Oct-2026) and Elara Accumulate ₹1,165 (DCF, ~36x Sep-28E NOPLAT, 22-Oct-2026). The gap is the multiple: they pay ~36-37x core earnings, we pay 29x reported (including treasury).`,
    scen: [['Bear', SC.bear.tp, '18.5x: market fall, SEBI fee cut, cost growth runs on'], ['Base', V.tp, '29x Sep-28E'], ['Bull', SC.bull.tp, '33x: SIP and ETF compounding, share gains resume, yield falls 1 bp a year']],
  },
  risks: [
    'Markets: a deeper equity fall cuts AUM, revenue and mark-to-market treasury income together (Q2 showed the treasury effect).',
    'Yield: telescopic pricing and passive mix compress yield faster than our 1-1.5 bps a year (Q2 fell while large peers rose).',
    'Regulation: SEBI\'s further communication on the settled AT-1 matter; expense-ratio (TER) changes.',
    'Flows: industry SIP and investor growth slowing; share gains paused this quarter; no SIF launch yet.',
    'Upside risk to our HOLD: share gains resume and the street\'s 36-37x core multiple holds.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 23-Oct-2026: the 22-Oct-2026 results and investor presentation, the earnings call held that afternoon, the Elara (22-Oct) and PL Capital (23-Oct) result notes, and the 23-Oct closing price (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`NAM-INDIA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs adj ${r1(act.pat)}; est EBITDA ${Math.round(est.ebitda)} vs ${r1(act.ebitda)}; est rev ${Math.round(est.rev)}`);

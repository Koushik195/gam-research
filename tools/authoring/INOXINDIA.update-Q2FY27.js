// INOX India (INOXINDIA) Q2FY27 results update, dated 4-Nov-2026: the trading day after the results (board meeting 3-Nov-2026,
// 16:30-16:43 IST, after market hours; investor presentation filed 3-Nov 18:40 IST; earnings call 4-Nov-2026 11:00 IST).
// Writes data/raw/INOXINDIA/research/updates/Q2FY27.json and later-facts.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/INOXINDIA.json; old estimates are the initiation's (history.json); the initiation's drivers and
// quarterly path come from its frozen model (public/frozen/INOXINDIA.json).
// Usage: node src/model.js INOXINDIA && node tools/authoring/INOXINDIA.update-Q2FY27.js && node src/model.js INOXINDIA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'INOXINDIA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'INOXINDIA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'INOXINDIA.json'), 'utf8')); // initiation model (30-Sep-2026)
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-04', RESULT = '2026-11-03';
// 4-Nov-2026 close from Screener's daily price series (3-Nov Rs1,867.90). Screener's stored series is weekly, so until the close is
// on file the engine's price is the 30-Oct point (Rs1,860.2); the update uses the actual close either way.
const PRICE = 1936.7, PREV_CLOSE = 1867.9;
if (M.meta.asOf !== DATE) throw new Error(`INOXINDIA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (FZ.research.assumptions.asOf !== '2026-09-30') throw new Error('public/frozen/INOXINDIA.json is not the initiation model');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, F0 = FZ.forecast.F, A0 = FZ.research.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;
const sg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}`;

// Sources (all public by the close on 4-Nov-2026).
const SRC = {
  res: { t: 'INOX India results for the quarter and half year ended 30-Sep-2026 (consolidated and standalone), outcome of the board meeting, filed with BSE/NSE on 3-Nov-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/5003e9d9-a1c2-4aac-b5dd-b00d35251e0f.pdf' },
  ppt: { t: 'INOX India Q2FY27 investor presentation, filed with BSE/NSE on 3-Nov-2026 (18:40 IST)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=4220ebf3-2be5-4608-b598-6b72b863fa78.pdf' },
  call: { t: 'INOX India Q2FY27 earnings call, 4-Nov-2026 11:00 IST, hosted by ICICI Securities (audio on the company website; transcript filed later with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=5f85f54d-6751-4c9a-a5d3-126f8438cc57.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income) and daily price series (3-Nov ₹1,867.90; 4-Nov ₹1,936.70)', url: 'https://www.screener.in/company/INOXINDIA/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the path stated in the initiation: FY27E revenue Rs1,827 cr including ~Rs150 cr of US space revenue
// booked on percentage of completion from H2 (assumptions._igWhy; statements note "space orders on POC from H2"). So Q2 revenue =
// (FY27E revenue - space - Q1 actual) / 3; EBITDA margin 21.0% (FY27E); other income, depreciation and finance cost = FY27E less Q1
// actual, spread over three quarters; tax 24.8%; EPS on the model's 9.08 cr shares. Actuals in Rs crore from the results filing.
const SPACE27 = 150;
const q1 = { ti: 381.60, rev: 370.79, ebitda: 75.87, oi: 10.81, dep: 9.50, int: 1.59, pbt: 75.59, pat: 58.07, eps: 6.40 };
const est = { rev: (F0.sales[0] - SPACE27 - q1.rev) / 3, oi: (F0.otherIncome[0] - q1.oi) / 3, dep: (F0.dep[0] - q1.dep) / 3, int: (F0.interest[0] - q1.int) / 3 };
est.ti = est.rev + est.oi; est.ebitda = est.rev * F0.ebitdaMargin[0] / 100; est.pbt = est.ebitda + est.oi - est.dep - est.int;
est.pat = est.pbt * (1 - A0.taxRate[0] / 100); est.eps = est.pat / F0.shares;
const act = { ti: 467.34, rev: 456.48, ebitda: 88.86, oi: 10.85, dep: 9.87, int: 1.05, pbt: 88.80, pat: 66.56, eps: 7.32 };
const yq = { ti: 369.07, rev: 358.22, ebitda: 77.96, oi: 10.85, dep: 7.62, int: 2.00, pbt: 79.19, pat: 60.84, eps: 6.70 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Total income (₹ cr)', a: act.ti, e: est.ti, c: null, y: yq.ti, q: q1.ti, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n1' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: yq.oi, q: q1.oi, f: 'n1' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yq.pbt, q: q1.pbt, f: 'n1' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n1' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E revenue ₹1,827 cr less ~₹150 cr of space revenue we had only from H2, less Q1, over three quarters; EBITDA margin 21.0%; other income, depreciation and finance cost = FY27E less Q1 over three quarters; tax 24.8%. EBITDA is before other income (Screener basis); the company's EBITDA, which includes it, was ₹100 cr (21.3% of total income; Q2FY26 ₹90 cr, 24.3%). Q2FY26 PBT is before a ₹2.0 cr exceptional gain (US settlement), which is in its PAT. No pre-results consensus or broker preview with figures was found.`,
  src: [SRC.res, SRC.ppt, SRC.scr],
};

// Operating metrics (investor presentation slides 20-25): total income by vertical, by market, and orders (Rs crore).
const VT = [['Industrial Gas (incl. space)', 285, 202, 212], ['LNG', 71, 84, 93], ['Cryo-Scientific', 77, 75, 49], ['Others (incl. kegs)', 34, 21, 15]];
if (VT.reduce((s, x) => s + x[1], 0) !== 467 || VT.reduce((s, x) => s + x[2], 0) !== 382 || VT.reduce((s, x) => s + x[3], 0) !== 369) throw new Error('verticals do not sum');
const ops = {
  verticalsHead: 'Total income by vertical', geosHead: 'Total income by market; orders', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: VT.map(([k, a, q, y]) => [k, pct(a, q), pct(a, y)]).concat([['Total income', pct(act.ti, q1.ti), pct(act.ti, yq.ti)]]),
  geos: [['Export (60% of income)', pct(279, 222), pct(279, 211)], ['Domestic', pct(188, 160), pct(188, 158)], ['Order intake', pct(1028, 532), pct(1028, 374)], ['Order backlog', pct(2268, 1686), pct(2268, 1485)]],
  kpis: [
    ['Order backlog (₹ cr)', '2,268', '1,686', 'Record; IG 1,457, LNG 514, CSD 284; 72% export; ~₹1,100 cr from one US space customer'],
    ['Order intake (₹ cr)', '1,028', '532', 'IG 792 (incl. 16 subcoolers for the US customer), LNG 161, CSD 55; H1 ₹1,560 cr vs ₹789 cr'],
    ['Space orders (₹ cr)', '~1,100', '~400 in book', '16 subcoolers + 16 tanks of 1,500 m³; 10-20% in FY27, rest FY28; first 2 tanks shipped in Sep'],
    ['Company EBITDA incl. other income', '₹100 cr (21.3%)', '₹90 cr (23.5%)', 'H1 22.3% against the 21-24% range; 19.5% before other income (Q1 20.5%)'],
    ['Material cost (% of revenue)', '44.0', '38.9', 'Company: pricing on standard tanks to win volume; project mix'],
    ['Other expenses (% of total income)', '26.6', '27.7', 'Freight and sales commission on Bahamas and aerospace dispatches (Q2FY26 25.8%)'],
    ['Kegs', '+446% YoY', '', '3-year global brewer agreement (customer needs >4 lakh kegs in 2027, shared among vendors); 4 of 5 target brewers approved'],
    ['Net cash (₹ cr)', '384', '', '"Fund availability" at Sep-2026; debt-free'],
    ['Kandla ultra-large tank plant', 'by Mar-2027', 'Dec-26 to Jan-27', 'Construction under way; completion now "most probably by March" (call), about a quarter later'],
    ['Shares (cr)', '9.09', '9.08', '1,58,959 ESOP shares allotted in Q2'],
  ],
  src: [SRC.ppt, SRC.call, SRC.res],
};
const quotes = [
  ['Deepak Acharya, CEO', 'The margin dip is a mix of rate and strategic pricing and is not structural.', 'call'],
  ['Results presentation (slide 27)', 'The cost was also impacted by aggressive pricing strategies aimed at boosting volume, alongside the absorption of higher logistics costs caused by global geopolitical disruptions.', 'ppt'],
  ['Deepak Acharya, CEO', 'Around 10% to 15% will be completed this year by the end of March, that is FY27. And the balance will be spilled over into the next year.', 'call'],
  ['Deepak Acharya, CEO', 'Margins will improve because of this order.', 'call'],
  ['Deepak Acharya, CEO', 'This is a very bulky and a lumpy order I can say in this quarter. That does not mean that we\'ll continue at the same pace going forward.', 'call'],
  ['Deepak Acharya, CEO', 'We are growing at 18% to 20% minimum. But if some bigger opportunities come, our growth can be much faster than this.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. Drivers: initiation (frozen) vs revised assumptions.
const old = init.estimates, ne = F.pat.map(p => p / sh), chg = i => r1(pct(ne[i], old.eps[i]));
const BL0 = A0.businessLines, BL = AS.businessLines, YR = F.years;
const estimates = {
  years: YR,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: old.eps, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['IG total income (₹ cr)', YR.map(y => BL0[y].ig), YR.map(y => BL[y].ig)],
    ['LNG total income (₹ cr)', YR.map(y => BL0[y].lng), YR.map(y => BL[y].lng)],
    ['CSD + Others (₹ cr)', YR.map(y => BL0[y].csd + BL0[y].oth), YR.map(y => BL[y].csd + BL[y].oth)],
    ['Other income (₹ cr)', F0.otherIncome, F.otherIncome],
    ['Finance cost (₹ cr)', F0.interest, F.interest],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const peOld = FZ.forecast.dcf.blend.methods.find(m => m.key === 'pe').metric;
const up = r1(pct(V.tp, PRICE)), rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const r5 = v => Math.round(v / 5) * 5, brk = r5(44.5 * pe.metric), mncl = r5(50 * pe.metric);
const ti27 = YR.map(y => BL[y].ig + BL[y].lng + BL[y].csd + BL[y].oth)[0], h1ti = 849.0, h2fy26ti = 1632.25 - 721.37;
const out = {
  symbol: 'INOXINDIA', quarter: 'Q2FY27', date: DATE, resultDate: RESULT, price: PRICE, priceDate: DATE,
  rating, tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `A record ₹2,268 cr order book, but the margin slips to 19.5%; estimates barely move. Target ₹${n0(V.tp)}, SELL retained`,
  verdict: `Revenue ${Math.round(pct(act.rev, est.rev))}% above our path, EBITDA margin ${Math.round((mg(est) - mg(act)) * 100)} bp below it, PAT in line. EPS moves ${[0, 1, 2].map(i => sg(chg(i))).join('% / ')}% for FY27-29E and the target ${sg(pct(V.tp, prev.tp))}% to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(PRICE)} (${(PRICE / pe.metric).toFixed(1)}x Sep-28E EPS) the stock is ${Math.abs(Math.round(up))}% above our target: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${Math.round(pct(act.rev, yq.rev))}% YoY, +${Math.round(pct(act.rev, q1.rev))}% QoQ), ${Math.round(pct(act.rev, est.rev))}% above our ~₹${n0(est.rev)} cr: Industrial Gas +34% YoY to ₹285 cr of income, helped by the first two US space tanks shipped in September (we had space revenue only from H2); Cryo-Scientific +57%; kegs up 446%; LNG −24% after the Bahamas terminal. No consensus was published.`,
    `EBITDA before other income ₹${r1(act.ebitda)} cr, margin ${r1(mg(act))}% (our ${mg(est).toFixed(1)}%, Q2FY26 ${mg(yq).toFixed(1)}%), the lowest since Mar-2024: material cost rose to 44% of revenue on "aggressive pricing" of standard tanks, plus freight and sales commission on large dispatches. PAT ₹${r1(act.pat)} cr (+${Math.round(pct(act.pat, yq.pat))}% YoY) was in line with our ₹${r1(est.pat)} cr: higher other income and lower finance cost made up for the margin.`,
    'Orders: ₹1,028 cr in the quarter (Q1 ₹532 cr), led by 16 subcoolers for the US space customer; the backlog is a record ₹2,268 cr (+35% QoQ, +53% YoY), ~₹1,100 cr of it from that one customer, 10-20% to be executed in FY27 and most of the rest in FY28. The CEO called the intake "lumpy".',
    `What changed: FY27E revenue +${r1(pct(F.sales[0], old.sales[0]))}% (Industrial Gas and kegs up, LNG down), EBITDA margin −70 bp in FY27E and −50 bp in FY28-29E, lower finance cost. The 36.5x Sep-28E P/E is unchanged; Sep-28E EPS moves ${sg(pct(pe.metric, peOld))}% (₹${r1(peOld)} to ₹${r1(pe.metric)}), so the target moves ₹${prev.tp - V.tp} lower.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation case was that the space order is real but comes from one customer, that the steady 21-23% margin was the anchor, and that the price already paid for space becoming a recurring business. Q2 strengthens the first point and weakens the second. Deliveries to the US customer have started and the backlog has grown 50% since March. But the margin before other income has now fallen three quarters running (20.6%, 20.5%, 19.5%), and the company's own explanation, price cuts on standard tanks to win volume, is a choice it may make again. Management says the H1 margin incl. other income, 22.3%, is "within the expected range"; on our basis H1 was 19.9%.`,
    `Estimates: H1 total income was ₹${n0(h1ti)} cr (+17.7%). We now model FY27E total income of ₹${n0(ti27)} cr (+${r1(pct(ti27, 1632.25))}%), which needs ₹${n0(ti27 - h1ti)} cr in H2 (+${Math.round(pct(ti27 - h1ti, h2fy26ti))}% on H2FY26): Industrial Gas ₹${n0(BL.FY27E.ig)} cr (was ₹${n0(BL0.FY27E.ig)} cr; ~₹165 cr of space), LNG ₹${n0(BL.FY27E.lng)} cr (was ₹${n0(BL0.FY27E.lng)} cr; LNG income fell 24% in Q2 and no island-terminal order has been won yet), Cryo-Scientific unchanged and kegs ₹${n0(BL.FY27E.oth)} cr (was ₹${n0(BL0.FY27E.oth)} cr). That is still below the "18% to 20% minimum" growth management repeated, because LNG is shrinking. FY28E keeps ~₹850 cr of space revenue; FY28-29E Cryo-Scientific is trimmed after H1 orders fell 47%.`,
    `Margins: we take FY27E EBITDA margin to ${F.ebitdaMargin[0].toFixed(1)}% (H2 ~20.6%) and FY28-29E to ${F.ebitdaMargin[1].toFixed(1)}% (was 21.5%). The space order is ex-works and, per the CEO, better-margin work, so FY28 could surprise upward; against that, 30-40% of the backlog is standard product sold against global rivals, the first-of-kind subcoolers need imported forgings and new processes, and the Kandla plant starts in FY28. EPS moves ${[0, 1, 2].map(i => sg(chg(i))).join('% / ')}%: higher other income and lower finance cost offset most of the margin cut.`,
    `Why still SELL: at ₹${n0(PRICE)} the stock trades at ${(PRICE / ne[1]).toFixed(1)}x FY28E and ${(PRICE / pe.metric).toFixed(1)}x Sep-28E EPS, against the 36.5x its own history and the sector move support. The initiation flagged a regime break after the first space order: the post-May-2026 window (44.5x) now gives ₹${n0(brk)}, ${Math.abs(Math.round(pct(brk, PRICE)))}% below the price, which would be a HOLD on that sensitivity; MNCL's 50x on our EPS gives ₹${n0(mncl)}. The rating rests on the publishing rule more than on earnings, which barely changed.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
      ['Sensitivity: post-space-order window', '44.5x Sep-28E EPS (regime break flagged at initiation)', brk],
    ],
    text: `We keep the method and the multiple (36.5x P/E on Sep-28E EPS: INOX's own one-year-forward P/E median since Apr-2024 times the capital-goods peers' move over the same window, set at initiation); five weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(up))}% below the 4-Nov-2026 close of ₹${PRICE.toLocaleString('en-IN', { minimumFractionDigits: 2 })}. The stock rose ${r1(pct(PRICE, PREV_CLOSE))}% on 4-Nov from ₹${PREV_CLOSE.toLocaleString('en-IN', { minimumFractionDigits: 2 })} and is ${Math.abs(Math.round(pct(PRICE, prev.price)))}% below the initiation-day close. The DCF (₹${n0(dcf.value)}) stays well below the price: it fades growth to 9% and margins to 20% over 15 years.`,
    scen: [['Bear', SC.bear.tp, '34.5x: space orders slip or prove one-off, LNG stays weak, standard-tank pricing keeps the margin ~19-20%'], ['Base', V.tp, '36.5x Sep-28E'], ['Bull', SC.bull.tp, '39x: 18-20%+ growth, repeat space and ISRO launch-pad orders, margin to the top of the range']],
  },
  risks: [
    'Upside risk to our SELL: the US customer plans 3-4 more launch pads, ISRO\'s third launch pad (a ~₹3,850 cr project) is due to tender, Indian private space firms project ₹2,000-3,000 cr of needs, and semiconductor fabs (Dholera) are bidding out cryogenic piping; the market may keep paying 45-50x for that.',
    'Margin: price competition in standard tanks (30-40% of the backlog), freight and geopolitical disruption, first-of-kind subcooler execution, Kandla start-up costs.',
    'Concentration and timing: ~half the backlog is with 2-3 customers and ~₹1,100 cr with one US space company; about 10% may slip from FY28 into FY29.',
    'LNG: income fell 24% YoY in Q2 after the Bahamas terminal; island-terminal bids (Andaman, Indonesia) are not yet won.',
    'Cash: large projects tie up working capital in contract assets and receivables; operating cash flow has lagged profit since FY23.',
  ],
  estimates,
  keyFinNote: 'EBITDA before other income (Screener basis); the company\'s EBITDA includes other income (FY26 ₹388 cr, 23.8% of total income).',
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the results approved and filed on 3-Nov-2026, the investor presentation (3-Nov-2026), the earnings call held on 4-Nov-2026 at 11:00 IST, and the 4-Nov closing price (Screener.in daily series). No consensus figure and no post-results broker notes are used. Later announcements are kept out of the note.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
const writeRetry = (file, data) => { for (let i = 0; ; i++) { try { fs.writeFileSync(file, data); break; } catch (e) { if (i > 19) throw e; Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 500); } } }; // Windows file locks
writeRetry(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
writeRetry(path.join(RD, 'updates', 'later-facts.json'), JSON.stringify([
  { date: '2026-12-03', fact: 'INOXCVA signed a ₹500 cr MoU with the Government of Gujarat for space-sector cryogenic manufacturing at Savli and Kandla (1,200 jobs).', src: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=1f50c2a6-26d9-44e3-9d5f-fd523d45c067.pdf' },
  { date: '2026-12-15', fact: 'India Ratings upgraded the long-term rating on ₹835 cr of bank loans to IND AA/Stable; short-term IND A1+ affirmed.', src: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c1226290-0318-4e0c-8843-7ed78ccd5d9d.pdf' },
  { date: '2026-12-17', fact: 'Granted 3,83,170 ESOPs at ₹1,800 each (~0.4% of shares).', src: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=fd2a8310-7287-4490-9204-ac9c369e3495.pdf' },
], null, 1));
console.log(`INOXINDIA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${PRICE} on ${DATE}, upside ${up}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${act.ebitda}/${act.pat}/${act.eps}; EPS new ${ne.map(v => v.toFixed(2)).join('/')} old ${old.eps.join('/')}; brk ${brk} mncl ${mncl}`);

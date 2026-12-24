// GESHIP Q2FY27 results update, dated 12-Nov-2026. Results declared 6-Nov-2026 after the close (NSE filing 16:43 IST);
// investor presentation filed 9-Nov-2026 (8-Nov was the Sunday Muhurat session, 10-Nov a market holiday); earnings call on
// the evening of 11-Nov-2026, "a couple of days later than usual" for the Diwali weekend. The note is dated the trading day
// after the call so that the call can be used (COROMANDEL, CUMMINSIND precedent). Drafted by Team B (22-Dec-2026),
// reviewed and finished by Team A (23-Dec-2026). Writes data/raw/GESHIP/research/updates/Q2FY27.json, read by
// public/update.html. New estimates, target and scenarios come from data/models/GESHIP.json; the old estimates and the
// implied quarter come from the initiation (history.json and the frozen copy public/frozen/GESHIP.json).
// Usage: node src/model.js GESHIP && node tools/authoring/GESHIP.update-Q2FY27.js && node src/model.js GESHIP
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GESHIP', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GESHIP.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'GESHIP.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')), A0 = FZ.research.assumptions;
const DATE = '2026-11-12';
if (M.meta.asOf !== DATE) throw new Error(`GESHIP model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (A0.asOf !== '2026-09-30' || FZ.forecast.dcf.tp !== 1180) throw new Error('frozen initiation copy is not the 30-Sep-2026 report');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => r1((a / b - 1) * 100);
const sg = v => `${v >= 0 ? '+' : '-'}${Math.abs(v)}%`;

// Sources (all public by the 12-Nov-2026 close).
const SRC = {
  nse: { t: 'GE Shipping Q2FY27 unaudited results, filed with NSE/BSE 6-Nov-2026 (16:43 IST)', url: 'https://nsearchives.nseindia.com/corporate/GESHIP_06112026164308_resultstobefiled.pdf' },
  ppt: { t: 'GE Shipping Q2FY27 investor presentation, filed with BSE/NSE 9-Nov-2026 (reported and normalised financials, industry-format P&L, TCYs, revenue days, Q3 cover, fleet, NAV)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=0df3a77d-f7b9-4b1d-9311-4cfd0429207d.pdf' },
  call: { t: 'GE Shipping Q2FY27 earnings call, 11-Nov-2026 (transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=9418f7f2-4b6b-4782-aa1f-aa41d090475d.pdf' },
  news: { t: 'Results-day coverage, 6-Nov-2026: CompoundingAI (filing figures incl. EPS ₹89.11) and Univest', url: 'https://compoundingai.in/market-news/geship-q2-fy27-results-analysis' },
  prev: { t: 'Cofacto Q2FY27 earnings preview, 5-Nov-2026 (qualitative; no numeric estimates)', url: 'https://cofacto.ai/market-news/geship-q2-fy27-earnings-preview' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA before other income; other income includes profit on sale of ships) and daily share prices', url: 'https://www.screener.in/company/GESHIP/consolidated/' },
};

// GAM's Q2 estimate = the quarterly path implied by the initiation: FY27E (frozen initiation model) less the Q1FY27 actual,
// spread evenly over Q2-Q4 (the initiation stated revenue as "Q1 actual plus Rs1,750 cr a quarter for Q2-Q4"). Ship-sale
// gains in the path: (FY27E Rs300 cr - Q1 Rs125 cr) / 3 = Rs58 cr a quarter.
const IF = FZ.forecast.F;
const FY = { rev: IF.sales[0], ebitda: IF.ebitda[0], oi: IF.otherIncome[0], dep: IF.dep[0], pbt: IF.pbt[0], pat: IF.pat[0], gain: A0.otherIncome[0] };
if (Math.round(FY.pat) !== init.estimates.pat[0] || Math.round(FY.rev) !== init.estimates.sales[0]) throw new Error('frozen FY27E differs from history.json');
// Actuals: Screener consolidated (ties to the filing: revenue incl. other income Rs2,234 cr, EBITDA incl. other income Rs1,566 cr,
// PAT Rs1,269 cr; Q1 = H1 less Q2). Q2 EPS as filed (Rs89.11 on ~14.24 cr weighted shares once the buyback began; normalised
// EPS 85.18 x 14.24 = normalised PAT 1,213); Screener shows 88.9 on the pre-buyback count.
const q1 = { rev: 2005, ebitda: 1338, oi: 281, dep: 234, pbt: 1365, pat: 1309, eps: 91.68, gain: 125 };
const q2fy26 = { rev: 1242, ebitda: 728, oi: 140, dep: 224, pbt: 601, pat: 581, eps: 40.72, gain: 0 };
const act = { rev: 1824, ebitda: 1157, oi: 409, dep: 253, pbt: 1296, pat: 1269, eps: 89.11, gain: 308 };
const est = {};
for (const k of ['rev', 'ebitda', 'oi', 'dep', 'pbt', 'pat', 'gain']) est[k] = (FY[k] - q1[k]) / 3;
est.eps = est.pat * act.eps / act.pat; // same weighted share count as the reported EPS
const ex = o => o.pat - o.gain;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income incl. ship sales (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'PAT ex ship-sale gains (₹ cr)', a: ex(act), e: ex(est), c: null, y: ex(q2fy26), q: ex(q1), f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated, Screener basis (EBITDA before other income; other income includes ship-sale gains). GAM est. = the path implied by the initiation: FY27E less the Q1FY27 actual, spread evenly over Q2-Q4 (revenue ₹${n0(est.rev)} cr a quarter, EBITDA ₹${n0(est.ebitda)} cr, ship-sale gains ₹${n0(est.gain)} cr). Ship-sale gains: Q2FY27 ₹308 cr (LR2 Jag Lokesh), Q1FY27 ₹125 cr, Q2FY26 nil (company P&L). Depreciation ₹${n0(act.dep)} cr was ${Math.round(pct(act.dep, est.dep))}% above our ₹${n0(est.dep)} cr (ships added). EPS as filed (Q2 on ~14.24 cr weighted shares after the buyback began). Company-normalised PAT (FX and swap marks removed) ₹1,213 cr. No numeric pre-results consensus was published (the one preview found was qualitative), so the consensus columns are blank.`,
  src: [SRC.nse, SRC.scr, SRC.ppt, SRC.news, SRC.prev],
};

const ops = {
  verticalsHead: 'Fleet earnings (TCY, US$/day) and revenue days', geosHead: 'Market spot earnings, H1FY27 vs H1FY26 (US$/day)',
  verticals: [
    ['TCY: Crude carriers (US$73,322/day)', pct(73322, 93026), pct(73322, 29974)],
    ['TCY: Product carriers (US$32,114/day)', pct(32114, 45471), pct(32114, 25110)],
    ['TCY: LPG carriers (US$46,208/day)', pct(46208, 41528), pct(46208, 43146)],
    ['TCY: Dry bulk (US$24,308/day)', pct(24308, 22601), pct(24308, 15695)],
    ['Revenue days: shipping (3,737)', null, pct(3737, 3678)],
    ['Revenue days: offshore (1,923)', null, pct(1923, 1891)],
  ],
  geos: [
    ['Suezmax (US$180,689/day)', null, pct(180689, 46509)],
    ['MR product tanker (US$31,550/day)', null, pct(31550, 19236)],
    ['VLGC (US$140,439/day)', null, pct(140439, 55542)],
    ['Capesize, Baltic 5TC (US$38,927/day)', null, pct(38927, 21674)],
    ['Supramax, BSI-58 (US$18,277/day)', null, pct(18277, 12607)],
  ],
  kpis: [
    ['Consolidated NAV (₹/share)', '2,197-2,250', '1,862-1,911', `Highest ever; the stock is at ~${(M.price.last / 2223.5).toFixed(2)}x the mid-point on 12-Nov. CFO: January-2026 ship prices would take ~₹250 off`],
    ['Consolidated net cash (₹ cr, normalised)', '8,131', '7,726', 'Gross debt ₹1,143 cr; the parent\'s remaining USD119 mn of loans mature by Nov-2028'],
    ['Q3FY27 days fixed: crude / product', '58% / 60%', '46% / 61%', 'At rates "significantly higher" than Q2 (CFO); previous column = Q2 cover at the Q1 results'],
    ['Q3FY27 days fixed: LPG / dry bulk', '100% / 61%', '100% / 57%', 'Offshore: vessels ~94%, rigs 72% (Q2: ~92% / 75%); one rig still to be re-priced in FY27'],
    ['Fleet (ships / average age, years)', '42 / 14.4', '40', 'At 6-Nov. Bought LR2 Jag Laxman (July), Kamsarmax Jag Amit and VLGC Jag Vikrant (Nov, on a 3-year charter); sold LR2 Jag Lokesh'],
    ['Commitments', 'Kamsarmax + newbuild Suezmax', '', 'The Suezmax delivers in a little over 2 years: the first newbuild order in this cycle'],
    ['Company-normalised EPS / cash EPS (₹)', '85.2 / 102.9', '', 'Q2FY26: 36.8 / 52.5'],
    ['Interim dividend (₹/share)', '14.40', '14.40', '19th straight quarterly dividend'],
    ['Fleet cash break-even (US$/day)', '~13,000', '', 'Blended, per the CFO'],
  ],
  src: [SRC.ppt, SRC.call],
};
const quotes = [
  ['G. Shivakumar, ED & CFO', 'Another very profitable quarter, slightly lower than the previous immediately preceding quarter, but second highest in historical terms.', 'call'],
  ['G. Shivakumar, ED & CFO', 'In the last 10-12 days, rates have dropped off very significantly for crude tankers, specifically for Aframaxes and Suezmaxes.', 'call'],
  ['G. Shivakumar, ED & CFO, on Q3 days already fixed', 'They will be significantly higher than the previous quarter\'s rates for tankers. Just to clarify, for crude and product tankers only.', 'call'],
  ['G. Shivakumar, ED & CFO, on a US-Iran deal', 'The short-term impact of a deal could be that, obviously, it comes down from these very frothy high numbers but still remains at reasonably firm levels for some time to come.', 'call'],
  ['G. Shivakumar, ED & CFO', 'Of the 28%, only 7.5% which is coming between now and end of 2027 ... The immediate threat for the market is really if everything becomes peaceful again.', 'call'],
  ['G. Shivakumar, ED & CFO, on rig turnarounds for new 3-year contracts', 'In the immediate term, these are going to be a drag on the P&L.', 'call'],
  ['G. Shivakumar, ED & CFO', 'We are doing a buyback as a way to buy our own fleet at a discount.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count (14.09 cr).
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh), ec = ne.map((v, i) => Math.round((v / oe[i] - 1) * 100));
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
    ['Revenue growth (%)', A0.revenueGrowth, F.salesGrowth.map(r1)],
    ['Ship-sale gains (₹ cr)', A0.otherIncome, AS.otherIncome],
    ['Capex (₹ cr)', A0.capex, F.capex],
    ['Payout incl. buyback spent (%)', A0.payout, AS.payout],
  ],
};

const meth = k => V.blend.methods.find(m => m.key === k);
const pb = meth('pb'), pe = meth('pe'), ev = meth('ev'), dcf = meth('dcf');
const pb0 = FZ.forecast.dcf.blend.methods.find(m => m.key === 'pb').metric, bk = pct(pb.metric, pb0);
const up = r1(V.upside), px = M.price.last;
// The initiation's cash-at-face sensitivity (GESHIP.mult.js, read on this build): ex-cash book x own ex-cash P/B median x factor, plus net cash at par.
const X = require('./GESHIP.mult'), mEx = X.p05(X.HEX.med * X.k(X.PB5.f)), parV = Math.round((mEx * X.exBookSep28 + X.ncSep28) / 10) * 10;
const out = {
  symbol: 'GESHIP', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-06', price: px, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Second-best quarter ever and Q3 will be strong too, but tanker rates are already rolling over. FY27E EPS ${sg(ec[0])}, target ₹${n0(V.tp)}: SELL`,
  verdict: `A beat: PAT ₹${n0(act.pat)} cr against our ₹${n0(est.pat)} cr path, though most of the gap is the ₹308 cr gain on selling an old LR2; excluding ship sales PAT beat by ${Math.round(pct(ex(act), ex(est)))}%. We raise FY27E EPS by ${ec[0]}% and leave FY28-29E within 2%; Sep-28E book rises ${bk}%, so the 0.7x P/B target moves to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(px)} the stock is ${Math.abs(Math.round(V.upside))}% above it: SELL retained.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${Math.round(pct(act.rev, q2fy26.rev))}% YoY, ${Math.round(pct(act.rev, q1.rev))}% QoQ), ${Math.round(pct(act.rev, est.rev))}% above our path; EBITDA ₹${n0(act.ebitda)} cr at a ${Math.round(mg(act))}% margin (Q1: ${Math.round(mg(q1))}%). Crude TCY fell 21% QoQ to US$73,322/day and product TCY 29% to US$32,114 as the Q1 peak passed; LPG (+11%, re-pricings) and dry bulk (+8%) rose.`,
    `PAT ₹${n0(act.pat)} cr, the second highest ever, was ${Math.round(pct(act.pat, est.pat))}% above our ₹${n0(est.pat)} cr path: ₹308 cr came from the Jag Lokesh sale (we had ₹${n0(est.gain)} cr a quarter of such gains). Excluding ship sales, PAT ₹${n0(ex(act))} cr vs our ₹${n0(ex(est))} cr (+${Math.round(pct(ex(act), ex(est)))}%). Company-normalised PAT ₹1,213 cr.`,
    'Q3 will be strong: 58-60% of crude and product days were fixed at rates "significantly higher" than Q2 as the Aug-Oct spike (Suezmax spot US$350-400k/day) feeds through with a 45-60 day lag. But spot Suezmax rates had already fallen to US$130-150k/day by the call, two rigs lose 60-90 days each to turnarounds, and one rig re-priced ~US$25-30k/day lower.',
    `What changed: FY27E EPS ${sg(ec[0])} (higher H1, stronger Q3, ₹450 cr of ship-sale gains); FY28E ${sg(ec[1])} and FY29E ${sg(ec[2])} (margins trimmed as costs rise with the added ships; a rig re-priced lower). Sep-28E book rises ${bk}% to ₹${n0(pb.metric)} a share, so the target edges up to ₹${n0(V.tp)}; the multiple is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms both halves of the initiation thesis. The business is exceptionally well run: second-best quarter ever, NAV at a record ₹2,197-2,250 a share, net cash ₹8,131 cr, a 19th straight dividend, and an old LR2 sold into a hot market for a ₹308 cr gain. But earnings are a function of a war-made freight market: crude and product TCYs already fell 21-29% QoQ, and the CFO says the immediate threat is "if everything becomes peaceful again".',
    `Estimates: H1 revenue is ₹3,830 cr. We take Q3 at ~₹2,050 cr (tanker days fixed at higher rates, two ships added) and Q4 at ~₹1,800 cr (spot crude rates down by more than half from the October peak, a stronger rupee, rig downtime): FY27E revenue ₹${n0(F.sales[0])} cr (+${Math.round(F.salesGrowth[0])}%, was +34%) and PAT ₹${n0(F.pat[0])} cr (${sg(Math.round(pct(F.pat[0], old.pat[0])))}). FY28E revenue falls 17% from the higher base (was -15%) and FY29E 8%; margins are trimmed to 57% / 53% (were 58% / 55%) as costs rise to ~₹2,750 cr a year. EPS: FY28E ₹${Math.round(ne[1])} (${sg(ec[1])}), FY29E ₹${Math.round(ne[2])} (${sg(ec[2])}).`,
    'Capital allocation turned slightly more active: three ships bought for one sold since July, a committed Kamsarmax and the first newbuild Suezmax of this cycle (the CFO calls it "a little bit of insurance" as second-hand prices run ahead). We raise FY27E capex to ₹2,000 cr. The ₹900 cr buyback (cap ₹1,530 a share) continues and management wants to finish it "as soon as possible"; as at initiation we model only the ₹263 cr spent by 30-Sep (14.09 cr shares). Done at ₹1,430-1,530 against Sep-28E book of ~₹1,710 a share, the rest would change book per share by under 1% and lift EPS by ~2%, so it does not move the target.',
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E book ₹${n0(pb.metric)}/share`, Math.round(pb.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${n0(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
      ['Cash at face (sensitivity)', `${mEx}x ex-cash book ₹${n0(X.exBookSep28)} + net cash ₹${n0(X.ncSep28)}`, parV],
    ],
    text: `We keep the method and multiple (0.7x Sep-28E book: the company's own median forward P/B since Apr-2021 adjusted for the sector's five-year de-rating). Six weeks on, higher FY27E profit lifts Sep-28E book by ${bk}% to ₹${n0(pb.metric)} a share and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 12-Nov-2026 close of ₹${n0(px)} (₹1,560 at initiation; ₹1,429 on 6-Nov, the day of the results). The stock already trades at our bull case (₹${n0(SC.bull.tp)}) and at ~0.65x management's NAV. The EV/EBITDA and DCF cross-checks sit above the price because they count the net cash at par; the P/E cross-check is far below. The cash is still the crux: valuing it at face and the rest of book at ${mEx}x (the initiation's ex-cash sensitivity, then ₹1,650) gives ~₹${n0(parV)}, ${sg(Math.round((parV / px - 1) * 100))} on today's price, at the edge of BUY. The target stays on the rule (0.7x on total book); this shows how much of the SELL rests on discounting the cash.`,
    scen: [['Bear', SC.bear.tp, '0.55x: trade normalises, tanker rates back to FY25-26 levels, ship values fall'], ['Base', V.tp, '0.7x Sep-28E book'], ['Bull', SC.bull.tp, '0.8x: Hormuz disruption lasts into FY28, scrapping absorbs the order book']],
  },
  risks: [
    'Upside risk: the Hormuz shuttle inefficiency and sanctions persist into 2027-28, keeping tanker TCYs near Q2-Q3 levels; Q3FY27 will already be strong.',
    'Upside risk: the stock re-rates towards NAV (₹2,197-2,250; brokers value it on NAV), helped by the buyback; a further buyback is possible 12 months after this one closes.',
    'Upside risk: a weaker rupee (most earnings and much of the cash are in US dollars); offshore tenders for eight vessels re-price higher.',
    'Downside to our numbers: a US-Iran deal removes the war premium faster; order books are 28% of the crude-tanker fleet and 39% for VLGCs; ship values fall from record levels.',
    'Capital allocation: buying ships (or the newbuild Suezmax) near peak prices; the rest of the cash earns 6-7%.',
  ],
  estimates,
  keyFinNote: `FY26 EPS on the 14.09 cr post-buyback share count (reported ₹206.11). FY27E DPS includes the ₹263 cr buyback spent by 30-Sep (₹${(262.72 / sh).toFixed(1)} a share; dividends ₹57.6). Estimates include a run-rate of ship-sale gains in other income and no FX or derivative items.`,
  asOfNote: 'Written with information public by the close on 12-Nov-2026: the Q2FY27 results (declared 6-Nov-2026), the investor presentation (filed 9-Nov-2026), the earnings call of 11-Nov-2026, results-day coverage, a 5-Nov preview (qualitative only) and the 12-Nov closing price (Screener.in daily series). No post-results broker notes were collected.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`GESHIP Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; FY EPS ${ne.map(Math.round)} vs ${oe.map(Math.round)} (${ec.map(sg)}); book ${bk}%`);

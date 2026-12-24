// Firstsource Solutions Q2FY27 (Jul-Sep 2026; financial year ends 31 March) results update, dated 30-Oct-2026: the trading
// day after the 29-Oct-2026 board meeting and results (earnings call 5:30 pm IST the same day, after the market close).
// Writes data/raw/FSL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/FSL.json; old estimates are the initiation's (history.json events[0]; EBIT from public/frozen/FSL.json,
// drivers from versions/2026-09-30-initiation.json).
// Usage: node src/model.js FSL && node tools/authoring/FSL.update-Q2FY27.js && node src/model.js FSL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'FSL', 'research');
const rj = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const M = rj(path.join(ROOT, 'data', 'models', 'FSL.json'));
const FZ = rj(path.join(ROOT, 'public', 'frozen', 'FSL.json'));
const H = rj(path.join(RD, 'history.json'));
const AS = rj(path.join(RD, 'assumptions.json')), AI = rj(path.join(RD, 'versions', '2026-09-30-initiation.json')).assumptions;
const DATE = '2026-10-30';
if (M.meta.asOf !== DATE) throw new Error(`FSL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Update-date price: NSE close on 30-Oct-2026 (Screener.in daily series, fetched with the app's identity on 23-Dec-2026;
// the same value is the 30-Oct point of the weekly series the model uses). 29-Oct close Rs306.45.
const CLOSE = 292.9, PREV_CLOSE = 306.45;
const onFile = M.price.lastDate === DATE && Math.abs(M.price.last - CLOSE) < 0.005;
if (!onFile) console.warn(`WARNING: model price is Rs${M.price.last} on ${M.price.lastDate}, not the ${DATE} close Rs${CLOSE}.`);
const price = onFile ? M.price.last : CLOSE, upside = (V.tp / price - 1) * 100;
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';

// Sources (all public by the 30-Oct-2026 close). The call was held on 29-Oct-2026 and is cited for that date (its
// transcript was filed with the exchanges later). Consensus = the Bloomberg consensus printed in Emkay's 30-Oct result note;
// where Bloomberg gives no figure, PL Capital's or Emkay's own pre-results estimate, as stated in their notes.
const SRC = {
  pr: { t: 'Firstsource press release "Firstsource Solutions reports second quarter fiscal 2027 results", 29-Oct-2026', url: 'https://www.firstsource.com/newsroom/press-releases/q2fy27results' },
  deck: { t: 'Firstsource Q2FY27 earnings presentation and fact sheet (P&L, balance sheet, cash flow, operating metrics), filed with NSE/BSE 29-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/40612cc6-9221-4faa-ad0d-51cbb315308c.pdf' },
  call: { t: 'Firstsource Q2FY27 earnings call, 29-Oct-2026 17:30 IST (transcript filed with NSE/BSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/df48b73d-6a86-45e4-83f4-40335bcd2599.pdf' },
  emkay: { t: 'Emkay Global, Firstsource Q2FY27 result update, 30-Oct-2026 (its Q2 estimates and the Bloomberg consensus; REDUCE, target Rs280 at 16x Sep-28E)', url: 'https://investmentguruindia.com/editorial/uploads/news-pdf/7b633836_FSOL%20Q2FY27%20Result%20Update_Others.pdf' },
  pl: { t: 'PL Capital (Prabhudas Lilladher), Firstsource Q2FY27 result update, 29-Oct-2026 (its Q2 estimates; BUY, target Rs350 at 18x Sep-28E)', url: 'https://plindia.com/ResReport/FSOL-29-10-26-PL.pdf' },
  scr: { t: 'Screener.in daily price series (NSE close 30-Oct-2026)', url: 'https://www.screener.in/company/FSL/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the path stated in the initiation (assumptions.usdBuild._why, _marginWhy, _depWhy,
// _otherIncomeWhy, _interestWhy): US$ revenue +2.5% QoQ from Q1's US$288m at Rs95.4/US$; EBITDA margin 16.8%; D&A and
// finance cost = FY27E less Q1, over three quarters; other income ~Rs2 cr a quarter; tax 23%. EPS on the model share count.
const UBo = AI.usdBuild;
const est = { usd: UBo.q1Fy27UsdM * (1 + UBo.qoqPct[0] / 100) };
est.rev = est.usd * UBo.inrPerUsd.q2q4Fy27 / 10; est.ebitda = est.rev * UBo.marginQ2Q4Pct[0] / 100;
est.dep = (OF.dep[0] - 114.6) / 3; est.ebit = est.ebitda - est.dep; est.oi = 2; est.int = (AI.interest[0] - 51.8) / 3;
est.pbt = est.ebit + est.oi - est.int; est.pat = est.pbt * (1 - AI.taxRate[0] / 100); est.eps = est.pat / sh;
// Actuals (fact sheet, Rs mn / 10). PAT after minorities. Q1FY27 PAT and EPS before the Rs71.7 cr exceptional charge
// (Rs56.3 cr after tax; reported PAT Rs165.9 cr, EPS Rs2.36).
const act = { rev: 2825.6, usd: 296, ebitda: 470.5, ebit: 352.1, pat: 232.8, eps: 3.31 };
const q1 = { rev: 2724.9, usd: 288, ebitda: 451.3, ebit: 336.7, pat: 165.9 + 56.3, eps: (165.9 + 56.3) / (165.9 / 2.36) };
const ly = { rev: 2312.2, usd: 265, ebitda: 376.0, ebit: 266.5, pat: 179.5, eps: 2.54 };
const cons = { usd: 297, rev: 2799.1, ebit: 351.6, pat: 235.5, ccQoQ: 2.1, ebitda: 472.3 };
const mg = o => o.ebitda / o.rev * 100, em = o => o.ebit / o.rev * 100, pv = (a, e) => r1((a / e - 1) * 100);
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue (US$ m)', a: act.usd, e: est.usd, c: cons.usd, y: ly.usd, q: q1.usd, f: 'n1' },
    { k: 'Revenue growth QoQ, constant currency (%)', a: 2.0, e: null, c: cons.ccQoQ, y: null, q: 2.2, f: 'pct', pp: true, note: 'Consensus = Emkay' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: ly.ebitda, q: q1.ebitda, f: 'n0', note: 'Consensus = PL Capital' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: cons.ebitda / 2805.1 * 100, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'EBIT (₹ cr)', a: act.ebit, e: est.ebit, c: cons.ebit, y: ly.ebit, q: q1.ebit, f: 'n0' },
    { k: 'EBIT margin (%)', a: em(act), e: em(est), c: cons.ebit / cons.rev * 100, y: em(ly), q: em(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, diluted (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: US$ revenue +2.5% QoQ, ₹95.4/US$, EBITDA margin 16.8%, D&A ₹${r1(est.dep)} cr, other income ₹2 cr, finance cost ₹${r1(est.int)} cr, tax 23%. Consensus = Bloomberg (as printed in Emkay's 30-Oct-2026 note) for revenue, EBIT and PAT; CC growth is Emkay's own estimate and EBITDA PL Capital's (margin on PL's revenue of ₹2,805 cr). Q1FY27 PAT and EPS before the ₹71.7 cr exceptional charge (reported ₹165.9 cr, ₹2.36). Realised rate ₹95.46/US$ (our ₹95.4); US$ revenue +2.6% QoQ on the company's unrounded figures (the table uses US$ m as reported).`,
  src: [SRC.deck, SRC.pr, SRC.emkay, SRC.pl],
};

// Operating metrics (fact sheet and call, 29-Oct-2026). Vertical and geography growth in constant currency as stated on the
// call; shares of revenue from the fact sheet. Australia sits in Rest of World.
const ops = {
  verticalsHead: 'Revenue by vertical (share of Q2 revenue)', geosHead: 'Revenue by geography (share of Q2 revenue)', cols: ['QoQ CC (%)', 'YoY CC (%)'],
  verticals: [['Banking & Financial Services (35.5%)', 9, 19], ['Healthcare (31.6%)', -2, 5], ['Communications, Media & Tech (20.6%)', 0, 6], ['Diverse Industries: utilities, retail (12.3%)', 0, 25], ['Total', 2.0, 12.3]],
  geos: [['North America (65.6%)', 1, 6], ['Europe, Middle East & Africa (32.7%)', 7, 27], ['Australia (in Rest of World, 1.7%)', null, 50], ['Total, US$ (not CC)', 2.6, 11.7], ['Total, ₹', r1((act.rev / q1.rev - 1) * 100), r1((act.rev / ly.rev - 1) * 100)]],
  kpis: [
    ['Large deals (ACV > US$5 m) / new logos', '4 / 17', '4 / 12', 'Seventh straight quarter of 4+ large deals, two from new logos; 6 strategic logos (Q1: 3); BFS 9, healthcare 4 new logos'],
    ['Clients > US$5 m / > US$10 m (run rate)', '51 / 23', '45 / 20', 'Biggest organic addition to the US$5 m+ group in five quarters; US$1 m+ clients 139 (145)'],
    ['Top-5 / top-10 clients (% of revenue)', '27.0 / 38.9', '27.4 / 39.2', 'Down 6 and 10 points in eight quarters as the largest clients grow at industry rates'],
    ['Offshore & nearshore (% of revenue)', '42.3', '43.5', 'Onshore revenue +5% QoQ in US$, offshore and nearshore flat; ~80% of gross hiring is offshore or nearshore (CEO)'],
    ['Headcount', '39,937', '36,875', 'Net +3,062, India and the Philippines >85%: a major banking client\'s staff transferred ahead of revenue'],
    ['Attrition, TTM (%)', '34.0', '33.1', 'Employees with >180 days\' tenure (fact sheet); voluntary 28.4% (press release)'],
    ['Revenue by currency: US$ / GBP / other (%)', '64.5 / 31.7 / 3.8', '67.4 / 30.3 / 2.3', 'Hedges for 12 months: £69.2 m at ₹116.6, US$68.5 m at ₹95.7; hedge loss in revenue ₹5 cr (Q1 ₹27 cr)'],
    ['Net debt, excl. leases (₹ cr)', '1,532', '1,715', 'Cash and investments ₹409 cr; FCF / PAT 150% in Q2, 126% in H1; normalised DSO 67-69 days'],
    ['Exceptional items, pre-tax (₹ cr)', 'nil', '71.7', 'Q1 charge for two clients (₹56.3 cr after tax); recovery talks continue, CFO "optimistic"'],
    ['Tax rate, incl. minorities (%)', '22.2', '24.4', 'Q1 incl. exceptional items; H1 23.2%; FY27 guide 22-24% (new Indian tax regime)'],
  ],
  src: [SRC.deck, SRC.call, SRC.pr],
};

const quotes = [
  ['Ritesh Idnani, MD & CEO', 'Based on our H1 performance and the visibility we have for the second half, we are raising the lower end of our FY27 revenue guidance.', 'call'],
  ['Ritesh Idnani, MD & CEO', 'Number two is the transition of a major banking client where most of the people were onboarded in Q2 ahead of the revenue.', 'call'],
  ['Ritesh Idnani, MD & CEO', 'On the upper end, the only comment I would like to make is that it remains very much in play, which is why we continue to keep that at 13% as well.', 'call'],
  ['Ritesh Idnani, MD & CEO', 'Our view is that, look, some of this is pretty much behind us and that in turn should create the opportunity for the healthcare business to grow going forward.', 'call'],
  ['Ritesh Idnani, MD & CEO', 'This quarter, we\'ve expanded margins despite absorbing the first phase of annual wage increments as well and the cost of onboarding 3,000 people largely ahead of revenue coming in as well.', 'call'],
  ['Ritesh Idnani, MD & CEO', 'The senior folks get their wage hikes in Q3 ... we should still be within the guidance that we have provided.', 'call'],
  ['Ritesh Idnani, MD & CEO', 'A lot of those margin opportunities are not what you\'re seeing translate straight into the bottom line itself because some of it gets reinvested in capabilities.', 'call'],
  ['Dinesh Jain, CFO', 'Our relationships with both clients remain strong. We are actively engaged with them on recovery and we remain optimistic about the outcome.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json; EBIT from the frozen model; drivers from the initiation's assumptions),
// new = this build. EPS on the model share count. US$ revenue rebuilt from each usdBuild.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh), chg = i => r1((ne[i] / oe[i] - 1) * 100);
const usdOld = (() => { const g = UBo.qoqPct.map(x => 1 + x / 100), q2 = UBo.q1Fy27UsdM * g[0], q3 = q2 * g[1], q4 = q3 * g[2], a = [UBo.q1Fy27UsdM + q2 + q3 + q4]; a[1] = a[0] * 1.1; a[2] = a[1] * 1.1; return a; })();
const UB = AS.usdBuild, usdNew = (() => { const q3 = UB.q2Fy27UsdM * (1 + UB.qoqQ3Q4Pct[0] / 100), q4 = q3 * (1 + UB.qoqQ3Q4Pct[1] / 100), a = [UB.q1Fy27UsdM + UB.q2Fy27UsdM + q3 + q4]; a[1] = a[0] * (1 + UB.usdGrowthPct[1] / 100); a[2] = a[1] * (1 + UB.usdGrowthPct[2] / 100); return a; })();
const ug = a => a.map((v, i) => r1((v / (i ? a[i - 1] : UB.fy26UsdM) - 1) * 100));
const fxOld = [old.sales[0] * 10 / usdOld[0], UBo.inrPerUsd.fy28, UBo.inrPerUsd.fy29], fxNew = [F.sales[0] * 10 / usdNew[0], UB.inrPerUsd.fy28, UB.inrPerUsd.fy29];
const r2 = v => Math.round(v * 100) / 100;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => r2(v / old.sales[i] * 100)), neu: F.ebitda.map((v, i) => r2(v / F.sales[i] * 100)), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n2' },
  ],
  drivers: [
    ['US$ revenue (US$ m)', usdOld.map(r1), usdNew.map(r1)],
    ['US$ revenue growth (%)', ug(usdOld), ug(usdNew)],
    ['Realised INR/US$', fxOld, fxNew],
    ['EBIT margin (%)', OF.ebit.map((e, i) => r1(e / OF.sales[i] * 100)), F.ebit.map((e, i) => r1(e / F.sales[i] * 100))],
    ['Other income (₹ cr)', OF.otherIncome.map(Math.round), F.otherIncome.map(Math.round)],
    ['Capex incl. lease principal (₹ cr)', AI.capex, AS.capex],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const peOld = FZ.forecast.dcf.blend.methods.find(m => m.key === 'pe');
const sinceInit = r1((price / prev.price - 1) * 100), day = r1((price / PREV_CLOSE - 1) * 100), pxPe = r1(price / pe.metric);
const at = x => Math.round(x * pe.metric / 10) * 10, up = t => r1((t / price - 1) * 100), rr = t => (up(t) >= 15 ? 'BUY' : up(t) >= -5 ? 'HOLD' : 'SELL');
const alt = [['BPM set (IKS, SAGILITY, ECLERX, INDGN; −7.1%)', 18.5], ['post-Apr-2024 window', 17.5], ['PL Capital\'s', 18], ['Emkay\'s', 16]].map(([k, x]) => ({ k, x, t: at(x) }));
const altTxt = alt.map(a => `${a.k} ${a.x}x ₹${n0(a.t)} (${rr(a.t)})`).join('; ');
const kept = rating === prev.rating ? `${rating} retained` : `${rating === 'SELL' ? 'downgrade' : 'move'} to ${rating}`;
const out = {
  symbol: 'FSL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-29', price, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `In line, with banking doing the work; guidance floor raised. EPS within 1%, target ₹${n0(V.tp)} unchanged; ${kept} after a ${Math.round(sinceInit)}% rally`,
  verdict: `In line on every line: US$296 m (+2.0% QoQ in constant currency), EBIT margin 12.5% and PAT ₹${r1(act.pat)} cr, each within 1.5% of our path and of consensus. We trim FY27E EPS by ${Math.abs(chg(0))}% (Q2's 15 bp margin shortfall carried into H2, lower other income) and raise FY28-29E by ${chg(1)}% / ${chg(2)}% (a faster H2); the target stays ₹${n0(V.tp)} on 13.5x Sep-28E. The stock is up ${sinceInit}% since our initiation to ₹${price.toFixed(2)}, ${Math.abs(r1(upside))}% above the target: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+22.2% YoY, +3.7% QoQ); US$296 m, +2.0% QoQ and +12.3% YoY in constant currency, against our US$${r1(est.usd)} m and consensus US$297 m. Growth was narrow: banking & financial services +9% QoQ (a large banking engagement ramping, nine new logos) and Europe +7%; healthcare −2% QoQ for a second soft quarter, communications and diverse industries flat, North America +1%.`,
    `EBITDA margin ${r1(mg(act))}% (our ${r1(mg(est))}%), EBIT margin 12.5% (+10 bp QoQ, the eighth rise in a row; consensus 12.6%) despite the first phase of wage increases and ~3,000 people hired ahead of revenue. PAT ₹${r1(act.pat)} cr (+29.7% YoY) was ${Math.abs(pv(act.pat, est.pat))}% below our path and ${Math.abs(pv(act.pat, cons.pat))}% below consensus (other income −₹1.8 cr). Cash conversion was strong: free cash flow 150% of PAT, net debt down to ₹1,532 cr from ₹1,715 cr.`,
    'FY27 constant-currency growth guidance raised at the floor to 10.5-13% (from 10-13%); EBIT margin guidance 12.25-12.75% kept, with 50-75 bp a year after that towards 14-15%. Management expects a stronger H2: the banking transition (staff on board, revenue to follow), retail seasonal ramps, large deals ramping. Client mining shows: 51 clients above US$5 m (+6 QoQ), 23 above US$10 m (+3); 4 large deals and 17 new logos.',
    `What changed: Q3 US$ growth +3.0% (was 2.5%), so FY27E US$ revenue +${ug(usdNew)[0].toFixed(1)}% (was ${ug(usdOld)[0].toFixed(1)}%); Q3-Q4 EBITDA margin −15 bp; other income −₹6 cr; capex +₹30 cr. EPS ${chg(0)}% / +${chg(1)}% / +${chg(2)}% for FY27-29E. Same 13.5x Sep-28E P/E, same ₹${n0(V.tp)} target: the rating moves because the price did, not the business.`,
  ],
  results, ops, quotes,
  view: [
    'We initiated at HOLD: a well-run business (ten quarters of double-digit growth, margins up eight quarters running, a broadening client base) priced at a multiple the IT sector no longer earns. Q2 confirms the execution half: a second quarter of 2% sequential constant-currency growth, margins up again through a wage round, more US$5 m+ clients and lower debt. It also shows how concentrated growth is: banking & financial services (35.5% of revenue) did all the sequential work, while healthcare (31.6%) fell again on Medicare Advantage scope cuts after CMS rate changes and a payer BPaaS wind-down. Management says this is "pretty much behind us"; Q3 has to show it.',
    `Estimates: H2 at ~2.75% a quarter (Q3 +3.0%, Q4 +2.5%; H1 ~2.1%) gives FY27E US$${n0(usdNew[0])} m (+${ug(usdNew)[0].toFixed(1)}%, ~11.8% in constant currency, mid-guidance; Emkay US$1,202 m, PL Capital 11.5% CC). Q3 carries the senior staff's wage increases, so we hold Q3-Q4 EBITDA margin 15 bp below our old path (16.85% / 17.05%): FY27E EBITDA margin ${r1(F.ebitda[0] / F.sales[0] * 100)}% and EBIT ~${r1(F.ebit[0] / F.sales[0] * 100)}%, the upper half of the guide (Emkay 12.6%, PL Capital 12.5%). FY28-29E margins are unchanged (EBIT ${r1(F.ebit[1] / F.sales[1] * 100)}% / ${r1(F.ebit[2] / F.sales[2] * 100)}%), inside management's 50-75 bp a year. Other income is cut to ₹6 cr. Net, EPS moves by less than 1%.`,
    `Why ${rating}: Sep-28E EPS goes from ₹${peOld.metric.toFixed(2)} to ₹${pe.metric.toFixed(2)} and the target stays ₹${n0(V.tp)}. The price moved instead: from ₹${prev.price.toFixed(2)} at initiation to ₹${PREV_CLOSE.toFixed(2)} on results day (PL Capital: +23.5% in the month), then ₹${price.toFixed(2)} on 30-Oct (${day}%). At ${pxPe}x Sep-28E EPS the stock is priced close to the brokers' 16-18x, not the 13.5x our rule gives once the IT sector's de-rating is applied. As flagged at initiation, the peer set decides the call: on the BPM set's smaller de-rating the target is ₹${n0(alt[0].t)}. HOLD would return below ~₹${n0(V.tp / 0.95)}; BUY needs ~₹${n0(V.tp / 1.15)}, or healthcare growth back and H2 at the top of guidance.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA less net debt incl. leases`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the street's method and our multiple: 13.5x Sep-28E EPS (Firstsource's own 19.7x median forward P/E since Apr-2021, cut by the nine IT peers' 31.3% de-rating; it sits outside the IT set). A month on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(r1(upside))}% below the 30-Oct-2026 close of ₹${price.toFixed(2)}. Other multiples on our EPS: ${altTxt}. The DCF (₹${n0(dcf.value)}) credits a long run of 10%+ US$ growth.`,
    scen: [['Bear', SC.bear.tp, '10.5x: AI give-backs outrun new work, more payer cuts and BPaaS de-ramps; US$ growth mid-single digits, EBITDA margin ~16%'], ['Base', V.tp, '13.5x Sep-28E'], ['Bull', SC.bull.tp, '17.5x: growth at the top of guidance and 12-13% after (large deals, HR1 Medicaid work); EBIT margin 14% by FY29E']],
  },
  risks: [
    'Upside to SELL: H2 at the top of guidance (13% needs ~4.9% a quarter) and healthcare back to growth; each point of FY28E US$ growth is ~1% of EPS. The market may keep paying the brokers\' 16-18x.',
    'Healthcare (32% of revenue): more Medicare Advantage scope cuts or BPaaS wind-downs would extend two weak quarters.',
    'Growth rests on banking: the large banking transition must convert to revenue in Q3; collections and mortgage work are cyclical.',
    'AI pricing: renewals carry deflation (held "revenue neutral" so far by adding scope); faster give-backs would hit growth and margin.',
    'Currency and receivables: GBP is ~32% of revenue and hedge losses sit in revenue; the Q1 charge for two clients (₹71.7 cr) is still in recovery talks; attrition 34%.',
  ],
  estimates,
  keyFinNote: 'EBITDA on Screener\'s basis (FY26 ₹1,605 cr; company ₹1,556 cr). FY26 actuals include ₹98 cr of net exceptional charges (mainly the one-time cost of India\'s new labour codes); FY27E excludes the Q1FY27 charge of ₹71.7 cr (₹56.3 cr after tax) for two clients.',
  asOfNote: 'Written with information public by the close on 30-Oct-2026: the 29-Oct-2026 results (press release, earnings presentation and fact sheet), the 29-Oct-2026 earnings call, the result notes of PL Capital (29-Oct) and Emkay Global (30-Oct, incl. the Bloomberg consensus), and the 30-Oct NSE close (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`FSL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} EBIT ${r1(est.ebit)} PAT ${r1(est.pat)} EPS ${est.eps.toFixed(3)} vs act ${act.rev}/${act.ebitda}/${act.ebit}/${act.pat}; EPS chg ${chg(0)}/${chg(1)}/${chg(2)}; US$ ${usdNew.map(r1).join('/')} (old ${usdOld.map(r1).join('/')}); alt ${altTxt}`);

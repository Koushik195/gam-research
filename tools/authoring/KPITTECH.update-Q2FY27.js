// KPIT Technologies Q2FY27 results update (dated 29-Oct-2026, the trading day after the 28-Oct-2026 results, released
// during market hours, and the 17:30 IST call). Writes data/raw/KPITTECH/research/updates/Q2FY27.json, read by
// public/update.html. New estimates, target and scenarios come from data/models/KPITTECH.json; old estimates are the
// initiation's (history.json); old drivers from versions/2026-09-30-initiation.json and the frozen initiation model.
// Modelled on TCS.update-Q2FY27.js and TATAELXSI.update-Q2FY27.js.
// Usage: node src/model.js KPITTECH && node tools/authoring/KPITTECH.update-Q2FY27.js && node src/model.js KPITTECH
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'KPITTECH', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'KPITTECH.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AI = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8')).assumptions;
const AN = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'KPITTECH.json'), 'utf8')).forecast.F;
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`KPITTECH model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
// The engine's last price before the update date is a weekly point (Rs532.65 on 23-Oct). The note uses the actual
// 29-Oct-2026 close from the NSE bhavcopy (ClsPric Rs543.70; 28-Oct Rs552.50, 27-Oct Rs531.90).
const PX = 543.7, PXDATE = DATE;
const up = (V.tp / PX - 1) * 100;

// Sources (all public by the 29-Oct-2026 close). The call transcript was filed on 3-Nov; the call itself was held on 28-Oct.
const SRC = {
  ppt: { t: 'KPIT Technologies, Investor Update Q2 FY2026-27 Results, filed with BSE/NSE 28-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=f901b2e2-5991-467d-836f-623b8eefdbb9.pdf' },
  call: { t: 'KPIT Technologies Q2FY27 earnings conference call, 28-Oct-2026 17:30 IST (hosted by Dolat Capital; transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=a7331811-fe14-4c79-896d-f0a9df901335.pdf' },
  mosl: { t: 'Motilal Oswal, KPIT Technologies 2QFY27 results update (Buy, TP Rs640), 28-Oct-2026', url: 'https://dsijpub.s3.ap-south-1.amazonaws.com/productAttachment/BrokerRecommendation/KPIT_Motilal_20260128.pdf' },
  pl: { t: 'PL Capital, KPIT Technologies Q2FY27 result update (Reduce, TP Rs520), 29-Oct-2026', url: 'https://plindia.com/ResReport/KPITTECH-29-10-26-PL.pdf' },
  bt: { t: 'Business Today, 28-Oct-2026 14:06 IST (share reaction to the results)', url: 'https://www.businesstoday.in/markets/stocks/story/kpit-tech-shares-rally-8-despite-28-drop-in-q2-profit-heres-why-564247-2026-10-28' },
  nse: { t: 'NSE equity bhavcopies, 28-Oct and 29-Oct-2026 (closing prices)', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261029_F_0000.csv.zip' },
};

// GAM's Q2 estimate = the path stated in the initiation (30-Sep-2026): revenue "Q2 at ~US$174 m" (revenue chapter) at
// ~Rs95.6/US$ (_fxWhy), company-basis EBITDA margin "Q2 ~17.3%" (_marginWhy). Our model basis also deducts the FX loss and
// the Qorix share of loss: Q1's run-rate (Rs16.3 cr + Rs14.0 cr), as the initiation had Qorix losses running "a quarter
// or two" more. Below EBITDA: a quarter of FY27E D&A (Rs329 cr), other income (Rs30 cr) and finance cost (Rs78 cr), 26.5% tax.
const est = { usd: 174, ebitdaM: 17.3, drag: 16.3 + 14.0, tax: 26.5 };
est.cc = (174 / 176.8 - 1) * 100; est.rev = est.usd * 95.6 / 10; est.ebitda = est.rev * est.ebitdaM / 100;
est.ebit = est.ebitda - FZ.dep[0] / 4; est.adj = est.ebitda - est.drag;
est.pbt = est.adj - FZ.dep[0] / 4 + FZ.otherIncome[0] / 4 - FZ.interest[0] / 4; est.pat = est.pbt * (1 - est.tax / 100); est.eps = est.pat / sh;
// Actuals: investor update P&L (INR mn / 10 = Rs cr). EBITDA = company basis (before the FX loss); 'drag' = FX loss + Qorix
// share of loss; adj = model (Screener) basis; PAT attributable to owners; EPS diluted. Q2FY26 US$ from the reported -2.2% YoY.
const act = { rev: 1690.97, usd: 176.8, ebitda: 300.62, ebit: 214.71, drag: 17.07 + 15.57, pbt: 168.04, tax: 47.38, pat: 120.61, eps: 4.40 };
const q1 = { rev: 1674.99, usd: 176.8, ebitda: 287.77, ebit: 205.24, drag: 16.28 + 14.05, pbt: 160.30, tax: 43.89, pat: 117.18, eps: 4.28 };
const ly = { rev: 1587.71, usd: 180.8, ebitda: 335.10, ebit: 260.39, drag: 14.44 + 22.72, pbt: 230.57, tax: 61.48, pat: 169.09, eps: 6.18 };
// Street = average of the two pre-results estimates published by 29-Oct (no poll found): MOSL (28-Oct) and PL (29-Oct).
const st = { rev: (1668.9 + 1624.4) / 2, usd: 175, cc: (0 - 0.9) / 2, ebitda: (300.4 + 271.0) / 2, ebitM: (13.1 + 11.7) / 2, tax: 26.5, pat: (153.3 + 116.8) / 2 };
for (const o of [act, q1, ly]) o.adj = o.ebitda - o.drag;
const mg = (o, k) => o[k] / o.rev * 100, tx = o => o.tax / o.pbt * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: st.rev, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue (US$ m)', a: act.usd, e: est.usd, c: st.usd, y: ly.usd, q: q1.usd, f: 'n1' },
    { k: 'CC growth QoQ (%)', a: 0.5, e: est.cc, c: st.cc, y: null, q: -3.6, f: 'pct', pp: true },
    { k: 'EBITDA, company basis (₹ cr)', a: act.ebitda, e: est.ebitda, c: st.ebitda, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin, company (%)', a: mg(act, 'ebitda'), e: est.ebitdaM, c: mg(st, 'ebitda'), y: mg(ly, 'ebitda'), q: mg(q1, 'ebitda'), f: 'pct', bp: true },
    { k: 'EBIT margin, company (%)', a: mg(act, 'ebit'), e: mg(est, 'ebit'), c: st.ebitM, y: mg(ly, 'ebit'), q: mg(q1, 'ebit'), f: 'pct', bp: true },
    { k: 'FX loss + Qorix share of loss (₹ cr)', a: act.drag, e: est.drag, c: null, y: ly.drag, q: q1.drag, f: 'n1', lowerBetter: true },
    { k: 'EBITDA margin after FX and Qorix (%)', a: mg(act, 'adj'), e: mg(est, 'adj'), c: null, y: mg(ly, 'adj'), q: mg(q1, 'adj'), f: 'pct', bp: true },
    { k: 'Tax rate (%)', a: tx(act), e: est.tax, c: st.tax, y: tx(ly), q: tx(q1), f: 'pct', bp: true, lowerBetter: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: st.pat, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, diluted (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation (US$174 m at ₹95.6/US$; company EBITDA margin 17.3%; FX and Qorix losses at Q1's ₹30.3 cr; a quarter of FY27E D&A, other income and finance cost; 26.5% tax). CC row: GAM est. is our implied US$ path. Consensus = average of Motilal Oswal (28-Oct) and PL (29-Oct) pre-results estimates (no published poll found): revenue ₹1,669 / 1,624 cr, CC 0.0% / −0.9%, EBITDA margin 18.0% / 16.7%, EBIT margin 13.1% / 11.7%, PAT ₹153 / 117 cr (MOSL assumed no net FX, Qorix or finance charge); US$ revenue and tax are MOSL's. Model margins (after FX and Qorix) are Screener's basis. Tax on reported PBT (the Qorix loss is not deductible).`,
  src: [SRC.ppt, SRC.mosl, SRC.pl],
};
// Operating metrics: investor update (US$ m, Q2FY27 / Q1FY27 / Q2FY26). Shares of Q2 revenue in brackets.
const sh2 = v => `${r1(v / act.usd * 100)}%`, g = (a, b) => r1((a / b - 1) * 100);
const vrow = (k, a, b, c) => [`${k} (${sh2(a)})`, g(a, b), g(a, c)];
const ops = {
  verticalsHead: 'Vertical and practice, US$ growth (share of revenue)', geosHead: 'Geography, US$ growth (share of revenue)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [vrow('Passenger cars', 132.36, 138.07, 143.57), vrow('Commercial vehicles (trucks, off-highway)', 39.98, 33.99, 31.40),
    vrow('Feature development & integration', 96.80, 102.98, 109.93), vrow('Architecture & middleware consulting', 32.51, 32.08, 31.22),
    vrow('Cloud-based connected services', 47.50, 41.71, 39.73), ['Total revenue (US$)', 0.0, -2.2], ['Total revenue (CC)', 0.5, 0.2]],
  geos: [vrow('US', 62.40, 53.93, 49.57), vrow('Europe', 74.47, 87.83, 89.02), vrow('Japan, Korea, China', 31.01, 28.00, 35.96), vrow('SE Asia, India, Middle East, Africa', 8.93, 7.00, 6.32)],
  kpis: [
    ['TCV of new engagements (US$ m)', '213', '257', '−17% QoQ, −8% YoY; autonomy, connected, middleware, cybersecurity, powertrain, vehicle engineering, aftersales'],
    ['Product revenue growth (%)', '+5 QoQ, +25 YoY', 'n.a.', 'Services flattish (CEO); product R&D US$5.4 m (Q1 4.4), ₹11.8 cr capitalised'],
    ['AI-first projects (% of revenue)', '~9', 'n.a.', '9,000+ users of the AI platform, 5 m+ transactions, 12,000 engineering agents'],
    ['Fixed price / strategic (T25) clients (% of rev.)', '70.6 / 86.7', '67.7 / 87.3', 'Fixed price was 64.8% a year ago'],
    ['Headcount', '12,347', '12,303', 'Net +44; attrition "mid-teens", increments for junior grades in Q2, the rest in Q3-Q4'],
    ['FX loss / Qorix share of loss (₹ cr)', '17.1 / 15.6', '16.3 / 14.0', 'Company expects both to fall from Q3; Qorix programmes pushed to 2029-30'],
    ['Net cash (₹ cr)', '620.5', '901.7', 'Outflows: working capital ₹169 cr, dividend ₹143 cr, Cymotive ₹95 cr, capex ₹83 cr'],
    ['DSO (days)', '53', '51', 'OCF/EBITDA ~57% in H1 (analyst on the call)'],
    ['Billing currency USD / EUR / JPY / GBP (%)', '35.5 / 32.0 / 14.9 / 8.5', '31.5 / 37.9 / 14.4 / 9.5', 'Realised ~₹95.6/US$ (Q1 ~94.7)'],
  ],
  src: [SRC.ppt, SRC.call, SRC.mosl],
};

const quotes = [
  ['Kishor Patil, Co-founder, CEO & MD', 'We are happy that we are in line with our expectations and we can see some of the early results of the strategy we have put in place.', 'call'],
  ['Sachin Tikekar, President & Joint MD', 'They will see quite a bit of declines in these 2 OEMs over the next couple of quarters, but they will bottom out in the next couple of quarters.', 'call'],
  ['Sunil Phansalkar, Head IR', 'We have said that H2 is going to be better than H1 and that is what we maintain.', 'call'],
  ['Kishor Patil, Co-founder, CEO & MD', 'I can only say right now it will go up to some extent, every quarter, but it will be early next year when we get there.', 'call'],
  ['Anup Sable, COO', 'Most of the programs, which were what they call as Gen 4 for most of the OEMs were supposed to happen in 2028. Those are mostly scheduled to happen by 2029-30 now.', 'call'],
  ['Sachin Tikekar, President & Joint MD', 'All the passenger car OEMs in Europe are looking to further cut their costs dramatically as their margins continue to drop.', 'call'],
  ['Sachin Tikekar, President & Joint MD', 'Both the off-highway and truck segments are embarking on their first SDM/SDV programs and KPIT is in a great place to run these programs for them.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build; EPS on the model share count.
const usdPath = A => { const U = A.usdBuild, out = []; let cur = { ...U.baseUsdM }, last = Object.values(cur).reduce((s, v) => s + v, 0);
  for (let i = 0; i < 3; i++) { for (const k of Object.keys(cur)) cur[k] *= 1 + U.growthPct[k][i] / 100; const t = Object.values(cur).reduce((s, v) => s + v, 0); out.push({ usd: t, g: (t / last - 1) * 100 }); last = t; }
  return out; };
const uo = usdPath(AI), un = usdPath(AN);
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const epsChg = i => r1((ne[i] / oe[i] - 1) * 100);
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
    ['US$ revenue growth (%)', uo.map(x => r1(x.g)), un.map(x => r1(x.g))],
    ['INR/US$', AI.usdBuild.inrPerUsd, AN.usdBuild.inrPerUsd],
    ['EBITDA margin, company basis (%, approx.)', [18.0, 19.4, 20.2], [18.0, 19.4, 20.2]],
    ['FX and Qorix deduction (pt)', [1.2, 0.6, 0.4], F.ebitdaMargin.map((m, i) => r1([18.0, 19.4, 20.2][i] - m))],
    ['EBIT margin (%)', FZ.ebit.map((e, i) => r1(e / FZ.sales[i] * 100)), F.ebit.map((e, i) => r1(e / F.sales[i] * 100))],
    ['Tax rate (%)', AI.taxRate, AN.taxRate],
  ],
};
const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const at = x => Math.round(x * pe.metric / 10) * 10, upAt = x => Math.round((at(x) / PX - 1) * 100);
const rchg = i => r1((F.sales[i] / old.sales[i] - 1) * 100), sg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v)}`;
const ec = [0, 1, 2].map(epsChg);
const out = {
  symbol: 'KPITTECH', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price: PX, priceDate: PXDATE,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Q2 is the bottom we expected: flat revenue, margin up 60 bp; Qorix losses now last longer. EPS cut up to 7%, BUY retained',
  verdict: `Ahead on revenue and company EBITDA, in line at PAT. We cut FY27-29E EPS by ${Math.abs(ec[2])}-${Math.abs(ec[1])}% (Qorix losses for longer, higher tax) and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${PX.toFixed(2)} the stock offers ${Math.round(up)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+6.5% YoY, +1.0% QoQ); US$176.8 m, flat QoQ (CC +0.5%), ahead of our ~US$174 m and the street (MOSL flat CC, PL −0.9%). The mix is the story: commercial vehicles +17.6% QoQ (+27% YoY), the US +15.7% and South-East Asia/India +27.6%, products +5%; passenger cars fell 4.1% (a fifth straight fall) and Europe 15.2%, as the two largest clients are down ~13% YoY.`,
    `Company EBITDA margin 17.8% (+60 bp QoQ; our path 17.3%, street ~17.4%) on product mix, despite increments for junior grades. Below it, the FX loss (₹17.1 cr) and the Qorix share of loss (₹15.6 cr) took ₹32.6 cr, more than in Q1, and tax was 28.2%. PAT ₹${n0(act.pat)} cr (−28.7% YoY, +2.9% QoQ) was in line with our path and ${Math.abs(Math.round((act.pat / st.pat - 1) * 100))}% below the street average (PL in line, MOSL 21% below).`,
    'Outlook unchanged in words: H2 better than H1, growth in Q4, the two accounts bottom out over "the next couple of quarters", margin up every quarter with 20-21% only "early next year". What is new: Qorix\'s main programmes have slipped from 2028 to 2029-30. TCV US$213 m (−17% QoQ); net cash fell to ₹621 cr after the dividend, a ₹95 cr Cymotive payment and DSO of 53 days.',
    `What changed: FY27E US$ revenue ${sg(r1(un[0].g))}% (was ${sg(r1(uo[0].g))}%), with passenger cars weaker and trucks and off-highway stronger; company-basis margins unchanged, but a larger FX and Qorix deduction (−40 bp a year on our basis) and ~1 pt more tax cut EPS by ${ec.map(v => Math.abs(v)).join(' / ')}%. The 28x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter met the first test we set at initiation ("Q2FY27 at the bottom: revenue flat QoQ and margin up from 17.2%"). How it got there matters. The two largest clients, a Japanese and a European car maker whose big programmes were cancelled or ended, are down ~13% YoY and will keep declining for "the next couple of quarters". Trucks and off-highway (three clients, two more joining, two new software-defined-machine consulting jobs), the US, India and products filled the gap. Europe, 42% of revenue, fell 15% QoQ, and management expects the recovery of European car makers to be "long-drawn"; it sees its own chance in their vendor consolidation, with an effect from H1 of next year.',
    `Revenue: H1 US$353.6 m; we assume Q3 about flat (US$176.6 m: furloughs and the top-two decline) and Q4 +2.3% (US$180.7 m), giving FY27E US$${r1(un[0].usd)} m (${sg(r1(un[0].g))}%, was ${sg(r1(uo[0].g))}%; MOSL US$714 m). By vertical: passenger cars −6.6% (was −4.7%), commercial vehicles +20.5% (was +9.1%). FY28E ${sg(r1(un[1].g))}% (was ${sg(r1(uo[1].g))}%): passenger cars +4% (was +6%) as the top-two decline runs two more quarters and consolidation gains start only in H1FY28; FY29E ${sg(r1(un[2].g))}%. Rupee revenue ₹${F.sales.map(n0).join(' / ')} cr (${[0, 1, 2].map(i => sg(rchg(i)) + '%').join(' / ')} vs our initiation; rates unchanged, Q2 realised ₹95.6/US$).`,
    `Margins and below: on the company's basis we keep EBITDA at ~18.0% / 19.4% / 20.2% (H2FY27 ~18.6%: Q3 ~18.3%, Q4 ~18.9%, in step with "up every quarter"); MOSL has 18.5% / 19.7%, PL 17.8% / 19.4%. The change is below that line: with Qorix's middleware programmes two years later, its losses will not fade by FY28 as we assumed, so with FX we now deduct ~1.6 / 1.0 / 0.8 pt (was 1.2 / 0.6 / 0.4) and model margins are ${F.ebitdaMargin.map(v => v.toFixed(1) + '%').join(' / ')} (−40 bp a year). Tax rises ~1 pt (the Qorix loss is not deductible), D&A ~₹15 cr a year, and the ₹95 cr Cymotive payment leaves treasury. Net: EPS ${ec.map(v => v + '%').join(' / ')}.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, plus net treasury`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 28x Sep-28E EPS, set at initiation from KPIT's own forward-P/E median since Apr-2021 (40.9x) less the IT peers' 31.3% de-rating. A month on, only the earnings change: target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 29-Oct-2026 close of ₹${PX.toFixed(2)} (28-Oct ₹552.50; the stock rose 3.9% on results day, 7.4% at the high). The street is far lower: MOSL ₹640 (Buy, 19x FY28E, was 20x) and PL ₹520 (Reduce, 18x Sep-28E, raised from ₹470). The initiation's regime-break flag still applies: on the post-Feb-2026 window (22.5x) the target would be ~₹${n0(at(22.5))} (+${upAt(22.5)}%, still BUY); at the street's 18x, ~₹${n0(at(18))} (${upAt(18)}%, HOLD). The DCF (₹${n0(dcf.value)}) also sits well above the price.`,
    scen: [['Bear', SC.bear.tp, '18x: European and Japanese OEMs keep cutting, the top two shrink further, 30-40% price cuts flow through, Qorix losses persist'], ['Base', V.tp, '28x Sep-28E'], ['Bull', SC.bull.tp, '40x: European programmes restart, trucks and off-highway scale, products and Qorix licences grow, company margin ~21.5% by FY29']],
  },
  risks: [
    'The top two clients (Japan, Europe) fall for longer or further than "a couple of quarters"; other European car makers cut more (management: "further cut their costs dramatically").',
    'Qorix: losses last until the 2029-30 programmes, or the ₹122 cr stake needs writing down; FX losses (32% of billing in euros) stay at Q2 levels.',
    'Trucks and off-highway growth rests on a few new clients; the 17.6% QoQ jump may not repeat.',
    'Margin: increments in Q3-Q4 and product R&D offset mix gains; cash conversion is weaker (DSO 53 days, H1 OCF/EBITDA ~57%).',
    `Valuation: the street values KPIT at 18-19x; at 18x our target would be ~₹${n0(at(18))}, below the price. Our base rests on the house multiple rule and the regime-break flag.`,
  ],
  estimates,
  keyFinNote: 'EBITDA and margins on Screener\'s basis, after the FX loss and the Qorix share of loss (the company-reported EBITDA margin is 1.2-1.9 pt higher). FY26 EPS after the ₹59.7 cr Labour Codes charge.',
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the 28-Oct-2026 results and investor update, the evening earnings call, results-day news and broker notes (Motilal Oswal 28-Oct, PL 29-Oct), and the 29-Oct NSE closing price.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`KPITTECH Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} ebitda ${r1(est.ebitda)} adj ${r1(est.adj)} pbt ${r1(est.pbt)} pat ${r1(est.pat)} eps ${est.eps.toFixed(2)} vs act ${act.rev}/${act.ebitda}/${r1(act.adj)}/${act.pbt}/${act.pat}/${act.eps}; EPS chg ${ec.join('/')}; usd old ${uo.map(x => r1(x.usd))} new ${un.map(x => r1(x.usd))}; at22.5 ${at(22.5)} at18 ${at(18)}`);

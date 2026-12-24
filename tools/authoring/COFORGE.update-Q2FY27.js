// Coforge Q2FY27 results update (dated 26-Oct-2026, the trading day after the 23-Oct-2026 results and call).
// Writes data/raw/COFORGE/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/COFORGE.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js COFORGE && node tools/authoring/COFORGE.update-Q2FY27.js && node src/model.js COFORGE
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'COFORGE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'COFORGE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-26';
if (M.meta.asOf !== DATE) throw new Error(`COFORGE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 26-Oct-2026 close). The results and call were on Friday 23-Oct-2026 (after market).
const SRC = {
  call: { t: 'Coforge Q2FY27 earnings call, 23-Oct-2026 (audio on investors.coforge.com; transcript filed later)', url: 'https://investors.coforge.com/hubfs/Coforge-Limited-Earnings-Call-Transcript-Q2FY27-October-23-2026.pdf?hsLang=en' },
  bt: { t: 'Business Today, 26-Oct-2026 10:10 IST (results figures; Nirmal Bang, Choice, Motilal Oswal targets)', url: 'https://www.businesstoday.in/markets/stocks/story/coforge-shares-fall-5-after-q2-results-3-brokerages-set-target-prices-check-details-563544-2026-10-26' },
  pl: { t: 'PL Capital, Coforge Q2FY27 result update (BUY, TP ₹2,300 on 27x Sep-28E), 24-Oct-2026', url: 'https://www.plindia.com/pl-research/coforge-coforge-in-q2fy27-result-update-stealing-wallet-share-moving-from-cost-to-value-play-buy/' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit after FX, before other income) and daily closing prices', url: 'https://www.screener.in/company/COFORGE/consolidated/' },
};

// Q2FY27 actual vs the quarterly path implied by the initiation (assumptions.usdBuild._why / _marginWhy, 30-Sep-2026):
// organic US$491.5 m (Q1) +3.6% QoQ plus Encora US$151 m = US$660.2 m; INR/USD 94.5; reported EBITDA 20.55% less
// ~0.55 pp of hedge/FX losses = 20.0% on the Screener basis; D&A ~Rs275 cr (full Encora quarter); other income
// Rs24 cr (FY27E Rs95 cr / 4, no exceptionals); finance cost ~Rs99 cr ((FY27E 385 - Q1 87) / 3); tax 24.5% and
// ~Rs13 cr of minorities. Reported EBIT path = 20.55% - D&A 4.4% = 16.15%.
const est = { usd: 491.5 * 1.036 + 151 };
est.rev = est.usd * 94.5 / 10; est.ebitda = est.rev * 0.200; est.ebit = est.rev * 0.1615;
est.pat = (est.ebitda - 275 + 24 - 99) * 0.755 - 13; est.eps = est.pat / sh;
// Actuals: revenue, EBITDA (Screener basis) from Screener; reported EBIT and PAT (attributable) from the company.
// Q1FY27 reported EBIT from H1 16.0% (CFO); Q1 PAT = Screener Rs532 cr less Rs13.1 cr minorities; Q2FY26 EBIT and PAT
// back-solved from the reported +67.8% / +56.5% YoY.
const act = { rev: 6171, usd: 652.2, ebitda: 1223, ebit: 984.7, pat: 588.1, eps: 13.3 };
const q1 = { rev: 5528, usd: 592.2, ebitda: 1058, ebit: 0.16 * (5528 + 6171) - 984.7, pat: 532 - 13.1, eps: 12.3 };
const q2fy26 = { rev: 4016, usd: 652.2 / 1.411, ebitda: 759, ebit: 984.7 / 1.678, pat: 588.1 / 1.565, eps: null };
const mE = o => o.ebitda / o.rev * 100, mB = o => o.ebit / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue (US$ m)', a: act.usd, e: est.usd, c: null, y: q2fy26.usd, q: q1.usd, f: 'n0' },
    { k: 'Organic CC growth QoQ (%)', a: 3.8, e: 3.6, c: null, y: null, q: 1.1, f: 'pct', pp: true },
    { k: 'EBITDA (₹ cr, after FX)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mE(act), e: mE(est), c: null, y: mE(q2fy26), q: mE(q1), f: 'pct', bp: true },
    { k: 'EBIT (₹ cr, reported)', a: act.ebit, e: est.ebit, c: null, y: q2fy26.ebit, q: q1.ebit, f: 'n0' },
    { k: 'EBIT margin (%)', a: mB(act), e: mB(est), c: 15.5, y: mB(q2fy26), q: mB(q1), f: 'pct', bp: true, note: 'Consensus column = company guidance before the quarter' },
    { k: 'PAT (₹ cr, attributable)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: null, q: q1.eps, f: 'n1' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation (organic US$ +3.6% QoQ, Encora US$151 m, ₹94.5/US$, Screener-basis EBITDA 20.0%, reported EBIT 16.2%). No published consensus found; the EBIT row compares with the 15.5% guidance. Q2 PAT is after US$5.9 m (~₹52 cr) of exceptional integration costs; before them, ~₹628 cr. Q1FY27 EBIT derived from the H1 margin of 16.0%; Q2FY26 EBIT and PAT from the reported YoY growth. Organic CC growth for Q1 is after US$19 m of exits.',
  src: [SRC.call, SRC.bt, SRC.scr],
};

const ops = {
  verticals: [['Government (outside India)', 20.8, null], ['BFS', 8.3, null], ['Insurance', 3.6, null], ['Emerging verticals', 2.3, null], ['Travel, transport & hospitality', 1.8, null], ['Healthcare & high-tech', -6.4, null]],
  geos: [['Rest of world', 16.3, null], ['Americas', 4.1, null], ['Consolidated (incl. Encora)', 10.9, null], ['Organic total', 3.8, null]],
  kpis: [
    ['Order intake (US$ m)', '1,041', '~690', '+51% QoQ, +102% YoY: N. America 455, Europe 485, RoW 101; 8 large deals (a record)'],
    ['Next-12-month executable order book (US$ bn)', '2.40', '2.23', '+45% YoY; includes Encora'],
    ['US$100 m+ annualised clients', '2', '1', 'The new one is among the highest-margin clients'],
    ['Encora revenue (US$ m)', '~147-148', '~148 (full-quarter basis)', 'Flat QoQ; to grow with Coforge from Q3 (CFO)'],
    ['Headcount', '47,365', '46,228', `Net +1,137; utilisation 82.4% (peers 86%+)`],
    ['LTM attrition (%)', '10.4', '10.4', 'Stable'],
    ['Top 5 / top 10 clients (% of revenue)', '18.1 / 26.4', '', 'Top 10 and top 20 growing 20%+ YoY'],
    ['Free cash flow (US$ m)', '53.8', '52.9', 'FCF/PAT 89% (H1 92%; FY27 guide 100%)'],
    ['Hedge losses (US$ m)', '10.2', '~10', 'MTM US$7.1-7.5 m in Q3, US$1.2 m in Q4, then nil'],
    ['Combined G&A (% of revenue)', '6.3', '6.6', 'Encora G&A cut 40% in Q1'],
  ],
  src: [SRC.call, SRC.bt],
};

const quotes = [
  ['Sudhir Singh, CEO', 'We are pleased to raise our consolidated EBIT margin guidance for fiscal year 2027 to 16%, from the 15.5% we had shared at the beginning of the year. We also plan to achieve a reported Q4 EBIT of 17%.', 'call'],
  ['Sudhir Singh, CEO', 'If we exit at 17%, the least we should deliver next year should be 17%.', 'call'],
  ['Sudhir Singh, CEO', 'In Q3, which has now started, which incidentally is the shortest quarter of the year, we hope to again sign eight, if not more large deals.', 'call'],
  ['Saurabh Goel, CFO', 'The average for the quarter, the last quarter, the full quarter number was close to 148, so it is largely flat in the current quarter ... Encora is going to mirror the growth of Coforge from Q3 onwards.', 'call'],
  ['Saurabh Goel, CFO', 'Right now, the margin uptick that we are seeing is in the existing fixed-price projects where AI is getting infused ... starting Q4 you will start seeing the benefits.', 'call'],
  ['Sudhir Singh, CEO', 'In some deals, you have to pass some to the client. In other deals, you do not. Net-net, as you can see clearly from the margin outlook, things are positive.', 'call'],
  ['Sudhir Singh, CEO', 'The EPS should be anywhere touching around Rs.19 to Rs.20 rupees in Q4.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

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
    ['US$ revenue (US$ m)', [2648, 2995, 3294], [2611.5, 2996, 3296]],
    ['INR/US$', [94.25, 96, 97.4], [94.25, 96, 97.4]],
    ['EBIT margin, after FX (%)', [15.6, 16.2, 16.5], F.ebit.map((e, i) => r1(e / F.sales[i] * 100))],
  ],
};
// old EBIT margins from the initiation build (EBIT 3,895 / 4,644 / 5,282 on revenue 24,961 / 28,750 / 32,086)
estimates.drivers[2][1] = [3895 / 24961, 4644 / 28750, 5282 / 32086].map(v => r1(v * 100));

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = r1(V.upside);
const out = {
  symbol: 'COFORGE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-23', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Record order intake and a margin upgrade; Encora stalls for a quarter. FY28E EPS up 4%, but the price has run ahead: SELL',
  verdict: `Revenue 1% below our path (Encora flat), EBIT in line, PAT below on exceptionals, depreciation and interest. We raise FY28-29E EPS by ${Math.min(epsChg(1), epsChg(2))}-${Math.max(epsChg(1), epsChg(2))}% on the higher margin guide and the target by ${r1((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; after a 4.9% rise on 26-Oct to ₹${n0(M.price.last)}, the stock is ${Math.abs(Math.round(V.upside))}% above it: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+53.6% YoY, +11.6% QoQ), US$652.2 m: +10.9% CC QoQ with the first full quarter of Encora. Organic +3.8% CC beat our 3.6%, but Encora was flat at ~US$148 m against our US$151 m, so revenue was 1.2% below our path.`,
    `Reported EBIT margin 16.0% (organic 17%), in line with our 16.2% and above the 15.5% guide; FY27 guide raised to 16%, with a 17% Q4 exit and "at least" 17% in FY28. Attributable PAT ₹${n0(act.pat)} cr (+56.5% YoY) was 12% below our ₹${n0(est.pat)} cr: US$5.9 m of exceptionals, US$10.2 m of hedge losses, higher D&A and interest.`,
    'Order intake US$1.04 bn (+102% YoY) with a record eight large deals; executable order book US$2.4 bn (+45%); a second US$100 m+ client. Management expects another eight-plus large deals in Q3.',
    `What changed: FY27E EBITDA margin +${Math.round((F.ebitda[0] / F.sales[0] - old.ebitda[0] / old.sales[0]) * 1e4)} bp and FY28E +${Math.round((F.ebitda[1] / F.sales[1] - old.ebitda[1] / old.sales[1]) * 1e4)} bp; FY27E revenue -1.4% (Encora). EPS ${epsChg(0)}% / +${epsChg(1)}% / +${epsChg(2)}% for FY27-29E. We keep 20.5x Sep-28E P/E; the stock trades on ${r1(M.price.last / ((ne[1] + ne[2]) / 2))}x.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter strengthens the operating case we set out at initiation: organic growth re-accelerated (3.8% CC after 1.1% in Q1), order intake crossed US$1 bn for the second time, and margins are rising faster than we modelled. The one soft spot is Encora, flat QoQ at ~US$148 m; management calls it expected and says it grows with Coforge from Q3, which we now assume, but the business is no longer reported separately, so the claim becomes hard to check.',
    `Margins: we had FY27E Screener-basis EBITDA at 19.9% and FY28E at 20.2%; with EBIT guidance raised to 16% for FY27, a 17% Q4 exit and hedge losses ending in Q4, we move to ${r1(F.ebitda[0] / F.sales[0] * 100)}% / ${r1(F.ebitda[1] / F.sales[1] * 100)}% / ${r1(F.ebitda[2] / F.sales[2] * 100)}%. We stay a little below management's FY28 floor of 17% EBIT (our ${r1(F.ebit[1] / F.sales[1] * 100)}% after FX): a wage round, AI pass-through on renewals, and D&A now running at ₹285 cr a quarter.`,
    `Revenue: total US$ +3.0% QoQ in Q3 (furloughs) and +3.5% in Q4 give FY27E US$2,611 m (was US$2,648 m); FY28E stays at ~US$3.0 bn (+14.7%) on ~3% a quarter, consistent with the US$2.4 bn executable order book. The valuation gap is the issue, not the business: at ₹${n0(M.price.last)} the stock prices in ~24x our Sep-28E EPS, above the 20.5x we derive from its own history adjusted for the sector de-rating.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, less net debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (20.5x P/E on Sep-28E EPS: Coforge's five-year median forward P/E of 31.2x adjusted by the IT peers' 34% de-rating) and roll nothing forward: four weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 26-Oct-2026 close of ₹${n0(M.price.last)} (Screener daily; ₹1,900.5 on 23-Oct). Post-results brokers sit at ₹2,150-2,370 (Nirmal Bang HOLD ₹2,150, PL Capital BUY ₹2,300 on 27x Sep-28E, Choice ₹2,320, Motilal Oswal ₹2,370 on 32x FY28E); our target is below all of them because we apply the sector de-rating to Coforge's own multiple.`,
    scen: [['Bear', SC.bear.tp, '17.5x: AI deflation and Encora drag, organic growth ~6-7%, margin stalls near 19%'], ['Base', V.tp, '20.5x Sep-28E'], ['Bull', SC.bull.tp, '25x: ~14% organic growth, EBIT beyond 17% on AI productivity and synergies']],
  },
  risks: [
    'Upside risk to our SELL: margin delivery above the 17% floor (management aims for a top-3 industry margin) and a further multiple re-rating as the street moves to 27-32x.',
    'Encora: flat in Q2; if it does not grow with Coforge from Q3, FY28E revenue and the cross-sell case weaken.',
    'AI deflation and pass-through on renewals; ramp-up of the record order intake slipping.',
    'Acquisition debt (US$550 m term loan) and the Encora sellers\' ~21% stake, saleable since Oct-2026.',
    'Rupee appreciation; hedge losses until Q4 (now offset by a natural hedge on the US$ loan).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 26-Oct-2026: the 23-Oct-2026 results and earnings call, results-day news and post-results broker targets (Business Today, 26-Oct-2026), and the 23-Oct and 26-Oct closing prices (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`COFORGE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} vs ${act.rev}; est PAT ${Math.round(est.pat)} vs ${act.pat}; EPS chg ${epsChg(0)}/${epsChg(1)}/${epsChg(2)}`);

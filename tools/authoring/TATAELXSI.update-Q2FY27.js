// Tata Elxsi Q2FY27 results update (dated 14-Oct-2026, the trading day after the 13-Oct-2026 results, filed 18:02 IST,
// call that evening). Writes data/raw/TATAELXSI/research/updates/Q2FY27.json, read by public/update.html. New estimates,
// target and scenarios come from data/models/TATAELXSI.json; old estimates are the initiation's (history.json); old drivers
// from versions/2026-09-30-initiation.json and the frozen initiation model. Modelled on TCS.update-Q2FY27.js.
// Usage: node src/model.js TATAELXSI && node tools/authoring/TATAELXSI.update-Q2FY27.js && node src/model.js TATAELXSI
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TATAELXSI', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TATAELXSI.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AI = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8')).assumptions;
const AN = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'TATAELXSI.json'), 'utf8')).forecast.F;
const DATE = '2026-10-14';
if (M.meta.asOf !== DATE) throw new Error(`TATAELXSI model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
// The engine's last price before the update date is a weekly point (Rs3,130 on 9-Oct); the note uses the actual
// 14-Oct-2026 close from Screener.in's daily series (13-Oct Rs3,426.70; 30-Sep Rs3,088.90).
const PX = 3623.1, PXDATE = DATE;
const up = (V.tp / PX - 1) * 100;

// Sources (all public by the 14-Oct-2026 close). The call transcript was filed later; the call itself was held on 13-Oct.
const SRC = {
  ppt: { t: 'Tata Elxsi Q2FY27 earnings presentation and fact sheet, filed with BSE/NSE 13-Oct-2026 (18:02 IST)', url: 'https://www.tataelxsi.com/' },
  pr: { t: 'Tata Elxsi Q2FY27 press release, as carried by CXOtoday, 13-Oct-2026 20:21 IST', url: 'https://cxotoday.com/media-coverage/tata-elxsi-delivers-healthy-revenue-growth-of-3-4-qoq-and-15-yoy-in-q2-fy27/' },
  call: { t: 'Tata Elxsi Q2FY27 earnings conference call, 13-Oct-2026 (evening; transcript filed with BSE/NSE)', url: 'https://www.tataelxsi.com/' },
  mosl: { t: 'Motilal Oswal, Tata Elxsi 2QFY27 results update (Sell, TP Rs2,970), 13-Oct-2026', url: 'https://investmentguruindia.com/editorial/uploads/news-pdf/6973b651_TELX-20261013-MOFSL-RU-PG012.pdf' },
  pl: { t: 'PL Capital, Tata Elxsi Q2FY27 result update (Accumulate, TP Rs3,790), 14-Oct-2026', url: 'https://www.plindia.com/pl-research/tata-elxsi-telx-in-q2fy27-result-update-strong-margin-resilience-h2-execution-remains-key-accumulate/' },
  isec: { t: 'ICICI Securities ER&D Q2 preview, via Business Today, 30-Sep-2026 15:05 IST', url: 'https://www.businesstoday.in/markets/trending-stocks/story/icici-securities-sees-recovery-in-erd-stocks-in-q2-tata-tech-netweb-iks-cyient-among-top-picks-558802-2026-09-30' },
  bt: { t: 'Business Today, 14-Oct-2026 10:03 IST (share reaction, broker targets, Bloomberg consensus target)', url: 'https://www.businesstoday.in/markets/stocks/story/tata-elxsi-shares-jump-8-after-q2-results-sell-stock-says-5-analysts-target-prices-561430-2026-10-14' },
  scr: { t: 'Screener.in quarterly results (standalone = whole company) and daily closes', url: 'https://www.screener.in/company/TATAELXSI/' },
};

// GAM's Q2 estimate = the path stated in the initiation (assumptions usdBuild._why, _fxWhy, _marginWhy, 30-Sep-2026):
// FY27E US$438.4 m with Q1 at US$108 m needs ~1.0% QoQ in each of Q2-Q4 (108 x (1.01 + 1.01^2 + 1.01^3) = 330.5);
// Rs95.6/US$ for Q2-Q4; EBITDA margin ~21.5% in Q2 (one-offs reverse, the wage hike lands). Below EBITDA: a quarter of
// FY27E D&A (Rs92 cr), finance cost (Rs17 cr) and other income (~Rs165 cr incl. treasury yield), 25.5% tax, 6.2297 cr shares.
const est = { usd: 108 * 1.01, cc: 1.0 };
est.rev = est.usd * 95.6 / 10; est.ebitda = est.rev * 0.215; est.ebit = est.ebitda - 92 / 4;
est.pbt = est.ebit - 17 / 4 + 165 / 4; est.tax = 25.5; est.pat = est.pbt * (1 - est.tax / 100); est.eps = est.pat / 6.2297;
// Actuals: presentation / fact sheet (Rs cr). US$ revenue is MOSL's (the company reports rupees and CC growth only).
const act = { rev: 1055.7, usd: 110, ebitda: 231.4, ebit: 207.8, pbt: 239.1, pat: 170.3, eps: 27.34 };
const q1 = { rev: 1021.1, usd: 108, ebitda: 216.0, ebit: 193.7, pbt: 232.5, pat: 170.6, eps: 27.38 };
const ly = { rev: 918.1, usd: 105, ebitda: 193.3, ebit: 169.9, pbt: 214.7, pat: 154.8, eps: 24.85 };
// Street column = MOSL's pre-results estimate for the quarter (its 13-Oct note); no published poll was found.
const st = { rev: 1042.3, usd: 109, cc: 1.7, ebitda: 223.0, ebit: 200.3, tax: 25.0, pat: 186.2, eps: 29.9 };
const mg = (o, k) => o[k] / o.rev * 100, tx = o => (1 - o.pat / o.pbt) * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: st.rev, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue (US$ m)', a: act.usd, e: est.usd, c: st.usd, y: ly.usd, q: q1.usd, f: 'n0' },
    { k: 'CC growth QoQ (%)', a: 2.3, e: est.cc, c: st.cc, y: null, q: 1.3, f: 'pct', pp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: st.ebitda, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act, 'ebitda'), e: mg(est, 'ebitda'), c: mg(st, 'ebitda'), y: mg(ly, 'ebitda'), q: mg(q1, 'ebitda'), f: 'pct', bp: true },
    { k: 'EBIT margin (%)', a: mg(act, 'ebit'), e: mg(est, 'ebit'), c: mg(st, 'ebit'), y: mg(ly, 'ebit'), q: mg(q1, 'ebit'), f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'Tax rate (%)', a: tx(act), e: est.tax, c: st.tax, y: tx(ly), q: tx(q1), f: 'pct', bp: true, lowerBetter: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: st.pat, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: st.eps, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation (US$ +1.0% QoQ, ₹95.6/US$, EBITDA margin 21.5%; a quarter of FY27E D&A, finance cost and other income; 25.5% tax). Consensus = Motilal Oswal's pre-results estimates (no published poll found); PL expected CC +1.2% and EBIT margin 18.5%, ICICI Securities' preview US$ +0.6% and EBIT margin 19.5%. US$ revenue is MOSL's (the company reports rupees and CC growth only). PBT was in line with our path (other income ₹34.9 cr after the dividend outflow vs our ~₹41 cr, offset by the EBITDA beat); the PAT miss is the 28.8% tax rate.`,
  src: [SRC.ppt, SRC.mosl, SRC.pl, SRC.isec],
};

const ops = {
  verticalsHead: 'Vertical, CC growth (share of SDS revenue)', geosHead: 'Geography, US$ growth (share of revenue)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['Transportation (55.3%)', 2.0, 9.4], ['Media & Communications (33.6%)', 3.4, 10.9], ['Healthcare & Life Sciences (9.3%)', 3.5, -14.5], ['Others (1.8%)', -10.2, 74.2], ['SDS segment (97.0% of revenue)', 2.4, 7.8], ['SIS segment (3.0%)', -0.8, 6.9], ['Total revenue', 2.3, 7.8]],
  geos: [['Europe (40.7%)', -1.2, 10.4], ['Americas (33.2%)', 7.3, 10.3], ['India (16.6%)', 3.7, null], ['Rest of world (9.5%)', 0.3, null]],
  kpis: [
    ['Utilisation (%)', '~78', 'n.a.', 'Up QoQ (first disclosure on the call); past peak 81-82%, so "some room" left'],
    ['EBITDA margin change QoQ (bp)', '+70', '−340', 'Q2: currency +60-70 bp; operating leverage and one-offs reversing offset the company-wide wage hike'],
    ['Headcount', '11,149', '11,336', 'Net −187; junior hiring being calibrated'],
    ['LTM attrition (%)', '15.9', '16.0', ''],
    ['Top 5 / top 10 clients (% of revenue)', '48.9 / 59.2', '49.2 / 59.7', 'JLR alone was 22.5% of FY26 revenue'],
    ['Fixed price / T&M (%)', '56.9 / 43.1', '57.8 / 42.2', 'Onsite / offshore 26.0 / 74.0 (25.9 / 74.1)'],
    ['Realised ₹/US$ (approx.)', '96.0', '94.5', '₹ revenue +3.4% QoQ vs CC +2.3%'],
    ['Other income (₹ cr)', '34.9', '41.5', 'Lower treasury after the ~₹467 cr FY26 dividend (₹75/share) paid in Q2'],
    ['Notable wins', '5', '', 'Asian auto OEM: multi-year cloud telematics and connected-vehicle programme (just started); aerospace test rigs; two US GenAI deals (tech, media); home-dialysis redesign for a renal-care leader'],
  ],
  src: [SRC.ppt, SRC.call, SRC.mosl],
};

const quotes = [
  ['Manoj Raghavan, CEO & MD', 'Europe continues to be soft. There are large deals and opportunities, but again with deal closures it\'s a wait and watch.', 'call'],
  ['Manoj Raghavan, CEO & MD', 'From a healthcare and life sciences perspective, I think we bottomed out last quarter and finally we are able to show growth.', 'call'],
  ['Nalin Rana, CFO', 'About 60 bps to 70 bps was the cross-currency benefits that we had in the quarter ... we do see a slightly upward margin trajectory that should be playing out in rest of the year.', 'call'],
  ['Nalin Rana, CFO', 'For the rest of the year, we are done with the salary hikes.', 'call'],
  ['Manoj Raghavan, CEO & MD', 'Over the next, I would say, 2 to 3 quarters, we will see that gradual improvement in our margins, right? We don\'t want to give a number at this point in time.', 'call'],
  ['Nitin Pai, CMO & Chief Strategy Officer', 'They are not consolidation deals that get back-ended in terms of margin improvements.', 'call'],
  ['Manoj Raghavan, CEO & MD', 'Q3 is typically a short quarter with fewer working days. While we await customer-specific direction on possible furloughs, we remain focused on sustaining growth in the second half.', 'call'],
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
    ['EBIT margin (%)', FZ.ebit.map((e, i) => r1(e / FZ.sales[i] * 100)), F.ebit.map((e, i) => r1(e / F.sales[i] * 100))],
    ['Tax rate (%)', AI.taxRate, AN.taxRate],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const at = x => Math.round(x * pe.metric / 10) * 10, upAt = x => Math.round((at(x) / PX - 1) * 100);
const h1usd = 108 + 110, fy = un[0].usd;
const out = {
  symbol: 'TATAELXSI', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-13', price: PX, priceDate: PXDATE,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Growth returns in all three verticals and the margin holds through the wage hike; tax trims FY27E. BUY retained',
  verdict: `A beat at the operating line, a miss at PAT on tax. We cut FY27E EPS by ${Math.abs(epsChg(0))}% and leave FY28-29E unchanged (${epsChg(1) >= 0 ? '+' : ''}${epsChg(1)}%); target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). The stock is up ${Math.round((PX / prev.price - 1) * 100)}% since our initiation; at ₹${n0(PX)} it still offers ${Math.round(up)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+15.0% YoY, +3.4% QoQ); CC +2.3% QoQ and +7.8% YoY, ahead of our ~1% path and the street (MOSL 1.7%, PL 1.2%). All three verticals grew: Media & Communications +3.4% on deal ramp-ups, Healthcare +3.5% (its first rise after five falling quarters) and Transportation +2.0% on US and India OEMs and aerospace. Europe was down 1.2% QoQ in US$.`,
    `EBITDA margin 21.9% (+70 bp QoQ; our path 21.5%, MOSL 21.4%) in a quarter with a company-wide wage hike, but the CFO put 60-70 bp of it on currency, so the underlying margin was about flat. PBT ₹${n0(act.pbt)} cr was in line with our path; PAT ₹${n0(act.pat)} cr was ${Math.abs(r1((act.pat / est.pat - 1) * 100))}% below it (${Math.abs(r1((act.pat / st.pat - 1) * 100))}% below MOSL) because tax was 28.8% (our 25.5%).`,
    'Utilisation ~78% against an 81-82% past peak, wage hikes done for the year and a pyramid correction over 2-3 quarters are the margin levers; management gave no margin number. Headcount fell 187 to 11,149. Five notable wins, led by a multi-year telematics programme for an Asian auto OEM that has only just started.',
    `What changed: FY27E US$ growth ${r1(un[0].g)}% (was ${r1(uo[0].g)}%), margins unchanged at 22.3% / 23.6% / 24.0%, tax 26.5% / 26% / 26% (was 25.5%) and FY27E other income ₹150 cr (was ~₹165 cr). The 37x Sep-28E P/E is unchanged; the target moves only with earnings.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the initiation thesis that Q1FY27 was the trough: growth came back in all three verticals at once, Healthcare "bottomed out", Media & Communications keeps ramping its deals, and Transportation grew on US and India OEMs and aerospace, mostly from clients outside the Tata group (management). The weak spots have not moved: large European auto deals sit on shortlists unsigned ("wait and watch"), and JLR (22.5% of FY26 revenue) is working through its own problems, with clarity expected "maybe across H2".',
    `Revenue: H1 US$${h1usd} m; we assume Q3 ~+1.0% (a short quarter with possible furloughs) and Q4 ~+1.8%, giving FY27E US$${r1(fy)} m (+${r1(un[0].g)}%, was +${r1(uo[0].g)}%), still below MOSL's US$446 m. By vertical: Transportation +2.2% (was +1.5%), Media & Communications +9.7% (was +8%), Healthcare −10.5% (was −8%: Q1 was lower than our path). FY28E +${r1(un[1].g)}% is unchanged: new deals take 2-3 quarters to ramp, so the Q2 wins mostly land in FY28. Rupee revenue FY27E ₹${n0(F.sales[0])} cr (+${r1(F.salesGrowth[0])}%).`,
    'Margins and below: we keep 22.3% for FY27E, which needs ~23.0% in H2 (+110 bp on Q2). The levers are real (no more wage hikes this year, utilisation headroom, pyramid correction), but Q2\'s currency help may not repeat and management will not give a number; MOSL (EBITDA 23.3%) and PL (EBIT 20.3%) are above us. Tax goes to 26.5% for FY27E (H1 27.7%) and 26% from FY28E (was 25.5%) as more profit is earned onsite in the US; FY27E other income falls to ₹150 cr after the dividend outflow. Net: FY27E EPS −1.9%, FY28-29E flat.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 37x Sep-28E EPS, set at initiation from Tata Elxsi's own forward-P/E median since Apr-2021 (53.6x) less the IT peers' 31% de-rating. Two weeks on, only the earnings change: target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(up)}% above the 14-Oct-2026 close of ₹${n0(PX)} (13-Oct ₹3,427; the stock rose 5.7% on the results). We are well above the street: Bloomberg consensus target ₹3,442 (Business Today, 14-Oct), MOSL ₹2,970 (20x FY28E), PL ₹3,790 (24x Sep-28E), range ₹2,840-4,950. The initiation's regime-break flag still applies: on the post-Apr-2025 window (31.5x) the target would be ~₹${n0(at(31.5))} (+${upAt(31.5)}%, still BUY); on the last six months' 26x, ~₹${n0(at(26))} (+${upAt(26)}%, HOLD). The DCF (₹${n0(dcf.value)}) says the cash flows alone do not support the price at a 12.5% cost of equity.`,
    scen: [['Bear', SC.bear.tp, '30x: auto R&D budgets shrink further, AI pass-backs cut prices, Healthcare stalls, margin near 21%'], ['Base', V.tp, '37x Sep-28E'], ['Bull', SC.bull.tp, '42x: Healthcare and Europe auto recover, M&C keeps ramping, utilisation ~80%, margin back to ~26%']],
  },
  risks: [
    'Europe auto: the large deals on shortlists slip further, or ramped European work runs off faster (Europe was 40.7% of revenue, −1.2% QoQ in US$).',
    'JLR (22.5% of FY26 revenue): cost cuts and layoffs at the client; management expects clarity across H2.',
    'Margin: H2 needs ~23% EBITDA; the 60-70 bp currency help reverses if the rupee strengthens, and AI and sales investment continues. Q3 furloughs.',
    'Valuation: our target rests on the post-2021 history; most brokers are at Sell and the consensus target (₹3,442) is below the price. A lower multiple (31.5x or 26x rows) cuts the upside sharply.',
    'Healthcare is concentrated in a few US med-tech clients; a single delay can swing the vertical (−14.5% CC YoY).',
  ],
  estimates,
  keyFinNote: 'FY26 EPS after the ₹95.7 cr Labour Codes charge in Q3FY26 (₹70.2 cr after tax; ~₹112 before it). Tata Elxsi has no subsidiaries: standalone figures are the whole company.',
  asOfNote: 'Written with information public by the close on 14-Oct-2026: the 13-Oct-2026 results, presentation, press release and evening earnings call, results-day and next-day broker notes and news, and the 14-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`TATAELXSI Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} ebitda ${r1(est.ebitda)} pbt ${r1(est.pbt)} pat ${r1(est.pat)} eps ${est.eps.toFixed(2)} vs act ${act.rev}/${act.ebitda}/${act.pbt}/${act.pat}/${act.eps}; EPS chg ${[0, 1, 2].map(epsChg).join('/')}; usd old ${uo.map(x => r1(x.usd))} new ${un.map(x => r1(x.usd))}`);

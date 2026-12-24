// Adani Power Q2FY27 results update (dated 26-Oct-2026, the trading day after the 23-Oct-2026 results; the earnings
// call was held on the morning of 26-Oct-2026). Writes data/raw/ADANIPOWER/research/updates/Q2FY27.json, read by
// public/update.html. New estimates, target and scenarios come from data/models/ADANIPOWER.json; old estimates are the
// initiation's (history.json). Usage: node src/model.js ADANIPOWER && node tools/authoring/ADANIPOWER.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ADANIPOWER', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ADANIPOWER.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-26';
if (M.meta.asOf !== DATE) throw new Error(`ADANIPOWER model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 26-Oct-2026 close).
const SRC = {
  ppt: { t: 'Adani Power Q2FY27 earnings presentation (dated 23-Oct-2026; filed with BSE/NSE on 25-Oct-2026 for the 26-Oct call)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/cdb24a46-c602-4c99-b6b4-1b56a80fc0bc.pdf' },
  call: { t: 'Adani Power Q2FY27 earnings call, 26-Oct-2026 (morning; hosted by Antique; transcript filed with BSE/NSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=d4ca5bf0-08eb-4662-bb1d-cc35b6b77f60.pdf' },
  fpj: { t: 'Free Press Journal, "Adani Power Q2 FY27 net profit jumps 142% to ₹7,019 crore", 23-Oct-2026 17:31 IST (results filed on 23-Oct)', url: 'https://www.freepressjournal.in/business/adani-power-q2-fy27-net-profit-jumps-142-to-7019-crore-revenue-rises-44' },
  scr: { t: 'Screener.in quarterly results (consolidated; owners\' profit = "Profit for EPS") and daily closing price', url: 'https://www.screener.in/company/ADANIPOWER/consolidated/' },
};

// GAM's implied Q2 estimate = the path stated at initiation (assumptions powerBuild._why / _marginWhy, as of 30-Sep):
// Q2-Q4 volume +9% YoY (Q2FY26 23,663 MU); Q2-Q4 revenue/kWh = (FY27E ₹64,233 cr − Q1 28,777 MU × ₹6.10) ÷ the
// remaining 81,023 MU = ₹5.76; Q2-Q4 operating EBITDA ₹2.02/kWh; other income ¼ of ₹1,800 cr; depreciation and finance
// cost = (FY27E − Q1) ÷ 3 (₹4,690 cr, ₹3,800 cr); tax incl. minorities 25%. No one-time income is forecast.
const est = { mu: 23663 * 1.09 };
est.rpk = (64233e7 - 28777e6 * 6.10) / ((109800 - 28777) * 1e6); // ₹/kWh
est.rev = est.mu * est.rpk / 10; est.ebitda = est.mu * 2.02 / 10; est.oi = 450; est.dep = (4690 - 1167) / 3; est.int = (3800 - 901) / 3;
est.pbt = est.ebitda + est.oi - est.dep - est.int; est.pat = est.pbt * 0.75; est.eps = est.pat / sh;
// Company "continuing" figures (presentation p.17): Q1 = H1 less Q2. Operating EBITDA = continuing EBITDA less continuing other income.
const act = { mu: 26385, rev: 17014, ebitda: 6321 - 514, pbt: 4370, pat: 6919, eps: 3.59 };
const q1 = { mu: 55147 - 26385, rev: 34564 - 17014, ebitda: (13304 - 6321) - (900 - 514), pbt: 9284 - 4370, pat: 4806, eps: 2.49 };
const ly = { mu: 23663, rev: 13106, ebitda: 5333 - 533, pbt: 3298, pat: 2953, eps: 1.53 };
const pk = (o, k) => o[k] * 10 / o.mu, mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Power sold (MU)', a: act.mu, e: est.mu, c: null, y: ly.mu, q: q1.mu, f: 'n0' },
    { k: 'Continuing op. revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue per kWh (₹)', a: pk(act, 'rev'), e: est.rpk, c: null, y: pk(ly, 'rev'), q: pk(q1, 'rev'), f: 'n2' },
    { k: 'Continuing op. EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA per kWh (₹)', a: pk(act, 'ebitda'), e: 2.02, c: null, y: pk(ly, 'ebitda'), q: pk(q1, 'ebitda'), f: 'n2' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Continuing PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'Reported PAT, owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'Reported EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation (Q2-Q4 volume +9% YoY, ₹${est.rpk.toFixed(2)}/kWh revenue, ₹2.02/kWh operating EBITDA, no one-time income, 25% tax incl. minorities). "Continuing" excludes prior-period items: reported PAT includes ₹2,422 cr of net one-time revenue (Gujarat base-rate revision, net of a ₹1,970 cr reversal of Haryana coal-shortfall claims) and a ₹231 cr net tax credit; continuing PBT at 25% tax would be ~₹${n0(act.pbt * 0.75)} cr (+${Math.round((act.pbt / est.pbt - 1) * 100)}% vs our path). No pre-results consensus poll was found.`,
  src: [SRC.ppt, SRC.call, SRC.scr],
};

const ops = { // the page's two small tables are headed "QoQ CC / YoY CC": here they are plain QoQ / YoY % changes
  verticals: [
    ['Power sold (26,385 MU)', r1((act.mu / q1.mu - 1) * 100), 11.5],
    ['PPA volume (23.4 BU, 88% of sales)', null, 29.7],
    ['Merchant / short-term volume (3.2 BU)', null, -43],
    ['Continuing op. revenue (₹17,014 cr)', r1((act.rev / q1.rev - 1) * 100), 29.8],
    ['Fuel cost (₹10,229 cr)', r1((10229 / (19769 - 10229) - 1) * 100), 41.8],
    ['Continuing op. EBITDA (₹5,807 cr)', r1((act.ebitda / q1.ebitda - 1) * 100), r1((act.ebitda / ly.ebitda - 1) * 100)],
  ],
  geos: [
    ['PPA realisation (₹6.4/kWh)', null, 12.7],
    ['Merchant realisation (₹7.2/kWh)', r1((7.2 / 7.04 - 1) * 100), 33.1],
    [`Revenue per kWh (₹${pk(act, 'rev').toFixed(2)})`, r1((pk(act, 'rev') / pk(q1, 'rev') - 1) * 100), r1((pk(act, 'rev') / pk(ly, 'rev') - 1) * 100)],
    [`Op. EBITDA per kWh (₹${pk(act, 'ebitda').toFixed(2)})`, r1((pk(act, 'ebitda') / pk(q1, 'ebitda') - 1) * 100), r1((pk(act, 'ebitda') / pk(ly, 'ebitda') - 1) * 100)],
    ['Imported coal landed cost', null, 50],
  ],
  kpis: [
    ['PLF (%)', '70.1', '78', 'Q2FY26 62.8%; weak monsoon cut hydro output; "normal expectation" ~65%'],
    ['Installed capacity (MW)', '18,330', '18,330', 'Korba Ph-II U1 (660 MW) synchronised, COD expected in Q3; U2 around Dec/Q4'],
    ['One-time prior-period revenue (₹ cr)', '2,422', '1,387', 'Gujarat base-rate revision (~₹6,000 cr received from GUVNL); no past dues left there'],
    ['Net tax credit (₹ cr)', '231', '–', 'Reversal of provisions after amalgamating 10 subsidiaries'],
    ['Finance cost (₹ cr)', '760', '901', 'CFO: "largely flat" from here; rating upgraded to AA+'],
    ['Gross / net debt (₹ cr)', '61,860 / 45,846', '– / 45,022 (Mar-26)', 'Net debt flat in H1 despite capex; peak debt ~₹1 lakh cr by FY30-31'],
    ['Thermal pipeline under long-term PPA (%)', '62', '–', 'Uttarakhand LoA: 1,320 MW, 25 years, capacity charge ₹4.30/kWh'],
    ['Reported PAT, consolidated (₹ cr)', '7,019', '4,867', 'Owners ₹6,919 cr; H1 ₹11,886 cr'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['S B Khyalia, CEO', 'The recently concluded quarter has been another blockbuster quarter for us. Power demand has been strong and power selling rates are high.', 'call'],
  ['S B Khyalia, CEO', 'The normal expectation of our thermal projects is to operate at a PLF of around 65%. Due to the lower hydro generation availability during this quarter, our PLF has been higher than normal.', 'call'],
  ['S B Khyalia, CEO', 'This increase of imported fuel cost will get reflected almost after more than 6 months ... Probably it will get reflected in the third quarter.', 'call'],
  ['Nishit Dave, Head of IR', 'We have recognized all the revenue related to the past period on the basis of this rate revision, and all the past period recovery has been completed.', 'call'],
  ['S B Khyalia, CEO', 'We have reversed that at this stage to adopt conservative accounting principles ... though we have received the money. [Haryana alternate-coal claims]', 'call'],
  ['Dilip Jha, CFO', 'We are expecting our interest cost and financing costs to remain largely flat.', 'call'],
  ['Dilip Jha, CFO', 'Peak debt, we are expecting that it will be around INR1 lakh crores by FY30 or FY31.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const O = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'ADANIPOWER', 'research', 'versions', '2026-09-30-initiation.json'), 'utf8'));
const oldPB = (O.assumptions || O.research?.assumptions || {}).powerBuild || { salesMu: [109800, 123000, 136000], revPerKwh: [5.85, 5.8, 5.85], ebitdaPerKwh: [2.09, 2.13, 2.25] };
const PB = A.powerBuild;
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
    ['Power sold (000 MU)', oldPB.salesMu.map(v => v / 1000), PB.salesMu.map(v => v / 1000)],
    ['Revenue per kWh (INR)', oldPB.revPerKwh, PB.revPerKwh],
    ['Op. EBITDA per kWh (INR)', oldPB.ebitdaPerKwh, PB.ebitdaPerKwh],
    ['Finance cost (₹ 000 cr)', [3.8, 5.0, 6.4], A.interest.map(v => v / 1000)],
  ],
};

const P = V.sotp.parts, pw = P[0], nd = P[1];
const chgE = i => Math.round((ne[i] / oe[i] - 1) * 100);
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'ADANIPOWER', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-23', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A hot quarter, not a new run-rate: core beats on demand and realisations; we lift EPS 3-7%, SELL retained',
  verdict: `A clear beat on the core: continuing operating EBITDA ₹${n0(act.ebitda)} cr, ${Math.round((act.ebitda / est.ebitda - 1) * 100)}% above our path, and the ₹7,019 cr headline PAT is flattered by ₹2,422 cr of prior-period revenue and a tax credit. We raise FY27-29E EPS by ${chgE(1)}-${chgE(0)}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% above it: ${rating}.`,
  takeaways: [
    `Volume +11.5% YoY to 26,385 MU at 70% PLF (Q2FY26 63%) as a weak monsoon cut hydro output; PPA sales +30% while merchant fell 43% as open capacity moved to medium-term PPAs. Continuing revenue ₹${n0(act.rev)} cr (+30% YoY) on ₹6.4/kWh PPA (+13%) and ₹7.2/kWh merchant (+33%) realisations.`,
    `Continuing operating EBITDA ₹${n0(act.ebitda)} cr (+21% YoY, −12% QoQ), ₹${pk(act, 'ebitda').toFixed(2)}/kWh vs our ₹2.02: ~50% dearer imported coal and monsoon-grade domestic coal trimmed the per-unit margin from Q1's ₹2.29, but Gujarat's revised base rate, Mutiara's switch to domestic coal and medium-term PPAs keep it well above FY26 (₹1.97).`,
    `Reported PAT ₹7,019 cr (owners ₹6,919 cr, +134%) includes ₹2,422 cr of net prior-period revenue (Gujarat catch-up, net of reversing ₹1,970 cr of Haryana claims) and a ₹231 cr tax credit; continuing PBT ₹${n0(act.pbt)} cr was ${Math.round((act.pbt / est.pbt - 1) * 100)}% above our path. Finance cost fell to ₹760 cr; net debt flat at ₹45,846 cr after ~₹6,000 cr of GUVNL receipts.`,
    `What changed: FY27E operating EBITDA +${r1((F.ebitda[0] / old.ebitda[0] - 1) * 100)}% on H1 and a firmer H2 per-kWh margin, finance cost cut; FY28E volume trimmed to management's "normal" 65% PLF. Method and 12.5x Sep-28E EV/EBITDA unchanged; the stock at ₹${n0(M.price.last)} already prices ~${r1((M.price.last * sh - nd.value - P[2].value - P[3].value) / pw.metric)}x, above our own-history-based multiple.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the operating thesis of the initiation (demand-driven dispatch, a rising PPA share, pass-through of fuel costs) but is flattered by conditions we do not extrapolate: Q2 PLF of 70% came from a weak monsoon, and management itself calls ~65% the normal expectation. The core per-unit margin fell QoQ (₹2.29 → ₹2.20/kWh) as imported coal costs rose ~50% and the Gujarat index lags by two quarters, which could help Q4/Q1FY28 margins.',
    `We raise FY27E operating EBITDA to ₹${n0(F.ebitda[0])} cr (from ₹${n0(old.ebitda[0])} cr): H1 actual ₹12,404 cr plus H2 at ₹2.08/kWh on 53,900 MU (+6% YoY, Korba Ph-II U1 from Q3). For FY28-29E we lift revenue per kWh to ₹6.00 (higher fuel pass-through) and EBITDA per kWh by ₹0.05 (Gujarat base rate, Mutiara domestic coal, medium-term PPAs), but trim FY28E volume to 121,000 MU. Finance cost falls ₹400-500 cr a year on the CFO's "largely flat" guidance. The ₹2,422 cr one-time revenue stays out of our numbers, as all prior-period items do.`,
    `The rating does not change. Our target rises only ${r1((V.tp / prev.tp - 1) * 100)}% because the higher Sep-28E EBITDA (₹${n0(pw.metric)} cr) is valued at an unchanged 12.5x and the build-out debt (net debt Sep-27E ₹${n0(-nd.value)} cr in our model) still eats most of the equity value. H1 cash generation (net debt flat) is the main upside risk to that debt path. The street is far more bullish (the PPA pipeline and 45 GW by FY32 valued at 16-18x).`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA, power (primary)', `${pw.mult}x Sep-28E continuing operating EBITDA ₹${n0(pw.metric)} cr`, Math.round(pw.perShare)],
      ['Less: net debt', `Sep-27E (model) ₹${n0(-nd.value)} cr`, Math.round(nd.perShare)],
      ['JPVL stake, minorities', 'JPVL 24% at 30-Sep market less 20%; minorities at book', Math.round(P[2].perShare + P[3].perShare)],
      ['SOTP target', 'Rounded', V.tp],
      ['DCF (cross-check)', `WACC ${r1(V.wacc)}%, terminal growth ${V.terminalGrowth}%`, Math.round(V.blend.methods.find(m => m.key === 'dcf').value)],
    ],
    text: `We keep the method and the multiple (12.5x Sep-28E EV/EBITDA, from Adani Power's own forward EV/EBITDA since the FY24 turnaround adjusted for the power peers' de-rating): one quarter of strong but weather-assisted dispatch does not change the evidence behind it. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 26-Oct-2026 close of ₹${n0(M.price.last)}. The stock closed at ₹182.04 on 23-Oct, the results day, and rose 2.5% on 26-Oct, the first session after them.`,
    scen: [['Bear', SC.bear.tp, '10.5x: construction slips a year, merchant prices fall back to FY26 levels'], ['Base', V.tp, '12.5x Sep-28E EBITDA'], ['Bull', SC.bull.tp, '14x: 4 GW on time in FY29, PLF near H1 levels, street EBITDA']],
  },
  risks: [
    'Upside: PLF stays near H1 levels (74%) if hydro is weak again or demand keeps growing ~10%; merchant prices stay above ₹7/kWh.',
    'Upside: faster cash generation keeps net debt near ₹46,000 cr, well below our Sep-27E path; a re-rating towards the street\'s 16-18x.',
    'Upside: new long-term PPAs (UP, West Bengal, Rajasthan bids due Oct-Nov) and the GVK hydro / Bhutan projects add visible growth.',
    'Downside to our numbers: Haryana claims (₹1,970 cr reversed) or other regulatory dues go against the company; imported coal costs outrun the lagged Gujarat index.',
    'Execution and funding: 23.7 GW by FY32 at ~₹2 lakh cr; peak debt ~₹1 lakh cr; group governance headlines.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 26-Oct-2026: the 23-Oct-2026 results filing and earnings presentation, the 26-Oct-2026 earnings call, results-day news, and the 26-Oct closing price (Screener.in daily series). Post-results broker notes published from 27-Oct are not used; no pre-results consensus poll was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ADANIPOWER Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est op EBITDA ${Math.round(est.ebitda)} vs act ${act.ebitda}, PBT ${Math.round(est.pbt)} vs ${act.pbt}; EPS chg ${ne.map((v, i) => r1((v / oe[i] - 1) * 100)).join('/')}%`);

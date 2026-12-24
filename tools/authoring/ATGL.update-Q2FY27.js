// ATGL Q2FY27 results update (dated 23-Oct-2026, the trading day after the 22-Oct-2026 board meeting and results).
// Writes data/raw/ATGL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/ATGL.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js ATGL && node tools/authoring/ATGL.update-Q2FY27.js && node src/model.js ATGL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ATGL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ATGL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-23';
if (M.meta.asOf !== DATE) throw new Error(`ATGL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 23-Oct-2026 close).
const SRC = {
  pr: { t: 'ATGL media release and Q2/H1FY27 earnings presentation, filed with BSE/NSE 22-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/607aca82-26c6-400c-a1c8-b8db374e9dca.pdf' },
  call: { t: 'ATGL Q2FY27 earnings call, 23-Oct-2026 (transcript filed with BSE/NSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=55c5378d-2a07-456f-8b49-cb85b3634d69.pdf' },
  ao: { t: 'Angel One, 23-Oct-2026 12:11 IST (stock −5.2% intraday at ₹524 after results)', url: 'https://www.angelone.in/news/stocks/adani-total-gas-share-price-declines-over-5-after-q2-fy27-earnings-results' },
  scr: { t: 'Screener.in quarterly results (consolidated; revenue net of excise; EBITDA excludes other income and JV share)', url: 'https://www.screener.in/company/ATGL/consolidated/' },
};

// GAM's Q2 estimate = the path in the initiation (assumptions as of 30-Sep-2026): volume +13% YoY on Q2FY26's
// 280 MMSCM; net realisation ₹57.0/scm (FY27E revenue ₹7,326 cr less Q1's ₹1,754 cr, over FY27E volume
// 1,280.5 less Q1's 303 MMSCM); EBITDA ₹9.6/scm ("Q2-Q4 recover only partly to ~₹9.6"); other income ₹85 cr/4,
// interest ₹160 cr/4, depreciation ~₹70 cr (Q1 ₹67 cr plus capex), tax 25.7%.
const est = { vol: 280 * 1.13 };
est.real = (7326 - 1754) / (1133.18 * 1.13 - 303) * 10; est.rev = est.vol * est.real / 10; est.ebitda = est.vol * 9.6 / 10;
est.pat = (est.ebitda + 85 / 4 - 160 / 4 - 70) * (1 - 0.257); est.eps = est.pat / sh;
const act = { vol: 315, rev: 1944, ebitda: 328, pat: 173, eps: 1.58 };
const q1 = { vol: 303, rev: 1754, ebitda: 270, pat: 142, eps: 1.29 };
const yq = { vol: 280, rev: 1451, ebitda: 295, pat: 163, eps: 1.49 };
for (const o of [est, act, q1, yq]) { o.real = o.rev / o.vol * 10; o.per = o.ebitda / o.vol * 10; o.mg = o.ebitda / o.rev * 100; }
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Gas volume (MMSCM)', a: act.vol, e: est.vol, c: null, y: yq.vol, q: q1.vol, f: 'n0' },
    { k: 'Net realisation (₹/scm)', a: act.real, e: est.real, c: null, y: yq.real, q: q1.real, f: 'n2' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0', note: 'Net of excise; company-reported revenue ₹2,102 cr (+34% YoY)' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0', note: 'Excl. other income; company standalone EBITDA ₹340 cr (+12%)' },
    { k: 'EBITDA (₹/scm)', a: act.per, e: est.per, c: null, y: yq.per, q: q1.per, f: 'n2' },
    { k: 'EBITDA margin (%)', a: act.mg, e: est.mg, c: null, y: yq.mg, q: q1.mg, f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0', note: 'Consolidated, incl. JV share; standalone ₹167 cr' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: volume +13% YoY, realisation ₹${r1(est.real)}/scm (FY27E less Q1), EBITDA ₹9.6/scm, other income ₹21 cr, interest ₹40 cr, depreciation ₹70 cr, tax 25.7%. No pre-results consensus was found in public sources (coverage of ATGL is thin).`,
  src: [SRC.pr, SRC.scr],
};

const pct = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [['CNG volume (QoQ % / YoY %)', pct(223, 218), pct(223, 191)], ['PNG volume', pct(92, 85), pct(92, 89)], ['Total volume', pct(315, 303), pct(315, 280)], ['Net realisation (₹/scm)', pct(act.real, q1.real), pct(act.real, yq.real)], ['EBITDA per scm', pct(act.per, q1.per), pct(act.per, yq.per)]],
  geos: [['CNG stations (QoQ % / vs Mar-26 %)', pct(723, 707), pct(723, 705)], ['Domestic PNG homes', pct(1180682, 1141108), pct(1180682, 1099000)], ['Industrial & commercial PNG', pct(10864, 10422), pct(10864, 9974)], ['Steel pipeline (inch-km)', pct(16305, 15987), pct(16305, 15572)]],
  kpis: [
    ['Gas volume (MMSCM)', '315', '303', 'CNG 223 (+17% YoY), PNG 92 (+3%); new GAs 41% of mix (35% a year ago)'],
    ['APM share of CNG supply (%)', '~25', 'n.a.', 'Slight further cut; shortfall met by HPHT, new-well gas, contracts, IGX'],
    ['Spot gas share of portfolio (%)', '7-8', '~15', 'New five-year term contract signed'],
    ['Cost of natural gas (YoY %)', '+43', 'n.a.', 'Brent/LNG, weaker rupee, pooled gas withdrawn 5-Jul-2026'],
    ['CNG stations', '723', '707', '+16 in Q2; 80-90 targeted for FY27; ~70 under construction'],
    ['Domestic PNG connections (lakh)', '11.81', '11.41', '+39,574 in Q2; >2 lakh targeted in FY27'],
    ['Industrial & commercial customers', '10,864', '10,422', '~900 added in H1, 1.4x all of FY26'],
    ['EV charge points installed', '5,513', 'n.a.', '4,809 operational; ~63 MW'],
    ['Consolidated PAT (₹ cr)', '173', '142', 'H1 ₹315 cr'],
  ],
  src: [SRC.pr, SRC.call],
};

const quotes = [
  ['Sanjay Pandita, CEO', 'While we don\'t pass on the entire cost to customers, we do take a calibrated approach.', 'call'],
  ['Sanjay Pandita, CEO', '~15% of ATGL overall portfolio was on spot prior to signing the Term agreement, currently same is 7-8%.', 'call'],
  ['Sanjay Pandita, CEO', 'These temporary issues, whether it is West Asia crisis, whether it is volatility in the Brent or all other markers, so these are temporary in nature. So that is why we are engaging into getting into long-term contracts.', 'call'],
  ['Sanjay Pandita, CEO', 'Last year, we added some 68 CNG stations. This time, we are targeting close to 80 to 90 CNG stations.', 'call'],
  ['Sanjay Pandita, CEO', 'We are aiming at closing more than 2 lakh connections this year.', 'call'],
  ['Media release', 'APM allocation for the CNG segment averaged around 25% in Q2FY27, with shortfall addressed through HPHT gas, NWG, long-term and short-term contracts, and market purchases.', 'pr'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const b0 = A.build.base, vg = A.build.volumeGrowth;
const real = (rg) => { let r = b0.revenue / b0.volume * 10; return rg.map(g => r2(r *= 1 + g / 100)); };
const r2 = v => Math.round(v * 100) / 100;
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
    ['Volume growth (%)', [13, 12, 11], vg],
    ['Net realisation (₹/scm)', real([10, -1, 2]), real(A.build.realisationGrowth)],
    ['EBITDA per scm (₹)', [9.4, 10.3, 10.5], A.build.ebitdaPerScm],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside;
const out = {
  symbol: 'ATGL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-22', price: M.price.last, priceDate: M.price.lastDate,
  rating: up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Spread recovers faster than we expected as spot gas halves; FY27E EPS +7.5%, BUY retained',
  verdict: `A beat: EBITDA ₹${n0(act.ebitda)} cr was 8% above our path on ₹10.4/scm (our ₹9.6). We raise FY27-29E EPS by 1-8% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} after a 5% fall on results day, upside is ${Math.round(up)}%: BUY.`,
  takeaways: [
    `Volume 315 MMSCM (+12% YoY, +4% QoQ), on our path: CNG +17% (new GAs now 41% of volume), PNG only +3% as industrial demand stays price-sensitive.`,
    `EBITDA per scm rebounded to ₹10.4 from ₹8.9 in Q1 (our ₹9.6): calibrated CNG price rises (realisation ₹61.7/scm, +19% YoY) and a new five-year contract that cut spot gas from ~15% to 7-8% of supply, despite gas cost +43% YoY and APM down to ~25% of CNG supply.`,
    `EBITDA ₹${n0(act.ebitda)} cr (+11% YoY, +21% QoQ) and consolidated PAT ₹${n0(act.pat)} cr (+6% YoY) beat our path by 8%; revenue beat by 8% is mostly price pass-through.`,
    'What changed: we lift EBITDA/scm to ₹9.9/₹10.5/₹10.6 for FY27-29E (was ₹9.4/₹10.3/₹10.5) and realisation to +16% in FY27E; volume growth unchanged. Method and multiple (138x Sep-28E P/E) unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that volumes would keep compounding at 12-13% while unit margins stayed depressed by the West Asia crisis, spot LNG and the shrinking APM allocation. Volumes did what we expected; the margin recovered faster. The swing factor is sourcing: the five-year term contract halved spot exposure, and the revised HPHT allocation framework (after pooled gas was withdrawn on 5-Jul-2026) improved domestic availability.',
    'We now model EBITDA of ₹9.9/scm for FY27E (H2 ~₹10.1, close to Q2) and ₹10.5-10.6 for FY28-29E, still well below FY24-25 (₹11.4-12.8) because APM is now only ~25% of CNG supply and 40% of the portfolio is linked to HH/Brent markers. Management\'s ~₹1,500 cr FY27 EBITDA guidance (incl. other income) remains out of reach in our numbers (₹1,268 cr + ₹85 cr).',
    'Realisation: higher retail prices raise FY27E revenue by 5% but are a pass-through, so the EBITDA margin hardly moves (16.4%). The weak spot is PNG (+3% YoY): industrial volumes are price-sensitive while CNG carries growth. FY27 station (80-90) and household (>2 lakh) targets support our 12-13% volume path.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (138x Sep-28E P/E, set at initiation from ATGL's own forward-P/E median since Apr-2021 adjusted by the gas peers' de-rating) and roll nothing forward: three weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 23-Oct-2026 close of ₹${n0(M.price.last)}. The DCF (₹${n0(dcf.value)}) remains far below the market multiple: the rating depends on the stock keeping its historical premium, which is the key risk to the call. The stock fell ~5% on 23-Oct (Angel One: ₹524 intraday, −5.2%).`,
    scen: [['Bear', SC.bear.tp, 'APM cut further, EVs cap CNG pricing: ~₹8.5/scm, 101x'], ['Base', V.tp, '138x Sep-28E'], ['Bull', SC.bull.tp, 'West Asia crisis ends, spot LNG falls: ₹11.5-12/scm, 145x']],
  },
  risks: [
    'Valuation: our target rests on the stock\'s own historical P/E (138x); the DCF cross-check is a fraction of the price, so any de-rating dominates earnings changes.',
    'Gas sourcing: further APM cuts, HPHT allocation volatility (5-10% month to month) or a renewed spike in Brent/spot LNG.',
    'Pricing power: CNG price rises slow volume growth as EVs and cheaper fuels compete; industrial PNG is price-sensitive.',
    'Execution of the station and household rollout in new GAs; capex and debt rise with it.',
    'Adani group governance and funding events; ~25% free float.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 23-Oct-2026: the 22-Oct-2026 results, media release and presentation, the 23-Oct-2026 earnings call, results-day news, and the 23-Oct closing price (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ATGL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} EPS ${r2(est.eps)} vs act ${act.ebitda}/${act.pat}`);

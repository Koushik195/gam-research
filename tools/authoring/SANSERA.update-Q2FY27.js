// Sansera Engineering Q2FY27 results update (dated 6-Nov-2026, the trading day after the 5-Nov-2026 results; call 6-Nov 10:00 IST).
// Writes data/raw/SANSERA/research/updates/Q2FY27.json, read by public/update.html. New estimates/target come from
// data/models/SANSERA.json; old estimates from history.json (initiation). Usage: node src/model.js SANSERA && node tools/authoring/SANSERA.update-Q2FY27.js
// Does NOT touch initiation.json (tools/authoring/SANSERA.js must not be re-run after the as-of moved).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SANSERA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SANSERA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`SANSERA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 6-Nov-2026 close).
const SRC = {
  ppt: { t: 'Sansera Q2FY27 investor presentation, filed with NSE/BSE 5-Nov-2026 (P&L, sales mix, order book, ADS backlog)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/ccbf1797-e4a8-4e35-9f4f-daacd0b858c4.pdf' },
  call: { t: 'Sansera Q2FY27 earnings call, 6-Nov-2026 10:00 IST (audio on the exchanges the same day; transcript filed 13-Nov-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/5f288cb9-7a11-450e-8505-a262daaf77a4.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closing prices', url: 'https://www.screener.in/company/SANSERA/consolidated/' },
};

// GAM's implied Q2 estimate: the initiation's FY27E (sales ₹4,163 cr, EBITDA ₹808 cr, PAT ₹403 cr) less Q1FY27 actual
// (Screener: ₹1,021 cr / ₹196 cr / ₹87 cr) leaves 9M sales of ₹3,142 cr, +15.0% on 9MFY26 (₹2,732 cr). Q2 est = Q2FY26
// sales x 1.150; EBITDA at the 9M margin implied (19.5%); PAT = the 9M PAT left (₹316 cr) pro rata to sales; EPS on 6.23 cr shares.
const q2fy26 = { rev: 825.2, ebitda: 143.1, pat: 71.4, eps: 11.60 };
const q1 = { rev: 1021.2, ebitda: 196.1, pat: 87.4, eps: 13.89 };
const act = { rev: 1091.5, ebitda: 211.2, pat: 108.6, eps: 17.31 };
const g9 = (init.estimates.sales[0] - 1021) / (825 + 908 + 999);
const est = { rev: q2fy26.rev * g9 };
est.ebitda = est.rev * (init.estimates.ebitda[0] - 196) / (init.estimates.sales[0] - 1021);
est.pat = (init.estimates.pat[0] - 87) * est.rev / (init.estimates.sales[0] - 1021);
est.eps = est.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'ADS revenue (₹ cr)', a: 164.3, e: null, c: null, y: 53.6, q: 145.4, f: 'n0' },
    { k: 'Gross margin (%)', a: 43.0, e: null, c: null, y: 41.2, q: 42.5, f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the path implied by the initiation: FY27E less Q1 actual leaves 9M sales growth of ${r1((g9 - 1) * 100)}% and a 19.5% EBITDA margin; PAT pro rata. Q1FY27 PAT is after a ₹16.9 cr pre-tax litigation settlement (₹12.7 cr post-tax; ₹100 cr before it) and a ₹12.6 cr US-tariff provision in costs. Q2 costs include a ₹16.7 cr provision for the Karnataka minimum-wage revision (from mid-May). No pre-results consensus was found on public sources by the update date.`,
  src: [SRC.ppt, SRC.scr],
};

const ops = {
  // Rows: [segment, QoQ %, YoY %]. The page labels the columns "CC"; for Sansera they are rupee growth.
  verticals: [['Auto-ICE (65.7% of sales)', 6.7, 18.2], ['  Passenger vehicles', null, 42.4], ['  Two-wheelers (motorcycles, scooters)', null, 14.2], ['Auto tech-agnostic & xEV (13.4%)', 4.5, 27.0], ['  xEV', null, 36.0], ['Non-auto (20.9%)', 6.9, 107.7], ['  ADS (aerospace, defence, semicon; 14.9%)', 13.0, 206.5], ['  Off-road / agriculture', null, 8.5]],
  geos: [['India (64.5%)', 14.7, 20.6], ['International (35.5%)', -4.9, 56.2], ['  USA', 0.1, 77.8], ['  Europe (Sweden summer shutdown)', -16.0, 23.7], ['  Other foreign countries (semicon)', 15.3, 128.9]],
  kpis: [
    ['ADS backlog (₹ cr, ~5 years)', '5,870', '4,464', 'Includes a large multi-year semiconductor order; new aerospace customers'],
    ['Order book ex-ADS (peak annual revenue, ₹ cr)', '2,241', '1,850', 'Domestic share 49% (44%): India engine programmes of a North American OEM, a tractor customer'],
    ['FY27 revenue guidance (₹ cr)', '4,250-4,300', 'High-teens to 20%', 'CEO on the call; ADS guidance ₹550-600 cr unchanged (H1 ₹310 cr)'],
    ['FY27 capex plan (₹ cr)', '~800', '~500', 'About half for ADS; H1 ₹326 cr plus ₹30 cr into the Nichidai JV'],
    ['Net debt (₹ cr)', '261', '60 (Mar-26)', 'About 0.3x annualised H1 EBITDA'],
    ['Working capital (₹ cr)', '854', '736 (Mar-26)', '19.6% of annualised Q2 revenue; ADS inventory'],
    ['Exports from India (% of sales)', '30.1', '32.5', 'Q2FY26: 22.2%'],
    ['Finance cost (₹ cr)', '14.6', '12.0', 'Q2FY26: 8.1'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['B. R. Preetham, Group CEO', 'We are looking at quite a healthy H2. I mean, as we see, we definitely see that for the full year, we would be anywhere between INR4,250 crores-INR4,300 crores of revenue.', 'call'],
  ['B. R. Preetham, Group CEO', 'So we had to up our forecast for the current year from around INR500 crores- INR800 crores to accommodate this sudden increase in the demand from all these sectors.', 'call'],
  ['Vikas Goel, CFO', 'So this is not a one-off. This will continue, but we do not know the exact quantum because this is still provisional.', 'call'],
  ['Vikas Goel, CFO', 'We do expect this may further increase slightly, but still it is in a very, very healthy level.', 'call'],
  ['B. R. Preetham, Group CEO', 'We hope that this margin profile will continue to be steady.', 'call'],
  ['Hari Krishnan, CEO, ADS', 'Conversations are progressing well, but we haven\'t yet reached the final point, which we are hopeful in Q3 we should be able to add a second customer in this space.', 'call'],
  ['B. R. Preetham, Group CEO', 'Towards the end of this decade, maybe around 35%-40% is something that we would like to achieve.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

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
    ['Revenue growth (%)', [19.0, 16.1, 14.9], F.salesGrowth.map(r1)],
    ['ADS revenue (₹ cr)', [575, 862, 1207], [600, 900, 1260]],
    ['Capex (₹ cr)', [520, 560, 560], F.capex.map(Math.round)],
    ['Depreciation + interest (₹ cr)', [308, 349, 388], F.dep.map((d, i) => Math.round(d + F.interest[i]))],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const px = M.price.last, upside = V.upside;
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const epsCh = i => { const v = r1((ne[i] / oe[i] - 1) * 100); return v < 0 ? '(' + Math.abs(v) + '%)' : v === 0 ? 'unchanged' : '+' + v + '%'; };
const out = {
  symbol: 'SANSERA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: px, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A clear beat and higher guidance, but growth now costs more capital. Revenue up 3%, EPS flat to lower; SELL retained',
  verdict: `Beat: revenue ${r1((act.rev / est.rev - 1) * 100)}% and PAT ${r1((act.pat / est.pat - 1) * 100)}% above our path. We raise FY27-29E revenue by ~3%, but a 54% higher FY27 capex plan, rising interest and the minimum-wage step-up leave FY27E EPS ${epsCh(0)} and FY28-29E EPS ${epsCh(1)} / ${epsCh(2)}. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(px)} the target implies ${Math.abs(Math.round(upside))}% downside: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+32% YoY, +7% QoQ), ${r1((act.rev / est.rev - 1) * 100)}% above our path: Auto-ICE +18%, tech-agnostic & xEV +27%, ADS ₹164 cr (3.1x YoY, +13% QoQ). International +56% YoY (USA +78%, semiconductor exports to "other countries" 2.3x).`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin 19.4% (+200 bp YoY, +15 bp QoQ) despite a ₹16.7 cr minimum-wage provision and West Asia freight and tooling costs; gross margin 43.0% (+180 bp) on ADS and export mix. PAT ₹${n0(act.pat)} cr (+52%), EPS ₹17.3.`,
    'Visibility improved sharply: ADS backlog ₹5,870 cr (₹4,464 cr at Jun-26) and the ex-ADS order book ₹2,241 cr (₹1,850 cr). Management now sees FY27 revenue at ₹4,250-4,300 cr (+22-23%), above our ₹4,163 cr.',
    'The cost of that growth: FY27 capex raised to ~₹800 cr from ~₹500 cr, net debt up to ₹261 cr (₹60 cr at Mar-26), finance cost rising. The extra depreciation and interest absorb the revenue upgrade. At ~52x our Sep-28E EPS the stock prices in far more than the order book; we keep 22.5x and SELL.',
  ],
  results, ops, quotes,
  view: [
    'The quarter answered two of the three questions we set at initiation. The ADS run-rate (₹310 cr in H1, ₹164 cr in Q2) is on track for the top of the ₹550-600 cr guidance, and the margin held at 19.4% without Q1\'s currency tailwind. The third, the balance sheet, moved against us: working capital rose to ₹854 cr and net debt to ₹261 cr as H1 capex and the JV (₹356 cr) exceeded operating cash flow (₹207 cr).',
    `Revenue: we raise FY27E to ₹${n0(F.sales[0])} cr (+${r1(F.salesGrowth[0])}%), inside the ₹4,250-4,300 cr guidance: Auto-ICE +15% (was +12%), tech-agnostic & xEV +22% (was +18%), ADS ₹600 cr (was ₹575 cr). FY28-29E segment growth is unchanged on the higher base; the larger backlog supports our ADS path (₹900 cr / ₹1,260 cr) rather than lifting it, as the new semiconductor order ramps from CY27.`,
    'Margin: FY27E stays at 19.4% (H1 19.3%). The Karnataka wage revision (~30% on base wages for that category) is recurring, so we trim FY28-29E by 20 bp to 19.7% / 20.2%; recovery from customers would be upside. Capex ₹800 / 650 / 600 cr (was ₹520 / 560 / 560 cr), interest ₹60-66 cr and lower deposit income cut PAT despite the higher EBITDA.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, less net debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 22.5x P/E on Sep-28E EPS, derived at initiation from Sansera's own forward-P/E median since listing and the auto-component de-rating. The quarter raises growth visibility but not returns: capex and working capital are rising faster than profit, which does not argue for a higher multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(upside))}% below the 6-Nov-2026 close of ₹${n0(px)} (${r1(px / pe.metric)}x Sep-28E EPS). The stock fell 2.5% on 6-Nov from ₹4,432 on 5-Nov. Brokers value Sansera on 37-42x forward P/E (Aug-2026 notes cited at initiation), so our target is well below the street.`,
    scen: [['Bear', SC.bear.tp, '19.5x: semiconductor cycle turns, wage and steel costs not recovered'], ['Base', V.tp, '22.5x Sep-28E'], ['Bull', SC.bull.tp, '26.5x: ADS converts faster (second semicon customer, aero-engine parts), margin +1pp']],
  },
  risks: [
    'Upside risk to our SELL: ADS executes faster than the ~5-year backlog profile, a second semiconductor customer (hoped for in Q3) or aero-engine (blisk) validation lifts FY28-29E, or the market keeps paying 50x+.',
    'Semiconductor-equipment demand is cyclical and concentrated in one customer; Sansera does not expect to be a single source.',
    'Costs: the Karnataka wage revision is provisional (court challenges) and recovery from OEMs is uncertain; freight and tooling costs tied to the West Asia conflict.',
    'Balance sheet: capex of ~₹800 cr and rising working capital push net debt up; finance cost is guided to rise further.',
    'Auto cycle and exports: Europe (Sweden, one customer) and US tariffs; ICE still 66% of sales.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results and investor presentation, the 6-Nov-2026 earnings call (10:00 IST), and the 6-Nov closing price (Screener.in daily series). Quotes are from the call; the transcript was filed on 13-Nov-2026.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`SANSERA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} PAT ${r1(est.pat)} EPS ${r1(est.eps)} vs act ${act.rev}/${act.ebitda}/${act.pat}`);

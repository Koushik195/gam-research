// Asian Paints Q2FY27 results update (dated 30-Oct-2026, the trading day after the 29-Oct-2026 results and call).
// Writes data/raw/ASIANPAINT/research/updates/Q2FY27.json, read by public/update.html. Numbers that come from the
// model (new estimates, target, scenarios) are read from data/models/ASIANPAINT.json; the old estimates are the
// initiation's, from history.json. Usage: node src/model.js ASIANPAINT && node tools/authoring/ASIANPAINT.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ASIANPAINT', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ASIANPAINT.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-30';
if (M.meta.asOf !== DATE) throw new Error(`ASIANPAINT model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 30-Oct-2026). The call was held on 29-Oct-2026 at 17:00 IST; its transcript
// was filed with BSE/NSE on 3-Nov-2026 (cited for wording only, as a record of what was said on 29-Oct).
const SRC = {
  ppt: { t: 'Asian Paints Q2 and H1 FY27 investor presentation, filed with BSE/NSE 29-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/83b2bead-08c8-4789-a658-7985de0c772f.pdf' },
  call: { t: 'Asian Paints Q2FY27 investor conference call, 29-Oct-2026 17:00 IST (transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/ee7e6efe-1f9b-4b5e-bff7-1da18902ffeb.pdf' },
  news: { t: 'Results-day reports: consolidated PAT after minorities Rs1,067.6 cr, +7.5% (exchange4media, Indian Chemical News, 29-Oct-2026)', url: 'https://www.exchange4media.com/marketing-news/asian-paints-q2-net-profit-rises-75-to-rs-1068-crore-159639.html' },
  pl: { t: 'PL Capital Q2FY27 result update, 29-Oct-2026 (HOLD, target Rs2,544 from Rs2,720)', url: 'https://www.plindia.com/pl-research/asian-paints-apnt-in-q2fy27-result-update-steady-demand-outlook-competition-remains-elevated-hold/' },
  scr: { t: 'Screener.in quarterly results (consolidated and standalone; EBITDA = operating profit before other income)', url: 'https://www.screener.in/company/ASIANPAINT/consolidated/' },
};

// Q2FY27 actual, our implied Q2 estimate and Q2FY26 / Q1FY27 (consolidated; Screener basis: revenue from
// operations, EBITDA before other income; PAT attributable to shareholders). GAM's Q2 estimate is the path stated
// in the initiation (assumptions.segments[]._why / _marginWhy, 30-Sep-2026): standalone revenue +15% YoY in Q2;
// subsidiaries +16% (the FY27 rate); standalone EBITDA margin 18.7% = FY27E 20.3% less Q2's usual seasonal gap
// (Q2FY26 18.5% vs FY26 20.1%, ~160 bp), the quarter carrying the high-cost inventory; subsidiaries 11% (FY27E);
// PAT adds Q1's other income (Rs279 cr) less Q1 interest (Rs48 cr) and FY27E depreciation / 4 (Rs328 cr), at the
// 26.6% tax-plus-minorities rate. Decorative volume: ~9% (initiation: volume near the 8-10% guidance).
const est = { sa: 7356 * 1.15, sub: 1175 * 1.16 };
est.rev = est.sa + est.sub; est.ebitda = est.sa * 0.187 + est.sub * 0.11; est.saM = 18.7;
est.pat = (est.ebitda + 279 - 48 - 328) * (1 - 0.266); est.eps = est.pat / sh;
const act = { rev: 9977, sa: 8454, ebitda: 1557, saEb: 1440, pat: 1067.6, eps: 11.13, vol: 6.4 };
act.sub = act.rev - act.sa; act.saM = act.saEb / act.sa * 100;
const q1 = { rev: 10542, sa: 9183, ebitda: 2169, saEb: 2012, pat: 1539, eps: 16.05, vol: 9.0 };
const q2fy26 = { rev: 8531, sa: 7356, ebitda: 1503, saEb: 1359, pat: 994, eps: 10.36, vol: 10.9 };
[q1, q2fy26].forEach(o => { o.sub = o.rev - o.sa; o.saM = o.saEb / o.sa * 100; });
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Standalone revenue (₹ cr)', a: act.sa, e: est.sa, c: null, y: q2fy26.sa, q: q1.sa, f: 'n0' },
    { k: 'Subsidiaries & consol. (₹ cr)', a: act.sub, e: est.sub, c: null, y: q2fy26.sub, q: q1.sub, f: 'n0' },
    { k: 'Decorative volume growth YoY (%)', a: act.vol, e: 9.0, c: null, y: q2fy26.vol, q: q1.vol, f: 'pct', pp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Standalone EBITDA margin (%)', a: act.saM, e: est.saM, c: null, y: q2fy26.saM, q: q1.saM, f: 'pct', bp: true },
    { k: 'PAT, attributable (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation (standalone revenue +15% YoY, subsidiaries +16%, standalone EBITDA margin 18.7%, subsidiaries 11%). No pre-results consensus was found in public sources. Standalone EBITDA = company PBDIT (Rs1,440 cr; 17.1% of net sales of Rs8,424 cr). Company-reported consolidated net sales Rs9,954 cr; PAT before minorities Rs1,085 cr (+6.6%).',
  src: [SRC.ppt, SRC.scr, SRC.news],
};

// Business lines: [name, QoQ %, YoY %] (the page labels the columns "QoQ CC / YoY CC"; only international is in CC).
const ops = {
  verticals: [
    ['Standalone (decorative India, kitchen, bath)', r1((act.sa / q1.sa - 1) * 100), r1((act.sa / q2fy26.sa - 1) * 100)],
    ['International (₹1,096 cr)', r1((1096 / 936 - 1) * 100), 30.0],
    ['Asian Paints PPG, industrial (₹375 cr)', r1((375 / 373 - 1) * 100), 28.0],
    ['PPG Asian Paints, auto (associate, ₹795 cr)', r1((795 / 652 - 1) * 100), 33.7],
    ['Kitchen', null, 13.0],
    ['Bath', null, 19.0],
    ['Weatherseal', null, -2.0],
    ['White Teak', null, -12.0],
  ],
  geos: [
    ['Decorative India: volume', null, 6.4],
    ['Decorative India: value', null, 14.5],
    ['Decorative + industrial India: volume', null, 6.8],
    ['Decorative + industrial India: value', null, 16.4],
    ['International, constant currency', null, 23.7],
    ['H1FY27 decorative volume / value', 8.0, 16.0],
  ],
  kpis: [
    ['Standalone gross margin (%)', '40.3', '43.8', '−339 bp YoY: high-cost inventory flowed through'],
    ['Standalone EBITDA (PBDIT) margin (%)', '17.1', '21.9', 'Q2FY26 18.5%; H1FY27 19.6%'],
    ['Consolidated EBITDA margin (%)', '15.6', '20.6', '−202 bp YoY; H1 18.2%, inside the 18-20% band'],
    ['Material inflation / price increase', '~3% / ~5%', '~25% / ~7%', 'Cumulative pricing ~12%; ~3.5% more from November'],
    ['International PBT (₹ cr) / margin (%)', '53 / 4.8', '74 / 7.9', 'PBT −31% YoY; price increases staggered'],
    ['APPPG PBT margin (%)', '4.6', '–', 'PBT ₹17 cr, −33% YoY; B2B pricing lag'],
    ['PPGAP PBT margin (%)', '14.2', '–', 'PBT ₹113 cr, +9.9% YoY'],
    ['New products, share of revenue (%)', '~18', '–', 'VAE phase 1 (150,000 t) commissioned Sep-2026'],
    ['Interim dividend (₹/share)', '5.75', '–', 'H1FY26 ₹4.50; payout 21.4% of H1 PAT'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Amit Syngle, MD & CEO', 'We believe as we go forward, for the year we should be able to maintain the band of what we have spoken of 18% to 20%.', 'call'],
  ['Amit Syngle, MD & CEO', 'We have announced an almost 3.5% price increase for November ... which takes into account the impact of anti-dumping duties as well as what\'s coming in.', 'call'],
  ['Amit Syngle, MD & CEO', 'From a gross margin point of view, obviously it will depend on inflation. This band of about 41% to 43% would really be the band we should be looking forward to.', 'call'],
  ['Amit Syngle, MD & CEO', 'The competitive intensity ... at the network level overall in terms of promotions and so on and so forth, has remained the same. In fact, it has only gone up.', 'call'],
  ['Amit Syngle, MD & CEO', 'It would be reasonable to expect to see a volume growth of about 8% to 9% going forward.', 'call'],
  ['Amit Syngle, MD & CEO', 'While PBT margin has come down to about 4.8%, as we go ahead and realize the overall price increase benefits, the PBT margin will get lifted into quarter three and quarter four.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const sa = A.segments.find(s => s.key === 'sa'), sb = A.segments.find(s => s.key === 'subs');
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
    ['Standalone revenue growth (%)', [14, 8, 8], sa.growth],
    ['Standalone EBITDA margin (%)', [20.3, 20.6, 20.6], sa.marginPct],
    ['Subsidiaries revenue growth (%)', [16, 11, 11], sb.growth],
    ['Subsidiaries EBITDA margin (%)', [11.0, 11.0, 11.0], sb.marginPct],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const epsChg = ne.map((v, i) => (v / oe[i] - 1) * 100);
const out = {
  symbol: 'ASIANPAINT', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-29', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Volumes held, margins did not: inflation and a pricing lag cut EBITDA 10% below our path. FY27E EPS cut 4%; upgrade to BUY on price',
  verdict: `Revenue beat, margin miss. We cut FY27E EPS by ${Math.abs(epsChg[0]).toFixed(0)}% and FY28E by ${Math.abs(epsChg[1]).toFixed(0)}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). The stock has fallen to ₹${n0(M.price.last)}, so the almost unchanged target now offers ${Math.round(V.upside)}% upside: BUY (from HOLD).`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+17% YoY), 1.6% above our path: decorative volume +6.4% (our ~9%; Diwali fell in Q3 and Q1 saw pre-hike stocking) but value +14.5% on ~12% cumulative price increases; international +30% (+23.7% CC) and industrial (APPPG +28%, PPGAP +34%) much stronger than we assumed.`,
    `EBITDA ₹${n0(act.ebitda)} cr (+3.6% YoY), 10% below our ₹${n0(est.ebitda)} cr: margin 15.6% (−202 bp YoY, our 17.6%). Standalone gross margin fell to 40.3% (−339 bp) as high-cost inventory flowed through; standalone EBITDA margin 17.1%; international PBT margin 4.8% and APPPG 4.6% as B2B and overseas pricing lagged. Attributable PAT ₹${n0(act.pat)} cr (+7.5%), 11% below our path.`,
    'Management kept its 18-20% EBITDA margin band for FY27 (H1: 18.2%), guided gross margin to 41-43%, announced ~3.5% more price for November (covering the TiO2 anti-dumping duty, a 2-3% cost hit) and expects 8-9% volume growth. Competitive intensity "has only gone up".',
    'What changed: the H2 price cuts we had assumed will not happen; costs are still rising. We raise revenue (FY27E +2%) and cut margins (FY27E −100 bp standalone, FY28E −60 bp). Target almost unchanged at 43x Sep-28E EPS; the 3.4% fall in the share price since initiation takes upside past 15%.',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the initiation thesis on demand and on Asian Paints\' ability to hold share (volume +6.4% on a +10.9% base, value +14.5%, rural ahead of urban, new products ~18% of revenue), and it confirms the risk we flagged on margins. Q2 took the full cost of the high-cost inventory: management raised prices ~7% in Q1 and ~5% in Q2 against ~25% and ~3% material inflation, and chose not to pass on all of it to protect demand.',
    'Pricing, not price cuts, is the H2 story now. We had assumed prices would be partly reversed in H2 as crude eased. Instead inflation continued, the TiO2 anti-dumping duty took effect on 24-Oct and a further ~3.5% increase starts in November. We now model standalone revenue +15.5% in FY27E (was +14%) with volume 8-9% and ~6-7% price/mix in H2, and subsidiaries +24% (was +16%) on the H1 run-rate.',
    `Margins come down: standalone EBITDA margin 19.3% in FY27E (H1 19.6%, H2 ~19%), 20.0% in FY28E and 20.3% in FY29E, against 20.3% / 20.6% / 20.6% before. Consolidated EBITDA margin ${r1(F.ebitda[0] / F.sales[0] * 100)}% in FY27E, inside management's 18-20% band but at its lower half. VAE phase 1 is on stream (full use of the 150,000 t capacity in FY28) but the 300-500 bp benefit is on relevant products only, and network promotions have risen. Net: FY27E EPS −${Math.abs(epsChg[0]).toFixed(1)}%, FY28E −${Math.abs(epsChg[1]).toFixed(1)}%, FY29E ${epsChg[2] >= 0 ? '+' : '−'}${Math.abs(epsChg[2]).toFixed(1)}%.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 43x Sep-28E EPS, derived at initiation from the stock's 59.6x median forward P/E since Apr-2021 cut by the ~28% de-rating of paint and consumer peers. The quarter changes the earnings path, not the evidence behind the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 30-Oct-2026 close of ₹${n0(M.price.last)}; under the house rule that is BUY. The upgrade comes from the price (₹${n0(prev.price)} at initiation), not from better numbers. Post-results targets we found: Kotak ₹2,400, Axis Direct ₹2,520, PL Capital ₹2,544 (HOLD), ICICI Securities ₹2,600 (ADD), Anand Rathi ₹2,940 (BUY); ours sits inside that range.`,
    scen: [['Bear', SC.bear.tp, '38x: discounting persists, inflation not passed on, consolidated margin ~17.5%'], ['Base', V.tp, '43x Sep-28E'], ['Bull', SC.bull.tp, '48x: price increases stick as inputs ease, VAE benefit, margin ~20%']],
  },
  risks: [
    'Inflation keeps outrunning pricing: crude-linked inputs and TiO2 (anti-dumping duty, 2-3% of costs) with price increases capped by demand elasticity.',
    'Competition: Birla Opus and JSW keep discounting; network promotions have "only gone up" (management).',
    'Demand: price increases of ~15-16% cumulative may push consumers to defer repainting or down-trade; the monsoon deficit weighs on rural.',
    'International (Middle East, Africa: geopolitics, currencies) and industrial B2B pricing lags.',
    'VAE ramp-up and the benefit on relevant products may be slower or smaller than the 300-500 bp management cites.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 30-Oct-2026: the 29-Oct-2026 results, investor presentation and conference call (transcript filed later, cited for wording), results-day news and broker notes, and the 30-Oct closing price (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ASIANPAINT Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} vs act ${act.ebitda}; est PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS chg ${epsChg.map(v => v.toFixed(1)).join('/')}`);

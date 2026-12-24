// United Spirits Q2FY27 results update (dated 29-Oct-2026, the trading day after the 28-Oct-2026 results and call).
// Writes data/raw/UNITDSPR/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/UNITDSPR.json; the old estimates are the initiation's (history.json events[0]).
// Usage: node src/model.js UNITDSPR && node tools/authoring/UNITDSPR.update-Q2FY27.js && node src/model.js UNITDSPR
// (after a forecast change also run UNITDSPR.val.js until 'in sync': it keeps the RCB composite multiples consistent).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'UNITDSPR', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'UNITDSPR.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`UNITDSPR model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 29-Oct-2026). The company's results release was filed with the exchanges on
// 28-Oct-2026; its figures are taken as reported on results day. The call was held on 28-Oct-2026.
const SRC = {
  call: { t: 'United Spirits Q2FY27 earnings call, 28-Oct-2026 (quotes as summarised by CompoundingAI; transcript filed with BSE/NSE later)', url: 'https://compoundingai.in/market-news/unitdspr-q2-fy27-earnings-call' },
  pr: { t: 'United Spirits Q2FY27/H1FY27 results release (standalone), 28-Oct-2026, as reported by InvestyWise (28-Oct-2026)', url: 'https://www.investywise.com/united-spirits-limited-financial-results-for-h1fy27-q2fy27/' },
  up: { t: 'Upstox, 29-Oct-2026 12:40 IST (consolidated figures; Jefferies, CLSA and Goldman Sachs first takes; CLSA-cited consensus)', url: 'https://upstox.com/news/market-news/stocks/united-spirits-shares-jump-4-as-gross-margin-beats-estimates-in-q2-here-s-what-analysts-said/article-202613/' },
  scr: { t: 'Screener.in quarterly results (consolidated; core PAT = profit before exceptional items) and daily closes', url: 'https://www.screener.in/company/UNITDSPR/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the quarterly path stated in the initiation (assumptions businessLines._why / _marginWhy):
// P&A volume ~0% in Q2 (Maharashtra still in the base) and price/mix ~+9% (Q1 +11.4%, fading from Q3) on the Q2FY26 P&A base
// (Rs3,065 cr / 1.063 = Rs2,883 cr); Popular + Other -15% (Popular volume -10%, realisation -3%; Other -19%) on the rest of
// Q2FY26 standalone NSV (Rs3,258 cr / 1.028 = Rs3,169 cr); consolidated = standalone + Rs4 cr (as in Q2FY26). EBITDA margin =
// Q2FY26's 21.0% less 50bp (A&P a little above FY26's rate, West Asia costs 'in the same range' as Q1). PAT before exceptional
// items = (EBITDA + Rs70 cr normal other income - Rs24 cr finance cost - Rs74 cr depreciation) x (1 - 25.5% tax).
const paBase = 3065 / 1.063, stdBase = 3258 / 1.028;
const est = { std: paBase * 1.09 + (stdBase - paBase) * 0.85 };
est.rev = est.std + 4; est.ebitda = est.rev * 0.205; est.pat = (est.ebitda + 70 - 24 - 74) * 0.745; est.eps = est.pat / sh;
// Consolidated (Screener): revenue (beverage alcohol, net of excise), EBITDA, core PAT before exceptional items, reported PAT.
const act = { rev: 3264, ebitda: 642, pat: 446, rep: 428, gm: 48.0, ap: 11.6 };
const q1 = { rev: 2708, ebitda: 429, pat: 339, rep: 463, gm: 46.1, ap: 11.5 };
const ly = { rev: 3173, ebitda: 666, pat: 489, rep: 464, gm: 48.0 - 0.88, ap: 8.4 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Net revenue (₹ cr)', a: act.rev, e: est.rev, c: ly.rev * 1.056, y: ly.rev, q: q1.rev, f: 'n0', note: 'Consensus = +5.6% YoY net sales (CLSA-cited)' },
    { k: 'P&A NSV, standalone (₹ cr)', a: 3065, e: paBase * 1.09, c: null, y: paBase, q: 5961 * 0.935 - 3065, f: 'n0' },
    { k: 'Gross margin, standalone (%)', a: act.gm, e: null, c: act.gm - 1.73, y: ly.gm, q: q1.gm, f: 'pct', bp: true },
    { k: 'A&P, % of net sales', a: act.ap, e: null, c: null, y: ly.ap, q: q1.ap, f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Core PAT, before exceptionals (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'Reported PAT (₹ cr)', a: act.rep, e: null, c: null, y: ly.rep, q: q1.rep, f: 'n0' },
    { k: 'Core EPS (₹)', a: act.pat / sh, e: est.eps, c: null, y: ly.pat / sh, q: q1.pat / sh, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: P&A volume ~0%, price/mix ~+9%; Popular and Other -15%; EBITDA margin 20.5% (Q2FY26 less 50 bp); tax 25.5%. Consensus: CLSA put street net-sales growth at 5.6% and said gross margin beat consensus by 173 bp. Reported PAT includes exceptional items (Q2FY27 -₹21 cr pre-tax; Q1FY27 +₹145 cr). Standalone PAT ₹462 cr (-2.1%), standalone EBITDA ₹643 cr (-4.3%). A&P: our path had ~8.9% of sales (higher spend is a cost, so it is not tagged). Q1FY27 P&A NSV = H1 (93.5% of ₹5,961 cr) less Q2.`,
  src: [SRC.pr, SRC.scr, SRC.up],
};

// Operating metrics. The page's two small tables carry QoQ / YoY changes (headed 'QoQ CC' / 'YoY CC' by the shared page;
// for United Spirits read them as plain QoQ / YoY growth, %).
const ops = {
  verticals: [
    ['P&A NSV (₹3,065 cr)', r1((3065 / (5961 * 0.935 - 3065) - 1) * 100), 6.3],
    ['Popular NSV (~₹183 cr, 5.6% of NSV)', null, -22.7],
    ['Standalone NSV (₹3,258 cr)', r1((3258 / (5961 - 3258) - 1) * 100), 2.8],
    ['Standalone gross profit', null, 4.7],
    ['Standalone EBITDA (₹643 cr)', null, -4.3],
    ['H1FY27 P&A NSV', null, 7.8],
  ],
  geos: [
    ['P&A volume (implied)', null, -1.0],
    ['P&A price/mix', null, 7.4],
    ['Popular volume (Jefferies)', null, -30],
    ['Karnataka P&A volume since reform', null, 28.5],
    ['Karnataka P&A value since reform', null, 33],
  ],
  kpis: [
    ['P&A share of NSV (%)', '94.1', '92.8', '+1.8 pt YoY as Popular shrinks'],
    ['Gross margin, standalone (%)', '48.0', '46.1', '+88 bp YoY; CLSA: 157 bp above its estimate'],
    ['A&P, % of net sales', '11.6', '11.5', '8.4% in Q2FY26; ~11% core called the FY27 new normal'],
    ['EBITDA margin, standalone (%)', '19.7', '16.0', '-146 bp YoY; ~₹50 cr West Asia cost absorbed'],
    ['H1 growth ex-Maharashtra (%)', '~10.3-10.5', '', 'Maharashtra laps from Q3: +2-3 pts to growth'],
    ['Smirnoff NSV, FY27 (₹ cr)', '>1,000', '', 'On track (management)'],
    ['RCB sale (₹16,663 cr)', 'CCI approved', 'BCCI pending', 'Closure expected by the extended mid-December long-stop date'],
  ],
  src: [SRC.pr, SRC.call, SRC.up],
};

const quotes = [
  ['Management, earnings call', 'The script is playing out in line with our expectations.', 'call'],
  ['Pradeep Jain, CFO', 'We would ideally want to maintain gross margins at current levels.', 'call'],
  ['Pradeep Jain, CFO', 'McDowell\'s rum may continue to dwindle further and probably die a natural death.', 'call'],
  ['Praveen Someshwar, CEO & MD', 'Karnataka\'s tax policy is very progressive (P&A volume up ~27-30% and value ~32-34% since the reform; slabs cut from 16 to 8).', 'call'],
  ['Management, earnings call', 'A&P at ~11% of sales is the new normal for FY27, with the RTD (Smirnoff Ice) launch spend on top (summary).', 'call'],
  ['Management, earnings call', 'Double-digit P&A growth for FY27 needs ~12% in H2: Maharashtra lapping adds 2-3 points, the rest from McDowell\'s and price-cut flow-through. The CEO declined to commit to a 7-10% growth rate (summary).', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count (core, without RCB).
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'Core PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'Core EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['P&A volume growth (%)', [3, 5, 5], [1.5, 5, 5]],
    ['P&A price/mix (%)', [7.5, 5, 5], [7.4, 5, 5]],
    ['Popular volume growth (%)', [-10, -3, 0], [-20, -3, 0]],
    ['EBITDA margin (%)', [18.5, 19.1, 19.5], F.ebitda.map((e, i) => r1(e / F.sales[i] * 100))],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const RCB = 197;
const corePe = r1(pe.mult - RCB / pe.metric), coreEv = r1(ev.mult - 14339 / ev.metric);
const chgEps = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'UNITDSPR', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Gross margin beat, everything else a miss: P&A +6%, Popular -23%, A&P at 11.6% of sales. EPS cut 4-8%, SELL retained',
  verdict: `A miss on revenue (-4% vs our path, -3% vs consensus) and EBITDA (-8%), with the gross margin the only bright spot. We cut FY27-29E core EPS by ${Math.abs(chgEps(2))}-${Math.abs(chgEps(0))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} our target is ${Math.abs(Math.round(V.upside))}% below the price: SELL.`,
  takeaways: [
    `Consolidated net revenue ₹${n0(act.rev)} cr (+2.9% YoY): P&A NSV +6.3% (price/mix +7.4%, volume ~-1%) against our ~+9% and +12.7% a year ago; Popular -22.7% on ~30% lower volume (Maharashtra Made Liquor, Karnataka slabs). Net sales missed the CLSA-cited consensus of +5.6%.`,
    `Gross margin 48.0% (+88 bp) beat the street by ~170 bp, but A&P jumped to 11.6% of sales (8.4%) and West Asia costs took ~₹50 cr: EBITDA ₹${n0(act.ebitda)} cr (-3.6%), margin 19.7% (-130 bp consolidated), 8% below our ₹${n0(est.ebitda)} cr. Core PAT ₹${n0(act.pat)} cr (-9%) vs our ₹${n0(est.pat)} cr.`,
    'What changed: ~11% A&P is now the FY27 "new normal" with RTD spend on top (we had 10.5-11%), and Popular is being run down faster. Double-digit P&A growth for the year needs ~12% in H2, which management would not commit to.',
    `We cut FY27E revenue ${Math.abs(r1((F.sales[0] / old.sales[0] - 1) * 100))}% and EBITDA margin by ~${Math.round((old.ebitda[0] / old.sales[0] - F.ebitda[0] / F.sales[0]) * 100 * 100)} bp; FY28E core EPS falls ${Math.abs(chgEps(1))}%. Method and multiple unchanged (34.5x core P/E + ₹197 a share for RCB). The stock rose 5% on 29-Oct to ₹${n0(M.price.last)} on the gross-margin beat: still SELL.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation argued that the mix story is mostly done (P&A was already 90% of sales) and that growth now needs P&A volumes. Q2 supports that: price/mix still did +7.4%, but P&A volumes fell ~1% for a second quarter and the Popular run-off (-23% NSV, volume down ~30%) cost ~1.7 points of growth. H1 P&A NSV +7.8% is below the "double-digit" FY27 ambition; H2 needs ~12%.',
    'Margins are where our view changes most. The gross margin is better than we thought (48%, helped by mix, productivity and the first UK FTA duty savings on consignments from 15-Jul) and management wants to hold it, but the company is reinvesting it all and more in A&P (J&B relaunch, McDowell\'s No.1 repackaging, Smirnoff Ice). We now model EBITDA margin of 17.6% / 18.6% / 19.1% for FY27-29E (was 18.5% / 19.1% / 19.5%).',
    'H2 has real tailwinds we keep in the numbers: Maharashtra laps from Q3 (+2-3 points), Karnataka\'s reform is lifting P&A volumes ~28% there, and FTA price cuts on imported Scotch reach shelves by end-November. We cut FY27E P&A volume growth to +1.5% (was +3%) and Popular volume to -20% (was -10%); FY28-29E drivers are unchanged. RCB: CCI has approved, BCCI diligence is advanced and closure is expected by mid-December; we keep ₹197 a share net of tax (no dividend timing given).',
  ],
  valuation: {
    rows: [
      ['P/E + RCB (primary)', `${corePe}x core Sep-28E EPS ₹${r1(pe.metric)} + ₹${RCB}/sh RCB (composite ${r1(pe.mult)}x)`, Math.round(pe.value)],
      ['EV/EBITDA + RCB (cross-check)', `${coreEv}x core Sep-28E EBITDA + net cash + RCB`, Math.round(ev.value)],
      ['DCF, core (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%; add ₹${RCB} for RCB = ₹${n0(dcf.value + RCB)}`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the core multiple (34.5x core P/E on Sep-28E EPS, derived at initiation from United Spirits' own forward-P/E history and the FMCG de-rating) plus RCB at its tax-adjusted sale value (₹197 a share); a month on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 29-Oct-2026 close of ₹${n0(M.price.last)}. The stock fell 3.4% to ₹1,227 on 28-Oct (results day) and rose 5.1% on 29-Oct as the gross-margin beat drew first broker takes.`,
    scen: [['Bear', SC.bear.tp, '31.5x core + RCB: P&A volumes stall, A&P stays >11%, margin ~17-18%'], ['Base', V.tp, '34.5x core Sep-28E + ₹197 RCB'], ['Bull', SC.bull.tp, '41x core + RCB: Karnataka/FTA start a premiumisation wave, P&A volume 6-7%']],
  },
  risks: [
    'Upside: H2 P&A growth reaches the ~12% management needs (Maharashtra lapping, McDowell\'s relaunch, FTA price cuts), and A&P falls back as launches settle.',
    'Upside: more states copy Karnataka\'s value-based excise; RCB proceeds returned as a large special dividend.',
    'Downside: Popular decline spreads to lower prestige; McDowell\'s relaunch fails against Imperial Blue and Officer\'s Choice.',
    'Regulation and tax: state excise changes (Maharashtra-type), the DRI investigation (management: an adverse outcome "will be material").',
    'Costs: glass, packaging and energy linked to West Asia; ENA prices.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the 28-Oct-2026 results release, the 28-Oct-2026 earnings call, results-day and next-day news, and the 29-Oct-2026 closing price (Screener.in daily series). Broker notes dated 30-Oct-2026 or later are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`UNITDSPR Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${[0, 1, 2].map(chgEps)}`);

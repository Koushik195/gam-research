// DIVISLAB Q2FY27 results update (dated 9-Nov-2026, the first full trading session after the Saturday 7-Nov-2026
// results and call; Sunday 8-Nov was the one-hour Diwali Muhurat session). Modelled on TCS.update-Q2FY27.js.
// Writes data/raw/DIVISLAB/research/updates/Q2FY27.json. New estimates/target come from data/models/DIVISLAB.json;
// old estimates from history.json (initiation). Usage: node src/model.js DIVISLAB && node tools/authoring/DIVISLAB.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'DIVISLAB', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'DIVISLAB.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-09';
if (M.meta.asOf !== DATE) throw new Error(`DIVISLAB model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by 9-Nov-2026). The company's call transcript was filed with NSE on 13-Nov-2026 and NSE's
// archive did not answer an automated request, so call content is taken from summaries published on 7-8 Nov.
const SRC = {
  scr: { t: 'Screener.in quarterly results, consolidated (Q2FY27 filed 7-Nov-2026)', url: 'https://www.screener.in/company/DIVISLAB/consolidated/' },
  call: { t: 'Divi\'s Q2FY27 earnings call, 7-Nov-2026 14:00 IST, as summarised by CompoundingAI (7-Nov-2026)', url: 'https://compoundingai.in/market-news/divislab-q2-fy27-earnings-call' },
  quartr: { t: 'Quartr, Divi\'s Q2 FY26/27 results summary (7-Nov-2026): H1 figures, cash, receivables, inventories, guidance', url: 'https://quartr.com/events/divi-s-laboratories-limited-divislab-q2-26-27_oj4sBalb' },
  sovrenn: { t: 'Sovrenn concall summary (8-Nov-2026): volume growth, rupee benefit, capitalisation', url: 'https://www.sovrenn.com/concall-summary/divis-laboratories' },
  px: { t: 'Screener.in daily closes (6-Nov 10,320.5; 8-Nov Muhurat 11,097; 9-Nov 11,565.5)', url: 'https://www.screener.in/company/DIVISLAB/consolidated/' },
};

// GAM's implied Q2 estimate = the initiation path (assumptions._revenueWhy / _marginWhy): Q2-Q4 revenue ~+16% YoY
// (8% CC + ~8% translation), EBITDA margin ~34% for Q2-Q4; other income = FY27E Rs269 cr / 4; depreciation =
// (FY27E Rs562 cr - Q1 Rs133 cr) / 3; interest Rs25 cr / 4; tax 24.5%; EPS on 26.55 cr shares.
const est = { rev: 2715 * 1.16 };
est.ebitda = est.rev * 0.34; est.oi = 269 / 4; est.dep = (562 - 133) / 3; est.pbt = est.ebitda + est.oi - est.dep - 25 / 4;
est.pat = est.pbt * (1 - 0.245); est.eps = est.pat / sh;
const act = { rev: 3676, ebitda: 1566, oi: 94, dep: 142, pbt: 1505, pat: 1127, eps: 42.45 };
const q1 = { rev: 3080, ebitda: 1255, oi: 64, dep: 133, pbt: 1180, pat: 902, eps: 33.98 };
const yq = { rev: 2715, ebitda: 888, oi: 145, dep: 113, pbt: 912, pat: 689, eps: 25.95 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: yq.oi, q: q1.oi, f: 'n0' },
    { k: 'Depreciation (₹ cr)', a: act.dep, e: est.dep, c: null, y: yq.dep, q: q1.dep, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yq.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation (revenue +16% YoY, EBITDA margin 34%, other income ₹67 cr, depreciation ₹143 cr, tax 24.5%). No pre-results consensus was found in the sources we could read. EBITDA = revenue less operating expenses, before other income (Screener basis).',
  src: [SRC.scr, SRC.quartr],
};

const ops = {
  verticals: [['Custom synthesis (reported, YoY ~50% per call)', null, 50], ['Nutraceuticals (reported, ~₹273 cr)', r1((273 / 298 - 1) * 100), null]],
  geos: [['Standalone, H1 constant currency', null, 17], ['Consolidated revenue, H1 reported', null, r1((6756 / 5125 - 1) * 100)]],
  kpis: [
    ['Custom synthesis share of sales (%)', '62 (H1)', '55 (FY26)', 'Generics incl. nutraceuticals 38%'],
    ['Nutraceutical revenue (₹ cr)', '~273', '298', 'H1 ₹571 cr vs ₹492 cr (+16%)'],
    ['Material cost / sales (%)', '~32 (H1)', '~40 (H1FY26)', 'Mix, Kakinada backward integration'],
    ['Inventories (₹ cr)', '5,325', '', 'Finished goods and WIP +₹1,197 cr in H1'],
    ['Trade receivables (₹ cr)', '3,705', '', 'Sep-26'],
    ['Cash (₹ cr)', '2,181', '3,414 (Mar-26)', 'Working capital and capex absorbed cash'],
    ['Capitalised in quarter (₹ cr)', '772', '451', 'CWIP ₹1,638 cr; H1 ₹1,223 cr capitalised'],
    ['Forex gain, H1 (₹ cr)', '17-20', '102-103 (H1FY26)', 'Small: profit is not a currency gain'],
    ['Dedicated custom-synthesis projects', '3 in validation', '3', 'One near commercial; two over Q3-Q4FY27'],
  ],
  src: [SRC.quartr, SRC.call, SRC.sovrenn, SRC.scr],
};

// The call transcript could not be fetched (see SRC); only the fragments the summary quotes are used verbatim.
const quotes = [
  ['Nilima Prasad Divi, Whole-time Director (on keeping margins at today\'s level)', 'what we all wish for', 'call'],
  ['Management (on visibility of the custom-synthesis run-rate)', 'very difficult', 'call'],
  ['Management (on capex of ~₹2,000 cr ±20% a year for two to three years)', 'prudent and conscious', 'call'],
  ['Nilima Prasad Divi (on a bonus issue)', 'as and when the time is right', 'call'],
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
    ['Revenue growth (%)', [19.1, 16, 14], F.salesGrowth.slice(-3).map(r1)],
    ['Custom synthesis growth (%)', [26.5, 22.2, 18.4], [45.3, 22.9, 17.8]],
    ['EBITDA margin (%)', [35.5, 36, 36.5], F.ebitda.map((e, i) => r1(e / F.sales[i] * 100))],
  ],
};
const epsChg = ne.map((v, i) => Math.round((v / oe[i] - 1) * 100));

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'DIVISLAB', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-07', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Custom synthesis drives a large beat; we raise EPS 15-22% and the target to ₹' + n0(V.tp) + ', but the price has run further: SELL',
  verdict: `A clear beat: revenue +35% YoY and a 42.6% EBITDA margin put PAT 51% above our path. We raise FY27-29E EPS by ${epsChg[2]}-${epsChg[0]}% and the target by ${Math.round((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; after a 12% two-day rally to ₹${n0(M.price.last)} the target is ${Math.abs(Math.round(V.upside))}% below the price: SELL retained.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+35% YoY, +19% QoQ) vs our ₹${n0(est.rev)} cr; H1 standalone growth in constant currency was 17%, so this is volume, not only the rupee. Custom synthesis grew ~50% YoY and reached 62% of H1 sales (55% in FY26).`,
    `EBITDA margin 42.6% (Q1 40.7%; our 34%), with material costs ~32% of sales. Part of it is mix and backward integration; part is absorption: finished goods and WIP rose ₹1,197 cr in H1 and inventories reached ₹5,325 cr. Management did not raise its margin guidance.`,
    `PAT ₹${n0(act.pat)} cr (+64% YoY) vs our ₹${n0(est.pat)} cr; forex gains were small (~₹17-20 cr in H1), so the profit is operating. Cash fell to ₹2,181 cr from ₹3,414 cr at Mar-26 as working capital and capex absorbed it.`,
    `What changed: FY27E revenue growth to 28.5% (was 19.1%) and EBITDA margin to 39.5% (was 35.5%); FY28-29E margin 38%. The 59x Sep-28E P/E is unchanged; the stock now trades at ${r1(M.price.last / (0.5 * ne[1] + 0.5 * ne[2]))}x our Sep-28E EPS.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter breaks our initiation case on earnings: we had expected the Q1 margin (40.7%) to fall back to ~34% as the inventory gain unwound; instead Q2 printed 42.6% on 19% QoQ revenue growth. Custom synthesis is the engine (~50% YoY, 62% of sales), and one of the three dedicated projects is close to commercial supply, with two more expected over Q3-Q4FY27 subject to customers\' approvals.',
    'We do not extrapolate 42%. Management has not raised its margin guidance, calls today\'s level "what we all wish for", and H1 carried a ₹1,197 cr build in finished goods and work in progress, which absorbs fixed costs into inventory; if those goods ship at the same price the margin holds, if the build stops the absorption gain reverses. We model ~37% for H2 (FY27E 39.5%) and 38% for FY28-29E, above our initiation (36-36.5%) and at the top of the 37-38% pre-Covid range management said in August it "dearly wishes" for.',
    'Revenue: H2 ~₹6,810 cr (+25% YoY, about flat on H1) as translation help fades; FY27E ₹' + n0(F.sales[0]) + ' cr (+28.5%). FY28E +17% (dedicated projects for a full year), FY29E +14%. Working capital is the weak spot: inventories plus receivables are ~₹9,000 cr against H1 annualised sales of ~₹13,500 cr, which is why the DCF stays far below the market price.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%, long-run margin 36%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 59x Sep-28E EPS, set at initiation from Divi's own one-year-forward P/E median since Apr-2021 (55.9x) times the pharma sector factor (1.0545). The quarter changes earnings, not the evidence for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 9-Nov-2026 close of ₹${n0(M.price.last)}. The stock rose 12% in two sessions, from ₹10,320.5 on 6-Nov to ₹11,097 in the 8-Nov Muhurat session and ₹11,565.5 on 9-Nov (a 52-week high); at that price it trades on ${r1(M.price.last / (0.5 * ne[1] + 0.5 * ne[2]))}x Sep-28E EPS, above our bull multiple (65.5x).`,
    scen: [['Bear', SC.bear.tp, '50x: approvals slip, the inventory build unwinds, margin back to the low-30s'], ['Base', V.tp, '59x Sep-28E'], ['Bull', SC.bull.tp, '65.5x: dedicated projects and peptides scale, margin ~40%']],
  },
  risks: [
    'Upside risk to our SELL: the three dedicated projects reach commercial supply on time and custom synthesis keeps growing ~40-50%, holding the margin above 40%.',
    'Upside: the market keeps paying a scarcity premium for Indian CDMO/peptide capacity (the stock is above our bull multiple).',
    'Downside: the ₹1,197 cr H1 build in finished goods and WIP is not shipped or is written down; margins fall back towards 35%.',
    'Customers\' regulatory approvals for the dedicated projects slip (management could not give timing).',
    'Rupee appreciation (exports ~90% of sales); generic API price erosion and Chinese competition.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 9-Nov-2026: the 7-Nov-2026 results and earnings call (as reported in results-day summaries), and the 9-Nov closing price (Screener.in daily series). The call transcript filed on 13-Nov-2026 and later broker notes are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`DIVISLAB Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS chg ${epsChg}`);

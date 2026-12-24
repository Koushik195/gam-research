// ABB India Q3CY26 (Jul-Sep 2026) results update, dated 16-Nov-2026: the trading day after the 13-Nov-2026 results
// (board meeting, filed after market close on Friday 13-Nov). Writes data/raw/ABB/research/updates/Q3CY26.json, read by
// public/update.html. New estimates, target and scenarios come from data/models/ABB.json; old estimates are the
// initiation's (history.json). Usage: node src/model.js ABB && node tools/authoring/ABB.update-Q3CY26.js && node src/model.js ABB
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ABB', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ABB.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-16';
if (M.meta.asOf !== DATE) throw new Error(`ABB model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const GAIN = 1442; // Robotics sale gain after tax (Q1CY26), inside CY26E reported PAT

// Sources (all public by the 16-Nov-2026 close). ABB's own newsroom did not answer automated requests (timeouts), so the
// press-release figures are taken as reported on results day. No earnings-call quotes are used: we could not confirm
// that the call was public before the 16-Nov close.
const SRC = {
  pr: { t: 'ABB India Q3CY26 press release "Expanding demand across segments; solid execution", 13-Nov-2026, as reported by Upstox (13-Nov-2026, 19:22 IST)', url: 'https://upstox.com/news/market-news/earnings/abb-india-q3-cy-26-profit-surges-8-yo-y-to-443-crore-order-growth-led-by-electrification-business/article-203454/' },
  fpj: { t: 'Free Press Journal, 13-Nov-2026 18:04 IST (exchange filing: segment revenue and results, continuing/discontinued PAT, nine months)', url: 'https://www.freepressjournal.in/business/abb-india-q3-profit-rises-82-to-4425-crore-electrification-revenue-jumps-40' },
  rel: { t: 'ABB India press release, 13-Nov-2026 (new.abb.com, news 140418)', url: 'https://new.abb.com/news/detail/140418/expanding-demand-across-segments-solid-execution' },
  scr: { t: 'Screener.in quarterly results (standalone = consolidated) and daily price (16-Nov-2026 close)', url: 'https://www.screener.in/company/ABB/' },
};

// GAM's implied Q3CY26 estimate: the initiation's H2CY26E (CY26E less H1CY26 actuals: revenue Rs14,408 - 6,743 cr,
// EBITDA Rs1,850 - 855 cr, PAT ex-Robotics Rs(2,933 - 1,442) - 712 cr) split on last year's H2 seasonality
// (Q3CY25 revenue Rs3,130 cr of H2CY25 Rs6,553 cr = 47.8%).
const q3w = 3130 / (3130 + 3423);
const est = { rev: (init.estimates.sales[0] - 6743) * q3w, ebitda: (init.estimates.ebitda[0] - 855) * q3w, pat: (init.estimates.pat[0] - GAIN - 712) * q3w };
est.eps = est.pat / sh;
const act = { rev: 3738, ebitda: 552, pat: 439.8, orders: 4733, backlog: 12927 };
act.eps = act.pat / sh;
const q3cy25 = { rev: 3130, ebitda: 486, pat: 398, orders: 3030, backlog: 9538 }; q3cy25.eps = q3cy25.pat / sh;
const q2cy26 = { rev: 3559, ebitda: 447, pat: 370.1, backlog: 11898 }; q2cy26.eps = q2cy26.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q3CY26A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q3CY25', 'YoY', 'Q2CY26', 'QoQ'],
  rows: [
    { k: 'Orders (₹ cr)', a: act.orders, e: null, c: null, y: q3cy25.orders, q: null, f: 'n0' },
    { k: 'Order backlog (₹ cr)', a: act.backlog, e: null, c: null, y: q3cy25.backlog, q: q2cy26.backlog, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q3cy25.rev, q: q2cy26.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q3cy25.ebitda, q: q2cy26.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q3cy25), q: mg(q2cy26), f: 'pct', bp: true },
    { k: 'PAT, continuing (₹ cr)', a: act.pat, e: est.pat, c: null, y: q3cy25.pat, q: q2cy26.pat, f: 'n0' },
    { k: 'EPS, continuing (₹)', a: act.eps, e: est.eps, c: null, y: q3cy25.eps, q: q2cy26.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's H2CY26E (CY26E less H1 actuals) on last year's Q3 share of H2 (${r1(q3w * 100)}%): revenue ₹${n0(est.rev)} cr, EBITDA margin ${r1(mg(est))}%. PAT and EPS are continuing operations (reported PAT ₹442.5 cr incl. ₹2.7 cr from discontinued Robotics; Q3CY25 ₹398 cr continuing). No pre-results consensus was found.`,
  src: [SRC.pr, SRC.fpj, SRC.scr],
};

// Segment revenue growth (YoY; QoQ not disclosed in the sources used) and segment results.
const seg = [['Electrification', 1927, 1927 / 1.40, 349.1, 270.8], ['Motion', 1336, 1336 / 1.14, 173.6, 181.6], ['Process Automation', 505.2, 505.2 / 0.84, 71.5, 105.4]];
const ops = {
  verticals: seg.map(s => [`${s[0]} revenue`, null, r1((s[1] / s[2] - 1) * 100)]),
  geos: [['Orders (total)', null, r1((act.orders / q3cy25.orders - 1) * 100)], ['Order backlog', r1((act.backlog / q2cy26.backlog - 1) * 100), r1((act.backlog / q3cy25.backlog - 1) * 100)],
    ...seg.map(s => [`${s[0]} segment result`, null, r1((s[3] / s[4] - 1) * 100)])],
  kpis: [
    ...seg.map(s => [`${s[0]} revenue / result (₹ cr)`, `${n0(s[1])} / ${r1(s[3])}`, '', `Segment margin ${r1(s[3] / s[1] * 100)}% vs ${r1(s[4] / s[2] * 100)}% in Q3CY25 (GAM H2E: ${s[0] === 'Electrification' ? '15.5' : s[0] === 'Motion' ? '12.7' : '14.7'}%)`]),
    ['Revenue (₹ cr)', n0(act.rev), n0(q2cy26.rev), '+19% YoY, +5% QoQ; 9M ₹10,481 cr (+15%)'],
    ['EBITDA margin (%)', r1(mg(act)).toFixed(1), r1(mg(q2cy26)).toFixed(1), 'Q3CY25 15.5%; operational EBITA margin 12.9% (13.4%)'],
    ['Raw materials and project items (% of revenue)', r1(2089 / act.rev * 100).toFixed(1), '', `₹2,089 cr vs ₹1,620 cr (${r1(1620 / 3130 * 100)}%) a year ago`],
    ['Order backlog (₹ cr)', n0(act.backlog), n0(q2cy26.backlog), '+36% YoY; ~0.9x CY26E revenue'],
    ['Other income (₹ cr)', '81', '85', 'Treasury after the ₹90 interim dividend (Aug-2026)'],
    ['PAT from discontinued Robotics (₹ cr)', '2.7', '(7.8)', '9M ₹1,437 cr incl. the sale gain'],
  ],
  src: [SRC.pr, SRC.fpj, SRC.scr],
};

const quotes = [
  ['Sanjeev Sharma, Country Managing Director', 'We delivered a strong third quarter, with record Q3 orders, revenue growth and a healthy backlog.', 'pr'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count (reported, incl.
// the Robotics gain in CY26E); the PAT ex-gain row is added below EPS.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const adj = (p, i) => (i === 0 ? p - GAIN : p);
const segOld = { el: [[22, 20, 16], [15.25, 17, 17.5]], mo: [[13, 17, 15], [12.7, 15, 15.5]], pa: [[3, 12, 12], [14.7, 16, 16.5]] };
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const segNew = k => A.segments.find(s => s.key === k);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT, reported (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS, reported (₹)', old: oe, neu: ne, f: 'n1' },
    { k: 'PAT ex Robotics gain (₹ cr)', old: old.pat.map(adj), neu: F.pat.map(adj), f: 'n0' },
  ],
  drivers: [
    ['Electrification growth (%)', segOld.el[0], segNew('el').growth],
    ['Electrification margin (%)', segOld.el[1], segNew('el').marginPct],
    ['Motion growth (%)', segOld.mo[0], segNew('mo').growth],
    ['Motion margin (%)', segOld.mo[1], segNew('mo').marginPct],
    ['Process Automation growth (%)', segOld.pa[0], segNew('pa').growth],
    ['Process Automation margin (%)', segOld.pa[1], segNew('pa').marginPct],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = r1(V.upside);
const out = {
  symbol: 'ABB', quarter: 'Q3CY26', date: DATE, resultDate: '2026-11-13', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Electrification margin rebounds and orders hit a record; Motion and Automation slip. Estimates up 1-3%, SELL retained',
  verdict: `A beat on EBITDA (14.8% margin vs our 13.0%), driven entirely by Electrification. We raise CY26E PAT ex-gain by ${r1((F.pat[0] - GAIN) / (old.pat[0] - GAIN) * 100 - 100)}% and CY27-28E by ~1%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} (${Math.round(F.pat[2] ? M.price.last / (F.pat[2] / sh) : 0)}x CY28E EPS) the stock is ${Math.abs(Math.round(V.upside))}% above our target: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+19% YoY, +5% QoQ), 2% above our path. EBITDA ₹${n0(act.ebitda)} cr (+14% YoY), margin 14.8%: 70 bp lower YoY but +220 bp QoQ and 180 bp above our 13.0%. PAT from continuing operations ₹${r1(act.pat)} cr (+10.5% YoY), ${Math.round((act.pat / est.pat - 1) * 100)}% above our estimate.`,
    'Electrification carried the quarter: revenue +40% YoY to ₹1,927 cr and segment margin 18.1%, well above our 15.5% for H2, as list-price increases reach the flow business. Motion (+14%, margin 13.0% from 15.5%) and Process Automation (revenue -16%, margin 14.2% from 17.5%) were weaker.',
    'Record Q3 orders ₹4,733 cr (+56% YoY) and backlog ₹12,927 cr (+36% YoY, +9% QoQ): revenue visibility for CY27E is better than at initiation. Material cost was 55.9% of revenue (51.8% a year ago): input costs still hurt, but pricing is catching up.',
    `What changed: we lift Electrification CY26E growth to 29% and its margins by 50-125 bp, trim Motion and Process Automation, and keep the 56x Sep-28E P/E. Net, EPS rises 1-3% and the target ${r1((V.tp / prev.tp - 1) * 100)}%; the share price (+2% since initiation) already discounts more.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was that margins had fallen to ~13% on metal costs and imported content and would recover only gradually as price increases flowed through the backlog. Q3 shows that recovery arriving faster than we assumed in Electrification (18.1% segment margin vs 14.8% in Q2) but not yet in Motion or Process Automation, where profits fell YoY. Group EBITDA margin (14.8%) is still below Q3CY25 (15.5%) and well below the CY24 peak (19.0%).',
    `Revenue: 9M revenue is ₹10,481 cr (+15%). For Q4 we assume +18% YoY (Electrification +30% on the +73% EL backlog, Motion +14%, Process Automation -5%), giving CY26E revenue ₹${n0(F.sales[0])} cr (+${r1(F.salesGrowth[0])}%; was ₹${n0(old.sales[0])} cr). Process Automation is the miss: we now model -8% in CY26E (was +3%) and +10% in CY27E (was +12%).`,
    `Margins: CY26E EBITDA margin ${r1(F.ebitda[0] / F.sales[0] * 100)}% (was ${r1(old.ebitda[0] / old.sales[0] * 100)}%); CY27E ${r1(F.ebitda[1] / F.sales[1] * 100)}% and CY28E ${r1(F.ebitda[2] / F.sales[2] * 100)}%. Higher Electrification margins (17.5% / 18.0%) are partly offset by lower Motion (14.5% / 15.0%) and Process Automation (15.5% / 16.0%). We assume no forex gains in the reconciling item.`,
    `Why still SELL: earnings rose ~1-3%, but at ${Math.round(M.price.last / (F.pat[2] / sh))}x CY28E EPS the stock already prices a full return to CY24-type margins across all three segments, which Q3 does not show outside Electrification.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (56x P/E on Sep-28E EPS, derived at initiation from ABB India's own forward-P/E history since Apr-2021 and the capital-goods peers' five-year move) and roll nothing forward: seven weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 16-Nov-2026 close of ₹${n0(M.price.last)}. The stock fell 2.3% on 16-Nov from ₹7,054.50 on 13-Nov.`,
    scen: [['Bear', SC.bear.tp, '44.5x: margins stay near H1CY26 (EL ~15%, MO ~13%); ordering slows'], ['Base', V.tp, '56x Sep-28E'], ['Bull', SC.bull.tp, '75.5x: EL and MO margins rebuild toward CY25 levels; orders grow 20%+']],
  },
  risks: [
    'Upside risk to our SELL: Electrification margins hold at 18% and Motion and Process Automation follow, taking group EBITDA margin back to 17-19%.',
    'Orders: data-centre, rail and electrification demand keeps orders growing 40-50%, lifting revenue growth above our 17% for CY27E.',
    'Downside: metal prices and a weaker rupee squeeze fixed-price backlog (rail propulsion, systems) again; competition caps price increases.',
    'Process Automation: a second weak quarter would point to share loss or project slippage beyond timing.',
    'Group decisions: ABB Ltd (parent, 75%) booking more India orders offshore; royalty and related-party terms.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Nov-2026: the 13-Nov-2026 results (exchange filing and press release), results-day news, and the 16-Nov closing price (Screener.in daily series). No earnings-call quotes and no post-results broker notes are used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q3CY26.json'), JSON.stringify(out, null, 1));
console.log(`ABB Q3CY26 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}`);

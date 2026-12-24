// ADANIPORTS (APSEZ) Q2FY27 results update (dated 29-Oct-2026, the trading day after the 28-Oct-2026 results).
// Writes data/raw/ADANIPORTS/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/ADANIPORTS.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js ADANIPORTS && node tools/authoring/ADANIPORTS.update-Q2FY27.js && node src/model.js ADANIPORTS
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ADANIPORTS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ADANIPORTS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`ADANIPORTS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 29-Oct-2026). Results released 28-Oct-2026 (~14:00 IST); call held 28-Oct-2026.
const SRC = {
  pr: { t: 'APSEZ Q2FY27 results press release and presentation, 28-Oct-2026, as reported by Goodreturns (28-Oct-2026, 14:01 IST)', url: 'https://www.goodreturns.in/in-the-news/apsez-q2-fy27-strong-quarter-revenue-guidance-012-1543557.html' },
  rw: { t: 'Republic World, 28-Oct-2026 19:22 IST (segment table, guidance, CEO quote)', url: 'https://www.republicworld.com/initiatives/adani-ports-q2-results-net-profit-rises-18-to-3682-crore-revenue-jumps-24-fy27-guidance-raised-2026-10-28-139871' },
  call: { t: 'APSEZ Q2FY27 earnings call, 28-Oct-2026, as summarised by Sovrenn (28-Oct-2026; paraphrased remarks)', url: 'https://www.sovrenn.com/knowledge/adani-ports-and-special-economic-zone-q2-fy27-concall-1-billion-metric-ton-capacity-outlook' },
  bt: { t: 'Business Today, 29-Oct-2026 11:16 IST (Macquarie volume split; Macquarie, Jefferies, JP Morgan, Kotak, Nuvama targets)', url: 'https://www.businesstoday.in/markets/stocks/story/adani-ports-shares-surge-post-q2-earnings-key-factors-behind-the-rise-targets-564451-2026-10-29' },
  scr: { t: 'Screener.in quarterly results and daily closes (consolidated)', url: 'https://www.screener.in/company/ADANIPORTS/consolidated/' },
};

// GAM's implied Q2 estimate = the initiation path (assumptions as of 30-Sep-2026): for each segment, FY27E revenue
// (FY26 base x growth) less Q1FY27 actual, spread evenly over Q2-Q4, at the FY27E EBITDA margin; port development/SEZ
// is Q4-heavy (FY26: Rs891 cr of Rs1,283 cr in Q4), so its Q2 estimate is Q2FY26 (Rs43 cr) at 40%.
// PAT: + other income (FY27E Rs2,300 cr less Q1 Rs853 cr)/3, - finance cost (Rs4,600 cr less Q1 Rs1,087 cr)/3,
// - depreciation at the Q1 run-rate (Rs1,711 cr), 16% tax. EPS on the reported Q2 share base.
const seg = [ // [FY26 base, FY27E growth %, Q1FY27 revenue, FY27E margin %]
  ['dom', 25755, 11, 6964, 72.5], ['intl', 4539, 54, 1747, 40], ['log', 4478, 5, 1173, 18.5], ['mar', 2681, 30, 901, 46],
];
const est = { rev: 43, ebitda: 43 * 0.4 };
for (const [, b, g, q1r, m] of seg) { const q = (b * (1 + g / 100) - q1r) / 3; est.rev += q; est.ebitda += q * m / 100; }
est.pbt = est.ebitda + (2300 - 853) / 3 - (4600 - 1087) / 3 - 1711; est.pat = est.pbt * 0.84;
const act = { rev: 11340, ebitda: 6807, oi: 378, int: 1006, dep: 1713, pbt: 4466, pat: 3682, eps: 15.72 };
est.eps = est.pat * act.eps / act.pat;
const q1 = { rev: 10821, ebitda: 6540, pbt: 4307, pat: 3650, eps: 15.71 };
const q2fy26 = { rev: 9167, ebitda: 5550, pbt: 3690, pat: 3120, eps: 14.39 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Domestic ports EBITDA margin (%)', a: 72.5, e: 72.5, c: null, y: 4688 / 6351 * 100, q: 74.0, f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: each segment\'s FY27E revenue less Q1 actual, spread evenly over Q2-Q4, at the FY27E segment margin (SEZ, which is Q4-heavy, at its Q2FY26 level); PAT adds a third of the remaining FY27E other income, less a third of the remaining finance cost, Q1 depreciation and 16% tax. EBITDA is the company\'s (sum of segments); Q1FY27 company EBITDA ₹6,540 cr (Screener ₹6,253 cr, after a ₹288 cr JV contra line). No numeric consensus found: Macquarie said EBITDA beat the Bloomberg consensus.',
  src: [SRC.pr, SRC.rw, SRC.scr, SRC.bt],
};

// Q1FY27 segment EBITDA from the Q1 margins stated in the initiation (74.0 / 41.8 / 18.7 / 44.8%), so QoQ EBITDA is approximate.
const ops = {
  verticals: [['Revenue: Domestic ports', 3.1, 13.0], ['Revenue: International ports', 5.3, 70.8], ['Revenue: Logistics', 8.5, 20.7], ['Revenue: Marine', 11.8, 57.1], ['Revenue: SEZ and others', 22.2, 2.3], ['Revenue: Consolidated', 4.8, 23.7]],
  geos: [['EBITDA: Domestic ports', 0.9, 10.9], ['EBITDA: International ports', 20.3, 236.4], ['EBITDA: Logistics', 8.2, 7.7], ['EBITDA: Marine', 10.6, 32.2], ['EBITDA: Consolidated', 4.1, 22.6]],
  kpis: [
    ['Total cargo (MMT)', '142', 'n.a.', '+15% YoY (Macquarie); international volumes 2.4x'],
    ['Domestic cargo (MMT)', '118', '115.3', '+3.5% YoY: Mundra +8%, non-Mundra flat'],
    ['International cargo (MMT)', '24', 'n.a.', 'Q2FY26: 10 MMT (NQXT from Dec-2025); Tanzania record 265,518 TEU'],
    ['All-India share: cargo / container (%)', '27.3 / 44.4', 'n.a.', 'Domestic capacity 671 MMT'],
    ['International EBITDA margin (%)', '47.7', '41.8', 'Record; Q2FY26 ~24%'],
    ['Logistics rail volume (TEU)', '167,453', '145,310', '+15% QoQ; trucking revenue +28% YoY'],
    ['Marine fleet (vessels)', '138', '135', 'Q2FY26: 127'],
    ['Gross debt / cash (₹ cr)', '57,717 / 12,502', '56,776 / n.a.', 'Net debt/EBITDA 1.8x (policy: up to 2.5x)'],
    ['H1FY27 capex / FCF (₹ cr)', '10,521 / 2,806', '', 'H1 operating cash flow ₹13,327 cr'],
    ['FY27 guidance: revenue / EBITDA (₹ cr)', '44,000-46,000 / 26,000-27,000', '43,000-45,000 / 25,000-26,000', 'Raised; capex ₹15,000-17,000 cr (was ₹12,000-14,000 cr)'],
  ],
  src: [SRC.pr, SRC.rw, SRC.bt, SRC.call],
};

const quotes = [
  ['Ashwani Gupta, Whole-time Director & CEO', 'Against this backdrop, Q2FY27 was another stellar quarter.', 'rw'],
  ['Ashwani Gupta, Whole-time Director & CEO', 'Domestic Ports continue to anchor our earnings.', 'pr'],
  ['Management, earnings call (as reported)', 'International business EBITDA margins will normalize after two more quarters.', 'call'],
  ['Ashwani Gupta, earnings call (as reported)', 'Logistics growth is sustainable and will improve day-on-day.', 'call'],
  ['Ashwani Gupta, earnings call (as reported)', 'We have not estimated any additional capex for the increase in the near term.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build.
const old = init.estimates;
const IA = { dom: [[11, 12, 12], [72.5, 73, 73.5]], intl: [[54, 12, 10], [40, 42, 43]], log: [[5, 18, 18], [18.5, 19, 19.5]], mar: [[30, 18, 15], [46, 47, 47]] };
const S = k => A.segments.find(s => s.key === k);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: old.eps, neu: F.eps, f: 'n1' },
  ],
  drivers: [
    ['Domestic ports revenue growth (%)', IA.dom[0], S('dom').growth],
    ['Domestic ports EBITDA margin (%)', IA.dom[1], S('dom').marginPct],
    ['International revenue growth (%)', IA.intl[0], S('intl').growth],
    ['International EBITDA margin (%)', IA.intl[1], S('intl').marginPct],
    ['Logistics revenue growth (%)', IA.log[0], S('log').growth],
    ['Marine revenue growth (%)', IA.mar[0], S('mar').growth],
    ['Marine EBITDA margin (%)', IA.mar[1], S('mar').marginPct],
  ],
};

const sp = V.sotp.parts, evPart = sp.filter(p => p.mult), ebitda28 = evPart.reduce((s, p) => s + p.metric, 0);
const nd = sp.find(p => /net debt/i.test(p.name)), mi = sp.find(p => /minorit/i.test(p.name));
const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf'), ev = V.blend.methods.find(m => m.key === 'sotp');
const tpChg = (V.tp / prev.tp - 1) * 100;
const out = {
  symbol: 'ADANIPORTS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'International and marine carry a clean beat; guidance raised. Estimates up 3-5%, but the 6% rally leaves no upside: HOLD',
  verdict: `A beat: EBITDA ₹${n0(act.ebitda)} cr was ${r1((act.ebitda / est.ebitda - 1) * 100)}% above our path and PAT ${r1((act.pat / est.pat - 1) * 100)}% above. We raise FY27-29E EPS by 2.6-4.8% and the target ${r1(tpChg)}% to ₹${n0(V.tp)}; after a ${r1((M.price.last / 1761.3 - 1) * 100)}% jump on 29-Oct the stock at ₹${n0(M.price.last)} is ${Math.abs(Math.round(V.upside))}% above it: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+24% YoY, +5% QoQ), EBITDA ₹${n0(act.ebitda)} cr (+23%), PAT ₹${n0(act.pat)} cr (+18%): ${r1((act.rev / est.rev - 1) * 100)}% / ${r1((act.ebitda / est.ebitda - 1) * 100)}% / ${r1((act.pat / est.pat - 1) * 100)}% above our implied quarter. The beat came from outside India's ports: international EBITDA ₹878 cr (3.4x YoY, record 47.7% margin), marine revenue +57%, logistics +21%.`,
    'Domestic ports did what we expected and no more: revenue +13% on cargo +3.5% (Mundra +8%, the rest flat), EBITDA margin 72.5% (our 72.5%; Q1 74.0%). Realisation and services, not tonnage, drive the growth.',
    'FY27 guidance raised: revenue ₹44,000-46,000 cr, EBITDA ₹26,000-27,000 cr (each +₹1,000 cr), capex ₹15,000-17,000 cr (+₹3,000 cr); net debt/EBITDA 1.8x; S&P upgraded to BBB.',
    `What changed: higher international, marine and logistics revenue; FY27E EBITDA ₹${n0(F.ebitda[0])} cr (was ₹${n0(old.ebitda[0])} cr), just above the top of guidance. The 14x Sep-28E EV/EBITDA is unchanged; the target rises to ₹${n0(V.tp)}, below every post-results broker target (₹2,075-2,180).`,
  ],
  results, ops, quotes,
  view: [
    'The quarter strengthens the diversification half of the initiation thesis and leaves the domestic half where it was. International ports (NQXT, Colombo West, Dar es Salaam) now earn ~13% of EBITDA at a ~48% margin, marine and logistics both grew faster than we modelled, and rail container volume recovered 15% QoQ after the Q1 slump. Domestic cargo, the 76% of EBITDA that the multiple rests on, grew only 3.5%: Mundra +8%, non-Mundra flat (Krishnapatnam still weak).',
    `Estimates: FY27E revenue growth domestic 12% (was 11%), international 61% (54%), logistics 12% (5%), marine 45% (30%). Margins: domestic 73.0% (72.5%), international 43% (40%; management expects normalisation after two quarters, so we do not extrapolate 48%), marine 44.5% (46%). Other income cut to ₹2,000 cr (no JV dividend in Q2) and finance cost to ₹4,300 cr; capex raised to ₹16,000 cr in line with guidance. Net: EPS +${r1((F.eps[0] / old.eps[0] - 1) * 100)}% / +${r1((F.eps[1] / old.eps[1] - 1) * 100)}% / +${r1((F.eps[2] / old.eps[2] - 1) * 100)}% for FY27-29E.`,
    'Why still HOLD: the stock gained 6.3% on 29-Oct (₹1,761 to ₹1,872) and now trades at ~14.5x Sep-28E EV/EBITDA, above our 14x and its own 14.3x five-year forward median. The street (16-17x) pays for the Ambition-2031 build-out (₹91,500 cr revenue, ₹52,000 cr EBITDA by FY31); we capitalise what the forecasts show. Higher capex lifts debt and depreciation before it lifts EBITDA.',
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `14x Sep-28E EBITDA ₹${n0(ebitda28)} cr, less net debt ₹${n0(-nd.value)} cr and minorities ₹${n0(-mi.value)} cr`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.wacc)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `Method and multiple unchanged (14x Sep-28E consolidated EV/EBITDA: own forward median 14.3x adjusted for the infrastructure set's de-rating); only the earnings move. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% vs the 29-Oct-2026 close of ₹${n0(M.price.last)}. Post-results brokers: Macquarie ₹2,100, Kotak ₹2,075, JP Morgan ₹2,076, Nuvama ₹2,170 (16x Dec-28E), Jefferies ₹2,180; our target is below all of them because we do not pay 16-17x.`,
    scen: [['Bear', SC.bear.tp, '12.5x: domestic cargo 2-4%, Haifa and marine weak'], ['Base', V.tp, '14x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '14.5x: domestic double-digit cargo, faster Colombo/Tanzania ramp-up']],
  },
  risks: [
    'Domestic volume: non-Mundra ports flat; Krishnapatnam customer loss and Gulf trade disruption persist; competition from JSW Infrastructure and Vizhinjam-type rivals.',
    'International margin normalises faster or lower than our 43% (management: after two quarters); Haifa exposed to the West Asia conflict.',
    'Capex step-up (₹15,000-17,000 cr in FY27, ~₹19,000 cr a year to FY31) and acquisitions raise debt and dilute returns.',
    'Upside risk: the street pays 16-17x for Ambition 2031; a re-rating toward that would take the stock above our bull case.',
    'Group governance and regulatory overhang (Adani group litigation and disclosures).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the 28-Oct-2026 results, press release and earnings call (as reported on results day), results-day and next-morning news, and the 29-Oct closing price (Screener.in daily series). The page\'s "Bloomberg" cell and "Method" cell are template text from the pilot: APSEZ is valued on EV/EBITDA, and the segment tables show reported (not constant-currency) growth.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ADANIPORTS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; Sep-28E EBITDA ${Math.round(ebitda28)}`);

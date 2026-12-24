// ITCHOTELS Q2FY27 results update (dated 27-Oct-2026, the trading day after the 26-Oct-2026 results).
// Writes data/raw/ITCHOTELS/research/updates/Q2FY27.json, read by public/update.html. Numbers from the model (new
// estimates, target, scenarios) are read from data/models/ITCHOTELS.json; old estimates are the initiation's
// (history.json). Usage: node src/model.js ITCHOTELS && node tools/authoring/ITCHOTELS.update-Q2FY27.js && node src/model.js ITCHOTELS
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ITCHOTELS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ITCHOTELS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-27';
if (M.meta.asOf !== DATE) throw new Error(`ITCHOTELS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 27-Oct-2026 close). ITC Hotels issued a media statement and presentation with the results;
// no earnings-call transcript was found, so management lines are from the company's own media statement.
const SRC = {
  ms: { t: 'ITC Hotels media statement and Q2FY27 presentation, 26-Oct-2026 (BSE filing)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=7f78fe83-5cac-4006-b30f-ebf5aba09e66.pdf' },
  res: { t: 'ITC Hotels unaudited results for the quarter ended 30-Sep-2026, 26-Oct-2026 (BSE filing)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=95656eb9-f95f-4d05-a694-e05a3098d38e.pdf' },
  bt: { t: 'Business Today, 27-Oct-2026 12:28 IST (results-day reaction; Ambit, ICICI Securities, Elara, JM Financial, Jefferies targets)', url: 'https://www.businesstoday.in/markets/stocks/story/itc-hotels-shares-up-6-on-q2-beat-targets-suggest-up-to-44-further-upside-563881-2026-10-27' },
  scr: { t: 'Screener.in quarterly results and daily prices (consolidated)', url: 'https://www.screener.in/company/ITCHOTELS/consolidated/' },
};

// GAM's Q2 estimate = the initiation's FY27E path applied to Q2FY26: hotel revenue (ex-real estate) +9.9% YoY on
// Rs839 cr; hotel margin Q2FY26 29.3% + 70 bp (FY26 34.6% -> FY27E 35.3%); real estate Rs30 cr at 30% (FY27E Rs160 cr
// less Q1's Rs38 cr, weighted to H2); other income a quarter of FY27E ex-associates (Rs216 cr), associates Rs3.5 cr,
// D&A Rs105 cr (Q1 Rs104 cr), finance cost Rs2 cr; 26.8% tax plus minorities.
const est = { hotelRev: 839 * 1.0988, reRev: 30 };
est.hotelEbitda = est.hotelRev * (246 / 839 + 0.007); est.reEbitda = est.reRev * 0.30;
est.rev = est.hotelRev + est.reRev; est.ebitda = est.hotelEbitda + est.reEbitda;
est.pat = (est.ebitda + 216 / 4 + 3.5 - 105 - 2) * (1 - 0.268); est.eps = est.pat / sh;
const act = { rev: 1054, hotelRev: 983, reRev: 71, ebitda: 337, hotelEbitda: 314, reEbitda: 23, pat: 201 };
const q1 = { rev: 936, hotelRev: 898, reRev: 38, ebitda: 292, hotelEbitda: 281, reEbitda: 11, pat: 180 };
const yago = { rev: 839, hotelRev: 839, reRev: 0, ebitda: 246, hotelEbitda: 246, reEbitda: 0, pat: 133 };
for (const o of [act, q1, yago]) o.eps = o.pat / sh;
const pctOf = (a, b) => a / b * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: yago.rev, q: q1.rev, f: 'n0' },
    { k: 'Hotels ex-real estate (₹ cr)', a: act.hotelRev, e: est.hotelRev, c: null, y: yago.hotelRev, q: q1.hotelRev, f: 'n0' },
    { k: 'Real estate, Sapphire (₹ cr)', a: act.reRev, e: est.reRev, c: null, y: null, q: q1.reRev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yago.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: pctOf(act.ebitda, act.rev), e: pctOf(est.ebitda, est.rev), c: null, y: pctOf(yago.ebitda, yago.rev), q: pctOf(q1.ebitda, q1.rev), f: 'pct', bp: true },
    { k: 'Hotel EBITDA margin (%)', a: pctOf(act.hotelEbitda, act.hotelRev), e: pctOf(est.hotelEbitda, est.hotelRev), c: null, y: pctOf(yago.hotelEbitda, yago.hotelRev), q: pctOf(q1.hotelEbitda, q1.hotelRev), f: 'pct', bp: true },
    { k: 'PAT, attributable (₹ cr)', a: act.pat, e: est.pat, c: null, y: yago.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yago.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the initiation\'s FY27E path applied to Q2FY26: hotels +9.9% YoY with margin +70 bp; Sapphire ₹30 cr at 30%; other income, associates, D&A and finance cost at a quarter of FY27E; 26.8% tax plus minorities. No pre-results consensus was found. Q2FY26 had no apartment handovers (they began in Q3FY26). PAT is after ₹2 cr of minorities (reported PAT ₹203 cr).',
  src: [SRC.ms, SRC.res, SRC.scr],
};

const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [
    ['Room revenue ₹501 cr', null, 22],
    ['F&B revenue ₹380 cr', null, 12],
    ['Management fees ₹43 cr', null, 25],
    ['Other operating revenue ₹58 cr', null, 10],
    ['Hotels ex-real estate ₹983 cr', g(983, 898), g(983, 839)],
    ['Real estate (Sapphire) ₹71 cr', g(71, 38), null],
  ],
  geos: [
    ['Consolidated EBITDA ₹337 cr', g(337, 292), g(337, 246)],
    ['Hotel EBITDA ₹314 cr', g(314, 281), g(314, 246)],
    ['Real-estate EBITDA ₹23 cr', g(23, 11), null],
    ['Standalone revenue ₹885 cr', null, g(885, 761)],
    ['Standalone EBITDA ₹301 cr', null, g(301, 234)],
  ],
  kpis: [
    ['Occupancy, owned same-store (%)', '76', '71 (Q2FY26)', '+481 bp YoY; BRICS summit in Delhi, MICE and transient demand'],
    ['ARR (₹/night)', '12,800', '11,300 (Q2FY26)', '+14% YoY (rounded to ₹100)'],
    ['RevPAR (₹/night)', '9,700', '8,000 (Q2FY26)', '+21% YoY; 44% premium to industry (CoStar, India)'],
    ['Hotel EBITDA margin (%)', '31.9', '29.3 (Q2FY26)', '+263 bp; people cost and F&B cost ratios lower'],
    ['Sapphire apartments handed over', '4 (20k sq ft)', '20 cumulative', 'Realisation >₹31,600/sq ft; EBITDA ₹23 cr'],
    ['Operational hotels / keys', '156 / 14,326', '', '41% owned / 59% managed keys; target 22,000+ keys by 2031'],
    ['Managed pipeline', '84 hotels / ~8,200 keys', '', '20 signings in H1FY27 (15 in H1FY26)'],
    ['Domestic operating ROCE (TTM, %)', '19.5', '17.3 (Sep-25)', 'Standalone operating ROCE 20%, +310 bp'],
    ['Acquisitions / land', 'Ahmedabad 130 keys', '', 'Owned from 1-Sep-2026; Kumarakom (72 keys) opens by Dec-26; 2.8-acre Lucknow plot'],
  ],
  src: [SRC.ms],
};

const quotes = [
  ['ITC Hotels, media statement', 'Room Revenue grew 22% YoY, driven by growth in both rates and volumes. Performance was supported by healthy transient demand across key markets and buoyancy in MICE (Meetings, Incentives, Conferences and Exhibitions) business, aided by the BRICS Summit in New Delhi.', 'ms'],
  ['ITC Hotels, media statement', 'EBITDA margin (ex-Branded Residences) expanded by 263 bps to 32%, with EBITDA growing by 28% to 314 cr. Margin expansion reflects strong operating leverage and sustained cost efficiencies.', 'ms'],
  ['ITC Hotels, media statement', 'Domestic air passengers traffic declined by 6% in Aug-Sept\'26 due to rising fuel costs and reduction in capacity by Airlines.', 'ms'],
  ['ITC Hotels, media statement', 'In addition to the traditionally stronger second-half demand cycle, near-term outlook for the hospitality industry remains encouraging driven by sustained demand from business and leisure travel and limited incremental supply in key markets.', 'ms'],
  ['ITC Hotels, Q2FY27 presentation', 'ITC Kumarakom to be launched by December 2026 ... Welcomhotel Ahmedabad to be refurbished in next 6 months.', 'ms'],
  ['ITC Hotels, Q2FY27 presentation', 'Retail & Office space rentals to commence from Q4 FY27 (ITC Ratnadipa, Colombo; EBITDA positive in Q2 and H1 FY27).', 'ms'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const chg = ne.map((v, i) => (v / oe[i] - 1) * 100);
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
    ['Hotel revenue growth (%)', [9.9, 11.0, 9.5], [12.8, 11.0, 9.5]],
    ['Hotel EBITDA margin (%)', [35.3, 36.0, 36.5], [35.9, 36.4, 36.8]],
    ['Real-estate revenue (₹ cr)', [160, 180, 180], [200, 180, 180]],
    ['Tax + minorities (% of PBT)', [26.8, 26.8, 26.8], [27.5, 27.5, 27.5]],
  ],
};

const sotp = V.blend.methods.find(m => m.key === 'sotp'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const hp = V.sotp.parts[0];
const out = {
  symbol: 'ITCHOTELS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-26', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'RevPAR +21% and a 263 bp margin jump: a clean beat. EPS up 3-5%, target ₹210, BUY retained',
  verdict: `A clear beat: revenue ${Math.round((act.rev / est.rev - 1) * 100)}% and PAT ${Math.round((act.pat / est.pat - 1) * 100)}% above our path. We raise FY27-29E EPS by ${r1(Math.min(...chg))}-${r1(Math.max(...chg))}% and the target to ₹${n0(V.tp)} (from ₹${n0(prev.tp)}); at ₹${r1(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+26% YoY), ${Math.round((act.rev / est.rev - 1) * 100)}% above our ₹${n0(est.rev)} cr. Hotels ex-real estate +17% to ₹983 cr: rooms +22% on RevPAR +21% (occupancy 76%, +481 bp; ARR +14%), helped by the BRICS summit in Delhi; F&B +12%, management fees +25%. Sapphire handed over 4 apartments (₹71 cr).`,
    `EBITDA ₹${n0(act.ebitda)} cr (+37%), margin 32.0% (+274 bp; our ${r1(pctOf(est.ebitda, est.rev))}%). Hotel margin 31.9% (+263 bp) on operating leverage, against our +70 bp. PAT ₹${n0(act.pat)} cr (+51%) vs our ₹${n0(est.pat)} cr; other income (₹52 cr) was a little light and D&A rose to ₹110 cr with Ahmedabad.`,
    'Growth engine intact: 20 signings in H1 (15 a year ago), managed pipeline 84 hotels / ~8,200 keys, Welcomhotel Ahmedabad owned from 1-Sep, Kumarakom opens by December, a 2.8-acre Lucknow plot added. Domestic operating ROCE 19.5% (+217 bp).',
    `What changed: FY27E hotel revenue growth to 12.8% (was 9.9%), hotel margin +60 bp to 35.9% (+40 / +30 bp in FY28-29E), Sapphire ₹200 cr (was ₹160 cr); tax a little higher. EPS +${r1(chg[0])}% / +${r1(chg[1])}% / +${r1(chg[2])}%. The 20.5x Sep-28E hotel EV/EBITDA is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter answers the main doubt at initiation: whether the 2026 travel shock (West Asia, fuel, airline capacity) would cap RevPAR growth in the high single digits. It did not: Q2 RevPAR rose 21% with both occupancy and rate up, ITC\'s premium to the industry stayed at 44%, and margins rose 263 bp in a seasonally weak quarter. Part of it is one-off (the BRICS summit filled Delhi and the F&B contract was ITC\'s), so we do not extrapolate Q2: H1 hotel revenue was +13.7% and we assume about 12% growth in H2.',
    'We raise margin less than the quarter suggests. H2 carries Kumarakom\'s launch, the Ahmedabad refurbishment and higher energy costs; domestic air traffic fell 6% in Aug-Sep. FY27E hotel margin 35.9% (was 35.3%) implies ~39% in H2, ~100 bp above H2FY26. FY28-29E rise by only 30-40 bp: the base is higher, not the slope.',
    `The rest is small. Sapphire handovers are running ahead (₹109 cr in H1), so FY27E real-estate revenue rises to ₹200 cr, but that cash only moves from inventory (valued in the SOTP) to EBITDA. Tax plus minorities ran at ~27.8% in H1, so we use 27.5% (was 26.8%), which takes ~1 point off the EPS upgrade. Net: EPS +${r1(chg[0])}% for FY27E and +${r1(chg[1])}% / +${r1(chg[2])}% for FY28-29E.`,
  ],
  valuation: {
    rows: [
      ['SOTP (primary)', `${hp.mult || 20.5}x Sep-28E hotel EBITDA + Sapphire inventory at book less 20% + Sep-28E net cash`, Math.round(sotp.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `Method and multiples unchanged (20.5x Sep-28E hotel EV/EBITDA, derived at initiation from ITC Hotels' own post-listing range after the sector move; Sapphire inventory ₹992 cr; net cash). Four weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 27-Oct-2026 close of ₹${r1(M.price.last)}; the stock rose 5.2% on 26-Oct (results in market hours) and 1.2% on 27-Oct. Post-results street targets are ₹220-240 (Jefferies ₹220, Elara ₹230, ICICI Securities and JM Financial ₹235, Ambit ₹240): ours is below all of them, as at initiation, because we do not capitalise Q2's one-off demand.`,
    scen: [['Bear', SC.bear.tp, '14.5x: travel shock lingers, RevPAR +4-5%, margins squeezed, Sapphire sales stall'], ['Base', V.tp, '20.5x Sep-28E hotel EBITDA'], ['Bull', SC.bull.tp, '23x: RevPAR ~9-10% a year, fees 2.5x FY25 a year early, fast ramp of acquisitions']],
  },
  risks: [
    'Travel demand: fuel prices, airline capacity cuts (domestic traffic -6% in Aug-Sep) and West Asia tensions hit MICE and inbound travel.',
    'Q2 flattered by the BRICS summit; Delhi rates may normalise in Q3-Q4 against a high base.',
    'Execution: Kumarakom launch and Ahmedabad refurbishment, new builds (Puri, Bhubaneswar, Vizag, New Delhi) and further acquisitions dilute returns if they ramp slowly.',
    'Sri Lanka: Sapphire sales depend on property taxes and the Colombo luxury market; ITC Ratnadipa is only just EBITDA positive.',
    'Upside: H2 weddings and MICE season, faster managed-fee growth (+30% in H1) and retail/office rentals at Colombo from Q4FY27.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 27-Oct-2026: the 26-Oct-2026 results, media statement and presentation (BSE), results-day news and broker targets published 27-Oct-2026, and the 27-Oct closing price (Screener.in daily series). No earnings-call transcript was found; management commentary is from the company\'s media statement and presentation.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ITCHOTELS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS new ${ne.map(v => r1(v * 10) / 10)} old ${oe.map(v => r1(v * 10) / 10)}`);

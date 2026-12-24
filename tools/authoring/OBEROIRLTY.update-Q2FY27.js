// OBEROIRLTY Q2FY27 results update (dated 19-Oct-2026, the trading day after the 16-Oct-2026 results; the
// earnings call was held on 19-Oct-2026 at 16:00 IST, after the close). Writes
// data/raw/OBEROIRLTY/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/OBEROIRLTY.json; old estimates from history.json (initiation) and the old
// segment path from the frozen initiation model (public/frozen/OBEROIRLTY.json).
// Usage: node src/model.js OBEROIRLTY && node tools/authoring/OBEROIRLTY.update-Q2FY27.js && node src/model.js OBEROIRLTY
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'OBEROIRLTY', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'OBEROIRLTY.json'), 'utf8'));
const OLD = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'OBEROIRLTY.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-19';
if (M.meta.asOf !== DATE) throw new Error(`OBEROIRLTY model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const OF = OLD.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 19-Oct-2026, except the call, held at 16:00 IST that day).
// The company's investor page refuses automated fetches; the presentation PDF is on its public CDN.
const SRC = {
  ppt: { t: 'Oberoi Realty, Results Update Q2FY27 (analyst presentation), 16-Oct-2026', url: 'https://d3dy70zhjs5mi1.cloudfront.net/s3fs-public/2026-10/Q2FY27%20Analyst_Presentation.pdf' },
  fpj: { t: 'Free Press Journal, 16-Oct-2026 18:21 IST (consolidated results, dividend, NCD redemption)', url: 'https://www.freepressjournal.in/business/oberoi-realty-q2-fy27-net-profit-rises-marginally-to-762-crore-revenue-falls-6-yoy' },
  call: { t: 'Oberoi Realty Q2FY27 earnings call, 19-Oct-2026 16:00 IST (as summarised by Sovrenn, 19-Oct-2026)', url: 'https://www.sovrenn.com/knowledge/oberoi-realty-q2-fy27-concall-rs-1-000-cr-construction-outflow-outlook' },
  cai: { t: 'Cofacto (compoundingai.in), Q2FY27 results analysis, 16-Oct-2026 (Three Sixty North court order)', url: 'https://compoundingai.in/market-news/oberoirlty-q2-fy27-results-analysis' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closes', url: 'https://www.screener.in/company/OBEROIRLTY/consolidated/' },
};

// GAM's Q2 estimate = the initiation's FY27E path: each line's FY27E (frozen initiation model) less Q1FY27
// actual, spread evenly over Q2-Q4. Q1FY27: residential Rs885 cr, rental Rs331 cr, hotel Rs47 cr, property
// management Rs38 cr, overheads Rs56 cr, other income incl. associates Rs65 cr, interest Rs52 cr,
// depreciation Rs35 cr; tax 24.5%; margins at the initiation's 53% / 93% / 40% / 10%.
const S0 = OF.seg, q1s = { res: 885.16, rent: 331.2, hotel: 46.92, pms: 37.62 }, mg0 = { res: 53, rent: 93, hotel: 40, pms: 10 };
const est = {};
for (const k of Object.keys(q1s)) est[k] = (S0[k].revenue[0] - q1s[k]) / 3;
est.rev = est.res + est.rent + est.hotel + est.pms;
est.ebitda = Object.keys(q1s).reduce((s, k) => s + est[k] * mg0[k] / 100, 0) - (280 - 56) / 3;
est.pbt = est.ebitda + (OF.otherIncome[0] - 65) / 3 - (OF.interest[0] - 52) / 3 - (OF.dep[0] - 35) / 3;
est.pat = est.pbt * (1 - 0.245); est.eps = est.pat / sh;
est.resM = 53;
const act = { rev: 1670.95, ebitda: 1019.17, pat: 761.65, eps: 20.95, res: 1247.87, resM: 60.91, rent: 338.58, book: 9149.69, coll: 1899.6 };
const ly = { rev: 1779.04, ebitda: 1020.29, pat: 760.26, eps: 20.91, res: 1409.35, resM: 55.45, rent: 290.52, book: 1299.1, coll: 1352.8 };
const q1 = { rev: 1300.89, ebitda: 734.0, pat: 543.51, eps: 14.95, res: 885.16, resM: 51.35, rent: 331.2, book: 1049.88, coll: 921.4 };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Residential revenue (₹ cr)', a: act.res, e: est.res, c: null, y: ly.res, q: q1.res, f: 'n0' },
    { k: 'Residential margin before overheads (%)', a: act.resM, e: est.resM, c: null, y: ly.resM, q: q1.resM, f: 'pct', bp: true },
    { k: 'Rental revenue (₹ cr)', a: act.rent, e: est.rent, c: null, y: ly.rent, q: q1.rent, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: act.ebitda / act.rev * 100, e: est.ebitda / est.rev * 100, c: null, y: ly.ebitda / ly.rev * 100, q: q1.ebitda / q1.rev * 100, f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
    { k: 'Gross bookings, key projects (₹ cr)', a: act.book, e: null, c: null, y: ly.book, q: q1.book, f: 'n0', note: 'Three Sixty North ₹7,891 cr; sustenance ₹1,259 cr' },
  ],
  note: `GAM est. = the initiation's FY27E for each line less Q1FY27, spread evenly over Q2-Q4 (residential ₹${n0(est.res)} cr at 53%, rental ₹${n0(est.rent)} cr at 93%, overheads ₹75 cr, tax 24.5%). No consensus poll was found on the public record by 19-Oct. Bookings are not estimated quarterly.`,
  src: [SRC.ppt, SRC.fpj, SRC.scr],
};

const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [
    ['Residential revenue', g(1247.87, 885.16), g(1247.87, 1409.35)],
    ['Rental revenue', g(338.58, 331.2), g(338.58, 290.52)],
    ['Hospitality revenue', g(45.61, 46.92), g(45.61, 44.61)],
    ['Property management revenue', g(38.89, 37.62), g(38.89, 34.56)],
    ['Gross bookings (key projects)', g(9149.69, 1049.88), g(9149.69, 1299.1)],
    ['Collections (key projects)', g(1899.6, 921.4), g(1899.6, 1352.8)],
  ],
  geos: [
    ['Commerz III (₹156 cr, 98% let)', null, null],
    ['Sky City Mall (₹64 cr, 83% let)', null, null],
    ['Oberoi Mall (₹53 cr, 99% let)', null, null],
    ['Westin room rate (₹15,780)', g(15780, 15240), g(15780, 13735)],
    ['Westin RevPAR (₹11,933)', g(11933, 11492), g(11933, 11037)],
  ],
  kpis: [
    ['Gross bookings (₹ cr)', '9,150', '1,050', 'Three Sixty North (Gurugram) ₹7,891 cr, 614 units at ~₹59,961/sq ft; sustenance ₹1,259 cr'],
    ['Collections, key projects (₹ cr)', '1,900', '921', 'Incl. ₹835 cr from Three Sixty North (~10-11% of its sales value)'],
    ['Margin before overheads (%)', '65.7', '60.8', 'Residential 60.9%, rental 93.0%, hotel 36.3%, PMS 13.9%'],
    ['Rental occupancy (%)', '95', '95', 'Offices 98%, retail 88%; Sky City Mall 83% (Q2FY26: 53%)'],
    ['Westin occupancy (%)', '75', '75', 'Q2FY26: 80%; hotel margin 36% (40%)'],
    ['Net debt / equity (x)', '(0.02)', '(0.02)', 'Gross debt/equity 0.14x; ₹135 cr of NCDs redeemed'],
    ['Book equity (₹ cr)', '19,090', '18,399', '30-Sep-2026'],
    ['Interim dividend (₹/share)', '2', '2', 'Second interim for FY27'],
  ],
  src: [SRC.ppt, SRC.fpj],
};
// Note: the page labels these two tables' columns "QoQ CC / YoY CC"; for Oberoi they are plain QoQ / YoY % changes.

const quotes = [
  ['Management, earnings call', 'Cash generation is very strong in this quarter.', 'call'],
  ['Management, earnings call', 'There is no resistance in off-take in any specific area.', 'call'],
  ['CFO, earnings call', 'Construction outflow for ongoing projects is expected to be around Rs 1,000 odd crore for the full year.', 'call'],
  ['Management, earnings call', 'Launches planned for H2FY27: Aurelius at Peddar Road, Tower A at Thane, another tower at Forestville, Alibaug, and commercial buildings at Mulund and Sky City.', 'call'],
  ['Company presentation (footnote v)', 'Three Sixty North to follow Project Completion Method.', 'ppt'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const segR = (FF, k) => FF.seg[k].revenue.map(Math.round);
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
    ['Residential revenue (₹ cr)', segR(OF, 'res'), segR(F, 'res')],
    ['Residential margin (%)', [53, 53, 53], [55, 54, 54]],
    ['Rental revenue (₹ cr)', segR(OF, 'rent'), segR(F, 'rent')],
    ['Hotel revenue (₹ cr)', segR(OF, 'hotel'), segR(F, 'hotel')],
    ['Book value per share (₹)', OF.bvps.map(r1), F.bvps.map(r1)],
  ],
};

const m = k => V.blend.methods.find(x => x.key === k);
const pb = m('pb'), nav = m('sotp'), pe = m('pe');
const pct = (a, b) => Math.round((a / b - 1) * 100);
const out = {
  symbol: 'OBEROIRLTY', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-16', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Record ₹9,150 cr bookings, rich margins; but Three Sixty North books only on completion. SELL retained',
  verdict: `Profit beat our path by ${pct(act.pat, est.pat)}% on a 60.9% residential margin, while revenue missed by ${Math.abs(pct(act.rev, est.rev))}%. Three Sixty North's completion-method accounting pushes its revenue beyond FY29: we cut FY28-29E EPS by ${Math.abs(pct(ne[1], oe[1]))}-${Math.abs(pct(ne[2], oe[2]))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} that is ${Math.round(V.upside)}%: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (−6% YoY, +28% QoQ), ${Math.abs(pct(act.rev, est.rev))}% below our ₹${n0(est.rev)} cr path: residential ₹${n0(act.res)} cr against our ~₹${n0(est.res)} cr. EBITDA ₹${n0(act.ebitda)} cr (61.0% margin) and PAT ₹${n0(act.pat)} cr (flat YoY, +40% QoQ) beat us by ${pct(act.ebitda, est.ebitda)}% and ${pct(act.pat, est.pat)}%: residential margin 60.9% (our 53%) as Three Sixty West (₹171 cr recognised, 100% complete) lifted the mix.`,
    'Bookings ₹9,150 cr, a record: Three Sixty North (Gurugram) ₹7,891 cr for 614 units at ~₹60,000/sq ft; sustenance sales ₹1,259 cr (Q2FY26 total ₹1,299 cr). Collections ₹1,900 cr, of which ₹835 cr from Three Sixty North. Net cash; book equity ₹19,090 cr.',
    'Rental ₹339 cr (+17% YoY): Sky City Mall 83% let (53% a year ago), offices 98%. Westin occupancy slipped to 75% (80%) though room rates rose 15%; hotel margin 36%.',
    'What changed: the presentation states Three Sixty North follows the project completion method, so its revenue arrives on handover (beyond our FY29 horizon), not from FY28 as we assumed. FY28E/FY29E residential revenue falls ~13%/~20%; the P/B multiple (2.25x Sep-28E) is unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the franchise: a single Gurugram launch sold ~97% of its area within a quarter at ~₹60,000/sq ft, sustenance sales held at ~₹1,260 cr, Sky City Mall keeps filling and the balance sheet is net cash. Margins (65.7% before overheads) are at the top of the 43-65% range management gives, flattered by recognition at the high-margin Three Sixty West.',
    'Earnings timing is the change. We had placed Three Sixty North revenue on percentage of completion from FY28; the company books it on completion, likely four-plus years out. Value is unchanged (our NAV already counts its profit), but booked profit and book value in FY28-29 are lower, and our target is P/B on Sep-28E book. FY27E residential revenue also falls to ₹4,700 cr (H1 ₹2,133 cr), at a higher 55% margin.',
    `Net effect: FY27E PAT is ${pct(F.pat[0], old.pat[0]) >= -1 ? 'broadly unchanged' : 'lower'} (₹${n0(F.pat[0])} cr), FY28E ₹${n0(F.pat[1])} cr (was ₹${n0(old.pat[1])} cr), FY29E ₹${n0(F.pat[2])} cr (was ₹${n0(old.pat[2])} cr). Sep-28E book ₹${r1(pb.metric)}/share. The stock, at ~2.5x our Sep-28E book, prices in more than the visible pipeline; the H2 launches (Peddar Road, Thane, Forestville, Alibaug) and the Three Sixty North court matter are the swing factors.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E book ₹${r1(pb.metric)}/share`, Math.round(pb.value)],
      ['NAV at 1.0x (cross-check)', 'Book at 30-Sep-2026, rental and hotel value, unbooked profit (incl. Three Sixty North ₹7,891 cr), launched and future projects', Math.round(nav.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `We keep the method and multiple (2.25x P/B on Sep-28E book: own median forward P/B since 2021 x the realty sector's de-rating) and roll nothing forward. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% against the 19-Oct-2026 close of ₹${n0(M.price.last)} (₹1,703 on 16-Oct): SELL. The NAV cross-check rises slightly (₹${n0(nav.value)}) on the higher book and rental run-rate.`,
    scen: [['Bear', SC.bear.tp, '1.95x: launches slip, luxury demand cools, margins towards 50%'], ['Base', V.tp, '2.25x Sep-28E book'], ['Bull', SC.bull.tp, '2.55x: launches on time and sell fast, margins near 55%+']],
  },
  risks: [
    'Upside risk: H2 launches (Peddar Road, Worli, Thane, Forestville, Alibaug) sell as fast as Three Sixty North, lifting bookings and the street NAV.',
    'Upside risk: the market keeps valuing Oberoi on NAV plus a premium, which our P/B method does not capture.',
    'Downside: Three Sixty North litigation (a Punjab & Haryana High Court interim order of 16-Sep-2026 restricts fresh allotments; Cofacto) or delays in Gurugram approvals.',
    'Margins normalise from 61% as lower-margin towers (Forestville, Jardin) take a larger share of recognition.',
    'Hotel openings (Ritz-Carlton Worli, Borivali) slip, or new hotels ramp slowly.',
  ],
  estimates,
  asOfNote: 'Written with information public by 19-Oct-2026: the 16-Oct-2026 results, analyst presentation and results-day news, the earnings call held on 19-Oct-2026 at 16:00 IST, and the 19-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`OBEROIRLTY Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}`);

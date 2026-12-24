// LGEINDIA Q2FY27 results update (dated 9-Nov-2026: results 5-Nov-2026 in market hours, earnings call the evening of
// Fri 6-Nov-2026; 8-Nov was the one-hour Diwali Muhurat session, so 9-Nov is the first full session after the call).
// Writes data/raw/LGEINDIA/research/updates/Q2FY27.json, read by public/update.html. New estimates/target come from
// data/models/LGEINDIA.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js LGEINDIA && node tools/authoring/LGEINDIA.update-Q2FY27.js && node src/model.js LGEINDIA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'LGEINDIA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'LGEINDIA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-09';
if (M.meta.asOf !== DATE) throw new Error(`LGEINDIA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

const SRC = {
  ppt: { t: 'LG Electronics India Q2FY27 earnings release (investor presentation) and results statement, filed with NSE/BSE 5-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=804df1c9-14c6-44ce-adad-28b0a68db00d.pdf' },
  call: { t: 'LG Electronics India Q2FY27 earnings call, 6-Nov-2026 (evening; transcript filed with NSE/BSE 12-Nov-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=d967eece-9ab9-430f-8c19-2deef198081d.pdf' },
  pl: { t: 'Prabhudas Lilladher, LGEL Q2FY27 result update, 9-Nov-2026 (PL estimates for the quarter; Accumulate, TP ₹1,881)', url: 'https://plindia.com/ResReport/LGEL-9-11-26-PL.pdf' },
  kn: { t: 'Kotak Neo news, results day 5-Nov-2026 (share price reaction)', url: 'https://www.kotakneo.com/news/stocks/lg-electronics-india-q2-fy27-results-share-price-in-focus/' },
  scr: { t: 'Screener.in quarterly results and daily closes (standalone = whole company)', url: 'https://www.screener.in/company/LGEINDIA/' },
};

// GAM's implied Q2 estimate = the initiation path (assumptions as of 30-Sep-2026):
// FY27E H&A revenue = 18,160 x 1.14 = 20,702; less Q1 actual 5,577 leaves 15,125 for Q2-Q4 vs 13,252 a year earlier
// (+14.1%), applied to Q2FY26 (3,948). H&A margin = Q2FY26 8.2% + 190 bp (mid-point of the stated 130-250 bp Q2-Q3
// recovery). HE: FY27E 6,444 x 1.16 = 7,475, less Q1 1,657 = 5,818 vs 5,089 (+14.3%) on Q2FY26 2,226; margin ~13.5%
// ("rest of the year"). Unallocated (215 - Q1 53)/3; depreciation (490 - 112)/3; other income (353 - 95)/3;
// lease interest 10; tax 25.6%.
const est = {};
est.haRev = 3948 * 15125 / 13252; est.haRes = est.haRev * 0.101;
est.heRev = 2226 * 5818 / 5089; est.heRes = est.heRev * 0.135;
est.rev = est.haRev + est.heRev; est.ebitda = est.haRes + est.heRes - 54;
est.pat = (est.ebitda - 126 + 86 - 10) * (1 - 0.256); est.eps = est.pat / sh;
const act = { rev: 7380, ebitda: 701, pat: 489, eps: 7.21, haRev: 4772, haRes: 416, heRev: 2608, heRes: 337 };
const q1 = { rev: 7233, ebitda: 904, pat: 653, eps: 9.62, haRev: 5577, haRes: 642, heRev: 1657, heRes: 315 };
const ly = { rev: 6174, ebitda: 548, pat: 389, eps: 5.74, haRev: 3948, haRes: 324, heRev: 2226, heRes: 281 };
const pl = { rev: 6930, ebitda: 693, pat: 495, haRev: 4430, heRev: 2490 };
const mg = (o, a, b) => o[a] / o[b] * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'PL est.', 'Var. vs PL', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: pl.rev, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'H&A revenue (₹ cr)', a: act.haRev, e: est.haRev, c: pl.haRev, y: ly.haRev, q: q1.haRev, f: 'n0' },
    { k: 'H&A result margin (%)', a: mg(act, 'haRes', 'haRev'), e: mg(est, 'haRes', 'haRev'), c: null, y: mg(ly, 'haRes', 'haRev'), q: mg(q1, 'haRes', 'haRev'), f: 'pct', bp: true },
    { k: 'HE revenue (₹ cr)', a: act.heRev, e: est.heRev, c: pl.heRev, y: ly.heRev, q: q1.heRev, f: 'n0' },
    { k: 'HE result margin (%)', a: mg(act, 'heRes', 'heRev'), e: mg(est, 'heRes', 'heRev'), c: null, y: mg(ly, 'heRes', 'heRev'), q: mg(q1, 'heRes', 'heRev'), f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: pl.ebitda, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act, 'ebitda', 'rev'), e: mg(est, 'ebitda', 'rev'), c: mg(pl, 'ebitda', 'rev'), y: mg(ly, 'ebitda', 'rev'), q: mg(q1, 'ebitda', 'rev'), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: pl.pat, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: Q2-Q4 segment growth needed for FY27E (H&A +14.1%, HE +14.3% on the year-ago quarters), H&A margin Q2FY26 + 190 bp, HE margin ~13.5%, corporate cost ₹54 cr. Segment margins are the segment result before depreciation (company calls it EBIT; all depreciation is unallocated). No poll consensus found: the second comparison is Prabhudas Lilladher\'s published estimate (PLe).',
  src: [SRC.ppt, SRC.pl, SRC.scr],
};

// The page's operating tables are labelled for IT services (vertical/geography, "QoQ CC"/"YoY CC"); for LG the
// rows are reported growth (not constant currency): left table = segment revenue, right table = segment result.
const pct = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [['Home Appliances & Air Solution revenue', pct(act.haRev, q1.haRev), pct(act.haRev, ly.haRev)], ['Home Entertainment revenue', pct(act.heRev, q1.heRev), pct(act.heRev, ly.heRev)], ['Total revenue from operations', pct(act.rev, q1.rev), pct(act.rev, ly.rev)], ['H1FY27 revenue (vs H1FY26)', null, 17.5]],
  geos: [['H&A segment result', pct(act.haRes, q1.haRes), pct(act.haRes, ly.haRes)], ['HE segment result', pct(act.heRes, q1.heRes), pct(act.heRes, ly.heRes)], ['EBITDA', pct(act.ebitda, q1.ebitda), pct(act.ebitda, ly.ebitda)], ['PAT', pct(act.pat, q1.pat), pct(act.pat, ly.pat)]],
  kpis: [
    ['Growth columns above', 'Reported', '', 'LG reports in rupees: the "CC" column labels of this page template read as reported growth'],
    ['Gross margin (%)', '28.9', '', '−50 bp YoY (PL); copper, aluminium, resin, memory chips and the rupee'],
    ['H1FY27 EBITDA margin (%)', '11.0', '', 'FY27 guidance kept: mid-teen revenue growth, early double-digit EBITDA margin'],
    ['Cash and bank (₹ cr)', '5,051', '5,707', 'Working capital +₹656 cr: channel stocking before Diwali'],
    ['Capex in tangible assets (₹ cr)', '870', '736', 'Q2FY26: ₹230 cr; Sri City compressors in Q3FY27, room ACs from Jan-2027'],
    ['Export countries', '68', '50 (FY26)', 'Distribution partners 112 → 151; Essential range in 21 countries'],
    ['B2B share of revenue (%)', '10-11', '', 'Target 15%+ in three years; ambition of 20%+ a year growth'],
    ['TV: 55-inch and above share of TV revenue (%)', '>50', '', 'Record offline value market share in TVs'],
    ['Fully automatic share of washing machines (%)', '>60', '', 'Highest washing-machine growth in eight quarters'],
  ],
  src: [SRC.ppt, SRC.call, SRC.pl],
};

const quotes = [
  ['Atul Khanna, Chief Accounting Officer', 'Revenue from operations came in at a robust INR73.8 billion, growing a healthy 19.5% year-on-year, with every key category growing in high teen double digits.', 'call'],
  ['Aditya Bhasin, Head of Investor Relations', 'Rather than raising the prices across the board, we went category by category, absorbing the rise in copper, aluminum, and plastic costs in more targeted way.', 'call'],
  ['Aditya Bhasin, Head of Investor Relations', 'Our guidance for full year FY27 was in mid-teens revenue growth and early double-digit EBITDA margin remains same. However, our endeavor is to perform better than the stated guidance and industry.', 'call'],
  ['Sanjay Chitkara, Co-Chief Sales & Marketing Officer', 'For LG, Q4 is our biggest RAC sales period, where we do roughly 55% of our yearly sale ... We believe that the coming two quarters will be better than H1 of this year.', 'call'],
  ['Gurpinderjeet Singh, Head of Financial Planning', 'This year, we have already taken two rounds of price increase. These were selective increases, not same across all products.', 'call'],
  ['Atul Khanna, Chief Accounting Officer', 'Commercial production for compressor begins in quarter three of this financial year, and air conditioner manufacturing follows in quarter four, around January 2027.', 'call'],
  ['Dongmyung Seo, CFO', 'While we don\'t provide specific margin guidance, we remain confident in the long-term profitability of the business.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const seg = k => M.forecast.F.seg && M.forecast.F.seg[k];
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
    ['H&A revenue growth (%)', [14, 12, 12], [15, 12, 12]],
    ['H&A result margin (%)', [10.7, 11.6, 12.0], [10.4, 11.3, 11.8]],
    ['HE revenue growth (%)', [16, 9, 8], [16, 9, 8]],
    ['HE result margin (%)', [15.0, 14.5, 14.5], [14.3, 14.0, 14.0]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const epsChg = ne.map((v, i) => (v / oe[i] - 1) * 100);
const out = {
  symbol: 'LGEINDIA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Volumes strong, costs stronger: a 20% top-line quarter with a margin miss. Estimates trimmed 2-4%, SELL retained',
  verdict: `Revenue beat our path by ${Math.round((act.rev / est.rev - 1) * 100)}% but EBITDA missed by ${Math.round((1 - act.ebitda / est.ebitda) * 100)}% on commodity and rupee costs. We cut FY27-29E EPS by ${Math.abs(Math.round(Math.max(...epsChg)))}-${Math.abs(Math.round(Math.min(...epsChg)))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% above it: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr, +19.5% YoY, the fastest since listing and ${Math.round((act.rev / est.rev - 1) * 100)}% above our ₹${n0(est.rev)} cr path: H&A +20.9% (washing machines, refrigerators and room ACs all double-digit; dishwashers a breakout), HE +17.2% on a GST-boosted base (TVs at record share, 55-inch plus over half of TV revenue).`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin 9.5% (+63 bp YoY) vs our ${r1(mg(est, 'ebitda', 'rev'))}%: gross margin fell ~50 bp as copper, aluminium, resin, memory chips and a weaker rupee ran ahead of two selective price rounds, and festive go-to-market spend came in Q2. H&A margin 8.7% (our ~10.1%), HE 12.9% (our ~13.5%). PAT ₹${n0(act.pat)} cr, ${Math.round((1 - act.pat / est.pat) * 100)}% below our path and ~1% below PL's estimate.`,
    'FY27 guidance kept (mid-teen growth, early double-digit EBITDA margin; H1: +17.5%, 11.0%); management expects H2 to beat H1. Sri City starts compressors in Q3 and room ACs in Jan-2027; new Vehicle Solutions (telematics) business announced; exports to 68 countries.',
    `What changed: growth is better than we thought, margins worse. FY27E revenue +${r1((F.sales[0] / old.sales[0] - 1) * 100)}%, but H&A and HE margins down 20-70 bp across FY27-29E; FY28E EPS ${r1(epsChg[1])}%. Method and multiple (41.5x Sep-28E P/E) unchanged. The stock rose 5% on results day and now trades at ~${Math.round(M.price.last / pe.metric)}x Sep-28E EPS.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the demand half of the story and weakens the margin half. Growth was broad (every major category double-digit, volume and value together, the Essential range bringing first-time buyers, exports scaling), and Q2 room-AC sales beat Q1 in an off-season. We raise FY27E H&A growth to 15% and keep HE at 16%: H1 grew 17.5%, and H2 faces a weak Q3 base but a heatwave-sized Q4.',
    'Margins are the issue for a stock priced on them. The initiation assumed the H&A margin would recover 130-250 bp YoY in Q2-Q3; it recovered 50 bp. Input costs (copper, aluminium, resin, memory chips) and the rupee rose, and LG chose category-by-category price rises that protect the mass range. We now model FY27E EBITDA margin of ' + r1(F.ebitda[0] / F.sales[0] * 100) + '% (was ' + r1(old.ebitda[0] / old.sales[0] * 100) + '%), still inside the "early double-digit" guidance, and trim FY28-29E segment margins by 20-50 bp. In-house compressors from Q3 are a real but gradual offset.',
    'Capex is running ahead: ~₹1,600 cr in H1 (Q2 alone ₹870 cr vs ₹230 cr a year ago), so we lift FY27E to ₹2,700 cr; cash fell to ₹5,051 cr on festive stocking. Vehicle Solutions and data-centre cooling are options we do not model until revenue is visible.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (41.5x P/E on Sep-28E EPS, derived at initiation from the stock's own one-year-forward P/E since Jan-2026 and the durables peers' de-rating); only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 9-Nov-2026 close of ₹${n0(M.price.last)}. The stock rose 5.0% on results day (₹1,692.85 to ₹1,777.85). The street is more generous: PL (Accumulate, ₹1,881, 9-Nov) uses 45x Sep-28E; our bull case at 45x is ₹${n0(SC.bull.tp)}.`,
    scen: [['Bear', SC.bear.tp, '40.5x on lower earnings: cool summer, rupee and commodities keep H&A margin ~9-10%'], ['Base', V.tp, '41.5x Sep-28E EPS'], ['Bull', SC.bull.tp, '45x: hot summer, exports double, margins back to FY25 levels as Sri City localises']],
  },
  risks: [
    'Upside risk to our SELL: a hot summer (Q4 is ~55% of LG\'s room-AC sales) and the Sri City compressor saving could lift H&A margins back to FY25\'s 12.8%.',
    'Upside: commodity prices or the rupee reverse; B2B, exports and AMC lift the mix faster than we assume.',
    'Downside: further copper/memory-chip inflation without pricing power; Sri City start-up costs before volumes.',
    'Supply: the promoter (85%) must sell down to 75% to meet minimum public shareholding rules.',
    'New businesses (Vehicle Solutions) absorb capital before they earn.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 9-Nov-2026: the 5-Nov-2026 results and earnings release, the 6-Nov-2026 earnings call (as held; transcript filed 12-Nov), results-day news, Prabhudas Lilladher\'s 9-Nov-2026 note, and the 9-Nov closing price (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`LGEINDIA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${epsChg.map(r1)}`);

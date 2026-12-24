// Anand Rathi Wealth Q2FY27 results update (dated 13-Oct-2026: results and deck filed 9-Oct-2026, earnings call held on the
// afternoon of Monday 12-Oct-2026; 13-Oct is the first trading day with both public). Writes
// data/raw/ANANDRATHI/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come from
// data/models/ANANDRATHI.json; old estimates are the initiation's (history.json). Usage:
// node src/model.js ANANDRATHI && node tools/authoring/ANANDRATHI.update-Q2FY27.js && node src/model.js ANANDRATHI
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ANANDRATHI', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ANANDRATHI.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-13';
if (M.meta.asOf !== DATE) throw new Error(`ANANDRATHI model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

const SRC = {
  deck: { t: 'Anand Rathi Wealth Q2FY27 investor presentation, filed with NSE/BSE 9-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/90543029-e2e0-4880-89e4-588e5fcdcbc8.pdf' },
  call: { t: 'Anand Rathi Wealth Q2 & H1FY27 earnings call, 12-Oct-2026 (afternoon; transcript later filed with NSE/BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=6c787fb6-ff52-4e8a-8394-ce1a45673491.pdf' },
  mosl: { t: 'Motilal Oswal Q2FY27 result note (Sell, TP ₹1,630), via Investment Guru India, 13-Oct-2026 10:58 IST', url: 'https://investmentguruindia.com/newsdetail/sell-anand-rathi-wealth-ltd-for-the-target-rs-1-630-by-motilal-oswal-financial-services-ltd622945' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily price series', url: 'https://www.screener.in/company/ANANDRATHI/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the initiation's path (assumptions 30-Sep-2026): FY27E revenue ₹1,356 cr less Q1 ₹322.0 cr
// spread over Q2-Q4 at a flat ~3.45% QoQ (322 x 1.0345 = ₹333 cr); core margin (pre-ESOP) for the rest of the year
// = (1,356 x 46.5% - Q1 ₹154.6 cr) / ₹1,034 cr = 46.0%; ESOP ₹15.4 cr a month (₹46.2 cr); other income (FY27E ₹58 cr - Q1
// recurring ₹14.4 cr) / 3; depreciation (₹37.0 cr - ₹9 cr) / 3; finance cost (₹16 cr - ₹3.6 cr) / 3; tax 25.5%; 16.61 cr shares.
// Adjusted PAT adds back the ESOP charge after tax at 25.5%.
const est = { rev: 322 * 1.0345, esop: 46.2, oi: (58 - 14.4) / 3, dep: (37.02 - 9) / 3, int: (16 - 3.6) / 3 };
est.core = est.rev * 0.46; est.ebitda = est.core - est.esop; est.pbt = est.ebitda + est.oi - est.dep - est.int;
est.pat = est.pbt * 0.745; est.adjPat = est.pat + est.esop * 0.745; est.eps = est.pat / sh;
// Actuals (deck p.5-7; employee cost ex-ESOP ₹141.4 cr + ESOP ₹46 cr = MOSL's ₹187 cr; other opex ₹39.6 cr; PAT ₹89.3 cr, MOSL)
const act = { rev: 344.0, core: 344.0 - 141.4 - 39.6, esop: 46, oi: 12.6, pbt: 117.1, pat: 89.3, adjPat: 121.95, eps: 5.36, aum: 108377, flows: 4186 };
act.ebitda = act.core - act.esop;
const q1 = { rev: 322.0, core: 154.6, esop: 46.0, oi: 110.3, pbt: 206, pat: 163, adjPat: 115.86, eps: 9.8, aum: 106300, flows: 2742 };
q1.ebitda = q1.core - q1.esop;
const yo = { rev: 297.4, core: 137.4, esop: 0, oi: 9.6, pbt: 134.0, pat: 99.8, adjPat: 99.8, eps: 5.98, aum: 91568, flows: 3002 };
yo.ebitda = yo.core;
const mg = (o, k) => o[k] / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: yo.rev, q: q1.rev, f: 'n0', note: 'MOSL: in line' },
    { k: 'Core EBITDA, pre-ESOP (₹ cr)', a: act.core, e: est.core, c: null, y: yo.core, q: q1.core, f: 'n0' },
    { k: 'Core EBITDA margin (%)', a: mg(act, 'core'), e: mg(est, 'core'), c: null, y: mg(yo, 'core'), q: mg(q1, 'core'), f: 'pct', bp: true },
    { k: 'ESOP charge (₹ cr)', a: act.esop, e: est.esop, c: null, y: null, q: q1.esop, f: 'n0', note: 'Nil in Q2FY26 (grant Jan-2026)' },
    { k: 'Reported EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yo.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'Reported EBITDA margin (%)', a: mg(act, 'ebitda'), e: mg(est, 'ebitda'), c: 35.8, y: mg(yo, 'ebitda'), q: mg(q1, 'ebitda'), f: 'pct', bp: true, note: 'Consensus = MOSL estimate' },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: 13.5, y: yo.oi, q: q1.oi, f: 'n1', note: 'Q1 incl. ₹95.9 cr fair-value gain' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yo.pbt, q: q1.pbt, f: 'n0' },
    { k: 'Reported PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yo.pat, q: q1.pat, f: 'n0', note: 'MOSL: in line' },
    { k: 'Adjusted PAT, ex-ESOP/FV (₹ cr)', a: act.adjPat, e: est.adjPat, c: null, y: yo.adjPat, q: q1.adjPat, f: 'n0' },
    { k: 'EPS, reported (₹)', a: act.eps, e: est.eps, c: null, y: yo.eps, q: q1.eps, f: 'n2' },
    { k: 'AUM, closing (₹ cr)', a: act.aum, e: null, c: null, y: yo.aum, q: q1.aum, f: 'n0' },
    { k: 'Net flows (₹ cr)', a: act.flows, e: null, c: null, y: yo.flows, q: q1.flows, f: 'n0' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation (revenue +3.45% QoQ to ₹${n0(est.rev)} cr, core margin 46.0%, ESOP ₹46.2 cr, tax 25.5%). Core EBITDA = revenue less employee cost ex-ESOP (₹141.4 cr) and other opex (₹39.6 cr). Adjusted PAT is the company's (excludes fair-value gains and ESOP, with tax effects). Reported PAT fell 11% YoY only because of the ESOP charge (nil in Q2FY26). Consensus = MOSL's estimates (reported EBITDA margin 35.8%, other income ₹13.5 cr); no poll found.`,
  src: [SRC.deck, SRC.mosl, SRC.scr],
};

// Operating metrics. The page's two small tables are labelled for IT services ("Industry vertical", "Geography", "CC"):
// here the left table is AUM and franchise metrics, the right one P&L lines, reported growth (not CC).
const ops = {
  verticals: [['Total AUM (₹1,08,377 cr)', r1((108377 / 106300 - 1) * 100), 18.4], ['Private wealth AUM (₹1,05,847 cr)', null, 18.5], ['Digital wealth AUM (₹2,531 cr)', null, 14.5], ['Active client families (14,309)', null, 12.0], ['Relationship managers (431)', r1((431 / 417 - 1) * 100), 11.7], ['AUM per RM (₹246 cr)', r1((246 / 249 - 1) * 100), 6.5]],
  geos: [['Revenue from operations (₹344 cr)', 6.8, 15.7], ['Trail revenue (₹145 cr)', null, 18.0], ['Total revenue (₹357 cr)', r1((356.6 / 332.3 - 1) * 100), 16.1], ['Employee cost ex-ESOP (₹141 cr)', null, 13.2], ['Adjusted PAT (₹122 cr)', r1((121.95 / 115.86 - 1) * 100), 22.2], ['Reported PAT (₹89 cr)', r1((89.3 / 163 - 1) * 100), r1((89.3 / 99.8 - 1) * 100)]],
  kpis: [
    ['Net flows (₹ cr)', '4,186', '2,742', 'Highest ever; +39% YoY (management)'],
    ['Equity MF net flows (₹ cr)', '2,867', '1,902', '+39% YoY; Q1 industry share 2.11%'],
    ['Structured products issued (₹ cr)', '~2,820', '', 'Primary ₹2,073 cr + secondary ~₹750 cr (call)'],
    ['Mark-to-market on AUM (₹ cr)', '~(2,000)', '', 'Nifty down ~8% in the quarter (call)'],
    ['Client attrition (% of AUM lost)', '0.17', '0.09', 'H1FY27 0.26%'],
    ['Regret RM attrition (H1, nos.)', '1-2', '', '"One regret attrition" (call)'],
    ['H1 vs FY27 guidance', '49% / 52%', '', 'Revenue ₹693 cr of ₹1,415 cr; PAT ₹238 cr of ₹460 cr (adjusted)'],
    ['Interim dividend (₹/share)', '4.0', '', 'Record date 15-Oct-2026; post-bonus'],
    ['ESOP charge (₹ cr)', '46', '46', 'Non-cash; falls from FY28 (management)'],
  ],
  src: [SRC.deck, SRC.call],
};

const quotes = [
  ['Feroze Azeez, Joint CEO', 'The highest net flow ever in the history of Anand Rathi Wealth of the last 20 years happened in this quarter ... we collected new fresh moneys of INR 4,186 crores, which is up 39%.', 'call'],
  ['Feroze Azeez, Joint CEO', 'If that was the case with the slightest of the probabilities, I would have revised my PAT guidance down from 460.', 'call'],
  ['Feroze Azeez, Joint CEO', 'I have to have my PBT above 40%, I have to have my PAT above 30% ... If it became 48 ... I would bring it back down by investing in things which I think which will keep my business up and running.', 'call'],
  ['Feroze Azeez, Joint CEO', 'Some products didn\'t deliver the full 14%-15%, but delivered 6%-7%. None of them in the history of Anand Rathi\'s issuance from 2012 December have ever lost money at maturity.', 'call'],
  ['Feroze Azeez, Joint CEO', 'So, will we get to 1,20,000, don\'t know, but will we get to the net flow of INR3,000 crores, INR4,000 crores for the next two quarters. We will try our best.', 'call'],
  ['Feroze Azeez, Joint CEO (on ESOP cost)', 'Will the ESOP cost reduce? Yes, dramatically, yes.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue from ops (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA, after ESOP (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Revenue growth (%)', [18, 20, 19], [20, 19, 19]],
    ['Core margin, pre-ESOP (%)', [46.5, 47, 47.5], [47, 47, 47.5]],
    ['ESOP charge (₹ cr)', [167.5, 98.3, 59.5], [167.5, 98.3, 59.5]],
    ['Other income (₹ cr)', [58, 68, 80], [55, 68, 80]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), pb = V.blend.methods.find(m => m.key === 'pb'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const chg = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'ANANDRATHI', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-09', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Record flows in a falling market; a clean beat, but 46.5x already pays for it. SELL retained',
  verdict: `Revenue 3% and core margin ~140 bp above our path; reported PAT beat by ${Math.round((act.pat / est.pat - 1) * 100)}%. We raise FY27E EPS by ${chg(0)}% and FY28-29E by ${chg(1)}-${chg(2)}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% above our target: SELL.`,
  takeaways: [
    `Revenue from operations ₹${n0(act.rev)} cr (+15.7% YoY, +6.8% QoQ), ~3% above our ₹${n0(est.rev)} cr path, as net flows hit a record ₹4,186 cr (+39% YoY) while Nifty fell ~8%. AUM ₹1,08,377 cr (+18.4% YoY, +2% QoQ) after a ~₹2,000 cr mark-to-market loss.`,
    `Core EBITDA margin (before the ₹46 cr ESOP charge) 47.4% vs our 46.0%; reported EBITDA margin 34.0% (MOSL est. 35.8%). Reported PAT ₹${n0(act.pat)} cr (−11% YoY on the ESOP charge, nil a year ago) vs our ₹${n0(est.pat)} cr; adjusted PAT ₹122 cr (+22% YoY).`,
    'H1 delivers 49% of the ₹1,415 cr revenue guidance and 52% of the ₹460 cr PAT guidance; management kept both and was non-committal on the ₹1,20,000 cr AUM target. Structured-product issuance held up (~₹2,820 cr), though some products paid 6-7% instead of 14-15%.',
    'What changed: FY27E revenue growth to 20% (from 18%) and core margin to 47.0% (from 46.5%); FY28E growth trimmed to 19% as AUM compounds at ~18%, not 22-23%. EPS +4% / +1% / +1% for FY27-29E. The 46.5x Sep-28E P/E is unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The quarter strengthens the operating case: flows accelerate when markets fall (clients consolidate with a low-beta advisor), client attrition is ~0.2% of AUM and the RM bench keeps growing (431, +12% YoY). The beat is real and mostly revenue-led; the core margin is now at the level where management says it reinvests rather than lets margins rise.',
    'What it does not change is the valuation gap. Revenue is still a function of AUM, and AUM growth has slowed to ~18% YoY as mark-to-market turned negative; structured products (26% of AUM) carry regulatory and product-performance risk the market is not discounting. Our upgrades are small (FY27E EPS +4%, FY28-29E +1%), because the ESOP charge (₹168 cr in FY27E) and the higher base leave FY28E little changed.',
    `On reported EPS (after ESOP) the stock trades at ${r1(M.price.last / ne[1])}x FY28E and ${r1(M.price.last / ne[2])}x FY29E. MOSL (Sell, ₹1,630 on 50x FY28E) is the only post-results broker target we found; our ₹${n0(V.tp)} sits beside it.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['P/B (cross-check)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (46.5x Sep-28E P/E, derived at initiation from the stock's own forward-P/E median since listing and the broking-and-wealth set's re-rating; bull 66x, bear 20x): the quarter changes earnings, not the evidence behind the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 13-Oct-2026 close of ₹${n0(M.price.last)}. The stock fell 4.7% to ₹2,038.7 on results day (9-Oct) and recovered to ₹2,100 by 13-Oct.`,
    scen: [['Bear', SC.bear.tp, '20x: market fall or structured-product rule change; flows stall, RM pay sticky'], ['Base', V.tp, '46.5x Sep-28E'], ['Bull', SC.bull.tp, '66x: flows above 18% of AUM, SP issuance +20% a year, margin +2 pts']],
  },
  risks: [
    'Upside risk to our SELL: flows keep compounding at 30%+ through a weak market, and the market keeps paying 60x+ for that consistency.',
    'Equity market fall: revenue tracks AUM; Q2 already carried a ~₹2,000 cr mark-to-market loss.',
    'Structured products (~26% of AUM): SEBI rules on market-linked debentures, issuer concentration, or more products paying below target.',
    'ESOP: the ₹388 cr grant (24.8 lakh shares, ~1.5% dilution) depresses reported profit to FY30; a further grant would extend it.',
    'Key-person and RM retention: the model rests on a small senior team and home-grown RMs.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 13-Oct-2026: the 9-Oct-2026 results and investor presentation, the 12-Oct-2026 earnings call, the MOSL result note of 13-Oct-2026, and the 13-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ANANDRATHI Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${r1(est.pat)} vs act ${act.pat}; est rev ${r1(est.rev)}; EPS chg ${[0, 1, 2].map(chg)}`);

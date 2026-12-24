// Yes Bank Q2FY27 results update (dated 19-Oct-2026, the trading day after the Saturday 17-Oct-2026 results).
// Writes data/raw/YESBANK/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/YESBANK.json; the old (initiation) estimates from public/frozen/YESBANK.json
// (the 30-Sep-2026 model) and history.json. Usage: node src/model.js YESBANK && node tools/authoring/YESBANK.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'YESBANK', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'YESBANK.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'YESBANK.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-19';
if (M.meta.asOf !== DATE) throw new Error(`YESBANK model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (FZ.meta.asOf !== '2026-09-30') throw new Error('public/frozen/YESBANK.json is not the 30-Sep-2026 initiation');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, O = FZ.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 19-Oct-2026 close). Results filed 17-Oct-2026 (Saturday board meeting); the call was
// scheduled for 17-Oct-2026 15:00 IST (bank's filing of 8-Oct-2026); call content is cited as reported on 19-Oct.
const SRC = {
  pr: { t: 'Yes Bank Q2FY27 results and press release, filed with NSE/BSE 17-Oct-2026, as reported by Equitybulls (17-Oct-2026, 23:04 IST)', url: 'https://www.equitybulls.com/news/377187/yes-bank-net-profit-surges-65-yoy-to-1-080-crore-in-q2-fy27-total-assets-cross-5' },
  bt: { t: 'Business Today, 17-Oct-2026 19:58 IST (AT1 pro forma: net worth, borrowings, H1 loss; Kotak view)', url: 'https://www.businesstoday.in/markets/stocks/story/yes-bank-q2-profit-up-65-to-rs-1080-cr-proforma-impact-of-restatement-of-at-i-bonds-revealed-562267-2026-10-17' },
  call: { t: 'Yes Bank Q2FY27 earnings call (17-Oct-2026), as reported by Free Press Journal (19-Oct-2026 14:54 IST) and Sovrenn call notes', url: 'https://www.freepressjournal.in/business/yes-bank-sees-no-immediate-capital-raise-after-supreme-courts-8415-crore-at1-bond-ruling' },
  sov: { t: 'Sovrenn, Yes Bank Q2FY27 concall notes (NIM outlook, RIDF run-down, CET1 range)', url: 'https://www.sovrenn.com/knowledge/yes-bank-q2-fy27-concall-one-bank-concept-driving-synergies-cet1-at-11-4' },
  jm: { t: 'JM Financial Services market news, 19-Oct-2026 (provisions, cost of funds, segment growth, NSE price)', url: 'https://www.jmfinancialservices.in/market-news-and-insights/1737717' },
  prev: { t: 'Business Today results preview, 16-Oct-2026 (Kotak, JM Financial, Anand Rathi estimates; broker targets)', url: 'https://www.businesstoday.in/markets/stocks/story/yes-bank-q2-results-check-previews-key-expectations-concall-dates-time-fresh-price-targets-562125-2026-10-16' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closing price', url: 'https://www.screener.in/company/YESBANK/consolidated/' },
};

// GAM's Q2 estimate = the initiation's FY27E (30-Sep model, consolidated) less Q1FY27 actuals, the remaining three
// quarters split in proportion to average advances on the initiation's loan path (Jun-26 ₹2,85,118 cr compounding
// evenly to the FY27E Mar-27 ₹3,17,196 cr). Tax 24% (initiation FY27E).
const jun = 285118, mar = O.aum[0], q = (mar / jun) ** (1 / 3);
const ends = [jun, jun * q, jun * q * q, mar], avg = [0, 1, 2].map(i => (ends[i] + ends[i + 1]) / 2), sh2 = avg[0] / (avg[0] + avg[1] + avg[2]);
// Consolidated (Screener). Opex = Screener expenses less provisions (standalone provisions; YES Securities has none of note).
const q1 = { ii: 8054, ie: 5269, nii: 8054 - 5269, oi: 1870, prov: 394, pat: 1072, eps: 0.34, adv: jun, nim: 2.7, gnpa: 1.3, nnpa: 0.2 };
q1.opex = 3345 - q1.prov; q1.op = q1.nii + q1.oi - q1.opex;
const est = {
  ii: (O.interestIncome[0] - q1.ii) * sh2, ie: (O.interest[0] - q1.ie) * sh2, oi: (O.otherIncome[0] - q1.oi) * sh2,
  opex: (O.opex[0] - q1.opex) * sh2, prov: (O.provisions[0] - q1.prov) * sh2, adv: ends[1],
};
est.nii = est.ii - est.ie; est.op = est.nii + est.oi - est.opex; est.pat = (est.op - est.prov) * 0.76; est.eps = est.pat / sh;
const act = { ii: 8650, ie: 5830, nii: 8650 - 5830, oi: 1952, prov: 317, pat: 1084, eps: 0.35, adv: 309510, nim: 2.6, gnpa: 1.2, nnpa: 0.2 };
act.opex = 3406 - act.prov; act.op = act.nii + act.oi - act.opex;
const y = { nii: 7389 - 5093, oi: 1724, prov: 418, pat: 664, eps: 0.21, adv: 309510 / 1.237, nim: 2.5, gnpa: 1.6, nnpa: 0.3 };
y.opex = 3129 - y.prov; y.op = y.nii + y.oi - y.opex;
const cc = (p, a, b) => p * 4 / ((a + b) / 2) * 100;
est.cc = cc(est.prov, jun, est.adv); act.cc = cc(act.prov, jun, act.adv); q1.cc = cc(q1.prov, 273445, jun);
const cons = { nii: (2836.6 + 2817.5) / 2, op: (1777 + 1583.4) / 2, pat: (926.5 + 899.5) / 2 };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: cons.nii, y: y.nii, q: q1.nii, f: 'n0' },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oi, f: 'n0' },
    { k: `Operating expenses (₹ cr; GAM ${n0(est.opex)})`, a: act.opex, e: null, c: null, y: y.opex, q: q1.opex, f: 'n0' },
    { k: 'Operating profit / PPOP (₹ cr)', a: act.op, e: est.op, c: cons.op, y: y.op, q: q1.op, f: 'n0' },
    { k: `Provisions (₹ cr; GAM ${n0(est.prov)}, favourable)`, a: act.prov, e: null, c: null, y: y.prov, q: q1.prov, f: 'n0' },
    { k: 'PAT, reported (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
    { k: 'Net advances (₹ cr)', a: act.adv, e: est.adv, c: null, y: y.adv, q: jun, f: 'n0' },
    { k: 'NIM, reported (%)', a: act.nim, e: null, c: null, y: y.nim, q: q1.nim, f: 'n2', bp: true },
    { k: `Credit cost, prov. ÷ avg. loans (%; GAM ${est.cc.toFixed(2)})`, a: act.cc, e: null, c: null, y: null, q: q1.cc, f: 'n2', bp: true },
    { k: 'Gross NPA (%)', a: act.gnpa, e: null, c: null, y: y.gnpa, q: q1.gnpa, f: 'n2', bp: true },
    { k: 'Net NPA (%)', a: act.nnpa, e: null, c: null, y: y.nnpa, q: q1.nnpa, f: 'n2', bp: true },
  ],
  note: `GAM est. = initiation FY27E less Q1FY27 actuals, the remaining three quarters split by average advances on the initiation's loan path (Q2 share ${r1(sh2 * 100)}%; loans +${r1((q - 1) * 100)}% a quarter to ₹${n0(mar)} cr at Mar-27); PAT at 24% tax. P&L rows are consolidated (Screener; opex = expenses less provisions); standalone PAT ₹1,080 cr, PPOP ₹1,678 cr, NII ₹2,822 cr. Opex ${r1((act.opex / est.opex - 1) * 100)}% vs our path; provisions ${Math.abs(r1((act.prov / est.prov - 1) * 100))}% below (favourable; ₹395 cr security-receipt gains in Q2). Advances include ~₹15,000-18,000 cr of foreign-currency loans funded by FCNR(B) deposits (ex these +17.6% YoY, +3.2% QoQ). Reported PAT excludes the Supreme Court AT1 judgment: pro forma Q2 loss ₹5,217 cr. Consensus = average of Kotak and JM Financial previews (standalone; Anand Rathi's internally inconsistent figures excluded).`,
  src: [SRC.pr, SRC.scr, SRC.jm, SRC.prev],
};

// Operating metrics. The page's two-column tables are headed for verticals/geographies (TCS layout); here the rows
// are loan and deposit segments with plain YoY growth (QoQ where disclosed), labelled in the row.
const ops = {
  verticals: [
    ['Loans: total', 8.6, 23.7], ['Loans: total ex FCNR(B)-linked FCTL', 3.2, 17.6], ['Loans: retail', null, 8.7],
    ['Loans: commercial banking', null, 20.2], ['Loans: corporate & institutional', null, 31.4], ['Retail disbursements', null, 35.0],
  ],
  geos: [
    ['Deposits: total', 12.2, 19.5], ['Deposits: retail & branch-led', null, 20.9], ['Deposits: CASA', null, 6.5],
    ['Core fee income', null, 15.5], ['Non-interest income (standalone)', 4.7, 14.4], ['Operating profit (standalone)', -1.5, 29.4],
  ],
  kpis: [
    ['NIM (%)', '2.6', '2.7', 'FCNR(B)-funded loans dilute; Q3 guided similar, Q4 positive bias'],
    ['Cost of funds / deposits (%)', '5.7 / 5.5', '–', 'CASA ratio 30.0% (32.7% at Jun-26)'],
    ['FCNR(B) deposits raised (₹ cr)', '18,575', '–', 'Under the RBI concessional swap window'],
    ['Cost-to-income (%)', '64.3', '62.8', 'Q2FY26: 67.1%'],
    ['Gross slippages (₹ cr / annualised %)', '1,035 / 1.3', '–', 'Q2FY26: ₹1,248 cr / 2.0%'],
    ['PCR excl. / incl. technical write-offs (%)', '80.5 / 92.7', '81.7', 'GNPA ₹3,875 cr, NNPA ₹584 cr'],
    ['Security-receipt gains (₹ cr)', '395', '86', 'FY27 guidance ₹800-1,000 cr'],
    ['CET1 reported / pro forma AT1 (%)', '13.7 / 11.4', '14.0', 'Total CAR 14.5% either way'],
    ['Net worth reported / pro forma (₹ cr)', '53,268 / 46,970', '–', '−₹6,298 cr if the AT1 principal is reinstated'],
    ['RoA / RoE, annualised (%)', '0.9 / 8.2', '–', 'Pro forma RoA −4.3% in Q2'],
    ['LCR, quarterly average (%)', '131.4', '–', ''],
  ],
  src: [SRC.pr, SRC.bt, SRC.jm, SRC.sov],
};

// Quotes: the bank's own words from its results filing; call remarks as reported (paraphrase is marked as such).
const quotes = [
  ['Yes Bank, results filing', 'Pending completion of this assessment, no impact arising from the judgment has been recognized in the reported Q2 FY27 financial results.', 'pr'],
  ['Yes Bank, results filing', 'The Bank respects the judgment and is currently examining the ruling in detail (as reported).', 'pr'],
  ['Niranjan Banodkar, CFO (call, as reported)', 'No immediate need to raise fresh capital; the bank has several options, including deferred tax assets, to absorb the impact while keeping its growth plans.', 'call'],
  ['Niranjan Banodkar, CFO (call, as reported)', 'Reinstating the principal moves the amount from reserves to borrowings, with no immediate cash outflow; the accounting treatment is not yet final.', 'call'],
  ['Management (call notes)', 'Q3 margins similar to Q2 with a marginal negative bias; a high-single-digit basis-point benefit in Q4 from repricing from November and ₹8,000 cr of RIDF run-down in H2.', 'sov'],
  ['Management (call notes)', 'The bank can grow about 11% without consuming capital; 15% risk-weighted-asset growth would cost 30-40 bp of CET1.', 'sov'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = 30-Sep initiation model (public/frozen), new = this build. EPS on the model share count.
const ppop = X => X.nii.map((v, i) => v + X.otherIncome[i] - X.opex[i]);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Net interest income (₹ cr)', old: O.nii, neu: F.nii, f: 'n0' },
    { k: 'Operating profit / PPOP (₹ cr)', old: ppop(O), neu: ppop(F), f: 'n0' },
    { k: 'Provisions (₹ cr)', old: O.provisions, neu: F.provisions, f: 'n0' },
    { k: 'PAT (₹ cr)', old: O.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: O.pat.map(p => p / sh), neu: F.pat.map(p => p / sh), f: 'n2' },
    { k: 'Book value per share (₹)', old: O.bvps, neu: F.bvps, f: 'n1' },
  ],
  drivers: [
    ['Loan growth (%)', O.aumGrowth, F.aumGrowth],
    ['Yield on advances, all interest (%)', O.yieldOnAum, F.yieldOnAum],
    ['Cost of funds (%)', O.costOfFunds, F.costOfFunds],
    ['Credit cost (% of loans)', O.creditCost, F.creditCost],
    ['Net worth (₹ \'000 cr)', O.netWorth.map(v => r1(v / 1000)), F.netWorth.map(v => r1(v / 1000))],
    ['RoE (%)', O.roe.map(r1), F.roe.map(r1)],
  ],
};

const chg = F.pat.map((p, i) => (p / O.pat[i] - 1) * 100);
const bchg = F.bvps.map((b, i) => (b / O.bvps[i] - 1) * 100);
const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'YESBANK', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-17', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Clean quarter, but the AT1 verdict takes ₹2 a share of book. Target cut to ₹${V.tp}, ${rating} retained`,
  verdict: `In line on profit, light on operations: PAT ₹${n0(act.pat)} cr was ${Math.abs(r1((act.pat / est.pat - 1) * 100))}% below our path (PPOP ${Math.abs(Math.round((act.op / est.op - 1) * 100))}% below, provisions lower) and ~19% above the street. But the Supreme Court's 15-Oct ruling reinstates ₹8,415 cr of AT1 bonds: pro forma net worth −₹6,298 cr and CET1 11.4%. We book it, cut FY28-29E EPS by ${Math.abs(r1(chg[1]))}-${Math.abs(r1(chg[2]))}% and book value by ~${Math.abs(Math.round(bchg[1]))}%. Target ₹${V.tp} (was ₹${prev.tp}); at ₹${M.price.last} the stock has fallen 19% since initiation and the upside is ${Math.round(V.upside)}%: ${rating}.`,
  takeaways: [
    `Earnings ahead: consolidated PAT ₹${n0(act.pat)} cr (+63% YoY, +1% QoQ) vs our ₹${n0(est.pat)} cr and the Kotak/JM average of ₹${n0(cons.pat)} cr. NII ₹${n0(act.nii)} cr (+23% YoY) was in line; provisions ₹${act.prov} cr (−24% YoY) helped by ₹395 cr of security-receipt gains; slippages fell to 1.3% annualised, GNPA 1.2% / NNPA 0.2%.`,
    `Growth borrowed from the FCNR window: advances +23.7% YoY (+8.6% QoQ) to ₹${n0(act.adv)} cr, but ex FCNR(B)-linked foreign-currency loans +17.6% / +3.2%. NIM slipped 10bp to 2.6%, CASA ratio fell to 30.0%, and retail loans grew only 8.7% while corporate grew 31.4%.`,
    'The AT1 judgment (15-Oct) is the real news: the 2020 write-down of ₹8,415 cr of AT1 bonds stays quashed. Not booked in Q2 (auditors qualified the review); pro forma net worth ₹46,970 cr (−₹6,298 cr), CET1 11.4% (13.7% reported), Q2 loss ₹5,217 cr. Coupon arrears are not quantified.',
    `What changed: we book the ₹6,298 cr reduction in FY27E book, cut loan growth to 14% for FY28-29E (capital now binds), add 5bp to cost of funds and trim yields; lower FY27E credit cost lifts FY27E PAT ${r1(chg[0])}%. Method and multiple kept (1.6x Sep-28E P/B); target ₹${V.tp} from ₹${prev.tp}.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was a slow, steady re-rating of a rebuilt bank: NIM climbing toward 3%, credit cost normalising as security-receipt gains fade, and ROA reaching ~1%. The operating quarter mostly fits it: profit held up on asset quality, fees grew 15.5% and cost-to-income is falling over the year. The margin did not: FCNR(B) money and corporate lending pushed growth to 24% at a 2.6% NIM, below the 2.8% we expected for FY27.',
    'We flagged the AT1 case as the main unquantified risk (CARE: 2.5-3 points of CET1 if adverse). It went against the bank: CET1 drops ~230bp to 11.4% pro forma, book per share falls ~₹2, and the CFO\'s "four quarters of growth" capital cushion is gone. Management says no immediate raise and points to the deferred tax asset; we agree a raise is not imminent at ~11% growth, but 15%+ growth would need equity within two years. We therefore cut FY28-29E loan growth to 14% rather than assume dilution.',
    `Net effect: FY27E PAT rises ${r1(chg[0])}% (lower credit cost and tax), FY28-29E PAT falls ${Math.abs(r1(chg[1]))}% / ${Math.abs(r1(chg[2]))}% (higher funding cost on the reinstated bonds and a thinner equity base, slower growth). Sep-28E book per share is ~${Math.abs(Math.round((bchg[1] + bchg[2]) / 2))}% lower, which drives the target. Coupon arrears for 2020-26, if payable (~9% a year on ₹8,415 cr), would take a further ~₹1.2 a share of book and are the key open question.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${pb.metric.toFixed(1)}`, r1(pb.value)],
      ['Justified P/B (cross-check)', `${jpb.mult.toFixed(2)}x Sep-27E BVPS ₹${jpb.metric.toFixed(1)}; Ke ${r1(V.ke)}%`, r1(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to ${V.sustainableRoe}%`, r1(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}`, r1(pe.value)],
    ],
    text: `Method and multiple unchanged (1.6x Sep-28E P/B: own forward P/B median since Apr-2022 × the bank set's move, as at initiation); only book value changes. Target ₹${V.tp} (was ₹${prev.tp}), ${Math.round(V.upside)}% above the 19-Oct-2026 close of ₹${M.price.last}; the stock fell 14.5% on 15-Oct (the ruling) and closed at ₹17.50 before results. The cross-checks (justified P/B, residual income at ROE ~9-10% vs Ke 13.4%) sit far below, and every broker is below us: pre-results targets ran ₹17-22 (Morgan Stanley 17, Citi 17.50, Kotak 19, Anand Rathi 19, JM Financial 22) and ICICI Securities cut to ₹17 after results. Our target assumes the market pays the historical-median multiple for a bank earning below its cost of equity; GAM Research should weigh that against the street.`,
    scen: [['Bear', SC.bear.tp, '1.15x: growth stalls on capital, coupon arrears payable, funding stays dear'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '1.8x: SMBC funding and franchise lift NIM to 3%+, DTA rebuilds CET1']],
  },
  risks: [
    'AT1 consequences not yet final: accounting treatment, coupon arrears since 2020, and any RBI capital action; a large arrears claim would cut book further.',
    'Capital: pro forma CET1 11.4% leaves little room; an equity raise below book would dilute per-share value (₹16,000 cr enabling resolution in place).',
    'Margin: FCNR(B)-funded loans and corporate mix keep NIM at ~2.6%; the guided Q4 repricing benefit may not come through.',
    'Credit: security-receipt gains (₹395 cr in Q2) flatter provisions; retail credit cost and the ECL transition from Apr-2027.',
    'Upside risk: SMBC (24.9%) deepens its role or supports capital; faster DTA use rebuilds CET1.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 19-Oct-2026: the 15-Oct-2026 Supreme Court judgment, the 17-Oct-2026 results, press release and earnings call (as reported), results-day news and broker views, and the 19-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`YESBANK Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est OP ${Math.round(est.op)} vs ${act.op}; NII ${Math.round(est.nii)} vs ${act.nii}; prov ${Math.round(est.prov)} vs ${act.prov}; PAT chg ${chg.map(r1)}; BV chg ${bchg.map(r1)}`);

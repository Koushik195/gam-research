// Jammu & Kashmir Bank Q2FY27 (Jul-Sep 2026; financial year to 31 March) results update, dated 23-Oct-2026: the trading
// day after the Thursday 22-Oct-2026 results (board meeting and results during market hours, earnings call the same
// afternoon). Writes data/raw/J&KBANK/research/updates/Q2FY27.json, read by public/update.html. New estimates, target
// and scenarios come from data/models/J&KBANK.json; the old (initiation) estimates from public/frozen/J&KBANK.json (the
// 30-Sep-2026 model) and history.json. Usage: node src/model.js "J&KBANK" && node "tools/authoring/J&KBANK.update-Q2FY27.js" && node src/model.js "J&KBANK"
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'J&KBANK';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-23';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (FZ.meta.asOf !== '2026-09-30') throw new Error(`public/frozen/${SYM}.json is not the 30-Sep-2026 initiation`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, O = FZ.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a - b) / Math.abs(b) * 100;
const sg = v => (v >= 0 ? '+' : '−') + Math.abs(r1(v));
const PX22 = 135.08; // 22-Oct-2026 close (Screener daily series); 23-Oct close = M.price.last

// Sources (all public by the 23-Oct-2026 close). The results were approved and filed on 22-Oct-2026 (results-day news
// from 13:44 IST); the call was held the same afternoon (transcript filed 27-Oct-2026, cited by the call date).
const SRC = {
  ppt: { t: 'J&K Bank investor presentation, quarter and half year ended 30-Sep-2026, filed with NSE/BSE 22-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=50f094bc-2042-4a11-817b-bc7bdf13ab3a.pdf' },
  call: { t: 'J&K Bank Q2FY27 earnings call, 22-Oct-2026 (hosted by Emkay Global; transcript filed with NSE/BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=36dee2ae-f56a-4670-8a67-cdff652eb791.pdf' },
  fpj: { t: 'Free Press Journal, 22-Oct-2026 13:44 IST (consolidated results filed with the exchanges)', url: 'https://www.freepressjournal.in/business/jk-banks-q2-consolidated-net-profit-rises-106-to-54730-crore-total-income-up-significantly' },
  emkay: { t: 'Emkay Global, "JKBK Q2FY27 Result Update" (Not Rated), 23-Oct-2026, as summarised by InvestmentGuruIndia (11:38 IST)', url: 'https://investmentguruindia.com/newsdetail/not-rated-jammu-and-kashmir-bank-ltd-for-the-target-rs-na-by-emkay-global-financial-services-ltd692776' },
  eq: { t: 'Equentis, 23-Oct-2026 ("Jammu & Kashmir Bank shares nosedive 14% after Q2 results")', url: 'https://www.equentis.com/blog/jammu-kashmir-bank-shares-nosedive-14-after-q2-results-check-pat-revenue-and-key-details/' },
  ar: { t: 'Anand Rathi Q1FY27 result update, 29-Jul-2026 (BUY, target ₹218 at 1.1x FY28E book), as listed on DSIJ', url: 'https://insights.dsij.in/markets/reports/report-details/the-jammu-kashmir-bank-ltd/44818' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closing price (22-Oct-2026 ₹135.08, 23-Oct-2026 ₹113.09)', url: 'https://www.screener.in/company/J&KBANK/consolidated/' },
};

// GAM's Q2 estimate = the initiation's FY27E (30-Sep model, consolidated) less Q1FY27 actuals (standalone, as reported; the
// subsidiary moves FY26 lines by under 0.5%), the remaining three quarters split in proportion to average net advances on
// the initiation's loan path (Jun-26 net advances ₹1,28,183 cr compounding evenly to the FY27E Mar-27 ₹1,43,490 cr). PAT at
// the initiation's FY27E PAT/PBT (26% tax).
const jun = 128183.11, mar = O.aum[0], q = (mar / jun) ** (1 / 3);
const ends = [jun, jun * q, jun * q * q, mar], avg = [0, 1, 2].map(i => (ends[i] + ends[i + 1]) / 2), sh2 = avg[0] / (avg[0] + avg[1] + avg[2]);
const mk = o => { o.nii = o.ii - o.ie; o.ppop = o.nii + o.oi - o.opex; if (o.pbt == null) o.pbt = o.ppop - o.prov; return o; };
// Standalone P&L from the presentation (p6, p9): provisions = provisions and contingencies excluding tax.
const q1 = mk({ ii: 3546.00, ie: 2048.88, oi: 214.02, opex: 1007.86, prov: 84.04, pat: 424.18 });
const act = mk({ ii: 3727.09, ie: 2224.78, oi: 314.90, opex: 1028.07, prov: 72.34, pat: 546.36 });
const y = mk({ ii: 3291.82, ie: 1857.83, oi: 153.76, opex: 965.13, prov: -10.93, pat: 494.11 });
[q1, act, y].forEach(o => { o.eps = o.pat / sh; });
const est = mk({ ii: (O.interestIncome[0] - q1.ii) * sh2, ie: (O.interest[0] - q1.ie) * sh2, oi: (O.otherIncome[0] - q1.oi) * sh2, opex: (O.opex[0] - q1.opex) * sh2, prov: (O.provisions[0] - q1.prov) * sh2 });
est.pat = est.pbt * O.pat[0] / O.pbt[0]; est.eps = est.pat / sh; est.adv = ends[1];
const sepAdv = 131234.13;
const row = (k, key, f = 'n0', x = {}) => ({ k, a: act[key], e: est[key], c: null, y: y[key], q: q1[key], f, ...x });
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    row('Interest earned (₹ cr)', 'ii'),
    row('Interest expended (₹ cr)', 'ie', 'n0', { lowerBetter: true }),
    row('Net interest income (₹ cr)', 'nii'),
    row('Other income (₹ cr)', 'oi'),
    row('Operating expenses (₹ cr)', 'opex'),
    row('Operating profit / PPOP (₹ cr)', 'ppop'),
    row('Provisions ex tax (₹ cr)', 'prov'),
    row('Profit before tax (₹ cr)', 'pbt'),
    row('Net profit (₹ cr)', 'pat'),
    row('EPS (₹, quarterly)', 'eps', 'n2'),
    { k: 'Net profit, consolidated (₹ cr)', a: 553, e: null, c: null, y: 495, q: 429, f: 'n0' },
    { k: 'Net advances (₹ cr)', a: sepAdv, e: est.adv, c: null, y: 105153.30, q: jun, f: 'n0' },
    { k: 'Deposits (₹ cr)', a: 176795.93, e: null, c: null, y: 152030.16, q: 173420.33, f: 'n0' },
    { k: 'NIM, reported (%)', a: 3.17, e: null, c: null, y: 3.56, q: 3.28, f: 'n2', bp: true },
    { k: 'Cost of deposits (%)', a: 4.85, e: null, c: null, y: 4.86, q: 4.74, f: 'n2', bp: true },
    { k: 'Cost-to-income (%)', a: 56.57, e: null, c: null, y: 60.79, q: 58.90, f: 'n2', bp: true },
    { k: 'Gross NPA (%)', a: 2.23, e: null, c: null, y: 3.32, q: 2.37, f: 'n2', bp: true },
    { k: 'Net NPA (%)', a: 0.51, e: null, c: null, y: 0.76, q: 0.60, f: 'n2', bp: true },
    { k: 'RoA, annualised (%)', a: 1.07, e: null, c: null, y: 1.16, q: 0.87, f: 'n2', bp: true },
  ],
  note: `Standalone, as reported. GAM est. = initiation FY27E (consolidated) less Q1FY27 actuals, the remaining three quarters split by average net advances on the initiation's loan path (Q2 share ${r1(sh2 * 100)}%; +${r1((q - 1) * 100)}% a quarter to ₹${n0(mar)} cr at Mar-27); PAT at the initiation's 26% tax. EPS on ${r1(sh)} cr shares. Consolidated net profit (incl. the associate J&K Grameen Bank) from Screener.in; consolidated EPS ₹5.02 (Q1 ₹3.89). Q2 other income includes ₹92 cr of treasury gains (bonds and revaluation of unlisted shares; Q2FY26: a ₹63 cr loss) and only ₹25 cr of written-off recoveries. Q2FY26 provisions were a ₹11 cr write-back. No pre-results consensus poll or broker preview was found.`,
  src: [SRC.ppt, SRC.fpj, SRC.scr],
};
// Operating metrics from the presentation's ₹ cr values (Sep-25, Jun-26, Sep-26): loan book by sector (p22), deposits (p23),
// interest and fee lines (p7-9).
const g = (a, qq, yy) => [r1(pct(a, qq)), r1(pct(a, yy))];
const ops = {
  verticalsHead: 'Gross advances by sector', geosHead: 'Deposits, income and costs', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    ['Gross advances (total)', ...g(133551, 130503, 107943)], ['Personal loans (housing, auto, other)', ...g(45486, 44084, 41372)],
    ['Agriculture', ...g(14388, 13369, 11793)], ['Trade & services', ...g(22846, 23195, 23017)], ['Manufacturing', ...g(7952, 8054, 6340)],
    ['Infrastructure', ...g(12330, 12677, 9985)], ['Financial markets (NBFCs etc.)', ...g(25310, 24378, 11729)], ['Others', ...g(5241, 4746, 3706)],
  ],
  geos: [
    ['Deposits: total', ...g(176796, 173420, 152030)], ['Deposits: current', ...g(16410, 16111, 14648)], ['Deposits: savings', ...g(57797, 56833, 55126)],
    ['Deposits: term', ...g(102589, 100476, 82256)], ['Interest on advances', ...g(2812, 2685, 2391)], ['Interest on investments', ...g(764, 722, 767)],
    ['Interest on deposits (cost)', ...g(2112, 1957, 1793)], ['Commission and insurance fees', ...g(47 + 27, 47 + 21, 38 + 23)], ['Operating profit', ...g(789.14, 703.28, 622.62)],
  ],
  kpis: [
    ['NIM, reported (%)', '3.17', '3.28', '−39bp YoY; H1 3.22% vs FY26 3.60%. No number guided: "considerable improvement" from Q3 (repo hike passed on, bulk deposits shed)'],
    ['Yield on advances / cost of deposits (%)', '8.55 / 4.85', '8.56 / 4.74', '65% of loans repo-linked (31% MCLR): the October +25bp hike was passed on the same day'],
    ['CASA ratio / CD ratio (%)', '41.97 / 74.2', '42.06 / 73.9', 'CASA 45.89% a year ago; term deposits +25% YoY; FY27 guide: CASA 42%+, deposits +12%+'],
    ['Loan mix: retail, agri & MSME / corporate (%)', '66.8 / 33.2', '66.0 / 34.0', 'All of the Q2 increase was RAM; retail yield ~10%, agri ~9.5%, rest-of-India corporate ~7.2%'],
    ['Cost-to-income (%)', '56.57', '58.90', 'Opex +2% QoQ, staff cost ₹648 cr flat; MD: staff cost flat to lower in H2'],
    ['Gross slippages (₹ cr)', '104', '130', 'Annualised 0.35% of advances (0.89% a year ago); H1 ₹234 cr vs ₹511 cr; upgrades + recoveries ₹117 cr; write-offs ₹92 cr'],
    ['GNPA / NNPA / PCR (%)', '2.23 / 0.51 / 91.8', '2.37 / 0.60 / 90.5', 'GNPA ₹2,983 cr; FY27 guide: GNPA below 2%'],
    ['SMA-1 + SMA-2 / total SMA (% of std. adv.)', '5.0 / 10.8', '7.0 / 14.4 (Sep-25)', 'SMA-2 ₹3,477 cr; restructured standard book ₹1,675 cr (1.3% of advances)'],
    ['CRAR / CET1 (%)', '16.57 / 13.88', '16.67 / 13.91', 'Plan: ₹1,000 cr equity (was ₹750 cr) and ₹500 cr Tier-II debt; debt in Q3, equity "at an opportune time"'],
    ['RoA / RoE, annualised (%)', '1.07 / 13.68', '0.87 / 11.11', 'FY27 guide "1.20 plus" (H2 ~1.4%): written-off recoveries, a special OTS scheme, PNB MetLife stake gain (~₹100 cr, Q3)'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['The revised guidance for FY 2026-27 would be credit growth of 14% plus, deposit growth of 12% plus, CASA to be 42% plus. There should be a considerable improvement in NIM, ROA to be around 1.20% and GNPA to be below 2%.'],
  ['So all these things put together, I am 100% sure the NIM is going to go up. I\'m not predicting a number, but it is going to go up substantially.'],
  ['We had been resorting to some high-cost deposits, which we have shed now, and we are no longer required to take any high-cost deposits going forward.'],
  ['This quarter recovery from TWO is only INR 25 crores.'],
  ['And that will definitely help me post a 1.40% ROA for the second half. It may be better than that.'],
  ['I already mentioned based on the assessment that we have done so far, our ECL hit will not be more than the average industry hit. It will be less than that.'],
  ['If you ask me the quantum, I can mention that it is going to be INR 1,000 crores of equity and INR 500 crores of debt.'],
].map(([text]) => ({ who: 'Amitava Chatterjee, MD & CEO', text, src: SRC.call.t }));

// Change in estimates: old = 30-Sep initiation model (public/frozen), new = this build. EPS = the engine's EPS.
const ppop = X => X.nii.map((v, i) => v + X.otherIncome[i] - X.opex[i]);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Net interest income (₹ cr)', old: O.nii, neu: F.nii, f: 'n0' },
    { k: 'Operating profit / PPOP (₹ cr)', old: ppop(O), neu: ppop(F), f: 'n0' },
    { k: 'Provisions (₹ cr)', old: O.provisions, neu: F.provisions, f: 'n0' },
    { k: 'PAT (₹ cr)', old: O.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: O.eps, neu: F.eps, f: 'n1' },
    { k: 'Book value per share (₹)', old: O.bvps, neu: F.bvps, f: 'n0' },
    { k: 'NII ÷ avg. net advances (%)', old: O.nim, neu: F.nim, f: 'n2', bp: true },
    { k: 'Yield on advances, our basis (%)', old: O.yieldOnAum, neu: F.yieldOnAum, f: 'n2', bp: true },
    { k: 'Cost of funds, our basis (%)', old: O.costOfFunds, neu: F.costOfFunds, f: 'n2', bp: true },
    { k: 'Opex ÷ avg. net advances (%)', old: O.opexPct, neu: F.opexPct, f: 'n2', bp: true },
  ],
  drivers: [
    ['Loan growth (%)', O.aumGrowth, F.aumGrowth],
    ['Credit cost (bp of advances)', O.creditCost.map(v => Math.round(v * 100)), F.creditCost.map(v => Math.round(v * 100))],
    ['Other income (₹ cr)', O.otherIncome, F.otherIncome],
    ['RoE (%)', O.roe.map(r1), F.roe.map(r1)],
  ],
};
const chgs = F.pat.map((p, i) => pct(p, O.pat[i])), chgTxt = chgs.map(c => `${sg(c)}%`).join(' / ');
const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const opb = FZ.forecast.dcf.blend.methods.find(m => m.key === 'pb');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const px = M.price.last, day = pct(px, PX22), sinceInit = pct(px, prev.price);
const h2pat = F.pat[0] - 429 - 553; // FY27E (consolidated) less H1 consolidated PAT (Screener)
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-22', price: px, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Funding costs squeeze the margin again (NIM 3.17%); asset quality keeps improving. EPS cut 4-8%, target ₹${n0(V.tp)}; after a 16% fall, ${rating}`,
  verdict: `A miss where it matters: net interest income ${r1(Math.abs(pct(act.nii, est.nii)))}% below our path as funding costs rose again, with treasury gains and low provisions making up part of it; PAT ₹${n0(act.pat)} cr was ${r1(Math.abs(pct(act.pat, est.pat)))}% short. We cut FY27-29E EPS by ${chgTxt.replace(/[+−]/g, '')} and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). The stock fell ${r1(Math.abs(day))}% on 23-Oct to ₹${px}, ${r1(Math.abs(sinceInit))}% below our initiation price, and now sits at our ${pb.mult}x Sep-28E book: upside ${sg(V.upside)}%, so the rule moves us to ${rating} from ${prev.rating}.`,
  takeaways: [
    `Margin miss: NII ₹${n0(act.nii)} cr (+${r1(pct(act.nii, y.nii))}% YoY, +${r1(pct(act.nii, q1.nii))}% QoQ) on loans +25% YoY, ${r1(Math.abs(pct(act.nii, est.nii)))}% below our path. Interest expended rose ${r1(pct(act.ie, q1.ie))}% QoQ (cost of deposits 4.85%, +11bp; Q1's CASA outflow now sits in term deposits) while the yield on advances stayed at 8.55%; NIM 3.17% (−11bp QoQ, −39bp YoY).`,
    `Below NII, help from one-offs and a low credit cost: other income ₹${n0(act.oi)} cr (+${Math.round(pct(act.oi, y.oi))}% YoY, incl. ₹92 cr of treasury gains; written-off recoveries only ₹25 cr), opex +2% QoQ, provisions ₹${n0(act.prov)} cr. PAT ₹${n0(act.pat)} cr (+${r1(pct(act.pat, y.pat))}% YoY, +${r1(pct(act.pat, q1.pat))}% QoQ) against our ₹${n0(est.pat)} cr; RoA 1.07%.`,
    `Growth slowed by choice: net advances +${r1(pct(sepAdv, jun))}% QoQ, all of it retail, agriculture and MSME (agri +7.6% QoQ) as corporate loans ran off; deposits +1.9% QoQ, CASA 42.0% (45.9% a year ago). Asset quality kept improving: gross slippages ₹104 cr (0.35% annualised), GNPA 2.23%, NNPA 0.51%, PCR 91.8%. FY27 guidance reset: loans +14%+, deposits +12%+, CASA 42%+, RoA "1.20 plus", GNPA below 2%. The ECL transition number comes in December.`,
    `What changed: cost of funds +20-25bp, yield +5-15bp, FY27E loan growth 16% (was 17%), other income +₹200 cr in FY27E (PNB MetLife stake gain) and +₹50 cr a year after, FY27E credit cost 0.25% (was 0.30%). PAT ${chgTxt}; P/B 0.6x on Sep-28E book kept. Target ₹${n0(V.tp)} (${sg(pct(V.tp, prev.tp))}%); the price fell more than our value did.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation case for SELL was that the FY23-26 profit recovery rested on near-zero credit costs and written-off recoveries, that the margin was falling as low-yield corporate growth was funded with dearer deposits, and that ECL from April 2027 would end the provision holiday; at ₹${prev.price} the stock was ~0.73x our Sep-28E book against a rule-based 0.6x. Q2 confirms the margin leg: NII grew ${r1(pct(act.nii, y.nii))}% on loans up 25%, and our cost of funds (4.94% annualised) is ~30bp above what we assumed for the year. The credit leg is better than we feared for now: slippages halved, and recoveries and upgrades exceed new bad loans.`,
    `We take the funding cost up to 4.85% for FY27-28E (was 4.65% / 4.6%) and add only 5-15bp to the yield for the repo pass-through and the retail mix: management promises a "substantial" margin recovery but would not give a number, and the rate cycle that lifts loan yields will also reprice term deposits (58% of deposits). Other income goes up (₹1,250 cr in FY27E incl. the PNB MetLife gain; H1 ₹535 cr), opex slightly up, FY27E credit cost down to 0.25%. FY27E PAT ₹${n0(F.pat[0])} cr implies ₹${n0(h2pat)} cr in H2 (H1 ₹982 cr, consolidated), RoA ${r1(F.roa[0])}% against the "1.20 plus" guided. FY28E PAT ₹${n0(F.pat[1])} cr (${sg(chgs[1])}%) carries ECL-era credit cost of 0.45%; RoE ${r1(F.roe[1])}%.`,
    `Why ${rating} and not BUY: the move is the market's, not ours. The stock fell ${r1(Math.abs(day))}% on 23-Oct (₹${PX22} to ₹${px}) on the margin miss and the undisclosed ECL hit, and now trades at ${(px / pb.metric).toFixed(2)}x our Sep-28E book, close to the ${pb.mult}x we pay. Our target is ${r1(Math.abs(V.upside))}% below the price, inside the HOLD band. Two things would change the call: the ECL transition number (due in December; we assume ₹1,500 cr against reserves) and whether the margin actually turns in Q3.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)} (was ₹${r1(opb.metric)})`, Math.round(pb.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['Justified P/B (cross-check)', `${jpb.mult.toFixed(2)}x Sep-27E BVPS ₹${n0(jpb.metric)}; Ke ${r1(V.ke)}%`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to ${V.sustainableRoe}%`, Math.round(ri.value)],
    ],
    text: `Method and multiple unchanged: ${pb.mult}x P/B on Sep-28E book (J&K Bank's own one-year-forward P/B median since Apr-2021 × the PSU-bank set's re-rating; derivation in the initiation). Three weeks on, the quarter changes the earnings path and book, not the evidence for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(Math.abs(V.upside))}% below the 23-Oct-2026 close of ₹${px} (${sg(day)}% on the day from ₹${PX22}; ${sg(sinceInit)}% since initiation). The P/E cross-check (₹${Math.round(pe.value)}) agrees; justified P/B (₹${Math.round(jpb.value)}) and residual income (₹${Math.round(ri.value)}) capitalise a 12-13% ROE for longer and are the case for owning the stock. The street pays more: Anand Rathi's last note (29-Jul, BUY) values the bank at 1.1x FY28E book (₹218); Emkay's Q2 note (23-Oct) is not rated. Our 0.6x is anchored on a 2021-26 median that includes the low-return years.`,
    scen: [['Bear', SC.bear.tp, '0.45x: a security shock or Valley slowdown lifts slippages; funding stays dear; ECL steady-state credit cost ~0.65-0.8%'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '0.75x: NIM back to ~3.5% as promised, CASA toward 45%, written-off recoveries continue, ECL at the low end']],
  },
  risks: [
    'Upside: the margin recovers as management says (65% repo-linked book repriced, high-cost deposits gone) and recoveries and the special OTS scheme deliver the guided ~1.4% RoA in H2; the street values the bank at ~1.1x book against our 0.6x.',
    'ECL: the transition hit is not yet disclosed (board in December; "below the industry average", ~₹300 cr buffer). Total SMA is 10.8% of standard advances; a hit above our ₹1,500 cr cuts book value.',
    'Funding: CASA fell to 42% from 46% a year ago and term deposits grew 25%; in a hiking cycle deposits reprice with a lag, which could cap the promised margin recovery.',
    'Capital: a ₹1,000 cr equity raise (the government "might dilute") near book value barely moves BVPS but lowers EPS and ROE; timing is open.',
    'Region: 84% of deposits and 63% of loans are in J&K and Ladakh; the 2025 Pahalgam attack slowed the region for nearly a year (MD).',
  ],
  estimates,
  keyFinNote: 'Lender layout, consolidated (Screener.in): Revenue = interest earned; "EBITDA" is the engine\'s proxy (net interest income less operating costs and provisions, before depreciation, other income and tax), not a bank metric.',
  asOfNote: 'Written with information public by the close on 23-Oct-2026: the 22-Oct-2026 results and investor presentation, the 22-Oct earnings call, results-day and 23-Oct news, Emkay\'s 23-Oct result note (as summarised online), and the 23-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; NII ${Math.round(est.nii)} vs ${Math.round(act.nii)}; OI ${Math.round(est.oi)} vs ${act.oi}; opex ${Math.round(est.opex)} vs ${act.opex}; prov ${Math.round(est.prov)} vs ${act.prov}; PBT ${Math.round(est.pbt)} vs ${Math.round(act.pbt)}; adv ${Math.round(est.adv)} vs ${sepAdv}; PAT chg ${chgTxt}; H2 PAT ${Math.round(h2pat)}`);

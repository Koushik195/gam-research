// City Union Bank Q2FY27 results update (dated 29-Oct-2026, the trading day after the Wednesday 28-Oct-2026 results;
// the board approved the results and the earnings call was held the same evening). Writes
// data/raw/CUB/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come from
// data/models/CUB.json; the old (initiation) estimates from public/frozen/CUB.json (the 30-Sep-2026 model) and history.json.
// Usage: node src/model.js CUB && node tools/authoring/CUB.update-Q2FY27.js && node src/model.js CUB
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CUB', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CUB.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'CUB.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`CUB model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (FZ.meta.asOf !== '2026-09-30') throw new Error('public/frozen/CUB.json is not the 30-Sep-2026 initiation');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, O = FZ.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;
const sg = v => (v >= 0 ? '+' : '−') + Math.abs(r1(v));

// Sources (all public by the 29-Oct-2026 close).
const SRC = {
  ppt: { t: 'City Union Bank investor presentation, Q2 & H1 FY2027, filed with NSE/BSE 28-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=7c7e20ee-4680-478a-a0c7-85b2c8a278a0.pdf' },
  call: { t: 'City Union Bank Q2FY27 earnings call, 28-Oct-2026 (hosted by Ambit Capital; transcript filed with NSE/BSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=8c792284-50bd-4689-850d-aea134b4804d.pdf' },
  scr: { t: 'Screener.in quarterly results (standalone; CUB has no subsidiaries) and daily closing price (28-Oct-2026 ₹215.00, 29-Oct-2026 ₹226.90)', url: 'https://www.screener.in/company/CUB/' },
};

// GAM's Q2 estimate = the initiation's FY27E (30-Sep model) less Q1FY27 actuals, the remaining three quarters split in
// proportion to average net advances on the initiation's loan path (Jun-26 net advances ₹66,881 cr compounding evenly to
// the FY27E Mar-27 ₹78,391 cr). PAT at the initiation's 23% tax rate.
const jun = 66881, mar = O.aum[0], q = (mar / jun) ** (1 / 3);
const ends = [jun, jun * q, jun * q * q, mar], avg = [0, 1, 2].map(i => (ends[i] + ends[i + 1]) / 2), sh2 = avg[0] / (avg[0] + avg[1] + avg[2]);
const mk = o => { o.nii = o.ii - o.ie; o.ppop = o.nii + o.oi - o.opex; if (o.pbt == null) o.pbt = o.ppop - o.prov; return o; };
// Provisions = provisions and contingencies other than tax (presentation p11); opex from the presentation (p10).
const q1 = mk({ ii: 1985, ie: 1165, oi: 244, opex: 483, prov: 78, pat: 383, eps: 3.86 });
const act = mk({ ii: 2092, ie: 1220, oi: 350, opex: 562, prov: 120, pat: 416, eps: 4.20 });
const y = mk({ ii: 1653, ie: 987, oi: 259, opex: 455, prov: 57, pat: 329, eps: 3.33 });
const est = mk({ ii: (O.interestIncome[0] - q1.ii) * sh2, ie: (O.interest[0] - q1.ie) * sh2, oi: (O.otherIncome[0] - q1.oi) * sh2, opex: (O.opex[0] - q1.opex) * sh2, prov: (O.provisions[0] - q1.prov) * sh2 });
est.pat = est.pbt * 0.77; est.eps = est.pat / sh; est.adv = ends[1];
const sepAdv = 71743;
const row = (k, key, f = 'n0') => ({ k, a: act[key], e: est[key], c: null, y: y[key], q: q1[key], f });
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    row('Interest earned (₹ cr)', 'ii'),
    { k: `Interest expended (₹ cr; GAM ${n0(est.ie)}, favourable)`, a: act.ie, e: null, c: null, y: y.ie, q: q1.ie, f: 'n0' },
    row('Net interest income (₹ cr)', 'nii'),
    row('Other income (₹ cr)', 'oi'),
    { k: `Operating expenses (₹ cr; GAM ${n0(est.opex)}, adverse)`, a: act.opex, e: null, c: null, y: y.opex, q: q1.opex, f: 'n0' },
    row('Operating profit / PPOP (₹ cr)', 'ppop'),
    { k: `Provisions ex tax (₹ cr; GAM ${n0(est.prov)}, adverse)`, a: act.prov, e: null, c: null, y: y.prov, q: q1.prov, f: 'n0' },
    row('Profit before tax (₹ cr)', 'pbt'),
    row('Net profit (₹ cr)', 'pat'),
    row('EPS (₹, quarterly)', 'eps', 'n2'),
    { k: 'Net advances (₹ cr)', a: sepAdv, e: est.adv, c: null, y: 56681, q: jun, f: 'n0' },
    { k: 'Deposits (₹ cr)', a: 83893, e: null, c: null, y: 69486, q: 79342, f: 'n0' },
    { k: 'NIM, reported (%)', a: 3.87, e: null, c: null, y: 3.63, q: 3.78, f: 'n2', bp: true },
    { k: 'Cost of deposits (%)', a: 5.56, e: null, c: null, y: 5.71, q: 5.56, f: 'n2', bp: true },
    { k: 'Cost-to-income (%)', a: 45.96, e: null, c: null, y: 49.16, q: 45.4, f: 'n2', bp: true },
    { k: 'Gross NPA (%)', a: 1.44, e: null, c: null, y: 2.42, q: 1.73, f: 'n2', bp: true },
    { k: 'Net NPA (%)', a: 0.48, e: null, c: null, y: 0.90, q: 0.61, f: 'n2', bp: true },
    { k: 'RoA, annualised (%)', a: 1.62, e: null, c: null, y: 1.59, q: 1.56, f: 'n2', bp: true },
  ],
  note: `GAM est. = initiation FY27E less Q1FY27 actuals, the remaining three quarters split by average net advances on the initiation's loan path (Q2 share ${r1(sh2 * 100)}%; +${r1((q - 1) * 100)}% a quarter to ₹${n0(mar)} cr at Mar-27); PAT at the initiation's 23% tax. Interest expended, opex and provisions: our estimate is in the row label (the page tags a higher figure as a beat): opex was ${sg(pct(act.opex, est.opex))}% vs our path and provisions ₹${n0(act.prov - est.prov)} cr higher, all of it a new ₹50 cr contingent provision. Q2 other income includes ~₹105 cr from the sale of ₹803 cr of mostly written-off loans to an ARC; Q2 opex includes a ₹32 cr leave-encashment true-up. Q1FY27 cost-to-income and RoA derived from the H1 and Q2 figures. Q2FY26 net advances from the Sep-25 balance sheet. No published consensus poll found (web search unavailable to us on the day of writing); no broker targets on file.`,
  src: [SRC.ppt, SRC.call, SRC.scr],
};

// Operating metrics. The page's two-column tables are headed "Industry vertical" / "Geography" and "QoQ CC" / "YoY CC"
// (TCS layout); here the rows are loan segments and deposits / income lines with plain QoQ / YoY growth. Segment
// balances are given for Sep-26, Mar-26 and Sep-25 only, so "QoQ" is blank and the six-month growth is in the label.
const g = (a, qq, yy) => [qq == null ? null : r1(pct(a, qq)), r1(pct(a, yy))];
const seg = (k, s, m, yy) => [`${k} (6m ${sg(pct(s, m))}%)`, null, r1(pct(s, yy))];
const ops = {
  verticals: [
    ['Loans: gross advances', ...g(72442, 67645, 57561)],
    seg('Loans: MSME (presentation segment)', 28084, 25004, 23088),
    seg('Loans: agriculture incl. jewel loans', 11937, 10843, 9037),
    seg('Loans: non-agri gold loans', 11573, 10741, 8154),
    seg('Loans: retail ex gold', 6741, 6518, 6574),
    seg('Loans: commercial real estate', 4164, 4941, 3033),
    seg('Loans: large industries / services', 2261, 1551, 1600),
    ['Gold loans: total', ...g(21726, 20715, 16330)],
    ['Gold loans: agriculture', ...g(10153, 9197, 8175)],
  ],
  geos: [
    ['Deposits: total', ...g(83893, 79342, 69486)], ['Deposits: CASA', null, r1(pct(22350, 19537))],
    ['Interest on loans', null, r1(pct(1713, 1332))], ['Fees (CEB & charges)', null, r1(pct(152, 135))],
    ['Treasury income', r1(pct(36, 52)), r1(pct(36.5, 21.6))], ['Recoveries & other income', null, r1(pct(161.6, 103))],
    ['Employee cost', r1(pct(280, 235)), r1(pct(280, 224))], ['Operating profit', ...g(act.ppop, q1.ppop, y.ppop)],
  ],
  kpis: [
    ['NIM, reported (%)', '3.87', '3.78', '+9bp QoQ, +24bp YoY; guidance raised to 3.85-3.95% for Q3-Q4 (3.70-3.75% at Q1)'],
    ['Yield on advances (%)', '9.85', '9.79', 'EBLR 55% of book, fixed 33% (all gold loans), MCLR 12%; gold-loan rates raised where possible'],
    ['Cost of deposits / funds (%)', '5.56 / 4.74', '5.56 / 4.78', 'FCNR swap inflows (US$69 m) eased liquidity; management sees deposit cost +10bp in Q3'],
    ['CASA ratio (%)', '26.6', '~27', 'CASA ₹22,350 cr, +14% YoY vs deposits +21%; average CD ratio 86%'],
    ['Slippages / recoveries (₹ cr)', '175 / 317', '–', 'Recoveries ₹180 cr from live NPAs, ₹137 cr from written-off accounts: negative net credit cost'],
    ['ARC sale (₹ cr)', '803', '–', 'Consideration ₹131 cr (₹105 cr to other income); 92% of the pool older than three years; ₹900 cr written-off pool left'],
    ['SMA-2 / total SMA (% of advances)', '0.67 / 2.53', '0.94 / –', 'SMA-2 1.34% a year ago'],
    ['PCR with / without TW (%)', '82 / 67', '–', 'GNPA ₹1,043 cr, NNPA ₹344 cr; restructured standard 0.47% of advances'],
    ['Gold loans: share of advances / SMA', '30% / ₹173 cr', '31%', 'Gold GNPA ₹9.5 cr; only ₹0.2 cr went to auction; cap of 31-32% of the book'],
    ['CRAR / Tier I (%)', '21.26 / 20.43', '–', 'Unprovided ECL transition ~₹270 cr, to be taken against capital (~40-45bp)'],
    ['RoA / RoE, annualised (%)', '1.62 / 15.01', '~1.56 / –', 'Guidance: RoA 1.60-1.65%, cost-to-income 45-47% for FY27'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['R. Vijay Anandh, MD & CEO', 'In this Q2 alone, our advances have grown by over INR 4,800 crores which is over 7% in a single quarter. We have achieved 25% credit growth for the last three quarters consecutively.'],
  ['R. Vijay Anandh, MD & CEO', 'Following the recent changes in policy rates, the bank has started passing the rates to the borrowers ... Hence, we project NIM in the range of 3.85% to 3.95% for Q3 and Q4.'],
  ['R. Vijay Anandh, MD & CEO', 'For Q2 FY27, the total slippages are INR 175 crores, while the total recoveries for Q2 stood at INR 317 crores ... resulting in negative credit cost.'],
  ['J. Sadagopan, CFO', 'The bank has made a contingent provision of INR 50 crores during this quarter, specifically designed for unseen economic uncertainties in future. Our endeavour is to build the same in the coming quarters.'],
  ['R. Vijay Anandh, MD & CEO', 'So 20% in the next two years, I think I would be doubtful, sir. I think it\'s going to be a challenge for sure.'],
  ['R. Vijay Anandh, MD & CEO', 'Maximum 1% or 2% we are looking at. So I think we don\'t want to go beyond 31%, 32% for sure. (gold loans as a share of advances)'],
  ['R. Vijay Anandh, MD & CEO', 'There is no impact of P&L on ECL. (on the ~₹300 cr ECL transition requirement at 30-Sep-2026)'],
].map(([who, text]) => ({ who, text, src: SRC.call.t }));

// Change in estimates: old = 30-Sep initiation model (public/frozen), new = this build. EPS on the model share count.
const ppop = X => X.nii.map((v, i) => v + X.otherIncome[i] - X.opex[i]);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Net interest income (₹ cr)', old: O.nii, neu: F.nii, f: 'n0' },
    { k: 'Operating profit / PPOP (₹ cr)', old: ppop(O), neu: ppop(F), f: 'n0' },
    { k: 'Provisions (₹ cr)', old: O.provisions, neu: F.provisions, f: 'n0' },
    { k: 'PAT (₹ cr)', old: O.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: O.pat.map(p => p / sh), neu: F.pat.map(p => p / sh), f: 'n1' },
    { k: 'Book value per share (₹)', old: O.bvps, neu: F.bvps, f: 'n0' },
    { k: 'NII ÷ avg. net advances (%)', old: O.nim, neu: F.nim, f: 'pct', bp: true },
  ],
  drivers: [
    ['Loan growth (%)', O.aumGrowth, F.aumGrowth],
    ['Yield on advances, our basis (%)', O.yieldOnAum, F.yieldOnAum],
    ['Cost of funds, our basis (%)', O.costOfFunds, F.costOfFunds],
    ['Opex ÷ avg. advances (%)', O.opexPct, F.opexPct],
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
const out = {
  symbol: 'CUB', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Growth and margin both ahead; a one-off ARC gain paid for a new contingency buffer. Estimates broadly unchanged, BUY retained',
  verdict: `A beat on the operating line: PAT ₹${n0(act.pat)} cr (+27% YoY) was ${sg(pct(act.pat, est.pat))}% vs our path, on NII ${sg(pct(act.nii, est.nii))}% (loans +7.3% QoQ, NIM up 9bp to 3.87%) and a one-off ARC gain, partly spent on higher opex and a ₹50 cr contingent provision. We raise loan growth and NIM but add opex, deposit cost and the contingency build: FY27-29E EPS ${chgTxt}. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the upside is ${Math.round(V.upside)}%: ${rating}.`,
  takeaways: [
    `Growth accelerated: net advances ₹${n0(sepAdv)} cr, +7.3% QoQ and +26% YoY (${sg(pct(sepAdv, est.adv))}% vs our path), led by MSME (utilisation back to 71-72%), agri gold loans (+10% QoQ) and secured retail; deposits +6% QoQ / +21% YoY, but CASA only +14% YoY (26.6% of deposits).`,
    `Margin surprised upward: NIM 3.87% (+9bp QoQ) as EBLR loans repriced after the repo hike while deposit cost held at 5.56%. NII ₹${n0(act.nii)} cr (+31% YoY) was ${sg(pct(act.nii, est.nii))}% vs us, and management now guides 3.85-3.95% for H2 (3.70-3.75% before).`,
    `Below NII, one-offs offset: other income ₹${n0(act.oi)} cr carried ~₹105 cr from selling ₹803 cr of old written-off loans to an ARC; opex ₹${n0(act.opex)} cr (+24% YoY; wage hike plus a ₹32 cr leave-encashment true-up) and provisions ₹${n0(act.prov)} cr incl. a new ₹50 cr contingent buffer absorbed most of it. Asset quality kept improving: GNPA 1.44% (−29bp QoQ), NNPA 0.48%, SMA-2 0.67%, recoveries ₹317 cr vs slippages ₹175 cr.`,
    `What changed: loan growth 22% for FY27E (was 19%) and yield +15bp on the NIM guidance, against cost of funds +5-10bp, opex +3-4bp and credit cost +5-10bp for the contingency build. Net PAT change ${chgTxt}; the 1.85x Sep-28E P/B is kept and the target is unchanged at ₹${n0(V.tp)}. The stock rose ${r1(pct(226.9, 215))}% on 29-Oct.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was a granular, fully collateralised MSME and gold-loan lender whose growth had re-accelerated to ~2-3 pts above the industry, with credit costs normalising as the legacy NPA pool runs down, valued on a re-rated but still modest P/B. Q2 supports every leg and strengthens two: growth (+7.3% QoQ) and asset quality (GNPA down for the tenth straight quarter, SMA-2 at a multi-year low, net recoveries).',
    'What we under-estimated is margin. We had NIM drifting down with deposit costs; instead EBLR repricing after the repo hike, higher gold-loan rates and redeployment of mutual-fund money lifted it, and management raised H2 guidance to 3.85-3.95%. We add 15bp to our yield on advances. Against that we add 5-10bp to cost of funds (deposit cost +10bp in Q3 per management; the MD doubts 20% deposit growth can be sustained), and keep FY28-29E loan growth at 18% / 17% for that reason.',
    `Costs and provisions are the offsets. Opex is running ahead of the +15-18% guided at Q4FY26 (Q2 annualised 3.2% of average advances incl. one-offs), and management intends to keep building the new contingent provision, so we lift FY27E credit cost to 0.60% (was 0.50%) and FY28E to 0.55%. The ~₹270 cr unprovided ECL transition at Apr-2027 goes to capital (Tier I 20.4%), not the P&L. Net: FY27E PAT ₹${n0(F.pat[0])} cr, FY28E ₹${n0(F.pat[1])} cr; RoE ${r1(F.roe[0])}% / ${r1(F.roe[1])}%.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)} (was ₹${r1(opb.metric)})`, Math.round(pb.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['Justified P/B (cross-check)', `${jpb.mult.toFixed(2)}x Sep-27E BVPS ₹${n0(jpb.metric)}; Ke ${r1(V.ke)}%`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to ${V.sustainableRoe}%`, Math.round(ri.value)],
    ],
    text: `Method and multiple unchanged: 1.85x P/B on Sep-28E book (CUB's own one-year-forward P/B median since Apr-2021 of 1.3x × the bank set's re-rating; derivation in the initiation). Four weeks on, the quarter changes the earnings path only marginally and not the evidence for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 29-Oct-2026 close of ₹${n0(M.price.last)} (+${r1(pct(226.9, 215))}% on the day from ₹215.00). Upside sits just above the 15% BUY line: a ~1.5% rise in the price would make it a HOLD on our rule. The cross-checks that do not lean on the sector re-rating (justified P/B ₹${n0(jpb.value)}, residual income ₹${n0(ri.value)}) sit below the price; the P/B target relies on the mid-size bank re-rating holding. We found no post-results broker targets.`,
    scen: [['Bear', SC.bear.tp, '1.3x: MSME / export stress, credit cost ~0.9%, NIM squeezed by deposit competition'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '2.3x: growth at the top of guidance, NIM held near 3.9%, credit cost at the ~0.4% steady state']],
  },
  risks: [
    'Funding: 21% deposit growth is unlikely to last (MD); CASA growth (+14%) lags, and deposit costs rise with the hike cycle.',
    'Gold loans (30% of advances, 33% of the book fixed-rate): a sharp gold-price fall, or RBI/LTV changes, would hit growth and collateral cover.',
    'MSME / textile exposure in Tamil Nadu: an export or West Asia shock would reverse the recovery-led credit cost.',
    'Quality of earnings: Q2 relied on a one-off ARC gain (~₹105 cr) and written-off recoveries; the written-off pool is down to ~₹900 cr.',
    'Valuation: the target needs the mid-size bank re-rating to hold; upside is close to the BUY threshold.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the 28-Oct-2026 results and investor presentation, the 28-Oct earnings call, and the 29-Oct closing price (Screener.in daily series). No consensus poll or broker notes were collected.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`CUB Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; NII ${Math.round(est.nii)} vs ${act.nii}; OI ${Math.round(est.oi)} vs ${act.oi}; opex ${Math.round(est.opex)} vs ${act.opex}; prov ${Math.round(est.prov)} vs ${act.prov}; adv ${Math.round(est.adv)} vs ${sepAdv}; PAT chg ${chgTxt}`);

// RBL Bank Q2FY27 results update (dated 13-Oct-2026, the trading day after the 12-Oct-2026 results and call).
// Writes data/raw/RBLBANK/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/RBLBANK.json; the old (initiation) estimates from public/frozen/RBLBANK.json
// (the 30-Sep-2026 model) and history.json. Usage: node src/model.js RBLBANK && node tools/authoring/RBLBANK.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'RBLBANK', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'RBLBANK.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'RBLBANK.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-13';
if (M.meta.asOf !== DATE) throw new Error(`RBLBANK model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (FZ.meta.asOf !== '2026-09-30') throw new Error('public/frozen/RBLBANK.json is not the 30-Sep-2026 initiation');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, O = FZ.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;

// Sources (all public by the 13-Oct-2026 close). Results, press release and presentation filed 12-Oct-2026 (Monday board
// meeting); the call was held the same day. The transcript is filed later: quotes and guidance are from the call as
// reported in results-day coverage.
const SRC = {
  pr: { t: 'RBL Bank Q2FY27 press release (standalone), 12-Oct-2026, as reported by FinTechBizNews (12-Oct-2026)', url: 'https://fintechbiznews.com/lenders-banks/rbl-banks-net-profit-grew-170-yoy-at-rs482-cr' },
  call: { t: 'RBL Bank Q2FY27 earnings call, 12-Oct-2026, as summarised by Sovrenn (call notes)', url: 'https://www.sovrenn.com/knowledge/rbl-bank-concall-q2-fy27-results-42-advances-growth-1-5-roa-target-branch-expansion-outlook' },
  bt1: { t: 'Business Today, 13-Oct-2026 08:15 IST (broker ratings and targets; Bloomberg consensus target ₹417.70)', url: 'https://www.businesstoday.in/markets/stocks/story/rbl-bank-shares-q2-beat-yet-goldman-sachs-says-sell-clsa-citi-morgan-stanley-targets-561148-2026-10-13' },
  bt2: { t: 'Business Today, 13-Oct-2026 10:41 IST (CLSA, Dolat, Nirmal Bang, MOFSL comments; intraday low ₹387.85)', url: 'https://www.businesstoday.in/markets/stocks/story/rbl-bank-shares-tank-8-despite-170-surge-in-q2-profit-heres-why-targets-561171-2026-10-13' },
  fp: { t: '5paisa, 13-Oct-2026 (Goldman, CLSA, Citi comments; provisions ₹766.5 cr; card slippages)', url: 'https://www.5paisa.com/blog/rbl-bank-shares-fall-8-percent-despite-169-percent-q2-fy27-profit-rise' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closing price (13-Oct-2026 ₹388.05)', url: 'https://www.screener.in/company/RBLBANK/consolidated/' },
};

// GAM's Q2 estimate = the initiation's FY27E (30-Sep model) less Q1FY27 actuals (consolidated), the remaining three quarters
// split in proportion to average advances on the initiation's loan path (Jun-26 ₹1,16,651 cr compounding evenly to the
// FY27E Mar-27 ₹1,37,078 cr), except provisions, where the initiation stated the path: ~2.1% annualised credit cost in H1,
// lower in H2 (assumptions._creditCostWhy). Tax 23%.
const jun = 142314 / 1.22, mar = O.aum[0], q = (mar / jun) ** (1 / 3);
const ends = [jun, jun * q, jun * q * q, mar], avg = [0, 1, 2].map(i => (ends[i] + ends[i + 1]) / 2), sh2 = avg[0] / (avg[0] + avg[1] + avg[2]);
// Consolidated (Screener): interest earned, interest expended, other income, PBT, PAT. Provisions are the bank's standalone
// figures (RBL Finserve, the subsidiary, is small); opex = Screener "Expenses" less provisions.
const q1 = { ii: 3840, ie: 2185, oi: 922, prov: 599, pbt: 310, pat: 234, eps: 1.51, adv: jun };
q1.nii = q1.ii - q1.ie; q1.opex = 2268 - q1.prov; q1.op = q1.nii + q1.oi - q1.opex;
const est = {
  ii: (O.interestIncome[0] - q1.ii) * sh2, ie: (O.interest[0] - q1.ie) * sh2, oi: (O.otherIncome[0] - q1.oi) * sh2,
  opex: (O.opex[0] - q1.opex) * sh2, prov: 0.021 * avg[0] / 4, adv: ends[1],
};
est.nii = est.ii - est.ie; est.op = est.nii + est.oi - est.opex; est.pbt = est.op - est.prov; est.pat = est.pbt * 0.77; est.eps = est.pat / O.sharesOut[0];
est.cc = est.prov * 4 / avg[0] * 100;
const act = { ii: 4322, ie: 2191, oi: 1080, prov: 766.5, pbt: 650, pat: 498, eps: 3.21, adv: 142314, nim: 4.61, gnpa: 1.02, nnpa: 0.29 };
act.nii = act.ii - act.ie; act.opex = 2561 - act.prov; act.op = act.nii + act.oi - act.opex;
act.cc = act.prov * 4 / ((act.adv + jun) / 2) * 100;
// Q2FY26: provisions ≈ ₹501 cr (Q2FY27 ₹766.5 cr was +53% YoY per the press release); advances +42% YoY.
const y = { ii: 3508, ie: 1956, oi: 934, prov: 766.5 / 1.53, pbt: 245, pat: 192, eps: 3.14, adv: 142314 / 1.42, nim: 4.51, gnpa: 2.32, nnpa: 0.57 };
y.nii = y.ii - y.ie; y.opex = 2240 - y.prov; y.op = y.nii + y.oi - y.opex;
const qq = { ...q1, nim: 4.13, gnpa: 1.30, nnpa: 0.37, cc: q1.prov * 4 / ((jun + 114232) / 2) * 100 };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: y.nii, q: q1.nii, f: 'n0' },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oi, f: 'n0' },
    { k: `Operating expenses (₹ cr; GAM ${n0(est.opex)}, adverse)`, a: act.opex, e: null, c: null, y: y.opex, q: q1.opex, f: 'n0' },
    { k: 'Operating profit / PPOP (₹ cr)', a: act.op, e: est.op, c: null, y: y.op, q: q1.op, f: 'n0' },
    { k: `Provisions (₹ cr; GAM ${n0(est.prov)}, adverse)`, a: act.prov, e: null, c: null, y: y.prov, q: q1.prov, f: 'n0' },
    { k: 'Profit before tax (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: y.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, consolidated (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
    { k: 'Net advances (₹ cr)', a: act.adv, e: est.adv, c: null, y: y.adv, q: jun, f: 'n0' },
    { k: 'NIM, reported (%)', a: act.nim, e: null, c: null, y: y.nim, q: qq.nim, f: 'n2', bp: true },
    { k: `Credit cost, prov. ÷ avg. loans (%; GAM ${est.cc.toFixed(2)})`, a: act.cc, e: null, c: null, y: null, q: qq.cc, f: 'n2', bp: true },
    { k: 'Gross NPA (%)', a: act.gnpa, e: null, c: null, y: y.gnpa, q: qq.gnpa, f: 'n2', bp: true },
    { k: 'Net NPA (%)', a: act.nnpa, e: null, c: null, y: y.nnpa, q: qq.nnpa, f: 'n2', bp: true },
  ],
  note: `GAM est. = initiation FY27E less Q1FY27 actuals, the remaining three quarters split by average advances on the initiation's loan path (Q2 share ${r1(sh2 * 100)}%; loans +${r1((q - 1) * 100)}% a quarter to ₹${n0(mar)} cr at Mar-27); provisions at the initiation's stated ~2.1% H1 credit cost; PAT at 23% tax. Opex, provisions and credit cost: our estimate is in the row label (the page tags variances as beats when higher): opex ${r1(pct(act.opex, est.opex))}% above our path, provisions ${r1(pct(act.prov, est.prov))}% above (both adverse), credit cost ${Math.round((act.cc - est.cc) * 100)}bp above. P&L lines consolidated (Screener); provisions, NIM and asset quality are the bank's standalone figures; opex = consolidated expenses less provisions. Standalone PAT ₹482 cr (Q2FY26 ₹179 cr, Q1FY27 ₹254 cr). Q2FY26 provisions are derived from the +53% YoY growth in the press release. EPS on 155 cr shares after the ENBD issue (Q2FY26 on 61.8 cr). No PAT/NII poll found; MOFSL called the quarter a marginal earnings miss on higher provisions.`,
  src: [SRC.pr, SRC.scr, SRC.fp, SRC.bt2],
};

// Operating metrics. The page's two-column tables are headed "Industry vertical" / "Geography" and "QoQ CC" / "YoY CC"
// (TCS layout); here the rows are loan and deposit lines with plain QoQ / YoY growth (blank where not disclosed).
const ops = {
  verticals: [
    ['Loans: total net advances', 22.0, 42.0], ['Loans: wholesale', null, 56.0], ['Loans: commercial banking', null, 47.0], ['Loans: retail', null, 32.0],
    ['Loans: secured retail', null, 52.0], ['Loans: unsecured retail (cards, MFI, PL)', null, 6.0], ['Investments', null, 49.0],
  ],
  geos: [
    ['Deposits: total (period end)', null, 34.0], ['Deposits: total (quarterly average)', null, 24.0], ['Deposits: CASA (period end)', null, 14.0],
    ['Deposits: CASA (quarterly average)', null, 5.0], ['Deposits: granular (<₹3 cr)', null, 16.0], ['Core fee income', null, 12.0], ['Operating expenses (standalone)', 7.0, 3.0],
  ],
  kpis: [
    ['NIM (%)', '4.61', '4.13', '+48bp QoQ: full quarter of the ENBD equity retiring dear borrowings; cost of deposits 5.97% (−15bp)'],
    ['CASA ratio, period end / average (%)', '27.2 / 24.0', '–', 'US$3.4 bn of FCNR(B) deposits under the RBI window (CLSA) swell term deposits'],
    ['Retail : wholesale loan mix', '56 : 44', '–', 'Wholesale was 41% of loans at Mar-26'],
    ['Gross / net NPA (%)', '1.02 / 0.29', '1.30 / 0.37', 'PCR 71.5%; 95.3% incl. technical write-offs'],
    ['Card slippages (₹ cr)', '~660', '–', '₹125-130 cr in September, easing (Citi)'],
    ['Cost-to-income (%)', '56.5', '64.7', 'Management aims for ~55%'],
    ['RoA / RoE, annualised (%)', '0.92 / 4.43', '–', 'RoA 0.48% a year earlier; RoE diluted by the ₹26,016 cr ENBD equity'],
    ['CET1 / total CAR (%)', '29.0 / 30.1', '32.2 / 33.3', 'Growth consumed ~3pp of capital in one quarter'],
    ['Average LCR (%)', '148', '–', 'To be run at 120-125%; surplus in G-secs at ~7%'],
    ['Branches / total touchpoints', '628 / 1,954', '–', '~38 branches opening within weeks; 30-50 a quarter'],
  ],
  src: [SRC.pr, SRC.call, SRC.fp, SRC.bt2],
};

// The call transcript was not public by 13-Oct; quotes are the press release (CEO) and the call as reported on results day.
const quotes = [
  ['R Subramaniakumar, MD & CEO (press release)', 'The quarter demonstrated the strength and resilience of our franchise.', 'pr'],
  ['Management, earnings call (reported)', 'Baseline loan growth of 22-25% for the coming quarters, after ~40% in Q2; cost-to-income to improve toward 55%.', 'call'],
  ['Management, earnings call (reported)', 'Credit costs to fall by about ₹300 crore after this quarter; card credit cost in a 5.5-6% range; the wholesale book is pristine.', 'call'],
  ['Management, earnings call (reported)', 'An immediate baseline RoA target of 1.5%, excluding FCNR-related noise; no specifics yet on FY28.', 'call'],
  ['Management, earnings call (reported)', 'The ENBD branch amalgamation application is with the RBI; completion expected in FY27, subject to approval.', 'call'],
  ['CLSA (Piran Engineer), 13-Oct-2026', 'The medium-term ROE of the bank (8-9 per cent) and its inherent cyclicality do not justify the 1.4x PB multiple.', 'bt2'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = 30-Sep initiation model (public/frozen), new = this build. EPS on year-end shares (155 cr).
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
  ],
  drivers: [
    ['Loan growth (%)', O.aumGrowth, F.aumGrowth],
    ['Yield on advances (%)', O.yieldOnAum, F.yieldOnAum],
    ['Cost of funds (bp)', O.costOfFunds.map(v => v * 100), F.costOfFunds.map(v => v * 100)],
    ['Credit cost (bp of loans)', O.creditCost.map(v => v * 100), F.creditCost.map(v => v * 100)],
    ['RoE (%)', O.roe.map(r1), F.roe.map(r1)],
  ],
};

const chg = F.pat.map((p, i) => r1(pct(p, O.pat[i])));
const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const out = {
  symbol: 'RBLBANK', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-12', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'ENBD capital at work: margin jumps, loans +42%, but provisions and a thin deposit base keep RoE low. HOLD, target ₹410',
  verdict: `A beat on margin, a miss on credit: NII ₹${n0(act.nii)} cr was ${r1(pct(act.nii, est.nii))}% above our path and PAT ₹${n0(act.pat)} cr ${r1(pct(act.pat, est.pat))}% above, despite provisions ${r1(pct(act.prov, est.prov))}% over. We raise FY27E PAT ${chg[0]}% but trim FY28-29E by ${Math.abs(chg[1])}-${Math.abs(chg[2])}% (lower yields, wholesale mix). Target ₹${n0(V.tp)} (unchanged); at ₹${n0(M.price.last)} the upside is ${Math.round(V.upside)}%: HOLD.`,
  takeaways: [
    `The ENBD money is now working: NIM jumped 48bp QoQ to 4.61% as the ₹26,016 cr equity retired dear borrowings for a full quarter; NII ₹${n0(act.nii)} cr (+37% YoY, +29% QoQ) and PPOP ~₹${n0(act.op)} cr (+${Math.round(pct(act.op, y.op))}% YoY) were well ahead of our path.`,
    `Growth is fast but low-yielding: advances +42% YoY / +22% QoQ to ₹${n0(act.adv)} cr, led by wholesale (+56%) and secured retail (+52%); unsecured retail +6% only. US$3.4 bn of FCNR(B) deposits funded much of it: average CASA grew just 5% YoY and the CASA ratio is 27%. CET1 fell 3pp to 29.0% in one quarter.`,
    `Credit is the drag: provisions ₹${n0(act.prov)} cr (+28% QoQ, ${act.cc.toFixed(1)}% of loans annualised vs our ${est.cc.toFixed(1)}%) on ~₹660 cr of card slippages, though September eased to ₹125-130 cr and management guides ~₹300 cr lower provisions from Q3. GNPA 1.02% / NNPA 0.29% look clean, flattered by write-offs and the growing book.`,
    `What changed: FY27E loan growth to 33% (was 20%), cost of funds −35bp (FY27E), yields −20bp a year; FY27E PAT +${chg[0]}%, FY28-29E ${chg[1]}% / ${chg[2]}%. Book value barely moves, so the 1.3x Sep-28E P/B target stays ₹${n0(V.tp)}. The stock fell 7.1% on the day.`,
  ],
  results, ops, quotes,
  view: [
    'Our initiation case was that the Emirates NBD equity fixes RBL\'s capital and funding cost, but that the deposit franchise and a card-heavy unsecured book cap returns: double-digit RoE is three to four years away. Q2 confirmed the first half faster than we expected (NIM +48bp, interest expense flat QoQ on a much bigger balance sheet) and did nothing to change the second: annualised RoA 0.92%, RoE 4.4%.',
    'The balance sheet is growing on wholesale loans and FCNR money, which is cheap capital-wise but thin on spread: CLSA notes deposit costs remain above peers and Dolat that yields will fall with the shrinking unsecured share. Nirmal Bang expects NIM to ease in Q3 as FCNR leverage flows through. We therefore model far more loans (Mar-27E ₹1.52 lakh cr) at lower yields; the net effect is FY27E NII +9% but FY28-29E NII only +7-8%, with opex and provisions growing with the book.',
    'Credit should improve from here (card slippages fell through the quarter, management guides ~₹300 cr lower provisions), so FY27E credit cost stays at 1.7% despite the Q2 overshoot, and FY28-29E go to 1.45% on the wholesale mix. RoE stays at 6-7% through FY29E on ~20% equity/assets: that is the valuation constraint, not earnings growth.',
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${n0(pb.metric)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${jpb.mult.toFixed(2)}x Sep-27E BVPS ₹${n0(jpb.metric)}; Ke ${r1(V.ke)}%`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to ${V.sustainableRoe}%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged: 1.3x P/B on Sep-28E book (own forward P/B median since Apr-2023 × the bank set's re-rating). Q2 moves earnings, not book, and does not change the RoE evidence, so there is no case to change the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 13-Oct-2026 close of ₹${n0(M.price.last)} (−7.1% on the day from ₹417.70). Post-results broker targets run from ₹310 (Goldman Sachs, CLSA) to ₹505 (Citi, Systematix); the Bloomberg consensus target is ₹417.70. Ours sits just below the middle, with the Sell/Reduce camp citing the same low RoE we do.`,
    scen: [['Bear', SC.bear.tp, '0.95x: card/MFI stress lingers (credit cost +50bp), growth 5pp slower, long-run RoE 9%'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '1.4x: ENBD funding cuts costs further, credit cost ~1.2%, RoE 14% long run']],
  },
  risks: [
    'Margin: FCNR leverage and surplus liquidity dilute NIM from Q3; wholesale loans reprice lower; deposit costs stay above peers.',
    'Credit: card and microfinance slippages fail to fall as guided (~₹300 cr lower provisions); a fast-growing wholesale book seasons.',
    'Funding: average CASA +5% YoY; FCNR(B) deposits reprice or run off after their tenor; growth outruns granular deposits.',
    'Capital and corporate events: CET1 fell 3pp in a quarter; the ENBD branch amalgamation (further shares at ₹280) and a possible name change await approvals.',
    'Upside risk to HOLD: faster RoA progress toward management\'s 1.5% would justify the bull multiple (Citi ₹505).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 13-Oct-2026: the 12-Oct-2026 results and press release, the same-day earnings call as reported in call notes, results-day news and broker targets, and the 13-Oct closing price (Screener.in daily series). The call transcript, filed later, was not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`RBLBANK Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; NII ${Math.round(est.nii)} vs ${act.nii}; OP ${Math.round(est.op)} vs ${Math.round(act.op)}; prov ${Math.round(est.prov)} vs ${act.prov}; opex ${Math.round(est.opex)} vs ${act.opex}; PAT chg ${chg}`);

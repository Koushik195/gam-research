// MAHABANK Q2FY27 results update (dated 27-Oct-2026, the trading day after the 26-Oct-2026 results and call).
// Writes data/raw/MAHABANK/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/MAHABANK.json; old estimates are the initiation's (public/frozen/MAHABANK.json,
// the model as published on 30-Sep-2026). Model basis is Screener consolidated (bank + Maharashtra Executor & Trustee).
// Usage: node src/model.js MAHABANK && node tools/authoring/MAHABANK.update-Q2FY27.js && node src/model.js MAHABANK
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MAHABANK', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MAHABANK.json'), 'utf8'));
const O = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'MAHABANK.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-27';
if (M.meta.asOf !== DATE) throw new Error(`MAHABANK model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios;
const OF = O.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const chg = (a, b) => r1((a / b - 1) * 100);
const sgn = v => (v >= 0 ? '+' : '−') + Math.abs(v);

// Sources (all public by the 27-Oct-2026 close). The bank's own presentation and the call transcript were not
// fetched; results figures are as reported on results day, and management remarks are taken from a published
// summary of the 26-Oct-2026 call (paraphrased, not verbatim).
const SRC = {
  pr: { t: 'Bank of Maharashtra Q2FY27 results (BSE/NSE filing, 26-Oct-2026), as reported by Business Today (26-Oct-2026, 15:48 IST)', url: 'https://www.businesstoday.in/markets/stocks/story/bom-q2-fy27-results-profit-rises-41-to-rs-2310-crore-stock-climbs-563699-2026-10-26' },
  psu: { t: 'PSU Connect, 26-Oct-2026: standalone net profit ₹2,309.59 cr, GNPA 1.25%, NNPA 0.12% (from the exchange filing)', url: 'https://www.psuconnect.in/financial/bank-of-maharashtra-q2-results-net-profit-at-2310-cr' },
  call: { t: 'Bank of Maharashtra Q2FY27 earnings call, 26-Oct-2026, as summarised by Sovrenn (paraphrased)', url: 'https://www.sovrenn.com/knowledge/bank-of-maharashtra-q2-fy27-concall-30-advances-growth-outlook' },
  brk: { t: 'Business Today, 27-Oct-2026 11:47 IST: ICICI Securities (Buy, ₹100), HDFC Securities (Buy, ₹95), Systematix (Buy, ₹100) post-results views', url: 'https://www.businesstoday.in/markets/stocks/story/multibagger-psu-bank-stock-to-buy-below-rs-100-share-corrects-24-should-you-buy-post-q2-results-563867-2026-10-27' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closing price (27-Oct-2026 close ₹80.00)', url: 'https://www.screener.in/company/MAHABANK/consolidated/' },
};

// Q2FY27 actual vs our implied Q2 estimate. GAM's Q2 estimate = the initiation's FY27E less Q1FY27 actual, spread over
// Q2-Q4: NII grows at the constant QoQ rate q that makes Q2+Q3+Q4 equal FY27E NII less Q1; other income, opex and
// provisions are one-third of FY27E less Q1 each; tax 15% (the initiation's FY27E rate).
// Opex = Screener "Expenses" less provisions excl. tax (= PBT − operating profit); Q1 ₹1,681 cr, Q2 ₹1,715 cr.
const q1 = { nii: 8035 - 4264, oi: 1029, opex: 1681, pbt: 2277, pat: 2020, patC: 2023, eps: 2.63 };
q1.ppop = q1.nii + q1.oi - q1.opex; q1.prov = q1.ppop - q1.pbt;
const rest = OF.nii[0] - q1.nii;
let q = 1.02; for (let i = 0; i < 60; i++) q = q - (q1.nii * (q + q * q + q * q * q) - rest) / (q1.nii * (1 + 2 * q + 3 * q * q));
const est = { nii: q1.nii * q, oi: (OF.otherIncome[0] - q1.oi) / 3, opex: (OF.opex[0] - q1.opex) / 3, prov: (OF.provisions[0] - q1.prov) / 3 };
est.ppop = est.nii + est.oi - est.opex; est.pbt = est.ppop - est.prov; est.pat = est.pbt * 0.85; est.eps = est.pat / 769.16;
const act = { nii: 3954, oi: 1129, opex: 1715, pbt: 2715, pat: 2310, patC: 2136, eps: 2310 / 769.16, epsC: 2.78 };
act.ppop = act.nii + act.oi - act.opex; act.prov = act.ppop - act.pbt;
const y = { nii: 3248, oi: 846, opex: 1519, pbt: 1819, pat: 1633, patC: 1669, eps: 1633 / 769.16 }; // Q2FY26
y.ppop = y.nii + y.oi - y.opex; y.prov = y.ppop - y.pbt;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: y.nii, q: q1.nii, f: 'n0' },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oi, f: 'n0', note: 'Write-off recoveries ₹737 cr (Q1 ₹305 cr)' },
    { k: 'Operating expenses (₹ cr)', a: act.opex, e: est.opex, c: null, y: y.opex, q: q1.opex, f: 'n0' },
    { k: 'PPOP (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: y.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Provisions excl. tax (₹ cr)', a: act.prov, e: est.prov, c: null, y: y.prov, q: q1.prov, f: 'n0', note: 'Incl. ₹500 cr ECL buffer; NPA provisions ₹120 cr' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: y.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, standalone (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0', note: 'As reported (+41% YoY)' },
    { k: 'PAT, consolidated (₹ cr)', a: act.patC, e: est.pat, c: null, y: y.patC, q: q1.patC, f: 'n0', note: 'Screener; ₹174 cr below standalone, not explained in public data' },
    { k: 'EPS, standalone (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.pat / 769.16, f: 'n2' },
    { k: 'NIM, reported (%)', a: 3.97, e: 3.85, c: null, y: null, q: 3.85, f: 'n2', bp: true, note: 'GAM est. = Q1 level held; Systematix computes 3.86%' },
    { k: 'Gross NPA (%)', a: 1.25, e: null, c: null, y: 1.72, q: 1.45, f: 'n2', bp: true },
    { k: 'Net NPA (%)', a: 0.12, e: null, c: null, y: 0.18, q: 0.13, f: 'n2', bp: true },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E less Q1 actual over Q2-Q4 (NII ${sgn(r1((q - 1) * 100))}% QoQ; other income, opex and provisions one-third each), tax 15%. Opex and provisions are derived (Screener expenses less provisions excl. tax; provisions = operating profit less PBT). Q2 operating profit ₹3,369 cr and PBT ₹2,715 cr are common to the standalone and consolidated statements; the PAT gap between them is not explained in the material we used. No pre-results consensus was found. For opex, provisions and NPA ratios a negative variance is good.`,
  src: [SRC.pr, SRC.psu, SRC.scr, SRC.call],
};

// Operating metrics. Left: loan book (QoQ, YoY); right: deposits and business (QoQ, YoY). QoQ where disclosed.
const ops = {
  verticals: [
    ['Gross global advances', null, 29.6],
    ['Net advances', 13.0, 30.2],
    ['Large corporate', null, 38.0],
    ['Agri gold loans (₹18,600 cr)', null, 186.2],
  ],
  geos: [
    ['Global deposits', null, 21.5],
    ['  excluding FCNR(B)', null, 19.0],
    ['Total global business (₹7.06 lakh cr)', null, 25.2],
  ],
  kpis: [
    ['NIM, reported (%)', '3.97', '3.85', '+12 bp QoQ, of which 3-4 bp income-tax refund interest'],
    ['Yield on advances (%)', '8.86', '8.57', 'Repricing of state-PSU loans'],
    ['GNPA / NNPA (%)', '1.25 / 0.12', '1.45 / 0.13', 'GNPA −47 bp YoY'],
    ['Stressed book (%)', '3.26', '–', '4.93% a year ago'],
    ['Write-off recoveries (₹ cr)', '737', '305', 'Guidance ₹1,300-1,500 cr a year'],
    ['ECL buffer created (₹ cr)', '500', '250', '₹750 cr in all; COVID buffer ₹510 cr (₹1,200 cr earlier)'],
    ['Cost-to-income (%)', '33.73', '35.04', 'Q2FY26 37.10%'],
    ['RoA (%)', '2.02', '–', 'Q2FY26 1.82%'],
    ['CRAR / CET1 (%)', '18.51 / 15.61', '–', 'LCR 123%, NSFR 127%'],
    ['Net advances (₹ cr)', '3,25,641', '–', 'Mar-26 ₹2,88,104 cr (+13.0% in H1)'],
  ],
  src: [SRC.pr, SRC.psu, SRC.call, SRC.brk],
};

const quotes = [
  ['CFO (paraphrase)', 'Credit growth of about 18% a year can be maintained even after the FCNR(B) window closed, backed by a ₹23,000 cr pipeline, of which about ₹10,000 cr should be disbursed by March 2027.', 'call'],
  ['Management (paraphrase)', 'NIM rose 12 bp to 3.97% on higher pricing for state-PSU loans; interest on income-tax refunds added 3-4 bp.', 'call'],
  ['Management (paraphrase)', 'We made ₹500 cr of ECL provisions this quarter, ₹750 cr in all including ₹250 cr earlier, which covers more than one year\'s requirement.', 'call'],
  ['Management (paraphrase)', 'Recoveries from written-off accounts should run at ₹1,300-1,500 cr a year for the next four to five years; we will keep opening about 200 branches a year.', 'call'],
  ['MD & CEO (paraphrase)', 'Staff strength has risen from about 13,000 two years ago to 17,500 to build skills in IBU and treasury; a branch-level profitability review is meant to turn top-line growth into bottom-line growth.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation model (public/frozen/MAHABANK.json), new = this build.
const oe = OF.eps, ne = F.eps;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Net interest income (₹ cr)', old: OF.nii, neu: F.nii, f: 'n0' },
    { k: 'PPOP (₹ cr)', old: OF.ppop.map((v, i) => v + OF.otherIncome[i]), neu: F.ppop.map((v, i) => v + F.otherIncome[i]), f: 'n0' },
    { k: 'Provisions (₹ cr)', old: OF.provisions, neu: F.provisions, f: 'n0' },
    { k: 'PAT (₹ cr)', old: OF.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' }, // rows[4] = EPS: the page's sidebar reads it
    { k: 'BVPS (₹)', old: OF.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: OF.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  drivers: [
    ['Net advances growth (%)', OF.aumGrowth, F.aumGrowth],
    ['Other income (₹ cr)', OF.otherIncome, F.otherIncome],
    ['Credit cost (bp)', OF.creditCost.map(v => v * 100), F.creditCost.map(v => v * 100)],
    ['Opex / avg advances (bp)', OF.opexPct.map(v => v * 100), F.opexPct.map(v => v * 100)],
  ],
};

const m = k => V.blend.methods.find(x => x.key === k), pb = m('pb'), pe = m('pe'), jpb = m('jpb'), ri = m('ri');
const opb = O.forecast.dcf.blend.methods.find(x => x.key === 'pb');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'MAHABANK', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-26', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Loans +30%, PAT +41%: a clear beat, partly one-off. FY27E EPS +${Math.round(chg(ne[0], oe[0]))}%, target ₹${n0(V.tp)}; ${rating === prev.rating ? rating + ' retained' : 'to ' + rating}`,
  verdict: `A beat on our path: PBT ₹${n0(act.pbt)} cr ${Math.round(chg(act.pbt, est.pbt))}% above us, on NII ${sgn(r1(chg(act.nii, est.nii)))}%, lower opex and provisions, with ~₹800-900 cr of one-off gains (ICICI Securities) partly set against a ₹500 cr ECL buffer. We raise FY27E EPS by ${r1(chg(ne[0], oe[0]))}% and FY28-29E by ${r1(chg(ne[1], oe[1]))}% / ${r1(chg(ne[2], oe[2]))}%; Sep-28E book rises ${r1(chg(pb.metric, opb.metric))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${M.price.last.toFixed(2)} the stock is ${Math.abs(r1(V.upside))}% ${V.upside < 0 ? 'above' : 'below'} it: ${rating}${rating === prev.rating ? '' : ' (from ' + prev.rating + ')'}.`,
  takeaways: [
    `NII ₹${n0(act.nii)} cr (+${r1(chg(act.nii, y.nii))}% YoY, +${r1(chg(act.nii, q1.nii))}% QoQ), ${r1(chg(act.nii, est.nii))}% above our path: net advances +30% YoY (+13% in six months), NIM up 12 bp QoQ to 3.97% (3-4 bp from tax-refund interest). Deposits +21.5% (19% ex-FCNR); the CD ratio is ~87.5%.`,
    `Other income ₹${n0(act.oi)} cr (+${r1(chg(act.oi, y.oi))}% YoY) on ₹737 cr of write-off recoveries; opex ₹${n0(act.opex)} cr (cost-to-income 33.7%), so PPOP ₹${n0(act.ppop)} cr was +${r1(chg(act.ppop, est.ppop))}% vs our path and +${r1(chg(act.ppop, y.ppop))}% YoY.`,
    `Asset quality: GNPA 1.25% (−20 bp QoQ), NNPA 0.12%, NPA provisions only ₹120 cr. Provisions ₹${n0(act.prov)} cr include a ₹500 cr ECL buffer and a ~₹600 cr standard-asset provision funded by the ₹1,200 cr Maharashtra loan-waiver receipt (Systematix): the quality of the beat is lower than the headline.`,
    `What changed: FY27E loan growth 23% (was 18%), credit cost 1.0% (was 1.15%), other income ₹${n0(F.otherIncome[0])} cr (was ₹${n0(OF.otherIncome[0])} cr), opex/advances 2.20% (was 2.32%). Method and the 1.15x Sep-28E P/B multiple unchanged; the street (₹95-100, 1.25-1.7x FY28E book) pays far more.`,
  ],
  results, ops, quotes,
  view: [
    'At initiation we called Bank of Maharashtra the best-run PSU bank on the numbers (highest ROA, lowest NPAs) but priced for it, with three things to fade: a tax rate heading to 25%, loan growth outrunning deposits, and recoveries and buffer releases that flatter credit cost. Q2 beats on all the core lines: loans and NII grew faster than we assumed, costs were lower and NIM rose. Two of our worries ease (deposits grew 21.5%, the CD ratio fell to ~87.5%); the third is louder: one-offs (loan-waiver money, tax-refund interest, recoveries of ₹737 cr) were a large part of the quarter.',
    `We lift FY27E PAT to ₹${n0(F.pat[0])} cr (was ₹${n0(OF.pat[0])} cr) and FY28-29E to ₹${n0(F.pat[1])} / ${n0(F.pat[2])} cr (was ₹${n0(OF.pat[1])} / ${n0(OF.pat[2])} cr). H2FY27E PAT is ~₹${n0((F.pat[0] - q1.patC - act.patC) / 2)} cr a quarter (consolidated), close to Q2: lower one-offs and higher ECL provisioning offset growth. FY28E barely grows because the tax rate rises to 21% (from 15%). ROE ${r1(F.roe[0])}% / ${r1(F.roe[1])}% / ${r1(F.roe[2])}% (was ${r1(OF.roe[0])}% / ${r1(OF.roe[1])}% / ${r1(OF.roe[2])}%).`,
    'The debate is whether this ROA (2.0%) is a new normal. Our answer is not fully: tax, ECL from Apr-2027 and a smaller pool of written-off accounts to recover from pull our ROA from 1.8% in FY27E to ~1.4% by FY29E. The bank deserves a premium to other PSU banks, and our 1.15x Sep-28E book already gives it one, but not the 1.25-1.7x the street now applies.',
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)} (was ₹${r1(opb.metric)})`, Math.round(pb.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['Justified P/B (cross-check)', `(ROE ${AS.valuation.sustainableRoe} − g ${AS.valuation.g}) ÷ (Ke ${r1(V.ke)} − g), Sep-27E book`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to ${AS.valuation.sustainableRoe}%`, Math.round(ri.value)],
    ],
    text: `Method and multiple unchanged: 1.15x Sep-28E book, the bank's own forward P/B median since Apr-2021 adjusted for the PSU-bank set's move (derivation in the initiation). Four weeks on, one strong but partly one-off quarter does not change that evidence. Sep-28E BVPS rises to ₹${r1(pb.metric)} (was ₹${r1(opb.metric)}), taking the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At the 27-Oct-2026 close of ₹${M.price.last.toFixed(2)} (+5.1% on the day from ₹76.12) the stock is ${Math.abs(r1(V.upside))}% ${V.upside < 0 ? 'above' : 'below'} the target: ${rating}, close to the −5% line. The justified P/B and residual-income cross-checks (₹${Math.round(jpb.value)} / ₹${Math.round(ri.value)}) are far higher because they capitalise today's 20%+ ROE; we do not lean on them. The street is more positive: post-results targets ₹100 (ICICI Securities, Buy, 1.25x FY28E ABV; Systematix, Buy, 1.7x FY28E adjusted book ₹59) and ₹95 (HDFC Securities, Buy). Our target is below all of them.`,
    scen: [['Bear', SC.bear.tp, '0.95x: agri/MSME stress after the loan waivers, dearer bond funding, growth slows to 14/12/11%; ROE 14%'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '1.35x: growth holds near 20%, NIM near 4%, credit cost stays below 1%; long-run ROE 19%']],
  },
  risks: [
    'Upside: the street\'s 1.25-1.7x book if ROA holds near 2% through the tax and ECL transition; the bank keeps out-growing peers on a ~19% deposit base.',
    'Upside: recoveries at the top of the ₹1,300-1,500 cr guidance for several years, and the COVID and ECL buffers absorbing agri stress.',
    'Earnings quality: Q2 leaned on one-offs (loan-waiver receipt, tax-refund interest, high recoveries); a normal quarter could show slower PAT growth.',
    'Funding: 30% loan growth against 21.5% deposit growth; with the FCNR window shut, bulk deposits or bonds would raise the cost of funds.',
    'Government: a ₹5,000 cr equity raise (board-approved, awaiting approval) or a government OFS would dilute; merger talk in the PSU-bank space adds noise.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 27-Oct-2026: the 26-Oct-2026 results (exchange filing as reported that day), the 26-Oct earnings call (as summarised publicly; transcript not used), results-day news and broker views reported on 27-Oct (ICICI Securities, HDFC Securities, Systematix), and the 27-Oct NSE closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`MAHABANK Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est NII ${Math.round(est.nii)} vs ${act.nii}, PPOP ${Math.round(est.ppop)} vs ${act.ppop}, prov ${Math.round(est.prov)} vs ${act.prov}, PBT ${Math.round(est.pbt)} vs ${act.pbt}, PAT ${Math.round(est.pat)} vs ${act.pat}; EPS chg ${ne.map((v, i) => chg(v, oe[i])).join('/')}`);

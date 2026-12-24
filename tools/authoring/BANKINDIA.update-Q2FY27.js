// BANKINDIA Q2FY27 results update (dated 26-Oct-2026, the trading day after the 23-Oct-2026 results and analyst meet).
// Writes data/raw/BANKINDIA/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/BANKINDIA.json; old estimates are the initiation's (public/frozen/BANKINDIA.json,
// the model as published on 30-Sep-2026). Consolidated, as in the initiation; bank KPIs are standalone (as reported).
// Usage: node src/model.js BANKINDIA && node tools/authoring/BANKINDIA.update-Q2FY27.js && node src/model.js BANKINDIA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BANKINDIA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BANKINDIA.json'), 'utf8'));
const O = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'BANKINDIA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-26';
if (M.meta.asOf !== DATE) throw new Error(`BANKINDIA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios;
const OF = O.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const chg = (a, b) => r1((a / b - 1) * 100);
const sgn = v => (v >= 0 ? '+' : '−') + Math.abs(v);

// Sources (all public by the 26-Oct-2026 close). The call was held on 23-Oct-2026 (in person and webcast; recording
// public the same day); quotes are from that call.
const SRC = {
  ppt: { t: 'Bank of India, Investor presentation Q2FY27 (standalone and consolidated), filed with BSE/NSE 23-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=63746884-9ecf-452b-a3b2-f47639508c34.pdf' },
  call: { t: 'Bank of India Q2FY27 earnings call / analyst meet, 23-Oct-2026 (MD & CEO Rajneesh Karnatak; ED P.R. Rajagopal)', url: 'https://www.youtube.com/watch?v=y11itT4isko' },
  news: { t: '5paisa, "Bank of India posts ₹3,202 crore Q2 profit as shares fall 5.6% on lower sequential NIM", 26-Oct-2026', url: 'https://www.5paisa.com/blog/bank-of-india-q2-results-profit-3202-crore-shares-fall' },
  prev: { t: 'Univest, Bank of India Q2 results FY27 preview, 9-Sep-2026 (no verified analyst estimate in the public domain)', url: 'https://univest.in/blogs/bank-of-india-q2-results-fy27-preview-date-expectations' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closing price', url: 'https://www.screener.in/company/BANKINDIA/consolidated/' },
};

// Q2FY27 actual (consolidated, Screener) vs our implied Q2 estimate. GAM's Q2 estimate = the initiation's FY27E less
// the Q1FY27 actual, spread over Q2-Q4: NII grows at the constant QoQ rate q that makes Q2+Q3+Q4 equal FY27E NII less
// Q1; other income, opex and provisions are one-third of FY27E less Q1 each; PAT = PBT x (1 - 25.2%) plus associates
// and subsidiaries' residual at the Q1 run-rate (₹187 cr: Q1 PAT ₹3,304 cr less Q1 PBT x 74.8%).
// Opex = Screener "Expenses" less provisions excl. tax (standalone provisions, as subsidiaries' are small).
const q1 = { nii: 20097 - 13156, oi: 2615, prov: 963, pbt: 4167, pat: 3304, eps: 7.25 };
q1.opex = 5390 - q1.prov; q1.ppop = q1.nii + q1.oi - q1.opex;
const assoc = q1.pat - q1.pbt * 0.748;
const rest = OF.nii[0] - q1.nii;
let q = 1.02; for (let i = 0; i < 60; i++) q = q - (q1.nii * (q + q * q + q * q * q) - rest) / (q1.nii * (1 + 2 * q + 3 * q * q));
const est = { nii: q1.nii * q, oi: (OF.otherIncome[0] - q1.oi) / 3, opex: (OF.opex[0] - q1.opex) / 3, prov: (OF.provisions[0] - q1.prov) / 3 };
est.ppop = est.nii + est.oi - est.opex; est.pbt = est.ppop - est.prov; est.pat = est.pbt * 0.748 + assoc; est.eps = est.pat / 455.3;
const act = { nii: 21370 - 14263, oi: 2767, prov: 798, pbt: 4321, pat: 3310, eps: 7.27 };
act.opex = 5554 - act.prov; act.ppop = act.nii + act.oi - act.opex;
const y = { nii: 18521 - 12530, oi: 2218, prov: 441, pbt: 3361, pat: 2576, eps: 5.66 }; // Q2FY26
y.opex = 4849 - y.prov; y.ppop = y.nii + y.oi - y.opex;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: y.nii, q: q1.nii, f: 'n0', note: 'Standalone ₹7,007 cr (+18.5% YoY)' },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oi, f: 'n0', note: 'Standalone: recoveries ₹978 cr, forex ₹411 cr, treasury ₹201 cr' },
    { k: 'Operating expenses (₹ cr)', a: act.opex, e: est.opex, c: null, y: y.opex, q: q1.opex, f: 'n0' },
    { k: 'PPOP (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: y.ppop, q: q1.ppop, f: 'n0', note: 'Standalone operating profit ₹5,089 cr (+33% YoY)' },
    { k: 'Provisions excl. tax (₹ cr)', a: act.prov, e: est.prov, c: null, y: y.prov, q: q1.prov, f: 'n0', note: 'Incl. ₹212 cr standard-asset write-back' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: y.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0', note: 'Standalone ₹3,202 cr (+25.3% YoY)' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
    { k: 'NIM, global (%)', a: 2.47, e: 2.52, c: null, y: 2.41, q: 2.52, f: 'n2', bp: true, note: 'GAM est. = Q1 level held; ~5 bp FCNR drag' },
    { k: 'Gross NPA (%)', a: 1.60, e: null, c: null, y: 2.54, q: 1.81, f: 'n2', bp: true },
    { k: 'Credit cost, bank-reported (%)', a: 0.12, e: null, c: null, y: 0.07, q: 0.15, f: 'n2', bp: true },
    { k: 'Cost-to-income (%)', a: 47.95, e: null, c: null, y: 53.02, q: 46.33, f: 'n2', bp: true },
  ],
  note: `GAM est. = the quarterly path implied by the initiation (consolidated): FY27E less Q1 actual over Q2-Q4 (NII +${r1((q - 1) * 100)}% QoQ; other income, opex and provisions one-third each), tax 25.2% plus associates at the Q1 run-rate. Opex and provisions are derived (Screener expenses less standalone provisions excl. tax). NIM, GNPA, credit cost and cost-to-income are the bank's standalone ratios. No consensus: no pre-results poll or broker preview was found (a 9-Sep-2026 preview noted no verified estimate). For opex, provisions, GNPA and credit cost a negative variance is good.`,
  src: [SRC.ppt, SRC.scr, SRC.news, SRC.prev],
};

// Operating metrics. Left: domestic gross advances by segment (QoQ, YoY); right: global book and deposits (QoQ, YoY).
const ops = {
  verticals: [
    ['Retail', 4.6, 19.3],
    ['  of which home loans', 4.8, 16.9],
    ['  of which vehicle', 4.2, 18.8],
    ['Agriculture', 4.6, 16.3],
    ['MSME', 6.1, 20.3],
    ['RAM (58.6% of domestic)', 5.0, 18.7],
    ['Corporate & others', 3.6, 16.7],
    ['Domestic gross advances', 4.5, 17.8],
  ],
  geos: [
    ['Overseas advances (incl. FCNR on-lending)', 22.0, 35.2],
    ['Global gross advances', 7.2, 20.6],
    ['Domestic deposits', 9.1, 23.3],
    ['Global deposits', 8.3, 21.6],
    ['CASA (amount)', 1.6, 7.2],
  ],
  kpis: [
    ['NIM, global (%)', '2.47', '2.52', '~5 bp drag from $2.2bn FCNR; repo hike +6-7 bp guided'],
    ['Yield on advances / cost of deposits (%)', '7.59 / 4.85', '7.46 / 4.69', 'Repo-linked 66% of domestic loans'],
    ['GNPA / NNPA (%)', '1.60 / 0.42', '1.81 / 0.51', 'GNPA −94 bp YoY'],
    ['PCR (%)', '94.45', '93.83', 'Tangible PCR ~73% (call)'],
    ['Fresh slippages (₹ cr) / slippage ratio (%)', '1,160 / 0.15', '1,778 / 0.24', 'Q2FY26 ₹887 cr'],
    ['SMA ≥ ₹5 cr (₹ cr / % std. adv.)', '2,553 / 0.30', '4,097 / 0.52', 'Sep-25: ₹6,165 cr / 0.89%'],
    ['Recoveries in written-off a/cs / treasury (₹ cr)', '978 / 201', '609 / 414', 'Recoveries +190% YoY (2-3 lumpy)'],
    ['Cost-to-income (%)', '47.95', '46.33', 'Guidance 48-49%'],
    ['CASA ratio, domestic (%)', '34.16', '36.68', 'Sep-25 39.39%'],
    ['RoA / RoE (%)', '1.01 / 16.36', '1.01 / 16.12', 'Guidance RoA > 1% for FY27'],
    ['CRAR / CET1 (%)', '17.78 / 15.49', '–', 'Sep-25 16.69 / 13.89'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['MD & CEO Rajneesh Karnatak', 'Our guidance for FY27 is - global advances to grow by 15-16%, and global deposits by 16-17%.', 'call'],
  ['MD & CEO Rajneesh Karnatak', 'We have raised FCNR of $2.2 billion ... that impact on this Rs. 40,000 crores is around 5 basis points. ... this increase in the repo rate will also help the bank in improvement in the NIM by around 6 to 7 basis points.', 'call'],
  ['MD & CEO Rajneesh Karnatak', 'We expect that from Q3 onwards we will be making the provisions. Q3 and Q4 will be the 2 quarters when we should be making the front loading of the provisions as far as the ECL is concerned. ... the impact should be somewhere around 0.5% on the CRAR per annum. It would be spread across over the next 4 years.', 'call'],
  ['MD & CEO Rajneesh Karnatak', 'If we double that [H1 profit of more than Rs. 6,000 crores], we should be having a profit of somewhere around Rs. 12,000 crores with this kind of run rate.', 'call'],
  ['MD & CEO Rajneesh Karnatak', 'On the overall number [non-interest income], it is a YoY growth of 25%, and we are very hopeful that we will be able to maintain this run rate of more than Rs 2,500 crore in an ongoing basis.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation model (public/frozen/BANKINDIA.json), new = this build.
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
    ['Interest earned / avg advances (bp)', OF.yieldOnAum.map(v => v * 100), F.yieldOnAum.map(v => v * 100)],
    ['Cost of funds (bp)', OF.costOfFunds.map(v => v * 100), F.costOfFunds.map(v => v * 100)],
    ['Credit cost (bp)', OF.creditCost.map(v => v * 100), F.creditCost.map(v => v * 100)],
    ['Opex / avg advances (bp)', OF.opexPct.map(v => v * 100), F.opexPct.map(v => v * 100)],
  ],
};

const m = k => V.blend.methods.find(x => x.key === k), pb = m('pb'), pe = m('pe'), jpb = m('jpb'), ri = m('ri');
const opb = O.forecast.dcf.blend.methods.find(x => x.key === 'pb');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const h2pat = (F.pat[0] - q1.pat - act.pat) / 2;
const out = {
  symbol: 'BANKINDIA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-23', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Loans +21%, margin −5 bp, ECL front-loading next: target ₹${n0(V.tp)} ${V.tp === prev.tp ? 'unchanged' : '(was ₹' + n0(prev.tp) + ')'}; ${rating === prev.rating ? rating + ' retained' : 'to ' + rating}`,
  verdict: `A beat of low quality: PAT ₹${n0(act.pat)} cr ${sgn(r1(chg(act.pat, est.pat)))}% vs our path, from recoveries in written-off accounts (₹978 cr) and lower provisions (incl. a ₹212 cr standard-asset write-back), while NII was in line (${sgn(r1(chg(act.nii, est.nii)))}%) only because the book grew much faster than we assumed: NIM fell 5 bp QoQ to 2.47% on FCNR funding while advances grew 20.6% YoY. With ECL provisions to be front-loaded from Q3, we cut FY28E EPS by ${Math.abs(r1(chg(ne[1], oe[1])))}% and leave FY27E (${sgn(r1(chg(ne[0], oe[0])))}%) and FY29E (${sgn(r1(chg(ne[2], oe[2])))}%) little changed; the Sep-28E book moves ${sgn(r1(chg(pb.metric, opb.metric)))}% and the target stays ₹${n0(V.tp)}. At ₹${M.price.last} (26-Oct close, −3.6% on the day) the stock is ${Math.abs(r1(V.upside))}% ${V.upside < 0 ? 'above' : 'below'} it: ${rating}${rating === prev.rating ? ' retained' : ' (from ' + prev.rating + ')'}.`,
  takeaways: [
    `Growth well ahead of guidance: global gross advances +20.6% YoY and +7.2% QoQ to ₹8.55 lakh cr, deposits +21.6%. About ₹20,000 cr of each is the $2.2bn raised under the RBI special FCNR scheme and lent overseas; ex-FCNR business still grew 18.5%. Domestic RAM +18.7%, MSME +20.3%, corporate +16.7%. Guidance kept at 15-16% loans, 16-17% deposits.`,
    `Margin is the soft spot: NII ₹${n0(act.nii)} cr consolidated (+${r1(chg(act.nii, y.nii))}% YoY, +${r1(chg(act.nii, q1.nii))}% QoQ), ${Math.abs(r1(chg(act.nii, est.nii)))}% below our path. Global NIM 2.47% (−5 bp QoQ, all from FCNR), cost of deposits 4.85% (Q1 4.69%), domestic CASA ratio down to 34.2%. The 25 bp repo hike reprices 66% of loans at once; management sees +6-7 bp.`,
    `Profit quality: other income ₹${n0(act.oi)} cr (+${r1(chg(act.oi, y.oi))}% YoY) leaned on recoveries from written-off accounts (₹978 cr, +190%) and forex gains (₹411 cr), with treasury down to ₹201 cr. NPA provisions rose to ₹1,010 cr but a ₹212 cr standard-asset write-back kept total provisions at ₹${n0(act.prov)} cr. Asset quality is clean: GNPA 1.60%, NNPA 0.42%, PCR 94.5%, SMA ≥ ₹5 cr down to 0.30%.`,
    `What changed: FY27E loan growth 18% (was 15.5%), cost of funds +3-7 bp, credit cost 0.55% / 0.65% / 0.60% (was 0.50% / 0.55% / 0.60%) for ECL front-loading, other income ₹${n0(F.otherIncome[0])} cr (was ₹${n0(OF.otherIncome[0])} cr). FY27E PAT ₹${n0(F.pat[0])} cr (management: ~₹12,000 cr standalone). Method and the 0.55x Sep-28E P/B multiple unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'At initiation we called Bank of India a cheap PSU bank priced about where its own history says it should be: growth near guidance, a margin squeezed by repo-linked repricing and slipping CASA, profits helped by recoveries, and an ECL bill not yet in the numbers. Q2 confirms the first three and brings the fourth forward. Growth was far stronger than we modelled (partly the FCNR window), but NIM fell to 2.47%, CASA kept falling and the beat at the PAT line came from recoveries and a provision write-back rather than core income.',
    `We take FY27E PAT to ₹${n0(F.pat[0])} cr (was ₹${n0(OF.pat[0])} cr) and FY28-29E to ₹${n0(F.pat[1])} / ${n0(F.pat[2])} cr (was ₹${n0(OF.pat[1])} / ${n0(OF.pat[2])} cr). H2FY27E PAT is ~₹${n0(h2pat)} cr a quarter, below Q2's ₹${n0(act.pat)} cr, because we put ECL front-loading into H2 provisions (management: from Q3, Board note due in Q3). FY28E takes the ECL first year (credit cost 0.65%); the repo hike supports NIM but deposit costs follow with a lag. ROE ${r1(F.roe[0])}% / ${r1(F.roe[1])}% / ${r1(F.roe[2])}% (was ${r1(OF.roe[0])}% / ${r1(OF.roe[1])}% / ${r1(OF.roe[2])}%).`,
    'The debate is whether growth is worth its funding cost. Loans and deposits both grew ~21%, but CASA grew 7% and bulk/FCNR money filled the gap, so the extra book earns a thin spread. Recoveries (₹1,587 cr in H1) flatter other income and will fade as the written-off pool shrinks. Against that, asset quality is the best in a decade (SMA 0.30%, PCR 94%), CRAR is 17.8% and the ECL hit (~0.5% of CRAR a year for four years) is affordable from profit. Net: estimates barely move, so the target does not either.',
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)} (was ₹${r1(opb.metric)})`, Math.round(pb.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['Justified P/B (cross-check)', `(ROE ${AS.valuation.sustainableRoe} − g ${AS.valuation.g}) ÷ (Ke ${r1(V.ke)} − g), Sep-27E book`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to ${AS.valuation.sustainableRoe}%`, Math.round(ri.value)],
    ],
    text: `Method and multiple unchanged: 0.55x Sep-28E book, the bank's own one-year-forward P/B median since Apr-2021 adjusted for the PSU-bank set's move (derivation in the initiation). Four weeks on, one quarter with faster growth but a lower margin does not change that evidence. Sep-28E BVPS is ₹${r1(pb.metric)} (was ₹${r1(opb.metric)}): higher FY27E growth is offset by FY28E ECL provisions, so the P/B value is ₹${r1(pb.value)} and the rounded target stays ₹${n0(V.tp)}. At the 26-Oct-2026 close of ₹${M.price.last} (down from ₹131.00 on results day and ₹136.20 the day before) the stock is ${Math.abs(r1(V.upside))}% ${V.upside < 0 ? 'above' : 'below'} the target: ${rating}. No post-results broker targets were found by the update date; the last public broker target we saw (Chola Securities, Buy ₹175, May-2026) predates the quarter and is not used.`,
    scen: [['Bear', SC.bear.tp, '0.45x: repo-linked yields fall back, CASA keeps slipping, agriculture/MSME slippage (drought districts) lifts credit cost to ~0.9%; ROE ~10%'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '0.65x: growth holds at 15-16%, repo-hike repricing lifts NIM back above 2.55%, ECL absorbed from profit with ROE ~14%']],
  },
  risks: [
    'Upside: the repo hike lifts NIM faster than deposit costs (66% of loans repriced at once); recoveries hold above ₹900 cr a quarter; ECL lands below the ~0.5%-of-CRAR-a-year estimate.',
    'Upside: a re-rating of PSU banks toward 0.65x+ own book if ROA stays above 1% through the ECL transition.',
    'Funding: CASA ratio down 523 bp YoY to 34.2%; growth funded by bulk and FCNR deposits; a further rate cycle could squeeze NIM.',
    'ECL and asset quality: front-loaded provisions in Q3-Q4 (amount not yet disclosed); drought in parts of Maharashtra, high crude and rate hikes could lift agriculture/MSME slippages (agriculture is 45% of GNPA).',
    'Treasury and other income: rising yields cut trading gains (₹201 cr in Q2) and recoveries from written-off accounts fade as the pool shrinks.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 26-Oct-2026: the 23-Oct-2026 results and investor presentation (BSE/NSE), the 23-Oct-2026 analyst meet and call, results-day news of 26-Oct, and the 26-Oct NSE closing price (Screener.in daily series). No consensus estimate or post-results broker note was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`BANKINDIA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est NII ${Math.round(est.nii)} vs ${act.nii}, OI ${Math.round(est.oi)} vs ${act.oi}, opex ${Math.round(est.opex)} vs ${act.opex}, PPOP ${Math.round(est.ppop)} vs ${act.ppop}, prov ${Math.round(est.prov)} vs ${act.prov}, PAT ${Math.round(est.pat)} vs ${act.pat}; EPS chg ${ne.map((v, i) => chg(v, oe[i])).join('/')}`);

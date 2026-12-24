// CANBK Q2FY27 results update (dated 15-Oct-2026, the trading day after the 14-Oct-2026 results and call).
// Writes data/raw/CANBK/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/CANBK.json; old estimates are the initiation's (public/frozen/CANBK.json,
// the model as published on 30-Sep-2026). Standalone, as in the initiation.
// Usage: node src/model.js CANBK && node tools/authoring/CANBK.update-Q2FY27.js && node src/model.js CANBK
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CANBK', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CANBK.json'), 'utf8'));
const O = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'CANBK.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-15';
if (M.meta.asOf !== DATE) throw new Error(`CANBK model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares || F.sharesOut[0];
const OF = O.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const chg = (a, b) => r1((a / b - 1) * 100);
const sgn = v => (v >= 0 ? '+' : '−') + Math.abs(v);

// Sources (all public by the 15-Oct-2026 close). The bank's presentation and the call transcript were not
// reachable by automated fetch; results figures are as reported on results day, and management remarks are
// taken from published summaries of the 14-Oct-2026 call (paraphrased, not verbatim).
const SRC = {
  pr: { t: 'Canara Bank Q2FY27 results press release, 14-Oct-2026, as reported by PSU Connect (Mumbai, 14-Oct-2026)', url: 'https://www.psuconnect.in/Financial/canara-bank-q2-net-profit-rises-8-4-to-5-175-crore' },
  cm: { t: 'Capital Market / Capitaline via JM Financial Services, 15-Oct-2026 08:24 IST (NII, fees, treasury, opex, provisions, slippages, CASA)', url: 'https://www.jmfinancialservices.in/market-news-and-insights/1736841' },
  call: { t: 'Canara Bank Q2FY27 earnings call, 14-Oct-2026, as summarised by Sovrenn and Quartr (paraphrased)', url: 'https://www.sovrenn.com/knowledge/canara-bank-concall-q2-fy27-results-retail-lending-at-21-growth-nim-at-2-55-outlook' },
  qtr: { t: 'Quartr, Canara Bank Q2 26/27 earnings summary (call of 14-Oct-2026: guidance table)', url: 'https://quartr.com/events/canara-bank-canbk-q2-26-27_oft8liKQ' },
  brk: { t: 'IndiaIPO, 15-Oct-2026: MOFSL (Buy, ₹160), JM Financial (Buy, ₹150), Elara (Buy, ₹155) post-results views', url: 'https://www.indiaipo.in/news/detail/canara-bank-shares-tumble-6-to-hover-near-52-week-low-what-brokerages-say' },
  pl: { t: 'PL Capital (Prabhudas Lilladher), Canara Bank Q2FY27 result update, 15-Oct-2026 (Buy, TP ₹160)', url: 'https://www.plindia.com/pl-research/canara-bank-cbk-in-q2fy27-result-update-balance-sheet-mix-and-nim-levers-to-cushion-earnings-buy/' },
  scr: { t: 'Screener.in quarterly results (standalone) and daily closing price', url: 'https://www.screener.in/company/CANBK/' },
};

// Q2FY27 actual (standalone, Screener + results-day reports) vs our implied Q2 estimate. GAM's Q2 estimate = the
// initiation's FY27E less Q1FY27 actual, spread over Q2-Q4: NII grows at the constant QoQ rate q that makes
// Q2+Q3+Q4 equal FY27E NII less Q1; other income, opex and provisions are one-third of FY27E less Q1 each; tax 25%.
// Opex = Screener "Expenses" less provisions ex-tax (Q1 ₹2,080 cr per the initiation; Q2 ₹1,782 cr reported).
const q1 = { nii: 32957 - 22742, oi: 6727, prov: 2080, pbt: 6556, pat: 4856, eps: 5.35 };
q1.opex = 10387 - q1.prov; q1.ppop = q1.nii + q1.oi - q1.opex;
const rest = OF.nii[0] - q1.nii;
let q = 1.02; for (let i = 0; i < 60; i++) q = q - (q1.nii * (q + q * q + q * q * q) - rest) / (q1.nii * (1 + 2 * q + 3 * q * q));
const est = { nii: q1.nii * q, oi: (OF.otherIncome[0] - q1.oi) / 3, opex: (OF.opex[0] - q1.opex) / 3, prov: (OF.provisions[0] - q1.prov) / 3 };
est.ppop = est.nii + est.oi - est.opex; est.pbt = est.ppop - est.prov; est.pat = est.pbt * 0.75; est.eps = est.pat / 907.2;
const act = { nii: 35159 - 24155, oi: 5772, prov: 1782, pbt: 6976, pat: 5175, eps: 5.70 };
act.opex = 9800 - act.prov; act.ppop = act.nii + act.oi - act.opex;
const y = { nii: 31544 - 22403, oi: 7054, pbt: 6234, pat: 4774, eps: 5.26 }; // Q2FY26
y.ppop = 8758.13 / 1.0198; y.opex = y.nii + y.oi - y.ppop; y.prov = 9961 - y.opex;
// Consensus: MOFSL's estimates implied by IndiaIPO (PAT 8% and NII 3% above MOFSL).
const cons = { nii: act.nii / 1.03, pat: act.pat / 1.08 };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: cons.nii, y: y.nii, q: q1.nii, f: 'n0', note: 'Consensus = MOFSL estimate (implied: NII 3% above it)' },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oi, f: 'n0', note: 'Treasury ₹153 cr (−87% YoY); Q1 incl. ₹1,947 cr PSLC fees' },
    { k: 'Operating expenses (₹ cr)', a: act.opex, e: est.opex, c: null, y: y.opex, q: q1.opex, f: 'n0' },
    { k: 'PPOP (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: y.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Provisions excl. tax (₹ cr)', a: act.prov, e: est.prov, c: null, y: y.prov, q: q1.prov, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: y.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: y.pat, q: q1.pat, f: 'n0', note: 'Consensus = MOFSL estimate (implied: PAT 8% above it)' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
    { k: 'NIM (%)', a: 2.55, e: 2.52, c: 2.55, y: 2.50, q: 2.52, f: 'n2', bp: true, note: 'GAM est. = Q1 level held; MOFSL: in line' },
    { k: 'Gross NPA (%)', a: 1.33, e: null, c: null, y: 2.35, q: 1.57, f: 'n2', bp: true },
    { k: 'Credit cost, bank-reported (%)', a: 0.47, e: null, c: null, y: 0.68, q: 0.49, f: 'n2', bp: true },
  ],
  note: `GAM est. = the quarterly path implied by the initiation (standalone): FY27E less Q1 actual over Q2-Q4 (NII +${r1((q - 1) * 100)}% QoQ; other income, opex and provisions one-third each), tax 25%. Opex and provisions are derived (Screener expenses less provisions excl. tax); Q2FY26 opex from the reported PPOP (₹8,758 cr, +1.98% YoY). Consensus = Motilal Oswal's estimates as implied by results-day reports; no poll was found. For opex, provisions, GNPA and credit cost a negative variance is good.`,
  src: [SRC.pr, SRC.cm, SRC.scr, SRC.brk],
};

// Operating metrics. Left: loan book (QoQ, YoY); right: deposits and business (QoQ, YoY). QoQ where disclosed.
const ops = {
  verticals: [
    ['Retail', null, 31.6],
    ['  of which housing', null, 17.4],
    ['  of which vehicle', null, 25.5],
    ['MSME', null, 15.5],
    ['RAM (retail + agri + MSME)', null, 21.0],
    ['Global gross advances', 6.5, 19.5],
  ],
  geos: [
    ['Global deposits', null, 13.1],
    ['Global business', null, 15.9],
  ],
  kpis: [
    ['NIM (%)', '2.55', '2.52', '+5 bp YoY; FY27 guidance 2.50-2.60% retained'],
    ['GNPA / NNPA (%)', '1.33 / 0.30', '1.57 / 0.36', 'GNPA −102 bp YoY'],
    ['PCR (%)', '95.34', '–', '+175 bp YoY'],
    ['Fresh slippages (₹ cr) / slippage ratio (%)', '1,916 / 0.58', '1,801 / –', 'Q2FY26 ₹2,102 cr'],
    ['Credit cost, bank-reported (%)', '0.47', '0.49', 'Guidance 0.75%'],
    ['Core fees / treasury / recoveries (₹ cr)', '2,755 / 153 / 1,260', '2,342 / 1,057 / 1,381', 'Fees +7% YoY; treasury −87%; recoveries −25%'],
    ['Cost-to-income (%)', '47.8', '49.0', 'Q2FY26 47.0%'],
    ['CASA ratio (%)', '26.4', '–', 'Q2FY26 28.5%; FCNR deposits ~₹55,000 cr in term deposits'],
    ['RoA (%) / RoE (%)', '1.04 / 18.5', '–', 'H1, annualised; FY27 guidance RoA 1.01-1.05%'],
    ['CRAR / CET1 (%)', '17.19 / 12.80', '17.17 / 12.91', 'AFS-reserve loss ~₹1,300 cr through reserves'],
  ],
  src: [SRC.pr, SRC.cm, SRC.call, SRC.qtr],
};

const quotes = [
  ['MD & CEO (paraphrase)', 'NIM of around 2.55% is sustainable; the FY27 guidance of 2.50-2.60% is retained, helped by repricing of corporate and gold loans and FCNR deposits that cost about 1% less than bulk deposits.', 'call'],
  ['Management (paraphrase)', 'Guidance for FY27 is unchanged: advances +11-12%, deposits +9-10%, RoA 1.01-1.05%, RoE 16.5%; the corporate and mid-corporate pipeline is about ₹50,000 cr (green energy, storage, transmission, data centres, HAM roads).', 'qtr'],
  ['Management (paraphrase)', 'Incremental ECL provisioning is estimated at ₹10,000-12,000 cr over one to two years from FY28; including mark-to-market it could be ₹12,000-15,000 cr if bond yields stay high. There is no P&L impact in Q2.', 'call'],
  ['Management (paraphrase)', 'The AFS reserve took a loss of about ₹1,300 cr in the quarter, adjusted in reserves; FVTPL investment losses could be about ₹600 cr for the year.', 'call'],
  ['Management (paraphrase)', 'Retail credit growth of about 21% is targeted, with housing above 17-18%; about ₹10,000-13,000 cr of exposure in drought-hit areas will be dealt with by restructuring or moratorium under SLBC norms.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation model (public/frozen/CANBK.json), new = this build.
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
    ['Credit cost (bp)', OF.creditCost.map(v => v * 100), F.creditCost.map(v => v * 100)],
    ['Opex / avg advances (bp)', OF.opexPct.map(v => v * 100), F.opexPct.map(v => v * 100)],
  ],
};

const m = k => V.blend.methods.find(x => x.key === k), pb = m('pb'), pe = m('pe'), jpb = m('jpb'), ri = m('ri');
const opb = O.forecast.dcf.blend.methods.find(x => x.key === 'pb');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'CANBK', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-14', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Loans +19%, provisions down, treasury gone: a beat on core. FY27E EPS +${Math.round(chg(ne[0], oe[0]))}%, target ₹${n0(V.tp)}; ${rating === prev.rating ? rating + ' retained' : 'to ' + rating}`,
  verdict: `A beat on our path: PAT ₹${n0(act.pat)} cr ${Math.round(chg(act.pat, est.pat))}% above us (and ~8% above MOFSL), on NII ${sgn(r1(chg(act.nii, est.nii)))}%, lower opex and provisions, despite treasury income of only ₹153 cr. We raise FY27E EPS by ${r1(chg(ne[0], oe[0]))}% and FY28-29E by ${r1(chg(ne[1], oe[1]))}% / ${r1(chg(ne[2], oe[2]))}%; the Sep-28E book rises ${r1(chg(pb.metric, opb.metric))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). After the 6% fall on 15-Oct the stock, at ₹${M.price.last}, is ${Math.abs(r1(V.upside))}% ${V.upside < 0 ? 'above' : 'below'} it: ${rating}${rating === prev.rating ? '' : ' (from ' + prev.rating + ')'}.`,
  takeaways: [
    `NII ₹${n0(act.nii)} cr (+${r1(chg(act.nii, y.nii))}% YoY, +${r1(chg(act.nii, q1.nii))}% QoQ), ${r1(chg(act.nii, est.nii))}% above our path: global advances +19.5% YoY (~+6.5% QoQ; RAM +21%, retail +32%) and NIM up 3 bp QoQ to 2.55%. Deposits +13.1%, with FCNR money (~1% cheaper than bulk) funding the gap; CASA fell to 26.4%.`,
    `Other income ₹${n0(act.oi)} cr (${r1(chg(act.oi, y.oi))}% YoY): treasury collapsed to ₹153 cr (−87%) as bond yields rose and recoveries fell 25%; core fees +7%. Opex fell QoQ to ₹${n0(act.opex)} cr (cost-to-income 47.8%), so PPOP ₹${n0(act.ppop)} cr was ${sgn(r1(chg(act.ppop, est.ppop)))}% vs our path.`,
    `Asset quality keeps improving: GNPA 1.33% (−24 bp QoQ), NNPA 0.30%, PCR 95.3%, slippage ratio 0.58%, credit cost 0.47%. Provisions ₹${n0(act.prov)} cr (−24% YoY). The bond-market hit sits below the line: ~₹1,300 cr of AFS-reserve loss went straight to reserves.`,
    `What changed: FY27E loan growth 18% (was 14%) as H1 already delivered ~11.5%, credit cost 0.60% (was 0.68%), other income ₹${n0(F.otherIncome[0])} cr (was ₹${n0(OF.otherIncome[0])} cr). ECL guidance (₹10,000-12,000 cr over 1-2 years from FY28) matches the ₹12,000 cr we already take through reserves. Method and the 0.70x Sep-28E P/B multiple unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'At initiation we called Canara a cheap but fully-valued PSU bank whose FY26 profit leaned on treasury and write-off recoveries, with a margin under pressure and an ECL bill ahead. Q2 improves the core: NII grew 20% on 19.5% loan growth, NIM rose to 2.55%, opex fell QoQ and credit cost (0.47%) is well below the 0.75% guidance. It worsens the non-core: treasury income has all but disappeared, recoveries are fading, and rising yields cost ~₹1,300 cr of book through the AFS reserve.',
    `We lift FY27E PAT to ₹${n0(F.pat[0])} cr (was ₹${n0(OF.pat[0])} cr) and FY28-29E to ₹${n0(F.pat[1])} / ${n0(F.pat[2])} cr (was ₹${n0(OF.pat[1])} / ${n0(OF.pat[2])} cr). H2FY27E PAT is ~₹${n0((F.pat[0] - q1.pat - act.pat) / 2)} cr a quarter, below Q2: we allow for ECL buffers, the wage-settlement provision and no treasury recovery. ROE ${r1(F.roe[0])}% / ${r1(F.roe[1])}% / ${r1(F.roe[2])}% (was ${r1(OF.roe[0])}% / ${r1(OF.roe[1])}% / ${r1(OF.roe[2])}%).`,
    'The debate is growth versus funding and the ECL bill. Loans are outgrowing deposits by ~6 pt and CASA is falling; FCNR deposits are a cheap but finite source. Management again guided only 11-12% loan growth; we take 18% for FY27E because H1 already delivered most of it, then 14% / 13%. The ECL estimate (₹10,000-12,000 cr, up to ₹15,000 cr with mark-to-market) is in line with the initiation, so the book path barely moves beyond the higher profit.',
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)} (was ₹${r1(opb.metric)})`, Math.round(pb.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['Justified P/B (cross-check)', `(ROE ${AS.valuation.sustainableRoe} − g ${AS.valuation.g}) ÷ (Ke ${r1(V.ke)} − g), Sep-27E book`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to ${AS.valuation.sustainableRoe}%`, Math.round(ri.value)],
    ],
    text: `Method and multiple unchanged: 0.70x Sep-28E book, Canara's own forward P/B median since Apr-2021 adjusted for the PSU-bank set's move (derivation in the initiation). Two weeks on, one good quarter does not change that evidence. Sep-28E BVPS rises to ₹${r1(pb.metric)} (was ₹${r1(opb.metric)}), which takes the P/B value to ₹${r1(pb.value)} and the rounded target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); note the value sits on the rounding line between ₹110 and ₹115. At the 15-Oct-2026 close of ₹${M.price.last} (−6.1% on the day from ₹124.76) the stock is ${Math.abs(r1(V.upside))}% ${V.upside < 0 ? 'above' : 'below'} the target: ${rating}. The street is more positive: post-results targets ₹160 (MOFSL, PL Capital; Buy, ~1.0x Sep-28E ABV), ₹155 (Elara, 0.9x), ₹150 (JM Financial, upgraded to Buy); Morgan Stanley is Underweight at ₹109. Our target sits at the bottom of that range because we pay the bank's own de-rated history (0.70x) rather than ~0.9-1.0x adjusted book.`,
    scen: [['Bear', SC.bear.tp, '0.55x: deposit squeeze, yields keep rising (AFS and treasury losses), agri/MSME slippage returns; ROE 11-12%'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '0.90x: loan growth holds above 15%, NIM gains from repricing stick, ECL absorbed with ROE above 16%']],
  },
  risks: [
    'Upside: a re-rating toward the street\'s 0.9-1.0x adjusted book if ROE holds above 16% through the ECL transition; rate hikes lift loan yields faster than funding cost.',
    'Upside: ECL taken over five years (as the RBI allows) or partly through P&L buffers already built, protecting book value.',
    'Bond yields: further rises deepen AFS-reserve and FVTPL losses (~₹600 cr guided for FVTPL) and keep treasury income near zero.',
    'Funding: loans growing ~6 pt faster than deposits; CASA down to 26.4%; FCNR funding is finite and a higher cost of funds would squeeze NIM.',
    'Asset quality: ₹10,000-13,000 cr of exposure in drought-hit districts headed for restructuring; MSME and agri slippage in H2.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 15-Oct-2026: the 14-Oct-2026 results and press release, the 14-Oct earnings call (as summarised publicly; transcript not used), results-day news and broker notes of 15-Oct (MOFSL, PL Capital, JM Financial, Elara, Morgan Stanley), and the 15-Oct NSE closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`CANBK Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est NII ${Math.round(est.nii)} vs ${act.nii}, PPOP ${Math.round(est.ppop)} vs ${act.ppop}, prov ${Math.round(est.prov)} vs ${act.prov}, PAT ${Math.round(est.pat)} vs ${act.pat}; EPS chg ${ne.map((v, i) => chg(v, oe[i])).join('/')}`);

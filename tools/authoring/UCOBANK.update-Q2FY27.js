// UCOBANK Q2FY27 results update (dated 16-Oct-2026, the trading day after the 15-Oct-2026 results and 3:30 pm call).
// Writes data/raw/UCOBANK/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/UCOBANK.json; old estimates are the initiation's (public/frozen/UCOBANK.json,
// the model as published on 30-Sep-2026). Model basis is Screener standalone (as at initiation).
// Usage: node src/model.js UCOBANK && node tools/authoring/UCOBANK.update-Q2FY27.js && node src/model.js UCOBANK
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'UCOBANK', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'UCOBANK.json'), 'utf8'));
const O = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'UCOBANK.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-16';
if (M.meta.asOf !== DATE) throw new Error(`UCOBANK model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios;
const OF = O.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const chg = (a, b) => r1((a / b - 1) * 100);
const sgn = v => (v >= 0 ? '+' : '−') + Math.abs(v);
const SH = 1254; // crore shares (initiation base)

// Sources (all public by the 16-Oct-2026 close). No pre-results consensus or post-results broker note was collected
// (web search unavailable to this run); the call transcript was filed on 16-Oct-2026 at 16:38 IST, after the close,
// but the call itself was held on 15-Oct-2026, so its content was public: quotes cite the call.
const SRC = {
  ppt: { t: 'UCO Bank, Investor presentation on Q2FY27 results (BSE/NSE filing, 15-Oct-2026, 14:22 IST), pp18-31', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/299bb943-dfbb-451d-98ce-3e9dd6358ecb.pdf' },
  call: { t: 'UCO Bank Q2FY27 post-earnings call with analysts, 15-Oct-2026 3:30 pm (transcript filed 16-Oct-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/1a1a280e-1eae-4304-9189-81732fc997af.pdf' },
  scr: { t: 'Screener.in quarterly results (standalone) and price series (16-Oct-2026 close ₹23.73)', url: 'https://www.screener.in/company/UCOBANK/' },
};

// Q2FY27 actual vs our implied Q2 estimate. GAM's Q2 estimate = the initiation's FY27E less Q1FY27 actual, spread over
// Q2-Q4: NII grows at the constant QoQ rate q that makes Q2+Q3+Q4 equal FY27E NII less Q1; other income, opex and
// provisions are one-third each of FY27E less Q1; tax at the new-regime 25.17% (the FY27E 45% includes the one-time
// Q1 DTA charge). Provisions exclude income tax (presentation p19: NPA + NPI + standard & others).
const q1 = { nii: 2808, oi: 1686, opex: 1685, prov: 254 - 7 - 12, pat: 656 };
q1.ppop = q1.nii + q1.oi - q1.opex; q1.pbt = q1.ppop - q1.prov;
const rest = OF.nii[0] - q1.nii;
let q = 1.02; for (let i = 0; i < 60; i++) q = q - (q1.nii * (q + q * q + q * q * q) - rest) / (q1.nii * (1 + 2 * q + 3 * q * q));
const est = { nii: q1.nii * q, oi: (OF.otherIncome[0] - q1.oi) / 3, opex: (OF.opex[0] - q1.opex) / 3, prov: (OF.provisions[0] - q1.prov) / 3 };
est.ppop = est.nii + est.oi - est.opex; est.pbt = est.ppop - est.prov; est.pat = est.pbt * (1 - 0.2517); est.eps = est.pat / SH;
const act = { nii: 2886, oi: 888, opex: 1902, prov: 444 - 172 + 535, pat: 786 };
act.ppop = act.nii + act.oi - act.opex; act.pbt = act.ppop - act.prov; act.eps = act.pat / SH;
const y = { nii: 2533, oi: 884, opex: 1804, prov: 405 + 6 + 177, pat: 620 }; // Q2FY26
y.ppop = y.nii + y.oi - y.opex; y.pbt = y.ppop - y.prov;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: y.nii, q: q1.nii, f: 'n0' },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oi, f: 'n0', note: 'Fees ₹558 cr, TWO recoveries ₹301 cr, treasury ₹29 cr' },
    { k: 'Operating expenses (₹ cr)', a: act.opex, e: est.opex, c: null, y: y.opex, q: q1.opex, f: 'n0' },
    { k: 'PPOP (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: y.ppop, q: q1.ppop, f: 'n0', note: 'Q1 had a one-off ₹785 cr TWO recovery' },
    { k: 'Provisions excl. tax (₹ cr)', a: act.prov, e: est.prov, c: null, y: y.prov, q: q1.prov, f: 'n0', note: 'Incl. ~₹570 cr ECL-related; NPI write-back ₹172 cr' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: y.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0', note: 'Tax rate 26.2%; Q1 carried a ₹1,237 cr DTA charge' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.pat / SH, q: q1.pat / SH, f: 'n2' },
    { k: 'NIM, global (%)', a: 3.00, e: null, c: null, y: 2.90, q: 3.05, f: 'n2', bp: true, note: 'Domestic 3.19% (Q1 3.24%); guidance 2.80-2.90%' },
    { k: 'Credit cost, annualised (%)', a: 0.65, e: null, c: null, y: 0.72, q: 0.39, f: 'n2', bp: true, note: 'Guidance <0.75%' },
    { k: 'Gross NPA (%)', a: 1.96, e: null, c: null, y: 2.56, q: 2.08, f: 'n2', bp: true },
    { k: 'Net NPA (%)', a: 0.18, e: null, c: null, y: 0.43, q: 0.25, f: 'n2', bp: true },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E less Q1 actual over Q2-Q4 (NII ${sgn(r1((q - 1) * 100))}% QoQ; other income, opex and provisions one-third each), tax 25.17% (the FY27E rate includes Q1's one-time DTA charge). Provisions exclude income tax (NPA + investment + standard & others, presentation p19). No pre-results consensus was collected. For opex, provisions, credit cost and NPA ratios a negative variance is good.`,
  src: [SRC.ppt, SRC.call, SRC.scr],
};

// Operating metrics. Left: loan book (QoQ, YoY); right: deposits (QoQ, YoY). QoQ where disclosed.
const ops = {
  verticals: [
    ['Net advances (₹2,82,572 cr)', 5.5, 25.2],
    ['Gross global advances', 5.5, 24.7],
    ['Retail', null, 30.2],
    ['Agriculture', null, 29.6],
    ['MSME', null, 20.3],
    ['Corporate', null, 24.2],
  ],
  geos: [
    ['Global deposits (₹3,49,590 cr)', 5.2, 14.4],
    ['  Domestic term deposits', 6.0, 17.1],
    ['  Domestic CASA (₹1,22,259 cr)', 5.3, 10.6],
    ['Overseas deposits', -4.4, 9.8],
  ],
  kpis: [
    ['NIM, global / domestic (%)', '3.00 / 3.19', '3.05 / 3.24', 'Guidance 2.80-2.90% global'],
    ['Yield on advances, global (%)', '7.79', '7.79', '66% of loans repo-linked; 25 bp repo hike passed on'],
    ['Cost of funds (%)', '4.44', '4.36', 'No deposit-rate rise yet'],
    ['CASA ratio, domestic (%)', '36.77', '36.94', '38.11% a year ago'],
    ['CD ratio (%)', '82.29', '82.08', 'Guidance 80-82%'],
    ['Cost-to-income (%)', '50.39', '37.49', 'Q1 45.4% ex one-off recovery'],
    ['Slippage ratio, annualised (%)', '0.85', '0.63', 'Fresh slippage ₹538 cr; agri ₹205 cr (half-yearly marking)'],
    ['PCR incl. TWO (%)', '98.36', '97.85', 'SMA-1/2 (≥₹1 cr) 0.42% of advances'],
    ['RoA / RoE, annualised (%)', '0.80 / 11.42', '0.68 / 10.17', 'Q2FY26 0.71 / 10.96'],
    ['CRAR / CET1 (%)', '18.85 / 17.06', '19.03 / 17.22', 'Credit RWA 52.9% of advances'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['MD & CEO (I/C)', 'We had given guidance of advances growth of 12 to 14%; the growth has been 24.70%. ... Our target is to keep our growth more than the guidance we have given already.', 'call'],
  ['MD & CEO (I/C)', 'Against the requirement, assessed around 3,200 plus, we have already a provision of 2,500 ... We will be providing maybe in the next few quarters also, as and when the profitability permits us.', 'call'],
  ['MD & CEO (I/C)', 'In this current quarter, our ECL related provision has been 570 crore ... our credit cost is 0.65% ... we expect to maintain it below the guidance, 0.75%, going forward also for the current financial year.', 'call'],
  ['MD & CEO (I/C)', 'Most of the bigger accounts\' recovery has already happened, so now the TW recovery will be normalising. This is the normalised recovery only, around 300.', 'call'],
  ['MD & CEO (I/C)', 'We have around 66% of our advances portfolio linked with the repo rate ... we will see an improvement in the yield as well as in net interest income with this repo hike. ... As of now we don\'t see that an immediate need is there for increasing the interest rate on deposits.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation model (public/frozen/UCOBANK.json), new = this build.
const oe = OF.eps, ne = F.eps;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Net interest income (₹ cr)', old: OF.nii, neu: F.nii, f: 'n0' },
    { k: 'PPOP (₹ cr)', old: OF.ppop.map((v, i) => v + OF.otherIncome[i]), neu: F.ppop.map((v, i) => v + F.otherIncome[i]), f: 'n0' },
    { k: 'Provisions (₹ cr)', old: OF.provisions, neu: F.provisions, f: 'n0' },
    { k: 'PAT (₹ cr)', old: OF.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n2' }, // rows[4] = EPS: the page's sidebar reads it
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
const ppopEst = chg(act.ppop, est.ppop), patEst = chg(act.pat, est.pat);
const out = {
  symbol: 'UCOBANK', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-15', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Loans +25%, PPOP ahead, PAT ${Math.abs(Math.round(patEst))}% short on ECL build. FY28E EPS +${Math.round(chg(ne[1], oe[1]))}%; target ₹${n0(V.tp)}, ${rating === prev.rating ? rating + ' retained' : 'to ' + rating}`,
  verdict: `Core in line to better, bottom line a small miss: PPOP ₹${n0(act.ppop)} cr was ${sgn(r1(ppopEst))}% vs our path (NII and other income on it, opex ${Math.abs(Math.round(chg(act.opex, est.opex)))}% lower), but provisions of ₹${n0(act.prov)} cr (~₹570 cr ECL-related) took PAT to ₹${n0(act.pat)} cr, ${Math.abs(r1(patEst))}% below us. Loan growth of 25% is the news. We trim FY27E EPS by ${Math.abs(r1(chg(ne[0], oe[0])))}% (ECL build) and raise FY28-29E by ${r1(chg(ne[1], oe[1]))}% / ${r1(chg(ne[2], oe[2]))}% (bigger book, lower cost ratio); Sep-28E book rises ${r1(chg(pb.metric, opb.metric))}%, target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${M.price.last.toFixed(2)} the upside is ${r1(V.upside)}%: ${rating}${rating === prev.rating ? ' retained' : ' (from ' + prev.rating + ')'}.`,
  takeaways: [
    `Growth well above guidance: net advances ₹2,82,572 cr, +25.2% YoY and +5.5% QoQ (+9.6% in H1 vs our 16% for the whole year); retail +30%, agri +30%, corporate +24%. Deposits +14.4%, CASA ratio 36.8% (down 134 bp YoY), CD ratio 82.3%, at the top of the 80-82% band.`,
    `NII ₹${n0(act.nii)} cr (+${r1(chg(act.nii, y.nii))}% YoY, +${r1(chg(act.nii, q1.nii))}% QoQ), ${sgn(r1(chg(act.nii, est.nii)))}% vs our path; global NIM 3.00% (−5 bp QoQ, +10 bp YoY) as cost of funds rose to 4.44%. Other income ₹${n0(act.oi)} cr, exactly our path: fees +35% offset treasury (₹29 cr) and 'normalised' written-off recoveries of ₹301 cr.`,
    `Provisions ₹${n0(act.prov)} cr vs ₹${n0(est.prov)} cr on our path: ~₹570 cr went to ECL ahead of the 1-Apr-2027 transition (need ~₹3,200 cr, held ₹2,500 cr incl. COVID and other buffers). Asset quality kept improving: GNPA 1.96% (−12 bp QoQ), NNPA 0.18%, PCR 98.4%; slippage 0.85% on half-yearly agri marking.`,
    `What changed: FY27E loan growth 20% (was 16%), opex/advances 2.65% (was 2.85%), credit cost 0.85% (was 0.70%) for the ECL build, other income ₹${n0(F.otherIncome[1])} / ${n0(F.otherIncome[2])} cr in FY28-29E (was ₹${n0(OF.otherIncome[1])} / ${n0(OF.otherIncome[2])} cr). Method and the 1.05x Sep-28E P/B multiple unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'At initiation we argued that UCO was cheap (0.8x book) for a bank whose asset quality was largely fixed, but that loan growth running at twice deposit growth, an ECL transition still to be funded and a looming government stake sale would cap the re-rating. Q2 confirms the first point and sharpens the second: loans grew 25% against 14% deposit growth, so the CD ratio is at the top of its band and the bank will have to pay up for deposits after the latest 25 bp repo hike. The ECL gap is smaller than we feared (~₹700 cr left) and is being closed out of current profits, which is why PAT missed while PPOP beat.',
    `We lift FY27E loan growth to 20% and lower the cost ratio, but add ~₹460 cr of provisions for the ECL build: FY27E PAT ₹${n0(F.pat[0])} cr (was ₹${n0(OF.pat[0])} cr). With ECL behind it, the larger book drives FY28-29E PAT to ₹${n0(F.pat[1])} / ${n0(F.pat[2])} cr (was ₹${n0(OF.pat[1])} / ${n0(OF.pat[2])} cr). ROE ${r1(F.roe[0])}% / ${r1(F.roe[1])}% / ${r1(F.roe[2])}% (was ${r1(OF.roe[0])}% / ${r1(OF.roe[1])}% / ${r1(OF.roe[2])}%). Our NII path assumes cost of funds near 4.6% on our basis; a full deposit-rate response to the repo hike is the main risk to it.`,
    'The equity question is unchanged: the board-approved raise (up to 270 cr shares) and the government OFS to reach 25% public float had not happened by 16-Oct and was not discussed on the call. CET1 of 17.1% means growth does not need new equity, so any issue is about float, not capital; it stays outside our base case.',
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)} (was ₹${r1(opb.metric)})`, Math.round(pb.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}`, Math.round(pe.value)],
      ['Justified P/B (cross-check)', `(ROE ${AS.valuation.sustainableRoe} − g ${AS.valuation.g}) ÷ (Ke ${r1(V.ke)} − g), Sep-27E book`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to ${AS.valuation.sustainableRoe}%`, Math.round(ri.value)],
    ],
    text: `Method and multiple unchanged: 1.05x Sep-28E book, the bank's own one-year-forward P/B median since Apr-2022 adjusted for the PSU-bank set's move (derivation in the initiation). Two weeks on, a quarter whose operating line landed on our path does not change that evidence. Sep-28E BVPS rises to ₹${r1(pb.metric)} (was ₹${r1(opb.metric)}), which leaves the target at ₹${n0(V.tp)} after rounding. At the 16-Oct-2026 close of ₹${M.price.last.toFixed(2)} (week +2.1% from ₹23.25 on 9-Oct) the upside is ${r1(V.upside)}%: ${rating}. The P/E cross-check (₹${Math.round(pe.value)}) is above the target and the justified P/B and residual-income checks (₹${Math.round(jpb.value)} / ₹${Math.round(ri.value)}) below it, because they capitalise a ~12% long-run ROE against a 13.4% cost of equity. We did not collect post-results broker targets for this note.`,
    scen: [['Bear', SC.bear.tp, '0.8x: deposits cannot fund growth (NIM below 2.8%), agri/MSME slippages rise after the fast-growth year, ECL top-up larger, government sells into a weak market'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '1.55x: loans keep growing near 20% with deposits catching up, credit cost back near 0.5% after ECL, overhang cleared at a good price']],
  },
  risks: [
    'Funding: loans +25% against deposits +14% and a CASA ratio slipping to 36.8%; a deposit-rate response to the repo hike would squeeze NIM below our path.',
    'ECL: the ~₹3,200 cr transition need is the bank\'s rough estimate; a higher number or faster build would cut FY27E further.',
    'Asset quality after a growth spurt: agri slippage doubled QoQ on half-yearly marking and SMA-1/2 rose (0.42%); unsecured and agri stress would show with a lag.',
    'Equity overhang: the government needs to sell to reach 25% public float; a QIP/OFS at a discount would dilute book per share.',
    'Upside: repo-linked loans (66%) reprice at once while deposits lag, and written-off recoveries hold ~₹300 cr a quarter, lifting FY28E earnings above ours.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Oct-2026: the 15-Oct-2026 results and investor presentation (exchange filing), the 15-Oct-2026 earnings call (transcript filed 16-Oct after the close; quotes cite the call), and the 16-Oct NSE closing price (Screener.in series). No consensus or broker views were used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`UCOBANK Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est NII ${Math.round(est.nii)} vs ${act.nii}, OI ${Math.round(est.oi)} vs ${act.oi}, opex ${Math.round(est.opex)} vs ${act.opex}, PPOP ${Math.round(est.ppop)} vs ${act.ppop}, prov ${Math.round(est.prov)} vs ${act.prov}, PBT ${Math.round(est.pbt)} vs ${act.pbt}, PAT ${Math.round(est.pat)} vs ${act.pat}; EPS chg ${ne.map((v, i) => chg(v, oe[i])).join('/')}`);

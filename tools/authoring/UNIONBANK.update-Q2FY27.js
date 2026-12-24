// UNIONBANK Q2FY27 results update (dated 21-Oct-2026: results, presentation and call on Monday 19-Oct-2026;
// 20-Oct-2026 was an exchange holiday, so the next trading day is 21-Oct).
// Writes data/raw/UNIONBANK/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/UNIONBANK.json; old estimates are the initiation's (public/frozen/UNIONBANK.json,
// the model as published on 30-Sep-2026). Consolidated, as in the initiation.
// Usage: node src/model.js UNIONBANK && node tools/authoring/UNIONBANK.update-Q2FY27.js && node src/model.js UNIONBANK
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'UNIONBANK', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'UNIONBANK.json'), 'utf8'));
const O = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'UNIONBANK.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-21';
if (M.meta.asOf !== DATE) throw new Error(`UNIONBANK model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const OF = O.forecast.F, OV = O.forecast.dcf;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const chg = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the 21-Oct-2026 close).
const SRC = {
  ppt: { t: 'Union Bank of India, Investor Presentation Q2FY27, filed with BSE/NSE 19-Oct-2026 12:27 IST', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=da4dcdc7-4382-4424-bc46-d03398c28f33.pdf' },
  call: { t: 'Union Bank of India Q2FY27 earnings call, 19-Oct-2026 (transcript on the bank\'s website)', url: 'https://www.unionbankofindia.bank.in/pdf/unionbank-earnings-oct19-2026-transcript.pdf' },
  pl: { t: 'Prabhudas Lilladhar, Union Bank of India Q2FY27 result update, 20-Oct-2026 (Accumulate, TP ₹200)', url: 'https://investmentguruindia.com/editorial/uploads/news-pdf/955b6e17_UNBK-20-10-26-PL.pdf' },
  sys: { t: 'IndiaIPO, 20-Oct-2026: Systematix Institutional Equities (Buy, TP ₹215)', url: 'https://www.indiaipo.in/news/detail/multibagger-union-bank-of-india-shares-up-300-in-5-years-can-rally-accelerate-after-q2-results-what-systematix-say' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closing price', url: 'https://www.screener.in/company/UNIONBANK/consolidated/' },
};

// Q2FY27 actual (consolidated, Screener) vs our implied Q2 estimate. GAM's Q2 estimate = the initiation's FY27E
// less Q1FY27 actual, spread over Q2-Q4: NII grows at the constant QoQ rate q that makes Q2+Q3+Q4 equal FY27E NII
// less Q1; other income (excluding the ~₹850 cr associates gross-up, which Screener shows below PBT), opex and
// provisions are one-third of FY27E less Q1 each; tax 24.5%; associates' share ~₹160 cr a quarter.
// Consolidated opex = Screener "Expenses" less provisions (standalone provisions excl. tax, from the presentation:
// the subsidiaries carry no material credit book).
const q1 = { nii: 27427 - 17206, oi: 5233, prov: 979, pbt: 7067, pat: 5642, eps: 7.39 };
q1.opex = 8388 - q1.prov;
const rest = OF.nii[0] - q1.nii;
let q = 1.02; for (let i = 0; i < 60; i++) q = q - (q1.nii * (q + q * q + q * q * q) - rest) / (q1.nii * (1 + 2 * q + 3 * q * q));
const est = { nii: q1.nii * q, oi: (OF.otherIncome[0] - 850 - q1.oi) / 3, opex: (OF.opex[0] - q1.opex) / 3, prov: (OF.provisions[0] - q1.prov) / 3 };
est.ppop = est.nii + est.oi - est.opex; est.pbt = est.ppop - est.prov; est.pat = est.pbt * (1 - 0.245) + 160; est.eps = est.pat / sh;
const act = { nii: 28378 - 17612, oi: 5094, prov: 700, pbt: 7449, pat: 5781, eps: 7.57 };
act.opex = 8410 - act.prov; act.ppop = act.nii + act.oi - act.opex;
const y = { nii: 26205 - 17247, oi: 5550, prov: 2565 - 1168, pbt: 5453, pat: 4426, eps: 5.80 }; // Q2FY26
y.opex = 9056 - y.prov; y.ppop = y.nii + y.oi - y.opex; q1.ppop = q1.nii + q1.oi - q1.opex;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: y.nii, q: q1.nii, f: 'n0', note: 'Standalone ₹10,583 cr (+20.1% YoY); PL estimate ₹10,011 cr' },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oi, f: 'n0' },
    { k: 'Operating expenses (₹ cr)', a: act.opex, e: est.opex, c: null, y: y.opex, q: q1.opex, f: 'n0' },
    { k: 'PPOP (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: y.ppop, q: q1.ppop, f: 'n0', note: 'Standalone operating profit ₹8,108 cr (+19.0% YoY)' },
    { k: 'Provisions excl. tax (₹ cr)', a: act.prov, e: est.prov, c: null, y: y.prov, q: q1.prov, f: 'n0', note: 'Incl. ₹200 cr ECL buffer (Q1 ₹100 cr)' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: y.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0', note: 'Standalone ₹5,537 cr (+30.3% YoY), 5.3% above Systematix' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
    { k: 'NIM, standalone (%)', a: 2.86, e: 2.80, c: null, y: 2.67, q: 2.80, f: 'n2', bp: true, note: 'GAM est. = Q1 level held' },
    { k: 'Gross NPA (%)', a: 2.42, e: null, c: null, y: 3.29, q: 2.65, f: 'n2', bp: true },
    { k: 'Credit cost, annualised (%)', a: 0.21, e: est.prov * 4 / 1110000 * 100, c: null, y: 0.22, q: 0.38, f: 'n2', bp: true, note: 'Bank-reported; Q1 incl. ₹100 cr buffer' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation (consolidated): FY27E less Q1 actual over Q2-Q4 (NII +${r1((q - 1) * 100)}% QoQ; other income, opex and provisions one-third each), tax 24.5%, associates ~₹160 cr. Our provisions path carried ~₹3,400 cr of ECL top-up in FY27E; the bank put only ₹200 cr into its buffer this quarter, which explains most of the PAT variance. Consolidated opex and provisions are derived (Screener expenses less standalone provisions excl. tax). No published consensus was found; broker estimates are noted where available. For opex, provisions, GNPA and credit cost a negative variance is good.`,
  src: [SRC.ppt, SRC.scr, SRC.pl, SRC.sys],
};

// Operating metrics. Left table: loan book by segment (QoQ, YoY); right: deposits and funding (QoQ, YoY).
const ops = {
  verticals: [
    ['Retail', 3.4, 11.2],
    ['  of which home loans', 3.7, 13.3],
    ['Agriculture', 3.6, 12.7],
    ['MSME', 7.2, 22.4],
    ['RAM (retail + agri + MSME)', 4.5, 14.7],
    ['Corporate & others', 6.6, 23.6],
    ['Global gross advances', 5.4, 18.5],
  ],
  geos: [
    ['Global deposits', 2.8, 6.9],
    ['Current accounts', 10.4, 29.6],
    ['Savings accounts', 0.8, 11.9],
    ['CASA', 2.3, 14.7],
    ['Retail term deposits', 3.4, -9.3],
    ['Bulk deposits (incl. CDs)', 3.1, 3.1],
  ],
  kpis: [
    ['NIM, standalone (%)', '2.86', '2.80', '+19 bp YoY; 3.03% excluding tax-refund interest effects'],
    ['Cost of deposits / yield on advances, domestic (%)', '5.01 / 7.90', '5.05 / 7.90', 'Cost of deposits down 47 bp YoY'],
    ['CASA ratio, domestic (%)', '34.93', '35.10', '+237 bp YoY'],
    ['CD ratio, domestic / global (%)', '84.3 / 88.1', '83.4 / 86.1', 'Global +846 bp YoY'],
    ['GNPA / NNPA (%)', '2.42 / 0.42', '2.65 / 0.47', 'GNPA ₹27,916 cr'],
    ['PCR (%)', '95.20', '95.05', '₹1,000 cr ECL buffer held outside PCR and CRAR'],
    ['Slippages (₹ cr) / slippage ratio (%)', '1,909 / 0.72', '2,157 / 0.82', 'Recoveries and upgrades ₹3,086 cr'],
    ['Cost-to-income, standalone (%)', '46.8', '45.3', 'H1 46.1% (H1FY26 49.9%)'],
    ['RoA / RoE, standalone (%)', '1.38 / 17.21', '1.36 / 17.23', 'Core RoA (ex treasury, TWO recovery) 1.03%'],
    ['CRAR / CET1 (%)', '17.94 / 16.05', '–', 'CET1 +168 bp YoY'],
    ['Treasury income (₹ cr)', '701', '645', '−35% YoY as bond yields rose'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Asheesh Pandey, MD & CEO', 'We improved further from the last quarter of 2.80 to 2.86 and remained above the full year FY25-\'26 level of 2.70. With the initiation of rate hike cycle, certainly we believe it will be constructive to the banking industry and to us also.', 'call'],
  ['Asheesh Pandey, MD & CEO', 'If we take the impact of shedding off INR33,000 crores of IBPC ... and also some of the low-yielding assets, I think the actual growth is more than 20%-21% in that range.', 'call'],
  ['Asheesh Pandey, MD & CEO', 'As per system credit growth, we will be moving as per that only.', 'call'],
  ['Asheesh Pandey, MD & CEO', 'If you take the domestic, we are at around 84%. We always believe that somewhere between 80% to 84%-85% is a quite comfortable range.', 'call'],
  ['Nitesh Ranjan, Executive Director', 'That is 5,500 crores is our total estimate. Of that, 1,000 crores we have already provided for right now ... One-quarter profit itself is quite sufficient to bear this ECL provision despite RBI having given multiple years.', 'call'],
  ['Asheesh Pandey, MD & CEO', 'The treasury income has gone down like anything, almost 50%, 46% precisely, has gone down because of the market condition.', 'call'],
  ['Asheesh Pandey, MD & CEO', 'Our target is around INR3,000 crores as far as the TWO write-off is concerned, recovery in TWO is concerned for the full year.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation model (public/frozen/UNIONBANK.json), new = this build.
const oe = OF.pat.map(p => p / OF.shares), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Net interest income (₹ cr)', old: OF.nii, neu: F.nii, f: 'n0' },
    { k: 'Other income (₹ cr)', old: OF.otherIncome, neu: F.otherIncome, f: 'n0' },
    { k: 'PPOP (₹ cr)', old: OF.ppop.map((v, i) => v + OF.otherIncome[i]), neu: F.ppop.map((v, i) => v + F.otherIncome[i]), f: 'n0' },
    { k: 'Provisions (₹ cr)', old: OF.provisions, neu: F.provisions, f: 'n0' },
    { k: 'PAT (₹ cr)', old: OF.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
    { k: 'BVPS (₹)', old: OF.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: OF.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  drivers: [
    ['Net advances growth (%)', OF.aumGrowth, F.aumGrowth],
    ['Interest earned / avg advances (bp)', OF.yieldOnAum.map(v => v * 100), F.yieldOnAum.map(v => v * 100)],
    ['Credit cost (bp)', OF.creditCost.map(v => v * 100), F.creditCost.map(v => v * 100)],
    ['Opex / avg advances (bp)', OF.opexPct.map(v => v * 100), F.opexPct.map(v => v * 100)],
  ],
};

const m = k => V.blend.methods.find(x => x.key === k), pb = m('pb'), pe = m('pe'), jpb = m('jpb'), ri = m('ri');
const opb = OV.blend.methods.find(x => x.key === 'pb');
const out = {
  symbol: 'UNIONBANK', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-19', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A clean beat: 18% loan growth, NIM up, credit cost 0.21%. FY27E EPS +' + Math.round(chg(ne[0], oe[0])) + '%, but the stock already prices it in. SELL',
  verdict: `A clear beat on our path: PPOP ${chg(act.ppop, est.ppop) >= 0 ? '+' : ''}${Math.round(chg(act.ppop, est.ppop))}% and PAT ₹${n0(act.pat)} cr (consolidated) ${Math.round(chg(act.pat, est.pat))}% above us, mostly because the ECL top-up we had put in FY27 is now smaller and later. We raise FY27E EPS by ${Math.round(chg(ne[0], oe[0]))}% and FY28-29E by ${Math.round(chg(ne[1], oe[1]))}% / ${Math.round(chg(ne[2], oe[2]))}%; the Sep-28E book barely moves, so the target stays ₹${n0(V.tp)}. At ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% above it: SELL retained.`,
  takeaways: [
    `NII ₹${n0(act.nii)} cr consolidated (+${r1(chg(act.nii, y.nii))}% YoY, +${r1(chg(act.nii, q1.nii))}% QoQ), ${r1(chg(act.nii, est.nii))}% above our path: global advances +18.5% YoY (MSME +22%, corporate +24%) and NIM up 6 bp QoQ to 2.86% as deposit costs fell. Deposits grew only 6.9%; the global CD ratio is 88%.`,
    `Other income ₹${n0(act.oi)} cr (−${Math.abs(r1(chg(act.oi, y.oi)))}% YoY): treasury −35% as yields rose and recoveries from written-off accounts fell 19%; fees +6.6%. Opex in line. PPOP ₹${n0(act.ppop)} cr, +${r1(chg(act.ppop, y.ppop))}% YoY.`,
    `Asset quality: GNPA 2.42% (−87 bp YoY), NNPA 0.42%, PCR 95.2%, slippage ratio 0.72%, credit cost 0.21% including a ₹200 cr ECL buffer. Management sizes the ECL transition at ~₹5,500 cr with ₹1,000 cr already set aside (we had assumed ~₹6,000 cr still to come).`,
    `What changed: loan growth 16% / 14% / 13% (was 12%), FY27E credit cost 0.46% (was 0.80%) with the residual ECL mostly in FY28E, other income lower. FY27E PAT ₹${n0(F.pat[0])} cr (was ₹${n0(OF.pat[0])} cr). Method and the 0.65x P/B multiple unchanged; Sep-28E BVPS ₹${r1(pb.metric)} (was ₹${r1(opb.metric)}).`,
  ],
  results, ops, quotes,
  view: [
    'At initiation we called Union a fairly-run PSU bank whose FY26-27 returns were flattered by recoveries and treasury gains, with an ECL bill and a deposit squeeze ahead. Q2 is better on growth and asset quality than we expected: loans grew 18.5%, the NIM rose to 2.86% without help from rates, slippages fell to 0.72% and SMA balances are at a post-merger low. Core RoA (excluding treasury and recoveries from written-off accounts) improved to 1.03%.',
    `The ECL bill is smaller than we modelled. Management now puts the transition impact at ~₹5,500 cr, ₹1,000 cr of which is already held, against the ~₹6,000 cr shortfall in our initiation. We keep the prudent assumption that the residual goes through the P&L (management: "one-quarter profit itself is quite sufficient"), but move most of it to FY28E: FY27E provisions ₹${n0(F.provisions[0])} cr (was ₹${n0(OF.provisions[0])} cr), FY28E ₹${n0(F.provisions[1])} cr (was ₹${n0(OF.provisions[1])} cr). That is mostly timing: FY27E EPS rises ${Math.round(chg(ne[0], oe[0]))}%, FY28E only ${Math.round(chg(ne[1], oe[1]))}%.`,
    `Deposits are the constraint. Loans (+18.5%) are running at nearly three times deposit growth (+6.9%), funded by FCNR (US$2.25 bn), bulk deposits and bonds; the global CD ratio is 88% and retail term deposits are shrinking (−9% YoY). We take 16% loan growth in FY27E, below the "system" growth management targets, and keep cost of funds unchanged even though rate hikes should help loan yields (+5 bp a year). ROE ${r1(F.roe[0])}% / ${r1(F.roe[1])}% / ${r1(F.roe[2])}% (was ${r1(OF.roe[0])}% / ${r1(OF.roe[1])}% / ${r1(OF.roe[2])}%).`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)} (was ₹${r1(opb.metric)})`, Math.round(pb.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['Justified P/B (cross-check)', `(ROE ${AS.valuation.sustainableRoe} − g ${AS.valuation.g}) ÷ (Ke ${r1(V.ke)} − g), Sep-27E book`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to ${AS.valuation.sustainableRoe}%`, Math.round(ri.value)],
    ],
    text: `Method and multiple unchanged: 0.65x Sep-28E book, Union's own forward P/B median since Apr-2021 adjusted for the PSU-bank set's move (derivation in the initiation). Three weeks on, one strong quarter does not change that evidence, and the extra FY27E profit is largely ECL timing, so the Sep-28E book rises only ${r1(chg(pb.metric, opb.metric))}%. Target ₹${n0(V.tp)} (unchanged), ${Math.abs(r1(V.upside))}% below the 21-Oct-2026 close of ₹${n0(M.price.last)} (₹171.68 on 16-Oct before the results; +5.3% on 19-Oct). The stock trades at ~1.1x current book. The street is far more positive: post-results targets ₹200 (Prabhudas Lilladhar, Accumulate) and ₹215 (Systematix, Buy, 1.1x FY28E adjusted book). Our target is below all of them because we value the bank at its own de-rated history (0.65x) rather than ~1x book or more; the cross-checks (justified P/B ₹${n0(jpb.value)}, residual income ₹${n0(ri.value)}) show what a sustained 14% ROE would be worth.`,
    scen: [['Bear', SC.bear.tp, '0.65x: deposit squeeze caps loan growth at ~13%, ECL and farm/MSME stress lift credit cost 30 bp; ROE 12%'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '0.8x: loans +18%, NIM gains from rate hikes stick, ECL fully absorbed in FY27; ROE 15.5%']],
  },
  risks: [
    'Upside: a re-rating toward peers\' ~1x book if ROE holds above 15% through the ECL transition; rate hikes lift NIM faster than we model.',
    'Upside: the residual ECL (~₹4,500 cr) is taken through reserves or spread over several years (RBI glide path), lifting FY28E profit.',
    'Funding: loans growing at ~3x deposits; a higher cost of funds or a cap on the CD ratio would slow growth or squeeze NIM.',
    'Treasury: further bond-yield rises deepen losses on the AFS/HFT book; recoveries from written-off accounts are lumpy.',
    'Asset quality: MSME (+22%) and agri books in a drought year; ongoing ECL Stage 2 provisioning above today\'s 0.21% credit cost.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 21-Oct-2026: the 19-Oct-2026 results and investor presentation, the 19-Oct earnings call, post-results broker notes of 20-Oct (Prabhudas Lilladhar, Systematix), and the 21-Oct NSE closing price (Screener.in daily series). 20-Oct-2026 was an exchange holiday.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`UNIONBANK Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est NII ${Math.round(est.nii)} vs ${act.nii}, PPOP ${Math.round(est.ppop)} vs ${act.ppop}, prov ${Math.round(est.prov)} vs ${act.prov}, PAT ${Math.round(est.pat)} vs ${act.pat}; EPS chg ${ne.map((v, i) => chg(v, oe[i])).join('/')}`);

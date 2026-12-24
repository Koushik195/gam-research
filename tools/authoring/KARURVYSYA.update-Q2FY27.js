// Karur Vysya Bank Q2FY27 results update (dated 16-Oct-2026, the trading day after the Thursday 15-Oct-2026 results;
// the earnings call was held at 6:00 pm IST the same day). Writes data/raw/KARURVYSYA/research/updates/Q2FY27.json,
// read by public/update.html. New estimates, target and scenarios come from data/models/KARURVYSYA.json; the old
// (initiation) estimates from public/frozen/KARURVYSYA.json (the 30-Sep-2026 model) and history.json.
// Usage: node src/model.js KARURVYSYA && node tools/authoring/KARURVYSYA.update-Q2FY27.js && node src/model.js KARURVYSYA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'KARURVYSYA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'KARURVYSYA.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'KARURVYSYA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-16';
if (M.meta.asOf !== DATE) throw new Error(`KARURVYSYA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (FZ.meta.asOf !== '2026-09-30') throw new Error('public/frozen/KARURVYSYA.json is not the 30-Sep-2026 initiation');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, O = FZ.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;

// Sources (all public by the 16-Oct-2026 close). Results and the investor presentation were filed on 15-Oct-2026
// (presentation signed 15:34 IST); the call was held at 18:00 IST the same day (transcript filed 17-Oct-2026, cited by call date).
const SRC = {
  ppt: { t: 'Karur Vysya Bank Q2FY27 investor presentation, filed with BSE/NSE 15-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=85CB5430-7689-4AAB-A8EA-38BBF08D97B7-164609.pdf' },
  call: { t: 'Karur Vysya Bank Q2FY27 earnings call, 15-Oct-2026 18:00 IST (B. Ramesh Babu, MD & CEO; transcript filed with BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=3C68947C-2C10-40EF-9CC6-3368A760F8CE-082649.pdf' },
  pl: { t: 'Prabhudas Lilladher Q2FY27 result update, 16-Oct-2026 ("Gold loan portfolio protecting asset quality", BUY ₹380)', url: 'https://www.plindia.com/pl-research/karur-vysya-bank-kvb-in-q2fy27-result-update-gold-loan-portfolio-protecting-asset-quality-buy/' },
  isec: { t: 'ICICI Securities Q2FY27 result note, 16-Oct-2026 (BUY, target ₹450 from ₹400 at 2.2x FY28E ABV), as listed on DSIJ', url: 'https://insights.dsij.in/markets/reports/report-details/karur-vysya-bank-ltd/45693' },
  eb: { t: 'Equitybulls, 15/16-Oct-2026 (broker BUY, target ₹415)', url: 'https://www.equitybulls.com/news/377281' },
  scr: { t: 'Screener.in quarterly results (standalone; KVB has no subsidiaries) and closing price (16-Oct-2026 ₹355.65)', url: 'https://www.screener.in/company/KARURVYSYA/' },
};

// GAM's Q2 estimate = the initiation's FY27E (30-Sep model) less Q1FY27 actuals, the remaining three quarters split in
// proportion to average net advances on the initiation's loan path (Mar-26 ₹98,191 cr compounding evenly to the FY27E
// Mar-27 ₹1,14,883 cr: +4.0% a quarter). PAT at the initiation's FY27E PAT/PBT ratio.
const m26 = 98191, mar = O.aum[0], q = (mar / m26) ** 0.25;
const ends = [0, 1, 2, 3, 4].map(i => m26 * q ** i), avg = [1, 2, 3].map(i => (ends[i] + ends[i + 1]) / 2), sh2 = avg[0] / (avg[0] + avg[1] + avg[2]);
const mk = o => { o.nii = o.ii - o.ie; o.ppop = o.nii + o.oi - o.opex; return o; };
const q1 = mk({ ii: 3049, ie: 1627, oi: 442, opex: 769, prov: 90, pbt: 1005, pat: 756, eps: 7.82 });
const act = mk({ ii: 3235, ie: 1738, oi: 435, opex: 770, prov: 118, pbt: 1044, pat: 788, eps: 8.15 });
const y = mk({ ii: 2808, ie: 1547, oi: 512, opex: 756, prov: 274, pbt: 743, pat: 574, eps: 5.94 });
const est = mk({ ii: (O.interestIncome[0] - q1.ii) * sh2, ie: (O.interest[0] - q1.ie) * sh2, oi: (O.otherIncome[0] - q1.oi) * sh2, opex: (O.opex[0] - q1.opex) * sh2, prov: (O.provisions[0] - q1.prov) * sh2 });
est.pbt = est.ppop - est.prov; est.pat = est.pbt * O.pat[0] / O.pbt[0]; est.eps = est.pat / sh;
const row = (k, key, f = 'n0') => ({ k, a: act[key], e: est[key], c: null, y: y[key], q: q1[key], f });
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    row('Interest earned (₹ cr)', 'ii'),
    row('Interest expended (₹ cr)', 'ie'),
    row('Net interest income (₹ cr)', 'nii'),
    row('Other income (₹ cr)', 'oi'),
    row('Operating expenses (₹ cr)', 'opex'),
    row('Operating profit / PPOP (₹ cr)', 'ppop'),
    row('Provisions (₹ cr)', 'prov'),
    row('Profit before tax (₹ cr)', 'pbt'),
    row('Net profit (₹ cr)', 'pat'),
    row('EPS (₹, quarterly)', 'eps', 'n2'),
    { k: 'Gross advances (₹ cr)', a: 111589, e: null, c: null, y: 92724, q: 104680, f: 'n0' },
    { k: 'Deposits (₹ cr)', a: 128123, e: null, c: null, y: 110492, q: 122587, f: 'n0' },
    { k: 'NIM, reported ex one-offs (%)', a: 4.26, e: null, c: null, y: 3.77, q: 4.26, f: 'n2', bp: true },
    { k: 'Cost of deposits (%)', a: 5.49, e: null, c: null, y: 5.60, q: 5.45, f: 'n2', bp: true },
    { k: 'Cost-to-income (%)', a: 39.85, e: null, c: null, y: 42.63, q: 41.25, f: 'n2', bp: true },
    { k: 'Gross NPA (%)', a: 0.69, e: null, c: null, y: 0.76, q: 0.74, f: 'n2', bp: true },
    { k: 'Net NPA (%)', a: 0.18, e: null, c: null, y: 0.19, q: 0.19, f: 'n2', bp: true },
    { k: 'RoA, annualised (%)', a: 2.10, e: null, c: null, y: 1.81, q: 2.11, f: 'n2', bp: true },
  ],
  note: `GAM est. = initiation FY27E less Q1FY27 actuals, the remaining three quarters split by average net advances on the initiation's loan path (Q2 share ${r1(sh2 * 100)}%; +${r1((q - 1) * 100)}% a quarter to ₹${n0(mar)} cr at Mar-27); PAT at the initiation's PAT/PBT ratio. Standalone (KVB has no subsidiaries). Q2FY27 interest earned includes a ₹28 cr one-off interest recovery from written-off accounts (Q2FY26: ₹139 cr, which is why reported NIM excludes it and YoY NII growth flatters less than it looks: +19% reported, +25% ex one-offs per management). Q1FY27 cost-to-income computed from reported opex and income. No published consensus poll found; post-results broker targets are in the valuation section.`,
  src: [SRC.ppt, SRC.call, SRC.scr],
};

// Operating metrics: loan segments (QoQ / YoY %) and deposits / income lines, computed from the presentation's ₹ cr values.
const g = (a, qq, yy) => [r1(pct(a, qq)), r1(pct(a, yy))];
const ops = {
  verticals: [
    ['Loans: gross advances', ...g(111589, 104680, 92724)], ['Loans: commercial (MSME)', ...g(39407, 36459, 33209)],
    ['Loans: retail (personal banking)', ...g(29024, 27770, 24023)], ['Loans: agriculture', ...g(27145, 26095, 22614)],
    ['Loans: corporate', ...g(16013, 14356, 12878)], ['Loans: corporate credit substitutes', ...g(1790, 1289, 1080)],
    ['Loans: jewel loans (agri + non-agri)', 2.5, 23.0], ['Retail: mortgage (LAP)', null, r1(pct(11264, 7413))], ['Retail: housing', null, r1(pct(8123, 8289))],
  ],
  geos: [
    ['Deposits: total', ...g(128123, 122587, 110492)], ['Deposits: CASA', ...g(35265, 33776, 30555)], ['Deposits: current account', ...g(11483, 10891, 9776)],
    ['Deposits: savings', ...g(23782, 22885, 20779)], ['Deposits: term', ...g(92858, 88811, 79937)],
    ['Fee income', ...g(290, 270, 253)], ['Other non-interest income (incl. recoveries)', ...g(145, 172, 259)], ['Operating profit', ...g(1162, 1095, 1017)],
  ],
  kpis: [
    ['NIM ex one-offs (%)', '4.26', '4.26', 'Flat QoQ, +49bp YoY; 4.34% incl. the ₹28 cr written-off interest; guidance raised to "4%+" for FY27 (was 3.7-3.8%)'],
    ['Yield on advances (%)', '10.09', '10.01', '+8bp QoQ; EBLR 57% of book (55%), fixed 34%, MCLR 7%; repo +25bp in October'],
    ['Cost of deposits (%)', '5.49', '5.45', '+4bp QoQ; management expects upward pressure as deposit competition rises'],
    ['CASA ratio (%)', '27.52', '27.55', 'Flat; ₹680 cr of FCNR(B) inflows in the quarter'],
    ['Cost-to-income (%)', '39.85', '41.25', 'Opex ₹770 cr flat QoQ (AS-15 relief ₹28 cr offset an 8% core salary rise); guided below 45%'],
    ['Slippages / ratio (annualised)', '₹123 cr / 0.44%', '–', 'Upgrades/recoveries ₹75 cr, write-offs ₹54 cr; SMA-2 0.11% of advances'],
    ['Credit cost, annualised (%)', '0.43', '0.36', 'Provisions ₹118 cr incl. ₹25 cr floating'],
    ['PCR incl. technical write-offs (%)', '96.13', '96.21', 'GNPA ₹765 cr, NNPA ₹199 cr; restructured standard ₹373 cr'],
    ['Write-off recoveries (₹ cr)', '79', '103', '0.21% of assets in the DuPont (was 0.65-0.9% in earlier years); written-off pool ~₹2,500 cr'],
    ['CRAR / Tier I (%)', '17.97 / 17.32', '18.61 / 17.98', 'RWA ₹87,495 cr, +8% QoQ'],
    ['RoA / RoE, annualised (%)', '2.10 / 20.47', '2.11 / 20.24', 'Guidance: FY27 RoA ~2%'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['B. Ramesh Babu, MD & CEO', 'With the spurt in credit growth scenario in the industry, we would tread cautiously and look for calibrated growth of 18% to 20% for this financial year.'],
  ['B. Ramesh Babu, MD & CEO', 'So 4.26% retention that I cannot say anything on that. So -- but 4% and above, I can assure. Earlier, what we said is it will be 3.8%, 3.9% ...'],
  ['B. Ramesh Babu, MD & CEO', 'Funding costs are likely to remain under upward pressure due to RBI\'s policy tightening, liquidity absorption and competition for deposits.'],
  ['B. Ramesh Babu, MD & CEO', 'We envisage and visualize some sort of a competition can be there in the pricing. And we may have to quote a lower pricing also to retain our existing customer.'],
  ['B. Ramesh Babu, MD & CEO', 'Now suppose for any reason ... this 0.21 in the dupont may become 0.11, 10 basis points may come down. Even then, the 2% what we have, we will be more or less at that level.'],
  ['B. Ramesh Babu, MD & CEO', 'Internal calculation shows what all we have provided various provisions. This will take care of that. There should not be a big hit on account of ECL.'],
  ['B. Ramesh Babu, MD & CEO', 'Coming to our cost-to-income ratio also. So we feel that we will be below 45% in the next 2 quarters to come.'],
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
  ],
  drivers: [
    ['Loan growth (%)', O.aumGrowth, F.aumGrowth],
    ['Yield on advances, our basis (%)', O.yieldOnAum, F.yieldOnAum],
    ['Cost of funds (%)', O.costOfFunds, F.costOfFunds],
    ['Opex / avg. advances (%)', O.opexPct, F.opexPct],
    ['Credit cost (bp of loans)', O.creditCost.map(v => v * 100), F.creditCost.map(v => v * 100)],
    ['RoE (%)', O.roe.map(r1), F.roe.map(r1)],
  ],
};

const ups = F.pat.map((p, i) => pct(p, O.pat[i])), epsUp = `${Math.min(...ups).toFixed(0)}-${Math.max(...ups).toFixed(0)}%`;
const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const h2pat = F.pat[0] - q1.pat - act.pat;
const out = {
  symbol: 'KARURVYSYA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-15', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `A clean beat and higher guidance; we raise EPS ${epsUp}, but at ${r1(M.price.last / pb.metric)}x Sep-28E book the price is ahead of value. SELL retained`,
  verdict: `A clear beat: PAT ₹${n0(act.pat)} cr was ${r1(pct(act.pat, est.pat))}% above our path, on NII ${r1(pct(act.nii, est.nii))}% ahead (NIM held at 4.26% against our implied fade), opex ${Math.abs(r1(pct(act.opex, est.opex)))}% below and provisions ₹${n0(est.prov - act.prov)} cr lower. Management raised FY27 guidance (loan growth 18-20%, NIM 4%+, RoA ~2%). We raise FY27-29E EPS by ${epsUp} and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), but at ₹${n0(M.price.last)} (+${r1(pct(M.price.last, prev.price))}% since initiation) the stock is ${Math.abs(Math.round(V.upside))}% above it: SELL.`,
  takeaways: [
    `Margins held, guidance up: NIM 4.26% ex one-offs (flat QoQ, +49bp YoY) and NII ₹${n0(act.nii)} cr (+${r1(pct(act.nii, y.nii))}% YoY, +${r1(pct(act.nii, q1.nii))}% QoQ), ${r1(pct(act.nii, est.nii))}% above our path. FY27 NIM guidance is now "4%+" (was 3.7-3.8%), with the October repo hike repricing 57% of the book; management still expects yields to slip on competition and deposit costs to rise.`,
    `Growth accelerated: gross advances +7% QoQ / +20% YoY to ₹1,11,589 cr (commercial +8% QoQ, corporate +12%, LAP +52% YoY); deposits +16% YoY but CASA flat at 27.5%. Loan-growth guidance raised to 18-20% for FY27.`,
    `Clean credit, cheap opex: slippages ₹123 cr (0.44% annualised), credit cost 0.43% incl. ₹25 cr floating, GNPA 0.69% / NNPA 0.18%, PCR 96%; cost-to-income 39.9%. Write-off recoveries fell to ₹79 cr and other income was ₹${n0(act.oi)} cr (−${Math.round(-pct(act.oi, y.oi))}% YoY), so the RoA of 2.1% is now mostly core.`,
    `What changed: loan growth 20% / 18% / 16% (was 17 / 16 / 15), opex ratio −10-15bp, credit cost 0.45% / 0.55% (was 0.55 / 0.60), yield +15-20bp with the rate hike. EPS +${epsUp}; FY27E RoE ${r1(F.roe[0])}%. Method and 1.4x Sep-28E P/B unchanged, so the target moves ₹${n0(V.tp - prev.tp)}; every post-results broker target (₹380-450) is above ours.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was that KVB is a high-quality, high-return regional bank (RoE ~17-20%, clean secured book, ~30% gold loans) whose earnings were flattered by write-off recoveries that would fade and by a margin management itself guided down to 3.7-3.8%; at ₹325 it already traded at ~1.5x our Sep-28E book against our rule-based 1.4x. Q2 weakens the "margin fade" half of that case: NIM held at 4.26%, the guide moved to 4%+, and RoA stayed at 2.1% with recoveries at only 0.21% of assets.',
    `We therefore raise earnings: FY27E PAT +${r1(ups[0])}% to ₹${n0(F.pat[0])} cr (H2 implied ₹${n0(h2pat)} cr, about ₹${n0(h2pat / 2)} cr a quarter: flat on Q2 as deposit costs rise and provisions normalise), FY28E +${r1(ups[1])}%, FY29E +${r1(ups[2])}%. FY28E is the first ECL year; management says existing floating, contingency and restructuring buffers (~1.65% of advances) cover the transition, and we take credit cost to 0.55% rather than modelling a one-time hit. We lift the sustainable RoE in the cross-checks to 17% (was 16%).`,
    `What does not change is the price we pay for it. Sep-28E book per share rises only ${r1(pct(F.bvps[1] * 0.5 + F.bvps[2] * 0.5, O.bvps[1] * 0.5 + O.bvps[2] * 0.5))}% (one extra year of retained profit), so at our 1.4x the target moves to ₹${n0(V.tp)}. The stock rose ${r1(pct(355.65, 346))}% on the day to ₹${n0(M.price.last)}, ~${r1(M.price.last / pb.metric)}x Sep-28E book; the street (2.0-2.2x FY28E book at ICICI Securities) is capitalising today's 20% RoE, which our own median-based rule does not.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult.toFixed(2)}x Sep-28E BVPS ₹${n0(pb.metric)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${jpb.mult.toFixed(2)}x Sep-27E BVPS ₹${n0(jpb.metric)}; Ke ${r1(V.ke)}%, ROE 17%, g 8%`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to ${V.sustainableRoe}%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged: 1.4x P/B on Sep-28E book (own one-year-forward P/B median since Apr-2021 × the bank set's re-rating); the quarter changes earnings and book, not the evidence for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 16-Oct-2026 close of ₹${n0(M.price.last)}. Cross-checks are wide: P/E ₹${Math.round(pe.value)}, justified P/B ₹${Math.round(jpb.value)} and residual income ₹${Math.round(ri.value)}; the last two capitalise a 17% RoE for longer and are the case for owning the stock. The flagged sensitivity from the initiation stands: our rule run on the post-Apr-2024 regime alone gives ~1.6x, worth ~₹${n0(1.6 * pb.metric)}. Post-results broker targets: Prabhudas Lilladher ₹380 (Buy), a broker note on Equitybulls ₹415 (Buy), ICICI Securities ₹450 (Buy, 2.2x FY28E ABV, from ₹400); all are above ours.`,
    scen: [['Bear', SC.bear.tp, '1.05x: write-off recoveries run out, NIM falls below 3.8% on deposit competition, ECL lifts steady-state provisions toward 1%, growth slows to the low teens'], ['Base', V.tp, `${pb.mult.toFixed(2)}x Sep-28E book`], ['Bull', SC.bull.tp, '1.65x: growth at the top of guidance, NIM holds above 4%, credit cost stays low, long-run ROE 19%']],
  },
  risks: [
    'Upside risk to our SELL: the street pays 2.0-2.2x book for a 20% RoE; if NIM holds above 4% through FY28 and RoA stays ~2%, our 1.4x (anchored on a 2021-26 median that includes the low-RoE years) will look too low.',
    'Margin: deposit competition after the October repo hike and pricing competition in gold and MSME loans (management expects both) could take NIM below 4% faster than we model.',
    'Credit and ECL: credit cost of 0.43% is low for a book that is 35% MSME/commercial; the ECL transition from 1-Apr-2027 is not yet quantified (management: "no big hit").',
    'Gold loans (~29% of advances): a gold-price fall or regulatory change on LTV would hit growth and collateral cover.',
    'Management succession: the MD & CEO has under two years left; a search committee has been formed.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Oct-2026: the 15-Oct-2026 results, investor presentation and earnings call, results-day news and broker notes, and the 16-Oct closing price (Screener.in price series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`KARURVYSYA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; NII ${Math.round(est.nii)} vs ${act.nii}; OI ${Math.round(est.oi)} vs ${act.oi}; opex ${Math.round(est.opex)} vs ${act.opex}; prov ${Math.round(est.prov)} vs ${act.prov}; EPS chg ${epsUp}`);

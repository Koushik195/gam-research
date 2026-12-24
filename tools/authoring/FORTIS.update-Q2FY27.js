// FORTIS Q2FY27 results update (dated 6-Nov-2026, the trading day after the 5-Nov-2026 results, filed 18:05 IST).
// Writes data/raw/FORTIS/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/FORTIS.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js FORTIS && node tools/authoring/FORTIS.update-Q2FY27.js && node src/model.js FORTIS
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'FORTIS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'FORTIS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`FORTIS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 6-Nov-2026 close). The presentation was filed at 18:05 IST on 5-Nov; the call
// was held on the morning of 6-Nov (transcript filed 10-Nov: cite the call date).
const SRC = {
  ppt: { t: 'Fortis Healthcare earnings presentation Q2FY27 and H1FY27, filed with NSE/BSE 5-Nov-2026 18:05 IST', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/6c319faf-8b70-4c0b-99a7-4a47186e08db.pdf' },
  call: { t: 'Fortis Healthcare Q2 & H1 FY27 earnings call, 6-Nov-2026 (morning; transcript filed with NSE/BSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/2a45c4df-ebd2-4c38-821d-2754c18de71c.pdf' },
  news: { t: 'HDFC Sky / PTI, 5-Nov-2026: "Fortis Healthcare Q2 net profit dips 2.53% to Rs 320.47 cr; revenue rises to Rs 2,735 cr"', url: 'https://hdfcsky.com/news/fortis-healthcare-q2-net-profit-dips-2-53-pc-to-rs-320-47-cr-revenue-rises-to-rs-2735-cr' },
  scr: { t: 'Screener.in quarterly results (consolidated; PAT attributable to owners from the "Profit for EPS" schedule) and daily closing prices', url: 'https://www.screener.in/company/FORTIS/consolidated/' },
};

// GAM's Q2 estimate = the initiation's FY27E less Q1FY27 actual, spread over Q2-Q4 in FY26's Q2:Q3:Q4 pattern.
// Hospitals: FY27E ₹9,049 cr (7,773 × 1.1641) − Q1 ₹2,187 cr = ₹6,862 cr; FY26 Q2 share of Q2-Q4 = 1,974/5,935 = 33.3%.
// Diagnostics (gross): FY27E ₹1,695 cr − Q1 ₹407 cr = ₹1,288 cr × 400/1,159 (FY26) = 34.5%. Eliminations 11.5% of diagnostics.
// Margins: FY27E segment EBITDA less Q1 actual over the remaining revenue (hospitals 22.9%, Agilus 24.1%); ESOP ₹40 cr (guided).
// Below EBITDA: (FY27E − Q1) / 3 for depreciation (₹129 cr), finance cost (₹79 cr) and other income before exceptional items
// (₹13 cr); tax plus minorities 26.8%; 75.51 cr shares.
const est = { hosp: (9048.6 - 2187) * 1974 / 5935, diag: (1695 - 407) * 400 / 1159 };
est.elim = -0.115 * est.diag; est.rev = est.hosp + est.diag + est.elim;
est.hospE = est.hosp * 0.229; est.diagE = est.diag * 0.241; est.ebitda = est.hospE + est.diagE - 40;
est.pbt = est.ebitda - 129 - 79 + 13; est.pat = est.pbt * (1 - 0.268); est.eps = est.pat / 75.51;
// Actuals (presentation; Screener for EBITDA after ESOP = operating profit, and attributable PAT). PAT/EPS include
// the ₹3 cr exceptional gain (Q2FY26 ₹23.5 cr, Q1FY27 ₹9.5 cr; reversal of impairment in an associate).
const act = { rev: 2735, hosp: 2340, diag: 448, hospE: 545, diagE: 118, ebitda: 623, pbt: 429, pat: 312, eps: 4.14 };
const q1 = { rev: 2545, hosp: 2187, diag: 407, hospE: 471, diagE: 97, ebitda: 537, pbt: 354, pat: 266, eps: 3.53 };
const ly = { rev: 2331, hosp: 1974, diag: 400, hospE: 452, diagE: 104, ebitda: 556, pbt: 402, pat: 322, eps: 4.26 };
const mg = (o, k = 'ebitda', b = 'rev') => o[k] / o[b] * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Hospitals revenue (₹ cr)', a: act.hosp, e: est.hosp, c: null, y: ly.hosp, q: q1.hosp, f: 'n0' },
    { k: 'Agilus gross revenue (₹ cr)', a: act.diag, e: est.diag, c: null, y: ly.diag, q: q1.diag, f: 'n0' },
    { k: 'Hospital op. EBITDA margin, pre-ESOP (%)', a: mg(act, 'hospE', 'hosp'), e: mg(est, 'hospE', 'hosp'), c: null, y: mg(ly, 'hospE', 'hosp'), q: mg(q1, 'hospE', 'hosp'), f: 'pct', bp: true },
    { k: 'Agilus op. EBITDA margin, pre-ESOP (%)', a: mg(act, 'diagE', 'diag'), e: mg(est, 'diagE', 'diag'), c: null, y: mg(ly, 'diagE', 'diag'), q: mg(q1, 'diagE', 'diag'), f: 'pct', bp: true },
    { k: 'EBITDA after ESOP (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0', note: 'Q2FY26 had no ESOP charge' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT before exceptional items (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, attributable (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0', note: 'Incl. exceptional gains' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the initiation\'s FY27E less Q1FY27 actual, spread over Q2-Q4 in FY26\'s quarterly pattern (hospitals ₹2,282 cr at 22.9%, Agilus ₹445 cr at 24.1%, ESOP ₹40 cr, tax and minorities 26.8%). PAT and EPS include exceptional gains (₹3 cr in Q2FY27, ₹23.5 cr in Q2FY26, ₹9.5 cr in Q1FY27). Q2FY26 EBITDA had no ESOP charge (scheme granted Apr-2026): pre-ESOP, consolidated EBITDA rose 19.2% YoY to ₹663 cr. No pre-results consensus was found for the quarter.',
  src: [SRC.ppt, SRC.scr, SRC.news],
};

const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [
    ['Hospitals revenue (₹2,340 cr)', g(2340, 2187), g(2340, 1974)],
    ['Hospital op. EBITDA (₹545 cr)', g(545, 471), g(545, 452)],
    ['Agilus gross revenue (₹448 cr)', g(448, 407), g(448, 400)],
    ['Agilus net revenue (₹394 cr)', g(394, 358), g(394, 357)],
    ['Agilus op. EBITDA (₹118 cr)', g(118, 97), g(118, 104)],
    ['International patients (₹190 cr)', null, 12.4],
    ['Focus specialties (60% of hospitals)', null, 16.7],
    ['Renal / neuro / ortho', null, 28],
  ],
  geos: [
    ['Delhi NCR incl. Jaipur (₹1,199 cr)', g(1199, 1132), g(1199, 995)],
    ['Punjab (₹431 cr; 76% occupancy)', g(431, 406), g(431, 384)],
    ['Bengaluru (₹309 cr; 63%)', g(309, 282), g(309, 245)],
    ['Mumbai (₹233 cr; 75%)', g(233, 216), g(233, 204)],
    ['Kolkata (₹141 cr; 75%)', g(141, 127), g(141, 121)],
  ],
  kpis: [
    ['Occupancy (%)', '72', '69', 'Q2FY26: 71%; occupied beds 3,616 (+9% YoY)'],
    ['ARPP (₹ lakh, gross IP)', '2.10', '2.11', '+6.8% YoY; price ~1.5 pp, rest case mix'],
    ['IP volume growth YoY (%)', '~13', 'n.a.', 'CFO on the call'],
    ['Facilities with op. margin >20%', '15 (84% of revenue)', '13 in FY26 (76%)', 'Two below 10%: Yeshwanthpur, Greater Noida'],
    ['ESOP charge (₹ cr)', '40', '31', 'FY27 ~₹140 cr; ~1.5% of revenue'],
    ['Agilus tests (m)', '11.39', '10.46', '+7.2% YoY; patients +5.8%; B2C 54% of revenue'],
    ['Net debt excl. leases (₹ cr)', '2,188', '2,334 (Mar-26)', '0.87x annualised EBITDA; Suguna (₹277 cr) paid in Oct'],
    ['Payor mix: CGHS + ECHS (%)', '11.8', '11.8 (Q2FY26)', 'Cash domestic 34.2%, TPAs 37.1%, international 7.7%'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Vivek Goyal, CFO', 'So, we expect end of the current financial year, the EBITDA margin should be flattish, and future financial year, we would not like to comment on the margin in the present circumstances. There is a lot of noise around on drug price and other things.', 'call'],
  ['Vivek Goyal, CFO', 'Of course, it will be a negative impact on the profitability. The drugs generally contribute around one-third of the oncology revenue, and not all drugs are part of this, and there are certain packages also.', 'call'],
  ['Vivek Goyal, CFO', 'If there is no impact, of course we will be meeting those FY\'29 margin guidance which we have given.', 'call'],
  ['Vivek Goyal, CFO', 'This year we are targeting to achieve, add around 500 plus beds, plus there is one acquisition ... Suguna in Bangalore. With that, we will be adding around 600 beds in the current financial year itself.', 'call'],
  ['Dr Ashutosh Raghuvanshi, MD & CEO', 'As far as FMRI is concerned, the new block is ready for some time. It is waiting for some final approvals. We are likely to receive those approvals within this month.', 'call'],
  ['Dr Ashutosh Raghuvanshi, MD & CEO', 'Court had originally indicated that this audit should be completed in six months\' time. So, we are looking forward to getting this behind us.', 'call'],
  ['Vijender Singh, CEO, Agilus', 'Our FY \'27 growth expectation remains in the 12% to 13% range as of now.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const segE = k => F.seg[k].adjEbitda.map((e, i) => r1(e / F.seg[k].revenue[i] * 100));
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Hospitals revenue growth (%)', [16.4, 13.4, 13.3], [17.5, 14.0, 13.3]],
    ['Hospital op. margin, pre-ESOP (%)', [22.6, 23.4, 23.8], segE('hosp')],
    ['Agilus op. margin, pre-ESOP (%)', [24.0, 24.5, 24.5], segE('diag')],
    ['Capex (₹ cr; FY27E incl. Suguna)', [1150, 1200, 1250], [1430, 1250, 1250]],
    ['Tax + minorities (% of PBT)', [26.8, 26.5, 26.5], [27.2, 27.0, 27.0]],
  ],
};

const bm = k => V.blend.methods.find(m => m.key === k);
const parts = V.sotp.parts;
const pv = re => Math.round(parts.find(p => re.test(p.name)).perShare);
const out = {
  symbol: 'FORTIS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A clean beat, but management stops guiding margins beyond FY27. Target ₹680; SELL retained',
  verdict: `Beat on margins: EBITDA ₹623 cr was ~6% above our path and PAT ~7% above. But the CFO now guides flat FY27 margins (~22% after ESOP) and will not guide FY28-29 as oncology drug-price caps take effect. We raise FY27E EPS ${r1((ne[0] / oe[0] - 1) * 100)}% and cut FY28E ${Math.abs(r1((ne[1] / oe[1] - 1) * 100))}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} our target implies ${Math.abs(Math.round(V.upside))}% downside: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+17.3% YoY), 2% above our path: hospitals ₹2,340 cr (+18.6%; IP volumes +13%, ARPP +6.8%, occupancy 72%), Agilus ₹448 cr (+12.2%). Every cluster grew; Bengaluru +26% and NCR +20%, Punjab +12% (capacity-constrained at >70% occupancy).`,
    'Margins beat: hospitals 23.3% pre-ESOP (our 22.9%; 15 facilities above 20%), Agilus 26.2% (our 24.1%). EBITDA after the ₹40 cr ESOP charge ₹623 cr (22.8%), PAT ₹312 cr (+4% YoY before exceptional items, as ESOP, depreciation and interest rose).',
    'Guidance weakened: FY27 consolidated margin "flattish" at ~22% after ESOP; no FY28-29 guidance until the impact of the Nov-2026 price cap on 137 oncology drugs (drugs ≈ one-third of oncology revenue) is known. FMRI\'s new tower still awaits approvals.',
    `Growth capital: Suguna Hospital (110 beds, Bengaluru, ₹277 cr cash) bought in Oct; a 29-year services deal for a 400+ bed hospital in Ashok Vihar, Delhi (3-4 years); ~₹3,500 cr of committed capex over 3-3.5 years. The stock fell 6.5% on 6-Nov to ₹${n0(M.price.last)}.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter was better than we expected on the numbers: volumes, not price, drove hospital growth (IP volumes +13%; price only ~1.5 pp of the 6.8% ARPP rise), and margin gains came from maturing units (Manesar is now EBITDA-positive, FEHI near 20%). Agilus had its best margin in two years. We raise FY27E hospital growth to 17.5% and Agilus margins to the top of the 24-25% guidance.',
    'But our SELL rested on margins being capped by payer and drug-pricing pressure, and the call moved that way: the CFO dropped forward guidance and conceded a "negative impact" from the oncology drug-price cap; the old ~25% FY29 target now holds only "if there is no impact". We cut hospital margins by 50 bp in FY28E and 40 bp in FY29E. Net: FY27E EPS barely changes, FY28-29E EPS fall 1-2%.',
    'Capital allocation is shifting to acquisitions (Suguna, more "actively" pursued in Mumbai, Kolkata, Hyderabad) and an asset-light 400-bed deal; IHH could add ~₹10,000 cr of equity "over time". We add Suguna\'s ₹277 cr to FY27E capex; we do not model further deals or an IHH issue. The forensic audit (court timeline ~6 months from Aug-2026) is unresolved.',
  ],
  valuation: {
    rows: [
      ['Hospitals', `18.5x Sep-28E op. EBITDA ₹${n0(parts[0].metric)} cr`, pv(/^Hospitals/)],
      ['Less: ESOP, capitalised', '18.5x Sep-28E ESOP charge', pv(/ESOP/)],
      ['Agilus (100%)', `18x Sep-28E op. EBITDA ₹${n0(parts[2].metric)} cr`, pv(/Diagnostics/)],
      ['Less: Agilus minority (11.68%)', 'At the same multiple', pv(/minority/)],
      ['Less: net debt incl. leases', 'Sep-27E', pv(/Net debt/)],
      ['Target price (₹/share, SOTP)', `${r1(sh)} cr shares`, V.tp],
      ['P/E (cross-check)', `31x Sep-28E EPS ₹${r1(bm('pe').metric)}`, Math.round(bm('pe').value)],
      ['DCF (cross-check)', `WACC ${r1(V.wacc || V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(bm('dcf').value)],
    ],
    text: `We keep the sum of the parts and its multiples (hospitals 18.5x and Agilus 18x Sep-28E EV/EBITDA: Fortis's own forward medians less the sector de-rating, set at initiation five weeks ago). The quarter does not change that evidence: the beat lifts FY27E, while the withdrawn FY28-29 guidance argues against paying more. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}): lower FY28-29E hospital EBITDA and Suguna's cost outweigh the better Agilus margin. At the 6-Nov-2026 close of ₹${n0(M.price.last)} (₹819.80 on 5-Nov), the target implies ${Math.abs(r1(V.upside))}% downside; the price still reflects the street's 27-30x hospital multiples.`,
    scen: [['Bear', SC.bear.tp, '15.5x / 15x: drug caps cut oncology margins, ramp-ups slow, forensic audit drags on'], ['Base', V.tp, '18.5x hospitals / 18x Agilus, Sep-28E'], ['Bull', SC.bull.tp, '25x / 22x: FMRI tower and new beds fill, drug caps absorbed, IHH injects growth capital']],
  },
  risks: [
    'Upside: the oncology drug-price cap is absorbed through package pricing (management "fairly confident" of mitigating it), FY29 ~25% margin guidance reinstated.',
    'Upside: IHH raises its stake above 50% through a primary issue (~₹10,000 cr "over time") that funds value-accretive acquisitions; the forensic audit closes without findings.',
    'Upside: faster bed additions (~600 in FY27, ~2,000 in the pipeline) and Bengaluru occupancy (BG Road ~58%) catching up with the network.',
    'Downside to our numbers: wider drug and consumable price controls (CGHS/ECHS, Supreme Court), doctor attrition in NCR as competitors add capacity.',
    'Execution: integration of Suguna and People Tree, FMRI tower approvals, acquisitions priced above the 15% IRR hurdle.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results and presentation, the 6-Nov-2026 earnings call, results-day news, and the 6-Nov close (Screener.in daily series). Post-results broker notes (from 7-Nov) are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`FORTIS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}`);

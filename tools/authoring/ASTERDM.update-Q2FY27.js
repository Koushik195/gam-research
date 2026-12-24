// Aster DM Quality Care Q2FY27 results update (dated 9-Nov-2026, the first full trading session after the
// 6-Nov-2026 results and call; the 8-Nov Muhurat session was a one-hour Diwali session).
// Writes data/raw/ASTERDM/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/ASTERDM.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js ASTERDM && node tools/authoring/ASTERDM.update-Q2FY27.js && node src/model.js ASTERDM
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ASTERDM', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ASTERDM.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-09';
if (M.meta.asOf !== DATE) throw new Error(`ASTERDM model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by 9-Nov-2026). Deck and results filed with BSE/NSE on 6-Nov-2026; the call was held on
// 6-Nov-2026 (video link filed that day); the transcript was filed on 13-Nov-2026, so quotes are cited to the call.
const SRC = {
  call: { t: 'Aster DM Quality Care Q2 & H1 FY27 earnings call, 6-Nov-2026 (recording filed with BSE/NSE 6-Nov-2026)', url: 'https://www.youtube.com/watch?v=jLQQDLFZAUY' },
  deck: { t: 'Aster DM Quality Care Q2 & H1 FY27 earnings presentation (revised), BSE filing 6-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=98049f9e-5f24-4b59-8e71-c9b7831e3d4a.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated, reported; QCIL from 1-Jul-2026)', url: 'https://www.screener.in/company/ASTERDM/consolidated/' },
  mosl: { t: 'Motilal Oswal Q2FY27 note, Buy, TP ₹870 (9-Nov-2026), via Investmentguruindia', url: 'https://investmentguruindia.com/newsdetail/buy-aster-dm-ltd-for-target-rs-870-by-motilal-oswal-financial-services-ltd938163' },
  pl: { t: 'PL Capital Q2FY27 result update "Merger synergies on track", Buy (9-Nov-2026)', url: 'https://www.plindia.com/pl-research/aster-dm-quality-care-asterdm-in-q2fy27-result-update-merger-synergies-on-track-buy/' },
};

// GAM's Q2 estimate = the path implied by the initiation's FY27E (Rs10,769 cr revenue, Rs2,402 cr post-Ind AS
// EBITDA, Rs1,050 cr PAT) after the pro-forma Q1FY27 actual (Rs2,600 cr / Rs559 cr): Q2-Q4 revenue Rs8,169 cr =
// +14.9% on the pro-forma Q2-Q4FY26 base (Rs2,382 + 2,366 + 2,361 cr), applied to Q2FY26's Rs2,382 cr; margin =
// remaining EBITDA / remaining revenue = 22.6%. PAT = EBITDA + FY27E other income/4 (30) - interest/4 (82.5) -
// D&A/4 (144) less 35% tax+minorities+associates.
const q2q4Base = 2382 + 2366 + 2361, gRest = (10769 - 2600) / q2q4Base;
const est = { rev: 2382 * gRest, mg: (2402 - 559) / (10769 - 2600) * 100 };
est.ebitda = est.rev * est.mg / 100; est.int = 330 / 4; est.pat = (est.ebitda + 120 / 4 - est.int - 577 / 4) * 0.65; est.eps = est.pat / sh;
// Actuals: deck (pro-forma combined basis for the comparatives); finance cost from Screener (reported).
const act = { rev: 2829, opE: 678, ebitda: 663, int: 119, pat: 281, eps: 281 / sh, occ: 68 };
const q1 = { rev: 5429 - 2829, opE: 1255 - 678, ebitda: 1222 - 663, pat: 457 - 281, occ: 64 };
q1.eps = q1.pat / sh;
const ly = { rev: 2382, opE: 545, ebitda: 520, pat: 210, occ: 65 };
ly.eps = ly.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26 PF', 'YoY', 'Q1FY27 PF', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Operating EBITDA, company basis (₹ cr)', a: act.opE, e: null, c: null, y: ly.opE, q: q1.opE, f: 'n0' },
    { k: 'EBITDA post Ind AS 116 (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin post Ind AS (%)', a: mg(act), e: est.mg, c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Finance cost (₹ cr)', a: act.int, e: null, c: null, y: null, q: null, f: 'n0' },
    { k: 'Normalised PAT after minorities (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'Normalised EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
    { k: 'Occupancy, census beds (%)', a: act.occ, e: 65, c: null, y: ly.occ, q: q1.occ, f: 'pct', pp: true },
  ],
  note: `GAM est. = the quarter implied by the initiation's FY27E after the pro-forma Q1 actual (Q2-Q4 revenue +${r1((gRest - 1) * 100)}% YoY, post-Ind AS margin ${r1(est.mg)}%, quarter of FY27E interest/D&A/other income, 35% tax+minorities); occupancy est. = FY27E existing-network 65%. Comparatives are the company's pro-forma (Aster + QCIL); reported Q2FY27 attributable PAT ₹262 cr (EPS ₹3.01) after merger costs and associates' losses. Finance cost per Screener (no pro-forma comparatives); our path had ~₹83 cr, so the ₹119 cr actual is a ~44% overrun (a negative). No published pre-results consensus found.`,
  src: [SRC.deck, SRC.scr],
};

// Operating metrics. The page's two small tables are labelled for IT services ("Industry vertical", "QoQ CC",
// "YoY CC"); here they carry revenue growth (%) by cluster and by hospital maturity (H1FY27 YoY).
const ops = {
  verticals: [['Kerala & Tamil Nadu cluster, revenue (₹1,216 cr)', r1((1216 / (2334 - 1216) - 1) * 100), 23], ['South-West & Central cluster (₹689 cr)', r1((689 / (1322 - 689) - 1) * 100), 16], ['South-East incl. Bangladesh (₹830 cr)', r1((830 / (1618 - 830) - 1) * 100), 13], ['CONGO specialties (53% of revenue)', null, 16], ['Medical value travel (4% of revenue)', null, 36]],
  geos: [['Mature hospitals (64% of beds), H1 revenue', null, 18], ['Focus hospitals (15% of beds), H1', null, 13], ['Emerging hospitals (10% of beds), H1', null, 62], ['Under-performing (11% of beds), H1', null, 24], ['Network total, H1 hospital revenue', null, 19]],
  kpis: [
    ['Operational beds', '10,611', '10,559', '+4% YoY; capacity beds 10,840; pipeline +4,230 to 15,070'],
    ['Occupancy (census beds, %)', '68', '64', '+335 bp YoY; occupied beds +8% YoY'],
    ['Patients served (mn)', '2.18', '1.96', '+12% YoY'],
    ['ALOS (days)', '3.3', '3.3', 'Flat YoY'],
    ['Payor mix: TPA / insurance (%)', '33', '–', 'Q2FY26: 31%; walk-in 54% (56%), government 9%'],
    ['Operating EBITDA margin, mature units (H1, %)', '30.2', '–', '+186 bp YoY; 83% of hospital EBITDA'],
    ['Merger synergies (₹ cr)', '16.6', '–', 'Annualised run-rate ₹65 cr; full potential ₹200 cr'],
    ['Net debt incl. leases (₹ cr)', '1,719', '–', 'Gross debt ₹3,959 cr (leases ₹1,981 cr) less cash ₹2,240 cr; 0.87x EBITDA ex leases'],
    ['ROCE (%)', '23.0', '–', '+152 bp YoY (company definition)'],
  ],
  src: [SRC.deck, SRC.call],
};

const quotes = [
  ['Sunil Kumar M R, Group CFO', 'We also need to remember that healthcare has seasonality. Q3 and Q4 are more festive quarters, so you will not see the same level of margins there.', 'call'],
  ['Sunil Kumar M R, Group CFO', 'What we have always guided is that two to three years post-merger, we want to be at 24%-25% on a full-year basis ... We should not refer to just one quarter as the base; when you look at H1, we are still at 23.1%.', 'call'],
  ['Varun Khanna, MD & Group CEO', 'I am not sure that the INR 200 crore will be spread over three years; we could do it far faster ... we anticipate that over the next three to four quarters, on a run-rate basis, we will be able to impact this entire synergy.', 'call'],
  ['Sunil Kumar M R, Group CFO', 'Whitefield broke even in three months, Nagercoil in four months and Kasaragod in nine months ... So, we do not see a drag on our P&L, whether the synergies are there or not.', 'call'],
  ['Varun Khanna, MD & Group CEO', 'The impact of the current regulation is limited to specific drugs in oncology, and we do not have an impact at this point in time.', 'call'],
  ['Varun Khanna, MD & Group CEO', 'Sorry, we are not sharing those numbers anymore ... all the numbers are like-for-like.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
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
    ['Existing-network occupancy (%)', [65, 67, 68.5], [66, 68, 69.5]],
    ['Finance cost (₹ cr)', [330, 340, 350], F.interest],
    ['Tax + minorities + associates (% of PBT)', [35, 34.5, 34.3], [38, 37.5, 37.3]],
    ['Capex incl. new leases (₹ cr)', [1550, 1900, 2000], F.capex],
  ],
};

const ev = V.blend.methods.find(m => m.key === 'ev'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const pct = (a, b) => (a / b - 1) * 100;
const epsChg = ne.map((v, i) => pct(v, oe[i]));
const out = {
  symbol: 'ASTERDM', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-06', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Strong first merged quarter at the operating line; interest and minorities take it back. HOLD, TP ₹710',
  verdict: `A clear beat on revenue and EBITDA (+${r1(pct(act.ebitda, est.ebitda))}% vs our path), but finance cost and minorities run well above what we had for QCIL. We raise EBITDA ${r1(pct(F.ebitda[0], old.ebitda[0]))}-${r1(pct(F.ebitda[2], old.ebitda[2]))}% and cut EPS ${Math.round(Math.min(...epsChg.map(v => -v)))}-${Math.round(Math.max(...epsChg.map(v => -v)))}%; target ₹${n0(V.tp)} unchanged. At ₹${n0(M.price.last)} the stock is ${r1(-V.upside)}% above target, inside the HOLD band.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+19% YoY pro-forma, +${r1(pct(act.rev, q1.rev))}% QoQ), ${r1(pct(act.rev, est.rev))}% above our implied ₹${n0(est.rev)} cr: patients +12%, occupancy 68% (+335 bp YoY) on 4% more beds, CONGO +16%, medical travel +36%, a dengue-led lift in medical cases.`,
    `Post-Ind AS EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (our ${r1(est.mg)}%; operating basis 24.0%, +111 bp YoY). Synergies ₹16.6 cr in the quarter; run-rate ₹65 cr of ₹200 cr, now front-loaded into the next four quarters.`,
    `Below EBITDA it is less clean: finance cost ₹${act.int} cr (we had ~₹${Math.round(est.int)} cr a quarter) and minorities ₹60 cr (~19% of profit) take normalised PAT to ₹${act.pat} cr, only ${r1(pct(act.pat, est.pat))}% above our path; reported PAT ₹262 cr after merger costs.`,
    `What changed: occupancy +1 pp a year, margin +10/+40/+40 bp (synergies sooner), but finance cost +₹110-120 cr a year and tax+minorities ~3 pp higher. EPS ${r1(epsChg[0])}% / ${r1(epsChg[1])}% / ${r1(epsChg[2])}% for FY27-29E. EBITDA-based target unchanged at ₹${n0(V.tp)} as the higher minority share trims the multiple to 20.0x.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the operating half of our thesis and then some: the merged network filled faster than we modelled (68% occupancy against 65% for the year), complex care grew mid-teens and the emerging units turned quickly. The mature hospitals now run a 30% operating margin. Management chose not to give separate Aster and QCIL numbers, so from now on the company has to be judged as one network.',
    'The P&L below EBITDA is where we were wrong. QCIL brought more finance cost (₹119 cr in the quarter on ₹3,959 cr of gross debt including leases) and larger outside stakes (minorities ₹60 cr) than our initiation allowed for. We lift finance cost to ₹450-460 cr a year and the tax+minorities+associates line to ~38%; together these more than offset the higher EBITDA, so FY27-29E EPS falls 6-9%.',
    'Margins: we move FY28E to 23.6% post-Ind AS (24.2% company basis) because synergies are front-loaded (full run-rate within four quarters, in the P&L within six to seven), and FY29E to 24.0%, mid-range of the 24-25% target management repeated. FY27E rises only 10 bp: the CFO warned Q3-Q4 margins will be lower than Q2 (festive season), and H1 was 22.5%.',
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr (23.0x after 13% minorities)`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `Method unchanged: EV/EBITDA on Sep-28E, 23.0x after minorities (derived at initiation from the stock's post-deal forward multiple and the peer de-rating). The quarter changed one input: minorities are larger than we assumed, so we raise their share of EBITDA from 11% to 13%, and the consolidated-equivalent multiple falls from 20.5x to 20.0x (bull 23.6x, bear 17.9x). Higher EBITDA offsets it: target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(V.upside)}% from the 9-Nov-2026 close of ₹${n0(M.price.last)}. The stock jumped 5% in the 8-Nov Muhurat session to ₹749 and gave back half on 9-Nov. Brokers stay more bullish (Motilal Oswal ₹870, PL Buy) on higher multiples of 27-32x.`,
    scen: [['Bear', SC.bear.tp, '17.9x: slow ramps, drug-price caps, margin stalls near 22%'], ['Base', V.tp, '20.0x Sep-28E EBITDA'], ['Bull', SC.bull.tp, '23.6x: synergies of ₹200 cr+ in FY28, occupancy 70%+, margin ~24.5%']],
  },
  risks: [
    'Price regulation: drug and consumable caps (oncology now; Supreme Court proceedings on hospital mark-ups) and the Kerala assembly committee\'s call for hospital price controls; the Kerala & Tamil Nadu cluster is ~45% of revenue.',
    'Finance cost and minorities: neither was split out; if Q2 interest is the run-rate, FY28E EPS falls another ~2%.',
    'Execution of the 4,230-bed pipeline (Trivandrum 454 beds in FY27, Hyderabad, Sarjapur, brownfield blocks): ramp-ups and capex of ~₹2,000 cr a year.',
    'Seasonality: Q2 benefited from dengue-led medical admissions; Q3-Q4 margins are guided lower.',
    'Integration: doctor retention and leadership changes across four brands; upside if synergies exceed ₹200 cr.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 9-Nov-2026: the 6-Nov-2026 results, investor presentation and earnings call, Screener.in quarterly figures, broker notes dated 9-Nov-2026, and the 9-Nov close (Screener.in daily series). The call transcript filed on 13-Nov-2026 was used only to quote the 6-Nov call verbatim.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ASTERDM Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${epsChg.map(r1)}`);

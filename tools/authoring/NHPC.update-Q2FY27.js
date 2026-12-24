// NHPC Q2FY27 results update (dated 5-Nov-2026: the board adopted the results on 4-Nov-2026 and the earnings call
// was held on the morning of 5-Nov-2026; 5-Nov is the first full trading day after the results).
// Writes data/raw/NHPC/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/NHPC.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js NHPC && node tools/authoring/NHPC.update-Q2FY27.js && node src/model.js NHPC
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NHPC', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NHPC.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`NHPC model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;
const pc0 = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;

// Sources (all public by the close on 5-Nov-2026). The call transcript was filed with BSE on 13-Nov-2026; the call
// itself (and its recording on nhpcindia.com) was public on 5-Nov-2026, so we cite the call.
const SRC = {
  call: { t: 'NHPC Q2FY27 earnings call, 5-Nov-2026 (hosted by Elara Securities; recording on nhpcindia.com, transcript later filed with BSE/NSE)', url: 'https://www.nhpcindia.com/assests/pzi_public/pdf_link/Q2_26-27.mp3' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closes (4-Nov ₹78.49; 5-Nov ₹80.60)', url: 'https://www.screener.in/company/NHPC/consolidated/' },
  clsa: { t: 'CLSA on NHPC Q2FY27 (High-Conviction Outperform, ₹117), via Business Today, 5-Nov-2026', url: 'https://www.businesstoday.in/' },
  elara: { t: 'Elara Securities on NHPC Q2FY27 (Buy, ₹97), note summary, 5-Nov-2026', url: 'https://www.elaracapital.com/' },
};

// Q2FY27 actual vs the quarterly path implied by the initiation (30-Sep-2026):
//  revenue  = (FY27E ₹14,263 cr − Q1FY27 ₹3,808 cr) × Q2's share of FY26's Q2-Q4 revenue (3,365 / 8,402 = 40.0%);
//  EBITDA   = 60% margin (Q2FY26's 60.2%: the monsoon quarter; our 55% FY27E included the lean H2);
//  other income = (FY27E ₹1,501 cr − Q1 ₹407 cr) / 3; finance cost = (₹2,600 cr − Q1 ₹606 cr) / 3;
//  depreciation = our plant build (₹2,620 cr − Q1 ₹600 cr) / 3; tax 25%; NHDC minorities ₹445 cr / 4.
const est = {};
est.rev = (14263 - 3808) * 3365 / (3365 + 2221 + 2816);
est.ebitda = est.rev * 0.60; est.oi = (1501 - 407) / 3; est.int = (2600 - 606) / 3; est.dep = (2620 - 600) / 3;
est.pbt = est.ebitda + est.oi - est.int - est.dep; est.pat = est.pbt * 0.75 - 445 / 4; est.eps = est.pat / 1004.5;
const act = { rev: 4483, ebitda: 2876, oi: 484, int: 556, dep: 610, pbt: 2194, pat: 1549, eps: 1.54 };
const q1 = { rev: 3808, ebitda: 2352, oi: 407, int: 606, dep: 600, pbt: 1554, pat: 1096, eps: 1.09 };
const yq = { rev: 3365, ebitda: 2027, oi: 448, int: 278, dep: 441, pbt: 1755, pat: 1021, eps: 1.02 };
const mg = o => o.ebitda / o.rev * 100;
const adjPat = act.pat + 231; // add back the Teesta-IV provision (no tax effect stated by management)
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income incl. regulatory (₹ cr)', a: act.oi, e: est.oi, c: null, y: yq.oi, q: q1.oi, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: yq.int, q: q1.int, f: 'n0' },
    { k: 'Depreciation (₹ cr)', a: act.dep, e: est.dep, c: null, y: yq.dep, q: q1.dep, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yq.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated. GAM est. = the initiation's FY27E less Q1FY27, spread over Q2-Q4 in FY26's revenue pattern (Q2 = 40.0%), at a 60% EBITDA margin (Q2FY26 60.2%), with FY27E other income, finance cost and plant-build depreciation spread evenly, 25% tax and ₹111 cr of NHDC minorities. EBITDA is after a ₹231 cr Teesta-IV provision (other expenses): before it, margin was 69.3% and PAT ₹${n0(adjPat)} cr (management: "add back this Rs. 231 Crore"). Other income includes ~₹297 cr of net regulatory-deferral income (company other income ₹187 cr). No consensus figure was found for the quarter.`,
  src: [SRC.scr, SRC.call],
};

const gen = 13935, genQ1 = 23741 - 13935, genY = 11870;
const ops = {
  verticals: [
    ['Generation (13,935 MU)', r1(pct(gen, genQ1)), r1(pct(gen, genY))],
    ['Revenue from operations', r1(pct(act.rev, q1.rev)), r1(pct(act.rev, yq.rev))],
    ['EBITDA', r1(pct(act.ebitda, q1.ebitda)), r1(pct(act.ebitda, yq.ebitda))],
    ['Incentives (₹59 cr)', r1(pct(59, 103 - 59)), r1(pct(59, 253))],
    ['PAT to owners', r1(pct(act.pat, q1.pat)), r1(pct(act.pat, yq.pat))],
  ],
  geos: [
    ['Generation expenses (₹277 cr)', r1(pct(277, 552 - 277)), r1(pct(277, 302))],
    ['Employee cost (₹392 cr)', r1(pct(392, 793 - 392)), r1(pct(392, 326))],
    ['Other expenses (₹938 cr)', r1(pct(938, 1717 - 938)), r1(pct(938, 710))],
    ['Finance cost (₹556 cr)', r1(pct(act.int, q1.int)), r1(pct(act.int, yq.int))],
    ['Depreciation (₹610 cr)', r1(pct(act.dep, q1.dep)), r1(pct(act.dep, yq.dep))],
  ],
  kpis: [
    ['Plant availability factor (%)', '92.24', '', 'Q2FY26 78.58%; H1FY27 86.67% (81.10%)'],
    ['Subansiri Lower in operation (MW)', '1,250', '1,000', 'Unit 5 on 23-Oct-2026; two more in FY27, last by Jun-2027; Q2 PBT ₹132 cr'],
    ['Parbati-II PBT (₹ cr)', '215', '23', 'Loss of ₹164 cr in Q2FY26; Parbati-III +₹80 cr; final tariff hearing 11-Nov'],
    ['Teesta-V (MU / PBT ₹ cr)', '859 / 99', 'shut', 'Back in commercial operation from Jul-2026'],
    ['Teesta-IV provision (₹ cr)', '231', '', 'The only one-off; adjusted PAT ~₹1,780 cr'],
    ['Capex, H1 (₹ cr)', '5,232', '', 'FY27 target ₹14,300 cr; ~₹6,500 cr spent to date (call)'],
    ['Trade receivables (₹ cr)', '4,283', '2,630 (Mar)', '₹1,159 cr on 3-Nov, ₹6 cr over 45 days'],
    ['Group debt (₹ cr)', '~59,000', '', '~₹29,000 cr in operating projects (call)'],
  ],
  src: [SRC.call, SRC.scr],
};
// The page labels these two tables "Industry vertical" / "Geography" with "QoQ CC / YoY CC" columns (TCS template):
// here they are operating lines and cost lines, QoQ / YoY % change.

const quotes = [
  ['Bhupender Gupta, CMD', 'We are targeting to commission 2 more units of Subansiri during the current financial year and the remaining 1 unit is expected to be commissioned by June\'27.', 'call'],
  ['Bhupender Gupta, CMD', '[Pakal Dul] is expected to be commissioned fully by June\'27, though we are targeting the commissioning of two units by March\'27.', 'call'],
  ['Saroj Kumar Roy, NHPC finance', 'Only one provision we have made in this Q2, which is Rs. 231 Crore regarding Teesta-IV. So, if you add back this Rs. 231 Crore entirely to the reported PAT, you will arrive at the adjusted PAT.', 'call'],
  ['Saroj Kumar Roy, NHPC finance', 'Subansiri Lower has generated around 300 MUs higher than the proportionate design energy ... Subansiri has added Rs. 132 Crore approx. profit in Q2.', 'call'],
  ['Saroj Kumar Roy, NHPC finance', 'On yearly basis, we are expecting AFC of Rs. 5,500 Crore approx. from Subansiri on full commissioning basis.', 'call'],
  ['Saroj Kumar Roy, NHPC finance', 'By FY\'28, we are targeting to generate PAT level of Rs. 6,000 Crore - 6,400 Crore approx.', 'call'],
  ['Bhupender Gupta, CMD', 'There is some issue of connectivity that\'s why these [solar] projects are getting delayed.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const chg = i => pct(ne[i], oe[i]);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Revenue growth (%)', [22.8, 42.6, 10.5], F.salesGrowth.map(r1)],
    ['Finance cost (₹ cr)', [2600, 3900, 4080], F.interest.map(Math.round)],
    ['Other income incl. regulatory (₹ cr)', [1501, 946, 756], F.otherIncome.map(Math.round)],
    ['Book value per share (₹)', [41.9, 44.6, 47.6], F.bvps.map(r1)],
  ],
};

const pb = V.blend.methods.find(m => m.key === 'pb'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const px = M.price.last;
const out = {
  symbol: 'NHPC', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: px, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `New plants deliver a large beat; we raise EPS ${pc0(chg(2))} to ${pc0(chg(0))}, but at ₹${r1(px)} the stock is above our ₹${n0(V.tp)} target: down to SELL`,
  verdict: `A clear beat: PAT to owners ₹${n0(act.pat)} cr (+52% YoY) against our ₹${n0(est.pat)} cr path, on Parbati-II, Subansiri and Teesta-V, lower finance cost and no water cess in Uttarakhand. We raise FY27-29E EPS by ${pc0(chg(0))} / ${pc0(chg(1))} / ${pc0(chg(2))}; the P/B target rises to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). The stock has run 11% since our initiation: at ₹${r1(px)} it is ${Math.abs(Math.round(V.upside))}% above the target: SELL (was HOLD).`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+33% YoY, +18% QoQ) on generation of 13,935 MU (+17%) and PAF of 92.2% (78.6%): Subansiri (1,000 MW in the quarter, 300 MU above proportionate design energy), Parbati-II (PBT ₹215 cr vs a ₹164 cr loss) and Teesta-V (859 MU) all delivered. Incentives fell to ₹59 cr (₹253 cr).`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (our ${r1(mg(est))}%) after a ₹231 cr Teesta-IV provision; 69% before it. Finance cost ₹556 cr fell QoQ (our path ₹${n0(est.int)} cr). PAT to owners ₹${n0(act.pat)} cr, ${pc0(pct(act.pat, est.pat))} vs our path; ~₹1,780 cr before the provision. H1 PAT ₹2,645 cr already exceeds our old FY27E (₹${n0(old.pat[0])} cr).`,
    'Projects broadly on our timetable: Subansiri unit 5 on 23-Oct, two more units in FY27, the last by Jun-2027 (as we had); Pakal Dul two units by Mar-2027, all by Jun-2027; Kiru by Mar-2027; Rangit-IV Dec-2026. Solar slips (600 MW Gujarat to Nov-2027) on connectivity.',
    `What changed: FY27E PAT to ₹${n0(F.pat[0])} cr (was ₹${n0(old.pat[0])} cr), FY28E ₹${n0(F.pat[1])} cr (was ₹${n0(old.pat[1])} cr): higher margin, lower finance cost, more regulatory income. Method and multiple unchanged (1.55x Sep-28E book); the target moves ₹2 on book, the price moved ₹8.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter is better than our initiation path on every line that matters: new plants are earning (Parbati-II alone swung ₹380 cr of PBT YoY), Teesta-V is back, finance cost is lower than we assumed, and costs fell where we did not expect it (no water cess in Uttarakhand, lower insurance). Our initiation FY27E was too low: H1 PAT of ₹2,645 cr already passed it.',
    `We now model FY27E EBITDA margin of 57.5% (was 55%; ~50% in the lean H2), 67% / 68% for FY28-29E, finance cost ₹2,450 / 3,700 / 3,900 cr and ₹1,050 cr of FY27E regulatory income. On our plant build FY27E PAT is ~₹3,400 cr; the model shows ₹${n0(F.pat[0])} cr because its single depreciation rate moves ~₹500 cr of depreciation from FY28E into FY27E (the two-year total, and so Sep-28E book, is right).`,
    `We remain below management (FY28 PAT "₹6,000-6,400 cr") and the street: our FY28E ₹${n0(F.pat[1])} cr is after ~₹700 cr of minorities (NHDC and CVPPL) and assumes CERC books Subansiri at 90-95% of its claim, not all of it. The quarter does not change the value of the regulated book, which is what the stock trades on: book grows ~7% a year, and at ₹${r1(px)} the stock is at ${r1(px / ((F.bvps[1] + F.bvps[2]) / 2))}x Sep-28E book against our 1.55x (its own median 1.66x, less the sector de-rating).`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E book ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (1.55x P/B on Sep-28E owners' book: NHPC's own median one-year-forward P/B since Apr-2021 of 1.66x, less the power sector's five-year de-rating). Higher FY27-28E profits add ₹${(pb.metric - (old.sales ? (44.58 + 47.55) / 2 : 0)).toFixed(1)} to Sep-28E book (₹${r1(pb.metric)} vs ₹46.1); the target rises to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 5-Nov-2026 close of ₹${r1(px)}. The stock rose 2.7% on 5-Nov (₹78.49 on 4-Nov) and 10.7% since our 30-Sep initiation (₹${r1(prev.price)}). The P/E cross-check (₹${Math.round(pe.value)}) is close to the price; the DCF (₹${Math.round(dcf.value)}) stays far below book because most capital earns about its cost and a third is CWIP. Results-day brokers are far more positive: CLSA ₹117 (High-Conviction Outperform), Elara ₹97 (Buy, now on 2.0x FY29E regulated equity).`,
    scen: [['Bear', SC.bear.tp, '0.8x: Subansiri, Pakal Dul and Kiru slip a year, CERC disallows part of Subansiri\'s cost, a dry year'], ['Base', V.tp, '1.55x Sep-28E book'], ['Bull', SC.bull.tp, '1.85x: all units on time, full cost allowed, Kamala and Etalin start']],
  },
  risks: [
    'Upside risk to our SELL: CERC allows Subansiri\'s and Parbati-II\'s full costs (both booked at 80%; ~₹500 cr unrecognised at Parbati-II), and the market pays for the capacity pipeline (street targets up to ₹117).',
    'Commissioning: the last Subansiri unit, Pakal Dul and Kiru are all due Mar-Jun 2027; each quarter of slip moves earnings and book.',
    'Hydrology: secondary energy and incentives (₹59 cr vs ₹253 cr in Q2FY26) swing with the monsoon; H2 is the lean season (~30% of generation).',
    'One-off provisions and true-ups (Teesta-IV ₹231 cr this quarter; tariff-order adjustments, arbitration).',
    'Funding: ~₹14,000-15,000 cr of capex a year and ~₹59,000 cr of group debt; floods and silt (Teesta-V was out 33 months).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 results, the 5-Nov-2026 earnings call (transcript filed later), results-day broker comment, and the 5-Nov closing price (Screener.in daily series). FY27E-29E are consolidated, profit attributable to owners. NHPC publishes no consolidated EBITDA; ours is Screener\'s operating profit.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`NHPC Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%, bull ${out.bull} bear ${out.bear}; est PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS chg ${[0, 1, 2].map(i => chg(i).toFixed(1)).join('/')}`);

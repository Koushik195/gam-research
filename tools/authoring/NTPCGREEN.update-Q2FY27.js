// NTPC Green Energy Q2FY27 results update (dated 2-Nov-2026, the trading day after the 30-Oct-2026 results, filed
// after market hours at 19:27 IST). Writes data/raw/NTPCGREEN/research/updates/Q2FY27.json, read by public/update.html.
// New estimates/target/scenarios come from data/models/NTPCGREEN.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js NTPCGREEN && node tools/authoring/NTPCGREEN.update-Q2FY27.js && node src/model.js NTPCGREEN
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NTPCGREEN', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NTPCGREEN.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`NTPCGREEN model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 2-Nov-2026). NGEL holds no results call of its own; the parent NTPC's Q2FY27 call
// (31-Oct-2026) covered the renewables build-out. No pre-results consensus poll was found.
const SRC = {
  bse: { t: 'NGEL, Key performance highlights for the quarter and six months ended 30-Sep-2026, filed with BSE/NSE 30-Oct-2026 19:27 IST', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=158a839b-88bc-434d-b04d-9a4c8d7c3cb5.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; operating profit = EBITDA before other income)', url: 'https://www.screener.in/company/NTPCGREEN/consolidated/' },
  mercom: { t: 'Mercom India, "NTPC Green Energy\'s Q2 revenue up 53% amid renewable capacity expansion", 2-Nov-2026 (capacity, generation, CUF from the highlights)', url: 'https://mercomindia.com/ntpc-green-energys-q2-revenue-up-53-amid-renewable-capacity-expansion' },
  im: { t: 'Indian Masterminds, NTPC Green Q2FY27 results, 31-Oct-2026 (portfolio, ₹2,500 cr NCDs)', url: 'https://indianmasterminds.com/news/ntpc-green-energy-q2-fy27-results-net-profit-revenue-renewable-portfolio-246998/' },
  call: { t: 'NTPC Ltd Q2FY27 earnings call, 31-Oct-2026, as summarised by Sovrenn (1-Nov-2026)', url: 'https://www.sovrenn.com/knowledge/ntpc-q2-fy27-concall-8-gw-annual-capacity-addition-target-outlook' },
  nomura: { t: 'Business Today, 21-Oct-2026: Nomura initiates on NTPC Green at Neutral, target ₹100 (story 562669)' },
};

// Q2FY27 actual vs our implied estimate. GAM's Q2 path from the initiation (assumptions _why notes): revenue = Q1FY27
// ₹1,107 cr × FY26's Q2/Q1 seasonality (612/680 = 0.90; the initiation said Q2-Q3 run at 88-96% of Q1 and back-ended
// additions add little before H2); EBITDA margin 87.5% (FY27E); other income, finance cost and depreciation = the rest
// of FY27E after Q1, spread evenly over Q2-Q4 ((170−44)/3, (1,550−322)/3, (1,551−343)/3); tax 22%; minorities ~nil.
const est = { rev: 1107 * 612 / 680 };
est.ebitda = est.rev * 0.875; est.oi = (170 - 44) / 3; est.int = (1550 - 322) / 3; est.dep = (1551 - 343) / 3;
est.pbt = est.ebitda + est.oi - est.int - est.dep; est.pat = est.pbt * 0.78; est.eps = est.pat / sh;
const act = { rev: 938, ebitda: 830, oi: 103, int: 378, dep: 390, pbt: 166, pat: 137.5 };
const q1 = { rev: 1107, ebitda: 989, oi: 44, int: 322, dep: 343, pbt: 368, pat: 304.1 };
const yo = { rev: 612, ebitda: 530, oi: 60, int: 207, dep: 261, pbt: 122, pat: 86.4 };
for (const o of [act, q1, yo]) o.eps = o.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yo.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yo.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yo), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: yo.oi, q: q1.oi, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: yo.int, q: q1.int, f: 'n0' },
    { k: 'Depreciation (₹ cr)', a: act.dep, e: est.dep, c: null, y: yo.dep, q: q1.dep, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yo.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: yo.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yo.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the path implied by the initiation: Q1FY27 revenue × FY26's Q2/Q1 seasonality (0.90), EBITDA margin 87.5%, and the rest of FY27E other income, finance cost and depreciation spread evenly over Q2-Q4; tax 22%. No consensus poll was found. Lower finance cost and depreciation than our path reflect the slower commissioning (less capital moved out of CWIP), not savings. EPS on 842.63 cr shares.`,
  src: [SRC.bse, SRC.scr, SRC.mercom],
};

const ops = {
  verticals: [['Operating capacity, group (MW; % change)', r1((11059 / 10671 - 1) * 100), r1((11059 / 7407 - 1) * 100)], ['Capacity added, group (Q2 388 MW; H1 983 MW)', null, null], ['Revenue', r1((938 / 1107 - 1) * 100), r1((938 / 612 - 1) * 100)], ['EBITDA', r1((830 / 989 - 1) * 100), r1((830 / 530 - 1) * 100)]],
  geos: [['Generation H1FY27 (10,881 MU)', null, 61.0], ['Solar generation (9,431 MU)', null, 61.3], ['Wind generation (1,450 MU)', null, 58.6]],
  kpis: [
    ['Operating capacity, group (MW)', '11,059', '10,671', 'Solar 10,156 MW, wind 903 MW (incl. JVs); 11,424 MW at 30-Oct-2026'],
    ['Capacity added in H1FY27, group (MW)', '983', '595 (Q1)', '532 MW consolidated (NTPC REL), 451 MW at Ayana (JV); we had 4,000 MW consolidated for FY27E'],
    ['Contracted and awarded (MW)', '16,627', '', 'Plus 3,231 MW pipeline: portfolio 30.9 GW; BESS 5,144 MWh'],
    ['CUF, H1FY27 (%)', '23', '', 'Solar 22% (flat YoY), wind 41% (34%); as assumed at initiation'],
    ['EBITDA margin, H1FY27 (%)', '88.9', '', 'Operating EBITDA ₹1,818 cr on revenue ₹2,045 cr (+58% YoY)'],
    ['PAT, H1FY27 (₹ cr)', '442', '', '+45% YoY; FY27E ₹673 cr leaves ₹231 cr for H2'],
    ['Funding', '₹2,500 cr', '', '10-year unsecured NCDs at 7.27% (private placement)'],
  ],
  src: [SRC.bse, SRC.mercom, SRC.im],
};

const quotes = [
  ['NTPC management (parent), Q2FY27 call', 'Estimation of close to 8 GW at the end of October; delay is due to transmission issues.', 'call'],
  ['NTPC management (parent), Q2FY27 call', 'The delays are primarily attributed to transmission connectivity issues rather than execution failures.', 'call'],
  ['NTPC management (parent), Q2FY27 call', 'Transmission constraints/connectivity issues for NGL will be surmounted by mid-July next year.', 'call'],
  ['NTPC management (parent), Q2FY27 call', 'TGNA revenue covers operational expenses and interest, only depreciation (book cost) is not covered.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OA = { addMw: [4000, 5000, 5500], capex: [25000, 30000, 32000], oi: [170, 215, 250] };
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n2' },
  ],
  drivers: [
    ['Consolidated MW added', OA.addMw, A.capBuild.addMw],
    ['Capex (₹ cr)', OA.capex, A.capex],
    ['Other income (₹ cr)', OA.oi, A.otherIncome],
  ],
};

const sotp = V.blend.methods.find(m => m.key === 'sotp'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const ebP = V.sotp.parts[0], ndP = V.sotp.parts[1];
const up = Math.round(V.upside), px = M.price.last;
const out = {
  symbol: 'NTPCGREEN', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: px, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Transmission, not execution, slows the build: FY27 additions cut by a quarter; BUY retained on a lower ₹' + n0(V.tp),
  verdict: `A revenue miss (₹938 cr, −6% vs our path) on slow commissioning; PAT beat on other income and lower interest. We cut FY27E consolidated additions to 3.0 GW (from 4.0 GW), revenue 3-6% over FY27-29E and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${px.toFixed(2)} the stock offers ${up}% upside: BUY.`,
  takeaways: [
    `Revenue ₹938 cr (+53% YoY, −15% QoQ on monsoon seasonality) was 6% below our ₹${n0(est.rev)} cr path; EBITDA ₹830 cr (margin 88.5%, +100 bp vs our 87.5%). Group capacity reached 11,059 MW (+49% YoY), but only 388 MW was added in the quarter and 983 MW in H1 (532 MW consolidated).`,
    `PAT ₹${act.pat} cr (+59% YoY) against our ₹${n0(est.pat)} cr: other income of ₹103 cr (₹44 cr in Q1; not split in the highlights) and lower finance cost and depreciation (less capacity capitalised) carried it. Quality of the beat is low.`,
    'NTPC (31-Oct call) put FY27 on-ground capacity at ~6.35 GW against the ~8 GW plan, blaming transmission connectivity, to be resolved by mid-July 2027. Our initiation already sat below guidance (group ~5.2 GW); we now model ~4.2 GW for the group (3.0 GW consolidated).',
    `What changed: FY27E revenue −${Math.abs(r1((F.sales[0] / old.sales[0] - 1) * 100))}%, FY28E −${Math.abs(r1((F.sales[1] / old.sales[1] - 1) * 100))}% (FY28E PAT −${Math.abs(Math.round((F.pat[1] / old.pat[1] - 1) * 100))}%: interest on capex already spent arrives before the revenue); the 24x Sep-28E EV/EBITDA is unchanged. The stock fell ~11% from our 30-Sep initiation (₹93.37), so upside widens despite the lower target.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the risk we flagged at initiation: the constraint on NTPC Green is grid connectivity and PPAs, not projects. 16.6 GW is contracted or awarded and ~13.5 GW was under construction at June, but H1 added under 1 GW for the group. The CUF (23%) and the margin (H1 88.9%) are as we modelled, so the plants that run, run well: this is a timing problem, and timing is what the market is pricing.',
    'Estimates: FY27E consolidated additions 3.0 GW (was 4.0 GW), still back-ended (a quarter of a year on average), FY28E 5.5 GW (was 5.0 GW; part of the slip moves across once transmission clears mid-2027), FY29E unchanged at 5.5 GW. Yield and tariff are unchanged. FY27E EBITDA margin rises to 88% (H1 88.9%) and other income to ₹230 cr (H1 ₹147 cr); FY27E capex falls to ₹22,500 cr. FY27E PAT is roughly unchanged; FY28-29E PAT falls more than revenue because the interest on the capex already spent arrives before the revenue.',
    'Group capacity on our numbers reaches ~27 GW by FY29E vs the 60 GW-by-FY32 target. The MoU-style announcements (pipeline 3.2 GW, BESS 5.1 GWh) add little until connectivity is in hand; we would raise numbers only on evidence of commissioning in H2.',
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ebP.mult}x Sep-28E operating EBITDA ₹${n0(ebP.metric)} cr, less net debt at Sep-27E ₹${n0(-ndP.value)} cr and minorities`, Math.round(sotp.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.wacc)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (24x Sep-28E EV/EBITDA, from NGEL's own forward multiple since 2025 adjusted for the Power sector's de-rating): the quarter changes the timing of capacity, not what a commissioned MW is worth. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${up}% above the 2-Nov-2026 close of ₹${px.toFixed(2)} (₹82.44 on 30-Oct, the results day). The DCF stays far below the price (the build-out absorbs all cash for a decade at an 8.5% WACC); the market and our target pay for growth that is visible only in capacity, so the bear case matters. Pre-results, Nomura initiated at Neutral with a ₹100 target (21-Oct-2026).`,
    scen: [['Bear', SC.bear.tp, '17.5x: additions stall at ~3 GW a year, curtailment persists, tariffs slip to ₹2.5/kWh'], ['Base', V.tp, '24x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '25.5x: transmission clears, ~6.5 GW a year consolidated, curtailment fades']],
  },
  risks: [
    'Transmission connectivity slips beyond mid-2027 (management\'s date), pushing more capacity out of FY28E.',
    'Unsigned PPAs/PSAs and Khavda curtailment (TGNA income covers costs and interest but not depreciation).',
    'Funding: borrowings rise faster than EBITDA while capacity waits in CWIP; interest capitalisation falls as CWIP converts.',
    'De-rating: the stock\'s forward EV/EBITDA has fallen every quarter since listing (18.2x since Jun-2026 vs our 24x).',
    'Tariff pressure on new solar bids (₹2.5-2.7/kWh) and module/BESS cost swings.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 30-Oct-2026 results and key performance highlights, results-day news (31-Oct to 2-Nov), NTPC\'s 31-Oct-2026 call, and the 2-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`NTPCGREEN Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} PAT ${Math.round(est.pat)} vs act ${act.rev} / ${act.pat}`);

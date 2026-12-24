// Amara Raja Energy & Mobility (ARE&M) Q2FY27 results update, dated 3-Nov-2026: the trading day after the 2-Nov-2026
// results (board meeting, announced after market hours on Monday 2-Nov). Writes data/raw/ARE&M/research/updates/Q2FY27.json,
// read by public/update.html (?s=ARE%26M). New estimates, target and scenarios come from data/models/ARE&M.json; old
// estimates are the initiation's (history.json). Standalone basis (the lead-acid business), as at initiation; ARACT and the
// other subsidiaries are valued separately in the sum of the parts.
// Usage: node src/model.js "ARE&M" && node "tools/authoring/ARE&M.update-Q2FY27.js" && node src/model.js "ARE&M"
const fs = require('fs');
const path = require('path');
const SYM = 'ARE&M';
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-03';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => Math.round((a / b - 1) * 100);
// 3-Nov-2026 close (NSE bhavcopy, ClsPric). The engine's series for this date is Screener's weekly point (30-Oct, Rs686.85).
const PRICE = 696.6, upside = (V.tp / PRICE - 1) * 100;

// Sources (all public by 3-Nov-2026).
const SRC = {
  ppt: { t: 'Amara Raja Energy & Mobility Q2/H1-FY27 earnings presentation, filed with NSE/BSE 2-Nov-2026 (consolidated quarterly P&L, standalone highlights, segment and geography split)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=9728b2c9-756b-4228-8683-d6bf052fcd66.pdf' },
  call: { t: 'Amara Raja Energy & Mobility Q2FY27 earnings call, 3-Nov-2026, 16:00 IST (hosted by Avendus; transcript filed with the exchanges later)', url: 'https://amararajaeandm.com/pdf/credit-ratings/Reg30EarningscalltranscriptQ2FY27.pdf' },
  acp: { t: 'Autocar Professional, "Amara Raja Q2 net profit declines 45 percent to Rs 152 crore", 2-Nov-2026 (standalone revenue and PAT; ARACT capex approval)', url: 'https://www.autocarpro.in/news/amara-raja-q2-net-profit-declines-45-percent-to-rs-152-crore-135655' },
  ians: { t: 'IANS, Mumbai, 2-Nov-2026 (via NewKerala, 3-Nov-2026 00:36 IST): results after market hours, interim dividend Rs4.30', url: 'https://www.newkerala.com/news/a/amara-raja-q2-profit-drops-45-pc-declares-873.htm' },
  scr: { t: 'Screener.in quarterly results, standalone (EBITDA = operating profit; other income includes exceptional items)', url: 'https://www.screener.in/company/ARE&M/' },
  nse: { t: 'NSE equity bhavcopy, 2-Nov and 3-Nov-2026 (closing prices)', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261103_F_0000.csv.zip' },
};

// GAM's Q2 estimate = the path implied by the initiation (30-Sep-2026): FY27E revenue Rs15,526 cr less Q1FY27 actual Rs4,041 cr
// leaves Rs11,485 cr for Q2-Q4, +12.6% on the Q2-Q4FY26 base (Rs10,199 cr), applied evenly to Q2FY26 (Rs3,388 cr). EBITDA margin =
// the Q2-Q4 remainder (FY27E Rs1,677 cr less Q1 Rs407 cr = 11.1%). Other income, finance cost and depreciation = FY27E less Q1,
// spread evenly; tax 25.5%; 18.30 cr shares. Q2FY26 other income and PBT are shown before the Rs121.8 cr insurance claim
// (exceptional income that Screener adds to other income); PAT and EPS are as reported.
const I = { sales: init.estimates.sales[0], ebitda: init.estimates.ebitda[0], oi: 73, int: 51.8, dep: 568.3 };
const EXC = 121.8;
const q1 = { rev: 4041, ebitda: 407, oi: 16, int: 11, dep: 140, pbt: 272, pat: 203, eps: 11.08 };
const q2fy26 = { rev: 3388.18, ebitda: 406, oi: 146 - EXC, int: 8, dep: 138, pbt: 406 - EXC, pat: 302.4, eps: 16.52 };
const act = { rev: 3843.25, ebitda: 386.3, oi: 18, int: 13, dep: 140, pbt: 251.3, pat: 188.3, eps: 10.29 };
const g3 = (I.sales - q1.rev) / (3388.18 + 3351 + 3460);
const est = { rev: 3388.18 * g3, mg: (I.ebitda - q1.ebitda) / (I.sales - q1.rev) };
est.ebitda = est.rev * est.mg; est.oi = (I.oi - q1.oi) / 3; est.int = (I.int - q1.int) / 3; est.dep = (I.dep - q1.dep) / 3;
est.pbt = est.ebitda + est.oi - est.int - est.dep; est.pat = est.pbt * (1 - 0.255); est.eps = est.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: q2fy26.int, q: q1.int, f: 'n0' },
    { k: 'Depreciation (₹ cr)', a: act.dep, e: est.dep, c: null, y: q2fy26.dep, q: q1.dep, f: 'n0' },
    { k: 'PBT before exceptional items (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, reported (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, reported (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Standalone (the lead-acid business). GAM est. = the path implied by the initiation: Q2-Q4 revenue +${r1((g3 - 1) * 100)}% YoY (FY27E less Q1 actual), EBITDA margin ${r1(est.mg * 100)}%, FY27E other income, finance cost and depreciation less Q1, spread evenly, tax 25.5%. Q2FY26 PAT and EPS include ₹121.8 cr of insurance income (pre-tax, exceptional); before it, Q2FY26 PAT was ~₹211 cr and Q2FY27 PAT fell ~11% YoY. No pre-results consensus was found (marked n/a). Consolidated: revenue ₹4,109 cr (+18.5%), EBITDA ₹362 cr (8.8%), PAT ₹152 cr (−45%); the gap to standalone is mostly ARACT's development and start-up costs.`,
  src: [SRC.ppt, SRC.scr, SRC.acp, SRC.ians],
};

// Business lines and markets: management (3-Nov-2026 call) and the presentation (consolidated segment and geography split).
const ops = {
  verticalsHead: 'Business lines (Q2FY27, volume growth unless stated)', geosHead: 'Revenue by segment and market (consolidated)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['OEM 4W volume', null, 17], ['OEM 2W volume ("30%+")', null, 30], ['Domestic aftermarket 4W and 2W volume', null, 6], ['Home energy: tubular and home UPS ("50%+")', null, 50], ['Telecom lead-acid volume (one-off spike)', null, 30], ['UPS volume', null, 8], ['Lithium-ion telecom packs', null, 15], ['Export volume (Middle East)', null, -20]],
  geos: [['Lead-acid business revenue', r1((38763 / 40052 - 1) * 100), r1((38763 / 32970 - 1) * 100)], ['New Energy (other business) revenue', r1((2325 / 2093 - 1) * 100), r1((2325 / 1700 - 1) * 100)], ['Domestic revenue', r1((37049 / 39001 - 1) * 100), r1((37049 / 29751 - 1) * 100)], ['Export revenue', r1((4038 / 3144 - 1) * 100), r1((4038 / 4919 - 1) * 100)], ['Standalone revenue', r1((act.rev / q1.rev - 1) * 100), r1((act.rev / q2fy26.rev - 1) * 100)], ['H1FY27 standalone revenue', null, r1(((q1.rev + act.rev) / (3350 + 3388.18) - 1) * 100)]],
  kpis: [
    ['Standalone EBITDA margin (%)', '10.1', '10.1', 'Q2FY26 12.0%; ~1 pp of strategic spending (Amaron Assist, Factory of the Future, debottlenecking)'],
    ['Consolidated EBITDA margin (%)', '8.8', '9.6', '1.3 pp below standalone: New Energy product development, Giga-1 and BESS fixed costs'],
    ['Price increases', '~2% in Q2', '~3% in Q1', 'Cumulative ~5% in H1FY27; a Q3 increase depends on acid, poly and competition'],
    ['Trading share of lead-acid revenue (%)', '~10', '', 'Moderated as the own tubular plant supplies home energy'],
    ['4W aftermarket share (%)', '~35', '', 'Held; 2W aftermarket share gained (management)'],
    ['Invested in ARACT (₹ cr, cumulative)', '2,100', '1,900 (Aug-26)', 'Board approved ₹2,320 cr: 5 GWh LFP prismatic cells, packs 4 to 9 GWh, within 30 months'],
    ['FY27 capex guidance (₹ cr)', '~2,200', '800 spent in H1', 'New Energy ~₹1,600 cr (₹500 cr in H1)'],
    ['BESS line (5 GWh)', 'Trials in Dec-26', '', 'Commercial from Jan-Feb 2027; 50-60% used in FY28, full in FY29; 6-7% operating margin'],
    ['Interim dividend (₹/share)', '4.30', '', 'Record date 6-Nov-2026'],
  ],
  src: [SRC.call, SRC.ppt, SRC.ians],
};

const quotes = [
  ['Swajitha Rapeti, Head of Corporate Finance', 'Higher expenses on these strategic initiatives during the quarter led to margin moderation of around 1%.', 'call'],
  ['Swajitha Rapeti, Head of Corporate Finance', 'To absorb these costs, we again took a price increase of around 2% during Q2 FY27, which should help offset a portion of these cost pressures.', 'call'],
  ['Y. Delli Babu, CFO', 'A 20% de-growth on international business which is a very good margin business for me, is really hurting the overall bottom line.', 'call'],
  ['Y. Delli Babu, CFO', 'Aftermarket we have been passing it on at least with a lag of 2 months to 3 months\' time frame.', 'call'],
  ['Y. Delli Babu, CFO', 'So put all things together there is no reason for us to believe that we will not be growing anything less than 10% in the medium term.', 'call'],
  ['Swajitha Rapeti, Head of Corporate Finance', 'There will be some margin accretion, but it will not be 1%. It could be definitely lesser than that.', 'call'],
  ['Y. Delli Babu, CFO', 'We may be able to use the entire 5 GWh capacity fully by FY29. In FY28, maybe it could be, 50% to 60% of that capacity.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build.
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
    ['Standalone revenue growth (%)', [14.59, 9.24, 9.05], A.segments[0].growth],
    ['Automotive growth (%)', [18, 10.5, 10], A.build.growth.automotive],
    ['Industrial growth (%)', [3, 4, 5], A.build.growth.industrial],
    ['EBITDA margin (%)', [10.8, 11.6, 12.0], A.segments[0].marginPct],
    ['Finance cost (₹ cr)', [51.8, 47, 29], F.interest.map(r1)],
    ['ARACT infusion (₹ cr)', [1000, 0, 0], A.build.aract.infusion],
  ],
};

const sotp = V.blend.methods.find(m => m.key === 'sotp'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const P = A.valuation.parts;
const sep = a => (a[1] + a[2]) / 2, epsSep = sep(F.eps), epsSepOld = sep(old.eps);
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const ch = i => pct(ne[i], oe[i]);
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-02', price: PRICE, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Volumes on track, margin stuck at 10% as costs outrun price increases; EPS cut ~10%, target ₹${n0(V.tp)}, BUY retained`,
  verdict: `Revenue in line, margin 100 bp below our path: standalone PAT ₹${n0(act.pat)} cr was ${Math.abs(pct(act.pat, est.pat))}% below our estimate. We cut FY27-29E EPS by ${Math.abs(ch(0))}% / ${Math.abs(ch(1))}% / ${Math.abs(ch(2))}% and the target by ${Math.abs(pct(V.tp, prev.tp))}% to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${r1(PRICE)} the upside is ${r1(upside)}%: BUY retained.`,
  takeaways: [
    `Standalone revenue ₹${n0(act.rev)} cr (+13.4% YoY, ${r1((act.rev / est.rev - 1) * 100)}% above our path): OEM volumes 4W ~+17% and 2W 30%+, home energy 50%+, a one-off 30%+ jump in telecom lead-acid; domestic aftermarket only ~+6% and exports −20% YoY (Middle East, freight). H1 standalone revenue +17.0%.`,
    `EBITDA ₹${n0(act.ebitda)} cr (−4.9% YoY), margin 10.1%, flat QoQ and 100 bp below our 11.1% path: acid (sulphur), poly and alloy costs kept rising after the June and August price increases, ~1 pp of strategic spending and weak (high-margin) exports. PAT ₹${n0(act.pat)} cr, −38% YoY as reported and about 11% lower before Q2FY26's insurance income.`,
    'New Energy: revenue +37% YoY to ₹232 cr; ₹2,100 cr now invested in ARACT; the board approved ₹2,320 cr for a 5 GWh LFP cell plant and packs from 4 to 9 GWh (30 months); BESS trial runs in December. Consolidated PAT ₹152 cr (−45%), EBITDA margin 8.8%.',
    `What changed: the margin recovery we expected in H2FY27 is pushed out. FY27E EBITDA margin 10.3% (was 10.8%), FY28-29E 11.1% / 11.6% (was 11.6% / 12.0%), and more parent cash goes to ARACT. EPS −${Math.abs(ch(0))}% / −${Math.abs(ch(1))}% / −${Math.abs(ch(2))}%; ARACT's higher book offsets part of it, so the target falls only ${Math.abs(pct(V.tp, prev.tp))}%.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was strong volumes and a margin that climbs back from 10% as price increases catch up with costs, with ARACT worth roughly its book. Q2 confirms the volumes (revenue in line, OEM and home energy strong, market share held) but not the margin: 10.1% for a second quarter despite ~5% of cumulative price increases, because acid, poly and alloy costs kept rising and B2B prices lag. Management now frames the upside as conditional ("at least" 1.5-2% more if costs ease and exports return), with no date.',
    `Estimates: H1FY27 standalone revenue is ₹7,884 cr (+17.0%); we assume +11% in H2 (post-GST OEM base, exports recovering from a low Q2, telecom spike not repeated), so FY27E revenue grows +${r1(A.segments[0].growth[0])}% (was +14.6%); FY28-29E line growth is unchanged (~9%). Margin: H2FY27 10.6% (the Q2 price increase for a full quarter, possibly another in Q3), FY28E 11.1%, FY29E 11.6%. We do not credit the move of Amaron Assist into a new subsidiary: its cost leaves the standalone P&L but stays in the group. Higher FY27 capex (₹550 cr, was ₹400 cr) and a larger ARACT infusion (₹1,300 cr, was ₹1,000 cr) raise parent borrowing and finance cost (FY28E ₹${n0(F.interest[1])} cr, was ₹47 cr).`,
    'ARACT: the approved ₹2,320 cr programme answers the question the initiation left open (further cell capacity was not approved). We value it at cost for now and keep it out of the core cash path, as before; funding it from the parent would lower standalone EPS by roughly what it adds to ARACT\'s book. We raise ARACT\'s FY27E loss to ₹130 cr (was ₹80 cr) on the Q2 consolidated gap; FY28-30E are unchanged, as BESS (50-60% utilisation in FY28 at a 6-7% margin) offsets cell development and the 2 GWh line start-up.',
  ],
  valuation: {
    rows: [
      ['Lead-acid core (SOTP)', `14x Sep-28E standalone EPS ₹${r1(epsSep)} (bull 15x, bear 11.5x)`, Math.round(P[0].adj.base / sh)],
      ['ARACT lithium-ion (SOTP)', 'Book at Sep-27E less PV of losses to breakeven', Math.round(P[1].adj.base / sh)],
      ['Other subsidiaries (SOTP)', 'Book value (ARCSPL recycling, ARPSL, ARBME)', Math.round(P[2].adj.base / sh)],
      ['Sum of the parts (primary)', 'Per share, rounded to ₹10', Math.round(sotp.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E standalone EPS`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%; subsidiaries at cost`, Math.round(dcf.value)],
    ],
    text: `We keep the method (sum of the parts) and every multiple: the 14x core P/E was derived at initiation from Amara Raja's own core forward P/E (median 15.2x since Apr-2021, net of the subsidiaries) times the auto-component de-rating, and one quarter's results do not change that evidence. Sep-28E standalone EPS falls to ₹${r1(epsSep)} (was ₹${r1(epsSepOld)}); ARACT's value rises to ₹${n0(P[1].adj.base)} cr (was ₹2,096 cr) with the larger FY27 infusion. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(upside)}% above the 3-Nov-2026 close of ₹${r1(PRICE)}: BUY on the house rule (≥ +15%). The stock rose 3.1% to ₹708.4 on 2-Nov, before the results came out after the close, and fell 1.7% on 3-Nov.`,
    scen: [['Bear', SC.bear.tp, '11.5x core P/E, growth −3 pts, margin −1 pp (~10.6% by FY29E); ARACT at 0.5x book, losses beyond FY30E'], ['Base', V.tp, '14x Sep-28E core EPS + ARACT at book less PV of losses + other subsidiaries at book'], ['Bull', SC.bull.tp, '15x core P/E, growth +2 pts, margin +0.6 pp (~12.2% by FY29E); BESS fills fast, ARACT losses smaller']],
  },
  risks: [
    'Input costs: acid (sulphur), poly, alloys and domestic lead keep rising faster than prices; B2B contracts and the 2-3 month aftermarket lag delay pass-through.',
    'Exports (a high-margin line, −20% YoY) stay weak while Middle East demand and freight costs (7-8x) do not normalise.',
    'ARACT: the ₹2,320 cr programme needs more parent capital; NMC B-samples are only now going to OEMs; imported BESS cells leave a 10-15% cost gap to Chinese containers.',
    'Lithium substitution: telecom is "almost complete"; data-centre UPS and, over time, home energy follow.',
    'New businesses: Amaron Assist (cash burn in a new subsidiary) and the recycling plant (scrap costs) can absorb more capital than we model.',
  ],
  estimates,
  keyFinNote: 'Standalone (lead-acid) basis; ARACT and the other subsidiaries are valued separately. FY26 reported EPS includes ₹259 cr of net exceptional income (₹42.4 before it), so FY27E EPS growth is negative on the reported base.',
  asOfNote: 'Written with information public by 3-Nov-2026: the 2-Nov-2026 results and earnings presentation, the 3-Nov-2026 earnings call (16:00 IST), results-day news, and the 3-Nov closing price (NSE bhavcopy). Standalone basis.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} (${r1(est.mg * 100)}%) PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS ${oe.map(r1)} -> ${ne.map(r1)}`);

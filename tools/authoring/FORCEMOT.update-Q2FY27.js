// Force Motors Q2FY27 results update (dated 29-Oct-2026, the trading day after the results, which were released after
// market close on Wednesday 28-Oct-2026). Writes data/raw/FORCEMOT/research/updates/Q2FY27.json, read by
// public/update.html. New estimates, target and scenarios come from data/models/FORCEMOT.json; old estimates are the
// initiation's, from history.json. Usage: node src/model.js FORCEMOT && node tools/authoring/FORCEMOT.update-Q2FY27.js
//   && node src/model.js FORCEMOT
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'FORCEMOT', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'FORCEMOT.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`FORCEMOT model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
// The engine's price series is weekly (last point 23-Oct-2026); the 29-Oct-2026 close is Screener's daily series.
const PRICE = 16856, PRICE_DATE = DATE;
const upside = (V.tp / PRICE - 1) * 100;

// Sources (all public by the 29-Oct-2026 close). Force Motors holds no earnings call; management's comments are the MD's
// statement in the results press release. Force's investor presentation for the quarter was filed weeks later: not used.
const SRC = {
  pr: { t: 'Force Motors Q2FY27 results press release, Pune, 28-Oct-2026 (MD\'s statement; standalone figures, EBITDA incl. other income), as carried by TractorJunction (28-Oct-2026)', url: 'https://trucks.tractorjunction.com/en/news/force-motors-q2-results-fy2027-revenue-up-41-percent' },
  acp: { t: 'Autocar Professional, 28-Oct-2026: Q2FY27 standalone and consolidated results from the exchange filing (Rs85.46 cr prior-year tax credit)', url: 'https://www.autocarpro.in/news/force-motors-q2-net-profit-drops-166-percent-to-rs-291-crore-on-normalised-tax-expenses-135535' },
  vent: { t: 'Ventura Securities, 29-Oct-2026: consolidated results and EBITDA; results released after market close on 28-Oct', url: 'https://www.venturasecurities.com/news/stocks/force-motors-q2-profit-down-16-on-41-revenue-growth/' },
  scr: { t: 'Screener.in consolidated quarterly results, cost split and daily closes (EBITDA = operating profit, before other income)', url: 'https://www.screener.in/company/FORCEMOT/consolidated/' },
  vol: { t: 'Force Motors monthly sales updates (Regulation 30) for July, August and September 2026 (September filed with NSE on 30-Sep-2026, 22:23 IST)', url: 'https://nsearchives.nseindia.com/corporate/FORCEMOTORS_30092026222345_intisalesdataseptember2026fml.pdf' },
  crisil: { t: 'Crisil Ratings, Force Motors rating rationale, 19-Oct-2026 (AA+/Stable reaffirmed; capex Rs600-700 cr a year; margin 15-16%)', url: 'https://www.crisil.com/mnt/winshare/Ratings/RatingList/RatingDocs/ForceMotorsLimited_October%2019_%202026_RR_405776.html' },
};

// GAM's implied Q2 estimate = the initiation path (assumptions as of 30-Sep-2026): volumes = July 3,770 + August 3,802
// (released) + September at the Sep-Mar growth the initiation needed (+12.0%: 26,019 on a 23,229 base) on Sep-2025's
// 2,610; revenue from the initiation's three-line build: vehicles x FY26 realisation (Rs15.32 lakh) +3%, plus a quarter
// of FY27E engines (Rs2,248 cr, flat) and parts and other (Rs1,046 cr +6%); EBITDA margin 16.5% (the Q2-Q4 level the
// FY27E 15.8% needed after Q1's 13.4%); other income and depreciation at Q1's run-rate (Rs42.9 cr, Rs77 cr), a quarter
// of FY27E interest (Rs1 cr), tax 25.8%.
const IA = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8')).assumptions;
const BL = IA.build.base;
const est = { vol: 3770 + 3802 + 2610 * 26019 / 23229 };
est.real = BL.vehicleRev * 1e7 / BL.units * 1.03 / 1e5;
est.rev = est.vol * est.real / 100 + BL.engineRev / 4 + BL.otherRev * 1.06 / 4;
est.ebitda = est.rev * 0.165; est.oi = 42.9; est.dep = 77;
est.pbt = est.ebitda + est.oi - est.dep - 1; est.pat = est.pbt * (1 - 0.258); est.eps = est.pat / sh;
// Actuals: consolidated (Screener; filing figures as reported by Autocar Professional and Ventura).
const act = { vol: 11673, dom: 11486, exp: 187, rev: 2924.66, ebitda: 434, oi: 45.8, dep: 82, pbt: 395.54, pat: 293.91, eps: 223.04 };
const q1 = { vol: 9295, dom: 9160, exp: 135, rev: 2440.01, ebitda: 328, oi: 42.9, dep: 77, pbt: 293, pat: 216.56, eps: 164.36 };
const ly = { vol: 7768, dom: 7481, exp: 287, rev: 2081.40, ebitda: 363, oi: 25.6, dep: 71, pbt: 317.18, pat: 350.70, eps: 266.14 };
const CREDIT = 85.46; // one-off tax credit in Q2FY26 (move to the new tax regime)
for (const o of [est, act, q1, ly]) o.rpv = o.rev / o.vol * 100;
const mg = o => o.ebitda / o.rev * 100;
const yoy = (a, b) => (a / b - 1) * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Vehicles sold (units)', a: act.vol, e: est.vol, c: null, y: ly.vol, q: q1.vol, f: 'n0' },
    { k: 'Revenue per vehicle (₹ lakh)', a: act.rpv, e: est.rpv, c: null, y: ly.rpv, q: q1.rpv, f: 'n2' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated; EBITDA before other income (the press release's standalone EBITDA of ₹476 cr includes it). GAM est. = the quarterly path implied by the initiation: July and August volumes as released plus September at the +12% Sep-Mar growth we assumed (${n0(est.vol)} units); revenue from our three-line build (vehicle realisation FY26 +3%, a quarter of FY27E engine and parts revenue); EBITDA margin 16.5%; Q1 run-rate other income and depreciation; tax 25.8%. No pre-results consensus or broker preview was found. Q2FY26 PAT included a ₹${CREDIT} cr one-off tax credit: before it PAT was ₹${n0(ly.pat - CREDIT)} cr and YoY growth ${r1(yoy(act.pat, ly.pat - CREDIT))}%.`,
  src: [SRC.acp, SRC.vent, SRC.scr, SRC.vol],
};

const ops = {
  // Page gap: the two tables are headed "Industry vertical" / "Geography" with "QoQ CC" / "YoY CC" columns (TCS pilot).
  // Here they carry volume growth by market (left) and P&L growth by line (right), in % QoQ and % YoY.
  verticals: [
    [`Volumes: domestic (${n0(act.dom)} units)`, r1(yoy(act.dom, q1.dom)), r1(yoy(act.dom, ly.dom))],
    [`Volumes: exports (${n0(act.exp)} units)`, r1(yoy(act.exp, q1.exp)), r1(yoy(act.exp, ly.exp))],
    [`Volumes: total (${n0(act.vol)} units)`, r1(yoy(act.vol, q1.vol)), r1(yoy(act.vol, ly.vol))],
    ['  of which September (4,101 units)', null, r1(yoy(4101, 2610))],
    ['Revenue per vehicle', r1(yoy(act.rpv, q1.rpv)), r1(yoy(act.rpv, ly.rpv))],
  ],
  geos: [
    ['Revenue', r1(yoy(act.rev, q1.rev)), r1(yoy(act.rev, ly.rev))],
    ['EBITDA', r1(yoy(act.ebitda, q1.ebitda)), r1(yoy(act.ebitda, ly.ebitda))],
    ['PBT', r1(yoy(act.pbt, q1.pbt)), r1(yoy(act.pbt, ly.pbt))],
    ['PAT (reported)', r1(yoy(act.pat, q1.pat)), r1(yoy(act.pat, ly.pat))],
    ['PAT before the Q2FY26 tax credit', null, r1(yoy(act.pat, ly.pat - CREDIT))],
    ['H1 revenue (₹5,365 cr)', null, r1(yoy(act.rev + q1.rev, ly.rev + 2297))],
  ],
  kpis: [
    ['Vehicles sold (units)', n0(act.vol), n0(q1.vol), `+${Math.round(yoy(act.vol, ly.vol))}% YoY; July 3,770, August 3,802, September 4,101; H1 20,968 (+23%)`],
    ['Exports (% of units)', r1(act.exp / act.vol * 100).toFixed(1), r1(q1.exp / q1.vol * 100).toFixed(1), '187 units (Q2FY26: 287); the 20-30% export ambition is not in our numbers'],
    ['Revenue per vehicle (₹ lakh)', act.rpv.toFixed(2), q1.rpv.toFixed(2), `Q2FY26 ₹${ly.rpv.toFixed(2)} lakh; more vehicles against an engine business we hold flat`],
    ['Material cost (% of revenue)', '73', '72', 'Q2FY26: 69% (Screener cost split); the main reason for the margin miss'],
    ['Employee / other expenses (% of revenue)', '7 / 6', '8 / 6', 'Q2FY26: 8% / 5%'],
    ['EBITDA per vehicle (₹ lakh)', (act.ebitda / act.vol * 100).toFixed(2), (q1.ebitda / q1.vol * 100).toFixed(2), `Q2FY26 ₹${(ly.ebitda / ly.vol * 100).toFixed(2)} lakh`],
    ['Effective tax rate (%)', r1((act.pbt - act.pat) / act.pbt * 100).toFixed(1), '26', 'New regime; Q2FY26 carried the ₹85.46 cr one-off credit'],
    ['Debt', 'Nil', 'Nil', 'Crisil (19-Oct-2026): cash ₹1,805 cr at Mar-26, AA+/Stable reaffirmed'],
    ['Investment plan (₹ cr)', '~3,000', '', 'Was ~₹2,000 cr over three years (MD, Nov-2025); now capacity toward ~80,000 vehicles a year and a Traveller EV range; no timetable'],
  ],
  src: [SRC.pr, SRC.scr, SRC.vol, SRC.crisil],
};

const quotes = [
  ['Prasan Firodia, Managing Director', 'The first half of FY2026–27 has been a period of transition and renewed momentum for Force Motors.', 'pr'],
  ['Prasan Firodia, Managing Director', 'While this involved a period of operational adjustment, our strong manufacturing capabilities and the efforts of our teams helped us regain momentum, with volumes picking up significantly over the last two months.', 'pr'],
  ['Prasan Firodia, Managing Director', 'The response to both new products has been encouraging, and with a healthy order pipeline as we approach the festive season, we are optimistic about the months ahead.', 'pr'],
  ['Prasan Firodia, Managing Director', 'Our planned investment of approximately ₹3,000 crore will help strengthen our manufacturing capabilities, expand capacity and support our ambition of nearly doubling our output to around 80,000 vehicles.', 'pr'],
  ['Prasan Firodia, Managing Director', 'We also look forward to expanding our electric mobility offerings with the launch of the Traveller EV range.', 'pr'],
].map(([who, text]) => ({ who, text, src: 'Force Motors Q2FY27 results press release, Pune, 28-Oct-2026' }));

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
    ['Volume growth (%)', IA.volume.growth, M.forecast.assumptions.volume.growth],
    ['Revenue per vehicle growth (%)', IA.revPerUnitGrowth.map(r1), M.forecast.assumptions.revPerUnitGrowth.map(r1)],
    ['EBITDA margin (%)', IA.ebitdaMargin, F.ebitda.map((e, i) => r1(e / F.sales[i] * 100))],
  ],
};
const chgE = i => ((ne[i] / oe[i] - 1) * 100).toFixed(1);
const sg = v => `${v < 0 ? '−' : '+'}${Math.abs(v).toFixed(1)}%`;

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'FORCEMOT', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price: PRICE, priceDate: PRICE_DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Vans are back in volume, the margin is not: revenue +41%, EBITDA margin 14.8%. Target ₹18,080, HOLD',
  verdict: `Revenue beat our path by ${Math.round(yoy(act.rev, est.rev))}% on volumes and realisation; the margin missed by ${Math.round((mg(est) - mg(act)) * 100)} bp, so profit was only ${Math.round(yoy(act.pat, est.pat))}% ahead. We raise FY27-29E EPS by ${chgE(0)}% / ${chgE(1)}% / ${chgE(2)}% and the target by ${r1((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(PRICE)} the stock offers ${Math.round(upside)}% upside: HOLD.`,
  takeaways: [
    `Volumes ${n0(act.vol)} (+${Math.round(yoy(act.vol, ly.vol))}% YoY; our path ~${n0(est.vol)}) after a weak April-May: the move to the new Traveller N range and the Urbania Deluxe is done and September alone was 4,101 (+57%). Revenue ₹${n0(act.rev)} cr (+${r1(yoy(act.rev, ly.rev))}% YoY, +${Math.round(yoy(act.rev, q1.rev))}% QoQ) beat our ₹${n0(est.rev)} cr by ${Math.round(yoy(act.rev, est.rev))}%: revenue per vehicle held at ₹${act.rpv.toFixed(1)} lakh where we had it falling to ₹${est.rpv.toFixed(1)} lakh.`,
    `EBITDA margin ${r1(mg(act))}% (our path 16.5%; ${r1(mg(ly))}% a year ago): material cost rose to 73% of revenue from 69%, and 50% more vehicles did not cover it. EBITDA ₹${n0(act.ebitda)} cr was ${Math.round(yoy(act.ebitda, est.ebitda))}% above our path only because revenue was so much higher. PAT ₹${n0(act.pat)} cr: −${Math.abs(Math.round(yoy(act.pat, ly.pat)))}% reported, +${Math.round(yoy(act.pat, ly.pat - CREDIT))}% before last year's ₹85 cr tax credit; ${Math.round(yoy(act.pat, est.pat))}% above our path.`,
    'Management (no call; the MD\'s statement): H1 was "a period of transition", volumes picked up "significantly over the last two months" and the order pipeline is healthy. New: a ~₹3,000 cr investment plan to nearly double output to ~80,000 vehicles, and a Traveller EV range. No timetable; Crisil (19-Oct) expects capex of ₹600-700 cr a year.',
    `What changed: more vehicles (FY27E +18%, was +14%) and higher revenue per vehicle lift FY27E revenue ${r1(yoy(F.sales[0], old.sales[0]))}%; we cut the EBITDA margin by ${Math.round((old.ebitda[0] / old.sales[0] * 100 - F.ebitda[0] / F.sales[0] * 100) * 100)} bp in FY27E and 50 bp in FY28-29E. The 18x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    `Demand is better than we assumed. We had volumes growing ~12% from September on a base the Sep-2025 GST cut had lifted; volumes grew 50% in Q2 and 57% in September, and management says the pipeline is healthy going into the festive season. We now model ${n0(F.volume[0])} vehicles in FY27E (+18%): H2 holds Q2's monthly rate of ~3,900, +13.6% on H2FY26. FY28-29E grow 10% a year (was 11% / 10%) from the higher base. Revenue per vehicle was ₹25.6 lakh in H1, flat on last year despite 23% more vehicles; Force does not split revenue by line, but with the Mercedes and BMW engine business held flat it implies vehicle realisation up ~9% on the N range and Urbania mix. FY27E revenue rises ${r1(yoy(F.sales[0], old.sales[0]))}% to ₹${n0(F.sales[0])} cr.`,
    `The margin is the weak spot, and it is the part of our initiation thesis ("yes in volumes, less in margins") that the quarter confirmed. Material cost went from 69% of revenue a year ago to 73%, and the MD speaks of "operational adjustment" during the model change. We cut FY27E EBITDA margin to ${r1(F.ebitdaMargin[0])}% (H2 ~15.4% against 16.8% in H2FY26; was 15.8%) and FY28-29E to 15.5% (was 16.0%), inside Crisil's 15-16% range but below FY26's 16.4% until costs or prices show otherwise. We also raise FY27E other income to H1's run-rate (₹89 cr in H1).`,
    `Net, EBITDA moves ${sg(yoy(F.ebitda[0], old.ebitda[0]))} / ${sg(yoy(F.ebitda[1], old.ebitda[1]))} / ${sg(yoy(F.ebitda[2], old.ebitda[2]))} and EPS +${chgE(0)}% / +${chgE(1)}% / +${chgE(2)}% for FY27-29E. The ₹3,000 cr plan is a bigger commitment than the ₹2,000 cr talked about a year ago; with no timetable we keep capex at ₹650-700 cr a year (Crisil's view) and keep the Traveller EV out of our numbers. The initiation's conclusion stands: a good business at a fair price, with the stock 1% below our 30-Sep price.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${n0(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
      ['Sensitivity: own median since 2021', `9x Sep-28E EPS (includes the loss years)`, Math.round(9 * pe.metric)],
    ],
    text: `We keep the method and the multiple: 18x Sep-28E EPS, the stock's own one-year-forward P/E median since Apr-2024 (19.0x on EPS before one-offs) times the auto-OEM peers' −6.4% move over the same window, nearest half-turn (our rule for turnarounds). A month on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(upside)}% above the 29-Oct-2026 close of ₹${n0(PRICE)}: HOLD. The results came after the close on 28-Oct (₹17,094); the stock fell 1.4% on 29-Oct.`,
    scen: [['Bear', SC.bear.tp, '10x: volumes +4% a year after FY27E, margin 13.5% (FY25 level), engines shrink'], ['Base', V.tp, `${pe.mult}x Sep-28E`], ['Bull', SC.bull.tp, '19x: volumes +14% a year, margin 16.5%, exports and engines grow']],
  },
  risks: [
    'Margin: material cost stays near 73% of revenue and price rises lag; Labour Code and model-change costs linger.',
    'Demand: from October the comparison base includes the GST-lifted months; tour, school and staff transport demand is cyclical.',
    'Engines for Mercedes-Benz and BMW (~a quarter of revenue) are not disclosed each quarter; we hold them flat in FY27E.',
    'Capital: the ₹3,000 cr plan and the EV range could absorb cash faster than we model and lower treasury income; related-party ties (governance AMBER).',
    'Upside: H2 holds September\'s ~4,100 vehicles a month and the margin returns to 16%+ (bull ₹' + n0(SC.bull.tp) + ').',
  ],
  estimates,
  keyFinNote: 'FY26 reported EPS includes ₹211 cr of exceptional items and an ₹85 cr tax credit (₹735 before them).',
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the 28-Oct-2026 results (released after market close) and press release, results-day news, the July-September monthly sales updates, Crisil\'s 19-Oct-2026 rating rationale and the 29-Oct closing price (Screener.in daily series). Force holds no earnings call. The October sales update and the investor presentation for the quarter came later and are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`FORCEMOT Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est vol ${Math.round(est.vol)} rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.vol}/${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${chgE(0)}/${chgE(1)}/${chgE(2)}%`);

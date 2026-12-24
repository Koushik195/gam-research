// Zydus Lifesciences Q2FY27 results update (dated 5-Nov-2026, the trading day after the 4-Nov-2026 results and call).
// Writes data/raw/ZYDUSLIFE/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/ZYDUSLIFE.json; old estimates are the initiation's (history.json). Usage:
// node src/model.js ZYDUSLIFE && node tools/authoring/ZYDUSLIFE.update-Q2FY27.js && node src/model.js ZYDUSLIFE
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ZYDUSLIFE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ZYDUSLIFE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`ZYDUSLIFE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios;
const SH = 99.75; // post-buyback shares (cr): the per-share basis of the initiation (engine EPS uses 100.62 cr)
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 5-Nov-2026). The call was held on 4-Nov-2026; its transcript was filed with the
// exchanges a few days later and is cited for the call's words only.
const SRC = {
  ppt: { t: 'Zydus Lifesciences, Earnings Presentation Q2 FY27, filed with BSE/NSE on 4-Nov-2026 (12:34 IST)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/bc0e18ca-1cf3-4484-a21e-b79db3dc899b.pdf' },
  call: { t: 'Zydus Lifesciences Q2FY27 post-results earnings call, 4-Nov-2026 (transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=0673a358-a878-4882-ae44-84cb3358631b.pdf' },
  news: { t: 'The Hans India / IANS, 4-Nov-2026: "Zydus Lifesciences Q2 net profit falls 26 pc to Rs 925 crore; shares fall over 4 pc"', url: 'https://www.thehansindia.com/business/zydus-lifesciences-q2-net-profit-falls-26-pc-to-rs-925-crore-shares-fall-over-4-pc-1139201' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closes (3-Nov ₹1,240.6; 4-Nov ₹1,188.1; 5-Nov ₹1,193.0)', url: 'https://www.screener.in/company/ZYDUSLIFE/consolidated/' },
};

// GAM's implied Q2 estimate = the initiation path (assumptions._revenueWhy / _marginWhy / _depWhy / _interestWhy):
// revenue = (FY27E ₹31,987 cr − Q1 ₹8,017 cr) / 3; EBITDA margin 24.0% (FY27E, flat through the year); reported D&A =
// (FY27E ₹2,374 cr incl. licence amortisation − Q1 ₹554.7 cr as filed) / 3; treasury and other income + JV share =
// (₹400 + ₹100 cr) / 4; finance cost = (₹620 − Q1 ₹156 cr) / 3; tax 25.5% of PBT ex-JV (JV ₹25 cr); minorities
// ₹110 cr / 4; EPS on 99.75 cr post-buyback shares.
const est = { rev: (31987 - 8017) / 3 };
est.ebitda = est.rev * 0.24; est.oi = 500 / 4; est.dep = (2374 - 554.7) / 3; est.int = (620 - 156) / 3;
est.pbt = est.ebitda + est.oi - est.dep - est.int; est.pat = est.pbt - 0.255 * (est.pbt - 25) - 110 / 4; est.eps = est.pat / SH;
// Actuals from the presentation (consolidated, ₹ cr; PBT before exceptional items; other income includes the JV share).
const act = { rev: 7909.6, ebitda: 1894.5, oi: 129.9 + 27.5, dep: 604.5, int: 187.0, pbt: 1260.4, pat: 925.5, eps: 9.28 };
const q1 = { rev: 8017.0, ebitda: 1929.4, oi: 106.1 + 37.8, dep: 530.0, int: 156.0, pbt: 1387.3, pat: 960.4, eps: 9.63 };
const yq = { rev: 6123.2, ebitda: 2015.8, oi: 109.0 + 5.2, dep: 300.3, int: 101.3, pbt: 1728.4, pat: 1260.9, eps: 12.53 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income incl. JV (₹ cr)', a: act.oi, e: est.oi, c: null, y: yq.oi, q: q1.oi, f: 'n0' },
    { k: 'D&A (₹ cr)', a: act.dep, e: est.dep, c: null, y: yq.dep, q: q1.dep, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: yq.int, q: q1.int, f: 'n0' },
    { k: 'PBT before exceptionals (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yq.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation (revenue (₹31,987 − 8,017 cr)/3, EBITDA margin 24.0%, reported D&A incl. the Mirabegron licence ₹606 cr, finance cost ₹155 cr, tax 25.5% ex-JV, minorities ₹27.5 cr). EBITDA on the company basis: it includes operating forex gains of ₹137 cr (Q2FY26 ₹414 cr; Q1FY27 ₹57 cr). Q1FY27 as restated in the Q2 presentation (D&A ₹530 cr vs ₹555 cr filed in August). No pre-results consensus was found in the sources we could read.',
  src: [SRC.ppt, SRC.scr],
};

const ops = {
  verticals: [
    ['North America formulations (₹3,315 cr; US$347 m)', r1((33145 / 30979 - 1) * 100), 20.8],
    ['India formulations (₹1,884 cr)', r1((18844 / 18158 - 1) * 100), 18.3],
    ['International markets (₹1,001 cr)', 2.8, 33.2],
    ['Consumer Wellness (₹1,122 cr)', -21.5, 76.1],
    ['MedTech (~₹220 cr; seasonal Q2)', r1((220 / 283 - 1) * 100), null],
  ],
  geos: [
    ['North America in US$', r1((347 / 327 - 1) * 100), r1((347 / 313 - 1) * 100)],
    ['India branded (secondary sales, YoY)', null, 20],
    ['Consumer Wellness, India (YoY)', null, 29],
    ['Consumer Wellness, international like-for-like (YoY)', null, 12],
  ],
  kpis: [
    ['US specialty share of US sales (%)', '16', '~10.5', '+550 bp QoQ: Rolvedon (Assertio) and Sentynl'],
    ['Saroglitazar commercial spend (₹ cr)', '~115-120', '', 'Ex-Saro margin ~25.5% (+150 bp)'],
    ['Gross margin (%)', '72.8', '72.1', 'Consumer mix; loss of high-margin US products'],
    ['R&D (₹ cr; % of revenue)', '657 (8.3%)', '642 (8.0%)', 'Guided 8-8.5%'],
    ['Operating forex gain (₹ cr)', '137', '57', 'Q2FY26 ₹414 cr'],
    ['Net debt (₹ cr) / net debt to EBITDA', '5,200 / 0.62x', '5,904 / 0.68x', 'Comfortable up to 1x'],
    ['Organic capex (₹ cr)', '466', '586', 'H1 ₹1,051 cr; FY27 guide ₹1,500-1,600 cr'],
    ['US ANDAs: filed / approved / launched', '4 / 12 / 5', '', 'gRiociguat launched Oct-2026 (first generic)'],
    ['USFDA inspections', 'SEZ-II: 1 obs.; Moraiya: 5 obs.', '', 'Moraiya <30% of US sales; transdermal approval received after the audit'],
  ],
  src: [{ t: 'Note: the template heads these columns QoQ CC / YoY CC; for Zydus they are reported growth (rupees; US$ for North America in US$), as the company does not report constant currency. Left: businesses; right: sub-metrics' }, SRC.ppt, SRC.call],
};

const quotes = [
  ['Dr Sharvil Patel, MD', 'We are on track to deliver a 24% plus EBITDA margin in line with our FY27 expectations.', 'call'],
  ['Dr Sharvil Patel, MD (on Saroglitazar)', 'November is our current goal date and we are, as I said, our current expectation is to launch in March ... we expect our commercial expense to be around $100 million every year.', 'call'],
  ['Dr Sharvil Patel, MD (on Saroglitazar revenue)', 'FY28 will not be any meaningful revenue. It will mostly be starting from FY29, but more realistically FY30.', 'call'],
  ['Dr Sharvil Patel, MD (on the US base)', 'The Mirabegron is factored in already. And as I said, we are still guiding for a single digit growth on constant currency terms on the high base of FY26.', 'call'],
  ['Dr Sharvil Patel, MD (on India)', 'We still believe that the market will grow between 10 to 11% and we will definitely grow at 200 to 400 basis points consistently more than the IPM.', 'call'],
  ['Tushar Shroff, CFO (on D&A)', 'We will be at the current level run rate up to September 2027, because that will also have Mirabegron related depreciation on the licensing of that particular deal.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS per post-buyback share (99.75 cr).
const old = init.estimates, oe = old.pat.map(p => p / SH), ne = F.pat.map(p => p / SH);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS, post-buyback (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['North America (US$ m)', [1356, 1397, 1494], [1369, 1410, 1509]],
    ['India formulations growth (%)', [15, 12, 11], [17, 12, 11]],
    ['International markets growth (%)', [22, 14, 12], [28, 14, 12]],
    ['Finance cost (₹ cr)', [620, 470, 360], F.interest.map(Math.round)],
    ['Tax + minorities (% of PBT)', [27.1, 26.9, 26.9], [27.4, 27.2, 26.8]],
  ],
};
const epsChg = ne.map((v, i) => (Math.round((v / oe[i] - 1) * 1000) / 10).toFixed(1));

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const sepEps = 0.5 * ne[1] + 0.5 * ne[2];
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'ZYDUSLIFE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `In line, with a better mix; Saroglitazar now costs ~US$100 m a year before it earns. Target ₹${n0(V.tp)}, SELL retained`,
  verdict: `In line: revenue, EBITDA and PAT within 1.5% of our path. Stronger India, international and US base lift FY27E EPS ${+epsChg[0] >= 0 ? '+' : ''}${epsChg[0]}%, but a later Saroglitazar payback cuts FY28-29E by ${Math.abs(epsChg[2]).toFixed(1)}-${Math.abs(epsChg[1]).toFixed(1)}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below ₹${n0(M.price.last)}: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+29% YoY, −1.3% QoQ) and EBITDA ₹${n0(act.ebitda)} cr (24.0%) were in line with our path (₹${n0(est.rev)} cr; 24.0%). PAT ₹${n0(act.pat)} cr (−26.6% YoY on the gRevlimid and forex-gain base) was 1% below our ₹${n0(est.pat)} cr: higher finance cost (₹187 cr) offset higher other income.`,
    'Mix is better than we assumed: India +18% (secondaries +20%, two-thirds volume and new products), international markets +33%, and North America US$347 m (+7% QoQ) with specialty at 16% of US sales after Rolvedon; gRiociguat (first generic) launched in October.',
    'Saroglitazar spend is visible: ~₹115-120 cr in Q2 (margin +150 bp without it); management targets a March-2027 launch at "around $100 million every year" of commercial spend, but "FY28 will not be any meaningful revenue" (10-12% patient share by FY30).',
    `What changed: FY27E revenue +1.4% (India, IM, US base), margin 24% kept (guidance reiterated); FY28E/FY29E margin cut 50 bp each to 23.0%/24.0% for Saroglitazar's later payback; finance cost and tax higher. The 19.5x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the initiation\'s view of the base business: post-gRevlimid, Zydus earns ~24% on a company basis, and growth now comes from India, international markets, Consumer Wellness and acquired US specialty assets rather than one US generic. The US was better than we feared: US$347 m with gMirabegron competition "factored in", and the base expected to hold "at least for the next 2 quarters".',
    'The new information is on Saroglitazar economics. We had assumed an April-2027 launch with revenue building in FY28. Management now guides a March launch (goal date November), commercial spend of ~US$100 m a year from launch, no meaningful revenue in FY28 and a 10-12% patient share only by FY30 (20% at peak). That is a two-year J-curve we had under-modelled: we cut FY28E margin to 23.0% and FY29E to 24.0%. Palbociclib (six-month exclusivity, Sep/Oct-2027) and gRiociguat partly offset.',
    `Below EBITDA, finance cost runs ~₹30 cr a quarter above our path and tax stays ~27% (UK disallowance), while treasury and JV income are higher. Net, EPS moves ${+epsChg[0] >= 0 ? '+' : ''}${epsChg[0]}% / ${epsChg[1]}% / ${epsChg[2]}% for FY27-29E. Our FY28E EPS of ₹${r1(ne[1])} still assumes the 24%-ish margin returns only as Saroglitazar scales; at ₹${n0(M.price.last)} the stock trades on ~${r1(M.price.last / sepEps)}x Sep-28E EPS, above our 19.5x and close to our bull multiple, i.e. it already prices a successful specialty transition.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `19.5x Sep-28E EPS ₹${r1(sepEps)} (post-buyback)`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus net cash (before minorities)`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 19.5x Sep-28E EPS per post-buyback share (Zydus's own one-year-forward P/E median since Apr-2021 times the pharma sector factor; the engine carries it as ${pe.mult}x its own EPS on 100.62 cr shares). The quarter changes the timing of Saroglitazar's earnings, not the evidence for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 5-Nov-2026 close of ₹${n0(M.price.last)}. The stock fell 4.2% on results day (₹1,240.6 on 3-Nov to ₹1,188.1 on 4-Nov) and closed at ₹1,193.0 on 5-Nov. The EV/EBITDA and DCF cross-checks (₹${n0(ev.value)} and ₹${n0(dcf.value)}) sit near the price; we stay with the P/E, as at initiation, because EV/EBITDA here is before the Zydus Wellness minority and the DCF leans on a 25% long-run margin that the Saroglitazar J-curve now pushes further out.`,
    scen: [['Bear', SC.bear.tp, '13.5x: Saroglitazar slow or delayed, US base erodes, margin ~22%'], ['Base', V.tp, '19.5x Sep-28E'], ['Bull', SC.bull.tp, '25.5x: Saroglitazar on time and towards US$200-300 m peak, margin >25%']],
  },
  risks: [
    'Upside: Saroglitazar approval at the November goal date and a faster uptake than management\'s 10-12% FY30 share; Keytruda biosimilar (FYB206, BLA accepted) launches earlier than litigation implies.',
    'Upside: the US base holds at ~US$350 m a quarter with gRiociguat, transdermals (capacity doubling in ~a year) and Palbociclib exclusivity.',
    'Downside: USFDA follow-up on Moraiya (five observations; <30% of US sales) or SEZ-II.',
    'Downside: gMirabegron and other key US products erode faster; Consumer Wellness or MedTech (Amplitude, ~20% EBITDA margin) disappoint.',
    'Rupee appreciation (North America ~43% of sales); acquisition appetite (management: bolt-ons only).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 results, earnings presentation and earnings call, results-day news, and the 5-Nov closing price (Screener.in daily series). Later events (the 6-Nov Phase 2b saroglitazar data, the LiqMeds inspection, broker notes and consensus targets after 5-Nov) are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ZYDUSLIFE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} PAT ${Math.round(est.pat)} vs act ${act.rev} / ${act.pat}; EPS chg ${epsChg}`);

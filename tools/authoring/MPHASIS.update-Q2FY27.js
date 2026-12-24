// MPHASIS Q2FY27 results update (dated 6-Nov-2026: results filed after market on 5-Nov-2026, earnings call 6-Nov 08:30 IST).
// Writes data/raw/MPHASIS/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/MPHASIS.json; old estimates are the initiation's (history.json). Modelled on TCS.update-Q2FY27.js.
// Usage: node src/model.js MPHASIS && node tools/authoring/MPHASIS.update-Q2FY27.js && node src/model.js MPHASIS
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MPHASIS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MPHASIS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`MPHASIS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 6-Nov-2026 close).
const SRC = {
  call: { t: 'Mphasis Q2FY27 earnings call, 6-Nov-2026 08:30 IST (transcript filed with BSE/NSE 9-Nov-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/2c57090d-8039-4523-a103-e00b0aa0c807.pdf' },
  ppt: { t: 'Mphasis Q2FY27 investor presentation, filed with BSE/NSE 5-Nov-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/9edb8f35-1917-4d01-a09a-dfc31e124ec6.pdf' },
  eb: { t: 'Equity Bulls, "Mphasis revenue grew 4.5% QoQ and 17.4% YoY in Q2 FY27", 6-Nov-2026 08:34 IST (results release figures)', url: 'https://www.equitybulls.com/news/378655/mphasis-revenue-grew-4-5-qoq-and-17-4-yoy-in-q2-fy27' },
  pre: { t: 'Multibagg market pulse, "Mphasis Q2 FY27 results due today, growth seen above 3%", 5-Nov-2026 (analyst commentary)', url: 'https://www.multibagg.ai/market-pulse/articles/mphasis-q2-fy27-results-growth-cmw3v7fd700042pp1wshctxha' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBIT = operating profit less depreciation) and daily closes', url: 'https://www.screener.in/company/MPHASIS/consolidated/' },
};

// GAM's Q2 estimate = the path stated in the initiation (assumptions _why notes, 30-Sep-2026): gross revenue US$488 m
// (Q2-Q4 path US$488 / 497 / 507 m), gross INR/USD ~95.3, hedge loss Rs75 cr booked in revenue; EBIT margin 15.0% (14.8% in
// Q1 rising to the FY27E 15.1% as utilisation recovers); D&A Rs150 cr; other income at the ~Rs64 cr run-rate (no FX gains),
// finance cost Rs50 cr, tax 25.8% (the Q2-Q4 rate in _taxWhy); EPS on 19.088 cr shares.
const est = { usd: 488 };
est.rev = est.usd * 95.3 / 10 - 75; est.ebit = est.rev * 0.15; est.ebitda = est.ebit + 150;
est.pat = (est.ebit + 64 - 50) * (1 - 0.258); est.eps = est.pat / 19.088;
const act = { rev: 4581, usd: 486, ebitda: 829, ebit: 829 - 154, oi: 147, pat: 561, eps: 29.39 };
const q1 = { rev: 4384, usd: 471.1, ebitda: 795, ebit: 795 - 147, oi: 83, pat: 490, eps: 25.65 };
const q2fy26 = { rev: 3902, usd: 445, ebitda: 722, ebit: 722 - 128, oi: 75, pat: 469, eps: 24.65 };
const mg = o => o.ebit / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue (US$ m, gross)', a: act.usd, e: est.usd, c: null, y: q2fy26.usd, q: q1.usd, f: 'n0' },
    { k: 'CC growth QoQ (%)', a: 3.3, e: 3.6, c: 3.0, y: null, q: 2.1, f: 'pct', pp: true, note: 'Consensus = analyst commentary of "more than 3%" (Multibagg, 5-Nov)' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBIT (₹ cr)', a: act.ebit, e: est.ebit, c: null, y: q2fy26.ebit, q: q1.ebit, f: 'n0' },
    { k: 'EBIT margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true, note: 'Company-reported 14.8% (flat QoQ, -50 bp YoY)' },
    { k: 'Other income (₹ cr)', a: act.oi, e: 64, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: gross revenue US$488 m (+3.6% QoQ), ₹95.3/US$ gross less a ₹75 cr hedge loss, EBIT margin 15.0%, other income at the ~₹64 cr run-rate, tax 25.8%. EBIT on the Screener basis (operating profit less depreciation). No pre-results PAT consensus was found.',
  src: [SRC.ppt, SRC.eb, SRC.scr, SRC.pre],
};

const ops = {
  verticals: [['BFS (Direct)', 4.5, 15.0], ['Insurance (Direct)', 1.8, 14.7], ['TMT (Direct)', 10.9, 14.5], ['Logistics & Transportation (Direct)', -12.0, -27.8], ['Others (Direct)', -6.4, 1.8], ['Direct total', 3.5, 11.3], ['Company (gross)', 3.3, 9.7]],
  geos: [['Americas (Direct)', 3.1, 12.4], ['EMEA (Direct)', -3.3, -9.0], ['Rest of World (Direct)', 16.4, 23.5], ['Service line: Applications', 3.7, 14.4], ['Service line: BPO', 6.6, 18.7], ['Service line: ITO', -4.9, -21.3]],
  kpis: [
    ['Net new TCV (US$ m)', '466', '461', 'Five large deals; 66% AI-led (63%); TTM US$1.8 bn; sixth quarter above US$400 m'],
    ['Pipeline', '+23% YoY', '+4.4% QoQ', 'Record; 71% AI-led; deals <US$20 m +35% YoY'],
    ['Gross margin (%)', '27.1', '26.9', '-100 bp YoY'],
    ['EBIT margin, company (%)', '14.8', '14.8', 'Bottom of the 14.75-15.75% band: TAP (Tria) amortisation, onsite shift'],
    ['Gross revenue (US$ m)', '486', '471', '+3.2% QoQ USD, +9.2% YoY'],
    ['DSO (days)', '113', '95', '105 normalised for US$39.5 m received on 1-Oct'],
    ['Operating cash flow (US$ m)', '(6)', 'n.a.', 'US$34 m normalised; FY27 target OCF/PAT 80%'],
    ['Top-5 / top 11-20 clients, TTM YoY (%)', '15.1 / 22.7', '', 'Top-5 +4.1% QoQ; two clients added in US$50 m+'],
    ['EPS (₹)', '29.4', '25.6', '+14.6% QoQ, helped by FX gains in other income'],
  ],
  src: [SRC.ppt, SRC.call, SRC.eb],
};

const quotes = [
  ['Nitin Rakesh, CEO & MD', 'Q2 delivered what we said it would: our strongest sequential growth in three years, broad-based across verticals and segments. Our pipeline is at a record, and today we are raising our growth guidance for the year.', 'call'],
  ['Nitin Rakesh, CEO & MD', 'We now expect revenue growth in the low double digits for the full year. Last quarter, our guidance was high single digits to low double digits.', 'call'],
  ['Nitin Rakesh, CEO & MD', 'If that means that we are not at the ideal midpoint of the margin range, we have more control on normalizing that than leaving revenue on the table.', 'call'],
  ['Aravind Viswanathan, CFO', 'We\'ve seen a big shift in onsite mix. So, some of those have put stretch on margins and frankly, we will have to make those investments for growth.', 'call'],
  ['Aravind Viswanathan, CFO', 'Our DSOs even on a normalized basis have gone up by about 10 days ... in many ways that is disappointing and we are trying to get that back.', 'call'],
  ['Aravind Viswanathan, CFO', 'Historically we\'ve seen about 2% kind of impact at an organization level of furlough ... we have no reason to believe it\'s going to be different this year.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const usdOf = g => { const b = A.usdBuild.baseUsdM, cur = { ...b }, out = []; for (let i = 0; i < 3; i++) { let s = 0; for (const k of Object.keys(cur)) { cur[k] *= 1 + g[k][i] / 100; s += cur[k]; } out.push(s); } return out; };
const usdNew = usdOf(A.usdBuild.growthPct), base = Object.values(A.usdBuild.baseUsdM).reduce((a, b) => a + b, 0);
const usdGr = usdNew.map((u, i) => r1((u / (i ? usdNew[i - 1] : base) - 1) * 100));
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
    ['US$ revenue growth (%)', [9.3, 9.2, 8.3], usdGr],
    ['INR/US$ (gross)', [95.45, 96.9, 98.35], A.usdBuild.inrPerUsdGross],
    ['EBIT margin (%)', [15.1, 15.4, 15.5], F.ebit.map((e, i) => r1(e / F.sales[i] * 100))],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const epsChg = ne.map((v, i) => (v / oe[i] - 1) * 100);
const out = {
  symbol: 'MPHASIS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Growth delivered and guidance raised, but margins sit at the floor. Estimates broadly unchanged; the stock has run past our value: SELL',
  verdict: `In line on revenue, a little light on margin, a PAT beat from FX gains. FY27E EPS +${r1(epsChg[0])}% (FX), FY28-29E ${r1(epsChg[1])}% / ${r1(epsChg[2])}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). The stock is up ${Math.round((M.price.last / prev.price - 1) * 100)}% since our initiation; at ₹${n0(M.price.last)} it is ${Math.abs(Math.round(V.upside))}% above our target: downgrade to SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+17.4% YoY, +4.5% QoQ), US$486 m (+3.3% QoQ CC, our path US$488 m): the "best sequential growth in three years" management promised in July. Direct +3.5% QoQ CC, led by TMT (+10.9%) and BFS (+4.5%); Logistics fell another 12%.`,
    `EBIT margin 14.8%, flat QoQ and at the bottom of the 14.75-15.75% band (our 15.0%): Tria/TAP amortisation and an onsite shift in short-cycle AI work. PAT ₹${n0(act.pat)} cr (+19.6% YoY) beat our ₹${n0(est.pat)} cr on ~₹83 cr of FX-led other income, not operations.`,
    'FY27 guidance raised to low double-digit growth (was high single to low double digit); TCV US$466 m (66% AI-led, five large deals), pipeline +23% YoY. Cash is the blemish: OCF negative US$6 m reported (US$34 m normalised), DSO 113 days.',
    `What changed: FY27E US$ growth to ${usdGr[0]}% (was 9.3%), EBIT margin 20 bp lower each year, FY27E other income up on the FX gain. The 17x Sep-28E P/E is unchanged; the stock (₹${n0(M.price.last)}, ${r1(M.price.last / pe.metric)}x Sep-28E) now prices in more than the quarter changed.`,
  ],
  results, ops, quotes,
  view: [
    `The quarter confirms the growth half of our initiation thesis. Revenue is accelerating on short-cycle AI engineering work, vendor consolidation and Tria-led process deals, growth is broad across the top-20 clients, and management raised guidance on delivered H1 numbers. We lift FY27E US$ revenue to US$1,970 m, +${usdGr[0]}% (was 9.3%; H2 +2.7% / +3.0% QoQ, allowing the usual ~2% furlough in Q3) and TMT to +17%; Logistics (-25% in FY27E) and the ITO build-to-run step-down (in Others) remain drags.`,
    'The margin half is weaker. H1 EBIT is 14.8%, the floor of the band, and both the CEO ("we\'ll continue to prioritize growth") and the CFO (onsite shift, Tria investment) signal no recovery is promised. We now model 14.9% / 15.2% / 15.3% for FY27-29E (was 15.1% / 15.4% / 15.5%). Net, FY28-29E EPS barely moves: faster revenue is offset by lower margin.',
    'Cash conversion is the watch item: OCF/PAT is far below the 80% FY27 target after H1, DSO rose ~10 days on a normalised basis, and FY26-27 contract purchases (Red Oak, US$28 m, closes in November) sit below OCF. Management expects historic conversion only in FY28.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 17x P/E on Sep-28E EPS, derived at initiation from Mphasis's own five-year forward P/E (26x median) scaled by the IT sector's de-rating (peers at a median 34% below their own five-year P/E). Five weeks on, the quarter changes the growth outlook only modestly and margins for the worse, so it is not evidence for a higher multiple; we roll nothing forward. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); the 6-Nov-2026 close of ₹${n0(M.price.last)} (₹2,510 on 5-Nov) is ${Math.abs(r1(V.upside))}% above it, so the house rule gives SELL (below -5%). Brokers that published after Q1FY27 used 20-25x FY28E; our target is below theirs because we apply the sector-wide de-rating to Mphasis's history.`,
    scen: [['Bear', SC.bear.tp, '15x: a top client consolidates away, AI deflation, EBIT at the band floor'], ['Base', V.tp, '17x Sep-28E'], ['Bull', SC.bull.tp, '19x: pipeline converts, Tria lifts pricing, EBIT to the top of the band']],
  },
  risks: [
    'Upside risk to our SELL: growth stays above 3% a quarter and the market keeps paying 20x+ for it (the street\'s multiples), or Tria outcome deals lift margins sooner than we model.',
    'Margins stay at or below the 14.75% floor as onsite-heavy AI programmes and Tria investment continue.',
    'Cash conversion: DSO stays above 100 days and FY27 OCF/PAT misses the 80% target.',
    'Client concentration: top-5 clients drive growth; Logistics shows how fast a large client can shrink.',
    'Rupee: appreciation cuts rupee revenue (hedge losses already in revenue); FX gains in Q2 other income will not repeat if the rupee steadies.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the results and investor presentation filed on 5-Nov-2026, the earnings call on 6-Nov-2026 (08:30 IST), results-day news and the 6-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`MPHASIS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} vs ${act.rev}; est PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS chg ${epsChg.map(r1)}; US$ gr ${usdGr}`);

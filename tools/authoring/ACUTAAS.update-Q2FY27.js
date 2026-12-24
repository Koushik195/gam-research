// Acutaas Chemicals Q2FY27 results update (dated 28-Oct-2026, the trading day after the 27-Oct-2026 results:
// results and deck filed at ~12:56 IST on 27-Oct, during market hours; earnings call the same evening).
// Writes data/raw/ACUTAAS/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/ACUTAAS.json; the old estimates are the initiation's, from history.json.
// Usage: node src/model.js ACUTAAS && node tools/authoring/ACUTAAS.update-Q2FY27.js && node src/model.js ACUTAAS
// Does NOT run the initiation script (tools/authoring/ACUTAAS.js), which would rewrite the 30-Sep text.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ACUTAAS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ACUTAAS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-28';
if (M.meta.asOf !== DATE) throw new Error(`ACUTAAS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 28-Oct-2026 close).
const SRC = {
  ppt: { t: 'Acutaas Q2FY27 earnings presentation, filed with BSE/NSE 27-Oct-2026 (12:56 IST)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=85aa424f-711e-4dba-90c3-52c337db279c.pdf' },
  call: { t: 'Acutaas Q2FY27 earnings call, 27-Oct-2026 (evening; transcript filed with BSE/NSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=1ec819ec-0f78-49c7-941a-0dbf3e72979e.pdf' },
  pl: { t: 'Prabhudas Lilladher, Acutaas Q2FY27 result update, 27-Oct-2026 (PL estimate and consensus)', url: 'https://plindia.com/ResReport/ACUTAAS-27-10-26-PL.pdf' },
  scr: { t: 'Screener.in quarterly results and daily price (consolidated)', url: 'https://www.screener.in/company/ACUTAAS/consolidated/' },
};

// GAM's Q2 estimate = the path the initiation stated (assumptions._revenueWhy / _marginWhy): FY27E revenue Rs1,672 cr
// less Q1 actual Rs329.7 cr leaves Rs1,342 cr for Q2-Q4, +18.6% on the Rs1,132 cr of Q2-Q4FY26; applied to Q2FY26
// (Rs306.2 cr) gives Rs363 cr. EBITDA margin for Q2-Q4 = (Rs594 cr FY27E - Q1 Rs113.1 cr) / Rs1,342 cr = 35.8%.
// PAT = EBITDA + other income ~Rs2.5 cr - depreciation ~Rs11.8 cr - interest Rs1.0 cr, taxed at 26.5%.
const est = {};
est.rev = 306.2 * ((1672 - 329.7) / (306.2 + 392.6 + 432.8));
est.ebitda = est.rev * ((594 - 113.1) / (1672 - 329.7));
est.pat = (est.ebitda + 2.5 - 11.8 - 1.0) * (1 - 0.265);
est.eps = est.pat / sh;
const act = { rev: 436.9, gm: 62.1, ebitda: 176.0, pat: 123.1, eps: 15.29 };
const q1 = { rev: 329.7, gm: 57.9, ebitda: 113.1, pat: 75.0, eps: 9.07 };
const ly = { rev: 306.2, gm: 55.8, ebitda: 95.3, pat: 71.9, eps: 8.82 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: 370, y: ly.rev, q: q1.rev, f: 'n0', note: 'Consensus as quoted by PL (₹3.7 bn)' },
    { k: 'Gross margin (%)', a: act.gm, e: null, c: null, y: ly.gm, q: q1.gm, f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: 129.1, y: ly.ebitda, q: q1.ebitda, f: 'n0', note: 'Consensus as quoted by PL' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: 129.1 / 370 * 100, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0', note: 'PL estimate ₹95.7 cr' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E revenue less Q1 actual spread over Q2-Q4 at +18.6% YoY (Q2 ₹${n0(est.rev)} cr), EBITDA margin 35.8% for Q2-Q4, other income ~₹2.5 cr, depreciation ~₹11.8 cr, tax 26.5%. EPS as reported (attributable). EBITDA before other income (company and Screener basis).`,
  src: [SRC.ppt, SRC.pl, SRC.scr],
};

// Segment growth (reported, not constant currency): Q1 = H1 less Q2 from the deck.
const ops = {
  verticals: [
    ['Advanced pharma intermediates (incl. CDMO)', r1((402.0 / 292.7 - 1) * 100), 53.1],
    ['Specialty chemicals', r1((34.9 / 36.9 - 1) * 100), -20.0],
    ['Total revenue', 32.5, 42.7],
  ],
  geos: [],
  kpis: [
    ['Pharma intermediates revenue (₹ cr)', '402.0', '292.7', '92% of revenue; CDMO and core both grew; core >25% YoY'],
    ['Specialty chemicals revenue (₹ cr)', '34.9', '36.9', 'Commodity phase-out; BFC shipments paused (US customer acquired), now resumed'],
    ['Gross margin (%)', '62.1', '57.9', '+630 bp YoY: CDMO mix and realisations'],
    ['EBITDA margin (%)', '40.3', '34.3', 'Employee cost 9.6% of revenue (Q1 12.0%): operating leverage'],
    ['CDMO guidance', '₹1,000 cr in FY27', '₹1,000 cr in FY28', 'Brought forward a year; ₹2,000 cr by FY30'],
    ['FY27 guidance', '~30% growth, 38-40% EBITDA margin', '~25%, margin similar to FY26', 'Raised on the Q2 call'],
    ['Ankleshwar (Unit 2) utilisation (%)', '30', 'n.a.', '₹330 cr invested; ≤40% by Mar-27, largely full by FY28'],
    ['Working capital (days)', '115', '99', 'Higher debtor days'],
    ['Net cash (₹ cr)', '~301', 'n.a.', 'H1 capex ₹124 cr; FY27 capex ~₹300 cr guided'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Naresh Patel, Chairman & MD', 'Based on the current orders of existing as well as new CDMO contracts, we now believe we will achieve this target one year ahead of schedule. It means in FY \'27, we will be achieving this Rs. 1,000 crores.', 'call'],
  ['Naresh Patel, Chairman & MD', 'This CDMO business will be double in next 3 financial years. It means from Rs. 1,000 crores, the new target we had set is Rs. 2,000 crore by FY 2030.', 'call'],
  ['Naresh Patel, Chairman & MD', 'I would also like to revise our revenue growth guidance for current year from 25% to around 30%. We are also raising our EBITDA margin guidance between 38%-40% range for FY \'27.', 'call'],
  ['Abhishek Patel, VP Strategy', 'So this 38%-40% EBITDA margin guidance is for FY \'27 or this continues for FY \'28? ... FY \'27.', 'call'],
  ['Abhishek Patel, VP Strategy', 'It was near to kind of double-digit kind of dollar value ... it will not be kind of $30-$35 kind of pricing. It can be early teens kind of pricing scenario. (battery additives)', 'call'],
  ['Abhishek Patel, VP Strategy', 'For this financial year, we are not giving any tall commitment ... it will not be a kind of huge revenue or profitability. It will slowly ramp up. (South Korea semiconductor plant)', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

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
    ['CDMO revenue (₹ cr)', [857, 1012, 1163], [1000, 1250, 1525]],
    ['Revenue growth (%)', [24.9, 22.0, 19.7], [31.5, 26.3, 23.5]],
    ['Battery + semiconductor revenue (₹ cr)', [75, 220, 395], [53, 205, 380]],
    ['Capex (₹ cr)', [175, 250, 250], [300, 275, 250]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside;
const epsChg = ne.map((v, i) => Math.round((v / oe[i] - 1) * 100));
const out = {
  symbol: 'ACUTAAS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price: M.price.last, priceDate: M.price.lastDate,
  rating: up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A big beat and a CDMO target pulled forward a year; we raise EPS ~15-21% but the stock has run ahead. SELL retained',
  verdict: `Well ahead of us and the street on revenue, margin and profit. We raise FY27-29E EPS by ${epsChg[0]}-${Math.max(...epsChg)}% and the target to ₹${n0(V.tp)} (from ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} (+13% on results day) the stock is ${Math.abs(Math.round(up))}% above it: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+42.7% YoY, +32.5% QoQ), 20% above our path (₹${n0(est.rev)} cr) and 18% above consensus (₹370 cr). Pharma intermediates +53% YoY (CDMO plus >25% growth in the core); specialty chemicals −20% (commodity phase-out, BFC shipment pause).`,
    `EBITDA margin 40.3% (our path 35.8%, consensus 34.9%) on a 62.1% gross margin; EBITDA ₹${n0(act.ebitda)} cr (+85% YoY), PAT ₹${n0(act.pat)} cr (+71% YoY), ~40% above our path.`,
    'Guidance raised: FY27 revenue growth ~30% (from ~25%), EBITDA margin 38-40% (FY27 only), CDMO ₹1,000 cr in FY27 (a year early) and ₹2,000 cr by FY30; 8-9 new CDMO products to start in 12-18 months.',
    `What changed: we lift FY27E revenue growth to 31.5% and margins by 250-300 bp (FY27E 38.5%), giving FY27E/FY28E EPS of ₹${r1(ne[0])}/₹${r1(ne[1])}. The 34.5x Sep-28E P/E is unchanged; the stock at ~${Math.round(M.price.last / (0.5 * ne[1] + 0.5 * ne[2]))}x Sep-28E prices in the FY30 CDMO goal.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter breaks our main operating worry: we had expected margins to drift back to ~35% as battery additives ramped; instead CDMO mix took gross margin to 62% and management now guides 38-40% for FY27. Bringing the ₹1,000 cr CDMO target forward a year, on contracts in hand, removes much of the FY28 execution risk we flagged.',
    'What has not changed: the CDMO book is still led by one molecule (darolutamide intermediates for Bayer\'s Nubeqa through Fermion), management would not split CDMO from the core or name the new molecules, and the 38-40% margin is a one-year guide. Battery additives earn far less than spot prices suggest ("early teens" US$/kg vs US$30-35 spot), and Korea semiconductor revenue starts only in FY28. Working capital rose to 115 days.',
    'Our numbers: FY27E revenue ₹1,761 cr (+31.5%; H2 needs ~₹995 cr, 14% above 2x Q2), FY28E/FY29E +26.3%/+23.5% with CDMO at ₹1,250/1,525 cr, below the ₹2,000 cr FY30 goal. EBITDA margin 38.5%/37.5%/37.0% (was 35.5/35.0/34.5%). Capex ₹300 cr in FY27 (guided). EPS rises 15-21%; we sit below PL (FY28E EPS ₹79.5) mainly on margin and CDMO pace.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (34.5x Sep-28E P/E: Acutaas's median one-year-forward P/E since Apr-2022 adjusted for the pharma peer move, set at initiation). One quarter, however strong, is not evidence for a structurally higher multiple; it raises the earnings. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(up))}% below the 28-Oct-2026 close of ₹${n0(M.price.last)}. The stock rose 13% on 27-Oct (₹3,349 to ₹3,793) and gave back 2% on 28-Oct; it is up 13% since our initiation. PL (BUY, ₹4,693 at 53x Sep-29E) is the only post-results broker target we found by 28-Oct; our bull case (₹${n0(SC.bull.tp)}) is below it.`,
    scen: [['Bear', SC.bear.tp, '27x: darolutamide orders flatten, new CDMO molecules slip, margin back to ~34%'], ['Base', V.tp, '34.5x Sep-28E'], ['Bull', SC.bull.tp, '49x: CDMO ₹2,000 cr on time, margin holds ~40%, battery and Korea ramp fast']],
  },
  risks: [
    'Upside risk to our SELL: CDMO doubles to ₹2,000 cr by FY30 as guided and the 38-40% margin holds beyond FY27; the market keeps paying 45-50x forward earnings.',
    'Concentration: one molecule/customer drives most CDMO revenue; destocking, a second supplier or slower label growth would hit revenue and margin together.',
    'Battery additives and Korea semiconductor plant: start-up losses, Chinese price competition, slow customer qualification.',
    'Working capital (115 days, up from 99) and the higher capex (₹300 cr in FY27) reduce cash conversion.',
    'Currency and raw-material costs (pass-through with a lag).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 28-Oct-2026: the 27-Oct-2026 results and investor presentation, the 27-Oct-2026 earnings call (transcript filed later), PL\'s 27-Oct-2026 result note, and the 28-Oct-2026 closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ACUTAAS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} PAT ${r1(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${epsChg}`);

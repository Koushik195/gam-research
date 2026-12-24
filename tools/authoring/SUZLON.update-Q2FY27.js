// Suzlon Q2FY27 results update (dated 30-Oct-2026, the trading day after the 29-Oct-2026 results and call).
// Writes data/raw/SUZLON/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/SUZLON.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js SUZLON && node tools/authoring/SUZLON.update-Q2FY27.js && node src/model.js SUZLON
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SUZLON', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SUZLON.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-30';
if (M.meta.asOf !== DATE) throw new Error(`SUZLON model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 30-Oct-2026 close). The call was held on 29-Oct-2026 (transcript filed with
// NSE/BSE on 4-Nov-2026: cited for the words spoken on the call).
const SRC = {
  call: { t: 'Suzlon Q2FY27 earnings call, 29-Oct-2026 (transcript filed with NSE/BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=7c741ab5-1c6b-49f3-a320-e8997162728d.pdf' },
  dsij: { t: 'DSIJ, 30-Oct-2026 13:00 IST (results release figures: deliveries, commissioning, order book, net cash)', url: 'https://insights.dsij.in/dsijarticledetail/suzlon-share-price-sees-sharpest-single-day-fall-in-3-months-nears-3-year-low-after-q2-results' },
  upstox: { t: 'Upstox, 30-Oct-2026 11:00 IST (guidance cut, UBS estimate cuts)', url: 'https://upstox.com/news/market-news/stocks/suzlon-energy-shares-hit-52-week-low-as-management-revises-ebitda-margin-guidance-for-fy-27-check-all-q2-numbers/article-202696/' },
  mercom: { t: 'Mercom India, 30-Oct-2026 (results release: H1 figures, EPC share of order book)', url: 'https://mercomindia.com/higher-deliveries-push-suzlons-revenue-up-26-yoy-in-q2-fy-2027' },
  scr: { t: 'Screener.in quarterly results (consolidated; revenue incl. other operating income)', url: 'https://www.screener.in/company/SUZLON/consolidated/' },
};

// GAM's Q2 estimate = the path stated at initiation (assumptions._deliveriesWhy / businessLines): H1 deliveries
// ~1,200 MW (35-40% of 3,100 MW) less Q1's 506 MW = 694 MW at Rs6.05 cr/MW; O&M, F&F, other and eliminations at a
// quarter of FY27E; EBITDA margin 16.0% (Q1 15.5% rising to 16.8% for the year); other income Rs32 cr, finance cost
// Rs140 cr, depreciation Rs108 cr (Q1 run-rates); tax 23%.
const est = { mw: 1200 - 506 };
est.rev = est.mw * 6.05 + 2757 / 4 + (650 + 8 - 480 + 55) / 4; est.ebitda = est.rev * 0.16;
est.pbt = est.ebitda + 32 - 140 - 108; est.pat = est.pbt * 0.77; est.eps = est.pat / sh;
const act = { rev: 4876, ebitda: 720, pbt: 518, pat: 394, eps: 0.29, mw: 710 };
const q1 = { rev: 3829, ebitda: 595, pbt: 389, pat: 305, eps: 0.22, mw: 506 };
const yq = { rev: 3871, ebitda: 721, pbt: 562, pat: 1279, eps: 0.94, mw: 565 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Deliveries (MW)', a: act.mw, e: est.mw, c: null, y: yq.mw, q: q1.mw, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yq.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0', note: 'Q2FY26 incl. ₹891 cr DTA credit' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: H1 deliveries ~1,200 MW (35-40% of 3,100 MW) less Q1's 506 MW = ${est.mw} MW at ₹6.05 cr/MW, O&M and other lines at a quarter of FY27E, EBITDA margin 16.0%, tax 23%. Screener basis (revenue incl. other operating income; company-reported revenue ₹4,869 cr). Q2FY26 PAT included a ₹891 cr deferred-tax credit (₹389 cr before it), so PBT is the like-for-like line (CFO). No published pre-results consensus was found.`,
  src: [SRC.scr, SRC.dsij, SRC.call],
};

// Page tables are labelled "QoQ CC / YoY CC" (TCS template); for Suzlon they carry plain QoQ / YoY change (%).
const ops = {
  verticals: [['WTG deliveries (710 MW)', 40.3, 25.7], ['Revenue (₹4,876 cr)', 27.3, 26.0], ['EBITDA (₹720 cr)', 21.0, -0.1], ['Foundry & forging revenue (₹167 cr)', 32.5, null], ['PBT (₹518 cr)', 33.2, -7.8]],
  geos: [['Commissioning (454 MW)', 68.8, 196], ['H1 deliveries (1,217 MW)', null, 20.6], ['H1 commissioning (723 MW)', null, 168], ['H1 revenue (₹8,688 cr)', null, 24.4], ['H1 EBITDA (₹1,315 cr)', null, -0.4]],
  kpis: [
    ['Order book (MW)', '6,009', '6,135 (Jul-26)', 'EPC 38% (target 50% by FY28); C&I, captive and retail 64%'],
    ['H1 order intake (MW)', '~1,500', '~1,000 (Apr-Jul)', 'Order book covers ~18 months of deliveries'],
    ['WTG contribution margin (%)', '21.2', '23.4', 'Q2FY26 26.9%; FY27 guided 22-23%'],
    ['ASP (₹ cr/MW)', '~5.9', '~6.3', 'Q2FY26 ₹5.7 cr; CFO: mix and project-activity timing, no price cuts'],
    ['Erected, awaiting commissioning (GW)', '1.25+', '1.26', 'Commissioning catching up with deliveries'],
    ['Market share, H1 orders / deliveries (%)', '28-29 / 23', 'n.d.', 'FY31 target 40% (Suzlon 2.0)'],
    ['Net cash (₹ cr)', '2,048', '~2,600 (Jun-26, CRISIL)', 'H1 operating cash flow about -₹200 cr (UBS); receivables up'],
    ['Net worth (₹ cr)', '10,277', 'n.d.', 'CRISIL long-term rating raised to AA-/Stable, A1+'],
    ['O&M installed base (GW)', '16.5+', '16.1', 'EBITDA margin above 40%'],
  ],
  src: [SRC.dsij, SRC.mercom, SRC.call, SRC.upstox],
};

const quotes = [
  ['Rahul Jain, Group CFO', 'WTG contribution margins are expected to remain in that 22%, 23% range for FY27, is the belief and it should get normalized subject to some of these externalities getting normalized.', 'call'],
  ['Ajay Kapur, Group CEO', 'For the full year, I would say we have done 15.1% margin in the H1. With the leverage effect, with H2 being 1.5x to 1.65x of H1 ... You can say 15% plus upside of 1%.', 'call'],
  ['Ajay Kapur, Group CEO', 'Normalized EBITDA margin should be ... around 16.5% to 17%, excluding non-recurring costs pertaining to Suzlon 2.0, FX commodity and impact of West Asia crisis.', 'call'],
  ['Ajay Kapur, Group CEO', 'See, steel is a pass-through by and large. But rest, I think there are many commodities like copper, aluminium, carbon. These you need to absorb.', 'call'],
  ['Rahul Jain, Group CFO', 'When you look at our Q2FY27 ASP, we are roughly at about INR5.9 crores ... There is no price reduction. This is as per contracted positions that we have created.', 'call'],
  ['Ajay Kapur, Group CEO', 'We have the 6 gigawatts orders ... next 18 months, we have a very solid visibility ... Our focus would remain on closing quality orders at regular intervals rather than achieving a rush to do quarterly run rates.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).businessLines;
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
    ['Deliveries (MW)', [3100, 3750, 4350], F.years.map(y => A[y].deliveriesMw)],
    ['Revenue per MW (INR cr)', [6.05, 6.25, 6.35], F.years.map(y => A[y].revPerMw)],
    ['Finance cost (₹ cr)', [560, 640, 720], [580, 650, 720]],
  ],
};
const chg = i => (F.pat[i] / old.pat[i] - 1) * 100;

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const out = {
  symbol: 'SUZLON', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-29', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Volumes on track, margins are not: FY27 margin guidance cut to ~15-16%. EPS cut 6-10%, BUY retained',
  verdict: `Deliveries 2% ahead of our path, EBITDA ${Math.round((act.ebitda / est.ebitda - 1) * -100)}% below our path on a 14.8% margin. We cut FY27-29E EPS by ${Math.round(-chg(0))}% / ${Math.round(-chg(1))}% / ${Math.round(-chg(2))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${r1(M.price.last)} the stock trades on ${r1(M.price.last / ne[1])}x FY28E: BUY, but the margin path now has to be earned.`,
  takeaways: [
    `Volumes delivered: 710 MW (+26% YoY, +40% QoQ), a record second quarter, and commissioning 454 MW (+196% YoY). Revenue ₹${n0(act.rev)} cr (+26% YoY) was 1% below our path only because ASP slipped to ~₹5.9 cr/MW (Q1 6.3) on mix.`,
    `Margin was the miss: EBITDA ₹${n0(act.ebitda)} cr, flat YoY, margin 14.8% vs our 16.0% and 18.6% a year ago. WTG contribution fell to 21.2% (26.9%) on customer and scope mix (~150-180 bp), FX and commodities (~50 bp) and ~₹50 cr of Suzlon 2.0 one-off opex (~100 bp). PBT ₹${n0(act.pbt)} cr (-8% YoY) vs our ₹${n0(est.pbt)} cr.`,
    'Management cut FY27 EBITDA-margin guidance from 17-18% to "15.1% plus 1%", with WTG contribution 22-23%; it calls 16.5-17% the normalised level. Net cash fell to ₹2,048 cr as receivables and inventory built for H2.',
    `What changed: we lower EBITDA margin by 110 / 80 / 60 bp to 15.7% / 16.3% / 16.6% and revenue per MW by ₹0.05-0.1 cr; deliveries unchanged (order book 6 GW, 1.5 GW won in H1). The 32x Sep-28E P/E is unchanged; the stock has fallen 14% since initiation.`,
  ],
  results, ops, quotes,
  view: [
    'The volume half of the thesis held: H1 deliveries of 1,217 MW (+21%) and H2 guided at 1.5-1.65x H1 put FY27 at ~3.0-3.2 GW, in line with our 3,100 MW, and commissioning is finally catching up (723 MW in H1 vs 270 MW). The order book (6,009 MW, ~18 months) and ~1.5 GW of H1 intake keep FY28E deliveries of 3,750 MW achievable.',
    'The margin half did not. We had assumed the 17-18% guidance with H2 leverage; management has reset it to ~15-16% for FY27, and the drivers are not all one-off: the customer and scope mix (more EPC, different customers) is structural, commodities other than steel are absorbed, and only the ~100 bp of Suzlon 2.0 opex clearly falls away. We model 15.7% for FY27E and 16.3% / 16.6% for FY28-29E, below the 16.5-17% "normalised" figure, which becomes our bull case.',
    `Cash is the second watch-point: net cash fell from ~₹2,600 cr (Jun-26) to ₹2,048 cr, H1 operating cash flow was negative, and finance cost is running at ~₹515 cr a year. We raise FY27-28E finance cost to ₹580 / 650 cr. PAT falls ${Math.round(-chg(0))}% / ${Math.round(-chg(1))}% / ${Math.round(-chg(2))}% in FY27-29E.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (32x Sep-28E P/E, derived at initiation; nothing in the quarter changes the evidence behind it, and de-rating risk sits in the bear case). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 30-Oct-2026 close of ₹${r1(M.price.last)}: BUY under the house rule. The stock fell ~8% on 30-Oct (from ₹36.79) to a near three-year low. Caution: the DCF (₹${Math.round(dcf.value)}) is close to the price, and the street cut estimates on results day (UBS: FY27-29E EPS by 10% / 11% / 9%): the call rests on margins recovering to ~16.5% and the multiple holding.`,
    scen: [['Bear', SC.bear.tp, '27.5x: deliveries stall near 2.5-3 GW, margin ~13-14%, receivables keep rising'], ['Base', V.tp, '32x Sep-28E; margin 15.7% / 16.3% / 16.6%'], ['Bull', SC.bull.tp, '34x: 8-10 GW industry, margin back to 16.5-17% normalised, EPC and repowering lift ASP']],
  },
  risks: [
    'Margin: customer/scope mix and absorbed commodities (copper, aluminium, carbon) keep WTG contribution near 21%; another guidance cut would hit the multiple as well as earnings.',
    'Working capital: receivables tied to commissioning and PSU customers; negative H1 operating cash flow and falling net cash.',
    'Execution: H2 must deliver 1.5-1.65x H1; commissioning, transmission and land bottlenecks can push deliveries out.',
    'Competition: Adani, JSW, Inox and Chinese 5 MW platforms; Suzlon\'s H1 delivery share was ~23%.',
    'West Asia: logistics and FX volatility (management cites it for the Q1 and Q2 margin pressure).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 30-Oct-2026: the 29-Oct-2026 results release and earnings call, results-day news (30-Oct-2026), and the 30-Oct closing price (Screener.in weekly series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`SUZLON Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.pat}; PAT chg ${[0, 1, 2].map(i => r1(chg(i))).join('/')}`);

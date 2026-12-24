// BATAINDIA Q2FY27 results update (dated 5-Nov-2026: results were released after the close on 3-Nov-2026 and the
// earnings call was held on the evening of 4-Nov-2026, so 5-Nov is the first trading day with both public).
// Writes data/raw/BATAINDIA/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/BATAINDIA.json; old estimates are the initiation's, from history.json.
// Usage: node src/model.js BATAINDIA && node tools/authoring/BATAINDIA.update-Q2FY27.js && node src/model.js BATAINDIA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BATAINDIA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BATAINDIA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`BATAINDIA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 5-Nov-2026). Bata's results statement is quoted via Upstox (3-Nov-2026, 19:18 IST);
// the investor presentation was filed with BSE on 3-Nov-2026; the call was held on 4-Nov-2026 (transcript filed 9-Nov-2026,
// cited for the call's words, which were public when spoken; the audio was posted on bata.in on 4-Nov-2026).
const SRC = {
  call: { t: 'Bata India Q2FY27 earnings call, 4-Nov-2026 (evening; hosted by Ambit Capital; audio on bata.in the same day, transcript filed with BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=fd9e186d-8a8a-4c78-922e-6283486130c5.pdf' },
  ppt: { t: 'Bata India Q2FY27 investor presentation, filed with BSE 3-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=02a70aaa-6b6b-4627-98cb-275ff7c145d5.pdf' },
  pr: { t: 'Bata India Q2FY27 results statement, as reported by Upstox (3-Nov-2026, 19:18 IST)', url: 'https://upstox.com/news/market-news/earnings/bata-india-q2-results-net-profit-soars-30-yo-y-to-18-crore-revenue-jumps-7-5/article-202920/' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit) and daily price series', url: 'https://www.screener.in/company/BATAINDIA/consolidated/' },
};

// Q2FY27 actual vs our implied Q2 estimate. GAM's Q2 estimate is the path implied by the initiation's FY27E after the
// reported Q1 (Screener figures, Rs cr): the remaining nine months grow at (3,709 - 979) / (3,516 - 942) = +6.1% YoY;
// EBITDA margin = Q2FY26 margin + the nine-month uplift the initiation required (571 / 2,730 = 20.9% vs 508 / 2,574 = 19.7%);
// depreciation at the Q1 run-rate (Rs103.4 cr), finance cost = FY27E / 4, other income = (FY27E 60 - Q1 18) / 3, tax 25.5%.
const est = { rev: 801.3 * (3709 - 979) / (3516 - 942) };
est.mgn = 145 / 801.3 + (775 - 204) / (3709 - 979) - 508 / (3516 - 942);
est.ebitda = est.rev * est.mgn; est.pbt = est.ebitda - 103.4 - 130 / 4 + (60 - 18) / 3; est.pat = est.pbt * (1 - 0.255); est.eps = est.pat / 12.852;
const act = { rev: 861.78, gm: 55.47, ebitda: 144, pbt: 24.69, apbt: 36.0, pat: 18.12, eps: 1.41 };
const q1 = { rev: 978.9, gm: null, ebitda: 204, pbt: 86, apbt: null, pat: 64, eps: 4.98 };
const ly = { rev: 801.33, gm: 55.39, ebitda: 145, pbt: 19.1, apbt: 27.4, pat: 13.89, eps: 1.08 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Gross margin (%)', a: act.gm, e: null, c: null, y: ly.gm, q: null, f: 'pct', bp: true, note: '+8 bp YoY; +70-80 bp at a constant channel mix (CFO)' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: est.mgn * 100, c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT, reported (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PBT, company-adjusted (₹ cr)', a: act.apbt, e: null, c: null, y: ly.apbt, q: null, f: 'n0', note: 'Adds back FX loss on licence fee ₹3.0 cr, fixed-asset write-off ₹3.9 cr, lower interest income ₹4.6 cr (Q2FY26: VRS ₹8.3 cr)' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation after the reported Q1: revenue +${r1((est.rev / 801.3 - 1) * 100)}% YoY (the nine-month growth FY27E required), EBITDA margin ${r1(est.mgn * 100)}% (Q2FY26 18.1% plus the nine-month uplift FY27E required), depreciation at the Q1 run-rate, finance cost and other income = FY27E spread over the remaining quarters, tax 25.5%. No pre-results consensus was found in public sources by the update date. Company-adjusted PBT is management's measure (presentation, slide 12); its ₹4.6 cr add-back for lower interest income after the interim dividend is not a one-off in our view.`,
  src: [SRC.pr, SRC.ppt, SRC.scr],
};

// Ops tables: the page's column headers are TCS's (QoQ CC / YoY CC); here they carry reported growth in %.
const ops = {
  verticals: [
    ['Revenue (₹862 cr)', -12.0, 7.5],
    ['Gross profit (₹478 cr)', null, 7.7],
    ['EBITDA (₹144 cr)', -29.4, -0.7],
    ['PBT, company-adjusted (₹36 cr)', null, 31.4],
    ['PAT (₹18 cr)', -71.7, 30.4],
  ],
  geos: [
    ['Bata.com', null, 26],
    ['E-commerce (marketplaces + Bata.com)', null, 5.4],
    ['I&D distribution: mid-teens', null, null],
    ['I&D secondary sales: mid-twenties', null, null],
    ['Franchise: double digit', null, null],
  ],
  kpis: [
    ['Tables above', 'Growth in ₹', 'Channels', 'Columns read QoQ / YoY reported growth (%), not constant currency. Channel growth is given in words only where Bata gave no figure'],
    ['Stores (company + franchise)', '2,043', '~2,000', 'Jun-26: ~1,250 company stores + 750 franchise; 850 "ZBM" stores give 80% of retail sales'],
    ['Key retail outlets (KRO)', '3,895', '3,472', 'Target 5,000+ by Q3FY27 (was 4,000+ by Q2); towns covered 1,690 (1,678)'],
    ['E-commerce share of turnover (%)', '13.3', '~14', 'Growth slowed to 5.4% (Q1 +13%) on B2B partners\' order deferrals; festive sales move to Q3'],
    ['Full-price sales (%)', '86', '77 (Q2FY26)', 'Stock turns 2.6x (2.2x a year ago); freshness >90%, aged stock ~5%'],
    ['EBITDA margin (%)', r1(mg(act)).toFixed(1), r1(mg(q1)).toFixed(1), `Q2FY26 ${r1(mg(ly))}%; H1FY27 ${r1((144 + 204) / (861.78 + 978.9) * 100)}%`],
    ['Average selling price growth (%)', '5-6', '1.6 (price/mix)', 'Mostly premiumisation (Floatz, Hush Puppies); September price rise reaches sales from Q3'],
    ['Cash operating profit (₹ cr)', '158.8', '', '+9.3% YoY (company measure)'],
  ],
  src: [SRC.ppt, SRC.call, SRC.pr],
};

const quotes = [
  ['Sanjay Rao, MD & CEO', 'We recorded a turnover of 8.6 [billion] for the quarter, recording a growth of 7.5% and maintaining the positive trajectory for the fourth consecutive quarter.', 'call'],
  ['Amit Aggarwal, CFO', 'Given that the commodity and currency volatility continues to remain, right, we will like to remain cautious from a gross margin expansion point of view.', 'call'],
  ['Sanjay Rao, MD & CEO', 'So we are committed to keep the margin range bound, while there would be slight changes based on the channel mix that we will have.', 'call'],
  ['Amit Aggarwal, CFO', 'Given that we sit on an average 5 to 6 months of inventory and the price increase started to roll out from quarter 1. So that impact will start reflecting in the next quarter.', 'call'],
  ['Sanjay Rao, MD & CEO', 'A big focus here, Sameer, is also to make sure we get into the sneakerization trend that we -- I mean, sort of we missed the bus, I would say that.', 'call'],
  ['Sanjay Rao, MD & CEO', 'We would like to double turnover, which obviously means that in terms of CAGR rate, we are looking at mid-single-digit to double-digit growth rate across these next 4 years.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const oldA = { retail: [4.5, 5.5, 5.5], nonRetail: [9, 9.5, 9] };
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
    ['Retail revenue growth (%)', oldA.retail, A.build.retailGrowth],
    ['Non-retail revenue growth (%)', oldA.nonRetail, A.build.nonRetailGrowth],
    ['EBITDA margin (%)', [20.9, 21.3, 21.6], A.ebitdaMargin],
  ],
};
const chg = i => Math.round((ne[i] / oe[i] - 1) * 100);

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'BATAINDIA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-03', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Growth holds at 7.5%, margin does not: EBITDA flat, estimates cut ${-chg(2)}-${-chg(0)}%, ${rating} retained`,
  verdict: `Revenue a little ahead of our path, EBITDA 12% and PAT ~40% below it. We cut FY27-29E EPS by ${-chg(2)}-${-chg(0)}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} that is ${Math.round(V.upside)}% upside: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr, +7.5% YoY (our path +${r1((est.rev / 801.3 - 1) * 100)}%), the fourth straight quarter of growth, but ASP-led (+5-6%) with volume up only marginally. Distribution (I&D) grew mid-teens and franchise double digits; e-commerce slowed to +5.4% on B2B deferrals and the festive shift into Q3.`,
    `EBITDA ₹${act.ebitda} cr, flat YoY; margin ${r1(mg(act))}% vs ${r1(mg(ly))}% a year ago and our ${r1(est.mgn * 100)}%. Gross margin rose only 8 bp as the shift to lower-margin franchise, distribution and e-commerce took ~60 bp; ~₹7 cr of one-offs (licence-fee FX loss, asset write-off). PAT ₹${act.pat} cr (+30% YoY off a VRS-hit base) vs our ₹${n0(est.pat)} cr.`,
    'Operations keep improving: full-price sales 86% (77% a year ago), stock turns 2.6x, KROs 3,895 (target 5,000+ by Q3), 2,043 stores. The September price rise only reaches sales from Q3 (5-6 months of inventory).',
    `What changed: the new CEO (first call) and CFO now guide to "range bound" margins and are "cautious" on gross-margin expansion. We cut EBITDA margin by 100-140 bp (FY27E ${A.ebitdaMargin[0]}%), raise FY27E revenue growth to 6.3% (was 5.5%) and keep the 52.5x Sep-28E P/E.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the revenue half of the initiation thesis and undercuts the margin half. Growth of 7.5% (H1 +5.6%) is the best since FY24, broad across channels and better than our path; the levers we named (franchise, distribution reach, fresher inventory, price) are working. But we had assumed that gross-margin gains (full-price sales, vendor consolidation) would carry EBITDA margin from 20.6% in FY26 to 21.6% by FY29E. Q2 shows those gains being absorbed by channel mix, and management no longer promises expansion.',
    `Revenue: FY27E ₹${n0(F.sales[0])} cr (+6.3%, was +5.5%): H2 +7% as the September price rise flows through, festive demand lands in Q3 and the new product range (sneakers, global lines) arrives "largely in H2". Non-retail +11% in FY27E (was +9%) on the I&D run-rate; retail +5% (was +4.5%). FY28-29E growth unchanged at ~6.4%: management's "double by 2030" ambition (~18% a year) is not in our numbers.`,
    `Margins: FY27E ${A.ebitdaMargin[0]}% (H1 18.9%, H2 ~20% vs 20.5% in H2FY26), FY28E ${A.ebitdaMargin[1]}%, FY29E ${A.ebitdaMargin[2]}%, 100-140 bp below the initiation; the long-run DCF margin falls to 20.5% (was 21%). Other income FY27E ₹66 cr (was ₹60 cr). EPS falls to ₹${r1(ne[0])} / ${r1(ne[1])} / ${r1(ne[2])}. The ₹34 a share FY27 dividend is unchanged.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (52.5x P/E on Sep-28E EPS, Bata's own forward-P/E median since Apr-2021 adjusted for the retail sector's move): one quarter of weaker margins lowers the earnings, not the evidence behind the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 5-Nov-2026 close of ₹${n0(M.price.last)}. The DCF (₹${n0(dcf.value)}) remains far below the price and the target: it charges the full cost of new leases, which the P/E does not; we flagged this at initiation. The stock closed at ₹649.80 on 3-Nov before the results and at ₹633.20 on 4-Nov.`,
    scen: [['Bear', SC.bear.tp, '45.5x: growth slips back to 2-3%, margin -150 bp'], ['Base', V.tp, '52.5x Sep-28E'], ['Bull', SC.bull.tp, '74.5x: new range lifts like-for-like growth, margin +100 bp']],
  },
  risks: [
    'Margins keep falling as franchise, distribution and e-commerce outgrow company stores (lower gross margin per rupee).',
    'Raw-material and rupee inflation (management: "extremely volatile") outrun the 5-6% price increase.',
    'Volume stays flat: ASP-led growth leaves Bata exposed in the sub-₹1,000 segment to value brands.',
    'The new product range and sneaker push slip beyond H2FY27 or fail to sell at full price.',
    'Leadership change (new MD & CEO from Oct-2026) resets the plan or the cost base.',
    'Valuation: 52.5x Sep-28E is above every broker multiple we found at initiation (30-45x); a de-rating would cut the target faster than the earnings.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 3-Nov-2026 results and investor presentation, the 4-Nov-2026 earnings call, results-day news, and the 5-Nov closing price (Screener.in daily series). No post-results broker targets were found in public sources by that date.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`BATAINDIA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} (${r1(est.mgn * 100)}%) PAT ${r1(est.pat)} vs act ${act.rev} / ${act.ebitda} / ${act.pat}; EPS chg ${chg(0)} / ${chg(1)} / ${chg(2)}%`);

// Ajanta Pharma Q2FY27 results update (dated 2-Nov-2026, the trading day after the 30-Oct-2026 results and call).
// Writes data/raw/AJANTPHARM/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/AJANTPHARM.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js AJANTPHARM && node tools/authoring/AJANTPHARM.update-Q2FY27.js && node src/model.js AJANTPHARM
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AJANTPHARM', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AJANTPHARM.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`AJANTPHARM model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the close on 2-Nov-2026). Ajanta's own website refuses automated downloads (HTTP 406), so
// the presentation and call are cited as reported on results day; the call was held on 30-Oct-2026 (transcript later
// posted on the company site and filed with BSE).
const SRC = {
  call: { t: 'Ajanta Pharma Q2FY27 earnings call, 30-Oct-2026 (as summarised by CompoundingAI and Sovrenn, 30-Oct-2026)', url: 'https://compoundingai.in/market-news/ajantpharm-q2-fy27-earnings-call' },
  ppt: { t: 'Ajanta Pharma Q2FY27 investor presentation, 30-Oct-2026, as reported by Multibagg (30-Oct-2026)', url: 'https://www.multibagg.ai/market-pulse/articles/ajanta-q2-revenue-margin-expansion-ppt-cmvuq2yfa00172hnz3xi8bw7y' },
  cai: { t: 'CompoundingAI, Ajanta Pharma Q2 FY27 results analysis (30-Oct-2026)', url: 'https://compoundingai.in/market-news/ajantpharm-q2-fy27-results-analysis' },
  sov: { t: 'Sovrenn, Ajanta Pharma Q2 FY27 concall summary (30-Oct-2026, 21:11 IST)', url: 'https://www.sovrenn.com/knowledge/ajanta-pharma-q2-fy27-concall-high-single-digit-us-guidance-30-ebitda-margin-outlook' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily price series (2-Nov-2026 close ₹3,396.30)', url: 'https://www.screener.in/company/AJANTPHARM/consolidated/' },
  brk: { t: 'Post-results broker notes listed by Trendlyne: BOBCAPS Hold ₹3,898 (31-Oct-2026), ICICI Direct Buy ₹4,040 (1-Nov-2026)', url: 'https://trendlyne.com/research-reports/stock/' },
};

// GAM's implied Q2 estimate: the initiation's FY27E growth by market applied to the Q2FY26 base (India +17%,
// Asia +10%, Africa branded +20%, Africa institutional +15%), US +3% YoY (the initiation's stated Q2-Q4 path after
// Q1's +57%), other operating income flat; EBITDA margin 27.6% (FY27E); other income, depreciation and finance cost
// at a quarter of FY27E (₹74.9 / 185 / 13 cr); tax 26%; 12.49 cr shares.
const b = { india: 432, asia: 310, africa: 221, inst: 32, us: 343, oth: 16 };
const est = { india: b.india * 1.17, asia: b.asia * 1.10, africa: b.africa * 1.20, inst: b.inst * 1.15, us: b.us * 1.03, oth: b.oth };
est.rev = est.india + est.asia + est.africa + est.inst + est.us + est.oth;
est.ebitda = est.rev * 0.276; est.oi = 74.9 / 4;
est.pbt = est.ebitda + est.oi - 185 / 4 - 13 / 4; est.pat = est.pbt * 0.74; est.eps = est.pat / sh;
// Actuals: company adjusted EBITDA (before MTM hedge loss; FX nil in Q2), Screener P&L lines.
const act = { rev: 1794, ebitda: 543, oi: 37, pbt: 535, pat: 388, eps: 31.06, india: 504, asia: 366, africa: 312, inst: 116, us: 484 };
const q1 = { rev: 1626, ebitda: 454, oi: 71, pbt: 447, pat: 334, eps: 26.75, india: 509, asia: 255, africa: 295, inst: 71, us: 487 };
const q2fy26 = { rev: 1354, ebitda: 369, oi: 59, pbt: 341, pat: 260, eps: 20.83, ...b };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'India branded (₹ cr)', a: act.india, e: est.india, c: null, y: q2fy26.india, q: q1.india, f: 'n0' },
    { k: 'Asia branded (₹ cr)', a: act.asia, e: est.asia, c: null, y: q2fy26.asia, q: q1.asia, f: 'n0' },
    { k: 'Africa branded (₹ cr)', a: act.africa, e: est.africa, c: null, y: q2fy26.africa, q: q1.africa, f: 'n0' },
    { k: 'US generics (₹ cr)', a: act.us, e: est.us, c: null, y: q2fy26.us, q: q1.us, f: 'n0' },
    { k: 'Africa institutional (₹ cr)', a: act.inst, e: est.inst, c: null, y: q2fy26.inst, q: q1.inst, f: 'n0' },
    { k: 'Adj. EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'Adj. EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E growth by market on the Q2FY26 base (India +17%, Asia +10%, Africa +20%, institutional +15%; US +3% YoY as stated for Q2-Q4), adjusted EBITDA margin 27.6%, other income/depreciation/interest at a quarter of FY27E, tax 26%. Adjusted EBITDA is the company's (before mark-to-market hedge losses; FX was nil in Q2); Q2FY26 reported EBITDA was ₹328 cr. Q2FY26 US is implied from the reported +41%. No pre-results consensus poll was found.`,
  src: [SRC.ppt, SRC.cai, SRC.scr],
};

const ops = {
  verticals: [
    ['India branded generics', pc(act.india, q1.india), pc(act.india, b.india)],
    ['Asia branded generics', pc(act.asia, q1.asia), pc(act.asia, b.asia)],
    ['Africa branded generics', pc(act.africa, q1.africa), pc(act.africa, b.africa)],
    ['US generics', pc(act.us, q1.us), pc(act.us, b.us)],
    ['Africa institutional', pc(act.inst, q1.inst), pc(act.inst, b.inst)],
    ['Total revenue', pc(act.rev, q1.rev), pc(act.rev, q2fy26.rev)],
  ],
  geos: [
    ['H1: India branded (₹1,013 cr)', null, 20.5],
    ['H1: Asia branded (₹621 cr)', null, 1.1],
    ['H1: Africa branded (₹607 cr)', null, 35],
    ['H1: US generics (₹971 cr)', null, 48.7],
    ['H1: Africa institutional (₹187 cr)', null, 164],
    ['H1: Total (₹3,420 cr)', null, 28.8],
  ],
  kpis: [
    ['Gross margin (%)', '78.5', '79.8', 'H1 79.2%; guidance ~78% ±1pp'],
    ['Adj. EBITDA margin (%)', r1(mg(act)).toFixed(1), r1(mg(q1)).toFixed(1), 'H1 29.1%; FY27 guidance ~27% ±1pp (H2 ~26%)'],
    ['R&D (₹ cr / % of revenue)', '72 / 4.0', '–', 'Guided ~5% of revenue, stepping up in H2'],
    ['Effective tax rate (%)', '27.5', '25.2', 'H1 26.4%; FY27 guidance ~26.5%'],
    ['India: IQVIA MAT Sep-26 growth (%)', '17', '15', 'IPM +13%; rank 23 (from 24)'],
    ['US: ANDAs pending / launched in H1', '17 / 3', '–', '4 final approvals, 1 filing in H1; 5-7 filings planned'],
    ['H1 operating cash flow / FCF (₹ cr)', '750 / 490', '–', 'Net cash ₹576 cr; borrowings ₹104 cr (₹212 cr at Mar-26)'],
    ['Share price reaction (₹)', '3,396', '3,509', 'Close 2-Nov vs 30-Oct: (3.2%)'],
  ],
  src: [SRC.call, SRC.ppt, SRC.cai, SRC.sov, SRC.scr],
};

// The company site refuses automated downloads, so the transcript could not be read: the lines below are the
// results-day reports' renderings of what management said (quoted fragments as reported; the rest paraphrased).
const quotes = [
  ['Arvind Agrawal, CFO (as reported)', 'Agreed that FY27 guidance of ~27% EBITDA margin (±100 bp) implies about 26% in H2, with the US business "a little lower" as a limited-competition product meets new entrants and institutional sales "a little down".', 'call'],
  ['Management (as reported)', 'FY27 US growth guidance raised from mid-single digit to high-single digit; FY28 US guidance to come around Q4FY27 depending on approvals and launches.', 'call'],
  ['Management (as reported)', 'Asia guided to mid-teens growth for FY27 despite the weak Q1, with the shortfall pushed out of Q1 caught up in Q3-Q4; Africa branded high double digit, H2 slightly below H1 on a strong base.', 'sov'],
  ['Management (as reported)', 'On NLEM price control: "no immediate threat" until a specific product list and pricing are defined by the government.', 'sov'],
  ['Management (as reported)', 'Semaglutide (in-licensed) revenue to start trickling in from FY28 across Africa and MENA; it will be folded into annual guidance.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const G = A.businessLines.growth;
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
    ['Revenue growth (%)', [14.9, 10.6, 10.1], A.revenueGrowth.map(r1)],
    ['India branded growth (%)', [17, 14, 13], G.india],
    ['Asia branded growth (%)', [10, 13, 12], G.asia],
    ['Africa branded growth (%)', [20, 15, 14], G.africa],
    ['US generics growth, ₹ (%)', [14, 4, 4], G.us],
    ['Africa institutional growth (%)', [15, 0, 0], G.inst],
    ['Adj. EBITDA margin (%)', [27.6, 27.8, 28.0], A.ebitdaMargin],
    ['Tax rate (%)', [26, 26, 26], A.taxRate],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const epsCh = F.years.map((_, i) => r1((ne[i] / oe[i] - 1) * 100));
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'AJANTPHARM', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A blow-out quarter built on one-offs; guidance says H2 gives much of it back. Upgrade to HOLD on price, target barely moves',
  verdict: `A large beat: revenue ${pc(act.rev, est.rev)}% and PAT ${pc(act.pat, est.pat)}% above our path, led by the US, Africa institutional tenders and Asia catch-up. Management kept FY27 guidance (high-teens growth, ~27% margin), which implies a ~26% H2 margin. We raise FY27E EPS ${epsCh[0]}% but FY28-29E only ${epsCh[1]}% / ${epsCh[2]}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). The stock is 6% lower than at initiation: at ₹${n0(M.price.last)} it is ${Math.abs(r1(V.upside))}% ${V.upside >= 0 ? 'below' : 'above'} our target, so the rule moves us to ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${pc(act.rev, q2fy26.rev)}% YoY) vs our ₹${n0(est.rev)} cr. The beat is in the volatile lines: US generics ₹484 cr (+41%; one limited-competition product now facing entrants), Africa institutional ₹116 cr (+259%; tender timing) and Asia ₹366 cr (+18%, Q1 shipments caught up). India +16% and Africa branded +41% were solid.`,
    `Adjusted EBITDA ₹${n0(act.ebitda)} cr, ${r1(mg(act))}% margin (+${Math.round(mg(act) * 100 - mg(q2fy26) * 100)} bp YoY, our ${r1(mg(est))}%), on gross margin of 78.5% and operating leverage. PAT ₹${n0(act.pat)} cr (+49% YoY) despite a 27.5% tax rate and lower other income (no FX gain).`,
    'Guidance unchanged at high-teens revenue growth and ~27% ±1pp margin; US raised to high single digit. The CFO agreed this means ~26% in H2: the US and institutional business soften while R&D steps up.',
    `What changed: FY27E revenue +${pc(F.sales[0], old.sales[0])}% and EPS +${epsCh[0]}%, but we cut FY28E US (+2%) and institutional (-20%) growth as the one-offs reverse, so FY28-29E EPS barely move. The 30x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that Ajanta is a good franchise priced for it: branded generics compounding in the mid-teens, a US business that would fade after FY26 launches, and a margin capped near 27-28% by reinvestment. Q2 strengthens the first leg (India 1.3x the market on IQVIA, Africa branded +41%) and delays the second: the US grew 41% on a limited-competition product, which management says will not last.',
    `Most of the beat does not carry into FY28. Of the ₹${n0(act.rev - est.rev)} cr revenue beat versus our path, ~₹${n0(act.us - est.us + act.inst - est.inst)} cr came from US generics and Africa tenders, both flagged as non-recurring. We lift FY27E revenue to ₹${n0(F.sales[0])} cr (+${r1(A.revenueGrowth[0])}%, matching "high teens" guidance) with H2 US down ~9% YoY and H2 institutional at ₹77 cr, then grow the US only 2% in FY28E on the high base and take institutional down 20%.`,
    `Margin: H1 was 29.1%, but guidance implies ~26% in H2. We model 26.5% in H2, so 27.8% for FY27E (was 27.6%), and leave FY28-29E at 27.8% / 28.0%. Tax goes to 26.5% (guidance). Net: EPS ${epsCh.map(v => (v >= 0 ? '+' : '') + v + '%').join(' / ')} for FY27-29E. We still see no catalyst to re-rate Ajanta above its own 28x median forward P/E plus the sector premium.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-27E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 30x Sep-28E EPS (Ajanta's 27.8x median one-year-forward P/E since Apr-2021 times the pharma sector factor) and roll nothing forward: a month on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(V.upside)}% from the 2-Nov-2026 close of ₹${n0(M.price.last)}; the stock fell 3.2% on the day (from ₹3,509 on 30-Oct) and is 6% below the ₹${n0(prev.price)} initiation price, which is why the rating moves from SELL to HOLD with an unchanged target. Post-results broker targets are higher: BOBCAPS Hold ₹3,898, ICICI Direct Buy ₹4,040 (34x); the difference is FY28 (we assume the US and tender one-offs reverse) and the multiple. The DCF (₹${n0(dcf.value)}) remains well below the price.`,
    scen: [['Bear', SC.bear.tp, '25x: Asia stays disrupted, US prices fall with no new approvals, tenders shrink, margin 26%'], ['Base', V.tp, '30x Sep-28E'], ['Bull', SC.bull.tp, '33.5x: Asia rebounds to mid-teens, US launches land, semaglutide on time, margin 29%']],
  },
  risks: [
    'Upside: the US limited-competition product holds share longer, or new approvals (4 in H1, 17 pending) launch faster than we model.',
    'Upside: Africa institutional tenders stay elevated; we assume they fall 20% in FY28E.',
    'Downside: Asia (Middle East shipping, geopolitics) misses the H2 catch-up management expects.',
    'NLEM price control on cardiology/derma brands; the IQVIA cardiology data anomaly management says is being resolved.',
    'Emerging-market currencies and raw-material inflation; the US subsidiary\'s working capital (receivables) after a sharp H1 rise in US sales.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 30-Oct-2026 results, investor presentation and earnings call (as reported on results day; the company website refuses automated downloads), broker notes of 31-Oct and 1-Nov-2026, and the 2-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`AJANTPHARM Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${epsCh.join('/')}`);

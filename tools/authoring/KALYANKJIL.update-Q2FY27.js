// KALYANKJIL Q2FY27 results update (dated 11-Nov-2026, the trading day after the 10-Nov-2026 results; 10-Nov was an
// exchange holiday, Diwali Balipratipada). Writes data/raw/KALYANKJIL/research/updates/Q2FY27.json, read by public/update.html.
// New estimates, target and scenarios come from data/models/KALYANKJIL.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js KALYANKJIL && node tools/authoring/KALYANKJIL.update-Q2FY27.js && node src/model.js KALYANKJIL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'KALYANKJIL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'KALYANKJIL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-11';
if (M.meta.asOf !== DATE) throw new Error(`KALYANKJIL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 11-Nov-2026 close). The presentation is image-based (figures read from results-day
// reports of it); no transcript was on file by the update date, so call remarks are short quoted phrases from a same-day summary.
const SRC = {
  ppt: { t: 'Kalyan Jewellers Q2FY27 investor presentation, filed with BSE/NSE 10-Nov-2026 (22:25 IST)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=cd0ef82c-b2af-4c11-aaf4-298b31498014.pdf' },
  pptx: { t: 'Multibagg, "Kalyan India Q2 profit rises 62% amid demand and duty gain" (presentation figures), 10-Nov-2026', url: 'https://www.multibagg.ai/market-pulse/articles/kalyan-india-q2-profit-growth-ppt-cmway3loq005u2qo6bh0bfyw3' },
  fpj: { t: 'Free Press Journal, results report (unaudited results, board meeting 10-Nov-2026), 10-Nov-2026 18:49 IST', url: 'https://www.freepressjournal.in/business/kalyan-jewellers-q2-profit-surges-64-to-427-crore-revenue-climbs-31-to-10323-crore' },
  call: { t: 'Kalyan Jewellers Q2FY27 earnings call, 10-Nov-2026 (recording on the company site; summary by CompoundingAI, 11-Nov-2026)', url: 'https://compoundingai.in/market-news/kalyankjil-q2-fy27-earnings-call' },
  cons: { t: 'Zee Business pre-results poll, via Multibagg (10-Nov-2026)', url: 'https://www.multibagg.ai/market-pulse/articles/kalyan-jewellers-q2-revenue-growth-cmwanamol00222qo6qmhy95pt' },
  scr: { t: 'Screener.in quarterly results (consolidated; revenue incl. bullion) and daily closes', url: 'https://www.screener.in/company/KALYANKJIL/consolidated/' },
};

// GAM's implied Q2 estimate = the initiation's stated path (24-Oct-2026, after the 6-Oct business update): consolidated
// revenue +26% YoY on Q2FY26 (₹7,856 cr), at the FY27E consolidated EBITDA margin (₹2,747 / ₹42,926 cr = 6.4%, which
// includes the expected import-duty gain); other income, interest a quarter of FY27E (₹190 cr, ₹430 cr); depreciation ₹120 cr
// (Q1 ₹115 cr plus new stores); tax 25.2%.
const est = { rev: 7856 * 1.26 };
est.ebitda = est.rev * 2747 / 42926; est.pat = (est.ebitda + 190 / 4 - 430 / 4 - 120) * (1 - 0.252); est.eps = est.pat / sh;
// Actuals: Screener consolidated; one-offs from the presentation and call (adjusted = ex bullion, customs duty and exceptionals).
// Q2 one-offs: ~₹52 cr import-duty inventory gain (EBITDA), ₹73 cr gain on part-sale of an investment property (other income).
const act = { rev: 10323, adjRev: 9943, ebitda: 644, adjEbitda: 593, oi: 152, int: 109, pat: 427, adjPat: 333, eps: 4.14 };
const q1 = { rev: 10589, adjRev: 10008, ebitda: 633, adjEbitda: 633 - 41, oi: 56, int: 108, pat: 349, adjPat: null, eps: 3.38 };
const ly = { rev: 7856, adjRev: null, ebitda: 497, adjEbitda: null, oi: 51, int: 95, pat: 261, adjPat: null, eps: 2.52 };
const cons = { rev: 10246, ebitda: 614, pat: 340 };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue, reported (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue, adjusted (₹ cr)', a: act.adjRev, e: est.rev, c: null, y: null, q: q1.adjRev, f: 'n0', note: 'Ex bullion and customs duty' },
    { k: 'EBITDA, reported (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin, reported (%)', a: act.ebitda / act.rev * 100, e: est.ebitda / est.rev * 100, c: cons.ebitda / cons.rev * 100, y: ly.ebitda / ly.rev * 100, q: q1.ebitda / q1.rev * 100, f: 'pct', bp: true },
    { k: 'EBITDA excl. duty gain (₹ cr)', a: act.adjEbitda, e: null, c: null, y: null, q: q1.adjEbitda, f: 'n0' },
    { k: 'Other income (₹ cr)', a: act.oi, e: 190 / 4, c: null, y: ly.oi, q: q1.oi, f: 'n0', note: 'Q2 includes ₹73 cr property gain' },
    { k: 'PAT, reported (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'PAT, adjusted (₹ cr)', a: act.adjPat, e: est.pat, c: cons.pat, y: null, q: null, f: 'n0' },
    { k: 'EPS, reported (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarter implied by the initiation (revenue +26% YoY as in the 6-Oct business update, FY27E EBITDA margin 6.4%, other income and interest a quarter of FY27E, depreciation ₹120 cr, tax 25.2%). Adjusted figures are the company's: they remove bullion sales and customs duty from revenue, the ~₹52 cr import-duty inventory gain from EBITDA and the ₹73 cr investment-property gain from PAT. Q1FY27 EBITDA included a ₹41 cr duty gain. Consensus = Zee Business poll.`,
  src: [SRC.pptx, SRC.fpj, SRC.call, SRC.scr, SRC.cons],
};

// Segments and categories: rupee revenue growth (the page labels the columns "QoQ CC / YoY CC", from the TCS layout).
// India and its splits are ex-bullion (Q2 ₹8,701 cr; Q1 ₹8,503 cr, South ₹4,188 cr, non-South ₹4,315 cr).
const ops = {
  verticals: [['India, ex-bullion (₹8,701 cr)', r1((8700.7 / 8503.3 - 1) * 100), 27.2], ['India, incl. bullion (₹9,007 cr)', r1((9007 / 9025.5 - 1) * 100), 31.6], ['Middle East (₹961 cr)', r1((961.3 / 1320.1 - 1) * 100), 11.8], ['Candere (online + stores)', null, 64], ['Consolidated, reported', r1((10323 / 10589 - 1) * 100), 31.4]],
  geos: [['India South (₹3,883 cr)', r1((3882.5 / 4188 - 1) * 100), 23], ['India non-South (₹4,818 cr)', r1((4818.2 / 4315 - 1) * 100), 31], ['India gold (₹5,855 cr)', null, 28], ['India studded (₹2,692 cr)', null, 27]],
  kpis: [
    ['India same-store sales growth (%)', '~20', '28', 'South ~19, non-South ~21 (Q1: 30 / 27); gold-price inflation in single digits'],
    ['India EBITDA margin, reported / ex duty gain (%)', '6.3 / 5.7', '5.9 / 5.4', 'On ex-bullion revenue; EBITDA ₹549 cr incl. ~₹52 cr duty gain'],
    ['India PAT (₹ cr)', '424', '–', '+62% YoY; incl. the duty and property gains'],
    ['Middle East EBITDA / PAT (₹ cr)', '71 / 12', '90 / –', 'PAT down 19% YoY; stores flat at 38'],
    ['Studded share, India (%)', '30.9', '29.7', 'Q2FY26: 30.9%'],
    ['India showrooms (Kalyan)', '365', '354', '12 opened, 11 net; 246 franchise (FOCO); 300 a year ago'],
    ['Candere stores opened', '9', '–', 'Revenue +64% YoY'],
    ['Silver / platinum position (₹ cr)', '(8)', '–', 'Gain of ₹21 cr in Q2FY26: a ₹30 cr adverse swing'],
    ['Standalone gross debt (₹ cr)', '1,199', '–', 'All gold metal loans; other debt nil'],
  ],
  src: [SRC.pptx, SRC.call],
};

const quotes = [
  ['Management, Q2FY27 call', 'The Q2 performance was \'very satisfying\'; H1 is \'much better\' than the working target of at least 25% revenue growth for FY27, which is \'not a number guidance\'.', 'call'],
  ['Management, Q2FY27 call', 'Navratri and Dhanteras were \'very good\'; the post-Navratri weekends and the first 40 days of Q3 were \'excellent\', with visible volume growth despite a high base.', 'call'],
  ['Management, Q2FY27 call', 'Management is \'very confident\' of meeting the FY27 revenue growth target; the model assumes ~10% SSSG in Q4, against a ~60% growth base in Q4FY26.', 'call'],
  ['Management, Q2FY27 call', 'H2FY27 PBT margin should be better than H1 (H2 carries seasonally higher margins); Q2 PBT margin was stable YoY before one-offs.', 'call'],
  ['Management, Q2FY27 call', 'Non-gold-loan debt is nil; half of the property collateral has been released, one parcel sold for ~₹86 cr and ₹16 cr more is due in Q3. The rest is to be released \'very soon\'.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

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
    ['India revenue growth (%)', [21, 18, 17], [25, 17, 17]],
    ['Middle East revenue growth (%)', [17, 12, 10], [15, 12, 10]],
    ['India EBITDA margin (%)', [6.1, 6.0, 6.0], [6.1, 6.0, 6.0]],
    ['Other income (₹ cr)', [190, 170, 180], [300, 170, 180]],
  ],
};
const chg = i => r1((ne[i] / oe[i] - 1) * 100);

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside;
const rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'KALYANKJIL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-10', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Strong quarter, stronger stock: we raise FY27E EPS 9%, but at ₹664 the price runs ahead of 30x Sep-28E; downgrade to SELL',
  verdict: `Underlying in line, headline flattered: adjusted PAT ₹${n0(act.adjPat)} cr vs our ₹${n0(est.pat)} cr (reported ₹${n0(act.pat)} cr includes duty and property gains). We raise FY27E EPS ${chg(0)}% and FY28-29E ${chg(1)}% / ${chg(2)}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). The stock is up ${Math.round((M.price.last / prev.price - 1) * 100)}% since our initiation; at ₹${n0(M.price.last)} the target is ${Math.abs(Math.round(up))}% below: SELL (was HOLD).`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+31% YoY; adjusted ₹${n0(act.adjRev)} cr, +26%), in line with our path and the Zee Business poll. India +27% ex-bullion with ~20% same-store growth (non-South +31%, South +23%); Middle East only +12%, Candere +64%.`,
    `EBITDA ₹${n0(act.ebitda)} cr (6.2% margin) beat the poll by 5%, but ~₹52 cr was an import-duty inventory gain: before it, ₹${n0(act.adjEbitda)} cr (6.0% of adjusted revenue); management says PBT margin was stable YoY before one-offs. Adjusted PAT ₹${n0(act.adjPat)} cr (+28% YoY) is in line with our ₹${n0(est.pat)} cr; reported ₹${n0(act.pat)} cr adds a ₹73 cr property gain.`,
    'Management keeps "at least 25%" FY27 revenue growth as a working target (H1: +38%) and says the first 40 days of Q3 ran ahead of plan; 11 net India showrooms (365, 246 franchise); non-gold-loan debt is nil.',
    `What changed: FY27E revenue +${r1((F.sales[0] / old.sales[0] - 1) * 100)}% (India growth 25%, was 21%) and other income +₹110 cr; FY28-29E EPS +${chg(1)}% / +${chg(2)}% on the higher base. Method and multiple (30x Sep-28E P/E) unchanged. The rating moves to SELL only because the stock rose ${Math.round((M.price.last / prev.price - 1) * 100)}% in three weeks.`,
  ],
  results, ops, quotes,
  view: [
    `The quarter supports the initiation view that Kalyan is executing well (20% same-store growth, 12 openings, franchise-funded expansion, debt outside gold loans repaid), and it removes our concern that H2 would slow to ~12%: management says Q3 is running ahead of plan after a strong Navratri and Dhanteras. We now model India revenue +25% in FY27E (H2 ~+19%, was ~+13%). Management's "at least 25%" is on reported revenue, which H1 bullion sales flatter; on our ex-bullion basis consolidated growth is ~${Math.round((F.sales[0] / 35742 - 1) * 100)}%.`,
    'We do not raise margins. Before the duty gain, Q2 EBITDA margin was ~6.0% of adjusted revenue (6.3% reported a year ago), with India at ~5.7%: franchise stores share margin, the old-gold exchange share is high (42% vs ~30% historically) and the silver book swung against the company. We keep India EBITDA at 6.0-6.1% and the Middle East at 7%; the duty and property gains are one-offs (the property gain is in FY27E other income, now ₹300 cr).',
    `FY28E: we trim India growth to 17% (was 18%) because the FY27 base is inflated by gold prices; store additions (~20% a year) still carry growth. Net effect: EPS +${chg(0)}% / +${chg(1)}% / +${chg(2)}% for FY27-29E. The case against the stock is valuation, not the business: at ₹${n0(M.price.last)} it trades at ~${Math.round(M.price.last / pe.metric)}x our Sep-28E EPS, above the 30x we think a de-rated jewellery sector supports.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (30x Sep-28E EPS: Kalyan's 40x median one-year-forward P/E since 2023, cut by the sector's ~24% de-rating, set at initiation); three weeks on, only earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(up))}% below the 11-Nov-2026 close of ₹${n0(M.price.last)}. The stock rose 8.6% on 11-Nov (₹611 on 9-Nov; 10-Nov was a market holiday) and ${Math.round((M.price.last / prev.price - 1) * 100)}% since our initiation (₹${n0(prev.price)}). At 36x (our bull case) the stock would be worth ₹${n0(SC.bull.tp)}; the price already sits ${Math.round((M.price.last / V.tp - 1) * 100)}% above our base case.`,
    scen: [['Bear', SC.bear.tp, '24x: gold price falls, growth slows to low teens, India margin ~5.3%'], ['Base', V.tp, '30x Sep-28E'], ['Bull', SC.bull.tp, '36x: 25%+ growth persists, franchise roll-out 90+ stores a year, India margin ~6.7%']],
  },
  risks: [
    'Upside risk to our SELL: Q3 festive sales and FY28 store additions beat our path, or the market keeps paying more than 30x for growth.',
    'Gold price: a fall cuts value growth and causes inventory losses (Q1-Q2 profits benefited from duty gains); a sharp rise slows volumes.',
    'Margin: franchise (FOCO) dilution, a high old-gold exchange share and promotions keep India EBITDA below 6%.',
    'High base: Q4FY26 grew ~60-68%; management itself assumes only ~10% same-store growth in Q4FY27.',
    'Middle East: growth has slowed to ~12% with flat stores and falling PAT.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 11-Nov-2026: the 10-Nov-2026 results, investor presentation and earnings call, results-day reports, the Zee Business pre-results poll, and the 11-Nov closing price (Screener.in daily series). Estimates exclude the duty gain from FY28-29E; FY27E other income includes the property gain.',
  sources: [...Object.values(SRC)],
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`KALYANKJIL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} ebitda ${Math.round(est.ebitda)} pat ${Math.round(est.pat)} vs adj ${act.adjPat}; EPS chg ${chg(0)}/${chg(1)}/${chg(2)}`);

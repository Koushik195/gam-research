// Alembic Pharmaceuticals (APLLTD) Q2FY27 results update (dated 5-Nov-2026, the trading day after the 4-Nov-2026 results;
// March year-end: the AR FY26 and the Q2 balance sheet are "as at 31st March"). The results came out during market hours on
// 4-Nov (the stock hit its 20% upper circuit by 2:55 pm) and the call was held that evening. Writes
// data/raw/APLLTD/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come from
// data/models/APLLTD.json; the old estimates are the initiation's (history.json); the initiation's drivers come from the
// frozen copy (public/frozen/APLLTD.json).
// Usage: node src/model.js APLLTD && node tools/authoring/APLLTD.update-Q2FY27.js && node src/model.js APLLTD
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'APLLTD', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'APLLTD.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'APLLTD.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`APLLTD model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);
const sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) + '%';
// 5-Nov-2026 NSE close (Screener.in daily series). The engine's weekly series has no point between 30-Oct (₹797.85) and
// 8-Nov, and data/market/closes/2026-11-05.json does not carry APLLTD, so the update uses the actual close.
const PX = 893.5;
if (M.price.lastDate === DATE && Math.abs(M.price.last - PX) > 0.01) throw new Error(`engine close ${M.price.last} differs from ${PX}`);
const upside = (V.tp / PX - 1) * 100;

// Sources (all public by the close on 5-Nov-2026).
const SRC = {
  ppt: { t: 'Alembic Pharmaceuticals, Investor Presentation Q2 FY27 (filed with BSE/NSE, 4-Nov-2026): P&L, business split, balance sheet', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=f6ef52d7-552d-47ae-adce-c82ce091ad53.pdf' },
  call: { t: 'Alembic Pharmaceuticals Q2 & H1 FY27 earnings call, 4-Nov-2026, evening (transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=5991f5bd-f70d-4eb3-bd32-07b794edf376.pdf' },
  bt: { t: 'Business Today, 4-Nov-2026 14:55 IST: shares hit the 20% upper circuit (₹965) on the Q2 results', url: 'https://www.businesstoday.in/markets/stocks/story/alembic-pharmaceuticals-shares-hit-20-upper-circuit-on-strong-q2-earnings-565673-2026-11-04' },
  ipp: { t: 'Indian Pharma Post, 5-Nov-2026: Q2 PAT +81% to ₹335 cr on 36% revenue growth', url: 'https://www.indianpharmapost.com/news/alembic-pharmaceuticals-q2-pat-jumps-81-to-rs-335-crore-on-36-revenue-growth-22329' },
  univ: { t: 'Univest, Q2 FY27 results preview (updated 9-Sep-2026): no verified analyst estimate in the public domain', url: 'https://univest.in/blogs/alembic-pharmaceuticals-q2-results-fy27-preview-date-expectations' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit after R&D, before other income) and daily price series (4-Nov close ₹906.70, 5-Nov ₹893.50)', url: 'https://www.screener.in/company/APLLTD/consolidated/' },
};

// GAM's implied Q2 estimate = the initiation's stated path, business by business (assumptions.businessLines and _revenueWhy:
// "exclusivity ends Nov-2026, so Q2-Q4 need only ~+8% YoY" in the US). For each business, Q2-Q4 grow at the rate that takes
// Q1FY27 actual to the FY27E level: Q2 est = Q2FY26 x (FY27E - Q1FY27) / (FY26 - Q1FY26). EBITDA margin = what the rest of
// FY27E needed after Q1: (1,329 - 332) / (8,305 - 2,150); other income = FY27E / 4 (non-FX only, as at initiation);
// depreciation and finance cost = (FY27E - Q1) / 3; tax 22%; minorities ~nil.
const BL = FZ.research.assumptions.businessLines, FF = FZ.forecast.F, BK = ['india', 'us', 'exUs', 'api'];
const seg = {
  q1fy26: { india: 599, us: 523, exUs: 327, api: 261 }, q2fy26: { india: 639, us: 566, exUs: 392, api: 314 },
  q1: { india: 642, us: 778, exUs: 383, api: 346 }, act: { india: 725, us: 1003, exUs: 440, api: 436 },
  h1fy26: { india: 1238, us: 1089, exUs: 719, api: 575 }, h1: { india: 1367, us: 1781, exUs: 823, api: 782 },
};
const fy27Old = Object.fromEntries(BK.map(k => [k, BL.base[k] * (1 + BL.growth[k][0] / 100)]));
seg.est = Object.fromEntries(BK.map(k => [k, seg.q2fy26[k] * (fy27Old[k] - seg.q1[k]) / (BL.base[k] - seg.q1fy26[k])]));
const q2fy26 = { rev: 1910, ebitda: 316, oi: 8.33, int: 24, dep: 76, pbt: 224, pat: 185, eps: 9.40, gm: 73.0 };
const q1 = { rev: 2150, ebitda: 332, oi: 15.32, int: 28, dep: 98, pbt: 222, pat: 173, eps: 8.80, gm: 71.0 };
const act = { rev: 2603, ebitda: 562, oi: 15.11, int: 38, dep: 101, pbt: 438, tax: 104, pat: 335, eps: 17.05, gm: 73.7 };
const est = { rev: BK.reduce((s, k) => s + seg.est[k], 0) };
est.mg = (init.estimates.ebitda[0] - q1.ebitda) / (init.estimates.sales[0] - q1.rev);
est.ebitda = est.rev * est.mg; est.oi = FF.otherIncome[0] / 4; est.dep = (FF.dep[0] - q1.dep) / 3; est.int = (FF.interest[0] - 27.6) / 3;
est.pbt = est.ebitda + est.oi - est.dep - est.int; est.pat = est.pbt * (1 - FZ.research.assumptions.taxRate[0] / 100); est.eps = est.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'US (₹ cr)', a: seg.act.us, e: seg.est.us, c: null, y: seg.q2fy26.us, q: seg.q1.us, f: 'n0' },
    { k: 'Gross margin (%)', a: act.gm, e: null, c: null, y: q2fy26.gm, q: q1.gm, f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: est.mg * 100, c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0', note: 'Mostly exchange gains; our path counts only non-FX items' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to shareholders (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated, Screener basis (EBITDA after R&D, before other income; the company's 22.2% includes other income). GAM est. = the initiation's path for the quarter: each business grows in Q2-Q4 at the rate that takes Q1 to our FY27E (India +${r1(pc(fy27Old.india - seg.q1.india, BL.base.india - seg.q1fy26.india))}%, US +${r1(pc(fy27Old.us - seg.q1.us, BL.base.us - seg.q1fy26.us))}%, ex-US +${r1(pc(fy27Old.exUs - seg.q1.exUs, BL.base.exUs - seg.q1fy26.exUs))}%, API +${r1(pc(fy27Old.api - seg.q1.api, BL.base.api - seg.q1fy26.api))}% YoY), EBITDA margin ${r1(est.mg * 100)}% (what the rest of FY27E needed after Q1), other income a quarter of FY27E (non-FX), depreciation and finance cost a third of FY27E less Q1, tax 22%. No pre-results consensus was found (a 9-Sep-2026 preview found no analyst estimate in the public domain).`,
  src: [SRC.ppt, SRC.scr, SRC.ipp, SRC.univ],
};

// Operating metrics: revenue by business (presentation p.4-5; India split p.5) and the half-year view.
const ops = {
  verticalsHead: 'Q2FY27 revenue by business', geosHead: 'Half-year: H1FY27 vs H1FY26', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    [`India branded (₹${n0(seg.act.india)} cr)`, pc(seg.act.india, seg.q1.india), pc(seg.act.india, seg.q2fy26.india)],
    ['  of which specialty (₹379 cr)', null, pc(379, 323)],
    ['  of which acute (₹177 cr)', null, pc(177, 178)],
    ['  of which animal health (₹169 cr)', null, pc(169, 138)],
    [`US (₹${n0(seg.act.us)} cr)`, pc(seg.act.us, seg.q1.us), pc(seg.act.us, seg.q2fy26.us)],
    ['  base portfolio, without new launches (company)', null, 23],
    [`Ex-US (₹${n0(seg.act.exUs)} cr)`, pc(seg.act.exUs, seg.q1.exUs), pc(seg.act.exUs, seg.q2fy26.exUs)],
    [`API (₹${n0(seg.act.api)} cr)`, pc(seg.act.api, seg.q1.api), pc(seg.act.api, seg.q2fy26.api)],
    [`Total revenue (₹${n0(act.rev)} cr)`, pc(act.rev, q1.rev), pc(act.rev, q2fy26.rev)],
  ],
  geos: [
    [`India branded (₹${n0(seg.h1.india)} cr)`, null, pc(seg.h1.india, seg.h1fy26.india)],
    [`US (₹${n0(seg.h1.us)} cr)`, null, pc(seg.h1.us, seg.h1fy26.us)],
    [`Ex-US (₹${n0(seg.h1.exUs)} cr)`, null, pc(seg.h1.exUs, seg.h1fy26.exUs)],
    [`API (₹${n0(seg.h1.api)} cr)`, null, pc(seg.h1.api, seg.h1fy26.api)],
    ['Revenue (₹4,753 cr)', null, pc(4753, 3621)],
    [`EBITDA (₹${n0(q1.ebitda + act.ebitda)} cr, ${r1((q1.ebitda + act.ebitda) / 4753 * 100)}%)`, null, pc(q1.ebitda + act.ebitda, 281 + q2fy26.ebitda)],
    ['PAT to shareholders (₹508 cr)', null, pc(508, 339)],
  ],
  kpis: [
    ['Gross margin (%)', '73.7', '71.0', '73.0% in Q2FY26; guided range 70-75% (CFO)'],
    ['R&D, H1 (₹ cr)', '407', '332 (H1FY26)', '8.6% of H1 revenue; Q2 8% (Q2FY26 10%)'],
    ['EBITDA margin incl. other income, company (%)', '22.2', '16', '+520 bp YoY; ₹578 cr'],
    ['US launches', '3', '7 (Q1)', 'Cumulative 283 ANDA filings, 245 approvals (incl. 20 tentative), 188 products launched; 5 filings, 1 approval in Q2'],
    ['US branded (Alembic Therapeutics), % of US sales', '~3', '–', 'Four products incl. Pivya; 30-35 reps (target 40-45); breakeven expected by H1FY28'],
    ['India prescriptions, MAT Sep (mn)', '137.6', '133.2', 'IQVIA: 17th by prescriptions, 20th in the market (1.1% share); 5,800+ reps'],
    ['Effective tax rate (%)', r1(act.tax / act.pbt * 100).toFixed(1), '22.4', 'Normal 25% regime from FY27; cash tax ~18.75% with MAT credit'],
    ['Borrowings (₹ cr)', '1,490', '1,361 (Mar-26)', 'Net debt ₹1,236 cr (CFO), "improved sequentially"; cash ₹262 cr'],
    ['Trade receivables (₹ cr)', '1,896', '1,466 (Mar-26)', 'Longer collection on new US launches; to unwind over the next few quarters (CFO)'],
    ['Capex, H1 (₹ cr)', '~250', '–', 'FY27 guidance was ₹300-350 cr; "major capex cycle now behind us"'],
    ['Share price (₹)', '893.50', '906.70', 'Close 5-Nov vs 4-Nov; 4-Nov +12.9% from ₹802.80 (20% upper circuit, ₹965, intraday)'],
  ],
  src: [SRC.ppt, SRC.call, SRC.bt, SRC.scr],
};

const quotes = [
  ['Pranav Amin, Managing Director', 'So if you take the new launches out, so the base portfolio grew by 23% in the quarter.', 'call'],
  ['Pranav Amin, Managing Director', 'So bosutinib has done, yes, far higher than expectations ... we have exclusivity till end of November ... What happens after that, I don\'t know.', 'call'],
  ['Pranav Amin, Managing Director', 'We now expect the U.S. business to grow up to 40% Y-on-Y for the full year ... we are raising our FY27 consolidated revenue growth guidance to about 20% to 25% from the mid-teens indicated last quarter.', 'call'],
  ['Pranav Amin, Managing Director', 'I think it will be close to mid like about 10% to 12% kind of a growth definitely we can see next year if all these launches pan out well. [US, FY28]', 'call'],
  ['G. Krishnan, CFO', 'We guided for a 150 to 200 basis points dilution in the U.S. branded business. So I think that still holds. [Asked whether the full year should be a high-teens EBITDA margin: "Yes."]', 'call'],
  ['Pranav Amin, Managing Director', 'I believe that we will start breaking even ... by the end of this year or the first half of next year is when we\'ll break even. [US branded]', 'call'],
  ['Pranav Amin, Managing Director', 'So over the next couple of quarters, we should be at IPM or higher. [India]', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const OA = FZ.research.assumptions, old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OG = OA.businessLines.growth, NG = A.businessLines.growth;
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
    ['US growth (%)', OG.us, NG.us],
    ['India branded growth (%)', OG.india, NG.india],
    ['API growth (%)', OG.api, NG.api],
    ['Revenue growth (%)', OA.revenueGrowth.map(r1), A.revenueGrowth.map(r1)],
    ['Finance cost (₹ cr)', OA.interest, A.interest],
    ['Tax rate (%)', OA.taxRate, A.taxRate],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const epsCh = F.years.map((_, i) => r1((ne[i] / oe[i] - 1) * 100));
const h2 = { us: BL.base.us * (1 + NG.us[0] / 100) - seg.h1.us, rev: F.sales[0] - 4753, mg: (F.ebitda[0] - q1.ebitda - act.ebitda) / (F.sales[0] - 4753) * 100 };
const uw = Math.round(22 * pe.metric / 10) * 10;
const out = {
  symbol: 'APLLTD', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: PX, priceDate: DATE,
  rating: upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `US +77% and a 21.6% margin: PAT twice our path. FY27E EPS +${Math.round(epsCh[0])}%, FY28-29E +${Math.round(Math.min(epsCh[1], epsCh[2]))}%; target ₹${n0(V.tp)}, BUY retained`,
  verdict: `A large beat on our path: revenue ${sg(pc(act.rev, est.rev))}, EBITDA ${sg(pc(act.ebitda, est.ebitda))} and PAT ${sg(pc(act.pat, est.pat))}, led by Bosutinib and a US base business up 23%. We raise FY27E EPS by ${Math.round(epsCh[0])}% and FY28-29E by ${Math.round(epsCh[1]) === Math.round(epsCh[2]) ? `~${Math.round(epsCh[1])}` : `${Math.round(epsCh[1])}-${Math.round(epsCh[2])}`}%, and the target by ${Math.round((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; at ₹${PX.toFixed(2)} the stock offers ${Math.round(upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr, ${sg(pc(act.rev, q2fy26.rev))} YoY and ${sg(pc(act.rev, q1.rev))} QoQ, against ₹${n0(est.rev)} cr on our path. Every business grew double digits: US ₹${n0(seg.act.us)} cr (${sg(pc(seg.act.us, seg.q2fy26.us))}; base portfolio without new launches +23%, plus a full quarter of Bosutinib's 180-day exclusivity), API ${sg(pc(seg.act.api, seg.q2fy26.api))} (including CMO deliveries), India ${sg(pc(seg.act.india, seg.q2fy26.india))} (specialty +17%, animal health +23%, acute flat), ex-US ${sg(pc(seg.act.exUs, seg.q2fy26.exUs))}.`,
    `EBITDA ₹${n0(act.ebitda)} cr (${sg(pc(act.ebitda, q2fy26.ebitda))} YoY), margin ${r1(mg(act))}% (Q1 ${r1(mg(q1))}%, our path ${r1(est.mg * 100)}%) on a 73.7% gross margin and R&D down to 8% of sales, while absorbing the US branded launch. PAT to shareholders ₹${act.pat} cr (${sg(pc(act.pat, q2fy26.pat))} YoY), EPS ₹${act.eps}, about twice our ₹${r1(est.eps)}.`,
    `Guidance raised: FY27 revenue +20-25% (was mid-teens), US "up to 40%", API "at least high teens"; India at market growth within two to three quarters. US branded (~3% of US sales) to break even by H1FY28. DifGen deal: 20+ complex generics (US reference market ~US$5 bn) from FY28. Bosutinib's exclusivity ends in November.`,
    `What changed: FY27E revenue ${sg(pc(F.sales[0], old.sales[0]))} (US +45%, was +18%) and EBITDA margin 18.0% (was 16.0%); FY28E US flat as Bosutinib drops out (was +5%) and margins +50 bp. EPS ${epsCh.map(sg).join(' / ')} for FY27-29E. The 27.5x Sep-28E P/E is unchanged; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}).`,
  ],
  results, ops, quotes,
};
Object.assign(out, {
  view: [
    `At initiation the case was a slow margin recovery (15% toward 17-18%) on fuller plants, with the US after Bosutinib as our main doubt; we modelled US sales falling back to ~₹${n0(seg.est.us)} cr a quarter from Q2. Q2 says we were too cautious on the near term: the US did ₹${n0(seg.act.us)} cr, and the base business without new launches grew 23% (rupee included). India returned to double digits (+14%, from +7% in Q1), and operating leverage showed up at once (margin ${r1(mg(act))}%). The doubt is unchanged, only pushed out: Alembic does not disclose Bosutinib's sales, its exclusivity ends in November, and H2 will show how much of Q2 was one product.`,
    `Revenue: FY27E ₹${n0(F.sales[0])} cr (+${r1(A.revenueGrowth[0])}%, was ₹${n0(old.sales[0])} cr; guidance +20-25%): India +11%, US +45%, ex-US +15%, API +20%. Our US is above the "up to 40%": that would need H2 US at +17% YoY, below the base business's own growth. We have H2 at ₹${n0(h2.us)} cr (+27% YoY, ~₹${n0(h2.us / 2)} cr a quarter against ₹${n0(seg.act.us)} cr in Q2): the base at Q2's pace and little from Bosutinib after November. FY28E: US flat (management: ~10-12% "if all these launches pan out"), as launches (30 in 18 months, a quarter first-to-file or shared day-1), DifGen and the branded products replace Bosutinib; revenue ₹${n0(F.sales[1])} cr (+${r1(A.revenueGrowth[1])}%), FY29E ₹${n0(F.sales[2])} cr.`,
    `Margins and below the line: FY27E EBITDA margin 18.0% (H2 ${r1(h2.mg)}%, between Q1 and Q2 as Bosutinib fades), at the low end of the CFO's "high teens". FY28E 17.5% (was 17.0%): no Bosutinib, but US branded at breakeven (+150-200 bp) and fuller plants; FY29E 18.3%, still short of the ~20% management talks of. Finance cost rises to ₹130 cr in FY27E (Q2 ₹38 cr; receivables up ₹430 cr in H1), tax moves to 25% by FY29E, and FY27E other income keeps H1's ₹30 cr of booked exchange gains. Net: EPS ${epsCh.map(sg).join(' / ')}. FY28E EPS (₹${r1(ne[1])}) barely clears FY27E (₹${r1(ne[0])}): the Bosutinib year is a high base.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x trailing EBITDA at Sep-27, less net debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 27.5x Sep-28E EPS, Alembic's 25.3x median one-year-forward P/E since Apr-2021 times the pharma sector factor of 1.082. Five weeks on we roll nothing forward: only the earnings change (Sep-28E EPS ₹${r1(pe.metric)}, was ₹43.4). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(upside)}% above the 5-Nov-2026 close of ₹${PX.toFixed(2)}; the stock rose 12.9% on results day and is ${Math.round(pc(PX, prev.price))}% above its initiation price (₹${prev.price}). The initiation's flags stand: the target was above every broker (₹836-1,078), and the value we would underwrite (22x, the bear multiple) is now ~₹${n0(uw)}, still ${Math.round(pc(uw, PX))}% above the price. The DCF (₹${n0(dcf.value)}) sits below the price.`,
    scen: [['Bear', SC.bear.tp, '22x: the US falls back after Bosutinib, Pivya keeps losing money, an FDA setback delays launches'], ['Base', V.tp, '27.5x Sep-28E'], ['Bull', SC.bull.tp, '31.5x: launches and DifGen keep the US growing, India at market, margin to ~20%']],
  },
  risks: [
    `Bosutinib: exclusivity ends in November and its sales are undisclosed; US sales could fall below our ~₹${n0(h2.us / 2)} cr a quarter in H2.`,
    'US generics: price erosion on the base (Q2\'s +23% includes a weaker rupee); the 30 launches and DifGen\'s products may slip or face more competition.',
    'US branded: Pivya\'s ramp is a "J-curve"; if breakeven slips past H1FY28, the 150-200 bp drag stays in FY28.',
    'Working capital and debt: receivables rose ₹430 cr in H1 and finance cost to ₹38 cr a quarter; the unwind is a promise.',
    'FDA: an adverse inspection at Panelav, Karkhadi or Jarod would delay launches. Valuation: target above every broker at initiation; DCF below the price.',
  ],
  estimates,
  keyFinNote: 'Consolidated; PAT and EPS to shareholders. FY26 reported EPS includes a ₹101 cr one-time tax credit and ₹67 cr of exceptional charges (labour codes, Sikkim plant).',
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 Q2FY27 investor presentation (P&L, business split, balance sheet), the earnings call held on the evening of 4-Nov-2026 (transcript filed later), results-day reports, and the 5-Nov closing price (Screener.in daily series). No pre-results consensus was found; broker notes and FDA approvals dated after 5-Nov are not used.',
  sources: Object.values(SRC),
});
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`APLLTD Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${epsCh.join('/')}; old EPS ${oe.map(r1).join('/')} new ${ne.map(r1).join('/')}; H2 US ${Math.round(h2.us)} H2 mg ${r1(h2.mg)}`);

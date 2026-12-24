// PVR INOX Q2FY27 (Jul-Sep 2026; March year-end) results update, dated Thursday 29-Oct-2026. The board approved the results
// on Wednesday 28-Oct-2026 during market hours (results-day coverage from ~16:00 IST; the earnings call was held the same
// day). 29-Oct-2026 is the next trading day; close ₹1,490.30 (NSE bhavcopy, ClsPric). The engine's price for 29-Oct is the
// weekly 23-Oct point because no exchange-close file holds PVRINOX, so price and upside here use CLOSE.
// Writes data/raw/PVRINOX/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/PVRINOX.json; the old (initiation) figures from the frozen initiation model public/frozen/PVRINOX.json and
// history.json. Usage: node src/model.js PVRINOX && node tools/authoring/PVRINOX.update-Q2FY27.js && node src/model.js PVRINOX
// tools/authoring/PVRINOX.js exits without writing once assumptions.asOf has moved past 30-Sep-2026 (frozen initiation text).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'PVRINOX';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F, A0 = M0.forecast.assumptions, V0 = M0.forecast.dcf;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const CLOSE = 1490.30, PREV_CLOSE = 1445.30, PRE_CLOSE = 1464.00; // 29-Oct, 28-Oct and 27-Oct-2026 closes, NSE bhavcopy (ClsPric)
const onFile = M.price.lastDate === DATE && Math.abs(M.price.last - CLOSE) < 0.005;
if (!onFile) console.warn(`WARNING: model price is ₹${M.price.last} on ${M.price.lastDate}, not the ${DATE} close ₹${CLOSE}; the update uses ₹${CLOSE}.`);
const price = CLOSE, upside = (V.tp / price - 1) * 100;
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);
const sg = v => `${v < 0 ? '−' : '+'}${Math.abs(r1(v)).toFixed(1)}%`;
const sep = a => (a[1] + a[2]) / 2;
const CLOSE_TXT = CLOSE.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const SRC = {
  pr: { t: 'PVR INOX Q2FY27 press release (Ind AS 116-adjusted figures; MD Ajay Bijli), 28-Oct-2026, as carried by Equity Bulls (28-Oct-2026, 15:59 IST)', url: 'https://www.equitybulls.com/news/377940' },
  call: { t: 'PVR INOX Q2FY27 earnings call, 28-Oct-2026 (hosted by ICICI Securities; transcript filed with NSE later)', url: 'https://nsearchives.nseindia.com/corporate/PVRINOXLTD_03112026181747_PVRINOXEarningsCallTranscript28102026.pdf' },
  ups: { t: 'Upstox, 28-Oct-2026 16:08 IST: reported consolidated results (revenue, EBITDA ₹769 cr at 36.54%, Q2FY26 EBITDA ₹615 cr) and the results-day price move', url: 'https://upstox.com/news/market-news/earnings/pvr-inox-q2-results-profit-rallies-149-yo-y-to-263-crore-on-movie-exhibition-revenue-gains-key-things-to-know/article-202556/' },
  inc: { t: 'InCred Money, 28-Oct-2026: reported results (revenue ₹21,051 mn, PBT ₹3,508 mn, PAT from continuing operations ₹2,631 mn; Q2FY26 ₹17,996 mn / ₹1,451 mn / ₹1,082 mn; Q1FY27 PBT ₹757 mn)', url: 'https://www.incredmoney.com/blog/?p=15346' },
  itv: { t: 'Indian Television, 28-Oct-2026: Ind AS 116-adjusted total income ₹2,133 cr (₹1,819 cr), other income ₹28 cr (+44.5%), EBITDA ₹475 cr (₹330 cr), PAT ₹273 cr (₹130 cr), admissions, ATP, SPH, screens, gross debt ₹501 cr', url: 'https://indiantelevision.com/mam/pvr-inox-posts-its-biggest-quarter-ever-as-net-profit-more-than-doubles/' },
  bmi: { t: 'Best Media Info, 29-Oct-2026 13:51 IST: revenue lines from the investor presentation (tickets, F&B, advertising, convenience fees)', url: 'https://bestmediainfo.com/mediainfo/mediainfo-marketing/pvr-inox-q2-ad-revenue-up-43-to-rs-131-crore-12763825' },
  plp: { t: 'Prabhudas Lilladher, Media Jul-Sep 2026 earnings preview, 8-Oct-2026 (PVR INOX Q2FY27E: sales ₹20,690 mn, EBITDA ₹7,578 mn, pre-Ind AS margin 21.1%, PAT ₹2,091 mn, 46.0 mn admissions, ATP ₹293, SPH ₹150)', url: 'https://plindia.com/ResReport/Media-8-10-26-PL.pdf' },
  isec: { t: 'ICICI Securities Q2FY27 estimate (PAT ₹2,261 mn), via Multibagg results preview, 28-Oct-2026', url: 'https://www.multibagg.ai/market-pulse/articles/pvr-inox-q2-results-fy27-cmvrvmsh800542lpuu8fd0pcb' },
  scr: { t: 'Screener.in quarterly results (consolidated: other income ₹34.2 cr, finance cost ~₹156 cr, depreciation ~₹296 cr)', url: 'https://www.screener.in/company/PVRINOX/consolidated/' },
  nse: { t: 'NSE bhavcopy, 29-Oct-2026 (PVRINOX close ₹1,490.30; 28-Oct ₹1,445.30; 27-Oct ₹1,464.00)', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261029_F_0000.csv.zip' },
};

// GAM's implied Q2FY27 estimate. The initiation (30-Sep-2026) already had Q1FY27, so the quarter's path is the FY27E remainder
// (FY27E less Q1 actual) split on last year's seasonality: Q2FY26's share of Q2-Q4FY26 on continuing operations (FY26 less
// Q1FY26; Q2FY26 restated without Zea Maize: revenue ₹1,799.6 cr, EBITDA before Ind AS 116 and other income ₹310.6 cr).
// Reported EBITDA adds a third of the FY27E remainder of the Ind AS 116 rent line; below EBITDA, a third of the FY27E remainder
// of other income, depreciation and finance cost; tax 25.2%. EPS on Q2's weighted share count (9.806 cr: the buyback of
// 20.69 lakh shares settled on 24-Sep-2026).
const Q = k => SG.quarterly.find(r => r.q === k), q1 = Q('Q1FY27'), Q1 = CO.q1fy27, f26 = SG.annual.find(r => r.fy === 'FY26');
const q2p = { rev: 1799.6, pre: 330.0 - (1819 - 1799.6), rep: 615, pbt: 145.1, pat: 108.2, eps: 108.2 / 9.82, adm: 44.5, atp: 262, sph: 134 };
const q1p = { rev: 1449.6, pre: Q1.ebitdaPreQ1FY26 };
const shRev = q2p.rev / (f26.revenue - q1p.rev), shPre = q2p.pre / (f26.preEbitda - q1p.pre), WSH = 9.806;
const rent0 = F0.unalloc[0], pre0 = F0.seg.cinema.adjEbitda[0];
const est = { rev: (F0.sales[0] - q1.cinRev) * shRev, pre: (pre0 - Q1.ebitdaPre) * shPre };
est.rep = est.pre + (rent0 - Q1.indAsExpenseImpact) / 3;
est.pbt = est.rep + (F0.otherIncome[0] - 26.1) / 3 - (F0.dep[0] - Q1.depreciation) / 3 - (F0.interest[0] - Q1.financeCost) / 3;
est.pat = est.pbt * (1 - A0.taxRate[0] / 100); est.eps = est.pat / WSH;
// Q2FY27 actual: revenue ₹2,105.1 cr (filing); EBITDA before Ind AS 116 and other income = the company's ₹475.2 cr less ₹28 cr of
// other income; reported EBITDA = 36.54% of revenue; PBT ₹350.8 cr; PAT (continuing, owners) ₹263.1 cr; EPS on 9.806 cr shares.
const act = { rev: 2105.1, pre: 475.2 - 28.0, rep: 2105.1 * 0.3654, pbt: 350.8, pat: 263.1, adm: 46.3, atp: 298, sph: 153 };
act.eps = act.pat / WSH;
const qq = { rev: q1.cinRev, pre: Q1.ebitdaPre, rep: Q1.ebitdaReportedInclOI - 26.1, pbt: 75.7, pat: Q1.pat, eps: Q1.eps, adm: Q1.admitsMn, atp: Q1.atp, sph: Q1.sph };
const cons = { rev: 2069.0, rep: 757.8, preM: 21.1, pbt: 278.8, pat: 209.1, adm: 46.0, atp: 293, sph: 150 }; // PL preview (8-Oct)
cons.pre = cons.rev * cons.preM / 100;
const mg = (o, k = 'pre') => o[k] / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Street (PL)', 'Var. vs street', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: q2p.rev, q: qq.rev, f: 'n0' },
    { k: 'Admissions (mn)', a: act.adm, e: null, c: cons.adm, y: q2p.adm, q: qq.adm, f: 'n1' },
    { k: 'Average ticket price (₹)', a: act.atp, e: null, c: cons.atp, y: q2p.atp, q: qq.atp, f: 'n0' },
    { k: 'Spend per head (₹)', a: act.sph, e: null, c: cons.sph, y: q2p.sph, q: qq.sph, f: 'n0' },
    { k: 'EBITDA before Ind AS 116 (₹ cr)', a: act.pre, e: est.pre, c: cons.pre, y: q2p.pre, q: qq.pre, f: 'n0' },
    { k: 'EBITDA margin before Ind AS 116 (%)', a: mg(act), e: mg(est), c: cons.preM, y: mg(q2p), q: mg(qq), f: 'pct', bp: true },
    { k: 'EBITDA, reported (₹ cr)', a: act.rep, e: est.rep, c: cons.rep, y: q2p.rep, q: qq.rep, f: 'n0' },
    { k: 'Profit before tax (₹ cr)', a: act.pbt, e: est.pbt, c: cons.pbt, y: q2p.pbt, q: qq.pbt, f: 'n0' },
    { k: 'PAT, continuing (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: q2p.pat, q: qq.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2p.eps, q: qq.eps, f: 'n2' },
  ],
  note: `Consolidated; Q2FY26 restated for continuing operations (Zea Maize / 4700BC sold in FY26). EBITDA before Ind AS 116 is also before other income (our model's basis; the company's ₹475 cr includes ₹28 cr of other income). GAM est. = the initiation's FY27E less Q1 actual, split on Q2FY26's share of Q2-Q4FY26 (revenue ${r1(shRev * 100)}%, EBITDA before Ind AS 116 ${r1(shPre * 100)}%); a third of the FY27E remainder of rent, other income, depreciation and finance cost; tax 25.2%. Street = PL's 8-Oct preview (ICICI Securities expected PAT of ₹226 cr). EPS on the Q2 weighted share count (9.806 cr); Q2FY26 PAT and EPS before the loss of the discontinued business.`,
  src: [SRC.pr, SRC.inc, SRC.ups, SRC.itv, SRC.plp, SRC.isec, SRC.scr],
};
// Operating metrics: revenue lines (presentation, via Best Media Info; other operating income = revenue less the four lines),
// footfall metrics (press release) and the Ind AS 116 rent line (reported EBITDA less EBITDA before Ind AS 116).
const L = { t: 1160.4, f: 668.2, a: 131.0, c: 84.5 }; L.o = act.rev - L.t - L.f - L.a - L.c;
const Ly = { t: 983.4, f: 564.8, a: 125.6, c: 67.6 }; Ly.o = q2p.rev - Ly.t - Ly.f - Ly.a - Ly.c;
const rentQ = act.rep - act.pre, rentY = q2p.rep - q2p.pre;
const ops = {
  verticalsHead: 'Revenue lines', geosHead: 'Footfall, screens and EBITDA', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    [`Tickets (₹${n0(L.t)} cr)`, pc(L.t, Q1.split.tickets), pc(L.t, Ly.t)],
    [`Food & beverages (₹${n0(L.f)} cr)`, pc(L.f, Q1.split.fnb), pc(L.f, Ly.f)],
    [`Advertising (₹${n0(L.a)} cr)`, pc(L.a, Q1.split.ads), pc(L.a, Ly.a)],
    [`Convenience fees (₹${r1(L.c)} cr)`, pc(L.c, Q1.split.convenience), pc(L.c, Ly.c)],
    [`Other operating income (~₹${n0(L.o)} cr)`, pc(L.o, Q1.split.otherOperating), pc(L.o, Ly.o)],
    [`Revenue (₹${n0(act.rev)} cr)`, pc(act.rev, qq.rev), pc(act.rev, q2p.rev)],
    ['Other income before Ind AS 116 (₹28 cr)', pc(28, Q1.split.otherIncomePre), 44.5],
  ],
  geos: [
    [`Admissions (${act.adm} mn)`, pc(act.adm, qq.adm), pc(act.adm, q2p.adm)],
    [`Average ticket price (₹${act.atp})`, pc(act.atp, qq.atp), pc(act.atp, q2p.atp)],
    [`Spend per head (₹${act.sph})`, pc(act.sph, qq.sph), pc(act.sph, q2p.sph)],
    ['Screens (1,797)', pc(1797, Q1.screens), pc(1797, 1757)],
    ['Industry box office (₹4,433 cr)', null, 23.0],
    [`EBITDA before Ind AS 116 (₹${n0(act.pre)} cr)`, pc(act.pre, qq.pre), pc(act.pre, q2p.pre)],
    [`Ind AS 116 rent line (₹${n0(rentQ)} cr)`, pc(rentQ, Q1.indAsExpenseImpact), pc(rentQ, rentY)],
  ],
  kpis: [
    ['Occupancy (%)', '30.4', '25.3', 'Q2FY26 28.7%; the industry\'s best quarter (₹4,433 cr, +23%), English films ₹1,024 cr (+87%)'],
    ['EBITDA margin before Ind AS 116 (%)', r1(mg(act)).toFixed(1), r1(mg(qq)).toFixed(1), `Q2FY26 ${r1(mg(q2p)).toFixed(1)}%; company basis (with other income) 22.3% vs 18.1%; 17-18% before Covid`],
    ['Reported EBITDA margin (%)', '36.5', r1(mg(qq, 'rep')).toFixed(1), 'After Ind AS 116 (rent out of expenses)'],
    ['Net cash before leases (₹ cr)', '141', '81', 'After the ₹300 cr buyback (Sep-2026); gross debt ₹501 cr (Mar-2026 ₹759 cr); H1 FCF ₹604 cr'],
    ['Screens opened / closed', '24 / 6', '0 / 19', 'FY27: 90-100 gross openings, mostly in H2 and capital-light; 150-175 a year from FY28 (call)'],
    ['Capex (₹ cr)', 'H1 132', '–', 'FY27 guide cut to ₹300-320 cr (was ~₹350 cr); FY28 more than ₹350 cr'],
    ['Depreciation (₹ cr)', '~296', '314.5', 'Useful lives of projectors and IT equipment extended: ₹35-40 cr a year lower'],
    ['Other income (₹ cr)', '34.2', '26.1', 'Includes ~₹7 cr one-off (provision reversals, interest on tax refunds)'],
    ['ROCE, trailing 12 months (%)', '16.5', '–', 'FY26 10.2%; pre-Covid benchmark ~13%'],
    ['Capital allocation', 'New policy', '–', '~30% of annual surplus cash flow to shareholders; net debt/EBITDA within 0.5x after any payout'],
  ],
  src: [SRC.bmi, SRC.pr, SRC.itv, SRC.call, SRC.scr],
};

const quotes = [
  ['Ajay Bijli, Managing Director', 'This is also our best ever quarter for revenue, EBITDA and PAT.', 'call'],
  ['Ajay Bijli, Managing Director', 'Our EBITDA margin was 22.3% this quarter and 18.7% for the first half against 17% to 18% before COVID at higher occupancy levels.', 'call'],
  ['Gautam Dutta, CEO', 'we expect that the first half performance will continue. Very hard to say that how consumer and audience response will be there', 'call'],
  ['Kamal Gianchandani, Chief Business Planning & Strategy', 'So I mean, 150, 175 is a number that we could achieve from next fiscal every year, could be even more.', 'call'],
  ['Gaurav Sharma, CFO', 'So in quarters or periods when the revenue numbers are high, occupancy levels are stronger, there is an element of revenue share which kicks in.', 'call'],
  ['Gaurav Sharma, CFO', 'Accordingly, the useful life has been increased and the depreciation, therefore, is now lower between INR35 crores to INR40 crores a year.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));
// Change in estimates: old = frozen initiation model, new = this build.
const pre = f => f.seg.cinema.adjEbitda, pm = f => pre(f).map((v, i) => v / f.sales[i] * 100);
const BL0 = A0.businessLines, BL = A.businessLines;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: F0.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA before Ind AS 116 (₹ cr)', old: pre(F0), neu: pre(F), f: 'n0' },
    { k: 'EBITDA margin before Ind AS 116 (%)', old: pm(F0), neu: pm(F), f: 'pct', bp: true },
    { k: 'EBITDA, reported (₹ cr)', old: F0.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'PAT (₹ cr)', old: F0.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: F0.eps, neu: F.eps, f: 'n1' },
  ],
  drivers: [
    ['Admissions growth (%)', BL0.admitsGrowth, BL.admitsGrowth],
    ['Average ticket price growth (%)', BL0.atpGrowth, BL.atpGrowth],
    ['Spend per head growth (%)', BL0.sphGrowth, BL.sphGrowth],
    ['Advertising growth (%)', BL0.adsGrowth, BL.adsGrowth],
    ['Fixed costs growth (%)', A0.costBuild.fixedGrowth, A.costBuild.fixedGrowth],
    ['Cash capex (₹ cr)', A0.capexBuild.cash, A.capexBuild.cash],
    ['Depreciation (₹ cr)', F0.dep.map(Math.round), F.dep.map(Math.round)],
  ],
};

const P = V.sotp.parts, P0 = V0.sotp.parts, mth = k => V.blend.methods.find(m => m.key === k), ev = mth('ev'), dcf = mth('dcf');
const ebSep = P[0].metric, ebSep0 = P0[0].metric, netCashSep = P[1].value + P[2].value, mcap = price * F.shares;
const chgEps = F.eps.map((v, i) => (v / F0.eps[i] - 1) * 100), chgPre = pre(F).map((v, i) => (v / pre(F0)[i] - 1) * 100);
const evSep = (mcap - netCashSep) / ebSep, evFy28 = (mcap - 140.7) / pre(F)[1], sinceInit = pc(CLOSE, prev.price);
const h2 = { rev: F.sales[0] - qq.rev - act.rev, pre: pre(F)[0] - qq.pre - act.pre, revP: f26.revenue - q1p.rev - q2p.rev, preP: f26.preEbitda - q1p.pre - q2p.pre };
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Best quarter ever: EBITDA before Ind AS 116 +44% at a 21% margin. Estimates up ~10%, target ₹${n0(V.tp)}; the stock has run further: ${rating}`,
  verdict: `A clear beat. Revenue was ${pc(act.rev, est.rev).toFixed(1)}% above our path and EBITDA before Ind AS 116 ${pc(act.pre, est.pre).toFixed(1)}% above it (margin ${mg(act).toFixed(1)}% vs our ${mg(est).toFixed(1)}%), in line with the street's ${cons.preM}%. We raise FY27-29E EBITDA before Ind AS 116 by ${chgPre.map(v => Math.round(v)).join('% / ')}% and EPS by ${chgEps.map(v => Math.round(v)).join('% / ')}%; the target rises ${Math.round(pc(V.tp, prev.tp))}% to ₹${n0(V.tp)} on the unchanged 8x Sep-28E multiple. The stock is up ${Math.round(sinceInit)}% since our initiation, to ₹${CLOSE_TXT}: ${Math.abs(Math.round(upside))}% downside, ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr, ${sg(pc(act.rev, q2p.rev))} YoY (continuing) and ${pc(act.rev, est.rev).toFixed(1)}% above our path (${pc(act.rev, cons.rev).toFixed(1)}% above PL's preview). Admissions ${act.adm} mn (+${pc(act.adm, q2p.adm).toFixed(0)}%, occupancy 30.4% vs 28.7%) were as expected; price did the rest: ATP ₹${act.atp} and SPH ₹${act.sph}, both +14%, on a Hollywood- and IMAX-heavy slate (Spider-Man: Brand New Day ₹608 cr, The Odyssey ₹233 cr) and the industry's best quarter (₹4,433 cr, +23%).`,
    `EBITDA before Ind AS 116 ₹${n0(act.pre)} cr (+${Math.round(pc(act.pre, q2p.pre))}%), margin ${mg(act).toFixed(1)}% (+${Math.round((mg(act) - mg(q2p)) * 100)} bp YoY) against our ${mg(est).toFixed(1)}%: operating leverage, with H1 costs other than film hire and food up only ~5%. PAT ₹${act.pat} cr (+${Math.round(pc(act.pat, q2p.pat))}%) was ${Math.round(pc(act.pat, est.pat))}% above our path and ${Math.round(pc(act.pat, cons.pat))}% above PL's, helped by lower depreciation (useful lives extended: ₹35-40 cr a year) and ~₹7 cr of one-off other income.`,
    `Soft spots: advertising grew only ${pc(L.a, Ly.a)}% (₹${n0(L.a)} cr, ${(L.a / act.rev * 100).toFixed(1)}% of revenue vs ${(Ly.a / q2p.rev * 100).toFixed(1)}%) and PVR INOX's ticket revenue (+${pc(L.t, Ly.t).toFixed(0)}%) lagged the industry's +23% as mass-market hits played in single screens. Net cash before leases ₹141 cr after the ₹300 cr buyback; a new policy returns ~30% of surplus cash flow.`,
    `What changed: FY27E is now H1 actual plus H2 revenue +${Math.round(pc(h2.rev, h2.revP))}% at a ${r1(h2.pre / h2.rev * 100)}% margin (H2FY26 ${r1(h2.preP / h2.revP * 100)}%); capex guidance cut to ₹300-320 cr; depreciation lower. Sep-28E EBITDA before Ind AS 116 +${Math.round(pc(ebSep, ebSep0))}%. At ${r1(evSep)}x Sep-28E (${r1(evFy28)}x FY28E) the price already assumes more than our raised numbers.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation's case had two halves: the business is in its best shape since the merger, but the film slate decides the year and the price already paid for a good one. Q2 strengthens the first half: a 21.2% margin before Ind AS 116 at 30.4% occupancy (management: 17-18% before Covid at higher occupancy), ₹604 cr of H1 free cash flow and net cash. It does not change the second: admissions rose only 4%; the growth came from ticket and food prices (+14% each) on a strong Hollywood quarter, and FY28 will have to lap a slate that also carries Ramayana, King, Avengers: Doomsday and Love & War in H2.`,
    `Estimates: H1 revenue grew ${pc(qq.rev + act.rev, q1p.rev + q2p.rev)}% and EBITDA before Ind AS 116 ${Math.round(pc(qq.pre + act.pre, q1p.pre + q2p.pre))}%. For H2 we assume revenue +${Math.round(pc(h2.rev, h2.revP))}% (admissions +5%, ATP +5%, SPH +4%, advertising +12% on the tentpoles) and fixed costs +9% (most of the 90-100 openings fall in H2; rent carries a revenue share, +11% in Q2), so the H2 margin is ${r1(h2.pre / h2.rev * 100)}%, about last year's. FY27E EBITDA before Ind AS 116 is ₹${n0(pre(F)[0])} cr (was ₹${n0(pre(F0)[0])} cr), margin ${r1(pm(F)[0])}%. FY28-29E keep the initiation's drivers on the higher base (FY28E ATP +3.5%, was 4%, as low-price SMART screens arrive; FY29E admissions +3.5%, was 3%, as openings rise to 150-175 a year). Lower depreciation and interest lift EPS ${chgEps.map(v => sg(v)).join(' / ')}.`,
    `What we do not change: the 8x multiple and the SELL. The quarter's evidence is about earnings, not about where the multiple should sit; the market now pays ${r1(evFy28)}x FY28E. Re-running our multiple derivation with the raised forecasts would lower it to 7.5x (higher forward EBITDA makes the stock's past forward multiples lower), so the risk to the multiple is not one-way. The upside case is content: every point of occupancy is worth about ₹180 cr of EBITDA, and our bull case (12x, three strong slates) is ₹${n0(SC.bull.tp)}.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA before Ind AS 116 (primary)', `${P[0].mult}x Sep-28E EBITDA before Ind AS 116 ₹${n0(ebSep)} cr (½ FY28E + ½ FY29E)`, Math.round(P[0].perShare)],
      ['Add: net cash before leases, Sep-28E', `Model net debt incl. leases ₹${n0(-P[1].value)} cr less lease liabilities ₹${n0(P[2].value)} cr = net cash ₹${n0(netCashSep)} cr`, Math.round(P[1].perShare + P[2].perShare)],
      ['EV/EBITDA, reported (cross-check)', `${ev.mult}x Sep-28E reported EBITDA ₹${n0(ev.metric)} cr, leases as debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `Method and multiple unchanged: 8x Sep-28E EBITDA before Ind AS 116 (the street's basis: rent as an expense, leases not debt), set at initiation from the stock's own one-year-forward median since April 2024 (11.1x) and the −27% move of 19 consumer and media peers against their medians over the same window, plus Sep-28E net cash before leases. Sep-28E EBITDA rises ${Math.round(pc(ebSep, ebSep0))}% to ₹${n0(ebSep)} cr and net cash to ₹${n0(netCashSep)} cr (lower capex, more cash profit): target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(upside))}% below the 29-Oct-2026 close of ₹${CLOSE_TXT}: ${rating}. The stock fell ${Math.abs(pc(PREV_CLOSE, PRE_CLOSE)).toFixed(1)}% on results day (after an intraday high of ₹1,518) and rose ${pc(CLOSE, PREV_CLOSE).toFixed(1)}% on 29-Oct.`,
    scen: [['Bear', SC.bear.tp, '7.5x: a weak slate like FY25 returns (occupancy 23-24%), streaming windows shorten, advertising flat'], ['Base', V.tp, `${P[0].mult}x Sep-28E EBITDA before Ind AS 116`], ['Bull', SC.bull.tp, '12x: three strong slates (occupancy 28-30%), advertising recovers, SMART screens add admissions']],
  },
  risks: [
    'Content upside: Ramayana Part 1, King, Avengers: Doomsday and Love & War all land in H2FY27; a slate that beats ours lifts EBITDA fast (one point of occupancy ≈ ₹180 cr), a risk to a SELL.',
    `Multiple: the market pays ${r1(evFy28)}x FY28E against our 8x; if a better-run, net-cash PVR INOX keeps that rating, the target is too low.`,
    'Costs: a Hollywood-heavy mix raises the film-hire share; rent has a revenue share that rises with revenue (+11% in Q2); the bulk of new screens open in H2.',
    'Expansion to 150-175 screens a year from FY28 (SMART, FOCO, asset-light): execution, and lower ticket prices (~₹190 in SMART cinemas) dilute averages.',
    'Governance: the anonymous allegations reported on 7-Sep-2026 (denied by the company) were not addressed in the results-day material we read; capital returns under the new policy could support the stock.',
  ],
  estimates,
  keyFinNote: 'EBITDA here is reported (after Ind AS 116: lease rent is taken out of expenses), so it is higher than the EBITDA before Ind AS 116 that we value; FY26 PAT includes the gain on the sale of Zea Maize (4700BC).',
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the Q2FY27 results and press release (28-Oct-2026), the earnings call of 28-Oct-2026 (the transcript was filed with NSE later; quotes are as spoken on the call), results-day coverage of the filing and investor presentation (Equity Bulls, Upstox, InCred Money and Indian Television on 28-Oct; Best Media Info on 29-Oct), PL\'s preview of 8-Oct-2026 and ICICI Securities\' estimate (via Multibagg, 28-Oct-2026) for the street, Screener.in quarterly lines, and the 29-Oct-2026 NSE closing price. The investor presentation itself was not retrieved: revenue lines and Ind AS 116-adjusted figures are as reported in that coverage.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} pre ${r1(est.pre)} (${r1(mg(est))}%) rep ${r1(est.rep)} PBT ${r1(est.pbt)} PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${r1(act.pre)}/${r1(act.rep)}/${act.pbt}/${act.pat}; EPS chg ${chgEps.map(r1).join('/')}; pre chg ${chgPre.map(r1).join('/')}; Sep-28E ${r1(ebSep0)} -> ${r1(ebSep)}; EV/EBITDA ${r1(evSep)}x Sep-28E, ${r1(evFy28)}x FY28E; H2 rev ${r1(h2.rev)} (${r1(pc(h2.rev, h2.revP))}%) pre ${r1(h2.pre)} (${r1(h2.pre / h2.rev * 100)}% vs ${r1(h2.preP / h2.revP * 100)}%)`);

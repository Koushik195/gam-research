// Aditya Birla Real Estate (ABREL) Q2FY27 (Jul-Sep 2026; March year-end) results update, dated 27-Oct-2026: the trading day after
// the results (board meeting on Monday 26-Oct-2026 from 12:00 IST, during market hours; earnings presentation filed that afternoon;
// earnings call at 17:00 IST the same day). Writes data/raw/ABREL/research/updates/Q2FY27.json, read by public/update.html.
// New estimates/target come from data/models/ABREL.json; the old estimates are the initiation's (history.json; book per share and
// the FY27E lines from public/frozen/ABREL.json). Modelled on TCS / BRIGADE / DLF.update-Q2FY27.js.
// Usage: node src/model.js ABREL && node tools/authoring/ABREL.update-Q2FY27.js && node src/model.js ABREL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ABREL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ABREL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'ABREL.json'), 'utf8')); // initiation model, 30-Sep-2026
const DATE = '2026-10-27';
if (M.meta.asOf !== DATE) throw new Error(`ABREL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, F0 = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ch = (a, b) => r1((a - b) / Math.abs(b) * 100);
const inr = v => (v < 0 ? '−₹' : '₹') + n0(Math.abs(v)), p2 = v => v.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
// House price: NSE bhavcopy closing price (ClsPric). The engine's series is Screener's weekly close (last point 23-Oct), so the
// update uses the exchange close directly; Team A adds it to data/market/closes before publishing.
const CLOSE = 1080.50, PREV_CLOSE = 1077.50, PRE_RESULTS = 1042.40; // 27-Oct, 26-Oct (results day) and 23-Oct-2026 NSE closes
const px = M.price.lastDate === DATE ? M.price.last : CLOSE;
if (Math.abs(px - CLOSE) > 0.01) console.warn(`ABREL: model price ₹${px} (${M.price.lastDate}) differs from the 27-Oct NSE close ₹${CLOSE}`);
const upside = (V.tp / px - 1) * 100;

// Sources (all public by the close on 27-Oct-2026).
const SRC = {
  res: { t: 'Aditya Birla Real Estate unaudited financial results (standalone and consolidated) for the quarter and half year to 30-Sep-2026, approved by the board on 26-Oct-2026 (BSE/NSE filing; copy on the company website)', url: 'https://www.adityabirlarealestate.com/abrelcms/uploads/quarterlyfinancialresults/quarterlyfinancialresults_1792992989.pdf' },
  ppt: { t: 'Aditya Birla Real Estate earnings presentation Q2/H1 FY27, BSE/NSE filing 26-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=f22ed827-98f9-4dcb-87d6-6e0c898fa39a.pdf' },
  call: { t: 'ABREL Q2FY27 earnings call, 26-Oct-2026 17:00 IST (transcript filed later, cited for wording only)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=8de7eff4-dba9-4a5e-b57e-2d666d97fa2e.pdf' },
  cons: { t: 'Multibagg, "Aditya Birla Real Estate Q2 Results: FY27 Revenue Watch", 26-Oct-2026 (average of four brokerages\' estimates, incl. HDFC Securities and Motilal Oswal)', url: 'https://www.multibagg.ai/market-pulse/articles/aditya-birla-real-estate-q2-results-cmvozd8pt000e32pq6yqhvela' },
  pl: { t: 'Prabhudas Lilladher, real estate sector update (pre-sales trend), 28-Sep-2026: ABREL Q2FY27 pre-sales ~₹500 cr, no launches', url: 'https://investmentguruindia.com/newsdetail/real-estate-sector-update-pre-sales-trend-by-prabhudas-liladher-capital-ltd502356' },
  nse: { t: 'NSE equity bhavcopy, closing prices (ClsPric) of 23, 26 and 27-Oct-2026', url: 'https://www.nseindia.com/all-reports' },
};

// GAM's implied Q2 estimate. The initiation gave no quarterly path for the P&L, so (as for DLF and OBEROIRLTY) each FY27E line
// less Q1 actual is spread evenly over Q2-Q4: revenue (₹1,261 cr − ₹189 cr) / 3; EBITDA before other income (−₹164 cr + ₹55 cr) / 3;
// interest and depreciation likewise. Other income follows the path the initiation stated: recurring (₹45 cr − Q1 ₹17 cr) / 3 plus
// two of the eight months of interest on the sale money it assumed for FY27 (₹110 cr × 2/8). Tax: 25.17% (a credit on a loss).
// Paper: the initiation's estimate of the gain (₹827 cr before tax, 14.56% tax), booked in Q2 when the sale closed (1-Aug).
const o = { sales: F0.sales[0], ebitda: F0.ebitda[0], int: F0.interest[0], dep: F0.dep[0] };
const q1 = { bk: 329, col: 713, rev: 188.85, ebitda: 188.85 - (82.43 - 1.11 + 59.79 + 103.05), oi: 16.87, pbt: -83.00, patC: -66.96, patD: 32.37, pat: -34.59, own: -38.55, eps: -3.48 };
const est = { rev: (o.sales - q1.rev) / 3, ebitda: (o.ebitda - q1.ebitda) / 3, oi: (45 - q1.oi) / 3 + 110 * 2 / 8 };
est.pbt = est.ebitda + est.oi - (o.int - 25.83) / 3 - (o.dep - 17.35) / 3; est.patC = est.pbt * (1 - 0.2517);
est.patD = 827 * (1 - 0.1456); est.pat = est.patC + est.patD; est.eps = est.pat / sh;
const act = { bk: 298, col: 752, rev: 825.03, ebitda: 825.03 - (524.10 + 0.15 + 59.15 + 82.24), oi: 35.83, pbt: 173.79, patC: 143.31, patD: 775.39, pat: 918.70, own: 858.50, eps: 77.51 };
const ly = { bk: 890, col: 512, rev: 97.84, ebitda: 97.84 - (43.29 + 0.10 + 59.67 + 64.87), oi: 15.39, pbt: -91.83, patC: -73.10, patD: 55.28, pat: -17.82, own: -15.74, eps: -1.43 };
const mg = x => x.ebitda / x.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Booking value (₹ cr)', a: act.bk, e: null, c: 500, y: ly.bk, q: q1.bk, f: 'n0', note: 'Consensus = Prabhudas Lilladher preview' },
    { k: 'Collections (₹ cr)', a: act.col, e: null, c: null, y: ly.col, q: q1.col, f: 'n0' },
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: 226, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA before other income (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'EBITDA incl. other income (₹ cr)', a: act.ebitda + act.oi, e: est.ebitda + est.oi, c: -36.87, y: ly.ebitda + ly.oi, q: q1.ebitda + q1.oi, f: 'n0' },
    { k: 'PBT, continuing operations (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, continuing operations (₹ cr)', a: act.patC, e: est.patC, c: -53.2, y: ly.patC, q: q1.patC, f: 'n0' },
    { k: 'PAT, discontinued (paper) (₹ cr)', a: act.patD, e: est.patD, c: null, y: ly.patD, q: q1.patD, f: 'n0' },
    { k: 'PAT for owners (₹ cr)', a: act.own, e: est.pat, c: null, y: ly.own, q: q1.own, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarter implied by the initiation: FY27E less Q1, spread evenly over Q2-Q4 (it gave no quarterly path): revenue ₹${n0(est.rev)} cr, EBITDA before other income ${inr(est.ebitda)} cr, other income ₹${n0(est.oi)} cr on its stated path (two months of interest on the sale money), tax 25.17%; paper = its estimate of the gain (₹827 cr before tax, 14.56% tax), booked in Q2. The initiation assumed no minorities, so its PAT is compared with PAT for owners (Q2 minorities ₹60 cr). It had no quarterly booking forecast (FY27 "more likely to repeat FY26", launches back-ended). Consensus: average of four brokerages via Multibagg (26-Oct-2026), on the company's basis (EBITDA incl. other income; loss = continuing operations); booking value: Prabhudas Lilladher's 28-Sep-2026 preview. EBITDA before other income = revenue less the cost of land and construction, inventory change, staff and other expenses.`,
  src: [SRC.res, SRC.ppt, SRC.cons, SRC.pl],
};

// Operating lines. Left: sales, cash and debt (QoQ / YoY change); right: the launched-project cash-flow table (management,
// presentation p.27; change against 30-Jun-2026). Homes revenue by quarter is our split: real-estate segment less office rent.
const ops = {
  verticalsHead: 'Sales, cash and debt (Q2FY27)', geosHead: 'Launched projects, 30-Sep-2026 (management)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['Booking value (₹298 cr)', ch(298, 329), ch(298, 890)], ['Collections (₹752 cr)', ch(752, 713), ch(752, 512)], ['Net leasing income (₹36 cr)', ch(36, 34.8), ch(36, 31)],
    ['Homes revenue, our split (~₹775 cr)', ch(775, 134), null], ['Net operating cash flow (₹72 cr)', ch(72, 52), null], ['Construction outflow (₹547 cr)', ch(547, 437), null], ['Net debt (₹284 cr)', ch(284, 3438), ch(284, 3946)]],
  geos: [['Surplus cash flow (₹9,397 cr)', ch(9397, 9471), null], ['Still to collect on homes sold (₹15,742 cr)', ch(15742, 16203), null], ['Unsold stock (₹6,619 cr)', ch(6619, 6917), null],
    ['Cost to complete (₹12,963 cr)', ch(12963, 13648), null], ['Launched GDV (₹31,101 cr)', ch(31101, 31753), null]],
  kpis: [
    ['Tables above', 'Sales and cash; launched projects', 'n.a.', 'Management figures. Launched GDV fell because Birla Tisya (₹652 cr) was completed and left the table; the surplus is after partner payouts, before overheads and tax'],
    ['Revenue recognised', 'Tisya EBITDA ₹181 cr (28%); Navya ₹39 cr (35%)', 'Homes ~₹134 cr', 'Birla Tisya, Bengaluru, handed over 4-5 months before its Dec-2026 RERA date (revenue ≈ ₹646 cr at that margin); Birla Navya phase 2, Gurugram. CFO: little more to recognise in FY27'],
    ['Launches', 'None', 'None', 'FY27 pipeline now ₹4,728 cr (company share): Taranya, Khar (Jan-Feb), Navya, Punya, Evam. Niyaara Tower C taken out of FY27: redesigned, launch in FY28 (CEO: "by Q2 of next year"); Vashi also FY28'],
    ['Niyaara Tower C', 'Tower C GDV +₹3,000 cr', 'Due in Q3FY27', 'FSI from the amalgamated Wadia plot moved onto Tower C; net Worli GDV +₹1,900 cr, no extra land cost (CEO). Tower A 401 of 413 flats sold, Tower B 119 of 148'],
    ['Business development', 'Hinjewadi, Pune: GDV ~₹1,650 cr', 'Vashi: ₹2,638 cr', '75% revenue share to ABREL, ~₹50 cr upfront, ~30% margin. FY27 additions ~₹6,200 cr incl. Tower C against ₹10,000-15,000 cr guidance; land costs 15-17% of GDV (CFO)'],
    ['Paper sale', 'Closed; gain ₹868 cr', 'Closed 1-Aug (after Q1)', 'Consideration ₹3,476 cr (agreement ₹3,498 cr); ₹3,299 cr received net of expenses; tax on discontinued operations ₹73 cr in Q2 against our ₹120 cr'],
    ['Debt and cash', 'Gross ₹3,633 cr; net ₹284 cr', 'Gross ₹5,824 cr; net ₹3,438 cr', 'Net loan repayment ₹2,191 cr in Q2. Liquid funds ₹3,349 cr (cash ₹241 cr, mutual funds ₹2,160 cr, RERA accounts ₹948 cr); IFC funding of ₹420 cr counted in debt. CARE: Birla Estates outlook to AA Positive'],
    ['Minorities', '₹60 cr', '₹4 cr', 'Partners\' share of profit in the quarter\'s completions (our reading: mainly Birla Tisya); PAT for owners ₹859 cr of ₹919 cr'],
    ['Leased offices', 'Gross rent ₹35 cr', '₹38 cr', 'Birla Aurora ₹19 cr, Birla Centurion ₹16 cr, both 100% let. Worli office tower (1.3 mn sq ft): approvals 9-10 months, then ~4 years to build, cost ~₹1,400-1,500 cr (CFO)'],
  ],
  src: [SRC.ppt, SRC.call, SRC.res],
};

const quotes = [
  ['K.T. Jithendran, MD & CEO, Birla Estates, on FY27 bookings', 'So, yes, I mean, it is not INR8,000 crores for sure for this year. But as I mentioned, we will refrain from giving a clear guidance, and rather I\'ll be happy giving you a long-term guidance.', 'call'],
  ['K.T. Jithendran, MD & CEO, Birla Estates', 'We stand firm to our commitment of reaching presales of INR15,000 crores by FY \'29.', 'call'],
  ['K.T. Jithendran, on Niyaara Tower C', 'With this redesign, I think we should be ready to come into the market by Q2 of next year.', 'call'],
  ['Keyur Shah, CFO, on revenue for the rest of FY27', 'So, Biplab, most of the revenue has already been recognized. So, for very few apartments, the revenue is yet to be recognized. So, the forthcoming revenue recognition is not going to be substantial.', 'call'],
  ['Keyur Shah, CFO, on Niyaara phase 1', 'So, some of it will come in March \'28, and some of it will come in March \'29. It depends on how the customers take possession. Broadly, Niyaara\'s margins are 40% and above.', 'call'],
  ['Keyur Shah, CFO, on the nil finance cost', 'Speaking about the interest, the interest is mainly inventorized in the consol books, and therefore, there is no charge to the interest in the consol books.', 'call'],
  ['K.T. Jithendran, on demand', 'Yes. The premium and luxury market continues to see strong demand.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json; book and drivers from the frozen initiation model), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const seg = k => A.segments.find(s => s.key === k), D0 = F0.seg.dev.revenue;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT for owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
  ],
  drivers: [
    ['Homes revenue booked (₹ cr)', D0.map(Math.round), F.seg.dev.revenue.map(Math.round)],
    ['Homes gross margin (%)', F0.seg.dev.adjEbitda.map((v, i) => Math.round(v / D0[i] * 100)), seg('dev').marginPct],
    ['Other income incl. paper (₹ cr)', F0.otherIncome.map(Math.round), F.otherIncome.map(Math.round)],
    ['Interest charged to profit (₹ cr)', F0.interest, F.interest],
    ['Tax rate incl. minorities (%)', [11.5, 25.2, 25.2], A.taxRate],
  ],
};

const pb = V.blend.methods.find(m => m.key === 'pb'), nav = V.blend.methods.find(m => m.key === 'sotp');
const r5 = v => Math.round(v / 5) * 5, pbNow = px / pb.metric, bk0 = 443.37; // initiation Sep-28E book per share
const five = r5(2.90 * pb.metric), ltm = r5(3.25 * pb.metric), eqx = r5(pb.mult * (pb.metric + 79 / sh));
const up = Math.round(upside), tpChg = (V.tp / prev.tp - 1) * 100, epsChg = i => r1((ne[i] / oe[i] - 1) * 100), sgn = v => (v >= 0 ? '+' : '−') + Math.abs(v);
const out = {
  symbol: 'ABREL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-26', price: px, priceDate: DATE,
  rating: upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Tisya handed over early: a profitable quarter, but bookings slump and Niyaara Tower C slips to FY28. BUY, target ₹${n0(V.tp)}`,
  verdict: `Profit beat, sales miss. Birla Tisya was handed over months early, so revenue (₹825 cr) and profit from continuing operations (₹143 cr) were far above our path (₹${n0(est.rev)} cr, a ₹${n0(-est.patC)} cr loss) and the consensus loss; the paper gain was larger and taxed less than we assumed. Bookings of ₹298 cr were 40% below the ~₹500 cr preview, and Niyaara Tower C now launches in FY28. EPS ${sgn(epsChg(0))}% / ${sgn(epsChg(1))}% / ${sgn(epsChg(2))}% (FY27-29E); target +${r1(tpChg)}% to ₹${n0(V.tp)}. At ₹${p2(px)} the stock offers ${up}% upside: BUY.`,
  takeaways: [
    `P&L: revenue ₹${n0(act.rev)} cr (Q2FY26: ₹98 cr; Q1: ₹189 cr) against our ₹${n0(est.rev)} cr and the ₹226 cr consensus. Birla Tisya (₹652 cr of homes, Bengaluru) was handed over 4-5 months before its Dec-2026 RERA date, with Birla Navya phase 2. EBITDA before other income ₹${n0(act.ebitda)} cr (19% margin; homes gross margin ~32% on our basis); finance cost nil (interest added to project cost). PAT from continuing operations ₹143 cr against our ₹${n0(-est.patC)} cr loss and the consensus ₹53 cr loss. This is timing: FY27E homes revenue moves only to ₹1,060 cr (was ₹1,050 cr).`,
    `Paper sale: consideration ₹3,476 cr (agreement ₹3,498 cr), gain ₹868 cr, Q2 discontinued tax ₹73 cr (our estimate ₹120 cr): discontinued profit ₹775 cr against our ₹${n0(est.patD)} cr. After ₹60 cr of minorities, PAT for owners ₹859 cr, EPS ₹77.5 (our path ₹${est.eps.toFixed(1)}). Net debt fell to ₹284 cr from ₹3,438 cr; owners' equity ₹4,572 cr at 30-Sep.`,
    'Sales: bookings ₹298 cr (−67% YoY, −9% QoQ) with no launch, 40% below Prabhudas Lilladher\'s ~₹500 cr; H1 ₹627 cr (−52%). Collections ₹752 cr (+47% YoY). Tower C is redesigned (its GDV +₹3,000 cr, net Worli GDV +₹1,900 cr) and moves to FY28; management says FY27 bookings will not reach ₹8,000 cr (FY26: ₹8,136 cr) but keeps ₹15,000 cr for FY29. Launched-project surplus ₹9,397 cr (₹9,471 cr in June).',
    `What changed: FY27E EPS ${sgn(epsChg(0))}% (larger, lower-taxed gain; homes margin 33%, was 25%); FY28-29E ${sgn(epsChg(1))}% / ${sgn(epsChg(2))}% (other projects at 30% margin, was 27%, less treasury income because the sale money repaid debt). Method and multiple unchanged (3.9x Sep-28E book); book ${sgn(r1((pb.metric / bk0 - 1) * 100))}%, target ${sgn(r1(tpChg))}%.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation rested on three points: reported profit follows completions, not sales, so the P&L would be lumpy; the value sits in the Worli land and the surplus of launched projects, with net debt near zero after the paper sale; and FY27 bookings would at best repeat FY26 because launches were bunched into the second half. Q2 confirmed the first two and broke the third. One early completion turned five quarters of losses into a ₹143 cr profit; the surplus barely moved and net debt is ₹284 cr. But with Tower C (the largest FY27 launch) moved to FY28, FY27 bookings will be well below FY26: H1 is ₹627 cr and the remaining FY27 pipeline is ₹4,728 cr (company share) plus ₹6,619 cr of unsold stock.',
    'Why the bookings miss barely moves our numbers: revenue is booked at handover, and FY27-29E revenue comes from flats already sold (Navya, Trimaya and Boisar, then Niyaara phase 1, 92% sold by area). The CFO again split Niyaara phase 1 between FY28 and FY29, as we do (35% / 65%). The slower sales push revenue and cash beyond FY29 and delay the next leg of growth; they are a value question, not an FY28-29 earnings one. The Tower C redesign adds ₹1,900 cr of net GDV without new land; on our NAV inputs that more than pays for launching about a year later (net about +₹20 a share).',
    `Earnings: FY27E homes revenue ₹1,060 cr (H1 ~₹909 cr; the CFO expects little more this year) at a 33% gross margin, so FY27E EBITDA is ${inr(F.ebitda[0])} cr (was ${inr(old.ebitda[0])} cr) with a loss in H2 as launch costs return. Other income is lower (₹125 cr before the paper items, was ₹155 cr) because ₹2,191 cr of debt was repaid in Q2 instead of the money sitting in funds; interest charged to profit falls to ₹35 cr / ₹30 cr / ₹30 cr. FY27E PAT for owners ₹${n0(F.pat[0])} cr includes ₹808 cr of discontinued profit and is after ₹64 cr of H1 minorities. FY28-29E PAT ₹${n0(F.pat[1])} cr / ₹${n0(F.pat[2])} cr.`,
    `Why still BUY: at ₹${p2(px)} the stock trades at ${pbNow.toFixed(2)}x our Sep-28E book, against the 3.9x we apply. The rows the initiation flagged now all clear the BUY line: the five-year-window rule (2.90x) gives ₹${n0(five)} (+${Math.round((five / px - 1) * 100)}%), the last twelve months (3.25x) ₹${n0(ltm)}, and our NAV ₹${n0(nav.value)} (+${Math.round((nav.value / px - 1) * 100)}%). The risk is the one this quarter showed: sales stall while launches wait, and the market keeps marking the stock down.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E book ₹${r1(pb.metric)} a share (half FY28E + half FY29E) = ₹${r1(pb.value)}, to the nearest ₹5`, V.tp],
      ['P/B, five-year window (flagged at initiation)', '2.90x: own median since Apr-2021 × the peers\' five-year move, same book', five],
      ['P/B incl. H1 equity gains outside profit', `${pb.mult}x on book plus ₹79 cr (₹${r1(79 / sh)} a share) of fair-value gains on investments, treasury shares sold and stock options in H1, which the model does not carry`, eqx],
      ['NAV at 1.0x (cross-check)', 'Parts as at initiation (see text)', Math.round(nav.value)],
    ],
    text: `We keep the method and the multiple: 3.9x Sep-28E book, the stock's own median one-year-forward P/B since 1-Apr-2025 (the paper sale was signed on 31-Mar-2025) times the realty peers' move over the same window, the rule-based form of the street's NAV method. Four weeks on, only book changes: the H1 profit is larger, so Sep-28E book rises ${r1((pb.metric / bk0 - 1) * 100)}%. NAV parts are left at initiation values; the quarter's moves roughly cancel (net debt ₹284 cr against the ~₹60 cr we expected after the sale, −₹20 a share; Tower C +₹1,900 cr of net GDV, launched about a year later, about +₹20 a share; surplus −₹74 cr). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${up}% above the 27-Oct-2026 close of ₹${p2(px)}. Results came during trading on 26-Oct: the stock rose ${r1((PREV_CLOSE / PRE_RESULTS - 1) * 100)}% that day (₹${p2(PRE_RESULTS)} to ₹${p2(PREV_CLOSE)}) and is ${r1(Math.abs(px / prev.price - 1) * 100)}% below the initiation price.`,
    scen: [['Bear', SC.bear.tp, '3.05x book (lower quartile); completions slip a quarter or two, margins 4 points lower'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '4.4x book (upper quartile); Niyaara handed over faster at a higher margin']],
  },
  risks: [
    'Sales: FY27 bookings will fall well short of FY26 (₹8,136 cr); the remaining launches (Taranya, Khar, Navya, Punya, Evam: ₹4,728 cr company share) and Tower C in FY28 must sell for ₹15,000 cr by FY29.',
    'Handover timing: Niyaara phase 1 (₹3,626 cr, RERA Mar-2028) carries most of FY28-29E profit; customers take possession at their own pace (CFO).',
    'Capital: ₹3-5k cr more GDV to add this year at 15-17% of GDV in land cost, plus a ₹1,400-1,500 cr office tower; management is open to gearing up again.',
    'Demand: management sees homes below ₹1 cr "contracting"; Birla Mrida (plots, Boisar) is selling slowly; cancellations at Birla Arika (₹114 cr in Q2 per an analyst on the call; 11 flats in all, being resold at higher prices, CEO).',
    'Valuation: the 3.9x multiple comes from a short window in which the stock traded far higher; the five-year rule gives 2.90x.',
  ],
  estimates,
  keyFinNote: 'FY27E includes the paper sale (₹849 cr of discontinued profit before tax, incl. the ₹868 cr gain the company books as an exceptional item, and ₹32 cr of Q1 paper profit after tax); PAT and EPS are for owners (FY27E minorities of ₹64 cr folded into tax). Homes revenue is booked at handover.',
  asOfNote: 'Written with information public by the close on 27-Oct-2026: the 26-Oct-2026 results (board meeting from 12:00 IST, during trading) and earnings presentation (BSE/NSE), the earnings call held at 17:00 IST that day (recording posted that evening; the transcript filed later is cited for wording only), the Multibagg consensus summary (26-Oct-2026), Prabhudas Lilladher\'s 28-Sep-2026 pre-sales preview and the 27-Oct NSE close (bhavcopy). No post-results broker note dated by 27-Oct was found. Homes revenue by quarter is our split (real-estate segment less office rent); Tisya revenue is backed out of management\'s EBITDA and margin.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ABREL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PBT ${Math.round(est.pbt)} PATc ${Math.round(est.patC)} PATd ${Math.round(est.patD)} PAT ${Math.round(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${Math.round(act.ebitda)}/${act.pbt}/${act.patC}/${act.patD}/${act.own}/${act.eps}; five ${five} ltm ${ltm} eqx ${eqx} nav ${Math.round(nav.value)}; P/B now ${pbNow.toFixed(2)}; EPS chg ${[0, 1, 2].map(epsChg)}`);

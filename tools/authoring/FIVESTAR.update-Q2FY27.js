// Five-Star Business Finance Q2FY27 results update, dated 27-Oct-2026. Five-Star's financial year ends on 31 March (the
// 26-Oct-2026 filings cover "the quarter and half year ended September 30, 2026", Q2 of FY2027). The board met on Monday
// 26-Oct-2026 from 14:00 to 16:20 IST (after market hours) and the earnings call (hosted by Ambit Capital) was held that
// evening; Tuesday 27-Oct-2026 is the next trading day: close ₹416.35 (Screener.in daily series). The engine's price for
// 27-Oct is the weekly 23-Oct point (₹448.40) because no exchange-close file for 27-Oct holds FIVESTAR, so price and upside
// here use CLOSE.
// Writes data/raw/FIVESTAR/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/FIVESTAR.json; the old (initiation) figures from the frozen initiation model public/frozen/FIVESTAR.json
// and history.json. Usage: node src/model.js FIVESTAR && node tools/authoring/FIVESTAR.update-Q2FY27.js && node src/model.js FIVESTAR
// tools/authoring/FIVESTAR.js exits without writing once assumptions.asOf has moved past 30-Sep-2026 (frozen initiation text).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'FIVESTAR';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-27';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (M0.research.assumptions.asOf !== '2026-09-30') throw new Error(`public/frozen/${SYM}.json is not the 30-Sep-2026 initiation model`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const CLOSE = 416.35, PREV_CLOSE = 414.85, PRE_WEEK = 506.15; // 27-Oct, 26-Oct and 16-Oct-2026 closes, Screener.in daily series (NSE)
const onFile = M.price.lastDate === DATE && Math.abs(M.price.last - CLOSE) < 0.005;
if (!onFile) console.warn(`WARNING: model price is ₹${M.price.last} on ${M.price.lastDate}, not the ${DATE} close ₹${CLOSE}; the update uses ₹${CLOSE}.`);
const price = CLOSE, upside = (V.tp / price - 1) * 100;
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sp = v => (v < 0 ? `(${Math.abs(r1(v)).toFixed(1)}%)` : `+${r1(v).toFixed(1)}%`);
const sg = v => `${v < 0 ? '−' : '+'}${Math.abs(r1(v)).toFixed(1)}%`; // prose: signed, true minus
const rel = v => `${Math.abs(r1(v)).toFixed(1)}% ${v < 0 ? 'below' : 'above'}`;
const pc = (a, b) => r1((a / b - 1) * 100);

const SRC = {
  deck: { t: 'Five-Star Business Finance, Investor Presentation Q2FY2027, filed with NSE/BSE 26-Oct-2026 (board meeting 14:00-16:20 IST): P&L p37, ratios p38, balance sheet p36, ECL stages p31, asset quality p29-30, spreads p27, liabilities p32-34, mix p28, distribution p11', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=6644875f-0e59-45cc-b109-bc5fd3e86b0b.pdf' },
  call: { t: 'Five-Star Business Finance Q2FY27 earnings call hosted by Ambit Capital, 26-Oct-2026, evening (transcript filed with NSE/BSE on 30-Oct-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=84b252b8-1092-495d-9068-738ad0c82821.pdf' },
  q1: { t: 'Five-Star Business Finance Q1FY27 investor presentation, 25-Jul-2026 (Jun-25 AUM, Q1 branches and loans)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=574500e0-332c-48fc-8e67-7dda5b1f4416.pdf' },
  news: { t: 'IndiaIPO, "Five Star Business Finance Q2 results: net profit up 5% on higher NII, AUM expands 14%", 26-Oct-2026 (results-day coverage; 26-Oct close)', url: 'https://www.indiaipo.in/news/detail/five-star-business-finance-q2-results-net-profit-up-5-on-higher-nii-aum-expands-14' },
  scr: { t: 'Screener.in (standalone quarterly results: revenue from operations and other income; daily share prices, NSE: 16-Oct ₹506.15, 26-Oct ₹414.85, 27-Oct-2026 ₹416.35; peers\' weekly closes)', url: 'https://www.screener.in/company/FIVESTAR/consolidated/' },
};

// Quarter lines on the engine's lender basis (₹ cr; company P&L p37 in ₹ mn ÷ 10; Five-Star has no subsidiaries).
// rev = revenue from operations (Screener revenue: total income less other income); oi = other income (mainly recoveries
// from written-off loans); int = interest expenses; opex = company operating expenses (employee, depreciation, lease
// interest, other); prov = credit cost. ti = rev - int + oi = the company's 'net interest income' (incl. other income).
const mk = o => { o.ti = o.rev - o.int + o.oi; o.ppop = o.ti - o.opex; o.pbt = o.ppop - o.prov; return o; };
const q2fy26 = mk({ aum: 12847.1, open: 12457.8, disb: 1195.9, rev: 799.0, oi: 806.5 - 799.0, int: 180.0, opex: 193.6, prov: 51.0, pat: 286.1, eps: 9.72, gnpa: 2.64, dpd30: 12.17 });
const q1 = mk({ aum: 13721.8, open: 13224.6, disb: 1496.4, rev: 829.0, oi: 838.7 - 829.0, int: 171.5, opex: 243.5, prov: 61.8, pat: 271.4, eps: 9.19, gnpa: 3.46, dpd30: 12.38 });
const act = mk({ aum: 14639.6, open: 13721.8, disb: 2077.8, rev: 858.48, oi: 875.0 - 858.48, int: 167.7, opex: 268.3, prov: 64.3, pat: 299.3, eps: 10.14, gnpa: 3.48, dpd30: 11.50 });
const TAXWB = 18.75; // reversal of excess tax provision for earlier years, in Q2 PAT (deck p37: ₹187.53 mn)
act.patCore = act.pat - TAXWB; q1.patCore = q1.pat; q2fy26.patCore = q2fy26.pat;
for (const o of [q2fy26, q1, act]) o.avg = (o.open + o.aum) / 2;

// GAM's implied Q2 estimate (initiation, frozen model). The initiation stated the path: FY27E AUM +18% 'needs ~13.7% over
// Q2-Q4 (~4.4% a quarter, vs 3.8% in Q1)'. AUM compounds evenly from the Q1 actual to the FY27E ₹15,606 cr; each P&L line =
// FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to average AUM; other income likewise; tax 25.2%.
const g = Math.pow(F0.aum[0] / q1.aum, 1 / 3);
const bk = [q1.aum * g, q1.aum * g * g, F0.aum[0]];
const avgQ = [(q1.aum + bk[0]) / 2, (bk[0] + bk[1]) / 2, (bk[1] + bk[2]) / 2];
const share = avgQ[0] / (avgQ[0] + avgQ[1] + avgQ[2]);
const est = { aum: bk[0], avg: avgQ[0] };
est.rev = (F0.sales[0] - q1.rev) * share; est.int = (F0.interest[0] - q1.int) * share; est.oi = (F0.otherIncome[0] - q1.oi) * share;
est.opex = (F0.opex[0] - q1.opex) * share; est.prov = (F0.provisions[0] - q1.prov) * share; mk(est);
est.pat = est.pbt * (1 - F0.taxRate[0] / 100); est.patCore = est.pat; est.eps = est.pat / F0.sharesOut[0];
const ann = (o, k) => o[k] * 4 / o.avg * 100, ci = o => o.opex / o.ti * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'AUM (₹ cr)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Disbursements (₹ cr)', a: act.disb, e: null, c: null, y: q2fy26.disb, q: q1.disb, f: 'n0' },
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: q2fy26.int, q: q1.int, f: 'n0', lowerBetter: true },
    { k: 'NII incl. fees and other income (₹ cr)', a: act.ti, e: est.ti, c: null, y: q2fy26.ti, q: q1.ti, f: 'n0' },
    { k: 'NII incl. fees, % avg. AUM (ann.)', a: ann(act, 'ti'), e: ann(est, 'ti'), c: null, y: ann(q2fy26, 'ti'), q: ann(q1, 'ti'), f: 'n2', bp: true },
    { k: 'Operating expenses (₹ cr)', a: act.opex, e: est.opex, c: null, y: q2fy26.opex, q: q1.opex, f: 'n0', lowerBetter: true },
    { k: 'Pre-provision op. profit (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: q2fy26.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Credit cost (₹ cr)', a: act.prov, e: est.prov, c: null, y: q2fy26.prov, q: q1.prov, f: 'n0', lowerBetter: true },
    { k: 'Credit cost, % avg. AUM (ann.)', a: ann(act, 'prov'), e: ann(est, 'prov'), c: null, y: ann(q2fy26, 'prov'), q: ann(q1, 'prov'), f: 'n2', bp: true, lowerBetter: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, reported (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'PAT before ₹19 cr tax write-back (₹ cr)', a: act.patCore, e: est.patCore, c: null, y: q2fy26.patCore, q: q1.patCore, f: 'n0' },
    { k: 'EPS, reported (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'Gross NPA (%)', a: act.gnpa, e: null, c: null, y: q2fy26.gnpa, q: q1.gnpa, f: 'n2', bp: true, lowerBetter: true },
    { k: '30+ DPD (%)', a: act.dpd30, e: null, c: null, y: q2fy26.dpd30, q: q1.dpd30, f: 'n2', bp: true, lowerBetter: true },
  ],
  note: `GAM est. = the initiation's FY27E path: AUM compounding ${r1((g - 1) * 100)}% a quarter from Q1 to the FY27E ₹${n0(F0.aum[0])} cr (+18%); each P&L line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to average AUM (Q2 share ${r1(share * 100)}%); tax ${F0.taxRate[0]}%. Revenue from operations = total income less other income (Screener); NII incl. fees and other income = the company's 'net interest income' (₹707 cr); opex includes depreciation and lease interest. Ratios on the average of opening and closing AUM (company NIM 19.87% and credit cost 1.80% use monthly averages). Q2 PAT includes a ₹18.75 cr reversal of earlier years' tax. No pre-results consensus (poll or broker preview) was published, so the consensus columns are blank.`,
  src: [SRC.deck, SRC.q1, SRC.scr],
};
// AUM by ticket size: shares of AUM (deck p28; Sep-26 / Jun-26 / Sep-25) × AUM, so amounts carry the rounding of whole-%
// shares. Franchise and balance sheet: deck p4, p7, p11, p31, p36 (Q1: Q1FY27 deck); [Q2FY27, Q1FY27, Q2FY26].
const tk = [['Up to ₹3 lakh', 25, 27, 30], ['₹3-5 lakh', 49, 51, 53], ['Above ₹5 lakh', 26, 22, 17]];
const aums = [act.aum, q1.aum, q2fy26.aum];
const tkRow = ([k, a, b, c]) => { const v = [a, b, c].map((s, i) => s / 100 * aums[i]); return [`${k} (${a}% of AUM, ~₹${n0(v[0])} cr)`, pc(v[0], v[1]), pc(v[0], v[2])]; };
const fr = [['Disbursements, ₹ cr', act.disb, q1.disb, q2fy26.disb], ['Branches', 875, 856, 800], ['Active loans, lakh', 5.14, 5.03, null], ['Borrowings, ₹ cr', 7968.0, 7866.0, 8376.0], ['Net worth, ₹ cr', 7903.4, 7653.4, 6806.7], ['Stage 2 loans, ₹ cr', 1173.3, 1224.3, 1224.5], ['Stage 3 loans, ₹ cr', 510.0, 475.2, 338.8]];
const frRow = ([k, a, b, c]) => [`${k} (${a < 100 ? a.toFixed(2) : n0(a)})`, pc(a, b), c == null ? null : pc(a, c)];
const ops = {
  verticalsHead: 'AUM by ticket size (Sep-2026)', geosHead: 'Franchise and balance sheet', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [...tk.map(tkRow), [`Total AUM (₹${n0(act.aum)} cr)`, pc(act.aum, q1.aum), pc(act.aum, q2fy26.aum)]],
  geos: fr.map(frRow),
  kpis: [
    ['Portfolio yield / cost of borrowing / spread (%)', '22.26 / 8.78 / 13.48', '22.46 / 8.80 / 13.66', 'Q2FY26 23.20 / 9.27 / 13.93; ₹825 cr borrowed at 8.43%; new loans priced ~1% higher from Oct-2026'],
    ['NIM, company (% of avg. AUM)', '19.87', '19.97', 'Q2FY26 19.71%; management: spreads compress 10-15 bp by the FY27 exit'],
    ['Opex / avg. AUM, company (%)', '7.56', '7.31', 'Q2FY26 6.12%; cost-to-income 38.0% (36.6%); guide 7.35-7.40% for FY27, then down 50-75 bp'],
    ['Credit cost / avg. AUM (%)', '1.80', '1.85', 'Slippage 0.68% a quarter (0.70%); guided flat for H2'],
    ['Gross / net NPA (%)', '3.48 / 2.14', '3.46 / 2.10', 'Stage 3 cover 39.5% (40.1%); ECL 1.73% of AUM (1.78%)'],
    ['1+ / 30+ DPD (%)', '15.22 / 11.50', '16.70 / 12.38', 'Current bucket 84.8% of AUM (83.3%)'],
    ['Stage 2 (% of AUM)', '8.01', '8.92', 'Sep-25 9.53%'],
    ['Collection efficiency, ex-NPA (%)', '98.2', '97.9', 'X-bucket 99.4% (99.2%); October running ~98% (CFO)'],
    ['ROA on AUM / ROE (%)', '8.39 / 15.25', '8.11 / 14.46', 'Includes the ₹18.75 cr tax write-back'],
    ['Debt / equity (x)', '1.01', '1.03', 'Cash ₹1,287 cr + ₹1,120 cr unavailed lines; ~70% of borrowings floating'],
    ['AP + TN + Telangana, % of AUM', '82', '83 (Mar-26)', 'Karnataka 4% (5%); MP 10%, Maharashtra 3%; state split is given against FY26 only'],
  ],
  src: [SRC.deck, SRC.call, SRC.q1],
};

// Verbatim from the 26-Oct-2026 call (transcript filed 30-Oct-2026).
const quotes = [
  ['Lakshmipathy Deenadayalan, Chairman & MD', 'We expect flattish credit slippages and credit cost for the rest of the year, despite the industry headwinds.'],
  ['Srikanth Gopalakrishnan, Joint MD & CFO', 'At this point of time, our commentary stands that we are well poised to comfortably cross our AUM guidance that we have given to you.'],
  ['Srikanth Gopalakrishnan, Joint MD & CFO', 'The Opex has fully absorbed the impact of the collection infrastructure and both on the collection infrastructure and on the legal infrastructure, the cost has been fully baked in.'],
  ['Srikanth Gopalakrishnan, Joint MD & CFO', 'Our sense is that this number will trend down at least by 50-75 basis points over the next couple of years.'],
  ['Srikanth Gopalakrishnan, Joint MD & CFO', 'No, margin expansion is not possible, Nischint, because we are already seeing the effect of the repo rate increase on our existing borrowings.'],
  ['Srikanth Gopalakrishnan, Joint MD & CFO', 'Fresh disbursements will come in at 1% higher yields. Now, for that to get absorbed on the book will take 8 quarters or so.'],
  ['Srikanth Gopalakrishnan, Joint MD & CFO', 'So, you will see that number being a little sticky for the next couple of quarters.'],
].map(([who, text]) => ({ who, text, src: SRC.call.t }));

const bp = a => a.map(v => Math.round(v * 100));
const liq = f => f.liquidity.map((x, i) => r1(x / f.aum[i] * 100));
const estimates = {
  years: F.years,
  rows: [
    { k: 'AUM (₹ cr)', old: F0.aum, neu: F.aum, f: 'n0' },
    { k: 'Net interest income excl. fees (₹ cr)', old: F0.nii, neu: F.nii, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', old: F0.ppop, neu: F.ppop, f: 'n0' },
    { k: 'PAT (₹ cr)', old: F0.patAttrib, neu: F.patAttrib, f: 'n0' },
    { k: 'EPS (₹)', old: F0.eps, neu: F.eps, f: 'n1' }, // keep at index 4
    { k: 'Operating expenses (₹ cr)', old: F0.opex, neu: F.opex, f: 'n0' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: F0.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  // Rates in basis points (the page prints drivers to one decimal).
  drivers: [
    ['AUM growth (%)', F0.aumGrowth, F.aumGrowth],
    ['Yield on avg. AUM, engine basis (bp)', bp(F0.yieldOnAum), bp(F.yieldOnAum)],
    ['Fee and treasury income (bp of avg. AUM)', bp(F0.feePct), bp(F.feePct)],
    ['Cost of funds, engine basis (bp)', bp(F0.costOfFunds), bp(F.costOfFunds)],
    ['Opex (bp of avg. AUM)', bp(F0.opexPct), bp(F.opexPct)],
    ['Liquidity held (% of AUM)', liq(F0), liq(F)],
  ],
};
const mth = k => V.blend.methods.find(m => m.key === k), mth0 = k => M0.forecast.dcf.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const chgEps = F.eps.map((v, i) => (v / F0.eps[i] - 1) * 100);
const vsCore = pc(act.patCore, est.pat), vsRep = pc(act.pat, est.pat), vsPbt = pc(act.pbt, est.pbt), vsOpex = pc(act.opex, est.opex);
const dayMove = pc(CLOSE, PREV_CLOSE), sinceInit = pc(CLOSE, prev.price), weekFall = pc(PREV_CLOSE, PRE_WEEK);
const fwdBook = F.bvps[0] + (F.bvps[1] - F.bvps[0]) * 7 / 12; // book at Oct-27E, one year forward
const h1Pat = q1.pat + act.pat;
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-26', price, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Growth is back, but so are costs: core profit ${Math.abs(Math.round(vsCore))}% short of our path. FY28-29E up ${Math.round(chgEps[1])}-${Math.round(chgEps[2])}%, target ₹${n0(V.tp)}: ${rating}`,
  verdict: `Mixed. Record disbursements took AUM ${rel(pc(act.aum, est.aum))} our path and collections improved, but opex ran ${Math.round(vsOpex)}% above it, so PBT was ${rel(vsPbt)} our ₹${n0(est.pbt)} cr and PAT before a ₹19 cr tax write-back ${rel(vsCore)} (reported ₹${n0(act.pat)} cr, ${sg(vsRep)}). We raise opex by ~50 bp of AUM a year but add faster growth, loan repricing, less idle cash and recoveries: FY27E EPS ${sg(chgEps[0])}, FY28-29E ${sg(chgEps[1])} / ${sg(chgEps[2])}. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${CLOSE.toFixed(2)}, ${Math.abs(sinceInit).toFixed(0)}% below our initiation price, the upside is ${r1(upside).toFixed(1)}%: ${rating}.`,
  takeaways: [
    `Growth: AUM ₹${n0(act.aum)} cr, ${sg(pc(act.aum, q2fy26.aum))} YoY and ${sg(pc(act.aum, q1.aum))} QoQ (our path ${sg((g - 1) * 100)}); record disbursements ₹${n0(act.disb)} cr, ${sg(pc(act.disb, q2fy26.disb))} YoY. Loans above ₹5 lakh are now 26% of AUM (17% a year ago); 19 branches added. Management will "comfortably" beat its ~20% FY27 growth guide and may revise it after Q3.`,
    `Margins and costs: revenue ${ann(act, 'rev').toFixed(1)}% of average AUM (Q1 ${ann(q1, 'rev').toFixed(1)}%); finance cost fell ${Math.abs(pc(act.int, q1.int)).toFixed(1)}% QoQ because growth was funded from cash, not new debt. Opex ₹${n0(act.opex)} cr, ${sg(pc(act.opex, q2fy26.opex))} YoY (7.56% of AUM): the new collections and legal teams, legal fees on strong logins, CSR. PPOP ₹${n0(act.ppop)} cr, only ${sg(pc(act.ppop, q2fy26.ppop))} YoY.`,
    `Asset quality: better early buckets, sticky NPAs. 30+ DPD ${act.dpd30.toFixed(2)}% (Q1 ${q1.dpd30.toFixed(2)}%), 1+ DPD 15.2% (16.7%), Stage 2 8.0% (8.9%), collection efficiency 98.2%; but gross NPA ${act.gnpa.toFixed(2)}% (${q1.gnpa.toFixed(2)}%) and Stage 3 loans +7% QoQ. Credit cost ₹${n0(act.prov)} cr = ${ann(act, 'prov').toFixed(2)}% of AUM, guided flat for H2.`,
    `What changed: opex +50 bp of AUM a year (CFO: 7.35-7.40% this year, 50-75 bp lower in two years); AUM growth ${F.aumGrowth.join('/')}% (was ${F0.aumGrowth.join('/')}%); new loans priced ~1% higher from October; liquidity held at 10% of AUM (was 18%), so fewer borrowings and less treasury income; recoveries higher. Method and ${pb.mult}x Sep-28E book unchanged.`,
  ],
  results, ops, quotes,
  view: [
    `The quarter supports the growth half of our thesis and tests the cost half. Growth has returned faster than we assumed (H1 AUM +${pc(act.aum, q1.open).toFixed(1)}%) and early-bucket collections are the best in years, but loan losses are not easing yet (1.8% of AUM, guided flat for H2) and gross NPA stays "sticky" until loans are settled, ~2 years without SARFAESI. The new fact is the cost of the repair: the collections and legal verticals are permanent, so opex runs ~7.4% of AUM, not the 6.85% we had. That is why PBT missed our path by ${Math.abs(vsPbt).toFixed(1)}% despite ${Math.abs(pc(act.int, est.int)).toFixed(0)}% lower funding cost. H1 PAT ₹${n0(h1Pat)} cr is ${r1(h1Pat / F0.patAttrib[0] * 100)}% of our old FY27E.`,
    `Estimates: opex ${F.opexPct.map(x => x.toFixed(2)).join(' / ')}% of AUM (was ${F0.opexPct.map(x => x.toFixed(2)).join(' / ')}%) costs ₹57 / 72 / 90 cr of FY27-29E PAT. Offsets: AUM growth ${F.aumGrowth.join(' / ')}% (+₹12 / 33 / 46 cr); liquidity held at 10% of AUM, not 18%, as the company's own cash-flow schedule implies: less borrowing and less treasury income (fees 1.15 / 1.10%), net +₹43 / 53 / 66 cr (FY27E funding cost is 8.2% on the engine's average because H1 borrowings averaged ~₹7,950 cr, below the ₹8,200 cr opening); yield ${F.yieldOnAum[0].toFixed(2)}% in FY27E, then +10 / +25 bp on our old FY28-29E as the October repricing builds (−₹28 / +12 / +40 cr); recoveries (+₹12 / 18 / 25 cr); the tax write-back (+₹19 cr). Credit cost unchanged. EPS ${sg(chgEps[0])} / ${sg(chgEps[1])} / ${sg(chgEps[2])}; ROE ${F.roe.map(x => x.toFixed(1)).join(' / ')}%.`,
    `The market has gone the other way: the stock fell ${Math.abs(weekFall).toFixed(1)}% from ₹${PRE_WEEK} on 16-Oct to ₹${PREV_CLOSE} on 26-Oct (7.5% on results day, before the after-market release) as listed lenders sold off (week to 23-Oct: CreditAccess −16.7%, Aptus −11.7%, Manappuram −11.6%), and rose ${dayMove.toFixed(1)}% on 27-Oct. At ~${r1(CLOSE / fwdBook)}x one-year-forward book for a 15-17% ROE against our ${r1(V.ke)}% cost of equity, it trades below our 1.4x bear multiple. What would change our view: H2 credit cost above 1.8%, opex not falling in FY28, or drought in north Karnataka, MP and Maharashtra (17% of AUM) reaching collections.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${jpb.mult.toFixed(2)}x Sep-27E book: (ROE 16 − g 10) ÷ (Ke ${r1(V.ke)} − g 10)`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 16%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(1)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged: ${pb.mult}x Sep-28E book (the street's method), from Five-Star's own forward P/B median since Mar-2023 (2.71x) × the small-ticket set's 33.6% de-rating; the quarter changes earnings, not that evidence. Sep-28E BVPS ₹${mth0('pb').metric.toFixed(1)} → ₹${pb.metric.toFixed(1)}. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${rel(upside)} the 27-Oct close of ₹${CLOSE.toFixed(2)} (~${r1(V.tp / pe.metric)}x Sep-28E EPS); the initiation's post-break 1.6x gives ~₹${n0(Math.round(1.6 * pb.metric / 10) * 10)}. No post-results broker note by 27-Oct; last street target Motilal Oswal BUY ₹685 (11-Sep-2026).`,
    scen: [['Bear', SC.bear.tp, '1.4x: a second leg of stress or a longer hike cycle; AUM +16/14/13%, credit cost ~2.3-2.5%, funding +25 bp, yield −30 bp; long-run ROE 13%'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '2.2x: AUM +25/23/22%, credit cost ~1.35-1.55%, yield +10 bp; long-run ROE 18% as leverage rises']],
  },
  risks: [
    'Asset quality: gross NPA 3.48% is sticky; 35-40% of customers also hold microfinance loans; AP, TN and Telangana are 82% of AUM.',
    'Costs: if opex does not fall from ~7.5% of AUM, each 10 bp costs ~₹18 cr of FY28E pre-tax profit (~1% of EPS).',
    'Rates: ~70% of borrowings float; each 25 bp repo hike adds 10-20 bp to funding cost; loans reprice over ~8 quarters.',
    'Growth quality: larger tickets (26% of AUM above ₹5 lakh) and top-ups (10-15% of disbursements) are unseasoned.',
  ],
  estimates,
  keyFinNote: 'Lender layout: Revenue = interest income plus fees and treasury income; "EBITDA" is the engine\'s proxy (profit after credit cost, before depreciation and tax), not a lender metric. FY27E includes the ₹18.75 cr Q2 tax write-back.',
  asOfNote: 'Written with information public by the close on 27-Oct-2026: the Q2FY27 results and investor presentation (filed 26-Oct-2026 after market hours), the earnings call held on the evening of 26-Oct-2026 (quotes from the transcript filed on 30-Oct-2026), results-day news, and the 27-Oct-2026 closing price (Screener.in daily series). No pre-results consensus or post-results broker note was found. The model does not yet contain the September quarter (the engine treats results as public 45 days after quarter-end); the quarter\'s figures are in this note.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${r1(est.pat)} vs act ${act.pat} (${sp(vsRep)}; core ${sp(vsCore)}); PBT est ${r1(est.pbt)} act ${r1(act.pbt)}; rev est ${r1(est.rev)} act ${act.rev}; int est ${r1(est.int)}; opex est ${r1(est.opex)}; prov est ${r1(est.prov)}; TI est ${r1(est.ti)} act ${r1(act.ti)}; AUM est ${Math.round(est.aum)}; EPS chg ${chgEps.map(r1).join('/')}; fwd P/B ${r1(CLOSE / fwdBook)}x`);

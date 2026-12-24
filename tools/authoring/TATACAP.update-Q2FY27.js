// Tata Capital Q2FY27 results update (dated 28-Oct-2026: board meeting and results 27-Oct-2026, earnings call the
// same evening; Wednesday 28-Oct-2026 is the next trading day).
// Writes data/raw/TATACAP/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/TATACAP.json; the old (initiation) figures from the frozen initiation model
// public/frozen/TATACAP.json and history.json events[0].
// Usage: node src/model.js TATACAP && node tools/authoring/TATACAP.update-Q2FY27.js && node src/model.js TATACAP
// Do NOT run tools/authoring/TATACAP.js after this: it would rewrite the 30-Sep initiation text.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'TATACAP';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-28';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sp = v => (v < 0 ? `(${Math.abs(r1(v))}%)` : `+${r1(v)}%`);

const SRC = {
  pr: { t: 'Tata Capital press release, "Financial Results for Q2FY27", 27-Oct-2026', url: 'https://www.tatacapital.com/content/dam/tata-capital/pdf/investors-and-financial-reports/financials/tcl/press-release-q2-fy-27.pdf' },
  ppt: { t: 'Tata Capital Q2FY27 investor presentation, 27-Oct-2026', url: 'https://www.tatacapital.com/content/dam/tata-capital/pdf/investors-and-financial-reports/financials/tcl/investor-presentation-q2-fy-27.pdf' },
  call: { t: 'Tata Capital Q2FY27 earnings conference call, 27-Oct-2026 (transcript on the company website)', url: 'https://www.tatacapital.com/content/dam/tata-capital/pdf/investors-and-financial-reports/financials/tcl/earnings-conference-call-transcript-q2-fy-27.pdf' },
  fpj: { t: 'Free Press Journal, "Tata Capital Q2 results: net profit jumps 51% to ₹1,660 crore" (27-Oct-2026, statement line items)', url: 'https://www.freepressjournal.in/business/tata-capital-q2-results-net-profit-jumps-51-to-1660-crore-as-revenue-rises-21' },
  bt: { t: 'Business Today, "Tata Capital confident of meeting FY28 guidance; brokerages\' share price targets post Q2 earnings" (28-Oct-2026, 09:11 IST): Nuvama, Motilal Oswal, Systematix', url: 'https://www.businesstoday.in/markets/stocks/story/tata-capital-confident-of-meeting-fy28-guidance-brokerages-share-price-targets-post-q2-earnings-564139-2026-10-28' },
  scr: { t: 'Screener.in (consolidated quarterly results; daily closing price)', url: 'https://www.screener.in/company/TATACAP/consolidated/' },
};

// Company-reported consolidated lines (₹ cr; press release / presentation p20). PAT and EPS attributable to owners.
// Investment income in Q2FY27 includes a ₹186 cr gain on derecognition of an associate held by a PE fund; only
// ₹27 cr of it reaches Tata Capital's PAT (CFO on the call), the rest goes to the fund's other LPs (minority interest).
const q2fy26 = { aum: 243896, aum0: 237508, nii: 3006, fee: 663, inv: 105, opex: 1497, prov: 773, pbt: 1504, pat: 1097, eps: 2.73, gs3: 2.2, ns3: 1.1, cof: 7.4 };
const q1 = { aum: 290502, aum0: 277275, nii: 3571, fee: 692, inv: 193, opex: 1621, prov: 676, pbt: 2159, pat: 1547, eps: 3.65, gs3: 1.9, ns3: 0.8, cof: 7.28 };
const act = { aum: 308030, aum0: 290502, nii: 3696, fee: 725, inv: 255, opex: 1651, prov: 645, pbt: 2380, pat: 1660, eps: 3.91, gs3: 1.9, ns3: 0.8, cof: 7.33 };
for (const o of [q2fy26, q1, act]) { o.avg = (o.aum0 + o.aum) / 2; o.nti = o.nii + o.fee + o.inv; o.ppop = o.nti - o.opex; }

// GAM's implied Q2 estimate (initiation, frozen model): AUM compounds evenly from the Q1 actual to the FY27E
// closing AUM; each engine line = (FY27E total − Q1 actual) spread over Q2-Q4 in proportion to average AUM.
// Q1 on the engine basis (Screener consolidated): interest income 7,941 (NII 3,571 + finance cost 4,370),
// fees & investment income 881, opex incl. depreciation 1,621, provisions 676, other income 4.
const q1e = { ii: 7941, fee: 881, int: 4370, opex: 1621, prov: 676, oi: 4 };
const g = Math.pow(F0.aum[0] / q1.aum, 1 / 3);
const aumQ = [q1.aum * g, q1.aum * g * g, F0.aum[0]];
const avgQ = [(q1.aum + aumQ[0]) / 2, (aumQ[0] + aumQ[1]) / 2, (aumQ[1] + aumQ[2]) / 2];
const share = avgQ[0] / (avgQ[0] + avgQ[1] + avgQ[2]);
const est = { aum: aumQ[0], avg: avgQ[0] };
est.nii = ((F0.interestIncome[0] - q1e.ii) - (F0.interest[0] - q1e.int)) * share;
est.feeInv = (F0.feeIncome[0] - q1e.fee) * share; est.oi = (F0.otherIncome[0] - q1e.oi) / 3;
est.nti = est.nii + est.feeInv + est.oi; est.opex = (F0.opex[0] - q1e.opex) * share; est.prov = (F0.provisions[0] - q1e.prov) * share;
est.ppop = est.nti - est.opex; est.pbt = est.ppop - est.prov;
est.pat = est.pbt * (1 - F0.taxRate[0] / 100) * (1 - 0.03); est.eps = est.pat / 424.5; // 3% minorities; company's weighted share count
const ann = (o, k) => o[k] * 4 / o.avg * 100;
act.feeInv = act.fee + act.inv; q1.feeInv = q1.fee + q1.inv; q2fy26.feeInv = q2fy26.fee + q2fy26.inv;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'AUM (₹ cr)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: q2fy26.nii, q: q1.nii, f: 'n0' },
    { k: 'NII / avg. AUM, annualised (%)', a: ann(act, 'nii'), e: ann(est, 'nii'), c: null, y: ann(q2fy26, 'nii'), q: ann(q1, 'nii'), f: 'n2', bp: true },
    { k: 'Fee & investment income (₹ cr)', a: act.feeInv, e: est.feeInv, c: null, y: q2fy26.feeInv, q: q1.feeInv, f: 'n0', note: 'Q2 includes a ₹186 cr associate gain' },
    { k: 'Net total income (₹ cr)', a: act.nti, e: est.nti, c: null, y: q2fy26.nti, q: q1.nti, f: 'n0' },
    { k: 'Operating expenses (₹ cr)', a: act.opex, e: est.opex, c: null, y: q2fy26.opex, q: q1.opex, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: q2fy26.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Loan losses & provisions (₹ cr)', a: act.prov, e: est.prov, c: null, y: q2fy26.prov, q: q1.prov, f: 'n0' },
    { k: 'Credit cost, % avg. AUM (ann.)', a: ann(act, 'prov'), e: ann(est, 'prov'), c: null, y: ann(q2fy26, 'prov'), q: ann(q1, 'prov'), f: 'n2', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, attributable (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'Gross Stage 3 (%)', a: act.gs3, e: null, c: null, y: q2fy26.gs3, q: q1.gs3, f: 'n2', bp: true },
    { k: 'Net Stage 3 (%)', a: act.ns3, e: null, c: null, y: q2fy26.ns3, q: q1.ns3, f: 'n2', bp: true },
  ],
  note: `GAM est. = the initiation's FY27E path: AUM compounding ${r1((g - 1) * 100)}% a quarter from Q1 to the FY27E ₹${n0(F0.aum[0])} cr (+22%); each line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to average AUM (Q2 share ${r1(share * 100)}%); tax ${F0.taxRate[0]}%, minorities 3%, 424.5 cr weighted shares. Company-reported consolidated lines; PAT and EPS attributable to owners. Q2 PBT includes a ₹186 cr gain on an associate exited by a private-equity fund, of which only ₹27 cr reaches PAT (the rest is minority interest): this is why consolidated PAT on Screener is ₹1,832 cr. Excluding the gain, fee & investment income was ~₹794 cr and PBT ~₹2,194 cr. Higher is worse for opex, provisions, credit cost and Stage 3: read their tags inversely. No consensus poll was found.`,
  src: [SRC.pr, SRC.ppt, SRC.fpj, SRC.scr],
};

// AUM by segment (₹ cr): Jun-26, Sep-26, Sep-25 (presentation p14). The page labels the two tables "Industry
// vertical" and "Geography" and the columns "QoQ CC" / "YoY CC": here they are AUM growth QoQ and YoY in %.
const retail = [['Home loans', 46052, 48163, 41096], ['Loan against property', 41250, 43617, 33578], ['Personal / business loans', 26202, 28076, 23373], ['CEQ / two-wheeler', 14351, 14758, 12842], ['Other retail', 15181, 16464, 12145], ['Retail ex-Motor Finance', 143035, 151077, 123035]];
const other = [['SME', 80567, 88500, 64099], ['Corporate', 42456, 44862, 28441], ['Total ex-Motor Finance', 266057, 284439, 215574], ['Motor Finance', 24445, 23591, 28322], ['Total AUM', q1.aum, act.aum, q2fy26.aum]];
const gr = ([k, a, b, c]) => [`${k} AUM (₹${n0(b)} cr)`, r1((b / a - 1) * 100), r1((b / c - 1) * 100)];
const ops = {
  verticals: retail.map(gr),
  geos: other.map(gr),
  kpis: [
    ['Disbursements (₹ cr)', '51,665', '—', '+29% YoY; high-margin products +40% YoY'],
    ['High-margin retail AUM growth YoY (%)', '14', '10', 'PL, BL, MFI, affordable/micro HL & LAP, 2W, vehicle finance; ~25% of AUM'],
    ['Cost of borrowings (%)', '7.33', '7.28', 'PLR +25 bp (TCL) / +20 bp (TCHFL) from 1-Nov-2026'],
    ['Cost-to-income (%)', '35.3', '36.4', 'Q2FY26 39.7%; opex 2.3% of avg. loans; headcount +6% YoY'],
    ['Credit cost, company (%)', '0.9', '1.0', 'On average net loans; Q2FY26 1.3%'],
    ['GS3 / NS3 / PCR (%)', '1.9 / 0.8 / 58.6', '1.9 / 0.8 / 56.9', 'Motor Finance GS3 8.7% (Q1 7.9%): seasonal and a shrinking book'],
    ['ROA / ROE, annualised (%)', '2.3 / 14.0', '2.3 / 13.7', 'ROA ex-Motor Finance 2.5%; FY28 guide 2.5-2.7% / 17-18%'],
    ['CRAR / CET1, standalone (%)', '17.3 / 14.7', '18.5 / 15.6', 'Capital raise planned for H2FY28; borrowings 5.5x equity'],
    ['TCHFL AUM / PAT (₹ cr)', '95,098 / 552', '89,416 / 532', 'Housing subsidiary: AUM +26% YoY, ROE 18.0%'],
  ],
  src: [SRC.ppt, SRC.call, SRC.pr],
};

const quotes = [
  ['Rajiv Sabharwal, MD & CEO', 'As far as NIM is concerned, we\'ve seen a drop in Q2 compared to Q1 by about 10 basis points ... about 5 bps happening because of increase in cost of funds ... And another 5 bps impact is happening more because of competitive intensity in the prime home loans business.', 'call'],
  ['Rajiv Sabharwal, MD & CEO', 'Q2 will see some moderation. Q3 will see stability or marginal improvement and Q4, a distinct improvement as far as NIM plus fee is concerned.', 'call'],
  ['Rajiv Sabharwal, MD & CEO', 'We are fairly confident of meeting each of these requirements. In fact, some of them we have already met ... We don\'t want to revise anything. We will look at the end of the year if we want to revise on the upward side.', 'call'],
  ['Rajiv Sabharwal, MD & CEO', 'We expect the portfolio to stabilize in Q3 and start growing from Q4. That\'s the plan as far as Motor Finance is concerned.', 'call'],
  ['Rajiv Sabharwal, MD & CEO', 'On the capital, based on the current growth plans, we expect to raise capital sometime towards the second half of FY28.', 'call'],
  ['Rakesh Bhatia, CFO', 'During the quarter, one of the funds made the exit from one of the portfolio companies, which was classified as associate ... a gain of INR186 crores. But if I take out the amount which pertains to the other LPs, only INR27 crores of it flow into the PAT of Tata Capital.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const estimates = {
  years: F.years,
  rows: [
    { k: 'AUM (₹ cr)', old: F0.aum, neu: F.aum, f: 'n0' },
    { k: 'Net interest income (₹ cr)', old: F0.nii, neu: F.nii, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', old: F0.ppop, neu: F.ppop, f: 'n0' },
    { k: 'PAT, attributable (₹ cr)', old: F0.patAttrib, neu: F.patAttrib, f: 'n0' },
    { k: 'EPS (₹)', old: F0.eps, neu: F.eps, f: 'n1' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: F0.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  drivers: [
    ['AUM growth (%)', F0.aumGrowth, F.aumGrowth],
    ['Yield on AUM (%)', F0.yieldOnAum, F.yieldOnAum],
    ['Cost of funds (%)', F0.costOfFunds, F.costOfFunds],
    ['Opex (% avg. AUM)', F0.opexPct, F.opexPct],
    ['Credit cost (% avg. AUM)', F0.creditCost, F.creditCost],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const pb0 = M0.forecast.dcf.blend.methods.find(m => m.key === 'pb');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const chgEps = F.eps.map((v, i) => (v / F0.eps[i] - 1) * 100);
const v = (a, e) => (a / e - 1) * 100;
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Growth and credit beat, margin dips as funding costs turn: EPS up 0.5-2%, target ₹350 kept, HOLD',
  verdict: `A clean beat: PAT ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr (${sp(v(act.pat, est.pat))}) on faster AUM growth, lower credit cost and opex, partly offset by a ~10 bp NIM dip. We raise FY27-29E EPS by ${sp(chgEps[0])} / ${sp(chgEps[1])} / ${sp(chgEps[2])}; Sep-28E book barely moves, so the target stays ₹${n0(V.tp)}. At ₹${n0(M.price.last)}, ${r1(upside)}% upside: HOLD.`,
  takeaways: [
    `AUM ₹${n0(act.aum)} cr, +26% YoY and +6.0% QoQ (our path ~${r1((g - 1) * 100)}% a quarter); ex-Motor Finance +32% / +7%. SME (+9.8% QoQ, supply-chain finance into the festive season) supplied 45% of the quarter's growth; disbursements +29% YoY. Motor Finance run-off slowed to ₹854 cr and should stop in Q3.`,
    `NII ₹${n0(act.nii)} cr (+23% YoY) was ${sp(v(act.nii, est.nii))} vs our path: NII/avg. AUM fell to ${ann(act, 'nii').toFixed(2)}% (Q1 ${ann(q1, 'nii').toFixed(2)}%) as cost of funds rose 5 bp to 7.33% and prime home loans got more competitive. Cost-to-income improved to 35.3% (39.7% a year ago).`,
    `Credit cost 0.9% (company), ₹${n0(act.prov)} cr vs our ₹${n0(est.prov)} cr; GS3 1.9% / NS3 0.8% flat and PCR up to 58.6%. PBT includes a ₹186 cr private-equity associate gain, but only ₹27 cr reached PAT: the beat is underlying.`,
    `What changed: the repo hike (and ~2 more expected by management) lifts our cost of funds 5-15 bp, offset from FY28E by PLR hikes on the 66% floating book; we raise FY27E AUM growth to 24%, cut FY27E credit cost to 0.95% and opex by 2-3 bp. Method and multiple unchanged (2.3x Sep-28E book); target ₹${n0(V.tp)}, inside the post-results street range of ₹340-400.`,
  ],
  results, ops, quotes,
  view: [
    'Our initiation thesis was a well-run, prime lender whose ROE climbs only slowly towards the mid-teens because margins are thin and equity is ample. Q2 fits it: ROE 14.0% (13.7% in Q1) came from operating leverage (headcount +6% against AUM +26%) and benign credit, not from margin, which slipped ~10 bp. Asset quality outside Motor Finance keeps improving (GS3 ex-Motor Finance 1.3%, from 1.6% a year ago), and Motor Finance is now under 8% of AUM.',
    'The new debate is rates. RBI raised the repo rate by 25 bp in October and management expects about two more hikes this year, with surplus liquidity already down to below ₹1 lakh cr. Tata Capital is better placed than most NBFCs (66% of loans floating against 48% of liabilities), and it has passed on 20-25 bp from 1-Nov; management guides NIM plus fees stable in Q3 and up in Q4. We raise cost of funds by 5 bp in FY27E and 10-15 bp in FY28-29E and lift FY28-29E yields 5-10 bp: NII is broadly unchanged.',
    `Net, attributable PAT rises ${sp((F.patAttrib[0] / F0.patAttrib[0] - 1) * 100)} / ${sp((F.patAttrib[1] / F0.patAttrib[1] - 1) * 100)} / ${sp((F.patAttrib[2] / F0.patAttrib[2] - 1) * 100)} for FY27-29E, mostly from growth and credit cost. ROE reaches ${r1(F.roe[2])}% in FY29E, still below the 17-18% FY28 guide, which we think needs both the high-margin mix and the sub-1% credit cost to hold through a rate cycle. Capital: Tier 1 fell to 14.7% and a raise is planned for H2FY28; we do not model it (dilutive only if priced below book).`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${r1(jpb.mult)}x Sep-27E book: (ROE 15 − g 10) ÷ (Ke ${r1(V.ke)} − g 10)`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 15%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged: 2.3x Sep-28E book (bull 2.6x, bear 2.0x), derived at initiation from Tata Capital's own forward P/B since listing and the lender sector's de-rating; the quarter changes earnings slightly, not the evidence behind the multiple. Sep-28E book is ₹${r1(pb.metric)} (was ₹${r1(pb0.metric)}). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(upside)}% above the 28-Oct-2026 close of ₹${n0(M.price.last)}; implied ~${r1(V.tp / pe.metric)}x Sep-28E EPS. The stock rose 2.9% on 28-Oct from ₹300.45. Post-results broker targets on file (28-Oct): Motilal Oswal ₹340 (Neutral, 2.2x Sep-28E book), Nuvama ₹400 (Buy, was ₹415) and Systematix ₹400: our target sits inside that range.`,
    scen: [['Bear', SC.bear.tp, '2.0x: a credit cycle reaches the young book (credit cost ~1.5%), growth 16-18%, funding +20 bp'], ['Base', V.tp, '2.3x Sep-28E book'], ['Bull', SC.bull.tp, '2.6x: guidance delivered, AUM +25-27%, credit cost ~0.85%, long-run ROE 17%']],
  },
  risks: [
    'Upside: NIM plus fees recover faster in Q4 as PLR hikes and the high-margin mix kick in; ROE guidance (17-18% by FY28) met.',
    'Rates: two more repo hikes and tighter liquidity raise marginal funding costs faster than floating assets reprice; prime home-loan competition from banks.',
    'Regulation: draft IRDAI limits on lenders\' insurance commissions and RBI rules on revolving credit could cut fee income (management: "premature to quantify").',
    'Credit: drought and El Nino, higher fuel-linked costs for SME borrowers (screens tightened), Motor Finance GS3 at 8.7%.',
    'Capital: Tier 1 14.7%; a raise is planned for H2FY28 and would dilute EPS (and book if priced below it).',
  ],
  estimates,
  asOfNote: `Written with information public by the close on 28-Oct-2026: the 27-Oct-2026 results, press release, investor presentation and earnings call (27-Oct-2026; the transcript posted on the company website is quoted for the call held that day), results-day news, broker targets of 28-Oct-2026 and the 28-Oct-2026 closing price (Screener.in daily series). The operating-metrics tables show AUM growth QoQ and YoY by segment (the page\'s fixed "Industry vertical" / "Geography" and "CC" labels do not apply to a lender). Note: the Key financials table is the generic layout: "Revenue" is interest plus fee income, "EBITDA" is the engine\'s pre-tax operating line, and PAT/EPS there include minority interest; our attributable EPS is ₹${r1(F.eps[0])} / ${r1(F.eps[1])} / ${r1(F.eps[2])} for FY27-29E (Change in Estimates), i.e. ${r1(M.price.last / F.eps[0])}x / ${r1(M.price.last / F.eps[1])}x / ${r1(M.price.last / F.eps[2])}x at ₹${n0(M.price.last)}; its FY26 one-off footnote is not meaningful for Tata Capital (FY26 non-recurring items were ₹33 cr, labour codes). The sidebar\'s "Bloomberg" code and "Method" are page defaults: our method is P/B on Sep-28E book.`,
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est NII ${Math.round(est.nii)} vs ${act.nii}; prov ${Math.round(est.prov)} vs ${act.prov}; opex ${Math.round(est.opex)} vs ${act.opex}; AUM ${Math.round(est.aum)}; EPS chg ${chgEps.map(r1).join('/')}`);

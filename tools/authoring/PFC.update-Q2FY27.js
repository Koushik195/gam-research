// Power Finance Corporation Q2FY27 results update (dated 5-Nov-2026: board meeting 4-Nov-2026 12:00-13:50 IST,
// results filed the same day; Thursday 5-Nov-2026 is the next trading day).
// Writes data/raw/PFC/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/PFC.json; the old (initiation) figures from the frozen initiation model public/frozen/PFC.json
// and history.json events[0]. Standalone basis throughout (as the initiation).
// Usage: node src/model.js PFC && node tools/authoring/PFC.sotp.js && node src/model.js PFC
//        && node tools/authoring/PFC.update-Q2FY27.js && node src/model.js PFC
// Do NOT run tools/authoring/PFC.js after this: it has no as-of guard and would rewrite the 30-Sep initiation text.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'PFC';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F, V0 = M0.forecast.dcf;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sp = v => (v < 0 ? `(${Math.abs(r1(v))}%)` : `+${r1(v)}%`);
const v = (a, e) => (a / e - 1) * 100;

const SRC = {
  pres: { t: 'PFC investor presentation, quarter ended 30-Sep-2026 (H1FY27), posted with the results on 4-Nov-2026', url: 'https://cms.pfcindia.co.in/media/filer_public/1d/7e/1d7e3ea4-ea7d-4a7d-bb2b-5520126d5ed1/investor_presentation_h127.pdf' },
  psu: { t: 'PSU Connect, "PFC Q2 PAT at ₹4,987 Cr; Declares ₹4.10 Interim Dividend" (4-Nov-2026; standalone results, board meeting 12:00-13:50 IST)', url: 'https://www.psuconnect.in/financial/pfc-q2-pat-at-4-987-cr-declares-4-10-interim-dividend' },
  ppd: { t: 'Power Peak Digest, "PFC Q2 FY27 net profit falls 2% to Rs 7,682 crore" (5-Nov-2026; consolidated, CRAR, tax refund)', url: 'https://powerpeakdigest.com/pfc-q2-fy27-net-profit-falls-2-rs-7682-crore/' },
  st: { t: 'Sarkaritel, PFC Q2 FY27 results (5-Nov-2026, 07:49 IST; group and standalone highlights)', url: 'https://www.sarkaritel.com/pfc-q2-fy27-results-h1-profit-dividend/' },
  scr: { t: 'Screener.in standalone quarterly results and daily closing prices (PFC, REC)', url: 'https://www.screener.in/company/PFC/' },
};

// Quarterly P&L on the engine's basis (standalone, ₹ cr). Interest income and finance cost from the presentation;
// fee & other operating income = Screener revenue − interest income (REC and other dividends, fees); "costs" =
// Screener's Expenses line + depreciation = running costs + impairment + net FX translation, which the results
// material public by 5-Nov does not split. Book = gross loan assets (company).
const q2fy26 = { book: 561209, prevBook: 570045 / 1.037, ii: 13473, rev: 14756, int: 8183, cost: 1028 + 6, oi: 1, pbt: 5540, pat: 4462, eps: 13.52, gs3: 1.87, ns3: 0.37 };
const q1 = { book: 570045, prevBook: 580115, ii: 13737, rev: 13993, int: 8503, cost: -430 + 9, oi: 2, pbt: 5913, pat: 4745, eps: 14.38, gs3: 1.11, ns3: 0.15 };
const act = { book: 572524, prevBook: 570045, ii: 13657, rev: 14793, int: 8536, cost: 274 + 7, oi: 180, pbt: 6157, pat: 4987, eps: 15.11, gs3: 0.91, ns3: 0.15 };
for (const o of [q2fy26, q1, act]) { o.fee = o.rev - o.ii; o.nii = o.ii - o.int; o.nti = o.nii + o.fee; o.pre = o.nti - o.cost; o.avg = (o.prevBook + o.book) / 2; }

// GAM's implied Q2 estimate (initiation, frozen model): the loan book compounds evenly from the Q1 actual to the
// FY27E ₹6,14,922 cr (+6%); each P&L line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to
// average book; other income a third of the remainder; tax 19.5%; 330.01 cr shares.
const g = Math.pow(F0.aum[0] / q1.book, 1 / 3);
const bk = [q1.book * g, q1.book * g * g, F0.aum[0]];
const avgQ = [(q1.book + bk[0]) / 2, (bk[0] + bk[1]) / 2, (bk[1] + bk[2]) / 2];
const share = avgQ[0] / (avgQ[0] + avgQ[1] + avgQ[2]);
const est = { book: bk[0], avg: avgQ[0] };
est.ii = (F0.interestIncome[0] - q1.ii) * share; est.fee = (F0.feeIncome[0] - q1.fee) * share; est.int = (F0.interest[0] - q1.int) * share;
est.cost = (F0.opex[0] + F0.provisions[0] - q1.cost) * share; est.oi = (F0.otherIncome[0] - q1.oi) / 3;
est.nii = est.ii - est.int; est.nti = est.nii + est.fee; est.pre = est.nti - est.cost; est.pbt = est.pre + est.oi;
est.pat = est.pbt * (1 - F0.taxRate[0] / 100); est.eps = est.pat / F0.sharesOut[0];
const ann = (o, k) => o[k] * 4 / o.avg * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Gross loan assets (₹ cr)', a: act.book, e: est.book, c: null, y: q2fy26.book, q: q1.book, f: 'n0' },
    { k: 'Interest income (₹ cr)', a: act.ii, e: est.ii, c: null, y: q2fy26.ii, q: q1.ii, f: 'n0' },
    { k: 'Yield, % avg. loans (ann.)', a: ann(act, 'ii'), e: ann(est, 'ii'), c: null, y: ann(q2fy26, 'ii'), q: ann(q1, 'ii'), f: 'n2', bp: true },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: q2fy26.int, q: q1.int, f: 'n0' },
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: q2fy26.nii, q: q1.nii, f: 'n0' },
    { k: 'NII / avg. loans, ann. (%)', a: ann(act, 'nii'), e: ann(est, 'nii'), c: null, y: ann(q2fy26, 'nii'), q: ann(q1, 'nii'), f: 'n2', bp: true },
    { k: 'Dividend, fee & other op. income (₹ cr)', a: act.fee, e: est.fee, c: null, y: q2fy26.fee, q: q1.fee, f: 'n0' },
    { k: 'Costs + impairment + FX, net (₹ cr)', a: act.cost, e: est.cost, c: null, y: q2fy26.cost, q: q1.cost, f: 'n0' },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: null, q: null, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'Gross Stage 3 (%)', a: act.gs3, e: null, c: null, y: q2fy26.gs3, q: q1.gs3, f: 'n2', bp: true },
    { k: 'Net Stage 3 (%)', a: act.ns3, e: null, c: null, y: q2fy26.ns3, q: q1.ns3, f: 'n2', bp: true },
  ],
  note: `Standalone. GAM est. = the initiation's FY27E path: loan book compounding ${r1((g - 1) * 100)}% a quarter from Q1 to the FY27E ₹${n0(F0.aum[0])} cr (+6%); each P&L line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to average book (Q2 share ${r1(share * 100)}%); tax ${F0.taxRate[0]}%, ${r1(F0.sharesOut[0])} cr shares. "Costs + impairment + FX" = Screener's expense line plus depreciation (impairment is not split out in the material public by 5-Nov): Q1 was a net write-back. Yield and NII ratios are GAM's (company: yield 9.57%, cost of funds 7.17%, spread 2.40%, NIM 3.51% for H1). Other income was ₹1 cr in Q2FY26 and ₹2 cr in Q1FY27 (growth rates not meaningful). Q2FY26 average book uses Jun-25 ≈ Jun-26 ÷ 1.037. Higher is worse for finance cost, costs and Stage 3: read their tags inversely. No consensus poll was found.`,
  src: [SRC.pres, SRC.psu, SRC.scr],
};

// Loan book by segment (₹ cr, Sep-26 vs Sep-25; QoQ not disclosed by segment) and Q2 disbursements vs Q2FY26.
// The page labels the two tables "Industry vertical" / "Geography" and the columns "QoQ CC" / "YoY CC": here they are
// loan book and disbursements by segment, QoQ (not disclosed: –) and YoY in %.
const book = [['Conventional generation', 189713, 173992], ['Renewables incl. large hydro', 89309, 84679], ['Transmission', 43212, 39648], ['Distribution', 187824, 200123], ['Infra & logistics', 45738, 50339], ['Others', 16728, 12498], ['Government sector', 437521, 425568], ['Private sector', 135003, 135640]];
const disb = [['Generation', 16144, 14951], ['Transmission', 1392, 2676], ['Distribution', 12539, 26171], ['Infra & logistics', 2032, 1887], ['Others', 2024, 4157], ['Government sector', 26704, 34766], ['Private sector', 7427, 15076], ['Total', 34131, 49841]];
const ops = {
  verticals: book.map(([k, a, b]) => [`Loans: ${k} (₹${n0(a)} cr)`, null, r1(v(a, b))]),
  geos: disb.map(([k, a, b]) => [`Disb. Q2: ${k} (₹${n0(a)} cr)`, k === 'Total' ? r1(v(a, 20176)) : null, r1(v(a, b))]),
  kpis: [
    ['Disbursements (₹ cr)', '34,131', '20,176', 'H1 ₹54,307 cr vs ₹85,994 cr in H1FY26 (−37%); distribution −52% YoY'],
    ['Gross loan assets (₹ cr)', '5,72,524', '5,70,045', '+0.4% QoQ, +2.0% YoY, −1.3% since Mar-26 (₹5,80,115 cr)'],
    ['Yield / cost of funds, company (%)', '9.57 / 7.17 (H1)', '9.56 / 7.07', 'FY26 9.96 / 7.50; spread 2.40% (FY26 2.46%)'],
    ['NIM on earning assets, company (%)', '3.51 (H1)', '—', 'FY26 3.55%, H1FY26 3.62%'],
    ['Stage 3 (₹ cr)', '5,199', '~6,330', '9 NCLT projects ₹4,345 cr (89% cover); 9 outside NCLT ₹854 cr (54%)'],
    ['Stage 3 cover / total provisions', '83% / ₹8,535 cr', '—', 'Total provisions 1.49% of loans; Stage 1-2 cover 0.74%'],
    ['CRAR / Tier 1 (%)', '23.89 / 22.61', '23.35 / 21.97', 'Comfortably above 15% / 10%'],
    ['Net worth (₹ cr) / BVPS (₹)', '1,11,106 / 336.7', '—', '+14% YoY; P/B 0.97x at the 30-Sep price (company)'],
    ['Interim dividend (₹/share)', '4.10', '3.90', 'Record date 17-Nov-2026; H1 ₹8.00'],
    ['Borrowings (₹ cr)', '4,82,337', '—', 'Mar-26 ₹4,97,778 cr; US$1.4 bn raised via RBI swap window'],
  ],
  src: [SRC.pres, SRC.ppd, SRC.st],
};

// No earnings call had been held by 5-Nov-2026 (none found); the statements below are the company's own words in the
// results material.
const quotes = [
  ['PFC', 'Merger update: NOCs received from RBI and stock exchanges (NSE & BSE) w.r.t draft merger scheme.', 'pres'],
  ['PFC', 'PFC became the first CPSU & the first NBFC to tap the international bond market under the RBI swap window. USD 1.4 bn raised till Sep 2026 under this window.', 'pres'],
  ['PFC', 'Merged entity to be India\'s largest dedicated infra financing institution, with focus on power sector.', 'pres'],
  ['PFC', 'Stage 3 book of Rs. 5,199 cr. Under NCLT - 9 projects of Rs. 4,345 cr. with provisioning of 89%; outside NCLT - 9 projects of Rs. 854 cr. with 54% provisioning.', 'pres'],
  ['PFC results filing, as reported', 'A tax refund of Rs 416.09 crore relating to FY 2016-17 was received during the quarter.', 'ppd'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const estimates = {
  years: F.years,
  rows: [
    { k: 'Gross loans (₹ cr)', old: F0.aum, neu: F.aum, f: 'n0' },
    { k: 'Net interest income (₹ cr)', old: F0.nii, neu: F.nii, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', old: F0.ppop, neu: F.ppop, f: 'n0' },
    { k: 'PAT (₹ cr)', old: F0.patAttrib, neu: F.patAttrib, f: 'n0' },
    { k: 'EPS (₹)', old: F0.eps, neu: F.eps, f: 'n1' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
    { k: 'NIM (%)', old: F0.nim, neu: F.nim, f: 'n2', bp: true },
    { k: 'ROE (%)', old: F0.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  drivers: [
    ['Loan growth (%)', F0.aumGrowth, F.aumGrowth],
        ['Cost of funds (bp; yield unchanged at 945 / 935 / 935)', F0.costOfFunds.map(x => x * 100), F.costOfFunds.map(x => x * 100)],
    ['Credit cost (bp of avg. loans)', F0.creditCost.map(x => x * 100), F.creditCost.map(x => x * 100)],
    ['Other income (₹ cr)', F0.otherIncome, F.otherIncome],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri');
const pb0 = V0.blend.methods.find(m => m.key === 'pb');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const chgEps = F.eps.map((x, i) => v(x, F0.eps[i]));
const S = AS.sotp, SH = F.sharesOut[0];
const core28 = pb.metric * SH - S.investCost, recPs = S.rec.shares * S.rec.price * (1 - S.rec.discount / 100) / SH;
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Profit beats on write-backs and a tax refund; the loan book still is not growing. HOLD, target ₹360 unchanged',
  verdict: `Beat on profit, miss on growth: standalone PAT ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr (${sp(v(act.pat, est.pat))}), +${r1(v(act.pat, q2fy26.pat))}% YoY, helped by lower net costs and ₹180 cr of other income; but the loan book grew 0.4% QoQ against our ~${r1((g - 1) * 100)}% and NII fell ${Math.abs(r1(v(act.nii, q2fy26.nii)))}% YoY. EPS ${sp(chgEps[0])} / ${sp(chgEps[1])} / ${sp(chgEps[2])} for FY27-29E. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)}, ${r1(upside)}% upside: HOLD.`,
  takeaways: [
    `Growth is the problem: gross loans ₹${n0(act.book)} cr, +0.4% QoQ and +2.0% YoY, still 1.3% below Mar-26. Disbursements ₹34,131 cr (−32% YoY), H1 ₹54,307 cr (−37%); distribution fell by half as DISCOM refinancing and repayments continued. Our 6% FY27E needed ~2.6% a quarter.`,
    `Spread under pressure: NII ₹${n0(act.nii)} cr (${sp(v(act.nii, q2fy26.nii))} YoY, ${sp(v(act.nii, est.nii))} vs our path). Yield held at ~9.56% on our basis but finance cost did not fall with the shrinking book; company spread 2.40% (FY26 2.46%), NIM 3.51% (H1FY26 3.62%).`,
    `Profit came from below the line: costs, impairment and FX net ₹${n0(act.cost)} cr (Q2FY26 ₹${n0(q2fy26.cost)} cr) as Stage 3 fell to ₹5,199 cr (0.91% gross, 0.15% net, 83% cover) from ~₹6,330 cr, plus ₹180 cr other income with a ₹416 cr FY17 tax refund. PAT ₹${n0(act.pat)} cr (+${r1(v(act.pat, q2fy26.pat))}% YoY); interim dividend ₹4.10.`,
    `What changed: we cut loan growth to 3% / 7% / 8% (was 6 / 8 / 8) and raise cost of funds 10 bp, take FY27E credit cost to a net write-back (−0.15%) and mark REC to ₹${S.rec.price}. FY27E EPS rises ${r1(chgEps[0])}% on one-offs; FY28-29E fall ${Math.abs(r1(chgEps[1]))}% / ${Math.abs(r1(chgEps[2]))}%. The SOTP target is unchanged at ₹${n0(V.tp)}. RBI and both exchanges have cleared the REC merger scheme.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that PFC is a cheap, well-capitalised lender whose earnings are capped by slow growth and a narrowing spread, with the REC merger as the swing factor; hence HOLD. Q2 sharpened that view on both counts. Growth: the book has gone nowhere for a year (+2% YoY) while banks refinance commissioned projects and state DISCOMs repay. Spread: yields are falling with repo-linked resets while a book that is shrinking does not let PFC retire expensive bonds fast enough, so NII fell YoY for the second quarter.',
    'Asset quality is the bright side. Stage 3 fell by roughly ₹1,100 cr in the quarter to ₹5,199 cr, half its level a year ago (~₹10,500 cr, 1.87%), all private-sector, 83% covered; there is no government-sector Stage 3. The write-backs that come with resolutions carried H1 profit (H1 PAT ₹9,732 cr, +8.6%), and we now assume a net write-back for FY27E. These are not repeatable: from FY28E we keep a normal 0.12-0.15% credit cost.',
    `Net, PAT moves ${sp(v(F.patAttrib[0], F0.patAttrib[0]))} / ${sp(v(F.patAttrib[1], F0.patAttrib[1]))} / ${sp(v(F.patAttrib[2], F0.patAttrib[2]))} for FY27-29E: FY27E is lifted by write-backs and the tax-refund interest, FY28-29E are lower on a smaller book and a thinner spread. ROE ${r1(F.roe[1])}% in FY28E (was ${r1(F0.roe[1])}%). The ~10% FY27 growth guide from May was not repeated in the results material; H2 disbursement data is what would change our view.`,
  ],
  valuation: {
    rows: [
      ['SOTP (primary), as implied P/B', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['  of which core PFC', `${S.core.multiple.base}x Sep-28E book less cost of subs (₹${n0(core28)} cr)`, Math.round(core28 * S.core.multiple.base / SH)],
      ['  of which REC stake', `138.60 cr shares at ₹${S.rec.price} less ${S.rec.discount}%`, Math.round(recPs)],
      ['Justified P/B (cross-check)', `${r1(jpb.mult)}x Sep-27E book (REC at cost)`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 15% (REC at cost)`, Math.round(ri.value)],
    ],
    text: `Method and multiples unchanged: core PFC at 0.70x Sep-28E standalone book less the cost of subsidiaries (its own ex-REC forward P/B median since Apr-2021 × the ten-lender factor; bull 0.90x, bear 0.35x), plus the REC stake at market less 20%, plus the other subsidiaries at book. The quarter does not change the evidence behind the multiple. Two inputs move: Sep-28E book is ₹${r1(pb.metric)} a share (was ₹${r1(pb0.metric)}) on lower FY28E profit, and REC is marked to its 5-Nov close of ₹${S.rec.price} (was ₹299). The SOTP is ₹${r1(pb.value)} a share, rounded to a target of ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(upside)}% above the 5-Nov-2026 close of ₹${n0(M.price.last)}: HOLD. The stock rose 2.1% on 5-Nov from ₹322.50. No post-results broker targets were found.`,
    scen: [['Bear', SC.bear.tp, '0.35x core: book flat-ish (3-5% growth), spread −20 bp, a DISCOM/private slip lifts credit cost to ~0.4%'], ['Base', V.tp, 'SOTP: 0.70x core + REC at market less 20%'], ['Bull', SC.bull.tp, '0.90x core: disbursements recover as guided, spread holds, more Stage 3 recoveries']],
  },
  risks: [
    'Upside: H2 disbursements recover to the FY26 run-rate (sanctions pipeline), or the merger closes on terms that re-rate the combined entity.',
    'Growth: continued refinancing by banks and DISCOM prepayments keep the book flat; FY27E 3% needs +4.4% in H2.',
    'Spread: repo-linked loan resets run ahead of bond repricing; each 10 bp of spread ≈ ₹550 cr of PBT.',
    'Merger: shareholder, creditor and NCLT approvals pending; the 88:100 swap and any change to the Government\'s stake.',
    'Asset quality: ~76% government-sector book; a state DISCOM or a large private project slipping would reverse the write-backs.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 results and investor presentation, results-day news (PSU Connect, Power Peak Digest, Sarkaritel) and the 5-Nov-2026 closing prices of PFC and REC (Screener.in daily series). No earnings call had been held by then; no consensus poll or post-results broker target was found. Standalone basis throughout. Note: the page labels the operating tables "Industry vertical" / "Geography" and "QoQ CC" / "YoY CC"; here they are the loan book and Q2 disbursements by segment, QoQ and YoY in %.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est NII ${Math.round(est.nii)} vs ${Math.round(act.nii)}; cost ${Math.round(est.cost)} vs ${act.cost}; book ${Math.round(est.book)}; EPS chg ${chgEps.map(r1).join('/')}`);

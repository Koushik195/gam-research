// Sundaram Finance Q2FY27 results update (dated 5-Nov-2026: board meeting and results on 4-Nov-2026, investor presentation
// filed with NSE at 17:00 that day; Thursday 5-Nov-2026 is the next trading day). The earnings call was on 17-Nov-2026, after
// the update date (scheduled in the results release), so it is not used. STANDALONE lender model, as the initiation.
// Writes data/raw/SUNDARMFIN/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/SUNDARMFIN.json; the old (initiation) figures from public/frozen/SUNDARMFIN.json and history.json.
// Usage: node src/model.js SUNDARMFIN && node tools/authoring/SUNDARMFIN.update-Q2FY27.js && node src/model.js SUNDARMFIN
// Do NOT run tools/authoring/SUNDARMFIN.js (or SUNDARMFIN.sotp.js) after this: it would rewrite the 30-Sep initiation.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'SUNDARMFIN';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sp = v => (v < 0 ? `(${Math.abs(r1(v))}%)` : `+${r1(v)}%`);

const SRC = {
  rel: { t: 'Sundaram Finance Q2FY27 results release, 4-Nov-2026, as reported by DT Next (4-Nov-2026, 14:41 IST)', url: 'https://www.dtnext.in/news/business/sundaram-finance-q2-net-profit-soars-to-rs-475-cr' },
  iw: { t: 'Investywise, "Sundaram Finance reports 21% profit growth for H1FY27", 5-Nov-2026 (results release: AUM, GS3/NS3, PCR, CRAR, Royal Sundaram)', url: 'https://www.investywise.com/sundaram-finance-reports-q2-h1fy27-unaudited-financial-results/' },
  ppt: { t: 'Sundaram Finance H1FY27 investor presentation, 4-Nov-2026 (NSE filing; NSE archives did not answer from this machine, figures via PL)', url: 'https://nsearchives.nseindia.com/corporate/SUNDARMFIN_04112026170042_Investor_Presentation_H1FY_2027.pdf' },
  pl: { t: 'Prabhudas Lilladher, "SUF Q2FY27 result update: AUM growth picks up; credit costs a key monitorable" (upgrade to BUY, ₹4,850), 5-Nov-2026', url: 'https://plindia.com/ResReport/SUF-5-11-26-PL.pdf' },
  scr: { t: 'Screener.in (standalone quarterly results; daily closing price)', url: 'https://www.screener.in/company/SUNDARMFIN/' },
};

// Quarterly P&L on the engine's basis (standalone, Screener; ₹ cr). Revenue = revenue from operations (interest + fees and
// subsidiary dividends); impairment from PL's result table (₹1,617 mn Q2, ₹1,088 mn Q1, ₹1,171 mn Q2FY26); opex = Screener
// expenses + depreciation − impairment. Interest income = PL NII + finance cost. AUM from the results release.
const q1 = { aum: 62275, rev: 2076, int: 972, ii: 1764, opex: 390 + 45 - 109, prov: 109, oi: 10, pbt: 679, pat: 522, eps: 46.95, avg: (59908 + 62275) / 2 };
const q2fy26 = { aum: 55419, rev: 1814, int: 901, ii: 710 + 901, opex: 356 + 46 - 117, prov: 117, oi: 4, pbt: 515, pat: 394, eps: 35.48, avg: (62275 / 1.169 + 55419) / 2 };
const act = { aum: 65992, rev: 2147, int: 1033, ii: 842 + 1033, opex: 445 + 53 - 162, prov: 162, oi: 3, pbt: 618, pat: 475, eps: 42.76, avg: (62275 + 65992) / 2 };
for (const o of [q1, q2fy26, act]) { o.nii = o.ii - o.int; o.ni = o.rev - o.int; o.ppop = o.ni - o.opex; }

// GAM's implied Q2 estimate (initiation, frozen model): AUM compounds evenly from the Q1 actual to the FY27E ₹70,092 cr.
// Each P&L line = (FY27E total − Q1 actual) spread over Q2-Q4 in proportion to average AUM; other income a third.
const g = Math.pow(F0.aum[0] / q1.aum, 1 / 3);
const aumQ = [q1.aum * g, q1.aum * g * g, F0.aum[0]];
const avgQ = [(q1.aum + aumQ[0]) / 2, (aumQ[0] + aumQ[1]) / 2, (aumQ[1] + aumQ[2]) / 2];
const share = avgQ[0] / (avgQ[0] + avgQ[1] + avgQ[2]);
const est = { aum: aumQ[0], avg: avgQ[0] };
est.rev = (F0.sales[0] - q1.rev) * share; est.int = (F0.interest[0] - q1.int) * share; est.ii = (F0.interestIncome[0] - q1.ii) * share;
est.opex = (F0.opex[0] - q1.opex) * share; est.prov = (F0.provisions[0] - q1.prov) * share; est.oi = (F0.otherIncome[0] - q1.oi) / 3;
est.nii = est.ii - est.int; est.ni = est.rev - est.int; est.ppop = est.ni - est.opex; est.pbt = est.ppop - est.prov + est.oi;
est.pat = est.pbt * (1 - F0.taxRate[0] / 100); est.eps = est.pat / F0.sharesOut[0];
const ann = (o, k) => o[k] * 4 / o.avg * 100;
const v = (a, e) => (a / e - 1) * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'PL est.', 'Var. vs PL', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'AUM (₹ cr)', a: act.aum, e: est.aum, c: 64658, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: 835, y: q2fy26.nii, q: q1.nii, f: 'n0' },
    { k: 'NII / avg. AUM, ann. (%)', a: ann(act, 'nii'), e: ann(est, 'nii'), c: null, y: ann(q2fy26, 'nii'), q: ann(q1, 'nii'), f: 'n2', bp: true },
    { k: 'Net income incl. fees (₹ cr)', a: act.ni, e: est.ni, c: null, y: q2fy26.ni, q: q1.ni, f: 'n0' },
    { k: 'Operating expenses (₹ cr)', a: act.opex, e: est.opex, c: 319, y: q2fy26.opex, q: q1.opex, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', a: act.ppop, e: est.ppop, c: 744, y: q2fy26.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Impairment (₹ cr)', a: act.prov, e: est.prov, c: 111, y: q2fy26.prov, q: q1.prov, f: 'n0' },
    { k: 'Credit cost, % avg. AUM (ann.)', a: ann(act, 'prov'), e: ann(est, 'prov'), c: null, y: ann(q2fy26, 'prov'), q: ann(q1, 'prov'), f: 'n2', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: 632, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, standalone (₹ cr)', a: act.pat, e: est.pat, c: 486, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, standalone (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'Gross Stage 3 (%)', a: 1.84, e: null, c: 1.62, y: 2.03, q: 1.71, f: 'n2', bp: true },
  ],
  note: `GAM est. = the initiation's FY27E path: AUM compounding ${r1((g - 1) * 100)}% a quarter from Q1 to the FY27E ₹${n0(F0.aum[0])} cr (+17%); each P&L line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to average AUM (Q2 share ${r1(share * 100)}%); tax ${F0.taxRate[0]}%. Standalone lines from Screener; impairment and NII (interest income less finance cost) from PL's result table; opex includes depreciation. "PL est." = Prabhudas Lilladher's Q2 estimate shown in its 5-Nov result note (no pre-results poll was found); PL's opex/PPoP are on its own definitions. Higher is worse for opex, impairment, credit cost and Stage 3: read their tags inversely.`,
  src: [SRC.rel, SRC.iw, SRC.pl, SRC.scr],
};

// The page labels the two tables "Industry vertical" and "Geography" and the columns "QoQ CC" / "YoY CC": here they are AUM by
// product (YoY growth; PL does not give QoQ by product) and the subsidiaries (growth in %).
const ops = {
  verticals: [['AUM by product: Commercial lending & other', null, 46.8], ['Construction equipment (10.6% of AUM)', null, 20.2], ['Cars (24.0% of AUM)', null, 16.6], ['M&HCV', null, 15.6], ['Tractors (6.7% of AUM)', null, 14.0], ['Retail CV', null, 9.2], ['Total AUM (₹65,992 cr)', r1(v(act.aum, q1.aum)), r1(v(act.aum, q2fy26.aum))]],
  geos: [['Subsidiaries: Home Finance AUM (₹21,210 cr)', null, 14.0], ['Home Finance disbursements (₹2,170 cr)', null, 29.3], ['Sundaram AMC avg. AUM (₹90,900 cr)', null, 10.0], ['Sundaram AMC PAT (₹53 cr)', null, 15.0], ['Royal Sundaram GWP (₹1,370 cr)', null, 29.0]],
  kpis: [
    ['Disbursements (₹ cr)', '10,355', '8,947', '+28% YoY (Q1 +22%); H1 ₹19,302 cr, +25%'],
    ['Yield / cost of funds, PL calc. (%)', '12.4 / 7.07', '12.2 / 6.95', 'Yield +19 bp, CoF +12 bp QoQ'],
    ['NIM, PL calc. (%)', '5.56', '5.48', 'Improved 8 bp QoQ'],
    ['Cost to income, PL (%)', '30.2', '29.3', 'Opex +18% YoY, +3% QoQ'],
    ['Gross / net Stage 3 (%)', '1.84 / 0.91', '1.71 / 0.88', 'Q2FY26 2.03 / 1.13; PCR 51% (45% a year ago)'],
    ['GNPA / NNPA, RBI norms (%)', '2.38 / 1.35', '2.28 / 1.35', 'Current-demand collections 92% in H1'],
    ['ROA, H1 (%)', '2.86', '2.72 (H1FY26)', 'Company figure'],
    ['CRAR (%)', '18.5', '', 'Standalone'],
    ['Group AUM, lending + general insurance (₹ cr)', '97,709', '', '+17% YoY'],
    ['Royal Sundaram PAT, H1 (₹ cr)', '54', '121 (H1FY26)', 'Lower on provisions; 50% owned'],
  ],
  src: [SRC.rel, SRC.iw, SRC.pl],
};

const quotes = [
  ['Harsha Viji, Executive Vice Chairman', 'Domestic economic momentum remained strong in Q2FY27 despite an increasingly challenging global environment.', 'rel'],
  ['Rajiv Lochan, Managing Director', 'We have entered H2 with strong momentum and a superior asset-quality position than last year.', 'rel'],
  ['Rajiv Lochan, Managing Director', 'Our outlook for H2 is constructive on growth coupled with a need for monitoring external factors around geopolitical tensions.', 'iw'],
  ['Rajiv Lochan, Managing Director', 'As the rate cycle turns, our focus is to sustain growth, improve asset quality further.', 'rel'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const estimates = {
  years: F.years,
  rows: [
    { k: 'AUM (₹ cr)', old: F0.aum, neu: F.aum, f: 'n0' },
    { k: 'Net interest income (₹ cr)', old: F0.nii, neu: F.nii, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', old: F0.ppop, neu: F.ppop, f: 'n0' },
    { k: 'PAT (₹ cr)', old: F0.patAttrib, neu: F.patAttrib, f: 'n0' },
    { k: 'EPS (₹)', old: F0.eps, neu: F.eps, f: 'n1' }, // keep at index 4: the page's EPS sidebar reads rows[4]
    { k: 'Impairment (₹ cr)', old: F0.provisions, neu: F.provisions, f: 'n0' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: F0.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  drivers: [
    ['AUM growth (%)', F0.aumGrowth, F.aumGrowth],
    ['Yield on AUM (bp)', F0.yieldOnAum.map(x => x * 100), F.yieldOnAum.map(x => x * 100)],
    ['Fees & other op. income (bp of avg. AUM)', F0.feePct.map(x => x * 100), F.feePct.map(x => x * 100)],
    ['Cost of funds (bp)', F0.costOfFunds.map(x => x * 100), F.costOfFunds.map(x => x * 100)],
    ['Credit cost (bp of avg. AUM)', F0.creditCost.map(x => x * 100), F.creditCost.map(x => x * 100)],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const pb0 = M0.forecast.dcf.blend.methods.find(m => m.key === 'pb');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const chgPat = F.patAttrib.map((x, i) => (x / F0.patAttrib[i] - 1) * 100);
const core = 2.6 * pb.metric;
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Growth re-accelerates to 19%, credit cost jumps to 1%: estimates trimmed, target ₹${n0(V.tp)}; upgrade to ${rating} on price`,
  verdict: `A miss on profit, a beat on growth: PAT ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr (${r1(Math.abs(v(act.pat, est.pat)))}% below) as impairment rose to ${ann(act, 'prov').toFixed(2)}% of AUM, while AUM grew 19% (our path 17%). We raise AUM growth and credit cost: PAT ${sp(chgPat[0])} / ${sp(chgPat[1])} / ${sp(chgPat[2])} for FY27-29E. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); the stock is 3% below our 30-Sep price, so at ₹${n0(M.price.last)} it offers ${Math.round(upside)}% upside: ${rating} (was ${prev.rating}).`,
  takeaways: [
    `AUM ₹${n0(act.aum)} cr, +${r1(v(act.aum, q2fy26.aum))}% YoY and +${r1(v(act.aum, q1.aum))}% QoQ (our path +${r1((g - 1) * 100)}%); disbursements +28% YoY to ₹10,355 cr. Growth broadened beyond Q1's commercial lending: cars +17%, M&HCV +16%, construction equipment +20% YoY; retail CV lagged at +9%.`,
    `Margins held: NII ₹${n0(act.nii)} cr, +${r1(v(act.nii, q2fy26.nii))}% YoY, ${r1(v(act.nii, est.nii))}% above our path; PL-calculated yield +19 bp and NIM +8 bp QoQ to 5.56% despite cost of funds +12 bp. Fee and dividend income fell QoQ (₹${act.rev - act.ii} cr vs ₹${q1.rev - q1.ii} cr), so net income incl. fees was ${r1(Math.abs(v(act.ni, est.ni)))}% below our path.`,
    `Credit cost is the miss: impairment ₹${act.prov} cr (+${r1(v(act.prov, q2fy26.prov))}% YoY, Q1 ₹${q1.prov} cr), ${ann(act, 'prov').toFixed(2)}% of average AUM against our ${ann(est, 'prov').toFixed(2)}%. Gross Stage 3 rose to 1.84% (Q1 1.71%) but is below a year ago (2.03%); PCR 51%. PBT ₹${act.pbt} cr (+20% YoY), PAT +${r1(v(act.pat, q2fy26.pat))}% YoY.`,
    `What changed: FY27E AUM growth to 19% (from 17%) and FY28E to 17%; credit cost to 0.85% / 0.80% (from 0.75%); fees trimmed 5 bp. FY27E PAT ${sp(chgPat[0])}. Method and multiple unchanged (SOTP: core 2.6x Sep-28E book + subsidiaries); target ₹${n0(V.tp)}. The rating moves to ${rating} because the price fell, not because the view improved.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the growth half of the initiation thesis and weakens the credit half. Disbursement growth accelerated from 22% to 28% and AUM grew 6% in the quarter, the fastest in several years, on strong auto volumes after the 2025 GST cut; the mix moved toward cars, construction equipment and commercial lending, while retail CV (small fleet owners, the most cyclical borrowers) grew only 9%. Pricing held: yields rose and NII grew faster than AUM.',
    `Credit cost is now the debate. Impairment of ₹${act.prov} cr was ~50% above Q1 and our path, Stage 3 rose 13 bp QoQ and collections of current demand were 92% in H1. Management calls asset quality "superior" to last year (true YoY: GS3 1.84% vs 2.03%) but flags geopolitical tension, crude and inflation; PL builds 95 bp for FY27E. We take FY27E to 0.85% (the H1 run-rate), easing to 0.80% / 0.75%. Our FY27E PAT of ₹${n0(F.patAttrib[0])} cr implies H2 PAT of ₹${n0(F.patAttrib[0] - 997)} cr, +${r1(((F.patAttrib[0] - 997) / (403 + 608) - 1) * 100)}% YoY on a Q4FY26 base lifted by subsidiary dividends.`,
    `Net, faster growth offsets higher credit cost from FY28E: PAT ${sp(chgPat[0])} / ${sp(chgPat[1])} / ${sp(chgPat[2])}, ROE ${r1(F.roe[0])}-${r1(F.roe[2])}%. The subsidiaries did well (Home Finance AUM +14%, AMC PAT +15%, Royal Sundaram GWP +29%, though its H1 profit halved on provisions); we keep their value at ₹1,152 a share before the 20% holding discount. S Viji stepped down as chairman after 21 years; R Venkatraman succeeds him. The earnings call, scheduled for 17-Nov-2026, falls after this note.`,
  ],
  valuation: {
    rows: [
      ['SOTP (primary)', `Core 2.6x Sep-28E book ₹${r1(pb.metric)} = ₹${n0(core)} + subsidiaries ₹1,152 less 20% = ₹922 (= ${pb.mult}x book)`, Math.round(pb.value)],
      ['Justified P/B (cross-check, standalone)', `${r1(jpb.mult)}x Sep-27E book: (ROE 16 − g 9) ÷ (Ke ${r1(V.ke)} − g 9)`, Math.round(jpb.value)],
      ['Residual income (cross-check, standalone)', `Ke ${r1(V.ke)}%, ROE fading to 16%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `Method, parts and multiples unchanged: core lender at 2.6x Sep-28E standalone book (bull 2.9x, bear 2.05x) plus the subsidiaries at ₹1,152 a share (PL's values; PL keeps the same ₹1,152 after the quarter) less a 20% holding discount. Sep-28E book is ₹${r1(pb.metric)} (was ₹${r1(pb0.metric)}). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(upside)}% above the 5-Nov-2026 close of ₹${n0(M.price.last)}, just over the 15% BUY line; implied ~${r1(V.tp / pe.metric)}x Sep-28E standalone EPS. The stock rose 5.5% on 5-Nov (from ₹4,002) after falling 8% between our initiation and the results. The one post-results broker target we found (Prabhudas Lilladher, 5-Nov, upgrade to BUY, ₹4,850: core 2.5x Sep-28E adjusted book + the same ₹1,152 less 20%) is 2% below ours.`,
    scen: [['Bear', SC.bear.tp, '2.05x core: freight/rural slowdown, AUM +13/11/9%, yields −25 bp, credit cost ~1.3%'], ['Base', V.tp, `${pb.mult}x Sep-28E book (SOTP)`], ['Bull', SC.bull.tp, '2.9x core: AUM +22/20/18%, credit cost ~0.6%, long-run ROE 18%']],
  },
  risks: [
    'Credit cost: Q2 at ~1.0% of AUM; a weak monsoon, diesel prices (West Asia) or a freight slowdown could hold it above our 0.85% / 0.80%, especially in retail CV and tractors.',
    'Funding: cost of funds rose 12 bp QoQ; if the rate cycle turns up, the fixed-rate vehicle book reprices slowly and NIM compresses faster than PL\'s 5.5% / 5.4%.',
    'Growth: the post-GST auto upcycle may fade in FY28; we assume 17% AUM growth.',
    'Subsidiaries: Royal Sundaram\'s H1 profit fell to ₹54 cr on provisions; AMC flows depend on equity markets. They are ~19% of our target.',
    'Upside: credit cost normalises to the ~50 bp cross-cycle level while growth stays near 19%.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 results and release (as reported on results day), the investor presentation filed 4-Nov-2026 (via Prabhudas Lilladher\'s 5-Nov-2026 note: NSE archives did not answer from this machine), and the 5-Nov-2026 closing price (Screener.in daily series). The earnings call was scheduled for 17-Nov-2026, after this note. Standalone basis throughout, as the initiation. Note: the Key financials table is the engine\'s generic layout (its \'EBITDA\' is an engine proxy, not a lender metric).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est NII ${Math.round(est.nii)} vs ${act.nii}; NI ${Math.round(est.ni)} vs ${act.ni}; prov ${Math.round(est.prov)} vs ${act.prov}; opex ${Math.round(est.opex)} vs ${act.opex}; AUM ${Math.round(est.aum)}`);

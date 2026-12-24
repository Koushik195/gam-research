// LIC Housing Finance Q2FY27 results update, dated 2-Nov-2026. Board approved results Friday 30-Oct-2026 (press
// release and investor update filed that evening); earnings call Monday 2-Nov-2026 11:30 IST. 2-Nov is the next
// trading day and the call was public before its close. Writes data/raw/LICHSGFIN/research/updates/Q2FY27.json,
// read by public/update.html. New estimates, target and scenarios come from data/models/LICHSGFIN.json; the old
// (initiation) figures from the frozen initiation model public/frozen/LICHSGFIN.json and history.json.
// The 2-Nov close (₹495.30, Screener daily series) is added to the weekly price series by LICHSGFIN.patch.js.
// Usage: node src/model.js LICHSGFIN && node tools/authoring/LICHSGFIN.update-Q2FY27.js && node src/model.js LICHSGFIN
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'LICHSGFIN';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sp = v => (v < 0 ? `(${Math.abs(r1(v))}%)` : `+${r1(v)}%`);

const SRC = {
  pr: { t: 'LIC Housing Finance Q2FY27 press release, 30-Oct-2026 (BSE/NSE filing)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/c8f8ef8e-2df5-4288-866c-91e4b24d79fc.pdf' },
  ppt: { t: 'LIC Housing Finance Q2FY27 investor update, 30-Oct-2026 (BSE/NSE filing)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/10f570e4-4500-49b6-9b26-4107cbf8effd.pdf' },
  call: { t: 'LIC Housing Finance Q2FY27 earnings call, 2-Nov-2026 11:30 IST (audio on the company website the same day; transcript filed 6-Nov)', url: 'https://cdn.lichousing.com/2026/11/Concall_Audio_Q2_FY2026-2027.mp3' },
  pl: { t: 'PL Capital, LIC Housing Finance Q2FY27 result update, 2-Nov-2026 (HOLD, TP ₹520)', url: 'https://www.plindia.com/pl-research/lic-housing-finance-lichf-in-q2fy27-result-update-growth-and-margin-pressure-persists-hold/' },
  scr: { t: 'Screener.in (consolidated quarterly results; daily share price, 2-Nov-2026 close ₹495.30)', url: 'https://www.screener.in/company/LICHSGFIN/consolidated/' },
};

// Quarter figures, consolidated (Screener) with the company's standalone split: interest income = standalone NII +
// finance cost; fees = consolidated revenue less that; provisions = standalone impairment (subsidiaries are lending-free);
// opex = Screener expenses + write-back + depreciation. Q2: 7,194 revenue, 5,023 interest, 223 expenses, 29 dep., 1 OI.
const q1 = { aum: 322098, ii: 7020, fee: 63, ie: 4946, opex: 404, prov: -164, oi: 5, pbt: 1901, pat: 1499, eps: 27.25, gnpa: 2.14 };
const q2fy26 = { aum: 311816, ii: 7033, fee: 146, ie: 4994, opex: 410, prov: 72, oi: 1, pbt: 1703, pat: 1349, eps: 24.53, gnpa: 2.51 };
const act = { aum: 326173, ii: 7111, fee: 83, ie: 5023, opex: 345, prov: -93, oi: 1, pbt: 1920, pat: 1507, eps: 27.39, gnpa: 2.05 };
q1.avg = (320707 + q1.aum) / 2; q2fy26.avg = (q1.aum / 1.04 + q2fy26.aum) / 2; act.avg = (q1.aum + act.aum) / 2;
for (const o of [q1, q2fy26, act]) { o.nii = o.ii - o.ie; o.nti = o.nii + o.fee; o.ppop = o.nti - o.opex; }

// GAM's implied Q2 estimate: the initiation's FY27E ratios to average AUM (frozen model) applied to the quarter.
// AUM: Q1 actual ₹3,22,098 cr compounding evenly to the initiation's FY27E ₹3,43,156 cr. Lines = FY27E ratio ÷ 4 on
// Q2 average AUM; other income ₹2 cr; tax 21.5%; EPS on 55.006 cr shares.
const g = Math.pow(F0.aum[0] / q1.aum, 1 / 3);
const est = { aum: q1.aum * g };
est.avg = (q1.aum + est.aum) / 2;
const ratio = k => F0[k][0] / F0.avgAum[0] / 4;
est.ii = est.avg * ratio('interestIncome'); est.ie = est.avg * ratio('interest'); est.nii = est.ii - est.ie;
est.fee = est.avg * ratio('feeIncome'); est.nti = est.nii + est.fee;
est.opex = est.avg * ratio('opex'); est.ppop = est.nti - est.opex; est.prov = est.avg * ratio('provisions');
est.pbt = est.ppop - est.prov + 2; est.pat = est.pbt * (1 - 0.215); est.eps = est.pat / F0.sharesOut[0];
const nim = o => o.nii * 4 / o.avg * 100, ci = o => o.opex / o.nti * 100, cc = o => o.prov * 4 / o.avg * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Loan book (₹ cr)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Interest income (₹ cr)', a: act.ii, e: est.ii, c: null, y: q2fy26.ii, q: q1.ii, f: 'n0' },
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: q2fy26.nii, q: q1.nii, f: 'n0' },
    { k: 'NII / avg. loans, annualised (%)', a: nim(act), e: nim(est), c: null, y: nim(q2fy26), q: nim(q1), f: 'n2', bp: true },
    { k: 'Fees & other op. income (₹ cr)', a: act.fee, e: est.fee, c: null, y: q2fy26.fee, q: q1.fee, f: 'n0' },
    { k: 'Opex / NTI (%)', a: ci(act), e: ci(est), c: null, y: ci(q2fy26), q: ci(q1), f: 'pct', bp: true },
    { k: 'Pre-provision op. profit (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: q2fy26.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Impairment, net (₹ cr)', a: act.prov, e: est.prov, c: null, y: q2fy26.prov, q: q1.prov, f: 'n0' },
    { k: 'Credit cost, % avg. loans (ann.)', a: cc(act), e: cc(est), c: null, y: cc(q2fy26), q: cc(q1), f: 'n2', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'Stage 3 (%)', a: act.gnpa, e: null, c: null, y: q2fy26.gnpa, q: q1.gnpa, f: 'n2', bp: true },
  ],
  note: `Consolidated. GAM est. = the initiation's FY27E path: loan book compounding ${r1((g - 1) * 100)}% a quarter from Q1 to the FY27E ₹${n0(F0.aum[0])} cr (+7%), with FY27E interest income ${(F0.interestIncome[0] / F0.avgAum[0] * 100).toFixed(2)}%, interest expense ${(F0.interest[0] / F0.avgAum[0] * 100).toFixed(2)}%, fees ${(F0.feeIncome[0] / F0.avgAum[0] * 100).toFixed(2)}%, opex ${(F0.opex[0] / F0.avgAum[0] * 100).toFixed(2)}% and provisions ${(F0.provisions[0] / F0.avgAum[0] * 100).toFixed(2)}% of average loans, tax 21.5%. Interest income/fees split and provisions from the standalone filing (GAM calculation); company NIM 2.58% (Q1 2.58%, Q2FY26 2.62%). Impairment is a net write-back in Q1 and Q2 (negative). Higher is worse for opex/NTI, impairment, credit cost and Stage 3: read their tags inversely. No pre-results consensus poll was found.`,
  src: [SRC.pr, SRC.ppt, SRC.scr],
};

const pct = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [ // loan book; QoQ not disclosed by segment
    ['Loan book: retail (97.0%)', null, pct(316433, 303084)],
    ['Loan book: project loans (3.0%)', null, pct(9740, 8732)],
    ['Loan book: total', pct(act.aum, q1.aum), pct(act.aum, q2fy26.aum)],
  ],
  geos: [ // disbursements and P&L lines (labels name the line)
    ['Disbursements: total', pct(18127, 15014), pct(18127, 16313)],
    ['Disbursements: retail', pct(17563, 31704 - 17563), pct(17563, 15935)],
    ['Disbursements: project', pct(564, 1436 - 564), pct(564, 378)],
    ['Net interest income', pct(act.nii, q1.nii), pct(act.nii, q2fy26.nii)],
    ['PAT', pct(act.pat, q1.pat), pct(act.pat, q2fy26.pat)],
  ],
  kpis: [
    ['Disbursements (₹ cr)', '18,127', '15,014', 'IHL 12,197; LAP/LRD to individuals 5,216; corporate 150; project 564'],
    ['Loan book mix, Sep-26 (₹ cr)', 'IHL 2,67,344', '–', 'Non-housing individual 45,513; non-housing corporate 3,576; project 9,740'],
    ['NIM, company (%)', '2.58', '2.58', 'FY27 guide 2.5-2.6%; Q2FY26 2.62%'],
    ['Yield on advances / cost of funds, H1 (%)', '9.04 / 7.29', '9.40 / 7.42 (H1FY26)', 'Spread 1.75% (1.98%); incremental cost of funds 6.91% (Q1 7.06%)'],
    ['Stage 3 / Stage 2 (% of EAD)', '2.05 / 2.53', '2.14 / –', 'Sep-25: 2.51 / 3.38. Stage 3: IHL 1.09%, non-housing individual 2.36%, corporate and project ~20%'],
    ['ECL provisions (₹ cr) / Stage 3 PCR', '4,292 / 49%', '– / –', 'Sep-25: ₹5,074 cr / 53%'],
    ['Recoveries (₹ cr)', '553 + 84', '–', 'NPA recoveries plus written-off accounts (call)'],
    ['Prepayments, % of opening book (H1, ann.)', '11.9', '12.0 (FY26)', 'Net BT-out ~₹500 cr a month (CFO)'],
    ['Borrowings (₹ cr) / mix', '2,78,780', '–', 'NCD 45%, bank 38%, NHB 9%, deposits 5%, others 3%'],
    ['ROE / ROA, Q2 annualised (%)', '14 / 1.86', '15 / 1.74 (Q2FY26)', 'CRAR 25.48%, Tier 1 24.20% (Mar-26)'],
  ],
  src: [SRC.ppt, SRC.pr, SRC.call],
};

const quotes = [
  ['Sandeep Kumar, MD & CEO', 'As a result, the company also increased its benchmark lending rate, LHPLR on the existing portfolio as well as on the new business by 25 basis points with effect from 31st of October 2026.', 'call'],
  ['Sandeep Kumar, MD & CEO', 'At least 1/3 of our portfolio, I think the rates will increase from 1st of November. Whereas for 2/3 of our portfolio, it will be effective from 1st of January 2027.', 'call'],
  ['Lokesh Mundhra, CFO', 'Again, we are committing the same conservative view that our margin would be between somewhere 2.5% to 2.6%.', 'call'],
  ['Lokesh Mundhra, CFO', 'Probably impact of repricing of my borrowing -- bank borrowings, it would be around 10 bps by end of the year.', 'call'],
  ['Lokesh Mundhra, CFO', 'We are expecting that my credit cost would be around 8 to 10 bps by end of the year. And my PCR is around 48%.', 'call'],
  ['Lokesh Mundhra, CFO', 'My AUM size is very big. So doing similar growth, definitely, we have taken a very ambitious target of double-digit growth around 8% to 10%.', 'call'],
  ['Lokesh Mundhra, CFO', 'How to reward my shareholders, definitely, we\'ll discuss all other options available in the next Board meeting.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const bp = a => a.map(v => Math.round(v * 1000) / 10);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Loan book (₹ cr)', old: F0.aum, neu: F.aum, f: 'n0' },
    { k: 'Net interest income (₹ cr)', old: F0.nii, neu: F.nii, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', old: F0.ppop, neu: F.ppop, f: 'n0' },
    { k: 'PAT (₹ cr)', old: F0.patAttrib, neu: F.patAttrib, f: 'n0' },
    { k: 'EPS (₹)', old: F0.eps, neu: F.eps, f: 'n1' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: F0.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  drivers: [
    ['Loan growth (%)', F0.aumGrowth, F.aumGrowth],
    // rates shown in basis points: the page prints drivers to one decimal
    ['Yield on avg. loans (bp)', bp(F0.yieldOnAum), bp(F.yieldOnAum)],
    ['Cost of funds (bp)', bp(F0.costOfFunds), bp(F.costOfFunds)],
    ['NII / avg. loans (bp)', bp(F0.nim), bp(F.nim)],
    ['Credit cost, avg. loans (bp)', bp(F0.creditCost), bp(F.creditCost)],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const chgPat = F.patAttrib.map((v, i) => (v / F0.patAttrib[i] - 1) * 100);
const vs = (act.pat / est.pat - 1) * 100;
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Recoveries carry profit again while the book barely grows; a rate-hike repricing helps NIM. Estimates up ~6%, SELL retained',
  verdict: `Beat on profit, miss on growth: PAT ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr (${sp(vs)}), on a second quarter of net write-backs, while the loan book grew only 1.3% QoQ. We cut loan growth, add the 25 bp PLR hike to yields and take FY27E credit cost to zero: PAT ${sp(chgPat[0])} / ${sp(chgPat[1])} / ${sp(chgPat[2])} for FY27-29E. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${r1(M.price.last)}, ${sp(upside)} to target: SELL.`,
  takeaways: [
    `Loan book ₹${n0(act.aum)} cr: +${pct(act.aum, q2fy26.aum)}% YoY and +${pct(act.aum, q1.aum)}% QoQ, below our ~${r1((g - 1) * 100)}% a quarter path. Disbursements ₹18,127 cr (+11% YoY, +21% QoQ; project loans +49%) are not reaching the book: prepayments run at ~12% of the opening book and banks keep winning salaried borrowers.`,
    `NII ₹${n0(act.nii)} cr (+${pct(act.nii, q2fy26.nii)}% YoY) in line with our path; company NIM 2.58%, flat QoQ (2.62% a year ago). Opex ₹${n0(act.opex)} cr was lighter than Q1 (which had a one-off gratuity charge). PPOP ₹${n0(act.ppop)} cr, ${sp((act.ppop / est.ppop - 1) * 100)} vs our path.`,
    `Asset quality is the profit engine: impairment was a ₹93 cr write-back (Q1: ₹164 cr) on ₹553 cr of retail recoveries and ₹84 cr from written-off accounts. Stage 3 2.05% (2.51% a year ago), but PCR fell to 49% from 53%. PAT ₹${n0(act.pat)} cr, +${pct(act.pat, q2fy26.pat)}% YoY.`,
    'What changed: the RBI raised the repo rate 25 bp in October and LICHFL passed it on to the whole book from 31-Oct (1/3 resets in November, 2/3 in January), while its funding cost rises only ~10 bp. That supports NIM at the top of the 2.5-2.6% guide, but growth is the weak spot: management still talks of 8-10% book growth; H1 delivered 1.7%.',
  ],
  results, ops, quotes,
  view: [
    'The quarter repeats the pattern behind our SELL: a cheap, AAA-funded prime mortgage book that cannot grow faster than 5% because banks set the price in salaried home loans, with earnings flattered by recoveries from the legacy developer and corporate book. H1 PAT is ₹3,006 cr, 54% of our old FY27E, almost entirely because credit cost was negative (−₹257 cr) rather than the 6 bp we had assumed. We take FY27E credit cost to zero, which still implies ~₹250 cr of provisions in H2 as recoveries normalise; management guides 8-10 bp for the year.',
    'The rate cycle has turned in LICHFL\'s favour for now. 99% of the book is floating and the 25 bp PLR increase applies to existing loans; bank borrowing (38% of funding, repo/EBLR-linked) adds ~10 bp to funding cost by year-end (CFO), while 45% is fixed-rate NCDs. We add ~10 bp to FY27E yield and ~20 bp to FY28-29E, and 6-8 bp to FY28-29E funding cost. NII rises 3-4%. The risk is volume: higher rates increase BT-out to banks and the shift to LAP/LRD, self-employed and project loans (49% disbursement growth) adds yield and risk.',
    `We cut loan growth to 5.5% / 7.5% / 8.5% for FY27-29E (was 7% / 8% / 9%; PL Capital 6% / 7%). Net, PAT changes ${sp(chgPat[0])} / ${sp(chgPat[1])} / ${sp(chgPat[2])} and FY28E book per share rises ~1%. ROE stays 12-14%, below the 13.7% cost of equity from FY28E. Investor pressure on the 10% dividend payout was loud on the call (management will "discuss all other options" at the next board meeting): a higher payout would lift ROE, not value, in our model.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${n0(pb.metric)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${r1(jpb.mult)}x Sep-27E book: (ROE 12 − g 7) ÷ (Ke ${r1(V.ke)} − g 7)`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 12%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged: 0.45x Sep-28E book (LICHFL's own forward P/B median since Apr-2021 × the housing-finance set's de-rating against its five-year medians at initiation). One quarter of recoveries and a repricing does not change that evidence: the quarter confirms low growth and recovery-led earnings. Book per share rises ~1.5% (Sep-28E ₹${n0(pb.metric)}). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${sp(upside)} against the 2-Nov-2026 close of ₹${r1(M.price.last)}: SELL. The stock fell from ₹514 on 29-Oct to ₹493.70 on 30-Oct. The only post-results broker target we found (PL Capital, HOLD ₹520 at 0.6x) is above ours: our multiple is the reason.`,
    scen: [['Bear', SC.bear.tp, '0.40x: BT-out keeps loan growth ~3.5-6.5%, yield −12 bp, fresh developer/LAP slippage (+10 bp credit cost)'], ['Base', V.tp, '0.45x Sep-28E book'], ['Bull', SC.bull.tp, '0.55x: loan growth 7.5-10.5%, LAP/project mix holds yield, recoveries keep credit cost low, partial HFC re-rating']],
  },
  risks: [
    'Upside risk to our SELL: a higher dividend payout or buyback-like capital return (investors pressed for it on the call; board to discuss), or a sector re-rating toward the 0.6x the street uses.',
    'Upside: large ARC resolutions of project loans in Q3-Q4 (management "hopeful"), and recovery on the ~₹1,365 cr Zee-promoter exposure (two South Mumbai properties as security).',
    'Downside: banks keep salaried home-loan rates low after the hike, raising BT-out and cutting growth further.',
    'Downside: the push into LAP/LRD, self-employed and small-ticket project loans brings new slippage; PCR is already down to 49%.',
    'Funding: a longer hike cycle lifts NCD refinancing costs (10-year G-sec 7.4-7.5%) faster than the book reprices.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 30-Oct-2026 results, press release and investor update, the earnings call (2-Nov-2026, 11:30 IST; audio posted the same day, transcript filed 6-Nov and used only for exact wording of what was said on the call), PL Capital\'s 2-Nov-2026 result update, and the 2-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est NII ${Math.round(est.nii)} vs ${act.nii}; est PPOP ${Math.round(est.ppop)} vs ${act.ppop}; AUM ${Math.round(est.aum)}`);

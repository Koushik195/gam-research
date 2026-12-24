// Pine Labs Q2FY27 results update (dated 30-Oct-2026, the trading day after the 29-Oct-2026 results; the investor
// presentation was filed at 13:24 IST and the call held the same day). Writes data/raw/PINELABS/research/updates/Q2FY27.json,
// read by public/update.html. New estimates, target and scenarios come from data/models/PINELABS.json; old estimates are the
// initiation's (history.json); the initiation's other-income, D&A and interest path comes from public/frozen/PINELABS.json.
// Usage: node src/model.js PINELABS && node tools/authoring/PINELABS.update-Q2FY27.js && node src/model.js PINELABS
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PINELABS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PINELABS.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'PINELABS.json'), 'utf8')).forecast.F;
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-30';
if (M.meta.asOf !== DATE) throw new Error(`PINELABS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;

// Sources (all public by the 30-Oct-2026 close). Pine Labs' own datapack URL refused the automated fetch (HTTP 403), so the
// figures are from the exchange-filed investor presentation, Screener's results table, the 29-Oct call and a results-day note.
const SRC = {
  ppt: { t: 'Pine Labs Q2FY27 investor presentation (management Q&A, income statement, KPIs, reconciliations), filed with BSE/NSE 29-Oct-2026 13:24 IST', url: 'https://www.pinelabs.com/investor-relations/' },
  call: { t: 'Pine Labs Q2FY27 earnings call, 29-Oct-2026 (Amrish Rau, CEO; Sameer Kamath, Group CFO)', url: 'https://www.pinelabs.com/investorrelations/financial-results?tab=quarterly-results' },
  mosl: { t: 'Motilal Oswal (MOFSL), Pine Labs 2QFY27 results update, 29-Oct-2026: its pre-results 2QFY27 estimates and FY27-28E (Buy, TP ₹235)', url: 'https://investmentguruindia.com/editorial/uploads/news-pdf/e389ad59_PINELABS-20261029-MOFSL-RU-PG012.pdf' },
  npci: { t: 'The Week, "NPCI defers 0.4% UPI merchant fee until after Diwali", 13-Oct-2026', url: 'https://www.theweek.in/news/biz-tech/2026/10/13/npci-defers-upi-mdr-until-after-diwali.amp.html' },
  scr: { t: 'Screener.in quarterly results (consolidated; reported EBITDA = operating profit, after the ESOP charge, before other income) and daily price series (30-Oct-2026 close ₹153.25)', url: 'https://www.screener.in/company/PINELABS/consolidated/' },
};

// GAM's implied Q2FY27 estimate: the initiation's FY27E without the H2-only UPI MDR (~₹35 cr, taken at full margin), less Q1
// actuals, split on Q2's FY26 share of Q2-Q4: DITP (FY27E 1,837 x 1.17) 440 of 1,402; IAP (874 x 1.30) 210 of 692; adjusted
// EBITDA (reported 555 + ESOP 110 + other add-backs 25 = 690) 122 of 439. Reported EBITDA = adjusted less a third of the
// remaining FY27E ESOP (110 - Q1 26) and a quarter of the add-backs; PAT adds a third of the remaining FY27E other income,
// less D&A and interest (initiation model, less Q1), taxed at the initiation's 29%.
const MDR = 35, Q1 = { ditp: 499, iap: 238, rev: 737, adj: 126, ebitda: 95, oi: 29, dep: 73, int: 13, pat: 19.6, eps: 0.17 };
const est = { ditp: (1837 * 1.17 - MDR - Q1.ditp) * 440 / 1402, iap: (874 * 1.30 - Q1.iap) * 210 / 692 };
est.rev = est.ditp + est.iap;
est.adj = (init.estimates.ebitda[0] + 110 + 25 - MDR - Q1.adj) * 122 / 439;
est.ebitda = est.adj - (110 - 26) / 3 - 25 / 4;
est.pat = (est.ebitda + (FZ.otherIncome[0] - Q1.oi) / 3 - (FZ.dep[0] - Q1.dep) / 3 - (FZ.interest[0] - Q1.int) / 3) * (1 - 0.29);
est.eps = est.pat / sh;
// Actuals: presentation p.3, p.12-16 (revenue, segments, contribution, adjusted EBITDA); Screener (reported EBITDA = operating
// profit, EPS); PAT ₹38.6 cr per MOSL (₹386m; presentation ₹39 cr). Q1 PAT ₹19.6 cr (MOSL: Q2 +97% QoQ; presentation ₹20 cr).
const act = { ditp: 532, iap: 275, rev: 806, cm: 587, adj: 155, ebitda: 126, pat: 38.6, eps: 0.33 };
const yq = { ditp: 440, iap: 210, rev: 650, cm: 497, adj: 122, ebitda: 75, pat: 6.0, eps: 0.06 };
const qq = { ...Q1, cm: 533 };
// MOSL 2QFY27E (results note p.2): revenue ₹7.9b, adjusted EBITDA margin 21.54% (₹1.7b), contribution margin 74.33%, PAT ₹514m.
const cons = { rev: 790, adjM: 21.54, cmM: 74.33, pat: 51.4 };
cons.adj = cons.rev * cons.adjM / 100;
const mg = (o, k = 'adj') => o[k] / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: yq.rev, q: qq.rev, f: 'n0' },
    { k: 'DITP revenue (₹ cr)', a: act.ditp, e: est.ditp, c: null, y: yq.ditp, q: qq.ditp, f: 'n0' },
    { k: 'IAP revenue (₹ cr)', a: act.iap, e: est.iap, c: null, y: yq.iap, q: qq.iap, f: 'n0' },
    { k: 'Contribution margin (%)', a: mg(act, 'cm'), e: null, c: cons.cmM, y: mg(yq, 'cm'), q: mg(qq, 'cm'), f: 'pct', bp: true },
    { k: 'Adjusted EBITDA (₹ cr)', a: act.adj, e: est.adj, c: cons.adj, y: yq.adj, q: qq.adj, f: 'n0' },
    { k: 'Adjusted EBITDA margin (%)', a: mg(act), e: mg(est), c: cons.adjM, y: mg(yq), q: mg(qq), f: 'pct', bp: true },
    { k: 'EBITDA, reported (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: qq.ebitda, f: 'n0' },
    { k: 'EBITDA margin, reported (%)', a: mg(act, 'ebitda'), e: mg(est, 'ebitda'), c: null, y: mg(yq, 'ebitda'), q: mg(qq, 'ebitda'), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: yq.pat, q: qq.pat, f: 'n1' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: qq.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E without the H2-only UPI MDR (~₹${MDR} cr, at full margin), less Q1, split on Q2's FY26 share of Q2-Q4 (DITP 31.4%, IAP 30.3%, adjusted EBITDA 27.8%); reported EBITDA = adjusted less ESOP and other add-backs at the FY27E run-rate; PAT adds other income less D&A and interest on the initiation path, taxed at 29%. Consensus = MOSL's 2QFY27 estimates (results note, 29-Oct-2026); no pre-results poll was found. Reported EBITDA is Screener's operating profit (after the ESOP charge, before other income); adjusted EBITDA is the company's (adds back ESOP ₹23 cr, impairment and FX).`,
  src: [SRC.ppt, SRC.scr, SRC.mosl],
};

const ops = {
  verticalsHead: 'Revenue and profit', geosHead: 'Volumes and reach', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    ['DITP revenue (₹532 cr)', r1(pct(act.ditp, qq.ditp)), r1(pct(act.ditp, yq.ditp))],
    ['IAP revenue (₹275 cr)', r1(pct(act.iap, qq.iap)), r1(pct(act.iap, yq.iap))],
    ['Revenue from operations (₹806 cr)', r1(pct(act.rev, qq.rev)), r1(pct(act.rev, yq.rev))],
    ['Contribution margin (₹587 cr)', r1(pct(act.cm, qq.cm)), r1(pct(act.cm, yq.cm))],
    ['Adjusted EBITDA (₹155 cr)', r1(pct(act.adj, qq.adj)), r1(pct(act.adj, yq.adj))],
    ['EBITDA, reported (₹126 cr)', r1(pct(act.ebitda, qq.ebitda)), r1(pct(act.ebitda, yq.ebitda))],
  ],
  geos: [
    ['Platform GTV (₹4.45 lakh cr)', r1(pct(445, 422)), r1(pct(445, 424))],
    ['GTV ex Fintech Infrastructure (₹2.66 lakh cr)', null, 31],
    ['Transactions (229 crore)', r1(pct(229, 201)), 22],
    ['Digital checkout points (22.3 lakh)', r1(pct(22.3, 21.7)), 17],
    ['Mid-market DCPs', null, 49],
    ['UPI GTV on DCPs', null, 77],
    ['Merchants (11.6 lakh)', r1(pct(1160, 1150)), 13],
    ['South-East Asia revenue', null, 40],
  ],
  kpis: [
    ['Contribution margin (%)', r1(mg(act, 'cm')).toFixed(1), r1(mg(qq, 'cm')).toFixed(1), `${r1(mg(yq, 'cm'))}% a year ago: more low-margin prepaid distribution and device sales`],
    ['Adjusted EBITDA margin (%)', r1(mg(act)).toFixed(1), r1(mg(qq)).toFixed(1), `${r1(mg(yq))}% a year ago; FY27 guidance of 21% kept`],
    ['Employee cost ex-ESOP (% of revenue)', r1(245 / act.rev * 100).toFixed(1), r1(242 / 737 * 100).toFixed(1), `${r1(239 / yq.rev * 100)}% a year ago; ~5,200 staff, up ~675 YoY (sales and field)`],
    ['Other indirect costs (₹ cr)', '76', '62', '+65% YoY: brand (Global Fintech Fest), top-merchant investments'],
    ['ESOP charge (₹ cr)', '23', '26', '−20% YoY'],
    ['Effective tax rate (%)', '37', '48', 'Seen tapering to ~30% by the FY27 exit'],
    ['Operating cash flow (₹ cr)', '350', '(159)', '₹200 cr before early settlement (Q1: ₹78 cr)'],
    ['Net cash (₹ cr)', '2,345', '2,123', 'Gross cash ₹2,528 cr, borrowings ₹183 cr at 30-Sep-2026'],
    ['Monthly UPI GTV (₹ cr)', '~20,000', '–', '68% two-year CAGR; 65%+ above ₹2,000; FY28 aim ₹33-34k cr'],
    ['International revenue (% of total)', '15', '16', 'A large global retailer exited in Singapore (low-margin gift cards)'],
  ],
  src: [SRC.ppt, SRC.call, SRC.mosl, SRC.scr],
};

const quotes = [
  ['Amrish Rau, CEO, on when the UPI MDR will start (29-Oct call)', 'I have nothing more to add in terms of when UPI MDR will go live. Ball is completely in NPCI\'s court.', 'call'],
  ['Pine Labs management (presentation p.11)', 'Rollout has been deferred pending regulatory clarity, but our distribution, technology, and operations are ready to execute immediately once the final framework and implementation date are announced.', 'ppt'],
  ['Amrish Rau, CEO, on revenue growth (29-Oct call)', 'We are feeling very confident that we will come in higher than the 23%, 23.5% of revenue growth that we had talked about at the start of this year.', 'call'],
  ['Amrish Rau, CEO, on H2 and the FY27 adjusted EBITDA margin (29-Oct call)', 'I do expect the H2 EBITDA will be at a much higher position than where it was for H1. ... I am expecting to come in at 21 at least.', 'call'],
  ['Pine Labs management (presentation p.9)', 'As these entities scale toward profitability ... we expect the consolidated ETR to taper gradually to ~30% by the exit of FY27.', 'ppt'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count. Adjusted EBITDA =
// reported + ESOP + ~₹25 cr of other add-backs (assumptions.adjBridge).
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const oldEsop = [110, 120, 130], newEsop = A.adjBridge.esop, oth = A.adjBridge.other;
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const oAdj = old.ebitda.map((v, i) => v + oldEsop[i] + oth[i]), nAdj = F.ebitda.map((v, i) => v + newEsop[i] + oth[i]);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'Adjusted EBITDA (₹ cr)', old: oAdj, neu: nAdj, f: 'n0' },
    { k: 'Adjusted EBITDA margin (%)', old: oAdj.map((v, i) => v / old.sales[i] * 100), neu: nAdj.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'EBITDA, reported (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin, reported (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n2' },
  ],
  drivers: [
    ['DITP growth (%)', [17, 18, 16], A.build.growth.ditp],
    ['IAP growth (%)', [30, 24, 22], A.build.growth.iap],
    ['ESOP charge (₹ cr)', oldEsop, newEsop],
    ['Tax rate (%)', [29, 25.5, 25.5], A.taxRate],
    ['Capex (₹ cr)', [280, 320, 360], A.capex],
  ],
};

const ev = V.blend.methods.find(m => m.key === 'ev'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const px = M.price.last, up = r1(V.upside), sinceInit = pct(px, prev.price);
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const evNow = (px * sh - 2345) / ev.metric; // market value less the company's 30-Sep net cash, on Sep-28E EBITDA
const epsChg = i => r1(pct(ne[i], oe[i]));
const out = {
  symbol: 'PINELABS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-29', price: px, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Growth beats, adjusted margin back to 19%, UPI MDR waits on NPCI. Target unchanged at ₹${n0(V.tp)}; ${rating} (from ${prev.rating}) on the price fall`,
  verdict: `Against our path, a beat on revenue and adjusted EBITDA and in line on PAT; against MOSL's estimates, revenue beat but adjusted EBITDA (−${Math.round(-pct(act.adj, cons.adj))}%) and PAT (−${Math.round(-pct(act.pat, cons.pat))}%) missed. We cut FY27E EPS by ${Math.abs(Math.round(epsChg(0)))}% and FY28E by ${Math.abs(Math.round(epsChg(1)))}% (higher tax, no UPI MDR this year) and keep FY29E; the target stays ₹${n0(V.tp)}. ` + (up >= 0 ? `At ₹${px} the stock offers ${Math.round(up)}% upside: ${rating}, from ${prev.rating}, only because the price has fallen ${Math.abs(Math.round(sinceInit))}% since initiation.` : `At ₹${px} the stock is ${Math.abs(Math.round(up))}% above it: ${rating}.`),
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${r1(pct(act.rev, yq.rev))}% YoY, +${r1(pct(act.rev, qq.rev))}% QoQ), ${r1(pct(act.rev, est.rev))}% above our ₹${n0(est.rev)} cr path and ${Math.round(pct(act.rev, cons.rev))}% above MOSL. DITP ₹532 cr (+21%; our path +${Math.round(pct(est.ditp, yq.ditp))}%) on mid-market DCPs (+49%) and flow revenue; IAP ₹275 cr (+31%) in line despite a large retailer's exit from gift-card distribution in Singapore.`,
    `Adjusted EBITDA ₹155 cr (${r1(mg(act))}%, +${Math.round((mg(act) - mg(yq)) * 100)} bp YoY, +${Math.round((mg(act) - mg(qq)) * 100)} bp QoQ) beat our ₹${n0(est.adj)} cr but missed MOSL's ~₹${n0(cons.adj)} cr: employee cost fell to 30% of revenue (37% a year ago), while other indirect costs (brand, Global Fintech Fest, top merchants) rose 65%. PAT ₹38.6 cr matched our path (₹${r1(est.pat)} cr); tax at 37% (Q1 48%) still takes over a third of pre-tax profit.`,
    'UPI MDR, which we had from H2FY27, is deferred with no date ("Ball is completely in NPCI\'s court", CEO). Pine Labs processes ~₹20,000 cr of UPI a month, 65%+ of it above ₹2,000, so the option is real but undated: we remove FY27E MDR (~₹35 cr) and cut FY28E to ~₹60 cr (was ~₹100 cr).',
    `Net: FY27E EPS cut ${Math.abs(epsChg(0))}%, FY28E ${Math.abs(epsChg(1))}%, FY29E ${epsChg(2) === 0 ? 'unchanged' : epsChg(2) + '%'}; Sep-28E EBITDA +${r1(pct(ev.metric, (old.ebitda[1] + old.ebitda[2]) / 2))}%; target ₹${n0(V.tp)} on the same 17.5x. The stock has fallen ${Math.abs(Math.round(sinceInit))}% since initiation to ₹${px} (−6.7% on 30-Oct), so the upside is now ${Math.round(up)}%: ${rating}.`,
  ],
  results, ops, quotes,
  keyFinNote: 'EBITDA is reported (after the ESOP charge, before other income); the company\'s adjusted EBITDA adds back ESOP and other items (Q2FY27: ₹155 cr adjusted vs ₹126 cr reported).',
  view: [
    `The initiation's SELL rested on three points: margins held back by the distribution mix and the sales build-out, an undated UPI MDR stream that the street already capitalised, and a full multiple. Q2 helped on the first (adjusted margin back to 19.2%, employee cost down to 30% of revenue, contribution margin steady at 72.8%), confirmed the second (MDR deferred; the CEO agreed with an analyst's ₹80-230 cr a year but will not count it until it is implemented), and the third has eased only because the price fell: at ₹${px} the stock trades at ~${r1(evNow)}x Sep-28E EBITDA after net cash, against our 17.5x.`,
    `Revenue: H1 revenue is ₹1,543 cr (+22%). We assume H2 +24% YoY (DITP +20%, IAP +31%) with no MDR, giving FY27E ₹${n0(F.sales[0])} cr (+${r1(F.salesGrowth[0])}%; was ₹${n0(old.sales[0])} cr including ₹35 cr of MDR), below the CEO's "higher than the 23%, 23.5%", which needs H2 +25%. FY28E: DITP +18% (with ~₹60 cr of MDR, was ~₹100 cr) and IAP +25% (was 24%) as India IAP grows 40%+.`,
    `Margins and tax: the CEO's "21 at least" for FY27 needs ~23.4% in H2 (H2FY26: 21.9%); he expects H2 EBITDA "at a much higher position" than H1 as ~675 new sales and field staff mature. We take 20.5% for FY27E (was 21%, which included the MDR) and 23.5% / 26% for FY28-29E: reported EBITDA margin ${r1(F.ebitda[0] / F.sales[0] * 100)}% / ${r1(F.ebitda[1] / F.sales[1] * 100)}% / ${r1(F.ebitda[2] / F.sales[2] * 100)}% after ESOP. Tax: 33% for FY27E (was 29%) and 27% for FY28E (was 25.5%), as overseas and newer units stay loss-making. Capex rises to ₹350 cr in FY27-28E (H1 ~₹240 cr: ~₹35 cr slipped from Q4FY26, device advances; then growth and soundboxes).`,
    `Why ${rating}, not BUY: nothing in the quarter moves the target; the rating changes because the price fell. MOSL (Buy, ₹235 on 24x FY28E EV/EBITDA) models a 26.2% FY28E adjusted margin, and brokers put FY28E MDR revenue at ₹155-160 cr in September; we take 23.5% and ~₹60 cr of MDR, and want to see the H2 step-up and the MDR before paying more than 17.5x.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr + net cash`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (17.5x EV/EBITDA on Sep-28E: Pine Labs' own one-year-forward median since 14-May-2026, 19.6x, times the peers' −10.6% move over the same window) and roll nothing forward a month after initiation: only earnings and net cash change. Sep-28E EBITDA rises to ₹${n0(ev.metric)} cr (was ₹930 cr), offset by lower net cash at the target date (higher capex and tax), so the target stays ₹${n0(V.tp)}, ${Math.round(up)}% above the 30-Oct-2026 close of ₹${px}. The stock rose 1% on results day (₹164.21 on 29-Oct) and fell 6.7% on 30-Oct.`,
    scen: [['Bear', SC.bear.tp, `${A.valuation.blend.methods[0].multiple.bear}x: contribution margin keeps falling with the distribution mix, prepaid rules tighten, MDR shared away`], ['Base', V.tp, '17.5x Sep-28E'], ['Bull', SC.bull.tp, `${A.valuation.blend.methods[0].multiple.bull}x: MDR monetises as brokers assume, adjusted margin near the street's 26-30% by FY28E (MOSL 26.2%)`]],
  },
  risks: [
    'Upside: UPI MDR starts within FY27-28 at the brokers\' ₹155-160 cr a year, high-margin revenue we only partly model (~₹60 cr in FY28E).',
    'Upside: H2 delivers the guided step-up (adjusted margin ~23%+), taking FY27 to 21% and FY28E toward the street\'s 26-30%.',
    'Downside: the investment phase (brand, soundboxes, international, ~675 new staff) runs longer and contribution margin keeps sliding (76.5% → 72.8% in a year).',
    'Tax: loss-making overseas and newer units keep the effective rate above 30% into FY28.',
    'Regulation and concentration: MDR sharing with acquiring banks and large merchants; prepaid and gift-card rules; lumpy large distribution accounts (the Singapore exit).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 30-Oct-2026: the 29-Oct-2026 results, the exchange-filed investor presentation, the 29-Oct-2026 earnings call, MOSL\'s 29-Oct results note, news on the UPI MDR deferral, and the 30-Oct closing price (Screener.in daily series). MOSL\'s pre-results 2QFY27 estimates stand in for consensus.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`PINELABS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} adj ${Math.round(est.adj)} EBITDA ${Math.round(est.ebitda)} PAT ${r1(est.pat)} vs act ${act.rev}/${act.adj}/${act.ebitda}/${act.pat}; EPS chg ${[0, 1, 2].map(epsChg).join('/')}; EV now ${r1(evNow)}x; DCF ${Math.round(dcf.value)}`);

// INDIANB Q2FY27 results update (dated 16-Oct-2026, the trading day after the Thursday 15-Oct-2026 results and
// 5:30 pm analyst call). Writes data/raw/INDIANB/research/updates/Q2FY27.json, read by public/update.html. New
// estimates, target and scenarios come from data/models/INDIANB.json; old estimates are the initiation's
// (public/frozen/INDIANB.json, the model as published on 30-Sep-2026). Consolidated basis, as in the initiation
// (Screener consolidated quarterly rows); standalone figures from the bank's release are labelled as such.
// Usage: node src/model.js INDIANB && node tools/authoring/INDIANB.update-Q2FY27.js && node src/model.js INDIANB
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'INDIANB', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'INDIANB.json'), 'utf8'));
const O = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'INDIANB.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-16';
if (M.meta.asOf !== DATE) throw new Error(`INDIANB model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.sharesOut[0];
const OF = O.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 16-Oct-2026 close). The call transcript was not used (filed later); call remarks are
// reported speech from a same-week summary and the Motilal Oswal note of 16-Oct-2026.
const SRC = {
  scr: { t: 'Screener.in consolidated quarterly results (Sep-2026 quarter) and closing price', url: 'https://www.screener.in/company/INDIANB/consolidated/' },
  res: { t: 'Indian Bank Q2FY27 results (Reg. 33 filing, 15-Oct-2026), as reported by PSU Connect, 15-Oct-2026', url: 'https://www.psuconnect.in/financial/indian-bank-q2-net-profit-rises-15-to-3462-crore' },
  mb: { t: 'Multibagg, 15-Oct-2026 (standalone NII, other income, operating profit; Q1FY27 comparatives)', url: 'https://www.multibagg.ai/market-pulse/articles/indian-bank-q2-fy27-results-cmv9b3ong00012orzpok8b55e' },
  call: { t: 'Indian Bank Q2FY27 earnings call, 15-Oct-2026, as summarised by Sovrenn (published 19-Oct-2026; figures cross-checked to the 16-Oct broker note)', url: 'https://www.sovrenn.com/knowledge/indian-bank-concall-q2-fy27-results-deposit-growth-guidance-revised-to-12-13-advances-targeted-at-14-15-outlook' },
  mosl: { t: 'Motilal Oswal post-results note (Buy, ₹1,025), 16-Oct-2026, via InvestmentGuru India', url: 'https://investmentguruindia.com/newsdetail/buy-indian-bank-ltd-for-the-target-rs-1-025-by-motilal-oswal-financial-services-ltd676988' },
  cov: { t: 'Indian Bank, "Analyst coverage on bank\'s share price" (broker reports dated 15-16 Oct 2026)', url: 'https://indianbank.bank.in/en/analyst-coverage-on-bank-s-share-price' },
};

// Q2FY27 actual (consolidated, Screener) vs our implied Q2 estimate. GAM's Q2 estimate = the initiation's FY27E less
// Q1FY27 actual, spread over Q2-Q4: NII grows at the constant QoQ rate q that makes Q2+Q3+Q4 equal FY27E NII less Q1;
// other income excluding associates (the initiation grossed associates up to ~₹320 cr pre-tax a year inside other
// income; Screener books them below the tax line in quarters, ~₹60-100 cr a quarter after tax) and opex + provisions
// are one-third each of FY27E less Q1; PAT = PBT × (1 − 25.8%) + ₹60 cr associates. Consensus: no poll found;
// Motilal Oswal called PAT in line with its estimate and NII in line (₹7,720 cr vs ₹7,640 cr).
const ASSOC_Y = 320, ASSOC_Q = 60;
const q1 = { nii: 18095 - 10657, oi: 2902, exp: 5946, pbt: 4394, pat: 3357, eps: 24.92 };
const y = { nii: 16628 - 10040, oi: 2643, exp: 5108, pbt: 4123, pat: 3109, eps: 23.07 }; // Q2FY26
const act = { nii: 19149 - 11389, oi: 4187, exp: 7099, pbt: 4848, pat: 3541, eps: 26.29 };
const NSE = 1380, ECL = 1500; // one-off NSE stake gain in other income; extra ECL buffer in provisions (standalone, MOSL/call)
const rest = OF.nii[0] - q1.nii;
let q = 1.03; for (let i = 0; i < 60; i++) q = q - (q1.nii * (q + q * q + q * q * q) - rest) / (q1.nii * (1 + 2 * q + 3 * q * q));
const est = { nii: q1.nii * q, oi: (OF.otherIncome[0] - ASSOC_Y - q1.oi) / 3, exp: (OF.opex[0] + OF.provisions[0] - q1.exp) / 3 };
est.pbt = est.nii + est.oi - est.exp; est.pat = est.pbt * (1 - 0.258) + ASSOC_Q; est.eps = est.pat / sh;
const core = { pbt: act.pbt - NSE + ECL };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: y.nii, q: q1.nii, f: 'n0', note: 'Consolidated; standalone ₹7,719 cr (+17.8% YoY)' },
    { k: 'Other income ex-associates (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oi, f: 'n0', note: `Incl. ~₹${n0(NSE)} cr one-off NSE stake gain` },
    { k: 'PBT before associates (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: y.pbt, q: q1.pbt, f: 'n0', note: `Ex-NSE gain and extra ECL: ₹${n0(core.pbt)} cr` },
    { k: 'PAT, consolidated (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0', note: 'Standalone ₹3,462 cr (+14.7% YoY)' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
    { k: 'NIM, standalone (%)', a: 3.31, e: null, c: null, y: 3.23, q: 3.29, f: 'n2', bp: true },
    { k: 'Gross NPA (%)', a: 1.61, e: null, c: null, y: 2.6, q: 1.86, f: 'n2', bp: true },
    { k: 'Net NPA (%)', a: 0.14, e: null, c: null, y: 0.16, q: 0.15, f: 'n2', bp: true },
    { k: 'Credit cost ex-ECL buffer, annualised (%)', a: 0.22, e: null, c: null, y: null, q: 0.23, f: 'n2', bp: true },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E less Q1 actual over Q2-Q4 (NII +${r1((q - 1) * 100)}% QoQ; other income ex-associates, opex + provisions one-third each), tax 25.8%, associates ~₹${ASSOC_Q} cr a quarter added to PAT. Consolidated rows are Screener's (interest earned less interest expended; "expenses" = opex + provisions; associates below the tax line). Opex + provisions ₹${n0(act.exp)} cr vs GAM ₹${n0(Math.round(est.exp))} cr (+${r1((act.exp / est.exp - 1) * 100)}%, adverse) because the bank used the ~₹${n0(NSE)} cr NSE gain to book a ₹${n0(ECL)} cr extra ECL buffer; ex both, expenses were ~₹${n0(act.exp - ECL)} cr, ${Math.abs(r1(((act.exp - ECL) / est.exp - 1) * 100))}% below our path. Tax ~29% (gain on the NSE sale) vs 25.8% assumed. No consensus poll found; Motilal Oswal: PAT in line, NII in line, other income +39% and opex −4% vs its estimates. Variance tags are favourable for income and profit; for NPAs a negative variance is good.`,
  src: [SRC.scr, SRC.res, SRC.mb, SRC.mosl],
};

// Operating metrics. The page's two small tables are labelled for IT services ("vertical", "geography", "CC");
// here they carry advances by segment (left) and deposits/business (right): QoQ and YoY growth, %.
const ops = {
  verticals: [
    ['Agriculture', 8.1, null],
    ['MSME', 5.5, null],
    ['Retail', 4.3, null],
    ['RAM (retail + agri + MSME)', null, 17.7],
    ['Corporate', 1.3, null],
    ['Gross advances (~₹7.1 lakh cr)', 5.7, 16.4],
  ],
  geos: [
    ['Deposits (incl. US$2.4bn FCNR(B))', 3.0, 12.5],
    ['Total business', null, 14.2],
    ['Agri gold loans (₹1.16 lakh cr)', null, 22],
    ['Standalone NII (₹7,719 cr)', 3.8, 17.8],
    ['Standalone operating profit (₹7,090 cr)', 27.6, 46.6],
  ],
  kpis: [
    ['NIM, standalone (%)', '3.31', '3.29', 'Guided +5-6bp in Q3 on repo hikes'],
    ['Domestic CASA ratio (%)', '39.4', '39.7', 'Target ~40%; overall CASA 35.9%'],
    ['Cost-to-income (%)', '44.6 (39.3 ex-NSE)', '44.8', 'Opex ₹4,580 cr, +9% YoY'],
    ['Provisions, standalone (₹ cr)', '1,882', '1,196', 'Incl. ₹1,500 cr extra ECL buffer'],
    ['Floating/ECL buffer, cumulative (₹ cr)', '2,500', '1,000', '~₹1,000 cr more expected; total need ~₹3,500 cr'],
    ['Slippages (₹ cr)', '~1,200', '~1,300', 'SMA book 0.21% (Q1 0.26%)'],
    ['GNPA / NNPA (%)', '1.61 / 0.14', '1.86 / 0.15', 'PCR incl. TWO 98.2%'],
    ['CRAR / CET1 (%)', '16.21 / 15.18', '– / 16.51', 'Board approved ₹7,000 cr of bonds (no equity)'],
    ['CD ratio (%)', '81.4', '79.7', 'Up 171bp QoQ'],
    ['RoE, standalone annualised (%)', '19.7', '–', 'Flattered by the NSE gain'],
  ],
  src: [SRC.res, SRC.call, SRC.mosl, SRC.mb],
};

const quotes = [
  ['Binod Kumar, MD & CEO (call, reported)', 'Growth strategy is balanced, neither aggressive nor subdued, with quality over quantity in lending; stress is not yet visible in the portfolio.', 'call'],
  ['Management (call, reported)', 'Advances to grow 14-15% and deposits 12-13%; corporate book 10-12%, pipeline ~₹63,000 crore.', 'call'],
  ['Management (call, reported)', 'NIM to expand a further 5-6 bp in Q3 from deposit repricing and the repo increase; treasury income to stay muted.', 'mosl'],
  ['Management (call, reported)', 'Extra ECL provision of ₹1,500 crore this quarter takes the buffer to ₹2,500 crore, against an expected total impact of ~₹3,500 crore.', 'call'],
  ['Motilal Oswal (Buy, ₹1,025)', 'A healthy quarter; margins expand 2bp QoQ. One-off gain in other income utilized to create a provisioning buffer.', 'mosl'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates (EPS must stay at rows[4]: the page sidebar reads it there): old = initiation model (public/frozen/INDIANB.json), new = this build.
const oe = OF.eps, ne = F.eps;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Net interest income (₹ cr)', old: OF.nii, neu: F.nii, f: 'n0' },
    { k: 'Other income (₹ cr)', old: OF.otherIncome, neu: F.otherIncome, f: 'n0' },
    { k: 'PPOP (₹ cr)', old: OF.ppop.map((v, i) => v + OF.otherIncome[i]), neu: F.ppop.map((v, i) => v + F.otherIncome[i]), f: 'n0' },
    { k: 'PAT (₹ cr)', old: OF.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
    { k: 'BVPS (₹)', old: OF.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: OF.roe, neu: F.roe, f: 'pct', bp: true },
    { k: 'Operating expenses (₹ cr)', old: OF.opex, neu: F.opex, f: 'n0' },
    { k: 'Provisions (₹ cr)', old: OF.provisions, neu: F.provisions, f: 'n0' },
  ],
  drivers: [
    ['Net advances growth (%)', OF.aumGrowth, F.aumGrowth],
    ['Interest earned / avg advances (bp)', OF.yieldOnAum.map(v => v * 100), F.yieldOnAum.map(v => v * 100)],
    ['Opex / avg advances (bp)', OF.opexPct.map(v => v * 100), F.opexPct.map(v => v * 100)],
    ['Credit cost (bp)', OF.creditCost.map(v => v * 100), F.creditCost.map(v => v * 100)],
  ],
};

const m = k => V.blend.methods.find(x => x.key === k), pb = m('pb'), jpb = m('jpb'), ri = m('ri'), pe = m('pe');
const opb = O.forecast.dcf.blend.methods.find(x => x.key === 'pb');
const chg = (a, b) => r1((a / b - 1) * 100);
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'INDIANB', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-15', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Strong core, one-off NSE gain spent on ECL buffer; estimates up, but the stock is well above our value. SELL',
  verdict: `Beat: consolidated PAT ₹${n0(act.pat)} cr was ${Math.round(chg(act.pat, est.pat))}% above our path, on NII ${r1(chg(act.nii, est.nii))}% ahead (NIM 3.31%, +2bp QoQ) and a ₹${n0(NSE)} cr NSE stake gain, most of which went into a ₹${n0(ECL)} cr extra ECL buffer; core profit before the two was stronger still. We raise FY27E EPS ${r1(chg(ne[0], oe[0]))}% and FY28-29E ${r1(chg(ne[1], oe[1]))}% / ${r1(chg(ne[2], oe[2]))}%; the 0.85x Sep-28E P/B target moves to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(r1(V.upside))}% below the ₹${M.price.last} close: SELL.`,
  takeaways: [
    `Growth stepped up: advances +16.4% YoY (+5.7% QoQ; agri +8.1% and MSME +5.5% QoQ, RAM +17.7% YoY) against deposits +12.5% with US$2.4bn of FCNR(B); CD ratio 81.4%. Guidance raised to 14-15% advances, 12-13% deposits.`,
    `Margin held up: consolidated NII ₹${n0(act.nii)} cr (+${r1(chg(act.nii, y.nii))}% YoY, +${r1(chg(act.nii, q1.nii))}% QoQ), NIM 3.31% (+2bp QoQ), a further 5-6bp guided for Q3 on the repo increase, even as borrowings lifted interest expense ${r1(chg(11389, 10657))}% QoQ.`,
    `One-off in, buffer out: other income ₹${n0(act.oi)} cr (+59% YoY) held a ~₹${n0(NSE)} cr NSE gain; provisions rose to ₹1,882 cr with a ₹${n0(ECL)} cr extra ECL buffer (₹2,500 cr cumulative of an expected ~₹3,500 cr). Underlying credit cost ~22bp; GNPA 1.61% (−25bp QoQ), NNPA 0.14%, SMA 0.21%.`,
    `What changed: loan growth FY27E ${F.aumGrowth[0]}% (was ${OF.aumGrowth[0]}%), other income +₹${n0(F.otherIncome[0] - OF.otherIncome[0])} cr in FY27E, credit cost FY27E ${F.creditCost[0]}% (was ${OF.creditCost[0]}%), opex/advances −3 to −8bp. FY27E PAT ₹${n0(F.pat[0])} cr (+${r1(chg(F.pat[0], OF.pat[0]))}%); method and multiple unchanged.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation's case was that Indian Bank is a well-run PSU bank whose returns are flattered by near-zero NPA formation, high write-off recoveries and 98% coverage, and whose price already paid for that at ~1.2x book. Q2 strengthens the operating story: loans grew faster than we modelled, NIM rose when we expected it to drift, opex was below our path, and asset quality improved again. Using the NSE gain to pre-fund ECL is prudent and lowers the transition risk we flagged.`,
    `We lift FY27E PAT to ₹${n0(F.pat[0])} cr (was ₹${n0(OF.pat[0])} cr) and FY28E to ₹${n0(F.pat[1])} cr (was ₹${n0(OF.pat[1])} cr). FY27E carries the extra ECL provisions (credit cost ${F.creditCost[0]}%, ~₹${n0(F.provisions[0])} cr) and the NSE gain in other income, which broadly offset; the upgrade comes from faster loan growth, a firmer NIM and lower opex. FY28-29E credit cost stays at 0.60%: the buffer covers the transition, not the ~10-15bp of recurring ECL cost.`,
    `What we do not change: the 0.85x Sep-28E book multiple (own forward P/B median × the PSU-bank set's move). The quarter lifts earnings and book (Sep-28E BVPS ₹${r1(pb.metric)} vs ₹${r1(opb.metric)}) but does not change the multiple evidence; ROE of 15-16% on our numbers still fades towards 14% as recoveries and treasury normalise and ECL becomes a running cost.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)} (was ₹${r1(opb.metric)}); own forward P/B median × PSU-set move`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `(ROE ${AS.valuation.sustainableRoe} − g ${AS.valuation.g}) ÷ (Ke ${r1(V.ke)} − g), Sep-27E book`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to ${AS.valuation.sustainableRoe}%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged: 0.85x Sep-28E book. Higher profit lifts book ~1.5%, so the rounded target rises to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(r1(V.upside))}% below the 16-Oct-2026 close of ₹${M.price.last} (the stock fell ~3% on results day and recovered to a weekly gain of ~3%). The street is far higher: Motilal Oswal ₹1,025 (Buy, 1.4x Mar-28E ABV), ICICI Securities ₹1,020, Anand Rathi ₹1,086, Systematix ₹1,000, Nuvama ₹975, YES Securities ₹1,125. Our target is below every one of them; the gap is the multiple (they pay 1.3-1.5x forward book, we pay the stock's own 0.85x history), not earnings, where our FY28E ROE of ${r1(F.roe[1])}% is close to theirs. The residual-income and justified-P/B cross-checks (~₹${n0(ri.value)} / ₹${n0(jpb.value)}) sit between our target and the street.`,
    scen: [['Bear', SC.bear.tp, SC.bear.narrative || 'Agri/MSME stress and ECL lift credit cost; slower growth; ROE 12%'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, SC.bull.narrative || 'Faster growth, NIM at the top of guidance; ROE 15.5%']],
  },
  risks: [
    'Upside: the market keeps paying the PSU-bank re-rating (1.2-1.4x book) for a 16-19% ROE; rate hikes lift NIM for several quarters; the ECL buffer leaves FY28 credit cost near today\'s ~22bp.',
    'Funding: loans (+16%) outgrow deposits (+12.5%); CD ratio 81.4% is above the ~80% management flagged, and borrowings/FCNR raised funding cost in Q2.',
    'Agriculture and gold loans: agri gold book ₹1.16 lakh cr (+22% YoY) and agri growth of 8% QoQ concentrate risk in a segment exposed to monsoon and gold prices.',
    'Earnings quality: Q2 other income relied on a one-off NSE gain; recoveries from written-off loans and treasury are guided lower.',
    'State ownership: directed lending, wage revision, dividend demands.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Oct-2026: the 15-Oct-2026 results and analyst call as reported on 15-16 Oct (the Sovrenn call summary, published 19-Oct, is used only for figures and guidance also in the 16-Oct Motilal Oswal note or the bank\'s release), post-results broker reports dated 15-16 Oct listed on the bank\'s website, Screener\'s consolidated quarterly rows, and the 16-Oct closing price (Screener series). The call transcript was not used; no pre-results consensus poll was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`INDIANB Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est NII ${Math.round(est.nii)} vs ${act.nii}, OI ${Math.round(est.oi)} vs ${act.oi}, exp ${Math.round(est.exp)} vs ${act.exp}, PBT ${Math.round(est.pbt)} vs ${act.pbt}, PAT ${Math.round(est.pat)} vs ${act.pat}; EPS chg ${ne.map((v, i) => chg(v, oe[i])).join('/')}`);

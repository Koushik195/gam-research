// CPPLUS (Aditya Infotech) Q2FY27 results update, dated 6-Nov-2026: the trading day after the 5-Nov-2026 board meeting
// (results and presentation filed with NSE/BSE on 5-Nov-2026 after market hours; earnings call 6-Nov-2026 afternoon).
// Writes data/raw/CPPLUS/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/CPPLUS.json; the old estimates are the initiation's (history.json). The 6-Nov-2026 close (Rs4,131.40,
// Screener daily series) is added to the price series by CPPLUS.patch.js.
// Usage: node src/model.js CPPLUS && node tools/authoring/CPPLUS.update-Q2FY27.js && node src/model.js CPPLUS
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CPPLUS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CPPLUS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`CPPLUS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (M.price.lastDate !== DATE) throw new Error(`CPPLUS price date is ${M.price.lastDate}; the 6-Nov-2026 close should come from CPPLUS.patch.js`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 6-Nov-2026).
const SRC = {
  ppt: { t: 'Aditya Infotech Q2 & H1 FY27 investor presentation, filed with NSE/BSE 5-Nov-2026 (consolidated P&L, Annexure A1-A2; guidance, slide 13)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/46823a7d-6dc1-415f-8023-72ef1c3bf70b.pdf' },
  call: { t: 'Aditya Infotech Q2FY27 earnings call, 6-Nov-2026 (hosted by ICICI Securities; transcript later filed with NSE/BSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/c1903e99-00a8-4d4d-8707-e38e4a52474a.pdf' },
  scr: { t: 'Screener.in quarterly results, consolidated (operating profit excludes other income; the Rs34.4 cr fire loss sits in other income)', url: 'https://www.screener.in/company/CPPLUS/consolidated/' },
  px: { t: 'Screener.in daily price series (close 6-Nov-2026 Rs4,131.40; 5-Nov-2026 Rs4,170.50)', url: 'https://www.screener.in/company/CPPLUS/consolidated/' },
};

// GAM's implied Q2FY27 estimate. The initiation's FY27E revenue (Rs6,651 cr) less Q1FY27 actual (Rs1,402 cr) leaves Rs5,249 cr for
// Q2-Q4, +50.8% on Q2-Q4 FY26 (Rs3,481 cr). Applied to Q2FY26 (Rs920 cr): Rs1,387 cr. Operating EBITDA at the FY27E margin of
// 14.4%; other income Rs4 cr (Q1 run-rate; QIP cash arrived on 25-Sep), depreciation Rs15 cr and interest Rs5 cr (a quarter of
// FY27E), tax 25.3%; EPS on 12.26 cr post-QIP shares.
const est = { rev: 920 * (6651 - 1402) / (920 + 1139 + 1422) };
est.ebitda = est.rev * 0.144; est.oi = 4; est.pbt = est.ebitda + est.oi - 15 - 5; est.pat = est.pbt * (1 - 0.253); est.eps = est.pat / 12.26;
// Actuals (presentation, Annexure A1; operating EBITDA = EBITDA less other income, Screener basis)
const act = { rev: 1746.0, gp: 524.3, ebitda: 307.4 - 3.9, oi: 3.9, pbt: 286.2, pat: 219.9, rpat: 185.5, eps: 219.9 / 12.2627 };
const q1 = { rev: 1402.4, gp: 956.2 - 524.3, ebitda: (515.2 - 307.4) - (8.0 - 3.9), oi: 8.0 - 3.9, pbt: 190.7, pat: 362.1 - 219.9, rpat: 362.1 - 219.9, eps: 12.07 };
const yago = { rev: 919.6, gp: 274.0, ebitda: 111.1 - 2.6, oi: 2.6, pbt: 93.5, pat: 70.0, rpat: 70.0, eps: 5.97 };
const gm = o => o.gp / o.rev * 100, em = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yago.rev, q: q1.rev, f: 'n0' },
    { k: 'Gross profit (₹ cr)', a: act.gp, e: null, c: null, y: yago.gp, q: q1.gp, f: 'n0' },
    { k: 'Gross margin (%)', a: gm(act), e: null, c: null, y: gm(yago), q: gm(q1), f: 'pct', bp: true },
    { k: 'EBITDA ex other income (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yago.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: em(act), e: em(est), c: null, y: em(yago), q: em(q1), f: 'pct', bp: true },
    { k: 'PBT before exceptional (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yago.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT before exceptional (₹ cr)', a: act.pat, e: est.pat, c: null, y: yago.pat, q: q1.pat, f: 'n0' },
    { k: 'Reported PAT (₹ cr)', a: act.rpat, e: est.pat, c: null, y: yago.rpat, q: q1.rpat, f: 'n0', note: 'After the ₹34.4 cr fire loss' },
    { k: 'EPS before exceptional (₹)', a: act.eps, e: est.eps, c: null, y: yago.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E revenue ₹6,651 cr less Q1 actual leaves +50.8% YoY for Q2-Q4, i.e. ₹${n0(est.rev)} cr in Q2; EBITDA margin 14.4%; other income ₹4 cr, depreciation ₹15 cr, interest ₹5 cr, tax 25.3%; EPS on 12.26 cr post-QIP shares. Q2FY27 reported PAT ₹185.5 cr is after a ₹34.4 cr exceptional fire loss at the AIL Dixon plant in Kadapa (insured; claim lodged). Q2FY26 and Q1FY27 EPS are on the pre-QIP share count (Screener). No pre-results consensus was found.`,
  src: [SRC.ppt, SRC.scr],
};

const cp = { q2: act.rev * 0.88, q1: q1.rev * 0.87, y: yago.rev * 0.86 };
const ot = { q2: act.rev - cp.q2, q1: q1.rev - cp.q1, y: yago.rev - cp.y };
const pc = (a, b) => r1((a / b - 1) * 100);
const ops = {
  // The page labels these tables "Industry vertical" / "Geography" with QoQ / YoY columns; for Aditya Infotech they carry the
  // brand split and the cost lines (page gap, reported).
  verticals: [
    ['CP PLUS brand (~88% of revenue)', pc(cp.q2, cp.q1), pc(cp.q2, cp.y)],
    ['Other (Dahua run-off, NEXIVUE, services)', pc(ot.q2, ot.q1), pc(ot.q2, ot.y)],
    ['Total revenue', pc(act.rev, q1.rev), pc(act.rev, yago.rev)],
    ['H1FY27 revenue (vs H1FY26)', null, pc(3148.4, 1659.7)],
  ],
  geos: [
    ['Gross profit', pc(act.gp, q1.gp), pc(act.gp, yago.gp)],
    ['Employee cost', pc(124.9, 235.7 - 124.9), pc(124.9, 82.9)],
    ['Other expenses', pc(96.0, 213.3 - 96.0), pc(96.0, 82.5)],
    ['EBITDA ex other income', pc(act.ebitda, q1.ebitda), pc(act.ebitda, yago.ebitda)],
    ['PAT before exceptional', pc(act.pat, q1.pat), pc(act.pat, yago.pat)],
  ],
  kpis: [
    ['Market share, TTM (%)', '~42', '~34 (FY26)', 'Company estimate incl. unorganised; 30% at the IPO; FY27 guided 43-45%'],
    ['CP PLUS share of revenue (%)', '~88', '~87', '86% a year ago'],
    ['IP products in CP PLUS (%)', '~79', '', '71% a year ago'],
    ['Gross margin (%)', r1(gm(act)).toFixed(1), r1(gm(q1)).toFixed(1), 'Absorbing part of SoC/DDR/flash inflation; H1 30.4% (+374 bp YoY)'],
    ['Receivable days', '87', '93', '105 a year ago; inventory up on strategic SoC/memory buying'],
    ['Net cash (₹ cr)', '1,071', '52 (Mar-26)', 'Cash ₹1,434 cr less ₹363 cr debt, repaid in Oct-2026: now debt-free'],
    ['Capacity (Kadapa)', '2.5 mn/month', '', '~80% utilised; >2x by late FY29-early FY30 (₹650 cr QIP capex)'],
    ['Exceptional item (₹ cr)', '(34.4)', '–', 'Fire at AIL Dixon, Kadapa (short circuit, Sep-26); insured'],
    ['FY27 revenue guidance (₹ cr)', '6,500-6,800', '6,000-6,500', 'Raised; EBITDA margin kept at 14-15%; PAT margin raised to 9-10%'],
    ['BLUE (KGraph AI) stake', '₹45.4 cr for 30%', '', 'Video-compression IP; signed 5-Nov-2026, completion pending'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Aditya Khemka, MD', 'As the lower-cost inventories gets used up, and as we moderate price increases to further gain market share, we expect second-half margins to be lower than Q2. Thus, Q2 should not be read as the run rate.', 'call'],
  ['Aditya Khemka, MD', 'Ahead of this, we took strategic positions in SOC and memory, which is why inventory is on the higher side on our balance sheet.', 'call'],
  ['Aditya Khemka, MD', '90% growth in H1 was partly helped by a soft base last year when STQC certifications backlogs held back supply across the industry ... growth will normalize from these levels while still remaining strong.', 'call'],
  ['Anup Nair, Director - Strategy & IR', 'The backward integration benefits flow through will essentially happen only in the next financial year because the housing plants will go online in Q4.', 'call'],
  ['Anup Nair, Director - Strategy & IR', 'From a unit growth perspective, we still see that from a three- to five-year horizon, there should be a CAGR of 18%-20% on unit terms.', 'call'],
  ['Anup Nair, Director - Strategy & IR', 'There are almost 40-plus brands now which are STQC certified ... we are not seeing any significant traction on the ground levels at the moment.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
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
    ['Revenue growth (%)', [57.6, 27.7, 17.5], F.sales.map((s, i) => r1((s / (i ? F.sales[i - 1] : 4221) - 1) * 100))],
    ['CP PLUS brand growth (%)', [71, 29, 18], [76.5, 28, 18]],
    ['Other income (₹ cr)', [58, 80, 65], [45, 65, 55]],
    ['Interest (₹ cr)', [20, 22, 24], [12, 6, 6]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const px = M.price.last, impl = px / pe.metric;
const out = {
  symbol: 'CPPLUS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: px, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A blow-out quarter on cheap inventory; management itself says Q2 is not the run rate. Estimates up 7-9%, SELL retained',
  verdict: `A large beat: revenue 26% and pre-exceptional PAT ${Math.round((act.pat / est.pat - 1) * 100)}% above our path. We raise FY27-29E EPS by 7-9% and the target ${Math.round((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(px)} the stock already discounts ~${Math.round(impl)}x Sep-28E EPS; our target is ${Math.abs(Math.round(V.upside))}% below the price: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+89.9% YoY, +24.5% QoQ) against our ₹${n0(est.rev)} cr: CP PLUS ~88% of sales, IP products ~79% of the brand, market share ~42% (TTM) as STQC keeps Chinese brands out. FY27 revenue guidance raised to ₹6,500-6,800 cr.`,
    `Operating EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(em(act))}% (Q1 ${r1(em(q1))}%, our 14.4%) on SoC/memory bought before the price rise; gross margin slipped to 30.0% (Q1 30.8%) as price increases are staggered. PAT before a ₹34.4 cr insured fire loss ₹${n0(act.pat)} cr (+214% YoY); reported ₹${n0(act.rpat)} cr.`,
    'Management kept 14-15% EBITDA guidance for FY27 (H2 ~13% on its own maths) and said Q2 "should not be read as the run rate"; H2 growth normalises on a normal base. Debt repaid in October: net cash ₹1,071 cr; PAT-margin guidance raised to 9-10%.',
    `What changed: FY27E revenue +3% to ₹${n0(F.sales[0])} cr, margins +50-80 bp (H1 windfall, localisation from FY28), lower interest, less QIP interest income. EPS +7-9%; the 30.5x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter is better than our initiation path on every line, and the thesis that STQC has handed CP PLUS a structurally larger share is confirmed (~42% TTM, guided 43-45% for FY27). What is not confirmed is that 17% margins last: they came from inventory bought before SoC, DDR and flash prices jumped, and management is deliberately giving some of it back to hold price points and take share. Its own guidance implies ~13% in H2.',
    `We now model FY27E revenue of ₹${n0(F.sales[0])} cr (H2 +45% YoY, a little above the top of the raised guidance, as the company has beaten each guide since its IPO), and EBITDA margin of 15.2% (H1 16.1%, H2 ~14.4%). FY28E/FY29E margins rise to 15.3%/15.5% as housing and cable localisation start in Q4FY27; revenue +27%/+18% (units 18-20% a year on management's view, value growth above units while memory inflation lasts, share gains slowing from ~45%).`,
    'Cash: the ₹1,500 cr QIP went partly to repaying all debt and partly into inventory, so net cash is ₹1,071 cr rather than the ~₹1,400 cr we assumed. Interest falls to lease cost only; other income is lower than at initiation. Watch working capital: H1 operating cash flow went into growth and stock.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA; excludes QIP cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%; excludes QIP cash (~₹90/share)`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 30.5x Sep-28E EPS, derived at initiation from the stock's own forward-P/E history since listing and the EMS/appliances peers' re-rating. A beat driven by inventory timing, with margin guidance unchanged, is not evidence for a higher multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 6-Nov-2026 close of ₹${n0(px)}. At that price the market pays ~${Math.round(impl)}x our Sep-28E EPS, or needs EPS ~${Math.round((impl / pe.mult - 1) * 100)}% above ours at our multiple. The stock rose 4.3% on 5-Nov ahead of the evening results and slipped 0.9% on 6-Nov.`,
    scen: [['Bear', SC.bear.tp, '26.5x: memory inflation outruns price, 40+ certified rivals compete on price, margin back to ~12%'], ['Base', V.tp, '30.5x Sep-28E'], ['Bull', SC.bull.tp, '30.5x: share to 50%+, PRO series and localisation lift margin to ~16%']],
  },
  risks: [
    'Upside risk to our SELL: share keeps rising (guided 43-45%, "competition crushing" pricing) and margins stay above 15% if memory prices stabilise.',
    'Upside: recorder (DVR/NVR) STQC rules, being drafted, would widen the protected market.',
    'Downside: input costs (SoC, DDR, flash) rise faster than staggered price increases; high inventory if prices turn.',
    'Downside: policy easing on Chinese components or certification of China-linked brands; 40+ certified brands on the portal.',
    'Execution: capacity doubling (₹650 cr), exports in 18-24 months, acquisitions (BLUE, CP PLUS 2.0); insurance recovery on the fire loss.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results and investor presentation, the 6-Nov-2026 earnings call, and the 6-Nov-2026 closing price (Screener.in). Estimates are before the exceptional fire loss. Key financials: FY25 PAT includes a ~₹250 cr one-off gain (Q2FY25); the FY26 one-off footnote under that table and the Bloomberg code in the side panel are page-template text that does not apply to Aditya Infotech.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`CPPLUS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} PAT ${Math.round(est.pat)} vs act ${act.rev} / ${act.pat}`);

// Jindal Stainless Q2FY27 results update (dated 23-Oct-2026, the trading day after the 22-Oct-2026 results; board
// meeting 22-Oct, presentation filed 19:33 IST; analyst call 23-Oct-2026 15:00 IST). Writes
// data/raw/JSL/research/updates/Q2FY27.json, read by public/update.html. New estimates/target come from
// data/models/JSL.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js JSL && node tools/authoring/JSL.update-Q2FY27.js && node src/model.js JSL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JSL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JSL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-23';
if (M.meta.asOf !== DATE) throw new Error(`JSL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 23-Oct-2026 close).
const SRC = {
  ppt: { t: 'Jindal Stainless Q2 & H1FY27 earnings presentation, filed with BSE/NSE 22-Oct-2026 19:33 IST', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/1e8c66f4-c866-488b-a785-c3807b646a14.pdf' },
  call: { t: 'Jindal Stainless Q2FY27 earnings call, 23-Oct-2026 15:00 IST (hosted by ICICI Securities; transcript filed with BSE/NSE later)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/a4571bdb-eb61-4885-9135-b151e295d4c4.pdf' },
  sahi: { t: 'Sahi, 22-Oct-2026 15:48 IST (street estimates: revenue ₹12,935 cr, EBITDA ₹1,469 cr, margin 11.4%, PAT ₹848 cr; provider not named)', url: 'https://www.sahi.com/news/jindal-stainless-reports-q2-net-profit-of-900-crore-as-fy27-growth-forecast-lowered-to-4-6' },
  pl: { t: 'PL Capital, Jindal Stainless Q2FY27 result update, 23-Oct-2026 (BUY, target ₹829 from ₹867; 9x Sep-28E EV/EBITDA)', url: 'https://www.plindia.com/pl-research/jindal-stainless-jdsl-in-q2fy27-result-update-disruption-led-to-market-share-loss-expect-h2-recovery-buy/' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit, other income includes exceptional items) and price series (close 23-Oct-2026)', url: 'https://www.screener.in/company/JSL/consolidated/' },
};

// GAM's Q2 estimate = the path stated at initiation (assumptions as of 30-Sep-2026): FY27E 2.72 MT less Q1's 0.581 MT
// spread evenly over Q2-Q4 (0.713 MT); revenue per tonne = FY27E revenue less Q1, over the Q2-Q4 volume (₹1,86,300);
// EBITDA ₹21,000/t for Q2-Q4 (_marginWhy, Screener basis); other income, finance cost and depreciation = FY27E less
// Q1, over three; tax 25.5%.
const est = { vol: (2.72 - 0.581) / 3, ept: 21000 };
est.nsr = (51136 - 11279) / (2.72 - 0.581) * 10; est.rev = est.vol * est.nsr / 10; est.ebitda = est.vol * est.ept / 10;
est.pat = (est.ebitda + (560 - 153) / 3 - (590 - 146) / 3 - (1205.75 - 302) / 3) * (1 - 0.255); est.eps = est.pat / sh;
const act = { vol: 0.664, rev: 12874, ebitda: 1415, ebitdaCo: 1433, pat: 898, eps: 10.85 };
act.nsr = act.rev / act.vol * 10; act.ept = act.ebitda / act.vol * 10; act.adjPat = act.pat - 116 * (1 - 0.255);
const q1 = { vol: 0.581, rev: 11279, ebitda: 1329, ebitdaCo: 1329, pat: 769, eps: 9.33 }; q1.nsr = q1.rev / q1.vol * 10; q1.ept = q1.ebitda / q1.vol * 10;
const q2fy26 = { vol: 0.648, rev: 10893, ebitda: 1374, ebitdaCo: 1388, pat: 808, eps: 9.79 }; q2fy26.nsr = q2fy26.rev / q2fy26.vol * 10; q2fy26.ept = q2fy26.ebitda / q2fy26.vol * 10;
const cons = { rev: 12935, ebitdaCo: 1469, pat: 848, mg: 11.4 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Sales volume (KT)', a: act.vol * 1000, e: est.vol * 1000, c: null, y: q2fy26.vol * 1000, q: q1.vol * 1000, f: 'n0' },
    { k: 'Revenue per tonne (₹)', a: act.nsr, e: est.nsr, c: null, y: q2fy26.nsr, q: q1.nsr, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA, Screener basis (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA per tonne (₹)', a: act.ept, e: est.ept, c: null, y: q2fy26.ept, q: q1.ept, f: 'n0' },
    { k: 'EBITDA, company basis (₹ cr)', a: act.ebitdaCo, e: null, c: cons.ebitdaCo, y: q2fy26.ebitdaCo, q: q1.ebitdaCo, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: cons.mg, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true, note: 'Consensus margin on the company basis (actual 11.1%)' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'PAT before exceptional gain (₹ cr)', a: act.adjPat, e: est.pat, c: null, y: null, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the path implied by the initiation: 0.713 MT (FY27E 2.72 MT less Q1, over three quarters), ₹1,86,300/t, EBITDA ₹21,000/t (Screener basis); other income, finance cost and depreciation at FY27E less Q1, over three; 25.5% tax. Screener-basis EBITDA nets the ₹18 cr associate loss (company EBITDA ₹1,433 cr). Q2 PAT includes a ₹116 cr pre-tax exceptional gain (nature not given in the presentation); "before exceptional" taxes it at 25.5%. Consensus = street estimates cited by Sahi (provider not named).',
  src: [SRC.ppt, SRC.scr, SRC.sahi],
};

// Operating metrics. The page's two small tables are labelled for IT services ("vertical", "geography", CC growth);
// here they hold volume growth (QoQ, YoY in %) by market and by series. Series volumes are derived from the mix (%).
const ops = {
  verticals: [['Total sales (664 KT)', 14.3, 2.5], ['Domestic (~591 KT, 89%)', 13.6, 0.2], ['Exports (~73 KT, 11%)', 20, 36]],
  geos: [['200 series (37% of mix)', 21, 12], ['300 series (47%)', 14, -2], ['400 series (16%)', 1, -3]],
  kpis: [
    ['EBITDA per tonne, company (₹)', '21,600', '22,900', 'Screener basis ₹' + n0(act.ept) + '; H1 ₹22,000'],
    ['Revenue per tonne (₹)', '1,93,800', '1,94,200', 'LME nickel −8.6% QoQ; raw materials bought with a lag'],
    ['Net debt (₹ cr)', '3,121', '3,040 (Mar-26)', 'Net debt / EBITDA 0.55x; net debt / equity 0.15x'],
    ['Capex (₹ cr)', '895', '660', 'H1 ₹1,555 cr; FY27 guidance ₹2,400-2,600 cr kept'],
    ['FY27 volume growth guidance (%)', '4-6', '7-9', 'Cut for the Q1 gas disruption'],
    ['FY27 EBITDA/t guidance (₹)', '20,000-22,000', '18,000-20,000', 'Raised on value-added mix'],
    ['Utilisation: Chromeni / Rathi (%)', '~85 / ~79', '', 'Rabirun cold rolling from FY28'],
    ['Credit rating (long term)', 'AA+ (Stable)', 'AA', 'CARE upgrade'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Tarun Kumar Khulbe, CEO', 'In this dynamic environment, JSL revises its full-year volume growth guidance to 4% to 6%, from earlier 7% to 9% and EBITDA per ton guidance to INR20,000 to INR22,000 per ton, up from earlier INR18,000 to INR20,000 a ton.', 'call'],
  ['Tarun Kumar Khulbe, CEO', 'Had the quarter 1 disruption would not have been there, maybe we would have been delivering very close to what we were committing at the beginning of the year also.', 'call'],
  ['Tarun Kumar Khulbe, CEO', 'The government decided to suspend the QCO, Quality Control Order, up to the March 28th 2027 ... they are bringing in substandard material at a cheaper price, and that is why we see so much of dumping into the market.', 'call'],
  ['Tarun Kumar Khulbe, CEO', 'HAPL line will start commissioning by the end of this year or the beginning of the next year ... we\'ll be needing maybe another quarter or two before we come out with clear Maharashtra plans.', 'call'],
  ['Tarun Kumar Khulbe, CEO', 'So far as our ADD application is concerned ... we believe that by 31st of December, some decision should come into that.', 'call'],
  ['Kunjal Mehta, CFO', 'There are certain brought forward losses in those companies in the range of around INR400 crores to INR500-odd crores, which translate to close to around INR100 crores, INR125-odd crores from an actual tax benefits there.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const oldA = { vol: [2.72, 3.0, 3.3], nsr: [188000, 185000, 185000], ept: [21500, 21000, 21000] };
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
    ['Sales volume (KT)', oldA.vol.map(v => v * 1000), A.steelBuild.volume.map(v => v * 1000)],
    ["Revenue per tonne (₹ '000)", oldA.nsr.map(v => v / 1000), A.steelBuild.nsr.map(v => v / 1000)],
    ["EBITDA per tonne (₹ '000)", oldA.ept.map(v => v / 1000), A.steelBuild.ebitdaPerTonne.map(v => v / 1000)],
    ['Finance cost (₹ cr)', [590, 560, 520], A.interest],
  ],
};

const tpChg = r1((V.tp / prev.tp - 1) * 100);
const sp = V.sotp.parts, op = sp[0], nd = sp.find(p => /net debt/i.test(p.name));
const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'JSL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-22', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Spread holds, volume doesn't: guidance cut to 4-6%; target ₹${n0(V.tp)}, HOLD`,
  verdict: `EBITDA 5% below our path: volume 7% short (0.664 MT vs 0.713 MT), partly offset by a stronger realisation and ₹21,300/t. We cut FY27-29E volumes 1.5-2.3% and raise finance cost; EPS falls 1-4% and the target ${Math.abs(tpChg)}% to ₹${n0(V.tp)}. At ₹${n0(M.price.last)} the upside is ${Math.round(V.upside)}%: HOLD.`,
  takeaways: [
    `Sales 0.664 MT (+14% QoQ, +3% YoY) recovered from Q1's gas disruption but missed our 0.713 MT; domestic volume was flat YoY as Chinese 200-series imports rose after the QCO suspension, while exports grew 36% YoY to 11% of sales. Revenue ₹${n0(act.rev)} cr (+18% YoY) was 3% below our path and in line with the street (₹12,935 cr).`,
    `EBITDA ₹${n0(act.ebitda)} cr on Screener's basis (company ₹1,433 cr, +3% YoY) was 5% below our ₹${n0(est.ebitda)} cr and 2.5% below the street (₹1,469 cr); per tonne ₹${n0(act.ept)} (our ₹21,000). PAT ₹${n0(act.pat)} cr beat the street (₹848 cr) only because of a ₹116 cr exceptional gain: before it, ~₹${n0(act.adjPat)} cr, 8% below our path.`,
    'Guidance: FY27 volume growth cut to 4-6% (from 7-9%), EBITDA/t raised to ₹20,000-22,000 (from ₹18,000-20,000); capex (₹2,400-2,600 cr) and the 3.5 MT FY29 target kept. The HRAP line slips to end-CY26/early-CY27; Maharashtra land is slower.',
    `What changed: we take FY27E volume to the bottom of the new range (2.67 MT) and trim FY28-29E by 1.5-2.3%; EBITDA per tonne is unchanged (₹21,500 / 21,000). Sep-28E EBITDA −1.9%, method and multiple (9.5x) unchanged: target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}).`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that spreads would hold above guidance while volume depended on new downstream lines. Q2 confirmed the first part: H1 EBITDA per tonne is ₹22,000 on Screener\'s basis and management raised its range by ₹2,000. The second part is weaker: volume recovered only to 0.664 MT, domestic sales were flat YoY at ~89-90% utilisation, and the HRAP line that we counted on from end-Q3FY27 now starts commissioning only around the turn of the year.',
    'H2 needs 1.39-1.42 MT for 4-6% growth (+8-10% YoY); we model 1.425 MT, the low end, with ₹1,88,000/t as nickel eased 8.6% QoQ. The swing factor is trade protection: the anti-dumping case is extended to Mar-2027 (management hopes for a decision by 31-Dec) and the QCO stays suspended to Mar-2027. Neither is in our base case; both are in the bull case.',
    `Below EBITDA, finance cost rose to ₹165 cr and net debt edged up to ₹3,121 cr, so we raise interest by ₹40-50 cr a year. The ₹116 cr exceptional gain lifts FY27E other income; it does not recur in FY28-29E. The merger of four subsidiaries could bring ₹100-125 cr of tax benefit (CFO), likely in FY28 or later; not in our numbers. FY27E EPS ₹${r1(ne[0])} (−${r1((1 - ne[0] / oe[0]) * 100)}%), FY28E ₹${r1(ne[1])} (−${r1((1 - ne[1] / oe[1]) * 100)}%).`,
  ],
  valuation: {
    rows: [
      ['Stainless operations (EV/EBITDA, primary)', `${op.mult}x Sep-28E EBITDA ₹${n0(op.metric)} cr`, Math.round(op.perShare)],
      ['Less: net debt Sep-27E', `₹${n0(-nd.metric)} cr (investments at book)`, Math.round(nd.perShare)],
      ['EV/EBITDA target', 'rounded to ₹5', V.tp],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method (EV/EBITDA on Sep-28E, less Sep-27E net debt) and the 9.5x multiple (own one-year-forward median since Apr-2021 adjusted for the steel sector's move): the quarter changes volumes, not the evidence behind the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}, ${tpChg}%), ${Math.round(V.upside)}% above the 23-Oct-2026 close of ₹${n0(M.price.last)} (16-Oct: ₹736.55): HOLD. The only post-results broker target public by 23-Oct, PL Capital's ₹829 (BUY, 9x Sep-28E), is 12% above ours; the difference is EBITDA per tonne and the pace of the volume ramp, not the multiple.`,
    scen: [['Bear', SC.bear.tp, `${A.valuation.parts[0].multiple.bear}x: no trade remedy, EBITDA/t back to ~₹17,500, downstream lines slip`], ['Base', V.tp, '9.5x Sep-28E EV/EBITDA, ₹21,000/t'], ['Bull', SC.bull.tp, `${A.valuation.parts[0].multiple.bull}x on ₹23,000-24,000/t: anti-dumping duty and QCO back, 3.5 MT on time`]],
  },
  risks: [
    'Imports: the QCO stays suspended beyond Mar-2027 and DGTR rejects or delays anti-dumping duty; 200-series pricing is most exposed.',
    'Volume execution: HRAP and cold-rolling lines commission late; another gas or logistics disruption (Q1 cost ~7% of volume).',
    'Nickel and ferrochrome: price falls squeeze realisation with a lag; Indonesian NPI associate swings with nickel.',
    'Upside risk: anti-dumping duty by Dec-2026/Mar-2027 would lift EBITDA/t towards the bull case (₹23,000-24,000).',
    'Capital allocation: Maharashtra greenfield (eventual 4 MTPA) cost not yet disclosed; related-party dealings with the promoter blast-furnace entity.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 23-Oct-2026: the 22-Oct-2026 results and earnings presentation, the 23-Oct earnings call (15:00 IST), results-day news and the PL Capital note of 23-Oct, and the 23-Oct closing price (Screener.in). Page gaps: the side panel shows "TCS IN" as the Bloomberg code (Jindal Stainless: JDSL IN) and "P/E" as the method (EV/EBITDA) and the operating-metrics headings read "QoQ CC / YoY CC" and "Industry vertical / Geography" (here: volume growth by market and by series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`JSL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est vol ${est.vol.toFixed(3)} rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev} / ${act.ebitda} / ${act.pat} (adj ${Math.round(act.adjPat)})`);

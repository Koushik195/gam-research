// SHYAMMETL Q2FY27 results update (dated 3-Nov-2026, the trading day after the 2-Nov-2026 earnings call; the results and
// presentation were filed on Saturday 31-Oct-2026). Writes data/raw/SHYAMMETL/research/updates/Q2FY27.json, read by
// public/update.html. Keep EPS as estimates.rows[4]: the page reads it for the sidebar. New estimates/target/scenarios come from data/models/SHYAMMETL.json; old estimates are the
// initiation's (history.json); the initiation's other lines (depreciation, other income, interest) from public/frozen.
// Usage: node src/model.js SHYAMMETL && node tools/authoring/SHYAMMETL.update-Q2FY27.js && node src/model.js SHYAMMETL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SHYAMMETL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SHYAMMETL.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'SHYAMMETL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-03';
if (M.meta.asOf !== DATE) throw new Error(`SHYAMMETL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (M.price.lastDate !== DATE) throw new Error(`SHYAMMETL price is for ${M.price.lastDate}, not ${DATE}: add the 3-Nov close to screener.json`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

const SRC = {
  ppt: { t: 'Shyam Metalics Q2FY27 investor presentation (results, P&L, volumes, realisations, EBITDA/t), filed with BSE/NSE 31-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/5cab1a40-fe25-4a93-a7d1-9fd192b3816d.pdf' },
  call: { t: 'Shyam Metalics Q2FY27 earnings call, 2-Nov-2026 (transcript filed with BSE/NSE 7-Nov-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/b93a84dc-a502-4f76-a590-ff66d6f6bf20.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; operating profit excludes other income) and daily closing price', url: 'https://www.screener.in/company/SHYAMMETL/consolidated/' },
  gs: { t: 'Business Today, 8-Oct-2026: Goldman Sachs keeps Buy (pre-results)', url: 'https://www.businesstoday.in/markets/stocks/story/shyam-metalics-shares-goldman-sachs-maintains-buy-call-says-this-560339-2026-10-08' },
};

// GAM's Q2 estimate = the initiation's FY27E less Q1 actual, spread over Q2-Q4 in FY26's quarterly shape (FY26 Q2 share
// of Q2-Q4: revenue 4,467 / 14,128 = 31.6%; operating EBITDA 539 / 1,753 = 30.8%); a third of the remaining FY27E
// depreciation, other income and finance cost; 26% tax.
const q1 = { rev: 5455.1, ebitda: 765.3, oi: 47.1, dep: 264.9, int: 78.3, pbt: 469.2, pat: 350.7, eps: 12.60 };
const yq = { rev: 4467.4, ebitda: 539.4, oi: 69.1, dep: 211.2, int: 50.3, pbt: 347.1, pat: 260.5, eps: 9.36 };
const act = { rev: 5960.2, ebitda: 823.0, oi: 34.2, dep: 110.0, int: 88.7, pbt: 658.4, pat: 511.0, eps: 18.36 };
const est = { rev: (init.estimates.sales[0] - q1.rev) * 4467 / 14128, ebitda: (init.estimates.ebitda[0] - q1.ebitda) * 539 / 1753 };
est.oi = (OF.otherIncome[0] - q1.oi) / 3; est.dep = (OF.dep[0] - q1.dep) / 3; est.int = (OF.interest[0] - q1.int) / 3;
est.pbt = est.ebitda + est.oi - est.dep - est.int; est.pat = est.pbt * 0.74; est.eps = est.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Sales volume (lakh t)', a: 15.49, e: null, c: null, y: 12.29, q: 13.83, f: 'n2', note: 'Company: +26% YoY; H1 29.32 lakh t' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'Operating EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'Operating EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'Depreciation (₹ cr)', a: act.dep, e: null, c: null, y: yq.dep, q: q1.dep, f: 'n0', note: 'Straight-line method from Q2 (was written-down value); our path assumed ~₹262 cr' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yq.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E less Q1 actual, spread over Q2-Q4 in FY26's quarterly shape (revenue 31.6%, operating EBITDA 30.8% of the nine-month balance), a third of the remaining FY27E depreciation (₹${n0(est.dep)} cr), other income and finance cost, 26% tax. No published consensus found. Volumes: Q2FY26 and Q1FY27 implied from the company's +26% YoY and segment tables. About ₹${n0((est.dep - act.dep) * 0.74)} cr of the PAT beat (after tax) is the switch to straight-line depreciation; before it PAT would have been ~₹${n0(act.pat - (est.dep - act.dep) * 0.74)} cr, still ~${Math.round(((act.pat - (est.dep - act.dep) * 0.74) / est.pat - 1) * 100)}% above our path.`,
  src: [SRC.ppt, SRC.scr],
};

const ops = {
  // Page columns are [name, QoQ, YoY]; for Shyam these are sales-volume growth (left) and realisation growth (right) by product line, not CC revenue.
  verticals: [['Metallics (pellets, sponge, pig iron): volume', 11.1, 39.2], ['Carbon steel long: volume', 6.8, 1.5], ['Carbon steel flat (CR, HR pipe): volume', 64.5, 109.7], ['Stainless steel: volume', 28.4, 20.7], ['Specialty alloys: volume', 10.1, 4.7], ['Aluminium foil: volume', -3.1, 3.0]],
  geos: [['Metallics: realisation', -9.3, 5.1], ['Carbon steel long: realisation', -4.5, 5.3], ['Carbon steel flat: realisation', -2.0, 16.4], ['Stainless steel: realisation', 0.7, 35.2], ['Specialty alloys: realisation', 5.8, 18.4], ['Aluminium foil: realisation', 2.6, 27.7]],
  kpis: [
    ['EBITDA/t metallics (₹)', '3,478', '3,393', 'Company; realisation ₹20,325/t'],
    ['EBITDA/t carbon steel long (₹)', '7,446', '7,688', 'Realisation ₹43,723/t (−4.5% QoQ)'],
    ['EBITDA/t stainless steel (₹)', '10,058', '10,194', '29,847 t at ₹1,77,156/t'],
    ['EBITDA/t specialty alloys (₹)', '20,090', '21,809', '56,683 t at ₹1,12,792/t'],
    ['EBITDA/t aluminium foil (₹)', '48,578', '53,661', 'Sambalpur 18,000 t foil line commissioned Jul-2026, stabilising'],
    ['Capex (₹ cr)', '716', '575', 'H1 ₹1,291 cr; ₹8,864 cr of ₹18,785 cr plan left, over 2-3 years'],
    ['Net debt (₹ cr)', '192', '(378) at Mar-26', 'Gross debt ₹1,333 cr; working capital −16 days'],
    ['H1 operating cash flow (₹ cr)', '1,544', '', 'Covers H1 capex'],
    ['ROE / ROCE (%)', '14 / 20', '', 'FY31 targets 16% / 24%'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Deepak Agarwal, Director Finance & Group CFO', 'We changed our depreciation methodology, the shifting from written-down value method to straight-line method, which is in line with the industry practice.', 'call'],
  ['Deepak Agarwal, Director Finance & Group CFO', 'The balance planned capex of approximately INR8,864 crores is expected to be deployed over the next 2 to 3 years ... through our internal accrual.', 'call'],
  ['Brij Bhushan Agarwal, CMD', 'We will not see a major change on the revenue-driving mechanism ... in next 2 years from now, we should be able to do ... 70% or 80% from value added.', 'call'],
  ['Brij Bhushan Agarwal, CMD', 'Stainless steel will give a decent EBITDA of around INR13,000 to 15,000 per ton. Carbon steel has been giving a decent EBITDA of around INR6,000, INR7,000 per ton on an average.', 'call'],
  ['Brij Bhushan Agarwal, CMD', 'Our total business plan for Maharashtra for 9 million tons is going to be done in 8 to 10 years ... for next 1.5, 2 years, there is no such decision on the execution.', 'call'],
  ['Brij Bhushan Agarwal, CMD', 'The raw material prices have gone up ... But the prices of the market has also gone up. So it is kind of a pass-through.', 'call'],
  ['Brij Bhushan Agarwal, CMD (on net debt after the expansion)', 'We are going to remain like this only, more or less.', 'call'],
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
    { k: 'Depreciation (₹ cr)', old: OF.dep, neu: F.dep, f: 'n0' },
  ],
  drivers: [
    ['Carbon steel revenue growth (%)', [18, 10, 12], [21, 10, 12]],
    ['Carbon steel EBITDA margin (%)', [14, 14, 14.5], [15, 14.5, 14.75]],
    ['CRM revenue growth (%)', [70, 20, 5], [100, 20, 5]],
    ['Stainless revenue growth (%)', [20, 30, 45], [60, 15, 40]],
    ['Specialty alloys revenue growth (%)', [6, 0, -8], [15, -5, -8]],
    ['Depreciation rate on gross block (%)', [7.25, 7.25, 7.25], [4.0, 4.0, 4.0]],
  ],
};

const sotp = V.blend.methods.find(m => m.key === 'sotp'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const eb28 = (F.ebitda[1] + F.ebitda[2]) / 2;
const epsChg = ne.map((v, i) => Math.round((v / oe[i] - 1) * 100)), ebChg = F.ebitda.map((v, i) => Math.round((v / old.ebitda[i] - 1) * 100));
const out = {
  symbol: 'SHYAMMETL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-31', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Volumes and stainless drive a clear beat; a depreciation switch lifts EPS ~40%. Target up 6%, still SELL',
  verdict: `A beat: operating EBITDA ₹${n0(act.ebitda)} cr was ${Math.round((act.ebitda / est.ebitda - 1) * 100)}% above our path on 26% volume growth. We raise FY27-29E EBITDA by ${ebChg.join('/')}% and, with straight-line depreciation, EPS by ${epsChg.join('/')}%; the EV/EBITDA target rises to ₹${n0(V.tp)}, but at ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% above it: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+33% YoY, +9% QoQ; ${Math.round((act.rev / est.rev - 1) * 100)}% above our path) on volume of 15.49 lakh t (+26%): metallics +39%, flat steel (CR, HR pipe) more than doubled, stainless +21% with realisation +35%.`,
    `Operating EBITDA ₹${n0(act.ebitda)} cr (+53% YoY), margin ${r1(mg(act))}% (Q1 14.0%, our ${r1(mg(est))}%). Stainless, alloys and aluminium earned well above history (₹10,058 / 20,090 / 48,578 per t); long-product EBITDA/t eased to ₹7,446 as realisations fell 4.5% QoQ.`,
    `PAT ₹${n0(act.pat)} cr (+96% YoY) is flattered by the move from written-down-value to straight-line depreciation (₹110 cr vs ₹265 cr in Q1): ~₹${n0((est.dep - act.dep) * 0.74)} cr of the beat. Net debt turned positive (₹192 cr) as capex (₹716 cr) and inventories rose.`,
    `What changed: higher FY27E volumes and stainless/CRM revenue (FY27E revenue +${Math.round((F.sales[0] / old.sales[0] - 1) * 100)}%), carbon-steel margin +100 bp, depreciation roughly halved. The 7x Sep-28E EV/EBITDA is unchanged; the stock has run ahead of earnings (+15% since our initiation).`,
  ],
  results, ops, quotes,
  view: [
    'The quarter is better than we modelled on the two things that matter for value, volume and mix: the flat-steel (CRM) and stainless lines, which we expected to ramp through FY27, are already near their run-rate, and stainless realisation (+35% YoY) reflects the move to 300-series and wire/pipe products. Specialty alloys and aluminium foil margins benefited from price (Middle East disruption in aluminium, per the CMD); we treat these as cyclical and fade them.',
    `The depreciation switch is an accounting change, not a cash one: we cut FY27-29E depreciation to ~₹${n0(F.dep[0])} / ${n0(F.dep[1])} / ${n0(F.dep[2])} cr (was ~₹1,050 / 1,265 / 1,455 cr), which lifts EPS by ~${epsChg[1]}% in FY28E but leaves EBITDA, cash flow and our EV/EBITDA target untouched. It also makes the stock look cheaper on P/E: at ₹${n0(M.price.last)} it trades at ${r1(M.price.last / ne[1])}x FY28E EPS on the new basis.`,
    'The new 9 mtpa Maharashtra MOU (~₹50,000 cr over 8-10 years) and the 51% stake in the Phutamura coal block (₹185 cr share) are outside our numbers: management says no Maharashtra spending for 1.5-2 years. Capex stays heavy (₹8,864 cr left) and net debt is now positive; we keep FY27-29E capex at ₹2,900 / 3,000 / 2,200 cr.',
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary, by product line)', `7x Sep-28E EBITDA ₹${n0(eb28)} cr + Sep-27E net cash − minorities`, Math.round(sotp.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (7x Sep-28E EV/EBITDA, from Shyam's own forward EV/EBITDA median since Oct-2021 adjusted for the steel set's de-rating) and roll nothing forward: five weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 3-Nov-2026 close of ₹${n0(M.price.last)}; the stock rose 2.4% on 2-Nov and 2.4% on 3-Nov from ₹1,163 on 30-Oct. The P/E and DCF cross-checks (₹${n0(pe.value)} / ₹${n0(dcf.value)}) now sit well above the EV/EBITDA value because lower depreciation lifts EPS and the DCF's fade assumptions; even they are below the price. Pre-results broker targets we found (Goldman Sachs ~₹1,120, JM Financial ₹1,100) were also below the price; we found no post-results targets.`,
    scen: [['Bear', SC.bear.tp, '5x: long-product prices fall to the FY25 trough, alloy margins revert, projects slip'], ['Base', V.tp, '7x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '7x on higher margins: steel prices recover, stainless and CRM hit guided EBITDA/t']],
  },
  risks: [
    'Upside risk to our SELL: stainless, CRM and aluminium ramp faster and hold Q2 margins; the market keeps paying for Vision 2031 (₹6,600 cr FY31 EBITDA target) well before it is earned.',
    'Steel and alloy prices: Q2 realisations fell 4-9% QoQ in long products and metallics; raw-material costs are rising (CMD: "pass-through").',
    'Capex and balance sheet: ₹8,864 cr left to spend plus the Maharashtra project later; net debt already positive at Sep-26.',
    'Execution: sponge iron, SBQ mill, stainless melt shop and hot strip mills must commission on time.',
    'Accounting: the depreciation change flatters reported EPS versus history; comparisons with pre-Q2 periods need care.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 3-Nov-2026: the 31-Oct-2026 results and investor presentation, the 2-Nov-2026 earnings call, pre-results broker targets in the press, and the 3-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`SHYAMMETL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EBITDA chg ${ebChg} EPS chg ${epsChg}`);

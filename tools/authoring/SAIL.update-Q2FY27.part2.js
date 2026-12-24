// SAIL Q2FY27 update, part 2: operating metrics, commentary, view, estimates, valuation; writes the update file.
const fs = require('fs');
const path = require('path');
const { SRC, est, act, q1, q2fy26, pt, rt, results, M, F, V, SC, sh, init, prev, r1, n0, DATE, RD } = require('./SAIL.update-Q2FY27.js');
const g = (a, b) => (a != null && b ? r1((a / b - 1) * 100) : null);

// The page's two small tables are headed "Industry vertical"/"Geography" with QoQ/YoY columns (TCS layout): we use them for
// volume/earnings and price/cost lines, % change QoQ and YoY.
const ops = {
  verticals: [
    ['Crude steel production (4.85 MT)', 2.1, g(4.85, 4.65)],
    ['Sales volume (5.16 MT)', g(act.vol, q1.vol), g(act.vol, q2fy26.vol)],
    ['Revenue (₹31,998 cr)', g(act.rev, q1.rev), g(act.rev, q2fy26.rev)],
    ['EBITDA (₹4,216 cr)', g(act.ebitda, q1.ebitda), g(act.ebitda, q2fy26.ebitda)],
    ['PAT (₹1,750 cr)', g(act.pat, q1.pat), g(act.pat, q2fy26.pat)],
  ],
  geos: [
    ['Blended NSR (₹55,500/t)', g(55500, 57100), null],
    ['Revenue per tonne (₹' + n0(rt(act)) + ')', g(rt(act), rt(q1)), g(rt(act), rt(q2fy26))],
    ['EBITDA per tonne (₹' + n0(pt(act)) + ')', g(pt(act), pt(q1)), g(pt(act), pt(q2fy26))],
    ['Imported coking coal (₹22,930/t)', g(22930, 21300), null],
  ],
  kpis: [
    ['October NSR, longs / flats (₹/t)', '58,700 / 61,700', '54,400 / 57,000 (Q2 avg.)', '~₹4,000/t above the Q2 average'],
    ['Coking coal, Q3 outlook (₹/t)', '~23,500-23,900', '22,930 (Q2)', 'Q4 easing to ~₹22,000; Tasra captive coal from Jan-2027'],
    ['Finished-steel inventory (MT)', '1.59', '2.15', 'Target 1.2-1.3 MT by Mar-2027'],
    ['FY27 sales guidance (MT)', '~21', '22', 'Management: the 22 MT referred to crude steel'],
    ['Borrowings (₹ cr)', '20,583', '21,729', 'Down ₹1,146 cr in Q2; debt/equity 0.34x'],
    ['Capex (₹ cr)', 'H1 5,446', 'FY27 guide 15,000', '₹9,000-10,000 cr in H2; FY28 >₹20,000 cr'],
    ['One-offs in Q2 (₹ cr)', '198', '–', 'Labour-code provision'],
    ['EBITDA per tonne, H1 (₹, Screener basis)', n0((act.ebitda + q1.ebitda) / (act.vol + q1.vol) * 10), '–', 'Management sees ~₹9,600/t in H2'],
  ],
  src: [SRC.call, SRC.cai, SRC.sov, SRC.bt],
};

const quotes = [
  ['Ashok Panda, Chairman & MD', 'We are looking at 21 million tons right now.', 'call'],
  ['Management, as summarised (Sovrenn, 28-Oct-2026)', 'EBITDA per tonne should improve in Q3 and Q4, to around ₹9,600; coal cost in Q3 is estimated at about ₹23,500 per tonne versus ₹22,930 in Q2.', 'sov'],
  ['Management, as summarised (CompoundingAI call notes)', 'Prices are expected to hold, with possible further upward movement as demand picks up; the August-September fall in coking coal cost guided on the Q1 call did not happen (geopolitics, Chinese demand).', 'cai'],
  ['Management, as summarised (Sovrenn, 28-Oct-2026)', 'Capex of ₹15,000 cr in FY27 and more than ₹20,000 cr next year, ₹1,20,000 cr in all for 35 MT; internal accruals of ₹10,000-12,000 cr a year, the balance borrowed.', 'sov'],
  ['Management, as summarised (CompoundingAI call notes)', 'The pay-revision provision will start from Q4FY27 (January-March 2027); the amount is not yet calculated.', 'cai'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const B = require(path.join(RD, 'assumptions.json')).steelBuild;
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
    ['Sales volume (MT)', [20.6, 21.4, 22], B.volume],
    ['Revenue per tonne (₹ 000)', [60.5, 59, 58.5], B.nsr.map(v => v / 1000)],
    ['EBITDA per tonne (₹ 000)', [8.3, 7.7, 7.8], B.ebitdaPerTonne.map(v => v / 1000)],
  ],
};

const so = V.sotp, ebitdaP = so.parts[0], nd = so.parts[1];
const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'SAIL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Margins beat our path, volume short; October prices lift H2. Target up 6% to ₹' + n0(V.tp) + '; upgrade to HOLD on the fall in price',
  verdict: `EBITDA in line with our path (₹${n0(act.ebitda)} cr), with ₹${n0(pt(act))}/t against our ~₹7,800 offset by 6% lower volume; PAT ${Math.round((1 - act.pat / est.pat) * 100)}% below on lower other income. We raise FY27E EBITDA ${Math.round((F.ebitda[0] / old.ebitda[0] - 1) * 100)}% and FY28E ${Math.round((F.ebitda[1] / old.ebitda[1] - 1) * 100)}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} the upside is ${Math.round(V.upside)}%: HOLD (was SELL).`,
  takeaways: [
    `Sales 5.16 MT (+5% YoY, +24% QoQ) after Q1's capital repairs, but below the ~5.5 MT a quarter we needed; inventory fell to 1.59 MT (2.15 MT in June). Management now guides ~21 MT for FY27 (was 22 MT); we stay at 20.6 MT.`,
    `EBITDA ₹${n0(act.ebitda)} cr (Screener basis, +67% YoY): ₹${n0(pt(act))}/t, down from ₹${n0(pt(q1))} in Q1 as blended NSR fell to ~₹55,500 and imported coking coal rose to ₹22,930/t (guided lower). Below the ₹8,500-8,700/t the market expected, above our ₹7,800. A ₹198 cr labour-code provision was absorbed.`,
    `PAT ₹${n0(act.pat)} cr (consolidated; standalone ₹1,774 cr) vs our ₹${n0(est.pat)} cr: other income was ₹240 cr against the ~₹350 cr a quarter we had. Borrowings fell ₹1,146 cr to ₹20,583 cr.`,
    `What changed: October NSR is ~₹4,000/t above the Q2 average (longs ₹58,700, flats ₹61,700) while Q3 coal rises only ~₹1,000/t, and Tasra coal starts in January. We raise EBITDA/t to ₹9,250 / 8,000 / 8,000 for FY27-29E (was 8,300 / 7,700 / 7,800). The 6x Sep-28E EV/EBITDA is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was that FY27 would be a good year built on a strong Q1, and that earnings would fade into FY28 as the pay revision and new industry capacity arrive. Q2 supports the first half: the margin held up better than we had assumed after Q1 (₹8,170/t against our ₹7,800), and the price trend has since turned up again. The miss was volume, where SAIL has quietly lowered its own target to ~21 MT.',
    `H2 should be the strongest half of the year: October prices are ₹4,000/t above the Q2 average and coal rises only ~₹1,000/t; we model ~₹10,000/t in Q3 and ~₹9,000/t in Q4 (pay-revision provision from January), so FY27E EBITDA rises to ₹${n0(F.ebitda[0])} cr (₹9,250/t). We keep FY28-29E close to the old path (₹8,000/t, +₹200-300): the pay revision runs a full year, the safeguard duty steps down and capex (₹20,000 cr+ a year) lifts debt and depreciation, partly offset by Tasra coal and a higher price base.`,
    `FY27E EPS rises ${Math.round((ne[0] / oe[0] - 1) * 100)}% and FY28E ${Math.round((ne[1] / oe[1] - 1) * 100)}%. The target rises less than FY27 earnings because the valuation rests on Sep-28E EBITDA (+${Math.round((ebitdaP.metric / ((old.ebitda[1] + old.ebitda[2]) / 2) - 1) * 100)}%) and Sep-27E net debt (₹${n0(-nd.value)} cr, was ₹33,472 cr). The rating moves to HOLD because the stock has fallen 11% since our initiation (₹181 to ₹162, 5% on results day), not because our view of the cycle has changed.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `6x Sep-28E EBITDA ₹${n0(ebitdaP.metric)} cr = EV ₹${n0(ebitdaP.value)} cr, less net debt ₹${n0(-nd.value)} cr (Sep-27E)`, Math.round(V.blend.methods.find(m => m.key === 'sotp').value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.wacc)}%, terminal growth ${V.terminalGrowth}% (capex-heavy build-out)`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (6x Sep-28E EV/EBITDA, the stock's own forward median since 2021 adjusted for the steel sector's move) and roll nothing forward: four weeks on, only the earnings and net debt change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 28-Oct-2026 close of ₹${n0(M.price.last)}: HOLD under our rule (BUY ≥ +15%, SELL < −5%). The stock fell 5.4% on 28-Oct from ₹171.20. The DCF stays far below because ₹1.2 lakh cr of expansion capex over FY27-31 earns little before FY31.`,
    scen: [['Bear', SC.bear.tp, '4.5x: imports return, EBITDA/t back to ~₹6,000, debt rises'], ['Base', V.tp, '6x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '6x on EBITDA/t ~₹9,000-10,000: prices hold, Tasra on time, modest pay revision']],
  },
  risks: [
    'Upside: steel prices hold at October levels into FY28 with safeguard/anti-dumping duties; coking coal falls faster; Tasra ramps quickly.',
    'Downside: the pay revision (from Jan-2027) costs more than ~₹1,700 cr a year; volume misses again (inventory build, plant outages).',
    'Imports return as the safeguard duty steps down; longs (~35% of SAIL) stay weak.',
    'Capex of ₹1.2 lakh cr over FY27-31 runs over budget or late; net debt rises faster than EBITDA.',
    'Policy: government stake sale (FPO) overhang; rail pricing revisions (provisional pricing).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 28-Oct-2026: the 27-Oct-2026 results, results-day coverage, the 28-Oct-2026 earnings call (as summarised that day; the transcript was filed on 31-Oct), and the 28-Oct closing price (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`SAIL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} vs act ${act.ebitda}; est PAT ${Math.round(est.pat)} vs act ${act.pat}`);

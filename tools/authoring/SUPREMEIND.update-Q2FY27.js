// Supreme Industries Q2FY27 results update (dated 27-Oct-2026, the trading day after the 26-Oct-2026 board meeting and call).
// Writes data/raw/SUPREMEIND/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/SUPREMEIND.json; the old estimates are the initiation's (history.json). revenueGrowth in assumptions.json was
// recomputed with SUPREMEIND.val.js's syncGrowth (business-line build) only; the multiples (syncMultiples) were not re-derived.
// Usage: node src/model.js SUPREMEIND && node tools/authoring/SUPREMEIND.update-Q2FY27.js && node src/model.js SUPREMEIND
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SUPREMEIND', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SUPREMEIND.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-27';
if (M.meta.asOf !== DATE) throw new Error(`SUPREMEIND model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 27-Oct-2026). The call was held on 26-Oct-2026 (transcript filed with BSE/NSE on 31-Oct).
const SRC = {
  call: { t: 'Supreme Industries Q2FY27 earnings call, 26-Oct-2026 (hosted by DAM Capital; transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=ceb674b9-cd2e-4ef8-bf77-bece0e59fe0f.pdf' },
  ppt: { t: 'Supreme Industries investor presentation H1FY27, 26-Oct-2026 (standalone P&L, segment volume, revenue and EBIT)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=71a16e06-ba48-4934-b921-728a0664f9bb.pdf' },
  pl: { t: 'PL Capital, "Supreme Industries (SI IN) Q2FY27 result update: improving demand outlook to support volume growth; downgrade to Accumulate", 27-Oct-2026', url: 'https://www.plindia.com/pl-research/supreme-industries-si-in-q2fy27-result-update-improving-demand-outlook-to-support-volume-growth-downgrade-to-accumulate/' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income; other income includes the Supreme Petrochem share) and daily closes (26-Oct ₹3,250.00; 27-Oct ₹3,298.40)', url: 'https://www.screener.in/company/SUPREMEIND/consolidated/' },
};

// GAM's Q2 estimate = the initiation's FY27E path for the rest of the year. FY27E revenue ₹13,030 cr less Q1 actual ₹2,718 cr leaves
// ₹10,312 cr for Q2-Q4, +19.8% on Q2-Q4FY26 (₹8,609 cr); applied to Q2FY26. Piping: FY27E volume +9% (662,161 t) less Q1 125,812 t
// = +16.9% on Q2-Q4FY26; realisation ₹138.2/kg (₹128 × 1.08). EBITDA margin = (₹1,863 cr − Q1 ₹398 cr) ÷ ₹10,312 cr = 14.2%.
// PAT = (EBITDA − ₹122 cr depreciation − ₹5 cr interest + ₹10 cr treasury/misc. income) × (1 − 25.5%) + ₹28 cr associate
// (the initiation's ₹83 cr Supreme Petrochem share for Q2-Q4 ÷ 3).
const ly = { rev: 2394, ebitda: 297, pat: 165, eps: 12.97, vol: 119860, pipe: 1602 };
const q1 = { rev: 2718, ebitda: 398, pat: 281, eps: 22.1, vol: 125812, pipe: 4065 - 2274 };
const act = { rev: 3361, ebitda: 431, oi: 38, pat: 262, eps: 20.66, vol: 148157, pipe: 2274 };
[ly, q1, act].forEach(o => { o.real = o.pipe * 1e4 / o.vol; });
const g = (13030 - 2718) / (2394 + 2687 + 3528);
const est = { rev: ly.rev * g, vol: ly.vol * (607487 * 1.09 - 125812) / (607487 - 148768), real: 128 * 1.08 };
est.pipe = est.vol * est.real / 1e4; est.ebitda = est.rev * (1863 - 398) / 10312;
est.pat = (est.ebitda - 122 - 5 + 10) * (1 - 0.255) + 28; est.eps = est.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Piping volume (tonnes)', a: act.vol, e: est.vol, c: null, y: ly.vol, q: q1.vol, f: 'n0' },
    { k: 'Piping realisation (₹/kg)', a: act.real, e: est.real, c: null, y: ly.real, q: q1.real, f: 'n1' },
    { k: 'Piping revenue (₹ cr)', a: act.pipe, e: est.pipe, c: null, y: ly.pipe, q: q1.pipe, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'Consolidated. GAM est. = the initiation\'s FY27E path for Q2-Q4 after Q1: revenue +19.8% on Q2FY26, piping volume +16.9% at ₹138/kg, EBITDA margin 14.2%, PAT after ₹122 cr depreciation, ₹5 cr interest, ₹10 cr treasury income, 25.5% tax and a ₹28 cr Supreme Petrochem share. Q1FY27 PAT included ₹73 cr of associate profit (Q2 ~₹29 cr, implied: consolidated other income ₹38 cr less ~₹9 cr of other standalone income). No pre-results consensus found.',
  src: [SRC.scr, SRC.ppt, SRC.call],
};

const pc = (a, b) => r1((a / b - 1) * 100);
const ops = {
  // The page's table headers read "QoQ CC / YoY CC" (an IT template): for Supreme these are plain QoQ / YoY growth.
  verticals: [['Plastic piping revenue', pc(2274, 1791), pc(2274, 1602)], ['Industrial products revenue', pc(420, 373), pc(420, 283)], ['Packaging products revenue', pc(481, 438), pc(481, 394)], ['Consumer products revenue', pc(105, 88), pc(105, 103)], ['Others (windows, raw-material sales)', pc(81, 28), pc(81, 12)], ['Total revenue', pc(act.rev, q1.rev), pc(act.rev, ly.rev)]],
  geos: [['Piping volume (t)', pc(148157, 125812), pc(148157, 119860)], ['Industrial volume (t)', pc(15693, 13803), pc(15693, 13927)], ['Packaging volume (t)', pc(16790, 14627), pc(16790, 16263)], ['Consumer volume (t)', pc(3749, 3265), pc(3749, 4381)], ['Total volume (t)', pc(184455, 341991 - 184455), pc(184455, 154431)], ['Piping EBIT', pc(241, 446 - 241), pc(241, 127)]],
  kpis: [
    ['Growth columns above', 'QoQ / YoY', '', 'Growth in ₹ and tonnes (not constant currency)'],
    ['Segment EBIT, ₹ cr: piping', '241', '127 (Q2FY26)', 'Margin 10.6% vs 7.9%; H1 ₹446 cr (₹284 cr)'],
    ['Segment EBIT, ₹ cr: industrial / packaging / consumer', '25 / 46 / 13', '12 / 48 / 14 (Q2FY26)', 'Packaging margin 9.6% (12.2%): polyethylene costs not passed on'],
    ['Value-added products (₹ cr)', '1,476', '1,072 (Q2FY26)', '+38% YoY; 44% of revenue'],
    ['CPVC volume growth, H1 (%)', '38.5', '', 'Stated on the call'],
    ['Piping volume, 1-25 October (YoY %)', '+23', '', 'FY27 piping guidance cut to +13% (was 15-17%); company volume ~+10%'],
    ['PVC pipe industry, H1 (YoY %)', '−10', '', 'Resin producers\' estimate (call): Supreme gained share'],
    ['FY27 guidance', '₹13,500-14,000 cr', '', 'EBITDA margin 14-14.5% kept; capex cash outflow ₹700-750 cr'],
    ['Employee cost (₹ cr)', '168', '134 (Q2FY26)', '+25% YoY (9% increments, new plants); H1 ₹330 cr is the H2 run-rate'],
    ['Cash surplus, 30-Sep-2026 (₹ cr)', '685', '648 (Mar-26)', 'Debt-free; inventory ₹1,733 cr (standalone)'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['M. P. Taparia, Chairman & MD', 'Encouraged by the second quarter\'s performance, we expect company-wide volume growth of about 10% for FY27, despite the big de-growth during first quarter.', 'call'],
  ['M. P. Taparia, Chairman & MD', 'In the month of October, in the first 25 days, we have maintained 23% volume growth. This lower growth forecast from 15% or 13% is a result of the first quarter working where we had a degrowth of around 13.5% in Plastic Piping system.', 'call'],
  ['M. P. Taparia, Chairman & MD', 'Whenever price increase is taking place, we want to help distributors repair their balance sheet. So we increased the price only after 10 days, 12 days gap.', 'call'],
  ['M. P. Taparia, Chairman & MD', 'Elevated prices are difficult to pass on. The increase were too steep in the polythene price ... That is why the margin in Packaging product segment has gone down.', 'call'],
  ['M. P. Taparia, Chairman & MD', 'FY27, we expect our business to grow between INR13,500 crores to INR14,000 crores, operating margin between 14% to 14.5%.', 'call'],
  ['M. P. Taparia, Chairman & MD', 'Nal Se Jal, to our mind, is not going to expand big way from central government also this year.', 'call'],
  ['Management (call)', 'Outflow should not be more than INR700 crores to INR750 crores.', 'call'],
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
    ['Piping volume growth (%)', [9, 11, 10], [11, 10, 10]],
    ['Piping realisation growth (%)', [8, -2, 1], [14, -4, 1]],
    ['Other segments & others revenue growth (%)', [8.8, 6.4, 7.6], null],
    ['EBITDA margin (%)', [14.3, 14.5, 14.5], F.ebitda.map((e, i) => r1(e / F.sales[i] * 100))],
    ['Capex (₹ cr)', [1000, 800, 700], [750, 850, 700]],
  ],
};
// Non-piping revenue growth, old and new, from the business-line build (SUPREMEIND.val.js)
{
  const X = require('./SUPREMEIND.val');
  const A0 = JSON.parse(fs.readFileSync(process.env.SUPREMEIND_OLD_ASSUMP || path.join(__dirname, 'SUPREMEIND.update-Q2FY27.init-assumptions.json'), 'utf8'));
  const A1 = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
  const B = A1.build.base, base = B.packagingVol * B.packagingReal / 1e4 + B.industrialVol * B.industrialReal / 1e4 + B.consumerVol * B.consumerReal / 1e4 + B.others;
  const nonPipe = as => { let p = base; return X.build(as).map(r => { const v = r.total - r.piping, gr = r1((v / p - 1) * 100); p = v; return gr; }); };
  estimates.drivers[2] = ['Non-piping revenue growth (%)', nonPipe(A0), nonPipe(A1)];
}
const epsChg = i => r1((ne[i] / oe[i] - 1) * 100);

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'SUPREMEIND', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-26', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Piping volume is back (+24%), margin is not (12.8%). EPS up ${epsChg(0)}-${epsChg(2)}%; upgrade to ${rating}`,
  verdict: `A big beat on revenue and volume, a miss on margin; PAT ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr. We raise FY27-29E EPS by ${epsChg(0)}-${epsChg(2)}% on higher prices and volume and lift the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% ${V.upside < 0 ? 'above' : 'below'} our target: upgrade to ${rating} from ${prev.rating}, on the price fall as much as on earnings.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+40% YoY, +24% QoQ), 17% above our path. Piping volume +24% YoY to 148,157 t (H1 +2%) in an industry that shrank ~10% in H1, and piping realisation ₹${r1(act.real)}/kg (+15% YoY) as PVC and CPVC prices rose; industrial +49% in value.`,
    `EBITDA ₹${n0(act.ebitda)} cr (+45% YoY) but margin 12.8% (our 14.2%, Q1 14.6%) despite inventory gains: Supreme passed on resin increases with a 10-15 day lag to protect distributors, packaging could not pass on polyethylene, and staff cost rose 25%. PAT ₹${n0(act.pat)} cr (+59% YoY) beat our ₹${n0(est.pat)} cr on revenue.`,
    'Guidance: FY27 revenue ₹13,500-14,000 cr with a 14-14.5% margin (kept); piping volume +13% (cut from 15-17%), company volume ~10%; October piping +23% to the 25th; CPVC prices up 3-7% from 27-Oct; capex ₹700-750 cr (was ~₹1,000 cr).',
    `What changed: FY27E revenue rises to ₹${n0(F.sales[0])} cr (+${Math.round((F.sales[0] / old.sales[0] - 1) * 100)}%, inside guidance) on piping volume +11% (was +9%) and realisation +14% (was +8%), but margin falls 50 bp to ${r1(F.ebitda[0] / F.sales[0] * 100)}%. The 29x Sep-28E P/E is unchanged; the stock has fallen 4% since initiation to ₹${n0(M.price.last)}.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation\'s SELL rested on two things: a 15-17% volume guide we thought too high after Q1\'s 15% fall, and a valuation that already paid for recovery. Q2 settled the first one in Supreme\'s favour on volume, if not in full: piping grew 24% in a market that shrank, helped by Wavin\'s plants, housing demand and low channel stock, and management\'s reduced 13% guide looks reachable with October at +23%.',
    'Price did more of the work than we expected. Realisation rose 15% YoY as PVC rose after the minimum import price and the end of the duty exemption, and as mix moved to CPVC, PERT and PP silent pipes. We raise FY27E piping realisation growth to 14% but cut FY28E to −4% (was −2%): the minimum import price lapses in mid-January 2027 unless renewed, and a fall in PVC from a higher peak would also bring inventory losses.',
    'Margin is where we are now more cautious than management. Q2 was 12.8% with inventory gains in it; the guidance needs ~14.3% in H2. We take 13.8% for FY27 (was 14.3%) and 14.3% for FY28 (was 14.5%). Net, EPS rises 4-7% and the target 6%; the rating moves to HOLD because the price fell to within 5% of our target, not because the case got much better.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (29x P/E on Sep-28E consolidated EPS, including the Supreme Petrochem share: Supreme's own one-year-forward P/E median since Apr-2021 times the building-materials peers' five-year move, set at initiation) and roll nothing forward; the quarter changes the earnings, not the evidence for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% from the 27-Oct-2026 close of ₹${n0(M.price.last)} (+1.5% on the day, after ₹3,250 on 26-Oct). We stay below the street: PL Capital moved to Accumulate with ₹3,583 (from ₹4,414; 30x Sep-28E) on 27-Oct, the only post-results target we found.`,
    scen: [['Bear', SC.bear.tp, '25.5x: PVC falls when the MIP lapses, inventory loss, volume ~5%, margin ~13%'], ['Base', V.tp, '29x Sep-28E'], ['Bull', SC.bull.tp, '37x: piping meets the 13-15% guide, PVC holds, windows and gas piping scale, margin ~15.5%']],
  },
  risks: [
    'Upside: piping volume holds the Q2-October run-rate (+20%+) and margin reaches the 14-14.5% guide; H2 inventory gains if PVC keeps rising.',
    'PVC: the minimum import price on suspension PVC lapses in mid-January 2027 unless extended; a price fall brings inventory losses (≥₹150 cr in FY25).',
    'Packaging and consumer products: polyethylene and polypropylene costs and supply (Middle East disruption) keep margins down.',
    'Nal Se Jal and agri demand stay weak (management: no big pickup this year); housing carries growth.',
    'Supreme Petrochem profit (≈12% of FY27E consolidated PAT) is volatile.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 27-Oct-2026: the 26-Oct-2026 results and investor presentation (BSE), the 26-Oct earnings call, PL Capital\'s 27-Oct result note, and the 27-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`SUPREMEIND Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${[0, 1, 2].map(epsChg)}`);

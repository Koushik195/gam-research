// Pidilite Industries Q2FY27 results update (dated 29-Oct-2026, the trading day after the 28-Oct-2026 board meeting;
// the earnings call was held on the afternoon of 29-Oct-2026). Writes data/raw/PIDILITIND/research/updates/Q2FY27.json,
// read by public/update.html. New estimates/target come from data/models/PIDILITIND.json; old estimates are the
// initiation's (history.json). Usage: node src/model.js PIDILITIND && node tools/authoring/PIDILITIND.update-Q2FY27.js && node src/model.js PIDILITIND
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PIDILITIND', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PIDILITIND.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`PIDILITIND model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (M.price.lastDate !== DATE) throw new Error(`PIDILITIND price is for ${M.price.lastDate}, not ${DATE}: add the 29-Oct close to screener.json`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 29-Oct-2026). The transcript was filed on 5-Nov-2026; it is cited for the
// wording of a call held on 29-Oct-2026.
const SRC = {
  ppt: { t: 'Pidilite Q2FY27 earnings presentation, filed with BSE/NSE 28-Oct-2026 (19:22 IST)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=ec932e4d-dc17-4252-b411-7ccf951f4c54.pdf' },
  call: { t: 'Pidilite Q2FY27 earnings call, 29-Oct-2026 (hosted by ICICI Securities; transcript filed with BSE 5-Nov-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=4ba30191-cee1-420b-a1c5-8e1864b29711.pdf' },
  mosl: { t: 'Motilal Oswal Q2FY27 result update (Neutral, TP ₹1,550), 29-Oct-2026: its pre-results estimates used as the street figure', url: 'https://investmentguruindia.com/newsdetail/neutral-pidilite-industries-ltd-for-target-rs-1-550-by-motilal-oswal-financial-services-ltd882300' },
  pl: { t: 'PL Capital Q2FY27 result update (Accumulate, TP ₹1,600 from ₹1,739), 29-Oct-2026', url: 'https://www.plindia.com/?p=45284' },
  scr: { t: 'Screener.in quarterly results (consolidated; revenue incl. other operating revenue) and daily closes', url: 'https://www.screener.in/company/PIDILITIND/consolidated/' },
};

// GAM's implied Q2FY27 estimate, from the initiation (assumptions _why/_marginWhy): FY27E revenue ₹17,036 cr, i.e.
// +15.1% on FY26's last nine months after Q1's ₹4,552 cr; the initiation put Q2 at "high-teens" growth (we take
// +18% on Q2FY26's ₹3,554 cr) and H2 at low-teens. EBITDA: FY27E ₹4,014 cr less Q1's ₹1,194 cr leaves a 22.6% margin
// for the last nine months, applied to Q2. PAT adds other income ₹75 cr (7% on Mar-26 net cash, per quarter), less
// depreciation ₹100 cr and interest ₹14 cr, at 25.5% tax. EPS on the model's 102.7 cr shares.
const est = { rev: 3554 * 1.18 };
est.ebitda = est.rev * 0.226; est.pat = (est.ebitda + 75 - 100 - 14) * 0.745; est.eps = est.pat / sh;
const act = { rev: 4298, ebitda: 877, pat: 626, gm: 48.4 };
const q1 = { rev: 4552, ebitda: 1194, pat: 884, gm: 53.4 };
const yq = { rev: 3554, ebitda: 850, pat: 585, gm: 54.9 };
for (const o of [act, q1, yq]) o.eps = o.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Street', 'Var. vs street', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: 4270, y: yq.rev, q: q1.rev, f: 'n0', note: 'Street = Motilal Oswal estimate' },
    { k: 'Gross margin (%)', a: act.gm, e: null, c: 51.4, y: yq.gm, q: q1.gm, f: 'pct', bp: true, note: 'Consolidated, on net sales' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: 4270 * 0.225, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: 22.5, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: 690, y: yq.pat, q: q1.pat, f: 'n0', note: 'Street = Motilal Oswal adjusted PAT estimate' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: 690 / sh, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: revenue +18% YoY ("high-teens" Q2), EBITDA margin 22.6% (FY27E EBITDA less Q1, over the last nine months), other income ₹75 cr, 25.5% tax. Consolidated, Screener basis (revenue incl. other operating revenue; the company reports net sales of ₹4,285 cr, +21.1%, EBITDA ₹878 cr). EPS on 102.7 cr shares for all columns. No pre-results poll found; Street = Motilal Oswal\'s estimates.',
  src: [SRC.scr, SRC.ppt, SRC.mosl],
};

// Segments and subsidiaries: reported growth (the page labels the columns "CC"; Pidilite has no constant-currency figures).
// Q1FY27 = H1FY27 less Q2FY27 from the presentation.
const ops = {
  verticals: [
    ['Standalone net sales (₹3,982 cr)', r1((3982 / (8219 - 3982) - 1) * 100), 21.7],
    ['Consumer & Bazaar (₹3,198 cr)', r1((3198 / (6656 - 3198) - 1) * 100), 20.7],
    ['Business to Business (₹820 cr)', r1((820 / (1641 - 820) - 1) * 100), 21.8],
    ['Consolidated net sales (₹4,285 cr)', r1((4285 / (8826 - 4285) - 1) * 100), 21.1],
  ],
  geos: [
    ['Domestic subs: C&B (₹178 cr)', r1((178 / (333 - 178) - 1) * 100), 22.1],
    ['Domestic subs: B2B (₹94 cr)', r1((94 / (186 - 94) - 1) * 100), 22.4],
    ['Overseas: Middle East & Africa (₹119 cr)', r1((119 / (212 - 119) - 1) * 100), 25.3],
    ['Overseas: Asia (₹107 cr)', r1((107 / (211 - 107) - 1) * 100), 18.1],
  ],
  kpis: [
    ['Underlying volume growth, standalone (%)', '10.7', '11.3', 'H1 11.0% (H1FY26 10.1%); broad-based'],
    ['UVG: C&B / B2B (%)', '11.1 / 9.2', '12.2 / 7.3', 'B2B helped by projects; exports via West Asia still weak'],
    ['VAM consumption price (US$/t)', '1,630', '1,370', '~2x a year ago; ~US$1,200 now (call)'],
    ['Gross margin, standalone (%)', '47.1', '52.5', '−720 bp YoY (Q2FY26 54.2%)'],
    ['EBITDA margin, standalone / consolidated (%)', '20.4 / 20.5', '26.5 / 26.3', 'Bottom of the 20-24% corridor; H1 23.5%'],
    ['C&B PBIT margin, standalone (%)', '26.3', '32.6', 'PBIT +2.5% YoY on revenue +20.7%'],
    ['B2B PBIT margin, standalone (%)', '14.0', '20.7', 'PBIT −3.4% YoY'],
    ['A&SP, consolidated (₹ cr)', '132', '160', '−11.8% YoY; 3.1% of sales'],
    ['International subsidiaries EBITDA', '+53% YoY', '', 'Revenue +21.8%; Dubai, Bangladesh, Kenya, Thailand all >20%'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Sandeep Batra, ED & CFO', 'The second quarter saw the full impact of elevated input costs. However, because of the robust top line growth, we got operating leverage, and against the 720 basis points decline in gross margin, our EBITDA was lower by 430 basis points.', 'call'],
  ['Sudhanshu Vats, MD', 'As we entered Q2 ... VAM cooled down as fast as it has gone up ... and we rebated ... As the quarter progressed ... VAM started going up again quite a lot ... we have taken one round of pricing on October 1.', 'call'],
  ['Sudhanshu Vats, MD', 'We remain very confident of Q3 and quite confident of the full second half that we should be able to deliver in our EBITDA margin corridor of 20% to 24%, ideally in the slightly higher end of the corridor.', 'call'],
  ['Sudhanshu Vats, MD', 'We are now again going to take 3% to 5% price increase in some of these areas where there is very heightened inflation.', 'call'],
  ['Sandeep Batra, ED & CFO', 'In absolute terms, the entire cost increase has got passed on. But in percentage terms ... if you have to be at 50% gross margin, you have to price in 2x of the cost increase ... that\'s not something that can be done overnight.', 'call'],
  ['Sudhanshu Vats, MD', 'Arguably in Q2 for the very first time after a long time, urban is slightly ahead of rural.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const epsChg = ne.map((v, i) => (v / oe[i] - 1) * 100);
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
    ['C&B revenue growth (%)', [18, 11, 12], [20, 11, 12]],
    ['B2B revenue growth (%)', [12, 10, 11], [18, 11, 11]],
    ['C&B segment EBITDA margin (%)', [32.2, 32.4, 32.4], [31.7, 32.0, 32.2]],
    ['B2B segment EBITDA margin (%)', [19.5, 20, 20], [18, 19.5, 20]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'PIDILITIND', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Volumes strong, VAM bites: EBITDA margin drops to 20.5%. Price sticks, so higher revenue offsets lower margins; HOLD',
  verdict: `Revenue beat, margin and PAT miss. Revenue +21% YoY was 2.5% above our path, but EBITDA was 8% and PAT ${Math.round((1 - act.pat / est.pat) * 100)}% below. We raise revenue and cut margins; FY27E EPS moves ${epsChg[0].toFixed(1)}%, FY28-29E ${epsChg[1] >= 0 ? '+' : ''}${epsChg[1].toFixed(1)}% / ${epsChg[2] >= 0 ? '+' : ''}${epsChg[2].toFixed(1)}%. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)}, ${Math.round(V.upside)}% upside: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+21% YoY) against our ₹${n0(est.rev)} cr: underlying volume +10.7% (C&B 11.1%, B2B 9.2%) plus ~10% price. The Q1 price rises held better than we assumed; Q2 rebates were small. Domestic and overseas subsidiaries each grew ~22%.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin 20.5% (our 22.6%, street 22.5%, Q1 26.3%). VAM consumption cost rose to US$1,630/t (US$1,370 in Q1, ~2x a year ago); standalone gross margin fell 720 bp YoY, cushioned by lower A&SP (−12%) and operating leverage. PAT ₹${n0(act.pat)} cr (+7% YoY) missed our ₹${n0(est.pat)} cr and the street's ₹690 cr.`,
    'Management: price rise on Fevicol and Dr. Fixit on 1-Oct-2026, another 3-5% where inflation is heaviest; VAM now ~US$1,200/t; H2 EBITDA margin "in our corridor of 20% to 24%, ideally in the slightly higher end". Urban demand ahead of rural for the first time in a long while.',
    'What changed: pricing is stickier than we assumed (no give-back) but input costs stay well above FY26. We raise FY27E revenue 2.4% and cut EBITDA margin ~80 bp; the 45x Sep-28E P/E is unchanged, so the target barely moves.',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the initiation\'s demand thesis (double-digit UVG for the sixth to eighth quarter in a row, broad-based across Fevicol, Dr. Fixit, Roff and projects) and the margin risk we flagged: we expected Q2 to absorb high-cost inventory, but VAM\'s second spike late in the quarter, after Pidilite had rebated, made it worse than our path. H1 EBITDA margin was 23.5%, the number management asks investors to judge it by.',
    'Pricing replaces give-backs. At initiation we assumed some of the April-May price would be passed back as VAM fell. VAM fell and then rose again; Pidilite has priced again on 1-Oct and plans 3-5% more. We now model FY27E revenue +19.5% (C&B +20%, B2B +18%), with H2 ~+17% on ~10.5% UVG and ~6-7% price, against +16.7% before. FY28-29E growth is unchanged at 11-12%: the price base laps from Apr-May 2027.',
    'Margins: management prices to pass on cost in rupees, not to rebuild the gross-margin percentage. We take FY27E EBITDA margin to 22.8% (H2 ~22%, the middle-to-upper part of the corridor, a little below management\'s "slightly higher end"), and FY28-29E to 23.3% / 23.6% (was 23.8% / 23.9%): VAM at ~US$1,200/t is well above FY26\'s US$800-900. The net effect is small: EPS −1% in FY27E and +0-1% in FY28-29E.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 45x Sep-28E EPS, derived at initiation from Pidilite's ~64x median forward P/E since Apr-2021 less the consumer and building-material sector de-rating and a growth discount. The quarter changes the earnings path, not the evidence behind the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 29-Oct-2026 close of ₹${n0(M.price.last)}: HOLD. The stock fell 4% to ₹1,390 on results day and recovered to ₹1,422 after the call. Post-results targets we found: Motilal Oswal ₹1,550 (Neutral, 45x Sep-28E) and PL Capital ₹1,600 (Accumulate, 45x Sep-28E, cut from ₹1,739); ours is slightly below both. The DCF (₹${n0(dcf.value)}) still says the price assumes a long run of high growth.`,
    scen: [['Bear', SC.bear.tp, '40x: price give-backs or demand elasticity, VAM stays high, consolidated margin ~21.5%'], ['Base', V.tp, '45x Sep-28E'], ['Bull', SC.bull.tp, '55x: price sticks as VAM eases, UVG 12-13%, margin ~25%']],
  },
  risks: [
    'Input costs: VAM and crude-linked inputs (crude ~US$115) spike again; a third price round meets resistance.',
    'Demand elasticity after ~15-20% cumulative price increases; El Nino and a wider West Asia conflict are "not fully baked in" (MD).',
    'Competition in waterproofing and tile adhesives from paint, cement and tile companies; a competitor\'s new VAM/PV capacity.',
    'Exports to and through West Asia remain disrupted (B2B, pigments).',
    'Upside risk: a fast VAM decline with prices held would lift margins above the corridor, as in FY25-26.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the 28-Oct-2026 results and earnings presentation, the 29-Oct-2026 earnings call (transcript filed 5-Nov-2026, cited for wording), broker result notes of 29-Oct-2026, and the 29-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`PIDILITIND Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${epsChg.map(v => v.toFixed(1)).join('/')}`);

// GNFC Q2FY27 results update (dated 3-Nov-2026, the trading day after the 2-Nov-2026 results; earnings call
// 3-Nov-2026 16:00 IST, after the close). Writes data/raw/GNFC/research/updates/Q2FY27.json, read by public/update.html.
// New estimates/target/scenarios come from data/models/GNFC.json; old estimates are the initiation's (history.json);
// old segment detail is the frozen initiation model (public/frozen/GNFC.json).
// Usage: node src/model.js GNFC && node tools/authoring/GNFC.update-Q2FY27.js && node src/model.js GNFC
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GNFC', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GNFC.json'), 'utf8'));
const O = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'GNFC.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-03';
if (M.meta.asOf !== DATE) throw new Error(`GNFC model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = O.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

const SRC = {
  ppt: { t: 'GNFC investor presentation, Q2 FY26-27 (filed with BSE/NSE 2-Nov-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=50818217-d524-4c84-8fa3-b39eb2df5fc0.pdf' },
  call: { t: 'GNFC Q2FY27 earnings call, 3-Nov-2026 16:00 IST (transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=3437550d-a5bd-4623-985c-9100b4d2547a.pdf' },
  news: { t: 'Indian Chemical News, results-day report (Q2 standalone PAT Rs185 cr, -40% QoQ)', url: 'https://www.indianchemicalnews.com/general/gnfc-q2-pat-falls-40-to-rs-185-crore-as-lower-realisations-and-higher-costs-weigh-decline-32505' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit)', url: 'https://www.screener.in/company/GNFC/consolidated/' },
};

// GAM's implied Q2 estimate: the initiation's FY27E less Q1FY27 actual, per segment, with the path stated in
// assumptions (_why): chemicals ~Rs1,400 cr a quarter for Q2-Q4 at ~17% segment margin; fertilisers the rest of
// FY27E (Rs2,999 cr less Q1 Rs649 cr) and the rest of the FY27E loss (Rs-150 cr less Q1 Rs-85 cr) spread evenly
// before the Rs61 cr energy-norm arrears, which the initiation placed in Q2 (revenue and result); others the rest of
// FY27E evenly at 35% (Q1: revenue Rs20 cr, result Rs9 cr). EBITDA = segment results plus a quarter of the
// reconciliation line (Rs183 cr); other income, depreciation and interest a quarter of FY27E; tax 25.2%.
const oseg = OF.seg, ARR = 61;
const est = {};
est.chemRev = 1400; est.chemEbit = 1400 * 0.17;
est.fertRev = (oseg.fert.revenue[0] - 649 - ARR) / 3 + ARR; est.fertEbit = (oseg.fert.adjEbitda[0] + 85 - ARR) / 3 + ARR;
est.othRev = (oseg.oth.revenue[0] - 20) / 3; est.othEbit = (oseg.oth.adjEbitda[0] - 9) / 3;
est.rev = est.chemRev + est.fertRev + est.othRev;
est.ebitda = est.chemEbit + est.fertEbit + est.othEbit + OF.unalloc[0] / 4;
est.oi = OF.otherIncome[0] / 4;
est.pbt = est.ebitda + est.oi - OF.dep[0] / 4 - 2;
est.pat = est.pbt * (1 - 0.252); est.eps = est.pat / sh;
const act = { rev: 2773, ebitda: 197, oi: 128, pbt: 241, pat: 194, eps: 13.2, chemRev: 1631, chemEbit: 177, fertRev: 1117, fertEbit: -38 };
const q1 = { rev: 2238, ebitda: 393, oi: 101, pbt: 416, pat: 312, eps: 21.23, chemRev: 1569, chemEbit: 425, fertRev: 649, fertEbit: -85 };
// Q2FY26 segments: chemicals Rs1,162 cr / Rs158 cr, fertilisers Rs781 cr / Rs-35 cr (H1FY26 in the Q2FY27 deck:
// chemicals Rs2,167 cr, fertilisers Rs1,358 cr; segments.json).
const y = { rev: 1968, ebitda: 185, oi: 127, pbt: 230, pat: 179, eps: 12.18, chemRev: 1162, chemEbit: 158, fertRev: 781, fertEbit: -35 };
const mg = (o, a = 'ebitda', b = 'rev') => o[a] / o[b] * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: y.rev, q: q1.rev, f: 'n0' },
    { k: 'Chemicals revenue (₹ cr)', a: act.chemRev, e: est.chemRev, c: null, y: y.chemRev, q: q1.chemRev, f: 'n0' },
    { k: 'Chemicals segment result (₹ cr)', a: act.chemEbit, e: est.chemEbit, c: null, y: y.chemEbit, q: q1.chemEbit, f: 'n0' },
    { k: 'Chemicals margin (%)', a: mg(act, 'chemEbit', 'chemRev'), e: 17, c: null, y: mg(y, 'chemEbit', 'chemRev'), q: mg(q1, 'chemEbit', 'chemRev'), f: 'pct', bp: true },
    { k: 'Fertilisers revenue (₹ cr)', a: act.fertRev, e: est.fertRev, c: null, y: y.fertRev, q: q1.fertRev, f: 'n0' },
    { k: 'Fertilisers margin (%)', a: mg(act, 'fertEbit', 'fertRev'), e: mg(est, 'fertEbit', 'fertRev'), c: null, y: mg(y, 'fertEbit', 'fertRev'), q: mg(q1, 'fertEbit', 'fertRev'), f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: y.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(y), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oi, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated (standalone PAT ₹185 cr). GAM est. = the quarterly path implied by the initiation: chemicals ~₹1,400 cr at ~17% segment margin; fertilisers the rest of FY27E spread evenly plus the ₹61 cr urea energy-norm arrears the initiation placed in Q2 (segment result +₹${n0(est.fertEbit)} cr); EBITDA = segment results + ₹46 cr reconciliation; other income and depreciation a quarter of FY27E; tax 25.2%. Fertiliser segment result ₹(38) cr, i.e. ~₹(99) cr before the arrears (Q1 ₹(85) cr, Q2FY26 ₹(35) cr). Management put net one-offs in Q2 at ~₹75 cr (wage-settlement provision, freight claims, net of the energy norm), without which PBT would be ~₹316 cr. No pre-results consensus found (no poll or broker preview located; GNFC has little sell-side coverage).`,
  src: [SRC.ppt, SRC.scr, SRC.call],
};

// ops.verticals / ops.geos are the page's two growth tables (headed "QoQ CC / YoY CC" for IT; here plain QoQ % / YoY %).
const g = (a, b) => (b ? r1((a / b - 1) * 100) : null);
const ops = {
  verticals: [
    [`Chemicals revenue (₹${n0(act.chemRev)} cr)`, g(act.chemRev, q1.chemRev), g(act.chemRev, y.chemRev)],
    [`Chemicals segment result (₹${act.chemEbit} cr)`, g(act.chemEbit, q1.chemEbit), g(act.chemEbit, y.chemEbit)],
    [`Fertilisers revenue (₹${n0(act.fertRev)} cr)`, g(act.fertRev, q1.fertRev), g(act.fertRev, y.fertRev)],
    ['Others ((n)Code) revenue (₹25 cr)', g(25, 20), g(25, 25)],
  ],
  geos: [
    ['Revenue, consolidated', g(act.rev, q1.rev), g(act.rev, y.rev)],
    ['EBITDA, consolidated', g(act.ebitda, q1.ebitda), g(act.ebitda, y.ebitda)],
    ['PBT, consolidated (₹241 cr)', g(241, 416), g(241, 230)],
    ['PAT, consolidated', g(act.pat, q1.pat), g(act.pat, y.pat)],
  ],
  verticalsHead: 'Segment (Q2FY27)', geosHead: 'Profit and loss (Q2FY27)', cols: ['QoQ (%)', 'YoY (%)'],
  kpis: [
    ['TDI price (₹ \'000/t, deck)', '268', '255', 'TDI − toluene spread ~155 vs 167: toluene rose to ~113 from 88. Call: Q2 average ~₹2,85,000/t, ₹3,10,000 in the last week of September'],
    ['Acetic acid price (₹ \'000/t, deck)', '73', '63', 'Spread over methanol 21 vs 12. TDI, acetic acid and ethyl acetate plants shut ~30-35 days in July (cash loss)'],
    ['Aniline price (₹ \'000/t, deck)', '162', '169', 'Spread over benzene flat at 72. Call: ~₹2,38,000/t at quarter-end'],
    ['Production (t): ammonia / TGU / TDI', '1,78,000 / 44,900 / 8,700', '1,73,000 / 74,800 / 12,800', 'WNA 1,14,000 t, AN melt 41,000 t, CNA 41,000 t (call)'],
    ['Inventory change (₹ cr)', '(236)', '+297', 'Cumulative ₹533 cr swing (CFO): Q2 sold stock built in Q1, flattering Q2 volumes'],
    ['Net one-offs in Q2 (₹ cr)', '~(75)', '–', 'Wage-settlement provision (₹33 cr QoQ in staff cost, ongoing), freight claims, net of the ₹61 cr energy-norm arrears'],
    ['Cash, deposits and investments (₹ cr)', '~3,900', '~5,200 (Mar-26)', 'Working capital up on subsidy receivables (energy-price lag); H1 capex ~₹500 cr; FY26 dividend ~₹310 cr paid'],
    ['Borrowings (₹ cr)', '109', 'nil (Mar-26)', 'Net worth ₹9,183 cr (Sep-26)'],
  ],
  src: [SRC.call, SRC.ppt],
};

const quotes = [
  ['D.V. Parikh, ED & CFO', 'The realization in three key products--weak nitric acid (WNA), technical grade urea, and ammonium nitrate melt--four products have been substantially hit, which is predominantly the reason for the impact on the margins.', 'call'],
  ['D.V. Parikh, ED & CFO', 'The net impact of one-timers is around INR 75 crores ... It consists of various things like energy norm, freight claims, this wage settlement.', 'call'],
  ['D.V. Parikh, ED & CFO', 'Basically, these are competitive forces ... except one or two products, we do our pricing based on import parity.', 'call'],
  ['Tejash Shah, GM (marketing)', 'No doubt with the Chinese imports, we are facing fierce competition. ... Wanhua has commissioned 360 kt new plant.', 'call'],
  ['Tejash Shah, GM (marketing)', 'As far as the market is concerned, the Q3 is going on well.', 'call'],
  ['D.V. Parikh, ED & CFO', 'In case of only one project, we have a delay of three months, but the recouping plan is already discussed with the lump sum turnkey contractor.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const segM = (S, k) => S[k].adjEbitda.map((v, i) => r1(v / S[k].revenue[i] * 100));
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
    ['Chemicals revenue (₹ \'00 cr)', oseg.chem.revenue.map(v => r1(v / 100)), F.seg.chem.revenue.map(v => r1(v / 100))],
    ['Chemicals segment margin (%)', segM(oseg, 'chem'), segM(F.seg, 'chem')],
    ['Fertilisers revenue (₹ \'00 cr)', oseg.fert.revenue.map(v => r1(v / 100)), F.seg.fert.revenue.map(v => r1(v / 100))],
    ['Fertiliser segment margin (%)', segM(oseg, 'fert'), segM(F.seg, 'fert')],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const ch = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'GNFC', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-02', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `The war premium is leaking out: chemicals margin falls to 11% from 27%. EPS cut ${Math.round(Math.min(...[0, 1, 2].map(i => -ch(i))))}-${Math.round(Math.max(...[0, 1, 2].map(i => -ch(i))))}%, SELL retained`,
  verdict: `Revenue beat on inventory liquidation, but EBITDA missed our path by ${Math.round((1 - act.ebitda / est.ebitda) * 100)}%. We cut FY27-29E EPS by ${Math.abs(ch(2))}-${Math.abs(ch(0))}% and the target by ${Math.round((1 - V.tp / prev.tp) * 100)}% to ₹${n0(V.tp)}; even after the 9% fall on 3-Nov to ₹${n0(M.price.last)}, the stock is ${Math.abs(Math.round(V.upside))}% above our target: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+41% YoY, +24% QoQ) beat our ₹${n0(est.rev)} cr: chemicals ₹${n0(act.chemRev)} cr and fertilisers ₹${n0(act.fertRev)} cr, helped by selling down stock (inventory fell ₹236 cr in Q2 after a ₹297 cr build in Q1: a ₹533 cr swing, CFO). Volumes up, realisations down.`,
    `EBITDA ₹${act.ebitda} cr (7.1% margin) vs our ₹${n0(est.ebitda)} cr and Q1's ₹393 cr. Chemicals segment result fell to ₹177 cr (10.9%) from ₹425 cr (27.1%): realisations in WNA, TGU and AN melt were "substantially hit", coal costs rose and a wage-settlement provision started. Net one-offs ~₹75 cr (call).`,
    `PAT ₹${act.pat} cr (+8% YoY, -38% QoQ), ${Math.round((1 - act.pat / est.pat) * 100)}% below our path; other income ₹128 cr (incl. annual dividends) cushioned it. Fertilisers lost ₹38 cr even with the ₹61 cr urea energy-norm arrears (~₹99 cr before them, on higher fixed costs) vs our +₹${n0(est.fertEbit)} cr.`,
    'What changed: Q2 shows how quickly the war premium can leave GNFC\'s nitrogen chemicals at import parity; Wanhua\'s new 360 kt TDI plant and an ongoing wage step-up cap the recovery. We cut the chemicals margin by 150-350 bp a year; the 7.5x Sep-28E P/E is unchanged.',
  ],
  results, ops, quotes,
  keyFinNote: 'EBITDA = Screener operating profit, before other income (treasury interest, dividends, the ASGP grant); FY27E includes the ₹61 cr urea energy-norm arrears.',
  view: [
    'The initiation\'s SELL rested on the Q1 margin being a war-time peak that would not last. Q2 confirms it faster than we expected: with TDI still near ₹2.85 lakh/t, the chemicals segment margin fell to 11% as nitrogen products (WNA, AN melt, TGU), priced at import parity, lost realisation, coal costs rose and wage-settlement provisions began. The marketing head said Q3 "is going on well", but management gave no current prices and calls short-term predictions "hazardous guesses"; we do not bank on a rebound.',
    `Revenue: we raise FY27E revenue to ₹${n0(F.sales[0])} cr (was ₹${n0(old.sales[0])} cr): H1 was ₹5,011 cr, and we assume chemicals at ~₹1,450 cr and fertilisers at ~₹800 cr a quarter in H2. FY28E revenue is ${Math.round((F.sales[1] / old.sales[1] - 1) * 100)}% higher, all from the larger fertiliser base (pass-through, no margin); chemicals go back to ~₹5,200 cr at mid-cycle prices in a year with the April-2027 Bharuch shutdown, as at initiation. The H1 beat is volume and inventory, not price.`,
    `Margins: chemicals segment margin to 16.0% in FY27E (was 19.5%; H2 ~13%), 14.5% in FY28E (was 16%) and 15.5% in FY29E (was 17%). Wage costs are a permanent step, the captive coal plant saves steam cost but grid power is cheaper than captive power at current coal prices, and new Chinese TDI capacity limits pricing. Fertiliser loss unchanged at ~5% of revenue; a urea fixed-cost revision (now with NITI Aayog) would be upside. EPS falls to ₹${ne[0].toFixed(1)} / ₹${ne[1].toFixed(1)} / ₹${ne[2].toFixed(1)} for FY27-29E.`,
    `Balance sheet: cash, deposits and investments fell to ~₹3,900 cr (CFO) from ~₹5,200 cr in March: working capital rose ~₹390 cr (subsidy receivables lag energy prices), H1 capex was ~₹500 cr and the ~₹310 cr dividend was paid. Our model ends FY27E with ₹${n0(F.treasury[0])} cr of treasury because it assumes the receivables unwind as energy prices settle. If they do not, FY28E other income is ~₹25 cr too high (~3% of EPS, ~₹10 a share on the target).`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, plus treasury`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and multiple (7.5x Sep-28E EPS: GNFC's 8.0x median forward P/E since Apr-2021 ex-trough years, less the ~7% peer de-rating) and roll nothing forward. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 3-Nov-2026 close of ₹${n0(M.price.last)}. The stock fell 9% on 3-Nov (from ₹511) and is 23% below our initiation price; it still trades at ~${r1(M.price.last / ne[1])}x FY28E EPS. The DCF stays well above the P/E value because it gives full credit to the treasury and a 12% long-run margin.`,
    scen: [['Bear', SC.bear.tp, '6x: war premium gone, chemicals margin back to the FY24-25 trough (~11%)'], ['Base', V.tp, '7.5x Sep-28E'], ['Bull', SC.bull.tp, '10x: tight TDI/AN market into FY28, WNA-III/AN-II earn as planned, urea fixed-cost revision']],
  },
  risks: [
    'Upside: escalation in the Middle East re-tightens TDI, AN and acetic acid; Chinese supply discipline (export curbs, rebates).',
    'Upside: urea fixed-cost revision (NITI Aayog review) or higher Rabi NBS rates turn fertilisers profitable.',
    'Upside: a sharp fall in coal and gas costs, or the CCPP\'s full benefit once grid power is costlier than captive.',
    'Downside: further realisation erosion from imports, Wanhua\'s 360 kt TDI plant, ongoing wage accruals.',
    'Treasury and capital allocation: higher working capital; a large BPA/polyols decision (~₹7,000-8,000 cr) would change the cash story.',
  ],
  estimates,
  asOfNote: 'Written with information public by 3-Nov-2026: the 2-Nov-2026 results and investor presentation, the 3-Nov-2026 earnings call (held at 16:00 IST, after the close; transcript filed 6-Nov-2026), results-day news, and the 3-Nov-2026 closing price (Screener.in daily series). No sell-side consensus was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`GNFC Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${[0, 1, 2].map(ch)}`);

// Voltas Q2FY27 results update (dated 9-Nov-2026, the first full trading day after the 6-Nov-2026 results; Sunday
// 8-Nov was the one-hour Muhurat session). Writes data/raw/VOLTAS/research/updates/Q2FY27.json, read by public/update.html.
// New estimates/target/scenarios come from data/models/VOLTAS.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js VOLTAS && node tools/authoring/VOLTAS.update-Q2FY27.js && node src/model.js VOLTAS
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'VOLTAS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'VOLTAS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const SEG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8')).quarterly;
const DATE = '2026-11-09';
if (M.meta.asOf !== DATE) throw new Error(`VOLTAS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const q = k => SEG.find(s => s.q === k);

const SRC = {
  pr: { t: 'Voltas, Analysis of results Q2FY27 (press release), filed with BSE/NSE 6-Nov-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/d5950f53-7289-4046-af51-8562b56f68d8.pdf' },
  call: { t: 'Voltas Q2FY27 earnings call, 6-Nov-2026 18:30 IST (transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/770b03bf-b8c4-4922-8236-36f8e774247a.pdf' },
  fr: { t: 'Voltas Q2FY27 financial results and segment note (6-Nov-2026), as reported by Multibagg (6-Nov-2026)', url: 'https://www.multibagg.ai/market-pulse/articles/voltas-q2-profit-disclosed-income-announcement-cmw4wuk5a004zxk2ree6o2e3f' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA after the JV loss) and daily closes', url: 'https://www.screener.in/company/VOLTAS/consolidated/' },
};

// GAM's implied Q2 estimate. The initiation gave full-year segment drivers (UCP +23%, margin 5.5%; EMPS -3%, 6.0%;
// EPS +10%, 25.5%) with Q1 already reported. Revenue: each segment's remaining nine months grow at the rate that
// completes the year, applied to Q2FY26. Margin: Q2FY26 margin plus the full-year change in margin (FY27E vs FY26).
// EBITDA = segment results less a quarter of the FY27E reconciling line (Rs210 cr: other income - depreciation +
// JV loss - unallocable income); PBT adds a quarter of FY27E other income less depreciation and interest; tax 25.5%
// on PBT before the JV loss (a quarter of Rs125 cr). Shares 33.1 cr.
const FY26 = ['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26'].map(q);
const segEst = (k, base, g, mNew) => {
  const fy = base * (1 + g / 100), q1 = q('Q1FY27')[k + 'Rev'], rest = FY26.slice(1).reduce((s, x) => s + x[k + 'Rev'], 0);
  const m26 = FY26.reduce((s, x) => s + x[k + 'Ebit'], 0) / FY26.reduce((s, x) => s + x[k + 'Rev'], 0) * 100;
  const rev = q('Q2FY26')[k + 'Rev'] * (fy - q1) / rest, m = q('Q2FY26')[k + 'Margin'] + (mNew - m26);
  return { rev, m, ebit: rev * m / 100 };
};
const eU = segEst('ucp', 9500.6, 23, 5.5), eM = segEst('emps', 4052.5, -3, 6.0), eE = segEst('eps', 599.4, 10, 25.5);
const eO = q('Q2FY26').othRev * (91.9 * 1.05 - q('Q1FY27').othRev) / FY26.slice(1).reduce((s, x) => s + x.othRev, 0);
const est = { rev: eU.rev + eM.rev + eE.rev + eO, seg: eU.ebit + eM.ebit + eE.ebit };
est.ebitda = est.seg - 210.2 / 4;
est.pbt = est.ebitda + 239 / 4 - 93.8 / 4 - 80 / 4;
est.pat = est.pbt - 0.255 * (est.pbt + 125 / 4); est.eps = est.pat / sh;

// Actuals: company filing (via Multibagg/press release) and Screener (revenue incl. other operating income, EBITDA).
const act = { rev: 2707, ebitda: 87, pbt: 82.93, pat: 47.71, ucpRev: 1566.79, ucpEbit: 19.74, empsRev: 816.39, empsEbit: 74.75, epsRev: 185.39, epsEbit: 52.85 };
act.eps = act.pat / sh; act.seg = act.ucpEbit + act.empsEbit + act.epsEbit; act.segX = act.seg - 63.04 - 25;
const y = { rev: 2347, ebitda: 34, pbt: 54.12, pat: 31.5, ...(o => ({ ucpRev: o.ucpRev, ucpEbit: o.ucpEbit, empsRev: o.empsRev, empsEbit: o.empsEbit, epsRev: o.epsRev, epsEbit: o.epsEbit }))(q('Q2FY26')) };
const p = { rev: 4674, ebitda: 228, pbt: 285.46, pat: 212.76, ...(o => ({ ucpRev: o.ucpRev, ucpEbit: o.ucpEbit, empsRev: o.empsRev, empsEbit: o.empsEbit, epsRev: o.epsRev, epsEbit: o.epsEbit }))(q('Q1FY27')) };
y.eps = y.pat / sh; p.eps = p.pat / sh; y.seg = y.ucpEbit + y.empsEbit + y.epsEbit; p.seg = p.ucpEbit + p.empsEbit + p.epsEbit;
const mg = (o, a, b) => o[a] / o[b] * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: y.rev, q: p.rev, f: 'n0' },
    { k: 'UCP revenue (₹ cr)', a: act.ucpRev, e: eU.rev, c: null, y: y.ucpRev, q: p.ucpRev, f: 'n0' },
    { k: 'UCP EBIT margin (%)', a: mg(act, 'ucpEbit', 'ucpRev'), e: eU.m, c: null, y: mg(y, 'ucpEbit', 'ucpRev'), q: mg(p, 'ucpEbit', 'ucpRev'), f: 'pct', bp: true, note: 'Includes ~₹25 cr PLI' },
    { k: 'EMPS revenue (₹ cr)', a: act.empsRev, e: eM.rev, c: null, y: y.empsRev, q: p.empsRev, f: 'n0' },
    { k: 'EMPS EBIT margin (%)', a: mg(act, 'empsEbit', 'empsRev'), e: eM.m, c: null, y: mg(y, 'empsEbit', 'empsRev'), q: mg(p, 'empsEbit', 'empsRev'), f: 'pct', bp: true },
    { k: 'Eng. Products revenue (₹ cr)', a: act.epsRev, e: eE.rev, c: null, y: y.epsRev, q: p.epsRev, f: 'n0' },
    { k: 'Segment results (₹ cr)', a: act.seg, e: est.seg, c: null, y: y.seg, q: p.seg, f: 'n0' },
    { k: '  ex one-offs (₹ cr)', a: act.segX, e: est.seg, c: null, y: y.seg, q: p.seg, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: y.ebitda, q: p.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: act.ebitda / act.rev * 100, e: est.ebitda / est.rev * 100, c: null, y: y.ebitda / y.rev * 100, q: p.ebitda / p.rev * 100, f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: y.pbt, q: p.pbt, f: 'n0' },
    { k: 'PAT, owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: p.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: p.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarter implied by the initiation's full-year segment drivers: Q2FY26 revenue x the growth that completes FY27E after Q1, and Q2FY26 margin plus the FY27E change in margin (UCP ${r1(eU.m)}%, EMPS ${r1(eM.m)}%). One-offs (company notes): ₹63.0 cr write-back of the Qatar (Sidra) provision in EMPS and ₹25 cr PLI income in UCP, of which ~₹20 cr relates to FY26 and Q1FY27. No reliable pre-results consensus found. EBITDA on Screener's basis (after the Voltbek JV loss); revenue includes ₹139 cr other operating income.`,
  src: [SRC.fr, SRC.pr, SRC.scr],
};

const ops = {
  verticals: [['Unitary Cooling Products', r1((act.ucpRev / p.ucpRev - 1) * 100), r1((act.ucpRev / y.ucpRev - 1) * 100)], ['Electro-Mechanical Projects', r1((act.empsRev / p.empsRev - 1) * 100), r1((act.empsRev / y.empsRev - 1) * 100)], ['Engineering Products & Services', r1((act.epsRev / p.epsRev - 1) * 100), r1((act.epsRev / y.epsRev - 1) * 100)], ['Revenue (total)', r1((act.rev / p.rev - 1) * 100), r1((act.rev / y.rev - 1) * 100)]],
  geos: [['Room AC volume', null, 32], ['UCP revenue, H1FY27', null, r1(((act.ucpRev + p.ucpRev) / (y.ucpRev + q('Q1FY26').ucpRev) - 1) * 100)], ['EMPS revenue, H1FY27', null, r1(((act.empsRev + p.empsRev) / (y.empsRev + q('Q1FY26').empsRev) - 1) * 100)], ['PAT, H1FY27', null, r1((260.47 / 172.11 - 1) * 100)]],
  kpis: [
    ['RAC market share, YTD (%)', '17.4', '17.3 (YTD Jun)', '+1.5 pt YoY; lead over No. 2 4.2 pt (1.2 pt a year ago)'],
    ['UCP segment result (₹ cr)', n0(act.ucpEbit), n0(p.ucpEbit), 'Q2FY26 loss ₹45.8 cr; ~₹25 cr PLI inside Q2 (≈ break-even without it)'],
    ['EMPS segment result (₹ cr)', n0(act.empsEbit), n0(p.empsEbit), 'Includes ₹63.0 cr Qatar write-back: underlying ~1.4%'],
    ['EMPS order book (₹ cr)', '>6,800', '6,345', 'Domestic: industrial, electronics, metro, data centres'],
    ['RAC cost inflation vs price', '18% / 14%', '', 'Further 5-7% taken from October; management says it now covers inflation'],
    ['Channel inventory (weeks)', '~3', '~4', 'Last year 4-6 weeks at Sep-end'],
    ['Voltbek market share, YTD (%)', '8.8 WM / 7.0 Ref', '', 'Highest-ever Q2 sales; EBITDA break-even now "sometime by next financial year"'],
    ['MD succession', 'Jayant Balan', '', 'Succeeds Mukundan Menon on 25-May-2027'],
  ],
  src: [SRC.pr, SRC.call, SRC.fr],
};

const quotes = [
  ['Mukundan Menon, MD', 'This kind of volatility we have never seen in the last many years where during the season, starting from February, going right up to July, August, things have gone so completely haywire.', 'call'],
  ['K.V. Sridhar, CFO', 'Totally, I think our 18% cost inflation has happened. Price increase passed on is around 14%. We have also announced further 5-7% price increase.', 'call'],
  ['Mukundan Menon, MD', 'Going forward with this price increase, I think that gap of 3%, 4% which we probably had eroded will get corrected.', 'call'],
  ['Mukundan Menon, MD', 'We are a little less, I would say, besotted with that percentage gross margin ... it\'s market share and quantum GM will be our focus.', 'call'],
  ['K.V. Sridhar, CFO', 'On a longer-term basis, the expectation is that the margins will be closer to anywhere between 4%-6%. That is a sustainable percentage.', 'call'],
  ['Mukundan Menon, MD', 'What has happened in the last six months has certainly put us back. Our idea is to get an EBITDA break-even sometime by next financial year.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(x => x / sh), ne = F.pat.map(x => x / sh);
const segA = k => A.segments.find(s => s.key === k);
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
    ['UCP revenue growth (%)', [23, 14, 12], segA('ucp').growth],
    ['UCP EBIT margin (%)', [5.5, 6.5, 7.0], segA('ucp').marginPct],
    ['EMPS revenue growth (%)', [-3, 10, 10], segA('emps').growth],
    ['EMPS EBIT margin (%)', [6.0, 6.5, 6.5], segA('emps').marginPct],
    ['JV (Voltbek) share (₹ cr)', [-125, -95, -65], A.jvShare],
  ],
};
const chg = i => r1((ne[i] / oe[i] - 1) * 100);

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'VOLTAS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-06', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Volume and share keep coming; cost inflation ate the room-AC margin. EPS cut 5-9%, BUY retained',
  verdict: `Beat on revenue, miss on underlying profit: PAT of ₹${n0(act.pat)} cr needed ₹88 cr of one-offs. We cut FY27-29E EPS by ${Math.abs(chg(2))}-${Math.abs(chg(0))}% and the target by ${Math.abs(r1((V.tp / prev.tp - 1) * 100))}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${r1((act.rev / y.rev - 1) * 100)}% YoY), ${r1((act.rev / est.rev - 1) * 100)}% above our path: UCP +29% (RAC volume +32%, share 17.4% YTD, lead over No. 2 up to 4.2 pt) and Engineering Products +33% offset EMPS (−15.5%, Middle East still slow).`,
    `Profit quality is poor. UCP earned ₹${n0(act.ucpEbit)} cr (1.3%), including ~₹25 cr PLI (₹20 cr for earlier periods); EMPS's ₹${n0(act.empsEbit)} cr includes a ₹63 cr Qatar write-back. Ex these, segment results were ₹${n0(act.segX)} cr vs our ₹${n0(est.seg)} cr and ₹${n0(y.seg)} cr a year ago. PAT ₹${n0(act.pat)} cr (+51% YoY) vs our ₹${n0(est.pat)} cr.`,
    'Cause: ~18% RAC cost inflation (rupee, freight 2x, copper, plastics) against ~14% price passed on, with season prices locked with large trade partners. A further 5-7% from October "covers the cost increase" (MD); channel inventory ~3 weeks, and an El Niño summer is expected.',
    `What changed: UCP margin FY27E 5.5% → ${segA('ucp').marginPct[0]}%, EMPS FY27E growth −3% → ${segA('emps').growth[0]}% and FY28-29E margin 6.5% → ${segA('emps').marginPct[1]}% (management's 4-6%), Voltbek break-even pushed to FY28. P/E multiple (51.5x Sep-28E) unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that Voltas keeps winning share in room ACs while margins rebuild slowly. The share half is better than we assumed: RAC volume +32% on top of +44% in Q1, the lead over the No. 2 brand widened from 1.2 to 4.2 points, and channel inventory is lean. The margin half is worse: a cost shock during a season when prices were locked left UCP at roughly break-even before PLI, and management says plainly it prefers share and absolute gross margin to percentage margin.',
    `We now model UCP at ${segA('ucp').marginPct.join('% / ')}% for FY27-29E (was 5.5% / 6.5% / 7.0%): H2 ~5.4%, above H2FY26 (4.6%) as the October price round lands, but the 7% aspiration slips beyond FY29E. UCP growth rises to ${segA('ucp').growth[0]}% for FY27E (H1 +31%). EMPS revenue −6% in FY27E (H1 −21%; order book >₹6,800 cr supports +10% from FY28E) and margins at the middle of management's 4-6% range after FY27E. Engineering Products +17%. Voltbek losses ₹${-A.jvShare[0]} / ${-A.jvShare[1]} / ${-A.jvShare[2]} cr.`,
    `Net: FY27E EPS ₹${r1(ne[0])} (was ₹${r1(oe[0])}), FY28E ₹${r1(ne[1])} (₹${r1(oe[1])}), FY29E ₹${r1(ne[2])} (₹${r1(oe[2])}). FY27E revenue rises (UCP volume, one-offs in other operating income) while EBITDA falls ${Math.abs(r1((F.ebitda[0] / old.ebitda[0] - 1) * 100))}%.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (51.5x P/E on Sep-28E EPS, derived at initiation from Voltas's own forward P/E history and the appliance sector's move) and roll nothing forward: the quarter changed earnings, not the evidence on the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 9-Nov-2026 close of ₹${n0(M.price.last)}. The stock closed at ₹1,099 on 6-Nov, fell to ₹1,056.5 in the 8-Nov Muhurat session and recovered to ₹1,090 on 9-Nov. The DCF (₹${n0(dcf.value)}) remains far below the price: the multiple assumes margins recover, which this quarter has delayed.`,
    scen: [['Bear', SC.bear.tp, '31.5x: cost inflation persists, UCP margin ~5%, EMPS losses return'], ['Base', V.tp, '51.5x Sep-28E'], ['Bull', SC.bull.tp, '68x: hot 2027 summer, UCP margin back towards 7-8%, Voltbek breaks even']],
  },
  risks: [
    'Commodity and rupee: a further cost rise before the next season, with prices again locked with large trade partners.',
    'Share-first pricing: management prefers absolute gross margin to percentage margin; competitors (LG, Daikin, Lloyd, Blue Star, Chinese-owned brands) may not follow price increases.',
    'Weather: the FY28E numbers need a normal-to-hot 2027 summer; a cool or early monsoon repeats FY26.',
    'EMPS: Middle East delays and international project losses; underlying margin was ~1.4% in Q2.',
    'Voltbek losses and the Atomberg compressor JV call on cash; MD transition in May-2027.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 9-Nov-2026: the 6-Nov-2026 results, segment note and press release, the earnings call held on 6-Nov-2026, results-day reports, and the 9-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`VOLTAS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} vs ${act.rev}, seg ${Math.round(est.seg)} vs ${Math.round(act.seg)} (ex ${Math.round(act.segX)}), EBITDA ${Math.round(est.ebitda)} vs ${act.ebitda}, PAT ${Math.round(est.pat)} vs ${act.pat}; EPS chg ${[0, 1, 2].map(chg)}`);

// Premier Energies Q2FY27 results update (dated 5-Nov-2026: results and presentation filed on the evening of
// 4-Nov-2026; earnings call on the morning of 5-Nov-2026).
// Writes data/raw/PREMIERENE/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/PREMIERENE.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js PREMIERENE && node tools/authoring/PREMIERENE.update-Q2FY27.js && node src/model.js PREMIERENE
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PREMIERENE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PREMIERENE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`PREMIERENE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the close on 5-Nov-2026).
const SRC = {
  ppt: { t: 'Premier Energies Q2 FY27 results presentation (consolidated P&L, production, order book), filed with BSE/NSE 4-Nov-2026', url: 'https://www.premierenergies.com/investors' },
  call: { t: 'Premier Energies Q2FY27 earnings call, 5-Nov-2026 (hosted by ICICI Securities; transcript filed with BSE/NSE 11-Nov-2026)', url: 'https://www.premierenergies.com/investors' },
  scr: { t: 'Screener.in quarterly results (consolidated; operating profit = EBITDA before other income) and daily price series (5-Nov-2026 close ₹882.50)', url: 'https://www.screener.in/company/PREMIERENE/consolidated/' },
};

// Q2FY27 actual vs the quarter implied by the initiation. The initiation's business lines (assumptions
// businessLines._modulesWhy, _cellsWhy) had FY27E revenue of ₹12,000 cr with the Seetharampur module plant ramping
// from Jul-2026 and the new 7 GW cell line only from Q3. GAM's Q2 estimate = cells ₹600 cr (a quarter of FY27E
// external cell sales), modules ₹2,100 cr (~1.15 GW at ~₹18.3/Wp), Transcon ₹140 cr, EPC/other ₹60 cr = ₹2,900 cr;
// operating EBITDA margin 28.5% (Q1 29.0%, FY27E 28.0% with the new line's start-up costs in H2); a quarter of FY27E
// other income (₹160 cr) and finance cost (₹260 cr); depreciation ₹134 cr (FY27E ₹720 cr less Q1 ₹96 cr and
// ~₹245 cr a quarter in H2); tax plus minorities 25.5% of PBT (owners' PAT). Owners' PAT for actuals = EPS × model shares.
const est = { rev: 2900, oi: 160 / 4, int: 260 / 4, dep: 134 };
est.ebitda = est.rev * 0.285; est.pbt = est.ebitda + est.oi - est.int - est.dep; est.pat = est.pbt * 0.745; est.eps = est.pat / sh;
const act = { rev: 2631.9, ebitda: 735.8, oi: 24.2, int: 42.2, dep: 116.6, pbt: 601.3, eps: 10.09 }; act.pat = act.eps * sh;
const q1 = { rev: 2462.6, ebitda: 714.4, oi: 45.0, int: 43.9, dep: 95.6, pbt: 620.4, eps: 10.20 }; q1.pat = q1.eps * sh;
const ly = { rev: 1836.9, ebitda: 560.9, oi: 84.5, int: 32.5, dep: 145.7, pbt: 467.2, eps: 7.80 }; ly.pat = ly.eps * sh;
const mg = x => x.ebitda / x.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Operating EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: ly.int, q: q1.int, f: 'n0' },
    { k: 'Depreciation (₹ cr)', a: act.dep, e: est.dep, c: null, y: ly.dep, q: q1.dep, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0', note: 'Reported PAT incl. minorities ₹462 cr' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarter implied by the initiation: revenue ₹2,900 cr (cells ₹600 cr, modules ₹2,100 cr, Transcon ₹140 cr, other ₹60 cr), operating EBITDA margin 28.5%, a quarter of FY27E other income and finance cost, depreciation ₹134 cr, tax plus minorities 25.5% of PBT. No numeric pre-results consensus was found. Owners' PAT = EPS × ${r1(sh)} cr shares. Transcon (51%) consolidated from 3-Apr-2026, so YoY growth includes it (₹122 cr in Q2).`,
  src: [SRC.ppt, SRC.scr],
};

const ops = { // the page's two small tables are headed "Industry vertical / Geography" and "QoQ / YoY": here revenue mix and volumes
  verticals: [
    ['Modules (~₹2,030 cr, 77% of revenue)', pc(2027, 1748), pc(2027, 1378)],
    ['Cells sold outside (~₹475 cr, 18%)', pc(474, 591), pc(474, 441)],
    ['Transformers, Transcon (₹122 cr, ~5%)', pc(122, 106), null],
    ['Exports (~1% of revenue)', null, null],
    ['Solar business EBITDA margin 29.3%', null, null],
  ],
  geos: [
    ['Module production (1,199 MW)', pc(1199, 844), pc(1199, 507)],
    ['Cell production (916 MW)', pc(916, 953), pc(916, 961)],
    ['Transformer production (761 MVA)', null, null],
    ['Order book (₹16,590 cr)', pc(16590, 15000), null],
    ['Order book (10,729 MW)', null, null],
  ],
  kpis: [
    ['Cell utilisation, effective (%)', '99', '92', 'Record; 7 GW TOPCon line commissioned, commercial output from late Nov-2026'],
    ['Module utilisation, effective (%)', '55', '63', 'Q2 includes the new Seetharampur plant (Q1 excluded it)'],
    ['New orders, cells and modules (₹ cr)', '~4,220', '', 'Order book 48% cells, 48% modules; 99% domestic; 25-30% non-DCR'],
    ['Transcon revenue / EBITDA margin', '₹122 cr / ~15%', '₹106 cr / 24%', 'Normalised margin ~15% (management); order book ₹330-340 cr'],
    ['Net debt (₹ cr)', '1,911', '1,642', 'Total debt / equity 0.72'],
    ['Net working capital (days)', '113 (H1)', '77 (FY26)', 'Raw-material buffer for the ramp and war-related shipping delays'],
    ['CFO / PAT, H1FY27 (x)', '0.72', '', 'Inventory build; to normalise "latest by March quarter" (management)'],
    ['FY27 capex (₹ cr)', '~2,400', '5,100 (our est.)', '~₹700 cr in H2; ingot-wafers Dec-2027, BESS Jul-2027'],
    ['DCR module price (₹/Wp)', '21.5-22', '', 'Retail 23-24, KUSUM-C/C&I ~21.5, IPP ~20; non-DCR 12.75-13'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Chiranjeev Saluja, MD', 'Our 7 GW TOPCon cell line has been commissioned. Trial runs are currently underway, and commercial production is expected to start later this month.', 'call'],
  ['Chiranjeev Saluja, MD', 'As new capacity ramp up over the next few quarters, we expect a major step up in financial performance of the company.', 'call'],
  ['Management, Q&A', 'The orders have been won at the prevailing current price environment. And we are hopeful that we will be able to maintain margins subject to cost environment volatility.', 'call'],
  ['Chiranjeev Saluja, MD', 'When you talk of non-DCR business, it is, of course, in the single-digit kind of EBITDA margins.', 'call'],
  ['Management, Q&A', 'The capex for the next two quarters should be moderated, I would say, to about INR700 crores territory, which means the total capex for the financial year should be around INR2,400 crores.', 'call'],
  ['Vinay Rustagi, Chief Business Officer', 'I would say this is temporary in nature. As these new plants stabilize, revenue starts coming into the numbers, you will see the numbers fall back to the normal scenario.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const o = init.estimates, oe = o.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: o.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: o.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: o.ebitda.map((v, i) => v / o.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: o.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Revenue growth (%)', [53.37, 45.83, 12.29], [46.34, 51.09, 13.58]],
    ['Cells sold outside (₹ thousand cr)', [2.5, 2.4, 2.0], [2.25, 2.4, 2.0]],
    ['Modules (₹ thousand cr)', [8.7, 13.0, 13.8], [8.45, 13.0, 13.8]],
    ['New businesses (₹ thousand cr)', [0.25, 1.1, 2.5], [0.2, 0.9, 2.5]],
    ['Capex (₹ thousand cr)', [5.1, 3.9, 2.0], [2.4, 5.0, 2.5]],
    ['Depreciation (₹ thousand cr)', [0.72, 1.33, 1.73], F.dep.map(v => Math.round(v / 10) / 100)],
    ['Finance cost (₹ thousand cr)', [0.26, 0.38, 0.4], [0.2, 0.33, 0.37]],
  ],
};

const S = V.sotp, ev = S.parts[0], nc = S.parts[1], mi = S.parts[2];
const fzp = (() => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'PREMIERENE.json'), 'utf8')).forecast.dcf.sotp.parts; } catch (e) { return null; } })();
const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const epsChg = ne.map((v, i) => r1((v / oe[i] - 1) * 100)), tpChg = r1((V.tp / prev.tp - 1) * 100);
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'PREMIERENE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Cells go in-house, revenue lags our path; 7 GW line starts this month and capex halves. Target ₹${n0(V.tp)}, ${rating} retained`,
  verdict: `A miss on our path: revenue ₹${n0(act.rev)} cr was ${Math.abs(pc(act.rev, est.rev))}% and operating EBITDA ₹${n0(act.ebitda)} cr ${Math.abs(pc(act.ebitda, est.ebitda))}% below our implied quarter, owners' PAT ₹${n0(act.pat)} cr ${Math.abs(pc(act.pat, est.pat))}% below. We cut FY27E EBITDA ${Math.abs(pc(F.ebitda[0], o.ebitda[0]))}% but FY27-29E EPS moves only ${epsChg[0]}% / +${epsChg[1]}% / +${epsChg[2]}% on lower depreciation and interest; lower capex lifts the target ${tpChg}% to ₹${n0(V.tp)}. At ₹${n0(M.price.last)} the upside is ${Math.round(V.upside)}%: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${pc(act.rev, ly.rev)}% YoY incl. Transcon, +${pc(act.rev, q1.rev)}% QoQ) against our ₹${n0(est.rev)} cr. Module output rose 42% QoQ to 1,199 MW as Seetharampur ramped, but cells sold outside fell to ~18% of revenue (24% in Q1) as more cells went into Premier's own DCR modules: volume moved inside the group rather than to the top line.`,
    `Operating EBITDA margin ${r1(mg(act))}% (our ${r1(mg(est))}%; Q1 ${r1(mg(q1))}%): solar 29.3%, Transcon ~15% (24% in Q1 on a one-off metal-price gain). Owners' PAT ₹${n0(act.pat)} cr (+${pc(act.pat, ly.pat)}% YoY, ${pc(act.pat, q1.pat)}% QoQ) also carried lower other income (₹24 cr) and higher depreciation (₹117 cr).`,
    'Order book ₹16,590 cr (10.7 GW) after ~₹4,220 cr of new orders; cell plants ran at a record 99%. Working capital is the soft spot: net working capital 113 days in H1 (77 in FY26), CFO/PAT 0.72 and net debt up to ₹1,911 cr on a raw-material build for the ramp.',
    `What changed: the 7 GW TOPCon line is commissioned (commercial output late November, ALMM inspection pending), FY27 capex is ~₹2,400 cr not ₹5,100 cr (wafers and BESS slip into FY28), and FY27 depreciation is guided at ~₹600 cr. FY27E revenue ${pc(F.sales[0], o.sales[0])}%, margins unchanged; method and 11.5x EV/EBITDA unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that Premier\'s integrated cell-to-module position earns a DCR premium that outlasts the next 18-24 months of capacity additions, and that the 7 GW TOPCon line would double cell output from H2FY27. Q2 neither proves nor breaks that. Margins held near 28-29% in solar, cells ran flat out and the new line is commissioned on time. The shortfall against our path is a mix effect: cells that we expected to sell outside went into DCR modules, and the module plants (55% utilisation) were not yet full enough to make up the difference.',
    `We trim FY27E revenue to ₹${n0(F.sales[0])} cr (${pc(F.sales[0], o.sales[0])}%): H2 needs ~₹3,180 cr a quarter, which the 7 GW line reaching volume in Q4 and the 1.2 GW-a-quarter module run-rate support. Margins stay at 28.0% / 25.5% / 24.0%: management is "hopeful" of holding them, but 25-30% of the order book is non-DCR at single-digit margins and IPP DCR prices for FY28 are ~₹20/Wp against ₹23-24 in retail. FY28E revenue ₹${n0(F.sales[1])} cr (BESS from Jul-2027, not Q1FY28).`,
    `The bigger change is below EBITDA. Capex of ~₹2,400 cr in FY27 (we had ₹5,100 cr) and ~₹600 cr of FY27 depreciation (we had ₹720 cr) cut interest and depreciation, so EPS rises ${epsChg[1]}% in FY28E even though EBITDA falls ${Math.abs(pc(F.ebitda[1], o.ebitda[1]))}%. We move the ingot-wafer and BESS spend into FY28 (₹5,000 cr) and FY29 (₹2,500 cr); the three-year programme falls from ₹11,000 cr to ₹9,900 cr. Working capital is the item to watch: management expects it to normalise by March 2027.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `11.5x Sep-28E EBITDA ₹${n0(ev.metric)} cr${fzp ? ` (was ₹${n0(fzp[0].metric)} cr)` : ''}`, Math.round(ev.perShare)],
      ['Less: net debt', `Sep-27E net debt (model) ₹${n0(-nc.metric)} cr${fzp ? ` (was ₹${n0(-fzp[1].metric)} cr)` : ''}`, Math.round(nc.perShare)],
      ['Less: minorities', 'Book, incl. Transcon\'s 49% (₹255 cr)', Math.round(mi.perShare)],
      ['Target price', 'Rounded to ₹10', V.tp],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `Method and multiple unchanged: 11.5x one-year-forward EV/EBITDA (Premier's own median since Mar-2025 adjusted for the peers' move, set at initiation) on Sep-28E EBITDA, plus Sep-27E net cash, less minorities; nothing is rolled forward. Sep-28E EBITDA is ${Math.abs(pc(ev.metric, fzp ? fzp[0].metric : ev.metric))}% lower, but Sep-27E net debt falls to ₹${n0(-nc.metric)} cr from ₹${n0(fzp ? -fzp[1].metric : -nc.metric)} cr as FY27 capex halves, so the target rises ${tpChg}% to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 5-Nov-2026 close of ₹${n0(M.price.last)}. Part of that gain is timing (wafer and BESS spend moves to FY28-29). The stock fell 2.4% on 5-Nov from ₹904 and is ${pc(M.price.last, prev.price)}% above the ₹${prev.price} at initiation. The DCF (₹${n0(dcf.value)}) is far below the price: the case rests on the DCR premium lasting longer than our fade to a 15% margin.`,
    scen: [['Bear', SC.bear.tp, '10.5x: ALMM-II cell supply catches up in FY28, DCR premiums collapse, new line ramps late (margin ~21-22%)'], ['Base', V.tp, '11.5x Sep-28E EBITDA'], ['Bull', SC.bull.tp, '11.5x: 7 GW line near 90% in FY28, DCR prices hold, Transcon trebles, BESS wins orders (margin ~28-30%)']],
  },
  risks: [
    'DCR pricing: IPP DCR modules for FY28 at ~₹20/Wp (a rival bid ₹17-18 in a SECI tender); rivals\' ALMM-II cell lines could compress the premium faster than our 24-25.5% margins assume.',
    'Ramp: the 7 GW line awaits ALMM enlistment (inspection in the third week of November); a slow ramp pushes H2 revenue into FY28.',
    'China\'s proposed technology export controls could delay ingot-wafer equipment (phase 1 Dec-2027) and BESS cell supply.',
    'Working capital: NWC at 113 days and CFO/PAT 0.72; a slower release lifts net debt and interest.',
    'Raw materials: war-related commodity inflation and shipping delays; non-DCR orders (25-30% of the book) earn single-digit margins.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 results and presentation, the 5-Nov-2026 earnings call (transcript filed 11-Nov-2026), and the 5-Nov-2026 closing price (Screener.in daily series). No numeric pre-results consensus was found; broker notes published after 5-Nov-2026 are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`PREMIERENE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${Math.round(act.pat)}; EPS chg ${epsChg}`);

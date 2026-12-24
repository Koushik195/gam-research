// Cohance Lifesciences Q2FY27 results update (dated 9-Nov-2026, the first full trading day after the board approved results
// on Friday 6-Nov-2026; the earnings call was held on the evening of 6-Nov-2026; 8-Nov was the one-hour Muhurat session).
// Cohance's financial year ends in March (Annual Report FY2025-26; Q1FY27 = Apr-Jun 2026), so Jul-Sep 2026 is Q2FY27.
// Writes data/raw/COHANCE/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/COHANCE.json; the old estimates and the implied Q2 path from the frozen initiation model
// (public/frozen/COHANCE.json) and history.json. Usage: node src/model.js COHANCE && node tools/authoring/COHANCE.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'COHANCE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'COHANCE.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'COHANCE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-09', CLOSE = 443.65; // 9-Nov-2026 close, Screener.in daily series (the engine's weekly series holds 8-Nov's ₹442)
if (M.meta.asOf !== DATE) throw new Error(`COHANCE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, F0 = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;
const upside = pct(V.tp, CLOSE);

// Sources (all public by the close on 9-Nov-2026).
const SRC = {
  deck: { t: 'Cohance Q2FY27 investor presentation (filed with BSE/NSE 6-Nov-2026; corrected version filed 7-Nov-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=138d2a53-ffed-4de6-95a3-531c820dff12.pdf' },
  call: { t: 'Cohance Q2FY27 earnings call, 6-Nov-2026 (evening; transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=7af8dc61-3e9a-4f9c-a788-56c3bee2ea9d.pdf' },
  eb: { t: 'Equity Bulls, results-day report (6-Nov-2026, 21:45 IST)', url: 'https://www.equitybulls.com/news/378706/cohance-lifesciences-announces-q2-h1fy27-results' },
  bt: { t: 'Business Today, 6-Nov-2026 08:40 IST: TGPCB closure order for the Suryapet site; six analysts\' average target ₹472', url: 'https://www.businesstoday.in/markets/stocks/story/cohance-shares-in-focus-as-telangana-site-closed-after-industrial-accident-566084-2026-11-06' },
  inv: { t: 'Business Upturn, 21-Oct-2026: Investec initiates at Buy, target ₹560', url: 'https://businessupturn.com/finance/stock-market/brokerages/investec-initiates-cohance-lifesciences-at-buy-with-rs-560-target/' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = reported, after one-time costs, before FX gains) and daily closing prices', url: 'https://www.screener.in/company/COHANCE/consolidated/' },
};

// GAM's implied Q2 estimate = the path stated in the initiation (assumptions._revenueWhy / _marginWhy, 30-Sep-2026): FY27E revenue
// needs Q2-Q4 of FY27E less Q1 (₹422.3 cr), applied evenly on the same quarters of FY26 (₹555.6 / 544.6 / 619.1 cr); EBITDA margin over
// Q2-Q4 = (FY27E EBITDA less Q1's ₹1.2 cr) / that revenue (~19%). Below EBITDA, a third of FY27E other income, interest and D&A after
// Q1's actuals; tax plus minorities at the Q2-Q4 rate implied by FY27E owners' profit less Q1's (-₹24.1 cr) over PBT less Q1's (-₹42.9 cr).
const Q1 = { rev: 422.26, ebitda: 1.16, oi: 12.25, int: 6.74, dep: 49.54, pbt: -42.87, pat: -24.1, eps: -0.63 };
const est = { rev: 555.57 * (F0.sales[0] - Q1.rev) / (555.57 + 544.55 + 619.12) };
est.mg = (F0.ebitda[0] - Q1.ebitda) / (F0.sales[0] - Q1.rev);
est.ebitda = est.rev * est.mg;
est.pbt = est.ebitda + (F0.otherIncome[0] - Q1.oi) / 3 - (F0.interest[0] - Q1.int) / 3 - (F0.dep[0] - Q1.dep) / 3;
est.taxNci = 1 - (F0.pat[0] - Q1.pat) / (F0.pbt[0] - Q1.pbt);
est.pat = est.pbt * (1 - est.taxNci); est.eps = est.pat / sh;
// Actuals: Screener (consolidated) and the deck. PAT = profit attributable to owners (deck: ₹152 mn, after -₹130 mn to minorities);
// consolidated PAT ₹2.27 cr. Adjusted EBITDA (company) adds back FX MTM gains (₹3.6 cr) and one-time ESOP/M&A costs (₹6.8 cr).
const act = { rev: 476.65, ebitda: 35.38, pat: 15.2, eps: 0.40, adj: 45.8, pbt: -10.75, tax: -13.02, nci: -13.0, patCons: 2.27 };
const q1 = { ...Q1, adj: 9.2 };
const q2fy26 = { rev: 555.57, ebitda: 120.95, pat: 74.2, eps: 1.94, adj: 129.1 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA, reported (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Adj. EBITDA margin, company (%)', a: act.adj / act.rev * 100, e: null, c: null, y: q2fy26.adj / q2fy26.rev * 100, q: q1.adj / q1.rev * 100, f: 'pct', bp: true, note: 'Company basis: before one-time ESOP/M&A costs, incl. FX MTM gains' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n1' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation (Q2-Q4 revenue +${r1((est.rev / 555.57 - 1) * 100)}% YoY to reach FY27E ₹${n0(F0.sales[0])} cr; EBITDA margin ${r1(est.mg * 100)}% over Q2-Q4; a third of the rest of FY27E other income, interest and D&A; tax plus minorities ${r1(est.taxNci * 100)}%). PAT to owners was helped by a ₹13.0 cr tax credit on a ₹10.8 cr pre-tax loss and ₹13.0 cr of subsidiary losses borne by minorities; consolidated PAT ₹2.3 cr. No pre-results consensus for the quarter was found on public sources.`,
  src: [SRC.deck, SRC.scr],
};

const ops = {
  verticalsHead: 'Segment revenue, Q2FY27', geosHead: 'Cost lines, Q2FY27 (deck)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['Pharma CDMO (₹167.8 cr)', 34.5, -27.4], ['API+ (₹267.1 cr)', 1.0, 5.0], ['Specialty Chemicals (₹41.7 cr)', 26.4, -40.6], ['Sapala (nucleic acids)', null, 33.6], ['Total revenue (₹476.7 cr)', 12.9, -14.2]],
  geos: [['Material cost (₹139.1 cr)', 15.6, -1.4], ['Manufacturing (₹105.9 cr)', 13.4, 3.9], ['Employee cost (₹153.5 cr)', 15.3, 21.2], ['Other expenses (₹42.8 cr)', -42.4, -32.1], ['D&A (₹50.2 cr)', 1.6, 14.1]],
  kpis: [
    ['Gross (material) margin (%)', '70.8', '71.5', 'Q2FY26 74.6%: mix, lower AgChem, API raw-material inflation'],
    ['Adjusted EBITDA (₹ cr, company)', '45.8 (9.6%)', '9.2 (2.2%)', 'One-time ESOP/M&A ₹6.8 cr; FX MTM gain ₹3.6 cr'],
    ['Niche technology share of revenue (%)', '13.7', '~15', 'H1 14.4%'],
    ['Commercial / Phase III molecules (CDMO)', '19 / 11', '18 / 10', 'Won 2 commercial RSM + 1 Phase III programme (large pharma)'],
    ['Core NWC (days, LTM)', '148', '154 (FY26)', 'Inventory ₹734 cr (Mar-26 ₹562 cr); receivables ₹469 cr (₹681 cr)'],
    ['Free cash flow (₹ cr)', '88.5', '106.3', 'H1 capex ₹108 cr (FY27 guide ~₹300 cr; a larger plan to be announced)'],
    ['Cash & liquid investments / borrowings (₹ cr)', '294 / 228', '459 / 208', 'Forward (minority buy-out) liability ₹597 cr (Mar-26 ₹696 cr)'],
    ['Suryapet CDMO site', 'Shut', 'Running', 'TGPCB closure order of 5-Nov after a fatal accident; impact not quantified'],
  ],
  src: [SRC.deck, SRC.call, SRC.bt],
};

const quotes = [
  ['Umang Vohra, Executive Chairman & Group CEO', 'When we spoke at the end of Q1, we had said that Q1 would represent the low point ... Q2 has progressed in line with that trajectory.', 'call'],
  ['Umang Vohra, Executive Chairman & Group CEO', 'Based on the visibility we have today, we continue to expect H2 of FY 2027 to deliver year-on-year growth on both revenue and EBITDA.', 'call'],
  ['Umang Vohra, Executive Chairman & Group CEO', 'This is a development in the last 24 hours. So, attention is more on the engagement with the authorities on all the regulatory front as of now.', 'call'],
  ['Yann D\'Herve, CEO Pharma CDMO', 'Revenues on the first campaign are expected either in Q4 FY27 or in Q1 FY28 for the first deliveries to the customer.', 'call'],
  ['Yann D\'Herve, CEO Pharma CDMO', 'Two of our small molecule KSM are essentially becoming generics in the next one to two years ... the volume here for those two molecules ... has gone down this year, and that will continue as well for the foreseeable future.', 'call'],
  ['Amrit Singh, CEO Specialty Chemicals', 'Given the performance of legacy Agrochemical products and the continuing generic pressure, we now expect Specialty Chemical revenue to decline year-on-year in FY27.', 'call'],
  ['Umang Vohra, Executive Chairman & Group CEO', 'Like this quarter we have shown 9% or so, you can assume that it will improve from there. Specific guidance, we are not providing.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const L = A.businessLines.levels, cdmo = [0, 1, 2].map(i => L.smallMol[i] + L.njBio[i] + L.sapala[i]);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n2' },
  ],
  drivers: [
    ['Revenue growth (%)', [-1.9, 16.0, 12.8], A.revenueGrowth.map(r1)],
    ['Pharma CDMO revenue growth (%)', [-5.5, 23.8, 16.3], cdmo.map((v, i) => r1(pct(v, i ? cdmo[i - 1] : 889.3)))],
    ['Specialty Chemicals growth (%)', [-9, 12, 12], A.businessLines.growth.specChem],
    ['NJ Bio EBITDA (₹ cr, our estimate)', [-95, -55, -25], [-60, -15, 10]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const ch = i => r1(pct(ne[i], oe[i]));
const out = {
  symbol: 'COHANCE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-06', price: CLOSE, priceDate: DATE,
  rating: upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Sequential recovery, from a much lower base than we modelled; Suryapet shut. EPS cut ${Math.round(Math.abs(ch(2)))}-${Math.round(Math.abs(ch(0)))}%, SELL retained`,
  verdict: `A clear miss against our own (already cautious) path: revenue −${Math.abs(r1(pct(act.rev, est.rev)))}%, EBITDA −${Math.abs(r1(pct(act.ebitda, est.ebitda)))}%. We cut FY27-29E EPS by ${Math.round(Math.abs(ch(2)))}-${Math.round(Math.abs(ch(0)))}% and the target by ${Math.abs(Math.round(pct(V.tp, prev.tp)))}% to ₹${n0(V.tp)}; at ₹${CLOSE} the target is ${Math.abs(Math.round(upside))}% below the price: SELL.`,
  takeaways: [
    `Revenue ₹${r1(act.rev)} cr (−14.2% YoY, +12.9% QoQ) vs our implied ₹${n0(est.rev)} cr. Only API+ grew (+5%, a heavy audit schedule delayed shipments); Pharma CDMO −27% YoY (+34% QoQ on small-molecule deliveries; ADC payloads still destocking) and Specialty Chemicals −41%. Sapala +34%.`,
    `Reported EBITDA ₹${r1(act.ebitda)} cr, margin ${r1(mg(act))}% (company-adjusted 9.6%) vs our ~${r1(est.mg * 100)}%: gross margin 70.8% (−378 bp YoY) and employee cost +21% YoY. Owners' PAT ₹${act.pat} cr (EPS ₹0.40) needed a ₹13 cr tax credit and ₹13 cr of losses borne by minorities; consolidated PAT ₹2.3 cr.`,
    'Better order book: two new commercial RSM programmes and one Phase III win with large pharma (first deliveries Q4FY27 or Q1FY28), reloads on a patented molecule, NJ Bio reorganised towards breakeven. Against it: the TGPCB shut the Suryapet CDMO site on 5-Nov after a fatal accident, Specialty Chemicals is now guided down for FY27, and two KSMs go generic within two years.',
    `What changed: we model H2FY27 revenue flat YoY (management: growth) and lower margins on the same cost base, partly offset by smaller NJ Bio losses. FY27-29E EPS ₹${ne.map(v => v.toFixed(2)).join(' / ')} (was ₹${oe.map(v => v.toFixed(2)).join(' / ')}); the 43.5x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'Our SELL rested on a recovery that would be slower and less profitable than the market expected. Q2 fits that: the turn from Q1 came as guided, but at a level well below even our cautious path, with every segment except API+ down year on year, the gross margin 378 bp lower and the cost base (~₹300 cr a quarter, employee cost +21% YoY) not yet covered. Regulatory risk widened: the Suryapet closure came a day before the results, and US FDA classifications for Pashamylaram, Shamshabad and Jaggaiahpet are pending (responses filed; decisions expected in one to three months).',
    `Estimates: FY27E revenue ₹${n0(F.sales[0])} cr (${r1(F.salesGrowth ? F.salesGrowth[0] : A.revenueGrowth[0])}%) assumes H2 flat YoY at ~₹1,163 cr: Pharma CDMO ₹${cdmo[0]} cr for the year (was ₹840 cr), API+ +0.3%, Specialty Chemicals −22%. FY28-29E revenue ₹${n0(F.sales[1])} / ${n0(F.sales[2])} cr (−${Math.abs(r1(pct(F.sales[1], old.sales[1])))}% / −${Math.abs(r1(pct(F.sales[2], old.sales[2])))}%) carries the lower base, the reloads and new programmes. EBITDA margin ${F.ebitdaMargin.join(' / ')}% (was 15.5 / 19.5 / 22.5%): ~70% of the lost revenue falls through, partly offset by NJ Bio losses narrowing to about −₹60 / −15 / +10 cr (was −95 / −55 / −25). Owners' PAT ₹${n0(F.pat[0])} / ${n0(F.pat[1])} / ${n0(F.pat[2])} cr.`,
    `What we credit: three large-pharma programme wins, reloads into FY28, Sapala's growth and the NJ Bio reorganisation are real positives, and the street (Investec Buy ₹560 on 21-Oct; six analysts' average target ₹472) is pricing a fast H2 recovery. At ₹${CLOSE} the stock trades at ~${Math.round(CLOSE / pe.metric)}x our Sep-28E EPS of ₹${pe.metric.toFixed(2)}, about twice the multiple Cohance's own history supports; even our bull case (₹${n0(SC.bull.tp)}) is below the price.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (43.5x Sep-28E P/E: Cohance's median one-year-forward P/E since Apr-2021 outside the trough years, times the pharma peers' re-rating factor of 1.082, derived at initiation) and roll nothing forward: six weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(upside))}% below the 9-Nov-2026 close of ₹${CLOSE}; the house rule (SELL below −5%) gives SELL. The stock fell 3.4% on 6-Nov (₹449.00 to ₹433.55) as the Suryapet closure was disclosed, then rose 2.3% over the 8-Nov Muhurat session and 9-Nov after the results.`,
    scen: [['Bear', SC.bear.tp, '37x: Suryapet stays shut, FDA action at a CDMO site, NJ Bio keeps losing ~₹60 cr+, growth −6 pts, margin −3 pts'], ['Base', V.tp, '43.5x Sep-28E P/E'], ['Bull', SC.bull.tp, '49.5x: reloads and new programmes ramp fast, both destocked molecules return, margin +3 pts toward 25%']],
  },
  risks: [
    'Upside risk to our SELL: the H2 recovery is faster than we model (reloads, the two new commercial programmes, Sapala Phase III supplies) and management meets its H2 growth guidance with margins back above 20%.',
    'Upside risk: the strategy and capex plan under Umang Vohra (promised by Dec-2026) re-rates the stock, as the street (Investec Buy ₹560) expects.',
    'Downside: the Suryapet closure lasts longer, or US FDA classifications at Pashamylaram, Shamshabad or Jaggaiahpet turn adverse (Nacharam already under a Warning Letter).',
    'Downside: generic erosion on two KSM molecules, continued ADC payload destocking, agrochemical price pressure; inventory up ₹172 cr in H1 to ₹734 cr.',
    'Overhangs: 54% of shares pledged against the promoter holdco loan; ₹597 cr minority buy-out liability; NJ Bio losses.',
  ],
  estimates,
  keyFinNote: 'PAT and EPS attributable to owners (after minorities); FY25 restated for the Suven-Cohance merger; FY27E PAT is above PBT because minorities absorb part of NJ Bio\'s losses.',
  asOfNote: 'Written with information public by the close on 9-Nov-2026: the results and investor presentation of 6-Nov-2026 (corrected deck 7-Nov-2026), the 6-Nov-2026 earnings call, results-day news including the Suryapet closure disclosure, and the 9-Nov closing price (Screener.in daily series). Later facts are kept in research/updates/later-facts.json.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`COHANCE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} (${r1(est.mg * 100)}%) PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${act.ebitda}/${act.pat}/${act.eps}; EPS old ${oe.map(v => v.toFixed(2))} new ${ne.map(v => v.toFixed(2))}`);

// Tata Power Q2FY27 results update (dated 12-Nov-2026, the trading day after the 11-Nov-2026 results and analyst call).
// Writes data/raw/TATAPOWER/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/TATAPOWER.json; old estimates are the initiation's (history.json). Old cluster drivers are the
// initiation's segBuild (30-Sep-2026), written out below. Modelled on tools/authoring/TCS.update-Q2FY27.js.
// Usage: node src/model.js TATAPOWER && node tools/authoring/TATAPOWER.update-Q2FY27.js && node src/model.js TATAPOWER
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TATAPOWER', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TATAPOWER.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const { segPaths } = require('./TATAPOWER.build');
const DATE = '2026-11-12';
if (M.meta.asOf !== DATE) throw new Error(`TATAPOWER model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pch = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the close on 12-Nov-2026).
const SRC = {
  ppt: { t: 'Tata Power Q2FY27 analyst presentation, 11-Nov-2026 (filed with BSE/NSE 17:22 IST): consolidated and cluster-wise results', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/2892bca6-b4be-4496-a6fb-ad849fd94e0a.pdf' },
  call: { t: 'Tata Power Q2FY27 earnings call, 11-Nov-2026 (webcast; transcript later filed with BSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/af35c243-2088-4dae-aa78-5a1346d756cd.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income; profit to owners = EPS × 319.53 cr shares) and daily closes', url: 'https://www.screener.in/company/TATAPOWER/consolidated/' },
  upx: { t: 'Upstox, 12-Nov-2026 12:31 IST (reported figures, results-day price action)', url: 'https://upstox.com/news/market-news/stocks/tata-power-shares-decline-3-from-day-s-high-as-analysts-flag-q2-margin-impact-check-all-details/article-203352/' },
  eq: { t: 'Equentis, 12-Nov-2026 (Citi Buy ₹525, JPMorgan Neutral ₹423, CLSA Hold ₹415 after Q2)', url: 'https://www.equentis.com/blog/tata-power-share-price-citi-sees-45-upside-but-why-are-jpmorgan-clsa-cautious-after-q2-results/' },
};

// Q2FY27 actual vs our implied quarter. Engine basis (Screener): revenue, operating EBITDA before other income, profit to
// owners. GAM est. = what the initiation's FY27E left for Q2-Q4 after the reported Q1, spread evenly:
// (FY27E − Q1FY27A) / 3 for revenue (₹71,620 cr), EBITDA (₹15,562 cr) and owners' PAT (₹4,656 cr); share of JVs
// (₹850 cr FY27E) the same way. The initiation flagged H2 > H1 seasonality only qualitatively, so the even split is the path.
const SH = 319.53;
const fy = { rev: init.estimates.sales[0], eb: init.estimates.ebitda[0], pat: init.estimates.pat[0], jv: 850 };
const q1 = { rev: 19051, eb: 3860, pat: 3.68 * SH, eps: 3.68, jv: 241, ceb: 4249 };
const est = { rev: (fy.rev - q1.rev) / 3, eb: (fy.eb - q1.eb) / 3, pat: (fy.pat - q1.pat) / 3, jv: (fy.jv - q1.jv) / 3 };
est.eps = est.pat / SH;
const act = { rev: 19636, eb: 3667, pat: 1366, eps: 4.28, jv: 487, exc: 131, ceb: 4245 };
act.adj = act.pat - act.exc; // exceptional gain (net of tax) taken as all owners'
const ly = { rev: 15545, eb: 3302, pat: 919, eps: 2.88, jv: 129, ceb: 4032 };
const mg = o => o.eb / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA, operating (₹ cr)', a: act.eb, e: est.eb, c: null, y: ly.eb, q: q1.eb, f: 'n0', note: 'MOSL: EBITDA below its estimate' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'EBITDA incl. other income, company (₹ cr)', a: act.ceb, e: null, c: null, y: ly.ceb, q: q1.ceb, f: 'n0', note: 'Q2FY26 incl. a ₹267 cr TPDDL regulatory one-off (+12.8% YoY before it)' },
    { k: 'Share of JVs and associates (₹ cr)', a: act.jv, e: est.jv, c: null, y: ly.jv, q: q1.jv, f: 'n0', note: 'Indonesian coal mines on higher realised prices' },
    { k: 'PAT to owners, before exceptional (₹ cr)', a: act.adj, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0', note: 'Exceptional gain ₹131 cr (net of tax) taken out' },
    { k: 'PAT to owners, reported (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0', note: 'Citi: PAT 9% above its estimate' },
    { k: 'EPS, reported (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E less the reported Q1, spread evenly over Q2-Q4 (revenue ₹${n0(fy.rev)} cr, operating EBITDA ₹${n0(fy.eb)} cr, owners' PAT ₹${n0(fy.pat)} cr, JV share ₹850 cr). No published consensus figure was found: Citi said PAT beat its estimate by 9%, MOSL that EBITDA missed. Company EBITDA includes other income; profit before minorities was ₹1,652 cr (₹1,521 cr before exceptional items).`,
  src: [SRC.ppt, SRC.scr, SRC.upx, SRC.eq],
};

// Cluster EBITDA (company basis, incl. other income), ₹ cr: [Q2FY27, Q1FY27 (= H1 − Q2), Q2FY26].
const CL = {
  'Thermal, coal & hydro': [790, 1026, 486], 'Mundra, coal & shipping': [174, 473, -12], 'Maithon (74%)': [238, 218, 201], 'Traditional generation (Mumbai, hydro)': [351, 296, 255],
  'Renewables (TPREL)': [1728, 1697, 1575], 'RE gencos': [1095, 1136, 870], 'TP Solar (cells & modules)': [512, 626, 462], 'Solar EPC & rooftop': [180, 139, 344],
  'Transmission & distribution': [1752, 1541, 1679], 'Odisha discoms (51%)': [820, 651, 687], 'Delhi (TPDDL, 51%)': [353, 352, 562], 'Mumbai transmission': [294, 295, 236], 'Consolidated (incl. other income)': [4245, 4249, 4032],
};
const cr = k => { const [a, q, y] = CL[k]; return [`${k}: ₹${n0(a)} cr`, pch(a, q), y > 0 ? pch(a, y) : null]; };
const ops = {
  verticals: ['Thermal, coal & hydro', 'Mundra, coal & shipping', 'Maithon (74%)', 'Traditional generation (Mumbai, hydro)', 'Renewables (TPREL)', 'RE gencos', 'TP Solar (cells & modules)', 'Solar EPC & rooftop'].map(cr),
  geos: ['Transmission & distribution', 'Odisha discoms (51%)', 'Delhi (TPDDL, 51%)', 'Mumbai transmission', 'Consolidated (incl. other income)'].map(cr),
  kpis: [
    ['RE capacity installed (MW)', '7,154', '6,734', '539 MW added in Q2 (419 MW utility scale); 765 MW in H1 against 2.5 GW guided for FY27'],
    ['RE curtailment (%)', '~11', '8.8', 'Rajasthan and Gujarat transmission constraints'],
    ['Modules / cells produced (MW)', '1,000 / 906', '1,001 / n.a.', 'Yield 97% modules, 87% cells; ~40% of modules and ~55% of cells sold outside'],
    ['Rooftop installed (MWp)', '426', 'n.a.', '+15% YoY'],
    ['Mundra availability (%)', '89', 'n.a.', 'Running under Section 11 to 31-Dec-2026; SPPA reserved for order at CERC'],
    ['Regulated equity (₹ cr)', '15,465', '15,178', '+1.9% QoQ'],
    ['Capex (₹ cr)', '~10,000 (H1)', '5,375 (Q1)', 'FY27 ~₹25,000 cr guided'],
    ['Net debt (₹ cr)', '62,681', '61,238', 'Higher capex and working capital; net debt/equity 1.27x'],
    ['Odisha discoms AT&C loss (%)', '21.0 (H1)', '21.4 (H1FY26)', 'PAT ₹233 cr in Q2, +33% YoY'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Dr Praveer Sinha, CEO & MD', 'We have reported our highest-ever quarterly profit after tax of INR1,652 crores, which is an increase of 33% year-on-year compared to INR1,245 crores in the corresponding period last year.', 'call'],
  ['Dr Praveer Sinha, CEO & MD', 'Typically, we see that the H2 is better than H1 because many of our projects, many of our actions which we are not able to do in H1 because of monsoon or other reasons, we will be able to complete that in H2.', 'call'],
  ['Management, Q&A', 'Yes, we have missed the targets in first and second quarter, but many of the projects are now ready ... we expect that this year target is 2.5 GW of capacity addition, and we will be able to meet that.', 'call'],
  ['Management, Q&A', 'In quarter one, we had about 8.8% of curtailment. In quarter two, there\'s about 11% of curtailment.', 'call'],
  ['Management, Q&A (coal JVs)', 'At least for next two quarters, you can expect this momentum to continue.', 'call'],
  ['Management, Q&A (Mundra)', 'We expect to conclude the SPPA with majority of the states within 31st December.', 'call'],
  ['Dr Praveer Sinha, CEO & MD (Kleros arbitration)', 'We strongly believe that we have a good case, both on merit as well as on law. We expect that we will be able to succeed in the Supreme Court.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const P = segPaths(AS.segBuild);
const OLD = { th: [3770, 3890, 3960], re: [6482, 7594, 8846], td: [7410, 8070, 8730], jv: [850, 950, 1000] };
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Thermal cluster EBITDA (₹ cr)', OLD.th, P.thermal.eb],
    ['Renewables cluster EBITDA (₹ cr)', OLD.re, P.re.eb.map(Math.round)],
    ['T&D cluster EBITDA (₹ cr)', OLD.td, P.td.eb],
    ['Share of JVs and associates (₹ cr)', OLD.jv, AS.segBuild.otherIncome.jv],
  ],
};

const sp = V.sotp.parts, ps = i => Math.round(sp[i].perShare);
const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const out = {
  symbol: 'TATAPOWER', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-11', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Coal JVs carry a record profit; operating EBITDA misses on Mundra and Delhi. Target trimmed to ₹' + n0(V.tp) + ', HOLD',
  verdict: `Revenue ahead, operating EBITDA 6% short of our path, profit ahead on coal and a one-off gain. We cut FY27-29E EPS by 4-5% and the target by ${Math.abs(r1((V.tp / prev.tp - 1) * 100))}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock offers ${r1(V.upside)}% upside: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+26% YoY), 12% above our path on power demand (+10-11% nationally), a full quarter of Mundra and higher discom sales. Operating EBITDA ₹${n0(act.eb)} cr (+11% YoY, −5% QoQ) was 6% below our ₹${n0(est.eb)} cr; margin 18.7% (our 22.3%).`,
    'Where it missed: Mundra, coal & shipping EBITDA fell to ₹174 cr (Q1 ₹473 cr) while the plant still runs under Section 11; Delhi ₹353 cr (no regulatory true-up yet); solar EPC & rooftop ₹180 cr (₹344 cr a year ago); Others and Tata Projects in loss. Odisha (+19% YoY), Mumbai transmission (+25%) and RE gencos (+26%) delivered.',
    `PAT to owners ₹${n0(act.pat)} cr (+49% YoY), ${r1((act.pat / est.pat - 1) * 100)}% above our ₹${n0(est.pat)} cr: the JV share doubled QoQ to ₹487 cr on Indonesian coal prices and there was a ₹131 cr exceptional gain. Before it, PAT was ~${r1((act.adj / est.pat - 1) * 100)}% ahead.`,
    'What changed: lower Mundra, Delhi, rooftop and Others EBITDA (FY27E operating EBITDA −5%), part-offset by coal JV income (~₹400 cr a quarter for two more quarters). Valuation method and 10.5x EV/EBITDA unchanged; new 1,800 MW Shirwata pumped storage and the Kleros arbitration (~US$650 m claim) sit outside the base case.',
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that FY27 is a recovery year as Mundra returns and renewables scale, with regulated T&D compounding underneath. Q2 confirms the T&D leg (Odisha, Mumbai transmission, TBCB) but weakens the other two: Mundra earned little in the quarter (₹174 cr against ~₹440 cr a quarter in our FY27E) and RE additions are behind (765 MW in H1; guidance of 2.5 GW kept, our 1.8 GW unchanged). Curtailment rose to ~11%.',
    'We cut Mundra to ₹1,300 cr in FY27E (₹1,750 cr) and ₹1,600-1,700 cr in FY28-29E until the SPPA is approved and signed by most of the five states; Delhi to ₹1,600 cr (₹2,150 cr) until DERC issues true-ups; rooftop/EPC by ~₹250 cr; Others to nil. We raise traditional generation and Maithon (H1 well ahead) and the TP Solar FY27E figure (better mix), and lift RE gencos to ₹4,450 cr (management: ~₹4,500 cr a year with H2 stronger).',
    'Below EBITDA, coal JV income lifts FY27E share of JVs to ₹1,550 cr (₹850 cr), normalising to ₹1,150 / 1,100 cr in FY28-29E. Net: FY27E operating EBITDA −5%, owners\' PAT −4%; FY28-29E PAT −4-5%. Revenue rises 5-6% on higher distribution sales, which carry little margin.',
  ],
  valuation: {
    rows: [
      ['Thermal, coal & hydro (100%)', `10.5x Sep-28E EBITDA ₹${n0(sp[0].metric)} cr`, ps(0)],
      ['Renewables: TPREL (100%)', `10.5x Sep-28E EBITDA ₹${n0(sp[1].metric)} cr`, ps(1)],
      ['Transmission & distribution (100%)', `10.5x Sep-28E EBITDA ₹${n0(sp[2].metric)} cr`, ps(2)],
      ['Others; less other/regulatory income in clusters', `10.5x (₹${n0(sp[3].metric)} cr less ₹${n0(-sp[4].metric)} cr)`, ps(3) + ps(4)],
      ['Less net debt (Sep-27E); PSP at book; minorities', `₹${n0(-sp[5].value)} cr; +₹3,765 cr; −₹8,071 cr`, ps(5) + ps(6) + ps(7)],
      ['SOTP (primary) = target', 'Rounded to ₹5', V.tp],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.wacc)}%, terminal growth ${V.terminalGrowth}% (build-out years; indicative only)`, Math.round(dcf.value)],
    ],
    text: `We keep the method (sum of the parts on Sep-28E EBITDA) and the 10.5x multiple, derived at initiation from Tata Power's own forward EV/EBITDA history; six weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(V.upside)}% above the 12-Nov-2026 close of ₹${n0(M.price.last)}: HOLD. The stock closed at ₹360 on 11-Nov and fell ~1% on 12-Nov after touching ₹367. Post-results brokers range from ₹414 (PL) to ₹525 (Citi); our target sits below all of them, mainly because we value at 10.5x rather than 12-13x for renewables.`,
    scen: [['Bear', SC.bear.tp, '9.5x: RE additions ~1.2 GW a year, module margins halve, Mundra under-recovers; a full Kleros award would cost ~₹19/share (US$650 m at ₹95/US$)'], ['Base', V.tp, '10.5x Sep-28E cluster EBITDA'], ['Bull', SC.bull.tp, '12x: RE at guidance, TP Solar margins hold, Odisha losses fall faster']],
  },
  risks: [
    'Kleros arbitration: the Singapore court rejected Tata Power\'s appeal; the Court of Appeal hears it on 19-Jan-2027. ~US$650 m is claimed and nothing is provided; the claimant is seeking to attach shares of two Singapore subsidiaries.',
    'Mundra: Section 11 ends 31-Dec-2026; the SPPA needs CERC approval and most of the five states to sign. A gap would hit FY28E EBITDA.',
    'Renewables: curtailment (~11% in Q2) and evacuation delays; capacity additions behind guidance; module and cell prices falling.',
    'Regulatory assets in Delhi and Odisha keep growing (~₹8,300 cr, +28% YoY); slow true-ups weigh on cash and profit.',
    'Coal JV income tracks Indonesian coal prices, which management can see only "five to six months" ahead.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 12-Nov-2026: the 11-Nov-2026 results, analyst presentation and earnings call, results-day news and broker views, and the 12-Nov closing price (Screener.in). Quotes are from the call as held on 11-Nov (the transcript was filed later).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`TATAPOWER Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.eb)} vs act ${act.eb}; est PAT ${Math.round(est.pat)} vs act ${act.pat}`);

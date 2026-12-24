// AWL Agri Business Q2FY27 results update (dated 28-Oct-2026, the trading day after the 27-Oct-2026 results and call).
// Writes data/raw/AWL/research/updates/Q2FY27.json, read by public/update.html. Numbers that come from the model (new
// estimates, target, scenarios) are read from data/models/AWL.json; the old estimates are the initiation's, from
// history.json. Usage: node src/model.js AWL && node tools/authoring/AWL.update-Q2FY27.js && node src/model.js AWL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AWL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AWL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-28';
if (M.meta.asOf !== DATE) throw new Error(`AWL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 28-Oct-2026 close). The call was held on 27-Oct-2026 (transcript filed with BSE later; quotes
// are from the call as held). No pre-results consensus was found (a Univest preview of Sep-2026 also found none). The
// Jefferies note of 27-Oct (Buy, ₹260) was reported publicly only on 6-Nov-2026, so it is kept out (later-facts.json).
// Team A review (23-Dec-2026) of Team B's 22-Dec draft: Jefferies removed, results-day news added, Q1 edible-oil EBITDA a
// tonne restated, the industry-essentials path corrected to ₹3,330 a tonne, drivers re-checked (assumptions _q2Why).
const SRC = {
  ppt: { t: 'AWL Q2 & H1FY27 investor presentation, filed with BSE/NSE 27-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=8450969a-96f3-4f56-9513-305ba1f6fe30.pdf' },
  call: { t: 'AWL Q2FY27 earnings call, 27-Oct-2026 (audio on awl.in; transcript later filed with BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=9b209839-a497-4cd0-af3c-71067373297d.pdf' },
  scr: { t: 'Screener.in consolidated quarterly results (finance cost, tax, EPS) and daily price series (close ₹165.49 on 28-Oct-2026)', url: 'https://www.screener.in/company/AWL/consolidated/' },
  dsij: { t: 'DSIJ, "Why did the stock crash after Q2FY27 results?", 28-Oct-2026 13:00 IST (shares ₹161.10 at 11:54, −8.6%)', url: 'https://insights.dsij.in/dsijarticledetail/awl-agri-business-share-price-today-why-did-the-stock-crash-after-q2fy27-results' },
};

// Q2FY27 actual vs our implied Q2 estimate. GAM's Q2 estimate is the path stated in the initiation (assumptions
// volumeBuild/_why notes): edible oils volume +5.5% YoY (guided +5-6% for the last nine months) at the Q1 revenue per
// tonne (₹1,57,800; the duty cut only from Q3) and ₹4,200 of EBITDA a tonne ("~₹4,200 for the rest of the year");
// food revenue +19% at a 4.3% margin; industry essentials volume +9% and price +6% at the ₹3,330 a tonne implied for
// Q2-Q4 by our FY27E ₹3,600 (1.47 mn t: ₹530 cr) after Q1's ₹176 cr on 0.41 mn t; unallocated cost ₹310 cr / 4; other income ₹290 cr / 4; finance cost
// ₹760 cr / 4; D&A ₹475 cr / 4; tax 26.5%. Q2FY26 volumes backed out from the reported Q2FY27 volumes and YoY growth.
const q2fy26 = { rev: 17605, eo: 13828, food: 1681, ie: 2096, ebitda: 559, eoT: 4091 / 1.06, pbt: 330, pat: 245, eps: 1.88 };
const eoVol26 = 435 / 4091 * 10 / 1.05, ieVol26 = 191 / 4335 * 10 / 1.26; // mn t (₹ cr / ₹ a tonne x 10)
const est = {};
est.eoVol = eoVol26 * 1.055; est.eo = est.eoVol * 157800 / 10; est.eoE = est.eoVol * 4200 / 10; // mn t, ₹ cr
est.food = q2fy26.food * 1.19; est.foodE = est.food * 0.043;
est.ieVol = ieVol26 * 1.09; est.ie = q2fy26.ie * 1.09 * 1.06; est.ieE = est.ieVol * 3330 / 10;
est.rev = est.eo + est.food + est.ie; est.ebitda = est.eoE + est.foodE + est.ieE - 310 / 4; est.eoT = 4200;
est.pbt = est.ebitda + 290 / 4 - 760 / 4 - 475 / 4; est.pat = est.pbt * (1 - 0.265); est.eps = est.pat / sh;
const act = { rev: 22202, eo: 17067, food: 2216, ie: 2918, ebitda: 623, eoT: 4091, pbt: 344, pat: 239, eps: 1.84 };
// Q1FY27 as restated in the Q2 presentation: EBITDA ₹725 cr (₹693 cr first reported), all of it in edible oils (₹524 cr,
// was ₹492 cr: H1 ₹959 cr less Q2 ₹435 cr) on 0.98 mn t, i.e. ~₹5,350 a tonne (₹5,030 first reported).
const q1 = { rev: 20048, eo: 15465, food: 1726, ie: 2857, ebitda: 725, eoT: 524 / 0.98 * 10, pbt: 478, pat: 351, eps: 2.70 };
const mg = o => o.ebitda / o.rev * 100;
const row = (k, key, f, extra = {}) => ({ k, a: act[key], e: est[key], c: null, y: q2fy26[key], q: q1[key], f, ...extra });
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    row('Revenue (₹ cr)', 'rev', 'n0'),
    row('  Edible oils', 'eo', 'n0'),
    row('  Food & FMCG', 'food', 'n0'),
    row('  Industry essentials', 'ie', 'n0'),
    row('EBITDA, operational (₹ cr)', 'ebitda', 'n0'),
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    row('Edible oils EBITDA (₹/t)', 'eoT', 'n0'),
    row('PBT (₹ cr)', 'pbt', 'n0'),
    row('PAT (₹ cr)', 'pat', 'n0'),
    row('EPS (₹)', 'eps', 'n2'),
  ],
  note: `GAM est. = the quarterly path implied by the initiation (edible oils volume +5.5% YoY at ₹1,57,800 a tonne and ₹4,200 EBITDA a tonne; food +19% at 4.3%; industry essentials volume +9%, price +6%, ₹3,330 a tonne; a quarter of FY27E unallocated cost, other income, finance cost and D&A; tax 26.5%). EBITDA is the company's operational (normalised) EBITDA, with hedge results in cost of materials. Q1FY27 as restated in the Q2 presentation: EBITDA ₹725 cr (₹693 cr first reported), edible oils ₹524 cr, ~₹5,350 a tonne (₹492 cr, ₹5,030). No pre-results consensus found.`,
  src: [SRC.ppt, SRC.scr],
};

const ops = {
  verticalsHead: 'Segment revenue', geosHead: 'Volume',
  verticals: [['Edible oils revenue', 10.4, 23.4], ['Food & FMCG revenue', 28.4, 31.8], ['Industry essentials revenue', 2.1, 39.2], ['Total revenue', 10.7, 26.1]],
  geos: [['Edible oils volume', 9, 5], ['Industry essentials volume', 30, 26], ['Food & FMCG underlying volume', null, 28], ['Company underlying volume', 13, 14]],
  kpis: [
    ['Segment EBITDA: edible oils (₹ cr)', '435', '524', 'Q2FY26 ₹390 cr; ₹4,091 a tonne (guidance ₹4,000-4,500); Q1 restated from ₹492 cr; H1 ~₹4,700 a tonne'],
    ['Segment EBITDA: food & FMCG (₹ cr)', '71', '104', 'Margin 3.2% (Q1 6.0%; Q2FY26 4.5%); guidance 3-4% for FY27'],
    ['Segment EBITDA: industry essentials (₹ cr)', '191', '176', '₹4,335 a tonne vs guidance ₹3,000-3,500; oleochemicals ~45% of revenue'],
    ['Unallocated (₹ cr)', '(74)', '(79)', 'H1 ₹153 cr'],
    ['Finance cost (₹ cr)', '241', '186', 'Inventory up ~₹6,000 cr in H1, funded by working-capital lines'],
    ['Tax rate (%)', '30', '27', 'Minimum tax on the Bangladesh subsidiary\'s revenue'],
    ['Quick commerce growth YoY (%)', '40', '–', 'HoReCa +22%; branded exports +72%'],
    ['Direct retail reach (lakh outlets)', '9.7', '–', 'Total reach ~26 lakh outlets'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Shrikant Kanhere, CEO & MD', 'If this run rate continues the way it is, I think we should be close to INR85,000 crores of revenue ... we should end the year at close to INR2,600 crores of EBITDA.', 'call'],
  ['Shrikant Kanhere, CEO & MD', 'Inventories have gone up by INR6,000 crores ... But it\'s something which gets corrected in this upcoming quarter which is OND.', 'call'],
  ['Shrikant Kanhere, CEO & MD', 'This 8,500 of trade credit is nothing but a suppliers credit which we obtain for our imports ... for calculating net debt, this 8,500 should not be considered.', 'call'],
  ['Shrikant Kanhere, CEO & MD', 'I do not think this 26% kind of growth ... is sustainable ... Coming quarters, we should be there at 10%, 11% kind of number.', 'call'],
  ['Shrikant Kanhere, CEO & MD', 'Yes, there might be some impact [of the duty cut], but I think we should be able to recover everything from our pricing ... our H2 should be similar to what we have delivered in H1.', 'call'],
  ['Shrikant Kanhere, CEO & MD', 'Rural grew little less than urban for us ... we may see some bit of sluggishness in demand, but fortunately now India is getting into this festive season.', 'call'],
  ['Pankaj Goyal, CFO', 'The marginal decline in PAT was primarily attributed to minimum corporate tax computed on revenue of Bangladesh subsidiary under local regulations.', 'call'],
  ['Pankaj Goyal, CFO', 'We expect margin [in food & FMCG] to improve progressively from these levels with an aspiration to move towards high single-digit margin over the medium term, beginning FY28 onwards.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OA = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8')).assumptions;
const NA = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const k1 = a => a.map(v => v / 1000), fdS = A => A.segments.find(s => s.key === 'food');
const ch = (a, b) => r1((a / b - 1) * 100), sg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const h2E = F.ebitda[0] - 1347; // FY27E EBITDA less H1 actual (presentation)
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [ // old = initiation inputs (versions/2026-09-30-initiation.json), new = assumptions.json; ₹ '000 shown as INR '000
    ['Edible oils volume growth (%)', OA.volumeBuild.eo.volGrowth, NA.volumeBuild.eo.volGrowth],
    ['Edible oils revenue a tonne, growth (%)', OA.volumeBuild.eo.priceGrowth, NA.volumeBuild.eo.priceGrowth],
    ['Edible oils EBITDA (INR \'000/t)', k1(OA.volumeBuild.eo.ebitdaPerT), k1(NA.volumeBuild.eo.ebitdaPerT)],
    ['Industry essentials volume growth (%)', OA.volumeBuild.ie.volGrowth, NA.volumeBuild.ie.volGrowth],
    ['Industry essentials EBITDA (INR \'000/t)', k1(OA.volumeBuild.ie.ebitdaPerT), k1(NA.volumeBuild.ie.ebitdaPerT)],
    ['Food & FMCG revenue growth (%)', fdS(OA).growth, fdS(NA).growth],
    ['Food & FMCG EBITDA margin (%)', fdS(OA).marginPct, fdS(NA).marginPct],
    ['Finance cost (INR \'000 cr)', k1(OA.interest), k1(NA.interest)],
    ['Tax rate (%)', OA.taxRate, NA.taxRate],
  ],
};

const ev = V.blend.methods.find(m => m.key === 'ev'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const pc = (a, b) => `${a >= b ? '+' : '−'}${Math.abs(r1((a / b - 1) * 100)).toFixed(1)}%`;
const out = {
  symbol: 'AWL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'EBITDA ahead on industry essentials; finance cost and tax take it back. FY27E EPS cut, FY28-29E raised; BUY',
  verdict: `EBITDA beat our path by ${r1((act.ebitda / est.ebitda - 1) * 100)}%, PAT missed by ${Math.abs(r1((act.pat / est.pat - 1) * 100))}%. We cut FY27E EPS by ${Math.abs(r1((ne[0] / oe[0] - 1) * 100))}% (finance cost, tax) and raise FY28-29E by ${r1((ne[1] / oe[1] - 1) * 100).toFixed(1)}-${r1((ne[2] / oe[2] - 1) * 100).toFixed(1)}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+26% YoY, +11% QoQ; underlying volume +14%), ${r1((act.rev / est.rev - 1) * 100)}% above our path: edible-oil prices stayed high (₹1,60,500 a tonne) and industry essentials volume jumped 26% on a one-off de-oiled-cake parity.`,
    `Operational EBITDA ₹${n0(act.ebitda)} cr (+11% YoY; our ₹${n0(est.ebitda)} cr). Edible oils ₹4,091 a tonne (our ₹4,200, inside the ₹4,000-4,500 guidance); industry essentials ₹4,335 a tonne, far above guidance, on oleochemicals; food & FMCG margin 3.2% (our 4.3%) as the business invests behind 32% growth.`,
    `Below EBITDA it reversed: finance cost ₹241 cr (+30% QoQ) on a ~₹6,000 cr inventory build, and a 30% tax rate (Bangladesh minimum tax). PBT ₹344 cr was in line with our ₹${n0(est.pbt)} cr; PAT ₹239 cr (−2% YoY) was ${Math.abs(r1((act.pat / est.pat - 1) * 100))}% below.`,
    `What changed: management now speaks of ~₹85,000 cr revenue and ~₹2,600 cr EBITDA for FY27. We raise industry essentials (FY27E volume +15%, ₹3,950 a tonne) and food revenue (+25%), cut the FY27E food margin to 4.0%, and lift FY27E finance cost to ₹900 cr and tax to 27.5%. EBITDA ${sg(ch(F.ebitda[0], old.ebitda[0]))} / ${sg(ch(F.ebitda[1], old.ebitda[1]))} / ${sg(ch(F.ebitda[2], old.ebitda[2]))} for FY27-29E, PAT ${pc(F.pat[0], old.pat[0])} / ${pc(F.pat[1], old.pat[1])} / ${pc(F.pat[2], old.pat[2])}; the 12x Sep-28E EV/EBITDA multiple is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the initiation\'s core view: edible oils hold the guided ₹4,000-4,500 a tonne through a volatile commodity cycle, and food is the growth engine (H1 revenue +27%). The surprise is industry essentials, where oleochemicals and specialty chemicals now make ~45% of revenue and earned ₹4,300 a tonne in H1 against a ₹3,000-3,500 guide. Management calls the 26% volume growth a one-off but not the margin, which it ties to mix.',
    'The cost of the quarter sits below EBITDA. Inventories rose ~₹6,000 cr (sunflower supply disruption, a slow September), operating cash flow turned negative in H1 and finance cost rose to ₹241 cr. The CEO says the build unwinds in Q3 and that higher carrying cost is recovered in pricing; we take finance cost to ₹900 cr for FY27E (was ₹760 cr) and keep ₹830-870 cr after. Trade credits (~₹8,500 cr per the call) stay in our net debt, against management\'s view.',
    'Food & FMCG margin fell to 3.2% as AWL spends on quick commerce, modern trade and urban distribution. We cut FY27E to 4.0% (H1 4.4%, so ~3.6% in H2) and keep 4.6% / 5.0% for FY28-29E, below the "high single-digit" medium-term aspiration. Edible oils: H1 earned ~₹4,700 a tonne after Q1 was restated up by ₹32 cr; for H2 we keep the guided mid-single-digit volume and ₹4,200 a tonne for the 24-Sep duty cut, which lifts FY27E to ₹4,430 (was ₹4,400).',
    `Our FY27E EBITDA of ₹${n0(F.ebitda[0])} cr is in line with management's ~₹2,600 cr and implies H2 ₹${n0(h2E)} cr, ${Math.abs(r1((h2E / 1347 - 1) * 100))}% below H1, as industry essentials fall back toward the guide (~₹3,500 a tonne) and edible oils absorb the duty cut. Our FY27E revenue (₹${n0(F.sales[0])} cr) sits above management's ~₹85,000 cr run-rate because we hold Q2 edible-oil prices less the duty cut (~₹1,51,500 a tonne in H2); revenue does not drive the target, EBITDA does.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, less net debt incl. trade credits`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(1)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and multiple (12x Sep-28E EV/EBITDA: AWL's median forward multiple since Apr-2023 times the FMCG set's de-rating, derived at initiation); four weeks on, only the forecasts change. Higher FY28-29E EBITDA lifts the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 28-Oct-2026 close of ₹${M.price.last.toFixed(2)}. The stock fell ${Math.abs(r1((M.price.last / 176.35 - 1) * 100))}% on 28-Oct (from ₹176.35 on 27-Oct; −8.6% intraday) on the PAT decline. The DCF cross-check (₹${n0(dcf.value)}) still sits below the price, as at initiation: thin free cash flow after working capital, now swollen by the inventory build, is why we see BUY as a modest position.`,
    scen: [['Bear', SC.bear.tp, '10x: duty-cut stock losses as in FY24 (~₹3,700 a tonne), food margin ~3%'], ['Base', V.tp, '12x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '14x: ₹4,800 a tonne in oils, food ~20% growth above 5.5% margin, oleo ~₹4,000 a tonne']],
  },
  risks: [
    'Commodity and duty shocks: the 24-Sep duty cut and El Niño-driven palm prices can bring inventory and hedge losses (FY24: ₹2,937 a tonne).',
    `Working capital: if the ~₹6,000 cr inventory build does not unwind in Q3, finance cost stays near ₹240 cr a quarter (~₹960 cr a year against our ₹${n0(NA.interest[1])} cr for FY28E).`,
    'Food margins: investment in quick commerce and new geographies keeps the segment at ~3%, below our 4.6-5.0% for FY28-29E.',
    'Demand: a ~13% monsoon deficit and CPI near 6% (food ~7.5%, per the CEO) could slow rural staples volume; rural already grew slower than urban in H1.',
    'Industry essentials margin normalises to the ₹3,000-3,500 guide faster than we assume (our FY28-29E ₹3,600-3,700 a tonne).',
    'Net debt: we count ~₹8,500 cr of trade credits as debt; management does not. Excluding them would raise our EV-based value, so the risk to the target from this choice is upward.',
  ],
  estimates,
  keyFinNote: 'EBITDA is operational EBITDA (commodity-hedge results in cost of materials; FY23 and FY26 restated by GAM to that basis).',
  asOfNote: 'Written with information public by the close on 28-Oct-2026: the 27-Oct-2026 results filing, investor presentation and earnings call, results-day news (DSIJ, 28-Oct), and the 28-Oct closing price (Screener.in daily series). No pre-results consensus was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`AWL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}`);

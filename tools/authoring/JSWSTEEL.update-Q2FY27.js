// JSW Steel Q2FY27 results update (dated 26-Oct-2026, the trading day after the 23-Oct-2026 results; Friday board
// meeting, analyst call 5:30 pm IST). Writes data/raw/JSWSTEEL/research/updates/Q2FY27.json, read by public/update.html.
// New estimates/target come from data/models/JSWSTEEL.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js JSWSTEEL && node tools/authoring/JSWSTEEL.update-Q2FY27.js && node src/model.js JSWSTEEL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JSWSTEEL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JSWSTEEL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-26';
if (M.meta.asOf !== DATE) throw new Error(`JSWSTEEL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 26-Oct-2026 close). The company's own site was not fetched; figures are the press
// release / presentation as reported on results day, cross-checked with Screener's quarterly table.
const SRC = {
  pr: { t: 'JSW Steel Q2FY27 results press release (23-Oct-2026), as reported by PSU Connect', url: 'https://www.psuconnect.in/financial/jsw-steel-q2-results-record-production-sales-consolidated-pat-at-5-359-cr' },
  fp: { t: '5paisa, 23-Oct-2026 (volumes, mix, profit to owners, share reaction)', url: 'https://www.5paisa.com/blog/jsw-steel-q2-results-net-profit-rises-225-as-shares-fall-around-3' },
  call: { t: 'JSW Steel Q2FY27 earnings call, 23-Oct-2026 17:30 IST, as summarised by Sovrenn (26-Oct-2026 09:42 IST)', url: 'https://www.sovrenn.com/knowledge/jsw-steel-q2-fy27-concall-13-revenue-growth-usd-44-5-billion-net-debt-reduction-outlook' },
  cai: { t: 'CompoundingAI results analysis, 24-Oct-2026 (EBITDA per tonne, cash flow, exports, Ohio)', url: 'https://compoundingai.in/market-news/jswsteel-q2-fy27-results-analysis' },
  sahi: { t: 'Sahi, 23-Oct-2026 18:13 IST (street consensus PAT ₹4,752 cr; Q3 coking coal +US$25/t)', url: 'https://www.sahi.com/news/jsw-steel-posts-q2-net-profit-of-53-billion-against-16-2-billion-yoy' },
  kotak: { t: 'Kotak Institutional Equities Q2 preview, via NiftyTrader (22-Oct-2026)', url: 'https://www.niftytrader.in/markets/jsw-steel-q2-fy27-results-on-oct-23/' },
  bt: { t: 'Business Today, 26-Oct-2026 09:12 IST (Jefferies, Motilal Oswal, Systematix post-results views)', url: 'https://www.businesstoday.in/markets/stocks/story/jsw-steel-stock-brokerages-maintain-bullish-outlook-as-q2-net-profit-rises-three-times-563539-2026-10-26' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily price (close 26-Oct-2026)', url: 'https://www.screener.in/company/JSWSTEEL/consolidated/' },
};

// GAM's Q2 estimate = the path stated at initiation (assumptions as of 30-Sep-2026): FY27E sales 28.6 MT less Q1's
// 6.25 MT spread evenly over Q2-Q4 (7.45 MT); revenue per tonne ₹76,000 (FY27E); adjusted EBITDA ₹13,700/t for Q2-Q4
// (_marginWhy); reported EBITDA = adjusted less a third of the ₹400 cr FX line net of Q1's ₹88 cr; other income,
// finance cost and depreciation = FY27E less Q1, over three; 25% tax line (includes minorities) gives profit to owners.
const est = { vol: (28.6 - 6.25) / 3, nsr: 76000, ept: 13700 };
est.rev = est.vol * est.nsr / 10; est.adj = est.vol * est.ept / 10; est.ebitda = est.adj - (400 - 88) / 3;
est.pat = (est.ebitda + (2600 - 724) / 3 - (6900 - 1712) / 3 - (9028.75 - 2137) / 3) * 0.75; est.eps = est.pat / sh;
const act = { vol: 7.46, rev: 54486, adj: 9941, ebitda: 10120, pat: 5279, eps: 21.59 };
act.nsr = act.rev / act.vol * 10; act.ept = 13329;
const q1 = { vol: 6.25, rev: 47364, adj: 9373, ebitda: 9285, pat: 4651, eps: 19.02, ept: 14997 }; q1.nsr = q1.rev / q1.vol * 10;
const q2fy26 = { rev: 45152, ebitda: 7027, pat: 1623, eps: 6.64 };
const cons = { rev: 54888, pat: 4752, ept: 13744 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Sales volume (MT)', a: act.vol, e: est.vol, c: null, y: null, q: q1.vol, f: 'n2' },
    { k: 'Revenue per tonne (₹)', a: act.nsr, e: est.nsr, c: null, y: null, q: q1.nsr, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Adj. EBITDA (₹ cr)', a: act.adj, e: est.adj, c: null, y: null, q: q1.adj, f: 'n0' },
    { k: 'Adj. EBITDA per tonne (₹)', a: act.ept, e: est.ept, c: cons.ept, y: null, q: q1.ept, f: 'n0' },
    { k: 'EBITDA, reported (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the path implied by the initiation: 7.45 MT (FY27E 28.6 MT less Q1, over three quarters), ₹76,000/t, adjusted EBITDA ₹13,700/t; other income, finance cost and depreciation at FY27E less Q1, over three; 25% tax and minorities. Consensus: revenue and EBITDA/t (India) = Kotak preview; PAT = street consensus (Sahi). Q2FY26 included ~11 months of BPSL in the group (deconsolidated 27-Mar-2026): reported revenue +20.7% YoY, +31% pro forma; sales volume +13% YoY pro forma. Reported EBITDA (Screener operating profit) includes ₹179 cr of FX gain that adjusted EBITDA excludes.',
  src: [SRC.pr, SRC.fp, SRC.cai, SRC.scr, SRC.kotak, SRC.sahi],
};

// Operating metrics. The page's two small tables are labelled for IT services ("vertical", "geography", CC growth);
// here they hold sales by market and by end-use, with QoQ and YoY growth in % (volume).
const ops = {
  verticals: [['Consolidated sales (7.46 MT)', 19, 13], ['India sales (7.27 MT)', null, 14], ['Domestic sales (6.29 MT)', 18, 12], ['Exports (0.98 MT, 13% of India)', null, null], ['Value-added & special (4.11 MT)', null, 11]],
  geos: [['Institutional (4.15 MT)', null, 15], ['Automotive', null, 36], ['Appliances', null, 28], ['Renewables', null, 14], ['Flat products', null, 16]],
  kpis: [
    ['Crude steel production, consolidated (MT)', '7.27', '6.61', 'Record; India 7.07 MT; +5% YoY pro forma'],
    ['Capacity utilisation, India (%)', '~88', '', 'Vijayanagar BF-3 at ~90% in its first full quarter'],
    ['Adj. EBITDA per tonne (₹)', n0(act.ept), n0(q1.ept), 'Coking coal up, realisation down 3.6% QoQ'],
    ['Net debt (₹ cr)', '44,482', '46,157', 'Down ₹1,675 cr QoQ despite ~₹6,300 cr of capex'],
    ['Net debt / LTM EBITDA (x)', '1.28', '1.46', 'Net debt / equity 0.39x'],
    ['Capex (₹ cr)', '6,266', '4,869', 'H1 ₹11,136 cr; FY27 guidance ₹22,000-24,000 cr kept'],
    ['Operating cash flow, H1 (₹ cr)', '17,672', '', 'H1 free cash flow ₹7,068 cr'],
    ['US operations EBITDA (US$ m)', '~19', '', 'Ohio utilisation 62%; Italy rail mill US$7 m, flat'],
    ['Gross US$ debt exposure (US$ bn)', '~3.6', '', 'From over US$6 bn at the start of FY26'],
  ],
  src: [SRC.call, SRC.cai, SRC.fp],
};

const quotes = [
  ['Jayant Acharya, Jt. MD & CEO', 'The CAPEX bill does not rely significantly on positive steel prices.', 'call'],
  ['Jayant Acharya, Jt. MD & CEO', 'We generate enough cash to largely self-fund and manage a temporary cash gap given our strong liquidity headroom.', 'call'],
  ['Management (call)', 'Coking coal cost for the coming quarter: up about US$25 per tonne; domestic steel demand to grow 7-8% in FY27.', 'call'],
  ['Management (call)', 'JSW One volumes to rise in Q3 with full production from BF-3 and JVML; Karnataka captive mines (~4 MT) in Q4FY27; slurry pipeline by March 2027.', 'call'],
  ['CFO (call, as paraphrased)', 'Future cash generation ability will sustain even if prices or EBITDA margins come down.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const oldA = { vol: [28.6, 31.5, 34.5], nsr: [76000, 73000, 72300], ept: [14000, 12500, 12000] };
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
    ['Sales volume (MT)', oldA.vol, A.steelBuild.volume],
    ["Revenue per tonne (₹ '000)", oldA.nsr.map(v => v / 1000), A.steelBuild.nsr.map(v => v / 1000)],
    ["Adj. EBITDA per tonne (₹ '000)", oldA.ept.map(v => v / 1000), A.steelBuild.ebitdaPerTonne.map(v => v / 1000)],
  ],
};

const tpChg = Math.round((V.tp / prev.tp - 1) * 1000) / 10;
const sotp = V.sotp.parts, steel = sotp[0], jv = sotp.find(p => /JFE/.test(p.name)), nd = sotp.find(p => /net debt/i.test(p.name));
const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'JSWSTEEL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-23', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Record volumes carry a softer spread; FY27E EPS up 1.5% on lower interest, target ₹1,320 unchanged, HOLD',
  verdict: `Volumes on our path, realisation 4% light, profit 5% ahead on lower interest and depreciation. We cut FY27E revenue per tonne to ₹75,000, keep EBITDA per tonne at ₹14,000 and FY28-29E unchanged; target ₹${n0(V.tp)} (${tpChg === 0 ? 'unchanged' : `${tpChg}%`}). At ₹${n0(M.price.last)} (+6.3% on 26-Oct) the upside is ${Math.round(V.upside)}%: HOLD.`,
  takeaways: [
    `Record sales of 7.46 MT (+19% QoQ, +13% YoY pro forma; our path 7.45 MT) as Vijayanagar BF-3 ran at ~90%; revenue ₹${n0(act.rev)} cr (+15% QoQ) was 3.8% below our ₹${n0(est.rev)} cr because revenue per tonne fell 3.6% QoQ to ~₹73,000 (more exports, Aug-Sep price rises not yet in contracts).`,
    `Adjusted EBITDA ₹${n0(act.adj)} cr, ₹13,329/t (Q1 ₹14,997; our ₹13,700; Kotak ₹13,744): coking coal up, realisation down. Profit to owners ₹${n0(act.pat)} cr beat our ₹${n0(est.pat)} cr by 5% and the street (₹4,752 cr) by 11% on lower finance cost (₹1,602 cr) and higher other income.`,
    'Balance sheet keeps improving: net debt ₹44,482 cr (−₹1,675 cr QoQ) after ₹6,266 cr of capex; net debt / EBITDA 1.28x. H1 free cash flow ₹7,068 cr. FY27 capex guidance (₹22,000-24,000 cr) and the 29.75 MT production target kept.',
    'What changed: Q3 brings ~US$25/t more coking coal, but India flat prices are ~15% above August. We keep FY27E EBITDA at ₹14,000/t (H2 ~₹13,900) and cut only revenue per tonne; lower interest lifts FY27E EPS 1.5%. Valuation unchanged (9x Sep-28E EV/EBITDA).',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the volume leg of the initiation thesis: BF-3 ramped fast, H1 sales are 13.71 MT against our 28.6 MT for the year, and H2 needs 7.45 MT a quarter, just what Q2 delivered. Q3 should be higher still with full BF-3 and JVML volumes and BMM Ispat in the numbers.',
    'The spread is where the debate is. Q2 EBITDA per tonne fell ₹1,670 QoQ, a little more than our path, and Q3 adds ~US$25/t of coking coal (~₹1,800/t of steel at ~0.8 t of coal per tonne). Against that, Indian HRC is ~15% above August (Jefferies), and Q2 realised little of it. We hold H2 at ~₹13,900/t (FY27E ₹14,000) and do not chase the higher prices into FY28: safeguard duty steps down from Apr-2027 and ~7 MT of new capacity arrives across the industry. FY28E/FY29E stay at ₹12,500/₹12,000 per tonne, below the street (Systematix raised FY27E EBITDA by 14%, left FY28E unchanged).',
    `Below EBITDA, finance cost fell to ₹1,602 cr (−7% QoQ) as net debt fell; we cut FY27E interest to ₹6,600 cr and raise other income to ₹2,700 cr. FY27E profit to owners rises to ₹${n0(F.pat[0])} cr (EPS ₹${r1(ne[0])}); FY28-29E are unchanged. Q2 also carried a ₹276 cr stamp-duty charge relating to the JSW JFE JV (best estimate, per the call); we treat it as one-off.`,
  ],
  valuation: {
    rows: [
      ['Steel operations (EV/EBITDA, primary)', `${steel.mult}x Sep-28E adj. EBITDA ₹${n0(steel.metric)} cr`, Math.round(steel.perShare)],
      ['Less: net debt Sep-27E', `₹${n0(-nd.metric)} cr`, Math.round(nd.perShare)],
      ['JSW JFE JV (41.3% look-through, less 20%)', 'JFE\'s entry price', Math.round(jv.perShare)],
      ['SOTP target', 'incl. FX line, JSW Energy stake, minorities', V.tp],
      ['P/E (cross-check)', `${pe.multiple?.base || 18}x Sep-28E EPS`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.wacc)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method (sum of the parts: 9x Sep-28E EV/EBITDA for steel, less Sep-27E net debt, plus the JFE JV and JSW Energy stakes at market less 20%) and the multiple: the quarter does not change the evidence behind 9x (own median 8.8x since 2021). The JSW Energy stake stays marked at the 30-Sep-2026 close. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}): Sep-28E EBITDA is unchanged, and the FY27E cash gain is too small to move net debt by more than ~₹2/share. Upside ${Math.round(V.upside)}% from the 26-Oct-2026 close of ₹${n0(M.price.last)} (23-Oct: ₹1,185.50): HOLD. Post-results broker targets are ₹1,460-1,650 (all BUY); we sit below the street because our FY28E EBITDA per tonne (₹12,500) is ~11% under consensus.`,
    scen: [['Bear', SC.bear.tp, '8x; spreads fall to the FY23-26 average (~₹9,800/t) as the duty lapses; JV at book'], ['Base', V.tp, '9x Sep-28E EV/EBITDA, ₹12,500/t FY28E'], ['Bull', SC.bull.tp, '9x on higher EBITDA/t; JV and JSW Energy at market']],
  },
  risks: [
    'Steel prices: the Aug-Sep rally reverses, or the safeguard duty is cut faster than scheduled (11.5% to Apr-2027, 11% to Apr-2028).',
    'Coking coal: Q3 already carries +US$25/t; a further spike hits EBITDA per tonne before prices respond.',
    'Execution: Dolvi Phase-III (by Sep-2027), JVML Phase-II and Utkal; ~₹1.3 lakh cr of capex over 4-5 years.',
    'Upside risk: realisations hold at the current level into FY28, where the street (~₹14,000/t) is above us.',
    'Overseas units (Ohio at 62% utilisation, Italy) and FX on ~US$3.6 bn of gross dollar debt.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 26-Oct-2026: the 23-Oct-2026 results and press release, the 23-Oct earnings call, results-day news and broker views published by 26-Oct, and the 26-Oct closing price (Screener.in daily series). Page gaps: the side panel shows "TCS IN" and "P/E" as the Bloomberg code and method (JSW: JSTL IN, SOTP EV/EBITDA), and the operating-metrics headings read "QoQ CC / YoY CC" (here: volume growth); the key-financials footnote on FY26 one-offs belongs to TCS.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`JSWSTEEL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} PAT ${Math.round(est.pat)} vs act ${act.rev} / ${act.pat}`);

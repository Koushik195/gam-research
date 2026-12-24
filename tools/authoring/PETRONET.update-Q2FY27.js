// Petronet LNG Q2FY27 results update (dated 3-Nov-2026, the trading day after the 2-Nov-2026 results; the
// earnings call was held at noon on 3-Nov-2026). Writes data/raw/PETRONET/research/updates/Q2FY27.json, read by
// public/update.html. New estimates/target/scenarios come from data/models/PETRONET.json; old estimates are the
// initiation's, from history.json. Usage: node src/model.js PETRONET && node tools/authoring/PETRONET.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PETRONET', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PETRONET.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-03';
if (M.meta.asOf !== DATE) throw new Error(`PETRONET model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 3-Nov-2026 close).
const SRC = {
  call: { t: 'Petronet LNG Q2FY27 earnings call, 3-Nov-2026 12:00 IST (hosted by ICICI Securities; transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=ce333f44-11ad-4ff0-9feb-55df877a6d07.pdf' },
  pr: { t: 'Petronet LNG Q2FY27 results (standalone), board meeting 2-Nov-2026, as reported by PSU Connect (2-Nov-2026)', url: 'https://www.psuconnect.in/Financial/petronet-lng-q2-results-net-profit-1235-cr/67513' },
  ani: { t: 'ANI via Devdiscourse, 2-Nov-2026 20:36 IST (volumes, utilisation, CEO comments)', url: 'https://www.devdiscourse.com/article/business/4000790-petronet-lngs-q2-net-profit-rises-53-to-rs-1235-crore-lng-throughput-increases' },
  cons: { t: 'Pre-results consensus (average of 15 brokers; EBITDA 14), Multibagg, 2-Nov-2026', url: 'https://www.multibagg.ai/market-pulse/articles/petronet-lng-q2-profit-forecast-cmvz488o900712cpc9hyske4u' },
  pl: { t: 'PL Capital, Petronet LNG Q2FY27 result update, 3-Nov-2026 (volume split, UoP waivers; BBG consensus)', url: 'https://www.plindia.com/ResReport/PLNG-3-11-26-PL.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closes', url: 'https://www.screener.in/company/PETRONET/consolidated/' },
};

// Q2FY27 actual (consolidated, Screener; standalone PAT Rs1,235 cr) vs the path implied by the initiation:
// volume ~215 TBTU (assumptions._volumeWhy), EBITDA ~Rs59/mmBtu for Q2-Q4 (_ebitdaWhy: core ~Rs52 plus ~Rs150 cr
// a quarter of trading gains). Revenue: Qatar long-term sales at the Q1 run-rate (31 TBTU) x Rs1,150/mmBtu, the
// rest tolled at Rs72, plus Rs37.5 cr other operating revenue. PAT: + a quarter of FY27E standalone other income
// (Rs640 cr interest + Rs35 cr misc)/4, less Q1 depreciation (Rs201 cr) and finance cost (Rs50 cr), 25.2% tax,
// plus a quarter of the FY27E JV share (Rs105 cr). EPS on 150.04 cr shares.
const est = { vol: 215, ebitda: 215 * 59 / 10 };
est.rev = 31 * 1150 / 10 + (215 - 31) * 72 / 10 + 150 / 4;
est.pat = (est.ebitda + (640 + 35) / 4 - 201 - 50) * (1 - 0.252) + 105 / 4; est.eps = est.pat / sh;
const act = { rev: 7202, ebitda: 1662, pat: 1256, eps: 8.38, vol: 231 };
const q1 = { rev: 5558, ebitda: 1535, pat: 1137, eps: 7.58, vol: 207 };
const q2fy26 = { rev: 11009, ebitda: 1117, pat: 830, eps: 5.54, vol: 228 };
const cons = { rev: 6011, ebitda: 1577, pat: 1139 };
const mg = o => o.ebitda / o.rev * 100, pm = o => o.ebitda / o.vol * 10;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'LNG processed (TBTU)', a: act.vol, e: est.vol, c: null, y: q2fy26.vol, q: q1.vol, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: q2fy26.rev, q: q1.rev, f: 'n0', note: 'Pass-through: moves with Qatar cargoes and LNG prices' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA per mmBtu (₹)', a: pm(act), e: pm(est), c: null, y: pm(q2fy26), q: pm(q1), f: 'n1' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(cons), y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated. GAM est. = the quarterly path implied by the initiation: ~215 TBTU at ~₹59/mmBtu (core ~₹52 plus ~₹150 cr of trading gains); revenue = 31 TBTU of Qatar sales at ₹1,150/mmBtu + tolling at ₹72; PAT adds a quarter of FY27E other income and JV share, less Q1 depreciation and interest, 25.2% tax. Consensus = average of 15 brokers before results (Multibagg; Bloomberg: EBITDA ₹1,510 cr, PAT ₹1,100 cr per PL). Margin % is not meaningful for a pass-through business: use ₹/mmBtu. Standalone PAT ₹1,235 cr (+53% YoY).`,
  src: [SRC.scr, SRC.pr, SRC.cons, SRC.pl],
};

const ops = {
  verticals: [
    ['Total volume (231 TBTU)', 11.6, 1.3],
    ['Dahej (216 TBTU)', 12.5, 2.3],
    ['Kochi (15 TBTU)', 0, -11.8],
    ['Third-party / tolling (191 TBTU)', 8.5, 60.5],
    ['Long-term (Qatar) volume', 26.9, -69.7],
  ],
  geos: [
    ['EBITDA (₹1,662 cr)', 8.3, 48.8],
    ['EBITDA per mmBtu (₹71.9)', -3.0, 46.8],
    ['Efficiency gains (₹658 cr)', 33.2, null],
    ['EBITDA ex efficiency gains (₹1,004 cr)', -3.6, -6.7],
    ['PAT, consolidated (₹1,256 cr)', 10.5, 51.3],
  ],
  kpis: [
    ['Dahej utilisation (%)', '73', '66', 'On the expanded 22.5 mmtpa; 92% in Q2FY26 on 17.5 mmtpa'],
    ['Overall utilisation (%)', '64', '58', 'Q2FY26: 78%'],
    ['Qatar cargoes delivered (Jul-Sep)', '6 of 28', 'n.a.', 'Force majeure continues; Q-Flex cargoes that crossed Hormuz, not catch-up'],
    ['Operational & commercial efficiency gains (₹ cr)', '658', '494', 'Replaces the trading/inventory gain disclosure; Q2FY26 ₹41 cr'],
    ['Regas (service) revenue (₹ cr)', '1,272', 'n.a.', 'From the call'],
    ['UoP waivers / impairment in EBITDA (₹ cr)', '~130', 'n.a.', 'PL: EBITDA ₹1,790 cr before them'],
    ['Forex loss on lease liabilities (₹ cr)', '27', 'n.a.', 'Ship charters (Ind AS 116)'],
    ['Capex (₹ cr)', '1,626 (H1)', '', 'FY27 target ~₹9,000 cr reiterated; petchem spend to date ₹3,300 cr'],
    ['Interim dividend (₹/share)', '7', '7 (FY26)', 'Absolute dividend held through the capex cycle'],
  ],
  src: [SRC.call, SRC.ani, SRC.pl, SRC.scr],
};

const quotes = [
  ['Saurav Mitra, Director (Finance) & CFO', 'This has been our best ever second quarter as well as our best ever half year in terms of both PBT and PAT.', 'call'],
  ['Debabrata Satpathy, CGM (F&A)', 'From now onwards, we will give only guidance on one figure, which is the gain from operational and commercial efficiencies, which is INR 658 crores.', 'call'],
  ['Saurav Mitra, Director (Finance) & CFO', 'Our business model actually is such that whenever the spot prices are high, we tend to gain through our trading activities and operational efficiencies. And whenever the spot prices are low, then the long-term volumes, they come in, and our margins are protected.', 'call'],
  ['Vivek Mittal, GGM (Marketing)', 'In the month of -- or from July to September, they were to deliver 28 cargoes. They were able to deliver 6 cargoes.', 'call'],
  ['Vivek Mittal, GGM (Marketing)', 'We are very hopeful that before the contract starts, everything will be certified and proven. (on the April-2028 Dahej contract renewals)', 'call'],
  ['Saurav Mitra, Director (Finance) & CFO', 'We have been able to place all the major orders and the project progress is on schedule. (H1 capex ₹1,626 cr)', 'call'],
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
    ['LNG volume processed (TBTU)', [870, 1010, 1080], [898, 1010, 1080]],
    ['EBITDA per mmBtu (₹)', [62.6, 61.5, 60.5], [70.7, 62.3, 60.5]],
    ['Capex (₹ ’00 cr)', [85, 90, 55], [65, 100, 65]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const chgPat = i => r1((F.pat[i] / old.pat[i] - 1) * 100);
const out = {
  symbol: 'PETRONET', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-02', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Spot-price windfall carries a record quarter; the earnings that set value barely move. SELL retained',
  verdict: `A clear beat (EBITDA +31% vs our path, +5% vs consensus), but from ₹658 cr of "efficiency gains" that fade when spot LNG normalises. We raise FY27E EPS by ${chgPat(0)}% and FY28E by ${chgPat(1)}%; the target rises 2% to ₹${n0(V.tp)}. At ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% above our target: SELL.`,
  takeaways: [
    `Volume 231 TBTU (+12% QoQ, +1% YoY; our ~215): offtakers kept replacing Qatar with US, Oman and African cargoes, so third-party tolling reached 191 TBTU and Dahej ran at 73% of 22.5 mmtpa. Qatar delivered only 6 of 28 scheduled cargoes.`,
    `EBITDA ₹${n0(act.ebitda)} cr (₹71.9/mmBtu) vs our ₹${n0(est.ebitda)} cr and consensus ₹1,577 cr; PAT ₹${n0(act.pat)} cr (+51% YoY) vs consensus ₹1,139 cr. ₹658 cr (40%) of EBITDA is the renamed trading/inventory gain (Q1 ₹494 cr, Q2FY26 ₹41 cr); without it EBITDA was ₹1,004 cr, 7% lower YoY.`,
    'Management stopped splitting trading and inventory gains, and the CFO describes them as a hedge that pays when spot is high and is replaced by Qatar volume when spot falls: we treat them as temporary, not as a higher base.',
    `What changed: FY27E EBITDA +17% (₹${n0(F.ebitda[0])} cr: H2 gains of ~₹850 cr, volume 898 TBTU); FY28E +1% (small residual gains); FY29E unchanged. Capex is behind plan (H1 ₹1,626 cr of ~₹9,000 cr). The 9.5x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was that Petronet\'s value rests on the regas tariff and on what Dahej earns after the Qatar contract is renewed from 2028, and that the current quarters are flattered by a spot-price windfall. Q2 confirms both halves: volume held up better than we expected because offtakers bring their own cargoes, and the windfall was larger (₹658 cr against the ~₹150 cr a quarter we had pencilled in). Neither changes the FY28-29E earnings we value.',
    `We raise FY27E EPS by ${chgPat(0)}% to ₹${r1(ne[0])}: volume 898 TBTU (was 870) and EBITDA ₹70.7/mmBtu (was 62.6), with efficiency gains of ~₹500 cr in Q3 and ~₹350 cr in Q4 while the force majeure lasts and spot stays at US$20-25. FY28E rises ${chgPat(1)}% (₹62.3/mmBtu: ~₹80 cr of residual gains in Q1FY28); FY29E is unchanged at ₹60.5 (Dahej tariff on the renewed Qatar volume held flat). Core EBITDA, before gains and UoP waivers, was ~₹49/mmBtu in Q2, below the ₹52 we assume for the base business: if that persists, FY28E is at risk.`,
    'Capex is the other change: ₹1,626 cr in H1 against ~₹9,000 cr guided. We move ~₹2,000 cr from FY27E into FY28-29E (FY27E ₹6,500 cr), which keeps more cash on deposit and adds ~₹50 cr a year of interest. No petchem EBITDA before FY30. The contingent claim from the suspended ship charters (₹625 cr, with counter-claims) is not provided for; we flag it as a risk.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA + net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `Method and multiple unchanged: 9.5x Sep-28E EPS, derived at initiation from Petronet's own forward-P/E median since 2021 adjusted for the gas peers' de-rating. Five weeks on, only the earnings change, and the FY27 windfall sits outside the valuation year. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 3-Nov-2026 close of ₹${n0(M.price.last)}. The stock rose 4.0% on 2-Nov (₹289.5 to ₹300.95) and 0.7% on 3-Nov. Post-results targets we found are higher: PL ₹322 (Accumulate, 10x Sep-28E EPS of ~₹32) and Nomura ₹345 (Buy, as reported); the gap is our lower FY28-29E EBITDA per mmBtu after the 2028 renewal.`,
    scen: [['Bear', SC.bear.tp, '8.5x: force majeure through FY27, Dahej re-contracted ~10% lower from 2028, petchem late'], ['Base', V.tp, '9.5x Sep-28E'], ['Bull', SC.bull.tp, '10x: Qatar back in Q4FY27, Dahej ~90% of 22.5 mmtpa, tariff escalation continues past 2028']],
  },
  risks: [
    'Upside: efficiency gains persist into FY28 if the Strait of Hormuz stays disrupted and spot LNG stays at US$20-25 (each ₹500 cr a year is ~₹2.5 of EPS).',
    'Upside: the 2028 Dahej renewal holds the current tariff with escalation, or the new 5 mmtpa is tied up on take-or-pay terms quickly.',
    'Downside: a sharp fall in spot prices reverses inventory gains before Qatar volume returns.',
    'Downside: the ship-charter dispute (₹625 cr of claims), petchem cost or schedule overruns, and a weak Kochi until the Bengaluru pipeline is linked.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 3-Nov-2026: the 2-Nov-2026 results and results-day news, the 3-Nov-2026 earnings call (the transcript was filed later), PL Capital\'s 3-Nov-2026 result note, the pre-results consensus, and the 3-Nov-2026 closing price (Screener.in). Quarterly figures are consolidated (Screener). The key-financials footnote on FY26 one-offs is part of the page template and does not apply to Petronet; the "QoQ CC / YoY CC" columns of the operating tables are plain QoQ / YoY % changes.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`PETRONET Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.ebitda} / ${act.pat}`);

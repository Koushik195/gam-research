// Coromandel International Q2FY27 results update (dated 13-Nov-2026). Results were filed after market on
// 6-Nov-2026 (press release 17:18 IST); the earnings call was held on 12-Nov-2026, the morning after the
// Cabinet approved the rabi 2026-27 NBS rates (11-Nov). We date the note the trading day after the call, so the
// call and the rabi rates are both public. Writes data/raw/COROMANDEL/research/updates/Q2FY27.json.
// Usage: node src/model.js COROMANDEL && node tools/authoring/COROMANDEL.update-Q2FY27.js && node src/model.js COROMANDEL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'COROMANDEL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'COROMANDEL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A0 = { nutG: [10, 8, 7], nutM: [9.2, 11, 11.2], cpM: [15.5, 16, 16.5] }; // initiation drivers (assumptions of 30-Sep-2026)
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-13';
if (M.meta.asOf !== DATE) throw new Error(`COROMANDEL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by 13-Nov-2026). The company's website refuses automated downloads (HTTP 406), so the
// investor presentation was not read; the press release and call transcript come from the BSE filings.
const SRC = {
  pr: { t: 'Coromandel press release "Posts Q2 FY27 Results", BSE/NSE filing, 6-Nov-2026 (17:18 IST)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/7c1aaa62-7d72-4c3b-bc84-18291d7da9e5.pdf' },
  call: { t: 'Coromandel Q2 & H1 FY27 earnings call, 12-Nov-2026 (hosted by Systematix; transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=cc45c852-ef70-4438-8a93-45f15e7f51ff.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit excl. other income) and price series', url: 'https://www.screener.in/company/COROMANDEL/consolidated/' },
  nbs: { t: 'News On AIR: Cabinet approves NBS rates for rabi 2026-27 (11-Nov-2026)', url: 'https://newsonair.gov.in/govt-approves-nutrient-based-subsidy-for-rabi-2026-27-to-ensure-affordable-fertilisers-for-farmers/' },
  elara: { t: 'Business Upturn: Elara Capital upgrades Coromandel to Buy, target ₹2,490 (13-Nov-2026)', url: 'https://businessupturn.com/finance/stock-market/brokerages/coromandel-international-shares-elara-upgrades-on-rabi-subsidy-increase/' },
  mosl: { t: 'Motilal Oswal: Buy maintained, target cut to ₹2,400 (13-Nov-2026), via StockAnalysis', url: 'https://stockanalysis.com/quote/nse/COROMANDEL/forecast/' },
};

// GAM's Q2 estimate = the path implied by the initiation. Revenue: FY27E revenue (₹35,421 cr) less Q1 actual
// (₹8,165 cr) split over Q2-Q4 in FY26's seasonal shares (Q2 = ₹9,654 cr of ₹24,437 cr = 39.5%). EBITDA margin:
// Q1FY27's 9.3%, because the initiation assumed kharif costs at US$1,700/t phosphoric acid and relief only in H2
// from the rabi rates. Below EBITDA, Q1's run-rate: D&A ₹203 cr, other income ₹50 cr, finance cost ₹89 cr, tax 26%;
// EPS on 29.50 cr shares.
const est = { rev: (35421 - 8165) * 9654 / (9654 + 8779 + 6004) };
est.ebitda = est.rev * 756 / 8165; est.dep = 203; est.int = 89; est.pat = (est.ebitda - 203 + 50 - 89) * 0.74; est.eps = est.pat / 29.5;
const act = { rev: 10294, ebitda: 942, dep: 152, int: 138, oi: 54, pat: 523, eps: 18.1 };
const q1 = { rev: 8165, ebitda: 756, dep: 203, int: 89, pat: 382, eps: 12.91 };
const q2fy26 = { rev: 9654, ebitda: 1147, dep: 102, int: 102, pat: 793, eps: 27.31 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E revenue less Q1 split in FY26's Q2-Q4 seasonal shares (39.5% in Q2), Q1's 9.3% EBITDA margin (relief only from the rabi rates in H2), Q1's run-rate D&A, other income and finance cost, 26% tax. Below EBITDA, D&A was ₹152 cr (our ₹203 cr) and finance cost ₹138 cr (our ₹89 cr). No pre-results consensus found (no poll or broker preview located). Company-reported EBITDA ₹944 cr and total income ₹10,348 cr (incl. other income). PAT is total profit; EPS is on profit attributable to owners (₹534 cr: minorities absorbed NACL's loss).`,
  src: [SRC.pr, SRC.scr, SRC.call],
};

const ops = {
  verticals: [['Consolidated revenue', r1((act.rev / q1.rev - 1) * 100), r1((act.rev / q2fy26.rev - 1) * 100)], ['Consolidated EBITDA', r1((act.ebitda / q1.ebitda - 1) * 100), r1((act.ebitda / q2fy26.ebitda - 1) * 100)],
    ['Crop protection revenue (company)', null, 22], ['CP exports, standalone', null, 44], ['NACL revenue (₹374 cr)', r1((374 / 381 - 1) * 100), -18]],
  geos: [['DAP+NPK primary sales (~10 lakh t)', r1((10 / 10.1 - 1) * 100), r1((10 / 14.1 - 1) * 100)], ['DAP+NPK production (7.7 lakh t)', -15, null], ['SSP sales (1.9 lakh t)', r1((1.9 / 2.2 - 1) * 100), -13],
    ['Industry DAP+NPK consumption, H1 (104 lakh t)', null, r1((104 / 121 - 1) * 100)], ['Industry NPK consumption, H1 (60 lakh t)', null, r1((60 / 77 - 1) * 100)]],
  kpis: [
    ['Phosphatic market share, H1 (%)', '19', '17 (H1FY26)', 'Gained share while cutting primary sales to protect working capital'],
    ['Subsidy share of revenue (%)', '81', '83 (Q2FY26)', 'Subsidy businesses 58% of EBITDA (72% a year earlier)'],
    ['Standalone CP PBIT margin (%)', '16', '18', 'H1 17%; high-cost carry-over inventory, softer agchem prices'],
    ['NACL EBITDA (₹ cr)', '12', '~42', 'Q1 margin ~11%; Q2 ~3% on high-cost inventory'],
    ['Subsidy received in quarter (₹ cr)', '3,086', '1,392', 'Further ~₹1,200 cr in October'],
    ['Subsidy receivable, Sep (₹ cr)', '3,535', '3,199 (Sep-25)', 'Claims cleared up to the fourth week of September'],
    ['Retail stores', '~1,300', '~1,220', '+80 in Q2; target 2,000 in two years'],
    ['Finance cost (₹ cr)', '138', '89', 'Acceptances on imports at peak prices'],
    ['New NPK granulation train', 'Feb-2027', 'Q4FY27', 'On schedule; full utilisation targeted for FY28'],
  ],
  src: [SRC.pr, SRC.call, SRC.scr],
};

const quotes = [
  ['S Sankarasubramanian, MD & CEO', 'Q2 was an unprecedentedly challenging quarter for the industry. We had multiple headwinds coming together at the same time.', 'call'],
  ['S Sankarasubramanian, MD & CEO', 'Our primary sale for the quarter was down significantly by 30% to 10 lakh tons ... It was a conscious call taken by the company to moderate the primary sale and production to manage the working capital.', 'call'],
  ['S Sankarasubramanian, MD & CEO', 'Our value addition is restored now. The challenge here is not the margin per se, but it is more of a volume. How do we revive the consumption?', 'call'],
  ['S Sankarasubramanian, MD & CEO', 'I think we should be able to come closer to what we have been talking about in the past from Q3 onwards.', 'call'],
  ['S Sankarasubramanian, MD & CEO', 'NP grades, like 20:20, which has seen a very sharp increase from INR1,350 per bag to INR2,100, there we expect moderation to happen. It can be minimum 10%-15% of moderation.', 'call'],
  ['S Sankarasubramanian, MD & CEO', 'It is a one-off aberration [at NACL] ... due to significant margin pressure after carryover of high-cost inventory.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const nutNew = A.segments[0], cpNew = A.segments[1];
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
    ['Nutrient revenue growth (%)', A0.nutG, nutNew.growth],
    ['Nutrient EBITDA margin (%)', A0.nutM, nutNew.marginPct],
    ['Crop protection EBITDA margin (%)', A0.cpM, cpNew.marginPct],
    ['Finance cost (₹ cr)', [400, 370, 370], A.interest],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const ch = (a, b) => r1((a / b - 1) * 100);
const out = {
  symbol: 'COROMANDEL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-06', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Kharif washout as expected; rabi subsidy fixes the margin, not yet the volume. SELL retained',
  verdict: `A miss on our path (EBITDA ${ch(act.ebitda, est.ebitda)}%, PAT ${ch(act.pat, est.pat)}%) in a quarter management calls "unprecedentedly challenging". The rabi NBS rates lift our H2 margins, offset by weaker crop protection and higher finance cost: FY27-29E EPS ${ch(ne[0], oe[0])}% / ${ch(ne[1], oe[1])}% / ${ch(ne[2], oe[2])}%, target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). The stock has rallied to ₹${n0(M.price.last)} on the subsidy news: ${Math.abs(Math.round(V.upside))}% downside, SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+6.6% YoY) was 4% below our path; EBITDA ₹${n0(act.ebitda)} cr (−18% YoY, margin ${r1(mg(act))}%) 6% below. Fertiliser drove it: DAP+NPK primary sales −30% to ~10 lakh t as rainfall was 20-30% short in AP/Telangana/Karnataka/Maharashtra and NP grades hit ₹2,100 a bag against DAP pegged at ₹1,350. Market share still rose to 19% (H1).`,
    `PAT ₹${n0(act.pat)} cr (−34% YoY) was ${Math.abs(ch(act.pat, est.pat))}% below our ₹${n0(est.pat)} cr: lower D&A (₹152 cr vs ₹203 cr in Q1) only partly offset a jump in finance cost to ₹138 cr (acceptances on imports at peak prices).`,
    'Crop protection: revenue +22% on exports (+44%), but standalone PBIT margin fell to 16% (19.5% a year ago) and NACL earned EBITDA of just ₹12 cr on ₹374 cr of revenue (high-cost inventory). We cut CP margins by 100-200 bp.',
    'What changed: the Cabinet approved rabi NBS rates ~64% above last rabi (11-Nov) plus a sulphur subsidy; management says "value addition is restored" and EBITDA/t should come "closer to" past levels from Q3. We raise nutrient margins (FY27E +60 bp, FY28-29E +20 bp) but cut FY27E nutrient growth to 8%. Net: EPS broadly unchanged; 15x Sep-28E P/E kept.',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the initiation\'s central call: kharif FY27 was a margin and volume washout because inputs (sulphur, ammonia, phosphoric acid at US$1,700/t) outran the subsidy. Our path had the margin roughly right (9.2% vs our 9.3%); the miss is volume, which management chose to cut to protect working capital, and a step-up in finance cost.',
    'The swing factor we flagged at initiation, the rabi NBS rates, has come in favourably: ~64% above the previous rabi, with a sulphur subsidy and MRP cuts of 10-15% expected on NP grades. That restores value addition for H2 and removes the worst bear case (inadequate subsidy). We now model a nutrient EBITDA margin of ~10.5% in H2FY27 (9.8% for FY27E, was 9.2%) and 11.2% / 11.4% in FY28-29E. Volume is the open question: industry NPK consumption fell 22% in H1, the Framework for Fertilizer Sale pilot and state bans on non-subsidy products are new frictions, and the granulation train (Feb-2027) adds capacity into that.',
    'Crop protection is weaker than we thought: NACL is near break-even and management now speaks of two to three years for new registrations. We cut CP EBITDA margin to 13.5% / 15.0% / 16.0% (was 15.5% / 16.0% / 16.5%). Below EBITDA, lower D&A (7.0% of gross block) offsets higher finance cost. Net, FY27-29E EPS moves by +1.5% / −0.2% / +1.0%: the quarter re-mixes our earnings rather than changing them.',
    `The market has priced a full recovery: the stock rose from ₹1,758 at our initiation to ₹${n0(M.price.last)} (about +7% in the week of the rabi rates), and post-results broker targets are ₹2,400 (Motilal Oswal) and ₹2,490 (Elara) on 25x-plus FY28E. At 15x our Sep-28E EPS of ₹${r1(pe.metric)}, the stock trades at ~${r1(M.price.last / pe.metric)}x on our numbers: we see no reason to pay a premium-to-history multiple for a subsidy-regulated earnings stream that just fell 34%.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (15x P/E on Sep-28E EPS: the stock's 17.5x forward median since 2021 less the sector's de-rating at initiation) and roll nothing forward. The quarter changes the earnings path, not the evidence behind the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 13-Nov-2026 close of ₹${n0(M.price.last)}. Our target sits well below every post-results broker target (₹2,400-2,490): the gap is the multiple (15x vs 25x+), not the earnings.`,
    scen: [['Bear', SC.bear.tp, '12x: rabi volumes fail to recover, ammonia re-spikes, NACL stalls'], ['Base', V.tp, '15x Sep-28E; nutrient margin 11.2% in FY28E'], ['Bull', SC.bull.tp, '19x: full value addition, EBITDA/t towards ₹6,500, CP compounding 20%+']],
  },
  risks: [
    'Upside risk to our SELL: the market keeps paying 20-25x for the agri-solutions story (retail, specialty nutrients, CDMO/fluorination), as the brokers do.',
    'Upside: rabi volumes rebound sharply with MRP cuts and a neutral El Niño for kharif FY28; the granulation train runs full from day one.',
    'Downside: Framework for Fertilizer Sale, state bans on non-subsidy products and reasonable-margin guidelines cap volumes or margins.',
    'Raw materials: ammonia "has started spiking" again; any re-spike before the next NBS reset hits Q4.',
    'NACL: recovery takes longer than our 15% FY28E CP margin implies; further write-downs of acquired assets.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 13-Nov-2026: the 6-Nov-2026 results and press release, the 12-Nov-2026 earnings call, the 11-Nov-2026 rabi NBS approval, results-week news and broker notes, and the 13-Nov closing price (Screener.in). The investor presentation on the company website could not be downloaded (the site refuses automated access), so segment rupee figures are not shown.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`COROMANDEL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} EPS ${est.eps.toFixed(2)}; EPS chg ${ne.map((v, i) => ch(v, oe[i])).join('/')}`);

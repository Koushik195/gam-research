// UltraTech Cement Q2FY27 results update (dated 21-Oct-2026: results and call on Mon 19-Oct-2026 after market;
// 20-Oct-2026 was a market holiday (Dussehra), so the next trading day is 21-Oct-2026).
// Writes data/raw/ULTRACEMCO/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/ULTRACEMCO.json; old estimates are the initiation's (history.json).
// Usage: node tools/authoring/ULTRACEMCO.update-Q2FY27.assump.js && node src/model.js ULTRACEMCO &&
//        node tools/authoring/ULTRACEMCO.update-Q2FY27.js && node src/model.js ULTRACEMCO
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ULTRACEMCO', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ULTRACEMCO.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-21';
if (M.meta.asOf !== DATE) throw new Error(`ULTRACEMCO model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, CB = AS.cementBuild;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 21-Oct-2026 close). The call was held on 19-Oct-2026 after the board meeting; its
// transcript was filed with BSE on 27-Oct-2026, so quotes are cited to the call date.
const SRC = {
  call: { t: 'UltraTech Q2FY27 earnings call, 19-Oct-2026 (K C Jhanwar, MD; Atul Daga, CFO; transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=3892cb51-dbcd-43ad-955f-fe9fafe54003.pdf' },
  ppt: { t: 'UltraTech Q2FY27 investor presentation, filed with BSE/NSE 19-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=abada049-22e4-4ac0-8c18-1ff1787555a7.pdf' },
  pr: { t: 'UltraTech Q2FY27 press release, 19-Oct-2026 (Aditya Birla Group)', url: 'https://www.adityabirla.com/media/press-releases/ultratech-delivers-strong-q2-fy27-performance-net-sales-up-189-pat-up-213-domestic-volumes-up-138/' },
  nt: { t: 'NiftyTrader, 19-Oct-2026 19:54 IST (results, share price, LSEG consensus via Reuters)', url: 'https://www.niftytrader.in/markets/ultratech-cement-q2-fy27-profit-share-fall/' },
  brk: { t: 'NiftyTrader, 21-Oct-2026 12:58 IST (broker target changes after the results)', url: 'https://www.niftytrader.in/markets/?p=32412' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income) and daily closes', url: 'https://www.screener.in/company/ULTRACEMCO/consolidated/' },
};

// Q2FY27 actual (Screener consolidated; PAT and EPS attributable to owners), our implied Q2 estimate and LSEG consensus.
// GAM's Q2 path from the initiation: consolidated volume = Q2FY26 (38.22 / 1.129 = 33.85 MT) x 1.11 (FY27E volume
// growth); revenue per tonne = Q2FY26's Rs5,792 x 1.025 (FY27E NSR growth); EBITDA per tonne = Q1's Rs1,214 less the
// Rs130-140/t QoQ cost rise guided at the Q1 call with flat prices (~Rs1,080); PAT adds a quarter of FY27E other
// income (Rs112 cr), less a quarter of FY27E finance cost (Rs488 cr), depreciation ~Rs1,225 cr, tax+minorities 25.5%.
const vq2fy26 = 38.22 / 1.129;
const est = { vol: vq2fy26 * 1.11 }; est.rps = 19607 / vq2fy26 * 10 * 1.025; est.ept = 1214 - 135;
est.rev = est.vol * est.rps / 10; est.ebitda = est.vol * est.ept / 10;
est.pat = (est.ebitda + 450 / 4 - 1950 / 4 - 1225) * (1 - 0.255); est.eps = est.pat / sh;
const act = { vol: 38.22, rev: 23295, ebitda: 3719, pat: 1493.8, eps: 50.69 };
const q1 = { vol: 41.31, rev: 24648, ebitda: 5015, pat: 2599.3, eps: 88.21 };
const q2fy26 = { vol: vq2fy26, rev: 19607, ebitda: 3089, pat: 1232, eps: 41.79 };
const cons = { rev: 22378, pat: 1705 };
for (const o of [est, act, q1, q2fy26]) { o.m = o.ebitda / o.rev * 100; o.eptA = o.ebitda / o.vol * 10; }
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Sales volume (MT)', a: act.vol, e: est.vol, c: null, y: q2fy26.vol, q: q1.vol, f: 'n2' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue per tonne (₹)', a: act.rev / act.vol * 10, e: est.rps, c: null, y: q2fy26.rev / q2fy26.vol * 10, q: q1.rev / q1.vol * 10, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: act.m, e: est.m, c: null, y: q2fy26.m, q: q1.m, f: 'pct', bp: true },
    { k: 'EBITDA per tonne (₹)', a: act.eptA, e: est.eptA, c: null, y: q2fy26.eptA, q: q1.eptA, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarter implied by the initiation: volume = Q2FY26 × 1.11 (FY27E growth), revenue per tonne = Q2FY26 × 1.025, EBITDA per tonne = Q1's ₹1,214 less the ₹130-140/t cost rise guided for Q2 (₹${n0(est.ept)}), other income and finance cost at a quarter of FY27E, depreciation ₹1,225 cr, tax and minorities 25.5%. Consensus = LSEG (via Reuters). EBITDA on Screener's basis (operating profit before other income); the company's operating EBITDA is ₹3,721 cr, ₹974/t. Q2FY26 volume backed out from the +12.9% YoY growth.`,
  src: [SRC.ppt, SRC.scr, SRC.nt],
};

const ops = {
  // The page labels these two tables "Industry vertical" / "Geography" with QoQ/YoY columns (shared renderer).
  verticals: [['Grey cement, domestic (volume 35.94 MT)', (35.94 / 39.2 - 1) * 100, 13.8], ['White cement, domestic (0.52 MT)', null, 2.6], ['Overseas grey + white (1.75 MT)', null, -1.4], ['Consolidated volume (38.22 MT)', (38.22 / 41.31 - 1) * 100, 12.9], ['Revenue: grey cement domestic (₹18,603 cr)', null, 16.0], ['Revenue: ready-mix concrete (₹2,338 cr)', null, 29.1], ['Revenue: construction chemicals (₹421 cr)', null, 48.4], ['Revenue: overseas (₹1,302 cr)', null, 27.2]],
  geos: [['North (volume, mgmt)', null, 20], ['South (volume, 15-20%, mgmt)', null, 17.5], ['West (volume, ~10%)', null, 10], ['Central (volume, ~10%)', null, 10], ['East (volume, ~5%: floods)', null, 5], ['Industry demand (mgmt estimate)', null, 10]],
  kpis: [
    ['Op. EBITDA per tonne, company basis (₹)', '974', '1,214', `Q2FY26 ₹914 (+₹60 YoY); Screener basis ₹${n0(act.eptA)}`],
    ['Grey cement realisation, domestic (₹/t)', '5,176', '5,218', '+2% YoY, (0.8%) QoQ; spot prices ~5% above the Q2 average (CFO)'],
    ['Fuel cost (₹/t)', '1,030', '918', '+14% YoY, +12% QoQ; fuel ₹2.09/\'000 kcal (₹1.80 in Q1), pet coke ~US$180/t'],
    ['Logistics / raw material / packing (₹/t)', '1,136 / 718 / 216', '1,151 / 697 / 232', 'Lead distance 358 km (−8 km YoY); packing +30% YoY on crude'],
    ['Other costs (₹/t)', '692', '543', '−6% YoY: fixed costs +4% vs volume +13.8%'],
    ['Capacity utilisation (%)', '71', '81', '66% in Q2FY26; North and South >70%, East and Central ~60%'],
    ['Grey cement capacity (MTPA)', '210.1', '205.5', '4.6 MTPA commissioned in Sep-26 (Petnikota 3.6); 242.9 MTPA by FY28E'],
    ['Net debt (₹ cr) / net debt to EBITDA', '10,085 / 1.26x', '9,829 / 0.94x', 'Previous = Mar-26; ~₹5,000 cr of 7.25% NCDs; below 1x by Mar-27 (CFO)'],
    ['H1FY27 capex (₹ cr)', '5,882', '–', 'FY27 guidance kept at ~₹10,000 cr'],
    ['Trade share / green power (%)', '65.1 / 48', '–', 'UltraTech brand volume +20.2% YoY; ~2 GW green captive power'],
  ],
  src: [SRC.ppt, SRC.call, SRC.pr],
};

const quotes = [
  ['Atul Daga, CFO', 'In the second half of September, prices turned firmly upwards ... We exited September in trade at least about 3% above the Q1 average ... The run rate we take into Q3 is materially better.', 'call'],
  ['Atul Daga, CFO', 'Spot realization today are 5% higher than 2Q.', 'call'],
  ['Atul Daga, CFO', 'Fuel costs have risen from INR45 a bag to INR51.5 per bag ... These cost pressures ... are here for some more time.', 'call'],
  ['Atul Daga, CFO', 'Other fixed costs per ton were 6% lower for us than the last year, even after absorbing new capacity because absolute fixed costs grew only 4%, well below the volume growth of 13.8%.', 'call'],
  ['Atul Daga, CFO (asked whether EBITDA per tonne stays higher YoY in the next two quarters)', 'That\'s the intention.', 'call'],
  ['Atul Daga, CFO', 'We are at 1.26x net debt EBITDA at the end of September \'26. But by the end of March, I will be below 1x net debt to EBITDA.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OLD = { volume: [171.2, 186.6, 201.5], nsr: [5880, 5995, 6115], ept: [1150, 1250, 1300] };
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
    ['Sales volume (MT)', OLD.volume, CB.volume],
    ['Revenue per tonne (₹)', OLD.nsr, CB.nsr],
    ['EBITDA per tonne (₹)', OLD.ept, CB.ebitdaPerTonne],
  ],
};

const B = V.blend.methods, sotp = B.find(m => m.key === 'sotp'), pe = B.find(m => m.key === 'pe'), dcf = B.find(m => m.key === 'dcf');
const cp = V.sotp.parts[0];
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const chgE = i => r1((ne[i] / oe[i] - 1) * 100);
const pcs = i => { const v = chgE(i); return v < 0 ? `(${Math.abs(v)}%)` : `+${v}%`; };
const out = {
  symbol: 'ULTRACEMCO', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-19', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Volumes and price mix beat; fuel takes the margin. Exit prices +5% carry H2: estimates broadly unchanged, HOLD',
  verdict: `Revenue ${r1((act.rev / est.rev - 1) * 100)}% above our path on volume and mix, but EBITDA ${r1((1 - act.ebitda / est.ebitda) * 100)}% and PAT ${r1((1 - act.pat / est.pat) * 100)}% below it (PAT ${r1((1 - act.pat / cons.pat) * 100)}% below LSEG consensus) as fuel rose 12% QoQ. With spot prices 5% above the Q2 average we leave FY27E EBITDA per tonne at ₹1,150 and move FY27-29E EPS by ${pcs(0)} / ${pcs(1)} / ${pcs(2)}. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock offers ${r1(V.upside)}% upside: ${rating}.`,
  takeaways: [
    `Volume 38.22 MT (+12.9% YoY; domestic grey +13.8% vs industry ~10%), revenue ₹${n0(act.rev)} cr (+18.8% YoY), ${r1((act.rev / est.rev - 1) * 100)}% above our path and ${r1((act.rev / cons.rev - 1) * 100)}% above consensus: RMC +29%, construction chemicals +48%, overseas +27%; grey realisation ₹5,176/t (+2% YoY, −0.8% QoQ).`,
    `EBITDA ₹${n0(act.ebitda)} cr (+20% YoY), ₹${n0(act.eptA)}/t on Screener's basis (company ₹974/t, +₹60 YoY) vs our ~₹${n0(est.eptA)}: fuel ₹1,030/t (+12% QoQ, pet coke ~US$180/t), other costs +28% QoQ on lower monsoon-quarter volume. PAT to owners ₹${n0(act.pat)} cr (+21% YoY) missed our ₹${n0(est.pat)} cr and LSEG's ₹${n0(cons.pat)} cr; finance cost jumped 22% QoQ after ₹5,000 cr of NCDs.`,
    'Exit is better than the quarter: trade prices rose ₹7-10 a bag in late September and spot realisations are ~5% above the Q2 average (CFO), against fuel at ~₹2.2/\'000 kcal (from ₹2.09). Management intends EBITDA per tonne to stay above last year in H2; 4.6 MTPA was commissioned in September and 242.9 MTPA is on track for FY28.',
    `What changed: FY27E volume 172.5 MT (was 171.2) and revenue per tonne ₹6,095 (was ₹5,880; mix, RMC and the new Ultravolt cables); EBITDA per tonne unchanged at ₹1,150 / 1,250 / 1,300, higher finance cost. EPS ${pcs(0)} / ${pcs(1)} / ${pcs(2)}; the 14x Sep-28E EV/EBITDA is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the two halves of the initiation thesis: UltraTech keeps taking share (13.8% domestic grey growth against an industry near 10%, utilisation 71% vs 66%, operating leverage cutting other costs per tonne 6% YoY), but fuel and price decide earnings. The miss against our path is almost all fuel (₹1,030/t, +12% QoQ, as the West Asia conflict flared again) and a seasonal jump in fixed costs per tonne; realisations were stable, not weak.',
    `H2 is where the year is decided. We assume H2 volume +11% YoY (92.97 MT), revenue per tonne ₹6,150 (Q2 ₹6,095 plus the ~5% grey price exit, part given back in the festive weeks) and EBITDA per tonne ₹1,200 (H2FY26 ₹1,138; H1FY27 ₹1,098), so FY27E stays at ₹1,150/t. That needs prices to hold: every ₹100/t on H2 EBITDA per tonne is ~₹930 cr of EBITDA (~5% of FY27E). We keep FY28-29E per-tonne EBITDA at ₹1,250 / 1,300: India Cements' cost programme and the capacity ramp are unchanged, and fuel remains the swing factor.`,
    'Revenue rises more than EBITDA: RMC (+29%), construction chemicals and, from September, Ultravolt wires and cables (₹1,800 cr capex, ~₹1,100 cr spent or committed; mature in FY28) add revenue at lower margin, so the revenue per tonne measure moves up ~4% while EBITDA per tonne does not. Finance cost rises (Q2 ₹552 cr) with net debt at 1.26x EBITDA; capex guidance stays ~₹10,000 cr.',
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary, SOTP)', `${cp.mult}x Sep-28E EBITDA ₹${n0(cp.metric)} cr, less Sep-27E net debt, minorities at book; Star Cement stake at market less 20%`, Math.round(sotp.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 14x Sep-28E EV/EBITDA (UltraTech's own forward median of 18.9x since Apr-2021 × the cement sector's −25% move against five-year medians, set at initiation); the quarter changes the path of earnings, not the evidence on the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(V.upside)}% above the 21-Oct-2026 close of ₹${n0(M.price.last)}. The stock closed at ₹10,650 on 19-Oct (Screener) as the results came out and rose ~1.9% on 21-Oct. Post-results broker targets (₹13,000-14,623: Jefferies, BofA, Nomura, Citi, CLSA, HSBC, Prabhudas Lilladher) are all above ours: the street pays a higher multiple for UltraTech's share gains.`,
    scen: [['Bear', SC.bear.tp, '12.5x: new capacity meets slower demand, fuel stays high, EBITDA/t back to ~₹1,000-1,050'], ['Base', V.tp, '14x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '19x (own median): fuel normalises, India Cements on plan, EBITDA/t ~₹1,340-1,390 in FY28-29E']],
  },
  risks: [
    'Fuel: pet coke at ~US$180/t and imported coal blending; another leg of the West Asia conflict would lift costs faster than prices.',
    'Prices: the late-September increase may not hold through the festive weeks; the industry is adding ~100 MTPA of grinding capacity over FY27-28.',
    'Demand: a weak monsoon may soften rural housing with a lag; East (floods) and road construction are slow.',
    'Execution: India Cements turnaround and the Ultravolt cables ramp (new business, lower margin, working capital).',
    'Upside risk: the street sits 15-30% above our target; sustained share gains and the H2 price exit could prove our 14x multiple too low.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 21-Oct-2026: the 19-Oct-2026 results, investor presentation, press release and earnings call, results-day news, broker notes reported on 21-Oct-2026, and the 21-Oct closing price (Screener.in). 20-Oct-2026 was a market holiday.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ULTRACEMCO Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} vs act ${act.ebitda}; est PAT ${Math.round(est.pat)} vs act ${act.pat}`);

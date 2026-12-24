// JSW Cement Q2FY27 results update (dated 28-Oct-2026, the trading day after the 27-Oct-2026 results; March year-end,
// so Jul-Sep 2026 is Q2FY27). Writes data/raw/JSWCEMENT/research/updates/Q2FY27.json, read by public/update.html.
// New estimates, target and scenarios come from data/models/JSWCEMENT.json; old estimates are the initiation's
// (history.json); old drivers are the frozen initiation's (public/frozen/JSWCEMENT.json).
// Usage: node src/model.js JSWCEMENT && node tools/authoring/JSWCEMENT.update-Q2FY27.js && node src/model.js JSWCEMENT
// Do NOT run tools/authoring/JSWCEMENT.js after this for the initiation: it is guarded and exits once asOf has moved.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JSWCEMENT', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JSWCEMENT.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'JSWCEMENT.json'), 'utf8'));
const A0 = FZ.research.assumptions, cb = A.cementBuild, cb0 = A0.cementBuild;
const DATE = '2026-10-28';
if (M.meta.asOf !== DATE) throw new Error(`JSWCEMENT model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (A0.asOf !== '2026-09-30') throw new Error('public/frozen/JSWCEMENT.json is not the 30-Sep-2026 initiation');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => (a / b - 1) * 100;
const ab = v => Math.abs(Math.round(v));

// Price: no exchange-close file holds JSWCEMENT for 28-Oct, so the engine falls back to Screener's weekly point
// (23-Oct). The update uses the actual close (Screener.in daily series, NSE).
const CLOSE = 115.18, PREV_CLOSE = 116.61; // 28-Oct and 27-Oct-2026 closes
if (!(M.price.lastDate === DATE && Math.abs(M.price.last - CLOSE) < 0.005)) console.warn(`NOTE: engine price ₹${M.price.last} (${M.price.lastDate}) is not the ${DATE} close ₹${CLOSE}; add CLOSE JSWCEMENT ${DATE} ${CLOSE} before publishing`);
const upside = (V.tp / CLOSE - 1) * 100;
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';

// Sources (all public by the close on 28-Oct-2026).
const SRC = {
  ppt: { t: 'JSW Cement Q2 FY2027 results presentation, 27-Oct-2026 (filed with BSE/NSE at 19:58 IST, after the market)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=7affadb2-f88f-4531-a46a-77184f1a43b5.pdf' },
  call: { t: 'JSW Cement Q2 & H1 FY27 results conference call, 28-Oct-2026 10:30 IST (transcript filed with BSE/NSE afterwards)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=18468ded-33c0-4fec-aed9-97a9c95a83ca.pdf' },
  pl: { t: 'PL Research (Prabhudas Lilladher), JSW Cement Q2FY27 result update, 28-Oct-2026 (BUY, TP ₹133 from ₹132; its pre-results estimates)', url: 'https://plindia.com/ResReport/JSWCEMEN-28-10-26-PL.pdf' },
  tb: { t: 'Trade Brains, 28-Oct-2026 10:45 IST: Q2 results and the ₹1,078 cr Vijayanagar/Dolvi expansion', url: 'https://tradebrains.in/indian-markets/jsw-cement-q2-revenue-up-33-yoy-to-1912-cr-as-board-approves-1078-cr-capacity-expansion-in-vijayanagar-and-dolvi-12759798' },
  pti: { t: 'PTI via HDFC Sky, 28-Oct-2026 11:30 IST: Q2 net profit ₹77.63 cr, revenue +33%', url: 'https://hdfcsky.com/news/jsw-cement-q2-net-profit-rises-to-rs-77-63-revenue-jumps-33-pc' },
  cw: { t: 'Construction World, 8-Oct-2026: JSW Cement and Shiva Cement boards approve the merger (5 JSW Cement shares for 41 Shiva shares)', url: 'https://www.constructionworld.in/cement-news/jsw-cement-boards-approve-proposed-shiva-cement-merger/98436' },
  scr: { t: 'Screener.in quarterly results (consolidated; "Profit for EPS" = profit to owners) and daily price series (28-Oct-2026 close ₹115.18)', url: 'https://www.screener.in/company/JSWCEMENT/consolidated/' },
};

// GAM's implied Q2 estimate = the path in the initiation (assumptions of 30-Sep-2026). Volume: cement in existing markets
// +7% on Q2FY26's 1.64 MT plus Nagaur at ~70% of 2.5 MTPA (Motilal Oswal, cited at initiation); GGBS at the FY27E rate
// (+6.4%) on 1.38 MT; clinker = the FY27E 0.4 MT less Q1's 0.14 MT over three quarters. Realisations: the rest-of-year
// averages implied by FY27E after Q1 (cement ₹4,850 on 9.9 MT after Q1's ₹4,951 on 2.34 MT; GGBS ₹3,760 on 6.15 MT
// after ₹3,807 on 1.33 MT); clinker ₹3,100/t; RMC (₹850 cr - Q1 ₹180 cr) / 3; other ₹15 cr. EBITDA: "Q2 per-tonne costs
// stay near Q1" and the North at break-even (management): Q1's ex-North ₹979/t less the lower Q2 prices at Q1 costs, on
// the ex-North volume, plus zero for Nagaur. PBT adds ~₹33 cr other income (initiation) and deducts a third of FY27E
// depreciation and finance cost left after Q1; PAT at 24% tax. Minorities are not modelled (as at initiation).
const q1 = { vol: 3.81, cem: 2.34, ggbs: 1.33, rev: 1896.4, cnsr: 4951, gnsr: 3807, ebitda: 298.6, exN: 336, exNept: 979, pbt: 190.1, pat: 153.5, own: 160.6, dep: 97.5, int: 97.4 };
q1.clk = q1.vol - q1.cem - q1.ggbs; q1.eps = q1.own / sh;
const est = { cem: 1.64 * 1.07 + 2.5 * 0.70 / 4, ggbs: 1.38 * cb0.ggbsVol[0] / 5.78, clk: (cb0.clinkerVol[0] - q1.clk) / 3 };
est.vol = est.cem + est.ggbs + est.clk;
est.cnsr = (cb0.cementVol[0] * cb0.cementNsr[0] - q1.cem * q1.cnsr) / (cb0.cementVol[0] - q1.cem);
est.gnsr = (cb0.ggbsVol[0] * cb0.ggbsNsr[0] - q1.ggbs * q1.gnsr) / (cb0.ggbsVol[0] - q1.ggbs);
est.rev = (est.cem * est.cnsr + est.ggbs * est.gnsr + est.clk * cb0.clinkerRpt[0]) / 10 + (cb0.rmc[0] - 180) / 3 + cb0.other[0] / 4;
est.exNvol = 1.64 * 1.07 + est.ggbs + est.clk;
est.pxEff = (1.64 * 1.07 * (q1.cnsr - est.cnsr) + est.ggbs * (q1.gnsr - est.gnsr)) / est.exNvol;
est.ebitda = est.exNvol * (q1.exNept - est.pxEff) / 10; est.ept = est.ebitda / est.vol * 10;
est.pbt = est.ebitda + 33 - (FZ.forecast.F.dep[0] - q1.dep) / 3 - (A0.interest[0] - q1.int) / 3;
est.pat = est.pbt * 0.76; est.eps = est.pat / sh;
// Actuals: consolidated (results presentation p.16-25; Screener). PAT to owners = after the minorities' share of Shiva
// Cement's loss (Screener "Profit for EPS" ₹85 cr; PL ₹853 mn).
const act = { vol: 3.93, cem: 2.29, ggbs: 1.47, rev: 1912.1, cnsr: 4781, gnsr: 3749, ebitda: 277.8, exN: 274.8, exNept: 821, pbt: 100.8, pat: 77.6, own: 85.3 };
act.ept = 708; act.eps = act.own / sh; // company basis (₹/t on unrounded volume)
const ly = { vol: 3.11, cem: 1.64, rev: 1436.4, cnsr: 4638, ebitda: 267.5, pbt: 121.3, pat: 75.4, own: 86.4 };
ly.ept = 860; ly.eps = ly.own / sh; q1.ept = 784; // company basis
const PL = { vol: 3.78, rev: 1844.9, ebitda: 265.1, ept: 701, own: 92.6 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'PL Research est.', 'Var. vs PL', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Sales volume (MT)', a: act.vol, e: est.vol, c: PL.vol, y: ly.vol, q: q1.vol, f: 'n2' },
    { k: 'Cement volume (MT)', a: act.cem, e: est.cem, c: null, y: ly.cem, q: q1.cem, f: 'n2' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: PL.rev, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Cement realisation (₹/t)', a: act.cnsr, e: est.cnsr, c: null, y: ly.cnsr, q: q1.cnsr, f: 'n0' },
    { k: 'Operating EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: PL.ebitda, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(PL), y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'EBITDA per tonne (₹)', a: act.ept, e: est.ept, c: PL.ept, y: ly.ept, q: q1.ept, f: 'n0', note: 'Ex-North ₹821/t (Q1 ₹979)' },
    { k: 'PBT before exceptional items (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, consolidated (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n1', note: 'Before minorities, the basis of our forecasts' },
    { k: 'PAT to owners (₹ cr)', a: act.own, e: null, c: PL.own, y: ly.own, q: q1.own, f: 'n1' },
    { k: 'EPS to owners (₹)', a: act.eps, e: null, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: cement ${est.cem.toFixed(2)} MT (existing markets +7%, Nagaur ~70% of 2.5 MTPA), GGBS +6.4%, realisations at the rest-of-year averages implied by FY27E after Q1 (cement ₹${n0(est.cnsr)}/t, GGBS ₹${n0(est.gnsr)}/t); EBITDA = Q1's ex-North ₹979/t less ₹${n0(est.pxEff)}/t for the lower prices at Q1 costs, on ${est.exNvol.toFixed(2)} MT ex-North, with Nagaur at break-even = ₹${n0(est.ebitda)} cr (₹${n0(est.ept)}/t); PBT adds ~₹33 cr other income and deducts a third of FY27E depreciation and finance cost left after Q1; 24% tax; minorities not modelled. PL Research's pre-results estimates are shown as consensus (no poll found); its PAT is to owners. Owners' PAT is ₹7.7 cr above consolidated PAT because Shiva Cement's minorities absorb 33.77% of its loss.`,
  src: [SRC.ppt, SRC.scr, SRC.pl, SRC.pti],
};
// Ops: per-tonne figures from the results presentation (p.17-22) and the call. QoQ / YoY in %.
const ops = {
  verticalsHead: 'Volume, price and unit profit', geosHead: 'Unit costs (₹ per tonne)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    ['Total volume, 3.93 MT', 3.1, 26.1],
    ['Cement volume, 2.29 MT', -2.2, 39.5],
    ['Cement volume ex-North (management)', null, 13],
    ['GGBS volume, 1.47 MT', 10.5, 6.5],
    ['Cement realisation, ₹4,781/t', -3.4, 3.1],
    ['GGBS realisation, ₹3,749/t', -1.5, 1.7],
    ['Operating EBITDA per tonne, ₹708', r1(pc(708, 784)), r1(pc(708, 860))],
    ['Ex-North EBITDA per tonne, ₹821', r1(pc(821, 979)), r1(pc(821, 860))],
  ],
  geos: [
    ['Raw materials incl. traded goods, ₹1,108', r1(pc(1108, 1323)), r1(pc(1108, 1023))],
    ['Power and fuel, ₹977', r1(pc(977, 802)), r1(pc(977, 725))],
    ['Fuel cost per Mcal, ₹1.84', r1(pc(1.84, 1.80)), r1(pc(1.84, 1.49))],
    ['Logistics, ₹1,091 (lead 294 km)', 0, 3.4],
    ['Employee cost excl. ESOP, ₹254', r1(pc(254, 255)), r1(pc(254, 260))],
    ['Other expenses incl. packing, ₹733', 1.0, 7.6],
  ],
  kpis: [
    ['Grinding capacity (MTPA)', '25.1', '24.1', 'Nagaur +1.0 MTPA commissioned 6-Oct-2026 (3.5 MTPA there); clinker 9.74 MTPA incl. the Fujairah JV'],
    ['Nagaur (North) utilisation', '75%', '55%', 'North volume 0.58 MT incl. ~0.13 MT clinker; EBITDA ~₹3 cr (break-even); ₹650-700/t guided for Q4FY27'],
    ['Ex-North operating EBITDA (₹ cr)', '274.8 (₹821/t)', '336 (₹979/t)', '+3% YoY; cement volume East +20%, South +13% YoY'],
    ['Trade share / clinker factor', '52% / 58%', '51% / –', 'Blended cement 62%; more OPC sold in the North to fill the kiln'],
    ['Green power share', '~41%', '~30%', '36 MW wind and 19 MW WHRS added (167 MW); 50-55% share guided'],
    ['Blended fuel cost (₹/Mcal)', '1.84', '1.80', '₹2.10 in Q3 (~₹90/t on cement); pet coke spot ₹3.08-3.17/Mcal; stocks last to Dec-Jan'],
    ['Net debt (₹ cr) / to TTM EBITDA', '4,287 / 3.26x', '3,856 / 2.95x', 'Cash ₹159 cr (Q1 ₹357 cr); average cost of debt 7.67%; FX loss in finance cost'],
    ['Capex, cash (₹ cr)', '483', '~337', 'H1 ₹820 cr; FY27 ₹2,300 cr and FY28 ₹2,000 cr guidance kept'],
    ['RMC revenue (₹ cr)', '~170', '~180', 'Margins "very minimal" while plants scale up; no FY27 guidance'],
    ['Projects approved 27-Oct-2026', '₹1,078 cr', '–', 'Vijayanagar 2 MTPA GGBS (₹509 cr, May-2028); Dolvi 2 MTPA grinding (₹569 cr, Oct-2028)'],
    ['Rajasthan (RIPS) incentive', 'Not booked', 'Not booked', '₹650 cr over 10 years; booked once the entitlement certificate arrives'],
  ],
  src: [SRC.ppt, SRC.call, SRC.tb],
};

const quotes = [
  ['Nilesh Narwekar, CEO', 'Happy to announce that at Nagaur, we have achieved EBITDA breakeven in quarter 2.'],
  ['Narinder Kahlon, Director Finance & CFO', 'As all of you are aware, pet coke prices are at very high levels, and this will create more cost pressure in the coming quarter.'],
  ['Nilesh Narwekar, CEO', 'INR1.84 per MCal is moving up to INR2.10 per MCal, which translates to approximately INR90 a ton increase in cement cost, based on our clinker factor.'],
  ['Management, Q&A (North EBITDA per tonne)', 'It should be hitting about probably INR650 to INR700 in Q4.'],
  ['Management, Q&A (trade prices outside the East)', 'We are not seeing the reflection of the price in the market as we stand. We are anyways price takers.'],
  ['Management, Q&A (GGBS)', 'We will see a small slowdown in FY28, but then the number starts going up once we have additional slag coming, both at Dolvi and Vijayanagar.'],
  ['Management, Q&A (leverage)', 'We have a mandate to keep the net debt to EBITDA below 3. We will continue to be around 3 for maybe a year or so more.'],
].map(([who, text]) => ({ who, text, src: SRC.call.t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'Operating EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT, before minorities (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Cement volume (MT)', cb0.cementVol, cb.cementVol],
    ['Total volume (MT)', cb0.volume, cb.volume],
    ['Cement realisation (₹/t)', cb0.cementNsr, cb.cementNsr],
    ['EBITDA per tonne (₹)', cb0.ebitdaPerTonne, cb.ebitdaPerTonne],
    ['Finance cost (₹ cr)', A0.interest, A.interest],
  ],
};
const chE = i => r1(pc(F.ebitda[i], old.ebitda[i])), chP = i => Math.round(pc(ne[i], oe[i]));

// Derived figures for the text (from the sources above or this build).
const r5 = v => Math.round(v / 5) * 5;
const h1 = { ebitda: 298.6 + act.ebitda, vol: 7.73 }, h1ept = 745; // company basis (₹576.4 cr on unrounded volume)
const h2vol = cb.volume[0] - h1.vol, h2ept = (F.ebitda[0] - h1.ebitda) / h2vol * 10;
const FV = FZ.forecast.dcf, MB = A.valuation.parts[0].multiple;
const ev = V.blend.methods.find(m => m.key === 'sotp'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const P = V.sotp.parts, op = P[0], nd = P[1], op0 = FV.sotp.parts[0], nd0 = FV.sotp.parts[1];
const seg = A.segments[0], sv = (cb.volume[1] + cb.volume[2]) / 2, per50 = sv * 50 / 10 * op.mult / sh;
const scEpt = d => [1, 2].map(i => r5(F.sales[i] * (seg.marginPct[i] + d) / 100 / cb.volume[i] * 10));
const bullE = scEpt(A.scenarios.bull.segments.cement.marginDelta), bearE = scEpt(A.scenarios.bear.segments.cement.marginDelta);
const shivaSh = 9.96 * 5 / 41; // cr JSW Cement shares for the minorities' ~9.96 cr Shiva shares
const out = {
  symbol: 'JSWCEMENT', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price: CLOSE, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Nagaur breaks even and volume beats, but ₹708/t and dearer fuel cut the margin path. EPS cut ${ab(chP(2))}-${ab(chP(0))}%, TP ₹${n0(V.tp)}, ${rating}`,
  verdict: `A mixed quarter: volume (3.93 MT) was ${r1(pc(act.vol, est.vol))}% above our path and revenue ${r1(pc(act.rev, est.rev))}% above, but EBITDA of ₹${n0(act.ebitda)} cr was ${ab(pc(act.ebitda, est.ebitda))}% below (₹708/t vs our ~₹${n0(est.ept)}) and consolidated PAT ${ab(pc(act.pat, est.pat))}% below. Fuel is rising instead of easing, so we cut EBITDA per tonne by ₹80-90 for FY27-29E; higher volume offsets part of it. EPS falls ${ab(chP(2))}-${ab(chP(0))}% and the target ${ab(pc(V.tp, prev.tp))}% to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${CLOSE} the stock is ${ab(upside)}% above the target: ${rating}, near the SELL line.`,
  takeaways: [
    `Volume 3.93 MT (+26% YoY, +3% QoQ; our path ${est.vol.toFixed(2)} MT): cement 2.29 MT (+40%; ex-North ~+13%, East +20%, South +13%), GGBS 1.47 MT (+6.5%, on our path). Revenue ₹${n0(act.rev)} cr (+33% YoY) beat our path by ${r1(pc(act.rev, est.rev))}% and PL Research by ${r1(pc(act.rev, PL.rev))}%, though cement realisation fell 3.4% QoQ to ₹4,781/t as more volume went East.`,
    `Operating EBITDA ₹${n0(act.ebitda)} cr (+4% YoY, -7% QoQ), ₹708/t vs our ₹${n0(est.ept)} and PL's ₹701. Nagaur broke even at 75% utilisation, as guided; the miss is the base business: ex-North ₹821/t (Q1 ₹979, a year ago ₹860) on lower prices, power and fuel +35% YoY per tonne (₹1.84/Mcal) and packing. PAT ₹${act.pat} cr (owners ₹${act.own} cr) as finance cost rose to ₹114.5 cr, including an FX loss.`,
    'H2 has two moving parts: Nagaur should reach ₹650-700/t by Q4 (new 1 MTPA mill, conveyor, WHRS, AFR: ₹550-600/t less clinker cost), but blended fuel rises to ₹2.10/Mcal in Q3 (~₹90/t on cement). October non-trade prices are up ₹10-30 a bag; trade prices rose only in the East. Net debt rose ₹431 cr QoQ to ₹4,287 cr (3.26x TTM EBITDA); ₹1,078 cr of new grinding (Vijayanagar GGBS, Dolvi) was approved.',
    `What changed: FY27E EBITDA/t ₹${cb.ebitdaPerTonne[0]} (was ${cb0.ebitdaPerTonne[0]}), FY28E ₹${cb.ebitdaPerTonne[1]} (was ${cb0.ebitdaPerTonne[1]}), FY29E ₹${cb.ebitdaPerTonne[2]} (was ${n0(cb0.ebitdaPerTonne[2])}); total volume ${cb.volume.join(' / ')} MT (was ${cb0.volume.join(' / ')}); finance cost +₹20-25 cr a year. EBITDA falls ${ab(chE(0))}% / ${ab(chE(1))}% / ${ab(chE(2))}%. The 11x Sep-28E EV/EBITDA multiple is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation was a HOLD because FY27 is a build year: Nagaur (North) had to reach break-even, GGBS growth had slowed to high single digits, and leverage was rising with capex. Q2 delivered the North on time (break-even at 75% utilisation) and GGBS on our path (+6.5%), and volume was better than we assumed. What went wrong is the rest of the business, which we had treated as steady: ex-North EBITDA fell to ₹821/t from ₹979 in Q1 as cement prices slipped with the East-heavy mix and fuel, packing and diesel costs rose. We had also assumed fuel would ease from Q3 as domestic coal and lignite replaced imports; management now guides it up to ₹2.10/Mcal.',
    `Volumes: H1 total volume was 7.73 MT (+20%). We now model FY27E at ${cb.volume[0]} MT (+21%; H2 ${r1(h2vol)} MT), slightly above the "high-teens" guide that H1 already beats: cement ${cb.cementVol[0]} MT (ex-North +8% in H2 and ~1.1 MT from Nagaur's 3.5 MTPA), GGBS ${cb.ggbsVol[0]} MT (unchanged) and clinker ${cb.clinkerVol[0]} MT (Nagaur sells clinker to run its kiln full until Dec-2027). FY28-29E total ${cb.volume[1]} / ${cb.volume[2]} MT (was ${cb0.volume[1]} / ${cb0.volume[2]}) on the higher base, Fujairah grinding from May-June 2027 and the extra 2.5 MTPA at Nagaur in Q4FY28; GGBS ${cb.ggbsVol[1]} MT in FY28E (management: "a small slowdown"). Cement realisation ₹${n0(cb.cementNsr[0])} / ${n0(cb.cementNsr[1])} / ${n0(cb.cementNsr[2])} (₹20 lower each year) for the East-heavy mix; RMC revenue trimmed (₹${cb.rmc[0]} cr in FY27E), which barely affects EBITDA.`,
    `Margins: H1 EBITDA/t was ₹${n0(h1ept)}. We assume ~₹${n0(r5(h2ept))} in H2 (ex-North ~₹865 as October prices and a 50-55% green-power share offset fuel; Nagaur ~₹300/t in Q3 and ₹650-700 in Q4), so FY27E ₹${cb.ebitdaPerTonne[0]}. FY28E ₹${cb.ebitdaPerTonne[1]} and FY29E ₹${cb.ebitdaPerTonne[2]} (was ${cb0.ebitdaPerTonne[1]} / ${n0(cb0.ebitdaPerTonne[2])}): fuel stays dear, Nagaur earns ~₹725/t in FY28E and reaches industry margins only after its second mill (management), and the Rajasthan incentive (~₹65 cr a year) starts once certified. Finance cost ₹${A.interest.join(' / ')} cr (was ${A0.interest.join(' / ')}). EPS ₹${ne.map(v => v.toFixed(2)).join(' / ')} (was ${oe.map(v => v.toFixed(2)).join(' / ')}), before Shiva Cement's minorities (~₹30 cr a year more to owners until the merger).`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${op.mult}x Sep-28E EBITDA ₹${n0(op.metric)} cr = ₹${n0(op.value)} cr; less net debt at Sep-27E ₹${n0(-nd.value)} cr and Shiva Cement minorities at market ₹137 cr`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.wacc)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (11x Sep-28E EV/EBITDA: JSW Cement's own one-year-forward median since listing, 12.3x, times the cement set's 11.4% de-rating; P/E and DCF as cross-checks). Four weeks on, only the earnings change: Sep-28E EBITDA falls ${ab(pc(op.metric, op0.metric))}% to ₹${n0(op.metric)} cr (each 1x ≈ ₹${r1(op.metric / sh)} a share) and net debt at Sep-27E rises to ₹${n0(-nd.value)} cr (was ₹${n0(-nd0.value)} cr). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${ab(upside)}% below the 28-Oct-2026 close of ₹${CLOSE}: HOLD under the house rule, but a close above ~₹${r1(V.tp / 0.95)} would make it a SELL (BUY at ₹${n0(V.tp / 1.15)} or less). The stock fell 1.2% on 28-Oct (from ₹${PREV_CLOSE}) and is ${r1(pc(CLOSE, prev.price))}% above the initiation price of ₹${prev.price}. The Shiva Cement merger approved on 29-Sep-2026 (5 JSW Cement shares for every 41) would issue ~${shivaSh.toFixed(2)} cr shares to its minorities, worth ~₹${n0(shivaSh * CLOSE)} cr, about the ₹137 cr we already deduct, so it does not move the target. PL Research (28-Oct) is at BUY ₹133 on 13x Sep-28E EV/EBITDA with FY28E EBITDA of ₹1,713 cr, below our ₹${n0(F.ebitda[1])} cr: the gap is the multiple, not the earnings.`,
    scen: [['Bear', SC.bear.tp, `${MB.bear}x: the North stays a price-taker, GGBS stalls on slag or the 2027 price reset, fuel stays above ₹2.10/Mcal; EBITDA/t ~₹${bearE[0]}-${bearE[1]} in FY28-29E`], ['Base', V.tp, `${MB.base}x Sep-28E EV/EBITDA`], ['Bull', SC.bull.tp, `${MB.bull}x (own median): Nagaur at industry margins after its second mill, fuel eases, RIPS booked; ~₹${n0(bullE[0])}-${n0(bullE[1])}/t`]],
  },
  risks: [
    `Fuel: blended cost goes to ₹2.10/Mcal in Q3 with pet coke at ₹3.08-3.17/Mcal spot; stocks last only to December-January. Each ₹50/t of EBITDA on Sep-28E volume moves the target by ~₹${n0(per50)}.`,
    'Balance sheet: net debt ₹4,287 cr is 3.26x TTM EBITDA, payables were ~80 days (raised on the call) and capex stays at ₹2,000-2,300 cr a year plus the new ₹1,078 cr of mills; management will stay "around 3" for about a year, and repo-linked rates are rising.',
    'Price and mix: the fastest growth is in the East, where prices were weakest; trade-price rises have not spread beyond the East, and the company calls itself a price-taker. The North adds a fourth region where the leaders set prices.',
    'GGBS: high-single-digit growth in FY27-28 (below the 14-15% market growth CRISIL expects), the JSW Steel slag contract resets in 2027, and new slag depends on JSW Steel\'s furnaces at Dolvi (CY2028) and Vijayanagar.',
    `Upside: the Rajasthan incentive (₹650 cr over 10 years, possibly with a catch-up), faster Nagaur absorption and October prices holding; our bull case (${MB.bull}x, ~₹${n0(bullE[0])}-${n0(bullE[1])}/t) is ₹${SC.bull.tp}. The Shiva merger needs approvals (12-14 months).`,
  ],
  estimates,
  keyFinNote: 'PAT and EPS for FY25-FY26 are to owners (FY26 after the ₹1,466 cr CCPS fair-value charge; adjusted PAT ₹668 cr); FY27-29E PAT is before Shiva Cement\'s minorities, whose share of its losses would add ~₹30 cr a year to owners\' profit. EBITDA is operating, before other income and the JV share. The FY26 dividend was ₹0.50 a share (the DPS row uses Screener\'s payout series, which runs a year late).',
  asOfNote: 'Written with information public by the close on 28-Oct-2026: the 27-Oct-2026 results and results presentation (filed 19:58 IST, after the market), the 28-Oct-2026 earnings call, PL Research\'s 28-Oct-2026 result update (its pre-results estimates), results-day news (Trade Brains, PTI), the 29-Sep-2026 Shiva Cement merger approval, and the 28-Oct close of ₹115.18 (Screener.in daily series, NSE).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`JSWCEMENT Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est vol ${est.vol.toFixed(2)} rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} (₹${Math.round(est.ept)}/t) PBT ${r1(est.pbt)} PAT ${r1(est.pat)} vs act ${act.vol}/${act.rev}/${act.ebitda}/${act.pbt}/${act.pat}; EBITDA chg ${[0, 1, 2].map(chE).join('/')}%; EPS chg ${[0, 1, 2].map(chP).join('/')}%; H1 ept ${Math.round(h1ept)} H2 ept ${Math.round(h2ept)}; bull ${bullE} bear ${bearE}; per50 ${r1(per50)}; Shiva shares ${shivaSh.toFixed(3)}`);

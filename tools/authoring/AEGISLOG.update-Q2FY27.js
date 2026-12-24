// Aegis Logistics Q2FY27 results update (dated 4-Nov-2026, the trading day after the 3-Nov-2026 earnings call; the
// results themselves were filed on the evening of 26-Oct-2026). Writes data/raw/AEGISLOG/research/updates/Q2FY27.json,
// read by public/update.html. New estimates, target and scenarios come from data/models/AEGISLOG.json; old estimates are
// the initiation's (history.json). Usage: node src/model.js AEGISLOG && node tools/authoring/AEGISLOG.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AEGISLOG', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AEGISLOG.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`AEGISLOG model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the close on 4-Nov-2026).
const SRC = {
  call: { t: 'Aegis Logistics & Aegis Vopak Terminals Q2FY27 earnings call, 3-Nov-2026 16:00 IST (transcript filed with BSE/NSE 10-Nov-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=8c4eb7ad-d42f-4a99-be61-fdce9aa0eb61.pdf' },
  res: { t: 'Aegis Logistics unaudited Q2FY27 results, filed 26-Oct-2026 (19:49 IST, per Sovrenn results calendar)', url: 'https://www.sovrenn.com/financial-results/aegis-logistics' },
  ppt: { t: 'Aegis Logistics corporate presentation, October 2026 (Tristar acquisition, capacities; BSE filing)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/0247d415-3494-4b7a-a23a-435e3141e9d2.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit; owners\' profit = "Profit for EPS") and daily price series (4-Nov-2026 close ₹1,224.9)', url: 'https://www.screener.in/company/AEGISLOG/consolidated/' },
};

// Q2FY27 actual vs the quarter implied by the initiation (assumptions.json at 30-Sep-2026):
//  gas EBITDA = throughput (FY27E 5,000 kt less Q1 1,124 kt, spread evenly: ~1,290 kt) x Rs1,000/t + distribution ~240 kt x
//  ~Rs8,000/t (the initiation's stated Q2 path) + ~Rs2 cr ammonia; liquids revenue (FY27E Rs760 cr less Q1 Rs178 cr)/3 at 74%;
//  gas revenue (FY27E Rs8,600 cr less Q1 Rs2,179 cr)/3; Screener EBITDA = segments less ~Rs15 cr unallocated; other income,
//  interest and depreciation at a quarter of FY27E (Rs390 / 200 / 227 cr); tax 23.5%, minorities ~Rs60 cr; 35.10 cr shares.
const est = { liqRev: (760 - 178) / 3, gasRev: (8600 - 2179) / 3, thr: (5000 - 1124) / 3, dist: 240 };
est.liqE = est.liqRev * 0.74; est.gasE = est.thr * 1000 / 1e4 + est.dist * 8000 / 1e4 + 2; est.seg = est.liqE + est.gasE;
est.rev = est.liqRev + est.gasRev; est.ebitda = est.seg - 15; est.pbt = est.ebitda + 390 / 4 - 200 / 4 - 227 / 4;
est.pat = est.pbt * (1 - 0.235) - 60; est.eps = est.pat / 35.1;
const act = { rev: 2213, liqRev: 187, liqE: 147, gasE: 309.25, seg: 456, ebitda: 434, pbt: 420, pat: 261, eps: 7.42, thr: 1340, dist: 241 };
const q1 = { rev: 2357, liqRev: 179, liqE: 137, gasE: 591, seg: 727, ebitda: 714, pbt: 719, pat: 484, eps: 13.80, thr: 1124, dist: 277 };
const yo = { rev: 2294, liqRev: 187 / 1.21, liqE: 147 / 1.27, gasE: 309.25 / 1.34, seg: 347, ebitda: 291, pbt: 310, pat: 180, eps: 5.12, thr: 1340 / 0.95, dist: 241 / 1.25 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yo.rev, q: q1.rev, f: 'n0' },
    { k: 'Liquids revenue (₹ cr)', a: act.liqRev, e: est.liqRev, c: null, y: yo.liqRev, q: q1.liqRev, f: 'n0' },
    { k: 'Liquids EBITDA (₹ cr)', a: act.liqE, e: est.liqE, c: null, y: yo.liqE, q: q1.liqE, f: 'n0' },
    { k: 'Gas EBITDA (₹ cr)', a: act.gasE, e: est.gasE, c: null, y: yo.gasE, q: q1.gasE, f: 'n0' },
    { k: 'Segment EBITDA, normalised (₹ cr)', a: act.seg, e: est.seg, c: null, y: yo.seg, q: q1.seg, f: 'n0' },
    { k: 'EBITDA, reported (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yo.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yo), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yo.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: yo.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yo.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarter implied by the initiation: LPG throughput ~1,290 kt at ₹1,000/t, distribution ~240 kt at ~₹8,000/t, liquids ₹194 cr at 74%, ₹15 cr unallocated, a quarter of FY27E other income/interest/depreciation, tax 23.5%, minorities ₹60 cr. Reported PAT ₹321 cr includes ~₹60 cr of minorities (Aegis Vopak 55.29% outside). Q1FY27 carried the Middle East war premium in LPG distribution (~₹17,300/t). No consensus poll found.',
  src: [SRC.res, SRC.call, SRC.scr],
};

const ops = {
  verticals: [['Revenue: Liquids', pc(act.liqRev, q1.liqRev), pc(act.liqRev, yo.liqRev)], ['Revenue: Gas (LPG)', pc(act.rev - act.liqRev, q1.rev - q1.liqRev), pc(act.rev - act.liqRev, yo.rev - yo.liqRev)], ['Revenue: total', pc(act.rev, q1.rev), pc(act.rev, yo.rev)], ['Volume: LPG throughput', pc(act.thr, q1.thr), -5.0], ['Volume: LPG distribution', pc(act.dist, q1.dist), 25.0]],
  geos: [['EBITDA: Liquids', pc(act.liqE, q1.liqE), pc(act.liqE, yo.liqE)], ['EBITDA: Gas', pc(act.gasE, q1.gasE), pc(act.gasE, yo.gasE)], ['EBITDA: segments', pc(act.seg, q1.seg), pc(act.seg, yo.seg)], ['EBITDA: reported', pc(act.ebitda, q1.ebitda), pc(act.ebitda, yo.ebitda)], ['PAT to owners', pc(act.pat, q1.pat), pc(act.pat, yo.pat)]],
  kpis: [
    ['LPG throughput (mn t)', '1.34', '1.12', '+19% QoQ, (5%) YoY; H1 2.46 mn t vs FY26 5.15 mn t'],
    ['LPG distribution (kt)', '241', '277', '+25% YoY; H1 518 kt (+54%), "well on our way" to 1 mn t in FY27'],
    ['Distribution EBITDA (₹/t)', '~7,000+', '~17,300', 'CFO: "a shade above INR7,000" in a normal quarter; FY24-25 ~₹3,600-4,300'],
    ['LPG sourcing (kt)', '90', '120', 'Lower as contracts expired (H1 210 kt)'],
    ['Liquids EBITDA margin (%)', '78.6', '76.5', 'Mumbai and JNPA tanks (high-realisation ports); ~₹3,000/CBM EBITDA expected this year'],
    ['Aegis Vopak (AVTL): revenue / EBITDA / PAT (₹ cr)', '271 / 212 / 96', '234 / 180 / 69', 'EBITDA +22% YoY; PAT down on finance cost and tax; throughput 1.1 mn t'],
    ['Cash and liquid investments (₹ cr)', '~6,400', '5,940 (Mar-26)', 'CFO: matches the Tristar consideration'],
    ['Capacity milestones', 'JNPA LPG bottling', 'Pipavav ammonia', 'JNPA bottling 35 ktpa from 15-Oct; JNPA liquids phase 1 (~100,000 KL) in Q3FY27'],
  ],
  src: [SRC.call, SRC.res, SRC.ppt],
};

const quotes = [
  ['Murad Moledina, CFO', 'In spite of all the problems of supply glut going away, we still have delivered INR7,000.', 'call'],
  ['Murad Moledina, CFO', 'EBITDA per ton in distribution is a shade about INR7,000 in the current quarter Q2, which is you can regard as a normal quarter.', 'call'],
  ['Murad Moledina, CFO', 'I believe this year, we may realize INR3,000 per CBM as EBITDA.', 'call'],
  ['Raj Chandaria, Chairman & MD', 'On the 13th of October 2026, we signed a definitive agreement to acquire 89.8% stake in Tristar Holdings Limited for a consideration of US$809 million ... we expect to complete this transaction in Q4 of FY27.', 'call'],
  ['Murad Moledina, CFO', 'INR6,400 crores of free cash, and this acquisition is exactly matching with what cash we have in our pocket.', 'call'],
  ['Raj Chandaria, Chairman & MD', 'The second half of the year promises to be as good, if not better. Generally speaking, we have a better second half.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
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
    ['LPG throughput (000 t)', [5000, 6000, 6900], [5250, 6200, 7100]],
    ['LPG distribution (000 t)', [1000, 1250, 1500], [1020, 1250, 1500]],
    ['Distribution EBITDA (₹/t)', [8900, 5000, 5000], [9550, 6000, 6000]],
    ['Liquids revenue (₹ cr)', [760, 900, 1040], [780, 936, 1086]],
    ['Liquids EBITDA margin (%)', [74, 74, 74], [77, 76.5, 76]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const epsChg = ne.map((v, i) => Math.round((v / oe[i] - 1) * 100));
const out = {
  symbol: 'AEGISLOG', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-26', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'The war premium is gone but ₹7,000/t stays; EPS up 8-13%, target to ₹675, still SELL',
  verdict: `A small miss on our path: segment EBITDA ₹${act.seg} cr was ${Math.abs(pc(act.seg, est.seg))}% and owners' PAT ₹${n0(act.pat)} cr ${Math.abs(pc(act.pat, est.pat))}% below our implied quarter (lighter gas EBITDA and higher interest). The news is the margin: LPG distribution earned ~₹7,000/t without the war premium. We raise FY27-29E EPS by ${epsChg.join('% / ')}% and the target ${Math.round((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(upside))}% above it: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr ((3.5%) YoY; sourcing volumes lower), segment EBITDA ₹${act.seg} cr (+32% YoY), owners' PAT ₹${act.pat} cr (+45%), EPS ₹${act.eps}. Against Q1 (war premium) everything fell: EBITDA (37%), PAT (46%).`,
    'Gas: distribution 241 kt (+25% YoY) at "a shade above" ₹7,000/t, versus our ~₹8,000 for Q2 and ₹4,500 for H2; throughput recovered to 1.34 mn t (+19% QoQ, still (5%) YoY). Gas EBITDA ₹309 cr (+34% YoY), H1 ₹900 cr.',
    'Liquids: revenue ₹187 cr (+21%), EBITDA ₹147 cr at a record 78.6% on the new Mumbai and JNPA tanks; JNPA phase 1 (~100,000 KL) comes in Q3.',
    'Tristar: 89.8% for US$809 mn (signed 13-Oct, close expected Q4FY27), paid from ~₹6,400 cr of cash. Not in our numbers until it closes; it swaps ~₹500 cr of interest income for an unknown earnings stream at a price management has not explained.',
  ],
  results, ops, quotes,
  view: [
    'The initiation case for SELL rested on two things: the FY27 windfall from the Middle East war in LPG distribution would fade, and the stock (₹1,380 then) priced a permanently higher margin. Q2 proved the first half of that right (distribution EBITDA/t fell from ~₹17,300 to ~₹7,000) but the second weaker than we thought: ~₹7,000/t in what the CFO calls a normal quarter is well above the ₹3,600-4,300 of FY24-25 and our ₹5,000 for FY28-29E. VLGC-scale terminals (Pipavav, Mangaluru) and freight savings look partly structural.',
    `We therefore lift the long-run distribution margin to ₹6,000/t (one quarter of evidence, LPG price swings and new import capacity from Petronet and the OMCs justify a haircut to management's ₹7,000) and H2FY27 to ~₹6,500/t; throughput to 5.25 mn t in FY27E (management expects to beat FY26); liquids margin to 76-77% (was 74%). Gas revenue is cut ₹300 cr a year (sourcing contracts expired). Minorities rise with Aegis Vopak's profits. Net: EPS ₹${ne.map(v => v.toFixed(1)).join(' / ')} for FY27-29E (was ₹${oe.map(v => v.toFixed(1)).join(' / ')}).`,
    `What did not change: FY28E EPS is still below FY27E, because the war windfall in Q1 (~₹480 cr of distribution EBITDA in one quarter) does not repeat. At ${r1(M.price.last / ne[1])}x FY28E EPS the stock prices earnings well above what even management's ₹7,000/t delivers. Tristar is the wild card in both directions; we will model it when it closes and its numbers are disclosed.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 19x Sep-28E EPS, derived at initiation from Aegis's own forward-P/E median since Apr-2021 adjusted for the gas peers' de-rating. A quarter of results does not change that evidence. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(upside))}% below the 4-Nov-2026 close of ₹${n0(M.price.last)}. The shares fell 7% to ₹1,200 on 27-Oct, the day after the results, after sliding from ₹1,489 on 14-Oct (the day after Tristar was announced); they rose 11% on 3-4 Nov around the call. Pre-results broker targets we found (JM Financial ₹1,200, MOSL ₹1,230, JPMorgan ₹1,670) are all far above ours: the street pays 30x+ for the growth pipeline.`,
    scen: [['Bear', SC.bear.tp, 'Distribution margin back to ~₹4,500/t, slower volume growth, 16.5x'], ['Base', V.tp, '19x Sep-28E; distribution ₹6,000/t'], ['Bull', SC.bull.tp, '21x; ~₹7,500/t holds, throughput +25% a year']],
  },
  risks: [
    'Upside: distribution margins hold at ₹7,000/t or more (the CFO\'s claim) and volumes reach 1.5 mn t by FY29 as planned: each ₹1,000/t on 1.25 mn t is ~₹125 cr of EBITDA (~₹2.2 EPS).',
    'Tristar (US$809 mn): accretion or dilution unknown; uses most of the parent\'s cash; approvals pending.',
    'Equity issuance: shareholders approved raising up to ₹6,000 cr; dilution would change per-share numbers.',
    'Throughput: Kandla-Gorakhpur pipeline timing and Pipavav VLGC jetty; new LPG import capacity (Petronet, OMCs, JSW Infra).',
    'A renewed Gulf disruption would bring back the windfall margins of Q4FY26-Q1FY27 (upside to our numbers).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the Q2FY27 results filed 26-Oct-2026, the 3-Nov-2026 earnings call (the transcript was filed on 10-Nov; we cite the call), the October 2026 corporate presentation and the 4-Nov closing price (Screener.in). Later events are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`AEGISLOG Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est seg EBITDA ${Math.round(est.seg)} vs ${act.seg}`);

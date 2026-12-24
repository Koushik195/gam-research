// SONACOMS Q2FY27 results update (dated 27-Oct-2026, the trading day after the 26-Oct-2026 results and call).
// Writes data/raw/SONACOMS/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/SONACOMS.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js SONACOMS && node tools/authoring/SONACOMS.update-Q2FY27.js && node src/model.js SONACOMS
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'SONACOMS';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-27';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const yoy = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the close on 27-Oct-2026). The call was held on 26-Oct-2026 (evening); the transcript was
// filed with the exchanges on 31-Oct-2026, so quotes are cited to the call date.
const SRC = {
  ppt: { t: 'Sona Comstar Q2FY27 earnings presentation, filed with BSE/NSE 26-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/3dce7b47-7fc3-40fe-91c3-1b5bd64a232b.pdf' },
  call: { t: 'Sona Comstar Q2FY27 earnings call, 26-Oct-2026 (hosted by Nomura; transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/5f782ece-88d8-48cd-8fce-33652f389475.pdf' },
  acp: { t: 'Autocar Professional, "Sona Comstar net profit rises 29% to Rs 223 crore in Q2 FY27" (results day)', url: 'https://www.autocarpro.in/news/sona-comstar-net-profit-rises-29-percent-to-rs-223-crore-in-q2-fy27-135474' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit, forex gain in other income) and daily closes', url: 'https://www.screener.in/company/SONACOMS/consolidated/' },
};

// GAM's Q2 estimate = the quarterly path stated in the initiation (assumptions._revenueWhy / build): automotive
// (ex railway) +22% YoY on Q2FY26's ~Rs868 cr (Screener Rs1,138 cr less ~Rs270 cr railway at ~Rs90 cr a month),
// railway a quarter of FY27E (Rs900 cr x 1.23 / 4); EBITDA at the initiation margins (automotive 23.6%, railway 20%);
// PAT = EBITDA less ~Rs80 cr depreciation and ~Rs10 cr interest plus ~Rs30 cr other income, 25.5% tax.
const est = { auto: 868 * 1.22, rail: 900 * 1.23 / 4 };
est.rev = est.auto + est.rail; est.ebitda = est.auto * 0.236 + est.rail * 0.20;
est.pat = (est.ebitda - 80 - 10 + 30) * 0.745; est.eps = est.pat / sh;
// Screener basis (revenue excludes the net forex gain the company includes); PAT attributable (company).
const act = { rev: 1536, ebitda: 346, pat: 223.4, eps: 3.58, coRev: 1546.4, coEbitda: 356.2 };
const q1 = { rev: 1301, ebitda: 293, pat: 180.5, eps: 2.90, coRev: 1310.4, coEbitda: 302.6 };
const ly = { rev: 1138, ebitda: 284, pat: 172.8, eps: 2.78, coRev: 1143.5, coEbitda: 289.1 };
const bev = { a: 606.1, q: 435.5, y: 264.7 };
const mg = o => o.ebitda / o.rev * 100, cmg = o => o.coEbitda / o.coRev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'EBITDA margin, company basis (%)', a: cmg(act), e: null, c: null, y: cmg(ly), q: cmg(q1), f: 'pct', bp: true, note: 'Revenue incl. net forex gain' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
    { k: 'BEV revenue (₹ cr)', a: bev.a, e: null, c: null, y: bev.y, q: bev.q, f: 'n0' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: automotive (ex railway) +22% YoY on ~₹868 cr, railway ₹${n0(est.rail)} cr (FY27E ₹1,107 cr / 4), EBITDA at 23.6% / 20%, PAT after ~₹80 cr depreciation, ~₹10 cr interest, ~₹30 cr other income and 25.5% tax. Revenue and EBITDA on Screener's basis (company: revenue ₹1,546 cr, EBITDA ₹356 cr, 23.0%). PAT attributable to owners. No pre-results consensus poll was found.`,
  src: [SRC.ppt, SRC.scr, SRC.acp],
};

// Operating metrics. The page's tables are labelled for verticals/geographies with QoQ / YoY columns (built for TCS);
// here they hold Sona's disclosed revenue lines and mix (growth in rupees).
const ops = {
  verticals: [
    [`BEV revenue: ₹${n0(bev.a)} cr`, yoy(bev.a, bev.q), yoy(bev.a, bev.y)],
    [`Total revenue (company): ₹${n0(act.coRev)} cr`, yoy(act.coRev, q1.coRev), yoy(act.coRev, ly.coRev)],
    [`EBITDA (company): ₹${n0(act.coEbitda)} cr`, yoy(act.coEbitda, q1.coEbitda), yoy(act.coEbitda, ly.coEbitda)],
    [`PAT: ₹${n0(act.pat)} cr`, yoy(act.pat, q1.pat), yoy(act.pat, ly.pat)],
    ['Traction motors (management)', 50, null],
    ['Differential gears + assemblies, H1 (management)', null, 37],
  ],
  geos: [
    ['H1 FY27 mix: India 51% (FY26 51%)', null, null], ['H1 FY27 mix: Europe 25% (27%)', null, null], ['H1 FY27 mix: North America 14% (17%)', null, null],
    ['H1 FY27 mix: Asia ex-India 10% (5%)', null, null], ['Segment: PV 49% (49%), E2W/E3W 14% (10%)', null, null], ['Segment: non-automotive 29% (31%)', null, null],
  ],
  kpis: [
    ['BEV share of automotive product revenue (%)', '51', '~45', 'First time above half; H1 48% (H1FY26 ~30%); Q1 derived from H1'],
    ['Net order book (₹ cr)', '25,100', '24,000', '5.6x FY26 revenue; Q2 additions ₹3,600 cr, consumed ₹2,500 cr'],
    ['Order book mix (%)', 'EV 61 / non-EV 31', '–', 'Robotics & physical AI 5% (₹1,300 cr), railway 4%'],
    ['EPIC mobility programmes', '75 (37 customers)', '71 (36)', '44 in production, 31 yet to start'],
    ['New products commercialised', '3', '–', 'Helical LSD, railway air springs, 2W rear radar'],
    ['FCF from operations, H1 (₹ cr)', '446', '–', 'CFO ₹594 cr (90% of EBITDA), capex ₹148 cr; WC released ₹44 cr'],
    ['Gross cash & investments (₹ cr)', '1,966', '1,269 (Mar-26)', 'Net ₹1,400-1,500 cr (CFO); DENSO JV1 close targeted Dec-26/Jan-27'],
    ['RoCE / RoE, LTM (%)', '16.4 / 13.9', '15.4 / 13.2 (Mar-26)', 'Company definitions (ex acquisition intangibles)'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Vivek Vikram Singh, MD & Group CEO', 'There are times when everything comes together in perfect synchronicity, this was that quarter. Q2 was almost a perfect quarter for us across all metrics.', 'call'],
  ['Vivek Vikram Singh, MD & Group CEO', 'Traction motor demand has significantly exceeded even our own internal expectations. The business has grown almost 50% quarter on quarter. That has obviously pulled down the overall margin percentage a little bit.', 'call'],
  ['Vivek Vikram Singh, MD & Group CEO', 'Freight rates have also risen sharply, they\'ve nearly doubled from the previous quarter\'s level ... broader inflation linked to West Asia remains uncertain.', 'call'],
  ['Rohit Nanda, Group CFO', 'If the world is operating in a normal fashion then we should probably around 23% ... given how we see the product mix panning out.', 'call'],
  ['Vivek Vikram Singh, MD & Group CEO', 'I don\'t think there is any reason to change our range, I think 23-25 is fair ... unless oil goes to 150 when all bets are off, we think we will hold.', 'call'],
  ['Rohit Nanda, Group CFO', 'We\'re targeting to close this JV 1 part of it which is carving out of the business by end of December ... it may spill over to January.', 'call'],
  ['Vivek Vikram Singh, MD & Group CEO', 'On differential assemblies, all three of our large customers in that space in EV, all three of them have picked up this quarter ... This is just reversion to mean.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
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
    ['Automotive revenue growth (%)', [21, 16, 15], AS.build.autoGrowth],
    ['Railway revenue growth (%)', [23, 12, 12], AS.build.railGrowth],
    ['Automotive EBITDA margin (%)', [23.6, 23.8, 24.1], AS.build.autoMargin],
    ['Railway EBITDA margin (%)', [20, 20.5, 21], AS.build.railMargin],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = Math.round(V.upside), rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const epsChg = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-26', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Traction motors take off: a big volume beat at a lower margin. EPS up 10-11%, target to ₹830; HOLD (was SELL)',
  verdict: `A clear beat: revenue ₹${n0(act.rev)} cr was ${Math.round((act.rev / est.rev - 1) * 100)}% and PAT ₹${n0(act.pat)} cr ${Math.round((act.pat / est.pat - 1) * 100)}% above our path, led by EV traction motors, while the margin slipped to 22.5% on mix and input costs. We raise FY27-29E EPS by ${epsChg(2)}-${epsChg(0)}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); after a 9% jump on results day the stock at ₹${n0(M.price.last)} is ${Math.abs(up)}% above it: HOLD (was SELL).`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${yoy(act.rev, ly.rev)}% YoY, +${yoy(act.rev, q1.rev)}% QoQ), a record and ${Math.round((act.rev / est.rev - 1) * 100)}% above our ₹${n0(est.rev)} cr. BEV revenue +129% YoY (+39% QoQ) to ₹606 cr, 51% of automotive product sales; traction motors grew ~50% QoQ on Indian e-2W/3W demand and wallet-share gains, and EV differential assemblies recovered at all three large customers.`,
    `EBITDA ₹${n0(act.ebitda)} cr (+${yoy(act.ebitda, ly.ebitda)}% YoY), margin ${r1(mg(act))}% (Screener basis; company 23.0%), ${Math.round(mg(est) * 100 - mg(act) * 100)} bp below our path and -${Math.round(mg(ly) * 100 - mg(act) * 100)} bp YoY: lower-margin motors, steel/copper inflation and freight that nearly doubled QoQ. PAT ₹${n0(act.pat)} cr (+29% YoY).`,
    'Order book ₹25,100 cr (5.6x FY26 revenue) after ₹3,600 cr of wins across diffs, motors, controllers, sensors and railway; three new products commercialised; H1 FCF from operations ₹446 cr, 1.5x all of FY26.',
    `What changed: FY27E revenue +${r1((F.sales[0] / old.sales[0] - 1) * 100)}% and EPS ₹${r1(ne[0])} (was ₹${r1(oe[0])}) on faster automotive growth; EBITDA margin cut by ${Math.round(old.ebitda[0] / old.sales[0] * 1e4 - F.ebitda[0] / F.sales[0] * 1e4)}-${Math.round(old.ebitda[2] / old.sales[2] * 1e4 - F.ebitda[2] / F.sales[2] * 1e4)} bp to ~22.5-23.0% as the motor mix keeps rising. Method and the 48.5x Sep-28E P/E unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'Our initiation SELL rested on a full price for a business whose margins were drifting down as motors grew. Q2 proved both halves right in a way we under-called on volume: growth is far stronger than we modelled (H1 revenue +43%, ex-railway automotive ~+37% for the year on our new numbers), but every extra rupee of motor revenue comes at a lower margin. Absolute EBITDA, not margin, is now the story, and management says as much.',
    'Revenue: we take FY27E to ₹' + n0(F.sales[0]) + ' cr (+' + r1(AS.revenueGrowth[0]) + '%, was +21.4%), assuming Q3/Q4 hold near Q2 (~₹1,560-1,600 cr) rather than step up again; FY28E-29E automotive growth of 16% / 15% is unchanged on the higher base, railway unchanged. Margin: automotive 23.1/23.2/23.4% (was 23.6/23.8/24.1%), blended ~22.5-23.0% on Screener\'s basis, i.e. ~23% company basis, in line with the CFO\'s "around 23%" and the bottom of the 23-25% band.',
    'Not in our numbers: the DENSO transactions (JV1 carve-out of 49% of the 2W/3W motor business for ~₹858 cr, targeted to close Dec-26/Jan-27; JV2 in H1 CY2027). Most of the traction-motor upside we now model will be 49% shared with DENSO after JV1 closes; the cash yield roughly offsets at EPS level, as at initiation. Suspension motors (~7% of revenue, one Chinese OEM) and robotics (4% of the order book) are upside options we do not model separately.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (48.5x P/E on Sep-28E EPS, derived at initiation from Sona's forward-P/E history and the street's one-year-forward basis): a quarter of faster growth at a lower margin changes the earnings, not the evidence behind the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(up)}% below the 27-Oct-2026 close of ₹${n0(M.price.last)}. The stock closed at ₹781.90 on 26-Oct (results came after the close) and rose 8.9% on 27-Oct. The rating moves to HOLD because our estimates rose more than the price, not because the valuation is undemanding: ₹${n0(M.price.last)} is ~${Math.round(M.price.last / ne[1])}x FY28E EPS, and the EV/EBITDA and DCF cross-checks sit below the P/E value.`,
    scen: [['Bear', SC.bear.tp, '39x: motor mix and inflation push margin to ~21%, growth slows to ~10%'], ['Base', V.tp, '48.5x Sep-28E'], ['Bull', SC.bull.tp, '53.5x: EV and suspension motors keep compounding, margin back to ~24%']],
  },
  risks: [
    'Margin: traction motors keep outgrowing the rest and inflation (steel, copper, freight; West Asia) is passed through late; management cannot predict the near-term mix.',
    'Indian e-2W/3W demand and a few large customers drive the motor ramp; rare-earth export curbs from China remain (light-rare-earth motors so far).',
    'DENSO JV1/JV2: closing delays, tax on the proceeds and the 49% share of the motor business after closing.',
    'US/Europe EV demand and tariffs (North America 14% of H1 revenue); suspension motors depend on one Chinese OEM\'s models.',
    'Upside risk to our HOLD: another quarter like Q2, suspension-motor wins at new OEMs, or a robotics/physical-AI order inflection.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 27-Oct-2026: the 26-Oct-2026 results and earnings presentation, the 26-Oct-2026 earnings call (transcript filed 31-Oct), results-day news, and the 27-Oct closing price (Screener.in daily series). No pre-results consensus poll was found; broker notes published after 27-Oct are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} (${r1(mg(est))}%) PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${[0, 1, 2].map(epsChg)}`);

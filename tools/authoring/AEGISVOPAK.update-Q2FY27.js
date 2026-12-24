// Aegis Vopak Terminals (AVTL) Q2FY27 results update (dated 4-Nov-2026, the trading day after the joint Aegis Logistics /
// AVTL earnings call of 3-Nov-2026; the results were approved by the board and filed on 26-Oct-2026). Writes
// data/raw/AEGISVOPAK/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/AEGISVOPAK.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js AEGISVOPAK && node tools/authoring/AEGISVOPAK.update-Q2FY27.js && node src/model.js AEGISVOPAK
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AEGISVOPAK', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AEGISVOPAK.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`AEGISVOPAK model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the close on 4-Nov-2026).
const SRC = {
  call: { t: 'Aegis Logistics & Aegis Vopak Terminals Q2FY27 earnings call, 3-Nov-2026 16:00 IST (transcript filed with BSE/NSE 10-Nov-2026; we cite the call)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=0b84a9e2-3b5f-47a5-9a2e-2e5c0f58e151.pdf' },
  res: { t: 'AVTL unaudited Q2FY27 results and segment information, board meeting and filing 26-Oct-2026 (as reported by IANS / The Hans India, 26-Oct-2026 16:33 IST)', url: 'https://www.thehansindia.com/business/aegis-vopak-terminals-q2-net-profit-dips-23-pc-to-rs-866-crore-1136045' },
  sa: { t: 'AVTL standalone Q2FY27 results summary (Investywise, 26-Oct-2026)', url: 'https://www.investywise.com/aegis-vopak-terminals-limited-unaudited-financial-results-and-security-cover-disclosures/' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit; owners\' profit = "Profit for EPS") and daily price series (4-Nov-2026 close ₹239.59)', url: 'https://www.screener.in/company/AEGISVOPAK/consolidated/' },
};

// Q2FY27 actual vs the quarter implied by the initiation (assumptions.json at 30-Sep-2026): the rest of each FY27E line
// after Q1, spread evenly over three quarters. Liquids revenue (FY27E ₹539 cr less Q1 ₹126.5 cr)/3 at a 72% segment
// EBITDA margin; gas revenue (FY27E ₹550 cr less Q1 ₹107.2 cr)/3 at 84%; ₹45 cr a year unallocated (a quarter); other
// income, interest and depreciation at a quarter of FY27E (₹18 / 190 / 229 cr); tax + minorities 24.94% of PBT; 110.71 cr shares.
const est = { liqRev: (539 - 126.5) / 3, gasRev: (550 - 107.2) / 3 };
est.rev = est.liqRev + est.gasRev; est.ebitda = est.liqRev * 0.72 + est.gasRev * 0.84 - 45 / 4;
est.pbt = est.ebitda + 18 / 4 - 190 / 4 - 229 / 4; est.pat = est.pbt * (1 - 0.2494); est.eps = est.pat / 110.71;
const act = { rev: 270.8, liqRev: 128.9, gasRev: 142.0, ebitda: 212.4, int: 40, dep: 58, pbt: 120, rep: 96.4, pat: 86.6, eps: 0.78 };
const q1 = { rev: 234, liqRev: 126.5, gasRev: 107.2, ebitda: 179, int: 39, dep: 55, pbt: 89, rep: 69, pat: 66, eps: 0.60 };
const yo = { rev: 232.2, liqRev: 106.0, gasRev: 126.2, ebitda: 173.5, int: 19, dep: 55, pbt: 117, rep: 100.2, pat: 88.6, eps: 0.80 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yo.rev, q: q1.rev, f: 'n0' },
    { k: 'Liquids revenue (₹ cr)', a: act.liqRev, e: est.liqRev, c: null, y: yo.liqRev, q: q1.liqRev, f: 'n0' },
    { k: 'Gas revenue (₹ cr)', a: act.gasRev, e: est.gasRev, c: null, y: yo.gasRev, q: q1.gasRev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yo.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yo), q: mg(q1), f: 'pct', bp: true },
    { k: 'Interest (₹ cr)', a: act.int, e: 190 / 4, c: null, y: yo.int, q: q1.int, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yo.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: yo.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yo.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarter implied by the initiation: the rest of FY27E after Q1 spread evenly (liquids ₹138 cr at 72%, gas ₹148 cr at 84%, ₹11 cr unallocated), a quarter of FY27E other income / interest / depreciation, tax + minorities 24.9% of PBT. Reported PAT ₹96.4 cr includes ₹10 cr of minorities (25% of HALPG, Itochu\'s share of the Pipavav ammonia company). EBITDA is Screener/company basis (₹212 cr, 78.4%); IANS quoted ₹197 cr on a narrower definition. No consensus poll found.',
  src: [SRC.res, SRC.call, SRC.scr],
};

const ops = {
  verticals: [['Revenue: Liquids', pc(act.liqRev, q1.liqRev), pc(act.liqRev, yo.liqRev)], ['Revenue: Gas (LPG, ammonia)', pc(act.gasRev, q1.gasRev), pc(act.gasRev, yo.gasRev)], ['Revenue: total', pc(act.rev, q1.rev), pc(act.rev, yo.rev)], ['Volume: LPG throughput', pc(1.1, 0.9), null]],
  geos: [['Segment result: Liquids', null, pc(72.99, 46.58)], ['Segment result: Gas', null, pc(88.96, 59.81)], ['EBITDA', pc(act.ebitda, q1.ebitda), pc(act.ebitda, yo.ebitda)], ['PAT to owners', pc(act.pat, q1.pat), pc(act.pat, yo.pat)]],
  kpis: [
    ['LPG throughput (mn t)', '1.1', '0.9', 'CFO on the call; H1 ~2.0 mn t vs FY26 3.9 mn t; our FY27E 4.2 mn t needs ~1.1-1.2 mn t a quarter in H2'],
    ['Gas revenue per tonne (₹)', '~1,290', '~1,190', 'Includes storage fees; tariff ~₹1,175-1,200/t at every terminal'],
    ['Liquids revenue per cbm, annualised (₹)', '~3,080', '~3,020', 'On ~1.67 mn cbm; slight q/q dip in realisation (Jefferies question), margins up on JNPA mix'],
    ['Segment result, liquids / gas (₹ cr)', '73.0 / 89.0', '46.6 / 59.8 (Q2FY26)', 'After depreciation; +57% and +49% YoY on +22% and +12% revenue'],
    ['EBITDA margin (%)', '78.4', '76.5', 'H1 77.7% (+297 bp YoY, company)'],
    ['Finance cost (₹ cr)', '40', '39', 'Q2FY26 ₹19 cr (post-IPO debt repayment); NCDs in Q4FY26 lifted it'],
    ['Capacity milestones', 'Pipavav ammonia', 'JNPA phase 1 in Q3', 'Ammonia 36,000 t commissioned, take-or-pay starts "later this year"; JNPA ~100k cbm in Q3FY27; Kochi +49.6k cbm early FY28; Kandla CRL-4 +94k cbm in FY28'],
    ['Capex plan', '~US$1.2 bn by FY28', 'US$5 bn by 2030-31', 'Gearing capped at 0.6x; CFO: requires ~US$2 bn of equity over time'],
  ],
  src: [SRC.call, SRC.res, SRC.scr],
};

const quotes = [
  ['Raj Chandaria, Chairman & MD', 'Profit after tax was INR96 crores, slightly lower than last year, mainly due to higher finance costs and tax.', 'call'],
  ['Murad Moledina, CFO', 'If you do more revenue in locations of higher realization, you get more margins, as simple as that.', 'call'],
  ['Raj Chandaria, Chairman & MD', 'The first phase of this liquid storage expansion, which is about 100,000 cubic meters will be commissioned in the third quarter of this year.', 'call'],
  ['Murad Moledina, CFO (on the ammonia take-or-pay)', 'It will start in this year, later this year.', 'call'],
  ['Murad Moledina, CFO', 'We will follow a very conservative 0.6x debt gearing. So that requires $2 billion of equity ... that would bring in the required equity along with the internal accruals.', 'call'],
  ['Raj Chandaria, Chairman & MD', 'The Kandla-Gorakhpur LPG pipeline ... is approximately 96% physically complete with the entire 1,958-kilometer main trunk pipeline laid.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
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
    ['LPG throughput (000 t)', [4300, 5600, 6700], [4200, 5500, 6600]],
    ['Gas revenue per tonne (₹)', [1210, 1220, 1230], [1240, 1250, 1260]],
    ['Ammonia revenue (₹ cr)', [30, 75, 100], [15, 75, 100]],
    ['Liquids revenue per cbm (₹)', [3100, 3350, 3500], [3050, 3350, 3500]],
    ['Liquids segment EBITDA margin (%)', [72, 73, 73], [74, 75, 75]],
    ['Gas segment EBITDA margin (%)', [84, 84, 84], [86, 86, 86]],
    ['Minorities (₹ cr)', [20, 30, 38], [25, 32, 40]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const epsChg = ne.map((v, i) => Math.round((v / oe[i] - 1) * 100));
const out = {
  symbol: 'AEGISVOPAK', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-26', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Margins carry a light-revenue quarter; EPS up ${epsChg[0]}-${Math.max(...epsChg)}%, target ₹${n0(V.tp)}; the 19% fall makes it a BUY`,
  verdict: `In line on profit, light on revenue: revenue ₹${n0(act.rev)} cr was ${Math.abs(pc(act.rev, est.rev))}% below our implied quarter, but EBITDA ₹${n0(act.ebitda)} cr matched it (margin ${r1(mg(act))}%, ${Math.round((mg(act) - mg(est)) * 100)} bp above our path) and owners' PAT ₹${r1(act.pat)} cr was ${pc(act.pat, est.pat)}% ahead. We lift FY27-29E EPS by ${epsChg.join('% / ')}% on higher margins and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). The stock has fallen from ₹${n0(prev.price)} to ₹${r1(M.price.last)} since our initiation; at ${Math.round(upside)}% upside the house rule makes it a BUY (was HOLD).`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${pc(act.rev, yo.rev)}% YoY, +${pc(act.rev, q1.rev)}% QoQ), EBITDA ₹${n0(act.ebitda)} cr (+${pc(act.ebitda, yo.ebitda)}% YoY) at ${r1(mg(act))}%, owners' PAT ₹${r1(act.pat)} cr ((2%) YoY) as finance cost doubled to ₹40 cr and tax rose to 19%.`,
    'Gas recovered from the Hormuz-hit Q1: throughput 1.1 mn t (Q1 0.9), gas revenue ₹142 cr (+32% QoQ, +12.5% YoY), segment result +49% YoY. Ammonia billing starts only "later this year".',
    'Liquids ₹129 cr (+22% YoY, +2% QoQ): realisation dipped a little q/q but margins rose on JNPA mix; segment result +57% YoY. JNPA phase 1 (~100k cbm) still on track for Q3FY27.',
    'Capex and funding unchanged: ~US$1.2 bn gross block by FY28, US$5 bn by 2030-31 at ≤0.6x gearing, which the CFO says needs ~US$2 bn of equity. Not in our numbers; the main risk to per-share value.',
  ],
  results, ops, quotes,
  view: [
    `At initiation we rated AVTL HOLD at ₹${n0(prev.price)} with a ₹${n0(prev.tp)} target: a high-quality, contracted infrastructure asset whose growth (JNPA, pipelines, ammonia) was fully in the price. Q2 does not change the quality: revenue was ~5% light against our even spread of FY27E (gas throughput 1.1 mn t vs the ~1.13 mn t our 4.3 mn t implied, ammonia later, liquids flat q/q), but EBITDA margin of 78% beat the ~74% path we had and profit landed slightly ahead.`,
    `We trim FY27E revenue ~2% (throughput 4.2 mn t, ammonia ₹15 cr, liquids ₹3,050/cbm) and FY28E throughput to 5.5 mn t, but raise gas revenue per tonne to ₹1,240-1,260 and segment margins by ~2 pp (liquids 74-75%, gas 86%) on two quarters of 77-78% group margin. Interest is ₹10 cr lower in FY27E; minorities rise with HALPG's recovery. Net: EPS ₹${ne.map(v => v.toFixed(2)).join(' / ')} for FY27-29E (was ₹${oe.map(v => v.toFixed(2)).join(' / ')}).`,
    `What changed most is the price, not the business: the shares fell ~19% from our initiation to ₹${r1(M.price.last)} on 4-Nov (₹221 at the 30-Oct low), part of a slide in both Aegis stocks after the parent's US$809 mn Tristar deal (13-Oct). AVTL is not party to Tristar. At ${r1(M.price.last / ne[1])}x FY28E EPS the stock still is not cheap, but our unchanged multiple now gives ${Math.round(upside)}% upside.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: ${ev.mult}x Sep-28E EV/EBITDA, derived at initiation from AVTL's own forward EV/EBITDA since listing adjusted for the peers' move; one quarter does not change that evidence. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(upside)}% above the 4-Nov-2026 close of ₹${r1(M.price.last)}, so the house rule gives BUY. The P/E cross-check (₹${Math.round(pe.value)}) supports it; the DCF (₹${Math.round(dcf.value)}) does not, because it charges the heavy, mostly unannounced capex at an 11% cost of equity: the stock is a bet that new terminals keep earning their build cost back at ~6-8x revenue. No post-results broker targets were found; pre-results targets we saw ran ₹240-330 (S&P Global poll of three analysts, mid-2026; JM Financial ₹330).`,
    scen: [['Bear', SC.bear.tp, `Hormuz disruption lingers, throughput +12% a year, JNPA fills slowly; 27.5x`], ['Base', V.tp, `${ev.mult}x Sep-28E EBITDA; throughput 4.2 / 5.5 / 6.6 mn t`], ['Bull', SC.bull.tp, 'Throughput +30% a year on the pipelines, JNPA at ~₹6,000/cbm; 34x']],
  },
  risks: [
    'Equity dilution: management\'s US$5 bn plan at ≤0.6x gearing needs ~US$2 bn of equity (~₹17,000 cr, about two-thirds of today\'s market value); issuance price decides per-share value. Not in our model.',
    'LPG volumes: Kandla-Gorakhpur pipeline timing, Pipavav VLGC jetty, and new import capacity (Petronet Dahej, OMCs, JSW Infra).',
    'Execution: JNPA phase 1 (Q3FY27) and the rest of 318k cbm; ammonia take-or-pay start; JNPA has slipped once already.',
    'Parent and related-party: Aegis Logistics builds most projects; Tristar absorbs the parent\'s cash and management attention.',
    'Upside: a faster pipeline ramp or JNPA at ₹6,000/cbm (bull ₹' + SC.bull.tp + ').',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the Q2FY27 results filed 26-Oct-2026, the 3-Nov-2026 earnings call (the transcript was filed on 10-Nov; we cite the call), results-day news and the 4-Nov closing price (Screener.in daily series). Later events are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`AEGISVOPAK Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} vs ${act.rev}; est EBITDA ${r1(est.ebitda)} vs ${act.ebitda}; est PAT ${r1(est.pat)} vs ${act.pat}`);

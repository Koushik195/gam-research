// Mindspace Business Parks REIT Q2FY27 results update (dated 3-Nov-2026, the trading day after the 2-Nov-2026 results).
// Writes data/raw/MINDSPACE/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/MINDSPACE.json; old estimates from history.json (initiation, 30-Sep-2026).
// Does NOT run MINDSPACE.js or MINDSPACE.sync.js (they would rewrite the 30-Sep initiation text and driver notes). The revised
// drivers are in assumptions.json (_q2Why notes); distribution growth and payout were re-derived with MINDSPACE.ctx.js (read-only).
// Usage: node src/model.js MINDSPACE && node tools/authoring/MINDSPACE.update-Q2FY27.js && node src/model.js MINDSPACE
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MINDSPACE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MINDSPACE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-03';
if (M.meta.asOf !== DATE) throw new Error(`MINDSPACE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, UNITS = M.forecast.assumptions.reit.units;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 3-Nov-2026). The REIT's own filing could not be retrieved by our tools; figures are
// the presentation and press release as reported on 3-Nov-2026, cross-checked across three outlets and Screener.
const SRC = {
  pti: { t: 'PTI, "Mindspace REIT Q2 net income rises 32 pc to Rs 836 cr, declares Rs 442 cr payout", via HDFC Sky, 3-Nov-2026 11:23 IST (results and distribution declared Monday 2-Nov-2026)', url: 'https://hdfcsky.com/news/mindspace-reit-q2-net-income-rises-32-pc-to-rs-836-cr-declares-rs-442-cr-payout-for-unitholders' },
  mbFin: { t: 'Multibagg, "Mindspace REIT lifts Q2 NOI 31.9% and DPU to Rs 6.67" (Q2FY27 presentation figures), 3-Nov-2026', url: 'https://www.multibagg.ai/market-pulse/articles/mindspace-reit-q2-noi-growth-ppt-cmw000xoy008y2vpel901mnmb' },
  mbLease: { t: 'Multibagg, "Mindspace REIT posts 24% spread on 1.6 msf Q2 leasing" (presentation), 3-Nov-2026', url: 'https://www.multibagg.ai/market-pulse/articles/mindspace-reit-q2-leasing-spread-ppt-cmvzzvseo008w2vpeqf3ctfo5' },
  mbMtm: { t: 'Multibagg, "Mindspace REIT retains 22.8% mark-to-market rent upside" (presentation), 3-Nov-2026', url: 'https://www.multibagg.ai/market-pulse/articles/mindspace-reit-rent-upside-expiries-ppt-cmw00b90w00922vpeh63pd5ko' },
  aurum: { t: 'Aurum PropTech, "Mindspace REIT Q2 FY27 NOI rises 32 percent to Rs 836 crore", 3-Nov-2026', url: 'https://www.aurumproptech.in/pulse/media/mindspace-reit-q2-fy27-noi-rises-32-percent-to-rs-836-crore' },
  ms: { t: 'Business Today, Morgan Stanley on Indian REITs (Overweight, Mindspace target Rs550 from Rs490), 12-Oct-2026', url: 'https://www.businesstoday.in/markets/stocks/story/morgan-stanley-sees-double-digit-returns-for-indian-reits-ups-mindspace-target-downgrades-embassy-brookfield-shares-560947-2026-10-12' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit) and daily closing price', url: 'https://www.screener.in/company/MINDSPACE/consolidated/' },
};

// GAM's Q2 estimate = the quarterly path implied by the initiation (FY27E, 30-Sep-2026), as for EMBASSY:
//  revenue: FY27E Rs3,980 cr less Q1 Rs946 cr spread over Q2-Q4 at a constant QoQ growth g (946 x (g + g^2 + g^3) = 3,034,
//  g = 3.4%); EBITDA at the FY27E 75.5% margin; finance cost = (FY27E Rs1,120 cr - Q1 Rs256 cr) / 3; distribution =
//  (FY27E Rs1,790 cr - Q1 Rs441.5 cr) / 3; DPU = (FY27E Rs27.04 - Q1 Rs6.67) / 3.
const fy27 = { rev: init.estimates.sales[0], ebitda: init.estimates.ebitda[0], int: 1120, dist: 1790, dpu: 27.04 };
let g = 1.03; for (let i = 0; i < 60; i++) { const f = 946 * (g + g * g + g * g * g) - (fy27.rev - 946); g -= f / (946 * (1 + 2 * g + 3 * g * g)); }
const est = { rev: 946 * g, int: (fy27.int - 256) / 3, dist: (fy27.dist - 441.5) / 3, dpu: (fy27.dpu - 6.67) / 3 };
est.ebitda = est.rev * fy27.ebitda / fy27.rev;
const act = { rev: 1006, ebitda: 768, int: 307, pbt: 351, dist: 441.5, dpu: 6.67, noi: 836.1, revCo: 1009.9 };
const q1 = { rev: 946, ebitda: 714, int: 256, pbt: 366, dist: 883.1 - 441.5, dpu: 6.67, noi: 1624 - 836.1, revCo: 1960.8 - 1009.9 };
const yy = { rev: 772, ebitda: 575, int: 204, pbt: 233, dist: 441.5 / 1.243, dpu: 6.67 / 1.144, noi: 634, revCo: 1009.9 / 1.298 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue, Screener basis (₹ cr)', a: act.rev, e: est.rev, c: null, y: yy.rev, q: q1.rev, f: 'n0', note: 'Company revenue from operations ₹1,009.9 cr (+29.8% YoY)' },
    { k: 'NOI (₹ cr)', a: act.noi, e: null, c: null, y: yy.noi, q: q1.noi, f: 'n0', note: 'Not modelled; Q1 = H1 ₹1,624 cr less Q2' },
    { k: 'NOI margin (%)', a: act.noi / act.revCo * 100, e: null, c: null, y: yy.noi / yy.revCo * 100, q: q1.noi / q1.revCo * 100, f: 'pct', bp: true, note: 'On company revenue from operations' },
    { k: 'EBITDA, Screener basis (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yy.ebitda, q: q1.ebitda, f: 'n0', note: 'Company EBITDA ₹801.9 cr' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yy), q: mg(q1), f: 'pct', bp: true },
    { k: `Finance cost (₹ cr; GAM path ${Math.round(est.int)}, adverse)`, a: act.int, e: null, c: null, y: yy.int, q: q1.int, f: 'n0', note: 'Gross debt ₹18,400 cr at 7.43%; less capitalised' },
    { k: 'Profit before tax (₹ cr)', a: act.pbt, e: null, c: null, y: yy.pbt, q: q1.pbt, f: 'n0', note: 'Reported profit ₹479 cr after a net tax credit' },
    { k: 'Distribution (₹ cr)', a: act.dist, e: est.dist, c: null, y: yy.dist, q: q1.dist, f: 'n0', note: 'REIT-level NDCF ₹442.7 cr' },
    { k: 'Distribution per unit (₹)', a: act.dpu, e: est.dpu, c: null, y: yy.dpu, q: q1.dpu, f: 'n2', note: 'Flat QoQ; H1 ₹13.34' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E revenue ₹3,980 cr less Q1 ₹946 cr spread over Q2-Q4 at a constant ${r1((g - 1) * 100)}% QoQ; EBITDA at the FY27E 75.5% margin; finance cost = (FY27E ₹1,120 cr − Q1) ÷ 3; distribution = (FY27E ₹1,790 cr − Q1) ÷ 3; DPU = (FY27E ₹27.04 − Q1 ₹6.67) ÷ 3. Revenue, EBITDA, finance cost and PBT are Screener's consolidated lines (our model basis). Q2 reported profit of ₹479 cr includes a net tax credit (tax −37% of PBT, deferred tax written back), so PBT is the comparable line. Q2FY26 distribution and DPU implied from the reported +24.3% and +14.4%. No consensus for the quarter was found.`,
  src: [SRC.mbFin, SRC.pti, SRC.scr],
};

const ops = {
  verticals: [['Revenue from operations (₹1,009.9 cr)', r1((act.revCo / q1.revCo - 1) * 100), 29.8], ['NOI (₹836.1 cr)', r1((act.noi / q1.noi - 1) * 100), 31.9], ['Distribution (₹441.5 cr)', 0.0, 24.3], ['DPU (₹6.67)', 0.0, 14.4], ['Finance cost, Screener (₹307 cr)', r1((307 / 256 - 1) * 100), r1((307 / 204 - 1) * 100)]],
  geos: [['Pune: committed 97.4%', null, null], ['Mumbai Region: committed 89.4%', null, null], ['Hyderabad: committed 82.0%', null, null], ['Chennai: committed 72.0% (new parks 75.6%)', null, null], ['Portfolio: occupied 85.4%, committed 92.3%', null, null]],
  kpis: [
    ['Gross leasing (msf)', '1.6', '0.9', 'New/vacant 0.8, re-leased 0.4, pre-leased 0.5; GCCs ~45% of area'],
    ['Re-leasing spread (%)', '24.0', '~11', 'On 0.5 msf; H1 16.3%; 23.3% average since listing'],
    ['Committed occupancy, like-to-like (%)', '96.1', '95.8', 'Record; overall 93.8% incl. H1 acquisitions (ex Pocharam)'],
    ['In-place rent / market (₹ psf pm)', '81.5 / 100.1', '81 / 96.8', 'Mark-to-market 22.8% (Hyderabad 46%); new leases at ₹94'],
    ['Lease expiries to FY29 (msf)', '5.4', 'n.a.', 'H2FY27 1.0, FY28 1.9, FY29 2.5; expiring rent ₹72-87'],
    ['Under construction (msf)', '6.0', 'n.a.', '~62% pre-leased; 3.2 msf delivers in H2FY27 (Madhapur B8 1.7 msf in Q4)'],
    ['Net debt (₹ cr) / to market value', '16,066 / 29.1%', '~15,405 / n.a.', 'Cost 7.43%; ₹1,100 cr NCDs at 7.52% in Q2; ICR 2.8x'],
    ['Distribution split (₹ per unit)', '4.17 div / 2.50 capital', 'n.a.', 'Record date 5-Nov, paid by 13-Nov-2026'],
    ['Organic NOI upside (₹ cr, 3 years)', '1,700-1,800', 'n.a.', 'Management estimate at current market rents'],
  ],
  src: [SRC.mbLease, SRC.mbMtm, SRC.mbFin, SRC.aurum],
};

const quotes = [
  ['Ramesh Nair, MD & CEO (press release)', 'Our performance reflects the strength of our portfolio and our ability to execute.', 'pti'],
  ['Ramesh Nair, MD & CEO (press release)', 'NOI grew 31.9 per cent in the September quarter, with occupancy reaching a record 96.1 per cent, supported by strong leasing, rising rents and completed developments.', 'pti'],
  ['Q2FY27 presentation (as reported)', 'Organic NOI addition of about Rs 1,700-1,800 crore over three years, based on average current market-rent estimates; may change with market conditions.', 'mbFin'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model unit count.
const old = init.estimates, sh = F.shares, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const oldDpu = [27.04, 30.23, 33.01], newDpu = F.dps, oldDist = [1790, 2001, 2185];
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'Profit to unitholders (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
    { k: 'DPU (₹)', old: oldDpu, neu: newDpu, f: 'n2' },
  ],
  drivers: [
    ['Revenue growth (%)', [23.8, 14.6, 11.4], [26.5, 13.0, 11.4]],
    ['Finance cost (₹ cr)', [1120, 1330, 1480], F.interest.map(Math.round)],
    ['Distributions (₹ cr)', oldDist, newDpu.map(d => Math.round(d * UNITS))],
  ],
};

const meth = k => V.blend.methods.find(m => m.key === k);
const sep = (newDpu[1] + newDpu[2]) / 2, sepOld = (oldDpu[1] + oldDpu[2]) / 2;
const out = {
  symbol: 'MINDSPACE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-02', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `NOI +32% and record 96% occupancy, but interest ate the beat: DPU flat QoQ. HOLD, target ₹${n0(V.tp)}`,
  verdict: `Operations beat, distribution a touch light: revenue and EBITDA 3-4% above our path, but finance cost ₹307 cr (our ₹288 cr) kept DPU at ₹6.67, 1.8% below our ₹6.79. We raise FY27E revenue and margin, raise interest, and leave FY27E DPU broadly unchanged while trimming FY28E by 1.4%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(V.upside)}% upside from ₹${M.price.last.toFixed(2)}: HOLD.`,
  takeaways: [
    `Revenue ₹1,006 cr (Screener; company ₹1,009.9 cr, +29.8% YoY, +6.2% QoQ) and NOI ₹836 cr (+31.9% YoY) ran ahead of our path: the Chennai parks are filling (75.6% committed) and like-to-like committed occupancy hit a record 96.1%. EBITDA ₹768 cr, margin 76.3% (our 75.5%).`,
    'Below EBITDA it did not convert: finance cost jumped to ₹307 cr from ₹256 cr (gross debt ₹18,400 cr at 7.43%, less interest capitalised), so the distribution was ₹441.5 cr, the same as Q1, and DPU ₹6.67 (+14.4% YoY) was 1.8% below our ₹6.79 path.',
    'Leasing is the strong part: 1.6 msf gross (0.8 msf of new and vacant space), re-leasing spread 24%, new deals at ₹94 psf against ₹81.5 in place; mark-to-market 22.8% (Hyderabad 46%) on 5.4 msf expiring to FY29.',
    `What changed: FY27E revenue +2.2% and margin +50 bp, but interest +₹80 cr; FY27E DPU broadly unchanged at ₹${newDpu[0].toFixed(2)} (was ₹27.04), FY28E/FY29E ₹${newDpu[1].toFixed(2)} / ₹${newDpu[2].toFixed(2)} (was ₹30.23 / ₹33.01). 16x P/DPU unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the operating case we set out at initiation: the two Chennai parks are filling faster than we feared (75.6% committed against ~55% economic occupancy at purchase), leasing is GCC-led at rents well above the in-place book, and the 6 msf under construction is ~62% pre-leased. Revenue and EBITDA were 3-4% above our path and the EBITDA margin (76.3%) is already above our FY27E 75.5%.',
    `What did not convert is the distribution. Finance cost rose 20% QoQ as the Q1 acquisitions were funded with debt and less interest is capitalised; DPU was flat QoQ at ₹6.67 and H1 DPU (₹13.34) is 49% of our old FY27E ₹27.04. We raise FY27E revenue growth to 26.5% (from 23.8%) and margins by 20-50 bp, but lift finance cost to ₹${F.interest.map(n0).join(' / ')} cr (was 1,120 / 1,330 / 1,480). Net: distributions ₹${newDpu.map(d => n0(d * UNITS)).join(' / ')} cr (was 1,790 / 2,001 / 2,185), DPU ₹${newDpu.map(d => d.toFixed(2)).join(' / ')}. H2FY27 needs ~₹456 cr a quarter, 3% above Q2, which the 3.2 msf of H2 deliveries and Chennai lease-up should carry.`,
    'The Q2 tax credit (Screener tax −37%; profit to unitholders ₹479 cr) is deferred tax written back, not cash: it lifts FY27E book profit (we now use a 16% book tax-plus-minorities rate, was 38%) but not distributions, which use cash tax at 12.5% of EBITDA. The units trade at a 5.6% FY27E yield against 6.25% at our 16x: fairly priced, HOLD.',
  ],
  valuation: {
    rows: [
      ['Price / DPU (primary)', `Sep-28E DPU ₹${sep.toFixed(2)} × 16.0x (6.25% yield)`, Math.round(meth('sotp').value)],
      ['DCF (cross-check)', `WACC 9.5%, terminal growth ${V.terminalGrowth ?? 4.5}%`, Math.round(meth('dcf').value)],
    ],
    text: `We keep the method and the multiple: Sep-28E DPU × 16.0x (own one-year-forward P/DPU median 15.6x × the office-REIT set's +2.1% move, set at initiation). Five weeks on the quarter does not change that evidence; only the DPU path moves (Sep-28E ₹${sep.toFixed(2)}, was ₹${sepOld.toFixed(2)}). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(V.upside)}% above the 3-Nov-2026 close of ₹${M.price.last.toFixed(2)} (Screener daily series). No post-results broker target was found; the latest dated target before the results is Morgan Stanley's ₹550 (Overweight, 12-Oct-2026), and the four named brokers on file at initiation ranged ₹470-556 (median ₹524): we sit below the median.`,
    scen: [['Bear', SC.bear.tp, '15.5x (6.5% yield): Chennai lease-up slips, refinancing dearer, tech tenants shed space; distributions grow 4 pts a year slower'], ['Base', V.tp, '16.0x Sep-28E DPU'], ['Bull', SC.bull.tp, '17.5x (5.7% yield): occupancy to 97%, Hyderabad re-prices, tax change lifts NDCF; distributions grow 3 pts a year faster']],
  },
  risks: [
    'Interest: finance cost rose 20% QoQ; 58% of debt matures FY27-FY29 and capitalisation falls as 3.2 msf delivers in H2FY27. Each 25 bp on ₹18,400 cr is ~₹46 cr, ~2.5% of FY27E distributions.',
    'Lease-up: the Chennai parks (72% committed) and Hyderabad (82%) carry the H2 ramp; slower filling would keep DPU near ₹6.67.',
    'Expiries: 5.4 msf (16% of rent) expires by FY29; the 22.8% mark-to-market assumes tenants renew at market.',
    'Demand: technology tenants and GCCs dominate leasing; a pause in global technology hiring would hit absorption.',
    'Rates: REIT yields move with bond yields; each 0.5x on the multiple is ~₹16 a unit.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 3-Nov-2026: the Q2FY27 results, presentation and distribution declared on 2-Nov-2026 (as reported on 3-Nov-2026 by PTI, Multibagg and Aurum PropTech; the filing itself could not be retrieved by our tools), Screener.in\'s quarterly table and the 3-Nov closing price (Screener daily series). No earnings-call record public by 3-Nov was found, so management commentary is from the press release and presentation. The page\'s revenue/EBITDA and EPS framing is the generic template; for a REIT the DPU line drives the target.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`MINDSPACE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} ebitda ${Math.round(est.ebitda)} int ${Math.round(est.int)} dist ${Math.round(est.dist)} dpu ${est.dpu.toFixed(2)} (g ${((g - 1) * 100).toFixed(2)}%)`);

// Torrent Power Q2FY27 results update (dated 5-Nov-2026, the trading day after the 4-Nov-2026 results; the board
// approved the results and the investor presentation was filed on 4-Nov-2026 at 16:53 IST; the earnings call was held on
// 4-Nov-2026). Writes data/raw/TORNTPOWER/research/updates/Q2FY27.json, read by public/update.html. New estimates, target
// and scenarios come from data/models/TORNTPOWER.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js TORNTPOWER && node tools/authoring/TORNTPOWER.update-Q2FY27.js && node src/model.js TORNTPOWER
// Do NOT run tools/authoring/TORNTPOWER.js after the as-of moved: it would rewrite the 30-Sep initiation text.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TORNTPOWER', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TORNTPOWER.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`TORNTPOWER model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 5-Nov-2026 close). torrentpower.com refuses automated downloads (HTTP 403), so the call
// transcript itself was not read: call content is taken from Sovrenn's call summary (5-Nov-2026 10:01 IST) and is
// paraphrased, not quoted verbatim. The segment table of the results filing was not reached (see flags).
const SRC = {
  ppt: { t: 'Torrent Power investor presentation, Q2 FY2026-27 (filed with BSE/NSE 4-Nov-2026, 16:53 IST)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/da3de518-8988-4166-a9fe-09c4a9838193.pdf' },
  call: { t: 'Torrent Power Q2FY27 earnings call, 4-Nov-2026, as summarised by Sovrenn (published 5-Nov-2026 10:01 IST); paraphrased', url: 'https://www.sovrenn.com/concall-summary/torrent-power' },
  ppd: { t: 'Power Peak Digest, "Torrent Power Q2 revenue rises 24% to Rs 9,801 crore, PAT up 13%", 5-Nov-2026 (press release figures)', url: 'https://powerpeakdigest.com/torrent-power-q2-fy27-results-pipeline/' },
  scr: { t: 'Screener.in quarterly results (consolidated; owners\' profit = "Profit for EPS") and daily closing price', url: 'https://www.screener.in/company/TORNTPOWER/consolidated/' },
};

// GAM's implied Q2 estimate = the path stated at initiation (30-Sep-2026 assumptions):
//  revenue  = Q2FY26 ₹7,876 cr × (1 + FY27E ex-Nabha growth 4.8%: ₹30,369 cr vs FY26 ₹28,966 cr) + a full quarter of Nabha (₹4,800 cr ÷ 4);
//  EBITDA   = Q2FY26 operating EBITDA ₹1,506 cr × (1 + FY27E ex-Nabha growth 1.6%: ₹5,668 cr vs ₹5,577 cr) + Nabha ₹1,000 cr ÷ 4;
//  other income ¼ of ₹320 cr; finance cost (FY27E ₹1,650 cr − Q1 ₹293 cr) ÷ 3 ≈ ₹450 cr less a little for the ramp = ₹440 cr;
//  depreciation (FY27E ₹1,846 cr − Q1 ₹400 cr) ÷ 3 ≈ ₹480 cr less ramp = ₹470 cr; tax and minorities 27% (the initiation's rate).
const est = { rev: 7876 * (30369 / 28966) + 4800 / 4, ebitda: 1506 * (5668 / 5577) + 1000 / 4, oi: 80, int: 440, dep: 470 };
est.pbt = est.ebitda + est.oi - est.int - est.dep; est.pat = est.pbt * 0.73; est.eps = est.pat / 50.39;
const act = { rev: 9802, ebitda: 1738, oi: 249, int: 439, dep: 418, pbt: 1131, pat: 820, eps: 16.28 };
const q1 = { rev: 8124, ebitda: 1538, oi: 81, int: 293, dep: 400, pbt: 925, pat: 639, eps: 12.68 };
const y = { rev: 7876, ebitda: 1506, oi: 78, int: 216, dep: 389, pbt: 979, pat: 724, eps: 14.36 };
const mg = o => o.ebitda / o.rev * 100;
const oneOff = 115 + 52 - 44; // indemnity income + LNG hedge gain − SECI-XII liquidated damages / write-off (call)
const undPbt = act.pbt - oneOff, undPat = act.pat - oneOff * 0.74;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: y.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA before other income (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: y.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(y), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oi, f: 'n0', note: 'Includes ₹115 cr indemnity income and a ₹52 cr LNG hedge gain' },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: y.int, q: q1.int, f: 'n0' },
    { k: 'Depreciation (₹ cr)', a: act.dep, e: est.dep, c: null, y: y.dep, q: q1.dep, f: 'n0', note: 'Nabha on lease accounting: no PPE depreciation' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: y.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0', note: 'Reported PAT ₹838 cr before ₹18 cr minorities' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation (FY27E ex-Nabha revenue +4.8% and EBITDA +1.6% applied to Q2FY26, plus a full quarter of Nabha at ₹1,200 cr revenue and ₹250 cr EBITDA; finance cost ₹440 cr, depreciation ₹470 cr, 27% tax and minorities). No pre-results consensus poll was found. Before ₹${oneOff} cr of net one-offs (₹115 cr indemnity income, ₹52 cr LNG hedge gain, less ₹44 cr SECI-XII liquidated damages and write-off), PBT is ~₹${n0(undPbt)} cr and owners' PAT ~₹${n0(undPat)} cr, ${Math.round((undPat / est.pat - 1) * 100)}% above our path, all of it from lower depreciation.`,
  src: [SRC.ppt, SRC.ppd, SRC.scr, SRC.call],
};

const ops = {
  verticals: [],
  geos: [],
  kpis: [
    ['Gas fleet PLF (%)', '16.6', '25.2', 'SUGEN 18.9% (33.9%), UNOSUGEN 6.9% (11.0%), DGEN 17.4% (21.4%); prior-year quarter in brackets'],
    ['AMGEN coal PLF (%)', '86.8', '88.5', ''],
    ['Nabha PLF (%)', '87.9', 'n.a.', 'Consolidated from 25-Jun-2026; first full quarter'],
    ['Nabha EBITDA (₹ cr)', '142', 'n.a.', 'Lease accounting; ~₹196 cr on a PPE basis; ₹54 cr principal recovery to balance sheet'],
    ['Wind PLF (%)', '39.2', '30.1', '921 MW; wind speeds inside the turbines\' operating band despite a weak monsoon'],
    ['Solar PLF (%)', '17.1', '16.0', '1,137 MWp (949 MWp a year ago); hybrid 38.5% on 254 MWp'],
    ['RE commissioned in quarter (MW)', '240', '', 'FY27 guidance raised to 1.4-1.6 GW (1.2 GW in Q1)'],
    ['Licensed sales: Ahmedabad / Surat (MU)', '2,591 / 1,112', '2,508 / 1,102', '+3.3% / +0.9%'],
    ['DNH&DD / Dahej (MU)', '2,824 / 250', '2,830 / 205', ''],
    ['Franchise input: Bhiwandi / Agra / SMK (MU)', '1,084 / 813 / 250', '1,063 / 797 / 225', 'Bhiwandi agreement runs to Jan-2027; renewal not discussed'],
    ['H1 T&D loss: Bhiwandi / Agra / SMK (%)', '10.4 / 10.2 / 22.1', '10.3 / 11.4 / 24.0', 'H1FY27 vs H1FY26'],
    ['Q2 segment PBDIT change YoY (₹ cr)', 'Thermal +83, Distribution +76', '', 'Renewables contributed ₹148 cr (call summary)'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Management (paraphrase)', 'The underlying business performed in line with expectations in the quarter, excluding the ₹115 cr indemnity income.', 'call'],
  ['Management (paraphrase)', 'Nabha contributed ₹142 cr of EBITDA on lease accounting (about ₹196 cr on a PPE basis); recurring EBITDA should be around ₹1,000 cr a year at steady state.', 'call'],
  ['Management (paraphrase)', 'Renewable additions of 1.4-1.6 GW are now expected in FY27, up from 1.2 GW, with commissioning weighted to H2; 240 MW was commissioned in Q2.', 'call'],
  ['Management (paraphrase)', 'FY27 capex is guided at about ₹10,000 cr; 20-25-year SPV loans are in place for the pumped-storage and Anuppur projects.', 'call'],
  ['Management (paraphrase)', 'Distribution volumes should grow 4-5% a year in steady state, roughly with GDP; Q2 grew ~3%.', 'call'],
  ['Management (paraphrase)', 'Receivables rose with the Nabha acquisition and the seasonal Q1/Q2 peak and should normalise.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const G = A.genBuild, share = G.nabhaShare;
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
    ['Nabha reported EBITDA in year (₹ cr)', [1000, 1000, 1020].map((v, i) => Math.round(v * share[i])), G.nabhaEbAnnual.map((v, i) => Math.round(v * share[i]))],
    ['Depreciation (% of gross block)', [3.6, 3.6, 3.6], [A.depRateOnGrossBlock, A.depRateOnGrossBlock, A.depRateOnGrossBlock]],
    ['Other income (₹ cr)', [320, 330, 335], A.otherIncome],
    ['Finance cost (₹ cr)', [1650, 2250, 2700], A.interest],
  ],
};

const S = V.sotp.parts, part = n => S.find(p => p.name.startsWith(n));
const gen = part('Generation'), td = part('Transmission'), re = part('Renewables'), nd = part('Less: net debt'), lease = part('Nabha lease');
const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const chg = i => r1((ne[i] / oe[i] - 1) * 100);
const ebChg = i => r1((F.ebitda[i] / old.ebitda[i] - 1) * 100);
const out = {
  symbol: 'TORNTPOWER', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Headline beat is one-offs and light depreciation; Nabha books less EBITDA under lease accounting. Target trimmed, SELL retained',
  verdict: `A headline beat of low quality: owners' PAT ₹${n0(act.pat)} cr was ${Math.round((act.pat / est.pat - 1) * 100)}% above our path, but ₹${oneOff} cr of net one-offs and lower depreciation explain all of it, and operating EBITDA (₹${n0(act.ebitda)} cr) was ${Math.abs(Math.round((act.ebitda / est.ebitda - 1) * 100))}% short. We cut FY28-29E EBITDA by ${Math.min(Math.abs(ebChg(1)), Math.abs(ebChg(2)))}-${Math.max(Math.abs(ebChg(1)), Math.abs(ebChg(2)))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% above it: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+24% YoY), ${r1((act.rev / est.rev - 1) * 100)}% above our path on Nabha's first full quarter and power-purchase pass-through; operating EBITDA ₹${n0(act.ebitda)} cr (+15% YoY) but the margin fell to ${r1(mg(act))}% (Q2FY26 ${r1(mg(y))}%) as gas PLF dropped to 16.6% (25.2%) and Nabha came in at ₹142 cr, not the ~₹250 cr a quarter we had assumed.`,
    `Below EBITDA it flatters: other income ₹249 cr carried ₹115 cr of indemnity income and a ₹52 cr LNG hedge gain (less ₹44 cr of SECI-XII damages in costs), and depreciation rose only ₹18 cr QoQ because Nabha sits on the balance sheet as a lease receivable. Underlying owners' PAT ~₹${n0(undPat)} cr is still ${Math.round((undPat / est.pat - 1) * 100)}% above our path, all of it from the lower depreciation; finance cost ₹${act.int} cr was on our path.`,
    'Regulated core steady: licensed and franchise volumes +1-3% (Dahej +22%), franchise losses lower (Agra 10.2%, SMK 22.1% in H1), distribution PBDIT +₹76 cr YoY. Wind PLF 39.2% (30.1%) lifted renewables; 240 MW commissioned and FY27 guidance raised to 1.4-1.6 GW.',
    `What changed: Nabha's reported EBITDA cut to ₹600-660 cr a year (lease basis) with its ₹216 cr of yearly principal recovery valued separately in the SOTP; depreciation rate 3.6% → ${A.depRateOnGrossBlock}%; FY27E other income lifted for H1's one-offs. FY27E EPS (${Math.abs(chg(0))}%), FY28-29E (${Math.abs(chg(1))}%) / (${Math.abs(chg(2))}%). Method and 10.5x Sep-28E EV/EBITDA unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case: India\'s best-run private discom, a gas fleet that is a swing factor rather than a growth engine, and a construction bill (~₹39,000 cr of capex over FY27-29E plus Nabha) whose depreciation and interest arrive years before Raigad and Anuppur earn, so EPS stays flat near ₹47-48 while the price already pays for the growth. Q2 fits that: distribution and wind did the work, gas PLF fell again to 16.6%, and finance cost doubled YoY with the Nabha debt.',
    'Nabha is the change. We had modelled it like an owned plant (₹1,000 cr EBITDA, ~₹325 cr depreciation). Torrent books it under lease accounting: reported EBITDA of ~₹142 cr a quarter, ₹54 cr of principal recovery that never touches the P&L, and almost no depreciation. Profit is roughly unchanged (lower EBITDA, lower depreciation), but on an EV/EBITDA valuation it would cut value unless the principal recovery is counted. We count it (₹216 cr a year at 10.5x = ₹2,268 cr) and still end ~₹30 a share lower, because cash earnings on a PPE basis (~₹200 cr a quarter, ~₹800 cr a year) are below the ₹1,000 cr we used. Management still talks of ~₹1,000 cr at steady state; we wait for evidence.',
    'We do not chase the raised renewable guidance (1.4-1.6 GW vs our 1,000 MWp for FY27): only ~310 MW was commissioned in H1, a 300 MW SECI wind PPA was terminated and moved to merchant, and execution is H2-weighted. Bhiwandi\'s agreement still ends in Jan-2027 with no renewal announced; it stays in our base case and out of our bear case.',
  ],
  valuation: {
    rows: [
      ['Generation (SOTP)', `${gen.mult}x Sep-28E PBDIT ₹${n0(gen.metric)} cr`, Math.round(gen.perShare)],
      ['Transmission & distribution', `${td.mult}x Sep-28E PBDIT ₹${n0(td.metric)} cr`, Math.round(td.perShare)],
      ['Renewables', `${re.mult}x Sep-28E PBDIT ₹${n0(re.metric)} cr`, Math.round(re.perShare)],
      ['Nabha lease principal (new)', '₹216 cr a year × 10.5x', Math.round(lease.perShare)],
      ['Net debt Sep-27E, unallocated, projects at cost, minorities', `net debt ₹${n0(-nd.value)} cr`, Math.round(S.filter(p => ![gen, td, re, lease].includes(p)).reduce((s, p) => s + p.perShare, 0))],
      ['SOTP (primary)', 'per share', Math.round(V.sotp.tp)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.wacc)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (10.5x Sep-28E EV/EBITDA on each segment, from Torrent's own forward EV/EBITDA history and the Power sector's five-year move): one quarter, and an accounting choice on Nabha, do not change that evidence. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 5-Nov-2026 close of ₹${n0(M.price.last)}. The stock closed at ₹1,234.40 on 4-Nov (results after market) and rose 2.5% on 5-Nov. The P/E (₹${Math.round(pe.value)}) and DCF (₹${Math.round(dcf.value)}) cross-checks sit below the SOTP: the capex plan consumes the cash flow until FY30.`,
    scen: [['Bear', SC.bear.tp, '7x: Bhiwandi lost, gas weak for longer, renewables slip a year'], ['Base', V.tp, '10.5x Sep-28E segment PBDIT'], ['Bull', SC.bull.tp, '13.5x: LNG at US$6-8, Bhiwandi renewed, RE on guidance']],
  },
  risks: [
    'Upside: Nabha reaches management\'s ~₹1,000 cr steady-state EBITDA; renewables are commissioned on the raised 1.4-1.6 GW guidance.',
    'Upside: a softer LNG market (term cargoes from JERA and BP from 2027) revives gas merchant sales and RLNG trading.',
    'Downside: Bhiwandi franchise (agreement to Jan-2027) not renewed; tariff-order or true-up disallowances in Gujarat and DNH&DD.',
    'Downside: cost or time overruns at Raigad (₹14,000 cr, SCOD Mar-2030) and Anuppur (₹23,000 cr); rising leverage as capex runs at ~₹10,000-19,000 cr a year.',
    'Accounting: lease accounting for Nabha makes reported EBITDA and depreciation non-comparable with history and peers.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 results and investor presentation (BSE/NSE), the 4-Nov-2026 earnings call (as summarised on 5-Nov; the transcript was not reachable), results-day news, and the 5-Nov closing price (Screener.in daily series). No pre-results consensus poll and no post-results broker targets dated by 5-Nov were found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`TORNTPOWER Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} vs act ${act.ebitda}, PAT ${Math.round(est.pat)} vs ${act.pat} (underlying ${Math.round(undPat)}); EPS chg ${[0, 1, 2].map(chg).join('/')}%`);

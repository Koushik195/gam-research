// Godawari Power & Ispat Q2FY27 (Jul-Sep 2026) results update, dated 16-Nov-2026: the trading day after the 13-Nov-2026
// results (Board meeting 13:00-16:15 IST on Friday 13-Nov, after the close; filed that evening). The analyst call was held on
// 16-Nov at 12:00 IST, before that day's close. March year-end (results for the "quarter and half year ended 30th September
// 2026"; year ended 31-Mar-2026 = FY26), so Jul-Sep 2026 is Q2FY27. Writes data/raw/GPIL/research/updates/Q2FY27.json, read by
// public/update.html. New estimates, target and scenarios come from data/models/GPIL.json; old estimates from history.json;
// the initiation's other lines (other income, depreciation, interest) from public/frozen/GPIL.json.
// Usage: node src/model.js GPIL && node tools/authoring/GPIL.update-Q2FY27.js && node src/model.js GPIL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GPIL', 'research');
const rd = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const M = rd(path.join(ROOT, 'data', 'models', 'GPIL.json'));
const H = rd(path.join(RD, 'history.json'));
const FZ = rd(path.join(ROOT, 'public', 'frozen', 'GPIL.json'));
const A0 = rd(path.join(RD, 'versions', '2026-09-30-initiation.json')).assumptions;
const A = rd(path.join(RD, 'assumptions.json'));
const DATE = '2026-11-16';
if (M.meta.asOf !== DATE) throw new Error(`GPIL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (FZ.forecast.dcf.tp !== 235 || A0.asOf !== '2026-09-30') throw new Error('frozen initiation copy is not the 30-Sep-2026 report');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, F0 = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const f1 = v => v.toFixed(1);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;
const sg = v => `${v >= 0 ? '+' : '−'}${f1(Math.abs(v))}%`;
// Close on 16-Nov-2026 (Screener daily series, NSE): ₹223.45; 13-Nov ₹220.14; 12-Nov ₹221.90. The engine's weekly series
// ends at the 13-Nov point, so the note uses the 16-Nov close.
const PX = M.price.lastDate === DATE ? M.price.last : 223.45;
const up = pct(V.tp, PX);

// Sources (all public by the close on 16-Nov-2026). No transcript of the 16-Nov call was on file when this was written; call
// statements are taken from a same-day summary of the recording and are marked as such.
const SRC = {
  res: { t: 'Godawari Power & Ispat, outcome of Board meeting and unaudited standalone and consolidated results (incl. balance sheet and cash flow) for the quarter and half year ended 30-Sep-2026, filed with BSE/NSE 13-Nov-2026 (meeting 13:00-16:15 IST)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=785f1630-dbce-410c-9a48-971a0c583877.pdf' },
  ppt: { t: 'Godawari Power & Ispat, Investor Presentation Q2 & H1 FY27 (volumes, realisations, guidance, projects), filed with BSE/NSE 14-Nov-2026 (revised version filed the same day)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=709bc14c-abb9-466f-a5d1-c78e29897d79.pdf' },
  call: { t: 'GPIL Q2FY27 analyst call, 16-Nov-2026 12:00 IST (hosted by Monarch Networth Capital), as summarised from the company\'s recording by Compounding AI, 16-Nov-2026', url: 'https://compoundingai.in/market-news/gpil-q2-fy27-earnings-call' },
  mb: { t: 'Multibagg, 13-Nov-2026 (results, Jammu Pigments exit loss, call intimation: 16-Nov 12:00 IST)', url: 'https://www.multibagg.ai/market-pulse/articles/godawari-power-q2-profit-falls-cmwf1g5j400592sqrrqv115td' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income) and daily price series (NSE)', url: 'https://www.screener.in/company/GPIL/consolidated/' },
};

// Q2FY27 actual (consolidated filing; EBITDA = revenue less expenses before finance cost and depreciation, as the company and
// Screener report it; other income includes the share of associates), Q1FY27 and Q2FY26 from the same filing, and GAM's implied
// Q2 estimate: the initiation's FY27E less the Q1 actual, spread over Q2-Q4 in FY26's quarterly shape (Screener: revenue
// 1,308 / (1,308 + 1,139 + 1,610) = 32.2%; EBITDA 260 / (260 + 218 + 439) = 28.4%), a third of the remaining FY27E other income,
// depreciation and finance cost, and the initiation's 26% tax rate. The initiation flagged Q2 as weak (2 MTPA pellet line shut).
const ebitdaOf = (rev, totalExp, fin, dep) => rev - (totalExp - fin - dep);
const act = { rev: 1631.53, oi: 23.28 + 0.50, dep: 52.24, int: 24.78, pbt: 142.74, exc: -22.33, pat: 85.00, own: 84.70, pel: 6.31, pr: 9354 };
act.ebitda = ebitdaOf(act.rev, 1512.57, act.int, act.dep); act.patx = act.pat - act.exc; act.eps = act.pat / sh;
const q1 = { rev: 1750.47, oi: 33.28 + 5.19, dep: 50.05, int: 20.33, pbt: 301.82, pat: 222.37, pel: 6.33, pr: 10340 };
q1.ebitda = ebitdaOf(q1.rev, 1487.12, q1.int, q1.dep); q1.patx = q1.pat; q1.eps = q1.pat / sh;
const ly = { rev: 1307.68, oi: 19.48 + 3.49, dep: 41.31, int: 11.24, pbt: 230.56, pat: 161.65, pel: 4.43, pr: 9364 };
ly.ebitda = ebitdaOf(ly.rev, 1100.09, ly.int, ly.dep); ly.patx = ly.pat; ly.eps = ly.pat / sh;
const est = { rev: (F0.sales[0] - q1.rev) * 1308 / (1308 + 1139 + 1610), ebitda: (F0.ebitda[0] - q1.ebitda) * 260 / (260 + 218 + 439) };
est.oi = (F0.otherIncome[0] - q1.oi) / 3; est.dep = (F0.dep[0] - q1.dep) / 3; est.int = (F0.interest[0] - q1.int) / 3;
est.pbt = est.ebitda + est.oi - est.dep - est.int; est.pat = est.pbt * (1 - A0.taxRate[0] / 100); est.patx = est.pat; est.eps = est.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Pellet sales (lakh t)', a: act.pel, e: null, c: null, y: ly.pel, q: q1.pel, f: 'n2' },
    { k: 'Pellet realisation (₹/t)', a: act.pr, e: null, c: null, y: ly.pr, q: q1.pr, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income incl. associates (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT before exceptional item (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT before exceptional item (₹ cr)', a: act.patx, e: est.patx, c: null, y: ly.patx, q: q1.patx, f: 'n0' },
    { k: 'PAT, reported (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, reported (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E less Q1 actual, spread over Q2-Q4 in FY26's quarterly shape (revenue 32.2%, EBITDA 28.4% of the nine-month balance), a third of the remaining FY27E other income (₹${n0(est.oi)} cr), depreciation and finance cost, 26% tax. Q2 PAT includes a ₹22.3 cr exceptional loss (fair-value write-down on exiting the 49% stake in Jammu Pigments) (tax of ₹35.4 cr is 24.8% of PBT before the item, so no visible tax credit). EPS on ${f1(sh)} cr issued shares (company basic EPS ₹1.38 uses ~61.5 cr, net of trust- and subsidiary-held shares). PAT includes ₹0.3 cr for minorities. No published consensus found.`,
  src: [SRC.res, SRC.ppt, SRC.scr],
};

// Sales volumes and realisations by product (presentation pp.13-14; tonnes and ₹/t): [name, Q2FY27, Q1FY27, Q2FY26].
const vol = [['Iron ore pellets', 630922, 633103, 442758], ['Sponge iron', 15105, 50218, 41845], ['Steel billets', 42118, 40122, 38628], ['M.S. rounds', 35469, 24954, 31934],
  ['H.B. wire', 28804, 25836, 25884], ['Ferro alloys', 22413, 27154, 21654], ['Galvanised fabricated products', 16823, 21464, 18090], ['Rolled structural products', 8612, 9120, 5301]];
const real = [['Iron ore pellets', 9354, 10340, 9364], ['Sponge iron', 28732, 25863, 25571], ['Steel billets', 43003, 44369, 39454], ['M.S. rounds', 47951, 46767, 42167],
  ['H.B. wire', 48529, 48479, 44875], ['Ferro alloys', 79739, 82058, 74433], ['Galvanised fabricated products', 80347, 78232, 79035], ['Rolled structural products', 53567, 53204, 50486]];
const qy = r => [r[0], r1(pct(r[1], r[2])), r1(pct(r[1], r[3]))];
// Consolidated balance sheet (filing): cash, other bank balances, current and non-current investments, associates; borrowings and
// leases. Jammu Pigments (held for sale, ₹222.7 cr at fair value) shown separately.
const cashSep = 352.28 + 351.45 + 110.01 + 21.16 + 19.14, debtSep = 328.60 + 391.78 + 15.79 + 1.41, jpl = 222.66;
const cashMar = 306.16 + 838.43 + 34.13 + 65.06 + 291.55, debtMar = 238.08 + 188.61 + 15.38 + 1.41;
const ncSep = cashSep + jpl - debtSep, ncMar = cashMar - debtMar;
const ops = {
  verticalsHead: 'Sales volume by product', geosHead: 'Realisation by product (₹/t)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: vol.map(qy), geos: real.map(qy),
  kpis: [
    ['Iron ore mined (lakh t)', '4.48', '5.38', '−31% YoY: no land to dump overburden; FY27 guidance cut to 2.5 MnT (was 3.4)'],
    ['Pellets produced (lakh t)', '7.99', '9.04', 'New 2 MTPA line shut as uneconomic on bought ore; FY27 guidance 3.5 MnT (was 4.0)'],
    ['Pellet price at the 16-Nov call (₹/t)', '~10,500', '', 'Q2 realisation ₹9,354/t (Q1 ₹10,340); management sees ₹9,500-10,500 ex-Raipur for 6-8 months (call)'],
    ['Coal and power cost hit in Q2 (₹ cr)', '~40-45', '', 'DRI coal +₹1,000-1,500/t (~₹15 cr); power +₹0.50-0.75/unit and coal (~₹25-30 cr) (call)'],
    ['Ore to be bought, H2FY27 / FY28 (MnT)', '~0.7-0.8 / ~0.5', '', 'Management: fully captive from FY28-29 (call)'],
    ['H1 capex, consolidated (₹ cr)', '944', '', 'Beneficiation ₹258 cr, 100 MW solar ₹240 cr and CRM ₹109 cr spent to Sep-26 (presentation)'],
    ['Net cash incl. Jammu Pigments (₹ cr)', n0(ncSep), `${n0(ncMar)} at Mar-26`, `Borrowings ₹${n0(debtSep - 17.2)} cr (₹${n0(debtMar - 16.79)} cr); Jammu Pigments held for sale at ₹${n0(jpl)} cr`],
    ['BESS (20 GWh)', 'No tender won', '', 'First containers June-July 2027; ₹2,795 cr credit lines sanctioned, GPIL guarantee (call; filing)'],
  ],
  src: [SRC.ppt, SRC.res, SRC.call],
};

const quotes = [
  ['B.L. Agrawal, Chairman & Managing Director', 'However, profitability was impacted by elevated input costs, primarily due to higher iron ore procurement costs stemming from mining-related constraints and higher coal prices amid the ongoing West Asia crisis.', 'ppt'],
  ['B.L. Agrawal, Chairman & Managing Director', 'The permission for overburden dumping and the commissioning of the beneficiation plant are expected to strengthen captive iron ore utilization, improve cost efficiencies, and support margin recovery from Q4FY27.', 'ppt'],
  ['B.L. Agrawal, Chairman & Managing Director', 'The 20 GWh BESS project is also progressing well and is slated for commissioning in Q1FY28.', 'ppt'],
  ['Company (presentation, operational highlights)', 'The decline in Iron Ore Mining volumes was primarily due to space constraints for overburden dumping. This resulted in higher market procurement of iron ore for pellet production, contributing to elevated input costs.', 'ppt'],
  ['B.L. Agrawal, Chairman & Managing Director', 'The 5.4 MnT Beneficiation Plant remains on track for commissioning in Q3FY27, with the full benefits of expanded pellet capacity and improved profitability expected from Q4FY27.', 'ppt'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count (issued shares).
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const s0 = k => A0.segments.find(s => s.key === k), s1 = k => A.segments.find(s => s.key === k);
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
    ['Core revenue growth (%)', s0('core').growth, s1('core').growth],
    ['Core EBITDA margin (%)', s0('core').marginPct, s1('core').marginPct],
    ['BESS EBITDA margin (%)', s0('bess').marginPct, s1('bess').marginPct],
    ['Other income incl. associates (₹ cr)', A0.otherIncome, A.otherIncome],
    ['Finance cost (₹ cr)', A0.interest, A.interest],
    ['Capex (₹ cr)', A0.capex, A.capex],
  ],
};

const sotp = V.blend.methods.find(m => m.key === 'sotp'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const parts = V.sotp.parts, eb28 = parts.filter(p => p.mult === 7.5).reduce((s, p) => s + p.metric, 0);
const nc27 = parts.find(p => /^Net cash/.test(p.name)).value, mino = -parts.find(p => /minorities/.test(p.name)).value;
const P0 = FZ.forecast.dcf.sotp.parts, eb28o = P0.filter(p => p.mult === 7.5).reduce((s, p) => s + p.metric, 0), nc27o = P0.find(p => /^Net cash/.test(p.name)).value;
const evx = (PX * sh - nc27 + mino) / eb28, ndTxt = v => (v < 0 ? `net debt ₹${n0(-v)} cr` : `net cash ₹${n0(v)} cr`);
const ech = F.ebitda.map((v, i) => pct(v, old.ebitda[i])), pch = ne.map((v, i) => pct(v, oe[i]));
const h2 = { rev: F.sales[0] - act.rev - q1.rev, ebitda: F.ebitda[0] - act.ebitda - q1.ebitda };
const rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'GPIL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-13', price: PX, priceDate: DATE,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Ore shortage and coal costs take the margin to 12%; captive ore slips to FY28. Estimates cut, target ₹${n0(V.tp)}, HOLD retained`,
  verdict: `A clear miss: EBITDA ₹${n0(act.ebitda)} cr was ${f1(-pct(act.ebitda, est.ebitda))}% below our path (margin ${f1(mg(act))}% vs ${f1(mg(est))}%) as GPIL bought ore it could not mine and coal and power cost more. We cut FY27-29E EPS by ${pch.map(v => f1(-v)).join(' / ')}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${PX.toFixed(2)} the stock is ${f1(-up)}% above it: ${rating}, at the bottom of the band.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (${sg(pct(act.rev, ly.rev))} YoY, ${sg(pct(act.rev, q1.rev))} QoQ), ${f1(pct(act.rev, est.rev))}% above our path on pellet volumes (+42% YoY) and higher steel prices. EBITDA ₹${n0(act.ebitda)} cr (${sg(pct(act.ebitda, ly.ebitda))} YoY, ${sg(pct(act.ebitda, q1.ebitda))} QoQ) against our ₹${n0(est.ebitda)} cr; margin ${f1(mg(act))}%, the lowest in at least three years. PAT ₹${n0(act.pat)} cr, or ₹${n0(act.patx)} cr before a ₹22.3 cr loss on exiting Jammu Pigments (our path ₹${n0(est.pat)} cr).`,
    `Why: the Ari Dongri mine produced 31% less (no land to dump overburden), so GPIL bought ore and shut its new 2 MTPA pellet line as uneconomic; pellet realisation fell 10% QoQ to ₹9,354/t; coal and power cost ~₹40-45 cr more in the quarter (West Asia crisis; call). Steel did better: billet, rounds and wire realisations +8-14% YoY.`,
    `FY27 guidance cut: mining 2.5 MnT (was 3.4), pellets 3.5 MnT (was 4.0). On the call management expected Q3 margins similar to Q2, a marginal improvement in Q4 and normal margins from Q1FY28, with ~0.5 MnT of ore still bought in FY28. BESS: first containers June-July 2027, no tender won yet; management now puts its long-term margin at 5-7%. Net cash fell to ₹${n0(ncSep)} cr incl. Jammu Pigments (₹${n0(ncMar)} cr at Mar-26) after ₹944 cr of H1 capex.`,
    `What changed: core EBITDA margin ${s0('core').marginPct.join(' / ')}% → ${s1('core').marginPct.join(' / ')}% (FY27-29E), BESS margin 7% → 6%, ₹300 cr more capex (new C&I BESS, container line, EV dumpers). EBITDA ${ech.map(sg).join(' / ')}; the 7.5x Sep-28E EV/EBITDA is unchanged. Target ₹${n0(prev.tp)} → ₹${n0(V.tp)}.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation case was a good captive-ore pellet and steel chain that earns ~₹1,200-1,300 cr of EBITDA in an ordinary year and ~₹1,700 cr once its ore is fully captive (our FY28E), plus battery and cold-rolling businesses that add revenue at low margins. Q2 shows the "fully captive" step slipping. Without land to dump overburden the mine produced 4.5 lakh t (6.5 lakh t a year ago); bought fines cost ₹3,000-3,500/t more than own ore (call), and pellets made from them earn only ₹500-700/t (call), so the new pellet line was shut. The quarter's margin (${f1(mg(act))}%) is what this business earns on bought ore in a weak pellet market with dear coal.`,
    `H2FY27: pellets were ~₹10,500/t at the call (₹9,354/t in Q2), which helps, but ~0.7-0.8 MnT of ore is still to be bought and management itself expects Q3 margins similar to Q2. We take H2 revenue ₹${n0(h2.rev)} cr and EBITDA ₹${n0(h2.ebitda)} cr (${f1(h2.ebitda / h2.rev * 100)}%), so FY27E EBITDA ₹${n0(F.ebitda[0])} cr (was ₹${n0(old.ebitda[0])} cr) and PAT ₹${n0(F.pat[0])} cr before the exceptional item (was ₹${n0(old.pat[0])} cr).`,
    `FY28-29E: management expects normal margins from Q1FY28, once the dumping permission arrives and the 5.4 MnT beneficiation plant runs, but its own plan still buys ~0.5 MnT of ore in FY28 and coal and power have not come back down. We cut the core margin to 21% in FY28E (was 24%) and 23% in FY29E (was 24%); each point of FY28E core margin is ~₹75 cr of EBITDA, ~₹8 a share. BESS volumes stay at 4 / 10 GWh (we were already below management's 5-6 GWh for FY28) but at 6% margin; no order has been won. Higher debt (BESS term loan, CRM loan) lifts finance cost to ₹120 cr a year. FY28-29E EPS ${pch.slice(1).map(sg).join(' / ')}.`,
    `Why still HOLD: the target falls ${f1(-pct(V.tp, prev.tp))}% but the stock rose 16% from its 3-Nov low (₹192.69) to 16-Nov and is about where we initiated (₹${prev.price}). At ₹${PX.toFixed(2)} GPIL trades at ~${f1(evx)}x Sep-28E EV/EBITDA on our numbers, about the 7.5x we pay, and ${f1(PX / ne[1])}x FY28E EPS. The upside case needs the approvals to land on time; the downside is a second year of bought ore.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `7.5x Sep-28E EBITDA ₹${n0(eb28)} cr; Sep-27E ${ndTxt(nc27)}; minorities ₹${n0(mino)} cr`, Math.round(sotp.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${f1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (7.5x Sep-28E EV/EBITDA on core, BESS and CRM, from GPIL's own one-year-forward EV/EBITDA median since Apr-2021 moved by the steel set; plus Sep-27E net cash, less minorities, now at the Sep-26 book of ₹38 cr) and roll nothing forward: seven weeks on, only the forecasts change. Sep-28E EBITDA falls ${f1(-pct(eb28, eb28o))}% to ₹${n0(eb28)} cr (~₹${n0((eb28o - eb28) * 7.5 / sh)} a share) and Sep-27E net debt rises by ₹${n0(nc27o - nc27)} cr (~₹${n0((nc27o - nc27) / sh)} a share: lower cash profit and more capex). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${f1(-up)}% below the 16-Nov-2026 close of ₹${PX.toFixed(2)}. The results came after the close on 13-Nov (₹220.14); the stock rose 1.5% on 16-Nov.`,
    scen: [['Bear', SC.bear.tp, '4x: ore bought into FY29, pellets ₹8,500-9,000/t, BESS margins ~3%'], ['Base', V.tp, '7.5x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '7.5x on higher margins: fully captive in FY28, pellets ~₹10,000/t, BESS at 8%']],
  },
  risks: [
    'Upside: the dumping permission and the beneficiation plant arrive on time and the mine runs at 6 MTPA from early FY28; fully captive ore takes the core margin back to 24-25% (each point ≈ ₹8 a share).',
    'Approvals slip again: a second year of bought ore (₹3,000-3,500/t dearer) and a part-time pellet line.',
    'Prices: pellets back to ₹8,500-9,000/t (the mid-2026 low) as new captive capacity and Simandou ore arrive; coal and power stay high.',
    'BESS: no tender won; first containers June-July 2027; a 5-7% margin business carrying ₹1,995 cr of non-fund limits guaranteed by GPIL.',
    'Capital allocation: new projects keep being added (C&I BESS, container line, EV dumpers, an EPC arm, a solar stake) while net cash falls; ₹120 cr of inter-corporate loans are being recalled.',
  ],
  estimates,
  keyFinNote: `FY26 PAT is after an ₹18 cr net exceptional loss; FY27E leaves out Q2's ₹22.3 cr loss on Jammu Pigments. EPS on ${f1(sh)} cr issued shares; the company's EPS uses ~61.5 cr (net of trust- and subsidiary-held shares).`,
  asOfNote: 'Written with information public by the close on 16-Nov-2026: the results filed on 13-Nov-2026, the investor presentation (14-Nov-2026), the analyst call held at noon on 16-Nov-2026 (from a same-day summary of the recording; no transcript was used), results-day news, and the 16-Nov closing price (Screener.in daily series, NSE). No published consensus or post-results broker notes are used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`GPIL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate} (model ${M.price.last} on ${M.price.lastDate}), upside ${out.upside}%, bull ${out.bull} bear ${out.bear}; est rev ${n0(est.rev)} EBITDA ${n0(est.ebitda)} (${f1(mg(est))}%) PAT ${n0(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${n0(act.ebitda)}/${act.pat}; EBITDA chg ${ech.map(f1)} EPS chg ${pch.map(f1)} EPS old ${oe.map(f1)} new ${ne.map(f1)}; eb28 ${n0(eb28)} (was ${n0(eb28o)}) nc27 ${n0(nc27)} (was ${n0(nc27o)}) evx ${f1(evx)} ncSep ${n0(ncSep)} ncMar ${n0(ncMar)} H2 ${n0(h2.rev)}/${n0(h2.ebitda)}`);

// Sobha Q2FY27 (Jul-Sep 2026; March year-end) results update, dated 21-Oct-2026: the first trading day after the results
// (results and investor presentation filed 19-Oct-2026; earnings call 19-Oct-2026 18:30 IST; 20-Oct-2026 was a market holiday,
// with no NSE bhavcopy). Writes data/raw/SOBHA/research/updates/Q2FY27.json, read by public/update.html. New estimates/target
// come from data/models/SOBHA.json; old estimates are the initiation's (history.json; book per share from public/frozen/SOBHA.json;
// old drivers from versions/2026-09-30-initiation.json). Modelled on TCS / BRIGADE.update-Q2FY27.js.
// Usage: node src/model.js SOBHA && node tools/authoring/SOBHA.update-Q2FY27.js && node src/model.js SOBHA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SOBHA', 'research');
const rj = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const M = rj(path.join(ROOT, 'data', 'models', 'SOBHA.json'));
const H = rj(path.join(RD, 'history.json'));
const A = rj(path.join(RD, 'assumptions.json'));
const A0 = rj(path.join(RD, 'versions', '2026-09-30-initiation.json')).assumptions; // initiation drivers
const FZ = rj(path.join(ROOT, 'public', 'frozen', 'SOBHA.json')); // initiation model, 30-Sep-2026
const DATE = '2026-10-21';
if (M.meta.asOf !== DATE) throw new Error(`SOBHA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, F0 = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ch = (a, b) => r1((a / b - 1) * 100);
const r5 = v => Math.round(v / 5) * 5;
const inr2 = v => v.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const sg = v => `${v < 0 ? '−' : '+'}${Math.abs(v)}%`;
// House price: NSE bhavcopy closing price (ClsPric). The engine's closes file for 21-Oct has no SOBHA entry, so the model
// carries Screener's 16-Oct weekly point; the update uses the exchange close.
const CLOSE = 1211.90, PREV_CLOSE = 1176.00, OPEN = 1148.80, LOW = 1112.10; // 21-Oct (open, low, close) and 19-Oct close
const px = M.price.lastDate === DATE ? M.price.last : CLOSE;
if (Math.abs(px - CLOSE) > 0.01) console.warn(`SOBHA: model price ₹${M.price.last} (${M.price.lastDate}) differs from the 21-Oct close ₹${CLOSE}`);
const upside = (V.tp / CLOSE - 1) * 100;

// Sources (all public by the close on 21-Oct-2026).
const SRC = {
  ppt: { t: 'Sobha investor presentation Q2 FY2027, BSE/NSE filing 19-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachLive/f16b0817-a9cb-4dcb-aa99-bc9c20398369.pdf' },
  opu: { t: 'Sobha real estate operational update Q2 FY2027, NSE/BSE filing 2-Oct-2026', url: 'https://nsearchives.nseindia.com/corporate/SOBHA_02102026180646_SOBHA_Operational_Update_Q2_FY_2027.pdf' },
  call: { t: 'Sobha Q2FY27 earnings call, 19-Oct-2026 18:30 IST (wording from the auto-generated transcript on multibagg.ai)', url: 'https://www.multibagg.ai/deep-dive/concall-monitor/sobha-ltd-MBEQU1431/q2-fy27' },
  sov: { t: 'Sovrenn, Sobha Q2FY27 call summary, 19-Oct-2026 21:22 IST (margin and delivery outlook)', url: 'https://www.sovrenn.com/knowledge/sobha-q2-fy27-concall-15-ebitda-margin-outlook-robust-order-book-outlook' },
  ians: { t: 'IANS via InvestmentGuru India, 20-Oct-2026 09:14 IST (consolidated revenue, EBITDA, net profit)', url: 'https://investmentguruindia.com/newsdetail/sobha-q2-profit-slumps-55-pc-revenue-declines-31-pc681135' },
  sahi: { t: 'Sahi, 21-Oct-2026 06:58 IST: consolidated results and a PAT estimate of ₹82.5 cr (compiler not named)', url: 'https://www.sahi.com/news/sobha-q2-net-profit-declines-yoy-to-33-crore-on-970-crore-revenue' },
  pl: { t: 'Prabhudas Lilladher, real estate sector update (pre-sales trend), 28-Sep-2026: Sobha Q2FY27 pre-sales ~₹2,400-2,500 cr', url: 'https://investmentguruindia.com/newsdetail/real-estate-sector-update-pre-sales-trend-by-prabhudas-liladher-capital-ltd502356' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income)', url: 'https://www.screener.in/company/SOBHA/consolidated/' },
  nse: { t: 'NSE bhavcopy (closing price, ClsPric), 19-Oct and 21-Oct-2026', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261021_F_0000.csv.zip' },
};

// GAM's implied Q2 estimate, from the initiation (assumptions of 30-Sep-2026 and public/frozen/SOBHA.json). Real-estate revenue =
// FY27E (₹4,419.7 cr x 1.131) less Q1 (₹1,106.8 cr), phased as in FY26 (Q2 ₹1,199 cr of Q2-Q4 ₹3,730 cr); contracts and
// manufacturing = FY27E (₹770.8 cr x 1.012) less Q1 (₹171.3 cr), evenly. EBITDA at the margin the rest of FY27E implied after
// Q1 (₹77.6 cr); other income, interest and depreciation a third of the rest of FY27E after Q1 (₹52.0, ₹32.1, ₹28.4 cr); tax 26%.
// Pre-sales: the initiation's "about ₹2,300 cr a quarter for the rest of the year" (the ₹10,577 cr target less Q1 ₹3,656 cr, / 3).
const re0 = A0.segments.find(s => s.key === 're'), cm0 = A0.segments.find(s => s.key === 'cm');
const o = { re: re0.base * (1 + re0.growth[0] / 100), cm: cm0.base * (1 + cm0.growth[0] / 100), sales: init.estimates.sales[0], ebitda: init.estimates.ebitda[0], oi: F0.otherIncome[0], int: F0.interest[0], dep: F0.dep[0] };
const q2w = 1199.0 / (1199.0 + 744.2 + 1786.8);
const est = { re: (o.re - 1106.8) * q2w, cm: (o.cm - 171.3) / 3 };
est.rev = est.re + est.cm; est.ebitda = est.rev * (o.ebitda - 77.6) / (o.sales - 1278.1);
est.oi = (o.oi - 52.0) / 3; est.pbt = est.ebitda + est.oi - (o.int - 32.1) / 3 - (o.dep - 28.4) / 3;
est.pat = est.pbt * (1 - A0.taxRate[0] / 100); est.eps = est.pat / sh; est.ps = (10577 - 3656.1) / 3;
const act = { ps: 2206.3, col: 2084.2, re: 749.0, rev: 967.06, ebitda: 68.73, oi: 50.1, pbt: 47.1, pat: 32.96, eps: 3.08 };
const q1 = { ps: 3656.1, col: 1924.4, re: 1106.8, rev: 1278.1, ebitda: 77.6, oi: 52.0, pbt: 69.1, pat: 50.8, eps: 4.76 };
const ly = { ps: 1902.6, col: 2045.8, re: 1199.0, rev: 1407.62, ebitda: 95.64, oi: 61.7, pbt: 98.9, pat: 72.53, eps: 6.78 };
const mg = x => x.ebitda / x.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Pre-sales, total (₹ cr)', a: act.ps, e: est.ps, c: 2450, y: ly.ps, q: q1.ps, f: 'n0', note: 'Consensus = Prabhudas Lilladher preview (midpoint)' },
    { k: 'Collections (₹ cr)', a: act.col, e: null, c: null, y: ly.col, q: q1.col, f: 'n0' },
    { k: 'Real-estate revenue (₹ cr)', a: act.re, e: est.re, c: null, y: ly.re, q: q1.re, f: 'n0' },
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'Profit before tax (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: 82.5, y: ly.pat, q: q1.pat, f: 'n0', note: 'Consensus = estimate cited by Sahi' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarter implied by the initiation: FY27E real-estate revenue less Q1, phased as in FY26 (Q2 = ${r1(q2w * 100)}% of Q2-Q4), contracts and manufacturing evenly, EBITDA margin ${r1(mg(est))}% (the rest of FY27E after Q1), other income ₹${n0(est.oi)} cr, tax 26%; pre-sales = the ~₹2,300 cr a quarter the initiation said the ₹10,577 cr target needs. Consensus: Prabhudas Lilladher's 28-Sep-2026 preview for pre-sales (~₹2,400-2,500 cr) and the ₹82.5 cr PAT estimate cited by Sahi (compiler not named); no revenue or EBITDA consensus was found. EBITDA is operating profit before other income (company definition, with other income: ₹119 cr, 11.7% of total income). Real-estate revenue is the presentation's (₹749 cr; with contracts ₹974 cr, ₹7 cr more than the ₹967 cr reported revenue, the rest being in other income). Pre-sales include joint-development partners' share (Sobha's share ₹1,882 cr).`,
  src: [SRC.ppt, SRC.opu, SRC.scr, SRC.ians, SRC.pl, SRC.sahi],
};
// Operating lines (company figures). Left: homes; right: cash and other lines. QoQ / YoY change.
const seg = k => A.segments.find(s => s.key === k), reNew = seg('re').base * (1 + seg('re').growth[0] / 100);
const ops = {
  verticalsHead: 'Homes business (Q2FY27)', geosHead: 'Cash and other lines (Q2FY27)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['Pre-sales, total (₹2,206 cr)', ch(2206.3, 3656.1), ch(2206.3, 1902.6)], ['Pre-sales, Sobha share (₹1,882 cr)', ch(1881.7, 2992.1), ch(1881.7, 1537.0)],
    ['Area sold (1.42 mn sq ft)', ch(1.42, 2.34), ch(1.42, 1.39)], ['Realisation (₹15,522 a sq ft)', ch(15522, 15655), ch(15522, 13648)], ['Units sold (828)', ch(828, 1432), null],
    ['Area completed (1.49 mn sq ft, 720 homes)', ch(1.486, 1.076), null], ['Real-estate revenue (₹749 cr)', ch(749.0, 1106.8), ch(749.0, 1199.0)]],
  geos: [['Real-estate collections (₹1,922 cr)', ch(1921.5, 1756.1), ch(1921.5, 1845.9)], ['Net operating cash flow (₹442 cr)', ch(442.2, 312.3), ch(442.2, 513.4)],
    ['Land payments (₹617 cr)', ch(617.2, 369.8), ch(617.2, 350.6)], ['Sales and marketing spend (₹103 cr)', ch(102.9, 87.7), ch(102.9, 59.2)], ['Overheads (₹95 cr)', ch(95.4, 84.6), ch(95.4, 85.2)],
    ['Contracts and manufacturing revenue (₹225 cr)', ch(224.9, 171.3), ch(224.9, 208.6)], ['Gross debt (₹1,505 cr)', ch(1505, 1110), null]],
  kpis: [
    ['Tables above', 'Homes; cash and other lines', 'n.a.', 'Company figures (operational update; presentation pp.9-20). Pre-sales include joint-development partners\' share; collections, outflows and land are from the company\'s cash-flow table'],
    ['Finished, awaiting occupancy certificate', '7 towers, 1.4 mn sq ft', 'n.a.', 'Completed in H1 (2.56 mn sq ft, 1,391 homes) but not yet handed over, so not yet booked as revenue (presentation p.11)'],
    ['FY27 pre-sales target', '≥₹10,577 cr (+30%), kept', '≥₹10,577 cr', 'H1 ₹5,862 cr (+47% YoY) = 55%; H2 needs ₹4,715 cr against ₹4,154 cr in H2FY26'],
    ['Launches', 'Q2 1.03 mn sq ft, ~₹1,270 cr', 'Q1 6.89 mn sq ft', 'SOBHA Bellevue, Calicut (0.83 mn sq ft, ₹1,150 cr) and SOBHA Boulevard plots, Mysuru (₹120 cr); Prabhudas Lilladher\'s preview counted three Q2 launches worth ~₹2,500 cr. H2: at least nine projects, over 11 mn sq ft (call)'],
    ['Margin outlook (company definition, with other income)', 'H2FY27 "much higher than 15%"; FY28 towards 20%', 'Q4FY27 exit 17-20%', 'Q2 11.7%, H1 10.6% (presentation p.23). FY27 deliveries "about 6 million square feet" (call); H2 revenue from deliveries ₹3,000-4,000 cr (Sovrenn)'],
    ['Sold, not yet booked as revenue', '₹22,041 cr', '₹20,553 cr', `${r1(22041 / reNew)}x our new FY27E real-estate revenue`],
    ['Net cash', '₹322 cr', '₹659 cr', 'Gross debt ₹1,505 cr at 7.75%, cash ₹1,827 cr. Q2: land ₹617 cr, capex ₹62 cr, dividend ₹64 cr. Management aims to stay at zero net debt through FY27 (call)'],
    ['Project cash flow still to come (Sobha share)', '₹19,748 cr', '₹19,481 cr', 'Completed and ongoing ₹12,517 cr plus forthcoming ₹7,231 cr (presentation p.13), before overheads, selling costs and tax'],
    ['Rental profit (NOI)', '₹13.8 cr', '₹14.6 cr', 'Operating commercial portfolio (presentation p.26)'],
  ],
  src: [SRC.opu, SRC.ppt, SRC.call, SRC.sov],
};

const MD = 'Jagadish Nangineni, Managing Director';
const quotes = [
  [MD, 'What we could recognize as the revenue itself has been lower because of ... handovers that we could do.'],
  [MD, 'Overall our plan for deliveries this year is about 6 million square feet.'],
  [MD, 'We are on track for our guidance and hopefully exceed in terms of sales for the entire financial year.'],
  [MD, 'We are quite confident of launching at least nine projects exceeding 11 million square feet during the remainder of FY27.'],
  [`${MD}, on the FY28 margin`, 'It will go towards 20%. And ... beyond.'],
  [MD, 'Any new cash outflow that would go from now on will be for addition of ... new lands.'],
  [MD, 'The overall demand seems to be quite steady.'],
].map(([who, text]) => ({ who, text, src: SRC.call.t }));

// Change in estimates: old = initiation (history.json; book from the frozen initiation model), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
  ],
  drivers: [
    ['Real-estate revenue growth (%)', re0.growth, seg('re').growth], ['Real-estate margin (%)', re0.marginPct, seg('re').marginPct],
    ['Contracts and manufacturing growth (%)', cm0.growth, seg('cm').growth], ['Interest (₹ cr)', A0.interest, A.interest], ['Tax rate (%)', A0.taxRate, A.taxRate],
  ],
};

const pb = V.blend.methods.find(m => m.key === 'pb'), nav = V.blend.methods.find(m => m.key === 'sotp');
const navPs = A.valuation.parts.reduce((s, p) => s + p.adj.base, 0) / 10.695; // NAV per share on the 10.695 cr shares in issue, as at initiation
const rr = r5(2.8 * pb.metric), w23 = r5(2.7 * pb.metric), pbNow = CLOSE / pb.metric, bv0 = FZ.forecast.dcf.blend.methods.find(m => m.key === 'pb').metric;
const up = Math.round(upside), tpChg = (V.tp / prev.tp - 1) * 100, epsChg = i => r1((ne[i] / oe[i] - 1) * 100), em = F.ebitda.map((v, i) => r1(v / F.sales[i] * 100));
const out = {
  symbol: 'SOBHA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-19', price: CLOSE, priceDate: DATE,
  rating: upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Record half-year sales, few handovers: Q2 profit misses while finished homes wait for certificates. HOLD, target ₹${n0(V.tp)}`,
  verdict: `A miss on the P&L, not on the business. Revenue ₹${n0(act.rev)} cr was ${Math.round((1 - act.rev / est.rev) * 100)}% below our path and PAT ₹${n0(act.pat)} cr ${Math.round((1 - act.pat / est.pat) * 100)}% below it (and ${Math.round((1 - act.pat / 82.5) * 100)}% below the ₹82.5 cr estimate cited by Sahi), because 1.4 mn sq ft of finished homes still awaited occupancy certificates. Pre-sales ₹2,206 cr (+16% YoY) were ${Math.round((1 - act.ps / est.ps) * 100)}% below our path. We cut FY27E EPS ${Math.abs(epsChg(0))}%; FY28-29E barely move (${sg(epsChg(1))} / ${sg(epsChg(2))}), so Sep-28E book falls ${r1(Math.abs(pb.metric / bv0 - 1) * 100)}% and the target ${r1(Math.abs(tpChg))}% to ₹${n0(V.tp)}. At ₹${inr2(CLOSE)} the upside is ${up}%: HOLD.`,
  takeaways: [
    `P&L: revenue ₹${n0(act.rev)} cr (−31% YoY, −24% QoQ) against our ₹${n0(est.rev)} cr; real-estate revenue ₹${act.re} cr (−38% YoY) against ₹${n0(est.re)} cr. EBITDA ₹${r1(act.ebitda)} cr, a ${r1(mg(act))}% margin (our ${r1(mg(est))}%; Q1 ${r1(mg(q1))}%). Finance cost rose 25% QoQ and tax was 30%: PAT ₹${n0(act.pat)} cr (−55% YoY) against our ₹${n0(est.pat)} cr.`,
    `Homes: pre-sales ₹2,206 cr (+16% YoY; Q1 had two large launches) on 1.42 mn sq ft at ₹15,522 a sq ft (+14% YoY), ${Math.round((1 - act.ps / est.ps) * 100)}% below our ₹${n0(est.ps)} cr path and 10% below Prabhudas Lilladher's ~₹2,450 cr. Only ~₹1,270 cr was launched (PL's preview counted ~₹2,500 cr). H1 ₹5,862 cr is 55% of the ₹10,577 cr target, which management kept.`,
    'Cash: record collections of ₹2,084 cr, but net operating cash flow ₹442 cr (−14% YoY) did not cover land (₹617 cr), capex and the dividend: net cash fell to ₹322 cr from ₹659 cr and gross debt rose to ₹1,505 cr. Homes sold and not yet booked as revenue reached ₹22,041 cr.',
    `What changed: FY27E real-estate revenue −6% to ₹${n0(reNew)} cr (handovers), contracts and manufacturing growth 5% (was 1.2%), interest and the FY27E tax rate higher; margins kept. EPS ${sg(epsChg(0))} / ${sg(epsChg(1))} / ${sg(epsChg(2))} (FY27-29E). The method and multiple (2.4x Sep-28E book) are unchanged; book falls ${r1(Math.abs(pb.metric / bv0 - 1) * 100)}%, so the target moves to ₹${n0(V.tp)}.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was that sales are strong and contracted, that the profit has not arrived yet, and that the market already pays the usual multiple for that: HOLD. Q2 fits all three. Sales kept growing (H1 +47%), and the profit slipped again: Sobha books a home only at handover, and of the 2.56 mn sq ft finished in H1, 1.4 mn sq ft was still waiting for occupancy certificates at 30-Sep. After labour shortages in Q1, approvals were the bottleneck in Q2.',
    `Revenue: H1 real-estate revenue ₹1,856 cr is 37% of our old FY27E (₹4,999 cr). Management plans "about 6 million square feet" of deliveries in FY27 and puts H2 revenue from deliveries at ₹3,000-4,000 cr, which would give ₹4,850-5,850 cr. We take ₹${n0(reNew)} cr (H2 +12% on H2FY26), below that range after two quarters of slippage, and keep FY28-29E (about ₹6,000 cr and ₹7,200 cr). Group revenue FY27E ₹${n0(F.sales[0])} cr (was ₹${n0(old.sales[0])} cr).`,
    `Margins: Q2 improved on Q1 (company definition 11.7% from 9.7%), but the language moved out: in July management spoke of 17-20% by Q4FY27; now H2FY27 should be "much higher than 15%" and FY28 "towards 20%". We already credited about half of the promised improvement, which this does not contradict, so the real-estate margins stay at 12% / 15.5% / 18%; group EBITDA margin ${em[0]}% / ${em[1]}% / ${em[2]}% (FY27-29E), against 6.5% in H1.`,
    `Why still HOLD: the target rests on Sep-28E book, which a one-year cut barely moves. At ₹${inr2(CLOSE)} the stock trades at ${pbNow.toFixed(2)}x our Sep-28E book against the 2.4x we apply. As at initiation, the flagged rows give BUY: the rule with no rights-issue adjustment (2.8x) gives ₹${n0(rr)} and the window from Apr-2023 (2.7x) ₹${n0(w23)}. What would change our view: handovers that keep H2 real-estate revenue at or above our ₹${n0(reNew - 1855.8)} cr, and a company margin above 15% in H2.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E book ₹${r1(pb.metric)} a share (half FY28E + half FY29E) = ₹${r1(pb.value)}, to the nearest ₹5`, V.tp],
      ['P/B, rule as written (flagged)', '2.8x: own median with no adjustment for the 2024 rights issue, same sector factor', rr],
      ['P/B, window from Apr-2023 (flagged)', '2.7x: own median since 1-Apr-2023 × the peers\' move over the same window', w23],
      ['NAV at 1.0x (cross-check)', 'As at initiation, on 10.695 cr shares; net cash fell ₹337 cr in Q2, mostly into land', Math.round(navPs)],
    ],
    text: `We keep the method and the multiple: 2.4x Sep-28E book, from Sobha's own median one-year-forward P/B since Apr-2021 on a series made neutral to the 2024 rights issue (2.43x) and the realty peers' five-year P/B move (−0.9%), the rule-based form of the street's NAV method. Three weeks on, only the forecasts change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${up}% above the 21-Oct-2026 close of ₹${inr2(CLOSE)}. The stock opened ${r1((1 - OPEN / PREV_CLOSE) * 100)}% lower on 21-Oct (the first session after the results; 20-Oct was a market holiday), touched ₹${inr2(LOW)} and closed ${r1((CLOSE / PREV_CLOSE - 1) * 100)}% above the 19-Oct close of ₹${inr2(PREV_CLOSE)}; it is ${r1(Math.abs(CLOSE / prev.price - 1) * 100)}% below the initiation price.`,
    scen: [['Bear', SC.bear.tp, '1.7x book: handovers 6 points a year slower, real-estate margin 3 points lower'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '3.15x book: handovers 6 points faster, margin 3 points higher (management\'s path)']],
  },
  risks: [
    'Approvals: occupancy certificates for 1.4 mn sq ft were pending at 30-Sep, and H2 launch approvals are "very, very tight in terms of timelines" (MD, call). Each quarter of slippage moves profit more than value.',
    'Margin: management expects a company margin "much higher than 15%" in H2 against 10.6% in H1; selling spend rose 76% YoY in H1 and overheads are charged as spent.',
    'Cash: land payments (₹987 cr in H1) and the dividend ran ahead of operating cash; net cash halved in one quarter to ₹322 cr and gross debt rose to ₹1,505 cr.',
    'Sales: H2 needs ₹4,715 cr of pre-sales (+13% on H2FY26) and leans on launches of over 11 mn sq ft; the second phase at Hoskote depends on sales there.',
    'Upside: certificates for the waiting 1.4 mn sq ft would make Q3 a large handover quarter, and a margin at management\'s range would lift FY28-29E EPS well above ours.',
  ],
  estimates,
  keyFinNote: 'Consolidated; no minorities. EPS on the engine share count (10.67 cr). Homes revenue is booked at handover, three to four years after the sale; Q2 figures are in the tables above.',
  asOfNote: 'Written with information public by the close on 21-Oct-2026: the 2-Oct-2026 operational update, the 19-Oct-2026 results (consolidated figures from Screener.in and IANS, 20-Oct) and investor presentation (BSE/NSE), the earnings call held at 18:30 IST on 19-Oct-2026 (wording from an auto-generated transcript; guidance cross-checked with Sovrenn\'s summary of the same evening), Prabhudas Lilladher\'s 28-Sep-2026 pre-sales preview, the PAT estimate cited by Sahi (21-Oct-2026 06:58 IST; compiler not named) and the 21-Oct NSE close (bhavcopy ClsPric). The results filing itself was not read; its figures are as reported by Screener.in and IANS and agree with the presentation.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`SOBHA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} RE ${Math.round(est.re)} EBITDA ${Math.round(est.ebitda)} PBT ${Math.round(est.pbt)} PAT ${Math.round(est.pat)} EPS ${est.eps.toFixed(2)} pre-sales ${Math.round(est.ps)}; EPS chg ${[0, 1, 2].map(epsChg).join('/')}; P/B now ${pbNow.toFixed(2)}; flagged ${rr}/${w23}; NAV ${Math.round(navPs)} (engine ${Math.round(nav.value)})`);

// KIMS Q2FY27 results update (dated 5-Nov-2026, the trading day after the 4-Nov-2026 results; call 5-Nov 10:00 IST).
// Writes data/raw/KIMS/research/updates/Q2FY27.json, read by public/update.html. Numbers that come from the model
// (new estimates, target, scenarios) are read from data/models/KIMS.json; old estimates are the initiation's
// (history.json). Usage: node src/model.js KIMS && node tools/authoring/KIMS.update-Q2FY27.js && node src/model.js KIMS
// Does NOT touch initiation.json (tools/authoring/KIMS.js must not be re-run after the as-of moved).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'KIMS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'KIMS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`KIMS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 5-Nov-2026 close). The call was held 5-Nov-2026 10:00 IST (transcript filed later).
const SRC = {
  ppt: { t: 'KIMS Q2FY27 investor presentation (consolidated results, cluster and operating tables), filed with BSE/NSE 4-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=0697c16b-72a7-47f2-80b8-455e46be1e9d.pdf' },
  call: { t: 'KIMS Q2FY27 earnings call, 5-Nov-2026 10:00 IST (hosted by IIFL Capital; transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=a7694acd-c72a-4334-b9b6-9ba2a886aab1.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit, post-Ind AS, before other income; daily closing prices)', url: 'https://www.screener.in/company/KIMS/consolidated/' },
};

// Q2FY27 actual vs our implied Q2 estimate (₹ cr, Screener basis = the model's basis). The initiation's FY27E
// (revenue ₹5,158 cr, EBITDA margin 20.5%, D&A ₹430 cr, interest ₹273 cr, other income ₹47 cr, tax+minorities 31%)
// less Q1 actuals (revenue ₹1,180 cr, EBITDA ₹223 cr, D&A ₹101 cr, interest ₹83 cr, other income ₹17 cr) leaves the
// Q2-Q4 path: revenue grows by a constant g a quarter with 1,180 × (x + x² + x³) = 3,978 (x ≈ 1.06); EBITDA margin
// ramps linearly so that Q3 sits at the 9-month average of 21.0% (Q2 20.0%); D&A, interest and other income are
// one third of the remaining FY27E each; PAT = PBT × (1 − 31%).
const Q1 = { rev: 1179.5, ebitda: 223.4, dep: 101, int: 83, oi: 17 };
const rest = init.estimates.sales[0] - Q1.rev;
let x = 1; for (let i = 0; i < 60; i++) { const f = Q1.rev * (x + x * x + x ** 3) - rest; x -= f / (Q1.rev * (1 + 2 * x + 3 * x * x)); }
const est = { rev: Q1.rev * x };
const nineMargin = (init.estimates.ebitda[0] - Q1.ebitda) / rest * 100;
est.margin = nineMargin - 1.0; est.ebitda = est.rev * est.margin / 100;
est.dep = (430 - Q1.dep) / 3; est.int = (273 - Q1.int) / 3; est.oi = (47 - Q1.oi) / 3;
est.pbt = est.ebitda + est.oi - est.dep - est.int; est.pat = est.pbt * 0.69; est.eps = est.pat / sh;
const act = { rev: 1344.4, ebitda: 278.9 - 18.6, dep: 121, int: 66, pbt: 106.6, patRep: 75, pat: 62 };
const q2fy26 = { rev: 960.7, ebitda: 208.2 - 4.2, dep: 66, int: 45, pbt: 96.8, pat: 67, patRep: 67 };
const q1 = { rev: 1179.5, ebitda: 223.4, dep: 101, int: 83, pbt: 56.6, pat: 42, patRep: 42 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA, post-Ind AS, ex OI (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: est.margin, c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Adj. PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0', note: 'Excludes the ₹13.2 cr call-option fair-value gain' },
    { k: 'Reported PAT to owners (₹ cr)', a: act.patRep, e: null, c: null, y: q2fy26.patRep, q: q1.patRep, f: 'n0' },
    { k: 'Adj. EPS, fully diluted (₹)', a: act.pat / sh, e: est.eps, c: null, y: null, q: q1.pat / sh, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation's FY27E less Q1 actuals (revenue +${r1((x - 1) * 100)}% QoQ a quarter, EBITDA margin ramping to a 9-month average of ${r1(nineMargin)}%, one third of the remaining D&A, interest and other income, 31% tax and minorities). Below EBITDA, depreciation was ₹121 cr (our ₹110 cr; Q1 ₹101 cr) and interest ₹66 cr (our ₹63 cr). EBITDA on the model basis: post-Ind AS 116, before other income (company-reported EBITDA including other income: ₹279 cr, 20.5% of total income). Adj. PAT excludes the ₹13.2 cr fair-value gain on O&M call options (Screener "profit for PE"). EPS on the fully diluted 42.77 cr shares. No pre-results consensus was found in public sources.`,
  src: [SRC.ppt, SRC.scr],
};

// Cluster revenue (₹ cr) growth QoQ / YoY; operating metrics growth QoQ / YoY (page headers read "CC": shared page).
const ops = {
  verticals: [['Telangana (₹702 cr)', 12.6, 24.3], ['Andhra Pradesh (₹288 cr)', 9.4, 18.6], ['Maharashtra (₹179 cr)', 19.0, 60.1], ['Kerala (₹83 cr)', 7.3, 96.0], ['Karnataka (₹111 cr)', 36.5, null], ['Group total income (₹1,363 cr)', 14.0, 41.3]],
  geos: [['In-patient volume (81,668)', 12.7, 27.0], ['Out-patient volume (7,31,010)', 11.0, 23.3], ['ARPOB (₹48,277)', 2.3, 14.9], ['Revenue per patient (₹1,65,577)', 1.2, 9.9], ['Occupied beds (3,045)', 10.3, 21.3], ['Operational beds (5,605)', 1.8, 22.9]],
  kpis: [
    ['Occupancy, occupied / operational beds (%)', '54.3', '50.2', 'Q2FY26 55.0%; Kondapur ~70-75% on ~500 commissioned beds'],
    ['Telangana EBITDA margin (%)', '27.0', '29.5', 'EBITDA ₹189 cr; Kondapur fixed costs, old Kondapur ₹1.5 cr a month'],
    ['Andhra Pradesh EBITDA margin (%)', '19.3', '21.3', '~22% before a ₹7.8 cr provision on government receivables; two new oncology programmes'],
    ['Maharashtra EBITDA margin (%)', '16.2', '7.5', 'Occupancy 62.6%; Thane and Nashik EBITDA positive'],
    ['Kerala EBITDA margin (%)', '12.6', '9.7', 'All three units EBITDA positive'],
    ['Karnataka EBITDA (₹ cr)', '(5)', '(19)', 'Mahadevapura EBITDA positive; Electronic City break-even in September'],
    ['Group EBITDA pre-Ind AS, ex OI (₹ cr)', '232', '206', '+17.9% YoY; Ind AS 116 benefit ₹29 cr (Q1 ₹18 cr)'],
    ['Cash and liquid investments (₹ cr)', '420', '–', 'H1 capex ₹650 cr; ~₹360 cr of new project debt drawn in H1'],
    ['Minority share of EBITDA (%)', '11', '–', 'CFO: 10-15% over the next several quarters'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Dr Abhinay Bollineni, ED & CEO', 'Over the next three, four quarters, it should come back to a 30% kind of a margin.', 'call'],
  ['Dr Abhinay Bollineni, ED & CEO', 'We\'ve only commissioned 500 beds, 500 odd beds of the total capacity, of which we are already at a 70%, 75% kind of an occupancy.', 'call'],
  ['Dr Abhinay Bollineni, ED & CEO', 'I think, yes, this is the bottom Q2 number. I think from here, the trajectory should be upward.', 'call'],
  ['Dr Abhinay Bollineni, ED & CEO', 'First, we become EBITDA break-even, then we get to a high single digit, then get to a mid-teens, and then the 20%+ kind of margins start coming in.', 'call'],
  ['Sachin Salvi, CFO', 'The total capex outflow over the period of next 18 odd months would be about INR1,100 crores on these three projects together.', 'call'],
  ['Sachin Salvi, CFO', 'For the current quarter, we have provided INR7.5 crores, INR7.8 crores to be exact, towards provision for doubtful debts.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const A0 = { growth: [32.09, 20.35, 17.63], capex: [460, 600, 650] };
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
    { k: 'Capex incl. leases, acquisitions (₹ cr)', old: A0.capex, neu: F.capex, f: 'n0' },
  ],
  drivers: [
    ['Revenue growth (%)', A0.growth, F.sales.map((s, i) => r1((s / (i ? F.sales[i - 1] : M.fin.sales[M.fin.nActual - 1]) - 1) * 100))],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const chgEps = i => Math.round((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'KIMS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Kondapur fills fast, margins lag and the capex bill grows. Target up 1.5%, SELL retained',
  verdict: `Revenue beat our path by ${Math.round((act.rev / est.rev - 1) * 100)}%, EBITDA by ${Math.round((act.ebitda / est.ebitda - 1) * 100)}% with the margin ${Math.round((est.margin - mg(act)) * 100)} bp light; adjusted PAT in line. We raise FY28-29E EBITDA ~3% but cut FY27-29E EPS by ${Math.abs(chgEps(2))}-${Math.abs(chgEps(0))}% for higher depreciation and interest; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% above it: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+40% YoY, +14% QoQ) against our ~₹${n0(est.rev)} cr: the new Kondapur hospital is ~70-75% occupied on ~500 beds within a quarter, lifting Telangana to ₹702 cr (+13% QoQ); Maharashtra +19% QoQ at 62.6% occupancy; Bengaluru +37% QoQ. Group occupancy 54.3% (Q1 50.2%), ARPOB ₹48,277 (+15% YoY).`,
    `EBITDA (post-Ind AS, before other income) ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% vs our ${r1(est.margin)}%: Telangana fell to 27.0% (29.5%) on Kondapur's fixed costs and AP to 19.3% (21.3%) on two oncology launches and a ₹7.8 cr receivable provision. The new states earned money: Maharashtra 16.2%, Kerala 12.6%, Karnataka −₹5 cr (Q1 −₹19 cr).`,
    `Reported PAT ₹75 cr includes a ₹13.2 cr call-option fair-value gain; adjusted ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr, as depreciation (₹121 cr) and rent on Kondapur absorbed the EBITDA beat.`,
    `What changed: capex. Management guides ~₹1,100 cr over 18 months for Secunderabad, Rajahmundry II and Kondapur (we had ~₹750 cr through FY28), plus ₹95 cr for Kakinada (51%) and Sangli (6%). We raise FY27-28E revenue by 3-4%, keep FY28-29E margins, and the higher capex, depreciation and debt offset most of the EBITDA gain. Method and 19.5x Sep-28E EV/EBITDA unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter strengthens the revenue half of the story and weakens the cash half. Kondapur is filling far faster than we (or management) expected and the 2024-25 entries into Maharashtra, Kerala and Bengaluru are now EBITDA positive bar Electronic City. Our initiation thesis was that this growth is priced in at 25x+ EV/EBITDA while returns stay below the cost of capital; that has not changed.',
    `Margins remain the gap. Group EBITDA margin was 19.4% (Screener basis), still below FY26's 20.9%, and management calls Q2 the bottom. We take H2 to ~20.3% / 20.9% (Kondapur back toward 30% in 3-4 quarters, AP provision reverses, Electronic City breaks even in Q4) for FY27E ${r1(F.ebitda[0] / F.sales[0] * 100)}% (was 20.5%), and keep 22.0% / 23.5% for FY28-29E: the faster Kondapur ramp offsets Kakinada (low margin) and management's own warning that new units go "break-even, high single digit, mid-teens, then 20%+".`,
    `Revenue: FY27E ₹${n0(F.sales[0])} cr (+37%; was +32%) with Q3/Q4 at ~₹1,400 / 1,440 cr (remaining Kondapur beds commissioned in the next two quarters, Kakinada consolidated at ₹8-10 cr a month). Capex rises to ₹${n0(F.capex[0])} / ${n0(F.capex[1])} cr in FY27-28E (was ₹460 / 600 cr), depreciation to 6.6% of gross block (Q2 ₹121 cr) and interest to ₹${n0(F.interest[0])} / ${n0(F.interest[1])} cr: EPS falls ${Math.abs(chgEps(2))}-${Math.abs(chgEps(0))}% despite higher EBITDA.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, less net debt incl. leases and minorities`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `Method and multiple unchanged: 19.5x Sep-28E EV/EBITDA (KIMS's own forward EV/EBITDA median since listing, cut by the hospital sector's de-rating, set at initiation); five weeks on, nothing is rolled forward. Sep-28E EBITDA rises ~3% but Sep-28E net debt is ~₹750 cr higher on the new capex and acquisitions, so the target moves only to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 5-Nov-2026 close of ₹${n0(M.price.last)} (4-Nov: ₹741). The P/E and DCF cross-checks (₹${n0(pe.value)}, ₹${n0(dcf.value)}) sit lower still.`,
    scen: [['Bear', SC.bear.tp, '17.5x: new states and Kondapur fill at half the pace, margin ~20-21%, debt rises'], ['Base', V.tp, '19.5x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '26.5x: Kondapur ₹70-80 cr a month, new clusters mid-teens a year early, margin toward 25%']],
  },
  risks: [
    'Upside: Kondapur keeps ramping at this pace and Telangana returns to ~30% margins sooner; the street pays 25x+ for growth regardless of returns.',
    'Upside: O&M call options (10-12x trailing EBITDA) and acquisitions such as Kakinada add profitable beds cheaply.',
    'Downside: capex (~₹1,100 cr over 18 months) and new greenfields keep free cash flow negative and debt rising.',
    'Insurance empanelment at Thane and Bengaluru, AP government receivables (Aarogyasri) and the trade-margin cap on cancer drugs.',
    'Execution across five states; key-person dependence on the promoter family.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 results and investor presentation, the 5-Nov-2026 earnings call, and the 5-Nov closing price (Screener.in daily series). No pre-results consensus was found; broker notes after the update date are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`KIMS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} ebitda ${Math.round(est.ebitda)} (${r1(est.margin)}%) pat ${Math.round(est.pat)} vs act ${act.rev}/${r1(act.ebitda)}/${act.pat}`);

// NCC Q2FY27 results update (dated 6-Nov-2026, the trading day after the 5-Nov-2026 results; call 6-Nov-2026 11:30 IST).
// Writes data/raw/NCC/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/NCC.json; old estimates are the initiation's (history.json). Standalone basis, as the model.
// Usage: node src/model.js NCC && node tools/authoring/NCC.update-Q2FY27.js && node src/model.js NCC
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NCC', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NCC.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`NCC model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;

// Sources (all public by the close on 6-Nov-2026). The transcript was filed later; quotes are from the call
// held on 6-Nov-2026 (audio published by the company). Post-results broker notes (7-Nov onwards) are not used.
const SRC = {
  ppt: { t: 'NCC Q2 & H1 FY2027 investor presentation, filed with NSE/BSE 5-Nov-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/fb820edf-f0db-47ba-bf21-07aee1e35a8b.pdf' },
  call: { t: 'NCC Q2FY27 earnings call, 6-Nov-2026 11:30 IST (hosted by JM Financial; transcript filed with NSE/BSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=e8278340-f216-43ef-83cf-585f59c8d9a4.pdf' },
  scr: { t: 'Screener.in quarterly results (standalone; EBITDA = operating profit before other income) and daily closes', url: 'https://www.screener.in/company/NCC/' },
};

// GAM's Q2 estimate = the initiation's FY27E spread over the nine months left after Q1 (Q1 actual taken out):
// revenue grows at the nine-month rate the FY27E implies ((19,120 - 4,912) / 13,086 FY26 Jul-Mar = +8.6%) on Q2FY26;
// EBITDA margin 8.6% (the initiation: "FY27E 8.7% needs 8.6% in the remaining nine months"); other income, finance
// cost and depreciation = (FY27E - Q1 actual) / 3; tax 25.2%.
const oldF = { sales: 19120, oi: 165, int: 730, dep: 272 };
const q1 = { rev: 4912, ebitda: 442, oi: 41, int: 163, dep: 67, pbt: 254, pat: 187, eps: 2.98 };
const q2fy26 = { rev: 3727, ebitda: 277, oi: 48, int: 153, dep: 55, pbt: 118, pat: 102, eps: 1.62 };
const act = { rev: 4917, ebitda: 417, oi: 40, int: 166, dep: 73, pbt: 218, pat: 163, eps: 2.60 };
const g9 = (oldF.sales - q1.rev) / (3727 + 4043 + 5316);
const est = { rev: q2fy26.rev * g9 };
est.ebitda = est.rev * 0.086; est.oi = (oldF.oi - q1.oi) / 3; est.int = (oldF.int - q1.int) / 3; est.dep = (oldF.dep - q1.dep) / 3;
est.pbt = est.ebitda + est.oi - est.int - est.dep; est.pat = est.pbt * (1 - 0.252); est.eps = est.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const row = (k, key, f) => ({ k, a: act[key], e: est[key], c: null, y: q2fy26[key], q: q1[key], f });
const results = {
  head: ['Standalone', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    row('Revenue (₹ cr)', 'rev', 'n0'),
    row('EBITDA (₹ cr)', 'ebitda', 'n0'),
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    row('Other income (₹ cr)', 'oi', 'n0'),
    row('Finance costs (₹ cr)', 'int', 'n0'),
    row('Depreciation (₹ cr)', 'dep', 'n0'),
    row('PBT (₹ cr)', 'pbt', 'n0'),
    row('PAT (₹ cr)', 'pat', 'n0'),
    row('EPS (₹)', 'eps', 'n2'),
  ],
  note: `GAM est. = the initiation's FY27E spread over the nine months after Q1: revenue +${r1((g9 - 1) * 100)}% YoY, EBITDA margin 8.6%, other income, finance cost and depreciation at (FY27E less Q1) / 3, tax 25.2%. No pre-results consensus was found. Revenue = revenue from operations as on Screener (the company's ₹4,957 cr includes other operating income). Consolidated: revenue ₹6,042 cr (+32%), EBITDA margin 8.8%, PAT to shareholders ₹184 cr (+19%).`,
  src: [SRC.ppt, SRC.scr],
};

// Order book by division (consolidated, ₹ cr): 30-Jun-26 (initiation / Q1 call; water by difference) vs 30-Sep-26 (Q2 call).
const ob = [['Buildings', 22357, 22367], ['Transportation', 16344, 15682], ['Water & railways', 10995, 12126], ['Electrical (T&D)', 13312, 12370], ['Mining', 13400, 12400], ['Irrigation & others', 4806, 5220]];
const ops = {
  verticals: ob.map(([k, j, s]) => [`${k}: ₹${n0(s)} cr order book (QoQ chg)`, pct(s, j), null]).concat([['Total: ₹80,167 cr (YoY +11%)', pct(80167, 81214), 11]]),
  geos: [
    ['NCC standalone: ₹4,917 cr', pct(4917, 4912), pct(4917, 3727)],
    ['Pachhwara Coal Mining (51%): ₹843 cr', pct(843, 715), null],
    ['Smart-meter SPVs (100%): ₹253 cr', pct(253, 264), null],
    ['GMLR tunnel JV (51%): ₹250 cr', pct(250, 129), null],
    ['NCC Urban (80%): ₹49 cr', pct(49, 57), pct(49, 148)],
    ['Consolidated: ₹6,042 cr', pct(6042, 5842), pct(6042, 4585)],
  ],
  kpis: [
    ['Order inflow, consolidated (₹ cr)', '4,838', '3,889', 'Mainly buildings and water & railways; ₹2,381 cr more in October: ₹11,108 cr YTD vs ₹22-25k cr FY27 guidance'],
    ['Order book, standalone (₹ cr)', '71,293', '71,312', '3.6x FY26 standalone revenue; subsidiaries ₹8,874 cr'],
    ['Trade receivables (₹ cr / days)', '2,697 / 53', '3,055 / 68', '78 days a year ago'],
    ['Unbilled revenue (₹ cr)', '7,175', '7,414', 'Down for the first time in several quarters; BharatNet and AP Capital City work'],
    ['Retention money (₹ cr)', '2,547', '2,396', '5-20% held on running bills; up ~₹150 cr QoQ'],
    ['Mobilisation advances (₹ cr)', '2,925', '3,163', 'Interest-bearing share 53% (60%), at ~9.1%'],
    ['Gross / net debt, standalone (₹ cr)', '2,471 / 2,293', '2,410 / 2,008', 'D/E 0.32x; cash ₹178 cr (₹402 cr)'],
    ['Working capital ex cash (₹ cr, % of revenue)', '5,532 (28%)', '5,334 (27%)', '96 days (95)'],
    ['JJM order book / H1 receipts (₹ cr)', '5,413 / 1,720', '5,881', 'Legacy ₹3,200 cr to be substantially completed by Mar-2027; JJM dues ₹2,246 cr'],
    ['Capex (₹ cr)', '83 (H1: 253)', '170', 'FY27 budget ₹500 cr retained; TBM capitalised in September'],
    ['Smart meters installed (%)', '~51-54', '~45', 'Two Maharashtra SPVs plus Bihar; ~8 mn meters in all'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Neerad Sharma, Head Strategy & IR', 'Despite this, execution across our project portfolio remained steady, and we have recorded the highest ever second quarter revenue in NCC\'s history on a consol basis.', 'call'],
  ['Neerad Sharma, Head Strategy & IR', 'The guidance that we have shared for the street is for the whole year, that is FY27, and we have decided to retain that guidance. And hopefully, surpass that number.', 'call'],
  ['Sanjay Pusarla, CFO', 'In general, we have seen the payment cycle is improving. As you said, even the payment from the Jal Jeevan Mission is also improving. They are coming in a regular manner.', 'call'],
  ['Sanjay Pusarla, CFO', 'The major Jal Jeevan order backlog, which is there in U.P., will get substantially completed by March 2027 itself.', 'call'],
  ['Sanjay Pusarla, CFO', 'There is no sticky unbilled revenue. The unbilled revenue is progressively realizing. But we expect that we maintain maybe a similar type of unbilled revenue in the days to come.', 'call'],
  ['Sanjay Pusarla, CFO', '81% of our contracts have got the escalation clauses. Any increase in the prices will majorly offset from the price variation clauses that are available.', 'call'],
  ['Sanjay Pusarla, CFO (on depreciation)', 'However, in terms of percentage, the same reading is maintainable. 1.48% is given. That is maintainable.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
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
    ['Revenue growth (%)', [9.5, 13.0, 11.0], F.salesGrowth.map(r1)],
    ['Finance costs (₹ cr)', [730, 830, 930], F.interest],
    ['Depreciation (₹ cr)', [272, 305, 336], F.dep.map(Math.round)],
  ],
};
const chgEps = i => r1(pct(ne[i], oe[i]));

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'NCC', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Execution and collections both turn: revenue +32%, receivables down. FY27-28E EPS +9-12%, HOLD retained',
  verdict: `A clear beat: revenue 21% and PAT ${Math.round(pct(act.pat, est.pat))}% above our path, with cash, not just bills, coming in. We raise FY27E revenue to +13% (guidance 8-10%, retained) and cut finance costs; FY27-29E EPS rises ${Math.min(chgEps(0), chgEps(1), chgEps(2))}-${Math.max(chgEps(0), chgEps(1), chgEps(2))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${r1(M.price.last)} the upside is ${Math.round(V.upside)}%, just short of our BUY threshold: HOLD.`,
  takeaways: [
    `Standalone revenue ₹${n0(act.rev)} cr (+32% YoY, flat QoQ) in a monsoon quarter, against our ~₹${n0(est.rev)} cr; the base was weak (Q2FY26 -16%), but H1 is +21% against FY27 guidance of 8-10%. Consolidated revenue ₹6,042 cr (+32%), a Q2 record.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (Q1 9.0%, Q2FY26 7.4%); H1 8.7%, in the 8.5-9.0% guidance. Finance costs held at ₹166 cr, so PAT ₹${n0(act.pat)} cr (+60% YoY) beat our ₹${n0(est.pat)} cr.`,
    'The quality improved: receivables fell from ₹3,055 cr to ₹2,697 cr (53 days from 68), unbilled revenue fell for the first time in several quarters, JJM paid ₹1,720 cr in H1 and JJM dues are down to ₹2,246 cr. Net debt still rose ₹285 cr (cash used for capex, dividend and retention money).',
    `What changed: we no longer model a slow recovery. FY27E revenue +13.4% (was +9.5%), finance costs ₹60-80 cr a year lower, depreciation higher (TBM). EPS +${chgEps(0)}% / +${chgEps(1)}% / +${chgEps(2)}% for FY27-29E; same 11x Sep-28E P/E.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that NCC\'s growth is set by clients\' payments and approvals, not by orders (₹80,167 cr book, 3.5x revenue). Q2 is the first quarter in which both moved the right way together: revenue +32% and receivable days down 15. JJM, the source of the FY26 slowdown, is paying regularly (₹1,720 cr in H1) and the UP legacy book (₹3,200 cr) is to be substantially completed by March 2027. That is the "states pay on time" part of our bull case arriving.',
    'Management kept FY27 guidance at 8-10% revenue growth, which taken literally implies H2 revenue down ~6-9% YoY; asked twice, it would only say it hopes to "surpass" the number. We model FY27E revenue of ₹19,800 cr (+13.4%; H2 +6.5% YoY), leaving room for a Q3 that is weaker than Q2. Margins are unchanged at 8.7% / 8.8% / 8.9%: H1 was 8.74% and 19% of contracts still lack escalation clauses (BharatNet is fixed-price, only 11% done).',
    'Below EBITDA, the initiation\'s finance-cost build (2.45% of revenue plus 11% on average debt) overstated cost: the run rate is ~₹166 cr a quarter, which the CFO expects to hold in H2, and the interest-bearing share of mobilisation advances fell to 53%. We cut finance costs to ₹670 / 760 / 850 cr and lift depreciation for the TBM and the new mine (management: ~1.48% of revenue). Net, PAT rises 9-12%.',
    'What we still watch: net debt rose to ₹2,293 cr (D/E 0.32x) while profits rose, retention money keeps building (₹2,547 cr), and the order inflow guidance (₹22-25k cr) needs ₹11-14k cr more in Q3-Q4.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr`, Math.round(ev.value)],
      ['DCF (cross-check)', `WACC ${r1(V.wacc ?? V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (11x P/E on Sep-28E EPS, derived at initiation from NCC's own one-year-forward P/E median since Apr-2021 and the construction peers' five-year de-rating) and roll nothing forward: five weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 6-Nov-2026 close of ₹${r1(M.price.last)} (₹122.44 on 5-Nov, before the results). The stock is 5% below its initiation price despite the higher earnings; a close below ~₹122 would make it a BUY on our rule.`,
    scen: [['Bear', SC.bear.tp, '8.5x: payments slow again, fixed-price jobs lose money, margin 8.0-8.2%'], ['Base', V.tp, '11x Sep-28E EPS'], ['Bull', SC.bull.tp, '13x: payments stay regular, revenue +14-16% a year, margin 9.3-9.5%']],
  },
  risks: [
    'State and central payments slow again (JJM, AP Capital City), pushing up unbilled revenue, receivables and debt.',
    'Fixed-price work: BharatNet (₹6,500 cr, 11% done, optical-fibre cost and supply) and the 19% of contracts without escalation clauses.',
    'Working capital: retention money (5-20% of bills) and the smart-meter annuity model tie up cash; net debt rose in Q2.',
    'Order inflow below the ₹22-25k cr guidance; competitive bidding caps margins below 9%.',
    'Governance: family pay that is large against returns and repeated write-downs on group investments (flagged at initiation); a ₹107 cr real-estate investment is stuck before RERA/NCLT.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results and investor presentation, the 6-Nov-2026 earnings call (quotes are from the call; the transcript was filed later), and the 6-Nov closing price (Screener.in daily series). No pre-results consensus was found; post-results broker notes (7-Nov onwards) are not used. Figures standalone unless stated. Page template cells not specific to NCC (the "QoQ CC / YoY CC" column heads, which here show QoQ / YoY change in order book and entity revenue, and the key-financials footnote) are generic.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`NCC Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${chgEps(0)}/${chgEps(1)}/${chgEps(2)}`);

// SBIN Q2FY27 results update (dated 4-Nov-2026, the trading day after the 3-Nov-2026 results and analyst meet).
// Writes data/raw/SBIN/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/SBIN.json; old estimates are the initiation's (public/frozen/SBIN.json, the
// model as published on 30-Sep-2026). Standalone bank, as in the initiation.
// Usage: node src/model.js SBIN && node tools/authoring/SBIN.update-Q2FY27.js && node src/model.js SBIN
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SBIN', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SBIN.json'), 'utf8'));
const O = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'SBIN.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`SBIN model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const OF = O.forecast.F, OV = O.forecast.dcf;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 4-Nov-2026 close). SBI's analyst-meet transcript was filed with NSE/BSE on
// 7-Nov-2026 and the NSE archive did not answer our requests, so management remarks are as reported on 3-Nov.
const SRC = {
  res: { t: 'SBI Q2FY27 standalone results (Reg. 33 filing, 3-Nov-2026), as reported by Indian Masterminds, 3-Nov-2026', url: 'https://indianmasterminds.com/news/sbi-q2-fy27-results-net-profit-rises-14-percent-net-interest-income-247849/' },
  ppt: { t: 'SBI Q2FY27 analyst presentation data (NIM, credit cost, slippage, PCR, segment growth), as reported by FinTech BizNews, 3-Nov-2026', url: 'https://fintechbiznews.com/lenders-banks/sbi-pta-up-14-rs230-bn' },
  meet: { t: 'SBI Q2FY27 press conference and analyst meet, 3-Nov-2026, as reported by PSU Watch (3-Nov-2026, 15:04 IST)', url: 'https://psuwatch.com/newsupdates/sbi-q2-profit-jumps-20-boosted-by-stake-sale-in-mf-arm-nse' },
  cons: { t: 'Business Today, 3-Nov-2026 13:01 IST (Bloomberg consensus of 26 analysts)', url: 'https://www.businesstoday.in/markets/stocks/story/sbi-shares-gain-ahead-of-q2-results-key-expectations-earnings-preview-565351-2026-11-03' },
  brk: { t: 'Business Today, 4-Nov-2026 12:56 IST (HSBC, Jefferies, UBS, Citi, Macquarie post-results views)', url: 'https://www.businesstoday.in/markets/stocks/story/sbi-shares-rise-2-after-q2-results-hsbc-ubs-jefferies-share-target-prices-565615-2026-11-04' },
  mint: { t: 'IndiaIPO / Mint, 4-Nov-2026 (guidance, CASA, treasury loss, JM Financial)', url: 'https://www.indiaipo.in/news/detail/sbis-conservative-fy27-guidance-leaves-investor-wanting-more' },
  scr: { t: 'Screener.in quarterly results (standalone) and daily closing price', url: 'https://www.screener.in/company/SBIN/' },
};

// Q2FY27 actual vs our implied Q2 estimate and the Bloomberg consensus. GAM's Q2 estimate = the initiation's
// FY27E less Q1FY27 actual, spread over Q2-Q4: NII grows at the constant QoQ rate q that makes Q2+Q3+Q4 equal
// FY27E NII less Q1 (₹46,992 cr); core other income, opex and provisions are one-third of FY27E less Q1 each
// (core other income = ₹73,500 cr FY27E before the ~₹7,000 cr SBI Funds Management OFS gain we put in Q2);
// tax 25.2% (assumptions.taxRate). Core PPOP excludes the OFS gain; PBT and PAT include it.
const q1 = { nii: 46992, oi: 15923, opex: 29386, prov: 5047, pat: 21121, eps: 22.88 };
const rest = OF.nii[0] - q1.nii;
let q = 1.03; for (let i = 0; i < 60; i++) q = q - (q1.nii * (q + q * q + q * q * q) - rest) / (q1.nii * (1 + 2 * q + 3 * q * q));
const est = { nii: q1.nii * q, oi: (73500 - q1.oi) / 3, gain: 7000, opex: (OF.opex[0] - q1.opex) / 3, prov: (OF.provisions[0] - q1.prov) / 3 };
est.ppop = est.nii + est.oi - est.opex; est.pat = (est.ppop + est.gain - est.prov) * (1 - 0.252); est.eps = est.pat / sh;
const act = { nii: 49143, oi: 11777, gain: 7288, opex: 33983, prov: 4217, pat: 23038, eps: 24.96 };
act.ppop = act.nii + act.oi - act.opex;
const y = { nii: 42847, oi: 15463, opex: 36399 - 5400, prov: 5400, pat: 20160, eps: 21.84 }; // Q2FY26 (other income before the Yes Bank stake gain)
y.ppop = y.nii + y.oi - y.opex; q1.ppop = q1.nii + q1.oi - q1.opex;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: 48570, y: y.nii, q: q1.nii, f: 'n0' },
    { k: 'Core other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oi, f: 'n0', note: 'Before the SBI Funds Management gain' },
    { k: 'Operating expenses (₹ cr)', a: act.opex, e: est.opex, c: null, y: y.opex, q: q1.opex, f: 'n0' },
    { k: 'Core PPOP (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: y.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Provisions (₹ cr)', a: act.prov, e: est.prov, c: 5559, y: y.prov, q: q1.prov, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: 22621, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
    { k: 'Domestic NIM (%)', a: 3.11, e: 3.0, c: null, y: 3.08, q: 3.0, f: 'n2', bp: true, note: 'GAM est. = management guidance (~3%)' },
    { k: 'Gross NPA (%)', a: 1.39, e: null, c: 1.45, y: 1.73, q: 1.47, f: 'n2', bp: true },
    { k: 'Credit cost, annualised (%)', a: 0.22, e: est.prov * 4 / 5072000 * 100, c: null, y: 0.39, q: 0.27, f: 'n2', bp: true },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E less Q1 actual over Q2-Q4 (NII +${r1((q - 1) * 100)}% QoQ; core other income, opex and provisions one-third each), tax 25.2%. PAT and EPS include the ₹7,288 cr pre-tax SBI Funds Management OFS gain (our path: ~₹7,000 cr); core rows exclude it and Q2FY26's Yes Bank stake gain. On the bank's reported basis, operating profit incl. the gain was ₹34,226 cr (+7.3% YoY). Consensus = Bloomberg (26 analysts). Variance tags are favourable for income and profit; for opex, provisions, GNPA and credit cost a negative variance is good.`,
  src: [SRC.res, SRC.ppt, SRC.cons, SRC.scr],
};

// Operating metrics. The page's two small tables are labelled for IT services ("vertical", "geography", "CC");
// here they carry loan growth by segment (left: YoY, QoQ where disclosed) and deposits/funding (right).
const ops = {
  verticals: [
    ['Retail personal advances', null, 14.5],
    ['  of which home loans', null, 11.9],
    ['SME advances', null, 22.0],
    ['Agriculture advances', null, 22.6],
    ['Corporate advances', 1.3, 16.1],
    ['Foreign offices (₹; US$ +13.8%)', null, 22.9],
    ['Gross advances, whole bank', 3.2, 17.8],
  ],
  geos: [
    ['Total deposits', 4.5, 12.3],
    ['Domestic CASA', null, 8.1],
    ['Domestic term deposits', null, 14.3],
    ['Retail term deposits', null, 16.7],
    ['Net advances', 3.3, 18.2],
  ],
  kpis: [
    ['NIM: whole bank / domestic (%)', '2.94 / 3.11', '2.86 / 3.00', 'Domestic +11 bp QoQ, +3 bp YoY; H1 3.06%'],
    ['CASA ratio (%)', '38.32', '39.24', '−131 bp YoY: term deposits outgrow CASA'],
    ['Credit cost (%)', '0.22', '0.27', 'H1 0.25%; Q2FY26 0.39%'],
    ['Slippage ratio (%)', '0.41', '0.57', 'Fresh slippages ₹5,227 cr'],
    ['GNPA / NNPA (%)', '1.39 / 0.36', '1.47 / 0.38', 'GNPA ₹72,529 cr'],
    ['PCR (%)', '74.4', '74', '91.8% including written-off (AUCA) accounts'],
    ['CRAR / CET1 (%)', '16.09 / 13.34', '15.67 / 12.89', 'CET1 up on the OFS gain and H1 profit'],
    ['RoA / RoE, H1 (%)', '1.14 / 18.68', '–', 'Guidance FY27: RoA ~1%, RoE >15%'],
    ['Treasury and forex', '~₹(1,300) cr loss', '₹4,319 cr', 'Bond yields hardened in the quarter'],
    ['Corporate loan pipeline (₹ lakh cr)', '7.8', '~7', 'Diverse industries (MD Tewari)'],
  ],
  src: [SRC.ppt, SRC.res, SRC.mint, SRC.meet],
};

// The analyst-meet transcript was not reachable; management remarks below are reported speech (PSU Watch,
// 3-Nov-2026), not verbatim. Broker remarks are verbatim from Business Today and Mint.
const quotes = [
  ['C S Setty, Chairman (reported speech)', 'FY27 credit growth guidance of 14-15% and deposit growth of 10-11% retained; domestic NIM to be held above 3%.', 'meet'],
  ['C S Setty, Chairman (reported speech)', 'RBI rate hikes add 4-5 basis points to the margin; asset quality is not affected by the drought reports.', 'meet'],
  ['C S Setty, Chairman (reported speech)', 'The ECL regulation may yet be tweaked; banks are in talks with the RBI. SBI estimates ~₹19,500 crore to be set aside for the transition.', 'meet'],
  ['Ashwini Kumar Tewari, MD (reported speech)', 'The corporate loan pipeline is ₹7.8 lakh crore, spread across diverse industries.', 'meet'],
  ['Citi (post-results)', 'NIMs surprise, growth steady, asset quality clean.', 'brk'],
  ['UBS (post-results, Neutral)', 'Pre-provision profit missed by 3% due to higher costs ... reported profit boosted by a one-time gain, partly offset by treasury losses.', 'brk'],
  ['JM Financial Institutional Securities', "SBI's core fundamentals remain stable and support an RoA of around 1% on average over FY27-29E.", 'mint'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation model (public/frozen/SBIN.json), new = this build.
const oe = OF.pat.map(p => p / OF.shares), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Net interest income (₹ cr)', old: OF.nii, neu: F.nii, f: 'n0' },
    { k: 'Other income (₹ cr)', old: OF.otherIncome, neu: F.otherIncome, f: 'n0' },
    { k: 'PPOP (₹ cr)', old: OF.ppop.map((v, i) => v + OF.otherIncome[i]), neu: F.ppop.map((v, i) => v + F.otherIncome[i]), f: 'n0' },
    { k: 'PAT (₹ cr)', old: OF.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
    { k: 'BVPS (₹)', old: OF.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: OF.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  drivers: [
    ['Net advances growth (%)', OF.aumGrowth, F.aumGrowth],
    ['Interest earned / avg advances (bp)', OF.yieldOnAum.map(v => v * 100), F.yieldOnAum.map(v => v * 100)],
    ['Credit cost (bp)', OF.creditCost.map(v => v * 100), F.creditCost.map(v => v * 100)],
    ['Cost of funds (%, unchanged)', OF.costOfFunds, F.costOfFunds],
  ],
};

const m = k => V.blend.methods.find(x => x.key === k), pb = m('pb'), jpb = m('jpb'), ri = m('ri');
const opb = OV.blend.methods.find(x => x.key === 'pb');
const chg = (a, b) => r1((a / b - 1) * 100);
const out = {
  symbol: 'SBIN', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-03', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Margins and asset quality surprise; a treasury hole and the end of the one-offs cap earnings. HOLD',
  verdict: `Core NII and asset quality beat; core PPOP missed our path by ${Math.abs(Math.round(chg(act.ppop, est.ppop)))}% on a treasury loss, and PAT of ₹${n0(act.pat)} cr (incl. the ₹7,288 cr SBI MF gain) was ${Math.abs(Math.round(chg(act.pat, est.pat)))}% below us but 2% above consensus. We cut FY27-29E EPS by ${Math.abs(Math.round(chg(ne[0], oe[0])))}-${Math.abs(Math.round(Math.min(chg(ne[1], oe[1]), chg(ne[2], oe[2]))))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock is ${Math.abs(r1(V.upside))}% ${V.upside < 0 ? 'above' : 'below'} it: HOLD.`,
  takeaways: [
    `NII ₹${n0(act.nii)} cr (+${r1(chg(act.nii, y.nii))}% YoY, +${r1(chg(act.nii, q1.nii))}% QoQ), ${r1(chg(act.nii, est.nii))}% above our path and ${r1(chg(act.nii, 48570))}% above consensus: domestic NIM rose 11 bp QoQ to 3.11% as rates turned up. Net advances +18.2% YoY (SME +22%, agri +23%, corporate +16%); deposits +12.3%.`,
    `The miss is non-interest income: core other income fell to ₹${n0(act.oi)} cr (−24% YoY) on a ~₹1,300 cr treasury and forex loss as bond yields hardened. Core PPOP ₹${n0(act.ppop)} cr fell ${Math.abs(r1(chg(act.ppop, y.ppop)))}% YoY and was ${Math.abs(Math.round(chg(act.ppop, est.ppop)))}% below our path; opex (₹${n0(act.opex)} cr) was in line.`,
    `Asset quality is the best in years: credit cost 0.22% (our path ~0.45%), slippage 0.41%, GNPA 1.39%, NNPA 0.36%, PCR 74%. CET1 13.34% after the SBI MF OFS. The ECL transition needs ~₹19,500 cr (Citi), which we assume goes largely through reserves.`,
    `What changed: we cut other income by ₹${n0(OF.otherIncome[0] - F.otherIncome[0])}-${n0(OF.otherIncome[2] - F.otherIncome[2])} cr a year (rebased on H1), raise FY27E loan growth to 16% and yields by 5 bp, and cut FY27E credit cost to 0.32%. FY27E EPS ${chg(ne[0], oe[0])}%, FY28-29E ${chg(ne[1], oe[1])}% / ${chg(ne[2], oe[2])}%. SOTP method and inputs unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation called SBI a fairly valued, well-run bank whose FY27 earnings lean on the SBI Funds Management gain and benign credit cost. Q2 confirms the strengths (domestic NIM back above 3%, 18% loan growth, the cleanest book in a decade) and exposes the weakness we underrated: non-interest income. Core other income in H1 was ₹27,700 cr against the ₹73,500 cr full-year core we had assumed; treasury turned to a loss as yields rose, and fees alone cannot fill the gap.',
    `Rising rates cut both ways. About half the loan book reprices on external benchmarks, so NIM gains (we add 5 bp to yields a year), but bond losses hit treasury and the CASA ratio slipped 131 bp YoY as savers move to term deposits. Net, rebasing other income costs more than the margin gain: FY27E PAT ₹${n0(F.pat[0])} cr (was ₹${n0(OF.pat[0])} cr), helped by a lower FY27E credit cost (0.32%, from 0.42%); FY28E ₹${n0(F.pat[1])} cr (was ₹${n0(OF.pat[1])} cr).`,
    `ROE falls to ${r1(F.roe[1])}% / ${r1(F.roe[2])}% in FY28-29E (was ${r1(OF.roe[1])}% / ${r1(OF.roe[2])}%), at the low end of management's ">15%" guidance; we keep FY28-29E credit cost at 0.45-0.46% because ECL and an agri/SME book growing 22% will not keep credit cost at 0.2% for long. The NSE and ARCIL stake gains (~₹2,800 cr) went to capital reserve and are not modelled.`,
  ],
  valuation: {
    rows: [
      ['SOTP (primary)', `${pb.mult}x Sep-28E standalone BVPS ₹${r1(pb.metric)} (was ₹${r1(opb.metric)}): bank on P/B + SBI Life, SBI Card, SBI Funds Mgmt less 20%`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `(ROE ${AS.valuation.sustainableRoe} − g ${AS.valuation.g}) ÷ (Ke ${r1(V.ke)} − g), Sep-27E book, bank only`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to ${AS.valuation.sustainableRoe}%, bank only`, Math.round(ri.value)],
    ],
    text: `Method and inputs unchanged: the bank on the house P/B multiple plus SBI Life, SBI Card (our published targets) and SBI Funds Management (at market), less a 20% holding discount. Expressed on the lower Sep-28E standalone book, the SOTP is ${pb.mult}x (was ${opb.mult}x). Five weeks on, only the book path moves (lower other income). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(r1(V.upside))}% ${V.upside < 0 ? 'below' : 'above'} the 4-Nov-2026 close of ₹${n0(M.price.last)} (+1% on the day, from ₹970 on 3-Nov). The street is more positive: post-results targets ₹1,100 (UBS, Neutral) to ₹1,320 (Jefferies, Buy); our target is below all of them because we value the bank at its own forward P/B history and do not capitalise H1's sub-0.3% credit cost.`,
    scen: [['Bear', SC.bear.tp, '12/11/10% loan growth, costlier funding, credit cost ~0.75% with ECL; ROE 13.5%'], ['Base', V.tp, `${pb.mult}x Sep-28E book (SOTP)`], ['Bull', SC.bull.tp, 'Loan growth 17/15/14%, NIM holds above 3%, credit cost near 0.35%; ROE 17%']],
  },
  risks: [
    'Upside: treasury recovers if bond yields ease, and credit cost stays near H1\'s 0.25% for longer.',
    'Rates: further hardening deepens treasury losses; a quick reversal of RBI hikes compresses the externally benchmarked half of the book.',
    'Deposits: loans (+18%) outgrow deposits (+12%) and CASA share falls; funding cost could rise faster than we model.',
    'ECL transition (~₹19,500 cr): if routed through the P&L rather than reserves, FY28E PAT is materially lower.',
    'Agri and SME books growing 22%+ (drought reports); state-directed lending and wage/pension revisions.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the 3-Nov-2026 results, analyst presentation data and press conference as reported that day, the Bloomberg consensus (3-Nov), post-results broker views (4-Nov), and the 4-Nov NSE closing price (Screener.in daily series). Management remarks are as reported on 3-Nov (the analyst-meet transcript was not used).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`SBIN Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est NII ${Math.round(est.nii)} vs ${act.nii}, core PPOP ${Math.round(est.ppop)} vs ${act.ppop}, prov ${Math.round(est.prov)} vs ${act.prov}, PAT ${Math.round(est.pat)} vs ${act.pat}; EPS chg ${ne.map((v, i) => chg(v, oe[i])).join('/')}`);

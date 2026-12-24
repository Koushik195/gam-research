// STARHEALTH Q2FY27 results update (dated 28-Oct-2026, the trading day after the results: board meeting and deck filed on
// 27-Oct-2026 evening, earnings call 28-Oct-2026 08:30 IST). Writes data/raw/STARHEALTH/research/updates/Q2FY27.json, read by
// public/update.html. New estimates, target and scenarios come from data/models/STARHEALTH.json; old estimates are the
// initiation's (history.json, and the frozen initiation model public/frozen/STARHEALTH.json for the insurer lines).
// Usage: node src/model.js STARHEALTH && node tools/authoring/STARHEALTH.update-Q2FY27.js && node src/model.js STARHEALTH
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'STARHEALTH', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'STARHEALTH.json'), 'utf8'));
const O = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'STARHEALTH.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-28';
if (M.meta.asOf !== DATE) throw new Error(`STARHEALTH model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, OF = O.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the 28-Oct-2026 close). The deck was filed with BSE/NSE at 21:37 IST on 27-Oct; the call was held at
// 08:30 IST on 28-Oct (transcript filed 31-Oct: we cite the call). No pre-results consensus was found.
const SRC = {
  deck: { t: 'Star Health investor presentation Q2 & H1 FY27, filed with BSE/NSE 27-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/7c073a62-a1ca-4a3a-a96c-6cb63405e7f5.pdf' },
  call: { t: 'Star Health Q2FY27 earnings call, 28-Oct-2026 08:30 IST (transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/74a210fa-a6c6-4bfd-955d-c778a6f8b4e4.pdf' },
  q1: { t: 'Star Health investor presentation Q1FY27 (29-Jul-2026), for Q1 ROE and the initiation basis', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=08aadb82-4eee-4d94-b2c8-71bfa7283828.pdf' },
  scr: { t: 'Screener.in quarterly results (standalone) and daily closing price', url: 'https://www.screener.in/company/STARHEALTH/' },
};

// Q2FY27 actual (Ind AS 117, standalone, restated basis: the company dropped the insurance finance treatment from this quarter
// and restated prior periods; underwriting result and PAT unchanged). Q1FY27 = H1 less Q2 from the Q2 deck (p.6). Q2FY26 from the
// Q2 deck. GWP on the reported 1/n basis.
const act = { gwp: 5275, ir: 5074, lr: 69.0, er: 29.1, cor: 98.0, uw: 99, inv: 268, pbt: 352, pat: 265, eps: 4.50, patN: 390, roe: 10.3, roeN: 14.9 };
const y = { gwp: 4417, ir: 4396, lr: 71.5, er: 29.4, cor: 100.9, uw: -40, inv: 165, pbt: 112, pat: 80, eps: 1.35, patN: 229, roe: 3.5, roeN: 10.1 };
const q1 = { gwp: 4287, ir: 9930 - 5074, lr: r1(3318 / 4856 * 100), er: null, cor: 97.7, uw: 111, inv: 911 - 268, pbt: 1093 - 352, pat: 815 - 265, eps: 9.34, patN: 775 - 390, roe: 22.3, roeN: 15.6 };
q1.er = r1(q1.cor - q1.lr);
// GAM Q2 estimate = the path stated at initiation (assumptions of 30-Sep-2026) applied to Q2FY26, keeping Q2's seasonality:
// GWP +17% (FY27E rate); insurance revenue +15.5% (FY27E 20,789 / FY26 17,999); combined ratio = Q2FY26 100.9% less the FY27E
// improvement (98.9% -> 98.1%, 0.8 pt), split as loss ratio -0.6 pt (68.2 -> 67.6) and expenses -0.2 pt; investment income =
// FY27E Rs1,883 cr less Q1's Rs644 cr, spread evenly over Q2-Q4; other finance cost Rs13.75 cr; tax 25.5%.
const est = { gwp: y.gwp * 1.17, ir: y.ir * 20789 / 17999, lr: y.lr - 0.6, er: y.er - 0.2, inv: (1883 - 644) / 3 };
est.cor = est.lr + est.er; est.uw = est.ir * (1 - est.cor / 100); est.pbt = est.uw + est.inv - 55 / 4; est.pat = est.pbt * 0.745; est.eps = est.pat / sh;
const um = o => (o.cor == null ? null : 100 - o.cor); // underwriting margin: higher is better, so beat/miss tags read right
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Gross written premium, 1/n (₹ cr)', a: act.gwp, e: est.gwp, c: null, y: y.gwp, q: q1.gwp, f: 'n0' },
    { k: 'Insurance revenue (₹ cr)', a: act.ir, e: est.ir, c: null, y: y.ir, q: q1.ir, f: 'n0' },
    { k: 'Loss ratio, 100 less (%)', a: 100 - act.lr, e: 100 - est.lr, c: null, y: 100 - y.lr, q: 100 - q1.lr, f: 'pct', bp: true },
    { k: 'Expense ratio, 100 less (%)', a: 100 - act.er, e: 100 - est.er, c: null, y: 100 - y.er, q: 100 - q1.er, f: 'pct', bp: true },
    { k: 'Underwriting margin, 100 − CISR (%)', a: um(act), e: um(est), c: null, y: um(y), q: um(q1), f: 'pct', bp: true },
    { k: 'Underwriting result (₹ cr)', a: act.uw, e: null, c: null, y: null, q: q1.uw, f: 'n0' },
    { k: 'Investment income (₹ cr)', a: act.inv, e: est.inv, c: null, y: y.inv, q: q1.inv, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: y.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
    { k: 'Normalised PAT, 8% yield (₹ cr)', a: act.patN, e: null, c: null, y: y.patN, q: q1.patN, f: 'n0' },
  ],
  note: `Ratios are shown as 100 less the ratio so that a higher number is better: loss ratio ${act.lr}% (GAM ${r1(est.lr)}%, Q2FY26 ${y.lr}%, Q1 ${q1.lr}%); expense ratio ${act.er}% (GAM ${r1(est.er)}%); CISR ${act.cor}% (GAM ${r1(est.cor)}%, Q2FY26 ${y.cor}%, Q1 ${q1.cor}%). All periods on the company's restated basis (insurance finance treatment dropped from Q2FY27; underwriting result and PAT unchanged). GAM est. = the initiation's FY27E path applied to Q2FY26 (GWP +17%, insurance revenue +15.5%, CISR −0.8 pt, investment income = the rest of FY27E after Q1 spread evenly). Q2 investment income includes an MTM loss of ~₹67 cr (H1 MTM gain ₹229 cr vs Q1 ₹296 cr). Underwriting result: GAM path ~₹(5) cr, Q2FY26 ₹(40) cr (growth rates on a negative base not shown). No pre-results consensus found.`,
  src: [SRC.deck, SRC.scr],
};

// Operating metrics. The page's two small tables are headed for IT services ("Industry vertical" / "Geography", "QoQ CC / YoY CC"):
// here the left table carries channels (right column = H1FY27 retail fresh GWP growth YoY) and the right table Q2 P&L lines (QoQ, YoY).
const ops = {
  verticals: [
    ['Agency: retail fresh, H1 (85.3% of GWP)', null, 25],
    ['Digital D2C: retail fresh, H1 (5.2% of GWP)', null, 137],
    ['Partnerships: retail fresh, H1 (7.1% of GWP)', null, 39],
    ['Group, SME focus (2.4% of GWP)', null, null],
    ['Retail fresh GWP, Q2', null, 35],
    ['Retail fresh GWP, H1', null, 36],
    ['Total GWP, H1 (₹9,562 cr)', null, 19],
  ],
  geos: [
    ['GWP, 1/n', pc(act.gwp, q1.gwp), pc(act.gwp, y.gwp)],
    ['Insurance revenue', pc(act.ir, q1.ir), pc(act.ir, y.ir)],
    ['Claims', pc(3499, 3318), pc(3499, 3143)],
    ['Acquisition cost', null, pc(1168, 1012)],
    ['Investment income', pc(act.inv, q1.inv), pc(act.inv, y.inv)],
    ['PAT', pc(act.pat, q1.pat), pc(act.pat, y.pat)],
    ['Normalised PAT', pc(act.patN, q1.patN), pc(act.patN, y.patN)],
  ],
  kpis: [
    ['CISR (%)', '98.0', String(q1.cor), 'Q2FY26 100.9%; H1 97.9% (100.3%); fifth straight quarter of improvement'],
    ['Underwriting result (₹ cr)', '99', '111', 'Q2FY26 loss ₹40 cr; H1 ₹210 cr already above FY26\'s ₹198 cr'],
    ['ROE / normalised ROE, annualised (%)', '10.3 / 14.9', '22.3 / 15.6', 'H1 16.3% / 15.1%; normalised = 8% portfolio yield'],
    ['Investment yield, annualised (%)', '4.9', '~12', 'H1 8.5%; equities ~14% of the book, internal ceiling ~15%'],
    ['Investment assets (₹ cr)', '22,491', '21,893', 'Sep-2026; fixed income ₹18,222 cr, equities & others ₹4,269 cr'],
    ['Net worth (₹ cr)', '10,436', '10,144', 'Sep-2026'],
    ['New-to-insurance share of fresh (%)', '93', '94', 'Q2FY26 89%; NTI policies +10%, average sum insured +13%'],
    ['Agents (lakh)', '8.7', '~8.5', '+39,000 in H1; agency productivity +19% YoY'],
    ['Retail health market share (%)', '30', '~29', 'H1 29%; 1/n reporting distorts until FY28'],
    ['Persistency / NPS', '102% / 65', '102% / 65', 'H1FY26 98% / 61'],
    ['Retail claims settlement / cashless (%)', '92.4 / 83', 'n.a.', 'H1FY27; 22.5 lakh claims paid in H1'],
    ['Multi-year share of fresh (%)', '~50', 'n.a.', 'Earned over the policy term: lowers insurance revenue / GWP'],
  ],
  src: [SRC.deck, SRC.call],
};

const quotes = [
  ['Anand Roy, MD & CEO', 'Quarter 2 of FY27 has marked the 5th successive quarter of improvement in our loss ratios and underwriting results. This is a clear evidence of a structural turnaround in our operating performance.', 'call'],
  ['Anand Roy, MD & CEO', 'As we enter the second half, last year\'s GST-led growth becomes part of the base, and headline growth rates will start to normalize for the industry as well as for Star Health.', 'call'],
  ['Anand Roy, MD & CEO', 'As a company, we aspire to grow at 20% plus on fresh business consistently for a long period of time. We hope to maintain that for this year as well.', 'call'],
  ['Anand Roy, MD & CEO', 'Our internal estimates indicate a credible path to the proposed expense of management limits as a combination of prudent management, operating leverage, and productivity enhancements.', 'call'],
  ['Amitabh Jain (claims)', 'The loss cost is something that we have been able to hold on to mid-single-digit numbers ... because our earned premiums have grown close to a double-digit number, and the differential is what is helping us improve the loss ratio.', 'call'],
  ['Himanshu Walia (on the vintage book)', 'As far as renewal book on standalone basis is concerned, that is now operating less than 100% combined ratio.', 'call'],
  ['Aneesh Srivastava, CIO', 'We have increased the duration of the portfolio given the fact that G-Sec yields have substantially shot up.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = the frozen initiation model; new = this build. The fifth row must be EPS (the side panel reads rows[4]).
// Combined ratio is comparable across the restatement (FY26 98.9% on both bases); insurance revenue is ~1% lower on the new basis.
const cor = (L, E) => L.map((v, i) => v + E[i]);
const IA = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'STARHEALTH', 'research', 'versions', '2026-09-30-initiation.json'), 'utf8'));
const oldA = (IA.assumptions || {});
const estimates = {
  years: F.years,
  rows: [
    { k: 'Insurance revenue (₹ cr)', old: OF.nep, neu: F.nep, f: 'n0' },
    { k: 'Combined ratio (%)', old: cor(OF.lossRatio, OF.expenseRatio), neu: cor(F.lossRatio, F.expenseRatio), f: 'pct', bp: true },
    { k: 'Investment income (₹ cr)', old: OF.investmentIncome, neu: F.investmentIncome, f: 'n0' },
    { k: 'PAT (₹ cr)', old: init.estimates.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: init.estimates.pat.map(p => p / sh), neu: F.pat.map(p => p / sh), f: 'n1' },
  ],
  drivers: [
    ['GWP growth (%)', oldA.gwpGrowth || [17, 15, 14], AS.gwpGrowth],
    ['Insurance revenue / GWP (%)', oldA.retention || [95.5, 96, 96], AS.retention],
    ['Loss ratio (%; old basis before restatement)', oldA.lossRatio || [67.6, 67.8, 68], AS.lossRatio],
    ['Expense ratio (%; old basis incl. finance cost)', oldA.expenseRatio || [30.5, 30.3, 30.1], AS.expenseRatio],
    ['Investment yield (%)', oldA.investmentYield || [8.6, 8, 8], AS.investmentYield],
    ['ROE (%)', OF.roe.map(r1), F.roe.map(r1)],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ri = V.blend.methods.find(m => m.key === 'ri');
const ope = O.forecast.dcf.blend.methods.find(m => m.key === 'pe');
const ch = i => r1((F.pat[i] / init.estimates.pat[i] - 1) * 100);
const out = {
  symbol: 'STARHEALTH', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Underwriting keeps healing: CISR 98.0% in the seasonally worst quarter. Weak markets hid it in PAT. BUY, target ₹${n0(V.tp)}`,
  verdict: `A core beat behind a headline miss: underwriting profit ₹${act.uw} cr where our seasonal path had break-even (CISR ${act.cor}% vs ${r1(est.cor)}%), but PAT ₹${act.pat} cr was ${Math.abs(pc(act.pat, est.pat))}% below our path (₹${n0(est.pat)} cr) on an equity MTM loss. We raise FY27-29E EPS ${ch(0)}-${ch(2)}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the upside is ${Math.round(V.upside)}%: BUY.`,
  takeaways: [
    `Growth held up: GWP (1/n) ₹${n0(act.gwp)} cr, +${pc(act.gwp, y.gwp)}% YoY (our +17%); retail fresh +35%, with D2C fresh +137% (H1) and agency +25%. Insurance revenue ₹${n0(act.ir)} cr, +${pc(act.ir, y.ir)}%, in line.`,
    `Underwriting beat: CISR ${act.cor}% vs ${y.cor}% a year ago and our seasonal path of ${r1(est.cor)}%; loss ratio ${act.lr}% (${y.lr}%), the fifth straight quarter of improvement. Underwriting profit ₹${act.uw} cr (loss of ₹40 cr); H1 ₹210 cr already exceeds FY26.`,
    `The miss is markets: investment income ₹${act.inv} cr vs our ₹${n0(est.inv)} cr (Q2 MTM loss ~₹67 cr; yield 4.9% annualised). PAT ₹${act.pat} cr (+${pc(act.pat, y.pat)}% YoY, on a weak base); normalised PAT (8% yield) ₹${act.patN} cr, +${pc(act.patN, y.patN)}%.`,
    `What changed: combined ratio ~0.5-0.7 pt better than at initiation (FY27E ${r1(F.combinedRatio[0])}%), offset by a lower FY27E yield (8.1%) and slower premium earning (~50% of fresh retail is now multi-year). The 23.5x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that Star Health\'s underwriting repair (pricing, risk selection, fraud control) had further to run and that the market was still pricing the stock near the bottom of its post-listing range. Q2 is the quarter that usually tests that: monsoon claims make it the worst quarter of the year (Q2FY26 CISR 100.9%). This year CISR was 98.0%, the vintage book now runs below a 100% combined ratio, and loss cost is growing mid-single digits against earned premium ~+10%. We think the improvement is structural rather than weather-led, as management argues.',
    `What changed in numbers: (1) Ratios. We now model a combined ratio of ${r1(F.combinedRatio[0])}% / ${r1(F.combinedRatio[1])}% / ${r1(F.combinedRatio[2])}% for FY27-29E (98.1% each year at initiation), restated basis: loss ratio 67.5-67.9%, expenses 29.7-29.9%. (2) Earning pattern. Insurance revenue / GWP falls to 94% in FY27E (95.5%) as multi-year policies spread revenue; FY27E insurance revenue ₹${n0(F.nep[0])} cr (₹${n0(OF.nep[0])} cr). (3) Investment income. FY27E ₹${n0(F.investmentIncome[0])} cr (₹${n0(OF.investmentIncome[0])} cr): H1 ₹911 cr and ~7.5% on the book in H2; 8% from FY28E. Net: FY27E PAT ₹${n0(F.pat[0])} cr (+${ch(0)}%), FY28E ₹${n0(F.pat[1])} cr (+${ch(1)}%).`,
    'What did not change: the method (P/E on Sep-28E EPS, the street\'s method) and the 23.5x multiple, derived at initiation from Star Health\'s own forward P/E since listing and the insurer set\'s de-rating. Growth guidance is softer only in the headline (GST base from Q3); management still aims for 20%+ fresh growth. The open question is regulation: IRDAI\'s draft distribution reforms (23-Sep) would cap expenses of management; Star Health says it has a credible path to the limits and is the SAHI already operating within EoM rules.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)} (was ₹${r1(ope.metric)})`, Math.round(pe.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, sustainable ROE ${AS.valuation.sustainableRoe}%, g ${V.terminalGrowth}%`, Math.round(ri.value)],
    ],
    text: `We keep the method and multiple (23.5x Sep-28E EPS: own forward-P/E median 26.7x since Jul-2022 x the insurer set's −11%) and roll nothing forward: four weeks after initiation only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 28-Oct-2026 close of ₹${n0(M.price.last)}; the stock fell 5% on 28-Oct from ₹546.75 the day before. The residual-income cross-check (₹${n0(ri.value)}) stays far below the target: it assumes ROE fades to 15%, which the P/E does not.`,
    scen: [['Bear', SC.bear.tp, '15.5x: medical inflation and EoM caps push CISR back to ~99%, growth 11-13%'], ['Base', V.tp, '23.5x Sep-28E'], ['Bull', SC.bull.tp, '34x: 20% growth persists, CISR ~96.5%, re-rating to the upper post-listing range']],
  },
  risks: [
    'Regulation: IRDAI\'s draft distribution reforms (expense-of-management limits, commission rules for multi-year renewals) may cut agent pay and slow agency growth.',
    'Claims: medical inflation, hospital tariffs and a bad monsoon season can reverse the loss-ratio gains; each point of CISR is ~₹235 cr of FY28E PBT (~9% of profit).',
    'Investment income: ~14% equities through profit (FVTPL); a 10% market fall costs ~₹300 cr pre-tax.',
    'Growth normalises faster than we model once the GST base enters in Q3-Q4 (we assume H2 GWP +15%).',
    'Accounting: Ind AS 117 is new for Indian insurers and the company has already restated once (insurance finance treatment dropped this quarter).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 28-Oct-2026: the Q2FY27 results and investor presentation filed on 27-Oct-2026, the 28-Oct-2026 earnings call, and the 28-Oct closing price (Screener.in daily series). Figures are Ind AS 117, standalone, on the company\'s restated basis.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`STARHEALTH Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est CISR ${r1(est.cor)} vs ${act.cor}; est UW ${Math.round(est.uw)} vs ${act.uw}; est inv ${Math.round(est.inv)} vs ${act.inv}`);

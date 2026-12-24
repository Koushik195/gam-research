// Intellect Design Arena Q2FY27 results update (dated 2-Nov-2026, the trading day after the 30-Oct-2026 results and call).
// Writes data/raw/INTELLECT/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/INTELLECT.json; old estimates are the initiation's (history.json). Modelled on TCS.update-Q2FY27.js.
// Usage: node src/model.js INTELLECT && node tools/authoring/INTELLECT.update-Q2FY27.js && node src/model.js INTELLECT
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'INTELLECT', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'INTELLECT.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`INTELLECT model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 2-Nov-2026 close). The call was held on 30-Oct-2026 (transcript filed with BSE on 6-Nov-2026).
const SRC = {
  ppt: { t: 'Intellect Q2FY27 investor presentation and unaudited results, filed with NSE/BSE 30-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/7a57bd6e-d6df-4ce4-93a5-d50e2a647f25.pdf' },
  call: { t: 'Intellect Q2FY27 earnings call, 30-Oct-2026 (transcript filed with BSE later)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/dd6c2d16-0cf6-42ac-8966-31ec1914ea5b.pdf' },
  scr: { t: 'Screener.in quarterly results and daily prices (consolidated; EBITDA = operating profit before other income)', url: 'https://www.screener.in/company/INTELLECT/consolidated/' },
};

// GAM's Q2 estimate = the path implied by the initiation (frozen model, public/frozen/INTELLECT.json): FY27E revenue Rs3,512 cr
// (Screener basis) less Q1's Rs845 cr, spread over Q2-Q4 at a constant QoQ growth rate g (845 x (q + q^2 + q^3) = 2,667,
// q = 1 + g); EBITDA margin at the FY27E 20.0%; other income, D&A and interest = a third of what FY27E leaves after Q1 (the
// initiation took only Rs5 cr of currency gain for FY27, already in Q1, so the rest of the year runs below Q1's Rs28 cr);
// tax 25%; EPS on 14.02 cr shares (Jun-2026 count, as the initiation's cover).
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'INTELLECT.json'), 'utf8')).forecast.F;
const q1 = { rev: 845, ebitda: 166, oi: 28, dep: 58, int: 1, pbt: 135, pat: 102.07, eps: 7.28 };
let q = 1; for (let lo = 1, hi = 1.2, i = 0; i < 60; i++) { q = (lo + hi) / 2; (845 * (q + q * q + q * q * q) > init.estimates.sales[0] - 845) ? (hi = q) : (lo = q); }
const est = { rev: 845 * q, oi: (FZ.otherIncome[0] - q1.oi) / 3, dep: (FZ.dep[0] - q1.dep) / 3, int: (FZ.interest[0] - q1.int) / 3 };
est.ebitda = est.rev * 0.20; est.pbt = est.ebitda + est.oi - est.dep - est.int; est.pat = est.pbt * 0.75; est.eps = est.pat / 14.0176;
// Actual (Screener basis, which the model uses): revenue Rs847 cr; the company reports Rs855.4 cr (Screener moves Rs8.4 cr into other income).
const act = { rev: 847, revCo: 855.40, ebitda: 166, oi: 31, dep: 60, pbt: 137, pat: 104.13, eps: 7.41 };
const q2fy26 = { rev: 758, revCo: 757.02, ebitda: 153, pbt: 136, pat: 102.27, eps: 7.35 };
const q1co = 845.17;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue, company basis (₹ cr)', a: act.revCo, e: null, c: null, y: q2fy26.revCo, q: q1co, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: 32, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E revenue of ₹3,512 cr less Q1's ₹845 cr, spread over Q2-Q4 at a constant ${r1((q - 1) * 100)}% QoQ; EBITDA margin 20.0% (FY27E); other income (₹${r1(est.oi)} cr), D&A and interest at a third of what FY27E leaves after Q1; 25% tax. Screener basis (EBITDA before other income), which moves ₹8.4 cr of the company's Q2 revenue (₹855.4 cr) into other income (company ₹22.6 cr): on the company's figures the EBITDA margin before other income was ${r1((855.40 - 679.04) / 855.40 * 100)}% (company EBITDA incl. other income ₹199 cr). No pre-results consensus found on a source dated before the results.`,
  src: [SRC.ppt, SRC.scr],
};

// Revenue streams (company basis, Rs cr): Q2FY27 / Q1FY27 / Q2FY26 from the presentations (segments.json for history).
const st = [['License', 164, 166, 143.8], ['Platform (SaaS, transaction)', 133, 141.3, 136.2], ['AMC', 160, 150, 143], ['Implementation', 855.4 - 457, 387.9, 335.1], ['Total revenue', 855.4, 845.2, 758.1]];
const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticalsHead: 'Revenue stream (company basis)', geosHead: 'Margin and cost lines (company basis)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: st.map(([k, a, p, y]) => [`${k}: ₹${n0(a)} cr`, g(a, p), g(a, y)]),
  geos: [['License-linked revenue: ₹457 cr', g(457, 457.3), g(457, 423)], ['Gross margin: ₹503 cr', g(502.56, 493.91), g(502.56, 448.46)], ['SG&A: ₹253 cr', g(252.5, 241.48), g(252.5, 206.48)], ['R&E expensed: ₹51 cr', g(51.12, 58.17), g(51.12, 57.66)], ['Total costs: ₹679 cr', g(679.04, 677.91), g(679.04, 604.61)]],
  kpis: [
    ['Deal wins (destiny wins)', '21 (8)', '19 (7)', '7 of 21 AI-led; 9 from the Americas and Europe; 15 destiny wins in H1'],
    ['Go-lives', '25', '16', 'Wealth, cash-management and lending programmes live ahead of plan'],
    ['Pipeline (₹ cr)', '13,125', '', '+9% YoY; 103 destiny pursuits (+6% YoY): 29 above ₹50 cr'],
    ['LTM total income (₹ cr)', '3,388', '', '+17% YoY; license-linked ₹1,768 cr (+18%), Platform ₹591 cr (+51%)'],
    ['LTM EBITDA incl. other income (₹ cr)', '736', '', '21.7%; adjusted for stock compensation ₹802 cr; >₹100 cr of AI investment'],
    ['R&D capitalised / expensed (₹ cr)', '42-43 / 54', '', 'LTM ₹170 cr capitalised, ₹230 cr expensed (CFO, call)'],
    ['Collections (₹ cr)', '815', '', 'LTM ₹3,282 cr (+26%)'],
    ['Cash and equivalents (₹ cr)', '1,216', '', '+31% YoY (Sep-25: ₹927 cr)'],
    ['DSO excl. contractually not due (days)', '111', '', ''],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Manish Maakan, Group CRO', 'One of our large credit unions, who had made a decision on an alternative platform prior to our acquisition of Central 1, completed its migration to an alternate platform, thereby creating [a] reduction in our SaaS revenue this quarter.', 'call'],
  ['Arun Jain, Chairman & MD', 'We have been able to sustain the Q4 revenue levels in both Q1 and Q2. That gives us a new baseline of 850 crore. We are definitely confident of crossing 900 crore in the next two quarters.', 'call'],
  ['Arun Jain, Chairman & MD', 'Over the next few quarters, my cost will not increase in proportion to what it was doing earlier. It will remain between 680 crore and 700 crore.', 'call'],
  ['Arun Jain, Chairman & MD', 'To me, a 20% growth rate is a good number. We have calibrated the company at 20%.', 'call'],
  ['Arun Jain, Chairman & MD', 'We can quantify later on ... they keep on extending the term till the time the new vendor is ready to put them on a platform. That\'s the current uncertainty we have.', 'call'],
  ['Arun Jain, Chairman & MD', 'If our current revenue of 850 crore increases to 900 crore, out of the additional 50 crore in revenue, approximately 40 crore will flow through to margins.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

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
    ['Revenue growth (%)', FZ.salesGrowth, F.salesGrowth],
    ['License revenue growth (%)', [12, 12, 12], [26.7, 8, 12]],
    ['Platform revenue growth (%)', [5, 15, 15], [-9.1, 8, 15]],
    ['Implementation revenue growth (%)', [23, 13, 12], [17.1, 13, 12]],
    ['Other income incl. treasury (₹ cr)', FZ.otherIncome, F.otherIncome],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const epsChg = i => r1((ne[i] / oe[i] - 1) * 100), cuts = [0, 1, 2].map(i => Math.abs(epsChg(i)));
const vr = (a, e) => r1((a / e - 1) * 100);
const out = {
  symbol: 'INTELLECT', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Revenue stalls at ₹850 cr as Central 1 churn bites; costs held flat. EPS cut ${Math.round(Math.min(...cuts))}-${Math.round(Math.max(...cuts))}%, target to ₹${n0(V.tp)}, BUY retained`,
  verdict: `Revenue missed our path by ${Math.round(-vr(act.rev, est.rev))}% and EBITDA by ${Math.round(-vr(act.ebitda, est.ebitda))}%, but other income left PAT ${Math.round(vr(act.pat, est.pat))}% above it. We cut FY27-29E EPS by ${Math.min(...cuts)}-${Math.max(...cuts)}% and the target by ${Math.abs(r1((V.tp / prev.tp - 1) * 100))}% to ₹${n0(V.tp)}; after a 16% fall on results day, the stock at ₹${n0(M.price.last)} offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr on Screener's basis (company ₹855 cr): +12% YoY but flat QoQ and ${Math.abs(r1((act.rev / est.rev - 1) * 100))}% below our ₹${n0(est.rev)} cr path. License ₹164 cr includes a wealth licence sold to the new UK JV with Fintel; Platform fell 6% QoQ to ₹133 cr as a Central 1 credit union migrated away.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (our 20.0%) on Screener's basis, which moves ₹8.4 cr of revenue into other income; on the company's figures the margin rose to ${r1((855.40 - 679.04) / 855.40 * 100)}% (Q1 ${r1((845.17 - 677.91) / 845.17 * 100)}%) as total costs held at ~₹680 cr for a second quarter. PAT ₹104 cr, flat YoY, was ${Math.abs(vr(act.pat, est.pat))}% ${vr(act.pat, est.pat) >= 0 ? 'above' : 'below'} our ₹${n0(est.pat)} cr on other income of ₹31 cr (our ₹${n0(est.oi)} cr). The stock fell 16% on results day (₹603 to ₹505; results came in market hours) and rose 5% on 2-Nov.`,
    'Order flow is better than revenue: 21 wins incl. 8 destiny deals (Q1: 19 / 7), 25 go-lives (Q1: 16), pipeline ₹13,125 cr (+9% YoY). Management keeps the ₹4,000 cr FY28 revenue target and expects >₹900 cr a quarter within two quarters on a ₹680-700 cr cost base.',
    'What changed: Platform revenue now shrinks in FY27E (−9%, was +5%) as more Central 1 credit unions leave at term end; revenue growth cut to 12.7% / 11.0% (from 15.6% / 13.0%) and margins by 30-40 bp. The 20.5x Sep-28E P/E is unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The initiation case rested on license-linked revenue compounding and on margins rising as platform and AMC outgrow people costs. Q2 dented the first leg: Platform, the stream that grew 141% in FY26 with Central 1, fell 6% QoQ and management will not size the churn still to come ("we\'ll tell you later on"); it had planned on keeping 80% of Central 1\'s customers. License held up only with the help of a one-off sale to its own UK JV.',
    'The second leg is intact and is now the debate: costs were flat at ~₹680 cr for two quarters and management guides ₹680-700 cr, so every ₹50 cr of extra revenue adds ~₹40 cr of EBITDA (Arun Jain). We model Q3 ₹845 cr and Q4 ₹885 cr (below the ">₹900 cr" ambition) for FY27E revenue of ₹3,424 cr (+12.7%) and a 19.6% margin. FY28E revenue ₹3,800 cr is 5% short of the ₹4,000 cr target; we cut FY28-29E margins by 30 bp because the same cost base sits on less revenue.',
    `Net: FY27E EPS ₹${r1(ne[0])} (was ₹${r1(oe[0])}), FY28E ₹${r1(ne[1])} (was ₹${r1(oe[1])}). Deal flow (8 destiny wins, 25 go-lives, a ₹13,125 cr pipeline) argues the slowdown is a platform-churn and timing problem rather than lost demand, which is why we keep the multiple. We would revisit it if revenue is still near ₹850 cr a quarter by Q4 (we model ₹885 cr).`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus net treasury`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (20.5x P/E on Sep-28E EPS, derived at initiation from Intellect's own forward-P/E history and the IT sector's de-rating) and roll nothing forward: a month on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 2-Nov-2026 close of ₹${n0(M.price.last)}. At that price the stock trades on ${r1(M.price.last / ne[1])}x FY28E EPS, below both the 21.1x post-break median and the 19.5x it gives after the sector factor (the sensitivity flagged at initiation); the DCF (₹${n0(dcf.value)}) is the cautious cross-check.`,
    scen: [['Bear', SC.bear.tp, '18x: bank spending slips, more Central 1 churn, margin stays ~19%'], ['Base', V.tp, '20.5x Sep-28E'], ['Bull', SC.bull.tp, '25.5x: destiny deals convert, ₹900 cr+ quarters on flat costs, margin 22-23%']],
  },
  risks: [
    'Platform churn: more Central 1 credit unions leave at term end; management has not quantified the rest (it planned for ~20% of customers to go).',
    'Revenue stays near ₹850 cr a quarter: the flat cost base then gives no operating leverage, and the ₹4,000 cr FY28 target slips.',
    'License lumpiness and one-offs: Q2 included a licence sold to the company\'s own 50:50 UK JV.',
    'Working capital: receivables and unbilled revenue are high (DSO 111 days excluding contractually not-due amounts).',
    'Capitalised development (~₹170 cr LTM) flatters reported EBITDA; AI investments (MSOCK, Purple Fabric) may not monetise.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 30-Oct-2026 results and investor presentation, the 30-Oct-2026 earnings call, and the 30-Oct and 2-Nov closing prices (Screener.in daily series).',
  sources: Object.values(SRC),
  keyFinNote: `PAT is attributable to shareholders; FY26 is after the ₹23 cr Labour Codes gratuity charge (Q3FY26, net of deferred tax). EPS estimates on ${sh.toFixed(2)} cr shares (Mar-26), as at initiation.`,
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`INTELLECT Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} vs act ${act.rev}; est EBITDA ${r1(est.ebitda)} vs ${act.ebitda}; est OI ${r1(est.oi)} vs ${act.oi}; est PBT ${r1(est.pbt)} vs ${act.pbt}; est PAT ${r1(est.pat)} vs act ${act.pat}; est EPS ${est.eps.toFixed(2)}; EPS chg ${epsChg(0)}/${epsChg(1)}/${epsChg(2)}`);

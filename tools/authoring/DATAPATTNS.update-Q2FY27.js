// Data Patterns Q2FY27 results update (dated 9-Nov-2026: results and presentation filed 7-Nov-2026, a Saturday;
// 8-Nov was the one-hour Diwali Muhurat session; 9-Nov the first full session, with the 11:00 IST earnings call).
// Writes data/raw/DATAPATTNS/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/DATAPATTNS.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js DATAPATTNS && node tools/authoring/DATAPATTNS.update-Q2FY27.js && node src/model.js DATAPATTNS
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'DATAPATTNS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'DATAPATTNS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-09';
if (M.meta.asOf !== DATE) throw new Error(`DATAPATTNS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 9-Nov-2026 close). The company website refuses automated fetches (HTTP 403); the
// presentation and call transcript are the BSE filings. No consensus or results-day news could be collected.
const SRC = {
  ppt: { t: 'Data Patterns Q2FY27 investor presentation, filed with BSE/NSE 7-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=eab43878-cbd6-4d7b-aff0-d58a189d6c8a.pdf' },
  call: { t: 'Data Patterns Q2FY27 earnings call, 9-Nov-2026 11:00 IST (transcript filed with BSE 16-Nov-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=94946030-3dff-474f-b95f-f5ac76c714ee.pdf' },
  scr: { t: 'Screener.in standalone quarterly results and daily price series (close ₹4,025 on 9-Nov-2026)', url: 'https://www.screener.in/company/DATAPATTNS/' },
};

// GAM's Q2 estimate: the initiation's FY27E revenue (₹1,110 cr) less Q1's ₹116 cr leaves ₹994 cr for Q2-Q4; Q2 took
// 25% (FY24) and 15% (FY25) of Q2-Q4 revenue (FY26's 37% was one large radar delivery), so Q2 = 20% x 994. EBITDA
// margin 35% (the initiation looked for a return "toward 35-40%" from Q1's 27%), depreciation ₹6 cr, other income
// ₹7.5 cr, finance cost ₹3 cr, tax 25.5%.
const est = { rev: 994 * 0.20 };
est.ebitda = est.rev * 0.35; est.pat = (est.ebitda - 6 + 7.5 - 3) * (1 - 0.255); est.eps = est.pat / sh;
// Actuals (₹ cr, presentation in ₹ mn): Q2FY27, Q2FY26, Q1FY27
const act = { rev: 133.2, gp: 92.0, ebitda: 31.4, pat: 22.0, eps: 3.9 };
const yoy = { rev: 307.5, gp: 118.4, ebitda: 68.5, pat: 49.2, eps: 8.8 };
const q1 = { rev: 116.0, gp: 91.5, ebitda: 31.3, pat: 22.1, eps: 3.9 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yoy.rev, q: q1.rev, f: 'n1' },
    { k: 'Gross margin (%)', a: act.gp / act.rev * 100, e: null, c: null, y: yoy.gp / yoy.rev * 100, q: q1.gp / q1.rev * 100, f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yoy.ebitda, q: q1.ebitda, f: 'n1' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yoy), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yoy.pat, q: q1.pat, f: 'n1' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yoy.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: FY27E revenue ₹1,110 cr less Q1\'s ₹116 cr, with Q2 at 20% of the Q2-Q4 remainder (FY24-25 average), EBITDA margin 35%. Q2FY26 included one large strategic radar delivery (22% margin), hence the YoY fall. No consensus collected (none found by the update date in the sources we could reach).',
  src: [SRC.ppt, SRC.scr],
};

// "verticals" table: P&L lines, QoQ and YoY change (%); "geos": H1FY27 vs H1FY26 (YoY in the second column).
const ops = {
  verticals: [['Revenue', 14.8, -56.7], ['Gross profit', 0.5, -22.3], ['Employee cost', 3.6, 16.3], ['Other expenses', -6.2, 36.8], ['EBITDA', 0.2, -54.1], ['PAT', -0.4, -55.3]],
  geos: [['H1 revenue (₹249 cr)', null, -38.7], ['H1 gross profit (73.6% margin)', null, -7.2], ['H1 employee cost', null, 16.6], ['H1 EBITDA (25.2% margin)', null, -37.5], ['H1 PAT', null, -41.1]],
  kpis: [
    ['Order inflow (₹ cr)', '929', '117', 'H1FY27 ₹1,046 cr, ~3x H1FY26; Q2FY26 inflow ₹167 cr'],
    ['Orders on hand (₹ cr)', '1,742', '928', 'As of the call (₹1,724 cr at 30-Sep); ₹927 cr at 1-Apr-2026'],
    ['Negotiated, awaiting contract (₹ cr)', '956', '~1,726', 'Total visibility ₹2,698 cr; contracts expected "in a month or 2"'],
    ['Pipeline beyond that (₹ cr)', '1,500-2,000', '~2,000', 'Expected before March 2027, timing "not in my control" (CMD)'],
    ['International order book (₹ cr)', '32', '', 'Expected to grow during FY27'],
    ['Engineers', '1,137', '1,112', '91 hired in Q2'],
    ['Revenue mix: production / development / service (%)', '34 / 58 / 9 or 58 / 34 / 9', '', 'Presentation chart labels ambiguous in the filed text'],
    ['Cash, bank and investments (₹ cr)', '405', '', '₹517 cr at Mar-2026 incl. margin money'],
    ['FY27 guidance', '20-25% / 35-40%', 'same', 'Revenue growth / EBITDA margin, reiterated'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['S. Rangarajan, CMD', 'During the current quarter, several program milestones are progressing, with deliveries expected to pick up in the second half of FY27. Accordingly, we expect H2 FY27 to be stronger than H1 FY27.', 'call'],
  ['S. Rangarajan, CMD', 'As of now, I don\'t see any change in our guidance, what we\'ve given last time and also this time.', 'call'],
  ['S. Rangarajan, CMD', 'Somewhere around that we need to execute in the next 2 quarters to achieve our guidance. (On executing ~50% of the ₹1,723 cr order book in FY27)', 'call'],
  ['S. Rangarajan, CMD', 'A very little portion of that will get executed this year, but largely it\'ll go to year, and year after next. (On the ₹900 cr of negotiated orders)', 'call'],
  ['S. Rangarajan, CMD', 'I believe that in the next maybe a month or 2, the contract should happen ... These are things which is beyond our control.', 'call'],
  ['S. Rangarajan, CMD', 'There is still some delays in that of trying to integrate software into our Hawk ... The hardware is ready.', 'call'],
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
    ['Revenue growth (%)', [20, 22.1, 21.0], F.sales.map((s, i) => r1((s / (i ? F.sales[i - 1] : 925) - 1) * 100))],
    ['EBITDA margin (%)', [37, 37, 36.5], F.ebitda.map((e, i) => r1(e / F.sales[i] * 100))],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const chg = i => Math.round((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'DATAPATTNS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-07', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Orders arrive, revenue does not: H1 down 39%, FY27E cut; SELL retained',
  verdict: `A big miss on revenue and margin against our path, offset in the market's eyes by ₹929 cr of Q2 orders. We cut FY27E EPS by ${-chg(0)}% and FY28-29E by ${-chg(1)}-${-chg(2)}%, and the target by ${r1((1 - V.tp / prev.tp) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock is ${Math.round(-V.upside)}% above it: SELL.`,
  takeaways: [
    `Revenue ₹${act.rev} cr (−57% YoY on the Q2FY26 radar delivery, +15% QoQ) against our ~₹${Math.round(est.rev)} cr; H1 ₹249 cr is only 22% of our old FY27E. EBITDA margin 23.6% (our 35%; guidance 35-40%) as employee cost reached 33% of revenue. PAT ₹${act.pat} cr (−55% YoY), less than half our ₹${Math.round(est.pat)} cr.`,
    'The order book did what we wanted: ₹929 cr of Q2 inflow (₹167 cr a year earlier) took orders on hand to ₹1,742 cr from ₹928 cr in June; another ₹956 cr is negotiated and ₹1,500-2,000 cr more is in the pipeline for "before March".',
    'Guidance (20-25% growth, 35-40% margin) reiterated, but it now needs ~₹861 cr in H2 (+66% on H2FY26) and ~half the order book executed in two quarters; most negotiated orders execute in FY28-29 (CMD). Hawk radar software integration is still delayed; the Su-30 jammer pod is on track.',
    `What changed: FY27E revenue to ₹${n0(F.sales[0])} cr (+8%, was +20%) and EBITDA margin to 34% (was 37%); FY28-29E revenue almost unchanged as the larger book shifts into those years, margins 100/50 bp lower. 53x Sep-28E P/E unchanged. The stock rose 8.7% on 9-Nov on the order news.`,
  ],
  results, ops, quotes,
  view: [
    'Two things moved in opposite directions. Execution was worse than we assumed: H1 revenue fell 39% and EBITDA margin was 25%, below even the lower end of the 35-40% guidance, because the cost base (1,137 engineers, 91 added in Q2; employee cost +16% YoY) is growing ahead of deliveries. Orders were better: the ₹1,742 cr book on hand is 1.6x our old FY27E revenue, against ~1.0x at initiation.',
    `We do not underwrite the guidance. Hitting 20% needs H2 revenue of ~₹861 cr, 66% above H2FY26, and the CMD says the negotiated orders mostly deliver in later years. We model ₹${n0(F.sales[0] - 249)} cr in H2 (+45% YoY, still a step-up) for FY27E revenue of ₹${n0(F.sales[0])} cr and a 34% margin (H2 ~37% on operating leverage). For FY28E the bigger book offsets the lower base: revenue ₹${n0(F.sales[1])} cr (+33%), but at 36% margin, not 37%, as the payroll keeps rising.`,
    `Net effect: EPS −${-chg(0)}% in FY27E, −${-chg(1)}% / −${-chg(2)}% in FY28-29E. The valuation case is unchanged: at ₹${n0(M.price.last)} the stock trades at ${r1(M.price.last / ne[1])}x FY28E EPS, which already discounts the order pipeline converting on time and margins returning to 36-40%.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and multiple (53x P/E on Sep-28E EPS, derived at initiation; see its valuation chapter): the quarter changes the earnings path, not the evidence for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(-V.upside)}% below the 9-Nov-2026 close of ₹${n0(M.price.last)}. The DCF (₹${n0(dcf.value)}) shows how much of the price rests on growth beyond FY29.`,
    scen: [['Bear', SC.bear.tp, '44x: negotiated orders slip again, growth ~13%, margin ~33%'], ['Base', V.tp, '53x Sep-28E'], ['Bull', SC.bull.tp, '60.5x: pipeline signed by March, jammer pod and seekers into production, margin 38-39%']],
  },
  risks: [
    'Upside: the ₹956 cr of negotiated orders and the ₹1,500-2,000 cr pipeline are signed by March and part is executed in Q4, as in FY26 (Q4 was 37% of revenue).',
    'Upside: production orders for radars developed for DRDO ("1 to 1.5 years") or the Su-30 jammer pod come early.',
    'Downside: H2 execution misses again (customer inspections, milestones), pushing FY27 revenue below our ₹999 cr.',
    'Downside: margins stay in the 20s while the engineering payroll grows; capitalised development is written down.',
    'Working capital: cash and investments fell to ₹405 cr as inventory is built ahead of contracts.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 9-Nov-2026: the Q2FY27 results and investor presentation filed 7-Nov-2026, the 9-Nov-2026 earnings call (quoted from the transcript filed later; the call was live on 9-Nov), and the 9-Nov closing price (Screener.in). Results-day news and a pre-results consensus could not be collected.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`DATAPATTNS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} PAT ${r1(est.pat)} vs act ${act.rev}/${act.pat}; EPS chg ${[0, 1, 2].map(chg)}`);

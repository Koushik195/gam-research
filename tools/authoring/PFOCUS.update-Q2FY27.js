// PFOCUS Q2FY27 results update (dated 16-Nov-2026, the trading day after the Friday 13-Nov-2026 board meeting).
// Writes data/raw/PFOCUS/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/PFOCUS.json; old estimates are the initiation's (history.json). Prime Focus holds no earnings
// call and no broker covers the stock, so commentary is from the company's Q2 presentation and there is no consensus.
// Usage: node src/model.js PFOCUS && node tools/authoring/PFOCUS.update-Q2FY27.js && node src/model.js PFOCUS
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PFOCUS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PFOCUS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-16';
if (M.meta.asOf !== DATE) throw new Error(`PFOCUS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'PFOCUS.json'), 'utf8')).forecast.F; // initiation model
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);

const SRC = {
  ppt: { t: 'Prime Focus investor presentation, Q2 and H1 FY2027 (filed with BSE/NSE 15-Nov-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=42a79517-9d5c-456f-8770-6046e153af33.pdf' },
  bm: { t: 'Prime Focus notice of board meeting on 13-Nov-2026 for the Q2/H1 FY27 results (6-Nov-2026)', url: 'https://www.primefocus.com/wp-content/uploads/2026/11/SE-Intimation-of-BM_06.11.2026.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit; EPS on profit to owners) and daily closes', url: 'https://www.screener.in/company/PFOCUS/consolidated/' },
};

// GAM's Q2 estimate = the initiation's FY27E less Q1 actual, spread over Q2-Q4 in FY26's quarterly pattern
// (Q2 1,061 / Q3 1,207 / Q4 1,384 = 29.1% for Q2): revenue (5,377 - 1,267) x 29.1%; EBITDA margin = the margin the
// rest of FY27E needed, (1,533 - 301) / 4,110 = 30.0%; PAT to owners = (EBITDA - D&A 735/4 - interest 505/4 + other
// income 10) x (1 - 27% tax and minorities); EPS on 77.88 cr shares.
const o = init.estimates, restRev = o.sales[0] - 1267, restMg = (o.ebitda[0] - 301) / restRev;
const est = { rev: restRev * 1061 / (1061 + 1207 + 1384) };
est.ebitda = est.rev * restMg; est.pat = (est.ebitda - 735 / 4 - 505 / 4 + 10) * 0.73; est.eps = est.pat / sh;
const act = { rev: 1429, ebitda: 381, pers: 916, ind: 132, dep: 188, int: 119, pbtx: 80, pbt: 91, np: 58, pat: 48, eps: 0.62 };
const q1 = { rev: 1267, ebitda: 301, pers: 844, ind: 121, dep: 179, int: 126, pbtx: 9, pbt: -33, np: -46, pat: -41, eps: -0.53 };
const ly = { rev: 1061, ebitda: 296, pers: 678, ind: 87, dep: 139, int: 120, pbtx: 48, pbt: 6, np: 4, pat: 4, eps: 0.05 };
const mg = x => x.ebitda / x.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Personnel cost (₹ cr)', a: act.pers, e: null, c: null, y: ly.pers, q: q1.pers, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: restMg * 100, c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT before exceptionals and FX (₹ cr)', a: act.pbtx, e: null, c: null, y: ly.pbtx, q: q1.pbtx, f: 'n0' },
    { k: 'Reported PBT (₹ cr)', a: act.pbt, e: null, c: null, y: null, q: null, f: 'n0', note: 'Q1FY27: (₹33) cr after the ₹65 cr settlement charge' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: null, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: null, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E (revenue ₹${n0(o.sales[0])} cr, EBITDA ₹${n0(o.ebitda[0])} cr) less Q1 actual, spread over Q2-Q4 in FY26's quarterly pattern (Q2 = 29%), at the ${r1(restMg * 100)}% margin the rest of the year needed; PAT after D&A ₹735 cr and interest ₹505 cr a year and 27% tax and minorities. No broker covers the stock: no consensus. Q1FY27 PAT (₹41) cr and EPS (₹0.53) were losses (settlement charge), so QoQ is not meaningful; reported net profit including minorities ₹58 cr (Q1: (₹46) cr).`,
  src: [SRC.ppt, SRC.scr],
};

// Page tables are headed "Industry vertical" / "Geography" with CC columns (TCS layout, engine gap): here the left table
// is the cost lines QoQ and YoY, the right one H1FY27 against H1FY26 (YoY column; no QoQ), both in rupee terms.
const ops = {
  verticals: [
    ['Revenue', pc(act.rev, q1.rev), pc(act.rev, ly.rev)],
    ['Personnel cost (staff, outsourcing, freelancers)', pc(act.pers, q1.pers), pc(act.pers, ly.pers)],
    ['  of which other direct cost', pc(136, 93), pc(136, 72)],
    ['Indirect cost (data centre, SG&A)', pc(act.ind, q1.ind), pc(act.ind, ly.ind)],
    ['EBITDA', pc(act.ebitda, q1.ebitda), pc(act.ebitda, ly.ebitda)],
    ['D&A', pc(act.dep, q1.dep), pc(act.dep, ly.dep)],
    ['Interest', pc(act.int, q1.int), pc(act.int, ly.int)],
  ],
  geos: [
    ['H1 revenue (₹2,696 cr)', null, pc(2696, 2084)],
    ['H1 personnel cost', null, pc(1761, 1331)],
    ['H1 EBITDA (₹683 cr, 25.3%)', null, pc(683, 540)],
    ['H1 D&A', null, pc(368, 273)],
    ['H1 interest', null, pc(246, 234)],
    ['H1 PBT before exceptionals and FX', null, pc(89, 53)],
  ],
  kpis: [
    ['Order book and visible pipeline', 'c.$1bn', '$600M+', 'FY27 and beyond; Q1 figure was contracted and confirmed only (narrower)'],
    ['Gross debt (₹ cr)', '5,173', '5,155', 'Excludes leases; Mar-2026: ₹4,941 cr'],
    ['Cash and liquid investments (₹ cr)', '172', '778', '₹408 cr paid to settle the Reliance Alpha NCLT case'],
    ['Net debt (₹ cr)', '5,001', '4,376', '+₹625 cr QoQ: settlement, capex and R&D'],
    ['Trade receivables (₹ cr)', '3,709', '3,326 (Mar)', 'Up ₹383 cr in six months'],
    ['Employees', '10,200+', '–', 'c.80% in India'],
    ['Revenue from recurring customers', 'c.90%', '–', 'Revenue outside India c.94%'],
    ['Brahma AI raise', '$150M at $2bn', '–', 'Signed 23-Sep; approvals received; PFL keeps 65.67% economic, 24.99% voting'],
    ['Ramayana Part 1', 'Released', '–', '₹1,000 cr+ worldwide gross in the opening week (company)'],
  ],
  src: [SRC.ppt],
};

const quotes = [
  ['Prime Focus, Q2 FY27 presentation', 'Revenue growth of c.35% YoY and c.13% QoQ driven by ramp up in key tentpole projects'],
  ['Prime Focus, Q2 FY27 presentation', 'Personnel Cost increased c.35% YoY on account of short-term headcount scale up and increase in outsourcing and freelancers to deliver key projects, including Ramayana and DUNE 3'],
  ['Prime Focus, Q2 FY27 presentation', 'Increase in Indirect cost YoY primarily driven by data centre and SG&A costs'],
  ['Prime Focus, Q2 FY27 presentation', 'Increase in Net Debt is primarily owing to: Payout of INR 408cr towards settlement of the Reliance Alpha NCLT case; Capex and R&D spends towards capacity build out'],
  ['Prime Focus, Q2 FY27 presentation', 'Endeavour to reduce debt by $150-$200m over the next twelve months'],
  ['Prime Focus, Q2 FY27 presentation', 'Strong response to Ramayana Part 1 has established the franchise value for the Ramayana Universe'],
].map(([who, text]) => ({ who, text, src: `${SRC.ppt.t}; no earnings call was held` }));

const oe = o.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: o.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: o.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: o.ebitda.map((v, i) => v / o.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: o.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Revenue growth (%)', [15, 10, 8], F.salesGrowth.map(r1)],
    ['EBITDA margin (%)', [28.5, 28, 28], F.ebitdaMargin.map(r1)],
    ['D&A (₹ cr)', FZ.dep.map(Math.round), F.dep.map(Math.round)],
  ],
};

const parts = V.sotp.parts, pv = re => Math.round(parts.find(p => re.test(p.name)).value);
const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const ev = parts.find(p => /^Group/.test(p.name));
const up = r1(V.upside);
const out = {
  symbol: 'PFOCUS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-13', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Revenue runs ahead, margin and debt go the wrong way. Target cut to ₹' + n0(V.tp) + ', SELL retained',
  verdict: `Revenue beat our path by ${Math.round(pc(act.rev, est.rev))}%, EBITDA by ${Math.round(pc(act.ebitda, est.ebitda))}%, but margin fell YoY again and net debt rose ₹625 cr in the quarter. We raise FY27E revenue 3%, cut FY27E PAT ${Math.abs(Math.round(pc(F.pat[0], o.pat[0])))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the target is ${Math.abs(Math.round(V.upside))}% below the price: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+35% YoY, +13% QoQ) on Ramayana Part 1 and Dune 3; H1 ₹2,696 cr is +29%, against our +15% for the full year. EBITDA ₹${n0(act.ebitda)} cr beat our ₹${n0(est.ebitda)} cr, but the margin of ${r1(mg(act))}% was below Q2FY26's ${r1(mg(ly))}% and our ${r1(restMg * 100)}%.`,
    'Growth is being bought: personnel cost +35% YoY (short-term hiring, outsourcing, freelancers), indirect cost +52% (data centre, SG&A). H1 EBITDA margin 25.3% (H1FY26 25.9%) is far from the 28.5% we had for FY27E.',
    `PAT to owners ₹${n0(act.pat)} cr (EPS ₹${act.eps}) after a loss in Q1; H1 is ₹7 cr. Net debt rose to ₹5,001 cr (Jun: ₹4,376 cr) after the ₹408 cr NCLT settlement, capex and a ₹383 cr rise in receivables since March. Management aims to cut debt by $150-200m in a year, mostly by monetising content investments.`,
    `What changed: FY27E revenue growth to 18% (15%), EBITDA margin to 27.0% (28.5%) and 27.0% / 27.5% for FY28-29E (28%). We deduct the H1 rise in net debt beyond the settlement (₹510 cr). Method and 6x EV/EBITDA unchanged; target ₹${n0(V.tp)}.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the demand side of our initiation and weakens the earnings side. Revenue is running well ahead: Q2 was the second-highest quarter on record and the order book and visible pipeline is put at c.$1bn. But the extra revenue arrived at a lower margin: in both quarters of FY27 margin fell YoY while revenue grew 24-35%, because the work was delivered with temporary staff, outsourcing and freelancers. This is the opposite of the operating leverage that the FY26 margin of 30% implied, and it supports our view that FY26 was a peak, not a new base.',
    `We now model FY27E revenue ₹${n0(F.sales[0])} cr (+18%), assuming H2 near the Q2 run-rate (+9% YoY against the H2FY26 peak), and EBITDA margin 27.0% (H2 about 29%). FY28-29E growth stays at 10% / 8%: Ramayana Part 1 has released and Part 2 (Diwali 2027) follows. EBITDA is close to unchanged (FY28E ${pc(F.ebitda[1], o.ebitda[1]) > 0 ? '+' : ''}${pc(F.ebitda[1], o.ebitda[1])}%) because higher revenue offsets the lower margin; PAT falls more because D&A is running at ₹750 cr a year (₹188 cr in Q2).`,
    'The balance sheet is the bigger change. Net debt (excluding leases) rose from ₹4,376 cr to ₹5,001 cr in the quarter and cash fell to ₹172 cr. Our model holds net debt near its March level, so we deduct the H1 rise beyond the settlement we had already taken out (about ₹510 cr, ₹6.5 a share). If management delivers the $150-200m debt cut from content monetisation, that deduction reverses; we will credit it when cash is received, not before.',
    'Brahma AI: the $150M round at $2bn has shareholder and lender approval; Prime Focus keeps 65.67% of the economics but only 24.99% of the votes. We continue to value Brahma inside group EBITDA at 6x; at the round price the stake would be worth far more (about ₹140 a share at initiation), which is the main reason the bull case is well above the base. We would revisit on a cash exit, not a paper mark.',
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr = EV ₹${n0(ev.value)} cr; less net debt Sep-28E ₹${n0(-pv(/net debt at Sep-28E/))} cr, settlement ₹354 cr, H1 net-debt rise ₹510 cr, outside holders of DNEG ₹${n0(-pv(/outside holders/))} cr`, Math.round(V.sotp.equity / sh)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%; before settlement and outside holders`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (6x Sep-28E EV/EBITDA: own forward median 8.4x since 2021 less the peer set's 30% de-rating); the quarter changes earnings and debt, not the evidence for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}): about ₹6.5 from the H1 net-debt rise and ₹1 from lower earnings, partly offset by a smaller deduction for outside holders of DNEG (11.7% of a lower equity value). At the 16-Nov-2026 close of ₹${n0(M.price.last)} (13-Nov: ₹269.95; 30-Sep: ₹316) the target is ${Math.abs(Math.round(V.upside))}% below the price; the stock trades at ${r1(F.evEbitda[1])}x FY28E EV/EBITDA and ${Math.round(F.pe[1])}x FY28E EPS on our numbers. In the bear case equity is worth nothing (model ₹${SC.bear.tp}).`,
    scen: [['Bear', SC.bear.tp, '4.5x: studio budgets cut, margin back to 22-23%, debt not reduced; equity value below zero'], ['Base', V.tp, '6x Sep-28E EBITDA'], ['Bull', SC.bull.tp, '8x: order book converts, margin near FY26, Ramayana balances collected']],
  },
  risks: [
    'Upside: a cash sale of part of Brahma AI at or near the $2bn round price, or the DNEG content-asset monetisation, would cut debt and could more than double our equity value.',
    'Upside: margin holds near 30% in H2 as temporary staff and freelancers roll off after Ramayana and Dune 3 delivery.',
    'Downside: debt keeps rising (receivables, capex, content investments); refinancing cost on a three-year loan whose rate is not disclosed.',
    'Lumpy tentpole work: H2 revenue depends on a few films; a gap after Ramayana Part 1 would hit both revenue and the operating leverage.',
    'Currency: revenue is largely in dollars and pounds, costs mostly in rupees; rupee appreciation compresses margin.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Nov-2026: the 13-Nov-2026 results, the Q2 and H1 FY27 investor presentation (filed 15-Nov-2026) and the 16-Nov closing price (Screener.in daily series). Prime Focus held no earnings call, and no broker publishes on the stock, so there is no consensus or street range. Later filings are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`PFOCUS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} / EBITDA ${Math.round(est.ebitda)} / PAT ${Math.round(est.pat)} vs act ${act.rev} / ${act.ebitda} / ${act.pat}`);

// Neuland Laboratories Q2FY27 results update (dated 4-Nov-2026, the trading day after the 3-Nov-2026 results and call).
// Writes data/raw/NEULANDLAB/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/NEULANDLAB.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js NEULANDLAB && node tools/authoring/NEULANDLAB.update-Q2FY27.js && node src/model.js NEULANDLAB
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NEULANDLAB', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NEULANDLAB.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`NEULANDLAB model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 4-Nov-2026 close). The call was held on 3-Nov-2026; its transcript was filed on 6-Nov-2026,
// so quotes are cited to the call. No pre-results consensus could be found (web search unavailable to this run).
const SRC = {
  call: { t: 'Neuland Q2FY27 earnings call, 3-Nov-2026 (transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/abfcdee9-1e06-45b7-a6ab-8d7490dfebef.pdf' },
  ppt: { t: 'Neuland Q2FY27 & H1FY27 investor presentation, filed 3-Nov-2026 16:19 IST', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/4e485402-d792-49dd-810e-4e0141fd33ed.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA before other income) and daily price series', url: 'https://www.screener.in/company/NEULANDLAB/consolidated/' },
};

// GAM's Q2 estimate = the path stated at initiation (assumptions._revenueWhy / _marginWhy, 30-Sep-2026):
// FY27E revenue Rs2,432 cr less Q1's Rs642 cr = Rs1,790 cr for Q2-Q4 vs Rs1,730 cr a year earlier (+3.5%), spread on last
// year's quarterly pattern: Q2 = Rs514 cr x 1,790/1,730. EBITDA margin ~29.7% for Q2-Q4. Other income, interest and
// depreciation = the FY27E remainder after Q1 (Rs8 / 7 / 27 cr), split evenly over three quarters; tax 25.5%; 1.283 cr shares.
const q234 = (init.estimates.sales[0] - 642) / (514 + 440 + 776);
const est = { rev: 514 * q234 };
est.ebitda = est.rev * 0.297; est.pbt = est.ebitda + (20.9 - 8) / 3 - (31.3 - 7) / 3 - (120 - 27) / 3;
est.pat = est.pbt * (1 - 0.255); est.eps = est.pat / sh;
const act = { rev: 450, ebitda: 98, oi: 8, pbt: 69, pat: 52, eps: 40.24 };
const q1 = { rev: 642, ebitda: 223, oi: 8, pbt: 198, pat: 148, eps: 115.1 };
const q2fy26 = { rev: 514, ebitda: 156, oi: 2, pbt: 129, pat: 97, eps: 75.49 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated, Screener basis (EBITDA before other income; the company's EBITDA of ₹104.6 cr / 22.9% includes it). GAM est. = the path implied by the initiation: Q2-Q4 revenue ₹1,790 cr vs ₹1,730 cr a year earlier (Q2 = ₹514 cr x ${q234.toFixed(3)}), EBITDA margin 29.7%, FY27E other income, interest and depreciation net of Q1 spread evenly, tax 25.5%. No pre-results consensus found.`,
  src: [SRC.scr, SRC.ppt],
};

// Segment revenue: deck shares of revenue (Prime, Specialty, Others) x Screener revenue; CMS from the deck's split. Approximate.
const ops = {
  verticals: [['CMS (CDMO), ~₹246 cr', -43.8, -21.7], ['Prime APIs, ~₹135 cr', 16.4, 0.7], ['Specialty APIs, ~₹45 cr', -11.8, -21.1], ['Others, ~₹36 cr', -7.7, 71.4]],
  geos: [['CMS commercial, ₹214 cr', -48.8, -26.5], ['CMS development, ₹32 cr', 60.0, 39.1], ['Total revenue, ₹450 cr', -29.9, -12.5]],
  kpis: [
    ['Segment shares (deck)', 'CMS 53%, Prime 30%, Specialty 10%, Others 8%', 'CMS 67%, Prime 18%, Specialty 8%, Others 6%', 'Tables above: segment revenue growth in reported ₹ (not constant currency); CMS split from the deck'],
    ['Active CMS projects', '99', '98 (Q2FY26)', 'Phase 3: 13 (8 a year ago); commercial 19 (18)'],
    ['Gross margin (%)', '59.4', '60.1 (Q2FY26)', 'Includes manufacturing expenses'],
    ['Working capital (days of sales)', '104', '84', 'H1FY26: 155 days'],
    ['Net cash (₹ cr)', '208', '308.5', 'Capex outflow H1FY27 ₹261 cr; H1 free cash flow ₹99 cr'],
    ['Top-5 customers (% of revenue)', '68', '–', 'Top-10: 82%'],
    ['DMFs filed', '2', '–', 'Fezolinetant, Ivacaftor'],
    ['Capex plan (3 years, ₹ cr)', '~1,700-1,800', '–', 'Includes 134 acres at Kakinada; peptide Module 1 ~₹250 cr'],
  ],
  src: [SRC.ppt, SRC.call, SRC.scr],
};

const quotes = [
  ['Saharsh Davuluri, CEO & MD', 'As the numbers show this quarter has been below the trend that we have seen over the last few quarters; however, if we consider the first half of the year it was largely consistent with our expectations.', 'call'],
  ['Saharsh Davuluri, CEO & MD', 'As we enter the second half of the year, expectations of growth remain intact for this as well as the following financial year.', 'call'],
  ['Saharsh Davuluri, CEO & MD', 'There has been no launch in the last two, three quarters ... We expect some more launches to happen in the next one, two years.', 'call'],
  ['Saharsh Davuluri, CEO & MD', 'If there is any idle time that happens to occur, which will happen for sure in the next one and one-and-a-half years, then that will be borne by Neuland and it will be idle cost.', 'call'],
  ['Sajeev Medikonda, Head of Corporate Planning', 'We expect that the thing will be done probably by Q4 we should be able to start seeing more revenues from the products [Specialty].', 'call'],
  ['G.V. Bhardwaj, AVP Finance', 'During the first half of the financial year, we also experienced increase in input costs ... volatility in certain raw material prices and escalation in freight and logistics costs.', 'call'],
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
    ['Revenue growth (%)', [20.24, 16.19, 14.89], F.salesGrowth ? F.salesGrowth.map(r1) : [14.18, 16.27, 14.71]],
    ['CMS growth (%)', [27, 20, 18], [18, 20, 18]],
    ['Specialty growth (%)', [8, 12, 12], [-5, 15, 12]],
    ['Capex (₹ cr)', [480, 450, 450], F.capex],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const pct = (a, b) => Math.round((a / b - 1) * 100);
const out = {
  symbol: 'NEULANDLAB', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-03', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'CMS shipments dry up and costs rise: a big miss. EPS cut 10-15%; SELL retained',
  verdict: `Revenue 15% and PAT 43% below our path. We cut FY27-29E EPS by ${-pct(ne[2], oe[2])}-${-pct(ne[0], oe[0])}% and the target by ${-pct(V.tp, prev.tp)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the target is ${Math.round(-V.upside)}% below the price: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (-12.5% YoY, -30% QoQ) vs our ₹${n0(est.rev)} cr: CMS commercial revenue halved QoQ to ₹214 cr as large shipments did not repeat ('lumpiness'; no new launch for about a year), and Specialty stayed weak (customer manufacturing problems, recovery 'by Q4'). Prime (~₹135 cr) was the bright spot.`,
    `EBITDA margin 21.8% (Screener basis) vs our 29.7% and 30.4% a year ago: operating deleverage plus higher staff costs (peptide block, R&D centre) and input and freight inflation. PAT ₹${n0(act.pat)} cr (-46% YoY) vs our ₹${n0(est.pat)} cr.`,
    'H1FY27 revenue ₹1,092 cr (+35%) and EBITDA margin 29.4%: management calls H1 \'largely consistent with our expectations\' and growth \'intact\' for FY27-28, but gave no range. Pipeline healthier: Phase 3 projects 13 (8 a year ago), RFP activity \'the strongest to date\'.',
    `What changed: FY27E revenue growth cut to ${r1(F.salesGrowth ? F.salesGrowth[0] : 14.2)}% (was 20%), EBITDA margin to 28.5% (was 31%), capex raised to ₹550 cr a year (3-year plan ₹1,700-1,800 cr incl. Kakinada land). The 28.5x Sep-28E P/E is unchanged; the stock still prices in ~50x Sep-28E EPS.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter is the risk we flagged at initiation: a few commercial CMS molecules drive most of the profit, and their shipments are lumpy. Q4FY26 and Q1FY27 (₹776 cr and ₹642 cr of revenue, 40% and 35% margins) were the peak of that cycle; Q2 (₹450 cr, 22%) is the trough side. Management attributes the drop to order timing (“the shipments are not happening evenly”), not to a lost product or one-off launch quantities, but will not quantify H2.',
    `Our H2FY27 now assumes ~₹${n0(F.sales[0] - 1092)} cr of revenue, about flat on H2FY26 (which held the outsized Q4FY26), with CMS commercial revenue partly recovering and Specialty normalising in Q4. FY27E revenue ₹${n0(F.sales[0])} cr (+${r1(F.salesGrowth ? F.salesGrowth[0] : 14.2)}%), below management's informal ~20% aspiration. FY28-29E growth rates are broadly unchanged on the lower base: peptide PPQ revenue only in 6-9 months and commercial peptide supply in 1.5-2 years (call).`,
    'Margins: we cut FY27E EBITDA margin by 250 bp to 28.5% and FY28-29E by 100 / 50 bp. Fixed costs are rising ahead of revenue (staff additions at the R&D centre and peptide plant, idle cost of peptide Module 1 for 12-18 months, freight and raw materials). Capex rises: the 3-year plan is ₹1,700-1,800 cr vs our previous ₹1,380 cr, which cuts our free cash flow and other income.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (28.5x Sep-28E EPS: Neuland's own median forward P/E since Apr-2021 x the pharma peers' re-rating) and roll nothing forward: five weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(-V.upside)}% below the 4-Nov-2026 close of ₹${n0(M.price.last)}. The stock barely moved on the results (₹19,424 on 3-Nov, +0.8% on 4-Nov); it was ₹21,350 at our initiation.`,
    scen: [['Bear', SC.bear.tp, '13.5x: a large CMS customer destocks or second-sources; margin back to ~22%'], ['Base', V.tp, '28.5x Sep-28E'], ['Bull', SC.bull.tp, '45x: CMS molecules and peptides deliver on time, Specialty recovers, margin ~2 pts higher']],
  },
  risks: [
    'Upside: CMS shipments delayed from Q2 return in H2, making FY27 growth close to 20% (management says growth is \'intact\').',
    'Upside: new commercial launches or a big-pharma contract earlier than the 1-2 years management indicates; peptide PPQ revenue in 6-9 months.',
    'Upside: the market keeps paying a CDMO scarcity multiple (~50x forward) well above Neuland\'s own history.',
    'Downside: customer concentration (top-5 customers 68% of revenue); a destocking or second-sourcing at a key CMS molecule.',
    'Downside: capex (₹1,700-1,800 cr over 3 years) ahead of visible demand; idle peptide capacity costs.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the 3-Nov-2026 results, investor presentation and earnings call, and the 4-Nov closing price (Screener.in daily series). No pre-results consensus or broker reaction was used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`NEULANDLAB Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} PAT ${Math.round(est.pat)} EPS ${est.eps.toFixed(1)} vs act ${act.rev} / ${act.pat}`);

// Anthem Biosciences Q2FY27 results update (dated 4-Nov-2026, the trading day after the 3-Nov-2026 results; the earnings
// call was held on 4-Nov-2026 at 12:30 IST, before the close). Writes data/raw/ANTHEM/research/updates/Q2FY27.json, read by
// public/update.html. New estimates, target and scenarios come from data/models/ANTHEM.json; the old estimates are the
// initiation's (history.json). Usage: node src/model.js ANTHEM && node tools/authoring/ANTHEM.update-Q2FY27.js && node src/model.js ANTHEM
// Does NOT run the initiation scripts (ANTHEM.js / ctx / parts), which would rewrite the 30-Sep-2026 text.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ANTHEM', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ANTHEM.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`ANTHEM model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 4-Nov-2026 close).
const SRC = {
  ppt: { t: 'Anthem Biosciences Q2FY27 investor presentation, filed with BSE/NSE 3-Nov-2026 (17:44 IST)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=99f55852-acbc-4e74-ad5d-c9aa5ccf7c42.pdf' },
  call: { t: 'Anthem Biosciences Q2/H1FY27 earnings call, 4-Nov-2026 12:30 IST (transcript filed 6-Nov-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c541ca07-4cd2-4f3a-94ed-2f27ee128da9.pdf' },
  pl: { t: 'PL Capital (Prabhudas Lilladher), Anthem Biosciences Q2FY27 result update, 4-Nov-2026 (Buy, TP ₹1,050; PAT estimate ₹1.8 bn)', url: 'https://plindia.com/ResReport/ANTHEM-4-11-26-PL.pdf' },
  ven: { t: 'Ventura Securities, "Anthem Biosciences Q2 FY27 Results: Q1 delivery deferrals reverse, but H2 execution still matters" (results-day note)', url: 'https://www.venturasecurities.com/news/stocks/fundamental-stock-analysis/anthem-biosciences-q2-fy27-results-q1-delivery-deferrals-reverse-but-h2-execution-still-matters/' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA before other income) and daily price series (4-Nov-2026 close ₹888.30)', url: 'https://www.screener.in/company/ANTHEM/consolidated/' },
};

// GAM's implied Q2 estimate. Initiation: FY27E revenue ₹2,416 cr less Q1 ₹418 cr = ₹1,998 cr for Q2-Q4, spread on FY26's
// Q2-Q4 seasonality (₹550.5 / 423 / 611 cr = ₹1,584 cr; the initiation's text said ₹1,684 cr, a typo: the implied
// growth is +26%, not +19%). EBITDA: FY27E ₹967 cr less Q1 ₹151 cr = ₹816 cr on ₹1,998 cr = 40.8% for Q2-Q4.
// Other income (₹88.4 - 24.9) / 3, depreciation (₹130 - 30) / 3, interest (₹4.2 - 0.9) / 3, tax 25.5%.
const q24 = 550.5 + 423 + 611;
const est = { rev: 550.5 * (2416 - 418.2) / q24 };
est.ebitda = est.rev * (967 - 151) / (2416 - 418.2);
est.oi = (88.4 - 24.9) / 3; est.dep = (130 - 30) / 3; est.int = (4.2 - 0.9) / 3;
est.pbt = est.ebitda + est.oi - est.dep - est.int; est.pat = est.pbt * (1 - 0.255); est.eps = est.pat / sh;
const act = { rev: 594.0, ebitda: 594.0 - 184.7 - 81.3 - 56.6, oi: 58.9, pbt: 296.4, pat: 211.5, eps: 3.75, gm: (594.0 - 184.7) / 594.0 * 100 };
const q1 = { rev: 418.2, ebitda: 151.0, oi: 24.9, pbt: 144.6, pat: 119.9, eps: 2.13, gm: (418.2 - 146.2) / 418.2 * 100 };
const q2fy26 = { rev: 550.5, ebitda: 218.3, oi: 47.8, pbt: 229.6, pat: 173.4, eps: 3.09, gm: (550.5 - 223.4) / 550.5 * 100 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Street (PL)', 'Var. vs street', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Gross margin (%)', a: act.gm, e: 64.0, c: null, y: q2fy26.gm, q: q1.gm, f: 'pct', bp: true, note: 'GAM est. = FY27E assumption (~64%)' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: 180, y: q2fy26.pat, q: q1.pat, f: 'n0', note: 'Street = PL Capital estimate (₹1.8 bn)' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'EBITDA before other income (Screener basis; the company\'s 50.6% margin includes ₹58.9 cr of other income). GAM est. = the quarterly path implied by the initiation: Q2-Q4 revenue ₹1,998 cr on FY26 seasonality (+26% YoY), EBITDA margin 40.8%, other income ₹21 cr, depreciation ₹33 cr, tax 25.5%. No pre-results consensus poll was found; the street column is PL Capital\'s estimate as stated in its 4-Nov-2026 note.',
  src: [SRC.ppt, SRC.scr, SRC.pl],
};

const ops = {
  verticals: [['CRDMO', 9.2, 49.4], ['Specialty ingredients', 0.6, 9.5], ['Total revenue from operations', 7.9, 42.0]],
  geos: [],
  kpis: [
    ['CRDMO revenue (₹ cr)', '509.3', '340.8', '85.7% of revenue (Q1: 81.5%)'],
    ['Specialty ingredients revenue (₹ cr)', '84.8', '77.4', 'H1 −5.6% YoY; management wants ~20% of sales by year-end'],
    ['Commercial molecules / late-stage (Phase III)', '15 / 9', '14 / 10', 'One Phase III molecule approved in Q2 (emerging biotech, chronic indication)'],
    ['Commercial molecules, % of H1 revenue', '65.3', '60.8 (FY26)', 'R&D services 8.1%; development batches ~10% by difference'],
    ['Gross margin (%)', r1(act.gm).toFixed(1), r1(q1.gm).toFixed(1), `Q2FY26 ${r1(q2fy26.gm).toFixed(1)}%: in-house key intermediate, mix`],
    ['Employee cost / other expenses (% of revenue)', '13.7 / 9.5', '18.8 / 10.2', 'Costs flat QoQ: operating leverage'],
    ['Net cash (₹ cr)', '1,538', '1,720', 'After capex and the first dividend (~₹113 cr)'],
    ['Geography (H1)', '~84% exports', '', 'Europe ~60%, US 22-24%, India ~16%'],
    ['Customer concentration', 'Top 5 ~50%', '', 'Top 10 ~80% (CFO, 4-Nov-2026)'],
    ['Procurement from China (%)', '20-21', '', '75-78% domestic (CFO)'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Gawir Baig, CFO', 'We have a lot of catch-up to do from our quarter one being low. So, quarter two, there has been some catch-up. Quarter three, there will be catch-up. Quarter four also, there will be catch-up.', 'call'],
  ['Gawir Baig, CFO', 'We refrain from giving any guidance on what the full year number is ... Double-digit growth definitely we will try to deliver.', 'call'],
  ['Gawir Baig, CFO', 'The uptick in margins is on account of the operating leverage ... the cost profile has remained more or less the same ... I do not want to say that about a 50% number, but what we have delivered in the past is definitely possible.', 'call'],
  ['Gawir Baig, CFO', 'There has been a movement from a late-stage program to a commercial-stage program. The program was approved in this current quarter, Q2 FY27.', 'call'],
  ['Ajay Bhardwaj, Chairman, MD & CEO', 'The market potential for these is about $10 billion ... we are very bullish about the prospects of these new molecules.', 'call'],
  ['Gawir Baig, CFO', 'Our capex guidance for the next two years, largely on account of Unit four ... is close to about INR1,200 crores, and we continue to have that guidance.', 'call'],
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
    ['Commercial molecules growth (%)', [17, 22, 22], [16.5, 23, 22]],
    ['Development batches growth (%)', [10, 12, 12], [-10, 15, 12]],
    ['Specialty ingredients growth (%)', [8, 15, 15], [5, 15, 15]],
    ['Other income (₹ cr)', [88.4, 85.8, 95.7], F.otherIncome.map(r1)],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = r1(V.upside);
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const ch = k => Math.round((F[k][0] / old[k === 'sales' ? 'sales' : k][0] - 1) * 100);
const out = {
  symbol: 'ANTHEM', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-03', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Deliveries return, margins hit a record; revenue still behind our path. Target ₹${n0(V.tp)} unchanged, ${rating === prev.rating ? `${rating} retained` : `downgrade to ${rating} on price`}`,
  verdict: `A revenue miss (₹594 cr, −14% vs our path) offset by a record 45.7% EBITDA margin and ₹59 cr of other income: PAT ₹212 cr beat us by ${Math.round((act.pat / est.pat - 1) * 100)}% and PL by 17%. We cut FY27E revenue by ${Math.abs(ch('sales'))}% and raise margins 100-150 bp; FY28-29E EPS barely move and the target stays ₹${n0(V.tp)}. After the stock rose to ₹${n0(M.price.last)}, upside is ${Math.round(up)}%: ${rating}.`,
  takeaways: [
    `Revenue ₹594 cr (+7.9% YoY, +42% QoQ): CRDMO ₹509 cr (+9.2%), specialty ingredients ₹85 cr (+0.6%). Q1's deferred deliveries started to come back, but H1 revenue is still down 7.2% at ₹1,012 cr and the quarter was ~14% below the ₹${n0(est.rev)} cr our initiation path implied.`,
    `Margins at a record: gross margin ${r1(act.gm)}% (Q2FY26 ${r1(q2fy26.gm)}%), EBITDA before other income ₹${n0(act.ebitda)} cr, ${r1(mg(act))}% (company basis incl. other income 50.6%), with costs flat QoQ. Other income ₹59 cr (₹53 cr treasury) lifted PAT to ₹212 cr (+22% YoY).`,
    'Pipeline: one Phase III molecule (emerging biotech, chronic indication) was approved in Q2, taking commercial molecules to 15 and late-stage to 9; management expects "a few" more approvals this financial year. Capex guidance (₹1,200 cr Unit IV Phase I over FY27-28) is intact.',
    'What changed: management now asks for "double-digit" FY27 growth rather than its ~20% historical rate. We cut FY27E revenue growth to 9.8% (was 13.8%) and FY28-29E revenue by ~2.5%, and raise EBITDA margins to 41.5% / 41.5% / 41.0%; the P/E multiple (65x Sep-28E) is unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the initiation\'s view that Q1 was a timing problem, not a demand problem: CRDMO revenue rose 49% QoQ, a fifth recent launch-stage molecule was approved and RFQ inflows improved with biotech funding (CEO). But the catch-up is slower than we assumed: our FY27E needed Q2-Q4 revenue +26% YoY and Q2 delivered +8%. H2 now has to grow ~28% YoY on a weak Q3FY26 base (₹423 cr) to reach our cut FY27E of ₹2,333 cr; management guides only "double-digit" growth for the year.',
    'Margins are better than we modelled. Gross margin of 69% reflects the in-house key intermediate (China now ~20% of procurement) and mix; with employee and other costs flat QoQ, operating leverage took EBITDA before other income to 45.7%. We do not extrapolate the quarter: the CFO would underwrite FY26 levels, not 50%. We now assume 41.5% for FY27-28E (was 40.0% / 40.5%) and 41.0% for FY29E as Unit IV costs arrive.',
    'Net effect: lower revenue, higher margin, EBITDA almost unchanged (FY27E ₹968 cr vs ₹967 cr). FY27E PAT rises 5% on H1\'s ₹84 cr of other income, which we treat as partly non-recurring (treasury income annualised ~14% of net cash in Q2). FY28-29E EPS are within 0.2% of the initiation, so the target is unchanged; the rating moves because the price did (+3.5% since initiation, +4% on results day).',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (65x P/E on Sep-28E EPS: Anthem's own one-year-forward P/E median since Oct-2025 times the pharma sector factor, derived at initiation) and roll nothing forward: five weeks on, only the estimates change, and FY28-29E EPS are essentially unchanged. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 4-Nov-2026 close of ₹${n0(M.price.last)} (up 4.0% from ₹854 on 3-Nov), inside the HOLD band (−5% to +15%). The DCF (₹${n0(dcf.value)}) remains far below the price: the stock already discounts a long run of 18-20% growth. PL Capital (Buy, ₹1,050, 4-Nov-2026) is above us.`,
    scen: [['Bear', SC.bear.tp, `62.5x: H2 catch-up slips into FY28, a large molecule destocks, margin back to 37-38%`], ['Base', V.tp, '65x Sep-28E'], ['Bull', SC.bull.tp, '68x: Phase III approvals this year, H2 +35%, margin ~43%']],
  },
  risks: [
    'H2 delivery timing: FY27E needs H2 revenue +28% YoY; another deferral would cut FY27E again (each ₹100 cr of revenue ~₹30 cr of PAT).',
    'Customer and molecule concentration: top 5 customers ~50% of revenue, top 10 ~80%; acquirers of biotech clients add second suppliers over time.',
    'Margin normalisation: Q2\'s 45.7% partly reflects mix; specialty ingredients and development batches carry lower gross margins.',
    'Clinical outcomes: 9 Phase III programmes, results not in Anthem\'s control; a failure (as in FY23) removes future commercial volume.',
    'Unit IV execution (₹1,200 cr, commissioning ~Mar-2028): cost overrun or slow ramp would dilute returns (asset turn 1.2-1.3x now).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the 3-Nov-2026 results and investor presentation, the 4-Nov-2026 earnings call (12:30 IST), PL Capital\'s 4-Nov-2026 result note, and the 4-Nov closing price (Screener.in daily series). Later broker notes and prices are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ANTHEM Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} ebitda ${Math.round(est.ebitda)} pat ${Math.round(est.pat)} vs act ${act.rev}/${Math.round(act.ebitda)}/${act.pat}`);

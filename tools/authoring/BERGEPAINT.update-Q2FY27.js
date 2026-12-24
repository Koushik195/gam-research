// Berger Paints India Q2FY27 results update (dated 6-Nov-2026, the trading day after the 5-Nov-2026 results and call).
// Writes data/raw/BERGEPAINT/research/updates/Q2FY27.json, read by public/update.html. Numbers that come from the
// model (new estimates, target, scenarios) are read from data/models/BERGEPAINT.json; the old estimates are the
// initiation's, from history.json. Usage: node src/model.js BERGEPAINT && node tools/authoring/BERGEPAINT.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BERGEPAINT', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BERGEPAINT.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`BERGEPAINT model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the 6-Nov-2026 close). The investor presentation was not fetched; segment colour is as
// stated by the MD on the call. Consolidated figures from the BSE results filing as tabulated by Screener.
const SRC = {
  call: { t: 'Berger Paints Q2FY27 earnings call, 5-Nov-2026 (hosted by Emkay Global; transcript filed with BSE/NSE 6-Nov-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/7777d629-4ac8-4f58-9989-c640e7b18304.pdf' },
  res: { t: 'Berger Paints Q2FY27 consolidated results (board meeting 5-Nov-2026, BSE filing), via Screener.in quarterly table', url: 'https://www.screener.in/company/BERGEPAINT/consolidated/' },
  px: { t: 'Screener.in daily price series (closes of 5-Nov and 6-Nov-2026)', url: 'https://www.screener.in/company/BERGEPAINT/consolidated/' },
  icici: { t: 'ICICI Securities post-results rating (BUY, target ₹570, 6-Nov-2026), via Investing.com analyst table', url: 'https://www.investing.com/' },
};

// Q2FY27 actual vs our implied Q2 estimate. GAM's Q2 estimate is the path stated in the initiation
// (assumptions._revenueWhy / _marginWhy): revenue growth 'slightly ahead' of Q1's 12.0% -> +12.5% YoY on Q2FY26;
// EBITDA margin up YoY from the 12.5% of Q2FY26 as industrial price rises flow in -> 13.0%; other income, interest
// and depreciation at a quarter of FY27E (₹148 / 50 / 408 cr); tax 25%; EPS on 116.77 cr shares.
const est = { rev: 2827 * 1.125 };
est.ebitda = est.rev * 0.13; est.pbt = est.ebitda + 148 / 4 - 50 / 4 - 408 / 4; est.pat = est.pbt * 0.75; est.eps = est.pat / sh;
const act = { rev: 3200, ebitda: 371, oi: 40, dep: 109, int: 17, pbt: 285, pat: 217, eps: 1.86 };
const q1 = { rev: 3584, ebitda: 607, pbt: 543, pat: 405, eps: 3.47 };
const ly = { rev: 2827, ebitda: 352, pbt: 275, pat: 206, eps: 1.77 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue growth YoY (%)', a: pc(act.rev, ly.rev), e: 12.5, c: null, y: pc(2827, 2775), q: pc(3584, 3201), f: 'pct', pp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation (revenue +12.5% YoY, "slightly ahead" of Q1; EBITDA margin 13.0%, up on Q2FY26; other income, interest and depreciation at a quarter of FY27E; 25% tax). Consolidated, Screener basis (EBITDA = operating profit before other income). No pre-results consensus was found by the update date.',
  src: [SRC.res, SRC.call],
};

const ops = {
  // The page labels these columns "QoQ CC / YoY CC"; for Berger they are QoQ and YoY change in rupees (page gap reported).
  verticals: [
    ['Consolidated revenue', pc(act.rev, q1.rev), pc(act.rev, ly.rev)],
    ['Standalone revenue', null, 11.9],
    ['Decorative (value)', null, 10.0],
    ['Standalone volume', null, 3.0],
    ['Automotive coatings (~5-6% of sales)', null, 31.0],
  ],
  geos: [
    ['Consolidated EBITDA', pc(act.ebitda, q1.ebitda), pc(act.ebitda, ly.ebitda)],
    ['Standalone PBDIT', null, -4.4],
    ['Standalone PAT', null, -7.3],
    ['Consolidated PAT', pc(act.pat, q1.pat), pc(act.pat, ly.pat)],
    ['H1 consolidated revenue', null, pc(act.rev + q1.rev, 2827 + 3201)],
  ],
  kpis: [
    ['Standalone volume growth YoY (%)', '3.0', '8.4', 'H1 5.6%; later Diwali pushed festive demand into Q3; Berger cut rebates on price-sensitive putty, texture and enamel'],
    ['Decorative price growth (%)', '~8', '~5', 'Price/mix; decorative value +10% YoY'],
    ['Consolidated gross margin (%)', '39.3', '~40.9', 'H1 40.1%; down 2.5-3 pp YoY (industrial ~5.5 pp)'],
    ['Standalone gross margin (%)', '36.6', '~39.5', 'H1 38.1% vs normal 38-41% range'],
    ['Standalone EBITDA margin (%)', '10.8', '~17.6', 'H1 14.4% (consolidated also 14.4%); guided 15-17%'],
    ['Brand campaign spend (₹ cr)', '22', '–', 'Rang Banaa Rahe launch; PBDIT growth ~3% higher without it (standalone)'],
    ['Tinting machines added', '2,700', '2,100', 'H1 4,800; retail stores 2,000+'],
    ['Market share, top-6 listed (%)', '20.2', '20.3', 'MD: "no loss, no gain" in H1'],
    ['Industrial price recovery', '~90% by Nov', '–', 'Balance ~10% to be pushed through by December'],
    ['Inventory build (₹ cr)', '~400', '–', 'Planned for October festive sales, bought at peak raw-material prices'],
  ],
  src: [SRC.call, SRC.res],
};

const quotes = [
  ['Abhijit Roy, MD & CEO', 'The gross margins were impacted by double-digit raw material inflation, as has happened with the entire industry, liquidation of high-cost inventory, and delayed price increases in the industrial segment.', 'call'],
  ['Abhijit Roy, MD & CEO', 'We are quite confident that we will be quite close to that 15% to 17% band that we have indicated in the third quarter, and possibly also in the fourth quarter as well.', 'call'],
  ['Abhijit Roy, MD & CEO', 'October was the month when we had the highest sales growth in the last possibly 25, 30 months.', 'call'],
  ['Abhijit Roy, MD & CEO', 'We pulled back on a little bit of rebates on certain product categories, where we suffered a bit on sales. The top line, therefore, did not grow as much as we would have loved to grow.', 'call'],
  ['Abhijit Roy, MD & CEO', 'They were operating at 5% lower prices, now they are matched to the industry ... but they are rebating a little bit more. So that intensity of competition remains to that extent.', 'call'],
  ['Abhijit Roy, MD & CEO', 'We are hoping that we will be recovering almost 90% of the increase that we want at the end of November. We will have to push through till December to get the balance.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const epsChg = i => r1((ne[i] / oe[i] - 1) * 100);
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
    ['Revenue growth (%)', [12, 9, 10], F.sales.map((v, i) => r1((v / (i ? F.sales[i - 1] : 11880) - 1) * 100))],
    ['Decorative growth (%)', [12.5, 9, 10], [11.5, 9, 10]],
    ['Industrial growth (%)', [10, 9, 10], [14.3, 9, 10]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'BERGEPAINT', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Price carried the top line; raw materials and a brand launch took the margin. FY27E EPS cut 6%, HOLD retained',
  verdict: `Revenue in line, EBITDA ${Math.abs(Math.round(pc(act.ebitda, est.ebitda)))}% and PAT ${Math.abs(Math.round(pc(act.pat, est.pat)))}% below our path. We cut FY27E EPS by ${Math.abs(epsChg(0))}% and FY28-29E by ${Math.abs(epsChg(1))}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} the stock offers ${r1(V.upside)}% upside: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr, +13.2% YoY (standalone +11.9%), in line with our +12.5%, but it is all price: standalone volume grew only 3% (Q1: 8.4%) as Berger pulled back rebates on putty, texture and enamel, rain hit the East and the later Diwali pushed festive demand into Q3. Industrial grew at a high double-digit rate in volume and value; automotive +31%.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (Q2FY26 12.5%, our 13.0%): gross margin fell 2.5-3 pp YoY on double-digit raw-material inflation, high-cost inventory and late industrial price rises (industrial gross margin -5.5 pp), and the new Rang Banaa Rahe campaign cost ₹22 cr. PAT ₹${n0(act.pat)} cr (+5.2% YoY) was helped by subsidiaries and JVs.`,
    'Management expects margin "quite close to" the 15-17% band in Q3 and Q4: ~90% of the industrial price rise recovered by end-November, further decorative and industrial increases, softer crude, and October the best sales month in 25-30 months. Market share steady at ~20.2%; Birla Opus has matched list prices but rebates more.',
    `What changed: we cut FY27E EBITDA margin by ${Math.round((16.0 - F.ebitda[0] / F.sales[0] * 100) * 100)} bp to ${r1(F.ebitda[0] / F.sales[0] * 100)}% (H1 14.4%, H2 ~16%) and FY28-29E by 30 bp; revenue unchanged. The 37x Sep-28E P/E is unchanged; the stock fell 5.3% on 6-Nov to ₹${n0(M.price.last)}.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter answers one question from the initiation and raises another. Price is sticking: decorative realisation was up ~8% and industrial customers are accepting increases (90% of the needed rise by end-November). But volume has slowed sharply (3% after 8.4% in Q1), partly by choice (Berger cut rebates on price-sensitive products rather than chase low-margin volume) and partly timing (Diwali on 8-Nov-2026 vs 21-Oct-2025). The MD\'s "best October in 25-30 months" supports the timing argument; we keep FY27E revenue growth at 12% (H2 ~11.5% on a soft Q3FY26 base) and FY28-29E at 9-10%.',
    'Margin is where we were too high. We had expected Q2 margin to rise YoY; it fell 90 bp as inventory bought at peak raw-material prices flowed through and the brand campaign launched in the same quarter. H1 margin is 14.4%; to reach our old 16.0% for FY27 H2 would need ~17.6%, above the H2FY26 16.3%. We now assume H2 ~16% (management: "quite close to" 15-17%), giving FY27E 15.2%.',
    'Beyond FY27 we take 30 bp off margin (FY28E 15.7%, FY29E 15.9%): advertising is now a recurring burst (the MD plans another in 7-8 months), the challenger still rebates heavily, and Asian Paints\' new VAM plant lowers the leader\'s raw-material cost. Capex is unchanged at ₹700 cr in FY27E; the scale of the Panagarh plant will be reviewed against West Bengal\'s new incentive policy, which could lower it.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (37x P/E on Sep-28E EPS: Berger's 52x median forward P/E since 2021 less the ~30% paint-sector de-rating, set at initiation) and roll nothing forward; the quarter changes the earnings, not the evidence for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(V.upside)}% above the 6-Nov-2026 close of ₹${n0(M.price.last)}: HOLD. The stock fell 5.3% on 6-Nov from ₹505 on 5-Nov. We stay below the street: ICICI Securities rates the stock BUY with a ₹570 target (6-Nov); brokers use 40-50x forward P/E.`,
    scen: [['Bear', SC.bear.tp, '29x: price cuts outrun input deflation, share loss to challengers, margin ~14-15%'], ['Base', V.tp, '37x Sep-28E; margin 15.7-15.9%'], ['Bull', SC.bull.tp, '45x: volume back to 10%+, margin at the top of 15-17% as inputs ease']],
  },
  risks: [
    'Volume: if Q3 does not confirm the Diwali-timing argument, 3% volume growth points to share loss rather than a rebate choice.',
    'Raw materials: crude and solvent prices are volatile; inventory bought at peak prices (~₹400 cr build) delays the gross-margin recovery.',
    'Competition: Birla Opus and JSW rebate heavily; Asian Paints\' VAM backward integration could fund price cuts.',
    'Price give-backs after Diwali if crude stays soft would cut revenue growth below our 12% FY27E.',
    'Capex and execution at Panagarh and Khordha (size under review); higher A&P bursts.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results (BSE filing), the 5-Nov earnings call (transcript filed 6-Nov), a post-results broker rating of 6-Nov, and the 6-Nov closing price (Screener.in daily series). The investor presentation was not read; segment colour is as stated on the call. No pre-results consensus was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`BERGEPAINT Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${[0, 1, 2].map(epsChg)}`);

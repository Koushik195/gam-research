// Ather Energy Q2FY27 results update (dated 27-Oct-2026, the trading day after the 26-Oct-2026 results and call).
// Writes data/raw/ATHERENERG/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/ATHERENERG.json; old estimates are the initiation's, from history.json.
// The 27-Oct close (Rs1,674) is inserted into the price series by ATHERENERG.patch.js (Screener daily series).
// Usage: node src/model.js ATHERENERG && node tools/authoring/ATHERENERG.update-Q2FY27.js && node src/model.js ATHERENERG
// Do NOT run tools/authoring/ATHERENERG.js after this: it would rewrite the 30-Sep initiation text.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ATHERENERG', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ATHERENERG.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-27';
if (M.meta.asOf !== DATE) throw new Error(`ATHERENERG model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 27-Oct-2026 close). Results and the investor presentation were filed with NSE/BSE on
// 26-Oct-2026 (presentation filed 15:21 IST); the call was held the same evening (transcript filed 30-Oct: cite the call).
const SRC = {
  call: { t: 'Ather Energy Q2FY27 earnings call, 26-Oct-2026 (audio on atherenergy.com; transcript filed with NSE/BSE)', url: 'https://media.atherenergy.com/Earnings-Call-Q2-FY-2026-27.mp3' },
  ppt: { t: 'Ather Energy Q2FY27 investor presentation and KPIs, filed with NSE/BSE 26-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=e53cb3ae-2082-40f2-ba3b-8e4ff342075b.pdf' },
  inc: { t: 'Inc42, 27-Oct-2026 11:55 IST (HSBC and Nomura targets; Nomura and consensus Q2 EBITDA margin estimates)', url: 'https://inc42.com/buzz/ather-energy-shares-jump-8-after-hsbc-nomura-raise-price-targets/' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA before other income) and daily closes (26-Oct ₹1,575; 27-Oct ₹1,674)', url: 'https://www.screener.in/company/ATHERENERG/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the path stated in the initiation (assumptions.volume._why, _revPerUnitWhy,
// _marginWhy): Q2 ~100,000 wholesale units (Hosur at its ~35k a month ceiling), ~Rs150.5k revenue per unit (a full
// quarter of the June price rises), EBITDA margin "around breakeven to +1.5%" (midpoint 0.75%, Screener basis before
// other income). PAT = EBITDA + Q1 other income (Rs42.7 cr) - Q1 interest (Rs21.6 cr) - Q1 depreciation (Rs39.0 cr), no tax.
const est = { units: 100000, rpu: 150500 };
est.rev = est.units * est.rpu / 1e7; est.ebitda = est.rev * 0.0075; est.pat = est.ebitda + 42.7 - 21.6 - 39.0;
const act = { units: 93211, rev: 1464.24, ebitda: 11.46, oi: 62.71, pat: 1.26, agm: 24.0, coEbitda: 4.9 };
const q1 = { units: 83173, rev: 1216.92, ebitda: -33.28, oi: 42.73, pat: -51.09, agm: 22.4, coEbitda: 0.8 };
const py = { units: 65595, rev: 898.88, ebitda: -132.55, oi: 41.79, pat: -154.07, agm: 22.4, coEbitda: -9.6 };
const rpu = o => o.rev * 1e7 / o.units, mg = o => o.ebitda / o.rev * 100, nm = o => o.pat / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Wholesale volume (units)', a: act.units, e: est.units, c: null, y: py.units, q: q1.units, f: 'n0' },
    { k: 'Revenue per unit (₹)', a: rpu(act), e: est.rpu, c: null, y: rpu(py), q: rpu(q1), f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: py.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA before other income (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: null, q: null, f: 'n1', note: 'Q2FY26 ₹(133) cr; Q1FY27 ₹(33) cr' },
    { k: 'EBITDA margin (%)', a: mg(act), e: 0.75, c: -2.7, y: mg(py), q: mg(q1), f: 'pct', bp: true },
    { k: 'Adjusted gross margin (%)', a: act.agm, e: null, c: null, y: py.agm, q: q1.agm, f: 'pct', bp: true },
    { k: 'EBITDA margin, company basis (%)', a: act.coEbitda, e: null, c: null, y: py.coEbitda, q: q1.coEbitda, f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: 42.7, c: null, y: py.oi, q: q1.oi, f: 'n1' },
    { k: 'PAT (₹ cr)', a: act.pat, e: null, c: null, y: null, q: null, f: 'n1' },
    { k: 'PAT margin (%)', a: nm(act), e: est.pat / est.rev * 100, c: null, y: nm(py), q: nm(q1), f: 'pct', bp: true },
  ],
  note: `GAM est. = the quarterly path implied by the initiation (~100,000 units, ~₹150.5k per unit, EBITDA margin breakeven to +1.5%, midpoint 0.75%; PAT a loss of ~₹${Math.abs(Math.round(est.pat))} cr with Q1's other income, interest and depreciation). Consensus EBITDA margin −2.7% (Nomura −2.6%), as reported by Inc42. PAT: first profit (₹1.3 cr) after losses of ₹154 cr a year ago and ₹51 cr in Q1, so % changes are not meaningful; the PAT margin row compares. Adjusted gross margin and company-basis EBITDA (after other income, on total income) are the company's KPIs.`,
  src: [SRC.ppt, SRC.scr, SRC.inc],
};

// The page's two small tables are headed "Industry vertical" / "Geography" with "QoQ CC / YoY CC" columns (built for
// TCS); here they carry QoQ / YoY % growth of Ather's volume and demand metrics, and Ather registrations by region.
const ops = {
  verticals: [
    ['Wholesale volume', r1((act.units / q1.units - 1) * 100), r1((act.units / py.units - 1) * 100)],
    ['Registrations (Vahan + exports)', r1((92589 / 91635 - 1) * 100), 60.4],
    ['Production (SIAM)', null, 45],
    ['Revenue per unit', r1((rpu(act) / rpu(q1) - 1) * 100), r1((rpu(act) / rpu(py) - 1) * 100)],
    ['Revenue from operations', r1((act.rev / q1.rev - 1) * 100), r1((act.rev / py.rev - 1) * 100)],
    ['Enquiries (10 lakh)', null, 109],
    ['Pre-orders (1.8 lakh)', null, 108],
  ],
  geos: [
    ['Ather registrations: Rest of India', null, 90],
    ['Ather registrations: Middle India', null, 65],
    ['Ather registrations: South India', null, 49],
    ['Industry E2W registrations (6.0 lakh)', null, 82],
  ],
  kpis: [
    ['Wholesale units', n0(act.units), n0(q1.units), '+42% YoY; Hosur averaged 33k a month (Q1: 28k)'],
    ['Revenue per unit (₹)', n0(rpu(act)), n0(rpu(q1)), 'Average ex-showroom price ₹164k vs ₹150k in Q4FY26'],
    ['Adjusted gross margin (%)', '24.0', '22.4', '+5.3 pt structural and +2.7 pt temporary vs Q4FY26, less 9.4 pt commodities'],
    ['EBITDA margin, Screener basis (%)', '0.8', '(2.7)', 'First positive quarter before other income'],
    ['AtherStack Pro attach (%)', '94', '94', 'Early Konarc attach "as strong as Rizta"'],
    ['Non-vehicle revenue (% of total)', '15', '14', 'Over half AtherStack Pro (80-90% gross margin)'],
    ['E2W market share, Vahan (%)', '15.1', '16-17', '17.2% in Q2FY26: supply-limited while the industry grew 82%'],
    ['Installed capacity (units a year)', '11.4 lakh by Q2FY28', '9.2 lakh', 'Hosur +6k a month in Q3; AURIC Phase 1 +12k a month; ₹122 cr'],
    ['Konarc units sold by end-Q2', '<10,000', '–', 'One month of sales (Sep); entry SR1 by Q4, Konarc Z later'],
    ['Working capital (days)', '(36)', '–', 'Suppliers and customer advances fund the business'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Tarun Mehta, CEO', 'On current demand trajectory from the current stores, our team\'s internal estimate is that we have roughly about 20,000 units per month of unrealized retail that we are not tapping into yet.', 'call'],
  ['Tarun Mehta, CEO', 'AURIC Phase 1, an incremental 12,000 units per month incremental capacity ... taking our total installed capacity up from 9.2 lakh units ... to 11.4 lakh units by Q2 FY28.', 'call'],
  ['Tarun Mehta, CEO', 'Phase 1, the base capacity of 42,000 units will certainly take 2 quarters to ramp up.', 'call'],
  ['Tarun Mehta, CEO', 'Commodity inflation has come much worse than we would have liked, at a 9.4% hit to gross margins overall.', 'call'],
  ['Tarun Mehta, CEO', 'So overall a 5.3% improvement from -- compared to Q4 FY26, out of which 2.7% is a more temporary lever that we will -- that we can choose to activate if we enjoy this supply-demand mismatch.', 'call'],
  ['Tarun Mehta, CEO', 'No, we are not taking any more price hikes in Q3.', 'call'],
  ['Tarun Mehta, CEO', 'I would not be surprised if a like-to-like version of Konarc is 6%, 7% better in gross margins to Rizta in the long-term.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count (fully diluted).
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
    ['Wholesale volume (\'000 units)', [430, 700, 860], F.volume.map(v => Math.round(v / 1000))],
    ['Revenue per unit (₹\'000)', [145.6, 134.9, 135.4], F.revPerUnit.map(v => r1(v > 10000 ? v / 1000 : v))],
    ['Capex (₹ cr)', [1000, 600, 900], F.capex],
  ],
};

const evs = V.blend.methods.find(m => m.key === 'evs'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = Math.round(V.upside);
const out = {
  symbol: 'ATHERENERG', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-26', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'First profit, and capacity to 11.4 lakh: we raise FY28-29E and the target 13%, but the stock has run past even our bull case. SELL',
  verdict: `A margin beat on a volume miss: EBITDA turned positive (0.8% vs consensus −2.7%) as price and mix offset a 9.4 pt commodity hit. We raise FY28-29E revenue 11-15% and the target to ₹${n0(V.tp)} (from ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} that is ${Math.abs(up)}% downside, and our ₹${n0(SC.bull.tp)} bull case is below the price too: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+63% YoY, +20% QoQ), 3% below our path: volume 93,211 (+42% YoY) was 7% short of our ~100k as Hosur averaged 33k a month, but revenue per unit of ₹${n0(rpu(act))} (+14.6% YoY) beat our ₹150.5k on price rises, SKU management and 94% AtherStack Pro attach.`,
    `EBITDA turned positive before other income (₹11 cr, 0.8%; consensus −2.7%) and PAT reached ₹1.3 cr, the first profit. Adjusted gross margin 24.0% (+160 bp QoQ) despite a 9.4 pt commodity hit; management calls 2.7 pt of the gain temporary (SKU management while supply is short).`,
    'Demand is far ahead of supply: pre-orders 1.8 lakh (+108% YoY), enquiries 10 lakh, ~20k a month of unrealised retail (management). Market share slipped to 15.1% (17.2% a year ago) because Ather cannot make enough. The board approved ₹122 cr to lift capacity to 11.4 lakh a year by Q2FY28 (from 9.2 lakh).',
    `What changed: FY27E volume trimmed to 416k (from 430k) on the AURIC ramp, FY28-29E raised to 750k / 950k (from 700k / 860k) on the extra capacity; higher revenue per unit and margins (FY28E 4.5%, FY29E 7.0%). Target +13% to ₹${n0(V.tp)} on the unchanged 3.5x Sep-28E EV/Sales; the stock rose 21% in two sessions.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter answers the initiation\'s first question, whether operating leverage would carry Ather to breakeven, earlier than we expected: EBITDA before other income was positive in Q2 rather than "around breakeven" in Q2-Q3. It came from price (ex-showroom ASP ₹164k vs ₹150k two quarters ago) more than volume, and management is explicit that 2.7 pt of the 5.3 pt gross-margin gain since Q4FY26 is a lever it will give back once capacity catches up with demand. Commodities (aluminium, copper, plastics, memory) are still a 9.4 pt headwind and no price rise is planned for Q3.',
    'The bigger change is capacity. With Hosur +6k a month this quarter and AURIC Phase 1 enlarged by 12k a month, installed capacity reaches 11.4 lakh a year by Q2FY28. We now model 750k units in FY28E (~66% average use of the capacity in the year as AURIC ramps over two quarters) and 950k in FY29E (~83%), and lift revenue per unit as Konarc is being launched mid variants first. FY27E is a little lower: the 7k Q2 shortfall and a slower AURIC start (trial production in Q3, full installation in Q4). The FY27E EBITDA, PAT and EPS changes are against a loss: the loss narrows from ₹${Math.abs(Math.round(old.pat[0]))} cr to ₹${Math.abs(Math.round(F.pat[0]))} cr, which the % column shows with a minus sign.',
    `Valuation, not the business, is our problem. At ₹${n0(M.price.last)} the stock trades on ~5.3x Sep-28E EV/Sales and ~${Math.round((M.price.last * sh - 4400) / F.ebitda[2])}x FY29E EBITDA on our raised numbers. We keep the 3.5x multiple derived at initiation (Ather's own forward EV/Sales history adjusted for the auto sector): one quarter of breakeven does not, in our view, justify paying for FY30+ margins today, and the gross-margin gain is partly temporary. Post-results targets from HSBC (₹1,800) and Nomura (₹2,070) sit above the price; ours is well below both.`,
  ],
  valuation: {
    rows: [
      ['EV/Sales (primary)', `${evs.mult}x Sep-28E revenue ₹${n0(evs.metric)} cr, plus net cash`, Math.round(evs.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x FY29E EBITDA ₹${n0(ev.metric)} cr`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (3.5x Sep-28E EV/Sales, as at initiation); the target rises 13% to ₹${n0(V.tp)} because Sep-28E revenue rises ~13%. It is ${Math.abs(up)}% below the 27-Oct-2026 close of ₹${n0(M.price.last)}. The stock rose 14% on results day (₹1,380 on 23-Oct to ₹1,575) and another 6% on 27-Oct. The cross-checks are lower still: FY29E profits at the auto-OEM median 14x EBITDA are worth ₹${n0(ev.value)}, and our DCF ₹${n0(dcf.value)}.`,
    scen: [['Bear', SC.bear.tp, '3x: incumbents out-price Ather, AURIC slips, margin ~3 pt lower'], ['Base', V.tp, '3.5x Sep-28E EV/Sales'], ['Bull', SC.bull.tp, '4x: volume ~8 pt a year faster, margin ~2 pt higher, 15% long-run margin']],
  },
  risks: [
    'Upside risk to our SELL: AURIC ramps faster than two quarters and the 11.4 lakh capacity fills by FY29E; the market keeps paying growth multiples (5x+ EV/Sales) for e-2W leaders.',
    'Margin: commodities ease and the 2.7 pt "temporary" lever proves durable, or Konarc\'s 6-7 pt gross-margin advantage over Rizta arrives early.',
    'Downside: commodity costs (aluminium, copper, memory) stay high with no price rises planned; the temporary margin lever reverses as supply catches up.',
    'Competition from TVS, Bajaj and Hero (Vida) as their supply grows; Konarc cannibalises Rizta; PM E-DRIVE subsidy ends after Mar-2028.',
    'Execution: AURIC trial production in Q3, full installation in Q4FY27; network expansion restarts from Q4 after a pause (<50 stores added in H1).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 27-Oct-2026: the 26-Oct-2026 results, investor presentation and KPIs, the 26-Oct earnings call, results-day broker news, and the 27-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ATHERENERG Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} vs act ${act.rev}, est PAT ${r1(est.pat)} vs act ${act.pat}`);

// Ambuja Cements Q2FY27 results update (dated 30-Oct-2026, the trading day after the 29-Oct-2026 results and call).
// Writes data/raw/AMBUJACEM/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/AMBUJACEM.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js AMBUJACEM && node tools/authoring/AMBUJACEM.update-Q2FY27.js && node src/model.js AMBUJACEM
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AMBUJACEM', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AMBUJACEM.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-30';
if (M.meta.asOf !== DATE) throw new Error(`AMBUJACEM model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by 30-Oct-2026).
const SRC = {
  ppt: { t: 'Ambuja Cements Q2FY27 investor presentation, 29-Oct-2026 (filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=f917e061-b46b-46c7-9a81-3a538997acdb.pdf' },
  call: { t: 'Ambuja Cements Q2FY27 earnings call, 29-Oct-2026 (transcript later filed with BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=acb4e2c5-851b-4dd7-a1d8-eb2c6e958f78.pdf' },
  pl: { t: 'PL Capital, Ambuja Cement Q2FY27 result update, 29-Oct-2026 (BUY, TP ₹474 from ₹498; EBITDA/t estimate ₹792)', url: 'https://www.plindia.com/pl-research/ambuja-cement-acem-in-q2fy27-result-update-no-respite-in-q2-h2-to-be-better-on-a-weak-base-buy/' },
  axis: { t: 'Axis Securities, Ambuja Cements Q2FY27 note, 30-Oct-2026 (BUY, TP ₹425), via InvestmentGuruIndia', url: 'https://investmentguruindia.com/newsdetail/buy-ambuja-cements-ltd-india-ltd-for-target-rs-425-by-axis-direct189707' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit) and price series', url: 'https://www.screener.in/company/AMBUJACEM/consolidated/' },
};

// GAM's implied Q2 estimate = the path in the initiation (assumptions cementBuild): FY27E 76.5 MT, revenue/t ₹5,560,
// EBITDA/t ₹850. Q1FY27 was 17.1 MT at ₹929/t, so Q2-Q4 needed 59.4 MT (+7.4% on Q2-Q4 FY26's 55.3 MT) at
// (850 x 76.5 - 929 x 17.1) / 59.4 = ₹827/t. Q2 = 16.6 MT x 1.074. PAT = EBITDA + a quarter of FY27E other income (₹550 cr)
// less a quarter of FY27E depreciation (~₹3,450 cr) and finance cost (₹230 cr), x (1 - 32%) for tax and minorities.
const est = { vol: 16.6 * (59.4 / 55.3) };
est.ept = (850 * 76.5 - 929 * 17.1) / 59.4;
est.rev = est.vol * 5560 / 10; est.ebitda = est.vol * est.ept / 10;
est.pat = (est.ebitda + 550 / 4 - 3450 / 4 - 230 / 4) * 0.68; est.eps = est.pat / 248.48;
const act = { vol: 16.5, rev: 9197, ebitda: 1271, pat: 236, patN: 300, eps: 0.78 };
const q1 = { vol: 17.1, rev: 9500, ebitda: 1589, pat: 660, patN: 595, eps: 2.32 };
const ly = { vol: 16.6, rev: 9175, ebitda: 1762, pat: 2336, patN: 652, eps: 7.18 };
const ept = o => o.ebitda / o.vol * 10, mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'PL Capital est.', 'Var. vs PL', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Sales volume (MT)', a: act.vol, e: est.vol, c: null, y: ly.vol, q: q1.vol, f: 'n1' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'EBITDA per tonne (₹)', a: ept(act), e: est.ept, c: 792, y: ept(ly), q: ept(q1), f: 'n0', note: 'PL Capital estimate (its basis: ₹761 actual)' },
    { k: 'PAT to owners, normalised (₹ cr)', a: act.patN, e: est.pat, c: null, y: ly.patN, q: q1.patN, f: 'n0' },
    { k: 'PAT to owners, reported (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, reported (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: after Q1 (17.1 MT, ₹929/t), FY27E of 76.5 MT and ₹850/t needed Q2-Q4 volume +7.4% YoY at ₹${n0(est.ept)}/t, revenue/t ₹5,560, and a quarter of FY27E other income, depreciation and finance cost, taxed (incl. minorities) at 32%. No consensus poll found; the PL Capital estimate is the only pre-results figure on file. Normalised PAT excludes the ₹85 cr voluntary severance charge and other one-offs (company reconciliation); Q2FY26 reported PAT included a ₹1,697 cr deferred-tax credit.`,
  src: [SRC.ppt, SRC.scr, SRC.pl],
};

// Ops: the page's two small tables are labelled for IT services ("Industry vertical"/"Geography", "QoQ CC"/"YoY CC");
// for a cement company they carry volume/price lines (QoQ %, YoY %) and regional trade-volume growth (YoY %).
const ops = {
  verticals: [['Cement sales volume', r1((16.5 / 17.1 - 1) * 100), r1((16.5 / 16.6 - 1) * 100)], ['Trade volume', null, 8.6], ['Cement NSP (₹/bag)', r1((255 / 257 - 1) * 100), r1((255 / 258 - 1) * 100)], ['Cement cost (₹/t)', r1((4410 / 4241 - 1) * 100), r1((4410 / 4155 - 1) * 100)], ['Ready-mix concrete volume', null, 19.0], ['Revenue', r1((9197 / 9500 - 1) * 100), r1((9197 / 9175 - 1) * 100)]],
  geos: [['West (trade volume)', null, 14], ['North (trade volume)', null, 13], ['South (trade volume)', null, 13], ['Central (trade volume)', null, 9], ['East (trade volume)', null, 0]],
  kpis: [
    ['EBITDA per tonne (₹)', '770', '931', '₹998 before ~₹228/t of fuel, diesel and packaging costs from the West Asia conflict'],
    ['Cement cost (₹/t)', '4,410', '4,241', '₹4,182 normalised; FY27 target ₹4,250 and FY28 ₹4,000 reiterated'],
    ['Kiln fuel (₹ per 000 kcal)', '1.87', '1.66', 'Spot imported fuel ₹2.80-2.85 (CFO); more domestic coal'],
    ['Trade share (%)', '74', '78', '+6 pp YoY; premium 37% of trade sales'],
    ['Blended cement share (%)', '82', '–', 'From 77% a year ago'],
    ['Green power share (%)', '61', '–', 'Net power cost ₹4.8/unit (Q1: 4.3)'],
    ['Capacity (MTPA)', '113.5', '108.9', '+4.6 MTPA commissioned; 2.4 MTPA Warisaliganj in H2'],
    ['Capacity utilisation (%)', '~61-62', '–', 'CFO aims at ~75% by FY27 exit'],
    ['Cash and equivalents (₹ cr)', '1,070', '–', 'Mar-26: 1,770; H1 capex ₹2,963 cr, dividend ₹569 cr'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Vinod Bahety, CEO', 'The total cost stood at INR4,410 per metric ton. However, if I exclude the impact of geopolitical conflict, it comes to around INR4,182 per ton on a normalized basis ... we are on track to achieve our FY27 cost target of INR4,250 per metric ton.', 'call'],
  ['Vinod Bahety, CEO', 'Price has sustained at INR255 per bag in otherwise a leaner monsoon quarter. Meanwhile, we have seen a good traction this month where we already have realized INR10 per bag.', 'call'],
  ['Vinod Bahety, CEO', 'If you now see the shift which has happened in Q2, trade is positive 8% and B2B still say negative ... in Q3 and Q4, both of them will start becoming positive and therefore, the overall volume growth will be positive.', 'call'],
  ['Vinod Bahety, CEO', 'It will be higher single [digit], if not double digit. But although the effort will be to move above the double digit, but as of now, higher single digit will be what we will be looking at.', 'call'],
  ['Vinod Bahety, CEO', 'Closer to INR14,500 crores will be what we require for this 30 million tons ... So around INR6,000 and INR7,000 this year and INR7,000 each next 2 years.', 'call'],
  ['Vinod Bahety, CEO', 'The imported one is almost at INR2.80 to INR2.85 per 1000 kilocalories.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OLDB = { vol: [76.5, 82.6, 88.4], nsr: [5560, 5670, 5780], ept: [850, 1000, 1060] }, cb = A.cementBuild;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Sales volume (MT)', OLDB.vol, cb.volume],
    ['Revenue per tonne (₹)', OLDB.nsr, cb.nsr],
    ['EBITDA per tonne (₹)', OLDB.ept, cb.ebitdaPerTonne],
  ],
};

const ev = V.blend.methods.find(m => m.key === 'sotp'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const parts = V.sotp.parts, op = parts[0];
const chg = (a, b) => Math.round((a / b - 1) * 100);
const out = {
  symbol: 'AMBUJACEM', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-29', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Fuel shock takes EBITDA/t to ₹770; trade mix and cost plan intact. Estimates cut, TP ₹${n0(V.tp)}, HOLD`,
  verdict: `A miss: volume 7% and EBITDA 14% below our path as fuel, diesel and packaging costs (~₹228/t) hit a soft monsoon quarter. We cut FY27-29E EBITDA by ${Math.abs(chg(F.ebitda[0], old.ebitda[0]))}-${Math.abs(chg(F.ebitda[1], old.ebitda[1]))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the upside is ${r1(V.upside)}%, a whisker below the BUY line: HOLD.`,
  takeaways: [
    `Volume 16.5 MT (-1% YoY, -3% QoQ) against our 17.8 MT: trade +8.6% YoY (share 74%) but non-trade still being cut, and planned kiln shutdowns. Revenue ₹${n0(act.rev)} cr was flat YoY and 7% below our path; cement NSP ₹255/bag (-1% YoY).`,
    `EBITDA ₹${n0(act.ebitda)} cr (-28% YoY), ₹770/t against our ₹${n0(est.ept)}/t and PL Capital's ₹792/t. The company puts the West Asia fuel and logistics hit at ₹376 cr (~₹228/t); before it, EBITDA/t was ₹998. Normalised PAT ₹300 cr (reported ₹236 cr after a severance charge) vs our ₹${n0(est.pat)} cr.`,
    'The cost plan is reiterated (₹4,250/t for FY27, ₹4,000/t for FY28) and Ambuja took ~₹10/bag in October; but spot imported fuel is ₹2.80-2.85 per 000 kcal against the Q2 blend of ₹1.87, so H2 relief depends on domestic coal and further price hikes.',
    `What changed: a second wave of 29.7 MTPA (₹14,500 cr; 149 MTPA by FY29) lifts capex to ~₹7,000 cr a year, and H2 volume guidance is "higher single digit". We cut FY27E volume to 75.0 MT and EBITDA/t to ₹${cb.ebitdaPerTonne[0]} / ${cb.ebitdaPerTonne[1]} / ${cb.ebitdaPerTonne[2]} (FY27-29E); the 13.5x EV/EBITDA multiple is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that Ambuja would trade volume for value (trade mix, cost-out) while the acquired plants are fixed, and that FY27 would be a trough year for EBITDA/t. Q2 confirms the direction (trade +8.6%, blended cement 82%, normalised cost ₹4,182/t, below Q1) but the trough is deeper and longer: the fuel shock we expected to peak in Q2 now has spot imported fuel 30% above the Q2 blend.',
    `Volumes: H1 is 33.6 MT (-4%). Management now says H2 growth will be "higher single digit", with both trade and non-trade positive. We model +7% for H2 (41.4 MT), FY27E 75.0 MT (was 76.5), and +8% a year in FY28-29E (81.0 / 87.5 MT) as Bathinda, Jodhpur, Warisaliganj and then the second-wave units ramp; utilisation was only ~61-62% in Q2.`,
    `Margins: we now model H2 EBITDA/t ~₹820 (H2FY26: ₹726), FY27E ₹${cb.ebitdaPerTonne[0]} (was 850), FY28E ₹${cb.ebitdaPerTonne[1]} (was 1,000) and FY29E ₹${cb.ebitdaPerTonne[2]} (was 1,060): the ₹4,000/t FY28 cost target stands, but we assume less of it stays in margin while fuel is high. Revenue/t edges up to ₹5,590 on the October hike. Capex rises to ₹6,750 / 7,000 / 7,000 cr (FY27-29E), and other income falls with cash (₹1,070 cr at Sep-26). EPS falls ${Math.abs(chg(ne[0], oe[0]))}% / ${Math.abs(chg(ne[1], oe[1]))}% / ${Math.abs(chg(ne[2], oe[2]))}% (FY27-29E).`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${op.mult}x Sep-28E EBITDA ₹${n0(op.metric)} cr, less net debt and minorities (ACC, Orient) at book`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.wacc)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (13.5x EV/EBITDA on Sep-28E, from Ambuja's own forward median of 17.7x times the cement sector's de-rating; minorities at book): one month on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(V.upside)}% above the 30-Oct-2026 close of ₹${n0(M.price.last)}, so HOLD stands by the house rule (BUY needs 15%); a price of ₹347 or less would tip it to BUY. The stock had closed at ₹358.9 on 23-Oct. The re-run of our multiple derivation on the new estimates moves the bear multiple to 11.5x (was 11x; 25th percentile of own forward EV/EBITDA × sector move); base and bull are unchanged. Post-results the street is higher: Axis ₹425 (BUY), PL Capital ₹474 (BUY, 15x).`,
    scen: [['Bear', SC.bear.tp, `${A.valuation.parts[0].multiple.bear}x: new capacity meets slow demand, savings competed away, EBITDA/t ~₹800-860`], ['Base', V.tp, '13.5x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, `${A.valuation.parts[0].multiple.bull}x: cost plan lands, prices hold, ~8% volume growth`]],
  },
  risks: [
    'Fuel: spot imported fuel ₹2.80-2.85 per 000 kcal vs a ₹1.87 Q2 blend; coal availability; diesel +25-30% in six months.',
    'Price discipline: ~100 MTPA of industry grinding capacity over FY27-28; Ambuja\'s own 29.7 MTPA second wave.',
    'Execution of the ₹4,250/t (FY27) and ₹4,000/t (FY28) cost targets; ramp-up of the acquired Sanghi and Penna plants.',
    'Capital allocation: capex ~₹7,000 cr a year with cash already down to ₹1,070 cr; group governance.',
    'Upside risk: faster price hikes (₹10/bag already in October), H2 volume above "higher single digit", EPS-accretive ACC/Orient mergers (expected in FY27).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 30-Oct-2026: the 29-Oct-2026 results, investor presentation and earnings call, broker notes dated 29-30 Oct-2026, and the 30-Oct close (Screener.in price series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`AMBUJACEM Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} vs act ${act.ebitda}; est PAT ${Math.round(est.pat)} vs norm ${act.patN}`);

// ABSLAMC Q2FY27 results update (dated 22-Oct-2026, the trading day after the 21-Oct-2026 results and call).
// Writes data/raw/ABSLAMC/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/ABSLAMC.json; old estimates are the initiation's (history.json events[0]).
// Usage: node src/model.js ABSLAMC && node tools/authoring/ABSLAMC.update-Q2FY27.js && node src/model.js ABSLAMC
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ABSLAMC', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ABSLAMC.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-22';
if (M.meta.asOf !== DATE) throw new Error(`ABSLAMC model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 22-Oct-2026 close). The call was held on 21-Oct-2026; its transcript was filed on 27-Oct-2026
// and is cited for the call date only.
const SRC = {
  deck: { t: 'ABSLAMC Q2FY27 investor presentation and press release, filed with BSE/NSE 21-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/e67d19ab-d5fc-4d89-8286-4f650fc10189.pdf' },
  call: { t: 'ABSLAMC Q2FY27 earnings call, 21-Oct-2026 (hosted by Motilal Oswal; transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=873ca612-441e-4971-a638-c264005e3f8a.pdf' },
  news: { t: '5paisa, results-day report (profit −8.4% YoY; 22-Oct close ₹904.15, −4.87%)', url: 'https://www.5paisa.com/blog/aditya-birla-sun-life-amc-q2-profit-falls-qaaum-rises' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = revenue from operations less employee, fee/commission and other expenses) and daily prices', url: 'https://www.screener.in/company/ABSLAMC/consolidated/' },
};

// GAM's Q2 estimate = the path stated in the initiation (assumptions.revenueBuild._why, _marginWhy, _treasuryWhy):
// MF QAAUM +2.5% QoQ on Q1's Rs4,277 bn, revenue yield 43.0 bps (annualised), opex at the guided run-rate
// (employees Rs116 cr, other Rs77.5 cr, fee/commission Rs16.5 cr a quarter = FY27E Rs841 cr / 4), treasury income ~Rs70 cr,
// depreciation ~Rs13 cr (FY27E ~Rs52 cr / 4), lease interest ~Rs1.25 cr, tax 25%. EPS on 28.9 cr shares.
const est = { aum: 4277 * 1.025 };
est.rev = est.aum * 100 * 0.0043 / 4; est.opex = 116 + 77.5 + 16.5; est.ebitda = est.rev - est.opex; est.oi = 70;
est.pbt = est.ebitda + est.oi - 13 - 1.25; est.pat = est.pbt * 0.75; est.eps = est.pat / 28.9;
const yld = o => o.rev * 4 / (o.aum * 100) * 1e4; // annualised bps on MF QAAUM
const act = { aum: 4418, rev: 483.8, opex: 215.7, ebitda: 268.1, oi: 42.4, pbt: 296.2, pat: 221.0, eps: 7.64 };
const q1 = { aum: 4277, rev: 463.0, opex: 205.3, ebitda: 257.7, oi: 162.4, pbt: 406.1, pat: 309.5, eps: 10.70 };
const q2fy26 = { aum: 4252, rev: 461.3, opex: 178.9, ebitda: 282.4, oi: 45.2, pbt: 315.6, pat: 241.3, eps: 8.36 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'MF QAAUM (₹ bn)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Revenue yield (bps, annualised)', a: yld(act), e: 43.0, c: null, y: yld(q2fy26), q: yld(q1), f: 'n1' },
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Operating expenses (₹ cr; GAM est. 210)', a: act.opex, e: null, c: null, y: q2fy26.opex, q: q1.opex, f: 'n0', note: 'Higher = worse' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Treasury / other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: MF QAAUM +2.5% QoQ, yield 43.0 bps, opex ₹210 cr (guided run-rate: employees ₹116 cr, other ₹77.5 cr, fees ₹16.5 cr), treasury income ~₹70 cr, 25% tax. Yield variance in % of the yield. Operating expenses ran 2.7% above our ₹210 cr (no tag: higher is worse). No pre-results consensus was found in public sources.',
  src: [SRC.deck, SRC.scr],
};

// The page's two small tables carry fixed "vertical / geography, QoQ CC / YoY CC" headings (TCS pilot); for an AMC they
// hold ABSL's and the industry's QAAUM by asset class, QoQ / YoY growth in reported rupees (deck pp.6, 11-12).
const ops = {
  verticals: [['ABSL equity MF (₹2,092 bn)', 5.3, 8.7], ['ABSL debt MF incl. ETF (₹1,505 bn)', -5.2, -11.2], ['ABSL liquid (₹821 bn)', 16.8, 28.9], ['ABSL passive (₹399 bn)', null, 10.0], ['ABSL total MF (₹4,418 bn)', 3.3, 3.9]],
  geos: [['Industry equity (₹53,420 bn)', 6.6, 15.2], ['Industry debt (₹13,316 bn)', -2.6, -8.9], ['Industry liquid (₹8,692 bn)', 9.5, 26.5], ['Industry ETF (₹11,781 bn)', 3.2, 26.9], ['Industry total (₹87,209 bn)', 4.9, 13.1]],
  kpis: [
    ['Left: ABSL / right: industry QAAUM by asset class', 'QoQ', 'YoY', 'Growth in ₹ (not constant currency); table headings are the page template\'s'],
    ['MF QAAUM share of industry (%)', '5.07', '5.14', `Q2FY26 5.51%; share lost again as ABSL grew 3.9% YoY vs the industry's 13.1%`],
    ['Equity QAAUM share (%)', '3.92', '3.96', 'Equity mix 47.4% (Q1 46.5%)'],
    ['Individual MAAUM (₹ bn, Sep / Jun)', '2,177', '2,106', '+5% YoY; 50% of MF AUM vs 61% for the industry'],
    ['B-30 MAAUM (₹ bn)', '780', '743', '17.9% of MF AUM'],
    ['Monthly SIP flow (₹ bn, Sep / Jun)', '10.94', '10.85', '4.17 mn contributing accounts (4.03 mn); SIP AUM ~₹86,000 cr'],
    ['New SIP registrations (000)', '705', '547', 'Q2FY26: 582'],
    ['PMS/AIF QAAUM incl. mandates (₹ bn)', '6,576', '–', 'EPFO/ESIC mandate ₹6,528 bn; expense-neutral, no profit (CFO)'],
    ['Alternates share of gross revenue (%)', '7.4', '7.1', 'Net of costs 4.3% (4.0%), CFO'],
    ['Employee cost (₹ cr)', '126', '116', 'ESOP ₹12-13 cr a quarter; FY27-28 ESOP ₹55-60 cr a year plus ₹14-15 cr new scheme'],
    ['Treasury book (₹ cr)', '~2,890', '–', '17-18% equity schemes, the rest debt funds and bonds (CFO)'],
  ],
  src: [SRC.deck, SRC.call],
};

const quotes = [
  ['Pradeep Sharma, CFO', 'For this quarter around 12 crores to 13 crores is the ESOP cost ... For coming quarters, I think the number should be in the similar range of Q2.', 'call'],
  ['Pradeep Sharma, CFO', 'The scheme which has been launched yesterday, that may have impact of around 14 crores to 15 crores per annum ... earlier schemes ... the yearly impact would be between 55 crores to 60 crores in coming 2 years.', 'call'],
  ['Pradeep Sharma, CFO', 'As far as yields are concerned, equity, it is in the similar range of 63, 64 basis points. Debt is around 24 to 25 basis points ... Liquid ... 12 to 13 basis points, and ETF around 8 basis points.', 'call'],
  ['Pradeep Sharma, CFO, on the EPFO and ESIC mandates', 'This yield are actually expense-neutral.', 'call'],
  ['A Balasubramanian, MD & CEO', 'In terms of Flexi Cap ... It has now reached almost about 4.5% to 4.8% kind of a number [of net flows], where the same number would have been lower in the previous quarter.', 'call'],
  ['A Balasubramanian, MD & CEO', 'Any incremental growth that comes in, is not going to come at the cost of my profit margins.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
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
    ['MF average AUM growth (%)', [6, 12, 12], [4, 12, 12]],
    ['Revenue yield (bps)', [43.0, 42.2, 41.4], [43.5, 42.8, 42.0]],
    ['Treasury and other income (₹ cr)', [365, 303, 323], F.otherIncome.map(r1)],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const ch = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'ABSLAMC', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-21', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Fees beat, but costs and treasury drag; share loss continues. EPS cut 2-7%, SELL retained',
  verdict: `Revenue beat on a richer mix; PAT 7% below our path on ESOP-heavy costs and weak treasury income. We cut FY27-29E EPS by ${Math.abs(ch(0))}% / ${Math.abs(ch(1))}% / ${Math.abs(ch(2))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} it is ${Math.abs(Math.round(V.upside))}% below the stock: SELL.`,
  takeaways: [
    `Fee revenue ₹${n0(act.rev)} cr (+4.9% YoY, +4.5% QoQ), 2.7% above our path: MF QAAUM ₹4,418 bn (+3.3% QoQ) and the yield rose to ${r1(yld(act))} bps on a richer mix (equity QAAUM +9% YoY, liquid +29%; alternates 7.4% of gross revenue).`,
    `Costs ran ahead: opex ₹${n0(act.opex)} cr (+21% YoY) as employee cost jumped 33% YoY (ESOP ₹12-13 cr a quarter, a write-back in the base). EBITDA margin ${r1(mg(act))}% (Q2FY26 ${r1(mg(q2fy26))}%). Treasury income fell to ₹${n0(act.oi)} cr (Q1 ₹162 cr) as bond yields rose. PAT ₹${n0(act.pat)} cr, −8% YoY.`,
    'Share loss has not stopped: MF QAAUM +3.9% YoY against the industry\'s +13.1%, share 5.07% (5.51% a year ago). Flagship-fund flows and bank recommendation lists are improving (CEO), but not yet in the AUM.',
    'The ₹6,528 bn EPFO/ESIC mandate lifts headline AUM to ₹11,056 bn (+140%) but is expense-neutral: no profit. We cut FY27E AUM growth to 4%, raise yields, lift opex for ESOPs and cut treasury income; the 20x Sep-28E P/E is unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms both halves of the initiation thesis. The business is healthy (better fund performance, a rising equity mix and yield) but ABSL is still losing share: the industry grew 13% YoY, ABSL 4%. Management\'s evidence of a turn (Flexi Cap net-flow share of 4.5-4.8% against a ~3.5% AUM share, retention of 25-30% of redemptions, more bank recommendation lists) is promising but anecdotal; we want to see it in QAAUM share before paying for it.',
    `Costs are the change. Employee cost is now ₹126 cr a quarter and the CFO guides to that level plus inflation; ESOP charges total ₹70-75 cr a year in FY27-28 with the new scheme, and brand spend is rising. We now model FY27E opex of ~₹863 cr (was ₹841 cr) and an EBITDA margin of ${r1(F.ebitda[0] / F.sales[0] * 100)}% (was 56.8%), with 55.8% / 56.2% in FY28-29E. Higher yields (43.5 / 42.8 / 42.0 bps) offset slower FY27E AUM growth (4%, was 6%), so revenue moves little; treasury income for FY27E falls to ~₹305 cr (was ₹365 cr) after a weak Q2.`,
    'The EPFO and ESIC mandates are a credibility win (and may help win privately managed PF money), but the CFO calls them expense-neutral, so they add AUM, not earnings. We leave them out of our numbers.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, plus treasury`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (20x P/E on Sep-28E EPS, derived at initiation from ABSLAMC's own forward-P/E history since listing and the AMC set's re-rating); the quarter does not change that evidence. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 22-Oct-2026 close of ₹${n0(M.price.last)}. The stock fell 4.9% on 22-Oct (from ₹950 on 21-Oct). DCF (₹${n0(dcf.value)}) is above the target because it capitalises treasury and terminal growth at a 11.9% Ke; we do not blend it.`,
    scen: [['Bear', SC.bear.tp, '16x: share losses at the FY24-26 pace, another TER cut, ESOP and distribution costs keep rising'], ['Base', V.tp, '20x Sep-28E'], ['Bull', SC.bull.tp, '24x: flagship flows turn share, ABSL grows with the industry, yields hold']],
  },
  risks: [
    'Upside: flagship-fund performance converts into flows faster (Flexi Cap, BAF, multi-asset), halting share loss.',
    'Upside: EPFO/ESIC experience wins privately managed PF and overseas mandates at a profit.',
    'Equity markets: a rally lifts AUM, yields and treasury gains at once (each 10% on equity AUM ≈ 6-7% of fee revenue).',
    'Downside: SEBI expense-ratio changes; rising rates hurting debt AUM and treasury marks.',
    'Costs: ESOP and brand spend could run above the CFO\'s Q2 run-rate guide.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 22-Oct-2026: the 21-Oct-2026 results, investor presentation, press release and earnings call, results-day news, and the 22-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ABSLAMC Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev} / ${act.pat}; EPS chg ${ch(0)} / ${ch(1)} / ${ch(2)}`);

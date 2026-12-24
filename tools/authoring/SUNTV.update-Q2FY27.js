// Sun TV Network Q2FY27 results update (dated 2-Nov-2026, the trading day after the 30-Oct-2026 board meeting, a Friday).
// Writes data/raw/SUNTV/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/SUNTV.json; old estimates are the initiation's (history.json events[0]); the initiation's segment build
// is read from public/frozen/SUNTV.json. Usage: node src/model.js SUNTV && node tools/authoring/SUNTV.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SUNTV', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SUNTV.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'SUNTV.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`SUNTV model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by 2-Nov-2026). BSE refuses automated fetches of the filing PDFs, so the filing's figures are taken
// as reported by Indiantelevision.com on 31-Oct-2026; Screener.in carries the consolidated quarterly P&L.
// Sun TV holds no earnings call (Screener lists none, and none was held for Q1FY27 either).
const SRC = {
  bo: { t: 'Sun TV Network, outcome of board meeting and unaudited results for the quarter ended 30-Sep-2026, filed with BSE/NSE 30-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=28d02411-7b26-48fb-834b-164b9b5b7b28.pdf' },
  it: { t: 'Indiantelevision.com, "Sun TV Network Q2 profit rises 3.7 per cent despite 31 per cent fall in revenue", 31-Oct-2026', url: 'https://indiantelevision.com/television/sun-tv-network-q2-profit-rises-3-7-per-cent-despite-31-per-cent-fall-in-revenue/' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily price series', url: 'https://www.screener.in/company/SUNTV/consolidated/' },
  inv: { t: 'Investing.com broker targets and consensus page (no targets dated after the results by 2-Nov-2026)', url: 'https://uk.investing.com/equities/sun-tv-network-consensus-estimates' },
};

// Q2FY27 actual vs our implied Q2 estimate. GAM's Q2 estimate is the path stated in the initiation (assumptions.json of
// 30-Sep-2026): broadcasting revenue = a quarter of FY27E (Rs3,308 cr; advertising -3%, subscription +3.5%) at the 49% margin;
// no movie income (Jailer 2 was scheduled for 15-Oct, so its income falls in Q3); cricket income ~Rs100 cr (Sunrisers Leeds)
// with ~Rs20 cr profit (Leeds made Rs22 cr in Q2FY26); other income = 6.75% on Rs8,005 cr opening net cash / 4 + Rs7.5 cr;
// depreciation ~Rs100 cr (Q1 run-rate; Jailer 2's cost is amortised in Q3); interest Rs3 cr; tax 25.3%; 39.41 cr shares.
const tvQ = OF.seg.tv.revenue[0] / 4;
const est = { tv: tvQ, cr: 100, crP: 20, oi: 8005 * 0.0675 / 4 + 7.5, dep: 100, int: 3 };
est.rev = est.tv + est.cr; est.ebitda = est.tv * 0.49 + est.crP; est.pbt = est.ebitda + est.oi - est.dep - est.int;
est.pat = est.pbt * (1 - 0.253); est.eps = est.pat / 39.41; est.ad = 292.15 * 0.97; est.sub = 476.09 * 1.035;
est.core = (est.ebitda - est.crP) / (est.rev - est.cr) * 100;
// Cricket Q2 = H1 (Rs730.22 cr income, Rs404.34 cr costs) less Q1 (Rs629.83 cr, Rs321.17 cr).
const act = { rev: 940.31, ebitda: 447, oi: 138, dep: 116, pbt: 467, pat: 364.59, eps: 9.25, ad: 252.76, sub: 487.23, cr: 730.22 - 629.83, crP: (730.22 - 404.34) - (629.83 - 321.17) };
const q1 = { rev: 1458, ebitda: 735, oi: 179, dep: 96, pbt: 818, pat: 619, eps: 15.7, ad: 282.51, sub: 485.46, cr: 629.83, crP: 308.66 };
const ly = { rev: 1299.87, ebitda: 754, oi: 140, dep: 404, pbt: 486, pat: 354.69, eps: 8.99, ad: 292.15, sub: 476.09, cr: 94.52, crP: 94.52 - 72.7 };
for (const o of [act, q1, ly]) o.core = (o.ebitda - o.crP) / (o.rev - o.cr) * 100;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Advertising, standalone (₹ cr)', a: act.ad, e: est.ad, c: null, y: ly.ad, q: q1.ad, f: 'n0' },
    { k: 'Domestic subscription, standalone (₹ cr)', a: act.sub, e: est.sub, c: null, y: ly.sub, q: q1.sub, f: 'n0' },
    { k: 'Cricket franchise income (₹ cr)', a: act.cr, e: est.cr, c: null, y: ly.cr, q: q1.cr, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Margin ex-cricket (%)', a: act.core, e: est.core, c: null, y: ly.core, q: q1.core, f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'Consolidated unless stated. GAM est. = the quarter implied by the initiation: a quarter of FY27E broadcasting revenue (₹3,308 cr) at a 49% margin, no movie income (Jailer 2 is a Q3 release), cricket ₹100 cr income / ₹20 cr profit (Sunrisers Leeds), 6.75% treasury yield, 25.3% tax. Q2FY26 included Coolie (released 14-Aug-2025; ~₹375 cr of movie income, our estimate) and ₹404 cr of depreciation as its cost was amortised. EBITDA = Screener operating profit. No consensus for the quarter was found.',
  src: [SRC.it, SRC.scr],
};

const pct = (a, b) => (a / b - 1) * 100;
const ops = {
  // The page labels these tables "Industry vertical" / "Geography" with QoQ / YoY columns (fixed in public/update.js);
  // here the rows are revenue lines (left) and profit lines (right), reported growth, not constant currency.
  verticals: [['Advertising (standalone)', pct(act.ad, q1.ad), pct(act.ad, ly.ad)], ['Domestic subscription (standalone)', pct(act.sub, q1.sub), pct(act.sub, ly.sub)], ['Cricket franchise income', null, pct(act.cr, ly.cr)], ['Revenue ex-cricket (consolidated)', pct(act.rev - act.cr, q1.rev - q1.cr), pct(act.rev - act.cr, ly.rev - ly.cr)], ['Revenue (consolidated)', pct(act.rev, q1.rev), pct(act.rev, ly.rev)]],
  geos: [['EBITDA ex-cricket', pct(act.ebitda - act.crP, q1.ebitda - q1.crP), pct(act.ebitda - act.crP, ly.ebitda - ly.crP)], ['EBITDA (consolidated)', pct(act.ebitda, q1.ebitda), pct(act.ebitda, ly.ebitda)], ['Profit before tax', pct(act.pbt, q1.pbt), pct(act.pbt, ly.pbt)], ['PAT (consolidated)', pct(act.pat, q1.pat), pct(act.pat, ly.pat)], ['PAT (standalone)', null, pct(341.87, 329.79)]],
  kpis: [
    ['Advertising, H1FY27 (₹ cr)', n0(act.ad + q1.ad), n0(ly.ad + 289.94), `H1 ${r1(pct(act.ad + q1.ad, ly.ad + 289.94))}% YoY (Q2 ${r1(pct(act.ad, ly.ad))}%); previous column = H1FY26`],
    ['Domestic subscription, H1FY27 (₹ cr)', n0(act.sub + q1.sub), n0(ly.sub + 470.12), `H1 +${r1(pct(act.sub + q1.sub, ly.sub + 470.12))}% YoY; previous column = H1FY26`],
    ['Cricket income less costs (₹ cr)', n0(act.crP), n0(q1.crP), `Q2 = Sunrisers Leeds season (Leeds: income ₹98.61 cr, PBT ₹18.50 cr); H1 ₹${n0(730.22 - 404.34)} cr`],
    ['Ex-cricket EBITDA margin (%)', r1(act.core).toFixed(1), r1(q1.core).toFixed(1), 'Held above 51% despite falling advertising; our FY27E was 49%'],
    ['Effective tax rate (%)', '21.9', '24.3', 'Lower when mutual-fund gains are unrealised'],
    ['Operating cash flow, H1 (₹ cr)', '914', '–', 'Consolidated; standalone ₹890 cr'],
    ['Interim dividend (₹/share)', '3.75', '5.00', 'Second interim; ₹197 cr outflow; first (₹5) declared 12-Aug-2026'],
    ['Consolidated total assets (₹ cr)', '14,637', '–', 'Sep-26; standalone current investments ₹6,050 cr'],
  ],
  src: [SRC.it, SRC.scr],
};

// Sun TV does not hold earnings calls, so there is no management commentary on the quarter; these are the filing and the
// results-day report.
const quotes = [
  ['Indiantelevision.com, results report', 'Profit and subscription income moved higher, while revenue and EBITDA came under pressure.', 'it'],
  ['Sun TV Network, board outcome (no earnings call held)', 'Second interim dividend of Rs 3.75 per share (75% on face value of Rs 5); Kalanithi Maran and Kavery Kalanithi reappointed for five years from 20 April 2027, subject to shareholder approval by postal ballot.', 'bo'],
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
    ['Advertising growth (%)', [-3, -2, -2], [-8, -4, -3]],
    ['Subscription growth (%)', [3.5, 3, 3], [3, 3, 3]],
    ['Broadcasting EBITDA margin (%)', [49, 48.5, 48], [50, 49, 48.5]],
  ],
};

const P = V.sotp.parts, pp = n => P.find(p => p.name.startsWith(n));
const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const chgE = i => r1((F.pat[i] / old.pat[i] - 1) * 100);
const out = {
  symbol: 'SUNTV', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Advertising falls 13%, costs fall with it: profit beats, revenue base cut. BUY retained, TP ₹810',
  verdict: `A beat on profit, a miss on advertising. PAT ₹${n0(act.pat)} cr was ${r1(pct(act.pat, est.pat))}% above our path on a firmer ex-cricket margin and lower tax, but standalone advertising fell 13.5% YoY. We cut broadcasting revenue, raise its margin and trim FY27-29E EPS by ${Math.min(...[0,1,2].map(i=>Math.abs(chgE(i))))}-${Math.max(...[0,1,2].map(i=>Math.abs(chgE(i))))}%; the target moves to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)}, ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (−27.7% YoY against a Coolie quarter; +1.4% vs our path). Ex-cricket revenue ₹${n0(act.rev - act.cr)} cr was flat on Q1; cricket ₹${n0(act.cr)} cr is the Sunrisers Leeds season.`,
    `Advertising is the problem: standalone ₹${n0(act.ad)} cr, −13.5% YoY and −10.5% QoQ (our path: −3%), the steepest fall in the series. Domestic subscription +2.3% YoY to ₹${n0(act.sub)} cr, a little below our +3.5%.`,
    `EBITDA ₹${n0(act.ebitda)} cr, ${r1(pct(act.ebitda, est.ebitda))}% above our path: the ex-cricket margin held at ${r1(act.core)}% (Q1 ${r1(q1.core)}%, our 49%) as costs fell with advertising. Lower tax (21.9%) lifted PAT to ₹${n0(act.pat)} cr (+2.8% YoY).`,
    'What changed: advertising cut to −8% in FY27E (−4% / −3% in FY28-29E), broadcasting margin raised 50-100 bp. The sum of the parts and its multiples are unchanged; the IPL team (₹318/share) and net cash (₹251/share) are 70% of the target, so a weaker TV line moves it only ~1%.',
  ],
  results, ops, quotes,
  view: [
    'The initiation case rests on the cricket teams and the cash, and the quarter does not touch either: cricket made ₹17 cr in the off-season quarter as expected, H1 operating cash flow was ₹914 cr and the balance sheet still has no debt. A second interim dividend of ₹3.75 follows the first ₹5; we keep our 35% payout.',
    'The TV business is weaker than we assumed on revenue and stronger on cost. Advertising fell 13.5% YoY in Q2 (H1 −8.0%) after −10.6% in FY26; we no longer assume the decline slows to −3% this year. Against that, the ex-cricket margin held above 51% in both quarters of FY27 against 48% in FY26, so management is cutting cost in step. Net, FY27E EBITDA is down only 0.2% and FY28-29E by 1.4-1.6%.',
    'Jailer 2 (scheduled for 15-Oct-2026 at initiation) falls in Q3: we keep ₹450 cr of FY27E movie income and its amortisation in depreciation. We have no box-office data in our sources by 2-Nov and do not change the number. Rupee and Sun NXT are not disclosed separately; there is no earnings call to ask.',
  ],
  valuation: {
    rows: [
      ['Broadcasting', `${pp('Broadcasting').mult}x Sep-28E EBITDA ₹${n0(pp('Broadcasting').metric)} cr (was ₹1,623 cr)`, Math.round(pp('Broadcasting').perShare)],
      ['Movies (Sun Pictures)', `${pp('Movies').mult}x Sep-28E movie EBITDA ₹${n0(pp('Movies').metric)} cr`, Math.round(pp('Movies').perShare)],
      ['Sunrisers Hyderabad (IPL)', 'Rajasthan Royals sale value ₹15,660 cr less 20%', Math.round(pp('Sunrisers Hyderabad').perShare)],
      ['Sunrisers Leeds', 'Purchase price ₹1,185 cr (at cost)', Math.round(pp('Sunrisers Leeds').perShare)],
      ['Net cash and investments', `Sep-27E ₹${n0(pp('Net cash').metric)} cr`, Math.round(pp('Net cash').perShare)],
      ['Sum of the parts (primary)', 'Rounded to ₹5', V.tp],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the sum of the parts and every multiple: the quarter changes the TV earnings, not the evidence behind the multiples (no new IPL team sale, no change to the Leeds price). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 2-Nov-2026 close of ₹${n0(M.price.last)}. The stock fell 2.7% on 2-Nov from ₹607.55 on 30-Oct. The P/E cross-check (₹${n0(pe.value)}) shows what the stock is worth if the market goes on valuing the cricket teams on their earnings: the gap is the case.`,
    scen: [['Bear', SC.bear.tp, 'Advertising −6-7% a year, no sports separation: IPL team at 7x revenue, Leeds at half cost'], ['Base', V.tp, 'SOTP: TV 4.5x EV/EBITDA, IPL team at RR price less 20%'], ['Bull', SC.bull.tp, 'Advertising stabilises; IPL team at the full RR price']],
  },
  risks: [
    'Advertising keeps falling at double digits (FMCG spend moving to digital; Tamil general entertainment share).',
    'No separation or part-sale of the sports business: the market keeps valuing the IPL team on earnings (the bear case).',
    'Pay-TV homes keep shrinking, capping subscription growth near 2-3%.',
    'Film risk: Jailer 2 and future films may earn less than their cost; film cost is amortised below EBITDA.',
    'Promoter and governance: the Maran family shareholding dispute and the reappointment vote by postal ballot.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 30-Oct-2026 board meeting outcome and results (as reported on 31-Oct-2026), Screener.in quarterly data, and the 2-Nov-2026 closing price (Screener.in daily series). Sun TV holds no earnings call. No broker target dated after the results was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`SUNTV Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; core ${r1(act.core)} vs ${r1(est.core)}`);

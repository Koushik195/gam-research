// DLF Q2FY27 results update (dated 19-Oct-2026, the trading day after the 16-Oct-2026 results; the board met on
// Friday 16-Oct and declared results at 18:19 IST, the call was on Saturday 17-Oct-2026 at 12:00 IST).
// Writes data/raw/DLF/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/DLF.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js DLF && node tools/authoring/DLF.update-Q2FY27.js && node src/model.js DLF
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'DLF', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'DLF.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-19';
if (M.meta.asOf !== DATE) throw new Error(`DLF model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 19-Oct-2026 close). The company presentation and transcript were not retrievable from
// dlf.in at the paths tried; results figures are the exchange-filed statement as reported on results day.
const SRC = {
  pr: { t: 'DLF Q2FY27 results and press release, 16-Oct-2026, as reported by EquityBulls (16-Oct-2026, 22:05 IST)', url: 'https://www.equitybulls.com/news/377129/dlf-announces-financial-results-for-q2fy27' },
  lv: { t: 'Lapaas Voice, 16-Oct-2026 (consolidated statement: revenue, other income, JV share, net profit)', url: 'https://lapaasvoice.com/dlf-q2-fy27-results-profit-rises-10-to-%e2%82%b91301-crore-as-revenue-from-operations-falls-23/' },
  call: { t: 'DLF Q2FY27 earnings call, 17-Oct-2026 12:00 IST, as summarised by Sovrenn (paraphrased, not a verbatim transcript)', url: 'https://www.sovrenn.com/knowledge/dlf-concall-q2-fy27-results-3-800-cr-new-sales-booking-oreva-sellout-outlook' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily price series', url: 'https://www.screener.in/company/DLF/consolidated/' },
  sov: { t: 'Sovrenn results table (tax, share of JV profit), 16-Oct-2026', url: 'https://www.sovrenn.com/financial-results/dlf' },
};

// GAM's Q2 estimate: the initiation gave no quarterly path, so we spread what remained of each FY27E line after
// Q1FY27 evenly over Q2-Q4: revenue (Rs5,699 cr - Rs1,280 cr) / 3; EBITDA (Rs341 cr - Rs150 cr) / 3; DLF own other
// income (Rs1,300 cr - Rs325 cr) / 3; JV share (Rs2,000 cr - Rs486 cr) / 3; interest and depreciation likewise; tax
// at 25.17% on profit excluding the JV share. Screener's other income excludes the JV share, as below.
const o = init.estimates;
const est = { rev: (o.sales[0] - 1280) / 3, ebitda: (o.ebitda[0] - 150) / 3, oi: (1300 - 325) / 3, jv: (2000 - 486) / 3, int: (75 - 18) / 3, dep: (153.8 - 35) / 3 };
est.pbt = est.ebitda + est.oi - est.int - est.dep; est.pat = est.pbt * (1 - 0.2517) + est.jv; est.eps = est.pat / sh;
const act = { rev: 1260.58, ebitda: 23, oi: 1036.72, oiX: 1036.72 - 738.71, pbt: 1003.32, jv: 499.28, pat: 1301.35, patX: 710.81, eps: 5.26 };
const q1 = { rev: 1280, ebitda: 150, oi: 325, pbt: 423, jv: 486, pat: 794, eps: 3.21 };
const ly = { rev: 1643.04, ebitda: 284, oi: 618.76, pbt: 1044.85, jv: 411.56, pat: 1180.09, eps: 4.77 };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: act.ebitda / act.rev * 100, e: est.ebitda / est.rev * 100, c: null, y: ly.ebitda / ly.rev * 100, q: q1.ebitda / q1.rev * 100, f: 'pct', bp: true },
    { k: 'Other income, reported (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'Other income ex one-off gain (₹ cr)', a: act.oiX, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'Share of JV profit (₹ cr)', a: act.jv, e: est.jv, c: null, y: ly.jv, q: q1.jv, f: 'n0' },
    { k: 'PAT, reported (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'PAT ex one-off gain (₹ cr)', a: act.patX, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, reported (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = what remained of each FY27E line after Q1, spread evenly over Q2-Q4 (the initiation gave no quarterly path): revenue ₹${n0(est.rev)} cr, EBITDA ₹${n0(est.ebitda)} cr, other income ₹325 cr, JV share ₹${n0(est.jv)} cr, tax 25.17% excluding the JV share. Q2FY27 other income includes a one-time ₹738.71 cr fair-value gain on compulsorily convertible debentures; PAT without it ₹711 cr (gain taxed at ~20%). Q2FY26 PAT included ₹235 cr of exceptional gains. No consensus figure found.`,
  src: [SRC.lv, SRC.pr, SRC.sov, SRC.scr],
};

// Ops tables: the page's two growth tables are labelled "QoQ CC / YoY CC" (an IT layout); for DLF these are
// reported growth rates (no currency effect).
const ops = {
  verticals: [['New sales bookings', r1((3800 / 657 - 1) * 100), r1((3800 / 4332 - 1) * 100)], ['Revenue from operations', r1((1260.58 / 1280 - 1) * 100), -23.3], ['EBITDA', r1((23 / 150 - 1) * 100), r1((23 / 284 - 1) * 100)], ['Share of JV profit', r1((499.28 / 486 - 1) * 100), 21.3], ['PAT ex one-off gain', r1((710.81 / 794 - 1) * 100), r1((710.81 / 1180.09 - 1) * 100)]],
  geos: [['DCCDL EBITDA (₹1,537 cr)', r1((1537 / 1474 - 1) * 100), 9], ['DCCDL net profit (₹752 cr)', r1((752 / 717 - 1) * 100), 17]],
  kpis: [
    ['New sales bookings (₹ cr)', '3,800', '657', 'The Aureva (senior living, Gurugram) sold out (~₹1,900 cr of ₹1,985 cr); The Dahlias; H1 ₹4,457 cr vs ~₹20,000 cr FY27 guide'],
    ['Collections (₹ cr)', '2,780', 'n.a.', 'Operating cash flow ~₹1,858 cr; land payments ~₹350 cr'],
    ['Net cash (₹ cr)', '15,084', '~15,200', 'After the ~₹1,980 cr FY26 dividend paid in the quarter'],
    ['Rental portfolio (msf)', '~50', '~50', 'Occupancy 96% by area, 97% by value (record)'],
    ['DLF own rental income (₹ cr / quarter)', '~120', '102', 'Summit Plaza and Midtown Plaza commissioned; exit run-rate ₹175-180 cr a quarter'],
    ['DCCDL revenue / EBITDA / PAT (₹ cr)', '2,014 / 1,537 / 752', '— / 1,474 / 717', 'EBITDA +9% YoY, PAT +17% YoY; exit rent ~₹6,800 cr a year'],
    ['Unsold inventory (₹ cr)', '~15,000', 'n.a.', 'Margin ~₹10,800-11,000 cr; mostly The Dahlias'],
  ],
  src: [SRC.pr, SRC.call, SRC.scr],
};

const quotes = [
  ['Ashok Tyagi, MD', 'Price increases are already visible at almost 10% [at The Dahlias] and will continue post the Experience Center launch.', 'call'],
  ['Ashok Tyagi, MD', 'The exit run rate for DLF rentals is expected to be close to ₹175-180 crore quarterly this year; exit rental for DCCDL close to ₹6,800 crore per annum.', 'call'],
  ['Badal Bagri, Group CFO', 'Construction outflows saw a slight blip due to labour migration for festivals and AQI-season challenges; contractor and labour arrangements are in place.', 'call'],
  ['Management', 'Project Hamilton, a luxury-plus launch in Gurugram, is planned for Q4FY27; a Mumbai launch is targeted for Q3, subject to approvals.', 'call'],
  ['Management', 'Revenue recognition inflects from FY28 as The Arbour and later projects complete; the pre-Arbour softness in reported revenue is temporary.', 'call'],
  ['Management', 'Dividends will remain annual for now.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const oe = o.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: o.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: o.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: o.ebitda.map((v, i) => v / o.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: o.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Development revenue (₹ cr)', [4200, 11000, 14500], [3800, 11400, 14500]],
    ['Development gross margin (%)', [33, 38, 38], [33, 38, 38]],
    ['Other income incl. JV share (₹ cr)', [3300, 3760, 4300], F.otherIncome],
  ],
};

const pb = V.blend.methods.find(m => m.key === 'pb'), nav = V.blend.methods.find(m => m.key === 'sotp');
const exG = (F.pat[0] - 590) / sh; // FY27E EPS without the after-tax one-off gain (~₹590 cr)
const out = {
  symbol: 'DLF', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-16', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A one-off gain dresses up a thin quarter; Aureva sell-out revives bookings. Book barely moves: SELL retained',
  verdict: `Underlying miss: revenue 14% and PAT ex the ₹739 cr gain 5% below our path; reported PAT ₹${n0(act.pat)} cr. We cut FY27E development revenue by ₹400 cr into FY28E and add the gain; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% above our target: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (−23% YoY, −2% QoQ), 14% below our even-path ₹${n0(est.rev)} cr; EBITDA just ₹23 cr (1.8% margin) as overheads and launch selling costs run ahead of completions. This is the completion-timing trough we flagged at initiation, a little deeper.`,
    `Reported PAT ₹${n0(act.pat)} cr (+10% YoY) rests on a one-time ₹739 cr fair-value gain on compulsorily convertible debentures in other income; without it PAT was ~₹711 cr (−29% YoY), 5% below our ₹${n0(est.pat)} cr. The JV share (₹499 cr, +21% YoY) was in line: DCCDL profit ₹752 cr, +17%.`,
    'Bookings ₹3,800 cr (Q1: ₹657 cr; Q2FY26: ₹4,332 cr) on the Aureva sell-out and The Dahlias (prices up ~10%). H1 is ₹4,457 cr against ~₹20,000 cr guidance: the year depends on the Mumbai (Q3) and Hamilton (Q4) launches. Net cash ₹15,084 cr after a ₹1,980 cr dividend.',
    `What changed: little. FY27E revenue −7% (₹400 cr of completions slip to FY28E), FY27E PAT +${Math.round((F.pat[0] / o.pat[0] - 1) * 100)}% on the gain; FY28-29E PAT +${r1((F.pat[1] / o.pat[1] - 1) * 100)}% / ${r1((F.pat[2] / o.pat[2] - 1) * 100)}%. Sep-28E book rises <1%; the 2.6x P/B multiple is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was that FY27 is a completion trough and the stock already prices a lot of the land bank. Q2 fits it: reported revenue fell again, the operating line is near breakeven, and headline profit growth came from a non-cash revaluation gain. The parts that are working are the annuity JV (DCCDL EBITDA +9%, profit +17%, record 96-97% occupancy) and cash (₹15,084 cr net after a ₹1,980 cr dividend).',
    'Revenue: H1 is ₹2,541 cr against our FY27E ₹5,699 cr. We now assume ₹3,800 cr of development completions in FY27E (was ₹4,200 cr) and move ₹400 cr into FY28E (₹11,400 cr), given the CFO\'s comment on a construction blip; management still sees reported revenue inflecting from FY28 with The Arbour. Margins are unchanged (33% FY27E, 38% FY28-29E): Q2 gives no read on project margins because nothing large completed.',
    `Profit: FY27E PAT ₹${n0(F.pat[0])} cr includes ~₹590 cr after tax from the Q2 gain (EPS ₹${r1(exG)} without it, versus ₹${r1(oe[0])} at initiation). DLF own other income (H1 ₹624 cr) and the JV share (H1 ₹985 cr) are on our track, so we leave them. Dividend per share stays ₹9 / ₹10 / ₹12. Bookings guidance (~₹20,000 cr) is not in our P&L: DLF books sales on completion.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E book ₹${r1(pb.metric)}/share`, Math.round(pb.value)],
      ['NAV at 1.0x (cross-check)', 'Homes sold and unsold, pipeline, land, rental assets, 66.67% of DCCDL; parts as at initiation', Math.round(nav.value)],
    ],
    text: `Method and multiple unchanged (2.6x P/B on Sep-28E book: the stock's own median forward P/B since Apr-2021 adjusted for the realty peers' de-rating); nineteen days on, only book value moves (the Q2 gain). NAV parts are left at initiation values: net cash (₹15,084 cr vs ₹15,200 cr) and the unsold stock hardly changed. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 19-Oct-2026 close of ₹${n0(M.price.last)} (16-Oct close ₹675; the stock was flat on the results). Post-results broker targets found: Motilal Oswal ₹780 (BUY), ICICI Direct ₹810: we remain well below the street, which values the land bank at market value.`,
    scen: [['Bear', SC.bear.tp, '2.05x P/B (lower quartile); completions slip, margins 4 points lower'], ['Base', V.tp, '2.6x Sep-28E book'], ['Bull', SC.bull.tp, '3.45x P/B (upper quartile); completions 10% faster, margins 3 points higher']],
  },
  risks: [
    'Upside risk to a SELL: launches (Mumbai Q3, Hamilton Q4) sell out at higher prices and the street keeps paying for land at market value.',
    'Completion timing: The Arbour (FY28E) and Privana (FY29E) can move a year either way; DLF gives no completion dates.',
    'Bookings: H1 is ₹4,457 cr of ~₹20,000 cr guidance; launches depend on approvals.',
    'Regulatory and legal: ₹630 cr CCI penalty deposited under protest, Gurugram sale-deed and SEBI matters (no provision made).',
    'DCCDL: office leasing and cap rates drive about half our NAV.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 19-Oct-2026: the 16-Oct-2026 results and press release, the 17-Oct-2026 earnings call (as summarised the same weekend), results-day news, broker notes dated 18-19-Oct, and the 19-Oct close (Screener.in daily series). The company presentation and transcript were not retrievable; quotes are paraphrases from a call summary. The footnote under Key financials and the side-panel Bloomberg code and method lines are page template text (TCS) and do not apply to DLF (method: P/B on Sep-28E book; Bloomberg DLFU IN). DLF estimates include the Q2 one-off gain.',
  sources: Object.values(SRC).concat([{ t: 'Motilal Oswal, DLF results update, 18-Oct-2026 (TP ₹780), via InvestmentGuruIndia', url: 'https://investmentguruindia.com/newsdetail/buy-dlf-ltd-for-the-target-rs-780-by-motilal-oswal-financial-services-ltd952893' }, { t: 'Trendlyne research-report list (ICICI Direct TP ₹810, 19-Oct-2026)', url: 'https://trendlyne.com/research-reports/stock/337/DLF/dlf-ltd' }]),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`DLF Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} PAT ${Math.round(est.pat)} vs act ${act.rev} / ${act.patX} ex-gain`);


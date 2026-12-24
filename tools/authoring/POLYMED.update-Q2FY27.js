// Poly Medicure Q2FY27 results update, dated 6-Nov-2026: the board approved the Jul-Sep 2026 results (financial year ends
// 31 March, so this is Q2 of FY27) on 5-Nov-2026 and the earnings call was held that evening, so the note is dated the next
// trading day. Writes data/raw/POLYMED/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/POLYMED.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js POLYMED && node tools/authoring/POLYMED.update-Q2FY27.js && node src/model.js POLYMED
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'POLYMED', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'POLYMED.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const A0 = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8')).assumptions;
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`POLYMED model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = (a, b) => r1((a / b - 1) * 100);
const sg = v => (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(1);
// Close on 6-Nov-2026 (Screener.in daily series, NSE): ₹1,612.30 (5-Nov ₹1,602.20; 30-Sep ₹1,673.80). The engine has no close
// on file for 6-Nov (its weekly series gives ₹1,449.50 of 30-Oct), so the note uses the actual close.
const PRICE = 1612.3, UP = (V.tp / PRICE - 1) * 100;
if (Math.abs(M.price.last - PRICE) > 0.01) console.warn(`NOTE: engine price ${M.price.last} (${M.price.lastDate}) is not the 6-Nov close ${PRICE}; Team A to add it to data/market/closes/${DATE}.json before publishing`);

// Sources (all public by the close on 6-Nov-2026).
const SRC = {
  ppt: { t: 'Poly Medicure Q2 & H1FY27 investor presentation (consolidated and standalone P&L, sales by region and segment), filed with BSE/NSE on 5-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=48f0e10d-31fc-4f19-ab96-4ed9073823f9.pdf' },
  call: { t: 'Poly Medicure Q2 & H1FY27 earnings call, 5-Nov-2026, evening (H. Baid, MD; N. Vijayvergiya, CFO; R. Gautam, President Strategy; transcript filed with BSE/NSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=69faed0a-dab2-4511-b8be-188eb9c1ce8d.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; other income incl. the Egyptian associate) and daily price series (6-Nov-2026 close ₹1,612.30)', url: 'https://www.screener.in/company/POLYMED/consolidated/' },
};

// GAM's implied Q2FY27 estimate: the initiation's FY27E path (assumptions as of 30-Sep-2026) on the Q2FY26 base. India +18%
// on ₹140.9 cr; international organic +11.5% on ₹298.7 cr (₹300.3 cr less PendraCare's ₹1.6 cr from 23-Sep-2025);
// acquisitions = FY27E ₹292 cr less Q1's ₹72.3 cr, over three quarters; export incentives ₹14 cr / 4. EBITDA margin 23.5%
// (Screener basis, excludes the associate); other income (incl. associate), depreciation and interest at a quarter of FY27E
// (₹101 / 150 / 25.3 cr); tax plus minorities 25.57%; PAT is profit to shareholders, before exceptional items.
const RB0 = A0.revenueBuild, F0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'POLYMED.json'), 'utf8')).forecast.F;
const est = { india: 140.9 * (1 + RB0.indiaGrowth[0] / 100), intl: 298.7 * (1 + RB0.intlGrowth[0] / 100), acq: (RB0.acqLevel[0] - 72.3) / 3, oth: RB0.otherOpLevel[0] / 4 };
est.rev = est.india + est.intl + est.acq + est.oth; est.ebitda = est.rev * A0.ebitdaMargin[0] / 100; est.oi = A0.otherIncome[0] / 4;
est.pbt = est.ebitda + est.oi - F0.dep[0] / 4 - A0.interest[0] / 4; est.pat = est.pbt * (1 - A0.taxRate[0] / 100); est.eps = est.pat / sh;
// Actuals (presentation p.26-29; Screener basis: EBITDA = revenue − expenses, excluding the associate's ₹1.5 cr, which sits
// in other income). PAT before the ₹9.6 cr exceptional gain is taken with the gain untaxed (Screener taxes it: ₹88 cr).
const act = { rev: 580.5, india: 171.8, intl: 339.2, acq: 66.1, gm: 70.1, ebitda: 580.5 - 443.0, oi: 19.0 + 1.5, pat: 95.1 - 9.6 };
act.eps = act.pat / sh;
const q1 = { rev: 525.4, india: 146.0, intl: 303.9, acq: 72.3, gm: 73.4, ebitda: 126.7 - 1.6, oi: 33.4 + 1.6, pat: 86.0, eps: 8.49 };
const yq = { rev: 443.9, india: 140.9, intl: 298.7, acq: 1.6, gm: 69.4, ebitda: 443.9 - 329.1, oi: 33.9 + 1.0, pat: 91.8, eps: 9.06 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'India (₹ cr)', a: act.india, e: est.india, c: null, y: yq.india, q: q1.india, f: 'n0' },
    { k: 'International organic (₹ cr)', a: act.intl, e: est.intl, c: null, y: yq.intl, q: q1.intl, f: 'n0' },
    { k: 'Acquired businesses (₹ cr)', a: act.acq, e: est.acq, c: null, y: yq.acq, q: q1.acq, f: 'n0' },
    { k: 'Gross margin (%)', a: act.gm, e: null, c: null, y: yq.gm, q: q1.gm, f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income incl. associate (₹ cr)', a: act.oi, e: est.oi, c: null, y: yq.oi, q: q1.oi, f: 'n0' },
    { k: 'PAT before exceptional (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS before exceptional (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated. EBITDA on our (Screener) basis, excluding the Egyptian associate (company operating EBITDA incl. it: ₹139.1 cr, 24.0%). PAT is profit to shareholders before the ₹9.6 cr exceptional gain (reported ₹95.1 cr, EPS ₹9.4), taking the gain as untaxed (Screener taxes it: ₹88 cr). GAM est. = the initiation's FY27E path on the Q2FY26 base: India +18%, international organic +11.5%, acquisitions ₹${n1(est.acq)} cr (FY27E ₹292 cr less Q1, over three quarters), EBITDA margin 23.5%, other income, depreciation and interest at a quarter of FY27E, tax plus minorities 25.6%. Q2FY26 includes ₹1.6 cr of PendraCare (from 23-Sep-2025). No pre-results consensus was found.`,
  src: [SRC.ppt, SRC.scr],
};

// Segments and regions (presentation pp.28-30): Q2 revenue, H1 revenue (Q1FY27 = H1 less Q2) and the YoY growth the company
// reports (null where there is no comparable base: Citieffe was not owned in Q2FY26, PendraCare only from 23-Sep-2025).
const seg = [['Infusion therapy', 283.7, 541.6, 11.7], ['Others (critical care, transfusion, etc.)', 173.2, 316.5, 25.5], ['Renal care', 50.6, 93.8, 19.6], ['Orthopaedics (Citieffe)', 42.7, 91.9, null], ['Cardiology (incl. PendraCare)', 27.0, 55.6, 300.8], ['Total revenue', 580.5, 1105.9, 30.8]];
const geo = [['India', 171.8, 317.8, 22.0], ['Europe, organic', 183.2, 336.4, 39.6], ['Rest of world, organic', 156.0, 306.7, -6.8], ['International, organic', 339.2, 643.1, 13.6], ['Acquired businesses', 66.1, 138.4, null], ['Organic revenue (total)', 514.4, 967.5, 16.3]];
const row = ([k, q2, h1, yoy]) => [`${k}: ₹${n1(q2)} cr`, pc(q2, h1 - q2), yoy];
const ops = {
  verticalsHead: 'Segments, Q2FY27 (consolidated)', geosHead: 'Regions, Q2FY27 (organic = excluding acquisitions)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: seg.map(row),
  geos: geo.map(row),
  kpis: [
    ['Gross margin, consolidated (%)', '70.1', '73.4', 'Q1 had 4-5% price rises on low-cost inventory; FY27 guidance 70%+ consolidated, 68-69% standalone'],
    ['Standalone revenue (₹ cr) / EBITDA margin (%)', '488.3 / 27.4', '431.1 / 28.0', 'Revenue +17.2% YoY; margin guidance raised to 26-27.5% (from 25-27%)'],
    ['Consolidated less standalone EBITDA (₹ cr)', '5.2', '5.9', 'PendraCare loss-making at EBITDA; Citieffe and Plan 1 Health mid-teens; UK/Brazil set-up costs'],
    ['Employee cost (% of revenue)', '22.5', '24.2', 'Q2FY26 20.0% (Screener): the acquired businesses are people-heavy'],
    ['Cash and equivalents / debt (₹ cr)', '839 / 377', '855 / –', 'Net cash ₹462 cr; debt ₹342 cr at Mar-26 (working capital, Ind AS 116 leases)'],
    ['Dialysis machines sold (cumulative)', '~1,250', '~1,100', '300+ in H1; anti-dumping case on Chinese imports pending since end-June'],
    ['Drug-eluting stents implanted (cumulative)', '~18,000', '~13,000', 'October figure; PACIFIER registry 1,150 of 2,000 patients (Q1: 840)'],
    ['US sales, FY27 guidance (group)', 'US$7-8 mn', '–', 'One more 510(k) (irrigation set); US$15-25 mn targeted in 3-4 years'],
    ['Share price (₹)', '1,612.3', '1,602.2', 'Close 6-Nov vs 5-Nov; ₹1,673.8 at initiation, low ₹1,444 on 23-Oct'],
  ],
  src: [SRC.ppt, SRC.call, SRC.scr],
};

// Quotes: the 5-Nov-2026 call (transcript as filed; PDF-extraction spacing fixed).
const quotes = [
  ['Himanshu Baid, Managing Director', 'Importantly, based on our Q2 performance, our annualized revenue run rate is already close to what is required to achieve our full-year guidance.'],
  ['Himanshu Baid, Managing Director', 'We are increasing our standalone EBITDA margin guidance from 25%-27% to 26%-27.5% for FY27 on improved performance. For consolidated business, we are maintaining our EBITDA guidance of 23%-25%.'],
  ['Rahul Gautam, President, Strategy and Corporate Development', 'Our ROW market is down 7% in quarter 2, reflecting the consistent geopolitical challenge that we are seeing because of West Asia war.'],
  ['Rahul Gautam, President, Strategy and Corporate Development', 'PendraCare currently, because of the challenges on the revenue side, is currently making losses at the EBITDA level.'],
  ['Rahul Gautam, President, Strategy and Corporate Development', 'I expect that calendar year 2027 or FY28, we should start to see recovery of EBITDA margins from PendraCare as well.'],
  ['Rahul Gautam, President, Strategy and Corporate Development', 'Instead of a 200-300 basis point margin reduction called out at the beginning of the year, we are able to maintain margins close to our historical trend of about 68%, 69%.'],
  ['Himanshu Baid, Managing Director', 'There is a recent notification from Government of India, DGHS, to use medical devices only one time. I think this is a very big thing.'],
].map(([who, text]) => ({ who, text, src: 'Q2 & H1FY27 earnings call, 5-Nov-2026' }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const epsCh = F.years.map((_, i) => r1((ne[i] / oe[i] - 1) * 100));
const RB = A.revenueBuild;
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
    ['Revenue growth (%)', A0.revenueGrowth, A.revenueGrowth],
    ['India growth (%)', A0.revenueBuild.indiaGrowth, RB.indiaGrowth],
    ['International organic growth (%)', A0.revenueBuild.intlGrowth, RB.intlGrowth],
    ['Acquired revenue (₹ cr)', A0.revenueBuild.acqLevel, RB.acqLevel],
    ['EBITDA margin (%)', A0.ebitdaMargin, A.ebitdaMargin],
    ['Other income (₹ cr)', A0.otherIncome, A.otherIncome],
    ['Interest (₹ cr)', A0.interest, A.interest],
    ['Tax + minorities (% of PBT)', A0.taxRate, A.taxRate],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = UP >= 15 ? 'BUY' : UP >= -5 ? 'HOLD' : 'SELL';
const epsTxt = epsCh.map(v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(1) + '%').join(' / ');
const out = {
  symbol: 'POLYMED', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: PRICE, priceDate: DATE,
  rating, tp: V.tp, upside: r1(UP), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Organic growth back at 16% on Europe and India; West Asia and the acquisitions still drag. Estimates barely move: BUY, target ₹${n0(V.tp)}`,
  verdict: `In line. Revenue was ${sg(pc(act.rev, est.rev))}% and EBITDA ${sg(pc(act.ebitda, est.ebitda))}% against our path; profit before a ₹9.6 cr one-off gain was ${sg(pc(act.pat, est.pat))}%, on lower other income. FY27-29E EPS move ${epsTxt}; the target stays at ₹${n0(V.tp)}. At ₹${n0(PRICE)} the stock offers ${Math.round(UP)}% upside: BUY retained.`,
  takeaways: [
    `Revenue ₹${n1(act.rev)} cr (+${pc(act.rev, yq.rev)}% YoY) against our ₹${n0(est.rev)} cr. Organic revenue grew 16.3% to ₹514.4 cr: Europe +39.6% organic (de-stocking over, ~30 new customers in H1), India +22.0%, while the rest of the world fell 6.8% (West Asia shipping). The two acquisitions added ₹66.1 cr, below our ₹${n0(est.acq)} cr: Citieffe grew only 3-4% (Italian tender delays) and PendraCare lost its Middle East sales.`,
    `EBITDA ₹${n1(act.ebitda)} cr, ${n1(mg(act))}% on our basis (company 24.0% incl. the associate; our ${n1(mg(est))}%). Gross margin fell to 70.1% from Q1's 73.4% as the low-cost inventory ran out, but stayed above last year's 69.4%. The standalone business made 27.4%; the subsidiaries together were close to break-even.`,
    `Reported PAT ₹95.1 cr includes a ₹9.6 cr gain: the earn-out owed to PendraCare's sellers was reversed after one of its development projects failed. Before it, PAT was ₹${n1(act.pat)} cr against our ₹${n1(est.pat)} cr: other income fell to ₹${n1(act.oi)} cr (Q1 ₹35.0 cr) and interest rose with debt (₹377 cr, incl. new leases).`,
    `Guidance: FY27 consolidated revenue ₹2,300-2,400 cr and margin 23-25% kept; standalone margin raised to 26-27.5%. We raise India and international organic growth, cut acquired revenue to ₹${n0(RB.acqLevel[0])} cr and lift FY27E margin by 20 bp; higher interest and tax take most of it back. The 48.5x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was that FY26 was an air pocket: exports would recover in FY27 while the two acquisitions held the consolidated margin near 24%. Q2 supports both halves. Organic growth rose from 12.4% in Q1 to 16.3%, led by Europe (+39.6%), which management puts down to share gains, new customers and the end of de-stocking, not a one-off. The drag sits exactly where we expected: West Asia (rest of world −6.8%, and roughly 20% of PendraCare\'s sales) and the subsidiaries, which add revenue but almost no EBITDA.',
    `Our numbers barely change, but the mix does. FY27E revenue ₹${n0(F.sales[0])} cr (was ₹${n0(old.sales[0])} cr), at the bottom of guidance: India +${RB.indiaGrowth[0]}% (was ${A0.revenueBuild.indiaGrowth[0]}%), international organic +${RB.intlGrowth[0]}% (was ${A0.revenueBuild.intlGrowth[0]}%), acquired businesses ₹${n0(RB.acqLevel[0])} cr (was ₹${n0(A0.revenueBuild.acqLevel[0])} cr). FY27E EBITDA margin ${A.ebitdaMargin[0]}% (was ${A0.ebitdaMargin[0]}%), the H1 rate; FY28-29E unchanged at ${A.ebitdaMargin[1]}% / ${A.ebitdaMargin[2]}%, because the PendraCare recovery is a calendar-2027 story. Debt is higher (working capital and Ind AS 116 leases), so interest rises to ₹${n1(A.interest[0])} cr, and tax on profit goes to 26.5% in FY27E (H1 26.7%). EPS ${epsTxt} for FY27-29E. The ₹9.6 cr gain stays out: forecasts carry no exceptional items.`,
    'What would change our view: the subsidiaries. If PendraCare is still losing money and Citieffe still growing low single digits by Q4, our FY28E margin of 23.8% is at risk (each 1 pp is ~₹26 cr of EBITDA, ~₹1.9 of EPS). Other income is the other soft spot: ~₹30 cr a year of it is forex gains, and Q2 shows how fast it can fall. On the other side, an anti-dumping duty on Chinese dialyzers and the government\'s single-use rule for medical devices (DGHS, late October) would help renal; neither is in our numbers.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${n1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 48.5x Sep-28E EPS (Polymed's 44.9x median one-year-forward P/E since Apr-2021 times the pharma factor for names outside the nine-name set, +8.2%) and roll nothing forward: five weeks on, only the earnings change. Sep-28E EPS is ₹${n1(pe.metric)} (was ₹43.7), so the target stays at ₹${n0(V.tp)}, ${Math.round(UP)}% above the 6-Nov-2026 close of ₹${n0(PRICE)}. The stock fell to ₹1,444 in late October, 14% below the ₹${n0(prev.price)} initiation price, and recovered into the results (+0.6% on 6-Nov). The EV/EBITDA cross-check gives ₹${n0(ev.value)}; the DCF (₹${n0(dcf.value)}) remains far below the price, as at initiation: the market pays for growth well beyond our 15-year fade.`,
    scen: [['Bear', SC.bear.tp, '39x: West Asia stays shut, the subsidiaries keep losing money, margin back towards 22%'], ['Base', V.tp, '48.5x Sep-28E'], ['Bull', SC.bull.tp, '60.5x: Middle East reopens, Europe holds its pace, US orders, anti-dumping duty, subsidiaries at mid-teens margins']],
  },
  risks: [
    'West Asia: rest-of-world sales fell 6.8% organically in Q2 (containers, Hormuz, freight); PendraCare had ~20% of its 2025 sales in the Middle East.',
    'Acquisitions: PendraCare is loss-making at EBITDA and Citieffe depends on Italian tenders; the recovery management expects in calendar 2027 may slip. The reversed earn-out shows development projects can fail.',
    'Costs: crude-linked raw materials, freight and Haryana wages; the gross margin fell 330 bp QoQ as Q1\'s inventory gains unwound.',
    'Renal: Chinese dumping continues and the anti-dumping decision is pending; US policy after the elections could delay the US$15-25 mn US plan.',
    'Other income: our ~₹30 cr a year of forex gains can swing either way (Q2 other income ₹20.5 cr vs ₹35.0 cr in Q1).',
  ],
  estimates,
  keyFinNote: 'FY26 EPS after ₹16.5 cr of labour-code and acquisition costs (₹33.0 before them); FY27E excludes Q2\'s ₹9.6 cr exceptional gain. PendraCare\'s 10% minority is carried in the tax line, so EPS is EPS to Polymed\'s shareholders.',
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results and investor presentation, the earnings call held that evening (quotes from the call; the transcript was filed with the exchanges later), and the 6-Nov closing price (Screener.in daily series). No pre-results consensus was found and no post-results broker notes are used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`POLYMED Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${n1(est.rev)} EBITDA ${n1(est.ebitda)} PAT ${n1(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${n1(act.ebitda)}/${n1(act.pat)}/${act.eps.toFixed(2)}; EPS chg ${epsCh.join('/')}`);

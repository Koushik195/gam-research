// Infosys Q2FY27 results update (dated 26-Oct-2026, the trading day after the 23-Oct-2026 results, released after
// the Indian market close on a Friday). Writes data/raw/INFY/research/updates/Q2FY27.json, read by public/update.html.
// New estimates, target and scenarios come from data/models/INFY.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js INFY && node tools/authoring/INFY.update-Q2FY27.js && node src/model.js INFY
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'INFY', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'INFY.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-26';
if (M.meta.asOf !== DATE) throw new Error(`INFY model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 26-Oct-2026 close). infosys.com and the larger news sites (Business Standard, YourStory,
// Finology) refuse automated fetches; press-release figures are taken as reported on results day.
const SRC = {
  pr: { t: 'Infosys Q2FY27 press release and fact sheet, 23-Oct-2026, as reported by Goodreturns (23-Oct-2026, 17:13 IST)', url: 'https://www.goodreturns.in/news/infosys-q2-results-pat-jumps-6-yoy-to-rs-7-823-crore-cuts-fy27-revenue-guidance-full-earnings-report-1543053.html' },
  crn: { t: 'Infosys Q2FY27 press release and management remarks, 23-Oct-2026, as reported by CRN Asia', url: 'https://www.crnasia.com/india/news/2026/infosys-q2-earnings-we-remain-the-preferred-ai-strategy-and-deployment-partner-for-our-top-clients-ceo-says' },
  fs: { t: 'Infosys Q2FY27 fact sheet, 23-Oct-2026 (verticals, geographies, headcount, attrition, dividend), as summarised by iTechGuides', url: 'https://www.itechguides.com/infosys-q2-results-profit-rises-6-yoy-to-rs-7823-crore-company-cuts-fy27-revenue-guidance/' },
  sia: { t: 'Staffing Industry Analysts, 23-Oct-2026 (LSEG profit consensus, ADR reaction)', url: 'https://www.staffingindustry.com/news/global-daily-news/infosys-q2-revenue-edges-up-but-trims-full-year-revenue-outlook' },
  pro: { t: 'Proactive Investors, 23-Oct-2026 (US$ revenue consensus)', url: 'https://www.proactiveinvestors.com/companies/news/1100624' },
  an: { t: 'Asianet Newsable, 26-Oct-2026 11:25 IST (NSE reaction; Nomura, Goldman Sachs, Morgan Stanley, Citi targets)', url: 'https://newsable.asianetnews.com/markets/infosys-share-price-falls-q2-fy27-results-guidance-cut-articleshow-60ryuob' },
  fpj: { t: 'Free Press Journal, 26-Oct-2026 11:11 IST (guidance, operating profit vs expectations)', url: 'https://www.freepressjournal.in/business/infosys-shares-fall-4-after-q2-results-revenue-growth-guidance-cut-to-1-2' },
  scr: { t: 'Screener.in quarterly results and daily price (consolidated; EBIT = operating profit less depreciation)', url: 'https://www.screener.in/company/INFY/consolidated/' },
};

// GAM's Q2 estimate = the path stated in the initiation (assumptions._revenueWhy, fx._why, _marginWhy, other income):
// US$ revenue +1.5% QoQ on Q1's US$5,082 mn (full quarter of Optimum), Rs95.6/US$, EBIT margin 21.0%; other income
// = a quarter of FY27E (Rs3,790 cr / 4), finance cost Rs118 cr, tax 29.6% (incl. minorities ~0.1% of PBT).
const est = { usd: 5082 * 1.015 };
est.rev = est.usd * 95.6 / 10; est.ebit = est.rev * 0.21; est.pat = (est.ebit + 3790 / 4 - 118) * (1 - 0.296); est.eps = est.pat / sh;
// Actuals: Screener operating profit 11,689 less D&A 1,359 = EBIT 10,330 (company: Rs10,330 cr, 21.0%). PAT attributable.
const act = { rev: 49244, usd: 5145, ebit: 11689 - 1359, pat: 7823, eps: 19.32 };
const q1 = { rev: 48211, usd: 5082, ebit: 11409 - 1246, pat: 7769, eps: 19.15 };
const q2fy26 = { rev: 44490, usd: 5145 / 1.013, ebit: 10535 - 1182, pat: 7364, eps: 19.32 / 1.087 };
const mg = o => o.ebit / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue (US$ m)', a: act.usd, e: est.usd, c: 5190, y: q2fy26.usd, q: q1.usd, f: 'n0', note: 'Consensus = analyst expectation cited by Proactive Investors' },
    { k: 'US$ growth QoQ (%)', a: (act.usd / q1.usd - 1) * 100, e: 1.5, c: null, y: null, q: 1.0, f: 'pct', pp: true, note: 'CC growth +1.2% QoQ, +1.5% YoY' },
    { k: 'EBIT (₹ cr)', a: act.ebit, e: est.ebit, c: null, y: q2fy26.ebit, q: q1.ebit, f: 'n0' },
    { k: 'EBIT margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: 7929 - 15, y: q2fy26.pat, q: q1.pat, f: 'n0', note: 'Consensus = LSEG Rs7,929 cr on profit incl. minorities (Rs7,838 cr reported), shown here less ~Rs15 cr of minorities' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation (US$ +1.5% QoQ with a full quarter of Optimum, ₹95.6/US$, EBIT margin 21.0%, other income a quarter of FY27E, tax 29.6%). PAT is attributable to shareholders. Q2FY26 US$ revenue and EPS are derived from the reported YoY growth (US$ +1.3%, EPS +8.7%).',
  src: [SRC.pr, SRC.scr, SRC.sia, SRC.pro],
};

const ops = {
  verticals: [['Life sciences', null, 32.5], ['Energy, utilities, resources & services', null, 7.3], ['Communication', null, 4.1], ['Financial services', null, 2.1], ['Manufacturing', null, -0.7], ['Retail', null, -7.7], ['Hi-Tech', null, -17.3]],
  geos: [['Europe', null, 4.6], ['North America', null, -1.5], ['Total company', 1.2, 1.5]],
  kpis: [
    ['Large-deal TCV (US$ bn)', '5.2', '3.6', '62% net new; a >US$2 bn seven-year net-new mega deal and a US$1 bn renewal'],
    ['AI revenue (% of revenue)', '10.5', '8.2', '+29% QoQ'],
    ['FY27 revenue guidance (CC, %)', '1-2', '1.5-3.0', 'H1 +1.9% YoY CC: implies H2 down QoQ'],
    ['FY27 operating margin guidance (%)', '20-22', '20-22', 'Unchanged'],
    ['Operating (EBIT) margin (%)', '21.0', '21.1', 'H1 21.0%'],
    ['Headcount', '332,542', '328,062', `Net +${n0(332542 - 328062)}`],
    ['LTM voluntary attrition, IT services (%)', '12.7', '13.0', '14.3% a year ago'],
    ['Free cash flow (US$ m)', '928', '', '113.3% of net profit'],
    ['Interim dividend (₹/share)', '26', '', '+13% YoY; record date 3-Nov-2026'],
  ],
  src: [SRC.pr, SRC.fs, SRC.crn],
};

const quotes = [
  ['Salil Parekh, CEO & MD', 'We remain the preferred AI strategy and deployment partner for our top clients.', 'crn'],
  ['Salil Parekh, CEO & MD', 'AI revenue was a standout at 10.5 percent of our revenue, growing at 29 percent sequentially.', 'crn'],
  ['Salil Parekh, CEO & MD', 'Large deals were another standout at $5.2 billion for the quarter. This includes two mega deals.', 'crn'],
  ['Salil Parekh, CEO & MD', 'As an ecosystem integrator, we continue to work closely with the frontier model companies.', 'crn'],
  ['Jayesh Sanghrajka, CFO', 'We delivered operating margins of 21 percent in Q2 amidst heightened volatility.', 'crn'],
  ['Jayesh Sanghrajka, CFO', 'Free cash flow of $928 million, representing 113.3% of net profit, underscores the financial strength of the business.', 'pr'],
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
    ['US$ revenue growth (%)', [2.0, 3.0, 3.6], [1.4, 2.6, 3.6]],
    ['INR/US$', [95.5, 97.5, 99.5], [95.55, 97.5, 99.5]],
    ['EBIT margin (%)', [21.0, 21.0, 21.0], F.ebit.map((e, i) => r1(e / F.sales[i] * 100))],
  ],
};
const ch = i => r1((ne[i] / oe[i] - 1) * 100);

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const out = {
  symbol: 'INFY', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-23', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'In line on margin, soft on volume: guidance cut to 1-2%, but a US$5.2 bn deal quarter and AI at 10.5% of revenue. BUY retained',
  verdict: `Revenue a touch light, margin and PAT in line with our path. We cut FY27-29E EPS by ${Math.abs(ch(0))}-${Math.abs(Math.min(ch(1), ch(2)))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+10.7% YoY, +2.1% QoQ); US$${n0(act.usd)} mn, +1.2% QoQ and +1.5% YoY in constant currency, below our +1.5% QoQ path and the ~US$5.19 bn the street expected. Life sciences (+32.5% YoY, Optimum) and EURS (+7.3%) grew; Hi-Tech (-17.3%), retail (-7.7%) and North America (-1.5%) shrank.`,
    `EBIT margin 21.0% (Q1 21.1%), on our path; PAT ₹${n0(act.pat)} cr (+6.2% YoY) was 0.6% below our estimate and ~1% below the LSEG consensus. FCF US$928 mn (113% of profit); interim dividend ₹26 (+13%).`,
    'Guidance cut to 1-2% CC (was 1.5-3%) with H1 at +1.9%: H2 is now guided slightly down QoQ. The margin band (20-22%) is unchanged.',
    'The offset: large-deal TCV of US$5.2 bn (Q1 3.6), 62% net new, including a >US$2 bn seven-year net-new mega deal; AI revenue rose 29% QoQ to 10.5% of revenue. We trim FY27E US$ growth to 1.4% (was 2.0%) and FY28E to 2.6% (3.0%); the 16.5x Sep-28E P/E is unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The quarter is a volume miss, not a margin miss. Our initiation modelled a flat second half after a +1.5% Q2; the company delivered +1.2% and now guides to a small H2 decline (furloughs, the European manufacturing client leaving in December, softer discretionary work in Hi-Tech, retail and North America). The new 1-2% range sits just below the 2.0% we had, so the cut is a ~0.6 pt revision to FY27 US$ growth, ~0.5% of FY27E revenue.',
    'What did not change: margin (21.0%, H1 21.0%) held in the middle of the band, cash conversion is above 100% and the payout is rising. Our EBIT assumption of ~21% for FY27-29 stays; H2 carries the October and January wage hikes against rupee gains and Project Maximus.',
    'What improved: the deal book. US$5.2 bn of TCV with a >US$2 bn net-new mega deal (~1.4% of revenue a year at run rate) is the best support for FY28 growth we have seen this year, and AI revenue at 10.5% of revenue (+29% QoQ) is outrunning the deflation we worry about. We still trim FY28E US$ growth to 2.6% because the exit rate is lower; FY29E is unchanged at 3.6%. Versent remains outside our numbers.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (16.5x P/E on Sep-28E EPS: Infosys's 23.3x median forward P/E since 2021 cut by the IT peer set's -29% de-rating, set at initiation); the quarter changes earnings, not the evidence for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 26-Oct-2026 close of ₹${n0(M.price.last)}. On NSE the stock fell as much as 4% in early trade on 26-Oct (to ₹1,107) from ₹1,153.80 before recovering to close +1.1%; the ADR fell ~4.7% on 23-Oct. Post-results broker targets we found range from ₹1,000 (Goldman Sachs, Neutral) to ₹1,300 (Nomura, Buy); ours is above all of them.`,
    scen: [['Bear', SC.bear.tp, '11x: AI deflation at renewals, clients insource with AI tools, EBIT ~19.8%'], ['Base', V.tp, '16.5x Sep-28E'], ['Bull', SC.bull.tp, '20x: mega deals and AI work outrun deflation, discretionary spend returns in FY28']],
  },
  risks: [
    'Further guidance cuts: H2 is already guided down QoQ; a weaker North America or a slower mega-deal ramp would push FY27 toward 1%.',
    'AI-led price deflation at renewals faster than AI revenue growth; pressure in Hi-Tech and retail spreads to financial services.',
    'Margin: wage hikes in H2, mega-deal transition costs and acquisition integration against the 20-22% band.',
    'Rupee appreciation (each 1% of rupee depreciation adds 15-17 bp to margin; the reverse also holds).',
    'Execution on acquisitions (Optimum, Stratus, Versent pending) and client concentration in large deals.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 26-Oct-2026: the 23-Oct-2026 results, press release and fact sheet, results-day news and broker notes reported on 26-Oct, and the 26-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`INFY Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} PAT ${Math.round(est.pat)} vs act ${act.rev} / ${act.pat}; EPS chg ${[0, 1, 2].map(ch)}`);

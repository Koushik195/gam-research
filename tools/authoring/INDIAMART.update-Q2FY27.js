// IndiaMART InterMESH Q2FY27 results update (dated 28-Oct-2026, the trading day after the 27-Oct-2026 results: board meeting
// and exchange filing in the afternoon, after the market close; earnings webinar 17:00 IST). Writes
// data/raw/INDIAMART/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come from
// data/models/INDIAMART.json; old estimates are the initiation's (history.json); the initiation's drivers are read from the
// frozen initiation model (public/frozen/INDIAMART.json).
// Usage: node src/model.js INDIAMART && node tools/authoring/INDIAMART.update-Q2FY27.js && node src/model.js INDIAMART
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'INDIAMART', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'INDIAMART.json'), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'INDIAMART.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-28';
if (M.meta.asOf !== DATE) throw new Error(`INDIAMART model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const A0 = M0.research.assumptions, F0 = M0.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 28-Oct-2026).
const SRC = {
  res: { t: 'IndiaMART Q2FY27 audited consolidated and standalone results, filed with NSE/BSE 27-Oct-2026, as reported by Free Press Journal (27-Oct-2026, 16:08 IST)', url: 'https://www.freepressjournal.in/business/indiamart-q2-fy27-profit-rises-10-to-908-crore-revenue-climbs-96-to-4286-crore' },
  deck: { t: 'IndiaMART Q2FY27 earnings presentation (legal-entity view, standalone and Busy financials, operating metrics), filed with NSE/BSE 27-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=782dfddd-f1c7-45e3-90a8-ead8ebf2ee1b.pdf' },
  call: { t: 'IndiaMART Q2FY27 earnings webinar, 27-Oct-2026 17:00 IST (live; transcript later filed with NSE/BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=21603cd3-b927-41cd-a6bd-d5eb58b97a49.pdf' },
  pr: { t: 'IndiaMART Q2FY27 press release, via Investment Guru India (27-Oct-2026, 17:07 IST)', url: 'https://investmentguruindia.com/newsdetail/indiamart-intermesh-limited-releases-q2fy27-results-reports-consolidated-revenue-rs-429-crore-representing-a-growth-of-10-401459' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closes (NSE); BSE bhavcopies 27-28 Oct-2026', url: 'https://www.screener.in/company/INDIAMART/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the initiation's FY27E path applied to Q2FY26 (same seasonality): each entity's Q2FY26 revenue
// x (1 + FY27E growth); standalone adjusted EBITDA at the FY27E margin (39.5%) less a quarter of FY27E ESOP (Rs30 cr), Busy at 12%,
// other subsidiaries' EBITDA a quarter of -Rs24 cr; associates a quarter of Rs58 cr. Other income: the initiation's FY27E Rs231 cr
// less Q1's Rs106.7 cr, spread over three quarters (the initiation booked Q1's mark-to-market gain inside a 7% year). D&A and lease
// interest a quarter of FY27E; tax 26%.
const g = k => A0.segments.find(s => s.key === k);
const est = { im: 360.3 * (1 + g('im').growth[0] / 100), busy: 29 * (1 + g('busy').growth[0] / 100), oth: 2 * (1 + g('oth').growth[0] / 100) };
est.rev = est.im + est.busy + est.oth;
est.ebitdaCo = est.im * g('im').marginPct[0] / 100 - A0.esop[0] / 4 + est.busy * g('busy').marginPct[0] / 100 - (A0.unallocated[0] - A0.assocShare[0]) / 4;
est.ebitda = est.ebitdaCo - A0.assocShare[0] / 4; est.oi = (F0.otherIncome[0] - 106.7) / 3;
est.pbt = est.ebitda + est.oi - F0.dep[0] / 4 - F0.interest[0] / 4; est.pat = est.pbt * (1 - A0.taxRate[0] / 100); est.eps = est.pat / sh;
est.opPbt = est.pbt - est.oi;
// Actuals (results filing, deck); EBITDA after associates = company EBITDA less the share of associates' losses (= Screener operating profit).
const act = { rev: 428.6, im: 388.8, busy: 37, coll: 443, ebitdaCo: 158.9, assoc: 15.3, oi: -7.6, pbt: 129.4, pat: 90.8, eps: 15.09 };
const q1 = { rev: 414.4, im: 376, busy: 36, coll: 463, ebitdaCo: 146.4, assoc: 14.6, oi: 106.7, pbt: 231.6, pat: 172.2, eps: 28.63 };
const py = { rev: 391.0, im: 360.3, busy: 29, coll: 406, ebitdaCo: 130, assoc: 13.4, oi: 10.2, pbt: 118.6, pat: 82.7, eps: 13.77 };
for (const o of [act, q1, py]) { o.ebitda = o.ebitdaCo - o.assoc; o.opPbt = o.pbt - o.oi; }
const mg = (o, k) => o[k] / o.rev * 100;
const row = (k, key, f = 'n0', extra = {}) => ({ k, a: act[key], e: est[key] ?? null, c: null, y: py[key], q: q1[key], f, ...extra });
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    row('Revenue (₹ cr)', 'rev'),
    row('IndiaMART standalone revenue (₹ cr)', 'im'),
    row('Busy Infotech revenue (₹ cr)', 'busy'),
    row('Collections from customers (₹ cr)', 'coll'),
    row('EBITDA, company basis (₹ cr)', 'ebitdaCo'),
    { k: 'EBITDA margin, company basis (%)', a: mg(act, 'ebitdaCo'), e: mg(est, 'ebitdaCo'), c: null, y: mg(py, 'ebitdaCo'), q: mg(q1, 'ebitdaCo'), f: 'pct', bp: true },
    row('EBITDA after associates (₹ cr)', 'ebitda'),
    row('Other income (₹ cr)', 'oi'),
    row('PBT before other income (₹ cr)', 'opPbt'),
    row('PAT (₹ cr)', 'pat'),
    row('EPS (₹)', 'eps', 'n2'),
  ],
  note: `GAM est. = the initiation's FY27E path on Q2FY26: standalone +${g('im').growth[0]}% at a ${g('im').marginPct[0]}% adjusted margin less ESOP, Busy +${g('busy').growth[0]}% at ${g('busy').marginPct[0]}%, associates' losses ₹${r1(A0.assocShare[0] / 4)} cr, other income ₹${r1(est.oi)} cr (FY27E less Q1, over three quarters), tax ${A0.taxRate[0]}%. Company-basis EBITDA is before the share of associates' losses (₹${act.assoc} cr in Q2); EBITDA after associates is the model's (and Screener's) operating profit. Collections are consolidated. No pre-results consensus or poll was found.`,
  src: [SRC.res, SRC.deck, SRC.scr],
};

// Page template headings are the TCS pilot's ("Industry vertical / Geography, QoQ CC / YoY CC"): here the left table is revenue and
// EBITDA growth by legal entity, the right one collections, billing and deferred-revenue growth; all reported in rupees.
const pcg = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [['IndiaMART standalone revenue', pcg(388.8, 376), pcg(388.8, 360.3)], ['Busy Infotech revenue', pcg(37, 36), 27], ['Consolidated revenue', pcg(428.6, 414.4), pcg(428.6, 391.0)],
    ['Standalone adjusted EBITDA', pcg(161, 156), 28], ['Consolidated EBITDA (company basis)', pcg(158.9, 146.4), 23]],
  geos: [['Standalone collections', pcg(394, 402), 8], ['Consolidated collections', pcg(443, 463), 9], ['Busy billing', pcg(46, 59), 20],
    ['Standalone deferred revenue', pcg(1863, 1858), pcg(1863, 1633)], ['Busy deferred revenue', pcg(155, 146), 40], ['Consolidated deferred revenue', pcg(2029, 2014), 16]],
  kpis: [
    ['Paying suppliers (000)', '217', '218', 'Net −615 in Q2 (Q1: −1,850); −2% YoY; Silver-tier churn'],
    ['ARPU, annualised (₹ 000)', '72', '69', '+10% YoY; top-10% ARPU ₹365K (+12%)'],
    ['Unique business enquiries (mn)', '27', '26', '−14% YoY; active buyers (LTM) 40 mn, −7%'],
    ['Standalone adjusted EBITDA margin (%)', '41.4', '41.5', 'Reported 40.1% after ESOP ₹5 cr (Q1 ₹7 cr); S&M 15% of revenue'],
    ['Employees', '6,098', '6,066', '−6% YoY; +32 QoQ'],
    ['Busy billing / revenue / EBITDA (₹ cr)', '46 / 37 / 4', '59 / 36 / 3', 'EBITDA margin 12% (9%); ~11K new licences; deferred ₹155 cr'],
    ['Share of associates\' losses (₹ cr)', '15.3', '14.6', 'Vyapar, Bizom, SuperProcure, Fleetx and others'],
    ['Cash and treasury (₹ cr)', '3,234', '3,553', 'After ₹361 cr of dividends paid in Q2; strategic stakes ₹808 cr (₹741 cr)'],
    ['Cash from operations (₹ cr)', '135', '163', '+19% YoY; 31% of collections'],
  ],
  src: [SRC.deck, SRC.call],
};

const quotes = [
  ['Dinesh Agarwal, CEO', 'This decrease can primarily be attributed to an elevated churn at the Silver subscription.', 'call'],
  ['Dinesh Agarwal, CEO', 'The Silver level churn, until it improves, we are not pressing pedal on the gross addition.', 'call'],
  ['Dinesh Agarwal, CEO', 'So yes, there might be certain losses that are occurring from Google landing ... So, yes, 10%, 15% decline on that is happening. Some of it is strategic to us and because we want to save our proprietary data.', 'call'],
  ['Dinesh Agarwal, CEO', '... because we are not investing heavily on the sales side. So that\'s why you are seeing elevated margin. As we get better understanding of the churn, we will start to invest in the sales side heavily.', 'call'],
  ['Jitin Diwan, CFO', 'Consolidated other income was negative Rs. 8 crores during the quarter, primarily due to increase in bond yields, which led to MTM losses. We believe that it is notional loss and will reverse in the next few quarters.', 'call'],
  ['Brijesh Agrawal, Whole-Time Director (Busy)', 'From Q3 onwards, you will actually be able to see far more comparable growth rates, which should be in line with the 20% to 30% overall growth rates that we have been seeing.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const sg = k => AS.segments.find(s => s.key === k);
const coM = (eb, sa, as) => eb.map((v, i) => (v + as[i]) / sa[i] * 100); // company-basis margin: before associates' losses
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA after associates (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin, company basis (%)', old: coM(old.ebitda, old.sales, A0.assocShare), neu: coM(F.ebitda, F.sales, AS.assocShare), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
    { k: 'Other income (₹ cr)', old: F0.otherIncome, neu: F.otherIncome, f: 'n0' },
  ],
  drivers: [
    ['Standalone revenue growth (%)', g('im').growth, sg('im').growth],
    ['Standalone adj. EBITDA margin (%)', g('im').marginPct, sg('im').marginPct],
    ['Busy revenue growth (%)', g('busy').growth, sg('busy').growth],
    ['Busy EBITDA margin (%)', g('busy').marginPct, sg('busy').marginPct],
    ['ESOP cost (₹ cr)', A0.esop, AS.esop],
  ],
};
const epsChg = i => { const v = r1((ne[i] / oe[i] - 1) * 100); return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v); };
const coNew = coM(F.ebitda, F.sales, AS.assocShare);

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const out = {
  symbol: 'INDIAMART', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A margin beat hidden by a bond loss; paying suppliers slip again and growth stays all price. Estimates broadly unchanged, BUY retained',
  verdict: `Operations beat (company-basis EBITDA margin ${r1(mg(act, 'ebitdaCo'))}% vs our ${r1(mg(est, 'ebitdaCo'))}%), revenue was a touch light and reported PAT ${Math.abs(Math.round((act.pat / est.pat - 1) * 100))}% below our path on a ₹7.6 cr bond mark-to-market loss. We cut revenue 1-3% and raise margins: EPS ${epsChg(0)}% / ${epsChg(1)}% / ${epsChg(2)}% for FY27-29E. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the upside is ${Math.round(V.upside)}%: BUY.`,
  takeaways: [
    `Revenue ₹${r1(act.rev)} cr (+${pcg(act.rev, py.rev)}% YoY, +${pcg(act.rev, q1.rev)}% QoQ), ${Math.abs(r1((act.rev / est.rev - 1) * 100))}% below our ₹${n0(est.rev)} cr path: standalone ₹389 cr (+7.9%), Busy ₹37 cr (+27%). Collections ₹443 cr (+9%; standalone +8% for a second quarter) and deferred revenue ₹2,029 cr (+16% YoY, but +0.7% QoQ) point to ~8-9% growth, not the ~10% we had.`,
    'Paying suppliers fell for a fourth quarter (−615 to 217K, −2% YoY) on Silver-tier churn while ARPU rose 10% to ₹72K; unique business enquiries fell 14% YoY to 27 mn as IndiaMART put data behind logins and Google\'s AI Overviews took traffic. Management will not push gross additions until Silver churn improves and gives no timing.',
    `Margin beat: company-basis EBITDA ₹${r1(act.ebitdaCo)} cr (+${pcg(act.ebitdaCo, py.ebitdaCo)}% YoY), standalone adjusted margin 41.4% on flat costs and a lower ESOP charge. PAT ₹${r1(act.pat)} cr (+${pcg(act.pat, py.pat)}% YoY) vs our ₹${n0(est.pat)} cr: other income was −₹7.6 cr (our path ₹${n0(est.oi)} cr). PBT before other income, ₹${n0(act.opPbt)} cr, was ${r1((act.opPbt / est.opPbt - 1) * 100)}% above our path.`,
    `What changed: slower revenue (standalone ${sg('im').growth.join('/')}%, Busy ${sg('busy').growth.join('/')}%), higher margins (standalone ${sg('im').marginPct.join('/')}%, ESOP lower) and FY27E other income cut to ₹${n0(F.otherIncome[0])} cr with no bond-loss reversal assumed. EPS ${epsChg(0)}% / ${epsChg(1)}% / ${epsChg(2)}%; method and the 22.5x multiple unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the initiation thesis on both sides. Growth is all price: the paying base fell for a fourth straight quarter (222K at Sep-25, 217K now) and ARPU carried revenue (+10%). The business is also more profitable than we modelled, because management is still not spending to win customers it expects to lose: standalone costs fell 5% YoY and headcount 6%. Management says this is a choice, not a new level: it guides ~33% consolidated EBITDA over the long run and will raise sales spending once it understands Silver churn.',
    `Collections versus revenue: 88-91% of standalone revenue in each of the last five quarters came out of opening deferred revenue, and standalone collections have grown 8% for two quarters. Deferred revenue is +14% YoY mostly because of a large Q4FY26 build (₹1,654 cr to ₹1,832 cr); it rose 0.3% QoQ. Revenue therefore converges on ~8-9% growth: we model standalone +8.5% in FY27E (H2 +8.8%) and +9% in FY28-29E (was 9.5% / 10% / 10%). Busy billing grew 20% (Q1: 10%) against revenue +27% and deferred revenue +40%; management expects 20-30% billing growth from Q3, and we trim Busy revenue growth to ${sg('busy').growth.join('% / ')}%.`,
    `Margins and treasury: we raise the standalone adjusted margin to ${sg('im').marginPct.join('% / ')}% (H1 41.4%; was 39.5%) and cut ESOP cost to ₹${AS.esop.join(' / ')} cr, giving a company-basis EBITDA margin of ${coNew.map(v => v.toFixed(1)).join('% / ')}% (was ${coM(old.ebitda, old.sales, A0.assocShare).map(v => v.toFixed(1)).join('% / ')}%). Cash and treasury was ₹3,234 cr at Sep-26 after ₹361 cr of dividends, plus ₹808 cr of start-up stakes (₹82 cr added in Q2). H1 other income was ₹99 cr; we take H2 at a normal ~7% and do not assume the reversal the CFO expects, which would add up to ~₹6 a share to FY27E EPS. On buybacks management said only that capital allocation is for the board.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA after associates, plus net treasury`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (22.5x P/E on Sep-28E EPS, derived at initiation from IndiaMART's own forward-P/E median since Apr-2021 on EPS before start-up fair-value gains, 36.1x, and the −37% move of the internet and classifieds set). The quarter does not change it: the fall in buyer enquiries was already the bear case, and four weeks on only the earnings move. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 28-Oct-2026 close of ₹${n0(M.price.last)}, which is ${r1(M.price.last / pe.metric)}x Sep-28E EPS. The stock rose 4.2% on 27-Oct before the results (released after the close) and fell 3.4% on 28-Oct.`,
    scen: [['Bear', SC.bear.tp, `${A0.valuation.blend.methods[0].multiple.bear}x: enquiries keep falling to AI search, the base shrinks ~2K a quarter, sales spend rises`], ['Base', V.tp, '22.5x Sep-28E'], ['Bull', SC.bull.tp, `${A0.valuation.blend.methods[0].multiple.bull}x: Silver churn eases, net additions resume, ARPU +10% a year`]],
  },
  risks: [
    'Buyer traffic: unique enquiries −14% YoY; if AI search and login walls keep cutting enquiries, renewals and price rises suffer (management expects a volatile couple of years).',
    'Paying suppliers: a fourth quarterly decline, with no fix or timing for Silver churn; price-led growth can meet resistance, as the Silver price rise did in FY26.',
    'Margin: a return to customer-acquisition spending would pull margins toward the ~33% guidance; our 40% standalone margin for FY28-29E assumes only partial re-investment.',
    'Treasury marks: other income (~29% of FY27E PBT) swings with bond yields (−₹8 cr in Q2, +₹107 cr in Q1); we assume a 7% normal return.',
    'Capital allocation: ₹808 cr in start-up stakes with ~₹60 cr a year of equity losses; IndiaMART Finance is at the pilot stage (no large balance-sheet risk, per management).',
  ],
  estimates,
  keyFinNote: 'Reported EPS includes treasury marks and fair-value gains on start-up stakes (FY26: ₹77.7 cr); estimates assume a 7% treasury return and no fair-value gains.',
  asOfNote: 'Written with information public by the close on 28-Oct-2026: the 27-Oct-2026 audited results and earnings presentation (filed with NSE/BSE), the 27-Oct earnings webinar (17:00 IST; transcript filed later), results-day news and the 28-Oct closing price (Screener.in daily series, NSE). No pre-results consensus, poll or post-results broker note was found in public news by 28-Oct. The operating-metrics tables (template headings "Industry vertical / Geography, CC") show revenue and EBITDA growth by legal entity (left) and collections, billing and deferred-revenue growth (right), as reported in rupees.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`INDIAMART Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} EBITDAco ${r1(est.ebitdaCo)} (${r1(mg(est, 'ebitdaCo'))}%) OI ${r1(est.oi)} PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${act.ebitdaCo}/${act.oi}/${act.pat}; EPS chg ${[0, 1, 2].map(epsChg).join('/')}; co margin new ${coNew.map(r1).join('/')}`);

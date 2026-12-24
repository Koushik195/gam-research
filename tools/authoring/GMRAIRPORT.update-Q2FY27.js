// GMR Airports Q2FY27 results update (dated 29-Oct-2026, the trading day after the 28-Oct-2026 results; the investor
// presentation was filed with BSE/NSE at 22:30 IST on 28-Oct). Writes data/raw/GMRAIRPORT/research/updates/Q2FY27.json,
// read by public/update.html. New estimates, target and scenarios come from data/models/GMRAIRPORT.json; the old ones
// are the initiation's (history.json events[0], public/frozen/GMRAIRPORT.json for the old SOTP inputs).
// Usage: node src/model.js GMRAIRPORT && node tools/authoring/GMRAIRPORT.update-Q2FY27.js && node src/model.js GMRAIRPORT
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GMRAIRPORT', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GMRAIRPORT.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'GMRAIRPORT.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const SEG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`GMRAIRPORT model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

const SRC = {
  ppt: { t: 'GMR Airports Q2FY27 investor presentation, filed with BSE/NSE 28-Oct-2026 (consolidated Annexure A; Delhi, Hyderabad, Goa Annexures D-F; slides 14-23)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=7efbfbce-bb58-4e6e-a6e8-c69dd1058442.pdf' },
  call: { t: 'GMR Airports Q2FY27 earnings call (held after the 28-Oct-2026 results; reported as 28 or 29-Oct-2026), as summarised by CompoundingAI and Sovrenn (29-Oct-2026); no official transcript by the update date', url: 'https://www.sovrenn.com/knowledge/gmr-airports-q2-fy27-concall-1-million-sq-ft-delhi-leasing-outlook' },
  news: { t: 'Kotak Neo results news, 29-Oct-2026 (net profit Rs65.4 cr, revenue Rs4,095.4 cr)', url: 'https://www.kotakneo.com/news/stocks/gmr-airports-q2-results-net-profit-rises-86-percent-in-fy27/' },
  scr: { t: 'Screener.in quarterly results (consolidated; profit to owners = "Profit for EPS") and daily closes', url: 'https://www.screener.in/company/GMRAIRPORT/consolidated/' },
};

// Segment actuals, Rs crore, on the initiation's basis: airport revenue = aero + non-aero + CPD rentals (before revenue
// share); airport EBITDA = company EBITDA (after revenue share) less the airport's other income. Platform = consolidated
// less the three airports. Presentation figures are Rs mn.
const q2 = {
  sales: 4095.4, coEbitda: 1568.6 - 93.1,
  delRev: 777.5 + 1026.2 + 248.0, delEbitda: 758.5 - 31.8,
  hydRev: 387.9 + 214.3, hydEbitda: 401.6 - 30.0,
  goaRev: 76.1 + 19.6 + 3.3, goaEbitda: 24.4 - 5.1,
  interest: 993, pbt: 137, pat: -15, oi: 143,
};
q2.othRev = q2.sales - q2.delRev - q2.hydRev - q2.goaRev;
q2.othEbitda = q2.coEbitda - q2.delEbitda - q2.hydEbitda - q2.goaEbitda;
const Q = k => SEG.quarterly.find(x => x.q === k);
const q1 = { ...Q('Q1FY27'), interest: 938, pat: 91 }, q2p = { ...Q('Q2FY26'), interest: 1043, pat: -37 };

// GAM's implied Q2 estimate: Q2FY26 segment revenue grown at the initiation's FY27E rate (Delhi +9%, Hyderabad -3%,
// Goa +20%, platform +18%) at the FY27E segment margins (36%, 58%, 30%, 32%); finance cost, depreciation and other
// income at a quarter of FY27E (Rs3,900 / 2,009 / 650 cr) and the 55% tax-plus-minorities rate.
const g = { del: [9, 36], hyd: [-3, 58], goa: [20, 30], oth: [18, 32] };
const est = {};
for (const k of Object.keys(g)) { est[k + 'Rev'] = q2p[k + 'Rev'] * (1 + g[k][0] / 100); est[k + 'Ebitda'] = est[k + 'Rev'] * g[k][1] / 100; }
est.sales = est.delRev + est.hydRev + est.goaRev + est.othRev;
est.coEbitda = est.delEbitda + est.hydEbitda + est.goaEbitda + est.othEbitda;
est.interest = 3900 / 4;
est.pbt = est.coEbitda + 650 / 4 - est.interest - 2009.4 / 4;
est.pat = est.pbt * 0.45;
const mg = (o, r = 'sales', e = 'coEbitda') => o[e] / o[r] * 100;

const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: q2.sales, e: est.sales, c: null, y: q2p.sales, q: q1.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: q2.coEbitda, e: est.coEbitda, c: null, y: q2p.coEbitda, q: q1.coEbitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(q2), e: mg(est), c: null, y: mg(q2p), q: mg(q1), f: 'pct', bp: true },
    { k: 'Delhi revenue (₹ cr)', a: q2.delRev, e: est.delRev, c: null, y: q2p.delRev, q: q1.delRev, f: 'n0' },
    { k: 'Delhi EBITDA margin (%)', a: mg(q2, 'delRev', 'delEbitda'), e: mg(est, 'delRev', 'delEbitda'), c: null, y: mg(q2p, 'delRev', 'delEbitda'), q: mg(q1, 'delRev', 'delEbitda'), f: 'pct', bp: true },
    { k: 'Hyderabad revenue (₹ cr)', a: q2.hydRev, e: est.hydRev, c: null, y: q2p.hydRev, q: q1.hydRev, f: 'n0' },
    { k: 'Platform & others revenue (₹ cr)', a: q2.othRev, e: est.othRev, c: null, y: q2p.othRev, q: q1.othRev, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: q2.interest, e: est.interest, c: null, y: q2p.interest, q: q1.interest, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: q2.pat, e: est.pat, c: null, y: q2p.pat, q: q1.pat, f: 'n0' },
  ],
  note: `GAM est. = Q2FY26 grown at the initiation's FY27E segment rates (Delhi +9%, Hyderabad -3%, Goa +20%, platform +18%) at FY27E margins (36 / 58 / 30 / 32%), a quarter of FY27E finance cost, depreciation and other income, and the 55% tax-plus-minorities rate. EBITDA on Screener's basis (company EBITDA less other income: ₹${n0(q2.coEbitda)} cr vs the company's ₹1,569 cr). Reported PAT incl. minorities ₹65 cr; to owners a ₹15 cr loss. No consensus poll found.`,
  src: [SRC.ppt, SRC.scr, SRC.news],
};

const pct = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [
    ['Revenue: Delhi airport', pct(q2.delRev, q1.delRev), pct(q2.delRev, q2p.delRev)],
    ['Revenue: Hyderabad airport', pct(q2.hydRev, q1.hydRev), pct(q2.hydRev, q2p.hydRev)],
    ['Revenue: Mopa-Goa airport', pct(q2.goaRev, q1.goaRev), pct(q2.goaRev, q2p.goaRev)],
    ['Revenue: Platform, new airports, others', pct(q2.othRev, q1.othRev), pct(q2.othRev, q2p.othRev)],
    ['EBITDA: Delhi airport', pct(q2.delEbitda, q1.delEbitda), pct(q2.delEbitda, q2p.delEbitda)],
    ['EBITDA: Hyderabad airport', pct(q2.hydEbitda, q1.hydEbitda), pct(q2.hydEbitda, q2p.hydEbitda)],
    ['EBITDA: Platform, new airports, others', pct(q2.othEbitda, q1.othEbitda), pct(q2.othEbitda, q2p.othEbitda)],
  ],
  geos: [
    ['Passengers: Delhi (18.1 mn)', -11.2, 2.8],
    ['Passengers: Hyderabad (6.5 mn)', -8.4, -11.0],
    ['Passengers: Mopa-Goa (0.86 mn)', -26.0, -24.0],
    ['Passengers: GAL airports (28.0 mn)', -8.2, 0.6],
    ['Aero yield per pax (₹497)', 12.0, 6.0],
    ['Gross income (₹4,189 cr)', 3.0, 12.0],
  ],
  kpis: [
    ['Delhi EBITDA margin on net income (%)', '66', '61', 'Delhi PAT ₹121 cr (Q1 ₹70 cr); interest flat at ₹394 cr'],
    ['Hyderabad EBITDA margin on net income (%)', '66', '65', 'Hyderabad PAT ₹91 cr (Q1 ₹85 cr); CP4 tariff from 1-Sep-2026'],
    ['Goa PAT (₹ cr)', '(95)', '(74)', 'Traffic -24% YoY; aero revenue +35% YoY as incentives ended'],
    ['Non-aero income per pax (₹)', '772', 'n.a.', '+12% QoQ; Delhi duty-free income ₹554 cr in Q2'],
    ['Delhi cargo terminal income (₹ cr)', '237', 'n.a.', 'EBITDA ₹104 cr; FedEx express terminal licence signed'],
    ['Net debt (₹ bn)', '340', '340', 'Excludes the ₹29.1 bn ADP FCCB; DIAL/GHIAL -₹3.8 bn, Bhogapuram +₹2.0 bn'],
    ['Profit to owners, H1FY27 (₹ cr)', '76', '(249) H1FY26', 'Minorities take ₹80 cr in Q2 (26% of Delhi, Hyderabad)'],
    ['Shares (cr)', '1,066.1', '1,055.9', '102 mn shares to ADP on OCRPS conversion, 29-Sep-2026'],
  ],
  src: [SRC.ppt, SRC.scr],
};

const quotes = [
  ['GMR Airports, Q2FY27 investor presentation (slide 15)', 'Q2 is seasonally a soft quarter – Traffic is stronger in H2.', 'ppt'],
  ['GMR Airports, Q2FY27 investor presentation (Hyderabad)', 'Domestic traffic declined due to route rationalization by airlines.', 'ppt'],
  ['GMR Airports, Q2FY27 investor presentation (Goa)', 'Increase in Aero Revenues driven by normalization of tariffs post discontinuation of special initiative program.', 'ppt'],
  ['GMR Airports, Q2FY27 investor presentation (debt)', 'Net Debt unchanged QoQ at INR 340bn.', 'ppt'],
  ['Management, Q2FY27 call (on capex after Bhogapuram)', 'No more expansion capex, no more new airport capex.', 'call'],
  ['Management, Q2FY27 call (on EBITDA excluding Vizag and Goa)', 'Pretty decent.', 'call'],
  ['Management, Q2FY27 call (on real estate)', 'We are not a pure utility company.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const sN = k => A.segments.find(s => s.key === k);
const OLD = { del: [[9, 10, 10], [36, 37, 38]], hyd: [[-3, 12, 15], [58, 60, 62]], goa: [[20, 12, 12], [30, 32, 33]], oth: [[18, 15, 12], [32, 33, 34]] };
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n2' },
  ],
  drivers: [
    ['Delhi revenue growth (%)', OLD.del[0], sN('del').growth],
    ['Delhi EBITDA margin (%)', OLD.del[1], sN('del').marginPct],
    ['Hyderabad EBITDA margin (%)', OLD.hyd[1], sN('hyd').marginPct],
    ['Goa EBITDA margin (%)', OLD.goa[1], sN('goa').marginPct],
    ['Platform revenue growth (%)', OLD.oth[0], sN('oth').growth],
    ['Platform EBITDA margin (%)', OLD.oth[1], sN('oth').marginPct],
    ['Tax + minorities (% of PBT)', [55, 50, 45], A.taxRate],
    ['Capex (₹ 000 cr)', [1.5, 2.5, 3.0], A.capex.map(c => c / 1000)],
  ],
};

const so = V.sotp, soOld = FZ.forecast.dcf.sotp;
const ebit28 = so.parts.filter(p => p.mult).reduce((s, p) => s + p.metric, 0);
const ebit28o = soOld.parts.filter(p => p.mult).reduce((s, p) => s + p.metric, 0);
const nd = so.parts.find(p => /net debt/.test(p.name)), ndo = soOld.parts.find(p => /net debt/.test(p.name));
const dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'GMRAIRPORT', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Flat traffic, Bhogapuram start-up losses: EBITDA 3% below our path and FY27E profit cut by a third. FY28-29E EBITDA intact, so BUY retained',
  verdict: `A miss on EBITDA and profit, in line on revenue. We cut FY27E profit to owners by ${Math.round((1 - F.pat[0] / old.pat[0]) * 100)}% and trim FY28E, but Sep-28E EBITDA is unchanged (higher Delhi and platform revenue offset lower margins), so the target moves only to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${r1(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(q2.sales)} cr (+${pct(q2.sales, q2p.sales)}% YoY, +${pct(q2.sales, q1.sales)}% QoQ), 1.5% above our path: platform businesses (+${pct(q2.othRev, q2p.othRev)}% YoY: duty free, Delhi cargo, Bhogapuram from 17-Aug) and Delhi non-aero (+20%) offset Hyderabad (-4%) and weak traffic. GAL passengers 28.0 mn, +0.6% YoY, while all-India traffic fell 3.1% in Apr-Sep.`,
    `EBITDA ₹${n0(q2.coEbitda)} cr (+2% YoY, flat QoQ), ${Math.abs(pct(q2.coEbitda, est.coEbitda))}% below our ₹${n0(est.coEbitda)} cr; margin ${r1(mg(q2))}% vs our ${r1(mg(est))}%. The gap is the platform (margin ${r1(mg(q2, 'othRev', 'othEbitda'))}%: Bhogapuram on an ad-hoc tariff, Nagpur costs) and Goa (traffic -24%). Delhi and Hyderabad held up: Delhi EBITDA +${pct(q2.delEbitda, q1.delEbitda)}% QoQ, Hyderabad margin 61.7%.`,
    `Finance cost ₹${n0(q2.interest)} cr (+6% QoQ) as Bhogapuram interest stopped being capitalised; reported PAT ₹65 cr, but after minorities' ₹80 cr share of Delhi and Hyderabad profit, owners lost ₹15 cr (our path: +₹${n0(est.pat)} cr).`,
    `What changed: FY27E EBITDA ${r1((F.ebitda[0] / old.ebitda[0] - 1) * 100)}% and PAT to owners ${r1((F.pat[0] / old.pat[0] - 1) * 100)}% (lower Delhi, Goa and platform margins, higher interest and minorities' share); FY28-29E EBITDA broadly unchanged. Capex FY28-29E cut to ₹2,000 cr a year. The 20.5x EV/EBITDA multiple is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that tariff resets (Delhi CP4 from Apr-2025, Hyderabad CP4 from Sep-2026) and the platform (duty free, cargo, new airports) would carry EBITDA while traffic recovered. Q2 shows the first half working and the second not yet: revenue grew 12% on traffic of +0.6%, but EBITDA only 2%, because the new airports and Goa lose money before full tariffs and traffic. Delhi (EBITDA +10% QoQ) and Hyderabad (margin 62%) did what we expected.',
    `Profit to owners is the weak line. Minorities take 26% of Delhi and Hyderabad profits while Bhogapuram (loss ~₹82 cr in Q2 per the call), Goa (₹95 cr loss) and the holding company's interest are 100% ours: tax plus minorities took 79% of H1 PBT. We raise the FY27E combined rate to 65% (was 55%) and 52% in FY28E; FY27E profit to owners falls to ₹${n0(F.pat[0])} cr (was ₹${n0(old.pat[0])} cr). Bhogapuram's full tariff is expected early in 2027 (call), after which the loss should narrow.`,
    `The valuation barely moves because the miss is in FY27 and below EBITDA: Sep-28E EBITDA is ₹${n0(ebit28)} cr (was ₹${n0(ebit28o)} cr), as faster Delhi (+10%) and platform (+22%) revenue offsets 50-200 bp lower margins. Net debt at Sep-27E rises to ₹${n0(-nd.metric)} cr (was ₹${n0(-ndo.metric)} cr): FY27 capex is higher (H1 already ~₹1,600 cr) and profit lower. With Bhogapuram capitalised, management guides operational capex of ₹1,000-1,500 cr a year and "no more expansion capex"; we cut FY28-29E capex to ₹2,000 cr a year (was ₹2,500 / 3,000 cr), which helps free cash flow from FY28. The TDSAT ruling on Delhi's CP4 tariff (20-Sep-2026; to be implemented within three months unless appealed) remains upside not in our numbers.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${so.parts[0].mult}x Sep-28E EBITDA ₹${n0(ebit28)} cr (was ₹${n0(ebit28o)} cr)`, Math.round((ebit28 * so.parts[0].mult) / sh)],
      ['Less: net debt Sep-27E', `₹${n0(-nd.metric)} cr incl. ADP FCCB and leases (was ₹${n0(-ndo.metric)} cr)`, Math.round(nd.metric / sh)],
      ['Less: minorities', '₹931 cr at book (Mar-26)', Math.round(-931 / sh)],
      ['DCF (cross-check)', `WACC ~${r1(V.wacc)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (20.5x one-year-forward EV/EBITDA on Sep-28E, derived at initiation from GMR Airports' own post-demerger history and the infrastructure set's move) and roll nothing forward: one month on, only the forecasts change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 29-Oct-2026 close of ₹${r1(M.price.last)} (Screener). The stock fell 2.7% on 29-Oct from ₹89.71 on 28-Oct. The DCF stays far below: the engine applies the FY29E 45% tax-plus-minorities rate to perpetuity.`,
    scen: [['Bear', SC.bear.tp, '19.5x; traffic 0-3%, Noida takes share, Hyderabad weak on its flat tariff'], ['Base', V.tp, '20.5x Sep-28E EBITDA'], ['Bull', SC.bull.tp, '21x; traffic 7-8%, Delhi hub and duty free, faster Bhogapuram and Nagpur ramp-up']],
  },
  risks: [
    'Traffic: West Asia disruption, airline route cuts (Hyderabad -11%, Goa -24% in Q2) and high fares; all-India traffic fell 3.1% in Apr-Sep 2026.',
    'Regulation: AERA tariff orders (Bhogapuram CP1, Hyderabad CP4 yield below the old level); an appeal against the Delhi TDSAT ruling.',
    'Competition from Noida (Jewar) for Delhi passengers and cargo.',
    'New airports: Bhogapuram and Nagpur losses last longer if full tariffs or traffic are delayed; Goa remains loss-making.',
    'Leverage: net debt ₹34,000 cr plus the ₹2,910 cr ADP FCCB; interest takes most of EBITDA, and the remaining OCRPS/FCCB conversions dilute owners.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the 28-Oct-2026 results and investor presentation, the earnings call as summarised on 29-Oct-2026, results-day news, and the 29-Oct closing price (Screener.in). No official call transcript or post-results broker notes were used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`GMRAIRPORT Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.coEbitda)} vs act ${Math.round(q2.coEbitda)}; est PAT ${Math.round(est.pat)} vs act ${q2.pat}; Sep-28E EBITDA ${Math.round(ebit28)} (was ${Math.round(ebit28o)}), net debt ${Math.round(-nd.metric)} (was ${Math.round(-ndo.metric)})`);

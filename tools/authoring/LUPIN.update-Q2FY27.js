// LUPIN Q2FY27 results update (dated 5-Nov-2026, the trading day after the 4-Nov-2026 results and earnings call).
// Writes data/raw/LUPIN/research/updates/Q2FY27.json, read by public/update.html. Numbers that come from the
// model (new estimates, target, scenarios) are read from data/models/LUPIN.json; the old estimates are the
// initiation's, from history.json. Usage: node src/model.js LUPIN && node tools/authoring/LUPIN.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'LUPIN', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'LUPIN.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`LUPIN model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 5-Nov-2026). The call was held on 4-Nov-2026; its transcript was filed on 6-Nov,
// so quotes are cited to the call. Broker notes are those dated 5-Nov-2026.
const SRC = {
  ppt: { t: 'Lupin Q2FY27 investor presentation, filed with NSE/BSE on 4-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=713a7892-0108-47b5-92e4-56172fbe7b40.pdf' },
  call: { t: 'Lupin Q2FY27 earnings call, 4-Nov-2026 (transcript filed with NSE/BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=127cb475-d1ef-4b06-8d8b-32aab249461a.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closing prices', url: 'https://www.screener.in/company/LUPIN/consolidated/' },
  pl: { t: 'PL Capital, Lupin Q2FY27 result update, 5-Nov-2026 (Accumulate, TP Rs2,250)', url: 'https://www.plindia.com/pl-research/lupin-lpc-in-q2fy27-result-update-us-to-remain-weak-in-h2-accumulate/' },
  axis: { t: 'Axis Direct, 5-Nov-2026 (Hold, TP Rs2,180), via Trendlyne', url: 'https://trendlyne.com/research-reports/stock/804/LUPIN/lupin-ltd/' },
};

// GAM's implied Q2FY27 estimate = the initiation path (assumptions.json at 30-Sep-2026): US USD1,170 mn for FY27E less
// Q1's USD366 mn spread evenly over Q2-Q4 (USD268 mn) at Rs95.0/US$; other markets at their FY27E growth on the
// Q2FY26 base (India +13%, other developed +39%, emerging +16%, API +6%; Q2FY26 bases backed out of the reported YoY
// growth); other operating income Rs260 cr less Q1's Rs60 cr over three quarters. EBITDA (company definition plus other
// operating income, as the model) at the stated Q2-Q4 margin of 23.8%. PAT adds a quarter of FY27E other income
// (Rs494 cr), less the engine's D&A path (FY27E Rs1,628 cr less Q1 Rs453 cr, over three quarters) and finance cost
// (Rs440 cr less Q1 Rs110 cr, over three quarters), tax 27.5%, minorities 0.4%.
const q2fy26 = { india: 2077.7, odm: 1182.3 / 1.46, em: 890.8 / 0.96, api: 308.6 / 1.20 };
const est = { usd: (1170 - 366) / 3 };
est.us = est.usd * 95.0 / 10;
est.rev = est.us + q2fy26.india * 1.13 + q2fy26.odm * 1.39 + q2fy26.em * 1.16 + q2fy26.api * 1.06 + (260 - 59.7) / 3;
est.ebitda = est.rev * 0.238;
est.pat = (est.ebitda + 494 / 4 - (1628 - 452.9) / 3 - (440 - 109.6) / 3) * (1 - 0.275) * (1 - 0.004);
est.eps = est.pat / sh;
// Actuals (presentation and call): revenue from operations incl. other operating income; EBITDA excl. forex and other
// income plus other operating income (Rs41.8 cr Q2FY27, Rs59.7 cr Q1FY27, Rs216.1 cr Q2FY26); net income after minorities.
const act = { rev: 7827.3, usd: 317, india: 2383.6, ebitda: 1957.4 + 41.8, pat: 1155.3, eps: 25.26 };
const q1 = { rev: 8276.9, usd: 366, india: 2379.6, ebitda: 2463.5 + 59.7, pat: 1415.0, eps: 30.95 };
const ly = { rev: 7047.5, usd: 314, india: 2077.7, ebitda: 2137.6 + 216.1, pat: 1477.9, eps: 32.36 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'US sales (US$ m)', a: act.usd, e: est.usd, c: null, y: ly.usd, q: q1.usd, f: 'n0' },
    { k: 'India sales (₹ cr)', a: act.india, e: q2fy26.india * 1.13, c: null, y: ly.india, q: q1.india, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0', note: 'PL Capital: in line with its estimate' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Net income (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation (US US$268 m a quarter in Q2-Q4 at ₹95.0/US$, other markets at FY27E growth, EBITDA margin 23.8%). EBITDA = company definition (excl. forex and other income) plus other operating income, as in our model; company-basis margin on net sales 25.1% (Q2FY26 31.3%, Q1FY27 30.0%). Net income after minorities. No pre-results consensus found; PL Capital called EBITDA in line with its estimate. D&A ₹486 cr vs ~₹392 cr on our path absorbed part of the operating beat.`,
  src: [SRC.ppt, SRC.call, SRC.scr, SRC.pl],
};

// Market and regional growth (₹, as reported; the page's column headings read "CC" but these are rupee figures).
const ops = {
  verticals: [['US (US$)', -13.4, 1.0], ['US (₹)', null, 9.3], ['India', 0.2, 14.7], ['India Rx (core)', null, 13.8], ['Other developed markets', null, 46.0], ['Emerging markets', null, -4.0], ['API', null, 20.0]],
  geos: [['North America', null, 10], ['EMEA', null, 40], ['APAC', null, 43], ['India', null, 15], ['API', null, 20]],
  kpis: [
    ['US sales (US$ m)', '317', '366', '−13.4% QoQ in constant currency: Tolvaptan prices fell as two more generics entered; Mirabegron "relatively stable"'],
    ['Gross margin (%)', '74.2', '74.6', 'No Q1 hedge drag (forwards at ₹89-90); India mix; Middle East input costs'],
    ['EBITDA margin, company basis (%)', '25.1', '30.0', 'On net sales; FY27 guidance ~24-25% reiterated'],
    ['R&D (₹ cr; % of sales)', '618 (7.9%)', '608 (7.4%)', 'FY27 guided ~8% of sales'],
    ['Employee cost (% of sales)', '18.3', '–', 'Q2FY26: 16.2%; increments and field-force expansion'],
    ['India Rx growth, H1 (%)', '14.4', '–', 'IPM 14.3%; chronic +19.5% vs IPM 17.2%; chronic share ~66%'],
    ['Other operating income (₹ cr)', '42', '60', 'Q2FY26: ₹216 cr; lower PLI export benefits'],
    ['Net cash (₹ cr)', '3,349', '4,636 (Mar-26)', 'VISUfarma payment and dividend'],
    ['Working capital (days)', '87', '90', 'Operating working capital ₹7,542 cr'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Vinita Gupta, CEO', 'We remain committed to our FY27 margin guidance of around 24-25%, while recognizing that margins are likely to moderate in the coming quarters.', 'call'],
  ['Vinita Gupta, CEO', 'We expect competitive intensity in Tolvaptan to increase further, with the possibility of additional entrants over the coming quarters.', 'call'],
  ['Vinita Gupta, CEO', 'Q2 and Q1 was above our plan. Therefore, we will maintain our guidance and see if we get any upside.', 'call'],
  ['Vinita Gupta, CEO', 'Revenue should remain at a billion dollars plus ... We hope to be able to be at least at a billion dollars plus.', 'call'],
  ['Vinita Gupta, CEO', 'We expect to launch the product in the first quarter of FY28, and as we gain traction in the channels that we have targeted, we expect the share to build up.', 'call'],
  ['Ramesh Swaminathan, CFO', 'Secular growth is expected over several quarters, whilst FY28 could potentially be a period of consolidation.', 'call'],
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
    ['US sales (US$ m)', [1170, 1200, 1150], [1170, 1100, 1120]],
    ['INR/US$', [95.0, 97.0, 99.0], [95.0, 97.0, 99.0]],
    ['EBITDA margin (%)', [25.3, 23.8, 23.0], F.ebitda.map((e, i) => r1(e / F.sales[i] * 100))],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside, rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const ch = i => Math.round((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'LUPIN', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `A strong US quarter delays the cliff, but FY28 now looks like a year of consolidation. EPS cut ${-ch(1)}%; target ₹${n0(V.tp)}, downgrade to ${rating}`,
  verdict: `A beat: net income ₹${n0(act.pat)} cr, ${Math.round((act.pat / est.pat - 1) * 100)}% above our path, as US sales held at US$317 m. But management will not raise FY27 US guidance and now talks of FY28 as "consolidation". We keep FY27E, cut FY28E EPS by ${-ch(1)}% and FY29E by ${-ch(2)}%, and lower the target to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(up))}% above it: ${rating} (was ${prev.rating}).`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+11% YoY, −5% QoQ), 5% above our ₹${n0(est.rev)} cr. US US$317 m (−13% QoQ) vs our ~US$268 m: Tolvaptan prices fell with two more generics but Mirabegron held. India +14.7% (Rx +13.8%), other developed markets +46% (VISUfarma, Europe), API +20%; emerging markets −4% (Brazil).`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (company basis 25.1% on net sales) vs our 23.8%; gross margin held at 74.2% as the Q1 hedge drag reversed. Higher D&A (₹486 cr) trimmed the beat at PAT: ₹${n0(act.pat)} cr (−22% YoY) vs our ~₹${n0(est.pat)} cr.`,
    'Guidance unchanged: US US$1.1-1.2 bn for FY27 (H1 US$683 m, so H2 ~US$230-260 m a quarter) and an EBITDA margin of ~24-25% with margins "likely to moderate". Apixaban oral suspension (tentative approval) launches in Q1FY28 with a gradual build-up and extra commercial spend.',
    `What changed: for FY28 management targets only "a billion dollars plus" in the US and calls the year one of "consolidation". We cut FY28E US sales to US$1,100 m (was US$1,200 m) and the FY28E margin by 100 bp to ${r1(F.ebitda[1] / F.sales[1] * 100)}%; the 19x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter was better than our path but the shape of the problem is unchanged. Our initiation argued that Lupin\'s FY26-27 profits rest on three US products (Tolvaptan, Mirabegron, gSpiriva) whose exclusivity is running out. Q2 delayed the fall rather than avoided it: Tolvaptan prices dropped with two more entrants, "a couple" more are expected, and Mirabegron competition widens after Sep-2027. Management held its US$1.1-1.2 bn FY27 guidance despite an H1 of US$683 m, which leaves ~US$245 m a quarter in H2.',
    `FY27E barely moves (EPS ${ch(0) >= 0 ? '+' : ''}${ch(0)}%): a stronger H1 is offset by a lower H2, higher tax (28%) and lower other operating income (PLI). Revenue mix shifts: other developed markets +44% (was +39%), API +10% (was +6%), emerging markets +10% (was +16%). FY28E is where the change sits: the CEO's "at least a billion dollars plus" for US sales includes apixaban, so we cut FY28E US sales by US$100 m and FY29E by US$30 m. Lost high-margin US revenue, apixaban launch spend and IT/AI investment take the FY28E EBITDA margin to ${r1(F.ebitda[1] / F.sales[1] * 100)}% (was 23.8%): FY28E EPS falls ${-ch(1)}% and EPS declines YoY in FY28E.`,
    'What would change our mind: apixaban taking share fast in its ~10-month window, Diazepam/Dulera nasal launches in FY28, or a margin rebuild towards the 29-30% management sees for FY30 as biosimilars and specialty scale. We do not model these until there is launch evidence. FY27E D&A in the engine (~₹1,630 cr) is light against the ₹486 cr Q2 run-rate (FY27E PAT ~₹200 cr generous); FY28-29E D&A already sits above our bottom-up, so the target is not flattered.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, plus Sep-28 net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 19x Sep-28E EPS (Lupin's own forward-P/E median times the pharma sector factor, set at initiation); five weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(up))}% below the 5-Nov-2026 close of ₹${n0(M.price.last)}: SELL by the house rule (initiated at HOLD, −4%). The stock closed at ₹2,008.6 on 4-Nov (results day) and ₹1,988.0 on 5-Nov. Post-results the street is higher: PL Capital ₹2,250 (Accumulate, 23x Sep-28E), Axis Direct ₹2,180 (Hold).`,
    scen: [['Bear', SC.bear.tp, '17x: US base keeps eroding towards US$975 m by FY29, apixaban short-lived, margin to ~20%'], ['Base', V.tp, '19x Sep-28E'], ['Bull', SC.bull.tp, '22.5x: apixaban a Tolvaptan-sized product, nasal sprays and biosimilars land, US back above US$300 m a quarter']],
  },
  risks: [
    'Upside: apixaban oral suspension gains share faster or keeps a longer tail; more exclusive launches (Diazepam, Dulera, ivacaftor) in FY28.',
    'Upside: Tolvaptan pricing holds better than feared or Mirabegron competition is delayed beyond Sep-2027.',
    'India: the 1.2-1.3x IPM target slips further (H1 ~1.0x; respiratory inhalers slow).',
    'M&A: management could add up to ~₹20,000 cr of debt-funded acquisitions (specialty in Europe/US, India); value depends on price.',
    'Compliance: Pithampur Unit II (OAI) remediation; rupee moves (each ₹1/US$ ≈ ₹110 cr of US revenue).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 results, investor presentation and earnings call, broker notes of 5-Nov, and the 5-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`LUPIN Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS chg ${[0, 1, 2].map(ch)}`);

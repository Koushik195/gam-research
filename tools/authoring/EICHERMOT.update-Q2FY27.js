// Eicher Motors Q2FY27 results update (dated 16-Nov-2026, the trading day after the results of Fri 13-Nov-2026,
// board meeting ended 15:45 IST, after market hours; analyst call the same day).
// Writes data/raw/EICHERMOT/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/EICHERMOT.json; old estimates are the initiation's, from history.json.
// Assumptions were revised by hand (see _q2Why notes in assumptions.json; the SOTP multiples are kept and the implied
// consolidated P/E recomputed from EICHERMOT.ctx.js). EICHERMOT.sotp.js is NOT re-run: it would re-derive the multiples
// on prices to 16-Nov. Usage: node src/model.js EICHERMOT && node tools/authoring/EICHERMOT.update-Q2FY27.js && node src/model.js EICHERMOT
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'EICHERMOT', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'EICHERMOT.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-16';
if (M.meta.asOf !== DATE) throw new Error(`EICHERMOT model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, AS = M.forecast.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 16-Nov-2026 close). No verbatim transcript was found (eicher.in had not posted it at the
// time of writing); call statements are as reported by the CompoundingAI call summary of 13-Nov-2026.
const SRC = {
  ip: { t: 'Eicher Motors Q2FY27 investor presentation, filed with BSE/NSE 13-Nov-2026', url: 'https://www.eicher.in/content/dam/eicher-motors/investor/disclosures-under-regulation-46/disclosure-under-sub-regulation%288%29-of-regulation-30/investor-presentation-november-13-2026.pdf' },
  nt: { t: 'NiftyTrader, 13-Nov-2026 21:17 IST (results, standalone, LSEG consensus via Reuters)', url: 'https://www.niftytrader.in/markets/eicher-motors-q2-results-profit-rises-15/' },
  eb: { t: 'Equitybulls, 13-Nov-2026 22:42 IST (company press release: RE and VECV figures, quotes)', url: 'https://www.equitybulls.com/news/378898/eicher-motors-delivers-best-ever-quarter-with-highest-ever-revenue-and-ebitda' },
  call: { t: 'Eicher Motors Q2FY27 analyst call, 13-Nov-2026, as summarised by CompoundingAI (13-Nov-2026)', url: 'https://compoundingai.in/market-news/eichermot-q2-fy27-earnings-call' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closes', url: 'https://www.screener.in/company/EICHERMOT/consolidated/' },
  mosl: { t: 'Motilal Oswal post-results note, 14-Nov-2026 (Neutral, TP ₹7,420), via DSIJ', url: 'https://insights.dsij.in/markets/reports/report-details/eicher-motors-ltd/46191' },
  isec: { t: 'ICICI Securities post-results note, 16-Nov-2026 (Buy, TP ₹9,000), via DSIJ', url: 'https://insights.dsij.in/markets/reports/report-details/eicher-motors-ltd/46195' },
};

// GAM's implied Q2 estimate (the initiation path): FY27E less Q1 actual, split over Q2-Q4 by FY26's Q2-Q4 shares.
// Revenue: (27,714 − 6,632) × 6,172/18,366; EBITDA margin = remaining FY27E EBITDA / remaining revenue
// ((6,707 − 1,591) / 21,082 = 24.3%); PAT: (6,072 − 1,463) × 1,369/4,310; VECV share: (838 − 168) × 135/641.
const q1 = { rev: 6632, ebitda: 1591, pat: 1463, eps: 53.28, jv: 168 };
const q2fy26 = { rev: 6172, ebitda: 1512, pat: 1369, eps: 49.93, jv: 135, units: 327067 };
const est = { rev: (init.estimates.sales[0] - q1.rev) * 6172 / (6172 + 6114 + 6080) };
est.ebitda = est.rev * (init.estimates.ebitda[0] - q1.ebitda) / (init.estimates.sales[0] - q1.rev);
est.pat = (init.estimates.pat[0] - q1.pat) * 1369 / (1369 + 1421 + 1520); est.eps = est.pat / sh;
est.jv = (838 - q1.jv) * 135 / (135 + 506);
const act = { rev: 7422, ebitda: 1760, pat: 1573, eps: 57.31, jv: 186, units: 376722 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'RE volume (units)', a: act.units, e: null, c: null, y: q2fy26.units, q: null, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: 7346, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'VECV profit share (₹ cr)', a: act.jv, e: est.jv, c: null, y: q2fy26.jv, q: q1.jv, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: 1626, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the initiation path: FY27E less Q1 actual, spread over Q2-Q4 by FY26 seasonality (EBITDA margin 24.3% on the rest of the year). Consensus = LSEG (via Reuters) for revenue and PAT. Volumes are monthly-release (dispatch) basis; Q1FY27 is reported on the financial-statement basis (332,940), so no QoQ.',
  src: [SRC.nt, SRC.eb, SRC.scr],
};

const ops = {
  verticals: [
    ['RE motorcycles, total (YoY volume)', null, 15.2], ['RE domestic (YoY volume)', null, 16], ['RE exports (YoY volume)', null, 12.3],
    ['VECV CVs >2.0T (YoY volume)', null, 28.2], ['VECV revenue (YoY)', null, 24.0], ['VECV EBITDA (YoY)', null, 22.7],
  ],
  geos: [
    ['Consolidated revenue', 11.9, 20.3], ['Standalone revenue (RE India)', null, 21.3], ['Consolidated EBITDA', 10.6, 16.4], ['Consolidated PAT', 7.5, 14.9], ['Standalone PAT', null, 9.7],
  ],
  kpis: [
    ['Revenue per motorcycle (₹)', '197,014', '188,708 (Q2FY26)', '+4.4% YoY: price rises (2.8% Jan-Apr), allied growth; standalone ASP +0.5% QoQ'],
    ['Raw-material cost (₹ cr)', '4,211', '3,377 (Q2FY26)', '+24.7% vs revenue +20.3%: aluminium, steel, currency; ~50% offset by price'],
    ['RE share of mid-size motorcycles, India (%)', '~84', '', 'H1FY27, SIAM; 9.4% of the Indian motorcycle market in Jul-Sep 2026'],
    ['Installed capacity (mn units a year)', '~1.65', '~1.5', 'Cheyyar module 1 in Q2; module 2 brought forward to Q4FY27 (~1.8 mn), module 3 Q2FY28 (~2.0 mn)'],
    ['Bookings and enquiries (YoY)', '+20-21%', '', 'Post-festive enquiries back to double-digit growth; 450/650cc bookings back to pre-GST levels'],
    ['VECV PAT (₹ cr)', '342', '249 (Q2FY26)', '+37%; EBITDA ₹588 cr (margin ~7.8%), revenue ₹7,569 cr; SCV volume 1,763 (244)'],
    ['VECV share of LMD trucks / buses (%)', '33.6 / 15.2', '34.8 / 16.2 (Q2FY26)', 'Volume growth with some share loss in LMD and buses; HD trucks 8.8% (9.5%)'],
  ],
  src: [SRC.ip, SRC.nt, SRC.eb, SRC.call],
};

const quotes = [
  ['B. Govindarajan, MD, Eicher Motors & CEO, Royal Enfield', 'Q2 of FY27 has been the best-ever quarter for Eicher Motors, with both Royal Enfield and VECV delivering solid performances.', 'eb'],
  ['B. Srinivas, MD & CEO, VECV', 'VECV achieved its best-ever Q2 sales, with 28,071 units sold, an increase of 28.2%.', 'eb'],
  ['B. Govindarajan (reported)', 'About 50% of the commodity impact is covered through price increases; the ~0.7% October rise does not fully offset aluminium, currency and steel.', 'call'],
  ['Vidhya Srinivasan, CFO (reported)', 'No forward margin guidance, given commodity volatility; the focus is absolute profit and growth rather than a margin band.', 'call'],
  ['B. Govindarajan, on EVs', 'Not in any ... rush; no science showing adoption within 3 or 5 years; we are in for a long haul.', 'call'],
  ['B. Srinivas, VECV, on the outlook', 'The Q4 outlook appears to be quite robust.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OLD_AS = { vol: [15.8, 10, 8.79], rpu: [2.24, 2.38, 2.29], mg: [24.2, 24.8, 25] };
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
    ['RE volume growth (%)', OLD_AS.vol, AS.volume.growth],
    ['Revenue per motorcycle growth (%)', OLD_AS.rpu, AS.revPerUnitGrowth],
    ['EBITDA margin (%)', OLD_AS.mg, AS.ebitdaMargin],
  ],
};
const epsChg = ne.map((v, i) => (v / oe[i] - 1) * 100);

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'EICHERMOT', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-13', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Record volumes, thinner margins: Royal Enfield grows into its capacity but commodities bite. SELL retained',
  verdict: `Ahead of our (conservative) path on volume and VECV, below the street on profit and margin. We raise FY27-29E EPS by ${r1(Math.min(...epsChg))}-${r1(Math.max(...epsChg))}% (volume up, margin down 40 bp) and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} that is ${Math.round(V.upside)}% downside: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+20.3% YoY, +11.9% QoQ): record 376,722 motorcycles (+15.2%; domestic +16%, exports +12.3%) and revenue per bike +4.4%. 5% above our path and 1% above LSEG consensus (₹7,346 cr).`,
    `EBITDA margin 23.7% (−78 bp YoY, −28 bp QoQ; our path 24.3%): raw materials +24.7% against revenue +20.3%, and management says price rises cover only ~50% of the commodity hit. PAT ₹${n0(act.pat)} cr (+14.9%) beat our path by ${Math.round((act.pat / est.pat - 1) * 100)}% but missed LSEG (₹1,626 cr) by 3%.`,
    `VECV was the upside: volume +28%, PAT ₹342 cr (+37%), Eicher share ₹186 cr vs our ~₹${Math.round(est.jv)} cr path. We raise VECV FY27E volume growth to 16% (was 10%).`,
    'What changed: demand is stronger and capacity arrives sooner (module 2 brought forward to Q4FY27, ~1.8 mn), so FY27E volume rises to +17.6% (was +15.8%); but margin guidance is gone and we cut EBITDA margin 40 bp a year (FY27E 23.8%). SOTP multiples unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the demand half of the debate and weakens the margin half. Volumes and bookings (+20-21%) are well ahead of what we assumed for the post-GST high base, and Royal Enfield is now adding capacity faster to meet them. We had been cautious that the GST cut was a one-off pull-forward; Q2 domestic growth of 16% on top of a 45%-revenue-growth quarter a year ago argues against that, at least for FY27.',
    `Margins are the problem. Consolidated EBITDA margin has gone 25.0% (FY25) → 24.7% (FY26) → 24.0% (Q1) → 23.7% (Q2), and management now says it targets absolute profit rather than a margin band, while only half of the commodity hit is being passed on. We model 23.8% / 24.4% / 24.7% for FY27-29E (was 24.2 / 24.8 / 25.0), still below the pre-results street (25.2-25.5% for FY28E). Net, FY27E EPS rises to ₹${r1(ne[0])} (was ₹${r1(oe[0])}). The upgrade is VECV: at Royal Enfield, higher volume and the lower margin roughly cancel (FY27E EBITDA ₹${n0(F.ebitda[0])} cr vs ₹${n0(old.ebitda[0])} cr).`,
    'VECV: Eicher\'s share of VECV profit is now ~₹920 cr for FY27E (was ₹838 cr) on 16% volume growth and an 8.8% EBITDA margin. VECV gained volume but lost share in LMD trucks and buses; the second half faces the GST-boosted base of H2FY26.',
  ],
  valuation: {
    rows: [
      ['SOTP (primary)', `RE ${AS.sotp.reMultiple.base}x + VECV ${AS.sotp.vecvMultiple.base}x Sep-28E EPS = ${pe.mult}x consolidated EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiples (Royal Enfield 23.5x and VECV 16.5x Sep-28E EPS, derived at initiation from each business's forward-P/E median and the auto sector's de-rating); the implied consolidated P/E slips to ${pe.mult}x from 22.53x only because VECV, on the lower multiple, is a larger share of EPS. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 16-Nov-2026 close of ₹${n0(M.price.last)}; the stock fell 0.7% on the day after the results (₹7,650 on 13-Nov). Post-results brokers by 16-Nov: Motilal Oswal Neutral ₹7,420, ICICI Securities Buy ₹9,000; our target is below both.`,
    scen: [['Bear', SC.bear.tp, 'GST pull-forward unwinds from H2FY27, competition in 350-450cc, margin ~23%, CV downturn'], ['Base', V.tp, `SOTP ${pe.mult}x Sep-28E`], ['Bull', SC.bull.tp, 'Volumes +3 pts a year faster, margin back to ~26%, RE 25x / VECV 17.5x']],
  },
  risks: [
    'Upside risk to our SELL: volumes keep compounding at ~20% as capacity arrives (1.8 mn from Jan-2027, 2.0 mn by Q2FY28) and the market keeps paying for growth over margin.',
    'Commodities (aluminium, steel) and the rupee: each 100 bp of margin is ~3.5% of FY28E EPS; management passes on only about half.',
    'Competition in 350-450cc (Honda, Triumph-Bajaj, Harley-Hero, Jawa-Yezdi) and a high H2 base after the Sep-2025 GST cut.',
    'VECV: CV cycle, share loss in LMD trucks and buses; the proposed Volvo Financial Services JV (capital outlay).',
    'EV (Flying Flea) and new-plant start-up costs; capital allocation of ~₹20,000 cr of treasury.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Nov-2026: the 13-Nov-2026 results, investor presentation, press release and analyst call (reported summaries), results-day news, brokers\' post-results notes of 14-16 Nov, and the 16-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`EICHERMOT Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} (${r1(mg(est))}%) PAT ${Math.round(est.pat)} JV ${Math.round(est.jv)}; EPS chg ${epsChg.map(r1)}`);

// JK Cement Q2FY27 results update (dated 28-Oct-2026: results 24-Oct-2026, a Saturday; earnings call 27-Oct-2026;
// the update date is the trading day after the call so the call can be cited). Writes
// data/raw/JKCEMENT/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// are read from data/models/JKCEMENT.json; old estimates are the initiation's (history.json).
// Usage: node tools/authoring/JKCEMENT.update-Q2FY27.assump.js && node src/model.js JKCEMENT &&
//        node tools/authoring/JKCEMENT.update-Q2FY27.js && node src/model.js JKCEMENT
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JKCEMENT', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JKCEMENT.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-28';
if (M.meta.asOf !== DATE) throw new Error(`JKCEMENT model as-of is ${M.meta.asOf}; run the .assump.js script and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, S = V.sotp;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cb = A.cementBuild;

const SRC = {
  ppt: { t: 'J. K. Cement Q2FY27 investor presentation and results (BSE/NSE filing, 24-Oct-2026)', url: 'https://www.bseindia.com/stock-share-price/jk-cement-ltd/jkcement/532644/' },
  call: { t: 'J. K. Cement Q2FY27 earnings call, 27-Oct-2026 (Ajay Kumar Saraogi, DMD & CFO; Prashant Seth; transcript filed with BSE/NSE)', url: 'https://www.jkcement.com/transcript-report/' },
  pl: { t: 'PL Capital (Prabhudas Lilladher), JK Cement Q2FY27 result update, 27-Oct-2026 (PLe estimates; BUY, TP Rs6,064)', url: 'https://plindia.com/ResReport/JKCE-27-10-26-PL.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income) and daily prices', url: 'https://www.screener.in/company/JKCEMENT/consolidated/' },
};

// GAM's Q2 estimate = the path stated in the initiation (assumptions._volWhy / _nsrWhy / _eptWhy, 30-Sep-2026):
// grey volume +10% YoY (mid of "Q2-Q4 at +8-12%") on Q2FY26 4.45 MT; white +7.5% (FY27E growth) on 0.56 MT;
// grey realisation flat at the FY27E Rs4,960/t; white revenue/t Rs14,150; other operating revenue 2.4% of net sales;
// EBITDA/t Q1's Rs979 less the ~Rs150/t Q2 cost rise flagged on the Q1 call = Rs830. PAT = EBITDA + other income
// Rs40 cr - finance cost Rs117.5 cr (FY27E Rs470 cr / 4) - depreciation Rs170 cr, taxed at 32%.
const est = { grey: 4.45 * 1.10, white: 0.56 * 1.075, nsr: 4960 };
est.vol = est.grey + est.white;
est.rev = (est.grey * est.nsr / 10 + est.white * 14150 / 10) * 1.024;
est.ebitda = est.vol * 830 / 10; est.ept = 830;
est.pat = (est.ebitda + 40 - 117.5 - 170) * 0.68; est.eps = est.pat / sh;
// Actuals: consolidated (presentation; Screener). PAT attributable to owners (EPS basis; Saifco minorities added back).
const act = { rev: 3733, vol: 5.98, nsr: 4969, ebitda: 507, pat: 173.0, eps: 22.39 };
const q1 = { rev: 4032, vol: 6.60, nsr: 4965, ebitda: 648, pat: 277.5, eps: 35.91 };
const y1 = { rev: 3019, vol: 5.01, nsr: 4838, ebitda: 447, pat: 160.6, eps: 20.78 };
const pl = { rev: 3710, vol: 5.9, ebitda: 477, pat: 170.8, ept: 809 };
for (const o of [est, act, q1, y1, pl]) { o.m = o.ebitda / o.rev * 100; if (!o.ept) o.ept = o.ebitda / o.vol * 10; }
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'PL est.', 'Var. vs PL', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: pl.rev, y: y1.rev, q: q1.rev, f: 'n0' },
    { k: 'Sales volume (MT)', a: act.vol, e: est.vol, c: pl.vol, y: y1.vol, q: q1.vol, f: 'n2' },
    { k: 'Grey realisation (₹/t)', a: act.nsr, e: est.nsr, c: null, y: y1.nsr, q: q1.nsr, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: pl.ebitda, y: y1.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: act.m, e: est.m, c: pl.m, y: y1.m, q: q1.m, f: 'pct', bp: true },
    { k: 'EBITDA per tonne (₹)', a: act.ebitda / act.vol * 10, e: est.ept, c: pl.ept, y: y1.ept, q: q1.ept, f: 'n0' },
    { k: 'PAT, attributable (₹ cr)', a: act.pat, e: est.pat, c: pl.pat, y: y1.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y1.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'Consolidated. GAM est. = the quarterly path implied by the initiation: grey volume +10% YoY, white +7.5%, grey realisation ₹4,960/t, EBITDA/t ₹830 (Q1 ₹979 less the ~₹150/t Q2 cost rise flagged in July), finance cost ₹117.5 cr, tax 32%. No published poll found; the PL Capital pre-result estimate (PLe, in its 27-Oct note) stands in for consensus. Volumes: grey 5.42 MT, white and putty 0.56 MT. EBITDA/t on Screener basis (operating profit / total volume).',
  src: [SRC.ppt, SRC.scr, SRC.pl],
};

const ops = {
  // The page labels these columns "QoQ CC / YoY CC"; here they are QoQ and YoY volume or value growth (%).
  verticals: [['Grey cement volume, 5.42 MT', -9.7, 21.8], ['White cement and putty volume, 0.56 MT', -6.7, 0.0], ['Total volume, 5.98 MT', -9.4, 19.4], ['Grey net sales, ₹2,693 cr', -9.6, 25.1], ['White net sales, ₹868 cr (incl. paints ₹116 cr)', -5.3, 11.4]],
  geos: [['Grey realisation, ₹4,969/t', 0.1, 2.7], ['White revenue per tonne, ₹15,500/t', 3.0, 11.0], ['Fuel cost per kcal, ₹1.71 (standalone)', 11.8, 9.6], ['Fuel cost per tonne, ₹857 (standalone)', 10.2, 8.3], ['Logistics cost per tonne, ₹1,290 (standalone)', -1.9, 4.5]],
  kpis: [
    ['Clinker / cement utilisation (grey, standalone)', '95% / 67%', '76% / 75%', 'Clinker capped: H2 growth depends on the blended mix until Jaisalmer (H1FY28)'],
    ['Trade share / premium share of trade', '71% / 20%', '69% / 18%', 'Blended cement 68% (67%)'],
    ['Fuel mix', '55% Indian coal, 13% AFR, rest pet coke', '', 'Pet coke US$164/t in Sep-26 vs US$118 a year earlier'],
    ['Gross debt / net debt (₹ cr)', '6,255 / 4,571', '5,136 / 3,370 (Mar-26)', 'Net debt/EBITDA 1.95x; peak 2.25-2.35x at end-FY27'],
    ['Capex spent: Jaisalmer / Bikaner / Bhatinda (₹ cr)', '1,831 / 315 / 108', '1,162 (Jaisalmer, Jun-26)', 'Costs ₹3,630 / 565 / 610 cr; all due H1FY28'],
    ['Nathdwara putty plant (0.6 MTPA)', 'Commissioned 12-Aug-26', '', 'White and putty capacity 3.65 MTPA; ~90% utilised in India'],
    ['RMC and construction chemicals revenue', '₹60 cr', '₹50 cr', '23 RMC plants, 50 targeted by Mar-27'],
  ],
  src: [SRC.ppt, SRC.call, SRC.pl],
};

const quotes = [
  ['Ajay Kumar Saraogi, DMD & CFO', 'It would be 23 million tons plus. So if we get 24, it will be better ... barring that, if nothing happens, we will definitely be closer to 24 or something, but as we gave a guidance 23 million, we are confident we\'ll be there.', 'call'],
  ['Ajay Kumar Saraogi, DMD & CFO', 'The total impact from 1.71 ... the cost may go up to closer INR2 ... an impact of INR80-INR90 coming in this quarter and maybe similar amount in the subsequent, in the next quarter.', 'call'],
  ['Ajay Kumar Saraogi, DMD & CFO', 'From mid-September, there has been an overall increase in price of around INR20 per bag, both trade, non-trade combined.', 'call'],
  ['Ajay Kumar Saraogi, DMD & CFO', 'There is a still a requirement of INR10 to INR15 in the price to meet out all the cost increases, because it\'s not only the fuel. The packing cost continues to be very high.', 'call'],
  ['Ajay Kumar Saraogi, DMD & CFO', 'We are not expecting any further increase in the white cement because ... beyond a particular price, you know, the customers are not ready.', 'call'],
  ['Ajay Kumar Saraogi, DMD & CFO', 'The net debt today it\'s about INR4,571 crores. It could peak up to closer to INR6,000 crores.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OLD = { greyVol: [23.3, 25.8, 28.8], greyNsr: [4960, 5035, 5135], whiteVol: [2.58, 2.8, 3.02], ept: [1000, 1080, 1130] };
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
    ['Grey volume (MT)', OLD.greyVol, cb.greyVol],
    ['White and putty volume (MT)', OLD.whiteVol, cb.whiteVol],
    ['Grey realisation (INR \'000/t)', OLD.greyNsr.map(v => v / 1000), cb.greyNsr.map(v => v / 1000)],
    ['EBITDA per tonne (INR \'000)', OLD.ept.map(v => v / 1000), cb.ebitdaPerTonne.map(v => v / 1000)],
  ],
};

const cem = S.parts[0], nd = S.parts[1], mi = S.parts[2];
const up = V.upside, rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'JKCEMENT', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-24', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Volume beat, cost squeeze ahead: higher volumes offset lower EBITDA/t. Target ₹4,390, SELL retained',
  verdict: `A beat on volume (+19% YoY, our +10%), in line on margin. We raise volumes and cut EBITDA/t for a fuel spike, leaving FY28-29E EBITDA within 1% and the target at ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(up))}% above it: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+24% YoY) and EBITDA ₹${act.ebitda} cr (+14%) were ~11% above our path; revenue in line with PL Capital (₹3,710 cr), EBITDA 6% above its ₹477 cr. Grey volume +22% YoY to 5.42 MT on the FY26 capacity additions; white flat at 0.56 MT as the UAE unit lost exports.`,
    `EBITDA/t ₹848 (−5% YoY, −13% QoQ) vs our ₹830: grey realisation flat at ₹4,969/t while fuel rose to ₹1.71/kcal (+12% QoQ). Margin 13.6%, our 13.6%. PAT ₹173 cr (+8% YoY) beat our ₹${n0(est.pat)} cr on volume.`,
    'Guidance: grey "23 million tons plus", "closer to 24" if Diwali, Delhi construction bans and drought spare it; prices +₹20/bag since mid-September but fuel to rise ₹80-90/t in Q3 and again in Q4, and a further ₹10-15/bag is needed to cover costs.',
    'What changed: FY27E grey volume up ~2% and EBITDA/t down 4% (₹960), so FY27E EPS falls 8% (FY28E −3%, FY29E flat); FY28-29E EBITDA/t trimmed ₹10-20 on the higher fuel base and a later Mahan coal block (H1FY29). Net debt peaks near ₹6,000 cr. Multiple (12x Sep-28E EV/EBITDA) unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms both halves of the initiation thesis: JK Cement is taking share (grey +22% YoY against an industry growing high single digits, with clinker at 95% utilisation), but it cannot price through cost inflation. Grey realisation was flat QoQ and EBITDA/t fell 5% YoY even as volume rose a fifth. The beat against our path came from volume, not unit profit.',
    'H2 is a race between price and fuel. The ~₹20/bag (~₹400/t) increase since mid-September would more than cover the ₹80-90/t fuel rise in Q3, if it holds; management itself says another ₹10-15/bag is needed, and price hikes in Rajasthan and Central India have not held through 2026 so far. We keep about half of the increase: H2 grey realisation ₹5,120/t and EBITDA/t ~₹1,000, giving FY27E ₹960 (was ₹1,000). FY27E grey volume rises to 23.7 MT (was 23.3), still below the "closer to 24" upside case.',
    'Further out, the higher fuel base and the Mahan coal block slipping to H1FY29 (was end-FY28) take ₹10-20 off FY28-29E EBITDA/t, offset by ~0.4 MT more volume a year and higher white revenue per tonne (paints, the putty mix). FY28-29E EBITDA moves less than 1%; PAT falls 3% in FY28E on higher finance costs (gross debt ₹6,255 cr, up ₹1,119 cr in six months). Capex: ₹3,500 cr in FY27 and ~₹2,500 cr a year after (was ₹3,000 cr in FY29E).',
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${cem.mult}x Sep-28E EBITDA ₹${n0(cem.metric)} cr`, Math.round(cem.perShare)],
      ['Less: net debt', `Sep-27E (½ Mar-27E + ½ Mar-28E), ₹${n0(-nd.value)} cr`, Math.round(nd.perShare)],
      ['Less: minorities', 'Saifco 40%, Mar-26 book ₹53 cr', Math.round(mi.perShare)],
      ['DCF (cross-check)', `WACC ${r1(V.wacc)}%, terminal growth ${V.terminalGrowth}%`, Math.round(V.perShare)],
    ],
    text: `We keep the method and the multiple: 12x Sep-28E EV/EBITDA (the stock's own forward median of 15.8x cut by the cement sector's 25% de-rating, set at initiation); four weeks on, only the estimates change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(up))}% below the 28-Oct-2026 close of ₹${n0(M.price.last)}. The stock rose 2.7% from ₹4,854 on 23-Oct (the last close before the results) to ₹4,986. PL Capital, the one post-results broker target we found, is at ₹6,064 (BUY, 15x Sep-28E): the gap is the multiple, not the earnings.`,
    scen: [['Bear', SC.bear.tp, '10.5x: new Rajasthan and Central India supply, fuel stays high, EBITDA/t back near ₹860-900'], ['Base', V.tp, '12x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '16x (own median): price hikes stick, fuel eases, EBITDA/t ₹1,170-1,230 in FY28-29E']],
  },
  risks: [
    'Upside: the ₹20/bag price rise holds and the further ₹10-15/bag comes through; Q3 EBITDA/t would then rise, not fall.',
    'Upside: volume "closer to 24" MT in FY27 and a faster ramp-up of Jaisalmer, Bikaner and Bhatinda in FY28.',
    'Upside: the market keeps paying the stock\'s own 15-16x forward multiple (PL values it at 15x) rather than our de-rated 12x.',
    'Downside: pet coke above US$185/t and domestic coal premiums push fuel past ₹2/kcal; packing and diesel costs keep rising.',
    'Balance sheet: net debt to ~₹6,000 cr and 2.3x EBITDA at end-FY27; project delays at Jaisalmer would add interest without volume.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 28-Oct-2026: the 24-Oct-2026 results and investor presentation, the 27-Oct-2026 earnings call, PL Capital\'s 27-Oct-2026 result note, and the 28-Oct closing price (Screener.in). The page\'s key-financials footnote on FY26 one-offs and the "QoQ CC / YoY CC" column labels are generic page text: here the columns are QoQ and YoY growth.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`JKCEMENT Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}`);
console.log('EPS old', oe.map(r1), 'new', ne.map(r1), 'EBITDA', F.ebitda.map(Math.round), 'PAT', F.pat.map(Math.round));

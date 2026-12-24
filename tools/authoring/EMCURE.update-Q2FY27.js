// EMCURE Q2FY27 results update (dated 4-Nov-2026, the trading day after the 3-Nov-2026 results, published during
// market hours, and the 4 pm earnings call). Modelled on TCS.update-Q2FY27.js.
// Writes data/raw/EMCURE/research/updates/Q2FY27.json. New estimates/target come from data/models/EMCURE.json;
// old estimates from history.json (initiation). Usage: node src/model.js EMCURE && node tools/authoring/EMCURE.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'EMCURE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'EMCURE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`EMCURE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 4-Nov-2026). The call was held on 3-Nov-2026 at 4 pm IST; its transcript was
// filed with the exchanges on 6-Nov-2026 and is cited for the call held on 3-Nov.
const SRC = {
  ppt: { t: 'Emcure Q2FY27 results presentation, 3-Nov-2026 (filed with NSE/BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=e68bb867-ce7b-4907-b685-2f92b852319e.pdf' },
  call: { t: 'Emcure Q2FY27 earnings call, 3-Nov-2026 16:00 IST (transcript filed with NSE/BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c91fbb72-7300-4a3f-b941-514b9b4bdc84.pdf' },
  scr: { t: 'Screener.in quarterly results and daily price (consolidated)', url: 'https://www.screener.in/company/EMCURE/consolidated/' },
  news: { t: 'Angel One, results-day report (3-Nov-2026): stock +5% after Q2FY27', url: 'https://www.angelone.in/news/stocks/emcure-pharmaceuticals-share-price-gains-over-5-after-q2-fy27-earnings-results-total-income-up-24-yoy' },
  brk: { t: 'Post-results broker targets dated 4-Nov-2026: Axis Capital Buy ₹2,200, BOB Capital Markets Buy ₹2,544 (Investing.com, Trendlyne)', url: 'https://ca.investing.com/equities/emcure-pharmaceuticals-consensus-estimates' },
};

// GAM's Q2 estimate = the path implied by the initiation (30-Sep-2026): FY27E revenue ₹10,551 cr less Q1 actual
// ₹2,580 cr leaves ₹7,971 cr for Q2-Q4 against ₹7,103 cr a year earlier (+12.2%), applied to Q2FY26 ₹2,270 cr;
// EBITDA margin = the Q2-Q4 average implied by FY27E (₹2,131 cr less Q1 ₹508 cr, over ₹7,971 cr = 20.4%);
// depreciation, interest and other income = (FY27E less Q1) / 3; tax 26%.
const remG = (10551 - 2580) / (2270 + 2363 + 2470);
const est = { rev: 2270 * remG };
est.ebitda = est.rev * (2131 - 508) / (10551 - 2580);
est.dep = (447 - 110) / 3; est.int = (156 - 32) / 3; est.oi = (9 - 2) / 3;
est.pbt = est.ebitda - est.dep - est.int + est.oi; est.pat = est.pbt * 0.74; est.eps = est.pat / sh;
// Actuals: company presentation (EBITDA on the company definition, before other income incl. FX gains); PBT, PAT, EPS
// from the presentation / Screener (PAT attributable to owners).
const act = { rev: 2820.5, ebitda: 574.8, gm: 59.5, pbt: 445.9, pat: 325.1, eps: 17.16 };
const q1 = { rev: 2580.4, ebitda: 508.0, gm: 58.4, pbt: 393.5, pat: 292.5, eps: 15.50 };
const yq = { rev: 2269.8, ebitda: 439.1, gm: 60.8, pbt: 341.4, pat: 251.4, eps: 12.84 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'Gross margin (%)', a: act.gm, e: null, c: null, y: yq.gm, q: q1.gm, f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yq.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: revenue +${r1((remG - 1) * 100)}% YoY (FY27E less Q1, spread over Q2-Q4), EBITDA margin ${r1(mg(est))}%, depreciation ₹${Math.round(est.dep)} cr, interest ₹${Math.round(est.int)} cr, tax 26%. EBITDA on the company definition (before other income and foreign-exchange gains; Screener shows ₹588 cr). Other income ₹16 cr (company, incl. FX) vs ₹39 cr a year ago. No pre-results consensus was found in the sources we could read.`,
  src: [SRC.ppt, SRC.call, SRC.scr],
};

const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  // The page's column headers read "CC"; Emcure reports these in rupees, so the labels say "reported".
  verticals: [['India (reported)', g(1155.3, 1095.3), g(1155.3, 1031.4)], ['International (reported)', g(1665.2, 1485.1), g(1665.2, 1238.3)], ['Total, constant currency (call)', null, 18.5], ['International, constant currency (call)', null, 24]],
  geos: [['Europe incl. UK (reported)', g(604.3, 536.7), g(604.3, 444.4)], ['Canada (reported)', g(431.2, 426.6), g(431.2, 347.6)], ['Rest of world (reported)', g(629.7, 521.8), g(629.7, 446.3)]],
  kpis: [
    ['Gross margin (%)', '59.5', '58.4', '−131 bp YoY on mix (Europe, ARV); +108 bp QoQ'],
    ['R&D (₹ cr; % of revenue)', '111 (3.9%)', '~91 (3.5%)', 'To step up in H2 within the 4-5% FY27 guide'],
    ['India organic growth YoY (%)', '~10', '~6', 'Reported +12%; in-licensed brands high-teens % of India'],
    ['ARV share of rest of world (%)', '~50', '~65-67', 'FY27 ARV share guided 50-55%'],
    ['Net debt (₹ cr)', '1,317', '1,103', '₹551 cr acquisition payouts in H1 (Mantra, Gennova, UK portfolio)'],
    ['Net debt / TTM EBITDA (x)', '0.6', '0.6', 'Net cash by end-FY28 reiterated'],
    ['Capex, H1 cash (₹ cr)', '288', '170 (H1FY26)', 'FY27 guide was ₹400-425 cr (May-2026)'],
    ['Medical representatives', '~4,100-4,200', '', 'No additions planned'],
    ['Product approvals in quarter', '20+', '', 'Liposomal amphotericin B in Brazil and Mexico; lenacapavir filed with WHO and US FDA'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Satish Mehta, Chairman, MD & CEO', 'We now expect revenue growth to exceed 20% compared to mid-teens mentioned earlier. EBITDA margin improvement for the year is now expected to be at the upper end of our guidance range of 75 to 100 basis points.', 'call'],
  ['Piyush Nahar, EVP Corporate Development & Strategy', 'For the full year, I think we should probably end up closer to low-teens growth overall. So, I think the exit of FY \'27, we should be at or above industry growth.', 'call'],
  ['Vikas Thapar, President, Corporate Development, Strategy & Finance', 'On the international business, about 10% has been the currency impact to the top line.', 'call'],
  ['Vikas Thapar', 'On the one hand, we benefited from some favourable currency impact. On the other side, I think some of these costs are wiping out a big chunk, if not most of those gains.', 'call'],
  ['Satish Mehta (on Zuventus)', 'Every reason to believe that the worst is behind us, and we are on the right track.', 'call'],
  ['Satish Mehta (on Poviztra)', 'It\'s not earth-shattering the way it was felt some time back, but we are right there.', 'call'],
  ['Tajuddin Shaikh, CFO', 'We remain committed to our objective of becoming net cash by the end of FY \'28.', 'call'],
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
    ['Revenue growth (%)', [14.6, 11.8, 11.0], F.salesGrowth.slice(-3).map(r1)],
    ['India growth (%)', [10.5, 11, 10.5], [12, 11.5, 10.5]],
    ['Europe growth (%)', [18, 13, 12], [30, 14, 12]],
    ['Canada growth (%)', [15, 12, 11], [20, 12, 11]],
    ['Rest of world growth (%)', [20, 12, 11], [32, 13, 11]],
    ['EBITDA margin (%)', [20.2, 20.8, 21.2], F.ebitda.map((e, i) => r1(e / F.sales[i] * 100))],
  ],
};
const epsChg = ne.map((v, i) => Math.round((v / oe[i] - 1) * 100));

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const sep28 = 0.5 * ne[1] + 0.5 * ne[2];
const out = {
  symbol: 'EMCURE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-03', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Guidance raised to 20%+ growth on a broad beat; EPS up ~${epsChg[1]}%, target to ₹${n0(V.tp)}, but the stock has run: ${rating}`,
  verdict: `A clear beat: revenue ${g(act.rev, est.rev)}% and PAT ${g(act.pat, est.pat)}% above our path, with all four geographies ahead. We raise FY27-29E EPS by ~${epsChg[1]}% and the target by ${Math.round((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; after a 15% two-day rally to ₹${n0(M.price.last)} the upside is ${Math.round(V.upside)}%: ${rating}${rating === prev.rating ? ' retained' : ''}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+24.3% YoY, +9.3% QoQ; ~18.5% in constant currency), ${g(act.rev, est.rev)}% above our ₹${n0(est.rev)} cr. International +34.5% (59% of sales): Europe +36%, Canada +24%, rest of world +41%; India +12% (organic ~10%, up from ~6% in Q1).`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin 20.4% (+103 bp YoY, +69 bp QoQ; our ${r1(mg(est))}%) as gross margin recovered 108 bp QoQ to 59.5% and SG&A grew slower than sales. PAT ₹${n0(act.pat)} cr (+29%) vs our ₹${n0(est.pat)} cr.`,
    'Guidance raised: FY27 revenue growth now "to exceed 20%" (was low-to-mid teens) and margin expansion at the upper end of 75-100 bp. Net debt ₹1,317 cr after ₹551 cr of acquisition payouts; net cash by end-FY28 reiterated.',
    `What changed: FY27E revenue growth to ${r1(F.salesGrowth.slice(-3)[0])}% (was 14.6%) and margin to ${r1(F.ebitda[0] / F.sales[0] * 100)}% (was 20.2%); FY28E +${r1(F.salesGrowth.slice(-3)[1])}%. The 27x Sep-28E P/E is unchanged; at ₹${n0(M.price.last)} the stock trades on ${r1(M.price.last / sep28)}x our Sep-28E EPS.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter answers two questions the initiation left open. India is turning: organic growth went from ~6% in Q1 to ~10%, Zuventus improved sequentially after last year\'s field-force exodus, and management expects to exit FY27 at or above market growth (IPM is running at 14-15%, partly on GLP-1s). And the international engine is broad, not one product: liposomal amphotericin B is "less than 10%" of international sales, with Europe\'s base business, Canadian launches and a 50:50 ARV/non-ARV RoW mix all contributing.',
    'Currency flatters the headline: about 10 points of international growth (~6 points of the group\'s 24%) came from the weaker rupee, and management says higher input, freight and insurance costs absorbed "a big chunk, if not most" of the gain at the gross margin. We therefore raise FY27E sharply (to ~21%, in line with the new guide) but FY28E only to +12.5%, assuming no further currency help and an ARV order book that normalises; FY29E is unchanged at +11%.',
    `Margins: H1 was 20.0%; R&D steps up in H2 (3.9% in Q2, guide 4-5%). We model FY27E ${r1(F.ebitda[0] / F.sales[0] * 100)}% (FY26 19.4% + ~100 bp, the top of the guide) and +60 bp / +40 bp in FY28-29E on operating leverage from a flat ~4,100-4,200-rep field force. Lower net debt than we expected trims interest; capex runs ahead of the ₹400-425 cr guide (H1 ₹288 cr), so we lift FY27E to ₹525 cr. Semaglutide supply to Dr. Reddy\'s in Quebec (expected Nov-2026), the Canadian semaglutide filing, treprostinil in Europe and lenacapavir stay outside our numbers.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x trailing EBITDA at Sep-27E`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 27x Sep-28E EPS, set at initiation from Emcure's own one-year-forward P/E median since Jan-2025 (23.3x) times the pharma sector factor (1.160). The quarter changes earnings, not the evidence for the multiple, and we roll nothing forward five weeks on. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 4-Nov-2026 close of ₹${n0(M.price.last)}: inside the house HOLD band (−5% to +15%). The stock rose 5.0% on 3-Nov (results released in market hours) and 9.3% on 4-Nov, from ₹1,883.5 on 2-Nov to a record close; post-results targets dated 4-Nov range from ₹2,200 (Axis Capital) to ₹2,544 (BOB Capital Markets).`,
    scen: [['Bear', SC.bear.tp, '25.5x: India stays below market, ARV tenders turn, rupee strengthens'], ['Base', V.tp, '27x Sep-28E'], ['Bull', SC.bull.tp, '29x: India 1.2x market, amphotericin B/semaglutide/lenacapavir scale, gross margin ~60%']],
  },
  risks: [
    'Rupee appreciation: ~59% of revenue is international; currency added ~6 points to group growth in Q2.',
    'ARV tender pricing and donor funding (about half of rest-of-world sales in Q2); lumpy order timing.',
    'Liposomal amphotericin B competition in Europe (management expects it "at some point"); site regulatory audits.',
    'Zuventus recovery and Poviztra (semaglutide) ramp slower than hoped; Sanofi in-licensing terms.',
    'Input, freight and insurance costs (Middle East conflict) eroding gross margin; governance flags noted at initiation.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the 3-Nov-2026 results, presentation and earnings call (transcript filed 6-Nov-2026, cited for the call held on 3-Nov), results-day news, broker targets dated 4-Nov, and the 4-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`EMCURE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} vs ${act.rev}, est PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS chg ${epsChg}`);

// DABUR Q2FY27 results update (dated 5-Nov-2026, the trading day after the 4-Nov-2026 results, released after market hours).
// Writes data/raw/DABUR/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/DABUR.json; old estimates are the initiation's (history.json). Usage:
//   node src/model.js DABUR && node tools/authoring/DABUR.update-Q2FY27.js && node src/model.js DABUR
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'DABUR', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'DABUR.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`DABUR model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 5-Nov-2026 close). Dabur's results were released after market hours on 4-Nov-2026; the call was
// held the same day (transcript later filed with BSE/NSE). Figures as reported on results day.
const SRC = {
  pr: { t: 'Dabur India Q2FY27 results and press release, 4-Nov-2026 (after market), as reported by Business Today (4-Nov-2026, 16:56 IST)', url: 'https://www.businesstoday.in/markets/stocks/story/dabur-q2-results-net-profit-rises-12-revenue-at-rs-3563-crore-565730-2026-11-04' },
  ppt: { t: 'Dabur India Q2FY27 investor presentation and filing, 4-Nov-2026, as summarised by Multibagg (cost lines, verticals, countries)', url: 'https://www.multibagg.ai/market-pulse/articles/dabur-q2-revenue-margin-ppt-cmw3657up00a62gtaa3857rc7' },
  call: { t: 'Dabur India Q2FY27 earnings call, 4-Nov-2026 (CEO and CFO; summary by CompoundingAI; transcript filed with BSE/NSE)', url: 'https://compoundingai.in/market-news/dabur-q2-fy27-earnings-call' },
  pti: { t: 'PTI via HDFC Sky, 4-Nov-2026 (profit for the period before minorities ₹498.57 cr)', url: 'https://hdfcsky.com/news/dabur-q2-profit-up-12-pc-at-rs-498-cr-revenue-rises-to-rs-3563-cr' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily price series (5-Nov-2026 close ₹385.00)', url: 'https://www.screener.in/company/DABUR/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the initiation's FY27E less the reported Q1FY27, spread over Q2-Q4 on the FY26 quarterly
// shape: FY27E revenue ₹14,501 cr − Q1 ₹3,764 cr = ₹10,737 cr for Q2-Q4 vs ₹9,788 cr in Q2-Q4FY26 (+9.7%), so Q2 = Q2FY26
// ₹3,191 cr x 1.097. EBITDA: (₹2,705 − 741) cr / ₹10,737 cr = 18.29% for Q2-Q4 (FY26: 18.22%), scaled to Q2's FY26 margin
// (18.43%) = 18.5%. Owners' PAT: (₹2,112 − 591) cr for Q2-Q4 vs ₹1,382 cr in FY26 (+10.1%) applied to Q2FY26 ₹452.55 cr.
const rem = { sales: 14501 - 3764, ebitda: 2705 - 741, pat: 2112 - 591 }, base = { sales: 3191 + 3559 + 3038, ebitda: 588 + 734 + 461, pat: 452.55 + 560 + 369 };
const est = { rev: 3191.32 * rem.sales / base.sales };
est.ebitda = est.rev * (588.4 / 3191.32) * (rem.ebitda / rem.sales) / (base.ebitda / base.sales);
est.pat = 452.55 * rem.pat / base.pat; est.eps = est.pat / 177.37;
const act = { rev: 3563.07, ebitda: 632.5, pat: 505.5, eps: 505.5 / 177.37, oi: 172 };
const q1 = { rev: 3764, ebitda: 741, pat: 591, eps: 3.33 };
const q2fy26 = { rev: 3191.32, ebitda: 588.4, pat: 452.55, eps: 2.55 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'India FMCG growth YoY (%)', a: 10.7, e: null, c: null, y: null, q: null, f: 'pct', pp: true, note: 'Volume +5.5%, price +5.2%' },
    { k: 'International growth YoY, ₹ (%)', a: 20.0, e: 12.0, c: null, y: null, q: 15.5, f: 'pct', pp: true, note: 'GAM est. = FY27E international growth' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: null, c: null, y: 140, q: 173, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: FY27E less reported Q1, spread over Q2-Q4 on the FY26 quarterly shape (Q2-Q4 revenue +9.7%, EBITDA margin 18.5% for Q2, owners\' PAT +10.1%). EBITDA = operating profit before other income. PAT is attributable to owners (₹505.5 cr; ₹498.6 cr before the minorities, which add to owners\' profit). No pre-results poll was found: consensus left blank.',
  src: [SRC.pr, SRC.ppt, SRC.pti, SRC.scr],
};

const ops = {
  verticals: [['India FMCG (volume +5.5%)', null, 10.7], ['Food & Beverages', null, 17.4], ['Home & Personal Care', null, 10.9], ['  Hair oils and shampoo', null, 'high teens'], ['  Oral care', null, 'mid single digit'], ['Healthcare', null, 6.9], ['  OTC & Ethicals', null, 'mid teens'], ['  Health supplements (honey −MSD)', null, 'low-single-digit decline']].map(r => (typeof r[2] === 'string' ? [`${r[0]}: ${r[2]}`, null, null] : r)),
  geos: [['Sub-Saharan Africa', null, 43.2], ['Turkey', null, 42.4], ['International (₹1,091 cr, ₹)', null, 20.0], ['United Kingdom', null, -33.3], ['India standalone revenue', null, 8.9]],
  kpis: [
    ['Consolidated EBITDA margin (%)', r1(mg(act)).toFixed(1), r1(mg(q1)).toFixed(1), '−60 bp YoY: material cost +13%, other expenses +24%'],
    ['India standalone operating margin (%)', '18.9', '', '−10 bp YoY despite inflation: the margin miss is international'],
    ['Advertising (₹ cr)', '227', '', '−3% YoY; management plans 150-200 bp more media spend'],
    ['Employee cost (₹ cr)', '377', '', '+8.3% YoY'],
    ['Premium portfolio (% of domestic)', '20', '', 'From 17% 18 months ago; target 23% in 18 months; grows 4x regular'],
    ['H1FY27 revenue (₹ cr)', '7,328', '', '+11.1% YoY; H1 operating margin 18.7% (19.0%)'],
    ['Project Samriddhi savings (₹ cr)', '115+', '', 'To date; target 1.5x going forward'],
    ['Interim dividend (₹/share)', '3.50', '', 'Record date 10-Nov-2026, paid from 25-Nov-2026'],
  ],
  src: [SRC.ppt, SRC.call, SRC.pr],
};

const quotes = [
  ['CEO (press release)', 'We delivered profitable growth despite operating in a challenging external environment.', 'pr'],
  ['Management, earnings call', 'Control the controllables: mix, cost optimisation and calibrated price increases (paraphrase), with FMCG consumption described as challenging amid the Middle East conflict and elevated inflation.', 'call'],
  ['CEO, earnings call', 'Healthcare is recovering but "not where we need it to be"; OTC and digestives are growing "incredibly strongly" (paraphrase with quoted fragments).', 'call'],
  ['CFO, earnings call', 'Rest of healthcare grew in the teens while health supplements remained challenged; recent geopolitical developments could bring gross-margin upside in FY28 (paraphrase).', 'call'],
  ['Management, earnings call', 'FY27 double-digit revenue growth guidance reiterated; H1 slightly ahead of it. Quick commerce is complementary to general trade; alternate channels grow strong double digits (paraphrase).', 'call'],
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
    ['International growth, ₹ (%)', [12, 8, 8], [16, 8, 8]],
    ['India F&B growth (%)', [8, 9, 9], [10, 9, 9]],
    ['Consumer Care EBITDA margin (%)', [24.7, 25.0, 25.3], [24.0, 24.6, 25.0]],
    ['Other income (₹ cr)', [638, 660, 699].map((v, i) => (i === 0 ? v : v)), F.otherIncome.map(Math.round)],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const ch = (a, b) => r1((a / b - 1) * 100);
const out = {
  symbol: 'DABUR', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Growth ahead, margin behind: international and beverages carry the top line while inflation eats into margin. BUY retained',
  verdict: `Revenue beat our path by ${ch(act.rev, est.rev)}%, EBITDA missed by ${Math.abs(ch(act.ebitda, est.ebitda))}% and PAT was in line. We raise FY27E revenue ${ch(F.sales[0], old.sales[0])}% but cut EBITDA ${Math.abs(ch(F.ebitda[0], old.ebitda[0]))}%; EPS barely moves, so the target stays ₹${n0(V.tp)}. At ₹${n0(M.price.last)} the upside is ${Math.round(V.upside)}%: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+11.6% YoY), ${ch(act.rev, est.rev)}% above our path: India FMCG +10.7% with volume +5.5%, F&B +17.4% (juices, coconut water), HPC +10.9%, Healthcare +6.9%; International +20% in rupees (Turkey +42%, Sub-Saharan Africa +43%). The second double-digit quarter in a row.`,
    `EBITDA ₹${n0(act.ebitda)} cr (+7.5%), margin ${r1(mg(act))}% (−60 bp YoY) vs our ${r1(mg(est))}%: material cost +13% and other expenses +24% (freight and logistics in international). India standalone margin held at 18.9% (−10 bp), so the miss sits overseas.`,
    `PAT to owners ₹${n0(act.pat)} cr (+11.7%), in line with our ₹${n0(est.pat)} cr: other income of ₹172 cr (+23% YoY) offset the margin miss. Interim dividend ₹3.50.`,
    `What changed: a faster top line (FY27E revenue +${ch(F.sales[0], old.sales[0])}%) and a lower margin (Consumer Care −70 bp in FY27E, −40 bp in FY28E). EPS moves by under 1% and the 38.5x Sep-28E P/E is unchanged: target ₹${n0(V.tp)}.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the initiation thesis on demand: India FMCG volume growth of 5.5% (price +5.2%) shows demand holding up, the GST cut and premiumisation (20% of the domestic business) are working, and beverages recovered after the rain-hit April. Healthcare remains the laggard: health supplements and honey are still declining while OTC and digestives grow in the teens.',
    'Margins are the debate. We had held the FY27E Consumer Care margin flat on price increases and Samriddhi savings; Q2 shows inflation (crude-linked packaging, freight, the Middle East) outrunning pricing, mainly in international, and management will raise media spend by 150-200 bp. We now model a consolidated EBITDA margin of ' + r1(F.ebitda[0] / F.sales[0] * 100) + '% for FY27E (was ' + r1(old.ebitda[0] / old.sales[0] * 100) + '%), recovering to ' + r1(F.ebitda[2] / F.sales[2] * 100) + '% by FY29E as the CFO expects gross-margin relief in FY28.',
    'Revenue: H1 is ₹7,328 cr (+11.1%); we raise FY27E international growth to 16% (Q2 +20%, a weaker rupee) and F&B to 10%, giving FY27E revenue of ₹' + n0(F.sales[0]) + ' cr (+' + r1((F.sales[0] / 13193 - 1) * 100) + '%), in line with the double-digit guidance. Higher other income (H1 ₹345 cr) offsets the margin cut, so FY27-29E EPS changes by less than 1%.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-27E EBITDA + net treasury`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (38.5x P/E on Sep-28E EPS: Dabur's five-year median forward P/E of 52.7x times the FMCG sector de-rating factor, set at initiation). Five weeks on, nothing in the quarter changes that evidence and EPS is essentially unchanged. Target ₹${n0(V.tp)} (unchanged), ${Math.round(V.upside)}% above the 5-Nov-2026 close of ₹${n0(M.price.last)}. The stock fell 2.5% on 5-Nov after rising 3.5% into the results on 4-Nov (₹395.00).`,
    scen: [['Bear', SC.bear.tp, '31.5x: inflation persists, volumes stall, international hit by the war and currency'], ['Base', V.tp, '38.5x Sep-28E'], ['Bull', SC.bull.tp, '40.5x: volumes back to high single digits, crude falls, margin above 20% by FY29']],
  },
  risks: [
    'Input inflation (crude-linked packaging, honey, freight) persists into H2 and pricing lags: each 100 bp of margin is ~5% of EPS.',
    'International: the Middle East conflict, currency moves in Turkey, Egypt and Bangladesh, and the UK decline (−33% in Q2).',
    'Higher media spend (150-200 bp planned) does not deliver volume, or competition in hair oils and oral care intensifies.',
    'Healthcare: health supplements and honey keep declining; a weak winter hurts Chyawanprash.',
    'Rural demand: monsoon and El Nino risk to the volume recovery.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 results, press release, investor presentation and earnings call, results-day news, and the 5-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`DABUR Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} ebitda ${Math.round(est.ebitda)} (${r1(mg(est))}%) pat ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}`);

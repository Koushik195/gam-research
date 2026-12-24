// Vodafone Idea Q2FY27 results update (dated 13-Nov-2026, the trading day after the 12-Nov-2026 results, filed after
// market hours; earnings call 13-Nov-2026 14:30 IST). Writes data/raw/IDEA/research/updates/Q2FY27.json, read by
// public/update.html. New estimates/target/scenarios come from data/models/IDEA.json; old estimates from history.json
// (initiation event); the initiation's quarterly path uses public/frozen/IDEA.json (the 30-Sep model).
// Usage: node src/model.js IDEA && node tools/authoring/IDEA.update-Q2FY27.js && node src/model.js IDEA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'IDEA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'IDEA.json'), 'utf8'));
const O = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'IDEA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-13';
if (M.meta.asOf !== DATE) throw new Error(`IDEA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = O.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const rup = v => v.toFixed(2);

// Sources (all public by the close on 13-Nov-2026). No post-results broker notes were found.
const SRC = {
  pr: { t: 'Vodafone Idea Q2FY27 results and media release, 12-Nov-2026 (after market hours), as reported by NiftyTrader (12-Nov-2026, 21:03 IST)', url: 'https://www.niftytrader.in/markets/?p=33087' },
  up: { t: 'Upstox News, 12-Nov-2026 19:57 IST (media-release quotes, data traffic)', url: 'https://upstox.com/news/market-news/earnings/vodafone-idea-q2-results-net-loss-widens-to-5-975-crore-arpu-grows-to-198-check-key-numbers/article-203386/' },
  call: { t: 'Vodafone Idea Q2FY27 earnings call, 13-Nov-2026 14:30 IST (as summarised in Communications Today\'s call highlights)', url: 'https://www.communicationstoday.co.in/highlights-vodafone-idea-earnings-call-q2-2027/' },
  bt: { t: 'Business Today Q2 preview, 5-Oct-2026 (JM Financial, UBS, ICICI Securities estimates)', url: 'https://www.businesstoday.in/markets/stocks/story/vodafone-idea-bharti-airtel-q2-results-preview-share-price-targets-559604-2026-10-05' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income; other income net of exceptional items)', url: 'https://www.screener.in/company/IDEA/consolidated/' },
};

// GAM's implied Q2 = the initiation path (assumptions _why notes): revenue ~2% QoQ from Q1 (Rs 11,689 cr), Screener-basis
// EBITDA margin 43.3% (FY27E), other income ~Rs 150 cr a quarter, finance cost and depreciation = the rest of FY27E
// (initiation model) after Q1 (Rs 5,120 cr and Rs 5,467 cr) spread evenly over Q2-Q4; no tax, no exceptional items.
const est = { rev: 11689 * 1.02 };
est.ebitda = est.rev * 0.433; est.int = (OF.interest[0] - 5120) / 3; est.dep = (OF.dep[0] - 5467) / 3;
est.loss = est.ebitda + 150 - est.int - est.dep; est.arpu = 195 * 1.02; est.subs = 193.6;
const q1cash = 11689 * 0.212; // Q1 cash EBITDA margin 21.2% (company)
const mg = (e, r) => e / r * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: 11884, e: est.rev, c: 11800, y: 11195, q: 11689, f: 'n0' },
    { k: 'EBITDA, reported (₹ cr)', a: 4981, e: est.ebitda, c: 5010, y: 4684, q: 5034, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(4981, 11884), e: 43.3, c: mg(5010, 11800), y: mg(4684, 11195), q: mg(5034, 11689), f: 'pct', bp: true },
    { k: 'Cash EBITDA, pre-Ind AS 116 (₹ cr)', a: 2498, e: null, c: 2450, y: 2246, q: q1cash, f: 'n0' },
    { k: 'Customer ARPU (₹/month)', a: 198, e: est.arpu, c: 180 * 1.076, y: 180, q: 195, f: 'n0' },
    { k: 'Subscribers (mn, period-end)', a: 194.4, e: est.subs, c: 194.1, y: 196.7, q: 193.1, f: 'n1' },
    { k: 'Finance cost (₹ cr)', a: 5351, e: est.int, c: null, y: 4784, q: 5120, f: 'n0' },
    { k: 'Net loss before exceptionals (₹ cr)', a: -5513, e: null, c: null, y: -5562, q: -3754 - 1611, f: 'n0' },
    { k: 'Net loss, reported (₹ cr)', a: -5975, e: null, c: null, y: -5524, q: -3754, f: 'n0' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation (revenue +2% QoQ, EBITDA margin 43.3%, ARPU +2% QoQ, ~193.6 mn subscribers). Our path implied a loss before exceptionals of ₹${n0(-est.loss)} cr: the actual ₹5,513 cr is ${r1((5513 / -est.loss - 1) * 100)}% wider (loss rows carry no beat/miss tag, as the page's tags read a larger number as a beat). Consensus = JM Financial preview (revenue, EBITDA, cash EBITDA) and ICICI Securities (ARPU +7.6% YoY, +1 mn subscribers). Q1FY27 cash EBITDA from the 21.2% margin; Q1 loss before the ₹1,611 cr net exceptional gain. Q2 exceptional = ₹462 cr mark-to-market loss on earmarked shares.`,
  src: [SRC.pr, SRC.scr, SRC.bt],
};

const ops = {
  verticals: [['Revenue (₹11,884 cr)', 1.7, 6.2], ['Reported EBITDA (₹4,981 cr)', -1.1, 6.3], ['Cash EBITDA (₹2,498 cr)', r1((2498 / q1cash - 1) * 100), 11.2], ['Customer ARPU (₹198)', 1.5, 9.7], ['Finance cost (₹5,351 cr)', 4.5, 11.9], ['Capex (₹3,946 cr)', 104.5, null]],
  geos: [['Subscribers (194.4 mn)', 0.7, -1.2], ['4G/5G subscribers (131.0 mn)', null, 2.5], ['Postpaid incl. M2M (33.9 mn)', 6.3, null], ['Data traffic (93.6 PB/day)', null, 27.1], ['Broadband towers (213,616)', 4.4, 11.8]],
  kpis: [
    ['Cash EBITDA margin (%)', '21.0', '21.2', 'Q2FY26: 20.1%; network opex +₹99 cr QoQ'],
    ['Funding secured, H1FY27 (₹ cr)', '>10,500', '–', 'Warrants, fund and non-fund facilities; >₹4,000 cr new bank funding in Q2'],
    ['Capex orders / executed (₹ cr)', '>13,200 / ~6,000', '9,000-9,100 / 1,930', 'Three-year plan ₹45,000 cr'],
    ['Cash and bank (₹ cr)', '5,470', '–', 'Bank debt ₹943 cr; total borrowings incl. NCDs ₹4,543 cr'],
    ['Government dues incl. interest (₹ cr)', '1,57,532', '–', 'Spectrum ₹1,31,268 cr, AGR ₹26,264 cr; ₹9,216 cr due by Sep-2027'],
    ['4G population coverage (%)', '~88', '–', 'Target >95% in 17 circles; 5G in 400 cities and towns'],
    ['Net worth (₹ cr)', '(44,298)', '–', 'H1FY27 net loss ₹9,729 cr'],
    ['Earmarked shares (fair value, ₹ cr)', '3,972', '–', '328 cr shares; Q2 MTM loss ₹462 cr (exceptional)'],
  ],
  src: [SRC.pr, SRC.up, SRC.call],
};

const quotes = [
  ['Abhijit Kishore, CEO', 'Our focus continues to remain firmly on execution.', 'up'],
  ['Abhijit Kishore, CEO', 'We have placed capex orders of over ₹13,200 crore, of which nearly ₹6,000 crore capex has been executed.', 'up'],
  ['Vodafone Idea media release', 'We have secured a total funding of over Rs. 10,500 Cr till H1FY27 including warrants, fund & nonfund based facilities.', 'up'],
  ['Management, earnings call (on the SBI-led ₹25,000 cr funded / ₹10,000 cr non-fund consortium, "close to completion")', 'Vi does not need the full amount upfront.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'Net profit (₹ cr; chg in brackets = wider loss)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹, diluted; chg in brackets = wider loss)', old: oe, neu: ne, f: 'n2' },
  ],
  drivers: [
    ['Revenue growth (%)', [7.4, 11, 10], F.salesGrowth.slice(-3).map(r1)],
    ['Average subscribers (mn)', [193.6, 196.5, 199.4], [194.2, 197.1, 200.0]],
    ['Revenue per user (₹/month)', [207.4, 226.8, 245.8], [206.2, 224.9, 243.8]],
    ['Capex (₹ ’000 cr)', [11, 15, 16], [12.5, 15, 16]],
  ],
};

const bm = k => V.blend.methods.find(m => m.key === k);
const P = V.sotp.parts;
const out = {
  symbol: 'IDEA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-12', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'ARPU and funding on track, margin slips as the network grows. Target ₹13 (was ₹14), HOLD',
  verdict: `Revenue and ARPU in line, EBITDA 3.5% below our path on network costs. We cut FY27-29E EBITDA by 1.7-2.6% and the target to ₹${rup(V.tp)} (13.5x Sep-28E EV/EBITDA, unchanged); at ₹${rup(M.price.last)} the stock offers ${r1(V.upside)}% upside: HOLD.`,
  takeaways: [
    'Revenue ₹11,884 cr (+6.2% YoY, +1.7% QoQ), in line with the street (JM Financial ₹11,800 cr) and 0.3% below our path. Customer ARPU ₹198 (+9.7% YoY, +1.5% QoQ, seasonality and targeted offers); 1.3 mn net adds to 194.4 mn, the second straight quarter of growth, led by postpaid (+2.0 mn).',
    'Reported EBITDA ₹4,981 cr fell 1.1% QoQ: margin 41.9% (our 43.3%, Q1 43.1%) as network costs rose with ~9,000 new towers. Cash EBITDA ₹2,498 cr (+11.2% YoY) was 2% above JM. Loss before exceptionals ₹5,513 cr; reported loss ₹5,975 cr after a ₹462 cr MTM loss on earmarked shares.',
    'Funding is moving: >₹10,500 cr secured in H1 (>₹4,000 cr of bank money in Q2), the SBI-led consortium "close to completion", capex ₹3,946 cr (2x Q1) and orders >₹13,200 cr. Government dues ₹1.58 lakh cr; ₹9,216 cr falls due by Sep-2027.',
    'What changed: lower EBITDA margin (FY27E 42.3%, -100 bp; FY28-29E -70 bp) on a bigger network, capex up ₹1,500 cr in FY27E. Target ₹13 (was ₹14) on the same 13.5x multiple; the stock fell ~3% on 13-Nov.',
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that Vodafone Idea could stabilise its subscriber base and grow ARPU once bank funding unlocked capex, with tariff increases the swing factor. Q2 supports the first two legs: net adds again (postpaid-led, prepaid losses down to 0.6 mn from 1.5 mn), ARPU +9.7% YoY and management expecting ~10% ARPU growth over the next few quarters from plan migration and postpaid upsell, without a Vi-led tariff increase.',
    'The cost of catching up is now showing in the margin. Network operating costs rose ₹99 cr QoQ and management expects more as it adds 3,000-3,500 towers a month to reach >95% 4G coverage by FY28. We lower the Screener-basis EBITDA margin to 42.3% / 44.8% / 46.8% for FY27-29E (from 43.3% / 45.5% / 47.5%) and trim FY27E revenue growth to 7.1% (H1 +6.1% YoY; ~2% QoQ in H2). FY28-29E growth stays at 11% / 10%, still assuming an industry tariff increase from mid-FY28.',
    `Capex is running ahead of our initiation (₹5,876 cr in H1 against ₹11,000 cr for the year) as bank money arrives: FY27E rises to ₹12,500 cr, so net debt at Sep-27E is ~₹${n0(-P[1].metric - 200414)} cr higher than at initiation. Finance cost FY27E ₹21,200 cr (was ₹21,000 cr). The renewal of spectrum in eight circles (December 2026) is a funding call we have not modelled.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `13.5x Sep-28E EBITDA ₹${n0(P[0].metric)} cr, less Sep-27E net debt ₹${n0(-P[1].metric)} cr, plus ₹4,730 cr warrant money`, bm('sotp').value],
      ['EV/EBITDA (cross-check)', 'Street multiple 14x FY28E (Nomura), FY28E net debt', bm('street').value],
      ['DCF (cross-check)', `WACC ${r1(V.wacc)}%, terminal growth ${V.terminalGrowth}%; negative: government dues exceed the cash-basis value`, bm('dcf').value],
    ],
    text: `We keep the method and the 13.5x multiple. Rechecked at 13-Nov: own forward EV/EBITDA median 14.6x (14.4x at initiation) × the telecom move vs five-year medians (median −7.9%; RailTel now −27.7%) = 13.4x, still 13.5x; the quarter does not change that evidence. Lower EBITDA (Sep-28E -${r1((1 - P[0].metric / 26146) * 100)}%) and higher net debt cut the per-share value to ₹${rup(bm('sotp').value)}, rounded to ₹${rup(V.tp)} (was ₹${rup(prev.tp)}): ${r1(V.upside)}% above the 13-Nov-2026 close of ₹${rup(M.price.last)}. With ~₹18 a share of net debt against ~₹31 of EV, each 1x on the multiple moves the target by ~₹2.3.`,
    scen: [['Bear', SC.bear.tp, '13x; no tariff increase, subscriber losses resume, capex cut for lack of funding'], ['Base', V.tp, '13.5x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '14.5x (own median); ~15% tariff increase in FY28, bank loan closes, 4G gaps close']],
  },
  risks: [
    'Funding: the SBI-led ₹25,000 cr loan slips or comes with conditions; capex and coverage plans depend on it.',
    'Government dues: ₹9,216 cr of instalments by Sep-2027 and spectrum renewal in eight circles (Dec-2026) need cash or further relief.',
    'Margin: network opex rises faster than revenue as towers are added; diesel and energy costs.',
    'Tariffs: no industry increase in FY28 removes most of our FY28-29E EBITDA growth (bear case).',
    'Competition from Jio and Bharti in 5G and postpaid; regulatory changes (TRAI ₹185 voice/SMS plan).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 13-Nov-2026: the 12-Nov-2026 results and media release, the 13-Nov-2026 earnings call, results-day news, the Oct-2026 previews and the 13-Nov closing price (Screener.in). Prices to two decimals in the text; the page rounds ₹ figures to whole rupees (bull ₹19.50, bear ₹8.50, price ₹12.57). Page-template defaults that do not apply to Vodafone Idea: the sidebar code is IDEA IN and the method EV/EBITDA (Sep-28E), not P/E; the key-financials footnote on FY26 one-offs is the template\'s; Vodafone Idea\'s FY26 profit includes ~₹57,600 cr of Q4FY26 other income and exceptional gains (Screener).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`IDEA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} vs act 4981; est loss ${Math.round(est.loss)} vs -5513`);

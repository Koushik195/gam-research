// Marico Q2FY27 results update (dated 3-Nov-2026, the trading day after the 2-Nov-2026 results and call).
// Writes data/raw/MARICO/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/MARICO.json; old estimates are the initiation's (history.json). Modelled on TCS.update-Q2FY27.js.
// Usage: node src/model.js MARICO && node tools/authoring/MARICO.update-Q2FY27.js && node src/model.js MARICO
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MARICO', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MARICO.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-03';
if (M.meta.asOf !== DATE) throw new Error(`MARICO model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 3-Nov-2026 close). Results, information update and deck were filed on 2-Nov-2026 at 15:30 IST
// (after the market); the call was held the same evening (transcript filed with BSE on 6-Nov-2026: cited by the call date).
const SRC = {
  call: { t: 'Marico Q2FY27 earnings call, 2-Nov-2026 (transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=d31fa742-4a85-4fe5-91b6-aa10b653682e.pdf' },
  pr: { t: 'Marico Q2FY27 information update, press release and earnings presentation, filed 2-Nov-2026 15:30 IST', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=08c98577-0ac4-45f4-8deb-798eaf726c44.pdf' },
  bt: { t: 'Business Today, 3-Nov-2026 10:38 IST (share-price reaction; Jefferies, Morgan Stanley, Macquarie, CLSA targets)', url: 'https://www.businesstoday.in/markets/stocks/story/marico-shares-jump-8-after-q2-results-clsa-morgan-stanley-jefferies-share-targets-565297-2026-11-03' },
  emkay: { t: 'Emkay Global Q2FY27 result note, 3-Nov-2026 (Buy, target ₹1,000; Trendlyne research listing)', url: 'https://trendlyne.com/research-reports/stock/840/MARICO/marico-ltd' },
  scr: { t: 'Screener.in quarterly results (consolidated; owners\' PAT = Profit for EPS) and daily close 3-Nov-2026', url: 'https://www.screener.in/company/MARICO/consolidated/' },
};

// GAM's implied Q2 estimate: the initiation's FY27E by segment less the reported Q1, spread over Q2-Q4 at a constant YoY rate.
// India: FY27E ₹11,639 cr (10,300 x 1.13) − Q1 ₹3,003 cr = ₹8,636 cr vs Q2-Q4FY26 ₹7,817 cr: +10.5%; International ₹3,845 cr
// (3,178 x 1.21) − ₹954 cr = ₹2,891 cr vs ₹2,440 cr: +18.5%. Q2FY26 base (restated): India ₹2,651 cr, International ₹799 cr.
// EBITDA at the Q2-Q4 margin left by FY27E (₹2,793 − 819 = ₹1,974 cr on ₹11,527 cr = 17.1%); other income ₹36 cr, interest
// ₹21 cr, depreciation ₹57 cr (FY27E less Q1, over three quarters); tax plus minorities 20.5%.
const est = { inRev: 2651 * (8636 / 7817), intlRev: 799 * (2891 / 2440) };
est.rev = est.inRev + est.intlRev; est.ebitda = est.rev * (1974 / 11527); est.pbt = est.ebitda + 36 - 21 - 57;
est.pat = est.pbt * (1 - 0.205); est.eps = est.pat / sh;
const act = { rev: 3897, inRev: 2916, intlRev: 981, ebitda: 709, oi: 53, pbt: 674, pat: 550, eps: 4.23, gm: 48.1, ap: 11.6 };
const q1 = { rev: 3957, inRev: 3003, intlRev: 954, ebitda: 819, oi: 48, pbt: 790, pat: 630, eps: 4.85, gm: 46.6, ap: 8.3 };
const q2fy26 = { rev: 3450, inRev: 2651, intlRev: 799, ebitda: 560, oi: 49, pbt: 550, pat: 420, eps: 3.24, gm: 42.1, ap: 9.1 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'India revenue (₹ cr)', a: act.inRev, e: est.inRev, c: null, y: q2fy26.inRev, q: q1.inRev, f: 'n0', note: 'Q2FY26 India = Q2FY27 / 1.10 (company: +10% YoY)' },
    { k: 'International revenue (₹ cr)', a: act.intlRev, e: est.intlRev, c: null, y: q2fy26.intlRev, q: q1.intlRev, f: 'n0' },
    { k: 'India volume growth YoY (%)', a: 10, e: 8, c: null, y: null, q: 11, f: 'pct', pp: true, note: 'GAM = initiation: high-single-digit volume' },
    { k: 'International CCG YoY (%)', a: 13, e: 15, c: null, y: null, q: 15, f: 'pct', pp: true, note: 'GAM = initiation: mid-teens CCG' },
    { k: 'Gross margin (%)', a: act.gm, e: null, c: null, y: q2fy26.gm, q: q1.gm, f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: FY27E by segment less reported Q1, spread evenly over Q2-Q4 (India +10.5% YoY, International +18.5% in rupees, EBITDA margin 17.1%). FY26 quarters on the restated basis (customer A&P netted from revenue, Q1FY27 deck). No pre-results consensus with EBITDA and PAT was found; the street\'s post-results targets are under Valuation.',
  src: [SRC.pr, SRC.scr],
};

// Franchises and markets: [name, QoQ, YoY]. The page labels the columns "QoQ CC / YoY CC" and the tables "Industry vertical /
// Geography" (TCS's labels); for Marico the left table is India franchises (YoY value growth) and the right is International
// markets (YoY constant-currency growth). Marico does not disclose QoQ growth by franchise or market.
const ops = {
  verticals: [['Foods (Saffola Foods, True Elements, 4700BC, Cosmix)', null, 45], ['Value-added hair oils', null, 21], ['Saffola edible oils', null, 6], ['Parachute rigids (volume +13%)', null, 1], ['India business (volume +10%)', null, 10]],
  geos: [['Vietnam', null, 22], ['NCD & exports', null, 17], ['MENA', null, 15], ['South Africa', null, 15], ['Bangladesh', null, 5], ['International (in ₹: +23%)', null, 13]],
  kpis: [
    ['Gross margin (%)', '48.1', '46.6', '+600 bp YoY: copra ~35% below last year\'s peak, mix'],
    ['A&P (% of revenue)', '11.6', '8.3', 'A&P +44% YoY (shampoo, almond oil, VAHO, Foods)'],
    ['EBITDA margin (%)', '18.2', '20.7', '+200 bp YoY; H1 19.5% (+130 bp)'],
    ['Parachute volume market share (%)', '60', '', '+570 bp; a new high'],
    ['Foods annualised revenue (₹ cr)', '1,500+', '', 'Grew 45%; Saffola Foods early teens'],
    ['Digital-first annualised revenue (₹ cr)', '~1,150', '', 'Premium personal care ARR ₹500 cr+'],
    ['Net working capital (days)', '33', '26', 'Debtors 36 days (31), inventory 50 (40)'],
    ['Input costs YTD YoY', 'Copra −31%', '', 'Liquid paraffin +91%, HDPE +54%, rice bran oil +22%'],
  ],
  src: [SRC.pr, SRC.call],
};

const quotes = [
  ['Saugata Gupta, MD & CEO', 'We are confident to deliver mid-twenties EBITDA growth up from around 20% that we had estimated earlier as we now have better visibility of the full year picture. India Business volume growth is also expected to touch double digits for the full year.', 'call'],
  ['Pawan Agrawal, CFO', 'We are saying mid-20s about in the range of 24%, 25% on the minimum side ... for FY28 or \'29 we stick by our guidance of mid-teens growth.', 'call'],
  ['Pawan Agrawal, CFO', 'This year, percentage margin could expand by about 120 to 150 basis points.', 'call'],
  ['Saugata Gupta, MD & CEO', 'We still stand by that and we will be happy over the medium term to be able to deliver 4% to 6% volume growth in Parachute.', 'call'],
  ['Saugata Gupta, MD & CEO', 'We can\'t be expected to continue to spend at 30%, 40%, A&P ... On a steady-state basis, you can expect in the range of double-digit growth in A&P that will definitely happen in the India business.', 'call'],
  ['Saugata Gupta, MD & CEO', 'Crude linked derivatives and vegetable oils, however, have risen further on the back of geopolitical developments and weather-related concerns. We are well equipped to manage these pressures.', 'call'],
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
    ['India revenue growth (%)', [13, 10, 10.5], [12.4, 10, 10.5]],
    ['International revenue growth, ₹ (%)', [21, 14, 14], [21.8, 14, 14]],
    ['India segment EBITDA margin (%)', [18.2, 19.1, 19.6], [19.2, 19.9, 20.3]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const egr = F.ebitda[0] / 2328 * 100 - 100, chg = i => r1((F.pat[i] / old.pat[i] - 1) * 100);
const out = {
  symbol: 'MARICO', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-02', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Margin comes early: guidance raised to mid-twenties EBITDA growth. Estimates up ~3-4%, but the stock has run ahead: SELL',
  verdict: `A clean beat on margin, in line on revenue. We raise FY27-29E EPS by ${chg(2)}-${chg(0)}% and the target by ${r1((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; after a 10% jump to ₹${n0(M.price.last)} our target implies ${Math.abs(Math.round(V.upside))}% downside: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+13% YoY), 0.5% above our path: India ₹2,916 cr (+10%) on 10% volume, with Parachute volume +13% but value only ~1% after the price cuts; International +23% in rupees on 13% CCG (our mid-teens), Bangladesh only 5%.`,
    `EBITDA ₹709 cr (+27% YoY), ${r1((act.ebitda / est.ebitda - 1) * 100)}% above our ₹${n0(est.ebitda)} cr: gross margin +600 bp to 48.1% (copra 31% lower YTD) more than paid for a 44% rise in A&P. Margin 18.2% vs our ~17.1%. PAT ₹550 cr (+31%), ${r1((act.pat / est.pat - 1) * 100)}% above our path.`,
    'Guidance raised: FY27 EBITDA growth "mid-twenties" (was ~20%), "24%, 25% on the minimum side", revenue growth in the teens above ₹15,000 cr, India volume in double digits; FY28-29 still "at least mid-teens" EBITDA growth. The ₹20,000 cr revenue goal moves from FY30 to FY29.',
    `What changed: the copra margin recovery arrives a year early. We lift India segment margin by 70-100 bp and FY27E EBITDA to ₹${n0(F.ebitda[0])} cr (+${r1(egr)}%, the bottom of guidance); the 32x Sep-28E P/E is unchanged, so the target moves only to ₹${n0(V.tp)}.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter answers the initiation\'s main near-term question in Marico\'s favour: cheaper copra has turned into margin faster than we modelled, even as Parachute prices fell and A&P rose 44%. Volume held up through deflation (Parachute +13%, its best in 22 quarters, market share 60%), so the price cuts bought share rather than just giving away margin.',
    'What it does not change: crude-linked inputs (liquid paraffin +91% YTD, HDPE +54%) and vegetable oils are still rising, Saffola oils is being shrunk deliberately for 2-3 more quarters, Bangladesh grew only 5%, and management itself keeps FY28-29 at "mid-teens" EBITDA growth: the FY27 upgrade is a steeper path to roughly the same place, not a higher one. Our FY28-29E EPS rise 3-4% for that reason, less than FY27E.',
    `Valuation is the issue. At ₹${n0(M.price.last)} the stock trades at ~${r1(M.price.last / ne[1])}x FY28E and ~${r1(M.price.last / ne[2])}x FY29E EPS, against our 32x (Marico\'s own forward median adjusted by the FMCG sector\'s ~29% de-rating). The street (Jefferies ₹1,035, Emkay ₹1,000, Macquarie ₹965, Morgan Stanley ₹954) values Marico at 45-50x; even CLSA, which upgraded to Hold, sits at ₹737. Our target is below every post-results broker target.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-27E EBITDA (trailing at the target date)`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (32x P/E on Sep-28E EPS: Marico's 44.9x median forward P/E since 2021 times the FMCG sector factor of 0.71, set at initiation) and roll nothing forward: a month on, only the earnings change. A strong quarter is evidence for our estimates, not for a higher multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 3-Nov-2026 close of ₹${n0(M.price.last)}; the stock rose 10% on the day from ₹798.55. Post-results broker targets (3-Nov-2026): Jefferies ₹1,035 (Buy), Emkay ₹1,000 (Buy), Macquarie ₹965 (Outperform), Morgan Stanley ₹954 (Overweight), CLSA ₹737 (Hold, from Underperform).`,
    scen: [['Bear', SC.bear.tp, '30.5x: copra turns up, crude-linked costs stay high, Parachute deflation, Bangladesh weak'], ['Base', V.tp, '32x Sep-28E'], ['Bull', SC.bull.tp, '33.5x: margins hold near 20%, Foods/digital-first compound 25%+, International high-teens CCG']],
  },
  risks: [
    'Upside risk to our SELL: the market keeps paying 45-50x for visible mid-twenties EBITDA growth; a further guidance raise or faster digital-first profitability.',
    'Copra: a renewed rise (El Niño) would reverse the gross-margin gain; a further fall would add to it.',
    'Crude-linked inputs and vegetable oils keep rising; pricing in hair oils and Saffola may not cover them.',
    'Bangladesh (inflation, taka, politics) and the Saffola edible-oil reset; D2C competition for Plix and Beardo.',
    'Acquisitions: ₹2,055 cr of minority buy-out obligations, and new deals (Bonorizon-type) dilute returns.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 3-Nov-2026: the 2-Nov-2026 results, information update, presentation and earnings call, results-day news and broker targets, and the 3-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`MARICO Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} vs act ${act.ebitda}; est PAT ${Math.round(est.pat)} vs act ${act.pat}`);

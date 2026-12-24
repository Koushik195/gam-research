// Zensar Technologies Q2FY27 results update (dated 29-Oct-2026, the trading day after the 28-Oct-2026 results; the
// earnings call was held on 29-Oct-2026). Writes data/raw/ZENSARTECH/research/updates/Q2FY27.json, read by
// public/update.html. New estimates, target and scenarios come from data/models/ZENSARTECH.json; old estimates are the
// initiation's (history.json events[0]; D&A and other income from the frozen initiation model public/frozen/ZENSARTECH.json).
// Usage: node src/model.js ZENSARTECH && node tools/authoring/ZENSARTECH.update-Q2FY27.js && node src/model.js ZENSARTECH
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ZENSARTECH', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ZENSARTECH.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'ZENSARTECH.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`ZENSARTECH model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Update-date price: the NSE close on 29-Oct-2026 from Screener.in's daily price series (api chart, fetched with the
// app's own identity on 23-Dec-2026), added to data/market/closes/2026-10-29.json so the model prices the stock on that
// day (Screener's stored series is weekly). If that entry is ever lost, the note falls back to this close and warns.
const CLOSE = 537.55;
const onFile = M.price.lastDate === DATE;
if (!onFile) console.warn(`WARNING: model price is ₹${M.price.last} on ${M.price.lastDate}, not the ${DATE} close ₹${CLOSE}; add ZENSARTECH: ${CLOSE} to data/market/closes/${DATE}.json and rebuild before publishing.`);
const price = onFile ? M.price.last : CLOSE;
const upside = (V.tp / price - 1) * 100;
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';

// Sources (all public by the 29-Oct-2026 close). No transcript of the 29-Oct call was available to us; call content
// is taken from results-day summaries and the broker notes quoted on 29-Oct. Quotes are from the press release only.
const SRC = {
  pr: { t: 'Zensar Q2FY27 press release and analyst presentation, filed with BSE/NSE 28-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=78427763-c9a6-421e-8af8-0cb75e1be33d.pdf' },
  call: { t: 'Zensar Q2FY27 earnings call, 29-Oct-2026 (no transcript filed by the update date; points as summarised by Sovrenn and Quartr on 29-Oct-2026, and in the Choice note quoted by Business Today)', url: 'https://www.sovrenn.com/knowledge/zensar-technologies-q2-fy27-concall-usd-151-5-million-order-book-outlook' },
  bt: { t: 'Business Today, 29-Oct-2026 15:50 IST (share move; Nuvama and Choice post-results notes: estimates, targets, slipped deals, Q3 outlook)', url: 'https://www.businesstoday.in/markets/stocks/story/zensar-technologies-shares-rise-on-q2-earnings-brokerages-share-price-targets-564548-2026-10-29' },
  qr: { t: 'Quartr event summary, Zensar Q2 FY26/27 call, 29-Oct-2026 (wage-hike timing and margin impact, mid-teens margin guidance)', url: 'https://quartr.com/events/zensar-technologies-limited-504067-q2-26-27_F4G2KIn1' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily price series (NSE close 29-Oct-2026)', url: 'https://www.screener.in/company/ZENSARTECH/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the path stated in the initiation (assumptions.usdBuild._why and _marginWhy, 30-Sep-2026):
// US$ revenue +1.4% QoQ from Q1's US$159.5 m, INR/USD ~95.4, EBITDA margin ~14.3% (no bonus reversal to repeat);
// D&A, other income and finance cost at a quarter of the initiation's FY27E (Rs116 cr, Rs217 cr, Rs14 cr); tax 25%.
const est = { usd: 159.5 * 1.014, cc: 1.4 };
est.rev = est.usd * 95.4 / 10; est.ebitda = est.rev * 0.143; est.dep = FZ.forecast.F.dep[0] / 4;
est.pbt = est.ebitda - est.dep + FZ.forecast.F.otherIncome[0] / 4 - FZ.forecast.F.interest[0] / 4;
est.pat = est.pbt * 0.75; est.eps = est.pat / sh;
// Actuals (press release / presentation; EPS on Screener's basis, company basic EPS Rs8.33). Other income incl. exchange.
const act = { rev: 1585.2, usd: 166.2, cc: 4.1, ebitda: 249.7, dep: 36.8, oi: 44.8 - 2.5, pbt: 251.9, pat: 190.2, eps: 8.36 };
const q1 = { rev: 1508.3, usd: 159.5, cc: 1.1, ebitda: 220.8, dep: 28.5, pbt: 246.2, pat: 183.8, eps: 8.08 };
const ly = { rev: 1421.3, usd: 162.8, ebitda: 220.0, dep: 25.2, pbt: 240.2, pat: 182.2, eps: 8.01 };
const mg = o => o.ebitda / o.rev * 100, em = o => (o.ebitda - o.dep) / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue (US$ m)', a: act.usd, e: est.usd, c: null, y: ly.usd, q: q1.usd, f: 'n1' },
    { k: 'CC growth QoQ (%)', a: act.cc, e: est.cc, c: 2.6, y: null, q: q1.cc, f: 'pct', pp: true, note: 'Consensus = Nuvama estimate' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'EBIT margin (%)', a: em(act), e: em(est), c: 12.4, y: em(ly), q: em(q1), f: 'pct', bp: true, note: 'Consensus = Nuvama estimate' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0', note: 'Nuvama: in line with its estimate (~₹190 cr)' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: US$ +1.4% QoQ, ₹95.4/US$, EBITDA margin 14.3%, D&A ₹${r1(est.dep)} cr, other income and finance cost at a quarter of FY27E, tax 25%. Q1FY27 EBITDA margin included +1.3 pt from reversing management bonuses; Q2FY27 includes +1.3 pt from lower ESOP cost (company margin walk). Consensus = Nuvama's pre-results estimates as quoted on 29-Oct-2026; no PAT poll found. Other income includes exchange gain/loss (Q2: ₹2.5 cr loss).`,
  src: [SRC.pr, SRC.scr, SRC.bt],
};

// Operating metrics (presentation, 28-Oct-2026). Verticals and geographies: company CC growth. Service lines: US$
// growth derived from the revenue mix x US$ revenue (Q2FY26 US$162.8 m, Q1FY27 US$159.5 m, Q2FY27 US$166.2 m).
const svc = [['Products & Platforms incl. CMO', 24.3, 26.6, 28.2], ['Application Services', 32.0, 27.9, 27.8], ['Cloud Infrastructure & Security', 22.2, 22.6, 21.5], ['Enterprise Applications (SaaS)', 11.8, 12.1, 11.7], ['Data Engineering & Analytics', 9.8, 10.8, 10.8]];
const sg = (s, i) => r1((s[3] * act.usd / (s[i] * (i === 1 ? ly.usd : q1.usd)) - 1) * 100);
const ops = {
  verticals: [['BFSI (50.3% of revenue)', 7.1, 17.1], ['Manufacturing & Consumer (24.6%)', 2.9, -0.1], ['Healthcare & Life Sciences (9.8%)', 2.4, -9.9], ['TMT (15.2%)', -2.2, -21.6],
    ...svc.map(s => [`${s[0]} (US$, from mix)`, sg(s, 2), sg(s, 1)])],
  geos: [['US (66.4% of revenue)', 4.5, 2.5], ['Europe (20.9%)', 1.3, 0.3], ['Africa (12.8%)', 6.7, 2.2], ['Total, constant currency', 4.1, 2.0], ['Total, US$', 4.2, 2.1], ['Total, ₹', 5.1, 11.5]],
  kpis: [
    ['Order book, TCV signed (US$ m)', '151.5', '149.2', '+1.5% QoQ, −4.5% YoY (Q2FY26 158.7); book-to-bill ~0.9x; ~US$30 m slipped into Q3 on paperwork (Choice); AI-influenced deals 36%'],
    ['Revenue walk QoQ (US$ m)', '+6.7', '+1.1', 'BFSI +5.5, MCS +1.2, HLS +0.4, TMT −0.6, currency +0.2'],
    ['EBITDA margin walk (pt)', '+1.2', '−1.5', 'Currency +0.4, volume & utilisation +1.3, ESOPs +1.3, Q1 bonus reversal not repeated −1.3, other −0.5'],
    ['Utilisation excl. trainees (%)', '87.6', '85.1', 'Highest in the eight quarters we track (Q2FY26 84.8%)'],
    ['Headcount', '12,320', '11,342', 'Net +978; gross adds 1,973; ~30% of fresher hiring "AI-native" (call)'],
    ['LTM voluntary attrition (%)', '9.3', '9.6', ''],
    ['Active clients / US$20 m+ clients', '181 / 7', '177 / 6', 'US$1 m+ 86 (89); US$5 m+ 34 (32); US$10 m+ 18 (19)'],
    ['Top-5 / top-10 clients (% of revenue)', '25.0 / 38.5', '24.7 / 38.9', 'Q2FY26: 27.0 / 40.5'],
    ['Onsite share of revenue (%)', '47.3', '46.5', 'Rising three quarters running (Q3FY26 45.5%); the company lists shore mix among the margin drags'],
    ['Receivables, billed + unbilled (days)', '77 (42 + 35)', '75 (48 + 27)', 'Unbilled up 8 days'],
    ['Cash and investments (US$ m)', '297.3', '317.5', 'No debt; ~US$30 m of dividend paid in the quarter (call); hedges US$70.8 m (77.0)'],
  ],
  src: [SRC.pr, SRC.call, SRC.bt],
};

const quotes = [
  ['Manish Tandon, CEO & MD', 'Our focused investments in strategic priorities are delivering tangible results, reflected in strong, broad-based constant currency growth of 4.1% in Q2FY27, supported by healthy volume momentum across all our focus geographies.', 'pr'],
  ['Manish Tandon, CEO & MD', 'AI-influenced deals now represent 36% of our order book for Q2FY27, demonstrating growing client confidence in our AI-led capabilities.', 'pr'],
  ['Pulkit Bhandari, CFO', 'Our revenue grew across all geographies during the quarter. EBITDA margin stood at 15.8%, a sequential increase of 120 bps.', 'pr'],
  ['Pulkit Bhandari, CFO', 'The demand environment today is largely supported by continued investments in AI & digital modernization.', 'pr'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json; D&A and other income from the frozen initiation model), new =
// this build. EPS on the model share count. Old US$ revenue from the initiation's usdBuild._why.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const UB = A.usdBuild, keys = Object.keys(UB.baseUsdM);
const usdNew = [0, 1, 2].map(i => r1(keys.reduce((t, k) => t + UB.baseUsdM[k] * UB.growthPct[k].slice(0, i + 1).reduce((m, g) => m * (1 + g / 100), 1), 0)));
const usdOld = [651.7, 676.5, 708.3];
const ug = a => a.map((v, i) => r1((v / (i ? a[i - 1] : 643.7) - 1) * 100));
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
    ['US$ revenue (US$ m)', usdOld, usdNew],
    ['US$ revenue growth (%)', ug(usdOld), ug(usdNew)],
    ['INR/US$', [95.4, 96.85, 98.3], UB.inrPerUsd],
    ['D&A (₹ cr)', FZ.forecast.F.dep.map(Math.round), F.dep.map(Math.round)],
    ['Other income (₹ cr)', FZ.forecast.F.otherIncome.map(Math.round), F.otherIncome.map(Math.round)],
  ],
};
const chg = i => r1((ne[i] / oe[i] - 1) * 100);
const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const sinceInit = r1((price / prev.price - 1) * 100), pxPe = r1(price / pe.metric);
const out = {
  symbol: 'ZENSARTECH', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `The mega deal ramps early and margin jumps, but D&A and other income eat the beat. Estimates flat; after a ${Math.round(sinceInit)}% run, ${rating}`,
  verdict: `A clear operating beat: CC growth +4.1% QoQ (our path +1.4%, Nuvama +2.6%) and EBITDA margin 15.8% (ours ~14.3%). Below EBITDA it shrinks: D&A up 29% QoQ and lower other income leave PAT ₹${n0(act.pat)} cr only ${r1((act.pat / est.pat - 1) * 100)}% above our path. FY27-29E EPS move ${chg(0)}% / ${chg(1)}% / ${chg(2)}% and the target stays ₹${n0(V.tp)}. The stock is up ${Math.round(sinceInit)}% since our initiation to ₹${n0(price)} (${pxPe}x Sep-28E EPS), ${r1(-upside)}% above our target: ${rating} (from ${prev.rating}).`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+11.5% YoY, +5.1% QoQ); US$166.2 m, +4.1% QoQ in constant currency, the fastest in the eight quarters we track. BFSI +7.1% (the US$210 m mega deal at full run-rate a quarter earlier than we assumed) gave US$5.5 m of the US$6.7 m increase; MCS +2.9%, HLS +2.4%, all three geographies grew; TMT fell again (−2.2%) but more slowly.`,
    `EBITDA margin 15.8% (+120 bp QoQ; ours ~14.3%): volume and record utilisation (87.6%) added 1.3 pt and a lower ESOP charge another 1.3 pt, against 1.3 pt from Q1's bonus reversal not repeating. Then D&A rose to ₹36.8 cr (₹28.5 cr) as the deal software is amortised and other income fell to ₹42 cr (₹57 cr): PBT +2.3% QoQ, PAT ₹${n0(act.pat)} cr (+3.4% QoQ, +4.3% YoY).`,
    'Bookings are still the weak spot: order book US$151.5 m (+1.5% QoQ, −4.5% YoY; book-to-bill ~0.9x), with ~US$30 m of deals slipped into Q3. Management expects Q3 to beat its usual seasonality and guides to mid-teens margins despite a wage hike in Q3 and Q4 worth 1.5-2 pt before offsets. Headcount +978 to 12,320.',
    `What changed: FY27E US$ growth to ${ug(usdNew)[0]}% (was 1.2%) and EBITDA margin to 15.0% (14.7%); FY28-29E margins unchanged. Higher D&A (+₹${Math.round(F.dep[0] - FZ.forecast.F.dep[0])}-${Math.round(F.dep[2] - FZ.forecast.F.dep[2])} cr a year) and lower FY27E other income (−₹${Math.round(FZ.forecast.F.otherIncome[0] - F.otherIncome[0])} cr) offset it. P/E 13x Sep-28E unchanged: the rating moves because the price did.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was a BUY on three things: the mega deal ramping through FY27, the TMT decline slowing, and margins recovering from Q3. Q2 delivered all three earlier than we modelled. Our caution was bookings outside the mega deal, and that is unchanged: US$151.5 m in Q2 after US$149.2 m in Q1 (the lowest in three years), with shorter contracts and smaller deals (management: AI shrinks deal sizes; very large deals are a "race to the bottom" on price). So we lift FY27E, where the deal arrives early, but barely touch FY28-29E growth.',
    `Revenue: H1 US$325.7 m. We assume US$167.9 m in Q3 (+1.0% QoQ, better than the −1.3% of Q3FY26, helped by the slipped deals) and US$169.1 m in Q4, giving FY27E US$${usdNew[0]} m (+${ug(usdNew)[0]}%; was US$651.7 m). FY28E +${ug(usdNew)[1]}% (MCS +3.0%, from 2.5%) and FY29E +${ug(usdNew)[2]}%. The rupee path is unchanged (Q2 average ₹95.4, as assumed), so rupee revenue rises ${r1((F.sales[0] / old.sales[0] - 1) * 100)}% / ${r1((F.sales[1] / old.sales[1] - 1) * 100)}% / ${r1((F.sales[2] / old.sales[2] - 1) * 100)}%.`,
    `Margins: we model Q3 ~14.8% and Q4 ~14.7% as the two wage-hike batches land, so FY27E 15.0%. We keep FY28E 15.4% and FY29E 15.7%: half of Q2's gain was a lower ESOP charge we cannot yet call recurring, utilisation at 87.6% leaves little room, and 1,973 gross hires must be absorbed. Below EBITDA, D&A is now ~₹37 cr a quarter (FY27E ₹${n0(F.dep[0])} cr, was ₹${n0(FZ.forecast.F.dep[0])} cr) and FY27E other income ₹${n0(F.otherIncome[0])} cr (was ₹${n0(FZ.forecast.F.otherIncome[0])} cr) after the dividend and the software payment cut treasury to US$297 m. Net: EPS ${chg(0)}% / ${chg(1)}% / ${chg(2)}%.`,
    `Why ${rating}: the business did better than we expected, but our earnings barely move, while the stock has risen ${Math.round(sinceInit)}% since 30-Sep (8% on 29-Oct alone). At ₹${n0(price)} it trades at ${pxPe}x our Sep-28E EPS against the 13x our rule sets. The cross-checks are higher (EV/EBITDA ₹${n0(ev.value)}, DCF ₹${n0(dcf.value)}), and so are post-results brokers (Nuvama Hold ₹520 at 14x, Choice Add ₹615 at 15x): ours is the strictest view. What would change it is bookings back above US$180 m a quarter without a one-off deal.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA + net treasury`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (13x P/E on Sep-28E EPS: Zensar's own one-year-forward median since Apr-2021, 19.0x, cut by the nine IT peers' 31% de-rating; set at initiation) and roll nothing forward: a month on, only the earnings change, and Sep-28E EPS moves from ₹${r1(FZ.forecast.dcf.blend.methods.find(m => m.key === 'pe').metric)} to ₹${r1(pe.metric)}. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(-upside)}% below the 29-Oct-2026 close of ₹${price.toFixed(2)}; the stock rose 8.1% that day from ₹497.05.`,
    scen: [['Bear', SC.bear.tp, '9.5x: bookings keep falling, AI cuts legacy work, the largest TMT client goes to zero, margin ~13.5%'], ['Base', V.tp, '13x Sep-28E'], ['Bull', SC.bull.tp, '16x: a second phase of the mega deal, book-to-bill above 1.1x, US$ growth 7-8%, margin 16.5-17%']],
  },
  risks: [
    `Upside risk to our ${rating}: the slipped US$30 m and the Q3 ramp-ups land and growth holds near 2% a quarter; bookings back above US$180 m a quarter would lift FY28-29E EPS and support a higher multiple.`,
    'Upside: an acquisition (management targets US$150-200 m of revenue) funded from US$297 m of cash, or a re-rating of mid-tier IT that lifts our peer factor.',
    'Margin: the ESOP saving reverses, utilisation falls back as new hires join, or the wage hike costs more than 1.5-2 pt; large deals are margin-dilutive.',
    'Demand: AI deflation in application and testing work; the largest TMT client in-sources faster; the mega deal (~6% of revenue) is a single-client exposure.',
    'Rupee appreciation (each 1% is about 1% of revenue); a third of revenue is billed in GBP, EUR and ZAR.',
  ],
  estimates,
  keyFinNote: 'FY26 reported EPS is after the ₹24.9 cr pre-tax Labour Codes charge (exceptional).',
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the 28-Oct-2026 results, press release and analyst presentation, the 29-Oct-2026 earnings call (no transcript was available; points as summarised by Sovrenn and Quartr and as quoted from broker notes by Business Today on 29-Oct), results-day news, and the 29-Oct NSE close (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ZENSARTECH Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} PAT ${r1(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${chg(0)}/${chg(1)}/${chg(2)}; US$ ${usdNew.join('/')}`);

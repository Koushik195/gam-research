// GAIL Q2FY27 results update (dated 2-Nov-2026, the trading day after the 30-Oct-2026 results and earnings call).
// Writes data/raw/GAIL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/GAIL.json; the old estimates are the initiation's (history.json). Standalone basis throughout.
// Usage: node src/model.js GAIL && node tools/authoring/GAIL.update-Q2FY27.js && node src/model.js GAIL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GAIL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GAIL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`GAIL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const seg = k => F.seg[k].adjEbitda;

// Sources, all public by the 2-Nov-2026 close. BSE's announcement API refuses automated access, so the results
// filing's segment table is taken from results-day reports; the investor presentation PDF is from BSE.
const SRC = {
  ppt: { t: 'GAIL Investors\' & Analysts\' Presentation, H1 FY2026-27 (filed with BSE/NSE 30-Oct-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/9eb0688d-53f6-469d-a85b-13dc5a01d8f2.pdf' },
  call: { t: 'GAIL Q2FY27 earnings call, 30-Oct-2026 16:30 IST (recording on gailebank.gail.co.in); guidance as reported by PL Capital and Quartr, 30-Oct-2026', url: 'https://gailebank.gail.co.in/audio_video/Audio_Recording_GAIL_Earnings_Call_Q2_FY27.mp3' },
  pr: { t: 'GAIL Q2FY27 results and CMD statement, as reported by Indian Masterminds (30-Oct-2026)', url: 'https://indianmasterminds.com/news/gail-q2-fy27-results-net-profit-rises-4650-crore-revenue-45924-crore-246821/' },
  icn: { t: 'Indian Chemical News, "GAIL Q2 profit jumps to Rs 4,650 Cr" (31-Oct-2026: volumes, capex)', url: 'https://www.indianchemicalnews.com/gas/gail-q2-profit-jumps-to-rs-4650-cr-32465' },
  seg: { t: 'Segment results from the 30-Oct-2026 filing, as reported by CompoundingAI (30-Oct-2026) and Investywise (H1 segment results)', url: 'https://compoundingai.in/market-news/gail-q2-fy27-results-analysis' },
  pl: { t: 'PL Capital, GAIL Q2FY27 result update (30-Oct-2026): Bloomberg consensus, guidance, TP ₹206', url: 'https://www.plindia.com/pl-research/gail-india-gail-in-q2fy27-result-update-transmission-vol-guid-raised-on-increased-gas-consumption-buy/' },
  bt: { t: 'Business Today, 30-Oct-2026 15:25 IST (share-price reaction)', url: 'https://businesstoday.in/markets/stocks/story/gail-shares-gain-over-3-on-q2-earnings-check-details-564783-2026-10-30' },
  scr: { t: 'Screener.in quarterly results, standalone (EBITDA = operating profit) and daily closes', url: 'https://www.screener.in/company/GAIL/' },
};

// GAM's implied Q2 = the rest of FY27E after Q1, spread evenly over Q2-Q4, as the initiation stated it
// (assumptions _why): marketing EBITDA ₹6,000 cr less Q1 ₹3,766 cr = ~₹745 cr a quarter; LHC ₹1,700 cr less Q1 ₹802 cr =
// ~₹300 cr; petchem ₹350 cr less Q1 (₹11) cr = ~₹120 cr; transmission ₹8,488 cr less Q1 ₹2,142 cr = ~₹2,115 cr; LPG
// transmission ₹558 cr less ₹139 cr = ~₹140 cr; other ~₹188 cr; corporate/unallocated (₹2,300 cr less Q1 ~₹640 cr)/3.
// PAT: other income (₹2,450 cr less Q1 ₹572 cr)/3, D&A (₹3,450 cr less ₹865 cr)/3, finance cost (₹1,250 cr less ₹310 cr)/3, tax 22.8%.
// Segment EBIT estimates deduct Q1 segment D&A (marketing ₹285 cr, LHC ₹30 cr, petchem ₹111 cr).
const est = { rev: (153723 - 38953) / 3, ebitda: 2115 + 140 + 745 + 120 + 300 + 188 - (2300 - 640) / 3 };
est.pbt = est.ebitda + (2450 - 572) / 3 - (3450 - 865) / 3 - (1250 - 310) / 3; est.pat = est.pbt * (1 - 0.228); est.eps = est.pat / sh;
est.mkt = 745 - 285; est.lhc = 300 - 30; est.pc = 120 - 111;
const act = { rev: 45895, ebitda: 6412, pat: 4650, eps: 7.07, mkt: 3284.3, lhc: 442.1, pc: -22.2 };
const q1 = { rev: 38953, ebitda: 6376, pat: 4292, eps: 6.53, mkt: 3481.3, lhc: 772.5, pc: -122.5 };
const q2fy26 = { rev: 35008, ebitda: 3191, pat: 2217, eps: 3.37, mkt: 1304.1, lhc: 111.8, pc: -299.2 };
const mg = o => o.ebitda / o.rev * 100;
const cons = { ebitda: 4520, pat: 3020 }; // Bloomberg consensus via PL Capital (INR45.2 bn / 30.2 bn)
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Gas marketing EBIT (₹ cr)', a: act.mkt, e: est.mkt, c: null, y: q2fy26.mkt, q: q1.mkt, f: 'n0' },
    { k: 'LPG & liquid HC EBIT (₹ cr)', a: act.lhc, e: est.lhc, c: null, y: q2fy26.lhc, q: q1.lhc, f: 'n0' },
    { k: 'Petrochemicals EBIT (₹ cr; Q2FY26 (299), Q1 (123))', a: act.pc, e: est.pc, c: null, y: null, q: null, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'Standalone. GAM est. = the rest of FY27E after Q1 spread evenly over Q2-Q4, as stated at initiation (marketing EBITDA ~₹745 cr a quarter, LPG/liquid HC ~₹300 cr, petchem ~₹120 cr, transmission ~₹2,115 cr). Consensus = Bloomberg, via PL Capital. Revenue and EBITDA as Screener (reported revenue from operations ₹45,924 cr). Petchem: loss narrowed from ₹299 cr (Q2FY26) and ₹123 cr (Q1); % changes on negative bases are not meaningful (the miss vs GAM is ₹31 cr).',
  src: [SRC.scr, SRC.seg, SRC.pl, SRC.pr],
};

// Transmission EBIT (natural gas + LPG) is derived: H1 transmission-services result ₹3,709 cr less Q1 (₹1,783 + ₹123 cr).
const ops = {
  verticals: [
    ['Gas marketing EBIT (₹3,284 cr; GAM ₹460 cr)', r1((3284.3 / 3481.3 - 1) * 100), r1((3284.3 / 1304.1 - 1) * 100)],
    ['Transmission EBIT, gas + LPG (₹1,804 cr, derived)', r1((1803.5 / 1905.6 - 1) * 100), r1((1803.5 / 1542.7 - 1) * 100)],
    ['LPG & liquid HC EBIT (₹442 cr; GAM ₹270 cr)', r1((442.1 / 772.5 - 1) * 100), r1((442.1 / 111.8 - 1) * 100)],
    ['Petrochemicals EBIT (₹(22) cr; Q1 ₹(123) cr)', null, null],
    ['Gas transmission revenue (₹3,311 cr)', r1((3310.7 / 3042.1 - 1) * 100), r1((3310.7 / 2735.4 - 1) * 100)],
    ['Gas marketing revenue (₹41,226 cr)', r1((41226 / 34437.6 - 1) * 100), r1((41226 / 31422.7 - 1) * 100)],
  ],
  geos: [
    ['Gas transmission (130.1 mmscmd)', 6.3, 5.3],
    ['Gas marketing (97.2 mmscmd)', r1((97.23 / 93.82 - 1) * 100), r1((97.23 / 105.5 - 1) * 100)],
    ['LPG transmission (1,130 kt)', r1((1130 / 1077 - 1) * 100), r1((1130 / 1167 - 1) * 100)],
    ['Liquid HC production (256 kt)', r1((256 / 232 - 1) * 100), null],
    ['Polymer production (204 kt)', r1((204 / 51 - 1) * 100), null],
  ],
  kpis: [
    ['Transmission tariff (₹/scm, implied)', '2.77', '2.76', 'Revenue ₹3,311 cr on 130.1 mmscmd; interim tariff of ₹65.69/mmBtu in force all quarter'],
    ['Peak transmission day (mmscmd)', '147.6', '', 'Record, 21-Sep-2026'],
    ['Gas marketing EBIT margin (%)', '8.0', '10.1', 'H1 marketing EBIT ₹6,766 cr: already ~1.5x the old ₹4,000-4,500 cr annual guidance'],
    ['FY27 transmission volume guidance (mmscmd)', '126-127', '~123', 'FY28: 134-135, on CGD and refinery demand'],
    ['Marketing PBT guidance (₹ cr)', 'FY27 9,000-9,500', '4,000-4,500', 'FY28: 4,500-5,000 on 100+ mmscmd'],
    ['Capital outlay (₹ cr)', 'H1 7,600', '6,176 (Q1)', 'FY27 plan ~12,900 (was ~11,500); ₹4,776 cr operational incl. ship charters'],
    ['Net worth / LT loans (₹ cr, 30-Sep)', '74,979 / 13,393', '', 'Debt-equity 0.29'],
    ['PDH-PP Usar (500 KTA)', 'Jun-2027', '', 'Scheduled completion 30-Jun-2027 (±6 months); commissioning in FY28'],
    ['GAIL Gas', 'IPO in FY28', '', 'Board approved listing; 275 CNG stations and 3.7 lakh PNG connections over two years'],
  ],
  src: [SRC.ppt, SRC.icn, SRC.call, SRC.pl, SRC.seg],
};

const quotes = [
  ['Chairman & Managing Director, GAIL (results statement, as reported)', 'resilience and agility during a challenging period', 'pr'],
  ['Chairman & Managing Director, GAIL (results statement, as reported)', 'meeting customer requirements and maintaining uninterrupted supplies remained the company\'s foremost priorities', 'pr'],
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
    ['Transmission volume (mmscmd)', [123, 127, 131], [126, 132, 136]],
    ['Transmission tariff (INR/scm)', [2.74, 2.74, 2.74], [2.76, 2.76, 2.76]],
    ['Marketing EBITDA (₹ \'000 cr)', [6.0, 5.2, 5.5], [0, 1, 2].map(i => seg('mkt')[i] / 1000)],
    ['LPG & liquid HC EBITDA (₹ \'000 cr)', [1.7, 0.92, 0.95], [0, 1, 2].map(i => seg('lhc')[i] / 1000)],
  ],
};

const P = V.sotp.parts, pv = nm => P.find(p => p.name.startsWith(nm)).perShare;
const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf'), so = V.blend.methods.find(m => m.key === 'sotp');
const oldEps = oe.map(r1), newEps = ne.map(r1);
const out = {
  symbol: 'GAIL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A trading windfall, not a new earnings base: FY27E EPS +35%, target +7%, still SELL',
  verdict: `A big beat: EBITDA ₹${n0(act.ebitda)} cr was double our path and 42% above consensus, on gas marketing. We raise FY27E EPS ${Math.round((ne[0] / oe[0] - 1) * 100)}% to ₹${newEps[0]} but FY28E only ${Math.round((ne[1] / oe[1] - 1) * 100)}%, as management itself guides marketing back to ₹4,500-5,000 cr. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} that is ${Math.round(V.upside)}%: SELL.`,
  takeaways: [
    `Standalone EBITDA ₹${n0(act.ebitda)} cr (Q1 ₹6,376 cr; Q2FY26 ₹3,191 cr) vs our ₹${n0(est.ebitda)} cr and Bloomberg ₹4,520 cr; PAT ₹${n0(act.pat)} cr (+110% YoY). Revenue ₹45,924 cr (+31% YoY) on higher LNG prices and volumes.`,
    'The beat is gas marketing: EBIT ₹3,284 cr (Q1 ₹3,481 cr) against ~₹460 cr on our path. Supply contracts priced on lagged oil (JCC) and US Henry Hub stayed cheap against spot LNG through the West Asia disruption. Management now guides FY27 marketing PBT of ₹9,000-9,500 cr, so H2 is ~₹1,100-1,400 cr a quarter, and FY28 back to ₹4,500-5,000 cr.',
    'The regulated core is better too: transmission 130.1 mmscmd (+6% QoQ), FY27 guidance raised to 126-127 mmscmd (was ~123) and FY28 134-135. Liquid HC EBIT ₹442 cr beat our ~₹270 cr; petchem lost only ₹22 cr as Pata ran (204 kt of polymer).',
    `What changed: FY27E EBITDA +${Math.round((F.ebitda[0] / old.ebitda[0] - 1) * 100)}%, FY28-29E EPS +${Math.round((ne[1] / oe[1] - 1) * 100)}% / +${Math.round((ne[2] / oe[2] - 1) * 100)}% (transmission volumes, a slightly higher marketing base). The FY27 windfall is cash, worth ~₹3 a share in the SOTP. Same 5.5x EV/EBITDA; the stock's +5% on results leaves it above our target.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation said GAIL is a pipeline annuity plus three commodity businesses, and that the Q1 marketing gain would reverse. Q2 says the reversal is later, not that it is cancelled: management\'s own FY28 marketing guidance (₹4,500-5,000 cr PBT) is half the FY27 run-rate and close to the ~₹4,500 cr it has guided for three years. So we take the windfall into FY27E and keep the FY28-29E marketing base near the old level (EBITDA ₹5,600 cr, was ₹5,200 / 5,500 cr).',
    'The part that matters for value moved up: transmission volume. Q2 averaged 130 mmscmd with a record 147.6 mmscmd day, and the FY28 guide is 134-135. We take 126 / 132 / 136 mmscmd for FY27-29E (was 123 / 127 / 131), below guidance because GAIL has guided above outturn before, and a tariff of ₹2.76/scm (was ₹2.74; Q2 implied ~₹2.77). That lifts Sep-28E transmission EBITDA ~5% and the SOTP by ~₹3.5 a share.',
    'What we did not change: petchem (management still guides breakeven in FY27; we keep EBITDA ₹350 cr), corporate costs, other income and the multiples. Capex rises to ₹10,000 cr in FY27E (plan ₹12,900 cr of outlay, was ~₹11,500 cr). Listed stakes stay at their 30-Sep-2026 values: a one-month move in ONGC or Petronet is not a reason to re-mark the method.',
  ],
  valuation: {
    rows: [
      ['SOTP (primary)', `5.5x Sep-28E segment EBITDA: transmission ₹${r1(pv('Natural gas transmission'))}, marketing ₹${r1(pv('Natural gas marketing'))}, others net of corporate costs; net debt; listed stakes ₹${r1(pv('Listed stakes'))}`, Math.round(so.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `Method and multiple unchanged (sum of the parts on 5.5x Sep-28E EV/EBITDA: GAIL's own forward multiple since 2021 adjusted for the gas sector's de-rating; listed stakes at market less 20%). The target rises to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}): transmission +₹3.5, marketing +₹2.1, and the FY27 windfall cutting Sep-27E net debt +₹2.7 a share. At the 2-Nov-2026 close of ₹${n0(M.price.last)} (₹167.9 before the results, +5.4%) the stock prices in more than our base case: it needs the bull case's tariff review or marketing staying near ₹6,000 cr.`,
    scen: [['Bear', SC.bear.tp, '3.5x: Brent ~US$60 turns the JCC lag into a loss, volumes stall, petchem loses money; stakes at a 30% discount'], ['Base', V.tp, '5.5x Sep-28E EBITDA'], ['Bull', SC.bull.tp, '6.5x: +₹15/mmBtu tariff review, 133+ mmscmd, marketing near ₹6,000 cr, petchem ~₹1,000 cr']],
  },
  risks: [
    'Upside risk to our SELL: marketing gains persist into FY28 (another LNG supply shock, or Henry Hub staying cheap against JCC/spot LNG).',
    'Upside: PNGRB grants the +₹15/mmBtu tariff review, or volumes reach the 134-135 mmscmd FY28 guide.',
    'Upside: GAIL Gas listing (FY28) crystallises value we hold at book.',
    'Downside: a fall in Brent reverses the JCC lag into losses; higher system-use gas cost under PNGRB\'s new rules.',
    'Downside: PDH-PP (Jun-2027 ±6 months) and petchem margins; state-directed projects (urea, coal gasification).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 30-Oct-2026 results, investor presentation and earnings call, results-day news and broker notes, and the 2-Nov close of ₹177.00 (Screener.in daily series). The full results filing on BSE could not be fetched (automated access refused): segment figures are as reported by the cited news sites.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`GAIL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} / PAT ${Math.round(est.pat)} vs act ${act.ebitda} / ${act.pat}; EPS old ${oldEps} new ${newEps}`);

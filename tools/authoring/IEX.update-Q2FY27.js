// IEX Q2FY27 results update (dated 30-Oct-2026: results filed after market on 29-Oct-2026 at 17:31 IST with the
// investor presentation; the earnings call was held on the afternoon of 30-Oct-2026). March year: Jul-Sep 2026 = Q2FY27.
// Writes data/raw/IEX/research/updates/Q2FY27.json, read by public/update.html. New estimates/target come from
// data/models/IEX.json; old ones from history.json (initiation).
// Usage: node src/model.js IEX && node tools/authoring/IEX.update-Q2FY27.js && node src/model.js IEX
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'IEX', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'IEX.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-30';
if (M.meta.asOf !== DATE) throw new Error(`IEX model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => (a / b - 1) * 100;
const r5 = v => Math.round(v / 5) * 5;

// Sources (all public by the end of 30-Oct-2026). BSE's announcement API refuses our tool's identity, so the results
// date and time come from Sovrenn's results page; the deck and transcript are BSE attachments listed by Screener.
const SRC = {
  ppt: { t: 'IEX Q2FY27 investor presentation, filed with BSE/NSE 29-Oct-2026 (consolidated summary p.36, product mix p.10, coupling update pp.22-23)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=9155f08d-bc64-4848-9660-3e1279c3604d.pdf' },
  call: { t: 'IEX Q2FY27 earnings call hosted by Axis Capital, 30-Oct-2026 afternoon (transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=ffdd75f1-9db4-4766-8673-727451a59a11.pdf' },
  sov: { t: 'Sovrenn results page: Q2FY27 consolidated results declared 29-Oct-2026 17:31 IST (revenue, other income, share of associates, PBT, tax, PAT)', url: 'https://www.sovrenn.com/financial-results/indian-energy-exchange' },
  hs: { t: 'HDFC Sky news, 30-Oct-2026 11:00 IST: "IEX Q2 profit rises 13% to Rs 139 cr as power trading volumes grow" (company statement: volumes, prices, IGX, ICX)', url: 'https://hdfcsky.com/news/iex-q2-profit-rises-13percent-to-rs-139-cr-as-power-trading-volumes-grow' },
  pl: { t: 'PL Capital (Prabhudas Lilladher), IEX Q2FY27 result update, 30-Oct-2026: HOLD, TP ₹112 (from ₹135); pre-results estimates and segment volumes (standalone)', url: 'https://plindia.com/ResReport/IEX-30-10-26-PL.pdf' },
  nse: { t: 'NSE equity bhavcopy, 30-Oct-2026 (IEX close ₹100.90; previous close ₹105.35)', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261030_F_0000.csv.zip' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = revenue from operations less operating costs, before other income)', url: 'https://www.screener.in/company/IEX/consolidated/' },
};

// Q2FY27 actual (consolidated, ₹ cr). Revenue ₹167.10 cr and total income ₹202.96 cr (other income ₹35.86 cr); share of
// IGX profit ₹11.05 cr (IGX PAT ₹23.4 cr x 47.28%); PBT ₹181.40 cr incl. it; PAT ₹139.24 cr. Operating costs ₹25.8 cr =
// revenue + other income + IGX share - depreciation ₹6.1 cr - finance cost ₹0.68 cr - PBT. Other income below includes the
// IGX share (Screener's basis). Q1FY27: revenue ₹157.87 cr (H1 ₹324.97 cr less Q2), other income ₹44.93 cr + IGX ₹7.7 cr.
// GAM's implied Q2 estimate = the initiation's stated path (assumptions.revenueBuild, _marginWhy, _otherIncomeWhy):
// electricity volume +16% YoY on Q2FY26's 35.2 BU, revenue per unit at the FY27E 4.19 paise (4.366 x 0.96), EBITDA margin
// 84%, other income = (FY27E ₹157 cr - Q1 ₹52.63 cr) / 3, depreciation (₹20.93 cr - ₹6.0 cr) / 3, finance cost
// (₹3 cr - ₹0.77 cr) / 3, tax 24.5%.
const est = { vol: 39.7 / 1.127 * 1.16, ppu: 4.366 * 0.96 }; // Q2FY26 volume = 39.7 BU / 1.127 (reported growth) = 35.2 BU
est.rev = est.vol * est.ppu; est.ebitda = est.rev * 0.84; est.oi = (157 - 52.63) / 3;
est.pbt = est.ebitda + est.oi - (20.93 - 6.0) / 3 - (3 - 0.77) / 3; est.pat = est.pbt * (1 - 0.245); est.eps = est.pat / sh;
const act = { vol: 39.7, rev: 167.10, ebitda: 167.10 - 25.81, oi: 35.86 + 11.05, pbt: 181.40, pat: 139.24, eps: 1.56 };
const q1 = { vol: 37.5, rev: 157.87, ebitda: 130.97, oi: 44.93 + 7.7, pbt: 176.83, pat: 134.75, eps: 1.51 };
const q2fy26 = { vol: 39.7 / 1.127, rev: 154, ebitda: 133, oi: 34, pbt: 161, pat: 123.35, eps: 1.38 };
// Consensus proxy: PL Capital's pre-results estimates (standalone: revenue ₹161.8 cr, EBITDA ₹139.4 cr, margin 86.2%,
// PAT ₹125.9 cr vs standalone actuals ₹165.0 / 139.5 / 132.8 cr), put on the consolidated basis by the same ratio.
const pl = { rev: act.rev * 1618 / 1650, ebitda: act.ebitda * 1394 / 1395, pat: act.pat * 1259 / 1328 };
const mg = o => o.ebitda / o.rev * 100, pu = o => o.rev / o.vol;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Electricity traded (BU)', a: act.vol, e: est.vol, c: null, y: q2fy26.vol, q: q1.vol, f: 'n1' },
    { k: 'Revenue per unit (paise)', a: pu(act), e: est.ppu, c: null, y: pu(q2fy26), q: pu(q1), f: 'n2' },
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: pl.rev, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: pl.ebitda, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(pl), y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income incl. IGX share (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: pl.pat, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: electricity volume +16% YoY (${r1(est.vol)} BU) at the FY27E ${est.ppu.toFixed(2)} paise a unit, EBITDA margin 84%, other income ₹${n0(est.oi)} cr (FY27E less Q1, over three quarters), tax 24.5%. Consensus = PL Capital's pre-results estimates (standalone), scaled to the consolidated basis; no poll was found. EBITDA on Screener's basis (before other income); the company's EBITDA (₹188 cr) includes other income and the IGX share. Other income includes the share of IGX profit: ₹11.05 cr (Q1 ₹7.7 cr; Q2FY26 ₹4.5 cr). Revenue per unit = revenue ÷ electricity traded (GAM calc.).`,
  src: [SRC.sov, SRC.ppt, SRC.scr, SRC.pl],
};
// Segment volumes (MU) from PL Capital's table of company data: Q2FY27 / Q1FY27 / Q2FY26. Green = electricity total less
// DAM, TAM and RTM (GAM calc.); its YoY is left blank because PL's Q2FY26 split does not add up to the reported 35.2 BU.
const seg = { dam: [14855, 13345, 14535], tam: [5475, 5344, 3008], rtm: [16485, 16018, 14924] };
const green = [39678 - 14855 - 5475 - 16485, 37535 - 13345 - 5344 - 16018];
const g = (a, i) => r1(pc(a[0], a[i]));
const ops = {
  verticalsHead: 'Electricity traded by market', geosHead: 'Prices, certificates and group companies', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    [`Real-Time Market (${r1(seg.rtm[0] / 1000)} BU)`, g(seg.rtm, 1), 10.5],
    [`Day-Ahead Market (${r1(seg.dam[0] / 1000)} BU)`, g(seg.dam, 1), g(seg.dam, 2)],
    [`Term-Ahead Market incl. DAC, intraday (${r1(seg.tam[0] / 1000)} BU)`, g(seg.tam, 1), g(seg.tam, 2)],
    [`Green markets, G-DAM and G-TAM (~${r1(green[0] / 1000)} BU)`, r1(pc(green[0], green[1])), null],
    ['Electricity traded, total (39.7 BU)', r1(pc(39.7, 37.5)), 12.7],
  ],
  geos: [
    ['DAM average price (₹5.72 a unit)', null, 46],
    ['RTM average price (₹5.24 a unit)', null, 49],
    ['RECs traded (15.3 lakh)', r1(pc(15.27, 9.77)), r1(pc(15.3, 44))],
    ['IGX gas traded (42 mn MMBtu)', r1(pc(42, 69.5 - 42)), 160],
    ['IGX PAT (₹23.4 cr)', r1(pc(23.4, 39.7 - 23.4)), 144],
    ['ICX I-RECs issued (52 lakh)', r1(pc(52, 94 - 52)), 38.4],
    ['All-India power demand (502 BU)', null, 11.5],
  ],
  kpis: [
    ['Electricity traded (BU)', '39.7', '37.5', 'H1FY27 77.2 BU (+14.2%); management guides ~15% for FY27'],
    ['RTM share of electricity volume (%)', r1(seg.rtm[0] / 39678 * 100).toFixed(1), r1(seg.rtm[1] / 37535 * 100).toFixed(1), 'Ahead of DAM for a second quarter; record day of 315 MU in September'],
    ['DAM share of electricity volume (%)', r1(seg.dam[0] / 39678 * 100).toFixed(1), r1(seg.dam[1] / 37535 * 100).toFixed(1), 'FY16: 95%; weak monsoon moved buying to term contracts'],
    ['Market share in DAM and RTM (%)', '99+', '99+', 'CMD on the call; IEX share of TAM ~35%'],
    ['Revenue per unit (paise, GAM calc.)', pu(act).toFixed(2), pu(q1).toFixed(2), 'H1FY26 4.38; RECs traded −65% YoY after the buyout option'],
    ['EBITDA margin (%)', r1(mg(act)).toFixed(1), r1(mg(q1)).toFixed(1), 'Standalone other expenses +41.5% YoY (PL)'],
    ['Treasury income, % of total income', r1(35.86 / 202.96 * 100).toFixed(1), r1(44.93 / 202.8 * 100).toFixed(1), 'CFO: 15-18% range expected to continue'],
    ['Share of IGX profit (₹ cr)', '11.05', '7.7', 'Stake 47.28%; must fall to 25% by end-December 2026 (IPO on track)'],
    ['Market coupling', 'No change', 'Draft', 'Draft rules 17-Apr-2026, hearing 10-Jun; CMD: "another 1.5 to 2 years"'],
    ['Buyback', 'Under evaluation', 'n.a.', 'CMD: "the price is low and we will definitely consider this option"'],
  ],
  src: [SRC.call, SRC.ppt, SRC.hs, SRC.pl],
};

const quotes = [
  ['Satyanarayan Goel, Chairman & MD', 'It is difficult to say any definite timeline about it, but definitely not in this calendar year. My own estimate is that it may take another 1.5 to 2 years also, but it all depends on after the regulations ...', 'call'],
  ['Satyanarayan Goel, Chairman & MD', 'But now end of October and the prices have again corrected, they are down to almost about INR4 per unit, and there is enough availability of power in both DAM and RTM. So, volumes have started increasing in DAM and RTM now.', 'call'],
  ['Satyanarayan Goel, Chairman & MD', 'Our exchange IEX, we have been growing at a rate of almost about 14%-15%, and I am sure this year we should achieve a growth rate of 15%.', 'call'],
  ['Rohit Bajaj, Joint MD', 'Almost 80% of the volume was contributed by the bigger ones ... Now with the new policy being in place, it is impacting the volume and precisely for this reason, we have seen the volume going down drastically.', 'call'],
  ['Vineet Harlalka, CFO', 'Presently it is in the range of 15% to 18%, so we think the treasury income should be remaining in that range.', 'call'],
  ['Satyanarayan Goel, Chairman & MD', 'And coupling in RTM is definitely going to be challenging.', 'call'],
  ['Satyanarayan Goel, Chairman & MD', 'Buyback, yes, the price is low and we will definitely consider this option also.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const AS = require(path.join(RD, 'assumptions.json')), RB = AS.revenueBuild;
const bu = gr => gr.reduce((a, x) => { a.push((a.length ? a.at(-1) : RB.baseFy26.volumeBu) * (1 + x / 100)); return a; }, []).map(r1);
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
    ['Electricity traded (BU)', bu([16, 12, 6]), bu(RB.volumeGrowthPct)],
    ['Other income incl. IGX share (₹ cr)', [157, 170, 178], F.otherIncome.map(Math.round)],
    ['Depreciation (₹ cr)', [20.9, 23.2, 25.4], F.dep.map(r1)],
    ['Tax rate (%)', [24.5, 24.5, 24.5], AS.taxRate],
  ],
};
const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const chg = i => r1(pc(ne[i], oe[i])), px = M.price.last;
const uw = r5(18 * pe.metric), uwUp = pc(uw, px); // the initiation's "value we would underwrite": 18x, post-order history only
const sgn = v => (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(1);
const out = {
  symbol: 'IEX', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-29', price: px, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `The monsoon moved volume to term contracts; treasury and IGX carried profit. Target ₹${n0(V.tp)}, BUY retained`,
  verdict: `Below our path on volume and revenue, above it on profit (PAT +${r1(pc(act.pat, est.pat))}%, on other income). We change FY27-29E EPS by ${sgn(chg(0))}% / ${sgn(chg(1))}% / ${sgn(chg(2))}% and the target by ${sgn(pc(V.tp, prev.tp))}% to ₹${n0(V.tp)}; at ₹${px.toFixed(2)} the stock offers ${Math.round(V.upside)}% upside: BUY. Even the multiple we said we would underwrite (18x) now gives ₹${uw}, +${Math.round(uwUp)}%.`,
  takeaways: [
    `Electricity traded 39.7 BU (+12.7% YoY) against our ${r1(est.vol)} BU (+16%): the weak monsoon pushed discoms into bilateral and term contracts, so DAM grew only 2% while TAM rose 82% (IEX has ~35% of TAM). RTM +10.5% to 16.5 BU, ~42% of volume. Revenue ₹${n0(act.rev)} cr (+8.5% YoY), ${r1(-pc(act.rev, est.rev))}% below our path; revenue per unit (${pu(act).toFixed(2)} paise) was as we expected.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (our 84.0%; Q1 83.0%). Other income ₹${n0(act.oi)} cr (treasury ₹36 cr, IGX share ₹11 cr as IGX profit rose 144%) lifted PAT to ₹${n0(act.pat)} cr (+12.9% YoY): ${r1(pc(act.pat, est.pat))}% above our path and ${r1(pc(act.pat, pl.pat))}% above PL Capital's estimate.`,
    'Market coupling: no movement since the June hearing on the draft rules; the CMD expects "another 1.5 to 2 years" and said RTM coupling gets harder if the bidding window shrinks to 5 minutes. A buyback is being evaluated; the IGX stake falls to 25% by December. The stock fell 4.2% to ₹100.90 on 30-Oct (NSE), 6% below our initiation price.',
    `What changed: FY27E volume growth 14% (was 16%), other income up ~₹19 cr (treasury and IGX), depreciation and tax trued up to H1. EPS ${sgn(chg(0))}% for FY27E and ${sgn(chg(1))}% / ${sgn(chg(2))}% for FY28-29E; the 30x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the volume half of the thesis: all-India demand rose a record 11.5% in Q2 and IEX traded 14% more electricity in H1. It also shows the one way IEX loses volume without coupling: when power is short, discoms lock in bilateral and term contracts, where IEX has about a third of the market, instead of buying day-ahead. That is seasonal and weather-driven, and the CMD says DAM and RTM volumes recovered as prices fell to ~₹4 a unit by end-October. We take FY27E at +14% (H2 ~+14%), below the 15% guidance, and keep +12% / +6% for FY28-29E.',
    `Revenue per unit held at 4.21 paise in Q2 and in H1 (H1FY26 4.38): the certificate collapse (RECs −65% YoY, as large buyers use the buyout option) is already in the base, so we keep −4% for FY27E. Other income ran ahead of us: ₹99.5 cr in H1 against ₹157 cr for the whole of FY27E in the initiation. The CFO expects treasury income to stay at 15-18% of total income (~₹34 cr a quarter), and IGX is growing 40-50%, though IEX's share drops to 25% after the December offer for sale. FY27E other income goes to ₹${n0(F.otherIncome[0])} cr (was ₹157 cr); FY28-29E are unchanged. We do not count the gain on the IGX sale until it happens.`,
    `Coupling: the CMD's "1.5 to 2 years" after rules that are not yet notified fits our base, which couples the Day-Ahead Market from FY29. Net, EPS ${sgn(chg(0))}% / ${sgn(chg(1))}% / ${sgn(chg(2))}% for FY27-29E. At ₹${px.toFixed(2)} the stock trades at ${r1(px / pe.metric)}x Sep-28E EPS, close to our bear multiple (16.5x): the market prices coupling as near and harsh, while profit grew 12% in H1.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus own treasury`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (30x P/E on Sep-28E EPS: IEX's own forward-P/E median since Apr-2021 times the power set's five-year move, derived at initiation); one month on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 30-Oct-2026 close of ₹${px.toFixed(2)} (NSE). The regime-break flag stands: that median was set mostly before the July-2025 coupling order. On the post-order history alone (18x, the value we said we would underwrite) the stock is worth ₹${uw}, +${Math.round(uwUp)}%: after the fall in the price, that too clears the BUY line. PL Capital (30-Oct) is at HOLD, ₹112, on 15x. DCF ₹${n0(dcf.value)} stays the low cross-check.`,
    scen: [['Bear', SC.bear.tp, '16.5x: coupling rules notified in FY27, DAM coupled in FY28, share and fee fall'], ['Base', V.tp, '30x Sep-28E; DAM coupled from FY29'], ['Bull', SC.bull.tp, '32x: coupling delayed or IEX keeps most DAM volume; new products add volume']],
  },
  risks: [
    'Coupling: final rules notified sooner or harsher than we assume; DAM (~37% of electricity volume) would then be shared with two rivals (bear case ₹85).',
    'Fees: a CERC cut to the 2-paise-a-side cap, or fee competition after coupling (management knows of no draft to cut the TAM ceiling).',
    'Weather and supply: shortage quarters move discom buying to bilateral and term contracts, where IEX has ~35% share.',
    'Other income: lower interest rates or a smaller clients\' float; the IGX share falls to 25% from Q4FY27.',
    'Upside risks: a buyback (management "will definitely consider"), the IGX sale gain, coal and carbon-credit exchanges.',
  ],
  estimates,
  keyFinNote: 'EPS on 89.15 crore shares (FY26 profit ÷ EPS; 89.17 crore issued, ₹1 face value, after the 2:1 bonus in FY22). Other income includes the equity-accounted share of IGX profit; estimates exclude any gain on the IGX offer for sale.',
  asOfNote: 'Written with information public by the end of 30-Oct-2026: the 29-Oct-2026 results (filed after market) and investor presentation, the earnings call held on the afternoon of 30-Oct (quoted from the transcript the company filed afterwards), results-day news, the PL Capital result note of 30-Oct-2026, and the 30-Oct NSE closing price (bhavcopy).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`IEX Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est vol ${r1(est.vol)} rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} PAT ${r1(est.pat)} vs act ${act.pat}; cons PAT ${r1(pl.pat)}; EPS chg ${chg(0)}/${chg(1)}/${chg(2)}; underwrite ${uw}`);

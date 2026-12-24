// Paradeep Phosphates Q2FY27 (Jul-Sep 2026; March year-end, per the FY26 annual report and the quarterly filings) results
// update, dated 4-Nov-2026. The board approved the results on Thursday 29-Oct-2026 (reported that evening; the stock fell
// 7.6% on 30-Oct); the press release and earnings presentation were filed on 2-Nov-2026 and the earnings call was held on the
// afternoon of 3-Nov-2026. We date the note the trading day after the call (as COROMANDEL, ACC, CGCL), so the volumes in the
// deck and the call are public. Writes data/raw/PARADEEP/research/updates/Q2FY27.json, read by public/update.html. New
// estimates, target and scenarios come from data/models/PARADEEP.json; old estimates are the initiation's (history.json); old
// drivers are the frozen initiation model (public/frozen/PARADEEP.json).
// Usage: node src/model.js PARADEEP && node tools/authoring/PARADEEP.update-Q2FY27.js && node src/model.js PARADEEP
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PARADEEP', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PARADEEP.json'), 'utf8'));
const O = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'PARADEEP.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`PARADEEP model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = O.forecast.F, OA = O.research.assumptions, NA = M.research.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
// Closes (Screener.in daily series): 29-Oct ₹139.79, 30-Oct ₹129.10 (first session after the results), 4-Nov ₹137.21.
// The engine's price files have no PARADEEP close for 4-Nov (it falls back to the 30-Oct weekly point), so price and upside
// are set here from the actual close.
const PX = 137.21, P29 = 139.79, P30 = 129.10;
const upside = (V.tp / PX - 1) * 100;

// Sources (all public by the 4-Nov-2026 close; the call was held on 3-Nov).
const SRC = {
  res: { t: 'Free Press Journal, 29-Oct-2026 18:44 IST: Q2FY27 unaudited results approved by the board that day (exchange filing: P&L, H1, ₹59.98 cr inventory write-down)', url: 'https://www.freepressjournal.in/business/paradeep-phosphates-q2-results-net-profit-falls-65-to-121-crore-despite-7-revenue-growth' },
  pr: { t: 'Paradeep Phosphates press release on Q2FY27 results, BSE/NSE filing, 2-Nov-2026 (12:20 IST)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=b54a80cf-6bf7-4d45-84ca-8a948fc207cc.pdf' },
  deck: { t: 'Paradeep Phosphates Q2FY27 earnings presentation, BSE/NSE filing, 2-Nov-2026 (14:36 IST): volumes, production, P&L, debt', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=9b78d329-3f80-4d67-a82f-0bd84c774353.pdf' },
  call: { t: 'Paradeep Phosphates Q2FY27 earnings call, 3-Nov-2026, afternoon (hosted by Antique Stock Broking; transcript later uploaded to the company website)', url: 'https://www.paradeepphosphates.com/uploads/content/transcriptq2fy27.pdf' },
  pl: { t: 'Prabhudas Lilladher, Q2FY27 result update, 3-Nov-2026 (Accumulate, TP ₹148; pre-results consensus quoted: revenue ₹7,310 cr, EBITDA ₹460 cr)', url: 'https://www.plindia.com/ResReport/PARADEEP-3-11-26-PL.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income) and daily price series (29-Oct to 4-Nov-2026 closes)', url: 'https://www.screener.in/company/PARADEEP/consolidated/' },
};

// GAM's implied Q2FY27 estimate: the path stated in the initiation. FY27E volume 4.35 mt, revenue ₹26,534 cr and EBITDA
// ₹2,131 cr (₹4,900/t) less Q1 actuals (0.985 mt, ₹6,124 cr, ₹720 cr) leave Q2-Q4 at ₹60,655 revenue and ₹4,193 EBITDA per
// tonne (the initiation put the cost squeeze in Q2, "the first full quarter at $1,700/t phosphoric acid and $1,000+/t sulphur,
// without cheap stock"). Q2 volume = FY26's Q2 share of Q2-Q4 volume (1.355 of 3.269 mt = 41.5%). Below EBITDA, FY27E D&A
// (₹421 cr), finance cost (₹540 cr) and other income (₹85 cr) less Q1 (₹106 cr, ₹132 cr, ₹21.6 cr before the Labour Code
// exceptional) spread over three quarters; tax 25.2%; EPS on 103.75 cr shares.
const q1 = { vol: 0.985142, rev: 6124.25, ebitda: 720.2, dep: 105.7, fin: 131.7, oi: 21.6, pat: 392.55, eps: 3.78 };
const fy26q = [1.355103, 1.069676, 0.844153]; // FY26 Q2-Q4 sales volume, mt (company data compiled by PL)
const est = { vol: (OA.build.volumeMt[0] - q1.vol) * fy26q[0] / (fy26q[0] + fy26q[1] + fy26q[2]) };
est.rpt = (init.estimates.sales[0] - q1.rev) * 10 / (OA.build.volumeMt[0] - q1.vol);
est.ept = (init.estimates.ebitda[0] - q1.ebitda) * 10 / (OA.build.volumeMt[0] - q1.vol);
est.rev = est.vol * est.rpt / 10; est.ebitda = est.vol * est.ept / 10;
est.dep = (OF.dep[0] - q1.dep) / 3; est.fin = (OA.interest[0] - q1.fin) / 3; est.oi = (OA.otherIncome[0] - q1.oi) / 3;
est.pat = (est.ebitda - est.dep + est.oi - est.fin) * (1 - OA.taxRate[0] / 100); est.eps = est.pat / sh;
// Actuals (₹ cr; deck in ₹ mn: EBITDA incl. other income 4,312 less other income 178). PAT and EPS as filed (₹121.01 cr; the
// deck shows ₹122.4 cr consolidated). Q2FY26 restated for MCFL, from the same deck.
const act = { vol: 1.014488, rev: 7364.06, ebitda: 413.4, dep: 109.0, fin: 158.0, oi: 17.8, pat: 121.0, eps: 1.16, mfd: 0.633711, trd: 0.380777 };
const y = { vol: 1.355103, rev: 6872.2, ebitda: 656.7, dep: 89.6, fin: 140.3, pat: 341.9, eps: 3.29, mfd: 1.017112, trd: 0.337991 };
const cons = { rev: 7310, ebitda: 460 };
const pt = o => o.rev * 10 / o.vol, et = o => o.ebitda * 10 / o.vol, mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Sales volume (\'000 t)', a: act.vol * 1000, e: est.vol * 1000, c: null, y: y.vol * 1000, q: q1.vol * 1000, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: y.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue per tonne (₹)', a: pt(act), e: pt(est), c: null, y: pt(y), q: pt(q1), f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: y.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(cons), y: mg(y), q: mg(q1), f: 'pct', bp: true },
    { k: 'EBITDA per tonne (₹)', a: et(act), e: et(est), c: null, y: et(y), q: et(q1), f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.fin, e: est.fin, c: null, y: y.fin, q: q1.fin, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E less Q1 for Q2-Q4 (₹${n0(est.rpt)} revenue and ₹${n0(est.ept)} EBITDA per tonne), Q2 volume at FY26's 41.5% share of Q2-Q4, a third of the rest of FY27E D&A, finance cost and other income, tax 25.2%. Consensus = the pre-results consensus quoted by Prabhudas Lilladher (3-Nov-2026); no PAT consensus found (PL's own PAT estimate was ₹166 cr). EBITDA on Screener's basis, before other income: the company's ₹431 cr (₹4,250/t) includes ₹18 cr of other income. Q2FY27 costs include a ₹60 cr write-down of inventory to net realisable value. Q1FY27 PAT includes a ₹21.8 cr Labour Code gain (exceptional).`,
  src: [SRC.res, SRC.deck, SRC.pl, SRC.scr],
};

// Operating metrics (earnings presentation; Q1 = H1 less Q2 where the deck gives only Q2 and H1). Growth in %, QoQ and YoY.
const g = (a, b) => (b ? r1((a / b - 1) * 100) : null);
const ops = {
  verticals: [
    ['Total fertiliser sales (1,014 kt)', g(act.vol, q1.vol), -25.1],
    ['Manufactured products (634 kt)', g(act.mfd, q1.vol - 0.125374), g(act.mfd, y.mfd)],
    ['Traded products (381 kt: DAP, TSP, MOP, AS)', g(act.trd, 0.125374), 12.7],
    ['DAP incl. traded (322 kt)', g(322283, 567472 - 322283), 21.2],
    ['NPK incl. AS, TSP, SSP, MOP (445 kt)', g(445138, 988446 - 445138), -47.6],
    ['Urea (247 kt)', g(247066, 443713 - 247066), 3.0],
  ],
  geos: [
    ['Fertiliser production (581 kt)', g(581343, 1347323 - 581343), -42.2],
    ['NPK production (185 kt)', g(185279, 504082 - 185279), -71.6],
    ['Phosphoric acid production (98 kt)', g(97600, 217970 - 97600), -18.9],
    ['Sulphuric acid production (367 kt)', g(367121, 753369 - 367121), 25.2],
    ['Revenue', g(act.rev, q1.rev), g(act.rev, y.rev)],
    ['EBITDA', g(act.ebitda, q1.ebitda), g(act.ebitda, y.ebitda)],
    ['Finance cost', g(act.fin, q1.fin), g(act.fin, y.fin)],
    ['PAT', g(act.pat, q1.pat), g(act.pat, y.pat)],
  ],
  verticalsHead: 'Sales volumes (Q2FY27)', geosHead: 'Production and P&L (Q2FY27)', cols: ['QoQ (%)', 'YoY (%)'],
  kpis: [
    ['EBITDA per tonne (₹): Screener / company basis', `${n0(et(act))} / 4,250`, `${n0(et(q1))} / ~7,000`, 'After the ₹60 cr inventory write-down (~₹590/t). H1 ₹5,866 on the company\'s basis (H1FY26 ₹5,719)'],
    ['Revenue per tonne (₹)', n0(pt(act)), n0(pt(q1)), 'Mix: ~1.7 lakh t of imported DAP, ~1 lakh t of TSP and 76 kt of MOP sold in Q2 (call)'],
    ['Subsidy receivable (₹ cr)', '~6,700', '~4,600', '~₹3,000 cr billed, ~₹3,700 cr in the channel; ₹2,750 cr received in Q2 and ₹1,200 cr in October'],
    ['Gross debt (₹ cr)', '9,847', '~6,500', 'Mar-26 ₹6,872 cr. Net debt ₹9,366 cr; net debt/equity 1.31x (0.95x at Mar-26)'],
    ['Net working capital (days)', '116 (H1)', '86 (FY26)', 'Inventory stocked for rabi and an unbilled subsidy awaiting the rabi NBS notification'],
    ['PPL product in trade, wholesale + retail (lakh t)', '~9', '~8 (Sep-25)', 'DAP ~2, NPK ~3.5, TSP ~1; industry DAP stocks +20% and NPK +29% YoY at the rabi opening (CCO)'],
    ['Sulphur, international (US$/t)', '850-880', '1,000+ (Q2 buying)', 'Down >$200/t by early November; phosphoric acid rolled over at $1,700/t for Q3'],
    ['Phosphoric acid 0.5 → 0.7 mtpa', 'Q1FY28', 'Aug-Sep 2027 (our model)', 'On track; the 1.0 mtpa phase awaits environmental clearance: H2FY29-FY30'],
  ],
  src: [SRC.deck, SRC.call],
};

const quotes = [
  ['Harshdeep Singh, President & CCO', 'we had some unprecedented situations related to sulphur availability, which was pulling down our actual production. Now, there are some areas that we are finding it a little difficult in terms of viability.', 'call'],
  ['Harshdeep Singh, President & CCO', 'We typically don\'t give, but as a guidance, we say INR 4,500 per ton to INR 5,000 per ton. [EBITDA per tonne, H2FY27]', 'call'],
  ['Bijoy Kumar Biswal, CFO', 'The debt numbers are higher because the high subsidy receivable and the investment in the inventories ... This will be substantially reduced now by end of December.', 'call'],
  ['Rajeev Nambiar, Joint MD & COO', 'We have valued the stock at cost or NRV, whichever is lower. This is on account of this subsidy, NBS is not declared.', 'call'],
  ['Harshdeep Singh, President & CCO', 'this is a new reality, okay, where the shift is happening towards the framework of fertilizer sales, where farmer is going to start making choice', 'call'],
  ['Rajeev Nambiar, Joint MD & COO', 'We see that the worst looks to be over. Looking forward to future, actually, we are optimistic about it.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OB = OA.build, NB = NA.build;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    // margins to 0.01 pt, so FY29E (10.0% both) prints 0 bp rather than a bracketed rounding residue
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => Math.round(v / old.sales[i] * 1e4) / 100), neu: F.ebitda.map((v, i) => Math.round(v / F.sales[i] * 1e4) / 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Volume sold (lakh t)', OB.volumeMt.map(v => v * 10), NB.volumeMt.map(v => v * 10)],
    ['Revenue per tonne (₹ \'000)', OB.revPerTonne.map(v => v / 1000), NB.revPerTonne.map(v => v / 1000)],
    ['EBITDA per tonne (₹ \'00)', OB.ebitdaPerTonne.map(v => v / 100), NB.ebitdaPerTonne.map(v => v / 100)],
    ['Finance cost (₹ cr)', OA.interest, NA.interest],
    ['Other income (₹ cr)', OA.otherIncome, NA.otherIncome],
  ],
};

const blend = k => V.blend.methods.find(m => m.key === k);
const pe = blend('pe'), ev = blend('ev'), dcf = blend('dcf');
const holdMult = PX * 0.95 / pe.metric;
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const ch = i => r1((ne[i] / oe[i] - 1) * 100);
const pv = (a, e) => Math.round((a / e - 1) * 100);
const out = {
  symbol: 'PARADEEP', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-29', price: PX, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Sulphur squeeze cuts volume 25%; margin per tonne on our path, but debt jumps to ₹9,850 cr. FY27E EPS cut ${Math.abs(Math.round(ch(0)))}%, SELL retained`,
  verdict: `A big miss on our path (EBITDA ${pv(act.ebitda, est.ebitda)}%, PAT ${pv(act.pat, est.pat)}%) and on consensus EBITDA (${pv(act.ebitda, cons.ebitda)}%). The cause is volume, down 25% YoY to 1.01 mt as sulphur shortages cut production; EBITDA per tonne (₹${n0(et(act))}) was close to our ₹${n0(est.ept)}. FY27E EPS ${ch(0)}%, FY28-29E ${ch(1)}% / ${ch(2)}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(upside))}% below the ₹${PX.toFixed(2)} close: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+7% YoY) matched consensus (₹7,310 cr) but was ${Math.abs(pv(act.rev, est.rev))}% below our path: volume ${n0(act.vol * 1000)} kt (−25% YoY; our ~${n0(est.vol * 1000)} kt) at ₹${n0(pt(act))} a tonne (our ₹${n0(est.rpt)}), lifted by imported DAP, TSP and MOP. Production fell 42% (NPK −72%) as sulphur was scarce and some grades did not pay to make.`,
    `EBITDA ₹${n0(act.ebitda)} cr (−37% YoY; margin ${r1(mg(act))}%) missed our ₹${n0(est.ebitda)} cr and consensus ₹460 cr, but per tonne it was ₹${n0(et(act))} (our ₹${n0(est.ept)}), after a ₹60 cr write-down of stock to net realisable value: the rabi NBS rates and sulphur compensation were not yet notified. Finance cost rose to ₹158 cr; PAT ₹${n0(act.pat)} cr (−65% YoY) against our ₹${n0(est.pat)} cr.`,
    'Balance sheet: gross debt ₹9,847 cr (Mar-26 ₹6,872 cr; net debt/equity 1.31x) on ~₹6,700 cr of subsidy due (₹3,000 cr billed) and stock built for rabi. The CFO expects debt "substantially reduced" by December and near FY26\'s level by March.',
    'What changed: management guided ₹4,500-5,000 of EBITDA per tonne for H2 and a run rate of ~1 mt a quarter. We cut FY27E volume to 4.0 mt (was 4.35 mt) and raise finance cost; FY28-29E margins per tonne are unchanged and volumes 0.1 mt lower. Method and 9.5x multiple unchanged.',
  ],
  results, ops, quotes,
  keyFinNote: 'EBITDA on Screener\'s basis, before other income (the company\'s EBITDA includes it). FY27E revenue and EBITDA are H1 actuals plus our H2; Q1\'s ₹21.8 cr Labour Code gain is left out of the estimates.',
  view: [
    `The initiation's SELL rested on Q1FY27 (₹7,300 of EBITDA a tonne) being a cheap-stock peak, with Q2 the first full quarter at $1,700/t phosphoric acid and $1,000+/t sulphur. That part held: EBITDA per tonne fell to ₹${n0(et(act))}, close to the ₹${n0(est.ept)} our full year implied for Q2-Q4, and ~₹${n0((act.ebitda + 59.98) * 10 / act.vol)} before the ₹60 cr write-down. What we missed is volume. With sulphur scarce and some grades unviable, production fell 42% (NPK −72%); imports of DAP, TSP and MOP (traded volume 0.38 mt) filled part of the gap, but sales still fell 25% to 1.01 mt against our ~1.39 mt. Traded tonnes earn less and tie up more cash.`,
    `FY27E: we take H2 at ~1.0 mt a quarter, management's run rate ("confident" on Q3; Q4 to favour profit over volume), so 4.0 mt for the year (was 4.35 mt; FY26 4.21 mt). H2 EBITDA of ₹4,550 a tonne on Screener's basis is ~₹4,750 on the company's, the middle of the ₹4,500-5,000 the CCO guided, with no rabi NBS increase assumed (the rates were still pending on 4-Nov). With H1's ₹1,133 cr, FY27E EBITDA is ₹${n0(F.ebitda[0])} cr (was ₹${n0(old.ebitda[0])} cr). Finance cost rises to ₹${n0(NA.interest[0])} cr (H1 ₹290 cr) and other income falls to ₹${NA.otherIncome[0]} cr: FY27E EPS ₹${ne[0].toFixed(1)} (was ₹${oe[0].toFixed(1)}).`,
    `FY28-29E: EBITDA per tonne unchanged at ₹5,400 / ₹5,800: phase-1 phosphoric acid is now due in Q1FY28, the Goa energy project is done and sulphur is easing. We trim volume by 0.1 mt a year (4.45 / 4.70 mt) for the lower base and the e-token sales system, "a new reality" (CCO), and add ₹10 cr of FY28E finance cost: EPS ₹${ne[1].toFixed(1)} / ₹${ne[2].toFixed(1)} (${ch(1)}% / ${ch(2)}%). The bigger worry is debt. Getting back to ~₹6,900 cr by March needs the rabi NBS rates, prompt subsidy and a clean sell-through of stock bought at peak prices while industry DAP and NPK stocks are 20-29% above last year. Management also put the project programme at ₹4,000-4,700 cr to 2029, above the ₹3,900 cr of FY27-29E capex in our model; we keep ours until the phasing is clear.`,
    `The stock fell 7.6% to ₹${P30.toFixed(2)} in the first session after the results (from ₹${P29}) and was back at ₹${PX.toFixed(2)} by 4-Nov, ${Math.round((1 - PX / init.price) * 100)}% below our initiation price. It trades at ${r1(PX / pe.metric)}x our Sep-28E EPS of ₹${r1(pe.metric)}. Prabhudas Lilladher (Accumulate, target cut to ₹148 from ₹173 on 3-Nov) uses 12x on higher earnings (FY29E EPS ₹14.1 vs our ₹${ne[2].toFixed(1)}), which assume full backward integration by FY29.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA less net debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `WACC ~${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (9.5x P/E on Sep-28E EPS: the stock's 11.6x one-year-forward median since listing less the fertiliser sector's 17% discount to its five-year median at initiation) and roll nothing forward: the quarter changes the earnings, not the evidence behind the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(upside))}% below the 4-Nov-2026 close of ₹${PX.toFixed(2)}: SELL. HOLD would need ~${holdMult.toFixed(1)}x, about the stock's own median with no sector discount. EV/EBITDA (₹${Math.round(ev.value)}) and DCF (₹${Math.round(dcf.value)}) also sit below the price.`,
    scen: [['Bear', SC.bear.tp, '8x: rabi rates lag costs, high-cost stock written down, debt stays above ₹9,000 cr'], ['Base', V.tp, `9.5x Sep-28E EPS ₹${r1(pe.metric)}`], ['Bull', SC.bull.tp, '13x: rabi NBS and sulphur compensation restore ₹5,500+/t, debt back to ~₹6,900 cr, phase-1 acid on time']],
  },
  risks: [
    'Upside: rabi NBS rates well above last rabi plus the pending sulphur compensation would lift H2 margins above our ₹4,550/t and reverse part of the ₹60 cr write-down (management expects a "positive" revision).',
    'Upside: sulphur and ammonia keep easing; phase-1 acid starts on time in Q1FY28; debt falls to ~₹6,900 cr by March as the CFO expects.',
    'Downside: stock bought at peak prices, in a channel holding 20-29% more DAP and NPK than last year, forces price cuts or further write-downs in Q4.',
    'Downside: subsidy delays keep gross debt near ₹9,000-10,000 cr and finance cost near ₹160 cr a quarter, while the ₹4,000-4,700 cr project programme is mostly debt-funded.',
    'Volumes: the e-token sales system and a weak monsoon cut NPK demand; policy keeps NPK prices (over ₹2,000 a bag) out of line with DAP (₹1,350).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the Q2FY27 results approved on 29-Oct-2026 (as reported that evening), the press release and earnings presentation filed on 2-Nov-2026, the 3-Nov-2026 earnings call (transcript uploaded later), Prabhudas Lilladher\'s 3-Nov-2026 result note (for the pre-results consensus), and the 4-Nov closing price (Screener.in daily series). The note is dated the trading day after the call, so the deck\'s volumes and the call are public. The rabi 2026-27 NBS rates had not been announced.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`PARADEEP Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est vol ${(est.vol * 1000).toFixed(0)} kt rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${[0, 1, 2].map(ch)}; HOLD needs ${holdMult.toFixed(2)}x`);

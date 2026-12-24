// NUVAMA Q2FY27 results update (dated 11-Nov-2026: results filed 6-Nov-2026 14:17 IST during market hours, earnings call
// on the afternoon of 9-Nov-2026, 10-Nov was a market holiday, so 11-Nov is the first full trading day after both).
// Writes data/raw/NUVAMA/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/NUVAMA.json; old estimates are the initiation's (history.json). Modelled on TCS.update-Q2FY27.js.
// Usage: node src/model.js NUVAMA && node tools/authoring/NUVAMA.update-Q2FY27.js && node src/model.js NUVAMA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NUVAMA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NUVAMA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-11';
if (M.meta.asOf !== DATE) throw new Error(`NUVAMA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 11-Nov-2026).
const SRC = {
  pr: { t: 'Nuvama Q2FY27 earnings release and investor presentation, filed with BSE/NSE 6-Nov-2026 (14:17 IST)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=5be9bdeb-b308-4248-96ec-5b1feb9942e8.pdf' },
  call: { t: 'Nuvama Q2FY27 earnings call, 9-Nov-2026 (afternoon; transcript filed with BSE/NSE 13-Nov-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=221f2d26-3ebb-456a-83a6-af329b57f90e.pdf' },
  mosl: { t: 'Motilal Oswal Q2FY27 result note (BUY, TP ₹2,160), via InvestmentGuruIndia, 10-Nov-2026 15:03 IST', url: 'https://investmentguruindia.com/newsdetail/buy-nuvama-wealth-ltd-for-target-rs-2-160-by-motilal-oswal-financial-services-ltd647118' },
  scr: { t: 'Screener.in quarterly results (consolidated, gross basis) and daily closes', url: 'https://www.screener.in/company/NUVAMA/consolidated/' },
};

// GAM's Q2 estimate = the path implied by the initiation (assumptions as of 30-Sep-2026): for each deck segment, the FY27E
// forecast less Q1FY27 actual, spread evenly over Q2-Q4 (the initiation took capital markets at ~₹180 cr a quarter, as guided);
// deck costs at the 55% cost-to-income assumed for FY27E; associates (₹10 cr FY27E less ₹2.6 cr in Q1) / 3; tax 25.5%.
// Screener-basis lines: initiation FY27E (revenue ₹5,612 cr, EBITDA ₹3,010 cr, PAT ₹1,251 cr) less Q1FY27 actual, / 3.
const I = { nw: 1100, np: 885, am: 85, as: 918, cm: 722 }, Q1 = { nw: 250, np: 198, am: 22, as: 259, cm: 182 };
const est = {}; for (const k of Object.keys(I)) est[k] = (I[k] - Q1[k]) / 3;
est.wm = est.nw + est.np; est.rev = est.wm + est.am + est.as + est.cm; est.opPbt = est.rev * 0.45; est.opPat = (est.opPbt + (10 - 2.6) / 3) * 0.745;
est.sRev = (5612 - 1376) / 3; est.sEbitda = (3010 - 724) / 3; est.pat = (1251 - 306) / 3; est.eps = est.pat / sh;
const act = { nw: 275, np: 226, wm: 501, am: 15, as: 245, cm: 175, rev: 937, cost: 507, opPbt: 430, opPat: 319, pat: 303, eps: 16.45, sRev: 1366, sEbitda: 730 };
const q1 = { nw: 250, np: 198, wm: 447, am: 22, as: 259, cm: 182, rev: 909, cost: 501, opPbt: 408, opPat: 306, pat: 306, eps: 16.75, sRev: 1376, sEbitda: 724 };
const y1 = { nw: 241, np: 197, wm: 438, am: 14, as: 160, cm: 161, rev: 772, cost: 437, opPbt: 335, opPat: 254, pat: 254, eps: 14.09, sRev: 1135, sEbitda: 593 };
const om = o => o.opPbt / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Net revenue, deck basis (₹ cr)', a: act.rev, e: est.rev, c: null, y: y1.rev, q: q1.rev, f: 'n0' },
    { k: '  Wealth management (₹ cr)', a: act.wm, e: est.wm, c: null, y: y1.wm, q: q1.wm, f: 'n0', note: 'Nuvama Wealth ₹275 cr + Nuvama Private ₹226 cr' },
    { k: '  Asset services (₹ cr)', a: act.as, e: est.as, c: null, y: y1.as, q: q1.as, f: 'n0' },
    { k: '  Capital markets (₹ cr)', a: act.cm, e: est.cm, c: null, y: y1.cm, q: q1.cm, f: 'n0' },
    { k: '  Asset management (₹ cr)', a: act.am, e: est.am, c: null, y: y1.am, q: q1.am, f: 'n0' },
    { k: 'Operating PBT margin (%)', a: om(act), e: om(est), c: 100 - 53.9, y: om(y1), q: om(q1), f: 'pct', bp: true, note: 'Consensus = MOSL cost-to-income estimate 53.9%' },
    { k: 'Operating PBT (₹ cr)', a: act.opPbt, e: est.opPbt, c: null, y: y1.opPbt, q: q1.opPbt, f: 'n0' },
    { k: 'Operating PAT (₹ cr)', a: act.opPat, e: est.opPat, c: null, y: y1.opPat, q: q1.opPat, f: 'n0' },
    { k: 'Revenue, Screener gross basis (₹ cr)', a: act.sRev, e: est.sRev, c: null, y: y1.sRev, q: q1.sRev, f: 'n0' },
    { k: 'Reported PAT (₹ cr)', a: act.pat, e: est.pat, c: 330, y: y1.pat, q: q1.pat, f: 'n0', note: 'Consensus = MOSL estimate implied by its "8% miss"' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y1.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E by segment less Q1FY27, spread evenly over Q2-Q4, at 55% cost-to-income; reported PAT and gross revenue from the initiation's Screener-basis FY27E less Q1, / 3. Reported Q2 PAT (₹303 cr, Screener; ₹304 cr company) is after a one-off ₹16 cr post-tax charge for pre-closing the venture debt fund (unamortised distribution cost); operating PAT ₹319 cr is before it. Consensus = Motilal Oswal (the only post-results broker note found).`,
  src: [SRC.pr, SRC.scr, SRC.mosl],
};

const pc = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [ // segment revenue: [name, QoQ %, YoY %] (the page's column heads read "QoQ CC / YoY CC"; here plain QoQ / YoY)
    [`Nuvama Wealth (₹${act.nw} cr)`, pc(act.nw, q1.nw), pc(act.nw, y1.nw)],
    [`Nuvama Private (₹${act.np} cr)`, pc(act.np, q1.np), pc(act.np, y1.np)],
    [`Asset management (₹${act.am} cr)`, pc(act.am, q1.am), pc(act.am, y1.am)],
    [`Asset services (₹${act.as} cr)`, pc(act.as, q1.as), pc(act.as, y1.as)],
    [`Capital markets (₹${act.cm} cr)`, pc(act.cm, q1.cm), pc(act.cm, y1.cm)],
    [`Employee cost (₹382 cr)`, pc(382, 371), pc(382, 322)],
    [`Opex (₹125 cr)`, pc(125, 131), pc(125, 115)],
  ],
  geos: [ // segment PBT: [name, QoQ %, YoY %]
    ['PBT: Nuvama Wealth (₹102 cr)', pc(102, 89), pc(102, 84)],
    ['PBT: Nuvama Private (₹82 cr)', pc(82, 59), pc(82, 66)],
    ['PBT: Wealth management (₹184 cr)', pc(184, 148), pc(184, 151)],
    ['PBT: Asset services & cap. mkts (₹259 cr)', pc(259, 268), pc(259, 193)],
    ['Operating PBT, group (₹430 cr)', pc(430, 408), pc(430, 335)],
  ],
  kpis: [
    ['Client assets (₹ cr)', '5,46,964', '', '+25% YoY; wealth ₹3,71,129 cr (+16%)'],
    ['MPIS + ARR assets (₹ lakh cr)', '~1.1', '', '+27% YoY: the fee-earning core'],
    ['MPIS net new money (₹ cr)', '3,289', '3,044', 'Record; H1 ₹6,333 cr = 16% of opening MPIS assets'],
    ['ARR net new money, Private (₹ cr)', '4,986', '1,082', 'Record; H1 ₹6,068 cr = 11% of opening (guidance 22-25% a year)'],
    ['Asset services client assets (₹ cr)', '1,63,835', '', '+55% YoY, ~+12% QoQ; yield eased to ~2.5% as cash collateral normalised'],
    ['Nuvama Wealth loan book (₹ cr)', '~6,000', '5,537', '+~60% YoY (LAS, ESOP, MTF); group book +₹2,000 cr in H1'],
    ['Cost to income (%)', '54', '55', 'Nuvama Wealth 63% (-200 bp YoY)'],
    ['Return on equity (%)', '28.9', '29.5', 'Before exceptional items; net worth ₹4,553 cr'],
    ['Debt / equity (x)', '2.9', '', 'Management target ~2.5x'],
    ['Interim dividend (₹/share)', 'Nil', '14 (Q2FY26)', 'Skipped to fund loan growth; payout policy under review'],
  ],
  src: [SRC.pr, SRC.call],
};

const quotes = [
  ['Ashish Kehair, MD & CEO', 'Revenue for Q2 may look slightly moderated ... because last year Q2 had a very, very strong transactional income opportunity with our real estate fund ... Otherwise, there is no structural change either in flows or yields.', 'call'],
  ['Ashish Kehair, MD & CEO', 'If I take a full year perspective, we will be anywhere between 2.6% to 2.7%-2.8% range, because Q3, Q4, again, new client addition is going to happen, and we have visibility of about INR2,000 crores of cash assets coming in.', 'call'],
  ['Ashish Kehair, MD & CEO', 'In asset management, the real cost income reflection may start appearing after 12-15 months from now when these expenses which we have incurred are actually put to use.', 'call'],
  ['Bharat Kalsi, Group CFO', 'That is a INR20 crores charge for next four quarters. After that, it will drop.', 'call'],
  ['Bharat Kalsi, Group CFO', 'We will be more comfortable if our debt-to-equity is around 2.5x ... we deliberated internally and decided not to declare dividend for H1.', 'call'],
  ['Ashish Kehair, MD & CEO', 'Maybe a saner approach is if you are having a more productive use of capital inside, you reduce the dividend to certain level, keep a minimal dividend, and then improve your debt-equity and also continue to deliver growth.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const B = A.bridge, deck = i => B.nw[i] + B.np[i] + B.am[i] + B.as[i] + B.cm[i];
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue, gross (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Net revenue, deck basis (₹ cr)', [3710, 4304, 4942], F.years.map((_, i) => deck(i))],
    ['Asset services revenue (₹ cr)', [918, 1083, 1256], B.as],
    ['Asset management revenue (₹ cr)', [85, 120, 160], B.am],
    ['Cost-to-income, deck (%)', [55, 54, 53.5], B.costIncomePct],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), pb = V.blend.methods.find(m => m.key === 'pb'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const chgE = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'NUVAMA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-06', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Asset services carries a clean quarter; dividend skipped to fund the loan book. Estimates steady; the price has run to our target: HOLD',
  verdict: `In line on operating profit (₹${act.opPat} cr, +26% YoY, ~1% above our path); reported PAT 4% below it after a ₹16 cr one-off. Higher asset-services revenue offsets slower asset management and new ESAR/head-office costs: FY27-29E EPS +${chgE(0)}% / +${chgE(1)}% / +${chgE(2)}%, target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). The stock is up ${Math.round((M.price.last / prev.price - 1) * 100)}% since initiation; at ₹${n0(M.price.last)} upside is ${Math.round(V.upside)}%: we move to HOLD from BUY.`,
  takeaways: [
    `Net revenue ₹${act.rev} cr (+21% YoY, +3% QoQ), in line with our ₹${Math.round(est.rev)} cr; operating PBT ₹${act.opPbt} cr (+28%), margin ${r1(om(act))}% vs our 45.0%. Reported PAT ₹${act.pat} cr (+19%) after a ₹16 cr post-tax charge for pre-closing the venture debt fund; Motilal Oswal called it an 8% miss on its estimate.`,
    'Mix: asset services ₹245 cr (+53% YoY) beat our path by ~11% and H1 (₹504 cr) is already 55% of our old FY27E; wealth ₹501 cr (+14%) was 2% light on a high transactional base (Q2FY26 real-estate co-invest), with record MPIS (₹3,289 cr) and ARR (₹4,986 cr) net flows; asset management ₹15 cr missed (fund launches only in Nov-Dec).',
    'Costs: a new ESAR scheme adds ~₹20 cr a quarter for the next four quarters and the new BKC head office ~₹25 cr in FY27 (opex ~₹550 cr vs ₹464 cr in FY26). Wealth cost-to-income keeps improving (Nuvama Wealth 63%, -200 bp YoY).',
    'Capital: no interim dividend (₹14 last year): debt/equity is 2.9x against a ~2.5x comfort level as the loan book grew ₹2,000 cr in H1. Management is debating a lower payout than the 40-60% policy; we cut payout to 25% / 35% / 35%.',
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the initiation\'s case that Nuvama is a diversified compounder: operating PAT grew 26% with every segment contributing, client assets are up 25%, and both wealth businesses posted record net flows. The soft spots were the ones we flagged: transactional wealth income (a high base) and asset management, where new products (SIF, private credit, a second CRE fund) start only in Nov-Dec and losses peak this year.',
    `What changed: asset services is running well ahead of our numbers. Client assets are +55% YoY and management guides a 2.6-2.8% full-year yield with ~₹2,000 cr of new cash collateral visible, so we raise FY27E asset-services revenue to ₹1,020 cr (+39%; was ₹918 cr) and FY28-29E by 6-8%. Against that we cut asset management (₹70 / 110 / 150 cr, was 85 / 120 / 160), hold FY27E cost-to-income at 55% and raise FY28-29E by 50 bp (ESAR, new head office), and take ₹27 cr of FY27E one-offs (fund pre-closure plus accelerated amortisation). Net: FY27E PAT ₹${n0(F.pat[0])} cr (+${chgE(0)}%), FY28-29E +${chgE(1)}% / +${chgE(2)}%.`,
    'The new debate is capital. Skipping the interim dividend shows the loan book (LAS, ESOP, MTF; Nuvama Wealth ~₹6,000 cr, +60%) is now capital-constrained at 2.9x debt/equity. Management says internal accruals can fund ~40% book growth without equity if payout falls; a lower payout lifts book value but cuts the dividend yield that supported the stock. It does not change our P/E-based target.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['P/B (cross-check)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 22x one-year-forward P/E on Sep-28E EPS, derived at initiation from Nuvama's own forward-P/E median since Apr-2024 and the broking-and-wealth set's move; six weeks on, nothing in the quarter changes that evidence. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(V.upside)}% above the 11-Nov-2026 close of ₹${n0(M.price.last)}: HOLD under the house rule (BUY needs 15%). The stock rose 12% from ₹1,652.5 at initiation into the results and traded flat around them (₹1,873 on 5-Nov, ₹1,848 on 6-Nov, ₹1,871 on 9-Nov). The P/B cross-check is close; the DCF overstates value because the engine treats loan growth as working capital (initiation note). Motilal Oswal's post-results target is ₹2,160 (SoTP, ~24x FY28E P/E).`,
    scen: [['Bear', SC.bear.tp, '20x: market fall or tighter F&O rules cut clearing collateral and capital-markets fees'], ['Base', V.tp, '22x Sep-28E'], ['Bull', SC.bull.tp, '23.5x: ECM recovery, asset-services clients keep growing, wealth flows at the top of guidance']],
  },
  risks: [
    'Asset services: yield falls if large FPI clients shift collateral from cash to G-Secs; new custodian licences raise competition; F&O rule changes cut volumes.',
    'Capital: at 2.9x debt/equity, loan growth may need lower payouts or equity; a rating watch would raise funding costs.',
    'Capital markets and transactional wealth income are cyclical (ECM, block deals, real-estate co-invest).',
    'Asset management: SIF, private-credit and CRE launches may raise less than targeted while costs are already in the run-rate.',
    'Overhang: market reports of a PAG stake sale (management: "nothing as of now").',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 11-Nov-2026: the 6-Nov-2026 earnings release and presentation, the 9-Nov-2026 earnings call, Motilal Oswal\'s 10-Nov-2026 result note (as reported), and the 11-Nov close of ₹1,843.5 (Screener.in daily series; 10-Nov was a market holiday).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`NUVAMA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} vs ${act.rev}, opPAT ${Math.round(est.opPat)} vs ${act.opPat}, PAT ${Math.round(est.pat)} vs ${act.pat}; EPS chg ${[0, 1, 2].map(chgE)}`);

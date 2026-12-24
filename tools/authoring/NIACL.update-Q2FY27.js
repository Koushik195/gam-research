// NIACL (The New India Assurance Company) Q2FY27 results update, dated 2-Nov-2026: the trading day after the board approved
// the results on Friday 30-Oct-2026 (meeting 12:30-17:00 IST, after the close). Writes data/raw/NIACL/research/updates/Q2FY27.json,
// read by public/update.html. New estimates, target and scenarios come from data/models/NIACL.json; old estimates from the
// frozen initiation model (public/frozen/NIACL.json) and history.json. Standalone, Indian GAAP, Rs crore.
// Usage: node src/model.js NIACL && node tools/authoring/NIACL.update-Q2FY27.js && node src/model.js NIACL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NIACL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NIACL.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'NIACL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`NIACL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = FZ.forecast.F;
const OPB = FZ.forecast.dcf.blend.methods.find(m => m.key === 'pb');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 2-Nov-2026). No Q2FY27 earnings call or investor deck was found on file (Screener's
// concall list, fetched 21-Dec-2026, has none after Jul-2026); quotes are from the press release filed with the results.
const SRC = {
  res: { t: 'NIACL board meeting outcome, unaudited standalone and consolidated results for the quarter and half year ended 30-Sep-2026, limited review reports and press release, filed with BSE/NSE 30-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/d1822319-3c75-45e6-a77b-d592d040953b.pdf' },
  pr: { t: 'NIACL press release on Q2FY27 results (CMD Dr. Lavanya R. Mundayur), 30-Oct-2026, in the BSE results filing', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/d1822319-3c75-45e6-a77b-d592d040953b.pdf' },
  rev: { t: 'Revised board meeting outcome (correction to note 4 of the notes to accounts), BSE 30-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=335693c7-45e1-4832-8ef6-ea823d1ee901.pdf' },
  scr: { t: 'Screener.in quarterly results (standalone) and daily price series (2-Nov-2026 close Rs154.85)', url: 'https://www.screener.in/company/NIACL/' },
};

// Q2FY27 actual (standalone, Rs crore; results annexure, Rs lakh / 100). Investment income = policyholders' (revenue account)
// plus shareholders' (P&L), the latter derived as Screener's revenue less NEP less policyholders' investment income.
const act = { gwp: 11083, nwp: 8850, nep: 9632, icr: 133.71, cr: 156.20, uw: -5237, invPh: 2907, inv: 2907 + 1120, pbt: -1219, pat: -1267, eps: -7.69, solv: 1.61 };
const q1 = { gwp: 13720, nwp: 11230, nep: 9683, icr: 103.38, cr: 121.44, uw: -2356, inv: 1553 + 600, pbt: -191, pat: -257, eps: -1.56, solv: 1.80 };
const yq = { gwp: 10541, nwp: 8808, nep: 9399, icr: 108.66, cr: 139.77, uw: -3554, inv: 2914 + 1109, pbt: 69, pat: 63, eps: 0.38, solv: 1.79 };
// GAM Q2 estimate = the path stated at initiation: GWP and NEP grow at FY27E's 6% on Q2FY26; loss ratio 101% and expense ratio
// 19% of NWP (FY27E); NWP = 83% of GWP; investment income = FY27E / 4 (Rs8,742 cr); other costs Rs25 cr; tax 10%.
const est = { gwp: yq.gwp * 1.06, nep: yq.nep * 1.06 };
est.nwp = est.gwp * 0.83; est.icr = 101; est.cr = 120; est.uw = est.nep * (1 - 1.01) - est.nwp * 0.19;
est.inv = OF.investmentIncome[0] / 4; est.pbt = est.uw + est.inv - 25; est.pat = est.pbt * 0.9; est.eps = est.pat / sh;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Gross written premium (₹ cr)', a: act.gwp, e: est.gwp, c: null, y: yq.gwp, q: q1.gwp, f: 'n0' },
    { k: 'Net written premium (₹ cr)', a: act.nwp, e: est.nwp, c: null, y: yq.nwp, q: q1.nwp, f: 'n0' },
    { k: 'Net earned premium (₹ cr)', a: act.nep, e: est.nep, c: null, y: yq.nep, q: q1.nep, f: 'n0' },
    { k: 'Incurred claims ratio (%; GAM est. 101.0)', a: act.icr, e: null, c: null, y: yq.icr, q: q1.icr, f: 'pct', bp: true },
    { k: 'Combined ratio (%; GAM est. 120.0)', a: act.cr, e: null, c: null, y: yq.cr, q: q1.cr, f: 'pct', bp: true },
    { k: 'Underwriting margin, 100 − CR (%)', a: 100 - act.cr, e: 100 - est.cr, c: null, y: 100 - yq.cr, q: 100 - q1.cr, f: 'pct', bp: true },
    { k: 'Investment income (₹ cr)', a: act.inv, e: est.inv, c: null, y: yq.inv, q: q1.inv, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: null, q: null, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: null, q: null, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: null, q: null, f: 'n2' },
    { k: 'Solvency ratio (x)', a: act.solv, e: null, c: null, y: yq.solv, q: q1.solv, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: Q2FY26 GWP and NEP +6% (FY27E growth), NWP 83% of GWP, loss ratio 101% and expense ratio 19% of NWP (combined 120%; ratio rows: see the underwriting-margin row for the variance), investment income a quarter of FY27E (₹${n0(OF.investmentIncome[0])} cr), 10% tax. Combined ratio = incurred claims / NEP + (net commission + operating expenses) / NWP (the company's definition, which matches ours). Investment income = policyholders' plus shareholders' (Q2 includes ~₹1,800 cr of gains on the partial NSE stake sale). PBT/PAT/EPS change n.m. (losses): Q2FY26 ₹69 cr / ₹63 cr / ₹0.38; Q1FY27 (₹191) cr / (₹257) cr / (₹1.56). No consensus figure found.`,
  src: [SRC.res, SRC.scr],
};

// Segment net written premium (Rs crore, segment reporting annexure): QoQ and YoY change.
const seg = [['Fire', 481, 737, 788], ['Marine', 211, 273, 145], ['Motor', 2855, 2859, 2546], ['Health incl. PA', 4759, 6507, 4776], ['Liability', 130, 165, 126], ['Engineering', 130, 141, 124], ['Aviation', 43, 129, -78], ['Other miscellaneous', 242, 426, 381]];
const g = (a, b) => (b > 0 ? r1((a / b - 1) * 100) : null);
const ops = {
  verticals: [['Gross written premium (₹11,083 cr)', g(11083, 13720), g(11083, 10541)], ['Net written premium (₹8,850 cr)', g(8850, 11230), g(8850, 8808)]]
    .concat(seg.filter(s => s[0] !== 'Aviation').map(([k, a, q, y]) => [`NWP: ${k} (₹${n0(a)} cr)`, g(a, q), g(a, y)])),
  geos: [
    ['Net earned premium', g(act.nep, q1.nep), g(act.nep, yq.nep)],
    ['Investment income', g(act.inv, q1.inv), g(act.inv, yq.inv)],
    ['Investment income ex NSE gain (~₹2,230 cr)', g(act.inv - 1800, q1.inv), g(act.inv - 1800, yq.inv)],
    ['Net worth excl. FVCA (₹22,584 cr)', g(22584, 23393), g(22584, 22183)],
    ['Fair value change account (₹18,708 cr)', g(18708, 16054), g(18708, 20464)],
  ],
  kpis: [
    ['Combined ratio (%)', '156.2', '121.4', 'H1 138.5% (H1FY26 127.2%); Q2FY26 139.8% carried the wage-arrear charge'],
    ['Incurred claims ratio (%)', '133.7', '103.4', 'Large property losses, floods (Gujarat, North and North-East India), aviation, motor, health; ₹715 cr homemaker reserve'],
    ['Expense of management ratio (%)', '19.95', '16.80', '(EOM + direct commission) / gross direct premium; H1 18.2%'],
    ['Net retention (%)', '79.9', '81.8', 'Q2FY26 83.6%'],
    ['Underwriting loss (₹ cr)', `(${n0(-act.uw)})`, `(${n0(-q1.uw)})`, 'H1 (₹7,593 cr) vs (₹5,310 cr) in H1FY26'],
    ['Solvency ratio (x)', '1.61', '1.80', 'IRDAI control level 1.50x; Sep-25 1.79x'],
    ['Motor TP homemaker reserve (₹ cr)', '715', '–', 'Initial estimate for the 11-Jun-2026 Supreme Court ruling; GI Council review petition filed 10-Jul-2026'],
    ['Realised gain on NSE stake (₹ cr)', '~1,800', '–', 'Partial monetisation in Q2 (press release)'],
    ['Income-tax refunds received (₹ cr)', '781', '–', 'Incl. ₹60 cr interest (AY2022-23); new tax regime adopted, ₹61 cr DTA write-down'],
    ['Unreconciled reinsurance balances (₹ cr)', '7,790 credit', '–', 'Auditors\' qualified conclusion again; ₹1,139 cr provision against ₹7,473 cr RI recoverable'],
  ],
  src: [SRC.res, SRC.pr, SRC.scr],
};

const quotes = [
  ['Dr. Lavanya R. Mundayur, CMD', 'Q2FY27 has been one of the most challenging quarters for the company in recent times, more so while succeeding another equally challenging one for the entire industry.', 'pr'],
  ['Dr. Lavanya R. Mundayur, CMD', 'This quarter the GWP grew by only 5.14%, primarily due to the steep decline in property rates. The property segment suffered significant underwriting losses as well, due to multiple large risk losses, and flood claims in Gujarat, North India, and North East India.', 'pr'],
  ['Dr. Lavanya R. Mundayur, CMD', 'Based on an initial assessment of the possible losses the company has made an additional provision of 715 Cr in the Motor TP segment. The lack of premium revision in the Motor TP segment continues to hurt the company and the industry.', 'pr'],
  ['Dr. Lavanya R. Mundayur, CMD', 'The company could partly monetise its investment in NSE India during the quarter and realise about 1,800 Cr of capital gains.', 'pr'],
  ['Dr. Lavanya R. Mundayur, CMD', 'On the positive side, property premiums have started to show some signs of stability.', 'pr'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (frozen model), new = this build. EPS index 4 (the page's sidebar reads rows[4]).
const estimates = {
  years: F.years,
  rows: [
    { k: 'Gross written premium (₹ cr)', old: OF.gwp, neu: F.gwp, f: 'n0' },
    { k: 'Net earned premium (₹ cr)', old: OF.nep, neu: F.nep, f: 'n0' },
    { k: 'Combined ratio (%)', old: OF.combinedRatio, neu: F.combinedRatio, f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: OF.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: OF.pat.map(p => p / sh), neu: F.pat.map(p => p / sh), f: 'n1' },
    { k: 'Book value per share (₹)', old: OF.bvps, neu: F.bvps, f: 'n1' },
  ],
  drivers: [
    ['GWP growth (%)', OF.gwpGrowth, F.gwpGrowth],
    ['Loss ratio (%)', OF.lossRatio, F.lossRatio],
    ['Investment income (₹ 000 cr)', OF.investmentIncome.map(v => v / 1000), F.investmentIncome.map(v => v / 1000)],
    ['ROE (%)', OF.roe, F.roe],
  ],
};

const pb = V.blend.methods.find(m => m.key === 'pb'), ri = V.blend.methods.find(m => m.key === 'ri'), pe = V.blend.methods.find(m => m.key === 'pe');
const up = V.upside;
const out = {
  symbol: 'NIACL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: M.price.last, priceDate: M.price.lastDate,
  rating: up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A 156% combined ratio swamps the NSE gain: FY27E now a loss, target cut to ₹' + n0(V.tp) + ', SELL retained',
  verdict: `A heavy miss: Q2 net loss ₹${n0(-act.pat)} cr against our ₹${n0(est.pat)} cr profit, as claims ran at 134% of earned premium. We now expect a FY27E loss of ₹${n0(-F.pat[0])} cr and cut FY28E / FY29E EPS by ${Math.round((1 - F.pat[1] / OF.pat[1]) * 100)}% / ${Math.round((1 - F.pat[2] / OF.pat[2]) * 100)}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${r1(M.price.last)} the target is ${Math.round(-up)}% below the price: SELL.`,
  takeaways: [
    `Underwriting broke down: combined ratio 156.2% (our 120%; Q1 121.4%), incurred claims ratio 133.7%. Property took large risk losses and floods in Gujarat, North and North-East India; aviation, motor and health were also adverse; and a ₹715 cr reserve for the Supreme Court homemaker ruling hit motor TP. Underwriting loss ₹${n0(-act.uw)} cr (Q2FY26 ₹${n0(-yq.uw)} cr).`,
    `A ~₹1,800 cr gain on the partial NSE stake sale lifted investment income to ₹${n0(act.inv)} cr, but the quarter still lost ₹${n0(-act.pat)} cr (EPS ₹(7.69)); H1 loss ₹1,524 cr. Solvency fell to 1.61x from 1.80x, close to the 1.50x control level.`,
    'Growth stays weak: GWP +5.1% YoY to ₹11,083 cr (H1 +3.9%) as property rates fell steeply (fire NWP −39% YoY); motor NWP +12%, health flat. Retention 79.9%.',
    `What changed: FY27E combined ratio to 129% (was 120%) and FY28-29E up 1 pt each (the homemaker ruling raises motor TP claims for good, and there is still no TP price rise). FY27E now a loss of ₹${n0(-F.pat[0])} cr (was a profit of ₹${n0(OF.pat[0])} cr); Sep-28E book ₹${r1(pb.metric)} (was ₹${r1(OPB.metric)}). Method and 0.85x P/B unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation\'s case was that underwriting losses absorb nearly all of New India\'s investment income, leaving ROE well below the cost of equity. Q2 is that case in its worst form: even with ~₹1,800 cr of one-off NSE gains, the company lost ₹1,267 cr. Property pricing, motor TP without a tariff rise, health near 100% and now a court-driven step-up in motor TP claims all point the same way; the CMD\'s only positive was "some signs of stability" in property premiums.',
    `We raise FY27E loss ratio to 109% (H1 118.5%, H2 ~100%) and FY28-29E to 100% / 99%; cut GWP growth to 5% / 8% / 8% and retention to 81.5-82%; lift FY27E investment yield to 10.6% for the NSE gain but trim FY28-29E by 0.1 pt. FY27E: loss of ₹${n0(-F.pat[0])} cr, no tax and no dividend. FY28E/FY29E PAT ₹${n0(F.pat[1])} / ₹${n0(F.pat[2])} cr (was ₹${n0(OF.pat[1])} / ₹${n0(OF.pat[2])} cr); ROE ${r1(F.roe[1])}% / ${r1(F.roe[2])}%.`,
    'Balance sheet: solvency at 1.61x leaves little room for another bad quarter; the fair value change account (₹18,708 cr) is the buffer, and further NSE sales would both add gains and release solvency. The auditors again qualified their review over ₹7,790 cr of unreconciled reinsurance balances. The FY26 dividend (₹1.50) is paid; we assume none for FY27.',
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E book ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, sustainable ROE ${V.sustainableRoe}%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}`, Math.round(pe.value)],
    ],
    text: `We keep the method and the multiple (0.85x P/B on Sep-28E book: own forward P/B median since Apr-2021 x the non-life set's de-rating). The quarter does not change that evidence; it lowers the book (Q2 loss, FY27E loss). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(-up)}% below the 2-Nov-2026 close of ₹${r1(M.price.last)}. The stock fell 7% to ₹158.94 on 30-Oct, before the results were released after the close, and a further 2.6% on 2-Nov. The cross-checks (residual income, P/E) remain far below the target: they value a sub-cost-of-equity ROE.`,
    scen: [['Bear', SC.bear.tp, '0.7x: no TP price rise, property price war continues, equity gains dry up; combined ratio 2 pts worse'], ['Base', V.tp, '0.85x Sep-28E book'], ['Bull', SC.bull.tp, '1.0x: TP tariff rise, mix correction works, further NSE gains; combined ratio 2 pts better']],
  },
  risks: [
    'Upside: a motor TP tariff notification by MoRTH, or a successful review petition on the homemaker ruling (part of the ₹715 cr reserve could reverse).',
    'Upside: further sales of the NSE stake (listing or OFS) would add one-off gains and solvency.',
    'Upside: property rates stabilise faster than we assume; government support (capital or dividend waiver) as solvency nears 1.5x.',
    'Downside: further catastrophe losses in H2, health losses and the unreconciled reinsurance balances (qualified review).',
    'Ind AS transition (deferred one year by IRDAI forbearance) could change reported book and earnings.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 30-Oct-2026 results filing (standalone results, segment reporting, notes, limited review report and press release) and the 2-Nov-2026 closing price (Screener.in). No Q2FY27 earnings call, investor deck or consensus figure was found; standalone figures, Indian GAAP.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`NIACL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}`);

// Natco Pharma Q2FY27 (Jul-Sep 2026; March year-end, AR FY26) results update, dated 16-Nov-2026: the trading day after the
// 13-Nov-2026 results, presentation and earnings call (call at 16:00 IST on Friday 13-Nov). Writes
// data/raw/NATCOPHARM/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/NATCOPHARM.json; old estimates are the initiation's (history.json); the initiation's FY27E lines come
// from the frozen initiation model (public/frozen/NATCOPHARM.json).
// Usage: node src/model.js NATCOPHARM && node tools/authoring/NATCOPHARM.update-Q2FY27.js && node src/model.js NATCOPHARM
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NATCOPHARM', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NATCOPHARM.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'NATCOPHARM.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-16';
if (M.meta.asOf !== DATE) throw new Error(`NATCOPHARM model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, FI = FZ.forecast.F, IA = FZ.research.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);
const sg = v => (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(1);
// 16-Nov-2026 close (Screener.in daily series, fetched 23-Dec-2026). No close for NATCOPHARM is on file for 16-Nov, so the
// engine prices the model at Screener's weekly point of 13-Nov (₹810.45); the note uses the actual close.
const PX = 828.65, PX13 = 810.45;

// Sources (all public by the close on 16-Nov-2026). The call was held on 13-Nov-2026 (quotes cite the call; the transcript
// file was filed later, see later-facts.json).
const SRC = {
  ppt: { t: 'Natco Pharma Q2FY27 earnings presentation, filed with BSE/NSE 13-Nov-2026 (consolidated P&L, revenue by business)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=0ce9cb9d-1ebf-4916-9a1b-c3c98e19e819.pdf' },
  call: { t: 'Natco Pharma Q2FY27 earnings call, 13-Nov-2026 16:00 IST (transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=b78ceead-0514-4d0b-a13c-8c8ccbfbd5d3.pdf' },
  news: { t: 'Multibagg, 13-Nov-2026 (results filing: revenue from operations, EBITDA, second interim dividend and record date)', url: 'https://www.multibagg.ai/market-pulse/articles/natco-pharma-q2-profit-falls-cmweu37cr00dw2npi4cfve56j' },
  scr: { t: 'Screener.in consolidated quarterly results (EBITDA before other income) and daily price series (16-Nov-2026 close)', url: 'https://www.screener.in/company/NATCOPHARM/consolidated/' },
  rights: { t: 'Chittorgarh, Natco Pharma rights issue (17,058,082 shares at ₹750; allotment 23-Oct-2026)', url: 'https://www.chittorgarh.com/rights-issue/natco-pharma-rights-issue-september-2026/585/' },
  isec: { t: 'ICICI Securities, "Multiple value-enhancing opportunities in place", 14-Nov-2026 (BUY, ₹1,065), as listed by Trendlyne', url: 'https://trendlyne.com/posts/5955083/multiple-value-enhancing-opportunities-in-place' },
};

// Reported (presentation; Screener basis for revenue from operations and EBITDA before other income). PAT = profit after
// the share of the associate (Adcock Ingram, 49% from July 2026). Q2FY26 had no associate.
const act = { rev: 967.3, ebitda: 257.9, oi: 52.1, dep: 49.2, int: 17.6, pbt: 243.2, tax: 69.8, assoc: 29.2, pat: 202.6, eps: 11.31 };
const q1 = { rev: 735, ebitda: 186, oi: 59, dep: 47.1, int: 13.0, pbt: 185.6, tax: 63.4, assoc: 84.3, pat: 206.5, eps: 11.53 };
const q2fy26 = { rev: 1363, ebitda: 579.2, oi: 100, dep: 52.4, int: 13.1, pbt: 613.7, tax: 95.8, assoc: null, pat: 517.9, eps: 28.94 };
const h1 = { rev: act.rev + q1.rev, ebitda: act.ebitda + q1.ebitda, pat: act.pat + q1.pat }, h1p = { rev: 1329 + 1363, pat: 480 + 517.9 };

// GAM's Q2 estimate = the path the initiation stated once Q1 was known: FY27E revenue (₹3,000 cr) less Q1 over three
// quarters; EBITDA margin = (FY27E EBITDA less Q1) / (FY27E revenue less Q1); other income before the associate,
// depreciation and interest = FY27E less Q1, a third each; tax 28% of PBT before the associate (taxBuild); Adcock share
// as stated in otherIncomeBuild._why: ~₹100 cr of Adcock profit at the blended 44.6% for Q2 less ~₹3 cr amortisation.
const est = { rev: (FI.sales[0] - q1.rev) / 3, assoc: 100 * 0.446 - 3 };
est.ebitda = est.rev * (FI.ebitda[0] - q1.ebitda) / (FI.sales[0] - q1.rev);
est.oi = (FI.otherIncome[0] - IA.otherIncomeBuild.assoc[0] - q1.oi) / 3; est.dep = (FI.dep[0] - q1.dep) / 3; est.int = (FI.interest[0] - q1.int) / 3;
est.pbt = est.ebitda + est.oi - est.dep - est.int; est.tax = est.pbt * IA.taxBuild.taxOnPbtExAssoc[0] / 100;
est.pat = est.pbt - est.tax + est.assoc; est.eps = est.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT before associate (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'Share of Adcock profit (₹ cr)', a: act.assoc, e: est.assoc, c: null, y: null, q: q1.assoc, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's path after Q1: FY27E revenue less Q1 over three quarters (₹${n0(est.rev)} cr), EBITDA margin ${r1(mg(est))}% (FY27E less Q1), other income, depreciation and interest FY27E less Q1 a third each, tax 28% of PBT before the associate, Adcock share ₹${r1(est.assoc)} cr (Adcock profit ~₹100 cr at a blended 44.6%, less amortisation). EBITDA is before other income (company figure incl. other income ₹310 cr, 30.4%). No pre-results consensus or broker preview with Natco estimates was found. Q2FY26 had no associate (Adcock was bought in Nov-2025). EPS on 179.11 mn shares (the rights shares were allotted on 23-Oct-2026, after the quarter).`,
  src: [SRC.ppt, SRC.news, SRC.scr],
};
// Revenue by business (presentation; Q2FY26 Brazil from the stated +66%), profit lines and the half-year.
const seg = [['Export formulations, incl. subsidiaries', 668.4, 477.1, 1140.2], ['of which Brazil', 121, 178, 121 / 1.66], ['Domestic formulations', 145.7, 136.4, 105.4],
  ['API', 61.3, 66.7, 53.9], ['Crop Health Sciences', 61.0, 40.8, 52.4], ['Total revenue incl. other income', 1019.4, 794.4, 1463.0]];
const ops = {
  verticalsHead: 'Revenue by business (₹ cr)', geosHead: 'Profit, associate and half-year (₹ cr)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: seg.map(s => [`${s[0]} (₹${n0(s[1])} cr)`, pc(s[1], s[2]), pc(s[1], s[3])]),
  geos: [
    [`EBITDA before other income (₹${n0(act.ebitda)} cr)`, pc(act.ebitda, q1.ebitda), pc(act.ebitda, q2fy26.ebitda)],
    [`PAT before associate (₹${r1(act.pbt - act.tax)} cr)`, pc(act.pbt - act.tax, q1.pbt - q1.tax), pc(act.pbt - act.tax, q2fy26.pbt - q2fy26.tax)],
    [`Share of Adcock profit (₹${r1(act.assoc)} cr)`, pc(act.assoc, q1.assoc), null],
    [`PAT (₹${r1(act.pat)} cr)`, pc(act.pat, q1.pat), pc(act.pat, q2fy26.pat)],
    [`H1 revenue from operations (₹${n0(h1.rev)} cr)`, null, pc(h1.rev, h1p.rev)],
    [`H1 PAT (₹${n0(h1.pat)} cr)`, null, pc(h1.pat, h1p.pat)],
  ],
  kpis: [
    ['EBITDA margin before other income (%)', r1(mg(act)).toFixed(1), r1(mg(q1)).toFixed(1), 'Company basis incl. other income 30.4% (30.9%); Q2FY26 42.5%. H1 26.1% includes a one-time international sale in Q2'],
    ['R&D spend', 'Q2 "substantially high"', 'Q1 low', 'FY27 ₹300-350 cr, 8-10% of sales (FY26 >₹400 cr); Q3 "a little higher" (CFO)'],
    ['Tax on PBT before associate (%)', r1(act.tax / act.pbt * 100).toFixed(1), r1(q1.tax / q1.pbt * 100).toFixed(1), 'FY27 consolidated 29-30%, India ~27% (CFO); Brazil above 35%'],
    ['Adcock Ingram, 100%: revenue / PAT (₹ cr)', '1,344 / 80.5', '– / 242.2', 'Q2 share after ₹6.5 cr one-off purchase-price amortisation and a VRS charge; CEO: US$12-14 mn PAT a quarter; dividend received ₹78 cr in H1'],
    ['Domestic formulations (₹ cr)', '145.7', '136.4', 'Base ₹130-135 cr a quarter excl. semaglutide stocking for partners; semaglutide brand ₹1.5-2 cr a month, "not profitable"'],
    ['Brazil (₹ cr)', '121', '178', '+66% YoY; H1 "nearly ₹300 crores"; Canada "stable", launches in 2027'],
    ['Shares in issue (mn)', '196.17', '179.11', 'Rights issue: 17.06 mn shares at ₹750 (₹1,279 cr), allotted 23-Oct-2026; all loans repaid; net cash ~₹2,250 cr (CFO)'],
    ['Capex (₹ cr)', 'H1 ~300', '', 'Run-rate ₹350-400 cr a year: API blocks, oncology line, semaglutide cartridge line (CEO)'],
    ['Interim dividend (₹/share)', '1.25', '1.50', 'Second interim for FY27; record date 19-Nov-2026'],
    ['Crop Health Sciences', 'small profit', 'loss', 'FY27 growth 15-20%; demerger now mid-CY2027 (was ~Mar-2027) after the rights issue'],
  ],
  src: [SRC.ppt, SRC.call, SRC.news],
};

const quotes = [
  ['Rajeev Nannapaneni, Vice Chairman & CEO', 'I think it will be between ₹775 to ₹800 crores is what I feel. Q3 also looks good. I think Q4 is a little weak, but at least from what I can see.'],
  ['Rajeev Nannapaneni, Vice Chairman & CEO', 'Consol numbers are about ₹1,000 crores. So, what I am saying is that base is around ₹800-₹850 crores, and then we always get these one-times, so that is why it is up to ₹1,000 crores.'],
  ['Rajeev Nannapaneni, Vice Chairman & CEO', 'I think where things are going, I think, yeah, this is a sustainable base.'],
  ['Rajeev Nannapaneni, Vice Chairman & CEO', 'So, even though we have 180 days, it has multiple filers, the value of it will not be that exciting. On the lower strengths, one strength, we have sole FTF.'],
  ['Rajeev Nannapaneni, Vice Chairman & CEO', 'But is it profitable? No. And do I see any profits coming in the near future? No.'],
  ['Amit Parekh, CFO', 'But once we raised the funds, we have repaid the entire loan. So, as on today, we don\'t have any loans right now.'],
  ['Rajeev Nannapaneni, Vice Chairman & CEO', 'We are trying one transaction. We are running it, I think, quite seriously.'],
].map(([who, text]) => ({ who, text, src: SRC.call.t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the engine's 179.11 mn shares (before the
// rights issue, as at initiation); the post-rights view is a memo row in the valuation table.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const epsChg = ne.map((v, i) => r1((v / oe[i] - 1) * 100));
const BL = A.businessLines, IB = IA.businessLines;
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
    ['US + rest of world revenue (₹ cr)', IB.us.map((v, i) => v + IB.row[i]), BL.us.map((v, i) => v + BL.row[i])],
    ['Domestic formulations (₹ cr)', IB.domestic, BL.domestic],
    ['Canada (₹ cr)', IB.canada, BL.canada],
    ['Share of Adcock profit (₹ cr)', IA.otherIncomeBuild.assoc, A.otherIncomeBuild.assoc],
    ['Tax on PBT before associate (%)', IA.taxBuild.taxOnPbtExAssoc, A.taxBuild.taxOnPbtExAssoc],
    ['Capex (₹ cr)', IA.capex, A.capex],
  ],
};
const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
// Rights issue memo (engine share count fixed at 179.11 mn; NATCOPHARM.patch.js): 17,058,082 shares at ₹750 (₹1,279.36 cr;
// ~₹1,259 cr net as at initiation), used to repay the loans and held as cash; 6.5% pre-tax on the proceeds, 27% tax.
const RI = { shares: 1.7058082, net: 1259, yld: 6.5, tax: 27 };
const postEps = (pe.metric * sh + RI.net * RI.yld / 100 * (1 - RI.tax / 100)) / (sh + RI.shares);
const postVal = postEps * pe.mult, postTp = Math.round(postVal / 10) * 10, eqArith = (V.tp * sh + RI.net) / (sh + RI.shares);
const up = (V.tp / PX - 1) * 100, postUp = (postTp / PX - 1) * 100;
const rate = u => (u >= 15 ? 'BUY' : u >= -5 ? 'HOLD' : 'SELL');
const peNow = PX / F.eps[1], revChg = F.sales.map((v, i) => pc(v, old.sales[i])), patChg = F.pat.map((v, i) => pc(v, old.pat[i]));
const out = {
  symbol: 'NATCOPHARM', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-13', price: PX, priceDate: DATE,
  rating: rate(up), tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `A beat helped by a one-time sale, and guidance raised; a higher tax rate trims FY28-29E. SELL retained, target ₹${n0(V.tp)}`,
  verdict: `A clear beat, flattered by a one-time international sale. We raise FY27E EPS ${sg(epsChg[0])}% but cut FY28-29E by ${Math.abs(epsChg[1])}% / ${Math.abs(epsChg[2])}% on a higher tax rate; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${PX} the stock is ${Math.abs(Math.round(up))}% above it: ${rate(up)}.`,
  takeaways: [
    `Revenue from operations ₹${n0(act.rev)} cr (${sg(pc(act.rev, q2fy26.rev))}% YoY, ${sg(pc(act.rev, q1.rev))}% QoQ), ${pc(act.rev, est.rev)}% above our ₹${n0(est.rev)} cr path. Export formulations rose 40% QoQ to ₹668 cr, partly on a one-time international sale: the CEO puts the base at ₹800-900 cr of total revenue a quarter against ₹1,019 cr reported. Domestic ₹146 cr (+38% YoY), Brazil ₹121 cr (+66% YoY).`,
    `EBITDA ₹${n0(act.ebitda)} cr (margin ${r1(mg(act))}%, Q1 ${r1(mg(q1))}%) against our ₹${n0(est.ebitda)} cr (${r1(mg(est))}%), with R&D "substantially high". PAT ₹${r1(act.pat)} cr (−61% YoY, −2% QoQ) beat our ₹${n0(est.pat)} cr by ${Math.round(pc(act.pat, est.pat))}%, although the Adcock share fell to ₹${r1(act.assoc)} cr (our ₹${n0(est.assoc)} cr) on one-off amortisation and a VRS charge.`,
    'Guidance up: FY27 PAT ₹775-800 cr (was ₹700-750 cr), including interest on the rights money; Q3 "looks good", Q4 "a little weak". The ₹1,279 cr rights issue was allotted on 23-Oct (17.06 mn shares at ₹750, +9.5%); all loans are repaid, net cash is ~₹2,250 cr and "one transaction" is being pursued. The CHS demerger slips to mid-CY2027.',
    `What changed: FY27E revenue ${sg(revChg[0])}% and PAT ${sg(patChg[0])}%; but the CFO's 29-30% consolidated tax rate (we had 27-28%) and ~₹400 cr a year of capex take FY28-29E EPS down ${Math.abs(epsChg[1])}% / ${Math.abs(epsChg[2])}%. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}) on the unchanged 11.5x Sep-28E P/E: ${rate(up)}.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was that FY27 is the trough after gRevlimid and that the rebuild rests on a few limited-competition US launches the market already pays for. Q2 is better than that on breadth: domestic, Brazil, the Middle East and the US base business all grew, and the CEO calls the H1 margin "a sustainable base". It is not better on the launches: carfilzomib 60 mg has several first filers, pomalidomide drew 5-6 competitors, and semaglutide in India makes no money. And the quarter itself was lifted by a one-time sale.',
    `Estimates: FY27E revenue ₹${n0(F.sales[0])} cr (H1 ₹${n0(h1.rev)} cr; H2 ~₹760 cr a quarter with a weaker Q4), EBITDA margin ${r1(F.ebitdaMargin[0])}% (H2 ~24.5% on higher R&D), PAT ₹${n0(F.pat[0])} cr. That is below the ₹775-800 cr guidance mainly because our base leaves out the rights money (~₹20-25 cr after tax in H2) and does not repeat one-time sales. FY28-29E revenue ${sg(revChg[1])}% / ${sg(revChg[2])}% (domestic "15%-20%", carfilzomib 10 mg and trabectedin), margins unchanged at 27.0% / 27.5%, but tax at 29% (was 27%) and capex ₹400 cr a year: EPS ${sg(epsChg[1])}% / ${sg(epsChg[2])}%.`,
    `The rights issue is still outside the engine on both sides (179.11 mn shares, no rights cash), as at initiation. Adding both (196.17 mn shares; ₹1,259 cr net proceeds repaying the loans and earning 6.5%, taxed at 27%) gives Sep-28E EPS ₹${r1(postEps)} (${sg(pc(postEps, pe.metric))}%) and ₹${n0(postVal)} at 11.5x (equity arithmetic: ₹${n0(eqArith)}). The rating is ${rate(postUp)} on either basis.`,
    `Why still ${rate(up)}: at ₹${PX} the stock trades at ${r1(peNow)}x FY28E EPS against our 11.5x; the gap is the multiple, not the quarter. The house rule keeps the gRevlimid years, when the market paid 7-8x for windfall profits, and drops FY27-28 as trough years; the street pays far more (ICICI Securities upgraded to BUY, ₹1,065, on 14-Nov). Q2 makes Natco's earnings more diverse, not larger: Sep-28E EPS is ${Math.abs(r1(pc(pe.metric, 52.04)))}% lower than at initiation.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus treasury`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
      ['P/E after the rights issue (memo)', `${pe.mult}x EPS ₹${r1(postEps)} on 196.17 mn shares`, Math.round(postVal)],
    ],
    text: `We keep the method and the multiple (11.5x P/E on Sep-28E EPS: Natco's own one-year-forward P/E median since Apr-2021, trough years excluded as the house rule is written, times the pharma sector factor). Re-run on the revised EPS, the rule still gives 11.5x (bull 23x, bear 8.5x) and FY27-28 remain trough years. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}; P/E value ₹${n0(pe.value)}), ${Math.abs(Math.round(up))}% below the 16-Nov-2026 close of ₹${PX}; the stock rose ${r1(pc(PX, PX13))}% on 16-Nov from ₹${PX13}. After the rights issue the value is ₹${postTp} (${Math.round(postUp)}%).`,
    scen: [['Bear', SC.bear.tp, '8.5x: launches slip or face many generics, Adcock disappoints, margin near 22%'], ['Base', V.tp, '11.5x Sep-28E'], ['Bull', SC.bull.tp, '23x: carfilzomib, trabectedin and olaparib launch well, a new sole FTF, margin back to ~30%']],
  },
  risks: [
    `Upside risk to our SELL: the market keeps paying for diversified earnings; at the street's ~18x core multiple our Sep-28E EPS is worth ~₹${n0(18 * pe.metric)}.`,
    'Upside: launches (carfilzomib 10 mg sole FTF, trabectedin, olaparib in Brazil and Canada) or a new sole first-to-file settlement add more than our ~₹180 cr in FY28E; eGenesis trial data within 12 months.',
    'Upside: one-time sales and tenders recur, as in Q2, or Adcock earns above US$12-14 mn a quarter.',
    'Downside: capital allocation. ~₹2,250 cr of net cash and "one transaction" in progress, after ~₹3,000 cr went into a 49% stake; a full-price deal would lower returns further.',
    'Downside: R&D and legal costs rise, the semaglutide price war in India deepens, Brazil tenders fall back, or a new USFDA problem at Kothur or Vizag.',
  ],
  estimates,
  keyFinNote: 'FY27-29E EPS on the 179.11 mn shares before the Oct-2026 rights issue (196.17 mn after); PAT after the share of Adcock profit.',
  asOfNote: `Written with information public by the close on 16-Nov-2026: the 13-Nov-2026 results, earnings presentation and earnings call, results-day news, the rights-issue allotment (23-Oct-2026), ICICI Securities' rating and target of 14-Nov, and the 16-Nov closing price (Screener.in daily series, ₹${PX}).`,
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
const body = JSON.stringify(out, null, 1), FO = path.join(RD, 'updates', 'Q2FY27.json');
for (let t = 0; ; t++) { try { fs.writeFileSync(FO, body); break; } catch (e) { if (t > 20) throw e; Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 1500); } }
console.log(`NATCOPHARM Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${PX} on ${DATE}, upside ${out.upside}%; post-rights ₹${postTp} (${r1(postUp)}%); est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${epsChg.join('/')}; EPS new ${ne.map(v => v.toFixed(1)).join('/')}`);

// UTIAMC Q2FY27 results update (dated 26-Oct-2026, the first trading day after the 23-Oct-2026 results, filed in the evening).
// Writes data/raw/UTIAMC/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/UTIAMC.json; old estimates are the initiation's (history.json events[0]).
// Usage: node src/model.js UTIAMC && node tools/authoring/UTIAMC.update-Q2FY27.js && node src/model.js UTIAMC
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'UTIAMC', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'UTIAMC.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const FROZEN = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'UTIAMC.json'), 'utf8')); // the initiation model, as published
const DATE = '2026-10-26';
if (M.meta.asOf !== DATE) throw new Error(`UTIAMC model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
// House price: NSE bhavcopy close (ClsPric) for 26-Oct-2026. The engine's series stops at the 23-Oct close (Rs817.05).
const PX = 806.55, PX23 = 817.05, PX22 = 851.15;

// Sources (all public by the 26-Oct-2026 close). The earnings call had not been held by then, so no call content is used;
// the call and its transcript are listed in research/updates/later-facts.json.
const SRC = {
  deck: { t: 'UTI AMC Q2 & H1 FY27 investor presentation and press release, filed with BSE/NSE on 23-Oct-2026 (evening; ref. UTI/AMC/CS/SE/2026-27/0726)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=6a679ae2-aa18-4344-822a-c3c3db13ceaa.pdf' },
  fpj: { t: 'Free Press Journal, "UTI AMC reports 22% rise in core PAT to ₹131 crore in Q2 FY27", 24-Oct-2026 10:14 IST', url: 'https://www.freepressjournal.in/business/uti-amc-reports-22-rise-in-core-pat-to-131-crore-in-q2-fy27-group-aum-reaches-1628-lakh-crore' },
  nse: { t: 'NSE equity bhavcopies (closing prices), 30-Sep to 26-Oct-2026: UTIAMC, NIFTYBEES and listed AMC peers', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261026_F_0000.csv.zip' },
  scr: { t: 'Screener.in quarterly results (consolidated; reported EPS)', url: 'https://www.screener.in/company/UTIAMC/consolidated/' },
};

// GAM's Q2 estimate = the path stated in the initiation (assumptions.revenueBuild._why, _marginWhy, _treasuryWhy, _depWhy):
// MF QAAUM +1.6% QoQ on Q1's Rs3,926.9 bn at a 30.9 bps fee yield; subsidiaries, PMS and eliminations at their FY27E less Q1
// actual over three quarters (UTI Pension Fund (174.4-42)/3, UTI International (98-24)/3, Alternatives (26-6)/3, PMS (16-4)/3,
// eliminations (-8+1)/3); opex = employee ~Rs130 cr a quarter (CFO guidance) + other expenses (FY27E Rs363 cr - Q1 Rs78 cr)/3
// + fees Rs1 cr; treasury ~Rs72 cr a quarter plus rent Rs3.75 cr; depreciation (51.3-13)/3; lease interest (13-3)/3; tax 23%.
const est = { aum: 3926.9 * 1.016 };
est.mf = est.aum * 100 * 30.9 / 1e4 / 4;
est.rev = est.mf + (174.4 - 42) / 3 + (98 - 24) / 3 + (26 - 6) / 3 + (16 - 4) / 3 + (-8 + 1) / 3;
est.opex = 130 + (363 - 78) / 3 + 1; est.ebitda = est.rev - est.opex; est.oi = 72 + 3.75;
est.pbt = est.ebitda + est.oi - (51.3 - 13) / 3 - (13 - 3) / 3; est.pat = est.pbt * 0.77; est.eps = est.pat / sh;
// Actuals (deck pp.13 and 15, Screener basis = model basis): revenue = sale of services; EBITDA = revenue less employee, other and
// fee/commission expenses; other income = treasury (fair-value gain or loss, interest, dividends) + rent + other income.
const act = { aum: 4023.37, mf: 319, rev: 398, opex: 128 + 79 + 1, oi: 0 - 15 + 12 + 4 + 1, pbt: 175, pat: 132, core: 131, eps: 10.29 };
const q1 = { aum: 3926.91, mf: 304, rev: 378.7, opex: 122 + 78 + 1, oi: 187 + 14 + 4 + 1, pbt: 368, pat: 294, core: 129, eps: 22.86 };
const q2fy26 = { aum: 3784.13, mf: 311, rev: 390, opex: 159 + 82 + 1, oi: 14 + 11 + 4 + 2, pbt: 164, pat: 113, core: 107, eps: 8.81 };
for (const o of [act, q1, q2fy26]) o.ebitda = o.rev - o.opex;
const mg = o => o.ebitda / o.rev * 100, yld = o => o.mf * 4 / (o.aum * 100) * 1e4;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'MF QAAUM (₹ bn)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'MF fee yield (bps, annualised)', a: yld(act), e: 30.9, c: null, y: yld(q2fy26), q: yld(q1), f: 'n1' },
    { k: 'Revenue: sale of services (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: `Operating expenses (₹ cr; GAM est. ${n0(est.opex)})`, a: act.opex, e: null, c: null, y: q2fy26.opex, q: q1.opex, f: 'n0', note: 'Lower = better' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Treasury, rent and other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'Core PAT, company definition (₹ cr)', a: act.core, e: null, c: null, y: q2fy26.core, q: q1.core, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: MF QAAUM +1.6% QoQ, 30.9 bps yield, subsidiaries at their FY27E run-rate, opex ~₹${n0(est.opex)} cr (employee ~₹130 cr as guided, other ~₹95 cr), treasury ~₹72 cr plus rent, 23% tax. Yield variance in % of the yield. Operating expenses ran ${Math.round((1 - act.opex / est.opex) * 100)}% below our path (no tag: lower is better). Q2FY26 opex included a one-off ₹25 cr family-pension charge. Q2FY27 other income is after a ₹15 cr net loss on fair-value changes. No pre-results consensus was found in public sources.`,
  src: [SRC.deck, SRC.scr],
};

// Operating tables: UTI MF QAAUM by category (deck p.7; Rs crore converted to Rs bn) and the group's other businesses (deck pp.5, 15, 23-25).
const ops = {
  verticalsHead: 'UTI MF QAAUM by category', geosHead: 'Industry and group businesses', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['Active equity (₹990 bn)', 4.7, -0.5], ['Hybrid (₹345 bn)', 1.9, 2.5], ['ETFs and index (₹1,878 bn)', 4.5, 15.6], ['Cash and arbitrage (₹476 bn)', -1.7, 11.4], ['Income / debt (₹334 bn)', -7.6, -16.6], ['Total UTI MF (₹4,023 bn)', 2.5, 6.3]],
  geos: [['Industry MF QAAUM (₹87,218 bn)', 4.9, 13.1], ['UTI Pension Fund: NPS AUM (₹4,318 bn)', 0.1, 11.0], ['UTI Pension Fund: fees (₹45 cr)', 7.1, 18.4], ['UTI International: AUM (₹161 bn)', 14.5, -32.1], ['UTI International: fees (₹24 cr)', 0.0, -29.4], ['UTI Alternatives: AUM (₹40 bn)', 5.3, 51.6], ['PMS: AUM (₹7,740 bn)', -36.3, -46.6]],
  kpis: [
    ['MF QAAUM market share (%)', '4.61', '4.72', 'Q2FY26 4.91%: UTI +6.3% YoY vs the industry +13.1%'],
    ['Active equity share of industry (%)', '2.54', '2.60', 'Q2FY26 2.93%; hybrid 3.57% (3.66%)'],
    ['ETF and index share of industry (%)', '12.66', '12.20', 'Passive is 47% of UTI\'s QAAUM'],
    ['Net sales (₹ cr)', '5,719', '14,321', 'ETFs/index +5,979, cash/arbitrage +3,586; active equity (796), hybrid (320), income (2,731)'],
    ['Closing MF AUM, 30-Sep (₹ bn)', '3,862', '–', '4% below the Q2 average: equity fell in September'],
    ['MF fees (₹ cr)', '319', '304', `Yield ${r1(yld(act))} bps (Q1 ${yld(q1).toFixed(1)}); Q2 has one more day`],
    ['Employee cost (₹ cr)', '128', '122', 'Q2FY26 ₹159 cr incl. ₹25 cr one-off; guidance ~₹130 cr a quarter'],
    ['Other expenses (₹ cr)', '79', '78', 'H1 ₹157 cr, −1% YoY (guidance was +8-10% for FY27)'],
    ['Treasury income (₹ cr)', '≈ −3', '201', '₹15 cr fair-value loss, ₹12 cr interest and dividends'],
    ['Investment book, 30-Sep (₹ cr)', '4,329', '–', '23% equity, 10% hybrid, 67% debt and liquid; offshore funds ₹600 cr'],
    ['SIP gross inflow (₹ cr) / SIP AUM (₹ bn)', '2,583 / 456', '–', 'SIP AUM +7.8% YoY; live folios 1.47 cr'],
  ],
  src: [SRC.deck],
};

// Management comment public by 26-Oct-2026: the press release only (the call came later).
const quotes = [
  ['Vetri Subramaniam, MD & CEO (press release)', 'Our Q2 and H1 FY27 performance reflects steady progress in strengthening our franchise and expanding investor participation.', 'deck'],
  ['Vetri Subramaniam, MD & CEO (press release)', 'With our mutual fund QAAUM rising to ₹4.02 lakh crore in Q2 FY27, equity schemes recording ₹3,415 crore in net inflows during H1 FY27, and our share of wallet improving to 3.82%, we are focused on building sustainable growth.', 'deck'],
  ['Vetri Subramaniam, MD & CEO (press release)', 'The strength of our SIP franchise, growing digital adoption and expanding investor base reinforce our commitment to deepening market participation and delivering long-term value under Mission 2031.', 'deck'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const ch = i => r1((ne[i] / oe[i] - 1) * 100);
const AS = M.research && M.research.assumptions ? M.research.assumptions : JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', old: FROZEN.forecast.F.otherIncome, neu: F.otherIncome, f: 'n0' },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['MF average AUM growth (%)', [7, 12, 12], AS.revenueBuild.aaumGrowthPct],
    ['MF fee yield (bps)', [30.9, 30.4, 29.9], AS.revenueBuild.yieldBps],
    ['Treasury yield on the book (%)', [9.75, 7.5, 7.5], AS.treasuryYield],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const upside = (V.tp / PX - 1) * 100, up = r1(upside);
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const pe28 = Math.round(PX / pe.metric);
const out = {
  symbol: 'UTIAMC', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-23', price: PX, priceDate: DATE,
  rating, tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Costs and passive flows lift the core; a treasury loss sinks reported profit. FY28-29E EPS up ~2%, target ₹${n0(V.tp)}, BUY retained`,
  verdict: `A core beat (EBITDA ${Math.round((act.ebitda / est.ebitda - 1) * 100)}% above our path) cancelled by treasury: reported PAT of ₹${act.pat} cr was ${Math.abs(Math.round((act.pat / est.pat - 1) * 100))}% below our ₹${n0(est.pat)} cr. We cut FY27E EPS by ${Math.abs(ch(0))}% and raise FY28-29E by ${ch(1)}% / ${ch(2)}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${PX} (${pe28}x Sep-28E EPS) the stock offers ${Math.round(upside)}% upside: ${rating}.`,
  takeaways: [
    `Fee revenue ₹${act.rev} cr (+2% YoY, +5% QoQ), ${r1((act.rev / est.rev - 1) * 100)}% above our path: MF QAAUM ₹${n0(act.aum)} bn (+2.5% QoQ, +6.3% YoY) at a ${r1(yld(act))} bps yield (Q1 ${yld(q1).toFixed(1)}). Passive did the work: ETFs and index +15.6% YoY with ₹5,979 cr of net inflows, while active equity was flat YoY with ₹796 cr of outflows. Market share fell to 4.61% (Q1 4.72%).`,
    `Costs beat: opex ₹${act.opex} cr against our ~₹${n0(est.opex)} cr, with employee cost ₹128 cr (in line with the ~₹130 cr guidance) and other expenses flat at ₹79 cr. EBITDA ₹${act.ebitda} cr, margin ${r1(mg(act))}% (our ${r1(mg(est))}%; Q2FY26 ${r1(mg(q2fy26))}% after a ₹25 cr one-off). Core PAT (company definition) ₹131 cr, +22% YoY.`,
    `Treasury erased the beat: a ₹15 cr fair-value loss left treasury income at about −₹3 cr (Q1 +₹201 cr; our path ~₹72 cr). PAT to owners ₹${act.pat} cr (+17% YoY, −55% QoQ), EPS ₹${act.eps}.`,
    `What changed: September's fall leaves the 30-Sep MF AUM 4% below the Q2 average, so we cut FY27E AUM growth to 5% (was 7%) and FY27E treasury income to ~₹349 cr; a lower cost base lifts EBITDA margins by ~160 bp. FY27E EPS −${Math.abs(ch(0))}%, FY28-29E +${ch(1)}% / +${ch(2)}%; the 21.5x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation called UTI a cheap fund house losing share where the fees are, with a good second business (UTI Pension Fund), a lower cost base after the voluntary retirement scheme, and reported EPS that is a treasury number. Q2 confirms all four: fees +2% YoY (MF fees +3%, UTI Pension Fund +18%, UTI International −29%), share down again, and treasury swinging profit by ₹200 cr QoQ. The new information is the size of the cost saving: opex runs at ~₹205 cr a quarter, well below the path management\'s guidance implied. Management cites ₹3,415 cr of H1 net inflows into equity schemes; the deck\'s category data show net outflows of ₹853 cr from active equity in H1, so the definitions differ and we could not reconcile them.',
    `AUM: the second half starts lower. MF AUM closed September at ₹3,862 bn against a ₹4,023 bn Q2 average, and the market was flat into 26-Oct (NIFTYBEES +0.3% from 30-Sep). We assume Q3 QAAUM ~₹3,950 bn and Q4 ~₹4,040 bn: FY27E MF AAUM +5% (was +7%); FY28-29E +12% unchanged. The yield averaged ~31.4 bps in H1; we model 31.2 / 30.7 / 30.2 bps (was 30.9 / 30.4 / 29.9), keeping ~0.5 bp a year of passive dilution. Pension and alternatives run ahead of our numbers; UTI International slightly behind. Net, revenue moves little: FY27E ₹${n0(F.sales[0])} cr (was ₹${n0(old.sales[0])} cr).`,
    `Costs and treasury: we no longer assume the 8-10% rise in other expenses that management guided in July, after H1 came in 1% lower YoY: FY27E opex ~₹858 cr (was ₹887 cr), still ~₹40 cr above the H1 run-rate for seasonal spend and UTI Pension Fund hiring. EBITDA margin ${F.ebitda.map((v, i) => (v / F.sales[i] * 100).toFixed(1)).join(' / ')}% (was ${old.ebitda.map((v, i) => (v / old.sales[i] * 100).toFixed(1)).join(' / ')}%). FY27E treasury income falls to ~₹349 cr (H1 ₹199 cr plus ~₹75 cr a quarter); 7.5% of the book in FY28-29E as before. Reported EPS ₹${r1(ne[0])} / ${r1(ne[1])} / ${r1(ne[2])} (was ₹${r1(oe[0])} / ${r1(oe[1])} / ${r1(oe[2])}).`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, plus treasury`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (21.5x P/E on Sep-28E EPS, derived at initiation from UTI AMC's own forward-P/E median since Apr-2021 and the listed AMCs' five-year re-rating); the quarter changes the earnings, not that evidence. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(upside)}% above the 26-Oct-2026 NSE close of ₹${PX}. The stock fell ${r1((1 - PX / PX23) * 100)}% on 26-Oct, the first session after the evening filing, after a ${r1((1 - PX23 / PX22) * 100)}% fall on 23-Oct; it is ${r1((1 - PX / prev.price) * 100)}% below our initiation price; listed AMCs also fell from 30-Sep to 26-Oct (Nippon Life India −14%, Aditya Birla Sun Life −11%, HDFC −1%). As at initiation, we flag that the AMC set's re-rating overstates what a share-losing UTI will get: on UTI's own five-year move (17.5x) the value is ₹${n0(Math.round(17.5 * pe.metric / 5) * 5)} (+${Math.round((17.5 * pe.metric / PX - 1) * 100)}%), still a BUY. At ${pe28}x Sep-28E EPS even our bear case (₹${n0(SC.bear.tp)}) is above the price.`,
    scen: [['Bear', SC.bear.tp, '18x: share loss at the FY26 pace, equity markets fall, a TER cut, costs back to guidance'], ['Base', V.tp, '21.5x Sep-28E'], ['Bull', SC.bull.tp, '25x: fund performance turns active flows positive, share holds, pension AUM compounds']],
  },
  risks: [
    'Market share: UTI\'s MF QAAUM grew 6% YoY against the industry\'s 13%, and active equity lost ₹796 cr in Q2. If the loss does not slow, the 12% AUM growth we assume for FY28-29E is too high.',
    'Equity markets: the 30-Sep AUM was 4% below the Q2 average; a further fall hits fees (active equity earns ~72-73 bps, passive ~8 bps) and treasury income together.',
    'Treasury: the ₹4,329 cr book (23% equity, ₹600 cr offshore funds) moved reported profit from +₹201 cr in Q1 to −₹3 cr in Q2; any quarter can swing PAT by ₹100-200 cr.',
    'Costs: if other expenses catch up with July\'s +8-10% guidance in H2, FY27E EBITDA would be ~₹20 cr lower than ours.',
    'Regulation: SEBI expense-ratio changes; faster passive growth dilutes the blended yield.',
  ],
  estimates,
  keyFinNote: 'Revenue = sale of services (management fees); treasury income (fair-value gains and losses, interest, dividends) and rent are in other income; PAT = profit to owners. FY26 PAT ₹404 cr is after ₹109 cr of exceptional items (mainly the voluntary retirement scheme).',
  asOfNote: 'Written with information public by the close on 26-Oct-2026: the 23-Oct-2026 results, investor presentation and press release, results-day news, and the 26-Oct NSE closing price. No earnings-call content is used: the call had not been held by then. No pre-results consensus was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`UTIAMC Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev} / ${act.ebitda} / ${act.pat}; EPS chg ${ch(0)} / ${ch(1)} / ${ch(2)}`);

// CEAT Q2FY27 results update, dated 15-Oct-2026: the trading day after the 14-Oct-2026 results (board meeting and filing on
// Wednesday 14-Oct; earnings call on 15-Oct-2026, hosted by ICICI Securities). Writes data/raw/CEATLTD/research/updates/Q2FY27.json,
// read by public/update.html. New estimates, target and scenarios come from data/models/CEATLTD.json; old estimates are the
// initiation's (history.json). Usage: node src/model.js CEATLTD && node tools/authoring/CEATLTD.update-Q2FY27.js && node src/model.js CEATLTD
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CEATLTD', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CEATLTD.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-15';
if (M.meta.asOf !== DATE) throw new Error(`CEATLTD model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pch = (a, b) => r1((a - b) / Math.abs(b) * 100);
const sg = v => `${v < 0 ? "−" : "+"}${Math.abs(v).toFixed(1)}`; // signed % for text
const nP = v => v.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
// House price: NSE bhavcopy close (ClsPric) on 15-Oct-2026. The engine's weekly series has no close for this date (it reads
// Rs3,262.30 on 9-Oct), so the note uses the actual close; upside and rating are computed on it.
const PX = 3222.1, PXDATE = '2026-10-15', PX14 = 3357.9;
const upside = (V.tp / PX - 1) * 100;

// Sources (all public by the close on 15-Oct-2026). The call was public when held; its transcript was posted later.
const SRC = {
  res: { t: 'CEAT unaudited consolidated results for the quarter ended 30-Sep-2026 (exchange filing), as reported by Free Press Journal, 14-Oct-2026 18:55 IST', url: 'https://www.freepressjournal.in/business/ceat-q2-fy27-net-profit-falls-40-to-112-crore-revenue-rises-26-to-4762-crore' },
  ppt: { t: 'CEAT Q2FY27 investor presentation (consolidated and standalone P&L, mix, debt), filed with BSE/NSE 14-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=5030bfa8-95ca-43dc-a881-0fa944399f32.pdf' },
  call: { t: 'CEAT Q2FY27 earnings call, 15-Oct-2026 (hosted by ICICI Securities; quotes from the transcript later posted on ceat.com)', url: 'https://www.ceat.com/content/dam/ceat/ceat-revemp/financial-performance/call-transcripts/2026-10-15-ceat-q2fy27-earnings-call-transcript-vF.pdf' },
  acp: { t: 'Autocar Professional, 14-Oct-2026 (press-release comments of the MD & CEO and CFO; standalone results)', url: 'https://www.autocarpro.in/news/ceats-q2-revenue-rises-26-percent-yoy-profit-declines-135239' },
  mosl: { t: 'Motilal Oswal 2QFY27 results update, 15-Oct-2026 (BUY, TP Rs3,734 on ~17x FY28E EPS; its pre-results estimates)', url: 'https://investmentguruindia.com/editorial/uploads/news-pdf/64f36e98_CEAT-20261015-MOFSL-RU-PG012.pdf' },
  nse: { t: 'NSE equity bhavcopy, closing prices (ClsPric) on 14-Oct-2026 and 15-Oct-2026', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261015_F_0000.csv.zip' },
  scr: { t: 'Screener.in quarterly results (consolidated; operating profit = EBITDA excluding the Sri Lanka JV share)', url: 'https://www.screener.in/company/CEATLTD/consolidated/' },
};

// GAM's implied Q2 estimate = the path stated in the initiation (assumptions _why / _marginWhy, part4): standalone revenue =
// Q2FY26 (Rs3,701 cr) x (1 + FY27E growth 14.76%) at the stated ~9% margin; subsidiaries ~Rs165 cr of revenue (stated) at about
// -Rs9 cr of EBITDA (FY27E break-even on Rs800 cr with H2 ~5% on ~Rs480 cr: H1 -Rs24 cr, of which Q1 -Rs15 cr); depreciation
// and other income at a third of FY27E less Q1 (Rs815 / 40 cr less Q1 186 / ~11 cr incl. the JV share); interest ~Rs103 cr
// (stated: Rs455 cr = Rs146 cr + 3 x ~Rs103 cr); tax 28% (FY27E); no exceptional items.
const est = { saRev: 3701.1 * 1.1476, subRev: 165, subEbitda: -9 };
est.rev = est.saRev + est.subRev; est.saEbitda = est.saRev * 0.09; est.ebitda = est.saEbitda + est.subEbitda;
est.pbt = est.ebitda - (815 - 186) / 3 - 103 + (40 - 11) / 3; est.pat = est.pbt * 0.72; est.eps = est.pat / sh;
// Actuals (Rs cr). Consolidated EBITDA excluding the Sri Lanka JV share (Screener operating profit; company EBITDA includes the
// JV: Q2FY27 452, Q1FY27 370, Q2FY26 511). Before exceptional: adds back Q2 Rs13 cr (VRS) and Q1 Rs7 cr after 25% tax.
// Q2: PBT Rs165 cr = Rs182 cr before exceptional items and JV share - Rs13 cr - ~Rs4 cr JV share (a loss this quarter).
const act = { rev: 4762, saRev: 4548, ebitda: 457, saEbitda: 461, dep: 193, int: 87, pbt: 165, pat: 112, adjPat: 112 + 13 * 0.75, eps: 27.79, gp: 1646, emp: 321, oth: 868 };
const q1 = { rev: 4318, saRev: 4163, ebitda: 365, saEbitda: 380, dep: 186, int: 146, pbt: 37, pat: 4, adjPat: 4 + 7 * 0.75, eps: 0.99, gp: 1465, emp: 296, oth: 804 };
const ly = { rev: 3772.7, saRev: 3701.1, ebitda: 503.4, saEbitda: 506.8, dep: 174, int: 87, pbt: 254, pat: 186, adjPat: 186, eps: 45.98, gp: 1544, emp: 262, oth: 779 };
for (const o of [act, q1, ly]) o.subRev = o.rev - o.saRev;
const cons = { rev: 4447.5, ebitda: 364.7, adjPat: 58.1 }; // Motilal Oswal's 2QFY27 estimates, as printed in its 15-Oct-2026 note
const mg = o => o.ebitda / o.rev * 100, smg = o => o.saEbitda / o.saRev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Standalone revenue (₹ cr)', a: act.saRev, e: est.saRev, c: null, y: ly.saRev, q: q1.saRev, f: 'n0' },
    { k: 'Subsidiaries revenue, mainly Camso (₹ cr)', a: act.subRev, e: est.subRev, c: null, y: ly.subRev, q: q1.subRev, f: 'n0' },
    { k: 'EBITDA, excl. JV share (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(cons), y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Standalone EBITDA margin (%)', a: smg(act), e: smg(est), c: null, y: smg(ly), q: smg(q1), f: 'pct', bp: true },
    { k: 'PAT before exceptional items (₹ cr)', a: act.adjPat, e: est.pat, c: cons.adjPat, y: ly.adjPat, q: q1.adjPat, f: 'n0' },
    { k: 'Reported PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'Reported EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path in the initiation: standalone revenue = Q2FY26 × 1.148 (FY27E growth) at the stated ~9% margin; subsidiaries ~₹165 cr of revenue at about −₹9 cr of EBITDA (FY27E break-even); depreciation and other income at a third of FY27E less Q1, interest ₹103 cr (as stated), tax 28%; no exceptional items. EBITDA excludes the Sri Lanka JV share, as in our model (company EBITDA incl. the JV: Q2FY27 ₹452 cr, Q2FY26 ₹511 cr, Q1FY27 ₹370 cr). Subsidiaries = consolidated less standalone. Consensus = Motilal Oswal's pre-results estimates (in its 15-Oct-2026 note); no poll was found. PAT before exceptional adds back ₹13 cr (Q2, VRS) and ₹7 cr (Q1) after 25% tax.`,
  src: [SRC.res, SRC.ppt, SRC.mosl, SRC.scr],
};

// Operating metrics: two small tables [name, QoQ %, YoY %] from the presentation (consolidated unless stated). PBT and PAT QoQ
// are left blank: Q1 was near zero (Rs48 cr Sri Lankan-rupee loss in finance cost, Camso start-up costs).
const ops = {
  verticalsHead: 'Revenue and costs', geosHead: 'Profit lines', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    ['Consolidated revenue', pch(act.rev, q1.rev), pch(act.rev, ly.rev)],
    ['Standalone revenue (India plants, incl. exports)', pch(act.saRev, q1.saRev), pch(act.saRev, ly.saRev)],
    ['Subsidiaries revenue (Camso; one month in Q2FY26)', pch(act.subRev, q1.subRev), pch(act.subRev, ly.subRev)],
    ['Gross profit', pch(act.gp, q1.gp), pch(act.gp, ly.gp)],
    ['Employee cost', pch(act.emp, q1.emp), pch(act.emp, ly.emp)],
    ['Other expenses', pch(act.oth, q1.oth), pch(act.oth, ly.oth)],
  ],
  geos: [
    ['EBITDA, excl. JV share', pch(act.ebitda, q1.ebitda), pch(act.ebitda, ly.ebitda)],
    ['Standalone EBITDA', pch(act.saEbitda, q1.saEbitda), pch(act.saEbitda, ly.saEbitda)],
    ['Depreciation', pch(act.dep, q1.dep), pch(act.dep, ly.dep)],
    ['Finance cost', pch(act.int, q1.int), pch(act.int, ly.int)],
    ['PBT (QoQ not meaningful)', null, pch(act.pbt, ly.pbt)],
    ['Reported PAT (QoQ not meaningful)', null, pch(act.pat, ly.pat)],
  ],
  kpis: [
    ['Gross margin, consolidated (%)', r1(act.gp / act.rev * 100).toFixed(1), r1(q1.gp / q1.rev * 100).toFixed(1), 'Q2FY26 40.9%; standalone 33.6%. "Comfort zone" 41-42% (MD)'],
    ['Standalone EBITDA margin (%)', r1(smg(act)).toFixed(1), r1(smg(q1)).toFixed(1), `Q2FY26 ${r1(smg(ly))}%; our path ~9%`],
    ['Standalone volume growth, YoY', '~10%', '13-14%', 'Replacement low single digit (a July-August production bottleneck); OEM and exports low double digit. Value: replacement mid-teens, OEM and exports high 20s'],
    ['Price increases since 1-Apr-2026', 'Repl. 12-13%, OEM 14-15%', '~11% repl. (mid-Jul)', 'Price impact ~8% in Q2 (CFO); more replacement increases "in low doses" from October'],
    ['Raw-material basket, QoQ', '+8-9%', '~+15%', 'Q3: +3-3.5% more, ~27% above March exit prices by December; natural rubber ~₹285/kg, crude ~$105'],
    ['Camso customers billed directly', '~85%', '~60% (June)', 'Rest by end-November; ~USD10 mn a month at customer prices; H2 volume +20-25% on H1'],
    ['Subsidiaries EBITDA (₹ cr)', `(${n0(act.saEbitda - act.ebitda)})`, `(${n0(q1.saEbitda - q1.ebitda)})`, 'Consolidated excl. JV less standalone; management: neutral to positive in H2FY27'],
    ['Debt (₹ cr) / debt to LTM EBITDA', '3,846 / 1.93x', '3,243 / 1.58x', 'Q2 capex ₹493 cr (H1 ~₹800 cr) and ~₹140 cr dividend; working capital +₹258 cr; guided limit ~2.0-2.1x'],
    ['Exceptional items (₹ cr)', '13', '7', 'Q2: VRS compensation (standalone)'],
  ],
  src: [SRC.ppt, SRC.call, SRC.res],
};

const quotes = [
  ['Arnab Banerjee, MD & CEO', 'During Q2, further raw material cost increase was around 8% to 9% over Q1 ... And Q3 RMC will also be about 3% higher than Q2.', 'call'],
  ['Arnab Banerjee, MD & CEO', 'Our normal comfort zone is around 41-42%. So, there is a 7-8% gap in gross margin as we have just finished first half.', 'call'],
  ['Arnab Banerjee, MD & CEO', 'There will be continuous price hikes in quarter 3 in replacement ... It will be frequent, but in low doses.', 'call'],
  ['Arnab Banerjee, MD & CEO', 'Demand may moderate during Q3 on the back of a higher base over previous year, El Niño effect, and recent repo rate increase.', 'call'],
  ['Arnab Banerjee, MD & CEO, on Camso', 'We should approach EBITDA neutrality and positivity in the second half of this financial year, which will improve further in FY28.', 'call'],
  ['Kumar Subbiah, CFO, on the Q3 gross margin', 'It should be closer to the current levels, but I think more clarity will come once we execute our pricing plans appropriately.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build; EPS on the model share count. Old drivers are the
// initiation's assumptions (versions/2026-09-30-initiation.json); new ones are read from the revised assumptions.
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const seg = k => A.segments.find(s => s.key === k);
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const epsChg = ne.map((v, i) => r1((v / oe[i] - 1) * 100));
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
    ['Standalone revenue growth (%)', [14.8, 10.8, 10.1], seg('india').growth],
    ['Standalone EBITDA margin (%)', [10.7, 12.8, 13.0], seg('india').marginPct],
    ['Subsidiaries (Camso) revenue (₹ cr)', [800, 1200, 1330], A.build.subsidiaryRevenue],
    ['Subsidiaries EBITDA margin (%)', [0, 8, 10], seg('subs').marginPct],
    ['Finance cost (₹ cr)', [455, 400, 400], A.interest],
    ['Tax rate (%)', [28, 26.5, 26], A.taxRate],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = r1(upside), tpChg = r1((V.tp / prev.tp - 1) * 100), mgN = i => r1(F.ebitda[i] / F.sales[i] * 100), mgO = i => r1(old.ebitda[i] / old.sales[i] * 100);
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'CEATLTD', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-14', price: PX, priceDate: PXDATE,
  rating, tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  keyFinNote: 'EBITDA excludes the Sri Lanka JV share, which sits in other income (the company\'s EBITDA includes it). Reported DPS was ₹30 for FY25 and ₹35 for FY26: the FY25-26 DPS above come from Screener\'s payout row, which is one year out of line. FY27E PAT is before the ₹20 cr of H1FY27 exceptional items.',
  title: 'Prices catch up faster than we assumed, but costs rise again in Q3. FY27-28E EPS ~unchanged, target +3%, HOLD retained',
  verdict: `A clear beat: EBITDA ₹${n0(act.ebitda)} cr was ${pch(act.ebitda, est.ebitda)}% above our path (margin ${r1(mg(act))}% vs ${r1(mg(est))}%) and PAT more than doubled our estimate. But raw materials rise another 3-3.5% in Q3 and the gross margin is guided flat, so FY27-28E EPS move by only ${sg(epsChg[0])}% / ${sg(epsChg[1])}%; FY29E rises ${epsChg[2]}% on the larger revenue base. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(PX)} the upside is ${up}%: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${pch(act.rev, ly.rev)}% YoY, +${pch(act.rev, q1.rev)}% QoQ), ${pch(act.rev, est.rev)}% above our path: standalone ₹${n0(act.saRev)} cr (+${pch(act.saRev, ly.saRev)}%; volume ~10%, the rest price and mix) and subsidiaries ₹${n0(act.subRev)} cr (our ~₹165 cr) as ~85% of Camso customers are now billed directly. Replacement volume grew only low single digit (a production bottleneck); OEM and exports grew in the high 20s by value.`,
    `EBITDA ₹${n0(act.ebitda)} cr (${sg(pch(act.ebitda, ly.ebitda))}% YoY, +${pch(act.ebitda, q1.ebitda)}% QoQ), margin ${r1(mg(act))}% vs our ${r1(mg(est))}% and Motilal Oswal's ${r1(mg(cons))}%: raw materials rose 8-9% QoQ, but ~8% of price in the quarter (12-13% in replacement and 14-15% in OEM since April) and flat overheads lifted the standalone margin to ${r1(smg(act))}% (our ~9%). Gross margin ${r1(act.gp / act.rev * 100)}%, against 40.9% a year ago.`,
    `PAT ₹${n0(act.pat)} cr (${sg(pch(act.pat, ly.pat))}% YoY; ₹${n0(act.adjPat)} cr before the ₹13 cr VRS charge) vs our ₹${n0(est.pat)} cr: finance cost fell to ₹87 cr (Q1 ₹146 cr with a Sri Lankan-rupee loss). Debt rose ₹604 cr in the quarter to ₹3,846 cr (1.93x LTM EBITDA) on front-loaded capex (₹493 cr) and the ~₹140 cr dividend.`,
    `What changed: FY27E revenue +${pch(F.sales[0], old.sales[0])}% (standalone +17.8%, Camso ₹940 cr), but the margin recovery is pushed out: standalone ~10.5% in Q3 and ~12% in Q4 (was 11.5% / 13%), FY28E 12.5% (12.8%); Camso near break-even in H2, with full value-chain control slipping to Q2FY28. The 13x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was that the margin squeeze is a lag, but a deep one: Q1 the bottom, Q2 still weak (~9% standalone) as raw materials rose another 8-10%, then recovery to ~13% by Q4. Q2 was better than that path: prices rose ~8% in the quarter, overheads were held (other expenses 18.2% of revenue, down 39 bp QoQ) and the standalone margin rose 100 bp QoQ despite 8-9% more raw-material cost. But the cost cycle is longer than we assumed: management now expects another 3-3.5% in Q3 (~27% above March exit prices by December) and sees a 7-8 point gap to its 41-42% gross-margin comfort zone. At initiation we said we would raise the target if Q2-Q3 showed the gross margin recovering towards 38-40% and Camso breaking even, and cut it if margins stayed near 9% into Q3. Q2 sits between the two: gross margin 34.6%, standalone margin 10.1%, Camso −₹4 cr.',
    `Revenue: FY27E ₹${n0(F.sales[0])} cr (+${r1(F.salesGrowth[0])}%; was ₹${n0(old.sales[0])} cr). We assume standalone H2 growth of ~15% YoY (Q3 ~₹4,560 cr, Q4 ~₹4,650 cr): replacement volume mid-single digit, OEM moderating on the post-GST base, exports with prices passed on slowly; management guides to "double digit growth again" in H2. Camso H2 ~₹570 cr (USD10 mn a month at customer prices, volume +20-25% on H1). FY28-29E growth rates are unchanged, so revenue is ~3% higher on the larger base.`,
    `Margins: FY27E EBITDA margin ${mgN(0)}% (was ${mgO(0)}%): standalone 10.5% (10.7%), Camso −1.5% (0%). FY28E ${mgN(1)}% (${mgO(1)}%): standalone 12.5% (12.8%), because recovery now needs more price increases into slowing demand, and Camso 6% (8%) as the Sri Lankan upstream equipment may slip into Q1FY28. FY29E ${mgN(2)}% (${mgO(2)}%). Finance cost FY27E ₹420 cr (₹455 cr) and tax 31.5% (28%: Camso losses get no tax credit). Net: EPS ${sg(epsChg[0])}% / ${sg(epsChg[1])}% / ${sg(epsChg[2])}% for FY27-29E.`,
    `Why still HOLD: at ₹${n0(PX)} the stock trades at ${r1(PX / ne[1])}x FY28E and ${r1(PX / pe.metric)}x Sep-28E EPS, close to our 13x. The target needs a FY28E standalone margin of ~12.5%, i.e. a standalone gross margin of ~37% (33.6% in Q2): that takes either easier rubber and crude or ~8-9% more price on top of Q3's cost increase. Q2 shows CEAT can raise prices; Q3 shows the costs keep coming.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, less net debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (13x P/E on Sep-28E EPS: CEAT's forward-P/E median since 2021, 16.6x, cut by the 21.9% tyre-sector de-rating measured at initiation) and roll nothing forward: two weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}, +${tpChg}%), ${up}% above the 15-Oct-2026 close of ₹${nP(PX)} (NSE). The stock fell ${Math.abs(pch(PX, PX14)).toFixed(1)}% on 15-Oct from ₹${nP(PX14)} on 14-Oct, the results day, and is ${Math.abs(pch(PX, prev.price)).toFixed(1)}% below the ₹${nP(prev.price)} at initiation. The only post-results target we found public by 15-Oct is Motilal Oswal's BUY at ₹3,734 (~17x FY28E EPS); ours is lower because we apply the sector de-rating to the multiple.`,
    scen: [['Bear', SC.bear.tp, '10.5x: rubber and crude stay high, price increases stall, Camso loss-making through FY28'], ['Base', V.tp, '13x Sep-28E'], ['Bull', SC.bull.tp, '16.5x: rubber eases, prices stick, gross margin back towards 40%, Camso at 12% by FY29']],
  },
  risks: [
    `Raw materials: crude near $105 and natural rubber at a 20-year high (~₹285/kg); each 1 pt of raw material to sales is ~₹${n0(F.sales[0] / 100)} cr of FY27E EBITDA.`,
    'Demand: El Niño, the repo-rate increase and a high base could slow replacement below the mid-single-digit volume growth management expects; farm tyres are already weak.',
    'Pricing discipline: replacement increases have tracked peers so far; if one holds back, CEAT gives up margin. Export prices are passed on more slowly (a value brand 15-25% below European majors).',
    'Camso: the upstream move into Sri Lanka slips beyond Q1FY28; transit inventory and receivables tie up working capital; freight rates stay high.',
    'Balance sheet: debt ₹3,846 cr and rising with ~₹1,550 cr of FY27E capex and the USD44 mn Camso brand payment due by Aug-2028. Upside risk: an end to the West Asia war would lower rubber and crude while prices stick.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 15-Oct-2026: the 14-Oct-2026 results (exchange filing and investor presentation) and press release, the 15-Oct-2026 earnings call (quotes from the transcript later posted on ceat.com), results-day news (Free Press Journal, Autocar Professional), Motilal Oswal\'s 15-Oct-2026 result note, and the 15-Oct NSE closing price (bhavcopy). Estimates are before exceptional items.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`CEATLTD Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${epsChg}`);

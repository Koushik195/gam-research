// CCL Products (India) Q2FY27 results update, dated 16-Oct-2026: the trading day after the 15-Oct-2026 results (board
// meeting 6:15-7:50 PM IST, after the close). The earnings call was held on the morning of 16-Oct-2026.
// Writes data/raw/CCL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/CCL.json; old estimates are the initiation's (history.json); the implied Q2 estimate uses the frozen
// 30-Sep model (public/frozen/CCL.json). Usage: node src/model.js CCL && node tools/authoring/CCL.update-Q2FY27.js && node src/model.js CCL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CCL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CCL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'CCL.json'), 'utf8')); // the 30-Sep initiation model
const DATE = '2026-10-16';
if (M.meta.asOf !== DATE) throw new Error(`CCL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n2 = v => v.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const pct = (a, b) => (a / b - 1) * 100;
// NSE close on 16-Oct-2026 (Screener daily series); 15-Oct close ₹1,085.40.
const CLOSE = 1008.3, PRE = 1085.4;
if (M.price.lastDate !== DATE || Math.abs(M.price.last - CLOSE) > 0.005) console.warn(`NOTE: model price ₹${M.price.last} on ${M.price.lastDate}, not the ${DATE} close ₹${CLOSE}`);
const price = M.price.last, up = V.upside;
const rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';

// Sources (all public by the end of 16-Oct-2026). The call transcript was filed later; it is cited by the call date.
const SRC = {
  res: { t: 'CCL Products Q2FY27 results (consolidated and standalone P&L, balance sheet, cash flow), approved 15-Oct-2026; company-website copy of the exchange filing', url: 'https://www.cclproducts.com/wp-content/uploads/2026/10/Financial-Results-Q2-2026-27.pdf' },
  call: { t: 'CCL Products Q2FY27 earnings call, 16-Oct-2026, morning (transcript filed with NSE/BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=1f0dfb24-06d3-446d-a231-bd2ba868221c.pdf' },
  fpj: { t: 'Free Press Journal, 16-Oct-2026 10:56 IST (results summary; board meeting 6:15-7:50 PM on 15-Oct)', url: 'https://www.freepressjournal.in/business/ccl-products-india-consolidated-net-profit-rises-29-to-13011-crore-in-q2' },
  bt: { t: 'Business Today, 16-Oct-2026 (share-price move; Choice and Nirmal Bang comments)', url: 'https://www.businesstoday.in/markets/stocks/story/ccl-products-shares-fall-9-after-q2-results-brokerages-see-up-to-30-upside-562130-2026-10-16' },
  idbi: { t: 'IDBI Capital, Q2FY27 result review (Hold, target ₹1,180), summary on Trendlyne, 16-Oct-2026', url: 'https://trendlyne.com/posts/5900658/ccl-products-india-q2fy27-result-review' },
  ico: { t: 'ICO composite indicator, September 2026 (262.18 US c/lb, −8.7% MoM), as reported by Business Today, 12-Oct-2026' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily price series (16-Oct-2026 NSE close)', url: 'https://www.screener.in/company/CCL/consolidated/' },
};

// GAM's implied Q2 estimate = the initiation's FY27E (frozen model) less the reported Q1, with: revenue on FY26's Q2 share
// of Q2-Q4 revenue (₹1,126.7 cr of ₹3,401.7 cr), EBITDA at the margin left for the nine months, and other income,
// depreciation, finance cost and tax (rate) = FY27E less Q1 over the remaining three quarters.
const FI = FZ.forecast.F, Q1 = { rev: 1200.45, ebitda: 193.56, oi: 3.14, dep: 39.01, int: 28.67, pbt: 129.02, tax: 12.15 };
const q2w = 1126.73 / (4457.37 - (2182.37 - 1126.73));
const remRev = FI.sales[0] - Q1.rev, remEb = FI.ebitda[0] - Q1.ebitda;
const est = { rev: remRev * q2w };
est.ebitda = est.rev * remEb / remRev; est.oi = (FI.otherIncome[0] - Q1.oi) / 3; est.dep = (FI.dep[0] - Q1.dep) / 3; est.int = (FI.interest[0] - Q1.int) / 3;
est.pbt = est.ebitda + est.oi - est.dep - est.int; est.taxRate = (FI.tax[0] - Q1.tax) / (FI.pbt[0] - Q1.pbt);
est.pat = est.pbt * (1 - est.taxRate); est.eps = est.pat / FI.shares;
// Actuals from the filing (₹ cr). EBITDA on Screener's basis: revenue less materials, inventory change, employee and other
// expenses (before other income; the company's "EBITDA" of ₹217.3 cr includes other income). EPS = reported basic.
const P = (rev, mat, inv, emp, oth, oi, int, dep, pbt, pat, eps) => ({ rev, gp: rev - mat - inv, oth, ebitda: rev - mat - inv - emp - oth, oi, int, dep, pbt, pat, eps });
const act = P(1210.76, 770.75, -19.21, 50.43, 196.71, 5.23, 25.98, 40.47, 150.86, 130.09, 9.77);
const q1 = P(1200.45, 813.95, -35.52, 51.85, 176.61, 3.14, 28.67, 39.01, 129.02, 116.87, 8.77);
const yq = P(1126.73, 777.39, -39.81, 47.28, 144.74, 1.48, 32.63, 38.89, 127.09, 100.86, 7.57);
const mg = o => o.ebitda / o.rev * 100, gm = o => o.gp / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'Gross margin (%)', a: gm(act), e: null, c: null, y: gm(yq), q: gm(q1), f: 'pct', bp: true },
    { k: 'Other expenses (₹ cr)', a: act.oth, e: null, c: null, y: yq.oth, q: q1.oth, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yq.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E less Q1: revenue on FY26's Q2 share of the last nine months (${r1(q2w * 100)}%), EBITDA at the ${r1(remEb / remRev * 100)}% margin left for those nine months, a third of the remaining other income, depreciation and finance cost, tax at ${r1(est.taxRate * 100)}%. EBITDA before other income (company-reported ₹217.3 cr includes it). No pre-results consensus was found in public sources; IDBI Capital called the quarter below its estimates "on all fronts", Choice saw revenue in line and profit below, Nirmal Bang saw operations broadly in line.`,
  src: [SRC.res, SRC.idbi, SRC.bt],
};

// Operating metrics. Continental (B2C) ~₹140 cr in Q2 (+25% YoY, so ~₹112 cr in Q2FY26) and ₹125 cr in Q1 (call); B2B is
// consolidated revenue less B2C (derived, as in the initiation's segment build).
const b2c = { a: 140, q: 125, y: 140 / 1.25 }, b2b = { a: act.rev - b2c.a, q: q1.rev - b2c.q, y: yq.rev - b2c.y };
const g2 = (a, q, y) => [r1(pct(a, q)), y == null ? null : r1(pct(a, y))];
const ops = {
  verticalsHead: 'Revenue and gross profit (Q2FY27)', geosHead: 'Costs and profit (Q2FY27)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['B2B instant coffee (derived)', ...g2(b2b.a, b2b.q, b2b.y)], ['Continental, India (B2C)', ...g2(b2c.a, b2c.q, b2c.y)], ['Domestic gross turnover', ...g2(210, 180, null)],
    ['Consolidated revenue', ...g2(act.rev, q1.rev, yq.rev)], ['Gross profit', ...g2(act.gp, q1.gp, yq.gp)]],
  geos: [['Other expenses', ...g2(act.oth, q1.oth, yq.oth)], ['Employee cost', ...g2(50.43, 51.85, 47.28)], ['EBITDA (before other income)', ...g2(act.ebitda, q1.ebitda, yq.ebitda)],
    ['Finance cost', ...g2(act.int, q1.int, yq.int)], ['PAT', ...g2(act.pat, q1.pat, yq.pat)]],
  kpis: [
    ['B2B volume growth, YoY (%)', '10-15', '~20', 'FY27 guide ~15% kept; H1 ~15-17%'],
    ['EBITDA per kg (₹)', '135-140', '~140', 'CEO: flat from here, EBITDA to grow with volume'],
    ['Gross margin (%)', r1(gm(act)).toFixed(1), r1(gm(q1)).toFixed(1), `Q2FY26 ${r1(gm(yq))}%: cheaper green coffee; CIF/FOB mix moves it`],
    ['Other expenses, % of revenue', r1(act.oth / act.rev * 100).toFixed(1), r1(q1.oth / q1.rev * 100).toFixed(1), `Q2FY26 ${r1(yq.oth / yq.rev * 100)}%: freight, insurance, A&P, fuel`],
    ['FX gain, H1 (₹ cr)', '11', '', '~₹39-40 cr in H1FY26 (cash-flow statements)'],
    ['Gross / net debt (₹ cr)', '1,192 / 742', '1,268 / 963', 'Cash ₹450 cr; FY27 guide gross ₹1,000-1,200 cr, net ~₹800 cr'],
    ['H1 operating cash flow / capex (₹ cr)', '439 / 25', '', 'Receivables down ₹113 cr, inventory down ₹76 cr'],
    ['Capacity utilisation (%)', '~70', '65-70', 'Freeze-dried higher: near full in 1-1.5 years'],
    ['Effective tax rate (%)', r1(20.77 / act.pbt * 100).toFixed(1), r1(12.15 / q1.pbt * 100).toFixed(1), 'H1 11.8%; Q2FY26 20.6%'],
  ],
  src: [SRC.res, SRC.call],
};

const quotes = [
  ['Praveen Jaipuriar, CEO', 'The order position for Q3 and Q4 looks robust, and we expect to end the year exactly as per the guidance that we had given at the start of the year, which was around 15% volume growth and a similar EBITDA growth as well.', 'call'],
  ['Praveen Jaipuriar, CEO', '[On Q2 volume growth] It\'s in the range of 10% to 15%.', 'call'],
  ['Praveen Jaipuriar, CEO', 'Product mix, I don\'t see much of an advantage coming from that front. And therefore, I don\'t see much of a change in EBITDA per kilo going forward from here.', 'call'],
  ['Praveen Jaipuriar, CEO', '[On lower FX gains] Last year, there was a little higher depreciation than what it has happened this year for rupee. So that little advantage was there in the last year built into the basis.', 'call'],
  ['Praveen Jaipuriar, CEO', 'Even if you pass on the freight costs in terms of the CIF contracts, it gets added to the top line. So ultimately, the profit on a per kilo basis remains intact.', 'call'],
  ['Praveen Jaipuriar, CEO', '[On freeze-dried] Maybe in 1 year or 1.5 years, we could be very close to full utilization, which means that we\'ll have to see how do we augment the capacity.', 'call'],
  ['Chaithanya Agasthyaraju, CFO', 'The gross debt as at 30th September is INR1,192 crores. Net debt is around INR742 crores.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const VB = A.volumeBuild, b2bA = A.segments.find(s => s.key === 'b2b');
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
    ['B2B volume growth (%)', [15, 13, 11], VB.volumeGrowth],
    ['B2B realisation change (%)', [-4, 0, 0], VB.realisationChange],
    ['B2B EBITDA per kg change (%)', [0, 2, 2], VB.ebitdaPerKgChange],
    ['B2B EBITDA margin (%)', [18.46, 18.83, 19.21], b2bA.marginPct],
    ['Finance cost (₹ cr)', [97.9, 67.3, 39.8], A.interest],
    ['Capex (₹ cr)', [40, 60, 300], A.capex],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const chg = i => r1(pct(ne[i], oe[i]));
const h1 = { rev: act.rev + q1.rev, eb: act.ebitda + q1.ebitda }, h1y = { rev: 2182.37, eb: 356.16 }, fy26 = { rev: 4457.37, eb: 734 };
const sepEps = pe.metric, peNow = price / sepEps;
const out = {
  symbol: 'CCL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-15', price, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Volume slows to 10-15% and profit per kilo stops rising; FY28-29E EPS cut ${Math.abs(Math.round(chg(1)))}-${Math.abs(Math.round(chg(2)))}%, SELL retained`,
  verdict: `Revenue ${r1(Math.abs(pct(act.rev, est.rev)))}% below our path as realisations fell, EBITDA ${r1(Math.abs(pct(act.ebitda, est.ebitda)))}% light, PAT in line on lower interest and tax. We cut FY27/28/29E EPS by ${Math.abs(chg(0))}/${Math.abs(chg(1))}/${Math.abs(chg(2))}% and the target ${Math.abs(Math.round(pct(V.tp, prev.tp)))}% to ₹${n0(V.tp)}; at ₹${n0(price)} the stock is ${Math.abs(Math.round(up))}% above it: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${r1(pct(act.rev, yq.rev))}% YoY, +${r1(pct(act.rev, q1.rev))}% QoQ), ${r1(Math.abs(pct(act.rev, est.rev)))}% below our path: volume grew 10-15% (Q1 ~20%) but realisations fell ~5% as green coffee eased under cost-plus pricing. Continental ~₹140 cr (+25%, all volume); B2B (derived) +${r1(pct(b2b.a, b2b.y))}%.`,
    `EBITDA ₹${n0(act.ebitda)} cr (+${r1(pct(act.ebitda, yq.ebitda))}% YoY), margin ${r1(mg(act))}% (our ${r1(mg(est))}%). Gross margin rose ${Math.round(gm(act) - gm(yq))} pp YoY to ${r1(gm(act))}%, but other expenses rose ${Math.round(pct(act.oth, yq.oth))}% (freight, insurance, A&P) and FX gains fell (H1 ₹11 cr vs ~₹39-40 cr): EBITDA grew slower than volume for the first time in nine quarters (IDBI Capital). PAT ₹${n0(act.pat)} cr (+${Math.round(pct(act.pat, yq.pat))}% YoY) was in line with our ₹${n0(est.pat)} cr on finance cost −${Math.round(Math.abs(pct(act.int, yq.int)))}% YoY and a 13.8% tax rate (20.6%).`,
    'Cash was strong: H1 operating cash flow ₹439 cr; gross debt ₹1,192 cr and net debt ₹742 cr at 30-Sep (₹963 cr at Jun-26). Management kept the FY27 guide of ~15% volume and similar EBITDA growth (Q3-Q4 order book "robust") and ~₹550 cr for Continental.',
    'What changed: the CEO now sees EBITDA per kilo flat "going forward from here", as mix gains are in the base. We drop the +2% a year per-kilo gain in FY28-29E, take FY27E realisation to −6% and per kilo to −2%, and add a ~₹500 cr freeze-dried block over FY28-29E (decision due by Q4FY27/Q1FY28). The 16.5x Sep-28E P/E is unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The initiation\'s SELL case was that CCL\'s FY24-26 profit growth came from volume plus a rising EBITDA per kilo (freeze-dried mix, a weaker rupee) that would not keep rising, while the share price assumed it would. Q2 is the first quarter that shows it: EBITDA +7.6% on 10-15% volume, a smaller FX gain, and a CEO who says per-kilo profit will now "follow the volume growth profile".',
    `FY27E: H1 revenue is ₹${n0(h1.rev)} cr (+${r1(pct(h1.rev, h1y.rev))}%) and EBITDA ₹${n0(h1.eb)} cr (+${r1(pct(h1.eb, h1y.eb))}%). For H2 we assume ~14% volume, realisation −6% and per-kilo profit −2% YoY (H2FY26 carried ~₹38 cr of FX gains), giving FY27E revenue ₹${n0(F.sales[0])} cr (+${r1(pct(F.sales[0], fy26.rev))}%; was ₹${n0(old.sales[0])} cr) and EBITDA ₹${n0(F.ebitda[0])} cr (+${r1(pct(F.ebitda[0], fy26.eb))}%; was ₹${n0(old.ebitda[0])} cr), a little below management's "15% and 15%". Lower tax (13%) and more other income offset higher finance cost: FY27E EPS ${chg(0)}%.`,
    `FY28-29E: with per-kilo profit flat, B2B EBITDA grows with volume (13% / 11%) and the B2B margin stays at ~18.5% (was rising to 19.2%). Capex of ₹250 / 300 cr for a freeze-dried block lifts depreciation and finance cost (₹${n0(F.interest[1])} / ${n0(F.interest[2])} cr; was ₹67 / 40 cr). EPS ₹${ne[1].toFixed(1)} / ${ne[2].toFixed(1)} (was ₹${oe[1].toFixed(1)} / ${oe[2].toFixed(1)}). If management chooses a strategic tie-up instead of a plant, capex and interest are lower but per-kilo profit on that volume would be thinner.`,
    `Why still SELL: at ₹${n0(price)} the stock trades at ${r1(peNow)}x Sep-28E EPS of ₹${r1(sepEps)}, against our 16.5x (CCL's own forward median of ~23x times the FMCG set's five-year de-rating). The 7% fall on results day narrowed the gap but did not close it; the earnings path is now lower than at initiation.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA less net debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (16.5x P/E on Sep-28E EPS: CCL's median one-year-forward P/E since Apr-2021 times the FMCG set's five-year P/E move, set at initiation); two weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(up))}% below the 16-Oct-2026 close of ₹${n2(CLOSE)}: SELL. The stock fell ${r1(Math.abs(pct(CLOSE, PRE)))}% on 16-Oct from ₹${n2(PRE)} (low ~₹988); it had risen ~6% between our initiation and the results.`,
    scen: [['Bear', SC.bear.tp, '14.5x: clients keep waiting, volume ~10%, the FX gain is gone, per kilo toward ₹125-130'], ['Base', V.tp, '16.5x Sep-28E'], ['Bull', SC.bull.tp, '19x: volume ~18% with new freeze-dried capacity, per kilo rises again, Continental +30%']],
  },
  risks: [
    'Upside risk to our SELL: green coffee prices rise again: cost-plus pricing lifts revenue and working capital, and a weaker rupee brings back FX gains (₹78 cr in FY26).',
    'Upside: volume stays at 15%+ beyond FY28 through the freeze-dried expansion or a tie-up; an international brand acquisition (management is "evaluating").',
    'Downside: the Vietnam crop (Nov-Dec) and El Niño keep prices volatile and clients on "wait and watch"; Q3-Q4 contracts are signed in that window.',
    'Freight and insurance: ~30% of exports are on CIF terms; costs stay high while West Asia shipping is disrupted.',
    'Capital allocation: a ~₹500 cr freeze-dried block, a JV or an acquisition, on top of seasonal working-capital needs.',
  ],
  estimates,
  keyFinNote: `EPS on the model's ${sh.toFixed(2)} cr shares; Q2FY27 reported basic EPS ₹9.77. EBITDA before other income (Screener basis), including FX gains booked in other expenses. FY25-26 DPS come from Screener's payout row, which runs a year late (declared: ₹5.00 and ₹5.75).`,
  asOfNote: 'Written with information public by the end of 16-Oct-2026: the 15-Oct-2026 results filing (board meeting after the close), the 16-Oct-2026 earnings call, results-day news and broker comments, and the 16-Oct NSE close (Screener.in daily series). Later broker notes are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`CCL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} (${r1(mg(est))}%) PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)} tax ${r1(est.taxRate * 100)}% vs act ${act.rev}/${r1(act.ebitda)}/${act.pat}; EPS chg ${chg(0)}/${chg(1)}/${chg(2)}%`);

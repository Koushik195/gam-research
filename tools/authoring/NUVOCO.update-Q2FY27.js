// Nuvoco Vistas Q2FY27 results update (dated 23-Oct-2026, the trading day after the results of 22-Oct-2026, released
// after the market close; the earnings call was held on 23-Oct-2026). Writes data/raw/NUVOCO/research/updates/Q2FY27.json,
// read by public/update.html. New estimates, target and scenarios come from data/models/NUVOCO.json; old estimates are the
// initiation's (history.json and versions/2026-09-30-initiation.json).
// Usage: node src/model.js NUVOCO && node tools/authoring/NUVOCO.update-Q2FY27.js && node src/model.js NUVOCO
// Do NOT run tools/authoring/NUVOCO.js (the 30-Sep initiation script) for the update: its guard leaves initiation.json as published.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NUVOCO', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NUVOCO.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const A0 = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8')).assumptions;
const DATE = '2026-10-23';
if (M.meta.asOf !== DATE) throw new Error(`NUVOCO model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;
const sg = v => (v < 0 ? '−' : '+') + Math.abs(v).toFixed(1);

// Sources (all public by the end of 23-Oct-2026).
const SRC = {
  res: { t: 'Nuvoco Q2FY27 unaudited consolidated results, 22-Oct-2026 (filed with BSE/NSE after the market close, 21:50 IST per Sovrenn\'s results calendar), via Screener.in quarterly table', url: 'https://www.screener.in/company/NUVOCO/consolidated/' },
  ppt: { t: 'Nuvoco Q2FY27 investor presentation, 22-Oct-2026 (filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=42faec76-186e-45ac-99d1-ee0794bc38ab.pdf' },
  call: { t: 'Nuvoco Q2FY27 earnings call, 23-Oct-2026 (transcript later filed with BSE/NSE; cited by the call date)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=3bc28f19-66be-4dcc-b71b-57655c8773fb.pdf' },
  pr: { t: 'Nuvoco Q2FY27 press release, as carried by Construction World, 23-Oct-2026', url: 'https://www.constructionworld.in/cement-news/nuvoco-reports-13.5--revenue-growth-in-q2-fy27/99308' },
  hsie: { t: 'HDFC Securities, Cement Q2FY27 Results Preview, 8-Oct-2026 (Nuvoco BUY, TP ₹445; Q2 and FY27-29E estimates)', url: 'https://www.hdfcsec.com/hsl.docs//Cement - Q2FY27 Results Preview - HSIE-202610081702347603417.pdf' },
  pl: { t: 'PL Capital, Cement Jul-Sep26 earnings preview, 8-Oct-2026 (Nuvoco BUY, TP ₹557; Q2 and FY27-29E estimates)', url: 'https://plindia.com/ResReport/Cement-8-10-26-PL.pdf' },
  px: { t: 'NSE equity bhavcopy, 22- and 23-Oct-2026 (closing prices)', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261023_F_0000.csv.zip' },
  cal: { t: 'Sovrenn results calendar, Nuvoco Vistas (results time)', url: 'https://www.sovrenn.com/financial-results/nuvoco-vistas-corporation' },
};

// GAM's implied Q2FY27 estimate = the initiation path (assumptions of 30-Sep-2026): volume +7% YoY (cementBuild._volWhy, after
// HDFC Securities) on Q2FY26's 4.3 MT; total revenue per tonne "marginally lower QoQ" (_rptWhy), taken as −0.5% on Q1's ₹5,904;
// EBITDA per tonne ~₹760 (_eptWhy); other income, depreciation and finance cost = FY27E less Q1, spread over three quarters
// (₹15 cr, ₹954 cr, ₹300 cr); tax 37% (FY27E).
const est = { vol: 4.3 * 1.07, rpt: 3129 / 5.3 * 10 * 0.995, ept: 760 };
est.rev = est.vol * est.rpt / 10; est.ebitda = est.vol * est.ept / 10;
est.pbt = est.ebitda + (15 - 3.6) / 3 - (953.8 - 226) / 3 - (300 - 70) / 3; est.pat = est.pbt * (1 - 0.37); est.eps = est.pat / sh;
// Actuals: consolidated, Screener basis (EBITDA = operating profit before other income; the company's ₹411 cr includes it).
const act = { vol: 4.7, rev: 2790, ebitda: 408, pbt: 108, pat: 65.3, eps: 1.83 };
const q1 = { vol: 5.3, rev: 3129, ebitda: 568, pbt: 276, pat: 160, eps: 4.47 };
const ly = { vol: 4.3, rev: 2458, ebitda: 367, pbt: 51, pat: 36.4, eps: 1.02 };
for (const o of [act, q1, ly]) { o.rpt = o.rev / o.vol * 10; o.ept = o.ebitda / o.vol * 10; }
// Street = the mean of the two pre-results previews we found (no poll): HDFC Securities and PL Capital, both 8-Oct-2026.
const HS = { vol: 4.6, rev: 2706.5, ebitda: 340.0, ept: 759, pat: 24.0 }, PL = { vol: 4.7, rev: 2768.2, ebitda: 377.7, ept: 806, pbt: 49.2, pat: 34.0 };
const st = {}; for (const k of ['vol', 'rev', 'ebitda', 'ept', 'pat']) st[k] = (HS[k] + PL[k]) / 2;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Street (2 previews)', 'Var. vs street', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Cement sales volume (MT)', a: act.vol, e: est.vol, c: st.vol, y: ly.vol, q: q1.vol, f: 'n2' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: st.rev, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue per tonne (₹)', a: act.rpt, e: est.rpt, c: null, y: ly.rpt, q: q1.rpt, f: 'n0', note: 'Consolidated revenue (incl. RMX) over cement volume' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: st.ebitda, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA per tonne (₹)', a: act.ept, e: est.ept, c: st.ept, y: ly.ept, q: q1.ept, f: 'n0', note: 'Company: ₹874/t incl. other income' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(st), y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0', note: 'No exceptional items in any of the three quarters' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: st.pat, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: volume +7% YoY (${est.vol.toFixed(2)} MT), revenue per tonne 0.5% below Q1 (₹${n0(est.rpt)}), EBITDA ~₹760/t, and FY27E other income, depreciation and finance cost less Q1 spread over three quarters, tax 37%. Street = mean of the HDFC Securities and PL Capital previews of 8-Oct-2026 (EBITDA ₹340 / 378 cr, ₹759 / 806 a tonne, PAT ₹24 / 34 cr); no poll found. EBITDA on Screener basis (before other income of ₹2.8 cr). Q2 finance cost (₹72 cr) is after capitalising Surat borrowing costs until commercial production in late September.`,
  src: [SRC.res, SRC.ppt, SRC.hsie, SRC.pl],
};
// Ops: Nuvoco's own lines (QoQ / YoY %); cost lines per tonne from the presentation's P&L over cement volume.
const pt = (cr, v) => cr / v * 10;
const ops = {
  verticalsHead: 'Operating line', geosHead: 'Cost line', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    ['Cement volume (4.7 MT)', pct(act.vol, q1.vol), pct(act.vol, ly.vol)],
    ['Revenue', pct(act.rev, q1.rev), pct(act.rev, ly.rev)],
    ['Revenue per tonne', pct(act.rpt, q1.rpt), pct(act.rpt, ly.rpt)],
    ['EBITDA', pct(act.ebitda, q1.ebitda), pct(act.ebitda, ly.ebitda)],
    ['EBITDA per tonne', pct(act.ept, q1.ept), pct(act.ept, ly.ept)],
    ['PAT', pct(act.pat, q1.pat), pct(act.pat, ly.pat)],
  ],
  geos: [
    ['Raw materials incl. traded goods / t', pct(pt(512, 4.7), pt(522, 5.3)), pct(pt(512, 4.7), pt(430, 4.3))],
    ['Power and fuel / t', pct(pt(545, 4.7), pt(560, 5.3)), pct(pt(545, 4.7), pt(454, 4.3))],
    ['Freight and forwarding / t', pct(pt(706, 4.7), pt(838, 5.3)), pct(pt(706, 4.7), pt(647, 4.3))],
    ['Employee cost (₹ cr)', pct(200, 197), pct(200, 178)],
    ['Other expenses (₹ cr)', pct(420, 443), pct(420, 382)],
    ['Total cost / t', pct(act.rpt - act.ept, q1.rpt - q1.ept), pct(act.rpt - act.ept, ly.rpt - ly.ept)],
  ],
  kpis: [
    ['Premium products, share of trade (%)', '45', '44', 'Record; Q2FY26 42%. Duraguard Microfiber and Concreto Uno are now 1 MT brands each'],
    ['Trade share of volume (%)', '75', '–', 'FY26: 74%'],
    ['Blended cement (%)', '83', '82', 'Cement-to-clinker ratio 1.75x (Q1 1.73x)'],
    ['Fuel cost (₹ per 000 kcal)', '1.59', '1.52', 'Coal 1.47, petcoke ~2.0, AFR 0.95; mix 66 / 27 / 6%. Q3 ~1.80, stocks cover to mid-February'],
    ['Energy cost (₹/t, company)', '~1,080', '~1,005', '+₹70-80/t guided for Q3; up to ₹70-80/t more in Q4 in the worst case'],
    ['Lead distance (km)', '332', '328', 'Road:rail 64:36, unchanged'],
    ['Cement capacity (MTPA)', '27', '25', 'Surat 2 MTPA grinding unit commissioned in late September; ~35 MTPA by FY28'],
    ['Capex (₹ cr)', '~410', '370', 'H1 ₹780 cr against a plan of ~₹450 cr; FY27 guide ~₹1,200 cr (was ~₹900 cr), FY28 ₹800-900 cr'],
    ['Net debt (₹ cr)', '>5,000', '~4,595', 'Mar-26 ~₹4,500 cr; H1 capex and ~₹200 cr of fuel stocks; back near the Mar-26 level by Mar-27 (management)'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Jayakumar Krishnaswamy, Managing Director', 'Q2 FY27 was a testament to resilient execution in a challenging operating environment.', 'pr'],
  ['Jayakumar Krishnaswamy, Managing Director', 'Net-net, I\'m looking at a cost inflation of Q3 versus Q2 about INR100 to INR120.', 'call'],
  ['Jayakumar Krishnaswamy, Managing Director', 'So, the average INR20 price increase should totally defray the cost increase, and we\'ll have a delta benefit in realization in Q3 versus Q2.', 'call'],
  ['Jayakumar Krishnaswamy, Managing Director', 'But as I mentioned in my previous call, our target is in Q4 of this year, we will get into 2-million-ton annualized volume in Gujarat.', 'call'],
  ['Jayakumar Krishnaswamy, Managing Director', 'In this bargain, we took a conscious call to slightly delay the East expansion from Q3, Q4 FY27 to Q1, Q2 FY28.', 'call'],
  ['Jayakumar Krishnaswamy, Managing Director', 'So, I\'m looking at INR1,200 crores this year, anywhere between INR800 crores to INR900 crores next year.', 'call'],
  ['Maneesh Agrawal, CFO', 'As the Surat operations pick up, there will be definitely impact of the interest cost that will be there clearly visible in the P&L going forward quarter-on-quarter.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh), cb = A.cementBuild, cb0 = A0.cementBuild;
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
    ['Cement volume (MT)', cb0.volume, cb.volume],
    ['Cement revenue per tonne (₹)', cb0.cementRpt, cb.cementRpt],
    ['EBITDA per tonne (₹)', cb0.ebitdaPerTonne, cb.ebitdaPerTonne],
    ['Capex (₹ cr)', A0.capex, A.capex],
    ['Tax rate (%)', A0.taxRate, A.taxRate],
  ],
};
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'NUVOCO.json'), 'utf8')).forecast.dcf.sotp.parts;
const P = V.sotp.parts, op = P[0], nd = P[1], ccd = P[2], nd0 = FZ[1];
const ev = V.blend.methods.find(m => m.key === 'sotp'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const chg = (a, b) => Math.round(pct(a, b));
const px = M.price.last, h1e = q1.ebitda + act.ebitda, h1v = q1.vol + act.vol;
const h2e = F.ebitda[0] - h1e, h2v = cb.volume[0] - h1v, epsTax = F.pbt[1] * 0.05 / sh;
const out = {
  symbol: 'NUVOCO', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-22', price: px, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Price and premium mix beat the cost squeeze: ₹${n0(act.ept)} a tonne against our ₹760. FY27E EPS up ${chg(ne[0], oe[0])}%, TP ₹${n0(V.tp)}, HOLD`,
  verdict: `A clear beat: EBITDA ₹${n0(act.ebitda)} cr was ${chg(act.ebitda, est.ebitda)}% above our path and ${chg(act.ebitda, st.ebitda)}% above the street, because realisations held and premium products reached a record 45% of trade. But the beat falls in FY27, which our Sep-28E valuation does not use, while capex pulled into FY27 raises net debt and fuel costs rise again in H2. We raise FY27E EPS by ${chg(ne[0], oe[0])}%, trim FY28-29E by ${Math.abs(chg(ne[1], oe[1]))}% and cut the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${px.toFixed(2)} the upside is ${Math.round(V.upside)}%: HOLD.`,
  takeaways: [
    `Volume ${act.vol} MT (${sg(pct(act.vol, ly.vol))}% YoY, ${sg(pct(act.vol, q1.vol))}% QoQ; our ${est.vol.toFixed(2)} MT): the North was strong, the East slowed in a heavy monsoon. Revenue ₹${n0(act.rev)} cr (${sg(pct(act.rev, ly.rev))}% YoY) at ₹${n0(act.rpt)} a tonne, ${sg(pct(act.rpt, q1.rpt))}% QoQ where we had assumed a small decline; premium products 45% of trade (Q1 44%), trade 75%, blended cement 83%.`,
    `EBITDA ₹${n0(act.ebitda)} cr (${sg(pct(act.ebitda, ly.ebitda))}% YoY), ₹${n0(act.ept)}/t against our ~₹760 and the previews' ~₹${n0(st.ept)}. Cost per tonne rose ₹${n0((act.rpt - act.ept) - (q1.rpt - q1.ept))} QoQ: fuel ₹1.52 to ₹1.59 per 000 kcal, bought-in clinker during kiln shutdowns (~₹60/t), bags, and fixed costs over lower volume. PAT ₹${n0(act.pat)} cr (${sg(pct(act.pat, ly.pat))}% YoY) against our ₹${n0(est.pat)} cr and the street's ₹${n0(st.pat)} cr, also helped by Surat interest being capitalised until late September.`,
    'H2 brings more cost and a price test: Q3 costs up ₹100-120/t (fuel to ~₹1.80 per 000 kcal, bags) and possibly ₹70-80/t more in Q4; October price increases of ~₹20 a bag. Surat (2 MTPA) is commissioned, Kutch clinker starts in phases from Q3; FY27 capex rises to ~₹1,200 cr (was ~₹900 cr) and the East debottlenecking moves 6-8 months to Q1-Q2FY28. Net debt passed ₹5,000 cr at Sep-26.',
    `What changed: FY27E EBITDA/t ₹${cb.ebitdaPerTonne[0]} (was ${cb0.ebitdaPerTonne[0]}) and volume ${cb.volume[0]} MT (was ${cb0.volume[0]}); revenue per tonne up ~2% in every year; FY28-29E EBITDA/t unchanged at ₹${cb.ebitdaPerTonne[1]} / ${cb.ebitdaPerTonne[2]} as higher prices pay for higher fuel. Capex ₹${n0(A.capex[0])} / ${n0(A.capex[1])} cr in FY27-28E (was ${n0(A0.capex[0])} / ${n0(A0.capex[1])}); FY27E tax 40% (was 37%). The 7.5x Sep-28E EV/EBITDA is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation rated Nuvoco HOLD because FY27 looked like a cost year: Q1 (₹1,072/t) was a seasonal high and Q2 would fall to ~₹760/t as fuel, bags and rakes cost more. The cost part came true: cost per tonne rose ~₹240 QoQ, of which management puts ~₹180-190 down to inflation. Price did better than we assumed. Revenue per tonne rose 0.5% QoQ in the monsoon quarter and premium products set a record, which says Nuvoco\'s brands (Concreto, Duraguard) hold price in the East better than the previews expected. It does not end the cost problem: costs rise again in Q3 and Q4, and the October increases still have to stick after Diwali.',
    `Volume and capacity: H1 was ${h1v.toFixed(1)} MT (+6%). We model H2 at ${h2v.toFixed(1)} MT (+8%, management's "8%, 9%"), FY27E ${cb.volume[0]} MT. Gujarat sales rise from ~1.5 to ~2 MT annualised in Q4 with Surat, which also frees ~1 MT of Rajasthan capacity for the North; until Kutch clinker arrives by sea (jetty from December), Surat runs on clinker railed from Chhattisgarh or bought at ₹3,600-3,700 a tonne ex-factory, so its first quarters dilute margins. FY28-29E stay at ${cb.volume[1]} / ${cb.volume[2]} MT.`,
    `Margins and cash: H1 EBITDA was ₹${n0(h1e)} cr (₹${n0(h1e / h1v * 10)}/t); we assume ~₹${n0(h2e / h2v * 10)}/t in H2 (₹${n0(h2e)} cr), close to the initiation's ~₹880, for FY27E EBITDA ₹${n0(F.ebitda[0])} cr (${sg(pct(F.ebitda[0], old.ebitda[0]))}%). FY28-29E EBITDA is unchanged; EPS moves ${sg(pct(ne[1], oe[1]))}% / ${sg(pct(ne[2], oe[2]))}% on depreciation from the extra capex. Capex of ~₹2,050 cr over FY27-28E (was ₹1,875 cr) and ~₹200 cr of fuel stocks lift net debt; management expects it back near ₹4,500 cr by Mar-27 and at 2-2.5x EBITDA for four to six quarters. Tax is a swing factor: a move to the new regime (decision before Mar-27) would add ~₹${r1(epsTax)} to FY28E EPS for each 5 pp off the rate.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${op.mult}x Sep-28E EBITDA ₹${n0(op.metric)} cr = ₹${n0(op.value)} cr; less net debt at Sep-27E ₹${n0(-nd.value)} cr (CCDs at book inside) and ₹${n0(-ccd.value)} cr of CCD accretion`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.wacc)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (7.5x EV/EBITDA on Sep-28E, from Nuvoco's own one-year-forward median of 9.7x since Dec-2021 times the cement sector's de-rating; the Vadraj CCDs as debt at accreted value): three weeks on, only the forecasts change. Sep-28E EBITDA is unchanged at ₹${n0(op.metric)} cr, but net debt at Sep-27E rises to ₹${n0(-nd.value)} cr (was ₹${n0(-nd0.value)} cr) on the capex pulled into FY27, so the target falls to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 23-Oct-2026 close of ₹${px.toFixed(2)} (NSE). HOLD by the house rule; ₹${n0(V.tp / 1.15)} or less would make it a BUY. The stock fell 2.1% on 23-Oct from ₹337.70. Before the results HDFC Securities (BUY, ₹445) and PL Capital (BUY, ₹557) were far higher: the gap is the multiple, not the earnings (their FY28E EBITDA ₹2,100 cr and ₹2,370 cr; ours ₹${n0(F.ebitda[1])} cr).`,
    scen: [['Bear', SC.bear.tp, `${A.valuation.parts[0].multiple.bear}x: East prices slip as supply lands, fuel stays high and Gujarat needs discounts; EBITDA/t back near ₹750-800`], ['Base', V.tp, `${op.mult}x Sep-28E EV/EBITDA`], ['Bull', SC.bull.tp, `${A.valuation.parts[0].multiple.bull}x (own median): East utilisation above 80%, prices firm, fuel eases and Vadraj reaches group margins by FY29`]],
  },
  risks: [
    'Fuel: petcoke ~US$190/t spot and possibly above US$200; Coal India e-auction premiums have doubled; the dearest petcoke reaches the P&L from March.',
    'Price: the October increases (~₹20 a bag) must hold after Diwali; North trade prices slipped ₹5-7 a bag in late September; new East supply.',
    'Vadraj: Surat runs on costly clinker until Kutch starts, and ~₹30-40 cr of Surat interest, depreciation and running cost reaches the Q3 P&L; Kutch could slip.',
    'Balance sheet: net debt above ₹5,000 cr (2-2.5x EBITDA) plus ₹900 cr of CCDs carrying a 10.25-14.75% IRR; ₹2,000-2,100 cr of capex over FY27-28.',
    'Upside: a lower tax rate under the new regime, a faster Gujarat ramp, premium mix above 45%.',
  ],
  estimates,
  keyFinNote: 'EBITDA on Screener basis (before other income); PAT is consolidated net profit.',
  asOfNote: 'Written with information public by the end of 23-Oct-2026: the 22-Oct-2026 results (released after the market close) and investor presentation, the press release, the 23-Oct-2026 earnings call, the HDFC Securities and PL Capital previews of 8-Oct-2026, and the 23-Oct-2026 NSE closing price.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`NUVOCO Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} vs act ${act.ebitda} vs street ${Math.round(st.ebitda)}; est PAT ${r1(est.pat)} vs act ${act.pat}`);

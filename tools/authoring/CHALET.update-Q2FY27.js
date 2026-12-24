// Chalet Hotels Q2FY27 results update (dated 5-Nov-2026, the trading day after the 4-Nov-2026 results; the board met
// 2:00-4:27 pm, after the close, and the call was held on 5-Nov at 11:00 IST). Chalet's year ends in March (FY = Apr-Mar),
// so Jul-Sep 2026 is Q2FY27. Writes data/raw/CHALET/research/updates/Q2FY27.json, read by public/update.html. New estimates,
// target and scenarios come from data/models/CHALET.json; old estimates are the initiation's (history.json) and the
// initiation's FY27E cost lines come from the frozen initiation model (public/frozen/CHALET.json).
// Usage: node src/model.js CHALET && node tools/authoring/CHALET.update-Q2FY27.js && node src/model.js CHALET
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'CHALET';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, FI = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => (a / b - 1) * 100;
const sg = v => `${v >= 0 ? '+' : '−'}${Math.abs(r1(v)).toFixed(1)}%`;
// The engine has no exchange close on file for 5-Nov-2026 and falls back to Screener's weekly 30-Oct point; the update uses
// the actual close from Screener's daily series.
const CLOSE = 823.25, PREV_CLOSE = 816.90; // 5-Nov and 4-Nov-2026 closes (NSE), Screener.in daily price series
if (!(M.price.lastDate === DATE && Math.abs(M.price.last - CLOSE) < 0.005)) console.warn(`WARNING: model price is ₹${M.price.last} on ${M.price.lastDate}, not the ${DATE} close ₹${CLOSE}; the update uses ₹${CLOSE}.`);
const price = CLOSE, upside = (V.tp / price - 1) * 100, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';

// Sources (all public by the 5-Nov-2026 close).
const SRC = {
  ppt: { t: 'Chalet Hotels Q2FY27 investor presentation, filed with BSE/NSE on 4-Nov-2026 with the results', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=95fcb060-734a-474f-9e5c-5e9594757968.pdf' },
  call: { t: 'Chalet Hotels Q2FY27 earnings call, 5-Nov-2026 11:00 IST (the transcript filed later with BSE/NSE records the same call)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=62a2b4d2-1ae1-443b-bb22-ebdb78f34ffc.pdf' },
  pl: { t: 'PL Capital, Q2FY27 result update, 5-Nov-2026 (BUY, TP ₹1,055 from ₹1,082; its pre-results estimates and consensus PBT)', url: 'https://plindia.com/ResReport/CHALET-5-11-26-PL.pdf' },
  mb: { t: 'Multibagg, 4-Nov-2026 (results-day report: revenue from operations, EBITDA, board meeting 2:00-4:27 pm)', url: 'https://www.multibagg.ai/market-pulse/articles/chalet-hotels-q2-fy27-profit-cmw27slvn001o2mtk0h3zo4pz' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily price series (5-Nov-2026 close)', url: 'https://www.screener.in/company/CHALET/consolidated/' },
};

// Actuals, ₹ cr (deck slides 10, 15, 18-19; PL exhibit 2 for other income, depreciation and finance cost). Segment EBITDA is
// before corporate costs and other income; corporate costs = segment EBITDA less consolidated operating EBITDA (derived).
const mk = o => { o.corp = o.hotelEbitda + o.rentEbitda + o.resiEbitda - o.ebitda; o.core = o.hotelRev + o.rentRev; o.coreEbitda = o.hotelEbitda + o.rentEbitda - o.corp;
  o.coreM = o.coreEbitda / o.core * 100; o.hotelM = o.hotelEbitda / o.hotelRev * 100; o.corePbt = o.coreEbitda + o.oi - o.dep - o.int; return o; };
const act = mk({ rev: 502.0, hotelRev: 411.5, rentRev: 90.1, hotelEbitda: 169.1, rentEbitda: 75.0, resiEbitda: -0.5, ebitda: 217.5, oi: 9.4, dep: 61.1, int: 41.7, pbt: 124.1, pat: 216.3, eps: 9.88, dtl: 112.5 });
act.patPre = act.pat - act.dtl;
const yy = mk({ rev: 735.3, hotelRev: 380.2, rentRev: 73.8, hotelEbitda: 152.1, rentEbitda: 60.7, resiEbitda: 107.3, ebitda: 299.2, oi: 8.5, dep: 57.4, int: 45.4, pbt: 204.9, pat: 154.8, eps: 7.08 });
const q1 = mk({ rev: 512.3, hotelRev: 418.5, rentRev: 86.5, hotelEbitda: 178.4, rentEbitda: 73.5, resiEbitda: 3.1, ebitda: 234.0, oi: 9.0, dep: 61.2, int: 39.5, pbt: 142.4, pat: 86.1, eps: 3.93 });

// GAM's implied Q2 estimate = the initiation's FY27E path. Hotels: existing hotels +8.5% YoY on Q2FY26 (no Taj revenue before Q4),
// margin = Q2FY26 margin + the FY27E change (44.5% vs FY26 43.9%). Offices: FY27E existing rent ₹357 cr less Q1, spread over Q2-Q4,
// at 84%. Corporate costs, other income (before Q1's ₹9.85 cr separation-scheme charge), depreciation and finance cost: FY27E less
// Q1, over three quarters. Tax 32%. Flats are not in the quarterly path (the initiation put the 168 Phase II handovers in FY27).
const est = { hotelRev: yy.hotelRev * 1.085, rentRev: (357 - q1.rentRev) / 3, corp: (95 - q1.corp) / 3 };
est.hotelM = yy.hotelM + (44.5 - 760.3 / 1731.1 * 100); est.hotelEbitda = est.hotelRev * est.hotelM / 100; est.rentEbitda = est.rentRev * 0.84;
est.core = est.hotelRev + est.rentRev; est.coreEbitda = est.hotelEbitda + est.rentEbitda - est.corp; est.coreM = est.coreEbitda / est.core * 100;
est.oi = (FI.otherIncome[0] + 9.85 - q1.oi) / 3; est.dep = (FI.dep[0] - q1.dep) / 3; est.int = (FI.interest[0] - q1.int) / 3;
est.corePbt = est.coreEbitda + est.oi - est.dep - est.int; est.pat = est.corePbt * 0.68; est.eps = est.pat / sh;
const pl = { core: 497.2, hotelRev: 407.2, rentRev: 90.0, coreEbitda: 220.8, coreM: 44.4, corePbt: 127.8, pat: 95.9 }; // PL Capital pre-results estimates (ex flats)
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue, hotels + offices (₹ cr)', a: act.core, e: est.core, c: pl.core, y: yy.core, q: q1.core, f: 'n1' },
    { k: 'Hotel revenue (₹ cr)', a: act.hotelRev, e: est.hotelRev, c: pl.hotelRev, y: yy.hotelRev, q: q1.hotelRev, f: 'n1' },
    { k: 'Office rental revenue (₹ cr)', a: act.rentRev, e: est.rentRev, c: pl.rentRev, y: yy.rentRev, q: q1.rentRev, f: 'n1' },
    { k: 'Core EBITDA, after corporate costs (₹ cr)', a: act.coreEbitda, e: est.coreEbitda, c: pl.coreEbitda, y: yy.coreEbitda, q: q1.coreEbitda, f: 'n1' },
    { k: 'Core EBITDA margin (%)', a: act.coreM, e: est.coreM, c: pl.coreM, y: yy.coreM, q: q1.coreM, f: 'pct', bp: true },
    { k: 'Hotel EBITDA margin (%)', a: act.hotelM, e: est.hotelM, c: null, y: yy.hotelM, q: q1.hotelM, f: 'pct', bp: true },
    { k: 'PBT, hotels + offices (₹ cr)', a: act.corePbt, e: est.corePbt, c: pl.corePbt, y: yy.corePbt, q: q1.corePbt, f: 'n1' },
    { k: 'PAT before the one-off tax credit (₹ cr)', a: act.patPre, e: est.pat, c: pl.pat, y: yy.pat, q: q1.pat, f: 'n1' },
    { k: 'Reported PAT (₹ cr)', a: act.pat, e: null, c: null, y: yy.pat, q: q1.pat, f: 'n1' },
    { k: 'Reported EPS (₹)', a: act.eps, e: null, c: null, y: yy.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Core = hotels + offices, without the one-off Koramangala flats (Q2FY27 ₹0.5 cr revenue; Q2FY26 ₹282 cr, so reported revenue of ₹${r1(act.rev)} cr fell ${Math.abs(Math.round(pc(act.rev, yy.rev)))}% YoY) and before other income. GAM est. = the initiation's FY27E path: hotels +8.5% YoY at a ${r1(est.hotelM)}% margin, offices ₹${r1(est.rentRev)} cr at 84%, corporate costs ₹${r1(est.corp)} cr, tax 32%. Consensus = PL Capital's pre-results estimates; consensus PBT as quoted by PL: ₹127.2 cr. PAT before the ₹112.5 cr deferred-tax credit still includes H1's catch-up to the lower tax rate; Q2FY26 PAT includes flats; Q1FY27 PBT before and PAT after a ₹9.8 cr separation-scheme charge.`,
  src: [SRC.ppt, SRC.pl, SRC.scr],
};

const g = (a, b) => r1(pc(a, b));
const ops = {
  verticalsHead: 'Segments (₹ cr)', geosHead: 'Hotel KPIs', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    [`Hotel revenue ₹${r1(act.hotelRev)} cr`, g(act.hotelRev, q1.hotelRev), g(act.hotelRev, yy.hotelRev)],
    ['Rooms ₹269.4 cr', null, 9.7], ['Food and beverage ₹116.4 cr', null, 6.4], ['Other hotel income ₹25.7 cr', null, 1.7],
    [`Hotel EBITDA ₹${r1(act.hotelEbitda)} cr`, g(act.hotelEbitda, q1.hotelEbitda), g(act.hotelEbitda, yy.hotelEbitda)],
    [`Office revenue ₹${r1(act.rentRev)} cr`, g(act.rentRev, q1.rentRev), g(act.rentRev, yy.rentRev)],
    [`Office EBITDA ₹${r1(act.rentEbitda)} cr`, g(act.rentEbitda, q1.rentEbitda), g(act.rentEbitda, yy.rentEbitda)],
  ],
  geos: [
    ['RevPAR, all hotels ₹8,702', g(8702, 8582), 7.2], ['Room rate (ADR) ₹13,546', g(13546, 13247), 11.3],
    ['RevPAR, Mumbai region ₹8,450', g(8450, 8539), 3.3], ['RevPAR, other cities ₹8,905', g(8905, 8616), 10.4],
    ['RevPAR, business hotels ₹9,083', null, 5.4], ['RevPAR, resorts ₹6,208 (monsoon quarter)', null, 33.8],
  ],
  kpis: [
    ['Occupancy, all hotels (%)', '64.2', '65', '−244 bp YoY (66.7%); Mumbai region 67.3% (74.0%), other cities 61.8% (60.9%)'],
    ['Occupancy, resorts (%)', '41.2', '51', '+853 bp YoY (32.6%); Westin Himalayas revenue up 50-55% (call)'],
    ['Offices let (%)', '91', '91', 'Rent run-rate ₹30 cr a month in Sep (₹29 cr in Jun); LOI for the rest of Bengaluru takes it to 95%'],
    ['Corporate costs (₹ cr, derived)', r1(act.corp).toFixed(1), r1(q1.corp).toFixed(1), 'Segment EBITDA less consolidated operating EBITDA'],
    ['Flats handed over (Koramangala Phase II)', '0 of 168', '1', 'Ready; RERA date Dec-2026; revenue (~₹615 cr) to be booked in Q3FY27'],
    ['One-off deferred-tax credit (₹ cr)', '112.5', '–', 'Moved to the 25.17% tax regime (from 34.94%); deferred tax remeasured at 1-Apr-2026'],
    ['Net debt (₹ cr)', '2,113', '2,041', '~₹1,400 cr funds assets not yet earning (CIGNUS II, Taj); cost of debt 7.47%'],
    ['Capex guidance FY27-29 (₹ cr)', '3,400-3,600', '~3,000', 'Two new Athiva hotels (Hyderabad, Pune); H1 capex and acquisitions ₹662 cr'],
    ['Pipeline (keys)', '2,036', '', 'Taj Delhi airport (~380 keys) now FY28; Varca (Goa) construction from Q4FY27, two years late'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Shwetank Singh, MD & CEO', 'If I had to sum up this quarter in one word, it would be "Readiness".', 'call'],
  ['Nitin Khanna, CFO', 'The margins were optically soft ... This has reversed in H1 as per our commitment.', 'call'],
  ['Shwetank Singh, MD & CEO, on the Taj at Delhi airport', 'We have unfortunately had a setback with the GRAP measures in Delhi.', 'call'],
  ['Shwetank Singh, MD & CEO, on the Taj and CIGNUS II in FY28', 'It should contribute minimum double-digits to our revenue growth.', 'call'],
  ['Nitin Khanna, CFO, on offices once CIGNUS II is fully let', 'My entire CRE portfolio will give us a rentals of top-line of INR 500 crores.', 'call'],
  ['Shwetank Singh, MD & CEO', 'None of the increase in CAPEX guidance is coming out of a cost increase.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. FY27E PAT and EPS exclude the ₹112.5 cr one-off tax credit.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh), chgEps = ne.map((v, i) => pc(v, oe[i]));
const resiE = [738.3 * (1 - 0.157253) * 0.30, 0, 0]; // flat EBITDA, FY27E only, unchanged
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'Core EBITDA, without flats (₹ cr)', old: old.ebitda.map((v, i) => v - resiE[i]), neu: F.ebitda.map((v, i) => v - resiE[i]), f: 'n0' },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Existing hotels revenue growth (%)', [8.5, 9, 8], [8.5, 9, 8]],
    ['Taj Delhi airport revenue (₹ cr)', [5, 140, 200], [0, 140, 200]],
    ['Hotel EBITDA margin (%)', [44.5, 44.5, 45.5], [44.8, 44.5, 45.5]],
    ['Office revenue (₹ cr)', [357, 402, 478], [362, 409, 476]],
    ['Capex (₹ cr)', [950, 925, 875], F.capex],
    ['Tax rate (% of PBT)', [32, 28, 27], [26, 25.5, 25.5]],
  ],
};

const P = V.sotp.parts, sm = V.blend.methods.find(m => m.key === 'sotp'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const ndOld = -FZ.forecast.dcf.sotp.parts[4].value, ndNew = -P[4].value, dayMove = pc(CLOSE, PREV_CLOSE);
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Core business on our path; resorts lift hotel margins, but the Taj slips to FY28 and capex rises. TP ₹${n0(V.tp)}, HOLD retained`,
  verdict: `In line where it matters: hotels and offices earned ₹${r1(act.coreEbitda).toFixed(1)} cr of EBITDA against our ₹${r1(est.coreEbitda).toFixed(1)} cr path; reported PAT (₹${r1(act.pat)} cr) is flattered by a one-off ₹112.5 cr tax credit. The lower tax rate lifts EPS ${sg(chgEps[0])} / ${sg(chgEps[1])} / ${sg(chgEps[2])} (FY27-29E), but higher capex adds ~₹${n0(ndNew - ndOld)} cr to net debt: target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${CLOSE.toFixed(2)} the upside is ${r1(upside).toFixed(1)}%: ${rating}.`,
  takeaways: [
    `Core revenue ₹${r1(act.core)} cr (+${r1(pc(act.core, yy.core))}% YoY), on our path and ${r1(pc(act.core, pl.core))}% above PL's estimate: hotels +8.2% (RevPAR +7.2%: room rate +11.3%, occupancy 64.2%, down 244 bp), offices +22% (91% let). Reported revenue fell ${Math.abs(Math.round(pc(act.rev, yy.rev)))}% YoY only because no flats were handed over (₹282 cr in Q2FY26).`,
    `Core EBITDA ₹${r1(act.coreEbitda)} cr (+${r1(pc(act.coreEbitda, yy.coreEbitda))}% YoY), margin ${r1(act.coreM)}%, on our path (PL 44.4%). Hotel margin ${r1(act.hotelM)}% (+110 bp YoY, ${Math.round((act.hotelM - est.hotelM) * 100)} bp above our path) as resorts filled (occupancy 41% vs 33%, RevPAR +34%); the Mumbai region is still weak (occupancy 67% vs 74%: Powai construction, Navi Mumbai rebranding).`,
    `Reported PAT ₹${r1(act.pat)} cr (+${Math.round(pc(act.pat, yy.pat))}%) includes a ₹112.5 cr one-off credit from moving to the 25.17% tax regime; before it, PAT was ₹${r1(act.patPre)} cr. Core PBT ₹${r1(act.corePbt)} cr was ${Math.abs(r1(pc(act.corePbt, est.corePbt)))}% below our path and 2-3% below PL and consensus (higher finance cost). The new tax rate is a lasting gain: our FY27-29E tax falls from 32% / 28% / 27% to 26% / 25.5% / 25.5%.`,
    `What changed: the Taj at Delhi airport (70 rooms in Q4FY27) slips to early FY28 on Delhi's GRAP construction curbs; capex guidance rises to ₹3,400-3,600 cr over FY27-29 (two new Athiva hotels that earn nothing before FY30); office rents run higher, but management's ₹500 cr portfolio total cuts our CIGNUS II rent. Method and multiples unchanged.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation called these "good hotels having an average year": growth from rates and new assets, occupancy stuck in the mid-60s, FY28 easy only if the builders leave Powai and foreign guests return. Q2 fits that script. Rates rose 11% while occupancy fell; resorts are healing (Westin Himalayas up 50-55%); the Mumbai region is not yet back, though the Powai porch has reopened and 20 of the ~100 airline-crew rooms a day lost to construction have returned. Management calls the Q3 business on the books "a very clear positive". We keep existing-hotel growth at 8.5% (H1: +8.4%) and lift the FY27E hotel margin by 30 bp to 44.8% (H1 margin +101 bp YoY).`,
    `Offices are doing better than we assumed today but worse tomorrow. The rent run-rate is ₹30 cr a month, ₹32 cr is guided by March, and an LOI fills Bengaluru: FY27E office revenue ₹362 cr (+₹5 cr), FY28E ₹409 cr (+₹7 cr). But the CFO puts the whole portfolio at about ₹500 cr a year once CIGNUS II is fully let, which leaves ~₹116 cr for the new tower, not the ~₹150 cr we had; we cut CIGNUS II rent to ₹25 / 60 cr in FY28-29E. The 168 Phase II flats are ready and should add ~₹615 cr of one-off revenue in Q3 (unchanged).`,
    `The cost of growth went up. Net debt is ₹2,113 cr (₹1,921 cr in March), ~₹1,400 cr of it in assets that earn nothing yet; capex guidance is ~₹500 cr higher; Varca (Goa) has slipped two years and the Taj one quarter. We now model ₹${n0(F.capex.reduce((s, v) => s + v, 0))} cr of capex over FY27-29 (was ₹2,750 cr), which adds ~₹${n0(ndNew - ndOld)} cr to net debt at Sep-28E and costs ~₹${Math.round((ndNew - ndOld) / sh)} a share: the new hotels open after our valuation year. The tax switch saves real cash from now on (book tax ~25.5%), but the ₹112.5 cr credit itself is an accounting entry and is not in our forecasts. FY28 growth now rests on two openings, the Taj and CIGNUS II, and one of them has already slipped.`,
  ],
  valuation: {
    rows: [
      ['Sum of the parts (primary)', 'Hotels and offices on Sep-28E EBITDA, less corporate costs, flat advances and net debt', Math.round(sm.value)],
      ['· Hotels', `${P[0].mult}x Sep-28E EBITDA ₹${n0(P[0].metric)} cr`, Math.round(P[0].perShare)],
      ['· Less: corporate costs', `${P[1].mult}x ₹${n0(-P[1].metric)} cr`, Math.round(P[1].perShare)],
      ['· Offices', `${P[2].mult}x Sep-28E EBITDA ₹${n0(P[2].metric)} cr (8.3% cap rate)`, Math.round(P[2].perShare)],
      ['· Less: flat advances already received', `₹${n0(-P[3].value)} cr`, Math.round(P[3].perShare)],
      ['· Less: net debt Sep-28E', `₹${n0(ndNew)} cr incl. leases (was ₹${n0(ndOld)} cr)`, Math.round(P[4].perShare)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the sum of the parts and its multiples (hotels ${P[0].mult}x Sep-28E EV/EBITDA, from Chalet's own history since 1-Apr-2023 and the hotel peers' move; offices ${P[2].mult}x): five weeks on, the quarter changed earnings and debt, not the evidence behind the multiples. Sep-28E hotel EBITDA is unchanged; higher capex lifts net debt. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(upside).toFixed(1)}% above the 5-Nov-2026 close of ₹${CLOSE.toFixed(2)} (${sg(dayMove)} on the day): ${rating}. PL Capital (BUY, ₹1,055) uses 18x on hotels but forecasts ${Math.round(pc(1372.6, F.ebitda[1]))}% more FY28E EBITDA than we do. From April 2022, the window of our other hotel reports, the initiation target was ₹785 (SELL); that choice is still open.`,
    scen: [['Bear', SC.bear.tp, '15.5x hotels, 10x offices: occupancy stays ~65%, new supply caps rates, the Taj and CIGNUS II open late'], ['Base', V.tp, `${P[0].mult}x hotels, ${P[2].mult}x offices, Sep-28E`], ['Bull', SC.bull.tp, '20.5x hotels, 14x offices: foreign guests return, occupancy above 70%, the Taj fills fast, CIGNUS II lets early']],
  },
  risks: [
    'Upside: foreign and MICE travel returns as West Asia calms; Mumbai occupancy goes back to the mid-70s now that Powai construction is ending.',
    'Upside: the Taj (~380 rooms) and CIGNUS II open on time and fill faster than our 20% / 50% letting; room rates keep rising ~10% a year.',
    'Downside: further Taj delay (GRAP curbs, approvals) or slow CIGNUS II leasing pushes FY28 growth out by a year.',
    'Downside: capex creep and acquisitions (₹3,400-3,600 cr guided, plus deals like Lakeview) raise debt before earnings; new supply in Mumbai and Hyderabad.',
    'Flats: Phase II handover slips past the Dec-2026 RERA date; the cost to complete is not disclosed.',
  ],
  estimates,
  keyFinNote: 'FY27E profit and EPS exclude the one-off ₹112.5 cr deferred-tax credit of Q2FY27; FY26 and FY27E include one-off flat sales (₹738 cr and ₹622 cr of revenue).',
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 results and investor presentation, the 5-Nov earnings call (quoted from the transcript filed later with the exchanges, which records the same call), PL Capital\'s 5-Nov result note, results-day news, and the 5-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; core rev est ${r1(est.core)} act ${r1(act.core)}; core EBITDA est ${r1(est.coreEbitda)} (${r1(est.coreM)}%) act ${r1(act.coreEbitda)} (${r1(act.coreM)}%); core PBT est ${r1(est.corePbt)} act ${r1(act.corePbt)}; PAT est ${r1(est.pat)} act pre-credit ${r1(act.patPre)}; EPS old ${oe.map(r1)} new ${ne.map(r1)}; net debt Sep-28E ${n0(ndOld)} -> ${n0(ndNew)}`);

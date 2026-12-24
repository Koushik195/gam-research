// Cyient Q2FY27 results update (dated 23-Oct-2026, the trading day after the 22-Oct-2026 results; board meeting and an evening
// earnings call on 22-Oct). Writes data/raw/CYIENT/research/updates/Q2FY27.json, read by public/update.html. New estimates,
// target and scenarios come from data/models/CYIENT.json; old estimates and the initiation's drivers from history.json and the
// frozen initiation model (public/frozen/CYIENT.json). Modelled on TCS.update-Q2FY27.js.
// Usage: node src/model.js CYIENT && node tools/authoring/CYIENT.update-Q2FY27.js && node src/model.js CYIENT
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CYIENT', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CYIENT.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'CYIENT.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-23';
if (M.meta.asOf !== DATE) throw new Error(`CYIENT model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (FZ.research.assumptions.asOf !== '2026-09-30') throw new Error('frozen initiation model expected');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 23-Oct-2026 close). The call was held on the evening of 22-Oct-2026; its transcript was filed with
// NSE on 28-Oct-2026, so quotes are cited to the call. Fetched with the GAM data-tool identity (src/http-identity.js).
const SRC = {
  ppt: { t: 'Cyient Q2FY27 investor presentation, filed with BSE/NSE 22-Oct-2026 (group, DET and semiconductor MIS figures)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=afe692c3-15dd-4e34-bfe4-0b12f4f4b67e.pdf' },
  call: { t: 'Cyient Q2FY27 earnings call, 22-Oct-2026 (evening; transcript filed with NSE 28-Oct-2026)', url: 'https://nsearchives.nseindia.com/corporate/CYIENT_28102026154030_28102026TranscriptFinalSigned.pdf' },
  dlmcall: { t: 'Cyient DLM Q2FY27 earnings call, 15-Oct-2026 (transcript filed with BSE 19-Oct-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=ac757419-7e8f-4498-bd10-a9ac141b588c.pdf' },
  dlmpr: { t: 'Cyient DLM Q2FY27 results release, as carried by CXOtoday (15-Oct-2026)', url: 'https://cxotoday.com/media-coverage/cyient-dlm-announces-q2-fy27-results/' },
  icici: { t: 'Business Today, ICICI Securities ER&D Q2FY27 preview (30-Sep-2026, 15:05 IST)', url: 'https://www.businesstoday.in/markets/trending-stocks/story/icici-securities-sees-recovery-in-erd-stocks-in-q2-tata-tech-netweb-iks-cyient-among-top-picks-558802-2026-09-30' },
  pl: { t: 'PL Capital, Cyient Q2FY27 result update (Accumulate, TP Rs1,310), 23-Oct-2026', url: 'https://www.plindia.com/pl-research/cyient-cyl-in-q2fy27-result-update-strong-performance-focus-on-consistency-accumulate/' },
  sahi: { t: 'Sahi, results report (23-Oct-2026, 05:53 IST)', url: 'https://www.sahi.com/news/cyient-reports-q2-consolidated-net-profit-of-120-crore-on-revenue-of-2-240-crore' },
  nse: { t: 'NSE bhavcopies 22-Oct and 23-Oct-2026 (closing prices of CYIENT and CYIENTDLM)', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261023_F_0000.csv.zip' },
  scr: { t: 'Screener.in quarterly results (consolidated) and price series', url: 'https://www.screener.in/company/CYIENT/consolidated/' },
};

// GAM's implied Q2FY27 estimate, from the initiation's stated path (frozen assumptions): organic DET US$161 mn (the bottom of the
// stated Q2-Q4 range of US$161-165.5 mn; FY27E US$652 mn) plus TAO's FY27E US$45 mn spread over the 208 days from the 4-Sep close
// (27 days in Q2), at Rs94.9/US$, EBITDA 16.6% organic and 19% TAO; DET EBIT = EBITDA less Q1's D&A ratio (Rs54.0 cr / Rs1,540 cr).
// Other segments: FY27E less Q1 actuals, spread evenly over Q2-Q4 (Cyient DLM revenue Rs1,560 - 374 cr at 10%; semiconductors
// US$76 - 17.9 mn and EBITDA -Rs50 - (-17.6) cr); others and eliminations a quarter of FY27E. Below EBITDA: FY27E less Q1 for D&A,
// finance cost and other income, a quarter of associates, then the FY27E tax-plus-minorities rate on the initiation's 10.47 cr shares.
const FA = FZ.research.assumptions, B0 = FA.segBuild, F0 = FZ.forecast.F, FX0 = B0.fx[0];
const q1a = { rev: 2075.7, ebitda: 277.9, dep: 76.7, int: 21.7, oi: 6.9, pat: 114.1, eps: 10.32, detUsd: 162.5, detRev: 1540.2, detEbit: 13.2, dlmRev: 374, semisUsd: 17.9, semisEbitda: -17.6 };
const est = { detOrgUsd: 161.0, taoUsd: B0.taoUsdM[0] * 27 / 208 };
est.detUsd = est.detOrgUsd + est.taoUsd;
const detOrgRev = est.detOrgUsd * FX0 / 10, taoRev = est.taoUsd * FX0 / 10;
est.detRev = detOrgRev + taoRev;
est.detEbitda = detOrgRev * B0.detOrganicMarginPct[0] / 100 + taoRev * B0.taoMarginPct[0] / 100;
est.detEbit = (est.detEbitda - est.detRev * 54.0 / q1a.detRev) / est.detRev * 100;
est.dlmRev = (B0.dlmRev[0] - q1a.dlmRev) / 3; est.dlmEbitda = est.dlmRev * B0.dlmMarginPct[0] / 100;
est.semisRev = (B0.semisUsdM[0] - q1a.semisUsd) / 3 * FX0 / 10; est.semisEbitda = (B0.semisEbitda[0] - q1a.semisEbitda) / 3;
est.rev = est.detRev + est.dlmRev + est.semisRev + (B0.othersRev[0] + B0.elimRev[0]) / 4;
est.ebitda = est.detEbitda + est.dlmEbitda + est.semisEbitda + B0.othersEbitda[0] / 4;
est.pbt = est.ebitda + B0.associates[0] / 4 - (F0.dep[0] - q1a.dep) / 3 - (F0.interest[0] - q1a.int) / 3 + (F0.otherIncome[0] - q1a.oi) / 3;
est.pat = est.pbt * (1 - FA.taxRate[0] / 100); est.eps = est.pat / F0.shares;
const act = { rev: 2235.0, ebitda: 312.3, pat: 121.4, eps: 11.54, detUsd: 174.2, detOrgUsd: 164.5, detEbit: 14.2 };
const ly = { rev: 1781.0, ebitda: 239.5, pat: 127.5, eps: 11.55, detUsd: 164.4, detOrgUsd: 164.4, detEbit: 12.2 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1a.rev, f: 'n0' },
    { k: 'DET revenue (US$ m)', a: act.detUsd, e: est.detUsd, c: 170, y: ly.detUsd, q: q1a.detUsd, f: 'n1', note: 'Consensus = ICICI Securities preview' },
    { k: 'DET organic revenue (US$ m)', a: act.detOrgUsd, e: est.detOrgUsd, c: 162.5 * 1.005, y: ly.detOrgUsd, q: q1a.detUsd, f: 'n1', note: 'Consensus = ICICI Securities: +0.5% organic' },
    { k: 'DET EBIT margin (%)', a: act.detEbit, e: est.detEbit, c: 12.5, y: ly.detEbit, q: q1a.detEbit, f: 'pct', bp: true, note: 'Consensus = ICICI Securities preview' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1a.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1a), f: 'pct', bp: true },
    { k: 'PAT, attributable (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1a.pat, f: 'n0', note: 'Incl. ~₹9.5 cr share of Cyient DLM\'s earn-out reversal' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1a.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: organic DET US$${est.detOrgUsd} mn plus TAO's first 27 days (US$${r1(est.taoUsd)} mn) at ₹${FX0}/US$, DET EBITDA ${r1(est.detEbitda / est.detRev * 100)}%; other segments FY27E less Q1, spread evenly. Company normalised (MIS) figures; Q1FY27 before ₹10 cr of post-tax M&A costs (reported PAT ₹104 cr, EPS ₹9.42); Q2 had no one-offs. Company EPS is on weighted shares (buyback completed in July); our estimate uses 10.47 cr. PL Capital's pre-results estimates were +4.7% cc QoQ and a 13.5% DET EBIT margin. A results-day report cited an unnamed PAT consensus of ₹154 cr, which equals DET's own PAT: not used.`,
  src: [SRC.ppt, SRC.call, SRC.icici, SRC.pl, SRC.sahi],
};

// Operating metrics: DET units in constant currency (company), group segments in rupees (company and Cyient DLM's own results).
const ops = {
  verticalsHead: 'DET units (US$, constant currency)', geosHead: 'Group segments (₹ revenue)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['Transportation & Mobility (US$75.8 m)', 4.5, 16.5], ['Networks & Infrastructure (US$52.8 m)', -0.3, -1.0], ['Strategic Units (US$35.3 m)', -1.5, -21.5],
    ['DET organic (US$164.5 m)', 1.6, 0.4], ['TAO Digital (US$9.6 m, September only)', null, null], ['DET total (US$174.2 m)', 7.5, 6.3]],
  geos: [['DET (₹1,664 cr)', 8.1, 15.7], ['DET organic (₹1,572 cr)', 2.1, 9.3], ['Cyient DLM (₹393 cr)', r1((393.1 / 374 - 1) * 100), 26.5],
    ['Semiconductors (₹185 cr, incl. Kinetic)', r1((184.7 / 169.7 - 1) * 100), r1((184.7 / 54.2 - 1) * 100)], ['Group revenue (₹2,235 cr)', 7.7, 25.5], ['Group EBITDA (₹312 cr)', r1((312.3 / 277.9 - 1) * 100), r1((312.3 / 239.5 - 1) * 100)]],
  kpis: [
    ['DET order intake (US$ m)', '158.4', '168', 'Highest-ever Q2, +20.8% YoY; excludes TAO and a EUR50 mn-a-year framework agreement'],
    ['DET EBITDA / EBIT margin (%)', '17.8 / 14.2', '16.7 / 13.2', 'EBIT +107 bp QoQ, +206 bp YoY: highest in ten quarters'],
    ['DET free cash flow (₹ cr)', '214', '114', '139% of PAT; DSO down three days'],
    ['DET net cash (₹ cr)', '(114)', '1,644', 'After the ₹720 cr buyback (July) and the US$120 mn TAO loan'],
    ['Semiconductors: revenue (US$ m) / EBITDA (₹ cr)', '19.3 / (17.8)', '17.9 / (17.6)', 'Kinetic US$11.9 mn; loss after minorities ₹45.2 cr (Q1 ₹34.2 cr)'],
    ['Cyient DLM: revenue (₹ cr) / EBITDA margin (%)', '393 / 8.7', '374 / 10.4', 'Order book ₹2,814 cr, book-to-bill 1.6x; FY27 margin guide 9-10%'],
    ['Group finance cost / other income (₹ cr)', '37.3 / 8.5', '21.7 / 6.9', 'One month of TAO debt; hedge and FX losses ₹17.5 cr'],
    ['Group borrowings incl. leases (₹ cr)', '2,759', '1,110', 'TAO loan and US$20 mn of semiconductor debt'],
    ['DET headcount (ex TAO) / LTM attrition', '14,151 / 14.6%', '14,175 / 14.4%', 'Group ~19,500 with ~3,000 from TAO'],
    ['Top 5 / top 10 clients (% of DET ex TAO)', '32.8 / 45.5', '35.1 / 48.2', 'CEO: an aberration of the quarter'],
    ['Interim dividend (₹/share)', '12', '', 'Declared 22-Oct-2026'],
  ],
  src: [SRC.ppt, SRC.call, SRC.dlmpr, SRC.dlmcall],
};

const quotes = [
  ['Krishna Bodanapu, Executive Vice-Chairman & MD', 'The EBIT loss this quarter reflects entirely our investment in product R&D. Excluding this investment, the core business is generating money at an EBIT level and is self-sustaining.', 'call'],
  ['Krishna Bodanapu, Executive Vice-Chairman & MD', 'The breakeven timeline remains intact. We will breakeven somewhere in FY2028. We just might be deferred a little bit.', 'call'],
  ['Shrinivas Kulkarni, CFO', 'We are very confident of being able to retain the margins at the current levels and as we grow through the year despite the wage hike.', 'call'],
  ['Shrinivas Kulkarni, CFO', 'My sense is for the next 12 months I think they could be closer to $100 to $110 million, but this is just a very rough order of magnitude estimate at this point in time.', 'call'],
  ['Sukamal Banerjee, CEO', 'We remain confident about growth in H2 and that confidence is what we expressed in our commentary.', 'call'],
  ['Rajendra Velagapudi, CEO, Cyient DLM', 'For FY28 onwards it will be there double digit, and for this year I said it will be 9 to 10 here.', 'dlmcall'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json; drivers from the frozen model), new = this build. EPS on the model share
// count. Services EPS = consolidated EPS less Cyient's share of Cyient DLM profit and the attributable semiconductor result.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh), NS = AS.segBuild;
const svcEps = (A, eps) => { const T = A.taxBuild; return eps.map((e, i) => e - T.dlmPbt[i] * (1 - T.dlmEtr / 100) * (1 - T.dlmMinorityPct / 100) / 10.4726 - (T.semisPbt[i] + T.semisMi[i]) / 10.4726); };
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT, attributable (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
    { k: 'Services EPS (₹, ex DLM and chips)', old: svcEps(FA, F0.eps), neu: svcEps(AS, F.eps), f: 'n1' },
  ],
  drivers: [
    ['Organic DET revenue (US$ m)', B0.detOrganicUsdM, NS.detOrganicUsdM],
    ['TAO Digital revenue (US$ m)', B0.taoUsdM, NS.taoUsdM],
    ['INR/US$', B0.fx, NS.fx],
    ['DET organic EBITDA margin (%)', B0.detOrganicMarginPct, NS.detOrganicMarginPct],
    ['Cyient DLM EBITDA margin (%)', B0.dlmMarginPct, NS.dlmMarginPct],
    ['Semiconductor EBITDA (₹ cr)', B0.semisEbitda.map(Math.round), NS.semisEbitda],
    ['Finance cost (₹ cr)', FA.interest, AS.interest],
  ],
};

// Valuation: the initiation's sum of the parts (services 15x; Cyient DLM stake at market less 20%; semiconductors at minus the
// present value of losses to FY29E), carried as a composite P/E on consolidated Sep-28E EPS. Components recomputed as revise.js did.
const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const T = AS.taxBuild, sep = a => (a[1] + a[2]) / 2, DLMPX = 753.5, SH = 10.4726;
const dlmEpsN = [0, 1, 2].map(i => T.dlmPbt[i] * (1 - T.dlmEtr / 100) * (1 - T.dlmMinorityPct / 100) / SH), semisEpsN = [0, 1, 2].map(i => (T.semisPbt[i] + T.semisMi[i]) / SH);
const svcE = sep(F.eps) - sep(dlmEpsN) - sep(semisEpsN), svcV = 15 * svcE, dlmV = 0.5211 * 7.934 * DLMPX * 0.8 / SH;
const semisV = Math.min(0.5 * semisEpsN[1] / Math.pow(1.125, 0.33) + semisEpsN[2] / 1.125, 0);
const svcOld = sep(svcEps(FA, F0.eps));
const up = r1(V.upside), rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const chg = i => r1((ne[i] / oe[i] - 1) * 100), fmtC = x => (x >= 0 ? '+' : '−') + Math.abs(x).toFixed(1);
const out = {
  symbol: 'CYIENT', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-22', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'DET beats on growth and margin; Cyient DLM and chip losses absorb it. Target ₹1,410; HOLD after the rally',
  verdict: `A beat where the value sits: DET grew 1.6% QoQ organically (cc) at a 14.2% EBIT margin, against our flat path and ~13%. But Cyient DLM's margin fell to 8.7%, chip losses widened and finance costs rose, so FY27-29E EPS moves ${fmtC(chg(0))}% / ${fmtC(chg(1))}% / ${fmtC(chg(2))}%. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); after a ${Math.round((M.price.last / prev.price - 1) * 100)}% rise since our initiation, the stock offers ${up}% upside: HOLD (was BUY).`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+25.5% YoY, +7.7% QoQ), ${r1((act.rev / est.rev - 1) * 100)}% above our path: TAO's first month brought US$9.6 mn (our ~US$${r1(est.taoUsd)} mn) and organic DET US$164.5 mn (our US$161 mn; ICICI Securities ~US$163 mn). Transportation & Mobility +4.5% QoQ cc; Networks -0.3%, Strategic Units -1.5%. Record Q2 order intake US$158.4 mn (+21% YoY).`,
    `DET EBITDA margin 17.8% (EBIT 14.2%, a ten-quarter high) vs our ${r1(est.detEbitda / est.detRev * 100)}% and ICICI's 12.5% EBIT; group EBITDA ₹312 cr (14.0%), ${Math.round((act.ebitda / est.ebitda - 1) * 100)}% above our path. The other units missed: semiconductor EBITDA −₹17.8 cr (our −₹${r1(-est.semisEbitda)} cr) and Cyient DLM 8.7% (our 10%).`,
    `PAT ₹121 cr (EPS ₹11.54) was ${Math.round((act.pat / est.pat - 1) * 100)}% above our ₹${n0(est.pat)} cr, but ~₹9.5 cr was Cyient's share of a one-off DLM earn-out reversal. Finance cost (₹37 cr, one month of TAO debt) and the chip unit's loss after minorities (₹45 cr) ran above our path.`,
    `What changed: organic DET US$ +1.5%, TAO +27% in FY27E, DET organic margins +20-50 bp; DLM margin −70 bp in FY27E, chip EBITDA −₹12-20 cr a year, finance cost +₹35-45 cr. The services multiple stays at 15x; the DLM stake is marked to its 23-Oct price (−₹51 a share).`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was a slow DET recovery, two acquisitions (Kinetic, TAO) adding growth, Cyient DLM compounding and chip losses narrowing toward breakeven in FY28. Q2 was better than that on DET: organic growth came back a quarter early (the war-related pauses reversed "much quicker" than the CEO expected), margins reached 14.2% EBIT before the H2 wage hikes, and TAO is larger and more profitable than we assumed. It was worse on the other two: DLM is spending on sales and capability (margin 8.7%, FY27 guide 9-10%), and the chip unit faces tight foundry supply and higher wafer and memory costs.',
    `Estimates: revenue rises ${r1((F.sales[2] / old.sales[2] - 1) * 100)}-${r1((F.sales[0] / old.sales[0] - 1) * 100)}% a year (DET, TAO, DLM revenue, a weaker rupee) and EBITDA ${r1((F.ebitda[0] / old.ebitda[0] - 1) * 100)}% in FY27E, but EPS barely moves: finance cost is higher (borrowings ₹2,759 cr at Sep-2026 against the ₹2,070 cr we had for Mar-27E), chip losses below EBITDA are larger (interest and other items ~₹25 cr in H1) and get no tax credit, so tax plus minorities rises to ${r1(AS.taxRate[0])}% of FY27E PBT (was ${r1(FA.taxRate[0])}%). We stay below management on DET margins (we assume ~17.2% organic EBITDA in H2, not the current level) and on DLM's H2 growth (+27%, not "above 30%").`,
    `Rating: services EPS for Sep-28E rises to ₹${r1(svcE)} (was ₹${r1(svcOld)}): better DET and TAO, plus larger chip losses carved out of it and valued separately. The Cyient DLM stake falls to ₹${Math.round(dlmV)} a share (was ₹289) as DLM's share fell 27% in the two sessions after its 15-Oct results (₹1,030 to ₹747) and closed on 23-Oct 18% below our 30-Sep mark of ₹914.1. Net, the target rises ${r1((V.tp / prev.tp - 1) * 100)}%, less than the share price (+${r1((M.price.last / prev.price - 1) * 100)}%), so the upside is now ${up}%, ${r1(15 - up)} pt below the BUY line. HOLD on price, not on a weaker view of DET.`,
  ],
  valuation: {
    rows: [
      ['SOTP (primary)', `${pe.mult}x consolidated Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['  Services', `15x Sep-28E services EPS ₹${r1(svcE)}`, Math.round(svcV)],
      ['  Cyient DLM stake', `52.11% at ₹753.50 (23-Oct close) less 20%`, Math.round(dlmV)],
      ['  Semiconductors', 'Minus PV of losses to FY29E', Math.round(semisV)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method (a sum of the parts, as 7 of the 8 brokers that disclose one do) and the services multiple (15x Sep-28E services EPS, from Cyient's own forward-P/E median since 2021 and the IT sector's de-rating), and roll nothing forward. The DLM stake is marked to market, as the method says (at the 30-Sep mark of ₹914.1 the target would be ₹${n0(Math.round((svcV + dlmV * 914.1 / DLMPX + semisV) / 10) * 10)}, a BUY). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${up}% above the 23-Oct-2026 close of ₹${n0(M.price.last)}. The stock closed at ₹1,143.70 on 22-Oct before the results and rose 7.8% on 23-Oct. PL Capital raised its target to ₹1,310 (Accumulate).`,
    scen: [['Bear', SC.bear.tp, '10x services: aviation slows with oil and the war, DET margins slip, chip losses run into FY29'], ['Base', V.tp, '15x services + DLM + chips'], ['Bull', SC.bull.tp, '20x services: DET and TAO keep compounding, DLM back to double-digit margins, chips break even in FY28']],
  },
  risks: [
    `Upside risk to HOLD: DET organic growth and margins hold through the H2 wage hikes and the EUR50 mn framework deal ramps; a target of ₹${n0(Math.ceil(M.price.last * 1.15 / 10) * 10)} (+₹${n0(Math.ceil(M.price.last * 1.15 / 10) * 10 - V.tp)}) would be a BUY at this price.`,
    'Semiconductors: foundry and memory shortages delay growth and the FY28 breakeven; losses after minorities already ran ₹79 cr in H1.',
    'Cyient DLM: margins stay near 9% while it invests; each 10% move in its share price changes our target by ~₹24.',
    'Aviation and energy: the West Asia war and oil prices could slow commercial aerospace (the CEO\'s own scenario); Strategic Units still shrinking.',
    'Balance sheet: borrowings ₹2,759 cr, the TAO earn-out (up to US$88 mn) and hedge losses (book ~US$70 mn at ₹95.6) weigh on other income and finance cost.',
  ],
  estimates,
  keyFinNote: 'PAT attributable to shareholders (after Cyient DLM minorities); EPS per post-buyback share (10.47 cr); FY27E DPS includes the ₹720 cr buyback.',
  asOfNote: 'Written with information public by the close on 23-Oct-2026: the 22-Oct-2026 results, investor presentation and evening earnings call, Cyient DLM\'s 15-Oct-2026 results and call, results-day news, ICICI Securities\' 30-Sep-2026 preview, PL Capital\'s 23-Oct-2026 note, and the 22-23 Oct NSE closing prices (bhavcopy).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`CYIENT Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${act.ebitda}/${act.pat}/${act.eps}; DET est ${r1(est.detUsd)} US$m EBIT ${r1(est.detEbit)}%; SOTP ${Math.round(svcV)} + ${Math.round(dlmV)} + ${r1(semisV)} = ${Math.round(svcV + dlmV + semisV)} vs pe ${Math.round(pe.value)}; EPS chg ${[0, 1, 2].map(chg)}; svc ${r1(svcOld)} -> ${r1(svcE)}`);

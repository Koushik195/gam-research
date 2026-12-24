// CONCORDBIO Q2FY27 results update (dated 28-Oct-2026, the trading day after the results declared on 27-Oct-2026 at 19:11 IST).
// Writes data/raw/CONCORDBIO/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/CONCORDBIO.json; old estimates, drivers and the initiation's FY27E other income, depreciation and
// interest come from the frozen initiation model (public/frozen/CONCORDBIO.json; history.json events[0] for the rating).
// Per-share figures are on the 10.46 cr shares that traded on 28-Oct-2026: shareholders had approved the 1:1 bonus but it had
// not taken effect, so CONCORDBIO.patch.js still undoes Screener's bonus restatement, as at initiation.
// Usage: node src/model.js CONCORDBIO && node tools/authoring/CONCORDBIO.update-Q2FY27.js && node src/model.js CONCORDBIO
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CONCORDBIO', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CONCORDBIO.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'CONCORDBIO.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-28';
if (M.meta.asOf !== DATE) throw new Error(`CONCORDBIO model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, FI = FZ.forecast.F, IA = FZ.research.assumptions;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);
const sg = v => (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(1);
// Closing price on 28-Oct-2026 (NSE bhavcopy, ClsPric). No exchange close for this date is on file in data/market/closes, so the
// engine falls back to Screener's weekly point (23-Oct-2026); the actual close is used here. Previous close (27-Oct) for the reaction.
const PX = 1268.5, PX0 = 1375.3;

// Sources (all public by the close on 28-Oct-2026).
const SRC = {
  deck: { t: 'Concord Biotech, investor presentation on the unaudited Q2 and H1FY27 results, filed with NSE and BSE on 27-Oct-2026 (P&L p.10, revenue lines p.7, geographies p.8, balance sheet p.11, cash flow p.12)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=118d1eac-e193-46cb-ae1b-a1caa31993e0.pdf' },
  call: { t: 'Concord Biotech Q2 and H1FY27 earnings call, 28-Oct-2026 (hosted by Choice Institutional Equities; recording filed with the exchanges the same day, transcript filed later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=ea74d0f1-395f-4d3a-ad8e-4d0cfb5182d6.pdf' },
  sov: { t: 'Sovrenn results page: consolidated results declared 27-Oct-2026 at 19:11 IST; EPS as reported', url: 'https://www.sovrenn.com/financial-results/concord-biotech' },
  scr: { t: 'Screener.in consolidated quarterly results (profit attributable to owners, "Profit for EPS")', url: 'https://www.screener.in/company/CONCORDBIO/consolidated/' },
  nse: { t: 'NSE equity bhavcopy, 27 and 28-Oct-2026 (closing prices)', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261028_F_0000.csv.zip' },
};

// Reported (deck p.7, 8, 10; EPS as reported, on total PAT over 10.46 cr pre-bonus shares). EBITDA is before other income (company
// and Screener basis). Other income includes the share of the Japan JV's profit or loss, as Screener and the engine treat it.
// PAT is as reported (total profit, before Stellon's loss is split between owners and minorities); patOwn = profit to owners.
const q2fy26 = { api: 191.8, f: 55.3, rev: 247.1, gp: 198.0, ebitda: 88.5, oi: 13.4 + 2.3, dep: 18.4, int: 0.1, pbt: 85.7, tax: 22.6, pat: 63.1, eps: 6.03, dom: 126.0, exp: 121.1 };
const act = { api: 250.2, f: 58.9, rev: 309.1, gp: 235.5, ebitda: 104.4, oi: 10.2 - 0.7, dep: 18.4, int: 0.0, pbt: 95.5, tax: 25.9, pat: 69.6, eps: 6.65, dom: 178.7, exp: 130.4, patOwn: 70.7 };
const h1 = { api: 469.1, f: 97.5, rev: 566.6, gp: 438.7, ebitda: 186.8, oi: 23.0 + 0.6, dep: 36.5, int: 0.1, pbt: 173.8, tax: 46.6, pat: 127.3, dom: 314.6, exp: 252.0 };
const h1p = { api: 345.6, f: 105.5, rev: 451.1, ebitda: 149.9, pat: 107.0, dom: 246.9, exp: 204.1 };
const q1 = Object.fromEntries(Object.keys(h1).map(k => [k, r1(h1[k] - act[k])])); q1.eps = 5.52;

// GAM's Q2 estimate = the path the initiation implied once Q1 was known: each line's FY27E revenue (FY26 base x initiation growth)
// less Q1, spread over Q2-Q4 in proportion to Q2-Q4FY26 and applied to Q2FY26; EBITDA margin = (FY27E EBITDA less Q1) / (FY27E
// revenue less Q1); other income, depreciation and interest = FY27E less Q1, a third each; tax at the initiation's 25.2%.
const B = IA.businessLines.base, G0 = IA.businessLines.growth;
const fy27 = { api: B.api * (1 + G0.api[0] / 100), f: B.formulations * (1 + G0.formulations[0] / 100) };
const g = { api: (fy27.api - q1.api) / (B.api - (h1p.api - q2fy26.api)), f: (fy27.f - q1.f) / (B.formulations - (h1p.f - q2fy26.f)) };
const est = { api: q2fy26.api * g.api, f: q2fy26.f * g.f };
est.rev = est.api + est.f; est.ebitda = est.rev * (FI.ebitda[0] - q1.ebitda) / (FI.sales[0] - q1.rev);
est.oi = (FI.otherIncome[0] - q1.oi) / 3; est.dep = (FI.dep[0] - q1.dep) / 3; est.int = (FI.interest[0] - q1.int) / 3;
est.pbt = est.ebitda + est.oi - est.dep - est.int; est.pat = est.pbt * (1 - IA.taxRate[0] / 100); est.eps = est.pat / F.shares;
const mg = o => o.ebitda / o.rev * 100, gm = o => o.gp / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'APIs (₹ cr)', a: act.api, e: est.api, c: null, y: q2fy26.api, q: q1.api, f: 'n0' },
    { k: 'Formulations (₹ cr)', a: act.f, e: est.f, c: null, y: q2fy26.f, q: q1.f, f: 'n0' },
    { k: 'Gross margin (%)', a: gm(act), e: null, c: null, y: gm(q2fy26), q: gm(q1), f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income incl. JV share (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n1' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, reported (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n1' },
    { k: 'EPS, reported (₹, pre-bonus)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the path the initiation implied after Q1: each line's FY27E revenue less Q1, spread over Q2-Q4 in proportion to Q2-Q4FY26 (APIs ${sg((g.api - 1) * 100)}%, formulations ${sg((g.f - 1) * 100)}% YoY); EBITDA margin ${r1(mg(est))}% (FY27E less Q1); FY27E other income, depreciation and interest less Q1, a third each; tax 25.2%. We did not model gross margin. No pre-results consensus or broker preview was found for this thinly covered stock. Other income includes the Japan JV share (Q2: a ₹0.7 cr loss). PAT to owners ₹${act.patOwn} cr adds back the 25% minority share of Stellon Biotech's loss (Screener). EPS as reported, on the 10.46 cr shares before the 1:1 bonus.`,
  src: [SRC.deck, SRC.sov, SRC.scr],
};

const ops = {
  verticalsHead: 'Revenue lines and P&L (₹ cr)', geosHead: 'Geography and half-year (₹ cr)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    [`APIs (₹${act.api} cr)`, pc(act.api, q1.api), pc(act.api, q2fy26.api)],
    [`Formulations (₹${act.f} cr)`, pc(act.f, q1.f), pc(act.f, q2fy26.f)],
    [`Revenue (₹${act.rev} cr)`, pc(act.rev, q1.rev), pc(act.rev, q2fy26.rev)],
    [`Gross profit (₹${act.gp} cr)`, pc(act.gp, q1.gp), pc(act.gp, q2fy26.gp)],
    [`EBITDA before other income (₹${act.ebitda} cr)`, pc(act.ebitda, q1.ebitda), pc(act.ebitda, q2fy26.ebitda)],
    [`PAT, reported (₹${act.pat} cr)`, pc(act.pat, q1.pat), pc(act.pat, q2fy26.pat)],
  ],
  geos: [
    [`Domestic (₹${act.dom} cr)`, pc(act.dom, q1.dom), pc(act.dom, q2fy26.dom)],
    [`Exports (₹${act.exp} cr)`, pc(act.exp, q1.exp), pc(act.exp, q2fy26.exp)],
    [`H1 APIs (₹${h1.api} cr)`, null, pc(h1.api, h1p.api)],
    [`H1 formulations (₹${h1.f} cr)`, null, pc(h1.f, h1p.f)],
    [`H1 revenue (₹${h1.rev} cr)`, null, pc(h1.rev, h1p.rev)],
    [`H1 EBITDA (₹${h1.ebitda} cr, ${r1(mg(h1)).toFixed(1)}%)`, null, pc(h1.ebitda, h1p.ebitda)],
    [`H1 PAT, reported (₹${h1.pat} cr)`, null, pc(h1.pat, h1p.pat)],
  ],
  kpis: [
    ['Gross margin (%)', r1(gm(act)).toFixed(1), r1(gm(q1)).toFixed(1), `Q2FY26 ${r1(gm(q2fy26))}%: dearer raw materials (mainly solvents) and API product mix; H1 77.4% (79.1%)`],
    ['EBITDA margin excl. injectables and Stellon (%)', '37.1', '–', `Reported ${r1(mg(act))}%; H1 37.8% vs reported ${r1(mg(h1)).toFixed(1)}%: the new plant and the US front end cost 3-5 points`],
    ['Domestic / export share of revenue (%)', `${Math.round(act.dom / act.rev * 100)} / ${Math.round(act.exp / act.rev * 100)}`, `${Math.round(q1.dom / q1.rev * 100)} / ${Math.round(q1.exp / q1.rev * 100)}`, 'Q2FY26 51 / 49: customers increasingly buy through Indian subsidiaries that then export'],
    ['Utilisation: Unit I / Unit III APIs (%)', '75 / 55', '80 / 55', 'Dholka / Limbasi fermentation; Limbasi has the room to grow'],
    ['Utilisation: Unit II formulations / Unit IV injectables (%)', '21 / 5', '25 / 5', 'Injectables: customers have audited the plant; contracts expected in H2'],
    ['Cash and current investments (₹ cr)', '446', '416 (Mar-26)', 'No borrowings; another ₹96 cr of non-current investments (incl. Palvella shares)'],
    ['H1 operating cash flow (₹ cr)', '168', '151 (H1FY26)', 'Inventory ₹398 cr (Mar-26 ₹326 cr), receivables ₹413 cr (₹460 cr); CWIP ₹112 cr (₹78 cr)'],
    ['Tax rate (%)', r1(act.tax / act.pbt * 100).toFixed(1), r1(q1.tax / q1.pbt * 100).toFixed(1), 'H1 26.8%; management expects 24-25% from here'],
    ['Regulatory and launches (H1)', '2 ANDAs', '–', 'Tofacitinib and MMF oral suspension approved; USFDA inspection of Unit II closed with one minor procedural observation; ANVISA approval for Unit III; fidaxomicin US DMF filed'],
  ],
  src: [SRC.deck, SRC.call],
};

const quotes = [
  ['Ankur Vaid, Joint MD & CEO', 'We have a fair amount of visibility also on our Quarter 3 numbers. And I would say that we would continue to kind of consider the growth for this financial year slightly better than our historical growth of 18%.'],
  ['Ankur Vaid, Joint MD & CEO', 'We believe these pressures are temporary in nature and have impacted our quarterly performance. However, on a full-year basis, we expect to recover the margin impact ...'],
  ['Ankur Vaid, Joint MD & CEO', 'When it comes to raw material pricing, it is quite challenging, I would say, to pass on some of the costs that we have incurred to the customers.'],
  ['Ankur Vaid, Joint MD & CEO', 'The relatively modest growth in overall formulation revenue was primarily attributable to a shift in the procurement strategies across emerging markets, with certain customers increasingly opting to procure API instead of finished formulations ...'],
  ['Ankur Vaid, Joint MD & CEO', 'We should start seeing meaningful contributions coming from Stellon in the second half of the year.'],
  ['Ankur Vaid, Joint MD & CEO', 'Many of the customers have taken the first step, which is in terms of auditing our facilities ... we are quite optimistic that ... in H2 we should see some of these contracts materializing.'],
  ['Ankur Vaid, Joint MD & CEO', 'Once that does take place, we should be moving from the 33-34% to 38-39%.'],
].map(([who, text]) => ({ who, text, src: 'Q2FY27 earnings call, 28-Oct-2026' }));

// Change in estimates: old = the frozen initiation model (= history.json events[0], unrounded), new = this build. Both on the
// same 10.46 cr pre-bonus shares, so the EPS change is like for like.
const epsChg = i => r1((F.eps[i] / FI.eps[i] - 1) * 100);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: FI.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: FI.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: FI.ebitda.map((v, i) => v / FI.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: FI.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹, pre-bonus)', old: FI.eps, neu: F.eps, f: 'n1' },
  ],
  drivers: [
    ['API growth (%)', IA.businessLines.growth.api, A.businessLines.growth.api],
    ['Formulations growth (%)', IA.businessLines.growth.formulations, A.businessLines.growth.formulations],
    ['EBITDA margin (%)', IA.ebitdaMargin, A.ebitdaMargin],
    ['Other income (₹ cr)', IA.otherIncome, A.otherIncome],
    ['Tax rate (%)', IA.taxRate, A.taxRate],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = (V.tp / PX - 1) * 100, exDip = Math.round(47.5 * pe.metric / 10) * 10;
const vs = k => sg(pc(act[k], est[k]));
const out = {
  symbol: 'CONCORDBIO', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price: PX, priceDate: DATE,
  rating: up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `APIs +30% carry a 25% quarter; raw materials take 4 points of gross margin. Estimates trimmed, target ₹${n0(V.tp)}, BUY retained`,
  verdict: `Revenue ${vs('rev')}% above our path on APIs, EBITDA and PAT in line (${vs('ebitda')}% / ${vs('pat')}%): the lower margin (${r1(mg(act))}% vs our ${r1(mg(est))}%) absorbed the extra sales. We raise FY27E revenue and cut margins: EPS moves ${sg(epsChg(0))}% / ${sg(epsChg(1))}% / ${sg(epsChg(2))}% for FY27-29E and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹1,268.50 the stock offers ${Math.round(up)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${act.rev} cr (+${pc(act.rev, q2fy26.rev)}% YoY, +${pc(act.rev, q1.rev)}% QoQ), ${vs('rev')}% vs our ₹${r1(est.rev)} cr. APIs ₹${act.api} cr (+${pc(act.api, q2fy26.api)}% YoY; our ₹${n0(est.api)} cr): every category grew, oncology nearly doubled, anti-infectives and antifungals grew fastest. Formulations ₹${act.f} cr (+${pc(act.f, q2fy26.f)}%; our ₹${r1(est.f)} cr) as emerging-market customers buy the API instead and US business moves to Stellon. Domestic +${pc(act.dom, q2fy26.dom)}%, exports +${pc(act.exp, q2fy26.exp)}%.`,
    `EBITDA ₹${act.ebitda} cr (+${pc(act.ebitda, q2fy26.ebitda)}% YoY), in line with our ₹${r1(est.ebitda)} cr, but the margin was ${r1(mg(act))}% (our ${r1(mg(est))}%, Q2FY26 ${r1(mg(q2fy26))}%): gross margin fell 400 bp YoY to ${r1(gm(act))}% on dearer solvents and API mix, and power and fuel cost more. Excluding the injectable plant and Stellon, 37.1%. PAT ₹${act.pat} cr (+${pc(act.pat, q2fy26.pat)}% YoY) was ${Math.abs(pc(act.pat, est.pat))}% below our ₹${r1(est.pat)} cr; tax ${r1(act.tax / act.pbt * 100)}%.`,
    'Guidance: FY27 growth "slightly better than" the historical 18% with "a fair amount of visibility" on Q3 (H1 +25.6%); margins back to 38-40% "over the next few years" as Stellon (from H2) and the injectable plant (5% utilised; contracts expected in H2) ramp up; input costs will not be passed on. Unit II passed its USFDA inspection with one minor procedural observation; two ANDAs approved; Inspira dermatology launched.',
    `Shareholders approved the 1:1 bonus; it had not taken effect on 28-Oct, so every per-share figure here is on the 10.46 cr pre-bonus shares (target ₹${n0(V.tp / 2)} after the bonus). Cash and current investments ₹446 cr, no debt; H1 operating cash flow ₹168 cr (₹151 cr).`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the revenue half of our initiation thesis, that FY26 was a timing shock on a sound franchise: H1 revenue grew 25.6% and APIs 35.7%, every category and geography grew, and newer molecules (Nystatin, mupirocin, fidaxomicin, romidepsin) are adding customers. The margin half is weaker than we assumed. Gross margin lost 400 bp to solvents and product mix, Concord will not pass the costs on, and the two growth projects still cost ~4 points of margin: the injectable plant runs at 5% with its first contracts still being negotiated, and Stellon has only begun to sell. Formulations shrank 8% in H1 as emerging-market customers switched to buying the API.',
    `We raise FY27E revenue growth to 18.5% (from 16.8%): APIs +23% (from 20%), formulations +2% (from 5%). That needs H2 revenue +13% YoY against H1's +26%, because part of H1 is FY26 business that customers had postponed. FY27E EBITDA margin falls to 34.4% (from 36%), which still needs 35.6% in H2 (H1 33.0%); FY28-29E fall to 37% / 38% (from 38% / 38.5%), as management now puts 38-40% "over the next few years" rather than in FY28. Tax rises to 25.8% in FY27E (H1 26.8%) and other income dips with the lower cash path. Net: EPS ${sg(epsChg(0))}% in FY27E, ${sg(epsChg(1))}% in FY28E and ${sg(epsChg(2))}% in FY29E.`,
    'What we do not model: injectable contracts beyond our formulation growth (management targets ~₹300 cr of injectable revenue in 3-4 years), CDMO beyond the one commercial project (~US$2 m a year), the Inspira dermatology division (₹400-500 cr is "at least four to five years" away, CEO) and commercial Nystatin supplies to US customers that have qualified Concord. Capex stays at ₹100 / 90 / 110 cr (management mentioned ₹100-120 cr a year). Watch items: solvent and fuel prices, the timing of the injectable contracts, and whether Q3 growth holds up as management expects.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
      ['P/E sensitivity', '47.5x: the median without the 52 weeks priced on FY26 EPS', exDip],
    ],
    text: `We keep the method and the multiple: ${pe.mult}x Sep-28E EPS (Concord's 54.9x median one-year-forward P/E since 1-Jan-2024 times the pharma sector factor of 1.107, set at initiation). The quarter changes earnings, not the evidence behind the multiple, and four weeks on we roll nothing forward. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 28-Oct-2026 close of ₹1,268.50: BUY. The stock fell ${Math.abs(pc(PX, PX0))}% on 28-Oct (₹1,375.30 to ₹1,268.50, NSE) and is ${Math.abs(pc(PX, prev.price))}% below our 30-Sep initiation price, at ${Math.round(PX / F.eps[1])}x FY28E EPS. The multiple is the weak point: the DCF gives ₹${n0(dcf.value)}, and the median without the months priced on FY26's depressed EPS (47.5x) gives ₹${n0(exDip)}, still ${Math.round((exDip / PX - 1) * 100)}% upside. Per-share figures are before the 1:1 bonus: once it takes effect, the target is ₹${n0(V.tp / 2)} a share.`,
    scen: [['Bear', SC.bear.tp, '45.5x: customers stagger orders again, input costs stay high, injectables stay sub-scale; growth ~7 points slower, margin ~3.5 points lower'], ['Base', V.tp, `${pe.mult}x Sep-28E`], ['Bull', SC.bull.tp, '73x: injectable and CDMO contracts convert, tenders return; growth ~5 points faster, margin ~2 points higher']],
  },
  risks: [
    'Upside: injectable contracts with large customers sign in H2 and Stellon ramps faster, closing the ~4-point margin gap sooner.',
    'Upside: solvent and fuel prices ease, bringing gross margin back towards 79-80%; commercial Nystatin supplies to qualified US customers begin.',
    'Downside: input costs stay high and are not passed on; gross margin stays near 76%.',
    'Downside: H1 included FY26 orders that customers had postponed; order timing can stall again, as in FY26 (revenue −12%).',
    'Downside: formulations keep shrinking as customers buy API; the injectable plant and Stellon cost margin for longer. Our 61x multiple sits far above the DCF.',
  ],
  estimates,
  keyFinNote: 'Per-share figures are on the 10.46 cr shares in issue before the 1:1 bonus (halve them once it takes effect). Historical PAT and EPS are attributable to owners (25% of Stellon Biotech belongs to minorities); the forecasts carry no minority line.',
  asOfNote: 'Written with information public by the close on 28-Oct-2026: the results and investor presentation filed on 27-Oct-2026 (after market hours), the earnings call held on 28-Oct-2026, results-day data (Sovrenn, Screener.in) and the 28-Oct closing price (NSE bhavcopy).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`CONCORDBIO Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate} (engine ${M.price.last} on ${M.price.lastDate}), upside ${out.upside}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} (${r1(mg(est))}%) PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${act.ebitda}/${act.pat}/${act.eps}; EPS ${FI.eps.map(v => v.toFixed(2))} -> ${F.eps.map(v => v.toFixed(2))} (${[0, 1, 2].map(epsChg)}%)`);

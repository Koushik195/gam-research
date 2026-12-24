// Tenneco Clean Air India Q2FY27 results update (dated 6-Nov-2026: results approved 4-Nov-2026, earnings call
// 5-Nov-2026 15:00 IST; we date the note the trading day after the call, the first close with the call public).
// Writes data/raw/TENNIND/research/updates/Q2FY27.json, read by public/update.html. New estimates/target come from
// data/models/TENNIND.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js TENNIND && node tools/authoring/TENNIND.update-Q2FY27.js && node src/model.js TENNIND
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TENNIND', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TENNIND.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`TENNIND model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

const SRC = {
  ppt: { t: 'Tenneco Clean Air India Q2FY27 investor presentation, filed with BSE/NSE 5-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=87892526-6412-4ffc-912a-231ca1907aba.pdf' },
  call: { t: 'Tenneco Clean Air India Q2FY27 earnings call, 5-Nov-2026 15:00 IST (transcript filed with BSE/NSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=4f5dfb85-97dc-4f3a-aa47-83e1c3f749a2.pdf' },
  res: { t: 'Q2FY27 financial results, approved by the Board on 4-Nov-2026 (results extract published in newspapers)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=a356fd29-af46-47bd-9a27-944f0753c036.pdf' },
  scr: { t: 'Screener.in quarterly results and daily prices (consolidated)', url: 'https://www.screener.in/company/TENNIND/consolidated/' },
};

// GAM's Q2 estimate = the initiation's FY27E path (assumptions lineBuild / _marginWhy): VAR growth CA&PT +11% and
// ART +22% YoY on Q2FY26 segment VAR (backed out of the reported Q2FY27 growth rates), substrates 11% of VAR,
// EBITDA 18.0% of VAR, other income Rs10 cr (FY27E Rs40 cr / 4), depreciation Rs28.5 cr (Q1 run rate; the engine's
// FY27E Rs127 cr front-loads new capex), finance cost Rs8.5 cr (FY27E Rs34 cr / 4), tax 25.5%.
// Reviewed and finished by Team A (wave 41, 23-Dec-2026) from Team B's 22-Dec draft; every number re-checked
// against the Q2FY27 presentation, the call and Screener's quarterly table.
const V0 = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8')).assumptions;
const y = { ca: 721.8 / 1.266, art: 801.0 / 1.378 }; // Q2FY26 segment VAR, Rs cr
const est = { ca: y.ca * 1.11, art: y.art * 1.22 };
est.var = est.ca + est.art; est.rev = est.var * 1.11; est.ebitda = est.var * 0.18;
est.pat = (est.ebitda + 10 - 28.5 - 8.5) * (1 - 0.255); est.eps = est.pat / sh;
const act = { rev: 1718.3, var: 1522.9, ca: 721.8, art: 801.0, ebitda: 261.6, pat: 173.4, eps: 4.29 };
const q1 = { rev: 1544.8, var: 1381.6, ca: 1384.3 - 721.8, art: 1520.1 - 801.0, ebitda: 246.9, pat: 165.2, eps: 4.09 };
const q2fy26 = { rev: 1280.6, var: 1151.5, ca: y.ca, art: y.art, ebitda: 216.8, pat: 150.7, eps: 3.73 };
const mv = o => o.ebitda / o.var * 100, mr = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Value-added revenue, VAR (₹ cr)', a: act.var, e: est.var, c: null, y: q2fy26.var, q: q1.var, f: 'n0' },
    { k: '  Clean Air & Powertrain VAR (₹ cr)', a: act.ca, e: est.ca, c: null, y: q2fy26.ca, q: q1.ca, f: 'n0' },
    { k: '  Advanced Ride Technologies VAR (₹ cr)', a: act.art, e: est.art, c: null, y: q2fy26.art, q: q1.art, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin on VAR (%)', a: mv(act), e: mv(est), c: null, y: mv(q2fy26), q: mv(q1), f: 'pct', bp: true },
    { k: 'EBITDA margin on revenue (%)', a: mr(act), e: mr(est), c: null, y: mr(q2fy26), q: mr(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: Q2FY26 segment VAR grown at its FY27E rates (CA&PT +11%, ART +22%), substrates 11% of VAR, EBITDA 18.0% of VAR, ~₹10 cr other income, ₹28.5 cr depreciation, ₹8.5 cr finance cost, 25.5% tax. No pre-results consensus or broker preview found. Q2FY26 PAT included ₹6.7 cr (net of tax) of one-off Motocare interest: before it, YoY PAT growth is 20.4%. Q2FY26 segment VAR backed out of the reported growth rates; Q1FY27 segment VAR = H1 less Q2.',
  src: [SRC.ppt, SRC.call, SRC.res, SRC.scr],
};

const pct = (a, b) => (a / b - 1) * 100;
const ops = {
  // Both tables share the column heads (page code): Q2FY27 YoY and H1FY27 YoY growth, company figures (deck, call).
  verticalsHead: 'Value-added revenue by business', geosHead: 'Volumes and profit', cols: ['Q2FY27 YoY (%)', 'H1FY27 YoY (%)'],
  verticals: [
    ['Clean Air & Powertrain VAR', 26.6, 17.8],
    ['Advanced Ride Technologies VAR', 37.8, 32.9],
    ['Total VAR', 32.2, 25.3],
    ['Revenue from operations', 34.2, 27.2],
  ],
  geos: [
    ['Tenneco volumes', 25.4, 20.7],
    ['Served-industry volumes', 26.0, 21.4],
    ['EBITDA', 20.7, 14.1],
    ['PAT', 15.0, 6.2],
    ['PAT before last year\'s Motocare interest', 20.4, 15.4],
  ],
  kpis: [
    ['Lifetime order book (₹ cr)', '~16,500', '12,400 (Mar-26)', 'Covers >100% of the FY30 revenue target (was: FY28); reported half-yearly'],
    ['Export order book (₹ cr)', '875', '14-20% of book', 'Western OEM SOPs delayed or cancelled (tariffs, war, freight); domestic book far larger'],
    ['Exports (% of revenue)', '~7', '–', 'CFO, Q2 call'],
    ['Market share: Clean Air, commercial trucks (%)', '59 (H1)', '58 (FY26)', 'CRISIL; 57% in FY25'],
    ['Market share: PV shock absorbers & struts (%)', '55 (H1)', '55 (FY26)', 'CRISIL; ~48% eighteen months ago'],
    ['Substrates (% of VAR)', r1((act.rev - act.var) / act.var * 100).toFixed(1), r1((q1.rev - q1.var) / q1.var * 100).toFixed(1), 'Pass-through precious-metal substrates; FY26 9.9%'],
    ['FCF / EBITDA (%)', '50', '~89', 'H1FY27 69% (Q1 derived from H1 less Q2)'],
    ['Cash conversion cycle (days)', '(22) H1', '(23) FY26', 'Net debt / equity (0.57)x at Sep-2026; no borrowings'],
    ['Capex, H1FY27 (₹ cr)', '~120', '–', 'FY27 guidance ₹350-450 cr reiterated; third new plant (West India Clean Air, ₹45 cr)'],
    ['New plants: start of production', 'Mar / Jul / Sep-27', '–', 'North Clean Air (~Q3FY27 at initiation), West ART, West Clean Air (12-14% more hot-end capacity)'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Arvind Chandrasekharan, WTD & CEO', 'At the end of the first half, our lifetime order book stood at approximately INR165,000 million. This represents more than 100% coverage of our FY 2030 revenue target.', 'call'],
  ['Mahender Chhabra, CFO', 'For the other items, like lube oil, plastic, and rubber, these are the non-index items ... We have been successful in recovering a part of that, and the discussions with the customers are ongoing.', 'call'],
  ['Mahender Chhabra, CFO', 'Difficult to commit a timeline for that, but yes, I mean, we will keep on having these discussions with our customer.', 'call'],
  ['Arvind Chandrasekharan, WTD & CEO', 'Some SOP launches or startup production launches got delayed or even canceled due to the war, the uncertainty, tariffs ... I would not worry about exports so much simply because, look, it is a cycle.', 'call'],
  ['Arvind Chandrasekharan, WTD & CEO', 'As these technologies proliferate and penetrate the market in bigger numbers, the mix of higher-margin DaVincis and semi-active suspension should increase as a percentage of the total.', 'call'],
  ['Mahender Chhabra, CFO', 'We had given a guidance of about INR350 CR-INR450 CR for this fiscal year ... As at September end, I think we have invested close to INR120 CR, and we should be on track.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
// VAR by year (segment build) and EBITDA margin on VAR: old = initiation lineBuild + history estimates, new = model.
const varOld = V0.lineBuild.caVar.map((v, i) => v + V0.lineBuild.artVar[i]), varNew = A.lineBuild.caVar.map((v, i) => v + A.lineBuild.artVar[i]);
const mvOld = old.ebitda.map((v, i) => v / varOld[i] * 100), mvNew = F.ebitda.map((v, i) => v / varNew[i] * 100);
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
    ['CA&PT VAR growth (%)', V0.lineBuild.caGrowth, A.lineBuild.caGrowth],
    ['ART VAR growth (%)', V0.lineBuild.artGrowth, A.lineBuild.artGrowth],
    ['Substrates (% of VAR)', varOld.map((v, i) => (old.sales[i] / v - 1) * 100), varNew.map((v, i) => (F.sales[i] / v - 1) * 100)],
    ['EBITDA margin on VAR (%)', mvOld, mvNew],
    ['Capex (₹ cr)', V0.capex, A.capex],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const epsChg = ne.map((v, i) => (v / oe[i] - 1) * 100);
const FY26VAR = V0.lineBuild.fy26.caVar + V0.lineBuild.fy26.artVar; // Rs4,918 cr (Q4FY26 call)
const px5 = (M.price.series.find(p => p[0] === '2026-11-05') || [])[1]; // close on the call day (results out 4-Nov)
if (!px5) throw new Error('no 5-Nov-2026 close in the price series');
const prev4 = (M.price.series.find(p => p[0] === '2026-11-04') || [])[1]; // results day close
const peNow = M.price.last / pe.metric, peHold = M.price.last * 1.15 / pe.metric; // P/E on Sep-28E EPS: today, and the BUY threshold
const out = {
  symbol: 'TENNIND', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Volumes far ahead of plan, margin still squeezed by commodities; estimates up ~3%, BUY retained',
  verdict: `A beat on growth, a miss on margin: VAR grew 32% (our path: ${Math.round(pct(est.var, q2fy26.var))}%) but EBITDA was 17.2% of VAR (ours 18.0%), so PAT beat us by ${Math.round(pct(act.pat, est.pat))}%. We raise FY27-29E EPS by ${r1(Math.min(...epsChg))}-${r1(Math.max(...epsChg))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). After a ${r1(-pct(M.price.last, px5))}% fall on 6-Nov the stock at ₹${n0(M.price.last)} offers ${Math.round(V.upside)}% upside: BUY, but most of that upside is the multiple, not the earnings.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+34.2% YoY); VAR ₹${n0(act.var)} cr (+32.2%) against industry volumes +26.0%. ART VAR +37.8% (55% PV share, DaVinci on the 3-door Thar, new platforms) and CA&PT +26.6%, back in step with truck and PV production after three weak quarters.`,
    `EBITDA ₹${n0(act.ebitda)} cr (+20.7%), 8% above our path on volume, but the margin fell to 17.2% of VAR (-165 bp YoY, -70 bp QoQ; ours 18.0%): non-indexed lube oil, rubber and plastics, minimum wages, a weak rupee, freight and listing costs. Non-indexed recoveries are booked only when OEMs agree; no timeline.`,
    `PAT ₹${n0(act.pat)} cr (+15%; +20% before last year's one-off Motocare interest), ${Math.round(pct(act.pat, est.pat))}% above our ₹${n0(est.pat)} cr. Lifetime order book ~₹16,500 cr (Mar-2026: ₹12,400 cr), but exports only ₹875 cr after delayed and cancelled SOPs.`,
    `What changed: FY27E VAR growth to ${r1(pct(varNew[0], FY26VAR))}% (was ${r1(pct(varOld[0], FY26VAR))}%), VAR margin cut ${Math.round((mvOld[0] - mvNew[0]) * 100)}-${Math.round((mvOld[2] - mvNew[2]) * 100)} bp a year. Net: EPS +${r1(Math.min(...epsChg))}-${r1(Math.max(...epsChg))}%; ${pe.mult}x Sep-28E P/E unchanged, target +${r1(pct(V.tp, prev.tp))}%.`,
  ],
  results, ops, quotes,
  view: [
    `Growth is running well ahead of our initiation case. The GST-cut demand surge, share gains in PV suspension (55% vs ~48% eighteen months ago) and a CV upturn lifted Tenneco's volumes 25.4%; price, mix and new content added about 5% on top (VAR +32.2%). ART runs close to full capacity (DaVinci demand is "way more" than supply, CEO) until the western ART plant starts (~Jul-2027), and the northern Clean Air plant has slipped to ~Mar-2027 (initiation: ~Q3FY27). So we assume H2 VAR growth of +25% for ART and +15% for CA&PT, well below Q2's pace: FY27E VAR +${r1(pct(varNew[0], FY26VAR))}%.`,
    `Margin is the debate, as it was at initiation. The commodity shock has not been recovered: the margin of the subsidiary that holds most of ART fell to ~11.6% from ~14% (an analyst's figure on the call) and the CFO would not give a recovery timeline for non-indexed items. We now model ${r1(mvNew[0])}% of VAR for FY27E (H1: 17.5%) and ${r1(mvNew[1])}% / ${r1(mvNew[2])}% for FY28-29E, against 18.8% in FY26. Mix (DaVinci, semi-active, hot ends) is the upside lever; we do not count on it yet.`,
    'Exports are weaker than we thought: the export order book is ₹875 cr, against 14-20% of a ₹12,400 cr book in March, as Western OEMs delayed or cancelled programmes. We trim FY28E CA&PT growth to 13% (was 14%). The domestic book more than makes up for it in the medium term: the total book now covers the FY30 revenue target, where in March it covered FY28.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (${pe.mult}x P/E on Sep-28E EPS, derived at initiation from Tenneco India's forward P/E since listing and the auto-component peers' move): the quarter changes the earnings, not the evidence on the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 6-Nov close of ₹${n0(M.price.last)}. The stock rose ${r1(pct(px5, prev4))}% on 5-Nov after the results and fell ${r1(-pct(M.price.last, px5))}% on 6-Nov, the day after a call dominated by margin and export questions. At ₹${n0(M.price.last)} it trades at ${r1(peNow)}x our Sep-28E EPS, so the upside is mostly a return to the multiple, not the ${r1(Math.min(...epsChg))}-${r1(Math.max(...epsChg))}% EPS change; BUY holds above ~${r1(peHold)}x. The EV/EBITDA and DCF cross-checks (₹${n0(ev.value)} / ₹${n0(dcf.value)}) sit below the target but above the price.`,
    scen: [['Bear', SC.bear.tp, `${pe.multiple?.bear ?? 26.5}x: GST demand fades, CVs turn down, commodity costs not recovered, VAR margin ~17%`], ['Base', V.tp, `${pe.mult}x Sep-28E`], ['Bull', SC.bull.tp, `${pe.multiple?.bull ?? 29}x: DaVinci becomes standard, BS-VII/CAFE-3 on time, exports recover, VAR margin above 19%`]],
  },
  risks: [
    'Commodity costs: non-indexed inputs (lube oil, rubber, plastics) are recovered only by negotiation; a longer Middle East disruption keeps margins down.',
    'Demand: the post-GST-cut PV surge and the CV upturn fade; ART is short of capacity until the western plant starts (~Jul-2027).',
    'Exports: Western OEM programmes delayed or cancelled; US tariffs on India.',
    'Parent: royalty and service fees to Tenneco, and the parent\'s choice of where to place export programmes.',
    'Electrification removes clean-air content (BEVs); Maruti, the largest PV maker, is not a Clean Air customer until 2029.',
  ],
  estimates,
  keyFinNote: 'Revenue includes pass-through substrates (12% of VAR in FY27-29E), so margins on revenue sit ~2 points below margins on VAR; FY26 PAT after a ₹20 cr (post-tax) labour-code charge.',
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 4-Nov-2026 results, the 5-Nov-2026 investor presentation and earnings call, and the 6-Nov closing price (Screener.in). Quotes are from the call held on 5-Nov (the transcript was filed with the exchanges afterwards).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`TENNIND Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${r1(est.pat)} vs act ${act.pat}; est VAR ${r1(est.var)} vs ${act.var}; EPS chg ${epsChg.map(r1)}`);

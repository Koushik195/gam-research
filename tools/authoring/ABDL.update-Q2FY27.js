// Allied Blenders and Distillers Q2FY27 results update, dated 29-Oct-2026: results and presentation filed after market hours
// on 27-Oct-2026 (BSE/NSE filing signed 20:27 IST); the earnings call was held on 28-Oct-2026 at 4:30 pm IST per a results-calendar
// listing (after the close; the company's call intimation was not read), so the note is dated the
// trading day after the call (as UBL and RADICO). Writes data/raw/ABDL/research/updates/Q2FY27.json, read by
// public/update.html. New estimates, target and scenarios come from data/models/ABDL.json; old estimates are the
// initiation's (history.json). Started by Team B on 22-Dec-2026, reviewed and finished by Team A on 23-Dec-2026.
// Usage: node src/model.js ABDL && node tools/authoring/ABDL.update-Q2FY27.js && node src/model.js ABDL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ABDL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ABDL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const A0 = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8')).assumptions;
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`ABDL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);
// Close on 29-Oct-2026 (Screener.in daily series, NSE): ₹710.20 (27-Oct ₹693.15, 28-Oct ₹702.20). The engine has no
// close on file for 29-Oct (its weekly series gives ₹672.65 of 23-Oct), so the note uses the actual close.
const PRICE = 710.2, UP = (V.tp / PRICE - 1) * 100;
if (Math.abs(M.price.last - PRICE) > 0.01) console.warn(`NOTE: engine price ${M.price.last} (${M.price.lastDate}) is not the 29-Oct close ${PRICE}; add it to data/market/closes/${DATE}.json before publishing`);

// Sources (all public by the 29-Oct-2026 close).
const SRC = {
  ppt: { t: 'Allied Blenders Q2 and H1FY27 earnings presentation (consolidated), filed with BSE/NSE on 27-Oct-2026 after market hours' },
  call: { t: 'Allied Blenders Q2FY27 earnings call, 28-Oct-2026, after the market close (hosted by Antique Stock Broking; transcript filed with BSE/NSE later)' },
  hsie: { t: 'HDFC Securities (HSIE) Q2FY27 results review, 29-Oct-2026 (REDUCE from ADD, Sep-27 TP ₹685 on 45x; its pre-results Q2 estimates)', url: 'https://www.hdfcsec.com/hsl.docs//Allied Blenders - Q2FY27 - HSIE-202610290832109109637.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; net profit attributable to owners) and daily closing prices', url: 'https://www.screener.in/company/ABDL/consolidated/' },
};

// GAM's implied Q2FY27 estimate: the quarterly path of the initiation's build (assumptions as of 30-Sep-2026).
// P&A: FY27E volume +14.5% on 16.9 mn = 19.35 mn; after Q1's 4.35 mn the rest of the year needed ~+15% on Q2-Q4FY26
// (volumes derived as revenue / realisation), so Q2 = Q2FY26 x ~1.15; realisation FY26 ₹1,264 a case +3.5%. Mass Premium & Others: FY27E +3% on
// 18.9 mn less Q1 over Q2-Q4FY26 = ~+3%, at FY26's ₹841 a case -1%. Other operating revenue: FY27E
// ₹139 cr less Q1's ₹30 cr, over three quarters. EBITDA: FY27E ₹588 cr before the West Asia cost the initiation assumed
// (1.05pp, ~₹45 cr: ₹24 cr in Q1, ~₹21 cr in Q2), less Q1 before it (₹116 + 24 cr), spread on Q2FY26's margin relative to
// Q2-Q4FY26 (12.6% vs 14.3%), less Q2's ₹21 cr. Below EBITDA: FY27E depreciation (₹95 cr), interest (₹134 cr) and other
// income (₹15 cr) less Q1, over three quarters; attributable profit 73% of PBT (27% tax rate on that basis).
const e = {}, i0 = init.estimates, L0 = A0.businessLines;
// Quarterly volumes are derived as segment revenue / realisation (the company rounds volumes to 0.1 mn cases; its own YoY and
// QoQ growth rates match these): Q2-Q4FY26 and Q1FY27 from segments.json, Q2FY27 from the 27-Oct presentation.
const dv = (rev, real) => rev / real * 10, SQ = Object.fromEntries(JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8')).quarterly.map(q => [q.q, q]));
const pv = q => dv(SQ[q].paRev, SQ[q].paReal), mv = q => dv(SQ[q].mpRev, SQ[q].mpReal);
e.paVol = pv('Q2FY26') * ((L0.pa.baseVolumeMn * 1.145 - pv('Q1FY27')) / (pv('Q2FY26') + pv('Q3FY26') + pv('Q4FY26'))); e.paReal = L0.pa.baseRevenue / L0.pa.baseVolumeMn * 10 * 1.035; e.pa = e.paVol * e.paReal / 10;
e.mpVol = mv('Q2FY26') * ((L0.mp.baseVolumeMn * 1.03 - mv('Q1FY27')) / (mv('Q2FY26') + mv('Q3FY26') + mv('Q4FY26'))); e.mpReal = L0.mp.baseRevenue / L0.mp.baseVolumeMn * 10 * 0.99; e.mp = e.mpVol * e.mpReal / 10;
e.oth = (L0.other.baseRevenue * 0.7 - (35 - 4.6)) / 3; e.rev = e.pa + e.mp + e.oth; e.vol = e.paVol + e.mpVol;
e.mgPre = (i0.ebitda[0] + 45 - (115.5 + 24)) / (i0.sales[0] - 978.9) * ((125 / 990) / (430 / 3000));
e.ebitda = e.rev * e.mgPre - 21;
e.pat = (e.ebitda - (95 - 22.8) / 3 - (A0.interest[0] - 29.5) / 3 + (A0.otherIncome[0] - 4.6) / 3) * (1 - A0.taxRate[0] / 100); e.eps = e.pat / sh;
// Actuals: consolidated P&L from Screener / HSIE (company-filed); volumes, segment revenue and realisations from the presentation.
const act = { rev: 1147.8, ebitda: 139.2, pat: 71.5, eps: 2.56, paVol: dv(605, 1339), mpVol: dv(468, 848), vol: 10.0, pa: 605, mp: 468, paReal: 1339, mpReal: 848 };
const q1 = { rev: 978.9, ebitda: 115.5, pat: 49.2, eps: 1.76, paVol: pv('Q1FY27'), mpVol: mv('Q1FY27'), vol: 9.0, pa: 563, mp: 386, paReal: 1293, mpReal: 824 };
const yq = { rev: 990.1, ebitda: 125.4, pat: 64.3, eps: 2.3, paVol: pv('Q2FY26'), mpVol: mv('Q2FY26'), vol: 9.0, pa: 533, mp: 403, paReal: 1252, mpReal: 845 };
const hs = { rev: 1075.3, ebitda: 134.3, pat: 64.3, eps: 2.4 }; // HSIE estimates (its 29-Oct review, Exhibit 5)
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'HSIE est.', 'Var. vs HSIE', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'P&A volume (mn cases, derived)', a: act.paVol, e: e.paVol, c: null, y: yq.paVol, q: q1.paVol, f: 'n2' },
    { k: 'Mass Premium & Others volume (mn cases, derived)', a: act.mpVol, e: e.mpVol, c: null, y: yq.mpVol, q: q1.mpVol, f: 'n2' },
    { k: 'P&A revenue (₹ cr)', a: act.pa, e: e.pa, c: null, y: yq.pa, q: q1.pa, f: 'n0' },
    { k: 'P&A realisation (₹ a case)', a: act.paReal, e: e.paReal, c: null, y: yq.paReal, q: q1.paReal, f: 'n0' },
    { k: 'Mass Premium & Others revenue (₹ cr)', a: act.mp, e: e.mp, c: null, y: yq.mp, q: q1.mp, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: e.rev, c: hs.rev, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: e.ebitda, c: hs.ebitda, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(e), c: mg(hs), y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT, attributable (₹ cr)', a: act.pat, e: e.pat, c: hs.pat, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: e.eps, c: hs.eps, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated; revenue net of excise and other income, EBITDA before other income (Screener basis; the company's EBITDA of ₹143 cr includes ₹4 cr of other income). PAT attributable to owners (consolidated PAT ₹69 cr; the 20% partner in the luxury subsidiary bears ₹2.5 cr of its loss). GAM est. = the quarterly path of the initiation's build: P&A volume +${pc(e.paVol, yq.paVol)}% YoY at ₹${n0(e.paReal)} a case, Mass Premium & Others +${pc(e.mpVol, yq.mpVol)}%, EBITDA margin ${r1(mg(e))}% after ~₹21 cr of West Asia cost. Volumes = segment revenue ÷ realisation (company rounds to 0.1 mn). HSIE est. = HDFC Securities' pre-results estimates as shown in its 29-Oct review; it put revenue 7% ahead of the street too.`,
  src: [SRC.ppt, SRC.scr, SRC.hsie],
};

const ops = {
  verticalsHead: 'Volumes (Q2FY27)', geosHead: 'Revenue and realisation (Q2FY27)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    ['P&A volume (4.5 mn cases)', 3.8, 6.1],
    ['  of which ICONiQ White (3.2 mn)', pc(3.2, 3.1), 20.6],
    ['  other P&A brands (~1.3 mn)', null, -18],
    ['Mass Premium & Others volume (5.5 mn)', 17.7, 15.5],
    ['Total volume (10.0 mn cases, a record)', 11.0, 11.1],
    ['H1 ICONiQ White (6.2 mn cases)', null, 26.8],
  ],
  geos: [
    ['P&A revenue (₹605 cr)', 7.5, 13.4],
    ['Mass Premium & Others revenue (₹468 cr)', 21.1, 15.9],
    ['Others incl. other income (₹79 cr)', 127.8, 36.6],
    ['P&A realisation (₹1,339 a case)', 3.6, 6.9],
    ['Mass Premium realisation (₹848 a case)', 2.9, 0.4],
    ['Revenue, Screener basis (₹1,148 cr)', pc(act.rev, q1.rev), pc(act.rev, yq.rev)],
  ],
  kpis: [
    ['P&A share of volume / sales (%)', '45.0 / 56.4', '48.2 / 59.3', 'Q2FY26 47.1 / 56.9: mass-premium growth diluted the mix'],
    ['Gross margin (%)', '45.3', '46.0', '+90 bp YoY; 47.9% before the West Asia supply-chain cost'],
    ['EBITDA margin, company basis (%)', '12.4', '12.2', 'Q2FY26 13.1%; like-for-like 14.9% (+186 bp YoY); Screener basis 12.1%'],
    ['West Asia supply-chain cost (₹ cr)', '29', '24', 'H1 ₹53 cr; "inflationary pressures are still on" into Q3'],
    ['Net debt (₹ cr)', '1,273', '947', 'Mar-26 ₹981 cr; 2.2x TTM EBITDA and 0.8x equity vs a <2x / <0.75x framework'],
    ['Operating cash flow, H1 (₹ cr)', '269', '–', 'H1FY26 ₹147 cr; H1 capex ₹351 cr'],
    ['Capex programme (₹ cr)', '~1,615', '994', 'Adds UP distillery and bottling (₹495 cr) and Aurangabad malt (₹115 cr); ~25% spent by FY26'],
    ['ABD Maestro (luxury) revenue (₹ cr)', '~80 (FY27 plan)', '~40 (FY26)', 'Sales force merged into ABD; still loss-making'],
    ['Export markets (countries)', '42', '36 (Q4FY26)', '50+ targeted within 12 months; Malaysia co-bottling (Aug-2026)'],
  ],
  src: [SRC.ppt, SRC.call, SRC.hsie],
};

const quotes = [
  ['Amar Sinha, MD', 'The plan for ICONiQ during the current year is to reach a level of close to 14 million cases, which is in excess of 25% growth by the year-end.', 'call'],
  ['Amar Sinha, MD', 'If I don\'t do anything, I will still hit 12 million cases. So, to reach that 14 million we have to stretch out as far as activations are concerned, which we will do.', 'call'],
  ['Amar Sinha, MD', 'I have lost about 250 basis points of EBITDA margin because of the West Asia crisis. But nevertheless, by the close of FY27, we hope we will be able to do as well as what we did in FY26 despite the challenges.', 'call'],
  ['Amar Sinha, MD', 'First of all, I must tell you that the inflationary pressures are still on. We are only hoping that Q4 will be much better.', 'call'],
  ['Amar Sinha, MD', 'However, recently, some uncertainties have been raised by Government authorities on the import duty of bulk scotch under the applicable HSN codes.', 'call'],
  ['Amar Sinha, MD', 'We have embarked upon a journey of approximately 1,600 crores of capex. Till FY26, we have just spent 25% and over the next 3 years, we will spend the balance.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json; interest and capex from the initiation assumptions), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh), epsChg = i => r1((ne[i] / oe[i] - 1) * 100);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'Finance cost (₹ cr)', old: A0.interest, neu: F.interest, f: 'n0' },
    { k: 'Capex (₹ cr)', old: A0.capex, neu: F.capex, f: 'n0' },
    { k: 'PAT, attributable (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['P&A volume growth (%)', L0.pa.volumeGrowth, AS.businessLines.pa.volumeGrowth],
    ['P&A realisation growth (%)', L0.pa.realisationGrowth, AS.businessLines.pa.realisationGrowth],
    ['Mass Premium volume growth (%)', L0.mp.volumeGrowth, AS.businessLines.mp.volumeGrowth],
    ['Cost of debt (%)', A0.debtBuild.costOfDebt, AS.debtBuild.costOfDebt],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = UP >= 15 ? 'BUY' : UP >= -5 ? 'HOLD' : 'SELL', tpChg = r1((V.tp / prev.tp - 1) * 100), ab = v => Math.abs(v);
const nd = F.treasury.map(t => -t), ndE = i => r1(nd[i] / (F.ebitda[i] + F.otherIncome[i]));
const out = {
  symbol: 'ABDL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price: PRICE, priceDate: DATE,
  rating, tp: V.tp, upside: r1(UP), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Volume beat from mass-premium brandy; ICONiQ slows and the capex plan grows to ~₹1,615 cr. EPS cut ${ab(epsChg(0))}-${ab(epsChg(2))}%, SELL retained, TP ₹${n0(V.tp)}`,
  verdict: `Better than our path (revenue +${pc(act.rev, e.rev)}%, EBITDA +${pc(act.ebitda, e.ebitda)}%, PAT +${pc(act.pat, e.pat)}%) and than HSIE's estimates, but the mix moved the wrong way and the build-out is ~60% bigger than we modelled. We cut FY27-29E EPS by ${ab(epsChg(0))}-${ab(epsChg(2))}% and the target by ${ab(tpChg)}% to ₹${n0(V.tp)}; at ₹${n0(PRICE)} the stock is ${ab(Math.round(UP))}% above it: SELL retained.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${pc(act.rev, yq.rev)}% YoY), ${pc(act.rev, e.rev)}% above our path and ${pc(act.rev, hs.rev)}% above HSIE, on a record 10.0 mn cases (+11%). The growth came from Mass Premium & Others (volume +15.5%: Officer's Choice brandy in Andhra Pradesh, the whisky in the South and exports). P&A volume rose only 6.1% (ICONiQ White +20.6% to 3.2 mn cases, the other P&A brands about −18%), though P&A realisation rose 6.9% to ₹1,339 a case.`,
    `EBITDA ₹${n0(act.ebitda)} cr (+${pc(act.ebitda, yq.ebitda)}% YoY), margin ${r1(mg(act))}% (−${Math.round((mg(yq) - mg(act)) * 100)} bp YoY; our path ${r1(mg(e))}%) after a ₹29 cr West Asia supply-chain cost (₹53 cr in H1). PAT ₹${r1(act.pat)} cr attributable (+${pc(act.pat, yq.pat)}% YoY), ${pc(act.pat, e.pat)}% above our path, which assumed a weak quarter, and ${pc(act.pat, hs.pat)}% above HSIE; lower depreciation and interest helped.`,
    'Guidance: "mid-teens" revenue growth kept, but ICONiQ is now planned at "close to 14 million" cases (at initiation "close to 15"), inflation is "still on" into Q3, FY27 EBITDA margin kept "broadly in line with FY26" (only "hoping" Q4 is better), and the FTA duty on bulk Scotch is in question. Net debt rose ₹292 cr in H1 to ₹1,273 cr (2.2x EBITDA, above the 2x framework) and the capex programme is now ~₹1,615 cr.',
    `What changed: FY27E P&A volume +10.5% (was +14.5%), Mass Premium & Others +8% (was +3%), EBITDA margin −40 / −40 / −20 bp, capex ₹600 / 550 / 300 cr (was ₹400 / 330 / 150 cr), cost of debt ~1pp lower. EPS ${[0, 1, 2].map(i => (epsChg(i) < 0 ? "−" : "+") + ab(epsChg(i))).join("% / ")}%; the 39x Sep-28E P/E is unchanged, so the target falls to ₹${n0(V.tp)}.`,
  ],
  results, ops, quotes,
  view: [
    `The quarter answers the initiation's near-term questions in opposite directions. Volume came back faster than we assumed (10.0 mn cases, +11%), but from the part of the portfolio we value least: Officer's Choice brandy and whisky at ₹848 a case. P&A grew 6%, ICONiQ White slowed to +21% (Q1 +34%) and P&A fell to 45% of volume (47% a year ago), even as P&A realisation rose 6.9%. Margins carried a larger West Asia cost than we assumed (₹29 cr against ~₹21 cr) and still beat our path, because the underlying gross margin is strong (47.9% before the cost).`,
    `Revenue: Mass Premium & Others volume +8% in FY27E (was +3%) and P&A +10.5% (was +14.5%: ICONiQ ~13.3 mn cases against management's "close to 14 million" and ~12 mn on its current run-rate; the other P&A brands ~−10% in H2 as the relaunches start), P&A realisation +5% (was +3.5%). FY27E revenue ₹${n0(F.sales[0])} cr (+${r1(F.salesGrowth[0])}%; was ₹${n0(old.sales[0])} cr); FY28-29E ~1% higher. Margin: FY27E ${r1(F.ebitdaMargin[0])}% (was ${r1(old.ebitda[0] / old.sales[0] * 100)}%) needs H2 at ~14.6% against 15.2% a year ago, as the West Asia cost runs into Q3, launches need money and the FTA benefit waits on the duty dispute; FY28E ${r1(F.ebitdaMargin[1])}% and FY29E ${r1(F.ebitdaMargin[2])}% (−40 / −20 bp).`,
    `The bigger change is below EBITDA. The 27-Oct deck puts the capex programme at ~₹1,615 cr against the ₹994 cr we used at initiation: it adds the ₹293.5 cr Moradabad dual-mode distillery and ₹202 cr second UP bottling unit (announced in Aug-2026; we missed them at initiation) and the ₹115 cr Aurangabad malt plant. The cost of debt is lower than we assumed (H1 ~9% annualised; now 9.0% / 8.75% / 8.5%), but more debt (net debt ₹${n0(nd[0])} cr at Mar-27E and ₹${n0(nd[1])} cr at Mar-28E, ${ndE(0)}x / ${ndE(1)}x EBITDA) and depreciation on the new plants outweigh it from FY28E. EPS ₹${ne.map(r1).join(' / ₹')} (was ₹${oe.map(r1).join(' / ₹')}). We give the extra plants no margin credit before FY29E.`,
    `Why still SELL: at ₹${n0(PRICE)} the stock trades at ${r1(PRICE / ne[1])}x our FY28E EPS and ${r1(PRICE / pe.metric)}x Sep-28E, above its own 44.5x median, while growth has shifted to mass-premium brandy and two years of earnings carry a ~₹1,600 cr build-out. HSIE downgraded to REDUCE (₹685 on 45x Sep-27E) on 29-Oct; we sit ${ab(pc(V.tp, 685))}% below it on lower FY28-29E EPS and a lower multiple. What would change our view: ICONiQ back above 25% growth, the relaunched brands growing and the FTA settled, i.e. evidence of an 18% margin path without an equity raise.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, less net debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%; more capex`, Math.round(dcf.value)],
    ],
    text: `Method and multiple unchanged: 39x Sep-28E EPS (ABD's own 44.5x one-year-forward P/E median since 1-Nov-2024 less the 12.6% de-rating of United Spirits, UBL and Radico over the same window, set at initiation and not re-derived); a month on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${ab(Math.round(UP))}% below the 29-Oct-2026 close of ₹${PRICE.toFixed(2)}. The stock rose 1.3% on 28-Oct and 1.1% on 29-Oct, from ₹693.15 on 27-Oct.`,
    scen: [['Bear', SC.bear.tp, `${pe.multiple?.bear || 35}x: ICONiQ stalls near 12 mn cases; no FTA and dear packaging: margin ${r1(SC.bear.ebitdaMargin[0])}% / ${r1(SC.bear.ebitdaMargin[1])}% (FY27-28E); equity raised`], ['Base', V.tp, '39x Sep-28E'], ['Bull', SC.bull.tp, `${pe.multiple?.bull || 45}x: ICONiQ 14 mn+ and the relaunches work; FTA settled; margin toward the guided ~18% (company basis)`]],
  },
  risks: [
    'Upside risk to our SELL: ICONiQ reaches 14 mn cases, the relaunched Officer\'s Choice Blue and Sterling Reserve grow, Telangana raises prices and the FTA duty is settled.',
    'Corporate action: an unconfirmed press report (13-Oct-2026) that the promoters may sell up to 24% to a strategic investor; the promoters must also cut their stake to 75% by July 2027.',
    'Input costs: the West Asia packaging and freight cost lasts beyond Q3; grain-spirit (ENA) and glass prices.',
    'Balance sheet: ~₹1,615 cr of capex, net debt above 2x EBITDA, ₹1,875 cr of receivables; an equity issue (up to ₹1,000 cr approved) would dilute EPS.',
    'Competition and states: McDowell\'s and Imperial Blue relaunches in mass premium; Karnataka\'s strength-cut price war; Telangana pricing and overdues.',
  ],
  estimates,
  keyFinNote: 'Net profit attributable to owners; FY26 EPS includes a ₹45 cr earlier-year tax charge (₹9.86 before it); FY25 EPS growth is off a near-zero FY24 base (₹0.07).',
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the 27-Oct-2026 results and earnings presentation (filed after market hours), the 28-Oct-2026 earnings call (held after the market close, hence the 29-Oct date), HDFC Securities\' 29-Oct-2026 review, and the 29-Oct closing price (Screener.in daily series). Quotes are from the call as held; the transcript was filed later.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ABDL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(e.rev)} EBITDA ${Math.round(e.ebitda)} (${r1(mg(e))}%) PAT ${r1(e.pat)} EPS ${e.eps.toFixed(2)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS new ${ne.map(r1)} old ${oe.map(r1)} chg ${[0, 1, 2].map(epsChg)}`);

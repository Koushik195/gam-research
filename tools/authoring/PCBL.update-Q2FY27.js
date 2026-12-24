// PCBL Chemical Q2FY27 (Jul-Sep 2026) results update, dated 3-Nov-2026: the trading day after the 2-Nov-2026 results (board
// meeting and investor update filed 2-Nov; earnings call 2-Nov 17:00 IST). Writes data/raw/PCBL/research/updates/Q2FY27.json, read
// by public/update.html. New estimates, target and scenarios come from data/models/PCBL.json; old estimates are the initiation's
// (history.json, and the frozen 30-Sep model for segment lines).
// Usage: node src/model.js PCBL && node tools/authoring/PCBL.update-Q2FY27.js && node src/model.js PCBL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PCBL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PCBL.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'PCBL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-03';
if (M.meta.asOf !== DATE) throw new Error(`PCBL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = FZ.forecast.F;
const OA = FZ.research.assumptions, NA = M.research.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n10 = v => n0(Math.round(v / 10) * 10), kt = v => r1(v / 1000).toFixed(1), pm = x => (x < 0 ? '−' : '+') + Math.abs(x);
// Price: NSE bhavcopy close (ClsPric) on 3-Nov-2026. The engine's weekly Screener series has no 3-Nov point (last: 30-Oct, ₹276.95).
const PX = 276.05, PXDATE = '2026-11-03';
const upside = (V.tp / PX - 1) * 100;

// Sources (all public by the 3-Nov-2026 close). The company's own results PDF (api.pcblltd.com) did not answer our request, so the
// consolidated figures are from the investor update filed with the exchanges and segment figures from PL's table of the filing.
const SRC = {
  inv: { t: 'PCBL Q2FY27 investor update (consolidated P&L, balance sheet, cash flow, volumes), filed with NSE/BSE on 2-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=bcd5fb89-695a-4066-9713-68527fad4c97.pdf' },
  call: { t: 'PCBL Q2FY27 earnings call, 2-Nov-2026 17:00 IST (Nilesh Koul, MD; Raj Gupta, CFO; Rohit Narang, CEO Aquapharm; transcript filed with NSE/BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=39b55dcd-5d25-45d9-b345-7b7cd79d78e5.pdf' },
  pl: { t: 'Prabhudas Lilladher, PCBL Q2FY27 result update, 3-Nov-2026 (pre-results consensus revenue; segment revenue and EBIT from the results filing)', url: 'https://plindia.com/ResReport/PCBL-3-11-26-PL.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit, before other income)', url: 'https://www.screener.in/company/PCBL/consolidated/' },
  nse: { t: 'NSE equity bhavcopy, 3-Nov-2026 (PCBL close ₹276.05)', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261103_F_0000.csv.zip' },
};

// GAM's implied Q2FY27 estimate: the initiation's FY27E less the reported Q1, split over Q2-Q4 on FY26's quarterly pattern
// (carbon black volume: Q2FY26 161,728 t of Q2-Q4FY26 464,864 t = 34.8%; Aquapharm revenue: Q2FY26 ₹395 cr of ₹1,061 cr = 37.2%).
// Carbon black incl. power: volume (650,000 - 153,513 t), revenue (₹8,123 - 2,080 cr), EBITDA on the Screener basis (₹1,064 - 349 cr).
// Aquapharm: revenue (₹1,558 - 394 cr) at the rest-of-year margin ((₹179 - 47 cr) / ₹1,164 cr = 11.4%).
// Below EBITDA: other income (₹25 - 4 cr) / 3, interest (₹370 - 92.5 cr) / 3, D&A (₹417 - 103 cr) / 3, tax 25%.
const q1 = { rev: 2473.4, aqRev: 393.8, aqE: 47, ebitda: 395.5, vol: 153513, pat: 154.9, eps: 3.94, oi: 4.4, int: 92.5, dep: 103.2 };
const act = { rev: 2474.45, aqRev: 433.3, aqE: 42, ebitda: 294.45, vol: 134180, pat: 74.1, eps: 1.89, refund: 33 };
const yq = { rev: 2163.6, aqRev: 395, aqE: 48, ebitda: 266.2, vol: 161728, pat: 61.7, eps: 1.63 };
const cbr = o => o.rev - o.aqRev, cbe = o => o.ebitda - o.aqE;
const wV = 161728 / (161728 + 141271 + 161865), wA = 395 / (395 + 327 + 339);
const ocb = OF.seg.cb, oaq = OF.seg.aq, oVol = OA.segments.find(s => s.key === 'cb').volumeT;
const est = { vol: (oVol[0] - q1.vol) * wV, aqRev: (oaq.revenue[0] - q1.aqRev) * wA };
est.rev = (ocb.revenue[0] - cbr(q1)) * wV + est.aqRev;
est.aqE = est.aqRev * (oaq.adjEbitda[0] - q1.aqE) / (oaq.revenue[0] - q1.aqRev);
est.ebitda = (ocb.adjEbitda[0] - cbe(q1)) * wV + est.aqE;
est.pat = (est.ebitda + (OF.otherIncome[0] - q1.oi) / 3 - (OF.interest[0] - q1.int) / 3 - (OF.dep[0] - q1.dep) / 3) * 0.75;
est.eps = est.pat / sh;
const ept = o => cbe(o) / o.vol * 1e7, mg = o => o.ebitda / o.rev * 100, amg = o => o.aqE / o.aqRev * 100;
const exR = { ...act, ebitda: act.ebitda - act.refund }; // Q2 before the one-off US tariff refund
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: 2520, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'Carbon black volume (kt)', a: act.vol / 1000, e: est.vol / 1000, c: null, y: yq.vol / 1000, q: q1.vol / 1000, f: 'n1' },
    { k: 'Carbon black EBITDA/t (₹)', a: ept(act), e: ept(est), c: null, y: ept(yq), q: ept(q1), f: 'n0' },
    { k: 'Aquapharm revenue (₹ cr)', a: act.aqRev, e: est.aqRev, c: null, y: yq.aqRev, q: q1.aqRev, f: 'n0' },
    { k: 'Aquapharm EBITDA margin (%)', a: amg(act), e: amg(est), c: null, y: amg(yq), q: amg(q1), f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E less the reported Q1, split on FY26's quarterly pattern: ~${kt(est.vol)} kt of carbon black at ~₹${n10(ept(est))}/t EBITDA and Aquapharm at ${r1(amg(est))}%. EBITDA is on the Screener basis (before other income; the company's figure, ₹310 cr, includes it). Q2 EBITDA includes a one-off ₹${act.refund} cr US tariff refund (~₹${n10(act.refund / act.vol * 1e7)}/t): before it, EBITDA ₹${n0(exR.ebitda)} cr (${r1(mg(exR))}%), carbon black ~₹${n10(ept(exR))}/t. Q1 included ~₹70 cr of inventory gains. Consensus = revenue only, as quoted by Prabhudas Lilladher on 3-Nov; no EBITDA or PAT consensus was found.`,
  src: [SRC.inv, SRC.call, SRC.scr, SRC.pl],
};

const pc = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticalsHead: 'Sales volumes, Q2FY27', geosHead: 'Segment revenue and EBIT (results filing)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['Total carbon black (134.2 kt)', pc(134180, 153513), pc(134180, 161728)], ['Tyre grades (77.9 kt)', pc(77914, 91379), pc(77914, 93892)], ['Performance chemicals (39.7 kt)', pc(39698, 42386), pc(39698, 50331)], ['Specialty blacks (16.6 kt)', pc(16568, 19748), pc(16568, 17505)], ['Domestic (92.8 kt)', pc(92843, 102985), pc(92843, 99549)], ['Exports (41.3 kt)', pc(41337, 50528), pc(41337, 62179)], ['Aquapharm volume (24.3 kt)', pc(24253, 22985), pc(24253, 25194)]],
  geos: [['Carbon black revenue (₹1,979 cr)', pc(19785, 20039), pc(19785, 16945)], ['Power revenue (₹94 cr)', pc(936, 1110), pc(936, 1069)], ['Chemicals revenue (₹433 cr)', pc(4333, 3938), pc(4333, 3950)], ['Carbon black EBIT (₹191 cr)', pc(1907, 3158), pc(1907, 1626)], ['Power EBIT (₹59 cr)', pc(590, 791), pc(590, 768)], ['Chemicals EBIT (₹5 cr)', pc(52, 107), pc(52, 119)]],
  kpis: [
    ['Carbon black EBITDA/t, company basis (₹)', '~19,800', '~22,900', 'Incl. ₹2,300/t tariff refund: underlying ~₹17,500 (CFO); Q1 incl. ~₹70 cr inventory gains'],
    ['Realisation incl. power (₹/kg)', '152', '135', 'Q2FY26 ₹109; Brent ~$110 at the call; spot increases announced for Nov-Dec'],
    ['Power: generated / sold (MU)', '186 / 108', '217 / 130', 'Sold at ₹5.34/unit (Q1 ₹5.39, Q2FY26 ₹3.76)'],
    ['Aquapharm EBITDA (₹ cr)', '42', '47', 'Margin 9.7%; ~₹10 cr higher purchased-power cost'],
    ['Inventories (₹ cr)', '1,981', '1,024 (Mar-26)', 'Higher crude and raw-material cover; payables ₹2,428 cr (₹1,447 cr)'],
    ['Borrowings (₹ cr)', '4,927', '4,825 (Mar-26)', `Finance cost ₹104 cr (Q1 ₹93 cr); cash ₹231 cr`],
    ['H1 operating cash flow / capex (₹ cr)', '363 / 202', '', 'After ₹219 cr of working capital; FY27 capex guided ~₹300 cr'],
    ['Project Alchemy savings (₹ cr)', '10-15 so far', '', 'Target ₹200 cr; most of Q2\'s cost fall was volume-linked (CFO)'],
  ],
  src: [SRC.inv, SRC.call, SRC.pl],
};

const quotes = [
  ['Nilesh Koul, MD', 'We reiterate our guidance of double-digit growth in average EBITDA per tonne over FY26 levels. We remain committed to that guideline.'],
  ['Nilesh Koul, MD', 'On the volume, we had said around 7% or so volume growth. That is a little bit challenging right now ... But the EBITDA guidance continues.'],
  ['Raj Gupta, CFO', 'This was primarily a margin decision ... especially in the spot market, where we\'re not making meaningful contribution. We decided to let go of those orders.'],
  ['Raj Gupta, CFO', 'We are not chasing volumes. We would rather keep this capacity spare. And if required, maybe we\'ll slightly postpone some of our capex decisions.'],
  ['Raj Gupta, CFO', 'We made INR 19,800 roughly, out of which about INR 2,300 was on account of tariff refund. So net-net, around INR17,500 is what we made at per tonne EBITDA.'],
  ['Nilesh Koul, MD', 'We have already announced the price increase in the spot market as well ... In November and December, we expect that price increase to go further up.'],
  ['Rohit Narang, CEO, Aquapharm', 'So overall, we will stay within the commitment of double-digit growth for the second half as well.'],
].map(([who, text]) => ({ who, text, src: 'PCBL Q2FY27 earnings call, 2-Nov-2026' }));

// Change in estimates: old = initiation (history.json; segment lines from the frozen 30-Sep model), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const ocbA = OA.segments.find(s => s.key === 'cb'), ncbA = NA.segments.find(s => s.key === 'cb');
const oaqA = OA.segments.find(s => s.key === 'aq'), naqA = NA.segments.find(s => s.key === 'aq');
const tpt = (e, v) => e.map((x, i) => Math.round(x / v[i] * 1e6) * 10);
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
    ['Carbon black volume (kt)', ocbA.volumeT.map(v => r1(v / 1000)), ncbA.volumeT.map(v => r1(v / 1000))],
    ['Realisation incl. power (₹/kg)', ocbA.realisationRsKg, ncbA.realisationRsKg],
    ['Carbon black EBITDA/t (₹, before other income)', tpt(ocb.adjEbitda, ocbA.volumeT), tpt(F.seg.cb.adjEbitda, ncbA.volumeT)],
    ['Aquapharm revenue growth (%)', oaqA.growth, naqA.growth],
    ['Aquapharm EBITDA margin (%)', oaqA.marginPct, naqA.marginPct],
    ['Finance cost (₹ cr)', OF.interest, F.interest],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const ope = FZ.forecast.dcf.blend.methods.find(m => m.key === 'pe');
const up = r1(upside), rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const ch = i => Math.round((ne[i] / oe[i] - 1) * 100), v = (a, e) => Math.round((a / e - 1) * 100);
const tpch = Math.round((V.tp / prev.tp - 1) * 100), xPE = r1(PX / pe.metric);
const out = {
  symbol: 'PCBL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-02', price: PX, priceDate: PXDATE,
  rating, tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Margin over volume: tonnes fall 17% and a one-off refund props up EBITDA. FY28-29E EPS cut ${-ch(1)}% / ${-ch(2)}%; SELL, target ₹${n0(V.tp)}`,
  verdict: `Revenue and PAT came in ${-v(act.rev, est.rev)}% and ${-v(act.pat, est.pat)}% below our path; EBITDA was in line only because of a ₹${act.refund} cr one-off tariff refund. We raise FY27E EPS by ${ch(0)}% (H1 is banked) but cut FY28-29E by ${-ch(1)}% / ${-ch(2)}% on lower volume, and the target by ${-tpch}% to ₹${n0(V.tp)}, ${-Math.round(up)}% below the ₹${PX.toFixed(2)} close: SELL retained.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${v(act.rev, yq.rev)}% YoY, flat QoQ), ${-v(act.rev, est.rev)}% below our path and ${-v(act.rev, 2520)}% below the ₹2,520 cr consensus. Carbon black volume fell to ${kt(act.vol)} kt (${pm(v(act.vol, yq.vol))}% YoY, ${pm(v(act.vol, q1.vol))}% QoQ; exports −18% QoQ), ${-v(act.vol, est.vol)}% below our ~${kt(est.vol)} kt, as PCBL gave up low-margin spot sales and tyre makers destocked after buying ahead in Q1. Realisation of ₹152/kg (Q1 ₹135) filled most of the revenue gap.`,
    `EBITDA ₹${n0(act.ebitda)} cr (${r1(mg(act))}%) matched our ₹${n0(est.ebitda)} cr only thanks to the ₹${act.refund} cr US tariff refund; before it, ₹${n0(exR.ebitda)} cr was ${-v(exR.ebitda, est.ebitda)}% short. Underlying carbon-black EBITDA/t of ~₹${n10(ept(exR))} (company basis ~₹17,500) still beat the ~₹${n10(ept(est))} we had for Q2: crude stayed high and only ₹10-15 cr of Q1's inventory gains was given back. Aquapharm grew ${v(act.aqRev, yq.aqRev)}% but its margin fell to ${r1(amg(act))}%. PAT ₹${n0(act.pat)} cr (+${v(act.pat, yq.pat)}% YoY) missed our ₹${n0(est.pat)} cr on ₹104 cr of interest.`,
    'Cash went the wrong way: inventories nearly doubled since March to ₹1,981 cr, borrowings rose to ₹4,927 cr and H1 operating cash flow was ₹363 cr after ₹219 cr of working capital.',
    `What changed: management now calls ~7% volume growth "challenging" and would rather keep capacity spare. We cut volume by 8% / 6% / 6% (FY27-29E), bank H1's spreads in FY27E but keep FY28-29E EBITDA/t, trim Aquapharm margins by 50-100 bp and raise interest. FY27E EPS ${pm(ch(0))}%, FY28-29E ${pm(ch(1))}% / ${pm(ch(2))}%; the 16x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    `The quarter confirms half of our initiation case. We argued that carbon-black spreads would settle far below management's ₹24,000-25,000/t aspiration and that the stock priced in both volume growth and higher spreads. Spreads held up better than we assumed for Q2 (underlying ~₹${n10(ept(exR))}/t vs ~₹${n10(ept(est))}): crude stayed near $100-110, Q1's inventory gains were mostly kept, Russian refinery outages tightened feedstock and Chinese coal-tar costs rose. Volume is where it disappointed: −17% YoY, partly by choice (spot sales given up) and partly customer destocking, and management concedes its ~7% FY27 growth target is out of reach.`,
    `That changes our path more than the spread does. FY27E volume is now 600 kt (H2 312 kt, +3% YoY), growing 9% and 6%; FY28-29E EBITDA/t stays at ₹17,200 / ₹17,700 (before other income), because Q2's underlying rate is in line with that path, not above it, and Project Alchemy has saved ₹10-15 cr of its ₹200 cr target so far. High crude also costs money below EBITDA (inventories ₹1,981 cr, interest ₹104 cr a quarter): FY27E interest rises to ₹400 cr. Aquapharm's double-digit FY27 target needs ~14% growth in H2; we keep +8% and cut margins to 10.5% / 12.0% / 13.0%. The provisional anti-dumping duty on HEDP/ATMP imports is upside we do not model.`,
    `Net, FY27E EPS rises to ₹${r1(ne[0])} (+${ch(0)}%, H1 banked) while FY28E falls to ₹${r1(ne[1])} (${pm(ch(1))}%) and FY29E to ₹${r1(ne[2])} (${pm(ch(2))}%). The street values PCBL at 20-25x forward EPS on a recovery in both volume and spreads; this quarter PCBL showed that it trades one for the other, which is why we stay below the street on earnings and on the multiple.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA less net debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 16x Sep-28E EPS, derived at initiation from PCBL's own forward-P/E history re-weighted for its specialty share, with no premium for returns below the cost of equity; the quarter adds no evidence for a higher one. The target falls to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}) because Sep-28E EPS falls to ₹${r1(pe.metric)} (was ₹${r1(ope.metric)}); both cross-checks also sit below the price. The stock fell from ₹331.10 at initiation to ₹276.95 before the results (30-Oct), rose 2.0% on 2-Nov and fell 2.3% on 3-Nov to ₹${PX.toFixed(2)} (NSE): ~${xPE}x our Sep-28E EPS, with our target ${-Math.round(up)}% below the price.`,
    scen: [['Bear', SC.bear.tp, '12x: spreads slip to ~₹15,000-16,000/t, revenue growth 3 pp a year slower, Aquapharm margins ~8-10%'], ['Base', V.tp, '16x Sep-28E'], ['Bull', SC.bull.tp, '22x: Russian supply stays short, US/EU contracts land, EBITDA/t ~₹19,000-20,000 by FY28-29, Aquapharm ~13-15%']],
  },
  risks: [
    'Upside: Russian refinery outages and dearer Chinese coal tar keep spreads above ~₹17,500/t (company basis) through FY28; spot price increases for Nov-Dec stick.',
    'Upside: long-term US and European contracts (US volume to rise "next year") and an India-US trade deal lift exports; the HEDP/ATMP anti-dumping duty helps Aquapharm.',
    'Downside: domestic rivals "chasing volume" and tyre makers under margin pressure keep spot prices weak; volumes stay below FY26.',
    'Crude: high prices tie up working capital and debt (inventories ₹1,981 cr, net debt ~₹4,700 cr); a sharp fall brings inventory losses.',
    'Capex: the Andhra Pradesh greenfield and coal-tar distillation (cost not yet disclosed) with net debt already ~4x trailing EBITDA.',
  ],
  estimates,
  keyFinNote: 'EBITDA before other income (Screener basis; the company\'s EBITDA includes it). FY27E includes Q2\'s ₹33 cr one-off US tariff refund.',
  asOfNote: 'Written with information public by the close on 3-Nov-2026: the 2-Nov-2026 investor update and results filed with NSE/BSE, the 2-Nov earnings call (we cite the call; the transcript was filed with the exchanges afterwards), the pre-results consensus revenue and segment table as quoted in Prabhudas Lilladher\'s 3-Nov note, and the 3-Nov NSE closing price. The company\'s own results PDF did not answer our request. Later events are in later-facts.json.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`PCBL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${n0(est.rev)} EBITDA ${n0(est.ebitda)} PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)} vol ${n0(est.vol)} ept ${n0(ept(est))} aq ${r1(amg(est))}% vs act ${act.rev} / ${act.ebitda} / ${act.pat} / ${act.eps}; EPS old ${oe.map(r1)} new ${ne.map(r1)}; SepEPS ${r1(ope.metric)} -> ${r1(pe.metric)}`);

// Graphite India Q2FY27 (Jul-Sep 2026; March year-end, confirmed by the results filing "quarter and half year ended 30th
// September, 2026" and FY "year ended 31st March, 2026") results update, dated 4-Nov-2026: the trading day after the
// 3-Nov-2026 results (board meeting 11:45-13:45 IST, during market hours). Writes data/raw/GRAPHITE/research/updates/Q2FY27.json,
// read by public/update.html. New estimates, target and scenarios come from data/models/GRAPHITE.json; old estimates are the
// initiation's (history.json). Usage: node src/model.js GRAPHITE && node tools/authoring/GRAPHITE.update-Q2FY27.js && node src/model.js GRAPHITE
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GRAPHITE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GRAPHITE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const A0 = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8')).assumptions;
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`GRAPHITE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
// The engine's price for 4-Nov-2026 is Screener's last weekly point (30-Oct, ₹725.85): no exchange close is on file for that
// date. The note uses the actual close from Screener's daily series; rating and upside are computed on it.
const PX = 741.45, PX3 = 750.30, PX2 = 755.55;

// Sources (all public by the 4-Nov-2026 close). No earnings call before 4-Nov is used; management's words are the Chairman's
// message in the earnings presentation and the notes to the results.
const SRC = {
  res: { t: 'Graphite India unaudited standalone and consolidated results, quarter and half year ended 30-Sep-2026, with segment reporting and notes (board meeting 3-Nov-2026, 11:45-13:45 IST; filed with BSE/NSE the same day)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/4dd59d41-085a-4f18-aa63-0b2eaadb26df.pdf' },
  ppt: { t: 'Graphite India Q2 FY2027 earnings presentation and Chairman\'s message, 3-Nov-2026 (filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=40c887bd-617b-4fed-bcc9-bd051d4e7709.pdf' },
  uni: { t: 'Univest results report, 4-Nov-2026 10:56 IST (consolidated PAT to owners ₹96 cr, +24.7% YoY)', url: 'https://univest.in/blogs/graphite-india-q2-results-fy27-pat-96-crore' },
  scr: { t: 'Screener.in quarterly results (consolidated; operating profit before other income, other income net of exceptional items) and daily price series (4-Nov-2026 close ₹741.45)', url: 'https://www.screener.in/company/GRAPHITE/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the path stated at initiation (assumptions as of 30-Sep-2026): Graphite and Carbon flat on
// Q1 (Rs687 cr: "Q1 x 4 ... flat prices", price and the new phase only in H2); Steel and Others = FY27E less Q1, over three
// quarters; EBITDA margin at Q1's "underlying" 14.4% (savings only in H2); other income, finance cost and depreciation =
// FY27E less Q1, over three; tax 24%; no minorities.
const RB = A0.revenueBuild, DEP0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'GRAPHITE.json'), 'utf8')).forecast.F.dep[0];
const est = { ge: 687, steel: (RB.steel[0] - 111) / 3, oth: (RB.others[0] - 45) / 3, mg: 14.4 };
est.rev = est.ge + est.steel + est.oth; est.ebitda = est.rev * est.mg / 100; est.under = est.ebitda;
est.oi = (A0.otherIncome[0] - 97) / 3;
est.pat = (est.ebitda + est.oi - (A0.interest[0] - 4) / 3 - (DEP0 - 23) / 3) * (1 - A0.taxRate[0] / 100);
est.patPre = est.pat; est.eps = est.pat / sh;
// Actuals (consolidated, Rs crore). EBITDA = revenue less operating costs (Screener basis, before the exceptional item).
// "Underlying" = before the mark-to-market on the NBFC subsidiary's investments booked in revenue (note 3: Q2 -4, Q1 +42,
// Q2FY26 -4) and before inventory write-downs or releases (note 7). Q2's operating release is the standalone Rs13 cr
// (Rs22 cr to Rs9 cr); the consolidated balance fell only Rs4 cr (24 to 20) because the German inventory write-down inside
// the Rs22 cr exceptional item added ~Rs9 cr. Q1: Rs23 cr release; Q2FY26: Rs3 cr charge (77 to 80).
const act = { rev: 826, ge: 707, ebitda: 83, under: 83 + 4 - 13, oi: 106, patPre: 96 + 22, pat: 96, eps: 4.89 };
const q1 = { rev: 842, ge: 687, ebitda: 144, under: 144 - 42 - 23, oi: 97, patPre: 172, pat: 172, eps: 8.82 };
const q2fy26 = { rev: 729, ge: 661, ebitda: 43, under: 43 + 4 + 3, oi: 89, patPre: 77, pat: 77, eps: 3.91 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Graphite and Carbon revenue (₹ cr)', a: act.ge, e: est.ge, c: null, y: q2fy26.ge, q: q1.ge, f: 'n0' },
    { k: 'EBITDA, operating (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'EBITDA before MTM and inventory releases (₹ cr)', a: act.under, e: est.under, c: null, y: q2fy26.under, q: q1.under, f: 'n0' },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PAT to owners before exceptional (₹ cr)', a: act.patPre, e: est.patPre, c: null, y: q2fy26.patPre, q: q1.patPre, f: 'n0' },
    { k: 'PAT to owners, reported (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, reported (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's path: Graphite and Carbon flat on Q1 (₹687 cr), Steel and Others at FY27E less Q1 over three quarters (₹${n0(est.steel)} cr, ₹${n0(est.oth)} cr), EBITDA margin at Q1's "underlying" 14.4%, other income ₹${n0(est.oi)} cr, 24% tax. Underlying EBITDA excludes the mark-to-market on the NBFC subsidiary's investments in revenue (Q2 −₹4 cr, Q1 +₹42 cr) and inventory releases (Q2 ₹13 cr standalone, Q1 ₹23 cr). Q2 PAT is after a ₹22 cr exceptional charge for closing two German units (no tax credit assumed in "before exceptional"). No pre-results consensus was found.`,
  src: [SRC.res, SRC.ppt, SRC.scr, SRC.uni],
};

// Operating metrics: segment revenue and segment profit (PBIT, after depreciation; the company gives no segment EBITDA).
const seg = { ge: [707, 687, 661], st: [119, 111, 64], tot: [826, 842, 729], geP: [82, 56, 17], geU: [82 - 13, 56 - 23], stP: [18, 43, 11], sP: [98, 141, 28] };
const qy = a => [r1((a[0] / a[1] - 1) * 100), a[2] == null ? null : r1((a[0] / a[2] - 1) * 100)];
const ops = {
  verticalsHead: 'Segment revenue', geosHead: 'Segment profit (PBIT)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['Graphite and Carbon (₹707 cr)', ...qy(seg.ge)], ['Steel, Powmex (₹119 cr)', ...qy(seg.st)], ['Revenue from operations (₹826 cr)', ...qy(seg.tot)]],
  geos: [['Graphite and Carbon (₹82 cr)', ...qy(seg.geP)], ['G&C before inventory releases (~₹69 cr)', ...qy([...seg.geU, null])], ['Steel (₹18 cr)', ...qy(seg.stP)], ['All segments (₹98 cr)', ...qy(seg.sP)]],
  kpis: [
    ['Capacity utilisation, standalone (%)', '96', '104', 'Q2FY26: 99%. G&C revenue +3% QoQ on ~8% lower utilisation: realisation rose (not disclosed)'],
    ['EBITDA before MTM and releases (₹ cr)', `${act.under} (${r1(act.under / (act.rev + 4) * 100)}%)`, `${q1.under} (${r1(q1.under / (q1.rev - 42) * 100)}%)`, 'Margin on revenue before the mark-to-market item; Q2FY26 ₹50 cr (6.8%)'],
    ['G&C segment margin, PBIT (%)', r1(82 / 707 * 100).toFixed(1), r1(56 / 687 * 100).toFixed(1), `Before inventory releases ${r1(69 / 707 * 100)}% (${r1(33 / 687 * 100)}%); Q2FY26 ${r1(17 / 661 * 100)}%`],
    ['Steel segment margin, PBIT (%)', r1(18 / 119 * 100).toFixed(1), r1(43 / 111 * 100).toFixed(1), `Q1 was unusually strong; Q2FY26 ${r1(11 / 64 * 100)}%`],
    ['Raw materials (% of revenue)', r1((417 + 2 - 32) / 826 * 100).toFixed(1), r1((360 + 2 - 6) / 842 * 100).toFixed(1), 'Materials, traded goods and stock change; input costs up (Chairman)'],
    ['Unallocated costs (₹ cr)', '39', '20', 'Other income ₹106 cr less the ₹67 cr net unallocated income in segment reporting; not explained'],
    ['Inventory write-down, consolidated (₹ cr)', '20', '24', 'Standalone ₹9 cr (₹22 cr): ₹13 cr released; German write-down in the exceptional'],
    ['Net cash (₹ cr)', '3,827', '3,939', 'Cash and investments ₹4,101 cr, debt ₹274 cr; H1 capex ₹219 cr, dividend ₹137 cr'],
  ],
  src: [SRC.res, SRC.ppt],
};

const quotes = [
  ['K K Bangur, Chairman', 'Graphite electrode prices have shown some improvement during the quarter, supported by a continued recovery in demand. However, higher input costs have limited the extent of margin expansion.', 'ppt'],
  ['K K Bangur, Chairman', 'The USA recently imposed preliminary tariffs on graphite electrodes, but given the Company\'s geographically diversified export revenue base, this will not have any material impact.', 'ppt'],
  ['K K Bangur, Chairman', 'Against this backdrop and ongoing industry consolidation, Graphite India remains optimistic about the medium term outlook for graphite electrodes.', 'ppt'],
  ['Company, note 2(a) to the consolidated results', 'The closure is being undertaken considering the continuing adverse business conditions and lack of competitiveness of these operations.', 'res'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count (no minorities).
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const S0 = A0.segments[0], S1 = A.segments[0]; // margins: estimates table row above, so not repeated as a driver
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
    ['Graphite and Carbon revenue (₹ cr)', A0.revenueBuild.ge, A.revenueBuild.ge],
    ['Steel revenue (₹ cr)', A0.revenueBuild.steel, A.revenueBuild.steel],
    ['Others revenue (₹ cr)', A0.revenueBuild.others, A.revenueBuild.others],
    ['Other income (₹ cr)', A0.otherIncome, A.otherIncome],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k), so = mth('sotp'), pe = mth('pe'), dcf = mth('dcf');
const P = V.sotp.parts, opP = P[0], ncP = P[1], gtP = P[2];
const up = r1((V.tp / PX - 1) * 100), rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const impl = (PX * sh - ncP.value - gtP.value) / opP.mult; // Sep-28E EBITDA the price implies at our multiple
const sep28 = r1(opP.metric), epsCut = i => Math.round((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'GRAPHITE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-03', price: PX, priceDate: DATE,
  rating, tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Electrodes improve, but from a lower base than we thought: Q1 held a ₹42 cr investment gain. EBITDA cut ~20%; downgrade to SELL',
  verdict: `A 28% miss on operating EBITDA (₹83 cr, a 10.0% margin against our 14.4%), and our starting point was wrong. We cut FY28-29E EPS by ${Math.abs(epsCut(1))}% and the target by ${Math.abs(Math.round((V.tp / prev.tp - 1) * 100))}% to ₹${n0(V.tp)}; at ₹${PX} the stock is ${Math.abs(Math.round(up))}% above it: SELL (from HOLD).`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+13% YoY, −2% QoQ), ${r1((act.rev / est.rev - 1) * 100)}% above our path. Graphite and Carbon ₹707 cr (+7% YoY, +3% QoQ) on 96% utilisation (104% in Q1), so realisation rose; Steel ₹119 cr (+86% YoY).`,
    `Operating EBITDA ₹83 cr (10.0%) against our ₹${n0(est.ebitda)} cr (14.4%). Before a ₹4 cr mark-to-market loss in revenue and a ₹13 cr inventory release it was ~₹${act.under} cr (8.9%). PAT to owners ₹96 cr after a ₹22 cr charge for closing two German units; before it ~₹118 cr, ${r1((act.patPre / est.pat - 1) * 100)}% above our ₹${n0(est.pat)} cr only because other income (₹106 cr) beat our ₹${n0(est.oi)} cr.`,
    `Our error: Q1 was weaker than we said. Of its ₹45 cr of "Others" revenue, ₹42 cr was a mark-to-market gain on investments held by the NBFC subsidiary (results note 3), not operations. With the ₹23 cr inventory release also out, Q1 EBITDA was ~₹${q1.under} cr (9.9%), not the 14.4% we built FY27E on.`,
    `What changed: EBITDA margin ${S1.marginPct.join(' / ')}% for FY27-29E (was ${S0.marginPct.join(' / ')}%); EPS down ${Math.abs(epsCut(0))}% / ${Math.abs(epsCut(1))}% / ${Math.abs(epsCut(2))}%. Same 15.5x Sep-28E EV/EBITDA plus net cash: target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}).`,
  ],
  results, ops, quotes,
  view: [
    `The initiation case was that FY27 would be the first year since FY22 in which the electrode business earns a normal margin, with Q1 (17.1% reported, ~14.4% before an inventory release) as the evidence. That evidence was weaker than we said: Q1's operating EBITDA included a ₹42 cr mark-to-market gain on the NBFC subsidiary's investments, booked in revenue under "Others". Before it and the ₹23 cr release, Q1 was ~₹${q1.under} cr (9.9%); Q2 is about the same (~₹${act.under} cr, 8.9%). The recovery is real but the group earns ~10%, not ~15%.`,
    'What is improving is the electrode business. Graphite and Carbon segment profit was ₹82 cr (₹56 cr in Q1, ₹17 cr a year ago), ~₹69 cr before inventory releases against ~₹33 cr. Utilisation fell to 96% from 104% while segment revenue rose 3%, so realisation went up, as the Chairman says; input costs rose too (materials 46.9% of revenue, 42.3% in Q1). The group was held back by Steel (₹18 cr from ₹43 cr) and by unallocated costs (~₹39 cr from ~₹20 cr, not explained). Closing the German units (₹22 cr exceptional) removes a loss-maker from H2.',
    `New numbers: revenue ₹${n0(F.sales[0])} / ${n0(F.sales[1])} / ${n0(F.sales[2])} cr for FY27-29E (about unchanged: more Steel, no mark-to-market in "Others"). EBITDA ₹${n0(F.ebitda[0])} cr in FY27E = H1 ₹227 cr reported (incl. ₹65 cr of mark-to-market and releases) + H2 ~₹196 cr (11.2%); ₹${n0(F.ebitda[1])} / ${n0(F.ebitda[2])} cr in FY28-29E (15.5% / 16.5%): the initiation's steps (price +3% / +2%, volume +12% / +6% as the new phases fill, the cost programme) from an ~11% exit level instead of ~15%. FY27E other income ₹340 cr (H1 ₹203 cr). EPS ₹${ne.map(v => v.toFixed(1)).join(' / ')} (was ₹${oe.map(v => v.toFixed(1)).join(' / ')}).`,
    `Why SELL: at our 15.5x, the ₹${PX} price needs Sep-28E EBITDA of ~₹${n0(impl)} cr, a ~${Math.round(impl / ((F.sales[1] + F.sales[2]) / 2) * 100)}% margin; we forecast ₹${n0(sep28)} cr. The group made 10% in Q2 and its electrode segment ~13% before depreciation (our estimate). It is ${r1(PX / ne[1])}x our FY28E EPS.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${opP.mult}x Sep-28E EBITDA ₹${n0(opP.metric)} cr + net cash ₹${n0(ncP.value)} cr (Sep-27E) − GrafTech ₹${Math.abs(gtP.value)} cr`, Math.round(so.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 15.5x Sep-28E consolidated EBITDA before inventory write-downs (derived at initiation from Graphite India's own forward EV/EBITDA since Apr-2021, trough years left out, × the steel set's move), plus net cash at Sep-27E and the GrafTech stake at market less 20% (not re-marked). Five weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(up))}% below the 4-Nov-2026 close of ₹${PX}. The stock fell ${r1((PX2 - PX3) / PX2 * 100)}% on 3-Nov (results came out during market hours) and ${r1((PX3 - PX) / PX3 * 100)}% on 4-Nov.`,
    scen: [['Bear', SC.bear.tp, '13x; margins stay near H1 (9.5-10.5%): price gains fade, input costs and US duties bite'], ['Base', V.tp, '15.5x Sep-28E'], ['Bull', SC.bull.tp, '15.5x; GrafTech-led price increases stick, margins 19.5-20.5% (our old base)']],
  },
  risks: [
    'Upside risk to our SELL: electrode prices keep rising (GrafTech\'s announced 30%+ increase sticks; Q2 realisation already rose), taking Graphite and Carbon margins past 20% faster than we assume.',
    'Treasury: ~₹4,100 cr of cash and investments earned ₹203 cr in H1; fair-value gains are volatile and can swing quarterly profit both ways.',
    'Downside: US preliminary tariffs on graphite electrodes (management: no material impact); needle coke and other input costs; Chinese supply.',
    'Capital allocation: the ₹46.5 bn plan (incl. ₹34.5 bn for anodes) is not in our numbers and would consume much of the net cash.',
    'Reading the numbers: mark-to-market on the NBFC subsidiary\'s investments (in revenue), inventory write-downs and releases, and German closure costs make quarterly EBITDA hard to read.',
  ],
  estimates,
  keyFinNote: 'FY27E includes H1\'s ₹38 cr mark-to-market gain in revenue and ₹27 cr of inventory releases, and excludes the ₹22 cr Q2 exceptional charge.',
  asOfNote: `Written with information public by the close on 4-Nov-2026: the 3-Nov-2026 results (board meeting 11:45-13:45 IST) and earnings presentation, results-day news, and the 4-Nov closing price (Screener.in daily series). No earnings call before 4-Nov is used and no pre-results consensus was found.`,
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`GRAPHITE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; implied Sep-28E EBITDA ${Math.round(impl)}`);

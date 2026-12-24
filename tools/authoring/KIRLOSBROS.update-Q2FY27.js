// Kirloskar Brothers Q2FY27 (Jul-Sep 2026; March year-end) results update, dated 29-Oct-2026: results approved and filed on
// Tuesday 27-Oct-2026 after the close (investor deck filed with BSE/NSE at 18:39 IST; slide 10 refiled 28-Oct, 11:19 IST),
// earnings call on the afternoon of Wednesday 28-Oct-2026 (start time not on file); 29-Oct is the first trading day after the
// call (as ABDL, ACC, BLS). Writes data/raw/KIRLOSBROS/research/updates/Q2FY27.json, read by public/update.html. New estimates,
// target and scenarios come from data/models/KIRLOSBROS.json; old estimates are the initiation's (history.json); old drivers from
// public/frozen/KIRLOSBROS.json. Usage: node src/model.js KIRLOSBROS && node tools/authoring/KIRLOSBROS.update-Q2FY27.js && node src/model.js KIRLOSBROS
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'KIRLOSBROS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'KIRLOSBROS.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'KIRLOSBROS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`KIRLOSBROS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OA = FZ.research.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;
// The engine's price series is Screener's weekly chart (₹1,597.60 on 23-Oct); the 29-Oct close is the NSE bhavcopy's.
const PX = 1624.5, PXDATE = '2026-10-29';
const upside = (V.tp / PX - 1) * 100, PXS = PX.toLocaleString('en-IN', { minimumFractionDigits: 2 });

// Sources (all public by the close on 29-Oct-2026). The call transcript was filed later (4-Nov-2026): it is used only for the
// wording of what was said on the 28-Oct call.
const SRC = {
  res: { t: 'Kirloskar Brothers unaudited consolidated and standalone results, quarter and half-year ended 30-Sep-2026 (board meeting 27-Oct-2026, after market hours), as reported by Free Press Journal (27-Oct-2026)', url: 'https://www.freepressjournal.in/business/kirloskar-brothers-reports-1157-rise-in-q2-consolidated-net-profit-revenue-surges-2423' },
  ppt: { t: 'Kirloskar Brothers investor presentation, Q2 & H1FY27 (filed with BSE/NSE 27-Oct-2026, 18:39 IST; slide 10 corrected 28-Oct-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=7fa22db5-73aa-47eb-8270-36ae0089eba1.pdf' },
  call: { t: 'Kirloskar Brothers Q2 & H1FY27 earnings call, 28-Oct-2026 (afternoon; transcript later filed with NSE)', url: 'https://nsearchives.nseindia.com/corporate/KIRLOSBROS_04112026112520_Earnings_Call_Transcript_Final_Signed.pdf' },
  nse: { t: 'NSE equity bhavcopies, 27-29 Oct-2026 (KIRLOSBROS closes ₹1,551.40, ₹1,563.50, ₹1,624.50)', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261029_F_0000.csv.zip' },
  scr: { t: 'Screener.in consolidated quarterly results (Q2FY26, Q1FY27; profit for EPS, owners\' share)', url: 'https://www.screener.in/company/KIRLOSBROS/consolidated/' },
};

// GAM's implied Q2FY27 estimate: the initiation's FY27E less Q1 actuals (revenue ₹5,070 - 1,104.9 cr; Screener-basis EBITDA
// ₹624 - 115.8 cr), split on FY26's Q2-Q4 seasonality (revenue: Q2 ₹1,027.7 of ₹3,559.0 cr; EBITDA: Q2 ₹108.4 of ₹432.4 cr,
// so Q2 carries a lower margin than Q3-Q4, as in FY26). Below EBITDA: FY27E less Q1 over three quarters (depreciation ₹114 - 27.4,
// finance cost ₹33 - 8.1, other income incl. treasury, JV and minorities ₹78.8 - 14.8); tax 27%.
const q2w = 1027.7 / (1027.7 + 1116.2 + 1415.1), e2w = 108.4 / (108.4 + 142 + 182);
const est = { rev: (init.estimates.sales[0] - 1104.9) * q2w, ebitda: (init.estimates.ebitda[0] - 115.8) * e2w };
est.pbt = est.ebitda - (114 - 27.4) / 3 - (33 - 8.1) / 3 + (78.78 - 14.8) / 3;
est.pat = est.pbt * 0.73; est.eps = est.pat / sh;
// Actuals (₹ cr). EBITDA on the Screener basis = the company's EBITDA (₹143.2 cr, which includes other income) less other income
// (₹18.9 cr). PAT = owners' share (basic EPS ₹9.28 on 7.94 cr shares); reported PAT incl. minorities and the JV ₹74.7 cr.
const act = { rev: 1276.7, ebitda: 143.2 - 18.9, coE: 143.2, pat: 9.28 * 7.941, eps: 9.28, gm: 49.2 };
const q1 = { rev: 1104.9, ebitda: 130.6 - 14.8, coE: 130.6, pat: 8.39 * 7.941, eps: 8.39 };
const ly = { rev: 1027.7, ebitda: 123.5 - 15.1, coE: 123.5, pat: 68.9, eps: 68.9 / 7.941 }; // before the ₹2.8 cr exceptional gain
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA, Screener basis (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Company EBITDA, incl. other income (₹ cr)', a: act.coE, e: null, c: null, y: ly.coE, q: q1.coE, f: 'n0' },
    { k: 'PAT, owners\' share (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E less Q1 actuals, split on FY26's Q2-Q4 seasonality (Q2 ${r1(q2w * 100)}% of revenue, ${r1(e2w * 100)}% of EBITDA): revenue ₹${n0(est.rev)} cr at an ${r1(mg(est))}% EBITDA margin, PAT ₹${n0(est.pat)} cr. No pre-results consensus or broker preview was published (Axis Securities, the one broker with a standing target, issued none we could find). EBITDA on the Screener basis, which excludes other income (₹18.9 cr in Q2); the company's own EBITDA includes it (₹143.2 cr, 11.2%). Q2FY26 PAT and EPS before a ₹2.8 cr exceptional gain (reported ₹71.0 cr, EPS ₹8.94). EPS as reported (basic).`,
  src: [SRC.res, SRC.ppt, SRC.scr],
};

// Operating metrics: group companies (deck slide 10) and overseas units (slide 11), ₹ cr; company EBITDA includes other income.
// Q1FY27 = H1FY27 less Q2FY27.
const co = [['KBL standalone revenue', 799.1, 673.8, 650.5], ['KBL standalone EBITDA', 93.7, 92.0, 68.4], ['KPML revenue (motors, castings)', 238.9, 208.7, 153.2],
  ['KBIBV (overseas) revenue', 442.0, 401.8, 356.5], ['KBIBV EBITDA', 23.3, 20.7, 32.0], ['Revenue, consolidated', act.rev, q1.rev, ly.rev]];
const ov = [['SPP UK revenue', 210.6, 193.2, 151.1], ['SPP UK EBITDA', 1.2, -0.9, 9.1], ['SPP USA revenue', 170.6, 161.2, 139.6], ['SPP USA EBITDA', 19.9, 25.9, 21.0],
  ['Thailand + Singapore revenue', 34.3, 32.0, 42.3], ['Dutch group revenue', 14.5, 7.5, 8.0]];
const row = s => [`${s[0]} (₹${r1(s[1]).toLocaleString('en-IN')} cr)`, s[2] > 0 ? r1(pct(s[1], s[2])) : null, s[3] > 0 ? r1(pct(s[1], s[3])) : null];
const ops = {
  verticalsHead: 'Group companies, Q2FY27 (₹ cr; company EBITDA incl. other income)', geosHead: 'Overseas units (KBIBV), Q2FY27 (₹ cr)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: co.map(row),
  geos: ov.map(row),
  kpis: [
    ['Order intake, consolidated (₹ cr)', '2,047', '1,395', '+68% YoY, a record; domestic ₹1,402 cr, overseas ₹646 cr; "many orders of smaller size" (CMD)'],
    ['Pending orders, consolidated (₹ cr)', '4,628', '4,062', '+30% YoY; domestic ₹2,926 cr (+29%; excl. small pumps), overseas ₹1,701 cr (+32%)'],
    ['KBL pending orders: power (₹ cr)', '703', '599', '₹495 cr a year ago; nuclear orders for 10 primary-circuit and 57 canned-motor pumps'],
    ['KBL pending orders: oil & gas (₹ cr)', '237', '178', 'Irrigation and water ₹1,041 cr (₹1,013 cr); marine and defence ₹94 cr (₹56 cr)'],
    ['Gross margin, company basis (%)', '49.2', '52.6', '53.6% in Q2FY26: copper, gun metal and steel; prices passed on with a lag'],
    ['KBL standalone EBITDA margin (%)', '11.7', '13.7', '10.5% in Q2FY26; standalone PAT ₹54.4 cr (+45% YoY)'],
    ['SPP UK EBITDA margin (%)', '0.6', '-0.5', '6.0% in Q2FY26: services still low, more lower-margin oil and gas jobs; H1 0.1%'],
    ['Small-pump revenue growth, YoY (%)', '12', '–', 'Half price, half volume (JMD); rivals short of supply (foundry closures, LPG shortage, wage code)'],
    ['Cash from operations, H1 (₹ cr)', '-58', '–', 'H1FY26: +₹106 cr. Working capital absorbed ₹184 cr: material and WIP for long-lead capital-goods orders'],
  ],
  src: [SRC.ppt, SRC.call, SRC.res],
};
const quotes = [
  ['Sanjay Kirloskar, Chairman & MD', 'We remain confident of delivering double-digit revenue growth in FY27 over FY26 for our standalone businesses.', 'call'],
  ['Sanjay Kirloskar, Chairman & MD', 'While we are able to pass on and we are the price leaders and always the first ones to increase prices, we expect this to get moderated in the next few quarters.', 'call'],
  ['Sanjay Kirloskar, Chairman & MD', 'There was no such single large order. I mean, nothing material as it is defined. So these are many orders of smaller size that have been received.', 'call'],
  ['Alok Kirloskar, MD, Kirloskar Brothers International B.V.', 'With the intake of oil and gas projects, which, of course, have lower margins as well as higher ERE to execute those projects, the margins may not recover next year.', 'call'],
  ['Alok Kirloskar, MD, Kirloskar Brothers International B.V.', 'I think that it will be better than H1. When you say materially, I don\'t know what you mean by that, but definitely noticeably it should be better than H1.', 'call'],
  ['Rama Kirloskar, Joint MD', 'We do have large consignments that are yet to go out. And that\'s one of the reasons why the inventory is also a bit higher.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const ch = i => r1(pct(ne[i], oe[i]));
const YS = ['FY26', 'FY27E', 'FY28E', 'FY29E'];
const gl = (B, f) => [1, 2, 3].map(i => r1(pct(f(B[YS[i]]), f(B[YS[i - 1]])))); // growth of a company line per year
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
    ['Revenue growth (%)', OA.revenueGrowth.map(r1), AS.revenueGrowth.map(r1)],
    ['KBL standalone growth (%)', gl(OA.businessLines, b => b.kbl), gl(AS.businessLines, b => b.kbl)],
    ['KBIBV (overseas) growth (%)', gl(OA.businessLines, b => b.kbibv), gl(AS.businessLines, b => b.kbibv)],
    ['EBITDA margin (%)', OA.ebitdaMargin, AS.ebitdaMargin],
    ['Finance cost (₹ cr)', OA.interest, AS.interest],
    ['Tax rate (%)', OA.taxRate, AS.taxRate],
  ],
};
const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = Math.round(upside), rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const win = Math.round(32.5 * pe.metric / 5) * 5; // post-Apr-2023 window sensitivity (initiation: 32.5x)
const tpc = r1(pct(V.tp, prev.tp)), mE = F.ebitda.map((v, i) => r1(v / F.sales[i] * 100));
const out = {
  symbol: 'KIRLOSBROS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price: PX, priceDate: PXDATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Record orders and +24% revenue, but metals and SPP UK cut the margin. EPS trimmed 4-10%; TP ₹${n0(V.tp)}, SELL retained`,
  verdict: `Revenue beat our path by ${r1(pct(act.rev, est.rev))}%, but the EBITDA margin missed by ~${Math.round((mg(est) - mg(act)) * 100 / 10) * 10} bp and PAT by ${r1(-pct(act.pat, est.pat))}%. We raise revenue ~4% on a record order book and cut margins 70-120 bp: FY27-29E EPS falls ${Math.round(-ch(2))}-${Math.round(-ch(0))}% and the target ${Math.round(-tpc)}% to ₹${n0(V.tp)}. At ₹${PXS} the target is ${-up}% below the price: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+24.2% YoY, +15.6% QoQ), ${r1(pct(act.rev, est.rev))}% above our ₹${n0(est.rev)} cr. KBL standalone +23% (small pumps +12%, half price and half volume; capital goods for power, oil and gas, fertiliser), KPML +56%, overseas +24% (SPP UK +39% on oil and gas jobs and currency, SPP USA +22%). Order intake was a record ₹2,047 cr (+68%); pending orders ₹4,628 cr (+30%).`,
    `EBITDA ₹${n0(act.ebitda)} cr on our basis (excl. other income), a ${r1(mg(act))}% margin against our ${r1(mg(est))}% and 10.5% a year ago. Gross margin fell ~440 bp YoY (copper, gun metal, steel); SPP UK earned 0.6% (6.0%) and SPP USA 11.7% (15.1%), while KBL standalone rose to 11.7% (10.5%). PAT ₹${n0(act.pat)} cr (+7% YoY before the base's exceptional gain), ${r1(-pct(act.pat, est.pat))}% below our path; no consensus was published.`,
    'Cash is the other soft spot: H1 operating cash flow was -₹58 cr (+₹106 cr in H1FY26) as inventory and WIP were built for long-lead capital-goods orders, and finance cost rose 51% YoY to ₹9.8 cr. Management expects the consignments to ship, and inventory to fall, in the coming months.',
    `What changed: revenue up ~4% (FY27E +${r1(F.salesGrowth[0])}%); EBITDA margin ${mE.join(' / ')}% (was ${OA.ebitdaMargin.map(v => v.toFixed(1)).join(' / ')}%); higher finance cost and tax. EPS cut ${-ch(0)}% / ${-ch(1)}% / ${-ch(2)}% for FY27-29E. The 19.5x Sep-28E P/E is unchanged; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}).`,
  ],
  results, ops, quotes,
  view: [
    `The initiation's case was a strong franchise priced for its best years, with SPP UK the swing factor. Q2 strengthens the first half of that case and weakens the second. Orders and revenue are running well ahead of our numbers: H1 revenue +18.7% against the +11.7% we had for FY27E, and pending orders rose YoY in every standalone sector. But the margin went the other way: H1 EBITDA margin 10.1% (11.0% in H1FY26), with metal costs passed on only with a lag and SPP UK near break-even for a second quarter. The MD now says UK margins "may not recover next year".`,
    `Revenue: FY27E ₹${n0(F.sales[0])} cr (+${r1(F.salesGrowth[0])}%; was ₹${n0(old.sales[0])} cr). KBL standalone +13.5% (was +11%: H1 +15.9%, pending orders +25% YoY, guidance "double-digit"), KPML +30% (was +15%; H1 +47%), overseas +18% (was +13%; H1 +21.6% incl. currency, overseas pending orders +32%). That needs H2 growth of ~13% against H1's 19%, as the currency tailwind fades. FY28-29E growth rates are unchanged, so revenue is ~4% higher in every year.`,
    `Margin: FY27E ${mE[0]}% (was ${OA.ebitdaMargin[0]}%), i.e. H2 at ~12.0% against 12.8% in H2FY26: H2 is seasonally stronger and the price increases catch up, but UK services return only "partially" in the next two quarters. FY28E ${mE[1]}% and FY29E ${mE[2]}% (were 13.0% / 13.3%), still below FY25's 13.6%: the mix tilts to lower-margin oil and gas jobs overseas and nuclear and thermal orders will be priced competitively (CMD). Finance cost rises to ₹38-40 cr and the tax rate to 28.5% in FY27E (UK losses get no tax credit).`,
    `Why still SELL: the target falls ${Math.round(-tpc)}% and the stock is 8% below our initiation price, but at ₹${PXS} it trades at ${r1(PX / pe.metric)}x Sep-28E EPS against the 19.5x from KBL's own five-year history. The window flag from the initiation stands: on the post-Apr-2023 median (32.5x) the target would be ₹${n0(win)}, a BUY. A record order book makes that higher multiple easier to argue for, but Q2 shows the earnings are not yet following the orders.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${AS.dcf.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 19.5x P/E on Sep-28E EPS, derived at initiation from KBL's 18.0x one-year-forward P/E median since Apr-2021 (EPS before exceptional items) raised 8.6% for the pump and capital-goods peers' five-year move; the street (Axis Securities) also values the stock on P/E. A month on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${-up}% below the 29-Oct-2026 close of ₹${PXS}. The stock closed at ₹1,551.40 on 27-Oct before the results, rose 0.8% on 28-Oct (the call) and 3.9% on 29-Oct; it was ₹${prev.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })} at our initiation.`,
    scen: [['Bear', SC.bear.tp, '11x: metals keep squeezing gross margin, SPP UK stays near break-even, water-scheme payments stall; margin ~11%'], ['Base', V.tp, '19.5x Sep-28E'], ['Bull', SC.bull.tp, '35.5x: power, nuclear and data-centre orders convert fast, metal costs ease, UK services return; margin above 13.6%']],
  },
  risks: [
    'Upside: the record order book converts faster and price increases restore the gross margin; H2 margin above 12%.',
    'Upside: a win in NPCIL\'s primary-coolant-pump tender (KBL says it now meets the material requirements) or the US data-centre framework agreement being signed.',
    'Upside: the market keeps paying the post-FY23 multiple (~32x), the window flag in our initiation.',
    'Downside: metal prices keep rising; oil and gas mix and wage costs keep SPP UK near break-even into FY28.',
    'Downside: working capital (H1 operating cash flow negative), slow government water payments, and the family dispute.',
  ],
  estimates,
  keyFinNote: 'EBITDA on the Screener basis (excludes other income; the company\'s own EBITDA includes it); PAT and EPS are the owners\' share.',
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the 27-Oct-2026 results (as reported on results day) and investor presentation (filed 27-Oct after market hours, slide 10 corrected 28-Oct), the earnings call held on the afternoon of 28-Oct-2026, and the NSE closing prices of 27-29 Oct-2026. The call transcript was filed later and is used only for the wording of what was said on 28-Oct. No pre-results consensus or broker preview was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`KIRLOSBROS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${PX} on ${PXDATE}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} (${r1(mg(est))}%) PAT ${Math.round(est.pat)} vs act ${act.rev}/${r1(act.ebitda)}/${r1(act.pat)}; EPS chg ${ch(0)}/${ch(1)}/${ch(2)}%; window ${win}`);

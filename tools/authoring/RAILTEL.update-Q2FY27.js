// RailTel Q2FY27 results update (dated 30-Oct-2026: the trading day after the 29-Oct-2026 earnings call; the
// results were declared on Sunday 25-Oct-2026, and the call carried the segment split, order book and ECL
// explanation). Started by Team B on 22-Dec, finished by Team A on 23-Dec-2026. Writes data/raw/RAILTEL/research/updates/Q2FY27.json, read by
// public/update.html. New estimates/target/scenarios come from data/models/RAILTEL.json; old estimates are the
// initiation's (history.json). Usage: node src/model.js RAILTEL && node tools/authoring/RAILTEL.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'RAILTEL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'RAILTEL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-30';
if (M.meta.asOf !== DATE) throw new Error(`RAILTEL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const g = (a, b) => (a != null && b ? r1((a / b - 1) * 100) : null);

// Sources (all public by the close on 30-Oct-2026). railtel.in did not answer automated requests, so the results
// statement is taken as reported on 26-Oct; the call was held 29-Oct-2026 (transcript filed with BSE later).
const SRC = {
  call: { t: 'RailTel Q2FY27 analyst/investor call (hosted by PL Capital), 29-Oct-2026; transcript filed with NSE/BSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=e404e344-2fd7-4d6a-b812-a7a8c594002e.pdf' },
  fpj: { t: 'Free Press Journal, 26-Oct-2026 11:13 IST: Q2FY27 standalone results (revenue, expenses, exceptional item, PAT, EPS, interim dividend)', url: 'https://www.freepressjournal.in/business/railtel-reports-10-profit-drop-in-q2-fy27-declares-1-interim-dividend-as-revenue-climbs-20' },
  scr: { t: 'Screener.in quarterly results (standalone; EBITDA = operating profit; other income after the ECL charge) and price series', url: 'https://www.screener.in/company/RAILTEL/' },
  seg: { t: 'Q2FY26 and Q1FY27 segment results (company results statements, as compiled at initiation in segments.json)', url: 'https://www.railtel.in/profile-4/financial-result.html' },
};

// GAM's implied Q2FY27 estimate = Q2FY26 segment revenue grown at the initiation's FY27E rates (telecom +10%,
// projects +24%); segment margins at the FY27E assumptions (telecom EBITDA 37.5%, project result 4.3%) less a
// quarter of FY27E unallocated (Rs60 cr); depreciation and lease interest a quarter of FY27E (Rs208 cr, Rs5 cr);
// other income before ECL a quarter of the FY27E total plus the ~Rs27 cr of annual ECL implied by the -Rs14 cr
// non-treasury line; ECL a quarter of that; tax 25.5%.
const est = { tel: 367.53 * 1.10, proj: 583.83 * 1.24 };
est.rev = est.tel + est.proj;
est.ebitda = est.tel * 0.375 + est.proj * 0.043 - 60 / 4;
est.oi = (17.07 + 27) / 4; est.ecl = 27 / 4;
est.pbtx = est.ebitda - 208 / 4 - 5 / 4 + est.oi;
est.pat = (est.pbtx - est.ecl) * (1 - 0.255); est.eps = est.pat / sh;
// Actuals: revenue 1,146.14, total income 1,149.06, total expenses 1,024.59 (incl. depreciation 53, interest 1),
// exceptional ECL 32.17, PAT 68.56, EPS 2.14 (FPJ); EBITDA 176 (Screener); segment revenue from the call.
const act = { rev: 1146.14, tel: 397, proj: 749.2, ebitda: 1146.14 - (1024.59 - 53 - 1), ecl: 32.17, pbtx: 1149.06 - 1024.59, pat: 68.56, eps: 2.14 };
const q1 = { rev: 893.27, tel: 360.81, proj: 532.46, ebitda: 132, ecl: 7.0, pbtx: 96, pat: 65.7, eps: 2.05 };
const yy = { rev: 951.36, tel: 367.53, proj: 583.83, ebitda: 154, ecl: 16.13, pbtx: 105 + 16.13, pat: 76.07, eps: 2.37 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yy.rev, q: q1.rev, f: 'n0' },
    { k: 'Telecom services (₹ cr)', a: act.tel, e: est.tel, c: null, y: yy.tel, q: q1.tel, f: 'n0' },
    { k: 'Project work services (₹ cr)', a: act.proj, e: est.proj, c: null, y: yy.proj, q: q1.proj, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yy.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yy), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT before ECL (₹ cr)', a: act.pbtx, e: est.pbtx, c: null, y: yy.pbtx, q: q1.pbtx, f: 'n0' },
    { k: 'PBT after ECL (₹ cr)', a: act.pbtx - act.ecl, e: est.pbtx - est.ecl, c: null, y: yy.pbtx - yy.ecl, q: q1.pbtx - q1.ecl, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yy.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yy.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'Standalone. GAM est. = Q2FY26 segment revenue grown at the initiation\'s FY27E rates (telecom +10%, projects +24%), FY27E segment margins (telecom EBITDA 37.5%, projects 4.3%), a quarter of FY27E unallocated costs, depreciation, other income and ECL (~₹7 cr; actual ₹32 cr, Q2FY26 ₹16 cr, Q1FY27 ₹7 cr), tax 25.5%. No pre-results consensus found for this PSU (thin coverage). ECL = expected-credit-loss provision on aged receivables, shown by RailTel as an exceptional item (other income net of it: −₹29 cr on Screener).',
  src: [SRC.fpj, SRC.call, SRC.scr, SRC.seg],
};

const h1 = { rev: act.rev + q1.rev, tel: act.tel + q1.tel, proj: act.proj + q1.proj, ebitda: act.ebitda + q1.ebitda, pat: act.pat + q1.pat };
const h1p = { rev: 744.4 + yy.rev, tel: 334.76 + yy.tel, proj: 409.05 + yy.proj, ebitda: 116 + yy.ebitda, pat: 66 + yy.pat };
const ob = 12282, obMultRev = ob / F.sales[0], obMultProj = ob / F.seg.proj.revenue[0];
const telNew = F.seg.tel.revenue[0], projNew = F.seg.proj.revenue[0], h2fy26 = { tel: 1500.69 - 334.76 - 367.53, proj: 2776.79 - 409.05 - 583.83 };
const ops = {
  verticalsHead: 'Segments and profit, Q2FY27', geosHead: 'First half (H1FY27)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    ['Telecom services (₹397 cr)', g(act.tel, q1.tel), g(act.tel, yy.tel)],
    ['  NLD bandwidth (₹174 cr)', g(174, 144), null],
    ['  ISP incl. RailWire (₹110 cr)', g(110, 112), null],
    ['Project work services (₹749 cr)', g(act.proj, q1.proj), g(act.proj, yy.proj)],
    ['Revenue (₹1,146 cr)', g(act.rev, q1.rev), g(act.rev, yy.rev)],
    ['EBITDA (₹176 cr)', g(act.ebitda, q1.ebitda), g(act.ebitda, yy.ebitda)],
    ['PAT (₹69 cr)', g(act.pat, q1.pat), g(act.pat, yy.pat)],
  ],
  geos: [
    [`H1 revenue (₹${n0(h1.rev)} cr)`, null, g(h1.rev, h1p.rev)],
    [`H1 telecom (₹${n0(h1.tel)} cr)`, null, g(h1.tel, h1p.tel)],
    [`H1 projects (₹${n0(h1.proj)} cr)`, null, g(h1.proj, h1p.proj)],
    [`H1 EBITDA (₹${n0(h1.ebitda)} cr)`, null, g(h1.ebitda, h1p.ebitda)],
    [`H1 PAT (₹${n0(h1.pat)} cr)`, null, g(h1.pat, h1p.pat)],
  ],
  kpis: [
    ['Order book (₹ cr)', '12,282', '11,747', `+4.6% QoQ; ${r1(obMultRev)}x our FY27E revenue, ${r1(obMultProj)}x FY27E project revenue`],
    ['  of which Indian Railways (₹ cr)', '2,873', 'n.a.', '~23% of the book; the rest is non-railway government work'],
    ['Orders received (₹ cr)', '770', '1,688', 'H1 ₹2,458 cr (Q2 = H1 less Q1)'],
    ['ECL charge (₹ cr)', '32.2', '7.0', 'H1 ₹39 cr vs ₹24 cr in all of FY26; "all government", no disputes'],
    ['PBT before exceptional (₹ cr)', '124', '96', '+29% QoQ; reported PBT ₹92 cr'],
    ['Project revenue executed, FY27 YTD (₹ cr)', '1,282', '532', 'Start-of-year guide ₹3,000-3,500 cr; management "still hopeful"'],
    ['Data-centre revenue target (₹ cr)', '~300 FY27 / 500 FY28', 'same', 'Noida 10 MW live ~May-2027; 2 edge DCs this year (was ~5)'],
    ['Kavach billing, FY27 (₹ cr)', '50-100', 'n.a.', 'Mostly Q4; FY28 "the major year"'],
    ['Interim dividend (₹/share)', '1.00', '–', 'Record date 30-Oct-2026 (the update date); payable by 20-Nov-2026'],
  ],
  src: [SRC.call, SRC.fpj],
};

const quotes = [
  ['Sanjai Kumar, CMD', 'Our expected credit loss number for this quarter, especially due to some debtors, is INR32 crores, which is unusual. It is not normal.', 'call'],
  ['Sanjai Kumar, CMD', 'No, there is no dispute in any of these. There are delays, of course ... I wouldn\'t say it is normal delay. It is delay more than normal.', 'call'],
  ['Sanjai Kumar, CMD', 'In the second half, generally ... our project execution gets expedited and accelerated during the second half. We are still hopeful that we will be able to meet those numbers, what we anticipated in the beginning of the financial year.', 'call'],
  ['Sanjai Kumar, CMD', 'This year we will make maybe around INR300 crores, and next year we are targeting for INR500 crores [data-centre revenue].', 'call'],
  ['Sanjai Kumar, CMD', 'The demand probably is not as per the anticipated this thing. And many government organizations are coming up with their own on-prem requirements [edge data centres].', 'call'],
  ['Sanjai Kumar, CMD', 'We are expecting INR50 crores to INR100 crores, somewhere in between ... \'27-\'28, is certainly going to be the major year for KAVACH installations and commissioning.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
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
    ['Telecom revenue growth (%)', [10, 12, 11], [8, 11, 11]],
    ['Project revenue growth (%, unchanged)', [24, 17, 14], [24, 17, 14]],
    ['Non-treasury other income net of ECL (₹ cr)', [-14, -16, -18], [-44, -20, -22]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside;
const cut = i => Math.abs(Math.round((ne[i] / oe[i] - 1) * 100));
const out = {
  symbol: 'RAILTEL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-25', price: M.price.last, priceDate: M.price.lastDate,
  rating: up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Operations ahead, a ₹32 cr bad-debt charge behind: FY27E EPS cut ${cut(0)}%, BUY retained, target ₹${n0(V.tp)}`,
  verdict: `Operating beat (EBITDA +${r1((act.ebitda / est.ebitda - 1) * 100)}% vs our path), PAT miss (${String(r1((act.pat / est.pat - 1) * 100)).replace('-', '−')}%) on an "unusual" ₹32 cr expected-credit-loss charge. We cut FY27E EPS by ${cut(0)}% and FY28E/FY29E by ${cut(1)}%/${cut(2)}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} the stock offers ${Math.round(up)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+20.5% YoY, +28.3% QoQ), 1.6% above our path: projects ₹749 cr (+28% YoY) carried it; telecom ₹397 cr (+8% YoY) was 2% light. NLD jumped to ₹174 cr (₹144 cr in Q1) on an armed-forces order; ISP/RailWire flat at ₹110 cr.`,
    `EBITDA ₹176 cr (+14% YoY), margin 15.3% (our 14.9%); PBT before exceptional items ₹124 cr (+29% QoQ). But a ₹32 cr ECL charge on aged government receivables (Q1: ₹7 cr) cut PAT to ₹${r1(act.pat)} cr (−10% YoY), 22% below our ₹${n0(est.pat)} cr.`,
    'Order book ₹12,282 cr (Q1 call: ₹11,747 cr), H1 orders ₹2,458 cr. H1 project revenue ₹1,282 cr (+29%) against a ₹3,000-3,500 cr FY27 guide, which management still hopes to meet on a stronger H2. Kavach bills only ₹50-100 cr in FY27.',
    'What changed: receivables quality (H1 ECL ₹39 cr vs ₹24 cr in all of FY26) and a slower edge-data-centre build. We cut telecom growth to 8% (FY27E) and 11% (FY28E) and raise the ECL drag; project growth and segment margins are unchanged, and so is the 25x Sep-28E P/E.',
  ],
  results, ops, quotes,
  view: [
    `The operating thesis is intact: project execution is running ahead of last year (H1 +29%), the order book keeps growing (₹12,282 cr, ${r1(obMultProj)}x our FY27E project revenue), and EBITDA came in above our path. The quarter's problem sits below EBITDA: RailTel books an expected-credit-loss provision on government receivables whose payment delay is "more than normal", and Q2's ₹32 cr is more than any full year's charge in FY24-26 (₹22-27 cr). Management says none is disputed and that provisions reverse on collection; we do not assume any reversal.`,
    `Telecom is the softer half. Growth of 8% YoY is below the 10% we had for FY27E: RailWire/ISP is flat under price competition, and only two edge data centres will open this year (about five were planned) because demand is below expectations and government buyers are building on-premise. The ₹300 cr / ₹500 cr data-centre revenue targets for FY27/FY28 stand, with Noida (10 MW) live around May-2027. We now model telecom +8% / +11% / +11% (H2FY27 +${r1((telNew - h1.tel) / h2fy26.tel * 100 - 100)}% YoY). We leave the 37.5% telecom margin alone: company EBITDA beat our path and the Q2 segment results were not available to us.`,
    `Projects: we keep +24% for FY27E (₹${n0(projNew)} cr), which needs H2 +${Math.round((projNew - h1.proj) / h2fy26.proj * 100 - 100)}% YoY after H1 +29%, a little short of the ₹3,500 cr top of the guide; FY28-29E unchanged, with Kavach (₹50-100 cr in FY27) the main FY28 driver. Net effect: FY27E PAT ₹${n0(F.pat[0])} cr (was ₹${n0(old.pat[0])} cr), FY28E ₹${n0(F.pat[1])} cr (was ₹${n0(old.pat[1])} cr). H2 PAT has to be ~₹${n0(F.pat[0] - h1.pat)} cr, in line with FY26 H2 (₹204 cr).`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, plus net treasury`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (25x P/E on Sep-28E EPS: RailTel's own forward-P/E median since 2021 adjusted for the railway-PSU de-rating, set at initiation); the quarter changes earnings, not the case for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 30-Oct-2026 close of ₹${n0(M.price.last)} (ex the ₹1 interim dividend). The stock was ₹229 on 23-Oct before the results and has fallen 16% since our initiation at ₹${n0(prev.price)}.`,
    scen: [['Bear', SC.bear.tp, '18.5x: telecom shrinks, project margin ~3.5%, ECL keeps rising'], ['Base', V.tp, '25x Sep-28E'], ['Bull', SC.bull.tp, '30x: data centres reach ₹500 cr, Kavach lifts projects and margins']],
  },
  risks: [
    'Receivables: further ECL charges (H1 ₹39 cr) if government payments stay slow; working capital absorbs cash.',
    `Project execution: our ₹${n0(projNew)} cr FY27E needs a strong H2 (+21% YoY); Kavach billing slips into FY28-29.`,
    'Telecom: RailWire price competition, NLD renewals, slower edge-data-centre demand.',
    'Low-margin mix: projects (4-5% segment margin) are ~65% of revenue and growing faster than telecom.',
    'PSU-stock sentiment: the stock trades with the railway-PSU basket and has de-rated sharply in 2026.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 30-Oct-2026: the 25-Oct-2026 results, results-day news, the 29-Oct-2026 earnings call, and the 30-Oct closing price (Screener.in). No broker note after the results was found; the last visible street view is ICICI Securities REDUCE, ₹300 (after the Q4FY26 results, 20x FY28E).',
  keyFinNote: 'RailTel\'s only exceptional item is its yearly expected-credit-loss (ECL) provision on aged receivables; we treat it as recurring and deduct it, inside other income, in both history and estimates.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`RAILTEL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} ebitda ${Math.round(est.ebitda)} pat ${Math.round(est.pat)} vs act ${Math.round(act.rev)} / ${Math.round(act.ebitda)} / ${act.pat}`);

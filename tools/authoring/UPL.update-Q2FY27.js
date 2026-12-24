// UPL Q2FY27 results update (dated 3-Nov-2026, the trading day after the 2-Nov-2026 results and call).
// Writes data/raw/UPL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/UPL.json; old estimates are the initiation's (history.json). Old D&A comes from the frozen
// initiation model (public/frozen/UPL.json).
// Usage: node src/model.js UPL && node tools/authoring/UPL.update-Q2FY27.js && node src/model.js UPL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'UPL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'UPL.json'), 'utf8'));
const FR = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'UPL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-03';
if (M.meta.asOf !== DATE) throw new Error(`UPL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by 3-Nov-2026). Results approved and the call held on 2-Nov-2026 (evening).
const SRC = {
  call: { t: 'UPL Q2 and H1FY27 earnings call, 2-Nov-2026 (transcript on upl-ltd.com)', url: 'https://www.upl-ltd.com/financial_result_and_report_pdfs/QIs5Ps8JR6TFa7RMTgG9adAtsDr85TaTXIGoLSwz/UPL--Q2-and-H1FY2027---Earnings-Call-Transcript.pdf' },
  ppt: { t: 'UPL Q2 and H1FY27 investor presentation, 2-Nov-2026 (BSE filing)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=e2744e2f-a37b-4275-8a9c-599b8af670da.pdf' },
  news: { t: '5paisa, "UPL Q2 FY27 profit falls 26% YoY to ₹452 crore; revenue at ₹11,860 crore", 2-Nov-2026', url: 'https://www.5paisa.com/blog/upl-q2-fy27-results-profit-revenue-september-2026' },
  scr: { t: 'Screener.in quarterly results, consolidated (statutory EBITDA = operating profit; Net Profit on the attributable basis); daily close 3-Nov-2026', url: 'https://www.screener.in/company/UPL/consolidated/' },
};

// GAM's Q2 estimate = each platform's Q2FY26 base grown at the initiation's FY27E platform growth, with the Q2FY26
// margin moved by the initiation's FY27E-vs-FY26 margin change (Corp 15.7%→16.2%, SAS 17.1%→20.0%, Advanta 25.2%→25.5%,
// SUPERFORM 12.2%→12.5%); eliminations +5%. Statutory EBITDA = company EBITDA less a quarter of FY27E unallocated
// (₹520 cr). PAT = statutory EBITDA + ¼ FY27E other income − ¼ FY27E interest − ¼ FY27E D&A, less 38% tax and minorities.
const q26 = { corp: [8625, 1260], sas: [911, 207], adv: [1669, 429], sf: [2799, 380], elimRev: 12019 - (8625 + 911 + 1669 + 2799) };
const path0 = { corp: [7, 0.5], sas: [5, 2.9], adv: [18, 0.3], sf: [10, 0.3] };
const est = { seg: {} };
for (const k of ['corp', 'sas', 'adv', 'sf']) {
  const [rev, eb] = q26[k], [g, dm] = path0[k], r = rev * (1 + g / 100), m = eb / rev * 100 + dm;
  est.seg[k] = { rev: r, ebitda: r * m / 100, m };
}
est.rev = Object.values(est.seg).reduce((s, x) => s + x.rev, 0) + q26.elimRev * 1.05;
est.co = Object.values(est.seg).reduce((s, x) => s + x.ebitda, 0);
est.stat = est.co - 520 / 4;
const oF = FR.forecast.F;
est.pat = (est.stat + oF.otherIncome[0] / 4 - oF.interest[0] / 4 - oF.dep[0] / 4) * (1 - 0.38);
est.eps = est.pat / sh;
const act = { rev: 11860, co: 2312, stat: 2068, pat: 421, eps: 4.99, corpRev: 7972, corpM: 13.6 };
const q2fy26 = { rev: 12019, co: 2205, stat: 1947, pat: 553, eps: 6.56, corpRev: 8625, corpM: 14.6 };
const q1 = { rev: 10181, co: 3812 - 2312, stat: 1367, pat: 10, eps: 0.12, corpRev: 14345 - 7972, corpM: (1615 - 1083) / (14345 - 7972) * 100 };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'UPL Corp revenue (₹ cr)', a: act.corpRev, e: est.seg.corp.rev, c: null, y: q2fy26.corpRev, q: q1.corpRev, f: 'n0' },
    { k: 'UPL Corp EBITDA margin (%)', a: act.corpM, e: est.seg.corp.m, c: null, y: q2fy26.corpM, q: q1.corpM, f: 'pct', bp: true },
    { k: 'EBITDA, company basis (₹ cr)', a: act.co, e: est.co, c: null, y: q2fy26.co, q: q1.co, f: 'n0' },
    { k: 'EBITDA margin, company (%)', a: act.co / act.rev * 100, e: est.co / est.rev * 100, c: null, y: q2fy26.co / q2fy26.rev * 100, q: q1.co / q1.rev * 100, f: 'pct', bp: true },
    { k: 'EBITDA, statutory (₹ cr)', a: act.stat, e: est.stat, c: null, y: q2fy26.stat, q: q1.stat, f: 'n0', note: 'After FX on trade balances and associate losses' },
    { k: 'PATMI (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E platform path applied to Q2FY26 (UPL Corp +7%, SAS +5%, Advanta +18%, SUPERFORM +10%; margins moved by the FY27E change), statutory EBITDA after ¼ of FY27E unallocated, 38% tax and minorities. No pre-results consensus found. Company EBITDA is UPL's own measure; statutory EBITDA (Screener) is after FX losses on trade balances and associate/JV losses (Q2: ₹244 cr). Reported PAT ₹452 cr before minorities; operational PATMI ₹422 cr (₹411 cr). Q2FY26 PATMI ₹553 cr included exceptional gains.`,
  src: [SRC.ppt, SRC.scr, SRC.news],
};

const ops = {
  // Page headers are fixed ("Industry vertical / Geography", "QoQ CC / YoY CC"): here they hold platforms and
  // regions with reported-currency growth (UPL does not give constant currency by platform or region).
  verticals: [['UPL Corp (intl. crop protection)', r1((7972 / 6373 - 1) * 100), -7.6], ['UPL SAS (India crop protection)', r1((921 / 1140 - 1) * 100), 1.1], ['Advanta (seeds, post-harvest)', r1((1875 / 1754 - 1) * 100), 12.3], ['SUPERFORM: active ingredients', null, 20.6], ['SUPERFORM: specialty chemicals', null, 49.8], ['SUPERFORM total', r1((3579 / 2919 - 1) * 100), 27.9], ['UPL Ltd (after eliminations)', r1((11860 / 10181 - 1) * 100), -1.3]],
  geos: [['North America', null, 19], ['Rest of world (Asia, Africa)', null, 19], ['Latin America', null, -8], ['India', null, -9], ['Europe', null, -12]],
  kpis: [
    ['Revenue bridge YoY', 'V −10% / P 0% / FX +9%', '–', 'UPL Corp: volume −16%, price −2%, FX +10%'],
    ['Contribution margin (%)', '42.9', '45.2', '+100 bp YoY on mix, despite input/freight costs'],
    ['Platform EBITDA margin: Corp / SAS / Advanta / SF (%)', '13.6 / 23.2 / 27.2 / 12.6', '8.3 / 29.7 / 20.4 / 12.3', 'YoY: −100 / +50 / +150 / −100 bp'],
    ['Share of associate/JV losses (₹ cr)', '~130', '83', 'Brazilian distributors; target breakeven to US$10 mn loss a year'],
    ['Net debt (US$ mn)', '2,993', '–', '+US$312 mn YoY; ND/EBITDA (TTM) 2.9x vs 2.7x'],
    ['Net working capital (days)', '145', '–', '+27 days YoY: inventory +16, receivables +4, payables −6'],
    ['FCFE adj. for seasonal WC, H1 (₹ cr)', '508', '–', 'H1FY26 ₹1,733 cr incl. ₹742 cr tax refund; capex + investment ~US$425 mn guided'],
    ['FY27 guidance (growth)', 'Rev 7-11%, EBITDA 10-14%', 'Same', 'Retained; H1 rev +4%, EBITDA +9%; assumes no worse El Niño, no West Asia escalation'],
    ['Corporate', '', '', 'Advanta to buy Misr Hytech (Egypt) for ~US$110 mn; US$400 mn of Dec-26 loan refinanced to FY32; S&P outlook positive'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Bikash Prasad, Group CFO', 'This quarter tested the resilience of our model. Agricultural markets faced an exceptionally difficult season across key geographies, and we made a conscious choice not to compromise on the quality of the business.', 'call'],
  ['Bikash Prasad, Group CFO', 'In Brazil and the wider Southern Cone, tight channel liquidity and restricted credit led to cautious just-in-time purchasing that has pushed demand later into the season.', 'call'],
  ['Bikash Prasad, Group CFO', 'At the end of H1, we are 4% revenue up and 9% EBITDA up. And H1 is relatively smaller ... as of now, subject to how the macro situations will unfold, we feel comfortable with the guidance that we have given.', 'call'],
  ['Bikash Prasad, Group CFO', 'We\'ll not be able to guide exactly, but our medium-term guidance remains 1.5x.', 'call'],
  ['UPL Corp management', 'We are definitely looking at volume increase now that the seasons have started in H2. But those volume increases will be softened by the cost, which is not coming down any time right now.', 'call'],
  ['Bikash Prasad, Group CFO', 'What we are reading and understanding from the people on the ground [is] that El Nino is going to become super El Nino ... FY28, I think it is difficult to give a guidance at this point in time.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.eps, ne = F.pat.map(p => p / sh);
const g = (a, i, base) => r1((a[i] / (i ? a[i - 1] : base) - 1) * 100);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA, statutory (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PATMI (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['UPL Corp revenue growth (%)', [7, 7, 6], [2, 7, 6]],
    ['UPL Corp EBITDA margin (%)', [16.2, 16.8, 17.2], [15.6, 16.3, 16.8]],
    ['SUPERFORM revenue growth (%)', [10, 10, 10], [16, 10, 10]],
    ['Unallocated + finance cost (₹ cr)', [3720, 3270, 2930], [4050, 3550, 3150]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), so = V.blend.methods.find(m => m.key === 'sotp'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const epsCut = i => Math.round((1 - ne[i] / oe[i]) * 100);
const out = {
  symbol: 'UPL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-02', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Margins hold, volumes don't: UPL Corp slips 8% as El Niño and tight credit hit Latin America. EPS cut ${epsCut(2)}-${epsCut(0)}%, HOLD retained`,
  verdict: `A miss on revenue (−10% vs our path) and statutory EBITDA (−16%), cushioned by margins. We cut FY27-29E EPS by ${epsCut(2)}-${epsCut(0)}% and the target by ${Math.round((1 - V.tp / prev.tp) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} that is ${r1(V.upside)}%: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (−1% YoY; volume −10%, price flat, FX +9%), 10% below our path. The shortfall is all UPL Corp: −8% (volume −16%) on El Niño in Brazil, Europe's heatwave and cash-strapped LatAm channels. Advanta +12% and SUPERFORM +28% (price pass-through) were strong.`,
    `Company EBITDA ₹${n0(act.co)} cr (+5%; margin 19.5%, +120 bp), the eighth straight quarter of margin gains. Statutory EBITDA ₹${n0(act.stat)} cr was 16% below our estimate: ₹244 cr of FX and associate losses (~₹130 cr from Brazilian JVs). PATMI ₹${act.pat} cr (−24% YoY; operational +3%).`,
    'Balance sheet went the wrong way: net debt US$2,993 mn (+US$312 mn YoY), working capital 145 days (+27), ND/EBITDA 2.9x. Positives: US$400 mn of the Dec-26 maturity refinanced to FY32, S&P outlook to positive.',
    `What changed: FY27 guidance (revenue +7-11%, EBITDA +10-14%) is retained but needs H2 revenue up ~9-15% after H1's +4%. We model UPL Corp +2% (was +7%) at a 60 bp lower margin and higher associate losses and interest; FY27E company EBITDA rises ~7%, below the guided range. The 12x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation said the margin recovery was real but the volume recovery unproven; Q2 confirms both halves. Mix (Advanta, SAS hyperscale brands, specialty chemicals), cost control (SG&A −2%) and price discipline lifted the company EBITDA margin to 19.5%. But UPL Corp lost 16% of volume and 2% of price, and contribution margin there fell 120 bp on input and freight costs that the industry could not pass on.',
    'H2 carries the year. UPL earns ~60% of revenue in H2, and management "feels comfortable" with guidance only "subject to the macro", with El Niño strengthening into March and costs not easing. Our FY27E assumes UPL Corp H2 revenue +4% at ~18% margin; FY27E statutory EBITDA ₹' + n0(F.ebitda[0]) + ' cr (was ₹' + n0(old.ebitda[0]) + ' cr). FY28-29E growth is unchanged, but from a lower base, with 40-50 bp lower Corp margins.',
    'Below EBITDA, the quarter was worse than the headline: associate losses of ~₹130 cr, net debt up US$312 mn and NWC up 27 days. We raise unallocated losses to ₹750 cr (FY27E) and finance costs by ₹100-150 cr a year: deleveraging slips by about a year. The reorganisation (UPL Global listing) and the Advanta IPO are not in our numbers; management would not comment on timing.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['Sum of the parts (cross-check)', 'Platforms on Sep-28E EV/EBITDA less minorities and net debt', Math.round(so.value)],
      ['DCF (cross-check)', `WACC ${r1(V.wacc)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (12x Sep-28E EPS: UPL's forward-P/E median ex-trough years, 16.6x, at the ~25% discount Indian agchem trades to its own history) and roll nothing forward: five weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(V.upside)}% vs the 3-Nov-2026 close of ₹${n0(M.price.last)}: inside the HOLD band. The SOTP and DCF stay well above P/E, the gap the reorganisation and listings are meant to close; we give no credit until they happen.`,
    scen: [['Bear', SC.bear.tp, '9x: El Niño drags into FY28, generic prices fall, debt does not come down'], ['Base', V.tp, '12x Sep-28E'], ['Bull', SC.bull.tp, '14x: volume recovery in H2 and FY28, listings narrow the holding-company discount']],
  },
  risks: [
    'Weather: a "super El Niño" through March 2027 would hit H2, UPL Corp\'s larger half, in Brazil and LatAm.',
    'Generic pricing and input/freight costs (West Asia): margin gains have come from mix and cost; price pressure persists.',
    'Balance sheet: net debt US$3 bn and 145 days of working capital; associate losses; factoring-dependent receivables.',
    'Corporate actions: the reorganisation into UPL Global and the Advanta IPO (upside if well received, governance debate if not); auditor change to EY.',
    'Upside risks: a quick channel restock in Brazil, crop prices (+25-35% YoY) lifting grower spend, faster SUPERFORM specialty growth.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 3-Nov-2026: the 2-Nov-2026 results, investor presentation and earnings call, results-day news, and the 3-Nov closing price (Screener.in daily series). No pre-results consensus was found; broker targets seen are pre-results except Motilal Oswal (₹580, 2-Nov-2026).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`UPL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} co EBITDA ${Math.round(est.co)} stat ${Math.round(est.stat)} PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS new ${ne.map(r1)} old ${oe}`);

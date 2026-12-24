// Info Edge (India) Q2FY27 results update (dated 29-Oct-2026, the trading day after the 28-Oct-2026 results, approved by the
// board at 11:40 IST; call 16:00 IST). Writes data/raw/NAUKRI/research/updates/Q2FY27.json, read by public/update.html.
// New estimates, target and scenarios come from data/models/NAUKRI.json; old estimates from history.json (initiation).
// The SOTP parts are re-derived first by NAUKRI.update-Q2FY27.val.js (same multiples; stakes at the 29-Oct closes).
// Usage: node tools/authoring/NAUKRI.update-Q2FY27.val.js && node src/model.js NAUKRI && node tools/authoring/NAUKRI.update-Q2FY27.js && node src/model.js NAUKRI
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NAUKRI', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NAUKRI.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`NAUKRI model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 29-Oct-2026).
const SRC = {
  bm: { t: 'Info Edge board-meeting outcome, standalone and consolidated results, press release and Q2FY27 earnings presentation incl. data sheet, filed with NSE/BSE 28-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/145c2d7a-e4d8-4426-b638-d4a61dd40f3b.pdf' },
  call: { t: 'Info Edge Q2FY27 earnings call, 28-Oct-2026 16:00 IST (live call; transcript later filed with NSE/BSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/ba48b19b-df01-4d0e-a769-564a6d0f2d62.pdf' },
  inc42: { t: 'Inc42, 28-Oct-2026 (consolidated PAT, interim dividend, share price on results day)', url: 'https://inc42.com/buzz/info-edge-q2-profit-jumps-87-yoy-to-₹650-cr-declares-₹3-interim-dividend/' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closes', url: 'https://www.screener.in/company/NAUKRI/consolidated/' },
};

// GAM's Q2 estimate = the initiation's FY27E path applied to Q2FY26 (same seasonality): each standalone segment's Q2FY26 revenue
// x (1 + FY27E growth) at the FY27E segment margin (Recruitment +14.5% at 59%, 99acres +15% at 1.5%, Jeevansathi + Shiksha +3%
// at 4%); corporate costs Rs25 cr (Rs100 cr a year); standalone other income Rs93 cr (Q1 run-rate, as the initiation stated);
// tax 25.17%. Consolidated adds subsidiaries/eliminations at Q2FY26 revenue +8% and -32% EBITDA margin; standalone D&A Rs24 cr and
// finance cost Rs5 cr reconcile operating PBT to EBITDA. Actuals: company data sheet (Rs mn / 10) and Screener (consolidated).
const seg = { rec: [558.2, 14.5, 59], re: [115.1, 15, 1.5], oth: [72.7, 3, 4] }; // Q2FY26 revenue, FY27E growth %, FY27E margin % (initiation)
const est = {};
for (const [k, [q, g, m]] of Object.entries(seg)) { est[k] = q * (1 + g / 100); est[k + 'Res'] = est[k] * m / 100; }
est.saRev = est.rec + est.re + est.oth; est.opPbt = est.recRes + est.reRes + est.othRes - 25; est.pbt = est.opPbt + 93; est.pat = est.pbt * (1 - 0.2517); est.eps = est.pat / 64.84;
est.resRev = 59.0 * 1.08; est.rev = est.saRev + est.resRev; est.ebitda = est.opPbt + 24.25 + 5.25 - 0.32 * est.resRev;
const act = { rev: 903.9, ebitda: 354, saRev: 841.7, rec: 632.3, recRes: 373.7, re: 134.3, reRes: -1.6, opPbt: 347.3, pbt: 432.3, pat: 334.2, eps: 5.15, billings: 822.3 };
const q1 = { rev: 881, ebitda: 341, saRev: 824.5, rec: 611.8, recRes: 356.4, re: 129.8, reRes: -2.1, opPbt: 333.9, pbt: 427.2, pat: 317.7, eps: 4.90, billings: 737.0 };
const py = { rev: 805, ebitda: 280, saRev: 746.0, rec: 558.2, recRes: 311.7, re: 115.1, reRes: -23.4, opPbt: 267.6, pbt: 350.0, pat: 264.5, eps: 4.08, billings: 729.0 };
const mg = (o, k, b) => o[k] / o[b] * 100;
const row = (k, key, f = 'n0', extra = {}) => ({ k, a: act[key], e: est[key] ?? null, c: null, y: py[key], q: q1[key], f, ...extra });
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    row('Consolidated revenue (₹ cr)', 'rev'),
    row('Consolidated EBITDA (₹ cr)', 'ebitda'),
    { k: 'Consolidated EBITDA margin (%)', a: mg(act, 'ebitda', 'rev'), e: mg(est, 'ebitda', 'rev'), c: null, y: mg(py, 'ebitda', 'rev'), q: mg(q1, 'ebitda', 'rev'), f: 'pct', bp: true },
    row('Standalone billings (₹ cr)', 'billings'),
    row('Standalone revenue (₹ cr)', 'saRev'),
    row('Recruitment revenue (₹ cr)', 'rec'),
    { k: 'Recruitment margin (%)', a: mg(act, 'recRes', 'rec'), e: mg(est, 'recRes', 'rec'), c: null, y: mg(py, 'recRes', 'rec'), q: mg(q1, 'recRes', 'rec'), f: 'pct', bp: true },
    row('99acres revenue (₹ cr)', 're'),
    row('Standalone operating PBT (₹ cr)', 'opPbt'),
    row('Standalone PAT before exceptional items (₹ cr)', 'pat'),
    row('Standalone EPS before exceptional items (₹)', 'eps', 'n2'),
  ],
  note: `GAM est. = the initiation's FY27E path on Q2FY26 (segment growth and margin; corporate costs ₹25 cr; other income ₹93 cr; tax 25.2%). Standalone PAT/EPS exclude exceptional items (Q1FY27: −₹72 cr). Reported consolidated PAT attributable to owners was ₹480 cr (EPS ₹7.40; ₹650 cr before minorities) and includes fair-value gains on the AIF portfolios, which we do not forecast. No published consensus was found.`,
  src: [SRC.bm, SRC.scr],
};

// Page template headings are the TCS pilot's ("Industry vertical / Geography, QoQ CC / YoY CC"): here the left table is segment
// revenue growth and the right one segment billings growth, both reported (not constant-currency), QoQ and YoY.
const pcg = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [['Recruitment (revenue)', pcg(632.3, 611.8), pcg(632.3, 558.2)], ['99acres (revenue)', pcg(134.3, 129.8), pcg(134.3, 115.1)], ['Jeevansathi (revenue)', pcg(39.5, 38.5), pcg(39.5, 33.9)], ['Shiksha (revenue)', pcg(35.5, 44.4), pcg(35.5, 38.8)], ['Standalone (revenue)', pcg(841.7, 824.5), pcg(841.7, 746.0)], ['Consolidated (revenue)', pcg(903.9, 881), pcg(903.9, 805)]],
  geos: [['Recruitment (billings)', pcg(613.8, 552.7), pcg(613.8, 545.0)], ['99acres (billings)', pcg(148.3, 110.1), pcg(148.3, 122.4)], ['Jeevansathi (billings)', pcg(39.7, 39.6), pcg(39.7, 33.5)], ['Shiksha (billings)', pcg(20.4, 34.6), pcg(20.4, 28.1)], ['Standalone (billings)', pcg(822.3, 737.0), pcg(822.3, 729.0)]],
  kpis: [
    ['Recruitment billings by client (YoY)', 'IT/BPM +3%, GCCs +7%, other sectors +18%, consultants +7%', 'H1: +9% / +19% / +16% / +5%', 'Renewal timing: underlying growth ~14-15% (management)'],
    ['Recruitment deferred revenue (₹ cr)', '1,144', '1,145', '+13% YoY; leads revenue by ~2 quarters'],
    ['AI products annualised run-rate (₹ cr)', '~240', 'n.a.', 'High single-digit share of Recruitment topline (AI-Rex, Talent Pulse, B2C AI tools)'],
    ['Candidate services (B2C) billings growth (%)', '37', '35', 'Paid conversion 2.7%; segment PBT margin 64%'],
    ['Billed corporate customers (000)', '46', '49', 'Recruitment India B2B; Q2FY26: 46'],
    ['Resumes on Naukri (mn)', '120', '118', 'Resumes modified daily 902k (Q1: 859k)'],
    ['99acres paid listings (000)', '1,072', '1,066', 'Traffic time share 49% (web); enquiries +33% YoY'],
    ['99acres cash from operations (₹ cr)', '22', '~(19)', 'Q2FY26: ₹2 cr; management expects positive operating cash in FY27'],
    ['Cash incl. wholly owned subsidiaries (₹ cr)', '4,976', '5,034', 'After the FY26 final dividend; interim DPS ₹3 (record date 6-Nov-2026)'],
  ],
  src: [SRC.bm, SRC.call],
};

const quotes = [
  ['Hitesh Oberoi, MD & CEO', 'As we indicated in our billing update earlier this month, the timing of customer renewals affected reported growth this quarter. Adjusting for these timing differences, we estimate underlying growth at around 15% in Q1 and around 14% to 15% in Q2.', 'call'],
  ['Hitesh Oberoi, MD & CEO', 'We expect 99acres to generate positive operating cash for FY27, with cash generation strengthening over time.', 'call'],
  ['Hitesh Oberoi, MD & CEO', 'That gives me a lot of confidence that we\'ve now got a second big growth engine in the form of 99acres.', 'call'],
  ['Hitesh Oberoi, MD & CEO', 'Margins are not really our focus right now. Inherently, the product is high gross margin. I don\'t think margins will go down.', 'call'],
  ['Hitesh Oberoi, MD & CEO', 'AI-driven changes in search behaviour have reduced the referral traffic Shiksha relied on ... Our focus is on returning Shiksha to growth while keeping losses contained during the transition.', 'call'],
  ['Hitesh Oberoi, MD & CEO', 'I will be stepping down as Managing Director and CEO at the close of business on December 2nd, after nearly 27 years at InfoEdge, and Sanjeev will take on the role of Executive Vice Chairman, Managing Director and Group CEO from the 3rd of December.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const sg = k => AS.segments.find(s => s.key === k);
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
    ['Recruitment revenue growth (%)', [14.5, 13, 12], sg('rec').growth],
    ['99acres revenue growth (%)', [15, 17, 17], sg('re').growth],
    ['99acres segment margin (%)', [1.5, 7, 12], sg('re').marginPct],
    ['Jeevansathi + Shiksha growth (%)', [3, 8, 9], sg('oth').growth],
    ['Other income (₹ cr)', [380, 410, 440], AS.otherIncome],
  ],
};
const epsChg = i => r1((ne[i] / oe[i] - 1) * 100);

const parts = AS.valuation.parts, P = k => parts.find(p => p.name.startsWith(k));
const ps = v => Math.round(v / sh);
// Initiation base parts (Rs cr, 30-Sep-2026): Recruitment 30,493, 99acres 2,672, JS+Shiksha 716, Eternal 38,386, PB Fintech 6,116, discount -4,005, cash 5,034.
const opChg = ps(P('Recruitment').adj.base + P('99acres').adj.base + P('Jeevansathi').adj.base - (30493 + 2672 + 716));
const stChg = ps(P('Eternal').adj.base + P('PB Fintech').adj.base + P('Less').adj.base - (38386 + 6116 - 4005));
const cashChg = ps(P('Cash').adj.base - 5034);
const out = {
  symbol: 'NAUKRI', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: '99acres turns into a growth engine as Naukri slows; CEO change. Estimates trimmed 2-3%, HOLD retained',
  verdict: `A small miss: operating PBT ${Math.abs(r1((act.opPbt / est.opPbt - 1) * 100))}% and consolidated EBITDA ${Math.abs(r1((act.ebitda / est.ebitda - 1) * 100))}% below our path on slower Recruitment and a 99acres still at breakeven. We cut FY27-29E EPS by ${Math.abs(epsChg(2))}-${Math.abs(epsChg(0))}%; a higher Eternal price lifts the target ${r1((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}. At ₹${n0(M.price.last)} the upside is ${Math.round(V.upside)}%: HOLD.`,
  takeaways: [
    `Recruitment revenue ₹632 cr (+13.3% YoY), ~1% below our path; billings +12.6% (H1 +14.9%) as renewals shifted. IT/BPM billings slowed to +3% and GCCs to +7% in Q2 (H1: +9% / +19%). Margin 59.1% (our 59%), up 325 bp YoY; AI products now a ~₹240 cr run-rate.`,
    `99acres billings accelerated to +21.2% (Q1 +16.5%) and revenue +16.7%; the loss shrank to ₹1.6 cr (₹23 cr a year ago) with ₹22 cr of operating cash. Shiksha keeps shrinking (billings −27%) as AI search cuts its traffic.`,
    `Standalone operating PBT ₹347 cr (+29.8% YoY) vs our ₹${n0(est.opPbt)} cr; PAT before exceptional items ₹334 cr, in line (lower other income). Consolidated revenue ₹904 cr (+12.2%), EBITDA ₹354 cr (39.2%).`,
    'What changed: Hitesh Oberoi steps down as MD & CEO on 2-Dec-2026; co-founder Sanjeev Bikhchandani becomes Group CEO with no successor named. We trim Recruitment FY27E growth to 13.5%, raise 99acres growth, cut Shiksha and other income; multiples unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the two halves of our initiation thesis. Recruitment is a steady ~13-15% grower at ~59% margins, now with a visible AI revenue line, but hiring by IT services and, this quarter, the large GCCs is soft; reported billings growth (12.6%) is below the 14-15% management calls underlying. 99acres is the positive surprise: billings growth has accelerated for two quarters and the business is at breakeven a year after a 20% loss margin.',
    `Estimates: Recruitment revenue growth FY27E 13.5% (was 14.5%), margins unchanged at 59% / 59.5% / 60%. 99acres growth 16% / 18% / 17% (was 15% / 17% / 17%), but FY27E margin 0.5% (was 1.5%) as management chooses share gains in H2. Jeevansathi + Shiksha flat in FY27E (was +3%); subsidiaries' losses a little wider; other income ₹360 cr (was ₹380 cr). Net: FY27E EPS ${epsChg(0)}%, FY28E ${epsChg(1)}%, FY29E ${epsChg(2)}%.`,
    'The CEO change is a governance and execution question rather than a numbers one: Hitesh Oberoi (27 years at the company) stays on the board, Sanjeev Bikhchandani (founder) returns as executive Group CEO, and the board has not said whether an external CEO will follow. The stock fell 2.2% on results day and another 1.4% on 29-Oct. We do not change multiples for it but list it as a risk.',
  ],
  valuation: {
    rows: [
      ['Recruitment (23.5x P/E)', `Sep-28E profit ₹${n0(P('Recruitment').adj.base / 23.5)} cr`, ps(P('Recruitment').adj.base)],
      ['99acres (3.75x EV/sales)', `Sep-28E revenue ₹${n0(P('99acres').adj.base / 3.75)} cr`, ps(P('99acres').adj.base)],
      ['Jeevansathi + Shiksha (2x EV/sales)', `Sep-28E revenue ₹${n0(P('Jeevansathi').adj.base / 2)} cr`, ps(P('Jeevansathi').adj.base)],
      ['Eternal + PB Fintech less 9% discount', 'At 29-Oct-2026 closes (₹337.85 / ₹1,018.20)', ps(P('Eternal').adj.base + P('PB Fintech').adj.base + P('Less').adj.base)],
      ['Unlisted investments, subsidiaries at book', 'Unchanged from initiation', ps(P('Unlisted').adj.base)],
      ['Cash', '₹4,976 cr at 30-Sep-2026', ps(P('Cash').adj.base)],
    ],
    text: `Method and multiples unchanged: a sum of the parts with Recruitment at 23.5x Sep-28E profit after corporate costs, 99acres at 3.75x and Jeevansathi + Shiksha at 2x Sep-28E revenue, the Eternal and PB Fintech stakes at market less a 9% holding-company discount (Info Edge's own median since Sep-2025), unlisted investments at book and cash. Against the initiation, the operating parts fall ₹${Math.abs(opChg)}/share on the estimate cuts, the stakes net of discount add ₹${stChg}/share (Eternal ₹320 → ₹337.85; PB Fintech ₹1,064 → ₹1,018) and cash is ₹${Math.abs(cashChg)}/share lower. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 29-Oct-2026 close of ₹${n0(M.price.last)}: HOLD. We found no post-results broker targets in public news by 29-Oct.`,
    scen: [['Bear', SC.bear.tp, '20x Recruitment, 99acres loss-making, 40% stake discount'], ['Base', V.tp, 'SOTP, Sep-28E'], ['Bull', SC.bull.tp, '30x Recruitment, 99acres margins a year early, no stake discount']],
  },
  risks: [
    'Hiring: IT services and large GCCs slow further (Q2 billings +3% / +7%); AI reduces white-collar hiring or recruiters\' need for Naukri\'s database.',
    'Leadership: CEO transition from 3-Dec-2026, no successor named; execution on AI-Rex and 99acres depends on the bench below.',
    '99acres: investment for share keeps the business at breakeven longer; real-estate cycle.',
    'Shiksha: AI search keeps cutting referral traffic; losses could widen.',
    'Listed stakes: about half the value; Eternal and PB Fintech prices and the holding-company discount move the target ~₹7/share per 1% move in the stakes.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the 28-Oct-2026 results, press release, earnings presentation and data sheet, the 28-Oct earnings call (transcript filed 30-Oct), results-day news and the 29-Oct closing prices (Screener.in daily series). The page template is the TCS pilot\'s: the operating-metrics tables headed "Industry vertical / Geography, CC" show segment revenue and billings growth (reported, not constant currency); the "Method" cell should read SOTP (Sep-28E), the Bloomberg code is NAUKRI IN, and the key-financials footnote about FY26 one-offs is TCS\'s.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`NAUKRI Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} opPBT ${Math.round(est.opPbt)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.opPbt}/${act.pat}; EPS chg ${[0, 1, 2].map(epsChg).join('/')}`);

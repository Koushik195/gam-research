// Hindustan Zinc Q2FY27 results update (dated 21-Oct-2026: results on Mon 19-Oct-2026, 20-Oct was an exchange
// holiday (Dussehra), so the next trading day is 21-Oct). Writes data/raw/HINDZINC/research/updates/Q2FY27.json, read
// by public/update.html. New estimates / target / scenarios come from data/models/HINDZINC.json; old estimates are the
// initiation's (history.json). Usage: node src/model.js HINDZINC && node tools/authoring/HINDZINC.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HINDZINC', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HINDZINC.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const BUILD = require('./HINDZINC.build.js');
const DATE = '2026-10-21';
if (M.meta.asOf !== DATE) throw new Error(`HINDZINC model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 21-Oct-2026 close). The company's results deck was not fetched; figures are as reported
// on results day by the outlets below and cross-checked with Screener's quarterly table.
const SRC = {
  fpj: { t: 'Free Press Journal, 19-Oct-2026 15:52 IST (results press release: volumes, COP, cash and debt)', url: 'https://www.freepressjournal.in/business/hindustan-zinc-q2-net-profit-jumps-142-to-6412-crore-ebitda-up-108' },
  tb: { t: 'Trade Brains, 19-Oct-2026 17:50 IST (segment revenue, finance cost, borrowings, 19-Oct close)', url: 'https://tradebrains.in/indian-markets/hindustan-zinc-profit-jumps-142-to-rs-6412-crore-as-silver-shines-in-q2-12689831' },
  psu: { t: 'PSU Connect, 19-Oct-2026 (press release: CEO/CFO remarks, H1 FCF, silver share of profit)', url: 'https://www.psuconnect.in/financial/hindustan-zinc-q2-profit-surges-142-to-record-6-412-cr' },
  call: { t: 'Hindustan Zinc Q2FY27 earnings call, 19-Oct-2026, as summarised by Sovrenn (19-Oct-2026 18:10 IST)', url: 'https://www.sovrenn.com/knowledge/hindustan-zinc-q2-fy27-concall-15-total-shareholder-return-8-25-8-50-zinc-cop-guidance-highest-ever-output' },
  bt: { t: 'Business Today, 21-Oct-2026 08:33 IST (post-results broker targets: Jefferies, MOFSL, Nuvama, HSBC, Citi; Bloomberg consensus)', url: 'https://www.businesstoday.in/markets/stocks/story/hindustan-zinc-shares-buy-hold-or-sell-this-vedanta-arm-hzl-target-prices-562662-2026-10-21' },
  up: { t: 'Upstox News, 21-Oct-2026 10:57 IST (Jefferies: EBITDA 8% above estimate; Citi view; intraday move)', url: 'https://upstox.com/news/market-news/stocks/hindustan-zinc-shares-pare-gains-after-4-rally-on-strong-q2-what-are-the-headwinds-ahead/article-202136/' },
  te: { t: 'Trading Economics zinc news, 20-Oct-2026 (zinc above US$3,700/t after a US$3,665 two-month low on 16-Oct)', url: 'https://tradingeconomics.com/commodity/zinc/news/593270' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit) and daily closes', url: 'https://www.screener.in/company/HINDZINC/consolidated/' },
};

// GAM's Q2 estimate: the initiation build (assumptions.build, tools/authoring/HINDZINC.build.js) for one quarter, with
// the remaining FY27E volume spread evenly over Q2-Q4 (zinc (880-211)/3 = 223 kt, lead (220-47)/3 = 58 kt, silver
// (670-149)/3 = 174 t), the Q2 prices the initiation stated (zinc US$3,800, silver US$62, lead US$1,950, INR/USD 94.5),
// net cash cost US$1,100/t and other revenue (5,000-1,518)/3. PAT: less D&A ~Rs935 cr, plus other income ~Rs270 cr
// (FY27E Rs1,070 cr / 4), less finance cost Rs138 cr (FY27E Rs550 cr / 4), tax 25.3%.
const ib = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8'));
const b0 = (ib.assumptions && ib.assumptions.build) || A.build;
const qb = { ...b0, zincKt: [(880 - 211) / 3], leadKt: [(220 - 47) / 3], silverT: [(670 - 149) / 3], zincUsd: [3800], leadUsd: [1950], silverUsd: [62], fx: [94.5], netCostUsd: [1100], otherRev: [(5000 - 1518) / 3] };
const L = BUILD.line(qb, 0);
const est = { rev: L.rev, ebitda: L.ebitda, zinc: L.zinc, lead: L.lead, silver: L.silver, zincKt: qb.zincKt[0], leadKt: qb.leadKt[0], silverT: qb.silverT[0] };
est.pat = (est.ebitda - 935 + 270 - 138) * (1 - 0.253); est.eps = est.pat / 422.53;
const act = { rev: 15093, ebitda: 9248, pat: 6412, eps: 15.18, zinc: 8224, lead: 1130, silver: 4111, zincKt: 212, leadKt: 51, silverT: 173 };
const q1 = { rev: 13747, ebitda: 8050, pat: 5469, eps: 12.94, zincKt: 211, leadKt: 47, silverT: 149 };
const q2fy26 = { rev: 8549, ebitda: 4445, pat: 2649, eps: 6.27, zinc: 8224 / 1.54, lead: 1130 / 1.35, silver: 1707, zincKt: null, leadKt: 51 / 1.14, silverT: 173 / 1.2 };
const mg = o => o.ebitda / o.rev * 100;
const jefEst = 9285 / 1.08; // Jefferies: reported EBITDA (Rs9,285 cr) 8% above its estimate
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Street', 'Var. vs street', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Zinc revenue (₹ cr)', a: act.zinc, e: est.zinc, c: null, y: q2fy26.zinc, q: null, f: 'n0' },
    { k: 'Lead revenue (₹ cr)', a: act.lead, e: est.lead, c: null, y: q2fy26.lead, q: null, f: 'n0' },
    { k: 'Silver revenue (₹ cr)', a: act.silver, e: est.silver, c: null, y: q2fy26.silver, q: null, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: jefEst, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0', note: 'Street = Jefferies estimate implied by its 8% beat' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = one quarter of the initiation build: remaining FY27E volume spread over Q2-Q4 (zinc ${n0(est.zincKt)} kt, lead ${n0(est.leadKt)} kt, silver ${n0(est.silverT)} t), zinc US$3,800/t, silver US$62/oz, ₹94.5/US$, net cash cost US$1,100/t; PAT after D&A ₹935 cr, other income ₹270 cr, finance cost ₹138 cr, tax 25.3%. EBITDA is Screener's operating profit (company-reported ₹9,285 cr, margin 61.5%). Q2FY26 segment revenue backed out from the reported YoY growth. No pre-results consensus poll was found; the street column is Jefferies' implied EBITDA estimate.`,
  src: [SRC.tb, SRC.fpj, SRC.scr, SRC.up],
};

const pc = (a, b) => (a != null && b ? r1((a / b - 1) * 100) : null);
const ops = {
  verticals: [
    [`Refined zinc (${act.zincKt} kt)`, pc(act.zincKt, q1.zincKt), null],
    [`Refined lead (${act.leadKt} kt)`, pc(act.leadKt, q1.leadKt), 14],
    [`Saleable silver (${act.silverT} t)`, pc(act.silverT, q1.silverT), 20],
    ['Refined metal (264 kt)', pc(264, q1.zincKt + q1.leadKt), 7],
    ['Mined metal (271 kt)', null, 5],
  ],
  geos: [
    ['Zinc revenue (₹8,224 cr)', null, 54],
    ['Lead revenue (₹1,130 cr)', null, 35],
    ['Silver revenue (₹4,111 cr)', null, 141],
    ['Revenue (₹15,093 cr)', pc(act.rev, q1.rev), pc(act.rev, q2fy26.rev)],
    ['EBITDA (₹9,248 cr)', pc(act.ebitda, q1.ebitda), pc(act.ebitda, q2fy26.ebitda)],
  ],
  kpis: [
    ['Zinc COP ex-royalty (US$/t)', '703', 'n.a.', '−29% YoY; FY27 guidance cut to US$825-850 (was US$975-1,000)'],
    ['Implied zinc realisation (US$/t)', `~${n0(act.zinc * 1e7 / (act.zincKt * 1e3) / 95.8)}`, '', '₹8,224 cr / 212 kt at ~₹95.8/US$ (sales may differ from output); ~US$3,800 LME before ~6% premium'],
    ['Implied silver realisation (US$/oz)', `~${n0(act.silver * 1e7 / (act.silverT * BUILD.OZ_PER_T) / 95.8)}`, '', 'Incl. Indian import-parity premium (~15% in Q1): LBMA ~US$67'],
    ['EBITDA margin (company, %)', '61.5', '58.6', 'Industry-leading per CFO; Screener basis 61.3%'],
    ['Silver share of profit (H1, %)', '~45', '', 'Brokers put silver at ~50% of EBITDA'],
    ['Gross cash & investments (₹ cr)', '17,439', '', 'Borrowings ₹6,171 cr (Mar-26 ₹8,252 cr): net cash ₹11,268 cr'],
    ['Finance cost (₹ cr)', '88', '132', 'Debt repayment'],
    ['FCF pre-growth capex, H1 (₹ cr)', '11,642', '', 'Q2 ₹6,389 cr; Q2 capex ~₹1,200 cr sustaining + ~₹700 cr growth'],
    ['Lead concentrate sales (kt)', '10', '', '~₹300 cr revenue, ~₹155 cr profit'],
    ['Zinc hedges (kt)', '40 / 36', '', 'For Q3 / Q4 FY27'],
    ['Renewable share of power (%)', '27', '', 'Target 35%'],
  ],
  src: [SRC.fpj, SRC.tb, SRC.call, SRC.psu],
};
ops.verticals[0][2] = null;

const quotes = [
  ['Amarendu Prakash, CEO', 'The record mined and refined metal production demonstrated the strength of the Company\'s operations, assets and people.', 'psu'],
  ['Amarendu Prakash, CEO', 'The company remains focused on disciplined growth, AI-led innovation and advancing its critical minerals portfolio.', 'psu'],
  ['Amit Gupta, CFO (as reported)', 'Highlighted the industry-leading margin, strong cash generation and robust balance sheet, and the commitment to investing in growth while maintaining financial resilience.', 'psu'],
  ['Management, earnings call (as reported)', 'FY27 zinc cost of production guidance lowered to US$825-850 per tonne, excluding royalty; refined metal guidance of ~1.1 mt reiterated.', 'call'],
  ['Management, earnings call (as reported)', 'We do not provide specific numbers on sulfuric acid as it is sold at auction price.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const ob = b0, nb = A.build;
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
    ['LME zinc (US$/t)', ob.zincUsd, nb.zincUsd],
    ['Silver (US$/oz)', ob.silverUsd, nb.silverUsd],
    ['Silver sold (t)', ob.silverT, nb.silverT],
    ['Net cash cost (US$/t Zn+Pb)', ob.netCostUsd, nb.netCostUsd],
    ['INR/US$', ob.fx, nb.fx],
  ],
};

const ev = V.blend.methods.find(m => m.key === 'ev'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const ch = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'HINDZINC', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-19', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Record volumes, a 61% margin and a US$150/t cost-guidance cut; we raise estimates 5-6% and the target to ₹' + n0(V.tp) + ', HOLD',
  verdict: `A clear beat: EBITDA ₹${n0(act.ebitda)} cr was ${Math.round((act.ebitda / est.ebitda - 1) * 100)}% above our path and ~8% above Jefferies, on cost and silver. We raise FY27-29E EPS by ${ch(0)}-${ch(2)}% and the target by ${Math.round((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the upside is ${Math.round(V.upside)}%: HOLD (was HOLD ₹${n0(prev.tp)}).`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+77% YoY, +10% QoQ) was ${r1((act.rev / est.rev - 1) * 100)}% above our ₹${n0(est.rev)} cr: silver revenue ₹4,111 cr (+141% YoY) on 173 t (+20%) at an implied ~US$77/oz realisation (we had US$62 LBMA plus premium), zinc in line on price but lighter on volume (212 kt vs our 223 kt).`,
    `EBITDA ₹${n0(act.ebitda)} cr (margin ${r1(mg(act))}%, +${Math.round((mg(act) - mg(q1)) * 100)} bp QoQ) vs our ₹${n0(est.ebitda)} cr; PAT ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr, helped also by finance cost falling to ₹88 cr. Zinc COP ex-royalty US$703/t, −29% YoY.`,
    'What changed: FY27 COP guidance cut to US$825-850/t from US$975-1,000/t. We lower our net cash cost by US$100/t for FY27-29E, lift FY27E silver to US$65 and 680 t, trim FY27E zinc to US$3,675 (spot ~US$3,700) and move to ₹95/US$. Volume guidance (~1.1 mt refined metal) is unchanged.',
    `Valuation: 7.5x Sep-28E EV/EBITDA unchanged; the target rises with FY28-29E EBITDA (+4%). The stock fell to ₹${n0(M.price.last)} on 21-Oct (−2.5% after an early 4% rise): upside ${Math.round(V.upside)}%, inside the HOLD band. FY28E is still a silver call: each US$5/oz is ~₹1,000 cr of EBITDA.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter answers the cost question better than we expected. At initiation we modelled a net cash cost of US$1,100/t for FY27E (Q1 US$1,083); Q2 zinc COP of US$703/t ex-royalty and a US$150/t cut to full-year guidance show the low-cost position is improving, not just holding (renewable power at 27%, domestic coal, higher overgrade, by-product credits). We cut net cost by US$100/t, less than the guidance cut, because lower acid prices (management: ₹1,000-1,200 cr this year vs ~₹1,500 cr last year) reduce the by-product credit inside our net-cost measure.',
    'Prices remain the swing factor and we stay deliberately below the Q2 run-rate. Silver realised ~US$77/oz in Q2 (about US$67 LBMA); we keep US$60 for H2 and FY28-29E (≈30-Sep spot), and the street is moving the same way (Jefferies cut FY28-29E EPS on silver). Zinc held ~US$3,700 on 20-Oct after a two-month low; we use US$3,700 for H2 and keep US$3,300 / 3,150 for FY28-29E as mine supply returns (Nuvama US$3,200 FY28E, Citi a balanced market through 2027).',
    `Net: FY27E EBITDA ₹${n0(F.ebitda[0])} cr (+${r1((F.ebitda[0] / old.ebitda[0] - 1) * 100)}%), implying ~₹${n0((F.ebitda[0] - 8050 - act.ebitda) / 2)} cr a quarter in H2 against ₹${n0(act.ebitda)} cr in Q2; FY28E ₹${n0(F.ebitda[1])} cr (+${r1((F.ebitda[1] / old.ebitda[1] - 1) * 100)}%). Lower debt (₹6,171 cr) cuts our finance cost to ₹420 cr in FY27E. The 2 mtpa expansion (board approval targeted for 3QFY27) is not in our numbers beyond the projects already under way.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, plus net cash`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (7.5x Sep-28E EV/EBITDA, in line with MOSL and Jefferies and below the 10-year average of ~7.8x cited by Nuvama); three weeks after initiation only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 21-Oct-2026 close of ₹${n0(M.price.last)}: HOLD. Post-results broker targets run from ₹495 (Citi) to ₹770 (HSBC); Bloomberg consensus ₹646. We sit below most of the street because our FY28-29E price deck (silver US$60, zinc US$3,300) is lower than spot-based decks.`,
    scen: [['Bear', SC.bear.tp, '6.5x: zinc ~US$3,000 and silver ~US$50, net cost back to US$1,100-1,200/t'], ['Base', V.tp, '7.5x Sep-28E'], ['Bull', SC.bull.tp, '7.5x: zinc holds ~US$3,850 and silver recovers to ~US$70']],
  },
  risks: [
    'Silver: ~45-50% of profit; each US$5/oz moves FY28E EBITDA by ~₹1,000 cr (~₹18 a share at 7.5x). Volatile since June 2026.',
    'Zinc price: supply disruptions that lifted prices may reverse; each US$100/t ≈ ₹800 cr of FY28E EBITDA.',
    'Rupee: each ₹1/US$ ≈ ₹320 cr of FY28E EBITDA.',
    'Capital allocation: the 2 mtpa expansion (₹40,000-50,000 cr growth capex, board approval pending) and Vedanta\'s cash needs (dividends) compete for cash.',
    'Royalty and regulation: mineral-tax rulings, DMF/NMET changes; acid and by-product prices.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 21-Oct-2026: the 19-Oct-2026 results, press release and earnings call (as reported), results-day and 21-Oct broker coverage, and the 21-Oct closing price (Screener.in daily series). 20-Oct-2026 was an exchange holiday.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`HINDZINC Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.ebitda} / ${act.pat}; EPS chg ${ch(0)} / ${ch(1)} / ${ch(2)}`);

// ITC Q2FY27 results update (dated 3-Nov-2026, the trading day after the 2-Nov-2026 results).
// Writes data/raw/ITC/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/ITC.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js ITC && node tools/authoring/ITC.update-Q2FY27.js && node src/model.js ITC
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ITC', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ITC.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-03';
if (M.meta.asOf !== DATE) throw new Error(`ITC model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 3-Nov-2026). ITC holds no earnings call; the media statement and the
// results presentation (one BSE filing) carry management's commentary.
const SRC = {
  pr: { t: 'ITC media statement and Q2FY27 results presentation, 2-Nov-2026 (BSE filing)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=ff62231c-b3bd-48d1-a643-8b379a46cb57.pdf' },
  hsie: { t: 'HSIE Research, ITC Q2FY27 results review, 3-Nov-2026 (consolidated P&L, adjusted PAT, volume, pre-results estimate)', url: 'https://www.hdfcsec.com/hsl.docs//ITC%20-%20Q2FY27%20-%20HSIE-202611030713230980957.pdf' },
  pl: { t: 'PL Capital, ITC Q2FY27 result update, 2-Nov-2026 (volume -8%, pass-through)', url: 'https://www.plindia.com/pl-research/itc-itc-in-q2fy27-result-update-worst-seems-over-expect-gradual-recovery-upgrade-to-accumulate/' },
  eq: { t: 'Equentis, brokerage targets after ITC Q2 results, 3-Nov-2026', url: 'https://www.equentis.com/blog/itc-shares-fall-after-q2-results-morgan-stanley-goldman-sachs-cut-target-prices-check-full-brokerage-views/' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closes', url: 'https://www.screener.in/company/ITC/consolidated/' },
};

// GAM's implied Q2FY27 estimate (consolidated, Rs cr): the quarterly path in the initiation (assumptions._why /
// _marginWhy). Start from Q2FY26 and apply the initiation's changes: cigarette EBIT Rs4,300 cr (stated Q2 path) at
// ~64% EBIT margin (between Q1's 60.9% and FY27E 65.2%); FMCG-Others +13% at 7.0% margin (Q2 input inflation);
// Agri -6% at Q2FY26's margin less 60 bp; Paper +7% organic plus two months of Century Pulp (~Rs510 cr) at 7.9%;
// Others +10%; corporate costs Rs1,560 cr / 4; depreciation Rs1,906 cr / 4; other income incl. associates
// (FY27E Rs2,434 cr less Q1's Rs742 cr) / 3; interest Rs38 cr; tax plus minorities 26%.
const b = { rev: 19502, ebitda: 6695, dep: 435, cigNet: 7660, cigEbit: 5460, fmcg: 6060, fmcgEbit: 440, agri: 4040, agriEbit: 450, paper: 2220, paperEbit: 180, oth: 1259, elim: -2564 };
const e = {};
e.cigEbit = 4300; e.cigNet = e.cigEbit / 0.64;
e.fmcg = b.fmcg * 1.13; e.fmcgEbit = e.fmcg * 0.07;
e.agri = b.agri * 0.94; e.agriEbit = e.agri * (b.agriEbit / b.agri - 0.006);
e.paper = b.paper * 1.07 + 510; e.paperEbit = e.paper * 0.079;
e.rev = b.rev + (e.cigNet - b.cigNet) + (e.fmcg - b.fmcg) + (e.agri - b.agri) + (e.paper - b.paper) + b.oth * 0.1 + b.elim * -0.03;
const dSeg = (e.cigEbit - b.cigEbit) + (e.fmcgEbit - b.fmcgEbit) + (e.agriEbit - b.agriEbit) + (e.paperEbit - b.paperEbit) + 15;
e.dep = 1906 / 4;
e.ebitda = b.ebitda + dSeg - (1560 - 1471) / 4 + (e.dep - b.dep);
e.pat = (e.ebitda - e.dep - 38 + (2434 - 742) / 3) * (1 - 0.26); e.eps = e.pat / sh;
// Standalone cigarettes (reported basis): Q1FY27 EBIT x the initiation's Q2/Q1 path (4,300 / 3,770).
const saCig = { q1: 3341, q2fy26: 5241, a: 3813, e: 3341 * 4300 / 3770, netA: 7362 * 0.79, netQ1: 15384 - 10036, netY: 8723 - 1361 };

const act = { rev: 20269, ebitda: 5645, pat: 4194, rep: 4168, eps: 4194 / sh };
const q1 = { rev: 19114, ebitda: 5181, pat: 3988, eps: 3988 / sh };
const ly = { rev: 19502, ebitda: 6695, pat: 5038, eps: 5038 / sh };
const hs = { rev: 20816, ebitda: 5234, pat: 3846 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'HSIE est.', 'Var. vs HSIE', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: e.rev, c: hs.rev, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: e.ebitda, c: hs.ebitda, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(e), c: mg(hs), y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Cigarette EBIT, standalone (₹ cr)', a: saCig.a, e: saCig.e, c: null, y: saCig.q2fy26, q: saCig.q1, f: 'n0' },
    { k: 'Cigarette net revenue, standalone (₹ cr)', a: saCig.netA, e: null, c: null, y: saCig.netY, q: saCig.netQ1, f: 'n0' },
    { k: 'Adj. PAT, attributable (₹ cr)', a: act.pat, e: e.pat, c: hs.pat, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'Adj. EPS (₹)', a: act.eps, e: e.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated unless stated. GAM est. = the quarterly path implied by the initiation: cigarette EBIT ₹4,300 cr (consolidated; standalone equivalent = Q1 ₹3,341 cr x 4,300/3,770), FMCG-Others +13% YoY at 7.0% EBIT margin, Agri −6%, Paper +7% organic plus two months of Century Pulp, other income ₹564 cr, tax plus minorities 26%. HSIE est. = HSIE Research's pre-results estimate (no published consensus poll found). Adj. PAT excludes the ₹26 cr Century Pulp acquisition cost (reported attributable PAT ₹${n0(act.rep)} cr). Standalone cigarette net revenue = gross less excise; Q2 = −21% YoY as reported.`,
  src: [SRC.pr, SRC.hsie, SRC.scr],
};

// Segment growth: consolidated for FMCG-Others (as reported), standalone for the rest (media statement).
const ops = {
  verticals: [
    ['Revenue: Cigarettes, net (standalone)', r1((saCig.netA / saCig.netQ1 - 1) * 100), -21],
    ['Revenue: FMCG-Others (consolidated)', r1((b.fmcg * 1.19 / 6690 - 1) * 100), 19],
    ['Revenue: Agri (standalone)', null, 12],
    ['Revenue: Paperboards & Packaging (standalone)', null, 35.9],
    ['Revenue: Paper like-for-like (ex Century Pulp)', null, 10],
    ['Revenue: non-cigarette segments (standalone)', null, 18],
  ],
  geos: [
    ['EBIT: Cigarettes (standalone)', r1((saCig.a / saCig.q1 - 1) * 100), -27.2],
    ['EBIT: FMCG-Others (consolidated)', null, 31],
    ['EBIT: Agri (standalone)', null, 11.2],
    ['EBIT: Paperboards & Packaging (standalone)', null, 47.6],
    ['EBIT: non-cigarette segments (standalone)', null, 24],
  ],
  kpis: [
    ['Cigarette volume, YoY (%)', 'about −8', '−5', 'Not disclosed by ITC; HSIE and PL estimates. Q1 −5% per the initiation'],
    ['Price increase in place (% of planned)', '~75-80', '–', 'Of a ~24-25% portfolio increase; rest due in Q3 (brokers)'],
    ['Cigarette EBIT, standalone (₹ cr)', '3,813', '3,341', '+14% QoQ; −27% YoY'],
    ['FMCG-Others EBIT margin, consolidated (%)', '~8.0', '7.2', 'Segment EBITDA margin +50 bp YoY and QoQ'],
    ['Digital-first & organic ARR (₹ cr)', '>1,800', '–', '+70% YoY (Yoga Bar, Prasuma, Mother Sparsh, 24 Mantra)'],
    ['Paper segment PBIT margin, standalone (%)', '9.3', '–', '+320 bp YoY like-for-like (ex Century Pulp)'],
    ['Fresh-food GMV growth YoY (%)', '53', '–', 'ARR ~₹320 cr; 80+ cloud kitchens'],
    ['ITC Infotech revenue (₹ cr)', '1,390', '–', '+18.5% YoY; EBITDA margin 18.5% (HSIE)'],
  ],
  src: [SRC.pr, SRC.hsie, SRC.pl],
};

const quotes = [
  ['ITC, media statement', 'Legal industry volumes remain under pressure due to unprecedented increase in tax'],
  ['ITC, media statement', 'Calibrated response to mitigate the risk of disproportionate volume shift to illicit trade and protect consumer franchise'],
  ['ITC, media statement', 'Sharp increase in seizures of smuggled cigarette consignments by enforcement agencies across the country, signalling growing exploitation by unscrupulous players and anti-social elements of the widening tax arbitrage opportunity in the Indian market.'],
  ['ITC, media statement', 'Sharp input cost escalation across categories mitigated through portfolio mix enrichment, cost management initiatives & calibrated pricing actions'],
  ['ITC, media statement', 'Wood prices remain elevated due to lower-than-expected harvest and demand from competing industries; moderation in prices expected going forward'],
  ['ITC, media statement', 'Exports of Agri commodities remain impacted by West Asia conflict-led disruptions, including delayed customer call-offs, constrained availability of shipping lines and sharp escalation in ocean freight'],
].map(([who, text]) => ({ who, text, src: SRC.pr.t }));

// Change in estimates: old = initiation (history.json), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const A0 = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8'));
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
    ['Cigarette volume growth (%)', [-6, 2, 2], [-6.5, 2.5, 2]],
    ['FMCG-Others revenue growth (%)', [13, 11, 11], [16, 11, 11]],
    ['FMCG-Others EBIT margin (%)', [7.4, 8.0, 8.5], [7.8, 8.2, 8.6]],
    ['Paper EBIT margin (%)', [8.4, 9.0, 9.5], [8.8, 9.3, 9.7]],
  ],
};
void A0;

const P = V.sotp.parts, ps = n => P.filter(p => n.includes(p.name)).reduce((s, p) => s + p.perShare, 0);
const blend = k => V.blend.methods.find(m => m.key === k);
const out = {
  symbol: 'ITC', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-02', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Cigarettes on our path, FMCG ahead of it; small upgrades, HOLD with ₹270 target',
  verdict: `In line where it matters: cigarette EBIT matched our path to the crore and consolidated EBITDA was within 1%; FMCG-Others and Paper beat. We raise FY27-29E EPS by ${Math.min(...ne.map((v, i) => r1((v / oe[i] - 1) * 100)))}-${Math.max(...ne.map((v, i) => r1((v / oe[i] - 1) * 100)))}%; the target stays ₹${n0(V.tp)}. At ₹${r1(M.price.last)} the stock is ${Math.abs(r1(V.upside))}% ${V.upside < 0 ? 'above' : 'below'} it: HOLD.`,
  takeaways: [
    `Consolidated revenue ₹${n0(act.rev)} cr (+3.9% YoY, +6.0% QoQ), EBITDA ₹${n0(act.ebitda)} cr (−15.7% YoY; margin 27.9%), adjusted attributable PAT ₹${n0(act.pat)} cr (−16.8% YoY), all within 1-2% of our path and ~9% above HSIE's pre-results PAT estimate.`,
    'Cigarettes: standalone net revenue −21% YoY, EBIT ₹3,813 cr (−27% YoY, +14% QoQ), on volume down about 8% (brokers). With ~75-80% of the ~24-25% price increase in place, EBIT/stick is rebuilding as we assumed; volume, not price, is now the swing factor.',
    'Non-cigarette segments did better than we had: FMCG-Others revenue +19% (14-quarter high) with EBIT +31% despite input inflation; Paper +36% (LTL +10%) with PBIT +48%; Agri +12%.',
    'Changes: FMCG-Others FY27E growth 16% (13%) and margins +20-40 bp, Paper margins +20-40 bp, cigarette volume −6.5% in FY27E (−6%). EPS +0.4-0.6%; SOTP method and multiples unchanged; TP ₹270, HOLD.',
  ],
  results, ops, quotes,
  view: [
    'The initiation argued that FY27 is a transition year in which ITC rebuilds cigarette EBIT/stick by Q4 through staggered price increases, and that volume is the real risk. Q2 supports the first half: standalone cigarette EBIT rose 14% QoQ to ₹3,813 cr, exactly the step-up we modelled, with most of the price increase now in the trade. The volume decline (~8%) was a little worse than our FY27E −6% implies for a single quarter, and the remaining ~20% of the increase lands in Q3; we take FY27E volume to −6.5% and leave realisation and the EBIT-margin path (65.2% FY27E, 69% FY28E) unchanged.',
    'The surprise is FMCG-Others. A 19% consolidated growth rate (ex-atta 23%) with a 31% rise in EBIT, in a quarter of sharp input inflation, is better than the 13% growth and 7.4% margin we had for FY27E. We raise FY27E growth to 16% and the EBIT margin to 7.8%, then 8.2% / 8.6%. Paper is recovering faster than modelled (base-business PBIT margin up 320 bp YoY); we add 20-40 bp a year. Agri (+12%, margin ~11%) is seasonal and we leave it alone.',
    'Smuggling is the risk to watch: the company itself points to a sharp rise in seizures of smuggled cigarettes. Our bear case (volume −10% in FY27E, EBIT margin 3 points lower) already covers a larger shift to illicit trade; nothing in the quarter makes us move it.',
  ],
  valuation: {
    rows: [
      ['SOTP: Cigarettes', '12.5x P/E on Sep-28E segment EBIT after tax', Math.round(ps(['FMCG - Cigarettes']))],
      ['SOTP: FMCG-Others', '36x P/E on Sep-28E segment EBIT after tax', Math.round(ps(['FMCG - Others']))],
      ['SOTP: Agri, Paper, Others', '11x / 10.5x / 19x P/E, Sep-28E', Math.round(ps(['Agri Business', 'Paperboards, Paper & Packaging', 'Others (ITC Infotech, hotel, fresh food)']))],
      ['SOTP: corporate costs, minorities', 'Capitalised at the blended multiple', Math.round(ps(['Corporate costs (net of unallocated income)', 'Minority interests (Surya Nepal and others)']))],
      ['SOTP: stakes and net cash', 'Listed stakes at 30-Sep-26 value less 20%; Sep-28E net cash', Math.round(P.slice(7).reduce((s, p) => s + p.perShare, 0))],
      ['Sum of the parts (primary)', 'Rounded to ₹5', V.tp],
      ['P/E (cross-check)', `${blend('pe').mult}x Sep-28E EPS ₹${r1(blend('pe').metric)}`, Math.round(blend('pe').value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(blend('dcf').value)],
    ],
    text: `We keep the method (SOTP on segment P/E, how 5 of 6 brokers that disclose a method value ITC) and every multiple; the listed stakes stay at their 30-Sep-2026 values. The earnings upgrades lift the SOTP by about ₹3 a share (₹268 to ₹271 before rounding), so the target stays ₹${n0(V.tp)}. The stock rose 2.8% on 3-Nov to ₹${r1(M.price.last)} (₹266.4 on results day), ${Math.abs(r1(V.upside))}% ${V.upside < 0 ? 'above' : 'below'} our target: HOLD. Post-results broker targets run from ₹260 (Axis) to ₹390 (CLSA); ours sits in the lower third, with Goldman Sachs (₹290), MOSL (₹285) and HSIE/Emkay/Macquarie (₹300).`,
    scen: [['Bear', SC.bear.tp, 'Volume −10% in FY27E with little recovery, cigarette EBIT margin 3 pts lower, bottom-quartile multiples'], ['Base', V.tp, 'SOTP, Sep-28E'], ['Bull', SC.bull.tp, 'Illicit trade contained, EBIT/stick back a quarter early, FMCG 13-15% growth at ~9% margin']],
  },
  risks: [
    'Illicit trade: the widening tax arbitrage is visibly feeding smuggling (company); volume could fall further than −6.5%.',
    'Q3 price increases (the remaining ~20%) may cost more volume than Q2\'s.',
    'FMCG input inflation (West Asia, crude-linked packaging, edible oil, wheat) could reverse the margin gains.',
    'Leaf tobacco: lower domestic demand and a smaller FCV crop hurt the Agri business; exports depend on West Asia shipping.',
    'Paper: wood costs stay high or the minimum import price on paperboard (to 31-Mar-2027) is not extended.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 3-Nov-2026: the 2-Nov-2026 results, media statement and presentation (BSE), broker result notes of 2-3 Nov-2026, and the 3-Nov closing price (Screener.in). Segment figures are standalone unless stated; the consolidated segment note was not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ITC Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(e.rev)} ebitda ${Math.round(e.ebitda)} pat ${Math.round(e.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; cig SA est ${Math.round(saCig.e)}`);

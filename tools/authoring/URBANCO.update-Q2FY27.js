// Urban Company Q2FY27 results update (dated 19-Oct-2026, the trading day after the 16-Oct-2026 results and call;
// 17-18 Oct was a weekend). Writes data/raw/URBANCO/research/updates/Q2FY27.json, read by public/update.html.
// New estimates, target and scenarios come from data/models/URBANCO.json; old estimates from history.json (initiation);
// old segment paths from public/frozen/URBANCO.json (the initiation model as published).
// Usage: node src/model.js URBANCO && node tools/authoring/URBANCO.update-Q2FY27.js && node src/model.js URBANCO
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'URBANCO', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'URBANCO.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'URBANCO.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-19';
if (M.meta.asOf !== DATE) throw new Error(`URBANCO model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by 19-Oct-2026). The shareholders' letter, press release and call are from 16-Oct-2026.
const SRC = {
  letter: { t: "Urban Company Q2FY27 shareholders' letter and results, 16-Oct-2026 (company IR site; filed with NSE/BSE)", url: "https://uc-investor-reports.s3.ap-southeast-1.amazonaws.com/Urban_Company_Shareholders%27_Letter_and_Results_Q2_FY27.pdf" },
  pr: { t: 'Urban Company Q2FY27 results press release, 16-Oct-2026', url: 'https://uc-investor-reports.s3.ap-southeast-1.amazonaws.com/Urban_Company_Q2%20FY27_results_Press_release.pdf' },
  call: { t: 'Urban Company Q2FY27 earnings call, 16-Oct-2026 (transcript filed with NSE/BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=1eb2e6ea-be93-461b-8799-b60d6afabf91.pdf' },
  scr: { t: 'Screener.in quarterly results and share prices (consolidated)', url: 'https://www.screener.in/company/URBANCO/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the initiation's FY27E segment path applied to the Q2FY26 base:
// NTV growth YoY India services 24%, International 50%, Native 45%; InstaHelp ~20% QoQ from Q1 (₹52.9 cr);
// revenue at 34% / 27% / 79% / 21% of NTV; adjusted EBITDA margins = Q2FY26 + the FY27E YoY step
// (India services 2.4% + 150 bp = 3.9%; International 0% + 60 bp = 0.6%; Native -9.3% + 390 bp = -5.4%);
// InstaHelp loss = the FY27E ~₹560 cr less Q1's ₹132 cr, spread over three quarters (~₹143 cr).
// PAT: adjusted EBITDA + rent ₹12 cr - ESOP ₹37.5 cr (FY27E ₹150 cr / 4) - KSA JV ₹4 cr - D&A ₹15.5 cr - finance ₹3 cr + other income ₹35.5 cr, no tax.
const q2fy26 = { ntv: 1030, rev: 380, ics: 762, intl: 160, nat: 97, ih: 9.9, ae: -35, aeX: 10, pat: -59, icsM: 2.4 };
const q1 = { ntv: 1465, rev: 528, ics: 1056, intl: 237, nat: 119, ih: 52.9, ae: -65, aeX: 67, pat: -92, icsM: 6.9 };
const est = { ics: 762 * 1.24, intl: 160 * 1.5, nat: 97 * 1.45, ih: 52.9 * 1.2 };
est.ntv = est.ics + est.intl + est.nat + est.ih;
est.rev = est.ics * 0.34 + est.intl * 0.27 + est.nat * 0.79 + est.ih * 0.21;
est.aeX = est.ics * 0.039 + est.intl * 0.006 + est.nat * -0.054;
est.ihAe = -(562 - 132) / 3;
est.ae = est.aeX + est.ihAe;
est.pat = est.ae + 12 - 37.5 - 4 - 15.5 - 3 + 35.5;
const act = { ntv: 1432.3, rev: 537.3, ics: 963, intl: 267, nat: 132, ih: 71.0, ae: -144, aeX: 30, ihAe: -174, pat: -182, icsM: 3.5, esop: 56 };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'NTV (₹ cr)', a: act.ntv, e: est.ntv, c: null, y: q2fy26.ntv, q: q1.ntv, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'India services NTV growth YoY (%)', a: 26.3, e: 24.0, c: null, y: 19, q: 29, f: 'pct', pp: true },
    { k: 'InstaHelp NTV (₹ cr)', a: act.ih, e: est.ih, c: null, y: q2fy26.ih, q: q1.ih, f: 'n1' },
    { k: 'India services adj. EBITDA (% of NTV)', a: act.icsM, e: 3.9, c: null, y: q2fy26.icsM, q: q1.icsM, f: 'pct', bp: true },
    { k: 'Adj. EBITDA ex-InstaHelp (₹ cr)', a: act.aeX, e: est.aeX, c: null, y: q2fy26.aeX, q: q1.aeX, f: 'n0' },
    { k: 'Adj. EBITDA (% of NTV)', a: act.ae / act.ntv * 100, e: est.ae / est.ntv * 100, c: null, y: q2fy26.ae / q2fy26.ntv * 100, q: q1.ae / q1.ntv * 100, f: 'pct', bp: true },
    { k: 'Adj. EBITDA (₹ cr)', a: act.ae, e: null, c: null, y: q2fy26.ae, q: q1.ae, f: 'n0' },
    { k: 'Reported PAT (₹ cr)', a: act.pat, e: null, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation (FY27E NTV growth on the Q2FY26 base: India services +24%, International +50%, Native +45%; InstaHelp +20% QoQ; margins = Q2FY26 plus the FY27E step). Our implied losses were adj. EBITDA (${n0(-est.ae)}) and PAT (${n0(-est.pat)}) cr against actual (144) and (182): the miss shows in the margin rows (no tag is computed on loss amounts; YoY/QoQ on losses = change in the size of the loss). No pre-results consensus found. NTV excludes the KSA JV.`,
  src: [SRC.letter, SRC.pr, SRC.scr],
};

const ops = {
  // the page's tables are headed "QoQ CC / YoY CC": here the first table is segment NTV growth (reported currency) and the second other growth KPIs
  verticals: [['India services NTV (₹963 cr)', -8.8, 26.3], ['International NTV (₹267 cr)', 12.7, 66.2], ['Native NTV (₹132 cr)', 10.9, 35.4], ['InstaHelp NTV (₹71 cr)', 34.2, null], ['Consolidated NTV (₹1,432 cr)', -2.3, 39.1]],
  geos: [['International, constant currency', null, 52], ['Tier 2 cities NTV (India services)', null, 37], ['Annual transacting users, India services (8.6 mn)', null, 22.4], ['First-time users, India services', null, 28], ['NTV per annual user, India services', null, 3.2], ['Orders delivered, total (15.1 mn)', null, 103], ['InstaHelp orders (6.23 mn)', 63, null]],
  kpis: [
    ['Adj. EBITDA ex-InstaHelp (₹ cr)', '30', '67', '+213% YoY; ₹119 cr over three quarters (Q1 is the seasonal high)'],
    ['India services contribution margin (% of NTV)', '22.0', '21.4', '+132 bp YoY (AI-led support savings); ~39 bp reinvested in marketing'],
    ['International adj. EBITDA (% of NTV)', '2.0', '1.3', '+190 bp YoY; UAE and Singapore both profitable'],
    ['Native adj. EBITDA (% of NTV)', '(6.8)', '(7.6)', 'Loss margin 220 bp narrower YoY; R&D is most of the loss'],
    ['InstaHelp net order value (₹)', '114', '138', 'Competitive pricing and introductory offers to new users'],
    ['InstaHelp adj. EBITDA loss per order (₹)', '(279)', '(346)', `Density gains; but the quarter's loss rose to ₹174 cr (₹132 cr)`],
    ['Share-based cost (₹ cr)', '56', '38', 'New grants vesting; below adjusted EBITDA, hits reported PAT'],
    ['KSA JV NTV (₹ cr)', '93', '77', '+153% YoY; loss ₹16 cr (Q2FY26 ₹20 cr); share of loss ₹8 cr'],
    ['Cash and treasury investments (₹ cr)', '1,901', '2,019', 'Board approved a primary raise of up to ₹2,500 cr (subject to shareholders)'],
  ],
  src: [SRC.letter, SRC.pr, SRC.call],
};

const quotes = [
  ['Abhiraj Singh Bhal, CEO', 'Every segment of our business has scaled well, growth has stepped up, and Q2 only saw that momentum continuing further.', 'call'],
  ['Abhiraj Singh Bhal, CEO', "I don't think the losses are high because of competitive intensity. The losses are high because we are choosing to keep them high, and we are choosing to invest from a position of strength.", 'call'],
  ['Shareholders\' letter', 'We expect losses to remain elevated for a few more quarters before they begin to come down, and we retain our target of consolidated Adjusted EBITDA breakeven by Q3 FY28.', 'letter'],
  ['Abhiraj Singh Bhal, CEO', 'The proposed raise of up to 2,500 crores is about flexibility ... cement our leadership in InstaHelp, and pursue inorganic opportunities selectively.', 'call'],
  ['Abhiraj Singh Bhal, CEO', 'We will need the pricing to reach roughly about 200 an hour, and the net order value to reach roughly about 300 ... it will be a long journey, and we will have to be patient.', 'call'],
  ['Shareholders\' letter', 'We do not intend to pull that [9-10% of NTV] forward at the expense of growth; where operating leverage emerges ahead of plan, our bias is to reinvest it to grow faster.', 'letter'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const segAe = (FF, k) => FF.seg[k].adjEbitda.map(v => r1(v));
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
    ['India services NTV growth (%)', [24, 20, 18], [26, 21, 18]],
    ['International NTV growth (%)', [50, 35, 28], [60, 30, 25]],
    ['India services adj. EBITDA margin (% of NTV)', [5.6, 6.8, 7.8], [5.6, 6.8, 7.8]],
    ['InstaHelp adj. EBITDA (₹ cr)', segAe(OF, 'ih'), segAe(F, 'ih')],
    ['Share-based cost (₹ cr)', [150, 160, 170], [210, 220, 230]],
  ],
};

const P = V.sotp.parts, ps = i => P[i].perShare, OP = FZ.forecast.dcf.sotp.parts;
const dcf = V.blend.methods.find(m => m.key === 'dcf'), evs = V.blend.methods.find(m => m.key === 'evs');
const core = ps(0) + ps(1) + ps(2), oCore = OP[0].perShare + OP[1].perShare + OP[2].perShare;
const out = {
  symbol: 'URBANCO', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-16', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'The core outgrows our numbers, InstaHelp burns more and a ₹2,500 cr raise is coming. Target ₹135 unchanged; SELL, just',
  verdict: `A beat on growth, core profit close to our path, a miss on the bottom line. We raise NTV growth and InstaHelp losses and ESOP cost: FY27-28E losses widen, the sum of the parts barely moves and the target stays ₹${n0(V.tp)}; after a 10% fall to ₹${r1(M.price.last)} the downside is ${Math.abs(r1(V.upside))}%, just past our −5% line: SELL retained.`,
  takeaways: [
    `NTV ₹${n0(act.ntv)} cr (+39% YoY), 3% above our path; revenue ₹${n0(act.rev)} cr (+41%), 5% above. India services +26.3% on a tougher base with the festive season wholly in Q3 (our 24%); International +66% (+52% constant currency); Native +35%.`,
    `The core earns more: adjusted EBITDA ex-InstaHelp ₹30 cr (+213% YoY), a touch below our ₹${n0(est.aeX)} cr. India services 3.5% of NTV (+110 bp YoY) was 40 bp below our path (more marketing), offset by International and Native. Contribution margin 22.0% (+132 bp) on AI-led support savings.`,
    `InstaHelp is where the money goes: orders +63% QoQ to 6.2 mn but net order value fell to ₹114 (₹138) and the loss rose to ₹174 cr (our ~₹143 cr). With ESOP cost up to ₹56 cr (₹38 cr), the reported loss was ₹182 cr against our implied ~₹${n0(-est.pat)} cr.`,
    'What changed: management says InstaHelp losses stay "elevated for a few more quarters" and asks for up to ₹2,500 cr of new equity for "flexibility" and M&A, while keeping the Q3FY28 breakeven target. We raise growth (India services FY27E 26%, International 60%) and InstaHelp losses (FY27E ~₹670 cr) and ESOP; valuation method and multiples unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The initiation case was that a good core business is paying for a costly InstaHelp bet and that the stock already prices the core generously. Q2 strengthens both halves. The core is growing faster than we modelled (consolidated NTV ~40% for three quarters, India services +26-29%, International +66-76%) and its margins are rising; InstaHelp is scaling at falling prices (NOV ₹114) and losing more money every quarter (₹44 cr, ₹61 cr, ₹119 cr, ₹132 cr, ₹174 cr).',
    `Estimates: India services NTV growth 26% / 21% / 18% for FY27-29E (was 24% / 20% / 18%); International 60% / 30% / 25% (was 50% / 35% / 28%: the currency tailwind fades next year, management says). India services margin unchanged at 5.6% / 6.8% / 7.8% of NTV: management will reinvest leverage. InstaHelp losses ~₹670 / 570 / 470 cr (was ~₹560 / 480 / 380 cr); ESOP ₹210-230 cr a year (was ₹150-170 cr). Net: revenue +2%, EBITDA losses wider by ~₹170 / 150 / 140 cr a year, and we no longer have the group turning profitable in FY29E. We still see the Q3FY28 adjusted-EBITDA breakeven target being missed by about a year.`,
    'The capital raise (up to ₹2,500 cr, subject to shareholder approval) is not in our numbers: size and price were unknown on 19-Oct. It would add ~₹16 a share of cash at today\'s price but dilute existing holders by a similar proportion, so it is broadly neutral to our per-share value; what matters is that it signals a longer and costlier InstaHelp fight, and possibly M&A, than the "balance sheet is sufficient" message of the IPO.',
  ],
  valuation: {
    rows: [
      ['Core: India services, International, Native', `2.7x Sep-28E NTV (₹${n0(P[0].metric + P[1].metric + P[2].metric)} cr)`, Math.round(core)],
      ['InstaHelp (losses to fund)', `2.1x FY28E loss of ₹${n0(-P[3].metric)} cr`, Math.round(ps(3))],
      ['Net cash, end-FY27E', `₹${n0(P[4].metric)} cr`, Math.round(ps(4))],
      ['Sum of the parts (primary)', 'Target, rounded to ₹5', V.tp],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
      ['EV/sales (cross-check)', `${evs.mult}x FY28E revenue (Goldman Sachs' yardstick)`, Math.round(evs.value)],
    ],
    text: `Method and multiples unchanged (2.7x EV / Sep-28E NTV for the core, derived at initiation from the stock's own trading and the sector's de-rating; InstaHelp at 2.1x its FY28E loss, the present value of losses to breakeven). Higher NTV lifts the core by ₹${r1(core - oCore)} a share; the larger InstaHelp loss and lower year-end cash take back ₹${r1((OP[3].perShare - ps(3)) + (OP[4].perShare - ps(4)))}. Target ₹${n0(V.tp)} (unchanged), ${Math.abs(r1(V.upside))}% below the 19-Oct-2026 close of ₹${r1(M.price.last)}; the stock fell 9.9% on the day from ₹158.12. The DCF falls to ₹${n0(dcf.value)} (₹${n0(FZ.forecast.dcf.blend.methods.find(m => m.key === 'dcf').value)}) on higher losses.`,
    scen: [['Bear', SC.bear.tp, 'India services ~15% growth, margin ~6%; InstaHelp losses ~₹600 cr a year for five years; lower multiple'], ['Base', V.tp, '2.7x Sep-28E NTV; InstaHelp losses peak in FY27E'], ['Bull', SC.bull.tp, 'India services ~30% growth to 9% of NTV by FY29E; InstaHelp breaks even in FY30E']],
  },
  risks: [
    'Upside: core growth stays near 40% and the market values Urban Company on growth, not losses (the stock traded at ₹158 before results).',
    'Upside: InstaHelp pricing recovers towards the ₹200 an hour / ₹300 order value management needs, or a competitor exits.',
    'Downside: InstaHelp losses rise further as the new equity funds a longer subsidy war; NOV keeps falling.',
    'The ₹2,500 cr raise: dilution, and M&A that may be priced richly.',
    'ESOP cost (₹56 cr a quarter) keeps reported losses well above adjusted ones; UAE demand is exposed to the Middle East conflict.',
  ],
  estimates,
  asOfNote: "Written with information public by the close on 19-Oct-2026: the 16-Oct-2026 results, shareholders' letter, press release and earnings call, and the 19-Oct closing price (Screener.in). No pre-results consensus or post-results broker targets were collected.",
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`URBANCO Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est NTV ${Math.round(est.ntv)} rev ${Math.round(est.rev)} aeX ${r1(est.aeX)} ae ${Math.round(est.ae)} pat ${Math.round(est.pat)}`);

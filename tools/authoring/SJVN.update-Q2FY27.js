// SJVN Q2FY27 results update (dated 2-Nov-2026, the trading day after the 30-Oct-2026 board meeting and results).
// Writes data/raw/SJVN/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/SJVN.json; old estimates are the initiation's (history.json). Usage:
//   node src/model.js SJVN && node tools/authoring/SJVN.update-Q2FY27.js && node src/model.js SJVN
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SJVN', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SJVN.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`SJVN model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 2-Nov-2026). No Q2FY27 earnings call, presentation or consensus was found by the
// update date, so commentary is taken from the company's own filings. The results were released on 30-Oct during market
// hours (board meeting 11:30-15:00 IST); the note is dated the next trading day, 2-Nov (Mon).
const SRC = {
  res: { t: 'SJVN unaudited standalone and consolidated results for the quarter ended 30-Sep-2026 (board meeting 30-Oct-2026), filed with BSE/NSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=913ea3b4-5991-4d57-bfaa-f612c610569e.pdf' },
  mrg: { t: 'SJVN Reg. 30 disclosure: merger of SJVN Thermal Pvt Ltd (Buxar) into SJVN, 30-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=bd47a96d-2cee-4e86-86e7-1e0a6b0dadd0.pdf' },
  nep: { t: 'PSU Connect, 2-Nov-2026 (Shimla dateline): SJVN CMD meets Nepal\'s finance and energy ministers and the Investment Board on Arun-3, its 217 km transmission line and Lower Arun', url: 'https://www.psuconnect.in/psu-news/sjvn-cmd-sh-bhupender-gupta-holds-high-level-meetings-with-nepal-government-to-accelerate-hydropower-projects/67531' },
  scr: { t: 'Screener.in quarterly results and daily closes (30-Oct ₹53.39; 2-Nov ₹56.50); EBITDA here = revenue less fuel, power purchased for trading, employee and other expenses, from the filing', url: 'https://www.screener.in/company/SJVN/consolidated/' },
};

// Q2FY27 actual vs the path implied by the initiation (assumptions _revenueWhy / _marginWhy, 30-Sep-2026), by business:
//  legacy hydro and wind (standalone): Q2FY26 ₹942.03 cr x 0.92 (the El Nino -8% the initiation took for FY27E after Q1's
//    -8%; NJHPS 2024-29 tariff assumed neutral), less ₹195 cr of costs (the initiation's ~₹780 cr a year / 4);
//  subsidiaries: the Q1FY27 run-rate (consolidated less standalone: revenue ₹635.55 cr, EBITDA ₹299.83 cr) plus Buxar
//    Unit-2 for the 19 days from its 12-Sep COD: the initiation's FY28E Buxar ₹4,700 cr for two units at ~72% availability,
//    scaled to FY27E's ~65% = ~₹5.8 cr a unit-day, ~₹110 cr at Buxar's ~45% EBITDA margin;
//  other income ₹37 cr (FY27E / 4); finance cost ₹360 cr and D&A ₹270 cr (Q1 plus Unit-2 for part of September); tax
//  28%; no earlier-period tariff revenue (the initiation forecast none).
const u2 = 4700 / 2 / 365 * 65 / 72 * 19;
const est = { hydro: 942.03 * 0.92, subs: 635.55 + u2 };
est.rev = est.hydro + est.subs; est.ebitda = (est.hydro - 195) + 299.83 + u2 * 0.45;
est.oi = 37; est.fin = 360; est.dep = 270;
est.pat = (est.ebitda + est.oi - est.fin - est.dep) * 0.72; est.eps = est.pat / sh;
// Actual (consolidated, ₹ cr). Revenue includes ₹242.59 cr relating to earlier years under NJHPS's provisional 2024-29
// tariff order (FY25-26 arrears) and ₹40.42 cr of Buxar interim-tariff catch-up (CERC order 12-Oct-2026): ₹283.01 cr of
// earlier periods, taken out at the parent's 25.17% tax rate for "before prior-period" PAT.
const PP = 242.59 + 40.42;
const act = { rev: 2244.32, ebitda: 2244.32 - 331.13 - 26.95 - 87.11 - 214.24, oi: 45.99, fin: 488.10, dep: 262.78, pat: 657.39, eps: 1.67 };
act.core = act.rev - PP; act.coreEbitda = act.ebitda - PP; act.adjPat = act.pat - PP * (1 - 0.2517);
const q1 = { rev: 1394.38, ebitda: 1394.38 - 243.43 - 11.96 - 89.98 - 164.74, fin: 326, dep: 247, pat: 224.93, eps: 0.57 };
const sa = { fin: 211.81, finQ1: 141.06 }; // standalone finance cost (parent), Q2 and Q1
const q2fy26 = { rev: 1032.40, ebitda: 860, fin: 315, dep: 171, pat: 307.91, eps: 0.78 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue before prior-period tariff (₹ cr)', a: act.core, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'EBITDA before prior-period (₹ cr)', a: act.coreEbitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'PAT before prior-period (₹ cr)', a: act.adjPat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated. GAM est. = the quarterly path implied by the initiation, by business: legacy hydro Q2FY26 ₹942 cr x 0.92 (El Nino) less ₹195 cr of costs; subsidiaries at the Q1 run-rate (revenue ₹636 cr, EBITDA ₹300 cr) plus ~₹${n0(u2)} cr for Buxar Unit-2's 19 days at 45%; finance cost ₹360 cr, D&A ₹270 cr, tax 28%, no earlier-period tariff. Prior-period = ₹283 cr of earlier-period tariff revenue (NJHPS FY25-26 arrears under its provisional 2024-29 tariff ₹242.59 cr; Buxar interim tariff ₹40.42 cr), taken out at the 25.17% tax rate for PAT. No consensus for the quarter was found by the update date.`,
  src: [SRC.res, SRC.scr],
};

const ops = {
  verticals: [
    ['Standalone revenue: hydro and wind (₹1,417 cr)', (1416.99 / 758.83 - 1) * 100, (1416.99 / 942.03 - 1) * 100],
    ['  before the NJHPS FY25-26 arrears (₹1,174 cr)', ((1416.99 - 242.59) / 758.83 - 1) * 100, ((1416.99 - 242.59) / 942.03 - 1) * 100],
    ['Subsidiaries: Buxar, SGEL, other (₹827 cr)', ((2244.32 - 1416.99) / (1394.38 - 758.83) - 1) * 100, ((2244.32 - 1416.99) / (1032.40 - 942.03) - 1) * 100],
    ['Consolidated revenue (₹2,244 cr)', (act.rev / q1.rev - 1) * 100, (act.rev / q2fy26.rev - 1) * 100],
    ['PAT to owners (₹657 cr)', (act.pat / q1.pat - 1) * 100, (act.pat / q2fy26.pat - 1) * 100],
  ],
  geos: [
    ['Fuel cost, Buxar (₹331 cr)', (331.13 / 243.43 - 1) * 100, null],
    ['Employee cost (₹87 cr)', (87.11 / 89.98 - 1) * 100, (87.11 / 78.40 - 1) * 100],
    ['Other expenses (₹214 cr)', (214.24 / 164.74 - 1) * 100, (214.24 / 94.04 - 1) * 100],
    ['Finance cost (₹488 cr)', (act.fin / q1.fin - 1) * 100, (act.fin / q2fy26.fin - 1) * 100],
    [`  of which parent (₹${n0(sa.fin)} cr)`, (sa.fin / sa.finQ1 - 1) * 100, (sa.fin / 269.45 - 1) * 100],
    ['Depreciation (₹263 cr)', (act.dep / q1.dep - 1) * 100, (act.dep / q2fy26.dep - 1) * 100],
  ],
  kpis: [
    ['Prior-period tariff revenue (₹ cr)', '283', 'nil', 'NJHPS FY25-26 arrears under its provisional 2024-29 tariff ₹242.59 cr; Buxar interim tariff from 14-Nov-2025, ₹40.42 cr'],
    ['Buxar 2 x 660 MW', 'Both units', 'Unit-1 only', 'Unit-2 COD 12-Sep-2026; CERC interim tariff order 12-Oct-2026'],
    ['Finance cost: parent / subsidiaries (₹ cr)', `${n0(sa.fin)} / ${n0(act.fin - sa.fin)}`, `${n0(sa.finQ1)} / ${n0(q1.fin - sa.finQ1)}`, 'Subsidiaries: Buxar Unit-2 from 12-Sep; parent added no plant (exchange losses likely, not split)'],
    ['Group borrowings (₹ cr)', '33,762', '32,740', 'Mar-26: ₹32,382 cr'],
    ['Net worth, consolidated (₹ cr)', '14,983', '14,461', 'Debt/equity 2.25x (Q1: 2.26x); ₹138 cr final dividend paid in Sep'],
    ['Interest service cover (x)', '2.89', '2.45', 'Company ratio: (PAT + finance cost + D&A) / finance cost'],
    ['Tax rate (% of PBT)', '26.3', '24.9', 'H1 25.9% (we had 28% for FY27E): the parent\'s 25.17% regime; Buxar losses unrelieved'],
    ['Etalin HEP (3,097 MW)', 'Held for sale', '', '₹738.5 cr of assets classified as held for sale (project reassigned to NHPC)'],
  ],
  src: [SRC.res, SRC.mrg, SRC.scr],
};

const quotes = [
  ['SJVN results filing, note 3', 'Revenue from operations for the quarter and half year ended 30th September 2026 includes ₹242.59 crore, relating to earlier years, recognised pursuant to receipt of the provisional tariff order for the period 2024-29 in respect of NJHPS.', 'res'],
  ['SJVN results filing, note 3 (consolidated)', 'Revenue from Operations ... includes ₹40.42 crore relating to earlier periods recognised pursuant to the CERC Order dated 12.10.2026 in respect of Buxar Thermal Power Project ... allowing interim tariff for the period from 14.11.2025 to 31.03.2029, subject to final determination of tariff by CERC.', 'res'],
  ['SJVN Board, 30-Oct-2026', 'Merger of STPL into the Company would therefore facilitate the consolidation of operations, elimination of overlapping functions, rationalisation of resources, reduction in compliance and administrative costs, and improved operational efficiency.', 'mrg'],
  ['SJVN results filing, note 7', 'Pending signing of mutually Agreed implementation agreement between GoHP and SJVN for these projects, SJVN has commenced work on these projects [Luhri-I, Sunni Dam, Dhaulasidh] to avoid time and cost overruns.', 'res'],
  ['SJVN results filing, note 7', 'On 22.04.2025, Government of Himachal Pradesh has indicated the Government\'s intention to consider taking back these projects, along with appointing an evaluator in this regard.', 'res'],
  ['SJVN results filing, note 9(a)', 'The Parent Company has opted for taxation under Section 200 of the Income-tax Act, 2025, with effect from Tax Year 2026-27.', 'res'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const A0 = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n2' },
  ],
  drivers: [
    ['Legacy hydro revenue (₹ bn)', [265, 295, 300], A0.segBuild.hydro.rev.map(v => v / 10)],
    ['Legacy hydro EBITDA margin (%)', [1870 / 26.5, 2140 / 29.5, 2160 / 30], A0.segBuild.hydro.ebitda.map((v, i) => v / A0.segBuild.hydro.rev[i] * 100)],
    ['Buxar revenue (₹ bn)', [290, 470, 510], A0.segBuild.buxar.rev.map(v => v / 10)],
    ['Finance cost (₹ bn)', [162, 204, 210], A0.interest.map(v => v / 10)],
    ['Tax rate (% of PBT)', [28, 27, 26], A0.taxRate],
  ],
};
const epsChg = i => (ne[i] / oe[i] - 1) * 100, pctS = v => `${v >= 0 ? '+' : '-'}${Math.abs(v).toFixed(1)}%`;
const ppAfterTax = PP * (1 - 0.2517);

const pb = V.blend.methods.find(m => m.key === 'pb'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside;
const out = {
  symbol: 'SJVN', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: M.price.last, priceDate: M.price.lastDate,
  rating: up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `NJHPS's new tariff lifts the hydro book; Buxar's second unit lifts the interest bill. FY27E EPS +${Math.round(epsChg(0))}%, BUY retained`,
  verdict: `A clear beat: PAT ₹${n0(act.pat)} cr against our ₹${n0(est.pat)} cr path, and ₹${n0(act.adjPat)} cr before ₹283 cr of earlier-period tariff revenue. We raise FY27E EPS ${Math.round(epsChg(0))}% (H1 is booked) and FY28-29E EPS ${Math.round(epsChg(1) * 10) / 10}-${Math.round(epsChg(2) * 10) / 10}%; the target rises to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${M.price.last.toFixed(2)} the stock offers ${Math.round(up)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+117% YoY, +61% QoQ), of which ₹283 cr relates to earlier periods: ₹243 cr of FY25-26 arrears under NJHPS's provisional 2024-29 tariff order and ₹40 cr of Buxar interim-tariff catch-up. Before it, ₹${n0(act.core)} cr, ${Math.round((act.core / est.rev - 1) * 100)}% above our ₹${n0(est.rev)} cr path; EBITDA before it ₹${n0(act.coreEbitda)} cr (our ₹${n0(est.ebitda)} cr).`,
    'The surprise is the old hydro book: standalone revenue before the arrears rose 25% YoY to ₹1,174 cr, where we had assumed an El Nino fall of 8% after Q1\'s -8%. The new NJHPS tariff (the arrears imply ~₹120 cr a year, which we had assumed neutral) explains part; water and Rampur\'s new tariff the rest. Without a call we cannot split them.',
    `Buxar now runs both units (Unit-2 COD 12-Sep): subsidiaries' revenue ₹827 cr (+30% QoQ), fuel ₹331 cr. Finance cost jumped to ₹488 cr (Q1 ₹326 cr): +₹91 cr in the subsidiaries (Unit-2) and +₹71 cr at the parent, which added no plant (most likely exchange losses). Debt ₹33,762 cr, debt/equity 2.25x.`,
    `What changed: FY27E hydro revenue ₹3,250 cr (was ₹2,650 cr), finance cost ₹1,780 cr (was ₹1,620 cr), tax 26.5% (was 28%; H1 25.9%). FY27E PAT ₹${n0(F.pat[0])} cr (+${Math.round((F.pat[0] / old.pat[0] - 1) * 100)}%); FY28-29E up ~1% (tariff gain mostly offset by interest). 1.7x Sep-28E P/B unchanged. The board also approved merging Buxar's STPL into SJVN.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter undercuts the one negative in our initiation, an El Nino year for the legacy hydro stations. Q1 standalone revenue fell 8% and we carried that through FY27E; Q2 came in 25% above last year before the arrears. CERC\'s provisional 2024-29 tariff for NJHPS, which we had assumed neutral, is worth ~₹120 cr a year on the arrears booked, and Q2 probably also carries the Apr-Jun differential; water did the rest. H1 core hydro revenue is ₹1,933 cr, +10% YoY. We lift FY27E hydro revenue to ₹3,250 cr (₹2,176 cr booked in H1; H2 ~₹1,075 cr = last year\'s lean-season core less 8% for El Nino, plus ~₹60 cr of the new tariff) and FY28-29E by ~5% for the tariff.',
    'Buxar is becoming a full-size business and a full-size interest bill. Subsidiaries\' finance cost rose to ₹276 cr (Q1 ₹185 cr) with Unit-2 for 19 days; the parent\'s rose to ₹212 cr (Q1 ₹141 cr) with no new plant, which we read as exchange losses and do not forecast. H2 at ~₹485 cr a quarter gives FY27E ₹1,780 cr (was ₹1,620 cr), FY28-29E +₹80 cr a year. CERC\'s 12-Oct interim tariff order removes one uncertainty; the final tariff and availability against the 85% norm remain the swing factors. Merging STPL into SJVN (subject to government approval) could let Buxar\'s early losses shelter the parent\'s tax; we do not model it.',
    `Net: FY27E EPS rises to ₹${ne[0].toFixed(2)} from ₹${oe[0].toFixed(2)}: the H1 beat, including ₹${n0(ppAfterTax)} cr after tax (₹${(ppAfterTax / sh).toFixed(2)} a share) of earlier-period tariff that will not recur, and a lower tax rate. FY28E and FY29E EPS move ${pctS(epsChg(1))} / ${pctS(epsChg(2))}. The higher FY27E profit adds to book: Sep-28E book ₹${r1(pb.metric)} (was ₹41.8), lifting the target ₹${n0(V.tp - prev.tp)}. The FY27E dividend (₹1.55, the government floor) is unchanged.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E book ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (1.7x P/B on Sep-28E owners' book: SJVN's own forward-P/B median since Apr-2021 adjusted for the power sector's de-rating) and roll nothing forward. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 2-Nov-2026 close of ₹${M.price.last.toFixed(2)}. The stock rose 5.8% on 2-Nov (30-Oct close ₹53.39) and is 5% below the ₹59.32 at initiation. The DCF (₹${Math.round(dcf.value)}) remains far below: FCFF stays negative while Arun-3, Luhri-I and Sunni Dam are built.`,
    scen: [['Bear', SC.bear.tp, '0.8x: weak water, Buxar near 60% availability with cost disallowed, Himachal projects taken back'], ['Base', V.tp, '1.7x Sep-28E book'], ['Bull', SC.bull.tp, '2.4x: normal water, Buxar at the 85% norm, Arun-3 on time from Dec-2028']],
  },
  risks: [
    'Buxar: final CERC tariff below the interim order or the ₹13,757 cr cost claim; availability below the 85% norm (coal logistics); interest cost above our run-rate.',
    'Hydrology and tariff: Q2 water may not repeat (FY28E assumes a normal year); the NJHPS and Rampur 2024-29 tariffs are provisional, and a lower final order would reverse part of the arrears.',
    'Exchange rate: the parent\'s foreign-currency loans; FY26 carried ₹341 cr of exchange losses and Q2 probably some. We forecast none.',
    'Projects: Himachal may take back Luhri-I, Sunni Dam and Dhaulasidh (no signed implementation agreement, note 7); Arun-3\'s transmission line awaits land and forest clearances in Nepal (CMD\'s meetings in Kathmandu, 2-Nov).',
    'Leverage: debt/equity 2.25x and rising with ~₹8,000 cr a year of capex; renewable curtailment and impairments at SGEL.',
  ],
  estimates,
  keyFinNote: 'FY26 includes ₹671 cr of pre-tax earlier-year tariff true-ups and ₹236 cr of impairments; FY27E includes the ₹283 cr of earlier-period tariff booked in Q2.',
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 30-Oct-2026 results and board disclosures filed with BSE/NSE, a 2-Nov report of the CMD\'s Nepal meetings (PSU Connect) and the 2-Nov closing price (Screener.in daily series). No Q2FY27 earnings call, presentation or consensus was found by that date. Consolidated; profit attributable to owners.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`SJVN Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} PAT ${Math.round(est.pat)} vs act ${act.pat} (adj ${Math.round(act.adjPat)})`);

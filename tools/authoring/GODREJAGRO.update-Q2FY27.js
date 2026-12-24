// Godrej Agrovet (GAVL) Q2FY27 results update, dated 9-Nov-2026: the trading day after the 6-Nov-2026 results (board meeting
// and earnings call on Friday 6-Nov; the 8-Nov Muhurat session is not counted). Writes data/raw/GODREJAGRO/research/updates/Q2FY27.json,
// read by public/update.html. New estimates, target and scenarios come from data/models/GODREJAGRO.json; old estimates are
// the initiation's (history.json). Usage: node src/model.js GODREJAGRO && node tools/authoring/GODREJAGRO.update-Q2FY27.js && node src/model.js GODREJAGRO
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GODREJAGRO', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GODREJAGRO.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-09';
if (M.meta.asOf !== DATE) throw new Error(`GODREJAGRO model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
// House price = NSE bhavcopy close (ClsPric) on the update date. The engine's series has no 9-Nov point and takes the 8-Nov
// Muhurat-session close (Rs612.20), so the update uses the bhavcopy close directly.
const PRICE = 591.55;
const UP = (V.tp / PRICE - 1) * 100;

// Sources, all public by the 9-Nov-2026 close. BSE's announcements API refuses our tool's identity, so the filing list was
// read from Screener's documents page; the deck and the call transcript were downloaded from BSE.
const SRC = {
  ppt: { t: 'Godrej Agrovet investor presentation, "Q2 and H1 FY27 Performance Update" (BSE/NSE, 6-Nov-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/6cd52bc5-ee3d-40cd-b30a-b4724ce0e597.pdf' },
  call: { t: 'Godrej Agrovet Q2FY27 earnings call, 6-Nov-2026 16:00 IST, hosted by ICICI Securities (transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=6a8d4575-129d-434d-aa74-f7dce054700a.pdf' },
  pr: { t: 'Godrej Agrovet Q2FY27 press release, as reported by Equity Bulls (6-Nov-2026, 20:36 IST)', url: 'https://www.equitybulls.com/news/378694/godrej-agrovet-q2-revenue-up-17-pbt-up-5-and-pat-up-22' },
  icn: { t: 'Indian Chemical News, "Godrej Agrovet Q2 profit up 22% despite slashing margins" (7-Nov-2026: revenue ₹2,994.98 cr, operating profit ₹199.73 cr)', url: 'https://www.indianchemicalnews.com/general/godrej-agrovet-q2-profit-up-22-despite-slashing-margins-32565' },
  scr: { t: 'Screener.in consolidated quarterly results (EBITDA = operating profit, other income below it; EPS on profit attributable to owners)', url: 'https://www.screener.in/company/GODREJAGRO/consolidated/' },
  nse: { t: 'NSE bhavcopy (capital market), 9-Nov-2026: GODREJAGRO close ₹591.55, ASTEC ₹527.20', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261109_F_0000.csv.zip' },
};

// GAM's implied Q2FY27 estimate: the initiation's FY27E less Q1FY27 actuals (revenue Rs2,855 cr, EBITDA Rs240 cr, profit to
// shareholders Rs134 cr), split over Q2-Q4 on last year's pattern (Q2FY26 = 33.7% of Q2-Q4FY26 revenue Rs7,618 cr, 35.9% of
// EBITDA Rs594 cr, 29.7% of profit Rs313 cr). EBITDA on Screener's basis (the model's): other income below EBITDA.
const q1 = { rev: 2855, ebitda: 240, pat: 6.99 * 19.23, patAll: 128, pbt: 181, eps: 6.99, coEbitda: 476 - 222 };
const q2fy26 = { rev: 2567, ebitda: 213, pat: 92.59, patAll: 84.34, pbt: 135, eps: 4.81, coEbitda: 221 };
const ly = { rev: 2567 + 2718 + 2333, ebitda: 213 + 242 + 139, pat: 93 + 115 + 105 };
const est = {
  rev: (init.estimates.sales[0] - q1.rev) * q2fy26.rev / ly.rev,
  ebitda: (init.estimates.ebitda[0] - q1.ebitda) * q2fy26.ebitda / ly.ebitda,
  pat: (init.estimates.pat[0] - 134) * 93 / ly.pat,
};
est.eps = est.pat / sh;
const act = { rev: 2994.98, ebitda: 199.73, coEbitda: 222, pbt: 143, patAll: 102.75, eps: 5.99 };
act.pat = act.eps * 19.23; // profit to shareholders from reported EPS on 19.23 cr shares (~Rs115 cr)
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'EBITDA, company basis (₹ cr)', a: act.coEbitda, e: null, c: null, y: q2fy26.coEbitda, q: q1.coEbitda, f: 'n0', note: 'Includes other income except the JV share' },
    { k: 'PBT incl. JV share (₹ cr)', a: act.pbt, e: null, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT incl. minorities (₹ cr)', a: act.patAll, e: null, c: null, y: q2fy26.patAll, q: q1.patAll, f: 'n0' },
    { k: 'PAT to shareholders (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E less Q1FY27 actuals, split over Q2-Q4 on last year's pattern: revenue ₹${n0(est.rev)} cr, EBITDA ₹${n0(est.ebitda)} cr (${r1(mg(est))}%), profit to shareholders ₹${n0(est.pat)} cr. EBITDA is Screener's (the model's) basis, with other income below it; the company's ₹222 cr adds other income except the JV share. Minorities bear 32.97% of Astec's loss, so profit to shareholders (~₹115 cr, from EPS ₹5.99) is above PAT. No pre-results consensus was found.`,
  src: [SRC.ppt, SRC.scr, SRC.icn],
};

// Segment revenue and profit (deck; Q1FY27 = H1 less Q2). Oil palm excludes trading (~Rs25 cr in Q2). ACI JV at 100%.
const seg = [
  // name, Q2 rev, Q1 rev, Q2FY26 rev, Q2 profit, Q1 profit, Q2FY26 profit, profit label
  ['Animal Nutrition', 1387, 1302, 1217, 93, 83, 70, 'segment result'],
  ['Oil palm', 784, 590, 613, 143, 99, 137, 'segment result'],
  ['Crop Care (standalone)', 198, 271, 139, 25, 86, 32, 'segment result'],
  ['Astec LifeSciences', 73, 84, 75, -19, 0, -6, 'EBITDA'],
  ['Creamline Dairy', 415, 465, 393, 5, 7, 18, 'EBITDA'],
  ['Godrej Foods', 198, 188, 182, 5, 5, 7, 'EBITDA'],
  ['ACI Godrej JV (100%)', 503, 437, 380, 25, 25, 21, 'PAT'],
];
const pch = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticalsHead: 'Revenue by business', geosHead: 'Profit by business', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [...seg.map(s => [s[0], pch(s[1], s[2]), pch(s[1], s[3])]), ['Consolidated', pch(act.rev, q1.rev), pch(act.rev, q2fy26.rev)]],
  geos: [...seg.filter(s => s[5] > 0 && s[6] > 0).map(s => [`${s[0].replace(/ \(.*\)$/, '')} ${s[7]}`, pch(s[4], s[5]), s[0].startsWith('ACI') ? 20 : pch(s[4], s[6])]),
    ['Consolidated EBITDA', pch(act.ebitda, q1.ebitda), pch(act.ebitda, q2fy26.ebitda)]],
  kpis: [
    ['Animal feed volume (lakh t)', '4.11', '4.03', 'Cattle feed +8%, layer +15%; broiler cut and shrimp exited. EBIT ₹2,254 a tonne (+28% YoY; guide ₹2,050-2,150)'],
    ['CPO realisation (₹ a tonne)', '~1,36,000', '1,34,783', '+23% YoY; PKO ₹2,50,000 (+20%). FFB volume +14%; oil extraction ratio ~18.9%, below Q2FY26'],
    ['Oil palm segment margin (%)', '18.2', '16.8', 'Q2FY26 22.4%: heat cut the oil extraction ratio; it recovered to last year\'s level by September'],
    ['Crop Care segment margin (%)', '12.6', '31.7', 'Q2FY26 23.3%: weak cotton herbicide demand and mix; Ashitaka sales ~6x in H1'],
    ['Astec revenue / EBITDA (₹ cr)', '73 / (19)', '84 / 0', 'CDMO ~₹15 cr (+15%), enterprise ~₹57 cr (~₹61 cr); incl. a ₹3 cr inventory write-down'],
    ['Creamline EBITDA margin (%)', '1.2', '1.5', 'Q2FY26 4.6%: milk, packaging and logistics inflation; value-added products ~49% of H1 sales'],
    ['Godrej Foods EBITDA + working media (%)', '5.8', '4.3', 'B2C +50%, ~38% of sales (~27% a year ago); EBITDA margin 2.7%'],
    ['Astec loss borne by minorities (₹ cr)', r1(act.pat - act.patAll).toFixed(1), '6.4', 'PAT ₹102.75 cr incl. minorities; ~₹115 cr to shareholders'],
    ['Net working capital (days)', '21', '–', 'Sep-25: 32 days (₹655 cr vs ₹894 cr); debt up ₹200-300 cr since March on an inventory build (CFO)'],
  ],
  src: [SRC.ppt, SRC.call, SRC.scr],
};

const quotes = [
  ['Sunil Kataria, CEO & MD', 'We think it\'s become tougher, but we will try to chase it.', 'call', '(on double-digit FY27 PBT growth)'],
  ['Sunil Kataria, CEO & MD', 'India is going to see a tough Rabi season because the reservoir levels have crashed.', 'call'],
  ['Sunil Kataria, CEO & MD', 'This would be the launch which in its first year would have crossed INR 100 crores in revenue.', 'call', '(Ashitaka)'],
  ['Sunil Kataria, CEO & MD', 'Our guidance for a double-digit volume growth on FFB stays.', 'call'],
  ['Sunil Kataria, CEO & MD', 'We will have to expect that next two quarters there is no respite.', 'call', '(milk prices)'],
  ['Sunil Kataria, CEO & MD', 'A meaningful impact will start coming in from, quarter four, and then scale up really in FY 28.', 'call', '(PKO derivatives plant)'],
  ['Ravishankar A., CFO', 'We have proactively increased our inventory holding levels to take the benefit of better prices.', 'call'],
].map(([who, text, s, ctx]) => ({ who: ctx ? `${who} ${ctx}` : who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json; drivers from versions/2026-09-30-initiation.json), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OA = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8')).assumptions;
const NA = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const sg = (A, k) => A.segments.find(s => s.key === k);
const dv = (label, k, f) => [label, sg(OA, k)[f], sg(NA, k)[f]];
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to shareholders (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    dv('Animal Nutrition revenue growth (%)', 'an', 'growth'),
    dv('Oil palm revenue growth (%)', 'veg', 'growth'),
    dv('Oil palm EBITDA margin (%)', 'veg', 'marginPct'),
    dv('Crop Care revenue growth (%)', 'cc', 'growth'),
    dv('Crop Care EBITDA margin (%)', 'cc', 'marginPct'),
    dv('Astec EBITDA margin (%)', 'ast', 'marginPct'),
    dv('Dairy EBITDA margin (%)', 'dairy', 'marginPct'),
    dv('Godrej Foods EBITDA margin (%)', 'food', 'marginPct'),
    ['Central costs (₹ cr)', OA.unallocated, NA.unallocated],
  ],
};

const P = V.sotp.parts, pv = re => P.filter(p => re.test(p.name)).reduce((s, p) => s + p.perShare, 0), pm = re => P.find(p => re.test(p.name)).metric;
const sotp = V.blend.methods.find(m => m.key === 'sotp'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const h1E = 440, h2E = F.ebitda[0] - h1E; // H1FY27 EBITDA (Screener: Rs240 cr + Rs200 cr); H2FY26 Rs381 cr
const epsCh = i => Math.round((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'GODREJAGRO', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-06', price: PRICE, priceDate: DATE,
  rating: UP >= 15 ? 'BUY' : UP >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(UP), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Feed and oil palm lift revenue; crop care, Astec and dairy take EBITDA 20% below our path. Estimates cut, HOLD retained',
  verdict: `Revenue beat our path by ${Math.round((act.rev / est.rev - 1) * 100)}% but EBITDA missed by ${Math.abs(Math.round((act.ebitda / est.ebitda - 1) * 100))}% (margin ${r1(mg(act))}% vs our ${r1(mg(est))}%); profit to shareholders was in line only because minorities bore part of Astec's loss and tax was lower. We cut FY27-29E EPS by ${-epsCh(0)}% / ${-epsCh(1)}% / ${-epsCh(2)}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${PRICE} the stock offers ${Math.round(UP)}% upside: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+17% YoY, +5% QoQ), ${Math.round((act.rev / est.rev - 1) * 100)}% above our path on higher prices: feed realisation +11%, CPO +23%, crop care +42% on a weak base. EBITDA ₹${n0(act.ebitda)} cr (−6% YoY; our ₹${n0(est.ebitda)} cr), margin ${r1(mg(act))}% (8.3% a year ago). Profit to shareholders ~₹${n0(act.pat)} cr (+24% YoY) matched our ₹${n0(est.pat)} cr: tax fell to 28% from 38%, and minorities bore ₹${r1(act.pat - act.patAll)} cr of Astec's loss.`,
    'Animal Nutrition was the bright spot: segment result +32%, ₹2,254 a tonne (above the guided ₹2,050-2,150). Oil palm result rose only 4% (margin 18.2% vs 22.4%) as summer heat cut the oil extraction ratio. Crop care result fell 23% (margin 12.6%), Astec lost ₹19 cr at EBITDA and Creamline earned 1.2%: the El Niño year and milk inflation.',
    'On the call management called its double-digit FY27 PBT growth aim "tougher", warned of a weak rabi for agrochemicals and of no relief in milk costs for two quarters; it kept double-digit FFB volume growth and expects the PKO derivatives plant to contribute from Q4.',
    `What changed: we cut crop care, Astec, dairy and foods margins and lift central costs; feed and oil palm revenue go up. FY27E EBITDA falls ${Math.abs(Math.round((F.ebitda[0] / old.ebitda[0] - 1) * 100))}% to ₹${n0(F.ebitda[0])} cr. Astec's stake is marked to market (−27% since 30-Sep). Method and multiples are unchanged; the target falls ${Math.abs(Math.round((V.tp / prev.tp - 1) * 100))}% to ₹${n0(V.tp)}.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation argued that FY26 profit rode war-inflated palm prices and that the weaker businesses (crop care, Astec, dairy, foods) would take years to earn their cost of capital. Q2 shows the split sharply. Feed and oil palm earned ₹236 cr of segment result (₹207 cr a year ago). Crop care\'s segment result plus Astec, Creamline and Godrej Foods EBITDA came to ₹16 cr (₹51 cr). The El Niño year hit three of these four businesses at once.',
    `H1 EBITDA on our basis is ₹${h1E} cr, 9% below H1FY26; our old FY27E (₹${n0(old.ebitda[0])} cr) needed H2 up 31%. New FY27E EBITDA ₹${n0(F.ebitda[0])} cr implies H2 ₹${n0(h2E)} cr (+${Math.round((h2E / 381 - 1) * 100)}% YoY). Feed holds its per-tonne profit. Oil palm recovers its extraction ratio, but the CPO price eases. Crop care stays flat at a ~19% H2 margin (our basis), Astec is near break-even and Creamline is at ~1.6%. Central costs rise to ₹315 cr with new hires. FY27E PBT ₹${n0(F.pbt[0])} cr is 5% below FY26: management still aims for double-digit growth.`,
    `FY28-29E fall less (EPS −${-epsCh(1)}% / −${-epsCh(2)}%). Crop care margin is now 27% / 28% (was 30%): new products earn less than Hitweed, and cotton recovers slowly. Astec 3% / 7%, dairy 3.0% / 3.5%, foods 5.5% / 6.0%. Higher feed and oil palm revenue offsets part of this. Oil palm margin stays at 19.5%: the PKO derivatives plant (management: ~2 pt of margin over 2-4 years) offsets an easing CPO price.`,
  ],
  valuation: {
    rows: [
      ['Sum of the parts (primary)', 'Sep-28E EBITDA by business; Astec at market less 20%; ACI on P/E; less net debt', Math.round(sotp.value)],
      ['Animal Nutrition', `11x Sep-28E EBITDA ₹${n0(pm(/^Animal/))} cr`, Math.round(pv(/^Animal/))],
      ['Oil palm', `11x Sep-28E EBITDA ₹${n0(pm(/^Vegetable/))} cr`, Math.round(pv(/^Vegetable/))],
      ['Crop Care (standalone)', `12x Sep-28E EBITDA ₹${n0(pm(/^Crop/))} cr`, Math.round(pv(/^Crop/))],
      ['Dairy, foods, others', '14x / 12x / 5x Sep-28E EBITDA', Math.round(pv(/^(Dairy|Godrej Foods|Others)/))],
      ['Central costs', `${P.find(p => /^Central/.test(p.name)).mult}x ₹${n0(-pm(/^Central/))} cr`, Math.round(pv(/^Central/))],
      ['Astec, ACI JV, net debt', 'Astec 67% at ₹527.20 less 20%; ACI 12x P/E; Sep-27E net debt', Math.round(pv(/^(Astec|Add back|ACI|Less: ACI|Net debt)/))],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `Method, multiples and the Sep-28E basis are unchanged (the street's sum of the parts). Two inputs follow the method: Astec is marked to the 9-Nov close (₹527.20 vs ₹722.75), −₹12 a share, and the central-cost multiple is recomputed at 11.3x. Lower crop care, dairy and foods EBITDA, higher central costs and net debt take ~₹41 a share; feed and oil palm add ~₹13. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(UP)}% above the 9-Nov close of ₹${PRICE}. The stock closed at ₹601.60 on 6-Nov and ₹612.20 in the 8-Nov Muhurat session.`,
    scen: [['Bear', SC.bear.tp, 'Multiples −2x; CPO back to pre-war levels; crop care and Astec margins 3 pt lower; Astec at −30%'], ['Base', V.tp, 'Sum of the parts on Sep-28E EBITDA; Astec at market −20%'], ['Bull', SC.bull.tp, 'Multiples +2x; CPO stays high and FFB grows double digit; crop care margin back near 30%; Astec at −10%']],
  },
  risks: [
    'Weather: a weak rabi (reservoirs at a 10-year low) hits crop care and Astec again in H2; a poor 2027 monsoon would delay the FY28E recovery (crop care margin 27%).',
    'Palm oil: CPO has fallen from its September high and the import duty was cut. Oil palm margin follows the price through the farmer-price formula, and Andhra Pradesh\'s new fruit-price order is pending.',
    'Input costs: maize, soymeal and milk stay high beyond two quarters, keeping dairy and foods margins near 1-3% (our FY28E 3.0% / 5.5%).',
    'Astec: losses persist (our ~₹84 cr in FY27E, ~₹58 cr in FY28E); its share price sets ~5% of our target and fell 27% in six weeks.',
    'Upside: PKO derivatives and maturing plantations lift oil palm EBITDA faster (management: "healthy double-digit" CAGR), or Ashitaka-led diversification restores crop care margins sooner.',
  ],
  estimates,
  keyFinNote: 'PAT and EPS are profit to shareholders (after minorities\' share of Astec\'s losses); EBITDA on Screener\'s basis, other income below it.',
  asOfNote: 'Written with information public by the close on 9-Nov-2026: the 6-Nov-2026 results, investor presentation and earnings call (6-Nov, 16:00 IST), results-day coverage (Equity Bulls 6-Nov, Indian Chemical News 7-Nov), and the 9-Nov NSE closes of GAVL and Astec. No pre-results consensus was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`GODREJAGRO Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${Math.round(act.pat)}; EPS old ${oe.map(r1)} new ${ne.map(r1)}`);

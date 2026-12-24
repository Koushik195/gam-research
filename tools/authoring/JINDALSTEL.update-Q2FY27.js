// Jindal Steel Q2FY27 results update (dated 26-Oct-2026, the trading day after the Friday 23-Oct-2026 results and call).
// Writes data/raw/JINDALSTEL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/JINDALSTEL.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js JINDALSTEL && node tools/authoring/JINDALSTEL.update-Q2FY27.js && node src/model.js JINDALSTEL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JINDALSTEL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JINDALSTEL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-26';
if (M.meta.asOf !== DATE) throw new Error(`JINDALSTEL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => (b ? r1((a / b - 1) * 100) : null);

// Sources (all public by the 26-Oct-2026 close). The company presentation and press release were filed with the
// exchanges on 23-Oct-2026; figures are taken from Screener's quarterly table and results-day reports of them.
const SRC = {
  call: { t: 'Jindal Steel Q2FY27 earnings call, 23-Oct-2026, as summarised by Compounding AI (24-Oct-2026)', url: 'https://compoundingai.in/market-news/jindalstel-q2-fy27-earnings-call' },
  sov: { t: 'Jindal Steel Q2FY27 concall summary, Sovrenn (call of 23-Oct-2026)', url: 'https://www.sovrenn.com/knowledge/jindal-steel-q2-fy27-concall-record-revenue-strong-h2-outlook-outlook' },
  ppt: { t: 'Jindal Steel Q2FY27 earnings presentation (23-Oct-2026), as reported by Investywise', url: 'https://www.investywise.com/jindal-steel-ltd-q2fy27-earnings-presentation/' },
  fin: { t: 'Finimize, 23-Oct-2026 (LSEG consensus PAT, share reaction)', url: 'https://finimize.com/content/jindal-steels-profit-beat-estimates-on-strong-volume-growth' },
  pl: { t: 'Prabhudas Lilladher, Q2FY27 result update, 24-Oct-2026 (BUY, TP Rs1,245)', url: 'https://plindia.com/ResReport/JINDALST-24-10-26-PL.pdf' },
  scr: { t: 'Screener.in quarterly results and daily price (consolidated)', url: 'https://www.screener.in/company/JINDALSTEL/consolidated/' },
};

// GAM's Q2 estimate = the initiation's FY27E less reported Q1, spread evenly over Q2-Q4 (assumptions._volWhy:
// "Q2-Q4 need ~2.76 MT a quarter"; _marginWhy: "Q2-Q4 at ~Rs12,000/t").
const o = init.estimates, q1 = { vol: 2.23, rev: 15482, ebitda: 2667, pat: 844, eps: 8.28 };
const est = { vol: (10.5 - q1.vol) / 3, rev: (o.sales[0] - q1.rev) / 3, ebitda: (o.ebitda[0] - q1.ebitda) / 3, pat: (o.pat[0] - q1.pat) / 3 };
est.eps = est.pat / sh;
const act = { vol: 2.38, rev: 16679, ebitda: 2504, pat: 771, eps: 7.59, scrEbitda: 2571 };
const yo = { vol: 1.87, rev: 11686, ebitda: 1875, pat: 635, eps: 6.26 };
const pt = x => x.ebitda / x.vol * 10, nsr = x => x.rev / x.vol * 10, mg = x => x.ebitda / x.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Sales volume (MT)', a: act.vol, e: est.vol, c: null, y: yo.vol, q: q1.vol, f: 'n2' },
    { k: 'Revenue per tonne (₹)', a: nsr(act), e: nsr(est), c: null, y: nsr(yo), q: nsr(q1), f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yo.rev, q: q1.rev, f: 'n0' },
    { k: 'Adjusted EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yo.ebitda, q: q1.ebitda, f: 'n0', note: 'Company basis, excluding one-off FX (Screener operating profit ₹2,571 cr)' },
    { k: 'EBITDA per tonne (₹)', a: 10529, e: pt(est), c: null, y: 10010, q: 11937, f: 'n0', note: 'Company figures' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yo), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: 714, y: yo.pat, q: q1.pat, f: 'n0', note: 'Consensus = LSEG (via Finimize); PL estimate ₹630 cr' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yo.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E less reported Q1, spread evenly over Q2-Q4: ${est.vol.toFixed(2)} MT, ₹${n0(est.rev)} cr revenue, ₹${n0(est.ebitda)} cr EBITDA (~₹${n0(pt(est))}/t), ₹${n0(est.pat)} cr PAT. That path assumed a quick ramp at Angul; consensus (LSEG ₹714 cr PAT) was far lower. Revenue is Screener's (company net revenue ₹16,704 cr). Q2FY26 EBITDA is the company's adjusted figure (FY26 less Q1, Q3, Q4).`,
  src: [SRC.scr, SRC.ppt, SRC.fin, SRC.pl],
};

const ops = {
  verticals: [
    ['Sales volume', pc(act.vol, q1.vol), pc(act.vol, yo.vol)],
    ['Revenue per tonne', pc(nsr(act), nsr(q1)), pc(nsr(act), nsr(yo))],
    ['Revenue', pc(act.rev, q1.rev), pc(act.rev, yo.rev)],
    ['Adjusted EBITDA', pc(act.ebitda, q1.ebitda), pc(act.ebitda, yo.ebitda)],
    ['EBITDA per tonne', pc(pt(act), pt(q1)), pc(pt(act), pt(yo))],
    ['PAT', pc(act.pat, q1.pat), pc(act.pat, yo.pat)],
  ],
  geos: [
    ['Finance cost', pc(566, 548), pc(566, 371)],
    ['Depreciation', pc(947, 926), pc(947, 750)],
    ['Total expenses (Screener)', pc(14107, 12822), pc(14107, 9605)],
    ['Net debt', pc(14786, 15927), null],
    ['Capex', pc(1228, 3187 - 1228), null],
  ],
  kpis: [
    ['Sales volume (MT)', '2.38', '2.23', 'Q2 record; domestic ~92% (Q1 91%); exports ~0.1 MT a month, mainly HRC and plates'],
    ['Revenue per tonne (₹)', n0(nsr(act)), n0(nsr(q1)), 'HRC ₹51,000 → 60,000/t and TMT ₹52,000 → 59,000/t through the quarter'],
    ['Adjusted EBITDA per tonne (₹)', '10,529', '11,937', 'Coking coal +US$12-15/t; other expenses +13% QoQ (freight, monsoon consumption)'],
    ['Value-added share (%)', '57', '66', 'TMT cut to 0.12 MT a month (from 0.22) and ~0.1 MT moved to flats'],
    ['Captive iron ore, Kasia (%)', '33', '25', 'Slurry pipeline (Barbil-Angul, 20,000 t/day) commissioned: ~₹700/t freight saving'],
    ['Captive coal (% of need)', '50-55', '~50', 'Target 65-70% next year'],
    ['Net debt (₹ cr)', '14,786', '15,927', 'Net debt/EBITDA 1.51x (1.71x); cash ₹7,237 cr'],
    ['Capex (₹ cr)', '1,228', n0(3187 - 1228), 'H1 ₹3,187 cr; FY27 guidance ₹7,500-10,000 cr'],
    ['Angul blast furnace (t/day)', '10,500 (Oct)', '', '11,000 in November, 12,000 in December'],
  ],
  src: [SRC.ppt, SRC.call, SRC.sov, SRC.scr],
};

// Only short phrases are quoted in the third-party call summaries; the transcript was not on file by 26-Oct.
const quotes = [
  ['Management, on realisations in Q3 and Q4 (festive construction demand, end of monsoon, late-Q2 HRC strength)', 'Much better.', 'call'],
  ['Management, on the flat:long product mix', 'We\'ll try to maintain 65-35, including plates.', 'call'],
  ['V R Sharma, MD, on net debt/EBITDA of 1.5x', 'One of the best.', 'call'],
  ['Management, on capacity expansion after the Angul programme (to MK Global)', 'Earn and invest.', 'sov'],
  ['Management, on commissioning three more coal gasifiers by June 2027', 'Hopefully.', 'call'],
  ['Management, on approvals for the Utkal B2 coal mine', 'No obstacle.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const oe = o.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: o.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: o.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: o.ebitda.map((v, i) => v / o.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: o.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Sales volume (MT)', [10.5, 12.0, 13.0], A.steelBuild.volume],
    ['Revenue per tonne (₹ 000)', [68.5, 67.0, 66.5], A.steelBuild.nsr.map(v => v / 1000)],
    ['EBITDA per tonne (₹ 000)', [12.0, 12.5, 12.5], A.steelBuild.ebitdaPerTonne.map(v => v / 1000)],
  ],
};

const sotp = V.blend.methods.find(m => m.key === 'sotp'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const sepEbitda = (F.ebitda[1] + F.ebitda[2]) / 2;
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'JINDALSTEL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-23', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Record volumes, thinner spreads: Angul ramp runs a quarter late. Estimates and target cut, HOLD retained',
  verdict: `A miss against our path (EBITDA ₹${n0(act.ebitda)} cr vs ₹${n0(est.ebitda)} cr) but a beat on street PAT. We cut FY27-29E EBITDA by ${Math.round(-pc(F.ebitda[0], o.ebitda[0]))}-${Math.round(-pc(F.ebitda[2], o.ebitda[2]))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock is fairly valued: ${rating}.`,
  takeaways: [
    `Volumes a Q2 record at 2.38 MT (+27% YoY, +7% QoQ) and revenue ₹${n0(act.rev)} cr (+43% YoY) on ₹${n0(nsr(act))}/t, but 14% short of the ~2.76 MT a quarter our 10.5 MT FY27E needed: the new Angul blast furnace is only reaching 10,500 t/day in October.`,
    `Adjusted EBITDA ₹${n0(act.ebitda)} cr (+34% YoY, −6% QoQ); EBITDA/t fell to ₹10,529 from ₹11,937 (−12%) as coking coal rose, value-added share dropped to 57% (TMT cut, more plain flats and exports) and monsoon freight and consumption pushed other expenses up 13%. Our path assumed ~₹12,000/t.`,
    `PAT ₹${n0(act.pat)} cr beat the LSEG consensus (₹714 cr) and PL (₹630 cr) but was ${Math.round(-pc(act.pat, est.pat))}% below our path. Net debt fell ₹1,141 cr to ₹14,786 cr (1.51x EBITDA): capex slowed to ₹1,228 cr.`,
    `What changed: H2 now needs 9-9.5 lakh t a month to reach even 10.5 MT; we model 10.0 MT for FY27E (11.5 / 12.5 MT for FY28-29E) and trim EBITDA/t for dearer coking coal (Q3 +US$20-25/t). The 8x Sep-28E EV/EBITDA is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the initiation thesis on volume (the 15.6 MTPA Angul complex is filling) but shows the ramp is slower and less profitable than management\'s July path. The blast furnace was to reach 12,000 t/day by September; it is at 10,500 in October and 12,000 only in December. The low end of the 10.5-11.0 MT guidance needs H2 sales 28% above H1; we no longer assume it and model 10.0 MT.',
    'Spreads: realisations held up (₹70,080/t, a touch above Q1) only because steel prices rose through the quarter; mix went the wrong way (value-added share 57% vs 66%) as weak TMT demand pushed tonnes into plain flats and exports. Q3 opens with HRC and TMT near ₹60,000/t, which should more than absorb the US$20-25/t coking-coal rise; the slurry pipeline (₹700/t) and coal gas instead of propane add from Q3. We model H2 at ~₹11,750/t and FY27E at ₹11,500/t (was ₹12,000), FY28-29E at ₹12,250/t (was ₹12,500).',
    `Cash: the balance sheet is the bright spot. Net debt fell to ₹14,786 cr and capex is tracking below plan (H1 ₹3,187 cr); we lower FY27E capex to ₹7,500 cr. DRI-2 and the second pellet plant (June 2027) remain the next leg of volume and cost; we give them a quarter's slippage in FY28E.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA, sum of the parts (primary)', `8x Sep-28E EBITDA ₹${n0(sepEbitda)} cr, less net debt at Sep-27E and minorities`, Math.round(sotp.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (8x EV/EBITDA on Sep-28E, the stock's own forward median since 2021 adjusted for the steel sector's move); a quarter of slower ramp and dearer coal does not change the evidence on the multiple. Sep-28E EBITDA falls ${Math.round(-pc(sepEbitda, (o.ebitda[1] + o.ebitda[2]) / 2))}% to ₹${n0(sepEbitda)} cr, partly offset by lower net debt. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(Math.abs(V.upside))}% ${V.upside < 0 ? "below" : "above"} the 26-Oct-2026 close of ₹${n0(M.price.last)}: HOLD. The stock fell ~2% on 23-Oct to ₹1,016 and recovered to ₹1,040 on 26-Oct. Our target is below PL's ₹1,245 (24-Oct, 7.5x Sep-28E): we give less credit to the cost savings.`,
    scen: [['Bear', SC.bear.tp, '6.5x: imports return as the safeguard duty steps down, EBITDA/t ~₹10,250 (3 pts of margin lower)'], ['Base', V.tp, '8x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '8x: ramp to rating by early 2027, savings in full, EBITDA/t ~₹13,250 (1.5 pts higher)']],
  },
  risks: [
    'Upside: faster blast-furnace ramp (12,000 t/day in December, 13,000 soon after) and HRC holding above ₹60,000/t would put FY27E volume and EBITDA back near our initiation path.',
    'Coking coal: a further US$20/t if the West Asia disruption persists; each US$10/t is ~₹700-800/t of hot metal.',
    'Steel prices: the safeguard duty steps down from April 2027 and new industry capacity arrives; TMT stays weak.',
    'Execution: DRI-2, pellet plant 2 and three gasifiers all due by June 2027 (management: "hopefully"); equipment shipping delays flagged.',
    'Capital allocation: management\'s ₹1 lakh crore revenue ambition could bring new capacity beyond "earn and invest".',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 26-Oct-2026: the 23-Oct-2026 results, presentation and earnings call (cited from results-day summaries; the transcript was filed later), results-day news, a broker note of 24-Oct-2026, and the 26-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`JINDALSTEL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} vs act ${act.ebitda}; est PAT ${Math.round(est.pat)} vs act ${act.pat}`);

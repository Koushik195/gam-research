// Adani Enterprises Q2FY27 results update (dated 29-Oct-2026, the trading day after the 28-Oct-2026 results and call).
// Writes data/raw/ADANIENT/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/ADANIENT.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js ADANIENT && node tools/authoring/ADANIENT.update-Q2FY27.js && node src/model.js ADANIENT
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ADANIENT', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ADANIENT.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`ADANIENT model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 29-Oct-2026 close). The company's results presentation was not fetched (scope);
// figures are the company's results release as reported on results day, and Screener's quarterly table.
const SRC = {
  pr: { t: 'AEL Q2FY27 results release, 28-Oct-2026, as reported by Republic World (28-Oct-2026, 19:27 IST)', url: 'https://www.republicworld.com/initiatives/adani-enterprises-q2-results-ebitda-surges-62-to-6316-crore-income-jumps-74-to-38023-crore-2026-10-28-139874' },
  iw: { t: 'Investywise, 28-Oct-2026 (results release tables: consolidated, airports, ANIL, copper H1)', url: 'https://www.investywise.com/adani-enterprises-h1-q2-fy27-financial-results-announced/' },
  call: { t: 'AEL Q2FY27 earnings call, 28-Oct-2026 (audio on adanienterprises.com), as summarised by CompoundingAI and Quartr', url: 'https://compoundingai.in/market-news/adanient-q2-fy27-earnings-call' },
  qr: { t: 'Quartr Q2 FY26/27 event summary, 28-Oct-2026 (consolidated and guidance)', url: 'https://quartr.com/events/adani-enterprises-limited-adanient-q2-26-27_oqo0neMp' },
  bt: { t: 'Business Today, 29-Oct-2026 13:56 IST (broker targets: Cantor, IIFL, MOFSL, Jefferies; intraday move)', url: 'https://www.businesstoday.in/markets/stocks/story/adani-enterprises-shares-ael-targets-by-cantor-fitzgerald-mofsl-iifl-and-jefferies-564500-2026-10-29' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily price series', url: 'https://www.screener.in/company/ADANIENT/consolidated/' },
};

// GAM's Q2 estimate = the initiation's FY27E less Q1FY27 actual, spread evenly over Q2-Q4 (the initiation gave no
// quarterly phasing; copper and Navi Mumbai ramp through the year, so an even split is if anything generous to Q2).
// Q1: revenue ₹32,924 cr, Screener EBITDA ₹5,019 cr, company EBITDA ₹5,642 cr (H1 11,958 less Q2 6,316), attributable
// PAT before the ₹2,644 cr OFAC settlement ₹1,484 cr (reported −₹1,160 cr = H1 332 less Q2 1,492). Company EBITDA
// adds other income (FY27E ₹2,500 cr). Finance cost FY27E ₹8,600 cr less Q1 ₹2,421 cr.
const o = init.estimates, q3 = (fy, q1) => (fy - q1) / 3;
const est = { rev: q3(o.sales[0], 32924), ebitda: q3(o.ebitda[0], 5019), cebitda: q3(o.ebitda[0] + 2500, 5642), fin: q3(8600, 2421), pat: q3(o.pat[0], 1484) };
est.eps = est.pat / sh;
const act = { rev: 37216, ebitda: 5509, cebitda: 6316, fin: 2296, pat: 1492, eps: 1492 / sh };
const q1 = { rev: 32924, ebitda: 5019, cebitda: 5642, fin: 2421, pat: 1484, eps: 1484 / sh };
const ly = { rev: 21249, ebitda: 3307, cebitda: 3902, fin: 1711, pat: null, eps: null };
const mg = x => x.ebitda / x.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA, Screener basis (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'EBITDA, company basis (₹ cr)', a: act.cebitda, e: est.cebitda, c: null, y: ly.cebitda, q: q1.cebitda, f: 'n0', note: 'incl. other income' },
    { k: 'Finance cost (₹ cr)', a: act.fin, e: est.fin, c: null, y: ly.fin, q: q1.fin, f: 'n0' },
    { k: 'PAT to owners, pre-exceptional (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, pre-exceptional (₹)', a: act.eps, e: est.eps, c: null, y: null, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = initiation FY27E less Q1FY27 actual, spread evenly over Q2-Q4. Q2FY26 reported PAT to owners ₹3,304 cr included a ₹3,583 cr exceptional gain (AWL stake sale), so no like-for-like YoY; Q1FY27 before the ₹2,644 cr OFAC settlement. EPS on 135.37 cr post-QIP shares. No published consensus found; post-results, MOFSL and Jefferies called the quarter a beat against their numbers.',
  src: [SRC.pr, SRC.iw, SRC.scr],
};

// Segment EBITDA (company definition): Q2 actual, GAM implied quarter, Q1, Q2FY26. Implied quarter = (FY27E − Q1)/3
// where Q1 is disclosed (airports 1,634, ANIL 972, copper 749, roads 288), else FY27E/4 (mining services, IRM).
const segs = [
  ['Airports', 1641, (7189 - 1634) / 3, 1634, 1062],
  ['New energy (ANIL)', 1094, (4324 - 972) / 3, 972, 1172],
  ['Copper (Kutch Copper)', 1283, (2511 - 749) / 3, 749, null],
  ['Mining services', 407, 2099 / 4, null, null],
  ['IRM (coal trading)', 654, 3038 / 4, null, null],
  ['Roads', 354, (1666 - 288) / 3, 288, null],
];
const ops = {
  // The page's first two tables are headed "Industry vertical / Geography" and "QoQ CC / YoY CC" (TCS layout): here they
  // carry segment EBITDA growth (₹, QoQ / YoY) and operating-volume growth (QoQ / YoY).
  verticals: segs.map(s => [`${s[0]} EBITDA (₹${n0(s[1])} cr; GAM ₹${n0(s[2])} cr)`, s[3] ? r1((s[1] / s[3] - 1) * 100) : null, s[4] ? r1((s[1] / s[4] - 1) * 100) : null]),
  geos: [
    ['Airport passengers (21.2 m)', r1((21.2 / (45.4 - 21.2) - 1) * 100), -6.2],
    ['Air traffic movements (141.9k)', r1((141.9 / (302.3 - 141.9) - 1) * 100), -4.3],
    ['Airport cargo (3.2 lakh t)', r1((3.2 / 3.0 - 1) * 100), 10.3],
    ['Module sales (1,478 MW)', r1((1478 / (2818 - 1478) - 1) * 100), 35.2],
    ['WTG sets sold (35)', r1((35 / (99 - 35) - 1) * 100), 25.0],
    ['Copper sold (80.6 kt)', r1((80.6 / 64.7 - 1) * 100), r1((80.6 / 11.8 - 1) * 100)],
    ['MDO dispatch (10.7 MMT)', r1((10.7 / 11.8 - 1) * 100), 1.9],
    ['IRM sales volume (7.4 MMT)', r1((7.4 / 8.3 - 1) * 100), -34.5],
  ],
  kpis: [
    ['Tables above', 'Segment EBITDA', 'Volumes', 'Left: segment EBITDA growth in ₹ (not constant currency) with GAM\'s implied quarter; right: volume growth QoQ / YoY'],
    ['Copper EBITDA / t (₹ \'000)', n0(1283e7 / 80600 / 1000), n0(749e7 / 64700 / 1000), 'Q2 margin 8.6% on ₹14,843 cr revenue; 64% utilisation'],
    ['Airports EBITDA margin (%)', '43.3', '43.4', 'Total income ₹3,786 cr (+20% YoY); PBT (₹290 cr) on Navi Mumbai depreciation'],
    ['ANIL EBITDA margin (%)', '29.8', '24.7', 'Total income ₹3,669 cr (+15% YoY); Q1 had an ₹89 cr one-off duty'],
    ['Module capacity (GW)', '10', '5.7', '4.3 GW TOPCon line commissioned Sep-2026; 6 GW cell line on schedule'],
    ['IRM EBITDA margin (%)', '9.1', '12.0', 'Revenue ₹7,169 cr; handling volume 6.0 MMT (+41% YoY)'],
    ['Data centres operational (MW)', '94.6', '65.4', '+10 MW Noida, +19.2 MW Pune; 240 MW Navi Mumbai order, 1.2+ GW tied up'],
    ['Credit rating', 'CARE AA / Stable', '–', 'Upgraded; the highest in AEL\'s history'],
  ],
  src: [SRC.pr, SRC.iw, SRC.call],
};

const quotes = [
  ['Management, Q2FY27 call (on Navi Mumbai)', 'Run rate of 5 million passengers per quarter by the exit of FY28 (calendar Q1 2028), against an annual capacity of 20 million.', 'call', 'paraphrase'],
  ['Management, Q2FY27 call (on the toll roads)', 'The Ganga Expressway toll ramp-up has been "slightly off the mark" against our estimates.', 'call', 'paraphrase'],
  ['Management, Q2FY27 call (on copper)', 'Utilisation should reach 80-85% by the end of FY27; long-term EBITDA margin of 4-6%.', 'call', 'paraphrase'],
  ['Management, Q2FY27 call (on capex)', 'Capex of about ₹35,000-40,000 crore a year for the next couple of years, led by airports, data centres and PVC.', 'qr', 'paraphrase'],
  ['Management, Q2FY27 call (on mining services and IRM)', 'Volumes expected 10-15% above last year, subject to seasonality and market conditions.', 'qr', 'paraphrase'],
  ['Gautam Adani, Chairman', 'We live in an age of such intense disruption that the scale of our ambitions must continuously grow.', 'pr', 'quote'],
].map(([who, text, s, kind]) => ({ who: kind === 'paraphrase' ? `${who} (reported summary, not verbatim)` : who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const oe = o.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: o.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: o.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: o.ebitda.map((v, i) => v / o.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: o.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Airports EBITDA (₹ \'00 cr)', [71.9, 88.3, 103.9], [68.5, 84.2, 99.0]],
    ['Copper EBITDA (₹ \'00 cr)', [25.1, 25.0, 24.5], [41.7, 37.7, 36.0]],
    ['Copper EBITDA margin (%)', [5.3, 4.4, 4.1], [7.0, 5.5, 5.0]],
    ['Mining services EBITDA (₹ \'00 cr)', [21.0, 26.4, 31.1], [19.6, 24.2, 28.5]],
    ['Roads EBITDA margin (%)', [25, 28, 30], [22, 26, 29]],
    ['Finance cost (₹ \'00 cr)', [86, 92, 97], [93, 97, 101]],
  ],
};

const P = V.sotp.parts, ps = k => P.filter(p => k.test(p.name)).reduce((t, p) => t + p.perShare, 0);
const pe = V.blend.methods.find(m => m.key === 'pe');
const out = {
  symbol: 'ADANIENT', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Copper windfall carries the quarter; airports and roads lag. Target ₹${n0(V.tp)}, SELL retained`,
  verdict: `A beat on profit (pre-exceptional PAT ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr), almost all from copper prices. Airports, roads and mining services missed. We raise FY27E EPS ${r1((ne[0] / oe[0] - 1) * 100)}% but leave FY28-29E flat and trim the target 1% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)}, ${Math.round(-V.upside)}% downside: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+75% YoY, +13% QoQ) and company EBITDA ₹${n0(act.cebitda)} cr (+62%), 6-7% above our path. Pre-exceptional PAT to owners ₹${n0(act.pat)} cr, 26% above our ₹${n0(est.pat)} cr; reported PAT fell 55% YoY only because Q2FY26 had a ₹3,583 cr AWL gain.`,
    'Copper did it: EBITDA ₹1,283 cr (8.6% margin, ~₹1.6 lakh/t) on 80.6 kt at 64% utilisation, more than twice our ₹587 cr. H1 copper EBITDA ₹2,033 cr is already 81% of our old full year; management still calls 4-6% the long-term margin.',
    'The core infrastructure missed: airports EBITDA ₹1,641 cr (flat QoQ, our path ₹1,852 cr) with passengers down 6% YoY; roads ₹354 cr (path ₹459 cr; toll ramp "slightly off the mark"); mining services ₹407 cr on flat dispatch. ANIL ₹1,094 cr was in line; module capacity is now 10 GW.',
    'What changed: copper margins up (7.0% / 5.5% / 5.0%), Navi Mumbai slower (FY27E airport growth 22%, was 28%), MDO volumes +10% (was +18%), roads margin −3 pt, finance cost +₹700 cr. The copper gain sits on a 6x multiple, the airport cut on 14x: SOTP down 1%.',
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that AEL\'s value is concentrated in airports, and that the street pays for growth that is still being built with debt. Q2 does not change that. The upside came from the lowest-multiple business (copper, at commodity-cycle margins), while airports, the business that carries ~50% of broker EVs, produced flat EBITDA QoQ and lower traffic. Airports PBT was a loss of ₹290 cr as Navi Mumbai depreciation arrived.',
    `Estimates: FY27E EBITDA +${r1((F.ebitda[0] / o.ebitda[0] - 1) * 100)}% and EPS +${r1((ne[0] / oe[0] - 1) * 100)}% on copper; FY28E EPS ${r1((ne[1] / oe[1] - 1) * 100)}% and FY29E ${r1((ne[2] / oe[2] - 1) * 100)}% as copper margins revert towards management's 4-6% while the slower Navi Mumbai ramp, lower MDO volume growth and higher finance cost carry through. We take management's 5 m passengers a quarter by FY28 exit as the Navi Mumbai path.`,
    'Balance sheet: capex guidance is unchanged at ₹35-40K cr a year and CARE upgraded AEL to AA. Our Sep-27E net debt (incl. shareholder loans) rises from ₹1,02,650 cr to ₹1,03,590 cr through the initiation\'s cash-flow bridge, on the higher finance cost. On the call management described the Jaiprakash (JAL) NCLT matter as "completely off the table" for AEL; we could not confirm what that means for the ₹14,535 cr plan and keep it at cost, with the deferred consideration deducted, until the filing is clear.',
  ],
  valuation: {
    rows: [
      ['Airports, net of outside shareholders', `14x Sep-28E EBITDA; less AAI/CIDCO and new investors`, Math.round(ps(/airports/i))],
      ['ANIL, MDO, IRM, copper, roads', `9.5x / 12x / 12x / 6x / 14x Sep-28E EBITDA`, Math.round(ps(/ANIL|Mining services|coal trading|Copper|Roads/))],
      ['Data centres, other businesses, PVC, JAL', 'Invested value / book / cost', Math.round(ps(/Data centres|Commercial mining|PVC|Jaiprakash Associates at cost/))],
      ['Less: net debt, leases, JAL deferred', 'Sep-27E company basis', Math.round(ps(/Less: net debt|lease|deferred/))],
      ['SOTP target (primary)', 'Sum of the parts', V.tp],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `Method and segment multiples unchanged (Sep-28E segment EV/EBITDA from the initiation's peer sets and broker anchors; nothing rolled forward a month on; the P/E cross-check's own-history median re-measures to 60x from 61.5x). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(-V.upside)}% below the 29-Oct-2026 close of ₹${n0(M.price.last)}; the stock rose 5.2% that day from ₹2,479.80. Our target is below every broker we found after the results (₹3,254-3,830): the gap is the airport multiple and minority deduction, ANIL at 9.5x, and our full deduction of net debt, leases and JAL liabilities.`,
    scen: [['Bear', SC.bear.tp, 'Navi Mumbai slow, module prices collapse, copper to custom-smelter margins, coal trading shrinks'], ['Base', V.tp, 'SOTP, Sep-28E'], ['Bull', SC.bull.tp, 'Navi Mumbai fills in 12 months, ANIL lines run full, copper near today\'s margins']],
  },
  risks: [
    'Upside risk to a SELL: copper and by-product prices stay high (each 1 pt of copper margin ≈ ₹690 cr of FY28E EBITDA, ~₹30/share at 6x).',
    'Upside risk: an airports listing or stake sale at a premium to our 14x, or faster Navi Mumbai traffic.',
    'Upside risk: data centres (1.2+ GW tied up) re-rated to broker multiples rather than invested value.',
    'Downside: airport tariff orders, traffic (passengers −6% YoY), and depreciation and interest on new assets.',
    'Downside: capex of ₹35-40K cr a year funded with debt; governance and regulatory overhang (US OFAC matter settled in Q1).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the 28-Oct-2026 results and release, the 28-Oct-2026 earnings call (as summarised on results day), results-day news, broker targets published 29-Oct-2026, and the 29-Oct close (Screener.in daily series). Management lines marked "reported summary" are paraphrases from call summaries, not transcript quotes.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ADANIENT Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est EBITDA ${Math.round(est.ebitda)} vs ${act.ebitda}`);

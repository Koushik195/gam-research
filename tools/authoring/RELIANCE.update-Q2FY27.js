// Reliance Industries Q2FY27 results update (dated 2-Nov-2026, the trading day after the 30-Oct-2026 results and analyst meet).
// Writes data/raw/RELIANCE/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/RELIANCE.json; old estimates are the initiation's (history.json events[0]); old segment drivers are the
// initiation's assumptions (copied to scratch before the revision; constants below).
// Usage: node src/model.js RELIANCE && node tools/authoring/RELIANCE.update-Q2FY27.assump.js && node src/model.js RELIANCE
//        && node tools/authoring/RELIANCE.update-Q2FY27.js && node src/model.js RELIANCE
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'RELIANCE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'RELIANCE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`RELIANCE model as-of is ${M.meta.asOf}; run the .assump.js revision and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 2-Nov-2026 close). The transcript was filed with the exchanges on 1-Nov-2026 23:01 IST.
const SRC = {
  ppt: { t: 'RIL Q2FY27 results presentation, filed with BSE/NSE 30-Oct-2026', url: 'https://www.ril.com/investors/financial-reporting' },
  call: { t: 'RIL Q2FY27 media and analyst meet, 30-Oct-2026 20:30 IST (transcript filed with BSE/NSE 1-Nov-2026)', url: 'https://www.ril.com/investors/events-presentations#webcast-sec' },
  scr: { t: 'Screener.in quarterly results, consolidated (revenue net of GST; EBITDA = operating profit + other income; EPS attributable)', url: 'https://www.screener.in/company/RELIANCE/consolidated/' },
  jpl: { t: 'Screener.in, Jio Platforms (listed 28-Oct-2026): market cap and 2-Nov-2026 close', url: 'https://www.screener.in/' },
  nuv: { t: 'Nuvama Research Q2 preview via NiftyTrader (updated 28-Oct-2026)', url: 'https://www.niftytrader.in/markets/reliance-q2-fy27-results-on-oct-30/' },
  gs: { t: 'Construction World and NiftyTrader, 2-Nov-2026: close ₹1,300 (+11.6%), Goldman Sachs and Nomura targets; LSEG PAT estimate', url: 'https://www.constructionworld.in/policy-updates-and-economic-news/reliance-industries-shares-surge-11.6-after-record-q2/99890' },
  street: { t: 'IndiaIPO, 2-Nov-2026: brokerage target changes after Q2 (Dolat Capital, Emkay, Nomura, others)', url: 'https://www.indiaipo.in/news/detail/rils-q2-beat-lifts-earnings-outlook-even-as-brokerages-pare-price-targets' },
};

// GAM's Q2 estimate = (initiation FY27E less Q1FY27 actual) / 3 for each line: the initiation stated annual paths only.
// Initiation FY27E (assumptions of 30-Sep-2026): O2C 6,62,401 x 1.22 x 8.4%; E&P 23,861 x 1.027 x 79%; Digital Services
// 1,76,164 x 1.12 x 44.5%; Retail 3,71,085 x 1.078 x 6.9%; company EBITDA = model EBITDA + other income (Rs23,000 cr).
const I27 = { rev: init.estimates.sales[0], ebitda: init.estimates.ebitda[0] + 23000, pat: init.estimates.pat[0],
  o2c: 662401 * 1.22 * 0.084, ep: 23861 * 1.027 * 0.79, jio: 176164 * 1.12 * 0.445, ret: 371085 * 1.078 * 0.069 };
const q1 = { rev: 309468, ebitda: 54067, o2c: 17010, ep: 4973, jio: 21255, ret: 6309, pat: 15.48 * 1353.24, eps: 15.48 };
const est = Object.fromEntries(Object.keys(I27).map(k => [k, (I27[k] - q1[k]) / 3]));
est.eps = est.pat / 1353.24; est.mg = est.ebitda / est.rev * 100;
const act = { rev: 330601, ebitda: 62409, o2c: 25203, ep: 4901, jio: 22223, ret: 6120, pat: 18.88 * 1353.24, eps: 18.88 };
act.mg = act.ebitda / act.rev * 100;
const y = { rev: 254623, ebitda: 50367, o2c: 15008, ep: 5002, jio: 18882, ret: 6817, pat: 18165, eps: 13.42 }; y.mg = y.ebitda / y.rev * 100;
q1.mg = q1.ebitda / q1.rev * 100;
const row = (k, key, f = 'n0', c = null, note) => ({ k, a: act[key], e: est[key], c, y: y[key], q: q1[key], f, ...(note ? { note } : {}) });
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    row('Revenue, net of GST (₹ cr)', 'rev', 'n0', 292437, 'Consensus = Nuvama preview'),
    row('EBITDA incl. other income (₹ cr)', 'ebitda', 'n0', 53700, 'Consensus = Nuvama preview'),
    { ...row('EBITDA margin (%)', 'mg', 'pct'), bp: true },
    row('O2C EBITDA (₹ cr)', 'o2c', 'n0', 20700, 'Consensus = Nuvama preview'),
    row('Oil & Gas EBITDA (₹ cr)', 'ep'),
    row('Digital Services EBITDA (₹ cr)', 'jio'),
    row('Retail EBITDA (₹ cr)', 'ret', 'n0', null, 'After a ₹108 cr 7-Eleven charge'),
    row('PAT, attributable (₹ cr)', 'pat', 'n0', 20900, 'Consensus = Nuvama preview (~₹20,900 cr); LSEG poll ₹21,419 cr'),
    row('EPS (₹)', 'eps', 'n2'),
  ],
  note: 'GAM est. = (initiation FY27E less Q1FY27 actual) / 3 for each line. Revenue on the Screener basis (net of GST and excise; the company reports ₹3,62,268 cr gross). EBITDA = company definition (operating profit + other income ₹5,793 cr). PAT attributable to owners (company-reported PAT incl. minorities ₹29,550 cr, +33.8% YoY). Q1FY27 segment EBITDA from the Q1 presentation.',
  src: [SRC.ppt, SRC.scr, SRC.nuv],
};

const ops = {
  // page columns read "QoQ / YoY" (labelled CC for the IT pilot): here plain % change in segment EBITDA and revenue
  verticals: [['O2C EBITDA', r1((25203 / 17010 - 1) * 100), r1((25203 / 15008 - 1) * 100)], ['Oil & Gas EBITDA', r1((4901 / 4973 - 1) * 100), -2.0], ['Digital Services EBITDA', r1((22223 / 21255 - 1) * 100), 17.7], ['Retail EBITDA', r1((6120 / 6309 - 1) * 100), -10.2], ['Others EBITDA', r1((3962 / 4520 - 1) * 100), -14.9], ['Total EBITDA', r1((62409 / 54067 - 1) * 100), 23.9]],
  geos: [['JPL gross revenue', r1((47485 / 45961 - 1) * 100), 11.3], ['JPL operating revenue', r1((40475 / 39173 - 1) * 100), 11.4], ['Retail gross revenue', r1((91716 / 90408 - 1) * 100), 6.4], ['Retail net revenue', 0.6, 5.8], ['Oil & Gas revenue', r1((6020 / 6298 - 1) * 100), -0.6], ['Revenue, net of GST', r1((330601 / 309468 - 1) * 100), r1((330601 / 254623 - 1) * 100)]],
  kpis: [
    ['O2C: H1FY27 EBITDA (₹ cr)', '42,213', '17,010 (Q1)', 'Management: H1 "tracking annualized EBITDA well over ₹80,000 crores"'],
    ['O2C throughput (MMT)', '20.6', '20.8 (Q2FY26)', 'Fuel cracks ~3x (gasoline) and ~3.5x (diesel) YoY; widest naphtha-ethane spread'],
    ['Jio subscribers (m)', '542.4', '533.3', '+9.1 m QoQ; 5G base 300 m; fixed broadband 30 m'],
    ['Jio ARPU (₹/month)', '218.8', '215.6', '+3.5% YoY with no tariff increase'],
    ['JPL EBITDA margin (%)', '54.1', '53.3', 'JPL EBITDA ₹21,879 cr (+16.6% YoY); PAT ₹8,387 cr'],
    ['Retail stores', '19,947', '20,169', '303 opened, net 222 fewer; festive season moved wholly into Q3'],
    ['KG D6 gas (MMSCMD)', '24.0', '24.8', 'KG D6 price US$8.88/MMBtu; CBM US$13.24'],
    ['Net debt (₹ cr)', '1,17,140', '1,22,914', '0.47x annualised EBITDA; Q2 capex ₹38,153 cr'],
    ['Jio Platforms IPO', '₹30,188 cr', '', 'Fresh issue; listed 28-Oct-2026 at a 26.7% premium; RIL holds 64.48%'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['V Srikanth, CFO', 'When you look at the first half of FY 2027 performance, it is in our minds tracking annualized EBITDA well over Rs.80,000 Crores.', 'call'],
  ['V Srikanth, CFO', 'In business like O2C that is something that we do not think it is something that happens in this quarter. I think the markets are fundamentally structurally changed.', 'call'],
  ['V Srikanth, CFO', 'On new energy ... it is accelerating and we see the benefit, earnings contribution definitely starting in FY 2028.', 'call'],
  ['Anshuman Thakur, Head of Strategy, Jio Platforms', 'Rs.218.8 as ARPU that is a 3.5% growth year-on-year in ARPU without any tariff increases ... the capex has started tapering down.', 'call'],
  ['Dinesh Taluja, CFO, Reliance Retail', 'The festive season, as you know, has shifted entirely to Q3. So ... one should look at Q2 and Q3 together.', 'call'],
  ['Dinesh Taluja, CFO, Reliance Retail', 'As we have grown our online business, margins have come down, and that is the nature of the online business.', 'call'],
  ['Srinivas Tuttagunta, COO Refining & Marketing', 'The margin remains elevated because of the factors like the outages in refining capacity and ... the inventories drawn down.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const S = k => AS.segments.find(s => s.key === k);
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
    ['O2C revenue growth (%)', [22, -8, 3], S('o2c').growth],
    ['O2C EBITDA margin (%)', [8.4, 8.9, 8.9], S('o2c').marginPct],
    ['Digital Services EBITDA margin (%)', [44.5, 45.5, 46], S('jio').marginPct],
    ['Retail EBITDA margin (%)', [6.9, 7.2, 7.7], S('ret').marginPct],
  ],
};

const sp = V.sotp.parts || V.sotp, pv = re => sp.find(p => re.test(p.name));
const ps = re => Math.round(pv(re).perShare);
const pe = V.blend.methods.find(m => m.key === 'pe');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'RELIANCE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'O2C windfall and the Jio listing lift the target 17%; the stock has run ahead, so HOLD stays',
  verdict: `A large beat on O2C (EBITDA +68% YoY), in line on Jio, a miss on Retail. We raise FY27E EPS ${Math.round((ne[0] / oe[0] - 1) * 100)}% and, with Jio now valued at market, the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} that is ${Math.round(V.upside)}% upside: ${rating}.`,
  takeaways: [
    `Record EBITDA ₹62,409 cr (+23.9% YoY), 12% above our path and 16% above the Nuvama preview. O2C ₹25,203 cr (+68% YoY; our ~₹17,000 cr) on multi-decade-high fuel cracks, crude switched between East and West of Suez and the widest ethane advantage. Attributable PAT ₹${n0(act.pat)} cr (EPS ₹18.88) vs our ₹${n0(est.pat)} cr and ~₹20,900 cr expected.`,
    'Digital Services EBITDA ₹22,223 cr (+17.7%) was in line; ARPU ₹218.8 (+3.5% YoY) with no tariff increase, 9.1 m net adds. Jio Platforms listed on 28-Oct-2026 after a ₹30,188 cr fresh issue; RIL keeps 64.48%.',
    'Retail was soft: gross revenue +6.4%, EBITDA ₹6,120 cr (-10% YoY) after a ₹108 cr 7-Eleven charge, as the festive season moved wholly into Q3 and online investment continues.',
    `What changed: FY27E O2C EBITDA to ~₹82,000 cr (was ~₹68,000 cr), FY28-29E about ₹7,000 cr a year higher; Jio in the SOTP at market less 20% (₹${ps(/^Jio Platforms/)}/share) instead of 7x EV/EBITDA. Target +${Math.round((V.tp / prev.tp - 1) * 100)}%, but the stock is up ${Math.round((M.price.last / prev.price - 1) * 100)}% since initiation.`,
  ],
  results, ops, quotes,
  view: [
    'The O2C upgrade is the quarter. Management describes H1 as "tracking annualized EBITDA well over ₹80,000 crores" and sees energy markets as "fundamentally structurally changed". We take FY27E O2C EBITDA to ~₹82,000 cr (H2 ~₹40,000 cr as Hormuz flows recover) and FY28-29E to ~₹73,000 cr each (9.4% / 9.2% margin), about ₹7,000 cr a year above the initiation. We do not adopt the "structurally changed" view in full: cracks at three times last year\'s level have historically mean-reverted within 12-18 months.',
    'Jio is now a listed company, so we value RIL\'s 64.48% at market less 20% (house rule for listed stakes inside an operating company\'s SOTP), replacing 7x Sep-28E EV/EBITDA less the minority and spectrum dues. At ₹1,420.7 (2-Nov-2026) the stake is worth ₹8.4 lakh cr, ₹6.7 lakh cr after the discount, about ₹500/RIL share, roughly ₹200/share more than the initiation\'s Jio value. Jio drivers (FY27E growth 10.5%, margin +1.5 pp) now move PAT, not the Jio part of the target.',
    'Retail: we trim FY27E growth to 7% and margin to 6.8% (online investment, festive timing) and FY28E margin to 7.1%; the FY29E path and management\'s "2x EBITDA" objective are unchanged. Interest falls by ~₹2,000 cr a year from FY28E as the IPO proceeds repay RJIL debt. FY27-29E EPS rise 12% / 6% / 4%.',
  ],
  valuation: {
    rows: [
      ['Sum of the parts (primary)', `O2C ${pv(/^Oil to Chemicals/).mult}x, E&P ${pv(/^Oil and Gas/).mult}x, Retail ${pv(/^Retail \(100%\)/).mult}x Sep-28E EV/EBITDA; Jio stake at market less 20%`, Math.round(V.blend.methods.find(m => m.key === 'sotp').value)],
      ['  of which: O2C / Retail (net) / Jio stake', `₹${ps(/^Oil to Chemicals/)} / ₹${ps(/^Retail \(100%\)/) + ps(/16\.44% of Reliance Retail/)} / ₹${ps(/^Jio Platforms/)} per share`, ''],
      ['  of which: net debt ex-JPL at Sep-27E', `₹${n0(-pv(/^Less: net debt/).value)} cr`, ps(/^Less: net debt/)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)} (own forward median)`, Math.round(pe.value)],
    ],
    text: `We keep the sum-of-the-parts method and the O2C, E&P and Retail multiples; the only method change is Jio, which listed in the period (house rule: listed stakes at market less 20%). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 2-Nov-2026 close of ₹${n0(M.price.last)}: HOLD, as the stock has already risen from ₹${n0(prev.price)} at initiation. The P/E cross-check (₹${n0(pe.value)}) is higher because the FY28E O2C earnings it capitalises are above mid-cycle; we do not blend it. Our target is below every post-results broker target we found (₹1,550-1,840: Nomura ₹1,560, Dolat ₹1,635, Nuvama ₹1,766, Goldman Sachs ₹1,840).`,
    scen: [['Bear', SC.bear.tp, 'Cracks normalise fast, no tariff rise before FY29, JPL stake at market less 30%, Retail margin squeezed'], ['Base', V.tp, 'SOTP as above'], ['Bull', SC.bull.tp, 'O2C holds ~₹80,000 cr into FY28, Jio tariff +15% in FY28, JPL stake at market less 10%, Retail near 2x EBITDA']],
  },
  risks: [
    'O2C: a lasting Middle East ceasefire or Hormuz normalisation could take cracks back to pre-conflict levels faster than our H2 path; export duties (SAED) can return.',
    'Jio: the stake is now marked to JPL\'s share price (each 10% move ≈ ₹62/RIL share); tariff timing and the holding-company discount the market applies.',
    'Retail: quick-commerce competition and online investment keep margins below 7%; festive demand in Q3 is the test.',
    'Capital allocation: capex of ~₹38,000 cr a quarter (New Energy, data centres, IPL rights renewal); New Energy earnings only from FY28.',
    'Upside risk to HOLD: if O2C sustains ₹80,000 cr+ in FY28, our FY28E EPS is ~10% low.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 30-Oct-2026 results, presentation and analyst meet (transcript filed 1-Nov-2026), the Jio Platforms listing on 28-Oct-2026, results-day news and the 2-Nov-2026 closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`RELIANCE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} vs ${act.ebitda}; est PAT ${Math.round(est.pat)} vs act ${Math.round(act.pat)}; O2C est ${Math.round(est.o2c)}`);

// Sarda Energy & Minerals Q2FY27 (Jul-Sep 2026) results update, dated 3-Nov-2026: the trading day after the 2-Nov-2026
// earnings call. The Board approved the results on Saturday 31-Oct-2026 (meeting ended 14:00 IST); the presentation was
// filed on 2-Nov and the call held that evening (after the close). March year-end (results "for the 2nd quarter and half year ended 30th
// September 2026"; FY26 = year ended 31-Mar-2026), so Jul-Sep 2026 is Q2FY27.
// Writes data/raw/SARDAEN/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/SARDAEN.json; old estimates from history.json; the initiation's other lines (other income,
// depreciation, interest) from public/frozen/SARDAEN.json; old drivers from versions/2026-09-30-initiation.json.
// Usage: node src/model.js SARDAEN && node tools/authoring/SARDAEN.update-Q2FY27.js && node src/model.js SARDAEN
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SARDAEN', 'research');
const rd = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const M = rd(path.join(ROOT, 'data', 'models', 'SARDAEN.json'));
const H = rd(path.join(RD, 'history.json'));
const FZ = rd(path.join(ROOT, 'public', 'frozen', 'SARDAEN.json'));
const A0 = rd(path.join(RD, 'versions', '2026-09-30-initiation.json')).assumptions;
const A = rd(path.join(RD, 'assumptions.json'));
const DATE = '2026-11-03';
if (M.meta.asOf !== DATE) throw new Error(`SARDAEN model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (FZ.forecast.dcf.tp !== 400 || A0.asOf !== '2026-09-30') throw new Error('frozen initiation copy is not the 30-Sep-2026 report');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, F0 = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const f1 = v => v.toFixed(1);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;
// Close on 3-Nov-2026 (Screener daily series, NSE): ₹429.35; 2-Nov ₹429.15; 30-Oct ₹440.85; 29-Oct ₹458.00. The engine's
// weekly series ends at the 30-Oct point, so the note uses the 3-Nov close.
const PX = M.price.lastDate === DATE ? M.price.last : 429.35;
const up = pct(V.tp, PX);

// Sources (all public by the close on 3-Nov-2026). The call was held on 2-Nov-2026 (evening); its transcript was filed later
// and is cited for the wording of what was said on the call.
const SRC = {
  res: { t: 'Sarda Energy & Minerals, outcome of Board meeting and unaudited standalone and consolidated results (incl. segments, balance sheet, cash flow) for the quarter and half year ended 30-Sep-2026, filed with BSE/NSE 31-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/01b6d33d-777a-4c67-8100-3188c50cbfda.pdf' },
  ppt: { t: 'Sarda Energy & Minerals, Investor Presentation Q2 & H1 FY27 (production, sales, P&L, debt), filed with BSE/NSE 2-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=18e868ba-0aa2-4f96-a484-265b30d7f47d.pdf' },
  call: { t: 'Sarda Energy & Minerals Q2FY27 earnings call, 2-Nov-2026, hosted by Elara Securities (transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=472e90eb-1c15-4b1c-aa20-c7830b5b81b4.pdf' },
  ians: { t: 'IANS via Investment Guru India, 1-Nov-2026 15:44 IST (results and the 30-Oct BSE close)', url: 'https://investmentguruindia.com/newsdetail/sarda-energy-s-q2-profit-slips-over-2-pc-to-rs-320-crore-revenue-declines650685' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit excluding other income) and daily price series (NSE)', url: 'https://www.screener.in/company/SARDAEN/consolidated/' },
};

// Q2FY27 actual (consolidated filing; EBITDA excludes other income, as we value it; PAT and EPS to owners), the same lines
// for Q1FY27 and Q2FY26 (as reported in the Q2FY27 filing), and GAM's implied Q2 estimate: the initiation's FY27E less the Q1
// actual, spread over Q2-Q4 in FY26's quarterly shape (revenue 1,527.8 / 4,057.3 = 37.7%; EBITDA 512 / 1,171 = 43.7%); a
// third of the remaining FY27E other income, associates, depreciation and finance cost; the initiation's 27% rate (which
// also deducts minorities).
const ebitdaOf = (rev, cost) => rev - cost.reduce((s, x) => s + x, 0);
const act = { rev: 1452.84, oi: 51.73, dep: 92.24, int: 57.09, pbt: 414.96, assoc: 16.66, nci: 14.60, pat: 305.89, eps: 8.68, ipp: 810 };
act.ebitda = ebitdaOf(act.rev, [658.48, 82.56, -74.60, 57.19, 216.65]);
const q1 = { rev: 1608.04, oi: 108.49, dep: 88.77, int: 58.44, pbt: 614.71, assoc: 15.32, pat: 458.25, eps: 13.00, ipp: 1021 };
q1.ebitda = ebitdaOf(q1.rev, [652.94, 33.74, -17.37, 58.20, 227.10]);
const ly = { rev: 1527.78, oi: 68.31, dep: 85.20, int: 64.10, pbt: 430.86, assoc: 12.53, pat: 323.18, eps: 9.17, ipp: 1016 };
ly.ebitda = ebitdaOf(ly.rev, [705.12, 26.64, 25.99, 50.99, 207.19]);
const ASSOC = 55; // initiation: share of associates inside FY27E other income
const est = { rev: (F0.sales[0] - q1.rev) * 1527.78 / (1527.78 + 1275.99 + 1253.57), ebitda: (F0.ebitda[0] - q1.ebitda) * 512 / (512 + 311 + 348) };
est.oi = (F0.otherIncome[0] - ASSOC - q1.oi) / 3; est.assoc = (ASSOC - q1.assoc) / 3; est.dep = (F0.dep[0] - q1.dep) / 3; est.int = (F0.interest[0] - q1.int) / 3;
est.pbt = est.ebitda + est.oi - est.dep - est.int; est.pat = (est.pbt + est.assoc) * (1 - A0.taxRate[0] / 100); est.eps = est.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'IPP power sold (MU)', a: act.ipp, e: null, c: null, y: ly.ipp, q: q1.ipp, f: 'n0', note: '47-day planned shutdown of one 300 MW unit' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E less Q1 actual, spread over Q2-Q4 in FY26's quarterly shape (revenue 37.7%, EBITDA 43.7% of the nine-month balance), a third of the remaining FY27E other income (₹${n0(est.oi)} cr), associates, depreciation and finance cost, 27% rate. Our path did not include the Q2 unit shutdown (management says it was flagged on the Q1 call). EBITDA excludes other income (company EBITDA incl. other income: ₹564 cr; Q2FY26 ₹580 cr). Reported PAT ₹320.5 cr includes ₹14.6 cr for minorities (Q2FY26 ₹4.6 cr) and, per the company, a ₹15 cr one-time net benefit from the approval of the Sikkim hydro plant's final project cost; Q1 included ₹163 cr of Sikkim tariff arrears in revenue. No published consensus found.`,
  src: [SRC.res, SRC.ppt, SRC.scr],
};
// Segments (consolidated filing; revenue incl. inter-segment; result = profit before interest and tax) and volumes (presentation).
// Q2FY26 segment revenue as restated in the Q2FY27 filing (regrouped: H1FY26 power +₹94.7 cr, steel −₹94.7 cr; results unchanged).
const segs = [['Power: revenue', 800.61, 938.74, 892.36], ['Steel: revenue', 397.90, 446.55, 447.38], ['Ferro alloys: revenue', 393.57, 372.08, 396.02],
  ['Power: segment result', 386.31, 502.75, 331.24], ['Steel: segment result', 47.79, 71.29, 74.14], ['Ferro alloys: segment result', 66.09, 69.05, 68.64]];
const vols = [['IPP thermal power sold (MU)', 810, 1021, 1016], ['Hydro power sold (MU)', 334, 116, 355], ['Captive thermal generation (MU)', 335, 265, 339],
  ['Iron ore pellets produced (t)', 204962, 224097, 194607], ['Sponge iron produced (t)', 79546, 76712, 86529], ['Steel billets produced (t)', 29458, 19079, 57137],
  ['Wire rod produced (t)', 24737, 13075, 44005], ['Ferro alloys produced (t)', 50867, 41648, 50762], ['Domestic coal produced (t)', 266628, 333792, 503964]];
const qy = r => [r[0], r1(pct(r[1], r[2])), r1(pct(r[1], r[3]))];
const netCash = 274.99 + 1603.51 + 68.46 + 955.30 + 127.96 - (1989.52 + 428.01 + 35.41 + 2.99);
const ops = {
  verticalsHead: 'Segments (₹ cr; revenue incl. inter-segment)', geosHead: 'Volumes', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: segs.map(qy), geos: vols.map(qy),
  kpis: [
    ['IPP generation (MU)', '894', '1,126', 'One 300 MW unit shut 47 days for planned maintenance; FY27 guided above 4,200 MU (H1 2,019 MU)'],
    ['Thermal power realisation (₹/kWh)', '5.30-5.42', '', 'CFO on the call; H2 expected "much better" than H1'],
    ['Hydro realisation (₹/kWh)', 'above 6', '', 'Sikkim (113 MW) sells untied by choice; other hydro on PPAs'],
    ['Saleable thermal power tied up (%)', '60', '', 'Medium/long-term PPAs (CFO)'],
    ['Revenue lost to the shutdown (₹ cr)', '130-140', '', 'CFO estimate; no thermal shutdown planned in H2'],
    ['Pellet realisation (₹/t)', '~9,800', 'above 10,000', 'CFO; record H1 pellet output of 4.29 lakh t'],
    ['EBITDA incl. other income (₹ cr)', '564', '762', 'Company basis; H1 ₹1,326 cr, a half-year record (+4% YoY)'],
    ['Net cash (₹ cr)', n0(netCash), '(122) at Mar-26', 'Cash and investments at book (incl. associates) less borrowings and leases; ₹537 cr of loans to related parties not counted'],
    ['H1 capex / operating cash flow (₹ cr)', '204 / 981', '', 'FY27 capex guidance ₹500-700 cr, excluding the 600 MW expansion'],
    ['CRISIL rating', 'AA/Stable', 'AA-', 'Upgraded Oct-2026; Sarda Metals & Alloys to AA- from A'],
  ],
  src: [SRC.res, SRC.ppt, SRC.call],
};

const quotes = [
  ['Padam Kumar Jain, Director & CFO', 'In the first half, we have achieved 202 crores units. And for the whole year, we expect to cross 420 crores.', 'call'],
  ['Padam Kumar Jain, Director & CFO', 'In the second half, prices should be much better than what we have achieved in the first Half because the power demand scenario is much different.', 'call'],
  ['Padam Kumar Jain, Director & CFO', 'We have tied up 60% of our saleable power capacity.', 'call'],
  ['Padam Kumar Jain, Director & CFO (on billets and wire rod)', 'If we are selling power at remunerative prices, there may be a lower production.', 'call'],
  ['Manish Sarda, Deputy Chairman, Sarda Metals & Alloys', 'So, there will be a little bit of a squeeze on the raw material side because of the logistics issues.', 'call'],
  ['Pankaj Sarda, Managing Director', 'We expect to receive environmental clearance within the current financial year.', 'call'],
  ['Padam Kumar Jain, Director & CFO', 'We don\'t give any forward guidance.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count (owners' profit).
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const s0 = k => A0.segments.find(s => s.key === k), s1 = k => A.segments.find(s => s.key === k);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Power revenue growth (%)', s0('power').growth, s1('power').growth],
    ['Power EBITDA margin (%)', s0('power').marginPct, s1('power').marginPct],
    ['Steel revenue growth (%)', s0('steel').growth, s1('steel').growth],
    ['Steel EBITDA margin (%)', s0('steel').marginPct, s1('steel').marginPct],
    ['Ferro alloys EBITDA margin (%)', s0('ferro').marginPct, s1('ferro').marginPct],
    ['Other income in segment results (₹ cr)', A0.unallocated, A.unallocated],
  ],
};
const sotp = V.blend.methods.find(m => m.key === 'sotp'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const parts = V.sotp.parts, eb28 = parts.filter(p => p.mult === 6.5).reduce((s, p) => s + p.metric, 0);
const nc27 = parts.find(p => /^Net cash/.test(p.name)).value, mino = -parts.find(p => /minorities/.test(p.name)).value;
const at8 = (eb28 * 8 + nc27 - mino) / sh, evx = (PX * sh - nc27 + mino) / eb28;
const ech = F.ebitda.map((v, i) => pct(v, old.ebitda[i])), pch = ne.map((v, i) => pct(v, oe[i]));
const sg = v => `${v >= 0 ? '+' : '−'}${f1(Math.abs(v))}%`;
const rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'SARDAEN', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-31', price: PX, priceDate: DATE,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A planned unit shutdown takes Q2 below our path; power realisations hold up. Estimates near-unchanged, target ₹400, SELL retained',
  verdict: `A miss: EBITDA ₹${n0(act.ebitda)} cr was ${f1(-pct(act.ebitda, est.ebitda))}% below our path and PAT to owners ₹${n0(act.pat)} cr ${f1(-pct(act.pat, est.pat))}% below, mostly the 47-day shutdown of one 300 MW unit that our path did not include. Firmer power prices offset it over the year: FY27-29E EBITDA moves ${ech.map(sg).join(' / ')} and the target stays ₹${n0(V.tp)}. At ₹${PX.toFixed(2)} the stock is ${f1(-up)}% above it: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (${sg(pct(act.rev, ly.rev))} YoY, ${sg(pct(act.rev, q1.rev))} QoQ; ${f1(-pct(act.rev, est.rev))}% below our path). EBITDA excluding other income ₹${n0(act.ebitda)} cr, flat YoY; margin ${f1(mg(act))}% (our ${f1(mg(est))}%; ${f1(mg(ly))}% a year ago). PAT to owners ₹${n0(act.pat)} cr (${sg(pct(act.pat, ly.pat))} YoY) against our ₹${n0(est.pat)} cr; reported PAT ₹320 cr includes ₹14.6 cr for minorities.`,
    'Power carried the quarter: segment result ₹386 cr (+17% YoY) on revenue down 10%, with thermal realisations of ₹5.30-5.42/kWh and hydro above ₹6; IPP sales fell 20% to 810 MU in the shutdown (CFO: ₹130-140 cr of revenue lost). Steel result fell 36% to ₹48 cr (turbine replacement until mid-August; billets and wire rod cut while power paid better); ferro alloys were in line (₹66 cr).',
    `H1 EBITDA (company basis, incl. other income) ₹1,326 cr, a half-year record; net cash ₹${n0(netCash)} cr at Sep-26 (net debt ₹122 cr at Mar-26); CRISIL upgrade to AA. On the call: FY27 IPP generation above 4,200 MU (H1 2,019), no thermal shutdown in H2, 60% of saleable thermal power tied up, and environmental clearance for the 600 → 1,200 MW expansion expected within FY27.`,
    `What changed: power up (FY27E revenue +3%, margin 52.5% from 51%; FY28-29E margin 50% from 49.5%), steel down (FY27E revenue −10%, margin 17% from 19%; FY28-29E 18.5% from 19.5%); ~₹190 cr a year of the revenue shift is a regrouping between the two segments. EBITDA moves less than 1% in every year; the 6.5x Sep-28E EV/EBITDA is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was a well-bought power plant, now two-thirds of profit, inside a careful metals group, priced as if the next ten years will look like the last two. Q2 does not change it. Power earned more per unit than we assumed (₹5.30-5.42/kWh in the monsoon quarter, the weakest season; we had ~₹5-5.25), and H1 power segment profit (₹889 cr) is 17% above H1FY26 even with a unit down for 47 days. But the quarter also shows how lumpy a two-unit plant is: one unit\'s maintenance cost ₹130-140 cr of revenue and, we estimate, roughly ₹60 cr of EBITDA, and one unit is shut for 30-40 days every year (CFO).',
    `Steel has become a swing user of the group's power: when the grid pays well, billets and wire rod are cut and the captive power is sold (Q2 billets −48%, wire rod −44% YoY), so steel profit fell while power's rose. Taken together, power and steel segment results were ₹434 cr against ₹405 cr a year ago (+7%). We move estimates between the two rather than cut the total. About ₹190 cr a year of the revenue shift is accounting: the filing regrouped H1FY26 (power +₹95 cr, steel −₹95 cr, results unchanged).`,
    `For H2 we take IPP generation at the guided level (FY27 above 4,200 MU, so ~2,180 MU in H2, close to Q1's run-rate), realisations at Q2 levels rather than the "much better" management expects, no hydro season and a normal steel run. That gives H2 EBITDA of ~₹${n0(F.ebitda[0] - act.ebitda - q1.ebitda)} cr (Q2 ₹${n0(act.ebitda)} cr) and FY27E ₹${n0(F.ebitda[0])} cr (${sg(ech[0])} vs initiation); FY28-29E EBITDA ${sg(ech[1])} / ${sg(ech[2])}. Upside to our numbers: each ₹0.25/kWh on the ~40% of thermal power that is untied adds ~₹20 cr of EBITDA a half-year. Depreciation runs ~₹25 cr a year above our FY27E (H1 ₹181 cr); we leave the rate unchanged because our FY29E already overstates it (EPS only).`,
    `Why still SELL: the target is unchanged, but the stock has fallen ${f1(-pct(PX, prev.price))}% since our initiation (₹${prev.price} → ₹${PX.toFixed(2)}), so the gap is now ${f1(-up)}%, close to our HOLD band (−5%). At this price Sarda trades at ~${f1(evx)}x Sep-28E EBITDA after net cash, against the 6.5x we pay, and ${f1(PX / ne[1])}x FY28E EPS.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary, by segment)', `6.5x Sep-28E EBITDA ₹${n0(eb28)} cr + Sep-27E net cash ₹${n0(nc27)} cr − minorities ₹${n0(mino)} cr`, Math.round(sotp.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${f1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (6.5x Sep-28E EV/EBITDA by segment, from Sarda's own one-year-forward EV/EBITDA median since Apr-2021 moved by the steel-and-power set; plus Sep-27E net cash, less minorities, now at the Sep-26 book of ₹141 cr) and roll nothing forward: five weeks on, only the forecasts change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${f1(-up)}% below the 3-Nov-2026 close of ₹${PX.toFixed(2)}. The stock fell 3.7% on 30-Oct before the results and 2.7% on 2-Nov, and was flat on 3-Nov after the call. The post-SKS window (8x, a sensitivity only) would give ~₹${n0(at8)}.`,
    scen: [['Bear', SC.bear.tp, '4.5x: exchange prices back near ₹4, steel and alloy spreads at the Q4FY25 level'], ['Base', V.tp, '6.5x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '6.5x on higher margins: merchant power near ₹6, more PPAs, steel and alloys recover']],
  },
  risks: [
    `Upside risk to our SELL: H2 merchant prices well above Q2 (management: "much better"); the 1,200 MW expansion cleared early and priced before it earns; the market keeps the post-SKS multiple (8x: ~₹${n0(at8)}).`,
    'Plant: a two-unit IPP; an unplanned outage or a longer annual shutdown moves EBITDA by roughly ₹60 cr a quarter.',
    'Prices: about 40% of thermal power is merchant; exchange prices could fall back toward ₹4 as solar capacity grows.',
    'Steel and ferro alloys: freight has about doubled and coking coal is high into Dec-Jan; Shahpur West coal and the Avagudem manganese mine are not yet producing.',
    'Capital allocation: ₹10,000 cr+ of planned projects; ₹537 cr of loans to related parties and equity investments in the treasury.',
  ],
  estimates,
  keyFinNote: 'FY27E includes the one-time Sikkim hydro tariff true-up (₹125 cr in H1 revenue and EBITDA, per the company); PAT and EPS are to owners.',
  asOfNote: 'Written with information public by the close on 3-Nov-2026: the results filed on 31-Oct-2026, the investor presentation (2-Nov-2026), the earnings call held on 2-Nov-2026 (quoted from its transcript, filed later), results-day news, and the 3-Nov closing price (Screener.in daily series, NSE). No published consensus or post-results broker notes are used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`SARDAEN Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate} (model ${M.price.last} on ${M.price.lastDate}), upside ${out.upside}%, bull ${out.bull} bear ${out.bear}; est rev ${n0(est.rev)} EBITDA ${n0(est.ebitda)} PAT ${n0(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${n0(act.ebitda)}/${act.pat}; EBITDA chg ${ech.map(f1)} EPS chg ${pch.map(f1)}; eb28 ${n0(eb28)} nc27 ${n0(nc27)} at8 ${n0(at8)} evx ${f1(evx)} netCash ${n0(netCash)}`);

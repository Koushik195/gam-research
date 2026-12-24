// Bharti Airtel Q2FY27 results update (dated 6-Nov-2026, the trading day after the 5-Nov-2026 results; the earnings
// call was held on 6-Nov-2026). Writes data/raw/BHARTIARTL/research/updates/Q2FY27.json, read by public/update.html.
// New estimates, target and scenarios come from data/models/BHARTIARTL.json; old estimates from history.json (initiation).
// Usage: node src/model.js BHARTIARTL && node tools/authoring/BHARTIARTL.update-Q2FY27.js && node src/model.js BHARTIARTL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'BHARTIARTL';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8')); // initiation model (30-Sep)
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 6-Nov-2026).
const SRC = {
  pr: { t: 'Bharti Airtel Q2FY27 media release, 5-Nov-2026 (filed with NSE/BSE)', url: 'https://www.airtel.in/about-bharti/equity/results' },
  ir: { t: 'Bharti Airtel Quarterly IR pack (consolidated), quarter ended 30-Sep-2026, 5-Nov-2026', url: 'https://www.airtel.in/about-bharti/equity/results' },
  call: { t: 'Bharti Airtel and Bharti Hexacom Q2FY27 earnings webinar, 6-Nov-2026 (transcript later filed with NSE/BSE)', url: 'https://www.airtel.in/about-bharti/equity/results' },
  cons: { t: 'Multibagg, Bharti Airtel Q2 preview: average of nine brokerages (revenue, PAT) and five (EBITDA), 5-Nov-2026', url: 'https://www.multibagg.ai/market-pulse/articles/bharti-airtel-q2-revenue-preview-cmw3g3gsi00e72mphvdavqssi' },
  street: { t: 'Equentis, broker reactions to Q2 (CLSA, HSBC, Citi, JM Financial), 6-Nov-2026', url: 'https://www.equentis.com/blog/?p=71627' },
  scr: { t: 'Screener.in quarterly results (consolidated; operating profit = company EBITDA less items Screener puts below it) and daily closes', url: 'https://www.screener.in/company/BHARTIARTL/consolidated/' },
};

// GAM's implied Q2 estimate: the initiation's FY27E for each line, with Q1FY27 actual as the starting point and the
// remaining nine months split on a constant QoQ growth rate g (Q1 x (r + r^2 + r^3) = FY27E - Q1, r = 1 + g).
// Segment EBITDA = the implied revenue x the initiation's FY27E margin. Consolidated EBITDA on Screener's basis.
function q2Path(fy, q1) {
  const need = (fy - q1) / q1; let lo = 0.5, hi = 2;
  for (let i = 0; i < 60; i++) { const r = (lo + hi) / 2; (r + r * r + r * r * r > need ? hi = r : lo = r); }
  return q1 * (lo + hi) / 2;
}
const fz = FZ.forecast.F, fseg = fz.seg;
const segs = [
  // key, label, Q1FY27, Q2FY27 actual [rev, ebitda], Q2FY26 [rev, ebitda]  (Rs crore; IR pack sections 3.3, 5)
  ['mob', 'Mobile India', 29929, [30943, 18874], [28117, 16952]],
  ['home', 'Homes', 2288, [2336, 1140], [1865, 934]],
  ['dth', 'Digital TV', 773, [771, 334], [753, 366]],
  ['ab', 'Airtel Business', 5665, [5878, 2526], [5276, 2194]],
  ['pas', 'Passive infra (Indus)', 8431, [8516, 4739], [8188, 4695]],
  ['afr', 'Africa (INR)', 17566, [18817, 9510], [13680, 6715]],
];
const Q1E = { mob: 18187, home: 1124, dth: 332, ab: 2492, pas: 4622, afr: 8818 }; // Q1FY27 segment EBITDA (H1 less Q2, IR pack)
const est = {};
for (const [k, , q1] of segs) { const rev = q2Path(fseg[k].revenue[0], q1); est[k] = { rev, ebitda: rev * fseg[k].adjEbitda[0] / fseg[k].revenue[0] }; }
est.rev = q2Path(fz.sales[0], 58539); est.ebitda = q2Path(fz.ebitda[0], 33303); est.pat = q2Path(fz.pat[0], 8057); est.eps = est.pat / sh;
const act = { rev: 60878, ebitda: 34946, cEbitda: 35240, pat: 9015, rep: 8888 };
const q1 = { rev: 58539, ebitda: 33303, pat: 8057 };
const ly = { rev: 52145, ebitda: 29561, pat: 6792 };
const mg = o => o.ebitda / o.rev * 100;
const rows = [
  { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: 60298, y: ly.rev, q: q1.rev, f: 'n0', note: 'Consensus = average of nine brokerages' },
  { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: 34493, y: ly.ebitda, q: q1.ebitda, f: 'n0', note: 'Screener basis; company EBITDA ₹35,240 cr (57.9%). Consensus = five brokerages, company basis' },
  { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: 34493 / 60298 * 100, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
  { k: 'PAT, attributable before exceptionals (₹ cr)', a: act.pat, e: est.pat, c: 9897, y: ly.pat, q: q1.pat, f: 'n0', note: 'Reported after exceptionals ₹8,888 cr' },
  { k: 'EPS (₹)', a: act.pat / sh, e: est.eps, c: 9897 / sh, y: ly.pat / sh, q: q1.pat / sh, f: 'n2', note: `On ${r1(sh)} cr shares` },
];
for (const [k, lbl, q1r, a, y] of segs) {
  rows.push({ k: `${lbl} revenue (₹ cr)`, a: a[0], e: est[k].rev, c: null, y: y[0], q: q1r, f: 'n0' });
}
rows.push({ k: 'Mobile India EBITDA margin (%)', a: 18874 / 30943 * 100, e: est.mob.ebitda / est.mob.rev * 100, c: null, y: 16952 / 28117 * 100, q: 60.8, f: 'pct', bp: true });
rows.push({ k: 'Africa EBITDA margin (%)', a: 9510 / 18817 * 100, e: est.afr.ebitda / est.afr.rev * 100, c: null, y: 6715 / 13680 * 100, q: 50.2, f: 'pct', bp: true });
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows,
  note: 'GAM est. = the path implied by the initiation: Q1FY27 actual grown at the constant QoQ rate that reaches each line\'s FY27E (consolidated revenue, Screener EBITDA and attributable PAT; segment revenue, with segment EBITDA at the FY27E margin). Segment figures are company basis, gross of inter-segment eliminations. PAT is attributable to Bharti shareholders before exceptional items (₹127 cr net in Q2).',
  src: [SRC.pr, SRC.ir, SRC.scr, SRC.cons],
};

const ops = {
  kpis: [
    ['Mobile ARPU (₹)', '271', '264', 'Q2FY26 ₹256; one extra day in Q2'],
    ['Mobile customers (mn)', '377.2', '376.5', 'Net adds 0.7 mn (Q1: 3.3 mn); churn 2.8%'],
    ['Postpaid customers (mn)', '31.2', '30.0', 'Record net adds of 1.2 mn'],
    ['Smartphone (4G/5G) data share (%)', '81.0', '80.5', '+2.9 mn smartphone data customers QoQ'],
    ['Data use per customer (GB/month)', '36.5', '34.4', '+29% YoY'],
    ['Homes customers (mn)', '15.4', '14.7', 'Net adds 676K (Q1 473K); ARPU ₹509 (₹523)'],
    ['Africa revenue, constant currency QoQ / YoY (%)', '6.7 / 20.6', 'n.a.', 'Reported INR +25.7% YoY; 193.9 mn customers'],
    ['Consolidated capex (₹ cr)', '12,467', '13,386', 'Plus ₹2,826 cr data-centre land; India ₹9,908 cr'],
    ['Net debt / EBITDA, annualised (x)', '1.18', 'n.a.', '1.63 a year ago; net debt ex leases / EBITDAaL 0.70'],
    ['India ex-passive EBITDAaL margin (%)', '52.7', '52.3', '+0.4 pt QoQ (call)'],
  ],
  // The page's two tables are headed "QoQ CC / YoY CC" (TCS pilot); here they hold segment revenue and EBITDA growth in rupees
  // (Africa's constant-currency growth is in the KPI table).
  verticals: segs.map(([, lbl, q1r, a, y]) => [`Revenue: ${lbl} (₹${n0(a[0])} cr)`, r1((a[0] / q1r - 1) * 100), r1((a[0] / y[0] - 1) * 100)]).concat([['Revenue: Consolidated', r1((act.rev / q1.rev - 1) * 100), r1((act.rev / ly.rev - 1) * 100)]]),
  geos: segs.map(([k, lbl, , a, y]) => [`EBITDA: ${lbl} (${r1(a[1] / a[0] * 100)}% margin)`, r1((a[1] / Q1E[k] - 1) * 100), r1((a[1] / y[1] - 1) * 100)]).concat([['EBITDA: Consolidated, company basis', r1((35240 / 33599 - 1) * 100), r1((35240 / 29919 - 1) * 100)]]),
  src: [SRC.ir, SRC.pr, SRC.call],
};

const quotes = [
  ['Soumen Ray, Group CFO', 'India, excluding passive infra, recorded a strong growth of 3.2%. Consolidated EBITDAaL came in at about Rs 31,500 crores, growing at about 5.5%.', 'call'],
  ['Shashwat Sharma, MD & CEO, Airtel India', 'Usually, tariff hikes have worked well for us with the quality customer base that we have, so I would not speculate beyond a point on this. I would say, I do not see a constraint in terms of the headroom.', 'call'],
  ['Shashwat Sharma, MD & CEO, Airtel India', 'On homes ... ARPU this quarter is just a pull-through of what we had spoken about in terms of acquisition at certain low ARPU commissions, wrong sales practices, etc., that we had to correct last quarter and, this is a one-off.', 'call'],
  ['Gopal Vittal, Executive Vice Chairman', 'The radio capex has kind of moderated, and that will continue ... A lot of the incremental capex would really go behind the growth bets, which is on data centers ... and cloud.', 'call'],
  ['Gopal Vittal, Executive Vice Chairman', 'Mostly on the data centers, because these are lumpy capexes with land buys ... the build-out that is going to happen in Vishakhapatnam will have some lumpy capex over the next 12 to 18 months.', 'call'],
  ['Gopal Vittal, Executive Vice Chairman (media release)', 'Africa delivered a standout quarter with 6.7% QoQ constant currency revenue growth ... Group-wide synergies are also beginning to deliver tangible operating gains.', 'pr'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const rng = (n, o, neg) => { const c = [0, 1, 2].map(i => Math.abs(r1((n[i] / o[i] - 1) * 100))); return `${Math.min(...c)}-${Math.max(...c)}`; };
const pctChg = i => r1((F.pat[i] / old.pat[i] - 1) * 100);
const segRev = (src, k) => src.seg[k].revenue;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT, attributable (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Mobile India revenue growth (%)', [8.5, 13, 9], [10, 12.5, 9]],
    ['Africa revenue growth, rupees (%)', [26.7, 12.5, 11], [33, 12.5, 11]],
    ['Africa EBITDA margin (%)', [50, 50.5, 50.5], [50.5, 51, 51]],
    ['Tax + minorities (% of PBT)', [38, 37.5, 37.5], [41, 40.5, 40]],
    ['Depreciation rate on gross block (%)', [8, 8, 8], [8.2, 8.2, 8.2]],
  ],
};

const part = re => V.sotp.parts.find(p => re.test(p.name));
const india = ['India mobile', 'Homes', 'Digital TV', 'Airtel Business', 'Less: Bharti Hexacom\'s'].reduce((t, n) => t + part(new RegExp('^' + n.replace(/[()]/g, '.'))).value, 0);
const indiaOld = ['India mobile', 'Homes', 'Digital TV', 'Airtel Business', 'Less: Bharti Hexacom\'s'].reduce((t, n) => t + FZ.forecast.dcf.sotp.parts.find(p => new RegExp('^' + n).test(p.name)).value, 0);
const stake = re => Math.round(part(re).value);
const pe27 = M.price.last / ne[0], pe28 = M.price.last / ne[1];
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Mobile and Africa beat our path; minorities and tax take it back. Target +${r1((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}, SELL retained`,
  verdict: `Ahead of our path and the street on revenue and EBITDA, below the street on attributable profit. We raise FY27-29E revenue by ${rng(F.sales, old.sales)}% and EBITDA by ${rng(F.ebitda, old.ebitda)}%, but a higher tax-and-minorities line trims EPS by ${rng(F.pat, old.pat, true)}%. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)}, up 20% since initiation, the stock is ${Math.abs(Math.round(V.upside))}% above it: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+16.7% YoY, +4.0% QoQ), 1% above consensus and ${r1((act.rev / est.rev - 1) * 100)}% above our path. Mobile India +3.4% QoQ to ₹30,943 cr on ARPU ₹271 (₹264) and record postpaid adds (1.2 mn); Africa +6.7% QoQ in constant currency (+7.1% in rupees). Homes (+2.1% QoQ), Airtel Business (+3.8%) and Indus (+1.0%) were in line.`,
    `EBITDA ₹${n0(act.cEbitda)} cr (57.9%, +50 bp QoQ; ₹${n0(act.ebitda)} cr on Screener's basis), ~${r1((act.ebitda / est.ebitda - 1) * 100)}% above our path and 2% above the five-broker consensus. Mobile margin 61.0% (our 61%), Africa 50.5% (our 50%).`,
    `Attributable PAT before exceptionals ₹${n0(act.pat)} cr (+32.7% YoY) beat our path by ${r1((act.pat / est.pat - 1) * 100)}% but missed the nine-broker average (₹9,897 cr) by 9%: tax rose to 30% of PBT and minorities stayed at ₹1,869 cr. Reported PAT ₹${n0(act.rep)} cr.`,
    `What changed: FY27E Mobile growth to 10% (from 8.5%) and Africa to 33% in rupees (from 26.7%); tax-plus-minorities to 41% of PBT (from 38%), which offsets most of it. Method and 8.0x India multiple unchanged; Indus and Hexacom re-marked to market. The stock has run to ${r1(pe27)}x FY27E EPS; the street (₹2,230-2,765) values India at ~12x EBITDA, we at 8x.`,
  ],
  results, ops, quotes,
  view: [
    'The operating quarter was better than our initiation path: Mobile India revenue is now running ~1.5% ahead of the FY27E we assumed, with ARPU up 2.7% QoQ without a headline tariff increase (mix, postpaid, the Aug-2026 withdrawal of the ₹299 entry plan), and Africa\'s constant-currency growth accelerated to 6.7% QoQ. Homes ARPU fell 2.7% QoQ (₹509), which management calls a one-off from correcting acquisition practices; we leave Homes unchanged.',
    `The miss is below EBITDA. Minorities (₹1,869 cr) did not fall as we had assumed after the Airtel Africa share swap: Africa\'s outside holders now take ~21% (₹417 cr in Q2), but Indus (~49% outside) and Hexacom (30%) take ~₹1,450 cr a quarter, and the tax rate rose to 30%. We now model tax plus minorities at 41% / 40.5% / 40% of PBT, which takes FY27E attributable PAT to ₹${n0(F.pat[0])} cr (${pctChg(0)}%) despite a ${r1((F.ebitda[0] / old.ebitda[0] - 1) * 100)}% higher EBITDA.`,
    `Capex is lower in the core and lumpier in data centres: ₹12,467 cr in Q2 plus ₹2,826 cr for a data-centre land parcel; management guides to "consistent" core capex and lumpy build-outs (Vishakhapatnam) over 12-18 months. We add ₹2,500 cr to FY27E capex. We still assume a ~10% headline tariff increase early in FY28; FY28E Mobile growth is trimmed to 12.5% on the higher base.`,
  ],
  valuation: {
    rows: [
      ['India (Mobile ex Hexacom, Homes, DTV, Airtel Business)', `8.0x Sep-28E EBITDA: EV ₹${n0(india)} cr`, Math.round(india / sh)],
      ['Airtel Africa (79.1%, less 20%)', `At the 30-Sep mark (308.44p): ₹${n0(stake(/^Airtel Africa/))} cr`, Math.round(stake(/^Airtel Africa/) / sh)],
      ['Indus Towers (51.3%, less 20%)', `NSE close ₹383.1, 6-Nov-2026: ₹${n0(stake(/^Indus Towers/))} cr`, Math.round(stake(/^Indus Towers/) / sh)],
      ['Bharti Hexacom (70%, less 20%)', `NSE close ₹1,664.4, 6-Nov-2026: ₹${n0(stake(/^Bharti Hexacom:/))} cr`, Math.round(stake(/^Bharti Hexacom:/) / sh)],
      ['Less: Carlyle\'s Nxtra stake; India net debt at Sep-27E', `Unchanged from initiation: (₹${n0(-(part(/^Less: Carlyle/).value + part(/^Less: India net debt/).value))} cr)`, Math.round((part(/^Less: Carlyle/).value + part(/^Less: India net debt/).value) / sh)],
      ['Target price (rounded)', `${r1(sh)} cr shares`, V.tp],
    ],
    text: `We keep the method (sum of the parts) and the 8.0x Sep-28E EV/EBITDA for India (Bharti's own forward median ex Indus, adjusted for the sector's de-rating), and roll nothing forward: five weeks on, the earnings and the listed-stake marks change. India EV rises to ₹${n0(india)} cr (from ₹${n0(indiaOld)} cr) and Indus and Hexacom add ₹${n0(stake(/^Indus Towers/) + stake(/^Bharti Hexacom:/) - 40428 - 39815)} cr at market. Airtel Africa stays at the 30-Sep mark: we have no 6-Nov LSE close. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 6-Nov-2026 close of ₹${n0(M.price.last)} (₹2,056.90 on results day): SELL. At 12x India EBITDA, the street's multiple, the value would be ~₹${n0(V.tp + india * 0.5 / sh)}.`,
    scen: [['Bear', SC.bear.tp, '7.0x India: no tariff increase before FY29, Africa currencies weaken'], ['Base', V.tp, '8.0x Sep-28E India EBITDA'], ['Bull', SC.bull.tp, '8.5x: earlier, larger tariff increase that sticks; Homes and data centres >20% growth']],
  },
  risks: [
    'Upside: an early, sector-wide tariff increase (management sees no constraint on headroom) or a re-rating of India towards the street\'s ~12x EBITDA, which our 8x does not capture.',
    'Upside: value crystallisation in Airtel Money (listed in London in Oct-2026 at ~US$7 bn), data centres (1 GW ambition) and further buybacks in Airtel Africa and Indus.',
    'Downside to our numbers: Homes ARPU keeps falling, or data-centre capex is larger and earlier than we model.',
    'Minorities and tax: a higher share of profit in Indus and Hexacom keeps the tax-plus-minorities line above 40%.',
    'African currencies (Nigeria) and Vodafone Idea\'s payments to Indus Towers.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 media release and IR pack, the 6-Nov-2026 earnings webinar, results-day news and broker comment, and the 6-Nov closing prices (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} ebitda ${Math.round(est.ebitda)} pat ${Math.round(est.pat)} vs act ${act.rev} ${act.ebitda} ${act.pat}; EPS chg ${[0, 1, 2].map(pctChg)}`);

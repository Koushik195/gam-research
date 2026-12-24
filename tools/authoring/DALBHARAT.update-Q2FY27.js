// Dalmia Bharat Q2FY27 results update (dated 27-Oct-2026, the trading day after the 26-Oct-2026 results and call).
// Writes data/raw/DALBHARAT/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/DALBHARAT.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js DALBHARAT && node tools/authoring/DALBHARAT.update-Q2FY27.js && node src/model.js DALBHARAT
// Do NOT run tools/authoring/DALBHARAT.js (the 30-Sep initiation script) after this: it would rewrite the initiation text.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'DALBHARAT', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'DALBHARAT.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-27';
if (M.meta.asOf !== DATE) throw new Error(`DALBHARAT model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const chg = (a, b) => Math.round((a / b - 1) * 100);

// Sources (all public by the close on 27-Oct-2026).
const SRC = {
  ppt: { t: 'Dalmia Bharat Q2FY27 earnings release / investor presentation, 26-Oct-2026 (filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=8e48295d-8130-406c-91ed-b98fd427a736.pdf' },
  call: { t: 'Dalmia Bharat Q2FY27 earnings call, 26-Oct-2026 (transcript filed with BSE/NSE on 28-Oct-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=fe584639-93d1-4655-a502-ba992dffc6dc.pdf' },
  pl: { t: 'PL Research, Dalmia Bharat Q2FY27 result update, 27-Oct-2026 (BUY, TP ₹1,970 from ₹2,015; pre-results estimates)', url: 'https://plindia.com/ResReport/DALBHARA-27-10-26-PL.pdf' },
  kotak: { t: 'Kotak Neo news, results day: "Dalmia Bharat Q2 Results: Company Swings To ₹205 Crore Loss As EBITDA Falls 29%"', url: 'https://www.kotakneo.com/news/stocks/dalmia-bharat-q2-results-loss-ebitda-falls/' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit) and daily price series (27-Oct-2026 close)', url: 'https://www.screener.in/company/DALBHARAT/consolidated/' },
};

// GAM's implied Q2 estimate = the path in the initiation (assumptions cementBuild of 30-Sep-2026): Q2 volume ~7.3 MT
// (_volWhy), revenue per tonne "marginally down QoQ" from Q1's ₹5,098 -> ₹5,050 (_nsrWhy). EBITDA is the residual of the
// FY27E build: FY27E ₹3,149 cr less Q1 ₹805 cr less H2 (17.1 MT core x ₹1,050/t + 0.8 MT Central x -₹300/t = ₹1,772 cr)
// = ₹572 cr (₹783/t). PBT before exceptional items adds a quarter of the H2 other-income run-rate (₹55 cr) and deducts
// ~₹358 cr depreciation (FY27E ~₹1,430 cr / 4) and ₹161 cr finance cost ((630 - 147) / 3); PAT at 24% tax.
const est = { vol: 7.3, nsr: 5050 };
est.rev = est.vol * est.nsr / 10; est.ebitda = 3149 - 805 - (17.1 * 1050 - 0.8 * 300) / 10; est.ept = est.ebitda / est.vol * 10;
est.pbt = est.ebitda + 55 - 358 - 161; est.pat = est.pbt * 0.76; est.eps = est.pat / sh;
const act = { vol: 7.1, rev: 3563, ebitda: 493, ept: 698, pbt: 46, pat: -205, eps: -11.04 };
const q1 = { vol: 7.6, rev: 3890, ebitda: 805, ept: 1055, pbt: 436, pat: 192, eps: 10.02 };
const ly = { vol: 6.9, rev: 3417, ebitda: 696, ept: 1013, pbt: 318, pat: 239, eps: 12.58 };
const PL = { rev: 3706, ebitda: 571, ept: 781, pat: 109, vol: 7.3 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'PL Research est.', 'Var. vs PL', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Sales volume (MT)', a: act.vol, e: est.vol, c: PL.vol, y: ly.vol, q: q1.vol, f: 'n1' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: PL.rev, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: PL.ebitda, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(PL), y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'EBITDA per tonne (₹)', a: act.ept, e: est.ept, c: PL.ept, y: ly.ept, q: q1.ept, f: 'n0', note: 'Company basis; ₹746/t excluding Central India' },
    { k: 'PBT before exceptional items (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, reported (₹ cr)', a: act.pat, e: est.pat, c: PL.pat, y: ly.pat, q: q1.pat, f: 'n0', note: 'After ₹339 cr exceptional items (Q1: ₹182 cr)' },
    { k: 'EPS, reported (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: Q2 volume ~7.3 MT and revenue/t ₹5,050 (marginally down QoQ); EBITDA = FY27E ₹3,149 cr less Q1's ₹805 cr less the H2 build (17.1 MT core at ₹1,050/t, 0.8 MT Central at -₹300/t) = ₹${n0(est.ebitda)} cr (₹${n0(est.ept)}/t); PBT before exceptional items adds ~₹55 cr other income and deducts a quarter of FY27E depreciation and the remaining finance cost; GAM PAT excludes exceptional items. No consensus poll found: PL Research's pre-results estimate is shown (its EBITDA/t ₹781). Q2 exceptional items ₹339 cr = ₹282 cr impairment (three captive power plants, the Konark brand) + ₹57 cr employee separation.`,
  src: [SRC.ppt, SRC.scr, SRC.pl, SRC.kotak],
};

// Ops: the page's two small tables are labelled for IT services ("Industry vertical"/"Geography", "QoQ CC"/"YoY CC");
// here the left table carries volume/price/margin lines and the right table unit-cost lines (QoQ %, YoY %).
const pc = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [
    ['Sales volume', pc(7.1, 7.6), pc(7.1, 6.9)],
    ['Volume ex-Central India', null, 4.0],
    ['NSR per tonne (company)', pc(5071, 5098), pc(5071, 4973)],
    ['Incentives accrued (₹ cr)', pc(25, 45), pc(25, 64)],
    ['EBITDA per tonne', pc(698, 1055), pc(698, 1013)],
    ['Revenue', pc(3563, 3890), pc(3563, 3417)],
  ],
  geos: [
    ['Raw material cost / t', pc(876, 823), pc(876, 799)],
    ['Power & fuel cost / t', pc(1224, 1045), pc(1224, 1017)],
    ['Cement freight / t', pc(951, 947), pc(951, 928)],
    ['Clinker freight / t', pc(520, 705), pc(520, 654)],
    ['Employee cost (₹ cr)', pc(246, 245), pc(246, 226)],
    ['Other expenses (₹ cr)', pc(677, 632), pc(677, 545)],
  ],
  kpis: [
    ['Installed cement capacity (MTPA)', '54.7', '54.7', 'Belgaum clinker on trial run ahead of schedule; ~67 MTPA in FY28 with Pune and Kadapa'],
    ['Trade share (%)', '66', '67', 'Premium 25% of trade (Q2FY26: 22%); Weather365 rolled into new markets'],
    ['Blended fuel cost (₹/Mn kcal)', '1.66', '1.47', 'Petcoke >US$180/t; ~₹75-80/t more fuel cost guided for Q3'],
    ['Renewable power share (%)', '52', '48', '~450 MW RE; 97 MW of thermal captive power impaired'],
    ['Blended cement share (%)', '77', '82', 'Lower East volumes (regional mix)'],
    ['Central India EBITDA dilution (₹/t)', '~50', '–', 'Guided ₹100-125/t in Q3; break-even targeted in Q4FY27'],
    ['Gross / net debt (₹ cr)', '9,582 / 5,722', '9,108 / 4,431', 'Net debt/EBITDA ~2x; IEX stake ₹1,031 cr inside cash'],
    ['Capex (₹ cr)', '909', '~511', 'H1 ₹1,420 cr; FY27 guide ₹3,200-3,400 cr unchanged'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Yatin Malhotra, CFO', 'Putting it all together, the decline in realization by about INR49 per ton, combined with cost increases of approximately INR259 per ton on an ex-Central basis, resulted in an EBITDA per ton declining to INR746.', 'call'],
  ['Yatin Malhotra, CFO', 'We expect this dilution to increase to about INR100 to INR125 per ton in quarter 3 as Rewa commences commercial production before it progressively reduces as Central operations scale up.', 'call'],
  ['Yatin Malhotra, CFO', 'With external cost pressures persisting and petcoke prices remaining above $180 per ton, we expect a further cost impact of around INR75 per ton in quarter 3.', 'call'],
  ['Yatin Malhotra, CFO', 'I\'m hopeful that if this price trend continues, we should be touching INR1,000 plus something in quarter 3. But it\'s too early for us to comment.', 'call'],
  ['Yatin Malhotra, CFO', 'I think we should look at second half volume growth in line with the industry ... let\'s take industry growth as the number that we are chasing.', 'call'],
  ['Puneet Dalmia, MD & CEO', 'While Q2 saw some initial teething issues ... I\'m confident that we are on track to achieve a 35% to 40% utilization of these assets by end of financial year \'27.', 'call'],
  ['Yatin Malhotra, CFO', 'We are not going to announce any more capacities till we have got Belgaum and Central that get online and we start generating cash.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OLDB = { vol: [32.8, 38, 41.8], nsr: [4990, 5040, 5120], ept: [960, 1040, 1060] }, cb = A.cementBuild;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners, pre-exceptional (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Sales volume (MT)', OLDB.vol, cb.volume],
    ['Revenue per tonne (₹)', OLDB.nsr, cb.nsr],
    ['EBITDA per tonne (₹)', OLDB.ept, cb.ebitdaPerTonne],
  ],
};

const ev = V.blend.methods.find(m => m.key === 'sotp'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const parts = V.sotp.parts, op = parts[0], nd = parts[1];
const out = {
  symbol: 'DALBHARAT', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-26', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `East floods, fuel and Central start-up take EBITDA/t to ₹698. FY27-28E EBITDA cut 4-5%, TP ₹${n0(V.tp)}, HOLD`,
  verdict: `A clear miss: EBITDA ₹${n0(act.ebitda)} cr was ${Math.abs(chg(act.ebitda, est.ebitda))}% below our path and 14% below PL Research, on weak East volumes, ~₹260/t of cost inflation and Central India losses. We cut FY27-28E EBITDA by ${Math.abs(chg(F.ebitda[0], old.ebitda[0]))}% / ${Math.abs(chg(F.ebitda[1], old.ebitda[1]))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); after a 7% fall to ₹${n0(M.price.last)} the upside is ${Math.round(V.upside)}%: HOLD.`,
  takeaways: [
    `Volume 7.1 MT (+3% YoY, -7% QoQ; our 7.3 MT): South and West grew close to double digits but floods in the East and North East held ex-Central growth to 4%. Revenue ₹${n0(act.rev)} cr (+4% YoY) was 3% below our path; NSR ₹5,071/t (-1% QoQ) as East prices fell and incentives dropped to ₹25 cr.`,
    `EBITDA ₹${n0(act.ebitda)} cr (-29% YoY), ₹698/t vs our ₹${n0(est.ept)}/t: fuel +₹100/t, raw materials +₹30-40/t, regional mix +₹50-60/t and ~₹140/t of fixed-cost under-absorption; Central India diluted ~₹50/t. Reported loss of ₹205 cr after ₹339 cr of impairments (captive power, Konark brand) and a VRS charge.`,
    'H2 set-up is better but not clean: prices are ~₹15/bag above the Q2 average in South and East, and absorption and mix should reverse, but fuel adds ~₹75-80/t in Q3 and Central dilution widens to ₹100-125/t. Management hopes for ₹1,000+/t in Q3 "if this price trend continues"; we assume ~₹900.',
    `What changed: FY27E volume 32.5 MT (was 32.8) and EBITDA/t ₹${cb.ebitdaPerTonne[0]} (was 960); FY28E ₹${n0(cb.ebitdaPerTonne[1])}/t (was 1,040) as fuel stays high and Central ramps more slowly. The 9x EV/EBITDA multiple is unchanged; net debt peaked at ₹5,722 cr and no new capacity will be announced until Belgaum and Central generate cash.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case for HOLD was that FY27 is a digestion year (Central India start-up, three projects in build, incentives rolling off) before volume and EBITDA step up in FY28. Q2 is worse than that path on every line: volume (East floods), price (East correction, lower incentives) and cost (fuel, packing bags, under-absorption). Most of the miss is cyclical or seasonal; the structural parts are fuel prices and a Central ramp that is now guided to 35-40% utilisation by end-FY27 rather than 40% in Q4.',
    `Volumes: H1 is 14.7 MT (+6%). We model H2 at 17.8 MT (+7% organic, management's "in line with the industry", plus ~0.6 MT from Central), FY27E 32.5 MT. FY28E is 37.8 MT (was 38.0) as Central reaches ~60% and Belgaum, Pune and Kadapa start; FY29E is unchanged at 41.8 MT.`,
    `Margins: H1 EBITDA/t was ₹883. We assume ~₹950/t in H2 (Q3 ~₹900, Q4 ~₹1,000 as Central nears break-even), giving FY27E ₹${n0(cb.ebitdaPerTonne[0])}/t; FY28E ₹${n0(cb.ebitdaPerTonne[1])} and FY29E ₹${n0(cb.ebitdaPerTonne[2])} (from 1,040 / 1,060) with petcoke above US$180/t. Revenue/t edges up to ₹${n0(cb.nsr[0])} / ${n0(cb.nsr[1])} / ${n0(cb.nsr[2])} on the September-October hikes. EPS before exceptional items falls ${Math.abs(chg(ne[0], oe[0]))}% / ${Math.abs(chg(ne[1], oe[1]))}% / ${Math.abs(chg(ne[2], oe[2]))}% (FY27-29E); FY27 reported profit will also carry ₹521 cr of exceptional items booked in H1.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${op.mult}x Sep-28E EBITDA ₹${n0(op.metric)} cr = ₹${n0(op.value)} cr; less net debt at Sep-27E ₹${n0(-nd.value)} cr, minorities at book; IEX and Dalmia Bharat Sugar stakes at market less 20%`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.wacc)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (9x EV/EBITDA on Sep-28E, from Dalmia's own one-year-forward median of 12.2x times the cement sector's de-rating; listed stakes at the 30-Sep-2026 market value less 20%): four weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 27-Oct-2026 close of ₹${n0(M.price.last)}, so HOLD stands by the house rule; a price of ₹${n0(V.tp / 1.15)} or less would make it a BUY. The stock fell 6.6% on 27-Oct from ₹1,625.80 on 26-Oct. Post-results, PL Research is at BUY ₹1,970 (from ₹2,015; 11x Sep-28E EV/EBITDA): our lower multiple is the difference, not the earnings (PL FY28E EBITDA ₹3,775 cr vs our ₹${n0(F.ebitda[1])} cr).`,
    scen: [['Bear', SC.bear.tp, `${A.valuation.parts[0].multiple.bear}x: new East capacity meets slow demand, fuel stays high, Central breaks even late; EBITDA/t ~₹850-900`], ['Base', V.tp, '9x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, `${A.valuation.parts[0].multiple.bull}x (own median): prices hold, fuel normalises, Central reaches Dalmia margins by FY28`]],
  },
  risks: [
    'Fuel: petcoke above US$180/t and crude above US$100/bbl; management will not call the Q4 peak.',
    'East and North East pricing: 10-11 MTPA a year of new supply into Dalmia\'s largest region; demand there was weakest in Q2.',
    'Central India (5.2 MTPA from Jaiprakash): Q3 dilution of ₹100-125/t; break-even targeted for Q4FY27, Dalmia-level EBITDA/t by end-FY28.',
    'Balance sheet: net debt ₹5,722 cr (~2x EBITDA) with ~₹1,800 cr of FY27 capex still to spend; Bhilai (NCLT) not in our numbers.',
    'Upside risk: the ₹15/bag hike sticks (₹220-230/t), the MMDR mineral-land tax relief reaches Tamil Nadu, faster Central ramp.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 27-Oct-2026: the 26-Oct-2026 results, earnings release and earnings call (transcript filed 28-Oct; cited by the call date), the PL Research note of 27-Oct-2026, results-day news, and the 27-Oct close (Screener.in daily price series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`DALBHARAT Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} vs act ${act.ebitda}; est PAT ${Math.round(est.pat)} vs act ${act.pat}`);

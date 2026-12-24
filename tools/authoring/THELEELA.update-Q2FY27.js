// Leela Palaces Hotels & Resorts Q2FY27 results update (dated 15-Oct-2026, the trading day after the 14-Oct-2026 results and call).
// Financial year April-March (AR FY26; the results are "for the quarter and half year ended 30th September 2026").
// Writes data/raw/THELEELA/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/THELEELA.json; old estimates are the initiation's (history.json); the initiation's drivers come from the
// frozen copy public/frozen/THELEELA.json. The initiation authoring script (THELEELA.js) is not re-run.
// Usage: node src/model.js THELEELA && node tools/authoring/THELEELA.update-Q2FY27.js && node src/model.js THELEELA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'THELEELA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'THELEELA.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'THELEELA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-15';
if (M.meta.asOf !== DATE) throw new Error(`THELEELA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (FZ.research.assumptions.asOf !== '2026-09-30') throw new Error('public/frozen/THELEELA.json is not the initiation');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const OF = FZ.forecast.F, OA = FZ.research.assumptions, NA = M.research.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const g = (a, b) => r1((a / b - 1) * 100);
// Actual NSE close on 15-Oct-2026 (Screener daily series). The engine has only the weekly point of 9-Oct (₹587.5) for this
// date, so price and upside are set here; data/market/closes is not written by this script.
const PRICE = 596.5, upside = (V.tp / PRICE - 1) * 100;

// Sources (all public by the 15-Oct-2026 close).
const SRC = {
  deck: { t: 'Leela Palaces Q2FY27 earnings release (investor presentation), 14-Oct-2026 (filed with NSE/BSE 14-Oct 15:02 IST)', url: 'https://www.theleela.com/prod/content/assets/2026-10/Earnings-Presentation.pdf?VersionId=5NoNd87KI6hgwL1PoyVZhBAH6JbYl8wW' },
  call: { t: 'Leela Palaces Q2FY27 earnings call, 14-Oct-2026 17:00 IST (recording on the company site; transcript filed with NSE/BSE on 22-Oct records the same call)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c0aa6b07-e48b-4b7c-8829-04de690b248e.pdf' },
  ups: { t: 'Upstox, 14-Oct-2026 15:29 IST (results-day report; stock at ₹582.70 intraday)', url: 'https://upstox.com/news/market-news/earnings/leela-palaces-hotels-and-resorts-q2-result-net-profit-grows-27-rev-par-increased-to-17-225-yo-y/article-201842/' },
  sahi: { t: 'Sahi, 14-Oct-2026 15:13 IST (PAT against a "market consensus" of ₹79.2 cr; the poll is not named)', url: 'https://www.sahi.com/news/leela-palaces-q2-net-profit-rises-to-94-6-crore-on-revenue-of-412-crore' },
  bt: { t: 'Business Today, 15-Oct-2026 12:02 IST (record high ₹649.80; JM Financial Buy ₹750, revenue/EBITDA 9%/11% above its estimates; Elara Buy ₹798)', url: 'https://www.businesstoday.in/markets/stocks/story/leela-palaces-hotels-shares-trim-gains-after-hitting-record-high-post-q2-earnings-check-targets-561743-2026-10-15' },
  choice: { t: 'Choice Institutional Equities result update via Investment Guru India, 15-Oct-2026 09:25 IST (Buy ₹720 from ₹540; 22x FY28E EV/EBITDA, was 18x; margin estimate 46.3%)', url: 'https://investmentguruindia.com/newsdetail/buy-the-leela-palaces-ltd-for-target-rs-720-by-choice-institutional-equities275107' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closes', url: 'https://www.screener.in/company/THELEELA/consolidated/' },
};

// GAM's Q2 estimate = the initiation's FY27E path applied to Q2FY26, stream by stream (rooms +16%, F&B +14%, fees +10%,
// others +15%); operating EBITDA margin Q2FY26 + 40 bp (FY26 48.6% -> FY27E 49.0%); below EBITDA a quarter of FY27E:
// other income less joint-venture losses (-₹20 cr), finance cost (₹160 cr) and depreciation (₹132 cr); tax 24.5%.
// Deck figures are in ₹ million; Q1FY27 = H1 less Q2.
const cr = v => v / 10;
const yy = { room: 1470, fnb: 1206, fees: 164, oth: 266, rev: 3106, ebitda: 1379, oi: 228, fin: 381, dep: 270, jv: -24, pbt: 932, tax: 185, pat: 747 };
const h1 = { room: 3680, fnb: 2782, fees: 551, oth: 625, rev: 7638, ebitda: 3311, oi: 147, fin: 777, dep: 663, jv: -271, pbt: 1747, tax: 314, pat: 1433 };
const act = { room: 2041, fnb: 1456, fees: 289, oth: 333, rev: 4119, ebitda: 1877, oi: 62, fin: 384, dep: 336, jv: -115, pbt: 1104, tax: 158, pat: 946 };
const q1 = {}; for (const k of Object.keys(act)) q1[k] = h1[k] - act[k];
for (const o of [yy, act, q1]) { for (const k of Object.keys(o)) o[k] = cr(o[k]); o.m = o.ebitda / o.rev * 100; o.eps = o.pat / sh; }
const OG = OA.businessLines.hotel.growth, oldM = OA.segments[0].marginPct[0], oldM26 = 48.6;
const est = { room: yy.room * (1 + OG.room[0] / 100), fnb: yy.fnb * (1 + OG.fnb[0] / 100), fees: yy.fees * (1 + OG.fees[0] / 100), oth: yy.oth * (1 + OG.others[0] / 100) };
est.rev = est.room + est.fnb + est.fees + est.oth; est.m = yy.m + (oldM - oldM26); est.ebitda = est.rev * est.m / 100;
est.pbt = est.ebitda + OF.otherIncome[0] / 4 - OF.interest[0] / 4 - OF.dep[0] / 4; est.pat = est.pbt * (1 - OA.taxRate[0] / 100); est.eps = est.pat / sh;
const cons = { rev: 411.9 / 1.09, m: 46.3, pat: 79.2 }; // JM Financial's estimate implied by its stated 9% beat; Choice's margin; "market consensus" (Sahi)

const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: yy.rev, q: q1.rev, f: 'n1', note: 'Consensus = JM Financial\'s estimate implied by its stated 9% beat' },
    { k: 'Rooms (₹ cr)', a: act.room, e: est.room, c: null, y: yy.room, q: q1.room, f: 'n1' },
    { k: 'Food and beverage (₹ cr)', a: act.fnb, e: est.fnb, c: null, y: yy.fnb, q: q1.fnb, f: 'n1' },
    { k: 'Management fees (₹ cr)', a: act.fees, e: est.fees, c: null, y: yy.fees, q: q1.fees, f: 'n1' },
    { k: 'Operating EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yy.ebitda, q: q1.ebitda, f: 'n1', note: 'Company definition: before other income and joint ventures' },
    { k: 'Operating EBITDA margin (%)', a: act.m, e: est.m, c: cons.m, y: yy.m, q: q1.m, f: 'pct', bp: true, note: 'Consensus = Choice estimate' },
    { k: 'Profit before tax (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yy.pbt, q: q1.pbt, f: 'n1' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: yy.pat, q: q1.pat, f: 'n1', note: 'Consensus = "market consensus" quoted by Sahi (poll not named)' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yy.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E path applied to Q2FY26: rooms +16%, F&B +14%, fees +10%, other services +15%; operating EBITDA margin ${r1(yy.m)}% + 40 bp (FY26 48.6% to FY27E 49.0%); a quarter of FY27E other income less joint-venture losses (-₹5 cr), finance cost (₹40 cr) and depreciation (₹33 cr); tax 24.5%. Q2FY26 other income (₹22.8 cr) was mostly interest on IPO money since spent. Q2FY27 tax was 14% after a deferred tax asset was recognised for Coorg. EPS on 33.39 crore shares.`,
  src: [SRC.deck, SRC.scr, SRC.bt, SRC.choice, SRC.sahi],
};

const ops = {
  verticalsHead: 'Revenue and EBITDA (Q2FY27, ₹ cr)', geosHead: 'Below EBITDA (Q2FY27, ₹ cr)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    [`Rooms ₹${r1(act.room)} cr`, g(act.room, q1.room), g(act.room, yy.room)],
    [`Food and beverage ₹${r1(act.fnb)} cr`, g(act.fnb, q1.fnb), g(act.fnb, yy.fnb)],
    [`Management fees ₹${r1(act.fees)} cr`, g(act.fees, q1.fees), g(act.fees, yy.fees)],
    [`Other services ₹${r1(act.oth)} cr`, g(act.oth, q1.oth), g(act.oth, yy.oth)],
    [`Revenue from operations ₹${r1(act.rev)} cr`, g(act.rev, q1.rev), g(act.rev, yy.rev)],
    [`Operating EBITDA ₹${r1(act.ebitda)} cr`, g(act.ebitda, q1.ebitda), g(act.ebitda, yy.ebitda)],
  ],
  geos: [
    [`Other income ₹${r1(act.oi)} cr`, g(act.oi, q1.oi), g(act.oi, yy.oi)],
    [`Finance cost ₹${r1(act.fin)} cr`, g(act.fin, q1.fin), g(act.fin, yy.fin)],
    [`Depreciation ₹${r1(act.dep)} cr`, g(act.dep, q1.dep), g(act.dep, yy.dep)],
    [`Joint-venture loss ₹${r1(-act.jv)} cr (Dubai)`, g(act.jv, q1.jv), null],
    [`Profit before tax ₹${r1(act.pbt)} cr`, g(act.pbt, q1.pbt), g(act.pbt, yy.pbt)],
    [`Tax ₹${r1(act.tax)} cr (14.3% of PBT)`, g(act.tax, q1.tax), g(act.tax, yy.tax)],
    [`PAT ₹${r1(act.pat)} cr`, g(act.pat, q1.pat), g(act.pat, yy.pat)],
  ],
  kpis: [
    ['Occupancy, owned hotels (%)', '68.8', '67.5', 'Q2FY26 68.7%; same-store (ex-Coorg) above 70%; city hotels 74% in H1 (69%)'],
    ['ADR (₹)', '25,046', '20,722', '+30% YoY (₹19,290); CEO: "high-teens" without the BRICS summit in Delhi'],
    ['RevPAR (₹)', '17,225', '13,982', '+30% YoY (₹13,262); H1 city ₹15,948 (+26%), resorts ₹14,722 (+18%)'],
    ['RevPAR index vs India luxury (x)', '1.55 (Jul-Aug)', '1.41', 'Apr-Aug: Leela +17% vs luxury market +13% (CoStar); index 1.46x (1.41x)'],
    ['Operating EBITDA margin (%)', '45.6', '40.7', '+118 bp YoY; ESOP cost expensed from Q2; flow-through ~60% ex ESOP and Coorg (CFO)'],
    ['Brand-website share of room revenue, H1 (%)', '15.1', '10.5 (H1FY26)', '5.5% in H1FY25; lowers distribution cost'],
    ['Suite occupancy (paid)', 'mid-40s %', '', 'Up more than 700 bp YoY across all owned hotels'],
    ['Net debt (₹ cr) / to LTM EBITDA', '1,215 / 1.4x', '1,271 / 1.6x (Mar-26)', 'Excludes leases; borrowing cost cut a further 30 bp from mid-Oct'],
    ['Hotels / keys: operating, pipeline', '15 / 4,162; 10 / 1,095', '', '~50% owned; Jaisalmer and Mumbai residences open in Q4FY27, Srinagar and Bandhavgarh end-CY27'],
    ['F&B mix: outlets / banquets (%)', '56 / 44', '', 'Eight F&B venues launched in the past year; Azulian House >90% non-resident covers'],
  ],
  src: [SRC.deck, SRC.call],
};

const quotes = [
  ['Anuraag Bhatnagar, CEO', 'But even if I take the BRICS impact out, which was only on one particular asset, the overall growth for the portfolio would have been in high-teens on ADR.', 'call'],
  ['Anuraag Bhatnagar, CEO', 'High teens is for H2 ... We had given guidance of double-digit RevPAR growth and mid-teens EBITDA growth in FY27. In H1, as you know, we have already significantly overachieved relative to that run rate.', 'call'],
  ['Anuraag Bhatnagar, CEO', 'So we are very much on track for double-digit growth in terms of RevPAR in Q3 as well.', 'call'],
  ['Ravi Shankar, CFO', 'If you adjust these just two impacts [ESOP cost and Coorg], our flow-through will be close to 60, which is industry-leading flow-through to margins.', 'call'],
  ['Ravi Shankar, CFO', 'Dubai, as a property, is doing a breakeven on the EBITDA ... Only the interest and depreciation is a drag on their PAT, and that\'s impacting our share of PAT also because of 25% ownership.', 'call'],
  ['Ravi Shankar, CFO', 'There is no change in the overall capex cost as of now. The INR 800 crores of our committed capex remains the same ... [asked whether buying the full BKC FSI takes it above that] It will take, because as of now, we are 50%-50% owners for the entire project.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const chg = ne.map((v, i) => (v / oe[i] - 1) * 100), ech = F.ebitda.map((v, i) => (v / old.ebitda[i] - 1) * 100);
const OBL = OA.businessLines.hotel.growth, NBL = NA.businessLines.hotel.growth;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'Operating EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Room revenue growth (%)', OBL.room, NBL.room],
    ['F&B revenue growth (%)', OBL.fnb, NBL.fnb],
    ['Management fee growth (%)', OBL.fees, NBL.fees],
    ['Finance cost (₹ cr)', OA.interest, NA.interest],
    ['Tax rate (%)', OA.taxRate, NA.taxRate],
    ['Capex, own hotels (₹ cr)', OA.capex, NA.capex],
  ],
};

const P = V.sotp.parts, sm = V.blend.methods.find(m => m.key === 'sotp'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const sep = P[0].metric, ded = -(P[2].value + P[3].value), atX = x => (x * sep - ded) / sh, mAt = p => (p * sh + ded) / sep;
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'THELEELA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-14', price: PRICE, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `RevPAR +30% on rate and BRICS: a big beat. EBITDA estimates up 5-7%, target ₹${n0(V.tp)}; SELL retained on price`,
  verdict: `A clear beat: revenue ${Math.round(g(act.rev, est.rev))}% and operating EBITDA ${Math.round(g(act.ebitda, est.ebitda))}% above our path, PAT ${Math.round(g(act.pat, est.pat))}% above it and ${Math.round(g(act.pat, cons.pat))}% above consensus. We raise FY27-29E EBITDA by ${r1(Math.min(...ech))}-${r1(Math.max(...ech))}%, EPS by ${r1(Math.min(...chg))}-${r1(Math.max(...chg))}% and the target to ₹${n0(V.tp)} (from ₹${n0(prev.tp)}); at ₹${r1(PRICE)} the stock is ${Math.round(-upside)}% above it: SELL.`,
  takeaways: [
    `Revenue ₹${r1(act.rev)} cr (+${Math.round(g(act.rev, yy.rev))}% YoY) against our ₹${n0(est.rev)} cr and JM Financial's ~₹${n0(cons.rev)} cr. RevPAR +30% (ADR ₹25,046, +30%; occupancy flat at 68.8%): BRICS-summit pricing in Delhi plus broad rate gains elsewhere (CEO: ADR "high-teens" without BRICS). Rooms +39% with Coorg, F&B +21%, management fees +76%.`,
    `Operating EBITDA ₹${r1(act.ebitda)} cr (+${Math.round(g(act.ebitda, yy.ebitda))}%), margin ${r1(act.m)}% (+118 bp; our ${r1(est.m)}%, Choice 46.3%) after ESOP cost, now expensed, and Coorg near break-even. PAT ₹${r1(act.pat)} cr (+27%) vs our ₹${n0(est.pat)} cr and the ₹79 cr consensus: tax was 14% after a Coorg deferred-tax credit, and Dubai's loss narrowed to ₹11.5 cr.`,
    'Guidance: H2 EBITDA up "high teens" on a high base, so FY27 will beat the original mid-teens; Q3 RevPAR double-digit; corporate rates for CY27 asked up mid-to-high teens. Jaisalmer and the Mumbai residences open in Q4FY27, Srinagar and Bandhavgarh at end-CY27, four hotels in CY28. New: Leela will fund half of buying BKC\'s full FSI before the office is divested.',
    `What changed: FY27E revenue +${r1((F.sales[0] / old.sales[0] - 1) * 100)}%, EBITDA +${r1(ech[0])}% (margin 49.9%); FY28-29E EBITDA +${r1(ech[1])}% / +${r1(ech[2])}%; lower finance cost and FY27E tax; FY28E capex +₹100 cr. EPS +${r1(chg[0])}% / +${r1(chg[1])}% / +${r1(chg[2])}%. Method and 15.5x Sep-28E EV/EBITDA unchanged: the price implies ${r1(mAt(PRICE))}x.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation said Leela runs some of India\'s best hotels and that the problem is the price. Q2 strengthens the first half of that: RevPAR +30% with occupancy flat, so the growth was rate; city hotels ran at 74% occupancy in H1, the RevPAR index against India luxury rose to 1.46x for Apr-Aug (1.41x a year earlier), and every revenue stream grew more than 20%. Part of it will not repeat: the BRICS summit filled the Delhi palace at compression rates, and without it ADR would have grown in the "high teens" (CEO), so roughly a third of the rate gain was one event. Management says some event comes every year (G20, India Energy Week, the AI Impact Summit); fair, but not something to compound.',
    `We do not extrapolate Q2. FY27E = H1 actual plus H2 on the H2FY26 base: rooms +16%, F&B +14%, fees +5% (Q4FY26 held a lumpy ~₹43 cr), other services +15%. H2 revenue grows ~14.5% and H2 operating EBITDA ~17%, in line with the "high teens" guidance: FY27E EBITDA ₹${n0(F.ebitda[0])} cr (+24%), margin 49.9%. FY28E room growth is trimmed to 10.5% (was 11.5%) because FY27 carries the BRICS spike; margins stay ~70/50 bp higher in FY28-29E. Below EBITDA, lower other income (₹27 cr vs ₹35 cr) is offset by a smaller Dubai loss (₹47 cr vs ₹55 cr); finance cost is ₹6 cr a year lower after the 30 bp rate cut; FY27E tax 23.5% (H1 18%). EPS rises ${r1(chg[0])}% in FY27E, more than EBITDA, on tax and interest.`,
    'Capital needs grew on the call. The five owned pipeline hotels (Agra, Srinagar, Ayodhya, Ranthambore, Bandhavgarh) cost ~₹1,432 cr, ~₹600 cr of it in FY28, so FY28E capex rises to ₹700 cr (was ₹600 cr). At BKC, Leela will buy its half of the whole project\'s FSI before the office is spun off: a related-party deal with Brookfield that needs a shareholder vote and, by the CFO\'s answer, takes Leela\'s commitment above ₹800 cr until the office stake is sold. We keep joint-venture funding unchanged and flag it. Net debt fell to ₹1,215 cr (1.4x EBITDA) at Sep-26.',
  ],
  valuation: {
    rows: [
      ['SOTP: hotels and fees (primary)', `${P[0].mult}x Sep-28E operating EBITDA ₹${n0(sep)} cr`, Math.round(P[0].perShare)],
      ['Joint ventures', 'At cost, inside the net line (bear: 30% written down)', Math.round(P[1].perShare)],
      ['Less: minorities at book', `₹${n0(-P[2].value)} cr (Ranthambore, Bandhavgarh, Ayodhya partners)`, Math.round(P[2].perShare)],
      ['Less: net debt Sep-28E incl. leases, net of ventures at cost', `₹${n0(-P[3].value)} cr`, Math.round(P[3].perShare)],
      ['SOTP equity value (target rounded to ₹5)', '', Math.round(sm.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `Method and multiple unchanged: SOTP at 15.5x Sep-28E operating EV/EBITDA (Leela's own forward median since Sep-2025, 17.3x, less the hotel peers' 9.4% de-rating over the same window). Two weeks after the initiation the quarter changes the earnings, not that evidence. Sep-28E EBITDA rises ${r1((sep / FZ.forecast.dcf.sotp.parts[0].metric - 1) * 100)}% and the target ${r1((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(-upside)}% below the 15-Oct-2026 close of ₹${r1(PRICE)}. The stock slipped 1.7% on 14-Oct (results in market hours), touched a record ₹649.8 on 15-Oct and closed +0.9%. Brokers moved to ₹720-798 (Choice ₹720 at 22x FY28E, was 18x; JM Financial ₹750; Elara ₹798 at 22x H1FY29E): the gap is the multiple, not the earnings. On our numbers 20x gives ₹${n0(atX(20))} (HOLD) and 22x ₹${n0(atX(22))} (BUY); a HOLD needs ${r1(mAt(PRICE * 0.95))}x, a BUY ${r1(mAt(PRICE * 1.15))}x, and the price implies ${r1(mAt(PRICE))}x.`,
    scen: [['Bear', SC.bear.tp, '15x: RevPAR growth falls to mid-single digits, openings slip, Dubai and BKC stakes written down 30%'], ['Base', V.tp, `${P[0].mult}x Sep-28E EBITDA, less minorities and net debt`], ['Bull', SC.bull.tp, '17.5x (own median, no sector cut): mid-teens RevPAR, openings on time, Dubai residences sell']],
  },
  risks: [
    `Upside risk to the SELL: the market keeps paying the brokers' 20-22x; at ${r1(mAt(PRICE * 1.15))}x our numbers give a BUY.`,
    'Upside: H2 beats the "high teens" EBITDA guidance as H1 beat mid-teens; event pricing recurs every year (Bharat Mandapam, Yashobhoomi); foreign guests return towards a 50:50 mix.',
    'Downside: FY28 laps BRICS-level Delhi rates and a strong H2FY27; inbound travel stays weak (West Asia); mid-to-high-teens corporate rate asks meet resistance.',
    'Capital: BKC FSI purchase with Brookfield (related party) lifts Leela\'s commitment above ₹800 cr until the office stake is sold; Dubai shuts for about a year from ~Apr-2027; ~₹1,432 cr of owned pipeline capex.',
    'Promoter: Brookfield\'s fund has pledged 55.91% of the company for its own loan; it must also sell ~1% to meet the 25% public minimum.',
  ],
  estimates,
  keyFinNote: 'FY25 profit carried the pre-IPO debt; FY26 was lifted by interest on IPO money and a 17.5% tax rate.',
  asOfNote: 'Written with information public by the close on 15-Oct-2026: the 14-Oct-2026 results and earnings release (NSE/BSE), the 14-Oct earnings call (we quote the transcript filed 22-Oct, which records the same call), results-day news, broker notes of 15-Oct, and the 15-Oct closing price (₹596.50, Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`THELEELA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} (${r1(est.m)}%) PAT ${r1(est.pat)} vs act ${act.rev} / ${act.ebitda} (${r1(act.m)}%) / ${act.pat}; EPS old ${oe.map(r1)} new ${ne.map(r1)}`);

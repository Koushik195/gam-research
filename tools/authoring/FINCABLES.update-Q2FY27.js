// Finolex Cables Q2FY27 results update (dated 16-Nov-2026). Results were filed on Saturday 7-Nov-2026 (20:29 IST); the analyst
// call and investor presentation followed on 13-Nov-2026, so the note is dated the trading day after the call (house precedent:
// AEGISLOG, ACC, ANANDRATHI). Started by Team B on 22-Dec-2026; reviewed and finished by Team A on 23-Dec-2026.
// Writes data/raw/FINCABLES/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/FINCABLES.json; old estimates are the initiation's (history.json). Standalone basis, as at initiation.
// SOTP: the engine cannot add the Finolex Industries (FIL) stake to a P/E, so the primary multiple is the SOTP value per share
// divided by standalone Sep-28E EPS (as FINCABLES.sotp.js did at initiation). This script keeps the initiation's CORE P/E
// multiples (base/bull/bear) and re-marks the FIL stake to the 16-Nov-2026 FINPIPE close less 20%; if the implied multiples in
// assumptions.json differ, it writes them and asks for a rebuild (EPS does not depend on the multiples: one pass converges).
// Usage: node src/model.js FINCABLES && node tools/authoring/FINCABLES.update-Q2FY27.js [&& node src/model.js FINCABLES && run again]
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'FINCABLES', 'research');
const AF = path.join(RD, 'assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'FINCABLES.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(AF, 'utf8'));
const DATE = '2026-11-16';
if (M.meta.asOf !== DATE) throw new Error(`FINCABLES model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// ---- SOTP re-mark ------------------------------------------------------------------------------------------------------
// Initiation (30-Sep-2026): implied multiples 14.45 / 15.61 / 12.14 on Sep-28E EPS 58.53 / 67.30 / 47.26; FIL stake at
// Rs151.48 less 20% = Rs159.18 a share; FIL dividend per FCL share in the Sep-28E window Rs3.61 (core EPS = EPS less it).
const FIL = A.sotpParts.fil, CLOSE_FIL = 147.65; // FINPIPE close 16-Nov-2026 (Screener.in daily series)
const divPs = FIL.dividendReceived.FY28 / sh; // FY28 = FY29 = Rs55.27 cr
const stakeAt = px => FIL.sharesHeldCr * px * (1 - FIL.discount / 100) / sh;
// Core multiples are the initiation's (FINCABLES.ctx2.js MULT: own core forward-P/E median x the peers' de-rating, to 0.5x).
const CORE = { base: 12.5, bull: 14, bear: 9.5 };
const stake = stakeAt(CLOSE_FIL);
const prim = B => B.methods.find(m => m.role === 'primary' || m.key === 'pe');
const EPS = { base: prim(V.blend).metric, bull: prim(SC.bull.blend).metric, bear: prim(SC.bear.blend).metric };
const SOTP = Object.fromEntries(Object.keys(EPS).map(k => { const core = CORE[k] * (EPS[k] - divPs); return [k, { core, stake, ps: core + stake, implied: (core + stake) / EPS[k] }]; }));
const pm = A.valuation.blend.methods.find(m => m.role === 'primary');
const want = Object.fromEntries(Object.keys(SOTP).map(k => [k, Math.round(SOTP[k].implied * 100) / 100]));
if (Object.keys(want).some(k => pm.multiple[k] !== want[k])) {
  pm.multiple = want;
  pm._q2Why = `Q2FY27 update (16-Nov-2026): core P/E multiples unchanged from initiation (${Object.entries(CORE).map(([k, v]) => `${k} ${r1(v)}x`).join(', ')}); FIL stake re-marked to the 16-Nov-2026 FINPIPE close Rs${CLOSE_FIL} less 20% (Rs${r1(stake)} a share, was Rs${r1(stakeAt(FIL.close30Sep))}). Implied multiple of standalone Sep-28E EPS written by FINCABLES.update-Q2FY27.js.`;
  fs.writeFileSync(AF, JSON.stringify(A, null, 1));
  console.log(`FINCABLES Q2FY27: implied multiples updated to ${JSON.stringify(want)}. Re-run node src/model.js FINCABLES, then this script again.`);
  process.exit(0);
}

const SRC = {
  res: { t: 'Finolex Cables unaudited results for the quarter ended 30-Sep-2026, filed with BSE/NSE 7-Nov-2026 20:29 IST (filing time per Sovrenn results calendar; figures as reported by CompoundingAI, 7-Nov-2026)', url: 'https://compoundingai.in/market-news/fincables-q2-fy27-results-analysis' },
  ppt:{ t: 'Finolex Cables Q2 & H1 FY27 earnings presentation, filed with BSE/NSE 13-Nov-2026 (standalone and segment figures)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/a8becd18-34ce-4439-8cda-e4fbb5971a65.pdf' },
  call: { t: 'Finolex Cables Q2 & H1 FY27 earnings call, 13-Nov-2026 16:00 IST (audio/video recording filed with the exchanges 14-Nov-2026; transcript filed with BSE/NSE later)', url:'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=abffc053-55e6-4df4-9fa1-85cfc5d3cc35.pdf' },
  scr: { t: 'Screener.in quarterly results, standalone; daily closes for FINCABLES and FINPIPE (16-Nov-2026)', url: 'https://www.screener.in/company/FINCABLES/' },
};

// ---- Implied Q2 estimate ----------------------------------------------------------------------------------------------
// The initiation's FY27E (assumptions._ecWhy etc.) less Q1 actuals, spread evenly over Q2-Q4: electrical cables ~Rs1,750 cr a
// quarter, communication cables (750-176)/3, copper rod (20-8)/3, others (270-61)/3; EBITDA margin = FY27E EBITDA less Q1
// (928-248) over FY27E revenue less Q1 (8,067-2,013) = 11.2%; other income = a quarter of FY27E treasury income (Rs221 cr less
// the FIL dividend Rs55.3 cr) plus the FIL dividend (record date 11-Sep, so received in Q2); depreciation (87.6-22)/3;
// finance cost 0.5; tax 23%.
const est = { ec: 1750, cc: (750 - 176) / 3, rod: (20 - 8) / 3, oth: (270 - 61) / 3 };
est.rev = est.ec + est.cc + est.rod + est.oth; est.ebitda = est.rev * (928 - 248) / (8067 - 2013);
est.oi = (221 - 55.27) / 4 + 55.27; est.dep = (87.56 - 22) / 3; est.pbt = est.ebitda + est.oi - est.dep - 0.5; est.pat = est.pbt * 0.77; est.eps = est.pat / sh;
const act = { rev: 2269, ec: 1960, cc: 230, oth: 73, ebitda: 309, oi: 89, pbt: 375, pat: 286, eps: 18.72 };
const q1 = { rev: 2013, ec: 1767, cc: 176, oth: 61, ebitda: 248, oi: 51, pbt: 277, pat: 221, eps: 14.47 };
const ly = { rev: 1376, ec: 1188, cc: 106, oth: 65, ebitda: 143, oi: 110, pbt: 239, pat: 187, eps: 12.22 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: '  Electrical cables', a: act.ec, e: est.ec, c: null, y: ly.ec, q: q1.ec, f: 'n0' },
    { k: '  Communication cables', a: act.cc, e: est.cc, c: null, y: ly.cc, q: q1.cc, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Standalone (the basis of our model and the street's). GAM est. = the path implied by the initiation's FY27E after Q1: electrical cables ~₹1,750 cr, communication cables ₹191 cr, EBITDA margin 11.2% for Q2-Q4, other income incl. the ₹55 cr FIL dividend, tax 23%. No pre-results consensus or broker preview was found (results-day previews carried no estimates). Consolidated PAT ₹273 cr (+68% YoY) after ₹35 cr share of associate and JV.`,
  src: [SRC.res, SRC.ppt, SRC.scr],
};

const ops = {
  verticals: [['Electrical cables revenue (₹1,960 cr)', 10.9, 65.0], ['Communication cables revenue (₹230 cr)', 30.7, 117.0], ['Others / FMEG revenue (₹73 cr)', 19.7, 12.3], ['Total revenue (₹2,269 cr)', 12.7, 64.9]],
  geos: [['Electrical cables EBIT (₹217 cr; 11.1%)', 19.2, 68.2], ['Communication cables EBIT (₹69 cr; 29.9%)', 31.1, null], ['Others EBIT (₹1.5 cr)', 26.2, 40.0], ['EBITDA (₹309 cr; 13.6%)', 24.6, 116.1]],
  kpis: [
    ['Gross margin (%)', '19.9', '19.4', 'Price increases passed copper through ("effective pass-through of raw material prices")'],
    ['Electrical cables EBIT margin (%)', '11.1', '10.3', 'Building wire (~60% of EC) volume low single digit; agri and solar more than doubled, auto +70%, industrial +25%'],
    ['Communication cables EBIT margin (%)', '29.9', '29.8', 'OFC volume +30% QoQ; standard fibre ~₹1,150/km (₹1,200 in Q1); exports ₹25-28 cr'],
    ['Fibre draw capacity (mn km a year)', '4 (+4 under test)', '4', '8 mn km from end-Q3/early-Q4; preform at ~half effective use; cabling to 12-15 mn km in 7-8 months'],
    ['Solar cable capacity (km a month)', '5,000', '5,000', 'Doubling to 10,000 from April-2027 (equipment due early January)'],
    ['Inventory / receivable days', '>70 / 18', '60-65 / 15', 'Inventory built ~₹460 cr in H1 ahead of October casting; H1 OCF −₹106 cr'],
    ['Cash and liquid investments (₹ cr)', '~2,000', '', 'Net debt-free; consolidated net worth ₹6,484 cr'],
    ['Consolidated PAT (₹ cr)', '273', '249', 'Share of associate (FIL) and JV ₹35 cr'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Mahesh Viswanathan, CEO', 'Building wire, which is our mainstay, the volume growth was in the low single digits, but all other product lines, whether it is agri or solar, they more than doubled their volumes.', 'call'],
  ['Mahesh Viswanathan, CEO', '30% is not something that is going to sustain for a long time. I\'m clear about that, but when will it start tapering off? It\'ll depend on opportunity to opportunity.', 'call'],
  ['Mahesh Viswanathan, CEO', 'At some point of time, it will normalize to the mid-teens.', 'call'],
  ['Mahesh Viswanathan, CEO', 'Order book visibility, well, like I mentioned, I think we are booked for another quarter and a half.', 'call'],
  ['Mahesh Viswanathan, CEO', 'Anywhere around 11%-11.5% is something that is sustainable in the long run.', 'call'],
  ['Mahesh Viswanathan, CEO (on UltraTech)', 'They came in towards the end of September, so in the quarter, there was not much of an impact ... we are cognizant of the fact that they carry a large purse with them.', 'call'],
  ['Sachin Naik, CFO', 'This was a conscious call to secure certain supplies, and we expect the inventory levels and operating cash flows to normalize over the second half of the year.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OLD_BL = { FY27E: [7027, 750], FY28E: [7870, 900], FY29E: [8814, 1008] }, BL = A.businessLines;
const gr = (o, j, b0) => F.years.map((y, i) => (o[y][j] / (i ? o[F.years[i - 1]][j] : b0) - 1) * 100);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  // Segment EBIT margins: old = the initiation's stated build (assumptions._marginWhy); new = assumptions._q2MarginWhy
  // (EBITDA = segment EBIT + depreciation less Rs20-24 cr unallocated; reproduces the model's 12.5% / 11.4% / 11.2%).
  drivers: [
    ['Electrical cables growth (%)', gr(OLD_BL, 0, 5490), gr(Object.fromEntries(F.years.map(y => [y, [BL[y].ec]])), 0, 5490)],
    ['Electrical cables EBIT margin (%)', [10.0, 9.8, 9.8], [10.4, 10.3, 10.0]],
    ['Communication cables growth (%)', gr(OLD_BL, 1, 500), gr(Object.fromEntries(F.years.map(y => [y, [null, BL[y].cc]])), 1, 500)],
    ['Communication cables EBIT margin (%)', [19, 12, 12], [26, 15, 15]],
  ],
};

const build = F.years.map((y, i) => BL[y].ec * estimates.drivers[1][2][i] / 100 + BL[y].cc * estimates.drivers[3][2][i] / 100 + BL[y].oth * [2, 3, 3.5][i] / 100 + F.dep[i] - [20, 22, 24][i]);
build.forEach((b, i) => { if (Math.abs(b / F.ebitda[i] - 1) > 0.01) throw new Error(`segment build ${Math.round(b)} vs model EBITDA ${Math.round(F.ebitda[i])} (${F.years[i]}): fix the margin drivers`); });
const tp = V.tp, up = (tp / M.price.last - 1) * 100;
const rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const ch = (a, b) => Math.round((a / b - 1) * 100);
const ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf'), pe = prim(V.blend);
const out = {
  symbol: 'FINCABLES', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-07', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Fibre windfall lasts another quarter; copper lifts cables. Estimates up 10-17%, still SELL',
  verdict: `A clear beat: EBITDA ₹309 cr was ${Math.round((act.ebitda / est.ebitda - 1) * 100)}% above our path on a 13.6% margin. We raise FY27-29E EPS by ${ch(ne[2], oe[2])}-${ch(ne[0], oe[0])}% and the target to ₹${n0(tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock still trades ${Math.round((M.price.last / tp - 1) * 100)}% above it (${Math.round(up)}% to target): ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+65% YoY, +13% QoQ), 13% above our ₹${n0(est.rev)} cr path. Electrical cables ₹1,960 cr (+65%) on copper pass-through and volume outside building wire (agri, solar more than doubled; auto +70%); building wire, ~60% of the segment, grew only low single digits.`,
    `EBITDA margin 13.6% (Q1 12.3%; our 11.2%). Communication cables earned a 29.9% EBIT margin on ₹230 cr revenue (+116% YoY; volume +30% QoQ), the windfall we had assumed would fade from Q2. Electrical cables EBIT margin rose to 11.1%. PAT ₹${n0(act.pat)} cr (+53% YoY), ${Math.round((act.pat / est.pat - 1) * 100)}% above our path.`,
    'Cash conversion weakened: ~₹460 cr of inventory bought ahead in September took H1 operating cash flow to −₹106 cr; management expects it to reverse in H2. UltraTech entered house wires in late September; its effect is not yet in the numbers.',
    `What changed: we keep the fibre windfall for one more quarter (booked 1.5 quarters) and lift copper-driven cable revenue, raising FY27E EPS ${ch(ne[0], oe[0])}% and FY28E ${ch(ne[1], oe[1])}%. Core multiples are unchanged; the stock is ${Math.round((1 - M.price.last / prev.price) * 100)}% below its initiation price but still priced well above the earnings.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter is better than our initiation case in both segments. We had assumed the fibre margin would fall from Q1\'s 30% to low double digits as cheap inventory ran out; instead prices held (standard fibre ~₹1,150/km vs ₹1,200) and volume rose 30%, so communication cables delivered ₹69 cr of EBIT, a quarter of the company\'s. Management still says 30% "is not something that is going to sustain" and guides to the mid-teens, but the order book covers another quarter and a half and global majors are "booked until 2027 end".',
    `We raise FY27E revenue to ₹${n0(F.sales[0])} cr (+${ch(F.sales[0], old.sales[0])}%): electrical cables ₹7,600 cr (copper held near Q2 levels; ~₹1,935 cr a quarter in H2) and communication cables ₹916 cr (doubled fibre draw from end-Q3). FY27E EBITDA margin goes to 12.5% (H2 12.0%), FY28-29E to 11.4% / 11.2% (was 10.7% / 10.8%): fibre at the mid-teens EBIT management guides to, electrical cables 10.3% / 10.0% (was 9.8%) as UltraTech and Adani compete. Management calls 11-11.5% sustainable.`,
    'What did not change: the building-wire core is barely growing in volume; most of the revenue growth is copper price, and higher copper inflates working capital (inventory over 70 days). A 10% copper fall would cut prices and cost an inventory loss (management). The thesis that the price discounts a fibre margin and growth that will not last is intact; the gap has narrowed only because earnings rose and the price fell.',
  ],
  valuation: {
    rows: [
      ['SOTP (primary)', `Core ${r1(CORE.base)}x Sep-28E core EPS ₹${r1(EPS.base - divPs)} (₹${n0(SOTP.base.core)}) + FIL stake at ₹${CLOSE_FIL} less 20% (₹${n0(stake)}); = ${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA (FIL at cost)`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}% (FIL at cost)`, Math.round(dcf.value)],
    ],
    text: `We keep the SOTP and the core multiple (${r1(CORE.base)}x Sep-28E core EPS: own core forward-P/E median since Apr-2021 adjusted for the cables and electricals peers' de-rating) and re-mark the 32.39% Finolex Industries stake to the 16-Nov-2026 close less 20%. Nothing rolls forward. Target ₹${n0(tp)} (was ₹${n0(prev.tp)}), ${r1(-up)}% below the 16-Nov-2026 close of ₹${n0(M.price.last)}. The stock closed at ₹1,091 on 6-Nov, jumped to ₹1,309 in the first session after the results (8-Nov) and has since given back part of it. The higher earnings support a higher target, but not one near the price: at ₹${n0(M.price.last)} the market pays ~${r1((M.price.last - stake) / (EPS.base - divPs))}x Sep-28E core EPS for a business whose margin peak comes from fibre.`,
    scen: [['Bear', SC.bear.tp, 'Fibre prices fall back, copper retreats with inventory losses, UltraTech/Adani force house-wire price cuts; EC margin ~8.5%'], ['Base', tp, `SOTP ${pe.mult}x Sep-28E EPS`], ['Bull', SC.bull.tp, 'Fibre stays tight through 2027 at 8 mn km, solar and power cables +20%, EC margin holds 10.5%+']],
  },
  risks: [
    'Upside risk to our SELL: the fibre shortage lasts through 2027 (global majors booked to end-2027) and communication cables keep a 25%+ margin on doubled capacity; data-centre (hyperscaler) cable orders start in India.',
    'Upside: copper stays high, lifting revenue and inventory gains; solar capacity doubling from April-2027 sells out.',
    'Downside: UltraTech (from late September) and Adani price aggressively in house wires (~60% of electrical cables).',
    'Downside: a 10%+ copper fall forces price cuts and inventory losses (inventory over 70 days at September).',
    'Governance: the promoter-family dispute over control (see initiation).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Nov-2026: the results filed on 7-Nov-2026, the 13-Nov-2026 earnings presentation and analyst call (recording filed 14-Nov; quoted as spoken on the call), results-day news, and the 16-Nov-2026 closing prices of FINCABLES and FINPIPE (Screener.in daily series). The note is dated after the call rather than the results. No pre-results consensus or post-results broker targets were found.',
  keyFinNote: 'Standalone basis; other income includes the Finolex Industries dividend (₹55 cr a year in FY27-29E) and the FIL stake is valued separately in the SOTP.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`FINCABLES Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; bull ${out.bull} bear ${out.bear}; est rev ${Math.round(est.rev)} ebitda ${Math.round(est.ebitda)} pat ${Math.round(est.pat)} vs act ${act.pat}; EPS new ${ne.map(r1)} old ${oe.map(r1)}; core ${JSON.stringify(CORE)} stake ${r1(stake)}`);

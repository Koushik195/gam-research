// HAVELLS Q2FY27 results update (dated 23-Oct-2026, the trading day after the 22-Oct-2026 results and call).
// Writes data/raw/HAVELLS/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/HAVELLS.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js HAVELLS && node tools/authoring/HAVELLS.update-Q2FY27.js && node src/model.js HAVELLS
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HAVELLS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HAVELLS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-23';
if (M.meta.asOf !== DATE) throw new Error(`HAVELLS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 23-Oct-2026).
const SRC = {
  pr: { t: 'Havells, Information Update on Q2FY27 unaudited results (standalone P&L, segments, balance sheet), filed with NSE/BSE 22-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/8a7054b4-252f-4ce9-9f58-8882f0ea5801.pdf' },
  call: { t: 'Havells Q2FY27 earnings call, 22-Oct-2026 16:15 IST (audio filed the same day; transcript filed with NSE/BSE later)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/160d9e40-34d9-4f66-8c1f-e1c50f663569.pdf' },
  scr: { t: 'Screener.in consolidated quarterly results (EBITDA = operating profit) and price series', url: 'https://www.screener.in/company/HAVELLS/consolidated/' },
  poll: { t: 'Multibagg, "Havells Q2FY27 Results", 22-Oct-2026 (CNBC-TV18 poll; BSE close 22-Oct)', url: 'https://www.multibagg.ai/market-pulse/articles/havells-q2fy27-profit-revenue-surge-cmvjmfg4i000k2bmricrhvv35' },
  mosl: { t: 'Motilal Oswal Q2FY27 result note (Neutral, TP ₹1,060, 40x FY28E), 22/23-Oct-2026, via InvestmentGuruIndia', url: 'https://investmentguruindia.com/newsdetail/neutral-havells-india-for-the-target-rs-1-060-by-motilal-oswal-financial-services-ltd377170' },
  pl: { t: 'PL Capital Q2FY27 result update (Accumulate, TP ₹1,212 from ₹1,309), 23-Oct-2026', url: 'https://www.plindia.com/pl-research/havells-india-havl-in-q2fy27-result-update-further-hikes-planned-amid-cost-pressures-downgrade-to-accumulate/' },
};

// Q2FY27 actual (consolidated, Screener) and GAM's implied Q2 estimate. The estimate is the initiation's FY27E
// less the reported Q1FY27, phased by FY26's quarterly pattern (Q2 = 28.0% of Q2-Q4 revenue, 26.0% of Q2-Q4
// EBITDA); PAT = EBITDA less a quarter of FY27E depreciation (Rs505 cr), plus a quarter of FY27E other income
// (Rs199 cr), less Rs8 cr interest, taxed at 25.5%; EPS on 62.67 cr shares.
const est = { rev: (26353 - 6518) * 4779 / (4779 + 5588 + 6705), ebitda: (2406 - 466) * 438 / (438 + 516 + 729) };
est.pat = (est.ebitda - 505 / 4 + 199 / 4 - 8) * (1 - 0.255); est.eps = est.pat / sh;
const act = { rev: 6432, ebitda: 573, oi: 33, pat: 349, eps: 5.57 };
const q1 = { rev: 6518, ebitda: 466, pat: 290, eps: 4.63 };
const ly = { rev: 4779, ebitda: 438, pat: 318, eps: 5.09 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: 5937, y: ly.rev, q: q1.rev, f: 'n0', note: 'Consensus = CNBC-TV18 poll' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: 536, y: ly.ebitda, q: q1.ebitda, f: 'n0', note: 'Consensus = CNBC-TV18 poll' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: 536 / 5937 * 100, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Segment EBIT, ex-Lloyd (₹ cr, standalone)', a: 653, e: null, c: null, y: 522, q: 500, f: 'n0' },
    { k: 'Lloyd segment result (₹ cr, standalone)', a: -104, e: null, c: null, y: -99, q: -51, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0', note: 'Q2FY26 included a ₹45 cr pre-tax gain on the Faridabad land sale' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E (revenue ₹26,353 cr, EBITDA ₹2,406 cr) less the reported Q1, phased by FY26's quarterly pattern; PAT after a quarter of FY27E depreciation and other income at 25.5% tax. Consolidated figures (Screener); segment lines are standalone (company). Q2FY26 other income (₹91 cr) included a ₹45 cr gain on the sale of the Faridabad property: before it, PAT grew ~22% YoY.`,
  src: [SRC.scr, SRC.pr, SRC.poll],
};

// Operating metrics: standalone segments (company). The page's two small tables take [name, QoQ %, YoY %]:
// revenue growth by segment and segment-result (EBIT) growth (n.m. where a base is negative or tiny).
const ops = {
  verticals: [['Switchgears', 28.6, 31.3], ['Cables & Wires', 22.1, 47.9], ['Lighting & Fixtures', 15.1, 7.0], ['Electrical Consumer Durables', -3.7, 10.7], ['Renewables', 4.8, 147.8], ['Others (motors, pumps)', 1.2, 19.3], ['Lloyd Consumer (seasonal)', -57.9, 28.4], ['Total revenue (standalone)', -1.4, 34.6]],
  geos: [['EBIT: Switchgears', 55.9, 48.9], ['EBIT: Cables & Wires', 19.2, 9.4], ['EBIT: Lighting & Fixtures', 4.5, -19.3], ['EBIT: ECD', 15.5, 34.0], ['EBIT: Renewables', null, null], ['EBIT: Others', 25.0, null], ['EBIT: Lloyd (loss ₹104 cr)', null, null], ['EBIT: all segments', 22.5, 30.0]],
  kpis: [
    ['EBIT margin: Switchgears (%)', '25.4', '20.8', 'Q2FY26 22.3%; contribution 38.1%, back in the 38-40% band'],
    ['EBIT margin: Cables & Wires (%)', '10.1', '10.4', 'Q2FY26 13.7%; contribution 13.9% (17.7%) on the aluminium price fall'],
    ['EBIT margin: Lighting / ECD (%)', '10.2 / 6.2', '11.4 / 5.2', 'Q2FY26 13.5% / 5.2%; lighting hit by project orders'],
    ['EBIT margin: Renewables (%)', '8.3', '2.7', 'Q2FY26 3.8%; contribution 13.5% (better mix)'],
    ['EBIT margin: Lloyd (%)', '(16.9)', '(3.5)', 'Q2FY26 (20.7)%; contribution 2.6% (off-season, costs not passed on)'],
    ['Contribution margin, total (%)', '18.2', '18.3', 'Q2FY26 20.1%'],
    ['A&P (% of revenue)', '2.1', '4.4', 'Q2FY26 2.7%; Q1 carried the year\'s pulled-forward spend'],
    ['EBITDA margin, standalone (%)', '9.0', '7.3', 'Q2FY26 9.3%; EBITDA ₹576 cr (+30.5% YoY)'],
    ['Volume growth: cables & wires / switchgear', '~10% / ~10%', '–', '"very close to double digits" / "closer to double digits" (call)'],
    ['Price rises', '10-25% (12 m)', '–', 'Cables & wires >30% over 12 months; a further 5-7% planned in Q3'],
    ['Cash & equivalents (₹ cr, standalone)', '1,190', '2,351 (Mar-26)', 'H1 operating cash flow ₹(160) cr on working capital; FY27 capex ₹1,400 cr (unchanged)'],
  ],
  src: [SRC.pr, SRC.call],
};

const quotes = [
  ['Anil Rai Gupta, CMD', 'Encouragingly, the consumer demand remains steady despite the inflationary environment. During the quarter, we also undertook calibrated pricing actions in response to the sharp rise in raw material costs.', 'call'],
  ['Anil Rai Gupta, CMD', 'Switchgear margins are actually coming back to normalized levels, which always used to remain between 38% and 40% ... we do see raw material challenges even in the second quarter, for which certain more actions are being taken in the third quarter.', 'call'],
  ['Anil Rai Gupta, CMD', 'Certain price hikes will have to be taken ... it could range between product to product, between 5% to 7%.', 'call'],
  ['Anil Rai Gupta, CMD', 'Certain irrational behaviours from new competition can affect certain market shares for some time ... or maybe a slight compromise on the contribution margins or profitability.', 'call'],
  ['Anil Rai Gupta, CMD', 'Due to off-season, certain cost increases have not been fully passed on to the marketplace, which will happen more as the season starts kicking in.', 'call'],
  ['Anil Rai Gupta, CMD', 'At least start making profitability in the medium term. So, difficult to give any timeline.', 'call'],
  ['Anil Rai Gupta, CMD', 'We enter the festive season with a positive outlook on both demand and margins.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const A0 = { sw: [6, 10, 10, 22, 23, 23], cab: [20, 11, 11, 11, 11, 11], lloyd: [15, 14, 12, -3.5, -1.5, 0], ecd: [11, 10, 10, 8, 9, 9.5] };
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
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
    ['Cables & Wires growth (%)', A0.cab.slice(0, 3), S('cab').growth],
    ['Cables & Wires EBIT margin (%)', A0.cab.slice(3), S('cab').marginPct],
    ['Switchgears growth (%)', A0.sw.slice(0, 3), S('sw').growth],
    ['Switchgears EBIT margin (%)', A0.sw.slice(3), S('sw').marginPct],
    ['ECD EBIT margin (%)', A0.ecd.slice(3), S('ecd').marginPct],
    ['Lloyd EBIT margin (%)', A0.lloyd.slice(3), S('lloyd').marginPct],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside;
const out = {
  symbol: 'HAVELLS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-22', price: M.price.last, priceDate: M.price.lastDate,
  rating: up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Price-led growth beats; switchgear margins back, cables and Lloyd still squeezed. BUY retained',
  verdict: `A beat: revenue +35% and EBITDA +31% YoY, 16% and 13% above our path and ahead of the poll. Margins are the catch: cables and Lloyd lost margin to metals and inflation. We raise revenue by 5%, trim EBITDA margins by 20-30 bp and lift FY27-29E EPS by 2-3%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} the stock offers ${Math.round(up)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+34.6% YoY) against our ₹${n0(est.rev)} cr and the poll's ₹5,937 cr: every segment grew. Cables & wires +48% (metal pass-through, volume ~10%), switchgear +31% (domestic and export recovery), renewables 2.5x, Lloyd +28% in its off-season.`,
    `EBITDA ₹${n0(act.ebitda)} cr (+31%), margin ${r1(mg(act))}% (-30 bp YoY, +180 bp QoQ as A&P normalised to 2.1% of revenue). Contribution margin fell 190 bp YoY to 18.2%: cables 13.9% (17.7%) on the aluminium price fall, Lloyd 2.6%. PAT ₹${n0(act.pat)} cr (+10%; ~22% before last year's land gain).`,
    'Switchgear is the good news: EBIT margin 25.4% (Q1 20.8%), contribution back to 38%, the "normalised" band. Lloyd lost ₹104 cr (-16.9%) as cost increases were not passed on in the off-season; a further 5-7% of price rises are planned for Q3.',
    'What changed: higher revenue (cables +32% in FY27E, switchgear +12%), lower margins in cables, lighting, ECD and Lloyd. EPS rises 2-3%; the 56.5x Sep-28E P/E is unchanged. The stock fell ~4% on 23-Oct; our target is well above the street.',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the volume recovery we expected after the distribution rejig ("pull-led rather than push-led", now settled), and it came faster: switchgear and cables & wires both grew ~10% in volume, on top of 10-25% price rises over 12 months. Demand held through inflation; that was the main question at initiation.',
    'Margins remain the weak point and we cut them. Cables made a 10.1% EBIT margin against 13.7% a year ago as aluminium fell, and two new wire entrants (Crompton, Ultravolt) may cost "a slight compromise" on margins; we model 10.5% in FY27E and 10.75% thereafter (was 11%). Lloyd lost 7.5% of revenue in H1; with costs only passed on as the season starts, we now model -5.0% / -2.5% / -1.0% for FY27-29E (was -3.5% / -1.5% / 0%). Switchgear goes the other way: 23.5% (was 22-23%).',
    `Net effect: revenue +5% (FY27E ₹${n0(F.sales[0])} cr), EBITDA margin -20 to -30 bp, EPS +2-3%. H2FY27 implies EBITDA of ₹${n0(F.ebitda[0] - 466 - 573)} cr, +13% on H2FY26. The street went the other way (Motilal Oswal cut FY27-28E EBITDA by 5-8%, PL FY28E earnings by 8.6%), mainly on margins; we were already more conservative on Lloyd and cables at initiation.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 56.5x Sep-28E EPS, derived at initiation from Havells' own forward-P/E median since Apr-2021 times the consumer-electrical peers' move; one quarter does not change that evidence. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 23-Oct-2026 close of ₹${n0(M.price.last)} (₹1,075.6 on 22-Oct, BSE). Post-results broker targets we found are ₹1,060 (Motilal Oswal, 40x FY28E) and ₹1,212 (PL, DCF, ~38x Sep-28E): the street applies 38-46x, we apply 56.5x, which is the whole gap. The DCF (₹${n0(dcf.value)}) sits below the price, as at initiation.`,
    scen: [['Bear', SC.bear.tp, '52.5x; cables margins stay ~10%, Lloyd loses money at the FY26 rate'], ['Base', V.tp, '56.5x Sep-28E'], ['Bull', SC.bull.tp, '61.5x; hot summer, Lloyd profitable, ECD margin back to 10-11%']],
  },
  risks: [
    'Multiple: the street values Havells at 38-46x forward earnings; if our 56.5x converges to that, the target falls to ~₹1,250-1,500.',
    'Raw materials: copper, aluminium and steel inflation outruns the planned 5-7% price rises; aluminium falls hit cable inventory margins.',
    'Competition in wires (Crompton, UltraTech/Ultravolt) forces price cuts or higher trade schemes.',
    'Lloyd: a cool summer or delayed price pass-through keeps losses at FY26 levels; no timeline to profitability.',
    'Working capital and cash: H1 operating cash flow was negative and cash fell to ₹1,190 cr (standalone) with ₹1,400 cr of capex this year.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 23-Oct-2026: the 22-Oct-2026 results, information update and earnings call (16:15 IST), results-day news and broker notes dated 22-23 Oct, and the 23-Oct closing price (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`HAVELLS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} ebitda ${Math.round(est.ebitda)} pat ${Math.round(est.pat)} vs act ${act.pat}`);

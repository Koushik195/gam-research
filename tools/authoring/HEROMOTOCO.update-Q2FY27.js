// Hero MotoCorp Q2FY27 results update (dated 29-Oct-2026, the trading day after the 28-Oct-2026 results; the
// earnings call was held on the morning of 29-Oct-2026). Writes data/raw/HEROMOTOCO/research/updates/Q2FY27.json,
// read by public/update.html. New estimates, target and scenarios come from data/models/HEROMOTOCO.json; old
// estimates are the initiation's (history.json). Usage: node src/model.js HEROMOTOCO && node tools/authoring/HEROMOTOCO.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HEROMOTOCO', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HEROMOTOCO.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`HEROMOTOCO model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 29-Oct-2026 close).
const SRC = {
  ppt: { t: 'Hero MotoCorp Q2 & H1 FY27 results presentation, filed with NSE/BSE 28-Oct-2026 (standalone figures, volumes, market shares)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=e77de835-1353-475b-bfcf-ba06dc6228d4.pdf' },
  call: { t: 'Hero MotoCorp Q2FY27 earnings call, 29-Oct-2026 (transcript later filed with NSE/BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=51972112-9d4c-4f21-a92e-1097aa174ad5.pdf' },
  ux: { t: 'Upstox, 29-Oct-2026 12:04 IST (Jefferies and JP Morgan first takes, share price)', url: 'https://upstox.com/news/market-news/stocks/hero-moto-corp-shares-decline-3-as-pat-misses-estimates-key-factors-to-know-from-q2-fy-27-earnings/article-202615/' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closes', url: 'https://www.screener.in/company/HEROMOTOCO/consolidated/' },
};

// GAM's Q2 estimate = the path implied by the initiation: FY27E revenue Rs55,313 cr less Q1 actual (Rs13,126 cr) spread
// over Q2-Q4 in FY26's seasonal pattern (each quarter +12.0% YoY), EBITDA margin 13.3% (initiation: Q2 cost pressure
// offset by mix and cost cuts, i.e. ~Q1's level, with price increases lifting H2), other income = FY27E/4, interest
// Rs21 cr and depreciation FY27E/4, tax 25%. Quarterly EPS on 20.01 cr shares (Screener: Rs1,861 cr / Rs93.0).
const QS = 20.01, Q26 = [12218, 12487, 12978];
const est = { rev: Q26[0] * (55313 - 13126) / Q26.reduce((a, b) => a + b, 0) };
est.ebitda = est.rev * 0.133; est.pat = (est.ebitda + 1173 / 4 - 21 - 911 / 4) * 0.75; est.eps = est.pat / QS;
const ONEOFF = 397; // gain on the equity consolidation of an associate after its QIP/private placement (CFO), in Screener other income
const act = { vol: 18.68, rev: 14970, ebitda: 1997, oi: 619, pat: 1861, eps: 93.0, sapat: 1456, sarev: 14687 };
act.adj = act.pat - ONEOFF;
const q1 = { vol: 16.77, rev: 13126, ebitda: 1702, oi: 460, pat: 1418, eps: 70.59, sapat: 2911 - 1456, sarev: 27686 - 14687 };
const y1 = { vol: 16.91, rev: 12218, ebitda: 1766, oi: 240, pat: 1321, eps: 65.42, sapat: 1392, sarev: 12126 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Volume (lakh units)', a: act.vol, e: null, c: null, y: y1.vol, q: q1.vol, f: 'n2' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: y1.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: y1.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(y1), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: 1173 / 4, c: null, y: y1.oi, q: q1.oi, f: 'n0' },
    { k: 'PAT, reported (₹ cr)', a: act.pat, e: null, c: null, y: y1.pat, q: q1.pat, f: 'n0' },
    { k: 'PAT ex one-off (₹ cr)', a: act.adj, e: est.pat, c: null, y: y1.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS ex one-off (₹)', a: act.adj / QS, e: est.eps, c: null, y: y1.eps, q: q1.eps, f: 'n2' },
    { k: 'Standalone revenue (₹ cr)', a: act.sarev, e: null, c: null, y: y1.sarev, q: q1.sarev, f: 'n0' },
    { k: 'Standalone PAT (₹ cr)', a: act.sapat, e: null, c: null, y: y1.sapat, q: q1.sapat, f: 'n0' },
  ],
  note: `Consolidated unless stated. GAM est. = the path implied by the initiation: FY27E revenue less Q1 spread over Q2-Q4 in FY26's seasonal pattern (+12% YoY), EBITDA margin 13.3%, other income at a quarter of FY27E, 25% tax; EPS on 20.01 cr shares. Q2 other income and reported PAT include a ₹${ONEOFF} cr one-time gain on the equity consolidation of an associate after its QIP; "ex one-off" removes it (our forecasts also exclude associates). No published consensus table found by the update date: Jefferies said standalone PAT missed its estimate by 4% (lower treasury income); JP Morgan said revenue and EBITDA beat its estimates.`,
  src: [SRC.scr, SRC.ppt, SRC.call, SRC.ux],
};

const ops = {
  verticals: [
    ['Motorcycles (dispatches)', 9.6, 6.5], ['Scooters, ICE + EV (dispatches)', 24.4, 47.3], ['Domestic 100cc motorcycles', 12.4, 10.1],
    ['Domestic 125cc motorcycles', 1.2, 1.2], ['VIDA retail', 13.8, 74.0], ['Parts, accessories & merchandise revenue', 14.9, 26.6],
  ],
  geos: [['Domestic (dispatches)', 13.5, 12.9], ['Exports (dispatches)', -19.8, -24.1], ['Global business retail', null, 19.0], ['Total dispatches', 11.4, 10.5]],
  kpis: [
    ['Standalone EBITDA margin (%)', '13.4', '13.3', 'Gross margin −30 bp QoQ (material inflation ~1% QoQ); discretionary spend cut'],
    ['EV EBITDA drag (₹ cr)', '168', '232', '~220 bp of company margin; VIDA gross-margin positive for the first time'],
    ['EV revenue (₹ cr)', '~1,000', '660', 'PLI ₹63 cr on ~70% of the range; ~100% certified from Oct-26'],
    ['VIDA VAHAN share (%)', '11.0 (H1)', '9.3 (H1FY26)', 'Oct-26 month-to-date 13.5-14%; capacity 30k/month, 45k by Q4, 80k+ by Q2FY28'],
    ['Market share, H1 (%)', '100cc 85.0; 125cc 17.7', '+3.9 / +2.4 pt YoY', 'ICE scooters 7.1% (+1.6 pt); premium 1.9% (−0.3 pt); exports 6.0% (−1.3 pt)'],
    ['Domestic ICE scooters (000)', '153', '113 (Q2FY26)', '+35% YoY; capacity doubled to ~80k/month'],
    ['Cash from operations (₹ cr, standalone)', '2,159', '', 'Nearly double the year-ago quarter'],
    ['Capex (₹ cr)', '~600 (H1)', '', 'FY27 guidance ₹1,500 cr reaffirmed; capacity 9.2 m units by Mar-27'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Vivek Anand, CFO', 'Looking ahead to quarter 3 financial year \'27, due to extended West Asia conflict and sustained commodity price inflation, we expect input cost inflation pressure to persist ... we expect margins in quarter 3 to remain stable.', 'call'],
  ['Vivek Anand, CFO', 'We expect to achieve our target range in the next few quarters as commodity cycle stabilizes and raw material inflation returns to normalized levels.', 'call'],
  ['Harshavardhan Chitale, CEO', 'As we see today and our planning for the H2, we are looking at still mid to high single digit in H2. Even ICE will be in growth with low single digit and EV will then take it to high single digits for the industry.', 'call'],
  ['Harshavardhan Chitale, CEO', 'Our expectation is to double-digit growth back in Q3 and Q4 [in exports] ... that operation is back to normal there.', 'call'],
  ['Harshavardhan Chitale, CEO', 'Clearly, we are focused on growth and market share expansion. So we are not going to compromise or cut down on investments needed for driving growth.', 'call'],
  ['Vivek Anand, CFO', 'Starting quarter 3, you will see almost 13% of our revenue [in EV] translating into PLI benefit.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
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
    ['Volume growth (%)', [8.59, 5.228, 4.526], AS.volume.growth],
    ['Revenue per unit growth (%)', [7.438, 4.371, 4.268], AS.revPerUnitGrowth],
    ['EBITDA margin (%)', [13.7, 14.4, 14.7], AS.ebitdaMargin],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const core = AS.stakes.coreMultiple.base, stakePS = (pe.mult - core) * pe.metric;
const upside = V.upside;
const out = {
  symbol: 'HEROMOTOCO', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price: M.price.last, priceDate: M.price.lastDate,
  rating: upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Volumes and mix beat, margin holds at 13.3% under commodity pressure; BUY retained, target up to ₹' + n0(V.tp),
  verdict: `A beat on revenue and EBITDA (each ~9-10% above our path), in line on margin, ~5% ahead on profit before the one-off. We raise FY27-29E revenue 2-3%, trim margins 0-30 bp and lift EPS 0-2%; with Ather marked to market the target rises ${r1((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}. At ₹${n0(M.price.last)} (−4% on the day) the stock offers ${Math.round(upside)}% upside: BUY.`,
  takeaways: [
    `Consolidated revenue ₹${n0(act.rev)} cr (+23% YoY, +14% QoQ) on dispatches of 18.68 lakh (+10.5%): scooters (ICE + EV) +47%, 100cc +10%, parts +27%, and ~5% from mix plus pricing. Exports fell 24% (earthquake in Colombia, fuel-price shock in Bangladesh) though retail grew 19%.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin 13.3% (our 13.3%, Q1 13.0%): gross margin −30 bp QoQ on ~1% material inflation, offset by discretionary cuts and a smaller EV drag (₹168 cr vs ₹232 cr; VIDA gross-margin positive, PLI ₹63 cr).`,
    `Reported PAT ₹${n0(act.pat)} cr (+41%) includes a ₹${ONEOFF} cr one-time gain on an associate's QIP; before it ₹${n0(act.adj)} cr, ~5% above our path. Standalone PAT ₹1,456 cr (+5%) missed Jefferies by 4% on lower treasury income: the stock fell 4.1% on 29-Oct.`,
    'What changed: H1 volumes (+16%) are running well ahead of our initiation path, and management guides H2 industry growth of mid-to-high single digits with Hero adding EV capacity; but commodity pressure lasts longer (Q3 margin "stable", 14-16% corridor "in the next few quarters"). Volume up, margin down 30 bp in FY27E and 20 bp in FY28E; core 15x P/E unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the initiation thesis that Hero is winning in the growth pockets: ICE scooter share +1.6 pt to 7.1%, VIDA at 11% (13.5-14% in October as capacity arrived), 125cc share +2.4 pt, and the core 100cc franchise still growing ~10% with 85% share. Rural demand "as good, if not better" than urban despite the weak monsoon, which was our main bear-case worry for H2.',
    `Volumes: H1 dispatches are 35.45 lakh (+15.9%); we assumed only +3.5% for September-March. We now model H2 +6% (exports back to growth, VIDA 30k→45k/month, the GST-surge base in Q3-Q4), taking FY27E volume growth to 10.7% (was 8.6%) and revenue to ₹${n0(F.sales[0])} cr (+19%). FY28-29 growth rates are unchanged, so the higher base carries through (+2.3-2.4%).`,
    `Margins: commodity inflation (steel, aluminium, rubber, freight, plus rupee weakness) has now hit two quarters, and management only promises a stable Q3. We cut the FY27E EBITDA margin to 13.4% (H2 ~13.6%, helped by full PLI on VIDA from Q3) and FY28E to 14.2%, keeping FY29E at 14.7%. Net, EPS rises ${r1((ne[0] / oe[0] - 1) * 100)}% / ${r1((ne[1] / oe[1] - 1) * 100)}% / ${r1((ne[2] / oe[2] - 1) * 100)}% for FY27-29E.`,
  ],
  valuation: {
    rows: [
      ['P/E + stakes (primary)', `${core}x core Sep-28E EPS ₹${r1(pe.metric)} + stakes ₹${n0(stakePS)}/share (composite ${r1(pe.mult)}x)`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 15x core Sep-28E EPS (before associates; own forward-P/E median since 2021 after the sector de-rating) plus the Ather, Hero FinCorp and other stakes. Ather is marked to its 29-Oct close of ₹1,663 (₹1,425 at initiation; 20% holding discount), worth ~₹${n0(stakePS)} a share in all (was ~₹870); EPS adds the rest. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(upside)}% above the 29-Oct close of ₹${n0(M.price.last)}; the stock fell 4.1% from ₹5,323 on 28-Oct. ICICI Securities (Buy, ₹6,000) is the post-results broker target we found; ours is higher mainly because we mark Ather at market.`,
    scen: [['Bear', SC.bear.tp, '12.5x core: monsoon and post-GST hangover stall commuter bikes, margin stuck ~13%; Ather at a 30% discount'], ['Base', V.tp, '15x core Sep-28E + stakes'], ['Bull', SC.bull.tp, '18x core: scooters, VIDA and premium keep gaining share, exports recover, margin ~15% by FY28']],
  },
  risks: [
    'Commodity costs (steel, aluminium, rubber) and rupee weakness stay high beyond Q3: each 1% of material inflation is ~70 bp of gross margin.',
    'Demand: the GST-surge base in Q3-Q4 and drought pockets in the South and Maharashtra; H2 retail may lag the festive run-rate.',
    'Competition in scooters and EVs (TVS, Bajaj, Honda, Ather, Ola) and possible PLI/subsidy changes for VIDA.',
    'Exports concentrated in Colombia and Bangladesh (~50% between them): another shock in either hits volumes.',
    'Stake values: Ather\'s share price is volatile (+17% in October) and moves the target by ~₹85 a share for each 10% move; Hero FinCorp\'s IPO timing.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the 28-Oct-2026 results and presentation, the earnings call on the morning of 29-Oct-2026, results-day news, and the 29-Oct closing prices of Hero and Ather (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`HEROMOTOCO Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.adj}`);

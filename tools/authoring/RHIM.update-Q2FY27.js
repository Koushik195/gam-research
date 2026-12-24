// RHIM (RHI Magnesita India) Q2FY27 results update (dated 16-Nov-2026, the trading day after the 13-Nov-2026
// results; the earnings call was held on Saturday 14-Nov-2026). Writes data/raw/RHIM/research/updates/Q2FY27.json,
// read by public/update.html. New estimates, target and scenarios come from data/models/RHIM.json; old estimates
// are the initiation's, from history.json. Usage: node src/model.js RHIM && node tools/authoring/RHIM.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'RHIM', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'RHIM.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-16';
if (M.meta.asOf !== DATE) throw new Error(`RHIM model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 16-Nov-2026 close).
const SRC = {
  call: { t: 'RHI Magnesita India Q2FY27 earnings call, 14-Nov-2026 (transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=8dda50e8-4fe1-4c1d-a1fa-19223eb8c62b.pdf' },
  ppt: { t: 'RHI Magnesita India Q2FY27 investor presentation, filed 13-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=d6b55941-7ca0-4554-bfc5-367a7430997a.pdf' },
  eb: { t: 'Equitybulls, "RHIM India\'s Q2 FY27 PAT surges 62% YoY" (results day)', url: 'https://www.equitybulls.com/news/378916/rhim-india-s-q2-fy27-pat-surges-62-yoy-reflecting-strong-profitability-momentum' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit, excluding other income) and daily closes', url: 'https://www.screener.in/company/RHIM/consolidated/' },
};

// GAM's implied Q2 estimate = the path stated in the initiation (assumptions businessLines._volumeWhy / _marginWhy):
// nine-month FY27 shipments +6.5% YoY, i.e. Q2 = 141 kt x 1.065; realisation for Q2-Q4 = (FY27E revenue Rs4,467 cr
// less Q1 Rs1,014 cr) / (541.5 - 122 kt) = Rs82,300/t; EBITDA margin for Q2-Q4 = (Rs567 - 138 cr) / (Rs4,467 - 1,014 cr)
// = 12.4%; other income, interest and depreciation = (FY27E less Q1) / 3; tax 26.2%.
const est = { vol: 141 * 1.065, real: (4467.4 - 1014) * 1e4 / (541.5 - 122) };
est.rev = est.vol * est.real / 1e4; est.ebitda = est.rev * (567 - 138) / (4467 - 1014);
est.pat = (est.ebitda + (34 - 9.3) / 3 - (36 - 10) / 3 - (202 - 50) / 3) * (1 - 0.262); est.eps = est.pat / sh;
const act = { rev: 1030, vol: 118, real: 87245, ebitda: 136, ebitdaCo: 144, pat: 62, eps: 3.01 };
const q1 = { rev: 1014, vol: 122, real: 83175, ebitda: 138, ebitdaCo: 147, pat: 65, eps: 3.13 };
const ly = { rev: 1035, vol: 141, real: 73237, ebitda: 109, ebitdaCo: 111, pat: 38, eps: 1.86 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Shipments (kt)', a: act.vol, e: est.vol, c: null, y: ly.vol, q: q1.vol, f: 'n0' },
    { k: 'Realisation (₹/t)', a: act.real, e: est.real, c: null, y: ly.real, q: q1.real, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0', note: 'Excludes other income; company "operating EBITDA" ₹144 cr' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: shipments ${r1(est.vol)} kt (nine months +6.5% YoY), ₹${n0(est.real)}/t, EBITDA margin 12.4%, tax 26.2%. EBITDA on our basis excludes other income (₹8 cr); the company's 14.0% "operating EBITDA" margin includes it. No pre-results consensus was found for this small cap.`,
  src: [SRC.ppt, SRC.scr, SRC.eb],
};

const pc = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [
    ['Shipments (118 kt)', pc(118, 122), pc(118, 141)],
    ['Realisation (₹87,245/t)', pc(87245, 83175), pc(87245, 73237)],
    ['Revenue (₹1,030 cr)', pc(1030, 1014), pc(1030, 1035)],
    ['EBITDA, our basis (₹136 cr)', pc(136, 138), pc(136, 109)],
  ],
  geos: [
    ['Material cost (₹598 cr)', pc(598, 590), pc(598, 649)],
    ['Employee cost (₹107 cr)', pc(107, 102), pc(107, 90)],
    ['Other expenses (₹188 cr)', pc(188, 186), pc(188, 186)],
    ['PAT (₹62 cr)', pc(62, 65), pc(62, 38)],
  ],
  kpis: [
    ['Table headers', 'QoQ / YoY, % in ₹', '', 'RHIM reports one segment; the two tables show volume, price and cost lines (₹ growth, not constant currency)'],
    ['Material cost, % of revenue', '58.1', '58.2', 'Q2FY26 62.7%: mix (flow control sold in pieces) masks higher raw-material prices'],
    ['Company EBITDA margin (%)', '14.0', '14.5', 'Incl. other income; +332 bp YoY; above the 13% guidance'],
    ['Working-capital intensity (%)', '38', '36', 'Inventory ₹1,189 cr (Jun-26: ₹1,164 cr): dearer raw material, silica build for the coke-oven order'],
    ['Operating cash flow (₹ cr)', '18', '81', 'H1 ₹99 cr against H1 EBITDA ₹291 cr (company basis)'],
    ['Net cash (₹ cr)', '136', '140', 'Cash ₹456 cr; net cash / trailing EBITDA 0.25x'],
    ['Capex, H1 (₹ cr)', '~34', '', 'FY27 guidance was ₹150 cr'],
    ['New business', '1 4PRO contract, 2 steel customers', '', 'Largest-ever coke-oven order after quarter-end; Chiraipani quartzite mine (40,000 t/yr) started'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Azim Syed, CFO', 'The ability to sustain margins in a lower volume environment demonstrates the strength of our value over volume strategy and disciplined execution across the organization.', 'call'],
  ['Azim Syed, CFO', 'This time, we chose not to participate in some of the opportunities purely because we believe that that was not value-accretive for our business. So this is where you see a very big gap in year-on-year and half-yearly performance.', 'call'],
  ['Pankaj Malhan, MD & CEO', 'Subsequent to the quarter end, we received our largest coke oven order in our history to cover our silica production lines for the next 18 months.', 'call'],
  ['Pankaj Malhan, MD & CEO', 'Structurally, this should be able to give us close to 3%-3.5% delta in terms of EBITDA going forward for the entire year.', 'call'],
  ['Azim Syed, CFO', 'Even from last month to this month, we see a sharp increase in the DBM and FM prices. Bauxite, we saw two months back.', 'call'],
  ['Azim Syed, CFO', 'For FY 28 at least, we still remain committed, we still confirm our guidance of around 7% or outgrowing the market growth in volumes, and we still stand at 13% EBITDA.', 'call'],
  ['Pankaj Malhan, MD & CEO', 'This capacity overhang will continue to be there for a while before India starts absorbing that capacity overhang in the refractory industry.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const BL = A.businessLines, yrs = F.years;
const volG = [0, 1, 2].map(i => r1((BL[yrs[i]].volumeKt / (i ? BL[yrs[i - 1]].volumeKt : BL.FY26.volumeKt) - 1) * 100));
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
    ['Shipment growth (%)', [3.5, 7.5, 7], volG],
    ['Realisation (₹ \'000/t)', [82.5, 83.7, 85.0], yrs.map(y => BL[y].realisation / 1000)],
    ['EBITDA margin (%)', [12.7, 13.2, 13.6], A.ebitdaMargin],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const epsChg = ne.map((v, i) => Math.round((v / oe[i] - 1) * 100));
const out = {
  symbol: 'RHIM', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-13', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Value over volume: margin beats, shipments fall 16%. Estimates cut 5-7%, BUY retained',
  verdict: `A miss on volume, a beat on margin: revenue 17% and PAT 18% below our path, EBITDA margin 13.2% against our 12.4%. We cut FY27-29E EPS by ${-epsChg[0]}-${-Math.min(...epsChg)}% and the target by ${Math.round((1 - V.tp / prev.tp) * 100)}% to ₹${n0(V.tp)}; after a 10% fall to ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (−0.5% YoY, +1.6% QoQ) against our ₹${n0(est.rev)} cr: shipments fell 16% YoY to 118 kt as RHIM walked away from low-margin steel and cement tenders, while realisation rose 19% to ₹87,245/t on a richer flow-control mix.`,
    `EBITDA ₹${n0(act.ebitda)} cr (+25% YoY) at a 13.2% margin (company basis 14.0%, +332 bp YoY), ~80 bp above our path; material cost fell to 58.1% of revenue despite sharp rises in DBM, fused magnesia and bauxite. PAT ₹${act.pat} cr (+63% YoY) was 18% below our ₹${n0(est.pat)} cr on the volume shortfall.`,
    'Support for H2: the largest coke-oven order in the company\'s history (silica line booked for 18 months+), project orders in H2, a new 4PRO contract and two new steel customers, and the first captive quartzite mine (management: 3-3.5% EBITDA uplift once fully captive by FY28).',
    `What changed: the 7-9% FY27 volume guide is effectively withdrawn; we now model FY27E shipments −5% (was +3.5%) at a higher realisation, and lift margins 10-30 bp. FY27-29E revenue falls 5-6%; the 46x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the margin half of our thesis and dents the volume half. Margins held at 13-14% (company basis) for a second quarter despite input inflation, helped by flow control share gains at integrated steel plants and price discipline. But revenue has now sat at ~₹1,000 cr for six quarters while the industry grew, and management chose to cede commodity tonnage (notably cement in its strongest season) rather than chase price. That is the right call for returns, but it means growth now depends on coke-oven, DRI/pellet and project orders arriving on time.',
    `We cut FY27E shipments to 495 kt (H1 240 kt, H2 +1% YoY on the coke-oven order and projects) and raise realisation to ₹85,300/t (+11%), so FY27E revenue is ₹${n0(F.sales[0])} cr (+5%, was +11%). FY28-29E volume grows 7% a year (management's FY28 commitment) from the lower base. EBITDA margin rises to 13.0% / 13.4% / 13.7% (was 12.7% / 13.2% / 13.6%): H2 absorbs dearer magnesia and bauxite, then captive quartzite and MINPRO recycling help. Capex FY27E cut to ₹100 cr (H1 ~₹34 cr).`,
    'Watch working capital: intensity rose to 38% (inventory build for silica and dearer raw material) and Q2 operating cash flow was only ₹18 cr. A CFO change (Abhishek Bajaj succeeds Azim Syed) follows the appointment of a new MD (Pankaj Malhan) in 2026; strategy looks unchanged.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (46x P/E on Sep-28E EPS, derived at initiation from RHIM's own forward-P/E history and the peers' de-rating): the quarter changes earnings, not the valuation evidence. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 16-Nov-2026 close of ₹${n0(M.price.last)}. The stock fell 9.6% on 16-Nov (from ₹365.10 on 13-Nov), a 52-week low. Our DCF (₹${n0(dcf.value)}) sits far below the target: the P/E call assumes the market re-rates margin delivery.`,
    scen: [['Bear', SC.bear.tp, `${pe.multiples?.bear ?? A.valuation.blend.methods[0].multiple.bear}x: commodity tonnage keeps shrinking, margins back to ~11%`], ['Base', V.tp, '46x Sep-28E'], ['Bull', SC.bull.tp, '50x: coke-oven/DRI orders restore 7-10% volume growth, margin 15%+']],
  },
  risks: [
    'Volume: further share loss in commodity steel and cement tenders as rivals fill new capacity; growth relies on lumpy coke-oven and project orders.',
    'Raw material: DBM, fused magnesia and bauxite prices rising sharply (CFO); a mix shift may not keep absorbing it.',
    'Working capital: 38% intensity and weak Q2 cash conversion; inventory could be written down if orders slip.',
    'Valuation: the target relies on a 46x P/E well above the street\'s 28-32x and our DCF; a de-rating would cut it sharply.',
    'Management transition (new MD and CFO in 2026); related-party pricing with the RHI Magnesita parent.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Nov-2026: the 13-Nov-2026 results and investor presentation, the 14-Nov-2026 earnings call, results-day news, and the 16-Nov closing price (Screener.in daily series). No pre-results consensus or post-results broker target was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`RHIM Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} EPS ${est.eps.toFixed(2)}; EPS chg ${epsChg}`);

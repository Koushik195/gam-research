// PI Industries Q2FY27 results update (dated 5-Nov-2026: results after market on 4-Nov-2026, earnings call
// 5-Nov-2026 12:00 IST, so the 5-Nov close prices both). Writes data/raw/PIIND/research/updates/Q2FY27.json, read
// by public/update.html. New estimates, target and scenarios come from data/models/PIIND.json; old estimates are the
// initiation's (history.json). Usage: node src/model.js PIIND && node tools/authoring/PIIND.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PIIND', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PIIND.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`PIIND model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 5-Nov-2026).
const SRC = {
  ppt: { t: 'PI Industries Q2FY27 investor presentation, filed with BSE/NSE 4-Nov-2026 22:29 IST', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/d1b2efc0-65ef-4331-94b0-651af8d6c597.pdf' },
  call: { t: 'PI Industries Q2FY27 earnings call, 5-Nov-2026 12:00 IST (audio filed 5-Nov; transcript filed with BSE/NSE later)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/484ab886-ee3e-47e4-b37f-df779a55297b.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income) and daily closes (4-Nov ₹2,187; 5-Nov ₹1,770)', url: 'https://www.screener.in/company/PIIND/consolidated/' },
};

// Q2FY27 actual, our implied Q2 estimate. GAM's Q2 estimate is the path stated in the initiation
// (assumptions segments _why/_marginWhy): CSM exports Q2 −8% YoY; domestic +4% and pharma +10% (the FY27 rates)
// on Q2FY26; agro EBITDA margin 26.5% on CSM + domestic, pharma −45%, plus ₹7.5 cr (a quarter of the ₹30 cr
// reconciling item); PAT after a quarter of FY27E depreciation (₹440 cr), other income (₹256 cr), interest (₹25 cr), 24% tax.
const q2fy26 = { csm: 1410.5, dom: 398.4, ph: 63.4, rev: 1872.3, ebitda: 541.3, pat: 409.3, eps: 26.98, gm: 57.3 };
const q1 = { csm: 1300.0, dom: 348.1, ph: 54.2, rev: 1702.3, ebitda: 367.4, pat: 244.2, eps: 16.1, gm: 56.7 };
const est = { csm: q2fy26.csm * 0.92, dom: q2fy26.dom * 1.04, ph: q2fy26.ph * 1.10 };
est.rev = est.csm + est.dom + est.ph;
est.ebitda = (est.csm + est.dom) * 0.265 + est.ph * -0.45 + 7.5;
est.pat = (est.ebitda - 440 / 4 + 256 / 4 - 25 / 4) * 0.76; est.eps = est.pat / sh;
// Actual: presentation (exports ₹1,227.7 cr incl. pharma ₹75.9 cr; domestic ₹474.1 cr); EBITDA/PAT/EPS on Screener.
const act = { dom: 474.1, ph: 75.9, rev: 1702, ebitda: 233, pat: 122, eps: 8.05, gm: 49 };
act.csm = 1227.7 - act.ph;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Agchem exports, CSM (₹ cr)', a: act.csm, e: est.csm, c: null, y: q2fy26.csm, q: q1.csm, f: 'n0', note: 'Exports less pharma' },
    { k: 'Domestic agri-brands (₹ cr)', a: act.dom, e: est.dom, c: null, y: q2fy26.dom, q: q1.dom, f: 'n0' },
    { k: 'Pharma (₹ cr)', a: act.ph, e: est.ph, c: null, y: q2fy26.ph, q: q1.ph, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Gross margin (%)', a: act.gm, e: null, c: null, y: q2fy26.gm, q: q1.gm, f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: CSM −8% YoY, domestic +4%, pharma +10%; agro EBITDA margin 26.5%, pharma −45%; PAT after a quarter of FY27E depreciation, other income and interest, 24% tax. EBITDA on Screener's basis (company-reported ₹236 cr, 13.9%). No pre-results consensus found in our sources by 5-Nov. Tax rate 34% in Q2 (24% in Q1).`,
  src: [SRC.ppt, SRC.scr],
};

const pc = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [
    ['Agchem exports (CSM)', pc(act.csm, q1.csm), pc(act.csm, q2fy26.csm)],
    ['Domestic agri-brands', pc(act.dom, q1.dom), pc(act.dom, q2fy26.dom)],
    ['Pharma (PI Health Sciences)', pc(act.ph, q1.ph), pc(act.ph, q2fy26.ph)],
    ['Consolidated revenue', pc(act.rev, q1.rev), pc(act.rev, q2fy26.rev)],
  ],
  geos: [
    ['Consolidated EBITDA', pc(act.ebitda, q1.ebitda), pc(act.ebitda, q2fy26.ebitda)],
    ['PAT', pc(act.pat, q1.pat), pc(act.pat, q2fy26.pat)],
    ['Domestic biologicals', null, 45],
    ['Global biologicals (~₹60 cr)', null, 250],
  ],
  kpis: [
    ['Growth columns above', 'QoQ / YoY', '', 'Growth in ₹ (not constant currency); business lines per the presentation; exports split per the call'],
    ['CSM export volume / price (YoY)', '−3-4% / −13-14%', '−8% / lower', 'Price cuts to hold volume as pyroxasulfone goes generic; input costs not passed on'],
    ['Gross margin (%)', '49', '57', 'Input costs +5%, pricing; guidance 48-49% for 2-3 quarters (was 52-53%)'],
    ['Overheads (₹ cr)', '609', '598', '+₹70 cr YoY: new businesses (6%), R&D (2%), energy (3%)'],
    ['New molecules, share of exports (%)', '16-18', '16-18', '3 new CSM molecules commercialised in Q2'],
    ['CSM order book (US$ bn)', '~1.25', '~1.2', 'Contract value; prices can be renegotiated'],
    ['Pharma PBT (₹ cr)', '(63)', '(62)', 'H1 (125) on ₹130 cr revenue; breakeven target ₹500-600 cr in 2-3 years'],
    ['Net working capital', '−18 days', '', '₹298 cr released; operating cash flow ₹910 cr vs ₹230 cr a year earlier (call)'],
    ['Net cash (₹ cr)', '~3,600', '3,794 (Jun-26)', 'Cash and investments ₹3,748 cr at Sep-26'],
    ['FY27 revenue guidance', 'Flattish', 'Lower single digit', 'Was high single / low double digit in May-2026'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Mayank Singhal, Vice Chairperson & MD', 'This has been a difficult quarter in a difficult year for the industry. The global crop protection cycle is at low points, and we are feeling like everyone in the business.', 'call'],
  ['Mayank Singhal, Vice Chairperson & MD', 'Considering the global market situation, we took pragmatic pricing decisions in order to compete for a higher volume that comes with genericization.', 'call'],
  ['Mayank Singhal, Vice Chairperson & MD', 'I see pressure in the next couple of quarters but I think by the end of the next financial year, I am already seeing certain green shoots with certain volume pickup in demand which we are seeing from our partners.', 'call'],
  ['Mayank Singhal, Vice Chairperson & MD', '49% is what I am seeing the 2-3 quarters in this today. I believe that keeping that and trying to improve that should be our objective.', 'call'],
  ['Mayank Singhal, Vice Chairperson & MD', 'We have said we look at a flattish approach given the external dynamics ... we are still trying to see that we are around the flattish area.', 'call'],
  ['Sanjay Agarwal, Group CFO', 'The moderation in gross margins was primarily driven by higher input costs by 5% and pricing pressure due to El Nino and genericization. These are cyclical input cost headwinds rather than structural issues.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const epsChg = i => Math.round((ne[i] / oe[i] - 1) * 100);
const seg = k => M.forecast.F.seg?.[k];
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
    ['CSM export growth (%)', [-2, 5, 8], [-8, 4, 8]],
    ['Domestic growth (%)', [4, 10, 10], [10, 10, 10]],
    ['Pharma growth (%)', [10, 25, 25], [6, 25, 25]],
    ['Agro EBITDA margin (%)', [26.5, 27, 27.5], [20, 21.5, 23]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const out = {
  symbol: 'PIIND', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Export price cuts take the margin to 14%; we cut EPS by 24-36% and the target to ₹' + n0(V.tp) + '. SELL retained',
  verdict: `A heavy miss: PAT ₹${n0(act.pat)} cr against our ₹${n0(est.pat)} cr, as exports fell 18% and gross margin lost 8 points. We cut FY27E EPS by ${Math.abs(epsChg(0))}% and FY28-29E by ${Math.abs(epsChg(2))}-${Math.abs(epsChg(1))}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). Even after the 19% fall to ₹${n0(M.price.last)}, the stock is ${Math.abs(Math.round(V.upside))}% above our target: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (−9% YoY, flat QoQ), 4% below our path; the mix was the problem. Agchem exports ₹${n0(act.csm)} cr, −18% YoY (our −8%): volume only −3-4%, price and cost −13-14% as PI cut prices across the portfolio to hold share while pyroxasulfone goes generic. Domestic +19% (biologicals +45%) and pharma +20% beat.`,
    `Gross margin 49% (57% a year ago): ~5 pts from input costs PI could not pass on, the rest price. With overheads up ₹70 cr (global biologicals, pharma, R&D, energy), EBITDA fell 57% to ₹${n0(act.ebitda)} cr, a 13.7% margin (our ${r1(mg(est))}%). PAT ₹${n0(act.pat)} cr (−70%), also hit by a 34% tax rate.`,
    'Guidance cut for the second time in two quarters: FY27 revenue now "flattish" (lower single digit in August, high single / low double digit in May); gross margin 48-49% for "2-3 quarters"; export green shoots only "by the end of the next financial year". Pioxazon, PI\'s first own molecule, launches in India this month.',
    `What changed: agro EBITDA margin cut to 20% / 21.5% / 23% for FY27-29E (was 26.5-27.5%); CSM −8% in FY27E (was −2%), domestic raised to +10%. EPS falls ${Math.abs(epsChg(0))}% / ${Math.abs(epsChg(1))}% / ${Math.abs(epsChg(2))}%. We keep 26x Sep-28E P/E; target ₹${n0(V.tp)}, SELL.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation\'s SELL rested on the export book shrinking as pyroxasulfone goes off patent and on margins that were too high to last. Q2 confirmed both, faster than we modelled: PI chose to defend volume (−3-4%) by cutting prices (−13-14%), and the cuts reach beyond the generic molecule to the whole portfolio, patented products included (MD, on the call). Rising input costs could not be passed on, so the gross margin fell from 57% to 49%, and management now plans on that level for 2-3 quarters.',
    `We now model an agro EBITDA margin of 20% in FY27E (H1 ~22%, H2 ~18-19%), recovering to 21.5% and 23% in FY28-29E as input costs ease and start-up losses in global biologicals (US$10 m+ in FY27) flatten over 2-3 years. That is still well below the 26-29% PI earned in FY24-26: we think part of that was the patent rent that is now ending. Group EBITDA margin: ${r1(F.ebitda[0] / F.sales[0] * 100)}% / ${r1(F.ebitda[1] / F.sales[1] * 100)}% / ${r1(F.ebitda[2] / F.sales[2] * 100)}%.`,
    `Revenue: exports fall 8% in FY27E (H2 +2% on a very weak H2FY26 base), +4% in FY28E and +8% in FY29E as new molecules (16-18% of exports) and the US$1.25 bn order book convert. The domestic franchise is the bright spot (+10% a year, Pioxazon and biologicals) but is only ~22% of revenue. FY27E revenue ₹${n0(F.sales[0])} cr (−4%) sits a little below the "flattish" guidance, which has been cut twice already.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (26x Sep-28E EPS: PI's 35x median forward P/E since 2021, cut for the crop-protection de-rating and for slower growth, set at initiation). The quarter cuts the earnings; it does not argue for a higher multiple on them, nor, with earnings near a cyclical low, for a lower one. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 5-Nov-2026 close of ₹${n0(M.price.last)}. The stock fell 19% on 5-Nov from ₹2,187, its lowest since 2020.`,
    scen: [['Bear', SC.bear.tp, '21x: price cuts deepen, recovery slips past FY28, agro margin ~21%'], ['Base', V.tp, '26x Sep-28E'], ['Bull', SC.bull.tp, '32x: input costs ease, exports recover in FY28, agro margin ~24.5%']],
  },
  risks: [
    'Upside: input costs fall or agchem prices firm faster (MD: commodity prices "have firmed up"); gross margin back to 52% adds ~₹200 cr of EBITDA a year.',
    'Upside: export volumes recover earlier than FY28 as channel stocks are back to normal and new molecules scale.',
    'Upside: Pioxazon and the next 2-3 own molecules; an acquisition with the ₹3,600 cr of net cash.',
    'Downside: further price cuts across the export portfolio, or loss of share in pyroxasulfone.',
    'Downside: a weak rabi after the poorest monsoon in a decade; pharma and global biologicals losses persist.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 results and investor presentation (filed with BSE/NSE that evening), the 5-Nov earnings call (12:00 IST) and the 5-Nov closing price (Screener.in daily series). No pre-results consensus found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`PIIND Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${[0, 1, 2].map(epsChg)}`);

// KPRMILL Q2FY27 results update (dated 29-Oct-2026, the trading day after the 28-Oct-2026 board meeting/results).
// Writes data/raw/KPRMILL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/KPRMILL.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js KPRMILL && node tools/authoring/KPRMILL.update-Q2FY27.js && node src/model.js KPRMILL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'KPRMILL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'KPRMILL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`KPRMILL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const px = M.price.last;

// Sources (all public by the 29-Oct-2026 close). KPR Mill held no earnings call for Q2FY27 (none found), so
// commentary is from the filings and the one post-results broker note found.
const SRC = {
  res: { t: 'KPR Mill board meeting outcome and un-audited results for Q2/H1FY27, BSE filing, 28-Oct-2026 (meeting 10:30-11:40 IST)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachLive/6b17dedc-4731-4177-aba2-c5edb2df657d.pdf' },
  ppt: { t: 'KPR Mill investor presentation, Q2/H1FY27, filed with BSE/NSE 29-Oct-2026 (slides 6-13)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/170605f5-0550-4187-bc5b-f32a22d143e6.pdf' },
  ppt1: { t: 'KPR Mill investor presentation, Q1FY27, 10-Aug-2026 (capex programme)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=87def59b-0598-45dc-b9bc-429474e3d354.pdf' },
  pl: { t: 'PL Capital, K.P.R. Mill Q2FY27 Result Update, 29-Oct-2026 (BUY, TP ₹1,289; Q2 estimate used as consensus)', url: 'https://plindia.com/ResReport/KPR-29-10-26-PL.pdf' },
  ao: { t: 'Angel One, results-day news, 28-Oct-2026', url: 'https://www.angelone.in/news/stocks/k-p-r-mill-share-price-in-focus-after-q2-fy27-earnings-results-total-income-up-20-1-yoy' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA before other income) and daily closes (27-Oct ₹1,039.50; 28-Oct ₹1,091.50; 29-Oct ₹1,082.70)', url: 'https://www.screener.in/company/KPRMILL/consolidated/' },
};

// GAM's implied Q2FY27 estimate: the initiation's FY27E (revenue ₹7,161 cr, EBITDA margin 20.0%, D&A ₹242 cr,
// other income ~₹120 cr, interest ₹52 cr, tax 24%) less Q1FY27 actual, with the remaining revenue spread on FY26's
// Q2-Q4 seasonality (Q2 = 1,632 / 4,884 of the three quarters) and the stated ~20.2% margin after Q1.
const q1 = { rev: 1935.52, ebitda: 409.58 - 34.74, pat: 258.54, eps: 7.56, oi: 34.74, dep: 56.49, int: 14.53 };
const rest = 7161 - q1.rev;
const est = { rev: rest * 1632 / (1632 + 1467 + 1785) };
est.ebitda = est.rev * 0.202; est.oi = (120 - q1.oi) / 3; est.dep = (242 - q1.dep) / 3; est.int = (52 - q1.int) / 3;
est.pat = (est.ebitda + est.oi - est.dep - est.int) * 0.76; est.eps = est.pat / sh;
const act = { rev: 1939.74, ebitda: 546.81 - 49.13, pat: 345.00, eps: 10.09, oi: 49.13 };
const yq = { rev: 1632.03, ebitda: 338.16 - 23.93, pat: 218.03, eps: 6.38 };
const con = { rev: 1827.9, ebitda: 365.6, pat: 242.1 }; // PL Capital's Q2FY27E (the only pre-results estimate found)
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: con.rev, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: con.ebitda, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(con), y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: 28.4, y: 23.93, q: q1.oi, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: con.pat, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the path implied by the initiation: FY27E revenue ₹7,161 cr less Q1, spread on FY26's Q2-Q4 seasonality (₹${n0(est.rev)} cr), EBITDA margin ~20.2% after Q1 (as the initiation stated), and the rest of FY27E other income, D&A and interest in three equal parts; tax 24%. Consensus = PL Capital's Q2FY27E (29-Oct-2026); no poll found. EBITDA is before other income (company's ₹546.8 cr includes ₹49.1 cr of other income). Q2 tax rate 28.0% (Q1 23.6%).`,
  src: [SRC.res, SRC.ppt, SRC.scr, SRC.pl],
};

// Product lines: Q2 = H1FY27 (Q2 presentation) less Q1FY27 (Q1 presentation); Q2FY26 = H1FY26 less Q1FY26.
// The page's growth table is headed "QoQ CC / YoY CC" (IT layout): here both columns are plain % change in ₹ or volume.
const seg = { gar: [812, 895, 731], yf: [584, 541, 484], sug: [231, 185, 182], eth: [188, 212, 156], oth: [125, 103, 79] };
const gr = ([a, q, y]) => [r1((a / q - 1) * 100), r1((a / y - 1) * 100)];
const ops = {
  verticals: [['Garments (₹ cr 812)', ...gr(seg.gar)], ['Yarn & fabric (₹ cr 584)', ...gr(seg.yf)], ['Sugar (₹ cr 231)', ...gr(seg.sug)], ['Ethanol (₹ cr 188)', ...gr(seg.eth)], ['Others, balance (₹ cr 125)', ...gr(seg.oth)], ['Revenue from operations', r1((act.rev / q1.rev - 1) * 100), r1((act.rev / yq.rev - 1) * 100)]],
  geos: [['Garments, mn pieces (40.80)', r1((40.80 / 49.50 - 1) * 100), 4.0], ['Yarn & fabric, t (19,035)', r1((19035 / 17539 - 1) * 100), 2.4], ['Sugar, t (51,181)', r1((51181 / 48347 - 1) * 100), 10.2], ['Ethanol, lakh litres (320.3)', r1((320.28 / 323.45 - 1) * 100), 24.9], ['Garment value per piece (₹199)', r1((199 / 181 - 1) * 100), r1((199 / 186 - 1) * 100)], ['Yarn & fabric ₹/kg (307)', r1((306.8 / 308.5 - 1) * 100), r1((306.8 / 260.4 - 1) * 100)]],
  kpis: [
    ['EBITDA margin, before other income (%)', '25.7', '19.4', 'A 16-quarter high; Q2FY26 19.3%'],
    ['Gross margin (%)', '44.4', '40.7', '~490 bp higher YoY: realisations across yarn, garments and sugar (PL Capital)'],
    ['Textiles EBIT margin (%)', '24.9', '', '+606 bp YoY (PL Capital, from segment results)'],
    ['Sugar realisation (₹/kg) / segment EBIT margin', '45.1 / 16.8%', '38.2 / 9.5%', 'Realisation +15% YoY, +18% QoQ'],
    ['Ethanol realisation (₹/litre)', '58.7', '65.5', 'Volume +25% YoY at a lower price'],
    ['Net cash (₹ cr, Sep-26 / Mar-26)', '2,182', '835', 'Inventory down to ₹1,024 cr from ₹1,844 cr; H1 operating cash flow ₹1,449 cr'],
    ['H1FY27 capex (₹ cr)', '77', '', 'Against the ₹1,225 cr programme (Odisha garments Q1FY28, Perundurai Q2FY28)'],
    ['Tax rate (%)', '28.0', '23.6', 'H1 26.2%'],
  ],
  src: [SRC.ppt, SRC.pl, SRC.scr],
};

const quotes = [
  ['PL Capital (broker), results note', 'The EBITDA margin improvement primarily reflects improved realizations with gross margin improving by ~500bps.', 'pl'],
  ['PL Capital (broker), results note', 'While the improvement appears to be driven by realizations prima facie, sustainability of these margins will be a key monitorable going ahead.', 'pl'],
  ['PL Capital (broker), results note', 'The company\'s garment volume growth is constrained by the capacity.', 'pl'],
  ['KPR Mill, investor presentation (capex programme)', 'Total Investment for the above projects is Rs.1,225 Crores ... Expected Turnover from the above projects is around Rs.2,000 Crores ... Entire Capex will be met Through internal accruals.', 'ppt1'],
  ['GAM note', 'KPR Mill held no earnings call for Q2FY27 and its presentation carries no outlook statement; the quotes above are the closest public commentary by 29-Oct-2026.', 'ppt'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build; EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const epsChg = ne.map((v, i) => r1((v / oe[i] - 1) * 100));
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
    ['Garments growth (%)', [1, 13.3, 13.3], [2.8, 13.3, 13.3]],
    ['Yarn & fabric growth (%)', [12, 4, 4], [12.4, 4, 4]],
    ['Sugar growth (%)', [8, 3, 3], [16.5, 3, 3]],
    ['Ethanol growth (%)', [30, 5, 3], [36.6, 3, 3]],
    ['Tax rate (%)', [24, 24, 24], [25.5, 24, 24]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const tpChg = r1((V.tp / prev.tp - 1) * 100);
const out = {
  symbol: 'KPRMILL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price: px, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Realisations lift margin to a 16-quarter high; we take most of it as cyclical. FY27E EPS +14%, target +5%, HOLD',
  verdict: `A large beat: EBITDA ₹${n0(act.ebitda)} cr was ${Math.round((act.ebitda / est.ebitda - 1) * 100)}% above our path and PAT ₹${n0(act.pat)} cr ${Math.round((act.pat / est.pat - 1) * 100)}% above, on price rather than volume. We raise FY27E EPS by ${epsChg[0]}% but FY28-29E by only ${epsChg[2]}-${epsChg[1]}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(px)} the upside is ${r1(V.upside)}%: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+18.9% YoY, flat QoQ), 11% above our ₹${n0(est.rev)} cr and 6% above PL Capital. Growth was realisation-led: yarn and fabric +20.7% on +2.4% volume, garments +11.1% on +4.0% volume (₹199 a piece, +7%), sugar +26.9% (₹45.1/kg), ethanol +20.5% on +25% volume.`,
    `EBITDA margin 25.7% (our ~20.2%, PL 20.0%, Q2FY26 19.3%): gross margin up ~490 bp on wider yarn spreads and sugar prices; textiles EBIT margin 24.9%, sugar 16.8%. PAT ₹${n0(act.pat)} cr (+58% YoY) despite a 28% tax rate.`,
    'Cash jumped: inventory fell ₹820 cr in H1 and net cash rose to ₹2,182 cr (₹835 cr at Mar-2026). Capex was only ₹77 cr in H1; the ₹1,225 cr expansion (Odisha 45 mn pieces, Q1FY28) is still mostly ahead.',
    `What changed: FY27E EBITDA margin to 21.8% (was 20.0%) with H2 at 21.0%; FY28-29E only +20-30 bp, because the quarter is about prices that can reverse and garment volumes are capacity-bound until Odisha. P/E 34x Sep-28E unchanged; the rating stays HOLD.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that KPR Mill is a well-run, cash-rich textile chain priced for steady, not spectacular, growth, with FY27 garment volumes held back by capacity and a weak value per piece. Q2 did not change the volume picture (garments +4%, yarn +2%); it changed prices. Yarn and fabric realisation rose ~18% YoY, garment value per piece recovered to ₹199 (Q1 ₹181), and sugar realisation rose 15%.',
    'We treat most of the margin gain as cyclical. Yarn spreads and sugar prices have reversed before (FY22 margin 25.3% fell to 20.6% in FY23), PL Capital, the only post-results note we found, also expects the realisation gain to "cool down", and Odisha start-up costs arrive in FY28. So FY27E rises sharply (H1 is booked: EBITDA margin 22.5%) while FY28-29E rise only on the higher revenue base and a 20-30 bp margin lift.',
    'Revenue: FY27E ₹7,358 cr (was ₹7,161 cr), built as H1 actual plus H2FY26 × 5-10% by product line; FY28-29E growth rates unchanged except ethanol (5% to 3% on the higher base). Capex of ₹100 cr moves from FY27 to FY28. The jump in net cash raises FY27 other income; the engine picks up the larger cash from FY28 only to the extent working capital stays released, which we treat as a source of upside.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `Method and multiple unchanged: 34x P/E on Sep-28E EPS, set at initiation from KPR Mill's own forward-P/E median since Apr-2021 times the textile peers' de-rating; a month on, nothing is rolled forward. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}, +${tpChg}%), ${r1(V.upside)}% above the 29-Oct-2026 close of ₹${n0(px)}. The stock rose 5.0% on results day (₹1,039.50 to ₹1,091.50) and eased to ₹${n0(px)} on 29-Oct. The only post-results broker target found is PL Capital's ₹1,289 (BUY, SoTP); ours is below it because we do not carry Q2's margin into FY28-29.`,
    scen: [['Bear', SC.bear.tp, '26x: spreads reverse, garment volumes slip, margin ~18-19%'], ['Base', V.tp, '34x Sep-28E'], ['Bull', SC.bull.tp, '38x: Q2 margins largely hold, Odisha fills fast, value per piece keeps rising']],
  },
  risks: [
    'Yarn-cotton spread and sugar prices reverse faster than we assume (Q2 margin was price-led).',
    'Garment demand from Europe/UK and US tariffs; buyers push value per piece back down.',
    'Odisha and the other ₹1,225 cr projects start late or ramp up slowly; start-up costs in FY28.',
    'Sugar and ethanol policy: release quotas, ethanol procurement prices and allocations.',
    'Upside risk: Q2 margins prove sticky, or the ₹2,182 cr net cash is put to use (buyback, faster expansion).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the 28-Oct-2026 results filing, the investor presentation filed on 29-Oct-2026, results-day news, PL Capital\'s 29-Oct-2026 note, and the 29-Oct closing price (Screener.in). KPR Mill held no earnings call for the quarter.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`KPRMILL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${Math.round(act.ebitda)}/${act.pat}; EPS chg ${epsChg.join('/')}`);

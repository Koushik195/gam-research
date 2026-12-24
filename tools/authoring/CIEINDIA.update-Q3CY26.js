// CIE Automotive India Q3CY26 (Jul-Sep 2026) results update, dated 23-Oct-2026: the trading day after the 22-Oct-2026
// results (board meeting 22-Oct; results, presentation and call after market hours). December year-end (PLAYBOOK §7d).
// Writes data/raw/CIEINDIA/research/updates/Q3CY26.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/CIEINDIA.json; old estimates are the initiation's (history.json) and the old build and the
// implied-quarter inputs come from the frozen initiation model (public/frozen/CIEINDIA.json).
// Usage: node src/model.js CIEINDIA && node tools/authoring/CIEINDIA.update-Q3CY26.js && node src/model.js CIEINDIA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CIEINDIA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CIEINDIA.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'CIEINDIA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-23';
if (M.meta.asOf !== DATE) throw new Error(`CIEINDIA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, F0 = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the close on 23-Oct-2026). The call was held on the evening of 22-Oct (transcript filed later).
const SRC = {
  ppt: { t: 'CIE Automotive India Q3 & 9M CY2026 results presentation with the consolidated and standalone results and segment note, filed with BSE/NSE 22-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=8d3ef204-d4ac-4789-b056-5067b6810571.pdf' },
  call: { t: 'CIE Automotive India Q3CY26 results conference call, 22-Oct-2026, evening (hosted by ICICI Securities; transcript filed with BSE/NSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=02561454-5a9b-4bc4-8a3f-707e9b827d39.pdf' },
  acp: { t: 'Autocar Professional, "CIE Automotive India Q3 2026 net profit rises 14 percent to Rs 243.6 crore", 22-Oct-2026', url: 'https://www.autocarpro.in/news/cie-automotive-india-q32026-net-profit-rises-14-percent-to-rs-2436-crore-135404' },
  mosl: { t: 'Motilal Oswal, CIE Automotive India 3QCY26 results update, 22-Oct-2026 (pre-results quarterly estimates; CMP ₹363)', url: 'https://investmentguruindia.com/editorial/uploads/news-pdf/ec264a90_CIEINDIA-20261022-MOFSL-RU-PG012.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA before other income) and price series (23-Oct-2026 close)', url: 'https://www.screener.in/company/CIEINDIA/consolidated/' },
};

// GAM's implied Q3CY26 estimate = the initiation's stated H2 path (assumptions.build at 30-Sep-2026): India segment
// revenue +12% YoY, Europe euro sales -4% at Rs108/EUR vs ~Rs102.5 (x1.054); margins before other income = the H2
// residual of the CY26E build (CY26E less H1 actuals: India EBITDA Rs522.0 cr on Rs3,367.5 cr, Europe Rs269.6 cr on
// Rs1,865.3 cr). Below EBITDA: half of the H2 residual of other income, interest and depreciation (CY26E less H1:
// Screener other income Rs62 cr, interest Rs19 cr, depreciation Rs191 cr), tax 24.5%.
const OB = FZ.research.assumptions.build;
const i26 = OB.base.india * (1 + OB.indiaGrowth[0] / 100), e26 = OB.base.europe * (1 + OB.europeGrowth[0] / 100);
const mI = (i26 * OB.indiaMargin[0] / 100 - 522.0) / (i26 - 3367.5), mE = (e26 * OB.europeMargin[0] / 100 - 269.6) / (e26 - 1865.3);
const est = { ind: 1567.72 * 1.12, eur: 804.24 * 0.96 * 1.054 };
est.rev = est.ind + est.eur; est.ebitda = est.ind * mI + est.eur * mE; est.mI = mI * 100; est.mE = mE * 100;
est.oi = (F0.otherIncome[0] - 62) / 2; est.pbt = est.ebitda + est.oi - (F0.interest[0] - 19) / 2 - (F0.dep[0] - 191) / 2;
est.pat = est.pbt * (1 - 0.245); est.eps = est.pat / sh;
// Actuals (results, Rs crore). EBITDA = revenue less material, employee and other expenses (Screener basis, before other
// income); other income incl. associates and the interest on the German sale receivable (discontinued operations).
// Segment margins before other income = company segment EBITDA (incl. other income) less segment other income.
const act = { rev: 2633.18, ind: 1852.14, eur: 781.28, ebitda: 2633.18 - (1380.55 - 22.61 + 265.54 + 635.78), oi: 43.90 + 0.64 + 1.03, pat: 243.69, eps: 6.43 };
act.mI = (294.0 - 34.4) / act.ind * 100; act.mE = (123.8 - 9.5) / act.eur * 100;
const yq = { rev: 2371.84, ind: 1567.72, eur: 804.24, ebitda: 2371.84 - (1172.04 + 28.90 + 272.50 + 542.73), oi: 19.17 + 0.20 + 1.10, pat: 213.94, eps: 5.64, mI: 15.9, mE: 13.2 };
const q2 = { rev: 2620.55, ind: 1703.98, eur: 916.74, ebitda: 2620.55 - (1363.23 - 68.63 + 313.45 + 622.85), oi: 28.65 + 0.96 + 1.16, pat: 235.62, eps: 6.21, mI: 15.0, mE: 14.6 };
const ms = { rev: 2603.6, ind: 1831.1, eur: 772.5, ebitda: 370.0, pat: 220.0, mI: 14.1, mE: 14.4 }; // MOSL pre-results estimate
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q3CY26A', 'GAM est.', 'Var. vs GAM', 'MOSL est.', 'Var. vs MOSL', 'Q3CY25', 'YoY', 'Q2CY26', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: ms.rev, y: yq.rev, q: q2.rev, f: 'n0' },
    { k: 'India segment revenue (₹ cr)', a: act.ind, e: est.ind, c: ms.ind, y: yq.ind, q: q2.ind, f: 'n0' },
    { k: 'Europe segment revenue (₹ cr)', a: act.eur, e: est.eur, c: ms.eur, y: yq.eur, q: q2.eur, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: ms.ebitda, y: yq.ebitda, q: q2.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(ms), y: mg(yq), q: mg(q2), f: 'pct', bp: true },
    { k: 'India EBITDA margin (%)', a: act.mI, e: est.mI, c: ms.mI, y: yq.mI, q: q2.mI, f: 'pct', bp: true },
    { k: 'Europe EBITDA margin (%)', a: act.mE, e: est.mE, c: ms.mE, y: yq.mE, q: q2.mE, f: 'pct', bp: true },
    { k: 'Other income incl. associates (₹ cr)', a: act.oi, e: est.oi, c: null, y: yq.oi, q: q2.oi, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: ms.pat, y: yq.pat, q: q2.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q2.eps, f: 'n2' },
  ],
  note: `EBITDA and margins before other income (Screener basis); the company's own EBITDA adds other income (₹418 cr, 16.3%). Segment margins = segment EBITDA less segment other income, on segment revenue; Q3CY25 and Q2CY26 segment margins as computed by MOSL on the same basis. GAM est. = the initiation's H2 path: India +12% YoY, Europe euro sales −4% at ₹108/€, margins at the H2 residual of the CY26E build (India ${r1(est.mI)}%, Europe ${r1(est.mE)}%). PAT includes ₹1.0 cr of interest on the German sale receivable (discontinued operations). No consensus poll was found: MOSL's pre-results estimate (from its 22-Oct note) stands in; MOSL's PAT is continuing operations (actual ₹242.7 cr, +10.3%) and it expected other income of ₹30 cr (reported ₹43.9 cr).`,
  src: [SRC.ppt, SRC.mosl, SRC.scr, SRC.acp],
};

// Operating metrics. The page labels the growth columns "QoQ CC" / "YoY CC": here they are QoQ / YoY growth of market
// production volumes (presentation p.16: IHS, SIAM, TMA) and of CIE's own sales and EBITDA by region (company basis:
// sales exclude other operating income; EBITDA includes other income). Europe in euros: QoQ at the quarter-average rates
// (Rs109.76 vs Rs110.12), YoY as stated on the call.
const eurQoQ = r1(((757.5 / 109.76) / (888.3 / 110.12) - 1) * 100);
const ops = {
  verticals: [['India light vehicles (IHS)', 8.9, 18.8], ['India two-wheelers (SIAM)', 11.6, 16.7], ['India tractors (TMA)', 2.4, 6.8], ['India MHCVs (IHS; SIAM differs)', -2.3, 11.7], ['Europe light vehicles ex Russia (IHS)', -14.3, 0.3], ['Europe MHCVs ex Russia (IHS)', -2.5, -0.8]],
  geos: [['India sales (₹)', pc(1801.0, 1654.9), pc(1801.0, 1523.2)], ['Europe sales (₹)', pc(757.5, 888.3), pc(757.5, 786.6)], ['Europe sales (€)', eurQoQ, -10], ['Consolidated sales (₹)', pc(2558.5, 2543.2), pc(2558.5, 2309.7)], ['India EBITDA, company basis', pc(294.0, 276.9), pc(294.0, 264.2)], ['Europe EBITDA, company basis', pc(123.8, 141.4), pc(123.8, 110.6)]],
  kpis: [
    ['Growth columns above', 'Reported', '–', 'Market: production volumes, QoQ / YoY. CIE: sales and EBITDA growth (company basis), not constant currency'],
    ['India sales / EBITDA incl. OI (₹ cr)', '1,801 / 294 (16.3%)', '1,655 / 277 (16.7%)', `Q3CY25 17.3%. Before other income ${r1(act.mI)}% (H1 15.5%); our H2 path ${r1(est.mI)}%`],
    ['Europe sales / EBITDA incl. OI (₹ cr)', '758 / 124 (16.3%)', '888 / 141 (15.9%)', `Q3CY25 14.1%. Before other income ${r1(act.mE)}%; Q2 to Q3 drop is the August shutdown`],
    ['New orders, 9MCY26 (₹ cr)', 'India 970; Europe ~300', '–', 'Initiation: ~₹500 cr a year in India (₹870 cr in CY25); 10-12% of Europe orders for EVs'],
    ['Other income (₹ cr)', '43.9', '28.6', 'Aluminium-business grant income booked on final approval (amount not disclosed); India ₹34.4 cr'],
    ['Raw material / other expenses (% of revenue)', `${r1((1380.55 - 22.61) / 2633.18 * 100)} / ${r1(635.78 / 2633.18 * 100)}`, `${r1((1363.23 - 68.63) / 2620.55 * 100)} / ${r1(622.85 / 2620.55 * 100)}`, `Q3CY25 ${r1((1172.04 + 28.9) / 2371.84 * 100)} / ${r1(542.73 / 2371.84 * 100)}: West Asia raw-material, energy and consumables inflation`],
    ['Employee cost (% of revenue)', r1(265.54 / 2633.18 * 100) + '', r1(313.45 / 2620.55 * 100) + '', `₹265.5 cr vs ₹272.5 cr a year ago; 9M ${r1(865.97 / 7865.68 * 100)}% (9M CY25 ${r1(828.45 / 7013.48 * 100)}%)`],
    ['Mexico (Bill Forge de Mexico)', 'Sales −20% YoY', '–', 'GKN contract cut in volume, extended in length; one of four presses moves to Hosur (Q1CY27)'],
    ['US iron-casting export programme', 'Started mid-Oct', '–', 'SOP ~6 months late (customer); no Q3 revenue; foundry fully booked after mid-CY27 ramp-up'],
    ['Loans to the parent\'s cash pool (₹ cr)', 'n.d.', '865 (Jun-26)', 'No balance sheet with Q3 results; next disclosure with the CY26 accounts'],
    ['Capex plan', '~8% of sales', '~5% norm', 'India growth capex ~2x CY25 in CY26, similar in CY27; no buyback, no acquisitions'],
    ['₹ per euro (average)', '109.76', '110.12', 'Close on 30-Sep: 108.82; our forecast ₹109 flat (was ₹108)'],
  ],
  src: [SRC.ppt, SRC.call, SRC.mosl],
};

const quotes = [
  ['Vikas Sinha, SVP Strategy', 'The margin drop is due to price pressures generated by the conflict in West Asia, mainly in raw material, energy and consumables.', 'call'],
  ['Ander Alvarez, CEO', 'The pass-through negotiations are ongoing in this moment in the market with all the customers. ... So we expect that by the end of the year, we will have all these pass-throughs already agreed.', 'call'],
  ['Ander Alvarez, CEO', 'In euros, we are talking about minus 10%. That\'s the real figure in euros.', 'call'],
  ['Ander Alvarez, CEO', 'So the volumes has been reduced, but we extended the length of the duration of the contract.', 'call'],
  ['Ander Alvarez, CEO', 'INR 9.7 billion of new orders in all the verticals in India, and approximately INR 3 billion in Europe.', 'call'],
  ['Ander Alvarez, CEO', 'Usually, we are around 5% of capex, that is the standard we have. ... Now we can think about 8% of sales, something like that.', 'call'],
  ['Ander Alvarez, CEO, on moving Europe into the parent', 'That decision belongs to CIE. I am not now ready to give you a proper answer on that.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh), NB = A.build;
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
    ['India revenue growth (%)', OB.indiaGrowth, NB.indiaGrowth],
    ['India EBITDA margin (%)', OB.indiaMargin, NB.indiaMargin],
    ['Europe revenue growth, ₹ (%)', OB.europeGrowth, NB.europeGrowth],
    ['Europe EBITDA margin (%)', OB.europeMargin, NB.europeMargin],
    ['Other income incl. treasury (₹ cr)', F0.otherIncome, F.otherIncome],
    ['Capex (₹ cr)', F0.capex, F.capex],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const chg = i => r1((ne[i] / oe[i] - 1) * 100), sg = v => (v >= 0 ? '+' : '') + v;
const sep = a => a[1] * 0.25 + a[2] * 0.75, sepOld = sep(oe), sepNew = sep(ne), px = M.price.last;
const out = {
  symbol: 'CIEINDIA', quarter: 'Q3CY26', date: DATE, resultDate: '2026-10-22', price: px, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'India grows 18% but West Asia costs squeeze its margin; Europe\'s sales reset lower. EPS cut 2-4%, BUY retained',
  verdict: `Revenue ${r1((act.rev / est.rev - 1) * 100)}% above our path, EBITDA ${Math.abs(r1((act.ebitda / est.ebitda - 1) * 100))}% below (margin ${r1(mg(act))}% vs our ${r1(mg(est))}%), PAT ${r1((act.pat / est.pat - 1) * 100)}% above on a one-off grant in other income. We cut CY27E EPS by ${Math.abs(chg(1))}% and CY28E by ${Math.abs(chg(2))}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). After a ${Math.abs(Math.round((px / prev.price - 1) * 100))}% fall since our initiation, at ₹${px} (${r1(px / sepNew)}x Sep-28E EPS) the upside is ${Math.round(V.upside)}%: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${pc(act.rev, yq.rev)}% YoY, +${pc(act.rev, q2.rev)}% QoQ), ${r1((act.rev / est.rev - 1) * 100)}% above our path and in line with MOSL: India +18% (we had +12%) against Europe −3% in rupees and about −10% in euros (we had +1% in rupees). EBITDA ₹${n0(act.ebitda)} cr (+${pc(act.ebitda, yq.ebitda)}% YoY) at ${r1(mg(act))}%, ${Math.round((mg(est) - mg(act)) * 100)} bp below our ${r1(mg(est))}%. PAT ₹${r1(act.pat)} cr (+${pc(act.pat, yq.pat)}% YoY), ${r1((act.pat / est.pat - 1) * 100)}% above our ₹${n0(est.pat)} cr and ${r1((act.pat / ms.pat - 1) * 100)}% above MOSL, helped by other income ₹${n0(act.oi - est.oi)} cr above our path (mostly an aluminium grant) and lower interest and depreciation.`,
    `India finally kept pace with its market (sales +18% vs light vehicles +19% and two-wheelers +17%), but its margin before other income fell to ${r1(act.mI)}% (H1 15.5%; our path ${r1(est.mI)}%) on West Asia-driven raw-material, energy and consumables costs. Raw material is indexed; the rest is being negotiated, to be settled by end-CY26. New orders: ₹970 cr in India in 9M (we assumed ~₹500 cr a year) and ~₹300 cr in Europe. The US iron-casting export started only in mid-October, six months late.`,
    `Europe: the restructuring has worked (margin before other income ${r1(act.mE)}% vs ${yq.mE}% a year ago and our ${r1(est.mE)}%), but sales have reset ~10% lower in euros: GKN cut Mexico volumes ~20% (contract extended; one press moves to Hosur) and EVs are taking ICE parts. Management expects to hold the new level; an EU quota on Chinese hybrids would help.`,
    `What changed: India CY26E growth to +13.8% (was +12.5%), India margins down 40-75 bp, Europe CY27E −5% (was −2%), capex up to ₹750-800 cr a year (~8% of India sales) as cash goes to organic growth, not buybacks. EPS CY26E ${sg(chg(0))}%, CY27E ${sg(chg(1))}%, CY28E ${sg(chg(2))}%; the 15x Sep-28E P/E is unchanged. No Q3 update on the cash-pool loans to the parent (₹865 cr at Jun-26).`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was a steady India (11-12% growth, behind the best peers), a Europe with no growth but restructured margins, cash that partly goes to the parent, and a price below its own history. Q3 moves each piece a little. India\'s top line was better than we assumed and in step with the market for the first time in several quarters, but its margin was worse; Europe\'s margin was better and its sales worse. Net, EBITDA was 4% below our path and in line with MOSL; the PAT beat was other income.',
    `India: we assume Q4 +11% YoY (the market slows against the post-GST-cut base; the US export programme and new orders add to it), giving CY26E +13.8% (was +12.5%). We keep CY27E at +12% and raise CY28E to +12% (was +11%): 9M orders of ₹970 cr already exceed all of CY25 (₹870 cr), and the capacity being added has orders behind it. Margins: ${NB.indiaMargin.join('% / ')}% for CY26-28E (was ${OB.indiaMargin.join('% / ')}%). We assume the non-raw-material pass-through is settled, but indexation keeps diluting the % margin while metal and energy prices stay high, and new plants and the aluminium clean-up (to mid-CY27) cost money.`,
    `Europe: euro sales are ~10% lower and management expects to hold that level. We model Q4 euro sales −9% at ₹109/€ (CY26E +4.5% in rupees, was +6.9%), CY27E −5% (was −2%) and CY28E +1%, with margins unchanged at 14.5% / 14.8% (CY26E 14.5%, was 14.2%). Market consolidation and the EU hybrid quota are options we do not model. Group EBITDA margin: ${F.ebitdaMargin.map(v => v.toFixed(1)).join('% / ')}% (was ${F0.ebitdaMargin.map(v => v.toFixed(1)).join('% / ')}%).`,
    `Cash: capex goes to ₹600 / 750 / 800 cr (was ₹550 / 600 / 600 cr) and free cash flow falls ~25% in CY27-28E, but net cash still grows. Management said surplus cash will fund organic growth, not buybacks or acquisitions. That speaks to our cash-pool concern (money parked with the parent at ~4%), but Q3 brought no balance sheet, so the pool balance (₹865 cr at Jun-26) is unknown until the CY26 accounts. Asked about moving Europe into the parent, the CEO said the decision belongs to CIE. We keep the governance flag.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}% (= WACC, net cash), terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (15x Sep-28E EPS: CIE's own one-year-forward P/E median since 2021 of 16.4x, less the auto-component sector's 8.8% de-rating) and roll nothing forward: three weeks on, only the earnings change. Sep-28E EPS ₹${r1(sepNew)} (was ₹${r1(sepOld)}) gives ₹${n0(pe.value)}, rounded to a target of ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 23-Oct-2026 close of ₹${px}. The results came after the 22-Oct close (₹363, the price in MOSL's note); the stock fell ${Math.abs(pc(px, 363))}% on 23-Oct. MOSL kept Buy and cut its target to ₹440 from ₹501 (16x Sep-28E EPS).`,
    scen: [['Bear', SC.bear.tp, '12.5x: India margin stays ~14% and growth slips to single digits as the GST boost fades; Europe falls further and needs more restructuring'], ['Base', V.tp, `${pe.mult}x Sep-28E`], ['Bull', SC.bull.tp, '19.5x: India grows at the top of 12-15% on new orders and exports with margin back above 16%; Europe gains share in consolidation']],
  },
  risks: [
    'Margins: West Asia energy and metal costs persist, or the non-raw-material pass-through settles late or only in part; raw-material indexation keeps diluting the % margin.',
    'India demand: growth slows more than we assume against the post-GST-cut base (Q4CY26-Q3CY27); tractors are already slowing.',
    'Europe: faster EV substitution of crankshafts and engine parts, more customer re-sourcing (as GKN did in Mexico), new restructuring costs.',
    'Capex: the step-up to ~8% of sales earns less than its cost if programmes start late (the US export started six months late).',
    'Governance: cash-pool lending to the parent and decisions taken in Bilbao; any transfer of Europe to the parent must be on fair terms for minorities. Upside risks: the EU hybrid quota, European consolidation, a faster export ramp.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 23-Oct-2026: the 22-Oct-2026 results (exchange filing and investor presentation, released after market hours), the earnings call held on the evening of 22-Oct (quotes from the call; the transcript was filed later), results-day news, Motilal Oswal\'s 22-Oct results note (its pre-results estimate stands in for consensus) and the 23-Oct closing price (Screener.in). Other brokers\' post-results notes are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q3CY26.json'), JSON.stringify(out, null, 1));
console.log(`CIEINDIA Q3CY26 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${n0(est.rev)} EBITDA ${n0(est.ebitda)} (${r1(mg(est))}%) PAT ${r1(est.pat)} vs act ${n0(act.rev)}/${n0(act.ebitda)} (${r1(mg(act))}%)/${act.pat}; EPS chg ${[0, 1, 2].map(chg)}`);

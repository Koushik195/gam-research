// Clean Science and Technology Q2FY27 results update (dated 2-Nov-2026, the trading day after the Saturday 31-Oct-2026
// results, presentation and earnings call). Writes data/raw/CLEAN/research/updates/Q2FY27.json, read by public/update.html.
// New estimates, target and scenarios come from data/models/CLEAN.json; old estimates are the initiation's (history.json).
// Modelled on TCS.update-Q2FY27.js. Usage: node src/model.js CLEAN && node tools/authoring/CLEAN.update-Q2FY27.js && node src/model.js CLEAN
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CLEAN', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CLEAN.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`CLEAN model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 2-Nov-2026 close). Results, presentation and call were all on Saturday 31-Oct-2026 (presentation
// filed 14:37 IST); the transcript was filed with BSE on 5-Nov-2026, so quotes cite the call. Broker notes: PL 31-Oct, MOSL 1-Nov.
const SRC = {
  ppt: { t: 'Clean Science Q2FY27 investor presentation (standalone and consolidated P&L), filed with BSE/NSE 31-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/59e45324-acd1-4ecf-9cb6-b871ef9e2ea5.pdf' },
  call: { t: 'Clean Science Q2FY27 earnings call, 31-Oct-2026 (Siddharth Sikchi, MD; Sanjay Parnerkar, CFO; Pratik Bora, President Commercial; transcript filed with BSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/01002668-d786-415d-9d3d-025cabcfec27.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closing prices', url: 'https://www.screener.in/company/CLEAN/consolidated/' },
  pl: { t: 'Prabhudas Lilladher Q2FY27 note, 31-Oct-2026 (Accumulate, TP ₹769, was ₹827), via investmentguruindia.com', url: 'https://investmentguruindia.com/editorial/uploads/news-pdf/f202e0ee_CLEAN-31-10-26-PL.pdf' },
  mosl: { t: 'Motilal Oswal 2QFY27 update, 1-Nov-2026 (Neutral, TP ₹770 at 25x FY28E EPS), via DSIJ', url: 'https://insights.dsij.in/markets/reports/report-details/clean-science-and-technology-ltd/45970' },
};

// GAM's Q2 estimate = the rest-of-year path implied by the initiation's FY27E after Q1FY27 actuals, split evenly over Q2-Q4:
// legacy (standalone) FY27E ₹815 cr x 1.03 = ₹839.5 cr less Q1 ₹207 cr -> ₹210.8 cr a quarter at 42.0% EBITDA margin;
// CFCL FY27E ₹142 cr x 1.97 = ₹279.7 cr less Q1 ₹61 cr -> ₹72.9 cr a quarter at 15%; other income (₹41.3 cr - Q1 ₹22 cr)/3,
// depreciation (₹84.5 cr - Q1 ₹21 cr)/3, finance cost ₹2 cr/3, tax 25%.
const est = { leg: (815 * 1.03 - 207) / 3, cfcl: (142 * 1.97 - 61) / 3 };
est.rev = est.leg + est.cfcl; est.legE = est.leg * 0.42; est.cfclE = est.cfcl * 0.15; est.ebitda = est.legE + est.cfclE;
est.oi = (41.3 - 22) / 3; est.pat = (est.ebitda + est.oi - (84.5 - 21) / 3 - 2 / 3) * 0.75; est.eps = est.pat / sh;
// Actuals: consolidated from Screener/the deck; legacy = standalone; CFCL = consolidated less standalone (as at initiation).
const act = { rev: 299, ebitda: 92, oi: 6, pat: 55.7, eps: 5.24, leg: 233, legE: 82 }; act.cfcl = act.rev - act.leg; act.cfclE = act.ebitda - act.legE;
const q1 = { rev: 268, ebitda: 96, oi: 22, pat: 73.3, eps: 6.90, leg: 207, legE: 87 }; q1.cfcl = q1.rev - q1.leg; q1.cfclE = q1.ebitda - q1.legE;
const ly = { rev: 245, ebitda: 87, oi: 7, pat: 55.4, eps: 5.22, leg: 211, legE: 90 }; ly.cfcl = ly.rev - ly.leg; ly.cfclE = ly.ebitda - ly.legE;
const mg = (o, k = 'ebitda', r = 'rev') => o[k] / o[r] * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: '  Legacy (standalone)', a: act.leg, e: est.leg, c: null, y: ly.leg, q: q1.leg, f: 'n0' },
    { k: '  Clean Fino-Chem (outside sales)', a: act.cfcl, e: est.cfcl, c: null, y: ly.cfcl, q: q1.cfcl, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: '  Legacy EBITDA margin (%)', a: mg(act, 'legE', 'leg'), e: 42, c: null, y: mg(ly, 'legE', 'leg'), q: mg(q1, 'legE', 'leg'), f: 'pct', bp: true },
    { k: '  CFCL EBITDA margin (%)', a: mg(act, 'cfclE', 'cfcl'), e: 15, c: null, y: mg(ly, 'cfclE', 'cfcl'), q: mg(q1, 'cfclE', 'cfcl'), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the rest-of-year path implied by the initiation's FY27E after Q1FY27, split evenly: legacy ₹${r1(est.leg)} cr a quarter at 42.0% EBITDA margin, CFCL ₹${r1(est.cfcl)} cr at 15%, other income ₹${r1(est.oi)} cr, 25% tax. Margins on total revenue (the company quotes them on product sales: consolidated 31.2%, standalone 36.3%). CFCL = consolidated less standalone. No pre-results consensus was found on public sources.`,
  src: [SRC.ppt, SRC.scr],
};

const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [['Legacy (standalone) revenue', g(act.leg, q1.leg), g(act.leg, ly.leg)], ['CFCL outside revenue (HALS etc.)', g(act.cfcl, q1.cfcl), g(act.cfcl, ly.cfcl)], ['Consolidated revenue', g(act.rev, q1.rev), g(act.rev, ly.rev)]],
  geos: [['Raw material cost', g(128, 105), g(128, 96)], ['Other operating costs', g(80, 67), g(80, 61)], ['Consolidated EBITDA', g(act.ebitda, q1.ebitda), g(act.ebitda, ly.ebitda)]],
  kpis: [
    ['Raw material, % of product sales (consolidated)', '43.3', '39.7', 'Phenol, acetone, methanol 50-100% higher YoY; coal and freight up'],
    ['Raw material, % of product sales (standalone)', '41.2', '34.6', 'Chinese MEHQ/HQ prices not raised: no pass-through'],
    ['Exports, % of standalone sales', '73', '64', 'Standalone QoQ growth all volume; YoY growth mostly price'],
    ['HALS share of consolidated sales (%)', '~22', '~23', '~₹66 cr; 2x YoY; H1 volume = 67% of FY26 volume'],
    ['HALS utilisation (%)', '35-40', '', 'Target 55-60% "in the coming few quarters"; capacity ~11,500 t, to ~12,500 t'],
    ['HALS mix: HALS 770 / advanced grades (%)', '60 / 40', '', 'Advanced (NOR HALS for Geneus) ships Nov-Dec 2026'],
    ['HQ/catechol utilisation (%)', '30-35', '', 'Mostly captive; small sales in Europe and India'],
    ['Capex, H1FY27 (₹ cr)', '~150', '', 'Investment in CFCL now ₹900 cr; PC-2 commercial production Jan-Feb 2027'],
    ['H1 revenue mix: performance / pharma-agro / FMCG (%)', '79 / 13 / 7', '75 / 16 / 9 (H1FY26)', ''],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Siddharth Sikchi, MD', 'Input costs have remained high during the quarter as the Middle East crisis conflict kept the crude-linked feedstock prices high ... With Chinese prices yet to move up, the pass-through to the customers was difficult.', 'call'],
  ['Siddharth Sikchi, MD', 'If China price of phenol is about 1,300, whereas India prices of phenol is over INR1,550. So that delta is big enough delta that they are not increasing the prices. They are holding on to all the prices, be it hydroquinone, be it MEHQ.', 'call'],
  ['Siddharth Sikchi, MD', 'We don\'t want to lose our market share because gaining these market share again becomes a big problem ... I don\'t want to be the first one to raise and lose market share.', 'call'],
  ['Pratik Bora, President Commercial', 'Sequentially, the entire growth was volume-led. And annually, the growth largely is realization-led.', 'call'],
  ['Siddharth Sikchi, MD', 'Currently, I think we are at about 30%, 35% capacity utilization - 40%. And I think going forward, we expect that the coming few quarters, we should touch between 55% to 60% capacity utilization.', 'call'],
  ['Siddharth Sikchi, MD', 'Currently, with this whole macroeconomics and with these crude oil prices, I think it is very difficult to determine anything.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates. Old segment drivers are the initiation's (scratch copy of assumptions.json, 30-Sep-2026).
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const L = A.segments.find(s => s.key === 'leg'), C = A.segments.find(s => s.key === 'cfcl');
const path3 = (base, gr) => { let v = base; return gr.map(x => (v = v * (1 + x / 100))); };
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
    ['Legacy revenue growth (%)', [3, 7, 7], L.growth],
    ['Legacy EBITDA margin (%)', [42, 41.5, 41], L.marginPct],
    ['CFCL revenue (₹ cr)', path3(142, [97, 57, 32]).map(Math.round), path3(C.base, C.growth).map(Math.round)],
    ['CFCL EBITDA margin (%)', [15, 21, 25], C.marginPct],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const chgs = ne.map((v, i) => (v / oe[i] - 1) * 100);
const out = {
  symbol: 'CLEAN', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-31', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Record revenue, but China keeps a lid on prices: legacy margin falls to 35%. EPS cut 3-6%, BUY retained',
  verdict: '',
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+22% YoY, +12% QoQ), 5% above our path: the legacy business grew 10% YoY to ₹${act.leg} cr (QoQ growth all volume) and Clean Fino-Chem (HALS) roughly doubled YoY to ₹${act.cfcl} cr.`,
    `The miss is margin. Consolidated EBITDA ₹${act.ebitda} cr (margin ${r1(mg(act))}%, ours ${r1(mg(est))}%); the legacy margin fell to ${r1(mg(act, 'legE', 'leg'))}% from ${r1(mg(q1, 'legE', 'leg'))}% as phenol, acetone and methanol ran 50-100% above last year and Chinese rivals, with cheaper phenol, held MEHQ/HQ prices. PAT ₹${n0(act.pat)} cr (flat YoY) was ${Math.round((1 - act.pat / est.pat) * 100)}% below our ₹${n0(est.pat)} cr; other income fell to ₹6 cr from ₹22 cr in Q1.`,
    'HALS is on track: ~22% of sales, utilisation 35-40% heading to 55-60%, advanced-grade NOR HALS for Geneus ships from Nov-Dec, CFCL PAT-positive. Performance Chemicals-2 slips to Jan-Feb 2027; barbituric acid is on hold (Chinese pricing).',
    `What changed: we cut the legacy EBITDA margin to 37.5% in FY27E and 39% in FY28-29E (was 42% / 41.5% / 41%) and raise legacy revenue; FY27-29E EPS falls ${Math.round(-Math.max(...chgs))}-${Math.round(-Math.min(...chgs))}%. We keep 41x Sep-28E P/E; the stock fell 7.4% on 2-Nov.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was two businesses: a mature, high-margin legacy franchise eroding slowly as Indian and Chinese capacity arrives, and HALS scaling inside CFCL. Q2 confirms the second half and brings the first half forward. Volumes are fine (standalone +13% QoQ, exports 73% of standalone), but Clean Science is now a price-taker: with phenol 10-15% cheaper in China than in India (MD), Chinese HQ-route producers are not raising MEHQ or HQ prices, and management chose market share over margin ("I don\'t want to be the first one to raise").',
    `We had a 42% legacy margin for FY27E; H1 was 38.4% and Q2 35.2%. We now assume ~37% in H2 (no price rise yet), 37.5% for the year and only a partial recovery to 39% in FY28-29E, when we expect competitors to pass on costs and Haldia's phenol to narrow the India-China gap. A return to 42-43% is now upside, not base case. Legacy revenue is higher (FY27E +8%, was +3%) because volumes are coming through, but each extra tonne earns less.`,
    `CFCL is close to our path: ₹${act.cfcl} cr of outside sales at ~15% EBITDA margin, as modelled. We keep FY27E at ~₹284 cr, trim FY28E growth to 50% (PC-2 later, HQ/catechol still captive) and margins by 100 bp to 20% / 24%. Net: FY27E PAT ₹${n0(F.pat[0])} cr (was ₹${n0(old.pat[0])} cr) needs H2 PAT of ~₹${n0((F.pat[0] - 129) / 2)} cr a quarter, near Q2's ₹56 cr.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (41x P/E on Sep-28E EPS, derived at initiation from Clean Science's own forward-P/E history and the specialty-chemical peers' de-rating): the quarter cuts earnings but does not change the historical evidence behind the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 2-Nov-2026 close of ₹${n0(M.price.last)}; the stock fell 7.4% from ₹715.6 on 30-Oct after the Saturday results. The street is far lower: PL ₹769 (Accumulate) and MOSL ₹770 (Neutral, 25x FY28E). Our DCF (₹${n0(dcf.value)}) sits below the price, so the BUY rests on the multiple holding.`,
    scen: [['Bear', SC.bear.tp, '33x: Chinese pricing persists, legacy margin ~35%, HALS stuck near ₹300 cr'], ['Base', V.tp, '41x Sep-28E'], ['Bull', SC.bull.tp, '59.5x: prices pass through, legacy margin back to ~41%, HALS ~₹500 cr by FY29']],
  },
  risks: [
    'Legacy pricing: Chinese HQ-route producers and new Indian capacity (Vinati, Gem Aromatics) keep MEHQ/BHA prices down while Indian feedstocks stay dear.',
    'Crude-linked raw materials (phenol, acetone, methanol) and freight stay high after the West Asia crisis; coal costs.',
    'HALS ramp-up: utilisation stalls below 55-60%, or advanced grades (NOR HALS for Geneus) take longer to qualify; competition from BASF, Sabo, Rianlon.',
    'Valuation: our 41x is well above the street\'s 22-25x FY28E; a de-rating to the street multiple would put fair value near ₹700.',
    'Upside risk: a coordinated price rise by Chinese producers or cheaper Indian phenol would restore 40%+ legacy margins quickly.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 31-Oct-2026 results and investor presentation, the 31-Oct-2026 earnings call, broker notes of 31-Oct and 1-Nov-2026, and the 2-Nov closing price (Screener.in daily series; the weekly series in our file lacked the date, so the close was added).',
  sources: Object.values(SRC),
};
out.verdict = `Revenue beat, margin miss: EBITDA ${Math.round((1 - act.ebitda / est.ebitda) * 100)}% and PAT ${Math.round((1 - act.pat / est.pat) * 100)}% below our path as raw-material inflation could not be passed on. We cut FY27-29E EPS by ${Math.round(-Math.max(...chgs))}-${Math.round(-Math.min(...chgs))}% and the target by ${Math.round((1 - V.tp / prev.tp) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} that is ${Math.round(V.upside)}% upside: ${rating}${rating === prev.rating ? ' retained' : ` (was ${prev.rating})`}.`;
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`CLEAN Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} PAT ${r1(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${chgs.map(r1)}`);

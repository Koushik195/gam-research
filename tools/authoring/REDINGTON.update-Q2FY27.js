// REDINGTON Q2FY27 results update (dated 5-Nov-2026, the trading day after the 4-Nov-2026 results and call).
// Writes data/raw/REDINGTON/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/REDINGTON.json; old estimates are the initiation's (history.json). Usage:
// node src/model.js REDINGTON && node tools/authoring/REDINGTON.update-Q2FY27.js && node src/model.js REDINGTON
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'REDINGTON', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'REDINGTON.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`REDINGTON model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 5-Nov-2026). Results and press release came out during market hours on 4-Nov-2026;
// the call was held the same day (transcript filed with NSE on 10-Nov-2026, so call points are cited by call date and taken
// from same-day/next-morning summaries). Redington's investor presentation was not reachable; geography revenue below is
// derived from the growth rates disclosed (see note).
const SRC = {
  pr: { t: 'Redington Q2FY27 press release, 4-Nov-2026, as reported by Digital Terminal (4-Nov-2026, 12:52 IST) and CRN Asia', url: 'https://digitalterminal.in/channel/redington-q2-fy27-revenue-jumps-48-to-43002-crore-pat-rises-50' },
  fil: { t: 'NSE results filing (consolidated, unaudited), as reported by Oquilia, 4-Nov-2026 14:18 IST (attributable PAT, minorities, Arena impairment)', url: 'https://www.oquilia.com/news/redington-q2-results-net-profit-rises-39-6-percent-to-rs-541-crore' },
  bt: { t: 'Business Today, 4-Nov-2026 14:32 IST (company EBITDA Rs894 cr, intraday move)', url: 'https://www.businesstoday.in/markets/stocks/story/redington-q2-earnings-stock-rises-on-highest-revenue-ebitda-up-565648-2026-11-04' },
  call: { t: 'Redington Q2FY27 earnings call, 4-Nov-2026, as summarised by CompoundingAI/Cofacto (4-Nov-2026) and Sovrenn (5-Nov-2026 09:54 IST)', url: 'https://compoundingai.in/market-news/redington-q2-fy27-earnings-call' },
  sov: { t: 'Sovrenn concall summary, 5-Nov-2026 09:54 IST', url: 'https://www.sovrenn.com/concall-summary/redington' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closes (4-Nov ₹366.75; 5-Nov ₹356.40)', url: 'https://www.screener.in/company/REDINGTON/consolidated/' },
};

// Q2FY27 actual vs the quarterly path implied by the initiation (assumptions.build._sisaWhy / _rowWhy / _arenaWhy):
// SISA +40% YoY on Q2FY26 Rs15,482 cr; ROW ex-Arena +12% on Rs11,629 cr (FY26 Rs47,462 cr less Q1/Q3/Q4); Arena -40% on
// ~Rs2,007 cr (company Q2FY26 total Rs29,118 cr less the two); company total put on Screener's revenue-from-operations basis
// (x 29,076 / 29,118). EBITDA at the FY27E 2.0% margin; PBT adds a quarter of FY27E other income (Rs190 cr), less a quarter of
// finance cost (Rs380 cr) and depreciation (~Rs215 cr); attributable PAT at the 23.5% tax-plus-minorities line.
const est = {};
est.co = 15482 * 1.40 + 11629 * 1.12 + 2007 * 0.60;
est.rev = est.co * 29076 / 29118; est.ebitda = est.rev * 0.02;
est.pbt = est.ebitda + 190 / 4 - 380 / 4 - 215 / 4; est.pat = est.pbt * (1 - 0.235); est.eps = est.pat / 78.1774;
// Actual (Screener consolidated; PBT and PAT before the Rs80.33 cr Arena trade-name impairment, Rs39.68 cr attributable).
const act = { rev: 42947, ebitda: 839, pbt: 624 + 80.33, pat: 541.32 + 39.68, patRep: 541.32, eps: (541.32 + 39.68) / 78.1774, epsRep: 6.92 };
const q1 = { rev: 34922, ebitda: 708, pbt: 611, pat: 486, eps: 6.22 };
const q2fy26 = { rev: 29076, ebitda: 589, pbt: 460, pat: 387.83, eps: 4.96 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT before exceptional (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT before exceptional (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0', note: 'Attributable to shareholders' },
    { k: 'Reported PAT (₹ cr)', a: act.patRep, e: null, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS before exceptional (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: SISA +40% YoY, ROW ex-Arena +12%, Arena -40% on derived Q2FY26 bases, EBITDA margin 2.0%, a quarter of FY27E other income, finance cost and depreciation, tax plus minorities 23.5%. Revenue and EBITDA are Screener\'s (company EBITDA ₹894 cr, 2.08%). PAT is attributable to shareholders; the ₹80.3 cr Arena trade-name impairment (₹39.7 cr our share) is excluded above the reported line. No numeric consensus found.',
  src: [SRC.pr, SRC.fil, SRC.bt, SRC.scr],
};

// Segment and market growth. Business groups: YoY as reported; QoQ approximate, from the Q2 revenue mix the call gave
// (TSG 20%, MSG 34%, ESG 30%, SSG the rest) against Q1FY27 presentation values. Markets: ROW ex-Arena +38% and Arena -37% (call)
// on derived Q2FY26 bases; SISA is the residual of the Rs43,002 cr total. The page's column labels read "CC": these are reported ₹ growth.
const tot = 43002, rowQ2 = 11629 * 1.38, arQ2 = 2007 * 0.63, sisaQ2 = tot - rowQ2 - arQ2;
const ops = {
  verticals: [['TSG (technology solutions)', r1((0.20 * tot / 6096 - 1) * 100), 91], ['MSG (mobility)', r1((0.34 * tot / 12308 - 1) * 100), 40], ['ESG (endpoint)', r1((0.30 * tot / 10225 - 1) * 100), 38], ['SSG (software, cloud)', r1((0.16 * tot / 5962 - 1) * 100), 39], ['Group revenue', r1((tot / 34966 - 1) * 100), 47.7]],
  geos: [['SISA (derived)', r1((sisaQ2 / 21138 - 1) * 100), r1((sisaQ2 / 15482 - 1) * 100)], ['India', null, 67], ['ROW ex-Arena', r1((rowQ2 / 12656 - 1) * 100), 38], ['  UAE', null, 39], ['  Africa', null, 35], ['  GCC ex UAE/Saudi', null, 121], ['Arena (Turkey)', r1((arQ2 / 1172 - 1) * 100), -37]],
  kpis: [
    ['Revenue, company (₹ cr)', '43,002', '34,966', `SISA ~₹${n0(sisaQ2)} cr, ROW ex-Arena ~₹${n0(rowQ2)} cr, Arena ~₹${n0(arQ2)} cr (derived)`],
    ['Large data-centre deals (₹ cr)', '>3,800', '~700', '~9% of revenue; TSG +33% excluding them'],
    ['PAT excluding Arena (₹ cr)', '657', 'n.a.', '+55% YoY; margin 1.57%'],
    ['Arena share of loss (₹ cr)', '115', '31', 'Includes ₹40 cr impairment; quarterly loss now ~₹70 cr (was ₹20-30 cr)'],
    ['Receivable provisions (₹ cr)', '213', 'n.a.', 'SISA ₹67 cr, Arena ₹135 cr'],
    ['Working capital (days)', '35', '32', 'Guidance 35-40 days'],
    ['Free cash flow (₹ cr)', '(1,871)', '(995)', 'Company definition (after capex and interest); working capital funds the growth'],
    ['ROE / net ROCE (%)', '21.6 / 22.7', 'n.a.', 'Ex-Arena 24.4 / 28.0'],
    ['Finance cost (₹ cr)', '128', '89', 'Leverage 0.5-0.6x'],
  ],
  src: [SRC.call, SRC.sov, SRC.pr],
};

const quotes = [
  ['V. S. Hariharan, MD & Group CEO', 'Our Q2 performance reflects strong demand across key markets and the disciplined execution of our teams and partners.', 'pr'],
  ['V. S. Hariharan, MD & Group CEO', 'Our role as a technology ecosystem orchestrator is to connect these capabilities with our partner network.', 'pr'],
  ['Management, on TSG growth (CPU-to-GPU shift)', 'not a pricing phenomenon', 'sov'],
  ['Management, on how long growth lasts', 'definitely we\'re going to hit a wall somewhere', 'call'],
  ['Management, on free cash flow at this growth rate', 'may not be the right metric', 'call'],
  ['Management, on H2FY27', 'definitely committed', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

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
    ['SISA revenue growth (%)', [36, 16, 14], [44, 15, 14]],
    ['ROW ex-Arena revenue growth (%)', [12, 11, 10], [26, 11, 10]],
    ['Arena revenue growth (%)', [-40, 0, 5], [-38, 0, 5]],
    ['Finance cost (₹ cr)', [380, 420, 455], [470, 520, 560]],
    ['Tax + minorities (% of PBT)', [23.5, 24, 24.5], [19.5, 21.5, 23]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const epsChg = ne.map((v, i) => r1((v / oe[i] - 1) * 100));
const out = {
  symbol: 'REDINGTON', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A 48% quarter on data centres and prices; we raise EPS 5-10% but the multiple, not the earnings, is the issue. SELL',
  verdict: `A clear beat: revenue was ${r1((act.rev / est.rev - 1) * 100)}% and PAT before exceptionals ${r1((act.pat / est.pat - 1) * 100)}% above our path. We raise FY27-29E EPS by ${epsChg[2]}-${epsChg[0]}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} that is ${Math.abs(Math.round(V.upside))}% downside: SELL retained.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+47.7% YoY, +23.0% QoQ), the biggest quarter in Redington's history: TSG +91% on >₹3,800 cr of data-centre deals (~9% of revenue), MSG +40%, ESG +38% (higher PC prices on flat-to-falling units), SSG +39%. India +67%; ROW ex-Arena +38% despite the West Asia crisis.`,
    `Margin did not follow: Screener EBITDA ₹${n0(act.ebitda)} cr, ${mg(act).toFixed(2)}% (Q1 ${(mg(q1)).toFixed(2)}%), as large deals carry thin margins and receivable provisions reached ₹213 cr. Finance cost rose to ₹128 cr (Q1 ₹89 cr) and Q2 free cash flow was -₹1,871 cr: growth is being funded with working capital.`,
    `PAT before the ₹80 cr Arena impairment ₹${n0(act.pat)} cr (+50% YoY), helped by a 17.5% tax-plus-minorities line: Arena's loss widened to ~₹70 cr a quarter and its outside holders absorb half. Reported attributable PAT ₹${n0(act.patRep)} cr; EPS ₹6.92.`,
    `What changed: FY27E revenue raised ${r1((F.sales[0] / old.sales[0] - 1) * 100)}% (SISA +44%, ROW +26%), margin trimmed 3-5 bp, finance cost raised, tax line lowered. EPS +${epsChg[0]}% / +${epsChg[1]}% / +${epsChg[2]}%; the 7x Sep-28E P/E is unchanged, so the target rises only to ₹${n0(V.tp)}.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter breaks our revenue path, not our thesis. We expected the price-led boom to fade from Q2; instead India accelerated (+67%) and the Middle East rebounded. Much of the jump is still price (memory and component shortages lifting PC and phone ASPs on flat units) and lumpy data-centre orders that management itself calls hard to predict; it says growth will "hit a wall somewhere".',
    'Quality did not improve. EBITDA margin slipped to 1.95%, Arena\'s losses roughly doubled to ~₹70 cr a quarter with ₹135 cr of receivable provisions in Turkey, and the quarter consumed ₹1,871 cr of cash. Profit growth (+50%) outran EBITDA growth (+43%) only because minorities absorbed half of Arena\'s larger loss. We model FY27E revenue +32% (was +22%) but EBITDA margin 1.97% (was 2.0%) and finance cost ₹470 cr (was ₹380 cr).',
    'FY28E: the base is now much higher and inflated by price; we hold SISA at +15% and ROW at +11%, so FY28E revenue growth falls to 13%. EPS rises 10% / 6% / 5% for FY27-29E. The street (ICICI Securities ₹500 in Sep-2026, MNCL ₹425 after Q1) capitalises the boom at 12-16x; we stay at 7x Sep-28E, which our initiation derived from Redington\'s own forward-P/E history and the IT set\'s de-rating.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (7x P/E on Sep-28E EPS: Redington's own one-year-forward P/E median since Apr-2021 times the IT set's five-year de-rating, set at initiation); the quarter raises earnings but gives no new evidence on what a distributor with ~2% EBITDA margin and negative free cash flow is worth. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 5-Nov-2026 close of ₹${n0(M.price.last)}. The stock rose 9.4% on results day (₹335.25 to ₹366.75) and gave back 2.8% on 5-Nov; it is 12% below the ₹${n0(prev.price)} at initiation. The DCF (₹${n0(dcf.value)}) is the highest of our three values: it gives credit for growth that the working-capital build does not yet turn into cash. We found no broker target published after the results; every pre-results target we found (₹425-500) is above ours.`,
    scen: [['Bear', SC.bear.tp, '6x: the price-led boom reverses, channel stock unwinds, Arena keeps losing money'], ['Base', V.tp, '7x Sep-28E'], ['Bull', SC.bull.tp, '7.5x: AI data-centre build-out sustains 20%+ SISA growth, Arena exited, margin edges up']],
  },
  risks: [
    'Upside risk to our SELL: data-centre and GPU orders (a ~₹1.5 lakh cr opportunity over four years, per management) keep revenue growing 30%+ into FY28, and the market keeps paying 10x+ for it.',
    'Price reversal: PC and phone ASPs fall as memory shortages ease, with 2-3 months of channel stock to unwind.',
    'Working capital and credit: Q2 FCF -₹1,871 cr, provisions ₹213 cr; a large customer default would cost several quarters of profit.',
    'Arena (Turkey): losses doubled; a further impairment or a sale at a loss; lira depreciation.',
    'Middle East: UAE and Saudi growth depends on the West Asia crisis easing.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 results filing and press release and the 4-Nov earnings call (as reported on results day and the next morning), and the 5-Nov closing price (Screener.in daily series). Redington\'s investor presentation could not be reached: SISA, ROW and Arena revenue are derived from the growth rates disclosed, and business-group QoQ from the revenue mix quoted on the call. Call quotes are short phrases as reported by call summaries; the transcript was filed on 10-Nov-2026. The page\'s "Bloomberg" cell and the "Industry vertical" / "CC" labels are template text from the pilot: the tables show business groups and markets, with reported rupee growth.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`REDINGTON Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${Math.round(act.pat)}; EPS chg ${epsChg.join('/')}`);

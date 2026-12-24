// GMDC (GMDCLTD) Q2FY27 results update (dated 2-Nov-2026, the trading day after the 30-Oct-2026 results). GMDC's year
// ends 31 March (Annual Report 2025-26; the filing covers the "quarter ended 30th September 2026", Q2 of FY2027).
// Writes data/raw/GMDCLTD/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/GMDCLTD.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js GMDCLTD && node tools/authoring/GMDCLTD.update-Q2FY27.js && node src/model.js GMDCLTD
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GMDCLTD', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GMDCLTD.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`GMDCLTD model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, AS = M.forecast.assumptions, BL = AS.build;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
// The 2-Nov-2026 close (Screener.in daily series). Screener's weekly series used by the engine ends the week at 30-Oct
// (₹411.65), so price and upside are set here from the actual close.
const PRICE = 424.55, PRICE_DATE = DATE;
const up = (V.tp / PRICE - 1) * 100;

// Sources (all public by the 2-Nov-2026 close). BSE refused our automated fetch of the results PDF (HTTP 403), so the
// filing's figures are taken as reported on results day; Screener carries the consolidated quarter. No earnings call found.
const SRC = {
  bse: { t: 'GMDC, unaudited financial results for the quarter ended 30-Sep-2026, BSE filing 30-Oct-2026 (figures as reported by the sources below)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=104db2f3-c87f-405c-ad1e-5dfb05497449.pdf' },
  pti: { t: 'PSU Watch (wire report), 30-Oct-2026 17:21 IST: consolidated PAT and total income', url: 'https://psuwatch.com/newsupdates/gmdc-profit-drops-63-to-rs-171-cr-in-july-september' },
  cai: { t: 'CompoundingAI results analysis, 30-Oct-2026 (segment results and margins, other expenses, finance cost, H1 cash flow, cash and borrowings)', url: 'https://compoundingai.in/market-news/gmdcltd-q2-fy27-results-analysis' },
  im: { t: 'Indian Masterminds, 31-Oct-2026 (EBITDA ₹191 cr, margin 21%, results-day share price)', url: 'https://indianmasterminds.com/news/gmdc-q2-fy27-results-net-profit-decline-ebitda-share-price-247013/' },
  coal: { t: 'Ministry of Coal, Monthly Coal Statistics for Sept\'2026 (provisional; lignite despatch by company), Oct-2026', url: 'https://coal.gov.in/sites/default/files/2026-10/msg-sept26.pdf' },
  px: { t: 'GMDC lignite price notices effective 17-Sep, 19-Oct and 1-Nov-2026 (captive customers, basic price by grade)', url: 'https://www.gmdcltd.com/news/' },
  md: { t: 'GMDC press release, 21-Oct-2026 (FY26 dividend to the Government of Gujarat), via Outlook India, 22-Oct-2026', url: 'https://www.outlookindia.com/announcements/gmdc-presents-22355-crore-dividend-to-government-of-gujarat' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit, before other income) and daily closes', url: 'https://www.screener.in/company/GMDCLTD/consolidated/' },
};

// GAM's implied Q2 estimate = the initiation's FY27E build less Q1 (assumptions.build._why), Q2-Q4 split as below:
// lignite: FY27E 9.3 MT less Q1's 2.41 MT, Q2 at FY26's Q2 share of Q2-Q4 despatch (1.49 of 5.90 MT); realisation the
// Q2-Q4 average implied by FY27E Rs3,750 and Q1's ~Rs3,280; mining EBITDA per tonne the Q2-Q4 average implied by FY27E
// Rs1,150 and Q1's ~Rs950; other revenue and power-plus-corporate EBITDA a third of the FY27E remainder; other income,
// D&A and finance cost a third of the FY27E remainder after Q1; tax 25.5%. Q1: revenue Rs906.64 cr, EBITDA Rs191.04 cr.
const OLD = { mt: [9.3, 10.2, 11.0], real: [3750, 3375, 3200], ept: [1150, 1010, 940], capex: [1300, 1700, 2000], tax: [25.5, 25.5, 25.5] };
const Q1 = { mt: 2.41, real: 3280, ept: 950, rev: 906.64, ebitda: 191.04, oi: 76.15, dep: 33.33, int: 6.61, pbt: 227.25, pat: 163.43, eps: 5.14 };
const est = { mt: (OLD.mt[0] - Q1.mt) * 1.49 / (7.884 - 1.98) };
est.real = (OLD.mt[0] * OLD.real[0] - Q1.mt * Q1.real) / (OLD.mt[0] - Q1.mt);
est.ept = (OLD.mt[0] * OLD.ept[0] - Q1.mt * Q1.ept) / (OLD.mt[0] - Q1.mt);
const fy = { rev: init.estimates.sales[0], oi: 313, dep: 146, int: 28 }; // initiation FY27E (frozen model)
est.rev = est.mt * est.real / 10 + (fy.rev - OLD.mt[0] * OLD.real[0] / 10 - (Q1.rev - Q1.mt * Q1.real / 10)) / 3;
est.ebitda = est.mt * est.ept / 10 + (60 - 180 - (Q1.ebitda - Q1.mt * Q1.ept / 10)) / 3;
est.oi = (fy.oi - Q1.oi) / 3; est.pbt = est.ebitda + est.oi - (fy.dep - Q1.dep) / 3 - (fy.int - Q1.int) / 3;
est.pat = est.pbt * 0.745; est.eps = est.pat / sh;
// Actual Q2FY27 (consolidated; EBITDA at the 21.07% margin and PBT at +3.23% QoQ, both as reported by CompoundingAI). Despatch = H1 4.46 MT (Ministry of Coal) less Q1 2.41 MT. Realisation (GAM-derived) =
// mining segment revenue (result Rs194.26 cr at a 23.99% margin = ~Rs810 cr) less ~Rs50 cr of other minerals, per tonne.
// Mining EBITDA per tonne = (mining result + ~Rs21 cr of mining D&A, Q1's gap to ~Rs950/t) per tonne.
const act = { mt: 4.46 - 2.41, rev: 902.97, ebitda: 902.97 * 0.2107, oi: 83.81, pbt: Q1.pbt * 1.0323, pat: 170.79, eps: 5.37, mineRev: 194.26 / 0.2399 };
act.real = (act.mineRev - 50) / act.mt * 10; act.ept = (194.26 + 21) / act.mt * 10;
// Q2FY26: revenue Rs527.6 cr; other income ex the Rs474.43 cr GST gain = total income Rs635.76 cr less revenue; PAT before
// the gain from the reported +44.7% normalised growth (CompoundingAI).
const yq = { mt: 3.47 - 1.98, rev: 527.6, ebitda: 69.4, oi: 635.76 - 527.6, pbt: 629 - 474.43, pat: 170.79 / 1.4466 };
yq.eps = yq.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Lignite despatch (MT)', a: act.mt, e: est.mt, c: null, y: yq.mt, q: Q1.mt, f: 'n2' },
    { k: 'Lignite realisation, approx. (₹/t)', a: act.real, e: est.real, c: null, y: null, q: Q1.real, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: Q1.rev, f: 'n0' },
    { k: 'Mining EBITDA per tonne, approx. (₹)', a: act.ept, e: est.ept, c: null, y: null, q: Q1.ept, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: Q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(Q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: yq.oi, q: Q1.oi, f: 'n0' },
    { k: 'PBT before exceptional items (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yq.pbt, q: Q1.pbt, f: 'n0' },
    { k: 'PAT before exceptional items (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: Q1.pat, f: 'n0' },
    { k: 'EPS before exceptional items (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: Q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarter implied by the initiation's FY27E build less Q1: ${est.mt.toFixed(2)} MT (FY27E 9.3 MT less Q1, on FY26's Q2 share of Q2-Q4), ~₹${n0(est.real)}/t and ~₹${n0(est.ept)}/t of mining EBITDA (the Q2-Q4 averages implied by FY27E ₹3,750 and ₹1,150), a third of the rest of FY27E for other lines, tax 25.5%. Realisation and mining EBITDA per tonne are GAM-derived from segment data (approximate). Q2FY26 reported PAT ₹465.75 cr and EPS ₹14.65 included a ₹474.43 cr pre-tax GST input-credit gain; shown before it. No pre-results consensus or broker preview was found.`,
  src: [SRC.bse, SRC.pti, SRC.cai, SRC.coal, SRC.scr],
};

// Operating metrics. Rows are [label, QoQ %, YoY %]. Q2FY26 mining revenue and result are backed out of the reported
// +78.88% YoY mining result and the 21.95% year-ago segment margin (CompoundingAI).
const pch = (a, b) => r1((a / b - 1) * 100);
const mineY = { res: 194.26 / 1.7888 }; mineY.rev = mineY.res / 0.2195;
const ops = {
  verticalsHead: 'Lignite and mining segment, Q2FY27', geosHead: 'Profit and loss, Q2FY27', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    [`Lignite despatch (${act.mt.toFixed(2)} MT)`, pch(act.mt, Q1.mt), pch(act.mt, yq.mt)],
    ['Lignite despatch, September (0.72 MT)', null, 50.2],
    ['Lignite despatch, H1 (4.46 MT)', null, 28.5],
    [`Mining segment revenue (~₹${n0(act.mineRev)} cr)`, pch(act.mineRev, 841.01), pch(act.mineRev, mineY.rev)],
    ['Mining segment result (₹194 cr)', pch(194.26, 208.07), 78.9],
    ['Lignite list price, BA grade (Q2 average vs Q1)', 18.8, null],
  ],
  geos: [
    [`Revenue (₹${n0(act.rev)} cr)`, pch(act.rev, Q1.rev), pch(act.rev, yq.rev)],
    [`EBITDA (₹${n0(act.ebitda)} cr)`, pch(act.ebitda, Q1.ebitda), pch(act.ebitda, yq.ebitda)],
    ['Other expenses (₹166 cr)', 15.4, 41.6],
    [`Other income (₹${n0(act.oi)} cr; year-ago ex GST gain)`, pch(act.oi, Q1.oi), pch(act.oi, yq.oi)],
    [`PAT (₹${n0(act.pat)} cr; year-ago ex GST gain)`, pch(act.pat, Q1.pat), pch(act.pat, yq.pat)],
  ],
  kpis: [
    ['Lignite despatch (MT)', act.mt.toFixed(2), Q1.mt.toFixed(2), `Our path ~${est.mt.toFixed(2)} MT; H1 4.46 MT (+28.5%) vs the 9.7 MT FY27 target`],
    ['Lignite realisation, approx. (₹/t)', `~${n0(act.real)}`, `~${n0(Q1.real)}`, `+${Math.round((act.real / Q1.real - 1) * 100)}% QoQ vs +19% for the BA list price; our path ~₹${n0(est.real)}`],
    ['Mining EBITDA per tonne, approx. (₹)', `~${n0(act.ept)}`, `~${n0(Q1.ept)}`, `About a quarter of the ~₹${n0(act.real - Q1.real)}/t price rise reached EBITDA; our path ~₹${n0(est.ept)}`],
    ['Mining segment margin (%)', '24.0', '24.7', 'Q2FY26 22.0%; FY26 24.2%'],
    ['Power segment result (₹ cr)', '8.7', '(6.0)', 'First positive quarter since the Akrimota revamp; Q2FY26 (14.4), FY26 (79.6)'],
    ['Unallocable corporate expense (₹ cr)', '(52.2)', '(50.9)', 'Our FY27E corporate cost ₹180 cr, net of unallocated income'],
    ['Lignite list price, medium BA grade (₹/t)', '3,495', '3,145', 'Prices set on 17-Sep and (previous column) 17-Jun; ₹3,570 from 19-Oct, unchanged on 1-Nov'],
    ['H1 operating / free cash flow (₹ cr)', '672 / 376', '', 'H1 capex ~₹296 cr vs FY27E ₹1,300 cr at initiation'],
    ['Cash and bank / borrowings (₹ cr, 30-Sep)', '674 / 334', '540 / 317 (Mar-26)', 'Borrowings: GSFS loan for the power-plant revamp; GSFS deposits not reported'],
  ],
  src: [SRC.cai, SRC.coal, SRC.px, SRC.scr],
};

// No Q2FY27 earnings call was found; the company's words are from the 21-Oct-2026 release (new MD's first statement).
const quotes = [
  ['Ajay Bhadoo, Managing Director (21-Oct-2026)', 'Taking charge at GMDC, I am conscious that every rupee we return to the State is a return on Gujarat’s own mineral wealth, and it belongs to its people.', 'md'],
  ['Ajay Bhadoo, Managing Director (21-Oct-2026)', 'Our task now is to carry that discipline into the company’s next phase: strengthening our lignite business, advancing our coal and critical mineral projects, and growing responsibly so that GMDC continues to create lasting value for the state, our shareholders and the communities around our operations.', 'md'],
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
    ['Lignite despatch (MT)', OLD.mt, BL.ligniteMt],
    ['Lignite realisation (₹/t)', OLD.real, BL.ligniteReal],
    ['Mining EBITDA per tonne (₹)', OLD.ept, BL.miningEbitdaPerT],
    ['Capex (₹ cr)', OLD.capex, AS.capex],
    ['Tax rate (%)', OLD.tax, AS.taxRate],
  ],
};

const ev = V.blend.methods.find(m => m.key === 'ev'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const ch = i => r1((ne[i] / oe[i] - 1) * 100), chs = i => `${ch(i) >= 0 ? '+' : '−'}${Math.abs(ch(i)).toFixed(1)}%`;
const ncSep = (F.treasury[1] + F.treasury[2]) / 2, ebSep = (F.ebitda[1] + F.ebitda[2]) / 2;
const evNow = (PRICE * sh - ncSep) / ebSep; // what the price pays for Sep-28E EBITDA
const vb = (a, e) => Math.round((a / e - 1) * 100);
const out = {
  symbol: 'GMDCLTD', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: PRICE, priceDate: PRICE_DATE,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `More tonnes, less profit per tonne: lignite volume +38% but only a quarter of the price rise reached EBITDA. Target ₹${n0(V.tp)}, SELL retained`,
  verdict: `Revenue beat our path by ${vb(act.rev, est.rev)}% on volume, EBITDA by only ${vb(act.ebitda, est.ebitda)}%: realisation rose less than list prices and costs took most of the gain. We lift FY27E volume to the 9.7 MT target but cut profit per tonne; EPS ${chs(0)} / ${chs(1)} / ${chs(2)} (FY27-29E), target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${PRICE.toFixed(2)} the stock is ${Math.abs(Math.round(up))}% above our target: SELL.`,
  takeaways: [
    `Volume beat: lignite despatch ~${act.mt.toFixed(2)} MT (+${Math.round(pch(act.mt, yq.mt))}% YoY; −15% QoQ in the monsoon quarter) vs our ~${est.mt.toFixed(2)} MT; September alone 0.72 MT (+50%) and H1 4.46 MT (+28.5%), so the 9.7 MT FY27 target is in reach. Revenue ₹${n0(act.rev)} cr (+71% YoY, flat QoQ) was ${vb(act.rev, est.rev)}% above our ₹${n0(est.rev)} cr.`,
    `Price and cost missed: realisation ~₹${n0(act.real)}/t (+13% QoQ) against a 19% rise in the average list price and our ~₹${n0(est.real)}/t; mining EBITDA ~₹${n0(act.ept)}/t vs our ~₹${n0(est.ept)}/t (other expenses +15% QoQ). EBITDA ₹${n0(act.ebitda)} cr, flat QoQ; margin ${r1(mg(act))}% vs our ${r1(mg(est))}%, the second quarter at ~21% against 24-25% in FY24-25.`,
    `PAT ₹${n0(act.pat)} cr (+4.5% QoQ; −63% YoY reported, +45% before Q2FY26's ₹474 cr GST gain), ${vb(act.pat, est.pat)}% above our path on other income (₹84 cr) and volume. Power turned positive (segment result +₹8.7 cr). H1 capex was only ~₹296 cr.`,
    `What changed: FY27E despatch 9.7 MT (was 9.3), realisation ₹3,725/t (₹3,750), mining EBITDA ₹1,080/t (₹1,150); FY28-29E ₹50/t lower; tax 27% (25.5%); FY27E capex ₹1,000 cr (₹1,300 cr). The 10.5x Sep-28E EV/EBITDA is unchanged; target ₹${n0(V.tp)}.`,
  ],
  results, ops, quotes,
  view: [
    `Our initiation called FY27 a price year and asked how much of the lignite price rise would last and how much would reach profit. Q2 answers the second question badly. Realisation rose ~₹${n0(act.real - Q1.real)}/t QoQ, but mining EBITDA per tonne rose only ~₹${n0(act.ept - Q1.ept)}: diesel-linked overburden removal, ad valorem royalty and levies, and fixed costs spread over fewer monsoon tonnes took the rest. Group margin was ${r1(mg(act))}%, no better than Q1's, even though realisation is ~${Math.round((act.real / 2801 - 1) * 100)}% above FY26's average.`,
    `Volume is the good news. H1 despatch of 4.46 MT (+28.5%) shows Bhavnagar ramping up, and September's 0.72 MT was 50% above last year. We now model the company's 9.7 MT for FY27E (H2 5.24 MT, +19% YoY) and 10.5 / 11.2 MT for FY28-29E (was 9.3 / 10.2 / 11.0). List prices have not eased yet (BA grade +2% on 19-Oct; Tadkeshwar's grade +8% on 1-Nov), so we take H2 realisation at ~₹3,950/t and FY27E at ₹3,725/t; FY28-29E stay at ₹3,375 / 3,200, as the imported-coal spike that lifted them should fade, as it did in FY24.`,
    `Profit per tonne is the cut: mining EBITDA ₹1,080/t for FY27E (H1 ~₹995, H2 ~₹1,150 on higher volume and price) and ₹960 / 890 for FY28-29E, ₹50/t below our initiation path. Revenue rises ${r1((F.sales[0] / old.sales[0] - 1) * 100)}% for FY27E, but EBITDA falls ${Math.abs(r1((F.ebitda[0] / old.ebitda[0] - 1) * 100))}% to ₹${n0(F.ebitda[0])} cr (${r1(F.ebitda[0] / F.sales[0] * 100)}% margin); with a 27% tax rate (H1 27.5%), EPS falls ${Math.abs(ch(0))}%, ${Math.abs(ch(1))}% and ${Math.abs(ch(2))}% for FY27-29E. Slower capex (₹1,000 cr in FY27E, ₹300 cr moved to FY28E) keeps more cash in FY27 but changes little by Sep-28.`,
    `Why still SELL: the stock has fallen ${Math.round((1 - PRICE / prev.price) * 100)}% since our initiation, yet at ₹${PRICE.toFixed(2)} it pays ~${r1(evNow)}x Sep-28E EBITDA against our 10.5x, for earnings that fall after FY27 as prices normalise while ~₹5,000 cr of capex over FY27-29E turns net cash into net debt (~₹${n0(-ncSep)} cr by Sep-28E). The bull case (₹${n0(SC.bull.tp)}) needs prices to hold at today's lists for three years.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, less net debt ₹${n0(-ncSep)} cr`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%; a floor: capex absorbs the cash flow`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (10.5x Sep-28E EV/EBITDA: GMDC's own one-year-forward median since Apr-2021, trough years left out, moved with the mining and steel peers; the street and Nuvama, the only covering broker, value GMDC on EV/EBITDA). A month on, only the earnings change and nothing rolls forward. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(r1(up))}% below the 2-Nov-2026 close of ₹${PRICE.toFixed(2)}. The stock fell 6.2% on results day (₹438.75 to ₹411.65 on 30-Oct) and rose 3.1% on 2-Nov.`,
    scen: [['Bear', SC.bear.tp, '6x (Nuvama\'s multiple): the coal spike reverses as in FY24 (~₹3,000/t), new mines slip on land, diesel stays high'], ['Base', V.tp, '10.5x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '14.5x: prices hold at Oct-2026 lists, ~12 MT by FY29, Akrimota above 60% PLF']],
  },
  risks: [
    'Upside: imported coal and gas stay high and list prices keep rising (each ₹100/t on ~10 MT ≈ ₹100 cr of revenue, ~₹40 cr of EBITDA at Q2\'s pass-through).',
    'Upside: volumes run above target as Bhavnagar ramps, or Akrimota reaches 75-80% availability; critical-mineral news (rare earths at Ambadungar, copper) can re-rate the stock regardless of lignite earnings.',
    'Downside: costs (diesel, royalty, contractors) keep absorbing price, or prices are cut when imported coal eases.',
    'Capex: land (~45% of the plan) and rehabilitation delay new mines; Odisha coal (Baitarani West, first output Q4FY27) slips; state-directed spending earns less than its cost of capital.',
    'Policy: GST, royalty or cess changes on lignite; the Government of Gujarat (74%) sets dividends and projects.',
  ],
  estimates,
  keyFinNote: 'FY26 PAT and EPS include the ₹523 cr GST input-credit gain (₹374 cr after tax; EPS ₹18.3 before it), and historical DPS is Screener\'s payout ratio applied a year late (FY26 actual ₹9.50, FY25 ₹10.10); FY27-29E DPS at a 40% payout.',
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 30-Oct-2026 results (BSE filing, as reported on results day), results-day news and analysis, the Ministry of Coal\'s September 2026 lignite statistics, GMDC\'s lignite price notices to 1-Nov-2026, its 21-Oct-2026 press release, and the 2-Nov closing price (Screener.in daily series). No Q2FY27 earnings call and no pre-results consensus were found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`GMDCLTD Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est mt ${est.mt.toFixed(2)} real ${Math.round(est.real)} ept ${Math.round(est.ept)} rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.mt.toFixed(2)}/${Math.round(act.real)}/${Math.round(act.ept)}/${act.rev}/${Math.round(act.ebitda)}/${act.pat}; EPS chg ${ch(0)} ${ch(1)} ${ch(2)}; EV now ${r1(evNow)}x`);

// Premier Energies report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// cells & modules, transformers & new businesses, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street,
// valuation, verdict, glossary, statement notes). Shared inputs in PREMIERENE.ctx.js / ctx2.js. Forecast figures are live tokens.
const X = require('./PREMIERENE.ctx');
const { F, V, A, n0, n1, SA, SQ, QL, b, price, MULT, epsSep, evMULT, EVS, sectorEv, ebSep, evNow, fwdEv, MIN_BOOK, rating, latest, medTp, fwdNow, fwd27, mv, Q1, streetEps, ncSep27 } = X;
const P2 = require('./PREMIERENE.part2'), P3 = require('./PREMIERENE.part3'), P4 = require('./PREMIERENE.part4'), P5 = require('./PREMIERENE.part5'), P6 = require('./PREMIERENE.part6');
const peMult = MULT.base, evMult = evMULT.base;
const dcfR = Math.round(mv('dcf').value / 10) * 10;
const gap = i => { const y = ['FY27E', 'FY28E'][i], g = streetEps(y).map(e => Math.round((1 - F.eps[i] / e) * 100)).sort((a, c) => a - c); return `${g[0]}-${g.at(-1)}%`; };

const cover = {
  headline: 'Premier Energies: the best-run cell maker in India\'s DCR market, priced for a margin that rivals are coming for',
  lead: `Premier Energies makes solar cells (3.6 GW, going to 10.6 GW as a 7 GW TOPCon line starts in Sep-2026) and modules (11.1 GW) and, since Apr-2026, transformers (Transcon, 51%). FY26 revenue rose 20% to ₹${n0(A.sales[b])} cr at a 30.4% EBITDA margin, because India's DCR schemes and ALMM rules need Indian cells and few companies can make them. Q1FY27 held up: revenue +35%, margin ${Q1.opEbitdaMargin}%, order book ₹${n0(Q1.orderBook)} cr. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, ${gap(0)} below the two brokers that publish FY27E EPS and ${gap(1)} below on FY28E, because we let the margin fall to ~24% by FY29E as rivals' cell lines come on and depreciation nearly quadruples. Like the street, we value Premier on **EV/EBITDA**: **${evMult}x** (Premier's ${n1(EVS.med)}x one-year-forward EV/EBITDA median since Mar-2025, adjusted ${sectorEv >= 0 ? 'up' : 'down'} ${Math.abs(sectorEv).toFixed(1)}% for the peers' move over the same window) on **Sep-28E EBITDA of ₹${n0(ebSep)} cr**, less net debt (₹${n0(-ncSep27)} cr at Sep-27E) and minorities (₹${n0(MIN_BOOK)} cr), gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The street (11-14x FY28E) has a median target of ₹${n0(medTp)}. Cross-checks: P/E (${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}) ₹${n0(mv('pe').value)}; DCF only ₹${n0(dcfR)}, because we fade the margin to 15%. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Cells are the margin, and Premier has them', p: `Under ALMM List-II and the DCR schemes, profit has moved from modules (~250 GW of Indian lines for ~60 GW of demand) to cells. Premier's 3.6 GW of cells ran at 92% in Q1FY27, its margin held at 29-30% while rivals' fell, and the 7 GW Naidupeta line (built ~35% below the industry's capex per GW) takes it to 10.6 GW, roughly matching its 11.1 GW of modules.` },
    { h: 'But the rent is temporary', p: `DCR modules sell at ~22-24.5 cents/Wp (Q1FY27 call) against a non-DCR market where 'margins have almost completely vanished'. Every large rival is adding ALMM-II cells; brokers already model the margin falling to 24-27% by FY28 (MOSL, PL). We take it to {{F.ebitdaMargin.1|pct}} in FY28E and {{F.ebitdaMargin.2|pct}} in FY29E.` },
    { h: 'A big capex step, now debt-funded', p: `~₹12,000 cr over FY26-28 into cells, wafers (10 GW, Dec-2027/Dec-2028), BESS, inverters, frames and transformers. Net debt went from ₹1,046 cr (Mar-26) to ₹1,642 cr (Jun-26); depreciation goes from ₹452 cr (FY26) to ~₹1,000 cr a year from H2FY27. Exports are near zero after US duties, so this is a bet on Indian DCR demand.` },
    { h: 'Valuation: below its own history, if the ramp works', p: `At ₹${n0(price)} the stock trades at ${n1(evNow)}x our FY27E EV/EBITDA and ${n1(fwd27)}x / ${n1(fwdNow)}x our FY27E / FY28E EPS, below its ${n1(EVS.med)}x forward EV/EBITDA median since Mar-2025. The rule gives ${evMult}x and {{dcf.tp|inr}}; P/E gives ₹${n0(mv('pe').value)}. The upside rests on the 7 GW line ramping and margins easing only gradually; the DCF (₹${n0(dcfR)}) shows how little is left if the DCR rent fades fast.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): first revenue from the 7 GW Naidupeta cell line and the margin through the non-DCR rush.',
    'Ramp of the 7 GW line: 50-60% utilisation by Nov-2026 and ~70% in the Mar-2027 quarter (guided); ALMM-II listing of its cells.',
    'End of the ALMM-II exemption for C&I and non-subsidy rooftop projects (Dec-2026): DCR demand from Jan-2027; PM Surya Ghar and KUSUM successor schemes after Mar-2027.',
    'Transcon\'s 10 GVA HV/EHV plant (COD Jul-Sep 2026) and type tests; BESS and inverter technology partners (due within months of Aug-2026).',
    'Use of the ₹5,000 cr equity enabling resolution; the US cell JV (Heliene) and a European sales office.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const ob = SQ.filter(q => q.orderBook);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: 10x in four years; +53% / +46% / +12% in FY27-29E', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'line', title: 'Quarterly EBITDA margin: 29-33% for seven quarters', unit: 'Operating EBITDA margin (%)', x: QL, series: [{ name: 'EBITDA margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', min: 15, max: 36, source: 'Screener.in' },
    ] },
    { pair: [
      { type: 'column', title: 'Revenue mix: modules up, external cells down to 20% in FY26', unit: '₹ crore', x: ['FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Cells', values: [SA[5].cells, SA[6].cells, Q1.mix.cells], fmt: 'num' }, { name: 'Modules', values: [SA[5].modules, SA[6].modules, Q1.mix.modules], fmt: 'num' }], labels: 'all', source: 'AR FY26 note 23; PL (7-Aug-2026) for Q1FY27' },
      { type: 'column', title: 'Order book: ₹15,000 cr, 58% cells, 40-45% for FY28', unit: 'Order book (₹ crore)', x: ob.map(q => q.q), series: [{ name: 'Order book', values: ob.map(q => q.orderBook), fmt: 'num' }], labels: 'all', source: 'Company calls and presentations' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹33 in FY26, growth slows as depreciation rises', unit: 'EPS after minorities (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Cell capacity triples: 3.6 GW to 10.6 GW', unit: 'GW (year end)', x: ['Mar-25', 'Mar-26', 'Sep-26 (planned)'], series: [{ name: 'Cells', values: [2, 3.6, 10.6], fmt: 'n1' }, { name: 'Modules', values: [5.1, 11.1, 11.1], fmt: 'n1' }], labels: 'all', source: 'Company presentations (Q4FY26, Q1FY27)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since listing: ${n1(Math.min(...fwdEv.map(x => x[1])))}-${n1(Math.max(...fwdEv.map(x => x[1])))}x; ${n1(EVS.med)}x median since Mar-2025`, unit: 'EV ÷ next full-year EBITDA (x)', x: fwdEv.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: fwdEv.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: EVS.med, text: `Since Mar-2025: ${n1(EVS.med)}x` }, { v: evMult, text: `Our target: ${evMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices plus the 30-Sep-2026 close; EV incl. minorities at book; reported EBITDA, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Feb-Aug 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes, Trendlyne and Business Today (Feb-Aug 2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.cells, P3.newbiz, P3.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

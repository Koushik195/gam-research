// DCM Shriram report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, Chemicals & Vinyl, sugar, other segments, moat, Q1FY27, earnings quality, ownership, governance, forecasts,
// valuation, risks, glossary, statement notes). Shared inputs in DCMSHRIRAM.ctx.js / ctx2.js. As of 30-Sep-2026.
const X = require('./DCMSHRIRAM.ctx2');
const { F, V, SC, n0, n1, price, mv, MULT, HB, sEv, ebSep, rating, SET_EV, SETS, MOVES, shortName, SEGF, YRS, fy26, fy25, SENS, val, pc1, evFY27, evFY28, sotpVal, exFy24, MAT, ndSep27 } = X;
const P2 = require('./DCMSHRIRAM.part2'), P3 = require('./DCMSHRIRAM.part3'), P4 = require('./DCMSHRIRAM.part4'), P5 = require('./DCMSHRIRAM.part5'), P6 = require('./DCMSHRIRAM.part6');

const cover = {
  headline: 'A low-cost chlor-alkali, sugar and farm-inputs group halfway back from its FY24 trough; our rule gives {{dcf.upside|chg}} to {{dcf.tp|inr}}, a BUY only by a small margin',
  lead: `DCM Shriram makes caustic soda, chlorine derivatives and PVC on captive coal power in Gujarat and Rajasthan, sugar and ethanol in four UP mills, urea at Kota, Fenesta windows, seeds and crop inputs. EBITDA fell from ₹1,796 cr (FY22) to ₹991 cr (FY24) with the caustic price and was ₹1,497 cr in FY26; the ₹4,900 cr capex wave of FY23-26 is done. We forecast EBITDA of ₹${n0(F.ebitda[0])} / ${n0(F.ebitda[1])} / ${n0(F.ebitda[2])} cr and EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E (no one-offs). ${MULT.base}x Sep-28E EBITDA (own forward median ${n1(HB.med)}x × the chemicals set's ${pc1(SET_EV)}) less net debt gives {{dcf.tp|inr}}.`,
  arguments: [
    { h: 'Volumes are in place; price is not', p: `Caustic sales rose 12% in FY26 on the Bharuch expansion, and ECH, epoxy (HSCL) and aluminium chloride now use the group's own chlorine. But the ECU was ₹${n0(fy26.ecu)}/t in FY26, barely above FY25, and the Q1FY27 spike to ₹35,761 was "just below ₹30,000" by late July. Every ₹1,000/t is ~₹80 cr of EBITDA.` },
    { h: 'The agri businesses steady the group, not drive it', p: `Sugar & ethanol (₹${n0(fy26.sugarEbitda)} cr PBDIT), SFS (₹${n0(fy26.sfsEbitda)} cr), urea and Bioseed are ~47% of segment PBDIT, but their prices are set by government and weather. Fenesta (+28% revenue in FY26) is the only growth brand, and the March-2025 restructuring review (application intended within FY27) is about these businesses.` },
    { h: 'One-offs flatter reported EPS', p: `FY26 EPS was ₹54.7 reported but ₹40.6 before a ₹239 cr deferred-tax credit; Q1FY27 booked ₹474 cr of 80-IA tax credits and a ₹79 cr gain (normal PAT ₹147 cr). The lasting benefit is a 25.17% tax rate from FY27 and ₹376 cr of MAT credit, which we value at ₹${MAT.pv} cr.` },
    { h: 'Valuation: a thin BUY that depends on how the history is read', p: `At ₹${price} the stock trades at ${n1(evFY27)}x FY27E and ${n1(evFY28)}x FY28E EBITDA. Leaving out the FY24-forward points of the history would give ${SENS.exFy24}x and ₹${n0(val(SENS.exFy24))}, a HOLD; the DCF gives ₹${n0(mv('dcf').value)}. No broker note was current on 30-Sep-2026.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' }, { k: 'Balance sheet', v: 'GREEN' }, { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Governance', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether the ECU held near ₹30,000 and how ECH and epoxy ramped.',
    'Restructuring: a board decision on demerging the agri-input and building-material businesses (management intends to apply within FY27).',
    'PVC minimum import price (six months from July 2026): renewal or lapse.',
    'UP cane price for the 2026-27 season and ethanol prices for ESY 2026-27.',
    'Capex falling to ~₹1,000 cr in FY27 and net debt down ~₹200 cr by March 2027 (management).',
  ],
};

const segEb = k => [fy25[k + 'Ebitda'], fy26[k + 'Ebitda'], ...SEGF[k].adjEbitda].map(Math.round);
const SG = [['Chemicals & Vinyl', k => segEb('chem').map((v, i) => v + segEb('vinyl')[i])], ['Sugar & ethanol', () => segEb('sugar')], ['Agri inputs (SFS, Bioseed, urea)', () => segEb('sfs').map((v, i) => v + segEb('bio')[i] + segEb('fert')[i])], ['Fenesta', () => segEb('fen')]];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 4 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Segment PBDIT: Chemicals & Vinyl does the moving', unit: 'Segment PBDIT (₹ crore, before unallocated costs); FY25-26 actual, FY27-29E GAM', x: ['FY25', 'FY26', ...YRS], series: SG.map(([name, f]) => ({ name, values: f(), fmt: 'num' })), labels: 'none', source: 'Q4FY26 presentation; GAM Research' },
      { type: 'line', title: 'ECU: ₹25,900-33,500 a tonne for two years, then a Q1FY27 spike that faded by late July', unit: 'Electrochemical unit realisation (₹ per tonne)', x: X.SQ.map(q => q.q), series: [{ name: 'ECU', values: X.SQ.map(q => q.ecu), fmt: 'num' }], labels: 'all', source: 'Quarterly results presentations' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(sEv.at(-1)[1])}x now vs a ${n1(HB.med)}x median since Apr-2021`, unit: 'EV ÷ next full-year EBITDA (x), weekly', x: sEv.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: sEv.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in; GAM FY27-28E' },
      { type: 'hbar', title: 'Target, cross-checks and scenarios', unit: '₹ per share', x: ['Bear case', 'DCF', 'Ex-FY24 history', 'CMP', 'Peer SOTP', 'GAM target', 'Bull case'], series: [{ name: 'Value', values: [SC.bear.tp, Math.round(mv('dcf').value), val(SENS.exFy24), price, sotpVal, V.tp, SC.bull.tp], fmt: 'num' }], labels: 'all', source: 'GAM Research' },
    ] },
  ],
};

const fixGam = blocks => blocks.map(b => {
  const rows = b.exhibit?.rows; if (!rows || !/street values/.test(b.exhibit.title)) return b;
  return { exhibit: { ...b.exhibit, rows: rows.map(r => (r.hl ? { ...r, cells: r.cells.map((c, i) => (i === 4 ? `**${MULT.base}x EV/EBITDA**` : i === 5 ? '**Sep-28E (½ FY28E + ½ FY29E)**' : c)) } : r)) } };
});
const valuation = { ...P5.valuation, blocks: [...fixGam(P5.valuation.blocks), ...P6.valuationTail] };

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.chemicals, P3.sugar, P3.others, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, p.ownershipBase, P4.governance, P5.forecasts, valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

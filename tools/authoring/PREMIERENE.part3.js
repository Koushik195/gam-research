// Premier Energies report, part 3: cells & modules (mix, capacity roadmap), transformers and new businesses, moat scorecard.
const X = require('./PREMIERENE.ctx');
const { C, D, n0, n1, SQ, Q1, FY26, BL, TR, MIN_BOOK } = X;
const CAP = C.capacity, prod = SQ.filter(q => q.cellProdMW);

const cells = {
  id: 'cells', nav: 'Cells & modules', kicker: 'Core business', title: 'Cells and modules: cells are the margin; the 7 GW line decides FY28',
  blocks: [
    { p: `The economics are set by the DCR rules. A DCR module (Indian cells inside) sold for ~24-24.5 US cents/Wp to rooftop buyers and ~22 cents to KUSUM projects in Q1FY27, less to C&I; merchant DCR cells sold for 13.5-14 cents (Q4FY26 call); non-DCR modules are a glutted market where, the MD said, 'non-DCR business is not profitable as we speak'. So a gigawatt of Premier's own cells, sold either as cells or inside its DCR modules, earns far more than a module assembled from bought cells. Premier does not disclose margins by product, but its 29-30% group margin, with cells running at ${Q1.cellCuf}% utilisation and modules at ${Q1.moduleCuf}% in Q1FY27, shows where the money is.` },
    { p: `The mix is shifting. External cell sales were ₹${n0(FY26.revenueSplit.cellsMfg + FY26.revenueSplit.cellsTraded)} cr in FY26 (20% of revenue) and ₹${n0(Q1.mix.cells)} cr in Q1FY27 (${Q1.mix.cellsPct}%); cells are ${Q1.obCellsPct}% of the ₹${n0(Q1.orderBook)} cr order book because cell contracts run into FY28-29 at variable prices (wafer, silver and FX linked). Once the 7 GW line runs, Premier will have ~10.6 GW of cells for 11.1 GW of modules and 'will not have a lot of cells to sell' (MD): the policy is 50:50 cells sold vs used today, shifting towards own DCR modules. Our build: cells sold outside ₹${n0(BL.FY27E.cells)} / ${n0(BL.FY28E.cells)} / ${n0(BL.FY29E.cells)} cr and modules ₹${n0(BL.FY27E.modules)} / ${n0(BL.FY28E.modules)} / ${n0(BL.FY29E.modules)} cr in FY27-29E.` },
    { pair: [
      { type: 'column', title: 'Cell output at 92% utilisation; modules at 63%', unit: 'MW per quarter', x: prod.map(q => q.q), series: [{ name: 'Cells', values: prod.map(q => q.cellProdMW), fmt: 'num' }, { name: 'Modules', values: prod.map(q => q.modProdMW), fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations; MOSL (CUF)' },
      { type: 'column', title: 'Order book: cells 58%, modules 40%, transformers 2%', unit: '% of ₹15,000 cr (Jun-2026)', x: ['Cells', 'Modules', 'Transformers'], series: [{ name: 'Share', values: [Q1.obCellsPct, Q1.obModulesPct, Q1.obTransformersPct], fmt: 'pct0' }], labels: 'all', source: 'Q1FY27 presentation slide 16' },
    ] },
    { exhibit: { type: 'table', title: 'Capacity today and the roadmap (dated)', head: ['Product', 'Mar/Jun-2026', 'Planned', 'Timing'], wide: [3], rows: CAP, source: 'Q4FY26 deck slides 19-22; Q1FY27 deck slides 3, 14-16; AR FY26 p.44; Q4FY26 and Q1FY27 calls' } },
    { callout: `**Our view:** the 7 GW line is the swing factor for FY28. Management has a record of ramping cell lines fast (TOPCon at 90%+ within months of Jun-2025), and it says rivals' lines are slow to ramp. We assume ~2 GW of new-line output in FY27 and ~80% utilisation in FY28, and a group margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} in FY27-28E: below the 29-30% guidance because DCR prices should ease as ALMM-II supply grows.` },
  ],
};

const newbiz = {
  id: 'newbiz', nav: 'Transformers & new businesses', kicker: 'Adjacencies', title: 'Transformers, wafers, storage and the US: one profitable acquisition and several plans',
  blocks: [
    { p: `**Transformers (Transcon, 51%).** Bought for ₹${n0(TR.perSharePaid * TR.sharesHeld / 1e7)} cr in two tranches (Dec-2025, Apr-2026). FY26 revenue ₹${n0(FY26.transcon.fy26Revenue)} cr (+58%), EBITDA ₹${n0(FY26.transcon.fy26Ebitda)} cr, PAT ₹${n0(FY26.transcon.fy26Pat)} cr, net worth ₹${n0(FY26.transcon.fy26NetWorth)} cr; Q1FY27 revenue ₹${n0(Q1.segments.transformers.rev)} cr at a ${n1(Q1.segments.transformers.opEbitda / Q1.segments.transformers.rev * 100)}% operating margin. Capacity goes from 6.75 to 16.75 GVA with the 10 GVA Neotrafo HV/EHV plant (up to 400 kV; COD Jul-Sep 2026); type testing takes 6-12 months and full ramp ~2 years. Management expects revenue to more than treble from FY26 in three years at margins a little above the industry's ~15%. We model ₹${n0(BL.FY27E.transformers)} / ${n0(BL.FY28E.transformers)} / ${n0(BL.FY29E.transformers)} cr. The 49% outside holders are deducted in our valuation (~₹${n0(TR.bookNci)} cr, estimated book; total minorities ₹${n0(MIN_BOOK)} cr).` },
    { p: `**Ingot-wafers.** 10 GW at Naidupeta: 5 GW by Dec-2027, 5 GW by Dec-2028; first machinery ordered. This is mainly cost and compliance (ALMM-III from mid-2028), not new revenue. **BESS.** 12 GWh planned, 6 GWh phase 1 (land bought, construction started); technology partner due within two to three months of the Aug-2026 call; management is 'going slow' until BESS localisation rules are final. **Inverters.** 3 GW planned; the KSolare acquisition was dropped in Apr-2026; a JV (SMA SGS first preference) is being negotiated. **Frames.** 18,000 MTPA (80% subsidiary), mostly captive. **US and Europe.** A US cell JV with Heliene (paused, restarted; output 24-30 months after go-ahead) and a European office. We put only ₹${n0(BL.FY27E.newbiz)} / ${n0(BL.FY28E.newbiz)} / ${n0(BL.FY29E.newbiz)} cr of revenue on EPC and the new products in FY27-29E.` },
    { callout: '**Our view:** Transcon is a real business bought at a full price (implied ~₹980 cr post-money for a company with ₹45 cr of FY26 PAT) that should grow fast on new capacity. The rest is optionality funded by debt; BESS assembly in particular is a low-margin, Chinese-cell-dependent business until localisation rules arrive.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat scorecard', title: 'Competitive advantage: execution and cost, yes; a durable moat, not yet',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Strength', 'Evidence'], wide: [2], rows: D.moat, source: 'Company filings and calls; GAM Research' } },
    { callout: '**Verdict: narrow, policy-dependent advantage.** Premier runs its cell lines better than most Indian peers and builds them cheaper, which matters while Indian cells are scarce. But the scarcity is created by rules, and the global cost leader is China; once India has enough ALMM-II cells, DCR cells and modules become a commodity again. If Premier has a moat, it is the cost and speed to stay ahead of each new rule (cells now, wafers next).' },
  ],
};

module.exports = { cells, newbiz, moat };

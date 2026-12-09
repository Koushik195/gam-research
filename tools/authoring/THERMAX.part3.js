// Thermax report, part 3: one chapter per segment (Industrial Products, Industrial Infra, Green Solutions, Chemicals) and the moat.
const X = require('./THERMAX.ctx');
const { C, BL, n0, n1, SA, SQ, QL, A26, A25, A24, A23, Q1 } = X;
const H = SA.filter(a => a.ipRev), HY = H.map(a => a.fy), FY = ['FY27E', 'FY28E', 'FY29E'];
const line = (k, key) => [...H.map(a => Math.round(a[k])), ...FY.map(y => BL[y][key])];
const g = (key, y, prev) => Math.round((BL[y][key] / prev - 1) * 100);
const q1 = C.q1fy27.seg;

const products = {
  id: 'products', nav: 'Industrial Products', kicker: 'Segment 1', title: 'Industrial Products: steady double-digit growth at a 10-12% margin; Q1FY27 hit by steel and shipping',
  blocks: [
    { p: `Revenue grew from ₹${n0(A23.ipRev)} cr (FY23) to ₹${n0(A26.ipRev)} cr (FY26), 15% a year, and segment PBIT from ${n1(A23.ipMargin)}% to ${n1(A24.ipMargin)}% (FY24) and ${n1(A25.ipMargin)}% (FY25) before ${n1(A26.ipMargin)}% in FY26 (mix: more lower-margin water and air-pollution work, fewer high-margin exports, and Danstoker shipping more oil-and-gas than biomass boilers; Q4FY26 call). Q1FY27 revenue was ₹${n0(q1.ip[0])} cr (+11%) but PBIT fell to ${n1(q1.ip[1] / q1.ip[0] * 100)}% from ${n1(q1.ip[3] / q1.ip[2] * 100)}%: ~₹300 cr of finished goods, many for the Middle East, were not collected as freight costs spiked, and steel plate jumped ~18% in two months (Q1FY27 call).` },
    { pair: [
      { type: 'column', title: 'Industrial Products revenue: +12-13% a year on our numbers', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: [...HY, ...FY], series: [{ name: 'Revenue', values: line('ipRev', 'products'), fmt: 'num' }], labels: 'all', source: 'AR segment notes; GAM estimates' },
      { type: 'line', title: 'Segment PBIT by quarter: Q4 is always the best', unit: 'Segment PBIT / revenue (%)', x: QL, series: [{ name: 'Industrial Products', values: SQ.map(q => q.ipMargin), fmt: 'pct' }], labels: 'all', min: 0, max: 18, source: 'Quarterly presentations' },
    ] },
    { callout: `**Our forecast:** revenue +${g('products', 'FY27E', A26.ipRev)}% / +${g('products', 'FY28E', BL.FY27E.products)}% / +${g('products', 'FY29E', BL.FY28E.products)}% (₹${n0(BL.FY27E.products)} / ₹${n0(BL.FY28E.products)} / ₹${n0(BL.FY29E.products)} cr), with the margin back to ~11% from FY28 as the cooling and US backlog (higher margin) ships. Management expects pressure in Q2 and recovery in Q3-Q4 (Q1FY27 call). The risk is mix: water and air-pollution control grow faster but earn less than boilers and cooling.` },
  ],
};

const infra = {
  id: 'infra', nav: 'Industrial Infra', kicker: 'Segment 2', title: 'Industrial Infra: a good order book behind a bad legacy; we assume 10% EBITDA only from FY28',
  blocks: [
    { p: `Revenue was ₹${n0(A24.infraRev)} cr (FY24), ₹${n0(A25.infraRev)} cr (FY25) and ₹${n0(A26.infraRev)} cr (FY26); PBIT ${n1(A24.infraMargin)}%, ${n1(A25.infraMargin)}% and ${n1(A26.infraMargin)}%. The losses came from a few contracts won in FY22-23: the ~₹${n0(C.legacy.orderValue)} cr NRL bio-refinery project for a government customer (now loss-making by ~₹${n0(C.legacy.lossOnProject)} cr in all, ${C.legacy.invoiced}% invoiced, after its engineering partner sent late design changes in Jun-2026), FGD projects and Bio-CNG plants with performance guarantees. Q1FY27 PBIT was a ₹${n0(-q1.infra[1])} cr loss after the ₹${n0(Q1.costOverrun)} cr charge; excluding it the segment earned ~${n1((q1.infra[1] + Q1.costOverrun) / q1.infra[0] * 100)}%. Management: "it was a mistake ... not one that we have remotely done in the last 3 years"; government work left in the book is ₹300-400 cr (Q1FY27 call).` },
    { pair: [
      { type: 'column', title: 'Industrial Infra revenue (new basis from FY27E, ex Bio-CNG)', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: [...HY, ...FY], series: [{ name: 'Revenue', values: line('infraRev', 'infra'), fmt: 'num' }], labels: 'all', source: 'AR segment notes; GAM estimates' },
      { type: 'column', title: 'Orders booked by quarter: the supercritical order in Q4FY26', unit: 'Industrial Infra order booking (₹ crore)', x: QL, series: [{ name: 'Orders', values: SQ.map(q => q.infraOB), fmt: 'num' }], labels: 'all', source: 'Quarterly presentations' },
    ] },
    { callout: `**Our forecast:** revenue (ex Bio-CNG, FY26 ~₹4,100 cr) ₹${n0(BL.FY27E.infra)} / ₹${n0(BL.FY28E.infra)} / ₹${n0(BL.FY29E.infra)} cr as the ₹${n0(C.q1fy27.segBook.infra[1])} cr backlog (incl. the supercritical boiler over 40-45 months) executes. Management now sees "line of sight" to 10%+ EBITDA in this segment once legacy work ends (Q1FY27 call); we assume it only from FY28, and a further small overrun in H2FY27 is inside our 8.4% group margin.` },
  ],
};

const green = {
  id: 'green', nav: 'Green Solutions', kicker: 'Segment 3', title: 'Green Solutions: one good business (TOESL), one Thermax wants to exit (FEPL), and the debt',
  blocks: [
    { p: `**TOESL** builds, owns and runs biomass steam and utility plants on customers' sites, selling the output under contracts of about ten years: FY26 revenue ₹${n0(C.green.toeslRevenue)} cr, profit ₹${n1(C.green.toeslPat)} cr, net worth ₹${n0(C.green.toeslNetWorth)} cr (AR FY26, AOC-1). Its largest-ever order (₹120 cr+ with a ten-year revenue outlook of ~₹2,000 cr) came in Q1FY27 and management sees it reaching ₹800-1,000 cr of revenue in two years. **FEPL** builds group-captive wind and solar parks through special-purpose companies (69-100% owned, the rest held by the captive customers as the rules require): ~250 MW on ground (Q4FY26 call), SPV assets of ₹191-672 cr each. FEPL lost money in FY26 after a contractor failed on a southern project, and ₹20 cr in Q1FY27 as two completed Tamil Nadu plants waited for approval to export power. Management: "FEPL overall ... was not the right business for Thermax"; a partner is to take "substantial majority" in FY27 (Q1FY27 call).` },
    { pair: [
      { type: 'column', title: 'Green Solutions revenue and PBT by quarter', unit: '₹ crore (PBT after allocated interest)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.greenRev), fmt: 'num' }, { name: 'PBT', values: SQ.map(q => q.greenRes), fmt: 'num' }], labels: 'none', source: 'Quarterly presentations (Q1FY27 includes Bio-CNG)' },
      { type: 'column', title: 'Assets vs profit: ₹3,398 cr employed for ~₹0 PBT', unit: 'FY26 (₹ crore)', x: ['Segment assets', 'Segment liabilities', 'Net assets', 'Allocated interest', 'Segment PBT'], series: [{ name: 'FY26', values: [C.green.segAssets, C.green.segLiab, C.green.segAssets - C.green.segLiab, C.green.allocInterest, Math.round(A26.greenRes)], fmt: 'num' }], labels: 'all', source: 'AR FY26 note 33' },
    ] },
    { callout: `**How we value it:** inside the consolidated P/E, as ICICI Securities does; since the segment earns ~zero, the P/E gives it ~zero value. PL instead adds Green at 5x its book and MOSL values the core separately. Adding Green at 1x its FY26 net assets (₹${n0(X.GREEN.book)} cr, ₹${n1(X.GREEN.ps)} a share) to our P/E value gives ₹${n0(X.GREEN.value)}; at PL's 5x, ₹${n0(X.GREEN.pl5x)} (valuation chapter). A FEPL sale at book would cut debt and capex but change EPS little; a sale below book would mean a write-down.` },
  ],
};

const chem = {
  id: 'chem', nav: 'Chemicals', kicker: 'Segment 4', title: 'Chemicals: margin halved in FY26 on raw materials, recovering in Q1FY27',
  blocks: [
    { p: `Chemicals revenue has been flat at ₹${n0(A23.chemRev)}-${n0(A25.chemRev)} cr since FY23; PBIT was ${n1(A24.chemMargin)}% in FY24 and ${n1(A25.chemMargin)}% in FY25, then ${n1(A26.chemMargin)}% in FY26 as styrene and other inputs spiked with the West Asia conflict and the new Jhagadia resin capacity added depreciation (segment depreciation ₹${n0(A25.chemDep)} cr to ₹${n0(A26.chemDep)} cr). Q1FY27: revenue ₹${n0(q1.chem[0])} cr (+33%), PBIT ${n1(q1.chem[1] / q1.chem[0] * 100)}%. Management expects "at least 20%" growth in FY27 but worries about the US tariff and Chinese competition in export resins (Q1FY27 call).` },
    { pair: [
      { type: 'column', title: 'Chemicals revenue: +16% / +12% / +12% on our numbers', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: [...HY, ...FY], series: [{ name: 'Revenue', values: line('chemRev', 'chem'), fmt: 'num' }], labels: 'all', source: 'AR segment notes; GAM estimates' },
      { type: 'line', title: 'Segment PBIT by quarter: 5% in Q3-Q4FY26, 11% in Q1FY27', unit: 'Segment PBIT / revenue (%)', x: QL, series: [{ name: 'Chemicals', values: SQ.map(q => q.chemMargin), fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: 'Quarterly presentations' },
    ] },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat scorecard', title: 'A real franchise in industrial heat and cooling; no moat in projects',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Evidence', 'Score'], wide: [1], rows: [
      ['Brand and installed base in boilers, heaters, chillers', 'Six decades in Indian process heat; service and spares on a large base; 18 plants, sales in 30+ countries (Q1FY27 presentation)', 'Strong'],
      ['Technology in cooling and heat pumps', 'Absorption and hybrid cooling for co-located data-centre power with "one to two" global competitors (Q1FY27 call)', 'Moderate, rising'],
      ['Large boilers (TBWES)', 'Supercritical boilers with B&W engineering; few Indian suppliers (BHEL, L&T, ISGEC)', 'Moderate'],
      ['Water, air-pollution control, chemicals', 'Standard configurations; competitive pricing; Chinese competition in resins', 'Weak'],
      ['Project execution', 'Repeated overruns FY24-Q1FY27; management concedes the record', 'Weak today'],
      ['Annuity contracts (TOESL)', 'Ten-year utility contracts on customers\' sites; profitable', 'Moderate'],
    ], source: 'GAM Research based on company calls and filings' } },
    { callout: '**Verdict:** a narrow moat in Industrial Products (brand, engineering, service) and a promising position in data-centre cooling; none in EPC or green utilities. Returns of 13-15% on equity are what a good, not a dominant, industrial company earns.' },
  ],
};

module.exports = { products, infra, green, chem, moat };

// Balrampur report, part 3: the sugar segment (cane, recovery, season vs financial year, inventory, co-generation, our build)
// and the distillery segment (routes, prices, the diversion question, our build).
const X = require('./BALRAMCHIN.ctx2');
const { n0, n1, n2, C, KP, YRS, fy26, fy25, SUG, DIS, BS, BD, INV, SEGF, Q1, perKg26, perKg25 } = X;
const K8 = KP.filter(r => r.fy >= 'FY19'), ST = C.workingCapital.sugarStock, PO = C.policy, DR = C.kpis.distRoutes;

const sugar = {
  id: 'sugar', nav: 'Sugar', kicker: 'Segment: sugar', title: `Sugar (incl. co-generation): 75% of revenue and ~70% of profit; the 2026 price jump lifts EBITDA per kilo from ₹${n1(perKg26)} to ~₹${n1(SUG[0].perKg)} in FY27E before the cane price catches up`,
  blocks: [
    { p: `**Season, not year.** Mills crush from November to April (Q3 and Q4 of the financial year), so Q1 sells last season's stock, Q2 has no production and absorbs off-season costs, and Q4 carries most of the profit. Sugar is held at cost (weighted average) until sold, so each financial year sells roughly half the previous season's sugar and half the new season's, at two different cane prices. At 30-Jun-2026 Balrampur held ${ST[3][1]} lakh quintals costed at ₹${ST[3][2]}/kg (${ST[1][1]} at ₹${ST[1][2]} a year earlier); with ex-mill prices of ₹48-49/kg by mid-August, that stock is being sold at ₹8-12 a kilo above cost in Q2-Q3FY27. **Cane and recovery.** The 2025-26 season crushed ~1,043 lakh quintals (+5.2%) at a gross recovery of 11.24% (11.28% the season before); after ${n1(KP.at(-1).sacrificeBheavy + KP.at(-1).sacrificeSyrup)} lakh quintals of sugar were given up for ethanol, net recovery was ${fy26.recNet}%. UP raised the state advised price from ₹370 to ₹400 a quintal for that season, ~8%, which is why FY26 sugar margins slipped (PBIT margin ${n1(fy26.sugarPbit / fy26.sugarRev * 100)}% vs ${n1(fy25.sugarPbit / fy25.sugarRev * 100)}%). Management says the 2026-27 crop looks good (area flat, yields better, the rainfall 'ideal' in its area) and expects a cane price rise before the 2027 state election. **Co-generation** exported ${KP.at(-1).powerExport} crore units at ₹${KP.at(-1).powerReal} in FY26 (₹${n0(fy26.powerRev)} cr) after UPERC raised the bagasse power tariff from April 2024; bagasse sales added ₹${n0(fy26.bagasseRev)} cr.` },
    { pair: [
      { type: 'column', title: 'Recovery: ~11.2-11.9% gross; net fell to ~9.3% as cane went to ethanol', unit: 'Sugar per 100 kg of cane (%): gross = before diversion; net = after', x: K8.map(r => r.fy), series: [{ name: 'Gross', values: K8.map(r => r.recGross), fmt: 'n2' }, { name: 'Net', values: K8.map(r => r.recNet), fmt: 'n2' }], labels: 'none', min: 8, source: 'Company presentations' },
      { type: 'column', title: `Sugar made and sold: production falls to ~96 lakh qtl with diversion, rises to ~${n0(SUG[1].prod)} without it`, unit: 'Lakh quintals; FY27-29E = GAM (sales incl. sugar transferred to PLA)', x: [...K8.map(r => r.fy), ...YRS], series: [{ name: 'Produced', values: [...K8.map(r => r.sugarProd), ...SUG.map(s => Math.round(s.prod * 10) / 10)], fmt: 'n1' }, { name: 'Sold', values: [...K8.map(r => r.sugarSales), ...SUG.map(s => Math.round(s.vol * 10) / 10)], fmt: 'n1' }], labels: 'none', source: 'Company presentations; GAM' },
    ] },
    { exhibit: { type: 'table', title: 'Our sugar build', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Why'], wide: [6], rows: [
      ['Cane crushed (lakh qtl)', n0(fy25.crush), n0(fy26.crush), ...BS.crush.map(n0), 'Area flat, better yields, early start (company)'],
      ['Gross recovery (%)', n2(fy25.recGross), n2(fy26.recGross), ...BS.grossRec.map(n2), 'Five-year range 11.2-11.9%'],
      ['Sugar given up for ethanol (% of cane)', n2(C.kpis.rows.at(-2).recGross - fy25.recNet), n2(fy26.recGross - fy26.recNet), ...BS.sacrificePct.map(n2), 'B-heavy/juice barred in 2026-27 and 2027-28 (company view); partly back in FY29E'],
      ['Sugar produced (lakh qtl)', n1(KP.at(-2).sugarProd), n1(KP.at(-1).sugarProd), ...SUG.map(s => n1(s.prod)), ''],
      ['Sold outside + to PLA (lakh qtl)', n1(fy25.sugarSales), n1(fy26.sugarSales), ...SUG.map(s => `${n1(s.ext)} + ${n1(s.vol - s.ext)}`), 'PLA uses ~1.4 t of sugar a tonne (our estimate)'],
      ['Closing stock (lakh qtl)', n1(ST[0][1]), n1(ST[2][1]), ...INV.map(n1), ''],
      ['Realisation (₹/kg)', n2(fy25.sugarReal), n2(fy26.sugarReal), ...BS.realisation.map(n2), 'Q1FY27 ₹41.55; mid-Aug ex-mill ₹48-49; imports allowed'],
      ['Cane price, two-season average (₹/qtl)', '370', '385', ...BS.caneW.map(n1), 'SAP ₹400 (SS26); ₹425 assumed for SS27-28, ₹445 for SS29'],
      ['Cost per kg (cane ÷ recovery + k)', n2(fy25.sugarReal - perKg25), n2(fy26.sugarReal - perKg26), ...SUG.map(s => n2(s.cost)), 'k calibrated to FY26, +₹0.20 a year'],
      { hl: true, cells: ['**EBITDA per kg (₹)**', `**${n2(perKg25)}**`, `**${n2(perKg26)}**`, ...SUG.map(s => `**${n2(s.perKg)}**`), 'Peak in FY27E, back to FY26 levels by FY29E'] },
      { hl: true, cells: ['**Segment EBITDA (₹ cr)**', `**${n0(fy25.sugarEbitdaM)}**`, `**${n0(fy26.sugarEbitdaM)}**`, ...SEGF.sugar.adjEbitda.map(v => `**${n0(v)}**`), 'Incl. the small Others segment'] },
      ['Segment revenue (₹ cr, incl. inter-segment)', n0(fy25.sugarRevM), n0(fy26.sugarRevM), ...SEGF.sugar.revenue.map(n0), 'Sales to the distillery fall with diversion barred'],
    ], source: 'Company presentations; AR FY26 note 38(12); GAM Research (assumptions.build.sugar)' } },
    { callout: `**Sensitivities that matter.** ₹1/kg on realisation ≈ ₹${n0(SUG[1].vol)} cr of FY28E EBITDA (~₹${n1(SUG[1].vol * 0.74 / X.SHARES)} of EPS); ₹10/qtl on the state cane price ≈ ₹${n0(SUG[1].vol * 10 / BS.grossRec[1])} cr; 0.1 point of recovery ≈ ₹${n0(SUG[1].vol * (BS.caneW[1] / BS.grossRec[1] - BS.caneW[1] / (BS.grossRec[1] + 0.1)))} cr. If the Centre allows B-heavy diversion again in 2026-27, production falls by ~20 lakh qtl and the distillery gains ~10 cr litres: roughly neutral at FY26 prices, negative for sugar profit at ₹45.` },
  ],
};

const distillery = {
  id: 'distillery', nav: 'Distillery & ethanol', kicker: 'Segment: distillery', title: `Distillery: built out to 1,050 KLPD, volumes up 2.4x since FY19, but profit per litre fell from ₹29 to ₹7.7; a 2026-27 ban on sugar-route ethanol would cut litres to ~${DIS[1].vol} cr and change the mix to grain and C-heavy`,
  blocks: [
    { p: `Balrampur runs five distilleries (1,050 kilolitres a day), including the 320 KLPD Maizapur plant that can run on grain (maize, broken rice) as well as cane feedstock and, since FY26, can also make sugar. Zero-liquid-discharge incinerators let the plants run ~60 more days a year. FY26 sales were ${fy26.distSales} cr litres (FY25 ${fy25.distSales}): B-heavy molasses ${DR.FY26.bHeavy}, cane syrup ${DR.FY26.syrup}, grain ${DR.FY26.grain}, C-heavy molasses ${DR.FY26.cHeavy} and spirits (ENA) ${DR.FY26.ena}. Q1FY27 was strong (${Q1.distillery.sales} cr litres, PBIT ${n1(Q1.distillery.pbit / Q1.distillery.revenue * 100)}% of revenue) because it ran on B-heavy and maize, and Maizapur's off-season costs were kept in the sugar segment. **Prices.** The oil companies pay a fixed price per litre by feedstock: ₹${PO.ethanolPrices.ESY26[0]} (C-heavy), ₹${PO.ethanolPrices.ESY26[1]} (B-heavy), ₹${PO.ethanolPrices.ESY26[2]} (juice/syrup), ₹${PO.ethanolPrices.ESY26[5]} (maize), unchanged for sugar routes for three years. Meanwhile the transfer price the distillery pays the sugar division rose (B-heavy molasses ₹1,150 → ₹1,360 a quintal, C-heavy ₹600 → ₹800 from Oct-2025) and juice costs follow the cane price. **The 2026-27 question.** On 12-Aug-2026 the CMD said it is 'reasonable to assume' no B-heavy or juice diversion next season; Balrampur could still make ~10 cr litres from C-heavy molasses and ~9-10 cr litres from grain. No order had been issued by 30-Sep-2026.` },
    { pair: [
      { type: 'column', title: 'Alcohol sold: 11.1 to 27.1 cr litres (FY19-24), 26.6 in FY26; ~21.5 in FY28E without sugar routes', unit: 'Crore bulk litres incl. spirits; FY27-29E = GAM', x: [...K8.map(r => r.fy), ...YRS], series: [{ name: 'Litres', values: [...K8.map(r => r.distSales), ...BD.volume], fmt: 'n1' }], labels: 'all', source: 'Company presentations; GAM' },
      { type: 'column', title: 'Revenue up 3.5x since FY19, PBIT down 37%', unit: 'Distillery segment (₹ crore)', x: K8.map(r => r.fy), series: [{ name: 'Revenue', values: K8.map(r => Math.round(r.distRev)), fmt: 'num' }, { name: 'PBIT', values: K8.map(r => Math.round(r.distPbit)), fmt: 'num' }], labels: 'none', source: 'Company presentations' },
    ] },
    { exhibit: { type: 'table', title: 'Our distillery build', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Why'], wide: [6], rows: [
      ['Alcohol sold (cr litres)', n2(fy25.distSales), n2(fy26.distSales), ...BD.volume.map(n1), 'C-heavy ~10 + grain ~9-10 + spirits from Nov-2026 (company)'],
      ['Blended realisation (₹/litre)', n2(fy25.distReal), n2(fy26.distReal), ...BD.realisation.map(n1), 'More maize ethanol (₹71.86); no price revision assumed'],
      ['EBITDA per litre (₹)', n2(fy25.distEbitdaPerBl), n2(fy26.distEbitdaPerBl), ...BD.ebitdaPerBl.map(n1), 'C-heavy is the cheapest feed; grain margins thin'],
      { hl: true, cells: ['**Segment EBITDA (₹ cr)**', `**${n0(fy25.distEbitda)}**`, `**${n0(fy26.distEbitda)}**`, ...SEGF.dist.adjEbitda.map(v => `**${n0(v)}**`), ''] },
      ['Segment revenue (₹ cr)', n0(fy25.distRev), n0(fy26.distRev), ...SEGF.dist.revenue.map(n0), 'Incl. DDGS, freight recovered, power'],
    ], source: 'Company presentations; GAM Research (assumptions.build.distillery)' } },
    { callout: '**What would change our view.** A rise in the sugar-route ethanol prices (the industry has asked for one for three years), or permission to divert B-heavy again, would add volume and margin; each ₹1 a litre on ~22 cr litres is ~₹22 cr of EBITDA. A collapse in maize prices would help the grain route. The distillery is now a steady ₹250-270 cr EBITDA business, not a growth engine.' },
  ],
};

module.exports = { sugar, distillery };

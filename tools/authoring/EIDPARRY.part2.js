// EID Parry report, part B-2: the story in charts, what EID owns and does, history and corporate actions.
const X = require('./EIDPARRY.ctx');
const { SA, SG, CO, H, DISC, MULT, n0, n1, price, sh, ps, P, pStake, pSugar, pCpd, pNutra, pInv, pNd, pPs, pDisc, ltvBase, SC, tp, SENS, e28 } = X;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const qlab = d => `${MON[+d.slice(5, 7) - 1]}-${d.slice(2, 4)}`;
const DH = [...H.rows, H.now];
const wf = [pStake, pSugar, { value: pCpd.value + pNutra.value + pInv.value }, pNd, pPs, pDisc].map(p => Math.round(ps(p.value)));
wf.push(wf.reduce((s, v) => s + v, 0));
const FY = SA.map(a => a.fy), cil = SENS[1];

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'waterfall', title: `Our target: the Coromandel stake, sugar, less debt, less a ${DISC.base}% discount`, unit: '₹ per share (base case)', x: ['Coromandel stake', 'Sugar, distillery, cogen', 'Consumer, nutra, investments', 'Net debt', 'Refinery commitment', 'Holdco discount', 'SOTP value'], series: [{ name: '₹/share', values: wf }], fmt: 'num', totalFmt: 'num', source: 'GAM Research; NSE close 30-Sep-2026' },
      { type: 'line', title: `Discount to look-through value: ${n1(H.med)}% median, ${n1(H.now.disc)}% on 30-Sep-2026`, unit: 'Discount (%)', x: DH.map(r => qlab(r.d)), series: [{ name: 'Discount', values: DH.map(r => Math.round(r.disc * 10) / 10), fmt: 'pct' }], labels: 'last', min: 30, max: 70, lines: [{ v: DISC.base, text: `Median ${DISC.base}%` }], source: 'NSE bhavcopies, Screener.in, GAM Research' },
    ] },
    { pair: [
      { type: 'column', title: 'EID\'s market value has stayed below half its Coromandel stake', unit: '₹ crore at quarter-end', x: DH.map(r => qlab(r.d)), series: [{ name: 'Coromandel stake at market', values: DH.map(r => Math.round(r.stake)), fmt: 'num' }, { name: 'EID market value', values: DH.map(r => Math.round(r.mcap)), fmt: 'num' }], labels: 'none', source: 'NSE bhavcopies, AR FY26, GAM Research' },
      { type: 'column', title: 'Sugar, distillery and cogen EBITDA: ₹289 cr (FY23) to ₹54 cr (FY25)', unit: '₹ crore (FY21-23 incl. consumer products)', x: [...FY, 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'EBITDA', values: [...SA.map(a => a.sugarEbitda), ...X.F.seg.sugar.adjEbitda.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'AR FY26, FY25 investor presentation, GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Consumer products: ₹884 cr of revenue lost ₹58 cr; FY26 lost ₹109 cr', unit: '₹ crore', x: ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Revenue', values: [535, 884, 607, ...X.F.seg.cpd.revenue.map(Math.round)], fmt: 'num' }, { name: 'Segment result / EBITDA', values: [-35, -58, -109, ...X.F.seg.cpd.adjEbitda.map(Math.round)], fmt: 'num' }], labels: 'none', source: 'FY25 investor presentation, AR FY26, GAM estimates' },
      { type: 'column', title: 'The refinery: record volumes, still a ₹266 cr loss in FY26; closed', unit: 'PSRIPL', x: ['FY25', 'FY26'], series: [{ name: 'Revenue (₹ crore)', values: [4285, 3814], fmt: 'num' }, { name: 'Charges in EID standalone accounts (₹ crore)', values: [427, 992], fmt: 'num' }], labels: 'all', source: 'AR FY26 (Board\'s report, notes 4 and 33), FY25 investor presentation' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our target vs the price and the downside cases', unit: `₹ per share; price ₹${n0(price)}`, x: ['Coromandel at our ₹1,310 target', 'Discount stays at 30-Sep level', 'GAM bear', 'GAM base', 'GAM bull', 'Look-through value, no discount'], series: [{ name: '₹/share', values: [cil.tp, SENS[2].tp, SC.bear.tp, tp, SC.bull.tp, Math.round(ltvBase / sh)], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', source: 'GAM Research' },
      { type: 'line', title: 'Sugar realisation up, distillery price down', unit: '₹/kg sugar; ₹/litre alcohol', x: ['FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Sugar (₹/kg)', values: [37.67, 38.98, 40.15, 40.02], fmt: 'n1' }, { name: 'Alcohol (₹/litre)', values: [62.72, 65.41, 66.80, 63.49], fmt: 'n1' }], labels: 'last', source: 'AR FY26 ten-year table, Q1FY27 deck' },
    ] },
  ],
};

const business = {
  id: 'business', nav: 'What EID owns', kicker: 'The company', title: 'A Coromandel holding company with a south Indian sugar business attached',
  blocks: [
    { p: `EID Parry (founded in 1788 in Chennai, part of the Murugappa Group since 1981) is two things. First, the parent of **Coromandel International** (55.58%, worth ₹${n0(pStake.value)} cr at the ${X.ASOF_TXT} close of ₹1,758.20, ₹${n0(ps(pStake.value))} for each EID share vs an EID price of ₹${n0(price)}). Second, a **sugar and bio-fuels business**: six sugar mills (40,800 tonnes of cane a day), five distilleries (582 KLPD) and 140 MW of cogeneration across Tamil Nadu, Andhra Pradesh and Karnataka, plus the Parry's consumer brand and a small nutraceuticals business. Until 31-Mar-2026 it also owned a 2,000-tonnes-a-day port refinery at Kakinada (PSRIPL), now closed.` },
    { exhibit: { type: 'table', title: 'What EID owns (30-Sep-2026)', head: ['Business', 'What it does', 'Size (FY26)', 'Our value (₹ cr)', '₹ / EID share'], wide: [1, 2], rows: [
      ['Coromandel International (55.58%)', 'Phosphatic fertilisers, crop protection, retail; listed', 'Revenue ₹31,480 cr, EBITDA ₹3,232 cr (100%)', n0(pStake.value), n0(ps(pStake.value))],
      ['Sugar, distillery & cogeneration', '6 mills, 40,800 TCD; 582 KLPD; 140 MW', `External revenue ₹${n0(X.A26.sugarRev)} cr, EBITDA ₹${n0(X.A26.sugarEbitda)} cr`, n0(pSugar.value), n0(ps(pSugar.value))],
      ['Consumer products (Parry\'s)', 'Branded sweeteners, rice, dals, millets', 'Revenue ₹607 cr, result -₹109 cr', n0(pCpd.value), n0(ps(pCpd.value))],
      ['Nutraceuticals', 'Spirulina and microalgae (India); Valensa (US)', 'Revenue ₹200 cr, result ₹19 cr', n0(pNutra.value), n0(ps(pNutra.value))],
      ['Indian Potash and other investments', 'Unlisted shares at fair value', 'Indian Potash ₹400 cr', n0(pInv.value), n0(ps(pInv.value))],
      ['Kakinada refinery (PSRIPL)', 'Port refinery, closed 31-Mar-2026', 'Revenue ₹3,814 cr, loss ₹266 cr', '0', '0'],
      { hl: true, cells: ['**Less: net debt outside Coromandel, refinery commitment**', '', 'Mar-26', `**${n0(pNd.value + pPs.value)}**`, `**${n0(ps(pNd.value + pPs.value))}**`] },
    ], source: 'AR FY26, Q1FY27 deck and call, NSE close 30-Sep-2026, GAM Research' } },
    { p: `How the sugar business makes money: farmers deliver cane at a government-set minimum price (the FRP, ₹3,550 a tonne for SY2025-26, ₹3,650 for SY2026-27, plus state top-ups); the mill crushes it from November to April (plus a small special season in Tamil Nadu) and turns ~10-11% of it into sugar, the rest into molasses (fermented into ethanol and rectified spirit in the distilleries) and bagasse (burnt to make steam and power, the surplus sold to the grid). EID sold sugar at ₹40.15/kg in FY26, alcohol at ₹66.80 a litre and power at ₹4.43 a unit. Karnataka (25.6 lakh t crushed in FY26 at 12.1% recovery) is the good half; Tamil Nadu (10.5 lakh t at 8.5%) and Andhra Pradesh (2.3 lakh t at 9.0%) are short of cane and loss-making, which is why the Nellikuppam and Sankili mills and the Sivaganga distillery were impaired (₹138 cr) in FY26.` },
    { callout: `**So what:** ${Math.round(pStake.value / (ltvBase - pDisc.value - pNd.value - pPs.value) * 100)}% of EID's gross asset value is one listed stake. The sugar business matters at the margin (₹${n0(ps(pSugar.value))} a share at ${MULT.base}x Sep-28E EBITDA of ₹${n0(e28)} cr) and as the source of the losses and debt that have widened the discount.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: a sugar company that ended up owning a fertiliser champion',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions that shaped the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['1788 / 1981', 'Founded by Thomas Parry in Madras; Murugappa Group takes control', '–'],
      ['2006', 'Parry Sugars Refinery (PSRIPL) built in the Kakinada SEZ (2,000 TPD)', 'A trading-margin business (refining spread $/t) consolidated into EID'],
      ['FY21', 'Sells part of its Coromandel stake (one-time profit ₹827 cr in standalone PBIT); stake 56.42%', 'FY21 standalone profit ₹865 cr'],
      ['FY23-25', 'Distillery expansion (Haliyal, Nellikuppam; grain feedstock): 582 KLPD', 'Capex ₹258 cr (FY24), ₹416 cr (FY25); alcohol revenue ₹362 cr (FY21) to ₹1,151 cr (FY26)'],
      ['FY24-25', 'Consumer products shown as a separate segment; push into rice, dals, millets', 'FY25 revenue ₹884 cr, result -₹58 cr'],
      ['Q4FY25', 'Refinery losses: ₹427 cr impairment of EID\'s investment in PSRIPL', 'FY25 standalone loss ₹428 cr'],
      ['FY26', 'PSRIPL closed (31-Mar-2026); ₹401 cr further impairment, ₹591 cr guarantee provision; Nellikuppam, Sankili and Sivaganga assets impaired (₹138 cr)', 'Standalone loss ₹708 cr; consolidated exceptional -₹408 cr'],
      ['10-Mar-2026', 'Sells 15 lakh Coromandel shares at ₹1,991 (₹299 cr); stake 55.58%', 'Standalone gain ₹298 cr (exceptional)'],
      ['Q1FY27', '₹610 cr equity + ₹55 cr loan into PSRIPL; its bank dues settled; guarantee provision reversed', 'Exceptional -₹19 cr; standalone net debt up'],
    ], source: 'AR FY26, FY25 and Q4FY26 investor presentations, Q1FY27 call' } },
    { callout: '**Pattern:** EID has repeatedly used Coromandel (dividends, and twice share sales) to fund its own businesses. The refinery is now gone; whether the cash stops leaking depends on the Tamil Nadu mills and consumer products.' },
  ],
};
module.exports = { narrative, business, history };

// Balrampur report, part 5b: scenarios and DCF detail (appended to the valuation chapter), and risks & honest summary.
const X = require('./BALRAMCHIN.ctx2');
const { vsCmp } = require('./BALRAMCHIN.part5');
const { F, SC, AS, n0, n1, n2, price, mv, HB, MULT, PEM, ebSepBase, epsSep, val, r5, perTurn, SENS, SET_EV, divYield, rating, ruleText, buyBelow, sellAbove, keV, evFY26, evFY27, evFY28, evSep28, peFY27, peFY28, fwdNowVsMed, standing, SEGF, SHARES, C, fy26, SUG, DIS, PLA, BS, netDebtSep28, plaSep, sectorEvCycle } = X;

const DV = X.M.forecast.dcf, dcfAt = (w, gT) => { const rows = DV.rows, last = rows.at(-1); const pv = rows.reduce((t, r, i) => t + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0); const tv = last.fcff * (1 + gT / 100) / ((w - gT) / 100) / Math.pow(1 + w / 100, rows.length); return (pv + tv + DV.netCash) / F.shares * Math.pow(1 + DV.ke / 100, 0.5); };
let impliedKe = keV; while (impliedKe > 6.5 && dcfAt(impliedKe, 5) < price) impliedKe -= 0.1;
const reaches = dcfAt(impliedKe, 5) >= price;
const bEb = kk => SC[kk].blend.methods.find(m => m.key === 'ev').metric;
const tax1 = 1 - AS.taxRate[1] / 100, kgHit = SUG[1].vol; // ₹ cr of FY28E EBITDA per ₹1/kg of sugar

const valuationTail = [
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Sugar +1.5pp growth and +2pp margin a year, distillery +1pp/+1pp, PLA +10pp/+6pp: Sep-28E EBITDA ₹${n0(bEb('bull'))} cr (FY28E EPS ₹${n1(SC.bull.eps[1])}); ${MULT.bull}x (75th percentile × factor).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Sugar ₹${BS.realisation.join(' / ')}/kg against cane at ₹${BS.caneW.join(' / ')}/qtl; distillery ${X.BD.volume.join(' / ')} cr litres; PLA ${PLA.map(p => n0(p.util)).join(' / ')}% utilised; ${MULT.base}x Sep-28E EBITDA of ₹${n0(ebSepBase)} cr less ₹${n0(netDebtSep28)} cr of net debt.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Sugar −2.5pp growth and −3pp margin a year, distillery −2pp/−2pp, PLA −25pp/−10pp: Sep-28E EBITDA ₹${n0(bEb('bear'))} cr (FY28E EPS ₹${n1(SC.bear.eps[1])}); ${MULT.bear}x (25th percentile × factor). At the base ${MULT.base}x the bear EBITDA would be worth ~₹${n0(r5(SC.bear.blend.methods.find(m => m.key === 'ev').value + (MULT.base - MULT.bear) * bEb('bear') / SHARES))}.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Less: net debt at Mar-27 (after the ₹450 cr issue; Auxilo at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'], ['Discount rate (rf 6.5% + 0.8 × 6%): blended cost of capital', '{{dcf.ke|pct}}'],
    ['Memo: not in the DCF', 'PLA capital subsidy (50% of eligible investment over 7 years), SGST refunds, Auxilo above book'],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
  { callout: `**Reading the DCF.** At ${n1(keV)}% Balrampur's cash flows are worth ~₹${n0(mv('dcf').value)} a share; ${reaches ? `the share price implies a discount rate of about ${n1(impliedKe)}% with 5% terminal growth` : 'even at 6.5% the DCF does not reach the share price'}. The arithmetic: ~₹1,150-1,200 cr of EBITDA becomes ~₹650 cr after tax and depreciation; working capital (a third of every extra rupee of revenue) and ₹250-450 cr of capex leave ~₹700-850 cr a year, against ₹${n0(-DV.netCash)} cr of net debt and ${n2(SHARES)} cr shares. The market has paid ${n1(HB.med)}x forward EBITDA for this business because sugar cycles turn and the company's balance sheet survives them, and since 2024 for the PLA option. The DCF is the honest reminder that a sugar mill is a low-cash-yield asset; the subsidy and a faster PLA ramp are the main things that would close part of the gap.` },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: the best-run UP sugar mill at the top of a sugar upturn, with a ₹3,080 cr PLA option about to start; the rule says ${rating}, but most of the upside comes from a sector multiple inflated by the cycle`,
  blocks: [
    { callout: `**What you are buying:** ~1 million tonnes of sugar a year from ten efficient UP mills, 1,050 KLPD of distilleries, 176 MW of co-generation, a 30% stake in an education lender, and India's first 80,000-tonne PLA plant from December 2026. EBITDA of ~₹${n0(F.ebitda[0])}-${n0(F.ebitda[1])} cr and EPS of ₹${n1(F.eps[0])}-${n1(F.eps[1])} in FY27-28E on our numbers, with sugar at ~₹45/kg. **What you are not buying:** pricing power (every price is set or capped by government), steady earnings (EBITDA per kilo ₹4-8 through the cycle), free cash flow (negative for four years), or a proven PLA business.` },
    { callout: `**What you are paying:** ₹${price} is ${n1(evFY26)}x FY26 EBITDA, ${n1(evFY27)}x FY27E and ${n1(evFY28)}x FY28E, and ${n1(peFY27)}x / ${n1(peFY28)}x FY27E / FY28E earnings, about the stock's own forward median (${n1(HB.med)}x). The house rule multiplies that median by the sugar set's ${X.pc1(SET_EV)} re-rating and gets ${MULT.base}x and {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}, above every standing street target but DAM Capital's ₹825. The P/E cross-check agrees (₹${n0(mv('pe').value)}). Two things say be careful: the DCF (₹${n0(mv('dcf').value)}), and the fact that peers trade above their medians partly because their trailing earnings are depressed; on a cycle-adjusted factor (${X.pc1(sectorEvCycle)}) the value is ~₹${n0(val(SENS.cycle))}, below the price.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Sugar holds ₹46-48/kg through 2026-27 while the SS27 cane price rise stays ≤ ₹25/qtl', 'Medium', 'Ex-mill prices; UP SAP announcement (usually Nov-Jan); import arrivals'],
      ['PLA reaches 40% utilisation in Q4FY27 at a positive margin', 'Medium', 'Q3-Q4FY27 PLA segment results; customer orders; pan-masala packaging rules'],
      ['Ethanol prices for sugar routes raised, or C-heavy/grain margins better than we assume', 'Low-medium', 'OMC price notifications for ESY 2026-27'],
      ['Capital subsidy and SGST refunds start flowing', 'Medium (from FY28)', 'Disbursement disclosures'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Sugar falls back to ₹41-42/kg (imports, early and large crush, more sugar with diversion barred)', 'Medium', `−₹1/kg ≈ ₹${n0(kgHit)} cr of FY28E EBITDA, ₹${n1(kgHit * tax1 / SHARES)} of EPS, ~₹${n0(MULT.base * kgHit / SHARES)} a share at ${MULT.base}x`],
      ['Election-year cane price hike of ₹40-50/qtl', 'Medium', `Each ₹10/qtl ≈ ₹${n0(SUG[1].vol * 10 / BS.grossRec[1])} cr of EBITDA`],
      ['PLA ramp slower or prices lower (Chinese imports)', 'Medium', `PLA is ₹${n0(plaSep)} cr of Sep-28E EBITDA (~₹${n0(plaSep * MULT.base / SHARES)} a share at ${MULT.base}x); subsidy lost below 75% utilisation`],
      ['Distillery idle capacity if grain is costly and sugar routes stay closed', 'Medium', `Each 2 cr litres ≈ ₹${n0(2 * X.BD.ebitdaPerBl[1])} cr of EBITDA`],
      ['The sugar re-rating unwinds', 'Medium', `At the own median (${SENS.noFactor}x): ~₹${n0(val(SENS.noFactor))}; at the bear multiple (${MULT.bear}x): ~₹${n0(val(MULT.bear))}`],
      ['Tax stays at ~33% (no move to the new regime)', 'Low-medium', `FY28E EPS ~₹${n1(F.pbt[1] * 0.07 / SHARES)} lower`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rule gives BUY below ~₹${n0(buyBelow)}** (where upside to our target is 15%), HOLD up to ~₹${n0(sellAbove)} and SELL above, on today's numbers.`,
      `**Biggest swing factor: the multiple, then the sugar price.** Each 1x of EV/EBITDA is ~₹${n0(perTurn)} a share; each ₹1/kg of sugar ~₹${n0(MULT.base * kgHit / SHARES)} a share. On the cycle-adjusted factor (${SENS.cycle}x) the value is ~₹${n0(val(SENS.cycle))}; on the window since the PLA announcement (${SENS.pla}x) ~₹${n0(val(SENS.pla))}.`,
      '**Position:** smaller than a normal BUY. The rating rests on a sector re-rating that is partly cyclical and on sugar prices the government is actively capping. We would add on evidence that PLA sells at 40%+ utilisation with a positive margin, or if sugar holds ₹46+ after the SS27 cane price is set; we would cut if the cane price rises by ₹40+ or ex-mill sugar falls below ₹42.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Sugar EBITDA per kg', v: `₹${n1(SUG[0].perKg)}`, d: `FY27E; ₹${n1(X.perKg26)} in FY26; ₹${n1(SUG[2].perKg)} in FY29E` },
      { k: 'Sugar realisation', v: `₹${BS.realisation[0]}/kg`, d: 'FY27E; ₹40.73 in FY26; ex-mill ₹48-49 in Aug-2026' },
      { k: 'PLA utilisation', v: `${n0(PLA[2].util)}%`, d: `FY29E; EBITDA ₹${n0(PLA[2].e)} cr` },
      { k: 'Forward EV/EBITDA (FY28E)', v: `${n1(evFY28)}x`, d: `median ${n1(HB.med)}x since Apr-2021` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { valuationTail, risks };

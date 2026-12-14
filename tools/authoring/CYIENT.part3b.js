// CYIENT report, part 3b: our forecasts (segment build, P&L summary, other-income build, tax and minorities, GAM vs street).
const X = require('./CYIENT.ctx');
const { F, A, AS, ASJ, n0, n1, b, eps, SEG, OI, TX, OP26, treInc26, FY26, Q1, EPS26ADJ, grossCash0, debt0, netCash0, EMK, PLB, CHO, shortDate, ebitM } = X;
const B = ASJ.segBuild, O = ASJ.oiBuild, T = ASJ.taxBuild, yld = Array.isArray(AS.treasuryYield) ? AS.treasuryYield[0] : AS.treasuryYield;
const gapE = (v, s) => `${v >= s ? '+' : '−'}${Math.abs((v / s - 1) * 100).toFixed(0)}%`;

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue +{{F.salesGrowth.0|n1}}% in FY27E (acquisitions), then +16% and +11%; EPS ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])}`,
  blocks: [
    { p: `We build revenue by segment. DET in dollars: organic US$${B.detOrganicUsdM.join(' / ')} mn (FY27-29E) plus TAO US$${B.taoUsdM.join(' / ')} mn, at ₹${B.fx.join(' / ')} per dollar; Cyient DLM ₹${B.dlmRev.map(n0).join(' / ')} cr; semiconductors US$${B.semisUsdM.join(' / ')} mn. The engine then runs on the group totals. EPS is per post-buyback share (10.47 cr; FY26 pro forma ₹${n1(A.eps[b])}, reported ₹38.51, ₹${n1(EPS26ADJ)} before one-offs on the old count).` },
    { exhibit: { type: 'table', title: 'Segment build (₹ crore unless stated)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['DET revenue (US$ mn; incl. TAO)', String(X.DET.fy26.usdM), ...SEG.map(s => n1(s.det.usdM))], ['DET revenue', n0(FY26.segRevenue.DET), ...SEG.map(s => n0(s.det.rev))],
      ['  of which TAO', '–', ...SEG.map(s => n0(s.det.taoRev))], ['Cyient DLM revenue', n0(FY26.segRevenue.DLM), ...SEG.map(s => n0(s.dlm.rev))],
      ['Semiconductors revenue', n0(FY26.segRevenue.Semis), ...SEG.map(s => n0(s.semis.rev))], ['Others less eliminations', n0(FY26.segRevenue.Others + FY26.segRevenue.Elim), ...SEG.map(s => n0(s.oth.rev + s.elim))],
      { hl: true, cells: ['**Group revenue (= model)**', `**${n0(A.sales[b])}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
      { hl: true, cells: ['**Group EBITDA (= model)**', `**${n0(A.ebitda[b])}**`, '**{{F.ebitda.0|num}}**', '**{{F.ebitda.1|num}}**', '**{{F.ebitda.2|num}}**'] },
    ], source: 'Company (AR FY26, Q4FY26 and Q1FY27 decks); GAM estimates (assumptions.json segBuild); checked against the model in CYIENT.ctx.js' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda' }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income (FY26 after ₹93 cr of exceptional items)', ref: 'fin.otherIncome' },
      { name: 'Net profit (attributable)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹; FY26 on post-buyback shares)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Cash returned per share (₹; FY27E incl. the ₹720 cr buyback)', ref: 'fin.dps', fmt: 'n1' },
      { name: 'Free cash flow (FY27E-29E after acquisitions)', ref: 'fin.fcf' }, { name: 'Cash and investments (forecasts: net treasury, after all debt incl. leases)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. Net profit is after minorities (Cyient DLM 47.9%). FY27E capex includes Kinetic and TAO (₹1,620 cr net of EAAA\'s investment); FY28E-29E include the TAO earn-outs (₹425-431 cr). Cash returned in FY27E = the buyback plus ~₹20/share of dividends (engine workaround: no buyback line); actual years are Screener payout x EPS (declared DPS FY22-26: ₹24 / 24 / 30 / 26 / 16).' } },
    { exhibit: { type: 'table', title: 'Other income: built, not plugged (₹ crore)', head: ['', 'FY26 actual', 'FY27E', 'FY28E', 'FY29E'], rows: [
      [`Treasury yield ${yld}% × opening net treasury (cash + investments − all borrowings)`, `${n1(treInc26)} (interest, MF and fair-value gains)`, ...OI.map(o => `${n1(o.engine)} (on ${n0(o.netOpen)})`)],
      [`${yld}% on the cash carried alongside gross debt (debt cost is in finance costs)`, 'in the line above', ...OI.map(o => `${n1(o.parts.onDebtCash)} (gross debt ${n0(O.grossDebtOpen[OI.indexOf(o)])})`)],
      ['Income lost on the buyback (mid-July) and the cash part of TAO', '–', ...OI.map(o => n0(o.parts.buybackForgone + o.parts.taoCash))],
      ['Forward-contract and FX gains/(losses)', n1(OP26.fxGain + OP26.fwdContractLoss), ...OI.map(o => n0(o.parts.fxHedge))],
      ['Miscellaneous', n1(OP26.misc), ...OI.map(o => n0(o.parts.misc))],
      { hl: true, cells: ['**Total other income (= model)**', `**${n0(OP26.total)}** (Screener ₹${n0(A.otherIncome[b])} cr after exceptional items)`, '**{{F.otherIncome.0|num}}**', '**{{F.otherIncome.1|num}}**', '**{{F.otherIncome.2|num}}**'] },
      ['Less finance costs', n0(A.interest[b]), ...F.interest.map(n0)],
    ], source: `AR FY26 note 23; Q1FY27 DET other income ₹5.5 cr (investments ₹26.5 cr, forwards −₹16.1 cr, FX −₹7.3 cr, other ₹2.5 cr); group ₹${Q1.otherIncome} cr. Opening net treasury at Mar-26: ₹${n0(grossCash0)} cr cash and investments less ₹${n0(debt0)} cr borrowings = ₹${n0(netCash0)} cr. Gross debt path is our assumption (Kinetic ~₹690 cr, TAO ~₹950 cr, then ~₹270 cr a year repaid). GAM Research (CYIENT.build.js).` } },
    { exhibit: { type: 'table', title: 'Tax and minorities (₹ crore): the engine\'s single "tax plus minorities" rate, built by segment', head: ['', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Profit before tax (model)', ...TX.map(t => n0(t.pbt))], ['  DET (residual)', ...TX.map(t => n0(t.det))], ['  Cyient DLM', ...T.dlmPbt.map(n0)], ['  Semiconductors (no tax credit)', ...T.semisPbt.map(n0)], ['  Others and associates', ...T.othersPbt.map((v, i) => n0(v + T.assocPbt[i]))],
      [`Tax (DET ${T.detEtr}%, DLM ${T.dlmEtr}%)`, ...TX.map(t => n0(t.tax))], ['Minorities (DLM 47.88%, less chip-unit minorities)', ...TX.map(t => n0(t.mi))],
      { hl: true, cells: ['**Tax plus minorities, % of PBT (= model)**', ...AS.taxRate.map(v => `**${n1(v)}%**`)] },
    ], source: 'GAM Research (CYIENT.build.js). DET tax guide 27-28% for FY27 (Q1FY27: 29.2%).' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['Source (date)', 'EPS FY27E', 'EPS FY28E', 'EPS FY29E', 'Basis'], rows: [
      ['**GAM**', `**${n1(eps[0])}**`, `**${n1(eps[1])}**`, `**${n1(eps[2])}**`, `**Consolidated, 104.7 mn shares; EBITDA margin ${AS.ebitdaMargin.map(v => (+v).toFixed(1)).join('% / ')}%; EBIT ${ebitM.map(n1).join('% / ')}%**`],
      [`Emkay (${shortDate(EMK.date)})`, n1(EMK.eps.FY27E), n1(EMK.eps.FY28E), n1(EMK.eps.FY29E), EMK.eps._basis + '; EBITDA margin 13.1% / 14.3% / 14.7%'],
      [`PL (${shortDate(PLB.date)})`, n1(PLB.eps.FY27E), n1(PLB.eps.FY28E), '–', PLB.eps._basis + '; EBITDA margin 15.2% / 16.2%'],
      [`Choice (${shortDate(CHO.date)})`, n1(CHO.eps.FY27E), n1(CHO.eps.FY28E), n1(CHO.eps.FY29E), CHO.eps._basis],
      ['GAM vs Emkay', gapE(eps[0], EMK.eps.FY27E), gapE(eps[1], EMK.eps.FY28E), gapE(eps[2], EMK.eps.FY29E), 'Same share basis'],
    ], source: 'Broker notes (Jul-Aug 2026); GAM Research' } },
    { callout: `Our FY27E EPS (₹${n1(eps[0])}) is below Emkay's and well below PL's: other income is low (Q1 was ₹${Q1.otherIncome} cr) and acquisition debt lifts interest to ~₹{{F.interest.0|num}} cr. FY28-29E are above Emkay's on a full year of TAO, smaller chip losses and the buyback. Our biggest swing factor is the DET margin: each 1 pt is ~₹${n1(SEG[1].det.rev * 0.01 * (1 - AS.taxRate[1] / 100) / 10.4726)} of FY28E EPS.` },
  ],
};
module.exports = { forecasts };

// NLC India report, part 3b: our forecasts (drivers, P&L and cash summary, other-income build, tax-and-minorities build,
// GAM vs the street, and the depreciation-timing memo for the engine workaround).
const X = require('./NLCINDIA.ctx');
const { F, AS, ASJ, n0, n1, n2, eps, TX, BLD, EPS26ADJ, EPS26, shortDate, debt0, cash0, netDebt0, SH, Q1, L26, AX, CONS } = X;
const O = ASJ.oiBuild, ACT = BLD.OI_ACT.FY26, KEYS = BLD.OI_KEYS.filter(k => k !== 'rda'), LAB = BLD.OI_LABELS, T = ASJ.taxBuild;
const gap = (v, s) => `${v >= s ? '+' : '−'}${Math.abs((v / s - 1) * 100).toFixed(0)}%`;
const oneOffTot = Object.values(BLD.OI_ACT.oneOffs).reduce((s, x) => s + x, 0);
// Depreciation memo: our plant build vs the engine's one rate on gross block (assumptions _depWhy)
const DEP_PLANT = [2800, 3000, 3250], rate = TX.map(t => t.rate / 100);
const epsPlant = F.eps.map((e, i) => e + (F.dep[i] - DEP_PLANT[i]) * (1 - rate[i]) / SH);
const patAx = [AX.pat.FY27E, AX.pat.FY28E], patC = [CONS.pat.FY27E, CONS.pat.FY28E];

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n2(eps[0])} / ₹${n2(eps[1])} / ₹${n2(eps[2])} (FY27-29E), less than half of Axis's and the Bloomberg consensus, because we forecast no regulatory income and a slower build-out`,
  blocks: [
    { p: `Consolidated, profit to owners, before regulatory-deferral income and other one-offs. **Revenue** grows ${AS.revenueGrowth.join(' / ')}%: FY27E adds a full year of Ghatampur's units 2 and 3 and Pachwara's first coal, against the interim-tariff cut; FY28-29E grow only with new solar and mining, because no thermal unit is due before Talabira TPP (2030). **EBITDA margin** ${AS.ebitdaMargin.join(' / ')}% (FY26 31.7%; Q1FY27 31.2%): about half of the guided cut in under-recovery, Ghatampur on a regulated tariff and a rising solar share. **Capex** ₹${AS.capex.map(n0).join(' / ')} cr, about half the company's plan. **Finance cost** ₹${ASJ.interest.map(n0).join(' / ')} cr as debt rises. **Tax plus minorities** ${TX.map(t => n1(t.rate)).join(' / ')}% of PBT (below). The result: profit to owners falls from ₹${n0(F.pat[0])} cr in FY27E to ₹${n0(F.pat[2])} cr in FY29E, as depreciation and interest on the new plants and UPRVUNL's growing share of Ghatampur outrun the revenue they add. ROE ${F.roe.map(n1).join(' / ')}%.` },
    { p: `**Engine workaround (depreciation timing).** Our model applies one depreciation rate (${AS.depRateOnGrossBlock}%) to gross block and adds capex to it at once; it cannot hold Talabira TPP in work in progress until 2030. We chose the rate that matches our plant-by-plant depreciation in total to Sep-2028, so book value at the valuation date is right, but the yearly path is wrong: the model books ₹${n0(F.dep[0])} / ${n0(F.dep[1])} / ${n0(F.dep[2])} cr against our plant build of ₹${DEP_PLANT.map(n0).join(' / ')} cr. On the plant build, EPS would be ₹${epsPlant.map(n2).join(' / ')}: flat rather than falling. The P/E cross-check uses the model's Sep-28E EPS, which is ~₹${n1(((epsPlant[1] + epsPlant[2]) - (eps[1] + eps[2])) / 2)} low on this account; the P/B target is not affected.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (before other income)', ref: 'fin.ebitda' }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income (history incl. regulatory-deferral income)', ref: 'fin.otherIncome' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Net profit to owners (history as reported)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Dividend per share (₹)', ref: 'fin.dps', fmt: 'n2' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
      { name: 'Capex (cash)', ref: 'fin.capex' }, { name: 'Free cash flow (operating cash flow less capex)', ref: 'fin.fcf' },
    ], source: `Company (Screener.in, consolidated, profit to owners), GAM Research estimates. Reported FY26 EPS ₹${n2(EPS26)} includes ~₹${n2(EPS26 - EPS26ADJ)} of one-offs (earnings quality chapter). Net debt ₹${n0(netDebt0)} cr at Mar-26 (borrowings ₹${n0(debt0)} cr less cash and investments ₹${n0(cash0)} cr).` } },
    { exhibit: { type: 'table', title: 'Other income: built from its parts, not plugged (₹ crore)', head: ['', 'FY26 actual', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...KEYS.map(k => [LAB[k], n1(ACT[k]), ...O[k].map(n0)]),
      ['**Recurring other income**', `**${n0(KEYS.reduce((s, k) => s + ACT[k], 0))}**`, '**{{F.otherIncome.0|num}}**', '**{{F.otherIncome.1|num}}**', '**{{F.otherIncome.2|num}}**'],
      ['One-offs (tariff-arrears interest, ECL and provision write-backs, TPS-I part sale, old NTPL payables): not forecast', n0(oneOffTot), '–', '–', '–'],
      ['Other income as reported (AR note 29)', n2(BLD.OI_ACT.reported), '', '', ''],
      ['Regulatory-deferral income (exceptional; not forecast)', n2(ACT.rda), '–', '–', '–'],
      ['Screener "other income" (both together; our history)', n0(BLD.OI_ACT.screener), '', '', ''],
    ], source: `AR FY26 consolidated note 29 and statement of profit and loss; Q1FY27: other income ₹${n1(Q1.otherIncome)} cr, regulatory-deferral income ₹${n1(Q1.rda)} cr. GAM Research (NLCINDIA.build.js, checked against the model in NLCINDIA.ctx.js).` } },
    { exhibit: { type: 'table', title: 'Tax and minorities: built, then entered as one rate (₹ crore)', head: ['', 'FY26 actual', ...TX.map(t => t.y)], rows: [
      ['Profit before tax (model; FY26 incl. regulatory income)', n0(L26.pbt), ...TX.map(t => n0(t.pbt))],
      [`Tax (FY26: deferred-tax credit; then ${T.etr.join(' / ')}% of PBT)`, n0(L26.tax), ...TX.map(t => n0(t.tax))],
      ['Minorities: UPRVUNL (49% of NUPPL)', '', ...T.mi.nuppl.map(n0)],
      ['Minorities: TNPGCL (11% of NTPL)', '', ...T.mi.ntpl.map(n0)],
      ['Minorities: renewable JV partners', '', ...T.mi.others.map(n0)],
      ['Minorities: total', n0(L26.nci), ...TX.map(t => n0(t.mi))],
      { hl: true, cells: ['**Profit to owners**', `**${n0(L26.owners)}**`, ...TX.map(t => `**${n0(t.pat)}**`)] },
      ['Tax plus minorities as % of PBT (the engine\'s "tax rate")', `${n1((L26.tax + L26.nci) / L26.pbt * 100)}%`, ...TX.map(t => `${n1(t.rate)}%`)],
    ], source: 'AR FY26; Q1FY27 results (tax 33.0% of PBT); GAM Research (NLCINDIA.build.js taxMi, checked against the model in NLCINDIA.ctx.js)' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026; ₹ crore unless stated)', head: ['Source (date)', 'Revenue FY27E', 'Revenue FY28E', 'EBITDA FY27E', 'EBITDA FY28E', 'PAT FY27E', 'PAT FY28E', 'EPS FY27E (₹)', 'EPS FY28E (₹)'], rows: [
      ['**GAM (model)**', ...[F.sales[0], F.sales[1], F.ebitda[0], F.ebitda[1], F.pat[0], F.pat[1]].map(v => `**${n0(v)}**`), `**${n2(eps[0])}**`, `**${n2(eps[1])}**`],
      ['GAM with plant-by-plant depreciation (memo)', '', '', '', '', n0(epsPlant[0] * SH), n0(epsPlant[1] * SH), n2(epsPlant[0]), n2(epsPlant[1])],
      [`${AX.broker} (${shortDate(AX.date)})`, n0(AX.revenue.FY27E), n0(AX.revenue.FY28E), n0(AX.ebitda.FY27E), n0(AX.ebitda.FY28E), n0(AX.pat.FY27E), n0(AX.pat.FY28E), n2(AX.eps.FY27E), n2(AX.eps.FY28E)],
      [`Bloomberg consensus (via SBI Securities, ${shortDate(X.SB.date)})`, n0(CONS.sales.FY27E), n0(CONS.sales.FY28E), n0(CONS.ebitda.FY27E), n0(CONS.ebitda.FY28E), n0(CONS.pat.FY27E), n0(CONS.pat.FY28E), n2(CONS.pat.FY27E / SH), n2(CONS.pat.FY28E / SH)],
      ['GAM vs Axis', gap(F.sales[0], AX.revenue.FY27E), gap(F.sales[1], AX.revenue.FY28E), gap(F.ebitda[0], AX.ebitda.FY27E), gap(F.ebitda[1], AX.ebitda.FY28E), gap(F.pat[0], patAx[0]), gap(F.pat[1], patAx[1]), '', ''],
      ['GAM vs consensus', gap(F.sales[0], CONS.sales.FY27E), gap(F.sales[1], CONS.sales.FY28E), gap(F.ebitda[0], CONS.ebitda.FY27E), gap(F.ebitda[1], CONS.ebitda.FY28E), gap(F.pat[0], patC[0]), gap(F.pat[1], patC[1]), '', ''],
    ], source: 'Axis Securities result update (29-May-2026, read in full; attributable PAT incl. regulatory items); Bloomberg consensus as quoted by SBI Securities (1-Jun-2026; consensus EPS = PAT / 138.66 cr shares). No other broker estimates dated up to 30-Sep-2026 were available to us.' } },
    { callout: `**Where we differ:** our revenue is close to consensus; the gap is in profit. Axis and the consensus carry PAT of ₹${n0(patAx[0])} cr and ₹${n0(patC[0])} cr for FY27E, roughly FY26's reported ₹${n0(L26.owners)} cr, which contained ₹${n0(L26.rda)} cr of regulatory income, ₹${n0(X.CORE26.oiOneOffs)} cr of one-off other income and a ₹${n0(X.ONE.deferredTaxCredit)} cr tax credit. Take those out and FY26 was ~₹${n0(X.CORE26.pat)} cr. If CERC's pending orders produce another ₹500-900 cr of regulatory income in FY27, reported PAT will beat our forecast by that much; we do not count on it, and the street's EPS is not a like-for-like base for a P/E.` },
  ],
};
module.exports = { forecasts };

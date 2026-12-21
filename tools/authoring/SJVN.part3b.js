// SJVN report, part 3b: our forecasts (business build, P&L and cash summary, other-income build, GAM vs street).
const X = require('./SJVN.ctx');
const { F, AS, ASJ, n0, n1, n2, eps, OI, BLD, SEGS, SG, EPS26ADJ, EPS26, shortDate, BK, debt0, cash0, netDebt0, Q1 } = X;
const O = ASJ.oiBuild, ACT = BLD.OI_ACT, KEYS = BLD.OI_KEYS, LAB = BLD.OI_LABELS, SK = BLD.SEG_KEYS, SL = BLD.SEG_LABELS, f26 = SG.fy26;
const gapE = (v, s) => `${v >= s ? '+' : '−'}${Math.abs((v / s - 1) * 100).toFixed(0)}%`;
const EL = BK('Elara Securities'), HD = BK('HDFC Securities (retail)'), MN = BK('Monarch Networth');
const nd = F.treasury.map(t => -t), actTot = y => KEYS.reduce((s, k) => s + ACT[y][k], 0) + ACT[y].oneOffs;
const fy26Seg = { hydro: f26.standaloneCore, solarSjvn: 0, dhaulasidh: 0, buxar: f26.buxar, sgel: f26.sgel, other: f26.otherElim };

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n2(eps[0])} / ₹${n2(eps[1])} / ₹${n2(eps[2])} (FY27-29E), built plant by plant; FY28E is ${gapE(eps[1], EL.eps.FY28E).replace('−', '')} below Elara and ${gapE(eps[1], HD.eps.FY28E).replace('+', '')} above HDFC Securities`,
  blocks: [
    { p: `Consolidated, profit to owners, with no true-ups, impairments, exchange losses or regulatory-deferral movements. **Revenue** grows ${AS.revenueGrowth.map(n1).join(' / ')}% on FY26's reported ₹4,528 cr (which included ₹671 cr of true-ups): Buxar's two units, a full year of Bikaner, the 850 MW GUVNL solar and Dhaulasidh, against a weak-water FY27 for the old hydro plants. **EBITDA margin** ${AS.ebitdaMargin.map(n1).join(' / ')}%: lower than the hydro years because Buxar's fuel is about half its revenue. **Depreciation** ₹${F.dep.map(n0).join(' / ')} cr and **finance cost** ₹${AS.interest.map(n0).join(' / ')} cr as Buxar Unit-2 and the new solar stop capitalising their costs (Q1FY27: ₹${n0(Q1.dep)} cr and ₹${n0(Q1.fin)} cr). **Tax** ${AS.taxRate.join(' / ')}% of PBT: 25.17% for SJVN under the new regime, with no credit for the subsidiaries' losses. **Dividend** at the government floor: ₹${F.dps.map(n2).join(' / ')}. **Capex** ₹${AS.capex.map(n0).join(' / ')} cr, ~85% of guidance.` },
    { exhibit: { type: 'table', title: 'Revenue and EBITDA by business (₹ crore)', head: ['Business', 'FY26 revenue', 'FY27E revenue', 'FY28E revenue', 'FY29E revenue', 'FY29E EBITDA', 'FY29E margin'], rows: [
      ...SK.map(k => [SL[k], n0(fy26Seg[k]), ...SEGS.map(s => n0(s.parts[k].rev)), n0(SEGS[2].parts[k].ebitda), SEGS[2].parts[k].rev ? `${Math.round(SEGS[2].parts[k].ebitda / SEGS[2].parts[k].rev * 100)}%` : '–']),
      ['Earlier-year tariff true-ups (one-off)', n0(f26.trueUps), '–', '–', '–', '–', '–'],
      { hl: true, cells: ['**Total (= model)**', `**${n0(f26.total)}**`, ...F.sales.map(v => `**${n0(v)}**`), `**${n0(F.ebitda[2])}**`, `**${Math.round(F.ebitda[2] / F.sales[2] * 100)}%**`] },
    ], source: 'AR FY26, FY26 presentation (FY26 split; SGEL as reported by the subsidiary); GAM Research (segBuild in assumptions.json, synced by SJVN.build.js and checked against the model in SJVN.ctx.js). Assumptions behind each line in segments.json.' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (before other income)', ref: 'fin.ebitda' }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Depreciation and impairment', ref: 'fin.dep' },
      { name: 'Net profit to owners (history as reported)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Dividend per share (₹)', ref: 'fin.dps', fmt: 'n2' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
      { name: 'Capex (cash)', ref: 'fin.capex' }, { name: 'Free cash flow (operating cash flow less capex)', ref: 'fin.fcf' },
    ], source: `Company (Screener.in, consolidated), GAM Research estimates. Reported FY26 EPS ₹${n2(EPS26)} includes ~₹${n2(EPS26 - EPS26ADJ)} of net one-offs (earnings quality section). Net debt ₹${n0(netDebt0)} cr at Mar-26 (borrowings ₹${n0(debt0)} cr less cash and investments ₹${n0(cash0)} cr), ₹${nd.map(n0).join(' / ')} cr at Mar-27/28/29E.` } },
    { exhibit: { type: 'table', title: 'Other income: built from its parts, not plugged (₹ crore)', head: ['', 'FY25 actual', 'FY26 actual', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...KEYS.map(k => [LAB[k], n1(ACT.FY25[k]), n1(ACT.FY26[k]), ...O[k].map(n0)]),
      ['Income-tax refund interest and late-payment surcharge (not forecast)', n1(ACT.FY25.oneOffs), n1(ACT.FY26.oneOffs), '–', '–', '–'],
      { hl: true, cells: ['**Other income incl. JV share (= engine)**', `**${n0(actTot('FY25'))}**`, `**${n0(actTot('FY26'))}**`, '**{{F.otherIncome.0|num}}**', '**{{F.otherIncome.1|num}}**', '**{{F.otherIncome.2|num}}**'] },
    ], source: 'AR FY26 consolidated note 2.36 and statement of profit and loss. Screener shows FY26 other income of ₹180 cr (it nets a ₹15 cr asset write-off as an exceptional item). Q1FY27 other income ₹35 cr; deposit interest falls as cash (₹2,523 cr at Mar-26) is spent on projects.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['Source (date)', 'EPS FY27E', 'EPS FY28E', 'GAM vs FY27E', 'GAM vs FY28E'], rows: [
      ['**GAM (model)**', `**${n2(eps[0])}**`, `**${n2(eps[1])}**`, '', ''],
      ...[EL, HD, MN].map(s => [`${s.broker.replace(' (retail)', '')} (${shortDate(s.date)})${s.verified ? '' : ' *'}`, n1(s.eps.FY27E), n1(s.eps.FY28E), gapE(eps[0], s.eps.FY27E), gapE(eps[1], s.eps.FY28E)]),
    ], source: 'Elara (estimates from the 11-Feb-2026 note, "unchanged" on 3-Aug-2026; * press report), HDFC Securities (26-Feb-2026) and Monarch Networth (16-Dec-2025) notes read in full. JM Financial\'s estimates were not available.' } },
    { callout: `**Where we differ:** the street notes we read predate Q1FY27's weak water and Buxar Unit-2's late start. Elara's ₹${n1(EL.eps.FY27E)} for FY27E needs Buxar near its norm all year and the solar on time; Monarch's ₹${n1(MN.eps.FY28E)} for FY28E needs ~₹3,180 cr of profit, 1.8x our ₹${n0(F.pat[1])} cr. We assume Buxar at ~65% / 72% / 78% availability, new solar a quarter or two late and Arun-3 outside the forecast years. If Buxar ran at its 85% norm from FY28, FY28E EPS would be ~₹0.8 higher (its fixed charge, ~₹2,700 cr a year for both units, is earned in proportion to availability); if FY28 is another dry year like FY27, ~₹0.55 lower.` },
  ],
};
module.exports = { forecasts };

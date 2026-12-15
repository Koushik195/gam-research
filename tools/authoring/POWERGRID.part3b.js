// POWERGRID report, part 3b: our forecasts (drivers, P&L and cash summary, other-income build, GAM vs street).
const X = require('./POWERGRID.ctx');
const { F, A, AS, ASJ, n0, n1, n2, b, eps, OI, BLD, Q1, EPS26ADJ, EPS26, shortDate, BK, debt0, cash0, netDebt0, CX } = X;
const O = ASJ.oiBuild, ACT = BLD.OI_ACT, KEYS = BLD.OI_KEYS, LAB = BLD.OI_LABELS;
const gapE = (v, s) => `${v >= s ? '+' : '−'}${Math.abs((v / s - 1) * 100).toFixed(0)}%`;
const MO = BK('Motilal Oswal'), PLB = BK('Prabhudas Lilladher'), ID = BK('ICICI Direct'), GJ = BK('Geojit'), KO = BK('Kotak Institutional Equities');
const nd = F.treasury.map(t => -t);
const avgSt = k => [MO, PLB, ID].reduce((s, x) => s + x.eps[k], 0) / 3;

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])} (FY27-29E), ${gapE(eps[1], avgSt('FY28E'))} vs the street in FY28E; growth returns only from FY28`,
  blocks: [
    { p: `Consolidated, with no prior-period true-ups, regulatory-deferral movements or tax one-offs. **Revenue** grows ${AS.revenueGrowth.join(' / ')}%: FY27E is held back by the loss of most true-up and differential-tariff income (~₹1,300 cr in FY26) and the step-down on ageing assets, and lifted by FY26's ₹${n0(CX.capitalisation.FY26)} cr of capitalisation earning a full year; FY28-29E follow capitalisation of ₹30,000-45,000 cr a year. **EBITDA margin** ${AS.ebitdaMargin.join(' / ')}% (Q1FY27 ${n1(Q1.ebitda ? (Q1.ebitda - Q1.otherIncome - Q1.jv) / (Q1.transmission + Q1.consultancy + Q1.telecom) * 100 : 0)}%), rising as finance-lease TBCB income (no operating cost, no depreciation) grows. **Depreciation** ${AS.depRateOnGrossBlock}% of gross block (engine workaround: the engine depreciates all capex, but new TBCB lines on finance leases are never depreciated). **Interest** ₹${AS.interest.map(n0).join(' / ')} cr as debt rises with capex. **Tax** ${AS.taxRate[0]}% (Q1FY27 ${n1(Q1.tax / (Q1.ebitda - Q1.dep - Q1.interest) * 100)}%). **Payout** ${AS.payout.join(' / ')}% (DPS ~₹9 held). Q1FY27 profit was ₹${n0(Q1.pat)} cr; our FY27E needs ~₹${n0((F.pat[0] - Q1.pat) / 3)} cr a quarter for the rest of the year as capitalisation builds.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (before other income)', ref: 'fin.ebitda' }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income incl. JV share', ref: 'fin.otherIncome' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Net profit (history as reported)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Dividend per share (₹)', ref: 'fin.dps', fmt: 'n2' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
      { name: 'Capex (cash)', ref: 'fin.capex' }, { name: 'Free cash flow (operating cash flow less capex)', ref: 'fin.fcf' },
    ], source: `Company (Screener.in, consolidated; FY26 on the company's presentation), GAM Research estimates. Reported FY26 EPS ₹${n2(EPS26)} includes ~₹${n2(EPS26 - EPS26ADJ)} of one-offs (earnings quality section). Net debt ₹${n0(netDebt0)} cr at Mar-26 (borrowings ₹${n0(debt0)} cr less cash and investments ₹${n0(cash0)} cr), ₹${nd.map(n0).join(' / ')} cr at Mar-27/28/29E. Historical DPS is Screener's (payout × EPS); the company declared ₹9.00 a share in both FY25 and FY26.` } },
    { exhibit: { type: 'table', title: 'Other income: built from its parts, not plugged (₹ crore)', head: ['', 'FY25 actual', 'FY26 actual', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...KEYS.map(k => [LAB[k], n0(ACT.FY25[k]), n0(ACT.FY26[k]), ...O[k].map(n0)]),
      { hl: true, cells: ['**Other income in the model (= engine)**', `**${n0(BLD.actTotal('FY25'))}**`, `**${n0(BLD.actTotal('FY26'))}**`, '**{{F.otherIncome.0|num}}**', '**{{F.otherIncome.1|num}}**', '**{{F.otherIncome.2|num}}**'] },
    ], source: `AR FY26 consolidated note 36 and P&L (FY25 includes a ₹246 cr gain on selling investments in "write-backs and miscellaneous"). Q1FY27 other income ₹${Q1.otherIncome} cr, JV share ₹${Q1.jv} cr. Totals tie to the AR: FY25 ₹1,667.06 cr − JV ₹110.26 cr; FY26 ₹951.56 cr − ₹132.34 cr.` } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['Source (date)', 'EPS FY27E', 'EPS FY28E', 'Basis'], rows: [
      ['**GAM**', `**${n1(eps[0])}**`, `**${n1(eps[1])}**`, '**Consolidated, before one-offs**'],
      ...[MO, PLB, ID, GJ].map(s => [`${s.broker} (${shortDate(s.date)})${s.verified ? '' : ' *'}`, n1(s.eps.FY27E), n1(s.eps.FY28E), s.eps._basis]),
      [`${KO.broker} (${shortDate(KO.date)})`, '–', n1(KO.eps.FY28E), KO.eps._basis],
      ['GAM vs average of MOSL, PL, ICICI Direct', gapE(eps[0], avgSt('FY27E')), gapE(eps[1], avgSt('FY28E')), ''],
    ], source: 'Broker notes (Aug-2026); * Geojit from a DSIJ summary (PAT ÷ 930.06 cr shares); GAM Research' } },
    { callout: `**Where we differ:** we are ${gapE(eps[0], avgSt('FY27E')).replace('−', '')} below the verified street average for FY27E and ${gapE(eps[1], avgSt('FY28E')).replace('−', '')} for FY28E. The street treats most of the Q1FY27 shortfall as timing and assumes the run-rate jumps; we treat the ageing-asset step-down as recurring and the differential-tariff interest as mostly gone, and we let the new capitalisation earn in over the year. Kotak's ₹${n1(KO.eps.FY28E)} implied FY28E is the high end; Kotak still rates the stock REDUCE because it sees the growth as back-ended.` },
  ],
};
module.exports = { forecasts };

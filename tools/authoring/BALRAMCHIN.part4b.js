// Balrampur report, part 4b: management & governance scorecard; our forecasts vs the street.
const X = require('./BALRAMCHIN.ctx2');
const { n0, n1, n2, C, D, F, AS, YRS, SEGF, SUG, DIS, PLA, BS, BD, fy26, FY26, hdfc, dam, elara, jm, A, b, epsBase } = X;
const G = C.governance, PAY = G.pay, HE = hdfc.est;
const gap = (a, c) => `${a >= c ? '+' : '−'}${Math.abs(Math.round((a / c - 1) * 100))}%`;
const damEb = Math.round(FY26.ebitdaStandalone * 1.536); // DAM Capital: FY27 EBITDA +53.6% (on FY26 standalone EBITDA)

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management & governance: GREEN. A founder family that has shared cash with minority shareholders for a decade and took its full share of the 2026 issue; executive chairman, generous chairman pay and a next generation still building its record',
  blocks: [
    { p: `Vivek Saraogi, Chairman and Managing Director, is a sugar-industry veteran and one of the youngest presidents the Indian Sugar Mills Association has had; his daughter Avantika Saraogi, Executive Director and the fourth generation of the family in the business, leads cane development and the PLA business and spoke for PLA on the Q1FY27 call; Praveen Gupta is Whole-time Director and Pramod Patwari CFO. The board has seven members, four of them independent (including two retired IAS officers: Dr Indu Bhushan, former CEO of the National Health Authority and lead independent director, and Chandra Kishore Mishra, a former Union Health Secretary); a further independent director was appointed with the Q1FY27 results. The Chairman was paid ₹${n2(PAY.cmdFy26)} cr in FY26 (+${n1(PAY.cmdIncrease)}%), ${PAY.cmdMedianMultiple} times the median employee and ~${n1(PAY.cmdFy26 / 347.2 * 100)}% of standalone profit; independent directors receive ₹25 lakh of commission each. Related-party dealings are small and plain: pay, commission, ₹7.8 cr of CSR spent through the Balrampur Foundation, the gratuity fund and the Auxilo associate; promoter companies only receive dividends. The record that matters most: six buybacks and rising dividends over ten years, and in 2026 a preferential issue in which the promoters paid ₹193 cr at the same ₹483 as everyone else to avoid dilution.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Promoter and pledges', 'Saraogi family 42.86%, no pledge; shares moving into a family trust (succession)', 'Green'],
      ['Treatment of minorities', 'Six buybacks (₹1,009 cr incl. tax) and ₹655 cr of dividends in ten years; promoters pro rata in the 2026 issue', 'Green'],
      ['Board', '7 directors, 4 independent; the Chairman is also the MD (executive chairman)', 'Amber'],
      ['Pay', `Chairman ₹${n2(PAY.cmdFy26)} cr, ${PAY.cmdMedianMultiple}x the median; executive director ₹${n2(PAY.edFy26)} cr; whole-time director ₹${n2(PAY.wtdFy26)} cr`, 'Amber'],
      ['Related parties', 'No trading with promoter entities; CSR through a related foundation (₹7.8 cr)', 'Green'],
      ['Disclosure', 'Quarterly crush, recovery, routes, transfer prices, stock and PLA progress; segment ROCE not disclosed', 'Green'],
      ['Audit', 'Unmodified opinions (FY26)', 'Green'],
      ['Capital allocation', 'Disciplined in sugar and distilleries; PLA is a ₹3,080 cr bet on an untested product, two budget increases', 'Amber'],
    ], source: 'AR FY26 (Board\'s report Annexure I, corporate governance report, note 38(10)); Q4FY26 and Q1FY27 presentations' } },
    { callout: '**Our read:** governance is a strength. The risk we would watch is not behaviour but concentration of judgement: the same family that runs the sugar business is now running a new-to-India chemical business, and PLA\'s budget has already moved twice. We would like to see PLA unit economics (yields, price, margin) disclosed quarterly once it starts.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs street', kicker: 'Forecasts', title: `Our forecasts vs the street: EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}}; well above HDFC Securities (written before the sugar spike), below what DAM Capital's ₹47 sugar implies for FY27`,
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts (₹ crore)', head: ['', 'FY26 (actual)', 'FY27E', 'FY28E', 'FY29E', 'Driver'], wide: [5], rows: [
      ['Revenue', '{{A.sales.11|num}}', '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}', 'Sugar price, PLA from Jan-2027'],
      ['  Sugar (incl. co-gen; incl. inter-segment)', n0(fy26.sugarRevM), ...SEGF.sugar.revenue.map(n0), `${BS.realisation.join(' / ')} ₹/kg; ${SUG.map(s => n0(s.vol)).join(' / ')} lakh qtl`],
      ['  Distillery', n0(fy26.distRev), ...SEGF.dist.revenue.map(n0), `${BD.volume.join(' / ')} cr litres at ₹${BD.realisation.join(' / ')}`],
      ['  PLA', n0(fy26.plaRev), ...SEGF.pla.revenue.map(n0), `${PLA.map(p => n0(p.t / 1000) + 'k').join(' / ')} tonnes`],
      ['  Eliminations', n0(fy26.elim), ...SEGF.elim.revenue.map(n0), 'Molasses/syrup to distillery; sugar to PLA'],
      ['EBITDA', '{{A.ebitda.11|num}}', '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}', `Sugar ₹${SUG.map(s => n0(s.e)).join(' / ')} cr; distillery ₹${DIS.map(s => n0(s.e)).join(' / ')} cr; PLA ₹${PLA.map(s => n0(s.e)).join(' / ')} cr; unallocated ₹${AS.unallocated.join(' / ')} cr`],
      ['EBITDA margin', '{{A.ebitdaMargin.11|pct}}', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}', ''],
      ['Depreciation', '{{A.dep.11|num}}', '{{F.dep.0|num}}', '{{F.dep.1|num}}', '{{F.dep.2|num}}', 'PLA ~₹140 cr a year from Dec-2026'],
      ['Finance cost', '{{A.interest.11|num}}', '{{F.interest.0|num}}', '{{F.interest.1|num}}', '{{F.interest.2|num}}', 'On the modelled debt path; PLA net of the 5% subvention'],
      ['Other income incl. associate', '{{A.otherIncome.11|num}}', '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}', 'Auxilo share, insurance, scrap, fund gains'],
      ['Net profit', '{{A.pat.11|num}}', '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}', `Tax ${AS.taxRate[0]}%`],
      { hl: true, cells: ['**EPS (₹)**', '**17.89 (pro forma; 18.74 reported)**', '**{{F.eps.0|n1}}**', '**{{F.eps.1|n1}}**', '**{{F.eps.2|n1}}**', 'On 21.13 cr shares'] },
      ['Dividend per share (₹)', '3.50', '{{F.dps.0|n1}}', '{{F.dps.1|n1}}', '{{F.dps.2|n1}}', `Payout ${AS.payout[0]}%`],
      ['Net debt (shown negative)', n0(-C.debt.mar26.netDebtScreener), '{{F.treasury.0|num}}', '{{F.treasury.1|num}}', '{{F.treasury.2|num}}', 'Mar-26 before the ₹450 cr issue; March = seasonal peak'],
      ['ROE', '{{A.roe.11|pct}}', '{{F.roe.0|pct}}', '{{F.roe.1|pct}}', '{{F.roe.2|pct}}', ''],
    ], source: 'GAM Research; AR FY26' } },
    { exhibit: { type: 'table', title: 'Against the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', 'HDFC Securities (12-Jul-2026)', 'Gap', 'DAM Capital (1-Sep-2026)', 'Comment'], wide: [5], rows: [
      ['FY27E revenue (₹ cr)', '{{F.sales.0|num}}', n0(HE.FY27E.revenue), gap(F.sales[0], HE.FY27E.revenue), 'n.d.', 'HDFC wrote before the July-August sugar spike'],
      ['FY27E EBITDA (₹ cr)', '{{F.ebitda.0|num}}', n0(HE.FY27E.ebitda), gap(F.ebitda[0], HE.FY27E.ebitda), `~${n0(damEb)} (+53.6%)`, `DAM uses ₹47/kg sugar; we use ₹${BS.realisation[0]}`],
      ['FY27E EPS (₹)', '{{F.eps.0|n1}}', n1(HE.FY27E.eps), gap(F.eps[0], HE.FY27E.eps), 'n.d.', 'Our FY27E D&A carries ~₹50 cr of engine timing (EPS ~₹1.8)'],
      ['FY28E EBITDA (₹ cr)', '{{F.ebitda.1|num}}', n0(HE.FY28E.ebitda), gap(F.ebitda[1], HE.FY28E.ebitda), 'PLA adds 23.6%', 'Our PLA ₹220 cr'],
      { hl: true, cells: ['**FY28E EPS (₹)**', '**{{F.eps.1|n1}}**', `**${n1(HE.FY28E.eps)}**`, `**${gap(F.eps[1], HE.FY28E.eps)}**`, 'n.d.', 'Peak year in our model'] },
      ['FY29E EBITDA (₹ cr)', '{{F.ebitda.2|num}}', n0(HE.FY29E.ebitda), gap(F.ebitda[2], HE.FY29E.ebitda), 'n.d.', 'We assume sugar margins normalise'],
      ['FY29E EPS (₹)', '{{F.eps.2|n1}}', n1(HE.FY29E.eps), gap(F.eps[2], HE.FY29E.eps), 'n.d.', ''],
    ], source: `HDFC Securities Pick of the Week (12-Jul-2026); DAM Capital via Business Today (1-Sep-2026); Elara (Feb-2026) and JM Financial (Nov-2025) disclose no absolute estimates in the summaries we read. ${D.street.consensus}` } },
    { callout: `**Where we differ.** HDFC Securities' July numbers (EBITDA ₹815-1,050 cr for FY27-29E at a flat 11.8% margin) predate the 15% jump in sugar prices; ours are higher in every year. DAM Capital, writing after it, has FY27 EBITDA ~₹${n0(damEb)} cr on ₹47/kg sugar; ours is ₹{{F.ebitda.0|num}} cr at ₹${BS.realisation[0]}/kg: each ₹1/kg is ~₹${n0(SUG[0].vol)} cr. Our FY29E is lower than FY28E because we assume the 2026 sugar windfall fades as the cane price rises, which is the main way we differ from the street's straight-line growth.` },
  ],
};

module.exports = { governance, forecasts };

// AWL report, part 4b: management & governance scorecard; our forecasts vs the street.
const X = require('./AWL.ctx2');
const { n0, n1, n2, C, D, F, SC, AS, YRS, SEGF, epsBase, isec, nuv, jef, VB, BUILD, fy26, FY26, epsCagrFwd, ebCagrFwd, netCash26 } = X;
const G = C.governance, RP = C.related;
const NUV_PX = 200, NUV_PE = [19, 16, 13], nuvEps = NUV_PE.map(p => NUV_PX / p); // Nuvama, 30-Apr-2026: stock at 19x/16x/13x FY27E/28E/29E (price ~₹200)
const IE = isec.est, gap = (a, c) => `${a >= c ? '+' : '−'}${Math.abs(Math.round((a / c - 1) * 100))}%`;

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management & governance: AMBER. A clean audit and unusually open disclosure; a new owner who is also the main supplier, a new chief executive and still no permanent finance chief',
  blocks: [
    { p: `AWL is run by people who have been there since the start. ${G.md.split(' (')[0]}, chief executive since 4-Nov-2025, was the finance chief; his predecessor Angshu Mallick, with the company since 1999, stays as Executive Deputy Chairman; Saumin Sheth is executive director and chief operating officer. ${G.cfo.split(' (')[0]} has been interim finance chief since November 2025, almost eleven months by the as-of date. The board has nine directors under an independent non-executive chairman, Dorab Mistry; Wilmar's own chairman, Kuok Khoon Hong, sits on it as a non-executive director. The auditor is ${G.auditor.split(';')[0]}, with an unmodified opinion. Disclosure is better than most: segment volumes, revenue, EBITDA per tonne, capital employed and return on capital every quarter, a reconciliation of reported to operational EBITDA, regular calls and an investor day. The questions are about the owner, not the managers: Wilmar is now sole promoter with ${D.ownership.promoters}% and supplied ₹${n0(RP.wilmarTradingFy26)} cr of oil in FY26; the Madhur brand is licensed from another Wilmar company; and the secretarial audit notes that transactions with two Wilmar-linked entities (Erca Wilmar Cosmetic Ingredients and Repi Soap and Detergent) went ahead without prior audit-committee approval "due to business exigencies" and were ratified on 27-Apr-2026. Old Adani links are winding down but not gone: a ₹${n0(RP.adaniEstateScope)} cr property purchase from Adani Estate Management has ₹${n0(RP.adaniEstateAdvance)} cr paid as advance.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Controlling shareholder', `Wilmar International ${D.ownership.promoters}% (sole control since 19-Nov-2025); a strategic, long-term owner in the same business; no pledge reported`, 'Green'],
      ['Related-party dealings', `₹${n0(RP.purchasesFy26)} cr of purchases from related parties in FY26 (${RP.purchasesPctOfMaterials}% of materials), ₹${n0(RP.wilmarTradingFy26)} cr from Wilmar Trading; shareholders approve the material ones each year; Madhur licence from a Wilmar company at ${RP.madhurRoyaltyPct}%`, 'Amber'],
      ['Controls', 'Two related-party transactions without prior audit-committee approval, ratified in Apr-2026 (secretarial audit); a ₹9,440 fine from each exchange for a late XBRL filing', 'Amber'],
      ['Management continuity', 'New MD & CEO (the former CFO) from Nov-2025; founder-era MD stays as Executive Deputy Chairman; interim CFO since Nov-2025', 'Amber'],
      ['Board', 'Nine directors; independent non-executive chairman; Wilmar\'s chairman a non-executive director', 'Green'],
      ['Audit and disclosure', 'S R B C & Co LLP, unmodified; per-tonne, segment EBITDA and ROCE data each quarter; operational-EBITDA reconciliation', 'Green'],
      ['Balance-sheet presentation', '₹7,013 cr of bank trade credit outside borrowings; capital-management note shows nil net debt while the ten-year table shows 2.0x', 'Amber'],
      ['Shareholder returns', 'First dividend ₹1 a share for FY26 (12% payout); ROCE 13% vs a 20% target', 'Amber'],
      ['Legacy Adani links', `Property agreement with Adani Estate Management (₹${n0(RP.adaniEstateScope)} cr, ₹${n0(RP.adaniEstateAdvance)} cr advanced); port and other services from Adani companies; reclassified as public in Mar-2026`, 'Amber'],
      ['Employee options', `ESOP 2024 through a trust that buys shares in the market (₹157 cr so far); charge ₹${FY26.shareBasedPay} cr in FY26`, 'Green'],
    ], source: 'AR FY26 (directors\' report, corporate governance report, secretarial audit report, notes 16, 35, 40, 42); Q1FY27 call' } },
    { callout: '**Our read:** the operating team is experienced and the reporting is candid. The governance risk is structural rather than behavioural: a 57% parent that also sells AWL a fifth of its inputs and licenses it a brand. We would like to see a permanent finance chief, related-party approvals taken before the event every time, and the trade credits shown with debt in the company\'s own net-debt figure.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs street', kicker: 'Forecasts', title: `Our forecasts vs the street: EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}}; ${gap(F.eps[1], IE.FY28E.eps).replace('−', '')} below ICICI Securities and ~${Math.round((1 - F.eps[1] / nuvEps[1]) * 100)}% below what Nuvama's multiples imply for FY28E`,
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts (₹ crore)', head: ['', 'FY26 (actual)', 'FY27E', 'FY28E', 'FY29E', 'Driver'], wide: [5], rows: [
      ['Revenue', '{{A.sales.10|num}}', '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}', 'Oil prices up in FY27E, duty cut in FY28E'],
      ['  Edible oils', n0(fy26.eoRev), n0(SEGF.eo.revenue[0]), n0(SEGF.eo.revenue[1]), n0(SEGF.eo.revenue[2]), `Volume +${VB.eo.volGrowth.join('/')}%; revenue per tonne +${VB.eo.priceGrowth[0]}/${VB.eo.priceGrowth[1]}/+${VB.eo.priceGrowth[2]}%`],
      ['  Food & FMCG', n0(fy26.foodRev), n0(SEGF.food.revenue[0]), n0(SEGF.food.revenue[1]), n0(SEGF.food.revenue[2]), `+${AS.segments[1].growth.join('/')}% incl. Madhur`],
      ['  Industry essentials', n0(fy26.ieRev), n0(SEGF.ie.revenue[0]), n0(SEGF.ie.revenue[1]), n0(SEGF.ie.revenue[2]), `Volume +${VB.ie.volGrowth.join('/')}%`],
      ['Operational EBITDA', '{{A.ebitda.10|num}}', '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}', `Oils ₹${VB.eo.ebitdaPerT.map(n0).join(' / ')} a tonne; food ${AS.segments[1].marginPct.join(' / ')}%; essentials ₹${VB.ie.ebitdaPerT.map(n0).join(' / ')}; unallocated ₹${AS.unallocated.join(' / ')} cr`],
      ['EBITDA margin', '{{A.ebitdaMargin.10|pct}}', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}', ''],
      ['Depreciation', '{{A.dep.10|num}}', '{{F.dep.0|num}}', '{{F.dep.1|num}}', '{{F.dep.2|num}}', `Capex ₹${AS.capex[0]} cr a year`],
      ['Finance cost', '{{A.interest.10|num}}', '{{F.interest.0|num}}', '{{F.interest.1|num}}', '{{F.interest.2|num}}', 'Trade credits and working-capital loans; ~0.9% of revenue'],
      ['Other income incl. joint ventures', `${n0(X.oiRecurring26 + FY26.jvShare)} (recurring)`, '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}', 'Deposit interest, customer interest, fund gains, joint-venture share'],
      ['Net profit', '{{A.pat.10|num}}', '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}', `Tax ${AS.taxRate[0]}% of profit incl. joint ventures`],
      { hl: true, cells: ['**EPS (₹)**', `**8.04 (${n2(epsBase[2026])} before exceptional)**`, '**{{F.eps.0|n1}}**', '**{{F.eps.1|n1}}**', '**{{F.eps.2|n1}}**', `~${n1(epsCagrFwd)}% a year FY26-29E; EBITDA ~${n1(ebCagrFwd)}% a year`] },
      ['Dividend per share (₹)', '1.00', '{{F.dps.0|n1}}', '{{F.dps.1|n1}}', '{{F.dps.2|n1}}', `Payout ${AS.payout.join('/')}%`],
      ['Net debt incl. trade credits (shown negative)', n0(netCash26), '{{F.treasury.0|num}}', '{{F.treasury.1|num}}', '{{F.treasury.2|num}}', 'Working capital ~9% of sales'],
      ['ROE', '{{A.roe.10|pct}}', '{{F.roe.0|pct}}', '{{F.roe.1|pct}}', '{{F.roe.2|pct}}', ''],
    ], source: 'GAM Research; AR FY26' } },
    { exhibit: { type: 'table', title: 'Against the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', 'ICICI Securities (4-Feb-2026)', 'Gap', 'Nuvama (implied, 30-Apr-2026)', 'Comment'], wide: [5], rows: [
      ['FY27E revenue (₹ cr)', '{{F.sales.0|num}}', n0(IE.FY27E.revenue), gap(F.sales[0], IE.FY27E.revenue), 'n.d.', 'I-Sec wrote before oil prices rose ~10% in March 2026'],
      ['FY27E EBITDA (₹ cr)', '{{F.ebitda.0|num}}', n0(IE.FY27E.ebitda), gap(F.ebitda[0], IE.FY27E.ebitda), 'n.d.', 'Q1FY27 alone was ₹693 cr; I-Sec\'s basis excludes hedge gains'],
      ['FY27E EPS (₹)', '{{F.eps.0|n1}}', n1(IE.FY27E.eps), gap(F.eps[0], IE.FY27E.eps), `~${n1(nuvEps[0])}`, 'We carry finance cost of ₹760 cr and a 26.5% tax rate'],
      ['FY28E revenue (₹ cr)', '{{F.sales.1|num}}', n0(IE.FY28E.revenue), gap(F.sales[1], IE.FY28E.revenue), 'n.d.', 'We assume lower oil prices after the duty cut'],
      ['FY28E EBITDA (₹ cr)', '{{F.ebitda.1|num}}', n0(IE.FY28E.ebitda), gap(F.ebitda[1], IE.FY28E.ebitda), 'n.d.', ''],
      { hl: true, cells: ['**FY28E EPS (₹)**', '**{{F.eps.1|n1}}**', `**${n1(IE.FY28E.eps)}**`, `**${gap(F.eps[1], IE.FY28E.eps)}**`, `~${n1(nuvEps[1])}`, `Nuvama: stock at ${NUV_PE.join('x / ')}x FY27E/28E/29E P/E at ~₹${NUV_PX}`] },
      ['FY29E EPS (₹)', '{{F.eps.2|n1}}', 'n.d.', '–', `~${n1(nuvEps[2])}`, 'Jefferies (21-May-2026): ~10% revenue growth; estimates not disclosed in summaries'],
    ], source: `ICICI Securities results update (4-Feb-2026); Nuvama via Business Today (30-Apr-2026), EPS implied from the quoted P/E multiples at a share price of about ₹${NUV_PX}; ${D.street.consensus.note}` } },
    { callout: `**Where we differ.** Against ICICI Securities our revenue and EBITDA are higher (its note predates the price rise and the strong Q1) but our EPS is lower, because we carry more finance cost and depreciation. Against Nuvama's implied numbers we are far lower: FY28E EPS of ₹${n1(F.eps[1])} against ~₹${n1(nuvEps[1])}, which would need ~₹${n0((nuvEps[1] - F.eps[1]) * X.SHARES / (1 - AS.taxRate[1] / 100))} cr more pre-tax profit, i.e. edible oils near ₹5,000 a tonne and food margins above 6%. Our bull case (EPS ₹${n1(SC.bull.eps[1])} in FY28E) is roughly there. Neither broker note we could read was written after the 24-Sep duty cut.` },
  ],
};

module.exports = { governance, forecasts };

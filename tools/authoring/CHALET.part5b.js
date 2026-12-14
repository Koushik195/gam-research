// Chalet report, part 5b: cross-checks, scenarios, DCF, peers (valuation, continued); risks & honest summary.
const X = require('./CHALET.ctx');
const { C, F, V, AS, n0, n1, pc, pc1, ASOF_TXT, price, sh, mv, hm, pem, crem, CRE, HPE, FM, peNow, PEERS, drEv, drPe, CORE, sectorDrPe, peAfter, shortName, rating, buyBelow, sellAbove, ruleText, SEG, impliedHotelX, impliedWacc, perTurn, medAll, R28, H28, S, Q1, WIN, shortDate, HEV, epsCagr } = X;
const pe = mv('pe'), dc = mv('dcf'), win = S('window'), own = S('own');
const perPt = (SEG.hotel.revenue[1] + SEG.hotel.revenue[2]) / 2 / 100 * hm.base / sh;

const blocks = [
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**Sum of the parts**', '**Target**', 'Sep-28E, parts above', `hotels ${hm.base}x, offices ${CRE}x`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(pe.metric)}`, `${pe.mult}x (bull ${pem.bull}x, bear ${pem.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(pe.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', `15-year cash flow, ${n1(V.ke)}% WACC, ${V.terminalGrowth}% growth after`, '–', '{{dcf.blend.methods.2.value|num}}', pc(dc.vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs price', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks say.** The P/E check agrees: the median on EPS before one-offs since ${shortDate(WIN)} is ${n1(HPE.med)}x; the peers' P/E fell ${Math.abs(Math.round(sectorDrPe))}% (median), which gives ${pe.mult}x and ₹${n0(pe.value)}. (On reported EPS, with the flats in, the median since 2021 would be a misleading ${n1(FM.median)}x.) The DCF is far lower at ₹${n0(dc.value)}. That is the honest weakness of the case: an owner must keep spending to grow, and on our cash flows today's price needs a discount rate of ${n1(impliedWacc)}%, not 11.6%. Buyers are paying for land and for hotels that are not yet built.` },
  { exhibit: { type: 'table', title: 'What moves the target', head: ['Item', '₹ per share', 'Why it matters'], wide: [2], rows: [
    ['Each 1x on hotel EBITDA', `~${n0(perTurn)}`, `Five half-turns separate ${hm.base}x from the ${win.h}x that the earlier window gives.`],
    ['Each 1 point of hotel margin', `~${n0(perPt)}`, 'Roughly what two points of occupancy would do.'],
    ['Each 1x on office EBITDA', `~${n0(R28 / sh)}`, 'The brokers\' range (10x to 14x) is worth ₹' + n0(4 * R28 / sh) + ' a share.'],
    ['Corporate costs', n0(X.part(/corporate/).perShare).replace('-', '−'), 'Left out by the brokers whose workings we read.'],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Hotel growth +2 points a year, margin +1.5; hotels ${hm.bull}x, offices ${crem.bull}x.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Hotel margins 44.5% to 45.5%; Taj and CIGNUS II on the latest dates; hotels ${hm.base}x, offices ${CRE}x.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Hotel growth −4 points a year, margin −2; hotels ${hm.bear}x, offices ${crem.bear}x.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'], ['Less: model net debt at Mar-27E', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research; our model uses one discount rate, so beta is set to ${AS.dcf.beta} to give our WACC; capex falls to ${AS.dcf.fadeCapexPctTo}% of revenue and the margin rises to ${AS.dcf.fadeMarginTo}%. FY27E flat sales set the base year, so FY28E revenue falls` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: `Listed hotel peers (trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'EV/EBITDA (x)', 'vs median', 'P/E (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'CHALET' ? '**Chalet (with flats)**' : shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.evEbitda), pc(drEv[p.symbol]), n1(p.pe), p.roe + '%']), source: `Screener.in, scaled to the NSE close on ${ASOF_TXT}; medians since Apr-2023 (ITC Hotels since Apr-2025). Chalet's trailing figures include one-off flat profits, so its multiples look lower than the ${n1(X.evNow.hotel)}x (hotels) and ${n1(peNow)}x (FY28E P/E) in our analysis` } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: own it for the land and the offices if you already do; wait for a better price, fuller hotels or more disclosure before buying',
  blocks: [
    { callout: `**What you are buying:** eleven large hotels and 2.4 million sq ft of offices in cities where new ones are hard to build; a 91%-let office portfolio; an airport hotel and a second Powai tower about to open; and a family with a record of building well. Core EBITDA should grow about ${Math.round(X.coreCagrFwd)}% a year to FY29E.` },
    { callout: `**What you are paying:** ${n1(X.evNow.hotel)}x next full-year hotel EBITDA (median ${n1(HEV.med)}x since April 2023) and ${n1(peNow)}x FY28E EPS. Our target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}. It would be ${win.rating} on the history our other hotel reports use (₹${n0(win.tp)}), and BUY only if the sector's fall were ignored (₹${n0(own.tp)}), which our rules do not allow.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Occupancy back above 70%', 'Medium', 'Mumbai in Q3-Q4FY27 as Powai building work ends; foreign arrivals'], ['Taj Delhi opens on the new dates and fills', 'Medium', '70 rooms in Q4FY27; all 380 in FY28'],
      ['CIGNUS Powai II let early', 'Medium', 'Signed leases before completion'], ['Pledges cut; REIT rents and the Delhi stake sale disclosed', 'Low', 'Exchange filings; FY27 related-party note'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Foreign guests stay away; Mumbai stays weak', 'Medium', 'Margins stuck near 43%; bear case {{scen.bear.tp|inr}}'], ['Projects late or over budget; another debt-funded purchase', 'Medium', 'ICRA names both as reasons for a downgrade'],
      ['A large tenant leaves', 'Low-medium', 'Top five pay 66% of office rent'], ['Vashi: penalty or loss of the site', 'Low', `₹${n0(C.governance.vashi.carrying)} cr of carrying value; amount of any penalty unknown`], ['Lenders sell pledged shares', 'Low', `${C.governance.pledge.pctOfCompany}% of the company is pledged; the public outside the funds holds ${X.D.ownership.categoriesPct.public}%`],
    ], source: 'ICRA (29-Sep-2026); AR FY26; GAM Research' } },
    { h: 'How we would act' },
    { bullets: [`**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`, `**We would buy below ~₹${n0(buyBelow)}** and sell above ~₹${n0(sellAbove)} on today's numbers.`, `**Biggest swing factor:** the multiple. Each 1x is about ₹${n0(perTurn)} a share, and the peers' de-rating is taking ${n1(HEV.med - hm.base)}x off today.`] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Occupancy, Q1FY27', v: `${Q1.occ}%`, d: `room rate ₹${n0(Q1.adr)} (+8.5%)` }, { k: 'Office EBITDA, FY26', v: `₹${n0(C.fy26.rentalEbitda)} cr`, d: '+65% in a year' }, { k: 'FY26 EPS before one-offs', v: '₹17.6', d: 'reported ₹29.5' },
      { k: 'Promoter shares pledged', v: `${n1(C.governance.pledge.pctOfPromoter)}%`, d: 'Jun-2026' }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' }], source: 'GAM Research' } },
  ],
};
module.exports = { blocks, risks };

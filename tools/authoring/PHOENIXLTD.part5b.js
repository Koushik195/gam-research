// Phoenix Mills report, part 5b: cross-checks (NAV at cap rates, P/B, DCF), scenarios, peers; risks & honest summary.
const X = require('./PHOENIXLTD.ctx2');
const { C, F, V, AS, SC, n0, n1, n2, pc, pc1, ASOF_TXT, price, shares, mv, OWN, MULT, sectorMv, SET, P, evStat, shortName, rating, buyBelow, sellAbove, medTp, ebSep, NAV, NAV_HI, NAV_LO, NAVP, PB, SENSMV, ICICI_NAV, navPremNow, dcfLessCpp, CPP, A26, Q1, fwdEv, fwdPe, NCI, SENS } = X;
const dc = mv('dcf'), perTurn = ebSep / shares, rs = s => s.replace(/\bRs ?(?=\d)/g, '₹');
const noMove = SENS.find(r => /No sector/.test(r.name)), marginPt = (F.sales[1] + F.sales[2]) / 2 / 100 * MULT.base / shares;

const blocks = [
  { h: 'Cross-checks' },
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['NAV on cap rates, at 1.0x', 'Cross-check', `Malls ${NAVP.mallCap}%, offices ${NAVP.officeCap}%, hotels ${NAVP.hotelX}x; projects at cost`, 'no premium', n0(NAV.perShare), pc((NAV.perShare / V.tp - 1) * 100), n0(NAV_HI.perShare), n0(NAV_LO.perShare)],
    ['P/B', 'Cross-check', `Sep-28E book ₹${n0(PB.bvSep)} a share after the buyout`, `${n2(PB.mult)}x`, n0(PB.value), pc((PB.value / V.tp - 1) * 100), n0(PB.bull), n0(PB.bear)],
    ['DCF', 'Cross-check', `15-year cash flow, ${n1(V.ke)}% WACC, ${V.terminalGrowth}% growth after`, '–', '{{dcf.blend.methods.1.value|num}}', pc(dc.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs price', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research. Cross-checks are not weighted into the target. NAV bull and bear: cap rates half a point lower and higher, hotels at 18x and 15x' } },
  { exhibit: { type: 'table', title: 'Cross-check 1: net asset value at brokers\' cap rates, with no premium (Phoenix\'s share)', head: ['Part', 'Value (₹ cr)', '₹ / share', 'How'], wide: [3], rows: [...NAV.rows.map(r => [r[0], n0(r[2]), n0(r[2] / shares), r[1]]),
    { hl: true, cells: ['**Net asset value**', `**${n0(NAV.total)}**`, `**${n0(NAV.perShare)}**`, `The price is ${Math.round(navPremNow)}% above this. ICICI Direct's own NAV is ₹${n0(ICICI_NAV)} a share before its 70% premium`] }], source: 'GAM arithmetic on our Sep-28E EBITDA; cap rates and hotel multiple from Motilal Oswal\'s ranges (29-Jul-2026, via summaries); flats from ICICI Direct (3-Aug-2026). Office and hotel ownership shares are our estimates. We could not read the valuers\' fair value in the annual report' } },
  { p: `**Cross-check 2: P/B.** Phoenix has traded at a median ${n2(PB.med)} times next-March book since April 2021 (now ${n2(PB.now)} times). The seven realty names sit a median ${pc1(SENSMV.pb)} from their five-year median P/B on exact book values. That gives ${n2(PB.mult)} times. Sep-28E book is ₹${n0(PB.bvSep)} a share after charging the part of the CPP price that exceeds CPP's book equity (₹${n0(-PB.bookAdjSep)} cr by then), as the accounting rules require. Value: ₹${n0(PB.value)}. P/B is a weak yardstick for a company that carries malls at cost, which is why it is only a check.` },
  { callout: `**What the cross-checks say.** All three land below the target, between ₹${n0(Math.min(NAV.perShare, PB.value, dc.value))} and ₹${n0(Math.max(NAV.perShare, PB.value, dc.value))}. The NAV is the important one, because it is the street's own method. On brokers' cap rates and our earnings, the assets and projects are worth about ₹${n0(NAV.perShare)} a share. Targets above ₹2,000 need a large premium on top (ICICI Direct says 70%) for malls that are not yet built. A premium is fair for a proven builder of malls; ${Math.round(navPremNow)}% at today's price is a lot to pay in advance.` },
  { exhibit: { type: 'table', title: 'What moves the target', head: ['Item', '₹ per share', 'Why it matters'], wide: [2], rows: [
    ['Each 1x on EBITDA', `~${n0(perTurn)}`, `The price needs ${n1((price * shares + X.ndSep - X.CPP_ADJ) / ebSep)}x; our multiple is ${MULT.base}x`],
    ['Each 1 point of consolidated margin', `~${n0(marginPt)}`, 'A point is about ₹60 cr of Sep-28E EBITDA'],
    ['Each 5% on Sep-28E EBITDA', `~${n0(ebSep * 0.05 * MULT.base / shares)}`, 'About what Kolkata and Surat opening on time and full would add'],
    ['Partners\' equity at book', n0(-NCI / shares).replace('-', '−'), 'At market value the partners\' stakes would be worth more, and the target lower'],
    ['CPP buyout, net', n0(X.CPP_ADJ / shares).replace('-', '−'), 'Fixed by contract'],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Mall growth +3 points a year and margin +1; offices +6 and +2; ${MULT.bull}x.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Rent +14% / +15% / +19% with new malls from the second half of FY28; offices fill by FY28; ${MULT.base}x.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Mall growth −4 points a year and margin −1.5; offices −8 and −3; ${MULT.bear}x.`],
  ], source: `GAM Research. The bear multiple comes from the 2021-2023 readings (25th percentile ${n1(OWN.p25)}x) and is harsh; even the bull case is below the price` } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'], ['Less: model net debt and partners\' equity at Mar-27E', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'], ['Memo: after also deducting the CPP price, net', `₹${n0(dcfLessCpp)}`],
  ], source: `GAM Research; our model uses one discount rate, so beta is set to ${AS.dcf.beta} to give our WACC; capex falls to ${AS.dcf.fadeCapexPctTo}% of revenue and the margin rises to ${AS.dcf.fadeMarginTo}%. The model's DCF does not deduct the unpaid CPP price (memo row), and it takes partners' share of profit through the tax line as well as their book equity, which roughly offsets` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: `Listed property companies (trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'EV/EBITDA (x)', 'vs five-year median', 'P/E (x)', 'ROE'], rows: ['PHOENIXLTD', ...SET].map(s => { const p = P[s]; return [s === 'PHOENIXLTD' ? '**Phoenix Mills**' : shortName(s), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.evEbitda), pc(evStat[s].move), n1(p.pe), p.roe + '%']; }), source: `Screener.in, scaled to the NSE close on ${ASOF_TXT}. Screener's EV leaves out partners' equity and the CPP price, and its P/E for Phoenix uses profit before partners' share; on profit to shareholders Phoenix trades at ${n1(price / 34.22)} times FY26 and ${n1(fwdPe)} times FY28E earnings. The others are home builders: there is no listed mall peer in our data` } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a business to admire and a share to wait for',
  blocks: [
    { callout: `**What you are buying:** twelve dominant malls with rent of ₹${n0(A26.retailRental)} cr growing in the mid-teens; ${C.portfolio.offices.glaMsf} million sq ft of offices that are starting to pay; a visible pipeline to 2030; partners of the quality of CPP and GIC. EBITDA should grow about ${Math.round((Math.pow(F.ebitda[2] / A26.consEbitda, 1 / 3) - 1) * 100)}% a year to FY29E and EPS about ${Math.round((Math.pow(F.eps[2] / 34.22, 1 / 3) - 1) * 100)}%.` },
    { callout: `**What you are paying:** ${n1(fwdEv.fy28)} times FY28E EBITDA with all claims counted (median ${n1(OWN.med)} since 2021), ${n1(fwdPe)} times FY28E earnings, and ${Math.round(navPremNow)}% more than our net asset value. Our target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}. It would still be a ${noMove.rating} with no sector move at all (₹${n0(noMove.tp)}), and none of our sensitivity rows changes the rating.` },
    { exhibit: { type: 'table', title: 'Where we could be wrong (what would make us more positive)', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Rent keeps growing 17% or more, not 14%', 'Medium', 'Rent-to-sales ratio; renewals of 2.74 million sq ft in FY28'], ['Property and consumer stocks re-rate', 'Medium', 'Our sector move would shrink; each 5 points is about ₹100 a share'],
      ['New malls open early and full', 'Low-medium', 'Kolkata is near 90% leased; opening dates'], ['The market keeps paying a NAV premium for the 2030 pipeline', 'Medium', 'It has since 2024; that is the main risk to a SELL'],
      ['A REIT or stake sale at a low cap rate', 'Low', 'Would mark the malls to market; nothing announced in the documents we read'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Consumption slows; low-rent categories keep gaining share', 'Medium', 'Rent growth in single digits; bear case {{scen.bear.tp|inr}}'], ['Offices fill slowly', 'Medium', 'Up to ₹230 cr of FY29E EBITDA'],
      ['More delay at Kolkata, Surat or the Palladium expansion', 'Medium', 'New space is ₹407 cr of our FY29E rent'], ['Debt rises faster: tranches, land and capex together', 'Medium', 'Claims of about ₹7,000 cr by Sep-28E on our numbers; interest ₹650 cr in FY29E'],
      ['A new mall opens next to an existing one', 'Low', 'The moat is local'],
    ], source: 'Company calls; GAM Research' } },
    { h: 'How we would act' },
    { bullets: [`**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** Our rule: BUY at 15% or more upside, SELL at more than 5% downside, HOLD in between.`, `**We would buy below ~₹${n0(buyBelow)}** and sell above ~₹${n0(sellAbove)} on today's numbers.`, `**Biggest swing factor:** the multiple. Each turn is about ₹${n0(perTurn)} a share; the sector move takes ${n1(OWN.med - MULT.base)} turns off Phoenix's own median.`, 'A SELL on a company this good is uncomfortable, and six of eight brokers rate the share a Buy or its equivalent. We are not saying the malls are weak. We are saying the price already pays for FY30.'] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Rent growth, Q1FY27', v: `+${Math.round((Q1.retailRental / X.Q1p.retailRental - 1) * 100)}%`, d: `on retailer sales +${Math.round((Q1.consumption / X.Q1p.consumption - 1) * 100)}%` }, { k: 'Still owed to CPP', v: `₹${n0(CPP.unpaid)} cr`, d: 'FY27-FY29; not on the balance sheet' }, { k: 'EV/EBITDA, FY28E', v: `${n1(fwdEv.fy28)}x`, d: `median ${n1(OWN.med)}x since 2021` },
      { k: 'NAV, no premium', v: `₹${n0(NAV.perShare)}`, d: `price ${Math.round(navPremNow)}% above` }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' }], source: 'GAM Research' } },
  ],
};
module.exports = { blocks, risks };

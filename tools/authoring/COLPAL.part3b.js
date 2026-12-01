// Colgate-Palmolive (India) report, part 3b: market share and competition, the parent (royalty, services, related parties),
// and the competitive-advantage scorecard.
const X = require('./COLPAL.ctx');
const { C, D, n0, n1, rup, FY26, FY25, A } = X;
const CP = D.competition, RY = C.royalty, RP = C.relatedParty, MO = D.moat;
const royT = r => r.royalty + r.wht;
const rev = { FY23: C.fy23.revenue, FY24: C.fy24.revenue, FY25: FY25.revenue, FY26: FY26.revenue };
const pctR = (v, fy) => Math.round(v / rev[fy] * 1000) / 10;

const competition = {
  id: 'competition', nav: 'Market share & competition', kicker: 'Competition', title: 'Market share: still ~3x the next brand, but down from ~46% to ~43% in two years and from ~55% over fifteen',
  blocks: [
    { p: `Colgate does not publish its market share, so we rely on press and broker data. A Nov-2025 press report (no named provider) put Colgate at ${CP.shares.colgate}% of the ₹16,700 cr toothpaste market, down from ${CP.shares.colgate2yAgo}% two years earlier, with Dabur ${CP.shares.dabur}%, Patanjali ${CP.shares.patanjali}% and GSK Consumer (Sensodyne, now Haleon) ${CP.shares.gskConsumer}%. Nielsen data quoted in 2020 had Colgate at 49.9% by volume and 46.9% by value; one estimate quoted by The Ken puts the long-run decline in value share at ~55% to ~44% over about 15 years. The losses went to herbal brands (Dabur Red, Patanjali Dant Kanti) in the 2010s, to Sensodyne in sensitivity (where Colgate is the challenger) and, more recently, to look-alike whitening launches and small D2C brands. In Q1FY27 Colgate's volume growth (high single digit) beat HUL's oral care (mid single digit) and roughly matched Dabur's (near double digit) (MNCL, MOFSL). Colgate says its premium range grows 5x faster than its key competitor's, its MaxFresh share index rose to 113 (Q1-2024 = 100) while the #2 freshness brand fell to 93, and its online shares are higher than offline.` },
    { pair: [
      { type: 'column', title: 'Colgate\'s toothpaste value share: 46.1% → 42.6% in two years (press)', unit: 'Value share (%)', x: ['Two years earlier', 'Nov-2025'], series: [{ name: 'Colgate', values: [CP.shares.colgate2yAgo, CP.shares.colgate], fmt: 'pct' }], labels: 'all', min: 30, max: 50, source: 'Free Press Journal (3-Nov-2025); provider not named' },
      { type: 'column', title: 'Q1FY27 oral care growth: Colgate ahead of HUL, in line with Dabur', unit: 'Q1FY27 growth (%): mid single digit = 5, high single digit = 8, high single to low double digit = 9 (GAM conversions)', x: ['HUL oral care', 'Colgate volume', 'Dabur oral care'], series: [{ name: 'Growth', values: [5, 8, 9], fmt: 'pct0' }], labels: 'all', highlight: 'Colgate volume', source: 'MOFSL and MNCL Q1FY27 notes (descriptions only; midpoints are GAM conversions)' },
    ] },
    { exhibit: { type: 'table', title: 'Where Colgate is strong and where it is the challenger', head: ['Segment', 'Colgate', 'Main rivals', 'Read'], wide: [3], rows: [
      ['Cavity protection / family (core)', 'Strong Teeth (relaunched with arginine), Cibaca', 'Dabur Red, Pepsodent, Patanjali', 'Leader; defended with product upgrades and grammage'],
      ['Freshness / gel', 'MaxFresh (fastest-growing brand)', 'Closeup (HUL)', 'Gaining; not yet #1 in the segment'],
      ['Herbal / salt', 'Active Salt', 'Dabur, Patanjali', 'Lost share in the 2010s herbal wave'],
      ['Whitening', 'Visible White Purple (pioneer)', 'Look-alike purple pastes; Sensodyne whitening', 'Leader by far; ~2% penetration, so competition grows the segment'],
      ['Sensitivity', 'Colgate Sensitive (relaunched 2025)', 'Sensodyne (~60% of the segment, company claim)', 'Challenger; growing ~10x the segment on a tiny base'],
      ['Gum care / therapeutic', 'PerioGard (net sales doubling a year; ISP seal)', 'Haleon (Sensodyne)', 'Small, fast-growing, dentist-led'],
    ], source: 'Investor Day transcript and deck (17-Aug-2026); Q4FY26 call; The Ken; GAM' } },
    { callout: '**Our read:** Colgate\'s position is a fortress being slowly eroded, not one under assault. The brand and distribution make it the default choice, but every niche that has opened in fifteen years (herbal, sensitivity, now whitening look-alikes and D2C) has been won or contested by someone else first. FY27\'s recovery is in volume, not in a share reversal we can verify. We assume Colgate grows slightly ahead of the category through premium mix, not through share gains.' },
  ],
};

const parent = {
  id: 'parent', nav: 'The parent: royalty & related parties', kicker: 'The parent', title: `What minorities pay Colgate-Palmolive Company: ₹${n0(royT(RY.rows.at(-1)))} cr of royalty (4.9% of revenue incl. withholding tax) plus ~₹${n0(RP.fy26.servicesReceived + RP.fy26.reimbursementsCharged)} cr of services and recharges`,
  blocks: [
    { p: `Colgate India uses the parent's trademarks and technology (the R&D behind Total, Visible White, arginine and zinc formulas) and pays a royalty to Colgate-Palmolive Company, USA: ₹${n0(RY.rows.at(-1).royalty)} cr in FY26 before withholding tax (4.2% of revenue). Colgate India also bears the withholding tax on that royalty (₹${n1(RY.rows.at(-1).wht)} cr), so the cost to the P&L is ₹${n0(royT(RY.rows.at(-1)))} cr, ${pctR(royT(RY.rows.at(-1)), 'FY26')}% of revenue. On top of that it paid ₹${n0(RP.fy26.servicesReceived)} cr for services from the parent and Colgate Global Business Services and ₹${n0(RP.fy26.reimbursementsCharged)} cr of recharged expenses, and bought ₹${n0(RP.fy26.purchases)} cr of goods from group companies; it sold ₹${n0(RP.fy26.sales)} cr of goods to group companies and earned ₹${n0(RP.fy26.servicesRendered)} cr (incl. GST) for R&D services to the parent. Net of what it earns back, fees to the group (royalty incl. tax + services + recharges − R&D services) are ~₹${n0(royT(RY.rows.at(-1)) + RP.fy26.servicesReceived + RP.fy26.reimbursementsCharged - RP.fy26.servicesRendered)} cr, ~${n1((royT(RY.rows.at(-1)) + RP.fy26.servicesReceived + RP.fy26.reimbursementsCharged - RP.fy26.servicesRendered) / FY26.revenue * 100)}% of revenue. The group also received ₹${n0(RP.fy26.dividendsToGroup)} cr of the FY26 dividend. ${rup(RY.threshold)}.` },
    { pair: [
      { type: 'stacked', title: 'Royalty to the parent: ₹257 cr (FY23) to ₹295 cr (FY26)', unit: '₹ crore', x: RY.rows.map(r => r.fy), series: [{ name: 'Royalty', values: RY.rows.map(r => r.royalty), fmt: 'num' }, { name: 'Withholding tax borne by Colgate India', values: RY.rows.map(r => r.wht), fmt: 'num' }], minLabel: 20, source: 'AR FY24 and FY26 note 30' },
      { type: 'hbar', title: 'FY26: what the parent group gets vs what advertising gets', unit: '% of revenue', x: ['Advertising', 'Royalty incl. withholding tax', 'Services + recharges from the group', 'Dividend to the group'], series: [{ name: 'FY26', values: [Math.round(FY26.adSpend / FY26.revenue * 1000) / 10, pctR(royT(RY.rows.at(-1)), 'FY26'), Math.round((RP.fy26.servicesReceived + RP.fy26.reimbursementsCharged) / FY26.revenue * 1000) / 10, Math.round(RP.fy26.dividendsToGroup / FY26.revenue * 1000) / 10], fmt: 'pct' }], labels: 'all', source: 'AR FY26 notes 30 and 37' },
    ] },
    { exhibit: { type: 'table', title: 'Related-party flows with the Colgate group (₹ crore)', head: ['', 'FY25', 'FY26', 'Note'], wide: [3], rows: [
      ['Royalty (before withholding tax)', n1(RP.fy25.royalty), n1(RP.fy26.royalty), 'To Colgate-Palmolive Company, USA'],
      ['Withholding tax on royalty (borne by Colgate India)', n1(RP.fy25.royaltyWht), n1(RP.fy26.royaltyWht), 'Booked in other expenses'],
      ['Services received', n1(RP.fy25.servicesReceived), n1(RP.fy26.servicesReceived), 'Parent ₹107.9 cr; Colgate Global Business Services ₹8.7 cr (FY26)'],
      ['Expenses recharged to Colgate India (net)', n1(RP.fy25.reimbursementsCharged), n1(RP.fy26.reimbursementsCharged), ''],
      ['Purchases of goods', n1(RP.fy25.purchases), n1(RP.fy26.purchases), 'Mainly from the parent, Hong Kong and China'],
      ['Sales of goods to group companies', n1(RP.fy25.sales), n1(RP.fy26.sales), 'Europe, Africa, Bangladesh, the Gulf'],
      ['R&D services rendered (incl. GST)', n1(RP.fy25.servicesRendered), n1(RP.fy26.servicesRendered), 'Cost-plus; the Mumbai R&D centre works for the global group'],
      ['Dividends paid to the group', n0(RP.fy25.dividendsToGroup), n0(RP.fy26.dividendsToGroup), '51% of the dividend'],
    ], source: 'AR FY26 note 37' } },
    { callout: '**Our read:** the royalty is a real cost to minorities (~₹10.8 a share a year before tax, ~₹8.1 after tax, ~17% of FY26 EPS) but it buys real things: global R&D, patents and the brand. It has stayed at ~4.7-4.9% of revenue for four years and sits just under the 5% level at which SEBI would require minority approval; an increase would need that vote. We hold it at FY26\'s ratio in our margins. The fees for services (~₹170 cr) are less transparent and deserve more disclosure.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: brand and distribution are strong, cost position excellent; share trend and adjacencies weak',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Strength', 'Evidence'], wide: [2], rows: MO.rows.map(r => r.map(rup)), source: 'Investor Day deck and transcript; AR FY26; press and broker data cited in this report' } },
    { callout: `**Verdict:** ${MO.verdict} ROCE above 100% (Screener FY26: 108%) proves the franchise is profitable, but it also reflects a business that needs almost no capital; it does not prove the moat is widening.` },
  ],
};

module.exports = { competition, parent, moat };

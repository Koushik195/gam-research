// PVR INOX report, part 3: the revenue build (admissions x price, food, advertising), fixed costs and rent before and after
// Ind AS 116, capital-light growth and the lease book, competitive advantage.
const X = require('./PVRINOX.ctx');
const { C, D, F, AS, SQ, n0, n1, pc1, Q1, FY26, f26, f25, f24, lines, BL, CBD, CB, LB, leaseRoll, pre, rentAdd, leases, otherInt } = X;
const P4 = 'Q4FY26 presentation (11-May-2026)', P1 = 'Q1FY27 presentation (23-Jul-2026)', PPT = 'Company results presentations';
const QL = SQ.map(q => q.q), H = [f24, f25, f26], g = (a, c) => pc1((a / c - 1) * 100), BZ = C.business, FC = FY26.fixedCosts;
const row = (name, k, fk, f = n0) => [name, ...H.map(r => f(r[k])), ...lines.map(r => f(r[fk]))];
const occNote = `${f24.occupancyPct}% / ${f25.occupancyPct}% / ${f26.occupancyPct}%`;

const revenue = {
  id: 'revenue', nav: 'Revenue build', kicker: 'Revenue', title: `Revenue is visitors × spend: ${n1(f26.admitsMn)} mn visits at ₹${f26.atp} a ticket and ₹${f26.sph} of food; we assume ${BL.admitsGrowth.join('% / ')}% more visits and ~4% more spend`,
  blocks: [
    { p: `FY26 revenue rose 16.6% because admissions rose ${g(f26.admitsMn, f25.admitsMn)} (occupancy ${f25.occupancyPct}% to ${f26.occupancyPct}%), the average ticket price ${g(f26.atp, f25.atp)} and food spend per head ${g(f26.sph, f25.sph)}. Q1FY27 continued it: admissions +${Q1.admitsGrowthPct}% to ${Q1.admitsMn} mn, ticket price +${Q1.atpGrowthPct}%, food spend +${Q1.sphGrowthPct}%, revenue +${Q1.revenueGrowthPct}% to ₹${n0(Q1.revenue)} cr. Advertising was the one line that did not grow (${String(Q1.splitGrowthPct.ads).replace('-', '−')}%). Admissions swing with the slate: quarterly admissions over the last nine quarters ranged from ${n1(Math.min(...SQ.map(q => q.admitsMn)))} mn to ${n1(Math.max(...SQ.map(q => q.admitsMn)))} mn.` },
    { pair: [
      { type: 'column', title: `Admissions by quarter: ${n1(Math.min(...SQ.map(q => q.admitsMn)))}-${n1(Math.max(...SQ.map(q => q.admitsMn)))} mn, set by the films`, unit: 'Admissions (million)', x: QL, series: [{ name: 'Admissions', values: SQ.map(q => q.admitsMn), fmt: 'n1' }], labels: 'all', source: PPT },
      { type: 'line', title: `Ticket price ₹${Q1.atp} and food spend ₹${Q1.sph} a head in Q1FY27`, unit: '₹ per visitor (gross)', x: QL, series: [{ name: 'Average ticket price', values: SQ.map(q => q.atp), fmt: 'num' }, { name: 'Food spend per head', values: SQ.map(q => q.sph), fmt: 'num' }], labels: 'last', source: PPT },
    ] },
    { exhibit: { type: 'table', title: 'Revenue build (₹ crore): admissions × ticket price, admissions × food spend, plus advertising and fees', head: ['', 'FY24', 'FY25', 'FY26', ...lines.map(r => r.y)], rows: [
      row('Admissions (mn)', 'admitsMn', 'adm', n1), row('Average ticket price (₹, gross)', 'atp', 'atp'), row('Food spend per head (₹, gross)', 'sph', 'sph'),
      row('Movie tickets', 'tickets', 't'), row('Food and beverages', 'fnb', 'f'), row('Advertising', 'ads', 'a'), row('Convenience fees', 'convenience', 'c'), row('Other operating income', 'otherOperating', 'o'),
      { hl: true, cells: ['**Revenue from operations**', ...H.map(r => `**${n0(r.revenue)}**`), ...lines.map(r => `**${n0(r.rev)}**`)] },
      ['growth', '–', g(f25.revenue, f24.revenue), g(f26.revenue, f25.revenue), ...lines.map(r => pc1(r.gr))],
      ['Screens at year end', n0(f24.screens), n0(f25.screens), n0(f26.screens), 'about +80 net a year (guidance)', '', ''],
    ], source: `${PPT}; GAM estimates. FY24 as first reported (incl. 4700BC). The build reproduces the model's revenue growth within 0.1 point (checked in PVRINOX.ctx.js).` } },
    { callout: `**Our view:** we assume admissions grow ${BL.admitsGrowth.join('% / ')}% in FY27-29E against about 4.5% more screens a year, i.e. occupancy no better than FY26's ${f26.occupancyPct}% (it was ${occNote} in FY24-26). Ticket price rises ${BL.atpGrowth.join('% / ')}% and food spend ${BL.sphGrowth.join('% / ')}%, below FY26's 8% and 10%, which were helped by the mix of big films. Advertising grows ${BL.adsGrowth.join('% / ')}%: nothing in FY27 after the weak first quarter, then recovery. Other operating income falls ${Math.abs(BL.otherOperatingGrowth[0])}% in FY27E because film-distribution income was down 36.5% in Q1. FY27E revenue of ₹${n0(lines[0].rev)} cr needs the last three quarters to grow about 7%, against +${Q1.revenueGrowthPct}% in Q1.` },
  ],
};

const costs = {
  id: 'costs', nav: 'Costs & rent', kicker: 'Costs, rent and Ind AS 116', title: `Fixed costs of ₹${n0(FC.exDistribution)} cr grow 5-7% a year whatever the films do; that is why margins after rent swing between 7% and 13%`,
  blocks: [
    { p: `Two numbers describe this cost base. Variable costs (film hire at ${n1(FY26.variable.fhcPct)}% of ticket sales, food cost at ${n1(FY26.variable.cogsPct)}% of food sales) were ${n1(FY26.variable.variablePctOfRevenue)}% of revenue in FY26. Fixed costs excluding film distribution were ₹${n0(FC.exDistribution)} cr (+4.8% on ₹${n0(FC.fy25ExDistribution)} cr; +${Q1.fixedCostExDistGrowthPct}% in Q1FY27, with rent +${Q1.rentGrowthPct}% and staff +${Q1.personnelGrowthPct}%): rent ₹${n0(FC.rent)} cr, common-area maintenance ₹${n0(FC.cam)} cr, staff ₹${n0(FC.personnel)} cr, power ₹${n0(FC.utilities)} cr, other ₹${n0(FC.other)} cr. Management has held fixed cost per screen close to the pre-Covid level (₹${n1(FY26.perScreen.fy26FixedCostMn / 10)} cr in FY26 against ₹${n1(FY26.perScreen.fy20ProformaFixedCostMn / 10)} cr pro forma in FY20) by cutting headcount from ${n0(FY26.perScreen.headcountFy20)} to ${n0(FY26.perScreen.headcountFy26)}.` },
    { p: `**Why there are two EBITDA figures.** Under Ind AS 116 most rent is not an expense: it appears as depreciation of right-of-use assets (₹${n0(FY26.depRou)} cr in FY26) and interest on lease liabilities (₹${n0(FY26.leaseInterest)} cr). Reported EBITDA of ₹${n0(f26.ebitda)} cr (${n1(f26.ebitda / f26.revenue * 100)}% of revenue) is therefore before ₹${n0(f26.rentAddback)} cr of rent. The company and every broker we read use EBITDA before Ind AS 116: ₹${n0(FY26.ebitdaPreIndAsInclOI)} cr including other income, ₹${n0(f26.preEbitda)} cr (${f26.preMarginPct}%) excluding it. **In this report "EBITDA after rent" always means the second figure, and our target is set on it.** The model's reported EBITDA is that figure plus the rent add-back.` },
    { pair: [
      { type: 'column', title: 'EBITDA after rent by quarter: negative in weak quarters, ₹300 cr+ in strong ones', unit: 'EBITDA before Ind AS 116 and other income (₹ crore)', x: QL, series: [{ name: 'EBITDA after rent', values: SQ.map(q => q.preEbitda), fmt: 'num' }], labels: 'all', source: `${PPT}. Q1-Q3FY25 and Q2-Q3FY26 as first presented.` },
      { type: 'column', title: `Fixed costs (ex film distribution): ₹${n0(FC.exDistribution)} cr in FY26, ₹${n0(lines[2].fx)} cr in FY29E`, unit: '₹ crore', x: ['FY25', 'FY26', ...lines.map(r => r.y)], series: [{ name: 'Fixed costs', values: [FC.fy25ExDistribution, FC.exDistribution, ...lines.map(r => r.fx)].map(Math.round), fmt: 'num' }], labels: 'all', source: `${P4}; GAM estimates (+${CBD.fixedGrowth.join('% / +')}%)` },
    ] },
    { exhibit: { type: 'table', title: 'From revenue to EBITDA after rent, and to reported EBITDA (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', ...lines.map(r => r.y)], rows: [
      ['Revenue from operations', ...H.map(r => n0(r.revenue)), ...lines.map(r => n0(r.rev))],
      ['Variable costs (film hire, food cost)', 'not collected', 'not collected', n0(FY26.variable.variableCost), ...lines.map(r => n0(r.variable))],
      ['Fixed costs excl. film distribution', 'not collected', n0(FC.fy25ExDistribution), n0(FC.exDistribution), ...lines.map(r => n0(r.fx))],
      ['Film-distribution costs', 'not collected', n0(FC.fy25Total - FC.fy25ExDistribution), n0(FC.distribution), ...lines.map(r => n0(r.ds))],
      { hl: true, cells: ['**EBITDA after rent (before Ind AS 116 and other income)**', ...H.map(r => `**${n0(r.preEbitda)}**`), ...lines.map(r => `**${n0(r.e)}**`)] },
      ['margin', ...H.map(r => `${n1(r.preMarginPct)}%`), ...lines.map(r => `${n1(r.m)}%`)],
      ['Add back: rent treated as depreciation and interest (Ind AS 116)', ...H.map(r => n0(r.rentAddback)), ...rentAdd.map(v => n0(-v))],
      ['Reported EBITDA (Screener basis)', ...H.map(r => n0(r.ebitda)), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
    ], source: `${PPT}; GAM estimates. Variable costs ${CBD.variablePct}% of revenue; fixed costs +${CBD.fixedGrowth.join('% / +')}%. The build reproduces the model's margin within 0.1 point (checked in PVRINOX.ctx.js).` } },
    { callout: `**Our view:** we let fixed costs grow ${CBD.fixedGrowth.join('% / ')}% a year, a little faster than FY26, because about 80 net screens are added each year and rents escalate. With revenue up ${lines.map(r => n1(r.gr)).join('% / ')}%, the margin after rent rises from ${f26.preMarginPct}% to ${n1(lines[0].m)}% / ${n1(lines[1].m)}% / ${n1(lines[2].m)}%. That is a modest gain on a record year. A year like FY25 (admissions −9.5%) would take about ₹450-500 cr off EBITDA, which is the kind of year the bear case allows for.` },
  ],
};

const PL = BZ.pipeline;
const capitalLight = {
  id: 'capital-light', nav: 'Capital-light growth', kicker: 'Screens, capex and leases', title: `Developers now pay for most new screens: capex ₹${n0(FY26.cash.capex)} cr in FY26 against ₹634 cr in FY24, and the lease book is shrinking`,
  blocks: [
    { p: `In FY26 the company opened ${BZ.fy26Screens.opened} screens and closed ${BZ.fy26Screens.closed}; in Q1FY27 it opened none and closed ${-Q1.netScreenChange}, most of the year's planned closures of old, loss-making sites. The guidance is 90-100 gross and about 80 net new screens in FY27. What has changed is who pays. Of ${PL.total} screens signed, ${PL.focoSigned} are franchise-owned, company-operated (FOCO: the developer pays all the capex) and ${PL.assetLightSigned} asset-light (the developer pays 40-80%). Capex is guided at about ₹350 cr for FY27. Lease liabilities fell from ₹${n0(f24.leaseLiabilities)} cr to ₹${n0(f26.leaseLiabilities)} cr in two years: net additions of ₹${n0(FY26.leaseMove.netAdditions)} cr in FY26 (after ₹${n0(FY26.leaseMove.reversed)} cr reversed on closures and changes to leases; ₹${n0(FY26.leaseMove.fy25NetAdditions)} cr in FY25) were smaller than the principal repaid (₹${n0(FY26.cash.leasePrincipal)} cr).` },
    { exhibit: { type: 'table', title: 'Capex and the lease book in our model (₹ crore)', head: ['', 'FY26', ...leaseRoll.map(r => r.y)], rows: [
      ['Cash capex', n0(FY26.cash.capex), ...CB.cash.map(n0)],
      ['Net new leases (additions less reversals)', n0(FY26.leaseMove.netAdditions), ...leaseRoll.map(r => n0(r.add))],
      ['Model capex (cash capex + net new leases)', '–', '{{F.capex.0|num}}', '{{F.capex.1|num}}', '{{F.capex.2|num}}'],
      ['Rent paid on leases (the Ind AS 116 add-back)', n0(f26.rentAddback), ...leaseRoll.map(r => n0(-r.rent))],
      ['of which interest on lease liabilities', n0(FY26.leaseInterest), ...leaseRoll.map(r => n0(r.interest))],
      ['Other finance cost (borrowings and other)', n0(FY26.otherInterest), ...otherInt.map(n0)],
      { hl: true, cells: ['**Lease liabilities at year end**', `**${n0(f26.leaseLiabilities)}**`, ...leases.map(v => `**${n0(v)}**`)] },
    ], source: `${P4}; AR FY26 (lease note); GAM estimates. Lease interest at ${LB.ratePct}% of the average balance, FY26's rate.` } },
    { callout: `**How the model treats leases.** The forecasting engine has no line for new leases, so we add them to capex: model capex is cash capex (₹${CB.cash.join(' / ')} cr) plus net new lease liabilities (₹${CB.netNewLeases.join(' / ')} cr). We assume net new leases rise from FY26's ₹${n0(FY26.leaseMove.netAdditions)} cr because most of the planned closures (and so the reversals) were done by Q1FY27, 80 net screens a year is more than FY26's 75, and some will be conventional leases. Lease liabilities still fall to ₹${n0(leases[2])} cr by Mar-29E. If instead they stayed at ₹${n0(f26.leaseLiabilities)} cr, nothing changes in the target (it excludes leases, as the street's does), but the reported-basis cross-check would be about ₹${n0((f26.leaseLiabilities - X.leasesSep28) / X.shares)} a share lower.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Scale with distributors, advertisers and landlords is real; it does not protect the company from a weak slate',
  blocks: [
    { exhibit: { type: 'table', title: 'Sources of advantage, tested', head: ['Source', 'Verdict', 'Evidence'], wide: [2], rows: D.moat.map(r => [`**${r[0]}**`, r[1], String(r[2]).replace(/Rs ?/g, '₹')]), source: `${P1}; ${P4}; AR FY26; GAM Research` } },
    { callout: `**Verdict:** PVR INOX has the strongest position in its industry and uses it well on costs, as the ₹${n1(FY26.perScreen.fy26FixedCostMn / 10)} cr fixed cost per screen shows. But the advantage is over other cinemas, and the competition for an evening is not only other cinemas. Return on capital on the company's own basis was ${FY26.roceCompanyPct.FY26}% in a record year and ${String(FY26.roceCompanyPct.FY25).replace('-', '−')}% the year before, excluding the merger goodwill. A moat that earns its cost of capital only in good film years does not earn a premium multiple from us.` },
  ],
};

module.exports = { revenue, costs, capitalLight, moat };

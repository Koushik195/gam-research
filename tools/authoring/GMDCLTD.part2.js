// GMDC report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./GMDCLTD.ctx');
const { C, D, SG, n0, n1, pc, pc1, A, b } = X;
const Y = C.fy26, S = Y.segment, I = D.industry, SA = SG.annual, Q = SG.quarterly, LP = C.listPrices;
const sh = (v, t) => `${Math.round(v / t * 100)}%`;
const netMining = S.miningRevenue - S.interSegment - Y.cess;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'What GMDC does: mines ~8 MT of lignite a year in Gujarat and sells it to nearby factories',
  blocks: [
    { p: `${C.profile.what} In FY26 it despatched ${n1(Y.ligniteDespatchMt)} MT of lignite from four mines: ${Y.mines.map(m => `${m[0]} (${m[1]}, ${n1(m[2])} MT)`).join(', ')}. Lignite is a low-grade, high-moisture coal that is burned close to where it is mined. ${C.profile.customers} ${C.profile.pricing} The Government of Gujarat owns 74%.` },
    { exhibit: { type: 'table', title: 'FY26 revenue and segment result (₹ crore)', head: ['Segment', 'Revenue', 'Share', 'Segment result', 'What it is'], wide: [4], rows: [
      ['Mining (net of cess and inter-segment)', n0(netMining), sh(netMining, Y.netRevenue), n0(S.miningResult), `Lignite ~₹2,200 cr net of cess (${n1(Y.ligniteDespatchMt)} MT); bauxite ₹${Y.minerals.bauxiteRevenue} cr, silica sand ~₹${Y.minerals.silicaSandRevenueApprox} cr, fluorspar, manganese`],
      ['Power', n0(S.powerRevenue), sh(S.powerRevenue, Y.netRevenue), n0(S.powerResult), `Akrimota lignite plant (250 MW, ${n0(Y.power.thermalMU)} MU: restarted during the year), wind 200.9 MW (${n0(Y.power.windMU)} MU), solar 5 MW`],
      { hl: true, cells: ['**Total (net of GST cess)**', `**${n0(Y.netRevenue)}**`, '**100%**', `**${n0(S.miningResult + S.powerResult)}**`, `Reported revenue ₹${n0(Y.reportedRevenue)} cr includes ₹${n0(Y.cess)} cr of cess; EBITDA after corporate costs ₹${n0(A.ebitda[b])} cr`] },
    ], source: 'AR FY26 segment note and MD&A; Screener.in. Segment results are after depreciation and before unallocated corporate costs and other income.' } },
    { p: `The cost that matters is moving earth. In FY26 GMDC paid contractors ₹${n0(Y.costs.loadingAndOverburden)} cr to remove overburden and load lignite (~₹${n0(Y.costs.loadingAndOverburden / Y.ligniteDespatchMt * 10)} a tonne; the rates follow diesel), ₹${n0(Y.costs.royalties)} cr in royalty and levies, ₹${n0(Y.costs.employee)} cr on ${C.profile.employees} permanent employees and ₹${n0(Y.costs.mineClosure)} cr in mine-closure charges (₹${n0(Y.costs.mineClosureFy25)} cr in FY25; Rajpardi was closed for good).` },
    { callout: '**The model in one line:** EBITDA ≈ tonnes of lignite × (price set off imported coal − contractor cost that follows diesel − royalty of about a tenth of the price) + a small power business − corporate costs of ~₹200 cr. GMDC controls none of the two big prices; it controls tonnes, and only as fast as it can acquire land.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: no share issues in a decade; the events are coal prices, a tax change and a rare-earth nomination',
  blocks: [
    { exhibit: { type: 'table', title: 'Turning points', head: ['When', 'What happened'], wide: [1], rows: C.history.map(h => [h.date, h.event]), source: C.historySrc } },
    { bullets: [
      '**No corporate actions to adjust for:** 31.8 crore shares of ₹2, unchanged; no bonus, split, buyback or demerger in the period. Per-share history is clean.',
      '**The GST change (22-Sep-2025)** matters three ways: revenue no longer includes the ₹400-a-tonne cess (we show history net of it), GMDC booked a one-off ₹523 cr gain in FY26, and input credits are now fully usable, which lowers cost a little from here.',
      '**The rare-earth nomination (mid-2025)** changed the share price, not the accounts: no revenue, no capex figure and no mining lease by 30-Sep-2026.',
      '**Odisha coal (2023-24)** takes GMDC outside Gujarat for the first time; an earlier attempt (the Naini block, 2012) ended with the block cancelled and a ₹16 cr guarantee written off.',
    ] },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: a 41 MT niche fuel; GMDC is the only large merchant seller',
  blocks: [
    { p: `${I.supply} ${I.demand}` },
    { p: `${I.pricing} ${I.levies}` },
    { pair: [
      { type: 'hbar', title: 'Lignite production by company (FY26, MT)', unit: 'Million tonnes', x: ['NLC India', 'GMDC', 'Barmer Lignite', 'GIPCL', 'Gujarat Power Corp', 'Others'], series: [{ name: 'FY26', values: [21.28, 7.88, 5.49, 3.03, 1.83, 1.93], fmt: 'n1' }], labels: 'all', highlight: 'GMDC', source: 'Ministry of Coal monthly statistics, March 2026 (published Apr-2026)' },
      { type: 'column', title: 'Company revenue per tonne of lignite: down from FY23, up again in Q1FY27', unit: 'Net revenue ÷ lignite tonnes (₹)', x: [...SA.map(a => a.fy), 'Q1FY27'], series: [{ name: '₹/t', values: [...SA.map(a => a.revPerT), Q[Q.length - 1].revPerT], fmt: 'num' }], labels: 'all', source: 'Screener.in revenue (net of cess); volumes from Nuvama, CARE and AR FY26' },
    ] },
    { callout: '**So what:** lignite is a substitute for imported coal in Gujarat\'s boilers and kilns, so GMDC is a price-taker with a freight advantage. When imported coal is dear, GMDC can raise prices and still be the cheaper fuel; when it is cheap, GMDC must follow it down. All-India lignite output fell 9% in FY26: this is not a growth industry, and GMDC\'s growth has to come from taking share from imports and from other minerals.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: the energy shock reaches GMDC as price, but half of it leaks into cost',
  blocks: [
    { exhibit: { type: 'table', title: 'Do the tailwinds reach GMDC\'s numbers?', head: ['Tailwind', 'Reaches GMDC?', 'Evidence'], wide: [2], rows: [
      ['Dearer imported coal and gas (2026)', '**Yes, as price**', `List price of one grade ₹${n0(LP[1].price)} (March) → ₹${n0(LP[LP.length - 1].price)} (17-Sep-2026); Q1FY27 revenue per tonne ${pc1((Q[8].revPerT / Q[4].revPerT - 1) * 100)} on Q1FY26 net of cess`],
      ['Price rises flow to profit', '**Only partly**', `Q1FY27 EBITDA per tonne ₹${n0(Q[8].ebitdaPerT)} vs ₹${n0(Q[4].ebitdaPerT)} in Q1FY26: overburden cost +50% and royalty +46% took the price rise (CARE: rises "not adequate" for diesel)`],
      ['Factories switching from gas and imported coal', '**Yes, as volume**', `Q1FY27 volume +22% to ${C.q1fy27.ligniteMt} MT; 499 customers registered or re-activated in FY26. But FY26 volume fell 2% and missed target`],
      ['India\'s critical-minerals push (rare earths)', '**Not yet**', 'A 1.29 MT rare-earth-oxide resource and pilot-scale technology; no capex, lease or revenue. Nuvama: no earnings before FY30'],
      ['Commercial coal mining', '**From FY28**', 'Baitarani West (15 MTPA at peak) expected to start in Q4FY27; economics not disclosed'],
      ['Power demand', '**Small**', `Akrimota sells to the state utility on a cost-plus tariff: the segment lost ₹${n0(-S.powerResult)} cr in FY26 and ₹6 cr in Q1FY27`],
    ], source: 'GMDC price notices; CARE (28-Sep-2026); AR FY26; Nuvama (17-Nov-2025); press reports of Q1FY27 results' } },
    { pair: [
      { type: 'column', title: 'Lignite sold by quarter: Q1FY27 +22% on a weak base', unit: 'Million tonnes', x: Q.map(q => q.q), series: [{ name: 'Lignite', values: Q.map(q => q.qty), fmt: 'n2' }], labels: 'all', source: 'CARE, Nuvama, AR FY26, press (Q3FY26 derived)' },
      { type: 'line', title: 'EBITDA margin on net revenue: 21% in Q1FY27 vs 26% a year earlier', unit: 'EBITDA ÷ revenue net of cess (%)', x: Q.map(q => q.q), series: [{ name: 'Margin', values: Q.map(q => q.margin), fmt: 'pct' }], labels: 'all', source: 'Screener.in quarterly figures, cess deducted (GAM)' },
    ] },
    { callout: `**Verdict:** the 2026 energy shock is a real tailwind for GMDC and FY27 profit will show it. But it is a price tailwind in a business whose costs follow the same energy prices, and the last one (FY23) reversed within a year. The rare-earth tailwind, which moved the share price most, has not reached a single line of the accounts.` },
  ],
};

module.exports = { business, history, industry, tailwind };

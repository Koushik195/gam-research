// Larsen & Toubro report, part 2: what the group does, the order book (the contractor's lead indicator), industry.
const X = require('./LT.ctx');
const { C, D, A, n0, n1, pc, lcr, b, SA, SQ, FY, Q1, SK, SUB, SUBS, shares, stakeMkt, mcap, price } = X;
const f26 = SA.at(-1), f25 = SA.at(-2), f22 = SA[0], q26 = SQ[0], q27 = SQ[1];
const gr = (a, z) => `${z >= a ? '+' : '−'}${Math.abs(Math.round((z / a - 1) * 100))}%`;
const mg = (o, k) => n1(o[k + 'Ebitda'] / o[k + 'Rev'] * 100) + '%';
const NM = { iu: 'Infrastructure & Urban', econv: 'Energy - Conventional', egreen: 'Energy - Green', mp: 'Manufacturing & Precision', tps: 'Technology Products & Services', fs: 'Financial Services', realty: 'Realty', dev: 'Development Projects' };
const WHAT = { iu: 'Buildings, metros, roads, water, power transmission, minerals', econv: 'Hydrocarbon EPC (onshore, offshore) and thermal power (CarbonLite)', egreen: 'Solar EPC, offshore wind platforms, grids, green hydrogen', mp: 'Heavy engineering, defence, precision engineering, electronics', tps: 'LTIMindtree, LTTS, data centres, digital platforms', fs: 'L&T Finance (retail lender)', realty: 'Homes and offices, mostly Mumbai', dev: 'Nabha Power (sold), Hyderabad Metro (being sold)' };
const OB = Q1.orderBookBySegment;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: `A contractor (${Math.round(f26.ppmRev / f26.sales * 100)}% of revenue) that also owns two IT companies and a lender`,
  blocks: [
    { p: `Larsen & Toubro designs and builds large projects (metros, airports, refineries, gas plants, power lines, solar parks) and makes heavy equipment for the process, nuclear and defence industries. This **Projects & Manufacturing** business (PPM) had revenue of ₹${n0(f26.ppmRev)} cr in FY26 at an EBITDA margin of ${mg(f26, 'ppm')}. More than half the order book is now outside India, mostly in the Gulf. L&T has no promoter: it is run by professional managers, and an employees' trust is its largest shareholder.` },
    { p: `The group also holds majority stakes in three listed companies: **LTIMindtree** (${SUB.LTM.pctHeld}%, IT services), **L&T Technology Services** (${SUB.LTTS.pctHeld}%, engineering R&D services) and **L&T Finance** (${SUB.LTF.pctHeld}%, a retail lender). At the 30-Sep-2026 closes L&T's three stakes were worth ${lcr(stakeMkt)}, ${Math.round(stakeMkt / mcap * 100)}% of L&T's own market value of ${lcr(mcap)}. They are fully consolidated, which is why L&T's accounts show IT-services margins and a lender's debt alongside a contractor's.` },
    { exhibit: { type: 'table', title: 'The eight segments, FY26 (₹ crore)', head: ['Segment', 'What it is', 'Revenue', 'Share', 'Growth', 'EBITDA', 'Margin', 'FY22 margin'], wide: [1], rows: [
      ...SK.map(k => [NM[k], WHAT[k], n0(f26[k + 'Rev']), Math.round(f26[k + 'Rev'] / f26.sales * 100) + '%', gr(f25[k + 'Rev'], f26[k + 'Rev']), n0(f26[k + 'Ebitda']), mg(f26, k), f22[k + 'Rev'] ? mg(f22, k) : '–']),
      { hl: true, cells: ['**Group**', '', `**${n0(f26.sales)}**`, '100%', gr(f25.sales, f26.sales), `**${n0(f26.segEbitda)}**`, n1(f26.segEbitda / f26.sales * 100) + '%', n1(f22.segEbitda / f22.sales * 100) + '%'] },
    ], source: 'Q4FY26 presentation (5-May-2026), restated segments; revenue net of inter-segment sales. Segment EBITDA is before corporate items; Financial Services is after its interest cost. FY22 margins as restated.' } },
    { pair: [
      { type: 'column', title: 'Revenue by segment group', unit: '₹ crore', x: SA.map(a => a.fy), series: [{ name: 'Projects & Manufacturing', values: SA.map(a => a.ppmRev), fmt: 'num' }, { name: 'Technology', values: SA.map(a => a.tpsRev), fmt: 'num' }, { name: 'Financial Services', values: SA.map(a => a.fsRev), fmt: 'num' }, { name: 'Realty and Development Projects', values: SA.map(a => a.realtyRev + a.devRev), fmt: 'num' }], labels: 'none', source: 'Q4FY26 presentation (restated segment history)' },
      { type: 'column', title: 'Where FY26 profit came from', unit: 'Profit attributable to L&T shareholders by segment, FY26 (₹ crore)', x: ['Projects & Manufacturing + Realty', 'Technology', 'Financial Services', 'Development Projects', 'Corporate'], series: [{ name: 'FY26', values: [FY.patBySegment.ppmRealty, FY.patBySegment.tps, FY.patBySegment.fs, FY.patBySegment.dev, FY.patBySegment.corporate], fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation (EBITDA-to-PAT bridge). Corporate carries most of the group\'s tax and finance cost, so the project figure is before much of its tax.' },
    ] },
    { callout: `**So what:** an investor in L&T buys three things: a project business whose value depends on order inflow, execution and a 7-8% margin; two IT companies and a lender that can each be bought directly on the exchange; and a set of new ventures. That is why brokers, and we, value it as a sum of the parts.` },
  ],
};

const orderBook = {
  id: 'orderbook', nav: 'Order book', kicker: 'Orders', title: `A record order book of ${lcr(Q1.orderBook)}, ${n1(Q1.orderBook / f26.ppmRev)}x project revenue; more than half of it is abroad`,
  blocks: [
    { p: `Order inflow was ₹${n0(FY.orderInflow)} cr in FY26 (+${FY.orderInflowGrowth}%) and ₹${n0(Q1.orderInflow)} cr in Q1FY27 (+${Q1.orderInflowGrowth}%, ${Q1.intlInflowPct}% international). The order book reached ₹${n0(Q1.orderBook)} cr at Jun-2026, up ${Q1.orderBookGrowth}% in a year and equal to about ${n1(Q1.orderBook / f26.ppmRev)} years of FY26 project revenue. Management lists prospects of ${C.q1fy27.prospects.replace(/Rs/g, '₹')}, and guides to 10-12% growth in inflow for FY27.` },
    { p: `**Revenue has lagged orders.** The order book grew 28% in FY26 but project revenue only ${gr(f25.ppmRev, f26.ppmRev)}; group revenue grew ${FY.revenueGrowth}% against 15% guided at the start of the year, and 7% in Q1FY27. The reasons given: water projects waiting for government funds, large Gulf jobs in their early (design and procurement) phase, and since early 2026 the West Asia conflict slowing material movement. A bigger share of ultra-large, multi-year jobs also means a longer average execution period.` },
    { exhibit: { type: 'table', title: 'Order book at 30-Jun-2026 (₹ crore)', head: ['Segment', 'Order book', 'Share', 'x FY26 revenue', 'Main parts'], wide: [4], rows: [
      ['Infrastructure & Urban', n0(OB.iu), Q1.orderBookMixPct.iu + '%', n1(OB.iu / f26.iuRev) + 'x', 'Buildings and factories, metros and rail, roads, water, power transmission and distribution, minerals'],
      ['Energy - Conventional', n0(OB.econv), Q1.orderBookMixPct.econv + '%', n1(OB.econv / f26.econvRev) + 'x', `Hydrocarbon ₹${n0(OB.hydrocarbon)} cr; CarbonLite (thermal power) ₹${n0(OB.carbonlite)} cr`],
      ['Energy - Green', n0(OB.egreen), Q1.orderBookMixPct.egreen + '%', n1(OB.egreen / f26.egreenRev) + 'x', `Solar ₹${n0(OB.solar)} cr; offshore wind ₹${n0(OB.offshoreWind)} cr; onshore grids ₹${n0(OB.onshore)} cr`],
      ['Manufacturing & Precision and others', n0(Q1.orderBook - OB.iu - OB.econv - OB.egreen), Q1.orderBookMixPct.mpOther + '%', '–', `Manufacturing & Precision ₹${n0(OB.mp)} cr (precision engineering ₹${n0(OB.pes)} cr); realty sales not yet recognised ₹${n0(OB.realty)} cr`],
      { hl: true, cells: ['**Group**', `**${n0(Q1.orderBook)}**`, '100%', n1(Q1.orderBook / f26.ppmRev) + 'x project revenue', C.profile.geography] },
    ], source: 'Q1FY27 presentation and call (28-Jul-2026); segment figures rounded as published in ₹ bn / trn' } },
    { pair: [
      { type: 'column', title: 'Order inflow and order book', unit: '₹ crore', x: ['FY25', 'FY26'], series: [{ name: 'Order inflow', values: [f25.orderInflow, f26.orderInflow], fmt: 'num' }, { name: 'Order book (year end)', values: [f25.orderBook, f26.orderBook], fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation (5-May-2026)' },
      { type: 'column', title: 'June quarter: inflow +14%, order book +27%', unit: '₹ crore', x: ['Q1FY26', 'Q1FY27'], series: [{ name: 'Order inflow', values: [q26.orderInflow, q27.orderInflow], fmt: 'num' }, { name: 'Order book', values: [q26.orderBook, q27.orderBook], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation (28-Jul-2026)' },
    ] },
    { p: `**What is in the contracts.** About half the order book is fixed-price (28-Jul-2026 call); the rest has price-variation clauses. In the Gulf L&T works for a handful of national oil companies and utilities on repeat orders. Management says clients have accepted that the conflict is a force-majeure event and that extension costs 'hopefully ... will get compensated at a later stage', but recovery is negotiated job by job and is not assured. Legacy hydrocarbon jobs that overran are what took the Energy-Conventional margin from 10.1% in FY24 to ${mg(f26, 'econv')} in FY26.` },
    { callout: `**So what:** the order book gives three years of revenue visibility, which is why we forecast group revenue growth of {{F.salesGrowth.1|pct}} in FY28E after a soft FY27. It does not give margin visibility: half is fixed-price, more than a third is in a region at war, and the mix is shifting to very large jobs where one bad contract matters.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Gulf energy spending and Indian infrastructure are both strong; the conflict and public finances are the swing factors',
  blocks: [
    { exhibit: { type: 'table', title: 'What drives the project business', head: ['Theme', 'Direction', 'Evidence'], wide: [2], rows: D.industry.themes, source: D.industry.src } },
    { p: `In India L&T is the default bidder for the largest and most complex jobs; smaller contractors (Kalpataru Projects, KEC, NCC, Afcons) compete in individual lines such as transmission, buildings or marine works. In the Gulf it competes with Korean, European and Chinese EPC companies for hydrocarbon and renewables work. Management said on the Q1FY27 call that it will not chase orders at the cost of margin or working capital.` },
    { callout: '**Our view:** demand is not the constraint for the next three years. Execution pace, cost recovery on delayed Gulf jobs and the returns on the new Lakshya 31 businesses are.' },
  ],
};

module.exports = { business, orderBook, industry };

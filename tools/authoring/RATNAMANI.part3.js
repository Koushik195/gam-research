// Ratnamani report, part 3: the businesses (parent pipes and the order book, spools, bearing rings, Saudi) with our entity build,
// and the competitive-advantage scorecard.
const X = require('./RATNAMANI.ctx');
const { C, D, SQ, QL, RB, F, AS, n0, n1, rfssEb, nci } = X;
const MB = AS.minorityBuild;
const lineRow = l => [l.name, n0(l.fy26), ...l.values.map(n0), l.fy26 ? `${n1((Math.pow(l.values[2] / l.fy26, 1 / 3) - 1) * 100)}%` : 'new'];

const segments = {
  id: 'segments', nav: 'The businesses', kicker: 'Business lines', title: 'The parent\'s pipes are shrinking for now; the spool JV is growing fast from a small base',
  blocks: [
    { h: 'The parent: stainless and carbon-steel pipes' },
    { p: 'Standalone revenue fell from ₹4,876 cr (FY25) to ₹3,689 cr (FY26) and ₹741 cr in Q1FY27 (−30%), with its operating margin down to 10.8% in the quarter (MNCL) because fixed costs were spread over fewer tonnes. The order book has sat at about ₹2,000 cr for more than a year: ₹2,162 cr on 1-May-2026 (₹531 cr stainless, ₹1,631 cr carbon steel; ₹697 cr export) and "₹2,000+ cr" at Q1FY27, roughly six to seven months of FY26 standalone sales. Management\'s May budget of ₹4,800-5,000 cr of standalone revenue for FY27 assumed that "things will normalize soon"; after Q1 that needs ~₹1,350-1,420 cr a quarter for the rest of the year, almost double the Q1 run-rate. We forecast ₹3,700 cr.' },
    { pair: [
      { type: 'column', title: 'Standalone revenue: ₹1,575 cr (Q4FY25) to ₹741 cr (Q1FY27)', unit: '₹ crore', x: ['Q4FY25', 'Q1FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Standalone revenue', values: [1575, 1062, 893, 741], fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations (other quarters not in our sources)' },
      { type: 'column', title: 'Consolidated operating EBITDA by quarter: ₹154-302 cr', unit: '₹ crore (Screener, excl. other income)', x: QL, series: [{ name: 'Operating EBITDA', values: SQ.map(q => q.screenerEbitda), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { h: 'Ratnamani Finow Spooling (51%): the growth engine, half-owned' },
    { p: `RFSS went from ₹56 cr of revenue (FY25, a loss) to ₹390 cr and ₹90 cr of profit (FY26), and ₹120 cr of revenue with ₹64 cr of EBITDA (54%) and ₹49 cr of profit in Q1FY27. On 24-Aug-2026 it won export orders of ~US$286 mn (~₹2,700 cr) for spools and hangers, to be executed over two to three years, against a book of ~₹550 cr in May. The new Kutch plant (1,400 t to 4,000 t a year) is due in Dec-2026, so most of the new order lands in FY28-29. Management guided margins of 20-25% "going forward" (May-2026). We model RFSS revenue of ₹${n0(X.line('rfss')[0])} / ₹${n0(X.line('rfss')[1])} / ₹${n0(X.line('rfss')[2])} cr at ${MB.rfssMargin.join('% / ')}% EBITDA margins: ₹${n0(rfssEb[1])} cr of EBITDA in FY28E, of which minorities take 49% of the profit (total minorities ₹${n0(nci[0])} / ₹${n0(nci[1])} / ₹${n0(nci[2])} cr).` },
    { h: 'Ravi Technoforge (75%) and the Saudi JV (75%)' },
    { p: 'RTL\'s revenue rose 33% to ₹377 cr in FY26 (EBITDA margin 10% to 12%) and 26% to ₹97 cr in Q1FY27 (13.4%). Guidance for FY27 was cut to +10-15% (from 15-20%); a high-speed hot-forming line for auto drivetrain parts (Gen 3 hubs) is due in Dec-2026. The Saudi plant (cold-finished stainless seamless, Dammam) started construction in Jan-2026; the AR said trial production in Q1FY28, the Q1FY27 presentation shows Mar-2028. We include only ₹30 cr / ₹150 cr of Saudi revenue in FY28-29E.' },
    { h: 'Our business-line build' },
    { exhibit: { type: 'table', title: 'Revenue by legal entity (₹ crore, before inter-company eliminations) and growth FY26-29E', head: ['Business line', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'CAGR FY26-29E'], rows: [
      ...RB.map(lineRow),
      { hl: true, cells: ['**Consolidated revenue (model)**', '**4,494**', '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**', `**${n1((Math.pow(F.sales[2] / 4494, 1 / 3) - 1) * 100)}%**`] },
    ], source: 'FY26: AR FY26 (standalone, RTL, RFSS); others and eliminations are the balance. FY27-29E: GAM Research (assumptions.json explains each line); RATNAMANI.ctx.js checks the lines add to model revenue.' } },
    { exhibit: { type: 'table', title: 'EBITDA margin assumptions by entity (operating, excl. other income)', head: ['Entity', 'Q1FY27 actual', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Standalone pipes', '10.8%', ...MB.saMargin.map(v => `${v}%`)],
      ['Ravi Technoforge', '13.4%', ...MB.rtlMargin.map(v => `${v}%`)],
      ['Ratnamani Finow Spooling', '53.8%', ...MB.rfssMargin.map(v => `${v}%`)],
      { hl: true, cells: ['**Consolidated (model)**', '**16.7%**', '**{{F.ebitdaMargin.0|pct}}**', '**{{F.ebitdaMargin.1|pct}}**', '**{{F.ebitdaMargin.2|pct}}**'] },
    ], source: 'Q1FY27 presentation (RTL, RFSS); MNCL (standalone, 10-Aug-2026); Screener.in; GAM Research' } },
    { callout: '**So what:** the investment case is now two-speed. If the parent\'s volumes stay near FY26, group earnings depend on a half-owned spool business doing ₹1,000 cr+ a year at high margins. If the parent recovers to FY25 levels (₹4,876 cr), group EBITDA would be ~10% above our FY28E (₹626 cr more revenue at 16%). The order book (₹2,000 cr, flat for a year) does not yet show that recovery.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: real in approvals for high-end stainless and nuclear spools; none in carbon-steel line pipe',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive-advantage scorecard', head: ['Source', 'Strength', 'Evidence'], wide: [2], rows: D.moat.map(r => [r[0], r[1], r[2]]), source: 'Annual Report FY26; Q4FY26 call (18-May-2026); GAM Research' } },
    { callout: '**Verdict:** Ratnamani has a narrow moat where approvals and metallurgy matter (extruded and alloy stainless tubes, nuclear spools). It earns it through qualification, not cost: raw materials are bought, and new pierced-seamless capacity elsewhere is already pressing prices in the commoner grades (FY26 stainless prices were down while volumes rose). In carbon-steel line pipe it is one capable bidder among several, and margins follow orders.' },
  ],
};

module.exports = { segments, moat };

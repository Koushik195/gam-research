// TD Power Systems report, part 3: demand by application, capacity and the large-generator plan, competitive advantage.
const X = require('./TDPOWERSYS.ctx');
const { C, A, AS, F, n0, n1, b, SA, SQ, Q1, FY26, OB, YRS } = X;
const g = (a, z) => Math.round((z / a - 1) * 100);

const demand = {
  id: 'demand', nav: 'Orders & demand', kicker: 'Orders by application', title: `Orders +51% in FY26 and +87% in Q1FY27, almost all of it export`,
  blocks: [
    { p: `Order inflow was ₹${n0(FY26.orderInflow)} cr in FY26 (+51%), of which ₹${n0(FY26.exportOrderInflow)} cr (79%) export (Q4FY26 call), and ₹${n0(Q1.orderInflow)} cr in Q1FY27 (+87%), of which ₹${n0(Q1.exportOrderInflow)} cr (93%) export. The order book rose to ₹${n0(Q1.orderBook)} cr at Jun-2026 (+50%; exports ${Q1.exportShareOfBook}% against ${Q1.exportShareOfBookPrior}% a year earlier, Anand Rathi). TD Power does not split orders or revenue by application ("we don't give that split-up", Q1FY27 call), but the Q1FY27 highlights name the drivers: gas-engine generators for US data centres from "leading global OEMs", volume orders from a US gas-turbine maker, steam-turbine generators for steel, cement, sugar and US/European 60 Hz projects, and hydro (a 4 x 16 MW African project).` },
    { p: `Management expects "around INR 700 crores per quarter ... INR 2,800 crores plus" of orders in FY27, below the Q1 run-rate, and calls Indian demand "fairly subdued". It also flags the risk itself: OEM backlogs rest partly on slot agreements, though its customers hold "significant amounts of non-refundable advances" from end users (Q1FY27 call).` },
    { exhibit: { type: 'table', title: 'Order-book roll: our revenue build (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Opening order book', ...['FY26', ...YRS].map(y => n0(OB[y].opening))],
      ['Order inflow', ...['FY26', ...YRS].map(y => n0(OB[y].inflow))],
      ['Closing order book', ...['FY26', ...YRS].map(y => n0(OB[y].closing))],
      ['Executed from the book', ...['FY26', ...YRS].map(y => n0(OB[y].opening + OB[y].inflow - OB[y].closing))],
      ['Short-cycle sales (spares, service, other)', ...['FY26', ...YRS].map(y => n0(OB[y].shortCycle))],
      { hl: true, cells: ['**Revenue**', `**${n0(A.sales[b])}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
      ['Book-to-revenue (closing book ÷ revenue)', n1(OB.FY26.closing / A.sales[b]) + 'x', ...YRS.map((y, i) => n1(OB[y].closing / F.sales[i]) + 'x')],
    ], source: 'Q4FY26 call and Anand Rathi (FY26 book and inflow); GAM estimates (inflow FY27E per management\'s "2,800 crores plus")' } },
    { callout: `**Our forecast:** inflow ₹${n0(OB.FY27E.inflow)} / ${n0(OB.FY28E.inflow)} / ${n0(OB.FY29E.inflow)} cr and revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (+{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}). FY27E sits just above the ₹2,600 cr guidance (Q1 ₹640 cr plus ~₹670 cr a quarter); FY28E is held by capacity (next chapter).` },
  ],
};

const capacity = {
  id: 'capacity', nav: 'Capacity & large generators', kicker: 'Capacity', title: 'Capacity, not demand, sets FY28; the >100 MW plan is an option we do not value',
  blocks: [
    { p: `The third plant (Tumkur) came on in FY26 (₹${n0(FY26.capexPpe)} cr of PP&E additions, MNCL). Management says that, with ~₹50 cr of debottlenecking in FY27, capacity is ~₹3,200 cr of revenue for FY28 ("if it goes to 33, then we do 33 ... but it's around that number"), and that FY29-30 need "another round of capacity addition" to take it to "INR 40 billion and above", with the plan due at the Q2FY27 call (Q1FY27 call). Railway capacity will move to generators and motors once the Indian Railways contract ends. Headcount is going from ~1,750 to ~2,600 (CFO, Q1FY27 call).` },
    { p: `**Large generators (>100 MW, up to ~200 MW).** TD Power wants to enter the size class led by Siemens, Baker Hughes (Brush), Mitsubishi, Fuji Electric and Toshiba, for large data-centre plants, combined cycle and possibly small modular reactors (Q4FY26 call). It needs heavy rotor-machining capacity (machine tools take 15-16 months to arrive), so full capacity comes "in calendar '27" at the earliest and the "big ramp-up" in CY28 (FY29). On 12-Aug-2026 management said it was "close to signing agreements with the relevant parties" and would announce them in August; we found no announcement filed by 30-Sep-2026 in the sources we could reach. A machine takes 18-20 months to build, so no FY27 revenue is in guidance. We follow Anand Rathi and leave both the capex and the revenue out.` },
    { exhibit: { type: 'table', title: 'Capacity and capex: what is known at 30-Sep-2026', head: ['Item', 'What management said', 'In our model'], wide: [1], rows: [
      ['FY27 capex', '₹50 cr of debottlenecking (Q1FY27 call)', `₹${n0(AS.capex[0])} cr incl. maintenance`],
      ['FY28 capacity', '~₹3,200 cr of revenue, "plus/minus"', `Revenue {{F.sales.1|num}} cr`],
      ['FY29-30 capacity', '₹4,000 cr plus; plan and capex at the Q2 call', `Capex ₹${n0(AS.capex[1])} / ${n0(AS.capex[2])} cr (placeholder); revenue {{F.sales.2|num}} cr`],
      ['>100 MW generators', 'Agreements "close"; capacity CY27, ramp CY28', 'Not modelled (option)'],
      ['Funding', '₹75 cr preferential (done, Sep-2026); QIP up to ₹600 cr (approved, not launched)', 'Preferential in; QIP out (sensitivity)'],
    ], source: 'Q4FY26 and Q1FY27 calls; allotment filing; GAM Research' } },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A narrow moat: qualified, low-cost and embedded with OEMs, but a price-taker',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Evidence', 'Score'], wide: [1], rows: [
      ['Qualification with global OEMs', '8,375 machines in 113 countries; capacity agreement with INNIO to 2030; volume programmes with US gas-turbine makers; "there\'s no possibility for new entrants" on the prime-mover side (Q4FY26 call)', '**Good**'],
      ['Cost and engineering', 'Indian manufacturing and engineering; automation; UK R&D office for 40-200 MW designs', '**Good**'],
      ['Pricing power', 'Build-to-print; price-variation clauses pass copper through; "not going to make the same kind of money that the turbine guys make"', '**Weak**'],
      ['Customer concentration', `Top ten customers ${FY26.top10Customers}% of FY26 revenue (MNCL); "we don't see a big opportunity to increase client addition"`, '**Weak**'],
      ['Aftermarket annuity', 'Service ~5-6% of sales; generators need little service in their first ten years', '**Weak**'],
    ], source: 'Q4FY26 and Q1FY27 calls and presentations; MNCL; GAM Research' } },
    { callout: `**Verdict:** ${X.D.moat}` },
  ],
};

module.exports = { demand, capacity, moat };

// Inox Wind report, part 3: orders & execution, O&M arm, dealings with the group, moat scorecard.
const X = require('./INOXWIND.ctx');
const { C, D, F, AS, BL, YRS, n0, n1, n2, SQ, FY26, Q1, rup, blSum } = X;
const OBQ = SQ.filter(q => q.orderBookMw);

const orders = {
  id: 'orders', nav: 'Orders & delivery', kicker: 'Turbines', title: 'A 4.4 GW order book looks like years of work; the firm part is about 3.4 GW, and delivery is slow',
  blocks: [
    { p: `The order book was ${n0(Q1.orderBookMw)} MW in July 2026, up from ${n0(FY26.orderBookMw)} MW in May. The jump came mainly from two items. One is a memorandum of understanding for 1,500 MW with Inox Clean, the group's own power producer. Only 500 MW of that is a firm order, worth up to ₹3,500 cr. The other is a 200 MW letter of award from state-owned NLC India, a repeat customer. Take out the 1,000 MW that is not firm and the book is about 3.4 GW. Management says it covers 24 to 36 months of work.` },
    { pair: [
      { type: 'column', title: 'Order book jumped on a deal with a group company', unit: 'MW', x: ['Q3FY26', 'Q4FY26', 'Jul-2026: firm', 'Jul-2026: reported'], series: [{ name: 'Order book', values: [OBQ[0].orderBookMw, OBQ[1].orderBookMw, Q1.orderBookMw - 1000, Q1.orderBookMw], fmt: 'num' }], labels: 'all', source: 'Company calls and presentations; firm = reported less 1,000 MW of the Inox Clean agreement' },
      { type: 'column', title: 'Share of outside orders that are plain turbine supply', unit: '% of third-party order book', x: ['24 months ago', 'Jul-2026', 'Target'], series: [{ name: 'Equipment supply', values: [0, Q1.equipmentSharePct, 75], fmt: 'pct0' }], labels: 'all', source: 'Q4FY26 and Q1FY27 calls' },
    ] },
    { p: '**Who the customers are matters.** In May 2026 JM Financial counted 1.5 GW of orders from CESC and 750 MW from group companies inside the 3.1 GW book. On the same month\'s call management put Inox Clean at about 500 MW of it, or 16%. Add the 1.5 GW agreement signed in June and group companies would be about 2.0-2.25 GW of the 4.4 GW July book, or 45-51%. This is our arithmetic: it assumes none of the earlier group orders were delivered in between, and the company does not publish a split. CESC\'s plans also stretch out: JM expects it to build 300 MW of hybrid projects in late FY27 and another 300 MW in FY28, only part of them wind.' },
    { p: `**Delivery is the weak link.** JM Financial estimates Inox Wind executed 252 MW in Q3FY26 and only 85 MW in Q4FY26, normally the busiest quarter. Management blames customers' sites not being ready, right-of-way disputes and late payments by state-owned customers. Since February 2026 the company has stopped reporting megawatts and guides on revenue only. That makes it much harder for outsiders to see whether orders are turning into sales. We count this as a step backwards.` },
    { exhibit: { type: 'table', title: 'What management promised and what happened', head: ['Promise', 'When made', 'Outcome'], wide: [0, 2], rows: [
      ['FY26 revenue above ₹5,000 cr (cut from a megawatt target)', 'February 2026', `Total income ₹${n0(FY26.totalIncome)} cr: missed by about 9%, though only six weeks of the year were left`],
      ['Net working capital of about 200 days by FY26 end', 'February 2026', 'JM Financial counts about 415 days. Its definition may differ from the company\'s, which put the figure at 200-210 days in December 2025.'],
      ['FY26 capex of around ₹200 cr', 'February 2026', 'Cannot be judged. The audited group cash flow line is ₹649 cr, but it may cover more than the target did (see "Cash & returns").'],
      ['FY27 income growth of about 75%, 70-75% of it in the second half', 'February 2026, repeated in May and August', 'Q1FY27 revenue −1%. Open.'],
    ], source: 'Q3FY26 call (13-Feb-2026), Q4FY26 and Q1FY27 calls; AR FY26; JM Financial (30-May-2026)' } },
    { exhibit: { type: 'table', title: 'How we build revenue (₹ crore)', head: ['', 'FY26', ...YRS], rows: [
      ['Turbines and wind-farm construction', n0(BL.FY26.wtgEpc), ...YRS.map(y => n0(BL[y].wtgEpc))],
      ['Inox Green: existing service contracts', n0(BL.FY26.omOrganic), ...YRS.map(y => n0(BL[y].omOrganic))],
      ['Wind World India service contracts', '–', ...YRS.map(y => n0(BL[y].omAcquired))],
      { hl: true, cells: ['**Revenue from operations**', `**${n0(blSum('FY26'))}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
    ], source: 'FY26 split: JM Financial (Inox Green) and residual; GAM estimates. The company reports one segment.' } },
    { callout: `**So what:** we assume turbine and construction revenue grows ${Math.round((BL.FY27E.wtgEpc / BL.FY26.wtgEpc - 1) * 100)}% in FY27E and ${Math.round((BL.FY28E.wtgEpc / BL.FY27E.wtgEpc - 1) * 100)}% in FY28E. That is far below guidance but still needs a much better second half. Each point of EBITDA margin is worth about ₹${n2(F.sales[1] / 100 * (1 - AS.taxRate[1] / 100) / F.shares)} of FY28E EPS.` },
  ],
};

const oms = {
  id: 'oms', nav: 'Service arm', kicker: 'Inox Green', title: 'Inox Green is the steady part, and a large acquisition is about to double it',
  blocks: [
    { p: `Inox Green looks after wind and solar farms for a yearly fee. Contracts are long, fees rise about 5% a year, and turbines under its care were available 96.3% of the time in Q1FY27. In that quarter it reported total income of ₹101 cr (+17%) and profit after tax of ₹41 cr. Roughly half of that income is booked as "other income". Management says much of it is really operating work, such as turbine overhauls.` },
    { p: `In 2026 a bankruptcy court cleared its purchase of **Wind World India**, which services about 4.5 GW for customers such as Tata, ReNew and Greenko. Wind World had revenue of ₹580 cr in FY26, about twice Inox Green's own. Completion was expected in Q2FY27. Management expects Inox Green to earn "upwards of ₹600 cr" of EBITDA a year once this and another portfolio are added. We are more careful: we include Wind World from the second half of FY27 at a 45% margin, and leave the other portfolio out until its terms are known.` },
    { exhibit: { type: 'table', title: 'Service revenue and EBITDA in our model (₹ crore)', head: ['', 'FY26', ...YRS], rows: [
      ['Existing contracts', n0(BL.FY26.omOrganic), ...YRS.map(y => n0(BL[y].omOrganic))],
      ['Wind World India', '–', ...YRS.map(y => n0(BL[y].omAcquired))],
      { hl: true, cells: ['**Service revenue**', `**${n0(BL.FY26.omOrganic)}**`, ...YRS.map(y => `**${n0(BL[y].omOrganic + BL[y].omAcquired)}**`)] },
      ['EBITDA (25% on existing, 45% on acquired)', 'n.d.', ...YRS.map(y => n0(BL[y].omOrganic * 0.25 + BL[y].omAcquired * 0.45))],
      ['Share of group EBITDA', 'n.d.', ...YRS.map((y, i) => `${Math.round((BL[y].omOrganic * 0.25 + BL[y].omAcquired * 0.45) / F.ebitda[i] * 100)}%`)],
    ], source: 'JM Financial (30-May-2026) for FY26; Q1FY27 call; GAM estimates of margins (not disclosed by the company)' } },
    { callout: '**So what:** services could supply about a quarter of group EBITDA by FY28E, with steady income. But Inox Wind owns 51% of Inox Green. Our tax line therefore also carries the share of profit that belongs to outside shareholders.' },
  ],
};

const group = {
  id: 'group', nav: 'Dealings with the group', kicker: 'Related parties', title: 'Inox Clean is a customer and a guaranteed borrower, and may become a lender',
  blocks: [
    { p: 'Inox Clean Energy is the group\'s power producer, controlled by the same family: the AGM notice says executive director Devansh Jain and his relatives hold 95.43% of it. It plans to add 3 GW or more a year, and 20-30% of that could be wind. That gives Inox Wind a customer it can count on. It also means a larger share of sales depends on one related company. Management says all contracts are at arm\'s length with no preferential pricing, and the audit committee reviews them.' },
    { exhibit: { type: 'table', title: 'Dealings with Inox Clean, and one sale to an unnamed related party', head: ['Item', 'Amount (₹ crore)', 'Why it matters'], wide: [2], rows: [
      ['Sales to Inox Clean, FY26', n0(FY26.inoxCleanSales), `${Math.round(FY26.inoxCleanSales / FY26.revenue * 100)}% of revenue`],
      ['Sales to Inox Clean, Q1FY27', '155', `${Math.round(155.26 / Q1.revenue * 100)}% of revenue`],
      ['Customer advances received, FY26', n0(FY26.inoxCleanAdvance), 'Money received before delivery, which supports operating cash flow'],
      ['Corporate guarantee to a bank for a loan taken by Inox Clean, March 2026', n1(FY26.inoxCleanGuarantee), 'Down from ₹189.5 cr a year earlier. Inox Wind would have to pay if Inox Clean could not.'],
      ['Proposed limit to borrow from Inox Clean', '500', 'A ceiling, not a loan already taken. The August 2026 AGM notice asks shareholders to approve it until the 2027 AGM, at arm\'s length, for working capital, capex and general purposes. The company says it does not harm minority shareholders. We have not read the voting result.'],
      ['High-seas sales to a related party, Q4FY26', '164', 'Goods bought and sold on while still at sea. The note does not name the buyer, so we do not know if it was Inox Clean.'],
      ['Compensation paid to Inox Clean, FY25', '48.5', 'Settlement under an output guarantee on a 50 MW wind park, for FY23-25'],
    ], source: 'AR FY26: AGM notice (related-party items), standalone note 49(c), consolidated notes 35, 58 and 70' } },
    { callout: '**So what:** the company discloses these dealings, and group orders are common in Indian power. The point for investors is dependence. Inox Clean is still small: it lost ₹16 cr on turnover of ₹178 cr in FY26 (unaudited). Management says it has raised close to $750 million. Paying for 1.5 GW of turbines would rely on that kind of funding. We count only its firm 500 MW in our thinking.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat scorecard', title: 'A capable second player with no clear edge over the leader',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Score', 'Evidence'], wide: [2], rows: D.moat.map(r => r.map(rup)), source: 'GAM Research based on company filings and calls' } },
    { callout: '**Verdict: no lasting moat in turbines.** Local factories and approved models keep some rivals out, but Suzlon has the same advantages with more than three times the revenue, a far larger service fleet and net cash. Inox Wind licenses its turbine designs from others. Its returns show the gap: ROE of 8% in FY26, below its cost of capital. The service contracts are sticky, but only half of them belong to shareholders here.' },
  ],
};

module.exports = { orders, oms, group, moat };

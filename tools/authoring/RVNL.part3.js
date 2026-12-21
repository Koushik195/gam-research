// RVNL report, part 3: order book, the nomination-to-bid shift and margin, dependence on the Ministry of Railways,
// joint ventures and project companies, moat.
const X = require('./RVNL.ctx');
const { C, D, A, F, AS, n0, n1, rup, b, Q1, FY26, BL, YRS, SA, SQ, QL, bidShare, shares } = X;
const OB = FY26.orderBook, G = Q1.guidance, B = FY26.balance, J = C.jvs, PR = C.projects;
const SEC = [['Railways', OB.bySector.railways, Q1.bookBySector.railways], ['Signalling and telecom', OB.bySector.signalling, Q1.bookBySector.signalling], ['Roads and ports', OB.bySector.roadsPorts, Q1.bookBySector.roads], ['Metros', OB.bySector.metros, Q1.bookBySector.metros], ['Power', OB.bySector.power, Q1.bookBySector.power], ['Hydro', OB.bySector.hydro, Q1.bookBySector.hydro]];
const OBH = SA.filter(a => a.orderBookEnd);
// Our arithmetic (the company does not disclose margin by type of work): if nomination work earns what the whole company
// earned in FY22-24, when nearly all work was nominated, what is left for bid work and subsidiaries?
const NOM = (A.ebitdaMargin[b - 2] + A.ebitdaMargin[b - 3] + A.ebitdaMargin[b - 4]) / 3;
const ONEOFF = 100, m26x = (A.ebitda[b] + ONEOFF) / A.sales[b] * 100;
const restM = (ebitda, y) => (ebitda - NOM / 100 * BL[y].nomination) / (BL[y].bid + BL[y].subs) * 100;
const rest26 = restM(A.ebitda[b] + ONEOFF, 'FY26'), restF = YRS.map((y, i) => restM(F.ebitda[i], y));
const eps1pp = F.sales[1] * 0.01 * (1 - AS.taxRate[1] / 100) / shares;

const orders = {
  id: 'orders', nav: 'Order book', kicker: 'Order book', title: `Order book: ₹${n0(Q1.orderBook)} cr on paper, about ₹${n0(Q1.orderBookUnderExecution)} cr being built`,
  blocks: [
    { p: `RVNL's order book was ₹${n0(OB.total)} cr at March 2026 and ₹${n0(Q1.orderBook)} cr at June 2026: ${n1(Q1.orderBook / A.sales[b])} years of FY26 revenue. That ratio flatters. Management said in August 2026 that about ₹${n0(Q1.orderBookUnderExecution)} cr of railway work is to be executed over the next three years; the rest is waiting for approvals, land or financial closure, or is long-dated (the Vande Bharat contract runs to 2032 with 35 years of maintenance; BharatNet includes ten years of maintenance). At March 2026 the annual report split the book into about ₹${n0(OB.nomination)} cr of nominated railway work, about ₹${n0(OB.bid)} cr won in bids and ₹${n0(OB.l1Loa)} cr where RVNL was the lowest bidder or held a letter of award.` },
    { pair: [
      { type: 'column', title: 'Order book: ₹56,000 cr (FY23) to ₹99,262 cr (FY26), on bid wins', unit: "Order book at year end (₹ '000 crore)", x: OBH.map(a => a.fy), series: [{ name: 'Order book', values: OBH.map(a => Math.round(a.orderBookEnd / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'RVNL (FY25, FY26); PL Capital notes for FY20-24 (approximate)' },
      { type: 'hbar', title: 'Order book by sector, June 2026', unit: '₹ crore (as read out on the Q1FY27 call; does not sum to the total)', x: SEC.map(s => s[0]), series: [{ name: 'Jun-2026', values: SEC.map(s => s[2]), fmt: 'num' }], labels: 'all', source: 'RVNL Q1FY27 call (13-Aug-2026)' },
    ] },
    { exhibit: { type: 'table', title: 'Order book by sector (₹ crore)', head: ['Sector', 'Mar-2026', 'Jun-2026', 'What is in it'], wide: [3], rows: [
      [SEC[0][0], n0(SEC[0][1]), n0(SEC[0][2]), 'Nominated lines (the largest is Rishikesh-Karnaprayag, ₹37,000 cr, 78% complete) and tendered railway packages'],
      [SEC[1][0], n0(SEC[1][1]), n0(SEC[1][2]), 'Train-protection (Kavach), signalling and optical-fibre work'],
      [SEC[2][0], n0(SEC[2][1]), n0(SEC[2][2]), 'Highway packages and port works'],
      [SEC[3][0], n0(SEC[3][1]), n0(SEC[3][2]), 'Metro viaducts and stations won in bids'],
      [SEC[4][0], n0(SEC[4][1]), n0(SEC[4][2]), 'Power distribution and transmission works'], [SEC[5][0], n0(SEC[5][1]), n0(SEC[5][2]), 'Tunnels and civil works for hydro-electric projects'],
      { hl: true, cells: ['**Total as reported**', `**${n0(OB.total)}**`, `**${n0(Q1.orderBook)}**`, 'The sector figures are rounded (March: chart labels in the annual report; June: read out on the call) and do not add to the totals'] },
    ], source: 'RVNL AR FY26 (pages 4-6); Q1FY27 call (13-Aug-2026)' } },
    { callout: `**New orders are the number to watch.** RVNL counted ₹${n0(OB.inflowStandalone)} cr of new orders in FY26, plus ₹${n0(OB.inflowJv)} cr through joint ventures, against revenue of ₹${n0(A.sales[b])} cr; the book still rose, which implies upward revisions to existing projects (PL Capital counts ₹22,597 cr of additions including scope changes). For FY27 management aims for ₹20,000-25,000 cr and had ₹${n0(Q1.orderInflow)} cr in the first quarter. The book fell by ₹${n0(OB.total - Q1.orderBook)} cr in that quarter. Our revenue forecast (₹{{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr) needs about ₹20,000 cr of executable orders a year to hold the book.` },
  ],
};

const segments = {
  id: 'segments', nav: 'Nomination to bidding', kicker: 'The margin question', title: 'From nomination to bidding: bid revenue more than doubled in FY26 and the margin fell by a third',
  blocks: [
    { p: `This is the centre of the investment case. On nominated work RVNL earned a fee over cost: the company's EBITDA margin was ${n1(NOM)}% on average in FY22-24, when almost all revenue was nominated. On bid work it earns what is left after the sub-contractor. The annual report puts EBITDA margins on the competitive portfolio at 4-5%; management's targets (August 2026) are ${rup(G.marginsByType.replace(' (targets)', ''))}. In FY26, with bid work at ${Math.round(bidShare('FY26'))}% of standalone revenue, the company margin was ${n1(A.ebitdaMargin[b])}%, or about ${n1(m26x)}% before roughly ₹${ONEOFF} cr of costs management calls one-off (a ₹${FY26.oneOffsQ4.onerous} cr provision for loss-making contracts, a ₹${FY26.oneOffsQ4.spvReconciliation} cr reconciliation with a project company, municipal taxes on the new office).` },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA margin: 4.5-6.7% in FY25, 1.4-4.7% since', unit: 'Consolidated EBITDA margin (%)', x: QL, series: [{ name: 'EBITDA margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', source: 'Screener.in (consolidated quarters)' },
      { type: 'stacked', title: 'Revenue by type of work: bids reach 47% by FY29E on our build', unit: '₹ crore; FY27-29E = GAM', x: ['FY25', 'FY26', ...YRS], series: [{ name: 'Nomination and PMC', values: ['FY25', 'FY26', ...YRS].map(y => BL[y].nomination), fmt: 'num' }, { name: 'Bid work', values: ['FY25', 'FY26', ...YRS].map(y => BL[y].bid), fmt: 'num' }, { name: 'Subsidiaries', values: ['FY25', 'FY26', ...YRS].map(y => BL[y].subs), fmt: 'num' }], labels: 'none', source: 'RVNL calls (bid revenue FY25, FY26); GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'What our margin forecast assumes about bid work (our arithmetic; RVNL does not disclose margin by type)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Bid work as % of standalone revenue', `${Math.round(bidShare('FY26'))}%`, ...YRS.map(y => `${Math.round(bidShare(y))}%`)],
      ['Company EBITDA margin', `${n1(A.ebitdaMargin[b])}% (${n1(m26x)}% before one-offs)`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      [`If nominated work still earns ${n1(NOM)}% (the FY22-24 company average)`, '', '', '', ''],
      { hl: true, cells: ['**... then bid work and subsidiaries earn**', `**${n1(rest26)}%** (before one-offs)`, ...restF.map(v => `**${n1(v)}%**`)] },
    ], source: 'GAM Research. An inference, not a disclosure: overheads are not split by type of work, and nominated work may itself be earning less than it did' } },
    { callout: `**Why it matters so much:** at a 4-5% margin a small change is a large share of profit. One percentage point of EBITDA margin is about ₹${n1(eps1pp)} of FY28E EPS, ${Math.round(eps1pp / F.eps[1] * 100)}% of our estimate. Management's aim of 5-7% in three years rests on overseas contracts at 15-20%, which RVNL has not yet won in size, and on project-management mandates. We assume {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}, which on the arithmetic above needs bid work to earn about ${n1(restF[0])}-${n1(restF[2])}%: less than the 4-5% in the annual report, more than FY26 delivered. PL Capital assumes 4.2% for the company in both FY27E and FY28E.` },
  ],
};

const customer = {
  id: 'customer', nav: 'Ministry of Railways', kicker: 'One counterparty', title: 'The Ministry of Railways is owner, main customer, paymaster and the body that appoints the board',
  blocks: [
    { exhibit: { type: 'table', title: 'Four roles of one counterparty', head: ['Role', 'Evidence', 'What it means for a minority shareholder'], wide: [1, 2], rows: [
      ['Owner', 'President of India, through the Ministry of Railways: 72.84% of the shares', 'Can sell more shares (see Ownership); sets the dividend through the government\'s rule for public enterprises'],
      ['Customer', `${n1(C.profile.singleCustomerPct.FY26)}% of FY26 revenue from one customer (${n1(C.profile.singleCustomerPct.FY25)}% in FY25)`, 'It decides how much work is nominated and how much is tendered; that decision moved against RVNL'],
      ['Paymaster', `About ₹3,400 cr due in March 2026 was paid in April; about ₹${n0(Q1.morReceivable)} cr was due at June 2026. Trade receivables from related parties ₹${n0(B.receivablesRelated)} cr at Mar-2026 (₹${n0(B.receivablesRelatedPrev)} cr)`, 'RVNL\'s cash, and the interest it earns on it, depend on when the Ministry releases funds. There is no credit risk; there is a timing risk'],
      ['Guarantor of the IRFC loan', `₹${n0(B.irfcPrincipal)} cr of principal and ₹${n0(B.irfcAccruedNonCurrent + B.irfcAccruedCurrent)} cr of accrued interest, all serviced by the Ministry`, 'Not a burden on RVNL so long as the arrangement holds'],
      ['Appoints the board', rup(C.management.boardGap), 'RVNL cannot fill its own independent-director seats'],
    ], source: 'RVNL AR FY26; Q4FY26 and Q1FY27 calls' } },
    { callout: `**Our reading:** dependence on the Ministry was RVNL's strength while the Ministry handed it work. It is now a mixed blessing: the nominated book (about ₹${n0(OB.nomination)} cr) still gives two to three years of fee-earning revenue and a customer that always pays in the end, but RVNL has no contract that obliges the Ministry to keep nominating, and the nominated book is not growing. Management's own plan is a 50:50 split between railway management work and bid work in two to three years.` },
  ],
};

const jvs = {
  id: 'jvs', nav: 'Joint ventures & SPVs', kicker: 'Investments', title: `Joint ventures: ₹${n0(J.total)} cr invested, mostly in port railway lines, earning 3.6% on book`,
  blocks: [
    { p: `About a quarter of RVNL's net worth is invested in project companies. Most own railway lines to ports and earn a share of the freight carried on them. They are accounted for by the equity method: RVNL's share of their profit (₹${n0(J.shareOfProfit)} cr in FY26, ₹${n0(FY26.jvSharePrev)} cr in FY25) is inside the profit we forecast, and they paid RVNL ₹${n0(FY26.dividendFromJvs)} cr of dividends. RVNL put a further ₹${n0(FY26.cashflow.jvInvestment)} cr into joint ventures in FY26.` },
    { exhibit: { type: 'table', title: 'Investments in joint ventures and associates at 31-Mar-2026 (₹ crore, equity method)', head: ['Company', 'Carrying value', 'What it is'], wide: [2], rows: [
      ...J.rows.map(r => [r[0], n0(r[1]), rup(r[2])]),
      { hl: true, cells: ['**Total**', `**${n0(J.total)}**`, `₹${n1(J.total / shares)} a share at book; share of profit ₹${n0(J.shareOfProfit)} cr`] },
    ], source: 'RVNL AR FY26, note 7 (consolidated)' } },
    { callout: `**Two things to watch.** (1) **Krishnapatnam:** ${rup(J.krcl)}. (2) **Kinet Railway Solutions**, the Vande Bharat associate: ${rup(PR.vandeBharat)}. **How we value them:** PL Capital adds the joint ventures at book (₹12.6 a share) to a multiple of core earnings. We do not add them separately, because their profit is already in the EPS we apply the multiple to; adding book value on top would count them twice.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'Moat: the advantage was nomination by the owner, and it is being run down',
  blocks: [
    { exhibit: { type: 'table', title: 'Sources of advantage', head: ['Source', 'Strength', 'Evidence', 'So what'], wide: [2, 3], rows: D.moat.map(r => r.map(rup)), source: 'RVNL AR FY26; Q4FY26 and Q1FY27 calls; GAM Research' } },
    { callout: '**Verdict:** RVNL has a privileged relationship, not a cost advantage. In open tenders it competes on price with contractors that own equipment and employ their own engineers, while RVNL sub-contracts. The balance sheet and the track record get it onto bid lists; they do not earn it a better margin once there. We rate the competitive position RED on direction: the protected part of the business shrinks each year.' },
  ],
};

module.exports = { orders, segments, customer, jvs, moat };

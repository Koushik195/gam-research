// IRCON report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./IRCON.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, AS, n0, n1, price, OWN, MULT, ALT, altTp, epsSep, rating, ratingAt, buyBelow, sellAbove, b, medTp, Q1, FY26, sepNow, trailPe, peerPeMed, peerPeMin, peerPeMax, mcap, netOther, D, BL, mv } = X;
const peMult = MULT.base, tx = 1 - AS.taxRate[1] / 100, B = FY26.balance, SAL = FY26.standalone;
const eps1pp = y => BL[y].contract * 0.01 * tx / F.shares, eps1ppSep = (eps1pp('FY28E') + eps1pp('FY29E')) / 2;
const eps100 = 100 * tx / F.shares; // Rs100 cr of pre-tax income in EPS
const stake51 = (D.ownership.categoriesPct.promoter - 51) / 100 * mcap;
const evV = Math.round(mv('ev').value);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a respected railway builder whose earnings have halved, priced as if they had not',
  blocks: [
    { callout: `**What you are buying:** the Ministry of Railways' oldest construction company: fifty years of credentials, ₹${n0(Q1.orderBook)} cr of orders, a parent with no debt and about ₹${n0(B.ownCashStandaloneMgmt)} cr of its own cash, a dividend set by government rule, and no loss year in our data. Also: a parent margin of ${n1(SAL.coreEbitda / SAL.revenue * 100)}% on work it now has to win in tenders, an order book down 47% from FY22, ₹${n0(B.borrowings)} cr of project debt in subsidiaries that lost money in FY26, a profitable toll joint venture that has ended, consolidated EPS down from ₹${A.eps[b - 2].toFixed(2)} (FY24) to ₹{{F.eps.0|n2}} (FY27E), and a board with five independent-director seats empty.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(trailPe)}x the last four quarters' earnings, ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x our FY28E EPS, and ${n1(price / F.bvps[0])}x Mar-27E book value, for a return on equity of {{F.roe.0|pct}}. Other railway PSUs trade at ${n1(peerPeMin)}-${n1(peerPeMax)}x trailing earnings, with higher returns. The stock has fallen 65% from its July 2024 peak; earnings have fallen about as far. Our target of {{dcf.tp|inr}} is ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}; the value we would underwrite is ₹${n0(altTp.noTrough)}-${n0(evV)}.` },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Bids won below cost estimates; the parent margin falls below 4%', 'Medium', `Each 1pp of parent margin is ~₹${n1(eps1ppSep)} of Sep-28E EPS (${Math.round(eps1ppSep / epsSep.base * 100)}%). Our bear case gives {{scen.bear.tp|inr}}`],
      ['Order inflow stays near FY26\'s ~₹5,000 cr of new orders', 'Medium-High', `The book fell by ₹${n0(FY26.orderBook.total - Q1.orderBook)} cr in Q1FY27; revenue would shrink from FY28`],
      ['Concessions lose more: traffic on the toll roads, solar tariffs, coal-railway volumes', 'Medium', `Subsidiaries lost ₹${n0(-FY26.subsidiaries.sumPat)} cr after tax in FY26; parent guarantees ₹${n0(B.corporateGuarantee)} cr. Each ₹100 cr of pre-tax loss is ~₹${n1(eps100)} of EPS`],
      ['Ircon-Soma or IRSDC wind-up below carrying value', 'Low-Medium', `Ircon's share of Ircon-Soma's net worth ₹${n1(X.C.jvs.rows[0][1])} cr at Mar-26 (₹108 cr in PL's later figure); a write-down would be one-off`],
      ['The government sells more shares, or a merger on terms poor for minorities', 'Medium', `It holds 65.17%; selling down to 51% would be about ₹${n0(Math.round(stake51 / 100) * 100)} cr of stock (our arithmetic). Merger reports unconfirmed`],
      ['Governance: decisions without independent oversight', 'Medium', 'Audit committee without quorum through FY26; five vacant independent seats'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would prove us wrong', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Order inflow of ₹15,000 cr a year or more, at margins near Q1FY27\'s 5.3%', 'Low-Medium', 'Order announcements; the bid book; PL Capital assumes ₹16,000 cr in FY28E. Our bull case gives {{scen.bull.tp|inr}}'],
      ['The concessions turn profitable sooner: solar at full capacity, coal lines at volume', 'Medium', 'Subsidiaries\' and joint ventures\' results each half-year'],
      ['Joint-venture profit of ₹70-80 cr a year, as management guided', 'Low', `About −₹13 cr in Q1FY27 on our arithmetic; our FY27E is −₹40 cr`],
      ['The market keeps paying the multiples of 2023-26', 'Possible', `It pays ${n1(sepNow)}x our Sep-28E EPS today. On the post-2023 window alone the target would be ₹${n0(altTp.post)} (${ratingAt(altTp.post)}); we explain in the valuation chapter why we do not underwrite it`],
      ['A merger with Rail Vikas Nigam at a ratio set on market prices', 'Unknown', 'Nothing announced; RVNL\'s chairman holds additional charge of Ircon from 1-Jul-2026'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating would change at:** HOLD below ~₹${n0(sellAbove)} and BUY below ~₹${n0(buyBelow)} on today's numbers. The street's median target is ₹${n0(medTp)} (PL Capital Hold ₹136, Aug-2026; IDBI Capital Sell ₹141, Nov-2025).`,
      `**The target is one reading of an unstable history, and we say so.** The forward P/E has two regimes (about 5x, then 20-50x) and the trough rule removes the highest dates; the rule's ${n1(OWN.med)}x median sits at the edge of the old regime. Read the target as ₹${n0(V.tp)}-${n0(altTp.post)}: the post-2023 window gives ₹${n0(altTp.post)}, keeping FY27 gives ₹${n0(altTp.noTrough)}, EV/EBITDA ₹${n0(evV)}. We would underwrite about ₹${n0(altTp.noTrough)}-${n0(evV)}; every reading but the post-2023 window, the peers' multiples and PL's book-value method is a SELL.`,
      `**Biggest swing factors:** the parent's margin (1pp = ~₹${n1(eps1ppSep)} of EPS), the concessions' losses and interest (₹100 cr = ~₹${n1(eps100)} of EPS) and the multiple (one turn = ₹${n1(epsSep.base)} a share).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Order book, FY22 / Jun-26', v: `₹43,758 / ₹${n0(Q1.orderBook)} cr`, d: `bid work ${Q1.bookByMode.bidPct}%; win rate 6-10% by value` },
      { k: 'Parent core margin, FY20 / FY26', v: '9.2% / 4.2%', d: `Q1FY27 ${Q1.standalone.margin}%; we model 4.3-4.5%` },
      { k: 'EPS, FY24 / FY26 / FY27E', v: `₹${A.eps[b - 2].toFixed(2)} / ₹${A.eps[b].toFixed(2)} / ₹{{F.eps.0|n2}}`, d: `other income less finance costs ₹${n0(A.otherIncome[b] - A.interest[b])} cr (FY26) to ₹${n0(netOther[0])} cr (FY27E)` },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(sepNow)}x`, d: `railway PSUs: ${n1(peerPeMed)}x trailing` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: `range ₹${n0(V.tp)}-${n0(altTp.post)} · bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}` },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Nomination / cost-plus', 'The Ministry of Railways assigns a project to its own company without a tender and pays its cost plus a fee.'],
      ['Competitive bidding', 'A client invites tenders and the lowest qualified bidder wins at a fixed price; the bidder bears cost overruns.'],
      ['EPC', 'Engineering, procurement and construction: a contract to design and build a project for a client.'],
      ['Hybrid annuity (HAM)', 'A road contract in which the National Highways Authority pays part of the cost during construction and the rest, with interest, in instalments after completion; the builder owns the road company until then.'],
      ['BOT toll', 'Build-operate-transfer: the builder finances the road and collects tolls for a fixed period, then hands it back.'],
      ['SPV / subsidiary / joint venture', 'A company set up for one project. Subsidiaries are consolidated line by line; joint ventures are counted only as a share of their profit.'],
      ['Clients\' funds / project funds', 'Money held in Ircon\'s bank accounts that belongs to clients, or is set aside to pay sub-contractors and suppliers; not the shareholders\' cash.'],
      ['Corporate guarantee / sponsor support', 'Promises by the parent to pay a subsidiary\'s lenders if the subsidiary cannot.'],
      ['OCD', 'Optionally convertible debenture: a loan the holder may convert into shares.'],
      ['Order book / order inflow', 'Value of orders not yet executed; value of new orders won in a period (inflow here includes scope and cost revisions).'],
      ['PSU / Navratna', 'Public-sector undertaking: a government-controlled company. Navratna is a status that gives its board more freedom to invest.'],
      ['OFS', 'Offer for sale: a shareholder (here the government) sells existing shares through the stock exchange.'],
      ['Trough year', 'A forward year whose EPS is a loss or below half the best of the three years before it; house rule leaves such dates out of the multiple history.'],
      ['Sector move', 'How far the peer group\'s P/E today stands from each peer\'s own five-year median; we apply the median move to Ircon\'s own multiple.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['P/E, EV/EBITDA, DCF', `Price ÷ EPS; enterprise value (market value plus net debt) ÷ EBITDA; discounted cash flow (here at ${n1(V.ke)}%).`],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY23': '+40%: nominated railway projects at full execution.',
  'pat@FY24': 'Peak: EPS ₹9.88; the stock re-rated in this year.',
  'sales@FY25': '−14%: large projects finishing; new work tendered.',
  'sales@FY26': '−16%: order book ₹20,347 cr at the start of the year.',
  'interest@FY26': '₹352 cr: road and solar project loans.',
  'otherIncome@FY26': 'Includes ₹111 cr from Ircon-Soma (ended May-2026) and ₹116 cr of exchange gains.',
  'cfo@FY25': '−₹1,110 cr: annuity receivables and other assets built up.',
  'pat@Q1FY27': '−44%: joint-venture loss, interest, depreciation.',
  'sales@FY27E': 'GAM: +3.9% (management: similar to FY26).',
  'otherIncome@FY27E': 'GAM: no Ircon-Soma, no exchange gains.',
  'pat@FY27E': 'GAM: −38%; Q1FY27 run-rate.',
};

module.exports = { risks, glossary, statementNotes };

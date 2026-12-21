// RITES report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./RITES.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, AS, BL, n0, n1, price, OWNPOST, MULT, ALT, altTp, epsSep, rating, buyBelow, sellAbove, b, medTp, Q1, FY26, sepNow, trailPe, peerPeMed, peerPeMin, peerPeMax, mcap, D, shares } = X;
const peMult = MULT.base, tx = 1 - AS.taxRate[1] / 100, B = FY26.balance;
const eps1pp = y => F.sales[y] * 0.01 * tx / shares, eps1ppSep = (eps1pp(1) + eps1pp(2)) / 2;
const epsCons = (BL.FY28E.consultancy + BL.FY29E.consultancy) / 2 * 0.01 * tx / shares; // 1pp of consultancy margin, Sep-28E
const eps100 = 100 * tx / shares; // Rs100 cr of pre-tax income in EPS
const expSep = (BL.FY28E.exports + BL.FY29E.exports) / 2 * 0.13 * tx / shares; // Sep-28E EPS from exports at 13%
const stake51 = (D.ownership.categoriesPct.promoter - 51) / 100 * mcap;
const yieldNow = F.dps[0] / price * 100;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a sound, cash-generous consultant whose earnings have stopped growing, at a fair price',
  blocks: [
    { callout: `**What you are buying:** fifty years of standing with India's transport clients, a record ₹${n0(Q1.orderBook)} cr order book, no debt, ₹${n0(B.ownCash)} cr of its own cash, a return on equity of ${n1(A.roe[b])}% and a payout above 90%. Also: a consultancy margin that has fallen ten points since FY23 as nominated work is tendered, growth that comes mostly from exports and turnkey at a fraction of that margin, a pay revision on the way, and EPS that we expect to stay below FY23's ₹11.28 to FY29E.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(trailPe)}x the last four quarters' earnings, ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x our FY28E EPS, with a dividend yield of about ${n1(yieldNow)}% on our FY27E dividend. Railway PSUs trade at ${n1(peerPeMin)}-${n1(peerPeMax)}x trailing earnings. The stock is 47% below its March 2024 peak. Our target of {{dcf.tp|inr}} is ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}: the price is about right for the earnings we forecast.` },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Consultancy margin falls further (competition, pay revision, travel cost)', 'Medium', `Each 1pp of consultancy margin is ~₹${n2(epsCons)} of Sep-28E EPS, ₹${n0(Math.round(epsCons * peMult))} a share at ${peMult}x. Our bear case gives {{scen.bear.tp|inr}}`],
      ['Export deliveries slip again, or no new export orders for FY29', 'Medium', `Exports at 13% are ~₹${n2(expSep)} of Sep-28E EPS; the first Bangladesh rake already slipped a quarter`],
      ['More of the book turns into turnkey work at 1.5-2%', 'Medium-High', 'Turnkey is already half the book; it adds revenue and working capital, not profit'],
      ['Interest on client balances falls', 'Low-Medium', `Interest income was ₹${n0(FY26.otherIncomeBreakup.interestTotal)} cr in FY26; each ₹100 cr of pre-tax income is ~₹${n1(eps100)} of EPS`],
      ['The government sells more shares', 'Medium', `It holds 72.20%; selling down to 51% would be about ₹${n0(Math.round(stake51 / 100) * 100)} cr of stock (our arithmetic)`],
      ['Sector re-rating continues downward', 'Medium', `Container Corporation and RailTel trade 26-27% below their five-year medians; without RVNL in the set our target would be ₹${n0(altTp.noRvnl)}`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would prove us wrong', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['EBITDA margin holds at 22% while exports and turnkey grow, as the brokers assume', 'Low-Medium', 'Quarterly segment margins (Q2FY27 due by mid-November 2026). Our bull case gives {{scen.bull.tp|inr}}'],
      ['The consultancy order book grows again', 'Medium', `₹${n0(Q1.bookBySegment.consultancy)} cr at June 2026, against ₹2,903 cr a year earlier`],
      ['A steady flow of export orders (one a quarter)', 'Low-Medium', 'Order announcements from Africa and South Asia; our FY29E export revenue needs them'],
      ['The market pays the multiples of 2024 again', 'Possible', `It pays ${n1(sepNow)}x our Sep-28E EPS today; the post-2023 window (${n1(OWNPOST.med)}x) would give ₹${n0(altTp.post)}-${n0(altTp.postFive)}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating would change at:** HOLD up to ~₹${n0(sellAbove)} and BUY below ~₹${n0(buyBelow)} on today's numbers. The street's median target is ₹${n0(medTp)}; all three brokers say Buy.`,
      `**The target is one reading of a history with a break, and we say so.** RITES's forward P/E was about 14x before mid-2023 and about 30x after. The rule's ${peMult}x sits close to today's ${n1(X.fwdNow)}x; sampling moves the target between ₹${n0(altTp.gridLo)} and ₹${n0(altTp.gridHi)}, the post-2023 window gives ₹${n0(altTp.post)}, and the windows since the peak give ₹${n0(altTp.w26)}-${n0(altTp.r12)}.`,
      `**Biggest swing factors:** the consultancy margin (1pp = ~₹${n2(epsCons)} of EPS), exports (₹${n2(expSep)} of EPS in Sep-28E), the company margin (1pp of revenue = ~₹${n2(eps1ppSep)}) and the multiple (one turn = ₹${n0(epsSep.base)} a share).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Nominated share of the order book', v: `${Q1.nominationPct}% at Jun-26`, d: '47% a year earlier; 70% of new orders won in competition' },
      { k: 'Consultancy margin, FY23 / FY26', v: '49.5% / 39.5%', d: 'Q1FY27 standalone 31.4%' },
      { k: 'EPS, FY23 / FY26 / FY29E', v: `₹${A.eps[b - 3].toFixed(2)} / ₹${A.eps[b].toFixed(2)} / ₹{{F.eps.2|n2}}`, d: 'Growth goes to low-margin lines' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(sepNow)}x`, d: `railway PSUs: ${n1(peerPeMed)}x trailing` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};
function n2(v) { return (Math.round(v * 100) / 100).toFixed(2); }

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Nomination', 'A government body gives work to a public-sector company without a tender, at an agreed fee.'],
      ['Competitive bidding', 'A client invites tenders and picks the lowest qualified bid; the winner carries the price risk.'],
      ['Quality assurance / inspection', 'Checking materials and equipment (rails, wheels, cables, coaches) at the supplier\'s works before a buyer such as Indian Railways accepts them; paid as an inspection fee.'],
      ['Turnkey project', 'RITES builds the whole project for the client and books the full project cost as revenue, earning a small margin on top.'],
      ['Wet lease', 'Leasing a locomotive with crew, fuel arrangements or maintenance included, rather than the machine alone.'],
      ['Rake', 'A set of coaches that runs as one train (here 20 coaches).'],
      ['REMC', 'REMC Ltd, 51% owned by RITES and 49% by the Ministry of Railways; buys electricity for Indian Railways and advises on renewable energy.'],
      ['Clients\' fund', 'Money clients have deposited with RITES for their projects; held in RITES\'s bank accounts but owed back to them.'],
      ['Minority (non-controlling) interest', 'The share of a subsidiary\'s profit that belongs to its other owners (here the Ministry\'s 49% of REMC).'],
      ['PSU / Navratna', 'Public-sector undertaking: a government-controlled company. Navratna is a status that gives its board more freedom to invest.'],
      ['Order book / order inflow', 'Value of orders not yet executed; value of new orders won in a period.'],
      ['Unbilled revenue', 'Work done and counted as revenue but not yet billed to the client.'],
      ['OFS', 'Offer for sale: a shareholder (here the government) sells existing shares through the stock exchange.'],
      ['Sector move', 'How far the peer group\'s P/E today stands from each peer\'s own five-year median; we apply the median move to RITES\'s own multiple.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['P/E, EV/EBITDA, DCF', `Price ÷ EPS; enterprise value (market value less owned cash and investments) ÷ EBITDA; discounted cash flow (here at ${n1(V.ke)}%).`],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY20': 'Exports ₹550 cr; revenue +21%.',
  'sales@FY21': '−23%: Covid year; exports ₹104 cr.',
  'sales@FY22': 'Record exports of ₹966 cr.',
  'pat@FY23': 'Peak: EPS ₹11.28.',
  'ebitdaMargin@FY24': 'Inspection work tendered from 2023-24.',
  'sales@FY25': '−10%: exports ₹11 cr; inspection fees ₹269 cr.',
  'pat@FY25': 'EPS ₹8.01, 29% below FY23.',
  'sales@FY26': '+10%: ten locomotives to Mozambique.',
  'cfo@FY26': '₹327 cr: receivables up ₹198 cr.',
  'opm@Q4FY25': '30.9%: the last strong consultancy quarter (46% segment margin).',
  'sales@Q4FY26': '₹768 cr: export deliveries (₹190 cr standalone).',
  'sales@Q1FY27': '+8.6%; exports moved to Q2.',
  'sales@FY28E': 'GAM: Bangladesh coaches and locomotive exports.',
  'ebitdaMargin@FY28E': 'GAM: mix shift to exports and turnkey; pay revision.',
};

module.exports = { risks, glossary, statementNotes };

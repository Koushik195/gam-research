// CMPDI report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./CMPDI.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, AS, BL, n0, n1, n2, price, MULT, altTp, epsSep, rating, buyBelow, sellAbove, b, medTp, HD, FY26, sepNow, trailPe, fwdNow, PEW, D, shares, mcap, TRE0, mv, Q1 } = X;
const peMult = MULT.base, tx = 1 - AS.taxRate[1] / 100, B = FY26.balance;
const eps1pp = y => F.sales[y] * 0.01 * tx / shares, eps1ppSep = (eps1pp(1) + eps1pp(2)) / 2;
const exSep = (BL.FY28E.ex + BL.FY29E.ex) / 2 * 0.01 * tx / shares; // 1pp of exploration margin, Sep-28E
const exGrow = (BL.FY28E.ex + BL.FY29E.ex) / 2 * 0.05 * 0.15 * tx / shares; // 5% less exploration revenue at ~15%
const stake75 = (D.ownership.jun26.promoter - 75) / 100 * mcap;
const yieldNow = F.dps[0] / price * 100;
const dcfV = Math.round(mv('dcf').value);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a debt-free, cash-rich in-house institute with one main client, at a price that already counts most of the growth',
  blocks: [
    { callout: `**What you are buying:** Coal India's own planning, drilling and environment institute, with no debt, ₹${n0(TRE0)} cr of treasury net of government funds, a return on equity of ${n1(A.roe[b])}% in FY26 and a payout near half. Also: about two-thirds of revenue from the Coal India group and almost all of it from government bodies, a client whose output fell in FY26 and again in April-August 2026, a high-margin geomatics and environment business beside a low-margin drilling business, and a board that had no independent directors through FY26.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(trailPe)}x the last four quarters' earnings, ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x our FY28E EPS, with a dividend yield of about ${n1(yieldNow)}% on our FY27E dividend. The stock has traded for six months, at ${n1(PEW.min)}-${n1(PEW.max)}x one-year-forward earnings (median ${n1(PEW.med)}x). Our target of {{dcf.tp|inr}} is ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}. Our DCF gives only ₹${n0(dcfV)}: the multiple assumes the market keeps paying for growth that slows after FY29E.` },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Coal India cuts exploration and planning spend as its output falls', 'Medium', `5% less exploration revenue at ~15% is ~₹${n2(exGrow)} of Sep-28E EPS; our bear case gives {{scen.bear.tp|inr}}`],
      ['Exploration margin falls further as more drilling is outsourced', 'Medium', `Each 1pp of exploration margin is ~₹${n2(exSep)} of Sep-28E EPS, ₹${n0(Math.round(exSep * peMult))} a share at ${peMult}x`],
      ['Another pay revision or arrears (the FY26 order cost ₹90.13 cr)', 'Medium', `Each 1pp of company margin is ~₹${n2(eps1ppSep)} of Sep-28E EPS`],
      ['Central-sector-scheme funding for exploration is cut', 'Low-Medium', 'CSS work is 35-37% of revenue; it is approved scheme by scheme'],
      ['Coal India sells shares to meet the 25% public-holding rule', 'High (timing unknown)', `It holds ${n1(D.ownership.jun26.promoter)}%; selling to 75% would be about ₹${n0(Math.round(stake75 / 100) * 100)} cr of stock at today's price (our arithmetic)`],
      ['Government consultants de-rate further', 'Medium', `On the miners' move instead of the consultants' our target would be ₹${n0(altTp.mining)}`],
      ['Receivables from Coal India stretch again', 'Low-Medium', `Coal India owed ₹${n0(Q1.debtors.cil)} cr at June 2026 (₹${n0(B.debtors.cil)} cr in March); ₹${n0(Q1.debtors.over6m)} cr of all debtors were over six months old`],
    ], source: 'GAM Research; company filings' } },
    { exhibit: { type: 'table', title: 'What would prove us wrong', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Revenue keeps growing at Q1FY27\'s 17.6% while margins hold', 'Low-Medium', 'Q2FY27 results (due by mid-November 2026). Our bull case gives {{scen.bull.tp|inr}}'],
      ['Work outside Coal India grows faster (critical minerals, other miners, states)', 'Medium', 'Non-Coal India share of revenue, 33% in 9MFY26 against 17% in FY23'],
      ['The market pays the stock\'s July highs again', 'Possible', `It pays ${n1(sepNow)}x our Sep-28E EPS today; HDFC Securities' 23.75x on our EPS gives ₹${n0(altTp.street)}`],
      ['Coal India\'s output recovers to the 815 MT aim', 'Low-Medium', 'Monthly coal production; drilling metres against the 12.0 lakh m target'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating would change at:** HOLD up to ~₹${n0(sellAbove)} and BUY below ~₹${n0(buyBelow)} on today's numbers. The only fundamental broker target we found is HDFC Securities' ₹${n0(HD.tp)} (Buy); with one note, the street median of ₹${n0(medTp)} is not a consensus.`,
      `**The target rests on six months of trading, and we say so.** The stock's own forward P/E since 1-April has a median of ${n1(PEW.med)}x (today ${n1(fwdNow)}x). Changing the window, the peer set or the percentile moves the target between ₹${n0(Math.min(...Object.values(altTp)))} and ₹${n0(Math.max(...Object.values(altTp)))}.`,
      `**Biggest swing factors:** Coal India's spending, the exploration margin (1pp = ~₹${n2(exSep)} of EPS), the company margin (1pp of revenue = ~₹${n2(eps1ppSep)}) and the multiple (one turn = ₹${n0(epsSep.base)} a share).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Coal India group share of revenue', v: '66% in 9MFY26', d: '82.7% in FY23; government bodies 96-99%' },
      { k: 'Segment margin, exploration / environment', v: '15.5% / 67%', d: 'our FY27E; geomatics 76%' },
      { k: 'EPS, FY26 / FY27E / FY29E', v: `₹${A.eps[b].toFixed(2)} / ₹{{F.eps.0|n2}} / ₹{{F.eps.2|n2}}`, d: 'FY26 ₹9.53 before pay arrears' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(sepNow)}x`, d: `own forward median ${n1(PEW.med)}x since April` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Nomination', 'A government body gives work to a public-sector company without a tender, at an agreed fee. Most of CMPDI\'s Coal India work comes this way.'],
      ['Central sector scheme (CSS)', 'Exploration paid for by the Ministry of Coal from the Union budget, rather than by a coal company; CMPDI carries it out and bills the ministry.'],
      ['NMET', 'National Mineral Exploration Trust: a fund from mining royalties that pays for exploration of non-coal minerals.'],
      ['Geological report', 'The document that sets out how much coal a block holds and of what quality; it is needed before a mine can be planned or auctioned.'],
      ['Departmental / outsourced drilling', 'Drilling with CMPDI\'s own rigs and crews, or by contractors CMPDI hires and supervises; outsourced work is billed at cost plus a margin.'],
      ['Project report / mine plan', 'The engineering design of a mine: layout, equipment, cost and output. Coal mines need an approved one before they open or expand.'],
      ['Geomatics', 'Surveying by satellite, drone and aircraft: land-use maps, volume checks of coal stocks, subsidence monitoring.'],
      ['EIA / EMP', 'Environment impact assessment and environment management plan, needed for mining approvals.'],
      ['Mine closure', 'The plan and work to make a worked-out mine safe and restore the land; a deposit is set aside for it.'],
      ['Minimum public shareholding', 'The rule that at least 25% of a listed company\'s shares be held by the public; CMPDI\'s public holding is 15% after the IPO.'],
      ['Offer for sale (OFS)', 'A shareholder (here Coal India) sells existing shares; the company receives no money.'],
      ['Forward P/E', 'Price ÷ the EPS of the next twelve months (our forecasts), measured on each trading day.'],
      ['Sector move', 'How far the peer group\'s P/E today stands from where it stood at the start of the window; we apply the median move to CMPDI\'s own multiple.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['P/E, EV/EBITDA, DCF', `Price ÷ EPS; enterprise value (market value less owned cash and investments) ÷ EBITDA; discounted cash flow (here at ${n1(V.ke)}%).`],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY22': 'Revenue −19%.',
  'ebitdaMargin@FY24': 'Peak margin, about 42%.',
  'sales@FY25': 'Exploration +45%: more outsourced drilling.',
  'pat@FY26': 'After ₹90.13 cr of pay-revision arrears; EPS ₹9.53 before them.',
  'opm@Q4FY26': 'Arrears booked in the quarter.',
  'pat@Q4FY26': '−32%: pay-revision arrears.',
  'sales@Q1FY27': '+17.6%: planning +26%, environment +24%.',
  'pat@Q1FY27': '+53.9% on a low base.',
  'sales@FY27E': 'GAM: drilling target 12.0 lakh m (+4.3%).',
  'ebitdaMargin@FY28E': 'GAM: mix shift to drilling.',
};

module.exports = { risks, glossary, statementNotes };

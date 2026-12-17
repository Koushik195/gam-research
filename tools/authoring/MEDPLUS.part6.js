// MedPlus report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./MEDPLUS.ctx');
const { ruleText } = require('../../src/ratings');
const { C, D, F, AS, n0, n1, pc1, price, evMULT, MULT, ALT, EVS, EVB, EV12, rating, buyBelow, sellAbove, medTp, tpEv, tpPe, ebSep, ndSep, shares, sa, Q1, HIST, PLAN, BS, secEv, kn, ar, opEbitdaF } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const perTurn = Math.round(ebSep / shares), perMargin = Math.round(evMULT.base * F.sales[1] * 0.001 / shares * 10) / 10; // Rs per share per 1x; per 10bp of margin
const up = t => `${t >= price ? '+' : '−'}${Math.abs(Math.round((t / price - 1) * 100))}%`;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good store model at a de-rated price, with a margin question and a promoter-debt question still open; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** India's second-largest pharmacy chain, ${n0(Q1.stores)} stores, revenue up ${n1(X.CAGR.MEDPLUS)}% a year since FY23, net profit up from ₹${n0(sa('FY24').pat)} cr (FY24) to ₹${n0(sa('FY26').pat)} cr (FY26) on own labels. Q1FY27 broke the run: gross margin −${n1(Q1.grossMarginQ4FY26 - Q1.grossMarginPct)} points on the quarter, net profit −22% y/y, and the share price fell to a 52-week low. At ₹${n0(price)} the stock is on ${n1(X.evSepNow)}x Sep-28E EBITDA (leases as debt) against a ${n1(EVS.med)}x median since April 2022. Our rule gives ${evMULT.base}x and {{dcf.tp|inr}}: **${rating}**.` },
    { exhibit: { type: 'table', title: 'What would change our view', head: ['Factor', 'Our base case', 'What would make us more positive', 'What would make us more negative'], wide: [1, 2, 3], rows: [
      ['Own-label share', `Rebuilds slowly from ${Q1.privateLabelPct}%; EBITDA margin ${F.ebitdaMargin.map(n1).join('% / ')}% for FY27-29E (FY26: ${n1(sa('FY26').marginPct)}%)`, 'Back above 22% within a year with older-store growth still near 10%', 'Stuck near 20%, or regained only by slower sales'],
      ['Wages', 'One more quarter of step-up, then growth in line with sales', 'Discount cut and fee rise offset the full cost by Q3FY27', 'More states follow Karnataka and Telangana'],
      ['Store openings', '~800 net in FY27, half franchised; capex incl. new leases ₹580 cr', 'Franchise closures stay low; new-store losses shrink', 'Closures like Q1FY27\'s 52 persist; cash stores lose more for longer'],
      ['Capital allocation', 'No spending on the food-park and wellness projects; no dividend', 'The projects are formally withdrawn; a payout policy', 'The projects return, in the company or through related entities'],
      ['Promoters\' debt', 'Unchanged at ~₹1,150 cr; no forced sale', 'A dated plan to reduce it', 'A lender sells pledged shares, or the debt rises'],
      ['Multiple', `${evMULT.base}x Sep-28E EBITDA (own median × peers' ${pc1(secEv)} move)`, `Peers re-rate: with no peer move the same rule gives ${evMULT.bull}x`, `Peers fall further, or the market stays at the post-2024 range (${ALT.evPost}x after the move)`],
    ], source: 'GAM Research' } },
    { h: 'How the rating would differ on other reasonable choices' },
    { exhibit: { type: 'table', title: 'One rule, different inputs (₹ per share)', head: ['Choice', 'Multiple', 'Value', 'vs price', 'Rating it implies'], wide: [0], rows: [
      { hl: true, cells: ['**House rule: median since 1-Apr-2022 × peers\' move (used)**', `**${evMULT.base}x**`, '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}}', `**${rating}**`] },
      ...[['Own median since Apr-2024 (after the de-rating) × peers\' move over that window', ALT.evPost], ['Last 12 months × peers\' move over that window', ALT.ev12], ['Peer set without Bata (the largest faller)', ALT.evExBata], ['Peer move including Apollo Hospitals (sensitivity; mostly hospitals)', ALT.evApollo], ['Own median with no peer move (our bull multiple)', ALT.evNoMove]].map(([l, m]) => [l, `${m}x`, `₹${n0(tpEv(m))}`, up(tpEv(m)), require('../../src/ratings').ratingFor((tpEv(m) / price - 1) * 100)]),
      ['P/E cross-check: own forward P/E median × peers\' P/E move', `${MULT.base}x`, `₹${n0(tpPe(MULT.base))}`, up(tpPe(MULT.base)), require('../../src/ratings').ratingFor((tpPe(MULT.base) / price - 1) * 100)],
      ['Street median (three notes dated 22 to 28-Jul-2026)', '15-17x', `₹${n0(medTp)}`, up(medTp), 'All three: Buy'],
    ], source: 'GAM Research (MEDPLUS.ctx.js); Keynote Capitals (28-Jul-2026); Arete Securities (24-Jul-2026); Nomura via Business Today (22-Jul-2026)' } },
    { bullets: [
      `**Why we are below the street.** Keynote uses ${kn.multiple} FY27E EBITDA and Arete 15x; both sit close to MedPlus's own range since April 2024 (${n1(EVB.p25)}-${n1(EVB.p75)}x). Our rule also asks what has happened to other retailers: the five peers trade a median ${pc1(secEv).replace('−', '')} below their own medians over the same window, and applying that takes ${n1(EVS.med)}x to ${evMULT.base}x. If retail multiples recover, our multiple rises with them; that is the bull case (${evMULT.bull}x, {{scen.bull.tp|inr}}).`,
      `**Sensitivity.** Each 1x on the multiple is worth ~₹${perTurn} a share; each 10 bp of FY28E EBITDA margin ~₹${n1(perMargin)}. We would rate the shares BUY below ~₹${n0(buyBelow)} and SELL above ~₹${n0(sellAbove)} on today's target.`,
      `**The DCF is far lower ({{dcf.blend.methods.2.value|inr}}).** It counts every new store lease as capital spending and gives no credit for the working capital a maturing store releases; for a chain still adding 15% to its store count each year it mainly shows that today's free cash flow after leases is thin (₹${n0(X.fcfAfterLeases('FY26'))} cr in FY26). We show it as a floor, not a target.`,
      `**Governance is RED and we mean it.** Promoters' debt of ~₹1,150 cr, a board that approved ₹155 cr of unrelated projects and reversed in a day, and a wrongly uploaded board file are three separate lapses in one quarter. None is alleged to be unlawful. Together they are a reason to demand a lower multiple than the past, which the rule happens to deliver.`,
    ] },
    { callout: `**Bottom line:** ${rating} with a target of {{dcf.tp|inr}} ({{dcf.upside|chg}}). The stores work and the price has fallen a long way, but our forecast already assumes a partial margin recovery and the multiple the rule allows is no higher than today's. We would turn positive on evidence that own-label share is rebuilding without hurting sales (two quarters), or on a price below ~₹${n0(buyBelow)}. ${ruleText}` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Glossary', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], wide: [1], rows: [
      ['Own label (private label)', 'Products made for MedPlus by contract manufacturers and sold under its own names, at a lower price than brands but a higher margin to MedPlus.'],
      ['Cluster model', 'Opening many stores close together around a shared warehouse before entering the next area.'],
      ['Operating EBITDA (company term)', 'Profit before interest, tax and depreciation, after deducting store rent and before other income: the cash operating profit.'],
      ['Reported EBITDA / Ind AS 116', 'The accounting rule puts leased stores on the balance sheet; rent is shown as depreciation and interest, so reported EBITDA is higher than cash operating profit by the rent.'],
      ['Lease liabilities', 'The present value of future rents on leased stores; we count it as debt.'],
      ['Stores older than 12 months', 'The company\'s "mature" group, for which it reports growth, margin and return on capital separately.'],
      ['Franchise store (FOFO)', 'A store owned and run by a franchisee under the MedPlus name; MedPlus sells it stock and earns a wholesale margin.'],
      ['Annual operating plan (AOP)', 'The company\'s internal budget for the year; MedPlus\'s FY27 plan became public when a board file was uploaded on 21-Jul-2026.'],
      ['Pledge', 'Shares given to a lender as security for a loan; the lender can sell them if the borrower defaults or the share price falls far enough.'],
      ['EV/EBITDA', 'Enterprise value (market value plus debt and leases, less cash) ÷ EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward figure the market will look at in September 2027.'],
      ['Peers\' move', 'How far comparable stocks trade below (or above) their own median multiple over the same window, on the valuation date.'],
      ['DCF', 'Discounted cash flow: the value today of the cash the business is expected to produce.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY22': 'IPO in Dec-2021 (₹600 cr of new shares).',
  'sales@FY23': `+${Math.round((sa('FY23').revenue / sa('FY22').revenue - 1) * 100)}%: 1,074 net new stores in the year.`,
  'pat@FY23': 'Fell despite higher sales: new stores lose money for about a year.',
  'pat@FY25': 'More than doubled: own-label share +5 points, gross margin +2.5 points, only 305 new stores.',
  'ebitdaMargin@FY26': `${n1(sa('FY26').marginPct)}% after Ind AS 116; ${HIST[4].opEbitdaPct}% after rent (company basis).`,
  'borrowings@FY26': 'Screener\'s borrowings are lease liabilities; there is no bank debt.',
  'sales@Q1FY27': '+22% y/y; older stores +15.3%; includes ₹86 cr of sales to franchisees and trade buyers.',
  'pat@Q1FY27': '−22% y/y: own-label share down to 20%, wage orders from 1-Jun-2026, stock provisions back to normal.',
  'sales@FY27E': `GAM: pharmacy +17% (internal plan ₹${n0(PLAN.revenue)} cr, +22%).`,
  'ebitdaMargin@FY27E': 'GAM: below FY26; wages for a full year and a slow own-label rebuild.',
  'interest@FY27E': 'Lease interest only; rises with new stores.',
};

module.exports = { risks, glossary, statementNotes };

// Authum report, part B-2: the story in charts, what the company owns, history.
const X = require('./AIIL.ctx');
const { C, F6, Q1, n0, n1, price, ps, pInv, pLend, pArc, pRent, pNci, pPrem, book, bps, all, now, medAll, medPre, medPost, derived, V, SC, qlab, tpAt } = X;
const wf = [pInv, pLend, pArc, pRent, pNci, pPrem].map(p => Math.round(ps(p.value))); wf.push(wf.reduce((s, v) => s + v, 0));

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'waterfall', title: `Our target: book value plus a ${derived.base}% premium`, unit: '₹ per share (base case)', x: ['Investment book', 'Credit book', 'ARC', 'Rental', 'Minorities', 'Premium', 'Value'], series: [{ name: '₹/share', values: wf }], source: 'Q1FY27 results (segment net assets, 30-Jun-2026); GAM Research' },
      { type: 'line', title: `Price to book: ${n1(1 + medAll / 100)}x median since 2021, ${n1(now.pb)}x now`, unit: 'Price ÷ book value at quarter-end (x)', x: all.map(r => qlab(r.d)), series: [{ name: 'P/B', values: all.map(r => Math.round(r.pb * 100) / 100), fmt: 'x' }], labels: 'last', lines: [{ v: Math.round((1 + derived.base / 100) * 100) / 100, text: `Base ${n1(1 + derived.base / 100)}x`, color: '#cf8f1f' }], source: 'Screener.in weekly closes; company filings; GAM Research' },
    ] },
    { pair: [
      { type: 'column', title: 'Book value per share rose more than ten-fold in five years', unit: 'Book value per share at quarter-end (₹, bonus-adjusted)', x: all.map(r => qlab(r.d)), series: [{ name: 'Book', values: all.map(r => Math.round(r.bk / X.sh)), fmt: 'num' }], labels: 'none', source: 'Company filings; GAM Research (FY22 quarters interpolated)' },
      { type: 'column', title: 'The price rose far more', unit: 'Share price at quarter-end (₹, bonus-adjusted)', x: all.map(r => qlab(r.d)), series: [{ name: 'Price', values: all.map(r => Math.round(r.px)), fmt: 'num' }], labels: 'none', source: 'Screener.in weekly closes; NSE close 30-Sep-2026' },
    ] },
    { pair: [
      { type: 'hbar', title: 'What decides the rating: which history you believe', unit: `Value under each premium to book, ₹; price ₹${n0(price)}`, x: [`${derived.bear}% (bear: before the re-rating)`, `${derived.base}% (base: median since 2021)`, `${n1(medPost)}% (since Jun-2024)`, `${derived.bull}% (today)`], series: [{ name: 'Value', values: [derived.bear, derived.base, medPost, derived.bull].map(m => tpAt({ m })), fmt: 'inr' }], labels: 'all', highlight: `${derived.base}% (base: median since 2021)`, lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'GAM Research' },
      { type: 'stacked', title: 'What one share holds, and what it costs (₹)', unit: '₹ per share', x: ['Book, 30-Jun-2026', 'Price, 30-Sep-2026'], series: [{ name: 'Investment book', values: [Math.round(ps(pInv.value)), 0], fmt: 'num' }, { name: 'Credit, ARC and rental', values: [Math.round(ps(pLend.value + pArc.value + pRent.value + pNci.value)), 0], fmt: 'num' }, { name: 'Price', values: [0, Math.round(price)], fmt: 'num' }], labels: 'none', source: 'Q1FY27 results; GAM Research' },
    ] },
    { pair: [
      { type: 'column', title: 'Income in FY26 came mostly from recoveries on the Reliance books', unit: '₹ crore, FY26 (company revenue mix)', x: ['Investment income', 'Interest', 'Recoveries and write-backs', 'Fees and other'], series: [{ name: 'FY26', values: [F6.revMix.investment, F6.revMix.interest, F6.revMix.recoveries, F6.revMix.fees + F6.revMix.misc].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Corporate presentation, May 2026 (p. 25)' },
      { type: 'hbar', title: 'Our target against the price', unit: '₹ per share', x: ['GAM bear', 'GAM base', 'GAM bull', 'Share price', 'Book value (Jun-26)'], series: [{ name: '₹/share', values: [SC.bear.tp, V.tp, SC.bull.tp, price, Math.round(bps)], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', source: 'GAM Research' },
    ] },
  ],
};

const vr = (nm, what, p, how) => [`**${nm}**`, what, n0(p.value), n0(ps(p.value)), `${n1(p.value / book * 100)}%`, how];
const business = {
  id: 'business', nav: 'What it owns', kicker: 'The business', title: 'An NBFC that is really a listed investment book, with a credit business built from the Reliance wreckage',
  blocks: [
    { p: `Authum Investment & Infrastructure is an RBI-registered NBFC, incorporated in 1982 and controlled since FY2019-20 by Mrs. Alpana Dangi and her company Mentor Capital. It reports four segments: **investments** (₹${n0(F6.investments)} cr at March 2026: ₹${n0(F6.flow)} cr of "flow" holdings, mostly listed mid and large caps, and ₹${n0(F6.strategic)} cr of strategic stakes such as 43.7% of Prataap Snacks and 46.8% of Nitco), **lending** (₹${n0(F6.loans)} cr, of which ₹${n0(F6.freshCredit)} cr is new credit and ₹${n0(F6.acquired)} cr the run-off of the books bought from Reliance Commercial Finance and Reliance Home Finance), an **asset reconstruction company** (India SME ARC, bought in June 2025) and a small **rental** business. It has 357 employees.` },
    { exhibit: { type: 'table', title: 'What Authum owns, 30-Jun-2026 (segment net assets)', head: ['Part', 'What it is', 'Value (₹ cr)', '₹ / share', 'Share of book', 'Basis'], wide: [1, 5], rows: [
      vr('Investment book', `Listed equities (~${F6.listedPct}%) and unlisted equities, funds and debt (~${F6.unlistedPct}%), net of liabilities booked to the segment`, pInv, 'Fair value'),
      vr('Credit book', 'Secured and unsecured loans, credit substitutes, PTCs, acquired run-off', pLend, 'Amortised cost less ECL'),
      vr('ARC', 'India SME Asset Reconstruction (subsidiary)', pArc, 'Book'), vr('Rental', 'Investment property', pRent, 'Book'), vr('Minorities', 'Non-controlling interest', pNci, 'Book'),
      { hl: true, cells: ['**Owners\' book value**', 'Net worth to Authum\'s shareholders', `**${n0(book)}**`, `**${n0(ps(book))}**`, '100%', `Price ₹${n1(price)} = ${n1(now.pb)}x`] },
    ], source: 'Q1FY27 results (segment note; owners\' equity); FY26 annual report (portfolio composition)' } },
    { p: '**The investment book is the business.** It is 72% of segment assets and most of the value. Holdings are concentrated and often activist: near-control blocks in Prataap Snacks and Nitco (debt converted to equity at ₹93 a share in October 2024), MIRC Electronics (Onida), and positions the company describes in renewable energy, water and oil services, long steel, the largest stock exchange, biologics, tower infrastructure and small arms. The largest single holding is about 10% of the portfolio (company presentation, May 2026). Authum does not publish the full list with share counts.' },
    { callout: '**In plain terms:** buying Authum is buying a concentrated, family-run investment book and a distressed-credit platform, at the price the market sets for the family\'s record. You do not choose the holdings and cannot see all of them.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From a dormant shell to a ₹17,000 cr balance sheet in six years',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones', head: ['When', 'What happened', 'What it did to the numbers'], wide: [1, 2], rows: [
      ['FY2019-20', 'Mrs. Alpana Dangi and Mentor Capital acquire control', 'Net worth ₹420 cr at Mar-2020'],
      ['FY21-FY22', 'Portfolio built in listed and unlisted equities; rights issue in 2021', 'Net worth ₹1,432 cr (Mar-21), ₹3,121 cr (Mar-22)'],
      ['14-Oct-2022', 'Reliance Commercial Finance becomes a subsidiary (RBI prudential-framework resolution plan); with it, the business assets of Reliance Home Finance', 'FY23 exceptional (bargain-purchase) income ₹4,286 cr in consolidated profit'],
      ['1-Oct-2023', 'RCFL\'s lending business moves into Authum by scheme; RCFL renamed Open Elite Developers', 'Comparatives restated; FY24 recoveries ₹2,051 cr'],
      ['Sep/Oct-2024', 'Prataap Snacks stake bought from Peak XV funds; Nitco debt converted into equity', 'Strategic stakes ₹2,428 cr at Mar-25'],
      ['Jun-2025', 'India SME Asset Reconstruction Company acquired', 'ARC book ₹348 cr at Mar-26'],
      ['FY26', '₹2,050 cr of redeemable preference shares issued to Mentor Capital; CRISIL upgrades to A (Stable) in Oct-2025', 'Borrowings ₹3,598 cr at Mar-26 (Screener)'],
      ['14-Jan-2026', '4:1 bonus issue', 'Shares 16.98 crore to 84.92 crore of Re1'],
      ['23-Apr-2026', 'NSE listing (symbol AIIL); previously BSE only', 'Wider access; FIIs 14.3% at Jun-2026'],
    ], source: 'FY26 annual report (pp. 4-5, 30); corporate presentation May 2026; quarterly results; Screener.in' } },
    { callout: '**What the history means for value:** most of the growth in book came from two kinds of event, the RCFL acquisition accounting and recoveries (FY23-FY26), and big market years (FY24-FY25). Neither repeats on a schedule.' },
  ],
};
module.exports = { narrative, business, history };

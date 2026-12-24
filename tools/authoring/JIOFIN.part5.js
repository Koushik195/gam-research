// Jio Financial Services report, part B-5: ownership, governance, forecasts, street view.
const X = require('./JIOFIN.ctx');
const { C, D, AS, A, F, n0, n1, n2, tpAt, derived, now, medPost, medPre } = X;
const O = D.ownership, MG = C.management, W = C.warrants;

const ownership = base => ({ ...base, blocks: [
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns Jio Financial Services (30-Jun-2026)', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
    { hl: true, cells: ['**Promoter and promoter group (Ambani family and Reliance group companies)**', `**${O.jun26.promoters}%**`, `${O.mar26.promoters}% in Mar-2026; up on the conversion of 25 crore warrants`] },
    ['Foreign institutions', `${O.jun26.fii}%`, 'From 19.45% in Mar-2024'], ['Domestic institutions', `${O.jun26.dii}%`, 'LIC received 6.66% on the 2023 demerger; its current stake is not in our sources'],
    ['Government', `${O.jun26.government}%`, ''], ['Public and others', `${n1(O.jun26.public)}%`, `${n0(O.jun26.holders)} shareholders, from 44 lakh in Mar-2024`],
  ], source: 'Shareholding pattern at 30-Jun-2026 via Screener.in; FY26 annual report; Business Standard (22-Aug-2023)' } },
  { callout: `**The promoters are buying.** The remaining 25 crore warrants (₹${n0(W.paidOnOutstanding)} cr already paid, ₹${n0(W.dueOnOutstanding)} cr due by 3-Mar-2027) would take the promoter group to about 51% if converted. At ₹${W.price} the conversion price is far above the 30-Sep-2026 price; if they do not convert, the ₹${n0(W.paidOnOutstanding)} cr is forfeited to JFS.` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: an experienced board, inside a group that is also its main counterparty',
  blocks: [
    { p: `${MG.chairman}. ${MG.md}. ${MG.cfo}. Board: ${MG.board}. Auditors: ${MG.auditors}.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Board and audit', '8 directors, 62.5% independent; audit committee of independent directors approves related-party deals; joint auditors, unmodified opinion', 'GREEN'],
      ['Capital from promoters', `₹${n0(W.total)} cr of warrants at ₹${W.price}, above the market price at 30-Sep-2026; none of it from minorities`, 'GREEN'],
      ['Dependence on the Reliance group', 'Distribution through Jio and Reliance Retail, technology and services from group companies; RIL shares are 77% of the value', 'AMBER'],
      ['Related-party deals', 'RSHL\'s investments in Jio BlackRock funds; services bought from and sold to Jio Platforms, Reliance Retail and others; disclosed in the AGM notice and accounts', 'AMBER'],
      ['Payout to minorities', 'Dividend ₹0.60 a share for FY26 (about 25% of profit, 0.3% yield)', 'AMBER'],
      ['Regulatory record', 'RBI-registered core investment company; regulated subsidiaries (NBFC, payments bank, payment aggregator, broker). We found no penalty or order against JFS up to 30-Sep-2026', 'GREEN'],
    ], source: 'FY26 annual report (corporate governance report, AGM notice, notes on related parties)' } },
    { callout: '**Verdict: AMBER.** The board is strong and the promoters are adding capital at a price above today\'s. But JFS lives inside the Reliance group: its distribution, its main asset (RIL shares) and many of its counterparties are group companies. Minority holders depend on the group sharing the opportunity fairly with the listed company.' },
  ],
};

const segRow = s => [`**${s.name}**`, s.growth.map(g => (g > 0 ? '+' : '') + g + '%').join(' / '), s._why.replace(/Rs(?=[0-9])/g, '₹')];
const L = A.sales.length - 1, MO = D.street.brokers[0].estimates, GJ = D.street.brokers[1].estimates;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: 'Our forecasts: profit of ₹{{F.pat.0|num}} / ₹{{F.pat.1|num}} / ₹{{F.pat.2|num}} cr in FY27-29E, below the two brokers',
  blocks: [
    { p: 'Our forecasts do not set the target; they feed the P/B cross-check and the statements. We do not build a lending model: revenue is four income blocks, with operating and credit costs and finance cost below. Not modelled: Bank of America\'s money into Jio Credit (pending at 30-Sep-2026; it would add equity and later minority interest) and the 25 crore warrants still to convert.' },
    { exhibit: { type: 'table', title: 'What drives the forecast', head: ['Block', 'FY27-29E growth', 'Why'], wide: [2], rows: [
      ...AS.segments.map(segRow),
      ['**Operating and credit costs**', AS.unallocated.map(v => '₹' + n0(v) + ' cr').join(' / '), AS._unallocWhy.replace(/Rs(?=[0-9])/g, '₹')],
      ['**Finance cost**', AS.interest.map(v => '₹' + n0(v) + ' cr').join(' / '), AS._interestWhy.replace(/Rs(?=[0-9])/g, '₹')],
      ['**Share of JVs**', AS.otherIncome.map(v => '₹' + n0(v) + ' cr').join(' / '), AS._otherIncomeWhy.replace(/Rs(?=[0-9])/g, '₹')],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Consolidated forecasts and the street (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...[['Revenue', 'sales'], ['Revenue less operating costs', 'ebitda'], ['Profit before tax', 'pbt']].map(([t, k]) => [t, n0(A[k][L]), ...[0, 1, 2].map(i => `{{F.${k}.${i}|num}}`)]),
      { hl: true, cells: ['**Net profit (GAM)**', `**${n0(A.pat[L])}**`, ...[0, 1, 2].map(i => `**{{F.pat.${i}|num}}**`)] },
      ['Net profit, Motilal Oswal (17-Jul-2026)', '', n0(MO.pat.FY27E), n0(MO.pat.FY28E), '–'], ['Net profit, Geojit (2-Jul-2026)', '', n0(GJ.pat.FY27E), n0(GJ.pat.FY28E), '–'],
      ['EPS (₹, GAM)', n2(A.eps[L]), ...[0, 1, 2].map(i => `{{F.eps.${i}|n2}}`)], ['Book value per share (₹, GAM)', n1(A.bvps[L]), ...[0, 1, 2].map(i => `{{F.bvps.${i}|n1}}`)], ['ROE (GAM)', n1(A.roe[L]) + '%', ...[0, 1, 2].map(i => `{{F.roe.${i}|pct}}`)],
    ], source: 'FY26 annual report; GAM estimates; broker notes as cited. FY26 EPS pro forma on 660.33 crore shares' } },
    { callout: `**Why we are below the street in FY28E (by ${n0((1 - F.pat[1] / MO.pat.FY28E) * 100)}% vs Motilal Oswal):** we grow Jio Credit\'s AUM more slowly (to about ₹70,000 cr by March 2028 against Motilal Oswal\'s 85% CAGR, about ₹88,000 cr) and keep costs higher. The gap matters little for the target, which rests on RIL and book value, but it shows how far JFS still is from earning on its capital: even the brokers\' numbers give an ROE of about 2% in FY28E (Geojit 2.3%).` },
  ],
};

const SS = D.street;
const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'Street view', title: 'The street: three brokers, all positive, median target ₹273',
  blocks: [
    { p: SS.coverage.replace(/Rs(?=[0-9])/g, '₹') + ' ' + SS.method.replace(/Rs(?=[0-9])/g, '₹') },
    { exhibit: { type: 'table', title: 'Broker views standing on 30-Sep-2026', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'Thesis'], wide: [5, 6], rows: SS.brokers.map(b => [b.broker, b.date.split('-').reverse().join('-'), b.rating, n0(b.target), b.method, b.multiple, b.thesis]), source: 'Motilal Oswal note (investmentguruindia.com copy); DSIJ summary of Geojit; Trendlyne listing. Street median ₹273' } },
    { h: 'What the bears and bulls would argue' },
    { bullets: [
      `**Bear:** JFS is mostly RIL shares. Holding companies in India trade at a discount; at a mere 20% discount JFS would be worth about ₹${n0(tpAt({ p: -20 }))}.`,
      `**Bear:** the premium has fallen from ${n1(medPre)}% (2024) to ${n1(now.prem)}% (30-Sep-2026) even as the businesses grew; at the post-2024 median (${n1(medPost)}%) the stock is about fairly priced (₹${n0(tpAt({ p: medPost }))}).`,
      '**Bear:** ROE of about 2% for several more years; the loan book is young; Bank of America will take up to half of Jio Credit\'s future profit.',
      '**Bull:** Bank of America is paying about 2.6x book for Jio Credit; capital, brand and partners are rare for a new lender.',
      `**Bull:** promoters are paying ₹316.50 a share for new equity, 46% above the 30-Sep-2026 price.`,
      `**Bull:** at the 2024 premium (${derived.bull}%) the stock would be worth ₹${n0(tpAt({ p: derived.bull }))}.`,
    ] },
  ],
};
module.exports = { ownership, governance, forecasts, street };

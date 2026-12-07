// Swan Corp report, part B-5: ownership, management & governance, forecasts, street view.
const X = require('./SWANCORP.ctx');
const { C, D, AS, A, n0, n1, streetRows, price, SQ } = X;
const O = D.ownership.jun26, O3 = D.ownership.mar26Categories;

const ownership = base => ({ ...base, blocks: [
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns Swan Corp (30-Jun-2026)', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
    ['**Promoter group** (Merchant and Dave family companies)', `${O.promoters}%`, D.ownership.promoterEntities + `. ${O.pledgedPctOfPromoter}% of promoter shares pledged`],
    ['Foreign institutions', `${O.fii}%`, `FPIs ${O3.fpi}% and FDI ${O3.fdi}% at Mar-26`],
    ['Domestic institutions', `${O.dii}%`, `Insurance ${O.insurance}%, mutual funds ${O.mf}%; most came in through the Feb-2024 QIP (Quant MF took 18% of it)`],
    ['Retail, corporates and others', `${O.public}%`, `${n0(O.shareholders)} shareholders (18,760 in Mar-2023)`],
  ], source: 'BSE shareholding pattern via Screener.in; AR FY26 shareholding tables; Trendlyne summary of the Jun-2026 filing (pledge)' } },
  { callout: `**What it means:** the family controls with 54% but has pledged ~40% of it to back a group loan from NaBFID, so a sharp fall in Swan's price could force sales or margin calls. Institutions own ~23%, mostly QIP allottees who bought at ₹670 and are sitting on a ~58% loss at ₹${n0(price)}. Named holders above 1% at Jun-2026 are not in our sources (gap).` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management & governance: a family that builds, sells and lends to itself',
  blocks: [
    { p: C.governance.board + '. ' + C.governance.cfoTurnover + '.' },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Delivery on promises', 'Swan LNG was set up in 2013; the terminal is still not operating; the FSRU was bought, then sold', 'RED'],
      ['Deal-making', 'Bought Veritas (₹117/share vs ~₹860 book at Mar-23) and the Pipavav yard through IBC cheaply; sold the FSRU at a large gain', 'GREEN'],
      ['Capital structure', 'Pledged promoter shares; group funded by interest-free loans, 0.001% debentures and preference shares', 'AMBER'],
      ['Minority shareholders', 'Dividend ₹0.15/share; QIP at ₹670, now ~₹280; minorities in three listed or partner-owned subsidiaries', 'AMBER'],
      ['Disclosure', 'No regular investor presentations or call transcripts in FY26-27 filings we found; segment results mix in other income', 'RED'],
      ['Board', 'Executive-heavy (MD, ED, WTD-CFO); same family runs Swan, SDHI and Veritas', 'AMBER'],
    ], source: 'AR FY24-26; exchange filings; GAM Research' } },
    { callout: '**Verdict:** this is a deal-driven promoter group that is good at buying distressed assets cheaply and less good at turning them into steady cash. Investors are partners in that model, without much information between annual reports.' },
  ],
};

const blk = k => AS.segments.find(s => s.key === k);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: 'Our forecasts: losses of ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}} a share (FY27-29E)',
  blocks: [
    { p: 'There is no consensus to compare with: no broker published estimates for Swan in the two years to 30-Sep-2026. Our consolidated forecasts drive only the P/B cross-check; the target rests on the sum of the parts, where SDHI and Veritas are at market and the rest at book. We forecast no one-off gains, no LNG revenue (no FSRU charter yet) and a slow shipyard ramp-up.' },
    { exhibit: { type: 'table', title: 'Forecast drivers by block', head: ['Block', 'Revenue growth FY27-29E', 'EBITDA margin FY27-29E', 'Why'], wide: [3], rows: ['trade', 'ship', 're', 'tex'].map(k => { const b = blk(k); return [`**${b.name}**`, b.growth.map(g => g + '%').join(' / '), b.marginPct.map(m => m + '%').join(' / '), (b._why.split('. ').slice(0, 2).join('. ') + '.').replace(/Rs(?=[0-9])/g, '₹')]; }), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Consolidated forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue', n0(A.sales[A.sales.length - 1]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['  of which shipyard', '282', '{{F.seg.ship.revenue.0|num}}', '{{F.seg.ship.revenue.1|num}}', '{{F.seg.ship.revenue.2|num}}'],
      ['EBITDA', n0(A.ebitda[A.ebitda.length - 1]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['Other income', n0(A.otherIncome[A.otherIncome.length - 1]), '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}'],
      ['Interest', n0(A.interest[A.interest.length - 1]), '{{F.interest.0|num}}', '{{F.interest.1|num}}', '{{F.interest.2|num}}'],
      ['Profit before tax', n0(A.pbt[A.pbt.length - 1]), '{{F.pbt.0|num}}', '{{F.pbt.1|num}}', '{{F.pbt.2|num}}'],
      { hl: true, cells: ['**Profit attributable to owners**', `**${n0(A.pat[A.pat.length - 1])}**`, '**{{F.pat.0|num}}**', '**{{F.pat.1|num}}**', '**{{F.pat.2|num}}**'] },
      ['EPS (₹)', n1(A.eps[A.eps.length - 1]), '{{F.eps.0|n1}}', '{{F.eps.1|n1}}', '{{F.eps.2|n1}}'],
      ['Book value per share (₹)', n0(A.bvps[A.bvps.length - 1]), '{{F.bvps.0|num}}', '{{F.bvps.1|num}}', '{{F.bvps.2|num}}'],
    ], source: 'Screener.in (FY26); GAM estimates' } },
    { callout: `**What the engine can and cannot show.** The model has no minority-interest line: forecast losses are shown in full, although about 10% of SDHI's and 37% of Swan LNG's losses belong to minorities. Q1FY27 attributable loss was ₹${-SQ[SQ.length - 1].patAttr} cr (EBITDA −₹4 cr, interest ₹34.5 cr); our FY27E loss is larger because we expect the shipyard to lose money as new-build work ramps up. Model cash and net debt are consolidated (100% of every subsidiary) and are not used in the valuation.` },
  ],
};

const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'Street view', title: 'The street: no standing coverage',
  blocks: [
    { p: D.street.coverage + ' ' + D.street.sdhiCoverage },
    { exhibit: { type: 'table', title: 'Broker notes we found', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Basis', 'Date', 'Headline'], wide: [6], rows: streetRows.map(r => [r[0], r[1], n0(r[2]), r[3], r[4], r[5], r[6]]), source: 'Trendlyne research-report records; not standing on 30-Sep-2026' } },
    { p: `Because there is no street method to follow, we value Swan the way the house values holding companies whose worth is mostly listed stakes (Godrej Industries, Grasim): stakes at market, other businesses at book or on multiples, less a discount derived from the stock's own history.` },
    { h: 'What the bears and bulls argue' },
    { bullets: [
      ...D.critiques.map(c => `**Bear:** ${c.replace(/Rs(?=[0-9])/g, '₹')}`),
      `**Bull:** Swan's 89% of SDHI is worth more than all of Swan at market; even after a large discount the stock is cheap if SDHI's price holds.`,
      '**Bull:** the shipyard has real export orders and policy support; an FSRU charter would turn ~₹3,500 cr of idle terminal into a regulated-style fee business.',
    ] },
  ],
};

module.exports = { ownership, governance, forecasts, street };

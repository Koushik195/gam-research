// TVS Holdings report, part B-5: ownership, governance, forecasts, street view.
const X = require('./TVSHLTD.ctx');
const { C, D, AS, A, n0, n1, price } = X;
const O = C.ownershipRecords, G = Object.fromEntries(C.governance.map(g => [g.k, g]));

const ownership = base => ({ ...base, blocks: [
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns TVS Holdings (30-Jun-2026)', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
    ['**VS Trust** (Venu Srinivasan is the trustee)', '66.55%', 'Controls the company. Was 57.01% in March 2025'], ['TSF Investments (formerly Sundaram Finance Holdings)', '3.74%', 'A listed company in the promoter group. Was 6.49% in March 2025'], ['Srinivasan Trust', '3.07%', 'Family trust'], ['Lakshmi Venu and Mallika Srinivasan', '1.11%', '0.82% and 0.29%'],
    { hl: true, cells: ['**Promoter group**', '**74.45%**', 'Just under the 75% legal limit'] }, ['Mutual funds', '7.49%', 'Part of the 9.79% held by domestic institutions'], ['Foreign institutions', '3.25%', ''], ['Public and others', '12.5%', `${n0(O.holders)} shareholders in total`],
  ], source: 'Company shareholding pattern at 30-Jun-2026; FY26 annual report note 16' } },
  { p: 'Two moves in FY26 raised VS Trust\'s holding. On 23-Apr-2025 Venu Srinivasan put his whole personal stake of 6.79% into the trust for no payment; the filing calls it an internal restructuring exercise. Later in the year TSF Investments\' holding fell by 5,56,375 shares and VS Trust\'s rose by exactly the same number. We infer that the shares moved between them. We did not find a filing that gives the date or price.' },
  { callout: `**Pledges.** At June 2026 the promoters had pledged ${n0(O.pledgedShares)} shares: ${O.pledgedPctOfPromoter}% of their holding and ${O.pledgedPctOfEquity}% of the company. On 7-Jul-2026 VS Trust pledged another 4,20,400 shares (2.08%). The level has swung from 6% of their holding (Sep-2024) to 23% (Jun-2025) and back to 15%. Family borrowing against this stock is a risk for other holders: a sharp fall could force sales.` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: capable family, many related-party deals',
  blocks: [
    { p: 'Venu Srinivasan is non-executive chairman. His son Sudarshan Venu is managing director here and also runs TVS Motor. K Gopala Desikan is director and group finance chief. Four of the eight directors are independent. On 22-Jul-2026 shareholders were asked to let Venu Srinivasan continue as a director under the age rule for non-executive directors.' },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Board and audit', 'Four of eight directors are independent. Unqualified audit', 'GREEN'],
      ['Pay', 'The managing director takes no pay here (TVS Motor pays him). Key managers cost ₹2.76 cr in FY26', 'GREEN'],
      ['Sale of the housing business', 'TVS Emerald went to a promoter-group company, VEE ESS Trading, for ₹485.85 cr in December 2024. We found no sign of an open sale process', 'AMBER'],
      ['Promoters inside the lender', 'Promoter company STPL held 8.10% of Home Credit India beside TVS Holdings (Mar-2026). The August 2026 merger gives its owners TVS Credit shares directly. The ratio comes from a registered valuer, with a fairness opinion', 'AMBER'],
      ['Royalty and fees from TVS Motor', '₹187 cr in FY26, up 32%. It helps holders of this stock and costs TVS Motor\'s other holders. Any shareholder vote sits at TVS Motor', 'AMBER'],
      ['Pledged shares', '14.6% of the promoter holding at Jun-2026, plus a new pledge in July', 'AMBER'],
      ['Payouts to minorities', '₹86 to ₹94 a share each year, plus ₹460 of preference shares in September 2026', 'GREEN'],
      ['Disclosure', 'No investor calls or presentations found. Net debt and Home Credit India\'s share price must be pieced together from filings', 'AMBER'],
      ['Compliance record', 'BSE and NSE fined it ₹5,900 each in 2023-24 for a late related-party filing. The company says the exchanges later accepted its waiver request', 'Minor'],
    ], source: 'FY26 annual report (corporate governance report; note 34); company filings of 28-Mar-2026, 9-Jul-2026, 22-Jul-2026 and 5-Aug-2026; CRISIL (13-Apr-2026)' } },
    { callout: '**Verdict: AMBER.** We found no allegation of wrongdoing in anything published up to 30-Sep-2026. But the family sits on both sides of many deals: housing, royalty, Home Credit India and the merger. Each looks reasonable alone. Together they explain part of the discount.' },
  ],
};

const blk = k => AS.segments.find(s => s.key === k), L = A.sales.length - 1;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: 'Our forecasts: EPS of ₹{{F.eps.0|num}} / ₹{{F.eps.1|num}} / ₹{{F.eps.2|num}} in FY27-29E',
  blocks: [
    { p: 'We found no broker estimates for TVS Holdings, so there is no consensus to compare with. Our forecasts do not set the target: the stakes are valued at market or deal prices. They matter only for the P/E cross-check. The automotive forecast follows our published TVS Motor model.' },
    { exhibit: { type: 'table', title: 'What drives the forecast', head: ['Block', 'Revenue growth FY27-29E', 'EBITDA margin FY27-29E', 'Why'], wide: [3], rows: ['auto', 'fs'].map(k => { const b = blk(k); return [`**${b.name}**`, b.growth.map(g => g + '%').join(' / '), b.marginPct.map(m => m + '%').join(' / '), (b._why + ' ' + b._marginWhy).replace(/Rs(?=[0-9])/g, '₹')]; }), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Consolidated forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...[['Revenue', 'sales'], ['EBITDA', 'ebitda'], ['Interest', 'interest'], ['Profit before tax', 'pbt']].map(([t, k]) => [t, n0(A[k][L]), ...[0, 1, 2].map(i => `{{F.${k}.${i}|num}}`)]),
      { hl: true, cells: ['**Profit after minorities**', `**${n0(A.pat[L])}**`, ...[0, 1, 2].map(i => `**{{F.pat.${i}|num}}**`)] }, ['EPS (₹)', n0(A.eps[L]), ...[0, 1, 2].map(i => `{{F.eps.${i}|num}}`)],
    ], source: 'Screener.in and FY26 annual report; GAM estimates' } },
    { callout: '**What our model cannot show.** It has no line for minorities, so tax and minorities are one rate (64%, against 66.9% in FY26 and 63.9% in Q1FY27). Its balance sheet mixes loans with factories, so the model\'s net debt and cash flow mean little. The holding company\'s own debt is shown separately. Q1FY27 profit was ₹610 cr; our FY27E needs about ₹638 cr a quarter from here.' },
  ],
};

const S = D.street, TS = S.tvsMotorStreet;
const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'Street view', title: 'The street: we found no broker coverage',
  blocks: [
    { p: S.coverage.replace(/Rs(?=[0-9])/g, '₹') + ' ' + S.method },
    { exhibit: { type: 'table', title: 'What we found', head: ['Source', 'Target (₹)', 'Range (₹)', 'Method', 'Date', 'Comment'], wide: [5], rows: [...S.brokers.map(b => [b.broker, n0(b.tp), `${n0(b.bear)} to ${n0(b.bull)}`, b.method, b.date, 'Written when the stock was ₹13,639, before the preference-share bonus. We give it no weight']), ['TVS Motor: 11 brokers', n0(TS.median) + ' (median)', `${n0(TS.low)} to ${n0(TS.high)}`, 'P/E plus TVS Credit', 'Jul-Aug 2026', `At the street\'s TVS Motor target, TVS Holdings would be worth ₹${n0(X.tpAt({ tv: TS.median }))}`]], source: 'univest.in (26-Jun-2026); our published TVS Motor report; Trendlyne and TipRanks checked, nothing found' } },
    { h: 'What the bears and bulls would argue' },
    { bullets: [
      '**Bear:** you are buying a stock we rate SELL through a company that keeps most of the gain. If TVS Motor is 19% too expensive, a wide discount is partly the market saying the same thing.',
      '**Bear:** there is no trigger. The family owns 74.45% and has no need to close the discount. Its own debt has been rising, and promoter pledges come and go.',
      '**Bear:** after the merger, a third layer of complexity appears: TVS Credit held both directly and through TVS Motor.',
      '**Bull:** the discount was between 66% and 70% on nine of the twelve quarter-ends before this one. At 76% it is outside that range.',
      '**Bull:** cash does come out from time to time. The ₹460 a share of preference shares in September 2026 is five times the yearly dividend, and there was a larger issue in March 2023.',
      '**Bull:** royalty and fees from TVS Motor grew 32% in FY26 and are not in our base value.',
    ] },
  ],
};
module.exports = { ownership, governance, forecasts, street };

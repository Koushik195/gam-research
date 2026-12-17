// Bombay Burmah report, part B-5: ownership, governance, forecasts, street view.
const X = require('./BBTC.ctx');
const { C, D, AS, A, F, n0, n1, price, tpAt, derived, now, H } = X;
const R = s => s.replace(/Rs(?=[0-9])/g, '₹'), O = D.ownership.jun26, PR = C.promoters, M = C.management, RG = C.regulatory, DV = C.dividends;
const note = { 'Nowrosjee Wadia and Sons Ltd': 'The family\'s main private company. Britannia also pays it for the brand name and shared services (₹64.56 cr in FY26)', 'Nusli Neville Wadia': 'Chairman', 'Naperol Investments Ltd (an associate of Bombay Burmah)': 'Cross-holding: Bombay Burmah owns 24.28% of Naperol', 'Wallace Brothers Trading and Industrial Ltd': 'Promoter-group company', 'The Bombay Dyeing and Manufacturing Company Ltd (an associate)': 'Cross-holding: Bombay Burmah owns 44.6% of Bombay Dyeing', Others: 'Family members and other group companies' };

const ownership = base => ({ ...base, blocks: [
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns Bombay Burmah', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
    ...PR.holders.map(([h, p]) => [h.replace(/ \(an? associate.*\)/, ''), p.toFixed(2) + '%', note[h] || '']),
    { hl: true, cells: ['**Promoter group**', `**${O.promoters}%**`, 'One point below the 75% legal limit. No shares pledged'] },
    ['Foreign institutions', O.fii + '%', 'Up from 7.5% in March 2021'], ['Domestic institutions', O.dii + '%', 'Down from 1.46% in March 2026. Almost no mutual fund owns it'], ['Public and others', O.public + '%', `${n0(O.shareholders)} shareholders in total`],
  ], source: 'FY26 annual report, standalone note 16(g) (promoter names at 31-Mar-2026); BSE shareholding pattern for June 2026 via Screener.in' } },
  { p: 'Two things stand out. First, 12.69% of the company is owned by its own associates, Naperol and Bombay Dyeing. Those shares count as promoter holdings and are voted with the family. In look-through terms, Bombay Burmah shareholders own part of the companies that own part of them. Second, domestic funds are almost absent. Domestic institutions hold 1% of a stock that trades at about a seventh of its asset value. They have not been drawn in by the discount.' },
  { callout: `**Where the dividend goes.** Of the ₹${n0(DV.fy26Outflow)} cr paid for FY26, ₹49.75 cr went to Nowrosjee Wadia and Sons, ₹11.86 cr to Nusli Wadia, ₹11.19 cr to Naperol and ₹3.86 cr to Bombay Dyeing. With the promoters at 74% they cannot buy many more shares in the market, so a buyback or open offer is not a likely way to close the discount.` },
] });

const reg = k => RG.find(r => r.k.startsWith(k));
const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: RED, because of what was done with the cash',
  blocks: [
    { p: `Nusli Wadia is non-executive chairman here and chairman of Britannia and Bombay Dyeing. His son Ness Wadia is managing director here and a director of both. Jehangir Wadia is also on the board. India Ratings notes that Bombay Burmah and Britannia "have five common directors along with a common chairman". The chief financial officer is ${M.cfo}. The auditor is ${M.auditor}.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Use of group cash', 'About ₹3,400 cr was put into Go Airlines, the family\'s airline, between FY22 and FY24 and lost. That is over a third of today\'s market value', 'RED'],
      ['Audit', 'Consolidated audit opinions were qualified for FY23, FY24 and FY25 over Go Airlines. FY26 is clean', 'AMBER'],
      ['Payout to outside holders', `₹${n0(DV.fy26Outflow)} cr paid in FY26 against about ₹913 cr received from Britannia. No stated payout policy`, 'RED'],
      ['Board independence', 'Family chairman and managing director; several independent directors also sit on the Britannia and Bombay Dyeing boards. BSE fined the company for alleged non-compliance in FY2024-25 with Regulation 17(1A), the rule on non-executive directors aged over 75, and did not accept its waiver request', 'AMBER'],
      ['Disclosure record', 'On 10-Jan-2025 SEBI passed a settlement order after proceedings on what the annual report calls "incorrect disclosure of promoter\'s shareholding pattern" and related-party disclosure. The company paid ₹31 lakh. A settlement is neither an admission nor a denial', 'AMBER'],
      ['Regulatory action at an associate', 'SEBI\'s order of 21-Oct-2022 on Bombay Dyeing and three Wadia directors alleged inflated revenue and profit in FY12-FY18. The appeals tribunal set it aside by majority on 16-Jan-2026. SEBI has appealed; the Supreme Court issued notice on 13-Jul-2026', 'AMBER: open'],
      ['Cross-holdings', 'Associates own 12.69% of the company and are counted as promoters', 'AMBER'],
      ['Pay', `Managing director ₹${M.mdPayFy26} cr in FY26; all key managers ₹${M.kmpPayFy26} cr. The parent lost about ₹48 cr before subsidiary dividends and one-offs`, 'AMBER'],
      ['Pledges and leverage', 'No promoter shares pledged. Rated AA-/Stable by two agencies', 'GREEN'],
    ], source: 'FY26 annual report (corporate governance report pp. 29-45; notes 39, 60); Q1FY27 results, note 4 (13-Aug-2026); India Ratings (14-Nov-2025)' } },
    { p: 'On the Bombay Dyeing matter we take no view. The filing records that SEBI\'s order "categorically recorded that there was no diversion, misutilisation or siphoning of assets", and the tribunal has set the order aside. It remains open until the Supreme Court rules.' },
    { callout: '**Verdict: RED.** Not because of any finding of wrongdoing: we found none that stands today. It is RED because the board put a third of the company\'s present value into a family airline, lost it, and still keeps nine-tenths of Britannia\'s dividends under its own control. The last two years have been better. Trust takes longer.' },
  ],
};

const blk = k => AS.segments.find(s => s.key === k), L = A.sales.length - 1;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: 'Our forecasts: EPS of ₹{{F.eps.0|num}} / ₹{{F.eps.1|num}} / ₹{{F.eps.2|num}} in FY27-29E',
  blocks: [
    { p: 'We found no broker estimates for Bombay Burmah, so there is no consensus to compare with. Our forecasts do not set the target: the stakes are valued at market prices. They matter only for the P/E cross-check. The food forecast follows our published Britannia model.' },
    { exhibit: { type: 'table', title: 'What drives the forecast', head: ['Block', 'Revenue growth FY27-29E', 'EBITDA margin FY27-29E', 'Why'], wide: [3], rows: ['food', 'own'].map(k => { const b = blk(k); return [`**${b.name}**`, b.growth.map(g => g + '%').join(' / '), b.marginPct.map(m => String(m).replace('-', '−') + '%').join(' / '), R(b._why + ' ' + b._marginWhy).replace(/ -(?=[₹0-9])/g, ' −')]; }), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Consolidated forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...[['Revenue', 'sales'], ['EBITDA', 'ebitda'], ['Interest', 'interest'], ['Profit before tax', 'pbt']].map(([t, k]) => [t, n0(A[k][L]), ...[0, 1, 2].map(i => `{{F.${k}.${i}|num}}`)]),
      { hl: true, cells: ['**Profit after minorities**', `**${n0(A.pat[L])}**`, ...[0, 1, 2].map(i => `**{{F.pat.${i}|num}}**`)] }, ['EPS (₹)', n0(A.eps[L]), ...[0, 1, 2].map(i => `{{F.eps.${i}|num}}`)],
    ], source: 'Screener.in and FY26 annual report; GAM estimates' } },
    { p: `FY27E profit of ₹${n0(F.pat[0])} cr is below FY26's ₹${n0(A.pat[L])} cr. FY26 included about ₹136 cr of one-off gains at the parent, and Britannia's margin is lower this year. Q1FY27 profit was ₹${n0(C.q1fy27.patAttr)} cr, so our FY27E needs about ₹${n0((F.pat[0] - C.q1fy27.patAttr) / 3)} cr a quarter from here.` },
    { callout: `**What our model cannot show.** It has no line for minorities, so tax and minorities are one rate (${AS.taxRate[0]}%, against ${C.q1fy27.taxAndMinorityPct}% in Q1FY27). Its balance sheet and cash flow are mostly Britannia's. The cash that matters, outside Britannia, is shown in the balance-sheet chapter. The model's dividend is ${AS.payout[0]}% of EPS, close to the ₹17 paid.` },
  ],
};

const S = D.street, BS = S.britanniaStreet, b0 = S.brokers[0];
const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'Street view', title: 'The street: we found no broker coverage',
  blocks: [
    { p: R(S.coverage) + ' ' + S.method },
    { exhibit: { type: 'table', title: 'What we found', head: ['Source', 'Target (₹)', 'Range (₹)', 'Method', 'Date', 'Comment'], wide: [5], rows: [
      [b0.broker, n0(b0.tp), `${n0(b0.bear)} to ${n0(b0.bull)}`, b0.method, b0.date, `Written at ₹1,491. It implies a discount of about ${n1((1 - b0.tp * H.shares / X.ltv) * 100)}% on today's asset value. We give it no weight`],
      [`Britannia: ${BS.n} brokers`, n0(BS.median) + ' (median)', `${n0(BS.low)} to ${n0(BS.high)}`, 'P/E, mostly 47-50x', 'August 2026', `At the street's Britannia target and our ${derived.base}% discount, Bombay Burmah would be worth ₹${n0(tpAt({ br: BS.median }))}`],
      ['Trendlyne', '–', '–', '–', 'checked', 'One report listed: Choice India, May 2017'], ['TipRanks', '–', '–', '–', 'checked', 'No analysts'],
    ], source: 'univest.in (5-Jun-2026); our published Britannia report; Trendlyne and TipRanks pages' } },
    { h: 'What the bears and bulls would argue' },
    { bullets: [...D.critiques.slice(0, 2).map(c => '**Bear:** ' + R(c)), '**Bear:** ' + R(D.critiques[3]),
      `**Bull:** you get Britannia at ${n1(100 - now.disc)} paise in the rupee, and the cash outside Britannia has grown from ₹144 cr to about ₹${n0(C.sep26Roll.nfa)} cr in thirty months. That is ₹${n0(C.sep26Roll.nfa / X.sh)} a share, 30% of the share price.`,
      '**Bull:** the dividend went from ₹1.20 to ₹17 in FY25 and was held in FY26. Another step up would be the clearest signal that the group has changed.',
      '**Bull:** the debt is gone, Go Airlines is fully written off, and the SEBI order on Bombay Dyeing has been set aside.',
    ] },
  ],
};
module.exports = { ownership, governance, forecasts, street };

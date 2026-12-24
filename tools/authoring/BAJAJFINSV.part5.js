// Bajaj Finserv report, part B-5: ownership, governance, forecasts, street view.
const X = require('./BAJAJFINSV.ctx');
const { C, D, AS, A, n0, n1, tpAt, derived, now, medPost, medPre, X0, price, V } = X;
const O = D.ownership, MG = C.management;

const ownership = base => ({ ...base, blocks: [
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns Bajaj Finserv', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
    ...O.named.map(([n, p]) => [n, `${n1(p)}%`, '31-Mar-2026']), { hl: true, cells: ['**Promoter and promoter group**', `**${O.jun26.promoters}%**`, '60.64% a year earlier'] },
    ['Foreign institutions', `${O.jun26.fii}%`, 'Down from 8.4% in Mar-2024'], ['Domestic institutions', `${O.jun26.dii}%`, 'Up from 7.3% in Mar-2024'], ['Public and others', `${n1(O.jun26.public + O.jun26.others)}%`, `${n0(O.jun26.holders)} shareholders (Jun-2026)`],
  ], source: 'FY26 annual report (note 16, holders above 5% and promoter holdings at 31-Mar-2026); shareholding pattern at 30-Jun-2026 via Screener.in' } },
  { callout: '**Why promoter holding fell in FY26.** Bajaj Holdings sold 1.04 crore shares in a block deal on 6-Jun-2025 (to help fund its insurance purchase), and Jamnalal Sons\' holding fell from 15.49 crore to 13.67 crore shares (annual report; we did not find a disclosure of how). Both were part of the group funding its ₹24,180 cr purchase of Allianz\'s stakes.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a professional family group, with a highly paid chairman',
  blocks: [
    { p: `${MG.chairman}. CFO ${MG.cfo}; company secretary ${MG.cs}. Board of nine on 31-Mar-2026: the chairman and managing director, one other promoter director, five independent directors and two non-independent non-executives (one of them Rajeev Jain, Bajaj Finance\'s managing director). Auditors: ${MG.auditors}; audit committee chaired by ${MG.auditChair}.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Board and audit', '5 of 9 directors independent; unmodified audit opinion for FY26', 'GREEN'],
      ['Related-party deals', 'The Allianz buyout was done jointly with promoter companies (Bajaj Holdings, Jamnalal Sons); disclosed, approved by the audit committee, at the price agreed with Allianz', 'AMBER'],
      ['Payout to minorities', 'Token: ₹1.50 a share for FY26 (2.4% of profit); cash stays in the group', 'AMBER'],
      ['Chairman\'s pay', 'Sanjiv Bajaj ₹48.6 cr from Bajaj Finserv in FY26 (+30%; 147 times the median employee), on top of his pay as MD of Bajaj Holdings', 'AMBER'],
      ['Loans or pledges for promoter companies', 'None found in the FY26 annual report; no holdco borrowings', 'GREEN'],
      ['Regulatory record', 'Core investment company. RBI barred two Bajaj Finance digital products in Nov-2023 (lifted May-2024); we found no penalty or order against Bajaj Finserv itself up to 30-Sep-2026', 'GREEN'],
    ], source: 'FY26 annual report (corporate governance report, directors\' report annexure on remuneration, note 6); our Bajaj Finance report' } },
    { callout: '**Verdict: AMBER.** Well-run businesses, a proper board and clean audits. But the holdco pays out almost nothing, the chairman\'s pay is large, and the biggest recent deal was struck alongside promoter companies. None of this is unusual for an Indian family group; all of it argues for a discount.' },
  ],
};

const L = A.sales.length - 1, seg = k => AS.segments.find(s => s.key === k);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: 'Our forecasts: EPS of ₹{{F.eps.0|num}} / ₹{{F.eps.1|num}} / ₹{{F.eps.2|num}} in FY27-29E, above the street',
  blocks: [
    { p: 'Our forecasts do not set the target; they feed the P/E cross-check and the statements. Profit after minorities is 51.3% of our published Bajaj Finance forecast plus a small contribution from the insurers and the rest. The street\'s FY27E EPS is lower: ICICI Direct ₹70.0, Motilal Oswal ₹79 (1-Aug-2026), mainly because our Bajaj Finance profit forecast is higher.' },
    { exhibit: { type: 'table', title: 'What drives the forecast', head: ['Block', 'FY27-29E', 'Why'], wide: [2], rows: [
      [`**${seg('lend').name}**`, 'Revenue ' + seg('lend').growth.map(g => '+' + g + '%').join(' / '), seg('lend')._why.replace(/Rs(?=[0-9])/g, '₹')],
      [`**${seg('ins').name}**`, 'Revenue ' + seg('ins').growth.map(g => '+' + g + '%').join(' / '), seg('ins')._why.replace(/Rs(?=[0-9])/g, '₹')],
      ['**Interest**', AS.interest.map(v => '₹' + n0(v) + ' cr').join(' / '), AS._interestWhy.replace(/Rs(?=[0-9])/g, '₹')],
      ['**Tax and minorities**', AS.taxRate.map(v => v + '%').join(' / '), AS._taxWhy.replace(/Rs(?=[0-9])/g, '₹')],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Consolidated forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...[['Revenue', 'sales'], ['Operating profit before cost of funds', 'ebitda'], ['Interest', 'interest'], ['Profit before tax', 'pbt']].map(([t, k]) => [t, n0(A[k][L]), ...[0, 1, 2].map(i => `{{F.${k}.${i}|num}}`)]),
      { hl: true, cells: ['**Net profit (after minorities)**', `**${n0(A.pat[L])}**`, ...[0, 1, 2].map(i => `**{{F.pat.${i}|num}}**`)] }, ['EPS (₹)', n1(A.eps[L]), ...[0, 1, 2].map(i => `{{F.eps.${i}|n1}}`)], ['Book value per share (₹)', n0(A.bvps[L]), ...[0, 1, 2].map(i => `{{F.bvps.${i}|num}}`)],
    ], source: 'Screener.in and FY26 annual report; GAM estimates' } },
    { callout: '**FY27E EPS +33%** rests on Bajaj Finance\'s profit growing about 34% from a FY26 base depressed by the ₹1,406 cr accelerated provision (Q1FY27: +27%). The RBI revolving-credit rule and the equity raise are risks to both growth and Bajaj Finserv\'s share of it.' },
  ],
};

const S = D.street, SB = S.brokers;
const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'Street view', title: `The street: all Buy or Add, median ₹${n0(S.median)}, written when the stock was ₹2,029`,
  blocks: [
    { p: S.coverage.replace(/Rs(?=[0-9])/g, '₹') + ' ' + S.method.replace(/Rs(?=[0-9])/g, '₹') },
    { exhibit: { type: 'table', title: 'Broker views standing on 30-Sep-2026', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method and multiples', 'Standing'], wide: [4], rows: SB.map(b => [b.broker, b.date.split('-').reverse().join('-'), b.rating, n0(b.target), b.multiple.replace(/Rs(?=[0-9])/g, '₹'), b.standing]), source: `Broker PDFs (links in deep.json). Median ₹${n0(S.median)}; not used: ` + S.unverified.map(u => `${u.broker} (₹${n0(u.target)}, could not be read or dated)`).join(', ') } },
    { p: `**Where we differ.** The brokers put Bajaj Finance at 3.9-4.8x FY28E book, about ₹1,300 a share against a ₹${n1(X0.BAJFINANCE)} close; we take the market price, as our house rule does for listed stakes. Their insurer values (100% of both: ₹1,03,900-1,15,800 cr) are below ours (₹${n0(X.GEN100 - X.DIVG + X.LIFE100)} cr). Their discount (15-20%) is close to our ${derived.base}%. **So our target is lower than the street because of Bajaj Finance\'s price, not the discount.**` },
    { h: 'What the bears and bulls would argue' },
    { bullets: [
      `**Bear:** the discount is ${n1(now.disc)}%, the widest since 2021; if it stays there the stock is worth about today\'s price (₹${n0(tpAt({ d: derived.bear }))}).`,
      '**Bear:** Bajaj Finance may need Bajaj Finserv\'s money (equity raise) just as the insurers and new businesses also need capital, and the holdco pays out almost nothing.',
      '**Bear:** the insurer value we use is a group company\'s own estimate, 30% above the price agreed with Allianz a year earlier.',
      `**Bull:** before late 2024 the discount was 16% (median); back there the stock is worth ₹${n0(tpAt({ d: derived.bull }))}.`,
      `**Bull:** at our own ₹1,150 Bajaj Finance target, Bajaj Finserv is worth ₹${n0(tpAt({ bf: 1150 }))}.`,
      '**Bull:** Bajaj Life\'s margins are rising fast (VNB +87% in Q1FY27), and the Allianz exit gives the group full control of both insurers.',
    ] },
  ],
};
module.exports = { ownership, governance, forecasts, street };

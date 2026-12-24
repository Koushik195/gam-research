// JM Financial report, part 5: ownership, management and governance, our forecasts vs the street, street view and critiques.
const X = require('./JMFINANCIL.ctx');
const { C, D, F, V, n0, n1, n2, ST, live, tpMed, price } = X;
const O = D.ownership, P = C.promoters, RG = C.regulatory;
const sd = d => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

const ownership = base => ({ ...base, blocks: [
  { p: `At June 2026 promoters held ${O.promoter}%, foreign investors ${O.fii}%, domestic institutions ${O.dii}% and the public ${O.public}% (${n0(O.shareholders)} shareholders). The promoter group is the Kampani family and its holding companies. ${O.pledge}` },
  ...base.blocks,
  { pair: [
    { type: 'table', title: 'Promoter group (31-Mar-2026)', head: ['Holder', '% of shares'], rows: P.rows.map(r => [r[0], n2(r[1])]), source: 'AR FY26 p.131' },
    { type: 'table', title: 'Largest public shareholders (31-Mar-2026)', head: ['Holder', '% of shares'], rows: P.topPublic.map(r => [r[0], n2(r[1])]), source: 'AR FY26 p.78' },
  ] },
  { callout: '**What it means:** control is not in question (57% with the family, no equity raised since 2020), and the free float of ~43% is held mostly by foreign funds and individuals. Domestic mutual funds own little, which is consistent with thin broker coverage.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: AMBER, because of 2024',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role'], rows: C.management.map(m => [m.name, m.role]), source: 'AR FY26 p.12-13, p.157' } },
    { p: 'The board has nine members: Nimesh Kampani (non-executive Chairman, founder), Vishal Kampani (Vice Chairman and MD, his son), Adi Patel (MD), one other non-executive director and five independent directors (AR FY26 p.12-13). Related-party transactions go to the audit committee quarterly under an omnibus approval; material ones need shareholder approval (AR FY26 directors\' report).' },
    { h: 'The 2024 regulatory actions, in the regulators\' words' },
    { exhibit: { type: 'table', title: 'RBI and SEBI actions, 2024-25', head: ['Date', 'Regulator', 'Entity', 'What was said or done', 'Status'], wide: [3], rows: RG.map(r => [sd(r.date), r.regulator, r.entity, r.wording, r.status || (r.regulator === 'SEBI' && r.date === '2025-09-19' ? 'Closed by settlement' : r.date === '2024-03-07' ? 'Superseded by the June 2024 confirmatory order and the 2025 settlement' : 'Restriction to 31-Mar-2025 or a later date set by SEBI; matter settled Sep-2025')]), source: 'RBI press release 5-Mar-2024; SEBI orders as reported by Business Today (7-Mar-2024), Free Press Journal (21-Jun-2024) and PTI via Free Press Journal (23-Sep-2025); company filing on the RBI lift (18-Oct-2024). Findings are as stated or as reported; the SEBI matter was settled without admission' } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'Comment'], wide: [2], rows: [
      ['Regulatory record', 'RED', 'RBI found "serious governance concerns" in IPO/NCD financing at the NBFC (2024); SEBI barred new debt-issue mandates; settled for ~₹3.92 cr without admitting or denying. Restrictions now lifted'],
      ['Board and management', 'AMBER', 'Founder chairs, son is Vice Chairman and MD; five of nine directors independent'],
      ['Related parties and minority buy-outs', 'AMBER', 'JMFCSL minorities bought out for cash in 2024-25; the Jul-2025 Moraine purchase was disclosed as a related-party transaction not at arm\'s length (as reported)'],
      ['Disclosure', 'GREEN', 'Segment P&L and capital every quarter, credit and ARC detail, call transcripts; but FY24 segments are unaudited restatements'],
      ['Capital and dilution', 'GREEN', 'No equity raised since the 2020 QIP; ESOP dilution under 0.1% a year; no promoter pledge on Screener'],
      ['Accounting', 'AMBER', 'Fair-value-heavy ARC book; FY24 ₹847 cr write-down; FY26 helped by write-backs'],
      { hl: true, cells: ['**Overall**', '**AMBER**', 'The 2024 findings went to conduct in the group\'s lending and broking arms; the response (settlement, wholesale run-down, buy-outs) was serious. We would move to GREEN after a clean record through FY27'] },
    ], source: 'GAM Research' } },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs street', kicker: 'Forecasts', title: 'Our forecasts: profit dips in FY27 and recovers; no published street estimates to compare',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts (consolidated, ₹ crore unless stated)', head: ['', 'FY26A', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Loans (year-end)', n0(C.annualKpis[2].aum), '{{F.aum.0|num}}', '{{F.aum.1|num}}', '{{F.aum.2|num}}'],
      ['Attributable PAT', n0(C.fy26.pat), '{{F.patAttrib.0|num}}', '{{F.patAttrib.1|num}}', '{{F.patAttrib.2|num}}'],
      ['Segment PAT build (sum of segments)', n0(C.fy26.opPat) + ' (operating)', ...X.SP.cacm.map((_, i) => n0(['cacm', 'pm', 'wm', 'am', 'hl', 'tr'].reduce((s, k) => s + X.SP[k][i], 0)))],
      ['EPS (₹)', n2(C.fy26.pat / C.fy26.shares), '{{F.eps.0|n2}}', '{{F.eps.1|n2}}', '{{F.eps.2|n2}}'],
      ['BVPS (₹)', n1(C.fy26.bvps), '{{F.bvps.0|n1}}', '{{F.bvps.1|n1}}', '{{F.bvps.2|n1}}'],
      ['ROE', `${n1(C.fy26.roe)}%`, '{{F.roe.0|pct}}', '{{F.roe.1|pct}}', '{{F.roe.2|pct}}'],
      ['DPS (₹)', n2(C.fy26.dpsFy26), '{{F.dps.0|n2}}', '{{F.dps.1|n2}}', '{{F.dps.2|n2}}'],
    ], source: 'Company (FY26A); GAM estimates. The engine\'s P&L and our segment build agree to within ~₹1 cr' } },
    { p: `No broker estimates for FY27-28 were available to us on or before 30-Sep-2026: the one live note (10-Apr-2026, ₹160) is known only through summaries, which give its ROE path (9.4% in FY25 to 12-13% by FY28E) but not its EPS. Our ROE of {{F.roe.1|pct}} in FY28E is below that path, mainly because we assume Private Markets stays near an 8% ROE and Wealth reaches only ~13%. That gap, not the multiples, explains most of the distance between our {{dcf.tp|inr}} and the street's ₹${tpMed}.` },
  ],
};

const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'The street', title: 'The street: one live target, and the bear points it skips',
  blocks: [
    { p: `Coverage is thin. The only target standing on 30-Sep-2026 that we could find is a BUY at ₹${tpMed} (10-Apr-2026, then CMP ~₹135.5), reported by The Hindu BusinessLine's "Broker's Call" column; summaries say it is a sum of the parts built on the pivot from wholesale lending to fee businesses, a rising ROE and a high payout. Trendlyne's consensus shows one analyst at ₹160. ICICI Securities (₹109, May-2023) and ICICI Direct (₹95, Jun-2023) have not been updated and are excluded. With ${live.length} live target, the "street median" is that one number.` },
    { exhibit: { type: 'table', title: 'Critiques of the bull case, and our view', head: ['Critique', 'Our view'], wide: [0, 1], rows: D.critiques.map((c, i) => [c, [
      'Valid: our FY27E profit is below FY26 reported because we do not repeat the write-backs.',
      'Valid, and central: we value Private Markets at ROE ÷ cost of equity, below book.',
      'Valid: we give wealth a 13x-ish group multiple, not wealth-manager multiples.',
      'Partly: the actions are closed and the response was serious, but we keep governance AMBER.',
      'Valid: thin coverage is one reason the stock trades near its own history, not near peers.',
    ][i] || '–']), source: 'GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };

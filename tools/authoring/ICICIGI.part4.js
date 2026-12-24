// ICICI Lombard report, part 4: moat scorecard, earnings quality, ownership, management and governance.
const X = require('./ICICIGI.ctx');
const { C, GV, Q1, n0, shortDate } = X;
const host = u => u.replace(/^https?:\/\/(www\.)?/, '').split('/')[0];

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Competitive position', title: 'A moat in scale, reserving and distribution; none in pricing, where regulators, courts and rivals set the terms',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Score (1-5)', 'Evidence'], wide: [2], rows: [
      ['Scale and diversification', '4', '8.5% of industry premium in FY26; leader in motor (10.5%), marine cargo and engineering in Q1FY27; no line above ~40% of premium'],
      ['Underwriting and reserving discipline', '4', '10-year average combined ratio 102.9% vs the industry\'s 115.3%; reserve triangles show redundancy for every accident year from FY17 to FY25 (q1deck p.27); walked away from fire business in Q1FY27'],
      ['Distribution', '4', 'Brokers, banks (ICICI Bank among them), 1.6 lakh agents and point-of-sale persons, direct and digital; no channel dominant'],
      ['Investment management', '3', 'Realised return ~8.4-8.5% a year; 88.9% of debt sovereign or AAA; but equities (18%) make results swing'],
      ['Pricing power', '2', 'Motor TP tariff set by the regulator; OD and fire priced against aggressive rivals; health priced annually against medical inflation'],
    ], source: 'Company decks; MOSL and Emkay notes; GAM Research' } },
    { callout: '**Verdict: a wide moat by Indian non-life standards, which is a low bar.** ICICI Lombard earns ROE in the high teens where the industry earns low single digits (10-year average 4.0%, q4deck p.15). But the moat does not extend to underwriting profit: the best-run book in the market still runs a combined ratio above 100%, and Q1FY27 showed how quickly courts and competition can take 4 points off it.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Accounting: AMBER. Conservative reserving and a clean audit; but realised gains, one-offs and a large disputed GST demand',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings-quality checks', head: ['Check', 'Evidence', 'Flag'], wide: [1], rows: [
      ['Basis', 'Indian GAAP; Ind AS deferred to FY28 (call summary). One basis across history and forecasts', 'GREEN'],
      ['Reserving', 'Explicit margins for adverse deviation over best estimates; favourable run-offs on the reserve triangles; the ₹165 cr TP reserve covers claims already incurred and business already written (q1deck, risk-management page; MOSL)', 'GREEN'],
      ['Realised gains in profit', `Capital gains ₹${Q1.capGainsPrev} cr in Q1FY26 (30% of investment income), ₹${Q1.capGains} cr in Q1FY27 (16%): the company decides when to book them; ₹37 cr of impairments in Q4FY26`, 'AMBER'],
      ['One-offs', `Q1FY27: two fire losses (₹${Q1.fireLoss} cr) and the TP reserve (₹${Q1.motorTpReserve} cr), disclosed with their effect on the combined ratio; FY26: ₹55 cr wage-code charge`, 'GREEN'],
      ['Disputed tax', 'GST demand of ₹1,728.86 cr plus ₹172.89 cr penalty and interest (Palghar order, 29-Sep-2025), stayed by the Bombay High Court (Jan-2026); smaller state GST orders (e.g. ₹2.2 cr, Ludhiana, Dec-2025). Industry-wide issue; not provided for', 'AMBER'],
      ['Audit opinion', 'Unmodified opinion on the Q1FY27 results (BSR & Co and Walker Chandiok & Co, joint auditors)', 'GREEN'],
      ['Screener data', 'Tax % and payout rows one column late (realigned); net worth ₹214 cr below the company\'s at Mar-2026', 'AMBER'],
    ], source: 'Q1FY27 results and auditors\' report; company decks; exchange filings and press as cited in the governance chapter; GAM Research' } },
  ],
};

const ownership = base => ({ ...base, blocks: [...base.blocks,
  { p: 'ICICI Bank held 51.22% at Jun-2026 (BSE via Screener). Its stake fell to 48.08% when the Bharti AXA business was merged in (Sep-2021) and was back above half by the start of our quarterly data (51.46% at Jun-2025). The rest is institutional: foreign portfolio investors 21.45% (24.04% at Sep-2025) and Indian institutions 20.64% (17.41%). Fairfax, the original partner, no longer appears. **No overhang from the promoter:** the bank is a strategic holder and has not announced any plan to sell; the change in mix is foreign funds selling and Indian funds buying (our reading of the pattern data, not of any disclosed transaction).' },
] });

const RECS = ['DGGI show-cause', 'sets aside', 'Palghar', 'Ludhiana', 'ad-interim stay', 'Supreme Court'];
const R = t => GV.records.find(r => r.title.includes(t));
const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: GREEN. A bank-controlled, conservatively run insurer; the open item is an industry-wide GST dispute',
  blocks: [
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'Evidence'], wide: [2], rows: [
      ['Owner', 'GREEN', 'ICICI Bank 51.2%; regulated by both RBI (the bank) and IRDAI (the insurer)'],
      ['Management', 'GREEN', `MD & CEO ${C.management[0].name}; CFO ${C.management[1].name}; CIO Vinod Mahajan's tenure extended to Apr-2029 (board, 15-Jul-2026), continuity in investments`],
      ['Audit', 'GREEN', 'Joint auditors BSR & Co LLP and Walker Chandiok & Co LLP; unmodified opinion (Q1FY27)'],
      ['Disclosure', 'GREEN', 'Quarterly reserve triangles, catastrophe-loss history and one-offs quantified with their effect on ratios (q1deck p.25-30)'],
      ['Tax disputes', 'AMBER', '₹1,901 cr GST order on co-insurance and reinsurance commission, stayed; industry-wide (table below)'],
      ['Related parties', 'AMBER', 'ICICI Bank is both the controlling holder and a distributor (corporate agent); terms are not separately disclosed in the documents we read'],
    ], source: 'Company decks and results; exchange filings and press as dated below; GAM Research' } },
    { h: 'The record, as the sources word it' },
    { exhibit: { type: 'table', title: 'Tax and court matters to 30-Sep-2026', head: ['Date', 'Matter', 'What the source says', 'Status'], wide: [2], rows: RECS.map(R).filter(Boolean).map(r => [shortDate(r.eventDate), r.title, `${r.quote} (${host(r.src)}, ${shortDate(r.published)})`, r.status === 'alleged' ? 'Alleged (demand disputed)' : r.status === 'established' ? 'Reported as fact by the source' : 'Company statement']),
      source: 'As cited per row; research/governance.json. "Alleged" = a tax authority\'s demand that the company disputes; not established by a final order' } },
    { callout: '**How we read it.** Nothing in the record touches conduct or customers; the open item is a tax question the whole industry shares (GST on co-insurance and reinsurance commission), on which the GST Council has issued circulars and the High Court has twice intervened. If the ₹1,901 cr demand were upheld in full it would be ~11% of Jun-2026 net worth before interest (our arithmetic); we do not provide for it, as the company does not.' },
  ],
};

module.exports = { moat, quality, ownership, governance };

// Swan Corp report, part B-4: competitive advantage scorecard, earnings quality and related parties.
const X = require('./SWANCORP.ctx');
const { C, D, n0 } = X;
const F26 = C.fy26, OI = F26.otherIncomeSplit;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: one scarce asset, no moat yet',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Evidence', 'Score'], wide: [1], rows: [
      ['Scarce physical asset (shipyard)', 'India\'s largest dry dock (662m x 65m), 1.64 lakh t/yr fabrication, 600 t Goliath crane; a new yard of this size would take years and thousands of crores', 'GREEN'],
      ['Execution record (shipyard)', 'The yard failed twice (Pipavav, Reliance Naval) and has not yet delivered a new commercial ship under Swan', 'RED'],
      ['Customer access (defence)', 'One export training ship (Oman); Indian Navy capital orders go mainly to MDL, GRSE and Cochin', 'AMBER'],
      ['Contracted cash flows (LNG)', '4.5 MMTPA regas agreements with PSUs, but no FSRU and no revenue', 'AMBER'],
      ['Scale or cost (trading)', '2-3% EBITDA margins; no pricing power', 'RED'],
      ['Brand / switching costs', 'None in any segment', 'RED'],
    ], source: 'AR FY26, SDHI AR FY26, GAM Research' } },
    { callout: `**Verdict:** ${D.moat}` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: RED. Reported profit has been one-off gains for two years',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting flags', head: ['Flag', 'What we found', 'Severity'], wide: [1], rows: [
      ['Profit from one-offs', `FY25: ₹1,808 cr gain on the FSRU sale. FY26: ₹${n0(OI.investmentGain)} cr profit on sale/revaluation of investments and ₹${n0(OI.loanPrepaymentDiscount)} cr prepayment discount, against −₹204 cr EBITDA`, 'RED'],
      ['Gains booked straight to equity', 'FY25: ₹321 cr "capital reserve of new subsidiary consolidated" (SDHI acquired below the fair value of its assets) went to reserves, not profit', 'AMBER'],
      ['Segment results include other income', 'FY26 Construction/Others result ₹521 cr on ₹126 cr revenue; FY25 Energy ₹1,631 cr on ₹381 cr', 'AMBER'],
      ['Unexplained Q1FY27 equity drop', 'Segment net assets imply total equity fell ~₹570 cr in Q1FY27 while the loss was ₹36 cr; not explained in the results', 'AMBER'],
      ['Cash conversion', 'Cash from operations −₹529 cr (FY25) and −₹14 cr (FY26); debtor days 188 at Mar-26 (Screener)', 'RED'],
      ['Related-party funding', 'Interest-free loans (Hazel to SDHI ₹1,711 cr), 0.001% debentures (₹2,210 cr in Swan LNG), preference-share consideration in the Triumph-SDHI merger', 'AMBER'],
      ['Auditor', 'N. N. Jambusaria & Co. (Mumbai), reappointed for FY26-30; unmodified opinion on FY26, relying on other auditors for nine subsidiaries', 'AMBER'],
    ], source: 'AR FY25-26 notes; Q1FY27 results; Screener.in ratios' } },
    { p: `Two consequences for investors. First, the trailing P/E (~${Math.round(280.2 / 8.75)}x on FY26 EPS of ₹8.75) is meaningless; we forecast losses for FY27-29E. Second, book value (₹${n0(F26.balance.equityOwners)} cr, ~₹240 a share) is the more stable anchor, but a third of it is an LNG terminal that earns nothing and a fair-valued shipyard.` },
  ],
};

const related = {
  id: 'related', nav: 'Related parties', kicker: 'Governance', title: 'Related parties: the group runs on inter-company money',
  blocks: [
    { p: C.governance.relatedParty.replace(/Rs(?=[0-9])/g, '₹') + '. Nikhil Merchant is MD of both Swan and SDHI; Paresh Merchant is MD of Veritas. Every flow is disclosed and approved by shareholders, but the minority shareholders of SDHI, Veritas and Swan LNG sit on the other side of many of them.' },
    { exhibit: { type: 'table', title: 'Main intra-group positions at Mar-26 (₹ crore)', head: ['From', 'To', 'Instrument', 'Amount'], rows: [
      ['Swan Corp', 'Swan LNG', 'Equity 63% / preference shares / 0.001% NCDs', '496 / 130 / 2,210'],
      ['Swan Corp', 'Subsidiaries', 'Loans', n0(F26.standalone.loansToSubsidiaries)],
      ['Hazel Infra (99% Swan)', 'SDHI', 'Interest-free unsecured loan', '1,711'],
      ['Triumph Offshore (100%)', 'Swan LNG', 'Approval sought for up to ₹1,200 cr of investment in FY27', '–'],
      ['Triumph Offshore', 'SDHI', 'Merged (NCLT, Aug-2026): Swan gets 1,325 SDHI preference shares per 1,000 Triumph shares', 'net worth 1,671'],
    ], source: 'AR FY26 (standalone notes 5 and 14, AGM notice RPT tables), SDHI AR FY26 note 14.3' } },
  ],
};

module.exports = { moat, quality, related };

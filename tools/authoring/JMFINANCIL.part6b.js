// JM Financial report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./JMFINANCIL.ctx');
const { F, V, n0, n1, n2, price, rating, buyBelow, sellAbove, SOTP, feeMult, feeK, book, sh, bvSep, ROE, jpbPm } = X;
const ruleText = 'House rule (src/ratings.js): BUY if the 12-month target is at least 15% above the price, HOLD from −5% to +15%, SELL below −5%.';
const cc10 = F.avgAum[1] * 0.001 * 0.75 / F.patAttrib[1] * 100;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good investment bank inside a low-return group, priced about right, so a ${rating}`,
  blocks: [
    { callout: '**What you are buying:** a top home-grown investment bank (47% segment ROE in FY26) with a large IPO pipeline; a wealth business that has finished hiring and now has to earn on it; a fast-growing, clean affordable home lender; and a Private Markets book that has been cut by 60% and is producing cash from ARC resolutions. No equity dilution since 2020, and a rising dividend.' },
    { callout: `**What you are paying:** ₹${n1(price)} is ${n2(price / bvSep)}x our Sep-28E book and ${n1(price / F.eps[1])}x FY28E EPS for a group earning ~10-11% ROE against a ${n1(V.ke)}% cost of equity. Our sum of the parts gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): fee businesses ~₹${n0(SOTP.base.fee / sh)} a share, the rest of the group roughly ${n2((SOTP.base.pm + SOTP.base.hl + SOTP.base.tr) / (book.pm + book.hl + book.tr))}x its book.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['IPO execution picks up in H2FY27 and CACM returns to ₹80-100 cr a quarter', 'Medium', 'Q2FY27 results (due by mid-November 2026); filed-IPO pipeline'],
      ['Capital released from Private Markets (non-core run-down, ARC cash) is paid out or moved to fee businesses', 'Medium', 'Segment capital each quarter; payout'],
      ['Wealth profit per RM rises; AMC breaks even', 'Medium', 'Wealth PAT and recurring AUM each quarter'],
      ['A market price for the home-loan arm (stake sale or listing) near the Bajaj Life benchmark', 'Low-Medium', 'Board announcements (none by 30-Sep-2026)'],
      ['A share-price fall', 'Medium', `Below ~₹${n0(buyBelow)} we would be buyers`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Another large ARC or real-estate write-down (FY24: ₹847 cr)', 'Low-Medium', 'Now borne almost fully by JM\'s shareholders after the buy-outs; a ₹500 cr loss is ~₹5 of book a share'],
      ['IPO window stays shut through FY28', 'Medium', `Each ₹100 cr less CACM PAT is ~₹${n0(100 * feeMult.base / sh)} a share at ${feeMult.base}x`],
      ['Credit cycle in wholesale or LAS/MTF books', 'Low-Medium', `Each 10bp of credit cost is ~${n1(cc10)}% of FY28E profit`],
      ['Regulatory: further action on IPO or NCD financing, or NBFC payout limits tightening', 'Low', 'Fees and capital return delayed'],
      ['Wealth hiring does not pay back; key-person departures', 'Medium', 'Wealth PAT stuck near ₹100 cr; lower fee multiple'],
      ['Capital-market downturn', 'Medium', 'Hits CACM, wealth, AMC and ARC valuations at once'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On today's numbers we would turn buyers below ~₹${n0(buyBelow)} and sellers above ~₹${n0(sellAbove)}.** The 30-Sep price of ₹${n1(price)} sits inside the band, close to the buy end.`,
      `**Biggest swing factors:** the value given to home loans and Private Markets (peer or deal prices push the target to ₹160-175), the fee multiple (1x ≈ ₹${n0(feeK.base / sh)} a share) and any conglomerate discount (20% ≈ −₹${n0(SOTP.base.perShare * 0.2)}).`,
      '**Portfolio fit:** a way to own Indian capital-market activity with downside cushioned by book value; not a compounder until group ROE clears its cost of capital. Size for a bear case near {{scen.bear.tp|inr}}.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'CACM ROE, FY26', v: '47%', d: 'on 8% of group capital' },
      { k: 'Capital in Private Markets', v: '61%', d: `ROE ~${n1(ROE.pm.base)}% (our FY27-29E)` },
      { k: 'Group ROE, FY28E', v: '{{F.roe.1|pct}}', d: `cost of equity ${n1(V.ke)}%` },
      { k: 'Price ÷ Sep-28E book', v: `${n2(price / bvSep)}x`, d: `Private Markets at ${n2(jpbPm(ROE.pm.base))}x in our SOTP` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['CACM', 'Corporate Advisory and Capital Markets: investment banking (IPOs, QIPs, M&A advice), institutional equities and research.'],
      ['Private Markets', 'JM\'s name for wholesale credit (loans to developers and companies, loans against shares), distressed credit (the ARC) and investments in its own funds.'],
      ['ARC, security receipts (SRs)', 'Asset reconstruction company: buys bad loans from banks, usually paying with security receipts that are repaid from recoveries.'],
      ['ECM, IPO, QIP, NCD', 'Equity capital markets; initial public offering; qualified institutions placement; non-convertible debenture.'],
      ['AIF, PMS, MTF, LAS', 'Alternative investment fund; portfolio management service; margin trading facility; loans against shares.'],
      ['Recurring AUM, RM', 'Client assets on which fees recur (advisory, PMS, MF); relationship manager.'],
      ['NBFC, HFC', 'Non-banking financial company; housing finance company.'],
      ['NCI (minorities)', 'Non-controlling interests: the share of a subsidiary\'s profit or equity that belongs to other shareholders.'],
      ['GNPA, NNPA, credit cost', 'Gross and net non-performing assets; loan-loss provisions ÷ average loans.'],
      ['ROA, ROE, cost of equity', 'Profit ÷ average assets (here also ÷ average loans); profit ÷ average equity; the return shareholders require (here 13.7%).'],
      ['SOTP', 'Sum of the parts: each business valued separately and added up.'],
      ['P/E, P/B, justified P/B', 'Price ÷ earnings; price ÷ book; the P/B a business deserves = (ROE − growth) ÷ (cost of equity − growth).'],
      ['Residual income', 'Value = book + present value of profits above the cost of equity.'],
      ['Forward P/E', 'Price ÷ the next full financial year\'s EPS.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'aum@FY24': 'Loans ₹15,063 cr at Mar-24, before the wholesale run-down (AR FY25).',
  'aum@FY25': '−34%: wholesale and real-estate loans run down after the 2024 RBI/SEBI actions.',
  'pat@FY24': 'After the ₹846.86 cr exceptional ARC fair-value loss and impairment; ₹379 cr of the loss went to minorities, so attributable profit was ₹409.84 cr (AR FY25).',
  'provisions@FY26': 'Net write-back of ₹237 cr: provisions released on recoveries in Private Markets.',
  'otherIncome@FY24': 'Screener carries the ₹847 cr exceptional loss here.',
  'pat@FY26': 'Record ₹1,202 cr attributable, incl. ₹237 cr write-backs and ₹113 cr interest on a tax refund; operating PAT ₹1,133 cr (company).',
  'patAttrib@FY27E': 'GAM: below FY26 because write-backs are not repeated; Q1FY27 ₹292 cr.',
  'eps@FY27E': `On ${n1(X.sh)} cr shares (ESOP allotments only since 2020).`,
};

module.exports = { risks, glossary, statementNotes };

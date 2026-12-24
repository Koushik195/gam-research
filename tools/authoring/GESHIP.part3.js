// GE Shipping report, part 3: competitive advantage, capital-allocation record, earnings quality, ownership and governance.
const X = require('./GESHIP.ctx');
const { C, D, A, n0, n1, rup, CAP, b } = X;
const Q1 = C.q1fy27, G = D.governance, O = D.ownership.jun26, M = C.management, FY = A.labels;
const ix = fy => FY.indexOf(fy);

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: narrow. No pricing power; the edge is the balance sheet and the timing of ship purchases',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Evidence', 'Strength'], wide: [1], rows: [
      ['Pricing power', 'None: rates are set by a global market of thousands of owners; GE Shipping\'s 40 ships are a rounding error in it', 'None'],
      ['Cost of capital', `Net cash ₹${n0(Q1.netCashCons)} cr at Jun-2026 (USD593 mn) vs net debt of USD361 mn at the peak; can buy ships in a slump without raising equity`, 'Strong'],
      ['Timing (buy low, sell high)', `Ship-sale gains ₹${n0(A.exceptional[ix('FY25')])} cr (FY25) and ₹${n0(A.exceptional[ix('FY26')])} cr (FY26); consolidated NAV per share compounded ~${Q1.navCagr5yPct.consolidated}% a year over five years (company figure)`, 'Moderate'],
      ['Diversification', 'Four ship types plus offshore; the cycles rarely peak together (LPG on fixed charters while tankers ran spot in Q1FY27)', 'Moderate'],
      ['Offshore incumbency', 'Greatship has long-standing contracts with ONGC and won a three-year rig contract in Q1FY27; offshore order books are only 2-3% of the fleet', 'Moderate'],
      ['Scale', `40 ships, ${n0(X.FL.shippingTotal.dwt / 1e5) / 10} mn dwt, average age ${n1(X.FL.shippingTotal.age)} years: small and ageing against global listed peers`, 'Weak'],
    ], source: 'Q1FY27 presentation and call; AR FY26; Screener.in' } },
    { callout: `**So what:** ${D.moat.verdict} A moat of this kind protects the downside (the company survives troughs and buys in them) but does not let it earn above-market returns through a cycle, which is why we value it on book.` },
  ],
};

const nav = [['FY25', 1378, 1435], ['FY26', 1772, 1821], ['Jun-26', Q1.navPerShareCons[0], Q1.navPerShareCons[1]]];
const record = {
  id: 'record', nav: 'Capital-allocation record', kicker: 'Track record', title: 'The record: gives no earnings guidance; judge it on capital allocation, where it has done what it said',
  blocks: [
    { p: `Management does not forecast rates or give earnings guidance ("We are not forecasting the market. We don't give earnings guidance either", CFO, Q1FY27 call). What it does say is how it will use capital, and the record matches: borrowings fell from ₹${n0(A.borrowings[ix('FY23')])} cr (FY23) to ₹${n0(A.borrowings[b])} cr (FY26); capex stayed close to depreciation except in FY26 (₹${n0(A.capex[b])} cr, mostly second-hand replacements); dividends rose from ₹${CAP.dpsHistory.FY22} a share (FY22) to ₹${CAP.dpsHistory.FY26} (FY26); and the first open-market buyback was launched in Aug-2026 at about 0.75x NAV.` },
    { pair: [
      { type: 'column', title: 'Capex vs depreciation: replacement, not expansion (FY26 the exception)', unit: '₹ crore', x: FY.slice(-8), series: [{ name: 'Capex', values: A.capex.slice(-8), fmt: 'num' }, { name: 'Depreciation', values: A.dep.slice(-8), fmt: 'num' }], labels: 'none', source: 'Screener.in (consolidated cash flow and P&L)' },
      { type: 'column', title: 'Consolidated NAV per share: the measure management reports', unit: '₹ per share (mid-point of the company range)', x: nav.map(r => r[0]), series: [{ name: 'NAV mid-point', values: nav.map(r => Math.round((r[1] + r[2]) / 2)), fmt: 'num' }], labels: 'all', source: 'Company presentations (FY25 and FY26 from the Q4FY26 deck, Jun-26 from the Q1FY27 deck)' },
    ] },
    { exhibit: { type: 'table', title: 'What management said, and what happened', head: ['Said', 'When', 'What happened'], wide: [0, 2], rows: [
      ['Reduce debt in the up-cycle', 'FY23 onwards', `Net debt ₹${n0(A.netDebt[ix('FY22')])} cr (FY22) to net cash ₹${n0(-A.netDebt[b])} cr (FY26, Screener basis)`],
      ['Replace, not expand', 'Every call since FY24', 'Two-for-two switch trades in Q1FY27; owned revenue days flat at ~3,300-3,800 a quarter'],
      ['Return surplus cash', 'FY26 calls', 'Record ₹14.40 Q1 dividend; buyback of up to ₹900 cr approved 27-Aug-2026'],
      ['Buy when prices fall', 'Q1FY27 call', 'Not yet tested: prices are rising; this is the promise investors are paying for'],
    ], source: 'Q4FY26 and Q1FY27 calls and presentations; Screener.in' } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: `Earnings quality: clean, but ship-sale gains and currency swings moved FY26 profit by ₹${n0(A.exceptional[b])} cr and ₹${n0(433)} cr`,
  blocks: [
    { exhibit: { type: 'table', title: 'Reported vs normalised profit (consolidated, ₹ crore)', head: ['', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27'], rows: [
      ['Reported profit after tax', n0(A.pat[ix('FY25')]), n0(A.pat[b]), '505', n0(Q1.lines.pat)],
      ['Company "normalised" profit (removes currency and swap effects, tax reversals, impairment)', '2,437', '2,688', '506', '1,304'],
      ['of which gains on selling ships', n0(A.exceptional[ix('FY25')]), n0(A.exceptional[b]), '0', n0(Q1.lines.shipSaleGain)],
      { hl: true, cells: ['**Normalised profit excluding ship-sale gains**', `**${n0(2437 - A.exceptional[ix('FY25')])}**`, `**${n0(2688 - A.exceptional[b])}**`, '**506**', `**${n0(1304 - Q1.lines.shipSaleGain)}**`] },
    ], source: 'Q4FY26 and Q1FY27 presentations ("Normalised Financials" and industry-format P&L)' } },
    { exhibit: { type: 'table', title: 'Accounting flags', head: ['Item', 'What happened', 'Effect on the numbers', 'Flag'], wide: [1, 2], rows: [
      ['Gains on selling ships', `₹${n0(A.exceptional[ix('FY24')])} / ${n0(A.exceptional[ix('FY25')])} / ${n0(A.exceptional[b])} cr in FY24-26 (Screener shows them as exceptional)`, 'Part of the business model (sell old ships high), but not repeatable at this size once prices fall; we assume ₹300 cr in FY27E and ₹150 cr a year after', 'AMBER'],
      ['Currency on dollar loans and cash', 'FY26 gain ₹433 cr as the rupee fell; derivative (swap) loss ₹153 cr', 'Swings reported profit both ways; the company removes them in its normalised figures', 'Neutral'],
      ['Tax', `Tonnage tax: ~${A.taxPct[b]}% effective rate in FY26`, 'Low tax is structural for Indian shipping, not a one-off', 'GREEN'],
      ['Cash conversion', `CFO ₹${n0(A.cfo[b])} cr vs EBITDA ₹${n0(A.ebitda[b])} cr in FY26 (${n0(A.cfoToEbitda[b])}%)`, 'Profit is cash', 'GREEN'],
      ['Audit', 'Deloitte Haskins & Sells, unmodified opinion on FY26', '–', 'GREEN'],
    ], source: 'AR FY26; Q4FY26 presentation; Screener.in' } },
    { callout: '**Our accounting flag is GREEN.** Nothing is hidden and the company publishes its own normalised figures. The reader should simply know that about 15% of FY26 profit came from selling ships and that currency moves can swing a quarter by ₹100-250 cr.' },
  ],
};

const ownership = {
  id: 'ownership', nav: 'Ownership & governance', kicker: 'Ownership and governance', title: 'Ownership & governance: a family-run company with a strong independent board; governance GREEN',
  blocks: [
    { exhibit: { type: 'table', title: 'Who owns GE Shipping (categories Jun-2026; named holders Mar-2026)', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
      ['**Promoters (Sheth family)**', `${O.promoters}%`, 'Flat since Mar-2023; no pledge found'],
      ['Ravi K. Sheth (as trustee)', '11.14%', 'Non-executive director'],
      ['Bharat K. Sheth (as trustee)', '10.93%', 'Chairman and Managing Director'],
      ['Foreign institutions', `${O.fiis}%`, 'Up from 25.0% in Dec-2024'],
      ['Domestic institutions', `${O.diis}%`, 'Down from 15.2% in Dec-2024'],
      ['Public', `${O.public}%`, `${n1(O.shareholders / 1e5)} lakh shareholders`],
    ], source: 'BSE shareholding pattern via Screener.in (Jun-2026); AR FY26 note 13 (holders above 5%, 31-Mar-2026)' } },
    { p: rup(`${M.cmd}. ${M.cfo}. Board: ${M.board}. Auditor: ${M.auditor}. ${M.otherRoles}; we note it as a time commitment, not a conflict, as no transactions with the Adani group appear in GE Shipping's related-party note.`) },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Board independence', 'Nine of twelve directors independent, including Keki Mistry, Kalpana Morparia and Ranjit Pandit (lead independent)', 'GREEN'],
      ['Audit and accounts', 'Deloitte, unmodified opinion; company publishes normalised figures and NAV every quarter', 'GREEN'],
      ['Related parties', 'All in the ordinary course and at arm\'s length (AR FY26); all subsidiaries wholly owned', 'GREEN'],
      ['Shareholder returns', 'Dividends every quarter; buybacks in FY20, FY22 and 2026, promoters not tendering', 'GREEN'],
      ['Pay', 'CMD paid 121x the median employee in FY26 (a record year); high, but disclosed', 'AMBER'],
      ['Regulatory and promoter issues', 'No regulatory action, pledge or promoter dealing found in filings to 30-Sep-2026', 'GREEN'],
    ], source: 'AR FY26 (corporate governance report, related-party note, remuneration ratios); Q1FY27 presentation' } },
    { callout: `**Governance: ${G.verdict}.** It matches the cover flag. A family business with a long record of returning cash and a board that is independent in substance, not only in number.` },
  ],
};

module.exports = { moat, record, quality, ownership };

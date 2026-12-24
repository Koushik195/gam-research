// Authoring source for the Bajaj Finserv initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Basis: consolidated (Bajaj Finance and the insurers are subsidiaries); profit after minorities via BAJAJFINSV.patch.js.
// Part A (this file): chapters on reported financials. Part B: BAJAJFINSV.research.js.
// Usage: node tools/authoring/BAJAJFINSV.js
const X = require('./BAJAJFINSV.ctx');
const { fs, path, RD, C, A, SA, SQ, n0, n1, sh, price, ps, IM } = X;
const F6 = C.fy26, Q1 = C.q1fy27, DV = C.dividends.perShareAdjusted, FYS = SA.filter(a => a.fy >= 'FY18').map(a => a.fy), SA18 = SA.filter(a => a.fy >= 'FY18');
const SRC = 'Screener.in (Bajaj Finserv and Bajaj Finance consolidated); annual reports FY21-FY26; GAM Research';
const lendShare = Math.round(SA[SA.length - 1].lendEbitda / SA[SA.length - 1].ebitda * 100);

const financials = {
  id: 'trajectory', nav: 'Income and profit', kicker: 'Financials', title: 'Profit is half of Bajaj Finance\'s profit; the insurers and new businesses add almost nothing today',
  blocks: [
    { p: `Consolidated revenue was ₹${n0(F6.revenue)} cr in FY26 and profit before minorities ₹${n0(F6.patConsolidated)} cr. Half of Bajaj Finance and a quarter of the insurers belong to other shareholders, so profit attributable to Bajaj Finserv was ₹${n0(F6.patAttrib)} cr (EPS ₹${n1(F6.eps)}, +10%). **Bajaj Finance made ₹${n0(F6.bafPatAttrib)} cr for its owners; 51.3% of that is about ₹${n0(F6.bafPatAttrib * 0.5132)} cr, nearly all of Bajaj Finserv\'s profit.** Bajaj General earned ₹${n0(F6.generalPat)} cr, Bajaj Life ₹${n0(F6.lifePat)} cr (hit by the GST exemption on life policies), and the health, digital and fund businesses lost money.` },
    { pair: [
      { type: 'stacked', title: `Lending is ${lendShare}% of operating profit`, unit: 'Operating profit before cost of funds (₹ crore)', x: FYS, series: [{ name: 'Lending (Bajaj Finance)', values: SA18.map(a => Math.round(a.lendEbitda)), fmt: 'num' }, { name: 'Insurance and other', values: SA18.map(a => Math.round(a.insEbitda)), fmt: 'num' }], labels: 'none', source: SRC },
      { type: 'column', title: 'EPS: ₹61 in FY26, ₹{{F.eps.0|num}} in FY27E on our Bajaj Finance forecasts', unit: 'EPS after minorities (₹)', x: 'fin.labels', from: 'FY18', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'num' }], labels: 'all', source: 'Screener.in (split-adjusted); GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'Insurance is half the revenue but little of the profit', unit: 'Revenue, insurance and other (₹ crore)', x: FYS, series: [{ name: 'Insurance and other', values: SA18.map(a => Math.round(a.insRev)), fmt: 'num' }], labels: 'none', source: SRC + '. Premiums plus the insurers\' investment income, including policyholders\' unit-linked returns' },
      { type: 'column', title: 'Dividends to Bajaj Finserv\'s own shareholders stay token', unit: 'Dividend per share (₹, split-adjusted)', x: Object.keys(DV), series: [{ name: '₹ a share', values: Object.values(DV), fmt: 'n1' }], labels: 'all', source: 'Annual reports FY21-FY26. FY26 ₹1.50 (₹240 cr), record date 30-Jun-2026' },
    ] },
    { exhibit: { type: 'table', title: 'Quarterly results (₹ crore, consolidated, as filed)', head: ['', ...SQ.map(q => q.q)], rows: [
      ['Revenue', ...SQ.map(q => n0(q.revenue))], ['of which Bajaj Finance', ...SQ.map(q => n0(q.lendRev))], ['Interest (cost of funds)', ...SQ.map(q => n0(q.interest))], ['Profit before tax', ...SQ.map(q => n0(q.pbt))], ['Profit before minorities', ...SQ.map(q => n0(q.patBeforeMinorities))], { hl: true, cells: ['**Net profit (after minorities)**', ...SQ.map(q => `**${n0(q.pat)}**`)] },
    ], source: 'Screener.in consolidated quarterly results; Bajaj Finance consolidated revenue from its own Screener page. Q3FY26 includes the labour-code charge' } },
    { p: `**Q1FY27 (June 2026).** Revenue ₹${n0(Q1.revenue)} cr (+${Q1.revenueGrowth}%); profit attributable ₹${n0(Q1.patAttrib)} cr (+${Q1.patAttribGrowth}%; +5% before mark-to-market gains, the company says). Bajaj Finance\'s profit rose ${n0((Q1.baf.pat / Q1.baf.patPrev - 1) * 100)}% to ₹${n0(Q1.baf.pat)} cr with AUM +${Q1.baf.aumGrowth}%. Bajaj General\'s profit fell to ₹${Q1.general.pat} cr from ₹${Q1.general.patPrev} cr (combined ratio ${Q1.general.combinedRatio}%, fewer capital gains). Bajaj Life\'s value of new business almost doubled to ₹${Q1.life.vnb} cr (margin ${Q1.life.vnbMargin}%), though its accounting profit was only ₹${Q1.life.pat} cr.` },
    { callout: '**So what:** the profit line is Bajaj Finance\'s profit with a small insurance overlay. A 10% move in Bajaj Finance\'s share price changes our target by more than any plausible change in the insurers\' profit. That is why we value Bajaj Finserv on its holdings and use P/E only as a cross-check.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Where the cash goes', kicker: 'Capital allocation', title: 'Where the cash goes: into the group, not to shareholders',
  blocks: [
    { p: `The holding company has no business of its own. Its cash comes from dividends paid by Bajaj Finance and the insurers and from interest on its surplus funds (₹${n0(Q1.surplusFunds)} cr at June 2026). It pays out very little: ₹1.50 a share for FY26, ₹240 cr, about 2.4% of consolidated profit. The rest goes back into the group.` },
    { exhibit: { type: 'table', title: 'The big capital moves of FY24-FY27', head: ['When', 'Move', 'Amount (₹ cr)', 'Effect'], wide: [1, 3], rows: [
      ['Nov-2023 to Mar-2025', 'Subscribes to 15.5 lakh Bajaj Finance warrants at ₹7,670 alongside its QIP; converted in March 2025', '1,189', 'Stake 51.34% → 51.39%; keeps control above 50% after the QIP'],
      ['17-Mar-2025', 'Agrees to buy out Allianz\'s 26% of both insurers with Bajaj Holdings and Jamnalal Sons', '24,180 (group)', 'Price for 100%: ₹53,000 cr (general) and ₹40,000 cr (life)'],
      ['8-Jan-2026', 'Completes the first 23%; Bajaj Finserv itself buys 1.01% of each', '939', 'Stake 74% → 75.01%; joint venture with Allianz ends'],
      ['12-Mar-2026', 'The insurers buy back Allianz\'s last 3% with their own cash', '—', 'Stake 75.01% → 77.33% at no cost to Bajaj Finserv'],
      ['FY26', 'Funds the health, venture and fund businesses', n0(1337.5 - 1123.2 + 331 - 225 + 575 - 350), 'Bajaj Finserv Health, Ventures and the AMC; more to come for the AMC, alternates and a planned reinsurer'],
      ['Q1FY27', 'Bajaj General pays a ₹1,925 cr dividend', `~${n0(1925 * 0.7733)} to BFS`, 'Standalone net worth up to ₹11,586 cr'],
    ], source: 'Annual reports FY24-FY26 (MD&A, secretarial audit report, note 6); Q1FY27 presentation and call' } },
    { callout: '**Verdict on capital allocation: sensible for the group, thin for minorities.** The Allianz buyout was done mostly with promoter-group money (Bajaj Holdings and Jamnalal Sons), so Bajaj Finserv kept its cash and still gained 3.3 points of both insurers. But almost nothing is paid out, the new businesses keep needing capital, and Bajaj Finance has just signalled an equity raise that Bajaj Finserv may have to join to hold 51%.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'The balance sheet: a lender\'s and an insurer\'s, on top of a debt-free holding company',
  blocks: [
    { exhibit: { type: 'table', title: 'Consolidated vs holding company (₹ crore)', head: ['', 'Mar-25', 'Mar-26', 'Jun-26'], wide: [0], rows: [
      ['Consolidated borrowings (almost all Bajaj Finance)', n0(A.borrowings[A.borrowings.length - 2]), n0(A.borrowings[A.borrowings.length - 1]), 'n.a.'], ['Consolidated net worth (owners)', n0(A.netWorth[A.netWorth.length - 2]), n0(A.netWorth[A.netWorth.length - 1]), n0(Q1.netWorthConsolidated)],
      ['Holding company (standalone) net worth', n0(IM.parentNetWorth.FY25), n0(IM.parentNetWorth.FY26), n0(IM.parentNetWorth.Q1FY27)], ['Holding company surplus funds', 'n.a.', '2,393', n0(Q1.surplusFunds)], ['Holding company borrowings', 'None', 'None', 'None'],
    ], source: 'Screener.in consolidated balance sheet; FY26 annual report (secretarial audit: borrowings not applicable); Q1FY27 presentation p4' } },
    { p: `The consolidated balance sheet carries ₹${n0(A.borrowings[A.borrowings.length - 1])} cr of borrowings and large policy liabilities, because Bajaj Finance and the insurers are consolidated line by line. **None of that debt is the holding company\'s.** Bajaj Finserv itself has no borrowings; its own net worth was ₹${n0(IM.parentNetWorth.Q1FY27)} cr in June 2026, against which it carries Bajaj Finance and the insurers at their historical cost of ₹${n0(IM.costOfBafAndInsurers.FY26)} cr. At market and fair value those stakes are worth about ₹${n0(Math.round((X.pBaf.value + X.pIns.value) / 1000) * 1000)} cr.` },
    { callout: '**Solvency is not the issue at the holdco.** Bajaj Finance (regulated by RBI) and the insurers (solvency 254% and 285% in June 2026, against 150% required) carry their own risks. The question for a Bajaj Finserv shareholder is the discount: what it costs to own Bajaj Finance and the insurers through this wrapper.' },
  ],
};

module.exports = { financials, capital, balance, RD };
Object.assign(module.exports, require('./BAJAJFINSV.statements'));

if (require.main === module) {
  const B = require('./BAJAJFINSV.research'), { ownershipBase, statements } = module.exports;
  const report = { symbol: 'BAJAJFINSV', listing: 'NSE: BAJAJFINSV · BSE: 532978', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Financials & Holding companies', cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements }), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${B.rating}`);
}

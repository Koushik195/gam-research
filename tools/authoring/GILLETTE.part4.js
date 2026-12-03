// Gillette India report, part 4: earnings quality and tax disputes, ownership (named holders, Jun-2026), governance.
const X = require('./GILLETTE.ctx');
const { C, D, A, F, FY26, n0, n1, SHARES, price, mcap, ix } = X;
const TX = C.tax, CT = TX.contingent, ON = C.oneOffs, OW = D.ownership, G = C.governance, NM = C.fy25NineMonths, OIN = C.otherIncomeNote;
const T = 1 - ON.taxRate / 100, vrsEps = v => v * T / SHARES;
const rup = s => String(s ?? '').replace(/Rs ?(?=[0-9])/g, '₹');

const quality = {
  id: 'quality', nav: 'Earnings quality & tax', kicker: 'Accounting flag: GREEN, with a tax file', title: `Earnings quality: clean profits that turn into cash; the open items are ₹${n0(CT.mar26.total)} cr of disputed tax and excise claims and the prices paid to P&G`,
  blocks: [
    { p: `Reported profit is a fair picture of the business. **No exceptional items** appear on the face of the profit and loss account in any year from June-2021 to FY26. Voluntary-retirement costs are charged inside salaries: ₹${n1(ON.vrs.Jun24)} cr in the June-2024 year and ₹${n1(ON.vrs.FY26)} cr in FY26 (most of it in Q3FY26), or ₹${n1(vrsEps(ON.vrs.Jun24))} and ₹${n1(vrsEps(ON.vrs.FY26))} of EPS after tax, about 3% and 2% of the year's profit. We therefore value the stock on reported EPS and show EPS before these costs as a sensitivity. **Cash conversion is good:** cash from operations was ₹${n0(FY26.cfo)} cr in FY26 against net profit of ₹${n0(FY26.pat)} cr, after ₹66 cr more inventory. **Other income is small and plain** (₹${n1(OIN.fy26.total)} cr: ₹${n1(OIN.fy26.bankDeposits)} cr of deposit interest). The auditor (Kalyaniwalla & Mistry) gave an unmodified opinion; its two key audit matters are the accrual for trade discounts and promotions (revenue is ₹${n0(FY26.grossContracted)} cr at list less ₹${n0(FY26.tradeSpends)} cr of trade spends) and the provisions for tax disputes.` },
    { h: 'The tax and excise file' },
    { p: `Contingent liabilities, claims the company disputes and has not provided for, were ₹${n0(CT.mar26.total)} cr at Mar-26, ${n1(CT.mar26.total / TX.netWorthMar26)} times net worth and ${n1(CT.mar26.total / FY26.pat)} times FY26 profit. Three items make up most of it. **Income tax, ₹${n0(CT.mar26.incomeTax)} cr:** demands for assessment years from 2010-11 onward, at the tribunal (₹${n0(TX.disputedDues.incomeTaxItat)} cr of gross demands) and the first appellate level (₹${n0(TX.disputedDues.incomeTaxCitA)} cr); the company does not describe the issues, but for a subsidiary that buys goods and services from its parent these are normally transfer-pricing and expense-disallowance disputes. **Excise at Baddi, ₹${n0(CT.mar26.exciseBaddi)} cr:** ${rup(TX.baddi).replace(/^Excise exemption/, 'the excise exemption')} **GST input-credit mismatch, ₹${n0(CT.mar26.gstItcMismatch)} cr:** notices that the credits claimed do not match suppliers' filings; this was ₹${n0(CT.mar25.gstItcMismatch)} cr a year earlier and ₹${n0(CT.jun24.gstItcMismatch)} cr at Jun-24, so most of a very large demand was dropped or resolved in FY26 without the company saying how. Separately, ${rup(TX.antiProfiteering).replace(/^National/, 'a National')}` },
    { pair: [
      { type: 'hbar', title: `Contingent liabilities at Mar-26: ₹${n0(CT.mar26.total)} cr`, unit: '₹ crore, not provided for', x: ['Income tax', 'Excise (Baddi exemption)', 'GST input-credit mismatch', 'Delhi Development Authority demand', 'Service tax', 'Other'], series: [{ name: 'Claim', values: [CT.mar26.incomeTax, CT.mar26.exciseBaddi, CT.mar26.gstItcMismatch, CT.mar26.dda, CT.mar26.serviceTax, CT.mar26.gstIsd + CT.mar26.other].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 note 36' },
      { type: 'column', title: 'Voluntary-retirement costs inside salaries: ~2-3% of profit in the two years they occurred', unit: '₹ crore', x: ['Jun-23', 'Jun-24', 'FY25 (9m)', 'FY26'], series: [{ name: 'Voluntary-retirement cost', values: [0, ON.vrs.Jun24, 0, ON.vrs.FY26], fmt: 'n1' }], labels: 'all', source: 'AR FY2023-24 to FY26, employee-benefits note' },
    ] },
    { callout: `**Our view.** Accounting is clean (GREEN). The tax file is a real but slow-moving risk: ₹${n0(CT.mar26.total)} cr is ~₹${n0(CT.mar26.total / SHARES)} a share, ${n1(CT.mar26.total / mcap * 100)}% of the market value, against provisions of only ₹${n1(TX.provisionDisputedTax)} cr and a ₹${n0(TX.contingencyReserve)} cr contingency reserve. The Baddi case has waited at the Supreme Court since 2009. None of it is in our forecasts or the DCF. What we cannot audit from outside is the pricing of the ₹${n0(C.parent.rows.at(-1).purchaseGoods)} cr of goods and ~₹${n0(C.parent.rows.at(-1).sharedExpense + C.parent.rows.at(-1).bpo)} cr of services bought from P&G each year.` },
  ],
};

const ownership = base => ({
  ...base,
  blocks: [
    { p: `P&G holds exactly 75%, the maximum a promoter may hold in a listed Indian company, through ${OW.named[0][0].replace(' (promoter)', '')} (${OW.named[0][1]}%) and ${OW.named[1][0].replace(' (promoter)', '')} (${OW.named[1][1]}%); nothing is pledged. That leaves ${n1(OW.freeFloatShares * 100)} lakh shares (₹${n0(OW.freeFloatShares * price)} cr) for everyone else, which is why the stock trades thinly and why shareholders keep asking for a split. At 30-Jun-2026 mutual funds held ${OW.mfs}% (Nippon India ${OW.named[3][1]}%, Aditya Birla Sun Life ${OW.named[6][1]}%), insurers ${OW.insurance}% (LIC ${OW.named[2][1]}%), foreign portfolio investors ${OW.fiis}%, and ${n0(OW.holders)} holders the rest. Two non-institutional holders stand out: ${OW.named[4][0]} (${OW.named[4][1]}%) and ${OW.named[5][0]} (${OW.named[5][1]}%). ${OW.trend}` },
    { exhibit: { type: 'table', title: 'Largest shareholders, 30-Jun-2026', head: ['Holder', '% of shares', 'Value at ₹' + n0(price) + ' (₹ cr)'], rows: OW.named.map(([nm, p]) => [nm, `${p.toFixed(2)}%`, n0(p / 100 * mcap)]), source: OW.src } },
    ...base.blocks,
    { callout: '**So what:** with the promoter at the cap there is no buyback or stake-increase support, and no promoter selling either. The float is small enough that a few funds set the price; FIIs and DIIs together own only ~13%.' },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance flag: AMBER', title: 'Management and governance: a well-run P&G unit with clean books, a revolving door at the top and very little said to minority investors',
  blocks: [
    { exhibit: { type: 'table', title: 'Board and key managers (as of 30-Sep-2026)', head: ['Name', 'Role', 'Background'], wide: [2], rows: C.management.map(r => r.map(rup)), source: 'AR FY26 (corporate information, note 33, Annexure III); exchange filings' } },
    { verdicts: [
      ['Accounting and audit', 'Strong', 'No exceptional items, unmodified audit opinion, profits convert to cash, no debt.'],
      ['Capital returns', 'Strong', 'Payout of 78-120% of EPS; special dividends when cash builds; no cash hoarding and no unrelated investments.'],
      ['Related-party dealings', 'Moderate', `~40% of cost of goods and most back-office and shared costs are bought from P&G under unpublished terms; the import arrangement was put to minority shareholders once (2018). The royalty is low (~1%).`],
      ['Management continuity', 'Weak', 'P&G rotates executives: three CFOs in two years (Oct-2024, Jul-2026), three executive directors in a year, a new MD in May-2024; the MD and CFO are shared with other P&G India companies and Gillette India bears only part of their pay.'],
      ['Board independence', 'Moderate', 'Three independent directors of seven after 2026 changes, a former finance secretary in the chair; but one independent director left after 15 months (Jan-2026) and the long-serving trio retired together in Sep-2024.'],
      ['Disclosure and access', 'Weak', `${rup(G.investorAccess)} ${rup(G.disclosureGap)} No volume, price, market-share or outlet numbers are published.`],
      ['Regulatory and tax', 'Moderate', `₹${n0(CT.mar26.total)} cr of disputed claims; an anti-profiteering order (₹58 cr) under appeal; a pollution-board consent lapse at the main plant in Feb-Mar 2026, fixed within days.`],
    ], head: ['Area', 'Verdict', 'Evidence'], title: 'Governance scorecard', source: 'GAM Research, from annual reports and exchange filings' },
    { callout: `**Verdict: AMBER.** Nothing here suggests minority shareholders are being short-changed today: margins are at a record, the royalty is low and almost all profit is paid out. The amber is structural. The parent sets the prices of what it sells to and buys from Gillette India, moves the managers every two to three years, and tells the market almost nothing. The financial-year change itself was handled cleanly (comparable figures in every release), and the company kept one annual analyst call (16-Jun-2026) with questions sent in advance.` },
  ],
};

module.exports = { quality, ownership, governance, _u: { A, F, NM, ix } };

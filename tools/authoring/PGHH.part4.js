// P&G Hygiene and Health Care report, part 4: earnings quality and tax disputes, ownership, governance.
const X = require('./PGHH.ctx');
const { C, D, FY26, n0, n1, SHARES, price, mcap } = X;
const TX = C.tax, CT = TX.contingent, ON = C.oneOffs, OW = D.ownership, G = C.governance, OIN = C.otherIncomeNote, R = C.parent.rows, R24 = R.find(r => r.period === 'Jun24');
const rup = s => String(s ?? '').replace(/Rs ?(?=[0-9])/g, '₹');

const quality = {
  id: 'quality', nav: 'Earnings quality & tax', kicker: 'Accounting flag: AMBER', title: `Earnings quality: profit turns into cash, but disputed tax claims have more than doubled in three years to ₹${n0(CT.mar26.total)} cr`,
  blocks: [
    { p: `Reported profit is a fair picture. Cash from operations was ₹${n0(FY26.cfo)} cr in FY26 against net profit of ₹${n0(FY26.pat)} cr. Other income is small and plain: ₹${n1(OIN.fy26.total)} cr, of which ₹${n1(OIN.fy26.bankDeposits)} cr is deposit interest. No exceptional items are shown on the face of the accounts. A few one-off costs sit inside ordinary lines: about ₹36 cr for a tax settlement on 2010-19 and ₹${n0(ON.impairmentJun24Q)} cr for a write-down, both in the year to June 2024 (about ₹13 a share after tax), and ₹${n1(ON.vrs.FY26)} cr of voluntary-retirement cost in FY26. We value the stock on reported EPS and show EPS before these items as a sensitivity.` },
    { pair: [
      { type: 'hbar', title: `Disputed claims at Mar-26: ₹${n0(CT.mar26.total)} cr`, unit: '₹ crore, not provided for', x: ['GST (other than credit mismatch)', 'Income tax', 'Service tax', 'GST credit distribution', 'Sales tax and other'], series: [{ name: 'Claim', values: [CT.mar26.otherGst, CT.mar26.incomeTax, CT.mar26.serviceTax, CT.mar26.gstIsd, CT.mar26.salesTax + CT.mar26.tran1 + CT.mar26.other].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26, contingent-liabilities note' },
      { type: 'column', title: 'GST claims appeared in the June-2024 year', unit: '₹ crore, "other GST" claims not provided for', x: ['Jun-23', 'Jun-24', 'Mar-25', 'Mar-26'], series: [{ name: 'Other GST', values: [CT.jun23.otherGst, CT.jun24.otherGst, CT.mar25.otherGst, CT.mar26.otherGst].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Annual reports, contingent-liabilities notes' },
    ] },
    { p: `Claims the company disputes rose from ₹${n0(CT.jun23.total)} cr in June 2023 to ₹${n0(CT.mar26.total)} cr. The first jump was a set of GST claims, from almost nothing to ₹${n0(CT.jun24.otherGst)} cr in one year. The latest rise is income tax, up from ₹${n0(CT.mar25.incomeTax)} cr to ₹${n0(CT.mar26.incomeTax)} cr. The auditor's list shows ₹${n0(TX.disputedDues.incomeTaxItat)} cr of income tax before the tribunal and ₹${n0(TX.disputedDues.incomeTaxNfac)} cr at the first appeal stage. The accounts do not explain what the GST claims are about. In March 2024 the company settled one older dispute, on payments to overseas P&G companies in 2010-19, for about ₹36 cr.` },
    { callout: `**Our view: AMBER.** The audit opinion is clean and profit converts to cash. But ₹${n0(CT.mar26.total)} cr is ${n1(CT.mar26.total / TX.netWorthMar26)} times net worth and ₹${n0(CT.mar26.total / SHARES)} a share (${n1(CT.mar26.total / mcap * 100)}% of the market value), against a provision of only ₹${n1(TX.provisionDisputedTax)} cr. The auditor treats it as a key audit matter. None of it is in our forecasts or the DCF.` },
  ],
};

const ownership = base => ({
  ...base,
  blocks: [
    { p: `P&G owns 70.64%, through ${OW.named[0][0].split(' (')[0]} (${OW.named[0][1]}%) and P&G Home Products (${OW.named[1][1]}%). The second holding moved inside the group on 18-Jun-2026, when it was bought from Temple Trees Impex for ₹557 cr, about ₹8,995 a share. No shares are pledged. Domestic institutions held ${OW.diis}% at June 2026 and foreign investors only ${OW.fiis}%. One fund stands out: SBI Focused Fund passed 5% during FY26. The number of shareholders rose from 38,807 in December 2023 to ${n0(OW.holders)} in June 2026, while the share price roughly halved.` },
    { exhibit: { type: 'table', title: 'Largest shareholders we could confirm', head: ['Holder', '% of shares', 'Value at ₹' + n0(price) + ' (₹ cr)'], wide: [0], rows: OW.named.map(([nm, p]) => [nm, `${p.toFixed(2)}%`, n0(p / 100 * mcap)]), source: 'AR FY26 (Mar-2026 holdings); inter-se transfer disclosure, 19-Jun-2026. Other public holders are not named in documents we could read' } },
    ...base.blocks,
    { callout: `**So what:** P&G can buy up to 4.36% more before it reaches the 75% limit. Shareholders asked about that at the AGM and got no answer. We give it no value. The free float is ${n1(OW.freeFloatShares * 100)} lakh shares (₹${n0(OW.freeFloatShares * price)} cr), so a few funds can move the price.` },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance flag: AMBER', title: 'Management and governance: clean votes and full payouts, but most of the top team changed in 2026 and disclosure is thin',
  blocks: [
    { exhibit: { type: 'table', title: 'Board and key managers (as of 30-Sep-2026)', head: ['Name', 'Role', 'Background'], wide: [2], rows: C.management.map(r => r.map(rup)), source: 'AR FY26; exchange filings of 24-Feb, 17-Mar, 12-Jun, 1-Jul and 25-Sep-2026' } },
    { p: `**Five senior jobs changed hands in about six months:** finance, sales, feminine care, human resources and the company secretary. P&G moves managers between countries and businesses as a matter of policy, and the filings give no sign of a dispute. Still, the people now in charge of Whisper, sales and the accounts had all been in their jobs for three months or less at 30-Sep-2026, at a time when the brand is losing share.` },
    { p: `**The delisting rumour.** On 23-Sep-2026, after a sharp fall in the share price, the company told the exchanges there were "rumours relating to potential delisting and/or winding up of operations of the Company. We categorically deny this and clarify that such rumors are baseless." We treat the denial as the fact and attach no value or discount to the rumour.` },
    { verdicts: [
      ['Accounting and audit', 'Moderate', `Unmodified audit opinion and good cash conversion; disputed claims of ₹${n0(CT.mar26.total)} cr, ${n1(CT.mar26.total / TX.netWorthMar26)} times net worth.`],
      ['Capital returns', 'Strong', 'Payout of 87-97% of EPS in FY26 depending on the special; no debt and no unrelated investments.'],
      ['Related-party dealings', 'Moderate', `Large: goods, processing, royalty and services from P&G. The new Vicks contract went to a minority vote and passed with 99.98%. In the year to June 2024 the company lent ₹${n0(R24.loanGiven)} cr to a sister company; it was repaid with interest.`],
      ['Management continuity', 'Weak', 'Three CFOs in about two years; five senior roles changed in 2026.'],
      ['Board independence', 'Moderate', 'Four independent directors, but Gurcharan Das chairs the audit, nomination, stakeholder and CSR committees, and the chairman was re-appointed for another five years in 2025.'],
      ['Disclosure and access', 'Weak', rup(G.investorAccess)],
    ], head: ['Area', 'Verdict', 'Evidence'], title: 'Governance scorecard', source: "GAM Research, from AR FY26, the AGM transcript and scrutinizer's report (Sep-2026) and exchange filings" },
    { callout: `**Verdict: AMBER.** We found no sign that minority holders are being treated unfairly, and nearly all profit reaches them as dividends. The amber is for thin disclosure, a new team, and dependence on prices set inside the P&G group. The appointment of the CFO passed with 99.10% of votes; about 5% of institutional votes were against.` },
  ],
};

module.exports = { quality, ownership, governance };

// OFSS report, part 2b: the Oracle channel (parent, reseller, supplier, 72% owner) and the revenue streams (what drives
// lumpy licences, maintenance, implementation; people and productivity).
const X = require('./OFSS.ctx2');
const { C, n0, n1, SA, SQ, A26, FY26, RB, F } = X;
const OF = C.oracleFlows, cr = m => m / 10, rel = Object.entries(OF.relatedRevenueFy26RsM), relSum = rel.reduce((s, [, v]) => s + v, 0);
const cg = (k, a, b, y) => (Math.pow(a[k] / b[k], 1 / y) - 1) * 100, A22 = SA[0];
const HC = C.headcountHistory, hcY = [['FY22', 'Mar-22'], ['FY23', 'Mar-23'], ['FY24', 'Mar-24'], ['FY25', 'Mar-25'], ['FY26', 'Mar-26']];
const rpe = hcY.map(([fy, m]) => Math.round(SA.find(a => a.fy === fy).revenue * 100 / HC[m] * 10) / 10); // Rs lakh per employee

const oracle = {
  id: 'oracle', nav: 'The Oracle channel', kicker: 'Oracle', title: `Oracle is owner, reseller, supplier and the largest customer: ${FY26.customers.largestPct}% of revenue on terms nobody outside sees`,
  blocks: [
    { p: `In many countries a bank buying OFSS software signs with the local Oracle subsidiary, which then contracts OFSS (AR FY26: OFSS "contracts end customers in several countries through the local subsidiary of Oracle Corporation"). Counted as one customer, Oracle group entities were ${FY26.customers.largestPct}% of FY26 revenue (${FY26.customers.largestFy25Pct}% in FY25). Revenue from the nine Oracle entities the AR names was ₹${n0(cr(relSum))} cr, led by Oracle America (₹${n0(cr(OF.relatedRevenueFy26RsM['Oracle America']))} cr, up from ₹${n0(cr(OF.relatedRevenueFy25RsM['Oracle America']))} cr). Money also flows the other way: OFSS paid Oracle America ₹${n0(cr(OF.profFeesOracleAmericaRsM))} cr of professional fees in FY26 (₹${n0(cr(OF.profFeesOracleAmericaFy25RsM))} cr in FY25; mostly cloud infrastructure, we believe, as OFSS says professional fees rose 46% on cloud costs), Oracle India ₹${n0(cr(OF.profFeesOracleIndiaRsM))} cr, and Oracle charged ₹${n0(cr(OF.stockCompChargedByOracleRsM))} cr for stock awards to OFSS staff. And Oracle Global (Mauritius) received ₹${n0(cr(OF.dividendPaidToOracleRsM))} cr of dividends in FY26. The AR states all related-party dealings are at arm's length and Form AOC-2 lists no material contracts; it does not disclose what share of the end-customer price an Oracle reseller keeps.` },
    { pair: [
      { type: 'hbar', title: 'Revenue from named Oracle entities, FY26', unit: '₹ crore', x: rel.map(([k]) => k), series: [{ name: 'FY26', values: rel.map(([, v]) => Math.round(cr(v))), fmt: 'num' }], labels: 'all', highlight: 'Oracle America', source: 'AR FY26 note 36 (related-party transactions)' },
      { type: 'column', title: 'Cash to Oracle: dividends and fees', unit: '₹ crore, FY26', x: ['Dividends to Oracle Global', 'Fees to Oracle America', 'Fees to Oracle India', 'Stock awards charged by Oracle'], series: [{ name: 'FY26', values: [OF.dividendPaidToOracleRsM, OF.profFeesOracleAmericaRsM, OF.profFeesOracleIndiaRsM, OF.stockCompChargedByOracleRsM].map(v => Math.round(cr(v))), fmt: 'num' }], labels: 'all', source: 'AR FY26 note 36' },
    ] },
    { exhibit: { type: 'table', title: 'What the arrangement gives and costs minority shareholders', head: ['', 'For minorities', 'Against minorities'], wide: [1, 2], rows: [
      ['Reach', 'Oracle\'s sales force and contracts in 150+ countries; OFSS could not afford this alone', 'Half of revenue depends on a channel OFSS does not control'],
      ['Pricing', 'Arm\'s-length pricing is audited and tested by tax authorities', 'The reseller margin is not disclosed; the auditor lists tax uncertainties, including transfer pricing, as a key audit matter (₹3,268 cr of tax in dispute)'],
      ['Technology', 'Oracle database, cloud infrastructure and AI under the products', 'Cloud costs paid to Oracle rise as OFSS moves to subscriptions'],
      ['Capital', 'Near-100% payout; no empire-building acquisitions', 'Cash is upstreamed to the parent; no buybacks or reinvestment'],
      ['Control', 'An independent chair since Apr-2025; three independent directors', 'Oracle nominates four of eight directors; minorities cannot change strategy'],
    ], source: 'AR FY26; GAM Research' } },
    { callout: '**Why it matters for the valuation:** OFSS\'s 44-45% operating margin is earned after Oracle\'s reseller cut, whatever it is; a change in the split, in Oracle\'s cloud charges or in Oracle\'s own banking strategy would move OFSS\'s profit more than any operating lever. Nothing suggests a change is coming, but nothing obliges Oracle to keep the terms either. We treat it as a governance discount the market currently ignores.' },
  ],
};

const streams = {
  id: 'streams', nav: 'Revenue streams & people', kicker: 'Revenue streams', title: 'Licences are lumpy, maintenance compounds, implementation follows headcount; revenue per employee up 27% in four years',
  blocks: [
    { p: `Over FY22-26 licence & cloud fees grew ${n1(cg('licence', A26, A22, 4))}% a year, maintenance ${n1(cg('maintenance', A26, A22, 4))}%, product consulting ${n1(cg('prodConsulting', A26, A22, 4))}% and services ${n1(cg('services', A26, A22, 4))}%. **Licences** follow bank buying decisions: a few large core or analytics deals make a quarter, and Q2 (July-September) was the weakest licence quarter in each of the last three years (7%, 12% and 11% of products revenue in FY24-26), which is also the first quarter of Oracle's June-May fiscal year. Cloud subscriptions are inside this line and not split out. **Maintenance** is a percentage of licences sold and rises with each licence and with annual price escalations; it is the stream a licence buy-out removes. **Product consulting** (implementation and change; ${Math.round(FY26.prodConsultingFpRsM / (FY26.prodConsultingFpRsM + FY26.prodConsultingTmRsM) * 100)}% fixed price) grows with headcount and billing rates. Revenue per employee rose from ₹${n1(rpe[0])} lakh (FY22) to ₹${n1(rpe[4])} lakh (FY26), helped by the rupee and, lately, by fewer people.` },
    { pair: [
      { type: 'column', title: 'Licence & cloud fees as % of products revenue', unit: '% of products revenue, by quarter', x: SQ.map(q => q.q), series: [{ name: 'Licence share', values: SQ.map(q => q.licencePctProducts), fmt: 'pct' }], labels: 'all', source: 'OFSS press releases (supplemental metrics); Q1FY27 includes the deal (15% ex-deal)' },
      { type: 'column', title: 'Revenue per employee: ₹66 lakh to ₹84 lakh', unit: 'Revenue per year-end employee (₹ lakh)', x: hcY.map(x => x[0]), series: [{ name: 'Revenue per employee', values: rpe, fmt: 'n1' }], labels: 'all', source: 'OFSS annual reports (group headcount); Screener.in revenue' },
    ] },
    { exhibit: { type: 'table', title: 'Revenue by stream: history and our forecast (₹ crore)', head: ['Stream', 'FY22', 'FY26', 'FY22-26 a year', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...RB.streams.map((k, i) => [RB.names[k], n0(A22[k]), n0(A26[k]), `${n1(cg(k, A26, A22, 4))}%`, n0(RB.FY27E[i]), n0(RB.FY28E[i]), n0(RB.FY29E[i])]),
      { hl: true, cells: ['**Total (= model revenue)**', `**${n0(A22.revenue)}**`, `**${n0(A26.revenue)}**`, `**${n1(cg('revenue', A26, A22, 4))}%**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
      ['of which: the US-bank perpetual licence', '–', '–', '–', n0(RB.deal), '–', '–'],
    ], source: 'AR FY23-FY26 (revenue disaggregation); GAM estimates (assumptions.json revenueBuild, checked against model revenue)' } },
  ],
};

module.exports = { oracle, streams };

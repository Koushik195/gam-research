// INTELLECT report, part 3: moat, guidance record, earnings quality, ownership, governance. Forecasts in part3b (re-exported).
const X = require('./INTELLECT.ctx');
const { n0, n1, A, b, Q1, FY26, FY25, CAP, C, D, mcap, ruDays, optionsPct, capBoost } = X;
const OH = D.ownership, SH = X.M.shareholding, shAt = (k, p) => SH.rows[k][SH.periods.indexOf(p)];
const ffVal = mcap * (100 - OH.jun26.promoters) / 100;

const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Moat', title: 'Competitive position: real products and sticky clients, but a small vendor in a market of giants, and it still has to prove the products earn more than services',
  blocks: [
    { p: `Banking software is sticky: once a bank runs its payments or lending on a product, switching costs years and real risk. That is why 80-85% of Intellect's business comes from existing customers and why AMC (₹${X.ST_.fy26.amc} cr in FY26) and platform fees (₹580 cr) recur. Intellect's edge is a modern, modular stack (eMACH.ai) that lets a bank replace one piece at a time, and depth in transaction banking (iGTB) for large banks. Its weakness is size: Oracle Financial Services, Temenos, Infosys Finacle and TCS BaNCS each have far larger installed bases and balance sheets, and banks buying a core system for 15 years care about the vendor still being there.` },
    { exhibit: { type: 'table', title: 'Where Intellect is strong, and where the moat is thin', head: ['Factor', 'Evidence', 'Verdict'], wide: [1], rows: [
      ['Product IP', 'Four product lines rebuilt on eMACH.ai (700+ microservices, 3,061 APIs); 528 patent filings around Purple Fabric (management)', 'Strong'],
      ['Recurring revenue', `Platform + AMC ₹${580 + 570} cr (38% of FY26 revenue); ARR ₹${n0(FY26.arrQ4)} cr`, 'Good, rising'],
      ['Client stickiness', 'No client above 10% of FY26 revenue; 80-85% of business from existing clients', 'Strong'],
      ['Profit per rupee of revenue', `EBITDA margin ${n1(A.ebitdaMargin[b])}% vs Oracle Financial Services ${X.P.OFSS.ebitdaMargin}%; ROE ${X.P.INTELLECT.roe}% vs ${X.P.OFSS.roe}%`, 'Weak'],
      ['Scale and competition', 'Revenue about 40% of OFSS\'s; competes with Temenos, Finacle, BaNCS, cloud-native start-ups and, in AI, with the hyperscalers', 'Thin'],
    ], source: 'Company presentations and AR FY26; asof-peers (Screener.in, 30-Sep-2026); GAM Research' } },
    { callout: '**Our view:** the products are good enough to win (the deal count says so), but Intellect has not yet shown that a product company earns product-company margins. OFSS earns 45% on a mature product it no longer has to sell hard; Intellect spends heavily to sell and install new ones. The moat protects revenue; it does not yet protect margins.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Guidance record', kicker: 'Credibility', title: 'Guidance record: growth promises met (with help from Central 1 and the rupee); margin and profit aims keep slipping',
  blocks: [
    { exhibit: { type: 'table', title: 'What management said, and what happened', head: ['Date', 'What was said', 'Outcome'], wide: [1, 2], rows: C.guidanceHistory.map(g => [X.shortDate(g.date), g.said, g.outcome]), source: 'Earnings calls (Q1FY26, Q3FY26, Q4FY26, Q1FY27)' } },
    { p: 'Intellect does not give formal guidance; it says it "designs for 20% growth" and aims for 20-25% EBITDA margins. On growth it has delivered: FY26 revenue +22% (16-17% in constant currency) and Q1FY27 +21%. On margins and profit it has not: EBITDA on revenue has stayed at 19-22% since FY23, and the aim of ₹1,000 cr PBT in about three years (said in Aug-2025) needs PBT to double from ₹493 cr in FY26 by FY28. No broker we read forecasts that (Choice, the most bullish, implies ~₹900 cr in FY28E). We take the growth talk at a discount and the profit aim as an aspiration.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: `Earnings quality: profit is real but cash arrives late; receivables and unbilled revenue are ${n0(ruDays(FY26))} days of revenue`,
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings quality checks', head: ['Check', 'Finding', 'Verdict'], wide: [1], rows: [
      ['Cash conversion', `Operating cash flow ₹${n0(A.cfo[b])} cr in FY26 = ${Math.round(A.cfo[b] / A.pat[b] * 100)}% of profit; free cash flow after capitalised development ₹${n0(A.cfo[b] - A.capex[b])} cr (${Math.round((A.cfo[b] - A.capex[b]) / A.pat[b] * 100)}%); FY23 only ₹${n0(A.cfo[b - 3])} cr`, 'Adequate'],
      ['Receivables and unbilled', `₹${n0(FY26.receivables)} cr billed (₹${n0(FY26.receivablesNonCurrent)} cr due after a year) + ₹${n0(FY26.contractAssets)} cr unbilled = ${n0(ruDays(FY26))} days (${n0(ruDays(FY25))} in FY25); company DSO ${FY26.dso} days excludes amounts not yet due`, 'Weak'],
      ['Write-offs and provisions', `Bad debts and unbilled revenue written off ₹${n1(FY26.badDebtsWrittenOff)} cr in FY26 (₹${n1(FY25.badDebtsWrittenOff)} cr in FY25); loss allowance on unbilled revenue ₹${n1(FY26.eclOnContractAssets)} cr (₹${n1(FY25.eclOnContractAssets)} cr)`, 'Watch'],
      ['Capitalised development', `₹${n1(CAP.additions[2])} cr capitalised vs ₹${n1(CAP.amortisation[2])} cr amortised: lift to pre-tax profit +₹${n1(capBoost[2])} cr (+₹${n1(capBoost[0])} cr in FY24)`, 'Fine, shrinking'],
      ['Other income', `₹${n1(FY26.otherIncomeCo)} cr in FY26 incl. an FX gain of ₹${n1(FY26.oi.fx)} cr as the rupee fell (₹${n1(FY25.oi.fx)} cr in FY25): ${n0(FY26.oi.fx / FY26.pbtPreExc * 100)}% of PBT`, 'Strip FX'],
      ['Exceptional item', `Labour Codes gratuity ₹${n1(FY26.exceptionalPreTax)} cr (₹${n1(FY26.exceptionalPostTax)} cr after tax) in Q3FY26`, 'One-off'],
      ['Share-based pay', `₹${n1(FY26.esopCost)} cr in FY26 (1.8% of revenue), inside costs; options outstanding ${n1(optionsPct)}% of shares at ₹5-30 strikes; diluted EPS ₹${FY26.epsDilutedAR} vs basic ₹${FY26.epsBasicAR}`, 'Real cost'],
      ['Audit', 'MSKC & Associates; key audit matter: revenue on licence and implementation contracts (performance obligations, percentage of completion)', 'Clean'],
    ], source: 'AR FY25 and FY26 (notes on receivables, contract assets, other income, other expenses, share-based payments, intangibles); Screener.in; GAM Research' } },
    { callout: `**Our read:** nothing here suggests the profit is invented, but it is slow to turn into cash. Fixed-price implementation is recognised as work progresses and billed at milestones, so unbilled revenue builds; some banks pay over years (₹${n0(FY26.receivablesNonCurrent)} cr non-current, up from ₹53 cr at Mar-24). Over FY22-FY26 free cash flow was ${Math.round((A.cfo.slice(b - 4).reduce((s, x) => s + x, 0) - A.capex.slice(b - 4).reduce((s, x) => s + x, 0)) / A.pat.slice(b - 4).reduce((s, x) => s + x, 0) * 100)}% of profit. Our forecasts hold working capital at 27% of revenue; any improvement would be upside.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `Arun Jain and his group hold ${OH.jun26.promoters}% (Jun-2026): Polaris Banyan Holding 22.81%, Arun Jain 5.41% and Arun Jain HUF 1.51% (Mar-2026). ${OH.pledge} The stake has drifted down from 30.4% (Dec-2023) only because ESOP allotments added shares (13.68 cr in Mar-2024 to 14.02 cr in Jun-2026); the promoters have not sold. Amansa Holdings held ${OH.largeHolders[0].pctMar26}%. Free float is ~₹${n0(ffVal)} cr at the ${X.ASOF_TXT} close.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding, Dec-2023 vs Jun-2026', head: ['Holder', 'Dec-2023', 'Mar-2026', 'Jun-2026'], rows: [['Promoter group', 'Promoters'], ['Foreign institutions', 'FIIs'], ['Domestic institutions', 'DIIs'], ['Public (incl. retail)', 'Public']].map(([n, k]) => [n, ...['Dec 2023', 'Mar 2026', 'Jun 2026'].map(p => `${shAt(k, p)}%`)]), source: 'BSE shareholding patterns via Screener.in' } },
  { callout: `**Our read:** a founder with ~30% and no pledge is a good alignment; Arun Jain takes no salary. Foreign investors cut from 27.8% (Jun-25) to 23.5% (Jun-26) as the stock fell; domestic funds hold only ${OH.jun26.dii}%, so the stock has few natural buyers if foreign selling continues. ESOP dilution runs at about 0.6% a year.` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: founder-run, clean audit, small related-party dealings with a loss-making associate',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role'], wide: [1], rows: C.management.map(m => [m.name, m.role]), source: 'AR FY26; Q4FY26 and Q1FY27 presentations' } },
    { verdicts: [
      ['Board', 'Medium', 'Founder Arun Jain is Chairman and MD; independent directors include Andrew England, Abhay Gupte, Vijaya Sampath, Ambrish Jain (audit committee chair) and Shivakumar Dega (from Jan-2026).', 'Founder-led; succession is not visible.'],
      ['Related parties', 'Watch', 'Adrenalin eSystems (associate, HR software): Intellect bought ₹10.8 cr of software development from it in FY26 (₹7.8 cr in FY25) and had ₹4.2 cr of loans and advances to it; its losses are recognised only up to the carrying value. Polaris Banyan (promoter company) and Maveric Systems: small rent items (under ₹1 cr).', 'Small, but founder-linked dealings deserve scrutiny.'],
      ['Audit and accounts', 'Good', 'MSKC & Associates LLP; unmodified opinion; key audit matter on licence and implementation revenue.', 'No red flags found.'],
      ['Guidance', 'Mixed', 'Growth "designs" met; margin and PBT aims missed or distant (see Guidance record).', 'Discount the profit aims.'],
      ['Pay', 'Good', 'Arun Jain takes no remuneration; whole-time director Anil Kumar Verma 7.6x the median employee.', 'Aligned.'],
      ['Capital allocation', 'Fair', '₹7 a share dividend for two years; no debt; one nil-cost acquisition (Central 1); development spend capitalised at ~40%.', 'Conservative; cash builds slowly.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (board report, related parties note, remuneration ratios); calls; GAM Research' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance, ...require('./INTELLECT.part3b') };

// Star Health report, part 3: underwriting (claims and costs), distribution and growth, investments and the Ind AS switch.
const X = require('./STARHEALTH.ctx');
const { C, K, Q1, AS, F, n0, n1, n2, patNorm27 } = X;
const DECK = 'Company investor presentations FY26 and Q1FY27 (Ind AS); Q4FY26 call';

const underwriting = {
  id: 'underwriting', nav: 'Claims & costs', kicker: 'Underwriting', title: `Claims ratio down from 69.8% to ${Q1.lossRatio}% in five quarters; the combined ratio is below 100% again, but only just`,
  blocks: [
    { p: `Star Health's underwriting swung from a ₹151 cr loss in FY25 to a ₹198 cr profit in FY26 and ₹${Q1.uw} cr in Q1FY27 alone (₹${Q1.uwPrev} cr a year earlier). Claims fell from 69.8% of insurance revenue in FY25 to 68.2% in FY26 and ${Q1.lossRatio}% in Q1FY27 (${Q1.lossRatioPrev}% in Q1FY26). Management credits analytics-led pricing, tighter underwriting, a shift to preferred segments and geographies, fraud, waste and abuse controls, and wellness programmes (Q4FY26 call); retail claims ratios improved by 0.8, 1 and 3 points YoY in Q2, Q3 and Q4 FY26. Expenses (commissions, running costs and the insurance finance charge) were 30.7% of insurance revenue in FY26 and 30.3% in Q1FY27; GST and the labour code added about ₹80 cr of cost in FY26 (Q4FY26 call).` },
    { pair: [
      { type: 'column', title: 'Underwriting result: loss to profit', unit: 'Ind AS underwriting result (₹ crore)', x: ['FY25', 'FY26', 'Q1FY26', 'Q1FY27'], series: [{ name: 'Underwriting result', values: [-151, 198, Q1.uwPrev, Q1.uw], fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.5, 7' },
      { type: 'line', title: 'Claims and expense ratios, with our forecasts', unit: '% of insurance revenue; FY27-29E GAM', x: ['FY25', 'FY26', 'Q1FY27', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Claims ratio', values: [69.8, 68.2, Q1.lossRatio, ...AS.lossRatio], fmt: 'pct' }, { name: 'Expense ratio', values: [31.1, 30.7, 30.3, ...AS.expenseRatio], fmt: 'pct' }], labels: 'all', min: 25, max: 75, source: `${DECK}; GAM estimates` },
    ] },
    { callout: `**Our forecast is not heroic but leaves little room.** We hold the claims ratio at ${AS.lossRatio[0]}% in FY27E (near Q1) and let it drift to ${AS.lossRatio[2]}% by FY29E; expenses ease 0.2 points a year. That is a combined ratio of 98.1%, an underwriting margin of ~2%: ₹{{F.uwResult.0|num}} / {{F.uwResult.1|num}} / {{F.uwResult.2|num}} cr (FY27-29E). Q2 is seasonally the worst claims quarter (monsoon infections), as Emkay warns. Each point of claims ratio is worth ~₹240 cr of pre-tax profit in FY28E (~₹180 cr after tax, ~10% of our FY28E profit): the claims ratio and the investment yield drive nearly all the forecast risk.` },
  ],
};

const growth = {
  id: 'growth', nav: 'Distribution & growth', kicker: 'Growth', title: `Premium +${Q1.gwpGrowth}% in Q1FY27: agents and the direct channel are doing the work`,
  blocks: [
    { p: `The agency force grew from 7.8 lakh (Mar-2025) to 8.3 lakh (Mar-2026) and 8.5 lakh (Jun-2026), with 20,000 added in Q1FY27; management aims for "a million agents in the next two years" (Q4FY26 call). Retail fresh premium rose ${Q1.retailFreshGrowth}% in Q1FY27: agency +${Q1.agencyFreshGrowth}%, digital direct +${Q1.d2cFreshGrowth}% (from a small base; 11% of retail fresh), partnerships +33% (Q1FY27 deck p.13). Persistency (renewal premium kept) was ${Q1.persistency}% in Q1FY27. Gross written premium (1/n) was ₹${n0(Q1.gwp)} cr in Q1FY27, +${Q1.gwpGrowth}%.` },
    { pair: [
      { type: 'column', title: 'Agents: 7.8 lakh to 8.5 lakh in 15 months', unit: 'Agency force (lakh)', x: ['Mar-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Agents', values: [7.8, 8.3, 8.5], fmt: 'n1' }], labels: 'all', source: 'Q1FY27 deck p.14' },
      { type: 'column', title: 'Our premium forecast: growth slows as the GST boost fades', unit: 'GWP 1/n (₹ crore); FY27-29E GAM', x: ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'GWP', values: [15254, 16716, 18606, ...F.gwp], fmt: 'num' }], labels: 'all', source: `${DECK}; GAM estimates` },
    ] },
    { callout: `**Our view.** We assume GWP growth of ${AS.gwpGrowth.join('% / ')}% (FY27-29E). The GST exemption lifts FY27 (Q1 +${Q1.gwpGrowth}%), but from Q3FY27 the comparison base includes the post-GST surge; mid-teens after that is in line with the retail market. JM expects growth "toward 20%" as claims improve (29-Apr-2026); we do not assume it.` },
  ],
};

const invest = {
  id: 'investments', nav: 'Investments & Ind AS', kicker: 'Investments and accounting', title: 'Ind AS adds a structural uplift and a new source of noise: equity marks now hit profit',
  blocks: [
    { p: `Two things changed with Ind AS 117. **Structural:** commissions on new policies are spread over the cover period instead of being expensed at once (deferred acquisition cost, +₹633 cr in FY26), which lifts profit most when fresh business grows fast. **Noise:** gains and losses on the equity book (18% of investments) now run through profit. In FY26 they were −₹127 cr, of which −₹558 cr in Q4 (a reported loss of ₹55 cr for the quarter); in Q1FY27 +₹${Q1.mtm} cr. To show the underlying trend the company now publishes **normalised profit** at an 8% portfolio yield: ₹1,034 cr FY24, ₹840 cr FY25, ₹1,222 cr FY26 (+45%), and ₹${Q1.patNorm} cr in Q1FY27 vs ₹${Q1.patNormPrev} cr.` },
    { exhibit: { type: 'table', title: 'IGAAP to Ind AS: what changes profit (₹ crore)', head: ['', 'FY25', 'FY26'], rows: [
      ['Profit as per IGAAP', '646', '557'], ['Deferred acquisition cost (net)', '+286', '+633'], ['Unrealised gain / (loss) on investments and ECL', '−19', '−138'], ['Claims risk adjustment', '−57', '−33'], ['Employee benefits; leases', '−17', '+17'], ['Tax', '−52', '−126'], { hl: true, cells: ['**Profit as per Ind AS**', '**787**', '**911**'] },
    ], source: 'FY26 investor presentation p.24 (audited by the joint statutory auditors)' } },
    { callout: `**Which profit do we value?** The street (MOSL, Emkay, JM) now forecasts reported Ind AS profit. Our forecasts are Ind AS with an 8% yield after FY27, so FY28E-FY29E are effectively normalised; FY27E (₹{{F.pat.0|num}} cr) includes Q1's ₹${Q1.mtm} cr mark-to-market gain (normalised ₹${n0(patNorm27)} cr). Solvency is still measured on IGAAP-based rules and is unaffected; so is cash.` },
  ],
};

module.exports = { underwriting, growth, invest };

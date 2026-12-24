// Bandhan Bank report, part 4b: competitive advantage scorecard, Q1FY27 and guidance, earnings quality.
const X = require('./BANDHANBNK.ctx');
const { C, F, A, b, n0, n1, Q1, G, ppopRep, ciRep, ppop26 } = X;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real one in eastern micro-loans, none yet in the books it is growing',
  blocks: [
    { p: 'A bank\'s moat shows up as a lasting gap between what it earns and what it pays for money, staff and bad debts, through a cycle. Bandhan\'s record is two collapses in five years, so we test where its edge is and how far it carries into the new mix.' },
    { verdicts: [
      ['Micro-loan origination and collection in the east', 'Advantage', '~4,400 EEB banking units, ~1.3 crore active micro-borrowers (Jun-26), two decades of group lending; 96% of the portfolio with borrowers who owe at most two other lenders.', 'Real but cyclical: it did not stop losses of ~3% of advances in FY25-FY26.'],
      ['Deposit franchise', 'Disadvantage', `CASA ${Q1.casa}% (39.3% at Mar-23); 74% retail deposits; cost of funds 6.4%.`, 'Large but expensive; the gap to the big private banks is not closing.'],
      ['Housing (ex-Gruh)', 'Parity', '₹34,540 cr book, growing ~6% a year; affordable-housing niche from Gruh.', 'Steady, low-return; no pricing power.'],
      ['Wholesale and retail lending', 'Disadvantage', 'Wholesale +38%, retail +45% YoY from small bases; competes head-on with the large banks.', 'Growth bought on price; credit record unproven through a cycle.'],
      ['Cost', 'Disadvantage', `Opex 4.3% of assets in Q1FY27 (plan was 4.2%); cost-to-income ${C.quarterlyKpis.find(r => r.q === 'Q1FY27').costToIncome}%; tech cost +65% YoY.`, 'The branch-heavy micro-loan model is expensive; the secured books do not need it.'],
    ], head: ['Source of advantage', 'Verdict', 'Evidence', 'Durability'], title: 'Moat scorecard', source: 'Q1FY27 presentation p4-26 and call; Q4FY23-Q4FY26 presentations; GAM Research' },
    { callout: '**Honest verdict:** Bandhan has a moat in eastern micro-loans: reach and know-how nobody else has at its scale. But that moat produced boom-bust earnings, and the bank is deliberately shrinking it. In the businesses it is growing, it has no edge we can see over larger, cheaper-funded banks. Until the secured books earn a decent return on their own, we treat Bandhan as a no-moat mid-size bank with a cyclical micro-loan engine attached.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: profit +35%, credit cost down, but the ROA goal cut by 40bp',
  blocks: [
    { p: `Q1FY27 (Apr-Jun 2026): NII +5.9% to ₹${n0(Q1.nii)} cr, other income −17% to ₹${n0(Q1.otherIncome)} cr (Q1FY26 had ~₹250 cr of treasury gains; without them +22%), operating expenses +19% to ₹${n0(Q1.opex)} cr (incl. a ₹${Q1.gratuityOneOff} cr one-off gratuity provision under the new wage code), operating profit −19% to ₹${n0(Q1.ppop)} cr, provisions −41% to ₹${n0(Q1.provisions)} cr, profit +35% to ₹${n0(Q1.pat)} cr. ROA 1.0%, ROE 7.7%. Gross advances +16.4%, deposits +6.6%.` },
    { exhibit: { type: 'table', title: 'Guidance vs Q1 and our forecast', head: ['Metric', 'Guidance (Apr / Jul 2026)', 'Q1FY27 actual', 'GAM FY27E'], wide: [1], rows: [
      ['ROA, exit Q4FY27', G.roaExitQ4FY27.split(':')[0], '1.0% (annualised)', '{{F.roa.0|pct}} for the year on total assets'],
      ['Loan growth FY27', G.loanGrowthFY27, '+16.4% YoY (gross)', '{{F.aumGrowth.0|pct}} (net advances)'],
      ['Credit cost', G.creditCost, '1.8% (company basis)', '{{F.creditCost.0|pct}} of average net advances'],
      ['Opex', G.opex, '4.3% of assets', '{{F.opexPct.0|pct}} of average advances'],
      ['NIM', G.nim, '6.2%', '{{F.nim.0|pct}} (NII ÷ average advances)'],
    ], source: 'Q4FY26 call (28-Apr-2026), Q1FY27 call (21-Jul-2026), JM Financial (22-Jul-2026); GAM estimates' } },
    { p: `**Why the ROA goal was cut.** The MD & CEO blamed external factors: "the energy crisis because of the continuous Middle East war and also the unpredictable monsoon", plus costlier deposits and a 65% rise in tech costs. Asked by Nomura what explained the 40bp cut beyond margins, management pointed to opex (planned at 4.2% of assets, already 4.3%) and said the NIM benefit of rate cuts would come later than expected. Our FY27E profit of ₹${n0(F.pat[0])} cr needs ~₹${n0((F.pat[0] - Q1.pat) / 3)} cr a quarter for the rest of the year (Q1: ₹${n0(Q1.pat)} cr).` },
  ],
};

const earningsQuality = {
  id: 'earningsquality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: reported profit has leaned on one-offs and ARC sales',
  blocks: [
    { bullets: [
      '**One-off income:** FY25 other income included ₹536 cr of CGFMU claims and ₹52 cr of Assam government claims (~16% of FY25 profit before tax); FY26 had ₹301 cr of treasury gains; ₹145 cr of FY26 other income was provision released on ARC security receipts.',
      '**ARC sales and write-offs:** ₹2,320 cr of NPAs sold to an ARC in Q4FY23, ₹720 cr in Q3FY24, ₹2,600 cr in Q3FY26; a ₹3,850 cr technical write-off in Q4FY24. These cut reported GNPA (3.1% now; 85.9% coverage counting write-offs) and move future recoveries into other income.',
      '**Provisions on a moving base:** credit cost on the bank\'s basis includes standard-asset provisions; additional standard provisions of ₹490 cr are held on EEB (Jun-26), a buffer the bank can release.',
      `**Cost:** a ₹${Q1.gratuityOneOff} cr one-off gratuity charge in Q1FY27 and ₹73 cr of extra staff cost in Q4FY26 (management).`,
    ] },
    { callout: `**Accounting flag AMBER:** nothing we found is improper, and the auditors' and RBI's views are not in our sources (gap). But reported profit has repeatedly been helped by items outside the core lending margin (guarantee claims, ARC releases, treasury gains), and the bank's GNPA ratio moves with ARC sales. We forecast other income without one-offs beyond ~₹200 cr a year of treasury gains. Reported pre-provision profit was ₹${n0(ppop26)} cr in FY26; we forecast ₹${n0(ppopRep[0])} cr for FY27E (cost-to-income ${n1(ciRep[0])}%).` },
  ],
};

module.exports = { moat, guidance, earningsQuality };

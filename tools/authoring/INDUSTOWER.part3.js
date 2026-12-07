// Indus Towers report, part 3: tower economics (tenancy, leases), the Vodafone Idea chapter, moat.
const X = require('./INDUSTOWER.ctx');
const { C, SA, QS, Q1, F, n0, n1, yr } = X;
const FY = C.fy26, QC = C.q1fy27;
const ebitdaal = FY.ebitdaCo - FY.leasePrincipal - FY.leaseInterest;

const economics = {
  id: 'economics', nav: 'Tower economics & leases', kicker: 'Tower economics', title: 'Tenancy is the lever: the sharing factor fell from 1.81 to 1.62 as Indus built for Airtel',
  blocks: [
    { p: `A tower costs about the same to run with one tenant or three, so each extra tenant is mostly profit. Indus's sharing factor (tenants per tower) was ${SA.map(a => `${a.fy} ${a.closingSF}`).join(', ')} and ${QC.closingSF} at Jun-2026. It fell because Indus added ${n0(Q1.towers - SA[0].towers)} towers since Mar-2022 against ${n0(Q1.colos - SA[0].colos)} tenancies: many new towers start with one tenant (Airtel). In Q1FY27 the incremental ratio was ~${QC.incrementalSF} (4,236 tenancies on 3,097 towers). The CFO expects co-location additions to keep outpacing tower additions, "subject to the capital infusion" of Vodafone Idea, and says new single-tenant towers still earn their cost of capital.` },
    { pair: [
      { type: 'column', title: 'Net additions each year: towers vs tenancies', unit: 'Net additions (thousand)', x: SA.slice(1).map(a => a.fy), series: [{ name: 'Towers', values: SA.slice(1).map((a, i) => Math.round((a.towers - SA[i].towers) / 100) / 10), fmt: 'n1' }, { name: 'Co-locations', values: SA.slice(1).map((a, i) => Math.round((a.colos - SA[i].colos) / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'AR FY26 five-year snapshot (FY25 towers include ~10,000 bought from Airtel)' },
      { type: 'column', title: 'Maintenance capex: ₹800 cr (FY22) → ₹2,180 cr (FY26)', unit: '₹ crore', x: SA.map(a => a.fy), series: [{ name: 'Maintenance & corporate capex', values: SA.map(a => a.maintCapex), fmt: 'num' }, { name: 'Total capex (company)', values: SA.map(a => a.capexCo), fmt: 'num' }], labels: 'none', source: 'AR FY26 five-year snapshot' },
    ] },
    { h: 'Leases: why EBITDA and EV must be on the same basis' },
    { p: `Indus rents the land and rooftops under most towers. Under Ind AS 116 those rents are not an operating cost: they become depreciation of "right-of-use" assets and interest on lease liabilities. So reported EBITDA is higher than the cash the towers earn after rent, and the balance sheet carries ₹${n0(FY.leaseLiab)} cr of lease liabilities. In FY26 lease payments were ₹${n0(FY.leasePrincipal + FY.leaseInterest)} cr (principal ₹${n0(FY.leasePrincipal)} cr, interest ₹${n0(FY.leaseInterest)} cr), so EBITDA after leases was ~₹${n0(ebitdaal)} cr against reported ₹${n0(FY.ebitdaCo)} cr. Brokers differ: Nomura quotes EV/EBITDA on the reported basis, Motilal Oswal on the pre-Ind AS basis (EBITDA after leases, EV without lease liabilities). We stay on the reported basis everywhere: EBITDA before lease rents, and EV and net debt that include lease liabilities; our forecast capex includes new leases (right-of-use additions, ₹${n0(FY.rouAdditions)} cr in FY26) so the cash cost of leases is not lost.` },
    { exhibit: { type: 'table', title: 'FY26 on the two bases (₹ crore)', head: ['', 'Reported (Ind AS 116)', 'Pre-Ind AS (after leases)'], rows: [
      ['EBITDA (company)', n0(FY.ebitdaCo), `${n0(ebitdaal)} (less ₹${n0(FY.leasePrincipal + FY.leaseInterest)} cr lease payments)`],
      ['Net debt / (net cash) at Mar-26', n0(FY.leaseLiab - FY.netCashExLease), `(${n0(FY.netCashExLease)})`],
      ['Net debt ÷ EBITDA', '0.85x', 'net cash'],
    ], source: 'AR FY26 (P&L, note 19 leases, cash-flow statement, five-year snapshot)' } },
  ],
};

const vi = {
  id: 'vi', nav: 'The Vodafone Idea question', kicker: 'Customer risk', title: 'Vodafone Idea: a ₹5,308 cr provision in FY23, a ₹5,077 cr write-back in FY25, and still the swing factor',
  blocks: [
    { p: 'Vodafone Idea (Vi) is Indus\'s second-largest customer (its share is not disclosed). When Vi could not pay its rent in FY22-23, Indus provided ₹5,308 cr for doubtful receivables in FY23 and impaired ₹493 cr of Vi-related revenue-equalisation assets; it stopped paying dividends after FY22. As Vi raised money in 2024, it paid the arrears and Indus wrote back ₹5,077 cr in FY25 (₹1,077 cr in Q2 and ₹3,024 cr in Q3 among them). Write-backs since then are small: ₹256 cr in FY26 (₹88 cr in Q1FY26) and none disclosed in Q1FY27. Receivable days fell from ~100 (FY21) to 55 (FY26).' },
    { exhibit: { type: 'table', title: 'Vi\'s position at 30-Sep-2026 (as published)', head: ['Item', 'What we know', 'Source'], wide: [1], rows: [
      ['AGR dues', 'Frozen at ₹87,695 cr with a moratorium (Cabinet, Dec-2025), then cut 27% to ₹64,046 cr, repayable in instalments to FY41 (DoT, 30-Apr-2026)', 'Business Today, 30-Apr-2026'],
      ['Bank funding', 'SBI-led consortium agreed ~$3.5bn of debt for network upgrades; Kumar Mangalam Birla to remain chairman through the ~10-year loan; agreed, not yet disbursed', 'Business Today (Bloomberg), 11-Sep-2026'],
      ['Operations', 'Q1FY27 revenue ₹11,689 cr, net loss ₹3,754 cr, 193.1 mn subscribers', 'Business Today, 11-Sep-2026'],
      ['Indus\'s order book', 'Firm for 3-4 quarters "irrespective of what the funding situation is" (CEO); co-location growth depends on Vi\'s capital infusion (CFO)', 'Q1FY27 call, 28-Jul-2026'],
      ['Security for Indus', 'No payment-security package after Vodafone Group\'s exit was found in sources dated before 30-Sep-2026; Vi pays monthly', 'Gap (see data gaps)'],
    ], source: 'As listed' } },
    { callout: '**How we treat it:** our history and multiple use EBITDA before Vi provisions and write-backs (house practice for one-offs; the reported-EBITDA median is a sensitivity row). Our forecasts assume no new provisions and no further write-backs. The bear case (Vi funding stalls, Jio exits, renewal discounts) cuts revenue growth to ~2-3% and margins to ~51-52%. A renewed Vi default would bring provisions back, as in FY23: every ₹1,000 cr of provision is ~₹2.8 of EPS for that year (~10% of a year\'s EPS), but would not by itself change our EV/EBITDA value unless it reflected lost tenancies.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: scale and an anchor owner; but three customers, flat rents and renewals cap the moat',
  blocks: [
    { verdicts: [
      ['Scale and sites', 'Strong', `${n0(Q1.towers)} towers in all 22 circles; the largest independent portfolio; tenants avoid moving antennas once installed.`, 'Hard to replicate quickly.'],
      ['Anchor owner', 'Strong', 'Airtel (51.26%) routes its rollout and moves expired third-party sites to Indus (Q1FY27 call).', 'Dependable demand, but on Airtel\'s terms.'],
      ['Pricing power', 'Weak', 'Revenue per tenant fell from ₹44,264 (FY22) to ₹41,082 (Q1FY27); renewal discounts are part of the framework (CFO).', 'Rents do not rise with data traffic.'],
      ['Customer concentration', 'Weak', 'Three private operators; Airtel 60% of revenue; Vi\'s distress cost ₹5,308 cr in FY23; Jio largely self-hosted.', 'Any one customer can move the numbers.'],
      ['Cost position', 'Good', 'Solar at ~46,000 sites, diesel −13% YoY in Q1FY27, lithium-ion batteries; uptime 99.95%.', 'Protects margin, at a capex cost.'],
      ['Returns', 'Good', 'Pre-tax ROCE 20.2% (FY26, company); 19.9% LTM at Jun-26.', 'Above the cost of capital, not rising.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 calls and media releases' },
    { callout: '**Honest verdict:** Indus has a real but narrow moat. Sites and the Airtel anchor make it the default landlord, and returns are comfortably above the cost of capital. But it sells to three operators who can build their own towers, rents per tenant have drifted down for five years, and the 2016-17 contracts and Jio\'s contract come up for renewal now. This is a utility-like annuity with customer risk, not a compounder.' },
  ],
};

module.exports = { economics, vi, moat };

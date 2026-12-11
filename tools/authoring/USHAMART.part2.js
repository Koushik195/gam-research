// Usha Martin report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./USHAMART.ctx');
const { C, D, A, n0, n1, b, SA, OWN, OWNR, epsCore, P } = X;
const rup = t => String(t).replace(/Rs ?(?=\d)/g, '₹');
const F26 = C.fy26, A26 = SA.at(-1);

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A wire-rope company with a global service network: ropes are 73% of revenue, wire and LRPC strand the rest',
  blocks: [
    { p: `Usha Martin buys steel wire rod, draws it into wire, and twists the wire into **strands** and **ropes**. It sells three products: **wire ropes** (₹${n0(A26.rope)} cr in FY26) for cranes, elevators, mines, oil rigs and offshore work, ports, fishing and general engineering; **wire and strand** (₹${n0(A26.wire)} cr) for springs, tyres, cables, fencing and rockfall nets (GALSTAR zinc-aluminium coated wire); and **LRPC strand** (₹${n0(A26.lrpc)} cr), the pre-stressing strand used in bridges and flyovers, now moving to plastic-coated (plasticated) strand for cable-stayed bridges. The rest (₹${n0(A26.other)} cr) is cords, end-fittings, services and UM Cables (telecom cables, being run down). Since FY25 it also sells OceanFibre synthetic slings from Brunton Shaw (UK).` },
    { p: `About 85% of rope demand is safety-mandated replacement, from 1-2 weeks for some mining ropes to 5-8 years for elevator ropes (Q1FY27 call). Value-added ropes (crane, oil and offshore, elevator, mining, fishing) were 73% of rope revenue in Q1FY27 against 70% in FY26. Usha Martin makes ropes in Ranchi and Hoshiarpur (India), Dubai, Bangkok and the UK, designs them in Italy, and cuts, splices, tests and services them in Aberdeen, Rotterdam, Singapore, Dubai and Saudi Arabia. 57% of FY26 revenue came from outside India (Europe ~26-27%, Asia-Pacific 13%, Americas 9%, Middle East ~9%).` },
    { exhibit: { type: 'table', title: 'Usha Martin in numbers (FY26, consolidated)', head: ['Item', 'Value', 'Source'], rows: [
      ['Revenue from operations', `₹${n0(F26.revenue)} cr (+6.2%); India ₹${n0(F26.indiaRevenue)} cr, outside India ₹${n0(F26.exportRevenue)} cr`, 'AR FY26 note 35'],
      ['Volume sold', `${A26.vol} kt: rope ${A26.volRope} kt, wire ${A26.volWire} kt, LRPC ${A26.volLrpc} kt`, 'Q4FY26 presentation; PL'],
      ['Operating EBITDA', `₹${n0(F26.ebitda)} cr (${F26.ebitdaMargin}%); ₹${n0(A26.ebitdaPerT)} per tonne`, 'Q4FY26 presentation'],
      ['Profit after tax', `₹${n1(F26.patContinuing)} cr continuing; ₹${n1(F26.pat)} cr after a ₹${n1(-F26.discontinued)} cr discontinued-operations loss`, 'AR FY26'],
      ['EPS', `₹${F26.eps} reported; ₹${F26.epsContinuing} continuing; ₹${n1(epsCore[2026])} before one-offs`, 'AR FY26; GAM Research'],
      ['Capacity (utilisation)', 'Rope ~140 kt (~75%); wire ~80 kt (75-78%); LRPC ~60 kt + 6 kt plasticated (~70%)', 'Q4FY26 call'],
      ['Capex / free cash flow', `₹${F26.capex} cr / ₹${F26.fcf} cr`, 'Q4FY26 presentation'],
      ['Net cash', `₹${F26.netCash} cr (Mar-2026); ₹465 cr (Jun-2026)`, 'Q4FY26 and Q1FY27 presentations'],
    ], source: 'Company filings as cited' } },
    { callout: '**So what:** this is no longer a steel company. It is a specialised industrial consumable with a commodity input (wire rod) and a commodity tail (wire, black LRPC). Profit depends on how much of the mix is high-specification rope sold abroad and serviced locally.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From an over-borrowed steel maker to a debt-free rope company; the 2019 sale is the dividing line',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events', head: ['When', 'What happened'], wide: [1], rows: C.history.map(([w, t]) => [w, rup(t)]), source: 'Business Today (9-Apr-2019); AR FY26; Screener.in; Q4FY26 and Q1FY27 calls' } },
    { p: `**Impact on the numbers.** Screener's history mixes two companies: FY15-19 include the steel business (revenue ₹${n0(A.sales[0])} cr in FY15, losses every year FY15-18, interest above ₹500 cr), FY20 carries a ₹499 cr exceptional gain from its sale, and FY21 onwards is the continuing rope business. Our valuation window starts in Apr-2021, when the forward year (FY22) is clean. Two one-offs remain inside it: a ₹27 cr after-tax gain in FY22 (Screener) and, in FY26, a ₹16.9 cr labour-code charge plus a ₹24.9 cr loss on land still owed to Tata Steel. On EPS before them the forward-P/E median since Apr-2021 is ${n1(OWN.med)}x; on reported EPS ${n1(OWNR.med)}x. The share count has been ~30.5 cr throughout (face value ₹1).` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'A ~USD10 bn global market that is fragmented abroad and consolidated in India',
  blocks: [
    { p: rup(D.industry.summary) },
    { exhibit: { type: 'table', title: 'What drives demand', head: ['Driver'], rows: D.industry.drivers.map(d => [rup(d)]), source: D.industry.src } },
    { exhibit: { type: 'table', title: 'Usha Martin vs the listed Indian wire-rope peer', head: ['', 'Usha Martin', 'Bharat Wire Ropes'], rows: [
      ['Revenue, trailing (₹ cr)', n0(P.USHAMART.revenue), n0(P.BHARATWIRE.revenue)],
      ['EBITDA margin', `${P.USHAMART.ebitdaMargin}%`, `${P.BHARATWIRE.ebitdaMargin}%`],
      ['ROE', `${P.USHAMART.roe}%`, `${P.BHARATWIRE.roe}%`],
      ['Trailing P/E at 30-Sep-2026', `${n1(P.USHAMART.pe)}x`, `${n1(P.BHARATWIRE.pe)}x`],
      ['Footprint', 'Plants in India, UAE, Thailand, UK; service centres worldwide', 'Plants in India (Maharashtra)'],
    ], source: 'Screener.in via asof-peers (30-Sep-2026; Bharat Wire standalone); company filings. Global rivals (Bridon-Bekaert, WireCo, Kiswire) are not in our data' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do the big themes reach Usha Martin? Elevators and offshore yes; Indian infrastructure only partly',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches Usha Martin', 'Verdict'], wide: [1], rows: [
      ['Indian elevators and high-rise building', '60-65% share of Indian elevator ropes; market growing ~20%; capacity is the constraint, hence the 6,000 t expansion (Q1FY27 call)', 'Yes'],
      ['Energy security: offshore oil, gas and wind', 'Oil & offshore 21% of revenue (Q1FY27); OceanMax project at Ranchi; OceanFibre slings for offshore lifts', 'Yes'],
      ['Indian infrastructure (bridges, metros)', 'LRPC revenue fell from ₹502 cr (FY22) to ₹308 cr (FY26) as black LRPC commoditised; plasticated LRPC is the response (2,500 t in FY26, 6,000 t capacity)', 'Partly'],
      ['Mining and ports', 'Mining 5%, ports inside "engineering" and "crane"; >95% Indian port-rope share; US mining growing (Q1FY27 call)', 'Yes, small'],
      ['Gulf construction and reconstruction', 'Saudi rigging and Dubai plant set up for it; volumes -28% in Q1FY27 because of the war', 'Not now; option later'],
    ], source: 'Q4FY26 call (30-Apr-2026); Q1FY27 presentation and call (27/28-Jul-2026); segments.json' } },
    { callout: '**Verdict:** the tailwinds that matter are elevators and offshore, both visible in mix and realisations. Indian infrastructure, the obvious story, has helped least: LRPC is the weakest product. The Middle East is a drag today and an option tomorrow.' },
  ],
};

module.exports = { business, history, industry, tailwind };

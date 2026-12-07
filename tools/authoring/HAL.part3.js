// HAL report, part 3: the order book and programmes, Tejas Mk1A and the engine problem, repair & overhaul, moat.
const X = require('./HAL.ctx');
const { C, A, F, AS, n0, n1, pc, rup, sd, SA, OB, A26, A25, b } = X;
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'];
const k1 = v => Math.round(v / 100) / 10;
const ENG = C.engines;

const orders = {
  id: 'orders', nav: 'Order book & programmes', kicker: 'Order book', title: 'An order book of ₹2.55 lakh crore: 7.7 years of revenue, four-fifths of it new aircraft and engines',
  blocks: [
    { p: `HAL's order book rose from ~₹82,000 cr in April 2023 to ₹${n0(A26.orderBook)} cr at Mar-2026, ${n1(A26.orderBook / A26.revenue)}x FY26 revenue. Four contracts signed between Sep-2024 and Sep-2025 did most of it: 240 AL-31FP engines for the Su-30MKI (~₹26,000 cr), 12 more Su-30MKI jets (~₹13,500 cr), 156 LCH Prachand attack helicopters (~₹62,700 cr) and 97 more Tejas Mk1A fighters (₹62,370 cr). FY26 order inflow was ₹${n0(A26.inflow)} cr (manufacturing ₹${n0(A26.inflowMfg)} cr, repair and overhaul ₹${n0(A26.inflowRoh)} cr). Management expects ~₹90,000 cr more over FY27-28 (143 ALH, the Su-30 upgrade, Dornier upgrades) and repair orders of ~₹20,000 cr a year. We found no new Ministry of Defence contract with HAL signed between March and September 2026.` },
    { pair: [
      { type: 'column', title: 'Order book: ₹82,000 cr to ₹2,54,538 cr in three years', unit: "Order book (₹ '000 crore)", x: OB.label, series: [{ name: 'Order book', values: OB.valueCr.map(v => k1(v)), fmt: 'n1' }], labels: 'all', source: 'Q4 call transcripts FY24-FY26 (opening order books as stated by management)' },
      { type: 'stacked', title: 'Manufacturing is set to rise from 28% to ~44% of revenue', unit: "Revenue by line (₹ '000 crore)", x: ['FY26', ...YRS], series: [{ name: 'Manufacturing', values: [k1(BL.FY26.mfg), ...YRS.map(y => k1(BL[y].mfg))], fmt: 'n1' }, { name: 'Repair & overhaul, spares', values: [k1(BL.FY26.roh), ...YRS.map(y => k1(BL[y].roh))], fmt: 'n1' }, { name: 'Design, exports, other', values: [k1(BL.FY26.other), ...YRS.map(y => k1(BL[y].other))], fmt: 'n1' }], minLabel: 1, source: 'Q4FY26 call (FY26 split); GAM Research estimates FY27-29E' },
    ] },
    { exhibit: { type: 'table', title: 'The contracts that make the order book', head: ['Programme', 'Quantity', 'Value (₹ cr)', 'Signed', 'Delivery', 'Status at 30-Sep-2026'], wide: [5], rows: C.orders.map(o => [o.platform, o.qty, o.value, o.signed, o.delivery, rup(o.status)]), source: 'Ministry of Defence / PIB and All India Radio releases; HAL Q4 calls; press reports (dates as shown)' } },
    { callout: `**What the order book does and does not tell you.** It guarantees work, not timing. Revenue is booked at delivery, and HAL's last three years show how far deliveries can lag contracts: the 83-jet Tejas Mk1A order was signed in Feb-2021, deliveries were due from 2024, and none had been accepted by the Air Force at ${X.ASOF_TXT}. The 97-jet follow-on delivers from 2027-28 over six years and LCH from 2027-28; the 12 Su-30MKI are due mostly in FY29. That is why our FY27 growth is only ${n1(F.salesGrowth[0])}% despite a book of ~7.7 years.` },
  ],
};

const tejas = {
  id: 'tejas', nav: 'Tejas Mk1A & engines', kicker: 'The key programme', title: 'Tejas Mk1A: 180 jets on order, 18+ airframes built, none delivered; the engine is the bottleneck',
  blocks: [
    { p: `Tejas Mk1A is HAL's largest programme: 83 jets (₹45,696 cr plus ₹1,202 cr of infrastructure, signed Feb-2021) and 97 more (₹62,370 cr, Sep-2025), about 43% of the order book (Jefferies). Each jet uses a GE F404-IN20 engine. HAL ordered 99 engines in 2021; GE delivered the first only in March 2025, about two years late, and six by March 2026 against eleven promised, citing its own supply chain and later the Gulf war. By mid-June 2026 HAL had built at least 18 airframes with no deliveries; the Defence Minister asked HAL to set realistic timelines, and the Air Force said the jets did not yet meet some specifications. A seventh engine arrived by July (the sixth had a fault GE fixed) and GE shipped three more in August. In May management promised deliveries from August-September and ~20 in FY27. On 18-Sep-2026 HAL handed over two older-standard Tejas Mk1 trainers, completing that contract; at ${X.ASOF_TXT} no Mk1A had been delivered.` },
    { exhibit: { type: 'table', title: 'The engine timeline', head: ['Date', 'What happened', 'Source'], wide: [1], rows: ENG.map(e => [e.date, rup(e.what), e.srcName]), source: 'As listed; all published on or before 30-Sep-2026' } },
    { bullets: [
      '**Why it matters for the numbers.** Management told analysts that about ₹8,000 cr of inventory is Tejas work in progress. Each delivered jet turns inventory into revenue at once, so FY27-28 revenue depends heavily on how many engines arrive. ICICI Direct assumes 20-22 engines in FY27 and 30 in FY28; JM Financial models 12 / 20 / 20 deliveries in FY27-29; Jefferies 5 in its base case, with ~10 possible.',
      '**HAL is also exposed to liquidated damages.** Its own contracts with the Air Force carry penalties for late delivery (₹722 cr of LD provisions in FY26); HAL says it will apply the penalty clauses of its purchase order to GE but will not quantify them.',
      '**The next engine.** Tejas Mk2 (and later AMCA) needs the bigger GE F414, to be co-produced in India. Technical talks were complete but the commercial contract was still unsigned at 30-Sep-2026. HAL also signed for 113 more F404 engines for the 97-jet order in Nov-2025.',
    ] },
    { callout: '**Our view:** the engine problem is real but not permanent: GE has delivered more in 2026 than in 2025 and promises ~2 a month. Still, HAL has missed every Tejas date since 2024, and acceptance also depends on the Air Force signing off on capabilities. We assume a slow start (a handful of jets in FY27) and a ramp to 20-24 a year from FY28; the bull case is a faster ramp.' },
  ],
};

const roh = {
  id: 'roh', nav: 'Repair & overhaul', kicker: 'Repair & overhaul', title: 'Repair and overhaul: two-thirds of revenue, steady, cost-plus and higher-margin, but not growing',
  blocks: [
    { p: `HAL maintains almost every aircraft and helicopter it has built or licence-produced: Su-30MKI and its AL-31FP engines, Jaguar, MiG-29 (RD-33 engines), Mirage 2000, Hawk, Dornier, ALH and Tejas. Repair, overhaul and spares were ₹${n0(A26.roh)} cr in FY26 (${A26.rohSharePct}% of revenue, ~70% in FY23-25). Prices follow a cost-plus pricing-policy review (management: "10 to 15" on top of actual cost for a full overhaul) with exchange-rate and escalation clauses, which is why HAL's margin is stable. FY26 ROH was flat: spares sales fell ₹500-600 cr and no new platform entered the overhaul cycle. Growth will come as the 38 Tejas Mk1 already delivered and the ALH and LCH fleets come due, while older fleets age out.` },
    { bullets: [
      `**Orders:** ROH orders run at ~₹20,000 cr a year (₹${n0(A25.inflowRoh)} cr in FY25, ₹${n0(A26.inflowRoh)} cr in FY26 on the call; the Board's report says ₹17,300 cr, a conflict we note).`,
      '**Margins:** management says ROH earns "a little bit higher" than manufacturing; as manufacturing rises toward half of revenue, the mix lowers the group margin even if each line holds.',
      '**ALH grounding:** the ALH Dhruv fleet was grounded after the 5-Jan-2025 Porbandar crash and returned to service in stages in 2025; deliveries and overhauls were delayed in FY25.',
      `**Our forecast:** ROH +4% / +5% / +6% in FY27-29E (₹{{as.businessLines.FY27E.roh|num}} / {{as.businessLines.FY28E.roh|num}} / {{as.businessLines.FY29E.roh|num}} cr), below the 8-10% management talked of in 2024.`,
    ] },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat: a state-made monopoly in military aircraft, strongest in the installed base, weaker in new programmes',
  blocks: [
    { verdicts: C.moat.map(m => [m.area, m.verdict, rup(m.evidence), rup(m.so)]), head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'GAM Research from AR FY26, call transcripts and press reports to 30-Sep-2026' },
    { callout: '**Verdict: a wide moat in what HAL already flies, a narrowing one in what comes next.** Nobody else in India can overhaul a Su-30MKI or build a Tejas today, and the armed forces cannot switch suppliers for fleets that will fly into the 2040s. But the government is opening the next generation to private industry (the AMCA prototypes were shortlisted to three private-led groups in Feb-2026, with HAL left out), and HAL\'s nomination-based contracts depend on policy. The moat protects the repair base and the current order book, not HAL\'s share of the 2035+ fleet.' },
  ],
};

module.exports = { orders, tejas, roh, moat };

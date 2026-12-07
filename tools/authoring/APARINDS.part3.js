// Apar Industries report, part 3: one chapter per division (conductors, oils, cables) and the competitive-advantage scorecard.
const X = require('./APARINDS.ctx');
const { SA, SQ, QL, F, AS, n0, n1, segM, perMt, perKl, Q1 } = X;
const mg = (e, r) => Math.round(e / r * 1000) / 10;
const fy26 = SA.at(-1), SEG = F.seg;
const pm = r => Math.round(r.cdEbitda * 1e7 / r.cdVol), pk = r => Math.round(r.oilEbitda * 1e7 / r.oilVol);

const conductors = {
  id: 'conductors', nav: 'Conductors', kicker: 'Division: Conductors', title: 'Conductors: volume up 1.9x since FY21, profit per tonne up 5x; Q1FY27 is the peak of the mix',
  blocks: [
    { p: `Conductor revenue rose from ₹2,908 cr (FY21) to ₹${n0(fy26.cdRev)} cr (FY26) on volume of ${n0(SA[0].cdVol)} MT to ${n0(fy26.cdVol)} MT. EBITDA per MT went from ₹${n0(pm(SA[0]))} (FY21) and ₹${n0(pm(SA[1]))} (FY22) to ₹${n0(pm(SA[2]))} in FY23, when post-Covid export premiums peaked, then ₹${n0(pm(SA[3]))}, ₹${n0(pm(SA[4]))} and ₹${n0(pm(fy26))} (FY26). The premium share (HTLS, AL59, copper conductors, CTC, OPGW) rose from 40.6% in FY25 to 45.8% in FY26 and ${Q1.premiumPct}% in Q1FY27. In Q1FY27 revenue rose ${Q1.cdYoY}% but volume fell ${Math.abs(Q1.cdVolYoY)}%: domestic customers without aluminium hedges held back manufacturing clearances for conventional conductors when aluminium spiked, while premium products kept shipping, so EBITDA per MT hit a record ₹${n0(Q1.cdPerMt)}. US conductor revenue fell 34%. New orders were ₹${n0(Q1.cdOrderInflow)} cr (66% export), lifting the order book to ₹${n0(Q1.cdOrderBook)} cr. Utilisation is 90-95% (Q4FY26 call); ₹400 cr of FY27 capex debottlenecks it.` },
    { pair: [
      { type: 'column', title: 'Conductor volume: 1.07 lakh MT (FY22) to 2.42 lakh MT (FY26)', unit: 'Volume (MT)', x: SA.map(r => r.fy), series: [{ name: 'Volume', values: SA.map(r => r.cdVol), fmt: 'num' }], labels: 'all', source: 'Company investor updates' },
      { type: 'line', title: 'EBITDA per MT: ₹7.9k (FY21) to ₹43k (FY26); guidance ₹35-36k', unit: '₹ per MT, annual', x: SA.map(r => r.fy), series: [{ name: 'EBITDA per MT', values: SA.map(pm), fmt: 'num' }], labels: 'all', lines: [{ v: 35500, text: 'Guidance mid-point ₹35.5k', color: '#cf8f1f' }], source: 'Company investor updates; Q4FY26 call' },
    ] },
    { exhibit: { type: 'table', title: 'Conductors: what moves the profit', head: ['Driver', 'Effect', 'Latest'], wide: [1, 2], rows: [
      ['Premium mix', 'HTLS, AL59, copper and OPGW earn several times the per-MT of standard ACSR', `${Q1.premiumPct}% in Q1FY27 (43.7% a year earlier)`],
      ['Exports and the US', 'Higher margins, but tariff and policy risk', 'Export 20.5% of Q1 revenue; order book 57% export; US -34% in Q1'],
      ['Metal prices', 'Hedged at booking; spikes delay customer clearances (volume) and raise working capital', 'Aluminium spiked in Q1FY27 with the Middle East conflict, then eased (PL, 25-Jul-2026)'],
      ['Competition', 'New domestic capacity and Chinese supply outside the US', 'Management flagged pricing pressure (Q4FY26 call)'],
    ], source: 'Q4FY26 and Q1FY27 calls and updates; PL Capital (25-Jul-2026)' } },
    { callout: `**Our forecast:** revenue +{{as.segments.0.growth.0|pct}} / +{{as.segments.0.growth.1|pct}} / +{{as.segments.0.growth.2|pct}} and EBITDA margin ${segM('cd').map(n1).join(' / ')}%, i.e. ~₹${n0(perMt(0))} / ₹${n0(perMt(1))} / ₹${n0(perMt(2))} per MT on ${AS.cdVolumeMt.map(v => n1(v / 1e5)).join(' / ')} lakh MT. That is below Q1FY27's peak mix but ~30% above management's own ₹35-36k guidance. Each ₹1,000/MT in FY28E moves EBITDA by ~₹${n0(AS.cdVolumeMt[1] * 1000 / 1e7)} cr.` },
  ],
};

const oils = {
  id: 'oils', nav: 'Speciality oils', kicker: 'Division: Transformer & speciality oils', title: 'Oils: a steady 6-7% business that just had a once-in-a-cycle quarter',
  blocks: [
    { p: `Oil revenue grew slowly, from ₹${n0(SA[0].oilRev)} cr (FY21) to ₹${n0(fy26.oilRev)} cr (FY26), on volume of ${n0(SA[0].oilVol)} KL to ${n0(fy26.oilVol)} KL. EBITDA per KL swung with base-oil prices: ₹${n0(pk(SA[0]))} (FY21), ₹${n0(pk(SA[2]))} (FY23), ₹${n0(pk(SA[4]))} (FY25), ₹${n0(pk(fy26))} (FY26). Apar buys ~65% of base oil on lagging contracts and ~35% spot, so rising prices widen the spread and falling prices squeeze it (Q1FY27 call). In Q1FY27 gas oil spiked with the Middle East conflict: revenue +${Q1.oilYoY}% on volume -${Math.abs(Q1.oilVolYoY)}% (the UAE plant could only deliver locally while Hamriyah port was closed), and EBITDA reached ₹${Q1.oilEbitda} cr (₹${n0(Q1.oilPerKl)}/KL) even after a ₹${Q1.oilProvision} cr inventory provision taken as prices fell at the end of June. Apar has cut inventory to limit a reversal. Strategic positives: HVDC transformer oil (sole supplier so far to Hitachi Energy, GE and Siemens), domestic transformer oil +12% in FY26, lubricants +11-14%.` },
    { pair: [
      { type: 'line', title: 'EBITDA per KL: ₹5.3-7.0k a quarter, ₹25.5k in Q1FY27', unit: '₹ per KL', x: QL, series: [{ name: 'EBITDA per KL', values: SQ.map(pk), fmt: 'num' }], labels: 'all', source: 'Company earnings-call updates' },
      { type: 'column', title: 'Oil volume: 3.99 lakh KL (FY21) to 6.32 lakh KL (FY26)', unit: 'Volume (KL)', x: SA.map(r => r.fy), series: [{ name: 'Volume', values: SA.map(r => r.oilVol), fmt: 'num' }], labels: 'all', source: 'Company investor updates' },
    ] },
    { callout: `**Our forecast:** FY27E EBITDA ₹{{F.seg.oil.adjEbitda.0|num}} cr (${n1(segM('oil')[0])}%; Q1's ₹${Q1.oilEbitda} cr plus ~FY26 per-KL levels for the rest of the year, ~₹${n0(perKl(0))}/KL for the year), then ${n1(segM('oil')[1])}% in FY28-29E (~₹${n0(perKl(1))}/KL). The Q1 gain is worth ~₹${n0(X.oilWindfall)} cr of EBITDA (~₹${n0(X.oilWindfall * 0.75 / 4.0174)} a share after tax) and is in FY27E only; the street multiple on oils (PL: 16x) is far lower than on conductors and cables for this reason.` },
  ],
};

const cables = {
  id: 'cables', nav: 'Cables', kicker: 'Division: Power & telecom cables', title: 'Cables: five-fold revenue since FY21 at ~10% margins; the data-centre option is new',
  blocks: [
    { p: `Cable revenue rose from ₹${n0(SA[0].cbRev)} cr (FY21) to ₹${n0(fy26.cbRev)} cr (FY26) and overtook oils as the second-largest division. The margin moved from ${n1(mg(SA[0].cbEbitda, SA[0].cbRev))}% (FY21) to ${n1(mg(SA[2].cbEbitda, SA[2].cbRev))}% (FY23) and ${n1(mg(fy26.cbEbitda, fy26.cbRev))}% (FY26); management guides 10-11%. The mix is speciality-heavy: elastomeric cables for renewables, railways and defence, e-beam, solar and wind cables, and export cables (32% of FY26 division revenue; US +47%). In Q1FY27 revenue rose ${Q1.cbYoY}% (domestic +${Q1.cbDomesticYoY}%, exports ${Q1.cbExportYoY}%), the margin was ${Q1.cbMargin}% and the order book ₹${n0(Q1.cbOrderBook)} cr. Apar is now approved to supply US data-centre projects for Meta, Microsoft and Google through electrical contractors and is bidding for copper LV/MV cables (until now US exports were mostly aluminium). The house-wire push (retail wire sales +46%, B2B revenue +92% in Q1; PL) is small. ₹850 cr of FY27 capex goes to cables; utilisation was 85-90%.` },
    { pair: [
      { type: 'column', title: 'Cable revenue: ₹1,270 cr (FY21) to ₹6,220 cr (FY26)', unit: 'Cable division revenue (₹ crore)', x: SA.map(r => r.fy), series: [{ name: 'Revenue', values: SA.map(r => Math.round(r.cbRev)), fmt: 'num' }], labels: 'all', source: 'Company investor updates; AR FY26' },
      { type: 'line', title: 'Cable margin: 9.7-11.4% a quarter since FY25', unit: 'Cable EBITDA margin (%)', x: QL, series: [{ name: 'EBITDA margin', values: SQ.map(q => mg(q.cbEbitda, q.cbRev)), fmt: 'pct' }], labels: 'all', min: 6, max: 14, source: 'Company earnings-call updates' },
    ] },
    { callout: `**Our forecast:** revenue +{{as.segments.2.growth.0|pct}} / +{{as.segments.2.growth.1|pct}} / +{{as.segments.2.growth.2|pct}} (management targets ~25% value growth a year) at ${segM('cb').map(n1).join(' / ')}%: EBITDA ₹{{F.seg.cb.adjEbitda.0|num}} / ₹{{F.seg.cb.adjEbitda.1|num}} / ₹{{F.seg.cb.adjEbitda.2|num}} cr. Cables earn lower margins than Polycab's wires and cables (segment EBIT 13-15% in FY23-FY26) because Apar sells mostly to projects and exports, not through a dealer network, which is why we do not give its cables a cable-company premium on its own.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: scale and approvals are real; pricing power is limited',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Evidence', 'Strength'], wide: [1], rows: [
      ['Scale and cost', 'World\'s largest aluminium-conductor maker (5.55 lakh MT capacity); India\'s largest transformer-oil maker', 'Strong'],
      ['Approvals and track record', 'Utility approvals in the US and Europe (incl. 144-fibre OPGW from a large US utility), HVDC transformer-oil supply to Hitachi, GE, Siemens; UL-certified cables', 'Strong in premium niches'],
      ['Technology', 'HTLS (tie-up with CTC-Global), AL59, CTC, e-beam and elastomeric cables', 'Moderate-strong'],
      ['Customer stickiness', 'EPC contractors and utilities buy on tender and price; top ten customers ~19% of sales', 'Moderate'],
      ['Pricing power', 'Spread businesses: per-MT and per-KL profits swing with metal and oil, Chinese pricing and tariffs (EBITDA/MT ₹29.6k in Q3FY25, ₹53.4k in Q1FY27)', 'Weak-moderate'],
      ['Balance-sheet capacity', 'Working capital ~37% of revenue funded by supplier acceptances; equity raised twice in three years', 'A constraint, not an advantage'],
    ], source: 'AR FY26; CARE (9-Sep-2026); company calls; GAM Research' } },
    { callout: '**Verdict:** a narrow but real moat in premium conductors and transformer oils, where approvals and scale take years to build; no moat in standard conductors or base-oil pricing. Returns (ROE ~20%, CARE ROCE incl. acceptances 18%) are good, not exceptional, for a business that needs this much working capital. We assume the moat protects volumes and the premium mix, not the Q1FY27 spreads.' },
  ],
};

module.exports = { conductors, oils, cables, moat };

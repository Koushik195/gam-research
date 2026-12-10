// Jyoti CNC report, part 3: one chapter each for the Indian business and Huron, and the moat scorecard.
const X = require('./JYOTICNC.ctx');
const { C, SQ, QL, n0, n1, Q1, FY26, BL, F } = X;


const india = {
  id: 'india', nav: 'India business', kicker: 'Business line', title: 'The Indian business: 93% of revenue, a 27-29% margin, and capacity about to nearly triple',
  blocks: [
    { p: `The standalone (India) company had revenue of ₹${n0(FY26.standaloneRevenue)} cr in FY26 (+20%), EBITDA of ₹${n0(FY26.standaloneEbitda)} cr (28.9%) and profit of ₹${n0(FY26.standalonePat)} cr (Q4FY26 call). In Q1FY27 revenue rose 37% to ₹${n0(Q1.standalone.revenue)} cr with a ${Q1.standalone.ebitdaMargin}% EBITDA margin (${n1(Q1.standalone.adjEbitda / Q1.standalone.revenue * 100)}% before a ₹${Q1.standalone.fxLoss} cr forex loss) and a ${Q1.standalone.grossMargin}% gross margin. The plant ran at 89.5% of 6,000 machines in FY26 and above 100% in Q4. The order book of ₹${n0(Q1.orderBook)} cr takes 18-20 months to execute, so growth is limited by output, not demand. The new 10,000-machine plant (~₹450 cr) was due by end-September 2026 with the foundry about a month behind; management expects "more than 8,000 machines" in FY27 and 25-30% growth a year after (Q4FY26 and Q1FY27 calls).` },
    { pair: [
      { type: 'stacked', title: 'Standalone revenue carries the group; Huron\'s net contribution fell to ~zero', unit: 'Quarterly revenue (₹ crore)', x: QL, series: [{ name: 'Standalone (India)', values: SQ.map(q => Math.round(q.saRev)), fmt: 'num' }, { name: 'Huron and others, net', values: SQ.map(q => Math.round(Math.max(q.huronNet, 0))), fmt: 'num' }], minLabel: 30, source: 'Company presentations; Q2FY26 standalone derived from FY26 less the other quarters' },
      { type: 'column', title: 'Our build: machines 5,550 (FY26) to 10,800 (FY29E)', unit: 'Standalone machines sold', x: ['FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Machines', values: ['FY26', 'FY27E', 'FY28E', 'FY29E'].map(y => BL[y].machines), fmt: 'num' }], labels: 'all', source: 'Q4FY26 call (FY26); GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'Machines sold by tier, Q1FY27 vs Q1FY26', head: ['Tier', 'Price band', 'Q1FY26', 'Q1FY27'], rows: [
      ['Entry level', 'up to ₹50 lakh', n0(Q1.entryPrev), n0(Q1.entry)],
      ['Mid-range', '₹50 lakh-₹2 cr', n0(Q1.midPrev), n0(Q1.mid)],
      ['High end', 'above ₹2 cr', n0(Q1.highPrev), n0(Q1.high)],
      { hl: true, cells: ['**Total**', '', `**${n0(Q1.machinesPrev)}**`, `**${n0(Q1.machines)}**`] },
      ['Average realisation', '', `₹${Q1.realisationPrevLakh} lakh`, `₹${Q1.realisationLakh} lakh`],
    ], source: 'Q1FY27 call (7-Aug-2026)' } },
    { callout: `**Our view:** the Indian business is the investment case. We model ${BL.FY27E.machines.toLocaleString('en-IN')} / ${BL.FY28E.machines.toLocaleString('en-IN')} / ${BL.FY29E.machines.toLocaleString('en-IN')} machines in FY27-29E at ₹${BL.FY27E.realisation} / ${BL.FY28E.realisation} / ${BL.FY29E.realisation} lakh, below management's 8,000+ for FY27: new plants rarely run at full speed in their first months, and the foundry is late. The mix shift to entry-level machines (1,349 of 1,406 in Q1) holds realisation down; mid-range sales fell from 104 to 33 machines.` },
  ],
};

const huron = {
  id: 'huron', nav: 'Huron (France)', kicker: 'Business line', title: 'Huron: a loss-making French arm under a criminal export-control investigation',
  blocks: [
    { p: `Huron Graffenstaden (Strasbourg) builds large 5-axis machining centres, mostly for aerospace and defence, and exports ~80% of its output. Jyoti bought it in 2007 and invested in its capacity for the first time in FY26 (Nov-Dec 2025). Huron's revenue was ₹${n0(FY26.huronRevenue)} cr in FY26, ₹${n0(FY26.huronToJyoti)} cr of it sold to Jyoti India; the foreign subsidiaries lost ₹${n0(-FY26.foreignSubsPbt)} cr before tax (AR FY26 note 32). On 11-Apr-2026 French investigators opened a judicial investigation into Huron and some employees on suspicion of exporting dual-use machines in breach of EU law; the Director General was barred from his duties, funds of €3.02 mn and two homes owned by Jyoti SAS were seized, and French press reported that the anti-terrorism prosecutor suspects shipments to Russia via India since 2022. The stock fell up to 15.5% on 13-Apr. Jyoti denies the allegations; management says Jyoti dispatched machines to Russia only in 2022-23, that 50+ European firms face similar probes, and that it cannot give a timeline (Q4FY26 call).` },
    { exhibit: { type: 'table', title: 'What the investigation has done to the numbers so far', head: ['Item', 'Detail'], wide: [1], rows: [
      ['Q4FY26 revenue reversal', '₹67 cr booked earlier on percentage of completion reversed; ~₹40 cr of margin lost (Q4FY26 call)'],
      ['New revenue rule', 'Huron now books revenue only when export licences / end-user certificates are in hand; Q1FY27 billed ~€3 mn vs €6.5 mn built: ~₹35 cr of revenue and ₹20-22 cr of margin deferred (Q1FY27 call)'],
      ['Machines waiting', '7-8 machines on multiple orders, mainly Chinese and Turkish customers; licences now slower everywhere outside the EU'],
      ['Seized assets', '€3.02 mn of funds and two residential properties of Jyoti SAS; ₹32.9 cr shown as "amount under customs seizure" in FY26 cash flow'],
      ['Audit', 'Emphasis of matter in both FY26 audit reports (opinion not qualified); India\'s ₹341.6 cr investment and ₹160.1 cr loans to Jyoti SAS not impaired'],
      ['Guidance', 'Huron FY27 revenue ₹300-325 cr at an 8-10% EBITDA margin, PAT positive; no impairment expected (Q1FY27 call)'],
    ], source: 'AR FY26 (note 42, auditor\'s reports, cash-flow statement); Q4FY26 and Q1FY27 calls; Business Today (13-Apr-2026); Le Journal des Entreprises (11-Apr-2026)' } },
    { callout: `**Our view:** we treat Huron as a drag, not an asset, until the investigation ends. We model Huron revenue of ₹300 / 380 / 430 cr gross (₹${BL.FY27E.huronNet} / ${BL.FY28E.huronNet} / ${BL.FY29E.huronNet} cr net of sales to India) and no penalty, because none can be estimated. The bigger risk is not Huron's own numbers (~7% of group revenue) but what an adverse finding would do to Jyoti's standing with Western defence and aerospace customers, and to the Siemens/Fanuc controller licences on which every 5-axis machine depends. The company denies wrongdoing.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: real cost and range advantages at home; no moat against imports at the top end',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Evidence', 'Strength'], wide: [1], rows: [
      ['Cost and in-house parts', 'Gross margin ~50-55% vs 30-40% for ACE and BFW (Nirmal Bang); own spindles, tool changers, foundry, sheet metal; controller (HMI) in development, PLI applied for', 'Moderate-strong'],
      ['Product range', '200+ variants from entry-level turning centres to multi-crore 5-axis machines; the only Indian maker of simultaneous 5-axis machines at scale (Bajaj, 13-Aug-2026)', 'Moderate'],
      ['Customer base and service', '15,000+ Indian customers; 29 service centres; strong in Rajkot and Gujarat\'s engineering clusters', 'Moderate'],
      ['Defence and aerospace approvals', 'Supplier to Indian and European defence firms; preferred-supplier lists of European firms setting up in India (Q1FY27 call)', 'Moderate, now at risk'],
      ['Technology', 'Huron\'s 5-axis know-how now largely absorbed in India (management); but critical controllers come from Siemens/Fanuc under export licence', 'Weak-moderate'],
      ['Scale vs imports', '~60% of India\'s demand is imported; Japanese and European makers dominate the high end', 'Weak'],
      ['Threat of entry', 'BFW adding 10,000 machines; Taiwanese and Chinese imports on price', 'Rising'],
    ], source: 'Nirmal Bang (24-Jun-2026), Bajaj Broking (13-Aug-2026); Jyoti calls; GAM Research' } },
    { callout: `**Verdict:** a narrow moat. Jyoti's cost position and range make it the strongest Indian maker in a market growing on import substitution, and the 25%+ margin proves it. But machine tools are cyclical and the top end of the market belongs to global makers; Jyoti depends on foreign controllers and now on export licences. ROCE of 21-24% is good but has come with very slow cash conversion. We do not assume the margin rises; we model {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}.` },
  ],
};

module.exports = { india, huron, moat };

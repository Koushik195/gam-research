// Chennai Petroleum report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./CHENNPETRO.ctx');
const { ruleText } = require('../../src/ratings');
const { F, GB, n0, n1, price, OWN, MULT, rating, buyBelow, sellAbove, medTp, ebSep, fwdEvNow, fwdPe, shares, HFT, CB, ebPerUsd } = X;
const { impGrm } = require('./CHENNPETRO.part5');
const perUsdPs = ebPerUsd * MULT.base / shares; // ₹ a share per US$1/bbl of Sep-28E GRM at the base multiple

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good refinery priced for a crisis that the state is taxing away; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** a 10.5 MMTPA refinery running at 108-112%, with a GRM that has beaten Singapore every year since FY22, a parent that buys ~90% of the output, almost no net debt, a 30% payout, and a 25% stake in a Nagapattinam JV that is not yet approved (₹${n0(HFT)} cr sunk, ₹${n0(CB.capitalCommitment)} cr committed). EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} in FY27-29E on our numbers.` },
    { callout: `**What you are paying:** ₹${n1(price)} is ${n1(fwdPe)}x FY28E EPS and ${n1(fwdEvNow)}x FY28E core EBITDA, against an own median of ${n1(OWN.med)}x forward EBITDA since 2021. To justify the price at its usual multiple, CPCL would need a GRM of ~US$${n1(impGrm)}/bbl for the next two years, when Q1FY27, in the strongest crack market in years, delivered US$8.78 after export duties. Our ${MULT.base}x Sep-28E EBITDA (₹${n0(ebSep)} cr) plus net cash gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. The street (median ₹${n0(medTp)}) pays 5.5-6x.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(sellAbove)} (HOLD on our rule) or ~₹${n0(buyBelow)} (BUY)`, 'Medium', `The stock would have to fall ~${Math.round((1 - sellAbove / price) * 100)}% for HOLD`],
      ['Export duties on diesel and jet fuel removed while cracks stay high', 'Medium', `Each US$1/bbl of GRM ≈ ₹${n0(ebPerUsd)} cr of EBITDA (~₹${n0(perUsdPs)} a share at ${MULT.base}x)`],
      ['Structural cracks: global refinery closures keep diesel tight beyond FY28', 'Medium', 'Singapore GRM and diesel cracks after the Gulf disruption ends'],
      ['CBRPL approved on terms that earn its cost of capital, or dropped cleanly', 'Medium', 'MoPNG/CCEA decision; revised cost and CPCL equity'],
      ['Debottlenecking and LOBS lift volume and margin', 'Medium', 'FY27 study results; LOBS commissioning'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Cracks normalise fast as new capacity starts in Asia, Africa and the Middle East', 'Medium-High', `GRM US$6 (bear) cuts Sep-28E EBITDA by ~₹${n0(1.5 * ebPerUsd)} cr`],
      ['Single-site outage: fire, cyclone (Michaung 2023), long maintenance', 'Low-Medium', 'A month offline ≈ 1 MMT ≈ ₹330-370 cr of EBITDA at mid-cycle'],
      ['CBRPL equity call on a low-return project', 'Medium', `₹${n0(CB.capitalCommitment)} cr committed (₹${n0(CB.capitalCommitment / shares)} a share); bear case writes down ₹${n0(HFT - 334.54)} cr`],
      ['Sanctions: Russian crude (25-30% of intake) or Iranian shareholder', 'Low-Medium', 'Higher crude cost; banking frictions'],
      ['RTP or export-duty changes that favour OMCs over refiners', 'Medium', 'CPCL sells ~90% to its parent at RTP'],
      ['Inventory losses when crude falls', 'Medium', 'Reported GRM vs core (FY23: −US$1.0/bbl)'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would move to HOLD if the price fell below ~₹${n0(sellAbove)}**, and to BUY below ~₹${n0(buyBelow)}, on today's numbers.`,
      `**This is a cycle call.** The share price has priced the 2026 crack boom; the Government has taxed most of it away from CPCL. Each 0.5x on the multiple is ~₹${n0(0.5 * ebSep / shares)} a share and each US$1/bbl of GRM ~₹${n0(perUsdPs)}; even the bull case ({{scen.bull.tp|inr}}) is below the price.`,
      '**What would change our mind:** export duties removed with cracks still high, evidence that mid-cycle GRMs have moved up structurally (US$10+ in a normal year), or a much lower price.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'GRM, FY22-26', v: 'US$4.2-11.9', d: `average US$${n1(X.grmAvg)}; ours ${GB.grm.join(' / ')}` },
      { k: 'EBITDA per US$1/bbl', v: `₹${n0(ebPerUsd)} cr`, d: 'on 11.5 MMT at ~₹97/US$' },
      { k: 'Q1FY27 GRM', v: 'US$8.78', d: 'vs ~US$25 Singapore (export duties)' },
      { k: 'Price ÷ FY28E core EBITDA', v: `${n1(fwdEvNow)}x`, d: `own forward median ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['GRM', 'Gross refining margin: value of products made less the cost of crude, in US$ per barrel. "Core" GRM excludes inventory gains and losses.'],
      ['Singapore GRM', 'The benchmark margin of a complex Asian refinery, published by Reuters; the yardstick for Indian refiners.'],
      ['Crack (spread)', 'The price of one product (e.g. diesel) less the price of crude, US$ per barrel.'],
      ['RTP', 'Refinery transfer price: the import-parity price at which Indian refiners sell to oil marketing companies.'],
      ['SAED / export duty', 'Special additional excise duty; in 2026 re-imposed on exports of diesel (₹21.5/litre) and jet fuel (₹29.5/litre), with the domestic RTP adjusted to match.'],
      ['OMC', 'Oil marketing company: here IOC, BPCL and HPCL, which sell fuel at retail.'],
      ['MMT / MMTPA', 'Million metric tonnes / million metric tonnes per year (capacity). One tonne of CPCL\'s crude is ~7.35 barrels.'],
      ['Throughput / utilisation', 'Crude processed; utilisation is throughput ÷ nameplate capacity (can exceed 100%).'],
      ['Distillate yield; fuel & loss', 'Share of crude turned into light and middle distillates; share consumed or lost in processing.'],
      ['Nelson complexity', 'An index of how much secondary processing a refinery has (CPCL 10.8).'],
      ['LOBS Group II/III', 'Higher-grade lube oil base stocks used in modern lubricants; mostly imported today.'],
      ['CBRPL', 'Cauvery Basin Refinery and Petrochemicals Ltd, the IOC-CPCL JV for a 9 MMTPA Nagapattinam refinery.'],
      ['Held for transfer', 'Assets the company intends to hand over (here to CBRPL), shown separately on the balance sheet.'],
      ['Core EV/EBITDA', 'Market value plus debt, less cash, investments and CBRPL assets, divided by EBITDA before other income.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['Trough year', 'A forward year whose earnings are a loss or below half the best of the previous three years; left out of the median.'],
      ['SOTP', 'Sum of the parts: each business and asset valued separately, plus net cash.'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the blended cost of debt and equity (13.1% here, as CPCL has little debt).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY20': 'Loss of ₹2,056 cr: inventory losses and weak cracks as crude crashed in early 2020 (ICRA cites such past losses).',
  'pat@FY21': 'Tax charge 81% of PBT (Screener).',
  'sales@FY22': '+94%: crude recovery.',
  'ebitda@FY23': 'Ukraine-war cracks: GRM US$11.91/bbl.',
  'pat@FY23': '₹3,532 cr; debt cut by ~₹5,000 cr.',
  'ebitda@FY24': 'GRM US$8.64/bbl; record throughput 11.64 MMT.',
  'ebitda@FY25': 'GRM US$4.22/bbl; FY25 is the trough year.',
  'pat@FY25': '₹214 cr.',
  'ebitda@FY26': 'GRM US$9.28/bbl, record 11.71 MMT; ~₹350-400 cr FX loss inside.',
  'pat@FY26': '₹3,103 cr; DPS ₹62.',
  'pat@Q2FY25': 'Loss: GRM −US$1.7/bbl.',
  'pat@Q1FY26': 'Loss: GRM US$3.22/bbl.',
  'pat@Q4FY26': '₹1,422 cr: GRM US$13.75 (core 10.3).',
  'pat@Q1FY27': '₹1,031 cr incl. ₹385 cr price revision for March; GRM US$8.78 after export duties.',
  'ebitda@FY27E': 'GAM: GRM US$9.0/bbl, 11.3 MMT, plus the ₹385 cr Q1 revision.',
  'ebitda@FY28E': 'GAM: GRM US$8.0/bbl, 11.5 MMT.',
  'ebitda@FY29E': 'GAM: GRM US$7.5/bbl (mid-cycle).',
  'capex@FY28E': 'GAM: LOBS II/III and retail outlets.',
};

module.exports = { risks, glossary, statementNotes };

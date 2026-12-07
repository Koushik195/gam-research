// Aether Industries report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./AETHER.val');
const { n0, n1, pc1, price, MULT, HB, k, sector, epsU, epsSep28, fwdNow, trailPe, rating, ruleText, buyBelow, sellAbove, implPeAtPrice, SENS, medTp, ownMv, F, epsEx } = X;
const brk = SENS.find(r => /Post-break/.test(r.name)), noF = SENS.find(r => /No sector factor/.test(r.name)), hs = SENS.find(r => /HSIE/.test(r.name));

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a better business model in the making, priced as if it had already arrived; the rule says ${rating}`,
  blocks: [
    { callout: `**What you are buying:** a capable chemistry company turning itself into a contract manufacturer for global majors (CEM + CRAMS 60% of Q1FY27 revenue), with a large new site (Magnum) starting up, margins of ~31% and Q1FY27 profit +33%. Also: ROE of ~9%, ~180 days of working capital, net debt of ₹516 cr and rising, one customer at ~19-21% of revenue, and profits moved by fire-related items in every year FY24-26.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(trailPe)}x trailing EPS, ${n1(fwdNow)}x our FY28E and ${n1(implPeAtPrice)}x Sep-28E. On the street's method (P/E), Aether's own ${n1(HB.med)}x median since Oct-2022, cut ${Math.abs(Math.round(sector))}% for the specialty-chemicals sector's de-rating over the same window, gives ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating} under the house rule (SELL below −5% upside). Even with no sector move (${noF.mult}x, ₹${n0(noF.tp)}) or at HSIE's ~45x (₹${n0(hs.tp)}) the value is below the price; the post-break window gives ${brk.mult}x (₹${n0(brk.tp)}).` },
    { callout: `**Two caveats we flag openly.** (1) The sector move: specialty-chemical peers trade ${pc1(sector)} vs their medians since Oct-2022 while Aether trades ${pc1(ownMv)}; the rule applies the sector's de-rating to a stock the market has re-rated, which is why our target is so far below the street (HSIE ₹${n0(medTp)}). (2) The history: Aether's forward P/E fell from ~114x (FY23, on fire-hit FY24 EPS) to ~45x (FY26) before rising again; we keep the whole window as the rule says.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Magnum fills faster than we model (FY28E revenue above ₹2,000 cr)', 'Medium', 'Q2-Q4FY27 results; new blocks in Q3FY27; new CEM contracts'],
      ['Working capital falls to ~150-160 days and operating cash covers capex', 'Medium-low', 'Mar-27 balance sheet; CFO ÷ EBITDA'],
      ['ROE above 15% (CRISIL\'s upgrade trigger)', 'Low before FY29', 'Annual results'],
      [`Price below ~₹${n0(buyBelow)} (BUY on our current target)`, 'Low', 'Share price; a sector sell-off'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Effect'], wide: [2], rows: [
      ['Baker Hughes or another large CEM customer cuts orders', 'Low-medium', 'Largest customer ~19% of revenue; plant is dedicated'],
      ['LSM prices fall back after the Middle East shock', 'Medium-high', 'LSM ~40% of revenue; prices +22.5% YoY in Q1FY27'],
      ['Magnum blocks run below capacity for longer', 'Medium', 'Depreciation and interest rise ahead of profit'],
      ['Another safety incident', 'Low-medium', 'Two fires in 28 months; lost production and insurance costs'],
      ['Debt-funded capex plus working capital push gearing up', 'Medium', `Net debt ₹${n0(-F.treasury[2])} cr by Mar-29E in our model; CRISIL downgrade triggers include larger debt-funded capex`],
      [`Price above ~₹${n0(sellAbove)} keeps the rating at SELL`, 'High', 'The price is ~75% above our target'],
    ], source: 'GAM Research' } },
    { callout: `**How we would act:** we would not own Aether at ₹${n0(price)}. The business is improving and the contract wins are real, but at ~${Math.round(implPeAtPrice)}x Sep-28E EPS (₹${n1(epsU[1])} FY28E) the price already assumes Magnum fills on time, working capital falls and LSM prices hold. We would revisit below ~₹${n0(buyBelow)}, or if Magnum's ramp and cash conversion beat our numbers.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Glossary', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], rows: [
      ['CEM', 'Contract / Exclusive Manufacturing: making a customer\'s molecule for it alone, usually on a long-term contract with minimum volumes or take-or-pay terms'],
      ['LSM', 'Large Scale Manufacturing: Aether\'s own products, sold to many customers at market prices'],
      ['CRAMS', 'Contract Research and Manufacturing Services: paid research, process development and pilot-plant work for a customer'],
      ['Take-or-pay', 'A contract in which the customer pays for a minimum volume whether or not it takes delivery'],
      ['Intermediate', 'A chemical made as a step towards a final product (a drug, pesticide or material)'],
      ['FLOP claim', 'Fire loss-of-profit insurance: compensation for profit lost while a plant could not run'],
      ['Exceptional items', 'Large one-off gains or losses shown separately in the accounts; here, fire-related insurance premium and costs'],
      ['CWIP', 'Capital work in progress: plant under construction, not yet depreciated'],
      ['Working capital days', 'Inventory plus receivables less payables, in days of sales'],
      ['Forward P/E', 'Share price ÷ next full fiscal year\'s EPS'],
      ['EV / EBITDA', 'Enterprise value (market value plus net debt) ÷ operating profit before depreciation'],
      ['Sector move', 'How far the seven specialty-chemical peers\' P/E at the 30-Sep-2026 close sits below their own medians since 1-Oct-2022'],
      ['ROE / ROCE', 'Return on equity / on capital employed'],
      ['DCF / WACC', 'Discounted cash flow value; WACC is the cost of capital used to discount (12.5%, close to the cost of equity as debt is ~2% of EV)'],
      ['QIP', 'Qualified institutional placement: a share sale to institutions without a full public offer'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY23': '+10%: LSM prices under Chinese competition after COVID.',
  'sales@FY24': '−8%: fire at Site 2 on 29-Nov-2023.',
  'ebitdaMargin@FY24': '22.1%: lost production and a ₹13.9 cr inventory write-off (fire).',
  'pat@FY24': `₹82 cr; ₹${n1(epsEx(2024) / X.epsRep[2024] * 82.5)} cr before fire-related items.`,
  'otherIncome@FY24': 'Net of ₹13.8 cr fire-related exceptional items (Screener nets them here); QIP deposit interest.',
  'sales@FY25': '+41%: CEM ₹154 → 263 cr (Baker Hughes, Converge polyols).',
  'otherIncome@FY25': '₹34 cr interest on QIP deposits; net of ₹11.9 cr exceptional items.',
  'sales@FY26': '+38%: CEM ₹524 cr (+99%); includes a ₹25.8 cr loss-of-profit insurance claim.',
  'otherIncome@FY26': '₹4.6 cr interest, ₹16.1 cr forex gains, net of ₹9.0 cr exceptional items.',
  'interest@FY26': 'After ₹10.5 cr capitalised on projects.',
  'capex@FY26': 'Sites 3++, 4 and Magnum; ₹623 cr on the AR basis.',
  'cfo@FY26': '₹142 cr: inventory +₹140 cr, receivables +₹101 cr.',
  'sales@Q3FY26': 'Includes ₹20.8 cr loss-of-profit insurance claim.',
  'pat@Q4FY26': '₹7 cr inventory loss in a warehouse fire (Mar-2026) and year-end provisions.',
  'sales@Q1FY27': '+27% YoY: CEM +75%, LSM −5% (price +22.5%, volume −22%).',
  'sales@FY27E': 'GAM build: CEM +38%, LSM +10%, CRAMS +18%; no insurance claim.',
  'interest@FY27E': '7.5% on average net debt + leases − capitalised interest.',
  'eps@FY29E': `₹${n1(epsU[2])}: Magnum ramp; depreciation and interest rise.`,
};

module.exports = { risks, glossary, statementNotes };

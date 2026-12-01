// Hindustan Copper report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./HINDCOPPER.ctx');
const { ruleText } = require('../../src/ratings');
const { F, BL, n0, n1, price, MULT, OWN, rating, buyBelow, sellAbove, medTp, ebitdaSep, shares, evNowFy28, peNowFy28, evAt, evMove } = X;
const perTurn = ebitdaSep / shares;
const lme1k = BL.micT[1] * 1000 * BL.usdInr[1] * BL.realPctLme[1] / 100 * (1 - BL.royaltyPct[1] / 100) / 1e7; // ₹ cr of FY28E EBITDA per $1,000 LME
const vol1k = (lme1k * BL.lmeUsd[1] / 1000 / BL.micT[1] * 1000) - BL.cashCostRsT[1] * 1000 / 1e7; // ₹ cr per 1,000 t of MIC, FY28E
const fx1 = lme1k * BL.lmeUsd[1] / 1000 / BL.usdInr[1]; // ₹ cr per ₹1 on USD/INR

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a scarce asset at a full price, earning a record copper price that may not last; ${rating}`,
  blocks: [
    { callout: '**What you are buying:** India\'s only copper miner, with all the operating leases and ~45% of the country\'s copper ore, no debt, ~₹800 cr of cash, a 30% payout, and a plan to triple ore output by FY31 that the Government wants to happen. In FY26-Q1FY27 it earned more than ever because copper hit records and smelters paid miners above LME.' },
    { callout: `**What you are paying:** ${n1(evNowFy28)}x FY28E EV/EBITDA and ${n1(peNowFy28)}x FY28E EPS on our numbers, above its own ${n1(OWN.med)}x median since 2021, while Indian non-ferrous peers trade ${Math.abs(evMove).toFixed(1)}% ${evMove < 0 ? 'below' : 'above'} their five-year medians. The price assumes copper stays near the record and the expansion arrives on time; HCL has not yet shown it can do the second. On the house method the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Low-Medium', `The stock would have to fall ~${Math.round((1 - buyBelow / price) * 100)}% from ₹${n1(price)}`],
      ['Copper holds above ~$13,500 into FY28 (mine supply stays disrupted)', 'Medium', `Each $1,000 ≈ ₹${n0(lme1k)} cr of FY28E EBITDA (~${Math.round(lme1k / F.ebitda[1] * 100)}%); at the 30-Sep price held, the value is in the sensitivity table`],
      ['Volume beats: ~40 kt of MIC by FY28 (Kolihan, Kendadih, ICC grades)', 'Low-Medium', `Each 1,000 t ≈ ₹${n0(vol1k)} cr of FY28E EBITDA`],
      ['Malanjkhand winder contract awarded and capex rising toward plan', 'Medium', 'The 5 Mtpa ramp starts ~30 months after award'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Copper falls to ~$10,000 as Grasberg, Kamoa-Kakula and Chile recover and US tariff stockpiles unwind', 'Medium', `~₹${n0(2 * lme1k)} cr of FY28E EBITDA vs our case; bear case {{scen.bear.tp|inr}}`],
      ['TC/RCs turn positive again (concentrate surplus)', 'Medium', 'Realisation falls toward 95% of LME: ~₹200 cr of EBITDA'],
      ['Volume misses again (winders, contractors, water, monsoon)', 'Medium-High', `Each 1,000 t ≈ ₹${n0(vol1k)} cr of EBITDA; the multiple would also fall`],
      ['Share supply: further Government OFS, a QIP of up to 9.70 cr shares', 'Medium', 'Up to ~9% EPS dilution; OFS done at ~10% discounts'],
      ['Rupee strengthens', 'Low', `Each ₹1 ≈ ₹${n0(fx1)} cr of FY28E EBITDA`],
      ['Governance: a board without enough independent directors; policy-led capital allocation (critical-mineral ventures, KABIL)', 'Medium', 'Cash diverted to lower-return projects'],
    ], source: 'GAM Research; AR FY26; analyst meet (18-Sep-2025)' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** on today's numbers, and would stop being sellers above ~₹${n0(sellAbove)} if copper settled well above our $${n0(BL.lmeUsd[1])} FY28E deck or MIC volume moved toward 40 kt.`,
      `**Why we are below the street (median ₹${n0(medTp)}):** the multiple is not the difference (our ${MULT.base}x is the stock's own history, close to where it trades); the copper price and volume are. Anand Rathi's FY28E EBITDA at our multiple would be worth ~₹${n0((MULT.base * X.AR.ebitda.FY28E + X.ncSep) / shares)} a share.`,
      `**Biggest swing factors:** the LME (each $1,000 ≈ ₹${n0(lme1k)} cr of FY28E EBITDA, ~₹${n0(lme1k * MULT.base / shares)} a share at ${MULT.base}x), the multiple (each 1x ≈ ₹${n0(perTurn)} a share) and volume.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Copper sold FY26', v: '27,369 t', d: '25,630 t in FY24' },
      { k: 'LME copper', v: '~$14,400', d: '30-Sep-2026; $9,369 FY25 average' },
      { k: 'Ore plan', v: '12.2 Mtpa', d: 'by FY31, from 3.7 Mt in FY26' },
      { k: 'EV/EBITDA FY28E', v: `${n1(evNowFy28)}x`, d: `own forward median since 2021 ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Ore / grade', 'Rock mined for its copper; grade is the share of copper in it (HCL ~0.65-0.85%, so ~130 t of ore per tonne of copper).'],
      ['Concentrate / MIC', 'Ore is crushed and floated into a concentrate holding 17-26% copper. Metal in concentrate (MIC) is the tonnes of copper it contains: what HCL sells.'],
      ['Smelter / refinery / cathode', 'Plants that turn concentrate into pure copper (cathode). India\'s are owned by Hindalco, Vedanta and Adani; HCL\'s are idle.'],
      ['LME', 'London Metal Exchange: the world benchmark copper price, in US$ per tonne.'],
      ['TC/RC', 'Treatment and refining charges: the fee a miner pays a smelter, deducted from the LME value. Negative TC/RCs mean smelters pay miners a bonus because concentrate is scarce.'],
      ['Payable / quotational period', 'The share of contained copper the buyer pays for (~95-96%), and the later period whose average LME sets the final price.'],
      ['MDO', 'Mine developer and operator: a contractor that invests in, develops and runs a mine for a share of revenue (Rakha: 12.5% to HCL).'],
      ['Royalty / DMF / NMET', 'Payments to the state on minerals mined (royalty, a % of LME value), plus the District Mineral Foundation and National Mineral Exploration Trust levies.'],
      ['QIP / OFS', 'Qualified institutional placement (new shares sold to institutions); offer for sale (the Government selling existing shares).'],
      ['EV/EBITDA', 'Enterprise value (market value less net cash) ÷ EBITDA (profit before interest, tax, depreciation and other income).'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own median multiple over the same window on the valuation date.'],
      ['DCF', 'Discounted cash flow valuation: future free cash flow discounted at the required return (here the cost of equity).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitda@FY20': '₹−242 cr: smelters at Ghatsila and Dahej suspended; net loss ₹569 cr.',
  'sales@FY21': '+115%: concentrate sales replace smelting; FY20 was depressed.',
  'ebitda@FY24': '₹547 cr: LME $8,365; MIC sold 25,630 t.',
  'sales@FY25': '+21%: LME $9,369 (+12%); MIC sold 24,457 t (Kolihan winder breakdown).',
  'sales@FY26': '+49%: LME $10,817 (+15%), negative TC/RCs, MIC sold 27,369 t (+12%).',
  'ebitda@FY26': '₹1,463 cr, 47.5% margin: price-driven.',
  'otherIncome@FY26': 'Net of the ₹95.75 cr exceptional provision for the post-retirement medical scheme (other income before it ₹72 cr).',
  'ebitda@Q4FY26': '₹628 cr, a record: LME $12,831 and the usual March production push.',
  'ebitda@Q1FY27': '₹508 cr (54% margin) at LME $13,349; ore 0.968 Mt.',
  'sales@FY27E': `GAM: ${n0(BL.micT[0])} t of MIC at LME $${n0(BL.lmeUsd[0])}, 95 rupee, 103% of LME.`,
  'ebitda@FY28E': `GAM: LME $${n0(BL.lmeUsd[1])} at 100% of LME; ${n0(BL.micT[1])} t; cash cost ₹4.85 lakh/t.`,
  'capex@FY29E': 'GAM: ₹2,000 cr (plan ₹2,227 cr): Malanjkhand shaft equipping and concentrators.',
};

module.exports = { risks, glossary, statementNotes };

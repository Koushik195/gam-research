// Shyam Metalics and Energy report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./SHYAMMETL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, A, b, n0, n1, price, OWN, MULT, rating, buyBelow, sellAbove, medTp, ebSep, fwdEvNow, fwdPe, shares, nc27, segSep, vaShare, vaShare26 } = X;
const perCr = v => n0(v * MULT.base / shares); // ₹ a share per ₹v cr of Sep-28E EBITDA

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a careful, low-cost builder whose next five years are already in the price; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** a low-cost, integrated maker of mostly commodity steel products (${n1(100 - vaShare26)}% of FY26 EBITDA) with growing value-added lines (${n1(vaShare(2))}% by FY29E on our numbers); EBITDA of ₹${F.ebitda.map(n0).join(' / ')} cr and EPS of ₹${F.eps.map(n1).join(' / ')} in FY27-29E; a balance sheet that moves from net cash to modest net debt as ₹8,100 cr goes into capex over three years; and a family management with a strong building record and some governance blemishes.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(fwdPe)}x FY28E EPS and ${n1(fwdEvNow)}x FY28E EBITDA on our numbers, against the stock's own forward EV/EBITDA median of ${n1(OWN.med)}x. Our ${MULT.base}x Sep-28E EBITDA (₹${n0(ebSep)} cr), less ₹${n0(-nc27)} cr of net debt and ₹834 cr of minorities, gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. The street median is ₹${n0(medTp)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Low-Medium', `A ~${Math.round((1 - buyBelow / price) * 100)}% fall; between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)} it would be a HOLD`],
      ['Steel prices recover (safeguard duty, eastern demand)', 'Medium', `+1 pt of carbon-steel margin ≈ ₹${n0(F.seg.carbon.revenue[1] / 100)} cr of FY28E EBITDA (₹${perCr(F.seg.carbon.revenue[1] / 100)} a share)`],
      ['Value-added lines reach guidance (CRM ₹10-11k/t, aluminium ₹35-40k/t) and hold through a weak quarter', 'Medium', 'Quarterly EBITDA per tonne by line'],
      ['Projects commission early and capex stays within accruals', 'Medium', 'Sponge iron (Q2-Q3 FY27), SBQ mill, stainless melt shop; net debt each half-year'],
      ['ED attachment lifted without findings', 'Medium', 'Adjudicating authority decision on the 15-Apr-2026 order'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Long-steel and intermediate prices fall back to the FY24-25 trough', 'Medium', 'Our bear case gives {{scen.bear.tp|inr}}'],
      ['Capex overruns or slips (hot strip mill, stainless flat, SBQ)', 'Medium', 'More net debt, a possible equity raise (₹4,500 cr enabling resolution), returns diluted'],
      ['Governance: an adverse PMLA finding, more lending to promoter companies', 'Low-Medium', 'De-rating; the ED matter touches raw-material sourcing'],
      ['Suppliers shorten credit (payables ~130 days)', 'Low-Medium', 'Several hundred crore of working capital to fund'],
      ['Alloy and aluminium margins revert from Q1FY27 highs', 'Medium', `Our FY27E already assumes some reversion; alloys are ₹${n0(segSep.alloys)} cr of Sep-28E EBITDA`],
      ['De-rating to the 2022-23 multiples (4-6x)', 'Medium', `Our bear multiple (${MULT.bear}x) comes from those years`],
    ], source: 'GAM Research; AR FY26; quarterly results' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** and would rate it HOLD between there and ~₹${n0(sellAbove)} on today's numbers.`,
      `**This is mainly a call on what is already priced.** The stock has re-rated from ~4-6x forward EBITDA in 2022-23 to ~9x now while margins stayed near 12-14%. Each 0.5x on the multiple is ~₹${n0(0.5 * ebSep / shares)} a share; each 10% on our EBITDA ~₹${n0(0.1 * ebSep * MULT.base / shares)}.`,
      '**What would change our mind:** two quarters of value-added EBITDA per tonne at guidance through a weak steel market, capex funded without new equity, and a clean end to the ED matter.',
      '**Be aware of a 25% free float and a crowded Buy consensus:** the price can run ahead of any estimate of value for a long time, as it did in 2026.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Carbon steel share of EBITDA', v: `${n0(100 - vaShare26)}%`, d: `FY26; ${n0(100 - vaShare(2))}% in FY29E on our numbers` },
      { k: 'Sep-28E EBITDA', v: `₹${n0(ebSep)} cr`, d: `FY26 ₹${n0(A.ebitda[b])} cr` },
      { k: 'Capex still to spend', v: '₹9,580 cr', d: 'Jun-2026; ₹2,900 cr in FY27' },
      { k: 'EV ÷ FY28E EBITDA', v: `${n1(fwdEvNow)}x`, d: `own forward median ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['mtpa / lakh tonnes', 'Million tonnes a year (capacity) / 100,000 tonnes.'],
      ['Pellets / sponge iron (DRI) / pig iron', 'Iron-ore fines baked into balls / iron made by reducing ore with coal / iron made in a blast furnace.'],
      ['Billets / TMT / wire rod / structurals', 'Semi-finished steel / reinforcing bars for construction / rolled coil for wire / angles, channels and beams.'],
      ['Metallics / intermediates', 'Pellets, sponge iron and pig iron: inputs to steelmaking, partly sold to other mills.'],
      ['CRM / galvalume / colour-coated', 'Cold-rolling mill / steel sheet coated with aluminium-zinc / pre-painted sheet (roofing).'],
      ['HSM / SBQ', 'Hot strip mill (makes flat hot-rolled coil) / special bar quality steel for auto and engineering parts.'],
      ['Ferro alloys / specialty alloys', 'Alloys of iron with chrome, manganese or silicon, added to steel; ferro chrome is the key input to stainless.'],
      ['Captive power', 'Power a company generates for its own plants, here largely from waste heat and gases of its own furnaces.'],
      ['Operating EBITDA', 'Revenue less operating costs, before other income, depreciation, interest and tax (= Screener\'s operating profit). The company\'s headline EBITDA adds other income.'],
      ['EBITDA per tonne / realisation', 'EBITDA or revenue divided by tonnes sold.'],
      ['CWIP', 'Capital work in progress: money spent on plants not yet in use.'],
      ['Minorities (NCI)', 'The share of subsidiaries owned by outsiders, here mainly 40% of Ramsarup Industries.'],
      ['QIP', 'Qualified institutional placement: a sale of new shares to institutions.'],
      ['PMLA / ED', 'Prevention of Money Laundering Act / Enforcement Directorate, the agency that investigates under it.'],
      ['EV/EBITDA', 'Market value plus debt and minorities, less cash and investments, divided by EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['DCF', 'Discounted cash flow valuation; discount rate 12.8% here (the cost of equity).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY16': 'Standalone; steel downturn, a loss of ₹62 cr.',
  'sales@FY18': 'First consolidated year on Screener (FY15-17 standalone).',
  'ebitda@FY20': 'Steel and alloy prices fell; inventory built up (203 days).',
  'sales@FY22': '+65%: commodity boom and new capacity; IPO in Jun-2021.',
  'ebitda@FY22': 'Peak: 25% margin.',
  'pat@FY22': 'EPS ₹67.6, still the record.',
  'ebitda@FY23': 'Steel and alloy prices fell; margin 12%.',
  'pat@FY24': 'QIP in Jan-2024 (₹1,385 cr; 2.41 cr new shares).',
  'pat@FY25': 'Higher depreciation as new plants started.',
  'sales@FY26': '+22%: volume +26% (49.5 lakh tonnes).',
  'capex@FY26': 'Blast furnace, CRM Phase II, aluminium plant.',
  'pat@Q2FY24': 'Includes a tax credit (tax rate −261% on Screener).',
  'ebitda@Q4FY26': 'Price rises in steel; CRM Phase II from April.',
  'ebitda@Q1FY27': 'Best quarter since FY22: 14.0% margin.',
  'ebitda@FY27E': 'GAM: +28%; management guides 20-30%.',
  'capex@FY27E': 'Guidance ~₹2,900 cr.',
  'capex@FY28E': 'Guidance ~₹3,000 cr.',
};

module.exports = { risks, glossary, statementNotes };

// Ashok Leyland (ASHOKLEY) report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./ASHOKLEY.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, shares, EVS, MULT, rating, buyBelow, sellAbove, ebSep, medStreetMult, valAt, evNow, HLF_VAL } = X;
const r5 = v => Math.round(v / 5) * 5;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a better truck company priced for the cycle to stay good; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** India's No. 2 truck maker and No. 1 bus maker (~30% and 34% shares), a 12-13% EBITDA margin that was 3.5% five years ago, ~29% ROE, a seasonal net cash pile (₹2.3-5.9K cr), a 61% stake in a growing lender that is about to list (~₹${n0(HLF_VAL / shares)} a share on our basis), and an EV business that has finally turned a profit in India.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS; ${n1(evNow)}x forward EV/EBITDA for the standalone business against a ${n1(EVS.med)}x median since the FY23 turnaround, with auto peers ~6% below their own medians. On the street's SOTP method with our derived multiple the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Medium', `A ~${Math.round((1 - buyBelow / price) * 100)}% fall; the 52-week low was ₹${n0(X.M.price.low52)}`],
      ['Margin back above 13% as commodities ease from Q3FY27', 'Medium', 'Quarterly EBITDA margin, steel prices, price rises holding'],
      ['Volumes hold up in H2FY27 against the GST-cut base', 'Medium', 'Monthly sales from October'],
      ['HLF lists at a premium to our proxy value', 'Medium', 'NCLT sanction; merged-entity trading'],
      ['Promoter pledge falls', 'Low-Medium', 'SAST disclosures'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['The CV cycle turns (fleet profits, rates, the post-GST base, diesel)', 'Medium', 'Volumes fell 49% from FY19 to FY21; bear case {{scen.bear.tp|inr}}'],
      ['Commodity inflation outruns price rises', 'Medium-High', `Each 1pp of EBITDA margin ≈ ₹${n0(r5(F.sales[1] * 0.01 * MULT.base / shares))} a share at our multiple`],
      ['Promoter pledge: a margin call forces share sales', 'Low-Medium', 'An overhang on the price; no effect on operations'],
      ['More capital into subsidiaries (HLF, HHF, OHM, Switch) or group entities', 'Medium', 'Each ₹1,000 cr that earns nothing is ~₹1.7 a share'],
      ['Share loss in multi-axle trucks; Tata Motors (CV) gets more aggressive after buying Iveco', 'Medium', 'Lower volume and pricing'],
      ['HLF credit costs rise (impairments +48% YoY in Q1FY27, per Whalesbook)', 'Medium', 'Lower HLF value; capital calls'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would move to BUY below ~₹${n0(buyBelow)}** and to SELL above ~₹${n0(sellAbove)} on today's numbers.`,
      `**This is a multiple call, not an earnings call.** Our earnings match the street; the street pays ${medStreetMult}x (median) to 15x for the standalone business, we pay ${MULT.base}x because the stock's own median since the turnaround is ${n1(EVS.med)}x and auto stocks have de-rated since. At the street median multiple our numbers give ~₹${n0(r5(valAt(medStreetMult)))}.`,
      `**Each 1x on the operating multiple is ~₹${n0(ebSep.base / shares)} a share.**`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Vehicles, FY26', v: '2,20,437', d: 'a record; FY21 1,00,715' },
      { k: 'EBITDA margin, Q1FY27', v: '10.1%', d: 'FY26 13.0%; FY21 3.5%' },
      { k: 'HLF on the listed proxy', v: `₹${n0(HLF_VAL / shares)}/share`, d: 'after a 20% discount' },
      { k: 'Forward EV/EBITDA', v: `${n1(evNow)}x`, d: `median since Apr-2023 ${n1(EVS.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['CV, M&HCV, ICV, LCV, MAV', 'Commercial vehicles; medium and heavy CVs (trucks and buses above ~7.5 tonnes); intermediate CVs; light CVs (here 2-4.1 tonne goods carriers); multi-axle vehicles.'],
      ['STU', 'State transport undertaking: government-owned bus operators that buy through tenders.'],
      ['VAHAN', 'The government vehicle-registration database, used for retail market share.'],
      ['Standalone vs consolidated', 'Standalone = Ashok Leyland Ltd alone; consolidated adds subsidiaries such as HLF (a lender) and Switch. The street values the standalone company and adds the subsidiaries separately.'],
      ['HLF, HHF, NDL Ventures', 'Hinduja Leyland Finance (vehicle and SME lender, 61.12% owned); its housing-finance subsidiary; the listed company HLF is merging into (25 NDL shares per 10 HLF shares).'],
      ['Listed proxy', 'Valuing an unlisted stake with the market price of a listed company it is about to become (here NDL Ventures).'],
      ['Bonus issue', 'Free shares to existing holders (1:1 in July 2025): doubles the share count and halves per-share figures; value unchanged.'],
      ['Pledge / margin loan', 'Shares given as security for a loan; if the price falls the lender can ask for more security or sell.'],
      ['EV/EBITDA, SOTP', 'Enterprise value (market value less net cash and investments) ÷ EBITDA; sum of the parts: valuing each part separately and adding them up.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move / de-rating', 'How far comparable stocks trade below their own median multiple over the same window, on the valuation date.'],
      ['Turnaround rule', 'House rule (24-Nov-2026): when earnings jump from a loss or near zero to a much higher level inside the valuation window, the window starts after the break.'],
      ['DCF / WACC', 'Discounted cash flow valuation; the required annual return used to discount future cash (here the cost of equity, as the company has net cash).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': 'The trough: volumes 1,00,715 (−49% from FY19) on axle-load norms, the NBFC crisis, BS-VI and Covid.',
  'pat@FY21': 'Loss of ₹314 cr.',
  'otherIncome@FY22': 'Includes a ₹527 cr exceptional gain; profit before it was ~₹25 cr.',
  'sales@FY23': '+67%: volumes +50% to 1,92,205 as the cycle recovered.',
  'ebitdaMargin@FY24': '12.0% (+390bp): price discipline, cost cuts, mix (LCVs, spares, defence).',
  'cfo@FY25': '₹7.8K cr: a ₹3.7K cr working-capital release.',
  'sales@FY26': 'Record: 2,20,437 vehicles (+13%), GST cut lifted H2.',
  'otherIncome@FY26': 'Includes −₹212 cr of exceptional items (₹308 cr labour-code charge in Q3).',
  'pat@FY26': '₹3,566 cr reported; ₹3,914 cr before exceptional items (company).',
  'otherIncome@Q3FY26': 'Includes the ₹308 cr one-off labour-code charge.',
  'sales@Q4FY26': 'Record quarter: 69,458 vehicles, revenue ₹14,160 cr.',
  'opm@Q1FY27': 'Commodity inflation: material cost 71.5% of revenue (+90bp YoY).',
  'sales@Q1FY27': '+10%: 48,763 vehicles; exports −18% (UAE plant disruption).',
  'sales@FY27E': 'GAM: vehicles +10% (April-August +20%, H2 ~+2%); revenue per vehicle +1.5%.',
  'ebitdaMargin@FY27E': 'GAM: 12.2%: Q1 10.1%, Q2 the commodity peak, H2 ~13%.',
  'pat@FY28E': 'GAM: +18%: volume +7%, margin back to 13.0%.',
  'sales@FY29E': 'GAM: +6%; a late-cycle year (volume +3%).',
};

module.exports = { risks, glossary, statementNotes };

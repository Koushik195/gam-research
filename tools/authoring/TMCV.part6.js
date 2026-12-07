// Tata Motors Ltd (TMCV) report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./TMCV.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, shares, EVS, MULT, rating, buyBelow, sellAbove, medTp, ebSep, medStreetMult, valAt, evNow } = X;
const r5 = v => Math.round(v / 5) * 5;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: the best truck franchise in India, priced for a cycle that stays good; ${rating}`,
  blocks: [
    { callout: '**What you are buying:** India\'s CV leader (35.7% share, 55% in heavy trucks), a 12-13% EBITDA margin, ROCE above 60%, net cash of ₹7.1K cr, 190.6 mn Tata Capital shares, a growing parts/services/EV business, and an option (or a burden) in Iveco from November 2026.' },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS; ${n1(evNow)}x forward EV/EBITDA for the operations, against a ${n1(EVS.med)}x median since listing and auto peers that de-rated ~10% over the same months. On the street's SOTP method with our derived multiple the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Medium', `A ~${Math.round((1 - buyBelow / price) * 100)}% fall; the stock traded at ₹388 in Apr-2026`],
      ['Volumes hold up in H2FY27 against the GST-cut base', 'Medium', 'Monthly wholesales and VAHAN share from October'],
      ['Margins back above 13% as commodities ease', 'Medium', 'Quarterly EBITDA margin; steel prices; discounts'],
      ['Iveco closes on good terms with the equity raise priced well and early synergies', 'Low-Medium', 'Acceptance level, financing, Iveco H2-2026 results'],
      ['Share back toward 40% (FY28 aspiration)', 'Low-Medium', 'SCV & pickup share vs Mahindra'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['The CV cycle turns (diesel, rates, freight rates, post-GST base)', 'Medium', 'Volumes can fall double digits in a downturn; operating leverage works in reverse (bear case {{scen.bear.tp|inr}})'],
      ['Iveco: overpaying, European truck downturn, integration, Italian commitments', 'Medium', 'Debt of up to ~€3.8 bn guaranteed by the company; ~€1 bn equity raise (~7% dilution at the 30-Sep price)'],
      ['Commodity inflation outruns price rises', 'Medium', `Each 1pp of EBITDA margin ≈ ₹${n0(r5(F.sales[1] * 0.01 * MULT.base / shares))} a share at our multiple`],
      ['Share loss in small CVs and to VECV/Ashok Leyland in trucks', 'Medium', 'Lower volumes and pricing'],
      ['Tata Capital share price falls (stake ~₹6.2K cr)', 'Medium', 'Each 10% ≈ ₹1.4 a share after our 20% discount'],
      ['EV transition in trucks needs new capex and cell supply', 'Low-Medium', 'Higher investment spending than the 2-4% guided'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would move to BUY below ~₹${n0(buyBelow)}** and to SELL above ~₹${n0(sellAbove)} on today's numbers.`,
      `**This is a multiple call, not an earnings call.** Our earnings match JM and MOSL; the street pays ${medStreetMult}x (median) to 14x for the operations, we pay ${MULT.base}x because the stock's own median since listing is ${n1(EVS.med)}x and auto stocks have de-rated since. At the street median multiple our numbers give ~₹${n0(r5(valAt(medStreetMult)))}; at 14x ~₹${n0(r5(valAt(14)))}.`,
      `**Each 1x on the operating multiple is ~₹${n0(ebSep.base / shares)} a share.**`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Domestic CV share, FY26', v: '35.7%', d: 'HCV 55.0%; Q1FY27 36.8%' },
      { k: 'EBITDA margin, Q1FY27', v: '11.7%', d: 'company basis; FY26 13.2%' },
      { k: 'Net cash, Jun-2026', v: '₹7.1K cr', d: '+ Tata Capital ₹6.2K cr at market' },
      { k: 'Forward EV/EBITDA (ops)', v: `${n1(evNow)}x`, d: `median since listing ${n1(EVS.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['CV, HCV, ILMCV, SCV & PU, CVP', 'Commercial vehicles; heavy trucks; intermediate, light and medium trucks; small commercial vehicles and pickups; CV passenger (buses and vans).'],
      ['Wholesales vs retail / VAHAN', 'Wholesales are factory dispatches to dealers; retail is sales to customers. VAHAN is the government vehicle-registration database used for market share.'],
      ['Demerger, record date', 'Splitting a company into two listed companies; shareholders on the record date (14-Oct-2025) got one TMCV share for each Tata Motors share.'],
      ['Joint operation (Tata Cummins)', 'A 50:50 venture whose assets, revenue and costs are included line by line (50%) in Tata Motors\' standalone accounts.'],
      ['TMF Holdings', 'Former holding company of Tata Motors Finance; now holds 186.2 mn Tata Capital shares received when Tata Motors Finance merged into Tata Capital.'],
      ['Tender offer (Iveco)', 'A public offer to buy all shares of a listed company (Iveco, Milan) at a fixed price during an acceptance period.'],
      ['Bridge loan', 'Short-term acquisition debt to be replaced later by equity and long-term loans.'],
      ['Exceptional items', 'Large one-off gains or charges shown separately (impairments, stamp duty, Labour Codes).'],
      ['PLI / grant income', 'Production-linked incentives and other government grants; counted in company EBITDA, in other income on Screener.'],
      ['EV/EBITDA, SOTP', 'Enterprise value (market value less net cash and investments) ÷ EBITDA; sum of the parts: valuing each part separately and adding them up.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move / de-rating', 'How far comparable stocks trade below their own median multiple over the same window, on the valuation date.'],
      ['ROCE', 'Return on capital employed: operating profit ÷ capital (equity + debt) used in the business.'],
      ['DCF / WACC', 'Discounted cash flow valuation; the required annual return used to discount future cash (here the cost of equity, as TMCV has net cash).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY25': 'Nine months only (Jul-2024 to Mar-2025): the company was incorporated on 23-Jun-2024 and the accounts are re-presented as if demerged since then. 12-month pro forma revenue ₹69,419 cr.',
  'pat@FY25': 'Nine months; after ₹285 cr of exceptional items.',
  'sales@FY26': '+11% on the pro forma FY25 (the +47% shown compares with nine months): wholesales +14% to 428.1k; GST cut lifted H2.',
  'ebitdaMargin@FY26': '12.9% (company basis 13.2%, +120bp): pricing discipline, cost cuts, mix.',
  'otherIncome@FY26': 'Includes −₹3,700 cr of exceptional items (TMF Holdings impairment ₹2,313 cr, stamp duty ₹962 cr, Labour Codes ₹363 cr).',
  'pat@FY26': '₹3,362 cr reported; ₹5,859 cr before exceptional items.',
  'cfo@FY26': 'Strong: working capital released ₹3,060 cr; FCF ₹9.2K cr (company).',
  'otherIncome@Q2FY26': '−₹2,366 cr exceptional: TMF Holdings impairment after Tata Capital\'s IPO; demerger costs.',
  'pat@Q2FY26': 'Loss after exceptional items; ₹933 cr before them.',
  'otherIncome@Q3FY26': '−₹1,545 cr exceptional: stamp duty on demerger land transfers, Labour Codes, Iveco acquisition costs.',
  'sales@Q4FY26': 'Record quarter: 131.8k wholesales (+25%).',
  'opm@Q1FY27': 'Commodity inflation (−340bp) partly offset by price, mix and operating leverage.',
  'sales@Q1FY27': '+23%: wholesales +26% to 108.7k; Indonesia deliveries began.',
  'sales@FY27E': 'GAM: wholesales +12.1% (domestic +8%, exports ~48k with Indonesia); revenue per vehicle flat (mix).',
  'ebitdaMargin@FY27E': 'GAM: 12.3%: Q1 11.3%, Q2-Q4 ~12.6% after the July price rise.',
  'pat@FY28E': 'GAM: +17%: volume +6%, margin 12.9%.',
  'sales@FY29E': 'GAM: +5%; Indonesia order ends, domestic +4%.',
};

module.exports = { risks, glossary, statementNotes };

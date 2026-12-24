// Happy Forgings report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./HAPPYFORGE.ctx');
const { ruleText } = require('../../src/ratings');
const { F, AS, n0, n1, price, OWN, POST, MULT, SENS, rating, buyBelow, sellAbove, medTp, epsSep, sepNow, shares } = X;
const r10 = v => Math.round(v / 10) * 10;
const mPt = F.sales[1] / 100, epsPt = mPt * (1 - AS.taxRate[1] / 100) / shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: an excellent business at a price that assumes everything goes right; ${rating}`,
  blocks: [
    { callout: '**What you are buying:** the highest-margin forger in India (EBITDA ~31%, gross ~60%), debt-free, self-funding, with a credible plan to move from trucks and tractors into heavy industrial and PV parts, run by a founder family with a clean record.' },
    { callout: `**What you are paying:** ${n1(price / F.eps[1])}x our FY28E and ${n1(sepNow)}x our Sep-28E EPS (~${Math.round(X.trailPe)}x trailing). Since mid-2024 the stock has traded at a median ${n1(OWN.med)}x forward, and the auto-component sector sat below its own medians on 30-Sep-2026. That gives ${MULT.base}x and {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. Even the post-re-rating window (${n1(POST.med)}x since Apr-2026, no sector move) gives ₹${n0(r10(SENS.postNoMove * epsSep.base))}; only the street's 37-38x multiples on street EPS support the price.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Low', `The stock would have to fall ~${Math.round((1 - buyBelow / price) * 100)}%`],
      ['Heavy line in commercial production on time with named programmes', 'Medium', 'Q3-Q4FY27 trials; first revenue in FY28; order-book conversion'],
      ['Margins above 32% with solar running', 'Medium', 'Quarterly EBITDA margin from Q4FY27'],
      ['Exports recover (Europe CV and farm)', 'Low-Medium', 'Direct export share above 16%; CV exports back to growth'],
      ['Earnings well above ours (street-like EPS)', 'Medium', 'Revenue run-rate above ₹550 cr a quarter in FY28'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Indian truck and tractor cycles turn after strong FY26-27', 'Medium', 'CV + farm are ~65% of revenue; utilisation falls with them'],
      ['Heavy line late or slow to qualify', 'Medium', 'Depreciation without revenue; ROCE falls further'],
      ['Promoter sale to meet the 25% public-float rule', 'High (timing)', '~3.5% of the company (~₹670 cr at the 30-Sep price) to be placed'],
      ['De-rating from a re-rated multiple', 'Medium-High', `At our ${MULT.base}x the stock is worth {{dcf.tp|inr}}; each 1x of P/E ≈ ₹${n0(epsSep.base)} a share`],
      ['Freight and input costs not recovered', 'Medium', `Each 1pp of margin ≈ ₹${n0(mPt)} cr of FY28E EBITDA, ~₹${n1(epsPt)} of EPS`],
      ['Our multiple is too low if the market keeps paying for growth', 'Medium', `At Motilal Oswal's 38x our EPS gives ~₹${n0(r10(38 * epsSep.base))}, still below the price`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On today's numbers the rule gives HOLD below ~₹${n0(sellAbove)} and BUY below ~₹${n0(buyBelow)}.**`,
      `**This is a valuation call, not a business call.** The street (median ₹${n0(medTp)}) uses 37-38x on EPS ~15-25% above ours; we use the stock's own history (${n1(OWN.med)}x since mid-2024) and the sector's de-rating. The business quality is not in question; the price is.`,
      `**Biggest swing factor:** the multiple. Each 1x of P/E is ~₹${n0(epsSep.base)} a share; each 1pp of EBITDA margin is ~₹${n1(epsPt)} of FY28E EPS, ~₹${n0(epsPt * MULT.base)} a share at our multiple.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'EBITDA margin', v: '31.3%', d: 'Q1FY27; fourth quarter above 30%' },
      { k: 'Order book', v: '~₹950 cr', d: 'peak annual revenue over 2-3 years; 61% of FY26 revenue' },
      { k: 'Heavy line', v: '~₹650 cr', d: 'parts up to 3 t; revenue from FY28' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(sepNow)}x`, d: `own median ${n1(OWN.med)}x since Jul-2024` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Forging', 'Shaping hot steel by pressing or hammering it in dies; gives stronger parts than casting.'],
      ['Crankshaft', 'The engine shaft that turns the pistons\' up-and-down motion into rotation; HFL\'s main product.'],
      ['Machining', 'Cutting and grinding a forged part to its final shape and tolerance; adds value and margin.'],
      ['Press tonnage (e.g. 14,000T)', 'The force a forging press can apply; bigger presses make heavier parts.'],
      ['Vertical upsetter / near-net', 'A press that forges a part close to its final shape, saving material and machining.'],
      ['Realisation per kg', 'Revenue divided by tonnes sold; rises with machining and heavier, complex parts.'],
      ['Deemed / indirect exports', 'Parts sold to Indian customers that go into products they export.'],
      ['DDP', 'Delivered duty paid: the seller bears freight and duties to the customer\'s plant.'],
      ['Order book (peak annual revenue)', 'Management\'s estimate of yearly revenue from won programmes once they run at full volume.'],
      ['Minimum public shareholding', 'SEBI/SCRR rule: listed companies must have at least 25% public shareholders, within a set period after listing.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Forward P/E', 'Share price ÷ EPS of the next full financial year.'],
      ['Sector move (de-rating)', 'How far comparable stocks trade above or below their own median P/E over the same window, on the valuation date.'],
      ['Regime break', 'A lasting change in how the market values a stock; flagged, and shown as a sensitivity, under the house rule.'],
      ['P/E, EV/EBITDA', 'Share price ÷ EPS; enterprise value (market value less net cash) ÷ EBITDA.'],
      ['DCF / WACC / Ke', 'Discounted cash flow; weighted cost of capital; cost of equity (the engine discounts at Ke; equal to WACC here as there is no net debt).'],
      ['ROCE / ROE', 'Operating profit ÷ capital employed; net profit ÷ shareholders\' equity.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY20': '−26%: Indian truck downturn and Covid at year-end.',
  'sales@FY22': '+47%: truck and tractor recovery; Dugri plant.',
  'sales@FY23': '+39%: crossed ₹1,000 cr; eight crankshaft lines.',
  'otherIncome@FY24': 'Interest on the IPO money (Dec-2023, ₹400 cr fresh).',
  'sales@FY25': '+4%: export CV and farm markets fell.',
  'otherIncome@FY25': 'Includes ₹6.4 cr of one-time insurance income.',
  'ebitdaMargin@FY26': '30.4%: mix (89% machined), stable realisation on lower steel prices.',
  'capex@FY26': '₹461 cr: 10,000T press, machining, heavy-line foundations.',
  'cfo@FY26': '94% of EBITDA: working capital released.',
  'otherIncome@Q4FY26': '~₹4.5 cr forex loss in the quarter.',
  'sales@Q1FY27': '+27%: volume +23%, realisation +3%.',
  'opm@Q1FY27': '31.3%: fourth quarter above 30%; price increases partly in.',
  'sales@FY27E': 'GAM: CV +12%, farm +18%, industrials +35%, off-highway +25%, PV +60%.',
  'capex@FY27E': 'GAM: guided ₹450-500 cr (heavy line, solar).',
  'ebitdaMargin@FY28E': 'GAM: solar and heavy-line mix; +1pp.',
  'sales@FY29E': 'GAM: ~₹2,530 cr vs Motilal Oswal ₹3,000 cr.',
};

module.exports = { risks, glossary, statementNotes };

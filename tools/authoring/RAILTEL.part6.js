// RailTel report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./RAILTEL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, pc, pc1, price, MULT, SENS, MV, FM, rating, buyBelow, sellAbove, epsSep, at, sepNow, isec, dy, postMed } = X;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a debt-free PSU at ${n1(sepNow)}x Sep-28E EPS; ${rating} on the house multiple, with low-margin growth as the catch`,
  blocks: [
    { callout: '**What you are buying:** a fibre network along the railway tracks earning a ~38% EBITDA margin on ~₹1,500 cr of telecom revenue, a fast-growing but thin-margin government project business (₹2,800 cr at 4-5%), a ₹11,747 cr order book, ~₹730 cr of net treasury, no debt and a ~30% payout. EPS has grown ~22% a year since FY23 and we expect ~14% a year to FY29E.' },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(sepNow)}x Sep-28E EPS. Since 2021 the market has paid a median ${n1(FM.median)}x forward for RailTel (${n1(postMed)}x since the 2023 re-rating). On the street's method and the house multiple (${MULT.base}x) the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}). The only broker (ICICI Securities, Reduce ₹${isec.tp}) uses 20x; the DCF gives {{dcf.blend.methods.2.value|inr}}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Data-centre revenue on track for ₹300 cr (FY27) and the Noida 5 MW phase live by May-2027', 'Medium', 'Telecom revenue growth above 10% and EBITDA margin near 38%'],
      ['Kavach billing starts and project margins hold at 4.5-5%', 'Medium', 'Quarterly project segment margin; Kavach OEM approval'],
      ['Collections improve: receivable days and the ECL charge fall', 'Low-Medium', 'Half-yearly balance sheet (Sep-2026)'],
      ['OFS done or shelved, removing the supply overhang', 'Medium', 'DIPAM announcements'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Government OFS of 5-10% in FY27 (on the Railways\' list)', 'Medium', 'Supply at a discount; ~₹420-850 cr of stock at today\'s price'],
      ['Project margins slip to 3-3.5% as larger, more competitive orders come in', 'Medium', 'Each 0.5 point on FY28E project revenue is ~₹20 cr of EBITDA (~4% of PAT)'],
      ['Pure telecom keeps shrinking (NLD renewals, broadband price war)', 'Medium-High', 'Telecom growth below 5% (5% a year in FY27-28E) would cut FY28E EPS by ~12%'],
      ['Receivables and ECL keep rising; cash conversion stays poor', 'Medium', 'Lower dividends, more provisions, a lower multiple'],
      ['The railway-PSU basket de-rates further', 'Medium', `At the bear multiple (${MULT.bear}x) on base EPS the stock is worth ~₹${n0(at(MULT.bear))}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**This is a multiple call, and we say so.** The house rule takes RailTel's own forward P/E median since 2021 (${n1(FM.median)}x) and applies the railway-PSU move (${pc1(MV.rail)}): ${MULT.base}x. The answer is stable across peer sets (telecom set ₹${n0(at(SENS.tel))}-${n0(at(SENS.telEv))}, post-2023 window ₹${n0(at(SENS.post))}) but not across all of them: RITES and Container Corp alone give ₹${n0(at(SENS.core))} and the street's 20x gives ~₹${n0(Math.round(20 * F.eps[1] / 5) * 5)}.`,
      `**We would move to HOLD above ~₹${n0(buyBelow)}** and to SELL above ~₹${n0(sellAbove)} on today's numbers, or sooner if the project margin falls below 4% or pure telecom revenue keeps shrinking.`,
      `**Biggest swing factors:** the multiple (each 1x is ~₹${n1(epsSep.base)} a share), the telecom margin and the timing of any OFS. Dividend yield ${n1(dy)}%.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Order book', v: '₹11,747 cr', d: '31-Jul-2026; 2.7x FY26 revenue' },
      { k: 'Project share of revenue', v: '65%', d: 'FY26; 34% in FY21' },
      { k: 'Telecom share of segment EBITDA', v: '84%', d: 'FY26' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(sepNow)}x`, d: `own median since 2021: ${n1(FM.median)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Right of way', 'The legal right to lay cable on land you do not own; RailTel uses the railway\'s land along the tracks.'],
      ['NLD / ISP / IP-1', 'National long distance (leased lines and bandwidth) / internet service provider / infrastructure provider (dark fibre, towers, space).'],
      ['RailWire', 'RailTel\'s home-broadband brand, sold through local franchise partners who own the last-mile cable.'],
      ['Edge data centre', 'A small data centre close to users in a smaller city.'],
      ['MeitY empanelment', 'Approval by the IT ministry to host government workloads in the cloud.'],
      ['Kavach', 'India\'s automatic train protection system, which stops trains from passing signals or colliding.'],
      ['Project work (system integration)', 'Turnkey contracts to design, buy, install and hand over IT/ICT systems; much of the revenue is bought-in hardware.'],
      ['Segment result', 'A segment\'s profit as the company reports it: after its costs and depreciation, before unallocated items, interest and tax.'],
      ['Telecom EBITDA (our measure)', 'The telecom segment result plus depreciation; all of RailTel\'s fixed assets sit in telecom.'],
      ['ECL', 'Expected credit loss: a provision for receivables that may not be collected; RailTel books it as an "exceptional item".'],
      ['Order book', 'The value of signed contracts not yet billed.'],
      ['CPSE / Navratna / DIPAM', 'Central public-sector enterprise / a status giving more financial autonomy / the finance-ministry department that manages government stakes, dividends and stake sales.'],
      ['OFS', 'Offer for sale: the government sells existing shares through the stock exchanges, usually at a floor price below the market.'],
      ['P/E, EV/EBITDA', 'Share price ÷ earnings per share; enterprise value (market value less net cash) ÷ EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median P/E on the valuation date.'],
      ['Regime break', 'A lasting change in how the market values a stock (here the 2023-24 re-rating of railway PSUs) that makes its long-run median a mix of two levels.'],
      ['DCF', 'Discounted cash flow valuation; future free cash flow discounted at the cost of equity (no debt here).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '+24%: project revenue up to ₹452 cr.',
  'ebitdaMargin@FY21': '24.5%: projects at 34% of revenue.',
  'sales@FY23': '+29%: projects ₹788 cr (+65%).',
  'ebitdaMargin@FY23': '19.4%: project segment margin 4.7%.',
  'sales@FY24': '+31%: projects ₹1,302 cr, above telecom for the first time.',
  'cfo@FY24': '₹556 cr: advances and payables on new orders.',
  'sales@FY25': '+35%: projects ₹2,115 cr.',
  'otherIncome@FY25': '₹52 cr: ₹73 cr (incl. finance income) less ₹21.7 cr of ECL booked as exceptional.',
  'fcf@FY25': 'Negative: receivables +₹313 cr, capex ₹325 cr.',
  'sales@FY26': '+23%: projects +31%, telecom +10% (Q4 video-surveillance connectivity, partly catch-up).',
  'ebitdaMargin@FY26': '14.9%: telecom EBITDA margin up to 39%, projects 3.9%.',
  'otherIncome@FY26': '₹26 cr: ₹50 cr (incl. finance income) less ₹24.4 cr of ECL.',
  'pat@FY26': '+15%: ₹346 cr, EPS ₹10.79.',
  'sales@Q4FY26': 'Record ₹1,669 cr: 44% of the year\'s project revenue in one quarter.',
  'pat@Q1FY27': 'Flat: ₹7 cr ECL vs a ₹3 cr write-back a year earlier.',
};

module.exports = { risks, glossary, statementNotes };

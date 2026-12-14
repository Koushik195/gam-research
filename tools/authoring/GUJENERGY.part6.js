// Gujarat Energy report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./GUJENERGY.ctx');
const { F, n0, n1, n2, pc1, price, sh, OWN, MULT, TRX, rating, buyBelow, sellAbove, ruleText, tpOf, X21, now, nc27, INV } = X;
const perC = v => n0(v * MULT.base / sh), cashPs = (nc27 - INV.book - INV.other) / sh;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a decent business and a lot of cash, at a price that trusts neither. ${rating}, but only just`,
  blocks: [
    { callout: `**What you are buying:** India's largest city gas network, a gas trader earning over ₹1,100 cr a year, and cash of about ₹${n0(cashPs)} a share by September 2027. The Gujarat government controls all of it.` },
    { callout: `**What you are paying:** ₹${n2(price)}, or ${n1(price / F.eps[1])}x FY28E EPS. After cash, stakes and trading, the market pays ${n1(now.m)}x EBITDA for city gas. It paid ${n1(OWN.med)}x on the median day since July.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['A clear plan for the cash: higher dividend, buyback or a well-priced project', 'Medium', 'Promised by the December 2026 quarter'],
      ['City gas margin holds above ₹6 per scm', 'Medium', `Each ₹0.5 is about ₹${perC(0.5 * 36.5 * 10.1)} a share`],
      ['Trading earns ₹300 cr or more in normal quarters', 'Medium', 'September and December quarters'],
      ['Factories outside Morbi reach 3 mmscmd', 'Medium', 'New pipes in Ahmedabad Rural, Thane and Dahej'],
      ['The market gives back part of the old multiple', 'Low-medium', `At ${n1(X21)}x city gas the value is ₹${n0(tpOf({ c: X21 }).tp)}`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could go wrong', head: ['Risk', 'Likelihood', 'Effect'], wide: [2], rows: [
      ['Morbi falls back below 2 mmscmd as propane gets cheaper', 'Medium-high', `1 mmscmd is about ₹${perC(36.5 * 5.6)} a share. HOLD`],
      ['The cash goes into a low-return state project', 'Medium', `A 25% loss on the cash is about ₹${n0(0.25 * cashPs)} a share. HOLD`],
      ['LNG stays near US$20', 'Medium', 'Margins shrink, or factories switch fuel'],
      ['Less cheap domestic gas for CNG', 'High, gradual', 'CNG prices must rise or margins fall; CNG is still 46% cheaper than petrol'],
      ['Licence exclusivity ends and rivals open CNG pumps', 'Medium', 'Slower CNG growth; we already assume less than management does'],
      ['Vedanta or tax claims succeed', 'Low-medium', 'Up to ₹31 a share. HOLD'],
      ['GSPC LNG needs more money', 'Medium', '₹2,984 cr of debt; ₹445 cr of dues already turned into shares'],
      ['The state sells shares', 'Low-medium', 'No plan announced that we know of'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**BUY holds up to about ₹${n0(buyBelow)}.** Above that, on today's numbers, the rating would be HOLD. It would turn to SELL above ₹${n0(sellAbove)}.`,
      '**This is a small-margin BUY.** The price is only a few rupees below the line, and the multiple rests on three months of trading. We would buy slowly and keep the position modest until the cash plan is known.',
      '**What would change our mind:** city gas margin under ₹5 per scm for two quarters, a large project outside the gas business, or more money for the LNG terminal or the power plants.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Cash and deposits', v: '~₹7,200 cr', d: 'August 2026, before a ₹835 cr dividend' }, { k: 'CNG growth', v: '13%', d: 'June quarter, year on year' }, { k: 'Morbi volume', v: '8 → 3 mmscmd', d: 'May-June to August 2026' },
      { k: 'City gas multiple', v: `${n1(MULT.base)}x`, d: `price implies ${n1(now.m)}x; old history ${n1(X.OWN21.med)}x` }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'Company; GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
    ['mmscmd', 'Million standard cubic metres of gas a day.'], ['scm', 'Standard cubic metre. City gas margins are quoted in rupees per scm.'], ['CGD', 'City gas distribution: selling CNG and piped gas in a licensed area.'],
    ['CNG / PNG', 'Compressed natural gas for vehicles / piped natural gas for homes, shops and factories.'], ['LNG', 'Gas cooled into liquid so it can be shipped. Turned back into gas at a terminal.'], ['Spot LNG', 'Cargoes bought one at a time at the day\'s price.'],
    ['APM gas', 'Cheap gas from old Indian fields, at a price set by the government and given first to homes and CNG.'], ['New-well gas', 'Gas from new wells in old fields, priced higher than APM gas.'], ['Morbi', 'The town in Gujarat that makes most of India\'s ceramic tiles.'], ['Propane', 'A fuel sold in tanks. The main rival to piped gas in Morbi.'],
    ['Take-or-pay', 'A contract in which the buyer pays for agreed volumes even if it does not use them.'], ['E&P', 'Exploration and production of oil and gas.'], ['GSPC / GSPL', 'The state\'s former gas trading parent and pipeline company, both merged into Gujarat Energy on 1-May-2026.'], ['GSPL Transmission', 'The pipeline business, separated and listed on 30-Sep-2026.'], ['GSFS', 'Gujarat State Financial Services, the state-owned finance company that holds most of the cash.'], ['PNGRB', 'The regulator of gas pipelines and city gas licences.'],
    ['Pooling of interests', 'An accounting method that adds merged companies together at book value, as if they had always been one.'], ['EV/EBITDA', 'Company value without its cash and debt, divided by profit before interest, tax and depreciation.'], ['Sep-28E', 'Half of FY28E plus half of FY29E.'], ['Sector move', 'How far similar shares trade from their own median multiple.'], ['DCF', 'A value based on future cash flows, discounted to today.'],
  ], source: 'GAM Research' } }],
};

const statementNotes = {
  'sales@FY22': 'Higher gas prices, not more profit: costs rose as fast as revenue and EBITDA stayed at about ₹2,100 cr.',
  'ebitdaMargin@FY22': 'Same EBITDA on 67% more revenue.',
  'otherIncome@FY24': 'More cash on deposit (₹926 cr in March 2024, ₹681 cr a year earlier).',
  'pat@FY26': 'FY25 had a ₹1,250 cr tax credit. Profit before tax rose 38%.',
  'sales@Q1FY27': 'City gas volume up 39% and crisis gas prices.',
  'ebitda@FY23': 'Old Gujarat Gas: high gas prices passed on; volume fell to 8.4 mmscmd.',
  'sales@FY25': 'First merged year (trading, E&P and wind added). Not comparable with FY24.',
  'ebitda@FY25': 'Merged company, without the pipelines (AR FY26 comparatives).',
  'pat@FY25': 'Continuing operations ₹3,482 cr, including a ₹1,250 cr tax credit. Screener shows ₹4,204 cr with the pipelines.',
  'otherIncome@FY25': 'Negative because ₹862 cr of one-off costs are netted off. The pipelines\' ₹722 cr profit, which Screener includes here, is taken out.',
  'sales@FY26': '−13%: Morbi moved to propane; lower trading volume.',
  'otherIncome@FY26': 'Interest ₹428 cr, dividends ₹85 cr; after one-off costs.',
  'eps@FY26': '₹24.50 on 93.82 cr shares, as in the annual report. Screener shows ₹33.39 on old shares.',
  'ebitda@Q3FY26': 'FY26 less the other three quarters; matches Motilal Oswal.',
  'ebitda@Q1FY27': 'Morbi 5.7 mmscmd; trading ₹731 cr.',
  'ebitda@FY27E': 'GAM: June quarter plus about ₹600 cr a quarter.',
  'ebitda@FY28E': 'GAM: city gas 9.73 mmscmd at ₹5.6 per scm; trading ₹1,150 cr.',
};

module.exports = { risks, glossary, statementNotes };

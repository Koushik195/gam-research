// Maharashtra Seamless report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./MAHSEAMLES.ctx');
const { n0, n1, price, evMULT, EVS, EVB, ALTTP, rating, buyBelow, sellAbove, ebSep, trSep, trPs, evSector, pc1, evAtPrice, exCashPe, mv, tpTr80, F, shares, mcap } = X;
const tpPerPp = pp => Math.round(evMULT.base * (F.sales[1] + F.sales[2]) / 2 * pp / 100 / shares);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a sound pipe business at a fair price, and a cash pile you do not control; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** India's largest seamless-pipe maker, with over half the home market, the approvals ONGC and Oil India require, no debt and an AA+ rating. Volumes are steady near 420 kt a year. You are also buying ₹${n0(-X.ndMar26)} cr of mutual funds and bonds (${n0(-X.ndMar26 / mcap * 100)}% of the market value) whose mix is not disclosed, whose gains and losses run through reported profit, and which management says it will hold, without a cap, until a distressed asset turns up. The pipe business has no pricing power: profit per tonne halved between FY24 and FY26.` },
    { callout: `**What you are paying:** ${n1(evAtPrice)}x our Sep-28E EBITDA after giving full credit for the treasury, against a ${n1(EVS.med)}x median forward EV/EBITDA since 2021; ${n1(exCashPe)}x the operations' earnings. The house rule (${n1(EVS.med)}x × the ${pc1(evSector)} steel-pipe peer move = ${evMULT.base}x Sep-28E EBITDA of ₹${n0(ebSep.base)} cr, plus ₹${n0(trSep)} cr of treasury) gives {{dcf.tp|inr}}. The cross-checks straddle it: P/E ₹${n0(mv('pe').value)}, DCF ₹${n0(mv('dcf').value)}. The price is within 5% of our target.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['The import duty is renewed for five years with wider product coverage', 'Medium', `Decision due by 27-Jan-2027. Each 1pp of FY28-29E EBITDA margin is worth ~₹${tpPerPp(1)} a share at ${evMULT.base}x`],
      ['ONGC and Oil India tendering returns to earlier levels', 'Medium', 'Oil-sector share of the order book (₹714 cr at Jul-2026); seamless EBITDA above ₹15,000 a tonne for more than two quarters'],
      ['Exports hold near 20% of dispatches', 'Medium', 'Export share of the order book; US tariff changes'],
      ['Cash is returned: a buyback, a special dividend or a higher payout', 'Low', 'Management: "There is no cap" on cash. A return of even a third of it would remove the case for a discount'],
      ['A well-priced acquisition of a distressed pipe asset', 'Low-medium', 'United Seamless Tubulaar (2020) is the precedent that worked'],
      ['The share price itself', '–', `On a {{dcf.tp|inr}} target the rule gives BUY below ~₹${n0(buyBelow)}, HOLD up to ~₹${n0(sellAbove)} and SELL above`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['The duty lapses or is renewed with gaps', 'Medium', 'Bear case: growth −4pp, margin −3.5pp; target {{scen.bear.tp|inr}}'],
      ['PSU tenders slow again once the Jul-2026 order book is shipped', 'Medium', 'The book covers three to four months; H2FY27 is not visible'],
      ['A fall in equity or gold markets', 'Medium', 'Other income was −₹51 cr in Q4FY26; a 10% fall in the fund portfolio would be ~₹350 cr, about ₹26 a share'],
      ['Cash goes into an unrelated or related-party asset', 'Low-medium', `Overseas rig and mining ventures were written down before; treasury at a 20% discount gives ₹${n0(tpTr80)}`],
      ['A competitor returns to tenders after its API problem', 'Medium', 'Part of the 2026 order gain reverses'],
      ['Gas or billet supply disruptions', 'Low', 'Q1FY27 lost volume to a gas-supply disruption at the Telangana plant'],
      ['Another restructuring attempt', 'Medium', 'The May-2026 scheme was withdrawn; terms of any new one are unknown'],
    ], source: 'GAM Research' } },
    { callout: `**How we would act:** ${rating} at ₹${n0(price)} with a {{dcf.tp|inr}} target. The rule gives a multiple close to what the market already pays, so the call rests on two judgements we want to be open about. First, we count the treasury at full book value; if you think undistributed cash in undisclosed funds deserves a discount, the value is nearer ₹${n0(tpTr80)}, and on P/E alone ₹${n0(mv('pe').value)}. Second, we use the whole window since 2021; the since-April-2023 window (${n1(EVB.med)}x) gives ~₹${n0(ALTTP.postBreak)}. We would buy below ~₹${n0(buyBelow)}, or on evidence that the cash will be returned. The treasury (₹${n0(trPs)} a share at Sep-27E) limits the downside; nothing in the next two quarters looks likely to break the range.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Glossary', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], wide: [1], rows: [
      ['Seamless pipe', 'Pipe pierced and rolled from a solid steel billet, with no weld; used where pressure or temperature is high'],
      ['OCTG', 'Oil-country tubular goods: the casing and tubing that line an oil or gas well'],
      ['ERW pipe', 'Electric-resistance-welded pipe, formed from steel coil and welded along its length'],
      ['API grade', 'Made to American Petroleum Institute standards; needed for most oil and gas tenders'],
      ['Premium connections', 'Proprietary threaded joints for well pipe that seal gas-tight; sold at a higher price than standard API threads'],
      ['Billet', 'A solid round bar of steel, the raw material for seamless pipe'],
      ['Anti-dumping duty / minimum import price', 'A duty that brings the landed price of imported pipe up to a set floor'],
      ['Melt-and-pour rule', 'PSU buyers accept only pipe made from steel melted in India'],
      ['kt', 'Thousand tonnes'],
      ['EBITDA per tonne', 'Operating profit before depreciation divided by tonnes sold: the industry\'s measure of margin'],
      ['Order book', 'Value of contracted orders not yet shipped'],
      ['Treasury / net treasury', 'Cash, deposits, bonds and mutual funds held by the company, less its borrowings'],
      ['Fair-value gain', 'The rise in the market value of investments during the period, booked as income even if nothing was sold'],
      ['ICD', 'Inter-corporate deposit: a loan from one company to another'],
      ['Demerger / scheme of arrangement', 'A court-approved split of one company into several, with shareholders receiving shares in each'],
      ['EV / EV/EBITDA', 'Enterprise value = market value of equity less net treasury (or plus net debt); divided by operating profit before depreciation'],
      ['Forward multiple / Sep-28E', 'Price (or EV) ÷ next full fiscal year\'s earnings; Sep-28E = half FY28E plus half FY29E'],
      ['Trough year', 'A year whose earnings are below half the best of the previous three; left out of the multiple history'],
      ['Regime break', 'A lasting change in earnings or valuation that makes a long-run median a poor guide'],
      ['DCF / FCFF', 'Discounted cash flow; free cash flow to the firm'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY22': '₹692 cr on pre-tax profit of ₹511 cr: tax credit from the United Seamless Tubulaar merger.',
  'sales@FY23': '+36%: oil-capex and export boom; exports 25% of dispatches.',
  'ebitdaMargin@FY24': '22.2%: seamless EBITDA ₹25,931 a tonne, the cycle peak.',
  'sales@FY25': '−2.5%: volumes up (442 kt of seamless), prices down.',
  'ebitdaMargin@FY25': '17.2%: seamless EBITDA ₹16,288 a tonne.',
  'sales@FY26': '−11%: fewer oil-sector tenders, exports under 10%, Chinese imports.',
  'ebitdaMargin@FY26': '14.3%: seamless EBITDA ₹12,591 a tonne.',
  'otherIncome@FY26': 'Fair-value gains on funds ₹221 cr; one-off preference-share gain ₹57 cr.',
  'capex@FY27E': 'Telangana finishing line and solar; part of the ₹852 cr programme.',
  'otherIncome@FY27E': '9.9% on opening treasury: Q1 alone was ₹174 cr.',
  'otherIncome@FY28E': '7.5% yield on opening net treasury.',
  'ebitdaMargin@FY28E': 'Fades from FY27E: order book shows only a few months.',
  'otherIncome@Q4FY26': '−₹51 cr: mark-to-market losses on funds.',
  'otherIncome@Q1FY27': '₹174 cr: 54% of pre-tax profit.',
  'ebitdaMargin@Q1FY27': '16.4%: richer oil and export mix; 96 kt of seamless.',
};

module.exports = { risks, glossary, statementNotes };

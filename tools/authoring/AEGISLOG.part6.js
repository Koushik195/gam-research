// Aegis Logistics report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./AEGISLOG.ctx');
const { ruleText } = require('../../src/ratings');
const { F, GB, n0, n1, price, MULT, SENS, FM, rating, buyBelow, sellAbove, epsSep, at, fwdNow, sepNow, mv, sotpView, medTp, shares } = X;
const perTurn = Math.round(epsSep.base * 10) / 10, per1000 = GB.distribution[1] / 10, epsPer1000 = per1000 * 0.765 / shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: ${rating}. A good terminal business priced as if a war windfall were permanent`,
  blocks: [
    { callout: '**What you are buying:** India\'s largest private network of liquid and LPG port terminals (much of it through a 44.71%-owned listed subsidiary), a fast-growing LPG distribution business, a new ammonia line, ~₹5,940 cr of group liquidity and a US$5 bn expansion plan. You are also buying a distribution margin that quadrupled because of the Middle East war.' },
    { callout: `**What you are paying:** ${n1(fwdNow)}x FY28E and ${n1(sepNow)}x Sep-28E EPS on our numbers, against a forward-P/E history whose median is ${n1(FM.median)}x. The house rule gives ${MULT.base}x and {{dcf.tp|inr}} ({{dcf.upside|chg}}). Even on management's ₹7,000/t (our bull case) and the stock's own median multiple the value is {{scen.bull.tp|inr}}; MOSL's 35x on our EPS gives ₹${n0(at(35))}; the street median target is ₹${n0(medTp)}. Our target is far below the street because we do not assume the war margin stays, and because the rule does not let us pay more than the stock's own history (adjusted for the sector).` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Distribution margin holds above ₹7,000/t after Hormuz normalises', 'Medium', 'Quarterly gas EBITDA less ~₹1,000/t on throughput, per distribution tonne'],
      ['Throughput recovers to +20-25% a year (pipelines, VLGC jetty)', 'Medium', 'Quarterly logistics volumes; Kandla-Gorakhpur pipeline start'],
      ['Ammonia distribution reaches ~200k t at ~₹5,000/t', 'Low-Medium', 'First reported ammonia volumes'],
      ['A de-rating to below ~₹' + n0(buyBelow), 'n.a.', 'Our rule turns BUY there'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Margins fall back to the pre-war ~₹3,500-4,000/t', 'Medium', `Each ₹1,000/t ≈ ₹${n0(per1000)} cr of FY28E EBITDA (~₹${n1(epsPer1000)} of EPS)`],
      ['Multiple compresses towards history', 'High', `Each 1x of P/E ≈ ₹${n1(perTurn)} a share`],
      ['Large acquisition (Tristar talks) or Vadhavan (~₹20,000 cr) stretches the balance sheet', 'Medium', 'Gearing cap 0.6; equity issuance possible'],
      ['More assets move into AVTL; minorities rise', 'Medium', 'Aegis\'s share of new terminal profits below 45%'],
      ['PNG substitution and policy limits on industrial LPG', 'Medium', 'Slower distribution growth'],
      ['Execution delays at JNPA, Kandla, Kochi', 'Medium', 'Capex earns nothing while in CWIP'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On the rule, BUY below ~₹${n0(buyBelow)} and SELL above ~₹${n0(sellAbove)}.** The gap to the price is so large that only a sustained ₹7,000+/t margin and a multiple above the stock's history would close it.`,
      `**Biggest swing factors:** the distribution margin (each ₹1,000/t ≈ ₹${n1(epsPer1000)} of FY28E EPS) and the multiple (each 1x ≈ ₹${n1(perTurn)} a share).`,
      `**What would change our view:** two post-war quarters with distribution margins above ₹7,000/t, or throughput growth of 25%+, would raise our EPS; a sum-of-the-parts view (AVTL at market) gives ₹${n0(sotpView)} if the market keeps paying AVTL's price.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Distribution margin', v: '~₹17,300/t', d: 'Q1FY27; ~₹4,300 in FY25' },
      { k: 'Throughput Q1FY27', v: '−3%', d: 'terminals stalled by the war' },
      { k: 'Aegis\'s share of AVTL', v: '44.71%', d: 'minorities ₹208 cr in FY26' },
      { k: 'P/E Sep-28E', v: `${n1(sepNow)}x`, d: `own forward median since 2021: ${n1(FM.median)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['LPG', 'Liquefied petroleum gas (propane/butane): cooking gas and an industrial and vehicle fuel.'],
      ['Throughput / logistics', 'Tonnes of LPG handled through Aegis\'s terminals for customers (mostly oil marketing companies).'],
      ['Distribution', 'LPG Aegis buys and sells itself: bulk to industry, packed cylinders, autogas.'],
      ['Distribution margin', 'Gas EBITDA less ~₹1,000 a tonne on throughput, divided by distribution tonnes (management\'s method).'],
      ['Static capacity / ullage', 'Tonnes or kilolitres the tanks hold at once; spare space available to store product.'],
      ['VLGC', 'Very large gas carrier (~44,000 t of LPG); cheaper freight per tonne than medium carriers.'],
      ['Cryogenic terminal', 'Refrigerated tanks that store LPG at very low temperature at atmospheric pressure: large, cheap per tonne.'],
      ['AVTL', 'Aegis Vopak Terminals, the listed terminals company (Aegis 44.71%, Vopak 42.23%).'],
      ['NCI / minorities', 'Non-controlling interests: the share of subsidiaries\' profit and equity owned by other shareholders.'],
      ['Normalised EBITDA', 'The company\'s segment EBITDA before forex, hedging and finance-related items.'],
      ['Take-or-pay', 'A contract where the customer pays for reserved capacity whether or not it uses it.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['DCF / Ke', 'Discounted cash flow valuation; Ke is the cost of equity used to discount future cash.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '−46%: lower LPG sales value in the Covid year; EBITDA still +40%.',
  'sales@FY23': '+86%: higher LPG sales value (prices); EBITDA +26%.',
  'ebitda@FY23': '+26%: CRL Terminals (Kandla) acquired.',
  'otherIncome@FY23': '₹187 cr: interest on a larger cash balance.',
  'sales@FY24': '−18%: lower LPG sales value; EBITDA +37%.',
  'ebitda@FY24': '+37%: new terminals; liquid EBITDA ₹396 cr.',
  'ebitda@FY25': '+19%: liquids ₹498 cr incl. take-or-pay; gas ₹675 cr.',
  'pat@FY26': '₹898 cr after ₹208 cr of minorities (AVTL IPO).',
  'ebitda@FY26': '+32%: distribution +45%; Q4 war margins.',
  'cfo@FY26': '₹2,028 cr: higher payables, lower receivables.',
  'ebitda@Q4FY25': '₹409 cr: liquids take-or-pay income.',
  'ebitda@Q4FY26': '₹624 cr: war; distribution ~₹18,200/t.',
  'ebitda@Q1FY27': '₹714 cr: distribution 277k t at ~₹17,300/t.',
  'pat@Q1FY27': '₹484 cr after ₹60 cr minorities (+269%).',
  'eps@FY28E': 'GAM: −12% as the distribution margin falls to ₹5,000/t.',
  'ebitda@FY27E': 'GAM: Q1 windfall, H2 at ₹4,500/t.',
};

module.exports = { risks, glossary, statementNotes };

// Inox Wind report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./INOXWIND.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, AS, n0, n1, n2, pc, price, MULT, altTp, epsSep, rating, buyBelow, sellAbove, b, epsCagr, medTp, stMult, Q1, FY26, mv } = X;
const peMult = MULT.base;
const ptEps = F.sales[1] / 100 * (1 - AS.taxRate[1] / 100) / F.shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: ${rating} by the rule, but not a stock we would rush to own`,
  blocks: [
    { callout: `**What you are buying:** a turbine maker that has returned to profit, with a ${n1(Q1.orderBookMw / 1000)} GW order book (about 3.4 GW firm), four modern plants, and half of a growing service business. You are also buying ₹${n0(FY26.receivables)} cr of unpaid customer bills, a record of missed revenue guidance, and growing sales to a group company.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E EPS and ${n1(price / F.eps[1])}x FY28E, for about ${Math.round(epsCagr)}% EPS growth a year and an 8% return on equity. The rule gives {{dcf.tp|inr}} (${peMult}x), {{dcf.upside|chg}} from ₹${n2(price)}: ${rating}. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more confident', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [0, 2], rows: [
      ['Revenue of about ₹1,200 cr in Q2FY27 and ₹1,750 cr a quarter in the second half', 'Medium-low', 'Quarterly revenue against our FY27E of ₹{{F.sales.0|num}} cr'],
      ['Receivable days fall below 300 and operating cash flow turns positive', 'Medium-low', 'Half-year balance sheet in November 2026'],
      ['Wind World India completes and is consolidated', 'High', 'Service revenue and margin in Q3FY27'],
      ['The other 1 GW of the Inox Clean agreement becomes firm, with advances paid', 'Medium', 'Order announcements; customer advances'],
      ['The company reports megawatts executed again', 'Low', 'Quarterly presentations'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could go wrong', head: ['Risk', 'Likelihood', 'Impact'], wide: [0, 2], rows: [
      ['FY27 falls short again', 'High', 'We already assume growth of {{F.salesGrowth.0|pct}}, not 75%. Flat sales would push EPS towards the bear case.'],
      ['Old bills are never paid', 'Medium', `₹${n0(FY26.receivablesOver1yr)} cr is over a year late, against provisions of ₹${n0(FY26.eclAllowance)} cr. The gap of ₹${n0(FY26.receivablesOver1yr - FY26.eclAllowance)} cr is about ₹${n0((FY26.receivablesOver1yr - FY26.eclAllowance) / F.shares)} a share before tax.`],
      ['It needs new capital', 'Medium', 'We forecast negative free cash flow in all three years. More shares would cut EPS.'],
      ['Margins slip as bigger rivals push 5 MW turbines', 'Medium', `Each point of EBITDA margin is worth ₹${n2(ptEps)} of FY28E EPS, or ${Math.round(ptEps / F.eps[1] * 100)}%`],
      ['Inox Clean slows its plans or cannot pay', 'Low-medium', `It is behind 1.5 GW or more of the order book, and Inox Wind guarantees ₹${n1(FY26.inoxCleanGuarantee)} cr of its bank borrowing`],
      ['Solar with batteries replaces wind in tenders after FY28', 'Medium', 'Orders dry up, as they did in FY18'],
    ], source: 'GAM Research' } },
    { p: `**How we would act.** The published rating is ${rating} because our rule, applied as written, gives ₹${n0(V.tp)}. We do not adjust the result to suit our opinion, but we should be open about it: this is the weakest kind of ${rating}. It rests on 2025 share prices that the market no longer pays. On the brokers' ${stMult}x the stock is worth ₹${n0(altTp.street)}, about what it costs today. On the multiple since February it is worth ₹${n0(altTp.post)}. Our bear case is {{scen.bear.tp|inr}}, {{scen.bear.upside|chg}}. A cautious investor would wait for two things before buying: one strong quarter of deliveries, and a fall in receivables. By the rule, we would move to HOLD above ₹${n0(buyBelow)} and to SELL above ₹${n0(sellAbove)}.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['MW / GW', 'Megawatt, and gigawatt (1,000 MW): the size of a turbine or wind farm.'],
      ['Nacelle', 'The housing at the top of the tower that holds the generator.'],
      ['Equipment supply', 'The company delivers turbines; the customer builds the farm.'],
      ['Turnkey / EPC', 'Engineering, procurement and construction: the company builds the whole wind farm.'],
      ['O&M', 'Operation and maintenance: looking after a wind farm for a yearly fee.'],
      ['Order book', 'Orders won but not yet delivered.'],
      ['MOU / LoA', 'Memorandum of understanding (an intention, not yet binding) / letter of award (a customer\'s formal notice that the order is won).'],
      ['Right of way', 'Permission to cross other people\'s land with roads and power lines.'],
      ['C&I', 'Commercial and industrial customers who buy power for their own use.'],
      ['FDRE / RTC', 'Tenders for firm or round-the-clock renewable power, usually mixing wind, solar and storage.'],
      ['ALMM', 'The government\'s list of approved turbine models and makers.'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation. We exclude other income and include provisions.'],
      ['Receivable days', 'How many days of sales customers still owe.'],
      ['ECL', 'Expected credit loss: money set aside for bills that may never be paid.'],
      ['Minorities', 'Outside shareholders of companies that Inox Wind controls but does not fully own.'],
      ['TReDS', 'A platform where banks pay a company\'s suppliers early and the company repays the bank later: a form of borrowing.'],
      ['High-seas sale', 'Selling imported goods to another buyer while they are still on the ship.'],
      ['Deferred tax', 'A tax charge in the accounts that is not paid in cash now.'],
      ['Related party', 'A company or person connected to those who control the business.'],
      ['Forward P/E', 'Share price divided by the next full year\'s EPS.'],
      ['Sep-28E EPS', 'Earnings for the 12 months to September 2028: half of FY28E plus half of FY29E.'],
      ['Sector move', 'How far similar companies\' P/E ratios sit above or below their own medians.'],
      ['DCF', 'Discounted cash flow: what future cash is worth today.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY16': 'Up 64% to ₹4,445 cr, the record year so far, when wind projects still sold power at fixed tariffs.',
  'sales@FY19': 'Tripled from a very low base to ₹1,436 cr, still less than a third of FY16.',
  'ebitdaMargin@FY18': 'From +16% to −18%: fixed costs stayed while revenue fell 86%.',
  'ebitdaMargin@FY19': 'Back to +10% as revenue tripled from the FY18 low.',
  'ebitdaMargin@FY20': 'From +10% to −15% as revenue halved to ₹760 cr.',
  'ebitdaMargin@FY22': 'The lowest margin of the slump, −48%, on revenue of ₹625 cr.',
  'ebitdaMargin@FY24': 'From −35% to +15%: revenue rose 137% while operating costs rose 49%.',
  'sales@Q2FY25': 'Nearly double the weak Q2FY24 (₹371 cr) as deliveries restarted.',
  'sales@Q3FY25': 'Up 81% on Q3FY24 in the second year of recovery.',
  'sales@Q4FY25': '₹1,275 cr: still the highest quarterly revenue since the recovery began.',
  'sales@FY18': 'India moved from fixed tariffs to auctions and orders stopped; revenue fell 86%.',
  'pat@FY18': 'First of seven straight years of losses.',
  'pat@FY23': 'The largest loss, ₹667 cr, on only ₹737 cr of revenue.',
  'sales@FY24': 'Revenue more than doubled as orders restarted; a small loss remained.',
  'sales@FY25': 'Doubled again: the first profitable year since FY17.',
  'otherIncome@FY25': 'Includes an ₹84 cr write-back of old balances.',
  'otherIncome@FY26': 'Includes ₹128 cr of gains on fund units that hold the service businesses being acquired.',
  'pat@FY26': 'Down 10%: tax of ₹210 cr (mostly deferred) and ₹44 cr to outside shareholders.',
  'eps@FY26': '₹405 cr to owners ÷ 172.82 cr shares. The audited accounts print ₹2.65, before the minority share.',
  'cfo@FY26': 'Receivables rose by about ₹1,800 cr; customer advances and supplier financing only partly covered it.',
  'capex@FY26': '₹649 cr in the audited group cash flow statement, including work in progress and changes in capital creditors and advances.',
  'otherIncome@FY28E': 'Investment gains stop once Wind World India is consolidated.',
  'pat@FY27E': 'Little growth: higher interest, and a larger share for outside shareholders.',
  'opm@Q4FY26': '16%: weak deliveries in what is normally the strongest quarter.',
  'sales@Q1FY27': 'Down 1% on a year earlier; the full-year guide is +75%.',
  'pat@Q1FY27': '₹64 cr before and ₹44 cr after the share of outside shareholders.',
};

module.exports = { risks, glossary, statementNotes };

// Paytm report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./PAYTM.ctx');
const { ruleText, ratingFor } = require('../../src/ratings');
const { F, AS, n0, n1, pc1, price, shares, peMULT, PALT, PEW, PEM, rating, buyBelow, sellAbove, medTp, epsSep, secPe, tpPe, mvM, Q1, FY26, BS } = X;
const rt = m => ratingFor((tpPe(m) / price - 1) * 100);
const perTurn = epsSep; // ₹ a share for each 1x of P/E
const perMargin = peMULT.base * (F.sales[1] + F.sales[2]) / 2 * 0.01 * (1 - (AS.taxRate[1] + AS.taxRate[2]) / 200) / shares; // 1 point of Sep-28E EBITDA margin

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a business that has turned, priced for more than the rule supports. ${rating}, with the whole street above us`,
  blocks: [
    { callout: `**What you are buying:** India's largest merchant-payments network (${Q1.devices} crore paying device merchants) with a fast-growing loan-distribution business on top, newly profitable (₹${n0(FY26.pat)} cr in FY26, ₹${Q1.pat} cr in Q1FY27), no debt and ₹${n0(BS.companyCash)} cr of own cash, plus an option on UPI MDR from Oct-2026.` },
    { callout: `**What you are paying:** ${n1(X.peSepNow)}x our Sep-28E EPS of ₹${n1(epsSep)}, against a median of ${n1(PEW.med)}x since Apr-2026. The house rule (own median moved ${pc1(secPe)} with the peers) gives ${peMULT.base}x and {{dcf.tp|inr}}. EV/EBITDA gives ₹${n0(mvM('ev').value)}, the DCF ₹${n0(mvM('dcf').value)}; the street, with more MDR and higher multiples, ₹${n0(medTp)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['MDR settles with a meaningful acquirer share (Macquarie-type ₹1,000 cr of FY28E revenue)', 'Medium', 'NPCI/RBI sharing formula after 15-Oct-2026; Q3FY27 payments revenue'],
      ['EBITDA margin reaches 15% before FY28 without MDR', 'Medium', 'Indirect costs keep growing at a quarter of the revenue rate'],
      ['Cash returned or put to work at a good return', 'Low-Medium', '₹13,529 cr cash balance; MTF, acquisitions, buyback'],
      ['The post-MDR multiple holds', 'Medium', `At ${PALT.mdr}x our EPS the value is ~₹${n0(tpPe(PALT.mdr))} (${rt(PALT.mdr)})`],
    ], source: 'Q1FY27 release and call; broker notes; GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['MDR economics go mostly to banks, or merchants route large payments around it', 'Medium', 'Our ₹550-700 cr a year of MDR revenue shrinks'],
      ['Credit cycle: lenders cut merchant and Postpaid loans', 'Medium', 'Financial services (31% of revenue, highest margin) slows sharply'],
      ['Regulation: new RBI action on payments, wallets, default guarantees or digital lending', 'Medium', 'The 2024 shock cut revenue by 31% in a year'],
      ['Competition from PhonePe and Google Pay on devices and credit', 'High', `Device rent per merchant already falling; each point of Sep-28E EBITDA margin ≈ ₹${n1(perMargin)} a share at ${peMULT.base}x`],
      ['Open legal matters (FEMA notice, First Games GST demand at the JV)', 'Low-Medium', 'Penalties; the JV demand is not on Paytm\'s balance sheet'],
      ['The market keeps paying today\'s multiple', 'Medium', `Each 1x of P/E ≈ ₹${n1(perTurn)} a share; bear case {{scen.bear.tp|inr}}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Thresholds on today's numbers:** a BUY below ~₹${n0(buyBelow)} and a SELL above ~₹${n0(sellAbove)}; the stock closed at ₹${n0(price)}.`,
      `**What we would underwrite:** ~23% revenue growth a year to FY29E and EBITDA margin rising to {{F.ebitdaMargin.2|pct}}, with ₹550-700 cr of MDR. At the post-break multiple (${PALT.mdr}x) that is worth ~₹${n0(tpPe(PALT.mdr))}, close to today's price: the rally has paid for the MDR news. We would not chase it at ${n1(X.peSepNow)}x.`,
      '**What would change our mind:** a settled MDR formula that gives acquirers a clear share, and two more quarters of indirect costs growing in single digits (upside); any RBI action touching PPSL or the lending partners (downside).',
      `**Biggest swing factor:** the multiple. Each 1x of P/E is ~₹${n1(perTurn)} a share; each point of Sep-28E EBITDA margin ~₹${n1(perMargin)}.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Revenue FY26', v: `₹${n0(FY26.revenue)} cr`, d: `+${Math.round((FY26.revenue / FY26.revenueFY25 - 1) * 100)}%; Q1FY27 +${Math.round((Q1.revenue / Q1.revenueQ1FY26 - 1) * 100)}%` },
      { k: 'EBITDA margin', v: `${Q1.ebitdaMargin}%`, d: 'Q1FY27 (Q1FY26 3.8%)' },
      { k: 'Own cash (Jun-26)', v: `₹${n0(Q1.cashBalance)} cr`, d: 'no debt; customers\' money excluded' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(X.peSepNow)}x`, d: `own median since Apr-26: ${n1(PEW.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['UPI', 'Unified Payments Interface: India\'s instant bank-to-bank payment rail; free to merchants until the Oct-2026 MDR on payments above ₹2,000.'],
      ['MDR', 'Merchant discount rate: the fee a merchant pays on a payment, shared among bank, network and acquirer.'],
      ['GMV', 'Gross merchandise value: the value of merchant payments processed by Paytm.'],
      ['MTU', 'Monthly transacting users: average consumers transacting on Paytm in a month.'],
      ['Soundbox', 'Paytm\'s speaker that announces payments; merchants pay a monthly subscription for it.'],
      ['Payment processing margin', 'What Paytm keeps on a payment after paying banks and card networks, as a share of GMV.'],
      ['Contribution profit', 'Company measure: revenue less payment processing charges, cashback and other direct costs.'],
      ['PIDF', 'Payments Infrastructure Development Fund: a subsidy for devices in smaller towns, ended Dec-2025.'],
      ['PPBL', 'Paytm Payments Bank, a 49% associate; licence cancelled by the RBI in Apr-2026, now in liquidation.'],
      ['PPSL', 'Paytm Payments Services Ltd, the wholly owned payment-aggregator subsidiary.'],
      ['Postpaid', 'A small credit line on UPI, funded by partner lenders and distributed by Paytm.'],
      ['MTF', 'Margin trade funding: loans to broking clients (Paytm Money) to buy shares.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade below (or above) their own median multiple over the same window, on the valuation date.'],
      ['Turnaround rule', 'House rule: when earnings break from loss to profit, the own-multiple window starts on the 1 April after the first full profit year.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY19': 'First year shown: Screener has no FY17-FY18 columns, so FY15-16 are dropped too.',
  'sales@FY22': 'IPO year (Nov-2021, ₹2,150 a share).',
  'sales@FY25': 'Revenue −31% after the RBI action against Paytm Payments Bank (Jan-2024).',
  'pat@FY25': 'Includes a ₹1,345 cr gain on selling ticketing to Zomato and a ₹522 cr ESOP-acceleration and impairment charge.',
  'otherIncome@FY25': 'Includes the ₹1,345 cr ticketing-sale gain (Screener nets exceptional items into other income).',
  'ebitda@FY26': 'First positive EBITDA year (₹502 cr company figure).',
  'pat@FY26': 'First full year of profit; after a ₹190 cr write-off of a loan to the First Games JV.',
  'otherIncome@FY26': 'Company other income ₹854 cr less ₹186 cr of exceptional items.',
  'eps@FY26': 'On 64.00 cr shares (Mar-26); reported basic EPS ₹8.66.',
  'cfo@FY26': 'Swings with merchant settlement balances; the company\'s own cash balance rose ₹506 cr in FY26.',
  'sales@FY27E': 'Line build: payments +30% (incl. ₹100 cr MDR), financial services +40%; guidance "higher than 22%".',
  'pat@FY27E': 'Tax 12%: unused tax losses (unrecognised deferred tax assets on ₹7,792 cr).',
};

module.exports = { risks, glossary, statementNotes };

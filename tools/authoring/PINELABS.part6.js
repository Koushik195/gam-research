// Pine Labs report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./PINELABS.ctx');
const { ruleText, ratingFor } = require('../../src/ratings');
const { F, n0, n1, pc1, price, shares, evMULT, ALT, EVW, rating, buyBelow, sellAbove, medTp, ebitdaSep, secEv, tpEv, mvM, sa, Q1, FY26, BS, adjM } = X;
const rt = m => ratingFor((tpEv(m) / price - 1) * 100);
const perTurn = ebitdaSep / shares; // ₹ a share for each 1x of EV/EBITDA
const perMargin = evMULT.base * (F.sales[1] + F.sales[2]) / 2 * 0.01 / shares; // 1 point of Sep-28E EBITDA margin

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a strong niche franchise, priced a little above what the rule supports. ${rating}, with the street well above us`,
  blocks: [
    { callout: `**What you are buying:** India's leading enterprise point-of-sale and in-store EMI platform plus the largest gift-card issuer, growing revenue ~20% a year, newly profitable (₹${n0(FY26.pat)} cr in FY26), with ₹${n0(BS.ownTreasury)} cr of own net treasury after the IPO. Adjusted EBITDA margin ${n1(FY26.adjEbitda / FY26.revenue * 100)}% in FY26, ${Q1.adjMargin}% in Q1FY27.` },
    { callout: `**What you are paying:** ${n1(X.evSepNow)}x our Sep-28E reported EBITDA (${n1(X.adjEvSepNow)}x adjusted), against a median of ${n1(EVW.med)}x since 14-May-2026. The house rule (own median moved ${pc1(secEv)} with the peers) gives ${evMULT.base}x and {{dcf.tp|inr}}. The P/E check gives ₹${n0(mvM('pe').value)}, the DCF ₹${n0(mvM('dcf').value)}; the street, on higher margins and multiples, ₹${n0(medTp)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Contribution margin recovers to 73-74% for FY27 as guided, and adjusted EBITDA margin moves toward the street\'s 25%+', 'Medium', 'Q2 and Q3 FY27 results'],
      ['UPI MDR passes through to acquirers on the brokers\' terms (₹155-160 cr of FY28E revenue)', 'Medium', 'The NPCI/RBI sharing formula, due within three months of 15-Oct-2026'],
      ['The oil-marketing-company and international contracts lift DITP growth above 20%', 'Medium', 'Terminal deployments; UAE, Malaysia and Philippines bank wins'],
      ['The block-sale overhang clears and the multiple returns toward the since-listing median', 'Medium', `At ${ALT.listed}x the value is ~₹${n0(tpEv(ALT.listed))} (${rt(ALT.listed)})`],
    ], source: 'Q1FY27 call; broker notes; GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Mix keeps shifting to low-margin prepaid distribution', 'High', `Margins stall; each point of Sep-28E EBITDA margin ≈ ₹${n1(perMargin)} a share at ${evMULT.base}x`],
      ['UPI and free devices (soundboxes, bank POS) erode card-machine economics', 'Medium', 'Lower device rentals and processing fees in DITP'],
      ['Client concentration (top-10 clients 29% of revenue, Morgan Stanley)', 'Medium', 'Loss of one large bank or brand partner hits IAP'],
      ['Regulation: payment-aggregator, prepaid-instrument and gift-card rules; GST demand of ₹214 cr (stayed)', 'Low-Medium', 'Penalties, a cash outflow of up to ₹353 cr of contingent liabilities'],
      ['Dilution from 5.84 cr options (~5% of shares) and further stock grants', 'High', 'EPS diluted; ESOP charge stays ~4-5% of revenue'],
      ['The market keeps paying today\'s multiple, or the peers de-rate further', 'Medium', `Each 1x of EV/EBITDA ≈ ₹${n1(perTurn)} a share; bear case {{scen.bear.tp|inr}}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating is close to the HOLD line.** On today's numbers the stock is a BUY below ~₹${n0(buyBelow)} and a SELL above ~₹${n0(sellAbove)}; it closed at ₹${n1(price)}. Working capital at the company's guide instead of the Mar-26 balance-sheet ratio would make it a HOLD (see Valuation).`,
      `**What we would underwrite:** ~20% revenue growth and a steady climb in margins (adjusted ${adjM.map(n1).join('% / ')}% for FY27-29E). We would not pay for the street's 27-30% FY28E margins until the IAP mix stops diluting them.`,
      '**What would change our mind:** two quarters of contribution margin back above 75% with IAP still growing 25%+ (upside), or adjusted EBITDA margin below 18% for FY27 (downside).',
      `**Biggest swing factor:** the multiple. Each 1x of EV/EBITDA is ~₹${n1(perTurn)} a share; each point of Sep-28E EBITDA margin ~₹${n1(perMargin)}.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Revenue FY26', v: `₹${n0(FY26.revenue)} cr`, d: `+${Math.round((FY26.revenue / FY26.revenueFY25 - 1) * 100)}%; Q1FY27 +${Math.round((Q1.revenue / Q1.revenueQ1FY26 - 1) * 100)}%` },
      { k: 'Adjusted EBITDA margin', v: `${n1(FY26.adjEbitda / FY26.revenue * 100)}%`, d: `Q1FY27 ${Q1.adjMargin}% (Q1FY26 ${Q1.adjMarginQ1FY26}%)` },
      { k: 'Own net treasury (Mar-26)', v: `₹${n0(BS.ownTreasury)} cr`, d: `excludes ₹${n0(BS.earmarked)} cr of earmarked balances` },
      { k: 'EV ÷ our Sep-28E EBITDA', v: `${n1(X.evSepNow)}x`, d: `own median since 14-May-26: ${n1(EVW.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['DITP', 'Digital Infrastructure & Transaction Platform: Pine Labs\' merchant business (terminals, online checkout, payment processing, EMI).'],
      ['IAP', 'Issuing & Acquiring Platform: gift and prepaid cards (Qwikcilver), card issuing and acquiring software for banks.'],
      ['DCP (digital checkout point)', 'A Pine Labs terminal, soundbox or online checkout that accepts payments.'],
      ['GTV', 'Gross transaction value: the value of payments processed through the platform.'],
      ['Affordability (EMI)', 'Turning a card or other payment into instalments at the point of sale, funded by banks and brands.'],
      ['MDR', 'Merchant discount rate: the fee a merchant pays on a payment, shared among bank, network and acquirer.'],
      ['Payment aggregator (PA)', 'An RBI-licensed firm that collects payments on behalf of merchants.'],
      ['Contribution margin', 'Company measure: revenue less direct costs (connectivity, devices sold, prepaid-card distribution).'],
      ['Adjusted EBITDA', 'Company measure: EBITDA before the ESOP charge and certain other items.'],
      ['Earmarked balances', 'Bank balances held for prepaid-card holders and merchant settlement; not available to the company.'],
      ['The flip', 'The merger of the Singapore parent into the Indian company (effective 6-Jun-2025) before the IPO.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade below (or above) their own median multiple over the same window, on the valuation date.'],
      ['Recently-listed rule', 'House rule: for a recently listed stock, the own-multiple window starts six months after listing, skipping the IPO months.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY23': 'First year shown: Screener\'s FY20-22 columns cover the pre-flip perimeter and are dropped.',
  'pat@FY24': 'Loss of ₹342 cr, the last full loss year.',
  'ebitda@FY25': 'First clearly positive EBITDA after the ESOP charge (₹218 cr).',
  'pat@FY26': `First full year of profit (₹${n0(FY26.pat)} cr); IPO in Nov-2025 (fresh issue ₹2,080 cr).`,
  'eps@FY26': `₹0.98 on 115.39 cr shares (Mar-26 shares plus the Jul-2026 ESOP allotment).`,
  'cash@FY26': `Includes ₹${n0(BS.earmarked)} cr of earmarked balances that we exclude from treasury.`,
  'otherIncome@FY26': 'Mostly interest on IPO proceeds and deposits.',
  'sales@FY27E': 'Segment build: DITP +17%, IAP +30%; guidance 21-23.5%.',
  'pat@FY27E': 'Tax rate 29% (guidance 28-30%) while foreign subsidiaries make losses.',
};

module.exports = { risks, glossary, statementNotes };

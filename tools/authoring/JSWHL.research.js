// JSW Holdings report, part B: merges JSWHL.part2-6.js (built on JSWHL.ctx.js) and adds the cover, summary,
// glossary and statement notes. Written as of 30-Sep-2026 (Q1FY27 basis).
const X = require('./JSWHL.ctx');
const P2 = require('./JSWHL.part2'), P3 = require('./JSWHL.part3'), P4 = require('./JSWHL.part4'), P5 = require('./JSWHL.part5'), P6 = require('./JSWHL.part6');
const { C, n0, n1, price, sh, ps, rating, buyBelow, sellAbove, ruleText, ltv, derived, now, medPre, medPost, pJsw, pOthL, pUnq, pNoa, tpAt, up, chg, beDisc, beJs, X0, H } = X;
const per10 = pJsw.value * 0.1 * (1 - derived.base / 100) / sh, at1320 = tpAt({ js: 1320 }), atPost = tpAt({ d: medPost }), atPre = tpAt({ d: medPre });
const jsShare = Math.round(pJsw.value / ltv * 100), privShare = Math.round(pUnq.value / ltv * 100), perSh = H.jswSteelShares / H.shares;

const cover = {
  headline: 'Seven per cent of JSW Steel in a box that never opens: the discount has further to widen',
  lead: `JSW Holdings owns 7.42% of JSW Steel, stakes in private JSW and Jindal group companies, and ₹${n0(C.loans.mar26)} cr of loans to group firms. On 30-Sep-2026 prices these are worth ₹${n0(ltv)} cr, or ₹${n0(ps(ltv))} a share. The stock trades at ₹${n0(price)}, a **${n1(now.disc)}% discount**. From 2021 to 2024 the discount was 70-82%; then holding companies re-rated, and it fell as low as 28% in 2025 before most of the move reversed. We use the median since April 2021, ${derived.base}%, as our rule requires. This gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The company has never paid a dividend. Bull case {{scen.bull.tp|inr}}; bear case {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The discount is narrower than its history', p: `At ${n1(now.disc)}% it is below the ${derived.base}% median and well below the ${n1(medPre)}% of 2021-24. Nothing at the company has changed to justify the gap: no payout, no simplification, and more loans to the group. We read it as what is left of the 2024-25 re-rating.` },
    { h: 'You are mostly buying JSW Steel', p: `The stake is ${jsShare}% of the value, ${n1(perSh)} JSW Steel shares behind each JSW Holdings share. Every 10% move in JSW Steel changes our target by ₹${n0(per10)}. At our JSW Steel target of ₹1,320 (HOLD) this stock is worth ₹${n0(at1320)}: still SELL.` },
    { h: 'More than a third of the value cannot be checked', p: `${privShare}% of the value is shares in private group companies, carried at "adjusted net value" from their draft accounts. Four of them own 33.6% of JSW Holdings, so part of the value is circular. We take the audited figures but give them no premium.` },
    { h: 'Cash goes to the group, not to shareholders', p: `The company has never paid a dividend. It lends to group companies at the G-Sec rate plus 2-4% and pledged 50.4 lakh JSW Steel shares for them at March 2026. Shareholders approved up to ₹2,000 cr of loans and pledges of up to 10 crore JSW Steel shares in 2026.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'num'], ['Book value / share (₹)', 'bvps', 'num'], ['ROE', 'roe', 'pct']],
  flags: [{ k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'AMBER' }, { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Valuation', v: 'RED' }, { k: 'Governance', v: 'AMBER' }],
  catalysts: [
    'JSW Steel\'s share price and its Q2FY27 results (due by mid-November 2026). Almost all of our value moves with it.',
    'JSW Holdings\' own Q2FY27 results (due by mid-November 2026): the size of the loans to group companies and any new pledges.',
    'Any further re-rating of holding companies, or another exchange step on price discovery like the 2024 special call auction.',
    'A first dividend, a buyback or a restructuring that lets shareholders reach the JSW Steel shares. None has been announced.',
    'The FY27 annual report (mid-2027): new values for the private holdings.',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: good assets, a closed structure, and a price that still assumes the structure will open',
  blocks: [
    { callout: `**What you are buying:** ${n1(perSh)} JSW Steel shares (₹${n0(ps(pJsw.value))} at market), about ₹${n0(ps(pUnq.value))} of private group companies valued by the group, ₹${n0(ps(pOthL.value))} of other listed shares and ₹${n0(ps(pNoa.value))} of loans and other assets, per JSW Holdings share. The promoters own 66.3% and decide whether any of it is ever paid out.` },
    { callout: `**What you are paying:** ₹${n0(price)}, or ${n1(100 - now.disc)}% of that value. The median since 2021 is ${100 - derived.base}%; before the 2024 re-rating it was about ${Math.round(100 - medPre)}%.` },
    { exhibit: { type: 'table', title: 'What would make it worse', head: ['Risk', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['The discount returns to its 2021-24 level', 'Medium', `Value ₹${n0(atPre)} (${chg(up(atPre))})`],
      ['JSW Steel falls to our ₹880 bear case', 'Low to medium', `Value ₹${n0(tpAt({ js: 880 }))} at the base discount`],
      ['Loans or pledges for group companies go wrong', 'Low', `₹${n0(C.loans.mar26)} cr is lent unsecured with no loss allowance; up to 10 crore JSW Steel shares may be pledged`],
      ['The private holdings are worth less than their book value', 'Medium', `A 20% cut takes ₹${n0(pUnq.value * 0.2 * (1 - derived.base / 100) / sh)} off our target`],
      ['Thin trading and sharp moves', 'Certain', 'The stock rose 70% in four sessions in November 2024 and fell 22% in one week in March 2026'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would prove us wrong', head: ['Trigger', 'Likelihood', 'Why it matters'], wide: [2], rows: [
      ['Holding companies stay re-rated', 'Medium', `At the post-2024 median of ${n1(medPost)}% the stock is worth ₹${n0(atPost)}: BUY. This is the regime-break risk to our view`],
      ['A dividend policy or buyback', 'Low', 'Cash reaching shareholders would justify a narrower discount for good'],
      ['A strong steel upcycle', 'Low to medium', `JSW Steel above about ₹${n0(beJs)} makes it a HOLD on our discount`],
      ['A sale or listing of a private holding at a disclosed price', 'Low', 'Would replace group valuations with a market price'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**For JSW Steel exposure, buy JSW Steel.** It pays a dividend; this stock does not, and it adds unquoted assets and group loans.`,
      `**Sell in steps.** Few shares trade, and the 2024-25 move showed how far the price can run with no news.`,
      `**What would change the rating:** on our target, the stock becomes a HOLD if the price falls below ₹${n0(sellAbove)} and a BUY below ₹${n0(buyBelow)}. At today's price, it becomes a HOLD if the discount settles below ${n1(beDisc)}% or JSW Steel rises above about ₹${n0(beJs)}.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Discount to look-through value', v: `${n1(now.disc)}%`, d: `${derived.base}% median since Apr-2021` }, { k: 'JSW Steel share of value', v: `${jsShare}%`, d: `${n1(perSh)} shares per share, at ₹${n0(X0.JSWSTEEL)}` }, { k: 'Private group holdings', v: `₹${n0(pUnq.value)} cr`, d: 'valued from their own draft accounts' }, { k: 'Dividends paid, ever', v: '₹0', d: 'FY15-FY26' }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = { id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary', blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
  ['Holding company', 'A company whose main assets are shares in other companies.'], ['Look-through value', 'What those shares and loans are worth, less what the holding company itself owes.'], ['Holding-company discount', '1 − market value ÷ look-through value. How far below its assets the stock trades.'],
  ['Sum of the parts', 'Valuing each holding separately and adding them up.'], ['Core investment company (CIC)', 'An RBI category for companies that mainly hold shares in, and lend to, their own group. Small ones need not register.'], ['Unquoted investment', 'Shares in a company that is not listed, so there is no market price.'],
  ['Adjusted net value', 'The method used for the private holdings: the investee\'s assets, with its own listed shares at market, less its debts.'], ['Associate', 'A company in which the holding company has significant influence; its profit share is added to consolidated profit.'],
  ['Pledge', 'Shares given to a lender as security for a loan. If the loan is not repaid the lender can sell them.'], ['Cross-holding', 'Two companies owning shares in each other, which counts part of the same value twice.'], ['Book value', 'Assets less debts in the accounts.'],
  ['OCI', 'Other comprehensive income: gains on the holdings that go straight to book value without passing through profit.'], ['Special call auction', 'An NSE session in 2024 to find a price for holding companies trading far below book value.'], ['Sep-28E book', 'Half of our March 2028 and half of our March 2029 book value.'],
], source: 'GAM Research' } }] };

module.exports = { rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.jsw, P3.privates, P4.moat, p.financials, p.capital, P4.quality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'sales@FY22': 'JSW Steel dividend received up from ₹36 cr to ₹118 cr.', 'sales@FY23': 'JSW Steel dividend received ₹315 cr (₹17.35 a share for FY22).', 'sales@FY24': 'JSW Steel paid ₹3.40 a share for FY23; dividend received fell to ₹63 cr.',
    'sales@FY25': 'JSW Steel dividend ₹7.30 a share (₹132 cr); interest on group loans ₹105 cr.', 'sales@FY26': 'JSW Steel dividend fell to ₹2.80 a share (₹51 cr); interest ₹120 cr.',
    'pat@FY26': 'Screener shows ₹146.65 cr on 1.1126 cr shares; EPS ₹132.14 as filed on 1.1098 cr shares (ESOP trust shares excluded).', 'sales@Q1FY27': 'No dividend in the quarter: JSW Steel paid in July.', 'pat@Q1FY27': 'Share of associates ₹3 cr against ₹14 cr a year earlier.',
    'sales@FY27E': 'JSW Steel dividend of ₹7.10 a share for FY26 (₹129 cr) plus interest.', 'cfo@FY27E': 'Excludes any change in group loans, which we do not forecast.',
  } };

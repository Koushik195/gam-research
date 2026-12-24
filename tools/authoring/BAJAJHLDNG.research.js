// Bajaj Holdings report, part B: merges BAJAJHLDNG.part2-6.js (built on BAJAJHLDNG.ctx.js) and adds the cover, summary,
// glossary and statement notes. Written as of 30-Sep-2026 (Q1FY27 basis).
const X = require('./BAJAJHLDNG.ctx');
const P2 = require('./BAJAJHLDNG.part2'), P3 = require('./BAJAJHLDNG.part3'), P4 = require('./BAJAJHLDNG.part4'), P5 = require('./BAJAJHLDNG.part5'), P6 = require('./BAJAJHLDNG.part6');
const { C, n0, n1, price, ps, rating, buyBelow, sellAbove, ruleText, ltv, derived, now, medPre, medPost, wkMed, pBal, pBfs, pIns, tpAt, up, chg, beDisc, beBuy, X0 } = X;
const two = Math.round((pBal.value + pBfs.value) / ltv * 100), atPost = tpAt({ d: medPost }), atWk = tpAt({ d: wkMed }), atBa = tpAt({ ba: 10030 });

const cover = {
  headline: 'Bajaj Auto and Bajaj Finserv at half price is still not cheap enough for a holdco: SELL, but only just',
  lead: `Bajaj Holdings owns 34.2% of Bajaj Auto, 38.3% of Bajaj Finserv, 18.1% of the two Bajaj insurers and 51% of Maharashtra Scooters. On 30-Sep-2026 prices these are worth ₹${n0(ltv)} cr, or ₹${n0(ps(ltv))} a share. The stock trades at ₹${n0(price)}, a **${n1(now.disc)}% discount**. Since 2021 the discount has ranged from 31% to 69%; we use its median, ${derived.base}%, as our holdco rule requires. That gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The call is close: a discount below ${n1(beDisc)}% makes it a HOLD. Bull case {{scen.bull.tp|inr}}; bear case {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The discount is a little narrower than its history', p: `At ${n1(now.disc)}% it is below the ${derived.base}% median and the ${n1(medPre)}% of 2021-24. The 2024-25 holdco re-rating (31% at its tightest) has mostly unwound, and nothing at BHIL since argues for a narrower gap.` },
    { h: 'You are buying Bajaj Auto and Bajaj Finserv through a wrapper', p: `The two stakes are ${two}% of the value. Every 10% move in both changes our target by about ₹${n0(tpAt({ ba: X0['BAJAJ-AUTO'] * 1.1, bf: X0.BAJAJFINSV * 1.1 }) - tpAt())}. We rate Bajaj Auto SELL (₹10,030); at that price BHIL is worth ₹${n0(atBa)}.` },
    { h: 'A good holdco, which is why the discount is "only" half', p: 'No debt, no loans to the family, and most of the group dividends passed on (₹195 a share for FY26). It treats minorities better than most Indian holdcos; that is already in the price.' },
    { h: 'The liquid book became unlisted insurers', p: `It sold ~₹14,000 cr of bonds and shares to qualify as a core investment company and bought 18.1% of Bajaj General and Bajaj Life from Allianz for ₹16,333 cr; they are carried at ₹${n0(pIns.value)} cr three months later. More of the value now has no market price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'num'], ['Book value / share (₹)', 'bvps', 'num'], ['ROE', 'roe', 'pct']],
  flags: [{ k: 'Accounting', v: 'GREEN' }, { k: 'Predictability', v: 'AMBER' }, { k: 'Earnings momentum', v: 'GREEN' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Valuation', v: 'AMBER' }, { k: 'Governance', v: 'AMBER' }],
  catalysts: [
    'Bajaj Auto\'s and Bajaj Finserv\'s share prices and their Q2FY27 results (due by mid-November 2026). Most of our value moves with them.',
    'BHIL\'s own Q2FY27 results (due by mid-November 2026): the half-year balance sheet and any new value for the insurance stakes.',
    'RBI\'s decision on the core-investment-company application.',
    'Any further re-rating of holding companies, or a buyback or simplification that lets shareholders reach the stakes. None has been announced.',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: good assets, a decent holdco, and a price that is about fair to slightly rich',
  blocks: [
    { callout: `**What you are buying:** for each BHIL share, ₹${n0(ps(pBal.value))} of Bajaj Auto, ₹${n0(ps(pBfs.value))} of Bajaj Finserv, ₹${n0(ps(pIns.value))} of unlisted insurers and about ₹${n0(ps(ltv - pBal.value - pBfs.value - pIns.value))} of other holdings. The Bajaj family owns 51.5% and controls all of it.` },
    { callout: `**What you are paying:** ₹${n0(price)}, or ${n1(100 - now.disc)}% of that value. The median since 2021 is ${100 - derived.base}%; before the 2024 re-rating it was about ${Math.round(100 - medPre)}%.` },
    { exhibit: { type: 'table', title: 'What would make it worse', head: ['Risk', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['The discount returns to its 2021-24 median', 'Medium', `Value ₹${n0(tpAt({ d: medPre }))} (${chg(up(tpAt({ d: medPre })))})`],
      ['Bajaj Auto falls to our ₹10,030 target', 'Medium', `Value ₹${n0(atBa)} at the base discount`],
      ['The insurance stakes are worth only what was paid', 'Medium', `Value ₹${n0(tpAt({ ins: C.stakes.insurance.cost }))}`],
      ['Consumer-credit stress at Bajaj Finance', 'Low to medium', 'Hits Bajaj Finserv, 44% of the look-through value'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would prove us wrong', head: ['Trigger', 'Likelihood', 'Why it matters'], wide: [2], rows: [
      ['Holding companies stay re-rated', 'Medium', `At the post-2024 median of ${n1(medPost)}% the stock is worth ₹${n0(atPost)}: HOLD. This is the regime-break risk to our view`],
      ['The weekly rather than quarter-end median', 'Not a forecast', `${n1(wkMed)}% gives ₹${n0(atWk)}: HOLD. The rule uses quarter-ends`],
      ['A buyback, a special dividend or a group simplification', 'Low', 'Cash reaching shareholders would justify a narrower discount for good'],
      ['Strong results at Bajaj Auto and Bajaj Finance', 'Medium', 'The stakes need to rise only about 3% for a HOLD'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      '**This is a weak SELL.** The rule\'s answer sits about one point of discount from HOLD. We would not sell aggressively; we would not buy BHIL in place of the two stocks.',
      '**For Bajaj Auto or Bajaj Finserv exposure, buy them directly.** You avoid the discount and the stacked holdco layer in Bajaj Finserv.',
      `**What would change the rating:** on our target, HOLD if the price falls below ₹${n0(sellAbove)}, BUY below ₹${n0(buyBelow)}. At today\'s price, HOLD if the discount settles below ${n1(beDisc)}%, BUY below ${n1(beBuy)}%.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Discount to look-through value', v: `${n1(now.disc)}%`, d: `${derived.base}% median since 2021` }, { k: 'Bajaj Auto + Finserv share of value', v: `${two}%`, d: 'at 30-Sep-2026 closes' }, { k: 'Unlisted insurers', v: `₹${n0(pIns.value)} cr`, d: 'audited fair value, Mar-26' }, { k: 'Dividend, FY26', v: '₹195', d: '₹65 interim + ₹130 final' }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = { id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary', blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
  ['Holding company (holdco)', 'A company whose main assets are shares in other companies.'], ['Look-through value', 'What those shares and other assets are worth, less what the holding company owes.'], ['Holding-company discount', '1 − market value ÷ look-through value. How far below its assets the stock trades.'],
  ['Sum of the parts', 'Valuing each holding separately and adding them up.'], ['Associate', 'A company in which the holding company has significant influence (usually 20-50%); its profit share is added to consolidated profit.'], ['Equity method', 'Carrying an associate at cost plus the share of its retained profit, not at market value.'],
  ['Core investment company (CIC)', 'An RBI category for companies that mainly hold shares in their own group: at least 90% of net assets in group companies.'], ['Fair value (level 3)', 'A value estimated by the company when there is no market price.'], ['Minority interest', 'The share of a subsidiary\'s profit or equity that belongs to its other shareholders.'],
  ['Block deal', 'A large trade of shares in one go, outside normal order matching.'], ['Cross-holding', 'Two companies owning shares in each other.'], ['Regime break', 'A lasting change in how the market prices a stock, which makes old history a poor guide.'], ['Sep-28E', 'Half of our FY28E and half of our FY29E figures.'],
], source: 'GAM Research' } }] };

module.exports = { rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.stakes, P3.others, P4.moat, p.financials, p.capital, P4.quality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'sales@FY24': 'Includes the profit on tendering 11.8 lakh shares in the Bajaj Auto buyback (₹1,153 cr standalone).', 'sales@FY25': 'Back to interest, gains on debt and rent.', 'sales@FY26': 'Includes ₹471 cr of gains on debt securities sold to meet the core-investment-company rules.',
    'otherIncome@FY26': 'Share of associates ₹7,606 cr plus the ₹1,522 cr gain on selling 1.04 crore Bajaj Finserv shares.', 'pat@FY26': '₹8,256 cr before the block-sale gain.', 'pat@FY25': 'Share of associates up about 3% as Bajaj Auto\'s profit fell 5%; FY24 had the Bajaj Auto buyback profit.',
    'pat@Q1FY26': 'Includes the ₹1,440 cr after-tax gain on the Bajaj Finserv block sale.', 'pat@Q1FY27': 'Share of associates +25%: Bajaj Auto +46% (KTM consolidated), Bajaj Finserv +12%.',
    'sales@FY27E': 'Smaller financial book after the realignment: less interest, no gains on debt.', 'otherIncome@FY27E': 'Share of associates less minorities, from our Bajaj Auto model and +14% at Bajaj Finserv.',
  } };

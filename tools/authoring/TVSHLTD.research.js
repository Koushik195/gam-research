// TVS Holdings report, part B: merges TVSHLTD.part2-6.js (built on TVSHLTD.ctx.js) and adds the cover, summary,
// glossary and statement notes. Written as of 30-Sep-2026 (Q1FY27 basis).
const X = require('./TVSHLTD.ctx');
const P2 = require('./TVSHLTD.part2'), P3 = require('./TVSHLTD.part3'), P4 = require('./TVSHLTD.part4'), P5 = require('./TVSHLTD.part5'), P6 = require('./TVSHLTD.part6');
const { n0, n1, price, sh, ps, rating, buyBelow, sellAbove, ruleText, gross, ltv, claims, derived, now, med13, pTvs, pHc, tpAt, up, chg, beDisc, beTv, V } = X;
const per10 = pTvs.value * 0.1 * (1 - derived.base / 100) / sh, own = tpAt({ tv: 3330 }), both = tpAt({ tv: 3330, d: now.disc });

const cover = {
  headline: 'TVS Motor at 24 paise in the rupee: cheap against its own history, but with no trigger',
  lead: `TVS Holdings is the family holding company above TVS Motor. Its 50.26% stake is worth ₹${n0(pTvs.value)} cr, ${Math.round(pTvs.value / gross * 100)}% of everything it owns. After debt, its assets are worth ₹${n0(ps(ltv))} a share. The stock trades at ₹${n0(price)}, a **${n1(now.disc)}% discount**. Since the die-casting business left in 2023 the normal discount has been ${derived.base}%. We value the stakes at market, deduct debt and apply that ${derived.base}%. This gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}.** One warning comes first. We rate TVS Motor itself SELL, with a ₹3,330 target. If TVS Motor falls to that level, this stock is worth ₹${n0(own)} and the rating becomes HOLD. Bull case {{scen.bull.tp|inr}}; bear case {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The discount is at its widest since 2023', p: `It was between 66% and 70% on nine of the last twelve quarter-ends. In the September 2026 quarter TVS Motor rose 19% while TVS Holdings fell 11%. A return to ${derived.base}% is the whole of our upside.` },
    { h: 'You are really buying TVS Motor', p: `Every 10% move in TVS Motor changes our target by ₹${n0(per10)}. The stake is valued at ₹4,106, the market price. We think the right price is ₹3,330. That is a conflict, so we show the result both ways.` },
    { h: 'Some cash does reach shareholders', p: `In September 2026 holders received preference shares worth ₹460 a share, about five times the yearly dividend. TVS Motor's own payout funded it. The only earlier one we found was part of the 2023 restructuring, so this is not yet a policy.` },
    { h: 'Home Credit India is small but hungry', p: `It cost ₹1,513 cr and is worth about ₹${n0(pHc.value)} cr at the last price paid. It turned profitable in FY26. But it keeps needing new capital, much of it borrowed by TVS Holdings, and we expect more before its merger into TVS Credit in 2027.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA (₹ cr)', 'ebitda', 'num'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit after minorities (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'num'], ['ROE', 'roe', 'pct']],
  flags: [{ k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'AMBER' }, { k: 'Earnings momentum', v: 'GREEN' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Valuation', v: 'AMBER' }, { k: 'Governance', v: 'AMBER' }],
  catalysts: [
    'TVS Motor\'s share price and its Q2FY27 results (due by mid-November 2026).',
    'RBI, court and exchange steps on the merger of Home Credit India into TVS Credit (CRISIL expects completion by May 2027).',
    'Any new share issue by Home Credit India: the price will show what outside investors think it is worth.',
    'RBI decision on the ₹967 cr Varthana Finance purchase.',
    'The next dividend (usually March) and redemption of the preference shares, from September 2027 at the earliest.',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a good price for a structure that may never open up',
  blocks: [
    { callout: `**What you are buying:** a claim on TVS Motor that you cannot cash in yourself. Each share carries 11.8 TVS Motor shares (₹${n0(ps(pTvs.value))} at market), about ₹${n0(ps(pHc.value))} of Home Credit India, and ₹${n0(claims / sh)} of debt. The family decides when any of it is paid out.` },
    { callout: `**What you are paying:** ₹${n0(price)}, or ${n1(100 - now.disc)}% of the net value. The median since the demerger is about ${100 - derived.base}%.` },
    { exhibit: { type: 'table', title: 'What would make it worse', head: ['Risk', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['TVS Motor falls to our ₹3,330 target', 'Medium to high: it is our own view', `Value ₹${n0(own)}: HOLD. With today's discount as well, ₹${n0(both)}: SELL`],
      ['The discount stays near 76%', 'Medium: nothing forces it to close', 'No upside at all'],
      ['More money into Home Credit India, or a bad-loan cycle', 'Medium', 'More holding-company debt; the stake was valued at less than half this level until 2026'],
      ['Promoters sell or lenders enforce pledged shares', 'Low', '14.6% of their holding was pledged in June 2026, and more was added in July'],
      ['A related-party deal on poor terms', 'Low to medium', 'The merger ratio will be reset before it takes effect; the promoter group is on both sides'],
      ['Thin trading', 'Certain', 'Only a quarter of the shares are free to trade. Large orders move the price'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more confident', head: ['Trigger', 'Likelihood', 'Why it matters'], wide: [2], rows: [
      ['Another large payout, or a stated payout policy', 'Low to medium', 'Would make payouts predictable. Nothing narrows a discount more'],
      ['A simpler structure: merging TVS Holdings with TVS Motor', 'Low', 'Would remove the discount. Nothing has been announced'],
      ['TVS Motor earns its price', 'Medium', 'We would raise our TVS Motor target and the conflict in this report would go away'],
      ['An outside investor buys Home Credit India shares at a disclosed price', 'Medium', 'Replaces our estimate with a market price'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Keep the position small.** The upside rests on one thing, the discount returning from ${Math.round(now.disc)}% to ${derived.base}%.`,
      '**If you already own TVS Motor:** moving some of it into TVS Holdings is the cleaner way to use this idea. It keeps the same exposure and gains if the discount narrows.',
      `**If you share our view that TVS Motor is too expensive:** do not buy this stock. Treat it as a HOLD.`,
      `**What would change the rating:** HOLD above ₹${n0(buyBelow)}, if the discount settles above ${n1(beDisc)}%, or if TVS Motor drops below about ₹${n0(beTv)}. SELL above ₹${n0(sellAbove)}.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Discount to look-through value', v: `${n1(now.disc)}%`, d: `${n1(med13)}% median since Sep-2023` }, { k: 'TVS Motor share of gross value', v: `${Math.round(pTvs.value / gross * 100)}%`, d: '50.26% stake at ₹4,106' }, { k: 'Debt and preference shares', v: `₹${n0(claims)} cr`, d: 'about 1% of assets' }, { k: 'Value if our TVS Motor target is right', v: `₹${n0(own)}`, d: `${chg(up(own))}: HOLD` }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = { id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary', blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
  ['Holding company', 'A company whose main assets are shares in other companies.'], ['Look-through value', 'What those shares are worth, less what the holding company itself owes.'], ['Holding-company discount', '1 − market value ÷ look-through value. How far below its assets the stock trades.'],
  ['Sum of the parts', 'Valuing each stake separately and adding them up.'], ['Core investment company', 'An RBI category for companies that mainly hold shares in their own group.'], ['Preference shares (NCRPS)', 'Shares that pay a fixed coupon and are bought back at a set date. They work like debt and have no claim on growth.'],
  ['Minorities', 'The part of a subsidiary\'s profit that belongs to its other shareholders.'], ['Demerger', 'Splitting a business out into a separate company owned by the same shareholders.'], ['Standalone / consolidated', 'The holding company alone / the holding company plus everything it controls.'],
  ['Pledge', 'Shares given to a lender as security for a loan. If the loan is not repaid the lender can sell them.'], ['Swap ratio', 'How many shares of one company you get for shares of another in a merger.'], ['NBFC', 'A lender that is not a bank.'], ['Book value', 'Assets less debts in the accounts; what the owners have put in and kept in.'],
  ['EBIT, EBITDA', 'Operating profit after and before depreciation. For lenders in this group, EBITDA is before their own interest cost.'], ['Sep-28E EPS', 'Half of our FY28 and half of our FY29 earnings per share.'],
], source: 'GAM Research' } }] };

module.exports = { rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.scheme, P3.industry, P3.tailwind, P3.tvsm, P3.homecredit, P4.moat, p.financials, p.capital, P4.quality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'sales@FY18': 'TVS Motor standalone revenue +25%.', 'sales@FY19': 'TVS Motor standalone revenue +20%, with industry volumes at their pre-COVID peak.', 'pat@FY23': 'TVS Motor volumes +11% to 3.68 million; lending segment result up from ₹148 cr to ₹509 cr.',
    'sales@Q1FY26': 'TVS Motor volumes +17%; Home Credit India was not in the year-ago quarter.', 'sales@Q2FY26': 'TVS Motor volumes +23%; GST cut on 22-Sep-2025; Home Credit India added.', 'sales@Q3FY26': 'TVS Motor volumes +27%, the first full quarter after the GST cut.', 'sales@Q4FY26': 'TVS Motor volumes +28%, exports +24%.', 'sales@Q1FY27': 'TVS Motor volumes +28%, standalone revenue +38%.',
    'sales@FY22': 'Recovery after COVID; still includes die casting.', 'sales@FY23': 'TVS Motor volumes and prices up; lending revenue +51%.', 'sales@FY24': 'Die casting leaves on 11-Aug-2023; spare-parts trading added ₹381 cr.',
    'pat@FY25': 'TVS Motor profit up; Home Credit India added from 3-Feb-2025.', 'sales@FY26': 'TVS Motor volumes +24%; first full year of Home Credit India.', 'pat@FY26': 'As filed: ₹1,695.69 cr, EPS ₹838.12 (Screener shows ₹839.45).',
    'interest@FY26': '~₹2,321 cr is the lenders\' cost of funds; ₹85 cr is the holding company\'s; the rest is TVS Motor and its other companies.', 'cfo@FY23': 'Loans given by TVS Credit count as an operating outflow.', 'pat@FY27E': 'Q1FY27 was ₹610 cr. The tax line includes minorities.', 'sales@FY27E': 'Follows our TVS Motor model; Q1FY27 was +34%.',
  } };

// Bombay Burmah report, part B: merges BBTC.part2-6.js (built on BBTC.ctx.js) and adds the cover, summary,
// glossary and statement notes. Written as of 30-Sep-2026 (Q1FY27 basis).
const X = require('./BBTC.ctx');
const P2 = require('./BBTC.part2'), P3 = require('./BBTC.part3'), P4 = require('./BBTC.part4'), P5 = require('./BBTC.part5'), P6 = require('./BBTC.part6');
const { C, D, n0, n1, price, sh, ps, rating, buyBelow, sellAbove, ruleText, ltv, derived, now, medAll, medPost, pBrit, pNfa, tpAt, up, chg, beBuy, beSell, beBrBuy, beBrSell, V } = X;
const BS = D.street.britanniaStreet, per10 = pBrit.value * 0.1 * (1 - derived.base / 100) / sh, own = tpAt({ br: BS.our }), both = tpAt({ br: BS.our, d: now.disc }), G = C.goAir, lost = G.equityCost + G.impaired;

const cover = {
  headline: 'Britannia at 15 paise in the rupee, which is what it has always cost here',
  lead: `Bombay Burmah is the Wadia family's holding company. It owns 50.54% of Britannia, worth ₹${n0(pBrit.value)} cr, plus about ₹${n0(pNfa.value)} cr of cash and investments held overseas and a few small businesses. Together these come to ₹${n0(ps(ltv))} a share. The stock trades at ₹${n0(price)}, a **${n1(now.disc)}% discount**. That looks like a bargain, but the discount has been between 75% and 90% at every quarter-end for five years, with a median of ${derived.base}%. We value the assets at market and apply that ${derived.base}%. This gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}.** The discount is this wide for a reason: between FY22 and FY24 the group lost about ₹${n0(lost)} cr in the family's airline, and it still passes on only a tenth of Britannia's dividends. Bull case {{scen.bull.tp|inr}}; bear case {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The discount is the whole question', p: `One point of discount is worth ₹${n0(ps(ltv) / 100)} a share. At ${n1(now.disc)}% today against a median of ${derived.base}%, there is a small gap to close, not a large one. The stock becomes a BUY only if the discount settles below ${n1(beBuy)}%.` },
    { h: 'You are really buying Britannia', p: `It is ${Math.round(pBrit.value / ltv * 100)}% of the value. Every 10% move in Britannia changes our target by ₹${n0(per10)}. We rate Britannia HOLD with a ₹${n0(BS.our)} target; at that price this stock is worth ₹${n0(own)}, still a HOLD.` },
    { h: 'The cash stops before it reaches you', p: `Britannia paid the group about ₹1,100 cr in August 2026. Shareholders here received ₹${n0(C.dividends.fy26Outflow)} cr in FY26. The rest sits in Mauritius and the UK, under the family's control.` },
    { h: 'Go Airlines is why the market does not trust the cash', p: `About ₹${n0(lost)} cr went into the family airline and was written off. Things have improved since: debt repaid, dividend raised from ₹1.20 to ₹17. A second step up in the dividend would matter more than any result.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA (₹ cr)', 'ebitda', 'num'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit after minorities (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'num'], ['ROE', 'roe', 'pct']],
  flags: [{ k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'AMBER' }, { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Valuation', v: 'AMBER' }, { k: 'Governance', v: 'RED' }],
  catalysts: [
    'Britannia\'s share price and its Q2FY27 results (due by mid-November 2026).',
    'Bombay Burmah\'s next dividend decision. The last two were declared in February; anything above ₹17 would be a signal.',
    'The Supreme Court hearing of SEBI\'s appeal in the Bombay Dyeing matter (notice issued 13-Jul-2026).',
    'The September 2026 balance sheet, which will show whether the August dividend from Britannia is still held as cash.',
    'Any step to shorten the holding chain or state a payout policy. None has been announced.',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: cheap for a reason, and priced about right',
  blocks: [
    { callout: `**What you are buying:** a claim on Britannia that you cannot cash in yourself. Each share carries 1.74 Britannia shares (₹${n0(ps(pBrit.value))} at market) and about ₹${n0(ps(pNfa.value))} of cash and investments held overseas. The family decides when any of it is paid out.` },
    { callout: `**What you are paying:** ₹${n0(price)}, or ${n1(100 - now.disc)}% of that value. The five-year median is ${100 - derived.base}%.` },
    { exhibit: { type: 'table', title: 'What would make it worse', head: ['Risk', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['The overseas cash is used for another family venture', 'Low to medium: it has happened once', `The last time cost about ₹${n0(lost / sh)} a share and took the discount to 89%. At ${n1(X.medGo)}% the stock is worth ₹${n0(tpAt({ d: X.medGo }))}`],
      [`Britannia falls to our ₹${n0(BS.our)} target`, 'Medium: it is our own view', `Value ₹${n0(own)}: HOLD. With today's discount as well, ₹${n0(both)}`],
      ['The discount stays near 85% or widens', 'Medium: nothing forces it to close', `No upside at ${n1(now.disc)}%; SELL above ${n1(beSell)}%`],
      ['The Supreme Court restores SEBI\'s order on Bombay Dyeing', 'Cannot be judged', 'Penalties were small; the harm would be to trust in the group'],
      ['A fresh Singampatti lease-rent demand', 'Low to medium', 'The earlier ₹224 cr demand was set aside in 2025 and sent back'],
      ['Thin trading', 'Certain', 'Only a quarter of the shares are free to trade'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more confident', head: ['Trigger', 'Likelihood', 'Why it matters'], wide: [2], rows: [
      ['A higher dividend or a stated payout policy', 'Low to medium', 'Passing on even half of Britannia\'s dividend would be ₹70-80 a share, a yield above 5%'],
      ['A simpler structure', 'Low', 'Merging the overseas companies into the parent, or the parent with Britannia, would remove layers. Nothing has been announced'],
      ['Several more quarters of the discount near 82-83%', 'Medium', `Would support using the period since December 2023, where the median is ${n1(medPost)}% and the stock is a BUY`],
      ['Britannia earns the street\'s price', 'Low to medium', `At ₹${n0(BS.median)} this stock is worth ₹${n0(tpAt({ br: BS.median }))}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Do not buy it for the discount alone.** ${n1(now.disc)}% is normal for this stock. In hindsight the time to buy was when the discount was near 88-89% (early 2023) and the time to sell was when it was near 75% (late 2024).`,
      '**If you already own Britannia:** there is no strong case to switch. You would swap a liquid stock with an 86% payout for an illiquid one with a 10% payout.',
      `**What would change the rating:** BUY below ₹${n0(buyBelow)}, or if Britannia rises above about ₹${n0(beBrBuy)} with the discount unchanged. SELL above ₹${n0(sellAbove)}, or if Britannia falls below about ₹${n0(beBrSell)}.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Discount to look-through value', v: `${n1(now.disc)}%`, d: `${n1(medAll)}% median since Jun-2021` }, { k: 'Britannia share of value', v: `${Math.round(pBrit.value / ltv * 100)}%`, d: '50.54% stake at ₹4,830' }, { k: 'Lost in Go Airlines', v: `₹${n0(lost)} cr`, d: `${Math.round(lost / (price * sh) * 100)}% of today's market value` }, { k: 'Dividend passed on', v: '₹17 a share', d: `₹${n0(C.dividends.fy26Outflow)} cr of about ₹913 cr received in FY26` }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = { id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary', blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
  ['Holding company', 'A company whose main assets are shares in other companies.'], ['Look-through value', 'What those shares and its other assets are worth, less what the holding company itself owes.'], ['Holding-company discount', '1 − market value ÷ look-through value. How far below its assets the stock trades.'],
  ['Sum of the parts', 'Valuing each asset separately and adding them up.'], ['Minorities', 'The part of a subsidiary\'s profit that belongs to its other shareholders. Here, the 49.46% of Britannia the group does not own.'], ['Associate', 'A company in which the group has a large stake but not control. Only its share of profit is shown.'],
  ['Standalone / consolidated', 'The parent company alone / the parent plus everything it controls.'], ['Net financial assets', 'Investments, deposits and cash, less borrowings.'], ['Capital employed', 'The assets a business uses, less what it owes suppliers and others.'], ['Impairment', 'Writing down an asset in the accounts because it is unlikely to be recovered.'],
  ['Qualified audit opinion', 'The auditor signs the accounts except for one stated matter it could not verify.'], ['Settlement order', 'SEBI closes a case on payment of a fee, with no finding of guilt and no admission.'], ['SAT', 'Securities Appellate Tribunal: hears appeals against SEBI orders.'],
  ['Quartile', 'The lower quartile is the level a quarter of the readings fall below; the upper quartile, a quarter fall above.'], ['EBITDA', 'Operating profit before depreciation and interest.'], ['Sep-28E EPS', 'Half of our FY28 and half of our FY29 earnings per share.'],
], source: 'GAM Research' } }] };

module.exports = { rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.structure, P3.industry, P3.tailwind, P3.britannia, P3.ownbiz, P3.goair, P4.moat, p.financials, p.capital, P4.quality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'sales@FY21': 'Britannia +13% in the lockdown year.', 'pat@FY21': 'EBITDA outside Britannia was −₹359 cr.', 'pat@FY22': 'Britannia EBITDA fell 12%; EBITDA outside Britannia was −₹606 cr.',
    'sales@FY23': 'Britannia +15%.', 'pat@FY23': 'Go Airlines: exceptional charge of ₹1,475 cr. Loss for shareholders ₹1,676 cr.', 'pat@FY24': 'A further ₹103 cr of Go Airlines provisions; Britannia profit down 8%.',
    'pat@FY25': 'No Go Airlines charges.', 'sales@FY26': 'Britannia +6.7%; own businesses +9%.', 'pat@FY26': 'As filed: ₹1,242.67 cr, EPS ₹178.10. Includes ₹88 cr gain on the Dunsandle tea estate.',
    'sales@Q1FY27': 'Britannia volumes +9%.', 'pat@Q1FY27': '₹288.16 cr, +19.7%; includes ₹14.87 cr estate gain.', 'pat@Q4FY26': 'Includes ₹87.69 cr estate gain and a strong quarter for investment income.',
    'sales@FY27E': 'Follows our Britannia model (+10%); Q1FY27 was +8%.', 'pat@FY27E': 'Q1FY27 was ₹288 cr. The tax line includes minorities. FY26 had about ₹136 cr of one-off gains at the parent.',
  } };

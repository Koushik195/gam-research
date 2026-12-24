// Bajaj Finserv report, part B: merges BAJAJFINSV.part2-6.js (built on BAJAJFINSV.ctx.js) and adds the cover, summary,
// glossary and statement notes. Written as of 30-Sep-2026 (Q1FY27 basis).
const X = require('./BAJAJFINSV.ctx');
const P2 = require('./BAJAJFINSV.part2'), P3 = require('./BAJAJFINSV.part3'), P4 = require('./BAJAJFINSV.part4'), P5 = require('./BAJAJFINSV.part5'), P6 = require('./BAJAJFINSV.part6');
const { C, D, n0, n1, price, ps, rating, buyBelow, sellAbove, ruleText, ltv, derived, now, medPre, medPost, wkMed, pBaf, pGen, pLife, pIns, pNoa, tpAt, up, chg, beHold, beBuy, X0 } = X;
const bafPct = Math.round(pBaf.value / ltv * 100), atPost = tpAt({ d: medPost }), atBfl = tpAt({ bf: 1150 }), atDeal = tpAt({ gen: 53000, life: 40000 });

const cover = {
  headline: 'Bajaj Finance and two insurers at a 32% discount, the widest since 2021: BUY, if the discount returns towards its median',
  lead: `Bajaj Finserv owns 51.3% of Bajaj Finance, 77.33% of Bajaj General and Bajaj Life, and a set of young businesses. On 30-Sep-2026 these are worth ₹${n0(ltv)} cr, or ₹${n0(ps(ltv))} a share. The stock trades at ₹${n0(price)}, a **${n1(now.disc)}% discount**, the widest at any quarter-end since 2021; its median is ${derived.base}%, which our holdco rule uses. That gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The street (median ₹${n0(D.street.median)}) is higher because it values Bajaj Finance on book multiples, not its market price. Bull case {{scen.bull.tp|inr}}; bear case {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The discount is far wider than its history', p: `At ${n1(now.disc)}% against a ${derived.base}% median (${n1(medPre)}% before late 2024), the Bajaj Finance stake alone is now worth more than Bajaj Finserv. We value the stock at the median; the case rests on the gap narrowing back towards it.` },
    { h: `You are mostly buying Bajaj Finance (${bafPct}% of the value)`, p: `Every 10% move in Bajaj Finance changes our target by about ₹${n0(tpAt({ bf: X0.BAJFINANCE * 1.1 }) - tpAt())}. We rate Bajaj Finance BUY (₹1,150); at that price Bajaj Finserv is worth ₹${n0(atBfl)}.` },
    { h: 'The insurers are worth a lot, but nobody quotes them', p: `We carry 77.33% of both at ₹${n0(pIns.value)} cr, from Bajaj Holdings\' audited March 2026 fair value. At the Allianz deal price agreed in 2025 the target would be ₹${n0(atDeal)}.` },
    { h: 'Why the gap may persist', p: `Bajaj Finance faces RBI\'s revolving-credit draft and has called a meeting to raise equity; the holdco pays out almost nothing and may have to fund the group. If the post-September 2025 discount (${n1(medPost)}%) is the new normal, the stock is worth ₹${n0(atPost)}, a HOLD.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'num'], ['Book value / share (₹)', 'bvps', 'num'], ['ROE', 'roe', 'pct']],
  flags: [{ k: 'Accounting', v: 'GREEN' }, { k: 'Predictability', v: 'AMBER' }, { k: 'Earnings momentum', v: 'GREEN' }, { k: 'Competitive position', v: 'GREEN' }, { k: 'Valuation', v: 'GREEN' }, { k: 'Governance', v: 'AMBER' }],
  catalysts: [
    'Bajaj Finance\'s equity-raise board meeting (early October 2026): its size, price and whether Bajaj Finserv takes part.',
    'RBI\'s final rule on revolving credit by NBFCs (comments closed 28-Aug-2026).',
    'Q2FY27 results of Bajaj Finserv and Bajaj Finance (due by mid-November 2026).',
    'Any new value for the insurers: Bajaj Holdings\' next audited fair value (March 2027), or a listing of either insurer. None has been announced.',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: good businesses, a fair holdco, and an unusually wide discount',
  blocks: [
    { callout: `**What you are buying:** for each Bajaj Finserv share, ₹${n0(ps(pBaf.value))} of Bajaj Finance, ₹${n0(ps(pGen.value))} of Bajaj General, ₹${n0(ps(pLife.value))} of Bajaj Life and ₹${n0(ps(pNoa.value))} of cash and young businesses. The Bajaj family owns 58.7% and controls all of it.` },
    { callout: `**What you are paying:** ₹${n0(price)}, or ${n1(100 - now.disc)}% of that value. The median since 2021 is ${100 - derived.base}%; before late 2024 it was about ${Math.round(100 - medPre)}%.` },
    { exhibit: { type: 'table', title: 'What would make it worse', head: ['Risk', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['The discount stays at today\'s level', 'Medium', `Value ₹${n0(tpAt({ d: derived.bear }))} (${chg(up(tpAt({ d: derived.bear })))})`],
      ['Bajaj Finance falls another 20%', 'Low to medium', `Value ₹${n0(tpAt({ bf: X0.BAJFINANCE * 0.8 }))} at the base discount`],
      ['The insurers are worth only the Allianz deal price', 'Medium', `Value ₹${n0(atDeal)}`],
      ['Bajaj Finserv has to fund Bajaj Finance\'s equity raise', 'Medium', 'Cash leaves the holdco or the stake is diluted; either could keep the discount wide'],
      ['Consumer-credit stress or the RBI rule bites', 'Low to medium', `Bajaj Finance is ${bafPct}% of the value`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would prove us wrong', head: ['Trigger', 'Likelihood', 'Why it matters'], wide: [2], rows: [
      ['The wider discount since Sep-2025 lasts', 'Medium', `At its ${n1(medPost)}% median the stock is worth ₹${n0(atPost)}: HOLD. This is the regime-break risk to our view`],
      ['The weekly rather than quarter-end median', 'Not a forecast', `${n1(wkMed)}% gives ₹${n0(tpAt({ d: wkMed }))}: BUY too`],
      ['A listing or stake sale in an insurer', 'Low', 'Would put a market price on a quarter of the value, either way'],
      ['Bajaj Finance re-rates towards the street\'s ~₹1,300', 'Medium', `Bajaj Finserv worth about ₹${n0(tpAt({ bf: 1300 }))}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**A moderate BUY.** It rests on the discount moving back from ${n1(now.disc)}% towards ${derived.base}%. At today's price the call stays BUY for any discount we apply below ${n1(beBuy)}%; if the recent window is the new normal it is a HOLD.`,
      '**Against buying Bajaj Finance directly:** today Bajaj Finserv gives you Bajaj Finance at less than its market price plus the insurers for free; that is the case for the holdco over the stock.',
      `**What would change the rating:** on our target, HOLD if the price rises above ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}. At today\'s price, HOLD if the discount settles between ${n1(beBuy)}% and ${n1(beHold)}%.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Discount to look-through value', v: `${n1(now.disc)}%`, d: `${derived.base}% median since 2021` }, { k: 'Bajaj Finance share of value', v: `${bafPct}%`, d: 'at the 30-Sep-2026 close' }, { k: 'Insurers (77.33%)', v: `₹${n0(pIns.value)} cr`, d: 'audited fair value, Mar-26' }, { k: 'Street median target', v: `₹${n0(D.street.median)}`, d: '3 brokers, Aug-2026' }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = { id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary', blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
  ['Holding company (holdco)', 'A company whose main assets are shares in other companies.'], ['Look-through value', 'What those shares and other assets are worth, less what the holding company owes.'], ['Holding-company discount', '1 − market value ÷ look-through value. How far below its assets the stock trades.'],
  ['Sum of the parts', 'Valuing each holding separately and adding them up.'], ['Minority interest', 'The share of a subsidiary\'s profit or equity that belongs to its other shareholders.'], ['Core investment company (CIC)', 'An RBI category for companies that mainly hold shares in their own group.'],
  ['Embedded value (EV)', 'A life insurer\'s net worth plus the present value of profits expected from policies already sold.'], ['Value of new business (VNB)', 'The present value of profits expected from policies sold in a period.'], ['Gross written premium (GWP)', 'Total premiums from policies written in a period.'],
  ['Combined ratio', 'A general insurer\'s claims plus costs as a share of premiums; above 100% means an underwriting loss.'], ['Solvency ratio', 'An insurer\'s available capital over the regulatory minimum (150%).'], ['AUM', 'Assets under management: for a lender, its loan book.'],
  ['Fair value (level 3)', 'A value estimated by the company when there is no market price.'], ['Regime break', 'A lasting change in how the market prices a stock, which makes old history a poor guide.'], ['Sep-28E', 'Half of our FY28E and half of our FY29E figures.'],
], source: 'GAM Research' } }] };

module.exports = { rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.lending, P3.insurers, P4.moat, p.financials, p.capital, P4.quality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'sales@FY24': 'Bajaj Finance revenue +33%; insurance revenue +36% with strong markets lifting unit-linked returns.', 'pat@FY23': 'Bajaj Finance profit +64% as credit costs fell after COVID.',
    'pat@FY26': 'Includes Bajaj Finance\'s ₹1,406 cr accelerated provision (Q3FY26) and the labour-code charge; Bajaj Life\'s profit cut by the GST exemption.', 'pat@Q3FY26': 'Accelerated provision at Bajaj Finance; labour-code charge ₹261 cr.',
    'pat@Q1FY27': 'Bajaj Finance +27%; Bajaj General −28% on fewer capital gains; +5% before mark-to-market gains (company).', 'pat@FY27E': '51.3% of our Bajaj Finance forecast; insurers and the rest about break-even.',
  } };

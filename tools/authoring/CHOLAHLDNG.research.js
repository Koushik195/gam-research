// Cholamandalam Financial Holdings report, part B: merges CHOLAHLDNG.part2-6.js (built on CHOLAHLDNG.ctx.js) and adds the
// cover, summary, glossary and statement notes. Written as of 30-Sep-2026 (Q1FY27 basis).
const X = require('./CHOLAHLDNG.ctx');
const P2 = require('./CHOLAHLDNG.part2'), P3 = require('./CHOLAHLDNG.part3'), P4 = require('./CHOLAHLDNG.part4'), P5 = require('./CHOLAHLDNG.part5'), P6 = require('./CHOLAHLDNG.part6');
const { C, n0, n1, n2, price, ps, rating, buyBelow, sellAbove, ruleText, ltv, derived, now, medAll, medPost, wkMed, pCifc, pCms, tpAt, up, chg, beDisc, beBuy, X0, CIFC_TP, peVal } = X;
const share = Math.round(pCifc.value / ltv * 100), atPost = tpAt({ d: medPost }), atCifc = tpAt({ c: CIFC_TP }), atWk = tpAt({ d: wkMed });

const cover = {
  headline: 'Half-price Chola is about fair: the holdco discount is wide, but it has been widening for a year. HOLD',
  lead: `Cholamandalam Financial Holdings owns 43.7% of Cholamandalam Investment and Finance (CIFCL), 60% of Chola MS General Insurance and little else. On 30-Sep-2026 prices these are worth ₹${n0(ltv)} cr, or ₹${n0(ps(ltv))} a share. The stock trades at ₹${n0(price)}, a **${n1(now.disc)}% discount**. Since 2021 the discount has ranged from 38% to 67%; we use its median, ${derived.base}%, as our holdco rule requires. That gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}**, just under the BUY line (a discount below ${n1(beBuy)}% makes it a BUY). Bull case {{scen.bull.tp|inr}}; bear case {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The discount is wide, and getting wider', p: `At ${n1(now.disc)}% it is above its ${derived.base}% median and has widened every quarter since June 2025 (38%). Our rule says some of that should reverse; nothing at CFHL makes it happen, so we do not count on more than the median.` },
    { h: 'You are buying CIFCL through a wrapper', p: `The CIFCL stake is ${share}% of the value. Every 10% move in CIFCL moves our target by about ₹${n0(tpAt({ c: X0.CHOLAFIN * 1.1 }) - tpAt())}. We rate CIFCL BUY (₹${n0(CIFC_TP)}); at that price CFHL is worth ₹${n0(atCifc)}.` },
    { h: 'The insurer is a drag this year', p: `Chola MS\'s combined ratio rose to 115% in FY26 and 120% in Q1FY27; profit fell from ₹507 cr to ₹331 cr. We value 60% at ₹${n0(pCms.value)} cr (25x FY26 profit, the street\'s multiple for Bajaj General): ${Math.round(pCms.value / ltv * 100)}% of the value.` },
    { h: 'A clean holdco that passes on almost nothing', p: 'No debt, no loans to the family, unmodified audits. But it pays ₹1.30 a share out of ₹130 of consolidated EPS, and as a core investment company it must keep 90% of its assets in group shares. The discount is the price of that.' },
  ],
  keyRows: [['Revenue (₹ cr, standalone)', 'sales', 'n1'], ['growth', 'salesGrowth', 'chg'], ['Net profit (₹ cr, standalone)', 'pat', 'n1'], ['EPS (₹, standalone)', 'eps', 'n2'], ['Book value / share (₹)', 'bvps', 'num'], ['ROE (standalone)', 'roe', 'pct']],
  flags: [{ k: 'Accounting', v: 'GREEN' }, { k: 'Predictability', v: 'AMBER' }, { k: 'Earnings momentum', v: 'GREEN' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Valuation', v: 'AMBER' }, { k: 'Governance', v: 'AMBER' }],
  catalysts: [
    'CIFCL\'s share price and its Q2FY27 results (due by mid-November 2026): most of our value moves with them.',
    'Chola MS: whether the motor own-damage loss ratio comes down as management expects, and the outcome of the Supreme Court review on motor third-party claims.',
    'CFHL\'s own Q2FY27 results (due by mid-November 2026), which will show CIFCL\'s FY26 final dividend received.',
    'Any move that lets shareholders reach the value (buyback, larger payout, group simplification). None has been announced.',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a good lender at half price, inside a holdco that gives you no way to collect',
  blocks: [
    { callout: `**What you are buying:** for each CFHL share, ₹${n0(ps(pCifc.value))} of CIFCL at market, ₹${n0(ps(pCms.value))} of an unlisted insurer and about ₹${n0(ps(ltv - pCifc.value - pCms.value))} of other assets. The Murugappa family owns 46.4% and controls all of it.` },
    { callout: `**What you are paying:** ₹${n0(price)}, or ${n1(100 - now.disc)}% of that value. The median since 2021 is ${100 - derived.base}%; during the 2024-25 holdco re-rating it was about ${Math.round(100 - medPost)}%.` },
    { exhibit: { type: 'table', title: 'What would make it worse', head: ['Risk', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['The discount stays at 60% or widens further', 'Medium', `Value ₹${n0(tpAt({ d: derived.bear }))} at 60%, ₹${n0(tpAt({ d: 65 }))} at 65%`],
      ['Vehicle-loan asset quality slips at CIFCL', 'Medium', `CIFCL is ${share}% of the value; a 10% fall in its price takes ₹${n0(tpAt() - tpAt({ c: X0.CHOLAFIN * 0.9 }))} off ours`],
      ['Chola MS reserves for the motor third-party ruling; losses continue', 'Medium', `Chola MS at zero: ₹${n0(tpAt({ cms: 0 }))}`],
      ['Tax on a sale of the stakes, if ever crystallised', 'Low', `₹${n0(tpAt({ x: -0.125 * (X.CS * X0.CHOLAFIN - C.structure.stakes.cifcl.cost) }))}`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would prove us wrong (upside)', head: ['Trigger', 'Likelihood', 'Why it matters'], wide: [2], rows: [
      ['The discount returns to its 2024-25 level', 'Medium', `At the post-Dec-2024 median of ${n1(medPost)}% the stock is worth ₹${n0(atPost)}: BUY. The regime-break risk to our view`],
      ['CIFCL reaches our target', 'Medium', `₹${n0(atCifc)} at the base discount: BUY`],
      ['The weekly rather than quarter-end median', 'Not a forecast', `${n1(wkMed)}% gives ₹${n0(atWk)}: BUY by a whisker. The rule uses quarter-ends`],
      ['Chola MS recovers to FY25 profit', 'Medium', `₹${n0(tpAt({ cms: 0.6 * 25 * C.cms.fy25.pat }))}: BUY`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      '**This is a HOLD that leans positive.** Most single changes push it to BUY, but each needs the discount to narrow, CIFCL to rise or the insurer to recover. None is in the price as a certainty; none is promised.',
      '**For CIFCL exposure, buying CIFCL directly is cleaner.** CFHL is the cheaper door, but you may sell it later at the same or a wider discount.',
      `**What would change the rating:** on our target, BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}. At today\'s price, BUY if the discount settles below ${n1(beBuy)}%, SELL above ${n1(beDisc)}%.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Discount to look-through value', v: `${n1(now.disc)}%`, d: `${derived.base}% median since 2021` }, { k: 'CIFCL share of value', v: `${share}%`, d: 'at the 30-Sep-2026 close' }, { k: 'Chola MS (60%)', v: `₹${n0(pCms.value)} cr`, d: '25x FY26 profit' }, { k: 'Dividend, FY26', v: '₹1.30', d: 'vs consolidated EPS ₹130' }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = { id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary', blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
  ['Holding company (holdco)', 'A company whose main assets are shares in other companies.'], ['Look-through value', 'What those shares and other assets are worth, less what the holding company owes.'], ['Holding-company discount', '1 − market value ÷ look-through value. How far below its assets the stock trades.'],
  ['Sum of the parts', 'Valuing each holding separately and adding them up.'], ['Standalone vs consolidated', 'Standalone: the holding company alone, stakes at cost. Consolidated: subsidiaries added line by line, with the other shareholders\' part shown as minority interest.'], ['Minority interest', 'The share of a subsidiary\'s profit or equity that belongs to its other shareholders.'],
  ['Core investment company (CIC)', 'An RBI category for companies that mainly hold shares in their own group: at least 90% of net assets in group companies.'], ['Combined ratio', 'An insurer\'s claims plus costs as a share of premium. Above 100% means it loses money on underwriting and relies on investment income.'], ['Gross written premium (GWP)', 'Total premium an insurer writes in the period, before reinsurance.'],
  ['QIP / CCD', 'Qualified institutions placement: a share sale to institutions. Compulsorily convertible debentures: bonds that must turn into shares.'], ['IGAAP / Ind AS', 'The older Indian accounting rules (still used by insurers for the regulator) and the newer IFRS-based ones.'], ['Regime break', 'A lasting change in how the market prices a stock, which makes old history a poor guide.'], ['Sep-28E', 'Half of our FY28E and half of our FY29E figures.'],
], source: 'GAM Research' } }] };

module.exports = { rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.stakes, P3.others, P4.moat, p.financials, p.capital, P4.quality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'sales@FY21': 'Income ₹58.14 cr against ₹90.90 cr: lower dividend income (FY21 annual report).', 'sales@FY22': 'Dividend income back up.', 'pat@FY21': 'Lower dividends and interest on borrowings taken to invest in a subsidiary (FY21 annual report).',
    'sales@FY26': 'Dividends ₹74.88 cr, interest ₹4.91 cr (more cash in deposits), service income ₹10 cr.', 'pat@FY26': 'Tax rate down to 18.0% from 22.0%.',
    'sales@Q1FY27': 'No dividend falls due in the June quarter; interest only.', 'pat@Q1FY27': 'Includes a ₹0.87 cr tax credit.',
    'sales@FY27E': 'CIFCL dividends per our CIFCL forecast (₹2.42 a share in FY27E) on 37.29 crore shares, plus service income and interest.',
  } };

// HDFC Life report, part B: merges HDFCLIFE.part2-6.js (built on HDFCLIFE.ctx.js) and adds the cover, summary, glossary and
// statement notes. Written as of 30-Sep-2026 (Q1FY27 basis).
const X = require('./HDFCLIFE.ctx');
const P2 = require('./HDFCLIFE.part2'), P3 = require('./HDFCLIFE.part3'), P4 = require('./HDFCLIFE.part4'), P5 = require('./HDFCLIFE.part5'), P6 = require('./HDFCLIFE.part6');
const { C, n0, n1, n2, price, sh, rating, buyBelow, sellAbove, ruleText, own, lifeSet, sectorMove, mult, wTax, tpAt, up, chg, evJun26, evJun27, evPs, G, ST, bull, bear, beMult, beHold } = X;
const Q1 = C.q1fy27;

const cover = {
  headline: `The whole sector de-rated, and HDFC Life most of all: at ${n2(lifeSet.HDFCLIFE.now)}x EV the price already assumes the damage is permanent. BUY`,
  lead: `HDFC Life trades at ${n2(lifeSet.HDFCLIFE.now)}x its latest embedded value (EV ₹${n0(evPs)} a share, June 2026), against a ${n2(own.med)}x median since 2021. SBI Life and ICICI Pru Life trade a median ${n1(-sectorMove * 100)}% below their own history, so our rule cuts HDFC Life\'s median by the same amount: **${n2(mult)}x on June-2027 EV (₹${n0(evJun27)} cr at ${n0(G * 100)}% growth) gives {{dcf.tp|inr}} ({{dcf.upside|chg}}). We initiate with ${rating}.** The street is close (${ST.brokers.length} BUYs, median ₹${n0(ST.median)}). The business is not cheap because it is broken; it is cheap because growth has lagged the industry, margins fell three points on rule changes, and more rules are coming. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The de-rating is sector-wide, and our rule takes it in full', p: `HDFC Life\'s P/EV is down ${n1(-lifeSet.HDFCLIFE.move * 100)}% against its own median; SBI Life ${n1(-lifeSet.SBILIFE.move * 100)}%, ICICI Pru Life ${n1(-lifeSet.ICICIPRULI.move * 100)}%. We apply the peers\' fall to HDFC Life\'s history: ${n2(mult)}x, still above today\'s ${n2(lifeSet.HDFCLIFE.now)}x.` },
    { h: 'EV keeps compounding, more slowly', p: `EV rose 18% a year in FY21-26; operating return on EV fell from 19.7% (FY23) to ${n1(Q1.rollingOpRoev)}%. We roll EV forward ${n0(G * 100)}%: no market gains, no new capital.` },
    { h: 'Growth is the problem to fix', p: `Individual APE +${Q1.indApeGrowth}% in Q1FY27 against ~15% for the industry; HDFC Bank (${Q1.hdfcBankShareOfRetailApe}% of retail APE) was flat. Every other channel grew ${Q1.nonHdfcBankGrowth}%, and the share at the bank has recovered.` },
    { h: 'Rules are the swing factor', p: 'Tax (2023), surrender values (2024) and GST (2025) each cut margins. Distribution-pay and bank-selling rules, Ind AS 117 and risk-based capital are next; a 25% tax rate would take 4.7% off EV.' },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'num'], ['Book value / share (₹)', 'bvps', 'num'], ['ROE', 'roe', 'pct']],
  flags: [{ k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'AMBER' }, { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Valuation', v: 'GREEN' }, { k: 'Governance', v: 'AMBER' }],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): HDFC Bank channel growth, the margin with the GST hit fully absorbed, and the September EV.',
    'IRDAI\'s discussion paper on distribution remuneration; RBI\'s third-party distribution rules take effect on 1-Jan-2027.',
    'Ind AS 117 forbearance for FY27 and the risk-based capital timeline.',
    'Any change to the tax rate on life insurers (company sensitivity: −4.7% on EV at 25%).',
    'The outcome of the appeals against the GST demands of ₹1,041 cr plus penalty.',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a good insurer at a sector-wide discount, with regulation as the swing factor',
  blocks: [
    { callout: `**What you are buying:** ₹${n0(evPs)} of embedded value per share (June 2026), growing about ${n0(G * 100)}% a year, in a top-three private life insurer backed by HDFC Bank.` },
    { callout: `**What you are paying:** ₹${n0(price)}, ${n2(lifeSet.HDFCLIFE.now)}x EV: the lowest in our 22-point window, and below the 2.75x and 2.06x medians of SBI Life and ICICI Pru Life.` },
    { exhibit: { type: 'table', title: 'What would make it worse', head: ['Risk', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['Distribution-pay caps or bank-selling rules cut volumes or margins', 'Medium', `Lower VNB; at 11% EV growth and ${n2(mult)}x, ₹${n0(tpAt({ ev: evJun26 * 1.11 }))}`],
      ['The de-rating is permanent (today\'s P/EV held)', 'Medium', `₹${n0(tpAt({ m: bear.m }))} on base EV; bear case {{scen.bear.tp|inr}}`],
      ['Tax rate on insurers raised to 25%', 'Low to medium', `EV −4.7%, VNB −9.5%: ₹${n0(tpAt({ ev: evJun27 * 0.953 }))}`],
      ['HDFC Bank channel stays flat; market share keeps falling', 'Medium', 'APE growth below the industry for a third year'],
      ['GST appeals lost', 'Low to medium', '₹1,041 cr plus penalty and interest; about ₹5-10 a share'],
    ], source: 'GAM Research; HDFC Life sensitivities (Q1FY27 deck p.33); FY26 annual report' } },
    { exhibit: { type: 'table', title: 'What would prove us right sooner', head: ['Trigger', 'Likelihood', 'Why it matters'], wide: [2], rows: [
      ['HDFC Bank channel back to 10-12% growth', 'Medium', 'Takes APE growth to the industry\'s ~15%'],
      ['Benign distribution-pay rules', 'Medium', 'Removes the main overhang the brokers cite'],
      ['Half the sector de-rating reverses', 'Low to medium', `${n2(bull.m)}x: ₹${n0(tpAt({ m: bull.m }))} on base EV`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating is not very sensitive to the method:** the post-2023 window gives ₹${n0(tpAt({ m: wTax.mult }))}, the street form ₹${n0(X.streetVal)}; only "no re-rating at all" (${n2(bear.m)}x) turns it to HOLD.`,
      `**What would change the rating:** on our target, HOLD if the price rises above ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}. At today\'s price the BUY needs at least ${n2(beMult)}x June-2027 EV; HOLD from ${n2(beHold)}x.`,
      '**What we would watch first:** the HDFC Bank channel and the distribution-pay paper. Both act on VNB, which is what EV growth is made of.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'P/EV', v: `${n2(lifeSet.HDFCLIFE.now)}x`, d: `median since 2021 ${n2(own.med)}x` }, { k: 'Peers\' de-rating', v: chg(sectorMove * 100), d: 'SBI Life, ICICI Pru Life' }, { k: 'EV, Jun-2026', v: `₹${n0(evJun26)} cr`, d: `₹${n0(evJun27)} cr Jun-27E` }, { k: 'VNB margin', v: `${n1(Q1.margin)}%`, d: 'Q1FY27; 27.6% in FY23' }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = { id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary', blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
  ['Embedded value (EV)', 'A life insurer\'s net worth plus the present value of future profit on policies already sold, less the cost of the capital they tie up. HDFC Life reports Indian Embedded Value (IEV).'], ['P/EV', 'Market value ÷ embedded value.'],
  ['APE', 'Annualised premium equivalent: regular premiums plus a tenth of single premiums; the industry\'s measure of new business.'], ['VNB, VNB margin', 'Value of new business: the EV added by policies sold in the period; as a % of APE, the margin.'],
  ['Operating return on EV', 'EV growth from operations (VNB, unwinding, experience) as a % of opening EV.'], ['Appraisal value', 'EV plus a multiple of next year\'s VNB.'], ['Persistency (13-month, 61-month)', 'Share of policies still paying premiums after 13 or 61 months.'],
  ['Solvency ratio', 'Available capital ÷ required capital; the regulator\'s minimum is 150%.'], ['Non-par, par, ULIP', 'Policies with guaranteed returns; policies sharing profits through bonuses; unit-linked policies where the customer carries market risk.'],
  ['Bancassurance, open architecture', 'Selling insurance through bank branches; a bank may sell several insurers\' policies.'], ['Sector factor', 'The median of the peers\' P/EV now against their own medians since 2021.'],
  ['Regime break', 'A lasting change in how the market prices a stock, which makes old history a poor guide.'], ['Jun-27E EV', `Embedded value at 30-Jun-2027 on our ${n0(G * 100)}% growth; the EV the market will know at our 12-month target date.`],
], source: 'GAM Research' } }] };

module.exports = { rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.growth, P3.channel, P4.moat, p.financials, p.capital, P4.quality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'pat@FY24': 'Tax credit: profit after tax above profit before tax (Screener).', 'pat@FY25': 'Tax credit again.', 'eps@FY26': 'On 217.25 crore shares after the June 2026 issue; reported ₹8.86.',
    'sales@FY24': 'Revenue +45%: it includes investment income on policyholders\' funds, which swings with markets.', 'sales@FY25': 'Lower investment gains.', 'pat@Q1FY27': 'VNB +9%; PAT +17% before the GST effect.',
  } };

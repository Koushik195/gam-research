// Reliance Power report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./RPOWER.ctx');
const { F, n0, n1, n2, price, OWN, MULT, rating, impliedX, UNDER, underRating, mv, shares, bld, SMPL_DEBT } = X;
const perSh = cr => n1(cr / shares);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good plant inside a troubled group; ${rating} on the rule, ₹${n0(UNDER.tp)} is what we would underwrite`,
  blocks: [
    { callout: `**What you are buying:** Sasan, a 3,960 MW pit-head coal plant that runs at ~87% PLF on its own coal under long-term contracts, plus Rosa (1,200 MW) and ~145 MW of renewables: ~₹2,300-2,400 cr of EBITDA a year, falling debt (₹${n0(X.netDebt26)} cr net at Mar-26), and three unfunded solar-plus-storage awards as an option.` },
    { callout: `**What you are paying:** ₹${n2(price)} is ${n1(impliedX)}x Sep-28E EBITDA (${n1(X.fwdEvNow)}x FY28E), against ${n1(OWN.med)}x the stock averaged since 2021 when its debt was much larger. Equity is ~40% of enterprise value; small changes in EBITDA, debt or legal outcomes move it a lot. The rule's ${MULT.base}x gives {{dcf.tp|inr}}; we would underwrite ₹${n0(UNDER.tp)} (${underRating}); P/B (₹${n1(mv('pb').value)}) and the DCF (₹${n1(mv('dcf').value)}) put fair value near the price.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Samalkot equipment sale closes and clears US Exim', 'Medium', `Removes the ₹1,820 cr guarantee demand (~₹${perSh(1820)} a share) and the IBC application`],
      ['CSP (RSTEPL) lender settlement below face', 'Medium', `Each ₹500 cr written off by lenders is ~₹${perSh(500)} a share`],
      ['SECI project funded on sensible terms', 'Low-medium', 'Project debt plus limited equity; tariff ₹3.53/kWh vs cost of capital'],
      ['Enforcement cases resolved in the company\'s favour', 'Unknowable', 'Delhi HC quash petitions; ED attachment appeal; SEBI forensic audit; CBI case'],
      ['A lower price', '–', `The price already sits below our underwrite value; below ₹${n0(mv('dcf').value)} (DCF) the margin of safety becomes real`],
    ], source: 'GAM Research; AR FY26 notes 34-39' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['US Exim IBC application admitted against the parent', 'Low-medium', 'Parent under insolvency process; control of subsidiaries\' shares at risk; equity could be largely lost. Not admitted at 30-Sep-2026; company disputes the debt'],
      ['Guarantee paid in cash', 'Medium', `₹1,820 cr (~₹${perSh(1820)} a share), already inside our net debt as SMPL's ₹${n0(SMPL_DEBT)} cr loan, but cash leaves the parent`],
      ['Enforcement escalates (attachments of operating assets, bank lines)', 'Low-medium', 'So far only the Reliance Centre lease and a 5 MW wind farm are attached; operating subsidiaries\' cash flows have not been touched'],
      ['Dilutive equity raise', 'Medium-high', 'Authority for ₹6,000 cr; at ₹19.69 that is ~305 cr new shares (+74%)'],
      ['Fuel costs outrun tariffs', 'Medium', `Each 1 point of margin ≈ ₹${n0(F.sales[1] / 100)} cr EBITDA ≈ ₹${n1(F.sales[1] / 100 * MULT.base / shares)} a share at ${MULT.base}x`],
      ['Sasan outage or mine disruption', 'Low', `Sasan is most of the EBITDA; a 10% generation loss there is ~₹${n0(bld[1].mu * 0.81 * 0.1 * 0.64 / 10)} cr`],
      ['Coal transition / PPA end', 'Low (5 years)', 'Rosa\'s PPA runs 25 years (AR FY26 note 11); Sasan\'s PPA term is not in our sources; beyond the PPAs the plants would sell at market'],
    ], source: 'GAM Research; AR FY26' } },
    { callout: `**Bottom line:** the plants are fine; the group around them is not. Our rule produces a BUY at {{dcf.tp|inr}} because the stock used to trade at ${n1(OWN.med)}x EBITDA when its debt was larger and partly distressed. We publish that, flag it, and tell you plainly: we would underwrite ₹${n0(UNDER.tp)}, and we would size any position for the possibility that the guarantee and enforcement cases go badly. For a holder, the stock is a bet on the legal overhang lifting, not on power demand.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['UMPP', 'Ultra mega power project: a 4,000 MW-class coal plant awarded by competitive tariff bidding (Sasan)'],
      ['Pit-head plant', 'A power plant next to its own coal mine, so coal does not need to be transported'],
      ['PPA', 'Power purchase agreement: a long-term contract to sell power to a distribution company'],
      ['PLF', 'Plant load factor: actual output as a share of the maximum possible'],
      ['MU', 'Million units (kWh) of electricity'],
      ['Discom', 'State electricity distribution company, the main buyer'],
      ['CSP', 'Concentrated solar power: mirrors heat a fluid to drive a steam turbine (RSTEPL, 100 MW)'],
      ['BESS', 'Battery energy storage system'],
      ['SECI / SJVN', 'Solar Energy Corporation of India / SJVN Ltd: central agencies that tender renewable projects'],
      ['Finance lease (Rosa)', 'Rosa\'s 25-year PPA is accounted for as a lease of the plant to the buyer: part of its income is shown as lease income and the plant as a receivable'],
      ['Going-concern uncertainty', 'Auditor\'s statement that events cast significant doubt on the ability to keep operating without a restructuring'],
      ['Qualified opinion', 'Auditor\'s opinion that the accounts are fair except for specific matters it could not verify or disagrees with'],
      ['ED / PMLA / ECIR', 'Enforcement Directorate; Prevention of Money Laundering Act; the ED\'s case registration'],
      ['IBC / CIRP', 'Insolvency and Bankruptcy Code; corporate insolvency resolution process'],
      ['ADAG', 'Anil Dhirubhai Ambani Group, the promoter group'],
      ['EV/EBITDA', 'Enterprise value (market value plus net debt) over EBITDA'],
      ['Trough rule', 'GAM rule: forward years with EBITDA below half the best of the previous three years are left out of the multiple history'],
      ['Regime break', 'A lasting change in how the market values a stock; GAM shows the post-break window as a flagged sensitivity'],
      ['Sep-28E', '½ FY28E + ½ FY29E: the year ending two years after our target date'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY19': 'Large exceptional charges (Screener other income incl. exceptional −₹2,823 cr).',
  'pat@FY20': 'Loss ₹4,271 cr; exceptional charges (other income incl. exceptional −₹3,384 cr).',
  'ebitda@FY24': 'Trough: ₹1,160 cr (Q3FY24 operating loss ₹364 cr); excluded from the multiple history.',
  'otherIncome@FY25': 'Includes ₹3,230 cr gain on deconsolidating VIPL (17-Sep-2024).',
  'pat@FY25': 'Profit only because of the VIPL gain; loss before it.',
  'otherIncome@FY26': 'Other income ₹369 cr less ₹382 cr CSP impairment (exceptional).',
  'pat@FY26': 'Audited ₹−336.89 cr; tax ₹192 cr on ₹237 cr PBT before exceptional items.',
  'eps@FY26': 'On 413.58 cr shares (RPOWER.patch.js); reported basic EPS ₹−0.817.',
  'sales@FY27E': `GAM: ${n0(bld[0].mu)} MU at ₹${n2(bld[0].rpk)}/kWh.`,
  'ebitda@FY27E': 'GAM: margin 29.5% (Q1FY27 28.7%).',
  'capex@FY27E': 'GAM: maintenance only; solar + BESS projects not modelled.',
};

module.exports = { risks, glossary, statementNotes };

// POWERGRID report, part 4b: honest summary and risks, how we would act, glossary, statement notes.
const X = require('./POWERGRID.ctx');
const { F, n0, n1, n2, price, eps, rating, buyBelow, sellAbove, SENSV, PESENS, medTp, pbImplied, pbMult, bvSep28, AS, OPS, EPS26ADJ, SH, HPB, HPB_RR, CX, OB, RE, TB, REP, pbNow } = X;
const ruleText = 'House rule: BUY at +15% or more to the 12-month target, HOLD between −5% and +15%, SELL below −5%.';
const pt = F.sales[1] * 0.01 * (1 - AS.taxRate[1] / 100) / SH; // 1 pt of FY28E EBITDA margin, ₹ per share after tax
const roePt = RE.rtm.FY26 * 100 * 0.01 / SH; // 1 pt of RoE on ~₹85,200 cr of regulated equity, ₹ per share after tax
const pbStep = 0.05 * bvSep28;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: an excellent regulated business priced for the growth it has not yet delivered; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** India's inter-state grid, ${OPS.availabilityPct.FY26}% available, paid through a national pool that collects more than it bills; a regulated 15.5% return on equity on ~₹${n0(RE.rtm.FY26 * 100)} cr of old assets whose tariffs step down after 12 years; and ₹${(OB.Jun26.total / 1e5).toFixed(2)} lakh cr of new work, mostly bid projects at lower returns. In our model EPS goes from ₹${n1(EPS26ADJ)} (FY26 before one-offs) to ₹${n1(eps[2])} in FY29E, ~${n0((Math.pow(eps[2] / EPS26ADJ, 1 / 3) - 1) * 100)}% a year, back-ended; the dividend yield is ~${n1(F.dps[0] / price * 100)}%.` },
    { callout: `**What you are paying:** ₹${n1(price)} is ${n1(price / eps[1])}x our FY28E EPS and ${n2(pbImplied)}x our Sep-28E book, close to our ${pbMult}x. The street median target (₹${n0(medTp)}) needs ${n2(medTp / bvSep28)}x, a multiple Power Grid has held only since the 2023 re-rating (median ${n2(HPB_RR.med)}x) while the power sector has since fallen back. Our {{dcf.tp|inr}} needs only the house multiple and our earnings.` },
    { exhibit: { type: 'table', title: 'What would make us more confident', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Capitalisation at or above guidance (₹30,000 cr in FY27, ₹35,000 cr in FY28)`, 'Medium-high', `Quarterly capitalisation (Q1FY27 ₹${n0(CX.capitalisation.Q1FY27)} cr); CERC deemed-commissioning orders`],
      ['Quarterly profit growing again from H2FY27', 'Medium', 'Revenue from new assets outrunning the ageing step-down'],
      [`Power Grid keeps ~45% of the TBCB awards, at decent returns`, 'Medium', `Win share (${TB.FY26.sharePct}% FY26, ${TB.FY27toJul.sharePct}% FY27 to July); levelised tariffs bid vs rivals`],
      ['Barmer and Pang-Kaithal HVDC awards (₹48,000 cr together)', 'Medium', 'Bid results and government approvals'],
      ['CERC keeps 15-15.5% RoE in the 2029-34 regulations', 'Medium', 'Consultation paper (due before FY30)'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['CERC cuts the allowed return for 2029-34', 'Low-medium', `Each 1 pt off the RoE on ~₹${n0(RE.rtm.FY26 * 100)} cr of regulated equity is ~₹${n0(RE.rtm.FY26 * 100 * 0.01)} cr of profit (~₹${n1(roePt)} of EPS) from FY30, and a lower multiple before that`],
      ['Commissioning slips (right of way, transformers, HVDC equipment)', 'Medium', 'Work in progress earns nothing until commissioned; capex keeps rising while profit lags'],
      ['Bid returns fall as rivals chase awards', 'Medium', 'TBCB grows to ~23% of equity by FY29E (PL); lower returns cut the right multiple of book'],
      ['Bond yields rise', 'Medium', 'The stock trades as a bond proxy; its 2023-24 re-rating came with falling yields and a PSU rally'],
      ['Ageing-asset step-down bigger than we model', 'Medium', `~₹330 cr of revenue in Q1FY27 alone; each 1 pt of FY28E EBITDA margin is ~₹${n1(pt)} of EPS`],
      ['Upside risk: the 2023 re-rating holds', 'Medium', `At the post-2023 median less that window's sector move, value is ₹${n0(SENSV[1].v)}; at the street's 2.5x it is ~₹${n0(2.5 * bvSep28)} (a BUY)`],
    ], source: 'GAM Research. RoE sensitivity uses PL\'s ₹85,200 cr of regulated (RTM) equity at FY26 and assumes it is fully exposed.' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Levels:** on our target the stock is a BUY below ~₹${n0(buyBelow)}, a HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, and a SELL above ~₹${n0(sellAbove)}; it closed at ₹${n1(price)} on 30-Sep-2026.`,
      `**Close to the line:** each 0.05x of multiple is ~₹${n0(pbStep)} a share; ${n2(pbMult - 0.15)}x would make it a SELL at this price, ${n2(X.pbForBuy)}x a BUY. The flagged sensitivities all stay HOLD: ${SENSV[1].m} on the post-2023 window (₹${n0(SENSV[1].v)}), ${PESENS[0].m} on reported-EPS P/E (₹${n0(PESENS[0].v)}).`,
      '**What would change our mind:** two quarters of capitalisation above ₹8,000 cr with profit growing again would lift our earnings; a soft CERC consultation for 2029-34 or wider bid losses would cut the multiple.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Capitalisation FY26', v: `₹${n0(CX.capitalisation.FY26)} cr`, d: `₹${n0(CX.capitalisation.FY25)} cr in FY25` },
      { k: 'EPS before one-offs, FY26', v: `₹${n2(EPS26ADJ)}`, d: `reported ₹${n2(REP[2026])}` },
      { k: 'Work in hand, Jun-2026', v: `₹${(OB.Jun26.total / 1e5).toFixed(2)} lakh cr`, d: `${Math.round(OB.Jun26.tbcb / OB.Jun26.total * 100)}% bid projects` },
      { k: 'Our multiple', v: `${pbMult}x`, d: `own median ${n2(HPB.med)}x; street 2.4-2.7x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['CERC', 'Central Electricity Regulatory Commission: sets tariffs for inter-state transmission, in five-year periods (now 2024-29).'],
      ['RTM', 'Regulated tariff mechanism: projects given to Power Grid without bidding, paid cost-plus with a fixed return on equity.'],
      ['TBCB', 'Tariff-based competitive bidding: the lowest bidder wins a 35-year fixed tariff to build and run a line.'],
      ['Regulated equity', 'The equity part (up to 30%) of a project\'s approved cost, on which the tariff pays a fixed post-tax return.'],
      ['Capitalisation', 'Assets commissioned and moved from work in progress into the asset base; from then they earn tariff.'],
      ['Availability', 'Share of time the network was ready to carry power; tariffs are paid in full above ~98% and with an incentive beyond.'],
      ['HVDC', 'High-voltage direct current: long-distance links that carry bulk power with low losses.'],
      ['Finance-lease accounting', 'For newer TBCB lines the tariff is booked as interest on a receivable rather than as revenue less depreciation.'],
      ['Differential tariff', 'The gap between the provisional tariff billed and the final tariff CERC approves; interest on it is paid when settled.'],
      ['Regulatory deferral account', 'Income or expense the regulator will let Power Grid recover from, or return to, customers later; shown below profit before tax.'],
      ['PGInvIT', 'POWERGRID Infrastructure Investment Trust: listed trust holding transmission lines Power Grid sold to it in 2021; Power Grid keeps 15%.'],
      ['Sep-28E book', 'Half of Mar-28E plus half of Mar-29E book value per share: the book the market will look at in September 2027.'],
      ['Sector factor', 'How far the listed power peers trade above or below their own five-year median multiple; applied to Power Grid\'s own median.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY16': '+18%: lines from the FY12-FY19 build-out commissioned and earning tariff.',
  'sales@FY17': '+24%: peak of the first build-out (capex above ₹20,000 cr a year).',
  'sales@FY18': '+17%: build-out assets earning tariff.',
  'sales@FY19': '+17%: build-out assets earning tariff.',
  'sales@FY24': 'Flat for three years (FY24-FY26): little capitalisation in FY21-FY24 and tariffs stepping down on assets past 12 years.',
  'ebitdaMargin@FY16': 'Up as revenue grew faster than operating costs.',
  'ebitdaMargin@FY19': 'Screener\'s FY19 expenses jump to ₹8,140 cr (₹3,993 cr in FY18, ₹4,858 cr in FY20) while profit after tax (₹10,034 cr) exceeds profit before tax (₹9,147 cr): a presentation effect of regulatory and tax items, not a cost shock. Not restated.',
  'ebitdaMargin@FY20': 'Back to ~87% (see FY19).',
  'ebitdaMargin@FY26': '81% on the company\'s lines (Screener 70%, restated in POWERGRID.patch.js); down from 85% as low-margin smart-meter construction income (₹832 cr) grew and true-up income fell.',
  'pat@FY16': '+18%: regulated equity growing with the build-out.', 'pat@FY17': '+25%: build-out assets earning tariff.', 'pat@FY18': '+10%.',
  'pat@FY19': '+22%; read with FY19\'s margin note (tax and regulatory items).', 'pat@FY20': '+10%: tax credit on Screener\'s lines (tax rate −10%).',
  'pat@FY22': '+40% reported: includes ~₹2,652 cr of exceptional items after tax (Screener), the year five TBCB lines were sold to PGInvIT; ~+18% without them.',
  'pat@FY26': '+3% reported; ~−4% before one-offs (₹617 cr of prior-period true-ups and an ₹832 cr deferred-tax credit).',
  'eps@FY26': `₹${n2(REP[2026])} reported; ₹${n2(EPS26ADJ)} before one-offs (our P/E basis).`,
  'pat@FY27E': 'Below FY26 reported (−3%) because FY26 included one-offs; +5% on FY26 before one-offs, held back by lower differential-tariff interest and the ageing step-down.',
  'otherIncome@FY26': 'Company basis: AR other income ₹952 cr less the JV share loss ₹132 cr (Screener showed ₹3,193 cr, with regulatory-deferral and exceptional items).',
  'otherIncome@FY22': 'Includes Screener\'s exceptional items (the PGInvIT transfer year).',
  'sales@Q3FY26': '+10% YoY to ₹12,395 cr (total income +7%, profit +8% to ₹4,185 cr; results of 30-Jan-2026). The results do not split the driver; consultancy and smart-meter income and newly commissioned assets both grew through FY26.',
  'capex@FY15': 'Screener\'s FY15 cash-flow capex is a net inflow; not meaningful.',
};

module.exports = { risks, glossary, statementNotes };

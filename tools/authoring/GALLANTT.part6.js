// Gallantt Ispat report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./GALLANTT.ctx');
const { ruleText } = require('../../src/ratings');
const { F, A, b, n0, n1, price, OWN, POST, POSTMULT, MULT, rating, buyBelow, sellAbove, ebSep, fwdEvNow, fwdPe, shares, nc27, atMult } = X;
const perPt = n0(F.sales[1] / 100 * MULT.base / shares); // ₹ a share per 1 pt of FY28E margin

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good regional operator whose next three years are more than in the price; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** a well-integrated regional rebar maker with ~1 mt of capacity in UP and Gujarat, captive power, a known brand, no term debt and a family management with a good record of building plants from its own cash. EBITDA of ₹${F.ebitda.map(n0).join(' / ')} cr and EPS of ₹${F.eps.map(n1).join(' / ')} in FY27-29E on our numbers, as capacity rises 23% and (later, if they work) captive iron-ore mines cut cost. A balance sheet that moves from net cash to ₹${n0(-F.treasury[1])} cr of net debt as ₹2,300 cr goes into capex. Some governance questions: loans to the real-estate partner, a quick CFO change, a small auditor.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(fwdPe)}x FY28E EPS and ${n1(fwdEvNow)}x FY28E EBITDA on our numbers, against the stock's own forward EV/EBITDA median of ${n1(OWN.med)}x since Apr-2021 (and ${n1(POST.med)}x since 2024). Our ${MULT.base}x Sep-28E EBITDA (₹${n0(ebSep)} cr), less ₹${n0(-nc27)} cr of net debt at Sep-27E, gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. Even the post-2024 window (${POSTMULT}x) gives ~₹${n0(atMult(POSTMULT))}, below the price.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Low', `A ~${Math.round((1 - buyBelow / price) * 100)}% fall; between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)} it would be a HOLD`],
      ['Mines start in FY28 and deliver ~₹2,000/t', 'Low-Medium', 'Exploration results (UP in ~2-3 months from Jul-2026, Rajasthan ~6 months), forest and environment clearances'],
      ['Rebar prices recover after the monsoon and hold', 'Medium', `+1 pt of FY28E margin ≈ ₹${n0(F.sales[1] / 100)} cr of EBITDA (₹${perPt} a share)`],
      ['Expansion fills quickly; Kutch rolling mill utilisation rises from ~66%', 'Medium', 'TMT sales per quarter above ~230 kt from Q4FY27'],
      ['ICDs called back; capital kept in steel', 'Medium', 'Loans balance in the half-year accounts'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Rebar prices fall back to FY23-24 levels (imports, new secondary capacity)', 'Medium', 'Our bear case gives {{scen.bear.tp|inr}}'],
      ['Mines slip or cost more; ₹1,500 cr earns nothing for years', 'Medium-High', 'More net debt; FY29E margin nearer 16%'],
      ['A large medium-term plan funded by equity or debt (to be announced with Q2FY27)', 'Medium', 'Dilution or leverage before the current programme pays back'],
      ['More cash lent to group or partner companies; real-estate diversification', 'Low-Medium', 'De-rating on governance'],
      ['Coal and freight costs stay high (Middle East, rupee)', 'Medium', 'Raw-material cost was +9% YoY in Q1FY27'],
      ['De-rating to the 2021-23 multiples (4-6x)', 'Medium', `Our bear multiple (${MULT.bear}x) comes from those years`],
    ], source: 'GAM Research; AR FY26; Q1FY27 call' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** and would rate it HOLD between there and ~₹${n0(sellAbove)} on today's numbers.`,
      `**This is a call on what is priced, not on the company.** EBITDA rose ~2.4x over FY23-FY26; the stock rose ~10x. Each 0.5x on the multiple is ~₹${n0(0.5 * ebSep / shares)} a share; each 10% on our EBITDA ~₹${n0(0.1 * ebSep * MULT.base / shares)}.`,
      '**The regime-break risk to our call:** if the market keeps valuing Gallantt like a growth stock (15x+ forward EBITDA, as it has since 2024), the stock can stay far above our target. We flag this; the house rule does not let a three-year re-rating set the multiple on its own.',
      '**What would change our mind:** mines producing on time, EBITDA per tonne back above ₹10,000 through a weak quarter, and growth capital raised without more loans to related businesses.',
      '**Be aware:** ~30% free float, retail-owned, no institutional holders and no broker coverage. The stock fell 24% in the Jun-Sep 2026 quarter and rose 55% in April 2026: moves this large can happen on little news.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Forward EV/EBITDA', v: `${n1(fwdEvNow)}x`, d: `own median since Apr-2021 ${n1(OWN.med)}x` },
      { k: 'Sep-28E EBITDA', v: `₹${n0(ebSep)} cr`, d: `FY26 ₹${n0(A.ebitda[b])} cr` },
      { k: 'TMT volume growth FY26', v: '+1.6%', d: 'capacity +23% from H2FY27' },
      { k: 'Capex still to spend', v: '~₹2,225 cr', d: 'half on mines; FY28 start' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['mtpa / kt / lakh tonnes', 'Million tonnes a year / thousand tonnes / 100,000 tonnes.'],
      ['Pellets', 'Iron-ore fines rolled into balls and hardened by heat, so they can be fed to a kiln or furnace.'],
      ['Sponge iron (DRI)', 'Direct reduced iron: iron ore turned into iron with coal (here) or gas, without melting it.'],
      ['Induction furnace', 'An electric furnace that melts sponge iron and scrap into steel; the "secondary" route, cheaper to build than a blast furnace.'],
      ['Billets / TMT', 'Semi-finished steel bars / thermo-mechanically treated reinforcing bars (rebar) used in concrete.'],
      ['WHRB / captive power', 'Waste-heat-recovery boilers that make power from hot kiln gases / power a company makes for its own use.'],
      ['ICD', 'Inter-corporate deposit: a short-term loan from one company to another.'],
      ['SGST reimbursement', 'A state incentive that refunds part of the state GST a company pays, under an industrial-investment policy.'],
      ['Operating EBITDA', 'Revenue less operating costs, before other income, depreciation, interest and tax (= Screener\'s operating profit). The company\'s headline EBITDA adds other income.'],
      ['EBITDA per tonne', 'EBITDA divided by tonnes of finished steel sold (the company includes other income).'],
      ['NCLT / appointed date', 'National Company Law Tribunal, which approves mergers / the date from which a merger takes effect in the accounts.'],
      ['EV/EBITDA', 'Market value plus debt, less cash and investments, divided by EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['Regime break', 'A lasting change in how the market values a stock; our rule keeps the full window and shows the post-break window separately.'],
      ['DCF', 'Discounted cash flow valuation; discount rate 13.1% here (the cost of equity).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY22': 'First merged year (Gallantt Ispat + Gallantt Metal); merged FY21 revenue was ₹2,105 cr (AR FY22).',
  'eps@FY22': 'On 24.13 cr merged shares (AR diluted EPS); ₹21.62 on the old 8.13 cr.',
  'sales@FY23': '+34%: higher steel prices and volume.',
  'pat@FY23': 'Margin fell to 9%; tax rate up.',
  'ebitda@FY24': 'Pellet plant at Gorakhpur from 2023.',
  'ebitda@FY25': '+55%: own pellets; margin 16%.',
  'pat@FY26': '+21%: other income ₹60 cr and a ~20% tax rate.',
  'capex@FY26': 'DRI kiln, debottlenecking, start of the ₹3,000 cr programme.',
  'ebitda@Q1FY26': 'Peak quarter: 22% margin; EBITDA/t ₹11,068.',
  'ebitda@Q1FY27': 'Pellet-plant shutdown; coal and freight up; rebar prices down.',
  'ebitda@FY27E': 'GAM: weak Q2, expansion from H2.',
  'sales@FY28E': 'GAM: first full year of 1.23 mtpa.',
  'capex@FY27E': 'GAM: steel expansion and solar.',
  'capex@FY28E': 'GAM: mines and beneficiation.',
};

module.exports = { risks, glossary, statementNotes };

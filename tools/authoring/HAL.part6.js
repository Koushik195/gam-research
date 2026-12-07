// HAL report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./HAL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, n0, n1, price, OWN, OWNB, MULT, ALT, epsSep, tpAt, rating, buyBelow, sellAbove, b, medTp, A26, epsCagr, mcap } = X;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a monopoly with a full order book, priced for the deliveries to arrive on time`,
  blocks: [
    { callout: `**What you are buying:** India's only maker of combat aircraft and military helicopters, with an order book of ₹2.55 lakh crore (7.7 years of revenue), ~₹690 a share of cash, no debt, a 30% EBITDA margin and a ${n1(A.roe[b])}% ROE, owned 71.64% by its only real customer.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x our FY28E EPS (₹{{F.eps.0|num}} / ₹{{F.eps.1|num}}), for EPS growth of ~${Math.round(epsCagr)}% a year to FY29E. Before the 2023-24 re-rating the stock traded at 7-11x forward earnings (FY22-23 medians); since April 2024 it has traded at ${n1(OWNB.min)}-${n1(OWNB.max)}x. On the house rule (own median since 2021 × the defence sector's move) we pay ${MULT.base}x Sep-28E EPS: {{dcf.tp|inr}} ({{dcf.upside|chg}}), a ${rating}. On the post-re-rating window alone the method gives ${ALT.postBreak}x and ~₹${n0(tpAt(ALT.postBreak))}, still a HOLD. Brokers' median target is ₹${n0(medTp)} at 29-36x.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Medium', 'The stock traded between ₹3,479 and ₹5,150 in the year to Sep-2026'],
      ['Tejas Mk1A deliveries start and reach ~20 in FY27 and 24+ a year from FY28', 'Medium', 'IAF acceptances; GE F404 engine receipts (2 a month promised from Aug-2026)'],
      ['Order wins: 143 ALH, Su-30 upgrade, Tejas Mk2 production, AMCA production role', 'Medium', 'Defence Acquisition Council approvals and contract signings'],
      ['A higher payout or buyback from the ~₹46,000 cr of cash', 'Low', 'DIPAM capital-restructuring guidelines; board announcements'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Tejas Mk1A slips again (engines, weapons integration, radar)', 'Medium', 'FY28-29 manufacturing revenue below our forecasts; more liquidated damages'],
      ['Government offer for sale (OFS) from its 71.64%', 'Medium', 'A few weeks of supply at a 3-8% discount; no change to value'],
      ['Private competition: the AMCA prototype shortlist went to three private-led groups (Feb-2026), HAL excluded', 'Medium', 'Lower long-run share of new programmes; pressure on HAL\'s nomination-based pricing'],
      ['Lower deposit rates or faster use of advances', 'Medium', 'Each 1pp on ~₹50,000 cr of cash is ~₹500 cr of pre-tax profit (~₹5.6 EPS)'],
      ['Margin falls as manufacturing grows from 28% to ~50% of revenue', 'Medium', 'Management says 30% holds; each 1pp of margin is ~₹4.8 of FY28E EPS'],
      ['Defence de-rating from 30x+ forward multiples', 'Medium', `At the bear multiple (${MULT.bear}x, where it traded before 2023) on our base EPS the stock would be worth ~₹${n0(tpAt(MULT.bear))}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)} on today's numbers. A clean start to Tejas deliveries would raise our FY28-29 numbers but not the multiple, which comes from the stock's own history and its peers.`,
      `**Biggest swing factor:** the multiple. Each 5x on Sep-28E EPS of ₹${n0(epsSep.base)} is ~₹${n0(Math.round(5 * epsSep.base / 10) * 10)} a share; the gap between our ${MULT.base}x and the street's ~30-36x is ₹${n0(tpAt(30) - tpAt(MULT.base))}-${n0(tpAt(36) - tpAt(MULT.base))}.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Order book, Mar-2026', v: '₹2.55 lakh cr', d: '7.7x FY26 revenue' },
      { k: 'Cash and deposits, Mar-2026', v: `₹${n0(A.cash[b])} cr`, d: `${Math.round(A.cash[b] / mcap * 100)}% of market value; no debt` },
      { k: 'Manufacturing share of revenue, FY26', v: `${A26.mfgSharePct}%`, d: 'repair & overhaul 62%' },
      { k: 'Price ÷ our FY28E EPS', v: `${n1(price / F.eps[1])}x`, d: `median since 2021: ${n1(OWN.med)}x (forward)` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['ROH / MRO', 'Repair and overhaul (maintenance, repair and overhaul): periodic strip-down and rebuild of aircraft, helicopters and engines, plus spares. ~62-70% of HAL\'s revenue.'],
      ['Order book', 'Value of signed contracts not yet delivered and billed.'],
      ['Tejas / LCA Mk1A', 'India\'s light combat aircraft, designed by ADA (DRDO) and built by HAL; Mk1A is the upgraded version (AESA radar, electronic warfare). Mk2 is a larger successor.'],
      ['GE F404 / F414', 'US-made jet engines: the F404 powers Tejas Mk1/Mk1A; the F414 is planned for Tejas Mk2, with production in India.'],
      ['LCH Prachand, ALH Dhruv, LUH', 'HAL-designed helicopters: light combat (attack), advanced light (utility) and light utility.'],
      ['HTT-40', 'Hindustan Turbo Trainer, a basic trainer aircraft for pilot training.'],
      ['Su-30MKI, AL-31FP', 'Russian-designed fighter built under licence by HAL at Nashik; the AL-31FP is its engine, built at Koraput.'],
      ['AMCA', 'Advanced Medium Combat Aircraft: India\'s planned fifth-generation stealth fighter.'],
      ['Contract liabilities (advances)', 'Money received from customers before delivery; it sits as a liability until the aircraft is delivered.'],
      ['Contract assets', 'Work done (revenue recognised) but not yet billed to the customer.'],
      ['Liquidated damages (LD)', 'Contractual penalties for late delivery, deducted from what the customer pays.'],
      ['OFS', 'Offer for sale: the government sells shares on the exchange, usually at a small discount.'],
      ['DIPAM', 'Department of Investment and Public Asset Management: sets dividend and disinvestment policy for state-owned companies.'],
      ['DAC / AoN', 'Defence Acquisition Council and its Acceptance of Necessity: the first approval step for a defence purchase.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['P/E, EV/EBITDA', 'Share price ÷ earnings per share; enterprise value (market value less net cash) ÷ EBITDA.'],
      ['DCF', `Discounted cash flow: future free cash flows discounted at the cost of capital (here ${n1(V.ke)}%).`],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'cfo@FY19': '−₹7,700 cr: the Ministry of Defence fell behind on payments; HAL borrowed up to ₹5,886 cr (FY20) to fund operations.',
  'cfo@FY21': '₹15,263 cr: arrears cleared and new advances (83 Tejas Mk1A contract, Feb-2021).',
  'pat@FY22': '+57%: margin and lower tax (₹144 cr on ₹5,231 cr of pre-tax profit, AR ten-year table: deferred-tax effects).',
  'sales@FY24': '+13%: includes a ₹1,502 cr one-off from Change Order 3 of the Tejas IOC contract (management).',
  'ebitdaMargin@FY24': '32%: repair-heavy mix and provision reversals; tax normalised to ~25%.',
  'sales@FY25': '+2% (+7% excluding the FY24 one-off): Tejas Mk1A delayed by GE engines; ALH fleet grounded after the Jan-2025 crash.',
  'otherIncome@FY25': 'Interest on deposits ₹1,981 cr as advances for LCH, Su-30 and AL-31FP orders arrived.',
  'sales@FY26': '+7%: ALH, AL-31FP and RD-33 engines and ROH; Tejas Mk1A and HTT-40 delayed. Manufacturing ₹9,227 cr, ROH ₹20,524 cr.',
  'pat@FY26': '+9%: other income +44% (₹3,743 cr) offset a flat EBITDA.',
  'cfo@FY26': '₹10,906 cr: contract liabilities +₹21,717 cr, offset by a ₹10,027 cr work-in-progress build (Tejas airframes waiting for engines).',
  'sales@Q4FY26': '42% of the year in one quarter: deliveries cluster in March.',
  'sales@Q1FY27': '+14%; no Tejas Mk1A deliveries yet.',
  'sales@FY27E': 'GAM: inside management\'s 10-12%; manufacturing +28% (HTT-40, engines, first Tejas Mk1A), ROH +4%.',
  'sales@FY28E': 'GAM: +16% as Tejas Mk1A ramps and the first Su-30MKI and LCH deliveries arrive.',
  'ebitdaMargin@FY28E': 'GAM: 28.5% as manufacturing (lower margin) rises toward half of revenue.',
};

module.exports = { risks, glossary, statementNotes };

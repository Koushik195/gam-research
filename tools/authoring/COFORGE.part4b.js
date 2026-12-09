// COFORGE report, part 4b: risks, how we would act, glossary, statement notes.
const X = require('./COFORGE.ctx2');
const { D, n0, n1, rup, price, eps, epsSep28, peMult, buyBelow, sellAbove, rating, F5, F5A, MULT, Q1, FY26 } = X;

const risks = {
  id: 'risks', nav: 'Risks', kicker: 'Risks', title: 'What could make us wrong, both ways',
  blocks: [
    { exhibit: { type: 'table', title: 'Risk register', head: ['Risk', 'What happens', 'Likelihood', 'Size'], wide: [1], rows: D.risks.map(r => r.map(rup)), source: 'GAM Research' } },
    { h: 'Upside risks to our view' },
    { bullets: [
      `Growth leadership persists: if organic growth runs at the ~15% the FY30 US$5 bn ambition needs, FY28E EPS would be ~₹${n1(eps[1] * 1.06)} and the stock would likely hold a premium multiple (bull case ${MULT.pe.bull}x).`,
      'The sector re-rates: our multiple moves with the peers\' de-rating; a 10-point recovery in the sector factor adds ~₹250 to the target.',
      'Encora synergies arrive early (US$20 m planned) and margins beat the 20.5-21% EBITDA guide.',
      'The seller block is placed with long-only funds at a small discount and the board is rebuilt quickly.',
    ] },
    { h: 'How we would act' },
    { p: `On the house rule (BUY at +15% or more to the target, SELL below −5%), Coforge is a **${rating}** at ₹${n0(price)} against our {{dcf.tp|inr}} target. It would be a BUY below ~₹${n0(buyBelow)} and stays a SELL above ~₹${n0(sellAbove)}. The rating sits close to the HOLD line: our target is within ~1% of the −5% boundary, so a small change in EPS or the sector factor moves it. We would revisit after Q2FY27 (organic growth and Encora's first full quarter) and once the seller block and the board are resolved.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Glossary', title: 'Terms used in this report',
  blocks: [
    { exhibit: { type: 'table', title: 'Glossary', head: ['Term', 'Meaning'], wide: [1], rows: [
      ['CC (constant currency)', 'Growth with exchange rates held at the prior period\'s levels.'],
      ['Executable order book', 'Revenue Coforge expects to bill in the next 12 months from contracts already signed.'],
      ['TCV', 'Total contract value of deals signed in a period, over their whole life.'],
      ['EBITDA / EBIT (company basis)', 'Coforge\'s operating profit before / after depreciation and amortisation, before FX gains and losses.'],
      ['Screener basis', 'Operating profit after FX (hedge results included); exceptional items in other income.'],
      ['PPA amortisation', 'Write-off of acquired customer relationships (Encora US$480 m over 12 years): a non-cash charge below EBITDA.'],
      ['Sep-28E EPS', 'Half FY28E plus half FY29E: the earnings the market will look at in September 2027, our target date.'],
      ['Sector factor', 'The median move of the eight IT-services peers\' trailing P/E at the as-of close vs their own five-year median (PLAYBOOK 7c).'],
      ['EPS before one-offs', 'Reported EPS excluding exceptional items, the FY26 deferred-tax release on the Cigniti merger and discontinued operations.'],
      ['Lock-up', 'Period during which the Encora sellers could not sell the shares they received (50% free after six months, all after 12).'],
      ['NRC', 'Nomination and Remuneration Committee of the board: appoints directors and sets pay; runs the board evaluation.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY22': '+38%: USD growth plus the SLK Global (BPM) acquisition.',
  'sales@FY25': '+34%: Cigniti consolidated from the Sep-2024 quarter; USD revenue US$1,445 m (+29%).',
  'ebitdaMargin@FY25': '14.0%, the low point: Cigniti integration, ESOPs (Rs174 cr), hedge losses inside the Screener basis.',
  'sales@FY26': '+36%: USD +29.2% (Sabre ramp, full-year Cigniti, Rythmos/TMLabs); rupee 87.7 vs 86.6. AdvantageGo restated as discontinued.',
  'ebitdaMargin@FY26': '17.9% on the Screener basis (FX loss Rs110 cr inside); company EBITDA 18.6%, EBIT 14.4%.',
  'otherIncome@FY26': '-Rs83 cr = finance and other income Rs73 cr less exceptional items Rs156 cr (Rs226 cr costs net of the Rs70 cr discontinued gain).',
  'pat@FY26': 'Rs1,556 cr attributable incl. a Rs181 cr deferred-tax release and the Rs70 cr discontinued gain; Rs1,473 cr before one-offs.',
  'eps@FY26': 'Pro forma: Rs1,556 cr / 44.25 cr post-Encora shares = Rs35.2. Reported Rs46.44 on ~33.5 cr shares; Rs43.9 before one-offs.',
  'sales@FY27E': '+52%: Encora from 1-May-2026 (US$563 m for 11 months) plus 11.5% organic growth; rupee 94.25.',
  'dep@FY27E': 'Includes ~Rs350 cr of Encora customer-relationship amortisation (US$480 m over 12 years).',
  'pat@FY27E': 'Before the Q1 exceptional of Rs55 cr (Encora deal costs); interest on the US$550 m loan ~Rs215 cr.',
  'eps@FY27E': 'On 44.25 cr shares; growth is against the pro forma FY26 EPS (+37% against Rs43.9 before one-offs).',
  'otherIncome@Q1FY27': '-Rs28 cr = finance income Rs25 cr less the Rs55 cr exceptional item; FX (-Rs65 cr) sits in operating profit.',
  'sales@Q1FY27': 'Includes two months of Encora (US$100.7 m); organic +1.1% QoQ CC.',
  'pat@Q4FY26': 'Rs666 cr incl. the Rs181 cr deferred-tax release on the Cigniti merger (tax was a credit).',
};
Object.keys(statementNotes).forEach(k => (statementNotes[k] = rup(statementNotes[k])));

module.exports = { risks, glossary, statementNotes };

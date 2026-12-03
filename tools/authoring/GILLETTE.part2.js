// Gillette India report, part 2: what the company does, history and corporate actions (with the financial-year change),
// the industry, and the tailwind test.
const X = require('./GILLETTE.ctx');
const { C, D, F, SA, FY26, n0, n1, COMP, SHARES, Q1 } = X;
const PR = C.profile, IND = D.industry, CP = D.competition, S26 = SA.find(a => a.fy === 'FY26'), S25 = SA.find(a => a.fy === 'FY25'), NM = C.fy25NineMonths;
const rup = s => String(s ?? '').replace(/Rs ?(?=[0-9])/g, '₹');

const business = {
  id: 'business', nav: 'What Gillette India does', kicker: 'The business', title: 'What Gillette India does: razors and blades (82% of sales) and Oral-B toothbrushes (18%), made and sold inside P&G\'s India system',
  blocks: [
    { p: `Gillette India makes and sells shaving products and toothbrushes. **Grooming** (₹${n0(FY26.revenue * PR.groomingPctOfTurnover / 100)} cr in FY26, ${n1(PR.groomingPctOfTurnover)}% of turnover) runs from Gillette Guard, a low-priced razor built for India with about ${PR.guardUsersMn} million users, through the new Guard 3-in-1, Mach3 and Fusion system razors and Gillette Labs, to Venus razors for women, shaving foams and gels, and, since April 2026, Gillette trimmers. **Oral Care** (₹${n0(FY26.revenue * PR.oralPctOfTurnover / 100)} cr, ${n1(PR.oralPctOfTurnover)}%) is Oral-B manual and electric toothbrushes; Gillette India sells no toothpaste. India is ${n1(FY26.india / FY26.revenue * 100)}% of revenue; exports to ${PR.exportCountries} countries are ~${PR.exportPctOfTurnover}%. Blades and razors are made at Bhiwadi (Rajasthan) and Baddi (Himachal Pradesh) and by third-party manufacturers; about ${PR.madeInIndiaPct}% of what it sells is made in India and the rest is imported from P&G group companies (₹${n0(C.parent.rows.at(-1).purchaseGoods)} cr in FY26). The company has only ${PR.employeesPermanent} permanent employees (${PR.staff} staff, ${PR.workersPermanent} workers) and ${PR.contractWorkers} contract workers, because sales, distribution, finance, HR and planning are shared with P&G's other Indian companies and much of the back office is bought from P&G abroad. Procter & Gamble owns 75% through two holding companies.` },
    { pair: [
      { type: 'hbar', title: 'FY26 revenue: Grooming 82%, Oral Care 18%', unit: '₹ crore, FY26', x: ['Grooming', 'Oral Care'], series: [{ name: 'Revenue', values: [Math.round(S26.grooming), Math.round(S26.oral)], fmt: 'num' }], labels: 'all', highlight: 'Grooming', source: 'AR FY26 note 28' },
      { type: 'hbar', title: `Segment margin: Grooming ${S26.groomingMarginPct}%, Oral Care ${S26.oralMarginPct}% (FY26)`, unit: 'Segment profit ÷ segment revenue (%); FY25 = comparable 12 months', x: ['Grooming FY25', 'Grooming FY26', 'Oral Care FY25', 'Oral Care FY26'], series: [{ name: 'Margin', values: [S25.groomingMarginPct, S26.groomingMarginPct, S25.oralMarginPct, S26.oralMarginPct], fmt: 'pct' }], labels: 'all', source: 'AR FY26 note 28; quarterly results; GAM Research' },
    ] },
    { callout: '**So what:** this is a brand-and-distribution franchise with a thin corporate shell. The products, the technology, the advertising playbook, the sales force and the back office are P&G\'s; the listed company owns two plants, the India rights and the cash flow. That makes it very profitable and very dependent.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: 40 years in India, no acquisitions; the events that matter are the financial-year change, the special dividends and the margin step-up',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event'], wide: [1], rows: C.history.map(([w, e]) => [w, rup(e)]), source: rup(C.historySrc) } },
    { h: 'The financial-year change, and how this report handles it' },
    { p: `On 23-Jan-2025 the board changed the financial year from July-June to April-March, in line with most Indian companies. The switch produced one short year: FY2024-25 ran for nine months, from 1-Jul-2024 to 31-Mar-2025. Nothing was lost or double-counted in the accounts, but year-on-year comparisons broke. The company's reported growth for FY2025-26 against the nine months is +39% for revenue and +57% for EPS; against the same twelve months a year earlier it is +${n1(S26.revenueGrowthPct)}% and +${n1(S26.epsGrowthPct)}%.` },
    { exhibit: { type: 'table', title: 'One period, three ways of measuring it (₹ crore)', head: ['', 'Year to Jun-2024 (reported)', 'Nine months to Mar-2025 (reported FY2024-25)', '12 months to Mar-2025 (comparable FY25)', 'FY26 (reported)'], rows: [
      ['Months', '12 (Jul-23 to Jun-24)', '9 (Jul-24 to Mar-25)', '12 (Apr-24 to Mar-25)', '12 (Apr-25 to Mar-26)'],
      ['Revenue', n0(C.jun24.revenue), n0(NM.revenue), n0(C.fy25.revenue), n0(FY26.revenue)],
      ['Profit before tax', n0(C.jun24.pbt), n0(NM.pbt), n0(C.fy25.pbt), n0(FY26.pbt)],
      ['Net profit', n0(C.jun24.pat), n0(NM.pat), n0(C.fy25.pat), n0(FY26.pat)],
      ['EPS (₹)', n1(C.jun24.eps), n1(NM.eps), n1(C.fy25.eps), n1(FY26.eps)],
      ['Dividend per share (₹)', '130', '112', 'n.a.', '240'],
    ], source: 'AR FY2023-24, FY2024-25, FY26; Jun-2024 quarter results (29-Aug-2024). The comparable FY25 = the Jun-2024 quarter + the audited nine months' } },
    { bullets: [
      '**Model and exhibits:** FY25 is the comparable 12 months (April 2024 to March 2025), built as the sum of four reported quarters. The April-June 2024 quarter therefore sits in both the June-2024 year and FY25. Cash flow for FY25 stays the reported nine months, because no cash-flow statement exists for April-June 2024 alone.',
      '**History and growth rates:** shown on April-March years rebuilt from quarterly results back to FY21, so every growth rate compares twelve months with twelve months.',
      '**Valuation history:** each past date is matched to the next full reporting year investors were looking at on that date: July-June years before 23-Jan-2025, April-March years after (see Valuation). The alternative, April-March years throughout, gives almost the same multiple.',
      '**Dividends** are shown as declared for each reporting period (₹112 belongs to the nine-month year).',
    ] },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'The industry: shaving is growing ~12% by value on up-trading, not on more shaves; toothbrushes are Colgate\'s market',
  blocks: [
    { p: `Gillette India publishes no market sizes or shares, and we found no reliable public figure, so this section rests on what management says (16-Jun-2026 call, 31-Aug-2026 AGM). Male grooming is growing about ${IND.maleGroomingCategoryGrowthPct}% a year by value; retail offtake grew ${IND.offtakeP6mPct}% in the last six months and ${IND.offtakeP12mPct}% in the last twelve. Growth comes from men moving up the ladder (double-edge blade → Guard → three-blade → five-blade), not from more shaving: "the younger consumer is shifting between a clean-shaven look, a trimmed stubble, or a beard." That is why trimmers (growing in the early double digits) matter, and why Gillette entered them in April 2026. Women's hair removal is the fastest-growing piece: Venus is a double-digit share of Grooming and growing 20%+, competing with salons, wax and creams as much as with other razors. In toothbrushes, manual brushes grow in high single digits and electric and battery brushes much faster from a tiny base (Oral-B's power business doubled in three years). Inputs are plastic and steel: the CFO said crude and resins were both up ~50% after the West Asia conflict, with supply "significantly challenged".` },
    { exhibit: { type: 'table', title: 'The competition', head: ['Player', 'Position'], wide: [1], rows: CP.players.map(r => r.map(rup)), source: rup(CP.src) } },
    { pair: [
      { type: 'hbar', title: 'What is growing, according to management (Jun-2026)', unit: 'Growth rate (%, value); midpoints where a range was given', x: ['Venus (women)', 'Premium razors', 'Male grooming category', 'Trimmers category', 'Gillette Guard', 'Manual toothbrushes'], series: [{ name: 'Growth', values: [20, 13, 12, 11, 10, 8], fmt: 'pct0' }], labels: 'all', source: 'Analyst call 16-Jun-2026 (20%+, early teens, ~12%, early double digit, double digit, high single digit)' },
      { type: 'column', title: 'Gillette India\'s own growth, comparable April-March years', unit: 'Revenue growth YoY (%)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Revenue growth', values: [...[2022, 2023, 2024, 2025, 2026].map(y => Math.round((COMP[y].revenue / COMP[y - 1].revenue - 1) * 1000) / 10), Q1.revenueYoY], fmt: 'pct' }], labels: 'all', highlight: 'Q1FY27', source: 'Quarterly results (12-month years rebuilt by GAM)' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: premiumisation reaches Gillette in full; the category\'s growth rate does not',
  blocks: [
    { verdicts: [
      ['Up-trading in razors', 'Yes', 'Premium razors growing in the early teens; Guard 3-in-1 sold ~1 million razors and reached 6 lakh stores in its launch month; gross margin up 5pp in two years', 'Gillette owns every rung of the ladder, so every step up stays in-house'],
      ['Category growth of ~12%', 'Partly', `Gillette grew +${n1(S26.revenueGrowthPct)}% in FY26 and +${Q1.revenueYoY}% in Q1FY27 on a comparable basis: at or below the category rate it quotes, despite claiming share gains`, 'Exports and the end of Bangladesh distribution explain part of FY26; the rest is unexplained'],
      ['Women\'s grooming', 'Yes', 'Venus growing 20%+ and already a double-digit share of Grooming', 'From a small base; competes with salons and creams'],
      ['Electric toothbrushes', 'Partly', 'Oral-B power doubled in three years; Oral Care +12% in FY26 and +19% in Q1FY27', 'Oral Care is 18% of sales and earns a 20% margin vs 30% in Grooming; it fell 5% in FY25'],
      ['Beards and trimmers', 'No', 'Trimmers grow in the early double digits; Gillette launched only in Apr-2026: "our journey in the trimmer segment has just started"', 'A trimmer sale replaces years of cartridges; this is a headwind Gillette is late to hedge'],
      ['E-commerce and quick commerce', 'Yes', 'Guard 3-in-1 ranked #12 on Amazon and "Bestseller" on a quick-commerce app in its first weeks', 'D2C rivals are strongest in the same channels'],
    ], head: ['Tailwind', 'Reaches Gillette?', 'Evidence', 'Catch'], title: 'Does each sector tailwind reach Gillette India?', source: 'Analyst call 16-Jun-2026; AGM 31-Aug-2026; quarterly results; GAM Research' },
    { callout: `**Verdict:** the profit tailwind (mix) reaches Gillette more than the volume tailwind does. That fits the numbers: revenue +${n1(X.compCagr('revenue', 2021, 2026))}% a year over five years, EBITDA +${n1(X.compCagr('ebitda', 2021, 2026))}%. Our forecast of +{{F.salesGrowth.0|pct}} revenue growth in FY27E assumes Gillette keeps pace with, but does not beat, the category it leads.` },
  ],
};

module.exports = { business, history, industry, tailwind, _u: { SHARES, F } };

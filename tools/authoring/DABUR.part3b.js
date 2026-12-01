// Dabur report, part 3b: international business, the US hair-relaxer litigation, and the competitive-advantage scorecard.
const X = require('./DABUR.ctx');
const { C, D, SQ, n0, n1, rup, YRS, intl, intl26, BL } = X;
const Q = C.q1fy27, R = Q.regions, LT = C.litigation, AQ = C.acquisitions;

const international = {
  id: 'international', nav: 'International', kicker: 'International', title: 'International: 27% of sales across the Middle East, Africa, Turkey, South Asia and the US; strong local brands, weak currencies and a war',
  blocks: [
    { p: `International revenue was ₹${n0(intl26)} cr in FY26 (27% of the group): Middle East 27% of it, Africa 23% (Egypt 11%, Nigeria, sub-Saharan Africa), Asia 19% (Nepal, Bangladesh, Sri Lanka), Europe 16% (Hobi in Turkey, the UK) and the Americas 15% (Namaste and the US ethnic business). Dabur Amla and Vatika are #1 in hair oils and hair creams in the UAE, Saudi Arabia and Egypt. Growth in constant currency was 17.2% in FY25 and 6.2% in FY26, slowing through the year as the Middle East war began: international grew just 2.5% in rupees in Q4FY26, then 15.5% in Q1FY27, but only 7.2% in constant currency, with MENA −5.4%. The rupee's weakness (₹95.6/US$ in late July) flatters reported growth; Turkey and Egypt run high inflation and devaluation, which is why the Hobi goodwill was impaired in FY22 and Turkish and Iranian subsidiaries move in and out of hyperinflation accounting.` },
    { pair: [
      { type: 'hbar', title: 'Q1FY27 by region: INR growth vs constant currency', unit: 'Growth YoY (%)', x: ['Bangladesh', 'Turkey', 'Egypt', 'Sub-Saharan Africa', 'UK', 'Namaste (US)', 'MENA'], series: [{ name: 'INR', values: [R.bangladeshPct, R.turkeyPct, R.egyptPct, R.ssaPct, R.ukPct, R.namastePct, R.menaPct], fmt: 'pct' }, { name: 'Constant currency', values: [R.bangladeshCcPct, R.turkeyCcPct, R.egyptCcPct, R.ssaCcPct, R.ukCcPct, R.namasteCcPct, R.menaCcPct], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 deck (29-Jul-2026)' },
      { type: 'column', title: `International revenue: ₹${n0(intl26)} cr (FY26) → ₹${n0(intl[2])} cr (FY29E)`, unit: 'International revenue (₹ crore); FY27-29E = GAM build', x: ['FY26', ...YRS], series: [{ name: 'International', values: [intl26, ...intl].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Quarterly decks; GAM' },
    ] },
    { callout: `**Our view:** international is a good business run in difficult places. We model +${BL.growth.intlCcb[0]}% in rupees for FY27E (~7% constant currency plus ~5% from the rupee) and +${BL.growth.intlCcb[1]}% after. The risks are one-directional in a bad year: a longer war in the Gulf, another devaluation in Egypt or Turkey, or a US verdict on hair relaxers. Overseas cash also stays overseas (India pays out 100% of its profit; international keeps its cash), so part of the ₹9,400 cr treasury is not freely distributable.` },
  ],
};

const litigation = {
  id: 'litigation', nav: 'US hair-relaxer suits', kicker: 'Litigation', title: 'The US hair-relaxer suits: Namaste is still a defendant, nothing is provided, and the industry\'s first trials are approaching',
  blocks: [
    { p: `${rup(LT.what)} ${rup(LT.dismissal)}` },
    { p: `${rup(LT.status)} ${rup(LT.goodwill)}` },
    { exhibit: { type: 'table', title: 'What we know and what we do not', head: ['Item', 'Status to 30-Sep-2026', 'Source'], wide: [1], rows: [
      ['Defendants in the Dabur group', 'Namaste Laboratories LLC only (Dabur International and Dermoviva dismissed in Nov-2023 for lack of jurisdiction)', 'Business Today (16-Nov-2023)'],
      ['Number of suits naming Namaste', '~5,400 MDL cases named the three units in Oct-2023; no later count disclosed', 'PTI (18-Oct-2023); AR FY26 note 67'],
      ['Size of the product at issue', 'Namaste\'s relaxer sales were below 1% of consolidated turnover (Nov-2023)', 'Business Today (16-Nov-2023)'],
      ['Provision / contingent liability', 'None; "possible financial impact, if any, is not readily ascertainable"', 'AR FY26 note 67'],
      ['MDL size and stage', '12,129 pending actions (2-Sep-2026); 10 bellwether cases picked in Apr-2026, narrowed to five on 1-Sep-2026; no settlements by 30-Sep-2026', 'MDL tracker (Motley Rice)'],
      ['Insurance, defence costs, cases in Canada and state courts', 'Not disclosed', 'Gap'],
      ['Namaste goodwill', '₹173.39 cr; impairment test at a 4-5% discount rate', 'AR FY26 note 7D'],
    ], source: 'Company filings and press; MDL 3060 docket summaries' } },
    { callout: `**Our view:** the litigation is a tail risk, not a base-case cost. Namaste is a small part of a crowded defendant list (L'Oreal, Revlon, Strength of Nature and others) and its relaxer sales are tiny, so a proportionate share of any industry settlement should be manageable against ₹8,100 cr of net treasury. But Dabur has given investors almost no numbers since 2023, the goodwill test uses an implausibly low discount rate, and the first bellwether trials will set the tone for settlements. We make no provision and do not adjust the valuation; we would revisit if a bellwether case names Namaste or if Dabur discloses a settlement range. For scale: every ₹500 cr of after-tax cost is ~₹2.8 a share (~0.7% of the market value).` },
  ],
  _aq: AQ,
};

const SCORE = [
  ['Brand strength', 'Strong', '#1 in value-added hair oils (~20% volume share), Chyawanprash, honey, juices; present in 8 of 10 households; Ayurveda credentials built over 140 years'],
  ['Distribution reach', 'Strong', '~8.5 mn outlets, 1.52 mn direct, 1.33 lakh villages, 2.91 lakh chemists; rural over-indexed'],
  ['Pricing power', 'Moderate', 'Took ~4% price in Q1FY27 and held the margin; but nectars, glucose and mass hair oils face low-price competition and LUP price points'],
  ['Cost and buying scale', 'Moderate', '48% gross margin, ₹87 cr of Samriddhi savings; smaller than HUL or Colgate in shared inputs'],
  ['Product differentiation', 'Moderate', 'Ayurvedic formulations and herbal positioning; easy for Patanjali, D2C brands and private labels to imitate'],
  ['Switching costs', 'None', 'Consumers switch freely; retailers stock what sells'],
];
const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real brand-and-reach moat in Ayurveda, but it has protected margins far better than it has produced growth',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Rating', 'Evidence'], wide: [2], rows: SCORE, source: 'AGM deck (6-Aug-2026); AR FY26; calls' } },
    { callout: `**Honest verdict:** Dabur has a moat: trusted Ayurvedic brands with leadership positions and rural reach few can match. It earns well above its cost of capital (ROE ~17%, ROCE ~20% on Screener despite ₹9,400 cr of low-yield treasury and acquired goodwill). But the moat is narrow in growth terms: revenue grew ~6.6% a year and EPS ~2.2% a year over FY21-26, a seasonal fifth of the portfolio depends on the weather, and new competitors (D2C, quick-commerce private labels, Patanjali) keep entering. ${rup(D.moat.limits)}.` },
  ],
};

module.exports = { international, litigation, moat, _sq: SQ, _n1: n1 };

// Grasim report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./GRASIM.ctx');
const { n0, n1, price, rating, buyBelow, sellAbove, ruleText, LISTED, MULT, VAL, impliedDisc, medTp, shares } = X;
const ut = LISTED[0];

const risks = {
  id: 'risks', nav: 'Risks & verdict', kicker: 'Verdict', title: `The honest summary: you buy UltraTech at a discount plus a paints option; ${rating}`,
  blocks: [
    { exhibit: { type: 'table', title: 'What could go wrong', head: ['Risk', 'What it would do', 'Likelihood'], wide: [0, 1], rows: [
      ['UltraTech or ABCL share prices fall', `A 10% fall in UltraTech takes ~₹${n0(ut.mv * 0.1 * (1 - X.dB) / shares)} off our value; we mark stakes at the 30-Sep price and do not forecast them.`, 'Market risk'],
      ['The discount widens', `At 40% of look-through value our value is ~₹${n0(X.atHold(0.4))}; the widest in five years (${n1(Math.max(...VAL.DH.map(r => r.disc)))}%, Jun-2023) gives ~₹${n0(X.atHold(Math.max(...VAL.DH.map(r => r.disc)) / 100))}.`, 'Medium: it has narrowed since 2024'],
      ['Paints does not reach profit', `At 1x sales (≈ capital put in) paints is worth ~₹${n0((VAL.OPUS_X.base - 1) * VAL.sepPaints / shares)} a share less; more losses add to it.`, 'Medium'],
      ['Fibre or caustic cycle turns', `FY23-type fibre margin (6.8%) and FY24-type chemicals margin (12.8%) cut Sep-28E EBITDA by ~₹1,200 cr (~₹${n0(1200 * MULT.base / shares)} a share).`, 'Medium: Chinese capacity'],
      ['More group capital calls', 'ABCL (₹2,880 cr in Jun-2026), renewables (Solenergi), paints: cash that could otherwise reach shareholders.', 'Medium'],
      ['Related-party royalty grows', 'The 0.25% royalty is small (₹100-180 cr a year); a higher rate would signal more value moving to the promoter.', 'Low'],
    ], source: 'GAM Research' } },
    { verdicts: [
      ['What you buy', 'UltraTech and ABCL at a discount, a fibre and chemicals business near a good point in its cycle, and Birla Opus, a fast-growing but loss-making #3 paints brand.', ''],
      ['What you pay', `₹${n0(price)}: ${n1(impliedDisc)}% below the parts on our conventions (stakes at market, standalone at ${MULT.base}x trailing EBITDA, paints at ${VAL.OPUS_X.base}x sales), close to Grasim's own ${n1(VAL.DMED)}% five-year median.`, ''],
      ['Triggers', 'Paints losses shrinking each quarter; Pivot break-even by FY27 exit; a larger UltraTech payout; any simplification of the structure.', ''],
      ['How we would act', `Rule (${ruleText}): BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}. The target assumes the discount stays near its recent ${X.HD.base}%; it does not rely on the discount closing.`, ''],
    ], head: ['', 'Verdict', ''], title: 'Summary', source: 'GAM Research' },
    { callout: `**Bottom line:** {{dcf.tp|inr}} ({{dcf.upside|chg}}) and a ${rating}, below the street median (₹${n0(medTp)}). The parts are worth more than the price, but Grasim has always traded at a discount to them (${n1(VAL.DMED)}% median since 2021) and nothing in its cash flows to shareholders suggests that will change. The stock is a cheaper way to own UltraTech, with fibre and paints attached; the return depends on UltraTech, the fibre cycle and paints reaching profit, not on the discount closing.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], wide: [1], rows: [
      ['Standalone', 'Grasim the company alone: its own plants and businesses, with subsidiaries held as investments.'],
      ['Consolidated', 'Grasim plus UltraTech, ABCL and other subsidiaries, line by line, with minorities deducted from profit.'],
      ['SOTP (sum of the parts)', 'Valuing each business or stake separately and adding them up, less debt.'],
      ['Holding-company discount', 'The amount by which the market values a holding company below the market value of the stakes it owns.'],
      ['VSF / CSF / CFY', 'Viscose (cellulosic) staple fibre, made from wood pulp and spun with cotton or alone; cellulosic fashion yarn (filament).'],
      ['Lyocell', 'A cellulosic fibre made with a solvent process; higher-priced than VSF.'],
      ['Chlor-alkali / ECU', 'Electrolysis of salt gives caustic soda and chlorine together; the electrochemical unit (ECU) is one tonne of caustic plus its chlorine, priced together.'],
      ['ECH / CPVC', 'Epichlorohydrin (an epoxy raw material) and chlorinated PVC (pipes): chlorine-consuming products.'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation; here on Screener\'s basis, before other income.'],
      ['EV/EBITDA', 'Enterprise value (market value + debt − cash) divided by EBITDA.'],
      ['EV/sales', 'Enterprise value divided by revenue: used for businesses not yet earning a profit.'],
      ['Sep-28E', 'Twelve months to Sep-2028: half of FY28E plus half of FY29E.'],
      ['PV', 'Present value: future amounts discounted at the cost of capital.'],
      ['Royalty', 'A fee for using the Aditya Birla brand, paid to a promoter company.'],
      ['B2B', 'Business-to-business: selling to companies and contractors, not consumers.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY18': '+53%: Aditya Birla Nuvo merged in (Jul-2017), adding linen, insulators and other businesses.',
  'sales@FY21': '−23%: Covid shutdowns in fibre.',
  'sales@FY22': '+68%: fibre and caustic prices recovered sharply.',
  'ebitda@FY24': 'Paints launch costs (Feb-2024) and weak caustic prices.',
  'ebitda@FY25': 'First full year of Birla Opus losses; fibre margin 9.6%.',
  'sales@FY26': '+30%: B2B trading (~₹8,000 cr) and paints (~₹4,800 cr).',
  'otherIncome@FY19': 'Negative: Screener nets exceptional items into other income (a large exceptional charge in FY19).',
  'otherIncome@FY27E': 'UltraTech FY26 dividend of ₹240 a share (₹3,968 cr) received Aug-2026.',
  'pat@FY27E': 'Dividend-driven: ~₹3,000 cr after tax of the profit is the UltraTech dividend.',
  'pat@FY28E': 'Lower UltraTech dividend (~₹117 a share on our UltraTech model).',
  'capex@FY24': 'Paints plants (six, 1,332 MLPA).',
};

module.exports = { risks, glossary, statementNotes };

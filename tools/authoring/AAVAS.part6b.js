// Aavas Financiers report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./AAVAS.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, AS, n0, n1, n2, pc, price, pbMult, bvSep28, fwdPbNow, trailPb, OWN, SENS, rating, buyBelow, sellAbove, mv, Q1, offer } = X;
const bp5 = F.avgAum[1] * 0.0005 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100;
const post = SENS.find(r => /rating watch/.test(r.label));

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a quality lender in a bad patch, priced as if the patch were permanent',
  blocks: [
    { callout: `**What you are buying:** one of the best credit records in Indian lending (gross NPA ${Q1.gnpa}%, credit cost 10-45bp of assets every year since FY21), an ROA of ~3.2%, 44.7% capital adequacy, no dividend leakage, and a new CEO whose first quarter showed disbursement +41% and PAT +23%. Book value compounds at ~15% a year.` },
    { callout: `**What you are paying:** ${n2(trailPb)}x trailing book and ${n2(fwdPbNow)}x our FY28E book, half the stock's ${OWN.FROM.med}x five-year median and ~31% below the ₹${n2(offer)} CVC paid in its 2025 open offer. The rule (${pbMult}x Sep-28E book) gives {{dcf.tp|inr}} ({{dcf.upside|chg}}), a ${rating}. Our intrinsic checks are close to the price (justified P/B ₹${n0(mv('jpb').value)}, residual income ₹${n0(mv('ri').value)}), because a 14-15% ROE only modestly beats a ${n1(V.ke)}% cost of equity. On the post-watch multiple the value is ~₹${n0(post.tp)} (${pc(post.up)}).` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Ratings come off watch at AA (or the Positive outlook returns)', 'Medium', 'ICRA and CARE releases'],
      ['A permanent CFO and CRO; no further senior exits', 'Medium-High', 'Exchange filings'],
      ['Q1 momentum holds: disbursement +20%+ in Q2-Q4 with spread ≥4.9%', 'Medium', 'Q2FY27 results (due by mid-November 2026)'],
      ['CVC returns surplus capital (dividend or buyback)', 'Low-Medium', 'Board decisions; would lift ROE directly'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Further NHB/RBI action from the refinance audit, or findings that point to wider process failures', 'Low-Medium', 'Rating downgrade, higher funding cost, multiple stuck near 1.4x forward book'],
      ['More senior departures or a slow rebuild of the team', 'Medium', 'Growth back to ~15%; our bear case {{scen.bear.tp|inr}}'],
      ['Spread compression beyond "a tad below 5%" as competition and the home-loan push bite', 'Medium', `Each 5bp of margin ≈ ${n1(bp5)}% of FY28E profit`],
      ['Rural stress (weak monsoon, West Asia/fuel shock) hits self-employed borrowers; Rajasthan 25% of AUM', 'Low-Medium', 'Credit cost to 35-40bp (bear case +15bp)'],
      ['CVC exits at a low price or in blocks', 'Low-Medium (not before a turnaround, in our view)', 'Overhang on the price'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The value we would underwrite today is ~₹${n0(post.tp)}** (post-watch ${post.mult}x Sep-28E book): still above the BUY threshold. The rule's target needs the ratings off watch, a complete team and two more quarters like Q1FY27.`,
      `**On the rule's target we would buy below ~₹${n0(buyBelow)} and turn sellers above ~₹${n0(sellAbove)}.** Biggest swing factor: the multiple (0.1x ≈ ₹${n0(0.1 * bvSep28)} a share).`,
      '**Portfolio fit:** a quality-at-a-discount idea for investors who can wait two to four quarters for the governance overhang to clear; not for those who need the regulatory file closed first.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Gross NPA, Jun-2026', v: `${Q1.gnpa}%`, d: 'credit cost <25bp guided' },
      { k: 'ROE, FY27E', v: '{{F.roe.0|pct}}', d: `cost of equity ${n1(V.ke)}%` },
      { k: 'Price ÷ FY28E book', v: `${n2(fwdPbNow)}x`, d: `five-year median ${OWN.FROM.med}x (forward)` },
      { k: 'vs CVC offer price', v: pc((price / offer - 1) * 100), d: `₹${n2(offer)} (Feb-Mar 2025)` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['HFC', 'Housing-finance company: a non-bank lender specialising in property loans, regulated by the RBI and supervised by the National Housing Bank (NHB).'],
      ['NHB refinance', 'Long-term loans from the National Housing Bank to HFCs against eligible home loans (often affordable or priority-sector loans), at below-market rates.'],
      ['AUM', 'Assets under management: all loans Aavas manages, including those sold to banks (direct assignment, co-lending) that it still services.'],
      ['Direct assignment / co-lending', 'Selling a pool of loans (or a share of each new loan) to a bank while keeping the servicing and part of the interest.'],
      ['HL / NHL, LAP, MSME', 'Home loans; non-home loans: loans against property and loans to small businesses, secured on property.'],
      ['EWS / LIG', 'Economically weaker section / lower-income group: the government\'s income bands for affordable housing.'],
      ['Spread, NIM', 'Loan yield minus cost of borrowing; net interest margin (company: net total income ÷ average total assets; our model: NII or NTI ÷ average AUM).'],
      ['PLR', 'Prime lending rate: Aavas\'s reference rate for floating-rate loans.'],
      ['1+ DPD', 'Loans one or more days past due, an early-warning measure.'],
      ['Stage 1 / 2 / 3, ECL', 'Ind AS 109 buckets: performing, 30-90 days overdue, non-performing. ECL = expected credit loss provisions.'],
      ['GNPA / NNPA', 'Gross / net non-performing assets (Stage 3) as % of loans.'],
      ['CRAR', 'Capital ÷ risk-weighted assets (minimum 15% for HFCs).'],
      ['Rating watch with developing implications', 'A rating agency\'s flag that the rating may move either way once an uncertain event is resolved.'],
      ['Open offer', 'Under SEBI\'s takeover rules, an acquirer of 25%+ (or control) must offer to buy at least 26% more from public shareholders at a regulated minimum price.'],
      ['ROA, ROE', 'Profit ÷ average assets; profit ÷ average shareholders\' equity.'],
      ['P/B, justified P/B', 'Price ÷ book value per share. Justified P/B = (ROE − g) ÷ (cost of equity − g).'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book value (or EPS) the market will look at in September 2027.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'aum@FY22': '+20%: post-Covid recovery.', 'aum@FY23': '+25%: peak growth year.', 'aum@FY24': '+22%.', 'aum@FY25': '+18%: growth slows.',
  'aum@FY26': '+15%: plan missed; 38 branches added (incl. Tamil Nadu).', 'aum@FY27E': 'GAM: +17.5%, middle of 17-18% guidance.',
  'provisions@FY21': 'Covid: 0.45% of assets, the worst year on record.', 'provisions@FY23': 'Record low: 0.10% of assets.', 'provisions@FY26': '0.17% of assets; stronger Stage 3 cover.',
  'provisions@FY27E': 'GAM: ~21bp of AUM (~27bp of loans), near the <25bp guidance.',
  'nii@FY24': 'Funding costs rose faster than loan yields.', 'nii@FY26': '+17%: cost of borrowing −62bp after the repo cuts.',
  'opex@FY22': '+38%: branches and IT transformation.', 'opex@FY23': '+31%: IT transformation and staff.', 'opex@FY26': '+21%: ESOP/PSOP cost ₹34 cr after the CVC deal; 38 new branches.',
  'pat@FY21': '+16%: Covid year, credit cost 0.45%.', 'pat@FY26': '+14%: growth miss offset by a wider spread.', 'pat@FY27E': 'GAM: +15%.',
  'nim@FY26': 'Spread +31bp to 5.2% (company).', 'nim@FY27E': 'GAM: PLR cuts (25bp since Mar-2026) and home-loan push.',
  'roe@FY23': 'Peak 14.2% (company).', 'roe@FY26': '13.9% (company).',
  'pat@Q1FY26': 'Weak quarter: one-time change in disbursement recognition.', 'pat@Q1FY27': '+23%: disbursement +41%, cost-to-income −254bp.',
  'pat@Q4FY26': '+18%: heavy Q4 assignment gains.', 'expenses@Q4FY26': 'Opex peak (₹201 cr incl. ESOP cost).',
  'sales@Q1FY27': 'Yield after the Jun-2026 PLR cut; assignment income lower than Q4.',
};

module.exports = { risks, glossary, statementNotes };

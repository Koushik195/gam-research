// Axis Bank report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./AXISBANK.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, AS, n0, n1, n2, x2, pc1, price, bvSep28, fwdPbNow, corePbNow, CORE21, SET, core, subsTgtPs, rating, buyBelow, sellAbove, mv, Q1, tpOf, sensRows, tpMed } = X;
const cc10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100;
const noFactor = sensRows.find(s => /No sector factor/.test(s.k));

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a sound bank with valuable subsidiaries, but margins are falling and large banks have de-rated',
  blocks: [
    { callout: `**What you are buying:** India's third-largest private bank, with ₹${n1(Q1.advances / 100000)} lakh cr of loans, ₹${n1(Q1.deposits / 100000)} lakh cr of deposits, net NPAs of ~0.4% and a ${n1(X.C.q1fy27.roe || Q1.roe)}% standalone ROE in Q1FY27, plus subsidiaries we value at ₹${n0(subsTgtPs)} a share after a 20% discount. Margins fell to ${Q1.nim}% in Q1FY27 (−34bp YoY) after repo cuts and a shift to corporate loans; management says Q1 was the bottom and still targets 3.8%. We forecast standalone EPS growth of ~18% a year to FY29E as credit cost falls back from FY26's ${n2(X.fin.creditCost[X.fi('FY26')])}% and margins recover, with ROE at ~13-14%.` },
    { callout: `**What you are paying:** ${n2(fwdPbNow)}x our FY28E standalone book as traded, or ${n2(corePbNow)}x for the bank alone after the subsidiaries, against a ${x2(CORE21.med)}x core median since Apr-2021. The four other large banks trade ${pc1(SET.move).replace(/^[−+]/, "")} below their own medians; applying that to Axis gives ${x2(core.base)}x for the bank and {{dcf.tp|inr}} ({{dcf.upside|chg}}) with the subsidiaries, hence ${rating}. The street (median ₹${n0(tpMed)}) pays ~1.7x for the bank; without the sector factor our rule would give ~₹${n0(noFactor.tp)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Margins recover toward the 3.8% target as deposit repricing catches up', 'Medium', `Quarterly NIM (${Q1.nim}% in Q1FY27), cost of deposits`],
      ['The large banks re-rate toward their own medians', 'Medium', `Large-four trailing P/B vs medians (${pc1(SET.move)} today); no-factor target ~₹${n0(noFactor.tp)}`],
      ['A clear path to a higher Axis Max Life stake', 'Low-Medium', 'Board decision, RBI and IRDAI approvals'],
      ['Retail loan growth back to double digits without a rise in slippages', 'Medium', `Retail book (+${Q1.retailYoY}% YoY in Q1FY27) and retail slippages`],
      [`A fall in the share price toward ~₹${n0(buyBelow)}`, '–', 'The rule turns BUY below that level on today\'s numbers'],
    ], source: 'GAM Research; company (Q1FY27 presentation and call)' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Further repo cuts or slower deposit repricing keep margins near 3.4-3.5%', 'Medium', `10bp of margin on average advances is ~${n1(cc10)}% of FY28E profit; bear case cuts yields by 15bp`],
      ['Unsecured retail or small-business stress returns', 'Medium', `Each 10bp of credit cost is ~${n1(cc10)}% of FY28E profit; bear case FY28E EPS ₹{{scen.bear.eps.1|n2}}`],
      ['Higher provisions on the move to expected-credit-loss accounting (from FY28)', 'Medium', 'Management expects a higher run-rate in the first year (PL Capital, 19-Jul-2026)'],
      ['Corporate-led growth lowers yields and returns', 'Medium', `Corporate loans +${Q1.corporateYoY}% YoY vs retail +${Q1.retailYoY}% in Q1FY27`],
      ['Large-bank de-rating deepens', 'Low-Medium', `0.1x on the bank multiple ≈ ₹${n0(0.1 * bvSep28)} a share`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On today's numbers we would turn buyers below ~₹${n0(buyBelow)} and sellers above ~₹${n0(sellAbove)}.** The rating hangs on the bank multiple: at ${x2(noFactor.m)}x (no sector factor) the target is ~₹${n0(noFactor.tp)}; at the street's 1.7x ~₹${n0(tpOf(1.7))}.`,
      `**Biggest swing factors:** the bank multiple (0.1x ≈ ₹${n0(0.1 * bvSep28)} a share), margins, credit cost (10bp ≈ ${n1(cc10)}% of FY28E profit) and the subsidiary values (₹${n0(subsTgtPs)} a share; ₹10 = ~0.8% of the target).`,
      '**Portfolio fit:** a large, liquid way to own Indian private-sector credit at a discount to its own history; we would wait for margins to turn or a lower price. Holders should size for a bear case near {{scen.bear.tp|inr}}.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'NIM, Q1FY27', v: `${Q1.nim}%`, d: 'target 3.8% (company)' },
      { k: 'ROE, FY28E', v: '{{F.roe.1|pct}}', d: `cost of equity ${n1(V.ke)}%` },
      { k: 'Subsidiaries', v: `₹${n0(subsTgtPs)}`, d: 'a share, after a 20% discount' },
      { k: 'Bank ÷ FY28E book', v: `${n2(corePbNow)}x`, d: `core median since Apr-2021: ${x2(CORE21.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Standalone, consolidated', 'The bank alone; the bank plus its subsidiaries. Our model and history are standalone; the subsidiaries are valued separately.'],
      ['Advances', 'Loans, net of provisions. We use them as the "AUM" line of our lender model.'],
      ['NII, NIM', 'Net interest income = interest earned − interest expended. The bank\'s NIM = NII ÷ average interest-earning assets; our ratio divides by average advances, so it reads higher.'],
      ['CASA', 'Current and savings account deposits: the cheapest, most stable funding. CASA ratio = CASA ÷ total deposits.'],
      ['Gross / net NPA, PCR', 'Non-performing assets (90+ days overdue) before / after provisions; provision coverage = provisions ÷ gross NPAs.'],
      ['Slippages', 'Loans newly classified as NPA.'],
      ['Credit cost', 'Provisions ÷ average advances.'],
      ['ECL', 'Expected-credit-loss provisioning: provisions on expected rather than incurred losses; RBI\'s move to it starts in FY28.'],
      ['CRAR, CET1', 'Capital ÷ risk-weighted assets; CET1 is the core equity part. Not modelled by our engine; cited from the company.'],
      ['ABV, P/ABV', 'Adjusted book value = book − net NPAs; price ÷ adjusted book per share.'],
      ['Core book, core P/B', 'The bank\'s book and multiple without the subsidiaries. Brokers deduct the subsidiaries\' book; we deduct their value as a share of forward book.'],
      ['Sum of the parts (SOTP)', 'The bank valued on a multiple of its own book, plus each subsidiary valued on its own basis.'],
      ['Holding discount', 'A cut (20% here) to subsidiary values because shareholders of the bank cannot sell or receive them directly.'],
      ['P/EV', 'Price ÷ embedded value, the usual yardstick for life insurers (used for Axis Max Life).'],
      ['ROA, ROE', 'Profit ÷ average assets; profit ÷ average equity.'],
      ['Justified P/B, residual income', '(ROE − g) ÷ (cost of equity − g); book plus the present value of profit above the cost of equity.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book value (or EPS) the market will look at in September 2027.'],
      ['Large-four set', 'HDFC Bank, ICICI Bank, Kotak Mahindra Bank and State Bank of India (Axis excluded as self); their median P/B move vs own history sets the sector factor.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY23': 'Includes the ₹12,350 cr charge on the Citi consumer acquisition; before it EPS was ~₹70 (Motilal Oswal).',
  'eps@FY23': '₹31.1 reported; ~₹70.2 before the Citi charge (used in the P/E history).',
  'opex@FY23': 'Includes the Citi charge (Screener books it in depreciation).',
  'roe@FY23': 'Depressed by the Citi charge.',
  'provisions@FY26': '₹13,263 cr incl. a one-time ₹2,001 cr "West Asia" standard-asset provision in Q4FY26; credit cost 1.17%.',
  'pat@FY26': '−7% on higher provisions and lower margins.',
  'aum@FY27E': 'GAM: +15% (Q1FY27 +19% YoY).', 'provisions@FY27E': 'GAM: 0.75% of average advances.',
  'nii@FY27E': 'GAM: margins recover from Q2FY27 after the Q1 trough.', 'eps@FY27E': 'Standalone; subsidiaries valued separately.',
  'provisions@FY28E': 'GAM: 0.8%, first year of ECL provisioning.',
  'pat@Q1FY27': `Standalone ₹${n0(Q1.pat)} cr (+${Q1.patYoY}% YoY); NIM ${Q1.nim}%.`,
};

module.exports = { risks, glossary, statementNotes };

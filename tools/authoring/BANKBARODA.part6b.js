// Bank of Baroda report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./BANKBARODA.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, AS, n0, n1, n2, pc, price, pbMult, bvSep28, trailPbNow, fwdPbNow, pe27, rating, buyBelow, sellAbove, tpMed, SET, K, eclPs, sensRows } = X;
const cc10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100, q1 = K[2];
const eclRow = sensRows.find(r => /ECL/.test(r[0])), raiseRow = sensRows.find(r => /raise/.test(r[0]));

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a cheap, clean PSU bank whose returns only just cover its cost of capital',
  blocks: [
    { callout: `**What you are buying:** one of India's largest banks, 64% government-owned, with 17% loan growth, gross NPA ${q1.gnpa}%, provision coverage ~93%, an underlying ROA of ~1.1% and a legacy legal case now closed. Profit should rebound ~30% in FY28E once the settlement drops out.` },
    { callout: `**What you are paying:** ${n2(trailPbNow)}x FY26 consolidated book and ${n2(fwdPbNow)}x our FY28E book, ${n1(pe27)}x settlement-hit FY27E EPS. The stock trades ${pc(X.own.moveTrail)} below its own P/B median since 2021 while the PSU set is ${pc(SET.move)} vs its medians. Our ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}, ${pc((V.tp / tpMed - 1) * 100)} vs the street median of ₹${n0(tpMed)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['NIM holds at 2.8%+ as term deposits reprice and low-yield corporate loans run off', 'Medium', 'Q2FY27 results (due by mid-November 2026)'],
      ['Fees recover from the Q1 give-ups', 'Medium', 'Fee income back above ₹1,600 cr a quarter'],
      ['ECL absorbed without a below-book raise', 'Low-Medium', 'Capital plan disclosure; CET1 above 13%'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Deposit war: CASA keeps falling and bulk deposits reprice up', 'Medium', `Every 10bp of cost of funds is ~₹${n0((F.borrowings[0] + F.borrowings[1]) / 2 * 0.001)} cr of FY28E pre-tax profit (our arithmetic on average funding)`],
      ['Corporate or MSME credit cycle turns', 'Low-Medium', `Each 10bp of credit cost is ~${n1(cc10)}% of FY28E profit; bear case {{scen.bear.tp|inr}}`],
      ['ECL transition taken against book', 'Medium', `~₹${n1(eclPs)} a share of book; at ${pbMult}x ≈ ₹${n0(eclRow[2])} (vs {{dcf.tp|inr}})`],
      ['₹8,500 cr equity raise below book', 'High by Mar-2028', `≈ ₹${n0(raiseRow[2])} at ${pbMult}x`],
      ['Government-directed lending, wage or pension settlements', 'Medium', 'Opex and credit cost; industry-wide'],
      ['Further legal or operational losses (cyber incident; other NMC defendants)', 'Low', 'Not quantifiable from disclosures'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The call rests on mean reversion, not growth.** BoB trades near the bottom of its own P/B range after a one-off; if the price returned to its own median multiple on Sep-28E book, it would be worth ~₹${n0(X.PB21.med * bvSep28)}. Above ~₹${n0(buyBelow)} our rule would no longer give BUY.`,
      `**Biggest swing factors:** the P/B multiple (0.05x ≈ ₹${n0(0.05 * bvSep28)} a share), NIM, and whether the ECL hit lands on book (₹${n1(eclPs)} a share).`,
      '**Portfolio fit:** a value position in a large state bank with a ~3% dividend yield; size it knowing that capital raises and policy decisions are the government\'s.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Core ROA, Q1FY27', v: `${q1.roaExItem}%`, d: `reported ${q1.roa}% after the NMC settlement` },
      { k: 'Gross NPA, Q1FY27', v: `${q1.gnpa}%`, d: '2.28% a year earlier' },
      { k: 'ROE, FY28E', v: '{{F.roe.1|pct}}', d: `cost of equity ${n1(V.ke)}%` },
      { k: 'Price ÷ FY28E book', v: `${n2(fwdPbNow)}x`, d: `our multiple: ${pbMult}x Sep-28E` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Advances', 'Loans made by the bank (net of provisions in the balance sheet). Our model calls this "AUM".'],
      ['CASA', 'Current and savings account deposits: the cheapest deposits a bank has. CASA ratio = CASA ÷ domestic deposits.'],
      ['Bulk deposits, CD', 'Single deposits of ₹3 crore and above; certificates of deposit are short-term tradable deposits. Both cost more than retail deposits.'],
      ['NII, NIM', 'Net interest income = interest earned − interest expended. Net interest margin = NII ÷ average interest-earning assets (company) or ÷ average advances (our model).'],
      ['Treasury income', 'Gains from selling or revaluing investments (mostly government bonds) and foreign-exchange dealing.'],
      ['Recovery from TWO', 'Cash recovered from loans already technically written off; booked in other income.'],
      ['Credit cost, slippage', 'Provisions for bad loans ÷ average advances; slippage = loans that became NPA in the period ÷ advances.'],
      ['GNPA / NNPA, PCR', 'Gross / net non-performing assets (loans 90+ days overdue) as % of advances; provision coverage = provisions ÷ gross NPA (incl. technical write-offs where stated).'],
      ['SMA-1 / SMA-2', 'Special-mention accounts: loans 31-60 / 61-90 days overdue, the early-warning pool.'],
      ['ECL', 'Expected credit loss: provisioning on expected losses rather than after default; Indian banks are moving to it, with a one-time capital impact.'],
      ['CRAR, CET1, Tier 1', 'Capital ÷ risk-weighted assets; CET1 is common equity; Tier 1 adds perpetual (AT1) bonds.'],
      ['CRR, SLR, LCR', 'Cash reserve ratio, statutory liquidity ratio (government securities held ÷ deposits), liquidity coverage ratio.'],
      ['P/B, P/ABV', 'Price ÷ book value per share; adjusted book (ABV) deducts net NPA.'],
      ['Justified P/B', '(ROE − g) ÷ (cost of equity − g): the P/B a bank deserves if it earns a steady ROE and grows book at g.'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['MPS', 'Minimum public shareholding: listed companies must have at least 25% public float.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY21': 'Profit ₹1,548 cr: provisions ₹16,876 cr (2.3% of year-end advances) as merged Vijaya and Dena books were cleaned.',
  'provisions@FY23': 'Provisions fall to ₹9,627 cr (1.1% of average advances) as the clean-up ends.',
  'pat@FY23': 'Profit nearly doubles to ₹14,905 cr: NII +28% as loan yields repriced up with rates, provisions −32%.',
  'otherIncome@FY24': 'Other income +41% to ₹23,399 cr: treasury gains and recoveries from written-off accounts.',
  'nii@FY26': 'NII +5.6% while advances grew 16%: rate cuts repriced loans faster than deposits.',
  'otherIncome@FY27E': 'Net of the ₹5,680 cr NMC settlement paid on 1-Jul-2026 (Q1FY27 exceptional item, tax-deductible).',
  'pat@FY27E': 'Down on the NMC settlement (₹4,250 cr after tax); underlying profit grows.',
  'provisions@FY28E': 'Credit cost +13bp for the ECL run-rate (management: 15-20bp).',
  'netWorth@FY28E': 'Excludes the one-time ECL transition (~₹9,500-10,000 cr) and the planned ₹8,500 cr raise (sensitivities).',
};

module.exports = { risks, glossary, statementNotes };

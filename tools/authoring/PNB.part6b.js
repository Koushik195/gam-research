// PNB report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./PNB.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, AS, n0, n1, n2, pc, pc1, price, pbMult, bvSep28, trailPbNow, fwdPbNow, pe27, rating, buyBelow, sellAbove, Q1, tpMed, SET, PB21, PBbrk, kq } = X;
const cc10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a repaired bank at a fair price',
  blocks: [
    { callout: `**What you are buying:** one of India's largest deposit franchises (₹${n0(Q1.deposits)} cr, ${n0(Q1.branches)} branches) with a government owner, a clean loan book (net NPA ${kq('Q1FY27').nnpa}%, coverage ${Q1.pcrInclTwo}%), CET1 of ${kq('Q1FY27').cet1}% and no need for new equity. Profit should rise ~{{F.patGrowth.0|pct0}} in FY27E as the tax rate normalises, then grow slowly.` },
    { callout: `**What you are paying:** ${n2(trailPbNow)}x FY26 book and ${n2(fwdPbNow)}x our FY28E book, ${n1(pe27)}x FY27E EPS, for a 12-13% ROE that is about the cost of equity, with margins under pressure, fading recoveries and an ECL bill ahead. Our ${pbMult}x Sep-28E book (own median ${n2(PB21.med)}x × the PSU set's ${pc1(SET.move)}) gives {{dcf.tp|inr}}, ${pc((V.tp / tpMed - 1) * 100)} vs the street median of ₹${n1(tpMed)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['NIM back to 2.6-2.7% as IBPC low-yield pools run off and FCNR(B) deposits cut funding cost', 'Medium', 'Q2FY27 results (due by mid-November 2026)'],
      ['ROA holds above 1% after ECL, with recoveries meeting the >₹13,000 cr guide', 'Low-Medium', 'Recoveries and other income each quarter'],
      [`The market keeps paying post-2024 multiples (${n2(PBbrk.med)}x median since Apr-2024)`, 'Medium', `At ${n2(PBbrk.med)}x Sep-28E book: ~₹${n0(PBbrk.med * bvSep28)}`],
      [`A price fall toward ~₹${n0(buyBelow)}`, '–', 'At that level our rule gives a BUY'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['ECL transition taken through profit or book at once', 'Medium', `₹9,500-10,000 cr gross; ~₹${n0(X.eclPerShareAfterTax)} a share of book after floating provisions and tax; not in our numbers`],
      ['Agri and MSME stress (gross NPA 9.07% and 7.21% already) lifts credit cost to ~0.6-0.7%', 'Low-Medium', `Each 10bp of credit cost is ~${n1(cc10)}% of FY28E profit; bear case {{scen.bear.tp|inr}}`],
      ['Recurring ECL charge larger than our ~11bp a year (management\'s "10-12bp ... quarter-to-quarter" could mean per quarter)', 'Medium', `Up to ~0.3pp more credit cost: ~${n0(3 * cc10)}% of FY28E profit`],
      ['NIM keeps falling with further rate cuts; deposit growth below loan growth', 'Medium', `A 10bp lower yield is ~₹${n0(F.avgAum[1] * 0.001)} cr of FY28E NII`],
      ['Government-directed lending, recapitalisation or stake sale on terms poor for minorities', 'Low', 'Dilution if priced below book (as in 2021)'],
      ['PSU-bank multiples revert (no set factor) or follow private banks down', 'Medium', `Large-four-private set: ~₹${n0(X.sensRows[4][2])}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Where the rating flips.** Below a price of ~₹${n0(buyBelow)} our rule would give BUY and above ~₹${n0(sellAbove)} SELL. Every sensitivity on the PSU set except the post-break window lands at ₹${n0(X.sensRows[5][2])}-${n0(X.sensRows[1][2])} (HOLD); the post-break window gives ₹${n0(X.sensRows[3][2])}, the large-private-bank set ₹${n0(X.sensRows[4][2])}.`,
      `**Biggest swing factors:** the P/B multiple (0.05x ≈ ₹${n0(0.05 * bvSep28)} a share), credit cost after ECL (10bp ≈ ${n1(cc10)}% of FY28E profit) and NIM.`,
      '**Portfolio fit:** a PSU-bank holding for investors who want a clean book at under 1x book; not a compounder. We would add closer to ₹105, not here.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Net NPA, Q1FY27', v: `${kq('Q1FY27').nnpa}%`, d: `${kq('Q1FY26').nnpa}% a year earlier` },
      { k: 'Global NIM, Q1FY27', v: `${kq('Q1FY27').nimGlobal}%`, d: `${kq('Q1FY26').nimGlobal}% a year earlier` },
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
      ['Advances', 'Loans made by the bank, net of provisions. Our model calls this "AUM".'],
      ['PSU bank', 'Public-sector bank: majority-owned by the Government of India.'],
      ['RAM', 'Retail, agriculture and MSME (micro, small and medium enterprises) loans.'],
      ['IBPC', 'Inter-bank participation certificate: a bank sells another bank a share in its loans for a period, without moving the loans.'],
      ['CASA', 'Current and savings account deposits: the cheapest deposits a bank has. CASA ratio = CASA ÷ total deposits.'],
      ['FCNR(B)', 'Foreign-currency deposits from non-resident Indians, held in foreign currency.'],
      ['NII, NIM', 'Net interest income = interest earned − interest expended. Net interest margin = NII ÷ average interest-earning assets (company) or ÷ average advances (our model).'],
      ['Other income', 'Fees, commissions, treasury (investment) gains, recoveries from written-off loans, and share of associates\' profit.'],
      ['Recovery in written-off accounts', 'Cash recovered on loans already written off; booked as other income.'],
      ['Cost-to-income', 'Operating expenses ÷ (NII + other income).'],
      ['Credit cost', 'Provisions for bad loans ÷ average advances.'],
      ['GNPA / NNPA, PCR', 'Gross / net non-performing assets (loans 90+ days overdue) as % of advances; provision coverage = provisions ÷ gross NPA (incl. technically written-off loans where stated).'],
      ['Slippage, SMA', 'Loans that became NPA during the period; special-mention accounts are 1-90 days overdue.'],
      ['ECL', 'Expected credit loss: provisioning on expected losses rather than after a loan defaults; Indian banks move to it from 1-Apr-2027.'],
      ['CRAR, CET1, Tier 1, RWA', 'Capital ÷ risk-weighted assets; CET1 is common equity; Tier 1 adds perpetual bonds; RWA weights each asset by its risk.'],
      ['CRR, SLR', 'Cash reserve ratio (cash kept with the RBI) and statutory liquidity ratio (government securities held).'],
      ['QIP, MPS', 'Qualified institutional placement: a share sale to institutions; minimum public shareholding (25%) required of listed companies.'],
      ['P/B, P/ABV', 'Price ÷ book value per share; adjusted book (ABV) deducts net NPA.'],
      ['Justified P/B', '(ROE − g) ÷ (cost of equity − g): the P/B a bank deserves if it earns a steady ROE and grows book at g.'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['ROA, ROE', 'Profit ÷ average total assets; profit ÷ average shareholders\' equity.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'aum@FY21': 'First full year after the 1-Apr-2020 amalgamation of Oriental Bank of Commerce and United Bank of India.',
  'netWorth@FY22': 'Includes ₹1,800 cr from the May-2021 QIP (53.33 cr shares at ₹33.75).',
  'provisions@FY24': 'Provisions fall as the legacy bad-loan book is covered; gross NPA 8.74% → 5.73%.',
  'provisions@FY25': 'Provisions only ₹1,150 cr (0.11% of advances): write-backs and recoveries; an unusually low year.',
  'netWorth@FY25': 'Includes ~₹5,000 cr from the QIP in the Sep-2024 quarter (48.19 cr shares at ₹103.75).',
  'otherIncome@FY26': 'Includes ₹5,931 cr of recoveries in written-off accounts and ₹5,175 cr of treasury income (standalone).',
  'tax@FY26': 'Includes a one-time charge on moving to the new tax regime in Q1FY26 (Q1 tax ₹5,083 cr).',
  'otherIncome@FY27E': 'We assume recoveries and treasury gains fade: other income −13%.',
  'provisions@FY28E': 'Includes ~11bp of recurring ECL provisioning from 1-Apr-2027; the one-time transition is not included.',
};

module.exports = { risks, glossary, statementNotes };

// ICICI Bank report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./ICICIBANK.ctx');
const { F, V, AS, n0, n1, n2, pc, price, trailPbNow, fwdPbNow, pe27, rating, buyBelow, sellAbove, tpMed, SET, coreMult, coreNow, SB, underwrite, sensRows, ruleText, K } = X;
const cc10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100;
const sens = t => Math.round(sensRows.find(r => r[0].startsWith(t))[1] / 10) * 10;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: the best large bank, held back by the sector\'s de-rating in our rule',
  blocks: [
    { callout: `**What you are buying:** India's second-largest private bank, with ROE of ~16-19% for four years, net NPA of ${K[3].nnpa}%, CET1 of ${K[3].cet1}%, ₹13,100 cr of unused contingency provisions, and stakes in three listed market leaders (life and general insurance, asset management). Profit should grow ~13-16% a year.` },
    { callout: `**What you are paying:** ${n2(trailPbNow)}x trailing standalone book, ${n2(fwdPbNow)}x our FY28E book and ${n1(pe27)}x FY27E EPS. Strip out the subsidiaries and the core bank trades at ${n2(coreNow)}x forward core book, below its own median since 2021. Our rule then cuts that median by the large-four banks' ${pc(SET.move)} de-rating (HDFC Bank and Kotak most of all) to ${coreMult.base}x, which gives {{dcf.tp|inr}}, ${pc((V.tp / tpMed - 1) * 100)} below the street median of ₹${n0(tpMed)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['The large-four de-rating reverses (HDFC Bank back toward its own median)', 'Medium', `Each 10% recovery in the set move adds ~₹${n0(SB.core28 * coreMult.base / (1 + SET.move / 100) * 0.1)} a share to our value`],
      ['Business-banking and rural books season without slippage', 'Medium-High', 'Slippage and BB-and-below book each quarter'],
      ['ECL transition absorbed with no hit to book, as management expects', 'Medium-High', 'Final RBI rules and the bank\'s Stage-2 disclosure'],
      [`A price fall toward ~₹${n0(buyBelow)}`, '–', 'At that level our rule gives a BUY'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Credit cost rises toward 70-80bp as the faster-growing business-banking and rural books season', 'Low-Medium', `Each 10bp of credit cost is ~${n1(cc10)}% of FY28E profit; bear case {{scen.bear.tp|inr}}`],
      ['NIM compresses with policy-rate cuts or FCNR-funded growth', 'Medium', 'Management guides "range bound"; ~57% of domestic loans reprice with external benchmarks'],
      ['ICICI Lombard\'s claims trend or a weaker market cuts subsidiary values', 'Medium', `Subsidiaries are ₹${n0(SB.subsNet)} of our ₹${n0(SB.perShare)}; at 30-Sep market prices: ${sens('Subsidiaries at 30-Sep')}`],
      ['CEO succession: term end date not confirmed in our sources', 'Unknown', 'Leadership continuity; RBI approval needed for any change'],
      ['Further RBI supervisory findings after the ₹1,283 cr agricultural-loan direction', 'Low', 'Provisions and reputation'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**This is a marginal SELL, driven by the sector factor.** The target is ₹${n0(V.tp)} against a CMP of ₹${n1(price)}; below a price of ~₹${n0(sellAbove)} our rule would give HOLD. Without the large-bank factor (core bank at its own median, ${coreMult.bull}x) the value is ₹${n0(underwrite)}, and that is the value we would underwrite: it is a HOLD at today's price, below the street median of ₹${n0(tpMed)}.`,
      `**Biggest swing factors:** the core multiple (0.1x ≈ ₹${n0(0.1 * SB.core28)} a share), the large-four move, credit cost (10bp ≈ ${n1(cc10)}% of FY28E profit) and the value of the insurers.`,
      '**Portfolio fit:** a core holding for investors who want the highest-quality large private bank; we would not sell it short, but on our rule the price already pays for the franchise.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Net NPA, Q1FY27', v: `${K[3].nnpa}%`, d: `${K[0].nnpa}% a year earlier` },
      { k: 'NIM, Q1FY27', v: `${K[3].nim}%`, d: `${K[0].nim}% a year earlier` },
      { k: 'ROE, FY28E', v: '{{F.roe.1|pct}}', d: `cost of equity ${n1(V.ke)}%` },
      { k: 'Core bank P/B now', v: `${n2(coreNow)}x`, d: `our multiple: ${coreMult.base}x core book` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Advances', 'Loans made by the bank, net of provisions. Our model calls this "AUM".'],
      ['Standalone / consolidated', 'The bank alone, with subsidiaries at cost / the bank plus its subsidiaries line by line. This report models the standalone bank.'],
      ['Sum of the parts (SOTP)', 'Value of the core bank plus the value of each subsidiary, per bank share.'],
      ['Core bank P/B', '(Price − value of subsidiaries per share) ÷ (book − cost of subsidiaries per share).'],
      ['Holding discount', 'A cut to subsidiary values because the bank\'s holders reach them only through the bank (dividends, no control of payout).'],
      ['CASA', 'Current and savings account deposits: the cheapest deposits a bank has. CASA ratio = CASA ÷ total deposits.'],
      ['FCNR deposits', 'Foreign-currency deposits from non-resident Indians.'],
      ['NII, NIM', 'Net interest income = interest earned − interest expended. Net interest margin = NII ÷ average interest-earning assets (company) or ÷ average advances (our model).'],
      ['Core operating profit', 'NII + fees + other non-treasury income − operating expenses (the bank\'s measure, excluding treasury gains).'],
      ['Credit cost', 'Provisions for bad loans ÷ average advances.'],
      ['GNPA / NNPA', 'Gross / net non-performing assets (loans 90+ days overdue) as % of advances.'],
      ['BB and below', 'Performing corporate loans the bank rates BB or lower internally: its watch list.'],
      ['Contingency provision', 'A provision held against possible future losses, not linked to any specific loan.'],
      ['NCLT, NARCL', 'National Company Law Tribunal (insolvency court); National Asset Reconstruction Company (buys bad loans from banks).'],
      ['ECL', 'Expected credit loss: provisioning on expected losses rather than after a loan defaults; Indian banks are moving to it.'],
      ['CET1, CRAR, RWA', 'Common equity ÷ risk-weighted assets; total capital ÷ RWA; RWA weights each asset by its risk.'],
      ['VNB, combined ratio', 'Value of new business (life insurer); claims + expenses ÷ premiums (general insurer; above 100% means an underwriting loss).'],
      ['P/B, P/ABV', 'Price ÷ book value per share; adjusted book (ABV) deducts net NPA.'],
      ['Justified P/B', '(ROE − g) ÷ (cost of equity − g): the P/B a bank deserves if it earns a steady ROE and grows book at g.'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['ROA, ROE', 'Profit ÷ average total assets; profit ÷ average shareholders\' equity.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'provisions@FY21': 'Includes COVID-19 contingency provisions of ₹4,750 cr.',
  'otherIncome@FY21': 'Includes ₹3,670 cr profit on selling part of the stakes in ICICI Pru Life and ICICI Lombard.',
  'provisions@FY23': 'Includes ₹5,650 cr added to contingency provisions (total ₹13,100 cr; none added since).',
  'pat@FY23': 'Profit +37%: provisions fell and NII rose 31% as loan yields repriced with rates.',
  'provisions@FY24': 'Provisions ₹3,643 cr (0.33% of advances): the low point of the cycle.',
  'netWorth@FY25': 'Includes ₹6,888 cr of share premium on 5.60 cr shares issued to ICICI Securities\' public holders (delisting, Mar-2025).',
  'pat@FY26': 'Profit +6%: NII growth slowed to 9% as yields fell; includes the RBI-directed ₹1,283 cr agricultural-loan provision (Q3FY26).',
  'otherIncome@FY27E': 'Fees, dividends from subsidiaries and treasury; Q1FY27 fees grew 23.5%.',
};

module.exports = { risks, glossary, statementNotes };

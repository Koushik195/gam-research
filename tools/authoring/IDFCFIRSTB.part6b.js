// IDFC First Bank report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./IDFCFIRSTB.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, AS, n0, n1, n2, pc, pc1, price, pbMult, bvSep28, fwdPbNow, fwdPeNow, PB, rating, buyBelow, sellAbove, mv, Q1, tpAt, SENS, setMove, tpMed } = X;
const cc10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a better bank every year, at a price that already assumes it becomes a good one',
  blocks: [
    { callout: `**What you are buying:** a ₹3 lakh crore retail-led bank with a proven underwriting engine for the self-employed, half its deposits in CASA, record-low NPAs (${Q1.gnpa}% gross) and revenue growing ~20% a year. If costs grow 13-14% a year as guided, ROE rises from ~4% (FY26) to {{F.roe.2|pct}} by FY29E and EPS more than quadruples from ₹1.87 to ₹{{F.eps.2|n2}}.` },
    { callout: `**What you are paying:** ${n2(fwdPbNow)}x our FY28E book and ${n1(fwdPeNow)}x FY28E EPS, in line with its ${PB.med}x forward P/B median since 2021. Our house rule adds the ${pc1(setMove)} re-rating of the usable mid-size banks and gives ${pbMult}x Sep-28E book = {{dcf.tp|inr}} ({{dcf.upside|chg}}), hence ${rating}. We flag that result: on returns (justified P/B ₹${n0(mv('jpb').value)}, residual income ₹${n0(mv('ri').value)}) the price already discounts a long-run ROE of ~{{dcf.impliedRoe|pct0}}, which IDFC First has never earned. The value we would underwrite is ~₹${SENS.allNine.tp} (all nine banks' move, near the street's ₹${n0(tpMed)} median).` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Cost-to-income below 70% in FY27 and ~65% by FY29', 'Medium', 'Quarterly opex growth vs the 13-14% guide; retail-liabilities C:I toward 100%'],
      ['Credit cost holding at ~1.5% as unsecured books grow 20-30%', 'Medium', 'Slippage ratio (2.49% in Q1), SMA in consumer loans and cards'],
      ['IDFC First re-rating with its peers (its own P/B moving above its median)', 'Medium', 'Its P/B vs the set; ROA of ~1% held for several quarters'],
      ['Capital raised at a premium to book (or not needed)', 'Low-Medium', 'CET1 vs 12%; any QIP or preferential issue'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Unsecured retail stress (personal loans, cards) or a second MFI cycle', 'Medium', `Each 10bp of credit cost is ~${n1(cc10)}% of FY28E profit; bear case (credit cost ~2.1%) FY28E EPS ₹{{scen.bear.eps.1|n2}}`],
      ['Costs do not slow (branch, tech, card rewards)', 'Medium', 'Every 0.1pp of assets is ~7% of FY28E profit (ROA tree)'],
      ['Equity raise below the market price or near book', 'Medium', 'Dilutes book per share and EPS; not in our base case'],
      ['Further control failures or regulatory action after the Feb-2026 fraud', 'Low-Medium', 'De-rating; deposit outflows in government business'],
      ['The mid-size bank re-rating reverses', 'Medium', `No-factor value ~₹${SENS.noFactor.tp}; large-four move ~₹${SENS.large.tp}`],
      ['Key-person risk around the founder-CEO', 'Low', 'Strategy and investor confidence centre on V. Vaidyanathan'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On today's numbers the rule says BUY below ~₹${n0(buyBelow)} and SELL above ~₹${n0(sellAbove)}.** The rating rests on the sector factor: at the all-nine-banks move (${SENS.allNine.mult}x) the target is ~₹${SENS.allNine.tp} (still a BUY); with no factor ~₹${SENS.noFactor.tp} (HOLD).`,
      `**Biggest swing factors:** the multiple (0.1x ≈ ₹${n1(0.1 * bvSep28)} a share), cost growth, and credit cost (10bp ≈ ${n1(cc10)}% of FY28E EPS).`,
      '**Portfolio fit:** a recovery stock for investors who believe in operating leverage at a retail bank; size it for the bear case near {{scen.bear.tp|inr}}, and treat the gap between our rule-based target and the returns-based values as the main risk.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Loans, Jun-2026', v: '₹3.05 lakh cr', d: `+${Q1.loansGrowth}% YoY; ~20% guided` },
      { k: 'CASA ratio', v: `${Q1.casaRatio}%`, d: '8.7% at the 2018 merger' },
      { k: 'Cost-to-income (ex trading)', v: `${Q1.costToIncomeExTrading}%`, d: 'below 70% targeted in FY27' },
      { k: 'ROE, FY29E', v: '{{F.roe.2|pct}}', d: `cost of equity ${n1(V.ke)}%` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['CASA', 'Current and savings account deposits: the cheapest, most stable bank funding. CASA ratio = CASA ÷ total deposits.'],
      ['NII, NIM', 'Net interest income = interest earned − interest paid. NIM (company) = NII ÷ average interest-earning assets; our engine divides by average loans, so its figure reads ~2pp higher.'],
      ['Cost of funds', 'Interest paid ÷ average deposits and borrowings.'],
      ['Cost-to-income', 'Operating expenses ÷ (NII + fee income); the bank quotes it excluding trading gains.'],
      ['PPOP', 'Pre-provision operating profit: income less operating expenses, before loan-loss provisions.'],
      ['Credit cost', 'Provisions ÷ average loans (our basis) or ÷ average funded assets / total assets (company basis).'],
      ['GNPA, NNPA, PCR', 'Gross and net non-performing assets (90+ days overdue) as % of loans; provision coverage = provisions ÷ gross NPAs.'],
      ['Slippage, SMA', 'Slippage = new NPAs in the period. SMA-1/2 = loans 31-60 / 61-90 days overdue (the stage before NPA).'],
      ['RAM', 'Retail, agri (rural) and MSME loans: the bank\'s core book.'],
      ['MFI, CGFMU', 'Microfinance (small group loans to women borrowers); CGFMU = the government\'s credit-guarantee fund for microfinance units.'],
      ['CET1, CRAR, RWA', 'Common equity tier 1 and total capital as % of risk-weighted assets; RWA weights loans by riskiness.'],
      ['CRR, SLR, LCR', 'Cash reserve ratio (cash with the RBI), statutory liquidity ratio (government bonds banks must hold), liquidity coverage ratio (liquid assets ÷ 30-day stressed outflows).'],
      ['ECL', 'Expected credit loss: forward-looking provisioning that the RBI is introducing for banks.'],
      ['CCPS', 'Compulsorily convertible preference shares: converted into equity shares later (here at ₹60).'],
      ['ROA, ROE', 'Profit ÷ average total assets; profit ÷ average shareholders\' equity.'],
      ['P/B, P/ABV, justified P/B', 'Price ÷ book value per share; ABV = book less net NPAs. Justified P/B = (ROE − g) ÷ (cost of equity − g).'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book value the market will look at in September 2027.'],
      ['Bank set, sector factor', 'The mid-size private banks used to measure how far bank valuations have moved against their own history (note at the top of FEDERALBNK.ctx.js).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY19': 'Loss: merger with Capital First (Dec-2018); legacy infrastructure provisions.', 'pat@FY20': 'Loss: further legacy write-downs and Covid provisions.',
  'pat@FY21': 'Covid year; ₹573 cr provision release grossed up against an investment loss.', 'pat@FY22': 'Covid second wave; credit cost ~2.6% of loans.',
  'pat@FY23': 'First normal year: NII +30%, provisions −46%.', 'pat@FY24': '+18%: ROE ~10%.',
  'pat@FY25': 'Microfinance crisis: provisions 2.3x FY24.', 'pat@FY26': 'Includes the ₹646 cr fraud charge (₹483 cr post-tax); ₹2,119 cr standalone without it.',
  'provisions@FY25': 'MFI stress; ~2.5% of average loans.', 'provisions@FY26': 'Net of the ₹274 cr gross-up on a stressed power company\'s shares.',
  'opex@FY26': 'Includes the ₹646 cr Haryana government-account fraud.', 'netWorth@FY26': '+24%: ₹7,500 cr Warburg/ADIA CCPS converted.', 'netWorth@FY25': 'IDFC Ltd merged in (1-Oct-2024).',
  'aum@FY27E': 'GAM: +20% (~20% guided).', 'provisions@FY27E': 'GAM: 1.6% of average loans (guidance 1.5-1.6%).', 'pat@FY27E': 'GAM: Q1 one-offs (tax-refund interest, treasury gain) not repeated.',
  'pat@Q4FY26': 'Fraud charge ₹646 cr; ₹174 cr tax refund.', 'pat@Q1FY27': 'Record; Screener consolidated ₹1,148 cr vs reported standalone ₹1,075 cr (not reconciled).',
};

module.exports = { risks, glossary, statementNotes };

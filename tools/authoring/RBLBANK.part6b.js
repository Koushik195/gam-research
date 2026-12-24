// RBL Bank report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./RBLBANK.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, AS, n0, n1, n2, pc, price, pbMult, bvSep28, fwdPbNow, PB23, rating, buyBelow, sellAbove, mv, Q1, roeTw27, tpAt, sharesNow, sens } = X;
const cc10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a safer bank with a strong new owner, priced as if the returns had already arrived',
  blocks: [
    { callout: `**What you are buying:** a ₹1.16 lakh crore mid-size bank now 60% owned by Emirates NBD, with a 33% capital ratio, AAA ratings, 4.65 million credit cards, a fast-growing wholesale and secured-retail book and 1.3% gross NPAs. Profit should more than triple from FY26 to FY29E in our model as the equity cuts funding costs and card losses normalise, but on ${n1(sharesNow)} cr shares EPS only gets back to ~₹${n0(F.eps[2])} and ROE to ~6.5%.` },
    { callout: `**What you are paying:** ${n1(fwdPbNow)}x our FY28E book, against ${n2(PB23.med)}x (issue-neutral) since Apr-2023 and 0.6-0.9x for most of FY22-FY25. Our rule-based ${pbMult}x Sep-28E book, which already includes the mid-size banks' re-rating, gives {{dcf.tp|inr}} ({{dcf.upside|chg}}), hence ${rating}. Returns-based values are far lower (justified P/B ₹${n0(mv('jpb').value)}, residual income ₹${n0(mv('ri').value)}): the price needs ROE of ~{{dcf.impliedRoe|pct}} in the long run.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Card credit cost toward the guided "5% handle" from Q3FY27', 'Medium', 'Card slippages and provisions in Q2-Q3FY27'],
      ['CASA and cost of deposits improving with NRI/FCNR flows from the Gulf', 'Low-Medium', 'Average CASA ratio (25.2% in Q1FY27), peak SA rate, FCNR balances'],
      ['ROA above 1.2% sustained, with growth of 20%+', 'Medium', 'Quarterly ROA (0.57% in Q1FY27)'],
      ['Clear capital plan from the parent (higher payout, faster deployment)', 'Low', 'Dividend policy, branch amalgamation terms'],
      [`A fall in the share price toward ~₹${n0(buyBelow)}`, '–', 'The rule turns BUY below that level on today\'s numbers'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Card stress lasts beyond H1FY27', 'Medium', `Each 10bp of credit cost is ~${n1(cc10)}% of FY28E profit; bear case FY28E EPS ₹{{scen.bear.eps.1|n2}}`],
      ['Deposit growth lags loan growth; funding costs stay high', 'Medium', 'Margins fall as the equity is used up (management: "equity will run out in 6 months, 9 months")'],
      ['Mix shift to wholesale and secured loans cuts yields faster than funding costs fall', 'Medium', 'NII ÷ advances back below 6%'],
      ['Parent-subsidiary conflicts (branch merger terms, related-party business)', 'Low-Medium', 'Minority holders\' value; governance flag'],
      ['The mid-size bank re-rating reverses', 'Medium', `No sector factor: ${n2(sens.noFactor)}x Sep-28E book, ~₹${n0(tpAt(sens.noFactor))}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On today's numbers we would turn buyers below ~₹${n0(buyBelow)} and sellers above ~₹${n0(sellAbove)}.** The rating hangs on the multiple: at ${n2(sens.unadjusted)}x (rule as written, no issue adjustment) the target is ~₹${n0(tpAt(sens.unadjusted))}; at 1.4x (the Buy-rated brokers) ~₹${n0(tpAt(1.4))}.`,
      `**Biggest swing factors:** the multiple (0.1x ≈ ₹${n0(0.1 * bvSep28)} a share), card credit cost (10bp ≈ ${n1(cc10)}% of FY28E profit) and the speed at which the ENBD equity is lent out.`,
      '**Portfolio fit:** a way to own a foreign-backed turnaround of a mid-size bank; we would wait for evidence on cards and deposits, or a lower price. Holders should size for a bear case near {{scen.bear.tp|inr}}.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'ENBD stake', v: '60%', d: `₹26,016 cr at ₹280 (18-Jun-2026)` },
      { k: 'CET1, Jun-2026', v: '32.2%', d: '12.8% at Mar-2026' },
      { k: 'ROE, FY28E', v: '{{F.roe.1|pct}}', d: `cost of equity ${n1(V.ke)}%` },
      { k: 'Price ÷ FY28E book', v: `${n1(fwdPbNow)}x`, d: `median since Apr-2023: ${n2(PB23.med)}x (issue-neutral)` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Advances', 'Loans, net of provisions. We use them as the "AUM" line of our lender model.'],
      ['NII, NIM', 'Net interest income = interest earned − interest expended. The bank\'s NIM = NII ÷ average interest-earning assets; our ratio divides by average advances, so it reads higher.'],
      ['CASA', 'Current and savings account deposits: the cheapest, most stable funding. CASA ratio = CASA ÷ total deposits.'],
      ['Granular deposits', 'Deposits under ₹3 cr per customer: less likely to leave at once than bulk deposits.'],
      ['CD ratio', 'Credit-to-deposit ratio: advances ÷ deposits.'],
      ['Gross / net NPA, PCR', 'Non-performing assets (90+ days overdue) before / after provisions, as % of advances; provision coverage = provisions ÷ gross NPAs.'],
      ['Slippages, write-offs', 'Loans newly classified as NPA; NPAs removed from the books after full provisioning (recovery efforts continue).'],
      ['Credit cost', 'Provisions ÷ average advances.'],
      ['CRAR, CET1, RWA', 'Capital ÷ risk-weighted assets; CET1 is the core equity part. Not modelled by our engine; cited from the company.'],
      ['LCR', 'Liquidity coverage ratio: high-quality liquid assets ÷ 30-day stressed outflows (100% minimum).'],
      ['ABV, P/ABV', 'Adjusted book value = book − net NPAs; price ÷ adjusted book per share.'],
      ['ROA, ROE', 'Profit ÷ average assets; profit ÷ average equity. Time-weighted ROE weights equity by the days it was in place (the ENBD money arrived on 18-Jun-2026).'],
      ['Justified P/B, residual income', '(ROE − g) ÷ (cost of equity − g); book plus the present value of profit above the cost of equity.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book value (or EPS) the market will look at in September 2027.'],
      ['Preferential issue, open offer', 'New shares sold to a named investor; an offer to buy shares from all holders that SEBI requires when an acquirer crosses 25%.'],
      ['JLG, CGFMU', 'Joint-liability-group (microfinance) loans; the government\'s Credit Guarantee Fund for Micro Units, which guarantees part of such loans.'],
      ['IBPC, PSL, PSLC', 'Inter-bank participation certificates; priority-sector lending targets; priority-sector lending certificates that can be bought to meet them.'],
      ['FCNR, NRI', 'Foreign-currency non-resident deposits; non-resident Indians.'],
      ['ENBD', 'Emirates NBD Bank (P.J.S.C), Dubai; RBL\'s 60% promoter since 18-Jun-2026.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'aum@FY20': '+6.8%: corporate defaults, growth slowed.', 'aum@FY21': '+1.0%: Covid.', 'aum@FY22': '+2.4%: Covid; RBI-appointed director (Dec-2021).', 'aum@FY23': '+17%: recovery under the new CEO.',
  'aum@FY25': '+10%: microfinance and card stress.', 'aum@FY26': '+23%: wholesale +28%, secured retail +36%.',
  'provisions@FY22': '₹2,860 cr (standalone): Covid, cards and microfinance.', 'provisions@FY23': '₹1,022 cr (standalone).', 'provisions@FY25': '₹2,959 cr: JLG NPAs fully provided in Q3-Q4FY25.', 'provisions@FY26': '₹2,260 cr, mostly credit cards; credit cost 2.19% of average advances.',
  'pat@FY22': 'Loss (consolidated −₹166 cr; standalone −₹75 cr).', 'pat@FY24': 'Peak ₹1,260 cr.', 'pat@FY25': '₹717 cr: microfinance provisions; tax credit.', 'pat@FY26': '₹879 cr; ROE ~5%.',
  'netWorth@FY27E': 'GAM: includes the ₹26,016 cr ENBD issue (18-Jun-2026).', 'eps@FY27E': 'On 154.9 cr year-end shares (61.8 cr before the issue).', 'roe@FY27E': 'Engine averages opening and closing equity; ~5.1% time-weighted.',
  'nii@FY27E': 'GAM: equity replaces ~₹26,000 cr of funding; engine credits half a year.', 'aum@FY27E': 'GAM: +20% (Q1FY27 +23% YoY).', 'provisions@FY27E': 'GAM: 1.7% of average advances; cards normalise from Q3 (guidance).',
  'pat@Q4FY25': 'JLG provisions accelerated (Q4FY25 standalone profit ₹69 cr).', 'pat@Q1FY27': 'Standalone ₹254 cr (+27%); Screener consolidated ₹234 cr; ENBD money in the last 12 days of the quarter.',
};

module.exports = { risks, glossary, statementNotes };

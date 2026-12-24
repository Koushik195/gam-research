// Can Fin Homes report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./CANFINHOME.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, AS, n0, n1, n2, pc, price, pbMult, bvSep28, fwdPbNow, trailPb, HPB, rating, buyBelow, sellAbove, mv, tp12, tpMed, Q1 } = X;
const nim10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100; // 10bp of margin as % of FY28E profit

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a well-run lender at a fair price; growth decides the next move',
  blocks: [
    { callout: `**What you are buying:** a 39-year-old prime mortgage lender with the lowest costs among Indian HFCs, AAA funding through the Canara group, gross bad loans below 1% in every year, a 2.3-2.6% ROA and a 16-18% ROE, retaining 82% of profit. Book value compounds at ~15% a year.` },
    { callout: `**What you are paying:** ${n2(trailPb)}x Mar-26 book and ${n2(fwdPbNow)}x our FY28E book, against a ${n2(HPB.med)}x median since 2021. The rule (own median × the HFC sector's de-rating) gives ${pbMult}x Sep-28E book = {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. Our intrinsic checks (justified P/B ₹${n0(mv('jpb').value)}, residual income ₹${n0(mv('ri').value)}) and the street (₹${n0(tpMed)}) are higher; the market's doubt is growth, and so is ours.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Run-down falls back below 4% a quarter and AUM growth returns to 14%+', 'Medium', 'Q2FY27 results (due by mid-November 2026): disbursements vs ₹3,000 cr, run-down'],
      ['The new systems cut turnaround and DSA dependence (digital sourcing)', 'Medium', 'Sourcing mix; opex per branch'],
      ['Housing-finance multiples recover toward their medians', 'Low-Medium', `The 12-month window already gives ₹${n0(tp12)}`],
      [`A price fall to ~₹${n0(buyBelow)} or below (our buy-below level)`, 'Low-Medium', 'Price'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Banks cut prime rates and take more of the book (balance transfers)', 'Medium', `Each 10bp of NIM is ~${n1(nim10)}% of FY28E profit; bear case (AUM −4pp, yield −15bp) {{scen.bear.tp|inr}}`],
      ['Karnataka / Telangana stress returns; self-employed and non-housing loans season badly', 'Low-Medium', 'Credit cost +15bp in the bear case (~0.3% of AUM)'],
      ['IT migration disrupts branches in Q2-Q3FY27', 'Low-Medium', 'A lost quarter of disbursements; ~1pp of AUM growth'],
      ['Another branch-level fraud', 'Low', 'Profit hit small (~₹40 cr was ~4% of a year\'s profit); the governance discount larger'],
      ['A change in Canara Bank\'s stake or support', 'Low', 'Funding cost and rating; none announced'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On today's numbers we would buy below ~₹${n0(buyBelow)} and turn sellers above ~₹${n0(sellAbove)}.** The rating is sensitive to the multiple: every 0.1x of Sep-28E book is ~₹${n0(0.1 * bvSep28)} a share; at the 12-month-window multiple (1.4x) the target is ₹${n0(tp12)}.`,
      `**Biggest swing factors:** AUM growth (run-down), then margin (10bp ≈ ${n1(nim10)}% of FY28E profit). Credit cost matters little.`,
      '**Portfolio fit:** a low-risk, dividend-paying compounder bought near its cheapest multiples since 2020; the case for more is a growth recovery the numbers have not yet shown.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Gross NPA, Jun-2026', v: `${Q1.gnpa}%`, d: 'below 1% every year' },
      { k: 'ROE, FY27E', v: '{{F.roe.0|pct}}', d: `cost of equity ${n1(V.ke)}%` },
      { k: 'Run-down, Q1FY27', v: `${Q1.runDownPct}%`, d: 'of the book per quarter' },
      { k: 'Price ÷ FY28E book', v: `${n2(fwdPbNow)}x`, d: `median since 2021 ${n2(HPB.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['HFC', 'Housing-finance company: a non-bank lender specialising in property loans, regulated by the RBI and supervised by the National Housing Bank (NHB).'],
      ['Upper-layer NBFC', 'Non-bank lenders the RBI subjects to bank-like rules; Can Fin is in it as part of the Canara Bank group.'],
      ['AUM / loan book', 'Loans outstanding. Can Fin does not sell or securitise loans, so the two are the same.'],
      ['Run-down', 'Loans leaving the book in a quarter: scheduled repayments, prepayments, balance transfers and closures, as % of the opening book.'],
      ['BT-out (balance transfer)', 'A borrower refinances an existing home loan with another lender at a lower rate.'],
      ['SENP, NHL', 'Self-employed non-professional borrowers; non-housing loans (top-ups, loans against property, plots, renovation).'],
      ['DSA', 'Direct selling agent: an outside agent paid commission to bring in loan applications.'],
      ['Annual vs quarterly reset', 'How often a floating loan\'s rate is changed to follow the lender\'s benchmark.'],
      ['NII, NIM, spread', 'Net interest income; net interest margin (NII ÷ average assets or loans); spread = loan yield − cost of borrowing.'],
      ['Credit cost', 'Provisions for loan losses ÷ average loans.'],
      ['SMA-0/1/2, Stage 1/2/3, ECL', 'Overdue buckets (1-30, 31-60, 61-90 days); Ind AS 109 stages (performing, 30-90 days overdue, non-performing); expected credit loss provisions.'],
      ['GNPA / NNPA, PCR', 'Gross / net non-performing loans (90+ days overdue) as % of loans; provision coverage = provisions ÷ gross NPA.'],
      ['Delinquency pool', 'All loans with any amount overdue (SMA-0 to NPA), as the company reports it.'],
      ['CRAR', 'Capital ÷ risk-weighted assets (minimum 15% for HFCs).'],
      ['ROA, ROE', 'Profit ÷ average assets; profit ÷ average shareholders\' equity.'],
      ['P/B, justified P/B', 'Price ÷ book value per share. Justified P/B = (ROE − g) ÷ (cost of equity − g): the multiple a steady ROE and growth rate support.'],
      ['Residual income', 'Book value plus the present value of future profit above the cost of equity.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book value (or EPS) the market will look at in September 2027.'],
      ['Emphasis of matter', 'A paragraph in which auditors draw attention to a disclosed item without qualifying their opinion.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'aum@FY22': '+21%: post-Covid rebound; disbursements doubled to ₹8,276 cr.', 'aum@FY23': '+18%: disbursements ₹8,947 cr.',
  'aum@FY24': '+11%: disbursements fell 9% as asset quality weakened (GNPA 0.55% → 0.82%).', 'aum@FY26': '+10.4%: record disbursements offset by higher run-down.',
  'aum@FY27E': 'GAM: +13% vs ~14% guided; run-down 4.4% a quarter in Q1.',
  'nii@FY24': '+24%: yields reset upward faster than funding costs.', 'nii@FY26': '+19%: cost of borrowing fell faster than loan yield.',
  'provisions@FY22': '−32%: Covid losses fading.', 'provisions@FY24': '+89%: GNPA rose from 0.55% to 0.82%.', 'provisions@FY26': '−48%: delinquency pool shrinking; standard-asset provision release.',
  'provisions@FY27E': 'GAM: 0.12% of AUM vs ~10bp guided.',
  'pat@FY22': '+3%: margin squeeze.', 'pat@FY23': '+32%: margin recovery.', 'pat@FY24': '+21% despite the ₹39.67 cr Ambala fraud provision.', 'pat@FY26': '+27%: includes ₹46 cr DTA recognition and ₹13.5 cr tax refund (one-offs); +20% before them.',
  'pat@FY27E': 'GAM: flat on reported, ~+5% on core: ~₹40 cr of IT costs and a lower yield.',
  'nim@FY23': 'Funding costs rose with RBI hikes.', 'nim@FY24': 'Loan repricing caught up.', 'nim@FY26': 'Peak: cost of funds fell faster than yields.', 'nim@FY27E': 'GAM: ~10bp lower as quarterly resets pass cuts through and new bank money costs more.',
  'creditCost@FY24': 'GNPA up to 0.82%.', 'creditCost@FY26': 'Lowest since at least FY20.',
  'roe@FY22': 'Margin squeeze; equity up.', 'roe@FY26': 'Flattered by one-time tax gains (~1pp).', 'roe@FY27E': 'GAM: one-offs gone; IT costs.',
  'pat@Q4FY26': '+48%: includes ₹46 cr DTA recognition and ₹13.5 cr tax refund (tax rate 2%).',
  'pat@Q1FY27': '+20%: NII +18%, provisions halved to ₹13 cr.',
};

module.exports = { risks, glossary, statementNotes };

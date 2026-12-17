// NEWGEN report, part 4b: risks and honest summary, glossary, statement notes (explain every big change).
const X = require('./NEWGEN.ctx');
const { ruleText } = require('../../src/ratings');
const { F, A, b, n0, n1, pc1, price, eps, epsSep28, peMult, HB, HPRE, HPOST, F5, OWN, SENSV, rating, buyBelow, sellAbove, EPS26ADJ, Q1, FY26, AS, medTp, medTpCore, streetMult, streetAtOurs, mv, recDays, BS, REC, OI_BUILD, ICI, mcap, esopSwingPp, unroundedTp } = X;
const t = 1 - AS.taxRate[1] / 100, ptPat = F.sales[1] * 0.01 * t, ptEps = ptPat / F.shares, pmkt = price / epsSep28;
const g1Eps = F.sales[1] * 0.01 * AS.ebitdaMargin[1] / 100 * t / F.shares; // 1 pt of FY28E revenue at our margin, per share

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a sticky, cash-rich software business whose growth has slowed sharply; ${rating} because the price already sits on the multiple the rule gives`,
  blocks: [
    { callout: `**What you are buying:** a 34-year-old Indian software-product company (₹${n0(FY26.revenueCr)} cr revenue in FY26) whose platform runs paperwork-heavy processes inside banks, insurers and governments in about ${X.PROF.countries} countries. ${FY26.annuityPct}% of revenue recurs, EBITDA margin is ~25%, there is no debt and ₹${n0(FY26.cashCo)} cr of cash (${Math.round(FY26.cashCo / mcap * 100)}% of market value). What went wrong is growth: +28% in FY24, +20% in FY25, +5.9% in FY26, as large licence deals in India and the Gulf dried up.` },
    { callout: `**What you are paying:** ${n1(price / eps[0])}x our FY27E and ${n1(price / eps[1])}x FY28E EPS (${n1(pmkt)}x Sep-28E), against a forward median of ${n1(HB.med)}x since Apr-2021 that mixes ${n1(HPRE.med)}x before mid-2023 and ${n1(HPOST.med)}x after. The stock is down 72% from its Jan-2025 high of ₹1,690; EPS before exceptional items is higher than it was then.` },
    { callout: `**Where we differ from the street:** not much. Our FY28E EPS (₹${n1(eps[1])}) is ${n1(Math.abs((eps[1] / ICI.eps.FY28E - 1) * 100))}% below ICICI Direct's ₹${ICI.eps.FY28E} because we do not assume growth returns to 17%, and our multiple (${peMult}x) is below its ${streetMult}x. On ${streetMult}x our FY28E EPS gives ₹${n0(streetAtOurs)}; the median broker target is ₹${n0(medTp)} (₹${n0(medTpCore)} without the UBS outlier). The street says Buy on a recovery; we say the recovery is plausible but one quarter old.` },
    { exhibit: { type: 'table', title: 'What would make us more confident', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Two more quarters of double-digit revenue growth with licence revenue up year on year', 'Medium', `Quarterly revenue and the products line (Q1FY27: revenue +${n1(Q1.revenueYoyPct)}%, products +${n1(Q1.productsYoyPct)}%)`],
      ['Debtor days back below 140 at Mar-2027', 'Medium', `${REC.debtorDays['Mar-26']} at Mar-2026, ${Q1.debtorDays} at Jun-2026; Gulf collections`],
      ['A buyback or a larger dividend from the idle cash', 'Low-medium', 'Board decisions; the suggestion was passed to the board on the Q1FY27 call'],
      ['AI modules sold as priced add-ons, or an order-book number disclosed', 'Low-medium', 'Management commentary; SaaS growth (+40% in Q1FY27)'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Growth stays in single digits: large deals keep slipping in India and the Gulf', 'Medium', `Each 1 pt of revenue growth is ~₹${n1(g1Eps)} of FY28E EPS; the bear case (growth 4 pts lower, margin 2 pts lower) gives {{scen.bear.tp|inr}}`],
      ['Margin falls as share-based pay returns and US sales spending rises', 'Medium', `FY26 had a ${n1(esopSwingPp)}-point boost from the share-based-pay swing; each 1 pt of margin is ~₹${n1(ptEps)} of FY28E EPS (~₹${n0(ptEps * peMult)} a share)`],
      ['Collections: more old receivables turn bad', 'Low-medium', `₹${n0(REC.over12mGrossCr)} cr is over 12 months old against a loss allowance of ₹${n0(BS.lossAllowanceCr)} cr; receivables and unbilled revenue are ${n0(recDays(BS))} days of revenue`],
      ['Generative AI lets banks or large IT firms build workflow and document tools themselves', 'Medium', 'Would show first in new-logo wins (47 in FY26, 62 in FY25) and licence revenue'],
      ['Fixed-price delivery disputes', 'Low', `One lost in Qatar in FY26 (₹${n1(FY26.legalClaimCr)} cr); the auditor's key audit matter is fixed-price contract revenue`],
      ['New CEO: a change of direction or a loss of senior people', 'Low', 'An insider of 33 years; watch attrition and the first two calls'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText} The unrounded value is ₹${n1(unroundedTp)}; rounding does not change the rating.`,
      `**Levels:** on our target the stock is a BUY below ~₹${n0(buyBelow)}, a HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, and a SELL above ~₹${n0(sellAbove)}. It closed at ₹422 on 27-Mar-2026, so the BUY level has been within reach this year.`,
      `**Biggest swing factor: the multiple.** Each 1x on Sep-28E EPS is ~₹${n0(epsSep28)} a share (${n1(epsSep28 / price * 100)}% of the price), and the history offers anything from ${SENSV[4].m}x to ${SENSV[5].m}x depending on the regime chosen. The rule and the two recent windows give ${peMult}-${SENSV[2].m}x; we would not pay for the 2023-25 multiple until growth is back near 20%.`,
      `**What would change our mind:** upward, FY27 revenue tracking 13%+ with licences growing (that is the street's case and would lift our EPS to theirs); downward, a second year of single-digit growth, which would make the pre-2023 multiple (${SENSV[4].m}x, ₹${n0(SENSV[4].v)}) the relevant one. The EV/EBITDA (₹${n0(mv('ev').value)}) and DCF (₹${n0(mv('dcf').value)}) cross-checks say the cash gives some cushion.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Revenue growth', v: `+${n1(Q1.revenueYoyPct)}% YoY`, d: 'Q1FY27; FY26 +5.9%, FY25 +20%' },
      { k: 'Recurring revenue', v: `${FY26.annuityPct}%`, d: 'of FY26 revenue (56% in FY25)' },
      { k: 'Debtor days', v: `${REC.debtorDays['Mar-26']}`, d: `Mar-2026; ${Q1.debtorDays} at Jun-2026` },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(pmkt)}x`, d: `rule ${peMult}x; ICICI Direct ${streetMult}x FY28E` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Products (licences) / implementation / ATS-AMC / support / SaaS', 'The five ways customers pay: a one-time software licence; fees for installing it; annual technical support and maintenance; ongoing support services; and subscriptions for software run on the cloud.'],
      ['Annuity (recurring) revenue', 'ATS/AMC + support + SaaS: revenue that repeats each year without a new sale (62% of FY26 revenue).'],
      ['Low-code platform', 'Software that lets a business build its own workflows and screens with little programming. NewgenONE is Newgen\'s.'],
      ['RFP', 'Request for proposal: a tender in which a customer asks vendors to bid, usually at a fixed price.'],
      ['Debtor days', 'Receivables ÷ revenue × 365: how long customers take to pay. Newgen reports it on net receivables.'],
      ['Loss allowance', 'A provision for receivables that may not be collected.'],
      ['Share-based payment', 'The accounting cost of shares and options granted to employees; a credit arises when earlier grants lapse or are re-estimated.'],
      ['Exceptional items', 'FY26: ₹30.1 cr for the Labour Codes and ₹13.4 cr for a legal claim in Qatar; stripped from EPS for the valuation history.'],
      ['Screener basis', 'Operating profit before other income, as Screener.in shows it; Screener also nets exceptional items into other income.'],
      ['P/E, EV/EBITDA, Sep-28E', 'Share price ÷ EPS; enterprise value ÷ EBITDA; Sep-28E = half FY28E plus half FY29E, the 12-month-forward year at the target date.'],
      ['Sector factor', 'The median move of the nine IT peers\' trailing P/E from their own five-year median to the as-of date; applied to the company\'s own median.'],
      ['Regime break', 'A lasting change in the multiple the market pays, so that an older history may not describe the future; flagged here as sensitivity rows.'],
      ['DCF / cost of equity', `Discounted cash-flow valuation; the cost of equity (${n1(X.V.ke)}% here) is the return investors require.`],
    ], source: 'GAM Research' } },
  ],
};
const statementNotes = {
  'cfo@FY21': 'Rs216 cr: debtor days fell from 149 to 129.',
  'ebitdaMargin@FY23': '21.8% from 25.0%: other operating costs rose from 22.5% to 25.2% of revenue; employee cost 52.5% to 53.0%.',
  'sales@FY24': '+28%: the peak growth year; 1:1 bonus issue in January 2024.',
  'cfo@FY24': 'Rs281 cr: debtor days fell from 145 to 130.',
  'sales@FY26': '+5.9%: licence revenue fell 18% (India and the Gulf); SaaS +36%, ATS/AMC +17%.',
  'ebitdaMargin@FY26': '25.8%: includes a Rs4.3 cr credit on share-based pay (Rs25.1 cr charge in FY25) and a 6% cut in headcount.',
  'otherIncome@FY26': 'Rs24 cr = company other income Rs67.0 cr less Rs43.4 cr of exceptional items (Labour Codes Rs30.1 cr, Qatar legal claim Rs13.4 cr), which Screener nets here.',
  'pat@FY26': `Rs300.6 cr reported; Rs334.3 cr before exceptional items (EPS Rs${n1(EPS26ADJ)}).`,
  'opm@Q1FY26': '14%: the first quarter is always the weakest (Q4 is the strongest).',
  'otherIncome@Q3FY26': 'Negative: Screener nets the exceptional items (Rs43.4 cr across Q3 and Q4 FY26) into other income.',
  'pat@Q3FY26': 'After exceptional items; see the note on other income.',
  'otherIncome@Q4FY26': 'Negative: exceptional items netted in (see Q3FY26).',
  'sales@Q1FY27': '+11.2% YoY: products +48%, SaaS +40%, implementation -24%.',
  'otherIncome@Q1FY27': 'Rs36.3 cr (Rs29.4 cr a year earlier); break-up not disclosed.',
  'pat@Q1FY27': 'Rs62.8 cr (+26%): helped by other income; EBITDA margin 15.7% (14.0%).',
  'sales@FY27E': `GAM: +${n1(F.salesGrowth[0])}%: licences +15%, implementation -3%, ATS/AMC +11%, support +6%, SaaS +35%.`,
  'ebitdaMargin@FY27E': `GAM: ${AS.ebitdaMargin[0].toFixed(1)}%: no repeat of FY26's share-based-pay credit; inside management's 23-25%.`,
  'otherIncome@FY27E': `GAM: treasury Rs${n0(OI_BUILD[0].tre)} cr (5% on Rs${n0(OI_BUILD[0].open)} cr) + Rs10 cr of other items.`,
  'pat@FY27E': `GAM: ${pc1((F.pat[0] / FY26.patPreExcCr - 1) * 100)} on FY26 before exceptional items; +${n0((F.pat[0] / A.pat[b] - 1) * 100)}% on reported.`,
  'pat@FY28E': `GAM: ${pc1((F.pat[1] / F.pat[0] - 1) * 100)}: revenue +${n1(F.salesGrowth[1])}%, margin +0.3 pt.`,
};
module.exports = { risks, glossary, statementNotes };

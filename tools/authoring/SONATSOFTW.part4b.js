// SONATSOFTW report, part 4b: risks and honest summary, glossary, statement notes (explain every big change).
const X = require('./SONATSOFTW.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, pc1, price, eps, epsSep28, peMult, HB, SENSV, rating, buyBelow, sellAbove, usdGrowth, fxGrowth, SB, SEG, Q1, QI, QD, FY26, EX, AS, medTp, streetMult, streetAtOurs, OWN, OI_BUILD, HIST, A26, EPS26ADJ } = X;
const t = 1 - AS.taxRate[1] / 100, ptIntl = SEG[1].intl * 0.01 * t, ptEps = ptIntl / F.shares, pmkt = price / epsSep28, BS = FY26.balance;
const bearAtMkt = Math.round(pmkt * X.SC.bear.blend.methods.find(m => m.key === 'pe').metric / 10) * 10;
const gcPt = SEG[1].gc * 0.05 * 0.7 * t / F.shares; // 5% of domestic gross contribution, FY28E, in EPS

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: two decent businesses with no growth in the larger one; a marginal ${rating} that the rule gives and the evidence does not yet support`,
  blocks: [
    { callout: `**What you are buying:** a US$${HIST.usdRevM.FY26}m IT services business whose revenue has not grown in two years and whose margin has fallen from ${HIST.intlEbitdaPct.FY22}% to ${QI.ebitdaPct}%, plus India's large Microsoft licence reseller, which earns about ₹${n0(A26.domPatCr)} cr a year on almost no capital but on terms the vendor sets. Together: ₹${n0(FY26.patCr)} cr of FY26 profit (₹${n0(FY26.patBeforeExceptionalCr)} cr before exceptional items), ROE in the mid-20s, a ${FY26.payoutPct}% payout, and a balance sheet that is roughly net-cash-neutral with ₹${n0(BS.goodwillCr)} cr of goodwill.` },
    { callout: `**What you are paying:** ${n1(price / eps[0])}x our FY27E and ${n1(price / eps[1])}x FY28E EPS (${n1(pmkt)}x Sep-28E), and a dividend yield of about ${n1(F.dps[0] / price * 100)}%. The multiple has fallen ${Math.abs(OWN.move).toFixed(0)}% against its own five-year median, more than the IT sector's ${Math.abs(X.F5.pe).toFixed(0)}%; it is still above the ${n1(X.PRE.med)}x median of FY17-FY21, before the re-rating.` },
    { callout: `**Where we differ from the street:** little. The two brokers we read use ${streetMult}x as the median multiple (₹${n0(streetAtOurs)} on our FY28E EPS); our rule gives ${peMult}x on Sep-28E. Our FY28E EPS (₹${n1(eps[1])}) matches ICICI Direct and is below Emkay. The street's median target (₹${n0(medTp)}) was set when the stock was near ₹318; at ₹${price} the same views read as Buy, though two of the four brokers rate it Hold.` },
    { exhibit: { type: 'table', title: 'What would make us more confident', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['International US$ revenue grows QoQ for two or three quarters and the top-ten clients stop shrinking', 'Medium', `Quarterly US$ revenue (Q1FY27 US$${QI.usdM}m), top-10 share (${QI.top10Pct}%), order book (US$${QI.orderBookUsdM}m)`],
      ['International EBITDA margin back above 17% without one-offs', 'Medium', `Utilisation (${QI.utilisationPct}%) and the margin in Q2-Q3FY27`],
      ['Domestic gross contribution keeps growing at 10%+ after the direct-billing change', 'Medium-high', `Quarterly gross contribution (Q1FY27 ₹${n1(QD.gcCr)} cr, ${pc1(QD.gcYoyPct)} YoY)`],
      ['Loans repaid on schedule and no new large acquisition', 'Medium-high', 'Net cash each quarter; board announcements'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['The international margin stays near Q1FY27\'s 15-16% instead of recovering to 17-18%', 'Medium', `Each point of international margin is ~₹${n1(ptEps)} of FY28E EPS (~₹${n0(ptEps * peMult)} a share); the target has only ~₹${n0(X.V.tp - price * 1.15)} of headroom over the BUY line`],
      ['More client losses or ramp-downs; the largest (TMT) account shrinks', 'Medium', `Top ten clients are ${QI.top10Pct}% of services revenue; FY28E growth below our ${pc1(usdGrowth[1])}`],
      ['Microsoft widens direct billing or cuts partner margins again', 'Medium', `Each 5% of domestic gross contribution is ~₹${n1(gcPt)} of FY28E EPS; FY26 showed it can happen within a year`],
      ['AI tools shorten application and testing work faster than AI projects replace it', 'Medium-high', 'Lower US$ growth and pricing at renewal; the sector\'s de-rating reflects this fear'],
      ['The multiple stays where it is: the market keeps paying ~13x', 'Medium-high', `Bear-case EPS at today's multiple gives ~₹${n0(bearAtMkt)}; the rule's bear case is {{scen.bear.tp|inr}}`],
      ['Goodwill impairment, or more charges from the customer dispute', 'Low-medium', `Goodwill ₹${n0(BS.goodwillCr)} cr; the receivable is fully provided, so the risk is legal cost, not a further write-off`],
      ['Rupee strengthens', 'Low', `We assume ₹${SB.inrPerUsd[0]} → ₹${SB.inrPerUsd[2]} per dollar; FY26's ₹${n1(X.fxNet26)} cr forex gain is not in our forecasts`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Levels:** on our target the stock is a BUY below ~₹${n0(buyBelow)}, a HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, and a SELL above ~₹${n0(sellAbove)}; it closed at ₹${price} on 30-Sep-2026, about ₹${n0(buyBelow - price)} inside the BUY band. Seven weeks earlier, at ₹318, the same target would have been a SELL: the call is about price, not a change in the business.`,
      `**Biggest swing factor: which history you believe.** Each 1x on Sep-28E EPS is ~₹${n0(epsSep28)} a share. The rule's ${peMult}x comes from a ${n1(HB.med)}x five-year median that includes the FY24-25 re-rating; the last six months alone give ${SENSV[3].m}x (₹${n0(SENSV[3].v)}, HOLD) and the pre-2021 history ${SENSV[6].m}x (₹${n0(SENSV[6].v)}, SELL).`,
      '**What would change our mind:** another quarter with the international margin near 15% and no US dollar growth would mean our FY28E earnings are too high; we would cut forecasts first, and the rating would follow to HOLD.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'International US$ revenue, Q1FY27', v: `${pc1(QI.ccYoyPct)} YoY`, d: `constant currency; FY26 ${pc1(X.INT.fy26.usdGrowthPct)}` },
      { k: 'International EBITDA margin', v: `${QI.ebitdaPct}%`, d: `Q4FY26 ${QI.ebitdaPctQ4}%; FY26 ${HIST.intlEbitdaPct.FY26}%` },
      { k: 'Domestic gross contribution', v: `${pc1(QD.gcYoyPct)} YoY`, d: `Q1FY27; FY26 −3.5%` },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(pmkt)}x`, d: `rule ${peMult}x; own median ${n1(HB.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'Company; GAM Research' } },
  ],
};
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['International IT Services (IITS)', 'Sonata\'s software services business for clients outside India, reported in US dollars.'],
      ['Domestic Products and Services (SITL)', 'Sonata Information Technology Ltd: resale of Microsoft and other vendors\' cloud and software licences in India, with managed services.'],
      ['Gross contribution', 'Domestic billing less what is paid to the software vendor: the reseller\'s own income.'],
      ['Direct billing', 'The vendor invoices a customer itself instead of through the reseller, which then loses the margin on that customer.'],
      ['Quant', 'Quant Systems Inc., the US data and cloud services firm bought in FY23.'],
      ['Earn-out / contingent consideration', 'Part of an acquisition price paid later if the acquired business meets targets; carried as a liability and revalued through profit.'],
      ['Exceptional items', 'Large one-time gains or charges shown separately in the profit and loss account.'],
      ['Covenant', 'A financial condition in a loan agreement; if it is not met the lender may demand repayment unless it grants a waiver.'],
      ['Constant currency (CC) growth', 'Revenue growth with exchange rates held at the earlier period\'s levels.'],
      ['Order book / book-to-bill', 'Value of contracts signed in a quarter; divided by the quarter\'s revenue.'],
      ['Utilisation', 'The share of staff time billed to clients.'],
      ['TMT / BFSI', 'Technology, media and telecom clients / banking, financial services and insurance clients.'],
      ['P/E, EV/EBITDA, Sep-28E', 'Share price ÷ EPS; enterprise value ÷ EBITDA; Sep-28E = half FY28E plus half FY29E, the 12-month-forward earnings in September 2027.'],
      ['Sector factor', 'The median move of the nine IT peers\' trailing P/E from their own five-year median to the as-of date; applied to the company\'s own median (PLAYBOOK 7c).'],
      ['Regime break', 'A lasting change in a company\'s growth or multiple, so that older history may not describe the future; flagged here for the end of US dollar growth after FY24.'],
      ['DCF / cost of equity', 'Discounted cash-flow valuation; the cost of equity (12.5% here) is the return investors require.'],
    ], source: 'GAM Research' } },
  ],
};
const statementNotes = {
  'sales@FY19': '+21%; the EBITDA margin peaked at 11.3% (business split for this year not compiled).',
  'sales@FY20': '+26%: services US$180.8m, domestic billing Rs2,492 cr.',
  'ebitdaMargin@FY20': 'Lower as low-margin reselling grew faster than services (the pattern of every year since).',
  'pat@FY21': '−12%: the Covid year; services revenue fell to US$160.3m.',
  'sales@FY22': '+31%: services US$203m (+27%) and domestic billing Rs4,067 cr (+33%).',
  'pat@FY22': '+54%: recovery from the Covid year at a 24.4% services margin.',
  'sales@FY23': '+34%: domestic billing Rs5,540 cr (+36%); services US$241m; Quant bought during the year.',
  'dep@FY24': '+124%: amortisation of Quant intangibles (about Rs17 cr a quarter).',
  'otherIncome@FY24': 'Negative: Screener nets the Q3FY24 exceptional charge (Quant earn-out revaluation and a US$21m write-off) into other income.',
  'pat@FY24': `−32% reported; Rs${n0(HIST.fy24Exceptional.patBeforeCr)} cr (+7%) before exceptional items of Rs175 cr after tax.`,
  'ebitdaMargin@FY25': '6.8% (−1.7 pts): services margin fell from 21.0% to 17.0%; domestic billing +23% at a thin margin.',
  'pat@FY25': '+38% on the FY24 figure that carried the exceptional charge; −12% against FY24 before exceptional items.',
  'sales@FY25': '+18%: domestic billing +23%; services US$335.5m (+3.7%).',
  'otherIncome@FY26': `Rs40 cr = other income Rs${n1(FY26.otherIncomeCr)} cr (incl. net forex gain Rs${n1(X.fxNet26)} cr) less exceptional items of Rs${n1(Math.abs(FY26.exceptionalNetCr))} cr (Screener netting).`,
  'pat@FY26': `Rs${n0(FY26.patCr)} cr reported; about Rs${n0(FY26.patBeforeExceptionalCr)} cr before exceptional items (EPS Rs${EPS26ADJ}, our estimate).`,
  'sales@Q3FY24': 'Quarterly revenue swings with the timing of large licence renewals; Q1 and Q3 are the big billing quarters.',
  'otherIncome@Q3FY24': 'The exceptional charge: Quant earn-out revaluation and a US$21m write-off.',
  'pat@Q3FY24': 'Loss after the exceptional charge.',
  'sales@Q4FY25': '+19% YoY: domestic licence billing.',
  'sales@Q1FY26': '+17% YoY: domestic licence billing.',
  'otherIncome@Q3FY26': 'After the Labour Codes charge of Rs31.3 cr (exceptional).',
  'pat@Q4FY26': 'Services margin 20.2%, helped by a one-time compensation benefit.',
  'sales@Q1FY27': `+10.6% YoY: domestic billing ${pc1(QD.revenueYoyPct)}; services +11% in rupees, ${pc1(QI.ccYoyPct)} in constant currency.`,
  'pat@Q1FY27': `−17% QoQ: services margin ${QI.ebitdaPct}% (Q4FY26 ${QI.ebitdaPctQ4}%) and a forex loss of Rs${Q1.fxLossCr} cr.`,
  'sales@FY27E': `GAM: services US$ ${pc1(usdGrowth[0])} and rupee ${pc1(fxGrowth[0])} (Rs${SB.inrPerUsd[0]} vs Rs${SB.inrPerUsdFy26}); domestic billing +${SB.domGrowthPct[0]}%.`,
  'ebitdaMargin@FY27E': `GAM: services margin ${SEG[0].intlM}% (FY26 ${HIST.intlEbitdaPct.FY26}%); domestic EBITDA ${SB.domEbitdaPctOfGc[0]}% of gross contribution.`,
  'pat@FY27E': `GAM: ${pc1((F.pat[0] / FY26.patCr - 1) * 100)} on FY26 reported, ${pc1((F.pat[0] / FY26.patBeforeExceptionalCr - 1) * 100)} on FY26 before exceptional items: lower services margin and no forex gain.`,
  'otherIncome@FY27E': `GAM: Rs${OI_BUILD[0].addBack} cr of treasury income, a forex loss of Rs${Math.abs(OI_BUILD[0].forex)} cr (Q1FY27) and Rs${OI_BUILD[0].misc} cr of other items; no exceptional items.`,
};
module.exports = { risks, glossary, statementNotes };

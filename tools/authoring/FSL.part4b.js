// FSL report, part 4b: risks and honest summary, glossary, statement notes (explain every big change).
const X = require('./FSL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, A, n0, n1, pc1, price, eps, epsSep28, peMult, HB, SENSV, rating, buyBelow, sellAbove, BUILD, FX, fxGrowth, UB, Q1, FY26, FY25, PR, AS, medTp, streetMult, streetAtOurs, OWN, F5, FHC, EPS26ADJ, cr, GD } = X;
const t = 1 - AS.taxRate[1] / 100, ptM = F.sales[1] * 0.01 * t, ptEps = ptM / F.shares, pmkt = price / epsSep28;
const bearAtMkt = Math.round(pmkt * X.SC.bear.blend.methods.find(m => m.key === 'pe').metric / 10) * 10;
const SHC = SENSV.find(s => /Healthcare/.test(s.k)), ex26 = -cr(FY26.exceptionalMn), exQ1 = -cr(Q1.exceptionalMn);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a well-run BPM company growing ~10% in dollars, priced about where the house rule puts it; a ${rating} that leans towards SELL on the rule and BUY on the BPM peers`,
  blocks: [
    { callout: `**What you are buying:** a US$${FY26.usdRevM}m business-process company that grew ${FY25.ccGrowthPct}% and ${FY26.ccGrowthPct}% in constant currency in FY25-26, is lifting its EBIT margin about 50-70 bp a year (${FY25.ebitPct}% → ${Q1.ebitPct}%), and pays out about half its profit. Against that: ₹${n0(ex26 + exQ1)} cr of exceptional charges in five quarters, a healthcare vertical that went backwards in Q1FY27, net debt of ₹${n0(cr(Q1.netDebtMn))} cr (company basis) and a business model that AI could compress.` },
    { callout: `**What you are paying:** ${n1(price / eps[0])}x our FY27E and ${n1(price / eps[1])}x FY28E EPS (${n1(pmkt)}x Sep-28E), against a ${n1(HB.med)}x median forward P/E since Apr-2021. The house rule cuts that median by the IT sector's ${pc1(F5.pe)} five-year de-rating to ${peMult}x: the stock is priced about where the rule says it should be.` },
    { callout: `**Where we differ from the street:** on the multiple, not the earnings. Our EPS is above the street's (mostly the rupee); the brokers' ${streetMult}x median multiple on our FY28E EPS gives ₹${n0(streetAtOurs)}, close to their ₹${n0(medTp)} median target. Our ${peMult}x is lower because the rule applies the IT sector's discount. If the healthcare/BPM peers' smaller discount (${pc1(FHC.pe)}) were used instead, our value would be ₹${n0(SHC.v)}, a BUY.` },
    { exhibit: { type: 'table', title: 'What would make us more confident', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Healthcare returns to QoQ growth as the BPaaS wind-down passes and Medicare Advantage scopes settle', 'Medium', `Healthcare CC growth QoQ (Q1FY27 ${pc1(Q1.healthcareCcQoqPct)})`],
      ['No exceptional charges for four quarters, and the insurance/client recoveries come through', 'Medium', 'Exceptional items line each quarter'],
      [`US$ revenue grows ~2.5% a quarter (our FY27E US$${n0(BUILD[0].usd)}m)`, 'Medium', `Q2FY27 revenue (Q1 US$${UB.q1Fy27UsdM}m); ramp of the four large deals signed in Q1`],
      ['Net debt falls as working capital normalises', 'Medium', `Company net debt (₹${n0(cr(Q1.netDebtMn))} cr at Jun-2026) and days of sales outstanding`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['AI lets clients cut the hours they buy faster than new work arrives', 'Medium', 'Lower US$ growth and price cuts at renewal; the bear case ({{scen.bear.tp|inr}}) assumes mid-single-digit US$ growth'],
      ['More BPaaS de-ramps, penalties or service failures in healthcare', 'Medium', 'Two of Q1FY27\'s three charges were here; each ₹30 cr one-off is ~₹0.3 of EPS'],
      ['Rupee strengthens against the dollar and sterling', 'Medium', `We assume ₹${FX.q2q4Fy27} → ₹${FX.fy29} per US$; the weaker rupee adds ${n1(fxGrowth[0])}% to FY27E revenue. Hedges (${Q1.hedges}) cover only part of the next year`],
      ['Margin stalls near 16-17% instead of rising', 'Medium', `Each point of EBITDA margin is ~₹${n1(ptEps)} of FY28E EPS (~₹${n0(ptEps * peMult)} a share at ${peMult}x)`],
      ['US mortgage or healthcare regulation hits clients\' volumes', 'Medium', 'FY23 showed a mortgage downturn can stall growth for two years'],
      ['A large acquisition adds debt and goodwill', 'Medium', `Management targets ${GD.fy27InorganicPct.join('-')} points of growth a year from acquisitions; goodwill is already ~${Math.round(cr(X.BS.goodwill) / cr(X.BS.equity) * 100)}% of net worth`],
      ['The multiple falls further with the IT sector', 'Medium', `Bear-case EPS at today's ${n1(pmkt)}x gives ~₹${n0(bearAtMkt)}; the rule's bear case is {{scen.bear.tp|inr}}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Levels:** on our target the stock is a BUY below ~₹${n0(buyBelow)}, a HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, and a SELL above ~₹${n0(sellAbove)}; it closed at ₹${price} on 30-Sep-2026, ₹${n0(sellAbove - price)} below the SELL line.`,
      `**Biggest swing factor: which discount applies.** Each 1x on Sep-28E EPS is ~₹${n0(epsSep28)} a share. The rule's IT-sector factor (${pc1(F5.pe)}) gives ${peMult}x; Firstsource's own move (${pc1(OWN.move)}) or the BPM set's (${pc1(FHC.pe)}) would give ${SHC.m}x.`,
      '**What would change our mind:** a quarter with healthcare back to growth and no new charges would support our above-street EPS; a second quarter of charges, or US$ growth below 2% QoQ, would mean our numbers are too high, and the rating would move to SELL.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Constant-currency growth, Q1FY27', v: `${pc1(Q1.ccYoyPct)} YoY`, d: `FY27 guidance ${GD.fy27CcGrowthPct.join('-')}%` },
      { k: 'EBIT margin (company)', v: `${Q1.ebitPct}%`, d: `FY25 ${FY25.ebitPct}%; target 14-15% in 2-3 years` },
      { k: 'Exceptional charges, five quarters', v: `₹${n0(ex26 + exQ1)} cr`, d: `FY26 ₹${n0(ex26)} cr; Q1FY27 ₹${n0(exQ1)} cr` },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(pmkt)}x`, d: `rule ${peMult}x; own median ${n1(HB.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'Company; GAM Research' } },
  ],
};
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['BPM', 'Business-process management: running a client\'s operational processes (customer service, collections, claims) under contract.'],
      ['BPaaS', 'Business process as a service: the provider runs the process on its own technology platform and charges per transaction or outcome.'],
      ['BFS / CMT', 'Banking & Financial Services / Communications, Media & Technology: two of Firstsource\'s four verticals.'],
      ['Medicare Advantage; CMS', 'US government-funded health plans run by private insurers; the Centers for Medicare & Medicaid Services, which sets their rates.'],
      ['Revenue-cycle management, denials', 'Work for hospitals and doctors to bill insurers and get paid, including appealing claims the insurer refuses (denials).'],
      ['Offshore / nearshore', 'Delivery from a lower-cost country far from the client (India, the Philippines) or nearer to it (South Africa for the UK, Mexico for the US).'],
      ['Constant currency (CC) growth', 'Revenue growth with exchange rates held at the earlier period\'s levels.'],
      ['Earn-out / contingent consideration', 'Part of an acquisition price paid later if the acquired business meets targets; revalued through profit.'],
      ['Exceptional items', 'Large one-time gains or charges shown separately in the profit and loss account.'],
      ['Labour Codes', 'India\'s four consolidated labour laws; the FY26 charge is the higher gratuity and leave liability they imply.'],
      ['Lease liabilities; Ind AS 116', 'The present value of rent due on leased offices; since FY20 rent is shown as depreciation and interest, not operating cost.'],
      ['P/E, EV/EBITDA, Sep-28E', 'Share price ÷ EPS; enterprise value ÷ EBITDA; Sep-28E = half FY28E plus half FY29E, the 12-month-forward earnings in September 2027.'],
      ['Sector factor', 'The median move of the nine IT peers\' trailing P/E from their own five-year median to the as-of date; applied to the company\'s own median (PLAYBOOK 7c).'],
      ['Regime break', 'A lasting change in a company\'s growth or multiple, so that older history may not describe the future.'],
      ['DCF / cost of equity', 'Discounted cash-flow valuation; the cost of equity (12.5% here) is the return investors require.'],
    ], source: 'GAM Research' } },
  ],
};
const g = (l, p) => pc1((A.sales[A.labels.indexOf(l)] / A.sales[A.labels.indexOf(p)] - 1) * 100);
const statementNotes = {
  'ebitdaMargin@FY20': '+1.6 pts: Ind AS 116 from FY20 moves rent out of operating cost into depreciation and interest.',
  'sales@FY21': `${g('FY21', 'FY20')}: fast growth in the pandemic year, with ₹95 cr spent on acquisitions (Screener).`,
  'sales@FY22': `${g('FY22', 'FY21')}; ₹507 cr spent on acquisitions (Screener).`,
  'otherIncome@FY21': 'Negative: Screener nets a ₹114 cr exceptional charge into other income (not itemised in the sources we read).',
  'pat@FY22': '+48%: FY21 profit was after the exceptional charge.',
  'ebitdaMargin@FY23': '−2.4 pts: the US mortgage downturn; revenue grew only 2%.',
  'ebitdaMargin@FY24': '+1.7 pts: recovery from the FY23 low.',
  'sales@FY25': `${g('FY25', 'FY24')}: constant-currency growth ${FY25.ccGrowthPct}% with acquisitions (₹${n0(cr(FY25.acquisitionsMn))} cr paid, incl. Ascensos).`,
  'sales@FY26': `${g('FY26', 'FY25')}: US$ +${FY26.usdGrowthPct}%, constant currency +${FY26.ccGrowthPct}% (organic ${FY26.organicCcGrowthPct}%), plus a weaker rupee.`,
  'otherIncome@FY26': `Screener nets ₹${n0(ex26)} cr of exceptional items (Labour Codes, impairments, less an earn-out gain) into other income; company other income was ₹${n1(cr(FY26.otherIncomeMn))} cr.`,
  'pat@FY26': `₹${n0(cr(FY26.patMn))} cr reported; company normalised profit ₹${n0(cr(FY26.patNormalisedMn))} cr (EPS ₹${X.n2(EPS26ADJ)} on our basis).`,
  'sales@Q2FY25': 'YoY growth of 20-32% through FY25-26 quarters: organic growth plus acquisitions (Ascensos in FY25, Pastdue and TeleMedik in FY26) and a weaker rupee.',
  'otherIncome@Q3FY26': 'Exceptional items (incl. the Labour Codes charge; ₹91 cr for FY26 as a whole), netted into other income by Screener.',
  'pat@Q3FY26': '−33% QoQ after the exceptional charges.',
  'otherIncome@Q1FY27': `Exceptional items of ₹${n1(exQ1)} cr: BPaaS termination ₹35.7 cr, regulatory-penalty indemnity ₹28.4 cr, Ascensos earn-out ₹7.6 cr.`,
  'pat@Q1FY27': `−19% QoQ reported; adjusted profit ₹${n0(cr(Q1.patAdjMn))} cr.`,
  'sales@FY27E': `GAM: US$ ${pc1(BUILD[0].usdGrowth)} and rupee ${pc1(fxGrowth[0])} (₹${n1(BUILD[0].fx)} vs ₹${FX.fy26} realised).`,
  'pat@FY27E': `GAM: ${pc1((F.pat[0] / cr(FY26.patMn) - 1) * 100)} on FY26 reported, ${pc1((F.pat[0] / cr(FY26.patNormalisedMn) - 1) * 100)} on FY26 normalised; no exceptional items forecast.`,
  'pat@FY28E': 'GAM: +10% US$ growth, ~40 bp margin gain and lower interest.',
};
module.exports = { risks, glossary, statementNotes };

// AFFLE report, part 4b: risks and honest summary, glossary, statement notes (explain every big change).
const X = require('./AFFLE.ctx');
const { ruleText } = require('../../src/ratings');
const { F, A, b, n0, n1, pc1, price, eps, epsSep28, peMult, HB, HBRK, F5, FINT, OWN, SENSV, rating, buyBelow, sellAbove, Q1, FY26, FY25, AS, medTp, streetMult, streetAtOurs, mv, tpDil, OWN_D, CB } = X;
const t = 1 - AS.taxRate[1] / 100, ptPat = F.sales[1] * 0.01 * t, pmkt = price / epsSep28;
const bearMkt = Math.round(pmkt * X.SC.bear.blend.methods.find(m => m.key === 'pe').metric / 10) * 10;
const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a well-run 20% grower at a fair price; ${rating}, with the buy case resting on growth we do not yet see`,
  blocks: [
    { callout: `**What you are buying:** a founder-run ad-tech company that has grown revenue ~20% or more every year since listing and profit every year, with ₹${n0(Q1.treasuryCr)} cr of cash (Jun-2026; ~${Math.round(Q1.treasuryCr / X.mcap * 100)}% of market value), no real debt, no client above 10% and a distinctive position on phones in India and emerging markets. Against that: a falling gross margin, profit helped by capitalised software, a promoter group whose whole stake has been under a non-disposal undertaking to lenders since Jun-2026, and a "larger" acquisition coming, with ~₹1,270 cr earmarked for deals (₹825 cr of the warrant money, most of it still to be paid in, and ₹447 cr of the 2023 issue).` },
    { callout: `**What you are paying:** ${n1(price / eps[0])}x our FY27E and ${n1(price / eps[1])}x FY28E EPS (${n1(pmkt)}x Sep-28E) for ~${n1(X.epsCagrFwd)}% a year EPS growth to FY29E: below its own five-year median (${n1(HB.med)}x) and near the bottom of its history since listing. The IT sector has de-rated ${Math.abs(F5.pe).toFixed(1)}% and the internet names ${Math.abs(FINT.pe).toFixed(1)}% against their own five-year medians; Affle ${Math.abs(OWN.move).toFixed(1)}%. The rule gives ${peMult}x: a fair price, not a bargain.` },
    { callout: `**Where we differ from the street:** all five brokers we found say Buy, at 40-45x FY28E (median target ₹${n0(medTp)}; ₹${n0(streetAtOurs)} at ${streetMult}x on our FY28E EPS). Our EPS is similar for FY27E and ~2% lower for FY28E; the difference is the multiple. The street's 40-45x is close to Affle's own five-year median; our rule marks that history down by the sector's de-rating, and every rule-based variant (post-bubble window ${SENSV[1].m}x, internet set ${SENSV[2].m}x, last six months ${SENSV[3].m}x, full warrant dilution ₹${n0(tpDil)}) gives HOLD.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Growth back to 22-25% without acquisitions (RMG base effect gone; Developed Markets scaling on AdColony reach)', 'Medium', 'Q2-Q3FY27 conversions and CPCU; Developed Markets growth ex currency'],
      ['Gross margin stabilises or recovers as the premium-inventory investments pay back (management: "about a year")', 'Medium-low', 'Inventory and data costs as % of revenue'],
      ['A sensible larger acquisition: margin-accretive, at a reasonable price, funded from the cash already raised', 'Medium', 'Price paid vs target revenue and EBITDA; goodwill added'],
      ['Promoter converts the warrants in full and the bank facility is repaid', 'Medium', 'Warrant conversions; SAST encumbrance disclosures'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Google, Apple or Meta change app-store, privacy or ad-measurement rules (e.g. Android privacy changes), or AI-driven ad buying moves budgets into walled gardens', 'Medium', `Lower conversions and rates; bear case {{scen.bear.tp|inr}} on the rule, ₹${n0(bearMkt)} at today's multiple`],
      ['More verticals regulated after real-money gaming (fintech lending, gaming, crypto)', 'Medium', 'Revenue lost in the affected verticals (Affle does not disclose vertical shares); growth below 15%, as in the bear case'],
      ['Gross margin keeps falling', 'Medium', `Each 1 pt of EBITDA margin is ~₹${n1(ptPat / F.shares)} of FY28E EPS (~₹${n0(ptPat / F.shares * peMult)} a share)`],
      ['An expensive acquisition (the "larger" deal) or a write-down of goodwill (₹1,112 cr) or Bobble (₹135 cr)', 'Medium', 'Lower ROE; dilution if paid in shares'],
      ['Promoter stress: lenders to AGPL enforce the non-disposal undertaking', 'Low', 'Forced selling or a pledge; overhang on the stock'],
      ['Rupee strengthens', 'Low', 'Part of the recent CPCU rise reverses (Developed Markets ~28% of revenue)'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Levels:** on our target the stock is a BUY below ~₹${n0(buyBelow)}, a HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, and a SELL above ~₹${n0(sellAbove)}; it closed at ₹${n0(price)} on 30-Sep-2026.`,
      `**Biggest swing factor: growth.** Each 1x on Sep-28E EPS is ~₹${n0(epsSep28)} a share; each 1 pt of extra revenue growth a year in FY27-29E adds ~2% to Sep-28E EPS (~₹${n0(0.02 * epsSep28 * peMult)} a share at ${peMult}x).`,
      `**Cross-checks:** EV/EBITDA ₹${n0(mv('ev').value)} (close to the target); DCF ₹${n0(mv('dcf').value)} (far below: cash flows after capitalised software and working capital do not support the price).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Revenue growth FY26 / Q1FY27', v: `+19.5% / +${Q1.yoyPct}%`, d: `conversions +16.1% / +15.8%` },
      { k: 'Gross margin', v: `${n1(100 - Q1.inventoryPct)}%`, d: 'Q1FY27; 39.1% in FY25' },
      { k: 'Promoter stake', v: `${OWN_D.jun26.promoters}%`, d: 'under a non-disposal undertaking' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(pmkt)}x`, d: `rule ${peMult}x; street ~${streetMult}x FY28E` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['CPCU (cost per converted user)', 'Affle\'s pricing model: the advertiser pays only when a user completes an agreed action (install, registration, purchase).'],
      ['Conversion', 'One such completed action; Affle reports the number per quarter and the average price (CPCU rate).'],
      ['Inventory and data costs', 'What Affle pays publishers, phone makers, telecom operators and exchanges for ad space, plus data and cloud costs.'],
      ['Gross margin', 'Revenue less inventory and data costs, as % of revenue.'],
      ['DSP / SSP', 'Demand-side platform (software that buys ad space for advertisers) / supply-side platform (sells it for publishers).'],
      ['OEM / on-device', 'Original equipment manufacturer (the phone maker) / ads and app suggestions placed in the phone\'s own screens and app store.'],
      ['Walled gardens', 'Google, Meta, Amazon and similar platforms that own both users and ad measurement.'],
      ['RMG', 'Real-money gaming (online games played for cash), banned with its advertising in India in Aug-2025.'],
      ['CTV / DOOH', 'Connected TV / digital out-of-home screens (billboards, malls).'],
      ['Capitalised development', 'Software development cost booked as an asset (then amortised) rather than expensed.'],
      ['Contract assets', 'Revenue earned but not yet billed.'],
      ['QIP / preferential issue / warrants', 'Share sale to institutions / to named investors / the right to buy shares later at a fixed price (25% paid up front).'],
      ['Non-disposal undertaking (NDU)', 'A promise to lenders not to sell or pledge shares; disclosed as an encumbrance.'],
      ['P/E, EV/EBITDA, Sep-28E', 'Share price ÷ EPS; enterprise value ÷ EBITDA; Sep-28E = half FY28E plus half FY29E, the 12-month-forward earnings in September 2027.'],
      ['Sector factor', 'The median move of the nine IT peers\' trailing P/E from their own five-year median to the as-of date; applied to the company\'s own median (PLAYBOOK 7c).'],
      ['Regime break', 'A lasting change in the multiple the market pays; flagged here because the five-year window starts at the 2021-22 ad-tech peak.'],
      ['DCF / cost of equity', `Discounted cash-flow valuation; the cost of equity (${n1(X.V.ke)}% here) is the return investors require.`],
    ], source: 'GAM Research' } },
  ],
};
const statementNotes = {
  'sales@FY21': '+55%: Covid lifted app use and e-commerce; Mediasmart and Appnext consolidated.',
  'pat@FY21': '+105%: revenue +55% and other income Rs42 cr (Rs6 cr in FY20).',
  'sales@FY22': '+109%: Jampp (from Jul-2021) and full years of Appnext and Mediasmart; conversions 105 m to 195 m.',
  'ebitdaMargin@FY22': '19.7% (-5.4 pts): lower-margin Developed Markets platforms consolidated.',
  'sales@FY24': '+28.5%: YouAppi added; conversions 313 m.',
  'dep@FY24': '+47%: amortisation of acquired and capitalised technology.',
  'sales@FY26': `+19.5%: ${FY26.conversionsM} m conversions (+16.1%) at Rs${FY26.cpcuRs} (+2.5%); RMG ban from Aug-2025.`,
  'ebitdaMargin@FY26': `22.5% (+1.2 pts): employee and other costs down to 15.5% of revenue; gross margin down to 38.0%.`,
  'otherIncome@FY26': `Rs78 cr (FY25 Rs94 cr): no fair-value gains (FY25 Rs19.9 cr); deposit interest and fund gains Rs66 cr.`,
  'sales@Q1FY27': `+20.4% YoY: ${Q1.conversionsM} m conversions (+15.8%) at Rs${Q1.cpcuRs} (+3.8%).`,
  'sales@FY27E': `GAM: conversions +${CB.conversionsGrowthPct[0]}%, CPCU +${CB.cpcuGrowthPct[0].toFixed(1)}%.`,
  'ebitdaMargin@FY27E': 'GAM: gross margin ~37% (Q1 36.8%); fixed costs grow slower than revenue.',
  'pat@FY27E': `GAM: +${n1((F.pat[0] / A.pat[b] - 1) * 100)}% on FY26.`,
  'otherIncome@FY27E': 'GAM: 4.3% on opening net treasury (Rs1,777 cr) + warrant money Rs11 cr + FX Rs6 cr + other Rs2 cr.',
};
module.exports = { risks, glossary, statementNotes };

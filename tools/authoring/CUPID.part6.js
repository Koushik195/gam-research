// Cupid report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./CUPID.ctx');
const { ruleText } = require('../../src/ratings');
const { F, AS, n0, n1, n2, pc1, price, MULT, ALT, FM, rating, buyBelow, sellAbove, epsSep, sector, tpAt, Q1, FY26, BS, INV, mv, V, C } = X;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a real niche franchise in a genuine up-cycle, at a price no yardstick we have supports; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** one of very few WHO/UNFPA-prequalified makers of both male and female condoms, with test kits and a young Indian FMCG range, net cash of ~₹${n0(BS.cash + BS.nonCurrentInvestments - BS.borrowings - BS.lease)} cr (Mar-2026, before ~₹162 cr went into Baazar Style and GII), and profit that rose from ₹${n0(C.fy25.pat)} cr to ₹${n0(FY26.pat)} cr in a year and ₹${n1(Q1.pat)} cr in Q1FY27. Against that: tender-driven, concentrated revenue; cash conversion of ~${Math.round(FY26.cfo / FY26.ebitda * 100)}% of EBITDA; growth plans that lean on a partner retailer and a plant that is not yet built.` },
    { callout: `**What you are paying:** ₹${n1(price)}, ${n1(X.trailPe)}x trailing, ${n1(X.fwdNow)}x our FY28E and ${n1(X.sepNow)}x Sep-28E EPS, after a ${Math.round(X.mult5y)}-fold rise since April 2021. The house rule (own forward median ${n1(FM.median)}x moved ${pc1(sector)} with the FMCG set) gives ${MULT.base}x and {{dcf.tp|inr}}. The price implies that management's FY29 targets are met and that the multiple stays above 100x after that.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Q2-Q4 FY27 revenue and margin track guidance (₹725-750 cr; 38%+ margin)', 'Medium', 'Quarterly revenue above ₹180 cr; margin above 36%'],
      ['Baazar Style channel sells at scale', 'Medium', 'FMCG revenue disclosed separately; ~₹150 cr in FY27'],
      ['Nitrile female condom prequalified', 'Low in 12 months', 'Prequalification filing and approval'],
      ['Cash conversion improves', 'Medium', 'Operating cash flow above 70% of EBITDA'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['A tender gap, a lost re-bid or a donor budget cut', 'Medium', 'Revenue can fall sharply in a year: FY21-22 revenue fell 11% and 7%'],
      ['Rupee strengthens; export price increase reverses', 'Medium', 'Margin back toward FY24-25 levels (23-29%)'],
      ['Baazar Style share price falls further', 'Medium', 'Book value and OCI hit (₹42.5 cr in Q1FY27); cash tied up if the remaining warrants are converted'],
      ['Flows reverse after index inclusion; retail-heavy register', 'Medium', 'Price can move far below fundamentals as well as above'],
      ['Governance: inconsistent pledge disclosure, MD also chairs the board', 'Low-medium', 'Discount to any multiple'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating is not close.** On our numbers the stock would be HOLD only below ~₹${n0(sellAbove)} and BUY below ~₹${n0(buyBelow)}. A half-turn on the multiple is ~₹${n1(epsSep.base * 0.5)} a share.`,
      `**What would change our mind (up):** two more quarters that confirm guidance with cash conversion improving; we would then lift FY28-29E towards the bull case ({{scen.bull.tp|inr}}). Even our bull case on the post-change-of-control window (${ALT.coc}x) is ~₹${n0(ALT.coc * epsSep.bull)}.`,
      `**What would change our mind (down):** a quarter below ₹120 cr of revenue, or a large Baazar Style warrant conversion funded with debt. We would then cut towards the bear case ({{scen.bear.tp|inr}}).`,
      `**Honest caveat:** the rule-based target treats today's Cupid as the 2021-23 company. We show the post-break windows (₹${n0(tpAt(ALT.coc))} to ₹${n0(tpAt(ALT.last12))}) so the reader can see that the conclusion does not depend on that choice.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Revenue growth', v: `+${Math.round((FY26.revenue / C.fy25.revenue - 1) * 100)}% in FY26`, d: `+${Math.round((Q1.revenue / Q1.revenueLy - 1) * 100)}% in Q1FY27; flat for six years before` },
      { k: 'EBITDA margin', v: `${Q1.ebitdaMarginPct}% in Q1FY27`, d: `22.7% FY25 · ${FY26.ebitdaMarginPct}% FY26 · ${n1(F.ebitdaMargin[1])}% FY28E` },
      { k: 'Cash conversion', v: `${Math.round(FY26.cfo / FY26.ebitda * 100)}% of EBITDA`, d: 'FY26 operating cash flow ₹46 cr' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(X.sepNow)}x`, d: `own forward median since 2021: ${n1(FM.median)}x; FMCG ${pc1(sector)}` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['WHO/UNFPA prequalification', 'Approval by the World Health Organization and the UN Population Fund that a factory\'s product meets their standard; only prequalified suppliers can sell into UN-funded programmes.'],
      ['UNFPA, PFSCM, Global Fund', 'The UN Population Fund; the Partnership for Supply Chain Management (a procurement agent for donor programmes); the Global Fund to Fight AIDS, Tuberculosis and Malaria.'],
      ['Tender', 'A competitive bid to supply a fixed quantity at a fixed price, often over several years.'],
      ['Nitrile', 'A synthetic rubber; used for latex-free condoms. Natural-rubber latex (NRL) is the traditional material.'],
      ['IVD kit', 'In-vitro diagnostic kit: a rapid test on a blood or urine sample (pregnancy, HIV, hepatitis B, syphilis, malaria, dengue).'],
      ['CE-IVDR', 'The EU In-Vitro Diagnostic Regulation; CE marking under it allows sale in the European Economic Area.'],
      ['Warrant', 'A right to buy new shares at a fixed price within a period (18 months for preferential warrants in India); 25% is usually paid upfront.'],
      ['OCI', 'Other comprehensive income: gains and losses (here on equity investments) that go to net worth without passing through profit.'],
      ['FVTPL', 'Fair value through profit or loss: investments marked to market through the P&L (part of FY26 other income).'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation; here before other income.'],
      ['One-year-forward P/E', 'Share price divided by EPS for the next full financial year.'],
      ['Sep-28E', 'The twelve months to September 2028: half FY28E plus half FY29E.'],
      ['Sector move / factor', 'How far the FMCG peer set trades above or below its own five-year median P/E on 30-Sep-2026.'],
      ['DCF', 'Discounted cash flow: the present value of future free cash flow.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY20': 'A one-year spike in tender supply; revenue fell back in FY21-22.',
  'ebitdaMargin@FY22': '17%: the low point of the tender cycle.',
  'otherIncome@FY25': 'Higher cash after the FY24 warrant issue (interest and fair-value gains).',
  'sales@FY26': '+95%: exports +122% (₹93.6 cr to ₹208.1 cr); FMCG ₹84 cr.',
  'otherIncome@FY26': 'Includes ₹14.4 cr of fair-value and currency gains on investments.',
  'pat@FY26': 'Record; ₹108.3 cr standalone (₹108.2 cr consolidated).',
  'cfo@FY26': 'Only ~39% of EBITDA: receivables and inventory up.',
  'sales@Q1FY27': '+159% y/y; a minimum 10% export price increase.',
  'otherIncome@Q1FY27': 'Down from ₹12 cr: cash moved into Baazar Style and GII.',
  'capex@FY27E': 'Palava plant; no budget disclosed (our assumption).',
};

module.exports = { risks, glossary, statementNotes };

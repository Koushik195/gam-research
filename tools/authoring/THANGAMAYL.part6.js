// Thangamayil Jewellery report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./THANGAMAYL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, AS, n0, n1, pc1, price, MULT, ALT, HA, POST, OWN12, rating, buyBelow, sellAbove, bob, epsSep, sectorDr, tpAt, sa, Q1, FY26, BS } = X;
const r10 = v => Math.round(v / 10) * 10;
const tax = (Array.isArray(AS.taxRate) ? AS.taxRate[1] : AS.taxRate) / 100;
const epsPerMargin = F.sales[1] * 0.001 * (1 - tax) / F.shares; // 10bp of EBITDA margin, FY28E
const epsPerRev = F.sales[1] * 0.01 * F.ebitdaMargin[1] / 100 * (1 - tax) / F.shares; // 1% of revenue at the same margin

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good jeweller priced for FY26 to repeat; ${rating} on the rule, with a flag`,
  blocks: [
    { callout: `**What you are buying:** a low-cost Tamil Nadu jeweller with ${FY26.customersLakh} lakh customers, inventory turns of ${FY26.inventoryTurns}x, an A+ rating and ₹${n0(BS.customerAdvances)} cr of customer advances funding its stock. FY26 EPS tripled to ₹${n1(sa('FY26').eps)}, mostly on a 58% rise in the gold price; grams grew ${FY26.goldVolumeGrowthPct}%. Q1FY27 grams grew ${Math.round((Q1.goldKg / Q1.goldKgQ1FY26 - 1) * 100)}% and management said Q2 started with no improvement after the duty rise.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(X.sepNow)}x Sep-28E EPS, against ${n1(HA.med)}x since 2021. The house rule (own median moved ${pc1(sectorDr)} with listed jewellers and retailers) gives ${MULT.base}x and {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. **Flag:** the median is low partly because the market did not foresee FY26's earnings. On the post-break window (${n1(POST.med)}x since Apr-2025, ${ALT.post}x after the peers' move) the stock is worth ~₹${n0(tpAt(ALT.post))}; on the last 12 months (${n1(OWN12.med)}x) ~₹${n0(tpAt(ALT.last12))}; DCF ₹${n0(X.mv('dcf').value)}. All are SELL; only BOBCAPS's 35x (₹${n0(bob.tp)}) is above the price.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Grams grow 10%+ through the Diwali and wedding season despite the 15% duty', 'Medium', 'Q3FY27 grams (BOBCAPS) and SSSG'],
      ['Chennai stores reach heartland productivity', 'Medium', 'Revenue per store; Chennai revenue (₹1,485 cr in FY26)'],
      ['Margins hold at 6%+ without inventory gains', 'Low-Medium', 'Gross margin and any disclosed inventory gains each quarter'],
      ['Gold stays high or rises again', 'Unknown', 'We do not forecast the gold price'],
      ['A duty cut or easier rules on gold savings schemes', 'Low', 'Budget (Feb-2027); scheme regulation'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Volumes shrink in FY27 (duty, affordability, war, remittances)', 'Medium-High', `Each 1% of FY28E revenue ≈ ₹${n1(epsPerRev)} of EPS, ~₹${n0(r10(epsPerRev * MULT.base))} a share at ${MULT.base}x`],
      ['Gold falls and inventory gains turn to losses on the unhedged slice', 'Medium', `Each 10bp of EBITDA margin ≈ ₹${n1(epsPerMargin)} of FY28E EPS (~₹${n0(r10(epsPerMargin * MULT.base))} a share)`],
      ['Chennai competition: Tanishq, Kalyan\'s new Tamil Nadu brand, Lalithaa, Saravana', 'Medium-High', 'Slower ramp-up of nine new stores, each needing ~₹100 cr'],
      ['Scheme advances stop growing or rules tighten', 'Medium', `₹${n0(BS.customerAdvances)} cr of advances fund ~${Math.round(BS.customerAdvances / BS.inventories * 100)}% of stock; replacing them needs debt`],
      ['Customs matter and tax demands', 'Low', 'Small against net worth (note 34, note 40)'],
      ['The market re-rates to the long-run median', 'Medium', `At ${MULT.base}x the stock is worth {{dcf.tp|inr}}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating is a multiple call, and a flagged one.** Our Sep-28E EPS (₹${n1(epsSep.base)}) is ${Math.round((1 - epsSep.base / bob.eps.basis) * 100)}% below BOBCAPS's; our ${MULT.base}x is a little over a third of its 35x. On our target the stock would be a BUY below ~₹${n0(buyBelow)} and a SELL above ~₹${n0(sellAbove)}.`,
      `**Which value we would underwrite:** the post-break window, ~₹${n0(tpAt(ALT.post))} (${ALT.post}x), because it prices Thangamayil as the market has since FY26 made the business bigger. It is still ${Math.round((1 - tpAt(ALT.post) / price) * 100)}% below the share price.`,
      `**What would change our mind:** gold grams growing 12%+ through FY27 with margins at 6% and no inventory gains would support BOBCAPS's earnings path; HOLD needs ~${n1(price * 0.95 / epsSep.base)}x our Sep-28E EPS.`,
      `**Biggest swing factor:** the multiple. Each 5x of P/E is ~₹${n0(r10(5 * epsSep.base))} a share; each 1% of revenue ~₹${n1(epsPerRev)} of FY28E EPS.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Revenue FY25 → FY26', v: `₹${n0(sa('FY25').revenue)} → ${n0(sa('FY26').revenue)} cr`, d: `gold grams +${FY26.goldVolumeGrowthPct}%, gold price ~+${FY26.goldPriceRisePct}%` },
      { k: 'EBITDA margin FY25 → FY26', v: `${n1(sa('FY25').marginPct)}% → ${n1(sa('FY26').marginPct)}%`, d: `Q1FY27 ${Q1.adjEbitdaMarginPct}% before inventory gains (BOBCAPS)` },
      { k: 'Q1FY27 gold grams', v: `+${Math.round((Q1.goldKg / Q1.goldKgQ1FY26 - 1) * 100)}%`, d: `realisation +${Math.round((Q1.realisationPerGram / Q1.realisationQ1FY26 - 1) * 100)}%` },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(X.sepNow)}x`, d: `own median since 2021: ${n1(HA.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Gold metal loan (GML)', 'Gold borrowed from a bank and repaid in gold, at a low interest rate (2.65-2.90% for Thangamayil); because the debt moves with the gold price it hedges the stock it funds.'],
      ['Customer advances / savings schemes', 'Money (or old gold) customers pay in advance, usually monthly, to buy jewellery later; a cheap source of funding for the jeweller.'],
      ['Realisation per gram', 'Revenue from gold jewellery divided by grams sold; it moves with the gold price and making charges.'],
      ['Inventory gains', 'Extra profit when gold bought or borrowed earlier is sold after a price rise (losses when it falls).'],
      ['Inventory turns', 'Revenue (or cost of sales) divided by average inventory: how many times a year the stock is sold.'],
      ['SSSG', 'Same-store sales growth: sales growth, in value, of stores open in both periods.'],
      ['Studded jewellery', 'Jewellery set with diamonds or other stones; higher margin than plain gold.'],
      ['Hallmarking', 'Compulsory purity certification of gold jewellery by the Bureau of Indian Standards.'],
      ['P/E, EV/EBITDA', 'Share price ÷ earnings per share; enterprise value (market value plus net financial debt, gold loans left out) ÷ EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade below (or above) their own five-year median P/E on the valuation date.'],
      ['Earnings break', 'A step change in earnings (here FY26) that makes a long-run P/E median a weaker guide.'],
      ['DCF / cost of equity', 'Discounted cash flow valuation; the cost of equity is the required annual return used to discount future cash.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '+8%: Covid lockdowns, offset by higher gold prices; margins lifted by inventory gains.',
  'pat@FY22': '₹39 cr: margins fell back to 3.9% after FY21\'s gains.',
  'sales@FY25': '+28%; rights issue of ₹507.8 cr (Feb-Mar 2025) funded the stock build.',
  'sales@FY26': '+73%: gold grams +12.3%, gold price ~+58%; Chennai revenue ₹1,485 cr.',
  'pat@FY26': '+196%: gross margin 10.81% (FY25 8.76%), part of it gold-price gains on inventory (not disclosed in total).',
  'pat@Q2FY25': 'Operating loss quarter; cause not documented in sources we read (gap).',
  'sales@Q3FY26': '+112%: festive and wedding season at record gold prices; SSSG 61%.',
  'sales@Q1FY27': '+71%: grams +9%, realisation +52%; import duty rose to 15% on 13-May-2026.',
  'pat@Q1FY27': '+86%; ₹31 cr of inventory gains (BOBCAPS); EBITDA margin 4.1% without them.',
  'sales@FY27E': 'GAM: grams +10%, price per gram ~+16% (H2FY27 near H2FY26 levels).',
  'sales@FY28E': 'GAM: grams +14% as ~10 stores a year are added; price per gram +6%.',
};

module.exports = { risks, glossary, statementNotes };

// ABLBL report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./ABLBL.ctx');
const { ruleText } = require('../../src/ratings');
const { C, F, AS, n0, n1, pc1, price, evMULT, MULT, ALT, EVS, rating, buyBelow, sellAbove, medTp, mo, hs, ebSep, shares, secEv, ownEv, tpEv, evSepNow, Q1, sa } = X;
const r5 = v => Math.round(v / 5) * 5;
const perTurn = ebSep / shares; // ₹ a share per 1x of EV/EBITDA
const epsPerMargin = F.sales[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.shares; // 10bp of EBITDA margin, FY28E
const tpPerMargin = F.sales[1] * 0.001 * evMULT.base / shares; // 10bp of margin through EV/EBITDA
const tpPerRev = F.sales[1] * 0.01 * F.ebitdaMargin[1] / 100 * evMULT.base / shares; // 1% of revenue at the same margin

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a strong brand house priced for no improvement; ${rating} on the rule, with a de-rating flag`,
  blocks: [
    { callout: `**What you are buying:** four of India's best-known menswear brands (Louis Philippe, Van Heusen, Allen Solly, Peter England), ${n0(C.business.stores.Jun26)} stores, ~20% segment EBITDA margins in Lifestyle Brands, and a growing but barely profitable Emerging Business (Reebok, Van Heusen Innerwear, American Eagle). Revenue grew ${n1((sa('FY26').revenue / sa('FY25').revenue - 1) * 100)}% in FY26 and 10-12% a year in each of the last three quarters. Against that: after store leases and interest the business generated only ₹${n0(X.fcfAfterLeases('FY26'))} cr of cash in FY26, and it carries ₹${n0(C.balanceMar26.bankDebt)} cr of bank debt and ₹${n0(C.balanceMar26.leaseTotal)} cr of lease liabilities.` },
    { callout: `**What you are paying:** ${n1(evSepNow)}x our Sep-28E EV/EBITDA (leases as debt) and ${n1(X.peSepNow)}x Sep-28E EPS, against ${n1(EVS.med)}x since Oct-2025. The house rule (own median moved ${pc1(secEv)} with listed retailers) gives ${evMULT.base}x and {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. **Flag:** ABLBL has de-rated ${pc1(ownEv)} against ${pc1(secEv)} for peers, so part of the fall is stock-specific; on its own move the stock is worth ~₹${n0(tpEv(ALT.evOwn))}, about today's price. The DCF (₹{{dcf.blend.methods.2.value|num}}) is far below, because lease-funded growth converts little to cash.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Double-digit revenue growth holds through the festive and wedding season', 'Medium-High', 'Q2-Q3FY27 retail LTL (8% in Q1) and wholesale after the billing shift'],
      ['Emerging Business margins rise from ~4% toward high single digits', 'Medium', 'Segment EBITDA each quarter; innerwear break-even'],
      ['Gross margin holds despite 3-4% cost inflation', 'Medium', 'Gross margin (~61% in Q1, −155 bp y/y)'],
      ['Working capital released and bank debt falls', 'Medium', `Inventory (₹${n0(C.balanceMar26.inventories)} cr at Mar-26) and net debt each half`],
      ['The inherited GST demand is quashed', 'Medium', 'Karnataka High Court writ (filed 30-Apr-2026)'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Menswear demand stays soft; value fashion and quick commerce take share', 'Medium', `Each 1% of FY28E revenue ≈ ₹${n1(tpPerRev)} a share at ${evMULT.base}x`],
      ['Cost inflation not passed on; gross margin falls further', 'Medium', `Each 10bp of EBITDA margin ≈ ₹${n1(epsPerMargin)} of FY28E EPS, ~₹${n1(tpPerMargin)} a share`],
      ['Store openings fall short or new stores mature slowly', 'Medium', 'Higher lease and depreciation costs ahead of revenue'],
      ['ABLBL pays the ₹272 cr GST demand inherited from ABFRL', 'Low (management: remote)', `~₹${n1(272 / X.SHARES)} a share before tax`],
      ['The de-rating continues (stock-specific discount persists)', 'Medium', `At ${ALT.evOwn}x (own move) ~₹${n0(tpEv(ALT.evOwn))}; each 1x of EV/EBITDA ≈ ₹${n0(perTurn)} a share`],
      ['Related-party flows or shared leadership with ABFRL work against ABLBL holders', 'Low', 'Related-party sales and reimbursements (AR note 45)'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating is a multiple call, and a flagged one.** Our Sep-28E earnings are close to MOSL's (EPS within 5% each year); our target is below every standing broker target (median ₹${n0(medTp)}) because we apply a post-Ind AS multiple that already carries this year's de-rating. On today's numbers the stock is a BUY below ~₹${n0(buyBelow)}, a HOLD up to ~₹${n0(sellAbove)} and a SELL above.`,
      `**What would change our mind:** if retail LTL drops back to low single digits or gross margin keeps falling through H2FY27, the own-move multiple (~${ALT.evOwn}x) is the right anchor; that would make the stock a HOLD at today's price.`,
      `**Biggest swing factor:** the multiple. Each 1x of EV/EBITDA is ~₹${n0(perTurn)} a share (${n1(perTurn / price * 100)}% of the price).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Revenue FY26 (standalone)', v: `₹${n0(sa('FY26').revenue)} cr`, d: `FY29E ₹${n0(F.sales[2])} cr on our numbers` },
      { k: 'Q1FY27 retail LTL', v: `${Q1.ltl.overall}%`, d: `Lifestyle ${Q1.ltl.lifestyle}%, Emerging ${Q1.ltl.emerging}%` },
      { k: 'Cash after leases and interest, FY26', v: `₹${n0(X.fcfAfterLeases('FY26'))} cr`, d: `operating cash ₹${n0(C.cashflow.FY26.cfo)} cr` },
      { k: 'EV ÷ our Sep-28E EBITDA', v: `${n1(evSepNow)}x`, d: `own median since Oct-2025: ${n1(EVS.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Demerger / record date', 'ABFRL split off its Madura Fashion & Lifestyle division into ABLBL; every ABFRL shareholder on the record date (22-May-2025) got one ABLBL share per ABFRL share.'],
      ['Lifestyle Brands / Emerging Business', 'Management\'s two segments: the four main menswear brands; and Reebok, Van Heusen Innerwear and American Eagle.'],
      ['LTL', 'Like-to-like growth: sales growth of stores open in both periods.'],
      ['EBO / MBO / SIS', 'Exclusive brand outlet / multi-brand outlet / shop-in-shop counter inside a department store.'],
      ['Ind AS 116 / right-of-use asset', 'Accounting rule that puts leased stores on the balance sheet; rent becomes depreciation plus interest, so EBITDA excludes it.'],
      ['Pre-Ind AS EBITDA', 'EBITDA after deducting store rent as if Ind AS 116 did not apply; brokers use it for ABLBL. Our model uses post-Ind AS EBITDA and counts leases as debt.'],
      ['P/E, EV/EBITDA', 'Share price ÷ earnings per share; enterprise value (market value plus bank debt and lease liabilities, less cash) ÷ EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade below (or above) their own median multiple over the same window, on the valuation date.'],
      ['Regime break / de-rating', 'A lasting change in how the market prices a stock, which makes its own past median a weaker guide.'],
      ['SOTP', 'Sum of the parts: each segment valued separately and added up.'],
      ['DCF / cost of capital', 'Discounted cash flow valuation; the cost of capital is the required annual return used to discount future cash.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY25': 'First year of the demerged business (accounts from the appointed date, 1-Apr-2024).',
  'pat@FY25': `Includes a ₹${n0(-C.fy25.standalone.exceptional)} cr exceptional charge (restructuring of a business unit).`,
  'pat@FY26': `Includes a ₹${n0(-C.fy26.standalone.exceptional)} cr Labour Code gratuity charge; consolidated PAT ₹${n0(C.fy26.consolidated.pat)} cr.`,
  'otherIncome@FY26': 'Screener nets the exceptional charge into other income; reported other income was ₹84 cr, half of it notional.',
  'interest@FY25': 'Screener\'s annual figure; audited standalone finance cost was ₹377 cr (the four quarters add to ₹378 cr).',
  'interest@FY26': 'Screener\'s annual figure; audited standalone finance cost was ₹356 cr (the four quarters add to ₹356 cr), our base for FY27E.',
  'sales@Q3FY26': 'Festive and wedding quarter; strongest of the year.',
  'pat@Q2FY25': 'Loss: Screener nets most of FY25\'s ₹98 cr restructuring charge into this quarter\'s other income (−₹78 cr).',
  'sales@Q4FY26': '+11%: Lifestyle Brands +11% (₹1,829 cr vs ₹1,644 cr), Emerging Business +17%; retail LTL 6% (Q4 presentation).',
  'pat@Q4FY26': 'Includes ~₹8 cr of further Labour Code charges (Q4 presentation).',
  'sales@Q1FY27': `+${Math.round((Q1.standalone.revenue / 1840 - 1) * 100)}%: retail LTL ${Q1.ltl.overall}%; 10-15 days of wholesale billing moved into Q2.`,
  'sales@FY27E': 'GAM: Lifestyle Brands +9%, Emerging Business +17%; 150-200 net new stores.',
  'ebitdaMargin@FY27E': 'GAM: operating leverage offsets 3-4% cost inflation.',
};

module.exports = { risks, glossary, statementNotes };

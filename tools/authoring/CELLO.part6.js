// Cello World report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./CELLO.ctx');
const { F, AS, n0, n1, pc1, price, MULT, rating, ruleText, buyBelow, sellAbove, medTp, epsSep, tpAt, Q1, FY26, netCash26 } = X;
const XM = X.X, HB = XM.HB, S = XM.SENS;
const r10 = v => Math.round(v / 10) * 10;
const epsPerPt = F.sales[1] * 0.01 * (1 - AS.taxRate[1] / 100) / F.shares; // 1 pt of FY28E EBITDA margin
const epsPerRev = F.sales[1] * 0.01 * F.ebitdaMargin[1] / 100 * (1 - AS.taxRate[1] / 100) / F.shares; // 1% of FY28E revenue at the same margin

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a strong franchise in a growth pause; the rule says ${rating}, but the target needs the market to pay again for growth`,
  blocks: [
    { callout: `**What you are buying:** a leading Indian brand (Cello) in plastic, glass and steel housewares, with a writing-instruments arm that has its Cello pen brand back since Q4FY26 and a moulded-furniture business. Gross margin is ~50-55%, ~77% of revenue is made in its own 14 plants, and net cash is ~₹${n0(r10(netCash26))} cr. Against that: revenue growth of 7-9% since FY24 and flat in Q1FY27, EBITDA margin down from 25.5% (FY24) to ${n1(FY26.ebitdaExOI / FY26.revenue * 100)}% (FY26) and ${n1(Q1.ebitdaExOI / Q1.revenue * 100)}% (Q1FY27) while the new glass and steel plants fill, the Cello brand owned by a promoter firm, and press reports of a promoter stake sale in Mar-2026 and Aug-2026 (the company called the August one speculative).` },
    { callout: `**What you are paying:** ${n1(X.fwd27)}x our FY27E, ${n1(X.fwdNow)}x FY28E and ${n1(X.sepNow)}x Sep-28E EPS, against a ${n1(HB.med)}x forward median since Dec-2023. The house rule (own median moved ${pc1(XM.FACTOR.pe)} with the peers) gives ${MULT.base}x and {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. Our honest view is that this overstates the upside: the median was set when the stock was a newly listed 25%+ grower; the last 12 months give ~₹${n0(tpAt(S.last12m))}, the street median is ₹${n0(medTp)}, and the DCF is only ₹${n0(X.mv('dcf').value)}. Even the cautious rows sit above ₹${n0(price)}, which is why we stay positive, but the size of the upside depends on a re-rating that may not come.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Glass plant utilisation rises from ~60% towards 75-80%', 'Medium', 'Management commentary; consumerware gross margin (55.0% in Q1FY27)'],
      ['Steel bottle plant ramps up (8 lines; peak revenue ~₹300 cr)', 'Medium', 'Consumerware growth; import share'],
      ['Cello pens scale profitably (writing +52% in Q1FY27 at a lower margin)', 'Medium-High', 'Writing-instruments gross margin back towards 58%'],
      ['Consumerware growth returns to ~10% after the Apr-May 2026 price rises', 'Medium', 'Quarterly segment sales; general-trade inventory'],
      ['Cash used for a sensible acquisition or higher payout', 'Low-Medium', 'Capital-allocation statements (buyback not preferred)'],
    ], source: 'GAM Research; Q4FY26 and Q1FY27 calls' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['The market keeps Cello at ~20-23x (the last 12 months; brokers 22-23x)', 'Medium-High', `At ${S.last12m}x our Sep-28E EPS gives ~₹${n0(tpAt(S.last12m))}; at the bear ${MULT.bear}x ~₹${n0(tpAt(MULT.bear))} on base EPS (bear case {{scen.bear.tp|inr}} with lower EPS)`],
      ['Margins stay near 19-20% (Chinese glassware dumping, gas costs ~80% higher in Q1FY27)', 'Medium', `Each point of FY28E EBITDA margin ≈ ₹${n1(epsPerPt)} of EPS (~₹${n0(r10(epsPerPt * MULT.base))} a share at ${MULT.base}x)`],
      ['Growth stays at ~5% (weak general trade, quick-commerce price pressure)', 'Medium', `Each 1% of FY28E revenue ≈ ₹${n1(epsPerRev)} of EPS, ~₹${n0(r10(epsPerRev * MULT.base))} a share`],
      ['A change of control or a large promoter sale (press reports in Mar and Aug 2026; the company called the Aug report speculative)', 'Low-Medium', 'Could add supply to a 25% float or bring an open offer; outcome unknowable'],
      ['Related-party terms: brand owned by promoter firm CPIW, ₹25.5 cr of rent to promoter entities', 'Low', 'Terms could move against minorities; watch royalty and rent'],
      ['Cash idles (~₹710 cr earning ~7%) or goes to a poor acquisition', 'Medium', 'ROE stays ~13%; a weak deal would hurt the multiple'],
    ], source: 'GAM Research; company filings and calls; press reports as cited in the governance section' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The call rests on the multiple recovering to ${MULT.base}x.** That is ~${Math.round((1 - MULT.base / HB.med) * 100)}% below Cello's own median but ~${Math.round(MULT.base - 22.5)}x above the brokers' 22-23x and well above the ${n1(X.sepNow)}x paid today. On today's numbers the stock would be a HOLD above ~₹${n0(buyBelow)} and a SELL above ~₹${n0(sellAbove)}.`,
      `**What would change our mind:** if Q2-Q3 FY27 show no recovery in consumerware growth or margin, we would cut FY28E and the case for any re-rating; the last-12-months multiple (${S.last12m}x, ~₹${n0(tpAt(S.last12m))}) would then be the better guide. That alone still leaves a BUY, but a further ~10% cut to Sep-28E EPS at that multiple would take the value below ~₹${n0(Math.round(price * 1.15 / 5) * 5)}, a HOLD.`,
      `**Biggest swing factor:** the multiple. Each 5x of P/E is ~₹${n0(r10(5 * epsSep.base))} a share; each point of FY28E margin ~₹${n0(r10(epsPerPt * MULT.base))}.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Revenue FY24 → FY26', v: `₹${n0(X.sa('FY24').revenue)} → ${n0(FY26.revenue)} cr`, d: `Q1FY27 ₹${n0(Q1.revenue)} cr, flat YoY; FY29E ₹${n0(F.sales[2])} cr on our numbers` },
      { k: 'EBITDA margin (ex other income)', v: `${n1(FY26.ebitdaExOI / FY26.revenue * 100)}% FY26`, d: `25.5% in FY24; ${n1(Q1.ebitdaExOI / Q1.revenue * 100)}% in Q1FY27` },
      { k: 'Net cash (Mar-2026)', v: `₹${n0(r10(netCash26))} cr`, d: '~10% of market value; after the ₹737 cr QIP (Jul-2024)' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(X.sepNow)}x`, d: `own median since Dec-2023: ${n1(HB.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Consumerware', 'Cello\'s housewares segment: plastic and steel bottles and containers, insulated ware, glassware and opalware, cookware and cleaning aids.'],
      ['Writing instruments', 'Pens, markers and stationery sold as Unomax and, since Q4FY26, Cello (the brand bought back from BIC by the promoters\' firm).'],
      ['Moulded furniture', 'Injection-moulded plastic chairs and tables, and some steel and panel furniture.'],
      ['Opalware', 'Heat-resistant white glass tableware, made by Cello at Daman.'],
      ['General trade / modern trade', 'Neighbourhood shops and distributors / supermarket and hypermarket chains.'],
      ['Quick commerce', 'App-based delivery in 10-30 minutes (Blinkit, Zepto, Instamart).'],
      ['CPIW', 'Cello Plastic Industrial Works, a promoter-group firm that owns the Cello trademark used by the company.'],
      ['Scheme of arrangement (2026)', 'The NCLT-approved demerger and amalgamation that brought Wim Plast\'s businesses into Cello World, issuing 46.5 lakh new shares (effective 27-May-2026).'],
      ['QIP / OFS', 'Qualified institutional placement (new shares sold to institutions; the company gets the money) / offer for sale (existing holders sell; the company gets nothing).'],
      ['P/E, EV/EBITDA', 'Share price ÷ earnings per share; enterprise value (market value less net cash) ÷ EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade below (or above) their own median P/E over the same window, on the valuation date.'],
      ['Regime break', 'A lasting change in how the market values a stock, so that its history is a weaker guide; we flag it and show a later window as a sensitivity.'],
      ['DCF / cost of capital', 'Discounted cash flow valuation; the cost of capital is the required annual return used to discount future cash.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY24': 'IPO year: listed 6-Nov-2023 (offer for sale; no new money).',
  'ebitdaMargin@FY24': 'Peak margin (25.5%) before the new glass and steel plants added costs.',
  'pat@FY25': 'Restated for the 2026 Wim Plast scheme (pooling; appointed date 1-Apr-2025). ₹737 cr QIP in Jul-2024.',
  'sales@FY26': 'Restated for the scheme; Cello pen sales from Q4FY26.',
  'ebitdaMargin@FY26': 'Glass and steel plants under-used; Chinese glassware imports.',
  'pat@FY26': '₹7.4 cr exceptional charge for the new labour codes (gratuity and leave); EPS ₹14.70 on post-scheme shares.',
  'pat@Q1FY27': 'Flat revenue as channel inventory was cut after Apr-May price rises; gas costs ~80% higher.',
  'sales@FY27E': 'GAM: no company guidance for FY27 ("a tough year"); recovery from Q2.',
  'ebitdaMargin@FY28E': 'GAM: glass and steel plants fill; part of the way back to ~26% that management says is possible.',
};

module.exports = { risks, glossary, statementNotes };

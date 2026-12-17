// Blue Dart Express report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./BLUEDART.ctx');
const { ruleText, ratingFor } = require('../../src/ratings');
const { F, AS, n0, n1, pc1, price, evMULT, ALT, EVS, EVPOST, EV12, rating, buyBelow, sellAbove, medTp, mo, em, ebSep, secEv, ownEv, tpEv, sa, sq, Q1, FY26, BS } = X;
const r10 = v => Math.round(v / 10) * 10;
const rt = m => ratingFor((tpEv(m) / X.price - 1) * 100);
const hm = (X.price * 1.15 * X.shares + X.ndSep) / ebSep.base; // EV/EBITDA below which the rule gives HOLD at today's price
const perTurn = ebSep.base / F.shares; // ₹ a share for each 1x of EV/EBITDA
const perMargin = (F.sales[1] + F.sales[2]) / 2 * 0.001 * evMULT.base / F.shares; // 10bp of Sep-28E EBITDA margin at the target multiple
const perRev = (F.sales[1] + F.sales[2]) / 2 * 0.01 * F.ebitdaMargin[1] / 100 * evMULT.base / F.shares; // 1% of Sep-28E revenue

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a unique network regaining pricing power, at half its old multiple; ${rating} on the rule, with a flag`,
  blocks: [
    { callout: `**What you are buying:** India's only express freighter network, 75% owned by DHL, with ${n1(sa('FY26').marginPct)}% EBITDA margins (after Ind AS 116) and ₹${n0(X.cashMar26)} cr of cash and investments against ₹${n0(BS.leaseTotal)} cr of leases and a ₹200 cr parent loan. Revenue grew ${n1(X.CAGR.BLUEDART)}% a year FY23-26 while EPS fell from ₹${n1(sa('FY22').eps)} (FY22) to ₹${n1(sa('FY25').eps)} (FY25) as two new freighters and new hubs filled slowly. Q1FY27 (revenue +15%, EBITDA margin ${Q1.ebitdaMarginPct}%, profit +81%) shows the operating leverage working the other way; most of it came from price, not volume.` },
    { callout: `**What you are paying:** ${n1(X.evSepNow)}x our Sep-28E EBITDA (leases in net debt) and ${n1(X.sepNow)}x Sep-28E EPS, against medians of ${n1(EVS.med)}x and ${n1(X.OWN.med)}x since Apr-2021. The house rule (own median moved ${pc1(secEv)} with listed logistics peers) gives ${evMULT.base}x and {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. **Flags:** (1) the target is above both standing brokers (MOSL ₹${n0(mo.tp)}, Emkay ₹${n0(em.tp)}; median ₹${n0(medTp)}); (2) Blue Dart de-rated ${pc1(ownEv)} against ${pc1(secEv)} for its peers, and since Apr-2025 it has traded at ${n1(EVPOST.med)}x (last 12 months ${n1(EV12.med)}x): those windows give ₹${n0(tpEv(ALT.evPost))} / ₹${n0(tpEv(ALT.ev12))} (${rt(ALT.evPost)} / ${rt(ALT.ev12)} on the rule; HOLD needs a multiple below ~${n1(hm)}x); (3) the DCF gives ₹${n0(X.mv('dcf').value)}, below the share price, because new leases absorb much of the cash flow.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Price increases (Jan-2027 GPI) stick while fuel surcharges hold', 'Medium-High', 'Revenue per kg each quarter (₹45.5 in Q1FY27)'],
      ['Air volumes recover from +2.6% as premium B2B and e-commerce grow', 'Medium', 'Air tonnage and pallet utilisation (85-90% now)'],
      ['New hubs (Mumbai, Bengaluru, Chennai) lower handling cost per kg', 'Medium', 'EBITDA margin through the H2FY27 peak season'],
      ['Higher payout from rising free cash flow', 'Low-Medium', 'Dividend per share (₹25 for FY26, payout ~24%)'],
    ], source: 'Q1FY27 call; GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Fuel prices fall and surcharges with them, taking revenue per kg down', 'Medium', `Each 1% of Sep-28E revenue at the same margin ≈ ₹${n0(r10(perRev))} a share at ${evMULT.base}x`],
      ['Ground and e-commerce price war; the mix shift to dense loads dilutes margins (Emkay\'s concern)', 'Medium-High', `Each 10bp of Sep-28E EBITDA margin ≈ ₹${n0(r10(perMargin))} a share`],
      ['Peak-season (H2) costs: quarterly margins swung 13.6-17.4% in FY26', 'Medium', 'Quarterly earnings volatility; no margin guidance'],
      ['Labour Codes raise employee cost beyond the one-off', 'Medium', `Employee cost ₹${n0(FY26.employee)} cr (17% of revenue)`],
      ['Related-party pricing with DHL moves against minorities', 'Low', 'International servicing, IT, aircraft lease, parent loan (~8% of revenue together)'],
      ['The market never re-rates Blue Dart (de-rating holds)', 'Medium-High', `At ${ALT.ev12}x (last 12 months) the stock is worth ~₹${n0(tpEv(ALT.ev12))}; each 1x of EV/EBITDA ≈ ₹${n0(r10(perTurn))} a share`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating is a multiple call, and a flagged one.** Our Sep-28E EBITDA (₹${n0(ebSep.base)} cr) is close to Emkay's; our ${evMULT.base}x is above the 11-12x consolidated FY28E multiple both brokers effectively use. On today's numbers the stock is a BUY below ~₹${n0(buyBelow)} and a SELL above ~₹${n0(sellAbove)}.`,
      `**What would change our mind:** if the EBITDA margin slips back below 15% through the H2FY27 peak season as fuel surcharges fall, the price-led recovery has not taken hold. Even the last-12-month multiple (~${ALT.ev12}x, ₹${n0(tpEv(ALT.ev12))}) is ${rt(ALT.ev12)} on the rule; a lower margin and that multiple together would make it a HOLD.`,
      `**Biggest swing factor:** the multiple. Each 1x of EV/EBITDA is ~₹${n0(r10(perTurn))} a share; each 10bp of margin ~₹${n0(r10(perMargin))}.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Revenue FY23 → FY26', v: `₹${n0(sa('FY23').revenue)} → ${n0(sa('FY26').revenue)} cr`, d: `+${n1(X.CAGR.BLUEDART)}% a year; FY29E ₹${n0(F.sales[2])} cr on our numbers` },
      { k: 'EBITDA margin FY22 → FY26', v: `${n1(sa('FY22').marginPct)}% → ${n1(sa('FY26').marginPct)}%`, d: `Q1FY27 ${Q1.ebitdaMarginPct}%` },
      { k: 'Revenue per kg', v: `₹${n1(sa('FY26').revPerKg)} (FY26)`, d: `₹${n1(sa('FY23').revPerKg)} in FY23; ~₹45.5 in Q1FY27` },
      { k: 'EV ÷ our Sep-28E EBITDA', v: `${n1(X.evSepNow)}x`, d: `own median since 2021: ${n1(EVS.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Express logistics', 'Time-definite door-to-door delivery of documents, parcels and freight, priced by weight and speed.'],
      ['Air / ground (surface) express', 'Shipments whose middle mile flies (on Blue Dart\'s freighters or airline bellies) / goes by truck. First and last mile are by road in both.'],
      ['ACMI', 'Aircraft, crew, maintenance and insurance: the agreement under which Blue Dart Express buys the capacity of its airline subsidiary, Blue Dart Aviation.'],
      ['Belly cargo / commercial airlift', 'Freight carried in the hold of passenger flights, bought from airlines.'],
      ['GPI', 'General price increase: Blue Dart\'s annual list-price rise, each 1 January.'],
      ['Fuel surcharge', 'A monthly add-on to the freight rate linked to jet fuel (ATF) for air and diesel for ground.'],
      ['Tonnage / revenue per kg', 'Weight handled; revenue divided by weight (our arithmetic), the yield measure used in this report.'],
      ['B2B / B2C', 'Business-to-business shipments / deliveries to consumers, mostly for e-commerce sellers.'],
      ['Cash on delivery (COD)', 'Payment collected from the recipient on delivery and held for the seller until paid over; it sits in Blue Dart\'s cash.'],
      ['Ind AS 116 / right-of-use asset', 'Accounting rule that puts leased hubs and aircraft on the balance sheet; rent becomes depreciation plus interest, so EBITDA excludes it. We count the lease liability as debt.'],
      ['Labour Codes', 'India\'s four consolidated labour laws, notified 21-Nov-2025; they changed how retirement benefits are calculated.'],
      ['EV/EBITDA, P/E', 'Enterprise value (market value plus borrowings including leases, less cash and investments) ÷ EBITDA; share price ÷ earnings per share.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade below (or above) their own median multiple over the window, on the valuation date.'],
      ['Regime break', 'A lasting change in how the market prices a stock, which makes a long-run median a weaker guide.'],
      ['DCF / cost of equity', 'Discounted cash flow valuation; the cost of equity is the required annual return used to discount future cash.'],
    ], source: 'GAM Research' } },
  ],
};

const g = (a, p) => `${a >= p ? '+' : '−'}${Math.abs(Math.round((a / p - 1) * 100))}%`;
const statementNotes = {
  'sales@FY20': 'Ind AS 116 adopted from 1-Apr-2019: lease rents leave EBITDA, depreciation and interest rise. Covid lockdowns in March and a ₹64 cr exceptional charge (standalone) gave a loss.',
  'ebitdaMargin@FY20': '15.0% after Ind AS 116; margins before FY20 are not comparable.',
  'sales@FY22': `${g(sa('FY22').revenue, sa('FY21').revenue)}: post-Covid e-commerce and express boom.`,
  'ebitdaMargin@FY22': '22.7%: the peak; EPS ₹161 is still the record.',
  'ebitdaMargin@FY24': '16.2%: two Boeing 737 freighters and new capacity filled slowly; margins fell for two years.',
  'pat@FY26': `Includes a ₹${n0(FY26.exceptional)} cr exceptional charge (Labour Codes, booked in Q3FY26); ₹${n1(X.epsAdj[2026])} EPS before it.`,
  'otherIncome@FY26': 'Screener nets the ₹44 cr exceptional into other income (reported other income ₹42 cr).',
  'pat@Q3FY26': `Includes the ₹${n0(FY26.exceptional)} cr Labour Codes exceptional charge; EBITDA margin 17.4% (peak season).`,
  'ebitdaMargin@Q1FY26': '13.6%: the weakest quarter in two years.',
  'sales@Q1FY27': `${g(Q1.revenue, Q1.revenueQ1FY26)}: tonnage +7%, shipments +2%, revenue per kg ~+8% (GPI, lane corrections, fuel surcharges).`,
  'pat@Q1FY27': `${g(Q1.pat, Q1.patQ1FY26)}: EBITDA margin ${Q1.ebitdaMarginPct}% vs ${Q1.ebitdaMarginQ1FY26Pct}%.`,
  'sales@FY27E': `GAM: tonnage +${AS.build.tonnageGrowth[0]}%, revenue per kg +${AS.build.revPerKgGrowth[0]}% (GPI and fuel surcharges).`,
  'sales@FY28E': `GAM: tonnage +${AS.build.tonnageGrowth[1]}%, revenue per kg +${AS.build.revPerKgGrowth[1]}% as the fuel effect fades.`,
  'capex@FY27E': 'GAM: includes new right-of-use (lease) assets, so forecast capex is not comparable with historical cash capex.',
};

module.exports = { risks, glossary, statementNotes };

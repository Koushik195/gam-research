// GMR Airports report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./GMRAIRPORT.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, OWN, MULT, rating, buyBelow, sellAbove, medTp, ebSep, fwdEvNow, shares, nd27, sectorMv, pc2, C, SH, DIL, Q1 } = X;
const perK = v => n1(v * MULT.base / shares); // ₹ a share per ₹v cr of Sep-28E EBITDA
const upDown = price > sellAbove ? `a ~${Math.round((1 - sellAbove / price) * 100)}% rise would make it a SELL` : price < buyBelow ? `a ~${Math.round((sellAbove / price - 1) * 100)}% rise would make it a SELL` : `a ~${Math.round((1 - buyBelow / price) * 100)}% fall would make it a BUY`;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: good airports on a stretched balance sheet, at a fair price; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** 74% of India's busiest airport (Delhi) and of Hyderabad, three new airports, the duty-free and cargo businesses inside them and ~3,000 acres of land. EBITDA ₹${F.ebitda.map(n0).join(' / ')} cr in FY27-29E on our numbers, but profit to owners of only ₹${F.pat.map(n0).join(' / ')} cr (EPS ₹${F.eps.map(v => v.toFixed(2)).join(' / ')}), because finance cost (~₹3,900 cr) and the minorities' share take most of it. Net debt is ~₹${n0(nd27)} cr at Sep-27E on our basis, book equity is negative, and ~${n0(DIL)} cr potential shares (OCRPS and FCCB) sit on top of ${n1(SH.asOf)} cr outstanding.` },
    { callout: `**What you are paying:** ₹${n1(price)} is ${n1(fwdEvNow)}x FY28E EBITDA, a little below the stock's own forward median since Feb-2022 (${n1(OWN.med)}x). The infrastructure-asset set trades ${pc2(sectorMv)} against its medians, so our multiple is ${MULT.base}x Sep-28E EBITDA (₹${n0(ebSep)} cr), less net debt and minorities: **{{dcf.tp|inr}}, {{dcf.upside|chg}}: ${rating}.** The street's median is ₹${n0(medTp)}. The upside is just above our BUY line (+15%), so a small fall in the multiple or in Sep-28E EBITDA turns it into a HOLD.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Hyderabad traffic stops falling', 'Medium', 'Monthly traffic filings; West Asia routes'],
      ['Delhi traffic back to 6-8% with Air India\'s hub', 'Medium', 'Monthly traffic; international share (29% in Q1FY27)'],
      ['Debt falls faster (Bhogapuram capex ends, refinancing)', 'Medium', `Each ₹1,000 cr less net debt adds ~₹${n1(1000 / shares)} a share`],
      ['Land deals at Delhi and Hyderabad', 'Medium', 'Aerocity One handover (Q3FY27E); new leases; not in our numbers'],
      ['Sep-28E EBITDA higher than ours', 'Medium', `Each ₹100 cr ≈ ₹${perK(100)} a share at ${MULT.base}x`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Traffic stays flat (Gulf disruption, airline capacity, fares)', 'Medium', 'Our bear case gives {{scen.bear.tp|inr}}'],
      ['Equity raised or OCRPS converted below fair value (₹5,000 cr enabling resolution)', 'Medium', `At ₹${n1(price)}, ₹5,000 cr is ~${n0(5000 / price)} cr new shares (${n0(5000 / price / SH.asOf * 100)}% more)`],
      ['Adverse tariff rulings (TDSAT, Supreme Court) or a tougher next control period at Delhi (from Apr-2029)', 'Low-Medium', 'Aero is ~40% of Delhi\'s revenue'],
      ['Noida airport takes Delhi\'s cargo and some passengers', 'Medium', 'Delhi growth below our 9-10%'],
      ['Interest rates and refinancing (dollar bonds, FCCB)', 'Medium', `Each 1% on ~₹${n0(nd27)} cr of net debt is ~₹${n0(nd27 / 100)} cr of interest a year`],
      ['Group events (pledges, guarantees, the GMR group\'s other borrowings)', 'Low-Medium', 'Share price and credit spreads'],
    ], source: 'GAM Research; AR FY26; broker notes as cited' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would be buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)} on today's numbers; ${upDown}.`,
      `**This is a leverage call as much as a multiple call.** Each 1x on the multiple is ~₹${n1(ebSep / shares)} a share (${Math.round(ebSep / shares / X.V.tp * 100)}% of the target), because net debt takes ~${Math.round(nd27 / (ebSep * MULT.base) * 100)}% of the enterprise value.`,
      '**What would change our mind:** Hyderabad traffic recovering, a clear plan for the OCRPS and the fundraise, or net debt falling below 4x EBITDA as management targets.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Delhi share of India', v: '20%', d: 'passengers, Q1FY27; 29% of international' },
      { k: 'Q1FY27 EBITDA margin', v: `${n1(Q1.coEbitda / Q1.sales * 100)}%`, d: 'Screener basis' },
      { k: 'Net debt ÷ FY26 EBITDA', v: `${n1(X.A.netDebt[X.A.labels.indexOf('FY26')] / X.opBy[2026])}x`, d: 'incl. the ADP FCCB' },
      { k: 'EV ÷ FY28E EBITDA', v: `${n1(fwdEvNow)}x`, d: `own forward median ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['AERA', 'Airports Economic Regulatory Authority of India: sets aeronautical charges at major airports.'],
      ['AAI', 'Airports Authority of India: the government body that owns most airports and holds 26% of Delhi and 13% of Hyderabad.'],
      ['Control period (CP4)', 'The five-year period for which AERA fixes an airport\'s tariffs; CP4 is the fourth.'],
      ['Aero / non-aero', 'Charges to airlines and passengers (landing, parking, user fees) / income from shops, food, car parks, advertising, cargo and other services.'],
      ['Hybrid till', 'The regulator counts 30% of non-aero revenue to lower aero charges; the rest is the airport\'s.'],
      ['Regulatory asset base (RAB)', 'The airport assets on which AERA allows a return.'],
      ['ARR / yield per passenger', 'Aggregate revenue requirement: what aero charges must earn in a control period; divided by passengers it gives the yield.'],
      ['UDF', 'User development fee: a charge per passenger, part of aero revenue.'],
      ['Revenue share', 'The share of gross revenue the airport pays the grantor (45.99% at Delhi, 4% at Hyderabad).'],
      ['CPD', 'Commercial property development: land leased around the airport.'],
      ['SPP', 'Spend per passenger in the duty-free shops.'],
      ['OCRPS', 'Optionally convertible redeemable preference shares: issued to ADP in the 2024 merger, each convertible into 40 shares.'],
      ['FCCB', 'Foreign-currency convertible bond: ADP\'s €330.8 mn bonds, convertible at ₹43.67 a share from Mar-2028.'],
      ['EV/EBITDA', 'Market value plus debt and minorities, less cash and investments, divided by EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own median multiple over our window on the valuation date.'],
      ['Minority interest', 'The share of a subsidiary owned by outside shareholders (here AAI, the Telangana government and others).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY22': 'Energy and urban-infrastructure businesses demerged (Feb-2022): FY22 onwards is airports only.',
  'ebitda@FY22': 'Covid year: low costs and lower revenue share paid; not comparable.',
  'sales@FY26': '+42%: Delhi CP4 tariff (from 16-Apr-2025), GAL-run duty free (from Jul-Sep 2025), Delhi cargo terminal.',
  'pat@FY26': 'Profit to owners ₹175 cr after ₹297 cr to minorities and ₹109 cr of exceptional items; first annual profit since at least FY15.',
  'interest@FY26': '₹3,859 cr incl. FCCB interest to ADP, lease interest and FX/derivative costs.',
  'pat@Q1FY27': 'Profit ₹148 cr incl. minorities; ₹91 cr to owners.',
  'sales@FY27E': 'GAM: Delhi +9%, Hyderabad −3% (flat CP4 yield, traffic down), platform +18%.',
  'ebitda@FY28E': 'GAM: Delhi margin 37%, Hyderabad 60%.',
  'capex@FY27E': 'GAM: guidance ₹1,400-1,500 cr (Bhogapuram, Nagpur, Delhi real estate).',
};

module.exports = { risks, glossary, statementNotes };

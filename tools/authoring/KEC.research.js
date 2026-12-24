// KEC report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test, orders,
// businesses, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary, notes).
// Shared inputs in KEC.ctx.js / ctx2.js. Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./KEC.ctx');
const { C, F, V, A, n0, n1, SA, SQ, QL, b, price, OWN, OWN26, MULT, ALT, altTp, epsSep, sector5, rating, latest, medTp, fwdNow, fwd, mv, Q1, nBuy, nSell, pc1, stMult, tpAt, DCFALT, trailPe } = X;
const P2 = require('./KEC.part2'), P3 = require('./KEC.part3'), P4 = require('./KEC.part4'), P5 = require('./KEC.part5'), P6 = require('./KEC.part6');
const peMult = MULT.base, OB = C.orderBook.history;
const byTp = [...latest].sort((a, c) => c.tp - a.tp);
const dcfV = Math.round(mv('dcf').value / 10) * 10;

const cover = {
  headline: 'A full order book, thin margins and heavy debt; our rule says the fall to ₹377 has gone too far',
  lead: `KEC International (RPG group) builds power transmission lines, towers and substations in India, the Middle East and the Americas, plus buildings, railways, cables and renewables. Its order book is ₹${n0(Q1.orderBook)} cr (1.6x revenue), but the money it makes on it is thin: FY26 EBITDA margin ${n1(A.ebitdaMargin[b])}%, finance costs 40% of EBITDA, EPS ₹${A.eps[b].toFixed(2)}, barely above FY20. Q1FY27 was worse (revenue flat, margin 5.8%, profit −42%) as the West Asia conflict stalled shipments, and the stock has fallen 55% in a year. Brokers split ${nBuy} positive to ${nSell} negative and value it on **P/E (11-18x FY28E)**, median target ₹${n1(medTp)}. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, ~15% below the street for FY28E. Our house rule applies **${peMult}x** (KEC's ${n1(OWN.med)}x median one-year-forward P/E since Apr-2021, the FY23 trough year left out, adjusted ${pc1(sector5)} for the capital-goods peers) to **Sep-28E EPS of ₹${n1(epsSep.base)}** and gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** We flag this plainly: the multiple comes from years when the market paid for a margin recovery that has not arrived, and since Apr-2026 the stock has traded at ${n1(OWN26.med)}x. On that window the target is ₹${n0(altTp.w26)}, on the street's ${stMult}x ₹${n0(tpAt(stMult))} (both still BUY); on Geojit's 11x ₹${n0(tpAt(11))} (HOLD). The DCF is ₹${n0(dcfV)} at today's working-capital intensity. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Orders are not the problem', p: `Order book ₹${n0(Q1.orderBook)} cr plus ~₹3,000 cr of L1, 62% T&D (KEC and SAE Towers), with a tender pipeline above ₹2 lakh cr. India's grid build-out, Gulf transmission and US tower demand are real: T&D revenue grew 24% in FY26 and SAE's orders quadrupled in Q1FY27.` },
    { h: 'Margin and interest are', p: `EBITDA margin was 10.4% in FY19-20, 4.6% in FY23 and ${n1(A.ebitdaMargin[b])}% in FY26; Q1FY27 fell to 5.8%. Finance costs (₹${n0(A.interest[b])} cr) leave little for shareholders: each 1pp of margin is ~₹${n1(F.sales[1] * 0.01 * (1 - X.AS.taxRate[1] / 100) / F.shares)} of FY28E EPS. We model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}, with no return to 10%.` },
    { h: 'Cash is the weak spot', p: `Net debt including acceptances rose ₹2,164 cr in FY26 to ₹6,722 cr (₹6,568 cr at Jun-2026); operating cash was negative. Management targets ₹5,500 cr by Mar-2027; we do not assume it. The Sep-2024 QIP at ₹955 has been spent on working capital.` },
    { h: 'Valuation: the rule says cheap, the cash flows say careful', p: `At ₹${n0(price)} KEC trades at ${n1(fwdNow)}x our FY28E EPS and ${n1(trailPe)}x trailing, against a ${n1(OWN.med)}x forward median since 2021. Every P/E window we test is above the price; the DCF (₹${n0(dcfV)}; ₹${n0(DCFALT.d110)} if working capital falls to 110 days) is not. The rating depends on margins recovering and debt stopping its rise.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): management itself said the Middle East disruption spills into Q2; watch margin, net debt and whether the 12-15% revenue guidance survives.',
    'Collections: ~₹300 cr from Afghanistan (ADB), ₹300-400 cr of overdue Jal Jeevan Mission dues, Middle East retentions; net debt against the ₹5,500 cr Mar-2027 target.',
    'West Asia: shipments from the Dubai tower plant, freight and insurance surcharges, awards in Saudi Arabia and the UAE.',
    'Large T&D awards (HVDC schemes in Rajasthan, PGCIL and private developers) and SAE Towers orders in the US.',
    'Closure of old railway and metro jobs and arbitration awards (management expects ~₹200 cr of claims in FY27).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: doubled since FY20; we assume ~10% a year to FY29E', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Order book: ₹30,000 cr to ₹37,700 cr; 1.6x revenue', unit: "Order book (₹ '000 crore)", x: OB.map(o => o[0]), series: [{ name: 'Order book', values: OB.map(o => Math.round(o[1] / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'KEC investor presentations (Aug-26 = as on 10-Aug-2026)' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 10% before FY21, 7.1% in FY26; we model 6.5-7.6%', unit: 'EBITDA margin (%, company basis)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 12, source: 'Screener.in with bank charges in costs (annual reports); GAM estimates FY27-29E' },
      { type: 'column', title: 'Q1FY27: margin back to 5.8%', unit: 'EBITDA margin by quarter (%)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', source: 'KEC investor presentations; Screener.in' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹22 in FY20, ₹6.85 in FY23, ₹22.75 in FY26', unit: 'EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Net debt incl. acceptances: ₹4,558 cr to ₹6,568 cr in 15 months', unit: '₹ crore (company definition)', x: QL, series: [{ name: 'Net debt incl. acceptances', values: SQ.map(q => q.netDebtAcc), fmt: 'num' }], labels: 'all', source: 'KEC investor presentations' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(OWN.med)}x median since 2021; ${n1(fwdNow)}x today`, unit: 'Price ÷ next full-year EPS (x)', x: [...fwd.map(x => x[0]), X.ASOF], series: [{ name: 'Forward P/E', values: [...fwd.map(x => x[1]), Math.round(fwdNow * 10) / 10], fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median since Apr-2021: ${n1(OWN.med)}x` }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices (5-weekly samples plus the 30-Sep-2026 close); realised EPS, GAM estimates for FY27-28E; FY22 dates (forward year FY23, a trough) left out' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (May-Sep 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...byTp.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...byTp.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press reports (May-Sep 2026); median target ₹${n1(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.orders, P3.segments, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

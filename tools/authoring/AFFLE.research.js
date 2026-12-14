// AFFLE report, part B: cover, story in charts, and the merger of part2-4b (business, history, industry and internet peers,
// CPCU engine, gross margin, acquisitions, moat, guidance record, earnings quality, ownership, governance, forecasts,
// street, valuation, risks, glossary, statement notes). Shared inputs in AFFLE.ctx.js. Forecast and valuation figures are
// live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./AFFLE.ctx');
const { V, A, n0, n1, pc1, SQ, Q1, FY26, FY25, C, D, price, eps, mv, epsSep28, peMult, HB, HBRK, F5, FINT, OWN, PRE, rating, medTp, chartLong, ST, withTp, stEps, SENSV, streetMult, tpDil, OWN_D, AS, CB } = X;
const P2 = require('./AFFLE.part2'), P3 = require('./AFFLE.part3'), P4 = require('./AFFLE.part4');
const gap28 = (eps[1] / stEps('FY28E') - 1) * 100, pxSep28 = price / epsSep28;
const capNet = FY26.intangiblesAddedCr - FY26.amortCr;

const cover = {
  headline: `A steady 20% grower at a fair price: the house rule gives ${peMult}x Sep-28E earnings and a ${rating}, and every variant we tested, including the internet set, agrees`,
  lead: `Affle 3i runs mobile-advertising platforms and is paid per converted user (CPCU): ${n0(FY26.conversionsM)} m conversions at ₹${FY26.cpcuRs} each in FY26, ${FY26.cpcuSharePct}% of revenue. FY26 revenue ₹${n0(FY26.revenueCr)} cr (+${FY26.growthPct}%), EBITDA margin ${FY26.ebitdaPct}%, profit ₹${n0(FY26.patCr)} cr; ${FY26.indiaEmPct}% from India and emerging markets. Q1FY27 revenue +${Q1.yoyPct}% and profit +${Q1.patYoyPct}%, but the gross margin fell again to ${n1(100 - Q1.inventoryPct)}%. We model revenue +${AS.revenueGrowth.join('% / +')}% in FY27-29E, EBITDA margin {{F.ebitdaMargin.0|pct}} rising to {{F.ebitdaMargin.2|pct}}, and EPS ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])}, ${n1(Math.abs(gap28))}% ${gap28 < 0 ? 'below' : 'above'} the street for FY28E. The street values it on **P/E on FY28E** (40-45x; all ${ST.length} brokers we found say Buy). The house rule takes its own median one-year-forward P/E since Apr-2021, **${n1(HB.med)}x**, and cuts it by the IT sector's ${Math.abs(F5.pe).toFixed(1)}% de-rating: **${peMult}x Sep-28E EPS of ₹${n1(epsSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}**. **Flag:** the window opens at the 2021-22 ad-tech peak; the post-bubble window gives ${SENSV[1].m}x (₹${n0(SENSV[1].v)}) and the internet/platform factor (${pc1(FINT.pe)}) ${SENSV[2].m}x (₹${n0(SENSV[2].v)}): both ${X.ratingFor(SENSV[2].up)}. Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Growth is real, mostly volume, and slowing toward 20%', p: `Conversions grew from 105 m (FY21) to ${n0(FY26.conversionsM)} m (FY26) and ${Q1.conversionsM} m in Q1FY27 (+15.8%); the CPCU rate adds only 2-4% a year. Revenue growth slowed from 28.5% (FY24) to 23.0% (FY25) and 19.5% (FY26); the 2025 ban on real-money-gaming ads took away a vertical. Management guides to 20%+ and a "10x" decadal revenue vision it hopes to reach in about five years with acquisitions; we model ${AS.revenueGrowth.join(' / ')}% organic growth and no deals.` },
    { h: 'The margin story has changed', p: `EBITDA margin rose from 19.5% (FY24) to ${FY26.ebitdaPct}% because people and other costs fell to ~15% of revenue (626 employees run a ₹2,700 cr business). But the gross margin has fallen from 39.1% (FY25) to ${n1(100 - Q1.inventoryPct)}% (Q1FY27) as Affle pays more for premium inventory and data. Further margin gains now depend on that reversing; we do not assume it does.` },
    { h: 'Capital, accounts and the promoter need watching', p: `Affle spent ~₹1,034 cr on acquisitions in FY20-26 and raised ₹1,349 cr of equity (2021 QIP, 2023 preferential issue), ₹534 cr of it still unused; goodwill is ₹${n0(FY26.goodwillCr)} cr, tested as one unit. ~₹${n0(capNet)} cr (${Math.round(capNet / FY26.pbtCr * 100)}% of PBT) of FY26 profit comes from capitalising more software than is amortised. In Jun-2026 a promoter company (AGPL) took a bank facility of up to US$170 m, with a non-disposal undertaking over the whole ${OWN_D.jun26.promoters}% promoter stake (per a news summary of the filing), and Affle Holdings subscribed to ₹1,100 cr of warrants at ₹1,487; a "larger" acquisition is planned by early 2027. Bobble (₹135 cr, held for sale) has filed for insolvency.` },
    { h: `Valuation: the rule gives ${peMult}x; the market pays ~${Math.round(pxSep28)}x`, p: `At ₹${n0(price)} the stock is ${n1(pxSep28)}x our Sep-28E EPS and ${n1(price / eps[1])}x FY28E, below its five-year median (${n1(HB.med)}x). Its trailing P/E is ${Math.abs(OWN.move).toFixed(1)}% below its own five-year median; the IT peers are ${Math.abs(F5.pe).toFixed(1)}% below theirs and the internet names ${Math.abs(FINT.pe).toFixed(1)}%. Affle has de-rated less than both, so the rule sees little room: ${pc1(V.upside)} to {{dcf.tp|inr}}, just short of the +15% BUY line. The street's 40-45x (median target ₹${n0(medTp)}) assumes the old multiples return; full warrant dilution would cut our value to ₹${n0(tpDil)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'GREEN' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): growth once the real-money-gaming loss drops out of the base, and whether the gross margin stops falling.',
    'The "larger" acquisition management targets by early 2027: price, margin, funding (cash vs shares) and goodwill added.',
    `Warrant conversions by Affle Holdings (₹1,115.25 a warrant, ${(D.capital.warrants.outstanding / 1e5).toFixed(1)} lakh outstanding, within 18 months of Jun-2026) and the promoter's US$170 m bank facility.`,
    'Bobble: the NCLT appeal and the ₹135 cr held-for-sale investment (recovery or write-off).',
    'Platform and regulatory changes: Google/Apple privacy and app-store rules; any further regulation of fintech or gaming advertising in India.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const long = chartLong, PH = OWN_D.promoterHistory;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Quarterly revenue: up every quarter since Q1FY24, ₹${n0(SQ[0].revenueCr)} cr to ₹${n0(Q1.revenueCr)} cr`, unit: 'Revenue per quarter (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.revenueCr), fmt: 'num' }], labels: 'ends', source: 'Company presentations' },
      { type: 'column', title: 'Revenue growth: ~85% volume, ~15% rate', unit: 'Growth (%)', x: ['FY25', 'FY26', 'Q1FY27 YoY'], series: [{ name: 'Conversions', values: [25.6, 16.1, 15.8], fmt: 'pct' }, { name: 'CPCU rate', values: [2.3, 2.5, 3.8], fmt: 'pct' }], labels: 'all', source: 'Company presentations; GAM calculation' },
    ] },
    { pair: [
      { type: 'column', title: `Gross margin down, EBITDA margin up: costs other than inventory fell`, unit: '% of revenue', x: ['FY25', 'FY26', 'Q1FY26', 'Q1FY27'], series: [{ name: 'Gross margin', values: [39.1, 38.0, 39.1, Math.round((100 - Q1.inventoryPct) * 10) / 10], fmt: 'pct' }, { name: 'EBITDA margin', values: [21.3, FY26.ebitdaPct, 22.5, Q1.ebitdaPct], fmt: 'pct' }], labels: 'all', source: 'AR FY26; Q1FY27 presentation' },
      { type: 'column', title: 'Cash from operations vs acquisitions (₹ crore)', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Acquisitions', ref: 'A.acquisitions', fmt: 'num' }], labels: 'none', source: 'Screener.in cash flow' },
    ] },
    { pair: [
      { type: 'column', title: `Promoter holding: ${PH[0][1]}% (Mar-2020) to ${OWN_D.jun26.promoters}% (Jun-2026)`, unit: 'Promoter group (%)', x: PH.map(p => p[0]), series: [{ name: 'Promoter', values: PH.map(p => p[1]), fmt: 'pct' }], labels: 'all', source: 'Screener.in; BSE shareholding' },
      { type: 'column', title: `Software capitalised vs amortised: the gap is ~${Math.round(capNet / FY26.pbtCr * 100)}% of FY26 PBT`, unit: '₹ crore', x: ['FY25', 'FY26'], series: [{ name: 'Capex (mostly capitalised software)', values: [A.capex[A.labels.indexOf('FY25')], FY26.intangiblesAddedCr].map(Math.round), fmt: 'num' }, { name: 'Amortised', values: [91.4, FY26.amortCr].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 notes 4 and 24; Screener.in' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E since listing: ${n1(PRE.med)}x median before Apr-2021, ~60x at the 2021-22 peak, ${n1(long.at(-1)[1])}x now`, unit: 'Price ÷ next full-year EPS (x)', x: long.map(x => x[0]), series: [{ name: 'Forward P/E', values: long.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median since Apr-2021: ${n1(HB.med)}x` }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }, { v: HBRK.med, text: `Since Jul-2022: ${n1(HBRK.med)}x`, color: '#7a7a7a' }], source: 'Screener.in weekly prices (every fifth week); actual EPS, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (to 30-Sep-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...withTp.map(s => s.broker + (s.verified ? '' : ' *')), `Street median (${withTp.length})`, 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), medTp, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes (Dec-2025 to Sep-2026); * aggregator listing, not verified against the note; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.segments, P2.margins, P2.deals, P3.moat, p.financials, P3.guidance, p.capital, P3.quality, p.balance, P3.ownership(p.ownershipBase), P3.governance, P3.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
};

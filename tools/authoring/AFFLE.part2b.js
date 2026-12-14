// AFFLE report, part 2b: the CPCU engine (conversions vs rate, markets, verticals, direct advertisers), the gross margin
// (inventory and data costs) and the acquisitions with their goodwill.
const X = require('./AFFLE.ctx');
const { n0, n1, pc1, rup, Q1, FY26, FY25, SQ, SA, C, D, CB, conv, cpcu, F } = X;
const H = C.history, QX = C.quarters;
const g = (a, b) => (a / b - 1) * 100;
const volFy25 = g(H.conversionsM.FY25, H.conversionsM.FY24), volFy26 = g(H.conversionsM.FY26, H.conversionsM.FY25);
const rateFy25 = g(H.cpcuRs.FY25, H.cpcuRs.FY24), rateFy26 = g(FY26.cpcuRs, H.cpcuRs.FY25);
const volQ1 = g(Q1.conversionsM, 107.0), rateQ1 = g(Q1.cpcuRs, 58.0);
const decX = ['FY25', 'FY26', 'Q1FY27 YoY', 'FY27E', 'FY28E', 'FY29E'];

const segments = {
  id: 'segments', nav: 'The CPCU engine', kicker: 'Volume and rate', title: `The CPCU engine: growth is ~85% volume (converted users +${n1(volFy26)}% in FY26) and ~15% rate (CPCU +${n1(rateFy26)}%)`,
  blocks: [
    { p: `Affle's revenue is conversions × the average CPCU rate. **Volume** has done the heavy lifting: conversions grew from ${H.conversionsM.FY21} m (FY21) to ${n0(H.conversionsM.FY26)} m (FY26), +${n1(volFy25)}% in FY25 and +${n1(volFy26)}% in FY26, and ${Q1.conversionsM} m in Q1FY27 (+${n1(volQ1)}% YoY). The **rate** has crept up: ₹${H.cpcuRs.FY24} (FY24), ₹${H.cpcuRs.FY25} (FY25), ₹${FY26.cpcuRs} (FY26) and ₹${Q1.cpcuRs} in Q1FY27 (+${n1(rateQ1)}% YoY, helped by the weaker rupee on dollar-priced campaigns). A rising rate is a sign of better-quality users (purchases rather than installs) and of mix; management says it passes part of the currency gain back to advertisers to stay competitive. Our model: conversions +${CB.conversionsGrowthPct.join('% / +')}% and CPCU +${CB.cpcuGrowthPct.map(x => x.toFixed(1)).join('% / +')}% in FY27-29E, i.e. ${n0(conv[0])} m / ${n0(conv[1])} m / ${n0(conv[2])} m conversions at ₹${cpcu.map(n1).join(' / ₹')} (ICICI Securities: 621 m at ₹62.2 in FY28E).` },
    { pair: [
      { type: 'column', title: `Converted users per quarter: ${QX.conversionsM[0]} m (Q1FY24) to ${Q1.conversionsM} m (Q1FY27)`, unit: 'Conversions (million)', x: QX.labels, series: [{ name: 'Conversions', values: QX.conversionsM, fmt: 'num' }], labels: 'ends', source: 'Q4FY26 and Q1FY27 presentations' },
      { type: 'column', title: 'Growth split: volume vs CPCU rate (GAM estimates from FY27E)', unit: 'Growth (%)', x: decX, series: [{ name: 'Conversions', values: [volFy25, volFy26, volQ1, ...CB.conversionsGrowthPct].map(v => Math.round(v * 10) / 10), fmt: 'pct' }, { name: 'CPCU rate', values: [rateFy25, rateFy26, rateQ1, ...CB.cpcuGrowthPct].map(v => Math.round(v * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Company presentations; GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'Where the growth comes from', head: ['', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27', 'Q1FY27 YoY'], rows: [
      ['Conversions (m)', n1(H.conversionsM.FY25), n1(H.conversionsM.FY26), '107.0', n1(Q1.conversionsM), pc1(volQ1)],
      ['Average CPCU (₹)', String(H.cpcuRs.FY25), String(FY26.cpcuRs), '58.0', String(Q1.cpcuRs), pc1(rateQ1)],
      ['CPCU revenue (₹ cr)', n0(SA.find(a => a.fy === 'FY25').cpcuRevCr), n0(FY26.cpcuRevenueCr), '620', n0(Q1.cpcuRevenueCr), pc1(g(Q1.cpcuRevenueCr, 620))],
      ['India and Global Emerging Markets (share)', '–', `${FY26.indiaEmPct}%`, '–', `${Q1.indiaEmPct}%`, pc1(Q1.indiaEmYoyPct)],
      ['Developed Markets (share)', '–', `${FY26.dmPct}%`, '–', `${Q1.dmPct}%`, `${pc1(Q1.dmYoyPct)} (~11-12% ex currency)`],
      ['Revenue from direct advertisers (₹ cr)', n0(H.directRevCr.FY25), n0(H.directRevCr.FY26), '–', `${n1(Q1.directRevCr)} (${Q1.directPct}%)`, '–'],
    ], source: 'Q1FY27 and Q4FY26 presentations; AR FY26; Q1FY27 call (an analyst\'s ex-currency estimate for Developed Markets, not contradicted by management). "–" = not disclosed in what we read.' } },
    { p: `**Verticals.** Affle groups advertisers into four categories: E (e-commerce, entertainment, edtech, FMCG), F (fintech, foodtech, groceries, government), G (gaming) and H (healthtech, hospitality and travel, home and utilities). It does not publish revenue by vertical. Two hits are visible: India's Aug-2025 ban on real-money gaming took away a growing vertical, and some fintech clients slowed; management says the other ~95% of revenue grew above 25% in Q1FY27. No client is above 10% of revenue. **Markets:** India and emerging markets (${Q1.indiaEmPct}% of Q1FY27) grew +${Q1.indiaEmYoyPct}%; Developed Markets +${Q1.dmYoyPct}%, of which roughly half was currency. Developed Markets earn ~5x less traffic per unit of revenue, which is why AdColony's app reach matters there.` },
  ],
};

const margins = {
  id: 'margins', nav: 'Gross margin', kicker: 'Unit economics', title: `Gross margin: inventory and data costs rose from 60.9% of revenue (FY25) to ${FY26.inventoryPct}% (FY26) and ${Q1.inventoryPct}% (Q1FY27); operating leverage hid it`,
  blocks: [
    { p: `Affle's biggest cost is what it pays publishers, phone makers and exchanges for ad space plus data and cloud: ₹${n0(FY26.inventoryCr)} cr in FY26 (inventory ₹${n0(FY26.inventoryOnlyCr)} cr, cloud hosting ₹${n1(FY26.cloudCr)} cr). That cost has grown faster than revenue for two years: the gross margin fell from 39.1% (FY25) to 38.0% (FY26) and ${n1(100 - Q1.inventoryPct)}% in Q1FY27. Management calls it a deliberate investment ("investment, not expense, but accounting-wise ... expensed out in data and inventory costs", Q4FY26 call): premium devices and placements, connected TV, more verticals and Developed Markets, plus passing currency gains to advertisers. It said the investment phase would take "about a year more" (May-2026) before margin percentages improve. Meanwhile employee and other costs fell from 17.8% of revenue (FY25) to 15.5% (FY26) and 14.4% (Q1FY27), so EBITDA margin still rose.` },
    { exhibit: { type: 'table', title: 'Cost structure (% of revenue)', head: ['', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27'], rows: [
      ['Inventory and data costs', '60.9%', `${FY26.inventoryPct}%`, '60.9%', `${Q1.inventoryPct}%`],
      { hl: true, cells: ['**Gross margin**', '**39.1%**', '**38.0%**', '**39.1%**', `**${n1(100 - Q1.inventoryPct)}%**`] },
      ['Employee benefits (incl. ESOP cost)', '10.2%', `${n1(FY26.employeeCr / FY26.revenueCr * 100)}%`, '9.8%', `${n1(Q1.employeeCr / Q1.revenueCr * 100)}%`],
      ['Other expenses (incl. business promotion)', '7.6%', `${n1(FY26.otherExpCr / FY26.revenueCr * 100)}%`, '6.8%', `${n1(Q1.otherExpCr / Q1.revenueCr * 100)}%`],
      { hl: true, cells: ['**EBITDA margin**', '**21.3%**', `**${FY26.ebitdaPct}%**`, '**22.5%**', `**${Q1.ebitdaPct}%**`] },
    ], source: 'AR FY26 notes 21, 22, 25; Q1FY27 presentation' } },
    { pair: [
      { type: 'line', title: 'EBITDA margin per quarter: ~19-20% (FY24) to ~22-23% now', unit: 'EBITDA margin (%)', x: SQ.filter(q => q.ebitdaPct != null).map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.filter(q => q.ebitdaPct != null).map(q => q.ebitdaPct), fmt: 'pct' }], labels: 'all', min: 15, max: 26, source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Gross profit per conversion: flat at ~₹22-23 for two years', unit: '₹ per converted user', x: ['FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Gross profit per conversion', values: [(FY25.revenueCr - FY25.inventoryCr) / FY25.conversionsM * 10, (FY26.revenueCr - FY26.inventoryCr) / FY26.conversionsM * 10, (Q1.revenueCr - Q1.inventoryCr) / Q1.conversionsM * 10].map(v => Math.round(v * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'GAM calculation: (revenue - inventory and data costs) / conversions' },
    ] },
    { callout: `**Our read:** a falling gross margin with a rising CPCU rate means Affle is paying up for better users, which is the right trade only if those users bring repeat business. We do not assume a recovery: our EBITDA margin rises from ${FY26.ebitdaPct}% to {{F.ebitdaMargin.2|pct}} by FY29E only through fixed-cost leverage. A gross margin back at 39% would add ~1 pt to EBITDA margin and ~5% to EPS.` },
  ],
};

const ACQ = D.acquisitions;
const deals = {
  id: 'deals', nav: 'Acquisitions & goodwill', kicker: 'Acquisitions', title: `Acquisitions: ~US$${Math.round(ACQ.reduce((s, a) => s + (a.considerationUsdM || 0), 0) + 8.21)} m of disclosed deals since 2019 built today's platform set; goodwill ₹${n0(FY26.goodwillCr)} cr`,
  blocks: [
    { exhibit: { type: 'table', title: 'Deals and what they cost', head: ['When', 'Target', 'What it added', 'Consideration', 'Note'], wide: [2, 4], rows: ACQ.map(a => [a.date, a.target, a.what, a.considerationUsdM ? `US$${a.considerationUsdM} m` : 'not disclosed', a.note || '']).map(r => r.map(rup)), source: 'Exchange filings and company releases (Feb-2020, Jun-2020, Feb-2022, Jun-2021, May-2023, 13-Jun-2026); press for undisclosed deals' } },
    { p: `Cash paid for acquisitions totalled ₹${n0(D.acqCashCr.total)} cr in FY20-26 (₹${D.acqCashCr.FY22} cr in FY22 for Jampp; ₹${D.acqCashCr.FY24} cr in FY24, mainly YouAppi), against ₹${n0(D.capital.qip.grossCr + D.capital.preferential.grossCr)} cr of equity raised. Goodwill was ₹${n0(FY26.goodwillCr)} cr at Mar-2026 (₹${n0(FY26.goodwillFy25Cr)} cr a year earlier; the rise is currency translation). Because all platforms are tested as **one** cash-generating unit, a weak acquisition can hide inside the strong whole; the test assumes 20% long-term growth and an 11.8% discount rate. The pattern so far: buy a sub-scale foreign platform cheaply (US$5-45 m), plug it into Affle's CPCU sales and data, accept a lower margin for a few years. The next deal is meant to be "larger"; management says it must be margin-accretive and keep combined growth above 20%.` },
    { callout: '**What we cannot check:** Affle does not disclose revenue or profit by platform, so we cannot tell whether Jampp or YouAppi have grown since purchase. The single-CGU impairment test and no platform disclosure are the main limits on our analysis of capital allocation.' },
  ],
};

module.exports = { segments, margins, deals };

// Sapphire Foods report, part 3: India, Sri Lanka, margins before and after rent, the merger into Devyani (swap-value
// cross-check, ACC / Ambuja precedent), competitive advantage.
const fs = require('fs'), path = require('path');
const X = require('./SAPPHIRE.ctx');
const { F, SQ, n0, n1, n2, pc, pc1, Q1, f26, f25, segM, indiaRows, rps26, BL, rent, rent26, leaseCash, preEbitda, preEbitda26, V, price, shares, evMULT, C, SW, HEV, sectorEv, ASOF_TXT, ROOT } = X;
const P1 = 'Q1FY27 presentation (24-Jul-2026) and call', AR = 'AR FY26', MO = 'Motilal Oswal brand table (24-Jul-2026)';
const QL = SQ.map(q => q.q), pct = (a, c) => Math.round(a / c * 1000) / 10, mn = v => String(v).replace('-', '−');
const q0 = SQ.find(q => q.q === 'Q1FY26'), qL = SQ.at(-1), gq = k => n1((qL[k] / q0[k] - 1) * 100);

const india = {
  id: 'india', nav: 'India', kicker: 'Segment 1', title: `India: KFC growing again (+${Q1.kfc.growthPct}% in Q1FY27, same-store sales +${Q1.kfc.sssg}%); Pizza Hut has stopped falling but still loses money`,
  blocks: [
    { p: `India (the standalone company) took revenue from ₹${n0(f25.indiaRev)} cr in FY25 to ₹${n0(f26.indiaRev)} cr in FY26 (+${n1((f26.indiaRev / f25.indiaRev - 1) * 100)}%) and ₹${n0(qL.indiaRev)} cr in Q1FY27 (+${gq('indiaRev')}%). **KFC** (₹${n0(f26.kfcRev)} cr, ${f26.kfcStores} stores at Mar-2026) grew ${n1((f26.kfcRev / f25.kfcRev - 1) * 100)}% in FY26 on 73 net new stores while sales per store fell (₹${f25.kfcAdsK}k a day to ₹${f26.kfcAdsK}k); in Q1FY27 revenue rose ${Q1.kfc.growthPct}% with same-store sales +${Q1.kfc.sssg}%, daily sales of ₹${Q1.kfc.adsK}k and a restaurant margin of ${Q1.kfc.romPct}% (+1.2 points) despite dearer gas. The recovery rests on value: a ₹99 burger meal and buy-one-get-one buckets, with more marketing behind them. **Pizza Hut** (₹${n0(f26.phRev)} cr, ${f26.phStores} stores) fell ${n1(Math.abs(f26.phRev / f25.phRev - 1) * 100)}% in FY26 with same-store sales ${mn(f26.phSssg)}%; in Q1FY27 revenue rose ${Q1.ph.growthPct}% and same-store sales +${Q1.ph.sssg}%, the first positive number since Q4FY25, but the restaurant margin was ${mn(Q1.ph.romPct)}%. Management will not expand the brand until the merger lets one franchisee run it.` },
    { pair: [
      { type: 'column', title: 'Same-store sales: KFC positive for three quarters, Pizza Hut for one', unit: 'Same-store sales growth (%)', x: QL, series: [{ name: 'KFC India', values: SQ.map(q => q.kfcSssg), fmt: 'pct0' }, { name: 'Pizza Hut India', values: SQ.map(q => q.phSssg), fmt: 'pct0' }], labels: 'all', source: `${MO}; ${P1}` },
      { type: 'line', title: `Restaurant margins: KFC ${Q1.kfc.romPct}%, Pizza Hut ${mn(Q1.ph.romPct)}% in Q1FY27`, unit: 'Restaurant EBITDA margin, pre-Ind AS 116 (%)', x: QL, series: [{ name: 'KFC India', values: SQ.map(q => q.kfcRomPct), fmt: 'pct' }, { name: 'Pizza Hut India', values: SQ.map(q => q.phRomPct), fmt: 'pct' }], labels: 'last', source: `${MO}; ${P1}` },
    ] },
    { exhibit: { type: 'table', title: 'India build: KFC stores x revenue per store, plus Pizza Hut (our forecast, ₹ crore)', head: ['', 'FY25', 'FY26', ...indiaRows.map(r => r.y)], rows: [
      ['KFC net new stores', '73', '73', ...indiaRows.map(r => n0(r.adds))], ['KFC stores at year end', n0(BL.kfcStoresMar25), n0(BL.kfcStoresMar26), ...indiaRows.map(r => n0(r.stores))],
      ['KFC revenue per average store (₹ cr)', '–', n2(rps26), ...indiaRows.map(r => n2(r.rps))], ['KFC India revenue', n0(f25.kfcRev), n0(f26.kfcRev), ...indiaRows.map(r => n0(r.kfc))],
      ['growth', '–', `+${n1((f26.kfcRev / f25.kfcRev - 1) * 100)}%`, ...indiaRows.map(r => `+${n1(r.kfcG)}%`)],
      ['Pizza Hut India revenue', n0(f25.phRev), n0(f26.phRev), ...indiaRows.map(r => n0(r.ph))], ['Other operating income', n1(f25.indiaRev - f25.kfcRev - f25.phRev), n1(BL.otherRevFY26), ...indiaRows.map(r => n1(r.ot))],
      { hl: true, cells: ['**India revenue**', `**${n0(f25.indiaRev)}**`, `**${n0(f26.indiaRev)}**`, ...indiaRows.map(r => `**${n0(r.rev)}**`)] }, ['growth', '–', `+${n1((f26.indiaRev / f25.indiaRev - 1) * 100)}%`, ...indiaRows.map(r => `+${n1(r.g)}%`)],
      ['India EBITDA margin (after Ind AS 116)', `${f25.indiaMarginPct}%`, `${f26.indiaMarginPct}%`, ...segM('india').map(v => `${n1(v)}%`)],
    ], source: `${AR} (standalone accounts); ${P1}; GAM estimates. The build reproduces the model's India growth within 0.3 points (checked in SAPPHIRE.ctx.js).` } },
    { callout: `**Our view:** India is a KFC story. We assume ${BL.netAdds.join(' / ')} net new KFC stores (management: 60-80 a year) and revenue per store up ${BL.revPerStoreGrowth.join('% / ')}%: same-store sales of 4-5% less the drag from new stores, which open below the system average. Pizza Hut grows ${BL.phGrowth.join('% / ')}% with almost no new stores. The India margin rises about half a point a year to {{as.segments.0.marginPct.2|pct}} in FY29E, still below FY24's 18.7%: KFC operating leverage, partly spent on Pizza Hut, gas and wages. No merger synergies.` },
  ],
};

const intl = {
  id: 'srilanka', nav: 'Sri Lanka', kicker: 'Segment 2', title: `Sri Lanka: 16% of revenue, same-store sales up 9-16% for nine quarters, margins dented by wages and energy in Q1FY27`,
  blocks: [
    { p: `Outside India Sapphire runs ${C.business.storesJun26.slPizzaHut} Pizza Hut and ${C.business.storesJun26.slTacoBell} Taco Bell stores in Sri Lanka. Revenue rose from ₹${n0(f25.slRev)} cr (FY25) to ₹${n0(f26.slRev)} cr (FY26, +${n1((f26.slRev / f25.slRev - 1) * 100)}%) and ₹${n0(Q1.sl.rev)} cr in Q1FY27 (+${Q1.sl.growthInrPct}% in Indian rupees, +${Q1.sl.growthLkrPct}% in Sri Lankan rupees) as the economy recovered from the 2022 crisis: daily sales per store went from ₹${X.sa('FY24').slAdsK}k in FY24 to ₹${f26.slAdsK}k in FY26. The restaurant margin was ${f26.slRomPct}% in FY26 and ${Q1.sl.romPct}% in Q1FY27 (−0.7 points) after a minimum-wage increase and dearer energy; management expects it to recover over two quarters. A small Maldives subsidiary (74.74% owned) was impaired in FY25. Sri Lanka's EBITDA after Ind AS 116 is not disclosed: we take consolidated less standalone (₹${n0(f26.intlEbitda)} cr in FY26, ${f26.intlMarginPct}% of revenue).` },
    { pair: [
      { type: 'column', title: `Sri Lanka revenue: ₹${n0(q0.slRev)} cr (Q1FY26) to ₹${n0(qL.slRev)} cr (Q1FY27)`, unit: 'Restaurant sales (₹ crore)', x: QL, series: [{ name: 'Sri Lanka', values: SQ.map(q => q.slRev), fmt: 'num' }], labels: 'all', source: `${MO}; ${P1}` },
      { type: 'line', title: 'Segment EBITDA margins (before rent): ours for FY27-29E', unit: 'Segment EBITDA ÷ revenue (%), after Ind AS 116', x: ['FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'India', values: [X.sa('FY24').indiaMarginPct, f25.indiaMarginPct, f26.indiaMarginPct, ...segM('india').map(v => Math.round(v * 10) / 10)], fmt: 'pct' }, { name: 'Sri Lanka and Maldives', values: [X.sa('FY24').intlMarginPct, f25.intlMarginPct, f26.intlMarginPct, ...segM('intl').map(v => Math.round(v * 10) / 10)], fmt: 'pct' }], labels: 'all', min: 10, max: 20, source: 'Standalone and consolidated accounts (Screener.in); GAM estimates' },
    ] },
    { callout: `**Our view:** we model revenue outside India +{{as.segments.1.growth.0|pct0}} / +{{as.segments.1.growth.1|pct0}} / +{{as.segments.1.growth.2|pct0}} (high-single-digit store additions and same-store sales slowing from double digits) with the margin at {{as.segments.1.marginPct.0|pct}} in FY27E after the weak first quarter, recovering to {{as.segments.1.marginPct.2|pct}}. Sri Lanka is 100% owned, so no minorities are deducted. It is valued at the same multiple as India: the stock's own history has always included it.` },
  ],
};

const margins = {
  id: 'margins', nav: 'Rent: two EBITDAs', kicker: 'Unit economics', title: `Two EBITDAs: ${Q1.ebitdaMarginPct}% before rent, ${Q1.adjEbitdaMarginPct}% after rent in Q1FY27`,
  blocks: [
    { p: `Under Ind AS 116, store rent is not an operating expense: it becomes depreciation of a "right-of-use" asset plus interest on a lease liability. Sapphire's reported EBITDA (${Q1.ebitdaMarginPct}% of revenue in Q1FY27) therefore excludes rent; its "adjusted EBITDA" (${Q1.adjEbitdaMarginPct}%) deducts it. In FY26 the gap was ₹${n0(rent26)} cr, 7.5% of revenue, against cash lease payments of ₹${n0(f26.leasePayments)} cr (principal ₹${n0(f26.leasePrincipal)} cr + interest ₹${n0(f26.leaseInterest)} cr); we translate our forecasts at the same 95.2% ratio. Most brokers value Sapphire on the after-rent number; we value reported EBITDA with lease liabilities as debt (the same economics, and the basis on which the stock's own history and the peers' Screener multiples can be measured).` },
    { exhibit: { type: 'table', title: 'From EBITDA before rent to EBITDA after rent (₹ crore)', head: ['', 'FY25', 'FY26', ...F.years], rows: [
      ['EBITDA (after Ind AS 116, before rent; Screener basis)', n0(f25.ebitda), n0(f26.ebitda), ...F.ebitda.map(n0)], ['Cash lease payments (principal + interest)', n0(f25.leasePayments), n0(f26.leasePayments), ...leaseCash.map(n0)],
      ['Less: rent in the P&L sense', n0(f25.ebitda - f25.preIndAsEbitda), n0(rent26), ...rent.map(n0)],
      { hl: true, cells: ['**Adjusted EBITDA (after rent, pre-Ind AS 116)**', `**${n0(f25.preIndAsEbitda)}**`, `**${n0(preEbitda26)}**`, ...preEbitda.map(v => `**${n0(v)}**`)] },
      ['margin after rent', `${n1(f25.preIndAsEbitda / f25.revenue * 100)}%`, `${n1(preEbitda26 / f26.revenue * 100)}%`, ...preEbitda.map((v, i) => `${n1(v / F.sales[i] * 100)}%`)],
    ], source: `${AR} cash flow (lease payments); company presentations (adjusted EBITDA); GAM estimates (lease payments grow with stores)` } },
    { bullets: [
      '**Gross margin** 69.0% in Q1FY27 (+1.4 points): a ~2% price increase at KFC and Pizza Hut and fewer discounts. No further price increases are planned; the company passes on 50-60% of input inflation.',
      `**Restaurant margin** (store profit after rent, staff, utilities, marketing and royalty) ${Q1.restaurantEbitdaMarginPct}% for the group in Q1FY27: KFC ${Q1.kfc.romPct}%, Pizza Hut ${mn(Q1.ph.romPct)}%, Sri Lanka ${Q1.sl.romPct}%.`,
      `**Head office** about ${n1(Q1.restaurantEbitdaMarginPct - Q1.adjEbitdaMarginPct)}% of revenue (restaurant margin ${Q1.restaurantEbitdaMarginPct}% less adjusted EBITDA ${Q1.adjEbitdaMarginPct}%).`,
      `**Royalty** to Yum! ${C.business.royaltyFY26.pctOfRevenue}% of revenue (₹${n0(C.business.royaltyFY26.value)} cr in FY26): a permanent cost that brand owners do not pay.`,
    ] },
    { callout: `**So what:** after rent Sapphire earns 8 paise per rupee of sales, and depreciation of owned fit-outs takes most of that. A one-point gain in the after-rent margin is worth ~₹${n0(F.sales[0] / 100)} cr of EBITDA a year, against FY27E profit before tax of ₹{{F.pbt.0|num}} cr. That is why daily sales per store is the number to watch, and why the P/E means little.` },
  ],
};

// The merged company on our own two standalone values (Devyani's published SOTP equity + Sapphire's), per Sapphire share
const DM = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'DEVYANI.json'), 'utf8')), DAS = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'DEVYANI', 'research', 'assumptions.json'), 'utf8'));
const devEq = DM.forecast.dcf.sotp.equity, devMult = DAS.valuation.parts[0].multiple.base, tot = X.D.ownership.postMerger.shares;
const synVal = 217.5 * devMult - 320, mergedNoSyn = (devEq + V.sotp.equity) / tot, mergedSyn = (devEq + V.sotp.equity + synVal) / tot;
const row = (label, dev, note) => { const v = SW.ratio * dev, up = (v / price - 1) * 100; return [label, n2(dev), n0(v), pc1(up), require('../../src/ratings').ratingFor(up), note]; };
const MG = { mergedNoSyn, mergedSyn, perSapNoSyn: SW.ratio * mergedNoSyn, perSapSyn: SW.ratio * mergedSyn, synVal, devMult };

const merger = {
  id: 'merger', nav: 'The merger into Devyani', kicker: 'Corporate action', title: `The merger: each share becomes 1.77 Devyani shares, worth ₹${n0(SW.atMkt)} at Devyani's price and ₹${n0(SW.atTp)} at our Devyani target; our ₹{{dcf.tp|num}} is on Sapphire's own numbers`,
  blocks: [
    { p: `On 1-Jan-2026 the boards agreed to merge Sapphire into Devyani International at ${C.merger.ratio}. Yum! supports the deal (new development agreements, Pizza Hut waivers; Devyani to run Pizza Hut's marketing, technology and supply chain, buy 19 Yum!-run KFC stores in Hyderabad and pay Yum! a one-time fee of ~₹320 cr). Management estimates net synergies of ₹210-225 cr a year for the merged company, in full within two years. The appointed date is 1-Apr-2026. **Status on ${ASOF_TXT}:** board approvals (1-Jan-2026); NSE and BSE observation letters dated 12-Jun-2026 with no adverse observations; the planned purchase of 18.5% of Sapphire by Arctic International (an RJ Corp company) terminated by mutual agreement on 26-Aug-2026, so Sapphire's promoters take Devyani shares like everyone else; **approval by the Competition Commission and the NCLT process (shareholder and creditor meetings, sanction) were still pending.** Management has said the process takes 12-15 months from announcement and expects completion by the end of FY27. Sapphire's holders would receive ${n1(SW.newShares)} cr of the merged company's ${n1(tot)} cr shares (${X.D.ownership.postMerger.sapphireHoldersPct}%); the RJ Corp group would hold ${X.D.ownership.postMerger.rjCorpGroupPct}%.` },
    { exhibit: { type: 'table', title: 'Cross-check: what 1.77 Devyani shares are worth (not our target)', head: ['Devyani valued at', 'Devyani share (₹)', 'Per Sapphire share (₹)', `vs ₹${n2(price)}`, 'Rating that value would imply', 'Note'], wide: [5], rows: [
      row(`Its ${ASOF_TXT} close`, SW.devPx, `Sapphire closed ${n1(-SW.gapNow)}% below this: the market's discount for time and deal risk`),
      row('Our published Devyani target (standalone, BUY)', SW.devTp, `Our Devyani target uses Devyani's own history (${devMult}x Sep-28E EBITDA), which is far richer than Sapphire's`),
      row('Merged company at our two standalone values, no synergies', mergedNoSyn, `(Devyani ₹${n0(devEq)} cr + Sapphire ₹${n0(V.sotp.equity)} cr) ÷ ${n1(tot)} cr shares`),
      row('The same with full synergies', mergedSyn, `Adds ₹217.5 cr × ${devMult}x less the ₹320 cr Yum! fee (as in our Devyani report); management's estimate, not ours`),
      { hl: true, cells: ['**Our Sapphire target (house rule, standalone)**', `**${n2(SW.devNeeded)}** (implied)`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**', `**${X.rating}**`, `Equals 1.77 Devyani shares only if Devyani is worth ₹${n0(SW.devNeeded)}: ${pc1(SW.devNeededVsPx)} against its price and ${pc1(SW.devNeededVsTp)} against our own Devyani target`] },
    ], source: `Merger presentation (1-Jan-2026); NSE closes on ${ASOF_TXT} (Devyani ₹${n2(SW.devPx)}); GAM Research Devyani initiation (target ₹${n0(SW.devTp)}); Devyani's pre/post-amalgamation shareholding (1-Sep-2026)` } },
    { pair: [
      { type: 'line', title: `Sapphire vs swap value: ${n1(-SW.gapNow)}% below on ${ASOF_TXT}; median ${n1(-SW.post.med)}% below since the announcement`, unit: 'Sapphire price ÷ (1.77 × Devyani price) − 1 (%), weekly closes', x: SW.gapChart.map(x => x[0]), series: [{ name: 'Premium / discount to swap value', values: SW.gapChart.map(x => x[1]), fmt: 'pct', thin: true }], labels: 'last', lines: [{ v: 0, text: 'Swap value', color: '#8c8c8c' }], source: 'Screener.in weekly closes for both stocks; merger announced 1-Jan-2026' },
      { type: 'hbar', title: 'One share, four values', unit: `₹ per Sapphire share; CMP ₹${n2(price)}`, x: ['Our target (house rule)', '1.77 × Devyani\'s price', 'Merged, our two values', '1.77 × our Devyani target'], series: [{ name: 'Value', values: [V.tp, Math.round(SW.atMkt), Math.round(MG.perSapNoSyn), Math.round(SW.atTp)], fmt: 'inr' }], labels: 'all', highlight: 'Our target (house rule)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'GAM Research' },
    ] },
    { callout: `**How to read this, and the inconsistency we are flagging.** In 2025, before the announcement, Sapphire traded a median ${n1(SW.pre.med)}% above what later became the swap value; the last close before the announcement was ${n1(-SW.preClose[1])}% below it. Since then it has traded between ${n1(-SW.post.max)}% and ${n1(-SW.post.min)}% below (median ${n1(-SW.post.med)}%, ${SW.nPost} weekly closes): the stock is priced as a claim on Devyani shares, less a discount for the wait and the risk that the CCI or the NCLT delays or blocks the scheme. **Our target follows the house rule as written** (Sapphire's own forward EV/EBITDA median, ${n1(HEV.med)}x, times the QSR peers' move of ${pc1(sectorEv)} = ${evMULT.base}x), as in our ACC report when it was being merged into Ambuja. That gives {{dcf.tp|inr}} and ${X.rating}. **It does not agree with our own BUY on Devyani at ₹${n0(SW.devTp)}:** if the merger completes and Devyani is worth ₹${n0(SW.devTp)}, a Sapphire share is worth ₹${n0(SW.atTp)} (${pc1(SW.upTp)}), a BUY. The gap comes from the rule itself: Devyani's own history supports ${devMult}x, Sapphire's only ${evMULT.base}x, and the swap ratio pays Sapphire's holders in the richer paper. A reader who expects the scheme to complete should treat the swap rows above, not our target, as the value of the share; a reader who doubts it should use the target. Completion would add to Sapphire's value on this arithmetic, not subtract from it.` },
  ],
};

const moatV = X.D.moat;
const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A rented moat: exclusive Yum! territories and a well-run KFC, but no ownership of the brands and little pricing power',
  blocks: [
    { verdicts: moatV.scores.map(([f, ev, s]) => [f, ['None', 'Weak', 'Moderate', 'Strong'][s] || 'Moderate', String(ev).replace(/Rs ?/g, '₹'), s >= 3 ? 'Supports growth and site access' : s === 2 ? 'Limits what can be passed on' : 'Limits margins and returns']), head: ['Factor', 'Score', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: `${P1}; ${AR}; corporate presentation (11-Aug-2026); GAM Research` },
    { callout: `**Verdict:** ${String(moatV.verdict).replace(/Rs ?/g, '₹')}` },
  ],
};

module.exports = { india, intl, margins, merger, moat, MG };

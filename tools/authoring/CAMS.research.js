// CAMS report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in CAMS.ctx.js (ctx1 / ctx2).
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./CAMS.ctx');
const { C, F, V, n0, n1, pc, Q1, price, mv, pem, HPE, peNow, peSep, rating, ST, medAll, sectorPe, drPe, BASE, CM, fwdPeChart, shortDate, YRS, SQ, SA, multForBuy, epsCagr, VAR, VAR2, VAR3, buyBelow, epsSep28, aaum, yld, shortName } = X;
const P2 = require('./CAMS.part2'), P3 = require('./CAMS.part3'), P4 = require('./CAMS.part4'), P4b = require('./CAMS.part4b'), P5 = require('./CAMS.part5'), P6 = require('./CAMS.part6');
const P = C.profile, l12 = VAR[1], lead = VAR[2], noMove = VAR[8], self = VAR[7], mkt = VAR2[0], mosl = VAR2[1];
const f25 = SA.find(a => a.fy === 'FY25'), f26 = SA.find(a => a.fy === 'FY26');
const SET = ['CAMS', ...new Set([...BASE, ...CM])];

const cover = {
  headline: 'The registrar for two-thirds of India\'s fund money, cheaper than its history; the rule says BUY, we would underwrite less',
  lead: `CAMS keeps the investor records and processes the transactions for ${P.mktSharePct}% of India's mutual-fund AUM (₹${P.qaaumTn} trillion in Q1FY27), with ~46% EBITDA margins, no debt and a 65% payout. Volumes grow with the savings boom, but the fee per rupee keeps falling: large fund houses reset prices in FY25-26 (asset-based yield ${f25.assetYieldBps.toFixed(2)} → ${f26.assetYieldBps.toFixed(2)} bps), and the stock de-rated: on 30-Sep-2026 it traded at ${n1(peNow)}x FY28E EPS, its trailing P/E ${pc(drPe.CAMS)} against its five-year median. The street values it on **34-36x FY28E earnings** (MOSL, Nuvama, Emkay). The house rule takes its own forward median since Apr-2021 (${n1(HPE.med)}x) times the five-year move of a widened peer set (CDSL and three listed fund houses, ${pc(sectorPe)}; BSE and MCX fail the distortion test) and gives **${pem.base}x Sep-28E EPS of ₹${n1(epsSep28)}: target {{dcf.tp|inr}} ({{dcf.upside|chg}} from ₹${price}), ${rating}**, above all ${ST.length} brokers (median ₹${n0(medAll)}). **Flag:** the de-rating is CAMS's own, and the borrowed fund-house move does not reflect its price resets. The values we would underwrite are lower: ₹${n0(l12.tp)} on the last 12 months, ₹${n0(lead.tp)} on the lead's capital-market set, ₹${n0(noMove.tp)} on its own median alone; all still BUY. Only KFin's move, CAMS's own move or today's multiple gives HOLD (₹${n0(mkt.tp)}-${n0(VAR[4].tp)}). DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A duopoly with switching costs', p: `${P.mktSharePct}% of industry AUM, ${P.clients} fund-house clients including ${P.top15}; ${P.liveSipShare}% of live SIPs and ${P.eqNetSalesShare}% of equity net sales run on its platform, so new money favours it slightly more than its share.` },
    { h: 'Price resets are in the base; costs are the lever', p: `Management: this year's renewals "very muted", telescoping 2.5-3% a year, costs to grow under 10% a year and margin +1 point a year. Q1FY27: revenue +${Q1.revenueGrowth}%, margin ${Q1.opEbitdaMargin}% (${Q1.opEbitdaMarginPrev}%), profit +${Q1.patGrowth}%. We model yields ${yld.join(' / ')} bps and EBITDA margin {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}.` },
    { h: 'Growth back to ~13-14%', p: `Serviced AUM +${X.AS.revenueBuild.aaumGrowthPct.join('% / +')}% in FY27-29E; EPS +{{F.epsGrowth.0|pct}}, +{{F.epsGrowth.1|pct}}, +{{F.epsGrowth.2|pct}}. Our FY28E EPS is 3-5% below MOSL's and Emkay's: the debate is the multiple.` },
    { h: 'Why the gap with the street', p: `${pem.base}x is above the ${n1(HPE.med)}x own median because the peer set trades ${pc(sectorPe)} above its own history. At MOSL's 36x the target is ₹${n0(mosl.tp)}; a BUY needs only ${n1(multForBuy)}x Sep-28E (price below ~₹${n0(buyBelow)} on our target).` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Governance', v: 'GREEN' },
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether July\'s AUM recovery held and the margin stays above 46%.',
    'Contract renewals: any large fund house re-pricing (management expects this year\'s to be "very muted").',
    'Monthly AMFI data: industry AUM and SIP flows; CAMS\'s share against KFin as new AMCs go live.',
    'Re-architecture milestones: capitalisation (at least ₹80 cr more in FY27) and the promised cost savings.',
    'Non-MF margins: 13% in Q1FY27 against 16-17% guided for FY27; KRA volumes after the April price cut.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Serviced AUM nearly trebled since FY20', unit: 'Annual average AUM (₹ trillion); FY27-29E GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'AAUM', values: [...SA.map(a => a.aaumTn), ...aaum.map(v => Math.round(v * 10) / 10)], fmt: 'n1' }], labels: 'all', source: 'MOSL (4-Aug-2026); GAM estimates' },
      { type: 'line', title: 'Revenue per rupee of AUM keeps falling', unit: 'Revenue ÷ average AUM (bps)', x: SA.map(a => a.fy), series: [{ name: 'Yield', values: SA.map(a => a.totalYieldBps), fmt: 'n2' }], labels: 'all', min: 2.5, max: 4, source: 'MOSL (4-Aug-2026)' },
    ] },
    { pair: [
      { type: 'line', title: 'Operating margin back up after the resets', unit: 'Company-reported EBITDA margin (%)', x: SQ.map(q => q.q), series: [{ name: 'Margin', values: SQ.map(q => q.ebitdaMarginCo), fmt: 'pct' }], labels: 'all', min: 40, max: 50, source: 'Company decks' },
      { type: 'column', title: 'Profit to owners by quarter', unit: '₹ crore', x: SQ.map(q => q.q), series: [{ name: 'Profit', values: SQ.map(q => q.patOwners), fmt: 'n1' }], labels: 'all', source: 'Company decks' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: median ${n1(HPE.med)}x since Apr-2021, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: HPE.med, text: `Median: ${n1(HPE.med)}x` }, { v: pem.base, text: `Our target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices (split-adjusted); GAM estimates FY27-28E' },
      { type: 'hbar', title: 'The fund houses re-rated; CAMS did not', unit: 'Trailing P/E on 30-Sep-26 vs five-year median (%)', x: SET.map(shortName), series: [{ name: 'Move', values: SET.map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'CAMS', source: 'Screener.in; GAM Research (base = CDSL + three AMCs; BSE, MCX, KFin for comparison)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (views standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${price}`, x: [...ST.map(s => `${s.broker.split(' (')[0]} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and summaries (Apr-Aug 2026)' },
      { type: 'hbar', title: 'What would change the rating', unit: '12-month target (₹)', x: ['Market multiple', 'CAMS\'s own move', 'KFin\'s move', 'Last 12 months', 'Lead\'s set', 'Bear case', 'No sector move', 'MOSL 36x', 'GAM base'], series: [{ name: 'Target', values: [mkt.tp, self.tp, VAR[4].tp, l12.tp, lead.tp, X.SC.bear.tp, noMove.tp, mosl.tp, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.fees, P3.nonmf, P4.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, P5.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

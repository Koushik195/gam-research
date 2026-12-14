// Leela Palaces report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in THELEELA.ctx.js / ctx2.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./THELEELA.ctx');
const { C, F, V, n0, n1, pc, Q1, FY26, price, mv, hm, HEV, evNow, rating, ST, sectorDrEv, drEv, medAll, impliedMult, fwdEvChart, shortDate, YRS, stream, ann, SQ, multForBuy, ebitdaCagrFwd, epsCagrFwd, D, VAR2 } = X;
const P2 = require('./THELEELA.part2'), P3 = require('./THELEELA.part3'), P4 = require('./THELEELA.part4'), P4b = require('./THELEELA.part4b'), P5 = require('./THELEELA.part5'), P6 = require('./THELEELA.part6');
const lseg = D.street.lseg.at(-1), hold = VAR2[0], jm = VAR2.find(v => /JM/.test(v.name)), el = VAR2.find(v => /Elara/.test(v.name));

const cover = {
  headline: 'Fine palaces, at a price that has run ahead of them',
  lead: `Leela owns five palace hotels, a Coorg resort and "The Leela" brand, and manages or licenses its name to eight more hotels. The hotels are doing very well: Q1FY27 revenue rose ${Q1.revenueGrowthPct}% and EBITDA ${Q1.ebitdaGrowthPct}%. The street values it on **EV/EBITDA, at 18-22x FY28E-type earnings**, and the LSEG median target is ₹${lseg.median}. Our problem is price. Leela has traded at a median of ${n1(HEV.med)}x one-year-forward EBITDA since Sep-2025; it is now at ${n1(evNow.ev)}x, while hotel peers trade ${Math.abs(Math.round(sectorDrEv))}% below their averages of the same period. The house rule gives **${hm.base}x Sep-28E EBITDA** and a target of **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Both cross-checks are also below the price (P/E ₹${n0(mv('pe').value)}, DCF ₹${n0(mv('dcf').value)}). Two cautions: the stock has only 16 months of history, and **the rating depends on the multiple**: at today's multiple the target would be ₹${hold.tp} (${hold.rating}), at JM Financial's 20x ₹${jm.tp} (${jm.rating}), at 22x ₹${el.tp} (${el.rating}). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Hotels that out-earn the luxury market', p: `Owned hotels earned a RevPAR of ₹${n0(FY26.revpar)} in FY26 (+${FY26.revparGrowthPct}%), ${FY26.revparPremiumX}x the Indian luxury average, at a ${FY26.ebitdaMarginPct}% EBITDA margin (company basis). Leela owns the brand outright.` },
    { h: 'FY26 profit flatters the trend', p: `Profit jumped to ₹${n0(FY26.pat)} cr mostly because IPO money repaid the debt; tax was only 17.5%. We expect EBITDA +{{F.ebitdaGrowth.0|pct}} in FY27E but EPS only +{{F.epsGrowth.0|pct}}, then EPS growth of ~${Math.round(epsCagrFwd)}% a year on average to FY29E.` },
    { h: 'Growth arrives late and needs capital', p: `Ten hotels are in the pipeline, most opening in CY27-30. Dubai (25%) closes for renovation through CY27 and costs Leela ₹55-70 cr a year in losses until it reopens. We model EBITDA of ₹{{F.ebitda.2|num}} cr in FY29E; the company's FY30 goal of ~₹1,930-2,000 cr includes deals not yet signed.` },
    { h: 'A pledge that is not Leela\'s loan', p: `Brookfield\'s fund pledged 55.91% of the company in June 2026 for its own loan of up to US$500 million. Leela does not owe it, but a forced sale would hit the shares. A BUY would need ~${n1(multForBuy)}x EBITDA or a price below ~₹${n0(X.buyBelow)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Governance', v: 'AMBER' },
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (October-November 2026): July RevPAR data for Delhi was very strong (+26.6%), so the risk to our view is a beat.',
    'The October-March season: it makes ~62% of the year\'s revenue and faces a high base (Q3FY26 RevPAR +20%).',
    'Dubai: handover on 1-Jan-2027 and the first sales of the branded residences.',
    'The promoters: any sale to reach the 25% public minimum, or changes to the pledged loan.',
    'Openings at Jaisalmer, the Mumbai residences and, in late 2027, Srinagar and Bandhavgarh.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'RevPAR has beaten the year-ago quarter seven times in a row', unit: 'Revenue per available room, owned hotels (₹)', x: SQ.map(q => q.q), series: [{ name: 'RevPAR', values: SQ.map(q => q.revpar), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.37 (Q2FY25 was 1% lower than Q2FY24; Q4FY26 as restated)' },
      { type: 'stacked', title: 'Rooms and food make 87% of revenue; fees grow fastest from FY28', unit: 'Revenue by source (₹ crore); FY27E-29E GAM', x: ['FY25', 'FY26', ...YRS], series: [{ name: 'Rooms', values: [ann('FY25').room, ann('FY26').room, ...stream.room].map(Math.round), fmt: 'num' }, { name: 'Food & beverage', values: [ann('FY25').fnb, ann('FY26').fnb, ...stream.fnb].map(Math.round), fmt: 'num' }, { name: 'Fees', values: [ann('FY25').fees, ann('FY26').fees, ...stream.fees].map(Math.round), fmt: 'num' }, { name: 'Others', values: [ann('FY25').others, ann('FY26').others, ...stream.others].map(Math.round), fmt: 'num' }], minLabel: 150, source: 'AR FY26; Q1FY27 deck; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'EBITDA grows ~15% a year; profit pauses in FY27', unit: '₹ crore', x: ['FY25', 'FY26', ...YRS], series: [{ name: 'EBITDA', values: [626, 743, ...F.ebitda].map(Math.round), fmt: 'num' }, { name: 'Net profit', values: [48, 403, ...F.pat].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Company; GAM estimates (FY25 EBITDA on the company\'s adjusted basis)' },
      { type: 'column', title: 'Net debt: the IPO money is already invested', unit: 'Net debt excluding leases (₹ crore)', x: ['Mar-25', 'Jun-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Net debt', values: [2568, 228, 1271, 1332], fmt: 'num' }], labels: 'all', source: 'Company decks' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: median ${n1(HEV.med)}x since Sep-2025, ${n1(evNow.ev)}x now`, unit: 'EV ÷ next full-year EBITDA (x), since listing', x: fwdEvChart.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: fwdEvChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HEV.med, text: `Median: ${n1(HEV.med)}x` }, { v: hm.base, text: `Our target: ${hm.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; company net debt; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Leela re-rated while its peers de-rated', unit: `Trailing EV/EBITDA on ${X.ASOF_TXT} vs median since 1-Sep-2025 (%)`, x: ['THELEELA', ...X.PEER_SYMS].map(X.shortName), series: [{ name: 'Move', values: ['THELEELA', ...X.PEER_SYMS].map(s => Math.round(drEv[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'The Leela', source: 'Screener.in; GAM Research' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (views standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${n1(price)}`, x: [...ST.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and Reuters items (Apr-Aug 2026); two are from search snippets only' },
      { type: 'hbar', title: 'Who owns the company, and what is pledged', unit: '% of shares, Jun-2026', x: ['Brookfield, pledged', 'Brookfield, no direct pledge', 'Public'], series: [{ name: 'Share', values: [55.91, 20.0, 24.09], fmt: 'pct' }], labels: 'all', highlight: 'Brookfield, pledged', source: 'Promoters\' disclosure to BSE, 1-Jul-2026' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.hotels, P3.fees, P3.ventures, P4.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, P5.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

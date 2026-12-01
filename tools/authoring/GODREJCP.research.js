// GCPL report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// four geography chapters, categories and palm oil, currency, moat, Q1FY27 and the CEO change, earnings quality, ownership,
// governance, forecasts, street, valuation, risks, glossary, statement notes). Shared inputs in GODREJCP.ctx.js. Forecast and
// valuation figures are live tokens ({{...}}) or computed from the model, so they follow assumptions.json. As of 30-Sep-2026.
const X = require('./GODREJCP.ctx');
const { F, V, SC, n0, n1, SQ, price, mv, MULT, HB, sBaseWk, epsSep, rating, withTp, peFY28, peSep28, SET_FACTOR, derate, SET, shortName, shortDate, SK, SNAME, SEGF, YRS, fy26, Q1, CONS, medTp, netDebtCo, EX = X.C.exceptional.rows } = X;
const P2 = require('./GODREJCP.part2'), P3 = require('./GODREJCP.part3'), P3B = require('./GODREJCP.part3b'), P4 = require('./GODREJCP.part4'), P4B = require('./GODREJCP.part4b'), P5 = require('./GODREJCP.part5'), P5B = require('./GODREJCP.part5b'), P6 = require('./GODREJCP.part6');
const PEAK = Math.max(...X.S.charts.price.Price.filter(([d]) => d >= '2025-10-01' && d <= X.ASOF).map(([, p]) => p)), fromPeak = (price / PEAK - 1) * 100;
const sh = k => Math.round(fy26[`${k}Rev`] / fy26.totRev * 100);
const preCeo = X.S.charts.price.Price.find(([d]) => d === '2026-08-07')?.[1] || 1050, sinceCeo = (price / preCeo - 1) * 100;

const cover = {
  headline: 'Volumes are back, but a CEO exit, a crude-derivative cost shock and a de-rated sector have reset the price: on the street\'s P/E method GCPL has {{dcf.upside|chg}} upside',
  lead: `Godrej Consumer Products (GCPL), 53.1% owned by the Godrej family, sells household insecticides (Good Knight, HIT), soaps (Cinthol, Godrej No.1), hair colour (Godrej Expert), air fresheners (Aer), deodorants and condoms (Park Avenue, KamaSutra) in India (${sh('in')}% of FY26 revenue of ₹${n0(fy26.totRev)} cr) and hair care, insecticides and air care in Indonesia (${sh('id')}%), Africa, the USA and the Middle East (${sh('af')}%) and Latin America (${sh('ot')}%). Growth has turned: consolidated volume growth rose from 3% (Q2FY26) to ${Q1.uvgPct}% in Q1FY27 and revenue grew ${Q1.nsGrowthPct}%. Then MD & CEO Sudhir Sitapati resigned on 10-Aug-2026; the stock is ${Math.abs(Math.round(sinceCeo))}% below its pre-results price and ${Math.abs(Math.round(fromPeak))}% below its 12-month high. EPS before exceptional items grew only 3.6% a year in FY21-26; we forecast ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E (~${n1(X.epsCagrFwd)}% a year), 5-8% below consensus because we expect the India destocking and higher media spend to hold margins below the "normative" range. At ₹${n0(price)} GCPL trades at ${n1(peSep28)}x Sep-28E EPS against a ${n1(HB.med)}x forward median since 2021, while the FMCG set trades ${Math.abs(SET_FACTOR)}% below its own medians. The street values GCPL on **P/E** (32-45x). Applying **${MULT.base}x to Sep-28E EPS of ₹${n1(epsSep.base)}** (the ${n1(HB.med)}x median × the FMCG sector factor of ${(1 + SET_FACTOR / 100).toFixed(3)}) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}; DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The volume engine has restarted, in every geography', p: `UVG was 8%, 3%, 7%, 6% and ${Q1.uvgPct}% in the last five quarters. India's "speedboats" (Fab liquid detergent, Good Knight incense sticks, Aer air fresheners, Spic toilet cleaner) reached ${Q1.speedboatsPctStandalone.Q1FY27}% of India sales; GCPL gained household-insecticide share for the first time in about a decade; Indonesia grew ${Q1.segments.id.cc}% in constant currency; Africa ${Q1.segments.af.cc}%, led by air care. We model revenue +{{F.salesGrowth.0|pct}} in FY27 and ~10% after.` },
    { h: 'Margins are the weak link, and FY27 has new costs', p: `India's operating margin was ${Q1.segments.in.m}% in Q1FY27 against a "normative" 24-26%: LPG, kerosene and LABSA trebled after the West Asia war. H2 should recover, but the new CEO is correcting ₹125-150 cr of distributor inventory and adding ~₹200 cr a year of media. We model consolidated EBITDA +{{F.ebitdaGrowth.0|pct}} in FY27, below the "double-digit" guidance, and margins of {{F.ebitdaMargin.0|pct}}-{{F.ebitdaMargin.2|pct}}.` },
    { h: 'A new CEO with a good Africa record, and a team still being built', p: 'Aasif Malbari (CFO since 2023, President Africa) took over on 11-Aug-2026 with guidance unchanged. As Africa president he lifted operating margins from ~9-10% (FY24) to ~15% (FY26) by doubling media behind air care. An India CEO and a Global CFO are still to be hired; the exit came days after the board approved Sitapati\'s reappointment, and five years under him delivered only ~5% sales and ~3% adjusted-profit CAGR (MOSL).' },
    { h: 'Valuation: fair-to-cheap on the house multiple, not on cash flows', p: `GCPL trades at ${n1(peFY28)}x FY28E, ${Math.abs(Math.round(X.fwdNowVsMed))}% below its ${n1(HB.med)}x forward median, a bigger discount than the FMCG set's ${SET_FACTOR}%. The house rule gives ${MULT.base}x and {{dcf.tp|inr}}, below the street median target of ₹${n0(medTp)} because our EPS is lower. A DCF at an 11.9% cost of equity gives only ₹${n0(mv('dcf').value)}: like every premium Indian staple, the price assumes a low discount rate.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' }, { k: 'Balance sheet', v: 'GREEN' }, { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Governance', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the first quarter under the new CEO; India margins, the pace of destocking and Africa\'s currency tailwind.',
    'Appointment of an India CEO and a Global CFO (announced as "in the next few months").',
    'Crude, LPG, kerosene and palm-oil prices; GCPL\'s next price increases; El Nino (hurts India HI in H1, helps Indonesia and India\'s winter HI season).',
    'Completion of the ₹125-150 cr India trade-inventory correction (over Q2-Q4FY27).',
    'African and Indonesian currencies against a weak rupee; the tailwind is expected to fade late in H2FY27.',
    'Strength of Nature hair-relaxer litigation in the US (discovery phase; no estimate of liability).',
  ],
};

const sortedPeers = [...SET].sort((a, c) => derate[c] - derate[a]);
const uq = SQ.filter(q => q.uvgCons != null);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Volume growth: 3% (Q2FY26) to ${Q1.uvgPct}% (Q1FY27)`, unit: 'Underlying volume growth, YoY (%)', x: uq.map(q => q.q), series: [{ name: 'Consolidated', values: uq.map(q => q.uvgCons), fmt: 'pct' }, { name: 'India', values: uq.map(q => q.uvgIn), fmt: 'pct' }], labels: 'all', source: 'GCPL results decks Q1FY26-Q1FY27' },
      { type: 'stacked', title: 'Revenue by geography: India ~60%, Africa the fastest-growing in our build', unit: 'Revenue from operations (₹ crore); FY26 actual, FY27-29E GAM', x: ['FY26', ...YRS], series: SK.map(k => ({ name: SNAME[k], values: [fy26[`${k}Rev`], ...SEGF[k].revenue.map(Math.round)], fmt: 'num' })), minLabel: 1e9, source: `AR FY26 note 51; GAM estimates. FY29E: India ₹${n0(SEGF.in.revenue[2])} cr, Africa/USA/ME ₹${n0(SEGF.af.revenue[2])} cr, Indonesia ₹${n0(SEGF.id.revenue[2])} cr, LatAm & others ₹${n0(SEGF.ot.revenue[2])} cr` },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 18-22% since FY19; we model {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}', unit: 'EBITDA margin on revenue (%); FY25 onward on the restated revenue basis', x: 'fin.labels', from: 'FY19', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 14, max: 26, source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'EPS before exceptional items: ₹17.1 (FY21) to ₹20.5 (FY26); ~12% a year next', unit: 'EPS before exceptional items (₹); FY27-29E = GAM', x: [...EX.map(e => e.fy), ...YRS], series: [{ name: 'EPS', values: [...EX.map(e => e.epsBei), ...F.eps.map(e => Math.round(e * 10) / 10)], fmt: 'n1' }], labels: 'all', source: 'Screener.in; AR FY25-26 note 36; GAM' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(peFY28)}x on FY28E vs a ${n1(HB.med)}x median since 2021`, unit: 'Price ÷ next full-year EPS before exceptional items (x), weekly', x: sBaseWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sBaseWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Our target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in and NSE prices; EPS before exceptional items; GAM estimates FY27-28E' },
      { type: 'hbar', title: `The FMCG set trades ${Math.abs(SET_FACTOR)}% below its five-year P/E (median)`, unit: 'Trailing P/E at the 30-Sep-2026 close vs five-year median (%)', x: [...sortedPeers.map(shortName), 'Godrej Consumer (Screener)'], series: [{ name: 'vs median', values: [...sortedPeers.map(s => derate[s]), X.ownDrScr], fmt: 'pct' }], labels: 'all', highlight: 'Godrej Consumer (Screener)', source: 'Screener.in P/E series; asof-peers.js; sector-factor.js' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...withTp.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press summaries (Jul-Sep 2026); GAM Research' },
      { type: 'hbar', title: 'Target, cross-checks and scenarios', unit: '₹ per share', x: ['DCF', 'Bear case', 'CMP', 'EV/EBITDA', 'GAM target', 'Bull case'], series: [{ name: 'Value', values: [Math.round(mv('dcf').value), SC.bear.tp, price, Math.round(mv('ev').value), V.tp, SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM target', source: 'GAM Research' },
    ] },
  ],
};

const valuation = { ...P5.valuation, blocks: [...P5.valuation.blocks, ...P5B.valuationTail] };
module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.india, P3.indonesia, P3.gaum, P3.latam, P3B.categories, P3B.currency, P3B.moat, p.financials, p.margins, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4B.governance, P4B.forecasts, P5.street, valuation, P5B.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

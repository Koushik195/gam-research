// CMPDI report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in CMPDI.ctx.js / ctx2.js.
const X = require('./CMPDI.ctx');
const { C, F, V, A, n0, n1, price, PEW, MULT, altTp, epsSep, sectorW, rating, medTp, HD, fwdNow, sepNow, mv, Q1, FY26, pc1, trailPe, BL, YRS, LINES, LAB, SA, fwdPe, ISSUE, hiPx, loPx, b, epsX26 } = X;
const P2 = require('./CMPDI.part2'), P3 = require('./CMPDI.part3'), P4 = require('./CMPDI.part4'), P5 = require('./CMPDI.part5'), P6 = require('./CMPDI.part6');
const peMult = MULT.base;
const dcfV = Math.round(mv('dcf').value);
const SY = ['FY23', 'FY24', 'FY25', 'FY26', ...YRS];
const CL = C.clients;

const cover = {
  headline: 'Coal India\'s own consultant: secure work and high margins, but one client whose coal plans are slowing',
  lead: `CMPDI explores coal and mineral blocks, plans and designs mines, and monitors their environment for Coal India, which owns 85% of it and gave it ${CL.cilShare['9MFY26']}% of its revenue in the nine months to December 2025; the Ministry of Coal's exploration scheme paid for ${CL.cssFunding['9MFY26'][1]}% of revenue. Coal India sold 15% in a ₹1,842 cr offer for sale at ₹${ISSUE}; the stock listed on 30-Mar-2026 below the issue price, rose to ₹${n0(hiPx[1])} in July on strong Q1FY27 results (revenue +17.6%, profit +54%) and closed at ₹${n1(price)} on ${X.ASOF_TXT}. FY26 profit fell 8% on ₹90 cr of back pay; before it, EPS was ₹${epsX26.toFixed(2)}. The one broker with a fundamental target, HDFC Securities, uses **P/E** (23.75x FY28E, ₹${n0(HD.tp)}). We forecast EPS of ₹${F.eps[0].toFixed(2)} / ₹${F.eps[1].toFixed(2)} / ₹${F.eps[2].toFixed(2)} for FY27-29E. The stock has traded for only six months, so the house rule applies **${peMult}x** (CMPDI's ${n1(PEW.med)}x median one-year-forward P/E since 1-Apr-2026, adjusted ${pc1(sectorW)} for how government-owned consultants moved over the same months) to **Sep-28E EPS of ₹${n1(epsSep.base)}**: **{{dcf.tp|inr}} ({{dcf.upside|chg}}); we initiate with ${rating}.** The own history is short (thin, flagged); the DCF (₹${n0(dcfV)}) says the price already pays for steady growth. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Work comes by nomination', p: `CMPDI is "the preferred consultant for Coal India" and gets most assignments on nomination; it has 61% of India's mining-consultancy market (CRISIL). The other side: ${CL.govtShare['9MFY26']}% of revenue is from government bodies and the top ten clients give ${CL.top10Share['9MFY26']}%.` },
    { h: 'The client is slowing', p: `Coal India produced 768 MT in FY26 (781 MT in FY25) and 4.5% less in April-August 2026 than a year earlier; its FY27 aim is 815 MT. Its capex stays near ₹16,500 cr and the exploration scheme keeps funding drilling (FY27 target 12.0 lakh m, +4%). We forecast revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}.` },
    { h: 'Margins have reset lower', p: `EBITDA margin was 42% in FY24 and 33.6% in FY26 (37.5% before back pay): new pay scales from January 2026 and outsourced drilling (₹548 cr, +27%) weigh. We model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}.` },
    { h: 'Valuation: fair, with cash', p: `At ₹${n1(price)} CMPDI trades at ${n1(trailPe)}x trailing and ${n1(fwdNow)}x our FY28E EPS; government consultants trade at ${n1(X.peerPeMin)}-${n1(X.peerPeMax)}x trailing. ₹1,265 cr of net cash is 8% of the market value. The EV/EBITDA cross-check gives ₹${n0(mv('ev').value)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
    { k: 'Thin own history', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): exploration billing against the 12.0 lakh m drilling target and whether margins hold near Q1\'s 30% in a seasonally stronger quarter.',
    'Coal India\'s production and capex through FY27 (output was 4.5% lower in April-August 2026), and its plan for new mines.',
    'The Union Budget in February 2027: the Ministry of Coal\'s exploration scheme, which paid 35-37% of CMPDI\'s revenue.',
    'Non-Coal-India work: rare-earth exploration in Rajasthan, MoUs with MECL and NML, the Mozambique project report, mine-closure assignments.',
    'Further share sales by Coal India: it holds 85% and must bring its stake to 75% within the five years the rules allow.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: ₹1,386 cr (FY23) to ₹2,317 cr (FY26); we forecast ₹3,016 cr in FY29E', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in (standalone); GAM estimates' },
      { type: 'stacked', title: 'Exploration is half of revenue and most of the growth', unit: '₹ crore; FY27-29E = GAM', x: SY, series: LINES.map(k => ({ name: LAB[k].replace(/ \(.*\)/, ''), values: SY.map(y => Math.round(BL[y][k])), fmt: 'num' })), labels: 'none', source: 'RHP (FY23-24); results presentations (FY25-26); GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Segment margin, FY26 before back pay: geomatics 79%, environment 68%, exploration 17%', unit: 'Segment profit ÷ segment revenue (%)', x: LINES.map(k => LAB[k].replace(/ \(.*\)/, '')), series: [{ name: 'FY25', values: LINES.map(k => Math.round(X.segM('FY25', k) * 10) / 10), fmt: 'pct' }, { name: 'FY26 before back pay', values: LINES.map(k => Math.round(X.segM('FY26', k, true) * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Q4FY26 results presentation (21-Apr-2026)' },
      { type: 'line', title: 'Coal India group share of revenue: 83% (FY23) to 66% (9MFY26)', unit: '% of revenue from operations', x: ['FY23', 'FY24', 'FY25', '9MFY26'], series: [{ name: 'Coal India group', values: [CL.cilShare.FY23, CL.cilShare.FY24, CL.cilShare.FY25, CL.cilShare['9MFY26']], fmt: 'pct' }, { name: 'Ministry of Coal exploration scheme', values: [CL.cssFunding.FY23[1], CL.cssFunding.FY24[1], CL.cssFunding.FY25[1], CL.cssFunding['9MFY26'][1]], fmt: 'pct' }], labels: 'all', min: 0, max: 100, source: 'RHP (12-Mar-2026), risk factors 1 and 4' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹9.34 (FY25), ₹8.59 (FY26, after back pay); ₹11.49 in FY29E', unit: 'EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n2' }], labels: 'all', source: 'Screener.in (standalone); GAM estimates' },
      { type: 'line', title: 'EBITDA margin: 42% (FY24) to 34% (FY26); about 34-35% ahead', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 20, max: 45, source: 'Screener.in (standalone); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E since listing: ${n1(loPx[1] / X.epsBy[2028])}x in April, ${n1(hiPx[1] / X.epsBy[2028])}x in July, ${n1(fwdNow)}x on 30-Sep`, unit: 'Price ÷ next full-year EPS (x); daily closes', x: fwdPe.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPe.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: PEW.med, text: `Median since 1-Apr-2026: ${n1(PEW.med)}x` }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in daily prices; realised FY26 EPS for 30-31 Mar, GAM FY28E EPS from April' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n1(price)}`, x: ['HDFC Securities (Aug-26)', 'Bajaj Broking, technical (Jul-26)', 'GAM (base)'], series: [{ name: 'Target', values: [HD.tp, X.ST.find(s => s.technical).tp, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'HDFC Securities Pick of the Week (2-Aug-2026); Bajaj Broking research desk (27-Jul-2026)' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.customer, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

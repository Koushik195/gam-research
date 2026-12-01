// ITC report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry and the tax change, tailwind
// test, cigarettes, FMCG-Others, agri and paper, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation,
// verdict, glossary, statement notes). Shared inputs in ITC.ctx.js / ctx2.js. Forecast and valuation figures are live tokens
// ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./ITC.ctx');
const { C, F, V, n0, n1, pc, price, mv, rating, PE, segE28, part, impliedCigPe, medAll, streetLo, streetHi, sotpN, methods, OWN, ann, qq, SEG, YRS, epsCagr, divYield, cigShare, volIdx, BL } = X;
const P2 = require('./ITC.part2'), P2b = require('./ITC.part2b'), P3 = require('./ITC.part3'), P3b = require('./ITC.part3b'), P4 = require('./ITC.part4'), P4b = require('./ITC.part4b'), P5 = require('./ITC.part5'), P5c = require('./ITC.part5c'), P6 = require('./ITC.part6');
const cigPs = part(/^FMCG - Cigarettes/).perShare, fmcgPs = part(/^FMCG - Others/).perShare;

const cover = {
  headline: 'The tax man took a year of cigarette profit; the price already reflects most of it, but not more',
  lead: `ITC is India's dominant cigarette maker (~${Math.round(cigShare(0))}-82% of segment profit) with a ₹24,000 cr FMCG business, agri trading, paperboards and a ~₹30,700 cr treasury. On 1-Feb-2026 the government replaced the GST compensation cess with a specific excise duty and moved cigarettes to 40% GST on the retail price: tax incidence rose ~35%. ITC raised prices in steps and absorbed the rest; in Q1FY27 cigarette volumes fell ~5%, net cigarette revenue 25% and cigarette EBIT 35%. The street values ITC on a **sum of the parts** (${sotpN} of the ${methods.length} brokers that disclose a method). Deriving each segment's P/E from its closest listed peers (cigarettes ${PE.cig.base}x from Godfrey Phillips and VST; FMCG-Others ${PE.fmcg.base}x from the FMCG set after its 27.4% de-rating) and adding ITC Hotels and EIH at market less 20% and net cash gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** That is below every street target (₹${streetLo}-${streetHi}, median ₹${n0(medAll)}). The cross-checks are higher (P/E ₹${n0(mv('pe').value)}, DCF ₹${n0(mv('dcf').value)}) but neither clears the BUY threshold. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A great franchise hit by a policy shock', p: `Cigarette EBIT grew from ₹13,498 cr (FY21) to ₹22,246 cr (FY26) on ~70% margins. The new tax cut Q1FY27 cigarette EBIT to ₹3,770 cr (consolidated, −31%). We assume ITC restores pre-hike EBIT per stick by Q4FY27, as it says it aims to, on volumes ~6% lower: cigarette EBIT ₹${n0(SEG.cig.adjEbitda[0])} cr in FY27E, ₹${n0(SEG.cig.adjEbitda[1])} cr in FY28E.` },
    { h: 'Illicit trade is the real risk', p: 'Illicit cigarettes were already ~1/3 of the legal industry and cost ~₹23,000 cr of tax a year (ITC); India is the 4th largest illicit market. After the FY13-FY17 hikes legal volumes fell for years. ITC\'s staggered pricing is designed to avoid that; the bear case ({{scen.bear.tp|inr}}) assumes it fails.' },
    { h: 'The rest of ITC is real but small', p: `FMCG-Others grew 15% in Q1FY27 (consolidated) but earns a ~7.4% EBIT margin; Agri and Paper are cyclical; Century Pulp (₹3,500 cr, completed 1-Aug-2026) adds scale at the bottom of the paper cycle. Together the non-cigarette businesses are worth ~₹${n0(X.opVal / X.sh - cigPs)} a share in our SOTP against ₹${n0(cigPs)} for cigarettes.` },
    { h: 'Cheap on its own history, fair on its parts', p: `At ₹${n0(price)} ITC trades at ${n1(X.fwdPe)}x our FY28E EPS against an own forward median of ${n1(OWN.base.median)}x since Apr-2021, and yields ~${n1(divYield)}%. But EPS grows only ~${n1(epsCagr)}% a year FY26-29E, and the market already pays ~${n1(impliedCigPe)}x for cigarettes in our SOTP (we use ${PE.cig.base}x). We would buy below ~₹${n0(X.buyBelow)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the first full quarter after the remaining price increases; watch cigarette EBIT per stick and volumes against the ~5% Q1 decline.',
    'Further cigarette price increases (12-13% more needed to restore pre-hike EBIT per stick, per ICICI Direct) and any sign of illicit trade gaining.',
    'Union Budget FY28 (Feb-2027) and GST Council decisions on tobacco: another increase would reset the recovery.',
    'Paperboards: anti-dumping duty on Indonesian board (recommended by DGTR, pending the Finance Ministry) and the MIP that ran to 30-Sep-2026; Century Pulp integration.',
    'BAT\'s ~23%: any further block sale is supply, not news about value.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Cigarettes are ~80% of segment profit', unit: 'Segment EBIT, FY26 (₹ crore, consolidated)', x: ['Cigarettes', 'FMCG-Others', 'Agri', 'Paper', 'Others'], series: [{ name: 'EBIT', values: [ann('FY26').cigEbit, ann('FY26').fmcgEbit, ann('FY26').agriEbit, ann('FY26').paperEbit, ann('FY26').othEbit], fmt: 'num' }], labels: 'all', source: 'AR FY26 note 31' },
      { type: 'column', title: 'The tax change in one quarter: gross up 74%, net down 22%', unit: 'Consolidated cigarette revenue (₹ crore)', x: ['Q1FY26', 'Q1FY27'], series: [{ name: 'Gross (incl. excise)', values: [qq('Q1FY26').cigGross, qq('Q1FY27').cigGross], fmt: 'num' }, { name: 'Net of excise', values: [qq('Q1FY26').cigNet, qq('Q1FY27').cigNet], fmt: 'num' }], labels: 'all', source: 'MOSL 1QFY27 update (Exhibit 3, from company filings)' },
    ] },
    { pair: [
      { type: 'column', title: 'Cigarette EBIT: ₹5,500 cr a quarter to ₹3,770 cr', unit: 'Consolidated cigarette EBIT by quarter (₹ crore)', x: X.SQ.map(q => q.q), series: [{ name: 'Cigarette EBIT', values: X.SQ.map(q => q.cigEbit), fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'MOSL 1QFY27 update (Exhibit 3)' },
      { type: 'line', title: 'Volumes: +3-7% a quarter, then −5%', unit: 'Cigarette volume growth, year on year (%)', x: X.SQ.filter(q => q.cigVolGrowth != null).map(q => q.q), series: [{ name: 'Volume growth', values: X.SQ.filter(q => q.cigVolGrowth != null).map(q => q.cigVolGrowth), fmt: 'pct' }], labels: 'all', min: -8, max: 10, source: 'JM Financial 1-Aug-2026 (company commentary); Q1FY27: ICICI Direct, PL' },
    ] },
    { pair: [
      { type: 'column', title: 'Our path: EBIT per stick back by Q4FY27 on lower volumes', unit: 'Cigarette EBIT (₹ crore); FY27E-29E GAM', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'Cigarette EBIT', values: [ann('FY24').cigEbit, ann('FY25').cigEbit, ann('FY26').cigEbit, ...SEG.cig.adjEbitda.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'AR FY24-26; GAM estimates' },
      { type: 'hbar', title: `Most of the value is cigarettes: ₹${n0(cigPs)} of {{dcf.tp|inr}}`, unit: '₹ per share, base-case SOTP', x: X.P.map(p => p.name.replace(/ \(.*| at .*|: .*/, '')), series: [{ name: '₹/share', values: X.P.map(p => Math.round(p.perShare)), fmt: 'num' }], labels: 'all', source: 'GAM Research' },
    ] },
    { pair: [
      { type: 'line', title: `Own forward P/E: median ${n1(OWN.base.median)}x since Apr-21, ${n1(X.fwdPe)}x now`, unit: 'Price ÷ next full-year EPS before exceptional items (x), consistent through the demerger', x: OWN.chart.map(x => x[0]), series: [{ name: 'Forward P/E', values: OWN.chart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.base.median, text: `Median: ${n1(OWN.base.median)}x` }, { v: mv('pe').mult, text: `Cross-check: ${mv('pe').mult}x`, color: '#cf8f1f' }], source: 'Screener.in prices (demerger factor undone); EPS before exceptional items; GAM FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (post-Q1 notes)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...X.ST.map(s => s.broker.replace(/ \(.*/, '')), 'GAM (base)'], series: [{ name: 'Target', values: [...X.ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and Business Today roundup (31-Jul to 4-Aug-2026)' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2b.industry, P2b.tailwind, P3.cigarettes, P3b.fmcg, P3b.agriPaper, P4.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, P5.valuation, P5c.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

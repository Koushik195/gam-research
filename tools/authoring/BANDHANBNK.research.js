// Bandhan Bank report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in BANDHANBNK.ctx.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./BANDHANBNK.ctx');
const { F, V, SG, n0, n1, pc, price, pbMult, bvSep28, pbExTrough, pbAll, setMove, fwdPb, fwdPbNow, trailPbNow, rating, ST, Q1, mv, tpMed, underwrite, sens, selfMove } = X;
const P2 = require('./BANDHANBNK.part2'), P3 = require('./BANDHANBNK.part3'), P4 = require('./BANDHANBNK.part4'), P5 = require('./BANDHANBNK.part5'), P6 = require('./BANDHANBNK.part6');
const last12 = sens[7], post = sens[6];

const cover = {
  headline: `The house rule says ${rating} at {{dcf.tp|inr}}; the honest value is nearer ₹${n0(underwrite)}. Bandhan is cheap because its returns have fallen, not because the market has missed something`,
  lead: `Bandhan Bank is India's largest micro-lender turned universal bank: ₹1.56 lakh cr of gross advances (34% group micro-loans and small-business loans in the east, 22% housing, 33% wholesale, 10% retail), ₹1.65 lakh cr of deposits and ~3.2 crore customers. Two micro-loan stress rounds (FY22, FY25-26) cut ROE from 23% (FY20) to 4.9% (FY26); Q1FY27 profit rose 35% but management cut its exit-FY27 ROA goal to 1.2-1.4% from 1.6-1.8% and the stock fell ~17% in a day. The street values it on **P/B, ~1.2x FY28E book; 14 targets ₹130-260, median ₹${n0(tpMed)}**. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} (FY27-29E) and ROE rising to {{F.roe.2|pct}}. The house rule (its own forward P/B median since 2021, ${pbAll}x, × the mid-size bank set's ${pc(setMove)} move) gives **${pbMult}x Sep-28E book of ₹${n0(bvSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating} by the rule.** We flag it: the rule measures peers that re-rated while Bandhan de-rated ${pc(selfMove)} for its own reasons. The last 12 months' multiple gives ₹${n0(last12.tp)}, justified P/B ₹${n0(mv('jpb').value)} and residual income ₹${n0(mv('ri').value)}; we would underwrite ~₹${n0(underwrite)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The micro-loan cycle has turned', p: `Credit cost fell from 3.5% (Q1FY26) to 1.8% in Q1FY27; the EEB stress pool (overdue plus bad micro-loans) is down 31% in a year to ₹3,980 cr, collections excluding NPAs are ~99%, and 96% of micro-borrowers owe money to Bandhan plus at most two other lenders. Gross NPA is 3.1% (5.0% a year ago) after a ₹2,600 cr ARC sale.` },
    { h: 'But returns are structurally lower', p: `The bank is shrinking its highest-yield micro-loan book (EEB 34% of advances from 41% in Mar-25) in favour of housing, wholesale and retail loans that earn far less. NIM fell from 7.1% (FY25) to 6.2%, CASA from 39% (Mar-23) to 29%, and cost-to-income rose to 61.5% (Q1FY27) on tech spending. Management now hopes for 1.2-1.4% ROA by Q4FY27; we forecast ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}}, below a 13.7% cost of equity until FY29.` },
    { h: 'Concentrated and cyclical', p: 'West Bengal and Assam are the core of the micro-loan book; the bank has had two stress rounds in five years (Covid and the Assam micro-loan crisis in FY21-22, industry-wide over-leverage in FY25-26). FY27 risks named by management: energy prices from the Middle East war, an erratic monsoon and costlier deposits. The founder CEO left in 2024; a former SBI and Indian Overseas Bank chief has run the bank since Nov-2024.' },
    { h: 'Cheap on book, fairly priced on returns', p: `At ₹${n0(price)} the stock trades at ${n1(trailPbNow)}x Mar-26 book and ${n1(fwdPbNow)}x our FY28E book, against a ${pbAll}x median forward P/B since 2021 (2.0x before Apr-2024, 1.0x since). The house rule reads this de-rating as upside because the mid-size bank set re-rated by ${pc(setMove)}. On returns, ~1x book is about right for a 11-13% ROE: justified P/B ${n1(V.justifiedPb)}x. The post-2024 window with the set's same-window move gives ₹${n0(post.tp)}.` },
  ],
  keyRows: [['Net advances (₹ cr)', 'aum', 'num'], ['Advances growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NII ÷ avg advances', 'nim', 'pct'], ['Credit cost (on advances)', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA (on assets)', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Asset quality', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): first read on whether credit cost holds near 1.8% through the monsoon quarter and whether opex keeps rising faster than income.',
    'Monsoon and kharif output in West Bengal, Assam and the other eastern states where the micro-loan book is concentrated.',
    'Deposit costs: the bank is cutting bulk deposits; CASA growth (+16% YoY in Q1) against a 6.4% cost of funds.',
    'Progress toward 1.2-1.4% ROA by Q4FY27 (Q1FY27: 1.0%).',
    'Promoter stake (37.54% at Jun-2026, from 40.92% a year earlier) and any holding-company restructuring; management called the media reports "rumors" on 28-Apr-2026.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const QN = SG.quarterly.find(q => q.q === 'Q1FY27'), keys = SG.lines.map(l => l.key).filter(k => k !== 'ibpc');
const nm = Object.fromEntries(SG.lines.map(l => [l.key, l.name.replace(/ \(.*\)$/, '')]));
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Advances still grow ~14-16% a year', unit: 'Net advances at March (₹ \'000 crore)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Net advances', ref: 'fin.aum', scale: 0.001, fmt: 'num' }], labels: 'all', source: 'Company presentations; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Micro-loans are now a third of the book', unit: 'Share of gross advances, Jun-2026 (%)', x: keys.map(k => nm[k]), series: [{ name: 'Share', values: keys.map(k => Math.round(QN[k] / QN.total * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation p9 (IBPC 0.6% not shown)' },
    ] },
    { pair: [
      { type: 'column', title: 'Credit cost: ~3% in FY24-26, 1.8% in Q1FY27, falling', unit: 'Provisions ÷ average net advances (%); FY27-29E GAM', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', min: 0, source: 'Company, Screener.in; GAM estimates' },
      { type: 'line', title: 'Yield falls as micro-loans shrink; funding cost does not', unit: '% of average net advances (interest earned incl. investments, NII) or of average deposits + borrowings (cost)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'Interest earned ÷ advances', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }, { name: 'NII ÷ advances', ref: 'fin.nim', fmt: 'pct' }], labels: 'ends', min: 4, max: 18, source: 'Company, Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Book per share grows ~8-12% a year', unit: 'Book value per share at March (₹)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'BVPS', ref: 'fin.bvps', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'line', title: 'ROE: back to low teens only by FY29E', unit: 'ROE and ROA on total assets (%)', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }, { name: 'ROA', ref: 'fin.roa', fmt: 'pct' }], labels: 'ends', min: 0, max: 30, source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: from ~2.5x in 2021 to ${n1(fwdPbNow)}x`, unit: `Price ÷ next full-year book value per share (x); orange line = our ${pbMult}x (house rule)`, x: fwdPb.map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPb.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, min: 0, lines: [{ v: pbAll, text: `Median since 2021: ${pbAll}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book value per share; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Jul-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (house rule)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (house rule)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes via Business Today, Outlook Business, Trendlyne, JM Financial (22/23-Jul-2026); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.spread, P3.quality, P4.funding, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

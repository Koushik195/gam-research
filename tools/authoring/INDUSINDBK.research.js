// IndusInd Bank report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in INDUSINDBK.ctx.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./INDUSINDBK.ctx');
const { F, V, SG, n0, n1, pc, price, pbMult, bvSep28, pbAll, pbPost, setMove, fwdPb, fwdPbNow, trailPbNow, rating, ST, Q1, mv, tpMed, tpLo, tpHi, underwrite, underwriteMult, selfMove, movePost } = X;
const P2 = require('./INDUSINDBK.part2'), P3 = require('./INDUSINDBK.part3'), P4 = require('./INDUSINDBK.part4'), P5 = require('./INDUSINDBK.part5'), P6 = require('./INDUSINDBK.part6');

const cover = {
  headline: `After the derivatives scandal: the house rule says ${rating} at {{dcf.tp|inr}}, but the value we would underwrite is ~₹${n0(underwrite)}. IndusInd is cheap because its returns and its credibility both broke`,
  lead: `IndusInd Bank is India's fifth-largest private bank: ₹3.26 lakh cr of net advances (31% vehicle finance, 10% rural and micro loans, 10% consumer, 13% SME, 37% wholesale), ₹4.15 lakh cr of deposits and 4.2 crore customers. In March 2025 it disclosed discrepancies in its derivative accounts; the hit grew to ₹1,960 cr, plus ₹846 cr of wrongly booked micro-loan interest and fees and ₹595 cr of unsupported balances, all later classified as fraud against the bank. The CEO and deputy CEO resigned in April 2025; the SFIO is investigating and SEBI has issued an interim insider-trading order against certain officers. Profit fell from ₹8,977 cr (FY24) to ₹889 cr (FY26). A new CEO (Rajiv Anand, since Aug-2025) delivered Q1FY27 profit of ₹1,037 cr and targets a 1% ROA exiting FY27. The street values it on **P/B, ~1.1-1.5x FY28E book; nine targets ₹${n0(tpLo)}-${n0(tpHi)}, median ₹${n0(tpMed)}**. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} (FY27-29E). The house rule (own forward P/B median since 2021, ${pbAll}x, × the mid-size bank set's ${pc(setMove)} move) gives **${pbMult}x Sep-28E book of ₹${n0(bvSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating} by the rule**, above every broker. We flag it: the rule reads IndusInd's 2021-24 multiples (earned at a 15% ROE) and peers that re-rated while IndusInd de-rated ${pc(selfMove)}. The post-break multiple (${pbPost}x since Mar-2025 × the set's ${pc(movePost)} same-window move = ${underwriteMult}x) gives **₹${n0(underwrite)}, the value we would underwrite**; justified P/B ₹${n0(mv('jpb').value)}, residual income ₹${n0(mv('ri').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The clean-up is largely done', p: `All three accounting problems were booked in FY25 and classified as fraud in FY26; the board set up a project group to fix controls, which the FY26 annual report says has been implemented. Micro loans were cut from ₹30,909 cr (Mar-25) to ₹16,305 cr; credit cost fell from 3.24% (Q2FY26) to 1.74% (Q1FY27); GNPA 3.25%, NNPA 0.95%, PCR 71%. Advances grew 3.3% QoQ in Q1, the first rise in five quarters.` },
    { h: 'But the new bank earns less', p: `Management is moving away from "the more traditional IndusInd bank model of high cost of deposits and a riskier portfolio". Normalised NIM was 3.35% in Q1FY27 (wholesale-led growth) and will dip again in Q2. Even at the 1% exit ROA it targets, ROE is ~9%; we forecast {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E against a 13.4% cost of equity.` },
    { h: 'Governance: open investigations', p: 'The auditors kept an emphasis of matter and a "management override of controls" key audit matter in FY26; no outcome of the SFIO investigation or the SEBI proceedings was disclosed in our sources by 30-Sep-2026; the former CEO and deputy CEO were suspended in June 2025 pending disciplinary proceedings. A new CEO, a new chairman (Arijit Basu, from Jan-2026) and a rebuilt senior team (retail, markets, risk, IT heads) are in place. Governance RED until the investigations close.' },
    { h: 'Cheap on book; the street prices the returns', p: `At ₹${n0(price)} the stock trades at ${n1(trailPbNow)}x Mar-26 book and ${n1(fwdPbNow)}x our FY28E book, against ${pbAll}x median forward P/B since 2021. The street's 1.1-1.5x FY28E book assumes ROA climbs to ~1% and stays there. ₹${n0(underwrite)} (${pc((underwrite / price - 1) * 100)}) is our honest value; the rule's {{dcf.tp|inr}} needs ROE back toward 15%.` },
  ],
  keyRows: [['Net advances (₹ cr)', 'aum', 'num'], ['Advances growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NII ÷ avg advances', 'nim', 'pct'], ['Credit cost (on advances)', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA (on assets)', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Asset quality', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Governance', v: 'RED' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): management expects NIM pressure in Q2; the test is whether credit cost keeps falling and retail, SME and micro-loan growth picks up as promised "from Q2 onwards".',
    'Progress to a 1% ROA exiting FY27 (Q1FY27: 0.63% normalised, 0.78% reported).',
    'Outcome of the SFIO investigation and SEBI\'s insider-trading proceedings against former officers; any further findings from the legacy review.',
    'RBI\'s expected-credit-loss rules from 1-Apr-2027: a one-time hit of 1-1.5% of loans (management), ~₹34-51 a share after tax on our numbers.',
    'Use of the ₹10,000 cr equity-raising enabling resolution (management: not needed at CET1 16.1%).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const QN = SG.quarterly.find(q => q.q === 'Q1FY27'), keys = SG.lines.map(l => l.key);
const nm = Object.fromEntries(SG.lines.map(l => [l.key, l.name.replace(/ \(.*\)$/, '')]));
const micro = SG.quarterly.filter(q => q.microLoans);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Advances shrank 8% in FY26; growth resumes from a lower base', unit: 'Net advances at March (₹ \'000 crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Net advances', ref: 'fin.aum', scale: 0.001, fmt: 'num' }], labels: 'all', source: 'Company presentations; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Vehicle finance and wholesale are two-thirds of the book', unit: 'Share of net advances, Jun-2026 (%)', x: keys.map(k => nm[k]), series: [{ name: 'Share', values: keys.map(k => Math.round(QN[k] / QN.total * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation p14' },
    ] },
    { pair: [
      { type: 'column', title: 'Micro loans cut by almost half in five quarters', unit: 'Micro-loan book at quarter-end (₹ crore)', x: ['Mar-25', ...micro.map(q => q.q)], series: [{ name: 'Micro loans', values: [30909, ...micro.map(q => q.microLoans)], fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations p16' },
      { type: 'column', title: 'Credit cost: 2.4% in FY26, falling', unit: 'Provisions ÷ average net advances (%); FY27-29E GAM', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', min: 0, source: 'Company, Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Profit: the hole and the climb out', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'line', title: 'ROE recovers to single digits, not to the old 15%', unit: 'ROE and ROA on total assets (%)', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }, { name: 'ROA', ref: 'fin.roa', fmt: 'pct' }], labels: 'ends', min: 0, max: 20, source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: ~1.4-1.7x before the scandal, ${n1(fwdPbNow)}x now`, unit: `Price ÷ next full-year book value per share (x); orange line = our ${pbMult}x (house rule)`, x: fwdPb.map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPb.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, min: 0, lines: [{ v: pbAll, text: `Median since 2021: ${pbAll}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book value per share; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Jul-Sep 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (house rule)', 'GAM (underwrite)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp, underwrite], fmt: 'inr' }], labels: 'all', highlight: 'GAM (house rule)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes via Business Today, Republic, Trade Brains; JM Financial and ICICI Securities notes; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.spread, P3.quality, P4.funding, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

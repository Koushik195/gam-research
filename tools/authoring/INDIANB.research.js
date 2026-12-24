// Indian Bank report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in INDIANB.ctx.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./INDIANB.ctx');
const { F, V, fin, n0, n1, n2, pc, pc1, price, pbMult, bvSep28, PB21, PB24, SET, rating, ST, K, tpMed, tpLo, tpHi, trailPbNow, fwdPbNow, mv, own, underwrite, PByr } = X;
const P2 = require('./INDIANB.part2'), P3 = require('./INDIANB.part3'), P4 = require('./INDIANB.part4'), P5 = require('./INDIANB.part5'), P6 = require('./INDIANB.part6');

const cover = {
  headline: 'The cleanest big PSU bank, now priced like one: our rule says SELL, our own view says fair value',
  lead: `Indian Bank is one of India's largest public-sector banks (₹6.85 lakh crore of advances, ₹8.45 lakh crore of deposits at Jun-2026), 73.84% government-owned, with a net NPA of only 0.15%, 98% provision coverage, a ~40% CASA ratio and a company-reported ROA of 1.3%. Its forward P/B rose from ~${n2(PByr[0][1])}x in 2021 to ~${n2(PByr[5][1])}x in 2026 as PSU banks were re-rated. The street values it on **P/ABV of FY28E / Sep-28E book (1.24-1.5x)**, eight Buys, median target ₹${n0(tpMed)}. Our house rule anchors on the stock's own forward P/B since Apr-2021 (median ${n2(PB21.med)}x, share-issue-neutral) lifted by the PSU set's ${pc1(SET.move)} move: **${pbMult}x Sep-28E book of ₹${n0(bvSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** We flag that this anchor spans a re-rating: on the post-2024 window alone the rule gives ~₹${n0(X.sensRows[2][2])}, and the value we would underwrite on returns (justified P/B ₹${n0(mv('jpb').value)}, residual income ₹${n0(mv('ri').value)}) is **~₹${n0(underwrite)}**, close to the price. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A very clean balance sheet', p: 'GNPA 1.86% and NNPA 0.15% at Jun-2026, provision coverage 98.2% (incl. written-off loans), slippage 0.77%, SMA-1/2 above ₹5 cr only 0.26% of standard advances; CET1 16.51%. Almost nothing old is left to surprise.' },
    { h: 'But the earnings tailwind from falling credit costs is spent', p: `Provisions fell from 2.5% of advances (FY22) to 0.58% (FY26): that, not margins, quadrupled profit. From here credit cost rises a little (₹3,000-3,500 cr ECL transition, ~12bp more ongoing) and write-off recoveries fade. We forecast profit +{{F.patGrowth.0|pct0}} in FY27E (off a one-off-depressed base) and ~7% a year after; ROE eases from ~{{F.roe.0|pct0}} to ~{{F.roe.2|pct0}}.` },
    { h: 'Growth is capped by deposits, margins by competition', p: 'Advances guided +11-13% against deposits +9-11%, with the CD ratio already ~81%; NIM guided 3.10-3.25% (3.29% in Q1FY27) with "cut-throat" competition in home, vehicle and corporate loans (CEO, 10-Jul-2026). A solid but ordinary growth profile.' },
    { h: 'Valuation: re-rated above its own history, in line with its returns', p: `Trailing P/B ${n2(own.pbNow)}x (on the Jun-2026 book) vs a ${n2(own.medTrail)}x median since Apr-2021 (${pc(own.moveTrail)}, against a median move of ${pc1(SET.move)} for the other PSU banks); ${n2(fwdPbNow)}x our FY28E book. The price implies a long-run ROE of ~{{dcf.impliedRoe|pct0}}, about what we assume (14%). Our rule-based target is ₹${n0(tpLo - V.tp)} below the lowest broker.` },
  ],
  keyRows: [['Advances (₹ cr)', 'aum', 'num'], ['Advances growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['Other income (₹ cr)', 'otherIncome', 'num'], ['Credit cost', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): NIM against the 3.10-3.25% guidance, and how much more of the ₹500-1,000 cr ECL buffer is booked.',
    'RBI expected-credit-loss (ECL) framework from 1-Apr-2027 (Q4FY26 call): management puts the transition at ₹3,000-3,500 cr, partly pre-provided (₹1,000 cr in Q1FY27).',
    'Government decisions on PSU banks: consolidation (Emkay flags the risk of a weaker bank being merged in) or a stake sale; Indian Bank already meets the 25% public-shareholding rule.',
    'Staff costs: employee benefits rose 31% YoY in Q1FY27 (deck p.18); any further step-up (industry wage revisions, pension) would strain the ~45% cost-to-income guide.',
    'Agriculture and MSME asset quality after the tariff and West Asia shocks (₹310 cr + ₹13 cr provisions already made); jewel-loan growth after the gold-price fall.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const q = K.map(k => k.q);
const withTp = ST.filter(s => s.tp);
const yrPb = X.fwdPb.filter(x => x[0] >= '2019-01-01');
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Advances +81% since the merger year; we model 12-13% a year', unit: 'Consolidated net advances at March (₹ \'000 crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Advances', ref: 'fin.aum', scale: 0.001, fmt: 'num' }], labels: 'all', source: 'Annual reports; GAM estimates FY27-29E' },
      { type: 'line', title: 'Credit cost collapsed: 2.5% to 0.6% of advances', unit: 'Provisions ÷ average advances, consolidated (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', min: 0, max: 3, source: 'Annual reports, Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Gross NPA from 3.0% to 1.9% in a year; net NPA 0.15%', unit: 'Gross and net NPA, standalone (% of advances)', x: q, series: [{ name: 'Gross NPA', values: K.map(k => k.gnpa), fmt: 'n2' }, { name: 'Net NPA', values: K.map(k => k.nnpa), fmt: 'n2' }], labels: 'all', source: 'Quarterly results presentations, Q1FY26-Q1FY27' },
      { type: 'line', title: 'NIM bottomed at 3.23% and ticked up to 3.29%', unit: 'Net interest margin, global, company basis (%)', x: q, series: [{ name: 'NIM', values: K.map(k => k.nim), fmt: 'n2' }], labels: 'all', min: 3.0, max: 3.5, source: 'Quarterly results presentations' },
    ] },
    { pair: [
      { type: 'line', title: 'ROE peaked in FY25; ~14-16% ahead vs a 13.1% cost of equity', unit: 'ROE and ROA (%), consolidated; FY27-29E GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }, { name: 'ROA', ref: 'fin.roa', fmt: 'pct' }], labels: 'ends', min: 0, max: 19, lines: [{ v: V.ke, text: `Cost of equity ${n1(V.ke)}%`, color: '#b4232a' }], source: 'Screener.in; GAM estimates' },
      { type: 'hbar', title: 'P/B vs own median since Apr-2021: Indian Bank among the most re-rated', unit: 'Trailing P/B on 30-Sep-2026 vs own median (%)', x: [own, ...SET.rows].map(r => X.shortName(r.sym)), series: [{ name: 'Move', values: [own, ...SET.rows].map(r => Math.round(r.moveTrail * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Indian Bank', source: 'Screener.in book value and prices; NSE close 30-Sep-2026; SBIN.psuset.js; GAM Research' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: ~0.4x in 2021-22, ~${n1(fwdPbNow)}x now`, unit: `Price ÷ book of the next-but-one March (x); orange = our ${pbMult}x`, x: yrPb.map(x => x[0]), series: [{ name: 'Forward P/B', values: yrPb.map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book FY19-FY26, GAM estimates FY27-29E (share-issue-neutral)' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (May-Aug 2026)', unit: `₹ per share; CMP ₹${n1(price)}`, x: [...withTp.map(s => s.broker), 'GAM (rule)', 'GAM (underwrite)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), V.tp, underwrite], fmt: 'inr' }], labels: 'all', highlight: 'GAM (rule)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes as cited in the street table, GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.loans, P3.spread, P3.quality, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

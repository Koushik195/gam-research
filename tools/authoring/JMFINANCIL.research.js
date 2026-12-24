// JM Financial report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in JMFINANCIL.ctx.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./JMFINANCIL.ctx');
const { V, n0, n1, n2, pc, pc1, price, rating, SOTP, feeMult, feeSep, book, ROE, jpbPm, jpbHl, PE21, setMove, tpMed, C, SG, bvSep, SENS } = X;
const P2 = require('./JMFINANCIL.part2'), P3 = require('./JMFINANCIL.part3'), P4 = require('./JMFINANCIL.part4'), P5 = require('./JMFINANCIL.part5'), P6 = require('./JMFINANCIL.part6');
const bs = SOTP.base, ps = v => v / X.sh;

const cover = {
  headline: 'A top-tier investment bank tied to a low-return credit book: the clean-up is real, the returns are not there yet',
  lead: `JM Financial is a Kampani-family financial group: one of India's leading home-grown investment banks (it calls itself #1 in IPOs by volume of deals above ₹500 cr in FY26), a wealth and broking business with ₹1.1 lakh crore of client assets, a ₹6,800 cr wholesale-credit and asset-reconstruction arm ("Private Markets"), a small mutual fund and a fast-growing affordable home lender. After the 2024 RBI and SEBI actions it shrank the wholesale book from ₹10,215 cr to ₹4,045 cr of standard loans, bought out the minorities in its credit arm, and posted a record ₹1,202 cr profit in FY26. But six of every ten rupees of equity still sit in Private Markets, which earns ~8% in a normal year, and group ROE is ~11% against a 13.7% cost of equity. The only live street target is a ₹160 sum-of-the-parts BUY. Our sum of the parts (fee businesses at ${feeMult.base}x Sep-28E PAT, from JM's own forward P/E median of ${n1(PE21.med)}x lifted by the broking-and-wealth set's ${pc1(setMove)}; Private Markets at ${n2(jpbPm(ROE.pm.base))}x book on its ~${n1(ROE.pm.base)}% ROE; home loans at ${n2(jpbHl(ROE.hl.base))}x; treasury at book) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}), so we initiate with ${rating}.** Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The investment bank is the jewel, and it is cyclical', p: `Corporate Advisory and Capital Markets earned ₹347 cr in FY26 on ₹829 cr of capital (47% ROE), but only ₹32 cr in Q1FY27 as IPOs dried up. The pipeline is large (60 filed IPOs, ~₹1.5 lakh crore) and July improved. We model ₹270 / 370 / 410 cr for FY27-29E.` },
    { h: 'Private Markets: cleaner, still low-return', p: 'Standard wholesale loans fell 60% from FY24; non-core loans should "substantially run down" within 12 months. The ARC had one of its best quarters in Q1FY27 (₹2,000 cr+ resolved). But segment ROE was 1.7% in FY25 and 8.3% in FY26 on ₹6,500-6,800 cr of capital; the Q1 17% is one lumpy quarter.' },
    { h: 'Wealth and home loans are growing, but are sub-scale', p: 'Wealth grew RMs 30% in FY26 to ~1,000; profit was ₹132 cr (12% ROE) and fell to ₹19 cr in Q1. Home-loan AUM +28% to ₹3,715 cr with 0.75% GNPA, but ROE is single-digit. The mutual fund still loses money.' },
    { h: 'Valuation: near book, roughly fair', p: `At ₹${n1(price)} the stock trades at ${n2(price / X.A.bvps[X.b])}x FY26 book and ${n1(price / X.F.eps[1])}x FY28E EPS. Our parts: fee businesses ₹${n0(ps(bs.fee))}/share, Private Markets ₹${n0(ps(bs.pm))}, home loans ₹${n0(ps(bs.hl))}, treasury ₹${n0(ps(bs.tr))}. Valuing the fee businesses at peers' multiples instead (${n1(X.setPeNow)}x) would give ~₹${n0(SENS[5].tp)}; that is the bull's case, not ours.` },
  ],
  keyRows: [['Loans (₹ cr)', 'aum', 'num'], ['Total revenue (₹ cr)', 'sales', 'num'], ['Pre-provision profit (₹ cr)', 'ppop', 'num'], ['Credit cost', 'creditCost', 'pct'], ['Attributable PAT (₹ cr)', 'patAttrib', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['DPS (₹)', 'dps', 'n2'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether IPO execution picks up from Q1\'s nine deals and wealth profit recovers from ₹19 cr.',
    'Large IPOs in the market pipeline (JM has filed documents on 60 IPOs, ~₹1.5 lakh crore, excluding Jio Platforms and NSE).',
    'Run-down of the non-core wholesale book "in the next 12 months" (Q1FY27 deck) and resolution of 2-3 large pre-COVID ARC accounts.',
    'Capital release: management says NBFC payout rules cap dividends; any capital return from Private Markets would lift ROE.',
    'AIF launches (pre-IPO fund, ₹1,000 cr credit AIF) toward a first close by the end of FY27.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const Q = C.quarterlyKpis, A3 = SG.annual;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Segment profit: Private Markets swung from a loss to the largest segment', unit: 'Operating PAT after NCI (₹ crore)', x: A3.map(r => r.fy), series: [{ name: 'CACM', values: A3.map(r => r.cacmPat), fmt: 'num' }, { name: 'Private Markets', values: A3.map(r => r.pmPat), fmt: 'num' }, { name: 'Wealth', values: A3.map(r => r.wmPat), fmt: 'num' }, { name: 'Home loans', values: A3.map(r => r.hlPat), fmt: 'num', color: '#7A3B48' }], labels: 'all', source: 'Q1FY27 deck p.11-19 (FY24 management estimates)' },
      { type: 'hbar', title: 'Where the equity sits (Jun-2026): 61% in Private Markets', unit: 'Segment capital employed (₹ crore)', x: C.segmentsQ1fy27.rows.map(r => r.seg.replace('Corporate Advisory and Capital Markets', 'CACM')), series: [{ name: 'Capital', values: C.segmentsQ1fy27.rows.map(r => r.capital), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.10' },
    ] },
    { pair: [
      { type: 'column', title: 'Wholesale credit book cut by 60% in two years', unit: 'Private Markets standard loans (₹ crore)', x: ['FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Standard loans', values: [10215, 4788, 4010, 4045], fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.14' },
      { type: 'column', title: 'Quarterly PAT: Q1FY27 carried by the ARC, not the investment bank', unit: 'PAT after NCI (₹ crore)', x: Q.map(q => q.q), series: [{ name: 'CACM', values: Q.map(q => q.cacmPat), fmt: 'num' }, { name: 'Private Markets', values: Q.map(q => q.pmPat), fmt: 'num' }, { name: 'Wealth', values: Q.map(q => q.wmPat), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.22' },
    ] },
    { pair: [
      { type: 'line', title: 'ROE: below the cost of equity in every year shown', unit: 'ROE (%); FY27-29E GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'ends', min: 0, max: 16, lines: [{ v: V.ke, text: `Cost of equity ${n1(V.ke)}%`, color: '#b4232a' }], source: 'Screener.in; GAM estimates' },
      { type: 'line', title: `Forward P/E: ${n1(PE21.med)}x median since 2021`, unit: 'Price ÷ next full-year EPS (x), weekly', x: X.fwdPe.filter(x => x[0] >= '2019-04-01').map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwdPe.filter(x => x[0] >= '2019-04-01').map(x => Math.round(x[1] * 10) / 10), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: Math.round(PE21.med * 10) / 10, text: '' }], source: 'Screener.in prices; EPS FY20-26, GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Sum of the parts: fee businesses are half the value', unit: '₹ per share (base case)', x: ['Fee businesses (P/E)', 'Private Markets (P/B)', 'Home loans (P/B)', 'Treasury (book)', 'Share price'], series: [{ name: 'Value', values: [ps(bs.fee), ps(bs.pm), ps(bs.hl), ps(bs.tr), price].map(v => Math.round(v)), fmt: 'inr' }], labels: 'all', highlight: 'Share price', source: 'GAM Research' },
      { type: 'hbar', title: `Our {{dcf.tp|inr}} vs the one live street target`, unit: `₹ per share; CMP ₹${n1(price)}`, x: ['Street (10-Apr-26, SOTP)', 'GAM bear', 'GAM base', 'GAM bull'], series: [{ name: 'Target', values: [tpMed, SOTP.bear.perShare, SOTP.base.perShare, SOTP.bull.perShare].map(v => Math.round(v)), fmt: 'inr' }], labels: 'all', highlight: 'GAM base', source: 'BusinessLine Broker\'s Call via Whalesbook (10-Apr-2026); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.cacm, P3.pm, P3.wealth, P3.homeLoans, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

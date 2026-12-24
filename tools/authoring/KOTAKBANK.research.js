// Kotak Mahindra Bank report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in KOTAKBANK.ctx.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./KOTAKBANK.ctx');
const { V, n0, n1, n2, pc1, price, rating, ST, AK, GP, Q1, SET, own, SOTP, SUBS, CORE21, coreNow, fwdConsNow, trailConsNow, tpMed, tpLo, tpHi, pbCore, mv, shortName } = X;
const P2 = require('./KOTAKBANK.part2'), P3 = require('./KOTAKBANK.part3'), P4 = require('./KOTAKBANK.part4'), P5 = require('./KOTAKBANK.part5'), P6 = require('./KOTAKBANK.part6');
const sb = SOTP.base;

const cover = {
  headline: 'A fortress balance sheet and a strong group, held back by low returns on too much capital and a CEO change: a marginal BUY',
  lead: `Kotak Mahindra Bank is India's fourth-largest private bank: ₹${n0(Q1.netAdvances)} cr of advances and ₹${n0(Q1.deposits)} cr of deposits at Jun-2026, plus India's largest unlisted family of financial subsidiaries (broking, asset management, life insurance, car loans, investment banking), which together earned ~27% of FY26 group profit. The bank is very well capitalised (CET1 ${Q1.cet1Sa}%), clean (net NPA 0.27%) and earns a 4.5% margin, but group ROE has fallen to ~11% because the RBI's 2024 restrictions, the 2025 rate cuts and unsecured-loan stress all landed at once while capital kept piling up. The stock has de-rated to ${n2(own.pbNow)}x standalone book, ${pc1(own.moveTrail)} below its own median since Apr-2021, and the MD & CEO leaves on 31-Dec-2026. The street values it as a **sum of the parts (SOTP): the bank on P/ABV plus the subsidiaries**, median target ₹${n0(tpMed)}. We do the same: **${pbCore}x Sep-28E core bank book (₹${n1(sb.core)}) = ₹${n0(sb.bank)}, plus ₹${n0(SUBS)} a share for the subsidiaries: {{dcf.tp|inr}} ({{dcf.upside|chg}}), we initiate with ${rating}.** It is a marginal BUY, a few rupees above HOLD. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The bank is cheap against its own history, not against its returns', p: `Kotak's forward core-bank P/B (bank only, subsidiaries taken out) has a median of ${n2(CORE21.med)}x since Apr-2021; it is ${n2(coreNow)}x today on our FY28E book. The large four banks de-rated by a median ${pc1(SET.move)} over the same period, which we apply: ${n2(CORE21.med)}x × ${n2(1 + SET.move / 100)} → ${pbCore}x.` },
    { h: 'The subsidiaries are about a third of the value', p: `Kotak Securities (13.8% market share), the AMC (₹6.1 lakh crore of average AUM), Kotak Life (VNB margin 28.5%) and Kotak Prime lead a group of subsidiaries that earned ₹5,095 cr of the ₹19,103 cr FY26 group profit (excl. one-offs; net of inter-company items). The street values them at ₹127-155 a share after a holding discount; we use the median, ₹${n0(SUBS)}.` },
    { h: 'Returns are the problem: ROE ~11-12% on 22% CET1', p: 'Group ROE fell from 15% (FY25, incl. the Kotak General gain) to 11.4% in FY26; we forecast {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E. Kotak pays out ~3.5% of profit and keeps CET1 above 20%. Deutsche Bank India (₹29,000 cr of advances for ₹281 cr, closing Sep-2027) is the first real use of the surplus; ECL will take under 2% of net worth.' },
    { h: 'A leadership change with the founder in the background', p: 'Ashok Vaswani, MD & CEO, will not seek re-appointment after 31-Dec-2026; the board has begun the search. Uday Kotak, founder and 25.9% promoter, is a non-executive director. Foreign investors cut their holding from 39.7% (Dec-2023) to 25.2% (Jun-2026). The successor is the main near-term swing factor for the multiple.' },
  ],
  keyRows: [['Advances (₹ cr)', 'aum', 'num'], ['Advances growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['Other income (₹ cr)', 'otherIncome', 'num'], ['Credit cost', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Appointment of the new MD & CEO (Ashok Vaswani\'s term ends 31-Dec-2026; RBI approval needed): an internal or a strong external choice would remove the main overhang.',
    'Q2FY27 results (due by mid-November 2026): whether NIM holds near 4.5% and advances keep growing ~15%.',
    'Expected-credit-loss (ECL) transition: one-time cost under 2% of net worth and ~12-15bp more credit cost a year (management); not in our numbers.',
    'Deutsche Bank India retail, private banking and wealth businesses (₹281 cr; closing expected Sep-2027): adds ~6% to advances and uses some surplus capital.',
    'Any higher dividend or buy-back: the clearest way to lift ROE from 11-12%.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const yr = AK.map(k => k.fy);
const withTp = ST.filter(s => s.tp);
const gp = GP.rows.filter(r => !/Consolidated|Inter-company|Associates|Others/.test(r[0]));
const lsRows = [own, ...SET.rows];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Advances nearly doubled in four years; we model 15% a year', unit: 'Consolidated advances at March (₹ \'000 crore)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Advances', ref: 'fin.aum', scale: 0.001, fmt: 'num' }], labels: 'all', source: 'Annual reports; GAM estimates FY27-29E' },
      { type: 'line', title: 'CASA ratio: from 61% to 43% as rates rose and savings moved to term deposits', unit: 'CASA ÷ total deposits, standalone, at March (%)', x: yr, series: [{ name: 'CASA ratio', values: AK.map(k => k.casa), fmt: 'pct' }], labels: 'all', min: 30, max: 65, source: 'Q4FY26 presentation; AR FY25-FY26' },
    ] },
    { pair: [
      { type: 'column', title: 'Bank NIM: 5.3% peak to 4.6% after the 2025 rate cuts', unit: 'Net interest margin, standalone (%)', x: yr, series: [{ name: 'NIM', values: AK.map(k => k.nimSa), fmt: 'n2' }], labels: 'all', min: 0, max: 6, source: 'AR FY26 p.226; Q4FY26 presentation' },
      { type: 'hbar', title: 'Where FY26 profit came from: the bank and nine subsidiaries', unit: 'FY26 profit after tax, excl. one-offs (₹ crore)', x: gp.map(r => r[0]), series: [{ name: 'FY26 PAT', values: gp.map(r => r[1]), fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation p.4' },
    ] },
    { pair: [
      { type: 'line', title: 'ROE fell to ~11%; we see it flat as capital keeps building', unit: 'ROE, consolidated (%); FY27-29E GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'ends', min: 0, max: 17, lines: [{ v: V.ke, text: `Cost of equity ${n1(V.ke)}%`, color: '#b4232a' }], source: 'Screener.in; GAM estimates' },
      { type: 'hbar', title: 'Standalone P/B vs own median since Apr-2021: the large four de-rated', unit: 'Trailing P/B on 30-Sep-2026 vs own median (%)', x: lsRows.map(r => shortName(r.sym)), series: [{ name: 'Move', values: lsRows.map(r => Math.round(r.moveTrail * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Kotak Mahindra', source: 'Screener.in standalone book values and prices; HDFCBANK.largeset.js; GAM Research' },
    ] },
    { pair: [
      { type: 'line', title: `Core bank forward P/B: ${n1(CORE21.med)}x median since 2021, ${n1(coreNow)}x now`, unit: `(Price − subsidiaries) ÷ core book of the next-but-one March (x); orange = our ${pbCore}x`, x: X.fwdCore.filter(x => x[0] >= '2019-01-01').map(x => x[0]), series: [{ name: 'Core forward P/B', values: X.fwdCore.filter(x => x[0] >= '2019-01-01').map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: pbCore, text: '', color: '#cf8f1f' }], source: 'Screener.in prices and standalone/consolidated book; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (May-Jul 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...withTp.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes as cited in the street table, GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.loans, P3.spread, P3.quality, P4.capital, P4.subsidiaries, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};

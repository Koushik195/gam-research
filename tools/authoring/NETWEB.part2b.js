// NETWEB report, part 2b: mix and margins (GPU pass-through), customers and orders, AI policy and partners, operations
// (capacity, supply, working capital). Re-exported by part2.
const X = require('./NETWEB.ctx');
const { n0, n1, pc1, rup, fs, path, ROOT, Q1, Q1P, FY26, A26, A25, A24, CUS, SG, SQ, SO, BAL, QIPD, C } = X;
const RAWN = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'NETWEB', 'screener.json'), 'utf8'));
const MG = RAWN.charts.margins, qLab = d => { const y = +d.slice(0, 4), m = +d.slice(5, 7); return `Q${m <= 3 ? 4 : m <= 6 ? 1 : m <= 9 ? 2 : 3}FY${String(m <= 3 ? y : y + 1).slice(2)}`; };
const QM = MG.GPM.map(([d, g], i) => [d, g, MG.OPM[i][1]]).filter(([d]) => d >= '2023-06-30' && d <= '2026-06-30');
const CY = ['FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'];

const segments = {
  id: 'segments', nav: 'Mix and margins', kicker: 'Unit economics', title: 'Mix and margins: GPU servers cut the gross margin from ~27% to ~21%; operating leverage has kept EBITDA at 13-15%',
  blocks: [
    { p: `Netweb does not report margins by line, but the quarterly numbers show what the AI mix does. In Q2FY26, before the strategic orders, the gross margin (revenue less materials) was ${QM.find(q => q[0] === '2025-09-30')[1]}% and EBITDA ${QM.find(q => q[0] === '2025-09-30')[2]}%. In Q3FY26, the first big IndiaAI deliveries, the gross margin fell to ${QM.find(q => q[0] === '2025-12-31')[1]}% and EBITDA to ${QM.find(q => q[0] === '2025-12-31')[2]}%. In Q1FY27, with AI at 62% of revenue, the gross margin was ${QM.at(-1)[1]}% but EBITDA was back to ${QM.at(-1)[2]}%: staff and overheads were only ~${n1(QM.at(-1)[1] - QM.at(-1)[2])}% of revenue, against ~${n1(QM.find(q => q[0] === '2025-09-30')[1] - QM.find(q => q[0] === '2025-09-30')[2])}% a year earlier, because revenue nearly tripled on the same team. MNCL estimates material cost at ~79% of revenue. Put simply: each GPU order adds revenue at a thin margin and the fixed costs get spread wider. That works while revenue grows; if FY28 revenue is flat (our base case) the fixed costs keep growing and the margin slips, which is why we model ${X.AS.ebitdaMargin[1]}% in FY28E against ${X.AS.ebitdaMargin[0]}% in FY27E.` },
    { pair: [
      { type: 'line', title: 'Quarterly gross margin and EBITDA margin: the gap (overheads) has halved', unit: '% of revenue', x: QM.map(q => qLab(q[0])), series: [{ name: 'Gross margin', values: QM.map(q => q[1]), fmt: 'pct' }, { name: 'EBITDA margin', values: QM.map(q => q[2]), fmt: 'pct' }], labels: 'last', min: 0, max: 40, source: 'Screener.in quarterly margins (gross margin = revenue less materials, purchases and inventory change)' },
      { type: 'column', title: 'AI systems share of revenue', unit: '% of revenue', x: ['FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'AI share', values: [A24, A25, A26].map(a => +(a.ai / a.total * 100).toFixed(1)).concat([Q1.aiSharePct]), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation' },
    ] },
  ],
};

const customers = {
  id: 'customers', nav: 'Customers & orders', kicker: 'Customers', title: 'Customers and orders: five customers were 81% of Q1FY27 revenue; ₹2,507 cr order book, ₹10,410 cr pipeline',
  blocks: [
    { p: `Netweb sells large, one-off systems, so a few buyers dominate any year. The top five customers were ${CUS.top5Pct.FY24}% of revenue in FY24, ${CUS.top5Pct.FY26}% in FY26 and **${CUS.top5Pct.Q1FY27}% in Q1FY27** (top ten ${CUS.top10Pct.Q1FY27}%); repeat customers were ${CUS.repeatPct.Q1FY27}% of Q1. The two **strategic orders** of September 2025 explain the jump: ₹1,734 cr of NVIDIA Blackwell servers for sovereign AI compute under the IndiaAI Mission (customer not named), and ₹450 cr of GPU systems for a large Indian technology distributor. ₹${n0(SO.FY26)} cr was billed in FY26 and ~₹${n0(SO.Q1FY27Est)} cr in Q1FY27, leaving ~₹${n0(SO.remainingJun26Est)} cr; management repeatedly told analysts not to annualise them. The rest of the order book is the organic business: ₹472 cr at Mar-26 plus ₹328 cr where Netweb was the lowest bidder (L1). At Jun-26 the total book was ₹2,507 cr with ₹848 cr L1 (40-45% AI), and the bid pipeline ₹10,410 cr, now including strategic-size deals; management expects ~60% of it to convert over 18-24 months. Its record of converting pipeline at that rate is not disclosed.` },
    { pair: [
      { type: 'line', title: 'Customer concentration: top-5 share 47% (FY23) to 81% (Q1FY27)', unit: '% of revenue', x: CY, series: [{ name: 'Top 5', values: CY.map(y => CUS.top5Pct[y]), fmt: 'pct' }, { name: 'Top 10', values: CY.map(y => CUS.top10Pct[y]), fmt: 'pct' }], labels: 'all', min: 0, max: 100, source: 'Company presentations (FY23-Q1FY27)' },
      { type: 'column', title: 'Orders: book, L1 and pipeline (₹ crore)', unit: '₹ crore', x: ['Mar-26', 'Jun-26'], series: [{ name: 'Order book', values: [2098, 2507], fmt: 'num' }, { name: 'L1', values: [328, 848], fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations and calls. Pipeline Rs4,432 cr at Mar-26 (excl. strategic), Rs10,410 cr at Jun-26 (incl. strategic).' },
    ] },
    { exhibit: { type: 'table', title: 'The two strategic orders', head: ['Announced', 'Value (₹ cr)', 'What', 'Timing'], wide: [2, 3], rows: SG.strategicOrders.map(o => [X.shortDate(o.announced), n0(o.valueCr), o.what, o.timing]).map(r => r.map(rup)), source: 'Exchange filings (Sep-2025); Q4FY26 and Q1FY27 calls. Billed Rs558.8 cr in FY26; ~Rs430 cr in Q1FY27 (GAM estimate from the AI line and call commentary).' } },
    { callout: '**Our read:** the organic business (HPC, private cloud, enterprise AI) is growing ~30-35% with a broad base, and that is worth a lot. The strategic orders are a different animal: lumpy, government-timed, and won against global OEMs on price. Our base case assumes another ~₹1,000-1,200 cr a year of such orders in FY28-29, below FY27\'s ~₹1,625 cr. A repeat at FY27\'s scale is the bull case.' },
  ],
};

const ai = {
  id: 'ai', nav: 'AI, policy & partners', kicker: 'AI and policy', title: 'AI, policy and partners: sovereign AI spending and PLI help; NVIDIA is both the engine and the single point of failure',
  blocks: [
    { bullets: [
      '**IndiaAI Mission:** ₹10,372 cr over five years (Cabinet, Mar-2024), mostly to subsidise GPU compute for Indian start-ups, researchers and foundation-model builders; the GPU target rose from 10,000 to ~38,000. Netweb\'s ₹1,734 cr order (Sep-2025) is the largest single piece we know of. The money is finite: once the subsidised capacity is built, the next leg must come from enterprises.',
      '**Sovereign and secure compute:** CERT-In\'s cybersecure compute facility, a government-owned on-premises AI cloud and AI infrastructure for an Indian foundation model (5,000+ GPUs) are listed among FY25-26 wins (AR FY26). Data-localisation rules for banks, insurers and government push work to on-premises private clouds, Netweb\'s second-largest line.',
      '**NVIDIA:** Netweb is an NVIDIA OEM partner (Grace, GH200, Blackwell and GB200/GB300 systems). That gives it early access to new platforms; it also means GPU allocation, pricing and NVIDIA\'s own channel choices set Netweb\'s supply. Intel, AMD and Samsung (memory) are the other key suppliers; Vertiv for liquid cooling.',
      `**PLI:** approved for servers under PLI 1.0 (Jul-2021) and PLI 2.0 (₹17,000 cr scheme; valid to FY29), and under the telecom and networking PLI. Incentive income was ₹${C.pli.incomeCr.FY25} cr in FY25 and nil in FY26: immaterial so far, and we model none.`,
      '**Exports:** ~1.4% of FY26 revenue (₹30 cr). Management talks of global opportunities; we model none.',
    ].map(rup) },
    { callout: '**The AI risk in one line:** Netweb\'s AI revenue depends on three things it does not control: Indian government AI budgets, NVIDIA\'s allocation of GPUs, and global OEMs\' willingness to compete on price in India. All three have been favourable since 2024.' },
  ],
};

const operations = {
  id: 'operations', nav: 'Operations & working capital', kicker: 'Operations', title: 'Operations: capacity is ample; supply and working capital are the constraints',
  blocks: [
    { p: `**Capacity.** One plant in Faridabad (Plot H-1, Sector 57) with an SMT line for boards, assembly and burn-in testing; management says it supports ₹3,000 cr+ of revenue at 65-70% utilisation, and a 15,000 sq ft dense-GPU and liquid-cooling facility opened in Q1FY27. We model ₹25-30 cr of capex a year. **Supply.** Delivery cycles stretched from 8-12 weeks to 16-20 weeks on GPU and memory shortages, which is why ~₹1,195 cr of the strategic orders were still unbilled at Jun-26; Netweb built inventory early to lock prices (170 inventory days at Mar-26). **Working capital.** Customers pay on delivery and acceptance (receivables ${BAL.jun26.recDays} days at Jun-26), suppliers want paying in ~${BAL.jun26.payDays} days, and inventory sits ~${BAL.jun26.invDays} days: a ${BAL.jun26.ccc}-day cycle (guided 90-110). For FY26 the IndiaAI advance (₹413 cr) covered much of it; once the advance was used the company borrowed, then raised ₹${n0(QIPD.sizeCr)} cr. **FX.** GPUs are bought in dollars (US$15.9 m of unhedged payables at Mar-26; US$37 m of forward cover), so hedging gains and losses move between other income and expenses.` },
    { exhibit: { type: 'table', title: 'The cash cycle (company basis, days)', head: ['', 'Mar-26', 'Jun-26', 'Guidance'], rows: [['Cash conversion cycle', String(BAL.mar26.ccc), String(BAL.jun26.ccc), '90-110'], ['Net debt / (net cash), ₹ crore', `(${n0(-BAL.mar26.netDebtCr)})`, n0(BAL.jun26.netDebtCr), '–'], ['Free cash, ₹ crore', n0(BAL.mar26.freeCashCr), n0(BAL.jun26.freeCashCr), '–']], source: 'Q1FY27 presentation; Q4FY26 call (cycle guidance)' } },
  ],
};

module.exports = { segments, customers, ai, operations };

// NETWEB report, part 2: what the company does (product lines), history, the industry and the hardware peers. Product-line
// detail, customers and orders, AI policy and operations are in part2b (re-exported here).
const X = require('./NETWEB.ctx');
const { n0, n1, pc1, rup, Q1, FY26, A26, A25, A24, L1, LINES, PG, P, shortName, mcap, price, IPO, QIPD, CUS } = X;
const sh = (a, k) => a[k] / a.total * 100;
const lineRows = LINES.map(([k, name]) => [name, n0(A24[k]), n0(A25[k]), n0(A26[k]), pc1((A26[k] / A25[k] - 1) * 100), `${n1(sh(A26, k))}%`, `${n0(L1[k])} (${n1(sh(L1, k))}%)`]);
const hwRows = X.HW.map(s => { const g = PG[s], p = P[s]; return [s === 'NETWEB' ? '**Netweb**' : shortName(s), n0(s === 'NETWEB' ? mcap : p.mcapCr), n0(g.salesFy26), pc1(g.fy26), pc1(g.q1yoy), `${g.opm}%`, n1(p.pe), n1(p.evEbitda)]; });

const business = {
  id: 'business', nav: 'What it does', kicker: 'Business', title: 'What Netweb does: designs and builds supercomputers, private clouds and GPU servers in India, under its own Tyrone brand',
  blocks: [
    { p: `Netweb is an Indian maker of high-end computing systems. It designs the machines (motherboard layouts, cooling, the software that manages them), buys the chips (NVIDIA GPUs, Intel and AMD CPUs, Samsung memory), assembles and tests them at its plant in Faridabad, installs them and supports them. It sells under its own brand, **Tyrone**, not as a contract manufacturer for someone else. Six product lines: **HPC (supercomputing) systems** for research labs, weather, space and defence (₹${n0(A26.hpc)} cr in FY26); **private cloud and hyper-converged infrastructure (HCI)**, racks of compute and storage with its own Skylus software for enterprises and government departments that keep data in-house (₹${n0(A26.cloud)} cr); **AI systems**, NVIDIA-GPU servers and clusters, now the largest line (₹${n0(A26.ai)} cr, ${n1(sh(A26, 'ai'))}% of FY26 and ${n1(sh(L1, 'ai'))}% of Q1FY27); plus data-centre servers, high-performance storage and software, services and spares (₹${n0(A26.dcServers + A26.hps + A26.softwareOther)} cr together). ${n1(100 - CUS.exportsPctFy26)}% of revenue is in India; about half comes from government, research and defence buyers and half from enterprises (banks, IT companies, data-centre operators, a distributor).` },
    { exhibit: { type: 'table', title: 'Six product lines (₹ crore)', head: ['Product line', 'FY24', 'FY25', 'FY26', 'FY26 growth', 'Share of FY26', 'Q1FY27 (share)'], rows: [...lineRows,
      { hl: true, cells: ['**Total revenue**', `**${n0(A24.total)}**`, `**${n0(A25.total)}**`, `**${n0(A26.total)}**`, `**${pc1((A26.total / A25.total - 1) * 100)}**`, '**100%**', `**${n0(L1.total)}**`] }], source: 'Q1FY27 presentation (product lines FY24-FY26 and Q1FY27); AR FY26 MD&A. FY25 "software & other" includes Rs5.9 cr of PLI incentive. No margins by line are disclosed.' } },
    { pair: [
      { type: 'stacked', title: 'AI systems went from 11% of revenue (FY24) to 62% (Q1FY27)', unit: 'Revenue by product line (₹ crore)', x: ['FY24', 'FY25', 'FY26'], series: [['hpc', 'HPC'], ['cloud', 'Private cloud & HCI'], ['ai', 'AI systems'], ['other', 'Servers, storage, software']].map(([k, nm]) => ({ name: nm, values: [A24, A25, A26].map(a => Math.round(k === 'other' ? a.dcServers + a.hps + a.softwareOther : a[k])), fmt: 'num' })), labels: 'all', minLabel: 60, source: 'Q1FY27 presentation' },
      { type: 'hbar', title: 'Q1FY27 revenue by line: AI systems ₹511 cr of ₹820 cr', unit: 'Q1FY27 revenue (₹ crore)', x: LINES.map(l => l[1]), series: [{ name: 'Q1FY27', values: LINES.map(([k]) => Math.round(L1[k])), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation' },
    ] },
    { callout: '**Why this matters for the valuation:** the market prices Netweb as India\'s AI-infrastructure champion, and the AI line is where the growth is. But an AI server is mostly an NVIDIA board in a Netweb chassis: the bigger AI gets, the more revenue Netweb books for each rupee of profit. HPC and private cloud, where its own design and software matter more, grew ~30% in FY26 and are the steadier half of the business.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'History: a 27-year-old supercomputer builder that became an AI stock; listed at ₹500 in 2023, ₹4,548 on 30-Sep-2026',
  blocks: [
    { exhibit: { type: 'table', title: 'Key dates', head: ['When', 'What happened', 'Why it matters'], wide: [1, 2], rows: [
      ['1999', 'Incorporated by Sanjay Lodha and his brothers', 'Founder-run since; the four brothers still hold 67%'],
      ['2004-2013', 'KABRU (IMSc Chennai) and PARAM Yuva-II (C-DAC Pune) supercomputers, both on the world Top500 list when commissioned', 'The research and government franchise that still drives HPC'],
      ['2019', 'Commissions its Faridabad manufacturing facility (SMT line for motherboards, assembly, testing)', 'Makes it eligible for "Make in India" preference and PLI'],
      ['Jul-2021 / Nov-2023', 'Approved under the IT-hardware PLI scheme (servers), then PLI 2.0 (valid to FY29)', 'Incentive of ₹5.9 cr in FY25, nil in FY26'],
      ['2023', 'Builds AIRAWAT, India\'s largest AI supercomputer at commissioning; manufacturing partnership with NVIDIA (Grace, GH200)', 'The start of the AI line'],
      [`17-19 Jul 2023 / 27-Jul-2023`, `IPO at ₹${IPO.price} (₹${IPO.sizeCr} cr: ₹${IPO.freshCr} cr fresh, ₹${IPO.ofsCr} cr offer for sale; ~${Math.round(IPO.subscriptionX)}x subscribed); lists at ₹${IPO.listingOpen} (+${IPO.listingPremiumPct}%)`, 'Only a third of the IPO was new money for the company'],
      ['2024', 'PARAM Ambar at ISRO; Skylus.ai GPU-management software; promoters sell ~3.6% in a block (Aug-2024, ~₹2,232)', 'Stock rises to ~₹2,800 by Dec-2024'],
      ['Jan-Mar 2025', 'Stock falls ~45% with small-caps', 'Forward P/E falls to the low 20s: the cheapest point since listing'],
      ['Sep-2025', 'Wins a ₹1,734 cr IndiaAI Mission order (NVIDIA Blackwell servers) and a ₹450 cr distributor GPU order', 'Largest orders in its history; stock to ~₹4,000 by Oct-2025'],
      ['Feb-2026', 'Promoters sell 3.65% in a block (floor ~₹3,027)', 'Promoter stake 71% → 67%'],
      [`Aug-2026`, `QIP: ${QIPD.shares.toLocaleString('en-IN')} shares at ₹${n0(QIPD.issuePrice)} (₹${n0(QIPD.sizeCr)} cr) to ICICI Prudential, Nomura, Goldman Sachs and others`, '4.4% dilution to fund working capital for AI orders'],
    ].map(r => r.map(rup)), source: 'AR FY26 (history and milestones; IPO note); IPO coverage (Business Today, 5paisa, Chittorgarh, Jul-2023); block-deal reports (Business Standard, Aug-2024; Angel One, Feb-2026); QIP reports (21-Aug-2026); Screener.in prices' } },
    { callout: `**What the history says:** Netweb is not a start-up riding a theme; it has built India's research supercomputers for two decades. What changed in 2025 is scale and mix: a single government AI order worth 1.5 times FY25 revenue. The stock (₹${n0(price)}, ~9x the IPO price) now prices that kind of order as recurring.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry & peers', kicker: 'Industry', title: 'Industry: India is building AI compute with state money and data-sovereignty rules; Netweb is the main Indian-brand supplier, with no listed twin',
  blocks: [
    { p: 'Three markets matter, all sized by 1Lattice in a report commissioned by the company (treat as an upper bound): **HPC** in India ₹58 bn (FY24) → ₹71 bn (FY26) → ₹112 bn by FY30 (~12% a year); **private cloud and HCI** ₹314 bn → ₹457 bn → ₹919 bn (~19%); and **AI** ₹181 bn → ₹323 bn → ₹1,143 bn (~37%), with AI data-centre capacity going from 0.24 GW (FY26) to a projected 4-5.5 GW. The state is the swing buyer. The **IndiaAI Mission** (Cabinet, 7-Mar-2024) has ₹10,372 cr over five years, most of it for subsidised GPU compute; its target grew from 10,000 GPUs to 38,000. The **PLI 2.0 for IT hardware** (₹17,000 cr outlay, May-2023) pays incentives on servers made in India, and public procurement favours "Make in India" suppliers. Competitors are the global server brands (Dell, HPE, Lenovo, Supermicro), which sell the same NVIDIA systems, and GPU clouds (Yotta, E2E Networks and others) that rent compute instead of selling it. Netweb\'s edge is being the Indian-designed, India-made option for government and data-localisation buyers.' },
    { exhibit: { type: 'table', title: 'Listed hardware names (30-Sep-2026 close; none is a direct peer)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'FY26 growth', 'Q1FY27 YoY', 'Q1 EBITDA margin', 'P/E (x)', 'EV/EBITDA (x)'], rows: hwRows, source: 'asof-peers (Screener.in, NSE close 30-Sep-2026); growth and margins from each company\'s Screener tables. Trailing multiples; Netweb\'s on FY26 earnings before the AI orders peaked.' } },
    { callout: '**No listed twin:** the electronics manufacturers (Dixon, Kaynes, Syrma, PG Electroplast, Amber) build to other brands\' designs at 3-15% margins; IT services firms sell people, not boxes. Netweb sits between them: own brand and design like an IT firm, inventory and pass-through like an EMS. That is why our sector factor (the IT set, as the house rule requires for a company outside it) is a judgement call that we test against two hardware sets in the valuation.' },
  ],
};

module.exports = { business, history, industry, ...require('./NETWEB.part2b') };

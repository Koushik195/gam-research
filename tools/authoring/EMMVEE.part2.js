// Emmvee report, part 2: what the company does, history & corporate actions, industry, tailwind test.
const X = require('./EMMVEE.ctx');
const { C, D, A, n0, n1, b, FY26, Q1, IPO } = X;
const S26 = C.profile.segmentsFY26, S25 = C.profile.segmentsFY25;
const m = (r, s) => `${n1(r / s * 100)}%`;

const business = {
  id: 'business', nav: 'What Emmvee does', kicker: 'The business', title: 'What Emmvee does: makes solar cells and modules in Bengaluru and sells them to Indian power developers and companies',
  blocks: [
    { p: `Emmvee Photovoltaic Power (incorporated 2007; listed Nov-2025) makes crystalline-silicon solar modules (10.3 GW of lines) and TOPCon solar cells (2.94 GW), all in one cluster around Bengaluru. It sells modules to independent power producers (IPPs), commercial and industrial (C&I) buyers, government schemes and rooftop installers, and sells some cells to other module makers ("merchant" cells). Almost everything is sold in India (99.7% of FY26 revenue). In FY26 it made ${n0(FY26.modProdMW)} MW of modules and ${n0(FY26.cellProdMW)} MW of cells, so only about half of its modules could use its own cells; the rest used imported cells and were sold as "non-DCR" modules at lower prices. Subsidiaries: Emmvee Energy Pvt Ltd (a material manufacturing subsidiary, 100%), and small US and German entities. Founder Manjunatha D.V. started in solar water heaters in the 1990s (Emmvee Solar Systems, still a promoter-group company and a small customer).` },
    { exhibit: { type: 'table', title: 'Segments (Ind AS 108, consolidated, ₹ crore)', head: ['Segment', 'FY25 revenue', 'FY25 profit', 'margin', 'FY26 revenue', 'FY26 profit', 'margin'], rows: [
      ['PV modules and cells (external sales)', n0(S25.pvExternal), n0(S25.pvProfit), m(S25.pvProfit, S25.pvExternal), n0(S26.pvExternal), n0(S26.pvProfit), m(S26.pvProfit, S26.pvExternal)],
      ['Others (solar pumps, power sales)', n0(S25.others), '–', '', n0(S26.others), n0(S26.othersProfit), ''],
      ['EPC (inter-segment only)', '–', '–', '', '–', n0(S26.epcProfit), ''],
      { hl: true, cells: ['**Group revenue / EBITDA**', `**${n0(A.sales[b - 1])}**`, `**${n0(A.ebitda[b - 1])}**`, `**${n1(A.ebitdaMargin[b - 1])}%**`, `**${n0(A.sales[b])}**`, `**${n0(A.ebitda[b])}**`, `**${n1(A.ebitdaMargin[b])}%**`] },
    ], source: 'AR FY26 note 34.2 (segment profit after depreciation, before finance cost and unallocable items); Screener.in' } },
    { pair: [
      { type: 'column', title: 'Capacity: modules 3.5x the cells', unit: 'MW installed (Jun-2026) and after the 6 GW project', x: ['Jun-2026', 'After 6 GW project (FY28)'], series: [{ name: 'Modules', values: [FY26.modCapMW, C.capex.after.modCapMW], fmt: 'num' }, { name: 'Cells', values: [FY26.cellCapMW, C.capex.after.cellCapMW], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation slides 7-9' },
      { type: 'column', title: 'Order book mix (Q1FY27): C&I and IPPs', unit: '% of module order book', x: ['C&I', 'IPPs', 'Others (govt schemes, rooftop, EPC)'], series: [{ name: 'Share', values: [Q1.orderBookMix.ci, Q1.orderBookMix.ipp, Q1.orderBookMix.others], fmt: 'pct0' }], labels: 'all', source: 'Q1FY27 presentation slide 18' },
    ] },
    { callout: '**So what:** Emmvee is a single-product, single-country, single-cluster business. Its margin depends on one thing above all: how many of its modules it can sell with Indian cells into markets that must buy them. The 6 GW project changes the ratio from ~3.5 modules per cell to under 2.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: from solar water heaters to TOPCon cells, and an IPO that repaid the debt',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and corporate actions', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['1992-2007', 'Manjunatha D.V. in solar since 1992; co-founds Emmvee Solar Systems (1996); incorporates Emmvee Photovoltaic Power (Mar-2007) for modules', 'Small module assembler: revenue ₹424-618 cr in FY20-23'],
      ['FY23-FY24', 'TOPCon cell line (2.94 GW) built near Bengaluru; borrowings rise to ₹1,447 cr', 'EBITDA margin 9% (FY23); capex ₹1,120 cr over FY23-24'],
      ['FY25', 'Cells start contributing; module lines expanded; order book 1.1 GW to 4.9 GW', 'Revenue +145%, margin 30.9%; borrowings ₹2,065 cr'],
      ['FY26', 'Two 2.5 GW module lines at Sulibele (May-2025, Dec-2025): modules 5.3 GW to 10.3 GW; ICRA upgrade to A/A2+', 'Revenue +116%, margin 34.3%'],
      ['18-Nov-2025', `IPO at ₹${IPO.price}: fresh issue ₹${n0(IPO.freshCr)} cr (9.88 cr shares) + offer for sale ₹${n0(IPO.ofsCr)} cr (3.48 cr shares) by the two promoters`, `Shares 59.35 cr to 69.23 cr (+17%); ₹${n0(IPO.debtRepaymentCr)} cr of debt repaid; net debt ~₹0 at Mar-2026`],
      ['Apr-Jul 2026', '6 GW integrated cell-and-module plant at Devanahalli (₹5,500 cr; IREDA loan ₹3,306 cr); 9 GW ingot-wafer plan (FY29-30); first dividend (₹1 a share)', 'Capex ~₹6,800 cr over FY27-28E on our numbers'],
    ], source: 'AR FY26 (chairman\'s letter, notes 44-45, 14.6); Q4FY26 and Q1FY27 calls and presentations; Screener.in' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: strong demand, too many module lines, and a cell rule that decides who earns the margin',
  blocks: [
    { p: D.industry.demand },
    { p: D.industry.supply },
    { p: D.industry.pricing },
    { p: D.industry.us },
    { exhibit: { type: 'table', title: 'The rules that set Emmvee\'s margins', head: ['Rule', 'What it does', 'Status at 30-Sep-2026'], wide: [1, 2], rows: [
      ['ALMM List-I (modules)', 'Government-linked and most grid projects must use listed Indian modules', 'In force since 2022'],
      ['ALMM List-II (cells)', 'Listed modules must also use listed Indian cells', 'From 1-Jun-2026; earlier utility bids partly grandfathered; brief C&I transition'],
      ['ALMM List-III (wafers)', 'Extends the requirement to ingots and wafers', 'Expected from Jun-2028; Emmvee\'s wafer plan is timed to it'],
      ['DCR schemes (CPSU, PM-KUSUM, PM Surya Ghar)', 'Domestic cells and modules required', '≥40 GW of orders across schemes; DCR modules ~60% dearer than non-DCR'],
      ['Basic customs duty', 'Duty on imported cells and modules', 'Supports domestic prices'],
    ], source: 'Q1FY27 presentation slides 8 and 16; Q1FY27 and Q4FY26 calls' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Emmvee?', title: 'Tailwind test: volume reaches Emmvee; the margin is a race it is winning for now',
  blocks: [
    { exhibit: { type: 'table', title: 'Sector tailwind vs what reaches Emmvee', head: ['Tailwind', 'Reaches Emmvee?', 'Evidence'], wide: [2], rows: [
      ['India solar build-out', 'Yes', `Order book ${n0(Q1.orderBookMW)} MW (Jun-2026), ~7 GW to execute in 18 months; revenue +${Q1.revenueYoY}% in Q1FY27`],
      ['ALMM-II and DCR', 'Yes, strongly today', 'Over 50% of Q1FY27 sales were DCR; cells at 83% utilisation; merchant-cell sales at a record'],
      ['C&I and rooftop shift to DCR', 'Yes, from H2FY27', 'Management sees C&I DCR orders now, supplies later in FY27; C&I 39% of order book'],
      ['Wafer localisation (ALMM-III)', 'Not yet', '9 GW ingot-wafer planned for FY29-30; no orders or equipment yet'],
      ['Exports / US', 'No', 'India 99.7% of FY26 revenue'],
    ], source: 'Q1FY27 presentation and call; AR FY26; GAM Research' } },
    { callout: '**Verdict:** the volume tailwind reaches Emmvee, and today it captures more of the margin tailwind than anyone (34-35% EBITDA margin). But the margin is a scarcity rent. As the industry\'s ALMM-II cell capacity catches up with module demand, the premium on DCR modules and merchant cells should shrink, and Emmvee has fewer other levers (no exports, storage or wafers yet) than Waaree or Premier.' },
  ],
};

module.exports = { business, history, industry, tailwind };

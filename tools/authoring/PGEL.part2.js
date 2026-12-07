// PG Electroplast report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./PGEL.ctx');
const { C, D, SA, SQ, QL, n0, n1 } = X;
const B = C.business, ST = C.structure, rup = s => String(s).replace(/Rs ?/g, '₹');
const f26 = SA.find(r => r.fy === 'FY26'), f25 = SA.find(r => r.fy === 'FY25');
const sh = (v, t) => `${n1(v / t * 100)}%`;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A contract maker of ACs and washing machines: 76% finished products, the rest parts and boards',
  blocks: [
    { p: `PG Electroplast builds appliances that carry other companies' brands; it sells nothing under its own name. In FY26 it made ~1.75 mn room-AC sets (split ACs, indoor and outdoor units, window ACs), semi-automatic and fully automatic washing machines, air coolers, PCB assemblies (TV boards, AC controllers, CCTV boards) and plastic moulded parts for consumer durables, cars and bathroom fittings. ${rup(B.model)} It works as an **ODM** (designs the product, which the brand buys) and as an **OEM** (builds to the brand's design). Almost all sales are in India (exports ₹12 cr in FY26). Most of the product business sits in PG Technoplast, a 100% subsidiary; TVs are made in Goodworth Electronics, a 50:50 joint venture with the Jaina group.` },
    { exhibit: { type: 'table', title: 'What it makes (FY26)', head: ['Vertical', 'Revenue (₹ cr)', 'Share', 'FY25 (₹ cr)', 'What and for whom'], wide: [4], rows: [
      ['Room air conditioners', n0(f26.rac), sh(f26.rac, f26.rev), n0(f25.rac), 'Split ACs (indoor and outdoor units), window ACs; ODM and OEM for national and global AC brands; ~4.5 mn sets of capacity'],
      ['Washing machines', n0(f26.wm), sh(f26.wm, f26.rev), n0(f25.wm), 'Semi-automatic (largest), fully automatic top-load (+150% in Q1FY27), front-load planned; ~3 mn capacity after the new DMIC plant'],
      ['Air coolers', n0(f26.coolers), sh(f26.coolers, f26.rev), n0(f25.coolers), 'Desert, window and personal coolers; seasonal'],
      ['Electronics (PCBA)', n0(f26.electronics), sh(f26.electronics, f26.rev), n0(f25.electronics), 'Job-work board assembly: TV boards, AC controllers, CCTV'],
      ['Plastic moulding, components, tools', n0(f26.plastic + f26.moulds), sh(f26.plastic + f26.moulds, f26.rev), n0(f25.plastic + f25.moulds), 'The original business: moulded parts for durables, cars, sanitaryware; tools'],
    ], source: 'AR FY26 (5-Sep-2026) page 21; Q4FY25 and Q4FY26 presentations; Q4FY26 and Q1FY27 calls' } },
    { pair: [
      { type: 'donut', title: 'ACs are 62% of revenue', unit: '% of FY26 revenue', x: ['Room ACs', 'Washing machines', 'Coolers', 'Electronics', 'Plastic & others'], series: [{ name: 'Share', values: [f26.rac, f26.wm, f26.coolers, f26.electronics, f26.plastic + f26.moulds].map(v => Math.round(v / f26.rev * 1000) / 10), fmt: 'pct' }], source: 'AR FY26' },
      { type: 'column', title: 'Products overtook plastics in FY21 and never looked back', unit: 'Revenue (₹ crore)', x: SA.map(a => a.fy), series: [{ name: 'Products', values: SA.map(a => a.products), fmt: 'num' }, { name: 'Plastic & others', values: SA.map(a => Math.round(a.plastic + a.moulds)), fmt: 'num' }, { name: 'Electronics', values: SA.map(a => a.electronics), fmt: 'num' }], labels: 'none', source: 'AR FY26 page 21' },
    ] },
    { exhibit: { type: 'table', title: 'Group structure', head: ['Entity', 'Share', 'What it does'], wide: [2], rows: [...ST.subsidiaries, ...ST.jvs].map(r => r.map(rup)), source: 'AR FY26 Form AOC-1 and Board\'s report; Q1FY27 presentation. No minority interests: all subsidiaries are 100% owned.' } },
    { callout: `**How it makes money:** a contract maker earns a conversion fee on top of a bill of materials it largely passes through. When copper doubles, revenue rises and the margin percentage falls, with little change in rupee profit if prices are reset in time; when they are not (FY26), profit drops. Profit per AC depends on volume through plants that are busy only half the year (utilisation 45-50%), on how much of the AC is made in-house (motors, heat exchangers, boards, and from Q4FY27 compressors) and on incentives. That is why management is diversifying into washing machines and refrigerators, which sell all year, and into compressors.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From plastic parts to ACs in five years, funded by two QIPs',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['2003', 'PG Electroplast incorporated (PG group active since 1977); shares traded on NSE and BSE (Screener price history from Sep-2011)', 'Electroplating and plastic moulding for TV and appliance makers'],
      ['Dec-2020', 'PG Technoplast becomes a subsidiary (100%); NGM (Supa AC plant) from Jun-2021', 'AC business built inside these two companies'],
      ['FY21-FY23', 'Preferential share warrants (Mar-2021) converted; white-goods PLI approval for AC components (FY23-FY27)', 'Products 23% of revenue in FY20, 62% in FY23; PLI ₹15 cr FY24, ₹30 cr FY25, ₹37.5 cr FY26'],
      ['31-Jul-2023', 'Goodworth Electronics, 50:50 TV joint venture with the Jaina group', 'Equity-accounted; FY26 share of profit ₹3 cr'],
      ...C.capitalHistory.slice(1),
      ['FY26', 'Washed-out AC season; LPG and truck shortages in March; ₹785 cr capex on new campuses', 'Revenue +9%, profit −33%; FY26 guidance (₹5,700-5,800 cr, ~₹300 cr profit) missed'],
      ['Q1FY27', 'New 1.8 mn washing-machine plant (DMIC Greater Noida) online; compressor and refrigerator plants under construction', 'Revenue ₹2,034 cr (+35%), first ₹2,000 cr quarter'],
      ['4-Sep-2026', 'Board proposes BSR & Co. LLP as statutory auditor from the 2026 AGM (replacing S.S. Kothari Mehta & Co.)', 'A Big-4 network auditor for the next five years'],
    ].map(r => r.map(rup)), source: `${C.capitalSrc}; AR FY26 Board's report and AOC-1; Q4FY26 and Q1FY27 presentations and calls` } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Room ACs: low penetration, high seasonality, and brands that increasingly outsource',
  blocks: [
    { p: rup(D.industry.text) },
    { p: `**Who else does this.** ${rup(D.industry.rivals)} PG Electroplast is the largest outsourced AC assembler by its own account; Amber Enterprises is larger in AC components and sub-assemblies. Unlike Dixon (91% phones), PG Electroplast is almost entirely a white-goods maker.` },
    { callout: '**So what:** the demand runway (penetration below 10%) and the outsourcing trend are real, but the industry is crowded, brands keep premium models in-house, and every few years a new brand cuts prices to buy share, squeezing everyone in the chain (management, Q1FY27 call). FY26 showed that a single bad summer can wipe out a year\'s growth in profit.' },
  ],
};

const qRac = SQ.filter(q => q.rac != null);
const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach PG Electroplast? Revenue yes; profit only when the season and prices cooperate',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches revenue?', 'Reaches profit?', 'Evidence'], wide: [3], rows: [
      ['Low AC penetration, hotter summers', 'Yes', 'In good years', 'RAC revenue +128% in FY25; FY26 +9% while the industry\'s primary sales fell; Q1FY27 +38%'],
      ['Brands outsourcing entry models', 'Yes', 'Partly', 'Share of India\'s AC output ~11-12%; but per-unit fees are renegotiated each season'],
      ['Washing machines and refrigerators outsourcing', 'Yes', 'Yes, if plants fill', 'WM +52% (FY26), +67% (Q1FY27); refrigerators from Q4FY27 with an anchor customer at 30-35% of capacity'],
      ['Compressor import curbs', 'From FY28', 'Possibly', 'Own 2 mn line from Dec-2026/Jan-2027; imports limited to 25% of FY25 volumes until Mar-2027 (management)'],
      ['White-goods PLI', 'n.a.', 'Yes, until FY27', '₹15 / 30 / 37.5 cr recognised in FY24-26; ₹71 cr for FY26 expected in FY27; scheme ends FY27'],
      ['Commodity inflation', 'Yes (prices)', 'No', 'Q1FY27: ASP +10-12%, gross margin 14.5% vs 15.9%; FY26 forex loss ₹39 cr'],
    ], source: 'Q3FY26, Q4FY26 and Q1FY27 calls; AR FY26 note 21' } },
    { pair: [
      { type: 'column', title: 'Revenue by quarter: two big quarters (Q1, Q4) carry the year', unit: '₹ crore', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Operating EBITDA by quarter: ₹30 cr in a bad off-season, ₹212 cr at the FY25 peak', unit: '₹ crore', x: QL, series: [{ name: 'EBITDA (excl. other income)', values: SQ.map(q => q.ebitdaOp), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { callout: `**Verdict:** the tailwind reaches revenue in full and profit only partly. Q1FY27 revenue was ${n0(SQ.at(-1).rev)} cr against ${n0(SQ[0].rev)} cr two years earlier (+${Math.round((SQ.at(-1).rev / SQ[0].rev - 1) * 100)}%), but operating EBITDA was ₹${n0(SQ.at(-1).ebitdaOp)} cr against ₹${n0(SQ[0].ebitdaOp)} cr (+${Math.round((SQ.at(-1).ebitdaOp / SQ[0].ebitdaOp - 1) * 100)}%). ${qRac.length} quarters of AC revenue swinging between ₹131 cr and ₹1,401 cr show how much the season, not the trend, drives a given year.` },
  ],
};

module.exports = { business, history, industry, tailwind };

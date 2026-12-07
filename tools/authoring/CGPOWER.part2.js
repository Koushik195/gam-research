// CG Power report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./CGPOWER.ctx');
const { C, D, A, F, n0, n1, b, SA, fy26 } = X;
const sh = k => Math.round(fy26[k] / fy26.rev * 100);
const HSRC = Object.fromEntries(Object.entries(C.src).map(([k, v]) => [k, v]));

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: `Three businesses under one roof: power equipment (${sh('pwRev')}% of revenue), industrial motors and drives (${sh('inRev')}%), and a semiconductor start-up (${sh('smRev')}%)`,
  blocks: [
    { p: `**Power Systems** (₹${n0(fy26.pwRev)} cr in FY26, ${n1(fy26.pwEbitMargin)}% EBIT) makes power and distribution transformers (66 kV to 1,200 kV; plants at Bhopal-Mandideep, Gwalior and the new Sehore greenfield), extra-high-voltage circuit breakers, instrument transformers and gas-insulated switchgear (Nashik), and executes some turnkey substation work. Customers are utilities (Power Grid gave it a ₹641 cr 765 kV order in FY26), renewable developers, industry and, increasingly, overseas data centres (a ₹900 cr US order in Jan-2026).` },
    { p: `**Industrial Systems** (₹${n0(fy26.inRev)} cr, ${n1(fy26.inEbitMargin)}% EBIT) is the larger and older business: low- and high-voltage motors (the largest Indian motor maker), alternators, drives (in India and through Drives & Automation subsidiaries in Sweden, Germany and the Netherlands), railway traction electronics and propulsion (including a Vande Bharat order from Kinet), railway signalling through G.G. Tronics (55.6%, Kavach), and a small consumer fans-and-pumps line that is at breakeven. **Semiconductors** (₹${n0(fy26.smRev)} cr, loss ₹${n0(-fy26.smResult)} cr) combines Axiro, the RF-chip design business bought from Renesas for US$36 mn (Apr-2025), and CG Semi, the 92.3%-owned OSAT (assembly and test) plant at Sanand. **Others** is adhesive tapes (₹${n0(fy26.otRev)} cr).` },
    { exhibit: { type: 'table', title: 'The four segments in FY26 (consolidated, ₹ crore)', head: ['Segment', 'Revenue', 'Share', 'Segment result (EBIT)', 'EBIT margin', 'Segment EBITDA', 'Order backlog (standalone, Jun-26)'], rows: [
      ['Power Systems', n0(fy26.pwRev), sh('pwRev') + '%', n0(fy26.pwResult), n1(fy26.pwEbitMargin) + '%', n0(fy26.pwEbitda), '14,434'],
      ['Industrial Systems', n0(fy26.inRev), sh('inRev') + '%', n0(fy26.inResult), n1(fy26.inEbitMargin) + '%', n0(fy26.inEbitda), '2,899'],
      ['Semiconductors', n0(fy26.smRev), sh('smRev') + '%', n0(fy26.smResult), n1(fy26.smResult / fy26.smRev * 100) + '%', n0(fy26.smEbitda), 'n.d. (Axiro and G.G. Tronics ~₹1,630 cr in the consolidated book)'],
      ['Others (adhesive tapes)', n0(fy26.otRev), '0%', n0(fy26.otResult), n1(fy26.otResult / fy26.otRev * 100) + '%', n0(fy26.otEbitda), '–'],
      { hl: true, cells: ['**Group (after eliminations)**', `**${n0(fy26.rev)}**`, '100%', `**${n0(fy26.pwResult + fy26.inResult + fy26.smResult + fy26.otResult)}**`, '', `**${n0(fy26.ebitda)}** (Screener EBITDA)`, '**18,965 (consolidated)**'] },
    ], source: 'AR FY26 note 40; Q1FY27 results and call' } },
    { callout: `**So what:** CG Power is priced as a power-equipment winner, but Power Systems is still only ${sh('pwRev')}% of revenue (about two-thirds of segment profit). The other 59% of revenue earns single-digit or negative margins. Exports are small: ~5% of revenue from India, 8-9% including the European drives business (CFO, May-2026).` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From the Avantha collapse to Murugappa control: what each step did to the numbers',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(([w, t, s]) => [w, t, `${HSRC[s]?.what || s} (${HSRC[s]?.published || ''})`]), source: 'Company filings and press reports as cited' } },
    { p: `**Impact on the numbers.** The 2020 rescue diluted shareholders heavily: shares in issue went from ~63 cr (FY20) to ~144 cr (FY22) as TII and the lenders' settlement were paid in equity, and to 157.5 cr after the 2025 QIP. Exceptional gains of ₹1,544 cr (FY21) and ₹508 cr (FY22) - mostly lenders writing off debt - mean reported EPS before FY25 is not a guide to earnings power; we use EPS before exceptional items and discontinued operations for the valuation history (₹3.4 FY22, ₹5.0 FY23, ₹5.6 FY24, ₹6.4 FY25, ₹7.9 FY26). The FY26 exceptional item is a ₹35.6 cr charge for the new labour codes.` },
    { callout: '**Why it matters for valuation:** the stock\'s multiple history starts with a company emerging from insolvency-like stress. In FY22 the market paid ~23x forward earnings because nobody knew whether the turnaround would hold; by FY25 it paid ~88x. We start the own-multiple window at Apr-2022, after the first full year of core profit (the 24-Nov turnaround rule), and show the since-2021 window as a sensitivity.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'A global transformer shortage, India\'s grid build-out and a motor market that is merely normal',
  blocks: [
    { p: D.industry.demand },
    { p: `${D.industry.motors} ${D.industry.railways}` },
    { p: `${D.industry.semis} CG Semi's project (₹7,584 cr) carries central assistance of ₹3,501 cr and state support of ~₹1,400 cr, approved in Mar-2024 for FY25-FY29 (Q4FY26 call).` },
    { callout: '**Our read:** demand for high-voltage equipment is not the risk over our forecast period; supply is. Indian and global makers are adding capacity fast (CG itself went from ~18 GVA to 120 GVA in about 18 months), so the scarcity premium in pricing that lifted Power Systems\' EBIT from 11% to 22% in three years should narrow. Management sees no pricing stress yet.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach CG Power?', title: 'Yes for Power Systems, partly for motors, not yet for semiconductors',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches CG Power', 'Verdict'], wide: [1], rows: [
      ['India T&D capex', 'Power backlog ₹14,434 cr (+59% YoY) at Jun-2026; ₹641 cr Power Grid 765 kV order; capacity 4x', '**Strong**'],
      ['Exports / US data centres', '₹900 cr US data-centre transformer order (Jan-2026); export bookings doubled in FY26; Sehore targets up to 30% exports (MOSL)', '**Emerging** - ~5% of revenue today'],
      ['Industrial capex / motors', 'Motors growing "high teens" with ~22% cumulative price hikes; segment growth only 6% because railways flat', '**Partial**'],
      ['Railways (Vande Bharat, Kavach)', 'Kinet propulsion order under execution; G.G. Tronics Kavach book ~₹1,000 cr awaiting RDSO approval', '**Not yet in numbers**'],
      ['India Semiconductor Mission', 'G1 in commercial production (Jul-2026), G2 due end-CY26, Renesas offtake of up to ~half the capacity; losses rising', '**Cost now, revenue later**'],
    ], source: 'Company calls (Jan/May/Jul-2026), Q1FY27 results, MOSL (3-Sep-2026)' } },
  ],
};

module.exports = { business, history, industry, tailwind };

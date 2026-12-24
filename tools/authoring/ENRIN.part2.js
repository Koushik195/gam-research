// Siemens Energy India report, part 2: what the company does, history and the demerger, industry, tailwind test.
const X = require('./ENRIN.ctx');
const { C, D, A, n0, n1, b, A25, FY25, EH, rup } = X;
const srcOf = k => { const s = C.src[k]; return s ? `${s.what} (${X.sd(s.published)})` : 'Press reports (Business Today, NSE Indices)'; };
const pct = (x, t) => `${Math.round(x / t * 100)}%`;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'Transformers, switchgear and grid stability on one side; industrial steam turbines and services on the other; all on Siemens Energy technology',
  blocks: [
    { p: `Siemens Energy India is the Indian arm of Siemens Energy AG for everything except wind and compressors, with exclusive rights to sell the group's portfolio in India, Bhutan, Nepal, Sri Lanka and the Maldives. It reports two segments. **Power Transmission** (${pct(A25.ptRev, A25.rev)} of FY25 revenue): power transformers and reactors up to 765 kV (Kalwa, Navi Mumbai), air-insulated switchgear to 800 kV and gas-insulated switchgear to 420 kV (Chhatrapati Sambhajinagar), bushings and instrument transformers, and turnkey substations, VSC HVDC links and FACTS/STATCOM grid-stability systems. **Power Generation** (${pct(A25.pgRev, A25.rev)}): industrial steam turbines of 10 kW-250 MW made at Vadodara (2,000+ delivered), large steam and gas turbines (imported from the parent), waste-heat recovery, electrification and automation of industrial plants, and services on a large installed base. It has 8 factories and ~4,500 employees, ~1,500 of them engineers who also work on the parent's global projects.` },
    { exhibit: { type: 'table', title: 'FY25 (Oct-2024 to Sep-2025) by segment (₹ crore)', head: ['Segment', 'Revenue', 'Share', 'Segment result', 'Margin', 'New orders', 'Backlog Jun-26'], rows: [
      ['Power Transmission', n0(A25.ptRev), pct(A25.ptRev, A25.rev), n0(A25.ptResult), `${A25.ptMargin}%`, n0(A25.ptOrders), n0(X.Q3.backlogPT)],
      ['Power Generation', n0(A25.pgRev), pct(A25.pgRev, A25.rev), n0(A25.pgResult), `${A25.pgMargin}%`, n0(A25.pgOrders), n0(X.Q3.backlogPG)],
      { hl: true, cells: ['**Company**', `**${n0(A25.rev)}**`, '100%', `**${n0(A25.segResult)}**`, `**${n1(A25.segResult / A25.rev * 100)}%**`, `**${n0(A25.orders)}**`, `**${n0(X.Q3.backlog)}**`] },
    ], source: 'AR FY25 segment note (p136-137); Q3FY26 presentation (backlog); segment result = profit from operations, after depreciation' } },
    { p: `**Mix and customers.** By type of work, FY25 revenue was 32% products, 42% projects (turnkey substations, HVDC/FACTS, power plants) and 26% services (management accounts). Exports were 23% of FY25 revenue (Germany ₹594 cr, other Europe ₹491 cr) and ~28% in 9M FY26, mostly transformers and GIS, some for US data-centre and renewable customers; outside South Asia the company exports only when Siemens Energy allocates the work. No customer was above 10% of revenue; the company does not name its customers. Its installed base is large: ~55% of India's large steam turbines and ~25% of its gas turbines use its technology, and Siemens has commissioned ~30% of India's HVDC capacity.` },
    { callout: `**So what:** this is a licensed manufacturer and project house inside a global group, not an independent technology owner. Licence fees are modest (~1.2% of FY25 revenue, ₹${n1(FY25.licenceFees)} cr) and the parent's designs, brand and export orders are real advantages, but the parent also decides which factory serves which export market and which technologies (e.g. LCC HVDC, wind, compressors) stay outside the company.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From a Siemens Ltd segment to a listed company in 16 months; FY25 is the first year with its own accounts',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(([w, t, s]) => [w, rup(t), srcOf(s)]), source: 'Company filings and press reports as cited' } },
    { exhibit: { type: 'table', title: 'The business before the demerger: Siemens Ltd\'s Energy segment (₹ crore, September years)', head: ['Year', 'Revenue', 'Segment result', 'Margin', 'New orders', 'Backlog (Sep)', 'Note'], rows: EH.map(e => [e.fy, n0(e.rev), n0(e.result), `${n1(e.result / e.rev * 100)}%`, e.orders ? n0(e.orders) : '–', e.backlog ? n0(e.backlog) : '–', e.fy === 'FY25' ? 'Siemens Energy India (company)' : e.fy === 'FY19' ? 'Restated to "Energy" in AR20' : e.fy === 'FY24' ? 'As reported (AR24)' : 'Siemens Ltd segment']), source: 'Siemens Ltd annual reports FY20-FY24 (segment notes); Siemens Ltd Q2FY24 presentation (FY23 backlog); company FY25 analyst-meet deck (FY24-25 backlog); AR FY25' } },
    { p: `**How the demerger shows in the numbers.** The company was incorporated on 7-Feb-2024 and received the business with effect from 1-Mar-2025 (NCLT order 25-Mar-2025); shareholders of Siemens Ltd got one share for each share held (record date 7-Apr-2025), so 75% stayed with the Siemens promoters. The accounts use common-control pooling from incorporation: FY25 is a full twelve-month year (₹${n0(A.sales[b])} cr, the sum of its four quarters), but its only comparative is an unaudited eight-month period (Feb-Sep 2024: revenue ₹4,760 cr, profit ₹600 cr). Screener shows two odd columns, "Sep 2024 8m" (the shell company: zeros) and "Feb 2025 5m" (Oct-2024 to Feb-2025, already inside FY25); we drop both, so the model's history is FY25 and the quarters from Dec-2024. Siemens Ltd transferred ₹2,548 cr of cash with the business, which inflates FY25 operating cash flow (₹3,670 cr reported, ~₹1,122 cr underlying).` },
    { callout: `**Why it matters for valuation:** there is no five-year own P/E history (listed 19-Jun-2025) and Siemens Ltd's pre-demerger multiples mixed Energy with automation, mobility and infrastructure. So the house rule's own-history step uses the ~15 months since listing (Jul-2025 to Sep-2026, the listing month skipped) and pairs it with the peers' move over the same window (recently-listed rule, PLAYBOOK §7c).` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'A long grid build-out in India; HVDC demand is mostly a technology the company does not sell; capacity is being added everywhere',
  blocks: [
    { p: rup(D.industry.demand) },
    { p: rup(D.industry.hvdc) },
    { p: rup(`${D.industry.generation} ${D.industry.competition}`) },
    { callout: '**Our read:** demand is not the constraint over our forecast period: the company is capacity-limited in transformers until mid-2027 and its backlog covers most of FY27E. The questions are order momentum after FY25\'s peak, the LCC-heavy HVDC pipeline, and whether transformer and switchgear prices hold as the company and its rivals all add capacity. That is why we keep growth near 20% and the margin flat after FY26E.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Siemens Energy India?', title: 'Yes for transformers, switchgear and STATCOMs; partly for HVDC; generation grows slowly',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches the company', 'Verdict'], wide: [1], rows: [
      ['Transmission capex (765 kV, TBCB, state grids)', 'Transmission orders ₹8,431 cr in FY25 (+76%); transmission backlog ₹13,490 cr at Jun-2026 (+28%); 13 x 500 MVA 765 kV transformers ordered by "the largest utility" (H1FY26); capacity doubling at Kalwa', '**Strong**'],
      ['HVDC for renewable evacuation', 'Company offers VSC only; most Indian HVDC is LCC; ~one VSC project every other year; HVDC transformers made at Kalwa', '**Partial**'],
      ['Grid stability (STATCOM, synchronous condensers)', 'Won ~5 of ~10 STATCOMs in FY25; 8-10 a year expected; market muted in H1FY26; first synchronous condenser expected FY26', '**Strong, lumpy**'],
      ['Data centres', 'India: grid connection and substations (~2% of data-centre capex); 220 kV GIS delivered to a Maharashtra data centre; US data-centre transformer exports', '**Small but real**'],
      ['Industrial capex and energy efficiency', 'Industrial steam turbines (cement, steel), waste-heat recovery orders (3 x 45 MW in Q3FY26); generation orders ₹4,683 cr in FY25 (+17%) but the generation backlog fell 3% by Jun-2026', '**Moderate**'],
      ['Global grid shortage / exports', 'Exports 23% of FY25 and ~28% of 9M FY26 revenue; allocated by Siemens Energy', '**Real, parent-controlled**'],
    ], source: 'AR FY25; FY25 analyst meet (10-Dec-2025); H1FY26 call (15-May-2026); Q3FY26 presentation (6-Aug-2026)' } },
  ],
};

module.exports = { business, history, industry, tailwind };

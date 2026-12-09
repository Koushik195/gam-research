// Astral report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./ASTRAL.ctx');
const { C, D, SA, n0, n1, sa } = X;
const f26 = sa('FY26'), f25 = sa('FY25');
const kg = r => r.plRev / r.plVol * 1e4;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A branded plumbing company with an adhesives arm and a small paints bet',
  blocks: [
    { p: `Astral makes plastic plumbing systems: CPVC and PVC pipes and fittings for hot and cold water inside buildings, drainage (SWR, underground), agricultural and industrial pipe, water tanks, valves, fire sprinklers, PEX and, since 2022, bathware. Plumbing was ₹${n0(f26.plRev)} cr of FY26 revenue (71%) on ${n0(f26.plVol)} tonnes (₹${n0(kg(f26))} a kg), with a segment EBITDA of ₹${n0(f26.plEbitda)} cr (${n1(f26.plEbitda / f26.plRev * 100)}%, company basis, including allocated other income). Paints & adhesives was ₹${n0(f26.paRev)} cr (29%): Resinova adhesives and construction chemicals in India, Seal It/Bond It sealants in the UK and US, Gem Paints and Astral Paints, and from Q1FY27 the specialty-chemicals firm DSS (60%). Its EBITDA was ₹${n0(f26.paEbitda)} cr (${n1(f26.paEbitda / f26.paRev * 100)}%). The founder, Sandeep Engineer, and his family own 54.22%.` },
    { exhibit: { type: 'table', title: 'Segments at a glance (FY26, consolidated, company data)', head: ['Segment', 'Revenue (₹ cr)', 'Share', 'Segment EBITDA (₹ cr)', 'EBITDA margin', 'FY25 margin', 'Revenue growth'], rows: [
      ['Plumbing (pipes, fittings, tanks, valves, bathware)', n0(f26.plRev), '71%', n0(f26.plEbitda), n1(f26.plEbitda / f26.plRev * 100) + '%', n1(f25.plEbitda / f25.plRev * 100) + '%', '+' + n1((f26.plRev / f25.plRev - 1) * 100) + '%'],
      ['Paints & adhesives', n0(f26.paRev), '29%', n0(f26.paEbitda), n1(f26.paEbitda / f26.paRev * 100) + '%', n1(f25.paEbitda / f25.paRev * 100) + '%', '+' + n1((f26.paRev / f25.paRev - 1) * 100) + '%'],
      { hl: true, cells: ['**Total**', '**6,569**', '**100%**', '**1,109**', '**16.9%**', '16.9%', '**+12.6%**'] },
    ], source: 'Investor Presentation (Analysts\' Meet, 20-May-2026). Segment EBITDA includes allocated other income; Screener\'s operating profit is ₹1,062 cr (16.2%).' } },
    { callout: `**So what:** plumbing earns almost all the profit (₹${n0(f26.plEbitda)} cr of ₹1,109 cr) and is where Astral is different: it sells the expensive end of the pipe market (₹${n0(kg(f26))} a kg against ~₹128 at Supreme Industries, its larger rival in tonnes, per Supreme's AR FY26) to plumbers who choose the brand. Paints & adhesives brings a third of the revenue growth but only a sixth of the EBITDA, and its margin has fallen from 13.5% (FY24) to 10.2% (FY26) as paints and the UK were built.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'Thirty years from India\'s first CPVC pipe to a building-materials group',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Impact'], wide: [1, 2], rows: C.history.map(h => [h.year, h.event,
      h.year === '2016' ? 'Margin step-up of ~4-5 points (management)' : h.year === 'FY21, FY23' ? 'Share count 26.87 crore after both; no other share issues' : h.year === '2022-23' ? 'Minority share −₹16 cr in FY23 (Screener); paints revenue ₹74.5 cr in Q1FY27' :
      h.year === 'FY24-26' ? 'Depreciation ₹178 cr (FY23) to ₹292 cr (FY26); ROCE 24% to 19%' : h.year === '25-Jun-2026' ? 'Stock fell ~9-10% on the news' : h.year === '29-Jul-2026' ? 'Status quo: one listed company' : h.year === 'Q1FY27' ? '₹6.7 cr revenue, 12.9% EBITDA margin in Q1' : '–']), source: 'AR FY26; Analysts\' Meet 20-May-2026; Q1FY27 call; NSE filing 29-Jul-2026; Screener.in' } },
    { callout: '**Corporate actions and per-share data:** two 1:3 bonus issues (FY21 and FY23) took the share count to 26.87 crore (face value ₹1). Screener\'s EPS and price history are adjusted for both, so every per-share figure and multiple in this report is on today\'s share count. No buyback, no equity raise. The chemicals demerger approved on 25-Jun-2026 was withdrawn on 29-Jul-2026, so our model is one consolidated company. Dividends: ₹3.75 a share for FY25, ₹4.00 for FY26 (₹1.50 interim + ₹2.50 final), about 20% of profit.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: pipes grow with housing and water, and live on resin prices',
  blocks: [
    { p: D.industry.size + ' ' + D.industry.demand },
    { p: D.industry.pvc },
    { exhibit: { type: 'table', title: 'Resin swings and what they did to Astral', head: ['Period', 'What happened', 'At Astral', 'Source'], wide: [1, 2], rows: [
      ['FY22', 'PVC at a peak', 'Plumbing realisation ₹225/kg; EBITDA margin 17.2%', 'Investor Presentation; Screener'],
      ['FY23-FY25', 'PVC fell and stayed low', 'Realisation ₹212 → ₹185/kg; profit flat at ₹457-546 cr', 'Investor Presentation; Screener'],
      ['FY26', 'Industry volume fell; prices soft until March', 'Astral volume +15.8%, realisation ₹178/kg', 'Investor Presentation'],
      ['Q1FY27', 'PVC fell, dealers destocked; industry −9-10%', 'Volume flat, realisation ₹187 (+10%); "not really" an inventory gain', 'Q1FY27 call (12-Aug-2026)'],
      ['Jul-Aug 2026', 'MIP on PVC (six months from mid-July); channel restocks', 'July volume +40%, August double-digit', 'Q1FY27 call'],
    ], source: 'Company; JM Financial (realisation history, 12-Aug-2026)' } },
    { p: `Competition: ${D.industry.competition} In pipes, Astral says it is taking share from the large players as well as the small ones, and that distributors are switching to it from competitors (Q1FY27 call).` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach Astral? Volume yes; profit only from now',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches revenue?', 'Reaches profit?', 'Evidence'], wide: [3], rows: [
      ['Housing and real estate (plumbing, drainage)', 'Yes', 'Yes', 'Plumbing volume +14% a year FY21-26; segment EBITDA margin 19.6% in FY26 (18.9% in FY25)'],
      ['Shift from unorganised to branded pipe', 'Yes', 'Partly', 'Flat volume in Q1FY27 while the industry fell 9-10%; but realisation per kg fell 21% from FY22 to FY26'],
      ['CPVC replacing metal for hot water', 'Yes', 'Yes, more from FY28', 'Astral\'s core; own CPVC resin plant from Q4FY27'],
      ['Agriculture and water schemes', 'Weakly', 'Weakly', 'Agri pipe is the low-margin end; "agri demand was a bit muted" in Q1FY27'],
      ['Import protection on PVC (MIP, duty)', 'Yes (price)', 'Short-term', 'Steadier PVC helps restocking and inventory value; the MIP lapses after six months unless extended'],
      ['Construction chemicals and waterproofing', 'Yes', 'Partly', 'Adhesives India +15% in FY26, +25% in Q1FY27, but margin 12.2% in Q1 after raw-material inflation'],
    ], source: 'Company filings and calls; GAM Research' } },
    { callout: '**Verdict:** the tailwinds reach Astral\'s tonnes and it keeps taking share. They did not reach profit in FY24-26, because resin prices fell, capacity was built ahead of demand and the new businesses lost money. FY27-28 is when the same tailwinds should start to show in profit; Q1FY27 plumbing margin (18.9%, +2.5 points) is the first evidence, but it is one quarter.' },
  ],
};

module.exports = { business, history, industry, tailwind };

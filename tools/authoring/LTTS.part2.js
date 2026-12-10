// LTTS report, part 2: what LTTS does (ER&D vs IT services), history, the industry and the ER&D peers. Segments, deals,
// AI and people are in part2b (re-exported here).
const X = require('./LTTS.ctx2');
const { n0, n1, pc1, rup, Q1, FY26, A26, A25, SN, SEGS, PG, ERD, ERDP, P, shortName, mcap, price } = X;
const seg = (a, k) => a.seg[k].revRsM, geoPct = (a, k) => (a.geo[k] / a.revenueRsM * 100);
const erdRows = ['LTTS', ...ERD].map(s => { const g = PG[s], p = s === 'LTTS' ? P.LTTS : ERDP.find(e => e.symbol === s);
  return [s === 'LTTS' ? '**L&T Technology Services**' : shortName(s), n0(g.salesFy26), pc1(g.fy26), pc1(g.q1yoy), `${g.opm}%`, n0(s === 'LTTS' ? mcap : p.mcapCr), n1(p.pe), n1(p.evEbitda)]; });

const business = {
  id: 'business', nav: 'What LTTS does', kicker: 'Business', title: 'What LTTS does: engineers products and plants for other companies, paid from their R&D budgets rather than their IT budgets',
  blocks: [
    { p: `LTTS sells engineering hours and outcomes: designing a truck\'s electronics, testing an aircraft part, writing the software that runs a car\'s brakes or infotainment (the "software-defined vehicle"), designing a chemical plant, validating a medical device or a chip. Clients are product makers (auto and truck OEMs and their suppliers, aerospace and rail firms, industrial and medical-device makers, chip and telecom companies, software platforms) and process industries (oil and gas, chemicals, FMCG plants). That is the **engineering R&D (ER&D)** market, which differs from IT services in four ways: the budget is the client\'s R&D spend, which tracks its product cycle and profits; the skills are engineering (embedded, mechanical, VLSI, plant design) as well as software; work is more project-based (35.1% fixed price in Q1FY27) and more is done in India (offshore 53.9%); and clients are many and mid-sized: no client is 10% of revenue and the top five are ${Q1.top5Pct}% (top 20: ${Q1.top20Pct}%), against 30-60% top-ten shares at mid-tier IT firms.` },
    { exhibit: { type: 'table', title: 'Three segments (FY26 and Q1FY27, continuing operations)', head: ['Segment', 'What is in it', 'FY26 revenue (₹ cr)', 'Share', 'FY26 growth', 'Segment margin FY26', 'Q1FY27 YoY (US$)'], wide: [1], rows: SEGS.map(k => [SN[k], { mobility: 'Auto OEMs and Tier-1s (incl. software-defined vehicle), trucks and off-highway, aerospace and rail', sustainability: 'Plant engineering (oil and gas, chemicals, FMCG), industrial products, energy and utilities', tech: 'Semiconductors and hi-tech, telecom, MedTech, media and tech, software and platforms (incl. Intelliswift)' }[k],
      n0(seg(A26, k) / 10), `${(seg(A26, k) / A26.revenueRsM * 100).toFixed(1)}%`, pc1((seg(A26, k) / seg(A25, k) - 1) * 100), `${A26.seg[k].marginPct}%`, pc1(Q1.segments[k].yoy)]), source: 'AR FY26 segment note and segment-margin chart; Q1FY27 investor release' } },
    { pair: [
      { type: 'hbar', title: 'Where revenue comes from, FY26: North America 60%', unit: 'Share of FY26 revenue (%)', x: ['North America', 'Europe', 'India', 'Rest of world'], series: [{ name: 'FY26', values: ['northAmerica', 'europe', 'india', 'row'].map(k => Math.round(geoPct(A26, k) * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'AR FY26 geography note' },
      { type: 'column', title: 'Client buckets, Q1FY27 (number of clients by annual revenue)', unit: 'Number of clients', x: ['US$50 m+', 'US$30 m+', 'US$20 m+', 'US$10 m+', 'US$5 m+', 'US$1 m+'], series: [{ name: 'Clients', values: ['usd50m', 'usd30m', 'usd20m', 'usd10m', 'usd5m', 'usd1m'].map(k => Q1.clients[k]), fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor release (cumulative buckets; 423 active clients)' },
    ] },
    { callout: '**Why ER&D trades differently from IT:** ER&D grew faster than IT services in 2021-23 as auto, chip and medical-device makers outsourced more product work, so the sector traded at a premium. The same link to clients\' R&D budgets makes it cyclical: when European auto OEMs and MedTech firms cut spending in 2024-26, LTTS\'s growth fell from ~20% to single digits in dollars. The client list is broad, which protects against one account leaving, but the industries overlap (auto, trucks, aerospace and industrials move together).' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'History: from L&T\'s in-house engineering unit to a listed ER&D firm; two portfolio moves in three years',
  blocks: [
    { exhibit: { type: 'table', title: 'Key dates', head: ['When', 'What happened', 'Why it matters'], wide: [1, 2], rows: [
      ['2009', 'Amit Chadha joins as business head, Americas', 'Today\'s CEO; built the North American client base'],
      ['Sep-2016', 'IPO on NSE and BSE; L&T keeps control', 'L&T has held ~74% since'],
      ['FY21', 'COVID: revenue falls; Amit Chadha becomes CEO & MD (Apr-2021)', 'The base year of the five-year valuation window'],
      ['FY22-FY23', 'ER&D boom: revenue +21% and +22%; EBIT ~18%', 'The multiple peaks (forward P/E above 40x)'],
      ['Jan-2023 (effective FY24)', 'Buys Smart World & Communication (SWC) from L&T for ₹800 cr', 'Smart cities and telecom infrastructure; lower margin; a related-party deal'],
      ['Jan-2025', 'Acquires Intelliswift (US software and data services) for ₹795 cr', 'Adds ~₹860 cr of revenue (FY25 pro forma) at lower margins; mostly in Tech'],
      ['Jan-2026', 'FY26 growth guidance cut from double digit to mid-single digit', 'Portfolio exits and weak auto and MedTech demand'],
      ['Mar-2026', 'Agrees to sell SWC for ₹452 cr; Lakshya 31 plan; restructuring charge', 'Exit at ~half the purchase price; five-year aspiration 13-15% CAGR, 16-17% EBIT'],
      ['Apr-2026', 'Stops giving annual guidance; leadership reorganised by segment', 'Alind Saxena moves to large deals and growth markets'],
      ['1-Sep-2026', 'SWC sale completed', 'FY27 is the first clean year of the continuing business'],
    ], source: 'AR FY26; company filings; Business Standard (Jan-2023); Q3FY26 and Q4FY26 call coverage; NSE filing (1-Sep-2026)' } },
    { callout: '**What the history says:** LTTS grows fastest when its client industries are investing (FY22-23) and its own portfolio is stable. The SWC round trip (bought from the parent for ₹800 cr, sold for ₹452 cr three years later) is the clearest mistake; minority shareholders bore it. The test of Lakshya 31 is whether the cleaner portfolio grows faster than the 1.9% CC YoY of Q1FY27.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry & ER&D peers', kicker: 'Industry', title: 'Industry: Indian ER&D firms grew slowly in FY26; LTTS is the largest, with mid-pack margins and a lower multiple than most',
  blocks: [
    { p: `Four other listed Indian firms do mainly ER&D work: Tata Elxsi (design and embedded, auto and media), KPIT (auto software), Cyient (engineering and network services) and Tata Technologies (auto and aerospace engineering, much of it for Tata Motors and JLR). None is in our valuation peer set (that is the nine IT-services firms in PLAYBOOK 7c); they are context. FY26 was weak for most of them: rupee revenue growth ranged from ${pc1(Math.min(...ERD.map(s => PG[s].fy26)))} to ${pc1(Math.max(...ERD.map(s => PG[s].fy26)))}, while LTTS\'s +${n1(PG.LTTS.fy26)}% was flattered by Intelliswift and the ex-SWC base. The common causes were European auto cuts, US MedTech pauses and clients absorbing AI. LTTS\'s Q1FY27 EBITDA margin (${PG.LTTS.opm}%, Screener) sits between KPIT\'s and Tata Elxsi\'s, and its trailing P/E (${n1(P.LTTS.pe)}x) is below Tata Elxsi, Cyient and Tata Technologies.` },
    { exhibit: { type: 'table', title: 'Listed Indian ER&D firms at the 30-Sep-2026 close (context only; not in the valuation peer set)', head: ['Company', 'FY26 revenue (₹ cr)', 'FY26 growth', 'Q1FY27 YoY', 'Q1FY27 EBITDA margin', 'Market value (₹ cr)', 'P/E (x)', 'EV/EBITDA (x)'], rows: erdRows, source: `Screener.in (consolidated, rupee basis; growth includes acquisitions where made, e.g. Intelliswift for LTTS); trailing multiples at the NSE close on 30-Sep-2026 (asof-peers). LTTS market value on the 10.608 cr shares in issue at ₹${n0(price)}.` } },
    { h: 'Themes that matter for LTTS' },
    { bullets: [
      '**Software-defined vehicles (SDV):** cars are becoming computers on wheels, which moves auto R&D spend from mechanical to software and electronics. LTTS says Mobility clients\' conversations centre on embedded, SDV and connectivity; European OEMs and Tier-1s face weak demand while US auto has "largely stabilised" (Q1FY27 call, per PL).',
      '**Vendor consolidation:** stressed European clients are cutting the number of ER&D vendors; management sees this as an opportunity for Indian firms (and a risk for those that lose).',
      '**Japan and cost localisation:** Japanese OEMs are using India for engineering and supply-chain work, where LTTS is expanding.',
      '**AI:** clients ask how to use AI to cut development time and cost; LTTS reports no meaningful pricing pressure so far but expects productivity pass-backs, to be offset by "Engineering Intelligence" offerings (see the AI chapter).',
      '**Plant engineering and energy:** capex in chemicals, energy transition and manufacturing drives Sustainability, LTTS\'s fastest-growing and highest-margin segment.',
    ].map(rup) },
  ],
};

module.exports = { business, history, industry, ...require('./LTTS.part2b') };

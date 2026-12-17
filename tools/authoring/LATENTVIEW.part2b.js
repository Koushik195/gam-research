// LATENTVIEW report, part 2b: industry (where analytics services sit in IT, what the peers' numbers say) and the tailwind test
// (does the AI spending wave reach this company?). As of 30-Sep-2026.
const X = require('./LATENTVIEW.ctx');
const { C, SG, Y26, Q1, n0, n1, pc1, PG, PEERS, MX, shortName, SET } = X;
const PR = C.profile, growth = SET.map(s => PG[s].yoy), medG = MX.medOf(growth.filter(v => v != null));

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Analytics services: the part of IT that AI needs most and can automate most',
  blocks: [
    { p: `Latent View is a small, specialised IT services company. Its market is the money large companies spend on getting value out of their data: cleaning and moving it to cloud platforms such as Databricks and Snowflake, analysing it, and now building AI on it. The buyers are the same technology, finance and consumer companies that buy from the large Indian IT firms, and those firms (and the global consultancies) all sell data and AI services too. What a specialist offers is depth in the client's data and questions; what it lacks is scale and breadth. We have no dated third-party market-size figure in our sources and do not quote one.` },
    { p: `**What the listed peers show.** In the June 2026 quarter the nine IT companies in our peer set grew rupee revenue by a median ${n1(medG)}% year on year (helped by a weaker rupee); Latent View grew ${n1(PG.LATENTVIEW.yoy)}%, (9.9% in dollars; no acquisition in either quarter), so it is still growing faster than most. The market, though, has marked the whole sector down: the nine trade ${Math.abs(MX.F5.pe).toFixed(0)}% below their own five-year median P/E. The fear is the same everywhere: if AI lets one engineer do the work of two, and contracts are priced by the engineer, revenue falls unless volumes rise faster.` },
    { exhibit: { type: 'table', title: 'IT services peers: growth and what the market pays (30-Sep-2026)', head: ['Company', 'Revenue YoY, Jun-26 quarter', 'EBITDA margin (last FY)', 'P/E (trailing)', 'P/E vs own five-year median'], rows: [
      ...PEERS.map(p => { const r5 = MX.F5.rows.find(r => r.s === p.symbol); return [shortName(p.symbol), PG[p.symbol].yoy == null ? '–' : pc1(PG[p.symbol].yoy), n1(p.ebitdaMargin) + '%', n1(p.pe), pc1(r5.move)]; }),
      { hl: true, cells: ['**Latent View**', `**${pc1(PG.LATENTVIEW.yoy)}**`, `**${n1(X.OWN.ebitdaMargin)}%**`, `**${n1(X.OWN.pe)}**`, `**${pc1(MX.OWN_TRAIL.move)}** (vs its median since May-2022)`] },
    ], source: 'Screener.in (consolidated), multiples at the NSE close on 30-Sep-2026; Latent View on the last four quarters. Revenue growth is in rupees.' } },
    { exhibit: { type: 'table', title: 'How Latent View differs from a large IT company', head: ['', 'Latent View', 'Large IT services company'], rows: [
      ['What it sells', 'Data engineering, analytics, AI solutions only', 'Everything from infrastructure to applications, including analytics'],
      ['Client concentration', `Top five ${PR.concentration.top5PctFy26}% of revenue; three clients above 10% each`, 'Top five usually a small fraction of revenue'],
      ['Industry mix', `Technology companies ${PR.verticalQ1Fy27.technology}%`, 'Banking and financial services usually the largest'],
      ['Contracts', 'Managed services 65-70%, projects 15-18%, time-and-material the rest', 'A mix of long outsourcing contracts and projects'],
      ['Balance sheet', `Treasury ₹${n0(C.balanceMar26.treasuryCr)} cr, more than a year's revenue; no dividend`, 'Most pay out the bulk of profit'],
    ], source: 'AR FY26; Q1FY27 presentation and call; GAM (the right-hand column is our general description, not sourced figures)' } },
  ],
};

const aiq = {
  id: 'tailwind', nav: 'The AI question', kicker: 'Tailwind test', title: 'Does the AI wave reach Latent View? Yes in the mix of work, not yet in the growth rate',
  blocks: [
    { p: `Every company wants to use AI, AI needs clean data, and Latent View cleans data and builds on it. On paper this is the best-placed kind of IT company. The test is whether it shows in the numbers.` },
    { exhibit: { type: 'table', title: 'The tailwind test', head: ['Question', 'Evidence', 'Verdict'], wide: [1], rows: [
      ['Is AI work growing inside the company?', `"Primary AI" (an AI solution delivered to the client) was 28% of FY26 revenue and ${Q1.kpis.aiLedRevenuePct}% of Q1FY27; 80% of work now uses AI in some way (company definitions). 15+ opportunities came from AI prototypes.`, 'Yes'],
      ['Is it more profitable?', 'AI projects earn 55-58% gross margin against 50.8% for the company in FY26 (CFO, Q4FY26 call). On the Q1FY27 call management said primary AI work has a higher on-site share today, "and that has an impact on margins at this time"; it expects the work to add to margins in the medium term.', 'Somewhat'],
      ['Is total revenue accelerating?', `No. US$ growth was ${Y26.usdGrowthPct}% in FY26 (with an extra quarter of Decision Point), ${Q1.usdYoYPct}% year on year in Q1FY27, and the FY27 target is 12%.`, 'No'],
      ['Who keeps the productivity gain?', 'Management: gains of 30-80% on completed projects; under managed services "a lot of the productivity benefits and the efficiency benefits do accrue to the client". It wants more fixed-scope and outcome contracts and to price its agents.', 'Mostly the client, today'],
      ['Do clients still need an outside firm?', 'Management argues data silos and the choice of models and platforms keep clients dependent on partners. But the largest technology client took work in-house in 2026, partly because it is spending heavily on AI infrastructure and cutting other costs.', 'Mixed'],
      ['Are the AI platform owners friends or rivals?', 'Latent View partners with Databricks, Anthropic and OpenAI. Asked whether these firms will do the services themselves, management said: "Right now, everybody is courting one another... eventually, the competitive pressures will also come through... it will get a bit more interesting in a year from now" (Q1FY27 call).', 'Open'],
    ], source: 'Q4FY26 call (18-May-2026); Q1FY27 call (3-Aug-2026); Q1FY27 presentation' } },
    { pair: [
      { type: 'column', title: `Quarter-on-quarter US$ growth: three quarters above 7% in two years, then ${SG.quarterly.usdQoQPct.at(-1)}%`, unit: 'US$ revenue growth, QoQ (%)', x: SG.quarterly.q, series: [{ name: 'QoQ growth', values: SG.quarterly.usdQoQPct, fmt: 'pct' }], labels: 'all', source: 'Prabhudas Lilladher (3-Aug-2026), from company data. Q2FY25 includes the first quarter of Decision Point.' },
      { type: 'column', title: `FY26 by vertical: technology +${Y26.verticalCr.technologyGrowthPct}%, financial services +${Y26.verticalCr.financialServicesGrowthPct}%`, unit: 'FY26 revenue (₹ crore)', x: Object.keys(SG.annual.verticalFy26Cr), series: [{ name: 'FY26 revenue', values: Object.values(SG.annual.verticalFy26Cr), fmt: 'num' }], labels: 'all', source: 'AR FY26 MD&A (technology ₹6,459 m, financial services ₹1,548 m; the rest by difference)' },
    ] },
    { callout: `**Our reading:** the tailwind is real but it arrives as a change in the mix of work, not as faster growth, and the largest clients are also the companies most able to do the work themselves. We forecast US$ growth of ${n1(X.BUILD[0].usdGrowth)}% in FY27E and ${X.UB.usdGrowthPct[1]}-${X.UB.usdGrowthPct[2]}% after, which is respectable, and no margin gain from AI. If outcome-priced AI work reaches a third of revenue at the margins management quotes, our numbers are too low; if another top client insources, they are too high.` },
  ],
};

module.exports = { industry, aiq };

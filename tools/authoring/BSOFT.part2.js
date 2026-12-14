// BSOFT report, part 2: what the company does (verticals, services, delivery), history, the mid-cap IT industry and peers.
// Verticals, clients and deals, AI, people and margins are in part2b (re-exported here).
const X = require('./BSOFT.ctx');
const { n0, n1, pc1, rup, Q1, FY26, FY24, FY23, PG, P, shortName, mcap, price, MIDP, SN, qq } = X;
const vk = ['mfg', 'bfsi', 'eu', 'lss'], q1 = qq('Q1FY27'), q125 = qq('Q1FY25');
const what = { mfg: 'Discrete and process manufacturers, auto and industrial-equipment makers: ERP (Oracle JD Edwards, SAP, Infor), supply-chain and plant systems, application support', bfsi: 'US payments and cards firms, asset managers, property & casualty insurers: core-system modernisation, data, claims and underwriting AI', eu: 'Oil & gas and utility companies: ERP, asset-management and field systems, digital oilfield work', lss: 'Pharma and medical-device makers plus services firms: regulatory and pharmacovigilance systems, ERP, data' };
const peerRows = MIDP.map(s => { const g = PG[s], p = P[s]; return [s === 'BSOFT' ? '**Birlasoft**' : shortName(s), n0(g.salesFy26), pc1(g.fy26), pc1(g.cagr3), pc1(g.q1yoy), `${g.opm}%`, n0(s === 'BSOFT' ? mcap : p.mcapCr), n1(p.pe), n1(p.evEbitda)]; });

const business = {
  id: 'business', nav: 'What it does', kicker: 'Business', title: 'What Birlasoft does: runs and modernises business software for US manufacturers, financial firms, pharma and energy companies',
  blocks: [
    { p: `Birlasoft is a mid-sized Indian IT-services firm owned 40% by the CKA Birla group. It earns money in three service lines: **Digital & Data** (${q1.ddPct}% of Q1FY27 revenue: application development and support, cloud, data and AI), **ERP** (${q1.erpPct}%: implementing and running Oracle, including the JD Edwards practice it inherited from KPIT, SAP, Infor and Microsoft Dynamics systems) and **Infrastructure** (${q1.infraPct}%: cloud and data-centre operations). It sells them to four industries (below). 82.9% of revenue comes from the Americas, ${q1.onsitePct}% of effort is onsite and ${q1.tmPct}% is billed on time-and-material. The business is concentrated: 36 accounts make up ~80% of revenue and the top five ${q1.top5Pct}% (Q1FY27).` },
    { exhibit: { type: 'table', title: 'Four verticals (share of revenue; US$ m a quarter)', head: ['Vertical', 'What is in it', 'Q1FY25 share', 'Q1FY27 share', 'Q1FY25 US$ m', 'Q1FY27 US$ m', 'Two-year change'], wide: [1], rows: vk.map(k => [SN[k], what[k], `${q125[k + 'Pct']}%`, `${q1[k + 'Pct']}%`, n1(q125[k + 'UsdM']), n1(q1[k + 'UsdM']), pc1((q1[k + 'UsdM'] / q125[k + 'UsdM'] - 1) * 100)]), source: 'Company investor updates (share x US$ revenue); GAM Research' } },
    { pair: [
      { type: 'column', title: 'Service lines: ERP down from 34.9% to 31.7% of revenue in two years', unit: 'Share of revenue (%)', x: X.SQ.map(q => q.q), series: [{ name: 'Digital & Data', values: X.SQ.map(q => q.ddPct), fmt: 'pct' }, { name: 'ERP', values: X.SQ.map(q => q.erpPct), fmt: 'pct' }, { name: 'Infrastructure', values: X.SQ.map(q => q.infraPct), fmt: 'pct' }], labels: 'none', stacked: true, source: 'Company investor updates' },
      { type: 'line', title: 'Onsite share falling (49.7% to 40.0%); time-and-material up after a Q2FY26 reclassification', unit: '% of revenue', x: X.SQ.map(q => q.q), series: [{ name: 'Onsite', values: X.SQ.map(q => q.onsitePct), fmt: 'pct' }, { name: 'Time & material', values: X.SQ.map(q => q.tmPct), fmt: 'pct' }], labels: 'last', min: 30, max: 55, source: 'Company investor updates' },
    ] },
    { callout: '**Why this matters for the valuation:** Birlasoft is a mid-sized generalist with a strong ERP heritage at a time when ERP run work is being automated and repriced. Its clients are loyal (DSO 55 days, cash conversion above 100%), but it has not shown it can win enough new work to grow. The stock will re-rate on proof of growth, not on margins alone.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'History: born from the 2019 KPIT split, peaked in FY24, and has been resetting since',
  blocks: [
    { exhibit: { type: 'table', title: 'Key dates', head: ['When', 'What happened', 'Why it matters'], wide: [1, 2], rows: [
      ['Jan-2019', 'KPIT Technologies\' IT-services business merges with Birlasoft (India), a CK Birla group company; KPIT\'s engineering arm is demerged as KPIT Technologies; the listed company is renamed Birlasoft', 'Clean history only from FY19; Screener\'s FY15-18 lines are the old KPIT'],
      ['FY19-FY22', 'Revenue ₹2,551 cr → ₹4,130 cr; EBITDA margin 12% → 15.5% as overlaps are cut', 'Share price ₹58 (Mar-2020 low) to a ₹577 weekly high (Jan-2022)'],
      ['Aug-2022', 'Buyback of 7.8 m shares at ₹500 (₹470 cr incl. tax)', 'The only buyback; today\'s price is 46% below it'],
      ['Dec-2022', 'Angan Guha becomes CEO & MD, succeeding Dharmender Kapoor', 'Re-appointed from Dec-2025; owns the current reset'],
      ['Feb-2023 (Q3FY23)', `US client Invacare files for bankruptcy; ₹${n0(FY23.invacareProvisionCr)} cr provision; FY23 EPS ₹${FY23.epsBasic}`, 'FY23 is a one-off low, not a trough (house test)'],
      ['FY24', `Peak year: US$${FY24.usdRevM} m (+9.5% ex Invacare), EBITDA 15.8%, EPS ₹${FY24.epsBasic}`, 'Stock peaks at a ₹846 weekly high (Feb-2024), forward P/E above 40x'],
      ['FY25', 'Revenue flat in CC (−0.1%); margin falls to 13.0% on investments, furloughs and low-margin infra deals', 'De-rating begins'],
      ['Aug-2025', 'CFO Kamini Shah leaves; Chandrasekar Thyagarajan CFO', 'Cost and cash discipline tighten'],
      ['FY26', `Revenue −6.5% CC (US$${FY26.usdRevM} m), margin 16.3%; COO and Americas head replaced; FY26 tax and Labour Codes one-offs`, '"Bottom of the pit" (May-2026 call)'],
      ['Jul-2026 (Q1FY27)', 'Back to sequential CC growth (+0.3%) after Q4FY26\'s −3.7%; EBITDA 16.1%; brokers cut targets to ₹247-350', 'Street mostly Hold'],
      ['30-Sep-2026', `Close ₹${n0(price)}`, `~68% below the Feb-2024 peak; ~${Math.round(price / X.epsSep28)}x our Sep-28E EPS`],
    ].map(r => r.map(rup)), source: 'Company investor updates (Q4FY22-Q1FY27), AR FY26, earnings calls; Screener.in weekly prices' } },
    { callout: '**What the history says:** the FY24 multiple (30-45x forward) priced Birlasoft as a growth mid-cap. Two years of shrinking revenue have taken it to ~11x. The question for the valuation is how much of that fall is the sector (all IT has de-rated) and how much is Birlasoft.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry & peers', kicker: 'Industry', title: 'Industry: Indian mid-cap IT kept growing in FY26; Birlasoft and Cyient were the only ones to shrink',
  blocks: [
    { p: `Birlasoft competes with Indian mid-tier IT firms (Coforge, Persistent, Mphasis, Zensar, Hexaware, Sonata, Mastek) and with the large firms, which have started bidding for mid-sized deals (Q4FY26 call). The mid-tier has been taking share from the large firms: Coforge grew ${pc1(PG.COFORGE.fy26)} and Persistent ${pc1(PG.PERSISTENT.fy26)} in FY26 in rupees. Birlasoft's three-year growth (${pc1(PG.BSOFT.cagr3)} a year, FY23-26) is the lowest of the group; its Q1FY27 EBITDA margin (${PG.BSOFT.opm}%) is in line, and its trailing P/E (${n1(P.BSOFT.pe)}x) is the second-lowest after Zensar's (${n1(P.ZENSARTECH.pe)}x). Its +${n1(PG.BSOFT.q1yoy)}% rupee growth in Q1FY27 is all currency: in constant currency revenue fell ${Math.abs(Q1.ccYoyPct)}%. Birlasoft is not in our nine-name IT set (PLAYBOOK 7c), so its sector factor is the full set's median; the four mid-cap names in the set are a sensitivity.` },
    { exhibit: { type: 'table', title: 'Mid-sized Indian IT firms at the 30-Sep-2026 close', head: ['Company', 'FY26 revenue (₹ cr)', 'FY26 growth', 'FY23-26 a year', 'Q1FY27 YoY', 'Q1FY27 EBITDA margin', 'Market value (₹ cr)', 'P/E (x)', 'EV/EBITDA (x)'], rows: peerRows, source: `Screener.in (rupee basis; growth includes acquisitions); trailing multiples at the NSE close on 30-Sep-2026 (asof-peers). Birlasoft market value on ${X.SHARES_ASOF} cr shares at ₹${n0(price)}.` } },
    { h: 'Themes that matter for Birlasoft' },
    { bullets: [
      '**AI pricing:** clients now ask for AI productivity up front on renewals and new deals; management says this "temporary disconnect" between bookings and revenue should ease over 3-4 quarters (Q1FY27 call). It is the main reason TCV of US$169-208 m a quarter has not produced growth.',
      '**ERP shift to SaaS:** on-premise ERP support (JD Edwards, older Oracle and SAP) is shrinking as clients move to cloud suites and automate run work. ERP was 35.5% of revenue in Q2FY25 and is 31.7% now; management calls the practice "very challenged".',
      '**US manufacturing:** manufacturing clients have cut discretionary IT spending; management calls the weakness partly "cyclic" and partly "structural" (Q1FY27 call).',
      '**Mid-sized deals:** large Indian firms now bid for mid-sized deals, so mid-tier firms face harder price competition (Q4FY26 call).',
      '**Rupee:** the rupee fell from ~85 to ~95 per US$ in FY26-Q1FY27, lifting margins (~170bp in Q4FY26 alone) and causing hedge losses in other income.',
    ].map(rup) },
  ],
};

module.exports = { business, history, industry, ...require('./BSOFT.part2b') };

// ECLERX report, part 2: what the company does (verticals, clients, delivery, how it is paid) and history & corporate actions.
// As of 30-Sep-2026. Shared inputs in ECLERX.ctx.js.
const X = require('./ECLERX.ctx');
const { C, SG, n0, n1, PR, Q1, Y26 } = X;
const SQ = SG.quarterly, q1 = SQ.at(-1), q0 = SQ[0], V = PR.verticalsQ1Fy27, CC = PR.concentrationQ1Fy27, BL = PR.billingQ1Fy27;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A Mumbai knowledge-process outsourcer: it runs data-heavy back-office work for global banks, telecom operators and brands',
  blocks: [
    { p: `eClerx (founded in 2000 by PD Mundhra and Anjan Malik, who still own ${n1(54.53)}% between them) takes over complex, rules-heavy operational work from large Western companies and runs it from India and a few lower-cost centres abroad. It is not a call centre and not a software company: its people reconcile trades and fix reference data for investment banks, keep order and network records straight for cable and telecom operators, and build product catalogues, content and marketing analytics for retail, luxury and technology brands. In FY26 it earned ₹${n0(Y26.operatingRevenueCr)} cr (US$${Y26.usdRevenueM} m) with ${n0(PR.employees.mar26)} people; ${PR.currencyQ1Fy27.usd}% of revenue is billed in US$ and ${PR.geographyQ1Fy27.northAmerica}% comes from North America.` },
    { exhibit: { type: 'table', title: 'The five industry verticals (Q1FY27)', head: ['Vertical', 'Share of revenue', 'US$ m (Q1FY27)', 'QoQ', 'What eClerx does there'], wide: [4], rows: [
      ['Financial Markets (BFSI)', `${V.BFSI}%`, n1(q1.bfsiUsdM), `${Q1.verticalQoQPct.BFSI}%`, 'Trade processing, reconciliations, reference and market data, regulatory reporting, KYC and financial-crime operations for investment banks and asset managers'],
      ['Communications, Media & Telecom', `${V.CMT}%`, n1(q1.cmtUsdM), `+${Q1.verticalQoQPct.CMT}%`, 'Order management, network and customer operations for cable and telecom operators'],
      ['Hi-Tech and Manufacturing & Distribution', `${V.HiTechMD}%`, n1(q1.htUsdM), `+${Q1.verticalQoQPct.HiTechMD}%`, 'Analytics, digital and AI data work for technology companies; supply-chain and commerce work for manufacturers'],
      ['Fashion, Luxury & Retail', `${V.FashionLuxuryRetail}%`, n1(q1.flrUsdM), `${Q1.verticalQoQPct.FashionLuxuryRetail}%`, 'Product content, catalogue and e-commerce operations, creative production, marketing analytics'],
      ['Emerging industries', `${V.Emerging}%`, n1(q1.emUsdM), `+${Q1.verticalQoQPct.Emerging}%`, 'Newer clients and services, led by finance-and-accounting work and its "financial workbench" platform'],
    ], source: 'Q1FY27 presentation (shares); Emkay 7-Aug-2026 (QoQ growth in US$); US$ = share × US$ revenue, our arithmetic.' } },
    { pair: [
      { type: 'hbar', title: `BFSI is still the largest vertical, but down from ${q0.bfsiPct}% to ${q1.bfsiPct}% in two years`, unit: '% of Q1FY27 revenue', x: ['BFSI', 'CMT', 'Hi-Tech & M&D', 'Fashion, Luxury & Retail', 'Emerging'], series: [{ name: 'Share of revenue', values: [V.BFSI, V.CMT, V.HiTechMD, V.FashionLuxuryRetail, V.Emerging], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation' },
      { type: 'line', title: `Client concentration is easing: top 10 from ${q0.top10Pct}% to ${q1.top10Pct}%`, unit: '% of revenue', x: SQ.map(r => r.q), series: [{ name: 'Top 10 clients', values: SQ.map(r => r.top10Pct), fmt: 'pct' }, { name: 'Top 5 clients', values: SQ.map(r => r.top5Pct), fmt: 'pct' }], labels: 'last', min: 30, max: 70, source: 'Q1FY27 presentation; Emkay 7-Aug-2026 KPI table' },
    ] },
    { p: `**How it is paid.** Most work is priced per person (full-time equivalent) or per project; ${BL.bpaasPct}% is "BPaaS" or managed services, priced on the output. ${BL.onshorePct}% of revenue is earned by staff on client sites; the rest is delivered offshore from ${n0(BL.seatsIndia)} Indian seats and newer centres in Cairo, Lima and Manila. **Clients:** the top five are ${CC.top5}% of revenue and the top ten ${CC.top10}%; ${CC.clientsAbove10mTtm} clients pay more than US$10 m a year and ${CC.clientsAbove3mTtm} more than US$3 m. At the Investor Day management said ~85% of revenue is repeat business won through references, and that its investment-bank relationships average more than 15 years (as reported by Prabhudas Lilladher, 3-Sep-2026). **Automation and analytics** (tools and analytics sold as services) brought in US$${Q1.aaRevenueUsdM} m in Q1FY27 (+${Q1.aaYoYPct}% YoY), about a fifth of revenue.` },
    { callout: `**In one line:** eClerx is paid to run fiddly, high-accuracy processes for a few dozen very large clients, and earns a ~25% operating margin because the work needs domain knowledge and is risky to move. The same work (structured, repetitive, rules-based) is what AI tools are best at, which is why the market now values it like an outsourcer under threat rather than a compounder (chapter "AI and the seat").` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History and corporate actions: a 2026 buyback and bonus, and a share price that halved in six weeks',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Effect on the numbers'], wide: [1, 2], rows: [
      ...C.history.map(([w, t]) => [w, t, ({
        '2000': 'Founder-controlled ever since; the two founders hold equal stakes.',
        'Oct-2025 to Jan-2026': 'Share count down 1.3%; ₹300 cr of treasury out; FY26 investment income fell to ₹47 cr from ₹55 cr partly because of it.',
        'Mar-2026': 'Share count doubled; per-share history restated (all EPS and prices in this report are post-bonus).',
        'Feb-Mar 2026': 'Forward P/E from ~24x to ~15x; the base of our regime-break discussion.',
        '2-Sep-2026': 'No change to guidance; sets the frame for growth over margin.',
      })[w] || '–']),
    ], source: 'AR FY26 (published 17-Aug-2026); Investor Day presentation (1-Sep-2026); Q4FY26 call; Screener.in prices. Earlier acquisitions (CLX Europe, TwoFour, Eclipse Global / Personiv and a customer-operations business) survive as ₹449 cr of goodwill; their dates were not compiled from dated filings (data gaps).' } },
    { p: `**Why the share count matters.** Screener's EPS history is restated for the March-2026 bonus, and buybacks over the years have taken the (bonus-adjusted) share count from ${X.n2(X.A.shares[X.ai('FY21')])} cr in FY21 to ${X.n2(X.A.shares[X.b])} cr in FY26. Our market value uses the ${X.n2(X.SHARES_ASOF)} cr shares in issue at Mar-26 (Emkay and Prabhudas Lilladher both use 94.1 mn). The employee welfare trust holds shares bought in the market for option exercises; the accounts treat them as treasury shares (92.03 mn net at Mar-26).` },
  ],
};

module.exports = { business, history };

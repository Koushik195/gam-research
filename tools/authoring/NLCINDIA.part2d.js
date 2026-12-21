// NLC India report, part 2d: the group (NTPL, NUPPL, NIRL and the small entities) and what flows to minorities.
// NIRL is valued separately in the SOTP (part4); here we describe it and our build. As of 30-Sep-2026.
const X = require('./NLCINDIA.ctx');
const { n0, n1, rup, grp, NIRLF, NR, ASJ, TX, L26, Q1, CAP, S0, SH } = X;
const NT = grp(/^NTPL/), NU = grp(/^NUPPL/), NI = grp(/^NIRL/), RB = ASJ.reBuild, MI = ASJ.taxBuild.mi;

const group = {
  id: 'group', nav: 'The group', kicker: 'Group', title: 'The group: two coal-fired joint ventures with state generators, and a renewables subsidiary being readied for a listing',
  blocks: [
    { p: `**NTPL (NLC Tamil Nadu Power, ${NT.stake}%; Tamil Nadu's generation company TNPGCL 11%).** A 1,000 MW (2 x 500 MW) coal plant at Tuticorin, burning Talabira coal and selling under CERC tariffs, mostly to Tamil Nadu. It is a mature, depreciated plant: revenue ₹${n0(NT.fy26.revenue)} cr in FY26 (₹${n0(NT.fy25.revenue)} cr), profit before tax ₹${n0(NT.fy26.pbt)} cr (₹${n0(NT.fy25.pbt)} cr). Its FY26 profit after tax of ₹${n0(NT.fy26.pat)} cr was above its pre-tax profit because of a ₹493.93 cr tax credit. Book ₹${n0(NT.fy26.equity)} cr.` },
    { p: `**NUPPL (Neyveli Uttar Pradesh Power, ${NU.stake}%; UPRVUNL 49%).** The 1,980 MW (3 x 660 MW) Ghatampur plant near Kanpur, fed by the Pachwara South coal mine. Units entered commercial operation on 12-Dec-2024, 9-Dec-2025 and 13-Jun-2026. It is the group's biggest asset (total assets ₹${n0(NU.fy26.totalAssets)} cr at Mar-2026, book ₹${n0(NU.fy26.equity)} cr) and its biggest open question: the approved cost is ₹21,781 cr, a revision to ₹23,267 cr awaits approval, CERC has not set the final tariff, and its interim order allows 85% of the claimed fixed charge against the 90% billed (a ₹${n0(Q1.nupplAfcCut)} cr cut in Q1FY27, which turned NUPPL loss-making for the quarter). FY26 revenue ₹${n0(NU.fy26.revenue)} cr, profit ₹${n0(NU.fy26.pat)} cr, with one to two units running.` },
    { p: `**NIRL (NLC India Renewables, 100%).** All the renewables: 1,430 MW of solar and wind transferred from 1-Jan-2026 under the business transfer agreement, the 300 MW Barsingsar and 50 MW Neyveli solar plants later. It also holds the renewable joint ventures: NRPL (74%, with Rajasthan's RVUNL; 810 MW under construction), NNRL (74%, with NCRTC) and an Assam venture (51%, with APDCL). At Mar-2026 its book was ₹${n0(NI.fy26.equity)} cr and its liabilities ₹${n0(NI.fy26.liabilities)} cr, including the ₹1,079.59 cr deferred-tax liability moved across with the assets. The Cabinet (29-Jul-2025) allowed NLC to put up to ₹7,000 cr of equity into it; ~₹3,120 cr is in. The FY26 annual report says NLC is monetising its renewables through an IPO of NIRL and has appointed the book-running lead managers; Axis reports government approval for a fresh issue plus a sale of up to 25% of NLC's stake. No date or price had been announced by 30-Sep-2026.` },
    { exhibit: { type: 'table', title: 'Group companies, FY26 (₹ crore)', head: ['Company', 'NLC stake', 'Partner', 'Business', 'Revenue', 'PAT', 'Book'], wide: [3], rows: [
      ['NTPL', `${NT.stake}%`, NT.partner, NT.business, n0(NT.fy26.revenue), n0(NT.fy26.pat), n0(NT.fy26.equity)],
      ['NUPPL', `${NU.stake}%`, NU.partner, '1,980 MW coal plant, Ghatampur (UP)', n0(NU.fy26.revenue), n0(NU.fy26.pat), n0(NU.fy26.equity)],
      ['NIRL', '100%', '–', `Renewables (${n0(CAP.reMw.Mar26ar)} MW); three JVs`, `${n0(NI.fy26.income)} (Jan-Mar)`, `${n1(NI.fy26.pat)} (Jan-Mar)`, n0(NI.fy26.equity)],
      ['NIGEL', '100%', '–', 'Diversification projects (incorporated Oct-2023)', '–', n1(grp(/^NIGEL/).fy26.pat), n0(grp(/^NIGEL/).fy26.equity)],
      ['CLUVPL', '50%', 'Coal India 50%', 'Joint venture for power projects', '–', '–', '–'],
      ['MNH Shakti', '15%', 'Associate', 'Coal-block joint venture', '–', '–', '–'],
    ].map(r => r.map(rup)), source: X.C.groupSrc } },
    { exhibit: { type: 'table', title: 'Profit to minority partners: our build (₹ crore)', head: ['', 'FY26 (reported)', 'FY27E', 'FY28E', 'FY29E', 'Basis'], wide: [5], rows: [
      ['UPRVUNL (49% of NUPPL)', '–', ...MI.nuppl.map(n0), 'NUPPL profit of ~₹430 / 700 / 745 cr: ₹5,995 cr of book at a 15.5% regulated return on ~80% realisation while the final tariff and cost are open'],
      ['TNPGCL (11% of NTPL)', '–', ...MI.ntpl.map(n0), 'NTPL PBT ~₹700 cr taxed at 25.17% (FY26 profit was inflated by a tax credit)'],
      ['Renewable JV partners', '–', ...MI.others.map(n0), 'Partners in NIRL\'s joint ventures (26% of NRPL and NNRL, 49% of NIRL Assam) from FY28'],
      ['Total', n0(L26.nci), ...TX.map(t => n0(t.mi)), `Reported FY26 ₹${n0(L26.nci)} cr; Q1FY27 ₹${n0(Q1.nci)} cr (Ghatampur's tariff cut)`],
    ].map(r => r.map(rup)), source: 'AR FY26 (FY26 minorities); Q1FY27 results; GAM Research (NLCINDIA.build.js)' } },
    { callout: `**How we value NIRL:** separately, at ${S0.em}x EV/EBITDA on Sep-28E (the street's method for renewables; Axis used 6.5x in May-2026). We take ${n0(RB.mwEnd[0])} / ${n0(RB.mwEnd[1])} / ${n0(RB.mwEnd[2])} MW at Mar-27/28/29, EBITDA of ₹${RB.ebitdaPerMw} cr per average MW (₹${n0(NR.ebitda)} cr on Sep-28E's ${n0(NR.avgMw)} MW) and net debt of ~₹${n0(NR.netDebt)} cr at Sep-27E (NIRL's own debt and cash are not published: we take its liabilities less the deferred-tax liability and add capex less equity injected). That gives ₹${n0(S0.nirl * SH)} cr, or ₹${n1(S0.nirl)} a share, ${Math.round(S0.nirl / S0.total * 100)}% of our target.` },
  ],
};

module.exports = { group };

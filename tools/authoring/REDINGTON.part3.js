// Redington report, part 3: markets and business groups (with margins and vendor mix), Arena (Turkey), and the moat scorecard.
const X = require('./REDINGTON.ctx');
const { C, D, n0, n1, n2, sa, sq, Q1, AR, rs } = X;
const pctOf = (a, c) => n2(a / c * 100) + '%';
const y = (a, c) => `${a >= c ? '+' : '−'}${Math.abs(Math.round((a / c - 1) * 100))}%`;
const [f25, f26, q1a, q1] = [sa('FY25'), sa('FY26'), sq('Q1FY26'), sq('Q1FY27')];

const markets = {
  id: 'markets', nav: 'Markets & business groups', kicker: 'Where growth comes from', title: `India carries the group: SISA was ${Math.round(f26.sisaRev / f26.revenue * 100)}% of FY26 revenue and ${Math.round(q1.sisaRev / q1.revenue * 100)}% in Q1FY27, and earns a higher EBITDA margin than the Middle East`,
  blocks: [
    { exhibit: { type: 'table', title: 'By market (₹ crore, company basis; PAT before exceptional items)', head: ['', 'FY25', 'FY26', 'y/y', 'Q1FY26', 'Q1FY27', 'y/y'], rows: [
      ['SISA revenue', n0(f25.sisaRev), n0(f26.sisaRev), y(f26.sisaRev, f25.sisaRev), n0(q1a.sisaRev), n0(q1.sisaRev), y(q1.sisaRev, q1a.sisaRev)],
      ['SISA EBITDA (margin)', `${n0(f25.sisaEbitda)} (${pctOf(f25.sisaEbitda, f25.sisaRev)})`, `${n0(f26.sisaEbitda)} (${pctOf(f26.sisaEbitda, f26.sisaRev)})`, y(f26.sisaEbitda, f25.sisaEbitda), `${n0(q1a.sisaEbitda)} (${pctOf(q1a.sisaEbitda, q1a.sisaRev)})`, `${n0(q1.sisaEbitda)} (${pctOf(q1.sisaEbitda, q1.sisaRev)})`, y(q1.sisaEbitda, q1a.sisaEbitda)],
      ['ROW excl. Arena revenue', n0(f25.rowExArenaRev), n0(f26.rowExArenaRev), y(f26.rowExArenaRev, f25.rowExArenaRev), n0(q1a.rowExArenaRev), n0(q1.rowExArenaRev), y(q1.rowExArenaRev, q1a.rowExArenaRev)],
      ['ROW excl. Arena EBITDA (margin)', `${n0(f25.rowExArenaEbitda)} (${pctOf(f25.rowExArenaEbitda, f25.rowExArenaRev)})`, `${n0(f26.rowExArenaEbitda)} (${pctOf(f26.rowExArenaEbitda, f26.rowExArenaRev)})`, y(f26.rowExArenaEbitda, f25.rowExArenaEbitda), `${n0(q1a.rowExArenaEbitda)} (${pctOf(q1a.rowExArenaEbitda, q1a.rowExArenaRev)})`, `${n0(q1.rowExArenaEbitda)} (${pctOf(q1.rowExArenaEbitda, q1.rowExArenaRev)})`, y(q1.rowExArenaEbitda, q1a.rowExArenaEbitda)],
      ['Arena revenue (derived)', n0(f25.arenaRev), n0(f26.arenaRev), y(f26.arenaRev, f25.arenaRev), n0(q1a.arenaRev), n0(q1.arenaRev), y(q1.arenaRev, q1a.arenaRev)],
      { hl: true, cells: ['**Group revenue / EBITDA / PAT**', `**${n0(f25.revenue)} / ${n0(f25.ebitda)} / ${n0(f25.pat)}**`, `**${n0(f26.revenue)} / ${n0(f26.ebitda)} / ${n0(f26.pat)}**`, y(f26.pat, f25.pat), `**${n0(q1a.revenue)} / ${n0(q1a.ebitda)} / ${n0(q1a.pat)}**`, `**${n0(q1.revenue)} / ${n0(q1.ebitda)} / ${n0(q1.pat)}**`, y(q1.pat, q1a.pat)] },
    ], source: 'Q4FY26 presentation (slides 21-23) and Q1FY27 presentation (slides 9-12); Arena = global less SISA less ROW excluding Arena (our calculation)' } },
    { exhibit: { type: 'table', title: 'By business group (revenue, ₹ crore)', head: ['', 'FY25', 'FY26', 'y/y', 'Q1FY26', 'Q1FY27', 'y/y', 'What it sells'], wide: [7], rows: [
      ['MSG (mobility)', ...['msg'].flatMap(k => [n0(f25[k]), n0(f26[k]), y(f26[k], f25[k]), n0(q1a[k]), n0(q1[k]), y(q1[k], q1a[k])]), 'Smartphones (Apple, Samsung, Google and others)'],
      ['ESG (end-point)', ...['esg'].flatMap(k => [n0(f25[k]), n0(f26[k]), y(f26[k], f25[k]), n0(q1a[k]), n0(q1[k]), y(q1[k], q1a[k])]), 'PCs, printers and supplies'],
      ['TSG (technology solutions)', ...['tsg'].flatMap(k => [n0(f25[k]), n0(f26[k]), y(f26[k], f25[k]), n0(q1a[k]), n0(q1[k]), y(q1[k], q1a[k])]), 'Servers, storage, networking, data-centre power'],
      ['SSG (software solutions)', ...['ssg'].flatMap(k => [n0(f25[k]), n0(f26[k]), y(f26[k], f25[k]), n0(q1a[k]), n0(q1[k]), y(q1[k], q1a[k])]), 'Cloud, licences, subscriptions, security, services'],
    ], source: 'Q4FY26 presentation slide 27; Q1FY27 presentation slide 16 (logistics, solar and other services not shown; amounts may not add due to eliminations)' } },
    { exhibit: { type: 'table', title: 'Top vendors (% of revenue)', head: ['Vendor', 'Q1FY26', 'Q1FY27'], rows: Object.entries(Q1.vendors).map(([k, v]) => [k, v[0] + '%', v[1] + '%']), source: 'Q1FY27 presentation slide 15; FY26: Apple 31% (FY25 30%)' } },
    { callout: `**So what:** India (SISA) grew revenue ${y(q1.sisaRev, q1a.sisaRev)} in Q1FY27 but its EBITDA margin fell to ${pctOf(q1.sisaEbitda, q1.sisaRev)} from ${pctOf(q1a.sisaEbitda, q1a.sisaRev)} as large deals and phones (low-margin) grew fastest; it still earns more per rupee than the Middle East and Africa (Q1FY27 ROW excluding Arena 2.08%, up from 1.46% on lower provisions and freight), which grows more slowly and is exposed to the West Asia crisis. Apple alone is ~31% of revenue. The mix is moving towards SSG and TSG, which is the one route to a structurally higher margin.` },
  ],
};

const arena = {
  id: 'arena', nav: 'Arena (Turkey)', kicker: 'The problem child', title: `Arena: revenue halved, losses continue; outside holders take 50.6% of them`,
  blocks: [
    { p: rs(`Redington Gulf owns 49.4% of Arena Bilgisayar (Turkey) and consolidates it. Arena's own accounts: revenue ₹${n0(AR.revenueFY26)} cr in FY26 (₹${n0(AR.revenueFY25)} cr in FY25), a loss of ₹${n0(-AR.lossFY26)} cr (FY25 profit ₹${n0(AR.profitFY25)} cr including the Paynet sale gain) and equity attributable to its shareholders down to ₹${n0(AR.equityMar26)} cr (₹${n0(AR.equityMar25)} cr). In Q1FY27 it lost ₹${-AR.q1Loss} cr, Redington's share ₹${-AR.q1RedingtonShare} cr. ${C.guidance.arena} Debt has fallen to ~US$${AR.debtUsdMNow} mn from US$${AR.debtUsdMBefore} mn, and interest including factoring to ₹${AR.interestQ1} cr from ₹${AR.interestQ1FY26} cr a quarter.`) },
    { bullets: [
      `**What went wrong:** Turkish inflation of 35-40% and Lira interest rates made the local-currency business unprofitable; Arena exited mobility and sold Paynet (FY25), and the remaining IT business faces 'hypercompetitive' gross-margin compression (Q1FY27 call).`,
      `**Accounting:** Ind AS 29 hyperinflation adjustments apply to the Lira subsidiaries; the FY26 trade-name impairment (₹152.3 cr; ₹75.2 cr after minorities) was booked as an exceptional item (AR FY26 notes 35 and 46).`,
      `**In our numbers:** we assume Arena's revenue falls ~40% in FY27E and its losses shrink; the outside holders' share of those losses is netted in our tax-plus-minorities line (${X.AS.taxRate.join(' / ')}% of PBT).`,
    ] },
    { callout: `**Our view:** Arena is now ~3% of revenue (Q1FY27), and Redington's share of its Q1 loss (₹${-AR.q1RedingtonShare} cr) was ~${Math.round(-AR.q1RedingtonShare / Q1.pat * 100)}% of attributable profit. A sale or closure would remove a recurring loss (good for EPS) but could bring another write-down. We do not assume either.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat: scale, credit and reach are real; pricing power is absent and Apple is a third of revenue',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'Verdict'], wide: [1], rows: D.moat.map(r => [r.source, rs(r.evidence), `**${r.verdict}**`]), source: 'AR FY26; company presentations and calls; MNCL; GAM Research' } },
    { callout: '**Verdict: a narrow moat based on execution, not pricing.** Redington\'s advantage is that it can finance and serve tens of thousands of resellers across difficult markets better than anyone else in its regions. That is worth a steady ~18-22% ROCE, but it does not stop a brand from cutting its margin, adding a rival distributor or going direct. Competitive position: AMBER.' },
  ],
};

module.exports = { markets, arena, moat };

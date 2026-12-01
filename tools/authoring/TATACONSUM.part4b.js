// Tata Consumer report, part 4b: management & governance, our forecasts vs the street (with the other-income build).
const X = require('./TATACONSUM.ctx2');
const { C, F, AS, n0, n1, SEGS, SNAME, oiTreas, openCash, oi26, treas26, yieldGross26, yieldNet26, ttmOi, netCash26, TR, CONS, bob, idir, sys, YRS, TAXB, JV, NCI, taxLine, epsBase } = X;
const MG = C.management;

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management & governance: a professional team that has delivered growth since 2020; the Tata parent is a strength, the acquisition record and pay are watch-points',
  blocks: [
    { p: `${MG.ceo}. ${MG.coo}. ${MG.cfo}. The chair is ${MG.chair}. ${MG.board}. The auditor is ${MG.auditor}. Since 2020 the team has run a clear strategy (strengthen the core, build the growth businesses, digital and innovation, a "future-ready" organisation), integrated Tata Chemicals' consumer business, simplified the group (Tata Coffee scheme, US and UK legal-entity clean-up), made two acquisitions and raised ₹3,000 cr of equity to pay for them. Disclosure is good: quarterly decks with business-line growth, segment results, transcripts and, since Q4FY26, adjusted EPS; it has stopped quoting Nielsen shares, saying quick commerce and one big retailer are not measured.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'Evidence'], wide: [2], rows: [
      ['Control and board', 'GREEN', 'Tata Sons 28.7% (group 33.8%); Tata Sons chairman as chair; independent directors include Bharat Puri, Shikha Sharma, Dr K.P. Krishnan and David Crean'],
      ['Related parties', 'GREEN', `${MG.relatedParty}: small and at arm's length`],
      ['Capital allocation', 'AMBER', 'Capital Foods and Organic India bought at ~5.5x sales and still earning far below their cost; rights issue at a discount to fund them; earn-out gains show the targets were missed'],
      ['Disclosure', 'GREEN', 'Business-line growth, segment results, adjusted EPS, transcripts every quarter; Nielsen shares no longer disclosed'],
      ['Accounts and audit', 'GREEN', 'Deloitte Haskins & Sells LLP; exceptional items and acquisition accounting disclosed in detail'],
      ['Management stability', 'GREEN', 'MD & CEO in place since Apr-2020; Group CFO since Dec-2023'],
      ['Pay', 'AMBER', MG.payRatio],
    ], source: 'AR FY26 (leadership, Board\'s report and remuneration annexure, notes 14, 35, 39); Q4FY26 and Q1FY27 decks' } },
    { callout: '**Overall: GREEN-AMBER.** Tata Consumer is well governed: a strong, non-interfering parent, clean disclosure and no related-party leakage. The open question is capital allocation. Paying ~₹7,200 cr for two businesses with ~₹1,300 cr of sales was a bet on growth that is now being repaid (+35% in Q1FY27), but it has kept return on equity near 7%. We would score it higher once the acquired businesses earn their cost of capital.' },
  ],
};

const SF = [['BOBCAPS (26-Jul-26, reported)', bob], ['ICICI Direct (27-Jul-26, adjusted)', idir]];
const eps = (s, y) => (s?.eps?.[y] != null ? n1(s.eps[y]) : '–');
const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])}: close to BOBCAPS on the same reported basis, ~${Math.abs(Math.round((F.eps[0] / CONS.FY27E - 1) * 100))}% / ${Math.abs(Math.round((F.eps[1] / CONS.FY28E - 1) * 100))}% below a consensus that mixes in adjusted EPS`,
  blocks: [
    { p: `We forecast revenue of ₹{{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr for FY27-29E (+{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}), EBITDA margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (Screener basis, ~0.1pp below the company's, which includes operating other income) and EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}}. EPS growth on FY26's ₹${n1(epsBase[2026])} before exceptional items is ${n1((F.eps[0] / epsBase[2026] - 1) * 100)}% / {{F.epsGrowth.1|pct}} / {{F.epsGrowth.2|pct}}: margin expansion, operating leverage, lower finance cost than FY25 and a smaller Starbucks drag. Our revenue is 1-2% below BOBCAPS (₹${n0(bob.sales.FY27E)} / ${n0(bob.sales.FY28E)} cr) and our EPS within ~5% of it on the same reported basis. ICICI Direct's ₹${idir.eps.FY28E} for FY28E is on adjusted EPS (before ~₹1.4-1.7 a share of brand amortisation); on that basis our FY28E would be ~₹${n1(F.eps[1] + X.AMORT_FWD)}. Bloomberg consensus (₹${CONS.FY27E} / ₹${CONS.FY28E}, Jul-2026) mixes both bases.` },
    { exhibit: { type: 'table', title: 'GAM vs the street (EPS, ₹; estimates standing on 30-Sep-2026)', head: ['', 'FY27E', 'FY28E', 'FY29E'], rows: [
      { hl: true, cells: ['**GAM (reported, before exceptional items)**', '**{{F.eps.0|n1}}**', '**{{F.eps.1|n1}}**', '**{{F.eps.2|n1}}**'] },
      ['GAM on the adjusted basis (+ brand amortisation)', n1(F.eps[0] + X.AMORT_FWD), n1(F.eps[1] + X.AMORT_FWD), n1(F.eps[2] + X.AMORT_FWD)],
      ['Bloomberg consensus (via BOBCAPS, Jul-2026)', n1(CONS.FY27E), n1(CONS.FY28E), '–'],
      ...SF.map(([nm, s]) => [nm, eps(s, 'FY27E'), eps(s, 'FY28E'), eps(s, 'FY29E')]),
      ['Systematix (24-Jul-26; implied by 56x / 48x at ₹1,088)', n1(1088 / 56), n1(1088 / 48), '–'],
    ], source: 'Broker notes as cited in deep.json; GAM' } },
    { exhibit: { type: 'table', title: 'Our main assumptions and why', head: ['Driver', 'FY27E', 'FY28E', 'FY29E', 'Why'], wide: [4], rows: [
      ...SEGS.filter(s => s.key !== 'el').map(s => [`${SNAME[s.key]} growth / EBITDA margin`, ...s.growth.map((g2, i) => `${g2}% / ${s.marginPct[i]}%`), s._why.split('. ')[0] + '.']),
      ['Unallocated corporate cost (₹ cr)', ...AS.unallocated.map(n0), 'FY26 ₹245 cr incl. operating other income shown below'],
      ['Revenue growth (sum of segments)', '{{F.salesGrowth.0|pct}}', '{{F.salesGrowth.1|pct}}', '{{F.salesGrowth.2|pct}}', 'Checked in TATACONSUM.ctx.js'],
      ['EBITDA margin', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}', 'Guidance +50-70bp in FY27'],
      ['Capex (₹ cr)', ...AS.capex.map(n0), 'Asset-light; water/RTD capacity'],
      ['Tax line: 25% tax + JV/associates + minorities', ...taxLine.map(t => n1(t) + '%'), `JV and associates −₹${JV.map(v => -v).join(' / −₹')} cr; minorities ₹${NCI[0]} cr`],
      ['Payout', ...AS.payout.map(t => t + '%'), 'FY24-26: 63-65% of EPS'],
    ], source: 'GAM Research (assumptions.json)' } },
    { exhibit: { type: 'table', title: 'Other income: built from its parts (₹ crore)', head: ['', 'FY26 actual', 'FY27E', 'FY28E', 'FY29E', 'Basis'], wide: [5], rows: [
      ['Opening net cash (company definition less leases)', n0(TR.mar25.netCashAfterLeases), ...openCash.map(n0), `FY27E: Mar-26 company net cash ₹${n0(TR.mar26.netCashCompany)} cr less ₹${n0(TR.mar26.leases)} cr of leases; then the model's year-end net cash`],
      ['Treasury yield on opening net cash', `${n1(yieldNet26)}%`, ...AS.treasuryYield.map(x => x.toFixed(1) + '%'), `Gross treasury earns ~${n1(yieldGross26)}% (FY26 ₹${n1(treas26)} cr on opening ₹${n0(TR.mar25.grossTreasury)} cr); ₹${n0(TR.mar26.cashPool)} cr of cash-pool overdraft costs sit in finance cost, so the yield on net cash looks high`],
      ['Treasury income (deposits, ICDs, liquid funds)', n0(treas26), ...oiTreas.map(n0), 'Yield × opening net cash'],
      ['Dividends on strategic stakes, interest on tax refunds, other non-operating', n0(oi26.dividends + oi26.interestTaxRefund + oi26.otherNonOperating), ...AS.otherIncome.map(n0), 'FY26 ₹11.8 + 11.6 + 23.0 cr; we use ₹40 cr'],
      ['Memo: share of Tata Starbucks and associates (in the tax line)', '(91)', ...JV.map(v => `(${-v})`), 'Equity-accounted; carried in the tax line'],
      { hl: true, cells: ['**Total other income (model)**', `**${n0(oi26.total)}**`, ...F.otherIncome.map(v => `**${n0(v)}**`), `Twelve months to Jun-26: ₹${n0(ttmOi)} cr (Screener, before exceptional items); Q1FY27 ₹72 cr`] },
    ], source: 'AR FY25-26 consolidated notes 7, 8, 13, 15, 22, 26; Screener.in quarterly schedules; GAM (checked in TATACONSUM.ctx.js)' } },
  ],
};

module.exports = { governance, forecasts };

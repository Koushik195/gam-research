// Mindspace REIT part 4: latest quarter & guidance, NDCF walk, earnings quality, ownership, governance, forecasts.
const X = require('./MINDSPACE.ctx');
const { C, D, AS, n0, n1, n2, bridge, FY26B } = X;
const Q = C.q1fy27, FY = C.fy26, PF = C.portfolio, G = C.governance, U = C.unitholders;
const S = { q1: 'Q1FY27 investor presentation (5-Aug-2026)', call: 'Q1FY27 earnings call (6-Aug-2026)', q4: 'Q4FY26 investor presentation (29-Apr-2026)' };
const cr = mn => n0(mn / 10), g = (a, b) => `${a >= b ? '+' : '−'}${Math.abs(Math.round((a / b - 1) * 100))}%`;
const DPU = bridge.map(b => b.dpu);
const BOB = D.street.brokers.find(s => s.broker.startsWith('BOB')), NUV = D.street.brokers.find(s => s.broker === 'Nuvama'), CON = D.street.consensus;

const guidance = {
  id: 'guidance', nav: 'Latest quarter & guidance', kicker: 'Q1FY27', title: 'Q1FY27: revenue +26%, NOI +28%, DPU +15%; management points to 97% occupancy by March 2027',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 against Q1FY26 (₹ crore, company figures)', head: ['', 'Q1FY27', 'Q1FY26', 'Change'], rows: [
      ['Revenue from operations', cr(Q.revenue), cr(Q.revenueQ1FY26), g(Q.revenue, Q.revenueQ1FY26)], ['Net operating income (NOI)', cr(Q.noi), cr(Q.noiQ1FY26), g(Q.noi, Q.noiQ1FY26)],
      ['NOI, like-for-like', '–', '–', `+${Q.noiLflGrowth}%`], { hl: true, cells: ['**Distribution**', `**${cr(Q.distribution)}**`, '–', '–'] },
      ['DPU (₹)', n2(Q.dpu), n2(Q.dpuQ1FY26), g(Q.dpu, Q.dpuQ1FY26)], ['Gross leasing (msf)', n1(Q.grossLeasingMsf), '–', `re-leasing spread ${Q.releaseSpread}%`],
    ], source: `${S.q1} p5, p20-22` } },
    { p: `The quarter had the two Chennai parks for only part of the period and the cost of the cash paid for them in full by June. NOI grew faster than the distribution because interest at the trust (₹${cr(Q.finReit)} cr) rose with the new commercial paper. Mindspace gives no numeric DPU guidance. What management said on the call: occupancy "closer to around 97%" by end-FY27 (CEO); the 14.5 lakh sq ft of vacant Chennai space let by the end of FY27; payout of 96-97% of NDCF (CFO); "some increase in funding costs" possible; and a "considerable saving" from SPVs moving from the 35% to the 28.6% tax bracket, not yet quantified.` },
    { callout: '**Our read:** Q1 DPU of ₹6.67 annualises to ₹26.68; our FY27E of ₹' + n2(DPU[0]) + ' needs the Chennai lease-up and the Madhapur 1A-1B delivery (Q2FY27, 100% pre-let) to add rent in the second half. Achievable, but it leaves little room for higher interest.' },
  ],
};

const walk = [743, -89, 100, 4, -82, -2, -11, -21, -173, -15, -11, 442];
const distributions = {
  id: 'distributions', nav: 'From EBITDA to DPU', kicker: 'Distributions', title: 'From ₹743 cr of EBITDA to ₹442 cr of distribution in Q1FY27: interest and tax take a third',
  blocks: [
    { exhibit: { type: 'waterfall', title: 'Q1FY27: from EBITDA to the distribution (₹ crore)', unit: '₹ crore', x: ['EBITDA (company)', 'Cash tax', 'Working capital & other', 'Other income', 'SPV interest', 'Reserves & Radial adj.', 'Minorities', 'Kept at SPVs', 'Trust interest', 'Trust costs', 'Not distributed', 'Distribution'], series: [{ name: 'Walk', values: walk }], fmt: 'num', totalFmt: 'num', source: `${S.q1} p20-22 (₹ mn ÷ 10, rounded; working capital shown as ₹100 cr against ₹99.6 cr so the walk adds up)` } },
    { p: `Of each ₹100 of EBITDA in Q1FY27, about ₹34 went to interest (SPV and trust), ₹12 to cash tax and ₹59 to unitholders; working-capital items added ₹13. The FY26 walk was similar: EBITDA ₹${cr(FY.ebitda)} cr, cash tax ₹${cr(FY.cashTax)} cr, working capital +₹${cr(FY.wcAdj)} cr, interest ₹${cr(FY.finSpv + FY.finReit)} cr, distribution ₹${cr(FY.distribution)} cr. Our model rebuilds this from the forecast (EBITDA × (1 − cash tax % + working-capital %) − interest − minorities); on FY26 actuals the formula leaves ₹${n0(FY26B.other)} cr (4%) unexplained, mostly the gap between Screener's and the company's EBITDA.` },
    { exhibit: { type: 'column', title: 'Distributions: ₹1,516 cr in FY26', unit: 'Distributions to unitholders (₹ crore)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Distributions', values: [1094, 1133, 1136, 1312, 1516, ...bridge.map(b => Math.round(b.dist))], fmt: 'num' }], labels: 'all', source: 'Distribution history (FY22-FY24 = DPU × 59.30 cr units); Q4FY26 presentation p6; GAM estimates' } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Cash is clean, profit is not the measure: minorities, deferred tax and capital repayment make EPS a poor guide',
  blocks: [
    { exhibit: { type: 'table', title: 'Where reported numbers can mislead', head: ['Item', 'What happens', 'Effect'], rows: [
      ['Profit vs distribution', 'FY26 profit to unitholders ₹652 cr; distribution ₹1,516 cr', 'Half the DPU is repayment of SPV loans (₹11.16 of ₹24.09 in FY26): a return of capital'],
      ['Minorities', 'TSIIC owns 11% of the Madhapur SPVs; 360 ONE affiliates 49% of One Radial from Q1FY27', 'We use Screener\'s profit for EPS (after minorities) and deduct minorities in the NDCF bridge'],
      ['Working-capital items in NDCF', `₹${cr(FY.wcAdj)} cr in FY26 (9% of EBITDA), ₹${cr(Q.wcAdj)} cr in Q1FY27`, 'Real cash, not all recurring: we taper it from 11% to 7% of Screener EBITDA'],
      ['Cash kept back', 'Q-City (Mack Soft) cannot pay dividends because of accumulated losses: ₹6.9 cr of Q1FY27 NDCF not distributed', 'Small'],
      ['One-off', 'Q4FY25 DPU included a ₹46.6 cr tax refund (about ₹0.77 a unit)', 'Taken out of our valuation history'],
      ['Valuation of property', 'GAV by an independent valuer each half-year; NAV ₹527 at Mar-2026', 'NAV rests on valuer assumptions; we use it only as a cross-check'],
    ], source: `Screener.in; ${S.q1} p21-22; ${S.q4} p18-19` } },
    { callout: '**Accounting flag: AMBER.** Nothing suggests the cash numbers are wrong, but profit and EPS are unusable as a valuation base, minority interests are growing and part of NDCF is working-capital items. That is why we value on distributions and use NAV only as a check.' },
  ],
};

const ownership = base => ({
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership (Jun-2026)', title: 'The sponsor keeps 67% of the units; free float is a third, a fifth of it with foreign funds',
  blocks: [
    { p: `At 30-Jun-2026 the K Raheja sponsor group held **${U.sponsor}% of the units** (up after it took 3.92 cr units for the January 2026 acquisitions) and foreign institutions ${U.fii}%; the remaining ${n1(100 - U.sponsor - U.fii)}% is Indian mutual funds, insurers, other institutions and individuals (the presentation's split of that part could not be read reliably). Unitholders numbered ${n0(U.count)} (${n0(U.countJun25)} a year earlier). Named investors include ${U.names}. Screener carries no unitholding table for the REIT, so this comes from the company's slide.` },
    { exhibit: { type: 'column', title: 'Unitholding by category, Jun-2026', unit: '% of units', x: base.pie.map(p => p[0]), series: [{ name: 'Share', values: base.pie.map(p => p[1]), fmt: 'pct' }], labels: 'all', source: `${S.q1} p65` } },
    { callout: `**So what:** the sponsor owns two-thirds of the trust, controls the manager, sells it assets and leases hotels from it through Chalet. Nuvama's December 2025 note shows ${G[2].fact.match(/30\.66%/)[0]} of the sponsor's units pledged at Sep-2025 (the note does not give the base); we found no Jun-2026 figure. Independent directors and votes of unrelated unitholders are the protection.` },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'A sound REIT structure with an independent chairman, but heavy related-party flow with the sponsor group',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role'], rows: [['Ramesh Nair', 'Chief executive officer, K Raheja Corp Investment Managers'], ['Preeti Chheda', 'Chief financial officer']], source: S.call } },
    { verdicts: [
      ['Board', 'Good', G[0].fact, 'An independent majority and an independent chair; unitholders can remove the manager.'],
      ['Sponsor control', 'Watch', `${G[1].fact}. Pledge: ${G[2].fact}.`, 'Concentrated ownership; a pledge adds forced-sale risk if the sponsor\'s finances weaken. Jun-2026 pledge level not found.'],
      ['Related parties', 'Watch', G[3].fact, 'Acquisitions from the sponsor were paid partly in units; each deal needs independent valuation and a vote of unrelated unitholders. We judge each on its yield and its effect on DPU.'],
      ['Regulatory record', 'Good', 'We found no SEBI or exchange action against the REIT or its manager in the documents we read (presentations, call, broker notes to 30-Sep-2026).', 'Our search was not exhaustive.'],
      ['Cash kept back', 'Fair', G[4].fact, 'Disclosed and small.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: `${S.q1} p21, p63, p65; ${S.call} p9, p13; Nuvama (1-Dec-2025); JM Financial (1-Dec-2025)` },
    { callout: '**Governance: AMBER.** The board structure is good and nothing we read suggests misconduct. The amber is for concentration and related-party flow: the sponsor holds 67%, has pledged part of it (per Nuvama, Sep-2025), sells assets to the REIT and leases its hotels.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Forecasts', kicker: 'Our forecasts', title: `DPU of ₹${n2(DPU[0])} / ₹${n2(DPU[1])} / ₹${n2(DPU[2])} for FY27E-FY29E: 11% a year, a little above the street`,
  blocks: [
    { exhibit: { type: 'table', title: 'Key drivers', head: ['Driver', 'FY27E', 'FY28E', 'FY29E', 'Why'], wide: [4], rows: [
      ['Revenue growth', ...AS.segments[0].growth.map(x => `${x}%`), 'Full year of the Chennai parks and sponsor assets; lease-up; re-pricing; deliveries'],
      ['EBITDA margin', ...AS.segments[0].marginPct.map(x => `${x}%`), 'FY26 75.8%, Q1FY27 75.5%; rising with occupancy'],
      ['Cash tax (% of EBITDA)', ...AS.reit.cashTaxPct.map(x => `${x}%`), 'FY26 13.8%; part of the 35% to 28.6% saving'],
      ['Working capital & other (% of EBITDA)', ...AS.reit.wcAdjPct.map(x => `${x}%`), 'FY26 12.1%, Q1FY27 11.7% of Screener EBITDA (company items plus the gap between the two EBITDA measures); tapering'],
      ['Finance cost (₹ cr)', ...AS.interest.map(n0), 'FY26 ₹836 cr; Q1FY27 ₹256 cr; 7.4-7.5% on rising debt'],
      ['Capex incl. acquisitions (₹ cr)', ...AS.capex.map(n0), 'Chennai deals in FY27; ₹5,415 cr of balance capex'],
      { hl: true, cells: ['**Distribution (₹ cr)**', ...bridge.map(b => `**${n0(b.dist)}**`), 'Built from the lines above'] },
      { hl: true, cells: ['**DPU (₹)**', ...DPU.map(x => `**${n2(x)}**`), '66.20 cr units, no new issue assumed'] },
    ], source: 'GAM estimates; company' } },
    { exhibit: { type: 'table', title: 'Our DPU vs the street (standing on 30-Sep-2026)', head: ['', 'FY27E', 'FY28E', 'FY29E'], rows: [['GAM Research', ...DPU.map(n2)], [`BOB Capital Markets (7-Aug-2026)`, ...BOB.dpu.map(n2)], ['Nuvama (1-Dec-2025)', n2(NUV.dpu[1]), n2(NUV.dpu[2]), '–'], ['Consensus (Bloomberg, per BOB)', n2(CON.bobConsensusDpu.FY27), n2(CON.bobConsensusDpu.FY28), '–'], ['Consensus (S&P Global, StockAnalysis)', n2(CON.dpuFY27), '–', '–']], source: 'BOB Capital Markets 7-Aug-2026 p1 and fig 10; Nuvama 1-Dec-2025; StockAnalysis' } },
    { exhibit: { type: 'rows', title: 'P&L summary (₹ crore)', from: 'FY22', rowsRef: [{ name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' }, { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' }, { name: 'Profit to unitholders', ref: 'fin.pat' }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'DPU (₹)', ref: 'fin.dps', fmt: 'n1', hl: true }, { name: 'Capex', ref: 'fin.capex' }, { name: 'Net cash (+) / net debt (−), forecasts incl. minorities', ref: 'fin.treasury' }], source: 'Company, Screener.in, GAM estimates' } },
    { callout: `**Where we differ:** our FY27E DPU (₹${n2(DPU[0])}) is close to the S&P consensus (₹${n2(CON.dpuFY27)}) and above BOB (₹${n2(BOB.dpu[0])}); our FY28E (₹${n2(DPU[1])}) is 3% above BOB and 5% above the Bloomberg consensus, because we expect the Chennai vacancy to be largely let during FY28 as management says. Accounting EPS ({{F.eps.0|n1}} in FY27E) is shown for completeness only.` },
  ],
};

module.exports = { guidance, distributions, quality, ownership, governance, forecasts };

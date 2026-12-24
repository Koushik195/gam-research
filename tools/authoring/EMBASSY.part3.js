// Embassy REIT part 3: latest quarter & guidance, distributions (NDCF), earnings quality, ownership, governance, forecasts.
const X = require('./EMBASSY.ctx');
const { C, D, F, AS, n0, n1, n2, Q, Y, G27, DPU, price } = X;
const S = { q1: 'Q1FY27 earnings presentation (30-Jul-2026)', call: 'Q1FY27 call (30-Jul-2026)', ar: 'Annual Report FY2025-26' };
const g = (a, b) => `${a >= b ? '+' : '−'}${Math.abs(Math.round((a / b - 1) * 100))}%`;

const guidance = {
  id: 'guidance', nav: 'Latest quarter & guidance', kicker: 'Q1FY27 and FY27 guidance', title: 'Q1FY27: revenue and NOI +17%, DPU +9%; FY27 guidance of ₹27.00-28.60 reiterated',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 against Q1FY26 (₹ crore)', head: ['', 'Q1FY27', 'Q1FY26', 'Change'], rows: [
      ['Revenue from operations', n0(Q.revenue), n0(Q.revenuePrev), g(Q.revenue, Q.revenuePrev)], ['Net operating income (NOI)', n0(Q.noi), n0(Q.noiPrev), g(Q.noi, Q.noiPrev)],
      ['EBITDA (company definition)', n0(Q.ebitdaCo), n0(Q.ebitdaCoPrev), g(Q.ebitdaCo, Q.ebitdaCoPrev)], { hl: true, cells: ['**Distribution**', `**${n0(Q.distribution)}**`, `**${n0(Q.distributionPrev)}**`, `**${g(Q.distribution, Q.distributionPrev)}**`] },
      ['DPU (₹)', n2(Q.dpu), n2(Q.dpuPrev), g(Q.dpu, Q.dpuPrev)], ['Leasing (msf)', n1(Q.leasingMsf), '–', `${Q.deals} deals`],
    ], source: `${S.q1} p2-3, p8, p29` } },
    { p: `NOI grew faster than the distribution because interest at the trust rose 38% (₹${Q.interestReit} cr) as new debt replaced SPV debt, and cash tax jumped to ₹${Q.cashTax} cr, of which about ₹${Q.cashTaxOneOff} cr related to an earlier period (CFO on the call: cash tax runs at about 6% of revenue). Q1 also carries the year's property tax. Management said it remains on track for FY27 guidance: **NOI ₹${n0(G27.noiLow)}-${n0(G27.noiHigh)} cr (+13% at the midpoint), DPU ₹${n2(G27.dpuLow)}-${n2(G27.dpuHigh)} (+10%) and occupancy of ${G27.occupancyLow}-${G27.occupancyHigh}%**. The Q1 DPU of ₹${n2(Q.dpu)} is 23% of the midpoint. Guidance excludes any new issue of units.` },
    { callout: '**Our read:** guidance looks achievable. Q1 is seasonally the weakest quarter for DPU, and the second half gets the TechVillage Hilton, new pre-let blocks and rent escalations. We take the midpoint, ₹27.80.' },
  ],
};

const distributions = {
  id: 'distributions', nav: 'From NOI to DPU', kicker: 'Distributions', title: 'From ₹1,020 cr of NOI to ₹598 cr of distribution: the walk shows where the cash goes',
  blocks: [
    { exhibit: { type: 'waterfall', title: 'Q1FY27: from NOI to the distribution (₹ crore)', unit: '₹ crore', x: ['NOI', 'Other income & GolfLinks dividend', 'Fees & indirect costs', 'Working capital', 'Cash tax', 'SPV interest', 'Trust interest', 'Trust costs & other', 'Distribution'], series: [{ name: 'Walk', values: [1020, 43, -50, 37, -97, -133, -241, 19, 598] }], fmt: 'num', totalFmt: 'num', source: `${S.q1} p29 (trust costs & other = GolfLinks distribution ₹28 cr, fees and trust expenses ₹11 cr net, other working capital and rounding)` } },
    { p: `Of each ₹100 of NOI in Q1FY27, about ₹37 went to interest (SPV and trust), ₹10 to cash tax and ₹59 to unitholders (other income and working capital added about ₹6). The distribution itself was ${Q.distributionMix.repayment}% repayment of SPV debt, ${Q.distributionMix.dividend}% dividend and ${Q.distributionMix.interest}% interest: debt repayment returns capital rather than paying income, so the yield is not all income.` },
    { exhibit: { type: 'column', title: 'Distributions: ₹2,396 cr in FY26, ₹2,635 cr+ guided for FY27', unit: 'Distributions to unitholders (₹ crore)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Distributions', values: [2063, 2058, 2022, 2181, 2396, ...F.seg.dist.driver.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Distribution history × 94.79 cr units; Q4FY26 presentation p32; GAM estimates' } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Cash is clean; accounting profit is noisy. Deferred tax and one-off gains swing net profit, so we do not use EPS',
  blocks: [
    { exhibit: { type: 'table', title: 'Where reported profit misleads', head: ['Item', 'What happened', 'Effect'], rows: [
      ['Deferred tax', 'FY25 tax was a ₹1,431 cr credit (net profit ₹1,624 cr); FY26 tax was 70% of profit before tax (net profit ₹339 cr)', 'EPS ₹17.14 then ₹3.58: neither is the earning power'],
      ['Exceptional items', 'FY26 other income ₹385 cr included ₹214 cr of exceptional items (Screener schedule), around the MFAR sale', 'Not recurring; our FY27E other income is ₹190 cr'],
      ['Property tax', 'Paid under protest under a one-time settlement scheme (Manyata, ₹38.5 cr) with a provision made in FY26', 'Small; disclosed'],
      ['Cash conversion', 'Cash from operations was 94-120% of EBITDA FY20-FY26 (Screener)', 'Clean'],
      ['Valuation of property', 'GAV by an independent valuer each half-year; discount rate 11.5% (completed), cap rates 7.50-8.25% (Mar-2026)', 'NAV depends on these inputs; ±50 bp on the cap rate moves NAV materially'],
    ], source: `Screener.in; ${S.ar} (MD&A, p216 impairment note)` } },
    { callout: '**Accounting flag: AMBER.** Nothing suggests the cash numbers are wrong, but net profit and EPS are unusable as a valuation base, and NAV rests on valuer assumptions. That is why we value on distributions and use NAV only as a check.' },
  ],
};

const ownership = base => ({
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership (Jun-2026)', title: 'A 92% public float: foreign funds and Indian mutual funds own two-thirds; the Embassy sponsor holds 7.7%',
  blocks: [
    { p: `At 30-Jun-2026 foreign institutions held about 37% of the units and Indian mutual funds about 30%, individuals 16%, the Embassy sponsor group 8% and insurers 5%. The Embassy sponsor (Embassy Property Developments) held 7,28,64,279 units (7.69%) at Mar-2026; the Blackstone co-sponsor held none. Named large investors include ${C.ownershipJun26.namedInvestors.join(', ')}. Unitholders numbered over 150,000.` },
    { exhibit: { type: 'column', title: 'Unitholding by category, Jun-2026', unit: '% of units', x: base.pie.map(p => p[0]), series: [{ name: 'Share', values: base.pie.map(p => p[1]), fmt: 'pct0' }], labels: 'all', source: 'Q1FY27 presentation p30 (pie chart; categories sum to about 99%); AR FY26 note 13' } },
    { callout: '**So what:** the sponsor owns little of the trust but controls the manager (with Blackstone entities) and has a pipeline of assets it may sell to the REIT. Independent directors and unitholder votes on related-party deals are the protection.' },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'A well-built REIT structure with independent-majority board, but two years of SEBI actions over disclosures on the former CEO',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role'], rows: C.management, source: `${S.ar} p93-94; ${S.call}` } },
    { verdicts: [
      ['Board', 'Good', `${C.board.independent} independent and ${C.board.nonIndependent} non-independent directors on the manager's board (${C.board.names}); chaired by Jitendra Virwani.`, 'An independent majority, as REIT rules require; the chair and one other director are from the sponsor family.'],
      ['Regulatory record', 'Watch', 'SEBI interim order (4-Nov-2024) directing the manager to suspend its then CEO pending an NFRA order against him; show cause notice (30-May-2025) alleging delayed disclosures (53, 35 and 11 days); settled, order 17-Nov-2025; an administrative warning (28-Mar-2025).', 'Settled and about disclosure timing, not money; but the manager was slow to tell unitholders. The current CEO is Amit Shetty.'],
      ['Related parties', 'Watch', 'Sponsor-owned assets are a stated acquisition pipeline; REIT rules require a fairness opinion when related-party leases exceed 20% of an asset\'s rent and unitholder approval for related-party deals.', 'Watch the price of any sponsor acquisition (yield vs Embassy\'s cost of capital).'],
      ['Audit', 'Good', `${C.board.auditor}; fees ₹${C.board.auditFee} mn in FY26.`, 'Large firm; no qualification found in the sections we read.'],
      ['Fees', 'Fair', 'Property management fee 3% of office rent; REIT management fee 1% of distributions (Q1FY27 ₹27 cr and ₹7 cr).', 'Modest and linked to rent and payouts.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: `${S.ar} p5, p86, p93-94, p109-110; ${S.q1} p29` },
    { callout: '**Governance: AMBER.** The structure is sound and independent directors are a majority, but the 2024-25 SEBI actions show disclosure lapses at the manager. We would want clean disclosure on any sponsor acquisition before paying more for the units.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Forecasts', kicker: 'Our forecasts', title: `DPU of ₹${n2(DPU[0])} / ₹${n2(DPU[1])} / ₹${n2(DPU[2])} for FY27E-FY29E: guidance midpoint, then 8-9% growth`,
  blocks: [
    { exhibit: { type: 'table', title: 'Key drivers', head: ['Driver', 'FY27E', 'FY28E', 'FY29E', 'Why'], wide: [4], rows: [
      ['Revenue growth', ...AS.segments[0].growth.map(x => `${x}%`), 'Occupancy 90% to mid-90s, pre-let deliveries, Hilton hotels, re-leasing spreads'],
      ['EBITDA margin', ...AS.segments[0].marginPct.map(x => `${x}%`), 'FY26 76.6%, Q1FY27 77.3%'],
      ['Finance cost (₹ cr)', ...AS.interest.map(n0), 'FY26 ₹1,495 cr; Q1FY27 ₹400 cr; 7.3-7.5% on rising debt'],
      ['Capex (₹ cr)', ...AS.capex.map(n0), '6.2 msf pipeline, ~₹3,500 cr still to spend; hotels'],
      { hl: true, cells: ['**DPU (₹)**', ...DPU.map(x => `**${n2(x)}**`), 'Guidance midpoint; then NOI growth less interest'] },
    ], source: 'GAM estimates; company guidance' } },
    { exhibit: { type: 'table', title: 'Our DPU vs the street (standing on 30-Sep-2026)', head: ['', 'FY27E', 'FY28E'], rows: [['GAM Research', n2(DPU[0]), n2(DPU[1])], ['BoB Capital (31-Jul-2026)', '27.70', '31.00'], ['Consensus (per BoB Capital)', n2(D.consensusDpu.fy27), n2(D.consensusDpu.fy28)], ['Company guidance', '27.00-28.60', '–']], source: 'BoB Capital Q1FY27 review p1; Q1FY27 presentation' } },
    { exhibit: { type: 'rows', title: 'P&L summary (₹ crore)', from: 'FY22', rowsRef: [{ name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' }, { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' }, { name: 'Net profit', ref: 'fin.pat' }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'DPU (₹)', values: [21.76, 21.71, 21.33, 23.01, 25.28, ...DPU], fmt: 'n1', hl: true }, { name: 'Capex', ref: 'fin.capex' }, { name: 'Net debt incl. investments (forecasts: cash + investments − debt)', ref: 'fin.treasury' }], source: 'Company, Screener.in, GAM estimates. Investments include the 50% Embassy GolfLinks stake at book' } },
    { callout: `**Where we differ:** our FY28E DPU (₹${n2(DPU[1])}) is about 1% below consensus and 2% below BoB Capital: we assume a heavier interest bill as FY27-28 maturities reprice and the pipeline is debt-funded. Accounting EPS (₹{{F.eps.0|n1}} in FY27E) is shown for completeness only.` },
  ],
};

module.exports = { guidance, distributions, quality, ownership, governance, forecasts };

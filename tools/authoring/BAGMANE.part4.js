// Bagmane Prime Office REIT report, part 4: Q1FY27 and guidance, accounting quality, ownership, governance, forecasts.
const X = require('./BAGMANE.ctx');
const { C, F, AS, n0, n1, n2, Q1, PR, PJ, dpu, ndcf } = X;
const OW = C.ownershipPostIpo.rows;
const r0 = a => a.map(v => n0(v)), proj = (k, i) => n0(PJ[k][i] / 10);

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: on the projection; ₹1.50 a unit paid for the full quarter; management "tracks the projections" for FY27',
  blocks: [
    { p: `The statutory accounts for the June quarter cover only **8-May to 30-Jun-2026** (54 days): revenue ₹${Q1.statutory.revenue} cr, EBITDA ₹${Q1.statutory.ebitda} cr, depreciation ₹${Q1.statutory.dep} cr, profit ₹${Q1.statutory.pat} cr. They are not comparable with anything. For the whole quarter the manager gives unaudited estimates: **revenue ₹${n0(Q1.revenueMgmt)} cr and NOI ₹${n0(Q1.noiMgmt)} cr, both +${Q1.yoyGrowthPct}%** on Q1FY26 (from the draft offer document), a ${Q1.noiMarginPct}% NOI margin. A quarter of the projected FY27 revenue (₹3,008 cr) would be ₹752 cr; the June quarter is before Cosmos's new towers open, so ₹734 cr is consistent with the full-year number.` },
    { exhibit: { type: 'table', title: 'What management said on 12-Aug-2026', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['FY27 distributions', '"Whatever we had projected for FY27 is what we want to achieve" (CFO): ₹6.16 a unit.'],
      ['Tax change', 'Beneficial, "more to us because we have very low leverage and we have high taxation"; not yet quantified and excluded from the projections.'],
      ['NDCF bridge', 'Not given for the quarter because the statutory period was partial; interest and tax are the main leakage from NOI.'],
      ['Cosmos leasing', '"Extreme interest" in the 1.0 msf under construction; an update promised with the second quarter.'],
      ['World Technology Centre', 'A long-standing tenant left to consolidate; space largely re-let, occupied by October-November.'],
      ['ROFO', 'Offers expected over the next two to five years; the two large partly developed assets within five years.'],
      ['Hotels', 'Operator agreement in final stages; completion "the back end of 2029".'],
    ], source: 'Q1FY27 earnings call transcript (filed 17-Aug-2026)' } },
    { callout: '**Read-across:** the first quarter supports the FY27 projection, and the distribution policy (paying the full quarter despite a partial period) signals that the manager will manage to the published DPU. The test is FY28, when Cosmos must be let.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Accounting quality', kicker: 'Earnings quality', title: 'Accounting: clean but hard to read; distributions, not profit, are the number to follow, and there is no REIT history yet',
  blocks: [
    { bullets: [
      '**No own history.** Everything before May-2026 is the combined accounts of the portfolio, prepared for the offer document. They include higher sponsor-era debt, no REIT or manager fees, and only 83.39% of Luxor until Dec-2025. Our FY26 is a pro-forma (nine months × 4/3).',
      '**Depreciation on stepped-up values.** The REIT carries the parks near their IPO value, so depreciation of about ₹1,260 cr a year (₹187 cr in 54 days) makes accounting profit small and irrelevant to distributions. The 62% tax rate in the statutory quarter reflects the short period and deferred tax.',
      '**NDCF is a defined but non-GAAP number.** It follows SEBI\'s framework and the REIT\'s distribution policy; the projection examined by the auditor is the best guide we have. The first NDCF statement for a full period comes with the half-year accounts.',
      '**Related parties.** The sponsor group builds new space and its companies provide services to the parks; the ROFO assets belong to the sponsor. Related-party transactions are governed by the SEBI REIT regulations and disclosed in the FOD (pp.306-311); the ROFO purchases will be the real test.',
      '**Valuation by an outside valuer.** NAV depends on the valuer\'s discount and cap rates (terminal cap rate 7.75-8.0%, FOD pp.600-623). A 25 bp change in cap rate moves NAV by roughly 3%: our arithmetic, not the valuer\'s.',
    ] },
    { callout: '**Accounting flag: AMBER.** Nothing we read suggests aggressive accounting, but there is no audited REIT period yet, no balance sheet, and the model rests on a pro-forma opening position we had to build.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The units did not trade before May-2026 and the June-2026 unitholding filing is not in our data, so we compute ownership after the IPO from the offer document. The **sponsor group** (Bagmane) received 89.07% of the units issued for the holding company, **about ${OW[0].pct}% of all units** after the IPO. **Blackstone** (the "Bx Investor") received 6.63% and sold 10.15 crore units in the IPO, leaving about ${OW[3].pct}%. Other pre-IPO investors (including 360 ONE real-asset funds) hold about ${OW[2].pct}%, and IPO investors about ${OW[1].pct}%, including strategic investors (₹850 cr) such as insurers, mutual funds and family offices.` },
  { exhibit: { type: 'table', title: 'Unitholding after the IPO (computed)', head: ['Holder', '% of units'], rows: OW.map(r => [r.name, `${n1(r.pct)}%`]), source: 'FOD pp.409-411, 513 (pre-money unitholding 89.07% / 6.63% / 4.30% of 316.1 crore units; 23.9 crore new units; 10.15 crore units sold by the Bx Investor); GAM arithmetic' } },
  { callout: '**So what:** free float is only about 17% (₹6,300 cr at the 30-Sep price), which limits index weights and liquidity. Lock-ins on sponsor units and the remaining Blackstone stake are possible sources of supply later; we did not verify the lock-in schedule.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: the usual REIT safeguards, an experienced manager, and a sponsor that is landlord, builder and seller at once',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role'], rows: [['Hugh Andrew', 'Chief Executive Officer'], ['Ashay Shah', 'Chief Financial Officer'], ['Rajkumar T', 'Chief Operating Officer'], ['Raja Bagmane', 'Sponsor group (Bagmane Group)'], ['Axis Trustee Services', 'Trustee']], source: 'Q1FY27 call; FOD' } },
    { verdicts: [
      ['Structure', 'Good', 'SEBI REIT regulations: an independent trustee (Axis Trustee), independent directors on the manager\'s board, the 90% distribution rule and the 49% leverage limit (FOD).', 'Standard protections for Indian REITs.'],
      ['Sponsor conflicts', 'Watch', 'The sponsor holds about 83%, builds new space, provides services and owns the 47.2 msf ROFO pipeline the REIT may buy.', 'The price of ROFO assets is the key governance test.'],
      ['Distribution discipline', 'Good', '₹1.50 paid for the full June quarter despite a partial period; management commits to the FY27 projection.', 'Aligned with unitholders so far.'],
      ['Disclosure', 'Good', 'Asset-level revenue and NOI, leasing, MTM and debt profile in the first quarterly deck.', 'Better than many first-time issuers.'],
      ['Credit ratings', 'Good', 'ICRA AAA (Stable) 30-Jul-2026; CARE AAA (Stable) 5-Jun-2026.', 'Lenders see low risk.'],
      ['Track record as a REIT', 'Not yet', 'One partial quarter.', 'Nothing to judge yet.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'FOD; Q1FY27 deck and call; rating agencies; GAM Research' },
    { callout: '**Governance flag: AMBER.** Nothing adverse found; the amber is for the concentration of roles in the sponsor and the absence of any REIT track record, not for any event.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Forecasts', kicker: 'Forecasts', title: 'Our forecasts: the manager\'s projection for FY27, a little lower for FY28-29 (Cosmos later, hotels after FY29)',
  blocks: [
    { exhibit: { type: 'table', title: 'Projection vs GAM (₹ crore)', head: ['', 'FY27 proj.', 'FY27E GAM', 'FY28 proj.', 'FY28E GAM', 'FY29 proj.', 'FY29E GAM'], rows: [
      ['Office revenue', proj('officeRevenue', 0), n0(F.seg.office.revenue[0]), proj('officeRevenue', 1), n0(F.seg.office.revenue[1]), proj('officeRevenue', 2), n0(F.seg.office.revenue[2])],
      ['Solar revenue', proj('solarRevenue', 0), n0(F.seg.solar.revenue[0]), proj('solarRevenue', 1), n0(F.seg.solar.revenue[1]), proj('solarRevenue', 2), n0(F.seg.solar.revenue[2])],
      ['Hotel revenue', '–', '–', '–', '–', proj('hotelRevenue', 2), '–'],
      ['EBITDA', proj('groupEbitda', 0), n0(F.ebitda[0]), proj('groupEbitda', 1), n0(F.ebitda[1]), proj('groupEbitda', 2), n0(F.ebitda[2])],
      ['NDCF', proj('ndcf', 0), n0(ndcf[0]), proj('ndcf', 1), n0(ndcf[1]), proj('ndcf', 2), n0(ndcf[2])],
      { hl: true, cells: ['**DPU (₹)**', n2(PJ.dpu[0]), `**${n2(dpu[0])}**`, n2(PJ.dpu[1]), `**${n2(dpu[1])}**`, n2(PJ.dpu[2]), `**${n2(dpu[2])}**`] },
      ['Profit after tax (model)', '–', n0(F.pat[0]), '–', n0(F.pat[1]), '–', n0(F.pat[2])],
    ], source: 'FOD pp.386-387, 398; GAM estimates' } },
    { bullets: [
      `**Revenue:** offices at the projection in FY27E; FY28E and FY29E ₹45 cr and ₹30 cr lower on a six-month later lease-up of Cosmos's 1.0 msf. Solar at the projection. Hotels: none until FY30.`,
      `**Costs:** EBITDA margin about 85% (NOI margin 89-90% less REIT and manager costs). Interest ₹${r0(AS.interest).join(' / ')} cr as debt funds ₹${r0(AS.capex).join(' / ')} cr of capex.`,
      `**Distributions:** 100% of NDCF, as projected. DPU ₹${dpu.map(n2).join(' / ')}; FY27E DPU is a ${n2(X.yieldNowFY27)}% yield on the 30-Sep price.`,
      '**Not in our numbers:** the tax change management called beneficial; any ROFO or third-party acquisition; the 2.0 msf of future buildings.',
      '**Street:** no broker forecast was public by 30-Sep-2026; the only public numbers are the manager\'s projections, which IPO notes repeated.',
    ] },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };

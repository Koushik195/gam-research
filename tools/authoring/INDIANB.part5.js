// Indian Bank report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street, street view.
const X = require('./INDIANB.ctx');
const { C, D, F, fin, fi, n0, n1, n2, pc, ST, tpMed, tpLo, tpHi, MPS } = X;
const OW = D.ownership, GV = C.governance, SE = D.street.streetEstimates;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `The Government of India (through the President of India) owns ${OW.promoter}% (99.45 cr shares) and has held the same 99.45 cr shares since at least Mar-2021 (Screener shareholding × shares in issue, our arithmetic); its percentage fell only because the bank issued new shares (QIPs of 2021 and 2023). At Jun-2026 mutual funds held 13.52%, insurers 3.42%, foreign portfolio investors, NRIs and AIFs 6.27% and resident individuals 2.08%; there were ${n0(OW.shareholders)} shareholders. With public holders at ${MPS.publicJun26}%, the bank already meets the 25% minimum public shareholding, so it faces no deadline that would force a share sale. Foreign holding rose from 4.5% (Jun-2025) to 6.2% (Jun-2026).` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Shareholding at 30-Jun-2026', head: ['Holder', '% of shares'], rows: OW.detail.map(([h, v]) => [h, `${n2(v)}%`]), source: OW.src } },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: competent management, but the government decides',
  blocks: [
    { p: 'Binod Kumar is MD & CEO (appointment approved at the 17-Jun-2025 AGM), with three executive directors. As at every PSU bank, the government appoints the MD, executive directors and its nominee directors, sets the framework for pay, and can merge the bank with another (management on 10-Jul-2026: consolidation is "the prerogative of the Government of India"). The secretarial auditor recorded that at 31-Mar-2026 "the composition of Board is not in line with the provisions of SEBI (LODR) Regulations, 2015" (our reading: unfilled independent and non-official director seats, common at PSU banks), and that the board secretary was not a qualified company secretary. The annual report states that no penalty or stricture was imposed by the stock exchanges or SEBI in the last three years; RBI penalties in FY26 were small (including ₹5 lakh for a shortfall of securities in the SGL account, and currency-chest irregularities).' },
    { verdicts: [
      ['Ownership structure', 'Moderate', 'Government 73.84%; MPS met; no pledges or encumbrance by the promoter (AR FY26).', 'Stable owner; but policy goals (lending targets, mergers, dividends) can override minority interests.'],
      ['Management quality', 'Strong', 'Met or beat most FY26 guidance (growth, GNPA, recoveries, credit cost, ROA); missed CASA (39.67% vs >40%) and cost-to-income (46.0% vs ~44%). Q1FY27 on track.', 'CEO tenures at PSU banks are set by the government and can be short.'],
      ['Board', 'Weak', `Composition not in line with SEBI LODR at 31-Mar-2026 (${GV[1].src.toUpperCase()} ${GV[1].page}); shareholder-director change after an RBI fit-and-proper ruling.`, 'Typical PSU-bank vacancies; limits independent oversight.'],
      ['Disclosure', 'Strong', 'Quarterly slippages by segment, SMA book, NCLT and NARCL, rating-wise exposure, guidance vs actual table.', 'Better than most peers.'],
      ['Regulatory record', 'Moderate', 'No SEBI/exchange strictures in three years; small RBI fines in FY26.', 'Clean on capital markets; routine operational fines.'],
      ['Capital allocation', 'Moderate', 'Two QIPs below or at book (2021 at ~0.4x, 2023 at ~1.0x); 20% payout; AT1/Tier 2 called on time.', 'Equity raised when cheap diluted holders; no raise needed now.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (corporate-governance report, secretarial audit, shareholder information); Q1FY27 call; GAM Research' },
    { callout: '**Our view (AMBER):** we see no accounting or conduct concern. The amber reflects structure: a government-controlled board that is short of independent directors, and an owner that can impose mergers or lending priorities. That is why PSU banks trade at a discount to private banks with similar returns.' },
  ],
};

const cmpRow = (label, ours, street, src) => [label, ours, street, src];
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: profit +15% in FY27E off a one-off-depressed base, then ~7% a year',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (consolidated)', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'Net advances (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Advances growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'Other income (₹ cr)', ref: 'fin.otherIncome', fmt: 'num' }, { name: 'Operating expenses (₹ cr)', ref: 'fin.opex', fmt: 'num' }, { name: 'Provisions (₹ cr)', ref: 'fin.provisions', fmt: 'num' },
      { name: 'Credit cost (% avg advances)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Net profit (₹ cr)', ref: 'fin.patAttrib', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'EPS growth (%)', ref: 'fin.epsGrowth', fmt: 'pct' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in; GAM estimates. FY26 includes the ₹767 cr exceptional loss on the RRB amalgamation.' } },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (standing on 30-Sep-2026)', head: ['Metric', 'GAM (consolidated)', 'Street', 'Source'], wide: [3], rows: [
      cmpRow('FY27E profit (₹ cr)', '{{F.patAttrib.0|num}}', `${n0(SE.sbicapPat.FY27E)}-${n0(SE.icicidirectPat.FY27E)}`, 'SBICAP (21-Aug-2026); Arihant; ICICI Direct (13-Jul-2026)'),
      cmpRow('FY28E profit (₹ cr)', '{{F.patAttrib.1|num}}', `${n0(SE.sbicapPat.FY28E)}-${n0(SE.arihantPat.FY28E)}`, 'SBICAP; ICICI Direct; Arihant'),
      cmpRow('FY28E core profit after ECL (₹ cr)', '–', n0(SE.plCorePat.FY28E), 'PL (14-Jul-2026): its "core" PAT after a ~₹3,000 cr ECL charge'),
      cmpRow('FY28E book per share (₹)', '{{F.bvps.1|n1}} (consolidated book)', `${SE.icicidirectAbv.FY28E} (ABV, company basis)`, 'ICICI Direct; company book excludes revaluation and other reserves (~₹100 a share)'),
      cmpRow('FY27E ROE (%)', '{{F.roe.0|pct}} (consolidated book)', '15.9-16.2', 'YES Securities 15.9%; ICICI Direct 16.2%'),
    ], source: 'Broker notes as cited; no consensus standing on 30-Sep-2026 was available to us (gap).' } },
    { callout: '**Where we differ:** our FY27-28E profit is within ~3% of SBICAP, ICICI Direct and Arihant (they are standalone; consolidated adds ~₹240 cr of associates and subsidiaries). The big difference is PL, which charges ~₹3,000 cr of ECL transition through profit and so shows much lower "core" earnings; management is pre-providing part of it (₹1,000 cr in Q1FY27, another ₹500-1,000 cr planned in FY27) and will use existing provisions against the rest. Our book per share is higher than brokers\' adjusted book because it is Screener\'s consolidated book, which includes reserves the company leaves out of its "book value per share"; our P/B multiple is measured on the same book, so the target is consistent.' },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: eight Buys, no Sells; targets ₹${n0(tpLo)}-${n0(tpHi)}, median ₹${n0(tpMed)}`,
  blocks: [
    { p: 'After Q1FY27 every broker we found reiterated Buy: Motilal Oswal (₹1,025, 1.4x Mar-28E ABV), YES Securities (₹1,050), Anand Rathi (₹1,098, 1.5x FY28E ABV), Arihant (₹1,062), ICICI Direct (₹1,000, raised from ₹980), PL (₹1,000, 1.3x Sep-28E ABV) and SBICAP (₹1,003, Aug-2026); Emkay\'s ₹1,000 (May-2026) was still standing. Their case: best-in-class asset quality and coverage, RAM-led growth, a smaller ECL hit than peers and a sustained ~1.3% ROA. Their multiples (1.24-1.5x adjusted book) are well above the stock\'s own five-year history (forward P/B median ~0.8x), i.e. they assume the PSU re-rating is permanent.' },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: [
      ['ECL transition and standard-asset provisions cut core RoA to ~0.9% in FY28E', 'PL', 'Partly: we raise credit cost to 0.6% and include the FY27 buffer; a full ₹3,000 cr charge is our bear case.'],
      ['Risk of a weaker PSU bank being merged in', 'Emkay', 'Real and outside management\'s control; not in any forecast.'],
      ['Best-in-class balance sheet deserves a premium to PSU peers', 'Motilal Oswal, Anand Rathi, SBICAP', 'Agree on quality; the stock already trades at the top of the PSU group.'],
      ['Gold-loan growth was price-driven and will slow', 'Management (call)', 'Agree: built into 12-13% growth.'],
    ], source: 'Broker notes, May-Aug 2026; Q1FY27 call; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };

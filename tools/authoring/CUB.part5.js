// City Union Bank report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street, street view.
const X = require('./CUB.ctx');
const { C, D, F, n0, n1, pc, price, ST, CONS, SE, PRE, tpHi, tpLo, tpMed, tpMean } = X;
const OW = D.ownership, GV = C.governance;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `CUB has no promoter. In Jun-2026 foreign institutions held ${OW.fii}%, domestic institutions ${OW.dii}% (mutual funds ${OW.mf}%, other domestic institutions ${OW.otherDii}%) and the public ${OW.public}% (${n0(OW.shareholders)} shareholders). ${OW.trend} The shift from foreign to domestic funds is a sector-wide pattern in 2025-26; we have not read the named-holder list for Jun-2026 (gap) and do not infer who sold.` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Shareholding (%)', head: ['Holder', 'Dec-2023', 'Jun-2025', 'Jun-2026'], rows: [
      ['Foreign institutions', '26.60', '27.38', `${OW.fii}`], ['Domestic institutions', '32.39', '35.23', `${OW.dii}`], ['Public', '41.01', '37.40', `${OW.public}`], ['Promoters', '–', '–', '–'],
    ], source: 'BSE shareholding pattern via Screener.in; mutual-fund split from PL (29-Jul-2026)' } },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a planned CEO handover, an independent board, two RBI penalties',
  blocks: [
    { p: 'Dr N. Kamakodi ran CUB for 15 years, the maximum the RBI allows, and handed over on 30-Apr-2026 to R. Vijay Anandh, who had been Executive Director for about two years; the RBI and shareholders approved him. Dr Kamakodi now heads the bank\'s CSR foundation; whether he joins the board as a non-executive director was not known at the Q1 call. The rest of the team is unchanged (ED V. Ramesh, CFO J. Sadagopan). Two independent directors retired on 6-Feb-2026 after eight years; a chartered accountant and IT executive (K. Subramaniam) joined, and a former chairman (R. Mohan) returned in Apr-2026. The bank stresses continuity: "only 8 CEOs appointed in 122 years".' },
    { verdicts: [
      ['Ownership and board', 'Strong', `${GV.promoter} Majority-independent board`, 'No controlling shareholder to extract value; also no anchor owner'],
      ['Succession', 'Good', 'Term-limit handover planned a year ahead; successor was an internal ED', 'First new CEO in 15 years: execution risk on growth'],
      ['Regulatory record', 'Moderate', `RBI penalties: ₹66 lakh (order 8-Feb-2024: no periodic review of customer risk categorisation; "significant divergence" in NPAs) and ₹10.10 lakh (order 20-May-2026: charges on small agricultural priority-sector loans; SHG data not reported to credit bureaus)`, 'Small amounts; the NPA divergence matters more than the fine'],
      ['Guidance reliability', 'Good', 'FY26 guidance (high-teen growth, ROA ~1.5%, cost-to-income 48-50%, slippage ₹700-750 cr) met, per the Q4FY26 call', 'Conservative guide, delivered'],
      ['Capital allocation', 'Good', 'Paid-up capital only ₹41 cr (FY11) to ₹74 cr (FY26); last QIP in 2014 (company milestone list); 15% payout; bonus issues', 'Over-capitalised rather than reckless'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Company calls and presentations (Apr-Jul 2026); RBI press releases (26-Feb-2024, 22-May-2026); Screener.in' },
    { callout: `**Our view:** governance is GREEN on what we could check: no promoter, a planned succession and a long record of meeting conservative guidance. The two RBI penalties are small in money; the 2024 finding of NPA divergence is the reason our accounting flag is AMBER. ${GV.auditor}` },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS +${Math.round(F.epsGrowth[0])}% in FY27E, then ~14% a year; ROE ~14%`,
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (standalone)', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'Net advances (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Advances growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'NII ÷ avg advances (%)', ref: 'fin.nim', fmt: 'pct' }, { name: 'Other income (₹ cr)', ref: 'fin.otherIncome', fmt: 'num' }, { name: 'Operating expenses (₹ cr)', ref: 'fin.opex', fmt: 'num' },
      { name: 'Credit cost (% avg advances)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'EPS growth (%)', ref: 'fin.epsGrowth', fmt: 'pct' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA on total assets (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in; GAM estimates. Per-share figures bonus-adjusted (1:3, Jun-2026).' } },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (estimates standing on 30-Sep-2026)', head: ['Metric', 'GAM', 'Prabhudas Lilladher (29-Jul)', 'Anand Rathi (29-Jul)'], rows: [
      ['FY27E net profit (₹ cr)', '{{F.pat.0|num}}', n0(SE.pl.pat.FY27E), n0(SE.ar.pat.FY27E)], ['FY28E net profit (₹ cr)', '{{F.pat.1|num}}', n0(SE.pl.pat.FY28E), n0(SE.ar.pat.FY28E)],
      ['FY27E NII (₹ cr)', '{{F.nii.0|num}}', n0(SE.pl.nii.FY27E), n0(SE.ar.nii.FY27E)], ['FY28E NII (₹ cr)', '{{F.nii.1|num}}', n0(SE.pl.nii.FY28E), n0(SE.ar.nii.FY28E)],
      ['FY27E / FY28E EPS (₹)', '{{F.eps.0|n1}} / {{F.eps.1|n1}}', `${n1(SE.pl.eps.FY27E)} / ${n1(SE.pl.eps.FY28E)}`, '–'],
      ['FY28E book / adj. book per share (₹)', '{{F.bvps.1|n1}}', `${n1(SE.pl.bvps.FY28E)} / ${n1(SE.pl.abv.FY28E)}`, '–'],
      ['FY28E ROE (%)', '{{F.roe.1|pct}}', `${n1(SE.pl.roe.FY28E)}%`, '–'], ['Loan growth FY27E / FY28E (%)', '{{F.aumGrowth.0|pct}} / {{F.aumGrowth.1|pct}}', `${SE.pl.loanGrowth.FY27E}% / ${SE.pl.loanGrowth.FY28E}%`, '–'],
    ], source: 'Prabhudas Lilladher (29-Jul-2026, p1 and p8), Anand Rathi (29-Jul-2026, via DSIJ). No dated consensus EPS was available to us (gap).' } },
    { callout: '**Where we differ:** our FY27E profit is in line with Anand Rathi and ~2% below PL; FY28E is ~6% below PL because we hold cost of funds at 5.6% while yields drift down, and keep other income growing slower than loans. Our book per share is close to PL\'s. Like the brokers, we assume no equity raise.' },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: positive but cooling, targets ₹${n0(tpLo)}-${n0(tpHi)}, median ₹${n0(tpMed)}`,
  blocks: [
    { p: `After Q1FY27 (28-Jul-2026) we could date ${ST.length} targets: Anand Rathi (Buy, ₹298, 2.2x FY28E adjusted book), Axis Direct and IDBI Capital (Buy, ₹280), Prabhudas Lilladher (Buy, ₹250, 1.7x Sep-28E adjusted book, up from ₹233) and ICICI Securities (downgraded to Hold, ₹230, 1.7x FY28E book, "target met"). Equirus kept Add, saying valuation caps the upside. The median is ₹${n0(tpMed)} (${pc((tpMed / price - 1) * 100)} vs the 30-Sep price), the mean ₹${n0(tpMean)}. Three April notes (Emkay, BOB Capital, ICICI Securities) predate the 1:3 bonus; bonus-adjusted their targets are ₹${PRE.map(p => n0(p.tpAdj)).join(', ')}; including them the median would be ₹${n1(CONS.medianWithPreBonus)}.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: [
      ['The run-up has priced the good news', 'ICICI Securities, Equirus', 'Partly agree: the stock is above its own median P/B; our upside comes from the sector factor.'],
      ['Fees lag loan growth', 'PL, Anand Rathi', 'Agree: we grow fees slower than advances.'],
      ['CASA falling; deposit costs to rise', 'PL', 'Agree: cost of funds held at 5.6%, NIM drifts down.'],
      ['ECL one-off of 60-65bp of capital', 'PL', 'Agree it is affordable (Tier-I 21%); not in our P&L.'],
      ['Growth 2-3% above the system is sustainable', 'Anand Rathi, management', 'Plausible in gold; MSME (+15%) has to accelerate first.'],
    ], source: 'Broker notes and press, Jul-2026; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };

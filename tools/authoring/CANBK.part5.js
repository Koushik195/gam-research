// Canara Bank report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street, street view.
const X = require('./CANBK.ctx');
const { C, D, n0, n1, n2, pc, price, ST, CONS, tpHi, tpLo, tpMed } = X;
const OW = D.ownership, GV = C.governance;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `At Jun-2026 the Government of India held ${OW.government}%, unchanged since the Q2FY22 QIP. Foreign investors held ${OW.fii}% (10.6% at Mar-24 and Mar-25, 14.2% at Mar-26), mutual funds ${OW.mutualFunds}%, insurance companies ${OW.insurance}%, resident individuals ${OW.residentIndividuals}%, staff ${OW.staff}% and others ${OW.others}% (Q1FY27 presentation). Public shareholding is ${OW.public}%, above the 25% minimum, so the government is not forced to sell. A future QIP or government share sale (offer for sale) is the main supply risk; none was announced by 30-Sep-2026 in our sources.` },
    ...base.blocks,
    { callout: '**Gap:** named holders above 1% other than the government (for example, LIC inside the insurance companies\' 4.55%) were not captured from the Jun-2026 pattern.' },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a government-appointed team, a new MD in 2026, and the usual PSU trade-offs',
  blocks: [
    { p: 'Canara\'s MD & CEO and executive directors are appointed by the government for fixed terms, and the board includes government and RBI nominees. The top job changed hands in 2026: the Q4FY26 call (11-May-2026) was introduced with Hardeep Singh Ahluwalia as MD & CEO, and the Q1FY27 call (27-Jul-2026) with Brajesh Kumar Singh as MD & CEO and Mr Ahluwalia as an executive director; we could not find the appointment order (gap). Executive directors on both calls: Bhavendra Kumar, S. K. Majumdar and Sunil Kumar Chugh. The new MD said he came from a bank where NIM was 3.32% and that his focus is efficiency and deposit mix.' },
    { verdicts: [
      ['Owner', 'Moderate', GV.promoter, 'The state is a stable owner but sets dividend, wage and lending priorities (priority sector, government schemes) that are not always the minority holder\'s.'],
      ['Management and succession', 'Moderate', 'Fixed-tenure, government-appointed MDs; a change in 2026; Q1FY27 ROA (1.04%) and ROE (18.31%) ran ahead of FY27 guidance (1.01-1.05%, 16.5%).', 'Competent and conservative; strategy can shift with each MD.'],
      ['Capital allocation', 'Moderate', 'One QIP (₹2,500 cr, FY22) in five years; 20% payout; sold down Canara Robeco and Canara HSBC Life in their IPOs (₹1,930 cr gain) while keeping 38% / 36.5%.', 'Sensible; the next test is how ECL and growth are funded.'],
      ['Disclosure', 'Strong', 'Quarterly NPA movement, sector NPAs, SMA, NCLT, rating mix, investment book, guidance vs actuals table.', 'Better than many PSU peers.'],
      ['Regulatory record', 'Not assessed', 'RBI penalties and auditors\' qualifications not reviewed (annual reports not read).', 'Gap.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Q4FY26 and Q1FY27 calls and presentations; GAM Research' },
    { callout: '**Our view (Governance AMBER):** no finding of wrongdoing in our sources and good disclosure. We mark it amber for what any state-owned bank carries: management changes on the government\'s timetable, policy-driven lending and dividends, and the possibility of share issues or government sales that minority holders do not control.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: flat profit to FY29E, slightly below the street on FY28E',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (standalone)', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'Net advances (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Advances growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'NII ÷ average advances (%)', ref: 'fin.nim', fmt: 'pct' }, { name: 'Other income (₹ cr)', ref: 'fin.otherIncome', fmt: 'num' }, { name: 'Operating expenses (₹ cr)', ref: 'fin.opex', fmt: 'num' },
      { name: 'Provisions (₹ cr)', ref: 'fin.provisions', fmt: 'num' }, { name: 'Credit cost (% avg advances)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA on total assets (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in (standalone); GAM estimates. The engine\'s cost-to-income leaves other income out of income, so we do not show it here; reported-basis cost-to-income is in the ROA tree chapter.' } },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (estimates standing on 30-Sep-2026)', head: ['Metric', 'GAM', 'Street', 'Source of street figure'], wide: [3], rows: [
      ['FY27E EPS (₹)', '{{F.eps.0|n2}}', `${n1(CONS.plEps.FY27E)}; guidance ₹20`, 'PL Capital (28-Jul-2026); Q1FY27 presentation'],
      ['FY28E EPS (₹)', '{{F.eps.1|n2}}', n1(CONS.plEps.FY28E), 'PL Capital (28-Jul-2026)'],
      ['FY27E / FY28E net profit (₹ cr)', '{{F.pat.0|num}} / {{F.pat.1|num}}', `${n0(CONS.plPat.FY27E)} / ${n0(CONS.plPat.FY28E)}`, 'PL Capital'],
      ['FY27E / FY28E NII (₹ cr)', '{{F.nii.0|num}} / {{F.nii.1|num}}', `${n0(CONS.plNii.FY27E)} / ${n0(CONS.plNii.FY28E)}`, 'PL Capital'],
      ['ROE FY27E / FY28E (%)', '{{F.roe.0|pct}} / {{F.roe.1|pct}}', `${CONS.plRoae.FY27E} / ${CONS.plRoae.FY28E} (PL); ${CONS.moslRoe.FY27E} (MOSL FY27E)`, 'PL Capital; Motilal Oswal (27-Jul-2026)'],
    ], source: 'Broker notes of 27/28-Jul-2026. No consensus dated on or before 30-Sep-2026 was available to us (gap).' } },
    { callout: '**Where we differ:** on FY27E we are close to PL Capital (EPS within ~2%); on FY28E we are ~7% lower because we start ECL provisioning (~10bp) and expect treasury and recovery income to fade. The bigger difference with the street is the multiple (next chapters).' },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: mostly Buy, targets ₹${n0(tpLo)}-${n0(tpHi)}, median ₹${n0(tpMed)}`,
  blocks: [
    { p: `After Q1FY27, Motilal Oswal kept Buy at ₹160 (1.1x Mar-28E adjusted book plus ₹13 a share for subsidiaries) and PL Capital upgraded to Buy at ₹150 (1.0x Mar-28E adjusted book), arguing that NIM has bottomed and ECL is manageable. After Q4FY26, BOB Capital Markets had Buy at ₹158, Elara Accumulate at ₹140 and Morgan Stanley Underweight at ₹103. The median of these ${ST.length} targets is ₹${n0(tpMed)}, ${pc((tpMed / price - 1) * 100)} above the 30-Sep close of ₹${n1(price)}. PL Capital's note of 28-Jul-2026 shows the stock at ₹127 with a 52-week range of ₹103-162.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: [
      ['~1x book for an 18% ROE bank is cheap', 'Motilal Oswal, PL Capital, BOBCAPS', 'Cheap against FY26 ROE; less so against the 13-15% we forecast after ECL and lower other income.'],
      ['NIM has bottomed; bulk deposits reprice lower', 'PL Capital', 'Plausible; we hold NIM flat rather than build in a recovery.'],
      ['Lowest NIM, low CASA, profit leaning on non-core income', 'Morgan Stanley (Underweight)', 'Agree on the facts; that is why we forecast flat profit.'],
      ['Subsidiaries add value (₹13 a share)', 'Motilal Oswal', `We get ~₹${n0(X.sotpAdd)} at market less 20%; it is already in the price history the house rule uses.`],
    ], source: 'PL Capital (28-Jul-2026), Investment Guru India summary of Motilal Oswal (28-Jul-2026), multibagg.ai (12-May-2026), Trendlyne; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };

// Five-Star Business Finance report, part 5: ownership (Jun-2026), management and governance, forecasts vs the
// street, street view and critiques.
const X = require('./FIVESTAR.ctx');
const { C, D, F, n0, n1, n2, pc, price, ST, CONS, mosl } = X;
const OW = D.ownership, GV = C.governance;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `In Jun-2026 the promoter category (the founder and CMD, Lakshmipathy Deenadayalan, and family) held ${OW.promoter}%, foreign investors ${OW.fii}%, domestic institutions ${OW.dii}% and retail and others ${OW.public}% through ${n0(OW.shareholders)} shareholders. The promoter line fell from 26.5% (Jun-2024) to 21.6% (Sep-2024) and 18.6% (Sep-2025); the second step is the exchanges' approval (Aug-2025) to reclassify Matrix Partners and Peak XV entities out of the promoter group. We found no filing that explains the first step and do not call it a sale. The bigger shift is foreign to domestic: FIIs held 58.8% in Mar-2025 and ${OW.fii}% in Jun-2026, while domestic institutions went from 9.1% to ${OW.dii}%.` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Shareholding, 30-Jun-2026', head: ['Holder', '% of shares', 'Comment'], rows: [
      ['Promoter and group (CMD and family)', `${OW.promoter.toFixed(2)}%`, '18.39% on the company\'s fully diluted basis'],
      ['Foreign portfolio investors and foreign corporates', `${OW.fii.toFixed(2)}%`, 'At Mar-2026: FPIs 33.2%, foreign corporate bodies 15.3% (pre-IPO investors among them)'],
      ['Domestic institutions (mutual funds, AIFs, insurers)', `${OW.dii.toFixed(2)}%`, 'Mutual funds 17.6% fully diluted (Jun-2026)'],
      ['Retail and others', `${OW.public.toFixed(2)}%`, `${n0(OW.shareholders)} shareholders; employees ~1.9% fully diluted`],
    ], source: 'BSE shareholding pattern via Screener.in (Jun-2026); Q1FY27 presentation p8; Annual Report FY2025-26 p76' } },
    { callout: '**So what:** this is an institutionally owned company with a founder holding under a fifth. Remaining pre-IPO foreign holders can still sell (an overhang that has been absorbed by domestic funds so far). Low promoter ownership is common for PE-built NBFCs; it puts more weight on board quality.' },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a founder-led company with clean audits; a CEO exit, high CMD pay and board turnover keep it AMBER',
  blocks: [
    { p: `Five-Star is run by its founder-CMD Lakshmipathy Deenadayalan (MD since 2012) and Srikanth Gopalakrishnan, Joint MD & CFO. ${GV.ceoExit} The CMD has since said he will be "on the operational front as MD", with each department under a named head; the Q1FY27 deck lists ~20 senior managers. The board has five independent directors out of eight, but it is turning over: one independent left in April 2026 at the end of her term, another leaves on 27-Jul-2026 after ten years, and two joined in 2026.` },
    { verdicts: [
      ['Promoter and group', 'Moderate', 'Founder-CMD with 18.6%; built the model over two decades.', 'Aligned, but a small stake for the control he exercises.'],
      ['Management depth and continuity', 'Weak', 'JMD & CEO resigned Aug-2025 without a stated reason in the annual report; CMD resumed operational control.', 'Key-person risk on the CMD and JMD & CFO.'],
      ['Related-party dealings', 'Strong', 'No subsidiaries; no material related-party business; warrants at ₹770 to the CMD and JMD & CFO (Oct-2024).', 'Clean.'],
      ['Board independence', 'Moderate', '5 of 8 independent; most committees chaired by independents; two independents left and two joined in 2026.', 'Adequate; watch the new members.'],
      ['Pay', 'Weak', `${GV.pay}.`, 'High relative to staff, though flat for two years.'],
      ['Audit, regulators, penalties', 'Strong', 'Deloitte unmodified; nil RBI divergences (company); no penalties or strictures.', 'Clean.'],
      ['Dividends and capital', 'Moderate', 'First dividend for FY25 (₹2, ~5% payout); CRAR ~52%.', 'Capital is under-used; payout low.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard (overall: AMBER)', source: 'Annual Report FY2025-26 (directors\' report, annexures, corporate governance report); Q1FY27 presentation p14, p18-19; Q1FY27 call' },
    { callout: '**Our view: AMBER.** Nothing in the accounts worries us; the concerns are about people: a CEO exit in the middle of the stress year, pay concentrated at the top, and a board in transition. None is a red flag on what we know.' },
  ],
};

const moslBook = mosl ? 670 / 2.0 : null; // Motilal Oswal 27-Jul-2026: ₹670 on 2.0x Mar-28E book
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: EPS +8% in FY27, then ~20% a year; book value in line with Motilal Oswal\'s',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'AUM (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'AUM growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'NIM on average AUM (%)', ref: 'fin.nim', fmt: 'pct' }, { name: 'Cost-to-income (%)', ref: 'fin.costToIncome', fmt: 'pct' }, { name: 'Pre-provision profit (₹ cr)', ref: 'fin.ppop', fmt: 'num' },
      { name: 'Credit cost (% avg AUM)', ref: 'fin.creditCost', fmt: 'n2' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'EPS growth (%)', ref: 'fin.epsGrowth', fmt: 'pct' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA on total assets (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in; GAM estimates. Payout 5.5%.' } },
    { p: `We could not read any broker's full forecast tables (Motilal Oswal's notes are behind a login) and found no dated consensus EPS (gap). One check is possible: Motilal Oswal's ₹670 target (27-Jul-2026) on 2.0x Mar-28E book implies FY28E book of ~₹${n0(moslBook)} a share; ours is ₹${n1(F.bvps[1])}. Book value is the input that matters for a P/B target, and on it we agree. On guidance, we sit at the bottom of the 18-20% growth range for FY27 and in the middle of the credit-cost ranges.` },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: thin coverage, positive; Motilal Oswal ₹${mosl.tp}, median of standing targets ₹${n0(CONS.medianTp)}`,
  blocks: [
    { p: `Coverage of Five-Star is thin in the sources we could reach. Motilal Oswal (Buy) has followed it through the cycle: ₹930 (Feb-2025), ₹800 (Jul-2025), ₹590 (Jan-2026), ₹600 at 1.8x Mar-28E book (Jun-2026), ₹670 at 2.0x (27-Jul-2026) and ₹${mosl.tp} on 11-Sep-2026 ("emerging from the stress cycle, poised for growth acceleration"). HDFC Securities' retail desk recommended it in May-2026 with a ₹515 base target, reached in June. ICICI Securities' last target we found (Hold, ₹650) is from Jul-2025. Standing targets: median ₹${n0(CONS.medianTp)} (${pc((CONS.medianTp / price - 1) * 100)}); Trendlyne's consensus was ~₹${n0(CONS.trendlyneConsensusTp)} on 19-Jul-2026.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: [
      ['The stress cycle is over; growth re-accelerates', 'Motilal Oswal (Sep-2026)', 'Flows say yes; the stock of bad loans and ROE have not turned yet. We model growth at the bottom of guidance.'],
      ['Single product, single region: FY26 can repeat', 'Bear case; FY26 itself', 'Agree it can; the collateral limits the loss. Bear case: credit cost ~2.4%, target {{scen.bear.tp|inr}}.'],
      ['Yields keep falling and opex keeps rising', 'Analysts on the Q1FY27 call', 'Agree for FY27: our NIM falls and cost-to-income rises in FY27E.'],
      ['Too much capital: ROE capped at mid-teens', 'Analysts on the Q1FY27 call', 'Agree: our ROE is {{F.roe.0|pct}}-{{F.roe.2|pct}}; upside if leverage rises faster.'],
    ], source: 'Broker summaries (Trendlyne, DSIJ, HDFC Sky; Jun-Sep 2026); Q1FY27 call; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };

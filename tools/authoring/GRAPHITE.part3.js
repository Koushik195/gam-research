// Graphite India report, part 3: electrode economics and our build, the treasury, and the competitive-advantage scorecard.
const X = require('./GRAPHITE.ctx');
const { C, D, F, n0, n1, bld, Q1, QS, ebSep, shares, MULT, nc27, GT, GTADJ, q26 } = X;
const FX = 95; // Rs/USD used only to translate EBITDA per tonne for the reader (Emkay notes use ~95-96 in Aug-Sep 2026)
const q = id => QS.find(r => r.q === id);
const E = D.street.emkayEstimates;

const economics = {
  id: 'economics', nav: 'Electrode economics', kicker: 'The spread', title: 'The spread is the story: EBITDA of ~USD300 a tonne a year ago, ~USD780 in Q1FY27; we assume ~USD900-950 in FY28-29E',
  blocks: [
    { p: `GIL does not publish volumes or prices, so we work from capacity, utilisation and broker estimates. With 80,000 t at 97-104% utilisation, electrode output is roughly 78,000-83,000 t a year. Emkay puts Q1FY27 realisation at ~USD3,728 a tonne (flat on the quarter) and adjusted EBITDA at USD781 a tonne against USD300 a year earlier: the gain came from fixed costs spread over more tonnes and cheaper power, not from price. Needle coke (Emkay: ~USD1,375 a tonne in FY26) and power are the big costs; management says power use at Durgapur is down to ~3,500 kWh a tonne and expects further cost cuts in FY28. On the price side, GrafTech has announced increases of 30% or more after closing its Mexico plant; GIL's management says these are "announcements rather than confirmations" until contracts are signed.` },
    { exhibit: { type: 'table', title: 'Recent quarters (consolidated, ₹ crore)', head: ['', 'Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Revenue', ...['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'].map(k => n0(q(k).consRev))],
      ['Operating EBITDA (Screener)', ...['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'].map(k => n0(q(k).ebitdaScreener))],
      ['  of which GrafTech fair-value loss', '–', '–', '–', '−242', '–'],
      ['Inventory write-down at quarter end', '77', '–', '77', '47', '24'],
      ['Utilisation (standalone)', '82%', '–', '–', '104%', '97%'],
      ['Other income', ...['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'].map(k => n0(q(k).otherIncome))],
      ['Net profit', ...['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'].map(k => n0(q(k).pat))],
    ], source: 'Screener.in; Q4FY26 (28-May-2026) and Q1FY27 (4-Aug-2026) presentations. Q2FY26 write-down and utilisation not disclosed in the presentations we hold.' } },
    { exhibit: { type: 'table', title: 'Our revenue build (₹ crore)', head: ['', 'FY26', ...F.years], rows: [
      ['Graphite and Carbon', n0(X.A26.geRev), ...bld.map(r => n0(r.ge))],
      ['Steel (Powmex)', n0(X.A26.steelRev), ...bld.map(r => n0(r.st))],
      ['Others (net of inter-segment)', n0(X.A26.consRev - X.A26.geRev - X.A26.steelRev), ...bld.map(r => n0(r.ot))],
      { hl: true, cells: ['**Revenue**', `**${n0(X.A26.consRev)}**`, ...bld.map(r => `**${n0(r.sum)}**`)] },
      ['Operating EBITDA', '202', ...F.ebitda.map(n0)],
      ['EBITDA margin', '7.1%', ...F.ebitdaMargin.map(v => n1(v) + '%')],
      ['Emkay EBITDA (15-Sep-2026)', '201', ...E.ebitda.map(n0)],
    ], source: 'Q4FY26 presentation (FY26 segments); GAM estimates; Emkay NDR note (15-Sep-2026). The reasoning for each line is in the Excel model\'s Assumptions sheet.' } },
    { bullets: [
      `**Volume:** utilisation is already near full, so growth needs the new 13,000 t phase (due by Q4 FY27): graphite and carbon revenue +12% in FY27E (mostly Q1's run-rate), +15% in FY28E (volume +12%, price +3%), +8% in FY29E.`,
      `**Price:** we assume only ~3% and ~2% realisation gains in FY28-29E, close to Emkay's base case (USD3,800 a tonne in FY28) and far from its bull case (USD4,940). If the 30% increase sticks, our numbers are too low.`,
      `**Margin:** 15% / 20% / 21% (₹${F.ebitda.map(n0).join(' / ')} cr). At ~₹${FX}/USD and ~85,000-95,000 t, FY28E is ~USD${n0(F.ebitda[1] * 1e7 / 90000 / FX)} of EBITDA a tonne (all businesses), against USD781 in Q1FY27 and Emkay's USD1,042 base case.`,
      `**Sensitivity:** each 1 point of FY28E margin is ~₹${n0(F.sales[1] / 100)} cr of EBITDA, or ~₹${n0(F.sales[1] / 100 * MULT.base / shares)} a share at ${MULT.base}x.`,
    ] },
  ],
};

const treasury = {
  id: 'treasury', nav: 'The treasury', kicker: 'Treasury', title: `₹${n0(C.q1fy27.netCash)} cr of net cash at Jun-2026: about ₹${n0(C.q1fy27.netCash / X.SH)} a share, run as a portfolio`,
  blocks: [
    { p: `The cash pile is the legacy of FY18-19. At Mar-2026 investments were ₹${n0(C.investments.totalMar26)} cr (₹${n0(C.investments.fvtplMar26)} cr at fair value through profit). ${C.investments.funds} ${C.investments.otherQuoted} ${C.investments.nse} Other income built on this was ₹438 cr in FY25 (fair-value gains ₹336 cr) and ₹174 cr in FY26 (interest ₹70 cr, net fair-value gains ₹47 cr after the GrafTech loss, FX ₹29 cr). We forecast ₹${F.otherIncome.map(n0).join(' / ')} cr in FY27-29E (a ~6.5-7% portfolio return, falling as capex uses cash) and no GrafTech gain or loss.` },
    { exhibit: { type: 'table', title: 'How we count the treasury in the target', head: ['Item', '₹ crore', 'How'], wide: [2], rows: [
      ['Cash + investments − borrowings, Mar-2026', n0(q26.cash + q26.inv - q26.debt), 'Balance sheet (company: ₹3,767 cr)'],
      ['Net cash at Sep-27E (½ Mar-27E + ½ Mar-28E)', n0(nc27), 'Model: after capex, dividends and working capital'],
      ['GrafTech at Emkay\'s 15-Sep-2026 value', n0(GT.emkayValue15Sep), '9.79% stake'],
      ['Less 20% (listed stake inside an operating company, PLAYBOOK §7c)', n0(-GT.emkayValue15Sep * 0.2), ''],
      ['Less GrafTech book already inside net cash', n0(-GT.bookMar26), 'Mar-2026'],
      { hl: true, cells: ['**GrafTech adjustment in the target**', `**${n0(GTADJ)}**`, `₹${n1(GTADJ / shares)} a share`] },
    ], source: 'AR FY26 note 7; Emkay NDR note (15-Sep-2026); GAM. We keep the rest of the portfolio (including the unlisted NSE shares and the Escorts and Sumitomo holdings, which are treasury, not strategic stakes) at book.' } },
    { callout: `**So what:** the treasury gives a floor (~₹${n0(nc27 / shares)} a share of net cash at Sep-27E) and pays a decent return, but it is not idle cash: the FY26 GrafTech loss shows it can lose money, and the anode plan could absorb most of it. We value it at book and do not credit any return above that.` },
  ],
};

const SOWHAT = [
  'Keeps GIL in the small club that can sell UHP electrodes outside China; does not protect the price.',
  'Lets it earn something at the bottom; did not stop near-zero underlying EBITDA in FY25.',
  'The reason earnings swing so much; there is no premium product that escapes the cycle.',
  'Survival and optionality; also the reason ROE is low.',
  'Could matter by FY30; nothing to value yet.',
];
const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: scale, cost and a fortress balance sheet, but no pricing power',
  blocks: [
    { verdicts: D.moat.map(([a, v, e], i) => [a, v, e, SOWHAT[i]]), head: ['Source of advantage', 'Verdict', 'Evidence', 'So what'], title: 'Advantage scorecard', source: 'Company presentations, AR FY26, Emkay notes as cited; GAM' },
    { callout: '**Honest verdict:** there is no moat in the sense of pricing power. GIL is a survivor with a cost and balance-sheet edge in a cyclical, concentrated industry. That edge shows up as staying power through bad years and as share gains when weaker rivals close (as GrafTech has just done in Mexico), not as stable margins.' },
  ],
};

module.exports = { economics, treasury, moat };

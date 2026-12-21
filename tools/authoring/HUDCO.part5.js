// HUDCO report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street, street view.
const X = require('./HUDCO.ctx');
const { C, D, F, n0, n1, n2, ST, tpHi, tpLo, streetEps, fy26Core, eps26Core } = X;
const OW = D.ownership, GV = C.governance;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `In Jun-2026 the President of India (the central government) held ${OW.promoterGroup}%: 54.27% through the Ministry of Housing & Urban Affairs and 20.73% through the Ministry of Rural Development, consolidated under MoHUA on 23-Sep-2026 on DIPAM's direction. The government listed HUDCO in 2017 (selling 10.19%) and sold 8% in Jul-2021 and ~7% in Oct-2023, which took it to 75%, the most a promoter can hold under the 25% public-float rule. Domestic institutions held ${OW.dii}% (LIC alone 7.26%), foreign investors ${OW.fii}%, and ${OW.shareholders.toLocaleString('en-IN')} public shareholders ${OW.public}%. No shares have been issued since listing; the count is 200.19 crore.` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Largest named shareholders, 30-Jun-2026', head: ['Holder', '% of shares'], rows: OW.holders.slice().sort((a, b) => b[1] - a[1]).map(([h, v]) => [h, `${v.toFixed(2)}%`]), source: 'Q1FY27 presentation (top 10 shareholders); BSE shareholding pattern via Screener.in' } },
    { callout: '**So what:** government control means no credit-crisis risk of the private kind (HUDCO borrows like the sovereign) and a steady 30%+ payout under DIPAM rules. It also means the government decides strategy (it uses HUDCO for its own schemes, such as the ₹20,000 cr PMAY-U bonds), it can sell more shares (down to 51%), and foreign ownership is tiny (2.4%), so the stock trades with retail and PSU sentiment: it rose ~4.5x between Sep-2023 and Jul-2024 (₹73 to ₹334, weekly closes) and has halved since.' },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: an ex-REC team, a government board, and policy-driven lending',
  blocks: [
    { p: `${GV.cmd}; ${GV.df}; ${GV.dcp}. The CMD and finance director both came from REC, the power-sector lender whose growth model HUDCO is now copying. As a central public-sector enterprise HUDCO's board is appointed by the government (government nominee and independent directors), its statutory auditor (${GV.auditor}) is appointed by the Comptroller and Auditor General, and its performance is graded under an annual MoU with the ministry (${GV.mouRating}).` },
    { verdicts: [
      ['Owner alignment', 'Moderate', '75% government; minority holders get the same dividend; but the owner also uses HUDCO for policy (PMAY-U bonds, scheme lending).', 'Profit is one goal among several.'],
      ['Management quality', 'Good', 'Delivered sanctions 7x and the book 2x in three years; NPAs cleaned up; new funding sources (perpetuals, 54EC, KfW, swap window).', 'Execution has been strong; the FCNR loss was a lapse in risk management.'],
      ['Disclosure', 'Moderate', 'Quarterly decks with margins incl./excl. EBR, borrowing mix, NPA pool; but no state-wise exposure, no sub-sector book, Stage 2 not discussed in decks.', 'The biggest risk (state concentration) is the least disclosed.'],
      ['Capital allocation', 'Moderate', 'Payout at the DIPAM 30% minimum; growth funded by leverage; no equity raised; JVs being exited.', 'Sensible, but leverage is rising fast.'],
      ['Related parties', 'Moderate', 'Loans to central and state government entities are, in effect, loans to the owner\'s family.', 'Arm\'s-length pricing is hard to verify.'],
      ['Succession and tenure', 'Moderate', 'CMDs are appointed for fixed terms by the government; strategy can change with the CMD.', 'The current growth push is tied to the current team.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY2025-26; company presentations and calls; GAM Research' },
    { callout: '**Our view:** governance is typical of a well-run central PSU: clean accounts, regular dividends, an owner that can lend its credit rating and also its agenda. The disclosure gap that matters is state-wise exposure; with 74% of loans with 20 borrowers, investors cannot see how much rides on any one state.' },
  ],
};

const cmpRow = (label, ours, street, src) => [label, ours, street, src];
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: EPS ~₹18 / ₹20 / ₹23 for FY27-29E, ROE ~16-17%, slightly below the last street numbers',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts', x: 'fin.labels', from: 'FY23', to: 'FY29E', rowsRef: [
      { name: 'Loan book (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Loan growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'NIM (%)', ref: 'fin.nim', fmt: 'pct' }, { name: 'Cost-to-income (%)', ref: 'fin.costToIncome', fmt: 'pct' }, { name: 'Pre-provision profit (₹ cr)', ref: 'fin.ppop', fmt: 'num' },
      { name: 'Credit cost (% avg loans)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'EPS growth (%)', ref: 'fin.epsGrowth', fmt: 'pct' }, { name: 'Dividend per share (₹)', ref: 'fin.dps', fmt: 'n2' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA on total assets (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: `Company, Screener.in (patched); GAM estimates. FY26 reported EPS ₹20.15 incl. the DTL write-back and FX loss; ₹${n1(eps26Core)} before both. Book on common equity (perpetuals as debt).` } },
    { p: `FY27E profit of ₹{{F.pat.0|num}} cr is {{F.patGrowth.0|pct}} on reported FY26 but +${Math.round((F.pat[0] / fy26Core - 1) * 100)}% on FY26 before one-offs. Q1FY27 earned ₹851 cr; our year needs ~₹${n0((F.pat[0] - 851) / 3)} cr a quarter for the rest of the year, ${Math.round(((F.pat[0] - 851) / 3 / 851 - 1) * 100)}% above Q1, on a loan book that grows ~₹10,000 cr a quarter. Our figure is after ~₹110 cr of perpetual coupons, which HUDCO will show below the profit line. From FY28E, EPS grows ~14-15% a year: the book grows, the margin stabilises, and the tax rate is lower.` },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (last estimates before 30-Sep-2026)', head: ['Metric', 'GAM', 'Street', 'Source of street figure'], wide: [3], rows: [
      cmpRow('FY27E PAT (₹ cr)', '{{F.pat.0|num}}', n0(streetEps.shkPatFY27), 'Sharekhan (19-Feb-2026)'),
      cmpRow('FY28E PAT (₹ cr)', '{{F.pat.1|num}}', n0(streetEps.shkPatFY28), 'Sharekhan'),
      cmpRow('FY27E / FY28E EPS (₹)', '{{F.eps.0|n2}} / {{F.eps.1|n2}}', `${n1(streetEps.shkFY27)} / ${n1(streetEps.shkFY28)}`, 'Sharekhan; Nov-2025 note had 20.4 / 24.8'),
      cmpRow('FY28E book per share (₹)', '{{F.bvps.1|n1}} (common equity)', '~139', 'Sharekhan implied: ₹195 ÷ 1.4x FY28E book (likely incl. perpetuals)'),
      cmpRow('ROE FY27E / FY28E', '{{F.roe.0|pct}} / {{F.roe.1|pct}}', '16.3% / 17.2%', 'Sharekhan'),
      cmpRow('NIM', '{{F.nim.0|pct}} (on avg loans)', '3.0-3.1%', 'Sharekhan (company basis, on earning assets)'),
      cmpRow('Loan growth', '+{{F.aumGrowth.0|pct0}} / +{{F.aumGrowth.1|pct0}}', '~25% a year FY25-28E', 'Sharekhan; DAM Capital (Aug-2025) ~25%'),
    ], source: 'Sharekhan stock updates (21-Nov-2025, 19-Feb-2026); DAM Capital via BusinessToday (22-Aug-2025). No estimate dated after the Q1FY27 results was found (gap).' } },
    { callout: '**Where we differ:** we are ~2% below Sharekhan on FY27E profit and ~9% below on FY28E. The gap is margin: their 3.0-3.1% NIM was set before Q1 showed 2.72%; we hold the spread near 1.9-2.0% and let NIM fall with leverage. We also charge the perpetual coupon and assume no provision write-backs. Their estimates are seven months old and predate the Q1 spread compression.' },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: thin, dated and bullish; targets ₹${n0(tpLo)}-${n0(tpHi)}`,
  blocks: [
    { p: `Coverage of HUDCO is thin. We found two broker notes current on 30-Sep-2026, both from 19-Feb-2026 (after Q3FY26): Mirae Asset Sharekhan (Buy, ₹260; "trades at 1.4x FY2028 BV") and HDFC Securities retail research (Buy, base ₹223, bull ₹248; method not visible to us). Older: Sharekhan (21-Nov-2025, Positive, ₹270) and DAM Capital's initiation (22-Aug-2025, Buy, ₹280 on 13x FY27E EPS). We found no note after the Q1FY27 results or after the stock's 18% fall in Aug-Sep 2026. Fewer than two current notes disclose a valuation method; the only one that does frames the stock on P/B.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: D.critiques.map(r => [r[0], r[1], r[2]]), source: 'Q1FY27 call; broker notes; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };

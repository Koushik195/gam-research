// IREDA report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street, street view and
// critiques.
const X = require('./IREDA.ctx');
const { C, D, F, n0, n1, n2, pc, price, mcap, CUR, SE, icici, hdfc, tpHi, tpLo } = X;
const OW = D.ownership, GV = C.governance, SH = X.M.shareholding;
const shPeak = Math.max(...SH.rows['No. of Shareholders']);

const ownership = base => ({
  ...base,
  blocks: [
    { p: `In Jun-2026 the government held ${OW.promoter}% (75% from the IPO until the June 2025 QIP diluted it; it has sold nothing since the IPO's offer for sale). Retail and other holders owned ${OW.public}% through ${(OW.shareholders / 1e5).toFixed(1)} lakh shareholders (down from a peak of ${(shPeak / 1e5).toFixed(1)} lakh); foreign investors ${OW.fii}% and domestic institutions only ${OW.dii}%. For a company worth ~₹${n0(Math.round(mcap / 100) * 100)} cr that is very little institutional ownership: IREDA is a retail stock. Domestic institutions bought ~3% in the QIP and have trimmed since.` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Shareholding, 30-Jun-2026', head: ['Holder', '% of shares', 'Comment'], wide: [0, 2], rows: [
      ['Government of India (MNRE)', `${OW.promoter.toFixed(2)}%`, '~201.6 cr shares; may dilute to 68% in the approved QIP'],
      ['Foreign portfolio investors', `${OW.fii.toFixed(2)}%`, ''],
      ['Domestic institutions (mutual funds, insurers)', `${OW.dii.toFixed(2)}%`, 'Mostly QIP allottees'],
      ['Retail and others', `${OW.public.toFixed(2)}%`, `${n0(OW.shareholders)} shareholders`],
    ], source: 'BSE shareholding pattern via Screener.in (Jun-2026)' } },
    { callout: '**So what:** with institutions at ~5%, the price is set by retail investors, which helps explain both the 2024 surge (to 5.8x forward book) and the steady de-rating since. A broader institutional base would need either index inclusion at a larger free float or a QIP sold mainly to institutions, as in June 2025.' },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a CMD vacancy, an under-strength board and two frauds; disclosure is decent',
  blocks: [
    { p: `${GV.cmd}. IREDA is a Navratna company with a board appointed by the government. The FY26 annual report records that the board did not have the required number of independent directors, a recurring problem at government companies because only the ministry can fill the seats. The statutory auditors' opinion on FY26 was unmodified. Disclosure is good on the loan book (sector, borrower type, states), stages and funding, but there are no published call transcripts, Stage 2 is disclosed only annually and the borrowers behind new NPAs are rarely named.` },
    { verdicts: [
      ['Owner', 'Strong', 'Government of India (71.76%) through MNRE; AAA support; policy mandate.', 'Underpins the funding; owner sets dividends and appointments.'],
      ['Management continuity', 'Moderate', 'CMD Pradip Kumar Das to 30-Jun-2026; CFO Dr Bijay Kumar Mohanty holds additional charge since 1-Jul-2026.', 'Decisions on growth and capital may wait for a permanent CMD.'],
      ['Board independence', 'Weak', 'AR FY26: fewer independent directors than the listing rules require.', 'A compliance gap the company cannot fix itself.'],
      ['Risk controls', 'Moderate', 'Gensol and Hetero frauds and a forged guarantee in FY26; new Entity Appraisal and Stressed Asset Management divisions; Profin portal (Jul-2026).', 'Improving after the losses.'],
      ['Dividends and capital', 'Moderate', 'First dividend for FY26 (20% payout, set by DIPAM); two equity raises in 30 months; another approved.', 'Minorities follow the government\'s choices.'],
      ['Disclosure', 'Moderate', 'Detailed annual notes; quarterly loan mix and NPA movement; no transcripts.', 'Better than most government lenders on the book; thin on guidance.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; company presentations; NSE filings' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: EPS +6% in FY27, then ~17% a year; well below the street on growth, close on returns',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts', x: 'fin.labels', from: 'FY23', to: 'FY29E', rowsRef: [
      { name: 'Loans (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Loan growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'NIM on average loans (%)', ref: 'fin.nim', fmt: 'pct' }, { name: 'Pre-provision profit (₹ cr)', ref: 'fin.ppop', fmt: 'num' },
      { name: 'Credit cost (% avg loans)', ref: 'fin.creditCost', fmt: 'n2' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'Dividend per share (₹)', ref: 'fin.dps', fmt: 'n2' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA on total assets (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in; GAM estimates. Payout 20%; no new equity.' } },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (estimates standing on 30-Sep-2026)', head: ['Metric', 'GAM', 'ICICI Securities (4-Aug-2026)', 'HDFC Securities (12-Feb-2026)'], rows: [
      ['FY27E EPS (₹)', '{{F.eps.0|n2}}', n1(SE.icici.eps.FY27E), n1(SE.hdfcsec.eps.FY27E)],
      ['FY28E EPS (₹)', '{{F.eps.1|n2}}', n1(SE.icici.eps.FY28E), n1(SE.hdfcsec.eps.FY28E)],
      ['FY27E / FY28E net profit (₹ cr)', '{{F.pat.0|num}} / {{F.pat.1|num}}', `${n0(SE.icici.pat.FY27E)} / ${n0(SE.icici.pat.FY28E)}`, `${n0(SE.hdfcsec.pat.FY27E)} / ${n0(SE.hdfcsec.pat.FY28E)}`],
      ['FY28E book per share (₹)', '{{F.bvps.1|n1}}', `${n1(SE.icici.bvps.FY28E)} (no dividend assumed)`, `${SE.hdfcsec.abv.FY28E} (adjusted book)`],
      ['Loan growth FY27E / FY28E', '{{F.aumGrowth.0|pct}} / {{F.aumGrowth.1|pct}}', `${SE.icici.loanGrowth.FY27E}% / ${SE.icici.loanGrowth.FY28E}%`, SE.hdfcsec.loanCagr],
      ['Provisions FY27E / FY28E (₹ cr)', '{{F.provisions.0|num}} / {{F.provisions.1|num}}', `${n0(SE.icici.provisions.FY27E)} / ${n0(SE.icici.provisions.FY28E)}`, 'n.d.'],
      ['ROE FY27E / FY28E', '{{F.roe.0|pct}} / {{F.roe.1|pct}}', `${SE.icici.roe.FY27E}% / ${SE.icici.roe.FY28E}%`, `RoAA ~${SE.hdfcsec.roaa}%`],
    ], source: 'ICICI Securities result update (4-Aug-2026); HDFC Securities investment idea (12-Feb-2026); GAM estimates. No dated consensus was available (gap).' } },
    { callout: `**Where we differ:** growth. We assume 12% / 15% / 16% loan growth against ICICI Securities' 25% a year, after Q1FY27's 2% quarter and 71% fall in sanctions; HDFC Securities' note predates both the Q4FY26 and Q1FY27 results. Our FY28E EPS is ${n0((1 - F.eps[1] / SE.icici.eps.FY28E) * 100)}% below ICICI Securities' and ${n0((1 - F.eps[1] / SE.hdfcsec.eps.FY28E) * 100)}% below HDFC Securities'. Our credit-cost and ROE assumptions are close to ICICI Securities'. For a P/B valuation the difference matters less: our FY28E book is ${n0((1 - F.bvps[1] / SE.icici.bvps.FY28E) * 100)}% below ICICI Securities' (which assumes no dividend).` },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: thin coverage, two current Buys at ₹${tpLo}-${tpHi}`,
  blocks: [
    { p: `IREDA is thinly covered for its size. On 30-Sep-2026 we found two broker notes from the last eight months: ICICI Securities (Buy, ₹${icici.tp}, cut from ₹180 after Q1FY27) and HDFC Securities (Buy, ₹${hdfc.tp}; bull case ₹156). Both value it on ~2.2-2.3x FY28E book. Older Buy calls at ₹196-198 (Geojit, BP Wealth; early-to-mid 2025) predate the asset-quality shock and are stale. The current targets are ${pc((tpLo / price - 1) * 100)} to ${pc((tpHi / price - 1) * 100)} above the 30-Sep price. Our {{dcf.tp|inr}} is ${n0((1 - X.V.tp / tpLo) * 100)}-${n0((1 - X.V.tp / tpHi) * 100)}% below them: we use a lower multiple (${X.pbMult}x Sep-28E book, set against the government-owned financiers) on a similar book; our lower growth matters less for a P/B value.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 1, 2], rows: D.critiques.map(r => r.map(c => String(c).replace(/Rs ?(?=\d)/g, '₹'))), source: 'Broker notes; annual reports; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };

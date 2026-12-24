// State Bank of India report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street, street view.
const X = require('./SBIN.ctx');
const { C, D, F, fin, n0, n1, pc, ST, tpMed, tpLo, tpHi, QIP } = X;
const OW = D.ownership.jun26, GV = C.governance, SE = D.street.estimates;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `The Government of India owned ${OW.promoters}% of SBI at Jun-2026 (Screener / BSE), down from ${D.ownership.jun25.promoters}% a year earlier after the Jul-2025 QIP (₹${n0(QIP.amountCr)} cr at ₹${QIP.price}). Domestic institutions held ${OW.dii}% (LIC alone 9.49% after it bought ₹5,000 cr of the QIP, PTI), foreign investors ${OW.fii}%, and individuals and others ${OW.public}%. At 55.5% the Government keeps control, and SBI's public float (~44.5%) already exceeds the 25% minimum public shareholding, so there is no forced dilution; any further sale is a policy choice.` },
    ...base.blocks,
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: professional bankers, a government owner',
  blocks: [
    { p: 'SBI is constituted under the State Bank of India Act, 1955. The Government appoints the chairman and managing directors (on the recommendation of the Financial Services Institutions Bureau), names directors to the board, and as majority owner decides on dividends, capital and, through policy, on parts of lending (priority sector, government schemes). Management is drawn from SBI\'s own career bankers; C. S. Setty was chairman at the SBI MF listing (Jul-2026). We found no regulatory action against SBI material to the investment case in the sources we read; SBI\'s annual report (where such penalties are disclosed) could not be fetched (gap).' },
    { verdicts: [
      ['Ownership structure', 'Moderate', 'Government 55.5%; institutions ~37%.', 'Stability and implicit support; minority holders cannot change policy.'],
      ['Management quality', 'Strong', 'Delivered the FY18-FY26 clean-up: GNPA 3.97% (FY22) → 1.47%, ROA ~1.1%.', 'Career management, short CEO tenures by convention.'],
      ['Board and appointments', 'Moderate', 'Chairman and MDs appointed by the Government under the SBI Act.', 'Less independent than a private bank board.'],
      ['Disclosure', 'Strong', 'Quarterly NPA composition, slippage by segment, CASA, NIM, capital ratios; analyst presentations.', 'Among the best for a PSU.'],
      ['Policy risk', 'Moderate', 'Directed lending, government schemes, wage settlements set industry-wide.', 'The core of the PSU discount.'],
      ['Capital allocation', 'Moderate', `Equity raised twice since FY17 (FY18; Jul-2025 QIP at ₹${QIP.price}, ~1.6x book: accretive); payout ~20%; subsidiary stakes monetised (Yes Bank, SBI MF).`, 'Sensible; the Government\'s dividend needs come first.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'State Bank of India Act, 1955; Screener / BSE shareholding; Business Standard, PTI; GAM Research' },
    { callout: '**Our view (AMBER):** we see no accounting or integrity issue. The AMBER is structural: a majority owner whose aims (credit to the economy, dividends, policy) are not always a minority shareholder\'s. It is the reason SBI\'s core bank trades near 1x book while earning a mid-teens ROE.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: profit +15% in FY27E with the SBI MF gain, then +6% and +10%',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (standalone)', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'Net advances (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Advances growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'Other income (₹ cr)', ref: 'fin.otherIncome', fmt: 'num' }, { name: 'Operating expenses (₹ cr)', ref: 'fin.opex', fmt: 'num' }, { name: 'Provisions (₹ cr)', ref: 'fin.provisions', fmt: 'num' },
      { name: 'Credit cost (% avg advances)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'EPS growth (%)', ref: 'fin.epsGrowth', fmt: 'pct' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in; GAM estimates. FY27E includes ~₹7,000 cr pre-tax gain on the SBI MF stake sale.' } },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (standing on 30-Sep-2026)', head: ['Metric', 'GAM (standalone)', 'Street', 'Source'], wide: [3], rows: [
      ['FY27E profit (₹ cr)', '{{F.pat.0|num}}', `${n0(SE.ICICISec.pat27)}-${n0(SE.MOSL.pat27)}`, 'ICICI Securities, Anand Rathi, Motilal Oswal (8-9 Aug-2026)'],
      ['FY28E profit (₹ cr)', '{{F.pat.1|num}}', `${n0(SE.ICICISec.pat28)}-${n0(SE.AnandRathi.pat28)}`, 'Same'],
      ['FY28E EPS (₹)', '{{F.eps.1|n2}}', `${SE.PL.eps28}`, 'PL Capital (8-Aug-2026)'],
      ['FY27E ROE (%)', '{{F.roe.0|pct}}', '15.9', 'Motilal Oswal (company-style basis)'],
    ], source: 'Broker notes as cited; no consensus standing on 30-Sep-2026 was available to us (gap).' } },
    { callout: '**Where we differ:** our FY27E profit is above the street mainly because we include the SBI MF sale gain (~₹5,200 cr after tax), which most August notes did not yet model; without it we are within ~2% of Motilal Oswal. For FY28E we are in the middle of the range.' },
  ],
};

const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: almost all Buys; targets ₹${n0(tpLo)}-${n0(tpHi)}, median ₹${n0(tpMed)}`,
  blocks: [
    { p: `After the Q1FY27 beat (7-Aug-2026) nearly every broker reiterated Buy: Motilal Oswal ₹1,370 (1.5x Mar-28E ABV + ₹352 of subsidiaries), Anand Rathi ₹1,337, ICICI Securities ₹1,300, PL ₹1,200 (1.4x core ABV + ₹257). Bernstein (Market Perform) and Nomura (Neutral) were the cautious voices, both pointing to deposit growth lagging loans; UBS called the stock fairly valued at 1.1x FY28E book. The stock then fell from ~₹1,096 (7-Aug) to ₹959.5 (30-Sep), so by the as-of date the street's targets implied ${pc((tpMed / X.price - 1) * 100)} upside at the median.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: [
      ['Deposit growth (~10%) lags loans; the loan-deposit ratio rises', 'Bernstein, Nomura', 'Agree: it caps growth and NIM; in our model.'],
      ['The stock at ~1.1x FY28E book is fair', 'UBS', 'Close to our view on the whole stock.'],
      ['ROA >1% and ROE ~15% are sustainable', 'Anand Rathi, Emkay', 'Agree on returns; but the market has not paid 1.5x core book for them.'],
      ['Valuation looks full relative to sustainable returns', 'Morgan Stanley', 'Partly: at ~1x core book it is not expensive, just not cheap.'],
    ], source: 'Broker notes and press summaries, 8-12 Aug-2026; GAM Research' } },
    { exhibit: { type: 'table', title: 'Brokers\' targets (dated on or before 30-Sep-2026)', head: ['Broker (date)', 'Rating', 'Target (₹)', 'Method'], rows: ST.filter(s => s.tp).map(s => [`${s.broker} (${sd(s.date)})`, s.rating, n0(s.tp), s.method === 'n/d' ? 'not disclosed' : `${s.method}${s.multiple ? ' ' + s.multiple : ''}${s.on ? ' ' + s.on : ''}`]), source: 'As cited in deep.json; press summaries (Outlook Business, Equentis, Upstox) for brokers whose notes we could not read' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };

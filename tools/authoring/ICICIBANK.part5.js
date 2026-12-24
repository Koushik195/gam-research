// ICICI Bank report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street, street view.
const X = require('./ICICIBANK.ctx');
const { C, D, F, fin, fi, n0, n1, STR, tpMed, tpLo, tpHi } = X;
const GV = C.governance, SE = D.street.streetEstimates;
const S = require('../../data/raw/ICICIBANK/screener.json').shareholding.quarterly;
const jI = S.periods.indexOf('Jun 2026'), shv = k => S.rows[k][jI], mI = S.periods.indexOf('Dec 2025'), mJ = S.periods.indexOf('Mar 2026');

const ownership = base => ({
  ...base,
  blocks: [
    { p: `ICICI Bank has no promoter. In Jun-2026 domestic institutions held ${shv('DIIs')}% and foreign investors ${shv('FIIs')}% of the shares; the government ${shv('Government')}% and individuals and others the rest (${shv('Public')}%), with ${n0(shv('No. of Shareholders'))} shareholders in all. Between Dec-2025 and Mar-2026 the foreign share fell from ${S.rows.FIIs[mI]}% to ${S.rows.FIIs[mJ]}% while "public" rose from ${S.rows.Public[mI]}% to ${S.rows.Public[mJ]}%; a move that size in one quarter looks like a change in how a holder is classified, not selling, in our reading. ICICI Bank's ADRs trade on the NYSE (IBN). Named holders beyond these categories were not sourced (gap).` },
    ...base.blocks,
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: widely held, well disclosed; one RBI-directed provision on record',
  blocks: [
    { p: `Sandeep Bakhshi is MD & CEO; he presented the Q1FY27 results with Executive Director Sandeep Batra and CFO Anindya Banerjee (call, 18-Jul-2026). We could not confirm the end date of his current term or any succession decision from documents dated on or before 30-Sep-2026 that we could access (gap); as a bank, ICICI's CEO appointment and pay need RBI approval. On the regulatory record, the bank disclosed that, following its annual supervisory review, RBI directed it to make a standard-asset provision of ₹1,283 crore on a portfolio of agricultural priority-sector loans "${GV[0].text.match(/"([^"]+)"/)[1]}" (performance review Q4FY26, p.5). The provision stays until the loans are repaid or renewed in conformity. We have not checked RBI's press releases for monetary penalties in FY26-FY27 (gap); none are disclosed in the results documents we read. The auditors issued an unmodified limited-review report on Q1FY27.` },
    { verdicts: [
      ['Ownership structure', 'Strong', `No promoter; institutions own ~${Math.round(shv('DIIs') + shv('FIIs'))}%; RBI-regulated shareholding limits.`, 'No controlling-holder risk.'],
      ['Management delivery', 'Strong', `ROE of ${n1(Math.min(...['FY23','FY24','FY25','FY26'].map(l => fin.roe[fi(l)])))}-${n1(Math.max(...['FY23','FY24','FY25','FY26'].map(l => fin.roe[fi(l)])))}% in FY23-FY26 with net NPA at or below 0.48% since FY23.`, 'CEO term end and succession not confirmed in our sources: a watch point.'],
      ['Disclosure', 'Strong', 'Quarterly BB-and-below book, contingency and non-specific provisions, slippage and recovery detail, subsidiary results.', 'Among the best of Indian banks.'],
      ['Regulatory record', 'Moderate', 'RBI-directed ₹1,283 cr provision (Q3FY26) on agricultural priority-sector loans not fully compliant with classification rules, per the bank.', 'A classification issue, provided for and disclosed; penalties not checked (gap).'],
      ['Capital allocation', 'Strong', 'Payout ~17%; ICICI Securities taken private for 5.60 cr new ICICI Bank shares (~0.8% dilution); ICICI Pension Funds bought for ₹204 cr.', 'Group simplification at small cost to bank holders.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Performance reviews Q4FY26 and Q1FY27; FY26 results note 8; Q1FY27 call; GAM Research' },
    { callout: '**Our view (GREEN):** we see no governance issue that should cost ICICI Bank a discount. The RBI direction is a regulatory classification matter that the bank disclosed and provided for; we would revisit the view if RBI findings recur.' },
  ],
};

const cmpRow = (label, ours, street, src) => [label, ours, street, src];
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: profit +${n1(fin.patGrowth[fi('FY27E')])}% in FY27E, then ~13-16% a year; ROE near 16%`,
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (standalone bank)', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'Net advances (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Advances growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'Other income (₹ cr)', ref: 'fin.otherIncome', fmt: 'num' }, { name: 'Operating expenses (₹ cr)', ref: 'fin.opex', fmt: 'num' }, { name: 'Provisions (₹ cr)', ref: 'fin.provisions', fmt: 'num' },
      { name: 'Credit cost (% avg advances)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Profit (₹ cr)', ref: 'fin.patAttrib', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'EPS growth (%)', ref: 'fin.epsGrowth', fmt: 'pct' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'ICICI Bank, Screener.in (standalone); GAM estimates' } },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (standing on 30-Sep-2026)', head: ['Metric', 'GAM (standalone)', 'Street', 'Source'], wide: [3], rows: [
      cmpRow('FY27E profit (₹ cr)', '{{F.patAttrib.0|num}}', n0(SE.plPat.FY27E), 'PL Capital (19-Jul-2026)'),
      cmpRow('FY28E profit (₹ cr)', '{{F.patAttrib.1|num}}', n0(SE.plPat.FY28E), 'PL Capital'),
      cmpRow('FY28E book / adjusted book per share (₹)', '{{F.bvps.1|n1}} (book)', `${n1(SE.jmAbv.FY28E)}-${n1(SE.plAbvps.FY28E)} (ABV)`, 'JM Financial; PL Capital (19-Jul-2026)'),
      cmpRow('FY28E ROE (%)', '{{F.roe.1|pct}}', `${SE.mosl.roeFY28E}`, 'Motilal Oswal (via investmentguruindia, 20-Jul-2026)'),
    ], source: 'Broker notes as cited; no consensus standing on 30-Sep-2026 was available to us (gap).' } },
    { callout: `**Where we differ:** our profit is ${n0((1 - F.patAttrib[0] / SE.plPat.FY27E) * 100)}% (FY27E) and ${n0((1 - F.patAttrib[1] / SE.plPat.FY28E) * 100)}% (FY28E) below PL's, mainly because we take credit cost back to the ~50bp management calls normal and keep NIM range-bound, as the CFO guided. Our book per share is close to the brokers' adjusted book: ABV deducts net NPA (about ₹8 a share) while our slightly lower profit retains less.` },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${STR.filter(s => s.rating === 'Buy').length} of ${STR.length} brokers say Buy; targets ₹${n0(tpLo)}-${n0(tpHi)}, median ₹${n0(tpMed)}`,
  blocks: [
    { p: `We found ${STR.length} targets standing on 30-Sep-2026. All that state a rating say Buy (Equirus's rating was not stated in what we read). Most value the bank at 2.2-2.7x FY28E core adjusted book and add the subsidiaries at ₹225-354 a share: PL Capital (₹1,850; 2.7x core ABV, subsidiaries ₹354 less a ₹53 holding discount), JM Financial (₹1,710; 2.4x core book, subsidiaries ₹319 less ₹31 cost), Anand Rathi (₹1,746; 2.5x ABV + ₹225), Motilal Oswal (₹1,750; 2.4x ABV). The street sees ICICI as the sector's top pick on best-in-class ROA (2.3-2.5%) and 17% loan growth.` },
    { exhibit: { type: 'table', title: 'Street targets standing on 30-Sep-2026', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method'], wide: [4], rows: STR.map(s => [s.broker, s.date, s.rating, n0(s.tp), [s.method, s.multiple, s.on].filter(v => v && v !== 'n.d.').join(', ') || 'not stated']), source: 'Broker notes and press summaries as dated; GAM Research' } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Our view'], wide: [0, 1], rows: [
      [D.critiques[0], 'Agree: it is why the rule lands below the street.'],
      [D.critiques[1], 'Agree it is the test; asset quality there is clean so far.'],
      [D.critiques[2], 'Agree: we model 50bp from FY28E.'],
      [D.critiques[3], 'Possible; we keep NIM range-bound.'],
      [D.critiques[4], 'Agree: we apply 15% (PL).'],
    ], source: 'Q1FY27 call; broker notes; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };

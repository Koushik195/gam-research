// Bank of Baroda report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street, street view.
const X = require('./BANKBARODA.ctx');
const { C, D, F, fin, fi, n0, n1, n2, pc, ST, tpMed, tpLo, tpHi, shares26 } = X;
const OW = C.ownership, SE = D.street.streetEstimates;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `The Government of India held ${OW.goi}% at Jun-2026, unchanged through FY26 (Q4FY26 and Q1FY27 presentations). Foreign portfolio investors held ${OW.fii}%, mutual funds ${OW.mf}%, insurers ${OW.insurance}% and others ${OW.others}%. The public float (36%) is above the 25% minimum public shareholding, so unlike several smaller PSU banks BoB faces no deadline to sell shares; we found no offer-for-sale or share issue announced by 30-Sep-2026. The planned ₹8,500 cr raise would cut the government's stake by roughly 4 points at the 30-Sep price (our arithmetic), still far above the 51% floor for a nationalised bank.` },
    ...base.blocks,
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a government bank with a clean recent record and one expensive legacy case',
  blocks: [
    { p: 'Dr Debadatta Chand is Managing Director and CEO; I V L Sridhar is CFO (Q1FY27 analyst-meet transcript). As a nationalised bank, BoB\'s CEO, executive directors and board are appointed by the government, and its pay scales, wages and pensions follow industry-wide settlements. The NMC case was a cross-border claim (ADGM and UK courts) linked to the NMC healthcare group; the bank settled it for USD 600 mn on 1-Jul-2026. In the bank\'s words the settlement "resolves all the claims between the parties without any admission of liability or wrongdoings", the claim against the bank "has already been discontinued in both the court", and the bank\'s own claim "against the principal individual will continue". The terms are confidential because the case is sub judice against other defendants. Results also carried a cyber-security incident disclosure (news headline only in our sources; not quantified).' },
    { verdicts: [
      ['Ownership structure', 'Moderate', 'Government 63.97%; policy objectives (financial inclusion, priority-sector lending) sit alongside profit.', 'Stable owner and sovereign backing; minority holders have limited influence.'],
      ['Management quality', 'Moderate', 'Delivered 1%+ ROA for 17-18 quarters (management) and a clean book; CEOs rotate on government tenure.', 'Execution good; continuity depends on appointments.'],
      ['Disclosure', 'Strong', 'Detailed quarterly decks: NPA movement, SMA, sector exposure, NBFC ratings, subsidiaries.', 'Better than most PSU peers.'],
      ['Legal and regulatory record', 'Weak', 'USD 600 mn NMC settlement (Q1FY27); terms confidential; no admission of liability.', 'Closed for the bank; the precedent of a large undisclosed legal exposure is a governance cost.'],
      ['Capital allocation', 'Moderate', 'No equity issue since FY21; payout ~22%; ₹8,500 cr raise planned by Mar-2028 below book.', 'A raise below book dilutes minority holders.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Q1FY27 presentation and analyst-meet transcript (24-Jul-2026); GAM Research' },
    { callout: '**Our view (AMBER):** we see no sign of misreporting, but a USD 600 mn legal settlement that investors could not size beforehand, government control of appointments and pricing, and a planned below-book raise justify an amber flag.' },
  ],
};

const cmpRow = (label, ours, street, src) => [label, ours, street, src];
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: FY27E profit down on the settlement, FY28E up ~30%, ROE ~12%',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (consolidated)', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'Net advances (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Advances growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'Other income (₹ cr)', ref: 'fin.otherIncome', fmt: 'num' }, { name: 'Operating expenses (₹ cr)', ref: 'fin.opex', fmt: 'num' }, { name: 'Provisions (₹ cr)', ref: 'fin.provisions', fmt: 'num' },
      { name: 'Credit cost (% avg advances)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Attributable profit (₹ cr)', ref: 'fin.patAttrib', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'EPS growth (%)', ref: 'fin.epsGrowth', fmt: 'pct' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in; GAM estimates. FY27E other income is net of the ₹5,680 cr NMC settlement.' } },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (standing on 30-Sep-2026)', head: ['Metric', 'GAM (consolidated)', 'Street', 'Source'], wide: [3], rows: [
      cmpRow('FY27E profit (₹ cr)', '{{F.patAttrib.0|num}}', `${n0(SE.plPatSa.FY27E)} (core ${n0(SE.plCorePatSa.FY27E)})`, 'PL standalone (25-Jul-2026)'),
      cmpRow('FY28E profit (₹ cr)', '{{F.patAttrib.1|num}}', `${n0(SE.plPatSa.FY28E)} (core ${n0(SE.plCorePatSa.FY28E)})`, 'PL standalone'),
      cmpRow('FY27E / FY28E EPS (₹)', '{{F.eps.0|n2}} / {{F.eps.1|n2}}', `${SE.plEpsSa.FY27E} / ${SE.plEpsSa.FY28E}`, 'PL standalone'),
      cmpRow('FY27E / FY28E ROA (%)', '{{F.roa.0|pct}} / {{F.roa.1|pct}}', `${SE.mosflRoa.FY27E} / ${SE.mosflRoa.FY28E}`, 'Motilal Oswal (25-Jul-2026, via DSIJ)'),
    ], source: 'Broker notes as cited; no consensus standing on 30-Sep-2026 was available to us (gap).' } },
    { callout: '**Where we differ:** the basis is not the reason (FY26 consolidated attributable profit, ₹19,846 cr, was slightly below standalone, ₹20,021 cr). The gap is margin: we keep NII on advances near Q1FY27\'s annualised level (consolidated NII +10% YoY in Q1), while PL models FY27E standalone NII of ₹51,121 cr and a ~2.5% NIM on assets, and we assume other income recovers from Q1\'s fee give-ups. Our FY28E ROE ({{F.roe.1|pct}}) is close to Motilal Oswal\'s ~1% ROA at ~13x leverage.' },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: five Buys, two Adds, two Holds; targets ₹${n0(tpLo)}-${n0(tpHi)}, median ₹${n0(tpMed)}`,
  blocks: [
    { p: 'Every broker cut its target after Q1FY27 (25-28 Jul-2026), mostly by ₹10-30, for the settlement and weaker fees. Motilal Oswal (Neutral, ₹275), Prabhudas Lilladher (Accumulate, ₹280) and Anand Rathi (Buy, ₹319) all value the bank at 0.9x FY28E adjusted book; Citi (₹310, from ₹340) points to a 1.10% core ROA; HSBC (Hold, ₹276) worries that returns may be under pressure over the medium term; JM Financial (Add, ₹270) flags core fees down 22%.' },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: [
      ['Returns may face pressure over the medium term', 'HSBC', 'Agree in part: our ROE is ~12%, below our 13.1% cost of equity; the stock already prices that.'],
      ['Fees are falling as the bank buys loan growth', 'PL, JM Financial', 'Agree: we grow other income only 8-9% a year after FY27E.'],
      ['ECL adds ~20bp to steady-state credit cost', 'PL', 'Agree: in our FY28E-FY29E credit cost.'],
      ['Core ROA of 1.1% deserves more than 0.8x book', 'Citi, Anand Rathi', `The rule gives ${X.pbMult}x Sep-28E consolidated book (≈${n2(X.pbMult * X.bvps26 / 251.7)}x on the bank's own book): close to 0.9x in value.`],
    ], source: 'Broker notes, Jul-2026; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };

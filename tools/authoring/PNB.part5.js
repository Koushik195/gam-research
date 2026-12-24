// PNB report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street, street view.
const X = require('./PNB.ctx');
const { C, D, F, n0, n1, ST, tpMed, tpMedAlt, tpLo, tpHi, QIP } = X;
const OW = D.ownership, SE = D.street.streetEstimates, MO = SE.motilalMay, NB = SE.nirmalBang, JM = SE.jmMay;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `The Government of India (the President of India) held ${OW.promoter}% in Jun-2026, down from 73.15% before the Sep-2024 QIP (${n1(QIP.sharesCr)} cr new shares at ₹${QIP.price}). Domestic institutions held ${OW.dii}% (mutual funds ${OW.mf}%, banks, insurers and other financial institutions ${OW.fiBanksInsurance}%), foreign investors ${OW.fii}%, and ${n0(OW.shareholders)} individuals and others ${OW.public}%. Public holding (29.92%) is above the 25% minimum, so PNB is not among the state banks facing the August-2026 minimum-public-shareholding deadline, and no offer for sale had been announced by 30-Sep-2026.` },
    ...base.blocks,
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: state control, a fraud in the past, clean audits now',
  blocks: [
    { p: 'Ashok Chandra is MD & CEO and Raman Grover CFO (AR FY26). As at every state-owned bank, the Government of India appoints the MD, executive directors and its nominee directors (AGM notice FY26), and sets pay; management tenures are short and lending priorities (farm, MSME, infrastructure) are partly set by government policy. In 2018 the bank reported that fraudulent letters of undertaking had been issued at one Mumbai branch outside its core banking system; the amount was put at ₹14,357 cr in May-2018, and the losses of FY18 and FY19 followed. The cases are with investigative agencies and the courts; we do not assess guilt.' },
    { verdicts: [
      ['Ownership structure', 'Moderate', 'Government 70.08%; minority holders have little say; the state can direct lending or recapitalise at prices it chooses.', 'Support in a crisis, but decisions are not always made for minority shareholders.'],
      ['Management quality', 'Moderate', 'Clean-up delivered (gross NPA 14.12% → 2.78% since FY21); FY26 guidance missed on NIM, ROA and NII.', 'Credibility on margin guidance is low.'],
      ['Board', 'Moderate', 'Government and RBI nominee directors; independent directors also appointed by the government.', 'Standard for PSU banks.'],
      ['Disclosure', 'Strong', 'Detailed quarterly presentations: slippages, sector NPAs, SMA book, recoveries, capital.', 'Better than many PSU peers.'],
      ['Controls and record', 'Weak (historic)', '2018 letters-of-undertaking fraud at one branch; unmodified audit opinion on FY26 accounts by four joint auditors.', 'Controls since then have not produced a comparable event in our sources; the record still weighs.'],
      ['Capital allocation', 'Moderate', 'QIP in 2021 at ~0.4x book (dilutive); 2024 QIP at ~1.0x book; payout ~18-19%.', 'No raise needed now; future raises are a government decision.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY22, FY25, FY26; Q1FY27 presentation; Wikipedia (2018 events, as reported); GAM Research' },
    { callout: '**Our view (AMBER):** state control and the 2018 fraud justify a discount to private banks, which every PSU bank trades at and which our own-history multiple already captures. We see no current governance issue that needs a further discount.' },
  ],
};

const cmpRow = (label, ours, street, src) => [label, ours, street, src];
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: profit +12% in FY27E on a normal tax rate, then 3-9% a year; ROE drifts to 12%',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (consolidated)', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'Net advances (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Advances growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'Other income (₹ cr)', ref: 'fin.otherIncome', fmt: 'num' }, { name: 'Operating expenses (₹ cr)', ref: 'fin.opex', fmt: 'num' }, { name: 'Provisions (₹ cr)', ref: 'fin.provisions', fmt: 'num' },
      { name: 'Credit cost (% avg advances)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Attributable profit (₹ cr)', ref: 'fin.patAttrib', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'EPS growth (%)', ref: 'fin.epsGrowth', fmt: 'pct' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in; GAM estimates. No new shares; ECL transition not included.' } },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (standing on 30-Sep-2026)', head: ['Metric', 'GAM (consolidated)', 'Street', 'Source'], wide: [3], rows: [
      cmpRow('FY27E profit (₹ cr)', '{{F.patAttrib.0|num}}', `${n0(NB.pat.FY27E)}-${n0(MO.pat.FY27E)}`, 'Nirmal Bang (20-Jul-2026); Motilal Oswal (5-May-2026), standalone'),
      cmpRow('FY28E profit (₹ cr)', '{{F.patAttrib.1|num}}', `${n0(NB.pat.FY28E)}-${n0(MO.pat.FY28E)}`, 'Nirmal Bang; Motilal Oswal (May)'),
      cmpRow('FY28E book per share (₹)', '{{F.bvps.1|n1}} (consolidated book)', `${JM.bv.FY28E} (JM, book); ${MO.abv.FY28E} (MOSL, ABV)`, 'JM Financial (6-May-2026); Motilal Oswal (5-May-2026)'),
      cmpRow('FY27E / FY28E ROE (%)', '{{F.roe.0|pct}} / {{F.roe.1|pct}}', `${NB.roe.FY27E} / ${NB.roe.FY28E}`, 'Nirmal Bang'),
      cmpRow('FY27E / FY28E ROA (%)', '{{F.roa.0|pct}} / {{F.roa.1|pct}}', `${NB.roa.FY27E} / ${NB.roa.FY28E}`, 'Nirmal Bang'),
    ], source: 'Broker notes as cited; Motilal Oswal raised FY27/28E estimates by 8.5%/4.0% after Q1 (its new figures were not available to us); no consensus standing on 30-Sep-2026 was available (gap).' } },
    { callout: '**Where we differ:** our profit sits between Nirmal Bang and Motilal Oswal. Our book per share is higher than brokers\' standalone book or ABV because it is consolidated (it includes the associates\' and subsidiaries\' retained profits) and because ABV deducts net NPA (~₹3 a share). On a like-for-like basis our ₹{{dcf.tp|n0}} at 0.70x consolidated book is close to the 0.75-0.8x of standalone book used by Nirmal Bang and JM.' },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street is split: Buy, Hold, Sell and Reduce; targets ₹${n0(tpLo)}-${n0(tpHi)}, median ₹${n1(tpMed)}`,
  blocks: [
    { p: `After Q1FY27 Motilal Oswal kept Buy (₹135, 0.9x FY28E adjusted book) on lower provisions and costs; Nirmal Bang stayed at Hold (₹115, 0.75x Jun-28E ABV), expecting ROA to stay below the 1% guidance; Citi had a Sell (₹103) after the Q1 business update showed deposit growth of 8.5%. JM Financial's last full note in our sources was Reduce (₹110, 0.8x FY28E book, 6-May-2026); a later "Add, ₹120" was reported but we could not open the note (median with it: ₹${n1(tpMedAlt)}). An IDBI Capital Buy at ₹174 (Mar-2026) predates FY26 results and is left out.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: [
      ['FY27 NIM guidance of 2.6-2.7% looks difficult', 'JM Financial', 'Agree: we assume NIM flat on our basis.'],
      ['Treasury and written-off recoveries (~40% of FY26 PBT) are finite and will fade', 'JM Financial', 'Agree: our other income falls 13% in FY27E.'],
      ['ROA to stay below the 1% guidance', 'Nirmal Bang', 'Agree: ~0.9-1.0% in our numbers.'],
      ['Deposit growth trails loan growth', 'Citi', 'Agree; the FCNR(B) drive is the answer management offers.'],
      ['Controlled credit cost and opex can keep ROA above 1%', 'Motilal Oswal', 'Possible in our bull case; ECL makes it harder from FY28.'],
    ], source: 'Broker notes, May-Jul 2026; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };

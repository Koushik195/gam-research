// Bank of India report, part 5: ownership (Jun-2026), management and governance, forecasts, street view.
const X = require('./BANKINDIA.ctx');
const { C, D, n0, n2, ST, tpMed, tpLo, tpHi, K, V } = X;
const bvCo = K[2].bvps;
const OW = D.ownership;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `The President of India (the government) is the promoter with ${OW.promoter}% at Jun-2026, down from 81.41% after the Aug-2021 QIP and unchanged since the Dec-2023 QIP. That is below the 75% ceiling, so Bank of India already meets the 25% minimum public shareholding rule; the government's exemption for PSU banks, which ran to 1-Aug-2026, mattered for IOB, UCO Bank, Punjab & Sind Bank and Central Bank, not for this bank. Life Insurance Corporation holds ${OW.named[1].pct}%. The tradeable free float is therefore ~19%, of which foreign investors held ${OW.fii}% (up from 3.53% a year earlier) and domestic institutions ${OW.dii}%; ${n0(OW.shareholders)} shareholders held the rest.` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Named shareholders and the government\'s stake over time', head: ['Holder / date', '% of shares', 'Source'], rows: [
      ...OW.named.map(h => [`${h.holder}, ${h.at}`, `${h.pct}%`, h.src]),
      ...OW.history.map(h => [`Government of India, ${h.at}`, `${h.gov}%`, h.src]),
    ], source: 'Q1FY27 presentation p.30; Q2FY22 presentation; Screener.in shareholding' } },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: run by government appointees; clean accounts, ordinary PSU-bank risks',
  blocks: [
    { p: 'Rajneesh Karnatak is MD & CEO and led the Q1FY27 call (24-Jul-2026). As in every nationalised bank, the government appoints the MD & CEO, executive directors and most of the board under the Banking Companies (Acquisition and Transfer of Undertakings) Act, and sets pay through industry-wide wage settlements. Minority shareholders therefore have little say, and the bank carries policy duties: priority-sector lending at 47% of adjusted net bank credit (target 40%) and, in Q1FY27, ECLGS-5 loans to MSMEs hit by the West Asia disruption (₹6,000 cr sanctioned, ₹4,600 cr disbursed). The FY26 annual report records ₹732 cr of newly reported frauds (₹1,073 cr in FY25), of which ₹23 cr internal; the auditors\' limited review of the Q1FY27 results was unmodified.' },
    { verdicts: [
      ['Ownership structure', 'Weak', `Government ${OW.promoter}%, LIC ${OW.named[1].pct}%; free float ~19%.`, 'The controlling holder has policy as well as financial goals.'],
      ['Management', 'Moderate', 'Delivered the FY25-Q1FY27 asset-quality clean-up (GNPA 2.92% → 1.81% in a year); tenure set by the government.', 'Leadership can change on government decisions.'],
      ['Board', 'Moderate', 'Government and RBI nominees plus shareholder directors; appointments by statute.', 'Standard for a PSU bank.'],
      ['Disclosure', 'Strong', 'Quarterly NPA movement, SMA book, CASA, cost of deposits, capital ratios, overseas and subsidiary results.', 'Good.'],
      ['Frauds and regulatory record', 'Moderate', 'Newly reported frauds ₹732 cr in FY26 (0.1% of advances), mostly external.', 'In line with large PSU banks; no material penalty found by us.'],
      ['Capital allocation', 'Moderate', 'Three equity issues FY22-FY24, all below book (dilutive); payout ~21%; no equity planned for FY27.', 'Retained profit now funds growth.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 MD&A (22-May-2026); Q1FY27 presentation and call; GAM Research' },
    { callout: '**Our view (AMBER):** nothing we found points to poor accounts or misconduct. The AMBER reflects government control: decisions on lending, pay, mergers and capital can serve policy ahead of minority shareholders, which is one reason PSU banks trade below private peers.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: 'Our forecasts: profit +19% in FY27E, then 5-7% a year as credit cost normalises; ROE drifts to 12%',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (consolidated)', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'Net advances (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Advances growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'Other income (₹ cr)', ref: 'fin.otherIncome', fmt: 'num' }, { name: 'Operating expenses (₹ cr)', ref: 'fin.opex', fmt: 'num' }, { name: 'Provisions (₹ cr)', ref: 'fin.provisions', fmt: 'num' },
      { name: 'Credit cost (% avg advances)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Attributable profit (₹ cr)', ref: 'fin.patAttrib', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'EPS growth (%)', ref: 'fin.epsGrowth', fmt: 'pct' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in (consolidated); GAM estimates. No equity issue assumed.' } },
    { p: 'We assume advances grow 15.5% in FY27E (guided 15-16%), then 14% and 13%; a flat margin on our basis; other income growing more slowly than the book as written-off recoveries fade; and credit cost rising from 0.44% in FY26 to 0.5-0.6%, still below the 1.6% of FY23. Our book per share is consolidated and includes revaluation reserves (Screener\'s "Book value", ₹199.9 at Jun-2026), so it is above the ₹170 the bank reports.' },
    { callout: '**Street estimates (gap):** we found no broker\'s FY27-FY28 profit or book forecasts for Bank of India published by 30-Sep-2026 that we could read in full, so we cannot show a GAM-vs-street estimate table. The street targets below are compared on price only.' },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: three positive ratings; targets ₹${n0(tpLo)}-${n0(tpHi)}, median ₹${n0(tpMed)}`,
  blocks: [
    { p: `The three standing notes we found are all positive: Systematix (Buy, ₹170, 7-Jul-2026), Mirae Asset Sharekhan (Buy, ₹175, 14-May-2026) and Geojit BNP Paribas (Accumulate, ₹188, 30-Jan-2026). Systematix values PSU banks on price to adjusted book and put Bank of India at ~0.9x adjusted book in May-2026. Our target (₹${n0(V.tp)}) is below every one of them: we apply ~0.55x to a wider consolidated book that includes revaluation reserves; on the bank's own book per share of ₹${bvCo}, our target is ${n2(V.tp / bvCo)}x today's book, and on the ₹206 adjusted book Systematix used in May-2026 it is ${n2(V.tp / 206)}x vs their ~0.9x. The gap is mostly the multiple, not the book: the brokers assume a re-rating that the PSU set's own history does not yet show.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: [
      ['Highest repo-linked loan share in coverage (65.6%), so margins fall fastest when rates are cut', 'Systematix', 'Agree: we keep NIM flat rather than assume a rebound.'],
      ['NIM is the weak point: guided 2.55-2.60% vs 2.52% in Q1FY27', 'Q1FY27 call', 'Agree: margin, not provisions, decides ROE from here.'],
      ['Geopolitics-driven bad loans (West Asia MSME stress)', 'Mirae Asset Sharekhan', 'Possible; in our bear case (credit cost +35bp).'],
      ['Recoveries and low provisions flatter profit', 'GAM', 'Our own view: we let credit cost rise.'],
    ], source: 'Broker notes and Q1FY27 call; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };

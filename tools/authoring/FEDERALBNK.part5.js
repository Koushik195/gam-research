// Federal Bank report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street, street view.
const X = require('./FEDERALBNK.ctx');
const { C, D, F, fin, fi, n0, n1, n2, pc, ST, tpMed, tpLo, tpHi, W, shares26 } = X;
const OW = D.ownership, GV = C.governance, SE = D.street.streetEstimates;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `Federal Bank has no promoter. In Jun-2026 domestic institutions held ${OW.dii}% and foreign investors ${OW.fii}%; the rest (${OW.public}%) was held by ${n0(OW.shareholders)} individuals and others. Under the RBI's rules on major shareholdings, HDFC Asset Management's funds held 9.13% at Mar-2026; IFC and its associates were at 5.50% then and 4.87% by 19-Jun-2026 (AR FY26). If the warrants convert, the Blackstone affiliate will hold ~9.99% and gain the right to nominate a director while it holds at least 5%.` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Named shareholders (latest disclosed by 30-Sep-2026)', head: ['Holder', '% of shares', 'As of'], rows: [...OW.named.map(h => [h.holder, `${h.pct}%`, h.at]), ['Asia II Topco XIII (Blackstone), if warrants convert', '~9.99% of enlarged capital', 'Warrants allotted FY26']], source: 'AR FY26 p.178-179; Business Standard (24-Oct-2025)' } },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a professionally run, widely held bank with a clean record',
  blocks: [
    { p: 'KVS Manian became MD & CEO on 23-Sep-2024 after a career at Kotak Mahindra Bank (AR FY26). Elias George became part-time Chairman from 23-May-2026 with RBI approval. As a bank, Federal\'s CEO appointments, pay and board composition need RBI approval, and no single shareholder may own more than the RBI allows. The annual report states that no penalties or strictures were imposed by the stock exchanges, SEBI or any statutory authority on capital-market matters; the RBI fined the bank ₹5.6 lakh for ATM cash-outs and ₹1.0 lakh on currency-chest operations in FY26 (AR FY26, BRSR p.134), small operational items.' },
    { verdicts: [
      ['Ownership structure', 'Strong', 'No promoter; institutions own ~77%; RBI-regulated shareholding limits.', 'No controlling-holder risk; also no anchor owner until Blackstone converts.'],
      ['Management quality', 'Strong', 'Delivered NIM, cost and asset-quality improvement within 18 months of the CEO change.', 'Credibility on the FY28 Breakthrough targets is building.'],
      ['Board', 'Moderate', 'New part-time Chairman (May-2026); a Blackstone nominee to come.', 'Normal RBI-supervised board; watch how the large new holder engages.'],
      ['Disclosure', 'Strong', 'Quarterly NPA composition, slippages by segment, CASA, cost of deposits, capital ratios.', 'Good for a mid-size bank.'],
      ['Regulatory record', 'Strong', 'Only small RBI fines in FY26 (₹6.6 lakh in total); no capital-market strictures.', 'Clean.'],
      ['Capital allocation', 'Moderate', `Three equity raises in five years (FY22, FY24, Blackstone warrants at ₹${W.price}); payout ~7%.`, 'Raises were above book (accretive) but keep ROE down while deployed.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (directors\' report, BRSR, AGM notice); Q1FY27 presentation; GAM Research' },
    { callout: '**Our view (GREEN):** we see no governance issue that should cost Federal a discount. The risks are business risks: execution of the mix shift and the ECL transition.' },
  ],
};

const cmpRow = (label, ours, street, src) => [label, ours, street, src];
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: profit +22% in FY27E, then ~15% a year; ROE stays near 12%',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (consolidated)', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'Net advances (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Advances growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'Other income (₹ cr)', ref: 'fin.otherIncome', fmt: 'num' }, { name: 'Operating expenses (₹ cr)', ref: 'fin.opex', fmt: 'num' }, { name: 'Provisions (₹ cr)', ref: 'fin.provisions', fmt: 'num' },
      { name: 'Credit cost (% avg advances)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Attributable profit (₹ cr)', ref: 'fin.patAttrib', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'EPS growth (%)', ref: 'fin.epsGrowth', fmt: 'pct' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in; GAM estimates. FY28E includes the warrant conversion (₹4,647 cr, 27.3 cr shares).' } },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (standing on 30-Sep-2026)', head: ['Metric', 'GAM (consolidated)', 'Street', 'Source'], wide: [3], rows: [
      cmpRow('FY27E profit (₹ cr)', '{{F.patAttrib.0|num}}', `${n0(SE.anandRathiPat.FY27E)}-${n0(SE.icicidirectPatSa.FY27E)}`, 'Anand Rathi (17-Jul-2026); ICICI Direct standalone (19-Jul-2026)'),
      cmpRow('FY28E profit (₹ cr)', '{{F.patAttrib.1|num}}', `${n0(SE.icicidirectPatSa.FY28E)}-${n0(SE.anandRathiPat.FY28E)}`, 'ICICI Direct standalone; Anand Rathi'),
      cmpRow('FY28E adjusted book per share (₹)', '{{F.bvps.1|n1}} (book)', `${SE.icicidirectAbv.FY28E}-${SE.hsieAbv.FY28E}`, 'ICICI Direct ABV; HSIE ABVPS Mar-28E (27-Apr-2026)'),
      cmpRow('FY27E ROE (%)', '{{F.roe.0|pct}}', '12.1-12.3', 'Motilal Oswal 12.1%; ICICI Direct 12.3%; Anand Rathi 12.2%'),
    ], source: 'Broker notes as cited; no consensus standing on 30-Sep-2026 was available to us (gap).' } },
    { callout: '**Where we differ:** our profit is a little above the street because our consolidated figures include Fedfina (roughly ₹330 cr of attributable profit a year at the Q1 run-rate: AUM ₹21,136 cr × 2.6% ROA × 60.7%, our rough arithmetic, as AUM exceeds on-book assets) and because we assume the guided 50-60bp credit cost. Our FY28E book per share is above the brokers\' adjusted book because it includes the warrant money and is consolidated; ABV deducts net NPA (~₹2 a share).' },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: four Buys, a Hold and an Add; targets ₹${n0(tpLo)}-${n0(tpHi)}, median ₹${n0(tpMed)}`,
  blocks: [
    { p: 'After Q1FY27 the street turned more positive: Motilal Oswal (₹400) and Anand Rathi (₹419) both value the bank at 2.0x FY28E adjusted book, Prabhudas Lilladher upgraded to Buy at ₹400 (1.8x Sep-28E) on 12-Aug-2026, and ICICI Direct stayed at Hold (₹332, 1.75x) because the run-up "largely factors in near-term positives". Earlier, HSIE downgraded to Add (₹300, 1.5x Mar-28E) calling the stock "priced to perfection", and Nomura upgraded to Buy at ₹330 (May-2026).' },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: [
      ['Valuation is at an all-time high, absolute and relative to large banks', 'HSIE', 'Agree: it drives our rating.'],
      ['NIM tailwind from deposit repricing fades after Q2FY27', 'ICICI Direct', 'Agree: we keep NIM flat.'],
      ['MSME stress from the energy shock could lift credit cost to ~65bp', 'HSIE', 'Possible; in our bear case.'],
      ['ROE expansion to 13-14% justifies 2x', 'Anand Rathi, Motilal Oswal', 'Not yet in the numbers; the warrant equity dilutes ROE in FY28E.'],
    ], source: 'Broker notes, Apr-Aug 2026; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };

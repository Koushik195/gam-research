// LIC Housing Finance report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street, street view.
const X = require('./LICHSGFIN.ctx');
const { C, D, F, n0, n1, n2, ST, SE, tpHi, tpLo, tpMed, PREF, GV, price, shares } = X;
const OW = D.ownership;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `In Jun-2026 Life Insurance Corporation of India, the promoter, held ${OW.promoter}%. It held 40.31% until Sep-2021, when it subscribed ₹${n0(PREF.amountCr)} cr for ${PREF.sharesCr} crore new shares at ₹${PREF.price}; the share count has been ${shares.toFixed(2)} crore since. Foreign investors held ${OW.fii}% (down from 32.9% in 2017), domestic institutions ${OW.dii}% (ICICI Prudential AMC alone 6.70%) and ${OW.shareholders.toLocaleString('en-IN')} public shareholders ${OW.public}%. LIC's stake is worth ~₹${n0(OW.promoter / 100 * shares * price)} cr at the 30-Sep price.` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Largest named shareholders, 30-Jun-2026', head: ['Holder', '% of shares'], rows: OW.holders.map(([h, v]) => [h, `${v.toFixed(2)}%`]), source: 'Q1FY27 investor update p4 (top 10 shareholders)' } },
    { callout: '**So what:** LIC\'s ownership gives LICHFL its name, its agents and a AAA rating, and LIC has backed it with equity when needed (2021). It also means LIC, itself government-controlled, chooses the chairman and the MD, and those choices follow LIC\'s own career ladder. There is no float overhang: LIC is below 75% and has not sold.' },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: clean accounts, an LIC-run board, and short MD tenures',
  blocks: [
    { p: `${GV.md}. The chairman is ${C.management[0].name}, ${C.management[0].role.replace('Chairman, non-executive ', '').replace(/[()]/g, '')}. ${GV.auditors}. ${GV.penalties}. ${GV.nhb}. ${GV.frauds}.` },
    { verdicts: [
      ['Owner alignment', 'Moderate', 'LIC (45.24%) gets the same dividend as minorities and backed the 2021 raise at above market; but LIC is a government-controlled insurer with its own priorities.', 'Supportive owner; not a profit-maximising one.'],
      ['Management and tenure', 'Weak', 'The MD & CEO is an LIC officer on deputation (since Aug-2023); his predecessor left on superannuation from LIC. Strategy (LAP, developer loans, affordable vertical) restarts with each MD.', 'Execution has lagged peers for five years.'],
      ['Disclosure', 'Moderate', 'Quarterly updates give mix, stage-wise ECL, cost of funds by source; but Stage 3 by product only on the call, no Jun-26 net worth, no ROA tree.', 'Adequate; less than the best private HFCs.'],
      ['Capital allocation', 'Weak', '~10% payout with CRAR 25.5% and falling ROE; board split on a higher dividend (May-2026).', 'Idle capital dilutes returns.'],
      ['Regulatory record', 'Good', 'One RBI penalty (₹49.70 lakh, Apr-2024); none in FY26; NHB inspection replied in time; frauds ₹9.75 cr in FY26.', 'Clean for a lender of this size.'],
      ['Accounts and audit', 'Good', 'Joint statutory auditors; unmodified opinion FY26; Q1FY27 reclassification made at the auditors\' request.', 'Auditors are pushing conservatively (restructured account).'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard (overall: AMBER)', source: 'AR FY2023-24, AR FY2025-26; Q1FY27 call; GAM Research' },
    { callout: '**Our view (AMBER):** nothing in the record suggests misconduct; the accounts are clean and the regulator\'s actions are minor. The governance cost is strategic: an owner-appointed management on fixed terms, a board that has not decided what to do with surplus capital, and five years of under-delivery on growth.' },
  ],
};

const cmpRow = (label, ours, street, src) => [label, ours, street, src];
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: EPS ~₹102 / ₹105 / ₹112 for FY27-29E, close to PL Capital, below Emkay',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts', x: 'fin.labels', from: 'FY22', to: 'FY29E', rowsRef: [
      { name: 'Loan book (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Loan growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'NIM (%)', ref: 'fin.nim', fmt: 'pct' }, { name: 'Cost-to-income (%)', ref: 'fin.costToIncome', fmt: 'pct' }, { name: 'Pre-provision profit (₹ cr)', ref: 'fin.ppop', fmt: 'num' },
      { name: 'Credit cost (% avg loans)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'EPS growth (%)', ref: 'fin.epsGrowth', fmt: 'pct' }, { name: 'Dividend per share (₹)', ref: 'fin.dps', fmt: 'n2' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA on total assets (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in (consolidated); GAM estimates' } },
    { p: 'FY27E profit of ₹{{F.pat.0|num}} cr is flat on FY26 even with a low credit cost: Q1 earned ₹1,499 cr (consolidated) with a ₹164 cr write-back, and our year needs ~₹1,366 cr a quarter for the rest of the year as IT spend arrives, the margin settles near 2.6% and recoveries are smaller than Q1\'s release. From FY28E profit grows 3-7% a year: the book grows 8-9%, NIM slips a few basis points a year and credit cost normalises.' },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (notes after Q1FY27)', head: ['Metric', 'GAM', 'PL Capital (31-Jul)', 'Emkay (1-Aug)'], wide: [0], rows: [
      cmpRow('FY27E PAT (₹ cr)', '{{F.pat.0|num}}', n0(SE.pl.pat.FY27E), n0(SE.emkay.pat.FY27E)),
      cmpRow('FY28E PAT (₹ cr)', '{{F.pat.1|num}}', n0(SE.pl.pat.FY28E), n0(SE.emkay.pat.FY28E)),
      cmpRow('FY27E / FY28E EPS (₹)', '{{F.eps.0|n2}} / {{F.eps.1|n2}}', `${SE.pl.eps.FY27E} / ${SE.pl.eps.FY28E}`, `${SE.emkay.eps.FY27E} / ${SE.emkay.eps.FY28E}`),
      cmpRow('FY28E book per share (₹)', '{{F.bvps.1|n1}}', `${SE.pl.abv.FY28E} (adjusted)`, `${SE.emkay.bvps.FY28E} (adjusted)`),
      cmpRow('Loan growth FY27E / FY28E', '{{F.aumGrowth.0|pct0}} / {{F.aumGrowth.1|pct0}}', '8% / 9%', '6.2% / 8.0%'),
      cmpRow('NIM FY27E / FY28E', '{{F.nim.0|pct}} / {{F.nim.1|pct}} (avg loans)', '2.6% / 2.5%', '2.7% / 2.8%'),
    ], source: 'PL Capital Q1FY27 result update (31-Jul-2026, standalone); Emkay Q1FY27 result update (1-Aug-2026, consolidated). Motilal Oswal: PAT CAGR ~3% FY26-28E, ROE 12% by FY28E. Adjusted book = less net Stage 3.' } },
    { callout: '**Where we differ:** we are in line with PL Capital and ~6-8% below Emkay, whose NIM rises to 2.8% by FY28E. We see no reason for the margin to recover while new loans yield ~90bp less than the book. Our book per share is higher than the street\'s adjusted book because they deduct net Stage 3 (~1.1% of loans), which our P/B does not.' },
  ],
};

const critView = ['Agreed: we forecast 7-9%.', 'Agreed: NIM {{F.nim.0|pct}} → {{F.nim.2|pct}}.', 'Agreed: we treat FY27 credit cost as flattered.', 'Agreed: governance AMBER.', 'Partly: cover and collateral are adequate for home loans, thin for developer loans.'];
const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: neutral, at 0.6x FY28E book; targets ₹${n0(tpLo)}-${n0(tpHi)}`,
  blocks: [
    { p: `We found three broker notes after the Q1FY27 results: ${ST.map(s => `${s.broker} (${s.rating}, ₹${n0(s.tp)}, ${s.multiple} ${s.on})`).join('; ')}. The median target is ₹${n0(tpMed)}. All three value LICHFL on P/B and all three cut or held their view on weak growth and margin; PL Capital cut its multiple from 0.7x to 0.6x. Other houses cover the stock but we could not find their post-Q1 notes in public sources.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Our view'], wide: [0, 1], rows: D.critiques.map((c, i) => [c, critView[i] || '']), source: 'Broker notes (Jul-Aug 2026); Q1FY27 call; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };

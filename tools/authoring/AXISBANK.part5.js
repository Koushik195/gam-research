// Axis Bank report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street, street view.
const X = require('./AXISBANK.ctx');
const { C, D, F, n0, n1, n2, pc, price, ST, tpMed, tpHi, tpLo, Q1, ciF, ppopF, subsTgtPs } = X;
const OW = C.ownership, FC = D.street.forecasts;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `Axis has no controlling shareholder. In the June 2026 pattern foreign institutions held ${OW.fii}%, Indian institutions (mutual funds, insurers) ${OW.domesticInst}%, LIC as the promoter group ${OW.lic}%, GDR holders ${OW.gdr}% and others ${OW.others}% (company). Mutual funds held ~33% (PL Capital). Foreign holding fell from 42.0% in Mar-2026 to 39.9% in Jun-2026 (ICICI Securities' table); we do not infer who sold.` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Shareholding by category (%, Jun-2026)', head: ['Category', '%'], rows: D.ownership.rows.map(([k, v]) => [k, n1(v)]), source: 'Q1FY27 presentation p61. Named holders above 1% other than LIC not captured (gap).' } },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a professionally run bank with no controlling owner',
  blocks: [
    { p: 'Axis is run by a professional management team under MD & CEO Amitabh Chaudhry, with CFO Puneet Sharma and Executive Director Subrat Mohanty (who leads the subsidiaries and the Max Life relationship on the call). LIC, as the promoter group, holds 7.87%; no shareholder controls the board. The bank discloses NPA movements, provision buffers, subsidiary results and NIM bridges each quarter. We did not review RBI penalty orders or other regulatory actions up to 30-Sep-2026 (gap); we make no claim either way.' },
    { verdicts: [
      ['Ownership', 'Strong', 'Widely held; LIC 7.87% as promoter group.', 'No controlling-shareholder conflicts; management accountable to institutions.'],
      ['Management', 'Moderate-Strong', 'Stable leadership through the Citi integration; repeated NIM optimism (3.8% target) not yet delivered.', 'Credible on risk and costs; less so on margin timing.'],
      ['Disclosure', 'Strong', 'NPA walk, provision buffers, NIM bridge, subsidiary pages.', 'Missing: subsidiary balance sheets in the deck; Max Life stake plans unquantified.'],
      ['Related parties / group', 'Moderate', 'Capital into Axis Finance (₹1,500 cr rights) and Max Life (₹1,993 cr since 2024).', 'Capital allocation to subsidiaries should earn its cost.'],
      ['Regulatory record', 'Not reviewed', 'RBI actions to 30-Sep-2026 not checked in our sources.', 'Gap; no claim made.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard (overall: GREEN)', source: 'Q1FY27 presentation and call; MFSL filings; GAM Research' },
    { callout: '**Our view: GREEN.** A widely held, well-capitalised bank with good disclosure. The open questions are capital allocation (a larger Max Life stake at what price) and the gap we did not close on regulatory actions.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: profit +19% in FY27E and +19% in FY28E, a little below the brokers',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (standalone)', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'Advances (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Advances growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'NII ÷ average advances (%)', ref: 'fin.nim', fmt: 'pct' }, { name: 'Other income (₹ cr)', ref: 'fin.otherIncome', fmt: 'num' }, { name: 'Operating expenses (₹ cr)', ref: 'fin.opex', fmt: 'num' },
      { name: 'Credit cost (% avg advances)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA on total assets (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: `Company, Screener.in (standalone); GAM estimates. Pre-provision profit (NII + other income − opex): ₹${n0(ppopF[0])} / ${n0(ppopF[1])} / ${n0(ppopF[2])} cr FY27-29E; bank-style cost-to-income ${n1(ciF[0])}% / ${n1(ciF[1])}% / ${n1(ciF[2])}%.` } },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (standing on 30-Sep-2026)', head: ['Metric', 'GAM', 'Motilal Oswal', 'PL Capital', 'JM Financial', 'ICICI Securities'], rows: [
      ['FY27E net profit (₹ cr)', '{{F.pat.0|num}}', n0(FC.MOSL.pat27), n0(FC.PL.pat27), n0(FC.JM.pat27), n0(FC.IDirect.pat27)],
      ['FY28E net profit (₹ cr)', '{{F.pat.1|num}}', n0(FC.MOSL.pat28), n0(FC.PL.pat28), n0(FC.JM.pat28), n0(FC.IDirect.pat28)],
      ['FY28E EPS (₹)', '{{F.eps.1|n2}}', n2(FC.MOSL.eps28), n2(FC.PL.eps28), '–', '–'],
      ['FY28E book / ABV per share (₹)', '{{F.bvps.1|n1}}', `${n1(FC.MOSL.bv28)} / ${n1(FC.MOSL.abv28)}`, '–', '–', `ABV ${n1(FC.IDirect.abv28)}`],
      ['FY28E ROE (%)', '{{F.roe.1|pct}}', n1(FC.MOSL.roe28), '–', '~14', '14.5'],
    ], source: 'Motilal Oswal (18-Jul-2026) p11-12; PL Capital (19-Jul-2026) p1; JM Financial (18-Jul-2026) p1; ICICI Securities (19-Jul-2026) p1. All post-Q1FY27; no later revisions found to 30-Sep-2026.' } },
    { callout: `**Where we differ:** our FY27-28E profit is 2-6% below the brokers because we assume a smaller NIM recovery and a higher FY28E credit cost (ECL). Our book per share is ~2% above Motilal Oswal's: its FY26 book (₹657) excludes the ₹1,346 cr of employee stock options outstanding that Screener counts in reserves (₹661), and its FY27E book grows less than its EPS. The bigger difference with the street is the multiple, not earnings.` },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: almost all Buy, targets ₹${n0(tpLo)}-${n0(tpHi)}, median ₹${n0(tpMed)}`,
  blocks: [
    { p: `After Q1FY27 (18-Jul-2026) nearly every broker stayed positive. Domestic brokers with a published method value the bank at ~1.7x FY28E (core) adjusted book plus subsidiaries: Motilal Oswal Neutral ₹1,500 (subsidiaries ₹145 after a 20% discount), PL Capital Buy ₹1,550 (cut from ₹1,600 on margins), JM Financial and ICICI Securities Buy ₹1,575. Foreign brokers' targets (Business Today, 20-Jul-2026) ranged from Macquarie ₹1,490 to Jefferies ₹1,700; Nuvama Buy ₹1,650; Arihant Accumulate ₹1,499 (1.51x FY29E ABV). Business Today put the average of 32 targets at ₹1,580. The stock fell 5.5% to ₹1,255 on 20-Jul and closed at ₹${n0(price)} on 30-Sep: the median target is ${pc((tpMed / price - 1) * 100)} above it.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: [
      [D.critiques[0], 'JM Financial (profitability lags ICICI Bank)', 'Agree: our ROE is ~13-14% to FY29E.'],
      [D.critiques[1], 'PL Capital, Motilal Oswal', 'Agree: we build a small recovery only.'],
      [D.critiques[2], 'Ashika, press (Q1 misses)', 'Partly: slippages are lower now, but the card book is the swing factor.'],
      [D.critiques[3], 'PL Capital (LDR 92%)', 'Agree: deposits set the pace of growth.'],
      ['The large banks deserve to re-rate back to their history', 'Most Buy-rated brokers (1.7x)', 'Possible; our rule uses where the large banks trade today relative to their own history (−20%), which is the main reason we are below the street.'],
    ], source: 'Broker notes (18-20 Jul 2026); Q1FY27 call; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };

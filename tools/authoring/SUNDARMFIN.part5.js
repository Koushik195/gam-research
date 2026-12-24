// Sundaram Finance report, part 5: ownership, governance, our forecasts vs the street, street view and critiques.
const X = require('./SUNDARMFIN.ctx');
const { C, D, F, n0, n1, pc, ST, Q1 } = X;
const OW = D.ownership, GV = C.governance;

const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoter group (the TVS / Sundaram group families) held ${OW.promoters}% of the shares, with no pledge. Foreign investors held ${OW.fiis}%, domestic institutions ${OW.diis}% and the public ${OW.public}% (${n0(OW.shareholders)} shareholders). Between Dec-2023 and Jun-2024 foreign holdings rose from 8.3% to 17.3% while domestic institutions fell from 16.8% to 8.9%; the filings do not say why, and a reclassification of one or more holders between the two categories is possible (our reading, not verified). The promoter stake has been flat at ~37.2% since Sep-2024.` },
  ...base.blocks,
  { callout: '**So what:** a stable promoter group with a little over a third of the shares, no pledge, and a free float that is only ~63%: the stock is less liquid than its market value suggests. Named holders above 1% are in the shareholding filing, which we read only through Screener\'s category totals.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a family-run institution with a clean record in the sources we could read',
  blocks: [
    { p: `The company is run by Harsha Viji (Executive Vice Chairman) and Rajiv Lochan (Managing Director). ${GV.disclosure} We found no regulatory action, auditor qualification or promoter pledge reported up to 30-Sep-2026 in the results releases and broker notes we read. We could not read the FY26 annual report (board composition, auditor's report, related-party note, pay), so this scorecard rests on a thinner base than usual.` },
    { verdicts: [
      ['Promoter alignment', 'Strong', `Promoter group ${OW.promoters}%, no pledge (PL, HSIE); no share issues since at least FY15`, 'Owners compound with minority holders'],
      ['Regulatory record', 'Strong', 'No RBI or SEBI action found in the sources we read up to 30-Sep-2026', 'A seventy-year deposit-taker with AAA ratings'],
      ['Capital discipline', 'Strong', 'Payout ~24-25%; leverage ~4.3x borrowings ÷ equity; no acquisitions; half of the Royal Sundaram stake held after the 2019 sale to Ageas', 'Conservative use of capital'],
      ['Disclosure', 'Moderate', 'Results release and quarterly presentation; no earnings call (IDBI); segment AUM detail via presentations', 'Less access to management than at peers'],
      ['Group structure', 'Moderate', 'Lending, housing finance, asset management and insurance under one listed parent', 'Value of the subsidiaries reaches holders only as dividends (holding discount)'],
      ['Related parties and pay', 'Not assessed', 'Annual report unreachable', 'A gap, not a finding'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Company releases (25-May-2026, 3-Aug-2026); PL, IDBI and HSIE notes (4-Aug-2026); BSE shareholding via Screener.in; GAM Research' },
    { callout: '**Our view: GREEN, on the evidence available.** Nothing in what we could read points to a governance problem, and the long record of conservative lending is itself evidence. The rating would be reviewed once the FY26 annual report can be read.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: EPS +16% in FY27E, then ~13-14% a year; ROE ~16%, in line with the street',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (standalone)', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'AUM (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'AUM growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'NIM (%)', ref: 'fin.nim', fmt: 'pct' }, { name: 'Cost-to-income (%)', ref: 'fin.costToIncome', fmt: 'pct' }, { name: 'Pre-provision profit (₹ cr)', ref: 'fin.ppop', fmt: 'num' },
      { name: 'Credit cost (%)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' },
      { name: 'BVPS (₹)', ref: 'fin.bvps', fmt: 'n1' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (estimates standing on 30-Sep-2026)', head: ['Metric', 'GAM', 'Street', 'Source of street figure'], wide: [3], rows: [
      ['EPS FY27E (₹)', '{{F.eps.0|n1}}', `${n1(D.street.consensus.eps27)} (consensus); ${ST.filter(s => s.eps27).map(s => n1(s.eps27)).join(' / ')}`, 'IDBI "V/s Consensus"; PL / IDBI / HSIE (4-Aug-2026)'],
      ['EPS FY28E (₹)', '{{F.eps.1|n1}}', `${n1(D.street.consensus.eps28)} (consensus); ${ST.filter(s => s.eps28).map(s => n1(s.eps28)).join(' / ')}`, 'As above'],
      ['AUM growth FY27E', '{{F.aumGrowth.0|pct0}}', '17% (PL); ~16.7% (PL table)', 'PL p1, p7'],
      ['Credit cost FY27E', '{{F.creditCost.0|pct}}', '0.77% (PL)', 'PL p1'],
      ['ROE FY27E', '{{F.roe.0|pct}}', '15.1% (IDBI), 16.2% (PL)', 'IDBI p1; PL p1'],
    ], source: 'Broker notes as stated; GAM Research' } },
    { callout: '**So what:** our FY27E EPS is close to the street median (IDBI ₹186.7, HSIE ₹187.5, PL ₹200.9; consensus ₹191.4). The difference with PL is mostly definitional (PL\'s FY26 EPS is ₹171.8 against the reported ₹165.1). There is no earnings surprise in our numbers: the debate is about the multiple.' },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street view', title: 'The street: four brokers, ₹4,835-5,260, two of them on a sum of the parts',
  blocks: [
    { p: `${D.street._method}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: [
      [D.critiques[0].point, D.critiques[0].who, 'Agree: it is the main reason we model mid-teens growth, not 20%. Prudence costs share in up-cycles and wins it back in down-cycles.'],
      [D.critiques[1].point, D.critiques[1].who, 'Agree in part: on our rule the lender is worth 2.6x Sep-28E book, below the 3.3x HSIE uses; the subsidiaries close most of the gap.'],
      [D.critiques[2].point, D.critiques[2].who, 'Agree: Royal Sundaram is carried at a 2019 price; the AMC value moves with equity markets. The 20% holding discount covers some of this.'],
    ], source: 'Broker notes (4-Aug-2026); GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };

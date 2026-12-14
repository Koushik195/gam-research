// Gujarat Energy report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./GUJENERGY.ctx');
const { C, D, F, QS, n0, n1, A25, A26, ST } = X;
const q = n => QS.find(x => x.q === n), a = q('Q1FY26'), b = q('Q4FY26'), c = q('Q1FY27');

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and the year so far', kicker: 'Latest quarter', title: 'Q1FY27: a record quarter built on a fuel shortage that is already easing',
  blocks: [
    { p: `Net profit was ₹998 cr in the June 2026 quarter, up 78% on a year earlier and almost double the March quarter. Two things drove it. Propane ran short, so Morbi burned about 8 mmscmd of gas in May and June against 0.4 in April. And the trading arm earned ₹731 cr because its oil-linked purchase prices lagged a rising market. City gas margin per unit actually fell, to ₹5.2 per scm.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (standalone, merged company)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Revenue after excise (₹ cr)', ...[a, b, c].map(x => n0(x.sales))], ['EBITDA (₹ cr)', ...[a, b, c].map(x => n0(x.ebitda))], ['of which city gas', ...[a, b, c].map(x => n0(x.cgdEbitda))], ['of which gas trading', ...[a, b, c].map(x => n0(x.trdEbitda))],
      { hl: true, cells: ['**Net profit (₹ cr)**', ...[a, b, c].map(x => `**${n0(x.pat)}**`)] }, ['City gas volume (mmscmd)', '8.88', '8.88', '12.34'], ['of which Morbi', '–', '2.02', '5.67'], ['of which CNG', '3.33', '3.60', '3.76'], ['City gas EBITDA per scm (₹)', n1(a.cgdEbitda * 10 / 8.88 / 91), n1(b.cgdEbitda * 10 / 8.88 / 90), '5.2'], ['Gas traded, incl. to own city gas arm (mmscmd)', '9.33', '10.20', '12.22'],
    ], source: 'Q1FY27 presentation and call (12-Aug-2026); Screener.in. The company quotes EBITDA of ₹1,482 cr for Q1FY27 because it counts other income.' } },
    { exhibit: { type: 'table', title: 'What management said on 12-Aug-2026', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Morbi now', 'Close to 3 mmscmd in the September quarter; floor of 1.8-2.0. Gas at ₹78 per scm against propane at ₹65'],
      ['City gas margin', 'Guidance of ₹5.5-6.5 per scm kept'], ['CNG', 'Growth of 12-13% can be sustained for the next couple of years'],
      ['Trading', '₹1,100-1,200 cr for the year, "on a conservative basis". No negative quarter expected'],
      ['LNG', 'About 2 mt a year under contract; at least 4 mt by 2030. New volumes start in 2028'], ['Cash', 'About ₹7,200 cr. A concrete plan "by Q3"'], ['Tax refund', 'About ₹900 cr, at least a year away'],
    ], source: 'Q1FY27 call transcript (12-Aug-2026)' } },
    { callout: `**So what:** we do not multiply the June quarter by four. We expect ₹${n0(F.pat[0])} cr of net profit for FY27E, which means about ₹${n0((F.pat[0] - 998) / 3)} cr a quarter from here.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audit, but the merger makes the accounts hard to read',
  blocks: [
    { p: 'The audit opinion is clean, and the national auditor (C&AG) had no comments. Four things still need care: one-off items, the FY25 tax credit, the split between city gas and trading, and claims that are not provided for.' },
    { exhibit: { type: 'table', title: 'From reported to normal profit (₹ crore)', head: ['', 'FY25', 'FY26', 'Note'], wide: [3], rows: [
      ['Net profit, continuing business', '3,482', '2,299', 'Annual report, without the pipelines'], ['One-off costs before tax', '862', '66', 'FY25: gas partner\'s unpaid dues ₹525 cr, oil and gas fields written down ₹328 cr. FY26: stamp duty ₹50 cr'], ['Less one-off trading income before tax', '–', '~−265', 'Take-or-pay payment ₹216 cr and customs refund ~₹50 cr'], ['Tax credit from GSPC\'s old losses', '−1,250', '–', 'The whole FY25 tax line'],
      { hl: true, cells: ['**Normal profit (our estimate)**', '**~2,300**', '**~2,150**', '**Pre-tax items taxed at 25.2%; FY25 taxed in full**'] },
    ], source: 'Annual report FY26, P&L and note 40; ICICI Securities (2-Jun-2026) for the trading one-offs; GAM estimates' } },
    { bullets: [
      '**City gas or trading?** The trading arm adds a mark-up when it sells to the city gas arm, and management says it can change that price. Judge the total, not the split.',
      '**EBITDA has three versions.** The company adds other income (₹3,772 cr in FY26). The annual report lines give ₹3,151 cr. Screener gives ₹3,186 cr because it puts ₹35 cr of bank charges and asset losses lower down. We use Screener for yearly numbers.',
      '**Cash tax is lower than book tax** while the old losses last. About ₹1,900 cr of losses are left, worth ~₹480 cr.',
      '**Receipts in shares.** GSPC LNG settled ₹445 cr of dues with its own shares. No cash came in, and ₹216 cr of it was FY26 income.',
    ] },
    { callout: '**Verdict: amber.** We found nothing wrong in the accounts, but normal profit is about 6% below what FY26 shows, and the segment split is partly a choice.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The Government of Gujarat holds 38.80% directly. Other state companies hold 17.16% more, so the state controls **55.96%** (CARE, August 2026). The promoter line fell from 60.89% to 38.94% because the new shares were issued to GSPC's and GSPL's owners. It was not a sale.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who holds the shares', head: ['Holder', 'Stake'], rows: [...D.ownership.named.map(([n, v]) => [n, `${v.toFixed(2)}%`]), ['Foreign investors (June 2026)', '10.85%'], ['Domestic institutions (June 2026)', '24.18%'], ['Other state holdings, as Screener groups them (June 2026)', '7.29%'], ['Public and others (June 2026)', '18.73%']], source: 'Annual report FY26; shareholding pattern June 2026 via Screener.in; CARE (19-Aug-2026). Categories overlap with named holders.' } },
  { callout: '**So what:** the state cannot be outvoted on ordinary matters. With pipelines gone and cash inside, what matters is how the state uses its control.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a clean record on paper, with the state on every side of the table',
  blocks: [
    { p: `${C.management.chairman.replace(' (Chief', ', is chairman (Chief')}. The managing director is ${C.management.md.replace(' (from', ' (since').replace('GSPC LNG and', 'GSPC LNG and')}. The company has had three chairmen since early 2025 and a new managing director since December 2025, because the state appoints its own officers to these posts and moves them. Four of the seven directors are independent.` },
    { verdicts: [
      ['Board', 'Moderate', 'Four of seven directors independent; secretarial audit found the board properly constituted', 'Meets the rules, but the top posts change often'],
      ['Audit and accounts', 'Moderate', 'Clean opinion with several matters highlighted; no C&AG comments', 'Read the notes on claims'],
      ['Related parties', 'Watch', '₹5,704 cr placed with state-owned GSFS; ₹537 cr put into two loss-making subsidiaries in FY26 by converting dues into shares', 'The state is owner, banker and partner'],
      ['Use of cash', 'Watch', 'About ₹7,200 cr and no approved plan; dividend follows the state\'s guidelines (36% of FY26 profit)', 'The biggest governance question'],
      ['Legal claims', 'Watch', 'Tax demands of ₹1,689 cr and a Vedanta claim of over ₹1,200 cr, neither provided for', 'Up to ₹31 a share if all were lost'],
      ['Regulatory record', 'Good', 'No penalty from SEBI or the exchanges in three years', 'No red flag'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard: AMBER overall', source: 'Annual report FY26; Q1FY27 presentation and call; CARE (19-Aug-2026)' },
    { exhibit: { type: 'table', title: 'Claims and disputes, in the words of the filings', head: ['Matter', 'What the filing says', 'Amount'], wide: [1], rows: [
      ['Vedanta', 'Vedanta "has averred claims" over gas allocated between April 2023 and March 2024. The company denies them and says there is no arbitration agreement', 'Over ₹1,200 cr'],
      ['Income tax', 'Disputed demands not provided for. The auditor draws attention to them', '₹1,689 cr'],
      ['Jubilant Offshore', 'The partner in the KG gas block defaulted on cash calls. Fully provided', '₹527 cr'],
      ['Area rights', 'Two other licence holders complained to the regulator (PNGRB) of "unauthorized development / operations" by the company; it has complained against one of them', 'Not quantified'],
      ['GSPC LNG', 'Interest on late payments to contractors not provided for. Adani Ports has challenged an arbitration award on port facilities in the Bombay High Court', '₹90 cr of interest; the rest not quantified'],
      ['KG block sale to ONGC', 'The final price adjustment, and the value of six further discoveries, are still open', 'Not quantified'],
    ], source: 'Annual report FY26: standalone audit report and notes 44-45, consolidated audit report (PDF pages 147, 205, 224-227, 277). These are claims, not findings.' } },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS of ₹${n1(F.eps[0])}, ₹${n1(F.eps[1])} and ₹${n1(F.eps[2])}, in line with the two brokers on the same basis`,
  blocks: [
    { p: `Profit stays roughly flat for two years. CNG grows, but the Morbi and trading windfalls of the June quarter fade. We build city gas from volume and margin per unit, and trading from management's guidance. Other income rises as cash builds up at about 7%.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow (₹ crore)', from: 'FY25', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' }, { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' }, { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' }, { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Annual report FY26, Screener.in, GAM estimates. FY25 growth is against the old Gujarat Gas. FY25 capex and free cash flow include the pipelines. Finance cost is about ₹60 cr a year. FY25 other income is after ₹862 cr of one-off costs.' } },
    { exhibit: { type: 'table', title: 'EBITDA by business (₹ crore)', head: ['', 'FY26', ...F.years], rows: [...[['City gas', 'cgd'], ['Gas trading', 'trd'], ['Oil & gas production', 'ep'], ['Wind power', 'wind']].map(([nm, k]) => [nm, n0(A26[k + 'Ebitda']), ...F.seg[k].adjEbitda.map(n0)]), ['Costs not allocated (Screener basis)', '−178', ...F.unalloc.map(v => `−${n0(-v)}`)], { hl: true, cells: ['**EBITDA**', '**3,186**', ...F.ebitda.map(v => `**${n0(v)}**`)] }], source: 'Annual report FY26, note 57; Screener.in; GAM estimates' } },
    { exhibit: { type: 'table', title: 'GAM against the street', head: ['', 'GAM', 'MOSL', 'PL', 'BOB Capital Markets*'], rows: [
      ['FY27E EBITDA (₹ cr)', n0(F.ebitda[0]), ...ST.map(s => n0(s.ebitda[0]))], ['FY28E EBITDA (₹ cr)', n0(F.ebitda[1]), ...ST.map(s => n0(s.ebitda[1]))], ['FY27E EPS (₹)', n1(F.eps[0]), '23.4', '26.2', '24.3'], ['FY28E EPS (₹)', n1(F.eps[1]), '23.4', '25.6', '28.8'],
    ], source: 'Broker notes of 12-Aug-2026; GAM Research. *Consolidated, including the LNG terminal and power plants, so not directly comparable.' } },
    { callout: '**Where we could be wrong:** FY28E city gas margin. Each ₹0.5 per scm moves EBITDA by about ₹180 cr (6%). BOB Capital Markets has ₹6.5 per scm by FY28E; we have ₹5.6.' },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };

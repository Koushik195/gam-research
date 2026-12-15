// POWERGRID report, part 3: competitive position, guidance record, earnings quality, ownership and governance.
const X = require('./POWERGRID.ctx');
const { n0, n1, n2, rup, OPS, NET, TB, CX, OO, C26, C25, BS, K, GOV, D, REP, ADJ, ONEOFF, SH, A, b, STD, Q1, OI } = X;
const T = 0.2517, OWN = D.ownership.jun26, yrs = ['FY23', 'FY24', 'FY25', 'FY26'], fy = y => 2000 + +y.slice(2);
const o25 = ONEOFF[2025], o26 = ONEOFF[2026];

const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Moat', title: 'Competitive position: the moat is the regulated book and the cheapest capital, not the auctions',
  blocks: [
    { exhibit: { type: 'table', title: 'What protects Power Grid, and what does not', head: ['Source', 'Strength', 'Evidence'], wide: [2], rows: [
      ['Regulated contracts on existing assets', 'Strong', 'CERC tariffs for the life of each asset (35 years); 15.5% post-tax RoE kept for pre-2024 assets in the 2024-29 rules'],
      ['Scale and grid know-how', 'Strong', `${n0(NET.Jun26.ckm)} ckm, ~${NET.Mar26.irSharePct}% of inter-regional capacity, ${NET.Mar26.hvdc} HVDC links; availability ${OPS.availabilityPct.FY26}%`],
      ['Payment security', 'Strong', `National transmission pool and late-payment-surcharge rules; collection ${OPS.collectionPct.FY26}% of billing in FY26`],
      ['Cost of capital', 'Strong', 'Domestic AAA; borrows at ~6.8% on average; TBCB equity funded from internal cash'],
      ['Share of auctions (TBCB)', 'Medium', `${TB.FY26.sharePct}% of annual tariff awarded in FY26, ${TB.FY27toJul.sharePct}% in FY27 to July; rivals bid hard (Adani Energy Solutions, Sterlite, Tata Power)`],
      ['Pricing power', 'None', 'Returns are set by CERC or by the winning bid; nobody pays more than that'],
    ].map(r => r.map(rup)), source: 'CERC Tariff Regulations 2024-29; company presentations; GAM Research' } },
    { callout: '**Our view:** the moat protects the return on what is already built, and Power Grid\'s low cost of capital lets it win about half the auctions. It does not protect the return on new work: in auctions the winner\'s return is competed down, which is why bid projects earn less than the regulated book.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Guidance record', kicker: 'Guidance', title: 'Guidance record: FY26 capex and capitalisation guides beaten; FY27 on track after Q1; the "temporary" Q1 drag still to prove',
  blocks: [
    { exhibit: { type: 'table', title: 'What management said and what happened', head: ['When', 'What was said', 'Outcome'], wide: [1, 2], rows: [
      ['FY26 initial guide (2025)', 'FY26 capex ~₹28,000 cr; capitalisation ₹25,000 cr', `Capex raised to ₹32,000 cr (Feb-2026) and ₹35,000 cr (Mar-2026); delivered ₹${n0(CX.capex.FY26)} cr. Capitalisation ₹${n0(CX.capitalisation.FY26)} cr. **Beat**`],
      ['FY22-FY26', 'Availability above the CERC norm', `${Math.min(...['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => OPS.availabilityPct[y]))}-${Math.max(...['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => OPS.availabilityPct[y]))}% each year. **Met**`],
      ['FY26', 'Dividend maintained', `₹${K.dps.FY26.toFixed(2)} a share, the same as FY25 (53% payout). **Met**`],
      ['May-2026', 'FY27 capex ₹37,000 cr, capitalisation ₹30,000 cr; FY28 capex "₹40,000-45,000 cr", capitalisation ₹35,000 cr', `Q1FY27: capex ₹${n0(CX.capex.Q1FY27)} cr (21% of the year), capitalisation ₹${n0(CX.capitalisation.Q1FY27)} cr (18%); management flagged upside. **On track**`],
      ['Aug-2026', 'The Q1FY27 profit drag (~₹560 cr) is regulatory timing and temporary', 'Half is the step-down on ageing assets, which recurs. **Open**'],
    ].map(r => r.map(rup)), source: 'Q4FY26 call (CMD, May-2026); press reports of the Feb-2026 analyst meet and the 24-Mar-2026 business update; Q1FY27 webinar (7-Aug-2026)' } },
    { callout: `**Why it matters:** recent capex guidance has been conservative, so we use it rather than haircut it (₹${X.AS.capex.map(n0).join(' / ')} cr for FY27-29E). Capitalisation is where delays bite (FY25 was only ₹${n0(CX.capitalisation.FY25)} cr) and it drives earnings, so our revenue path stays below what full delivery would give.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: `Earnings quality: FY26 EPS ₹${n2(REP[2026])} includes ~₹${n2(REP[2026] - ADJ[2026])} of one-offs; before them EPS fell ~4%`,
  blocks: [
    { p: `Power Grid's reported profit is clean in cash terms (operating cash ₹${n0(A.cfo[b])} cr in FY26, ${Math.round(A.cfo[b] / A.pat[b] * 100)}% of profit) but noisy year to year because of regulatory accounting. FY26 carried a ₹${o26.dtRemeasure} cr deferred-tax credit from the expected move to the new tax regime (Q4FY26) and ₹${n0(OO.FY26.priorPeriod)} cr of prior-period tariff true-ups; FY25 carried ₹${n0(OO.FY25.priorPeriod)} cr of true-ups. Taking those out (true-ups after tax at 25.17%), EPS was ₹${n2(ADJ[2025])} in FY25 and ₹${n2(ADJ[2026])} in FY26, down ${Math.round((1 - ADJ[2026] / ADJ[2025]) * 100)}%, against a reported rise of ${Math.round((REP[2026] / REP[2025] - 1) * 100)}%. We also leave in interest on the gap between provisional and final tariffs (₹${n0(OO.FY26.diffTariffInterest)} cr in FY26, ₹${n0(OO.FY25.diffTariffInterest)} cr in FY25, but only ₹${OO.Q1FY27.diffTariffInterest} cr in Q1FY27): it recurs, but it is falling and is part of why we sit below the street.` },
    { exhibit: { type: 'table', title: 'From reported to "before one-offs" (₹ crore)', head: ['', 'FY25', 'FY26'], rows: [
      ['Reported profit (consolidated)', n0(C25.pat), n0(C26.pat)],
      ['Less: prior-period tariff true-ups, after tax', `(${n0(o25.trueUps)})`, `(${n0(o26.trueUps)})`],
      ['Less: deferred-tax remeasurement (new tax regime)', '–', `(${n0(o26.dtRemeasure)})`],
      { hl: true, cells: ['**Profit before one-offs**', `**${n0(ADJ[2025] * SH)}**`, `**${n0(ADJ[2026] * SH)}**`] },
      ['EPS reported / before one-offs (₹)', `${n2(REP[2025])} / ${n2(ADJ[2025])}`, `${n2(REP[2026])} / ${n2(ADJ[2026])}`],
      ['Memo: interest on differential tariff (left in)', n0(OO.FY25.diffTariffInterest), n0(OO.FY26.diffTariffInterest)],
      ['Memo: net regulatory-deferral movement, after tax (in reported profit)', n0(C25.rdaNet), n0(C26.rdaNet)],
    ], source: 'AR FY26 (notes 35 and 41, tax note); Q4FY26 presentation; GAM Research' } },
    { exhibit: { type: 'table', title: 'Accounting items a reader should know', head: ['Item', 'What it does', 'Size'], wide: [1, 2], rows: [
      ['Regulatory deferral accounts', 'Amounts recoverable from (or payable to) customers under CERC rules, shown below profit before tax', `Net −₹${n0(-C26.rdaNet)} cr in FY26 (mostly the reversal matching the deferred-tax credit); balance ₹${n0(BS.rdaAsset)} cr`],
      ['Finance-lease accounting for new TBCB lines', 'Tariff booked as interest on a lease receivable (front-loaded), no depreciation', `Receivables ₹${n0(BS.leaseReceivablesPv)} cr (₹${n0(BS.leaseReceivablesPvFY25)} cr)`],
      ['Smart meters (service concession)', 'Construction income booked near cost', `₹${n0(X.BIZ.smartMeters.FY26)} cr of FY26 revenue`],
      ['Capitalised interest', 'Interest on borrowing for projects under construction is added to their cost', `₹${n0(2021.97)} cr in FY26 (₹${n0(1125.62)} cr in FY25)`],
      ['Screener\'s FY26 presentation', 'Puts the regulatory-deferral reversal in expenses and grosses up other income; EBITDA ₹32,831 cr vs ₹37,979 cr on the company\'s lines', 'Restated in our model (POWERGRID.patch.js)'],
    ], source: 'AR FY26 consolidated notes 35, 36, 41 and 49; GAM Research' } },
    { callout: '**Our read:** the one-offs are legitimate regulatory accounting, not tricks, but they make reported growth misleading in both directions. On a clean basis profit has been flat to down for four years; the forecasts and our P/E cross-check use the clean basis, and book value (our method) is barely affected.' },
  ],
};

const ownership = {
  id: 'ownership', nav: 'Ownership & governance', kicker: 'Ownership & governance', title: `Ownership and governance: government ${OWN.promoters}%; a board that has been short of independent directors`,
  blocks: [
    { pair: [
      { type: 'hbar', title: 'Shareholding, Jun-2026', unit: '%', x: ['Government of India', 'Foreign institutions', 'Domestic institutions', 'Public and others'], series: [{ name: 'Jun-2026', values: [OWN.promoters, OWN.fiis, OWN.diis, Math.round((OWN.public + OWN.government) * 100) / 100], fmt: 'pct' }], labels: 'all', source: OWN.src },
      { type: 'column', title: 'Dividends paid: ₹8,371-11,219 cr a year', unit: '₹ crore', x: Object.keys(K.dividendsPaid), series: [{ name: 'Dividends paid', values: Object.values(K.dividendsPaid), fmt: 'num' }], labels: 'all', source: 'AR FY26 five-year table' },
    ] },
    { exhibit: { type: 'table', title: 'Governance checklist', head: ['Area', 'What we found', 'Our view'], wide: [2], rows: [
      ['Control', `Government of India ${OWN.promoters}% through the Ministry of Power; ${n0(OWN.shareholders)} shareholders`, 'Policy goals (grid build-out, dividends) come first; minority interests broadly aligned'],
      ['Board independence', GOV.board, 'Weak: a recurring PSU issue, fixed only by government appointments'],
      ['Management', `${GOV.cmd}. ${GOV.finance}.`, 'Experienced engineers; two of the top posts on additional charge'],
      ['Audit', GOV.auditors, 'Standard for a CPSE'],
      ['Related parties', `Loans to its own TBCB subsidiaries ₹${n0(STD.FY26.loansToRelated)} cr (standalone, Mar-26), interest ₹${n0(STD.interestFromSubs.FY26)} cr; all eliminated on consolidation`, 'Inside the group; consolidated figures are what we use'],
    ].map(r => r.map(rup)), source: GOV.src } },
    { callout: '**Our read:** governance is typical of a large central PSU: honest books and steady dividends, but a board the government keeps short of independent directors and senior posts left on additional charge. It does not change our numbers; it is a reason not to pay a premium for "quality".' },
  ],
};

module.exports = { moat, guidance, quality, ownership };

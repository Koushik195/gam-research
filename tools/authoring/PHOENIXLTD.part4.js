// Phoenix Mills report, part 4: guidance and latest quarter, earnings quality, ownership, governance, forecasts.
const X = require('./PHOENIXLTD.ctx2');
const { C, D, F, A, AS, n0, n1, pc, A26, A25, Q1, Q1p, mi, TAX_ONLY, CPP, rental } = X;
const GV = C.governance, MN = C.management, OH = D.ownership, AC = C.accounting, EST = D.street.estimates.rows, rs = s => s.replace(/\bRs ?(?=\d)/g, '₹');
const g = (a, c) => pc((a / c - 1) * 100), q = C.q1fy27, r1 = a => a.map(v => (v == null ? '–' : n1(v))), r0 = a => a.map(v => (v == null ? '–' : n0(v)));

const guidance = {
  id: 'guidance', nav: 'Latest quarter & guidance', kicker: 'Latest', title: 'Q1FY27: rent +17% and EBITDA +14%, yet the share fell 6%: flats lost money and two malls are later than hoped',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue', '953', n0(q.revenue), g(q.revenue, 953)], ['Operating EBITDA', '564', n0(q.ebitda), g(q.ebitda, 564)],
      ['of which annuity businesses (malls, offices, hotels)', n0(Q1p.annuityEbitda), n0(Q1.annuityEbitda), g(Q1.annuityEbitda, Q1p.annuityEbitda)], ['of which flats and others', n0(Q1p.resiEbitda), `−${-Q1.resiEbitda}`, '–'],
      ['Retailer sales in the malls', n0(Q1p.consumption), n0(Q1.consumption), g(Q1.consumption, Q1p.consumption)], ['Retail rental income', n0(Q1p.retailRental), n0(Q1.retailRental), g(Q1.retailRental, Q1p.retailRental)],
      ['Office income', n0(Q1p.officeRev), n0(Q1.officeRev), g(Q1.officeRev, Q1p.officeRev)], ['Hotel income', n0(Q1p.hotelRev), n0(Q1.hotelRev), g(Q1.hotelRev, Q1p.hotelRev)],
      { hl: true, cells: ['**Profit to shareholders**', '**241**', `**${n0(q.patToOwners)}**`, `**${g(q.patToOwners, 241)}**`] }, ['Capex in the quarter', 'n.a.', n0(q.capex), '₹716 cr of it Chandigarh land'], ['Net debt, company basis (end of quarter)', 'n.a.', n0(q.netDebt), `₹3,160 cr at Mar-2026`],
    ], source: 'Q1FY27 and Q1FY26 presentations; Screener.in. n.a. = not taken from the filings for this report' } },
    { p: 'The annuity businesses did well. The share still fell about 6% the day after (press reports), because flats swung to a loss, profit per share was below what brokers had pencilled in, and the Kolkata and Surat malls are now a second-half-FY28 event. That reaction tells you how much good news the price already held.' },
    { exhibit: { type: 'table', title: 'What management has said', head: ['Guidance'], rows: C.guidance.items.map(s => [rs(s)]), source: 'Q1FY27 call (29-Jul-2026) and presentation; Q4FY26 call (29-Apr-2026); AR FY26' } },
    { callout: '**Earnings momentum: AMBER.** Rent and annuity EBITDA are accelerating. Reported EBITDA growth will be slower in FY27E (+8% on our numbers) because flat profits fall away, and interest rises with each CPP tranche.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: the cash is real, but three accounting facts change how the numbers should be read',
  blocks: [
    { exhibit: { type: 'table', title: 'What to adjust for', head: ['Item', 'The facts', 'What we do'], wide: [1, 2], rows: [
      ['Profit before and after partners', `Data services show ₹1,557 cr of FY26 net profit; ₹${n0(C.nci.profitShareFY26)} cr of it belongs to partners. Profit to shareholders was ₹1,224 cr, ₹34.2 a share`, 'Every profit figure in this report is profit to shareholders; a P/E on ₹1,557 cr would be wrong'],
      ['The price owed to CPP', rs(GV.offBalanceSheet) + '. ' + rs(C.ismdpl.wording), `Treated as debt of ₹${n0(CPP.unpaid)} cr in our enterprise value, at every date since the agreement`],
      ['Malls carried at cost', rs(AC.investmentProperty), 'Book value understates the malls, so P/B looks high (about 6 times) and return on equity is not comparable with builders\''],
      ['Other income', `FY26 ₹${n1(AC.otherIncomeTotalFY26)} cr: ` + AC.otherIncomeFY26.map(r => `${r[0].toLowerCase()} ₹${n1(r[1])} cr`).join(', '), `About ₹100 cr is gains and tax-refund interest that need not recur; we forecast ₹${AS.otherIncome.join(' / ')} cr`],
      ['One-time items', rs(AC.exceptional), 'FY23 profit of ₹1,335 cr is not a base; FY26 is clean apart from ₹29 cr'],
      ['Interest capitalised', `₹${n1(AC.interestCapitalisedFY26)} cr in FY26 against ₹${n1(AC.financeCostFY26)} cr charged`, 'Small; no adjustment'],
    ], source: 'AR FY26 (notes 6-7, 32, 36, 53, 58); Q4FY26 presentation; Screener.in' } },
    { pair: [
      { type: 'column', title: 'Operating profit turns into cash', unit: 'Cash from operations ÷ EBITDA (%)', x: 'A.labels', from: 'FY19', series: [{ name: 'CFO / EBITDA', ref: 'A.cfoToEbitda', fmt: 'pct' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Tenants pay within a month', unit: 'Receivable days', x: 'A.labels', from: 'FY19', series: [{ name: 'Receivable days', ref: 'A.debtorDays', fmt: 'num' }], labels: 'all', source: 'Screener.in. FY21-22: Covid rent deferrals' },
    ] },
    { callout: '**Accounting flag: AMBER.** We found no sign of aggressive accounting: revenue is rent collected within a month, and the auditor\'s opinion is clean. The flag is for presentation. A ₹4,193 cr obligation is in a note and not on the balance sheet, and headline profit on data services is before partners. Both make the company look cheaper and less indebted than it is.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `Promoters (the Ruia family and its entities) hold ${OH.categoriesPct.promoter}%. Foreign funds hold ${OH.categoriesPct.fii}%, down from 36.3% in June 2025, and Indian institutions ${OH.categoriesPct.dii}%, up from 12.7%. The public holds only ${OH.categoriesPct.public}%. We did not open the exchange's June 2026 shareholding pattern, so we cannot name the largest funds or confirm that no promoter shares are pledged; we found no pledge in the sources we read.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding by category (30-Jun-2026)', head: ['Category', '% of shares'], rows: [['Promoters', OH.categoriesPct.promoter + '%'], ['Foreign institutions', OH.categoriesPct.fii + '%'], ['Indian institutions', OH.categoriesPct.dii + '%'], ['Public and others', OH.categoriesPct.public + '%']], source: 'Screener.in (BSE shareholding pattern, Jun-2026)' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a promoter-chaired board with half independents, global pension funds as co-owners, and one disclosure we would like to see improved',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role'], rows: MN.people, source: 'Q1FY27 presentation and call; AR FY26' } },
    { verdicts: [
      ['Board', 'Good', rs(MN.board) + '. ' + rs(MN.note), 'Half the board is independent. Running the company without a managing director is unusual; watch how decisions are shared between the two whole-time directors and the chairman.'],
      ['Institutional partners', 'Good', rs(GV.partners), 'CPP and GIC do their own diligence and see asset-level accounts. Few Indian property companies have that kind of outside check.'],
      ['Audit', 'Good', rs(GV.auditor), 'No qualification in the reports we read.'],
      ['CPP buyout disclosure', 'Watch', rs(GV.offBalanceSheet), 'Disclosed, but an investor who reads only the balance sheet misses ₹4,193 cr. The price (about 19 times FY25 EBITDA) was fixed with a willing seller and each tranche needs a fresh independent valuation.'],
      ['Pledges and promoter dealings', 'Not checked', rs(GV.pledge), 'We found nothing adverse, but we did not read the shareholding pattern or the related-party note line by line. Treat this as unverified, not as cleared.'],
      ['Credit ratings', 'Not checked', rs(GV.rating), 'The rationales would show how lenders see the buyout; we could not open them.'],
      ['Dividends', 'Neutral', rs(GV.dividend), 'Low payout; cash goes into projects and the buyout. Reasonable while returns on new malls are good.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (board\'s report, auditor\'s reports, notes 53, 58); Q1FY27 presentation; GAM Research' },
    { callout: '**Governance flag: GREEN**, with two items we could not verify (pledges, rating rationales) listed above. The share count has barely changed since FY22, the partners are first-rate institutions, and the audit is clean. Our concern with Phoenix is price and the unrecorded obligation, which we score under Accounting and Valuation.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Forecasts', kicker: 'Forecasts', title: `Forecasts: EBITDA up ${Math.round((Math.pow(F.ebitda[2] / A26.consEbitda, 1 / 3) - 1) * 100)}% a year to FY29E and EPS up ${Math.round((Math.pow(F.eps[2] / A.eps[11], 1 / 3) - 1) * 100)}%, close to the brokers we could compare with`,
  blocks: [
    { exhibit: { type: 'table', title: 'Build-up (₹ crore)', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Malls and other annuity: revenue', n0(A25.retailRev), n0(A26.retailRev), ...r0(F.seg.retail.revenue)], ['Malls: EBITDA after corporate costs', n0(A25.retailEbitda), n0(A26.retailEbitda), ...r0(F.seg.retail.adjEbitda)],
      ['Offices: EBITDA', n0(A25.officeEbitda), n0(A26.officeEbitda), ...r0(F.seg.office.adjEbitda)], ['Hotels: EBITDA', n0(A25.hotelEbitda), n0(A26.hotelEbitda), ...r0(F.seg.hotel.adjEbitda)], ['Flats and others: EBITDA', n0(A25.resiEbitda), n0(A26.resiEbitda), ...r0(F.seg.resi.adjEbitda)],
      { hl: true, cells: ['**Consolidated EBITDA**', `**${n0(A25.consEbitda)}**`, `**${n0(A26.consEbitda)}**`, ...F.ebitda.map(v => `**${n0(v)}**`)] },
      ['Depreciation', n0(A.dep[10]), n0(A.dep[11]), ...r0(F.dep)], ['Finance cost', n0(A.interest[10]), n0(A.interest[11]), ...r0(AS.interest)], ['Other income', n0(A.otherIncome[10]), n0(A.otherIncome[11]), ...r0(F.otherIncome)],
      ['Profit before tax', n0(A.pbt[10]), n0(A.pbt[11]), ...r0(F.pbt)], [`Tax (${TAX_ONLY}% in forecasts)`, '288', '475', ...r0(F.pbt.map(p => p * TAX_ONLY / 100))], ['Partners\' share of profit', '323', '333', ...r0(mi.map(r => r.total))],
      { hl: true, cells: ['**Profit to shareholders**', `**${n0(A.pat[10])}**`, `**${n0(A.pat[11])}**`, ...F.pat.map(v => `**${n0(v)}**`)] }, ['EPS (₹)', n1(A.eps[10]), n1(A.eps[11]), ...r1(F.eps)],
    ], source: 'Company presentations, Screener.in, AR FY26; GAM estimates. FY25 tax = profit before tax less profit after tax. In the model file, tax and partners\' share are one line' } },
    { p: `**Partners' share.** GIC and the other partners take about ₹${n0(mi[0].other)} cr in FY27E, growing with their malls. CPP's share falls as Phoenix pays the tranches: we assume CPP is entitled to ${AS.businessLines.minorities.cppSharePct.join('% / ')}% of the Island Star platform's profit (₹${AS.businessLines.minorities.ismdplProfit.join(' / ')} cr) over FY27E-FY29E. The stake path and the platform profit are our estimates; the company gives neither. **Interest** rises from ₹${n0(A.interest[11])} cr to ₹${AS.interest[2]} cr because the tranches and part of the capex are borrowed.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' }, { name: 'Operating EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Finance cost', values: [...A.interest.slice(8), ...AS.interest] }, { name: 'Depreciation', ref: 'fin.dep' }, { name: 'Net profit to shareholders', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash & investments (forecasts: net of debt and minorities)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM estimates. Cash is gross in actual years; in forecasts it is net of borrowings and of partners\' equity at book (negative = net debt). CPP tranches are not in the forecast cash line: they are deducted in the valuation, and forecast book value does not carry their charge to equity' } },
    { exhibit: { type: 'table', title: 'Our numbers against the brokers we could read', head: ['', 'GAM', ...EST.map(e => e.broker)], rows: [
      ['Revenue FY27E / FY28E / FY29E (₹ cr)', r0(F.sales).join(' / '), ...EST.map(e => r0(e.revenue).join(' / '))], ['EBITDA FY27E / FY28E / FY29E (₹ cr)', r0(F.ebitda).join(' / '), ...EST.map(e => r0(e.ebitda).join(' / '))], ['EPS FY27E / FY28E / FY29E (₹)', r1(F.eps).join(' / '), ...EST.map(e => r1(e.eps).join(' / '))],
    ], source: 'Emkay (29-Jul-2026); SBI Securities (25-Jun-2026); GAM estimates. – = not given' } },
    { callout: '**Our disagreement with the street is not about earnings.** Our EBITDA is within 3% of Emkay\'s in each year. It is about what to pay for them.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };

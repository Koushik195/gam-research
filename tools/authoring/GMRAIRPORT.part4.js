// GMR Airports report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./GMRAIRPORT.ctx');
const { C, D, F, AS, SG, M, n0, n1, ebSep, MULT, Q1, QS } = X;
const Q = C.q1fy27, G = C.guidance, F26 = C.fy26;
const sq = q => QS.find(r => r.q === q), mq = q => M.quarterly.pat[M.quarterly.labels.indexOf(q)];
const qcols = ['Q1FY26', 'Q4FY26', 'Q1FY27'];
const gr = (a, b) => Math.round((a / b - 1) * 100);

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: revenue +${gr(Q.revenue, Q.revenuePrev)}% and EBITDA +${gr(Q.ebitda, Q.ebitdaPrev)}% on flat traffic, and a profit to owners after a loss a year earlier`,
  blocks: [
    { p: `In the Jun-2026 quarter GAL's airports handled ${n1(Q.pax)} mn passengers (+${Q.paxGrowth}%): Delhi +${Q.delPaxGrowth}%, Hyderabad −${Math.abs(Q.hydPaxGrowth)}%, Goa −${Math.abs(Q.goaPaxGrowth)}%. Revenue was ₹${n0(Q.revenue)} cr (+${gr(Q.revenue, Q.revenuePrev)}%) and EBITDA ₹${n0(Q.ebitda)} cr on Screener's basis (company, incl. other income: ₹${n0(Q.ebitdaCo)} cr, +${gr(Q.ebitdaCo, Q.ebitdaCoPrev)}%). The growth came from the full-year effect of Delhi's tariff (from mid-April 2025), duty free run by GAL (from Jul-Sep 2025) and Goa's tariff normalising. Profit was ₹${n0(Q.pat)} cr, of which ₹${n0(Q.patOwners)} cr to owners (−₹${n0(Math.abs(Q.patOwnersPrev))} cr a year earlier). Net debt was ~₹${n0(Q.netDebt)} cr on the company's definition. ${Q.delDutyFree}.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated)', head: ['', ...qcols], rows: [
      ['Passengers, Delhi (mn)', ...qcols.map(q => n1(sq(q).delPax))],
      ['Passengers, Hyderabad (mn)', ...qcols.map(q => n1(sq(q).hydPax))],
      ['Revenue (₹ cr)', ...qcols.map(q => n0(sq(q).sales))],
      ['EBITDA, Screener basis (₹ cr)', ...qcols.map(q => n0(sq(q).coEbitda))],
      ['Delhi revenue / EBITDA (₹ cr)', ...qcols.map(q => `${n0(sq(q).delRev)} / ${n0(sq(q).delEbitda)}`)],
      ['Hyderabad revenue / EBITDA (₹ cr)', ...qcols.map(q => `${n0(sq(q).hydRev)} / ${n0(sq(q).hydEbitda)}`)],
      ['Goa revenue (₹ cr)', ...qcols.map(q => n0(sq(q).goaRev))],
      ['Platform, new airports, others revenue (₹ cr)', ...qcols.map(q => n0(sq(q).othRev))],
      { hl: true, cells: ['**Profit to owners (₹ cr)**', ...qcols.map(q => `**${n0(mq(q))}**`)] },
    ], source: 'Company presentations (Q1FY26, Q4FY26 27-May-2026, Q1FY27 12-Aug-2026); Screener.in "Profit for EPS"' } },
    { exhibit: { type: 'table', title: 'What management and the company said (known by 30-Sep-2026)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Traffic', G.traffic],
      ['Capex', G.capex],
      ['Leverage', G.leverage],
      ['Dividends', G.dividend],
      ['Funding', C.fundraise.what],
      ['Credit', C.credit],
    ], source: 'JM Financial (28-May-2026); Q1FY27 presentation (12-Aug-2026); Sovrenn summary of the Q1FY27 call (24-Aug-2026; the transcript was not available to us); Multibagg (12-Aug-2026)' } },
    { callout: `**What happened after the results (to 30-Sep):** Hyderabad's new tariff took effect on 1-Sep-2026 at a flat yield; August traffic was ${C.traffic.aug26.replace('August 2026: ', '')}; Bhogapuram was inaugurated on 1-Aug-2026; ADP converted 25.5 lakh OCRPS into 10.2 cr shares on 29-Sep-2026. Our FY27E EBITDA of ₹${n0(F.ebitda[0])} cr is ${gr(F.ebitda[0], X.opBy[2026])}% above FY26: Q1 ran at ₹${n0(Q1.coEbitda * 4)} cr annualised, and we expect Hyderabad to weigh on the rest of the year. Q2FY27 results are due by mid-November 2026.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: a clean audit, but profit to owners is a thin residual after interest, minorities and exceptional items',
  blocks: [
    { p: `${C.audit.auditor} gave an unqualified opinion on FY26. ${C.audit.kams} Six things to watch: (1) **minorities**: AAI and Telangana own 26% of Delhi and Hyderabad, so ₹${n0(F26.minorities)} cr of FY26 profit went to minority holders, more than the ₹${n0(F26.patOwners)} cr left for GAL's shareholders; (2) **exceptional items** (−₹${n0(Math.abs(F26.exceptional))} cr in FY26) and FX/derivative costs on the dollar bonds swing the bottom line; (3) **other income** (₹${n0(SG.annual[1].otherIncomeCo)} cr in the airports in FY26, plus treasury and JV income at the holding company) is excluded from our EBITDA; (4) **FCCB interest** to ADP accrues at 6.76% and is in finance cost; (5) **deferred tax and MAT credit** (₹657 cr at GHIAL) depend on future profits; (6) **book equity to owners is negative** (₹${n0(F26.equityOwners)} cr at Mar-26), so ROE and P/B mean nothing.` },
    { exhibit: { type: 'table', title: 'From the company\'s numbers to ours', head: ['', 'FY26', 'Q1FY27', 'Note'], wide: [3], rows: [
      ['EBITDA, company (incl. airports\' other income)', n0(F26.ebitdaCo), n0(Q.ebitdaCo), 'Company presentation'],
      ['EBITDA, Screener (operating profit)', n0(X.opBy[2026]), n0(Q.ebitda), 'Our basis: forecasts and multiples'],
      ['Net profit, incl. minorities', n0(F26.pat), n0(Q.pat), 'Company'],
      ['Exceptional items', n0(F26.exceptional), '–', 'AR FY26'],
      { hl: true, cells: ['**Net profit to owners (our line)**', `**${n0(F26.patOwners)}**`, `**${n0(Q.patOwners)}**`, 'Screener "Profit for EPS" (GMRAIRPORT.patch.js)'] },
      ['EPS (₹), on 1,055.9 cr shares', (F26.patOwners / X.SH0).toFixed(2), (Q.patOwners / X.SH0).toFixed(2), 'Diluted EPS counts 260 cr OCRPS shares'],
    ], source: 'Q4FY26 and Q1FY27 presentations; AR FY26 (27-Aug-2026); Screener.in schedules; GAM' } },
    { callout: '**Our approach:** we forecast segment EBITDA on Screener\'s basis and put other income, minorities and tax below it. The engine has no minority line, so our "tax" line carries tax and the minorities\' share together (55% / 50% / 45% of profit before tax in FY27-29E; 70% in FY26). Forecasts carry no exceptional items and no FX. Our historical multiples use Screener\'s operating profit and include minorities in EV, so they match the target on both counts.' },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `The promoter group owned ${CT.promoters}% at Jun-2026: the GMR group (G. M. Rao's family, through GMR Enterprises and other entities) and Groupe ADP, which became a co-promoter with the 2024 merger. ${OH.namedNote} Foreign investors held ${CT.fii}% (14.8% in Sep-2024), domestic institutions ${CT.dii}% and the public ${CT.public}%, across ${(CT.shareholders / 1e5).toFixed(1)} lakh shareholders. Free float is about 33%. The AR records that "${C.pledge.wording}"; the pledged percentage at Jun-2026 is a data gap.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h, p.toFixed(2) + '%']), ['Promoter group, total (Jun-26)', CT.promoters + '%'], ['Foreign investors (Jun-26)', CT.fii + '%'], ['Domestic institutions (Jun-26)', CT.dii + '%'], ['Public (Jun-26)', CT.public + '%']], source: OH.src } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: founder control shared with ADP, a clean audit, but pledged shares and personal guarantees tie GAL to the wider GMR group',
  blocks: [
    { p: D.governance.board },
    { verdicts: [
      ['Control and board', 'Moderate', 'Founder chairman; founder\'s family on the board; ADP\'s rights under the 19-Mar-2023 shareholders\' agreement.', 'Two strong promoters can check each other, or disagree.'],
      ['Group links', 'Watch', D.governance.relatedParty, 'GAL\'s credit is tied to the GMR group\'s borrowings.'],
      ['Capital structure', 'Watch', `OCRPS (${n1(C.shares.ocrps.remainingShares)} cr shares), ADP FCCB (~${n0(C.shares.fccb.sharesPrincipal)} cr shares from Mar-2028), ₹5,000 cr enabling resolution.`, 'Dilution decided largely by the promoters.'],
      ['Audit', 'Good', `${C.audit.auditor}; unqualified FY26 opinion.`, 'No qualification to flag.'],
      ['Regulatory disputes', 'Watch', 'Tariff appeals at TDSAT and the Supreme Court (AR FY26 key audit matter); DIAL\'s CP4 appeal filed 26-Jun-2025.', 'Outcomes can move cash both ways.'],
      ['Disclosure', 'Good', 'Airport-level revenue, EBITDA and traffic every quarter; monthly traffic filings.', 'Enough to model by airport.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (27-Aug-2026); company presentations; NSE filing (29-Sep-2026)' },
    { callout: '**Our view (an inference):** we found no regulator\'s finding against GAL itself. The governance risk is structural: the promoters decide the pace of dilution, and the group\'s pledges and guarantees link GAL to the rest of the GMR group. We rate governance AMBER.' },
  ],
};

const rep = s => s.replace('@GAM_EB27', n0(F.ebitda[0])).replace('@GAM_EB28', n0(F.ebitda[1])).replace('@GAM_PAT27', n0(F.pat[0])).replace('@GAM_PAT28', n0(F.pat[1]));
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EBITDA ₹${F.ebitda.map(n0).join(' / ')} cr; profit to owners ₹${F.pat.map(n0).join(' / ')} cr in FY27-29E`,
  blocks: [
    { p: `We forecast four segments (revenue growth and EBITDA margin each; table in the Goa and platform chapter). Capex ₹${AS.capex.map(n0).join(' / ')} cr; depreciation at ${AS.depRateOnGrossBlock}% of gross block; other income ₹${AS.otherIncome.map(n0).join(' / ')} cr; finance cost ₹${AS.interest.map(n0).join(' / ')} cr (about flat on FY26's ₹3,859 cr: debt peaks in FY27E); tax and minorities ${AS.taxRate.join(' / ')}% of profit before tax; no dividend. Shares ${n1(F.shares)} cr (after the 29-Sep-2026 conversion), with no further OCRPS conversions or equity raising. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Finance cost', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit to owners', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' },
    ], source: 'Screener.in (FY23-FY26, reported); GAM estimates (FY27-29E, no exceptional or FX items)' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: D.street.estHead, rows: D.street.estRows.map(r => (Array.isArray(r) ? r : { ...r, cells: r.cells.map(rep) })), source: 'Broker notes as cited in the street table; GAM Research. JM Financial\'s revenue is on a different (net) basis and is not shown.' } },
    { callout: D.street.estCallout.replace('@EBSEP', n0(ebSep)).replace('@MULT', MULT.base) },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };

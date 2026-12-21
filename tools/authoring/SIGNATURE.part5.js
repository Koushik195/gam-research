// Signatureglobal report, part B-5: ownership, governance, forecasts, street view.
const X = require('./SIGNATURE.ctx');
const { C, D, AS, A, F, ASJ, n0, n1, n2, price, fx, PS, ST, medTp, medTpEx, BK, shortDate, MULT, OWN, eeSep28, psSep28, multFor, N, chg, up } = X;
const O = D.ownership, MG = C.management, RP = C.relatedParties, G = C.guidance, L = A.labels.length - 1, f26 = C.fy26, H = D.evHistory;
const top5 = O.named.reduce((t, x) => t + x[1], 0);

const ownership = base => ({ ...base, blocks: [
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns Signatureglobal', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
    ...O.named.map(([n, p], i) => [n, `${n2(p)}%`, i === 0 ? 'A company of the promoter family. It also borrows from and lends to the listed company (see Governance)' : 'Promoter and executive director']),
    { hl: true, cells: ['**Promoter and promoter group (30-Jun-2026)**', `**${O.jun26.promoters}%**`, `${O.mar26.promoters}% in March 2026. We did not read a filing that explains the 0.09-point change`] },
    ['Foreign institutions', `${O.jun26.fii}%`, 'The company names Nomura, Vanguard, State Street, Norway\'s Government Pension Fund Global and IFC among its investors, without percentages'],
    ['Domestic institutions', `${O.jun26.dii}%`, 'Named by the company: Bandhan, Nippon India, HDFC Capital'], ['Public and others', `${O.jun26.public}%`, `${n0(O.jun26.holders)} shareholders`],
  ], source: 'BSE shareholding pattern at 30-Jun-2026 via Screener.in; annual report FY26, share-capital note (holders above 5% at 31-Mar-2026); Q1FY27 presentation p.25' } },
  { p: `**A family-controlled company with a small float.** The four Aggarwal brothers who run the company and their family company held ${n1(top5)}% between them at March 2026; the wider promoter group holds ${O.jun26.promoters}%. That leaves about 30% for everyone else, and institutions hold half of that. ${fx(O.pledge)}` },
  { callout: `**IFC is both a shareholder and a lender.** The company names it among its institutional investors, and in October 2025 it took ₹${n0(C.debt.ifcNcd)} cr of ${C.debt.ifcNcdRatePct}% debentures. A development-finance lender on the register is a mild positive for disclosure and standards; the 11% coupon shows what money costs the company.` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: four brothers in four executive seats, modest pay, small related-party dealings',
  blocks: [
    { p: `${MG.chairman.replace(/ \(.*/, '')} is chairman, ${MG.viceChairman} vice-chairman, ${MG.md} managing director and ${MG.jmd} joint managing director. All four are promoters and brothers. ${MG.ceo} is chief executive and speaks for the company on results calls; ${MG.cfo.replace(/ \(.*/, '')} has been chief financial officer since August 2024. Each promoter director was paid ₹${MG.promoterPayEach} cr in FY26 (₹${n2(MG.promoterPayEachFy25)} cr in FY25); the chief executive ₹${MG.ceoPay} cr. The company had ${n0(C.snapshot.employeesCompany)} employees of its own and ${n0(C.snapshot.employeesGroup)} across the group.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Promoter holding and pledge', `${O.jun26.promoters}% held. ${fx(O.pledge)}`, 'AMBER'],
      ['Board', 'Four executive board seats are held by one family. The chairman is an executive and a promoter. A professional chief executive runs operations', 'AMBER'],
      ['Pay', `₹${MG.promoterPayEach} cr for each promoter director, ${MG.payRatioToMedian} of the median employee's pay; ₹9.6 cr for the four against FY26 employee cost of ₹${n0(f26.employee)} cr. Not high for a company of this size`, 'GREEN'],
      ['Related-party dealings', `${fx(RP.sarvpriya)}. ${fx(RP.skyfull)}. ${fx(RP.relatives)}. ${fx(RP.ceoLoan)}. ${RP.statement}. Amounts are small against ₹${n0(f26.revenue)} cr of revenue, but lending to a promoter-group company is a practice we would rather not see`, 'AMBER'],
      ['Audit', `${MG.auditor}; opinion ${C.audit.opinion.toLowerCase()}`, 'GREEN'],
      ['Guidance record', `FY25: pre-sales target met (₹${n0(H.preSales.FY25)} cr against ₹${n0(G.fy25PreSalesGuidance)} cr); collections and revenue missed. FY26: pre-sales ₹${n0(H.preSales.FY26)} cr against ₹${n0(G.fy26PreSalesGuidanceOriginal)} cr, collections ₹${n0(H.collections.FY26)} cr against ₹${n0(G.fy26CollectionsGuidanceOriginal)} cr, revenue ₹${n0(f26.revenue)} cr against about ₹${n0(G.fy26RevenueGuidance)} cr. Management said in January 2026 that it would miss`, 'RED'],
      ['Disclosure', 'Quarterly presentations with project-level tables, a cash-flow bridge and net debt; calls each quarter with transcripts. "Embedded EBITDA" and "adjusted" margins are the company\'s own measures', 'GREEN'],
      ['Regulatory and legal', `We found no regulatory order against the company or its promoters in the documents read. Income-tax demands under appeal are about ₹${n0(C.contingent.incomeTaxDemands)} cr; customer and contractor cases are described as normal course`, 'GREEN'],
    ], source: 'Annual report FY26 (remuneration annexure; related-party note 42; contingent liabilities note 41; auditor\'s report); company presentations and calls. The exchange\'s pledge disclosure was not read' } },
    { callout: '**Verdict: AMBER.** Nothing we read points to money leaving the company: pay is modest, related-party amounts are small and the auditor is a large firm. The amber is for a board run by one family, loans to a promoter-group company, and above all for a guidance record that makes management\'s targets hard to rely on. Our forecasts sit below guidance for that reason.' },
  ],
};

const blk = AS.segments.find(s => s.key === 'prop'), mo = BK('Motilal').est, pct = a => a.map(g => (g > 0 ? '+' : '') + g + '%').join(' / '), cr = a => a.map(v => '₹' + n0(v) + ' cr').join(' / ');
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: 'Our forecasts: pre-sales of ₹9,000-10,700 cr a year; reported profit of ₹{{F.pat.0|num}} cr, ₹{{F.pat.1|num}} cr and ₹{{F.pat.2|num}} cr',
  blocks: [
    { p: 'We make two sets of forecasts. **Pre-sales** set the target: the value of homes sold in a year, times the margin embedded in them. **Reported profit** is what the accounts will show as homes sold years ago are handed over; it does not set the target, but it feeds the book value used in the P/B cross-check.' },
    { exhibit: { type: 'table', title: 'Pre-sales: ours against guidance and a broker (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      { hl: true, cells: ['**GAM base**', n0(H.preSales.FY26), `**${n0(PS.FY27E)}**`, `**${n0(PS.FY28E)}**`, `**${n0(PS.FY29E)}**`] }, ['Management guidance', '', n0(G.fy27PreSales), 'not given', 'not given'], ['Motilal Oswal (6-Aug-2026)', '', 'not found', n0(mo.preSales.FY28E), 'not found'],
      ['GAM bull', '', n0(PS.bull.FY27E), n0(PS.bull.FY28E), n0(PS.bull.FY29E)], ['GAM bear', '', n0(PS.bear.FY27E), n0(PS.bear.FY28E), n0(PS.bear.FY29E)], ['EBITDA embedded in base pre-sales (35%)', n0(H.embeddedEbitda.FY26), n0(PS.FY27E * 0.35), n0(PS.FY28E * 0.35), n0(PS.FY29E * 0.35)],
    ], source: 'Company presentations; Motilal Oswal as summarised by DSIJ and Trendlyne; GAM estimates' } },
    { p: `**Why ₹${n0(PS.FY27E)} cr and not ₹${n0(G.fy27PreSales)} cr.** ${fx(ASJ.preSales._why)}` },
    { exhibit: { type: 'table', title: 'What drives the reported numbers', head: ['Line', 'FY27E / FY28E / FY29E', 'Why'], wide: [2], rows: [
      ['**Revenue booked**', pct(blk.growth), fx(blk._why)], ['**Gross margin on it**', pct(blk.marginPct).replace(/\+/g, ''), fx(blk._marginWhy)], ['**Employee and other expenses**', cr(AS.unallocated), fx(ASJ._unallocWhy)],
      ['**Other income**', cr(AS.otherIncome), fx(ASJ._otherIncomeWhy)], ['**Interest charged to profit**', cr(AS.interest), fx(ASJ._interestWhy)],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Consolidated forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Motilal Oswal FY27E / FY28E'], rows: [
      ...[['Revenue', 'sales', 'revenue'], ['Operating profit before other income', 'ebitda', 'ebitda'], ['Other income (FY26 includes the ₹1,267 cr gain)', 'otherIncome'], ['Interest', 'interest'], ['Profit before tax', 'pbt']].map(([t, k, m]) => [t, n0(A[k][L]), ...[0, 1, 2].map(i => `{{F.${k}.${i}|num}}`), m ? `${n0(mo[m].FY27E)} / ${n0(mo[m].FY28E)}` : '']),
      { hl: true, cells: ['**Net profit**', `**${n0(A.pat[L])}**`, ...[0, 1, 2].map(i => `**{{F.pat.${i}|num}}**`), `${n0(mo.pat.FY27E)} / ${n0(mo.pat.FY28E)}`] }, ['EPS (₹)', n1(A.eps[L]), ...[0, 1, 2].map(i => `{{F.eps.${i}|n1}}`), ''], ['Book value per share (₹)', n0(A.bvps[L]), ...[0, 1, 2].map(i => `{{F.bvps.${i}|num}}`), ''],
    ], source: 'Screener.in; GAM estimates; Motilal Oswal (6-Aug-2026) as summarised by DSIJ. We found no consensus figures' } },
    { p: `**Against the one broker whose estimates we found.** Our revenue is within 2% of Motilal Oswal's in both years. Our FY27E profit is lower (₹{{F.pat.0|num}} cr against ₹${n0(mo.pat.FY27E)} cr) and our FY28E higher (₹{{F.pat.1|num}} cr against ₹${n0(mo.pat.FY28E)} cr), because we let the gross margin rise to 28% in FY28 as better-priced homes are handed over. Small changes in handover timing move these figures a great deal; neither set drives the valuation.` },
    { callout: '**What our model cannot show.** The engine has no way to forecast a developer\'s inventory, customer advances or project debt, so we publish no cash-flow or net-debt forecast from it. The valuation uses the last reported net debt (₹390 cr at June 2026). Motilal Oswal expects ₹360 cr at March 2027 and ₹400 cr at March 2028.' },
  ],
};

const S = D.street, older = [...S.older].sort((a, b) => a[1] < b[1] ? -1 : 1), moH = older.filter(o => /Motilal/.test(o[0])), mImp = t => multFor(t);
const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'Street view', title: `The street: five BUY ratings, median target ₹${n0(medTp)}, most of them cut hard over the past year`,
  blocks: [
    { p: fx(S.method) },
    { exhibit: { type: 'table', title: 'Broker targets standing on 30 September 2026', head: ['Broker', 'Rating', 'Target (₹)', 'Date', 'Method', 'How we know'], wide: [4, 5], rows: [
      ...ST.map(s => [/Kotak/.test(s.broker) ? `${s.broker} *` : s.broker, s.rating, n0(s.tp), /Kotak/.test(s.broker) ? `by ${shortDate(s.date)} *` : shortDate(s.date), fx(s.method) + (s.multiple && s.multiple !== 'n/a' ? `: ${fx(s.multiple)}` : ''), fx(s.note).replace(/ \(page read [^)]*\)/, '')]),
      { hl: true, cells: ['**Median of five**', '', `**${n0(medTp)}**`, '', `Without Kotak: ₹${n0(medTpEx)}`, `Share price ₹${n1(price)}; the median is ${n1(up(medTp))}% above it`] }, { hl: true, cells: ['**GAM Research**', `**${X.rating}**`, '**{{dcf.tp|num}}**', '30-Sep-26', `${n1(MULT.base)}x the EBITDA embedded in Sep-28E pre-sales, less net debt`, ''] },
    ], source: 'Investing.com analyst table; Trendlyne and DSIJ summaries of the notes. * Kotak: the date of the ₹940 target was not found; we infer it was standing by 11-Sep-2026. No note was read in full' } },
    { pair: [
      { type: 'column', title: 'Motilal Oswal has halved its target since January 2025', unit: 'Target price (₹)', x: [...moH.map(o => shortDate(o[1])), shortDate(BK('Motilal').date)], series: [{ name: 'Target', values: [...moH.map(o => o[2]), BK('Motilal').tp], fmt: 'inr' }], labels: 'all', source: 'Trendlyne list of research reports; DSIJ' },
      { type: 'hbar', title: 'What multiple each target implies on our numbers', unit: `EV ÷ Sep-28E embedded EBITDA of ₹${n0(eeSep28())} cr (x)`, x: [...ST.map(s => s.broker), 'Share price', 'GAM base'], series: [{ name: 'Multiple', values: [...ST.map(s => mImp(s.tp)), mImp(price), MULT.base].map(v => Math.round(v * 100) / 100), fmt: 'x' }], labels: 'all', highlight: 'GAM base', source: 'GAM arithmetic on our own Sep-28E pre-sales; brokers use their own estimates' },
    ] },
    { p: `**Where we differ.** Our target of {{dcf.tp|inr}} sits inside the brokers' range (₹${n0(Math.min(...ST.map(s => s.tp)))} to ₹${n0(Math.max(...ST.map(s => s.tp)))}) and about ${n0((X.V.tp / medTp - 1) * 100)}% above the median. We use the same form as Axis Direct and ICICI Securities, a multiple of embedded EBITDA, but we do not pick the multiple: it is what the market has paid for this stock since January 2024 (${n2(OWN.med)}x), cut by a fifth for the fall in other developers' valuations. Axis Direct's 3.5x is close to today's ${n2(OWN.now)}x, which amounts to saying the stock will not re-rate. Motilal Oswal's ₹1,000 is a project NAV; our own NAV, built from less information, is ₹${n0(N.now.navPs)}.` },
    { h: 'What the bears and bulls would argue' },
    { bullets: [
      '**Bear:** pre-sales have been at or below ₹2,020 cr in each of the last four quarters while the company guided to growth. At ₹5 crore a home the pool of buyers is thin, and Gurugram had 74% of the luxury launches in Delhi NCR in the first half of 2026.',
      '**Bear:** "embedded EBITDA" is a promise. Not one tower has been handed over; a 35% margin needs prices to hold and costs to behave for five years.',
      `**Bear:** on reported numbers the stock is at ${n1(price / F.eps[1])} times FY28E earnings and ${n1(price / A.bvps[L])} times a book value inflated by a re-valuation.`,
      `**Bull:** buyers owe ₹${n0(C.debt.committedReceivables)} cr on homes already sold, against a market value of about ₹${n0(Math.round(X.mcap / 100) * 100)} cr and net debt of ₹${n0(X.ndNow)} cr.`,
      `**Bull:** the stock has fallen by more than half from its peak and trades at the lowest multiple of embedded EBITDA since January 2024 (${n2(OWN.now)}x against a median of ${n2(OWN.med)}x).`,
      '**Bull:** two Sector 71 launches are due in the second half of FY27; one good launch adds ₹1,500-2,000 cr of pre-sales in a quarter, as Tonino Lamborghini Residences did.',
    ] },
  ],
};
module.exports = { ownership, governance, forecasts, street };

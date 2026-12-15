// Eris Lifesciences report, part 4: Q1FY27 and guidance, earnings quality (one-offs, amortisation, minorities, working
// capital), ownership, governance, forecasts vs the street (incl. the interest, other-income and EPS bridges).
const X = require('./ERIS.val');
const { C, D, F, A, AS, n0, n1, n2, SQ, QL, Q1, FY26, YRS, BL, epsU, ownersEps, preAmEps, MIN, minPs, AMORT, AMORT_F, amortPsF, epsRep, byBase, byPreAm, EXC_AT, SHR, DTL26, SHARES, plb, bob, mosl, CONS, ndOpen, ndEngine, intBuild, KD, CASH, KD26, ttmOi, b } = X;
const gp = (a, z) => `${z >= a ? '+' : '−'}${Math.abs(Math.round((z / a - 1) * 100))}%`;
const q0 = SQ.find(q => q.q === 'Q1FY26'), q1 = SQ.find(q => q.q === 'Q1FY27');
const G = C.governance, OW = D.ownership;
const intShare = (FY26.financeCost - F.interest[2]) * (1 - AS.taxRate[2] / 100) / SHARES / (ownersEps[2] - byBase[2026]) * 100;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: 'Q1FY27: revenue +13%, EBITDA +7%, profit +21%; domestic strong, gross margin and International weak',
  blocks: [
    { p: `Eris reported Q1FY27 on 29-Jul-2026. Revenue rose ${Q1.revenueGrowthPct}% to ₹${n0(Q1.revenue)} cr: DBF +${Q1.dbfGrowthPct}%, International +${Q1.intlGrowthPct}%. Gross margin fell 351 bp YoY to ${Q1.grossMarginPct}% (insulin and semaglutide growing fastest; Bhopal start-up costs), so EBITDA rose only ${gp(q0.ebitda, q1.ebitda)} to ₹${Q1.ebitda} cr (${Q1.ebitdaMarginPct}%). Lower interest (₹${Q1.financeCost} cr) and a ${Q1.taxPct}% tax rate took profit to ₹${Q1.pat} cr (EPS ₹${Q1.eps}). PL cut its FY27/28E EPS by 6%/3% after the results.` },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: ₹296 cr in Q1FY27', unit: 'EBITDA (₹ crore), consolidated', x: QL, series: [{ name: 'EBITDA', values: SQ.map(q => q.ebitda), fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Company decks' },
      { type: 'column', title: 'Quarterly EPS (Q4FY26 includes the ₹150 cr DTL credit)', unit: 'EPS (₹), to shareholders', x: 'Q.labels', series: [{ name: 'EPS', ref: 'Q.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Q1FY27 in one table (₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'YoY', 'Comment'], wide: [4], rows: [
      ['DBF revenue', n0(q0.dbf), n0(q1.dbf), gp(q0.dbf, q1.dbf), '~300 bp ahead of the covered market (management)'],
      ['DBF EBITDA (margin)', `${q0.dbfEbitda} (${n1(q0.dbfEbitda / q0.dbf * 100)}%)`, `${q1.dbfEbitda} (${n1(q1.dbfEbitda / q1.dbf * 100)}%)`, gp(q0.dbfEbitda, q1.dbfEbitda), 'Guided ~37% for FY27, H2 above H1'],
      ['International revenue', n0(q0.intl), n0(q1.intl), gp(q0.intl, q1.intl), 'EU business on hold after HALMED'],
      ['International EBITDA', n0(q0.intlEbitda), n0(q1.intlEbitda), gp(q0.intlEbitda, q1.intlEbitda), 'Remediation costs'],
      { hl: true, cells: ['**Revenue**', n0(q0.consRev), n0(q1.consRev), gp(q0.consRev, q1.consRev), ''] },
      { hl: true, cells: ['**EBITDA**', n0(q0.ebitda), n0(q1.ebitda), gp(q0.ebitda, q1.ebitda), `Margin ${Q1.ebitdaMarginPct}%`] },
      ['Depreciation / brand amortisation / interest', '–', `${Q1.dep} / ${Q1.amort} / ${Q1.financeCost}`, '', 'Amortisation ~₹57 cr a quarter'],
      { hl: true, cells: ['**Net profit to shareholders**', '118', '142', gp(118, 142), `Company PAT ₹${Q1.pat} cr; EPS ₹${Q1.eps}; tax ${Q1.taxPct}%`] },
    ], source: 'Q1FY27 deck p3, p8, p10, p12-13 (29-Jul-2026); Q2FY26 deck; Screener.in (profit to shareholders)' } },
    { exhibit: { type: 'table', title: 'What management guided (by 30-Sep-2026)', head: ['Item', 'Guidance', 'Date and source'], wide: [1], rows: C.guidance.map(g => [g.what.split(':')[0].split(' ').slice(0, 4).join(' '), g.what, `${X.shortDate(g.when)}; ${g.src}`]), source: 'Company decks and earnings calls (Nov-2025 to Jul-2026)' } },
    { callout: '**Our read:** the domestic business did what it said (+14%, ahead of the market); the miss was gross margin and International. Both have specific fixes management says are under way (Bhopal ramp-up by end-Q3FY27; EU re-inspection after Dec-2026), and both are in our numbers at a slower pace than guided.' },
  ],
};

const yrs = [2022, 2023, 2024, 2025, 2026];
const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: amortisation, a one-off tax credit and minorities sit between EBITDA and EPS; cash conversion fell in FY26',
  blocks: [
    { p: `Walker Chandiok & Co (Grant Thornton Bharat) gave an unmodified opinion on FY26. Four items need adjusting or watching. (1) **One-offs in FY26:** a ₹${DTL26} cr deferred-tax credit (deferred tax remeasured for the lower concessional tax rate Eris adopts from FY27; note 35D) and a ₹17.2 cr exceptional charge for the new labour codes (₹13 cr after tax). Reported EPS was ₹${epsRep[2026]} (Screener; ₹45.33 in the accounts on weighted shares); before the one-offs it was **₹${n1(byBase[2026])}**, which is the base we use for history and valuation (PLAYBOOK §4). (2) **Brand amortisation:** ₹${n0(AMORT[2026])} cr in FY26 on ₹4,298 cr of acquired brands. It is a real cost of buying growth, so our EPS is after it (as all three brokers' are); EPS before it is a sensitivity. (3) **Minorities:** only Eris M.J. Biopharm (70% owned) has outside shareholders now; their share was ₹8.4 cr in FY26, and we deduct ₹${MIN.join(' / ')} cr in FY27-29E. (4) **Working capital:** receivables rose from ₹459 cr to ₹680 cr in FY26 and inventory from ₹335 cr to ₹437 cr, so cash from operations was ₹${n0(FY26.cfo)} cr, ${FY26.ocfToEbitdaPct}% of EBITDA (FY25: ₹1,065 cr). Q1FY27 recovered to ${Q1.ocfToEbitdaPct}%.` },
    { exhibit: { type: 'table', title: 'EPS on three bases (₹)', head: ['', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Reported (Screener; FY27-29E model, before minorities)', ...yrs.map(y => n1(epsRep[y])), ...epsU.map(n1)],
      ['Less: one-offs after tax (FY26: DTL credit less labour codes)', ...yrs.map(y => n1(epsRep[y] - byBase[y])), '–', '–', '–'],
      ['Less: minorities (forecast only)', '–', '–', '–', '–', '–', ...minPs.map(n2)],
      { hl: true, cells: ['**EPS to shareholders before one-offs (base)**', ...[...yrs, 2027, 2028, 2029].map(y => `**${n1(byBase[y])}**`)] },
      ['Add: brand amortisation after tax', ...yrs.map(y => n1(byPreAm[y] - byBase[y])), ...amortPsF.map(n1)],
      ['EPS before amortisation (sensitivity)', ...[...yrs, 2027, 2028, 2029].map(y => n1(byPreAm[y]))],
    ], source: `Screener.in ("Profit for EPS", "Exceptional items AT"); AR FY23, FY25, FY26 (amortisation; notes 35C-D); GAM. Forecast amortisation ₹${AMORT_F[0]} cr a year (Q1FY27 ₹57 cr x 4), taxed at ${AS.taxRate[0]}%` } },
    { exhibit: { type: 'table', title: 'Accounting checklist', head: ['Test', 'Result', 'Flag'], wide: [1], rows: [
      ['Audit opinion (Walker Chandiok, Grant Thornton Bharat)', 'Unmodified, FY26; audit trail not enabled at database level (common disclosure)', 'GREEN'],
      ['One-off items', 'FY26: +₹150 cr DTL credit, −₹17 cr labour codes; we strip both', 'AMBER'],
      ['Acquired intangibles', `Brands ₹3,562 cr net (amortised ~₹${AMORT_F[0]} cr a year); goodwill ₹912 cr tested at 13.0% WACC, 5% terminal growth: no impairment`, 'AMBER'],
      ['Cash conversion', `CFO ${FY26.ocfToEbitdaPct}% of EBITDA in FY26 (receivables +48%); ${Q1.ocfToEbitdaPct}% in Q1FY27`, 'AMBER'],
      ['Contingent liabilities', `DPCO (NPPA) ₹${FY26.contingent.dpco} cr; tax/GST ₹${FY26.contingent.taxGst} cr; others ₹${FY26.contingent.others} cr; capital commitments ₹${n0(FY26.contingent.capitalCommitments)} cr`, 'GREEN'],
      ['Segment disclosure', 'One reportable segment in the accounts; DBF / International revenue and EBITDA only in decks', 'AMBER'],
    ], source: 'AR FY26 (auditor\'s report; notes 2, 27, 31, 35); Q1FY27 deck' } },
    { callout: '**Overall: AMBER (as on the cover).** The profit is real, but three adjustments stand between reported and recurring EPS (one-offs, amortisation, minorities), and the FY26 cash flow was weak. None is unusual for an acquisitive Indian pharma company; all are visible in the filings.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `Four founder-promoters owned ${OW.promoters}% at Jun-2026: Amit Bakshi (MD) 42.12%, Rajendra Patel 4.29%, Inderjeet Singh Negi 4.29%, Kaushal Shah 3.23% (Mar-26 split). ${G.pledge}. The promoter share fell from 54.9% (Dec-2023) to 53.92% in Mar-2026 because 23.06 lakh new shares were issued for the Swiss Parenterals stake, not because promoters sold. Foreign investors held ${OW.fpis}% on the company's basis (Screener shows ${OW.screener.fiis}%; the gap equals Lilac Investments' 8.63%, which we infer Screener classifies outside FIIs), domestic institutions ${OW.diis}%.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest shareholders (Jun-2026)', head: ['Holder', '% of shares'], rows: OW.holders.map(([h, p]) => [h, p.toFixed(2) + '%']), source: OW.src } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management & governance: founder-led with no pledges, but nearly half of Swiss Parenterals was bought from related parties',
  blocks: [
    { exhibit: { type: 'table', title: 'Who runs Eris', head: ['Name', 'Role', 'Note'], wide: [1, 2], rows: C.management.map(m => [m.name, m.role, m.pay || '–']), source: 'AR FY26' } },
    { exhibit: { type: 'table', title: 'Related-party transactions (company wording first)', head: ['What', 'Company wording', 'Source'], wide: [0, 1], rows: G.rpts.map(r => [r.what, r.wording ? `"${r.wording}"` : '–', r.src]), source: 'AR FY26; the Shah & Company link in the last row is our inference from the related-party list' } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Assessment', 'Score'], wide: [1], rows: [
      ['Board', `${G.board}`, 'AMBER'],
      ['Pay', 'MD\'s remuneration 94x the median employee (FY26)', 'AMBER'],
      ['Pledges and promoter sales', `${G.pledge}. No promoter sales; the Mar-26 fall in the promoter share was dilution from the share swap`, 'GREEN'],
      ['Related parties', '49% of Swiss Parenterals bought from related parties (19% from Eris\'s promoters for cash, 30% from the Swiss founder for shares), at the original deal price and "on an arm\'s length basis" per the company; loans and purchases with the Levim JV', 'AMBER'],
      ['Minorities', G.minorities, 'GREEN'],
      ['Regulators', `${G.dpco}; EU (HALMED) observations at Swiss Parenterals, Apr-2026`, 'AMBER'],
      ['Auditor, disclosure, credit', `${G.auditor}; ${G.rating}`, 'GREEN'],
      ['Capital allocation', '~₹4,300 cr of deals in four years cut ROCE from 25% to 14%; "no acquisitions" for FY27-early FY28', 'AMBER'],
    ], source: 'AR FY26 (Board\'s report, notes 27, 30, 31); India Ratings (8-May-2026); PL (30-Jul-2026) for the pledge' } },
    { callout: '**Verdict: AMBER (as on the cover).** No pledges, a majority-independent board, a large-network auditor and an AA rating are positives. Against them: the founder is both chair and MD and paid 94x the median employee, and the company bought 49% of Swiss Parenterals from its own promoters and the target\'s founder. The company says these deals were at the same per-share price as the first tranche and at arm\'s length; we have no evidence otherwise. The fact remains that related parties received ₹660 cr (cash and shares) for a business that has since underperformed.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS to shareholders ₹${n1(ownersEps[0])} / ${n1(ownersEps[1])} / ${n1(ownersEps[2])}, in line with the street`,
  blocks: [
    { p: `We forecast revenue of ₹{{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr for FY27-29E (+{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}), EBITDA margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}, interest of ₹{{F.interest.0|num}} / {{F.interest.1|num}} / {{F.interest.2|num}} cr and tax of ${AS.taxRate.join(' / ')}%. Profit (before minorities) is ₹{{F.pat.0|num}} / {{F.pat.1|num}} / {{F.pat.2|num}} cr; EPS to shareholders ₹${n1(ownersEps[0])} / ${n1(ownersEps[1])} / ${n1(ownersEps[2])}. Lower interest (₹${n0(FY26.financeCost)} cr → ₹${n0(F.interest[2])} cr) accounts for ${Math.round(intShare)}% of the rise in EPS from FY26 (before one-offs) to FY29E; the rest is operating growth.` },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM FY27E', 'GAM FY28E', 'GAM FY29E', 'PL (FY27E / FY28E)', 'BOBCAPS (FY27E / FY28E)', 'Consensus'], wide: [0], rows: [
      ['Revenue (₹ cr)', '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}', Object.values(plb.sales).map(v => n0(v / 10)).join(' / '), Object.values(bob.sales).map(v => n0(v / 10)).join(' / '), '–'],
      ['EBITDA (₹ cr)', '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}', Object.values(plb.ebitda).map(v => n0(v / 10)).join(' / '), Object.values(bob.ebitda).map(v => n0(v / 10)).join(' / '), '–'],
      ['EPS (₹; GAM to shareholders)', n1(ownersEps[0]), n1(ownersEps[1]), n1(ownersEps[2]), Object.values(plb.eps).map(n1).join(' / '), Object.values(bob.eps).map(n1).join(' / '), `${CONS.FY27E} / ${CONS.FY28E}`],
    ], source: 'GAM; PL and BOBCAPS (30-Jul-2026); Bloomberg consensus as printed by BOBCAPS. Motilal Oswal\'s estimates are not in the public summary' } },
    { exhibit: { type: 'table', title: 'Our main assumptions and why', head: ['Driver', 'FY27E', 'FY28E', 'FY29E', 'Why'], wide: [4], rows: [
      ['DBF growth', ...BL.growth.dbf.map(v => v + '%'), '1.3x an ~11% market guided for FY27; fading'],
      ['International growth', ...BL.growth.intl.map(v => v + '%'), 'Flat guided for FY27; EU return from FY28'],
      ['EBITDA margin', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}', 'Business-line build; ~36% guided for FY27 (consolidated)'],
      ['Capex (₹ cr)', ...AS.capex.map(n0), '₹750-800 cr over FY26-28 guided (₹297 cr spent in FY26)'],
      ['Tax rate', ...AS.taxRate.map(v => v + '%'), '~21% guided (concessional regime)'],
      ['Other income (₹ cr)', ...F.otherIncome.map(n1), `FY26 ₹7.75 cr (note 19), TTM to Jun-26 ₹${n1(ttmOi)} cr; Levim loan interest adds ~₹1.5 cr`],
      ['Dividend payout', ...AS.payout.map(v => v + '%'), 'Interim ₹7.21 paid in FY27'],
    ], source: 'GAM Research (assumptions.json)' } },
    { exhibit: { type: 'table', title: 'Interest: built from our net-debt path (₹ crore)', head: ['', 'FY27E', 'FY28E', 'FY29E', 'Basis'], wide: [4], rows: [
      ['Opening net debt (model basis)', ...ndOpen.map(n0), 'Borrowings incl. leases less cash and investments'],
      ['Closing net debt', ...ndEngine.map(n0), 'All free cash after dividends repays debt'],
      [`Average gross debt (+₹${CASH} cr cash held)`, ...ndOpen.map((o, i) => n0((o + ndEngine[i]) / 2 + CASH)), ''],
      { hl: true, cells: [`**Interest at ${KD}%**`, ...intBuild.map(v => `**${n0(v)}**`), `FY26: ₹${n0(FY26.financeCost)} cr on average borrowings = ${n1(KD26)}%; NCDs 8.73%`] },
    ], source: 'AR FY26 note 13; GAM (checked against the model in ERIS.ctx.js)' } },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };

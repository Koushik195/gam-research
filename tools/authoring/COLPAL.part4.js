// Colgate-Palmolive (India) report, part 4: Q1FY27 and the outlook known by 30-Sep-2026, earnings quality (one-offs, tax
// disputes, the other-income build), ownership, management and governance scorecard.
const X = require('./COLPAL.ctx');
const { C, D, F, AS, n0, n1, rup, Q1, SQ, OIN, oi26, oi25, yld, oiTreas, openNet, RECUR, netTreasInc, YRS, ttmOi, ttmOiEx, oi26Ex, TR, epsEx, epsRep, oneOff } = X;
const MG = C.management, OWN = D.ownership, GD = C.guidance, TX = C.tax, EXC = C.exceptional;
const q = k => SQ.find(z => z.q === k);

const quarter = {
  id: 'quarter', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: the best growth in seven quarters, paid for with 34% more advertising; the Investor Day then told investors to expect more of the same',
  blocks: [
    { p: `Q1FY27 (reported 29-Jul-2026): net sales ₹${n0(Q1.netSales)} cr (+${Q1.salesGrowthPct}%), revenue from operations ₹${n0(Q1.revenue)} cr (+${Q1.revenueGrowthPct}%), with toothpaste volume up in the high single digits (MOFSL 6-7%, 6% intrinsic toothpaste; PL ~${Q1.volumePctPL}%), growth "broad based" across core and premium, and urban ahead of rural. Gross margin rose 100bp to ${Q1.grossMarginPct}% (company: ${Q1.grossMarginCoPct}%) on mix and cost savings, but advertising rose ${Q1.adGrowthPct}% to ₹${n1(Q1.adSpend)} cr (${Q1.adPct}% of revenue vs ${Q1.adPctPrev}%), and the GST inverted-duty cost took ~${Q1.idsImpactBp}bp, so EBITDA rose only 6.7% and the margin fell 150bp to ${Q1.ebitdaMarginPct}%. Net profit was ₹${n0(Q1.pat)} cr (+${Q1.patGrowthPct}%; +${Q1.patGrowthExOneOffsPct}% excluding the inverted-duty cost and ₹3.3 cr of severance, the company's measure). Revenue beat consensus by ~2%; EBITDA and profit were in line (MNCL, Emkay). Three weeks later, at the 17-Aug-2026 Investor Day, management said it would "drive growth ahead of profitability", that advertising has an upward bias from Q1's ~16%, and that the EBITDA margin "may be impacted". The stock fell ~3% the next day and ended September at ₹1,763, 19% below its Q1 results-day price.` },
    { exhibit: { type: 'table', title: 'Q1FY27 vs Q1FY26 and Q4FY26 (₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Revenue from operations', n0(q('Q1FY26').revenue), n0(q('Q4FY26').revenue), n0(q('Q1FY27').revenue), `+${Q1.revenueGrowthPct}%`],
      ['Volume growth (MOFSL)', '−3%', '+4%', '+6% (PL ~8.5%)', ''],
      ['Gross margin', `${q('Q1FY26').grossMarginPct}%`, `${q('Q4FY26').grossMarginPct}%`, `${q('Q1FY27').grossMarginPct}%`, '+110bp'],
      ['Advertising', n1(q('Q1FY26').adSpend), n1(q('Q4FY26').adSpend), n1(q('Q1FY27').adSpend), `+${Q1.adGrowthPct}%`],
      ['Advertising, % of revenue', `${q('Q1FY26').adPct}%`, `${q('Q4FY26').adPct}%`, `${q('Q1FY27').adPct}%`, '+260bp'],
      ['EBITDA (Screener)', n0(q('Q1FY26').ebitda), n0(q('Q4FY26').ebitda), n0(q('Q1FY27').ebitda), '+6.7%'],
      ['EBITDA margin', `${q('Q1FY26').ebitdaMarginPct}%`, `${q('Q4FY26').ebitdaMarginPct}%`, `${q('Q1FY27').ebitdaMarginPct}%`, '−150bp'],
      ['Other income (before exceptional items)', n1(q('Q1FY26').otherIncomeNormal), n1(q('Q4FY26').otherIncomeNormal), n1(q('Q1FY27').otherIncomeNormal), '+27%'],
      { hl: true, cells: ['**Net profit**', `**${q('Q1FY26').pat}**`, `**${q('Q4FY26').pat}**`, `**${q('Q1FY27').pat}**`, '**+7%**'] },
    ], source: 'Q1FY27 press release (29-Jul-2026); Screener.in; Emkay, PL and MOFSL Q1FY27 notes (gross margin, advertising, volume)' } },
    { exhibit: { type: 'table', title: 'What management said by 30-Sep-2026', head: ['Topic', 'Message', 'When'], wide: [1], rows: GD.items.map(([t, m, d]) => [t, rup(m), d]), source: 'Q4FY26 call (22-May-2026); Investor Day transcript and deck (17-Aug-2026)' } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality & tax', kicker: 'Earnings quality', title: 'Earnings quality: clean cash conversion and small one-offs; the soft spots are ₹1,664 cr of unprovided tax claims and refund interest in other income',
  blocks: [
    { p: `Cash conversion is strong: operating cash flow was 76-127% of EBITDA before tax in FY21-26 on Screener's measure (121% in FY26, helped by the payables surge), capex is tiny and the auditor (S R B C & Co, EY network) gave a clean opinion. One-offs are small but frequent: severance charges every year or two (₹11.2 cr FY23, ₹19.5 cr FY24, ₹16.6 cr FY26, ₹3.3 cr Q1FY27), a ₹8.4 cr labour-code charge in FY26, and interest on income-tax refunds in other income (₹64.8 cr in FY25, ₹21.8 cr in FY26). We strip all of these out for the valuation history (EPS before one-offs ₹${n1(epsEx[2023])} / ${n1(epsEx[2024])} / ${n1(epsEx[2025])} / ${n1(epsEx[2026])} for FY23-26 vs reported ₹${n1(epsRep[2023])} / ${n1(epsRep[2024])} / ${n1(epsRep[2025])} / ${n1(epsRep[2026])}) and forecast none. We do NOT strip out the GST inverted-duty cost, which management excludes from its "comparable" profit growth: it recurs every quarter until the GST rates on inputs change.` },
    { h: 'The tax disputes' },
    { p: `Colgate disclosed ₹${n0(TX.contingentIncomeTax.mar26)} cr of income-tax demands as contingent liabilities at Mar-26 (₹${n0(TX.contingentIncomeTax.mar25)} cr a year earlier), not provided: ~₹61 a share, ~3.5% of the market value. ${rup(TX.itatNote)}. The demands come year after year from transfer-pricing adjustments on related-party transactions and disallowed expenses: ₹248.7 cr for AY2020-21 (Jul-2024, incl. ₹79.6 cr interest, "standard disallowances in line with prior years") and ₹267.6 cr for AY2022-23 (Dec-2025), both appealed. Colgate has been winning at the tribunal and it holds ₹${n0(TX.incomeTaxAssetsNet)} cr of income-tax assets (refunds due) on its balance sheet, which is where the refund interest comes from. Other claims are small: excise, GST, customs, service tax and sales tax ₹${n1(TX.contingentOther.excise + TX.contingentOther.gst + TX.contingentOther.customs + TX.contingentOther.serviceTax + TX.contingentOther.salesTax)} cr, plus a ₹139 cr Bombay Port Trust rent demand under challenge in the High Court (orders reserved).` },
    { exhibit: { type: 'table', title: 'Accounting flags (₹ crore)', head: ['Item', 'FY23', 'FY24', 'FY25', 'FY26', 'How we treat it'], wide: [5], rows: [
      ['Exceptional items (pre-tax)', '(11.2)', '(19.5)', '–', '(25.0)', 'Removed from the valuation EPS; none forecast'],
      ['Interest on income-tax refunds (other income)', '–', '–', '64.8', '21.8', 'Removed from the valuation EPS; not forecast (timing unknown)'],
      ['GST inverted-duty cost (in EBITDA)', '–', '–', '–', '~48 (80bp)', 'Kept: recurring'],
      ['Income-tax contingent liabilities (year-end)', 'n.a.', 'n.a.', '1,580', '1,664', 'Not in the model; ~₹61 a share if all lost (we think unlikely)'],
      ['Tax relating to earlier years', '–', '–', '(1.6)', '(7.1)', 'Small; 25.6% tax rate in forecasts'],
    ], source: 'AR FY24 and FY26 notes 26, 31, 32, 47/48; Q4FY26 call (IDS impact); press reports of tax demands (Jul-2024, Dec-2025)' } },
    { h: 'Other income: how we build it' },
    { p: `Other income was ₹${n1(oi26.total)} cr in FY26: interest on bank deposits ₹${n1(oi26.interestDeposits)} cr, interest on income-tax refunds ₹${n1(oi26.taxRefundInterest)} cr, lease rentals ₹${n1(oi26.leaseRent)} cr, unwinding of security deposits ₹${n1(oi26.unwinding)} cr and miscellaneous ₹${n1(oi26.misc)} cr (FY25 ₹${n1(oi25.total)} cr incl. ₹${n1(oi25.taxRefundInterest)} cr of refund interest). Deposit interest as a share of opening net cash was ${n1(yld.FY24)}% (FY24), ${n1(yld.FY25)}% (FY25) and ${n1(yld.FY26)}% (FY26); it swings because the two interim dividends are paid out of short deposits in June and November. With the repo rate at 5.25% we apply ${AS.treasuryYield.join('% / ')}% to opening net cash (₹${n0(openNet[0])} cr for FY27E) and add ₹${RECUR[0]} cr of recurring rent and other items; we forecast no refund interest. FY27E other income of ₹${n0(F.otherIncome[0])} cr compares with ₹${n1(oi26Ex)} cr in FY26 and ₹${n1(ttmOiEx)} cr in the twelve months to Jun-26, both excluding refund interest (₹${n1(ttmOi)} cr including it); it is higher because the year opens with more cash, and Q1FY27 alone was ₹22.8 cr.` },
    { exhibit: { type: 'table', title: 'Other-income build (₹ crore)', head: ['', 'FY26 (actual)', ...YRS], rows: [
      ['Opening net cash (deposits + ICDs − leases)', n0(TR.mar25.engineNet), ...openNet.map(n0)],
      ['Yield on opening net cash', `${n1(yld.FY26)}%`, ...AS.treasuryYield.map(y => `${y}%`)],
      ['Treasury income', n1(oi26.interestDeposits), ...oiTreas.map(n1)],
      ['Recurring non-treasury income (rent, unwinding, misc.)', n1(oi26.leaseRent + oi26.unwinding + oi26.misc), ...RECUR.map(n1)],
      ['One-off: interest on income-tax refunds', n1(oi26.taxRefundInterest), ...YRS.map(() => '–')],
      { hl: true, cells: ['**Other income**', `**${n1(oi26.total)}**`, ...F.otherIncome.map(v => `**${n0(v)}**`)] },
      ['Less: finance cost (leases)', '3.8', ...F.interest.map(n0)],
      ['Net treasury contribution', n1(oi26.total - 3.79), ...netTreasInc.map(n0)],
    ], source: 'AR FY26 notes 9-11, 16, 26, 29; GAM (COLPAL.ctx.js checks the build against the engine)' } },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 Colgate-Palmolive Company (USA) controlled ${OWN.promoters}%: ${OWN.cpUsa}% directly and ${OWN.cpAsia}% through Colgate-Palmolive (Asia) Pte (Singapore), with no pledge and no change in years. Foreign investors held ${OWN.fiis}% (down from 24.94% at Sep-2024), Indian institutions ${OWN.diis}% (mutual funds ~${OWN.mfs}%, PL), the government ${OWN.government}% and the public ${OWN.public}% across ${n0(OWN.holders)} holders. ${rup(OWN.trend)}. The free float is 49%. Named non-promoter holders above 1% are not in our sources.` },
  ...base.blocks,
] });

const SCORE = [
  ['Board', 'Eight directors, five independent; chair (Mukul Deoras) is the parent\'s Asia Pacific president', 'AMBER'],
  ['Management', 'MD & CEO Prabha Narasimhan (ex-HUL, since 2022) and CFO M.S. Jacob; clear strategy, candid about failures (Palmolive)', 'GREEN'],
  ['Pay', 'Executive directors ₹22.5 cr in FY26 incl. parent-company stock awards', 'GREEN'],
  ['Related parties', 'Royalty 4.9% of revenue incl. withholding tax plus ~₹170 cr of services and recharges; no shareholder vote needed below 5%', 'AMBER'],
  ['Capital allocation', '~100% payout; no acquisitions; capex ~1% of sales', 'GREEN'],
  ['Disclosure', 'No category split, no market share, no quarterly call for Q1-Q3; volume given only in words', 'RED'],
  ['Tax and legal', '₹1,664 cr of income-tax claims, mostly transfer pricing, rising each year; ITAT rulings so far favourable', 'AMBER'],
];
const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a well-run subsidiary with clean books; disclosure is thin and the parent\'s take is large',
  blocks: [
    { exhibit: { type: 'table', title: 'Board and management', head: ['Who', 'Role'], wide: [1], rows: MG.rows.map(r => r.map(rup)), source: rup(MG.src) } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: SCORE, source: 'AR FY26 (board, notes 30, 32, 37); Investor Day transcript; GAM' } },
    { callout: '**Our read:** the company is run professionally and conservatively, its accounts are clean and it does not waste capital. Minorities\' real exposures are to the parent\'s choices (royalty, service fees, which brands come to India, how much to spend on advertising) and to the tax department. Disclosure is the weakest point: an investor cannot see toothpaste vs toothbrush revenue, market share, or quarterly volume in numbers.' },
  ],
};

module.exports = { quarter, quality, ownership, governance, _u: { OIN, oneOff, EXC } };

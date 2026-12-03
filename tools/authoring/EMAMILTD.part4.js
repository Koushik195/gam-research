// Emami report, part 4: Q1FY27 and the outlook known by 30-Sep-2026, and earnings quality (which EPS: reported vs adjusted,
// the tax reset and the MAT credit, brand amortisation and when it runs off). The other-income build is in part4b.
const X = require('./EMAMILTD.ctx');
const { C, F, A, AS, n0, n1, rup, Q1, SQ, SHARES, YRS, amortPs, epsRep, epsNorm, epsAdj, MAT_USE, PATCH, price } = X;
const GD = C.guidance, TX = C.tax, AM = C.amortisation, EX = C.exceptional, MG = C.management;
const q = k => SQ.find(z => z.q === k);
const yoy = (a, b) => `${a >= b ? '+' : '−'}${Math.abs((a / b - 1) * 100).toFixed(1)}%`;

const quarter = {
  id: 'quarter', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: revenue +15% with two acquisitions, EBITDA +6%, profit −16%: the first quarter at a full tax rate',
  blocks: [
    { p: `Q1FY27 (reported 4-Aug-2026): revenue ₹${n0(Q1.revenue)} cr (+${Q1.growthPct}%; ~+${Q1.lflRevenueGrowthPct}% like-for-like). The domestic business grew ${Q1.domesticGrowthPct}% (${Q1.domesticLflPct}% like-for-like on ${Q1.domesticLflVolPct}% volume) with Axiom in for the full quarter and IncNut for June; the old categories grew ~${Q1.coreDomesticGrowthPct}% (hair and scalp +${Q1.hairGrowthPct}%, skin +${Q1.skinGrowthPct}%, healthcare +${Q1.healthGrowthPct}%); international fell ${Math.abs(Q1.intlGrowthPct)}%. Gross margin fell 360bp to ${Q1.grossMarginPct}%: ~200bp from crude-linked inputs and packaging, ~160bp from the mix of acquired businesses. EBITDA was ₹${n1(Q1.ebitda)} cr (+5.6%; margin ${Q1.ebitdaPct}% vs ${Q1.ebitdaPrevPct}%). Other income fell 14% and interest more than doubled as cash went into the deals. Then tax: ₹${Q1.tax} cr against ₹${Q1.taxPrev} cr, ${Q1.taxRatePct}% of profit against 12%. Profit attributable to owners was ₹${Q1.owners} cr, down ${Math.abs(Q1.ownersGrowthPct)}%. The stock fell 3.5% on the day.` },
    { exhibit: { type: 'table', title: 'Q1FY27 vs Q1FY26 and Q4FY26 (₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Revenue', q('Q1FY26').revenue, q('Q4FY26').revenue, q('Q1FY27').revenue, yoy(Q1.revenue, Q1.revenuePrev)],
      ['Gross margin', '69.4%', '68.4%', '65.8%', '−360bp'],
      ['Advertising and promotion, % of revenue', '19.9%', '22.9%', '19.6%', '−30bp'],
      ['EBITDA (Screener)', q('Q1FY26').ebitda, q('Q4FY26').ebitda, q('Q1FY27').ebitda, yoy(q('Q1FY27').ebitda, q('Q1FY26').ebitda)],
      ['EBITDA margin (Screener)', `${q('Q1FY26').ebitdaMarginPct}%`, `${q('Q4FY26').ebitdaMarginPct}%`, `${q('Q1FY27').ebitdaMarginPct}%`, ''],
      ['Other income', Q1.otherIncomePrev, 23.2, Q1.otherIncome, yoy(Q1.otherIncome, Q1.otherIncomePrev)],
      ['Amortisation of acquired brands', Q1.brandAmortisationPrev, 19.6, Q1.brandAmortisation, yoy(Q1.brandAmortisation, Q1.brandAmortisationPrev)],
      ['Profit before tax', Q1.pbtPrev, 164.1, Q1.pbt, yoy(Q1.pbt, Q1.pbtPrev)],
      ['Tax, % of PBT', '12.0%', '12.7%', `${Q1.taxRatePct}%`, ''],
      { hl: true, cells: ['**Net profit (owners)**', `**${q('Q1FY26').pat}**`, `**${q('Q4FY26').pat}**`, `**${q('Q1FY27').pat}**`, `**${yoy(Q1.owners, Q1.ownersPrev)}**`] },
    ], source: 'Q1FY27 and Q4FY26 performance updates; Screener.in' } },
    { bullets: [
      `**Outlook (4-Aug-2026):** ${rup(GD.fy27)}`,
      `**Margins:** ${rup(GD.margins)}`,
      `**Strategic investments:** ${rup(GD.strategic)}`,
      `**Tax and other income:** ${rup(GD.tax)} ${rup(GD.otherIncome)}`,
      '**Disclosure:** from this quarter the company reports four domestic categories instead of growth by brand; an analyst pointed out on the call that this mixes seasonal and non-seasonal brands.',
    ] },
  ],
};

const eRow = (label, by, f = n1) => [label, ...[2023, 2024, 2025, 2026, 2027, 2028, 2029].map(y => f(by[y]))];
const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: cash earnings are better than reported EPS, but reported EPS was flattered by an 8% tax rate that has now ended',
  blocks: [
    { p: `Cash conversion is good: operating cash flow has been ~100% of EBITDA and receivables fell by over ₹100 cr in FY26. The auditor (S.R. Batliboi, EY network) gave a clean opinion. Three things make Emami's EPS hard to compare across years, and they pull in opposite directions. (1) **Brand amortisation** lowers reported profit without costing cash: ₹${AM.fy26} cr in FY26. (2) **Tax** was 6-10% of profit in FY23-26 because of a plant-level holiday; it is ~26% from FY27. (3) The **MAT credit** means cash tax will be lower than the tax charge for about eight years. Exceptional items are small: ${EX.rows.filter(r => r.fy !== 'FY22').map(r => `${r.fy} ₹${Math.abs(r.preTax)} cr`).join(', ')}; the big one-off was in the tax line, ₹230 cr of earlier years' MAT credit booked in FY22.` },
    { h: 'Which EPS? Reported, adjusted and tax-normalised' },
    { p: `The company publishes an "adjusted PAT" that adds back all amortisation of intangibles and exceptional items. Brokers split: HDFC Securities and PL value Emami on reported EPS; Motilal Oswal adds back brand amortisation after tax. We use reported EPS throughout, for the multiple's history and for the forecasts, because it is the majority basis and because amortisation of a brand bought for cash is a real cost of the way Emami grows. The table shows all three bases, plus what the history would have been at a 26% tax rate. ${rup(AM.runOff)}` },
    { exhibit: { type: 'table', title: 'EPS on three bases (₹)', head: ['', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      { hl: true, cells: eRow('**Reported EPS (our basis)**', epsRep, v => `**${n1(v)}**`) },
      ['Tax, % of PBT (incl. minorities from FY27E)', '6.4%', '8.5%', '10.2%', '8.4%', ...AS.taxRate.map(t => `${t}%`)],
      eRow('Adjusted (cash) EPS: reported + all amortisation of intangibles', epsAdj),
      ['Amortisation of intangibles (₹ crore)', '–', '–', n0(92.55), n0(AM.fy26 + AM.softwareFy26), ...C.eps.amortisationFwd.map(n0)],
      eRow('Reported EPS restated at a 26% tax rate', epsNorm),
      ['MAT credit used: cash tax saved (₹ per share)', '–', '–', '–', '–', ...MAT_USE.map(u => n1(u / SHARES))],
    ], source: 'Screener.in; AR FY26 ten-year summary (adjusted PAT per share) and note 3.3; GAM estimates. FY27-29E adjusted EPS adds back our amortisation forecast before tax, as the company does' } },
    { h: 'The tax reset and the MAT credit' },
    { p: `${rup(TX.history)} ${rup(TX.change)} ${rup(TX.effect)}` },
    { exhibit: { type: 'table', title: 'Accounting flags', head: ['Item', 'What it is', 'How we treat it'], wide: [1, 2], rows: [
      ['Tax rate 8% → ~26%', 'The Guwahati plant\'s Section 80-IE holiday ended in FY26; new regime (25.17%) from FY27. Losses at the start-ups get no tax credit, so the group rate is above 25.17%', `${AS.taxRate.join('% / ')}% in FY27-29E. The forward-P/E history mixes low-tax and full-tax years: the rule as written is our base; a tax-normalised history is a sensitivity`],
      ['MAT credit ₹618 cr', `Tax already paid, usable against up to a quarter of each year's tax (Finance Act 2026). A key audit matter. ₹13.5 cr used in Q1FY27`, `Counted in net treasury at present value (₹${n0(PATCH.MAT_PV)} cr, ₹${n1(PATCH.MAT_PV / SHARES)} a share, ${n1(PATCH.MAT_PV / SHARES / price * 100)}% of the price); not in EPS`],
      ['Brand amortisation', `₹${AM.fy26} cr in FY26; ~₹62 cr a year of Dermicool to Mar-2029; new brands from Axiom and IncNut not yet disclosed`, 'Left in reported EPS (our basis); adjusted EPS shown as a sensitivity; the run-off after FY29 is outside our forecast years'],
      ['Axiom write-down', '₹23.65 cr impairment of the 26% stake, charged to other expenses in FY26, weeks before the rest was bought', 'In FY26 EBITDA as reported; not repeated in forecasts'],
      ['Minorities and associates', 'Minorities shared start-up losses in FY23 and FY25; associates\' losses (₹4 cr) sit inside Screener\'s EBITDA', 'Net profit patched to the owners\' share; ~0.2pp of minorities in the FY27E tax line'],
      ['Related parties', rup(MG.relatedParty), 'Small against ₹775 cr of profit; see Governance'],
    ], source: 'AR FY26 notes 3.3, 3.5, 3.50, 3.56 and the auditor\'s report; Q1FY27 call; Motilal Oswal (4-Aug-2026)' } },
  ],
};

module.exports = { quarter, quality, _a: A, _f: F, _y: YRS, _am: amortPs };

// TITAGARH report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts.
const X = require('./TITAGARH.ctx');
const { C, D, F, A, n0, n1, pc, rup, SQ, b, epsSep, EX } = X;
const q0 = SQ.find(q => q.q === 'Q1FY26'), q1 = SQ.find(q => q.q === 'Q1FY27'), Q1 = C.q1fy27, G = C.guidance, FY = C.fy26, GV = C.governance;
const mg = q => n1(q.ebitda / q.rev * 100);

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: `Q1FY27: revenue +${Math.round((q1.rev / q0.rev - 1) * 100)}%, profit +${Math.round((q1.pat / q0.pat - 1) * 100)}%, a record passenger quarter`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue', n0(q0.rev), n0(q1.rev), pc((q1.rev / q0.rev - 1) * 100)],
      ['  Freight (standalone segment)', n0(q0.frs), n0(q1.frs), pc((q1.frs / q0.frs - 1) * 100)],
      ['  Passenger (standalone segment)', n0(q0.prs), n0(q1.prs), pc((q1.prs / q0.prs - 1) * 100)],
      ['EBITDA (Screener basis)', n0(q0.ebitda), n0(q1.ebitda), pc((q1.ebitda / q0.ebitda - 1) * 100)],
      ['EBITDA margin', `${mg(q0)}%`, `${mg(q1)}%`, `+${Math.round((q1.ebitda / q1.rev - q0.ebitda / q0.rev) * 10000)}bp`],
      { hl: true, cells: ['**Net profit**', `**${n0(q0.pat)}**`, `**${n0(q1.pat)}**`, `**${pc((q1.pat / q0.pat - 1) * 100)}**`] },
      ['EPS (₹)', n1(q0.eps), n1(q1.eps), ''],
      ['Wagons / coaches delivered', `${n0(q0.wagons)} / ${q0.coaches}`, `${n0(q1.wagons)} / ${q1.coaches}`, ''],
    ], source: 'Screener.in (consolidated quarters); Q1FY27 presentation (slides 9, 14, 16) and call (14-Aug-2026)' } },
    { bullets: [
      `**Passenger drove it:** ${rup(Q1.notes)}`,
      `**Margins held:** freight segment EBIT ${n1(Q1.frsMargin)}% despite lower volumes; passenger ${n1(Q1.prsMargin)}%. Company EBITDA ₹${n1(Q1.ebitdaCo)} cr (${n1(Q1.ebitdaMarginCo)}%).`,
      `**Order book:** standalone ₹${n0(Q1.orderBookStandalone)} cr; ₹${n0(Q1.orderBookTotal)} cr including TNSL and the JV shares.`,
      '**Brokers after the quarter:** Arihant has Buy, ₹1,401 (17-Aug-2026); Jefferies raised its target from ₹810 to ₹990 (Buy); ICICI Securities initiated at Add, ₹966 (15-Sep-2026).',
    ] },
    { exhibit: { type: 'table', title: 'Management guidance and our model', head: ['Item', 'Guidance', 'Our model'], wide: [1, 2], rows: [
      ['Coaches', rup(G.coaches), `~170 coaches; PRS revenue ₹${n0(X.BL.FY27E.prs)} cr in FY27E`],
      ['Wagons', rup(G.wagons), `FRS revenue ₹${n0(X.BL.FY27E.frs)} cr in FY27E (−12%)`],
      ['Margins', rup(G.margins), '{{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (Screener basis, after JV losses)'],
      ['Working capital', rup(G.workingCapital), `Held at FY26's ${Math.round(F.owcPct)}% of revenue (engine); see the DCF note`],
      ['Revenue', 'No revenue guidance given', '{{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}'],
    ], source: 'Q4FY26 call (01-Jun-2026) and Q1FY27 call (14-Aug-2026) transcripts' } },
    { callout: '**Why it matters:** Titagarh is good at building capacity and winning orders, less good at hitting delivery targets on new products: FY26 passenger output was 63 coaches against 100-120 guided. FY27 needs ~45-50 coaches a quarter from Q2; Q1 delivered 30.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: Firema is closed, but it cost ~₹297 cr and a restatement',
  blocks: [
    { bullets: [
      `**Firema.** ${rup(FY.firemaNote)}`,
      `**Restatement.** FY25 profit first reported as ₹${n1(FY.fy25AsReported.pat)} cr (EPS ₹${n2s(FY.fy25AsReported.eps)}) was restated to ₹86.6 cr (EPS ₹${n2s(A.eps[b - 1])}) in the FY26 accounts, a year after it was published, because Titagarh had relied on Firema's unaudited management accounts. For valuation we use FY25 as first reported and FY26 before the ₹${n1(FY.exceptional)} cr exceptional item (EPS ₹${n2s(EX.FY26.eps)}); reported EPS is a sensitivity.`,
      `**How Screener shows it.** Screener puts exceptional items inside "other income" (so it was negative: FY25 −₹${n0(-A.otherIncome[b - 1])} cr, FY26 −₹${n0(-A.otherIncome[b])} cr) and the share of JV results inside expenses, so EBITDA on Screener's basis is after the JV losses (FY25 ₹${n1(-FY.shareOfJvFY25)} cr incl. Firema; FY26 ₹${n1(-FY.shareOfJv)} cr, the forged-wheel JV in start-up). Our margins are on that basis.`,
      `**Cash conversion is weak.** FY24-26 operating cash flow ₹${n0(A.cfo[b - 2] + A.cfo[b - 1] + A.cfo[b])} cr against reported profit of ₹${n0(A.pat[b - 2] + A.pat[b - 1] + A.pat[b])} cr; net working capital rose to ~${FY.nwcDays} days of revenue in FY26 (company). Passenger work needs ~75 days against ~30 in freight (management), so growth uses cash before it returns it.`,
      '**Clean opinions.** Joint auditors Price Waterhouse & Co and Salarpuria & Partners; the FY26 accounts carry no qualification. Revenue on long passenger contracts is recognised over time, so cost-to-complete estimates matter more as passenger grows.',
    ] },
    { callout: '**Accounting flag: AMBER.** The accounts are audited and the Firema chapter is closed (business sold to FS Group in Mar-2026; management expects no further losses). But a profit figure that changed by two-thirds a year after publication, plus a growing share of over-time revenue recognition and JV results, argues for caution on reported numbers.' },
  ],
};
function n2s(v) { return (Math.round(v * 100) / 100).toFixed(2); }

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The Chowdhary family's promoter group held ${OH.categoriesPct.promoter}% at Jun-2026, down from 42.46% at Mar-2024. That was not dilution, because the share count did not change: the filings show the group holding ~26.9 lakh fewer shares. That points to a sale, but we found no disclosure explaining it, so treat it as our inference. Foreign investors held ${OH.categoriesPct.fii}% (20.04% in Dec-2023), domestic institutions ${OH.categoriesPct.dii}% (mutual funds ${OH.mutualFundsPct}%, up from 9.33% in Mar-2026) and the public ${OH.categoriesPct.public}%; there were ~${n0(OH.shareholders / 1000)},000 shareholders (2.9 lakh in Mar-2024).` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest promoter holdings (Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: OH.promoters.map(r => r.map(rup)), source: rup(OH.src) } },
  { callout: `**Our read:** ${rup(OH.note)} The warrants are priced at ₹947, above the 30-Sep-2026 close; conversion by May-2027 would show the family's confidence at that price. Retail ownership (resident individuals ${OH.residentIndividualsPct}%) is high, which tends to add volatility.` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a founder family running a capital-hungry expansion; the Firema bet was costly',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Role', 'Who'], wide: [1], rows: [['Vice Chairman & MD', rup(GV.vcmd)], ['Deputy MDs', rup(GV.dmd)], ['CFO', rup(GV.cfo)], ['Board', rup(GV.board)], ['Auditors', rup(GV.auditor)]], source: 'AR FY26' } },
    { verdicts: [
      ['Audit and accounts', 'Watch', 'Clean opinions, but FY25 restated after Firema\'s audited loss.', 'Treat associate and JV numbers with caution.'],
      ['Capital allocation', 'Mixed', 'Firema (2015) gave the passenger technology but cost ~₹297 cr in FY25-26 alone; now PRS expansion, wheel JV, Falta shipyard.', 'Several capital-hungry projects at once.'],
      ['Execution', 'Mixed', 'Passenger plant and first metro trains delivered; FY26 coach target missed (63 vs 100-120).', 'Volume targets need a discount.'],
      ['Shareholder alignment', 'Mixed', 'Family 40.46%, no pledge disclosed, warrants at ₹947 (above the market, 25% paid). But its holding fell by ~2% of the company in the Jun-2024 quarter, when the share price was close to its peak; we found no disclosure explaining why.', 'Large stake, with an unexplained cut in 2024; converting the warrants would be the better signal.'],
      ['Payout', 'Low', `Dividend ₹${C.dividends.at(-1)[1]} a share for FY26 (~${Math.round(C.dividends.at(-1)[1] / A.eps[b] * 100)}% of EPS).`, 'Cash stays in the business.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; company calls; GAM Research' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}, between the two brokers that disclose theirs',
  blocks: [
    { p: 'We forecast revenue by business (freight, passenger, shipbuilding and others), an EBITDA margin on Screener\'s basis (before other income, after JV results), depreciation on the gross block, other income as entered (Titagarh has modest net debt), interest on the debt that working capital and capex create, tax at 26% and a 10% payout. No Firema items are forecast.' },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Interest', values: [...A.interest.slice(A.labels.indexOf('FY23')), ...F.interest] }, { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (forecasts: net of debt)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. Cash is gross in actual years; forecasts are net of borrowings (negative = net debt). FY25 is the restated figure.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (EPS, ₹; estimates standing on 30-Sep-2026)', head: ['Broker (date)', 'FY27E', 'Sep-28E', 'FY29E', 'GAM vs broker'], rows: [
      ['**GAM Research**', '{{F.eps.0|n1}}', n1(epsSep.base), '{{F.eps.2|n1}}', ''],
      ['Arihant Capital (17-Aug-26)', '19.1', '–', '40.0', `FY29E ${pc((F.eps[2] / 40 - 1) * 100)}`],
      ['ICICI Securities (15-Sep-26), implied', '–', '27.6', '–', `Sep-28E ${pc((epsSep.base / 27.6 - 1) * 100)}`],
    ], source: 'Arihant Capital Q1FY27 update (17-Aug-2026); ICICI Securities via Business Today (15-Sep-2026): ₹966 ÷ 35x = ₹27.6 on H1FY29E (12 months to Sep-2028). Jefferies and Nuvama EPS not disclosed.' } },
    { callout: `**Where we differ:** we are ${pc((F.eps[0] / 19.1 - 1) * 100)} vs Arihant on FY27E and ${pc((F.eps[2] / 40 - 1) * 100)} on FY29E, mainly on freight (we assume the new tender ramps slowly) and on the passenger volume ramp; we are ${pc((epsSep.base / 27.6 - 1) * 100)} vs ICICI Securities' implied Sep-28E EPS. Against ICICI Securities' ₹966 target, half the gap is our EPS and half our multiple (${n1(X.MULT.base)}x against 35x; see Valuation).` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };

// EID Parry report, part B-5: earnings quality, ownership, governance, forecasts vs the street, street view.
const X = require('./EIDPARRY.ctx');
const { CO, D, F, A, AS, Bd, n0, n1, pc, price, sh, eps28, divs } = X;
const P = Bd.pnl(), SH = CO.shareholdingJun26;
const yrs = ['FY27E', 'FY28E', 'FY29E'];

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: AMBER: large one-offs both ways, and a tax line that hides minorities',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting flags', head: ['Item', 'What we found', 'Flag'], wide: [1], rows: [
      ['Exceptional items', 'FY25 +₹583 cr after tax (mostly Coromandel\'s gains), FY26 -₹208 cr (refinery, TN/AP plant impairments); standalone FY26 -₹830 cr incl. a ₹298 cr gain on the Coromandel share sale. We value on EBITDA and use pre-exceptional EPS for the P/E cross-check', 'AMBER'],
      ['Minorities', '44% of Coromandel\'s profit belongs to others (₹811 cr in FY26 vs ₹570 cr attributable); our engine carries minorities in the tax line (62-60% FY27-29E)', 'AMBER'],
      ['Guarantees and comfort letters', '₹729.83 cr of PSRIPL facilities under comfort letters at Mar-26 (₹1,205 cr at Mar-25), ₹591 cr provided; SBLC of US$15.5 mn for US Nutraceuticals', 'AMBER'],
      ['Audit opinion', 'Unmodified opinion (Price Waterhouse) for FY26; the consolidated report carries an emphasis of matter on PSRIPL\'s accounts being prepared on a realisable basis after closure', 'GREEN'],
      ['Cash conversion (standalone)', 'Operating cash flow -₹78 cr (FY24), -₹72 cr (FY25), +₹9 cr (FY26) against reported operating profit of ₹128 cr, -₹37 cr, -₹49 cr: sugar inventory swings dominate', 'AMBER'],
      ['Related parties', 'EID trades with Coromandel and Murugappa Group entities; we did not review the related-party note line by line', 'Not reviewed'],
    ], source: 'AR FY26, Screener.in (standalone and consolidated)' } },
    { callout: '**Verdict: AMBER.** Nothing suggests aggressive accounting, but reported earnings have swung on one-offs every year since FY21, and the refinery\'s obligations sat partly off balance sheet (comfort letters) until FY26.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `At June 2026 the promoter group (Murugappa family members and group entities) held ${SH.promoters}%, FIIs ${SH.fii}%, domestic institutions ${SH.dii}% and the public ${SH.public}% (${n0(SH.holders)} shareholders). DIIs have tripled their holding since December 2023 while FIIs have held 9-13%. Named non-promoter holders for June 2026 were not retrieved (a data gap).` },
  ...base.blocks,
  { callout: '**So what:** the family controls EID with 41% and Coromandel through EID. That structure is the reason for the discount: minorities in EID cannot get Coromandel\'s value out except through dividends, which EID stopped paying in FY25.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a professional Murugappa board; capital allocation was the weak spot',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and board (30-Sep-2026)', head: ['Name', 'Role'], wide: [1], rows: CO.management.concat([['Board', `${CO.board.size} directors, ${CO.board.independent} independent: ${CO.board.names}`], ['Auditor', CO.board.auditor]]), source: 'AR FY26 (corporate information, remuneration disclosure)' } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Test', 'Score', 'Evidence'], wide: [2], rows: [
      ['Board independence', 'Good', '5 of 9 directors independent; Murugappa Group\'s governance record is good'],
      ['Pay vs performance', 'Fair', `CEO pay 84x the median employee (AR FY26); directors\' commission not paid for FY25 after the loss`],
      ['Capital allocation', 'Poor', 'Refinery kept open for years of losses (~₹1,650 cr of EID money); consumer push lost ₹200 cr in FY24-26; no dividend FY25-26'],
      ['Disclosure', 'Fair', 'Segment results quarterly; refinery exposure via comfort letters only visible in notes until FY26'],
      ['Minority treatment', 'Fair', 'March 2026 Coromandel sale at market; unmodified audit opinion; dividends cut to nil'],
    ], source: 'AR FY26, Q1FY27 call, GAM Research' } },
    { callout: '**Verdict:** we have no integrity concerns. The concern is judgement: the refinery decision took too long. The current CEO (Muthiah Murugappan) has closed it, cut consumer losses and started VSS and land monetisation; FY27 is the test.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs street', kicker: 'Forecasts', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}; no street estimates to compare',
  blocks: [
    { p: `Coromandel drives the consolidated numbers: we take its revenue, EBITDA and profit from our published Coromandel model unchanged (EBITDA ₹${Bd.CIL.ebitda.map(n0).join(' / ')} cr, profit after its minorities ₹${Bd.CIL.pat.map(n0).join(' / ')} cr). EID's share (55.58%) is ₹${P.map(p => n0(p.cilShare)).join(' / ')} cr. Outside Coromandel, EBITDA recovers from ₹218 cr (FY26) to ₹${P.map(p => n0(p.nonCilEbitda)).join(' / ')} cr, and profit before tax is ${P.map(p => (p.nonCilPbt < 0 ? '-₹' : '₹') + n0(Math.abs(p.nonCilPbt))).join(' / ')} cr after ₹${Bd.NONCIL.dep.join(' / ')} cr of depreciation and ₹${Bd.NONCIL.int.join(' / ')} cr of interest (no tax: standalone losses carried forward).` },
    { exhibit: { type: 'table', title: 'Building attributable profit (₹ crore)', head: ['', ...yrs], rows: [
      ['Coromandel profit after its minorities (100%)', ...Bd.CIL.pat.map(n0)], ['EID share at 55.58%', ...P.map(p => n0(p.cilShare))],
      ['Sugar, distillery, cogen EBITDA', ...F.seg.sugar.adjEbitda.map(n0)], ['Consumer products EBITDA', ...F.seg.cpd.adjEbitda.map(n0)], ['Residual (nutra less corporate)', ...F.seg.oth.adjEbitda.map(n0)],
      ['Less: depreciation, interest; plus other income (outside Coromandel)', ...P.map(p => n0(p.nonCilPbt - p.nonCilEbitda))],
      { hl: true, cells: ['**Profit attributable to EID**', ...P.map(p => `**${n0(p.patAttr)}**`)] },
      ['EPS (₹)', '{{F.eps.0|n1}}', '{{F.eps.1|n1}}', '{{F.eps.2|n1}}'],
      ['Tax + minorities as % of consolidated PBT (engine line)', ...AS.taxRate.map(t => `${t}%`)],
    ], source: 'GAM Research; Coromandel from our Coromandel model (30-Sep-2026)' } },
    { p: `**Other income is built, not plugged.** Consolidated other income = Coromandel's (our Coromandel model: ₹${Bd.CIL.otherIncome.join(' / ')} cr) + EID's own recurring items (₹${Bd.NONCIL.oi.join(' / ')} cr: FY26 rent ₹24 cr, services ₹9 cr, grants ₹6 cr, bank interest ₹9 cr, dividends on Indian Potash and other holdings ₹3 cr; FY26 land-sale gains of ₹62 cr not repeated). Reconciliation: FY26 consolidated other income before exceptional items was ₹345 cr on Screener's quarterly figures (Coromandel ₹277 cr + EID ~₹68 cr); the trailing twelve months to June 2026, ₹282 cr (Coromandel ₹243 cr + EID ~₹39 cr). FY27E ₹{{F.otherIncome.0|num}} cr is lower because our Coromandel model has less treasury income. Coromandel's dividends to EID (₹${divs.map(d => n0(d.cr)).join(' / ')} cr) are eliminated on consolidation; they matter only for EID's standalone cash.` },
    { p: '**The street:** we found no broker estimates for EID standing on 30-Sep-2026 (see Street view). Trendlyne showed a one-analyst consensus in mid-2026 that we could not verify. The relevant comparison is Coromandel consensus, which our Coromandel report discusses: our Coromandel EPS is the input here.' },
    { callout: `**Risk to our numbers:** Coromandel is ~110% of attributable profit in FY27E and ~99% in FY29E; a 10% miss at Coromandel moves EID's EPS by ~₹${n1(0.1 * P[1].cilShare / sh)} in FY28E. Sugar prices are the second swing factor.` },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'Street view: almost nobody covers EID; the last method we could read was a 2017 sum of the parts',
  blocks: [
    { exhibit: { type: 'table', title: 'Broker coverage we could find (up to 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple / basis', 'Year', 'Thesis', 'Date', 'Standing on 30-Sep-2026'], rows: D.street.rows, source: 'Trendlyne research-report list, broker websites, web search; GAM Research' } },
    { bullets: D.street.unverified.map(u => u) },
    { p: '**Why a sum of the parts.** No broker that discloses a method was found in the two years to 30-Sep-2026, so there is no street method to follow. Our rule for thin coverage would default to P/E on our own earnings, but for EID that would mostly re-price Coromandel through a consolidated EPS that also carries Coromandel\'s minorities and EID\'s refinery losses. Over 90% of EID\'s look-through value is one listed stake, so we use the frame the last fundamental notes (and the market) use: the stake at market, the operating businesses on their own, less net debt and a holding-company discount derived from EID\'s own history.' },
    { callout: '**Critique of the (thin) street:** the 2017-era notes applied a flat 20% holding-company discount to Coromandel. EID has not traded at a discount below 38% at any quarter-end since 2021; a fixed 20-30% discount would put EID far above any price it has actually traded at.' },
  ],
};
module.exports = { quality, ownership, governance, forecasts, street };

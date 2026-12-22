// Castrol India report, part 4: H1CY26 (Q1CY26 + Q2CY26) and the outlook known by 30-Sep-2026, earnings quality (the CY25
// one-off, the Ki Mobility marks, other income, tax), ownership, management and governance scorecard.
const X = require('./CASTROLIND.ctx');
const { C, D, F, AS, n0, n1, SQ, H1, CY25, TR, YRS, oiTreas, openNet, RECUR, earnYield, yld25, h2Rev, h2Ebitda, h2Pat, h2cy25Rev, h2cy25Pat, exAfterTax, SHARES, A, b } = X;
const OWN = D.ownership, GD = C.guidance, q = k => SQ.find(z => z.q === k);
const yoy = (a, c) => `${a / c >= 1 ? '+' : '−'}${Math.abs(Math.round((a / c - 1) * 100))}%`;

const quarter = {
  id: 'quarter', nav: 'H1CY26 & outlook', kicker: 'Latest quarters', title: 'H1CY26: revenue +17%, EBITDA +25% on two price rises and cheap inventory; management warned that costs arrive in Q3',
  blocks: [
    { p: `Q1CY26 (Jan-Mar, reported 29-Apr-2026): revenue ₹${n0(q('Q1CY26').revenue)} cr (+9%), volume +7-8%, EBITDA ₹${q('Q1CY26').ebitda} cr (21.3% margin, −30bp) as the rupee fell ~7% and one-time employee costs landed; one price rise at the end of March. Q2CY26 (Apr-Jun, reported 5-Aug-2026): revenue ₹${n0(q('Q2CY26').revenue)} cr (+25%), volume ">5%", EBITDA ₹${q('Q2CY26').ebitda} cr (+41%, margin 26.4%) and net profit ₹${q('Q2CY26').pat} cr (+43%). The second, "low double-digit" price rise and stock bought before base oil spiked did the work: management called it "one-time benefits of the inventory" and said cost inflation would be "more visible in the third quarter". Inventory doubled to ₹${n0(H1.balanceJun26.inventories)} cr as Castrol secured supply.` },
    { exhibit: { type: 'table', title: 'H1CY26 vs H1CY25 (₹ crore)', head: ['', 'Q1CY25', 'Q2CY25', 'Q1CY26', 'Q2CY26', 'H1 YoY'], rows: [
      ['Revenue from operations', ...['Q1CY25', 'Q2CY25', 'Q1CY26', 'Q2CY26'].map(k => n0(q(k).revenue)), yoy(H1.h1.revenue, q('Q1CY25').revenue + q('Q2CY25').revenue)],
      ['Volume (mn L, MOSL) / growth', '63.0', '66.0', '67.7 (+7.5%)', '~70 (>5%)', 'about +7%'],
      ['Revenue per litre (₹)', ...['Q1CY25', 'Q2CY25', 'Q1CY26', 'Q2CY26'].map(k => n0(q(k).realisation)), 'about +10%'],
      ['EBITDA', ...['Q1CY25', 'Q2CY25', 'Q1CY26', 'Q2CY26'].map(k => n0(q(k).ebitda)), yoy(H1.h1.ebitda, q('Q1CY25').ebitda + q('Q2CY25').ebitda)],
      ['EBITDA margin', ...['Q1CY25', 'Q2CY25', 'Q1CY26', 'Q2CY26'].map(k => `${q(k).ebitdaMarginPct}%`), '24.1% vs 22.5%'],
      ['Other income', ...['Q1CY25', 'Q2CY25', 'Q1CY26', 'Q2CY26'].map(k => n0(q(k).otherIncome)), 'Lower cash'],
      { hl: true, cells: ['**Net profit**', ...['Q1CY25', 'Q2CY25', 'Q1CY26', 'Q2CY26'].map(k => `**${q(k).pat}**`), `**${yoy(H1.h1.pat, q('Q1CY25').pat + q('Q2CY25').pat)}**`] },
    ], source: 'Screener.in quarterly results; Q1/Q2CY26 call transcripts; MOSL volumes' } },
    { exhibit: { type: 'table', title: 'What management said by 30-Sep-2026', head: ['Topic', 'Message', 'When'], wide: [1], rows: GD.map(([t, m, d]) => [t, m, X.shortDate(d)]), source: 'Q1CY26 call (29-Apr-2026); Q2CY26 call (5-Aug-2026); AR CY25' } },
    { callout: `**What our CY26E implies for H2:** revenue ₹${n0(h2Rev)} cr (+${n0((h2Rev / h2cy25Rev - 1) * 100)}% on H2CY25's ₹${n0(h2cy25Rev)} cr), EBITDA ₹${n0(h2Ebitda)} cr (${n1(h2Ebitda / h2Rev * 100)}% margin) and net profit ₹${n0(h2Pat)} cr (${X.pc1((h2Pat / h2cy25Pat - 1) * 100)} YoY). That is the bottom half of the 21-24% band for Q3 and a partial recovery in Q4. Silvassa was shut briefly in July for rain. The risk is that Q3 is worse: Group III base oil was quoted at 2-3x pre-war levels on the Q2 call, and the low-cost inventory has been used.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality & other income', kicker: 'Earnings quality', title: 'Earnings quality: clean accounts, cash conversion of ~80% of EBITDA after tax, one small one-off; the TVS stake loses value outside the P&L',
  blocks: [
    { p: `Operating cash flow was 71-82% of EBITDA in CY22-25 on Screener's measure (after ~26% tax, so close to full conversion), capex is small and the auditor (Deloitte Haskins & Sells) gave a clean opinion. The only exceptional item in recent years is CY25's ₹${n1(-CY25.exceptional)} cr charge for higher gratuity and leave obligations under the new Labour Codes (effective 21-Nov-2025); Screener nets it into other income. It is 1.7% of PBT before it (1.8% of net profit after tax): EPS before the charge ₹${X.n2(CY25.eps + exAfterTax / SHARES)} vs ₹${CY25.eps} reported. Below the line, the TVS Automobile Solutions (ex-Ki Mobility) stake lost ₹44.7 cr of fair value in CY25 and ₹66 cr in Q2CY26 through other comprehensive income: real losses of shareholders' money that never touch EPS. Tax is a normal ~26%; no large disputes are flagged in the notes we read.` },
    { h: 'Other income: built from the cash pile' },
    { exhibit: { type: 'table', title: 'Other-income build (₹ crore)', head: ['', 'CY25 (actual)', ...YRS], rows: [
      ['Opening net treasury (cash + deposits + TVS stake − leases)', n0(1399 - 16.10 + 487.50 - 82), ...openNet.map(n0)],
      ['of which interest-earning cash', `${n0(1399 - 16.10)}`, ...openNet.map(v => n0(v - TR.kiMobility + TR.leasesDec25))],
      ['Yield on earning cash', `${n1(yld25)}% (on average cash)`, ...earnYield.map(v => `${n1(v)}%`)],
      ['Treasury income (blended yield × opening net treasury)', n1(TR.treasuryIncomeCY25), ...oiTreas.map(n1)],
      ['Recurring non-treasury (services to group, misc.)', '6.3', ...RECUR.map(n1)],
      ['One-offs (PPE gains, write-backs; Labour Codes charge)', '2.5 / −22.5', ...YRS.map(() => '–')],
      { hl: true, cells: ['**Other income in the model**', '**45 (Screener, net)**', ...F.otherIncome.map(v => `**${n0(v)}**`)] },
    ], source: 'AR CY25 notes 4.4-4.6 and 16; GAM (CASTROLIND.ctx.js checks the build against the engine)' } },
    { p: `Treasury income fell from ₹${n0(TR.treasuryIncomeCY24)} cr (CY24) to ₹${n0(TR.treasuryIncomeCY25)} cr (CY25) as rates came down (repo 5.25%) and the CY24 special dividend drained cash; H1CY26 other income was ₹37 cr. The engine applies one rate to the whole opening treasury, which includes the non-earning ₹${n0(TR.kiMobility)} cr stake, so we use a blended ${AS.treasuryYield.join(' / ')}% (~5.0-5.2% on the earning cash). Net of the ₹8 cr finance cost (leases), treasury adds ~₹${n1((F.otherIncome[1] - F.interest[1]) * (1 - AS.taxRate[1] / 100) / SHARES)} a share to EPS (CY27E).` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 Castrol Limited (UK) held ${OWN.promoter}% (${OWN.promoterEntity}). Foreign investors held ${OWN.fii}%, domestic institutions ${OWN.dii}% and the public ${OWN.public}% across ${n0(OWN.holders)} holders. ${OWN.trend}: institutions have been selling into the open-offer period and retail has been buying. Castrol Limited's own parent, Castrol Group Holdings, is being sold by bp to Motion JVCo (Stonepeak 65%, bp 35%); the 51% does not change hands directly.` },
  ...base.blocks,
] });

const SCORE = [
  ['Board', 'Seven directors: independent chair (Rakesh Makhija) and two other independents, two bp nominees, two executives', 'GREEN'],
  ['Management continuity', 'MDs: Sandeep Sangwan to Oct-2024, Kedar Lele Nov-2024 to Dec-2025 (14 months), Saugata Basuray (interim CEO Jan-2026, MD Jun-2026). CFOs: Deepesh Baxi to Mar-2025, an interim, Mrinalini Srinivasan from Jul-2025', 'AMBER'],
  ['Pay', 'MD pay ₹7.9 cr (Lele, CY25); modest for the size', 'GREEN'],
  ['Related parties', 'Royalty 2.3% of revenue; group purchases ₹92 cr; services ₹34 cr; all disclosed; below the 5% vote threshold', 'AMBER'],
  ['Capital allocation', '~90% payout; ₹325 cr Ki Mobility stake (2022) the only non-core use', 'GREEN'],
  ['Disclosure', 'No litres, no segment split, no market share; volume given as growth rates', 'AMBER'],
  ['Control change', 'New controlling shareholder (Stonepeak) from completion; strategy, royalty and payout could change', 'AMBER'],
];
const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: clean books and a conservative balance sheet; three MDs in 20 months and a change of control are the issues',
  blocks: [
    { exhibit: { type: 'table', title: 'Board and management', head: ['Who', 'Role', 'Pay / note'], wide: [1], rows: C.management.map(m => [m.name, m.role, m.pay || '–']), source: 'AR CY25 (corporate governance report, note 28); May-2026 and 2Q26 decks' } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: SCORE, source: 'AR CY25; calls; PA; GAM' } },
    { callout: '**Our read:** the company is run conservatively and its accounts are clean. The concerns are continuity (leadership changed three times while bp reviewed and sold Castrol) and what a financial owner will want from a cash-rich, 51%-owned listed subsidiary: higher fees, higher payouts or, eventually, a full buy-out. None of that was announced by 30-Sep-2026.' },
  ],
};

module.exports = { quarter, quality, ownership, governance, _u: { A, b } };

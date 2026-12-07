// LT Foods report, part 4: Q1FY27 and guidance, earnings quality, ownership.
const X = require('./LTFOODS.ctx2');
const { n0, n1, n2, C, D, F, M, SQ, Q1, AS, SEGF, fy26, OIN, oi26, oi25, oiOneOff26, oiGsFees26, oiRecurring26, ttmOi, nd26 } = X;
const q = k => SQ.find(r => r.q === k), q1 = q('Q1FY27'), q0 = q('Q1FY26'), q4 = q('Q4FY26');
const MQ = M.quarterly, mq = (key, lab) => MQ[key][MQ.labels.indexOf(lab)];
const yoy = (a, b) => `${a >= b ? '+' : '−'}${Math.abs(Math.round((a / b - 1) * 100))}%`;
const OH = D.ownership, G = C.guidance, WC = C.workingCapital, INS = C.insurance;

const guidance = {
  id: 'q1fy27', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: revenue +28%, EBITDA +34%, but profit only +9% after higher depreciation and interest; basmati strong, organic weak, guidance unchanged',
  blocks: [
    { p: `Q1FY27 (results 30-Jul-2026, call 31-Jul-2026) was a record quarter on the top line in a disrupted market. Revenue rose ${yoy(q1.totRev, q0.totRev)} to ₹${n0(q1.totRev)} cr (+19% on the company's normalised basis, counting Golden Star in both years). Basmati grew 34% on 11% volume with a steady ~13% margin; India grew 19%, North America 49% (27% normalised), the Gulf and rest of world 44%, while Europe fell 12% as LT cut low-margin B2B sales. The gross margin fell from ${C.q1fy27.gmPct.q1fy26}% to ${C.q1fy27.gmPct.q1fy27}%, partly an accounting change (shipments to the US subsidiary moved from CIF to C&I terms, shifting freight into cost of goods) and partly organic. EBITDA before other income rose ${yoy(mq('ebitda', 'Q1FY27'), mq('ebitda', 'Q1FY26'))} to ₹${n0(mq('ebitda', 'Q1FY27'))} cr, but depreciation (₹${mq('dep', 'Q1FY27')} cr vs ₹${mq('dep', 'Q1FY26')} cr) and finance cost (₹${mq('interest', 'Q1FY27')} cr vs ₹${mq('interest', 'Q1FY26')} cr, on supplier-funding arrangements) took most of it: net profit ₹${n0(mq('pat', 'Q1FY27'))} cr (+9%), EPS ₹${Q1.eps}. Working capital fell to ${WC.q1fy27.wcDays} days from ${WC.q1fy26.wcDays} and net debt to 0.48x EBITDA. The CFO said the quarter was in line with the company's annual estimates.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY27', 'Q1FY26', 'YoY', 'Q4FY26', 'Comment'], wide: [5], rows: [
      ['Revenue', n0(q1.totRev), n0(q0.totRev), yoy(q1.totRev, q0.totRev), n0(q4.totRev), 'Golden Star in the base for only 40 days; normalised +19%'],
      ['Basmati & specialty rice: revenue / margin', `${n0(q1.bsrRev)} / ~${q1.bsrMarginPct}%`, `${n0(q0.bsrRev)} / ~${q0.bsrMarginPct}%`, yoy(q1.bsrRev, q0.bsrRev), `${n0(q4.bsrRev)} / ${q4.bsrMarginPct}%`, 'Volume +11%; branded volume +10%'],
      ['Organic: revenue / margin', `${q1.ofiRev} / ${q1.ofiMarginPct}%`, `${q0.ofiRev} / ${q0.ofiMarginPct}%`, yoy(q1.ofiRev, q0.ofiRev), `${q4.ofiRev} / ${q4.ofiMarginPct}%`, 'Move to selling to retailers in Europe'],
      ['RTH & RTC: revenue / margin', `${q1.rthRev} / ${q1.rthMarginPct}%`, `${q0.rthRev} / ${q0.rthMarginPct}%`, yoy(q1.rthRev, q0.rthRev), `${q4.rthRev} / ${q4.rthMarginPct}%`, 'Biryani kits +42%'],
      ['EBITDA (before other income)', n0(mq('ebitda', 'Q1FY27')), n0(mq('ebitda', 'Q1FY26')), yoy(mq('ebitda', 'Q1FY27'), mq('ebitda', 'Q1FY26')), n0(mq('ebitda', 'Q4FY26')), `Company EBITDA incl. other income ₹${C.q1fy27.companyEbitda} cr (+20%)`],
      ['Depreciation', n0(mq('dep', 'Q1FY27')), n0(mq('dep', 'Q1FY26')), yoy(mq('dep', 'Q1FY27'), mq('dep', 'Q1FY26')), n0(mq('dep', 'Q4FY26')), 'New assets, Golden Star leases'],
      ['Finance cost', n0(mq('interest', 'Q1FY27')), n0(mq('interest', 'Q1FY26')), yoy(mq('interest', 'Q1FY27'), mq('interest', 'Q1FY26')), n0(mq('interest', 'Q4FY26')), 'Supplier funding to cut working capital'],
      { hl: true, cells: ['**Net profit**', `**${n0(mq('pat', 'Q1FY27'))}**`, `**${n0(mq('pat', 'Q1FY26'))}**`, `**${yoy(mq('pat', 'Q1FY27'), mq('pat', 'Q1FY26'))}**`, n0(mq('pat', 'Q4FY26')), `EPS ₹${Q1.eps}; Q4FY26 hit by one-off US tariff and inventory costs`] },
    ], source: 'Q1FY27 presentation (30-Jul-2026) and call (31-Jul-2026); Q4FY26 presentation; Screener.in quarterly results' } },
    { exhibit: { type: 'table', title: 'Guidance vs our FY27E', head: ['Item', 'Company (May-Aug 2026)', 'GAM FY27E'], wide: [1, 2], rows: [
      ['Group revenue', 'More than 12% growth; "on track" after Q1', `+{{F.salesGrowth.0|pct}} to ₹{{F.sales.0|num}} cr`],
      ['Basmati', '10-12% a year medium term; margin 13-14% ±1%', `+${AS.segments[0].growth[0]}% (price-led), margin ${AS.segments[0].marginPct[0]}%`],
      ['Organic', '₹70-80 cr EBITDA and 7-8% margin by year-end; 10-12% growth medium term', `${AS.segments[1].growth[0]}%, margin ${AS.segments[1].marginPct[0]}% (₹${n0(SEGF.ofi.adjEbitda[0])} cr)`],
      ['RTH & RTC', '15-20% growth; double RTE in three years; breakeven at ~₹400 cr', `+${AS.segments[2].growth[0]}%, margin ${AS.segments[2].marginPct[0]}%`],
      ['Middle East', '~15% growth on a small base', 'Inside basmati'],
      ['Supplier funding', 'At the optimum; 4-5 more days at most', `Finance cost ₹${n0(AS.interest[0])} cr (Q1 run-rate ₹160 cr)`],
      ['CRISIL view (Feb-2026)', 'FY27 growth 5-10%, operating margin 12-13%, no debt-funded capex', 'Our margin is lower: CRISIL\'s operating margin includes other income'],
    ], source: 'Q1FY27 call (31-Jul-2026); Motilal Oswal (1-Aug-2026, guidance >12%); CRISIL (25-Feb-2026); GAM' } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: AMBER. Clean audit and small one-offs, but other income has been flattered by Golden Star fees and court-deposit interest, and tariffs, shipment terms and supplier funding all move the margin lines',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting flags', head: ['Item', 'What we found', 'Flag'], wide: [1], rows: [
      ['Other income', `FY26 ₹${n1(oi26.total)} cr: one-offs ₹${n1(oiOneOff26)} cr (Golden Star remeasurement gain ₹${oi26.gsRemeasurement} cr, asset sales, write-backs) and ₹${n1(oiGsFees26)} cr of inventory-management fees from Golden Star that stop now it is consolidated (₹${n1(oi25.inventoryMgmtFees)} cr in FY25). Recurring ~₹${n0(oiRecurring26)} cr. Twelve months to Jun-26 (Screener, incl. equity-accounted share and a Q4 revaluation gain): ₹${ttmOi} cr`, 'Amber: built, not plugged; ₹{{F.otherIncome.0|num}} cr in FY27E'],
      ['Insurance claim and court deposit', `₹${n0(INS.assetCarried)} cr claim asset carried since the FY15 fire (auditor's emphasis of matter); ₹${n0(INS.received)} cr received under the decree, held as a liability and in deposits (FY26 deposit interest ₹${oi26.fdInterest} cr)`, 'Amber: binary outcome, not in our numbers'],
      ['US tariffs in revenue', 'Passed through at no margin: FY26 revenue +26% reported vs +19% normalised; margin % falls, rupee profit does not', 'Amber: presentation'],
      ['Shipment terms with the US subsidiary', 'Changed from CIF to C&I in Q1FY27: freight moves from other expenses into cost of goods; lowers the gross margin, not EBITDA', 'Green'],
      ['Supplier funding and bill discounting', `New in FY26 (₹${C.financeCostNote.fy26.billDiscounting} cr of charges): payable and receivable days fall, interest rises`, 'Amber: working capital looks better, interest worse'],
      ['Inventory', `₹${n0(C.bs.mar26.inventories)} cr of rice and paddy aged 12-24 months; a fall in basmati prices would force write-downs to net realisable value`, 'Amber'],
      ['Exceptional items', 'Screener shows ₹5 cr after tax in FY26, ₹2 cr in FY25: below 1.5% of profit in every year since FY21', 'Green'],
      ['Acquisition accounting', 'Golden Star: brand ₹31.7 cr, customer relationships ₹36.2 cr, non-compete ₹20.3 cr, goodwill ₹26.1 cr incl. deferred tax; amortisation ₹4.6 cr in FY26', 'Green'],
      ['Cash conversion', 'Operating cash flow 97%, 71% and 99% of EBITDA in FY24-26 (before tax); swings with the crop', 'Green'],
      ['Auditor', 'MSKA & Associates LLP; unmodified opinion with an emphasis of matter (insurance claim); several subsidiaries audited by other firms', 'Green'],
    ], source: 'AR FY26 notes 9, 36, 41, 42, 58 and auditor\'s report; Q1FY27 call; Screener.in' } },
    { callout: `**What we do about it:** other income carries only recurring items (₹{{F.otherIncome.0|num}} cr a year, incl. ~₹${AS.otherIncomeBuild.depositInterest[0]} cr of interest on the court deposit, which ends if LT loses the appeal); finance cost is built on the debt path including supplier funding; margins are judged in rupees as well as percentages; and the insurance outcome is left out of the base case.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The Arora family owns ${OH.promoters}% (Raghuvesh Holdings 9.61% and family members), with nothing pledged. SALIC International Investment Company, the Saudi state agricultural investor, holds 9.22% and has a board seat. Indian institutions own ${OH.diis}% (mutual funds ${OH.mutualFunds}%, led by Bandhan Small Cap Fund 5.88% and DSP Value Fund 3.21%), foreign portfolio investors ${OH.fiis}%, and ${n0(OH.shareholders)} shareholders the rest; the investor Mukul Agrawal holds 1.12%. Free float is ~40% (company); after SALIC and the family, the tradable float is closer to 30%.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns LT Foods (Jun-2026)', head: ['Holder', 'Stake', 'Comment'], wide: [2], rows: [
    ...OH.named.map(([nm, pct], i) => (i === 0 ? { hl: true, cells: [`**${nm}**`, `**${pct}%**`, 'Family holding company'] } : [nm, `${pct}%`, i < 10 ? 'Promoter group' : nm.startsWith('SALIC') ? 'Strategic; nominee director on the board' : nm.startsWith('Mukul') ? 'Individual investor' : 'Mutual fund'])),
    ['Total promoter group', `${OH.promoters}%`, 'Unpledged'],
    ['Foreign portfolio investors', `${OH.fiis}%`, '5.7% (Dec-2023) → 10.2% (Jun-2025) → 8.2%'],
    ['Domestic institutions', `${OH.diis}%`, `Mutual funds ${OH.mutualFunds}%; 5.1% in Dec-2023`],
  ], source: 'BSE shareholding pattern (Jun-2026) via Trendlyne; Screener.in' } },
  { callout: '**Overhangs:** none obvious. The family has held 51% throughout; SALIC is a long-term strategic holder (it came in through Daawat Foods in 2020). Small-cap funds own a large slice, so the stock can move hard on fund flows.' },
] });

module.exports = { guidance, quality, ownership };

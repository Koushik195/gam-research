// NLC India report, part 3: competitive position, guidance record, earnings quality, ownership and governance.
const X = require('./NLCINDIA.ctx');
const { n0, n1, n2, rup, C, D, GOV, OFS, L26, L25, Q1, ONE, REP, ADJ, CORE26, SH, A, b, TRF, DIV, PROF, EPS26ADJ, price } = X;
const OWN = D.ownership.jun26, OI1 = ONE.oiOneOffs, oiOne = Object.values(OI1).reduce((s, x) => s + x, 0);
const yrs = [2021, 2022, 2023, 2024, 2025, 2026];

const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Moat', title: 'Competitive position: the moat is the lignite under Neyveli and the regulated tariff, not the plants, which are old and unreliable',
  blocks: [
    { exhibit: { type: 'table', title: 'What protects NLC, and what does not', head: ['Source', 'Strength', 'Evidence'], wide: [2], rows: [
      ['Lignite reserves and pit-head plants', 'Strong', 'Close to half of India\'s lignite; plants at the mine mouth, so no rail freight; nobody else can use Neyveli\'s lignite'],
      ['Regulated tariffs', 'Strong', 'CERC cost-plus for plants and integrated mines: 15.5% post-tax return on equity in the 2024-29 rules'],
      ['Coal blocks', 'Medium-strong', `${CAP().coal} MTPA at Talabira plus Pachwara (9 MTPA) and three more blocks allotted; low-cost Odisha coal with a merchant surplus to FY30`],
      ['Government backing', 'Strong', `${PROF.rating}; Cabinet approvals for NIRL equity; projects allotted to central PSUs`],
      ['Plant reliability', 'Weak', `TPS-II (1,470 MW) available ~50% of FY26 against a norm of ~85%; ₹${n0(TRF.underRecovery.FY26)} cr of fixed charges lost in FY26`],
      ['Execution of big projects', 'Weak', 'Ghatampur\'s cost revised twice, its contractor provided for in full; Talabira TPP 1.9% done 16 months after notice to proceed'],
      ['Customers', 'Medium', 'Tamil Nadu and other southern DISCOMs: dues have fallen sharply, but they surrender costly lignite power when they can'],
    ].map(r => r.map(rup)), source: 'CERC Tariff Regulations 2024-29; AR FY26; FY26 presentation; GAM Research' } },
    { callout: '**Our view:** NLC owns a resource nobody else can touch and is paid a regulated return on it, so the franchise is safe. But the regulated return is earned only by plants that are available, and the old Neyveli units are not; and the growth plan depends on project delivery, where the record is poor.' },
  ],
};
function CAP() { return X.CAP.miningMtpa; }

const guidance = {
  id: 'guidance', nav: 'Guidance record', kicker: 'Guidance', title: 'Guidance record: Ghatampur\'s last unit came on time; the older targets (Ghatampur\'s cost, TPS-II\'s expansion) have slipped',
  blocks: [
    { exhibit: { type: 'table', title: 'What management said and what happened (to 30-Sep-2026)', head: ['When', 'What was said', 'Outcome'], wide: [1, 2], rows: [
      ['May-2026 (Q4FY26 call)', 'Ghatampur unit 3 in commercial operation in June 2026', 'COD 13-Jun-2026. **Met**'],
      ['May-2026', 'Fixed-cost under-recovery halved in H1FY27 and near zero for FY27 (TPS-II Expansion unit 1 above 90% availability after boiler modification)', 'Not disclosed for Q1FY27; unit 2\'s modification was waiting for a grid slot. **Open**'],
      ['May-2026', 'TPS-II second expansion (1,000 MW): contract award in H1FY27', 'Boiler bid date extended three times, last to 15-Sep-2026; no award reported by 30-Sep. **Missed (likely)**'],
      ['May-2026', 'Renewables: Gujarat 600 MW by Sep-2026, CPSU 200 MW by Dec-2026, Rajasthan 810 MW by Mar-2028; ~10 GW by FY30', 'No commissioning of the Gujarat plant reported by 30-Sep. **Open**'],
      ['May-2026', 'NIRL IPO in FY27', 'Bankers appointed; no draft prospectus by 30-Sep. **Open**'],
      ['May-2026', `FY27 capex ₹23,600 cr (₹${n0(C.capex.companyCr.FY26)} cr in FY26); coal output 22 MT (Pachwara ~2 MT)`, '**Open**'],
      ['Nov-2024', 'Talabira TPP: first unit 63 months after notice to proceed (Feb-2030)', '1.9% physical, 12.68% financial progress at Mar-2026. **At risk**'],
      ['2025-26', 'Ghatampur cost', 'Approved cost revised to ₹21,781 cr; a third revision to ₹23,267 cr pending. **Overrun**'],
    ].map(r => r.map(rup)), source: 'Axis Securities (29-May-2026, Q4FY26 call notes); AR FY26; Q1FY27 results; FY26 presentation' } },
    { callout: '**Why it matters:** the street\'s targets lean on FY27: a full year of Ghatampur, near-zero under-recovery and 600-800 MW of new solar. The first is in hand; the other two were not visible by 30-Sep-2026, and Q1FY27 showed a new problem (Ghatampur\'s interim tariff). We build in less than the guidance on every count.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: `Earnings quality: FY26 EPS was ₹${n2(REP[2026])}; before regulatory income, one-off other income and the tax credit it was ~₹${n2(EPS26ADJ)}`,
  blocks: [
    { p: `NLC's reported profit is among the noisiest in the power sector. In FY26, profit to owners of ₹${n0(L26.owners)} cr (EPS ₹${n2(L26.eps)}) contained three kinds of one-off: **₹${n0(L26.rda)} cr of net regulatory-deferral income** (mostly the ₹417.63 cr TANGEDCO reversal and a ₹128.41 cr TPS-II true-up), **₹${n0(oiOne)} cr of one-off other income** (₹${n0(OI1.tariffArrearsInterest)} cr of interest on tariff-order arrears, ₹${n0(OI1.eclWriteBack)} cr of expected-credit-loss write-backs, ₹${n0(OI1.otherProvisionReversals)} cr of other provision reversals and ₹${n0(OI1.tps1PartSale)} cr from selling parts of the retired TPS-I), and **a ₹${n0(ONE.deferredTaxCredit)} cr deferred-tax credit** (₹${n0(ONE.dtlReversalOnBta)} cr of it from the renewables transfer), which left FY26 tax at ${n1(L26.tax / L26.pbt * 100)}% of profit before tax. NTPL also booked a ₹493.93 cr tax credit, which inflated the minorities' share. The company's own "EPS before regulatory income" was ₹${n2(L26.epsBeforeRda)}; it still includes the tax credit and the other-income one-offs.` },
    { exhibit: { type: 'table', title: 'From reported to core profit, FY26 (₹ crore)', head: ['', '₹ crore', 'Per share (₹)'], rows: [
      ['Profit before tax, reported', n0(CORE26.pbt), ''],
      ['less net regulatory-deferral income', `−${n0(CORE26.rda)}`, ''],
      ['less one-off other income (excl. ₹6.36 cr of old NTPL payables)', `−${n0(CORE26.oiOneOffs)}`, ''],
      ['Core profit before tax', n0(CORE26.pbt - CORE26.rda - CORE26.oiOneOffs), ''],
      [`Tax at ${CORE26.etr}% (normal rate; FY26 actual ${n1(L26.tax / L26.pbt * 100)}%)`, `−${n0((CORE26.pbt - CORE26.rda - CORE26.oiOneOffs) * CORE26.etr / 100)}`, ''],
      ['Minorities on normal NTPL tax and NUPPL\'s profit (reported ₹247 cr)', `−${n0(CORE26.mi)}`, ''],
      ['**Core profit to owners**', `**${n0(CORE26.pat)}**`, `**${n2(EPS26ADJ)}**`],
      ['Reported profit to owners', n0(L26.owners), n2(L26.eps)],
    ], source: 'AR FY26 consolidated statements and notes 27, 29, 36; GAM Research (NLCINDIA.mult.js)' } },
    { pair: [
      { type: 'column', title: 'EPS: reported vs before regulatory and one-off items', unit: '₹ per share', x: yrs.map(y => `FY${String(y).slice(2)}`), series: [{ name: 'Reported', values: yrs.map(y => +REP[y].toFixed(2)), fmt: 'n2' }, { name: 'Before one-offs', values: yrs.map(y => +ADJ[y].toFixed(2)), fmt: 'n2' }], labels: 'none', source: 'Screener.in ("Profit for EPS" and "Profit for PE"; FY26 core per GAM Research)' },
      { type: 'column', title: 'Tax as % of profit before tax', unit: '%', x: ['FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Effective tax rate', values: [+(L25.tax / L25.pbt * 100).toFixed(1), +(L26.tax / L26.pbt * 100).toFixed(1), +(Q1.tax / Q1.pbt * 100).toFixed(1)], fmt: 'pct' }], labels: 'all', source: 'AR FY26; Q1FY27 results' },
    ] },
    { callout: `**What we use:** our valuation and forecasts use profit before regulatory-deferral items and one-offs. On that basis FY26 EPS was ~₹${n2(EPS26ADJ)} (FY25 ~₹${n2(ADJ[2025])}, Screener's figure, which strips regulatory items but not FY25's other one-offs). The regulatory income is real cash in time (Axis notes a ~6-month lag), but it is the regulator settling old bills, not the business earning more, and it swings from year to year. Reported EPS is shown as a sensitivity in the valuation.` },
  ],
};

const ownership = {
  id: 'ownership', nav: 'Ownership & governance', kicker: 'Ownership & governance', title: `Ownership and governance: the government holds ${OWN.promoters}% after selling 3% in June; the board falls short of SEBI's rules`,
  blocks: [
    { p: `The President of India held ${OWN.promoters}% at Jun-2026 (72.20% until the June offer for sale of up to 3% at a floor of ₹${OFS.floor}, ~10% below the prior close). Domestic institutions held ${OWN.diis}%, foreign investors ${OWN.fiis}%, other government bodies ${OWN.government}% and the public ${OWN.public}% (${n0(OWN.shareholders)} shareholders). NLC stays a government company as long as the government keeps 51%, so up to ~18% more could in principle be sold; the June sale came four weeks after the all-time high, at a ~10% discount, and more sales would weigh on the stock in the same way. **Governance.** The FY26 annual report says the board does not meet SEBI's composition rules (independent directors below half, no independent woman director), because the government has not made the appointments. The dividend is set with the government: NLC paid ₹${DIV.dps.FY26} a share for FY26 after obtaining an exemption from DIPAM's minimum payout for FY25 and FY26, to keep cash for capex.` },
    { exhibit: { type: 'table', title: 'Governance and disclosure points', head: ['Item', 'Detail'], wide: [1], rows: [
      ['Board composition', 'Non-compliant with SEBI\'s board-composition rules (AR FY26); appointments rest with the government'],
      ['Ghatampur contractor', GOV.bgr],
      ['Disputed tax billing', GOV.vsvs],
      ['TANGEDCO dispute', GOV.tangedco],
      ['Dividend policy', `${DIV.exemption}`],
      ['Auditors', PROF.auditors],
    ].map(r => r.map(rup)), source: 'AR FY26; Q1FY27 results notes' } },
  ],
};

module.exports = { moat, guidance, quality, ownership };

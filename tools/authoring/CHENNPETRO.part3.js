// Chennai Petroleum report, part 3: refining (the only segment), the Nagapattinam JV (CBRPL), moat.
const X = require('./CHENNPETRO.ctx');
const { C, SG, SA, EPT, GRMH, grmAvg, bld, GB, F, n0, n1, n2, shares, HFT, CB, perUsd, ebPerUsd, MULT } = X;
const fyH = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], QG = SG.grmQuarterly, CBR = C.cbrpl;

const refining = {
  id: 'refining', nav: 'Refining', kicker: 'The only segment', title: `Refining: every US$1/bbl of GRM is ~₹${n0(ebPerUsd)} cr of EBITDA; we assume US$9.0 / 8.0 / 7.5`,
  blocks: [
    { p: `CPCL's EBITDA is, to a close approximation, throughput × GRM − costs. One tonne of its crude is ~7.35 barrels, so at ₹${GB.fx[1]}/US$ each US$1/bbl of GRM is worth ~₹${n0(bld[1].perUsd)} a tonne, or ~₹${n0(ebPerUsd)} cr a year on 11.5 MMT (~₹${n0(perUsd / shares)} of EPS). Cash costs, exchange losses and other items run at ~₹2,000 a tonne (₹2,593 cr in FY26 including ~₹350-400 cr of exchange loss). That is why EBITDA per tonne went from ₹${n0(EPT.FY23)} (FY23, GRM US$${GRMH.FY23}) to ₹${n0(EPT.FY25)} (FY25, US$${GRMH.FY25}) and back to ₹${n0(EPT.FY26)} (FY26, US$${GRMH.FY26}). Volume barely moves: the refinery already runs above its nameplate.` },
    { exhibit: { type: 'table', title: 'Refining: the cycle in one table', head: ['', ...fyH, 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Crude throughput (MMT)', ...fyH.map(f => n2(SA.find(a => a.fy === f).throughput)), ...bld.map(r => n1(r.vol))],
      ['Reported GRM (US$/bbl)', ...fyH.map(f => n2(GRMH[f])), ...bld.map(r => n1(r.grm))],
      ['Singapore benchmark GRM (US$/bbl)', '–', ...['FY23', 'FY24', 'FY25', 'FY26'].map(f => n2(X.yr(f).singapore)), '–', '–', '–'],
      { hl: true, cells: ['**EBITDA per tonne (₹)**', ...fyH.map(f => `**${n0(EPT[f])}**`), ...bld.map(r => `**${n0(r.ebitda * 10 / r.vol)}**`)] },
      ['EBITDA (₹ cr)', ...fyH.map(f => n0(SA.find(a => a.fy === f).refEbitda)), ...bld.map(r => n0(r.ebitda))],
      ['Net sales (₹ cr)', ...fyH.map(f => n0(SA.find(a => a.fy === f).refRev)), ...bld.map(r => n0(r.rev))],
    ], source: 'CPCL presentation (Sep-2025), AR FY26, IIFL (FY22 throughput); Screener.in; GAM estimates. FY27E includes the ₹385 cr retrospective price revision booked in Q1.' } },
    { pair: [
      { type: 'column', title: `GRM: US$4.2-11.9 in FY22-26 (average US$${n1(grmAvg)}); ours US$9.0 → 7.5`, unit: 'US$ per barrel', x: [...fyH, ...F.years], series: [{ name: 'GRM', values: [...fyH.map(f => GRMH[f]), ...GB.grm], fmt: 'n1' }], labels: 'all', lines: [{ v: Math.round(grmAvg * 100) / 100, text: 'FY22-26 average' }], source: 'Company; GAM estimates' },
      { type: 'column', title: 'Quarterly GRM: −US$1.7 to +US$13.8 in two years', unit: 'US$ per barrel', x: QG.labels, series: [{ name: 'GRM', values: QG.values, fmt: 'n1' }], labels: 'all', source: 'Company results, Q4FY26 call, ICRA; Q4FY25 derived from FY25 less 9M' },
    ] },
    { h: 'Why CPCL beats Singapore, and why that is not enough' },
    { p: 'CPCL\'s GRM has beaten the Singapore complex margin every year since FY22, by US$3.9, 1.2, 2.1, 0.4 and 3.5/bbl in FY22-FY26. Management credits crude selection across 150+ grades, three crude units that let it blend, a delayed coker now run at ~100% (vs ~70% earlier), record distillate yield (79.1%) and lower fuel & loss (7.73%). That premium is real, but it rides on the benchmark: in FY25 Singapore fell to US$3.80 and CPCL to US$4.22. And when the benchmark explodes, the state takes a cut: in Q1FY27 Singapore averaged ~US$25/bbl and CPCL earned US$8.78 after the export duties on diesel and jet fuel, which also lower the domestic RTP.' },
    { h: 'Our forecast' },
    { callout: `**EBITDA ₹${n0(bld[0].ebitda)} / ${n0(bld[1].ebitda)} / ${n0(bld[2].ebitda)} cr** on throughput of ${GB.throughput.join(' / ')} MMT and GRM of US$${GB.grm.join(' / ')}/bbl. FY27E: Q1 delivered US$8.78; we assume ~US$9 for the rest of the year because export duties cap the upside and one unit goes into maintenance around Sep-Oct 2026. FY28E-FY29E fade towards mid-cycle, a little below the FY22-26 average of US$${n1(grmAvg)} (which includes the 2022 boom). Each US$1/bbl is ~₹${n0(ebPerUsd)} cr of EBITDA and ~₹${n0(ebPerUsd * MULT.base / shares)} a share at our ${MULT.base}x multiple. We add nothing for LOBS, retail or debottlenecking until they are built.` },
  ],
};

const cbrpl = {
  id: 'cbrpl', nav: 'Nagapattinam JV (CBRPL)', kicker: 'The JV', title: 'Nagapattinam: ₹1,438 cr sunk in a 9 MMTPA project that is still being redesigned; we value it at invested book',
  blocks: [
    { p: `${CBR.what} ${CBR.structure}` },
    { p: `${CBR.cost} ${CBR.status}` },
    { exhibit: { type: 'table', title: 'What CPCL has put in, and what it has signed up for (₹ crore)', head: ['Item', '₹ crore', 'Note'], wide: [2], rows: [
      ['Assets held for transfer (gross)', n0(CB.heldForTransferAssets), 'Land, licensor/EPCM fees, construction-period costs incl. ₹61.75 cr of capitalised interest'],
      ['Less: related liabilities', `−${n0(CB.heldForTransferLiab)}`, ''],
      { hl: true, cells: ['**Net project assets (our value, base and bull)**', `**${n0(HFT)}**`, `**₹${n0(HFT / shares)} a share; inside net cash in our SOTP**`] },
      ['Share warrants in CBRPL', n0(CB.warrants), 'Already inside investments (paid by adjusting project expenditure)'],
      ['Of which land acquired (~663 acres)', '334.54', 'Our bear-case value: the rest written off'],
      ['Capital commitment (not on the balance sheet)', n0(CB.capitalCommitment), 'Disclosed separately in AR FY26; final equity depends on the approved cost and structure'],
      ['History of net project assets', Object.entries(CB.history).map(([fy, v]) => `${fy} ${n0(v)}`).join(' · '), 'Rising ~₹130-270 cr a year with no approval'],
    ], source: 'AR FY26 standalone note 44.1, note 2.3 and ten-year profile; ICRA (14-Sep-2026)' } },
    { h: 'How we value it, and why' },
    { p: `We value CBRPL at **invested book (₹${n0(HFT)} cr, ₹${n0(HFT / shares)} a share)**, not at the present value of the commitment. A present value needs a sanctioned cost, a capital structure, a schedule and an expected return, and as of ${X.ASOF_TXT} none exists: ICRA (14-Sep-2026) says the configuration, cost, funding and CPCL's equity contribution are yet to be finalised, and the AR says the project is being reconfigured "to enhance petrochemical intensity" after the refinery-led design was found wanting on returns. Treating future equity as earning its cost of capital (zero net present value) is the neutral assumption. Two things argue for caution, which is why the bear case writes the project down to its land (₹${n0(HFT - 334.54)} cr, ₹${n0((HFT - 334.54) / shares)} a share): costs have risen 24% (₹29,361 → 36,400 cr) before a single unit was ordered, and greenfield Indian refineries have rarely earned their cost of capital at mid-cycle margins.` },
    { callout: `**What the commitment could cost.** At ₹36,400 cr and a typical 70:30 debt-equity mix, CPCL's 25% of the equity would be ~₹${n0(36400 * 0.3 * 0.25)} cr, close to the ₹${n0(CB.capitalCommitment)} cr disclosed, i.e. ~₹${n0(CB.capitalCommitment / shares)} a share, or about two years of CPCL's free cash flow at mid-cycle. If that equity earned 3 points below a 13% cost of capital for 20 years, the value lost would be roughly ₹${n0(CB.capitalCommitment * 0.03 * 7 / shares)} a share. We show this as a sensitivity, not in the target, because the project may yet be restructured, shrunk or dropped. The 70:30 mix is our assumption; the funding structure is not public.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a well-run refinery with a captive buyer, but no moat',
  blocks: [
    { verdicts: [
      ['Operating efficiency', 'Good', 'Utilisation 108-112% in FY23, FY24 and FY26 (99.5% in FY25 with shutdowns); first-quartile Solomon ranking in 7 indices; distillate yield 79.1%.', 'Explains the premium to Singapore (US$0.4-3.9/bbl).'],
      ['Pricing power', 'None', 'Sells ~90% to IOC at RTP, an industry import-parity formula; export duties and RTP cuts in crises.', 'Margin is set outside the company.'],
      ['Scale and complexity', 'Moderate', '10.5 MMTPA, Nelson 10.8, three crude units; smaller and simpler than Jamnagar or the new IOC expansions.', 'Mid-sized single site.'],
      ['Customer captivity', 'Strong but one-sided', 'IOC needs the barrels for the south (pipelines built to evacuate CPCL); a long-term offtake agreement.', 'Volume is safe; price is not.'],
      ['Specialties', 'Small edge', 'Only Indian refinery with fuels, wax and lube capability; niche products 7-8% of volume, ~15% of margin.', 'Helps, cannot carry the company.'],
      ['Concentration', 'Weak', 'One site, one main customer, one coastline (Cyclone Michaung 2023).', 'All eggs in Manali.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'AR FY26; Q4FY26 call; ICRA; GAM' },
    { callout: '**Honest verdict:** no moat. CPCL is a good operator in a commodity business with a price it does not set. ROE averaged ~40% in FY22-FY26 only because equity had been depleted by the FY20 loss (net worth ₹1,192 cr at Mar-20); on today\'s ₹11,000 cr of equity, a mid-cycle GRM gives ROE in the high teens, and a trough year gives low single digits.' },
  ],
};

module.exports = { refining, cbrpl, moat };

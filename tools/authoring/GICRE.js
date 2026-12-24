// Authoring source for the GIC Re (General Insurance Corporation of India) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Basis: standalone; equity restated to include the fair value change account; Tax % and payout re-aligned (GICRE.patch.js).
// Part A (this file): chapters on reported financials. Part B: GICRE.research.js. Usage: node tools/authoring/GICRE.js
const X = require('./GICRE.ctx');
const { fs, path, RD, C, A, K, Q1, SQ, n0, n1, n2, sh, price, chg, roeEx, roeAdj, adjJun, exJun, pbJun, pbExJun, fvJun, BH } = X;
const FYS = K.map(k => k.fy), INV = C.investments, SRC = 'GIC Re annual reports FY21-FY26 and results presentations; Screener.in (standalone)';
const k26 = K.at(-1), k21 = K[0];

const financials = {
  id: 'trajectory', nav: 'Income and profit', kicker: 'Financials', title: 'Profit quadrupled in five years, but almost all of it is investment income: GIC Re still loses money on underwriting',
  blocks: [
    { p: `GIC Re wrote ₹${n0(k26.gwp)} cr of gross premium in FY26, less than in FY21 (₹${n0(k21.gwp)} cr): it shrank on purpose in FY22-FY23, cutting loss-making foreign and crop business, and has grown again since (FY26 +${k26.gwpGrowth}%). The combined ratio fell from ${k21.combinedRatio}% to ${k26.combinedRatio}% and the underwriting loss from ₹${n0(-k21.uwResult)} cr to ₹${n0(-k26.uwResult)} cr. Investment income rose from ₹${n0(k21.investmentIncome)} cr to ₹${n0(k26.investmentIncome)} cr, much of it realised gains on equities. Net profit went from ₹${n0(k21.pat)} cr to ₹${n0(k26.pat)} cr.` },
    { pair: [
      { type: 'column', title: `Investment income carries the P&L; underwriting is still a loss`, unit: '₹ crore', x: FYS, series: [{ name: 'Investment income', values: K.map(k => k.investmentIncome), fmt: 'num' }, { name: 'Underwriting result', values: K.map(k => k.uwResult), fmt: 'num' }], labels: 'ends', source: SRC },
      { type: 'line', title: `Combined ratio: ${k21.combinedRatio}% (FY21) to ${k26.combinedRatio}% (FY26); still above 100%`, unit: 'Combined ratio (%)', x: FYS, series: [{ name: 'Combined ratio', values: K.map(k => k.combinedRatio), fmt: 'pct' }], labels: 'all', min: 95, max: 116, lines: [{ v: 100, text: 'Break-even' }], source: SRC },
    ] },
    { pair: [
      { type: 'column', title: `Net profit: ₹${n0(k21.pat)} cr to ₹${n0(k26.pat)} cr`, unit: '₹ crore', x: FYS, series: [{ name: 'Net profit', values: K.map(k => k.pat), fmt: 'num' }], labels: 'all', source: SRC },
      { type: 'column', title: 'Premium: a planned shrink in FY22-23, growth since', unit: 'Gross written premium (₹ crore)', x: FYS, series: [{ name: 'GWP', values: K.map(k => k.gwp), fmt: 'num' }], labels: 'all', source: SRC },
    ] },
    { exhibit: { type: 'table', title: 'Five years of the reinsurance P&L (₹ crore, standalone)', head: ['', ...FYS], rows: [
      ['Gross written premium', ...K.map(k => n0(k.gwp))], ['Net earned premium', ...K.map(k => n0(k.nep))], ['Loss ratio', ...K.map(k => `${n1(k.lossRatio)}%`)], ['Combined ratio', ...K.map(k => `${n1(k.combinedRatio)}%`)],
      ['Underwriting result', ...K.map(k => n0(k.uwResult))], ['Investment income (policyholders\' and shareholders\')', ...K.map(k => n0(k.investmentIncome))], ['Other items and catastrophe-reserve transfer, net', ...K.map(k => n0(k.pbt - k.uwResult - k.investmentIncome))], ['Profit before tax', ...K.map(k => n0(k.pbt))],
      { hl: true, cells: ['**Net profit**', ...K.map(k => `**${n0(k.pat)}**`)] },
    ], source: `${SRC}. Underwriting result as the company reports it, including exchange gains (₹${n0(k26.fxGain)} cr in FY26); the transfer to the catastrophe reserve (₹${n0(k26.catReserveTransfer)} cr in FY26) is charged before PBT` } },
    { exhibit: { type: 'table', title: 'The last five quarters (₹ crore)', head: ['', ...SQ.map(q => q.q)], rows: [
      ['Gross written premium', ...SQ.map(q => n0(q.gwp))], ['Net earned premium', ...SQ.map(q => n0(q.nep))], ['Combined ratio', ...SQ.map(q => `${n1(q.combinedRatio)}%`)], { hl: true, cells: ['**Net profit**', ...SQ.map(q => `**${n0(q.pat)}**`)] },
    ], source: 'Company decks (Q1FY26, Q1FY27); BOB Capital Markets (2-Mar-2026) for Q2-Q3FY26; Q4FY26 = FY26 less nine months; Screener.in for profit' } },
    { p: `**Q1FY27 (June 2026).** GWP rose ${n1((Q1.gwp / Q1.gwpPrev - 1) * 100)}% to ₹${n0(Q1.gwp)} cr: domestic +${Q1.domesticGrowth}%, foreign ${Q1.intlGrowth}%. The loss ratio improved to ${Q1.lossRatio}% from ${Q1.lossRatioPrev}% and the combined ratio to ${Q1.combinedRatio}% from ${Q1.combinedRatioPrev}%, with the foreign book near ${Q1.intlCR}% but the domestic book at ${Q1.domesticCR}% (a ₹${Q1.gujaratFloodProvision} cr Gujarat flood provision, and fire rates that have collapsed). Investment income was ₹${n0(Q1.investmentIncome)} cr (₹${n0(Q1.investmentIncomePrev)} cr a year earlier) and net profit ₹${n0(Q1.pat)} cr (+${n1((Q1.pat / Q1.patPrev - 1) * 100)}%). Consolidated profit fell to ₹${n0(Q1.consolidatedPat)} cr from ₹${n0(Q1.consolidatedPatPrev)} cr on the associates. Solvency ${Q1.solvency}x.` },
    { callout: '**So what:** GIC Re is an investment portfolio with a reinsurance business attached. Every ₹100 of profit before tax in FY26 came from ₹121 of investment income, less ₹16 of underwriting loss and ₹5 of other items and catastrophe-reserve transfer. The underwriting turn is real but incomplete, and the investment line depends on the equity market and on how much of its gains the company chooses to realise.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital and returns', kicker: 'Capital allocation', title: 'Capital and returns: no new equity since 2017, solvency more than double the minimum, a dividend that has grown from nothing',
  blocks: [
    { p: `GIC Re has raised no equity since its 2017 IPO; the 1:1 bonus in 2018 took shares to ${n1(sh)} crore (face value ₹5) and the two Government offers for sale (2024 and 2026) changed the owners, not the share count. Solvency rose from ${K[0].solvency}x (FY21) to ${k26.solvency}x (FY26) and ${Q1.solvency}x in June 2026 against a 1.5x minimum: the company says the surplus is for the coming risk-based capital rules and Ind AS/IFRS, and for growth. The dividend went from nil (FY21) to ₹${n2(k26.dps)} (FY26), about ${n1(k26.dps * sh / k26.pat * 100)}% of profit.` },
    { exhibit: { type: 'table', title: 'Returns and capital, FY21-FY26', head: ['', ...FYS], rows: [
      ['ROE on net worth EXCLUDING unrealised gains (average; our calculation)', ...FYS.map(f => `${n1(roeEx(f))}%`)], ['ROE on book INCLUDING unrealised gains (average; the book we value)', ...FYS.map(f => `${n1(roeAdj(f))}%`)],
      ['Solvency ratio (minimum 1.5x)', ...K.map(k => `${n2(k.solvency)}x`)], ['Dividend per share (₹)', ...K.map(k => n2(k.dps))], ['Transfer to catastrophe reserve (₹ cr)', ...K.map(k => k.catReserveTransfer ? n0(k.catReserveTransfer) : '—')],
    ], source: `${SRC}; GAM Research. The two ROE rows differ because ₹${n0(fvJun)} cr of unrealised gains (June 2026) sit in the larger book but not in profit` } },
    { p: '**Why two ROEs.** The company reports ROE on net worth that excludes the fair value change account (FVCA): about 16-18% in FY24-FY26 on that basis. The street values GIC Re on book that includes the FVCA, and on that book the return is only 8-10%. Both are right; they answer different questions. The second one is what matters for a price-to-book multiple, and it is why GIC Re trades below book: its return on the book investors are paying for is below its cost of equity (about 12%).' },
    { callout: '**Verdict on capital allocation: adequate, not good.** No dilution and a rising dividend, but capital has piled up: solvency of 4.3x is almost three times the minimum and the return on all that capital is below its cost. The surplus is the Government\'s to deploy or distribute, and so far it has done neither.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: `The balance sheet: ₹${n0(INV.mar26.total)} cr of investments and cash, ₹${n0(fvJun)} cr of it unrealised gains not in reported net worth`,
  blocks: [
    { exhibit: { type: 'table', title: 'Net worth and investments (₹ crore)', head: ['Item', 'Mar-2025', 'Mar-2026', 'Jun-2026', 'What it is'], wide: [4], rows: [
      ['Net worth (company definition, excludes FVCA)', n0(BH.at(-3).nwExFvca), n0(BH.at(-2).nwExFvca), n0(BH.at(-1).nwExFvca), `₹${n1(exJun)} a share (June)`],
      ['Fair value change account (shareholders\' + policyholders\')', n0(BH.at(-3).fvcaSh + BH.at(-3).fvcaPh), n0(BH.at(-2).fvcaSh + BH.at(-2).fvcaPh), n0(fvJun), 'Unrealised gains on equities, mostly'],
      { hl: true, cells: ['**Book including FVCA (the street\'s adjusted book)**', `**${n0(BH.at(-3).nwExFvca + BH.at(-3).fvcaSh + BH.at(-3).fvcaPh)}**`, `**${n0(BH.at(-2).nwExFvca + BH.at(-2).fvcaSh + BH.at(-2).fvcaPh)}**`, `**${n0(BH.at(-1).adjusted)}**`, `**₹${n1(adjJun)} a share**`] },
      ['Investments and cash', n0(INV.mar25.total), n0(INV.mar26.total), `${n0(INV.jun26.marketValue)} (market value)`, `June: book value ₹${n0(INV.jun26.bookValue)} cr`],
      ['Catastrophe reserve (within net worth)', '—', n0(BH.at(-2).catReserve), '—', 'Built from profit each year; CAG disputes the deferred tax on it'],
    ], source: 'AR FY26 balance sheet p.158 and notes p.163; Q1FY27 deck p.16 and p.20 (corrigendum of 19-Aug-2026)' } },
    { p: `At ₹${n1(price)} the shares trade at ${n2(pbJun)}x June book including unrealised gains (₹${n1(adjJun)}) and ${n2(pbExJun)}x book excluding them (₹${n1(exJun)}). The portfolio is conservative on credit: ${INV.jun26.fixedIncomePctBV}% fixed income at book value (${INV.jun26.debtSovereignAAA}% of debt sovereign or AAA), ${INV.jun26.equityPctBV}% equity, ${INV.jun26.moneyMarketPctBV}% money market. The risk is equity prices: the FVCA fell from ₹${n0(BH.at(-3).fvcaSh + BH.at(-3).fvcaPh)} cr (Mar-25) to ₹${n0(BH.at(-2).fvcaSh + BH.at(-2).fvcaPh)} cr (Mar-26) as the company booked gains and markets fell, and rose again to ₹${n0(fvJun)} cr in June.` },
    { callout: '**Liabilities are long and uncertain.** A reinsurer\'s main liability is outstanding claims, some of which take years to settle and are reserved on estimates. GIC Re\'s FY21-FY23 underwriting losses (combined ratio 109-112%) came largely from the foreign book (international combined ratio 138% in FY23, per the company), since repriced and cut back. We could not test reserve adequacy from public data; it is the largest unknown in the balance sheet.' },
  ],
};

module.exports = { financials, capital, balance, RD };
Object.assign(module.exports, require('./GICRE.statements'));

if (require.main === module) {
  const B = require('./GICRE.research'), { ownershipBase, statements } = module.exports;
  const report = { symbol: 'GICRE', listing: 'NSE: GICRE · BSE: 540755', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Financials & Insurance', cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements }), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${B.rating}`);
}

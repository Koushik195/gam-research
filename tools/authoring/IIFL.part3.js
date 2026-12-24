// IIFL Finance report, part 3: franchise and product mix, spread and NIM, asset quality, funding and liquidity.
const X = require('./IIFL.ctx');
const { C, SG, n0, n1, n2, pc, Q1, F26, CG } = { ...X, CG: X.C.callGuidance };
const QL = SG.quarterly.at(-1), Q0 = SG.quarterly[0], YL = SG.yields.at(-1), GL = SG.gnpa.at(-1);
const mixPct = (q, k) => q[k] / q.total * 100;
const PK = SG.products.filter(p => p.key !== 'other');

const franchise = {
  id: 'franchise', nav: 'Franchise & product mix', kicker: 'Franchise', title: `From a diversified lender to a gold lender with three side books: gold went from ${Math.round(mixPct(Q0, 'gold'))}% to ${Math.round(mixPct(QL, 'gold'))}% of AUM in five quarters`,
  blocks: [
    { p: `In Mar-2025, after a year under the RBI order, gold loans were ${Math.round(mixPct(Q0, 'gold'))}% of IIFL's AUM and home loans ${Math.round(mixPct(Q0, 'home'))}%. By Jun-2026 gold was ${Math.round(mixPct(QL, 'gold'))}% and home loans ${Math.round(mixPct(QL, 'home'))}%. Everything outside gold barely grew: home loans +${n1((QL.home / Q0.home - 1) * 100)}%, MSME +${n1((QL.msme / Q0.msme - 1) * 100)}%, microfinance ${pc((QL.mfi / Q0.mfi - 1) * 100)}, and the discontinued unsecured books fell by half. The company is, for now, a gold lender with a housing finance subsidiary attached.` },
    { exhibit: { type: 'table', title: 'AUM by product, ₹ crore (quarter-end, incl. off-book)', head: ['Product', ...SG.quarterly.map(q => q.q), 'Share Jun-26', 'Growth, 5 quarters'], rows: [
      ...SG.products.map(p => [p.name, ...SG.quarterly.map(q => n0(q[p.key])), `${n1(mixPct(QL, p.key))}%`, pc((QL[p.key] / Q0[p.key] - 1) * 100)]),
      { hl: true, cells: ['**Total**', ...SG.quarterly.map(q => `**${n0(q.total)}**`), '100%', pc((QL.total / Q0.total - 1) * 100)] },
    ], source: 'Q4FY26 presentation p18; Q1FY27 presentation p9 (MSME restated to exclude unsecured business loans)' } },
    { p: `The branch network is the franchise: ${n0(Q1.branches)} branches in Jun-2026 (${n0(F26.branches)} in Mar-2026), most of them in small towns where one branch can sell gold, MSME and (through the housing arm) home loans. No new branches were opened in FY26; management plans ~500 in FY27, and the standalone opened 113 in Q1 alone. That is why opex is ~3.4% of AUM, high for a lender of this size; management calls 3.3-3.4% of AUM "the range to look at" while the new branches ramp up (Q1FY27 call).` },
    { callout: '**So what:** the mix shift helps returns (gold yields 18.6% with a 0.6% gross NPA and needs little capital in a co-lending structure), but it also concentrates IIFL on the one product where it was punished by the regulator, and where competition from banks and new NBFCs is now most intense. The housing and MSME books are the diversification; they need to start growing again for the "diversified lender" story to hold.' },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: `Spread: ${n2(YL.total)}% on loans, ${n2(YL.cob)}% on borrowing; on total AUM the margin is ~4.6%`,
  blocks: [
    { p: `IIFL reports a portfolio yield of ${n2(YL.total)}% for Q1FY27 (on-book loans) and a cost of borrowing of ${n2(YL.cob)}% (Q1FY26: ${n2(SG.yields[1].total)}% and ${n2(SG.yields[1].cob)}%). The spread widened ~90bp in a year as the mix moved to gold (${n2(YL.gold)}%) and the average cost of borrowing fell. Microfinance yields ${n2(YL.mfi)}%, MSME ${n2(YL.msme)}%, home loans ${n2(YL.home)}%. On our basis (total AUM including off-book loans, which earn IIFL only a fee or a share of the interest) the margin is lower: net interest income was {{fin.nim.${X.fi('FY26')}|pct}} of average AUM in FY26, and off-book income adds another ~3%.` },
    { pair: [
      { type: 'line', title: 'Yield by product: gold up, housing drifting down', unit: 'Portfolio yield (%), on-book loans', x: SG.yields.map(q => q.q), series: [{ name: 'Gold', values: SG.yields.map(q => q.gold), fmt: 'n2' }, { name: 'Home', values: SG.yields.map(q => q.home), fmt: 'n2' }, { name: 'Total', values: SG.yields.map(q => q.total), fmt: 'n2' }], labels: 'last', min: 8, max: 20, source: 'Q4FY26 presentation p19; Q1FY27 presentation p10' },
      { type: 'line', title: 'Our forecast: NIM on AUM edges down as off-book grows', unit: 'NII ÷ average total AUM; cost of funds on Screener borrowings (%)', x: 'fin.labels', from: 'FY25', to: 'FY29E', series: [{ name: 'NIM on AUM', ref: 'fin.nim', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }], labels: 'all', min: 0, max: 12, source: 'Company, Screener.in; GAM estimates' },
    ] },
    { p: `We hold the yield on total AUM at {{as.yieldOnAum.0|n1}}% in FY27E (Q1 annualised ~10.8%) and take it to {{as.yieldOnAum.2|n1}}% by FY29E. The gold-loan market is getting crowded: on the Q1 call management said gold margins were stable but new players were cutting rates and raising LTVs; IIFL's own gold LTV rose from 63% to 70% in the quarter. Each 10bp of yield on AUM is ~₹${n0(X.F.avgAum[1] * 0.001)} cr of pre-tax profit in FY28E, ~${n1(X.cc10)}% of attributable profit.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: `Asset quality: gross NPA ${n2(GL.total)}%, down from ${n2(SG.gnpa[1].total)}% a year ago; the tail is in the run-off books and microfinance`,
  blocks: [
    { exhibit: { type: 'table', title: 'Gross NPA by product (%)', head: ['Product', ...SG.gnpa.map(q => q.q)], rows: [
      ...[['gold', 'Gold'], ['home', 'Home loans'], ['msme', 'MSME'], ['mfi', 'Microfinance'], ['disc', 'Discontinued (unsecured)']].map(([k, nm]) => [nm, ...SG.gnpa.map(q => (q[k] == null ? '–' : n2(q[k])))]),
      { hl: true, cells: ['**Total**', ...SG.gnpa.map(q => `**${n2(q.total)}**`)] },
    ], source: 'Q4FY26 presentation p20; Q1FY27 presentation p11 (MSME restated from Q1FY26). – = not split out' } },
    { p: `Group gross NPA was ${n2(GL.total)}% and net NPA ${n2(Q1.nnpa)}% in Jun-2026, with Stage 3 provision cover of ${n1(Q1.pcrStage3)}% (total provisions ~94% of gross NPAs, per the call). Credit cost was ~1.6% of the average on-book loan book in Q1 and is guided at 1.5-1.7% for FY27, higher than the 1.0-1.2% targeted for FY28-29, because of two small books under stress at the housing arm: micro-LAP (₹440 cr) and BLC (₹260 cr). Microfinance gross NPA has fallen from 4.9% to 3.4% as the industry heals (Samasta's FY26 profit was ₹21 cr; ₹61 cr in Q1FY27 alone).` },
    { callout: `**Our view:** we use credit cost of {{F.creditCost.0|pct}} / {{F.creditCost.1|pct}} / {{F.creditCost.2|pct}} of average total AUM for FY27-29E. Because ~35% of AUM is off-book, that is ~1.7% / ~1.6% / ~1.5% of on-book loans: the top of the FY27 guide and above the FY28-29 target. Gold is the cleanest book (gross NPA ${n2(GL.gold)}%), but its NPA rose in Q1 (from ${n2(SG.gnpa.at(-2).gold)}%) while the book LTV rose from 63% to 70%; the RBI's 2025 gold-lending directions cap LTV at 75-85% depending on loan size, so a 70% book average leaves little room on larger loans. Every 10bp of credit cost on AUM is ~${n1(X.cc10)}% of FY28E profit.` },
  ],
};

const funding = {
  id: 'funding', nav: 'Funding & liquidity', kicker: 'Funding', title: 'Funding: Ba3 abroad, ~9% at home, and a third of the book funded by banks\' balance sheets',
  blocks: [
    { bullets: [
      `**Cost.** Average cost of borrowing ${n2(YL.cob)}% in Q1FY27 (9.13% on the call's definition), down from ${n2(SG.yields[1].cob)}% a year earlier. The US$500 mn social bond of Jun-2026 (144A/Reg S, ~3.76x oversubscribed) is fully hedged.`,
      `**Ratings.** Moody's Ba3 (stable), one notch above Fitch and S&P; management hopes for a Fitch upgrade.`,
      `**Liquidity.** ₹${n0(Q1.liquidity)} cr of cash and undrawn lines at Jun-2026; ₹17,183 cr of fresh borrowing raised in Q1 plus ₹5,283 cr through direct assignment.`,
      `**Off-book funding.** ₹${n0(Q1.offBook)} cr (35% of AUM) sits on banks' books: ₹${n0(Q1.offBookDa)} cr assigned and ₹${n0(Q1.offBookColending)} cr co-lent with ${Q1.colendingPartners} partners. It saves capital but depends on banks' appetite and the RBI's co-lending rules.`,
      `**Leverage.** Net gearing 4.0x at Jun-2026 (3.8x Mar-26); borrowings ₹${n0(Q1.borrowings)} cr against equity of ₹${n0(Q1.equity)} cr.`,
    ] },
    { callout: '**So what:** IIFL raised ₹17,183 cr of debt in one quarter and placed a US$500 mn bond, so debt funding is not the binding constraint. The constraint is equity at the parent (next chapters). Cost of funds is held at {{as.costOfFunds.0|n1}}-{{as.costOfFunds.2|n2}}% on Screener borrowings in our model.' },
  ],
};

module.exports = { franchise, spread, quality, funding };

// Cholamandalam Financial Holdings report, part B-3: holdcos as an "industry", tailwind test, one chapter per block of value.
const X = require('./CHOLAHLDNG.ctx');
const { C, D, n0, n1, price, sh, ps, pCifc, pCms, ltv, tpAt, now, derived, X0, chg, up, CIFC_TP, CS } = X;
const CI = C.cifcl, CM = C.cms;
const per10 = pCifc.value * 0.1 * (1 - derived.base / 100) / sh;
const IM = D.street.insurerMultiples.rows;

const industry = {
  id: 'industry', nav: 'Holding companies', kicker: 'Industry', title: 'Holding companies: why Indian holdcos trade below their assets',
  blocks: [
    { p: 'A holding company owns shares in other companies. Its shareholders cannot sell those shares or force a payout, so the market prices it below what it owns. The usual reasons: no control for minorities, only a slice of the dividends passed on, tax if the shares are ever sold, and the risk that cash is used for the group rather than returned. Promoter families use holdcos to keep control of the operating companies; the minority shareholder pays for that through the discount.' },
    { p: 'The discount is not fixed. In 2024-25 holding companies re-rated across the Indian market (SEBI set up a special call auction for investment companies trading far below book value in June 2024). CFHL\'s discount narrowed from 52% (June 2024) to 38% (June 2025), then widened again to 60% by September 2026, as CIFCL went sideways and the insurer had a weak year.' },
    { exhibit: { type: 'table', title: 'Holding companies in our library (rule: own median discount since Apr-2021)', head: ['Holdco', 'Median discount', 'Discount on 30-Sep-2026', 'Our view'], rows: [
      ['**Cholamandalam Financial Holdings**', `**${derived.base}%**`, `**${n1(now.disc)}%**`, '**This report**'], ...D.peers.holdcos.map(p => [p.sym, `${p.median}%`, `${n1(p.discountAsOf)}%`, p.note]),
    ], source: 'Our published BAJAJHLDNG and TATAINVEST reports; GAM Research' } },
    { callout: '**What this means here:** CFHL is a clean holdco (no debt, no loans to the family) but a passive one: it passes on about a third of a small standalone profit and nothing of the value it holds. Its discount is wider than Bajaj Holdings\' for that reason. Nothing at CFHL is set to close it.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do CIFCL\'s tailwinds reach CFHL\'s shareholders? Through CIFCL\'s share price, not through cash',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Channel', 'Does it reach CFHL?', 'Evidence'], wide: [2], rows: [
      ['CIFCL share price', '**Yes, fully**', `Each 10% move moves our target by about ₹${n0(per10)} a share`],
      ['CIFCL\'s profit growth (AUM +21% in FY26)', 'Only via the price', 'Consolidated EPS +12% in FY26 and +39% in Q1FY27, but CIFCL keeps most of its profit to fund growth'],
      ['CIFCL\'s dividends', 'Yes, but small', `₹${n0(C.fy26.standalone.dividend)} cr in FY26, about 0.1% of the stake\'s market value`],
      ['General-insurance growth', 'Weakly', `Chola MS premium +${n1((CM.fy26.gwp / CM.fy25.gwp - 1) * 100)}% in FY26, profit down; no dividend to CFHL`],
    ], source: 'GAM Research; FY26 annual report; Q1FY27 presentation; our published CHOLAFIN report' } },
    { callout: '**Verdict:** the vehicle-finance and small-business lending tailwinds reach CFHL through CIFCL\'s share price. Nothing in them narrows the discount, which is what decides our rating.' },
  ],
};

const stakes = {
  id: 'stakes', nav: 'The CIFCL stake', kicker: 'Holding 1', title: `The CIFCL stake: ${Math.round(pCifc.value / ltv * 100)}% of the value, and we rate CIFCL BUY`,
  blocks: [
    { p: `CFHL owns 37,28,85,889 CIFCL shares (43.74%), worth ₹${n0(pCifc.value)} cr at the 30-Sep-2026 close of ₹${n0(X0.CHOLAFIN)}: ₹${n0(ps(pCifc.value))} for each CFHL share. CIFCL\'s loans under management grew 21% to ₹${n0(CI.aumMar26)} cr in FY26 and reached ₹${n0(CI.aumJun26)} cr in June 2026; profit was ₹${n0(CI.patFY26)} cr in FY26 and ₹${n0(CI.patQ1FY27)} cr in Q1FY27 (+46%). Our published CIFCL report rates it **BUY with a target of ₹${n0(CIFC_TP)}** (3.2x Sep-28E book): a diversified compounder trading below its own history, with vehicle-loan asset quality the main watch-point.` },
    { exhibit: { type: 'table', title: `CFHL value at different CIFCL prices (discount ${derived.base}%)`, head: ['Case', 'CIFCL (₹)', 'CFHL value (₹)', 'vs price'], rows: [
      ['30-Sep-2026 close', n0(X0.CHOLAFIN), n0(tpAt()), chg(up(tpAt()))],
      [`CIFCL at our ₹${n0(CIFC_TP)} target`, n0(CIFC_TP), n0(tpAt({ c: CIFC_TP })), chg(up(tpAt({ c: CIFC_TP })))],
      ['CIFCL 10% higher', n0(X0.CHOLAFIN * 1.1), n0(tpAt({ c: X0.CHOLAFIN * 1.1 })), chg(up(tpAt({ c: X0.CHOLAFIN * 1.1 })))],
      ['CIFCL 10% lower', n0(X0.CHOLAFIN * 0.9), n0(tpAt({ c: X0.CHOLAFIN * 0.9 })), chg(up(tpAt({ c: X0.CHOLAFIN * 0.9 })))],
    ], source: 'GAM Research; other holdings at base values' } },
    { callout: `**Our house rule values listed stakes at market, not at our own target.** If CIFCL reaches our ₹${n0(CIFC_TP)} target, CFHL is worth ₹${n0(tpAt({ c: CIFC_TP }))} at the same discount: a BUY. That is the honest bull case: CFHL is a cheaper, slower way to own our CIFCL view.` },
  ],
};

const others = {
  id: 'insurer', nav: 'Chola MS and the rest', kicker: 'Holding 2', title: `Chola MS General Insurance: ₹${n0(pCms.value)} cr for 60%, a weak year and no market price`,
  blocks: [
    { exhibit: { type: 'table', title: 'Chola MS General Insurance (₹ crore, IGAAP as filed with the regulator)', head: ['', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27'], rows: [
      ['Gross written premium', n0(CM.fy25.gwp), n0(CM.fy26.gwp), n0(CM.q1fy26.gwp), n0(CM.q1fy27.gwp)], ['Net earned premium', n0(CM.fy25.nep), n0(CM.fy26.nep), '1,521', n0(CM.q1fy27.nep)],
      ['Underwriting result', n0(CM.fy25.uw), n0(CM.fy26.uw), '−188', n0(CM.q1fy27.uw)], ['Investment income', n0(CM.fy25.invIncome), n0(CM.fy26.invIncome), '343', n0(CM.q1fy27.invIncome)],
      { hl: true, cells: ['**Profit after tax**', `**${CM.fy25.pat}**`, `**${CM.fy26.pat}**`, `**${CM.q1fy26.pat}**`, `**${CM.q1fy27.pat}**`] },
      ['Combined ratio (%)', n1(CM.fy25.cor), n1(CM.fy26.cor), n1(CM.q1fy26.cor), n1(CM.q1fy27.cor)], ['Return on net worth (%)', n1(CM.fy25.roe), n1(CM.fy26.roe), '3.5 (qtr)', '2.6 (qtr)'],
      ['Net worth', n0(CM.fy25.netWorth), n0(CM.fy26.netWorth), n0(CM.q1fy26.netWorth), n0(CM.q1fy27.netWorth)], ['Solvency ratio (x)', CM.fy25.solvency, CM.fy26.solvency, '2.171', CM.q1fy27.solvency],
    ], source: 'Q1FY27 investor presentation p50-51. Ind AS profit in CFHL\'s consolidation: FY25 ₹484 cr, FY26 ₹253 cr, Q1FY27 ₹128 cr' } },
    { p: `Chola MS is a mid-sized multi-line insurer (4.84% of motor premium in Q1FY27). Its combined ratio, claims and costs as a share of premium, rose from 110% to 115% in FY26 and 120% in Q1FY27: motor own-damage claims are up across the industry and a large fire loss hit the quarter. On the Q1FY27 call management said the current motor own-damage loss ratio (86%) is not acceptable and aimed for "the high-70s to start with"; no provision has yet been made for a pending Supreme Court ruling on motor third-party claims.` },
    { p: `**How we value it.** No broker values Chola MS and the last trade in its shares was in 2015. Brokers that value an unlisted general insurer inside a holdco use a multiple of profit: ${IM.map(r => `${r.broker} ${r.basis} for ${r.company} (${r.date.split('-').reverse().join('-')})`).join('; ')}. We apply Motilal Oswal\'s 25x to Chola MS\'s FY26 profit of ₹331 cr, because we do not forecast an insurer: ₹8,275 cr for 100%, 2.4x June 2026 net worth. 60% is ₹${n0(pCms.value)} cr, ₹${n0(ps(pCms.value))} a CFHL share. Bajaj General earns better margins than Chola MS, so 25x on a depressed year is not conservative and not aggressive; at 28x the target rises ₹${n0(tpAt({ cms: pCms.value * 28 / 25 }) - tpAt())}, at FY25 profit ₹${n0(tpAt({ cms: 0.6 * 25 * CM.fy25.pat }) - tpAt())}.` },
    { p: `**Chola MS Risk Services** (49.5%, ₹${n0(X.pRs.value)} cr at book) and **other net assets** (₹${n0(X.pNoa.value)} cr: bank deposits and small holdings, after the FY26 dividend) add little.` },
  ],
};
module.exports = { industry, tailwind, stakes, others };

// AWL report, part 5b: scenarios and DCF detail (appended to the valuation chapter), and risks & honest summary.
const X = require('./AWL.ctx2');
const { vsCmp } = require('./AWL.part5');
const { F, SC, AS, n0, n1, n2, price, mv, HB, MULT, PEM, ebSepBase, epsSep, val, r5, perTurn, SENS, SET_EV, divYield, rating, ruleText, buyBelow, sellAbove, Q1, keV, evFY26, evFY27, evFY28, evSep28, peFY27, peFY28, fwdNowVsMed, medTp, SEGF, SHARES, C, nd26, fy26, BUILD, netDebtSep28, withTp, sotpStreetK } = X;

const DV = X.M.forecast.dcf, dcfAt = (w, gT) => { const rows = DV.rows, last = rows.at(-1); const pv = rows.reduce((t, r, i) => t + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0); const tv = last.fcff * (1 + gT / 100) / ((w - gT) / 100) / Math.pow(1 + w / 100, rows.length); return (pv + tv + DV.netCash) / F.shares * Math.pow(1 + DV.ke / 100, 0.5); };
let impliedKe = keV; while (impliedKe > 6.5 && dcfAt(impliedKe, 5.5) < price) impliedKe -= 0.1;
const reaches = dcfAt(impliedKe, 5.5) >= price;
const bEb = k => SC[k].blend.methods.find(m => m.key === 'ev').metric;
const tax1 = 1 - AS.taxRate[1] / 100, eoHit = BUILD.eo[1].vol * 1000 / 10; // ₹ cr of FY28E EBITDA per ₹1,000 a tonne on edible oils

const valuationTail = [
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Edible oils +1pp growth and +0.3pp margin, food +3pp and +1pp, industry essentials +1pp and +0.5pp: Sep-28E EBITDA ₹${n0(bEb('bull'))} cr (EPS ₹${n1(SC.bull.eps[1])} in FY28E); ${MULT.bull}x (75th percentile × factor).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EBITDA of ₹${n0(ebSepBase)} cr less ₹${n0(netDebtSep28)} cr of net debt.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Edible oils −1.5pp growth and −0.45pp margin, food −4pp and −1.5pp, industry essentials −2pp and −0.7pp: Sep-28E EBITDA ₹${n0(bEb('bear'))} cr (EPS ₹${n1(SC.bear.eps[1])} in FY28E); ${MULT.bear}x (25th percentile × factor). At the base ${MULT.base}x the bear EBITDA would be worth ~₹${n0(r5((MULT.base * bEb('bear') + SC.bear.blend.methods.find(m => m.key === 'ev').value * SHARES - MULT.bear * bEb('bear')) / SHARES))}.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Less: net debt at Mar-27 (borrowings, leases and trade credits less cash, deposits, liquid funds, joint ventures at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'], ['Discount rate (rf 6.5% + 0.85 × 6%): blended cost of capital', '{{dcf.ke|pct}}'],
    ['Memo: duties paid under protest net of provision', `₹${n0(C.workingCapital.protestDeposits)} cr paid, ₹${n0(C.workingCapital.protestProvision)} cr provided: no value taken`],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
  { callout: `**Reading the DCF.** At ${n1(keV)}% AWL's cash flows are worth ~₹${n0(mv('dcf').value)} a share; ${reaches ? `the share price implies a discount rate of about ${n1(impliedKe)}% with 5.5% terminal growth` : 'even at 6.5% the DCF does not reach the share price'}. The arithmetic is plain: ~₹2,600 cr of EBITDA becomes ~₹1,500 cr after tax and depreciation, capex takes ₹700 cr and working capital ~₹300-600 cr in a normal year, leaving ~₹1,000 cr for ₹4,200 cr of net debt and ${n0(SHARES)} cr shares. The EV/EBITDA and P/E targets are higher because the market has historically paid ${n1(HB.med)}x forward EBITDA for this business, more than its cash conversion supports. Two things would close the gap: a higher unit margin (each ₹1,000 a tonne on edible oils is ~₹${n0(eoHit)} cr of EBITDA) or food earning a real return on its ₹2,841 cr of capital.` },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: India's low-cost edible-oil leader at ${n1(evFY28)}x forward EBITDA, de-rated more than the staples sector; the rule says ${rating}, the cash flows and the duty cut say size it modestly`,
  blocks: [
    { callout: `**What you are buying:** the largest branded edible-oil business in India (${n2(fy26.eoVol)} mt, 18% share, refineries at 60-65% utilisation), a ₹${n0(fy26.foodRev)} cr packaged-staples business growing ~15-20% a year, an oleochemicals and castor arm having its best year, and a new sole owner in Wilmar. EBITDA of ~₹2,500-2,900 cr and EPS of ₹${n1(F.eps[0])}-${n1(F.eps[2])} on our numbers. **What you are not buying:** pricing power, a stable unit margin (₹2,900-5,900 a tonne on oils in five years), a food business that earns its cost of capital, meaningful free cash flow, or a debt-free balance sheet once ₹${n0(nd26.tradeCredits)} cr of trade credits are counted.` },
    { callout: `**What you are paying:** ₹${price} is ${n1(evFY26)}x FY26 operational EBITDA, ${n1(evFY27)}x FY27E and ${n1(evFY28)}x FY28E (net debt including trade credits), and ${n1(peFY27)}x / ${n1(peFY28)}x FY27E / FY28E earnings. FY28E EV/EBITDA is ${Math.abs(Math.round(fwdNowVsMed))}% below the stock's ${n1(HB.med)}x forward median since April 2023, more than the FMCG set's ${X.pc1(SET_EV)} over the same window. On the street's enterprise-value basis, our EBITDA and the house multiple of ${MULT.base}x, the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating} under our rule, below all three street targets (₹${n0(Math.min(...withTp.map(s => s.tp)))}-${n0(Math.max(...withTp.map(s => s.tp)))}). The P/E cross-check gives ₹${n0(mv('pe').value)}; the DCF ₹${n0(mv('dcf').value)}. The honest reading: the stock is cheap against what the market used to pay, including while Adani was a promoter; whether that multiple returns under Wilmar, with a duty cut landing and food still at a 7% return, is the bet.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Edible-oil EBITDA holds above ₹4,500 a tonne through the duty cut', 'Low-medium', 'Q2-Q3FY27 segment EBITDA per tonne; hedge result; stock write-downs'],
      ['Food margin stays near 5-6% while revenue grows 18%+', 'Medium', 'Quarterly food EBITDA; food return on capital into double digits'],
      ['Working capital and net debt fall back from the June-2026 level', 'Medium', 'Half-year balance sheet; finance cost'],
      ['Wilmar-era governance: permanent CFO, prior approval of all related-party deals, a clearer payout policy', 'Medium', 'Exchange filings; AGM resolutions'],
      ['Staples sector re-rates towards its medians', 'Low-medium', 'Peer multiples'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Duty cut and falling prices bring stock and hedge losses, as in FY24', 'Medium', `Edible oils −₹1,000 a tonne ≈ ₹${n0(eoHit)} cr of FY28E EBITDA, ₹${n1(eoHit * tax1 / SHARES)} of EPS (~${Math.round(eoHit * tax1 / SHARES / F.eps[1] * 100)}%), ~₹${n0(MULT.base * eoHit / SHARES)} a share at ${MULT.base}x`],
      ['Food growth bought with margin: back to 1-3%', 'Medium', `−2pp ≈ ₹${n0(SEGF.food.revenue[1] * 0.02)} cr of FY28E EBITDA; bear case`],
      ['Weaker rupee and higher rates lift the cost of trade credits', 'Medium', `Exchange differences were ₹${n0(C.financeCostNote.fy26.fxOnBorrowings)} cr of FY26 finance cost; each ₹100 cr is ₹${n1(100 * tax1 / SHARES)} of EPS`],
      ['Related-party terms move against AWL (sourcing prices, royalties, services)', 'Low-medium', 'Not in our numbers; ₹14,500 cr of purchases from Wilmar a year'],
      ['The de-rating continues', 'Medium', `At the 25th-percentile multiple (${MULT.bear}x) and base EBITDA: ~₹${n0(val(MULT.bear))}; on the last-12-month window (${SENS.ltm}x): ~₹${n0(val(SENS.ltm))}`],
      ['Castor and oleochemical spreads normalise', 'Medium', 'Industry essentials back to ~₹3,000 a tonne: ~₹60-80 cr of EBITDA'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rule gives BUY below ~₹${n0(buyBelow)}** (where upside to our target is 15%), HOLD up to ~₹${n0(sellAbove)} and SELL above, on today's numbers.`,
      `**Biggest swing factor: the multiple, then the oil margin.** Each 1x of EV/EBITDA is ~₹${n0(perTurn)} a share; with a window starting a year later (${SENS.apr24}x) the value is ~₹${n0(val(SENS.apr24))}, on the post-exit window since December 2025 (${SENS.exit}x) ~₹${n0(val(SENS.exit))}, with the rally months left in (${SENS.jul22}x) ~₹${n0(val(SENS.jul22))}.`,
      `**Position:** smaller than a normal BUY. The upside rests on a multiple that the DCF (₹${n0(mv('dcf').value)}) does not support and on a unit margin about to be tested by the duty cut. We would add if Q2-Q3FY27 show edible oils holding ₹4,000+ a tonne and food above 5%; we would reduce if the duty cut produces an FY24-style quarter or net debt keeps rising.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Edible-oil EBITDA per tonne', v: `₹${n0(Q1.eoEbitdaPerT)}`, d: `Q1FY27; ₹${n0(fy26.eoEbitdaPerT)} in FY26; guidance ₹4,000-4,500` },
      { k: 'Food & FMCG margin', v: `${Q1.foodMarginPct}%`, d: `Q1FY27; ${n1(fy26.foodMarginPct)}% in FY26; return on capital 7%` },
      { k: 'Net debt incl. trade credits', v: `₹${n0(nd26.netDebt)} cr`, d: `Mar-26; trade credits ₹${n0(nd26.tradeCredits)} cr` },
      { k: 'Forward EV/EBITDA (FY28E)', v: `${n1(evFY28)}x`, d: `median ${n1(HB.med)}x since Apr-2023` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { valuationTail, risks };

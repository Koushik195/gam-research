// CCL Products report, part 5b: scenarios, DCF detail and peers (appended to the valuation chapter), and risks & honest summary.
const X = require('./CCL.ctx2');
const { vsCmp } = require('./CCL.part5');
const { F, SC, AS, A, b, n0, n1, n2, price, mv, HB, MULT, EVM, epsSep, val, perTurn, SENS, SET_PE, divYield, rating, ruleText, buyBelow, sellAbove, keV, peFY26, peFY27, peFY28, peSep28, evFY28, fwdNowVsMed, medTp, SEGF, SHARES, C, P, shortName, HW, WIN, streetAt, fx26 } = X;

const DV = X.M.forecast.dcf, dcfAt = (w, gT) => { const rows = DV.rows, last = rows.at(-1); const pv = rows.reduce((t, r, i) => t + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0); const tv = last.fcff * (1 + gT / 100) / ((w - gT) / 100) / Math.pow(1 + w / 100, rows.length); return (pv + tv + DV.netCash) / F.shares * Math.pow(1 + DV.ke / 100, 0.5); };
let impliedKe = keV; while (impliedKe > 7 && dcfAt(impliedKe, 5.5) < price) impliedKe -= 0.1;
const reaches = dcfAt(impliedKe, 5.5) >= price;
const tax1 = 1 - AS.taxRate[1] / 100, b2bHit = SEGF.b2b.revenue[1] * 0.015, epsHit = b2bHit * tax1 / SHARES; // −1.5pp of B2B margin, FY28E
const PT = ['CCL', 'TATACONSUM', 'NESTLEIND', 'HINDUNILVR', 'BRITANNIA', 'MARICO', 'LTFOODS', 'AWL'];

const valuationTail = [
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} B2B +3pp growth and +0.7pp margin, B2C +5pp and +1pp: FY28E EPS ₹${n1(SC.bull.eps[1])}; ${MULT.bull}x (75th percentile × factor).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n2(epsSep)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} B2B −5pp growth and −1.5pp margin, B2C −10pp and −2pp: FY28E EPS ₹${n1(SC.bear.eps[1])}; ${MULT.bear}x (25th percentile × factor). At the base ${MULT.base}x the bear EPS would be worth ~₹${n0(Math.round(MULT.base * (SC.bear.eps[1] + SC.bear.eps[2]) / 2 / 10) * 10)}.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-39E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Less: net debt at Mar-27 (borrowings incl. leases less cash and investments)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'], ['Discount rate (rf 6.5% + 0.93 × 6%): blended cost of capital', '{{dcf.ke|pct}}'],
    ['Memo: working capital', '~32% of revenue throughout: every ₹100 of growth ties up ~₹32 of coffee stock and receivables'],
    ['Memo: capacity', 'Capex fades to 3% of revenue: a brownfield block every few years at ~₹4 lakh per tonne'],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
  { callout: `**Reading the DCF.** At ${n1(keV)}% CCL's cash flows are worth ~₹${n0(mv('dcf').value)} a share; ${reaches ? `the share price implies a discount rate of about ${n1(impliedKe)}% with 5.5% terminal growth` : 'even at 7% the DCF does not reach the share price'}. The arithmetic: ~₹1,000-1,100 cr of EBITDA in FY28-29E becomes ~₹800 cr after tax, but ~₹200 cr a year goes into working capital at 11-14% growth and capacity has to be added every few years, so free cash flow is ~₹450-550 cr a year, a ~3.5-4% yield on today's market value.` },
  { exhibit: { type: 'table', title: `Peers at the ${X.ASOF_TXT} close (trailing multiples; last full year)`, head: ['Company', 'Price (₹)', 'Market value (₹ cr)', 'P/E (x)', 'EV/EBITDA (x)', 'Revenue (₹ cr)', 'EBITDA margin', 'ROE'], rows: PT.map(s => { const p = P[s]; const r = [s === 'CCL' ? '**CCL Products**' : shortName(s), n0(p.price), n0(p.mcapCr), n1(p.pe), n1(p.evEbitda), `${n0(p.revenue)} (${p.fy})`, `${n1(p.ebitdaMargin)}%`, `${n1(p.roe)}%`]; return s === 'CCL' ? { hl: true, cells: r } : r; }), source: 'Screener.in via asof-peers.js at the NSE close; no listed instant-coffee peer with a usable history (Nestlé India and HUL own Nescafé and Bru; Tata Consumer\'s coffee is inside a branded portfolio)' } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good contract manufacturer priced at ${n1(peFY28)}x FY28E, close to its own five-year multiple while India's staples leaders sit ~28% below theirs; the rule says ${rating}`,
  blocks: [
    { callout: `**What you are buying:** one of the world's largest private-label instant-coffee makers (77,000 t in India and a tax-exempt Vietnam), ~10-11% of the contract market, 110+ countries and no customer above a few percent; a #3 Indian coffee brand growing 25%+; a balance sheet that has just been deleveraged. EBITDA of ₹{{F.ebitda.0|num}}-{{F.ebitda.2|num}} cr and EPS of ₹{{F.eps.0|n1}}-{{F.eps.2|n1}} over FY27-29E, ~16-22% returns on capital, a family that owns 46%.` },
    { callout: `**What you are paying:** ₹${price} is ${n1(peFY26)}x FY26 EPS, ${n1(peFY27)}x FY27E and ${n1(peFY28)}x FY28E, and ${n1(evFY28)}x FY28E EBITDA. That is ${Math.abs(Math.round(fwdNowVsMed))}% ${fwdNowVsMed < 0 ? 'below' : 'above'} CCL's ${n1(HB.med)}x five-year forward median, while the FMCG set trades ${Math.abs(SET_PE)}% below its own. The street pays CCL's own history (23-25x); the house rule asks it to share the consumer-staples de-rating, which gives {{dcf.tp|inr}}. The dividend yield is ${n1(divYield)}%.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Volume keeps running at ~20% and EBITDA per kilo holds ~₹140 without FX help', 'Medium', 'Quarterly EBITDA growth vs volume; the FX line in the half-year accounts'],
      ['A capacity plan that keeps growth going past FY28 at sensible cost', 'Medium', 'Board approvals; brownfield vs tie-up; capex per tonne'],
      ['Continental reaches scale with a rising margin', 'Low-medium', 'Branded revenue vs the ₹550-600 cr guide; margin above 6%'],
      ['The FMCG de-rating reverses (the factor works both ways)', 'Open', 'The set\'s P/E vs its five-year median; at no factor the value is ~₹' + n0(val(SENS.noFactor))],
      ['Better disclosure (volumes, capacity by format)', 'Low', 'Investor presentation; annual report'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['FX gains fade and lower-margin contracts return', 'Medium', `−1.5pp of B2B margin ≈ ₹${n0(b2bHit)} cr of FY28E EBITDA, ₹${n1(epsHit)} of EPS (~${Math.round(epsHit / F.eps[1] * 100)}%), ~₹${n0(MULT.base * epsHit)} a share at ${MULT.base}x; FY26 FX gain was ₹${n0(fx26)} cr`],
      ['Coffee prices spike again (El Niño, Brazil)', 'Medium', 'Revenue up, but working capital and debt up too (FY24: operating cash flow ₹55 cr); clients delay orders'],
      ['Capacity runs short before a new block is ready', 'Medium', 'Volume growth capped at ~85-90% utilisation around FY29; or a larger capex bill'],
      ['Vietnam tax incentive changes or more dividends are repatriated', 'Low-medium', 'Each 5pp of group tax ≈ ₹3 of FY28E EPS'],
      ['Tariffs or freight (US Section 301, West Asia)', 'Low-medium', '~30% of exports on CIF terms; US share undisclosed; Vietnam is a hedge'],
      ['Customer loss or price competition from new Indian and Vietnamese capacity', 'Low-medium', 'Bear case: EPS ₹{{scen.bear.eps.1|n1}} in FY28E, {{scen.bear.tp|inr}}'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rule gives BUY below ~₹${n0(buyBelow)}** (15% upside to our target), HOLD up to ~₹${n0(sellAbove)} and SELL above, on today's numbers.`,
      `**Biggest swing factor: the sector factor.** CCL's own ${n1(HB.med)}x median with no factor gives ~₹${n0(val(SENS.noFactor))} (a BUY); its own −${Math.abs(Math.round(fwdNowVsMed))}% move instead of the set's gives ~₹${n0(val(SENS.own))}; the brokers' 23-25x on our EPS gives ₹${n0(streetAt.axis)}-${n0(streetAt.idbi)}. Each 1x is ~₹${n0(perTurn)} a share.`,
      '**Second swing factor: what a kilo earns.** ~₹140 includes ~₹15 of FY26 FX gains; flat EBITDA per kilo is the base, the bear case assumes most of the FX help goes.',
      `**Position:** the rule says ${rating} and we publish it, with the flag that it rests on applying the consumer-staples de-rating to a B2B manufacturer whose own multiple has de-rated far less. Holders who reject that should look at ~₹${n0(val(SENS.own))}-${n0(val(SENS.noFactor))} (own move or no factor) against ₹${price}: a HOLD-to-BUY range, not a screaming buy.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'EBITDA per kilo', v: '~₹140', d: 'FY26 and Q1FY27; ~₹125-130 a year earlier' },
      { k: 'Capacity / utilisation', v: '77,000 t', d: '~60-70% used; ~85-90% by FY29E on our volumes' },
      { k: 'Net debt', v: '₹963 cr', d: 'Jun-26, from ₹1,716 cr at Mar-25' },
      { k: 'Forward P/E (FY28E)', v: `${n1(peFY28)}x`, d: `five-year median ${n1(HB.med)}x; FMCG set −28% vs medians` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { valuationTail, risks };

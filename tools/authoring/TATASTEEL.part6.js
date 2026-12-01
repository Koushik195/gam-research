// Tata Steel report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./TATASTEEL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, OWN, MULT, NLMULT, rating, buyBelow, sellAbove, medTp, indSep, fwdEvNow, fwdEvCons, fwdPe, bld, shares, euF } = X;
const perK = v => n1(v * MULT.base / shares); // ₹ a share per ₹v cr of EBITDA at the India multiple

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a strong Indian steelmaker with a European problem, fairly priced; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** ~27 MTPA in India earning ₹15,000+ a tonne on captive ore with a strong brand and auto franchise; a Dutch plant earning little while its regulator pushes to close its coke ovens; a UK rolling mill heading for breakeven; ₹84,000 cr of net debt; EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} in FY27-29E on our numbers.` },
    { callout: `**What you are paying:** ₹${n1(price)} is ${n1(fwdPe)}x FY28E EPS, ${n1(fwdEvNow)}x FY28E India-equivalent EBITDA (own forward median ${n1(OWN.med)}x) and ${n1(fwdEvCons)}x consolidated EBITDA. Our ${MULT.base}x India and ${NLMULT.base}x Netherlands on Sep-28E EBITDA give {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. The street (median ₹${n0(medTp)}) is more bullish mainly on earnings: its FY28E EBITDA is ~₹43,800-52,500 cr vs our ₹${n0(F.ebitda[1])} cr.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule); above ~₹${n0(sellAbove)} SELL`, 'Medium', `A ~${Math.round((1 - buyBelow / price) * 100)}% fall would make it a BUY on today's numbers`],
      ['India EBITDA per tonne holds ~₹17,000 into FY28 (safeguard extended, anti-dumping duty on HR imports)', 'Medium', `Each ₹1,000/t ≈ ₹${n0(bld[1].vol * 100)} cr of FY28E EBITDA (₹${perK(bld[1].vol * 100)} a share)`],
      ['A binding Dutch deal: an orderly coke-plant timeline plus state funding for DRI-EAF', 'Low-Medium', 'Would justify a higher Netherlands multiple; removes the going-concern note'],
      ['UK breakeven in H2FY27 and a firm grid date for the EAF', 'Medium', 'UK losses −₹341 cr in Q1FY27'],
      ['Faster India growth: NINL on time, Maharashtra greenfield decided', 'Medium', 'Volume beyond our 25.6 Mt in FY29E'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Dutch regulator forces an early coke-plant closure before an agreed plan', 'Medium', 'Bought-in coke raises costs; possible impairment and closure provisions; Netherlands value to nil (−₹' + n0(X.nlSep * NLMULT.base / shares) + ' a share)'],
      ['Indian spreads fall back as the safeguard duty steps down and capacity arrives', 'Medium-High', 'Our bear case (India −4 points of margin) gives {{scen.bear.tp|inr}}'],
      ['Coking coal and energy spike again (West Asia)', 'Medium', '~₹1,200 cr of unplanned cost in Q1FY27 alone'],
      ['Europe needs more money: Dutch decarbonisation (several € billion, partly state funded), UK EAF overrun', 'Medium', 'Net debt stops falling; leverage toward the 2.5-3.0x ceiling'],
      ['Mining lease expiries in 2030 raise ore costs', 'Medium (later)', 'Accelerated depreciation already ~₹1,200 cr a year; renewal terms set future costs'],
      ['UK breakeven slips again', 'Medium', `Each ₹500 cr of UK loss a year ≈ ₹${n1(500 / shares)} a share of earnings drag; not capitalised in our value`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** on today's numbers; above ~₹${n0(sellAbove)} the rule would say SELL.`,
      `**This is an India-margin call with a European option.** India at ${MULT.base}x is worth ~₹${n0(indSep * MULT.base / shares)} a share before net debt, against our ₹${n0(X.V.tp)} target; each 0.5x on the India multiple is ~₹${n0(0.5 * indSep / shares)} a share. Europe adds ₹${n0(X.nlSep * NLMULT.base / shares)} a share in our base case and could be worth less than nil if the Dutch closure turns disorderly.`,
      '**What would change our mind:** a binding Dutch agreement with a funded transition (upside), or evidence that India keeps ₹17,000 a tonne after the safeguard steps down; a fall below our buy level.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'India EBITDA per tonne', v: '₹19,162', d: 'Q1FY27; FY26 ₹15,213' },
      { k: 'Europe EBITDA', v: `₹${n0(euF[0])} cr`, d: 'FY27E; −₹7,612 cr in FY24' },
      { k: 'Net debt', v: '₹84,173 cr', d: 'Jun-2026; 2.3x EBITDA' },
      { k: 'EV ÷ FY28E EBITDA', v: `${n1(fwdEvCons)}x`, d: `India-equivalent ${n1(fwdEvNow)}x; own median ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['MTPA / Mt', 'Million tonnes per year (capacity) / million tonnes.'],
      ['HRC', 'Hot-rolled coil, the benchmark flat-steel product.'],
      ['EAF / DRI', 'Electric arc furnace (melts scrap or DRI with electricity) / direct reduced iron (iron ore reduced with gas instead of coke).'],
      ['Coke and gas plants', 'Coke ovens turn coking coal into coke for blast furnaces; their gas powers the plant. IJmuiden\'s are 40-50 years old.'],
      ['DSP', 'Direct Sheet Plant at IJmuiden: casts and rolls thin slab directly into coil (~1.4 MTPA).'],
      ['NINL', 'Neelachal Ispat Nigam Ltd, the Odisha plant bought in 2022; to be merged into Tata Steel and expanded to 6.2 MTPA.'],
      ['TSN / TSUK', 'Tata Steel Netherlands (IJmuiden) / Tata Steel UK (Port Talbot).'],
      ['EBITDA per tonne', 'Operating profit before depreciation divided by tonnes delivered.'],
      ['Safeguard duty', 'A temporary import duty against a surge in imports: on flat steel in India 11.5% to Apr-2027 and 11% to Apr-2028.'],
      ['CBAM', 'EU Carbon Border Adjustment Mechanism: a carbon charge on imports into the EU from 2026.'],
      ['Going-concern uncertainty', 'Auditors\' warning that events (here, the regulator\'s intent to revoke permits) cast doubt on a business continuing as it is.'],
      ['India-equivalent EBITDA', 'EBITDA excluding Europe plus Europe\'s EBITDA × the street\'s Europe/India multiple ratio: the base of our own-multiple history.'],
      ['EV/EBITDA', 'Market value plus debt, less cash and investments, divided by EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['SOTP / DCF / WACC', 'Sum of the parts / discounted cash flow / weighted average cost of capital (10.9% here).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitda@FY22': 'Peak: India ₹53,291 cr, Europe ₹12,164 cr.',
  'sales@FY22': '+56%: steel prices.',
  'ebitda@FY23': 'Europe ₹4,632 cr; NINL bought Jul-2022.',
  'ebitda@FY24': 'Europe −₹7,612 cr (BF6 reline, UK heavy end).',
  'pat@FY24': 'Loss: ₹5,093 cr UK restructuring and impairment.',
  'otherIncome@FY24': 'Screener includes the UK exceptional losses here.',
  'ebitda@FY25': 'UK −₹4,134 cr after the blast furnaces closed.',
  'ebitda@FY26': 'India ₹34,979 cr; Netherlands ₹2,722 cr; UK −₹2,569 cr.',
  'ebitda@Q1FY27': 'India ₹19,162/t; Netherlands ₹39 cr (DSP shut); UK −₹341 cr.',
  'sales@FY27E': 'GAM: India 24.0 Mt at ₹70,000/t.',
  'ebitda@FY28E': 'GAM: India ₹15,500/t on 25.0 Mt; Europe ₹2,500 cr.',
  'capex@FY27E': 'GAM: guidance ~₹20,000 cr.',
};

module.exports = { risks, glossary, statementNotes };

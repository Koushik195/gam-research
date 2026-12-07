// ACC report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./ACC.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, OWN, MULT, rating, buyBelow, sellAbove, medTp, ebSep, fwdEvNow, fwdPe, bld, shares, Q1, sectorMv, pc1, EPT, SWAPV, AMB } = X;
const volSep = (bld[1].vol + bld[2].vol) / 2;
const perK = v => n0(v * MULT.base / shares); // ₹ a share per ₹v cr of Sep-28E EBITDA

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: ${rating} either way, but the swap, not the house multiple, decides what an ACC holder gets`,
  blocks: [
    { callout: `**What you are buying:** a claim on 3.28 Ambuja shares (if the tribunal sanctions the merger, expected in FY27) or, until then, India's oldest cement brand with 40.4 MTPA, no debt, old plants, falling EBITDA per tonne (₹${n0(EPT.FY24)} in FY24, ₹${n0(EPT.FY26)} in FY26, ₹${n0(Q1.ebitdaPerT)} in Q1FY27) and ₹4,015 cr owed by its parent. On our numbers EPS is ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} in FY27-29E and ROE ${F.roe.map(v => n1(v) + '%').join(' / ')}.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(fwdPe)}x FY28E EPS and ${n1(fwdEvNow)}x FY28E EBITDA, ${n1(SWAPV.disc)}% below the ₹${n0(SWAPV.mkt)} that 3.28 Ambuja shares were worth on 30-Sep-2026. The house rule (own forward EV/EBITDA median ${n1(OWN.med)}x × the sector's ${pc1(sectorMv)}) gives ${MULT.base}x Sep-28E EBITDA (₹${n0(ebSep)} cr): {{dcf.tp|inr}} ({{dcf.upside|chg}}), ${rating}. The swap at our Ambuja target gives ₹${n0(SWAPV.tp)} (${X.pc(SWAPV.up)}, ${SWAPV.rating}). The street (median ₹${n0(medTp)}) is below both.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Ambuja re-rates (our Ambuja target ₹' + n0(AMB.tp) + '; bull ₹' + n0(AMB.bull) + ')', 'Medium', `Every ₹10 on Ambuja is ₹${n0(10 * X.SWAP)} on ACC once merged`],
      ['ACC\'s EBITDA per tonne back above ₹700 for two quarters', 'Low-Medium', `Each ₹100/t ≈ ₹${n0(100 * volSep / 10)} cr of Sep-28E EBITDA (₹${perK(100 * volSep / 10)} a share on the house multiple)`],
      ['The receivable from Ambuja settled in cash or high-yield ICDs', 'Medium', `~₹${n0(X.MSA_XS / shares)} a share of value tied up in working capital`],
      ['Suspended units restarted after upgrades', 'Medium', '~3 MTPA; volume back above 45 MT'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Ambuja falls: once merged, ACC is 3.28 Ambuja shares', 'Medium', `Our Ambuja bear (₹${n0(AMB.bear)}) gives ₹${n0(SWAPV.bear)} an ACC share`],
      ['Merger delayed or the terms challenged at the tribunal', 'Low', 'The swap anchor weakens; ACC trades on its own (weak) earnings'],
      ['MSA transfer prices keep ACC\'s margin near ₹450-550 a tonne', 'Medium', 'Our bear case gives {{scen.bear.tp|inr}}'],
      ['Old plants closed for good (impairment)', 'Low-Medium', 'Write-downs; lower volume'],
      ['CCI cartel penalty upheld (₹1,148 cr plus interest)', 'Low', `~₹${n0(X.CCI / shares)} a share incl. interest`],
      ['Group-level events (US case against Ambuja\'s chairman; promoter-level debt)', 'Low-Medium', 'Headline risk and de-rating of Ambuja, hence ACC'],
    ], source: 'GAM Research; AR FY26; Q1FY27 call' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would be buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)} on the house-rule target.`,
      `**The honest caveat:** the target comes from ACC's own multiple history, which the swap ratio has made a poor guide. If the merger completes as expected in FY27, the value is 3.28 × Ambuja: ₹${n0(SWAPV.tp)} at our Ambuja target (still ${SWAPV.rating}, ${X.pc(SWAPV.up)}). The rating is the same on both bases; the size of the upside is not. Anyone holding ACC is in practice holding Ambuja at a ${n1(SWAPV.disc)}% discount.`,
      `**What would change our mind:** a tribunal hurdle for the scheme (ACC would then trade on its own falling margins); or an ACC price above ~₹${n0(SWAPV.tp / 1.15)} with our Ambuja view unchanged, at which point the swap value alone would no longer support a BUY.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Swap', v: '3.28', d: 'Ambuja shares per ACC share' },
      { k: 'Discount to swap', v: `${n1(SWAPV.disc)}%`, d: `₹${n0(price)} vs ₹${n0(SWAPV.mkt)} (30-Sep-2026)` },
      { k: 'EBITDA per tonne', v: `₹${n0(Q1.ebitdaPerT)}`, d: `Q1FY27; FY24 ₹${n0(EPT.FY24)}, FY26 ₹${n0(EPT.FY26)}` },
      { k: 'EV ÷ FY28E EBITDA', v: `${n1(fwdEvNow)}x`, d: `own forward median ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: `swap ₹${n0(SWAPV.tp)} · bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}` },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['MTPA / MT', 'Million tonnes per year (capacity) / million tonnes.'],
      ['Clinker', 'The intermediate product made by burning limestone in a kiln; ground with gypsum, fly ash or slag to make cement.'],
      ['Grinding unit (GU)', 'A plant that grinds clinker brought from elsewhere into cement, usually close to the market.'],
      ['Trade / non-trade', 'Bags sold through dealers to individual home-builders / bulk sales to builders and infrastructure (lower prices).'],
      ['RMX / RMC', 'Ready-mix concrete, delivered by truck from batching plants.'],
      ['MSA (master supply agreement)', 'The agreement under which Ambuja and ACC make and buy cement and clinker for each other at group-set prices.'],
      ['ICD', 'Inter-corporate deposit: a loan from one company to another (here ACC to Ambuja at 8%).'],
      ['Swap ratio', 'Shares of the merged company given for each share of the company being merged (328 Ambuja shares for 100 ACC shares).'],
      ['NCLT / NCLAT', 'National Company Law Tribunal (sanctions mergers) / its appellate tribunal (hears the CCI appeal).'],
      ['CCI', 'Competition Commission of India; fined cement makers for cartelisation in 2012 and 2016.'],
      ['Lead distance', 'Average distance from plant to customer.'],
      ['EBITDA per tonne', 'Operating profit before depreciation divided by tonnes sold. We use Screener\'s basis (before other income).'],
      ['Minority interest', 'The share of a subsidiary owned by outside shareholders (₹4 cr for ACC: Bulk Cement Corporation).'],
      ['EV/EBITDA', 'Market value plus debt and minorities, less cash and investments, divided by EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['Regime break', 'A change that makes a stock\'s past multiples less comparable (here the Adani takeover in Sep-2022 and the swap ratio from Dec-2025).'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the blended cost of debt and equity.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY23': '15 months (Jan-2022 to Mar-2023): year-end changed to March after the Adani takeover.',
  'ebitda@FY23': '15 months; fuel price spike in 2022 (~₹1,540 cr annualised).',
  'ebitdaMargin@FY23': '9%: imported coal and petcoke spike.',
  'ebitda@FY25': 'Includes the ₹637 cr one-time Gagal excise refund and ₹12 cr prior-year GST subsidy (grants in revenue); ₹2,412 cr without them.',
  'otherIncome@FY25': '₹1,052 cr before exceptional items: incl. ₹642 cr of reversed interest liabilities and ₹129 cr of interest on tax refunds.',
  'pat@FY26': 'Tax only ₹19 cr after a ₹594 cr write-back for earlier years; MOFSL adjusted PAT ₹1,292 cr (standalone).',
  'cfo@FY26': '−₹1,364 cr: receivable from Ambuja up from ₹269 cr to ₹4,015 cr; MSA advances ₹3,020 cr.',
  'cfo@FY23': '15 months; working capital absorbed ₹2,671 cr.',
  'ebitda@Q1FY27': '₹458/t (company); volume −7% YoY; more cement bought from Ambuja under the MSA; kiln maintenance.',
  'sales@FY27E': 'GAM: volume −3.4% (old units shut), revenue per tonne −0.7%.',
  'ebitda@FY28E': 'GAM: ₹680/t as the platform cost programme and Salai Banwa help (MOFSL ₹623).',
  'capex@FY27E': 'GAM: ₹1,300 cr (Salai Banwa, Kalamboli, upgrades).',
};

module.exports = { risks, glossary, statementNotes };

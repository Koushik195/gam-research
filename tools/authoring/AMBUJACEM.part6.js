// Ambuja report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./AMBUJACEM.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, OWN, MULT, rating, buyBelow, sellAbove, medTp, ebSep, fwdEvNow, fwdPe, bld, shares, Q1, sectorMv, pc1, NCI, EPT } = X;
const volSep = (bld[1].vol + bld[2].vol) / 2;
const perK = v => n0(v * MULT.base / shares); // ₹ a share per ₹v cr of Sep-28E EBITDA
const upDown = price < buyBelow ? 'it is already in BUY territory' : `a ~${Math.round((1 - buyBelow / price) * 100)}% fall would make it a BUY`;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a real cost programme in a company that has not yet earned its acquisitions; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** India's #2 cement group (109 MTPA, 119 by Mar-2027) with two old brands, no bank debt, a credible cost-cutting programme backed by the Adani group's power, coal and logistics, and two mergers that will simplify it. On our numbers EPS to owners is ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} in FY27-29E and ROE only ${F.roe.map(v => n1(v) + '%').join(' / ')}.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(fwdPe)}x FY28E EPS and ${n1(fwdEvNow)}x FY28E EBITDA. The stock's own forward EV/EBITDA median since Apr-2021 is ${n1(OWN.med)}x, but listed cement peers trade ${pc1(sectorMv)} against their five-year medians, so our multiple is ${MULT.base}x Sep-28E EBITDA (₹${n0(ebSep)} cr), less minorities of ₹${n0(NCI)} cr: {{dcf.tp|inr}} ({{dcf.upside|chg}}), ${rating}. The post-takeover window gives the same multiple. The street (median ₹${n0(medTp)}) pays 14-16x on similar EBITDA.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Medium', upDown],
      ['Cost ≤ ₹4,000 a tonne and EBITDA per tonne above ₹1,100 for two quarters', 'Low-Medium', `Each ₹100/t ≈ ₹${n0(100 * volSep / 10)} cr of Sep-28E EBITDA (₹${perK(100 * volSep / 10)} a share)`],
      ['Volume growth back to ~8% with the trade share held', 'Medium', 'Restart of the suspended plants; July trade +8%'],
      ['Sector re-rates back to its five-year medians', 'Medium', `Without the sector move, the own median (${n1(OWN.med)}x) gives {{scen.bull.tp|inr}} with bull earnings`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Industry capacity (~100 MTPA of new grinding over FY27-28) outruns demand; the South (Penna, Orient) is the most over-supplied', 'Medium', 'Price cuts; our bear case gives {{scen.bear.tp|inr}}'],
      ['Cost savings competed away in price', 'Medium', 'EBITDA per tonne stuck at ₹850-900 (FY26-Q1FY27 levels)'],
      ['West Asia: fuel, freight and packaging stay high', 'Medium', 'Peak fuel cost lands in Q2FY27 (company); ~₹110/t absorbed in Q1'],
      ['Group-level events (US case against the chairman; promoter-level debt)', 'Low-Medium', 'Headline risk and de-rating; no claim against Ambuja'],
      ['Related-party pricing with group companies', 'Medium', 'Profit can shift between Ambuja, ACC, Orient and other group firms'],
      ['More acquisitions or capacity beyond 119 MTPA before returns improve', 'Medium', 'Targets have moved from 140 to 155 to ~130 MTPA'],
      ['CCI penalties (₹1,164 cr Ambuja, ₹1,148 cr ACC) upheld', 'Low', `~₹${n0(2312 / shares)} a share before interest`],
    ], source: 'GAM Research; AR FY26; Q1FY27 call' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would be buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)} on today's numbers.`,
      `**This is an earnings call more than a multiple call.** Our multiple (${MULT.base}x) is just below the street's 14-16x; our Sep-28E EBITDA (₹${n0(ebSep)} cr) is mid-street. What decides the stock is whether ₹4,000 a tonne turns into ₹1,000+ of EBITDA per tonne (₹${n0(EPT.FY26)} in FY26, ₹${n0(Q1.ebitdaPerT)} in Q1FY27). Each 1x on the multiple is ~₹${n0(ebSep / shares)} a share.`,
      '**What would change our mind:** two quarters of EBITDA per tonne above ₹1,100 with volumes growing; or, on the downside, Q2-Q3FY27 costs back above ₹4,400 a tonne.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Capacity', v: '109 MTPA', d: '119 MTPA by Mar-2027' },
      { k: 'EBITDA per tonne', v: `₹${n0(Q1.ebitdaPerT)}`, d: `Q1FY27; FY24 ₹${n0(EPT.FY24)}, FY26 ₹${n0(EPT.FY26)}` },
      { k: 'Cost per tonne', v: '₹4,241', d: 'Q1FY27; target ≤ ₹4,000 by end-FY28' },
      { k: 'EV ÷ FY28E EBITDA', v: `${n1(fwdEvNow)}x`, d: `own forward median ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['MTPA / MT', 'Million tonnes per year (capacity) / million tonnes.'],
      ['Clinker / clinker factor', 'The intermediate product made by burning limestone in a kiln / the share of clinker in cement (63.7% for Ambuja in Q1FY27): lower means more blending and lower cost.'],
      ['Blended cement (PPC / PSC)', 'Cement with fly ash or slag replacing part of the clinker; 85% of Ambuja\'s output.'],
      ['Trade / non-trade', 'Bags sold through dealers to individual home-builders / bulk sales to builders and infrastructure (lower prices).'],
      ['NSP', 'Net sales price: what the company receives per bag after discounts and taxes.'],
      ['MSA (master supply agreement)', 'Group companies (Ambuja, ACC, Orient) make and buy cement and clinker for each other; consolidated volume nets these sales out.'],
      ['CLC', 'Clinker and cement sales volume together.'],
      ['Lead distance', 'Average distance from plant to customer.'],
      ['WHRS / RE', 'Waste-heat recovery system (power from kiln exhaust) / renewable energy.'],
      ['EBITDA per tonne', 'Operating profit before depreciation divided by tonnes sold. We use Screener\'s basis (before other income), equal to the company\'s operating EBITDA.'],
      ['Normalised', 'The company\'s figures excluding one-offs: grants, tax reversals, interest on tax refunds, exceptional items.'],
      ['Warrants', 'Rights sold to a promoter company in Oct-2022 (25% paid upfront) to buy shares at ₹418.87; all converted in Mar-Apr 2024.'],
      ['Swap ratio', 'Shares of the merged company given for each share of the company being merged (328 Ambuja for 100 ACC; 33 for 100 Orient).'],
      ['NCLT', 'National Company Law Tribunal: sanctions mergers after shareholders approve.'],
      ['Minority interest', 'The share of a subsidiary owned by outside shareholders (ACC\'s 49.95%, Orient\'s 27.34%).'],
      ['EV/EBITDA', 'Market value plus debt and minorities, less cash and investments, divided by EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['Regime break', 'A change that makes a stock\'s past multiples less comparable (here the Adani takeover in Sep-2022).'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the blended cost of debt and equity.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@Dec16': 'Revenue doubles: ACC (50.05%) consolidated from CY2016.',
  'sales@FY23': '15 months (Jan-2022 to Mar-2023): year-end changed to March after the Adani takeover.',
  'ebitda@FY23': '15 months; fuel price spike in 2022 (~₹4,100 cr annualised).',
  'ebitdaMargin@FY23': '13%: imported coal and petcoke spike.',
  'otherIncome@FY24': 'Interest on the cash pile (₹11,500-16,000 cr incl. warrant money).',
  'otherIncome@FY25': '₹2,604 cr before exceptional items: interest on cash and tax refunds.',
  'ebitda@FY25': 'Includes ₹826 cr excise refund and ₹138 cr GST incentive (one-time); normalised ₹5,006 cr.',
  'pat@FY26': 'To owners ₹4,728 cr; incl. a ₹2,338 cr tax credit (reversals after the Sanghi and Penna mergers). Company-normalised PAT ₹2,647 cr (before minorities).',
  'eps@FY26': 'Pro forma ₹19.03 on 248.48 cr post-Sanghi shares (reported ₹19.13).',
  'dep@FY26': '₹3,570 cr: acquired plants and intangibles, plus Sanghi/Penna merger true-ups in Q4.',
  'capex@FY25': '₹8,687 cr: grinding units and clinker lines; plus ₹3,898 cr of acquisitions.',
  'ebitda@Q1FY27': '₹931/t (company); cost −₹206/t QoQ; volume −7% YoY.',
  'sales@FY27E': 'GAM: volume +3.8% (half the guided 8%), revenue per tonne flat.',
  'ebitda@FY28E': 'GAM: ₹1,000/t as costs fall towards ₹4,000/t.',
  'capex@FY27E': 'GAM: ~₹6,500 cr guided.',
};

module.exports = { risks, glossary, statementNotes };

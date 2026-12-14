// 3M India report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./3MINDIA.ctx');
const { F, A, C, Q1, ONE, n0, n1, b, price, shares, yr, MULT, altTp, ratingFor, rating, buyBelow, sellAbove, epsCagr, cleanEps, trailCleanPe, fwdNow } = X;
const peMult = MULT.base, rt = t => ratingFor((t / price - 1) * 100);
const ptEps = F.sales[1] / 100 * 0.745 / shares; // one point of EBITDA margin on FY28E EPS
const hcEps = yr('FY26').hcPbit * 0.745 / shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a very good company at a full price, on margins the rupee is eating',
  blocks: [
    { callout: `**What you are buying:** the Indian arm of 3M Company. Approved, hard-to-replace products; four businesses all growing at double digits; a 50% return on capital with almost no capex; no debt; most of the profit paid out; and an exclusive licence to sell Solventum's health-care products to about March 2029.` },
    { callout: `**What you are paying:** ${n1(trailCleanPe)}x trailing earnings before one-offs and ${n1(fwdNow)}x our FY28E EPS, for ~${Math.round(epsCagr)}% EPS growth a year. Our target of {{dcf.tp|inr}} (${peMult}x Sep-28E EPS) is {{dcf.upside|chg}} from ₹${n0(price)}: ${rating}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['EBITDA margin back above 19%', 'Medium', 'Q2 and Q3FY27 margins, mainly Transportation & Electronics'],
      ['The rupee steadies or recovers', 'Uncertain', 'Each 1% on the dollar is worth about ₹5 cr on year-end balances, more on a year\'s imports'],
      ['More production moved to India', 'Medium', 'Capex above ₹100 cr a year; made-in-India share above 58%'],
      ['Solventum agreements extended early', 'Low-medium', 'BSE filings before March 2029'],
      ['Similar companies\' P/Es recover', 'Medium', `Without the peer adjustment our method gives ₹${n0(altTp.noMove)}`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Rupee keeps falling, prices lag', 'Medium-high', `Each point of EBITDA margin is about ₹${n0(ptEps)} of FY28E EPS (${Math.round(ptEps / F.eps[1] * 100)}%)`],
      ['Solventum contract not renewed, or business bought back', 'Low-medium before 2029', `Health Care earned about ₹${n0(hcEps)} a share after tax in FY26; a buy-back would bring cash in return`],
      ['3M Company raises royalty or transfer prices', 'Low-medium', `Moving royalty from 3.25% to the 7% most affiliates pay would cost about ₹${n0(C.fy26.finishedGoods * 0.0375 * 0.745 / shares)} a share at most (on all goods made in India)`],
      ['Customs demand upheld', 'Uncertain', `One-off of ₹${n1(C.contingent.customsDri)} cr, about ₹${n0(C.contingent.customsDri / shares)} a share`],
      ['Car and factory demand slows', 'Medium', 'Two-thirds of revenue'],
    ], source: 'GAM Research' } },
    { p: `**How we would act:** ${rating}, but by a narrow margin. This is not a call against the business; it is a call on price. We would rather own it nearer ₹${n0(buyBelow)}, where our target offers 15%, and the rating would move to HOLD below ₹${n0(sellAbove)}. Be clear about how fragile the label is: measured against capital-goods companies instead of its closest peers, the same method gives ₹${n0(altTp.six)} (${rt(altTp.six)}). What does not change with the peer group is that profit before one-offs is falling while the shares trade at ${Math.round(trailCleanPe)} times it.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Clean (before one-offs)', 'Profit or EPS without old tax settlements, the labour-code charge and the land-sale gain.'],
      ['Segment result', 'Profit of one business after depreciation, before interest, tax and exceptional items.'],
      ['Transfer pricing', 'The prices companies of one group charge each other. Tax offices check that they match market prices.'],
      ['Advance Pricing Agreement (APA)', 'A deal with the tax office that fixes how intercompany prices are taxed, here for FY15-FY23.'],
      ['Vivad se Vishwas', 'A government scheme to settle old income-tax disputes.'],
      ['Royalty', 'A fee for using another company\'s technology and brands, as a share of sales.'],
      ['Solventum', '3M Company\'s former health-care business, a separate listed US company since 1-Apr-2024.'],
      ['Traded goods', 'Products bought finished and resold, mostly imports from other 3M plants.'],
      ['Contingent liability', 'A claim the company may have to pay, disclosed but not charged to profit.'],
      ['Forward P/E', 'Share price ÷ the next full fiscal year\'s EPS.'],
      ['Sep-28E EPS', 'The 12 months to Sep-2028: half FY28E plus half FY29E.'],
      ['Peers\' move', 'How far similar companies\' P/E at the as-of date sits above or below its own five-year median.'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation (Screener basis, excluding other income).'],
      ['ROCE / ROE', 'Return on capital employed / return on shareholders\' equity.'],
      ['DCF', 'Discounted cash flow: the present value of future free cash flows.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '−13%: COVID lockdowns.',
  'pat@FY21': '−50%: lower sales on a fixed cost base; margin 10%.',
  'sales@FY22': '+28%: recovery from COVID.',
  'ebitdaMargin@FY20': '15.1%: material cost rose to 58% of sales from 53%.',
  'ebitdaMargin@FY21': '9.9%: material cost rose to 61% of sales and overheads were spread over less revenue.',
  'ebitdaMargin@FY23': '15.3%: Transportation & Electronics margin doubled.',
  'pat@FY22': '+68%: recovery from COVID.',
  'pat@FY23': '+66%: margin 15% from 12% on 19% more sales.',
  'ebitdaMargin@FY24': '18.1%: Transportation & Electronics margin 22%.',
  'pat@FY25': `Includes ₹${n1(ONE.vsvFY25)} cr of tax for FY05-FY14 (Vivad se Vishwas). Clean profit ₹${n0(X.cleanPat.FY25)} cr.`,
  'pat@FY26': `Includes ₹${n1(ONE.apaTotal)} cr of tax and interest for FY15-FY23 and the labour-code charge. Clean profit ₹${n0(X.cleanPat.FY26)} cr.`,
  'otherIncome@FY26': `₹${n1(C.fy26.otherIncome)} cr less the net ₹${n1(ONE.labourNet)} cr labour-code charge, which Screener nets here.`,
  'pat@Q4FY25': `₹${n1(ONE.vsvFY25)} cr of old tax.`,
  'otherIncome@Q3FY26': `Includes the ₹${n1(ONE.labourQ3)} cr labour-code charge.`,
  'pat@Q3FY26': `Loss caused by ₹${n1(ONE.apaTotal)} cr of old tax and interest and the labour-code charge.`,
  'otherIncome@Q4FY26': `Includes a ₹${n1(ONE.labourQ4Reversal)} cr reversal of the labour-code charge.`,
  'otherIncome@Q1FY27': `Includes the ₹${n1(Q1.landGain)} cr Pimpri land gain.`,
  'opm@Q1FY27': '16.7% against 20.2%: rupee depreciation, per the company.',
};
module.exports = { risks, glossary, statementNotes };

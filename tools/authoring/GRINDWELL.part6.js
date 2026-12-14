// Grindwell Norton report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./GRINDWELL.ctx');
const { F, AS, C, n0, n1, price, shares, MULT, altTp, ratingFor, rating, buyBelow, sellAbove, epsCagr, trailPe, fwdNow, sepNow, epsSep, yr } = X;
const peMult = MULT.base, rt = t => ratingFor((t / price - 1) * 100), RP = C.relatedParty;
const ptCp = F.seg.cp.revenue[1] / 100 * 0.748 / shares, ptAll = F.sales[1] / 100 * 0.748 / shares, dgEps = yr('FY26').dgPbit * 0.748 / shares;
const royUp = F.sales[1] * 0.01 * 0.748 / shares, buyMult = price * 1.15 / epsSep.base;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a sound business growing again, and a rating that leans on the multiple',
  blocks: [
    { callout: `**What you are buying:** India's largest abrasives maker, run and supplied with technology by Saint-Gobain for a royalty below 2% of revenue. Ceramics & Plastics is growing at 15-20% with rising margins. There is no debt, and about ₹${n0(X.A.cashAndInvestments[X.b] / shares)} a share of cash and investments.` },
    { callout: `**What you are paying:** ${n1(trailPe)}x trailing and ${n1(fwdNow)}x FY28E earnings, for ~${Math.round(epsCagr)}% EPS growth a year. Our target of {{dcf.tp|inr}} (${peMult}x Sep-28E EPS) is {{dcf.upside|chg}} from ₹${n0(price)}: ${rating}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Ceramics & Plastics holds a 20%+ margin', 'Medium', `Segment note each quarter; each point is about ₹${n1(ptCp)} of FY28E EPS`],
      ['Abrasives margin back to 14%', 'Medium', 'Price rises as dealers run out of cheap Chinese stock, from H2FY27'],
      ['Exports recover', 'Medium', 'Sales outside India: ₹507 cr in FY26, +8%'],
      ['A clear explanation of group charges', 'Low', 'FY27 annual report; next analyst meet'],
      ['A higher payout or a use for the cash', 'Low-medium', 'Dividend for FY27; announcements of a purchase'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['The old multiple never returns', 'Medium-high', `At the 36-40x the market has mostly paid since April 2025, our method gives ₹${n0(altTp.post25)}-${n0(altTp.post24)} (${rt(altTp.post25)})`],
      ['Ceramics & Plastics margin falls back to 17%', 'Medium', `About ₹${n0((AS.segments[1].marginPct[1] - 17) * ptCp)} off FY28E EPS (${Math.round((AS.segments[1].marginPct[1] - 17) * ptCp / F.eps[1] * 100)}%)`],
      ['Chinese dumping returns; paint and tool brands push in', 'Medium', 'Abrasives is 39% of segment profit'],
      ['Saint-Gobain takes more', 'Low-medium', `Each extra 1% of revenue in royalty or charges costs about ₹${n1(royUp)} of FY28E EPS (${Math.round(royUp / F.eps[1] * 100)}%)`],
      ['New products go to another group company', 'Low-medium', 'Slower growth; hard to see from outside'],
      ['IT centre work is moved', 'Low', `About ₹${n1(dgEps)} a share of FY26 earnings`],
      ['Weaker rupee', 'Medium', 'Imports exceed exports; polymers are import-intensive (AR FY26)'],
    ], source: 'GAM Research' } },
    { p: `**How we would act:** ${rating}, with open eyes. The earnings part of the case is solid: our forecasts sit between the two brokers'. The multiple part is not. We follow the stock's own five-year record and the capital-goods group, which together say ${peMult}x; the market today says ${n1(sepNow)}x. If you think growth of ~${Math.round(epsCagr)}% deserves at least ${n1(buyMult)}x, the shares are a BUY; if you think 40x is the new normal, they are fairly priced. We would move to HOLD above ₹${n0(buyBelow)} and to SELL above ₹${n0(sellAbove)}, all else equal.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Bonded abrasives', 'Grinding wheels: grains held together by a hard bond.'],
      ['Coated abrasives', 'Sandpaper, belts and discs: grains glued on paper or cloth.'],
      ['Super-abrasives', 'Tools that use diamond or cubic boron nitride, for very hard materials.'],
      ['Refractories', 'Heat-proof linings for furnaces and ladles.'],
      ['Silicon carbide', 'A very hard grain used in abrasives, refractories and steel making.'],
      ['Performance polymers', 'Engineered plastic parts: bearings, seals, tubing, films and tapes.'],
      ['Segment result', 'Profit of one business after depreciation, before interest, unallocated income and tax.'],
      ['Royalty', 'A fee for using another company\'s technology and brands.'],
      ['Related party', 'A company or person linked to the owner or managers; dealings with them must be disclosed.'],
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
  'ebitdaMargin@FY18': '17.3% from 15.3%: lower other costs.',
  'ebitdaMargin@FY21': '19.8% from 16.8%: material and other costs fell as a share of sales.',
  'pat@FY21': '+31%: EBITDA margin up 3 points.',
  'sales@FY22': '+23%: recovery from COVID.',
  'sales@FY23': '+26%: strong demand plus PRS Permacel (bought May-2022).',
  'capex@FY23': 'Includes the PRS Permacel purchase (~₹120 cr) and new plants.',
  'pat@FY25': '−4%: revenue +5% but margin down 1.1 points and depreciation up 31%.',
  'otherIncome@FY26': 'Mostly mutual-fund gains, interest and the Saint-Gobain India dividend.',
  'sales@Q4FY26': '+19%: Abrasives +15%, Ceramics & Plastics +23%.',
  'opm@Q4FY26': 'Ceramics & Plastics margin 19.8% from 17.3%.',
  'opm@Q1FY27': 'Ceramics & Plastics margin 21.2% from 17.4%.',
};
module.exports = { risks, glossary, statementNotes };

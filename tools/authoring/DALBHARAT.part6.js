// Dalmia Bharat report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./DALBHARAT.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, OWN, MULT, rating, buyBelow, sellAbove, medTp, ebSep, fwdEvNow, fwdPe, bld, shares, Q1, nd27, sectorMv, pc1, half, atMult, STAKES } = X;
const volSep = (bld[1].vol + bld[2].vol) / 2;
const perK = v => n0(v * MULT.base / shares); // ₹ a share per ₹v cr of Sep-28E EBITDA
const up = (buyBelow / price - 1) * 100;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a low-cost producer buying growth at low returns, priced about right for a de-rated sector; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** India's No. 4 cement maker, 54.7 MTPA growing to ~67 MTPA by Q3FY28, with one of the industry's lowest cost and carbon footprints, a new foothold in Central India, ~₹1,640 cr of listed stakes and net debt of ~1.5x EBITDA after the deal. EPS of ₹${n0(F.eps[0])} / ${n0(F.eps[1])} / ${n0(F.eps[2])} in FY27-29E on our numbers.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(fwdPe)}x FY28E EPS and ${n1(fwdEvNow)}x FY28E EBITDA (EV incl. the Jun-26 net debt), below Dalmia's own forward EV/EBITDA median since Apr-2021 (${n1(OWN.med)}x). Listed cement peers trade ${pc1(sectorMv)} against their five-year medians; applying that gives ${MULT.base}x Sep-28E EBITDA (₹${n0(ebSep)} cr), less net debt of ₹${n0(nd27)} cr at Sep-27E, with the listed stakes at market less 20%: {{dcf.tp|inr}} ({{dcf.upside|chg}}), ${rating}. The street (median ₹${n0(medTp)}) pays 11-12x on similar or higher EBITDA.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Medium', `a ~${Math.round(-up)}% fall from ₹${n0(price)}`],
      ['Central India at break-even by Q4FY27 and Dalmia-level margins in FY28', 'Medium', `Each ₹100/t on the group ≈ ₹${n0(100 * volSep / 10)} cr of Sep-28E EBITDA (₹${perK(100 * volSep / 10)} a share)`],
      ['Sector re-rates back to its five-year medians', 'Medium', `Without the sector move, ${half(OWN.med)}x gives ~₹${n0(atMult(half(OWN.med)))} on our EBITDA`],
      ['East prices hold as new supply arrives', 'Low-Medium', 'East dealer prices after the Bengal and Bihar elections'],
      ['Sale of the remaining IEX stake at a good price', 'Medium', `₹${n0(STAKES[0].mv)} cr at the 30-Sep close; turns a discounted holding into debt reduction`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['10-11 MTPA a year of new East capacity in FY27-28 (company) and weaker East demand (floods, elections)', 'Medium-High', 'Price cuts in Dalmia\'s biggest region; our bear case gives {{scen.bear.tp|inr}}'],
      ['Central India takes longer and costs more (old plants, catch-up capex beyond ~₹550 cr)', 'Medium', 'Losses into FY28; more debt'],
      ['More acquisitions (Bhilai Jaypee, Nigrie) and the 75-110 MTPA ambition', 'Medium', 'Net debt toward the 2x ceiling; a ₹4,000 cr equity raise is pre-approved'],
      ['West Asia: petcoke, diesel and packing stay high', 'Medium', 'Q2FY27 +₹70-80/t of input cost before operating deleverage (company); HDFC expects ~₹750/t EBITDA in Q2'],
      ['Incentives fall faster or collections slow', 'Medium', '₹822 cr receivable; accruals down from ₹336 cr (FY25) to ~₹190 cr'],
      ['Legacy legal cases (ED land attachment, Bawri arbitration)', 'Low', 'ED claim cut to ₹93 cr; Bawri dispute an audit emphasis of matter'],
    ], source: 'GAM Research; AR FY26; Q4FY26 and Q1FY27 calls; HDFC Securities (28-Sep-2026)' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would be buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)} on today's numbers: the price sits between the two.`,
      `**This is mostly a multiple call.** Our Sep-28E EBITDA (₹${n0(ebSep)} cr) is in the middle of the street; the street pays 11-12x, we pay ${MULT.base}x because cement has de-rated ${pc1(sectorMv)} against its own history. Each 1x on the multiple is ~₹${n0(ebSep / shares)} a share.`,
      `**What would change our mind:** central India at break-even on time, a full year above ₹1,100/t (Q1FY27 was ₹${n0(Q1.ebitdaPerT)}), proof that the new capacity lifts ROCE, or the cement sector re-rating toward its medians.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Cement capacity', v: '54.7 MTPA', d: '~67 MTPA by Q3FY28' },
      { k: 'EBITDA per tonne', v: `₹${n0(Q1.ebitdaPerT)}`, d: 'Q1FY27, Screener basis; FY26 ₹1,028' },
      { k: 'Net debt ÷ EBITDA', v: '1.47x', d: 'Jun-2026, company basis (IEX as cash)' },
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
      ['Clinker', 'The intermediate product made by burning limestone in a kiln; ground with gypsum and fly ash or slag to make cement.'],
      ['Blended cement', 'Cement in which part of the clinker is replaced by fly ash or slag: cheaper and lower-carbon. 82% of Dalmia\'s production.'],
      ['CC ratio', 'Cement-to-clinker ratio: tonnes of cement made per tonne of clinker; higher means more blending.'],
      ['Integrated plant / grinding unit', 'A plant with its own limestone mine and kiln / a mill near the market that grinds clinker shipped from elsewhere.'],
      ['Trade / non-trade', 'Bags sold through dealers to individual builders / bulk sales to builders and infrastructure (lower prices).'],
      ['NSR', 'Net sales realisation: revenue per tonne after discounts and taxes.'],
      ['State incentives', 'Tax refunds or grants from state governments for new plants, booked in revenue.'],
      ['IBC / CIRP', 'Insolvency and Bankruptcy Code / corporate insolvency resolution process, under which Jaiprakash Associates and Bhilai Jaypee Cement were sold.'],
      ['IEX', 'Indian Energy Exchange, a listed power exchange in which Dalmia holds 10.8%.'],
      ['FVOCI', 'Fair value through other comprehensive income: the stake is marked to market on the balance sheet but gains do not pass through profit.'],
      ['EBITDA per tonne', 'Operating profit before depreciation divided by tonnes sold. We use Screener\'s basis (before other income).'],
      ['EV/EBITDA', 'Market value plus net debt and minorities, divided by EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['Minority interest', 'The share of a subsidiary owned by outside shareholders (~4.6% of Dalmia Cement (North East)).'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the blended cost of debt and equity.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitdaMargin@FY21': '27%: low fuel costs and strong post-Covid prices.',
  'ebitda@FY23': 'Fuel spike: EBITDA −4% despite +16% volume.',
  'otherIncome@FY23': 'Includes gains on treasury and investments.',
  'pat@FY24': '−20%: higher depreciation and interest.',
  'sales@FY25': '−5%: prices fell; volume +2%.',
  'pat@FY25': '₹113 cr JAL write-off (exceptional).',
  'ebitda@FY26': '+28%: price, ₹100/t cost take-out, mix.',
  'pat@FY26': '₹1,139 cr to owners; ₹9/share dividend.',
  'ebitda@Q1FY27': 'Volume +9%, EBITDA −9%: fuel and packing.',
  'pat@Q1FY27': '₹182 cr deal costs for the central plants.',
  'capex@FY27E': 'GAM: ₹3,300 cr + ₹2,850 cr acquisition + deal costs.',
  'sales@FY27E': 'GAM: volume +9% incl. ~0.8 MT from central India.',
  'ebitda@FY28E': 'GAM: ₹1,040/t; central India ~60% utilised.',
};

module.exports = { risks, glossary, statementNotes };

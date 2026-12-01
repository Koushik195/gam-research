// NMDC report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./NMDC.ctx');
const { ruleText } = require('../../src/ratings');
const { F, AS, n0, n1, price, MULT, OWN, rating, buyBelow, sellAbove, medTp, ebitdaSep, shares, evNowFy28, peNowFy28, evAt, C } = X;
const perTurn = ebitdaSep / shares;
const perRs100 = AS.build.qty[1] * 100 * 0.5 / 10; // ₹ cr of FY28E EBITDA per ₹100/t price move, ~half kept after levies

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: real volume growth, fully priced; ${rating}`,
  blocks: [
    { callout: '**What you are buying:** India\'s largest iron-ore miner: ~53 MT a year of high-grade, low-phosphorus ore, long-lived leases, steel customers who all want more ore, and a plan (and now the rail track and pipeline) to sell much more of it. It has paid out ~40% of profit and has a net-cash balance sheet today.' },
    { callout: `**What you are paying:** ${n1(evNowFy28)}x FY28E EV/EBITDA and ${n1(peNowFy28)}x FY28E EPS for EBITDA growth of ~14% a year, almost all from volume at flat prices, with capex rising to ₹6,000-10,000 cr a year so that net cash turns to modest net debt by FY29E in our model. Since the demerger the market has paid a median ${n1(OWN.med)}x forward EV/EBITDA; the mining and steel peers were ${Math.abs(X.evMove).toFixed(1)}% ${X.evMove < 0 ? 'below' : 'above'} their medians over the same window on 30-Sep-2026. On the street's method and the house multiple the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. With the ~{{F.divYield.0|n1}}% FY27E dividend yield the expected 12-month return is close to zero, below our 12.5% cost of equity.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Low-Medium', `The stock would have to fall ~${Math.round((1 - buyBelow / price) * 100)}% from ₹${n1(price)}`],
      ['Sales catch up with production after the rail doubling (Dec-2026)', 'Medium', 'Monthly sales vs production; H2FY27 run-rate above 5 MT a month'],
      ['Price recovery to Q1FY27 levels (₹5,500+ a tonne)', 'Medium', 'Monthly list prices; steel prices; Odisha merchant prices'],
      ['NSL and RINL dues fall', 'Medium', 'Quarterly disclosures (₹11,160 cr at Jun-2026)'],
      ['Capex discipline: overseas buys small and priced well', 'Low-Medium', 'Board approvals; FY27 capex vs ₹6,000 cr'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Prices fall back to FY26 levels (~₹4,900 a tonne)', 'Medium', `Each ₹100 a tonne ≈ ₹${n0(perRs100)} cr of FY28E EBITDA after levies (~${Math.round(perRs100 / F.ebitda[1] * 100)}%)`],
      ['Volumes stall below 55 MT (evacuation, consents, Karnataka sales)', 'Medium', 'Each 1 MT ≈ ₹200 cr of EBITDA; capex still spent'],
      ['NSL or RINL fail to pay; bill-discounting recourse', 'Low-Medium', '₹11,160 cr of dues (~₹13 a share) with ₹434 cr of provisions'],
      ['Karnataka challenges the MMDR Amendment Act in court', 'Low', `Exposure ₹${n0(C.karnatakaTax.exposure)} cr (~₹${Math.round(C.karnatakaTax.exposure / shares)} a share) if the state tax revived`],
      ['Overseas or critical-mineral acquisitions at poor returns', 'Medium', '₹2,000-3,000 cr in FY27 alone; management cannot predict profitability'],
      ['Higher levies (royalty rate, additional amount) or a state cess', 'Low-Medium', 'Levies are already ~45% of ore revenue'],
    ], source: 'GAM Research; Q1FY27 filing; Q4FY26 call' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** on today's numbers, and sellers above ~₹${n0(sellAbove)}, unless prices or volumes lift FY28E EBITDA well above our ₹{{F.ebitda.1|num}} cr.`,
      `**Why we are below the street (median ₹${n0(medTp)}):** our EBITDA is similar, but the street uses 5.5-6.5x and counts positive net cash; we use ${MULT.base}x (the stock's own post-demerger median, trimmed by the peers' de-rating) and our model spends the cash on capex and working capital. At 6x our target would be ₹${n0(evAt(6))}.`,
      `**Biggest swing factors:** the multiple (each 1x ≈ ₹${n0(perTurn)} a share), price (each ₹100 a tonne ≈ ₹${n0(perRs100)} cr of EBITDA) and the pace of volume growth.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Production Apr-Aug 2026', v: '+26%', d: 'sales only +2%' },
      { k: 'Realisation Q1FY27', v: '₹5,548/t', d: 'list prices cut in Jul and Aug' },
      { k: 'Dues from NSL + RINL', v: '₹11,160 cr', d: '~₹13 a share (Jun-2026)' },
      { k: 'EV/EBITDA FY28E', v: `${n1(evNowFy28)}x`, d: `own forward median since the demerger ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Lump / fines', 'Iron ore sizes: lump is 10-40 mm pieces fed straight to blast furnaces (higher price); fines are below 10 mm and must be sintered or pelletised.'],
      ['Fe', 'Iron content of the ore (%). NMDC\'s Baila lump is 65.5% Fe, fines 64%.'],
      ['Pellets', 'Balls made from fine ore and binders, fired hard; used in blast furnaces and gas-based (DR) iron-making. DR-grade pellets need ~67% Fe.'],
      ['Realisation', 'Iron-ore revenue ÷ tonnes sold: the average price NMDC actually received, excluding levies billed separately.'],
      ['Royalty / additional amount', 'Royalty is a state levy of 15% of the official average sale price; government companies with extended leases pay an additional 150% of royalty. DMF (district mineral foundation) and NMET (national exploration trust) add 30% and 2% of royalty.'],
      ['EC / CTO', 'Environmental clearance (the maximum a mine may produce) and consent to operate (the state pollution board\'s annual permission).'],
      ['NSL / RINL / NCL / KIOCL', 'NMDC Steel Ltd (demerged 2022); Rashtriya Ispat Nigam Ltd (Vizag steel plant); NMDC-CMDC Ltd (51:49 JV for Deposits 4 and 13); KIOCL (state pelletiser doing job work for NMDC).'],
      ['Bill discounting', 'Selling a customer\'s bill to a bank for cash before it is due; NMDC stays liable if RINL does not pay (shown as borrowings).'],
      ['MMDR Act', 'Mines and Minerals (Development and Regulation) Act, the central mining law; amended in 2021 (lease extensions) and 2026 (states barred from taxing mineral rights).'],
      ['EV/EBITDA', 'Enterprise value (market value less net cash) ÷ EBITDA (profit before interest, tax, depreciation and other income).'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own median multiple over the same window on the valuation date.'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the required annual return used to discount future cash (here the cost of equity).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitda@FY16': '₹2,685 cr, −65%: revenue halved.',
  'sales@FY21': '+31%: EBITDA +46% to ₹8,790 cr.',
  'ebitda@FY22': '₹12,626 cr, the peak: realisation ₹6,302 a tonne in the 2021 ore boom.',
  'sales@FY23': '−32%: 50% export duty from May-2022; realisation ₹4,565, volume 38.2 MT.',
  'otherIncome@FY23': 'Includes a ₹1,242 cr exceptional gain (Screener).',
  'ebitda@FY23': '−52% to ₹6,054 cr: a trough year (below half of FY22).',
  'pat@FY23': 'Includes ₹928 cr exceptional gain after tax.',
  'sales@FY25': '+12%: realisation ₹5,135; first HR-coil trading (₹199 cr).',
  'cfo@FY25': '₹1,894 cr only: dues from NSL and RINL rose (receivables ₹3,509 cr → ₹7,745 cr).',
  'sales@FY26': '+34%: incl. ₹3,961 cr HR-coil trading and ₹517 cr gold; ore +8%.',
  'ebitdaMargin@FY26': '28.9%: diluted by near-zero-margin trading; ore EBITDA/t flat at ~₹1,840.',
  'capex@FY26': 'Company capex ₹3,384 cr, a record.',
  'sales@Q4FY26': '₹11,343 cr incl. ~₹3,000 cr of HR-coil trading; ore sales 15.3 MT.',
  'ebitda@Q1FY27': '₹2,468 cr: realisation +4%, levies +30%, sales +2%.',
  'sales@FY27E': 'GAM: 54 MT at ₹5,400; no HR-coil trading, so revenue barely grows.',
  'ebitda@FY27E': 'GAM: ₹1,975 a tonne of ore plus pellets and a little coal.',
  'capex@FY28E': 'GAM: ₹9,000 cr (guided ₹7,000-10,000 cr a year).',
  'pat@FY29E': 'GAM: depreciation and lower other income slow profit growth.',
};

module.exports = { risks, glossary, statementNotes };

// PG Electroplast report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./PGEL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, MULT, OWN, OWNB, ALT, rating, buyBelow, sellAbove, medTp, epsSep, sector, pc1, tpAt } = X;
const own = 1 - 0.23; // share of PBT kept after tax (FY28-29E)
const tpPerPp = pp => MULT.base * (F.sales[1] + F.sales[2]) / 2 * pp / 100 * own / F.shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good operator in a hard business; ${rating} on the house rule, with a regime-break flag`,
  blocks: [
    { callout: '**What you are buying:** India\'s largest outsourced maker of room ACs, with fast-growing washing machines, refrigerator and compressor plants about to start, a five-year record of keeping clients and a management team that builds plants on time. You are also buying an ~8% margin business that renegotiates its fee every season, depends on the weather and on a handful of brands\' sourcing choices, has produced no free cash flow in five years and whose FY26 profit leaned on incentives that end with FY27.' },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS. Against the stock's own history before the 2024 re-rating (13-20x) that is very expensive; against the period since (median ${n1(OWNB.med)}x) it is cheap. The house rule (${n1(OWN.med)}x × the ${pc1(sector)} sector move = ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}) gives {{dcf.tp|inr}}, far below the street median of ₹${n0(medTp)}; EV/EBITDA (₹${n0(X.mv('ev').value)}) and the DCF (₹${n0(X.mv('dcf').value)}) agree with the rule's direction. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Margins back to FY25 levels without incentives', 'Low-medium', `December-quarter price increases; Q4FY27 margin. Each 0.5pp of EBITDA margin in FY28-29E is worth ~₹${n0(tpPerPp(0.5))} a share at ${MULT.base}x`],
      ['Compressors work and lower AC costs', 'Medium', 'Mass production from Dec-2026/Jan-2027; second-line decision Apr-May-2027'],
      ['Refrigerators fill quickly', 'Medium', 'Anchor customer volumes; utilisation above 50% in FY28'],
      ['Working capital and cash flow normalise', 'Medium', 'Inventory below ₹1,000 cr outside the season; positive free cash flow in FY28'],
      ['A lower price', '–', `Below ~₹${n0(sellAbove)} the rule no longer gives SELL; below ~₹${n0(buyBelow)} it gives BUY`],
      ['The market keeps paying the post-2024 multiple', 'Medium', `The post-break window gives ${ALT.postBreak}x and ~₹${n0(tpAt(ALT.postBreak))}`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Another weak summer or channel overhang', 'Medium', 'FY26 showed it: RAC +9%, profit −33%, inventory 122 days'],
      ['Brands take AC production back in-house or switch suppliers', 'Medium', 'Brands built their own capacity under PLI; premium models stay in-house'],
      ['Copper and the rupee keep rising', 'Medium', 'Per-unit fees lag costs; FY26 forex loss ₹39 cr; ~250bp gross-margin hit in Q4FY26'],
      ['Incentives fall away', 'High (FY29)', 'White-goods PLI ends with FY27; FY26 incentives were 35% of operating EBITDA'],
      ['Start-up losses at new plants', 'Medium', 'Refrigerators and compressors both start in Q4FY27; management expects no first-year losses'],
      ['More equity issuance or promoter selling', 'Low-medium', 'Two QIPs in 15 months (2023-24) and a 5.3% promoter sale in May-2025'],
    ], source: 'GAM Research' } },
    { callout: `**How we would act:** ${rating} at ₹${n0(price)} with a {{dcf.tp|inr}} target, because that is what the house rule gives. We hold the view with an explicit caveat: the rule's ${MULT.base}x comes from a history in which the stock was a much smaller company valued at 13-20x; the market has paid 40-130x since 2024. If PG Electroplast restores a 9-10% margin and turns cash-positive, the post-break multiple (${ALT.postBreak}x) may be the better anchor; if FY27 disappoints like FY26, even ${MULT.base}x on our EPS will look generous.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Glossary', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], wide: [1], rows: [
      ['EMS', 'Electronics manufacturing services: making products to another company\'s brand for a fee'],
      ['OEM / ODM', 'OEM: the brand designs, the manufacturer builds. ODM: the manufacturer designs and owns the product, then sells it to the brand (stickier, higher margin)'],
      ['RAC / IDU / ODU', 'Room air conditioner; indoor unit and outdoor unit of a split AC'],
      ['PLI', 'Production Linked Incentive: a government payment of a percentage of incremental sales of eligible products made in India (here AC components, FY23-FY27)'],
      ['PSI-2019', 'Maharashtra\'s Package Scheme of Incentives 2019: a refund of state GST for qualifying investments'],
      ['BEE rating', 'Bureau of Energy Efficiency star rating; a change in the standard forces new models and pulls production forward'],
      ['QIP', 'Qualified institutions placement: a sale of new shares to institutional investors'],
      ['Channel inventory', 'Units sitting with brands, distributors and dealers that have not yet been sold to consumers'],
      ['Primary / secondary sales', 'Primary: brand to dealer; secondary: dealer to consumer'],
      ['Forward P/E', 'Share price ÷ next full fiscal year\'s EPS'],
      ['Sep-28E', 'The 12 months to September 2028: half FY28E plus half FY29E'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation; here operating profit excluding other income'],
      ['Regime break', 'A lasting change in how the market values a stock, which makes its long-run median multiple a poor guide'],
      ['DCF / FCFF', 'Discounted cash flow; free cash flow to the firm'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY22': '+58%: room-AC business scales in PG Technoplast and NGM (Supa).',
  'sales@FY23': '+94%: products ₹1,347 cr (₹546 cr in FY22).',
  'sales@FY25': '+77%: room ACs ₹3,009 cr (+128%), washing machines ₹448 cr (+43%).',
  'pat@FY25': '₹291 cr (company): record AC season; interest income on QIP cash.',
  'otherIncome@FY26': '₹55 cr: ₹47.5 cr interest on bank deposits (Dec-2024 QIP cash).',
  'sales@FY26': '+9%: washed-out AC season, GST-cut wait, LPG and truck shortages in March (~₹420 cr lost). Includes ₹135 cr of incentives.',
  'ebitdaMargin@FY26': '7.3% incl. ₹135 cr of incentives (₹91 cr PSI-2019 for FY22-25 investment); ~4.8% without them.',
  'pat@FY26': '₹194 cr (−33%); FY26 guidance was ~₹300 cr.',
  'capex@FY26': '₹785 cr: ~₹500 cr land and buildings (DMIC, Sri City, Supa, Kamargaon, Salarpur).',
  'cfo@FY26': '₹70 cr: inventory ₹1,601 cr, receivables ₹1,184 cr.',
  'sales@FY27E': 'RAC +27%, washing machines +35%, refrigerators from Q4FY27.',
  'ebitdaMargin@FY27E': 'Includes ~₹71 cr of PLI for FY26 performance (management); Q1FY27 7.3% with none.',
  'sales@FY28E': 'First full year of refrigerators (~₹750 cr with compressors) and the new washing-machine plant.',
  'ebitdaMargin@FY29E': 'White-goods PLI ended with FY27.',
  'pat@Q2FY26': '₹3 cr: RAC revenue ₹131 cr (−45%) as buyers waited for the GST cut.',
  'sales@Q3FY26': '+46%: pre-buying before the BEE rating change (RAC +80.5%).',
  'sales@Q4FY26': '−10%: LPG shortage stopped Supa ~2 weeks; ~₹420 cr of revenue lost.',
  'sales@Q1FY27': '+35%: RAC volume +20-22%, price +10-12%; washing machines +67%.',
};

module.exports = { risks, glossary, statementNotes };

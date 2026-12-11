// Jindal Saw report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./JINDALSAW.ctx');
const { n0, n1, n2, price, evMULT, EVS, EVB, ALT, rating, buyBelow, sellAbove, medTp, ebSep, evSector, pc1, tpAt, evAtPrice, streetEbView, F, shares } = X;
const tpPerPp = pp => Math.round(evMULT.base * (F.sales[1] + F.sales[2]) / 2 * pp / 100 / shares);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a real franchise in a down-cycle, priced for the up-cycle; ${rating}`,
  blocks: [
    { callout: '**What you are buying:** India\'s broadest pipe maker, with integrated DI pipe capacity of over a million tonnes across India and Abu Dhabi, approved SAW and seamless mills, a 1.78 Mt order book, an AA credit rating and new plants coming in the Gulf. You are also buying a business whose operating margin has halved in five quarters (16-18% in FY25 to 8.8% in Q1FY27), whose largest home market (DI water pipe) is in surplus, whose exports are frozen by a war it cannot influence, and which is about to add ~₹3,000 cr of term debt to build in a crowded region.' },
    { callout: `**What you are paying:** ${n1(evAtPrice)}x our Sep-28E EBITDA, against a ${n1(EVS.med)}x median forward EV/EBITDA since 2021. The house rule (${n1(EVS.med)}x × the ${pc1(evSector)} steel-pipe peer move = ${evMULT.base}x Sep-28E EBITDA of ₹${n0(ebSep.base)} cr, less net debt) gives {{dcf.tp|inr}}; P/E and the DCF agree within ~₹40. Today's price needs either the street's full recovery (~₹${n0(streetEbView)} at our multiple on Arihant-type EBITDA) or the ${n1(EVB.med)}x the market has paid since the fall (~₹${n0(tpAt(ALT.postBreak))}).` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Gulf shipping reopens and the 0.6 Mt Saudi order ships', 'Medium', `Each 1pp of FY28-29E EBITDA margin is worth ~₹${tpPerPp(1)} a share at ${evMULT.base}x`],
      ['Jal Jeevan Mission 2.0 funds reach states; DI prices firm', 'Low-medium', 'Monthly fund releases; DI volume commentary'],
      ['Seamless back to 70-80 kt a quarter', 'Medium', 'Q3-Q4FY27 volumes after the API reinstatement'],
      ['A favourable NTPC ruling for Jindal ITF', 'Low-medium', 'Award ₹1,891 cr + interest; Jindal Saw owns 56.42% of ITF; outside holders, incl. a related party, 43.58%'],
      ['The share price itself', '–', `On a {{dcf.tp|inr}} target the rule gives BUY below ~₹${n0(buyBelow)}, HOLD up to ~₹${n0(sellAbove)} and SELL above`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['MENA disruption lasts into FY28', 'Medium', 'Bear case: growth −5pp, margin −2pp; target {{scen.bear.tp|inr}}'],
      ['DI over-capacity persists; price war in state tenders', 'High', 'Margins stay near 10% even with volumes'],
      ['Abu Dhabi and Saudi cost overruns or slow ramp-up', 'Medium', 'Debt rises before profit; ~50% utilisation in year one (management)'],
      ['Jindal ITF loses the appeal', 'Medium', 'Write-down of ITF\'s assets; group guarantees and support'],
      ['FX and freight', 'Medium', 'Rupee moves hit finance cost (₹48 cr in Q4FY26); freight on delivered contracts'],
      ['Governance: related-party dealings, family succession', 'Low-medium', 'No Group CEO since Jul-2025; limited disclosure'],
    ], source: 'GAM Research' } },
    { callout: `**How we would act:** ${rating} at ₹${n0(price)} with a {{dcf.tp|inr}} target, because that is what the house rule gives and the cross-checks agree. We flag that the rule leans on FY23-25 dates when the market paid little for what turned out to be peak earnings; the since-April-2025 window and the street (median ₹${n0(medTp)}) are kinder, and Gulf peace would move the shares fast. But at ₹${n0(price)} the stock already discounts most of that recovery while Q1FY27 earned an 8.8% margin; we would look again nearer ₹${n0(buyBelow)}, or once exports have actually resumed.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Glossary', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], wide: [1], rows: [
      ['SAW / LSAW / HSAW', 'Submerged-arc welded pipe: longitudinal (one straight seam, from plate) or helical/spiral (from coil); large pipes for oil, gas and water lines'],
      ['DI pipe', 'Ductile-iron pipe, cast from molten iron; used for drinking water and sewage'],
      ['Seamless / OCTG', 'Pipe pierced from a solid billet with no weld; oil-country tubular goods are casing and tubing for oil and gas wells'],
      ['API monogram', 'American Petroleum Institute licence to mark pipe as made to its standards; needed for most oil and gas tenders'],
      ['Jal Jeevan Mission (JJM)', 'India\'s programme to bring tap water to every rural home; the main buyer of DI pipe through state projects'],
      ['Job-work order', 'The buyer supplies the steel; Jindal Saw earns a conversion fee for making the pipe'],
      ['Pellets', 'Iron-ore fines rolled into balls and fired; a blast-furnace feed'],
      ['Order book', 'Value of contracted orders not yet shipped'],
      ['Minorities (NCI)', 'The share of a subsidiary owned by outsiders; negative here because Jindal ITF has losses'],
      ['EV / EV/EBITDA', 'Enterprise value = market value of equity plus net debt; divided by operating profit before depreciation'],
      ['Forward multiple / Sep-28E', 'Price (or EV) ÷ next full fiscal year\'s earnings; Sep-28E = half FY28E plus half FY29E'],
      ['Trough year', 'A year whose earnings are below half the best of the previous three; left out of the multiple history'],
      ['Regime break', 'A lasting change in earnings or valuation that makes a long-run median a poor guide'],
      ['DCF / FCFF / WACC', 'Discounted cash flow; free cash flow to the firm; weighted average cost of capital'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY23': '+34%: Jal Jeevan Mission DI orders and higher steel prices.',
  'ebitdaMargin@FY23': '9.4%: the last low before the boom.',
  'sales@FY24': '+17%: DI water boom plus Middle East exports; Sathavahana plant added.',
  'pat@FY24': '₹1,677 cr: margin 15.9%, the cycle peak begins.',
  'pat@FY25': '₹1,738 cr after a ₹235 cr deferred-tax reversal at Jindal ITF (~₹179 cr to owners).',
  'sales@FY26': '−14%: Indian revenue −20% (JJM payments); MENA shipments stopped from Mar-2026.',
  'ebitdaMargin@FY26': '12.5% incl. a ₹156 cr Jindal ITF write-off (13.3% before it).',
  'pat@FY26': '₹973 cr to owners incl. a ₹133.5 cr tax refund for earlier years.',
  'capex@FY27E': 'India ₹550 cr plus ~₹800 cr for the Abu Dhabi seamless plant.',
  'capex@FY28E': 'Peak Abu Dhabi spending (~₹1,400 cr).',
  'ebitdaMargin@FY28E': 'Partial export restart; below FY24-25 (16-17%).',
  'ebitdaMargin@Q2FY26': 'Includes the ₹147 cr Jindal ITF write-off (quarterly).',
  'sales@Q4FY26': 'All MENA shipments suspended from 1-Mar-2026.',
  'ebitdaMargin@Q1FY27': '8.8%: exports frozen, API suspension until mid-June, weak DI.',
  'pat@Q4FY25': '₹291 cr to owners after the Jindal ITF deferred-tax reversal.',
};

module.exports = { risks, glossary, statementNotes };

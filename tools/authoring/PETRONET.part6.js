// Petronet LNG report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./PETRONET.ctx');
const { projectsDcf } = require('./PETRONET.proj');
const { F, AS, n0, n1, price, MULT, FM, rating, buyBelow, sellAbove, epsSep, atPe, fwdNow, sepNow, medTp, ruleText } = X;
const PJ = projectsDcf(X);
const perTurn = Math.round(epsSep.base * 10) / 10, per50 = Math.round(50 * AS.build.ebitdaPerMmbtu[1] / 10), perRupee = Math.round(AS.build.volume[1] / 10);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: ${rating}. A good terminal, but flat earnings and a large unproven project`,
  blocks: [
    { callout: '**What you are buying:** India\'s best LNG terminal (Dahej, now 22.5 mmtpa), an under-used one (Kochi), a contracted toll that has risen ~5% a year, a ₹10 dividend, and from FY29 a ₹20,685 cr propylene/polypropylene plant whose returns nobody outside the company can check. Qatar, the main supplier, has been on force majeure since March-2026.' },
    { callout: `**What you are paying:** ${n1(fwdNow)}x FY28E and ${n1(sepNow)}x Sep-28E EPS, slightly above the stock's own ${n1(FM.median)}x median, while gas peers trade below theirs. The house rule gives ${MULT.base}x and {{dcf.tp|inr}} ({{dcf.upside|chg}}), so the rating is ${rating}. The street's median target is ₹${n0(medTp)}; the gap is that the street expects EPS of ~₹28-34 in FY28E and we expect ₹{{F.eps.1|n1}}, and that a DCF gives credit for petchem that P/E does not until it earns (₹${n0(PJ.byFactor[0])}-${n0(PJ.byFactor[1])} in our projects-adjusted DCF).` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Qatar force majeure lifted and lost cargoes made up in FY27', 'Medium', 'QatarEnergy\'s monthly declarations; Strait of Hormuz traffic'],
      ['2028 re-contracting at or above the current Dahej tariff', 'Medium', 'Announcement of the new regas agreements (management: 2-3 quarters)'],
      ['Kochi-Bengaluru pipeline commissioned; Kochi above 35%', 'Medium', 'GAIL\'s pipeline progress; Kochi TBTU'],
      ['Disclosure of petchem economics (propane contracts, PP offtake, IRR)', 'Low-Medium', 'Board approvals, analyst meets'],
      ['New tolling customers fill the 5 mmtpa expansion', 'Medium', 'Dahej utilisation on 22.5 mmtpa'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Dahej tariff cut at the 2028 renewal', 'Medium', `A 5% cut on ~${AS.build.volume[2]} TBTU at ~₹72 ≈ ₹${n0(AS.build.volume[2] * 72 * 0.05 / 10)} cr of EBITDA (~₹${n1(AS.build.volume[2] * 72 * 0.05 / 10 * 0.748 / 150)} of EPS)`],
      ['Force majeure lasts into FY28', 'Medium', `Each 50 TBTU ≈ ₹${n0(per50)} cr of EBITDA`],
      ['Petchem overruns, delays or losses at start-up', 'Medium', 'Depreciation (~₹830 cr a year) and interest start before profits; ROE falls further'],
      ['Spot LNG collapses (trading and inventory gains reverse)', 'Medium', 'Q1FY27 had ₹494 cr of such gains'],
      ['Use-or-pay dues not recovered', 'Low-Medium', '₹413 cr net receivable at Mar-26'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On the rule, BUY below ~₹${n0(buyBelow)} and SELL above ~₹${n0(sellAbove)}.** At ₹${n0(price)} the stock is above the SELL line.`,
      `**Biggest swing factors:** the multiple (each 1x ≈ ₹${n1(perTurn)} a share) and EBITDA per mmBtu (each ₹1 ≈ ₹${n0(perRupee)} cr of FY28E EBITDA, ~₹${n1(perRupee * 0.748 / 150)} of EPS).`,
      '**What would change our view:** Qatar back and Dahej re-contracted without a tariff cut (our bull case), or evidence that petchem will earn at least its cost of capital, which would make the DCF the better guide.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Volume FY21 → FY26', v: '896 → 901 TBTU', d: 'no growth in five years' },
      { k: 'EBITDA per mmBtu Q1FY27', v: '₹74', d: '~₹50 without trading and inventory gains' },
      { k: 'Capex FY27-29E', v: `₹${n0(F.capex.reduce((s, x) => s + x, 0))} cr`, d: 'vs ₹11,422 cr of cash at Mar-26' },
      { k: 'P/E Sep-28E', v: `${n1(sepNow)}x`, d: `own median since 2021: ${n1(FM.median)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['LNG / RLNG', 'Liquefied natural gas (gas cooled to −162°C for shipping); re-gasified LNG, the gas sent into pipelines after the terminal warms it up.'],
      ['Regasification (regas) tariff', 'The fee per mmBtu a terminal charges for unloading, storing and re-gasifying LNG.'],
      ['Tolling / third-party volume', 'LNG a customer imports itself and only pays the regas tariff on.'],
      ['Sales volume (back-to-back)', 'LNG Petronet buys under its Qatar contract and sells on to GAIL, IOC and BPCL at the same terms plus the tariff.'],
      ['TBTU / mmBtu / mmtpa / MMT', 'Trillion and million British thermal units (energy); million tonnes per annum (capacity); million tonnes. About 51.8 TBTU = 1 MMT.'],
      ['Use-or-pay', 'A charge customers pay when they do not use the terminal capacity they booked.'],
      ['Take-or-pay', 'A buyer\'s obligation to pay for contracted gas whether or not it takes it.'],
      ['Force majeure (FM)', 'A contract clause excusing a party from delivering when events beyond its control (here, the closure of the Strait of Hormuz) stop it.'],
      ['FOB / DES', 'Free on board (buyer ships the cargo) vs delivered ex-ship (seller delivers it to the buyer\'s terminal).'],
      ['PDH-PP', 'Propane dehydrogenation (turning propane into propylene) and polypropylene (the plastic made from propylene).'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['DCF / Ke', 'Discounted cash flow valuation; Ke is the cost of equity used to discount future cash.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '−27%: LNG prices fell in the pandemic; revenue is a pass-through.',
  'sales@FY22': '+66%: LNG prices rose.',
  'sales@FY23': '+39%: spot LNG spiked after the Russia-Ukraine war.',
  'ebitda@FY23': '−8%: Dahej at 78% as high prices cut imports.',
  'ebitda@FY24': '+7%: Dahej back to 96%; ₹610 cr use-or-pay billed.',
  'ebitda@FY25': '+6%: record 934 TBTU; ₹295 cr impairment (use-or-pay provisions).',
  'sales@FY26': '−15%: lower LNG prices; Qatar stopped in March.',
  'otherIncome@FY26': '₹861 cr: ₹746 cr interest on deposits; JV share (₹103 cr) is below tax.',
  'capex@FY26': '₹2,519 cr: Dahej expansion, petchem, third jetty.',
  'ebitda@Q4FY26': '₹1,861 cr: ₹496 cr net use-or-pay reversal + ₹213 cr trading/inventory gains.',
  'sales@Q1FY27': '−53%: almost no Qatari gas sold; customers paid only the toll.',
  'ebitda@Q1FY27': '₹1,535 cr: ₹301 cr trading + ₹193 cr inventory gains.',
  'sales@FY27E': 'GAM: Qatar back for about a quarter.',
  'otherIncome@FY28E': 'GAM: cash spent on petchem; interest income falls.',
  'capex@FY27E': 'GAM: petchem ~₹7,500 cr, jetty, Gopalpur.',
  'dep@FY29E': 'GAM: petchem starts depreciating.',
};

module.exports = { risks, glossary, statementNotes };

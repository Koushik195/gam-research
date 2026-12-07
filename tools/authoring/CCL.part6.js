// CCL Products report, part 6: glossary and statement notes.
const X = require('./CCL.ctx2');
const { n0, n1, F, AS, SEGF, epsRep, epsCagrFwd, pc1, SET_PE, C, INT, VB } = X;

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Green coffee', 'Raw, unroasted coffee beans: CCL\'s main raw material (~65% of revenue)'],
      ['Robusta, arabica', 'The two main coffee species. Robusta is cheaper and hardier (Vietnam, Brazil, India, Indonesia, Uganda) and is the main bean in instant coffee; arabica is milder and dearer'],
      ['Instant (soluble) coffee', 'Coffee brewed into an extract and dried into powder or granules that dissolve in water'],
      ['Spray-dried, agglomerated, freeze-dried', 'Spray-dried: extract sprayed into hot air (powder, cheapest). Agglomerated: spray-dried powder clumped into granules. Freeze-dried: extract frozen and dried under vacuum (best aroma; 30-40% more EBITDA per kilo for CCL)'],
      ['Private label / B2B', 'Coffee CCL makes for other companies to sell under their own brands, or sells in bulk to brands and food-service buyers'],
      ['B2C', 'CCL\'s own consumer brands: Continental Coffee in India, Percol in the UK'],
      ['Cost-plus pricing, back-to-back buying', 'CCL fixes a price per kilo of instant coffee when it signs a contract and buys the matching green coffee at once, so coffee-price moves pass into revenue rather than margin per kilo'],
      ['EBITDA per kilo', 'EBITDA divided by tonnes sold: the profit measure for a cost-plus business (~₹140 in FY26)'],
      ['FOB, CIF', 'Shipping terms. FOB (free on board): the buyer pays freight. CIF (cost, insurance, freight): the seller pays; ~30% of CCL\'s exports'],
      ['ICO, I-CIP', 'International Coffee Organization; its composite indicator price (I-CIP) and group indicators (e.g. Robustas) in US cents per pound'],
      ['EOU, SEZ', 'Export-oriented unit and special economic zone: Indian export-plant regimes with customs and tax benefits'],
      ['Section 122 / Section 301', 'US trade laws used for tariffs after the Supreme Court struck down the IEEPA tariffs in Feb-2026: a 150-day 10% surcharge (Section 122), then 10% duties on India and others (Section 301, from 24-Jul-2026)'],
      ['El Niño', 'A Pacific weather pattern that tends to bring drought to Vietnam and Indonesia and can lift robusta prices'],
      ['Net debt (company vs ours)', `Company: borrowings − cash (₹${n0(C.netDebt.rows.find(r => r.at === 'Mar-26').net)} cr at Mar-26). Ours (model): borrowings incl. leases − cash and investments (₹${n0(-X.netCash26)} cr)`],
      ['Forward P/E', 'Share price ÷ the next full year\'s EPS; the house median uses every 5th weekly close since April 2021'],
      ['Sector factor', `How far the FMCG set's P/E multiples at the as-of date sit from their own five-year medians (${pc1(SET_PE)}); applied to the stock's own median`],
      ['Thin-peer-set rule', 'When a company has no (or only one) listed peer with a usable five-year history, the base uses the sector set\'s move for names outside it'],
      ['Trough rule', 'Forward years whose EPS was a loss or below half the best of the previous three years are left out of the median; CCL has none'],
      ['Sep-28E EPS', 'Half of FY28E and half of FY29E EPS: the forward earnings at the end of our 12-month horizon'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY23': '+42%: new capacity and higher coffee prices.',
  'eps@FY24': '−12%: depreciation ₹64 → ₹98 cr and interest ₹34 → ₹78 cr as the expansion and dear coffee came before the volume.',
  'interest@FY24': 'More than doubled: working capital at record coffee prices plus capex debt.',
  'cfo@FY24': '₹55 cr: inventory and receivables built at record coffee prices.',
  'capex@FY24': '₹513 cr: peak of the 55,000 → 77,000 t expansion (Vietnam to 36,000 t, Indian lines).',
  'interest@FY25': 'Flattered by ~₹25-30 cr capitalised on the Vietnam build (CFO).',
  'sales@FY26': '+43.5%: ~18-20% volume plus ~20-25% coffee price; B2C ₹440 cr (+47%).',
  'ebitdaMargin@FY26': '16.5%: lower % on dearer coffee; includes a ₹78 cr FX gain inside other expenses (₹20 cr in FY25).',
  'dep@FY26': '+54%: Vietnam expansion and Indian lines capitalised.',
  'cfo@FY26': '₹858 cr: working-capital release (cash cycle 246 → 166 days); not repeatable per the CFO.',
  'pat@FY26': '+25%; tax 16% (Vietnam exempt; Indian tax on a ₹163 cr dividend from Ngon).',
  'sales@Q4FY26': '+46% YoY: volume ~18-20% plus coffee prices.',
  'ebitda@Q4FY26': 'EBITDA per kilo ~₹130 on a weaker mix (~₹135-140 in Q3).',
  'sales@Q1FY27': '+14%: volume ~+20%, realisation ~−6% as green coffee eased.',
  'interest@Q1FY27': '₹29 cr vs ₹34 cr: net debt ₹963 cr at Jun-26.',
  'pat@Q1FY27': '+61%: EBITDA +22%, interest −15%, tax ~9.5%.',
  'sales@FY27E': `GAM: B2B volume +${VB.volumeGrowth[0]}%, realisation ${VB.realisationChange[0]}%; B2C +${AS.segments[1].growth[0]}%.`,
  'ebitdaMargin@FY27E': `EBITDA per kilo flat (guidance); B2C at ${AS.segments[1].marginPct[0]}%.`,
  'interest@FY27E': `Built on the debt path: borrowings incl. leases ₹${n0(INT[0].debt)} cr at Mar-27E.`,
  'eps@FY27E': `₹${n1(F.eps[0])} (+${n1((F.eps[0] / epsRep[2026] - 1) * 100)}%); tax ${AS.taxRate[0]}%.`,
  'eps@FY28E': `₹${n1(F.eps[1])}: volume +${VB.volumeGrowth[1]}%, EBITDA per kilo +${VB.ebitdaPerKgChange[1]}%, interest ₹${n0(AS.interest[1])} cr.`,
  'capex@FY29E': `₹${AS.capex[2]} cr: our assumption for a brownfield block as utilisation nears 85-90% (not guided).`,
  'eps@FY29E': `₹${n1(F.eps[2])}; ~${n1(epsCagrFwd)}% a year FY26-29E.`,
};

module.exports = { glossary, statementNotes };

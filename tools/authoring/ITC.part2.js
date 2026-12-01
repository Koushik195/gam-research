// ITC report, part 2: what the company does; history and corporate actions.
const X = require('./ITC.ctx');
const { C, n0, n1, ann, SA } = X;
const f26 = ann('FY26'), segTot = f26.cigEbit + f26.fmcgEbit + f26.agriEbit + f26.paperEbit + f26.othEbit;
const sh = v => Math.round(v / segTot * 1000) / 10;
const netRev26 = f26.cigNet + f26.fmcgRev + f26.agriRev + f26.paperRev + f26.othRev;

const business = {
  id: 'business', nav: 'What ITC does', kicker: 'The business', title: `Five businesses, one profit engine: cigarettes make ${sh(f26.cigEbit)}% of segment profit on ${Math.round(f26.cigNet / netRev26 * 100)}% of segment revenue`,
  blocks: [
    { p: `ITC Ltd (Kolkata; incorporated in 1910) reports five segments. **FMCG-Cigarettes** sells across every length and price point under Gold Flake, Classic, Navy Cut, Bristol, Scissors, Flake, Players and others, plus Surya Nepal (61% owned) in Nepal. **FMCG-Others** is branded packaged foods (Aashirvaad atta, Sunfeast biscuits, Bingo! snacks, YiPPee! noodles, dairy, frozen foods, and the digital-first brands Yoga Bar, 24 Mantra, Mother Sparsh, Prasuma), personal care (Fiama, Savlon, Engage, Nimyle), Classmate notebooks and Mangaldeep agarbattis: >₹37,000 cr of consumer spend (FY26). **Agri Business** buys and processes leaf tobacco (for ITC and for export), wheat (for Aashirvaad and trading), spices, coffee and other crops, and makes nicotine products at ITC IndiVision (Mysuru). **Paperboards, Paper & Packaging** runs mills including Bhadrachalam (India's largest integrated paper plant, per ITC) and Kovai, and now Century Pulp and Paper (4.8 lakh tpa), plus a packaging business that also prints cigarette cartons. **Others** is ITC Infotech (IT services), ITC Grand Central (Mumbai) and the new Fresh Food (cloud kitchen) business. The hotels business was demerged into ITC Hotels on 1-Jan-2025; ITC keeps 39.85%.` },
    { pair: [
      { type: 'hbar', title: 'Share of FY26 segment profit (EBIT)', unit: '% of the five segments\' EBIT (consolidated)', x: ['Cigarettes', 'FMCG-Others', 'Agri', 'Paper', 'Others'], series: [{ name: 'Share', values: [sh(f26.cigEbit), sh(f26.fmcgEbit), sh(f26.agriEbit), sh(f26.paperEbit), sh(f26.othEbit)], fmt: 'pct' }], labels: 'all', highlight: 'Cigarettes', source: 'AR FY26 note 31' },
      { type: 'hbar', title: 'EBIT margins: cigarettes ~69%, the rest 7-13%', unit: 'FY26 segment EBIT ÷ revenue (%); cigarettes on net revenue', x: ['Cigarettes', 'FMCG-Others', 'Agri', 'Paper', 'Others'], series: [{ name: 'Margin', values: [f26.cigEbit / f26.cigNet, f26.fmcgEbit / f26.fmcgRev, f26.agriEbit / f26.agriRev, f26.paperEbit / f26.paperRev, f26.othEbit / f26.othRev].map(v => Math.round(v * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'AR FY26 note 31; GAM (cigarette net revenue on the on-sales basis)' },
    ] },
    { exhibit: { type: 'table', title: 'Segments at a glance (consolidated, ₹ crore)', head: ['Segment', 'FY21 revenue', 'FY26 revenue', 'CAGR', 'FY26 EBIT', 'EBIT margin', 'Share of EBIT', 'Main brands / assets'], wide: [7], rows: [
      ['FMCG-Cigarettes (net of excise)', n0(ann('FY21').cigNet), n0(f26.cigNet), `${n1((Math.pow(f26.cigNet / ann('FY21').cigNet, 0.2) - 1) * 100)}%`, n0(f26.cigEbit), `${n1(f26.cigEbit / f26.cigNet * 100)}%`, `${sh(f26.cigEbit)}%`, 'Gold Flake, Classic, Navy Cut, Bristol, Scissors; Surya Nepal'],
      ['FMCG-Others', n0(ann('FY21').fmcgRev), n0(f26.fmcgRev), `${n1((Math.pow(f26.fmcgRev / ann('FY21').fmcgRev, 0.2) - 1) * 100)}%`, n0(f26.fmcgEbit), `${n1(f26.fmcgEbit / f26.fmcgRev * 100)}%`, `${sh(f26.fmcgEbit)}%`, 'Aashirvaad, Sunfeast, Bingo!, YiPPee!, Classmate, Savlon, Yoga Bar'],
      ['Agri Business (incl. inter-segment)', n0(ann('FY21').agriRev), n0(f26.agriRev), `${n1((Math.pow(f26.agriRev / ann('FY21').agriRev, 0.2) - 1) * 100)}%`, n0(f26.agriEbit), `${n1(f26.agriEbit / f26.agriRev * 100)}%`, `${sh(f26.agriEbit)}%`, 'Leaf tobacco, wheat, spices, coffee; ITC IndiVision (nicotine)'],
      ['Paperboards, Paper & Packaging', n0(ann('FY21').paperRev), n0(f26.paperRev), `${n1((Math.pow(f26.paperRev / ann('FY21').paperRev, 0.2) - 1) * 100)}%`, n0(f26.paperEbit), `${n1(f26.paperEbit / f26.paperRev * 100)}%`, `${sh(f26.paperEbit)}%`, 'Bhadrachalam, Kovai and other mills; Century Pulp (from Aug-26)'],
      ['Others', n0(ann('FY21').othRev), n0(f26.othRev), `${n1((Math.pow(f26.othRev / ann('FY21').othRev, 0.2) - 1) * 100)}%`, n0(f26.othEbit), `${n1(f26.othEbit / f26.othRev * 100)}%`, `${sh(f26.othEbit)}%`, 'ITC Infotech, ITC Grand Central, Fresh Food'],
    ], source: 'AR FY22 note 29, AR FY26 note 31; cigarette net revenue = segment revenue less consolidated excise (FY26 on the on-sales basis)' } },
    { callout: `**So what:** ITC is still a cigarette company that owns other businesses, not an FMCG company that happens to sell cigarettes. Even after the tax shock, cigarettes are ~${Math.round(X.cigShare(0))}% of our FY27E segment EBIT. Any valuation that blends ITC into the FMCG sector multiple misses this; any that ignores the ₹${n0(f26.fmcgRev)} cr FMCG business misses the other part.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: tax shocks, a hotel demerger, BAT selling down and a turn to acquisitions',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and events that changed the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['FY13-FY17', 'Steep increases in cigarette excise and state VAT', 'Legal volumes fell for several years; illicit trade grew (ITC); the template for today\'s risk'],
      ['Jul-2017', 'GST: cigarettes at 28% plus compensation cess (5% + ₹2,076-4,170 per 1,000 sticks)', 'Cess outside revenue; basic excise unchanged for seven years; a long period of broadly stable tax followed'],
      ['FY20-FY26', 'Volumes recover; FMCG-Others scales up; ICMLs (12 integrated food plants) built', 'Cigarette EBIT ₹13,498 cr (FY21) to ₹22,246 cr (FY26)'],
      ['Mar-2024 / May-2025', 'BAT sells 3.5% and then ~2.5% of ITC by block trades', 'BAT ~23.1%; no change to the business; a supply overhang'],
      ['1-Jan-2025', 'Hotels demerged into ITC Hotels (1 share per 10 ITC shares); ITC keeps 39.85%', 'Revenue −~₹3,100 cr; ₹15,129 cr pre-tax exceptional gain in FY25; ITC Hotels becomes an associate'],
      ['FY26', 'Sresta (24 Mantra) acquired; stakes in Mother Sparsh and Ample Foods (Prasuma)', 'Small; adds to FMCG growth, slight margin drag'],
      ['1-Feb-2026', 'Compensation cess abolished; GST 40% on retail price; new specific excise (₹2,050-8,500 per 1,000 sticks)', 'Tax incidence +~35%; Q1FY27 cigarette EBIT −35% (standalone)'],
      ['1-Apr-2026', 'Sproutlife (Yoga Bar) becomes a subsidiary', '₹406 cr remeasurement gain (exceptional) in Q1FY27; losses consolidated'],
      ['1-Aug-2026', 'Century Pulp and Paper acquired (up to ₹3,500 cr, slump sale)', '+~₹3,000 cr a year of paper revenue; cash outflow; margins undisclosed'],
    ], source: 'Company filings and decks; CBIC press release (17-Jul-2017); NSE filing (1-Aug-2026); press (BAT block trades)' } },
    { p: 'Two lessons from this history matter for the valuation. First, every big cigarette tax increase has been followed by price increases that restored ITC\'s profit per stick, but volumes took years to recover when the increases were large and repeated (FY13-FY17). The Feb-2026 change is the largest single step since GST. Second, the hotels demerger changed the comparison base: we restate ITC\'s P/E history so that price and earnings both include hotels before Jan-2025 and both exclude the distributed 60% after (valuation chapter).' },
  ],
};

module.exports = { business, history };

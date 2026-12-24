// Ratnamani report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./RATNAMANI.ctx');
const { C, SA } = X;

const business = {
  id: 'business', nav: 'What the company does', kicker: 'The business', title: 'India\'s largest maker of high-end stainless tubes and pipes, a large carbon-steel pipe mill, and two fast-growing subsidiaries',
  blocks: [
    { p: 'Ratnamani makes two very different kinds of pipe. **Stainless steel and alloy tubes and pipes** (seamless and welded, in stainless, duplex, nickel alloys and titanium) go inside refineries, petrochemical and fertiliser plants, LNG terminals, power-plant condensers and boilers, nuclear plants and aircraft. These are small-tonnage, high-specification products sold against approvals that take years to earn; plants are at Chhatral and Indrad in Gujarat. **Carbon-steel welded pipes** (spiral/HSAW, longitudinal LSAW, HFW and CSAW) carry oil, gas and water over long distances; they are high-tonnage, tender-driven products made at Kutch in Gujarat and, since FY26, Odisha. The company does not disclose revenue by product; management says stainless sales were flat in FY26 while carbon-steel volumes fell (18-May-2026 call).' },
    { p: 'Two acquisitions/JVs now matter. **Ravi Technoforge** (Rajkot; 75%) forges bearing rings and gear blanks for bearing and auto makers; 35-40% is exported directly. **Ratnamani Finow Spooling Solutions** (Kutch; 51%, with Technoenergy AG/FINOW of Germany) cuts, bends and welds pipe into ready-to-install "spools" for nuclear, power and process plants; management calls it the only NPCIL-approved spool facility in India. A third, **Ratnamani Middle East** (75%, with SESCO of the Tamimi group), is building a cold-finished stainless seamless plant in Dammam, Saudi Arabia.' },
    { exhibit: { type: 'table', title: 'The businesses in FY26', head: ['Business', 'Entity', 'FY26 revenue (₹ cr)', 'What it is'], wide: [3], rows: [
      ['Stainless and alloy tubes and pipes', 'Ratnamani (standalone)', '3,689 (both product lines; 37% exported)', 'Seamless (extruded) and welded; nickel alloy, titanium; order book ₹531 cr at 1-May-2026'],
      ['Carbon-steel welded pipes', 'Ratnamani (standalone)', 'incl. above', 'HSAW, LSAW, HFW, CSAW; coating; order book ₹1,631 cr at 1-May-2026'],
      ['Bearing rings and forgings', 'Ravi Technoforge (75%)', '377', 'Precision forged and turned rings; new hot-forming line for auto parts (Dec-2026)'],
      ['Pipe spools and hangers', 'Ratnamani Finow Spooling (51%)', '390', 'Nuclear, power and process piping; plant expanding from 1,400 t to 4,000 t (Dec-2026)'],
      ['Cold-finished seamless, Saudi Arabia', 'Ratnamani Middle East (75%)', '–', 'Under construction; production now shown for Mar-2028'],
      ['Distribution', 'Ratnamani Trade EU AG (100%), Ratnamani Inc (USA), UAE', 'small', 'Stocking and marketing of Ratnamani\'s stainless products'],
    ], source: 'Annual Report FY26 (MD&A; Board\'s report section 23); Q4FY26 call (18-May-2026); Q1FY27 presentation (7-Aug-2026)' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: a family-run pipe maker that has added forgings, spools and a Saudi plant in four years',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'What happened', 'Impact'], wide: [1, 2], rows: [
      ...C.corporateActions.map(r => [r[0], r[1], {
        'Oct-2022 to Aug-2024': 'Added ₹284 cr (FY25) and ₹377 cr (FY26) of revenue; 25% minority',
        FY23: 'EPS history restated for the bonus (Screener figures are bonus-adjusted)',
        'Sep-2023': 'Revenue ₹56 cr (FY25) to ₹390 cr (FY26); 49% of profit goes to the partner',
        'Dec-2024 / Sep-2025': 'European stocking arm; small',
        '21-Oct-2024': 'Ownership structure only; promoter holding unchanged at 59.77%',
        'Apr/Aug-2025': 'Part of the ₹820 cr subsidiary and JV capex; revenue from FY28 at the earliest',
        '24-Aug-2026': 'Order book of RFSS rises ~5x; the stock rose 14.6% intraday',
      }[r[0]] || '–']),
    ], source: 'Annual Report FY26; HDFC Sky report of the 24-Aug-2026 exchange disclosure' } },
    { callout: '**Pattern:** the Sanghvi family has run the company conservatively for four decades: no debt in the parent, steady dividends and organic capacity. The recent moves (bearing rings, spools, Saudi Arabia) are small, sensible adjacencies, but they come with partners, so a growing share of group profit now belongs to minorities.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Demand: process-industry and energy capex for stainless, pipelines and water for carbon steel; FY26-27 is a soft patch',
  blocks: [
    { p: 'Stainless tubes and pipes follow capex in refineries, petrochemicals, fertilisers, LNG, power and, increasingly, nuclear (management cites India\'s 100 GW nuclear target by 2047 and 4,000-5,000 t of spools per 1 GW plant). Carbon-steel line pipe follows oil and gas pipelines, city gas and water schemes. FY26 was weak on both: domestic water projects (Jal Jeevan Mission) slowed on funding, and the Middle East conflict delayed export dispatches and new orders. Management says enquiries are improving and expects Middle East oil and gas reconstruction and new Gulf pipelines to add demand, but on 7-Aug-2026 it still described demand as subdued.' },
    { exhibit: { type: 'table', title: 'Demand pools and what they mean for Ratnamani', head: ['Market', 'Driver', 'State at Sep-2026', 'Ratnamani exposure'], wide: [1, 2], rows: [
      ['Process industries, India', 'Refinery, petrochemical, fertiliser expansions', 'Steady; carbon-steel process pipe "close to target" in FY26', 'Stainless and CS process pipe'],
      ['Exports', 'Middle East oil and gas, Europe, US', 'Disrupted by the Middle East conflict; 16-20% of exports tied to the region (MNCL)', '37% of standalone revenue; Saudi plant from FY28'],
      ['Water, India', 'Jal Jeevan Mission, irrigation', 'Weak: funding constraints; water ₹300-400 cr of the book (May-2026)', 'HSAW pipes'],
      ['Oil and gas pipelines', 'National gas grid, city gas, Gulf pipelines', 'Domestic execution subdued; Gulf enquiries rising', 'LSAW, HSAW; first sour-service orders'],
      ['Nuclear and power', 'NPCIL fleet build-out; thermal and nuclear', 'Growing; US$400-500 mn spool bids (May-2026)', 'RFSS spools; condenser and boiler tubes'],
      ['Bearings and auto', 'Bearing makers\' exports, auto drivetrain', 'Growing', 'Ravi Technoforge'],
    ], source: 'Q4FY26 call (18-May-2026); Annual Report FY26 MD&A; Q1FY27 presentation; MNCL (10-Aug-2026)' } },
    { p: 'Competition is tightening in stainless: several carbon-steel and other producers have added pierced-seamless capacity, and an analyst on the May call described the domestic industry as over-supplied. Management\'s answer is that most of the new capacity is in pierced seamless, a market Ratnamani does not serve, while in its extruded high-value segment only one new entrant is expected, "by when" unknown.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Ratnamani?', title: 'Tailwind test: yes for spools and nuclear, not yet for the parent\'s pipes',
  blocks: [
    { verdicts: [
      ['Nuclear and power build-out', 'Reaches Ratnamani', 'RFSS revenue ₹56 cr (FY25) to ₹390 cr (FY26) and ₹120 cr in Q1FY27; ~₹2,700 cr export spool orders (24-Aug-2026)', 'The fastest-growing part, but 49% belongs to the partner.'],
      ['Gulf oil and gas rebuilding', 'Not yet', 'Exports disrupted; standalone revenue −30% in Q1FY27', 'An option on FY28, not a FY27 driver.'],
      ['Indian water schemes', 'Does not reach Ratnamani now', 'Water ₹300-400 cr of the order book; projects slowed', 'Volume support for HSAW only when funding returns.'],
      ['Process-industry capex', 'Partly', 'Stainless sales flat in FY26 at lower prices; stainless book ₹531 cr', 'Steady, but more competition.'],
      ['Bearings and auto exports', 'Reaches Ratnamani', 'RTL revenue +33% in FY26 and +26% in Q1FY27', 'Small: ~8% of group revenue.'],
    ], head: ['Tailwind', 'Verdict', 'Evidence', 'So what'], title: 'Tailwind scorecard', source: 'Annual Report FY26; Q4FY26 call; Q1FY27 presentation; HDFC Sky (24-Aug-2026)' },
  ],
};

module.exports = { business, history, industry, tailwind, SA };

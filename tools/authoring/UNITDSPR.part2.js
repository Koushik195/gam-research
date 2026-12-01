// United Spirits report, part 2: what the company does, history & corporate actions, industry, tailwind test.
const X = require('./UNITDSPR.ctx');
const { C, D, F, n0, n1, pc, sa, FY26, P, shortName, cagr, LINES } = X;
const IW = D.industry.iwsr, a23 = sa('FY23'), a26 = sa('FY26');
const g3 = (a, z) => n1(cagr(a, z, 3));
const peerG = { RADICO: [3133, 6037], ABDL: [3147, 3923], TI: [1164, 2346], UBL: [7500, 9240] };
const rup = s => String(s ?? '').replace(/Rs ?(?=[0-9])/g, '₹');
const SRCN = { ar26: 'AR FY26', 'ar26 MD&A': 'AR FY26 MD&A', q1call: 'Q1FY27 call', q3pr: 'Q3FY26 release', q4pr: 'Q4FY26 release', fta: 'India Briefing (CETA schedule)', 'Screener ratios': 'Screener ratios', 'ar26 note 23': 'AR FY26 note 23', 'ar26 note 37': 'AR FY26 note 37' };
const srcName = s => s.split(';').map(x => SRCN[x.trim()] || x.trim()).join('; ');

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'What United Spirits does: makes and sells ~65 million cases of whisky, vodka, rum and brandy a year; 90% of sales from Prestige & Above; sells Diageo\'s Scotch in India',
  blocks: [
    { p: `United Spirits (trading as Diageo India) makes, imports and sells spirits across India from 34 production units, many run by franchise or tie-up bottlers, through 75,000+ outlets. Its portfolio has 50+ brands in three segments. **Prestige & Above (P&A)**, ₹${n0(FY26.paNsv)} cr of FY26 net sales (89.6%): Indian whiskies McDowell's No.1 (lower prestige), Royal Challenge (mid prestige; past 10 mn cases a year), Signature (upper prestige; ₹1,000 cr+), Antiquity and Godawan single malt; Scotch bottled in India or imported (Black & White, now India's No.1 Scotch by volume; VAT 69; Black Dog; Johnnie Walker, ₹1,000 cr+; The Singleton); Smirnoff (₹250 cr of NSV in Q1FY27 alone), Ketel One, Tanqueray, Captain Morgan and Don Julio. **Popular**, ₹${n0(FY26.popNsv)} cr (9.0%): McDowell's rum and brandy and regional whiskies, shrinking by design. **Other**, ₹197 cr: brand-franchise income, scrap and NAO Spirits' gins. Net sales are what is left after states take excise (55% of the ₹27,816 cr gross revenue in FY26).` },
    { pair: [
      { type: 'column', title: 'Net sales by segment: P&A from 86% (FY23) to 90% (FY26)', unit: '₹ crore, standalone; FY27-29E = GAM (P&A, Popular)', x: ['FY23', 'FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'Prestige & Above', values: [...X.SA.map(r => r.paNsv), ...LINES.map(r => Math.round(r.paRev))], fmt: 'num' }, { name: 'Popular', values: [...X.SA.map(r => r.popNsv), ...LINES.map(r => Math.round(r.popRev))], fmt: 'num' }], labels: 'none', source: 'Company releases; GAM estimates' },
      { type: 'column', title: `Net sales per case: P&A ₹${n0(a26.paNsv / a26.paVol * 1e4)} vs Popular ₹${n0(a26.popNsv / a26.popVol * 1e4)} (FY26)`, unit: '₹ per 9-litre case, standalone', x: ['FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'P&A', values: X.SA.map(r => Math.round(r.paNsv / r.paVol * 1e4)), fmt: 'num' }, { name: 'Popular', values: X.SA.map(r => Math.round(r.popNsv / r.popVol * 1e4)), fmt: 'num' }], labels: 'all', source: 'Company releases (net sales ÷ volume)' },
    ] },
    { callout: '**How the money is made.** A case of P&A earns twice the net sales of a popular case and a much higher gross margin; states set or approve shelf prices and collect ~55% of what consumers pay as excise and VAT. So USL\'s profit depends on (1) mix, (2) price approvals in 30-odd states, (3) the cost of ENA, Scotch and glass, and (4) A&P, which in a category where mass advertising is banned goes to surrogate brands, sports, music, digital and point of sale.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From Vijay Mallya\'s UB Group to Diageo India: a decade of clean-up, then a premium pivot and the sale of RCB',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [2], rows: [
      ['2006-2011', 'UB Group consolidates Indian spirits: Herbertsons, Triumph, United Distillers India (Nov-2006), Shaw Wallace (Jul-2009), Balaji Distilleries (Jan-2011) merged into McDowell & Co, renamed United Spirits; FCCB conversion and a QIP (Oct-2009)', 'Scale and the McDowell\'s, Royal Challenge, Signature and Antiquity brands; a heavy debt load'],
      ['May-2013 to 2014', 'Diageo buys control: preferential issue to Diageo Relay BV (May-2013) and open offers; Diageo reaches ~55%', 'Diageo\'s brands, systems and governance; the UB-era loans to group companies surface'],
      ['2014-2016', 'Board inquiries into fund diversions under the previous management; settlement with Vijay Mallya (25-Feb-2016); SEBI, ED and MCA notices', 'Write-offs and provisions; litigation that is still open (governance chapter)'],
      ['FY19-FY24', 'Rationalisation of overseas subsidiaries; sale of a subsidiary (FY23); slump sale of 32 popular brands (gain ₹380 cr FY23, ₹31 cr FY24); supply-agility programme closes plants', 'Popular from ~12% to 9% of sales; exceptional items each year'],
      ['FY21-FY23', 'Borrowings repaid (₹1,037 cr at Mar-21 to ₹183 cr at Mar-23, mostly leases)', 'Net cash from FY23; dividends restart in FY24'],
      ['Jun-2025', 'NAO Spirits (Greater Than, Hapusa gins) becomes a 97% subsidiary (₹49 cr + ₹56 cr infusion)', 'Craft gin; small'],
      ['Jul/Aug-2025', 'Maharashtra creates the Maharashtra Made Liquor category and raises excise on other spirits', 'Popular and lower-prestige volumes fall in a large state; FY26 P&A volume +2.6% only'],
      ['Mar-2026', `Sale of 100% of RCB for ₹16,663 cr agreed (24-Mar); RCB becomes a discontinued operation`, `₹${n0(X.RCB_NET)} cr after tax on completion; FY25-26 restated without RCB`],
      ['Mar-2026', 'Loan of ₹1,238 cr to United Breweries (Holdings) written off (fully provided earlier; recovery suits continue)', 'No P&L effect; closes an old balance'],
      ['Apr-2026 / Jul-2026', 'Karnataka tax reform; India-UK CETA in force (15-Jul-2026)', 'Premium prices down 10-15% in Karnataka; cheaper Scotch inputs'],
    ], source: 'AR FY26 (share-capital history, Board\'s report, notes 41-42); AR FY24; company releases; India Briefing (CETA)' } },
    { callout: '**Why it matters:** the Mallya-era legacy (loans to UB group companies, the IDBI dispute, regulators\' notices) is mostly provided for, but not closed; the business today is a Diageo-run premium spirits company with clean books going forward. The RCB sale removes the last large non-core asset.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: `India spirits: value growth of ${IW.spiritsIndia3y}% a year (three years, IWSR) against flat global spirits; a state-by-state market where policy matters as much as consumers`,
  blocks: [
    { p: `India is a spirits market: spirits are ~${IW.spiritsShareOfTbaValue}% of total beverage alcohol (TBA) value, whisky the biggest category. IWSR data in USL's annual report show Indian spirits value growing ${IW.spiritsIndia3y}% a year over three years and ${IW.spiritsIndia5y}% over five (TBA ${IW.tbaIndia3y}% / ${IW.tbaIndia5y}%), against ${IW.spiritsGlobal3y}% / ${IW.spiritsGlobal5y}% for spirits globally. The drivers are a young population reaching legal drinking age, rising incomes and premiumisation (single malts, Scotch, flavoured vodka, craft gin). The constraints are just as Indian: each state sets excise, licensing, prices and sometimes runs distribution; mass advertising is banned; dry days and prohibition (Gujarat, Bihar) remove whole markets; and illicit liquor competes at the bottom.` },
    { exhibit: { type: 'table', title: 'Policy and cost drivers to 30-Sep-2026', head: ['Driver', 'What happened', 'Source'], wide: [1], rows: [...D.industry.regulation, ...D.industry.inputs].map(r => [r.k, rup(r.v), srcName(r.src)]), source: 'AR FY26 MD&A; Q1FY27 call; India Briefing' } },
    { exhibit: { type: 'table', title: `Listed Indian alcobev companies at the ${X.ASOF_TXT} close`, head: ['Company', 'Mkt cap (₹ cr)', 'Trailing P/E (x)', 'EV/EBITDA (x)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'ROE', 'Note'], wide: [7], rows: ['UNITDSPR', 'RADICO', 'ABDL', 'TI', 'UBL'].map(s => [shortName(s), n0(P[s].mcapCr), n1(P[s].pe), n1(P[s].evEbitda), n0(P[s].revenue), `${n1(P[s].ebitdaMargin)}%`, `${n1(P[s].roe)}%`, D.peers.notes[s] || 'The company']), source: 'Screener.in via asof-peers.js (multiples scaled to the NSE close); Pernod Ricard India and other leaders are unlisted' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the premiumisation tailwind reach United Spirits? In value, yes; in volume, less than at its challengers',
  blocks: [
    { p: `Premiumisation is real and USL captures it: P&A net sales grew ${g3(a23.paNsv, a26.paNsv)}% a year FY23-26, ahead of Indian spirits value growth (${IW.spiritsIndia3y}% a year in dollars). But the listed challengers grew faster from smaller bases: revenue CAGR FY23-26 of ${g3(...peerG.RADICO)}% at Radico Khaitan, ${g3(...peerG.TI)}% at Tilaknagar and ${g3(...peerG.ABDL)}% at Allied Blenders, against ${g3(10612, 12467)}% for USL (consolidated, FY23 including RCB) and ${g3(a23.nsv, a26.nsv)}% for its standalone alcobev sales. USL's P&A volume grew only ${g3(a23.paVol, a26.paVol)}% a year. The gap is lower and mid prestige, where Royal Stag, Imperial Blue and Officer's Choice have taken share and McDowell's No.1 is being relaunched. Jefferies expects USL's premium volumes to grow ~6% a year FY26-29 against 18% for Radico.` },
    { exhibit: { type: 'table', title: 'Tailwind test scorecard', head: ['Test', 'Evidence', 'Verdict'], wide: [1], rows: [
      ['Category growth', `Indian spirits value +${IW.spiritsIndia3y}% a year (3 years); USL P&A net sales +${g3(a23.paNsv, a26.paNsv)}%`, 'Passes'],
      ['Share of the premium shift', 'P&A volume +4.4% a year vs challengers growing faster; Black & White No.1 Scotch, Smirnoff flavours surging', 'Partial'],
      ['Pricing', 'State approvals in FY24-26 drove price/mix of 6-8%; CFO: the three-year pricing peak has passed', 'Fading'],
      ['Policy', 'Maharashtra negative; Karnataka and the UK FTA positive; Andhra re-entry done', 'Mixed'],
      ['Costs', 'ENA benign; glass and freight up with crude; FTA lowers Scotch and malt duty', 'Mildly positive'],
    ], source: 'GAM Research from company releases, IWSR (AR FY26), Jefferies (29-Jun-2026), Screener.in' } },
  ],
};

module.exports = { business, history, industry, tailwind };

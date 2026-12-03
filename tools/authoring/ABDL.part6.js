// Allied Blenders report, part 6: glossary and statement notes.
const X = require('./ABDL.ctx');
const { n0, n1, F, AS0, FY26, Q1, ND, marginCo, LINES, FROM_TXT } = X;
const BL = AS0.businessLines;

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Alcobev', 'Alcoholic beverages: spirits, beer and wine'],
      ['IMFL', 'Indian-made foreign liquor: whisky, vodka, rum, gin and brandy made in India in the "western" style (as opposed to country liquor)'],
      ['Mass Premium & Others', 'ABD\'s lower tier: Officer\'s Choice whisky, brandy and rum, Class 21 vodka, Jolly Roger rum (about ₹840 a bottle in Maharashtra)'],
      ['Prestige & Above (P&A)', 'Everything priced above Mass Premium: ICONiQ White, Officer\'s Choice Blue, Sterling Reserve B7 and B10, Srishti, Kyron, Golden Mist and the ABD Maestro luxury range'],
      ['ABD Maestro', 'The 80%-owned luxury subsidiary set up in FY25 (Arthaus, Woodburns, Zoya, Pumori, Segredo Aldeia, Rangeela, Yello, Aodh, The Collective; Russian Standard under a distribution deal)'],
      ['Millionaire brand', 'A brand selling more than one million cases a year'],
      ['Case', 'The industry volume unit: 9 litres (12 bottles of 750 ml)'],
      ['Net revenue', 'Revenue after the excise duty collected for the states (48% of ABD\'s gross revenue in FY26)'],
      ['Income from operations', 'The company\'s own top line: net revenue plus other income (₹3,949 cr in FY26 against net revenue of ₹3,923 cr)'],
      ['EBITDA: two bases', 'The company\'s EBITDA includes other income (₹568 cr, 14.4%); ours and Screener\'s excludes it (₹542 cr, 13.8%)'],
      ['ENA', 'Extra-neutral alcohol: high-purity grain or molasses spirit, the base of most IMFL; ABD makes about a third of what it uses'],
      ['MLPA / KLPD', 'Million litres a year / kilolitres a day: distillery capacity'],
      ['PET', 'The plastic used for small and mass-brand bottles; ABD makes 70-75% of its own since Sep-2025'],
      ['State corporation market', 'A state where a government-owned company is the only wholesale buyer (Telangana: TSBCL); it sets the price paid to makers and the payment timetable'],
      ['CSD', 'Canteen Stores Department: the defence forces\' retail chain, a single national buyer'],
      ['Franchise fee (UP)', 'A per-case fee (₹27) ABD pays for bottling under another company\'s licence in Uttar Pradesh until its own unit starts'],
      ['Bill discounting', 'Selling a customer\'s unpaid invoice to a bank for cash now; ABD\'s ₹308 cr is counted in borrowings'],
      ['Supplier finance (acceptances)', 'Suppliers selling ABD\'s unpaid bills to a bank; ABD still owes the money (₹449 cr), shown in trade payables'],
      ['India-UK CETA / FTA', 'Trade agreement in force from 15-Jul-2026: customs duty on Scotch cut from 150% to 75%, falling to 40% by year ten'],
      ['Minimum public shareholding', 'Listing rule: at least 25% of shares must be held by the public within three years of listing (July 2027 for ABD)'],
      ['Attributable profit', 'Profit after the minority partner\'s share; higher than profit after tax at ABD because the partner bears 20% of the luxury subsidiary\'s loss'],
      ['Sep-28E EPS', 'The EPS a buyer looks at in September 2027: half FY28E + half FY29E'],
      ['Sector factor', 'How far the peers\' P/E (or EV/EBITDA) at 30-Sep-2026 sits from their median over the same window as the stock\'s own history; applied to the stock\'s own median (PLAYBOOK §7c)'],
      ['Thin-peer-set rule', 'A natural peer set is used only if it has at least three names excluding the company; ABD\'s alcobev set has exactly three (United Spirits, UBL, Radico)'],
      ['DCF / FCFF / WACC', 'Discounted cash flow; free cash flow to the firm; weighted average cost of capital (12.8% here)'],
    ], source: 'GAM Research' } },
  ],
};

const SPLIT = 'Screener\'s other income line nets exceptional items';
const statementNotes = {
  'sales@FY21': '−22%: Covid lockdowns closed liquor retail in Q1FY21.',
  'sales@FY23': '+17% (Screener); ENA and glass inflation still took the margin to 5.9%.',
  'ebitdaMargin@FY23': '−1.4pp to 5.9%: grain spirit and packaging costs peaked; the low point.',
  'pat@FY23': '~₹2 cr: interest of ₹136 cr took almost all operating profit.',
  'interest@FY24': '+27% to ₹173 cr: costly debt before the IPO.',
  'sales@FY25': '+6%: P&A volume up (ICONiQ 5.7 mn cases), Mass Premium flat.',
  'ebitdaMargin@FY25': '+4.9pp to 12.2%: gross margin 37.0% → 42.1% as ENA eased and prices rose.',
  'interest@FY25': '−27%: IPO proceeds (Jul-2024) repaid high-cost debt and statutory arrears.',
  'pat@FY25': '₹195 cr from ₹2 cr: the first profitable year; EPS ₹6.97 on year-end shares (₹7.19 in the accounts on weighted shares).',
  'cfo@FY25': '−₹678 cr: receivables +₹507 cr (Telangana), inventory +₹150 cr, old statutory dues cleared. The IPO money financed this.',
  'sales@FY26': `+11%: P&A ₹2,136 cr (+28%; ICONiQ 10.7 mn cases), Mass Premium & Others ₹1,589 cr (−5%). Company "income from operations" ₹${n0(FY26.incomeFromOperations)} cr includes ₹26 cr of other income.`,
  'ebitdaMargin@FY26': `+1.6pp to 13.8% (company basis ${FY26.ebitdaMarginCompany}%): gross margin 45.6% (+350bp), partly spent on staff (+30%) and promotion.`,
  'dep@FY26': '+31%: PET plant commissioned Sep-2025; ~₹10 cr of accelerated depreciation in Q4.',
  'interest@FY26': `₹135 cr includes ₹${FY26.oneOff.interest} cr of interest on earlier-year tax; ₹${FY26.financeParts.relatedPartyLoan} cr was paid to the co-promoter on her loan.`,
  'otherIncome@FY26': `${SPLIT}: other income ₹26.0 cr less the ₹2.85 cr labour-code charge.`,
  'pat@FY26': `+17% to ₹228 cr attributable (profit after tax ₹220 cr): after ₹${FY26.oneOff.total} cr of earlier-year tax and interest. Before one-offs ₹${n0(FY26.patOwnersBeforeOneOffs)} cr, EPS ₹${n1(FY26.epsBeforeOneOffs)}.`,
  'cfo@FY26': '₹362 cr: profit growth and ₹160 cr more supplier finance.',
  'capex@FY26': '₹349 cr: PET plant, malt distillery, Aurangabad expansion, Moradabad site.',
  'sales@Q1FY26': '+22%: P&A volume +47% as ICONiQ scaled up.',
  'sales@Q3FY26': '+3%: Telangana\'s retail-licence auction and Maharashtra\'s price changes hit Mass Premium (−10% volume).',
  'pat@Q4FY26': `−48%: ₹${FY26.oneOff.total} cr earlier-year tax and interest charged in the quarter; EBITDA was a record (company basis ₹182 cr, 17.9%).`,
  'sales@Q1FY27': '+6%: P&A sales +16% (volume +10.7%), Mass Premium +0.4%, other operating revenue down as more ENA is used in-house.',
  'pat@Q1FY27': `−13% attributable (₹${Q1.patOwners} cr; profit after tax ₹${Q1.pat} cr, −19%): EBITDA flat after a ₹${Q1.supplyChainHit} cr West Asia packaging hit; depreciation +47%; tax rate ${Q1.taxRate}%.`,
  'sales@FY27E': `GAM build: P&A volume +${BL.pa.volumeGrowth[0]}% and price +${BL.pa.realisationGrowth[0]}%; Mass Premium volume +${BL.mp.volumeGrowth[0]}%, price ${BL.mp.realisationGrowth[0]}%; other operating revenue ${BL.other.growth[0]}%. Guidance: mid-teens.`,
  'ebitdaMargin@FY27E': `13.7% (company basis ${n1(marginCo[0])}%; guidance "in line with FY26"): FTA and PET benefits offset by the supply shock, ESOP cost and brand spend.`,
  'interest@FY27E': `Debt path × cost: average gross debt ~₹${n0((X.GROSS[0] + X.GROSS[1]) / 2)} cr at ${AS0.debtBuild.costOfDebt[0]}%. Net debt ₹${n0(ND[0])} cr → ₹${n0(ND[1])} cr.`,
  'otherIncome@FY27E': `Deposit interest ₹3 cr + recurring miscellaneous income ₹12 cr; no foreign-exchange gains, write-backs or asset sales (₹${n1(X.oiOneOff26)} cr in FY26).`,
  'eps@FY27E': `₹${n1(F.eps[0])}: flat on FY26's ₹${n1(FY26.epsBeforeOneOffs)} before one-offs; ICICI Direct ₹${X.isec.eps.FY27E}.`,
  'capex@FY27E': 'Malt distillery, Moradabad and Aurangabad bottling, Aurangabad ENA expansion.',
  'ebitdaMargin@FY28E': `+2.3pp to 16.0% (company basis ${n1(marginCo[1])}%; guidance ~18%): full year of the FTA, UP bottling, half a year of Aurangabad, supply shock reversing.`,
  'eps@FY28E': `₹${n1(F.eps[1])}: ICICI Direct ₹${X.isec.eps.FY28E}, Bajaj Broking ₹${X.baj.eps.FY28E}.`,
  'eps@FY29E': `₹${n1(F.eps[2])}; ${n1(X.epsCagrFwd)}% a year from FY26's clean base (${n1(X.epsCagrRep)}% from the reported EPS).`,
};

module.exports = { glossary, statementNotes };

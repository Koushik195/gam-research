// Radico Khaitan report, part 6: glossary and statement notes.
const X = require('./RADICO.ctx');
const { n0, n1, F, AS0, FY26, Q1S, Q1C, netCash26, LINES } = X;

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Alcobev', 'Alcoholic beverages: spirits, beer and wine'],
      ['IMFL', 'Indian-made foreign liquor: whisky, vodka, rum, gin and brandy made in India in the "western" style (as opposed to country liquor)'],
      ['Prestige & Above (P&A)', 'Radico\'s premium segment: Magic Moments, 8PM Premium Black, After Dark, Morpheus, 1965 rum and up, including luxury'],
      ['Regular & Others', 'The mass segment: 8PM whisky, Contessa rum, Old Admiral brandy and regional brands'],
      ['Luxury', 'Radico\'s top-end brands: Rampur single malts, Jaisalmer gin, Sangam, Royal Ranthambore, Virasat, The Spirit of Kashmyr (₹475 cr in FY26)'],
      ['Royalty brands', 'Radico brands made and sold by licensees, who pay Radico a royalty; their volume is not in Radico\'s own volume'],
      ['Non-IMFL', 'Bulk extra-neutral alcohol and malt spirit sold to other companies, animal feed, PET bottles and scrap'],
      ['Case', 'The industry volume unit: 9 litres (12 bottles of 750 ml)'],
      ['Net revenue', 'Revenue after the excise duty collected for the states (71% of Radico\'s gross revenue in FY26)'],
      ['ENA', 'Extra-neutral alcohol: high-purity grain or molasses spirit, the base of most IMFL'],
      ['KLPD', 'Kilolitres per day: distillery capacity (Sitapur 350 KLPD)'],
      ['A&SP', 'Advertising and sales promotion; Radico spends 6-8% of IMFL revenue (mass liquor advertising is banned)'],
      ['MML', 'Maharashtra Made Liquor: a low-tax category created in 2025 for grain spirits made in Maharashtra'],
      ['India-UK CETA / FTA', 'Trade agreement in force from 15-Jul-2026: customs duty on Scotch cut from 150% to 75%, falling to 40% by year ten'],
      ['Acceptances', 'Bank-financed supplier credit: the bank pays Radico\'s suppliers and Radico repays the bank in 30-180 days with interest (₹300 cr at Mar-26)'],
      ['RNV', 'Radico NV Distilleries Maharashtra: a 36% joint venture with three distilleries at Aurangabad'],
      ['D\'YAVOL', 'D\'YAVOL Spirits (India and Netherlands): a luxury-spirits start-up in which Radico bought 47.5% in Oct/Dec-2025'],
      ['Sep-28E EPS', 'The EPS a buyer looks at in September 2027: half FY28E + half FY29E'],
      ['Sector factor', 'How far the sector\'s P/E (or EV/EBITDA) at 30-Sep-2026 sits from its five-year median; applied to the stock\'s own median (PLAYBOOK §7c)'],
      ['Thin-peer-set rule', 'If the natural peer set excluding the company has fewer than three names, the base uses the wider sector factor; the thin set is a sensitivity'],
      ['DCF / FCFF / Ke', 'Discounted cash flow; free cash flow to the firm; cost of equity (risk-free 6.5% + beta 1.0 × equity premium 6%)'],
    ], source: 'GAM Research' } },
  ],
};

const SPLIT = 'Screener\'s other income line';
const statementNotes = {
  'sales@FY21': '−1%: Covid lockdowns closed liquor retail in Q1FY21.',
  'sales@FY22': '+20%: recovery from Covid; P&A volume +25% (8.1 mn cases).',
  'ebitdaMargin@FY22': '−3.1pp: grain, ENA and glass inflation ran ahead of state price approvals.',
  'ebitdaMargin@FY23': '−2.6pp to 11.5%: the input-cost spike peaked while the Rampur and Sitapur expansions were under way.',
  'pat@FY23': '−16%: margin squeeze; EPS ₹16.5 (FY22 ₹19.7). The trough year in the valuation window.',
  'sales@FY24': '+31%: P&A revenue ₹1,932 cr (11.3 mn cases); the new Sitapur grain distillery (commissioned in FY24) added bulk-spirit sales (Non-IMFL ₹1,297 cr).',
  'dep@FY24': '+61%: Sitapur and the Rampur dual-feed plant in use.',
  'pat@FY24': '+19%: operating profit +41% partly absorbed by depreciation (+61%) and interest (₹60 cr vs ₹22 cr) on the expansion debt.',
  'sales@FY25': '+18%: P&A revenue +21% (13.0 mn cases); Andhra Pradesh reopened private retail.',
  'ebitdaMargin@FY25': '+1.6pp: gross margin recovered (42.8%) as grain eased.',
  'pat@FY25': '+32%.',
  'otherIncome@FY20': `${SPLIT} nets exceptional items of −₹24 cr.`,
  'otherIncome@FY25': `${SPLIT}: other income ₹4.9 cr + JV share ₹0.5 cr.`,
  'sales@FY26': `+25%: P&A ₹3,064 cr (+31%; volume +28.5%), Regular ₹1,263 cr (+28%; Andhra), Non-IMFL ₹1,695 cr (+15%). Company net revenue ₹${n0(FY26.netRevenue)} cr vs Screener ₹6,037 cr.`,
  'ebitdaMargin@FY26': `+3.0pp to 16.9% (company 16.8%): gross margin 45.3% (+250bp), operating leverage.`,
  'otherIncome@FY26': `${SPLIT} (₹1 cr) = other income ₹${FY26.otherIncomeConsol} cr + JV share ₹${FY26.jvShare} cr − exceptional items ₹16.6 cr (Rampur municipal tax, labour code).`,
  'pat@FY26': `+75%: EBITDA +52%, interest −13%; tax 24.9%. EPS ₹${FY26.epsConsol}; dividend ₹9 (20% payout).`,
  'sales@Q1FY26': '+33%: P&A volume +41%, regular +52% (Andhra Pradesh route-to-market change).',
  'sales@Q2FY26': '+34%: regular volume +80% (Andhra) and P&A +22%.',
  'sales@Q3FY26': '+20%: P&A +26%, regular +33%.',
  'sales@Q1FY27': `+12%: P&A revenue +36% (volume +35.8%) but regular −17% (Andhra base, Maharashtra, Karnataka) and Non-IMFL −3.5%.`,
  'pat@Q1FY26': '+75% (as reported, after a ₹7.0 cr exceptional charge).',
  'pat@Q4FY26': '+95%: EBITDA margin 19.0% (13.4%).',
  'pat@Q1FY27': `+76%: EBITDA margin 20.7%; JV share ₹${Q1C.jvShare} cr; standalone ₹${Q1S.pat} cr.`,
  'sales@FY27E': `GAM build: P&A volume +${AS0.businessLines.pa.volumeGrowth[0]}% and realisation +${AS0.businessLines.pa.realisationGrowth[0]}%; regular volume ${AS0.businessLines.reg.volumeGrowth[0]}%; Non-IMFL +${AS0.businessLines.nonImfl.growth[0]}%.`,
  'ebitdaMargin@FY27E': `IMFL ${AS0.segMargins.imfl[0]}% and Non-IMFL ${AS0.segMargins.nonImfl[0]}%: ${n1(LINES[0].margin)}% (guidance "around 20%").`,
  'otherIncome@FY27E': `JV share ₹18 cr + Sitapur grant ₹4 cr + recurring ₹4 cr; no treasury income while net debt (₹${n0(-netCash26)} cr opening incl. leases and acceptances) lasts.`,
  'eps@FY27E': `₹${n1(F.eps[0])}: +${n0((F.eps[0] / FY26.epsConsol - 1) * 100)}% (street ₹66-67).`,
  'otherIncome@FY29E': `Treasury income starts: ${AS0.treasuryYield[2]}% on opening net cash of ₹${n0(F.treasury[1])} cr, + ₹${AS0.otherIncome[2]} cr of other items.`,
  'eps@FY29E': `₹${n1(F.eps[2])}; ${n1(X.epsCagrFwd)}% a year from FY26.`,
};

module.exports = { glossary, statementNotes };
